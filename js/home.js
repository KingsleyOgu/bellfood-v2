/* =========================================================================
   Home: pinned 3D plate stage. Page scroll drives a coverflow-style depth
   stack; the section stays pinned while each signature plate comes forward.
   ========================================================================= */
document.addEventListener('DOMContentLoaded', () => {
  'use strict';
  const el = document.querySelector('[data-stage]');
  if (!el || !window.BF || !window.BFMotion) return;

  const { fmt, esc, find, media } = BF;
  const meals = el.dataset.stage.split(',').map((id) => find(id.trim())).filter(Boolean);
  const n = meals.length;
  if (!n) return;
  el.style.setProperty('--stage-n', n);

  const view = el.querySelector('[data-s-view]');
  const list = el.querySelector('[data-s-list]');
    const sticky = el.querySelector('.stage-sticky');

  /* Build cards + rail */
  view.innerHTML = meals.map((m, i) => `
    <article class="stage-card" data-i="${i}" aria-label="${esc(m.name)}">
      ${media(m.image, m.name)}
      <div class="info">
        <div class="top"><span class="cat">${esc(m.category)}</span><span class="price">${fmt(m.price)}</span></div>
        <h3>${esc(m.name)}</h3>
        <p>${esc(m.desc)}</p>
        <div class="acts"><button class="btn btn-bf btn-sm" type="button" data-add="${m.id}">Add to Order</button><button class="btn btn-line btn-sm" type="button" data-qv="${m.id}">Details</button></div>
      </div>
    </article>`).join('');
  list.insertAdjacentHTML('beforeend', meals.map((m, i) => `
    <li><button type="button" data-go="${i}"><span>${esc(m.name)}</span><span class="p">${fmt(m.price)}</span></button></li>`).join(''));
  const cards = Array.from(view.querySelectorAll('.stage-card'));
  const railBtns = Array.from(list.querySelectorAll('button'));

  let active = -1, pos = 0, target = 0;

  function setActive(i) {
    if (i === active) return;
    active = i;
    railBtns.forEach((b, k) => { b.classList.toggle('on', k === i); b.setAttribute('aria-current', k === i ? 'true' : 'false'); });
    cards.forEach((c, k) => {
      const on = k === i;
      c.classList.toggle('is-active', on);
      if (on) { c.removeAttribute('data-go'); c.removeAttribute('aria-hidden'); c.removeAttribute('inert'); }
      else { c.setAttribute('data-go', k); c.setAttribute('aria-hidden', 'true'); c.setAttribute('inert', ''); }
    });
  }

  /* Snap-easing: dwell near whole numbers so each plate "rests" in focus */
  const snap = (v) => {
    const b = Math.floor(v), f = v - b;
    const s = f < 0.5 ? 4 * f * f * f : 1 - Math.pow(-2 * f + 2, 3) / 2;
    return b + s;
  };

  function layout() {
    const mobile = window.innerWidth < 992;
    const cw = cards[0].offsetWidth;
    const xStep = cw * (mobile ? 0.56 : 0.64);
    const base = mobile ? 0 : view.offsetWidth * 0.16;
    const zStep = mobile ? 170 : 250;
    const ry = mobile ? 34 : 42;
    cards.forEach((c, i) => {
      const o = i - pos, a = Math.abs(o);
      const lift = (1 - Math.min(a, 1)) * 50;
      c.style.transform = `translate3d(${(base + o * xStep).toFixed(1)}px, ${(a * 6).toFixed(1)}px, ${(lift - a * zStep).toFixed(1)}px) rotateY(${(BFMotion.clamp(-o, -1.6, 1.6) * ry).toFixed(2)}deg) scale(${(1 - Math.min(a, 2) * 0.05).toFixed(3)})`;
      c.style.opacity = BFMotion.clamp(1 - Math.max(0, a - 1.15) * 0.55, 0, 1).toFixed(3);
      c.style.zIndex = String(100 - Math.round(a * 10));
      c.style.pointerEvents = a > 2.4 ? 'none' : '';
    });
    list.style.setProperty('--sp', n > 1 ? (pos / (n - 1)).toFixed(3) : 0);
    setActive(BFMotion.clamp(Math.round(pos), 0, n - 1));
  }

  function progress(y, vh) {
    const headerH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--bf-header-h')) || 76;
    const range = el.offsetHeight - sticky.offsetHeight;
    const top = el.getBoundingClientRect().top;
    return range > 0 ? BFMotion.clamp((headerH - top) / range) : 0;
  }

  BFMotion.register(({ y, vh, reduced }) => {
    if (reduced) { layout(); return false; }
    target = snap(progress(y, vh) * (n - 1));
    pos += (target - pos) * 0.16;
    if (Math.abs(target - pos) < 0.0015) pos = target;
    layout();
    return pos !== target;
  });

  /* Jump to a plate: scrolls the pinned section (or sets it directly when motion is reduced) */
  function goTo(i) {
    if (BFMotion.isReduced()) { pos = target = i; layout(); return; }
    const headerH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--bf-header-h')) || 76;
    const range = el.offsetHeight - sticky.offsetHeight;
    const secTop = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: secTop - headerH + range * (i / Math.max(1, n - 1)), behavior: 'smooth' });
  }
  el.addEventListener('click', (e) => {
    const go = e.target.closest('[data-go]');
    if (go) { e.preventDefault(); goTo(+go.dataset.go); }
  });
  el.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { if (active < n - 1) { e.preventDefault(); goTo(active + 1); } }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { if (active > 0) { e.preventDefault(); goTo(active - 1); } }
  });

  layout();
});
