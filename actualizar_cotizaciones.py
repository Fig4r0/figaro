#!/usr/bin/env python3
"""
Actualizador automático de cotizaciones del banner (marketTicker) y precios/potencial
de las tesis activas en jaimedanus.com.

Uso rápido (una sola ejecución + git push):
    ./actualizar_cotizaciones.py

Modo continuo (ej. cada 15 minutos = 900 segundos, solo sube cambios si se mueven los precios):
    ./actualizar_cotizaciones.py --watch 900
"""

import argparse
import datetime
import json
import os
import re
import subprocess
import sys
import time
import urllib.parse

REPO_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_JS = os.path.join(REPO_DIR, "data.js")
INDEX_HTML = os.path.join(REPO_DIR, "index.html")
JSC_BIN = "/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc"

TICKER_MAP = [
    ("ibex35", "^IBEX", "pts"),
    ("sp500", "^GSPC", "pts"),
    ("stoxx50", "^STOXX50E", "pts"),
    ("nasdaq100", "^NDX", "pts"),
    ("grenergy", "GRE.MC", "€"),
    ("amper", "AMP.MC", "€"),
    ("colonial", "COL.MC", "€"),
    ("douglas", "DOU.F", "€"),
    ("pan-african", "PAF.L", "p"),  # peniques
]

THESIS_MAP = [
    ("grenergy-renovables", "GRE.MC", 92.50, "€"),
    ("amper", "AMP.MC", 7.68, "€"),
    ("colonial-sfl", "COL.MC", 6.75, "€"),
    ("douglas-ag", "DOU.F", 12.93, "€"),
    ("pan-african-resources", "PAF.L", 143.00, "p"),
]


def fmt_es_num(val: float, decimals: int = 2) -> str:
    s = f"{val:,.{decimals}f}"
    # Convert 19,486.60 -> 19.486,60
    return s.replace(",", "X").replace(".", ",").replace("X", ".")


def fetch_quote(symbol: str):
    url = f"https://query1.finance.yahoo.com/v8/finance/chart/{urllib.parse.quote(symbol)}?interval=1d&range=1d"
    raw = subprocess.check_output(
        ["curl", "-fsSL", "--retry", "2", "--retry-delay", "1", "-m", "10", "-A", "Mozilla/5.0", url],
        text=True,
    )
    payload = json.loads(raw)
    res = payload["chart"]["result"][0]
    meta = res["meta"]
    price = float(meta["regularMarketPrice"])
    # Con range=1d, chartPreviousClose es el cierre de la sesión anterior (la serie diaria puede traer huecos)
    prev = float(meta.get("chartPreviousClose") or meta.get("previousClose") or price)
    pct = ((price - prev) / prev * 100.0) if prev else 0.0
    return round(price, 2), round(pct, 2)


def write_json(path: str) -> bool:
    """Guarda las cotizaciones en JSON (lo usa la acción de GitHub que alimenta el banner)."""
    quotes = {}
    for _, sym, _ in TICKER_MAP:
        try:
            price, pct = fetch_quote(sym)
            quotes[sym] = {"price": price, "changePct": pct}
        except Exception as exc:
            print(f"[WARN] No se pudo obtener {sym}: {exc}", file=sys.stderr)
    if len(quotes) < 5:
        print("[ERROR] Insuficientes cotizaciones recibidas.", file=sys.stderr)
        return False
    now_iso = datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds")
    with open(path, "w", encoding="utf-8") as f:
        json.dump({"timestamp": now_iso, "quotes": quotes}, f, indent=1)
    print(f"{len(quotes)} cotizaciones guardadas en {path}")
    return True


def update_once(push: bool = True) -> bool:
    quotes = {}
    for _, sym, _ in TICKER_MAP:
        try:
            quotes[sym] = fetch_quote(sym)
        except Exception as exc:
            print(f"[WARN] No se pudo obtener {sym}: {exc}", file=sys.stderr)

    if len(quotes) < 5:
        print("[ERROR] Insuficientes cotizaciones recibidas; abortando actualización.", file=sys.stderr)
        return False

    with open(DATA_JS, "r", encoding="utf-8") as f:
        original_js = f.read()

    head_js, sep, ticker_js = original_js.partition("marketTicker:")
    if not sep:
        print("[ERROR] No se encontró el bloque marketTicker en data.js", file=sys.stderr)
        return False

    # 1. Actualizar las 5 tesis activas (precio actual + potencial) en head_js
    for thesis_id, sym, target_num, unit in THESIS_MAP:
        if sym not in quotes:
            continue
        price, _ = quotes[sym]
        upside = ((target_num - price) / price) * 100.0
        sign = "+" if upside >= 0 else ""
        price_str = f"{fmt_es_num(price)} {unit}"
        upside_str = f"{sign}{fmt_es_num(upside)}%"

        pattern = re.compile(
            rf'(id:\s*"{re.escape(thesis_id)}".*?currentPrice:\s*")[^"]*(".*?currentPriceNum:\s*)[0-9.]+(.*?upside:\s*")[^"]*(")',
            re.DOTALL,
        )
        head_js, n = pattern.subn(
            rf"\g<1>{price_str}\g<2>{price:.2f}\g<3>{upside_str}\g<4>",
            head_js,
            count=1,
        )
        if n != 1:
            print(f"[WARN] No se encontró bloque de tesis para {thesis_id}", file=sys.stderr)

    # 2. Actualizar los 9 elementos del marketTicker en ticker_js
    for item_id, sym, currency in TICKER_MAP:
        if sym not in quotes:
            continue
        price, pct = quotes[sym]
        if currency == "pts":
            price_str = f"{fmt_es_num(price)} pts"
        elif currency == "$":
            price_str = f"${fmt_es_num(price)}"
        else:
            price_str = f"{fmt_es_num(price)} {currency}"

        is_pos = "true" if pct >= 0 else "false"
        sign = "+" if pct >= 0 else ""
        pct_str = f"{sign}{fmt_es_num(pct)}%"
        pattern = re.compile(
            rf'(id:\s*"{re.escape(item_id)}".*?price:\s*")[^"]*(".*?priceNum:\s*)[0-9.]+(.*?changePct:\s*")[^"]*(".*?isPositive:\s*)(?:true|false)',
            re.DOTALL,
        )
        ticker_js, _ = pattern.subn(
            rf"\g<1>{price_str}\g<2>{price:.2f}\g<3>{pct_str}\g<4>{is_pos}",
            ticker_js,
            count=1,
        )

    updated_js = head_js + sep + ticker_js

    if updated_js == original_js:
        print(f"[{datetime.datetime.now().strftime('%H:%M:%S')}] Sin cambios en las cotizaciones.")
        return False

    # Marca de tiempo: la web descarta el archivo en vivo si es más antiguo que estos precios
    now_iso = datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds")
    updated_js = re.sub(r'(quotesUpdatedAt:\s*")[^"]*', rf"\g<1>{now_iso}", updated_js, count=1)

    # Escribir data.js y validar sintaxis con JavaScriptCore antes de hacer commit
    with open(DATA_JS, "w", encoding="utf-8") as f:
        f.write(updated_js)

    if os.path.exists(JSC_BIN):
        chk = subprocess.run(
            [
                JSC_BIN,
                "-e",
                "load('data.js'); if (!INVESTOR_DATA || INVESTOR_DATA.marketTicker.length !== 9) throw 'invalid';",
            ],
            cwd=REPO_DIR,
            capture_output=True,
            text=True,
        )
        if chk.returncode != 0:
            with open(DATA_JS, "w", encoding="utf-8") as f:
                f.write(original_js)
            print(f"[ERROR] Validación JS fallida, cambios revertidos: {chk.stderr}", file=sys.stderr)
            return False

    # Actualizar cache-busting en index.html
    stamp = datetime.datetime.now().strftime("%Y%m%d_%H%M")
    with open(INDEX_HTML, "r", encoding="utf-8") as f:
        html = f.read()
    new_html = re.sub(r'src="data\.js(?:\?v=[^"]*)?"', f'src="data.js?v={stamp}"', html)
    with open(INDEX_HTML, "w", encoding="utf-8") as f:
        f.write(new_html)

    now_str = datetime.datetime.now().strftime("%d/%m/%Y %H:%M")
    print(f"[{now_str}] Cotizaciones actualizadas correctamente:")
    for _, sym, _ in TICKER_MAP:
        if sym in quotes:
            p, c = quotes[sym]
            print(f"  - {sym:10s}: {p:10.2f} ({c:+.2f}%)")

    if push:
        subprocess.run(["git", "add", "data.js", "index.html"], cwd=REPO_DIR, check=True)
        subprocess.run(
            ["git", "commit", "-m", f"chore: actualizar cotizaciones del banner ({now_str})"],
            cwd=REPO_DIR,
            check=True,
        )
        subprocess.run(["git", "push", "origin", "main"], cwd=REPO_DIR, check=True)
        print(f"[{now_str}] Publicado en GitHub Pages (https://jaimedanus.com).")

    return True


def main():
    parser = argparse.ArgumentParser(description="Actualizador de cotizaciones de jaimedanus.com")
    parser.add_argument(
        "--watch",
        type=int,
        nargs="?",
        const=900,
        default=None,
        help="Ejecutar en bucle continuo cada N segundos (por defecto 900s = 15 min)",
    )
    parser.add_argument("--no-push", action="store_true", help="Actualizar archivos locales sin hacer git push")
    parser.add_argument("--json", metavar="RUTA", help="Solo guardar las cotizaciones en un JSON, sin tocar la web")
    args = parser.parse_args()

    if args.json:
        sys.exit(0 if write_json(args.json) else 1)

    if args.watch is None:
        update_once(push=not args.no_push)
    else:
        print(f"Iniciando actualización continua cada {args.watch} segundos (Ctrl+C para detener)...")
        while True:
            try:
                update_once(push=not args.no_push)
            except KeyboardInterrupt:
                print("\nDetenido por el usuario.")
                break
            except Exception as exc:
                print(f"[ERROR] {exc}", file=sys.stderr)
            time.sleep(args.watch)


if __name__ == "__main__":
    main()
