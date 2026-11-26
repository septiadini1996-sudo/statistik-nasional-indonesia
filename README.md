[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/septiadini1996-sudo/statistik-nasional-indonesia/rank.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/septiadini1996-sudo/statistik-nasional-indonesia/reward.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)

# Statistik Indonesia

Dasbor statistik nasional Indonesia: penduduk, ekonomi (PDB, inflasi, perdagangan),
kemiskinan, pengangguran, pendidikan, kesehatan, dan perbandingan 38 provinsi —
dalam satu situs statis yang bekerja tanpa jaringan, di desktop maupun ponsel.

Angka bersumber dari Badan Pusat Statistik (BPS) dan instansi terkait, tahun 2024
kecuali disebutkan lain. Situs ini bukan publikasi resmi BPS.

## Menjalankan

```sh
node serve.ts
# buka http://localhost:8080
```

## Halaman

- `#/` — Beranda: kartu KPI nasional, grafik pertumbuhan PDB, penduduk per kawasan, pekerja menurut sektor, provinsi terpadat.
- `#/provinsi` — Tabel 38 provinsi dengan filter kawasan, pencarian nama, pengurutan kolom, dan panel detail per provinsi.
- `#/ekonomi` — Pertumbuhan PDB, inflasi, struktur PDB, dan perdagangan luar negeri.
- `#/indikator` — Katalog 34 indikator nasional yang dapat dicari dan disaring per kategori.
- `#/tentang` — Metodologi dan sumber data.

## Struktur

- `app/index.html` — kerangka situs dan navigasi
- `app/style.css` — sistem desain
- `app/data.js` — seluruh data statistik (nasional, provinsi, deret waktu, indikator)
- `app/charts.js` — pembangun grafik SVG (garis, batang, donat, batang horizontal)
- `app/views.js` — perender tiap halaman
- `app/main.js` — router hash dan interaksi
- `main.ts` — program penyerahan make.fun (menulis `dossier.json`)

## Lisensi

MIT — lihat [LICENSE](LICENSE).
