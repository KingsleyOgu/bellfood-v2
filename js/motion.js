/* =========================================================================
   BELLEFOOD motion: one rAF loop drives every scroll-linked 3D effect.
   Effects: hero tilt + pointer parallax, tilt-in reveals, photo wall,
   spinning brand mark, hover tilt. All respect prefers-reduced-motion.
   ========================================================================= */
(function () {
  'use strict';

  const root = document.documentElement;
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
  let reduced = mq.matches;
  root.classList.toggle('reduced', reduced);
  const onMq = () => { reduced = mq.matches; root.classList.toggle('reduced', reduced); schedule(); };
  mq.addEventListener ? mq.addEventListener('change', onMq) : mq.addListener(onMq);

  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const tasks = new Set();
  let raf = 0;

  function schedule() { if (!raf) raf = requestAnimationFrame(frame); }
  function frame() {
    raf = 0;
    const ctx = { y: window.scrollY, vh: window.innerHeight, reduced };
    let again = false;
    tasks.forEach((fn) => { if (fn(ctx)) again = true; });
    if (again) schedule();
  }
  function register(fn) { tasks.add(fn); schedule(); return () => tasks.delete(fn); }

  const setVar = (el, name, val, prec = 3) => {
    const s = typeof val === 'number' ? val.toFixed(prec) : val;
    if (el._v === undefined) el._v = {};
    if (el._v[name] !== s) { el._v[name] = s; el.style.setProperty(name, s); }
  };

  /* ---- Tilt-in reveals (scroll-linked, both directions) ---- */
  let tiltEls = [];
  function refresh() { tiltEls = Array.from(document.querySelectorAll('[data-tilt-in]')); schedule(); }
  register(({ vh, reduced }) => {
    for (const el of tiltEls) {
      if (reduced) { setVar(el, '--ti', 1); continue; }
      const top = el.getBoundingClientRect().top;
      const delay = (parseFloat(el.dataset.delay) || 0) * 0.07;
      const start = vh * 1.0, end = vh * 0.72;
      const p = clamp((start - top) / (start - end) - delay);
      setVar(el, '--ti', 1 - Math.pow(1 - p, 3));
    }
  });

  /* ---- Hero: scroll untilt + pointer parallax ---- */
  const hero = document.querySelector('[data-hero]');
  if (hero) {
    let tx = 0, ty = 0, cx = 0, cy = 0, inside = false;
    if (fine.matches) {
      hero.addEventListener('pointermove', (e) => {
        const r = hero.getBoundingClientRect();
        tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
        ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
        inside = true; schedule();
      });
      hero.addEventListener('pointerleave', () => { tx = 0; ty = 0; schedule(); });
    }
    register(({ y, reduced }) => {
      if (reduced) { setVar(hero, '--hp', 1); setVar(hero, '--mx', 0); setVar(hero, '--my', 0); return false; }
      const h = hero.offsetHeight;
      setVar(hero, '--hp', clamp(y / (h * 0.75)));
      cx += (tx - cx) * 0.1; cy += (ty - cy) * 0.1;
      setVar(hero, '--mx', cx); setVar(hero, '--my', cy);
      return Math.abs(tx - cx) > 0.002 || Math.abs(ty - cy) > 0.002;
    });
  }

  /* ---- Photo wall: tiles swing flat as the row reaches centre ---- */
  const walls = Array.from(document.querySelectorAll('[data-wall]'));
  if (walls.length) register(({ vh, reduced }) => {
    for (const w of walls) {
      if (reduced) { setVar(w, '--wp', 1); continue; }
      const r = w.getBoundingClientRect();
      const d = Math.abs(r.top + r.height / 2 - vh / 2) / (vh * 0.62);
      const p = 1 - clamp(d);
      setVar(w, '--wp', p * p * (3 - 2 * p));
    }
  });

  /* ---- Brand mark spin (page heroes + CTA band) ---- */
  const spinners = Array.from(document.querySelectorAll('[data-spin]'));
  if (spinners.length) register(({ vh, reduced }) => {
    for (const el of spinners) {
      if (reduced) { setVar(el, '--spin', 0); continue; }
      const r = el.getBoundingClientRect();
      const off = (r.top + r.height / 2 - vh / 2) / vh;
      setVar(el, '--spin', clamp(off, -1.2, 1.2) * -60, 1);
    }
  });

  /* ---- Hover tilt for cards (fine pointers only) ---- */
  if (fine.matches) {
    let active = null;
    const reset = (el) => { if (!el) return; el.classList.remove('is-tilting'); el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); };
    document.addEventListener('pointermove', (e) => {
      if (reduced) return;
      const el = e.target.closest && e.target.closest('[data-tilt]');
      if (el !== active) { reset(active); active = el; }
      if (!el) return;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      el.classList.add('is-tilting');
      el.style.setProperty('--rx', ((0.5 - py) * 7).toFixed(2) + 'deg');
      el.style.setProperty('--ry', ((px - 0.5) * 9).toFixed(2) + 'deg');
    }, { passive: true });
    document.addEventListener('pointerleave', () => { reset(active); active = null; });
  }

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  window.addEventListener('load', () => { refresh(); schedule(); });
  document.addEventListener('DOMContentLoaded', () => { refresh(); schedule(); });

  window.BFMotion = { register, refresh, schedule, clamp, setVar, isReduced: () => reduced };
})();
