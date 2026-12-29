/* Páginas de tesis: cotización al día y copiar enlace */
(function () {
  const caja = document.querySelector('.t-datos');
  const num = v => new Intl.NumberFormat('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(v);

  async function actualizar() {
    try {
      const r = await fetch('https://raw.githubusercontent.com/Fig4r0/figaro/cotizaciones/cotizaciones.json', { cache: 'no-store' });
      if (!r.ok) return;
      const d = await r.json();
      const q = d.quotes && d.quotes[caja.dataset.symbol];
      if (!q || !(q.price > 0)) return;
      const desde = (q.price / Number(caja.dataset.base) - 1) * 100;
      caja.querySelector('[data-precio]').textContent = num(q.price) + '\u00a0' + (caja.dataset.unidad || '€');
      caja.querySelector('[data-desde]').textContent = (desde > 0 ? '+' : '') + num(desde).replace('-', '−') + '\u00a0%';
      caja.querySelector('[data-hora]').textContent = new Date(d.timestamp).toLocaleString('es-ES', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
    } catch (e) { /* se queda el precio de la fecha de la tesis */ }
  }
  if (caja) { actualizar(); setInterval(actualizar, 120000); }

  document.querySelectorAll('[data-copiar]').forEach(b => b.addEventListener('click', async () => {
    const antes = b.textContent;
    try { await navigator.clipboard.writeText(b.dataset.copiar); b.textContent = 'Enlace copiado'; }
    catch (e) { b.textContent = 'No se pudo copiar'; }
    setTimeout(() => { b.textContent = antes; }, 2000);
  }));
})();
