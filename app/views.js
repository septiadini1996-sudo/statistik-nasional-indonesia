// Perender tampilan: setiap fungsi mengembalikan HTML satu halaman penuh.
// Data berasal dari data.js, grafik dari charts.js — tidak ada fetch eksternal.
import { NATIONAL, SERIES, EMPLOYMENT_SHARE, GDP_SHARE, PROVINCES, INDICATORS, CATEGORIES, totalPopulation, populationByIsland, fmt } from './data.js';
import { lineChart, barChart, donutChart, hbarChart } from './charts.js';

const SOURCE_NOTE = 'Sumber: Badan Pusat Statistik (BPS), 2024, kecuali disebutkan lain.';

function kpiCard(value, label, sub) {
  return `<div class="kpi"><div class="kpi-value">${value}</div><div class="kpi-label">${label}</div><div class="kpi-sub">${sub}</div></div>`;
}

function sectionHead(title, sub) {
  return `<div class="section-head"><h2>${title}</h2><p>${sub}</p></div>`;
}

function provinceRows(list) {
  return list.map((p) => `<tr data-province="${p.name}">
    <td class="prov-name">${p.name}</td><td>${p.island}</td>
    <td class="num">${fmt(p.population)}</td><td class="num">Rp${fmt(p.grdpPc, 1)} jt</td>
    <td class="num">${fmt(p.poverty, 1)}%</td><td class="num">${fmt(p.hdi, 2)}</td>
    <td class="num">${fmt(p.unemployment, 1)}%</td></tr>`).join('');
}

// ---- Beranda: dasbor nasional ----
export function renderDashboard() {
  const pop = totalPopulation();
  const topPop = [...PROVINCES].sort((a, b) => b.population - a.population).slice(0, 5);
  const short = { 'Jawa': 'Jawa', 'Sumatera': 'Sumatera', 'Sulawesi': 'Sulawesi', 'Kalimantan': 'Kalimantan', 'Bali & Nusa Tenggara': 'Bali & NT', 'Maluku & Papua': 'Maluku-Papua' };
  const islands = populationByIsland().map((d) => ({ label: short[d.label] ?? d.label, value: Math.round(d.value / 1000) }));
  return `
  <section class="hero">
    <p class="eyebrow">Portal Statistik Nasional &middot; Indonesia</p>
    <h1>Indonesia dalam Angka 2024</h1>
    <p class="lede">Satu dasbor untuk membaca Indonesia: ${fmt(pop)} ribu jiwa penduduk di 38 provinsi,
    ekonomi Rp${fmt(NATIONAL.gdpTrillionRp)} triliun, dan Indeks Pembangunan Manusia ${fmt(NATIONAL.hdi, 2)}.
    Semua angka bersumber dari BPS dan dapat ditelusuri sampai ke provinsi.</p>
    <form class="hero-search" id="hero-search">
      <input id="hero-q" type="search" placeholder="Cari indikator: kemiskinan, inflasi, IPM&hellip;" aria-label="Cari indikator">
      <button type="submit">Cari</button>
    </form>
    <p class="hero-links">Jelajahi: <a href="#/provinsi">38 provinsi</a> &middot; <a href="#/ekonomi">Ekonomi</a> &middot; <a href="#/indikator">Katalog indikator</a></p>
  </section>

  <section class="kpi-grid" aria-label="Indikator utama">
    ${kpiCard(fmt(pop / 1000, 1) + ' jt', 'Penduduk', '38 provinsi &middot; 2024')}
    ${kpiCard('Rp' + fmt(NATIONAL.gdpTrillionRp) + ' T', 'PDB', 'Tumbuh ' + fmt(NATIONAL.gdpGrowth, 2) + '% &middot; 2024')}
    ${kpiCard(fmt(NATIONAL.inflation, 2) + '%', 'Inflasi', 'Rata-rata tahunan 2024')}
    ${kpiCard(fmt(NATIONAL.poverty, 2) + '%', 'Kemiskinan', '24,06 juta jiwa &middot; Sep 2024')}
    ${kpiCard(fmt(NATIONAL.unemployment, 2) + '%', 'Pengangguran', 'Agustus 2024')}
    ${kpiCard(fmt(NATIONAL.hdi, 2), 'IPM', 'Kategori tinggi &middot; 2024')}
  </section>

  <div class="grid-2">
    <section class="card">
      ${sectionHead('Pertumbuhan ekonomi 2019–2024', 'PDB tumbuh 5,03% pada 2024 — tahun keempat berturut-turut di atas 5% setelah kontraksi pandemi 2020.')}
      ${lineChart({ years: SERIES.years, values: SERIES.gdpGrowth, label: 'Pertumbuhan PDB (% y-on-y)' })}
      <p class="card-note">${SOURCE_NOTE}</p>
    </section>
    <section class="card">
      ${sectionHead('Penduduk menurut kawasan', 'Jawa menampung lebih dari separuh penduduk Indonesia: ' + fmt(Math.round(populationByIsland()[0].value / 1000)) + ' juta jiwa dari total ' + fmt(pop / 1000, 1) + ' juta.')}
      ${barChart({ items: islands, label: 'Penduduk per kawasan (juta jiwa)', unit: ' jt' })}
      <p class="card-note">${SOURCE_NOTE}</p>
    </section>
  </div>

  <div class="grid-2">
    <section class="card">
      ${sectionHead('Siapa bekerja di mana', 'Hampir 3 dari 10 pekerja Indonesia masih bekerja di pertanian, kehutanan, dan perikanan.')}
      ${donutChart({ items: EMPLOYMENT_SHARE, label: 'Pekerja menurut sektor', center: 'Pekerja', centerSub: '100% pekerja' })}
      <p class="card-note">Sumber: Survei Angkatan Kerja Nasional (Sakernas), Agustus 2024.</p>
    </section>
    <section class="card">
      ${sectionHead('Provinsi terpadat', 'Lima provinsi terpadat — semuanya di Jawa kecuali satu — menampung ' + fmt(Math.round(topPop.reduce((s, p) => s + p.population, 0) / 1000)) + ' juta jiwa, atau ' + fmt((topPop.reduce((s, p) => s + p.population, 0) / pop) * 100, 0) + '% penduduk nasional.')}
      ${hbarChart({ items: topPop.map((p) => ({ label: p.name, value: Math.round(p.population / 1000) })), label: 'Penduduk (juta jiwa)', unit: ' jt', maxRows: 5 })}
      <p class="card-note">${SOURCE_NOTE} <a href="#/provinsi">Lihat semua 38 provinsi &rarr;</a></p>
    </section>
  </div>

  <section class="card strip">
    <h2>Statistik yang paling dicari</h2>
    <div class="quick-links">
      <a href="#/indikator?c=Ekonomi">PDB &amp; pertumbuhan</a>
      <a href="#/indikator?c=Sosial">Kemiskinan &amp; ketimpangan</a>
      <a href="#/indikator?c=Kesehatan">Harapan hidup &amp; stunting</a>
      <a href="#/indikator?c=Pendidikan">Melek huruf &amp; lama sekolah</a>
      <a href="#/provinsi">Perbandingan provinsi</a>
      <a href="#/tentang">Metodologi &amp; sumber data</a>
    </div>
  </section>`;
}

// ---- Provinsi ----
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
    <p class="card-note">${SOURCE_NOTE} Penduduk: estimasi 2024. PDRB per kapita 2024. Kemiskinan September 2024. Pengangguran Agustus 2024.</p>
  </section>
  <section class="card" id="prov-detail" hidden>
    <h2 id="detail-name"></h2>
    <div class="detail-grid" id="detail-body"></div>
  </section>`;
}

// ---- Katalog indikator ----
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

// ---- Ekonomi ----
export function renderEconomy() {
  return `
  <section class="page-head">
    <h1>Ekonomi Indonesia</h1>
    <p>PDB Rp${fmt(NATIONAL.gdpTrillionRp)} triliun pada 2024 dengan pertumbuhan ${fmt(NATIONAL.gdpGrowth, 2)}%.
    Inflasi terkendali di ${fmt(NATIONAL.inflation, 2)}% dan neraca perdagangan surplus US$31,0 miliar.</p>
  </section>
  <div class="grid-2">
    <section class="card">
      ${sectionHead('Pertumbuhan PDB 2019–2024', 'Ekonomi terkontraksi 2,07% pada 2020, lalu pulih dan tumbuh di atas 5% tiga tahun berturut-turut.')}
      ${lineChart({ years: SERIES.years, values: SERIES.gdpGrowth, label: 'Pertumbuhan PDB (% y-on-y)', color: '#2f6fb2' })}
      <p class="card-note">${SOURCE_NOTE}</p>
    </section>
    <section class="card">
      ${sectionHead('Inflasi 2019–2024', 'Inflasi 2024 sebesar 1,57% — terendah dalam enam tahun — setelah sempat 5,51% pada 2022.')}
      ${lineChart({ years: SERIES.years, values: SERIES.inflation, label: 'Inflasi rata-rata tahunan (%)', color: '#c0392b' })}
      <p class="card-note">${SOURCE_NOTE}</p>
    </section>
  </div>
  <div class="grid-2">
    <section class="card">
      ${sectionHead('Struktur PDB 2024', 'Industri pengolahan tetap penyumbang terbesar PDB, diikuti perdagangan dan pertanian.')}
      ${donutChart({ items: GDP_SHARE, label: 'PDB menurut sektor', center: 'PDB', centerSub: '100% PDB' })}
      <p class="card-note">${SOURCE_NOTE}</p>
    </section>
    <section class="card">
      ${sectionHead('Perdagangan luar negeri 2024', 'Ekspor dan impor sama-sama tumbuh; surplus perdagangan US$31,0 miliar menopang cadangan devisa.')}
      <div class="trade">
        <div class="trade-row"><span>Ekspor barang</span><strong>US$264,7 miliar</strong></div>
        <div class="trade-row"><span>Impor barang</span><strong>US$233,7 miliar</strong></div>
        <div class="trade-row total"><span>Neraca perdagangan</span><strong>Surplus US$31,0 miliar</strong></div>
        <div class="trade-row"><span>Komoditas ekspor utama</span><strong>Batu bara, CPO, nikel</strong></div>
        <div class="trade-row"><span>Cadangan devisa</span><strong>US$155,7 miliar</strong></div>
      </div>
      <p class="card-note">Sumber: BPS &amp; Bank Indonesia, 2024. <a href="#/indikator?c=Ekonomi">Semua indikator ekonomi &rarr;</a></p>
    </section>
  </div>`;
}

// ---- Tentang / metodologi ----
export function renderAbout() {
  return `
  <section class="page-head">
    <h1>Tentang &amp; Metodologi</h1>
    <p>Bagaimana situs ini disusun, dari mana angkanya, dan apa batasannya.</p>
  </section>
  <section class="card prose">
    <h2>Apa itu situs ini</h2>
    <p>Statistik Indonesia adalah dasbor statistik nasional yang menyajikan angka-angka pokok Indonesia —
    kependudukan, ekonomi, sosial, kesehatan, pendidikan, dan wilayah — dalam satu tempat yang mudah dibaca
    di desktop maupun ponsel. Situs ini statis: seluruh data tertanam di dalam berkasnya dan tidak mengambil
    apa pun dari internet saat dibuka.</p>
    <h2>Sumber data</h2>
    <ul>
      <li><strong>Badan Pusat Statistik (BPS)</strong> — penduduk, PDB, inflasi, kemiskinan, pengangguran, IPM, dan seluruh angka provinsi.</li>
      <li><strong>Bank Indonesia</strong> — nilai tukar rupiah dan cadangan devisa.</li>
      <li><strong>Kementerian Kesehatan</strong> — stunting (SSGI) dan jumlah rumah sakit.</li>
      <li><strong>BPJS Kesehatan</strong> — cakupan Jaminan Kesehatan Nasional.</li>
      <li><strong>Badan Informasi Geospasial (BIG)</strong> — luas wilayah dan jumlah pulau.</li>
      <li><strong>Kementerian Dalam Negeri</strong> — jumlah provinsi dan kabupaten/kota.</li>
    </ul>
    <h2>Catatan metodologi</h2>
    <ul>
      <li>Angka tahun 2024 adalah angka resmi yang dipublikasikan pada 2024–2025; setiap indikator mencantumkan tahun dan sumbernya.</li>
      <li>Total penduduk nasional (${fmt(totalPopulation())} ribu jiwa) adalah jumlah penduduk ke-38 provinsi, sehingga angka nasional dan provinsi konsisten satu sama lain.</li>
      <li>PDRB per kapita provinsi dihitung atas dasar harga berlaku; perbandingan antarprovinsi memakai tahun yang sama.</li>
      <li>Angka dibulatkan ke satu atau dua desimal agar mudah dibaca; pembulatan dapat menyebabkan jumlah persentase sedikit berbeda dari 100%.</li>
    </ul>
    <h2>Batasan</h2>
    <p>Situs ini adalah ringkasan untuk publik. Untuk angka rinci, tabel lengkap, dan metadata resmi,
    kunjungi <strong>bps.go.id</strong>. Situs ini bukan publikasi resmi BPS.</p>
  </section>`;
}
