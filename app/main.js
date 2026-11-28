import { deals, CHECKED_LABEL } from './data.js';

const $ = (s) => document.querySelector(s);
const grid = $('#grid'), emptyEl = $('#empty'), line = $('#result-line');
const state = { q:'', cat:'All', store:'All', min:0, signal:'All', sort:'discount' };

// Support ?cat=TVs&min=40&store=Amazon&signal=STRONG&q=oled&sort=saving so views are linkable and screenshot-able.
const params = new URLSearchParams(location.search);
if (params.get('cat')) state.cat = params.get('cat');
if (params.get('store')) state.store = params.get('store');
if (params.get('min')) state.min = +params.get('min') || 0;
if (params.get('signal')) state.signal = params.get('signal');
if (params.get('q')) { state.q = params.get('q'); }
if (params.get('sort')) state.sort = params.get('sort');

const COLORS = { 'TVs':'#264653','Audio':'#7b2d8b','Laptops':'#1d3557','Gaming':'#386641','Phones':'#9d4edd','Home & Kitchen':'#bc6c25','Wearables':'#00707c' };
const BADGE = { 'GENUINE LOW':'b-genuine','STRONG':'b-strong','ROUTINE':'b-routine','INFLATED':'b-inflated' };
const pct = (d) => Math.round((1 - d.price / d.was) * 100);
const money = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
const initials = (t) => t.split(' ').filter(w => /^[A-Za-z0-9]/.test(w)).slice(0,2).map(w => w[0]).join('').toUpperCase();

function chips(el, values, key, fmt) {
  el.innerHTML = '';
  values.forEach(v => {
    const b = document.createElement('button');
    b.className = 'chip' + (String(state[key]) === String(v) ? ' on' : '');
    b.textContent = fmt ? fmt(v) : v;
    b.onclick = () => { state[key] = v; render(); };
    el.appendChild(b);
  });
}

function render() {
  chips($('#cat-chips'), ['All', ...new Set(deals.map(d => d.category))], 'cat');
  chips($('#store-chips'), ['All', ...new Set(deals.map(d => d.store))], 'store');
  chips($('#disc-chips'), [0, 20, 30, 40, 50], 'min', v => v === 0 ? 'Any' : v + '%+ off');
  chips($('#signal-chips'), ['All', 'GENUINE LOW', 'STRONG', 'ROUTINE', 'INFLATED'], 'signal');
  $('#search').value = state.q;
  $('#sort').value = state.sort;

  let list = deals.filter(d =>
    (state.cat === 'All' || d.category === state.cat) &&
    (state.store === 'All' || d.store === state.store) &&
    (state.signal === 'All' || d.signal === state.signal) &&
    pct(d) >= state.min &&
    (state.q === '' || (d.title + ' ' + d.store + ' ' + d.category).toLowerCase().includes(state.q.toLowerCase()))
  );
  const by = { 'discount': (a,b) => pct(b)-pct(a), 'saving': (a,b) => (b.was-b.price)-(a.was-a.price), 'price-low': (a,b) => a.price-b.price, 'price-high': (a,b) => b.price-a.price };
  list.sort(by[state.sort]);

  const totalSaving = list.reduce((s,d) => s + (d.was - d.price), 0);
  $('#stats').innerHTML = `<span><b>${deals.length}</b> checked deals</span><span><b>${new Set(deals.map(d=>d.store)).size}</b> stores</span><span><b>${deals.filter(d=>d.signal==='GENUINE LOW').length}</b> genuine lows</span><span><b>${money(Math.round(deals.reduce((s,d)=>s+d.was-d.price,0)))}</b> total savings on the board</span>`;
  line.textContent = `Showing ${list.length} of ${deals.length} deals — combined saving ${money(Math.round(totalSaving))} vs usual prices. Prices checked ${CHECKED_LABEL}.`;
  emptyEl.hidden = list.length > 0;

  grid.innerHTML = list.map(d => `
    <article class="card">
      <div class="tile" style="background:${COLORS[d.category] || '#444'}">${initials(d.title)}</div>
      <span class="badge ${BADGE[d.signal]}">${d.signal}</span>
      <h3>${d.title}</h3>
      <div class="meta">${d.store} · ${d.category}</div>
      <div class="prices"><span class="now">${money(d.price)}</span><span class="was">${money(d.was)}</span><span class="off">−${pct(d)}%</span></div>
      <p class="evidence">${d.evidence}</p>
      <div class="checked">Checked ${CHECKED_LABEL} · Source: ${d.source}</div>
      <a class="buy" href="${d.url}" target="_blank" rel="noopener">See it at ${d.store} →</a>
    </article>`).join('');
}

$('#search').addEventListener('input', e => { state.q = e.target.value; render(); });
$('#sort').addEventListener('change', e => { state.sort = e.target.value; render(); });
render();
