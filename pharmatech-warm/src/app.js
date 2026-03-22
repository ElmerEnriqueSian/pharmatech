/**
 * PharmaTech — app.js
 * Navegación, gráficas, reloj, toast, animaciones
 */

// ════════════════════════════════════════════════
// RELOJ EN VIVO
// ════════════════════════════════════════════════
function updateClock() {
  const el = document.getElementById('turno-time');
  if (el) {
    el.textContent = new Date().toLocaleTimeString('es-GT', { hour:'2-digit', minute:'2-digit' });
  }
}
setInterval(updateClock, 1000);
updateClock();

function getFechaHoy() {
  return new Date().toLocaleDateString('es-GT', {
    weekday:'long', day:'numeric', month:'long', year:'numeric'
  });
}

// ════════════════════════════════════════════════
// NAVEGACIÓN
// ════════════════════════════════════════════════
const PAGE_META = {
  dashboard:        { title:'Dashboard',                sub:'Resumen del día' },
  pos:              { title:'Punto de Venta',            sub:'Turno activo' },
  productos:        { title:'Inventario de Productos',   sub:'Gestión y consulta de stock' },
  lotes:            { title:'Lotes y Vencimientos',      sub:'Trazabilidad completa' },
  ventas:           { title:'Historial de Ventas',       sub:'Facturas y devoluciones' },
  'nuevo-producto': { title:'Nuevo Producto',            sub:'Registro farmacéutico completo' },
  reportes:         { title:'Reportes',                  sub:'Análisis por período' },
};

function showPanel(name) {
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

  const panel = document.getElementById('panel-' + name);
  if (panel) panel.classList.add('active');

  const navItem = document.querySelector(`.nav-item[data-panel="${name}"]`);
  if (navItem) navItem.classList.add('active');

  const meta = PAGE_META[name] ?? { title:'PharmaTech', sub:'' };
  document.getElementById('page-title').textContent = meta.title;
  document.getElementById('page-sub').innerHTML = `${meta.sub} · <span id="fecha-hoy">${getFechaHoy()}</span>`;

  if (name === 'dashboard') setTimeout(() => drawBarChart('sales-chart',  SALES_WEEK,   '#f07c2a'), 80);
  if (name === 'reportes')  setTimeout(() => drawBarChart('hourly-chart', SALES_HOURLY, '#f5c842'), 80);

  // Animar KPI values al entrar
  setTimeout(animateKPIs, 120);
}

// Clicks en nav
document.querySelectorAll('.nav-item[data-panel]').forEach(item => {
  item.addEventListener('click', () => showPanel(item.dataset.panel));
});
// Clicks en cualquier botón con data-panel
document.addEventListener('click', e => {
  const btn = e.target.closest('[data-panel]');
  if (btn && !btn.classList.contains('nav-item')) showPanel(btn.dataset.panel);
});

// ════════════════════════════════════════════════
// ANIMACIÓN DE CONTADORES KPI
// ════════════════════════════════════════════════
function animateKPIs() {
  document.querySelectorAll('.panel.active .kpi-value').forEach((el, i) => {
    el.style.animation = 'none';
    el.offsetHeight; // reflow
    el.style.animation = `kpi-count 0.4s cubic-bezier(0.22,1,0.36,1) ${i * 0.08}s both`;
  });
}

// ════════════════════════════════════════════════
// GRÁFICAS DE BARRAS — SVG con animación
// ════════════════════════════════════════════════
function drawBarChart(svgId, data, color) {
  const svg = document.getElementById(svgId);
  if (!svg || !data.length) return;

  const W = 500, H = 160;
  const pad = { top:12, right:10, bottom:30, left:46 };
  const cw = W - pad.left - pad.right;
  const ch = H - pad.top - pad.bottom;
  const maxVal = Math.max(...data.map(d => d.value), 1);
  const bw = cw / data.length;

  let html = `<defs>
    <linearGradient id="bar-grad-${svgId}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%"   stop-color="${color}" stop-opacity="1"/>
      <stop offset="100%" stop-color="${color}" stop-opacity="0.45"/>
    </linearGradient>
  </defs>`;

  // Líneas guía
  [0.25, 0.5, 0.75, 1].forEach(f => {
    const y = pad.top + ch - ch * f;
    const val = Math.round(maxVal * f);
    const lbl = val >= 1000 ? `${(val/1000).toFixed(1)}k` : String(val);
    html += `
      <line x1="${pad.left}" y1="${y}" x2="${W - pad.right}" y2="${y}"
            stroke="#3d3020" stroke-width="0.7" stroke-dasharray="4 4"/>
      <text x="${pad.left - 6}" y="${y + 4}" text-anchor="end"
            fill="#6e5c47" font-size="10"
            font-family="JetBrains Mono, monospace">${lbl}</text>`;
  });

  // Barras + labels + valores al hover
  data.forEach((d, i) => {
    const barH = (d.value / maxVal) * ch;
    const x = pad.left + i * bw + bw * 0.14;
    const y = pad.top + ch - barH;
    const bwInner = bw * 0.72;
    const cx = pad.left + i * bw + bw / 2;
    const delay = i * 0.04;
    const isLast = i === data.length - 1;

    html += `
      <g>
        <rect x="${x}" y="${y}" width="${bwInner}" height="${barH}"
              fill="url(#bar-grad-${svgId})"
              rx="4"
              style="transform-origin: ${x + bwInner/2}px ${pad.top + ch}px;
                     animation: bar-grow 0.5s cubic-bezier(0.22,1,0.36,1) ${delay}s both"
              ${isLast ? `stroke="${color}" stroke-width="1.5"` : ''}/>
        ${isLast ? `<text x="${cx}" y="${y - 5}" text-anchor="middle"
              fill="${color}" font-size="10" font-family="JetBrains Mono, monospace"
              style="animation: fadeIn 0.3s ${delay + 0.3}s both">
              ${d.value >= 1000 ? `${(d.value/1000).toFixed(1)}k` : d.value}
            </text>` : ''}
        <text x="${cx}" y="${H - 8}" text-anchor="middle"
              fill="${isLast ? color : '#6e5c47'}"
              font-size="10"
              font-family="JetBrains Mono, monospace"
              font-weight="${isLast ? '600' : '400'}">${d.label}</text>
      </g>`;
  });

  svg.innerHTML = html;
}

// ════════════════════════════════════════════════
// TABS REPORTES
// ════════════════════════════════════════════════
document.addEventListener('click', e => {
  const tab = e.target.closest('.report-tab');
  if (!tab) return;
  document.querySelectorAll('.report-tab').forEach(t => t.classList.remove('active'));
  tab.classList.add('active');
  const d = REPORT_DATA[tab.dataset.periodo];
  if (!d) return;
  ['rep-total-ventas','rep-sub-ventas','rep-devoluciones','rep-neto','rep-ticket']
    .forEach((id, idx) => {
      const el = document.getElementById(id);
      if (!el) return;
      const vals = [d.ventas, d.sub, d.devoluciones, d.neto, d.ticket];
      el.style.animation = 'none';
      el.offsetHeight;
      el.style.animation = `kpi-count 0.35s cubic-bezier(0.22,1,0.36,1) ${idx*0.06}s both`;
      el.textContent = vals[idx];
    });
});

// ════════════════════════════════════════════════
// TOAST
// ════════════════════════════════════════════════
let toastTimer = null;

function showToast(message, type = 'default') {
  const t = document.getElementById('toast');
  if (!t) return;
  clearTimeout(toastTimer);
  t.textContent = message;
  t.className = 'toast';
  t.classList.add('show');
  if (type === 'error')   t.classList.add('error');
  if (type === 'success') t.classList.add('success');
  toastTimer = setTimeout(() => {
    t.classList.remove('show');
    t.classList.add('hide');
    setTimeout(() => t.className = 'toast', 300);
  }, 3500);
}

// ════════════════════════════════════════════════
// FECHA INICIAL
// ════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  const el = document.getElementById('fecha-hoy');
  if (el) el.textContent = getFechaHoy();

  const hoy = new Date().toISOString().split('T')[0];
  ['ventas-desde','ventas-hasta'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = hoy;
  });

  // Dibujar gráfica del dashboard al cargar
  setTimeout(() => drawBarChart('sales-chart', SALES_WEEK, '#f07c2a'), 200);

  // Botones de exportar
  const btnMap = {
    'btn-export-excel-productos': () => showToast('📊 Exportando inventario a Excel...'),
    'btn-export-lotes':           () => showToast('📊 Exportando lotes a Excel...'),
    'btn-export-ventas-pdf':      () => showToast('📄 Generando PDF de ventas...'),
    'btn-rep-pdf':                () => showToast('📄 Generando PDF del reporte...'),
    'btn-rep-excel':              () => showToast('📊 Exportando reporte a Excel...'),
    'btn-rep-excel-full':         () => showToast('📊 Exportando reporte completo...'),
    'btn-rep-imprimir-cierre':    () => showToast('📄 Generando cierre de turno...'),
    'btn-abrir-scanner':          () => showToast('📷 Scanner disponible al conectar la impresora USB'),
    'btn-guardar-y-lote':         () => { guardarProducto(); },
  };
  Object.entries(btnMap).forEach(([id, fn]) => {
    document.getElementById(id)?.addEventListener('click', fn);
  });
});
