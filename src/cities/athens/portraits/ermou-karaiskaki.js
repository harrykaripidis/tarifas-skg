// Ερμού with Καραϊσκάκη, measured on panoramas of 2022 and 2023 (Mapillary 2004752463045083, 1165259934262076, 162202506212247, 1329132617998654, 288077596919714, 776401734024030, 774386461138854)
// that tools/fronts-flat.py straightened; the shops are those of December 2025 (1357982172170467, 1450740603288987, 828783116638061, 867902952903172), and so is the cut corner of the furniture shop. Old houses of two storeys, where the map has blocks of flats, and one hotel.
import { BIG, OFFICE, ground, plate, says } from './draw.js';

const AT = [-977, -169];
const dice = (seed) => { let s = seed * 7919 + 104729; const next = () => (s = (s * 16807) % 2147483647) / 2147483647; next(), next(); return next; };
/** Tags that say nothing. */
function scrawl(g, x, y, w, h, col, seed) {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = Math.max(1.5, h * 0.06)), (g.lineCap = g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y + h * r());
  for (let k = 1; k <= 7; k++) g.quadraticCurveTo(x + (w * (k - 0.8 + 0.5 * r())) / 7, y + h * r(), x + (w * k) / 7, y + h * r());
  g.stroke();
}
function balloons(g, x, y, w, h, fill, line, halo, seed) {
  const r = dice(seed), n = Math.max(3, Math.round(w / h / 0.75)), one = Array.from({ length: n }, (_, k) => [x + (w * (k + 0.5)) / n, y + h * (0.46 + 0.1 * r()), (w / n) * (0.52 + 0.14 * r()), h * (0.36 + 0.1 * r()), r() - 0.5]);
  for (const [grow, col] of [[h * 0.13, halo], [h * 0.055, line], [0, fill]]) (g.fillStyle = col), one.forEach(([a, b, p, q, t]) => { g.beginPath(), g.ellipse(a, b, p + grow, q + grow, t, 0, 7), g.fill(), g.beginPath(), g.ellipse(a + p * 0.4, b + q * 0.45, p * 0.55 + grow, q * 0.55 + grow, 0, 0, 7), g.fill(); });
  (g.strokeStyle = line), (g.lineWidth = h * 0.05), (g.lineCap = 'round'); one.forEach(([a, b, p, q, t]) => { g.beginPath(), g.moveTo(a - p * 0.5, b - q * 0.6), g.quadraticCurveTo(a + p * t, b, a - p * 0.1, b + q * 0.7), g.stroke(); });
}
const leaves = (g, x, y, w, h, wood, gap) => { (g.fillStyle = gap), g.fillRect(x, y, w, h); for (let k = 0; k < 2; k++) { const a = x + (w * k) / 2 + 1.5, b = w / 2 - 3; (g.fillStyle = wood), g.fillRect(a, y + 1, b, h - 2), (g.fillStyle = 'rgba(0,0,0,.34)'); for (let q = y + 7; q < y + h - 6; q += 4.4) if (Math.abs(q - y - h * 0.5) > 5) g.fillRect(a + b * 0.16, q, b * 0.68, 1.9); } };
/** The eaves of clay tiles on boards, dark below, as far out as `out`. */
const eaves = (path, y, out) => [{ path, col: 0x6b5546, profile: [[0, y - 0.1], [out, y + 0.14], [out + 0.02, y + 0.3], [0, y + 0.32]] }, { path, col: 0x94604e, profile: [[-0.2, y + 0.28], [out + 0.08, y + 0.3], [out + 0.08, y + 0.44], [-2.6, y + 1.15]] }];

/* The house of the furniture shop: rose and yellow plaster, windows by twos under one lintel, a tiled roof that hangs out far */
const ROSE = 0xe0b596, CREAM = 0xe2cd9c, STONE = 0xe9d9bb, rose = '#e0b596', cream = '#e2cd9c';
const pair = (wall, second) => (g, w, h) => {
  ground(g, w, h, wall); (g.fillStyle = '#ecdcc0'); for (const x of [0, 0.42, 0.88]) g.fillRect(w * x, h * 0.02, w * (x === 0.42 ? 0.16 : 0.12), h * 0.98), (g.fillStyle = 'rgba(80,60,40,.3)'), g.fillRect(w * x, h * 0.06, w * (x === 0.42 ? 0.16 : 0.12), 2), (g.fillStyle = '#ecdcc0');
  [[0.13, true], [0.59, second]].forEach(([x, open]) => { (g.fillStyle = '#b58c6c'), g.fillRect(w * x, h * 0.02, w * 0.28, h * 0.98); if (open) leaves(g, w * (x + 0.03), h * 0.05, w * 0.23, h * 0.88, '#8b7a62', '#3a3026'); else (g.fillStyle = '#e8c98c'), g.fillRect(w * (x + 0.03), h * 0.05, w * 0.23, h * 0.7); (g.fillStyle = '#cbb391'), g.fillRect(w * (x - 0.01), h * 0.955, w * 0.3, h * 0.045); });
};
const one = (wall) => (g, w, h) => { ground(g, w, h, wall); (g.fillStyle = '#ecdcc0'), g.fillRect(0, h * 0.02, w * 0.17, h * 0.98), g.fillRect(w * 0.83, h * 0.02, w * 0.17, h * 0.98), leaves(g, w * 0.21, h * 0.04, w * 0.58, h * 0.94, '#8b7a62', '#3a3026'); };
const grille = (g, x, y, w, h) => { (g.fillStyle = '#241d18'), g.fillRect(x, y, w, h), (g.strokeStyle = '#6f5a46'), (g.lineWidth = 1.6); for (let q = x + 5; q < x + w; q += 9) { g.beginPath(), g.moveTo(q, y + h), g.lineTo(q, y + h * 0.45), g.quadraticCurveTo(q + 4.5, y, q + 9, y + h * 0.45), g.stroke(); } };
const furniture = (g, w, h) => {
  ground(g, w, h, cream); grille(g, w * 0.06, 0, w * 0.88, h * 0.21); const y = h * 0.225, q = h * 0.2; (g.fillStyle = '#eceee9'), g.fillRect(w * 0.06, y, w * 0.88, q), (g.fillStyle = '#efdf2c'), g.beginPath(), g.moveTo(w * 0.06, y), g.lineTo(w * 0.3, y), g.lineTo(w * 0.2, y + q), g.lineTo(w * 0.06, y + q), g.fill();
  (g.strokeStyle = '#262a55'), (g.lineWidth = q * 0.13), g.beginPath(), g.arc(w * 0.29, y + q * 0.42, q * 0.32, 0.25 * Math.PI, 1.7 * Math.PI), g.stroke(); says(g, 'Έμμετρον', w * 0.6, y + q * 0.3, w * 0.6, 'brush', q * 0.46, '#262a55'), says(g, 'ΕΠΙΠΛΟ - ΕΞΟΠΛΙΣΜΟΣ', w * 0.6, y + q * 0.72, w * 0.62, 'plain', q * 0.21, '#262a55');
  const f = g.createLinearGradient(0, h * 0.43, 0, h); f.addColorStop(0, '#9fb0b6'), f.addColorStop(0.4, '#5d625f'), f.addColorStop(1, '#39342f'), (g.fillStyle = f), g.fillRect(w * 0.06, h * 0.43, w * 0.88, h * 0.55);
  (g.strokeStyle = '#a67c4a'), (g.lineWidth = 3); for (const [x, b] of [[0.2, 0.82], [0.5, 0.93], [0.68, 0.76]]) g.strokeRect(w * x, h * (b - 0.12), w * 0.16, h * 0.12), g.beginPath(), g.moveTo(w * x, h * b), g.lineTo(w * x, h * (b - 0.2)), g.stroke();
  (g.fillStyle = '#c3c8c6'), g.fillRect(w * 0.06, h * 0.66, w * 0.88, 4), g.fillRect(w * 0.06, h * 0.43, 4, h * 0.55), g.fillRect(w * 0.92, h * 0.43, 4, h * 0.55);
};
const bay = (g, w, h) => { ground(g, w, h, cream); grille(g, w * 0.08, 0, w * 0.84, h * 0.22); const f = g.createLinearGradient(0, h * 0.24, 0, h); f.addColorStop(0, '#87938f'), f.addColorStop(1, '#3b3833'), (g.fillStyle = f), g.fillRect(w * 0.08, h * 0.24, w * 0.84, h * 0.74), (g.fillStyle = '#c9ccc6'), g.fillRect(w * 0.08, h * 0.24, w * 0.84, 4), g.fillRect(w * 0.08, h * 0.24, 4, h * 0.74), g.fillRect(w * 0.88, h * 0.24, 4, h * 0.74), g.fillRect(w * 0.08, h * 0.72, w * 0.84, 3); (g.fillStyle = 'rgba(255,255,255,.13)'), g.beginPath(), g.moveTo(w * 0.1, h * 0.7), g.lineTo(w * 0.6, h * 0.26), g.lineTo(w * 0.8, h * 0.26), g.lineTo(w * 0.1, h * 0.95), g.fill(); };
const noodles = (g, w, h) => {
  ground(g, w, h, '#1c1a1b'); (g.fillStyle = '#3a3442'), g.fillRect(w * 0.06, h * 0.02, w * 0.4, h * 0.17), (g.fillStyle = '#29242c'), g.fillRect(w * 0.52, h * 0.02, w * 0.42, h * 0.17), scrawl(g, w * 0.6, h * 0.05, w * 0.26, h * 0.1, '#d8323a', 9);
  (g.fillStyle = '#3d2a22'), g.fillRect(w * 0.18, h * 0.3, w * 0.76, h * 0.7); (g.fillStyle = '#ffd9a0'); for (const x of [0.26, 0.42, 0.6, 0.78]) g.beginPath(), g.arc(w * x, h * 0.4, 6, 0, 7), g.fill();
  (g.fillStyle = '#b4252a'); for (const x of [0.18, 0.36, 0.55, 0.74, 0.92]) g.fillRect(w * x, h * 0.28, w * 0.022, h * 0.72); g.fillRect(w * 0.18, h * 0.28, w * 0.76, h * 0.025);
  for (let k = 0; k < 6; k++) (g.strokeStyle = '#c9c4be'), (g.lineWidth = 1.6), g.beginPath(), g.moveTo(w * 0.03, h * (0.4 + k * 0.07)), g.quadraticCurveTo(w * 0.07, h * (0.37 + k * 0.07), w * (0.1 + 0.01 * (k % 3)), h * (0.4 + k * 0.07)), g.stroke();
};
const enlight = (g, w, h) => {
  ground(g, w, h, cream); for (const [x, word, c] of [[0.05, 'en', '#c4303c'], [0.53, 'enlight', '#e9e4ea']]) (g.fillStyle = '#4a4156'), g.fillRect(w * x, h * 0.02, w * 0.42, h * 0.18), says(g, word, w * (x + 0.21), h * 0.1, w * 0.36, 'soft', h * 0.1, c);
  (g.fillStyle = '#2c241f'), g.fillRect(w * 0.05, h * 0.3, w * 0.42, h * 0.7), g.fillRect(w * 0.53, h * 0.3, w * 0.42, h * 0.7); const r = dice(18); for (let k = 0; k < 34; k++) (g.fillStyle = ['#e7b76a', '#8b5a3a', '#d7d0c2', '#5b7a4a'][k % 4]), g.beginPath(), g.arc(w * (0.08 + 0.84 * r()), h * (0.4 + 0.5 * r()), 2 + 5 * r(), 0, 7), g.fill();
  (g.fillStyle = '#d5c9ab'); for (const x of [0.05, 0.255, 0.46, 0.53, 0.735, 0.94]) g.fillRect(w * x, h * 0.3, 4, h * 0.7);
};
const lowDoor = (g, w, h) => { ground(g, w, h, '#e6d08e'); (g.fillStyle = '#5a2344'), g.fillRect(0, h * 0.1, w, h * 0.11), scrawl(g, w * 0.08, h * 0.115, w * 0.84, h * 0.08, '#d9b9c8', 27); (g.fillStyle = '#211c1a'), g.fillRect(w * 0.26, h * 0.25, w * 0.48, h * 0.75), (g.fillStyle = '#7e6a52'), g.fillRect(w * 0.26, h * 0.42, w * 0.48, 4), (g.fillStyle = '#c98b3c'), g.fillRect(w * 0.34, h * 0.8, w * 0.12, h * 0.2), (g.fillStyle = '#232323'); for (const x of [0.12, 0.86]) g.fillRect(w * x, h * 0.36, w * 0.05, h * 0.1); };
const BALCONY = 0xc9b593;
const house = {
  name: 'ermou-karaiskaki-furniture', at: AT, seed: 21586, levels: 2, gf: 5.2, fh: 5, back: 0, first: 9, paint: ROSE, worn: 0.45,
  // the map has a sharp corner here; the photographs show it cut, with a balcony over the shop door
  ring: [[17.2, -22.4, 0], [31, -14.06, 0], [25.97, -5.79, 1], [11.96, -8.08, 1], [10.46, -11.33, 1]],
  frames: { S: { wall: 2 }, C: { wall: 3 }, W: { wall: 4 } },
  storeys: { 2: [[14.2, 'blind']], 3: [[3.58, 'blind', { tint: CREAM }]], 4: [[12.96, 'blind', { tint: CREAM }]], 1: [[9.68, 'blind', { tint: 0xc9b69c, worn: 0.7 }]] },
  plain: [['S', 0, null, -0.8, 5.2, 0, CREAM], ['C', 0, null, -0.8, 5.2, 0, CREAM], ['W', 0, null, -0.8, 5.2, 0, CREAM]], panes: [],
  boxes: [
    ...[['S', 1.3, 1], ['S', 5.4, 2.45], ['S', 10.9, 2.45], ['C', 1.79, 1.1], ['W', 2.6, 2.3], ['W', 7.6, 2.3], ['W', 11.4, 1]].flatMap(([f, u, a]) => [[f, u - a, u + a, 8.75, 8.95, 0, 0.22, STONE], [f, u - a - 0.12, u + a + 0.12, 8.95, 9.15, 0, 0.42, STONE]]),
    ['S', 2.8, 8.1, 5.3, 5.5, 0, 1.2, BALCONY], ['C', 0.2, 3.38, 5.3, 5.5, 0, 1.1, BALCONY], ...[2.8, 5.25, 7.78].map((u) => ['S', u, u + 0.32, 5.5, 6.55, 0.9, 1.2, BALCONY]), ...[0.2, 3.08].map((u) => ['C', u, u + 0.3, 5.5, 6.55, 0.8, 1.1, BALCONY]), ...[3.3, 7.2].map((u) => ['S', u, u + 0.3, 4.85, 5.3, 0, 0.9, BALCONY]), ...[0.35, 2.93].map((u) => ['C', u, u + 0.3, 4.75, 5.3, 0, 0.8, BALCONY]),
    // the iron roof over the pavement, new and grey at the corner, black and rusty further on
    ['C', 0.1, 3.5, 4.5, 4.58, 0, 1.2, 0xa9aaa6], ['S', 0.2, 2.5, 4.5, 4.58, 0, 1.6, 0xa9aaa6], ['S', 2.5, 8.3, 4.62, 4.7, 0, 2.3, 0x2b292a], ['S', 8.3, 18, 4.62, 4.7, 0, 2.1, 0x6e463c], ...[0.35, 3.15].map((u) => ['C', u, u + 0.06, 3.8, 4.5, 0, 0.7, 0x3a322c]),
    // the pillars between the openings
    ...[[0, 0.45], [2.1, 2.5]].map(([a, z]) => ['S', a, z, -0.8, 4.3, 0, 0.12, 0xe8d6a8]), ...[[0, 0.6], [2.98, 3.58]].map(([a, z]) => ['C', a, z, -0.8, 4.3, 0, 0.12, 0xe8d6a8]), ...[0, 2.02, 4.04, 6.06, 8.08, 10.1, 12.44].map((u) => ['W', u, u + 0.52, -0.8, 4.3, 0, 0.12, 0xe8d6a8]), ['W', 0, 12.96, 4.25, 4.45, 0, 0.2, 0xe8d6a8],
    // the low house beside it, with balusters on its roof
    ['S', 14.22, 17.9, -0.8, 5.2, -8, 0, 0xe6d08e], ['S', 14.22, 17.9, 5.2, 5.35, -0.1, 0.1, 0xe3b9a0], ['S', 14.22, 17.9, 6, 6.15, -0.1, 0.12, 0xe3b9a0], ...Array.from({ length: 9 }, (_, k) => ['S', 14.35 + k * 0.42, 14.52 + k * 0.42, 5.35, 6, -0.05, 0.08, 0xe9cdb8]),
  ],
  cloths: [['S', 2.6, 8, 3.7, 2.4, 0.65, 0x77777b], ['S', 8.1, 14, 3.75, 2.1, 0.9, 0xcfae84], ['S', 14.3, 17.8, 3.7, 1.8, 0.9, 0x7c2430]],
  rails: [['S', 2.9, 8, 5.5, 0.95, 1.08, 'ornate', 0x4a3a30], ['C', 0.3, 3.28, 5.5, 0.95, 0.98, 'ornate', 0x4a3a30]],
  sweeps: [{ path: [['W', 0], ['W'], ['C'], ['S', null]], col: STONE, profile: [[0, 9.5], [0.12, 9.58], [0.2, 9.8], [0.3, 9.95], [0, 10]] }, { path: [['W', 0], ['W'], ['C'], ['S', 2.5]], col: 0xd9bf98, profile: [[0, 4.72], [0.14, 4.78], [0.26, 5], [0, 5.08]] }, ...eaves([['W', 0], ['W'], ['C'], ['S', null]], 10.15, 0.95)],
  boards: [['S', 0.45, 2.15, 5.85, 8.72, 0.03, 'oneS'], ['S', 3.05, 7.75, 5.52, 8.72, 0.03, 'pairW'], ['S', 8.55, 13.25, 5.85, 8.72, 0.03, 'pairW'], ['C', 0.94, 2.64, 5.52, 8.72, 0.03, 'oneC'], ['W', 0.4, 4.8, 5.85, 8.72, 0.03, 'pairX'], ['W', 5.4, 9.8, 5.85, 8.72, 0.03, 'pairX'], ['W', 10.55, 12.25, 5.85, 8.72, 0.03, 'oneC'],
    ['C', 0.62, 2.96, 0, 4.2, 0.04, 'furniture', 0.25], ['S', 0.47, 2.08, 0, 4.2, 0.04, 'furniture', 0.25], ['S', 2.55, 7.95, 0, 4.45, 0.04, 'noodles', 0.25], ['S', 8.1, 13.7, 0, 4.45, 0.04, 'enlight', 0.25], ['S', 14.3, 17.8, 0, 4.5, 0.03, 'lowDoor', 0.1],
    ...[0, 1, 2, 3, 4, 5].map((k) => ['W', 0.54 + k * 2.02, (k === 5 ? 2.32 : 2) + k * 2.02, 0, 4.2, 0.04, 'bay', 0.1])],
  pictures: { oneS: [84, 140, one(rose)], oneC: [84, 140, one(cream)], pairW: [205, 131, pair(rose, true)], pairX: [190, 124, pair(cream, true)], furniture: [170, 306, furniture], bay: [110, 300, bay], noodles: [260, 208, noodles], enlight: [280, 222, enlight], lowDoor: [130, 166, lowDoor] },
  glows: [['C', 1.8, 1.4, 2.8, 2.2, 2, 1.7], ['S', 5.3, 1.6, 3, 2.6, 1.6, 1.1], ['S', 10.8, 1.6, 3, 2.4, 1.8, 1.2]],
};

/* The hotel: slabs as sharp as knives, dark glass before them, letters one above the other, and one whole side under ivy */
const SAND = 0xe8dfc0, NAVY = 0x343539, TINTED = 0x3a3134;
/** Creeper in strands that hang: dark between them, their tips bright. */
const ivy = (seed) => (g, w, h) => {
  ground(g, w, h, '#22331d'); const r = dice(seed);
  for (let k = 0; k < 190; k++) { const x = w * r(), y = h * (r() * 1.1 - 0.1), long = 20 + 60 * r(); for (let q = 0; q < long; q += 3.4) { const t = q / long; (g.fillStyle = `rgb(${36 + 34 * t + 14 * r()},${54 + 38 * t + 16 * r()},${28 + 14 * t})`), g.beginPath(), g.ellipse(x + 5 * r() - 2.5, y + q, 1.5 + 1.3 * r(), 2.2 + 1.6 * r(), r() * 2 - 1, 0, 7), g.fill(); } }
};
/** The same as a second wall before the first, each strip as deep and as long as it likes. */
const strips = (f, from, to, low, high, out, seed) => {
  const r = dice(seed), n = Math.round((to - from) / 1.25), a = (to - from) / n;
  return Array.from({ length: n }, (_, k) => [f, from + a * k, from + a * (k + 1), low + 0.6 * r(), high - 0.35 * r(), out - 0.05 * r()]);
};
const thick = (all) => all.map(([f, a, z, y0, y1, o]) => [f, a, z, y0, y1, 0, o - 0.03, 0x2b4324]);
const leafy = (all) => all.flatMap(([f, a, z, y0, y1, o], k) => { const n = Math.max(1, Math.round((y1 - y0) / 6.6)), b = (y1 - y0) / n; return Array.from({ length: n }, (_, q) => [f, a, z, y0 + b * q, y0 + b * (q + 1), o, (k + q) % 2 ? 'ivyA' : 'ivyB']); });
const tall = (word) => (g, w, h) => { ground(g, w, h, '#2b2b2e'); [...word].forEach((c, k) => { const q = h / word.length; (g.fillStyle = '#eceae4'), g.fillRect(3, k * q + 3, w - 6, q - 6), says(g, c, w / 2, (k + 0.54) * q, w * 0.8, 'slab', q * 0.78, '#2b2b2e'); }); };
const lobby = (written) => (g, w, h) => {
  ground(g, w, h, '#343539'); const Y = (y) => h * (1 - y / 5.1), n = Math.round(w / 95);
  for (let k = 0; k < n; k++) { const x = (w * (k + 0.14)) / n, b = (w * 0.74) / n; (g.fillStyle = '#eceae2'), g.fillRect(x, Y(5), b, Y(4.42) - Y(5)); if (written && !k) continue; (g.fillStyle = '#c9ccc8'), g.fillRect(x, Y(3.7), b, Y(0.7) - Y(3.7)); const f = g.createLinearGradient(0, Y(3.6), 0, Y(0.8)); f.addColorStop(0, '#6f7d7c'), f.addColorStop(1, '#25282a'), (g.fillStyle = f), g.fillRect(x + 4, Y(3.6), b - 8, Y(0.8) - Y(3.6)); }
  if (written) (g.fillStyle = '#e2c62e'), g.fillRect(w * 0.17, Y(2.3), w * 0.07, Y(1.2) - Y(2.3)), (g.fillStyle = '#35b7b4'), g.fillRect(w * 0.18, Y(2), w * 0.055, Y(1.2) - Y(2)), scrawl(g, w * 0.03, Y(2.9), w * 0.17, h * 0.07, '#e4e4e2', 41), scrawl(g, w * 0.03, Y(2.3), w * 0.12, h * 0.08, '#e4e4e2', 43), scrawl(g, w * 0.03, Y(1.6), w * 0.11, h * 0.07, '#cfd0ce', 47);
};
const stripes = (g, w, h) => { ground(g, w, h, '#5b5a57'); (g.fillStyle = '#c9c1ae'); for (let x = 0; x < w; x += 24) g.fillRect(x, 0, 12, h); };
const balcony = (k) => { const y = 5.6 + 3 * k, out = 1.45; return { path: [['S', 0.1], ['S'], ['C'], ['E', 0.4]], y, out }; };
const HOTELIVY = strips('E', 4.1, 10.5, 0.3, 20.3, 0.45, 61);
const hotel = {
  name: 'ermou-karaiskaki-pella', at: AT, seed: 25802, levels: 6, gf: 5.6, fh: 3, back: 0, first: 9, paint: SAND, worn: 0.15,
  ring: [[-5.8, -15.8, 1], [2.5, -28, 0], [10.3, -22.2, 1], [4.5, -13.4, 1], [0.7, -12.3, 1]],
  frames: { S: { wall: 4 }, C: { wall: 3 }, E: { wall: 2 }, W: { wall: 0 }, signW: { wall: 4, from: [7.1, 1.6], to: [7.1, 2.5] }, signE: { wall: 4, from: [7.16, 2.5], to: [7.16, 1.6] } },
  storeys: { 4: [[7.38, 'blind']], 3: [[3.96, 'blind']], 2: [[10.54, 'blind']], 0: [[14.76, 'blind']] },
  plain: [['S', 0, null, -0.8, 5.6, 0, NAVY], ['C', 0, null, -0.8, 5.6, 0, NAVY], ['E', 0, null, -0.8, 5.6, 0, NAVY]],
  panes: [...[0, 1, 2, 3, 4].flatMap((k) => { const y = 5.65 + 3 * k; return [['S', 0.5, 3, y, y + 2.2, 0.04, BIG, OFFICE, 1, 1 + k], ['S', 4, 6.7, y, y + 2.2, 0.04, BIG, OFFICE, 1, 1 + k], ['C', 0.7, 3.2, y, y + 2.2, 0.04, BIG, OFFICE, 1, 1 + k], ['W', 6, 6.7, y + 1, y + 1.9, 0.04, BIG, OFFICE, 1, 1 + k], ['E', 1.5, 3.7, y + 0.95, y + 2.25, 0.04, BIG, OFFICE, 2, 1 + k]]; })],
  boxes: [...[0, 1, 2, 3, 4].flatMap((k) => [['S', 3.2, 3.85, 6.9 + 3 * k, 7.45 + 3 * k, 0, 0.35, 0xdad8d2], ['C', 0.1, 0.6, 6.9 + 3 * k, 7.45 + 3 * k, 0, 0.35, 0xdad8d2], ['E', 1.35, 3.85, 6.4 + 3 * k, 6.56 + 3 * k, 0, 0.16, 0xf2eee2], ['E', 1.35, 3.85, 7.94 + 3 * k, 8.1 + 3 * k, 0, 0.16, 0xf2eee2]]), ...thick(HOTELIVY), ['signW', 0, 0.9, 7.5, 18.6, -0.05, 0, 0x2b2b2e]],
  sweeps: [...[0, 1, 2, 3, 4].flatMap((k) => { const { path, y, out } = balcony(k), o = k ? out : 1.75; return [{ path, col: 0xe9e3d0, profile: [[0, y - 0.42], [o, y - 0.2], [o, y], [0, y + 0.02]] }, { path, col: TINTED, profile: [[out - 0.06, y], [out, y], [out, y + 0.8], [out - 0.06, y + 0.8], [out - 0.06, y]] }]; }), { path: [['S', 0], ['S'], ['C'], ['E', null]], col: 0xe9e3d0, profile: [[0, 20.35], [0.9, 20.45], [0.9, 20.65], [0, 20.68]] }],
  cloths: [['S', 0.2, 7.1, 4.35, 1.4, 0.6, 0x5b5a57], ['C', 0.2, 3.7, 4.35, 1.4, 0.6, 0x5b5a57], ['E', 0.3, 3.9, 4.35, 1.3, 0.6, 0x5b5a57]],
  // agaves in the photographs; hedges, because a tree in `street` stops the piece from being built (c.seen is a Set in portrait.js and a Map in chunk.worker.js)
  hedges: [['S', 2.5, 3.5, 0.95, 1.5], ['S', 4.7, 5.7, 0.95, 1.5], ['S', 6.2, 7, 0.9, 1]],
  street: [['planter', 'S', 3, 0.95], ['planter', 'S', 5.2, 0.95], ['planter', 'S', 6.6, 0.9], ['cabinet', 'S', 4.6, 3.6], ['scooter', 'S', 1.2, 1.6], ['scooter', 'C', 1, 3.3], ['scooter', 'C', 2.2, 3.3]],
  rails: [['S', 0, 7.38, 20.68, 1, 0.7, 'bars', 0x3a3a3c], ['C', 0, 3.96, 20.68, 1, 0.7, 'bars', 0x3a3a3c]],
  boards: [['S', 0.15, 7.25, 0, 5.1, 0.03, 'lobby', 0.12], ['C', 0.1, 3.86, 0, 5.1, 0.03, 'lobbyC', 0.12], ['E', 0.1, 3.9, 0, 5.1, 0.03, 'lobbyC', 0.12], ...[['S', 0.2, 7.1], ['C', 0.2, 3.7], ['E', 0.3, 3.9]].map(([f, a, z]) => [f, a, z, 3.77, 4.33, 0, f === 'S' ? 'stripes' : 'stripesC', 0, 'cloth']), ...leafy(HOTELIVY),
    ...['signW', 'signE'].flatMap((f) => [[f, 0, 0.9, 17.7, 18.5, 0.05, 'hotel', 0.9], [f, 0.05, 0.85, 10, 17.4, 0.05, 'pella', 0.9], [f, 0.05, 0.85, 8.9, 9.7, 0.05, 'inn', 0.9], [f, 0.05, 0.85, 7.7, 8.5, 0.05, 'cafe', 0.9]])],
  pictures: { lobby: [380, 270, lobby(true)], lobbyC: [190, 250, lobby(false)], stripes: [340, 20, stripes], stripesC: [170, 20, stripes], ivyA: [100, 520, ivy(21)], ivyB: [100, 520, ivy(34)],
    hotel: plate(90, 80, '#eceae4', [['HOTEL', 0.54, 'slab', 30, '#2b2b2e']]), pella: [60, 460, tall('PELLA')], inn: plate(70, 70, '#eceae4', [['Inn', 0.52, 'slab', 36, '#2b2b2e']]), cafe: plate(70, 70, '#eceae4', [['cafe', 0.52, 'slab', 32, '#2b2b2e']]) },
  glows: [['S', 3.6, 1.5, 3, 2.4, 2, 1.4], ['C', 2, 1.5, 2.6, 2.4, 2, 1.4]],
};

/* The wall of an old shed, grey and written on from end to end, where the map has seven storeys */
const shed = {
  name: 'ermou-karaiskaki-shed', at: AT, seed: 25789, levels: 2, gf: 2.6, fh: 2.2, back: 0, first: 9, paint: 0x9ea1a2, worn: 0.5,
  ring: [[-5.8, -15.8, 1], [-17.1, -21.8, 0], [-12, -31.9, 0], [-4.5, -36.8, 0], [-3, -33.2, 2], [2.5, -28, 0]],
  frames: { S: { wall: 0 } },
  storeys: { 0: [[12.79, 'blind']] },
  plain: [['S', 0, null, -0.8, 2.6, 0, 0x9ea1a2]], panes: [],
  boxes: [['S', 0, 12.79, 4.72, 4.86, -0.3, 0.3, 0x7a4b3e], ['S', 0, 12.79, 4.2, 4.35, 0, 0.08, 0x8b8e90], ['S', 0, 0.35, -0.8, 4.7, 0, 0.12, 0xa9acad], ['S', 12.4, 12.79, -0.8, 4.7, 0, 0.12, 0xa9acad], ['S', 0.9, 3.6, 3, 3.2, 0, 0.45, 0x8a5243]],
  boards: [['S', 0.4, 8.5, 0, 3, 0.03, 'wall'], ['S', 8.8, 11.9, 0.1, 3.4, 0.03, 'slats']],
  pictures: { wall: [450, 167, (g, w, h) => { ground(g, w, h, '#9ea1a2'); (g.fillStyle = '#3d3f42'), g.fillRect(w * 0.08, 0, w * 0.27, h * 0.42), (g.fillStyle = '#848789'), g.fillRect(w * 0.56, h * 0.04, w * 0.36, h * 0.4); balloons(g, w * 0.56, h * 0.42, w * 0.38, h * 0.4, '#c22f3c', '#f0e6e4', '#8c2430', 23); [['#c4668a', 0.03, 0.5], ['#2b2c30', 0.2, 0.46], ['#4c9b78', 0.3, 0.34], ['#c43c44', 0.08, 0.76], ['#2b2c30', 0.36, 0.7]].forEach(([c, x, y], k) => scrawl(g, w * x, h * y, w * 0.18, h * 0.16, c, 7 + 9 * k)); }],
    slats: [180, 190, (g, w, h) => { ground(g, w, h, '#b4b5b4'); for (let y = 0; y < h; y += 8) (g.fillStyle = y > h * 0.55 && y < h * 0.95 ? '#a2343c' : '#6d6f70'), g.fillRect(0, y, w, 4); }] },
};

/* «TOMMY'S», cream with white mouldings, and the narrow mustard strip of the same house with «CHATAI» */
const BUTTER = 0xdfcda4, MUSTARD = 0xcf9433, MOULD = 0xeee9dd;
const winBrown = (g, w, h) => { ground(g, w, h, '#eee9dd'); (g.fillStyle = '#2b211d'), g.fillRect(w * 0.14, h * 0.05, w * 0.72, h * 0.95), (g.fillStyle = '#4b2f27'); for (const x of [0.04, 0.78]) g.fillRect(w * x, h * 0.04, w * 0.18, h * 0.96); (g.fillStyle = '#6b7a80'), g.fillRect(w * 0.3, h * 0.12, w * 0.18, h * 0.8), g.fillRect(w * 0.52, h * 0.12, w * 0.18, h * 0.8), (g.fillStyle = '#3a2620'), g.fillRect(w * 0.27, h * 0.32, w * 0.46, 4); };
const shutBrown = (g, w, h) => { ground(g, w, h, '#eee9dd'); leaves(g, w * 0.12, h * 0.05, w * 0.76, h * 0.93, '#6e4433', '#2b1d18'); };
const shopDoor = (word) => (g, w, h) => {
  ground(g, w, h, '#5a4030'); (g.fillStyle = '#6b4d3a'), g.fillRect(w * 0.04, h * 0.02, w * 0.92, h * 0.19); const f = g.createLinearGradient(0, h * 0.24, 0, h); f.addColorStop(0, '#33302e'), f.addColorStop(1, '#574434'), (g.fillStyle = f), g.fillRect(w * 0.18, h * 0.23, w * 0.64, h * 0.77);
  (g.fillStyle = '#7a563c'); for (const x of [0.02, 0.8]) g.fillRect(w * x, h * 0.23, w * 0.18, h * 0.77); (g.fillStyle = '#ece6da'); for (const x of [0.05, 0.83]) g.fillRect(w * x, h * 0.44, w * 0.12, h * 0.2); (g.fillStyle = '#ffdca0'), g.beginPath(), g.arc(w * 0.4, h * 0.36, 6, 0, 7), g.arc(w * 0.62, h * 0.34, 6, 0, 7), g.fill();
  if (word) (g.fillStyle = '#f1ede6'), g.fillRect(0, 0, w, h * 0.22), says(g, "TOMMY'S", w * 0.5, h * 0.09, w * 0.86, 'fat', h * 0.12, '#cc2630'), says(g, 'GREEK SOUVLAKI', w * 0.5, h * 0.178, w * 0.8, 'plain', h * 0.036, '#3a3a3a'); else (g.fillStyle = '#17181a'), g.fillRect(w * 0.22, h * 0.72, w * 0.56, h * 0.28), says(g, 'GREEK', w * 0.5, h * 0.81, w * 0.4, 'plain', h * 0.045, '#f1ede6'), says(g, 'SOUVLAKI', w * 0.5, h * 0.88, w * 0.46, 'plain', h * 0.045, '#f1ede6');
};
const chatai = (g, w, h) => { ground(g, w, h, '#c8272f'); (g.strokeStyle = '#f3e3dc'), (g.lineWidth = 3), g.strokeRect(4, 4, w - 8, h - 8); says(g, 'CHATAI', w * 0.34, h * 0.54, w * 0.5, 'slab', h * 0.56, '#f7efe6'); const r = dice(5); (g.strokeStyle = '#f7efe6'), (g.lineWidth = 2.4); for (let k = 0; k < 4; k++) for (let q = 0; q < 5; q++) { const x = w * (0.64 + k * 0.08), y = h * (0.28 + q * 0.12), t = 7 * r(); g.beginPath(), q % 2 ? (g.moveTo(x + t, y - 5), g.lineTo(x + t, y + 9)) : (g.moveTo(x, y), g.lineTo(x + 13, y - 1)), g.stroke(); } };
const dishes = (g, w, h) => { ground(g, w, h, '#efe5d2'); const r = dice(15); for (let k = 0; k < 12; k++) (g.fillStyle = ['#d9a08a', '#b5573f', '#e8c98a', '#8d6a55', '#d9c7b0'][k % 5]), g.beginPath(), g.ellipse(w * (0.12 + 0.76 * r()), h * (0.2 + 0.66 * r()), 14 + 12 * r(), 7 + 6 * r(), 0, 0, 7), g.fill(); (g.strokeStyle = '#a5552f'), (g.lineWidth = 4), g.strokeRect(2, 2, w - 4, h - 4); };
const chataiDoor = (g, w, h) => { ground(g, w, h, '#cf9433'); (g.fillStyle = '#2a2a2c'), g.fillRect(w * 0.08, 0, w * 0.84, h), (g.fillStyle = '#51657a'), g.fillRect(w * 0.14, h * 0.05, w * 0.3, h * 0.9), (g.fillStyle = '#b98a4c'), g.fillRect(w * 0.52, h * 0.5, w * 0.36, h * 0.46), (g.fillStyle = '#ffe3b0'); for (const y of [0.55, 0.68, 0.81]) g.fillRect(w * 0.55, h * y, w * 0.3, 5); };
const tommys = {
  name: 'ermou-karaiskaki-tommys', at: AT, seed: 11771, levels: 2, gf: 5.2, fh: 4.7, back: 0, first: 9, paint: BUTTER,
  ring: [[7.8, 12.6, 2], [5.7, 11.7, 2], [3, 16.7, 0], [-7.3, 10.5, 1], [-2.7, 4.3, 1], [9.9, 6.4, 0]],
  frames: { N: { wall: 4 }, W: { wall: 3 }, disc: { wall: 4, from: [12.9, 0.35], to: [12.9, 1.35] } },
  storeys: { 4: [[3.2, 'blind', { tint: MUSTARD }], [12.77, 'blind']], 3: [[7.72, 'blind']], 5: [[6.55, 'blind', { tint: 0xc2b8a4 }]] },
  plain: [['N', 0, 3.2, -0.8, 5.2, 0, MUSTARD], ['N', 3.2, null, -0.8, 5.2, 0, BUTTER], ['W', 0, null, -0.8, 5.2, 0, BUTTER]], panes: [],
  boxes: [
    ['N', 0, 3.2, 5.2, 5.38, 0, 0.12, 0xb8c0bd], ['N', 3.2, 12.77, 5.1, 5.35, 0, 0.14, MOULD], ['W', 0, 7.72, 5.1, 5.35, 0, 0.14, MOULD], ...[[3.2, 3.85], [12.1, 12.77]].map(([a, z]) => ['N', a, z, 5.35, 9.1, 0, 0.12, MOULD]), ...[[0, 0.65], [7.1, 7.72]].map(([a, z]) => ['W', a, z, 5.35, 9.1, 0, 0.12, MOULD]), ['N', 0, 12.77, 9.05, 9.25, 0, 0.2, MOULD], ['W', 0, 7.72, 9.05, 9.25, 0, 0.2, MOULD],
    ['N', 1, 2.85, 8.45, 8.65, 0, 0.25, MOULD], ...[5.8, 8.15, 10.6].map((u) => ['N', u - 1, u + 1, 8.5, 8.7, 0, 0.22, MOULD]), ...[2.4, 5.2].map((u) => ['W', u - 0.95, u + 0.95, 8.5, 8.7, 0, 0.22, MOULD]),
    ['N', 6.6, 9.9, 5.38, 5.55, 0, 1.1, 0xb9b0a0], ...[6.9, 9.3].map((u) => ['N', u, u + 0.3, 4.95, 5.4, 0, 0.8, 0xcfc6b4]), ['N', 3.3, 12.77, -0.8, 0.8, 0, 0.06, 0x8f8b85], ['W', 0, 7.72, -0.8, 0.8, 0, 0.06, 0x8f8b85], ['N', 3.3, 3.42, 0, 9.2, 0, 0.12, 0x4b4744], ['N', 0.7, 3, 3.15, 3.75, 0, 0.2, 0xc8272f],
  ],
  rails: [['N', 6.65, 9.85, 5.55, 0.95, 1.07, 'ornate', 0x2f2926]],
  cloths: [['N', 3.5, 12.9, 4.6, 1.35, 0.35, 0x8d9294], ['W', 0, 5, 4.5, 2.4, 0.5, 0xd8c99c]],
  sweeps: [{ path: [['N', 0], ['N'], ['W', null]], col: MOULD, profile: [[0, 9.45], [0.15, 9.52], [0.45, 9.72], [0.55, 9.9], [0, 9.92]] }, { path: [['N', 0], ['N'], ['W', null]], col: 0x8a4c40, profile: [[0, 9.9], [0.68, 9.92], [0.7, 10.1], [-2.4, 10.75]] }],
  boards: [['N', 1.15, 2.7, 5.6, 8.45, 0.03, 'shut'], ...[5.8, 10.6].map((u) => ['N', u - 0.95, u + 0.95, 5.9, 8.5, 0.03, 'brown']), ['N', 7.2, 9.1, 5.56, 8.5, 0.03, 'brown'], ...[2.4, 5.2].map((u) => ['W', u - 0.85, u + 0.85, 5.9, 8.5, 0.03, 'shut']),
    ['N', 4.5, 6.6, 0, 3.95, 0.08, 'door', 0.2], ['N', 7.1, 9.2, 0, 3.95, 0.08, 'tommy', 0.35], ['N', 9.7, 11.8, 0, 3.95, 0.08, 'door', 0.2], ['W', 0.7, 2.6, 0, 3.8, 0.08, 'door', 0.2], ['W', 3.2, 5.1, 0, 3.8, 0.08, 'door', 0.2],
    ['N', 0.72, 2.98, 3.17, 3.73, 0.22, 'chatai', 0.5], ['N', 0.9, 2.8, 3.85, 5.1, 0.06, 'dishes', 0.1], ['N', 0.9, 2.8, 0, 3.1, 0.04, 'chataiDoor', 0.3], ['disc', 0, 1, 3, 3.95, 0.03, 'disc', 0.4]],
  pictures: { shut: [84, 150, shutBrown], brown: [100, 140, winBrown], door: [120, 224, shopDoor(false)], tommy: [160, 300, shopDoor(true)], chatai: [250, 62, chatai], dishes: [150, 98, dishes], chataiDoor: [130, 212, chataiDoor], disc: [96, 92, (g, w, h) => { ground(g, w, h, '#4a3a30'); (g.fillStyle = '#f1ede6'), g.beginPath(), g.arc(w / 2, h / 2, h * 0.48, 0, 7), g.fill(), says(g, "TOMMY'S", w / 2, h * 0.52, w * 0.78, 'fat', 20, '#cc2630'); }] },
  glows: [['N', 8.2, 1.4, 3.2, 2.6, 2, 1.3], ['N', 1.9, 1.3, 2, 2.4, 1.6, 1.3], ['W', 2.6, 1.4, 2.6, 2.4, 1.8, 1.1]],
};

/* The red food shop, small panes above a line of white letters */
const RED = 0x9c3734, red = '#9c3734';
const sash = (n) => (g, w, h) => { ground(g, w, h, '#6b2725'); (g.fillStyle = '#93a2a0'), g.fillRect(4, 4, w - 8, h - 8), (g.fillStyle = '#e2d9c4'); for (let k = 0; k <= n; k++) g.fillRect(3 + ((w - 10) * k) / n, 3, 4, h - 6); for (const y of [0.03, 0.35, 0.66, 0.94]) g.fillRect(3, h * y, w - 6, 3.5); };
const pantry = (g, w, h) => { const r = dice(39); ground(g, w, h, '#4a1f1d'); const f = g.createLinearGradient(0, h * 0.2, 0, h); f.addColorStop(0, '#47504c'), f.addColorStop(1, '#1d1a19'), (g.fillStyle = f), g.fillRect(5, 5, w - 10, h - 10), (g.fillStyle = '#d5dbd0'), g.fillRect(5, h * 0.05, w - 10, h * 0.1), (g.fillStyle = '#7f9a86'), g.fillRect(5, h * 0.15, w - 10, h * 0.05); for (let x = 10; x < w - 14; x += 11) (g.fillStyle = ['#8a6236', '#74382e', '#5d653f', '#a3946e'][Math.floor(4 * r())]), g.fillRect(x, h * (0.76 + 0.06 * r()), 8, h * 0.12); (g.fillStyle = '#4a1f1d'); for (const x of [0.33, 0.66]) g.fillRect(w * x, h * 0.2, 4, h * 0.8); };
const redDoor = (g, w, h) => { ground(g, w, h, '#4a1f1d'); (g.fillStyle = '#2a2523'), g.fillRect(w * 0.1, h * 0.04, w * 0.8, h * 0.96), (g.fillStyle = '#c9a062'), g.fillRect(w * 0.2, h * 0.4, w * 0.24, h * 0.5), (g.fillStyle = '#7f8d4c'), g.fillRect(w * 0.55, h * 0.5, w * 0.24, h * 0.4), (g.fillStyle = '#ffe0a6'), g.beginPath(), g.arc(w * 0.5, h * 0.2, 7, 0, 7), g.fill(); };
const agora = {
  name: 'ermou-karaiskaki-agora', at: AT, seed: 11770, levels: 2, gf: 3.4, fh: 3.2, back: 0, first: 9, paint: RED,
  ring: [[21.7, 8.8, 0], [19, 16.4, 0], [15, 14.7, 2], [7.8, 12.6, 0], [9.9, 6.4, 1]],
  frames: { N: { wall: 4 } },
  storeys: { 4: [[12.04, 'blind']] },
  plain: [['N', 0, null, -0.8, 3.4, 0, RED]], panes: [],
  boxes: [['N', 0, 12.04, 6.5, 6.66, -0.2, 0.75, 0xd9d8d3], ['N', 0, 12.04, 6.36, 6.5, 0, 0.55, 0x3b2b28], ['N', 0, 12.04, -0.8, 0.3, 0, 0.05, 0x7a2a28], ...[1.1, 3.2, 5.4, 7.7, 11.7].map((u) => ['N', u, u + 0.08, 5.8, 6.4, 0, 0.5, 0x2c2522])],
  boards: [...[2.2, 4.4, 6.7].map((u) => ['N', u - 0.7, u + 0.7, 4.3, 5.6, 0.04, 'sash2', 0.12]), ['N', 8.3, 11.7, 4.3, 5.6, 0.04, 'sash6', 0.12], ['N', 1.3, 9.5, 3.42, 3.95, 0.03, 'line', 0.2], ['N', 0.05, 1.35, 3.45, 5.2, 0.04, 'sign', 0.3], ['N', 9.6, 11.7, 3.3, 3.62, 0.03, 'dine', 0.15],
    ['N', 1.6, 2.9, 0, 2.75, 0.04, 'door', 0.3], ['N', 3.8, 5, 0, 2.75, 0.04, 'door', 0.3], ['N', 6.1, 7.4, 0, 2.75, 0.04, 'door', 0.3], ['N', 8.3, 11.8, 0.4, 3, 0.04, 'pantry', 0.4]],
  pictures: { sash2: [100, 92, sash(2)], sash6: [240, 92, sash(6)], line: plate(620, 40, red, [['HERBS  •  SPICES  •  SWEETS  •  FOOD DELICACIES', 0.54, 'slab', 25, '#efe2cf']]), dine: plate(170, 26, red, [['•  THE RESTAURANT  •', 0.54, 'slab', 15, '#efe2cf']]),
    sign: [120, 162, (g, w, h) => { ground(g, w, h, red); (g.fillStyle = '#e9d8bf'), g.fillRect(w * 0.14, h * 0.05, w * 0.72, h * 0.54), (g.fillStyle = '#b06a4c'), g.beginPath(), g.ellipse(w * 0.5, h * 0.33, w * 0.2, h * 0.17, 0, 0, 7), g.fill(), says(g, 'AGORA', w * 0.5, h * 0.8, w * 0.9, 'slab', 32, '#efe2cf'); }], door: [100, 200, redDoor], pantry: [230, 171, pantry] },
  glows: [['N', 10, 1.4, 3.2, 2.6, 1.9, 1.1], ['N', 4.4, 1.3, 2.6, 2.4, 1.7, 1]],
};

/* The house that is falling down: half of it under creeper, the plaster gone from the rest, and life in its shops all the same */
const DUST = 0xb09a80, dust = '#b09a80';
const oldWindow = (g, w, h) => { ground(g, w, h, dust); (g.fillStyle = '#c9b699'), g.fillRect(0, 0, w, h * 0.06), g.fillRect(w * 0.08, h * 0.1, w * 0.84, h * 0.9), leaves(g, w * 0.2, h * 0.14, w * 0.6, h * 0.82, '#6d5140', '#2a1f19'); };
const peeling = (g, w, h) => { ground(g, w, h, dust); const r = dice(51); for (let k = 0; k < 46; k++) (g.fillStyle = ['#cdbda3', '#927b63', '#d9cdb8', '#a58a6c', '#7c6753'][k % 5]), g.beginPath(), g.ellipse(w * (0.35 + 0.65 * r()), h * r(), 5 + 20 * r(), 4 + 13 * r(), r() * 3, 0, 7), g.fill(); };
const painters = (g, w, h) => { ground(g, w, h, '#a77f74'); const r = dice(73); (g.fillStyle = '#1f1a1a'), g.fillRect(w * 0.06, h * 0.12, w * 0.34, h * 0.88), g.fillRect(w * 0.62, h * 0.12, w * 0.3, h * 0.88); for (let k = 0; k < 9; k++) { const x = w * (0.03 + 0.84 * r()), y = h * (0.35 + 0.45 * r()); (g.fillStyle = ['#c8483c', '#e0b13c', '#3f7f9c', '#7a4a8c', '#4e8f5c'][k % 5]), g.fillRect(x, y, w * 0.1, h * 0.16), (g.fillStyle = '#f0e6d4'), g.beginPath(), g.ellipse(x + w * 0.05, y + h * 0.08, w * 0.025, h * 0.05, 0, 0, 7), g.fill(); } (g.strokeStyle = '#ff4a6a'), (g.lineWidth = 4), g.beginPath(), g.arc(w * 0.76, h * 0.4, h * 0.09, 0, 7), g.stroke(); };
const cave = (n) => (g, w, h) => { ground(g, w, h, '#a78a5c'); const r = dice(63); for (let k = 0; k < 26; k++) (g.fillStyle = ['#8d7450', '#b79c70', '#77654c'][k % 3]), g.beginPath(), g.ellipse(w * r(), h * r(), 4 + 12 * r(), 3 + 9 * r(), 0, 0, 7), g.fill(); for (let k = 0; k < n; k++) { const x = (w * (k + 0.2)) / n, b = (w * 0.56) / n; (g.fillStyle = '#1d1a19'), g.fillRect(x, h * 0.2, b, h * 0.8); if (k % 2) (g.fillStyle = '#56504b'), g.fillRect(x + 3, h * 0.34, b - 6, h * 0.66), scrawl(g, x + 6, h * 0.52, b - 12, h * 0.14, '#cfc9c2', 81 + k); else (g.fillStyle = '#34567d'), g.fillRect(x, h * 0.2, b * 0.18, h * 0.8), g.fillRect(x + b * 0.82, h * 0.2, b * 0.18, h * 0.8); } };
const GREEN = [...strips('N', -0.4, 7.3, 2.7, 10.9, 0.85, 71), ...strips('C', -0.35, 3.2, 2.7, 10.9, 0.85, 73), ...strips('E', 5.4, 11.4, 2.9, 10.9, 0.8, 79)];
const creeper = {
  name: 'ermou-karaiskaki-creeper', at: AT, seed: 6817, levels: 2, gf: 4.7, fh: 4.7, back: 0, first: 9, paint: DUST, worn: 0.95,
  ring: [[-22.3, 11.3, 2], [-21.9, 10.6, 2], [-29.6, 6, 0], [-28.9, 0.2, 1], [-11.4, 2.8, 1], [-10.7, 5.5, 1], [-16.5, 15, 0]],
  frames: { N: { wall: 3 }, C: { wall: 4 }, E: { wall: 5 } },
  storeys: { 3: [[17.69, 'blind']], 4: [[2.79, 'blind']], 5: [[11.13, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.7, 0, DUST], ['C', 0, null, -0.8, 4.7, 0, DUST], ['E', 0, null, -0.8, 4.7, 0, DUST]], panes: [],
  boxes: [['N', 8.2, 11.4, 5.15, 5.32, 0, 1, 0x8f7c66], ...[8.4, 10.9].map((u) => ['N', u, u + 0.25, 4.7, 5.15, 0, 0.7, 0x8f7c66]), ['N', 7.4, 17.69, 4.55, 4.75, 0, 0.16, 0x9c876d], ['N', 12, 17.5, 3.75, 3.84, 0, 1.5, 0x77736c],
    // the creeper stands out like a second wall and hangs over the shops
    ...thick(GREEN)],
  rails: [['N', 8.25, 11.35, 5.32, 0.95, 0.97, 'ornate', 0x3a332e]],
  sweeps: eaves([['E', 0], ['E'], ['C'], ['N', null]], 9.4, 0.5),
  boards: [...leafy(GREEN), ['E', 1.6, 2.9, 6, 8.6, 0.03, 'window'], ['N', 9.1, 10.5, 5.35, 8.6, 0.03, 'window'], ['N', 12, 13.3, 6, 8.6, 0.03, 'window'], ['N', 14.7, 16, 6, 8.6, 0.03, 'window'], ['N', 16.1, 17.6, 4.8, 9.1, 0.025, 'peeling'],
    ['N', 0.3, 7.6, 0, 3.6, 0.04, 'cave', 0.2], ['N', 8.2, 12.6, 0, 3.6, 0.04, 'painters', 0.2], ['N', 13.2, 17.3, 0, 3.6, 0.04, 'painters', 0.2], ['C', 0.1, 2.7, 0, 3.6, 0.04, 'caveC', 0.2], ['E', 3.6, 10.8, 0, 3.6, 0.04, 'cave', 0.2]],
  pictures: { ivyA: [100, 520, ivy(21)], ivyB: [100, 520, ivy(34)], window: [84, 180, oldWindow], peeling: [96, 270, peeling], cave: [340, 168, cave(5)], caveC: [120, 168, cave(2)], painters: [200, 164, painters] },
  glows: [['N', 4, 1.4, 3, 2.2, 1.5, 0.8], ['N', 10.4, 1.3, 2.6, 2.2, 1.3, 1.1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '14_26': { 21586: house, 25802: hotel, 25789: shed, 11771: tommys, 11770: agora, 6817: creeper } };
