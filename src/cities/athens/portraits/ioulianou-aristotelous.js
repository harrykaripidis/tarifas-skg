// Ιουλιανού with Αριστοτέλους. Measured on Mapillary 262605556425754, 241727388560795, 1933878430304038, 1987876114932951 and 696991012187839 (June 2023), and on 107095708647664, 1051671625429352,
// 2756020248040689, 3088240084826449, 675873313678811 and 1191888448317036 (April 2022) for what leaves and cars hid later.
// The cameras stand up to three metres off their true place: lengths are therefore stretched to the walls of the map. West of the money transfer shop no photo shows the ground floor.
import { BIG, DOOR, OFFICE, WINDOW, ground, says } from './draw.js';

const AT = [-541, -1799];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** All pictures of a corner share one sheet of 1.2 million pixels: they are painted at full size and kept smaller, those with words on them less so. */
const KEEP = { abSign: 0.8, abMark: 0.8, pharmacy: 0.8, tools: 0.8, road: 0.8, blue: 0.65, orange: 0.65, computers: 0.65 };
const kept = (set) => Object.fromEntries(Object.entries(set).map(([name, [w, h, draw]]) => { const k = KEEP[name] ?? 0.58; return [name, [Math.round(w * k), Math.round(h * k), (g) => { g.save(), g.scale(k, k), draw(g, w, h), g.restore(); }]]; }));
const slats = (g, x, y, w, h, col, dark, step = 6) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let k = y + 2; k < y + h; k += step) g.fillRect(x, k, w, 2); };
/** Fat graffiti that nobody can read: one coil from end to end. Separate strokes or loops at random turn into letters, runes and numbers that mean something. */
const tag = (g, x, y, w, h, line, fill, seed, n = 4) => {
  const r = dice(seed), t = Math.min(h * 0.2, (w / n) * 0.3), turns = n + 1, rx = w / (turns + 1), tall = Array.from({ length: turns + 2 }, () => 0.28 + 0.12 * r());
  g.beginPath();
  for (let k = 0; k <= turns * 24; k++) { const s = k / 24, i = Math.floor(s), f = s - i, a = 2 * Math.PI * s, high = tall[i] * (1 - f) + tall[i + 1] * f; g.lineTo(x + rx * 0.75 + ((w - rx * 1.5) * s) / turns - rx * 0.7 * Math.cos(a), y + h * (0.5 - high * Math.sin(a))); }
  (g.lineJoin = 'round'), (g.lineCap = 'round'), (g.strokeStyle = line), (g.lineWidth = fill ? t : t * 0.3), g.stroke(); if (fill) (g.strokeStyle = fill), (g.lineWidth = t * 0.62), g.stroke();
};
const scrawl = (g, x, y, w, h, col, seed) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = 2.5), g.beginPath(), g.moveTo(x, y + h / 2); for (let k = 1; k <= 9; k++) g.quadraticCurveTo(x + (w * (k - 0.5)) / 9, y + h * (r() * 1.6 - 0.3), x + (w * k) / 9, y + h * r()); g.stroke(); };
const bars = (g, x, y, w, h, col, n) => { g.fillStyle = col; for (let k = 0; k <= n; k++) g.fillRect(x + (w * k) / n - 1, y, 2.5, h); g.fillRect(x, y + h * 0.15, w, 2), g.fillRect(x, y + h * 0.85, w, 2); };

const abMark = (g, x, y, s) => { (g.fillStyle = '#f2f5f8'), g.fillRect(x, y, s, s), (g.fillStyle = '#1b56b0'), g.fillRect(x + s * 0.08, y + s * 0.08, s * 0.84, s * 0.84), says(g, 'Α', x + s * 0.5, y + s * 0.3, s * 0.5, 'plain', s * 0.42, '#ffffff', 800), says(g, 'Β', x + s * 0.5, y + s * 0.7, s * 0.5, 'plain', s * 0.42, '#ffffff', 800); };
const abSign = (g, w, h) => { ground(g, w, h, '#1a57b4'), abMark(g, h * 0.12, h * 0.12, h * 0.76), says(g, 'shop&go', h + (w - h) * 0.48, h * 0.52, (w - h) * 0.86, 'plain', h * 0.44, '#f4f7fb'); };
const abFlag = (g, w, h) => { ground(g, w, h, '#1f5fae'), abMark(g, w * 0.18, h * 0.04, w * 0.64), says(g, 'shop&go', w / 2, h * 0.36, w * 0.9, 'plain', w * 0.2, '#ffffff'), (g.fillStyle = '#5fa3dd'); for (let k = 0; k < 4; k++) g.fillRect(w * 0.2, h * (0.5 + 0.1 * k), w * 0.6, h * 0.03); };
/** A bay of the supermarket: pale film behind the glass, a dark lintel, blind panes above. fruit: 0 none, 1 cake, 2 oranges. */
const bay = (n, fruit, posters) => (g, w, h) => {
  ground(g, w, h, '#33373a'); const Y = (y) => h * (1 - y / 4.4), b = w / n;
  for (let k = 0; k < n; k++) for (const [lo, hi, a, z] of [[0.15, 2.5, '#7d8c83', '#59675f'], [2.95, 4.3, '#76897f', '#56685f']]) { const f = g.createLinearGradient(0, Y(hi), 0, Y(lo)); f.addColorStop(0, a), f.addColorStop(1, z), (g.fillStyle = f), g.fillRect(k * b + 3, Y(hi), b - 6, Y(lo) - Y(hi)); }
  const m = h / 4.4; (g.strokeStyle = '#e8eeea'), (g.lineWidth = 2);
  for (let k = 0; k < n; k++) g.strokeRect((k + 0.5) * b - m * 0.2, Y(0.65), m * 0.4, m * 0.4), g.beginPath(), g.arc((k + 0.5) * b, Y(0.45), m * 0.11, 0, 7), g.stroke();
  if (posters) (g.fillStyle = '#f0ece6'), g.fillRect(b * 0.2, Y(2.15), m * 0.7, m * 0.95), (g.fillStyle = '#c92f35'), g.fillRect(b * 0.2, Y(2.15), m * 0.7, m * 0.2), g.fillRect(b * 0.2 + m * 0.1, Y(1.7), m * 0.22, m * 0.15), (g.fillStyle = '#4a2a86'), g.fillRect(b * 1.12, Y(2.2), m * 0.95, m * 0.95), abMark(g, b * 1.12 + m * 0.24, Y(2.12), m * 0.46), says(g, 'shop&go', b * 1.12 + m * 0.47, Y(1.42), m * 0.8, 'plain', m * 0.17, '#fff');
  if (fruit) {
    const x = w - m * 0.05, y = Y(1.3), r = m * 0.85; g.save(), g.beginPath(), g.arc(x, y, r, Math.PI / 2, -Math.PI / 2), g.clip(), ground(g, w, h, fruit === 1 ? '#ecdca6' : '#f3a02b'); const d = dice(9 + fruit);
    for (let k = 0; k < 16; k++) (g.fillStyle = fruit === 1 ? ['#b3202c', '#3a2346', '#6f9a34', '#e8b63a'][k % 4] : ['#ffb545', '#e8841a'][k % 2]), g.beginPath(), g.arc(x - r * d(), y + r * (d() * 1.8 - 0.9), r * (fruit === 1 ? 0.13 : 0.3), 0, 7), g.fill(); g.restore();
  }
};
const lattice = (g, w, h) => { ground(g, w, h, '#33373a'), slats(g, 4, h * 0.02, w - 8, h * 0.31, '#4a4c4d', '#2e3031', 5), slats(g, 4, h * 0.43, w - 8, h * 0.54, '#77797a', '#4c4f51', 6); };
const abDoor = (g, w, h) => {
  bay(4, 0, false)(g, w, h); const Y = (y) => h * (1 - y / 4.4), m = h / 4.4; ground2(g, w * 0.02, Y(4.3), w * 0.96, m * 1.4, '#6f8a80');
  (g.fillStyle = '#39a3cf'), g.fillRect(w * 0.27, Y(2.4), w * 0.05, m * 2.2), (g.fillStyle = '#16191b'), g.fillRect(w * 0.52, Y(2.45), w * 0.3, m * 2.4); const r = dice(5);
  for (let k = 0; k < 50; k++) (g.fillStyle = ['#c23a30', '#e0b43a', '#dfe4e2', '#4d8a4a', '#2f6fb0'][k % 5]), g.fillRect(w * (0.54 + 0.25 * r()), Y(0.3 + 0.35 * (k % 5) + 0.1), 6, 8);
  (g.fillStyle = '#2f80c8'), g.fillRect(w * 0.84, Y(2.4), w * 0.14, m * 2.2);
};
const ground2 = (g, x, y, w, h, col) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const computers = (g, w, h) => {
  ground(g, w, h, '#4a4138'); const m = h / 4.6; ground2(g, w * 0.08, 0, w * 0.9, m * 0.95, '#2a2622');
  ground2(g, w * 0.08, m * 0.95, w * 0.92, m * 0.62, '#27507f'), says(g, 'BEST COMPUTER SHOP', w * 0.54, m * 1.27, w * 0.86, 'plain', m * 0.42, '#e9eef3', 800);
  ground2(g, w * 0.06, m * 1.66, w * 0.94, m * 0.36, '#2c659b'), says(g, 'Computers - Περιφερειακά - Service', w * 0.53, m * 1.85, w * 0.88, 'plain', m * 0.24, '#e9eef3');
  slats(g, w * 0.1, m * 2.1, w * 0.86, m * 2.4, '#3b3230', '#241e1d', 6), tag(g, w * 0.16, m * 2.5, w * 0.72, m * 1.6, '#b9b4ae', '#2b2525', 31, 4);
  ground2(g, 0, m * 2, w * 0.07, m * 2.3, '#3487bd'), g.save(), g.translate(w * 0.035, m * 3.1), g.rotate(-Math.PI / 2), says(g, 'COMPUTER', 0, 0, m * 2, 'plain', w * 0.045, '#fff'), g.restore();
};
const grill = (g, w, h) => {
  ground(g, w, h, '#17171a'); const m = h / 4.6, r = dice(8); (g.strokeStyle = '#8f959a'), (g.lineWidth = 2), g.beginPath(), g.moveTo(w * 0.08, m * 1.1), g.lineTo(w * 0.42, m * 1.1), g.bezierCurveTo(w * 0.42, m * 2, w * 0.5, m * 1.8, w * 0.5, m * 1), g.bezierCurveTo(w * 0.55, m * 2, w * 0.64, m * 1.7, w * 0.62, m * 1), g.lineTo(w * 0.92, m * 1), g.stroke();
  for (let k = 0; k < 6; k++) { const x = w * (0.05 + 0.15 * k); ground2(g, x, m * 1.95, w * 0.14, m * 0.45, '#e4ddd0'); for (let j = 0; j < 7; j++) (g.fillStyle = ['#b5532a', '#c9372c', '#6d9a3a', '#e2ae4c'][j % 4]), g.beginPath(), g.arc(x + w * 0.14 * (0.2 + 0.6 * r()), m * (2.08 + 0.2 * r()), m * 0.08, 0, 7), g.fill(); }
  ground2(g, w * 0.1, m * 2.6, w * 0.52, m * 1.1, '#2c3334'), ground2(g, w * 0.66, m * 2.55, w * 0.22, m * 2, '#4a2320'), ground2(g, w * 0.7, m * 2.7, w * 0.14, m * 1.8, '#1d1b1c'), ground2(g, w * 0.1, m * 3.7, w * 0.52, m * 0.6, '#d9b13a');
  for (const x of [0, 0.94]) for (let k = 0; k < 6; k++) ground2(g, w * x, m * (2.5 + 0.34 * k), w * 0.06, m * 0.3, ['#dcb52f', '#c2412c', '#e8e0cc'][k % 3]);
};
const wood = (g, w, h) => { ground(g, w, h, '#8a5630'); const n = 3; for (let k = 0; k < n; k++) for (const [y, a] of [[0.03, 0.2], [0.25, 0.2], [0.48, 0.48]]) ground2(g, w * (0.05 + (0.92 * k) / n), h * y, (w * 0.8) / n, h * a, k === 1 && y > 0.4 ? '#5e3a20' : '#6b4427'); };

const abRow = [[0.55, 4.35, 'bayA', 3], [5.1, 7.9, 'bayB', 2], [8.8, 11.6, 'bayC', 2], [12.4, 15.3, 'bayD', 2], [16.2, 19.3, 'lattice', 1]];
const market = {
  name: 'ioulianou-aristotelous market', at: AT, seed: 24164, levels: 6, gf: 5, fh: 3.1, back: 1, first: 1, sun: true, paint: 0xb9a893, slab: [0.24, 0xc3bcae], worn: 0.2,
  flats: { rail: 'bars', iron: 0xb4b2a9, cloth: 0xb7a288, stripes: false },
  ring: [[28.6, -22.7, 2], [27.8, -18.8, 2], [24.5, -19.4, 2], [23.5, -14.7, 2], [29.8, -13.4, 0], [27.1, 0.2, 1], [7.5, -3.7, 1], [12, -26, 0]],
  frames: { I: { wall: 5 }, R: { wall: 6 } },
  storeys: { 5: [[2.5, 'blind'], [10.9, 'flats'], [19.5, 'flats'], [19.98, 'blind']], 6: [[0.3, 'blind'], [8.2, 'flats'], [16.2, 'flats'], [18.4, 'blind'], [21.9, 'flats'], [22.75, 'blind']] },
  plain: [['I', 0, null, -0.8, 5, 0, 0x6f7071], ['R', 0, 14.2, -0.8, 5, 0, 0x75675a], ['R', 14.2, null, -0.8, 5, 0, 0x6f7071]],
  panes: [0, 1, 2, 3].map((k) => ['R', 16.4, 18.2, 5 + 3.1 * k, 8.08 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1]),
  boxes: [...abRow.map(([a, z]) => ['I', a - 0.1, z + 0.1, 2.62, 2.95, 0, 0.45, 0x3b3d40]), ...[[0, 0.5], [4.4, 5.05], [7.95, 8.75], [11.65, 12.35], [15.35, 16.15], [19.35, 19.95]].map(([a, z]) => ['I', a, z, -0.8, 4.95, 0, 0.16, 0x85868a]),
    ['R', 14.4, 17.6, 2.62, 2.95, 0, 0.45, 0x3b3d40], ['R', 18.1, 22.2, 2.62, 2.95, 0, 0.45, 0x3b3d40], ['R', 17.6, 18.1, -0.8, 4.95, 0, 0.16, 0x85868a], ['R', 22.25, 22.7, -0.8, 4.95, 0, 0.16, 0x85868a], ['R', 6.1, 11, 4.5, 4.8, 0, 0.7, 0x1c1c1e]],
  boards: [...abRow.map(([a, z, name]) => ['I', a, z, 0.05, 4.45, 0.05, name, 0.06]), ['R', 14.4, 17.55, 0.05, 4.45, 0.05, 'bayB', 0.06], ['R', 18.15, 22.2, 0.05, 4.45, 0.05, 'abDoor', 0.12], ['R', 18.3, 21.9, 3.1, 4.15, 0.24, 'abSign', 0.6], ['R', 14.5, 15.5, 3.1, 4.1, 0.24, 'abMark', 0.5], ['I', 0.02, 0.48, 1, 3.3, 0.2, 'abFlag', 0.05],
    ['R', 0.4, 5.9, 0, 4.6, 0.06, 'computers', 0.04], ['R', 6.2, 10.9, 0, 4.5, 0.06, 'grill', 0.2], ['R', 11.3, 14, 0, 4.4, 0.06, 'wood']],
  pictures: kept({ bayA: [340, 390, bay(3, 0, true)], bayB: [250, 390, bay(2, 1, false)], bayC: [250, 390, bay(2, 0, true)], bayD: [260, 390, bay(2, 2, false)], lattice: [150, 210, lattice], abDoor: [360, 390, abDoor], abSign: [400, 116, abSign], abMark: [110, 110, (g, w) => abMark(g, 0, 0, w)], abFlag: [60, 300, abFlag], computers: [500, 418, computers], grill: [420, 402, grill], wood: [160, 260, wood] }),
  cloths: [['I', 2.7, 10.7, 10.95, 1.5, 1.4, 0xb8a48c], ['I', 11.1, 19.3, 10.95, 1.7, 1.2, 0xb39c84], ['I', 11.1, 19.3, 14.05, 1.4, 1.3, 0xb8a48c], ['I', 2.7, 10.7, 14.05, 1.3, 1.4, 0xb8a48c], ['R', 8.4, 16, 7.85, 1.3, 1.3, 0x9aa39d]],
  rails: [['R', 0.8, 5, -0.1, 0.95, 2.9, 'bars', 0x2b2b2a], ['R', 7, 10.6, -0.1, 0.95, 2.9, 'bars', 0x2b2b2a]],
  glows: [['R', 20, 1.4, 3, 2.8, 2, 1.2], ['R', 8.5, 1.2, 2.6, 2.4, 1.8, 1]],
  street: [['clear', 'I', 3.5, 9.8, 2, 'tree'], ['clear', 'R', 2.7, 1.6, 1.8, 'tree'], ['mulberry', 'I', 6.6, 2.3, 0.9], ['mulberry', 'I', 12.4, 2.3, 1.05], ['mulberry', 'R', 3.4, 2.2, 0.8], ['mulberry', 'R', 12.2, 2.2, 0.75], ...[0.8, 3.5, 8.6, 10.6, 15].map((u) => ['bollard', 'I', u, 2.8])],
};

const shutter = (seed, fill, line, col, dark, mesh) => (g, w, h) => {
  slats(g, 0, 0, w, h, col, dark, 6); if (mesh) { ground2(g, w * 0.03, h * 0.26, w * 0.94, h * 0.2, '#2e3032'), (g.strokeStyle = '#8b8d8e'), (g.lineWidth = 1.5), g.beginPath(); for (let x = -20; x < w; x += 11) g.moveTo(x, h * 0.26), g.lineTo(x + h * 0.2, h * 0.46), g.moveTo(x + h * 0.2, h * 0.26), g.lineTo(x, h * 0.46); g.stroke(); }
  tag(g, w * 0.08, h * (mesh ? 0.5 : 0.24), w * 0.84, h * (mesh ? 0.42 : 0.62), line, fill, seed, 4), scrawl(g, w * 0.1, h * 0.08, w * 0.6, h * 0.1, '#3d6f72', seed + 3);
};
const louvre = (g, w, h) => { ground(g, w, h, '#3a3a3e'); for (let y = 2; y < h; y += 12) ground2(g, 0, y, w, 6, '#67666c'); };
const pharmacy = (g, w, h) => { ground(g, w, h, '#5b5a61'), says(g, 'ΦΑΡΜΑΚΕΙΟ', w / 2 + 2, h * 0.54 + 2, w * 0.92, 'plain', h * 0.78, '#2f4a26'), says(g, 'ΦΑΡΜΑΚΕΙΟ', w / 2, h * 0.54, w * 0.92, 'plain', h * 0.78, '#6cc04a'); };
const silver = (g, w, h) => { ground(g, w, h, '#6d6c70'), ground2(g, w * 0.02, h * 0.3, w * 0.96, h * 0.6, '#7a2029'), tag(g, w * 0.05, h * 0.2, w * 0.9, h * 0.66, '#1a1a1c', '#a9abad', 77, 4), scrawl(g, w * 0.15, h * 0.03, w * 0.4, h * 0.12, '#b5523a', 12), scrawl(g, w * 0.6, h * 0.05, w * 0.25, h * 0.1, '#33408c', 14); };
const blue = (g, w, h) => {
  ground(g, w, h, '#22557f'); const m = h / 4.6; for (const [x, a] of [[0.05, 0.38], [0.48, 0.5]]) slats(g, w * x, m * 2.05, w * a, m * 2.4, '#3a4148', '#22282e', 6), ground2(g, w * x, m * 0.1, w * a, m * 0.6, '#1c2227'), slats(g, w * x - 4, m * 0.72, w * a + 8, m * 0.6, '#2b78ac', '#1d5a86', 12);
  ground2(g, 0, m * 1.38, w, m * 0.66, '#e9e6e1'), says(g, 'ΕΝΟΙΚΙΑΖΕΤΑΙ', w * 0.5, m * 1.62, w * 0.86, 'plain', m * 0.4, '#c4232d', 800), says(g, 'ΙΣΟΓΕΙΟ - ΠΑΤΑΡΙ - ΥΠΟΓΕΙΟ', w * 0.5, m * 1.92, w * 0.7, 'plain', m * 0.18, '#33353a');
  ground2(g, 0, m * 2.3, w * 0.04, m * 2, '#22262a'), g.save(), g.translate(w * 0.02, m * 3.2), g.rotate(-Math.PI / 2), says(g, 'MONEY TRANSFER', 0, 0, m * 1.8, 'plain', w * 0.026, '#e8eaec'), g.restore();
};
const orange = (g, w, h) => {
  ground(g, w, h, '#d9601a'); const m = h / 4.6; ground2(g, w * 0.03, m * 0.65, w * 0.94, m * 0.75, '#ee6c1d'), says(g, 'Money Transfer', w / 2, m * 1.03, w * 0.82, 'plain', m * 0.5, '#fdf3ea');
  (g.fillStyle = '#e9e2da'), g.beginPath(), g.arc(w * 0.45, m * 0.3, m * 0.3, 0, 7), g.fill(), (g.fillStyle = '#d8452a'), g.beginPath(), g.arc(w * 0.45, m * 0.3, m * 0.22, 0, 7), g.fill();
  slats(g, w * 0.1, m * 1.5, w * 0.76, m * 2.85, '#c25a1e', '#8c3d12', 6), tag(g, w * 0.2, m * 2.4, w * 0.56, m * 1.5, '#7f7a78', '#33241f', 55, 4), ground2(g, w * 0.1, m * 4.35, w * 0.76, m * 0.25, '#bdb8ae');
  for (const x of [0.015, 0.9]) for (let k = 0; k < 3; k++) ground2(g, w * x, m * (2.4 + 0.5 * k), w * 0.08, m * 0.46, '#3c8f3e'), ground2(g, w * (x + 0.012), m * (2.6 + 0.5 * k), w * 0.055, m * 0.2, ['#d8b52e', '#e6e9e4', '#c23a34'][k]);
};
const mini = (g, w, h) => { ground(g, w, h, '#6fae35'); const m = h / 4.6, r = dice(3); ground2(g, 0, m * 0.3, w * 0.75, m * 1, '#55524d'), ground2(g, 0, m * 1.4, w * 0.8, m * 0.45, '#3fa3b8'), says(g, 'MINI MARKET', w * 0.4, m * 1.63, w * 0.72, 'plain', m * 0.26, '#f3f1ea'), ground2(g, 0, m * 1.95, w * 0.72, m * 2.6, '#221d1c'); for (let k = 0; k < 40; k++) ground2(g, w * 0.66 * r(), m * (2.1 + 0.42 * (k % 6)), 9, 11, ['#b93a32', '#d7b04a', '#4f86a8', '#dcd8ce'][k % 4]); for (let k = 0; k < 3; k++) ground2(g, w * 0.77, m * (2.4 + 0.65 * k), w * 0.2, m * 0.55, ['#dfe6e4', '#5fa7c4', '#e4c65a'][k]); };
const roll = (g, w, h) => { slats(g, 0, 0, w, h, '#6b6964', '#484641', 6), scrawl(g, w * 0.15, h * 0.5, w * 0.6, h * 0.2, '#a8a49c', 41); };

const GREY = 0x67666b, CROSS = 0x54b848;
const chemist = {
  name: 'ioulianou-aristotelous chemist', at: AT, seed: 17677, levels: 6, gf: 4.9, fh: 3.1, back: 0, first: 1, sun: true, paint: 0xc6bfb2, slab: [0.26, 0xd3cec3], worn: 0.25,
  flats: { rail: 'bars', iron: 0xc3c1ba, cloth: false },
  ring: [[-38.5, -1.9, 1], [-7.2, 4.3, 1], [-9.7, 16.5, 0], [-27.4, 13, 2], [-28.5, 18.5, 2], [-38.1, 16.6, 2], [-37.6, 13.7, 2], [-41.5, 12.9, 0]],
  frames: { I: { wall: 0 }, R: { wall: 1 } },
  storeys: { 0: [[0.3, 'blind'], [7.2, 'flats'], [9.4, 'blind'], [18.6, 'flats'], [25, 'flats'], [31.91, 'flats']], 1: [[1.6, 'blind'], [6.9, 'flats'], [12.2, 'flats'], [12.45, 'blind']] },
  plain: [['R', 0, null, -0.8, 4.9, 0, GREY], ['I', 0, 8.5, -0.8, 4.9, 0, 0x77767a], ['I', 8.5, 14.6, -0.8, 4.9, 0, 0x22557f], ['I', 14.6, 19, -0.8, 4.9, 0, 0xc8591b], ['I', 19, null, -0.8, 4.9, 0, 0x8c867b, 0.4]],
  panes: [['I', 19.5, 21.7, 0, 2.9, 0.05, DOOR], ['I', 26.2, 29, 0.1, 2.9, 0.05, BIG, OFFICE], ...[0, 1, 2, 3, 4].map((k) => ['I', 7.3, 9.3, 4.9 + 3.1 * k, 7.98 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1])],
  boxes: [
    ['R', 12, 12.5, 2.4, 4.6, 0, 0.3, CROSS], ['R', 11.25, 12, 3.1, 3.85, 0, 0.3, CROSS], ['I', 0, 0.45, 2.4, 4.6, 0, 0.3, CROSS], ['I', 0.45, 1.2, 3.1, 3.85, 0, 0.3, CROSS],
    ['I', 6.6, 7.6, 1.9, 2.7, 0, 0.4, 0xb9b8b3], ['I', 6.8, 7.7, 2.9, 3.4, 0, 0.35, 0x6b6965], ['I', 7.2, 7.5, 3.5, 4.6, 0.3, 0.5, 0x33424f], ['I', 6.85, 7.85, 3.9, 4.2, 0.31, 0.49, 0x33424f],
    ['R', 0, 12.45, 20.4, 20.64, 0, 1.2, 0xcfcabf], ['I', 0, 31.9, 20.41, 20.63, 0, 1.1, 0xcfcabf],
  ],
  boards: [['R', 0, 1.9, 0, 4.6, 0.05, 'mini', 0.15], ['R', 2, 11.2, 3.55, 4.8, 0.05, 'louvre'], ['R', 6.9, 10.95, 2.95, 3.5, 0.08, 'pharmacy', 0.3], ['R', 2.1, 6.1, 0, 2.9, 0.05, 'black'], ['R', 6.95, 10.9, 0, 2.9, 0.05, 'peach'],
    ['I', 1.25, 5.3, 3.55, 4.8, 0.05, 'louvre'], ['I', 0.7, 5.3, 2.4, 3.05, 0.32, 'pharmacy', 0.3], ['I', 0.9, 4.4, 0, 2.38, 0.05, 'mesh'], ['I', 4.65, 8.35, 0, 2.4, 0.05, 'silver'], ['I', 8.55, 14.55, 0, 4.6, 0.05, 'blue'], ['I', 14.65, 18.95, 0, 4.6, 0.05, 'orange'], ['I', 22.4, 25.4, 0, 2.9, 0.05, 'roll'], ['I', 29.4, 31.6, 0, 2.9, 0.05, 'roll']],
  pictures: kept({ mini: [190, 460, mini], louvre: [120, 120, louvre], pharmacy: [440, 60, pharmacy], black: [340, 246, shutter(21, '#1b1b1d', '#c9c9c7', '#4c4b4e', '#343336')], peach: [336, 246, shutter(23, '#c08a68', '#4b3f3c', '#77757a', '#57555a', true)], mesh: [300, 204, shutter(27, null, '#38507a', '#85827f', '#625f5d', true)], silver: [370, 240, silver], blue: [600, 460, blue], orange: [430, 460, orange], roll: [150, 145, roll] }),
  rails: [['R', 0, 2.2, -0.1, 0.95, 2.8, 'bars', 0x2b2b2a]],
  street: [['clear', 'R', 8.8, 1.5, 1.8, 'tree'], ['clear', 'I', 21.5, 0.9, 1.5, 'tree'], ['mulberry', 'R', 3.6, 2.1, 0.6], ['mulberry', 'R', 8.2, 2.1, 0.6], ['cabinet', 'R', 11.6, 0.5], ...[2, 4.2, 6.4, 8.6, 10.8].map((u) => ['bollard', 'I', u, 2.7])],
};

/** A window of a raised ground floor with its blind down, or a cellar window behind bars. */
const blindWindow = (g, w, h) => { ground(g, w, h, '#cbc4b6'), slats(g, w * 0.07, h * 0.05, w * 0.86, h * 0.9, '#a39e93', '#7d786f', 6); };
const openWindow = (g, w, h) => { ground(g, w, h, '#b9b1a2'), ground2(g, w * 0.08, h * 0.05, w * 0.84, h * 0.92, '#1f2020'), slats(g, w * 0.08, h * 0.05, w * 0.84, h * 0.24, '#6e6a62', '#4d4a44', 5), ground2(g, w * 0.48, h * 0.29, w * 0.05, h * 0.68, '#7b7871'); };
const cellar = (back, iron) => (g, w, h) => { ground(g, w, h, back), bars(g, 3, 2, w - 6, h - 4, iron, 9); };
const tools = (g, w, h) => {
  ground(g, w, h, '#62594f'); const m = h / 2.2; ground2(g, 0, m * 0.1, w * 0.3, m * 0.62, '#d9a526'), scrawl(g, w * 0.03, m * 0.2, w * 0.2, m * 0.3, '#2b2620', 3), ground2(g, w * 0.34, 0, w * 0.17, h, '#d79b22');
  for (const [k, t] of ['ΠΟΡΤΕΣ', 'ΚΛΕΙΔΑΡΙΕΣ', 'ΡΟΛΛΑ'].entries()) says(g, t, w * 0.425, m * (0.25 + 0.36 * k), w * 0.15, 'plain', m * 0.2, '#a5301f', 800);
  ground2(g, w * 0.53, 0, w * 0.47, m * 0.3, '#e6e0d2'), says(g, 'ΚΛΕΙΔΙΑ-ΕΡΓΑΛΕΙΑ-ΡΟΛΛΑ', w * 0.765, m * 0.16, w * 0.45, 'plain', m * 0.2, '#a32a24', 800), ground2(g, w * 0.55, m * 0.34, w * 0.43, m * 1.8, '#25272a'), bars(g, w * 0.56, m * 0.36, w * 0.41, m * 1.75, '#8d8f90', 14);
};
const hall = (g, w, h) => { ground(g, w, h, '#a89c89'); ground2(g, w * 0.08, h * 0.02, w * 0.84, h * 0.98, '#1e1c1b'), ground2(g, w * 0.08, h * 0.33, w * 0.84, h * 0.02, '#8d6a3e'); for (const x of [0.1, 0.37, 0.65]) (g.strokeStyle = '#6a5a45'), (g.lineWidth = 4), g.strokeRect(w * x, h * 0.37, w * 0.25, h * 0.6), g.strokeRect(w * x, h * 0.04, w * 0.25, h * 0.28); ground2(g, w * 0.14, h * 0.52, w * 0.16, h * 0.03, '#e3d13a'); };
const road = (g, w, h) => {
  ground(g, w, h, '#1d4796'), (g.strokeStyle = '#eef1f4'), (g.lineWidth = 5), g.strokeRect(5, 5, w - 10, h - 10), g.beginPath(), g.moveTo(w * 0.82, h * 0.14), g.lineTo(w * 0.94, h * 0.5), g.lineTo(w * 0.82, h * 0.86), g.stroke();
  for (const [k, [t, c]] of [['Εθν. Οδός', '#e8b23c'], ['Nat. Road 1', '#fff'], ['Πειραιάς', '#e8b23c'], ['Peiraias', '#fff'], ['Σιδ. Σταθμός', '#e8b23c'], ['R. R. Station', '#fff']].entries()) says(g, t, w * 0.42, h * (0.14 + 0.145 * k), w * 0.7, 'plain', h * 0.125, c);
};
const dirt = (seed, col) => (g, w, h) => { ground(g, w, h, '#6a645c'), tag(g, w * 0.1, h * 0.2, w * 0.8, h * 0.6, col, null, seed, 4); };

const five = [0, 1, 2, 3, 4];
const DUSK = 0xa99a86, LOW = 0x6a645c;
const old = {
  name: 'ioulianou-aristotelous keys', at: AT, seed: 31511, levels: 6, gf: 4.7, fh: 3.05, back: 0, first: 1, sun: true, paint: 0xa89883, slab: [0.3, 0xaaa091], worn: 0.55,
  flats: { rail: 'bars', iron: 0xbdbab1, cloth: 0xb5aa99, stripes: false },
  ring: [[-21.8, -24.9, 2], [-17.2, -24, 2], [-17.4, -22.6, 2], [-11.1, -21.5, 2], [-10.7, -23.8, 0], [-2.6, -22.3, 1], [-5.3, -7.4, 1], [-24.3, -10.9, 0]],
  frames: { R: { wall: 5 }, I: { wall: 6 } },
  storeys: { 5: [[0.2, 'blind'], [2.4, 'flats'], [6.6, 'blind'], [13.4, 'flats'], [15.14, 'blind']], 6: [[1.2, 'blind'], [6.1, 'flats'], [11, 'flats'], [13.8, 'blind'], [19.1, 'flats'], [19.32, 'blind']] },
  plain: [['R', 0, null, -0.8, 4.7, 0, 0x978a79, 0.7], ['I', 0, null, -0.8, 4.7, 0, DUSK, 0.6]],
  panes: five.flatMap((k) => [['R', 3.4, 5.6, 4.7 + 3.05 * k, 7.73 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1], ['I', 11.4, 13.4, 4.7 + 3.05 * k, 7.73 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1]]),
  boxes: [
    ['I', 10.7, 19.3, -0.8, 1.9, 0, 0.05, LOW], ['I', 0, 1.7, -0.8, 1.9, 0, 0.05, LOW], ['R', 0, 7, -0.8, 1.7, 0, 0.05, LOW], ['R', 9.8, 14.4, -0.8, 1.7, 0, 0.05, LOW], ['I', 1.7, 3.7, 2, 2.16, 0, 0.5, 0xaaa091], ['I', 4.6, 6.6, 2.06, 2.2, 0, 0.5, 0xaaa091], ['I', 15.6, 17.5, 1.95, 2.1, 0, 0.5, 0xaaa091],
    ['I', 17.9, 18.8, 2.3, 2.95, 0, 0.35, 0xc9c7bf], ['I', 1.4, 2.3, 4, 4.6, 0, 0.35, 0xc9c7bf], ['R', 6.1, 6.9, 2.7, 3.3, 0, 0.35, 0xc9c7bf], ['R', 3, 3.7, 0.7, 1.6, 0, 0.2, 0xb8b5ac], ['R', 14.45, 15.1, -0.8, 19.9, 0, 0.3, 0xa1937f], ['R', 4.2, 6, 1.7, 2.45, 0, 0.35, 0x5b4a42],
    ['I', 8.3, 10.1, 0.15, 1.25, 1.5, 2.5, 0x1f4f97], ['I', 8.25, 10.15, 1.25, 1.35, 1.45, 2.55, 0x2a62b3], ['I', 0, 19.3, 19.95, 20.2, 0, 1, 0xa79d8e], ['R', 0, 15.1, 19.96, 20.19, 0, 0.9, 0xa79d8e],
  ],
  rails: [['I', 1.75, 3.65, 2.16, 0.85, 0.46, 'bars', 0xc9c7c0], ['I', 4.65, 6.55, 2.2, 0.85, 0.46, 'bars', 0xc9c7c0], ['I', 15.65, 17.45, 2.1, 0.85, 0.46, 'bars', 0xc9c7c0], ['R', 6.95, 7.4, 0, 1.1, 0.6, 'bars', 0x252423], ['R', 9.4, 9.85, 0, 1.1, 0.6, 'bars', 0x252423], ['R', 11.2, 14, -0.1, 0.95, 2.9, 'bars', 0x2b2b2a]],
  cloths: [['I', 2.6, 6, 13.65, 1.2, 1.2, 0xd8d2c4], ['I', 4, 10.9, 7.55, 1.9, 1.3, 0xc7c2b6], ['I', 4.1, 10.9, 13.64, 1.5, 1.3, 0xd98f38], ['R', 6.8, 13.2, 7.55, 1.7, 1.4, 0xa89e90], ['R', 6.8, 13.2, 10.6, 1.2, 0.5, 0xb5aa99]],
  boards: [['I', 1.9, 3.5, 2.17, 4, 0.05, 'openWindow'], ['I', 4.8, 6.4, 2.21, 4, 0.05, 'openWindow'], ['I', 11.7, 13.1, 2.6, 4, 0.05, 'blindWindow'], ['I', 15.8, 17.3, 2.11, 4, 0.05, 'openWindow'], ['I', 1.8, 7.7, 0, 2, 0.06, 'tools', 0.05], ['I', 8, 10.6, 0, 4.5, 0.06, 'hall', 0.04], ['I', 0.6, 1.4, 0, 1.85, 0.07, 'iron'], ['I', 11, 11.7, 0, 1.75, 0.07, 'iron'], ['I', 12, 13.6, 0.4, 1.65, 0.07, 'rust'], ['I', 15.8, 17.4, 0.3, 1.55, 0.07, 'rust'], ['I', 13.8, 15.6, 0.9, 1.85, 0.07, 'dirt'],
    ['R', 2, 2.9, 1.9, 2.9, 0.05, 'blindWindow'], ['R', 4.4, 5.8, 2.46, 3.9, 0.05, 'blindWindow'], ['R', 7.2, 9.6, 0, 3.6, 0.05, 'iron'], ['R', 10.6, 12, 2, 3.3, 0.05, 'blindWindow'], ['R', 10.6, 12, 0.3, 1.5, 0.07, 'rust'], ['R', 1.5, 2.9, 0.2, 1.3, 0.07, 'rust'], ['R', 4.3, 6.4, 0.5, 1.5, 0.07, 'dirt'], ['R', 11.6, 13.5, 2.1, 3.9, 2.72, 'road']],
  rounds: [['R', 12, 2.6, 0.05, -0.2, 3.9, 0x9a9c9c], ['R', 13.1, 2.6, 0.05, -0.2, 3.9, 0x9a9c9c]],
  pictures: kept({ blindWindow: [110, 110, blindWindow], openWindow: [120, 140, openWindow], tools: [660, 224, tools], hall: [234, 405, hall], iron: [90, 180, cellar('#1d1b1b', '#54413c')], rust: [160, 125, cellar('#a9998a', '#7c3a30')], dirt: [180, 95, dirt(61, '#d4d1ca')], road: [230, 218, road] }),
  street: [['clear', 'I', 17.2, 2.4, 2, 'tree'], ['clear', 'I', -1.8, 2, 1.8, 'tree'], ['clear', 'R', 18.9, 2, 1.8, 'tree'], ['mulberry', 'I', 6.3, 2.1, 0.95], ['mulberry', 'I', 11.4, 2.1, 0.75], ['mulberry', 'I', 16.4, 2.1, 0.95], ['mulberry', 'R', 4.9, 2.1, 0.8], ['mulberry', 'R', 10, 2.1, 0.95], ['mulberry', 'R', 16.7, 2.1, 0.8]],
};

const walls = (g, w, h) => { // the wall under the windows on the side of Ιουλιανού, one coat of paint over another
  ground(g, w, h, '#5d5349'); const m = w / 7.4, r = dice(19); for (let k = 0; k < 26; k++) ground2(g, w * r(), h * r(), m * (0.3 + r()), m * (0.2 + 0.4 * r()), ['rgba(112,99,86,.5)', 'rgba(66,58,52,.5)', 'rgba(120,58,50,.35)'][k % 3]);
  tag(g, w * 0.02, h * 0.3, w * 0.2, h * 0.6, '#2b2a2b', '#5a5650', 91, 3), ground2(g, w * 0.46, h * 0.12, w * 0.5, h * 0.55, 'rgba(105,42,40,.45)'), tag(g, w * 0.5, h * 0.08, w * 0.32, h * 0.52, '#2a2627', '#c9c5be', 93, 2), tag(g, w * 0.76, h * 0.5, w * 0.2, h * 0.44, '#2a2627', '#b3afa8', 95, 3), scrawl(g, w * 0.1, h * 0.05, w * 0.25, h * 0.14, '#27221f', 97), scrawl(g, w * 0.16, h * 0.2, w * 0.18, h * 0.08, '#4c86a0', 98);
};
const bubble = (g, w, h) => { ground(g, w, h, '#81715f'), tag(g, w * 0.06, h * 0.08, w * 0.88, h * 0.84, '#c9c6c4', '#2c2830', 71, 3); };
const porch = (g, w, h) => {
  ground(g, w, h, '#4e4841'); const m = w / 9; for (const x of [0.4, 5.9]) ground2(g, m * x, h * 0.05, m * 2.9, h * 0.95, '#6a6259'); ground2(g, m * 3.65, 0, m * 2, h, '#141313'); slats(g, m * 3.65, h * 0.02, m * 2, h * 0.17, '#3c3935', '#191817', 7);
  (g.strokeStyle = '#66615a'), (g.lineWidth = 4); for (const x of [3.75, 4.4, 5.05]) g.strokeRect(m * x, h * 0.25, m * 0.55, h * 0.74); for (const x of [1.1, 6.6]) ground2(g, m * x, h * 0.1, m * 1.2, h * 0.32, '#2c2927'), slats(g, m * x, h * 0.1, m * 1.2, h * 0.16, '#6b5b50', '#4c4038', 5), ground2(g, m * x, h * 0.68, m * 1.3, h * 0.2, '#211f1e'), bars(g, m * x, h * 0.68, m * 1.3, h * 0.2, '#8a857b', 9);
  scrawl(g, m * 0.6, h * 0.47, m * 1.4, h * 0.1, '#a03a34', 81), scrawl(g, m * 1, h * 0.58, m * 1.8, h * 0.09, '#1c1a1a', 82), scrawl(g, m * 6.3, h * 0.55, m * 1.8, h * 0.08, '#3c7486', 83);
};
const brown = {
  name: 'ioulianou-aristotelous brown', at: AT, seed: 16987, levels: 6, gf: 4.6, fh: 3.05, back: 0, first: 1, sun: true, paint: 0x8f7c68, slab: [0.3, 0xa89c8b], worn: 0.4,
  flats: { rail: 'bars', iron: 0x9d998f, cloth: 0x2c8a77, stripes: false },
  ring: [[2.9, 23.7, 1], [6, 7.9, 1], [20.2, 10.7, 0], [18.3, 20.2, 2], [17.3, 20.1, 2], [16.1, 26.3, 0]],
  frames: { R: { wall: 0 }, I: { wall: 1 } },
  storeys: { 0: [[2.6, 'blind'], [8, 'flats'], [13.4, 'flats'], [16.1, 'blind']], 1: [[0.4, 'blind'], [6.4, 'flats'], [10.6, 'flats'], [14.47, 'blind']] },
  plain: [['R', 0, null, -0.8, 4.6, 0, 0x786959, 0.6], ['I', 0, null, -0.8, 4.6, 0, 0x5f5449, 0.8]],
  panes: five.flatMap((k) => [['R', 0.7, 2.4, 4.6 + 3.05 * k, 7.63 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1], ['R', 13.6, 15.4, 4.6 + 3.05 * k, 7.63 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1], ['I', 11.2, 13, 4.6 + 3.05 * k, 7.63 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1]]),
  boxes: [
    ['R', 0, 16.1, 4.36, 4.58, 0, 0.6, 0xa89c8b], ['I', 0, 14.45, 4.37, 4.57, 0, 0.5, 0xa89c8b], ...[2.7, 5.75, 8.5, 11.9].map((u) => ['R', u, u + 0.5, -0.8, 4.36, 0, 0.35, 0x9b9184]), ['R', 0.7, 2.3, 1.75, 1.88, 0, 0.45, 0x8f8373], ['R', 12.8, 14.5, 1.75, 1.88, 0, 0.45, 0x8f8373],
    ['I', 6.8, 9.4, 1.8, 3, 0, 0.5, 0x5f564c], ['I', 9.9, 10.65, 0.25, 1.6, 0, 0.35, 0x24452f], ['I', 9.9, 10.65, -0.3, 0.25, 0, 0.4, 0x77736b], ['R', 0, 16.1, 19.85, 20.1, 0, 1, 0x9d9080], ['I', 0, 14.45, 19.86, 20.09, 0, 0.9, 0x9d9080],
  ],
  rails: [['R', 0.75, 2.25, 1.88, 0.9, 0.42, 'bars', 0xa9a08f], ['R', 12.85, 14.45, 1.88, 0.9, 0.42, 'bars', 0xa9a08f], ['R', 3.3, 5.7, 0, 0.8, 0.7, 'bars', 0x9b9184], ['R', 9.1, 11.9, 0, 0.8, 0.7, 'bars', 0x9b9184], ['R', 1.6, 6.2, -0.1, 0.95, 2.9, 'bars', 0x2b2b2a], ['R', 8, 13.4, -0.1, 0.95, 2.9, 'bars', 0x2b2b2a]],
  cloths: [['R', 5.6, 9, 7.45, 2.4, 0.3, 0x2c8a77], ['R', 9.1, 13, 7.45, 1.5, 1.4, 0x3aa08c], ['R', 2.8, 6, 10.5, 1.1, 0.8, 0x3a5a50]],
  boards: [['R', 3.2, 11.9, 0, 4.3, 0.05, 'porch'], ['R', 0.9, 2.1, 1.89, 3.9, 0.05, 'openWindow'], ['R', 13, 14.3, 1.89, 3.9, 0.05, 'openWindow'], ['R', 0.9, 2.2, 0.2, 1.4, 0.05, 'low'], ['R', 13, 14.4, 0.1, 1.5, 0.05, 'low'],
    ['I', 6.9, 14.3, 0, 2.5, 0.04, 'walls'], ['I', 11.3, 12.7, 2.6, 4.1, 0.05, 'blindWindow'], ['I', 9.45, 11.15, 2.5, 4, 0.05, 'bubble'], ['I', 11.3, 12.6, 0.1, 1.15, 0.07, 'low'], ['I', 7.8, 9, 0.1, 1.05, 0.07, 'low'], ...[6.95, 7.75, 8.55].map((u) => ['I', u, u + 0.65, 3.05, 4, 0.05, 'low']), ['I', 1, 2.4, 2.6, 4.1, 0.05, 'blindWindow'], ['I', 4, 5.4, 2.6, 4.1, 0.05, 'blindWindow'], ['I', 1, 2.4, 0.1, 1.15, 0.05, 'low'], ['I', 4, 5.4, 0.1, 1.15, 0.05, 'low']],
  pictures: kept({ porch: [640, 316, porch], openWindow: [120, 160, openWindow], blindWindow: [110, 110, blindWindow], low: [130, 110, cellar('#1e1c1b', '#8a8376')], walls: [660, 223, walls], bubble: [180, 160, bubble] }),
  street: [['clear', 'R', 2.7, 2.2, 1.8, 'tree'], ['mulberry', 'R', 5.2, 2.1, 0.9], ['mulberry', 'R', 9.3, 2.1, 0.75], ['bollard', 'R', 0.6, 2.8], ['bollard', 'I', 13.6, 2.6], ['bollard', 'I', 11.6, 2.6]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_19': { 24164: market, 17677: chemist, 31511: old, 16987: brown } };
