/* =========================================================================
   BELLEFOOD core: shared layout (header, footer, drawers), cart, quick view
   ========================================================================= */
(function () {
  'use strict';

  const C = window.BELLEFOOD;
  const MENU = window.BELLEFOOD_MENU;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const fmt = (n) => '\u20A6' + Number(n).toLocaleString('en-NG');
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const find = (id) => MENU.find((m) => m.id === id);
  const waUrl = (msg) => 'https://wa.me/' + C.whatsappNumber + (msg ? '?text=' + encodeURIComponent(msg) : '');
  const media = (src, alt, cls = '') =>
    `<div class="bf-media ${cls}"><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async" referrerpolicy="no-referrer"></div>`;

  document.documentElement.classList.add('js-motion');

  /* ---------------- Cart state ---------------- */
  let cart = (function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(C.cartKey) || '[]');
      return Array.isArray(raw) ? raw.filter((i) => i && find(i.id) && i.qty > 0).map((i) => ({ id: i.id, qty: i.qty | 0, notes: i.notes || '' })) : [];
    } catch (e) { return []; }
  })();

  function persist() {
    try { localStorage.setItem(C.cartKey, JSON.stringify(cart)); } catch (e) { /* private mode */ }
    renderCart();
    document.dispatchEvent(new CustomEvent('bf:cart'));
  }
  const lines = () => cart.map((c, index) => ({ ...c, index, meal: find(c.id) }));
  const totals = () => {
    const count = cart.reduce((s, c) => s + c.qty, 0);
    const subtotal = cart.reduce((s, c) => s + (find(c.id)?.price || 0) * c.qty, 0);
    return { count, subtotal };
  };
  const api = {
    get: lines,
    totals,
    add(id, qty = 1, notes = '') {
      const m = find(id); if (!m) return;
      const hit = cart.find((c) => c.id === id && (c.notes || '') === (notes || ''));
      if (hit) hit.qty += qty; else cart.push({ id, qty, notes: notes || '' });
      persist();
      toast(`Added ${m.name} to your order`);
      const badge = $('#nav-cart-count'); if (badge) { badge.classList.remove('bump'); void badge.offsetWidth; badge.classList.add('bump'); }
    },
    change(index, delta) { if (!cart[index]) return; cart[index].qty += delta; if (cart[index].qty <= 0) cart.splice(index, 1); persist(); },
    remove(index) { cart.splice(index, 1); persist(); },
    set(items) { cart = items.slice(); persist(); },
    clear() { cart = []; persist(); }
  };

  /* ---------------- Layout ---------------- */
  const PAGES = [
    ['home', 'index.html', 'Home'],
    ['menu', 'menu.html', 'Menu'],
    ['about', 'about.html', 'About Us'],
    ['contact', 'contact.html', 'Contact'],
    ['faq', 'faq.html', 'FAQ']
  ];
  const current = document.body.dataset.page;
  const cur = (k) => (k === current ? ' aria-current="page"' : '');

  function headerHTML() {
    return `
    <a class="sr-only-focusable" href="#main">Skip to content</a>
    <header class="bf-header">
      <div class="container-bf bar">
        <a class="bf-brand" href="index.html" aria-label="BELLEFOOD home">
          <img src="assets/img/logo-full.png" alt="BELLEFOOD: Good Food, Great Memories" width="889" height="769">
        </a>
        <nav class="bf-nav" aria-label="Primary">
          ${PAGES.map((p) => `<a href="${p[1]}"${cur(p[0])}>${p[2]}</a>`).join('')}
        </nav>
        <div class="d-flex align-items-center gap-2 gap-md-3">
          <button class="icon-btn" type="button" data-bs-toggle="offcanvas" data-bs-target="#cart-drawer" aria-controls="cart-drawer" aria-label="Open your order">
            <i class="bi bi-bag"></i><span class="cart-count" id="nav-cart-count">0</span>
          </button>
          <a class="btn btn-bf d-none d-sm-inline-flex" href="menu.html">Order Now</a>
          <button class="icon-btn square d-md-none" type="button" data-bs-toggle="offcanvas" data-bs-target="#mobile-nav" aria-controls="mobile-nav" aria-label="Open menu"><i class="bi bi-list fs-4"></i></button>
        </div>
      </div>
    </header>`;
  }

  function footerHTML() {
    return `
    <footer class="bf-footer">
      <div class="container-bf">
        <div class="row g-4 g-lg-5">
          <div class="col-lg-4">
            <img class="foot-logo" src="assets/img/logo-full.png" alt="BELLEFOOD: Good Food, Great Memories" width="889" height="769">
            <p class="mb-0" style="max-width:38ch">Contemporary Nigerian food brand in Lagos serving freshly prepared rice specials, rich soups, grilled proteins, small chops and chilled drinks.</p>
          </div>
          <div class="col-6 col-lg-2">
            <h4>QUICK LINKS</h4>
            ${PAGES.map((p) => `<a href="${p[1]}">${p[2]}</a>`).join('')}
          </div>
          <div class="col-6 col-lg-3">
            <h4>MENU CATEGORIES</h4>
            ${window.BELLEFOOD_CATEGORIES.slice(1).map((c) => `<a href="menu.html?category=${encodeURIComponent(c).replace(/%20/g, '+')}">${esc(c)}</a>`).join('')}
          </div>
          <div class="col-lg-3">
            <h4>ORDER &amp; CONNECT</h4>
            <a href="${waUrl()}" data-wa target="_blank" rel="noopener"><i class="bi bi-whatsapp"></i>WhatsApp: ${esc(C.phoneDisplay)}</a>
            <a href="tel:${esc(C.phoneHref)}"><i class="bi bi-telephone"></i>Call: ${esc(C.phoneDisplay)}</a>
            <a href="${esc(C.instagramUrl)}" target="_blank" rel="noopener"><i class="bi bi-instagram"></i>${esc(C.instagramHandle)}</a>
          </div>
        </div>
        <div class="legal"><span>&copy; ${new Date().getFullYear()} BELLEFOOD Lagos. All rights reserved.</span><span>${esc(C.tagline)}</span></div>
      </div>
    </footer>`;
  }

  function overlaysHTML() {
    return `
    <div class="offcanvas offcanvas-end cart-drawer" tabindex="-1" id="cart-drawer" aria-labelledby="cart-title">
      <div class="offcanvas-header">
        <div><h2 class="bf-h3 mb-1" id="cart-title">Your Order</h2><p class="mb-0 small text-variant">Review your meals before WhatsApp checkout</p></div>
        <button type="button" class="icon-btn square" data-bs-dismiss="offcanvas" aria-label="Close order"><i class="bi bi-x-lg"></i></button>
      </div>
      <div class="offcanvas-body" id="cart-items"></div>
      <div class="cart-foot" id="cart-foot" hidden>
        <div class="d-flex justify-content-between align-items-center mb-3"><span class="text-variant fw-semibold">Subtotal</span><strong class="fs-5 bf-num" id="cart-subtotal">&#8358;0</strong></div>
        <a class="btn btn-bf w-100" href="checkout.html">Proceed to Checkout</a>
      </div>
    </div>

    <div class="offcanvas offcanvas-end" tabindex="-1" id="mobile-nav" aria-labelledby="mnav-title" style="--bs-offcanvas-width:min(100vw,360px)">
      <div class="offcanvas-header border-bottom">
        <h2 class="bf-h3 mb-0" id="mnav-title">BELLEFOOD</h2>
        <button type="button" class="icon-btn square" data-bs-dismiss="offcanvas" aria-label="Close menu"><i class="bi bi-x-lg"></i></button>
      </div>
      <div class="offcanvas-body d-flex flex-column">
        <nav class="mnav" aria-label="Mobile">${PAGES.map((p) => `<a href="${p[1]}"${cur(p[0])}>${p[2]}</a>`).join('')}</nav>
        <a class="btn btn-bf mt-4" href="menu.html">Order Now</a>
        <a class="btn btn-wa mt-2" href="${waUrl()}" data-wa target="_blank" rel="noopener"><i class="bi bi-whatsapp"></i>Order on WhatsApp</a>
      </div>
    </div>

    <div class="modal fade" id="qv" tabindex="-1" aria-labelledby="qv-title" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered modal-dialog-scrollable" style="max-width:520px">
        <div class="modal-content qv"><div class="modal-body p-0">
          <div class="position-relative">
            <div class="bf-media" id="qv-media"><img id="qv-img" alt="" referrerpolicy="no-referrer"></div>
            <button class="close" type="button" data-bs-dismiss="modal" aria-label="Close"><i class="bi bi-x-lg"></i></button>
          </div>
          <div class="p-4">
            <div class="d-flex justify-content-between align-items-start gap-3 mb-2">
              <div><span class="bf-eyebrow" id="qv-cat"></span><h2 class="bf-h3 mt-1 mb-0" id="qv-title"></h2></div>
              <strong class="fs-5 text-primary-bf bf-num" id="qv-price"></strong>
            </div>
            <p class="text-variant" id="qv-desc"></p>
            <label class="form-label" for="qv-notes">Special instructions (optional)</label>
            <textarea class="form-control mb-3" id="qv-notes" rows="2" placeholder="e.g. Extra pepper sauce, no coleslaw, pack plantain separately"></textarea>
            <div class="d-flex align-items-center gap-3">
              <div class="qty lg"><button type="button" id="qv-dec" aria-label="Decrease quantity"><i class="bi bi-dash-lg"></i></button><output id="qv-qty" aria-live="polite">1</output><button type="button" id="qv-inc" aria-label="Increase quantity"><i class="bi bi-plus-lg"></i></button></div>
              <button class="btn btn-bf flex-grow-1" type="button" id="qv-add">Add to Order</button>
            </div>
          </div>
        </div></div>
      </div>
    </div>

    <a class="wa-float" href="${waUrl('Hello BELLEFOOD, I would like to place an order.')}" data-wa="Hello BELLEFOOD, I would like to place an order." target="_blank" rel="noopener" aria-label="Chat with Bellefood on WhatsApp"><i class="bi bi-whatsapp"></i><span>WhatsApp Order</span></a>

    <div class="cart-bar" id="cart-bar">
      <span class="sum" id="cart-bar-sum">0 Items | &#8358;0</span>
      <button class="btn btn-bf btn-sm" type="button" data-bs-toggle="offcanvas" data-bs-target="#cart-drawer">View Order</button>
    </div>

    <div class="toast-wrap"><div class="toast bf-toast align-items-center" id="bf-toast" role="status" aria-live="polite" aria-atomic="true" data-bs-delay="2400">
      <div class="d-flex"><div class="toast-body d-flex align-items-center gap-2"><i class="bi bi-check-circle-fill"></i><span id="bf-toast-msg"></span></div></div>
    </div></div>`;
  }

  /* ---------------- Cart rendering ---------------- */
  function renderCart() {
    const { count, subtotal } = totals();
    const badge = $('#nav-cart-count'); if (badge) badge.textContent = count;
    document.body.classList.toggle('has-cart-bar', count > 0);
    const sum = $('#cart-bar-sum'); if (sum) sum.textContent = `${count} Item${count === 1 ? '' : 's'} | ${fmt(subtotal)}`;
    const sub = $('#cart-subtotal'); if (sub) sub.textContent = fmt(subtotal);
    const wrap = $('#cart-items'), foot = $('#cart-foot');
    if (!wrap) return;
    if (!cart.length) {
      foot.hidden = true;
      wrap.innerHTML = `<div class="empty"><div class="ring"><i class="bi bi-bag"></i></div><h3 class="bf-h3">Your tray is empty</h3><p class="text-variant mb-3">Add freshly prepared Nigerian meals from our menu to start your order.</p><a class="btn btn-bf" href="menu.html">Explore Our Menu</a></div>`;
      return;
    }
    foot.hidden = false;
    wrap.innerHTML = lines().map(({ meal, qty, notes, index }) => `
      <div class="line-item">
        ${media(meal.image, meal.name, 'thumb')}
        <div class="flex-grow-1 min-w-0">
          <div class="d-flex justify-content-between align-items-start gap-2">
            <h4>${esc(meal.name)}</h4>
            <button class="del-btn" type="button" data-cart="remove" data-i="${index}" aria-label="Remove ${esc(meal.name)}"><i class="bi bi-trash3"></i></button>
          </div>
          ${notes ? `<p class="note">${esc(notes)}</p>` : ''}
          <div class="d-flex justify-content-between align-items-center mt-2">
            <span class="price">${fmt(meal.price * qty)}</span>
            <div class="qty"><button type="button" data-cart="dec" data-i="${index}" aria-label="Decrease quantity"><i class="bi bi-dash-lg"></i></button><output>${qty}</output><button type="button" data-cart="inc" data-i="${index}" aria-label="Increase quantity"><i class="bi bi-plus-lg"></i></button></div>
          </div>
        </div>
      </div>`).join('');
  }

  /* ---------------- Toast ---------------- */
  let toastInst;
  function toast(msg) {
    const el = $('#bf-toast'); if (!el) return;
    $('#bf-toast-msg').textContent = msg;
    toastInst = toastInst || new bootstrap.Toast(el);
    toastInst.show();
  }

  /* ---------------- Quick view ---------------- */
  let qvMeal = null, qvQty = 1, qvModal;
  function openQuickView(id) {
    qvMeal = find(id); if (!qvMeal) return;
    qvQty = 1;
    $('#qv-media').classList.remove('is-broken');
    const img = $('#qv-img'); img.src = qvMeal.image; img.alt = qvMeal.name;
    $('#qv-cat').textContent = qvMeal.category;
    $('#qv-title').textContent = qvMeal.name;
    $('#qv-price').textContent = fmt(qvMeal.price);
    $('#qv-desc').textContent = qvMeal.desc;
    $('#qv-notes').value = '';
    $('#qv-qty').textContent = qvQty;
    qvModal = qvModal || new bootstrap.Modal($('#qv'));
    qvModal.show();
  }

  /* ---------------- Wire up ---------------- */
  function init() {
    const h = $('#bf-header'); if (h) h.outerHTML = headerHTML();
    const f = $('#bf-footer'); if (f) f.outerHTML = footerHTML();
    document.body.insertAdjacentHTML('beforeend', overlaysHTML());

    // The main landmark gets an id for the skip link
    const main = $('main'); if (main && !main.id) main.id = 'main';

    renderCart();

    // Static pages reference photos by key; resolve them from config.js
    $$('img[data-img]').forEach((img) => {
      const u = window.BELLEFOOD_IMAGES[img.dataset.img];
      if (u) { img.referrerPolicy = 'no-referrer'; img.src = u; }
    });

    document.addEventListener('click', (e) => {
      const add = e.target.closest('[data-add]');
      if (add) { api.add(add.dataset.add, 1, ''); return; }
      const qv = e.target.closest('[data-qv]');
      if (qv) { openQuickView(qv.dataset.qv); return; }
      const ct = e.target.closest('[data-cart]');
      if (ct) {
        const i = +ct.dataset.i;
        if (ct.dataset.cart === 'inc') api.change(i, 1);
        if (ct.dataset.cart === 'dec') api.change(i, -1);
        if (ct.dataset.cart === 'remove') api.remove(i);
      }
    });

    $('#qv-dec').addEventListener('click', () => { qvQty = Math.max(1, qvQty - 1); $('#qv-qty').textContent = qvQty; });
    $('#qv-inc').addEventListener('click', () => { qvQty += 1; $('#qv-qty').textContent = qvQty; });
    $('#qv-add').addEventListener('click', () => {
      if (!qvMeal) return;
      api.add(qvMeal.id, qvQty, $('#qv-notes').value.trim());
      qvModal.hide();
    });

    // Food photo fallback if a remote image is unavailable
    document.addEventListener('error', (e) => {
      const t = e.target;
      if (t && t.tagName === 'IMG') { const m = t.closest('.bf-media'); if (m) m.classList.add('is-broken'); }
    }, true);
    $$('.bf-media img').forEach((img) => { if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) img.closest('.bf-media').classList.add('is-broken'); });

    // Keep the cart in sync across tabs
    window.addEventListener('storage', (e) => {
      if (e.key === C.cartKey) { try { cart = JSON.parse(e.newValue || '[]'); } catch (err) { cart = []; } renderCart(); document.dispatchEvent(new CustomEvent('bf:cart')); }
    });
  }

  window.BF = { fmt, esc, find, waUrl, media, toast, openQuickView, cart: api, menu: MENU, config: C, $, $$ };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
