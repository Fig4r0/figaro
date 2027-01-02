/**
 * LÓGICA DE LA APLICACIÓN: MARCA PERSONAL INVERSOR
 * Gestión de datos, renderizado dinámico, gráfico interactivo y filtros de tesis.
 */

document.addEventListener('DOMContentLoaded', () => {
  initProfileData();
  initTickerTape();
  cargarGraficoAlVerlo();
  initTrackTabs();
  renderTrackRecordTables();
  renderTheses(INVESTOR_DATA.theses);
  initThesesFilterAndSearch();
  initModalEvents();
  initAboutModal();
  initNavDropdown();
  initMobileMenu();
  initScrollReveal();
  initDynamicQuotes();
  initNewsSection();
});

/**
 * 1. Inicializa los datos del perfil en el DOM
 */
function initProfileData() {
  const profile = INVESTOR_DATA.profile;

  // Actualizar nombres en Navbar, Hero y Footer
  const authorNameElements = [
    'nav-author-name',
    'hero-card-name',
    'footer-author-name',
    'footer-copy-name'
  ];

  authorNameElements.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = profile.name;
  });

  // Enlace directo de LinkedIn
  const linkedinLinks = document.querySelectorAll('a[href*="linkedin.com"]');
  linkedinLinks.forEach(link => {
    link.href = profile.linkedin;
  });

  // Año actual en el footer
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

/**
 * 2. Inicializa el gráfico interactivo de Track Record con Chart.js
 */
let performanceChart = null;

// La librería del gráfico solo se descarga cuando el visitante se acerca a él
function cargarGraficoAlVerlo() {
  const lienzo = document.getElementById('performanceChart');
  if (!lienzo) return;
  const cargar = () => {
    const s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js';
    s.onload = initTrackRecordChart;
    document.head.appendChild(s);
  };
  if (!('IntersectionObserver' in window)) { cargar(); return; }
  const o = new IntersectionObserver(e => { if (e.some(x => x.isIntersecting)) { o.disconnect(); cargar(); } }, { rootMargin: '800px' });
  o.observe(lienzo.parentElement);
}

function initTrackRecordChart() {
  const ctx = document.getElementById('performanceChart');
  if (!ctx) return;

  const chartData = INVESTOR_DATA.trackRecord.chart;

  // Configuración de Chart.js con datos reales de Rankia
  performanceChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: chartData.labels,
      datasets: [
        {
          label: 'Mi cartera',
          data: chartData.portfolioData,
          borderColor: '#a8c1e6',
          backgroundColor: (c) => { const g = c.chart.ctx.createLinearGradient(0, 0, 0, c.chart.height || 400); g.addColorStop(0, 'rgba(168, 193, 230, 0.18)'); g.addColorStop(1, 'rgba(168, 193, 230, 0)'); return g; },
          fill: true,
          tension: 0.35,
          borderWidth: 2.5,
          pointBackgroundColor: '#a8c1e6',
          pointBorderColor: '#0b1322',
          pointBorderWidth: 2,
          pointRadius: 0,
          pointHoverRadius: 6
        },
        {
          label: 'Europa (STOXX 600)',
          data: chartData.europeData,
          borderColor: '#e9e4d8',
          backgroundColor: 'transparent',
          fill: false,
          borderDash: [6, 4],
          tension: 0.35,
          borderWidth: 2,
          pointBackgroundColor: '#e9e4d8',
          pointBorderColor: '#0b1322',
          pointBorderWidth: 2,
          pointRadius: 0,
          pointHoverRadius: 5
        },
        {
          label: 'S&P 500 en euros',
          data: chartData.benchmarkData,
          borderColor: '#7d8594',
          backgroundColor: 'transparent',
          fill: false,
          borderDash: [2, 4],
          tension: 0.35,
          borderWidth: 1.5,
          pointBackgroundColor: '#7d8594',
          pointBorderColor: '#0b1322',
          pointBorderWidth: 2,
          pointRadius: 0,
          pointHoverRadius: 5
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          backgroundColor: '#121d31', borderColor: 'rgba(168, 193, 230, 0.4)', borderWidth: 1, titleColor: '#f5f1e8', bodyColor: '#c2c8d2',
          titleFont: { family: 'Inter', size: 13, weight: '700' },
          bodyFont: { family: 'Inter', size: 12, weight: '600' },
          padding: 12,
          cornerRadius: 8,
          callbacks: {
            label: function(context) {
              const val = context.parsed.y;
              const sign = val > 0 ? '+' : '';
              return ` ${context.dataset.label}: ${sign}${val.toFixed(2)}%`;
            }
          }
        }
      },
      scales: {
        x: {
          grid: {
            display: false
          },
          ticks: {
            font: { family: 'Inter', size: 11, weight: '500' },
            color: '#929aa8'
          }
        },
        y: {
          grid: {
            color: 'rgba(190, 203, 224, 0.08)'
          },
          ticks: {
            font: { family: 'Inter', size: 11, weight: '600' },
            color: '#929aa8',
            callback: function(value) {
              return (value > 0 ? '+' : '') + value + '%';
            }
          }
        }
      }
    }
  });
}

/**
 * 3. Renderiza las tablas de Track Record Real (Posiciones Cerradas y Cartera Activa)
 */
function paginaDe(id) {
  const t = INVESTOR_DATA.theses.find(x => x.id === id);
  return t && t.page ? t.page : '#tesis';
}

function renderTrackRecordTables() {
  // A) Posiciones cerradas y ajustes de peso
  const filaVenta = (item, finales) => {
    const color = item.returnPct.startsWith('+') ? 'text-success' : 'text-danger';
    return `
      <tr>
        <td>
          <strong>${item.asset}</strong>
          <span style="font-size: 0.75rem; color: var(--text-muted); display: block; font-family: var(--font-mono);">${item.ticker}</span>
        </td>
        <td class="${color}"><strong>${item.returnPct}</strong></td>
        <td class="${color}">${item.profitEur}</td>
        <td>${item.totalIncome}</td>
        ${finales.map(celda => `<td style="color: var(--text-muted);">${celda}</td>`).join('')}
      </tr>`;
  };
  const closedTbody = document.getElementById('closed-positions-body');
  if (closedTbody) {
    closedTbody.innerHTML = (INVESTOR_DATA.trackRecord.closedPositions || [])
      .map(item => filaVenta(item, [item.openDate, item.closeDate])).join('');
  }
  const trimmedTbody = document.getElementById('trimmed-positions-body');
  if (trimmedTbody) {
    trimmedTbody.innerHTML = (INVESTOR_DATA.trackRecord.trimmedPositions || [])
      .map(item => filaVenta(item, [item.saleDate, item.thesisId
        ? `<a class="btn-read-thesis" style="font-size: 0.8rem; font-weight: 600;" href="${paginaDe(item.thesisId)}">Leer tesis</a>`
        : '—'])).join('');
  }

  // B) Cartera Activa (14 Posiciones — Estilo FactSet/Bloomberg)
  const openTbody = document.getElementById('open-positions-body');
  if (openTbody && INVESTOR_DATA.trackRecord.openPositions) {
    openTbody.innerHTML = '';
    INVESTOR_DATA.trackRecord.openPositions.forEach(pos => {
      const tr = document.createElement('tr');
      const isPositive = pos.returnPct.startsWith('+');

      tr.innerHTML = `
        <td><span class="ticker-badge" style="font-size: 0.78rem; padding: 2px 7px;">${pos.ticker}</span></td>
        <td><strong>${pos.name}</strong></td>
        <td><strong>${pos.weight}</strong></td>
        <td>${pos.value}</td>
        <td class="${isPositive ? 'text-success' : 'text-danger'}"><strong>${pos.returnPct}</strong></td>
        <td>
          ${pos.isThesis 
            ? `<a class="btn-read-thesis" style="font-size: 0.8rem; font-weight: 600;" href="${paginaDe(pos.thesisId)}">Leer tesis</a>` 
            : `<span style="color: var(--text-muted); font-size: 0.78rem;">Cartera</span>`}
        </td>
      `;
      openTbody.appendChild(tr);
    });
  }
}

/**
 * Gestión de Pestañas Institucionales (Track Record vs. Composición)
 */
function initTrackTabs() {
  const tabBtns = document.querySelectorAll('.track-tab-btn');
  const tabPanes = document.querySelectorAll('.track-tab-pane');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.tab;

      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanes.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const activePane = document.getElementById(targetId);
      if (activePane) activePane.classList.add('active');
    });
  });
}

/**
 * 4. Renderiza la cuadrícula de Tesis de Inversión
 */
function renderTheses(thesesList) {
  const container = document.getElementById('theses-grid');
  if (!container) return;

  container.innerHTML = '';

  if (thesesList.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 48px; background: var(--bg-card); border: 1px dashed var(--border-subtle); border-radius: 12px;">
        <p style="color: var(--text-muted); font-size: 1.1rem;">No se encontraron tesis con los filtros seleccionados.</p>
      </div>
    `;
    return;
  }

  thesesList.forEach((item, index) => {
    const card = document.createElement('article');
    card.className = 'thesis-card';
    card.style.animation = `tabFadeIn 0.35s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.05}s both`;
    card.dataset.id = item.id;

    const isClosed = item.status === 'closed';

    card.innerHTML = `
      <div class="thesis-card-img-wrap">
        <img src="${item.coverImage}" alt="${item.coverAlt || `Sede o instalaciones de ${item.company}`}" width="900" height="560" loading="lazy" decoding="async" onerror="this.style.display='none'">
        <span class="thesis-card-rating-badge">${item.ratingBadge || item.statusLabel}</span>
      </div>

      <div class="thesis-card-body">
        <div class="card-top">
          <span class="ticker-badge">${item.ticker}</span>
          <span class="status-pill ${isClosed ? 'status-closed' : item.statusLabel === 'COMPRA' ? 'status-active' : 'status-neutro'}">
            ${item.statusLabel}
          </span>
        </div>

        <h3 class="thesis-title">${item.company}</h3>
        <p class="thesis-sector">${item.sector}</p>
        <p class="thesis-summary">${item.summary}</p>

        <div class="thesis-metrics">
          <div class="thesis-metric-item">
            <span class="lbl">Precio en la tesis (${item.date}):</span>
            <span class="val">${item.entryPrice}</span>
          </div>
          <div class="thesis-metric-item live-metric-item">
            <span class="lbl"><span class="live-dot-pulse"></span>Cotización Actual:</span>
            <span class="val quote-live" data-ticker="${item.symbol}">
              <span class="price-val">${item.currentPrice}</span>
            </span>
          </div>
          <div class="thesis-metric-item">
            <span class="lbl">Objetivo actual:</span>
            <span class="val">${item.targetPrice}${item.originalTarget ? `<small class="obj-antes">Revisado · antes <s>${item.originalTarget}</s></small>` : ''}</span>
          </div>
          <div class="thesis-metric-item">
            <span class="lbl">${isClosed ? 'Retorno Monetizado:' : 'Potencial a Objetivo:'}</span>
            <span class="val text-success upside-val" data-upside-ticker="${item.symbol}">${item.upside}</span>
          </div>
        </div>
        <p class="thesis-interest">Declaración de intereses: este valor está en mi cartera pública.</p>
      </div>

      <div class="card-footer">
        <a href="${item.page}" class="btn-word-pill" title="Leer la tesis completa de ${item.company}">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
          Leer la tesis
        </a>
        <button class="btn-read-thesis" onclick="openThesisModal('${item.id}')">
          Resumen rápido
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </button>
      </div>
    `;

    container.appendChild(card);
  });
}

/**
 * 5. Filtros y buscador de Tesis
 */
function initThesesFilterAndSearch() {
  const filterPills = document.querySelectorAll('.filter-pill');
  const searchInput = document.getElementById('theses-search');

  let currentCategory = 'todas';
  let searchQuery = '';

  function applyFilters() {
    let filtered = INVESTOR_DATA.theses.filter(thesis => {
      // Filtro por categoría
      let matchesCategory = true;
      if (currentCategory !== 'todas') {
        matchesCategory = thesis.category === currentCategory;
      }

      // Filtro por texto de búsqueda
      let matchesSearch = true;
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        matchesSearch = thesis.company.toLowerCase().includes(q) ||
                        thesis.ticker.toLowerCase().includes(q) ||
                        thesis.sector.toLowerCase().includes(q) ||
                        thesis.summary.toLowerCase().includes(q);
      }

      return matchesCategory && matchesSearch;
    });

    renderTheses(filtered);
  }

  // Eventos de botones de categoría
  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      filterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      currentCategory = pill.dataset.category;
      applyFilters();
    });
  });

  // Evento de búsqueda
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      applyFilters();
    });
  }
}

/**
 * 6. Modal de lectura completa de tesis
 */
let currentOpenThesisId = null;

/**
 * 6. Modal de lectura completa de tesis
 */
function openThesisModal(thesisId) {
  const thesis = INVESTOR_DATA.theses.find(t => t.id === thesisId);
  if (!thesis) return;
  currentOpenThesisId = thesisId;

  const modal = document.getElementById('thesis-modal');
  if (!modal) return;

  const isClosed = thesis.status === 'closed';

  // Actualizar enlace a la tesis en PDF
  const wordBtn = document.getElementById('modal-btn-word');
  if (wordBtn) {
    wordBtn.href = thesis.pdfFile;
  }

  // Poblar datos de cabecera del modal
  const tickerEl = document.getElementById('modal-ticker');
  if (tickerEl) tickerEl.textContent = thesis.ticker;

  const statusEl = document.getElementById('modal-status');
  if (statusEl) {
    statusEl.textContent = thesis.statusLabel;
    statusEl.className = `badge ${isClosed ? 'status-closed' : 'badge-success'}`;
  }

  const categoryEl = document.getElementById('modal-category');
  if (categoryEl) categoryEl.textContent = thesis.sector;

  const titleEl = document.getElementById('modal-title');
  if (titleEl) titleEl.textContent = `${thesis.company} (${thesis.ticker})`;

  const dateEl = document.getElementById('modal-date');
  if (dateEl) dateEl.textContent = `${thesis.date} · Seguimiento del ${thesis.updated}`;

  const horizonEl = document.getElementById('modal-horizon');
  if (horizonEl) horizonEl.textContent = thesis.horizon;

  const entryPriceEl = document.getElementById('modal-entry-price');
  if (entryPriceEl) entryPriceEl.textContent = thesis.entryPrice;

  const currentPriceEl = document.getElementById('modal-current-price');
  if (currentPriceEl) currentPriceEl.textContent = thesis.currentPrice;

  const targetPriceEl = document.getElementById('modal-target-price');
  if (targetPriceEl) targetPriceEl.textContent = thesis.targetPrice;

  const returnEl = document.getElementById('modal-return');
  if (returnEl) {
    returnEl.textContent = thesis.upside;
    returnEl.className = thesis.upside.startsWith('-') ? 'text-danger' : 'text-success';
  }

  // Poblar el contenido del análisis
  const contentEl = document.getElementById('modal-content');
  const a = thesis.analysis;
  const s = thesis.simplified || {
    whatTheyDo: thesis.summary,
    theOpportunity: "Oportunidad de valoración atractiva con catalizadores claros a medio plazo.",
    theTurnaround: "Convergencia hacia el valor intrínseco estimado en base a fundamentales."
  };

  let moatsHtml = '';
  if (a.moats && a.moats.length > 0) {
    moatsHtml = `
      <h4>Fosos Económicos y Ventajas Competitivas (Moats)</h4>
      <ul>
        ${a.moats.map(m => `<li>${m}</li>`).join('')}
      </ul>
    `;
  }

  let risksHtml = '';
  if (a.risks && a.risks.length > 0) {
    risksHtml = `
      <h4>Principales Riesgos & Factores de Invalidación</h4>
      <ul>
        ${a.risks.map(r => `<li>${r}</li>`).join('')}
      </ul>
    `;
  }

  let chartsHtml = '';
  if (a.charts && a.charts.length > 0) {
    chartsHtml = `
      <h4>Gráficos</h4>
      <div class="modal-charts-grid">
        ${a.charts.map(c => `
          <div class="modal-chart-item">
            <img src="${c.src}" alt="${c.caption}">
            <p class="modal-chart-caption">${c.caption}</p>
          </div>
        `).join('')}
      </div>
    `;
  }

  contentEl.innerHTML = `
    <!-- 1. VISIÓN SIMPLIFICADA (ACCESIBLE PARA TODOS) -->
    <div class="simplified-thesis-section">
      <div class="simplified-banner">
        <span class="simplified-badge">Resumen</span>
        <h3 class="simplified-heading">Entendiendo la Tesis en 3 Puntos Clave</h3>
        <p class="simplified-sub">Diseñado para que cualquier persona comprenda el negocio y la idea de inversión, sin tecnicismos.</p>
      </div>

      <div class="simplified-pillars-grid">
        <div class="simplified-pillar-card">
          <div class="pillar-icon">🏢</div>
          <div class="pillar-content">
            <h5>1. ¿A qué se dedica la empresa?</h5>
            <p>${s.whatTheyDo}</p>
          </div>
        </div>

        <div class="simplified-pillar-card">
          <div class="pillar-icon">📉</div>
          <div class="pillar-content">
            <h5>2. ¿Por qué está barata o el mercado la castiga?</h5>
            <p>${s.theOpportunity}</p>
          </div>
        </div>

        <div class="simplified-pillar-card">
          <div class="pillar-icon">🚀</div>
          <div class="pillar-content">
            <h5>3. ¿Qué tiene que pasar? (Los catalizadores)</h5>
            <p>${s.theTurnaround}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- 2. BOTÓN INTERACTIVO PARA PROFUNDIZAR EN LA TESIS TÉCNICA -->
    <div class="deep-dive-trigger-wrap">
      <button type="button" class="btn-deep-dive" id="btn-toggle-deep-dive" onclick="toggleDeepDive()">
        <div class="btn-deep-dive-inner">
          <div class="btn-deep-dive-icon">📊</div>
          <div class="btn-deep-dive-text">
            <strong>Ver el análisis completo</strong>
            <span>Ver modelo DCF / SOTP, ventajas competitivas, riesgos y gráficos</span>
          </div>
        </div>
        <div class="btn-deep-dive-arrow">
          <span class="toggle-state-text" id="deep-dive-btn-label">Desplegar</span>
          <svg class="chevron-toggle" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 9l6 6 6-6"/></svg>
        </div>
      </button>
    </div>

    <!-- 3. CONTENIDO TÉCNICO Y FINANCIERO PROFUNDO (COLAPSABLE / OCULTO POR DEFECTO) -->
    <div class="deep-dive-panel collapsed" id="deep-dive-panel">
      <div class="deep-dive-header-notice">
        <span class="tech-badge">ANÁLISIS FINANCIERO CUANTITATIVO</span>
        <p>Valoración, balance y riesgos de ejecución.</p>
      </div>

      <div class="callout-box" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
        <div>
          <strong>Resumen de Valoración Fundamental:</strong><br>
          ${thesis.summary}
        </div>
        <a href="${thesis.pdfFile}" target="_blank" rel="noopener" class="btn-word-pill" style="font-size: 0.85rem; padding: 8px 14px;">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
          Leer la tesis completa (PDF)
        </a>
      </div>

      <h4>El Pitch: Riesgo Percibido vs. Realidad Fundamental</h4>
      <p>${a.pitch}</p>

      ${moatsHtml}

      <h4>Valoración, Modelo y Margen de Seguridad</h4>
      <p>${a.valuation}</p>
      ${thesis.calcFile ? `<p><a href="${thesis.calcFile}" target="_blank" rel="noopener">Ver cómo calculo los ${thesis.targetPrice.replace(/,00 €/g, '').replace(' – ', '–').replace(/(\d)$/, '$1 €')}, paso a paso (PDF)</a></p>` : ''}

      ${chartsHtml}

      ${risksHtml}
    </div>
    <p class="thesis-interest">Declaración de intereses: ${thesis.company} está en mi cartera pública. Opinión personal actualizada el ${thesis.updated}.</p>
  `;

  // Mostrar modal
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

/**
 * Alterna el estado colapsado / desplegado de la sección técnica profunda
 */
function toggleDeepDive() {
  const panel = document.getElementById('deep-dive-panel');
  const btn = document.getElementById('btn-toggle-deep-dive');
  const label = document.getElementById('deep-dive-btn-label');
  if (!panel || !btn) return;

  const isCollapsed = panel.classList.contains('collapsed');
  if (isCollapsed) {
    panel.classList.remove('collapsed');
    btn.classList.add('active');
    if (label) label.textContent = 'Ocultar';
    // Scroll suave hacia la sección técnica
    setTimeout(() => {
      panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 150);
  } else {
    panel.classList.add('collapsed');
    btn.classList.remove('active');
    if (label) label.textContent = 'Desplegar';
  }
}

function closeThesisModal() {
  const modal = document.getElementById('thesis-modal');
  if (modal) {
    modal.classList.remove('open');
    document.body.style.overflow = '';
    currentOpenThesisId = null;
  }
}

function initModalEvents() {
  const modal = document.getElementById('thesis-modal');
  const closeBtn = document.getElementById('modal-close-btn');
  const btnClose = document.getElementById('modal-btn-close');
  const downloadBtn = document.getElementById('modal-btn-download');

  if (closeBtn) closeBtn.addEventListener('click', closeThesisModal);
  if (btnClose) btnClose.addEventListener('click', closeThesisModal);

  // Cerrar al hacer clic en el backdrop fuera del diálogo
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeThesisModal();
    });
  }

  // Cerrar con la tecla Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeThesisModal();
  });

  // Botón de descargar PDF (usa la ventana de impresión nativa optimizada)
  if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
      window.print();
    });
  }
}

/**
 * 7. Desplegable de Navegación Superior Izquierda
 */
function initNavDropdown() {
  const toggleBtn = document.getElementById('nav-dropdown-toggle');
  const dropdownMenu = document.getElementById('nav-dropdown-menu');
  const dropdown = document.getElementById('nav-dropdown');

  if (!toggleBtn || !dropdownMenu) return;

  function toggleDropdown(e) {
    e.stopPropagation();
    const isOpen = dropdownMenu.classList.contains('open');
    if (isOpen) {
      closeDropdown();
    } else {
      openDropdown();
    }
  }

  function openDropdown() {
    dropdownMenu.classList.add('open');
    toggleBtn.classList.add('active');
    toggleBtn.setAttribute('aria-expanded', 'true');
  }

  function closeDropdown() {
    dropdownMenu.classList.remove('open');
    toggleBtn.classList.remove('active');
    toggleBtn.setAttribute('aria-expanded', 'false');
  }

  toggleBtn.addEventListener('click', toggleDropdown);

  // Cerrar al hacer clic en cualquier opción del desplegable
  const items = dropdownMenu.querySelectorAll('.dropdown-item');
  items.forEach(item => {
    item.addEventListener('click', () => {
      closeDropdown();
    });
  });

  // Cerrar al hacer clic fuera del desplegable
  document.addEventListener('click', (e) => {
    if (dropdown && !dropdown.contains(e.target)) {
      closeDropdown();
    }
  });

  // Cerrar con la tecla Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && dropdownMenu.classList.contains('open')) {
      closeDropdown();
    }
  });
}

/**
 * 7b. Menú Móvil (compatibilidad retroactiva)
 */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-drawer');

  if (toggleBtn && drawer) {
    toggleBtn.addEventListener('click', () => {
      drawer.classList.toggle('open');
    });

    const mobileLinks = drawer.querySelectorAll('.mobile-link');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        drawer.classList.remove('open');
      });
    });
  }
}

/**
 * 8. Modal Sobre Mí
 */
function initAboutModal() {
  const modal = document.getElementById('about-modal');
  const closeBtn = document.getElementById('about-modal-close-btn');
  const btnClose = document.getElementById('about-modal-btn-close');

  function openModal(e) {
    if (e) e.preventDefault();
    if (modal) {
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeModal() {
    if (modal) {
      modal.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  // Elementos que abren el modal Sobre Mí:
  const triggers = [
    document.getElementById('about-vignette-btn'),
    document.getElementById('hero-about-link')
  ];

  triggers.forEach(trig => {
    if (trig) trig.addEventListener('click', openModal);
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (btnClose) btnClose.addEventListener('click', closeModal);

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('open')) {
      closeModal();
    }
  });
}

/**
 * 9. Scroll Reveal con IntersectionObserver para transiciones fluidas
 */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  if (!('IntersectionObserver' in window)) {
    elements.forEach(el => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    rootMargin: '0px 0px -40px 0px',
    threshold: 0.1
  });

  elements.forEach(el => observer.observe(el));
}

/**
 * 10. Ticker de Cotizaciones de Mercado e Índices en Tiempo Real
 */
function initTickerTape() {
  const track = document.getElementById('ticker-track');
  if (!track || !INVESTOR_DATA.marketTicker) return;

  const itemsHtml = INVESTOR_DATA.marketTicker.map(item => {
    let badgeClass = 'badge-index';
    if (item.type === 'thesis') {
      badgeClass = (item.badge && (item.badge.includes('CERRADA') || item.badge.includes('MONETIZADA'))) ? 'badge-closed' : 'badge-thesis';
    }
    const chgClass = item.isPositive ? 'chg-up' : 'chg-down';
    const arrow = item.isPositive ? '▲' : '▼';
    const isThesis = item.type === 'thesis';

    const innerContent = `
      <span class="ticker-item-badge ${badgeClass}">${item.badge}</span>
      <span class="ticker-item-name">${item.name}</span>
      <span class="ticker-item-price" data-ticker-price="${item.symbol}">${item.price}</span>
      <span class="ticker-item-chg ${chgClass}" data-ticker-chg="${item.symbol}">
        <span class="ticker-arrow">${arrow}</span>
        <span class="ticker-val">${item.changePct}</span>
      </span>
    `;

    if (isThesis) {
      return `
        <div class="ticker-item is-thesis" data-symbol="${item.symbol}">
          <a href="${(INVESTOR_DATA.theses.find(t => t.symbol === item.symbol) || {}).page || '#tesis'}" class="ticker-item-link" title="Leer la tesis de ${item.name}">
            ${innerContent}
          </a>
          <span class="ticker-item-separator">/</span>
        </div>
      `;
    } else {
      return `
        <div class="ticker-item is-index" data-symbol="${item.symbol}">
          <span class="ticker-item-inner">
            ${innerContent}
          </span>
          <span class="ticker-item-separator">/</span>
        </div>
      `;
    }
  }).join('');

  track.innerHTML = `
    <div class="ticker-content" id="ticker-content-primary">${itemsHtml}</div>
    <div class="ticker-content" id="ticker-content-clone" aria-hidden="true">${itemsHtml}</div>
  `;
}

/**
 * 11. Seguimiento de Cotizaciones en Vivo y Recálculo Dinámico de Potencial a Objetivo
 */
// La acción .github/workflows/cotizaciones.yml renueva este archivo cada 15 minutos en horario de mercado
const QUOTES_URL = 'https://raw.githubusercontent.com/Fig4r0/figaro/cotizaciones/cotizaciones.json';

async function initDynamicQuotes() {
  async function fetchAndApplyQuotes() {
    try {
      const res = await fetch(QUOTES_URL, { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      if (!data || !data.quotes) return;
      // No pisar los precios de data.js con un archivo más antiguo
      if (Date.parse(data.timestamp) < Date.parse(INVESTOR_DATA.quotesUpdatedAt)) return;

      const quotes = data.quotes;
      const hora = document.getElementById('hero-hora');
      if (hora) hora.textContent = new Date(data.timestamp).toLocaleString('es-ES', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });

      // 1. Actualización de las Tesis en Tarjetas y Modales
      INVESTOR_DATA.theses.forEach(thesis => {
        const q = quotes[thesis.symbol];
        if (q && typeof q.price === 'number') {
          const livePrice = q.price;
          thesis.currentPriceNum = livePrice;

          // Formateo según divisa
          if (thesis.currency === '$') {
            thesis.currentPrice = `$${livePrice.toFixed(2)}`;
          } else if (thesis.currency === 'p') {
            thesis.currentPrice = `${livePrice.toFixed(2).replace('.', ',')} p`; // peniques, bolsa de Londres
          } else {
            thesis.currentPrice = `${livePrice.toFixed(2).replace('.', ',')} €`;
          }

          // Recalcular % de potencial al precio objetivo si la tesis no está cerrada
          if (thesis.status !== 'closed' && thesis.targetPriceNum && livePrice > 0) {
            const calculatedUpside = ((thesis.targetPriceNum - livePrice) / livePrice) * 100;
            const sign = calculatedUpside >= 0 ? '+' : '';
            thesis.upside = `${sign}${calculatedUpside.toFixed(2).replace('.', ',')}%`;
          }

          // Actualizar elementos en las tarjetas del DOM
          const priceEls = document.querySelectorAll(`[data-ticker="${thesis.symbol}"] .price-val`);
          priceEls.forEach(el => {
            el.textContent = thesis.currentPrice;
          });

          const upsideEls = document.querySelectorAll(`[data-upside-ticker="${thesis.symbol}"]`);
          upsideEls.forEach(el => {
            el.textContent = thesis.upside;
            el.className = `val ${thesis.upside.startsWith('-') ? 'text-danger' : 'text-success'} upside-val`;
          });

          // Si el modal está abierto con esta tesis, actualizar en caliente
          if (currentOpenThesisId === thesis.id) {
            const modalPrice = document.getElementById('modal-current-price');
            const modalUpside = document.getElementById('modal-return');
            if (modalPrice) modalPrice.textContent = thesis.currentPrice;
            if (modalUpside) {
              modalUpside.textContent = thesis.upside;
              modalUpside.className = thesis.upside.startsWith('-') ? 'text-danger' : 'text-success';
            }
          }
        }
      });

      // 2. Actualización de Cotizaciones e Índices en la Cinta Superior (Ticker Tape)
      if (INVESTOR_DATA.marketTicker) {
        INVESTOR_DATA.marketTicker.forEach(item => {
          const q = quotes[item.symbol];
          if (q && typeof q.price === 'number') {
            const livePrice = q.price;
            item.priceNum = livePrice;

            // Formatear precio
            let formattedPrice = '';
            if (item.currency === '$') {
              formattedPrice = `$${livePrice.toFixed(2)}`;
            } else if (item.currency === '€' || item.currency === 'p') {
              formattedPrice = `${livePrice.toFixed(2).replace('.', ',')} ${item.currency}`;
            } else {
              // Puntos de índice con separador de miles
              formattedPrice = `${new Intl.NumberFormat('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: 'always' }).format(livePrice)} pts`;
            }
            item.price = formattedPrice;

            // Formatear variación porcentual
            const chg = typeof q.changePct === 'number' ? q.changePct : 0;
            const isPos = chg >= 0;
            item.isPositive = isPos;
            const sign = isPos ? '+' : '';
            const chgStr = `${sign}${chg.toFixed(2).replace('.', ',')}%`;
            item.changePct = chgStr;

            // Actualizar precio en el ticker DOM
            const priceEls = document.querySelectorAll(`[data-ticker-price="${item.symbol}"]`);
            priceEls.forEach(el => {
              el.textContent = formattedPrice;
            });

            // Actualizar variación y color en el ticker DOM
            const chgEls = document.querySelectorAll(`[data-ticker-chg="${item.symbol}"]`);
            chgEls.forEach(el => {
              el.className = `ticker-item-chg ${isPos ? 'chg-up' : 'chg-down'}`;
              el.innerHTML = `<span class="ticker-arrow">${isPos ? '▲' : '▼'}</span><span class="ticker-val">${chgStr}</span>`;
            });
          }
        });
      }
    } catch (err) {
      console.warn('Live quotes update: manteniendo precios base de data.js', err);
    }
  }

  // Ejecución inicial
  fetchAndApplyQuotes();

  // Actualización periódica cada 2 minutos
  setInterval(fetchAndApplyQuotes, 120000);
}

/**
 * 11. Sección de Actualidad & Cobertura de Mercado
 */
function initNewsSection() {
  const container = document.getElementById('news-cards-container');
  const tabs = document.querySelectorAll('.news-tab-btn');
  const lastUpdatedEl = document.getElementById('news-last-updated-date');
  const thesesCountEl = document.getElementById('theses-news-count');
  const macroCountEl = document.getElementById('macro-news-count');

  if (!container || !INVESTOR_DATA.marketNews) return;

  const marketNews = INVESTOR_DATA.marketNews;
  if (lastUpdatedEl && marketNews.lastUpdated) {
    lastUpdatedEl.textContent = marketNews.lastUpdated;
  }

  const thesesNews = marketNews.theses || [];
  const macroNews = marketNews.macro || [];

  if (thesesCountEl) thesesCountEl.textContent = thesesNews.length;
  if (macroCountEl) macroCountEl.textContent = macroNews.length;

  let currentTab = 'macro';

  function renderNews(tab) {
    const items = tab === 'macro' ? macroNews : thesesNews;
    container.innerHTML = '';

    if (items.length === 0) {
      container.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 36px; background: var(--bg-card); border-radius: 12px; border: 1px dashed var(--border-subtle);">
          <p style="color: var(--text-muted);">No hay noticias registradas en esta categoría.</p>
        </div>
      `;
      return;
    }

    items.forEach((item, index) => {
      const card = document.createElement('article');
      card.className = 'news-card';
      card.style.animation = `tabFadeIn 0.35s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.05}s both`;

      let badgeClass = 'badge-macro';
      if (item.badgeType === 'positive') badgeClass = 'badge-positive';
      else if (item.badgeType === 'neutral') badgeClass = 'badge-neutral';

      card.innerHTML = `
        <div class="news-card-header">
          <div class="news-header-meta">
            <span class="news-ticker-pill">${item.ticker}</span>
            <span class="news-source-meta">${item.source} · ${item.date}</span>
          </div>
          <span class="news-status-badge ${badgeClass}">${item.badge}</span>
        </div>

        <h3 class="news-card-title">${item.title}</h3>
        <p class="news-card-summary">${item.summary}</p>
        ${item.url ? `<a class="news-card-link" href="${item.url}" target="_blank" rel="noopener noreferrer">Leer fuente ↗</a>` : ''}
      `;

      container.appendChild(card);
    });
  }

  // Pestañas
  tabs.forEach(tabBtn => {
    tabBtn.addEventListener('click', () => {
      tabs.forEach(b => b.classList.remove('active'));
      tabBtn.classList.add('active');
      currentTab = tabBtn.dataset.tab;
      renderNews(currentTab);
    });
  });

  // Render inicial: Actualidad Económica ('macro')
  renderNews('macro');
}

// Exponer funciones globales para interacción HTML nativa
window.toggleDeepDive = toggleDeepDive;
window.openThesisModal = openThesisModal;
window.closeThesisModal = closeThesisModal;

