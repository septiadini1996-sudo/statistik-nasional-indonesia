// Perender tampilan v2: setiap fungsi mengembalikan HTML satu halaman penuh.
// Data: data.js (BPS), wbdata.js (World Bank), counts.js (hasil audit hitungan).
import {
  NATIONAL, SERIES, EMPLOYMENT_SHARE, GDP_SHARE, GDP_SHARE_2025, PROVINCES, INDICATORS, CATEGORIES,
  HEADLINE, TRADE, REBASER, TILE_POS, TILE_CODE, rebaseFactor,
  totalPopulation, populationByIsland, fmt,
} from './data.js';
import { WB_COUNTRIES, ASEAN_META, ASEAN, IDN_META, IDN_SERIES, PYR } from './wbdata.js';
import { AUDIT } from './counts.js';
import { lineChart, barChart, donutChart, hbarChart, sparkline, longLineChart, pyramidChart } from './charts.js';

const BPS24 = 'Sumber: Badan Pusat Statistik (BPS), 2024, kecuali disebutkan lain.';
const WB_NOTE = 'Sumber: World Bank, World Development Indicators, diambil 28 Nov 2026.';

function sectionHead(title, sub) {
  return `<div class="section-head"><h2>${title}</h2><p>${sub}</p></div>`;
}

function headlineItem(label) {
  return HEADLINE.find((h) => h.label === label);
}

// Format nilai World Bank menurut jenis indikatornya.
export function fmtWb(code, kind, v) {
  if (v === null || v === undefined) return '—';
  if (code === 'NY.GDP.MKTP.CD') return fmt(v / 1e9, 1);
  if (kind === 'pop') return fmt(v / 1e6, 2);
  if (kind === 'usd0') return fmt(v, 0);
  if (kind === 'gini') return fmt(v, 1);
  if (kind === 'mort') return fmt(v, 1);
  return fmt(v, 2);
}

function wbVal(code, country, year) {
  const pts = ASEAN[code]?.[country];
  if (!pts) return null;
  const hit = pts.find((p) => p[0] === year);
  return hit ? hit[1] : null;
}

function idnPoints(code, y0, y1) {
  return (IDN_SERIES[code] ?? []).filter((p) => p[0] >= y0 && p[0] <= y1);
}

// ---- Strip bukti (frame 1 & penguat di halaman lain) ----
export function proofStrip() {
  return `<div class="proof-strip" role="note">
    <span><strong>38</strong> provinsi · satu peta</span>
    <span><strong>${fmt(AUDIT.figures)}</strong> angka berstempel sumber</span>
    <span><strong>${AUDIT.tables}</strong> seri &amp; tabel resmi dicek ulang</span>
    <span><strong>${AUDIT.publishers}</strong> penerbit · dibaca 28 Nov 2026</span>
  </div>`;
}

// ================= FRAME 1 — OVERVIEW =================
export const METRICS = [
  { key: 'population', label: 'Penduduk', unit: 'jt jiwa', good: 'high' },
  { key: 'grdpPc', label: 'PDRB per kapita', unit: 'Rp jt', good: 'high' },
  { key: 'poverty', label: 'Kemiskinan', unit: '%', good: 'low' },
  { key: 'hdi', label: 'IPM', unit: '', good: 'high' },
  { key: 'unemployment', label: 'Pengangguran', unit: '%', good: 'low' },
];

// Nilai ringkas untuk ubin peta (angka persisnya ada di panel detail & tabel provinsi).
function tileVal(key, v) {
  if (key === 'population') return fmt(v / 1000, 1);
  if (key === 'grdpPc') return fmt(v, 0);
  return fmt(v, 1);
}

export function tileMap(metricKey) {
  const m = METRICS.find((x) => x.key === metricKey) ?? METRICS[0];
  const vals = PROVINCES.map((p) => p[metricKey]);
  const min = Math.min(...vals);
  const max = Math.max(...vals);
  const tiles = PROVINCES.map((p) => {
    const [cx, cy] = TILE_POS[p.name];
    const t = (p[metricKey] - min) / (max - min || 1);
    const depth = m.good === 'high' ? t : 1 - t;
    const bg = `background:rgba(14,124,123,${(0.14 + depth * 0.72).toFixed(2)})`;
    const dark = depth > 0.55 ? ' tile-dark' : '';
    const sel = p.name === 'DKI Jakarta' ? ' tile-sel' : '';
    return `<button type="button" class="tile${dark}${sel}" data-prov="${p.name}" style="grid-column:${cx + 1};grid-row:${cy + 1};${bg}" title="${p.name}: ${fmt(p[metricKey], 1)}">
      <span class="tile-code">${TILE_CODE[p.name]}</span><span class="tile-val">${tileVal(metricKey, p[metricKey])}</span></button>`;
  }).join('');
  return `<div class="tilemap" id="tilemap">${tiles}</div>
    <div class="legend"><span>${tileVal(metricKey, min)} ${m.unit}</span><span class="legend-bar"></span><span>${tileVal(metricKey, max)} ${m.unit}</span>
    <span class="legend-note">warna pekat = nilai lebih baik · BPS 2024</span></div>`;
}

function rankOf(key, value) {
  return [...PROVINCES].sort((a, b) => b[key] - a[key]).findIndex((p) => p[key] === value) + 1;
}

export function detailPanel(name) {
  const p = PROVINCES.find((x) => x.name === name) ?? PROVINCES.find((x) => x.name === 'DKI Jakarta');
  const total = totalPopulation();
  const share = (p.population / total) * 100;
  const natGrdpPc = (NATIONAL.gdpTrillionRp * 1000) / total; // Rp jt per kapita: PDB (Rp T) / penduduk (ribu jiwa) x 1000
  const cmp = [
    { label: 'PDRB per kapita', prov: p.grdpPc, nat: natGrdpPc, unit: 'Rp jt', dec: 1 },
    { label: 'Kemiskinan', prov: p.poverty, nat: NATIONAL.poverty, unit: '%', dec: 1 },
    { label: 'IPM', prov: p.hdi, nat: NATIONAL.hdi, unit: '', dec: 2 },
    { label: 'Pengangguran', prov: p.unemployment, nat: NATIONAL.unemployment, unit: '%', dec: 1 },
  ];
  const bars = cmp.map((c) => {
    const mx = Math.max(c.prov, c.nat) * 1.15;
    return `<div class="cmp-row"><span class="cmp-label">${c.label}</span>
      <div class="cmp-bars">
        <div class="cmp-bar prov" style="width:${((c.prov / mx) * 100).toFixed(1)}%"></div>
        <div class="cmp-bar nat" style="width:${((c.nat / mx) * 100).toFixed(1)}%"></div>
      </div>
      <span class="cmp-vals"><strong>${fmt(c.prov, c.dec)}</strong> vs ${fmt(c.nat, c.dec)} ${c.unit}</span></div>`;
  }).join('');
  return `
    <h2 class="detail-title">${p.name}</h2>
    <p class="detail-sub">${p.island} · BPS 2024</p>
    <div class="rank-chips">
      <span class="chip">PDRB/kapita <strong>#${rankOf('grdpPc', p.grdpPc)}</strong> dari 38</span>
      <span class="chip">Penduduk <strong>#${rankOf('population', p.population)}</strong> dari 38</span>
      <span class="chip">IPM <strong>#${rankOf('hdi', p.hdi)}</strong> dari 38</span>
    </div>
    <dl class="detail-figs">
      <div><dt>Penduduk</dt><dd>${fmt(p.population)} ribu jiwa</dd></div>
      <div><dt>Pangsa penduduk nasional</dt><dd>${fmt(share, 1)}%</dd></div>
      <div><dt>PDRB per kapita</dt><dd>Rp${fmt(p.grdpPc, 1)} jt</dd></div>
      <div><dt>Kemiskinan</dt><dd>${fmt(p.poverty, 1)}% · Sep 2024</dd></div>
      <div><dt>IPM</dt><dd>${fmt(p.hdi, 2)}</dd></div>
      <div><dt>Pengangguran</dt><dd>${fmt(p.unemployment, 1)}% · Agu 2024</dd></div>
    </dl>
    <h3 class="cmp-head">Dibandingkan rata-rata nasional</h3>
    ${bars}
    <p class="card-note">Batang atas: provinsi · batang bawah: nasional. PDRB/kapita nasional Rp${fmt(natGrdpPc, 1)} jt dihitung dari PDB &amp; penduduk BPS 2024.</p>`;
}

function sekilasRail() {
  const row = (label, value, stamp, delta, spark) => `
    <div class="sek-row">
      <div class="sek-main"><span class="sek-label">${label}</span><strong class="sek-value">${value}</strong></div>
      <div class="sek-side">${spark ?? ''}<span class="sek-delta">${delta}</span><span class="sek-stamp">${stamp}</span></div>
    </div>`;
  const spark = (code, y0 = 2015) => sparkline({ values: idnPoints(code, y0, 2025).map((p) => p[1]) });
  const chainSpark = sparkline({ values: REBASER.inflation });
  return `
    <h2 class="sek-title">Indonesia sekilas · 2025</h2>
    ${row('Penduduk', '284,67 jt', 'SUPAS 2025 · BPS', '+1,08% per tahun', spark('SP.POP.TOTL'))}
    ${row('PDB', 'US$1.445,6 M', 'World Bank 2025', '#1 dari 6 negara ASEAN-6', spark('NY.GDP.MKTP.CD'))}
    ${row('Pertumbuhan PDB', '5,11%', 'BPS 2025', '2024: 5,03%', spark('NY.GDP.MKTP.KD.ZG'))}
    ${row('Inflasi', '1,9%', 'BPS 2025', '2024: 1,57% (IHK Des)', chainSpark)}
    ${row('Kemiskinan', '8,25%', 'BPS · Sep 2025', 'Mar 2025: 8,47%', '')}
    ${row('Pengangguran (TPT)', '4,74%', 'BPS · Nov 2025', '7,35 jt penganggur', '')}
    <p class="card-note">Garis tren mini: seri World Bank 2015–2025 (inflasi: rantai IHK BPS).</p>
    <a class="sek-link" href="#/sumber">Semua sumber &amp; metode &rarr;</a>`;
}

export function renderOverview() {
  return `
  ${proofStrip()}
  <div class="ov-grid">
    <section class="card map-card">
      <div class="map-head"><h2>Peta 38 provinsi</h2><span class="map-note">satu ubin per provinsi · klik ubin untuk detail</span></div>
      <div class="chips" id="metric-chips">
        ${METRICS.map((m, i) => `<button type="button" data-metric="${m.key}" class="${i === 0 ? 'active' : ''}">${m.label}</button>`).join('')}
      </div>
      <div id="map-holder">${tileMap('population')}</div>
      <p class="card-note">Peta skematik (ubin), bukan peta ukur. Penduduk estimasi BPS 2024; PDRB per kapita 2024; kemiskinan Sep 2024; pengangguran Agu 2024.</p>
    </section>
    <section class="card detail-card" id="ov-detail">${detailPanel('DKI Jakarta')}</section>
    <aside class="card sekilas">${sekilasRail()}</aside>
  </div>
  <section class="finder">
    <strong class="finder-tag">FINDER</strong>
    <p>Yang baru di peta: <strong>4 provinsi Papua</strong> hasil pemekaran 2022 — Papua Selatan (UU 14/2022), Papua Tengah (UU 15/2022),
    Papua Pegunungan (UU 16/2022), Papua Barat Daya (UU 29/2022) — dan <strong>IKN Nusantara</strong>, ibu kota baru di Kalimantan Timur (UU 3/2022).
    Ke-38 provinsi tampil pada peta di atas.</p>
  </section>
  <section class="card strip">
    <h2>Jelajahi lebih dalam</h2>
    <div class="quick-links">
      <a href="#/penduduk">Penduduk &amp; piramida</a>
      <a href="#/ekonomi">Ekonomi 1985–2025</a>
      <a href="#/asean">Indonesia vs ASEAN-6</a>
      <a href="#/rebaser">Rebaser IHK</a>
      <a href="#/provinsi">Tabel 38 provinsi</a>
      <a href="#/seri">Seri panjang 1960–2025</a>
      <a href="#/indikator">Katalog indikator</a>
    </div>
  </section>`;
}

// ================= FRAME 2 — PENDUDUK =================
export function pyramidFigure(mode) {
  if (mode === '2000') {
    return pyramidChart({ groups: PYR.groups, male: PYR.m2000, female: PYR.f2000, yearLabel: '2000', outlineLabel: '' });
  }
  if (mode === 'both') {
    return pyramidChart({ groups: PYR.groups, male: PYR.m2025, female: PYR.f2025, outlineMale: PYR.m2000, outlineFemale: PYR.f2000, yearLabel: '2025', outlineLabel: '2000' });
  }
  return pyramidChart({ groups: PYR.groups, male: PYR.m2025, female: PYR.f2025, yearLabel: '2025', outlineLabel: '' });
}

export function renderPenduduk() {
  const total2000 = PYR.m2000.reduce((s, v) => s + v, 0) + PYR.f2000.reduce((s, v) => s + v, 0);
  const total2025 = PYR.m2025.reduce((s, v) => s + v, 0) + PYR.f2025.reduce((s, v) => s + v, 0);
  const islands = populationByIsland().map((d) => ({ label: d.label.replace('Bali & Nusa Tenggara', 'Bali & NT').replace('Maluku & Papua', 'Maluku-Papua'), value: Math.round(d.value / 1000) }));
  const supas = ['Penduduk Pulau Jawa', 'Pangsa penduduk Jawa', 'Usia produktif (15–64 th)', 'Rasio ketergantungan', 'Total fertility rate', 'Penduduk lansia (60 th+)'];
  return `
  <section class="page-head">
    <h1>Penduduk Indonesia</h1>
    <p>Struktur umur dari piramida penduduk: basis lebar tahun 2000 menyempit, kelompok usia kerja membesar —
    jendela bonus demografi yang sedang terbuka.</p>
  </section>
  <section class="poster-card">
    <div class="poster-num">284,7 <span>jt jiwa</span></div>
    <p class="poster-stamp">Penduduk Indonesia · SUPAS 2025 · BPS — naik dari ${fmt(total2000 / 1e6, 1)} jt jiwa pada 2000 (World Bank)</p>
    <div class="poster-chips">
      ${supas.map((l) => { const h = headlineItem(l); return `<span class="pchip"><strong>${h.value}</strong> ${h.label}</span>`; }).join('')}
    </div>
  </section>
  <section class="card">
    ${sectionHead('Piramida penduduk 2025 vs 2000', 'Batang: penduduk per kelompok umur lima tahun (juta jiwa). Garis emas: bentuk piramida tahun 2000 pada skala yang sama.')}
    <div class="chips" id="pyr-toggle">
      <button type="button" data-pyr="2025">2025</button>
      <button type="button" data-pyr="2000">2000</button>
      <button type="button" data-pyr="both" class="active">Bandingkan</button>
    </div>
    <div id="pyr-holder">${pyramidFigure('both')}</div>
    <p class="card-note">Total dari piramida: 2000 = ${fmt(total2000 / 1e6, 1)} jt · 2025 = ${fmt(total2025 / 1e6, 1)} jt. ${WB_NOTE} Total SUPAS BPS (284,67 jt) memakai metode survei antar-sensus dan tercantum di poster di atas; keduanya dilabeli menurut sumbernya.</p>
  </section>
  <div class="grid-2">
    <section class="card">
      ${sectionHead('Penduduk menurut kawasan', 'Jawa menampung lebih dari separuh penduduk Indonesia.')}
      ${barChart({ items: islands, label: 'Penduduk per kawasan (juta jiwa)', unit: ' jt' })}
      <p class="card-note">${BPS24}</p>
    </section>
    <section class="card">
      ${sectionHead('Dari katalog kependudukan', 'Angka-angka pokok dari SUPAS 2025 dan BPS 2024.')}
      <dl class="detail-figs">
        ${HEADLINE.slice(0, 8).map((h) => `<div><dt>${h.label}</dt><dd>${h.value} <span class="fig-stamp">${h.stamp}</span></dd></div>`).join('')}
      </dl>
      <p class="card-note"><a href="#/indikator?c=Kependudukan">Semua indikator kependudukan &rarr;</a></p>
    </section>
  </div>`;
}

// ================= FRAME 3 — EKONOMI =================
export function renderEkonomi() {
  const pts = idnPoints('NY.GDP.MKTP.KD.ZG', 1985, 2025);
  const years = pts.map((p) => p[0]);
  const values = pts.map((p) => p[1]);
  const i1998 = years.indexOf(1998);
  const i2020 = years.indexOf(2020);
  const iPeak = values.indexOf(Math.max(...values));
  const annotations = [
    { index: iPeak, text: `Puncak ${years[iPeak]}: ${fmt(values[iPeak], 2)}%`, dy: 22 },
    { index: i1998, text: `Krisis 1998: ${fmt(values[i1998], 2)}%`, dy: 22 },
    { index: i2020, text: `Pandemi 2020: ${fmt(values[i2020], 2)}%`, dy: 22 },
  ];
  const factor = rebaseFactorSafe(2015, 2025);
  const share2025 = [...GDP_SHARE_2025, { label: 'Lainnya', value: 100 - GDP_SHARE_2025.reduce((s, d) => s + d.value, 0) }];
  return `
  <section class="page-head">
    <h1>Ekonomi Indonesia</h1>
    <p>Empat dasawarsa pertumbuhan dalam satu garis — dari krisis 1998 sampai pemulihan pasca-pandemi —
    plus alat untuk membaca rupiah lintas tahun.</p>
  </section>
  <section class="poster-card">
    <div class="poster-num">5,11<span>%</span></div>
    <p class="poster-stamp">Pertumbuhan PDB Indonesia 2025 · BPS — PDB US$1.445,6 miliar &amp; PDB per kapita US$5.060 (World Bank 2025)</p>
    <div class="poster-chips">
      <span class="pchip"><strong>1,9%</strong> inflasi 2025 · BPS</span>
      <span class="pchip"><strong>147,91 jt</strong> penduduk bekerja · BPS Nov 2025</span>
      <span class="pchip"><strong>8,25%</strong> kemiskinan · BPS Sep 2025</span>
      <span class="pchip"><strong>#1 ASEAN-6</strong> penduduk &amp; PDB · World Bank 2025</span>
    </div>
  </section>
  <section class="card">
    ${sectionHead('Pertumbuhan PDB 1985–2025', 'Satu-satunya kontraksi besar dalam seri ini adalah krisis moneter 1998 (−13,13%) dan pandemi 2020 (−2,07%).')}
    ${longLineChart({ years, values, label: 'Pertumbuhan PDB (% y-on-y) — World Bank', annotations })}
    <p class="card-note">${WB_NOTE}</p>
  </section>
  <div class="grid-2">
    <section class="card rebase-strip">
      <h2>Rebaser IHK</h2>
      <p class="rebase-big">Rp100.000 <span>(2015)</span> = Rp${fmt(Math.round(100000 * factor))} <span>(2025)</span></p>
      <p>Menurut rantai inflasi Desember-ke-Desember BPS 2015–2025 (faktor kumulatif ${fmt(factor, 3)}&times;).
      Uang Rp100.000 pada 2015 setara daya belinya dengan Rp${fmt(Math.round(100000 * factor))} pada 2025.</p>
      <a class="sek-link" href="#/rebaser">Buka Rebaser IHK &rarr;</a>
    </section>
    <section class="card asean-strip">
      <h2>Indonesia di ASEAN-6</h2>
      <p class="rebase-big">#1 penduduk · #1 PDB</p>
      <p>Dari enam negara ASEAN-6, Indonesia berpenduduk terbanyak (${fmt(wbVal('SP.POP.TOTL', 'ID', 2025) / 1e6, 1)} jt) dan
      berperekonomian terbesar (US$${fmt(wbVal('NY.GDP.MKTP.CD', 'ID', 2025) / 1e9, 1)} miliar) pada 2025 — World Bank.
      PDB per kapita Indonesia US$${fmt(wbVal('NY.GDP.PCAP.CD', 'ID', 2025))} berada di peringkat 5 dari 6; klaim peringkat di situs ini hanya dicetak untuk dua ukuran yang benar-benar pertama.</p>
      <a class="sek-link" href="#/asean">Buka perbandingan ASEAN-6 &rarr;</a>
    </section>
  </div>
  <div class="grid-2">
    <section class="card">
      ${sectionHead('Struktur PDB triwulan IV 2025', 'Industri pengolahan tetap penyumbang terbesar, diikuti perdagangan dan pertanian.')}
      ${hbarChart({ items: share2025.map((d) => ({ label: d.label, value: d.value })), label: 'Pangsa PDB menurut lapangan usaha (%)', unit: '%', maxRows: 6 })}
      <p class="card-note">Sumber: BPS, triwulan IV 2025. "Lainnya" dihitung sebagai sisa dari 100%.</p>
    </section>
    <section class="card">
      ${sectionHead('Perdagangan luar negeri 2024', 'Surplus perdagangan menopang cadangan devisa.')}
      <div class="trade">
        ${TRADE.map((t) => `<div class="trade-row"><span>${t.label}</span><strong>${t.value}</strong></div>`).join('')}
        <div class="trade-row"><span>Komoditas ekspor utama</span><strong>Batu bara, CPO, nikel</strong></div>
      </div>
      <p class="card-note">Sumber tertera per baris (BPS &amp; Bank Indonesia, 2024). <a href="#/indikator?c=Ekonomi">Semua indikator ekonomi &rarr;</a></p>
    </section>
  </div>
  <div class="grid-2">
    <section class="card">
      ${sectionHead('Pertumbuhan PDB 2019–2024 (BPS)', 'Seri resmi BPS: kontraksi 2020, lalu tiga tahun di atas 5%.')}
      ${lineChart({ years: SERIES.years, values: SERIES.gdpGrowth, label: 'Pertumbuhan PDB (% y-on-y)' })}
      <p class="card-note">${BPS24}</p>
    </section>
    <section class="card">
      ${sectionHead('Struktur PDB 2024 (BPS)', 'Pembanding tahun penuh sebelum struktur triwulan IV 2025 di atas.')}
      ${donutChart({ items: GDP_SHARE, label: 'PDB menurut sektor 2024', center: 'PDB', centerSub: '100% PDB · 2024' })}
      <p class="card-note">${BPS24}</p>
    </section>
  </div>`;
}

// Faktor rebaser dihitung dari data.js; dibungkus agar views tidak gagal bila tahun di luar rantai.
function rebaseFactorSafe(from, to) {
  const f = rebaseFactor(from, to);
  return f === null ? 1 : f;
}

// ================= ASEAN-6 =================
function aseanRankTable(code, kind, title, formatFn) {
  const rows = WB_COUNTRIES.map((c) => ({ name: c.name, id: c.id, v: wbVal(code, c.id, 2025) }))
    .sort((a, b) => (b.v ?? 0) - (a.v ?? 0));
  return `<section class="card rank-card">
    <h3>${title} · 2025</h3>
    <table class="data-table mini"><tbody>
    ${rows.map((r, i) => `<tr class="${r.id === 'ID' ? 'row-id' : ''}"><td class="num rank-num">${i + 1}</td><td>${r.name}</td><td class="num"><strong>${formatFn(r.v)}</strong></td></tr>`).join('')}
    </tbody></table>
    <p class="card-note">World Bank 2025.</p></section>`;
}

export function renderAsean() {
  const tables = ASEAN_META.map((m) => {
    const years = [...new Set(WB_COUNTRIES.flatMap((c) => (ASEAN[m.code][c.id] ?? []).map((p) => p[0])))].sort((a, b) => b - a);
    const body = years.map((y) => `<tr><td class="num"><strong>${y}</strong></td>${WB_COUNTRIES.map((c) => `<td class="num${c.id === 'ID' ? ' col-id' : ''}">${fmtWb(m.code, m.kind, wbVal(m.code, c.id, y))}</td>`).join('')}</tr>`).join('');
    return `<section class="card">
      <h3 class="tbl-title">${m.label}</h3>
      <div class="table-wrap"><table class="data-table wb-table">
        <thead><tr><th class="num">Tahun</th>${WB_COUNTRIES.map((c) => `<th class="num">${c.name}</th>`).join('')}</tr></thead>
        <tbody>${body}</tbody></table></div>
      <p class="card-note">${WB_NOTE} Satuan mengikuti label indikator; PDB dalam miliar US$, penduduk dalam juta jiwa.</p>
    </section>`;
  }).join('');
  return `
  <section class="page-head">
    <h1>Indonesia vs ASEAN-6</h1>
    <p>Sepuluh indikator, enam negara, 1960–2025 — seluruh sel pada tabel-tabel di bawah ini adalah angka World Bank
    yang berstempel, dan kolom Indonesia disorot. Dua klaim peringkat dicetak karena terverifikasi dari tabel yang sama.</p>
  </section>
  <div class="grid-2">
    ${aseanRankTable('SP.POP.TOTL', 'pop', 'Penduduk (jt jiwa)', (v) => fmt(v / 1e6, 1) + ' jt')}
    ${aseanRankTable('NY.GDP.MKTP.CD', 'usd0', 'PDB (miliar US$)', (v) => 'US$' + fmt(v / 1e9, 1) + ' M')}
  </div>
  ${tables}`;
}

// ================= REBASER IHK =================
export function renderRebaser() {
  const factor = rebaseFactorSafe(2015, 2025);
  let cum = 1;
  const rows = REBASER.years.map((y, i) => {
    if (i > 0) cum *= 1 + REBASER.inflation[i] / 100;
    return `<tr><td class="num"><strong>${y}</strong></td><td class="num">${i === 0 ? '— (tahun dasar)' : fmt(REBASER.inflation[i], 2) + '%'}</td><td class="num">${fmt(i === 0 ? 1 : cum, 4)}&times;</td></tr>`;
  }).join('');
  const yearOpts = REBASER.years.map((y) => `<option value="${y}">${y}</option>`).join('');
  return `
  <section class="page-head">
    <h1>Rebaser IHK</h1>
    <p>Mengubah nilai rupiah antar-tahun dengan rantai inflasi Desember-ke-Desember BPS 2015–2025 —
    satu seri, satu sumber, tanpa campuran rata-rata tahunan.</p>
  </section>
  <section class="card">
    <h2>Hitung nilai setara</h2>
    <form class="rebase-form" id="rebase-form">
      <label>Jumlah (Rp)<input id="rb-amount" type="number" min="0" step="any" value="100000"></label>
      <label>Tahun asal<select id="rb-from">${yearOpts}</select></label>
      <label>Tahun tujuan<select id="rb-to">${yearOpts}</select></label>
      <button type="submit">Hitung</button>
    </form>
    <p class="rebase-result" id="rb-result">Rp100.000 (2015) = <strong>Rp${fmt(Math.round(100000 * factor))} (2025)</strong> — faktor ${fmt(factor, 3)}&times;</p>
    <p class="card-note">Metode: nilai dikalikan hasil kali (1 + inflasi Desember) untuk setiap tahun di antara tahun asal dan tahun tujuan;
    arah sebaliknya membagi dengan faktor yang sama. ${REBASER.stamp}, 2015–2025.</p>
  </section>
  <section class="card">
    ${sectionHead('Rantai inflasi Desember-ke-Desember', 'Sebelas nilai inflasi tahunan BPS dan faktor kumulatifnya dari 2015.')}
    <div class="table-wrap"><table class="data-table">
      <thead><tr><th class="num">Tahun</th><th class="num">Inflasi Desember (y-on-y)</th><th class="num">Faktor kumulatif dari 2015</th></tr></thead>
      <tbody>${rows}</tbody></table></div>
    <p class="card-note">Sumber: BPS, IHK Desember. Seri ini sengaja tidak dicampur dengan inflasi rata-rata tahunan World Bank (2024: 2,18%) karena keduanya seri yang berbeda.</p>
  </section>`;
}

// ================= SERI PANJANG =================
export function renderSeri() {
  const cards = IDN_META.map((m) => {
    const pts = [...(IDN_SERIES[m.code] ?? [])].sort((a, b) => b[0] - a[0]);
    const body = pts.map((p) => `<tr><td class="num">${p[0]}</td><td class="num">${fmtWb(m.code, m.kind, p[1])}</td></tr>`).join('');
    return `<section class="card seri-card">
      <h3 class="tbl-title">${m.label}</h3>
      <div class="table-wrap seri-wrap"><table class="data-table wb-table"><tbody>${body}</tbody></table></div>
      <p class="card-note">World Bank · ${pts.length} titik tahunan</p>
    </section>`;
  }).join('');
  return `
  <section class="page-head">
    <h1>Seri Panjang Indonesia 1960–2025</h1>
    <p>${IDN_META.length} seri tahunan World Bank untuk Indonesia, ditampilkan utuh — bukan cuplikan.
    Seri yang sama menjadi bahan tabel ASEAN-6 (untuk 10 indikator pertama) dan grafik di halaman Ekonomi.</p>
  </section>
  <div class="seri-grid">${cards}</div>`;
}

// ================= PROVINSI (dari v1, dipertahankan) =================
function provinceRows(list) {
  return list.map((p) => `<tr data-province="${p.name}">
    <td class="prov-name">${p.name}</td><td>${p.island}</td>
    <td class="num">${fmt(p.population)}</td><td class="num">Rp${fmt(p.grdpPc, 1)} jt</td>
    <td class="num">${fmt(p.poverty, 1)}%</td><td class="num">${fmt(p.hdi, 2)}</td>
    <td class="num">${fmt(p.unemployment, 1)}%</td></tr>`).join('');
}

export function renderProvinces() {
  const islands = [...new Set(PROVINCES.map((p) => p.island))];
  return `
  <section class="page-head">
    <h1>38 Provinsi Indonesia</h1>
    <p>Bandingkan penduduk, PDRB per kapita, kemiskinan, IPM, dan pengangguran antarprovinsi.
    Klik baris untuk melihat detail provinsi. Klik judul kolom untuk mengurutkan.</p>
  </section>
  <section class="card">
    <div class="filters">
      <label>Kawasan
        <select id="f-island">
          <option value="">Semua kawasan</option>
          ${islands.map((i) => `<option value="${i}">${i}</option>`).join('')}
        </select>
      </label>
      <label>Cari provinsi
        <input id="f-name" type="search" placeholder="Ketik nama provinsi&hellip;" aria-label="Cari provinsi">
      </label>
      <label>Urutkan
        <select id="f-sort">
          <option value="population-desc">Penduduk terbanyak</option>
          <option value="population-asc">Penduduk tersedikit</option>
          <option value="poverty-desc">Kemiskinan tertinggi</option>
          <option value="poverty-asc">Kemiskinan terendah</option>
          <option value="hdi-desc">IPM tertinggi</option>
          <option value="grdpPc-desc">PDRB per kapita tertinggi</option>
          <option value="name-asc">Nama A–Z</option>
        </select>
      </label>
    </div>
    <p class="result-count" id="prov-count"></p>
    <div class="table-wrap">
      <table class="data-table" id="prov-table">
        <thead><tr>
          <th data-sort="name-asc">Provinsi</th><th>Kawasan</th>
          <th data-sort="population-desc" class="num">Penduduk (ribu)</th>
          <th data-sort="grdpPc-desc" class="num">PDRB/kapita</th>
          <th data-sort="poverty-desc" class="num">Kemiskinan</th>
          <th data-sort="hdi-desc" class="num">IPM</th>
          <th data-sort="unemployment-desc" class="num">Pengangguran</th>
        </tr></thead>
        <tbody id="prov-body">${provinceRows(PROVINCES)}</tbody>
      </table>
    </div>
    <p class="card-note">${BPS24} Penduduk: estimasi 2024. PDRB per kapita 2024. Kemiskinan September 2024. Pengangguran Agustus 2024.</p>
  </section>
  <section class="card" id="prov-detail" hidden>
    <h2 id="detail-name"></h2>
    <div class="detail-grid" id="detail-body"></div>
  </section>`;
}

// ================= KATALOG (dari v1, dipertahankan) =================
export function renderIndicators() {
  return `
  <section class="page-head">
    <h1>Katalog Indikator</h1>
    <p>${INDICATORS.length} indikator nasional dengan nilai, tahun, dan sumbernya — cari berdasarkan nama atau saring menurut kategori.</p>
  </section>
  <section class="card">
    <div class="filters">
      <label>Cari indikator
        <input id="ind-q" type="search" placeholder="Misal: inflasi, stunting, ekspor&hellip;" aria-label="Cari indikator">
      </label>
    </div>
    <div class="tabs" id="ind-tabs" role="tablist">
      ${CATEGORIES.map((c, i) => `<button role="tab" data-cat="${c}" class="${i === 0 ? 'active' : ''}" aria-selected="${i === 0}">${c}</button>`).join('')}
    </div>
    <p class="result-count" id="ind-count"></p>
    <div class="ind-grid" id="ind-grid"></div>
  </section>`;
}

// ================= FRAME 4 — SUMBER =================
export function renderSumber() {
  const wbRows = IDN_META.map((m) => `<tr><td>${m.label}</td><td>World Bank (WDI)</td><td class="num">1960–2025</td></tr>`).join('');
  const bpsRows = [
    ['Penduduk & indikator 38 provinsi', 'BPS', '2024'],
    ['Seri nasional: pertumbuhan, inflasi, kemiskinan, pengangguran', 'BPS', '2019–2024'],
    ['SUPAS: penduduk & struktur umur sosial', 'BPS', '2025'],
    ['PDB, pertumbuhan & struktur PDB triwulan IV', 'BPS', '2025'],
    ['Ketenagakerjaan (Sakernas)', 'BPS', 'Nov 2025'],
    ['Kemiskinan & garis kemiskinan', 'BPS', 'Sep 2025'],
    ['Rantai inflasi Desember untuk Rebaser IHK', 'BPS', '2015–2025'],
    ['Katalog 34 indikator (multi-penerbit)', 'BPS, BI, Kemenkes, BPJS, BIG, Kemendagri, Kemendiktisaintek, Pemprov DKI', '2024–2025'],
  ].map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td class="num">${r[2]}</td></tr>`).join('');
  const publishers = ['Badan Pusat Statistik (BPS)', 'World Bank', 'Bank Indonesia', 'Kementerian Kesehatan', 'BPJS Kesehatan', 'Badan Informasi Geospasial (BIG)', 'Kementerian Dalam Negeri', 'Kemendiktisaintek', 'Pemerintah Provinsi DKI Jakarta'];
  return `
  <section class="page-head">
    <h1>Sumber &amp; Metode</h1>
    <p>Setiap angka di situs ini membawa stempel sumber dan tahunnya di tempat ia tampil.
    Halaman ini adalah papan skor kredibilitasnya — sekaligus daftar lengkap bahan yang dicek ulang.</p>
  </section>
  <section class="giant-grid">
    <div class="giant-card"><div class="giant-num">${fmt(AUDIT.figures)}</div><div class="giant-label">angka tampil, semua berstempel</div></div>
    <div class="giant-card"><div class="giant-num">${AUDIT.tables}</div><div class="giant-label">seri &amp; tabel resmi dicek ulang</div></div>
    <div class="giant-card"><div class="giant-num">${AUDIT.publishers}</div><div class="giant-label">penerbit resmi</div></div>
  </section>
  <section class="card">
    ${sectionHead('Angka utama 2025, lengkap dengan stempelnya', 'Set angka terbaru yang menjadi wajah halaman muka, penduduk, dan ekonomi situs ini.')}
    <dl class="detail-figs figs-3">
      ${HEADLINE.map((h) => `<div><dt>${h.label}</dt><dd>${h.value} <span class="fig-stamp">${h.stamp}</span></dd></div>`).join('')}
    </dl>
  </section>
  <section class="card prose">
    <h2>Cara menghitung angka di atas</h2>
    <p>Jumlah angka dihitung dengan skrip dari data final situs: seluruh sel tabel ASEAN-6 (6 negara &times; 10 indikator),
    seluruh titik seri panjang Indonesia (23 seri World Bank), sel tabel 38 provinsi (38 &times; 5 indikator BPS),
    nilai katalog indikator, nilai piramida penduduk 2000 &amp; 2025, seri nasional BPS 2019–2024, rantai IHK Rebaser,
    dan angka-angka utama berstempel pada halaman muka, penduduk, dan ekonomi. Angka yang tidak tampil tidak dihitung.</p>
    <h2>Disiplin stempel</h2>
    <ul>
      <li>Set BPS 2024 dan set 2025 tidak pernah dicampur tanpa label tahunnya masing-masing.</li>
      <li>Rebaser IHK memakai satu seri saja — inflasi Desember-ke-Desember BPS — dan tidak dicampur dengan inflasi rata-rata tahunan World Bank.</li>
      <li>Klaim peringkat ASEAN-6 hanya dicetak untuk penduduk dan PDB, dua ukuran yang terverifikasi pertama dari tabelnya sendiri; PDB per kapita Indonesia peringkat 5 dari 6 dan ditulis apa adanya.</li>
      <li>Total penduduk SUPAS BPS (284,67 jt) dan total World Bank (285,72 jt) berasal dari metode berbeda; keduanya ditampilkan dengan stempelnya masing-masing, tidak dirata-rata.</li>
    </ul>
  </section>
  <section class="card">
    ${sectionHead('Seri & tabel yang dipakai', `${AUDIT.tables} seri dan tabel resmi — daftar lengkapnya.`)}
    <div class="table-wrap"><table class="data-table">
      <thead><tr><th>Seri / tabel</th><th>Penerbit</th><th class="num">Rentang</th></tr></thead>
      <tbody>${wbRows}${bpsRows}</tbody></table></div>
  </section>
  <section class="card prose">
    <h2>Penerbit</h2>
    <p>${publishers.join(' · ')}.</p>
    <h2>Batasan</h2>
    <p>Situs ini ringkasan publik yang statis — seluruh data tertanam di berkasnya dan tidak mengambil apa pun dari jaringan saat dibuka.
    Untuk angka resmi terkini kunjungi bps.go.id dan data.worldbank.org. Situs ini bukan publikasi resmi BPS atau World Bank.</p>
  </section>`;
}

// ---- Tentang: diarahkan ke Sumber ----
export function renderAbout() {
  return `
  <section class="page-head">
    <h1>Tentang</h1>
    <p>Statistik Indonesia adalah dasbor statistik nasional: penduduk, ekonomi, sosial, dan perbandingan wilayah
    dalam satu situs statis yang bekerja tanpa jaringan, di desktop maupun ponsel.</p>
  </section>
  <section class="card prose">
    <p>Metodologi, daftar sumber lengkap, dan cara penghitungan angka situs ini ada di halaman
    <a href="#/sumber">Sumber &amp; Metode</a>.</p>
  </section>`;
}
