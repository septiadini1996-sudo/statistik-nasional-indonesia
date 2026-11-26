// Statistik Indonesia — program penyerahan (Node 22, pustaka standar saja).
//
// Menyalin app/ dan screenshots/ dari samping berkas ini ke direktori keluaran
// (/output di grader, atau MAKEFUN_OUTPUT_DIR di luar grader) lalu menulis
// /output/dossier.json dengan pustaka make.fun yang divendor, yang merangkum
// tangkapan layar, berkas muat-pertama beserta ukurannya, dan sumber situs.
// vendor/makefun-frontend.ts harus dibiarkan apa adanya: pemeriksa membandingkan
// dossier.json dengan yang ditulis salinannya sendiri, byte demi byte.
//
// Jalankan di luar grader dengan:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
cpSync(join(repoRoot, 'app'), join(outputDir, 'app'), { recursive: true });
mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
if (existsSync(join(repoRoot, 'screenshots'))) {
  cpSync(join(repoRoot, 'screenshots'), join(outputDir, 'screenshots'), { recursive: true });
}

// Batas-batas ini mencerminkan batas pemeriksa: teks dossier maks 160 KiB,
// maks 4 tangkapan layar @ maks 256 KiB, app/ maks 993 berkas dan 16 MiB.
const dossierText = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, 'dossier.json'), dossierText);
console.log(`dossier.json written (${dossierText.length} bytes) to ${outputDir}`);
