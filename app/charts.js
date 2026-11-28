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

// Sparkline mini tanpa sumbu, untuk panel ringkas.
export function sparkline({ values, color = TEAL, width = 96, height = 26 }) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const pts = values.map((v, i) => `${((width * i) / (values.length - 1)).toFixed(1)},${(height - 3 - ((height - 6) * (v - min)) / span).toFixed(1)}`).join(' ');
  const last = values[values.length - 1];
  const lx = width;
  const ly = height - 3 - ((height - 6) * (last - min)) / span;
  return `<svg viewBox="0 0 ${width} ${height}" class="spark" aria-hidden="true"><polyline points="${pts}" fill="none" stroke="${color}" stroke-width="1.8" stroke-linejoin="round"/><circle cx="${lx - 1}" cy="${ly.toFixed(1)}" r="2.4" fill="${color}"/></svg>`;
}

// Grafik garis seri panjang dengan anotasi titik-titik penting.
// annotations: [{index, text, dy}] — teks digambar di atas/bawah titik.
export function longLineChart({ years, values, label, unit = '%', color = TEAL, height = 230, annotations = [] }) {
  const w = 640;
  const h = height;
  const padL = 46;
  const padR = 14;
  const padT = 34;
  const padB = 28;
  const min = Math.min(...values, 0);
  const max = Math.max(...values);
  const span = max - min || 1;
  const x = (i) => padL + ((w - padL - padR) * i) / (values.length - 1);
  const y = (v) => padT + ((h - padT - padB) * (max - v)) / span;
  const points = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const zeroY = y(0);
  const gridVals = [min, min + span / 2, max];
  const grid = gridVals.map((gv) => `<line x1="${padL}" y1="${y(gv)}" x2="${w - padR}" y2="${y(gv)}" stroke="${GRID}"/><text x="${padL - 6}" y="${y(gv) + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${fmt(gv, 0)}</text>`).join('');
  const ticks = years.map((yr, i) => (yr % 10 === 0 || i === years.length - 1 ? `<text x="${x(i)}" y="${h - 6}" text-anchor="middle" font-size="10.5" fill="${MUTED}">${yr}</text>` : '')).join('');
  const ann = annotations.map((a) => {
    const ax = x(a.index);
    const ay = y(values[a.index]);
    const anchor = a.index < 3 ? 'start' : a.index > values.length - 4 ? 'end' : 'middle';
    return `<circle cx="${ax}" cy="${ay}" r="4" fill="${RED}" stroke="#fff" stroke-width="1.5"/><text x="${ax}" y="${ay + (a.dy ?? -12)}" text-anchor="${anchor}" font-size="11" font-weight="700" fill="${RED}">${a.text}</text>`;
  }).join('');
  const last = values[values.length - 1];
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" class="chart">
    <text x="${padL}" y="14" font-size="12" font-weight="700" fill="${INK}">${label}</text>
    ${grid}
    <line x1="${padL}" y1="${zeroY}" x2="${w - padR}" y2="${zeroY}" stroke="${MUTED}" stroke-width="1" stroke-dasharray="4 3"/>
    <polyline points="${points}" fill="none" stroke="${color}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
    <circle cx="${x(values.length - 1)}" cy="${y(last)}" r="4" fill="${color}" stroke="#fff" stroke-width="1.5"/>
    <text x="${x(values.length - 1)}" y="${y(last) - 10}" text-anchor="end" font-size="11.5" font-weight="700" fill="${INK}">${fmt(last, 2)}${unit} · ${years[years.length - 1]}</text>
    ${ann}${ticks}</svg>`;
}

// Piramida penduduk dua sisi: laki-laki kiri, perempuan kanan.
// mode 'both' menggambar batang tahun terpilih + garis luar (outline) tahun pembanding.
export function pyramidChart({ groups, male, female, outlineMale, outlineFemale, yearLabel, outlineLabel }) {
  const w = 640;
  const rowH = 18;
  const top = 30;
  const h = top + groups.length * rowH + 24;
  const midX = w / 2;
  const maxV = Math.max(...male, ...female, ...(outlineMale ?? []), ...(outlineFemale ?? []));
  const scale = (w / 2 - 74) / maxV;
  const rows = groups.map((g, i) => {
    const y = top + i * rowH;
    const mw = male[i] * scale;
    const fw = female[i] * scale;
    const jt = (v) => fmt(v / 1000000, 1) + ' jt';
    let outline = '';
    let omw = 0;
    let ofw = 0;
    if (outlineMale) {
      omw = outlineMale[i] * scale;
      ofw = outlineFemale[i] * scale;
      outline = `<rect x="${(midX - omw).toFixed(1)}" y="${y + 2}" width="${omw.toFixed(1)}" height="${rowH - 5}" fill="none" stroke="${GOLD}" stroke-width="1.6"/>
        <rect x="${midX}" y="${y + 2}" width="${ofw.toFixed(1)}" height="${rowH - 5}" fill="none" stroke="${GOLD}" stroke-width="1.6"/>`;
    }
    const lx = midX - Math.max(mw, omw) - 5;
    const rx = midX + Math.max(fw, ofw) + 5;
    return `<rect x="${(midX - mw).toFixed(1)}" y="${y + 2}" width="${mw.toFixed(1)}" height="${rowH - 5}" rx="2" fill="${BLUE}"/>
      <rect x="${midX}" y="${y + 2}" width="${fw.toFixed(1)}" height="${rowH - 5}" rx="2" fill="${RED}" opacity="0.82"/>
      ${outline}
      <text x="${lx.toFixed(1)}" y="${y + rowH - 5}" text-anchor="end" font-size="10" fill="${MUTED}">${jt(male[i])}</text>
      <text x="${rx.toFixed(1)}" y="${y + rowH - 5}" font-size="10" fill="${MUTED}">${jt(female[i])}</text>
      <text x="${midX}" y="${y + rowH - 5}" text-anchor="middle" font-size="9.5" font-weight="700" fill="${INK}">${g}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Piramida penduduk Indonesia" class="chart pyr">
    <text x="8" y="16" font-size="12" font-weight="700" fill="${BLUE}">Laki-laki · ${yearLabel}</text>
    <text x="${w - 8}" y="16" text-anchor="end" font-size="12" font-weight="700" fill="${RED}">Perempuan · ${yearLabel}</text>
    ${outlineMale ? `<text x="${midX}" y="16" text-anchor="middle" font-size="11" fill="${GOLD}" font-weight="700">garis emas = ${outlineLabel}</text>` : ''}
    ${rows}</svg>`;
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
