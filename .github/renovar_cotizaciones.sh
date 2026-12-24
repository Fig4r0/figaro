#!/usr/bin/env bash
# Renueva cotizaciones.json cada 15 minutos mientras haya mercado (máx. 5 horas por turno)
# y lo publica en la rama "cotizaciones". Fuera de horario lo hace una vez y termina.
# Variables: DESTINO (repositorio git), INTERVALO y DURACION en segundos, AHORA (solo para pruebas: "día HHMM").
set -u
: "${DESTINO:?falta DESTINO}"
INTERVALO="${INTERVALO:-900}"
DURACION="${DURACION:-18000}"
RAIZ="$(cd "$(dirname "$0")/.." && pwd)"
SALIDA="$(mktemp -d)"
bien=0

hay_mercado() { # lunes a viernes, de 06:45 a 21:30 UTC: de antes de abrir Europa a después de cerrar Nueva York
  local dia hora
  read -r dia hora <<< "${AHORA:-$(date -u '+%u %H%M')}"
  [ "$dia" -le 5 ] && [ "$((10#$hora))" -ge 645 ] && [ "$((10#$hora))" -le 2130 ]
}

publicar() {
  python3 "$RAIZ/actualizar_cotizaciones.py" --json "$SALIDA/cotizaciones.json" || return 1
  rm -rf "$SALIDA/.git"
  git -C "$SALIDA" init -q -b cotizaciones &&
  git -C "$SALIDA" add cotizaciones.json &&
  git -C "$SALIDA" -c user.name="github-actions[bot]" -c user.email="41898282+github-actions[bot]@users.noreply.github.com" commit -qm "Cotizaciones" &&
  git -C "$SALIDA" push -qf "$DESTINO" cotizaciones
}

SECONDS=0
while :; do
  inicio=$SECONDS
  if publicar; then bien=$((bien + 1)); echo "$(date -u '+%H:%M:%S') publicado ($bien)"; else echo "$(date -u '+%H:%M:%S') fallo; se reintenta en la siguiente vuelta"; fi
  hay_mercado || { echo "Fuera de horario: fin"; break; }
  espera=$((INTERVALO - (SECONDS - inicio)))
  [ "$espera" -gt 0 ] || espera=1
  [ $((SECONDS + espera)) -lt "$DURACION" ] || { echo "Fin del turno"; break; }
  sleep "$espera"
done
if hay_mercado && [ "$bien" -gt 0 ] && [ -n "${RELEVO:-}" ]; then
  # GitHub se salta muchas tareas programadas: el turno que acaba lanza el siguiente
  curl -fsS -m 20 -X POST -H "Authorization: Bearer ${TOKEN}" -H "Accept: application/vnd.github+json" "$RELEVO" -d '{"ref":"main"}' && echo "Relevo lanzado" || echo "No se pudo lanzar el relevo"
fi
[ "$bien" -gt 0 ]
