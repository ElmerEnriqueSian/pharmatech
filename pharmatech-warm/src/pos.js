/**
 * PharmaTech — pos.js
 * Carrito de ventas interactivo
 */

let cart = [];
let invoiceCounter = 48;

// ════════════════════════════════════════════════
// GRILLA DE PRODUCTOS
// ════════════════════════════════════════════════
function renderProductGrid(filter = '') {
  const grid = document.getElementById('product-grid');
  if (!grid) return;
  const f = filter.toLowerCase();
  const list = PRODUCTS.filter(p =>
    !f || p.name.toLowerCase().includes(f) || p.generic.toLowerCase().includes(f) || p.barcode.includes(f)
  );

  if (!list.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;padding:24px;text-align:center;color:var(--text3);font-family:var(--font-mono);">Sin resultados para "${filter}"</div>`;
    return;
  }

  grid.innerHTML = list.map(p => {
    const isOut = p.stock === 0;
    const isLow = p.stock > 0 && p.stock <= 20;
    return `
      <div class="product-tile ${isOut ? 'out' : ''}" data-product-id="${p.id}">
        ${isLow ? `<span class="tile-badge-stock">bajo</span>` : ''}
        <div class="tile-name">${p.name}</div>
        <div class="tile-gen">${p.generic}</div>
        <div class="tile-price">Q ${p.price.toFixed(2)}</div>
        <div class="tile-stock ${isLow ? 'low' : ''}">${isOut ? 'Sin stock' : `${p.stock} uds. · ${p.lot}`}</div>
      </div>`;
  }).join('');

  grid.querySelectorAll('.product-tile:not(.out)').forEach(tile => {
    tile.addEventListener('click', () => addToCart(+tile.dataset.productId));
  });
}

// ════════════════════════════════════════════════
// SCANNER
// ════════════════════════════════════════════════
function scanBarcode() {
  const input = document.getElementById('barcode-input');
  const code = input?.value.trim();
  if (!code) return;
  const prod = PRODUCTS.find(p => p.barcode === code || p.name.toLowerCase().includes(code.toLowerCase()));
  if (prod) {
    addToCart(prod.id);
    showToast(`✓ ${prod.name} añadido`, 'success');
    input.value = '';
    input.focus();
  } else {
    showToast(`Producto no encontrado: "${code}"`, 'error');
  }
}

// ════════════════════════════════════════════════
// CARRITO
// ════════════════════════════════════════════════
function addToCart(productId) {
  const prod = PRODUCTS.find(p => p.id === productId);
  if (!prod || prod.stock === 0) return;
  const ex = cart.find(i => i.productId === productId);
  if (ex) {
    if (ex.qty < prod.stock) ex.qty++;
    else { showToast(`Stock máximo: ${prod.stock} uds.`, 'error'); return; }
  } else {
    cart.push({ productId: prod.id, name: prod.name, lot: prod.lot, price: prod.price, qty: 1 });
  }
  renderCart();
}

function changeQty(productId, delta) {
  const item = cart.find(i => i.productId === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) { cart = cart.filter(i => i.productId !== productId); }
  else {
    const prod = PRODUCTS.find(p => p.id === productId);
    if (prod && item.qty > prod.stock) item.qty = prod.stock;
  }
  renderCart();
}

function removeFromCart(productId) {
  cart = cart.filter(i => i.productId !== productId);
  renderCart();
}

function renderCart() {
  const container = document.getElementById('cart-items');
  const countEl   = document.getElementById('cart-count');
  const subEl     = document.getElementById('cart-subtotal');
  const totEl     = document.getElementById('cart-total');
  if (!container) return;

  if (!cart.length) {
    container.innerHTML = `<div class="cart-empty">
      <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
        <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
      </svg>
      El carrito está vacío
    </div>`;
    countEl.textContent = '0 items';
    subEl.textContent   = 'Q 0.00';
    totEl.textContent   = 'Q 0.00';
    return;
  }

  const totalItems = cart.reduce((s, i) => s + i.qty, 0);
  const subtotal   = cart.reduce((s, i) => s + i.price * i.qty, 0);
  countEl.textContent = `${totalItems} item${totalItems !== 1 ? 's' : ''}`;
  subEl.textContent   = `Q ${subtotal.toFixed(2)}`;
  totEl.textContent   = `Q ${subtotal.toFixed(2)}`;

  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-lot">Lote: ${item.lot} · Q${item.price.toFixed(2)}/u</div>
      </div>
      <div class="cart-qty">
        <div class="qty-btn" data-action="decrement" data-id="${item.productId}">−</div>
        <div class="qty-num">${item.qty}</div>
        <div class="qty-btn" data-action="increment" data-id="${item.productId}">+</div>
      </div>
      <div class="cart-price">Q ${(item.price * item.qty).toFixed(2)}</div>
      <div class="cart-remove" data-remove="${item.productId}" title="Quitar">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
      </div>
    </div>`).join('');

  container.querySelectorAll('.qty-btn').forEach(btn => {
    btn.addEventListener('click', () => changeQty(+btn.dataset.id, btn.dataset.action === 'increment' ? 1 : -1));
  });
  container.querySelectorAll('.cart-remove').forEach(btn => {
    btn.addEventListener('click', () => removeFromCart(+btn.dataset.remove));
  });
}

function procesarVenta() {
  if (!cart.length) { showToast('Agrega productos primero.', 'error'); return; }
  const total  = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const monto  = parseFloat(document.getElementById('monto-pagado')?.value || 0);
  const metodo = document.getElementById('metodo-pago')?.value || 'EFECTIVO';
  const num    = `A-${String(invoiceCounter).padStart(8, '0')}`;

  if (metodo === 'EFECTIVO' && monto > 0 && monto < total) {
    showToast(`Monto insuficiente. Faltan Q ${(total - monto).toFixed(2)}`, 'error'); return;
  }
  const cambio = metodo === 'EFECTIVO' && monto > total ? monto - total : 0;

  invoiceCounter++;
  cart = [];
  renderCart();
  document.getElementById('cliente-nombre').value = '';
  document.getElementById('cliente-nit').value    = '';
  document.getElementById('monto-pagado').value   = '';

  showToast(cambio > 0
    ? `✓ Factura ${num} · Q${total.toFixed(2)} · Cambio Q${cambio.toFixed(2)}`
    : `✓ Factura ${num} · Q${total.toFixed(2)}`, 'success');
}

// ════════════════════════════════════════════════
// INIT
// ════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  renderProductGrid();

  document.getElementById('product-filter')?.addEventListener('input', function() {
    renderProductGrid(this.value);
  });
  document.getElementById('barcode-input')?.addEventListener('keydown', e => {
    if (e.key === 'Enter') scanBarcode();
  });
  document.getElementById('btn-scan')?.addEventListener('click', scanBarcode);
  document.getElementById('btn-procesar-venta')?.addEventListener('click', procesarVenta);
});
