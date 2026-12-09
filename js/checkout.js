/* Checkout: summary, delivery details and the WhatsApp hand-off */
document.addEventListener('DOMContentLoaded', () => {
  'use strict';
  if (!window.BF) return;
  const { fmt, esc, media, cart, config, waUrl, $ } = BF;
  const DELIVERY = config.deliveryFee;

  const list = $('#checkout-items'), form = $('#checkout-form');
  const SAMPLE = [{ id: 'jollof-chicken', qty: 2, notes: '' }, { id: 'small-chops-box', qty: 1, notes: '' }];

  function render() {
    const lines = cart.get();
    const { subtotal } = cart.totals();
    const delivery = lines.length ? DELIVERY : 0;
    $('#co-subtotal').textContent = fmt(subtotal);
    $('#co-delivery').textContent = fmt(delivery);
    $('#co-total').textContent = fmt(subtotal + delivery);
    $('#complete-btn').disabled = !lines.length;

    if (!lines.length) {
      list.innerHTML = `<div class="empty py-4"><div class="ring"><i class="bi bi-bag"></i></div><h3 class="bf-h3">Your tray is empty</h3><p class="text-variant mb-3">Add meals from the menu, or preview checkout with a sample order.</p><div class="d-flex gap-2 justify-content-center flex-wrap"><a class="btn btn-bf" href="menu.html">Browse Menu</a><button class="btn btn-line" type="button" id="load-sample">Try a sample order</button></div></div>`;
      return;
    }
    list.innerHTML = lines.map(({ meal, qty, notes, index }) => `
      <div class="line-item border-0 border-bottom rounded-0 px-0 bg-transparent">
        ${media(meal.image, meal.name, 'thumb')}
        <div class="flex-grow-1 min-w-0">
          <div class="d-flex justify-content-between align-items-start gap-2">
            <h3 class="bf-title mb-0">${esc(meal.name)}</h3>
            <button class="del-btn" type="button" data-cart="remove" data-i="${index}" aria-label="Remove ${esc(meal.name)}"><i class="bi bi-trash3"></i></button>
          </div>
          <p class="note bf-num">${fmt(meal.price)} each${notes ? ' &middot; ' + esc(notes) : ''}</p>
          <div class="d-flex justify-content-between align-items-center mt-2">
            <div class="qty"><button type="button" data-cart="dec" data-i="${index}" aria-label="Decrease quantity"><i class="bi bi-dash-lg"></i></button><output>${qty}</output><button type="button" data-cart="inc" data-i="${index}" aria-label="Increase quantity"><i class="bi bi-plus-lg"></i></button></div>
            <span class="price">${fmt(meal.price * qty)}</span>
          </div>
        </div>
      </div>`).join('');
  }

  document.addEventListener('bf:cart', render);
  list.addEventListener('click', (e) => { if (e.target.closest('#load-sample')) cart.set(SAMPLE); });

  $('#complete-btn').addEventListener('click', () => {
    if (!form.reportValidity()) return;
    const lines = cart.get(); if (!lines.length) return;
    const val = (id) => $(id).value.trim();
    const { subtotal } = cart.totals();
    const area = $('#cust-area').value;
    const out = ['Hello BELLEFOOD, I would like to place an order:', '', '*Order Items:*'];
    lines.forEach(({ meal, qty, notes }) => {
      out.push(`- ${qty}x ${meal.name} (${fmt(meal.price * qty)})`);
      if (notes) out.push(`  Note: ${notes}`);
    });
    out.push('', `Subtotal: ${fmt(subtotal)}`, `Delivery (${area}): ${fmt(DELIVERY)}`, `*Total: ${fmt(subtotal + DELIVERY)}*`, '',
      '*Customer Details:*', `Name: ${val('#cust-name')}`, `Phone: ${val('#cust-phone')}`, `Address: ${val('#cust-address')}, ${area}`);
    if (val('#cust-notes')) out.push(`Delivery Instructions: ${val('#cust-notes')}`);
    const msg = out.join('\n');
    $('#wa-preview').textContent = msg;
    $('#wa-launch').href = waUrl(msg);
    const box = $('#order-confirmation'); box.hidden = false;
    box.scrollIntoView({ behavior: BFMotion.isReduced() ? 'auto' : 'smooth', block: 'start' });
  });

  render();
});
