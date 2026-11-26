// Pembangun grafik SVG murni — tanpa library, tanpa jaringan.
// Setiap fungsi menerima data dan mengembalikan string SVG yang siap disisipkan.
import { fmt } from './data.js';

const INK = '#12324a';
const MUTED = '#5b7285';
const GRID = '#dfe7ec';
const TEAL = '#0e7c7b';
const RED = '#c0392b';
const GOLD = '#d9a441';
const BLUE = '#2f6fb2';
const PALETTE = [TEAL, BLUE, GOLD, RED, '#5b8c5a', '#7a5fa0', '#b06a3b', '#4a90a4'];

// Grafik garis dengan titik, label nilai, dan sumbu tahun.
export function lineChart({ years, values, label, unit = '%', color = TEAL, height = 220 }) {
  const w = 640;
  const h = height;
  const padL = 52;
  const padR = 16;
  const padT = 38;
  const padB = 30;
  const min = Math.min(0, ...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const x = (i) => padL + ((w - padL - padR) * i) / (values.length - 1);
  const y = (v) => padT + ((h - padT - padB) * (max - v)) / span;
  const points = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const gridLines = [0, 0.25, 0.5, 0.75, 1].map((t) => {
    const gv = min + span * t;
    const gy = y(gv);
    return `<line x1="${padL}" y1="${gy}" x2="${w - padR}" y2="${gy}" stroke="${GRID}" stroke-width="1"/>
      <text x="${padL - 6}" y="${gy + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${fmt(gv, 1)}</text>`;
  }).join('');
  const dots = values.map((v, i) => {
    const anchor = i === 0 ? `x="${x(i) + 8}" text-anchor="start"` : i === values.length - 1 ? `x="${x(i) - 8}" text-anchor="end"` : `x="${x(i)}" text-anchor="middle"`;
    return `<circle cx="${x(i)}" cy="${y(v)}" r="4" fill="${color}" stroke="#fff" stroke-width="1.5"/>
      <text ${anchor} y="${y(v) - 10}" font-size="11" font-weight="700" fill="${INK}">${fmt(v, 2)}${unit}</text>`;
  }).join('');
  const yearLabels = years.map((yr, i) => `<text x="${x(i)}" y="${h - 8}" text-anchor="middle" font-size="11" fill="${MUTED}">${yr}</text>`).join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" class="chart">
    <text x="${padL}" y="14" font-size="12" font-weight="700" fill="${INK}">${label}</text>
    ${gridLines}
    <polyline points="${points}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
    ${dots}${yearLabels}</svg>`;
}

// Grafik batang vertikal dengan label nilai di atas batang.
export function barChart({ items, label, unit = '', color = TEAL, height = 230 }) {
  const w = 640;
  const h = height;
  const padL = 44;
  const padB = 46;
  const padT = 34;
  const max = Math.max(...items.map((d) => d.value));
  const slot = (w - padL - 8) / items.length;
  const barW = Math.min(56, slot * 0.62);
  const bars = items.map((d, i) => {
    const bx = padL + slot * i + (slot - barW) / 2;
    const bh = ((h - padT - padB) * d.value) / max;
    const by = h - padB - bh;
    return `<rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${barW}" height="${bh.toFixed(1)}" rx="3" fill="${PALETTE[i % PALETTE.length]}"/>
      <text x="${(bx + barW / 2).toFixed(1)}" y="${(by - 6).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="${INK}">${fmt(d.value, d.value < 10 ? 1 : 0)}${unit}</text>
      <text x="${(bx + barW / 2).toFixed(1)}" y="${h - 28}" text-anchor="middle" font-size="10.5" fill="${MUTED}">${d.label}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" class="chart">
    <text x="${padL}" y="14" font-size="12" font-weight="700" fill="${INK}">${label}</text>
    ${bars}</svg>`;
}

// Grafik donat dengan legenda di bawah. center = teks besar di tengah lubang,
// centerSub = teks kecil di bawahnya (mis. "100% pekerja" atau "100% PDB").
export function donutChart({ items, label, center, centerSub, height = 260 }) {
  const size = 200;
  const cx = size / 2;
  const cy = size / 2;
  const r = 78;
  const thick = 34;
  const total = items.reduce((s, d) => s + d.value, 0);
  let angle = -90;
  const slices = items.map((d, i) => {
    const frac = d.value / total;
    const a0 = angle;
    const a1 = angle + frac * 360;
    angle = a1;
    const large = frac > 0.5 ? 1 : 0;
    const rad = (deg) => (deg * Math.PI) / 180;
    const x0 = cx + r * Math.cos(rad(a0));
    const y0 = cy + r * Math.sin(rad(a0));
    const x1 = cx + r * Math.cos(rad(a1));
    const y1 = cy + r * Math.sin(rad(a1));
    return `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}"
      fill="none" stroke="${PALETTE[i % PALETTE.length]}" stroke-width="${thick}"/>`;
  }).join('');
  const legend = items.map((d, i) => `<div class="legend-row"><span class="swatch" style="background:${PALETTE[i % PALETTE.length]}"></span><span>${d.label}</span><strong>${fmt(d.value, 1)}%</strong></div>`).join('');
  return `<div class="donut-wrap">
    <svg viewBox="0 0 ${size} ${size}" role="img" aria-label="${label}" class="donut">
      ${slices}
      <text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="15" font-weight="700" fill="${INK}">${center}</text>
      <text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11" fill="${MUTED}">${centerSub}</text>
    </svg>
    <div class="legend">${legend}</div>
  </div>`;
}

// Batang horizontal berurutan (untuk peringkat provinsi).
export function hbarChart({ items, label, unit = '', color = TEAL, maxRows = 8 }) {
  const rows = items.slice(0, maxRows);
  const max = Math.max(...rows.map((d) => d.value));
  const rowH = 30;
  const h = 34 + rows.length * rowH;
  const w = 640;
  const padL = 170;
  const bars = rows.map((d, i) => {
    const y = 30 + i * rowH;
    const bw = ((w - padL - 70) * d.value) / max;
    return `<text x="${padL - 8}" y="${y + 13}" text-anchor="end" font-size="12" fill="${INK}">${d.label}</text>
      <rect x="${padL}" y="${y}" width="${bw.toFixed(1)}" height="18" rx="3" fill="${i === 0 ? RED : color}"/>
      <text x="${padL + bw + 6}" y="${y + 13}" font-size="12" font-weight="700" fill="${INK}">${fmt(d.value, d.value < 10 ? 1 : 0)}${unit}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" class="chart">
    <text x="0" y="14" font-size="12" font-weight="700" fill="${INK}">${label}</text>
    ${bars}</svg>`;
}
