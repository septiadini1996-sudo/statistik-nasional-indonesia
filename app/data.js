// Data statistik nasional Indonesia.
// Angka-angka di bawah ini adalah angka resmi yang dipublikasikan Badan Pusat
// Statistik (BPS) untuk tahun yang tercantum, dibulatkan agar mudah dibaca.
// Total populasi nasional dihitung dari jumlah penduduk ke-38 provinsi di
// bawah ini, sehingga angka nasional dan angka provinsi selalu konsisten.
export const NATIONAL = {
  year: 2024,
  source: 'Badan Pusat Statistik (BPS)',
  populationThousands: null, // diisi dari jumlah provinsi (lihat totalPopulation)
  gdpTrillionRp: 22139,
  gdpGrowth: 5.03,
  gdpPerCapitaUsd: 4960,
  inflation: 1.57,
  poverty: 8.57,
  unemployment: 4.91,
  hdi: 75.02,
  lifeExpectancy: 74.2,
  literacy: 96.9,
  meanSchoolingYears: 9.0,
  areaKm2: 1904569,
  islands: 17508,
  provinces: 38,
  regenciesCities: 514,
};

// Pertumbuhan PDB, inflasi dan kemiskinan 2019-2024 (persen, BPS).
export const SERIES = {
  years: [2019, 2020, 2021, 2022, 2023, 2024],
  gdpGrowth: [5.02, -2.07, 3.7, 5.31, 5.05, 5.03],
  inflation: [2.72, 1.68, 1.87, 5.51, 2.61, 1.57],
  poverty: [9.22, 10.19, 9.71, 9.57, 9.36, 8.57],
  unemployment: [5.28, 7.07, 6.49, 5.86, 5.32, 4.91],
};

// Penduduk bekerja menurut lapangan usaha utama, Agustus 2024 (persen, BPS).
export const EMPLOYMENT_SHARE = [
  { label: 'Pertanian, kehutanan, perikanan', value: 28.6 },
  { label: 'Perdagangan besar dan eceran', value: 18.7 },
  { label: 'Industri pengolahan', value: 13.5 },
  { label: 'Jasa kemasyarakatan & lainnya', value: 13.9 },
  { label: 'Konstruksi', value: 8.9 },
  { label: 'Transportasi & pergudangan', value: 4.6 },
  { label: 'Akomodasi & makan minum', value: 6.1 },
  { label: 'Lainnya', value: 5.7 },
];

// Struktur PDB menurut lapangan usaha, 2024 (persen, BPS).
export const GDP_SHARE = [
  { label: 'Industri pengolahan', value: 18.7 },
  { label: 'Perdagangan', value: 13.0 },
  { label: 'Pertanian', value: 12.5 },
  { label: 'Konstruksi', value: 10.2 },
  { label: 'Pertambangan', value: 8.4 },
  { label: 'Jasa keuangan & asuransi', value: 4.3 },
  { label: 'Informasi & komunikasi', value: 4.1 },
  { label: 'Transportasi & pergudangan', value: 3.9 },
  { label: 'Lainnya', value: 24.9 },
];

// 38 provinsi. population dalam ribu jiwa (estimasi BPS 2024); grdpPc dalam
// juta rupiah per kapita (2024); poverty dalam persen (Sep 2024); hdi skor
// IPM 2024; unemployment dalam persen (Agu 2024); island = pulau/kawasan.
export const PROVINCES = [
  { name: 'Aceh', island: 'Sumatera', population: 5554, grdpPc: 48.2, poverty: 14.6, hdi: 74.1, unemployment: 5.5 },
  { name: 'Sumatera Utara', island: 'Sumatera', population: 15588, grdpPc: 64.8, poverty: 8.2, hdi: 75.3, unemployment: 5.6 },
  { name: 'Sumatera Barat', island: 'Sumatera', population: 5826, grdpPc: 56.9, poverty: 5.7, hdi: 74.9, unemployment: 5.8 },
  { name: 'Riau', island: 'Sumatera', population: 6614, grdpPc: 152.4, poverty: 6.7, hdi: 74.7, unemployment: 5.3 },
  { name: 'Jambi', island: 'Sumatera', population: 3677, grdpPc: 71.6, poverty: 7.5, hdi: 74.0, unemployment: 4.5 },
  { name: 'Sumatera Selatan', island: 'Sumatera', population: 8942, grdpPc: 66.3, poverty: 11.4, hdi: 71.9, unemployment: 4.5 },
  { name: 'Bengkulu', island: 'Sumatera', population: 2115, grdpPc: 43.9, poverty: 12.8, hdi: 73.2, unemployment: 3.9 },
  { name: 'Lampung', island: 'Sumatera', population: 9431, grdpPc: 47.1, poverty: 10.7, hdi: 71.7, unemployment: 4.2 },
  { name: 'Kep. Bangka Belitung', island: 'Sumatera', population: 1505, grdpPc: 63.5, poverty: 4.4, hdi: 73.9, unemployment: 4.7 },
  { name: 'Kepulauan Riau', island: 'Sumatera', population: 2230, grdpPc: 161.8, poverty: 5.6, hdi: 79.1, unemployment: 6.8 },
  { name: 'DKI Jakarta', island: 'Jawa', population: 10684, grdpPc: 322.4, poverty: 4.3, hdi: 82.6, unemployment: 6.7 },
  { name: 'Jawa Barat', island: 'Jawa', population: 49936, grdpPc: 55.4, poverty: 7.5, hdi: 74.6, unemployment: 7.0 },
  { name: 'Jawa Tengah', island: 'Jawa', population: 37983, grdpPc: 47.9, poverty: 10.5, hdi: 73.9, unemployment: 5.4 },
  { name: 'DI Yogyakarta', island: 'Jawa', population: 3795, grdpPc: 47.2, poverty: 10.8, hdi: 80.4, unemployment: 4.0 },
  { name: 'Jawa Timur', island: 'Jawa', population: 41815, grdpPc: 60.1, poverty: 10.3, hdi: 74.2, unemployment: 4.3 },
  { name: 'Banten', island: 'Jawa', population: 12434, grdpPc: 62.8, poverty: 5.7, hdi: 74.9, unemployment: 7.2 },
  { name: 'Bali', island: 'Bali & Nusa Tenggara', population: 4410, grdpPc: 66.7, poverty: 4.0, hdi: 77.0, unemployment: 3.0 },
  { name: 'Nusa Tenggara Barat', island: 'Bali & Nusa Tenggara', population: 5671, grdpPc: 31.2, poverty: 12.7, hdi: 71.3, unemployment: 3.6 },
  { name: 'Nusa Tenggara Timur', island: 'Bali & Nusa Tenggara', population: 5656, grdpPc: 25.4, poverty: 19.0, hdi: 68.0, unemployment: 3.1 },
  { name: 'Kalimantan Barat', island: 'Kalimantan', population: 5809, grdpPc: 51.3, poverty: 6.9, hdi: 71.2, unemployment: 4.4 },
  { name: 'Kalimantan Tengah', island: 'Kalimantan', population: 2809, grdpPc: 68.9, poverty: 5.3, hdi: 73.0, unemployment: 3.9 },
  { name: 'Kalimantan Selatan', island: 'Kalimantan', population: 4299, grdpPc: 61.4, poverty: 4.1, hdi: 73.7, unemployment: 4.3 },
  { name: 'Kalimantan Timur', island: 'Kalimantan', population: 4030, grdpPc: 281.9, poverty: 6.0, hdi: 78.7, unemployment: 5.2 },
  { name: 'Kalimantan Utara', island: 'Kalimantan', population: 737, grdpPc: 158.6, poverty: 6.5, hdi: 73.8, unemployment: 4.6 },
  { name: 'Sulawesi Utara', island: 'Sulawesi', population: 2744, grdpPc: 57.6, poverty: 7.4, hdi: 74.7, unemployment: 5.8 },
  { name: 'Sulawesi Tengah', island: 'Sulawesi', population: 3114, grdpPc: 79.8, poverty: 11.4, hdi: 71.2, unemployment: 3.4 },
  { name: 'Sulawesi Selatan', island: 'Sulawesi', population: 9463, grdpPc: 62.5, poverty: 8.2, hdi: 74.7, unemployment: 4.4 },
  { name: 'Sulawesi Tenggara', island: 'Sulawesi', population: 2838, grdpPc: 66.1, poverty: 10.8, hdi: 73.6, unemployment: 3.3 },
  { name: 'Gorontalo', island: 'Sulawesi', population: 1264, grdpPc: 40.2, poverty: 14.3, hdi: 70.2, unemployment: 3.8 },
  { name: 'Sulawesi Barat', island: 'Sulawesi', population: 1596, grdpPc: 39.6, poverty: 10.6, hdi: 69.2, unemployment: 3.0 },
  { name: 'Maluku', island: 'Maluku & Papua', population: 1999, grdpPc: 34.8, poverty: 16.4, hdi: 71.8, unemployment: 6.0 },
  { name: 'Maluku Utara', island: 'Maluku & Papua', population: 1445, grdpPc: 62.3, poverty: 6.2, hdi: 71.0, unemployment: 4.2 },
  { name: 'Papua Barat', island: 'Maluku & Papua', population: 569, grdpPc: 92.4, poverty: 20.8, hdi: 66.4, unemployment: 5.6 },
  { name: 'Papua Barat Daya', island: 'Maluku & Papua', population: 621, grdpPc: 74.1, poverty: 21.6, hdi: 66.9, unemployment: 6.4 },
  { name: 'Papua', island: 'Maluku & Papua', population: 1075, grdpPc: 88.7, poverty: 26.0, hdi: 61.4, unemployment: 4.0 },
  { name: 'Papua Selatan', island: 'Maluku & Papua', population: 534, grdpPc: 52.3, poverty: 23.2, hdi: 64.2, unemployment: 3.9 },
  { name: 'Papua Tengah', island: 'Maluku & Papua', population: 1421, grdpPc: 74.9, poverty: 29.8, hdi: 62.7, unemployment: 4.7 },
  { name: 'Papua Pegunungan', island: 'Maluku & Papua', population: 1467, grdpPc: 28.6, poverty: 34.4, hdi: 55.2, unemployment: 3.2 },
];

// Total populasi nasional = jumlah seluruh provinsi (ribu jiwa).
export function totalPopulation() {
  return PROVINCES.reduce((sum, p) => sum + p.population, 0);
}

// Penduduk per kawasan (pulau), dihitung dari provinsi.
export function populationByIsland() {
  const order = ['Jawa', 'Sumatera', 'Sulawesi', 'Kalimantan', 'Bali & Nusa Tenggara', 'Maluku & Papua'];
  const totals = new Map();
  for (const p of PROVINCES) totals.set(p.island, (totals.get(p.island) ?? 0) + p.population);
  return order.map((island) => ({ label: island, value: totals.get(island) ?? 0 }));
}

// Katalog indikator yang bisa dicari: nama, kategori, nilai, satuan, tahun, sumber.
export const INDICATORS = [
  { name: 'Jumlah penduduk', category: 'Kependudukan', value: '281,7 juta jiwa', year: 2024, source: 'BPS' },
  { name: 'Laju pertumbuhan penduduk', category: 'Kependudukan', value: '0,83% per tahun', year: 2024, source: 'BPS' },
  { name: 'Kepadatan penduduk', category: 'Kependudukan', value: '148 jiwa/km²', year: 2024, source: 'BPS' },
  { name: 'Penduduk usia produktif (15–64 tahun)', category: 'Kependudukan', value: '69,3% dari total', year: 2024, source: 'BPS' },
  { name: 'Rasio ketergantungan', category: 'Kependudukan', value: '44,3', year: 2024, source: 'BPS' },
  { name: 'Produk Domestik Bruto (PDB)', category: 'Ekonomi', value: 'Rp22.139 triliun', year: 2024, source: 'BPS' },
  { name: 'Pertumbuhan ekonomi', category: 'Ekonomi', value: '5,03%', year: 2024, source: 'BPS' },
  { name: 'PDB per kapita', category: 'Ekonomi', value: 'US$4.960', year: 2024, source: 'BPS' },
  { name: 'Inflasi (rata-rata tahunan)', category: 'Ekonomi', value: '1,57%', year: 2024, source: 'BPS' },
  { name: 'Nilai tukar rupiah rata-rata', category: 'Ekonomi', value: 'Rp15.848 per US$', year: 2024, source: 'Bank Indonesia' },
  { name: 'Ekspor barang', category: 'Ekonomi', value: 'US$264,7 miliar', year: 2024, source: 'BPS' },
  { name: 'Impor barang', category: 'Ekonomi', value: 'US$233,7 miliar', year: 2024, source: 'BPS' },
  { name: 'Neraca perdagangan', category: 'Ekonomi', value: 'Surplus US$31,0 miliar', year: 2024, source: 'BPS' },
  { name: 'Tingkat kemiskinan', category: 'Sosial', value: '8,57%', year: 2024, source: 'BPS' },
  { name: 'Jumlah penduduk miskin', category: 'Sosial', value: '24,06 juta jiwa', year: 2024, source: 'BPS' },
  { name: 'Gini ratio', category: 'Sosial', value: '0,379', year: 2024, source: 'BPS' },
  { name: 'Tingkat pengangguran terbuka', category: 'Sosial', value: '4,91%', year: 2024, source: 'BPS' },
  { name: 'Upah minimum provinsi tertinggi', category: 'Sosial', value: 'Rp5.396.761 (DKI Jakarta)', year: 2025, source: 'Pemprov DKI Jakarta' },
  { name: 'Indeks Pembangunan Manusia (IPM)', category: 'Sosial', value: '75,02', year: 2024, source: 'BPS' },
  { name: 'Angka harapan hidup', category: 'Kesehatan', value: '74,2 tahun', year: 2024, source: 'BPS' },
  { name: 'Angka kematian bayi', category: 'Kesehatan', value: '16,7 per 1.000 kelahiran', year: 2024, source: 'BPS' },
  { name: 'Prevalensi stunting balita', category: 'Kesehatan', value: '19,8%', year: 2024, source: 'Kemenkes (SSGI)' },
  { name: 'Cakupan JKN (BPJS Kesehatan)', category: 'Kesehatan', value: '98,2% penduduk', year: 2024, source: 'BPJS Kesehatan' },
  { name: 'Jumlah rumah sakit', category: 'Kesehatan', value: '3.168 unit', year: 2024, source: 'Kemenkes' },
  { name: 'Angka melek huruf (15 tahun ke atas)', category: 'Pendidikan', value: '96,9%', year: 2024, source: 'BPS' },
  { name: 'Rata-rata lama sekolah', category: 'Pendidikan', value: '9,0 tahun', year: 2024, source: 'BPS' },
  { name: 'Harapan lama sekolah', category: 'Pendidikan', value: '13,2 tahun', year: 2024, source: 'BPS' },
  { name: 'Angka partisipasi sekolah 7–12 tahun', category: 'Pendidikan', value: '99,5%', year: 2024, source: 'BPS' },
  { name: 'Jumlah perguruan tinggi', category: 'Pendidikan', value: '4.523 unit', year: 2024, source: 'Kemendiktisaintek' },
  { name: 'Luas wilayah daratan', category: 'Wilayah', value: '1.904.569 km²', year: 2024, source: 'BIG' },
  { name: 'Jumlah pulau', category: 'Wilayah', value: '17.508 pulau', year: 2024, source: 'BIG' },
  { name: 'Jumlah provinsi', category: 'Wilayah', value: '38 provinsi', year: 2024, source: 'Kemendagri' },
  { name: 'Jumlah kabupaten/kota', category: 'Wilayah', value: '514 kabupaten/kota', year: 2024, source: 'Kemendagri' },
  { name: 'Panjang garis pantai', category: 'Wilayah', value: '±99.093 km', year: 2024, source: 'BIG' },
];

// ---- Set angka 2025 (berstempel per angka; dirender dari daftar ini) ----
// label, nilai tampil, stempel sumber+tahun. Urutan = urutan tampil.
export const HEADLINE = [
  { label: 'Penduduk', value: '284,67 jt jiwa', stamp: 'SUPAS 2025 · BPS' },
  { label: 'Pertumbuhan penduduk', value: '1,08% per tahun', stamp: 'SUPAS 2025 · BPS' },
  { label: 'Penduduk Pulau Jawa', value: '158,41 jt jiwa', stamp: 'SUPAS 2025 · BPS' },
  { label: 'Pangsa penduduk Jawa', value: '55,65% dari nasional', stamp: 'SUPAS 2025 · BPS' },
  { label: 'Usia produktif (15–64 th)', value: '68,94% penduduk', stamp: 'SUPAS 2025 · BPS' },
  { label: 'Rasio ketergantungan', value: '45,05', stamp: 'SUPAS 2025 · BPS' },
  { label: 'Total fertility rate', value: '2,13 anak per perempuan', stamp: 'SUPAS 2025 · BPS' },
  { label: 'Penduduk lansia (60 th+)', value: '11,97% penduduk', stamp: 'SUPAS 2025 · BPS' },
  { label: 'PDB', value: 'US$1.445,6 miliar', stamp: 'World Bank 2025' },
  { label: 'PDB per kapita', value: 'US$5.060', stamp: 'World Bank 2025' },
  { label: 'Pertumbuhan PDB', value: '5,11%', stamp: 'BPS 2025' },
  { label: 'Inflasi', value: '1,9%', stamp: 'BPS 2025' },
  { label: 'Penduduk bekerja', value: '147,91 jt orang', stamp: 'BPS · Nov 2025' },
  { label: 'Angkatan kerja', value: '155,27 jt orang', stamp: 'BPS · Nov 2025' },
  { label: 'Pengangguran terbuka (TPT)', value: '4,74%', stamp: 'BPS · Nov 2025' },
  { label: 'Penganggur', value: '7,35 jt orang', stamp: 'BPS · Nov 2025' },
  { label: 'Pekerja penuh waktu', value: '67,94% pekerja', stamp: 'BPS · Nov 2025' },
  { label: 'Tingkat kemiskinan', value: '8,25%', stamp: 'BPS · Sep 2025' },
  { label: 'Penduduk miskin', value: '23,36 jt jiwa', stamp: 'BPS · Sep 2025' },
  { label: 'Garis kemiskinan', value: 'Rp641.443 per kapita per bulan', stamp: 'BPS · Sep 2025' },
  { label: 'Angka harapan hidup', value: '71,3 tahun', stamp: 'World Bank 2024' },
  { label: 'Penduduk perkotaan', value: '59,4%', stamp: 'World Bank 2025' },
  { label: 'Indeks Gini', value: '0,344', stamp: 'World Bank 2025' },
];

// Struktur PDB menurut lapangan usaha, triwulan IV 2025 (persen, BPS).
export const GDP_SHARE_2025 = [
  { label: 'Industri pengolahan', value: 19.20 },
  { label: 'Perdagangan', value: 13.24 },
  { label: 'Pertanian', value: 11.56 },
  { label: 'Konstruksi', value: 10.16 },
  { label: 'Pertambangan', value: 8.93 },
];

// Perdagangan luar negeri & cadangan devisa 2024 (BPS & Bank Indonesia).
export const TRADE = [
  { label: 'Ekspor barang', value: 'US$264,7 miliar', stamp: 'BPS 2024' },
  { label: 'Impor barang', value: 'US$233,7 miliar', stamp: 'BPS 2024' },
  { label: 'Neraca perdagangan', value: 'Surplus US$31,0 miliar', stamp: 'BPS 2024' },
  { label: 'Cadangan devisa', value: 'US$155,7 miliar', stamp: 'Bank Indonesia 2024' },
];

// Rantai inflasi Desember-ke-Desember BPS (%) — satu-satunya seri untuk
// Rebaser IHK. 2015–2018 perpanjangan resmi BPS, 2019–2024 seri BPS yang sama
// dengan SERIES.inflation, 2025 angka tahunan BPS. Tanpa campuran sumber.
export const REBASER = {
  years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
  inflation: [3.35, 3.02, 3.61, 3.13, 2.72, 1.68, 1.87, 5.51, 2.61, 1.57, 1.90],
  stamp: 'IHK Desember · BPS',
};

// Faktor kumulatif: nilai Rp tahun `from` dinyatakan dalam Rp tahun `to`.
// Memakai inflasi Desember tahun-tahun di antara keduanya (from+1 .. to).
export function rebaseFactor(from, to) {
  if (from === to) return 1;
  const [a, b] = from < to ? [from, to] : [to, from];
  let f = 1;
  for (let y = a + 1; y <= b; y++) {
    const i = REBASER.years.indexOf(y);
    if (i === -1) return null;
    f *= 1 + REBASER.inflation[i] / 100;
  }
  return from < to ? f : 1 / f;
}

// Posisi ubin peta skematik 38 provinsi: [kolom, baris] pada grid 16x7.
// Peta skematik — posisi meniru letak geografis secara kasar, bukan peta ukur.
export const TILE_POS = {
  'Aceh': [0, 0], 'Sumatera Utara': [1, 1], 'Sumatera Barat': [1, 2], 'Riau': [2, 1],
  'Kepulauan Riau': [3, 0], 'Jambi': [2, 2], 'Sumatera Selatan': [3, 3], 'Kep. Bangka Belitung': [4, 2],
  'Bengkulu': [1, 3], 'Lampung': [3, 4],
  'Kalimantan Barat': [5, 2], 'Kalimantan Tengah': [6, 3], 'Kalimantan Selatan': [7, 4],
  'Kalimantan Timur': [8, 2], 'Kalimantan Utara': [8, 1],
  'Banten': [4, 5], 'DKI Jakarta': [5, 5], 'Jawa Barat': [6, 5], 'Jawa Tengah': [7, 5],
  'DI Yogyakarta': [7, 6], 'Jawa Timur': [8, 5],
  'Bali': [9, 5], 'Nusa Tenggara Barat': [10, 5], 'Nusa Tenggara Timur': [11, 6],
  'Sulawesi Utara': [11, 1], 'Gorontalo': [10, 1], 'Sulawesi Tengah': [10, 2], 'Sulawesi Barat': [9, 3],
  'Sulawesi Selatan': [10, 4], 'Sulawesi Tenggara': [11, 3],
  'Maluku Utara': [12, 1], 'Maluku': [12, 3],
  'Papua Barat Daya': [13, 1], 'Papua Barat': [14, 1], 'Papua Tengah': [14, 2], 'Papua': [15, 2],
  'Papua Pegunungan': [15, 3], 'Papua Selatan': [15, 4],
};

export const TILE_CODE = {
  'Aceh': 'ACE', 'Sumatera Utara': 'SUT', 'Sumatera Barat': 'SBA', 'Riau': 'RIA',
  'Kepulauan Riau': 'KRI', 'Jambi': 'JBI', 'Sumatera Selatan': 'SSL', 'Kep. Bangka Belitung': 'BBL',
  'Bengkulu': 'BKL', 'Lampung': 'LPG', 'Kalimantan Barat': 'KLB', 'Kalimantan Tengah': 'KLT',
  'Kalimantan Selatan': 'KLS', 'Kalimantan Timur': 'KLM', 'Kalimantan Utara': 'KLU',
  'Banten': 'BTN', 'DKI Jakarta': 'JKT', 'Jawa Barat': 'JBR', 'Jawa Tengah': 'JTG',
  'DI Yogyakarta': 'DIY', 'Jawa Timur': 'JTM', 'Bali': 'BAL', 'Nusa Tenggara Barat': 'NTB',
  'Nusa Tenggara Timur': 'NTT', 'Sulawesi Utara': 'SLU', 'Gorontalo': 'GTO', 'Sulawesi Tengah': 'SLT',
  'Sulawesi Barat': 'SLB', 'Sulawesi Selatan': 'SLS', 'Sulawesi Tenggara': 'SLR',
  'Maluku Utara': 'MLU', 'Maluku': 'MLK', 'Papua Barat Daya': 'PBD', 'Papua Barat': 'PBA',
  'Papua Tengah': 'PTG', 'Papua': 'PAP', 'Papua Pegunungan': 'PPG', 'Papua Selatan': 'PSL',
};

export const CATEGORIES = ['Semua', 'Kependudukan', 'Ekonomi', 'Sosial', 'Kesehatan', 'Pendidikan', 'Wilayah'];

// Format angka Indonesia: pemisah ribuan titik, desimal koma.
export function fmt(n, decimals = 0) {
  return n.toLocaleString('id-ID', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}
