// Router dan interaksi: perutean hash, peta ubin, piramida, rebaser,
// filter provinsi, pencarian indikator. Semua berjalan lokal; tanpa jaringan.
import { PROVINCES, INDICATORS, CATEGORIES, REBASER, rebaseFactor, fmt } from './data.js';
import {
  renderOverview, renderPenduduk, renderEkonomi, renderAsean, renderRebaser,
  renderSeri, renderProvinces, renderIndicators, renderSumber, renderAbout,
  tileMap, detailPanel, pyramidFigure,
} from './views.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('.main-nav a, .bottom-nav a')];

const ROUTES = {
  '/': { render: renderOverview, title: 'Beranda' },
  '/penduduk': { render: renderPenduduk, title: 'Penduduk' },
  '/ekonomi': { render: renderEkonomi, title: 'Ekonomi' },
  '/asean': { render: renderAsean, title: 'ASEAN-6' },
  '/rebaser': { render: renderRebaser, title: 'Rebaser IHK' },
  '/provinsi': { render: renderProvinces, title: 'Provinsi' },
  '/indikator': { render: renderIndicators, title: 'Katalog Indikator' },
  '/seri': { render: renderSeri, title: 'Seri Panjang' },
  '/sumber': { render: renderSumber, title: 'Sumber & Metode' },
  '/tentang': { render: renderAbout, title: 'Tentang' },
};

function parseHash() {
  const raw = location.hash.replace(/^#/, '') || '/';
  const [pathPart, queryPart] = raw.split('?');
  return { path: pathPart || '/', query: new URLSearchParams(queryPart ?? '') };
}

function render() {
  const { path, query } = parseHash();
  const route = ROUTES[path] ?? ROUTES['/'];
  app.innerHTML = route.render();
  for (const a of navLinks) a.classList.toggle('active', a.getAttribute('href') === `#${path}`);
  document.title = `${route.title} — Statistik Indonesia`;
  window.scrollTo(0, 0);
  if (path === '/') initOverview();
  if (path === '/penduduk') initPenduduk();
  if (path === '/rebaser') initRebaser();
  if (path === '/provinsi') initProvinces();
  if (path === '/indikator') initIndicators(query);
}

// ---- Overview: chip metrik, ubin peta, panel detail ----
let ovMetric = 'population';
let ovProvince = 'DKI Jakarta';

function bindTiles() {
  for (const t of document.querySelectorAll('#tilemap .tile')) {
    t.addEventListener('click', () => {
      ovProvince = t.dataset.prov;
      for (const x of document.querySelectorAll('#tilemap .tile')) x.classList.toggle('tile-sel', x.dataset.prov === ovProvince);
      document.getElementById('ov-detail').innerHTML = detailPanel(ovProvince);
    });
  }
}

function initOverview() {
  for (const chip of document.querySelectorAll('#metric-chips button')) {
    chip.addEventListener('click', () => {
      ovMetric = chip.dataset.metric;
      for (const c of document.querySelectorAll('#metric-chips button')) c.classList.toggle('active', c === chip);
      document.getElementById('map-holder').innerHTML = tileMap(ovMetric);
      bindTiles();
    });
  }
  bindTiles();
}

// ---- Penduduk: toggle piramida ----
function initPenduduk() {
  for (const b of document.querySelectorAll('#pyr-toggle button')) {
    b.addEventListener('click', () => {
      for (const x of document.querySelectorAll('#pyr-toggle button')) x.classList.toggle('active', x === b);
      document.getElementById('pyr-holder').innerHTML = pyramidFigure(b.dataset.pyr);
    });
  }
}

// ---- Rebaser IHK ----
function initRebaser() {
  const form = document.getElementById('rebase-form');
  const fromSel = document.getElementById('rb-from');
  const toSel = document.getElementById('rb-to');
  fromSel.value = '2015';
  toSel.value = '2025';
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const amount = Number(document.getElementById('rb-amount').value);
    const from = Number(fromSel.value);
    const to = Number(toSel.value);
    const f = rebaseFactor(from, to);
    const out = document.getElementById('rb-result');
    if (!Number.isFinite(amount) || f === null) {
      out.textContent = 'Periksa kembali isian formulirnya.';
      return;
    }
    out.innerHTML = `Rp${fmt(amount)} (${from}) = <strong>Rp${fmt(Math.round(amount * f))} (${to})</strong> — faktor ${fmt(f, 3)}&times; · ${REBASER.stamp}`;
  });
}

// ---- Provinsi: filter, cari, urut, detail ----
let provSort = 'population-desc';

function provinceRowsHtml(list) {
  return list.map((p) => `<tr data-province="${p.name}">
    <td class="prov-name">${p.name}</td><td>${p.island}</td>
    <td class="num">${fmt(p.population)}</td><td class="num">Rp${fmt(p.grdpPc, 1)} jt</td>
    <td class="num">${fmt(p.poverty, 1)}%</td><td class="num">${fmt(p.hdi, 2)}</td>
    <td class="num">${fmt(p.unemployment, 1)}%</td></tr>`).join('');
}

function applyProvinceFilters() {
  const island = document.getElementById('f-island').value;
  const name = document.getElementById('f-name').value.trim().toLowerCase();
  provSort = document.getElementById('f-sort').value;
  let list = PROVINCES.filter((p) => (!island || p.island === island) && (!name || p.name.toLowerCase().includes(name)));
  const [key, dir] = provSort.split('-');
  list = [...list].sort((a, b) => {
    if (key === 'name') return dir === 'asc' ? a.name.localeCompare(b.name, 'id') : b.name.localeCompare(a.name, 'id');
    return dir === 'desc' ? b[key] - a[key] : a[key] - b[key];
  });
  const body = document.getElementById('prov-body');
  body.innerHTML = provinceRowsHtml(list)
    || `<tr><td colspan="7" class="empty">Tidak ada provinsi yang cocok dengan filter ini.</td></tr>`;
  document.getElementById('prov-count').textContent = `Menampilkan ${list.length} dari 38 provinsi.`;
  bindProvinceRows();
}

function showProvinceDetail(name) {
  const p = PROVINCES.find((x) => x.name === name);
  if (!p) return;
  const total = PROVINCES.reduce((s, x) => s + x.population, 0);
  const section = document.getElementById('prov-detail');
  document.getElementById('detail-name').textContent = p.name;
  document.getElementById('detail-body').innerHTML = `
    <div><span>Kawasan</span><strong>${p.island}</strong></div>
    <div><span>Penduduk</span><strong>${fmt(p.population)} ribu jiwa (${fmt((p.population / total) * 100, 1)}% nasional)</strong></div>
    <div><span>PDRB per kapita</span><strong>Rp${fmt(p.grdpPc, 1)} juta (2024)</strong></div>
    <div><span>Tingkat kemiskinan</span><strong>${fmt(p.poverty, 1)}% (Sep 2024)</strong></div>
    <div><span>IPM</span><strong>${fmt(p.hdi, 2)} (2024)</strong></div>
    <div><span>Pengangguran</span><strong>${fmt(p.unemployment, 1)}% (Agu 2024)</strong></div>`;
  section.hidden = false;
  section.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function bindProvinceRows() {
  for (const row of document.querySelectorAll('#prov-body tr[data-province]')) {
    row.addEventListener('click', () => showProvinceDetail(row.dataset.province));
  }
}

function initProvinces() {
  document.getElementById('f-island').addEventListener('change', applyProvinceFilters);
  document.getElementById('f-name').addEventListener('input', applyProvinceFilters);
  document.getElementById('f-sort').addEventListener('change', applyProvinceFilters);
  for (const th of document.querySelectorAll('#prov-table th[data-sort]')) {
    th.addEventListener('click', () => {
      document.getElementById('f-sort').value = th.dataset.sort;
      applyProvinceFilters();
    });
  }
  applyProvinceFilters();
}

// ---- Indikator: tab kategori + pencarian ----
let indCat = 'Semua';

function applyIndicatorFilters() {
  const q = document.getElementById('ind-q').value.trim().toLowerCase();
  const list = INDICATORS.filter((d) => (indCat === 'Semua' || d.category === indCat)
    && (!q || d.name.toLowerCase().includes(q) || d.value.toLowerCase().includes(q)));
  document.getElementById('ind-grid').innerHTML = list.map((d) => `<article class="ind-card">
      <div class="ind-cat">${d.category}</div>
      <h3>${d.name}</h3>
      <div class="ind-value">${d.value}</div>
      <div class="ind-meta">${d.year} &middot; Sumber: ${d.source}</div>
    </article>`).join('')
    || `<p class="empty">Tidak ada indikator yang cocok dengan pencarian ini.</p>`;
  document.getElementById('ind-count').textContent = `Menampilkan ${list.length} dari ${INDICATORS.length} indikator.`;
}

function initIndicators(query) {
  const qParam = query.get('q') ?? '';
  const cParam = query.get('c') ?? '';
  if (CATEGORIES.includes(cParam)) indCat = cParam;
  const input = document.getElementById('ind-q');
  input.value = qParam;
  input.addEventListener('input', applyIndicatorFilters);
  for (const tab of document.querySelectorAll('#ind-tabs button')) {
    tab.classList.toggle('active', tab.dataset.cat === indCat);
    tab.setAttribute('aria-selected', String(tab.dataset.cat === indCat));
    tab.addEventListener('click', () => {
      indCat = tab.dataset.cat;
      for (const t of document.querySelectorAll('#ind-tabs button')) {
        t.classList.toggle('active', t === tab);
        t.setAttribute('aria-selected', String(t === tab));
      }
      applyIndicatorFilters();
    });
  }
  applyIndicatorFilters();
}

window.addEventListener('hashchange', render);
render();
