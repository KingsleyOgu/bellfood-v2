/* Menu page: category tabs, search, sort and the meal grid */
document.addEventListener('DOMContentLoaded', () => {
  'use strict';
  if (!window.BF) return;
  const { fmt, esc, menu, $ } = BF;
  const CATS = window.BELLEFOOD_CATEGORIES;
  let cat = 'All Meals', query = '', sort = 'featured';

  const param = new URLSearchParams(location.search).get('category');
  if (param && CATS.includes(param)) cat = param;

  const tabs = $('#category-tabs'), grid = $('#menu-grid'), count = $('#menu-count');
  const search = $('#menu-search'), sorter = $('#menu-sort');

  function renderTabs() {
    tabs.innerHTML = CATS.map((c) => `<button class="chip" role="tab" type="button" data-cat="${esc(c)}" aria-selected="${c === cat}">${esc(c)}</button>`).join('');
    const on = tabs.querySelector('[aria-selected="true"]');
    if (on && on.scrollIntoView) on.scrollIntoView({ inline: 'center', block: 'nearest' });
  }

  function renderGrid() {
    const q = query.trim().toLowerCase();
    let items = menu.filter((m) => (cat === 'All Meals' || m.category === cat) &&
      (!q || m.name.toLowerCase().includes(q) || m.desc.toLowerCase().includes(q) || m.category.toLowerCase().includes(q)));
    if (sort === 'price-asc') items = items.slice().sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') items = items.slice().sort((a, b) => b.price - a.price);

    count.textContent = `${items.length} meal${items.length === 1 ? '' : 's'}${cat !== 'All Meals' ? ' in ' + cat : ''}`;

    if (!items.length) {
      grid.innerHTML = `<div class="col-12"><div class="empty"><div class="ring"><i class="bi bi-search"></i></div><h2 class="bf-h3">No meals match your search</h2><p class="text-variant">Clear your search or switch back to All Meals.</p><button class="btn btn-bf" type="button" id="reset-filters">Show All Meals</button></div></div>`;
      return;
    }
    grid.innerHTML = items.map((m, i) => `
      <div class="col-6 col-lg-4">
        <article class="bf-card meal" data-tilt data-tilt-in data-delay="${i % 3}">
          <button type="button" class="bf-media" data-qv="${m.id}" aria-label="View details for ${esc(m.name)}"><img src="${esc(m.image)}" alt="${esc(m.name)}" loading="lazy" decoding="async" referrerpolicy="no-referrer"></button>
          <div class="body">
            <div class="d-flex justify-content-between align-items-center gap-2"><span class="cat text-truncate">${esc(m.category)}</span><span class="price">${fmt(m.price)}</span></div>
            <h2><button type="button" class="p-0 border-0 bg-transparent text-start" style="font:inherit;color:inherit" data-qv="${m.id}">${esc(m.name)}</button></h2>
            <p class="d-none d-sm-block">${esc(m.desc)}</p>
          </div>
          <div class="foot"><button type="button" class="btn btn-bf" data-add="${m.id}">Add to Order</button></div>
        </article>
      </div>`).join('');
    if (window.BFMotion) BFMotion.refresh();
  }

  function setCat(c) {
    cat = c; renderTabs(); renderGrid();
    try { const u = new URL(location.href); c === 'All Meals' ? u.searchParams.delete('category') : u.searchParams.set('category', c); history.replaceState(null, '', u); } catch (e) { /* file:// */ }
  }

  tabs.addEventListener('click', (e) => { const b = e.target.closest('[data-cat]'); if (b) setCat(b.dataset.cat); });
  search.addEventListener('input', () => { query = search.value; renderGrid(); });
  sorter.addEventListener('change', () => { sort = sorter.value; renderGrid(); });
  grid.addEventListener('click', (e) => { if (e.target.closest('#reset-filters')) { query = ''; search.value = ''; setCat('All Meals'); } });

  renderTabs(); renderGrid();
});
