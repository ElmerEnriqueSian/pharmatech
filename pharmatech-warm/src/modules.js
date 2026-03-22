/**
 * PharmaTech — modules.js
 * Tablas de productos, lotes, ventas, formulario
 */

// ════════════════════════════════════════════════
// HELPERS
// ════════════════════════════════════════════════
function badge(status) {
  const m = {
    active:          '<span class="badge badge-green">Activo</span>',
    'low-stock':     '<span class="badge badge-amber">Stock bajo</span>',
    expiring:        '<span class="badge badge-amber">Por vencer</span>',
    expired:         '<span class="badge badge-red">Vencido</span>',
    ACTIVO:          '<span class="badge badge-green">Activo</span>',
    POR_VENCER:      '<span class="badge badge-amber">Por vencer</span>',
    VENCIDO:         '<span class="badge badge-red">Vencido</span>',
    AGOTADO:         '<span class="badge badge-gray">Agotado</span>',
    COMPLETADA:      '<span class="badge badge-green">Completada</span>',
    ANULADA:         '<span class="badge badge-red">Anulada</span>',
    DEVUELTA_PARCIAL:'<span class="badge badge-amber">Dev. parcial</span>',
    EFECTIVO:        '<span class="badge badge-blue">Efectivo</span>',
    TARJETA:         '<span class="badge badge-blue">Tarjeta</span>',
    TRANSFERENCIA:   '<span class="badge badge-blue">Transferencia</span>',
  };
  return m[status] ?? `<span class="badge badge-gray">${status}</span>`;
}

// ════════════════════════════════════════════════
// TABLA PRODUCTOS
// ════════════════════════════════════════════════
function renderProductosTable(search = '', cat = '') {
  const tbody = document.getElementById('productos-tbody');
  if (!tbody) return;
  const s = search.toLowerCase();
  const list = PRODUCTS.filter(p => {
    const ms = !s || p.name.toLowerCase().includes(s) || p.generic.toLowerCase().includes(s) || p.barcode.includes(s);
    const mc = !cat || p.category === cat;
    return ms && mc;
  });

  if (!list.length) {
    tbody.innerHTML = `<tr><td colspan="9" style="text-align:center;padding:24px;color:var(--text3);">No se encontraron productos.</td></tr>`;
    return;
  }

  tbody.innerHTML = list.map((p, i) => {
    const sc = p.stock <= 0 ? 'red' : p.stock <= 20 ? 'amber' : '';
    const ec = p.status === 'expiring' ? 'amber' : p.status === 'expired' ? 'red' : '';
    return `<tr style="animation: fadeUp 0.2s ${i * 0.03}s both; opacity:0;">
      <td><strong>${p.name}</strong></td>
      <td style="color:var(--text2)">${p.generic}</td>
      <td><span class="badge badge-blue">${p.form}</span></td>
      <td class="mono">${p.barcode}</td>
      <td class="accent">Q ${p.price.toFixed(2)}</td>
      <td class="mono ${sc}">${p.stock}</td>
      <td class="mono ${ec}">${p.expiry}</td>
      <td>${badge(p.status)}</td>
      <td><div style="display:flex;gap:6px;">
        <button class="btn btn-ghost btn-sm">Editar</button>
        <button class="btn btn-ghost btn-sm">Lotes</button>
      </div></td>
    </tr>`;
  }).join('');
}

// ════════════════════════════════════════════════
// TABLA LOTES
// ════════════════════════════════════════════════
function renderLotesTable(estado = '') {
  const tbody = document.getElementById('lotes-tbody');
  if (!tbody) return;
  const list = estado ? LOTS.filter(l => l.status === estado) : LOTS;

  tbody.innerHTML = list.map((l, i) => {
    const ec = l.status === 'VENCIDO' ? 'red' : l.status === 'POR_VENCER' ? 'amber' : '';
    const sc = l.current <= 20 ? 'amber' : '';
    return `<tr style="animation: fadeUp 0.2s ${i * 0.04}s both; opacity:0;">
      <td><strong>${l.product}</strong></td>
      <td class="mono">${l.lot}</td>
      <td style="color:var(--text2)">${l.supplier}</td>
      <td class="mono">${l.entry}</td>
      <td class="mono ${ec}">${l.expiry}</td>
      <td class="mono">${l.initial}</td>
      <td class="mono ${sc}">${l.current}</td>
      <td>${badge(l.status)}</td>
    </tr>`;
  }).join('');
}

// ════════════════════════════════════════════════
// TABLA VENTAS
// ════════════════════════════════════════════════
function renderVentasTable(search = '') {
  const tbody = document.getElementById('ventas-tbody');
  if (!tbody) return;
  const s = search.toLowerCase();
  const list = RECENT_SALES.filter(v =>
    !s || v.invoice.toLowerCase().includes(s) || v.client.toLowerCase().includes(s) || v.nit.toLowerCase().includes(s)
  );

  tbody.innerHTML = list.map((v, i) => {
    const ts = v.status === 'ANULADA'
      ? 'text-decoration:line-through;color:var(--text3)'
      : 'color:var(--accent);font-family:var(--font-mono)';
    return `<tr style="animation: fadeUp 0.2s ${i * 0.04}s both; opacity:0;">
      <td class="mono">${v.invoice}</td>
      <td class="mono">${v.date}</td>
      <td>${v.client}</td>
      <td class="mono">${v.nit}</td>
      <td>${v.cashier}</td>
      <td>${badge(v.method)}</td>
      <td style="${ts}">Q ${v.total.toFixed(2)}</td>
      <td>${badge(v.status)}</td>
      <td>${v.status !== 'ANULADA'
        ? `<button class="btn btn-ghost btn-sm" onclick="showToast('Imprimiendo ${v.invoice}...')">🖨 Imprimir</button>`
        : '<span style="color:var(--text3)">—</span>'}</td>
    </tr>`;
  }).join('');
}

// Dashboard — 5 filas
function renderDashboardVentas() {
  const tbody = document.getElementById('dashboard-ventas-tbody');
  if (!tbody) return;
  tbody.innerHTML = RECENT_SALES.slice(0, 5).map((v, i) => {
    const ts = v.status === 'ANULADA'
      ? 'text-decoration:line-through;color:var(--text3)'
      : 'color:var(--accent);font-family:var(--font-mono)';
    return `<tr style="animation: fadeUp 0.2s ${i * 0.05}s both; opacity:0;">
      <td class="mono">${v.invoice}</td>
      <td>${v.client}</td>
      <td>${v.cashier}</td>
      <td style="${ts}">Q ${v.total.toFixed(2)}</td>
      <td>${badge(v.status)}</td>
    </tr>`;
  }).join('');
}

// ════════════════════════════════════════════════
// FORMULARIO NUEVO PRODUCTO
// ════════════════════════════════════════════════
function guardarProducto() {
  const nombre     = document.getElementById('np-nombre-comercial')?.value.trim();
  const generico   = document.getElementById('np-nombre-generico')?.value.trim();
  const precio     = parseFloat(document.getElementById('np-precio-venta')?.value || 0);
  const principios = document.getElementById('np-principios')?.value.trim();
  const fabricante = document.getElementById('np-fabricante')?.value.trim();

  if (!nombre || !generico || !principios || !fabricante) {
    showToast('Completa los campos obligatorios (*)', 'error'); return;
  }
  if (precio <= 0) {
    showToast('El precio de venta debe ser mayor a Q 0.00', 'error'); return;
  }

  showToast(`✓ Producto "${nombre}" guardado correctamente`, 'success');

  document.querySelectorAll('#panel-nuevo-producto input, #panel-nuevo-producto textarea').forEach(el => {
    el.value = el.id === 'np-stock-minimo' ? '10' : '';
  });

  setTimeout(() => showPanel('productos'), 1500);
}

// ════════════════════════════════════════════════
// INIT
// ════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  renderProductosTable();
  renderLotesTable();
  renderVentasTable();
  renderDashboardVentas();

  const sp = document.getElementById('productos-search');
  const sc = document.getElementById('productos-categoria');
  sp?.addEventListener('input', () => renderProductosTable(sp.value, sc?.value));
  sc?.addEventListener('change', () => renderProductosTable(sp?.value, sc.value));

  document.getElementById('lotes-filtro-estado')?.addEventListener('change', function() {
    renderLotesTable(this.value);
  });
  document.getElementById('ventas-search')?.addEventListener('input', function() {
    renderVentasTable(this.value);
  });
  document.getElementById('btn-guardar-producto')?.addEventListener('click', guardarProducto);
});
