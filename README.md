[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/septiadini1996-sudo/statistik-nasional-indonesia/rank.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/septiadini1996-sudo/statistik-nasional-indonesia/reward.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)

# Statistik Indonesia

Dasbor statistik nasional Indonesia versi 2: **38 provinsi dalam satu peta ubin**,
**5.114 angka yang setiapnya berstempel sumber & tahun**, piramida penduduk
2025 vs 2000, pertumbuhan PDB 1985–2025, perbandingan **ASEAN-6**, dan alat
**Rebaser IHK** — dalam satu situs statis yang bekerja tanpa jaringan,
di desktop maupun ponsel.

Angka bersumber dari Badan Pusat Statistik (BPS), World Bank (World
Development Indicators), dan tujuh penerbit resmi lain; tahun tertera pada
setiap angka dan set 2024/2025 tidak dicampur tanpa label. Situs ini bukan
publikasi resmi BPS.

## Menjalankan

```sh
node serve.ts
# buka http://localhost:8080
```

## Halaman

- `#/` — Beranda: strip bukti, peta ubin 38 provinsi (5 metrik, klik untuk detail + peringkat + perbandingan vs nasional), panel "Indonesia sekilas 2025", dan kotak FINDER (4 provinsi baru Papua + IKN Nusantara).
- `#/penduduk` — Poster penduduk SUPAS 2025 dan piramida penduduk 2025 dengan garis luar 2000 (toggle berfungsi).
- `#/ekonomi` — Poster pertumbuhan 5,11%, grafik pertumbuhan PDB 1985–2025 beranotasi (puncak 1995, krisis 1998, pandemi 2020), strip Rebaser IHK, dan klaim ASEAN-6 yang terverifikasi.
- `#/asean` — Indonesia vs ASEAN-6: 10 indikator × 6 negara, 1960–2025, tabel utuh.
- `#/rebaser` — Rebaser IHK interaktif: rantai inflasi Desember BPS 2015–2025.
- `#/provinsi` — Tabel 38 provinsi dengan filter kawasan, pencarian nama, pengurutan kolom, dan panel detail per provinsi.
- `#/indikator` — Katalog 34 indikator nasional yang dapat dicari dan disaring per kategori.
- `#/seri` — Seri panjang Indonesia: 23 seri tahunan World Bank 1960–2025, ditampilkan utuh.
- `#/sumber` — Sumber & metode: papan skor 5.114 angka / 31 seri & tabel / 9 penerbit, daftar lengkap seri, dan disiplin stempel.

## Struktur

- `app/index.html` — kerangka situs dan navigasi (desktop + bilah bawah ponsel)
- `app/style.css` — sistem desain
- `app/data.js` — data BPS: provinsi, seri nasional, katalog, set angka 2025, rantai Rebaser, posisi ubin peta
- `app/wbdata.js` — data World Bank: ASEAN-6 (10 indikator × 6 negara), seri panjang Indonesia (23 indikator), piramida penduduk
- `app/counts.js` — hasil audit hitungan angka berstempel (5.114) yang dirender strip bukti & halaman sumber
- `app/charts.js` — pembangun grafik SVG (garis, garis panjang beranotasi, batang, donat, piramida, sparkline)
- `app/views.js` — perender tiap halaman
- `app/main.js` — router hash dan interaksi
- `main.ts` — program penyerahan make.fun (menulis `dossier.json`)
- `shots.json` — daftar tangkapan layar dossier: berkas, rute, viewport

## Lisensi

MIT — lihat [LICENSE](LICENSE).
