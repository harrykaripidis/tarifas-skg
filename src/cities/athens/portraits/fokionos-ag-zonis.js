// Φωκίωνος Νέγρη with Αγίας Ζώνης, measured on panoramas of June 2023 (Mapillary 1698988973872388, 792116402441837, 1075268040100713, 1911099622659448, 575190128092700, 137717932654705, 808335880550830, 647632496797980)
// and one of March 2022, when the trees were bare (916625768946816), that tools/fronts-flat.py straightened. The trees hide much of the upper floors: how those of the café to the south go is a guess.
import { BIG, CAFE, DOOR, MARKET, OFFICE, PHARMACY, SHOP, ground, plate, says } from './draw.js';

const AT = [212, -2854], SHUTTER = 14;
const upTo = (n) => Array.from({ length: n }, (_, k) => k), dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** Strokes that cannot be read, whatever stands on the real wall. */
const scrawl = (g, w, h, seed, col, thick) => {
  const r = dice(seed + 101), n = Math.max(3, Math.round(w / h / 0.8)); g.strokeStyle = col, g.lineWidth = thick, g.lineCap = g.lineJoin = 'round';
  for (let k = 0; k < n; k++) { const x = (q) => w * (0.06 + (0.88 * (k + q)) / n), y = () => h * (0.08 + 0.84 * r()); g.beginPath(), g.moveTo(x(0.1 + 0.2 * r()), y()); for (let q = 0; q < 3; q++) g[r() < 0.5 ? 'lineTo' : 'quadraticCurveTo'](x(r()), y(), x(0.2 + 0.8 * r()), y()); g.stroke(); }
};
/** Panels before the railings that the house has by its number: these are of another colour. */
const sides = (wall, at) => Object.fromEntries(at.flatMap(([f, a, z, deep]) => [[`${f}${a}l`, { wall: wall[f], from: [a, 0.1], to: [a, deep] }], [`${f}${a}r`, { wall: wall[f], from: [z, deep], to: [z, 0.1] }]]));
const panels = (at, n, y0, col, high, bars) => at.flatMap(([f, a, z, deep]) => upTo(n).flatMap((k) => [[f, a, z, deep], [`${f}${a}l`, 0, null, 0], [`${f}${a}r`, 0, null, 0]].flatMap(([q, u, v, o]) => [[q, u, v, y0(k), high, o + 0.05, 'plain', col], [q, u, v, y0(k), high + 0.08, o + 0.08, 'bars', bars]])));
const rounded = (name, wall, u, o, r) => Object.fromEntries(upTo(4).map((k) => { const [from, to] = [2 * k, 2 * k + 1].map((q) => [u + r * Math.sin((q * Math.PI) / 4), o + r * Math.cos((q * Math.PI) / 4)]); return [name + k, { wall, from, to }]; }));
const about = (name) => [...upTo(4).flatMap((k) => [[name + k, 0], [name + k, null]]), [`${name}0`, 0]];

const casement = (frame, slat, down) => (g, w, h) => {
  ground(g, w, h, frame), (g.fillStyle = '#56636d'), g.fillRect(7, 6, w - 14, h - 12), (g.fillStyle = '#e9e7e1'), g.fillRect(w / 2 - 3, 6, 6, h - 12);
  (g.fillStyle = slat), g.fillRect(7, 6, w - 14, (h - 12) * down), (g.fillStyle = 'rgba(0,0,0,.2)'); for (let y = 9; y < h * down; y += 6) g.fillRect(7, y, w - 14, 2);
};

const TAN = 0xcdb698, OKGREEN = 0x1f8a3a, STEEL = 0xb9bdc1, F1 = (k) => 4.6 + k * 3;
/** The smiling O and its K, yellow with a white edge. */
const ok = (g, x, y, r) => {
  for (const [q, c] of [[r * 0.24, '#fbfaf3'], [0, '#f6c81e']]) { (g.fillStyle = c), g.beginPath(), g.arc(x, y, r + q, 0, 7), g.fill(); g.strokeStyle = c, g.lineWidth = r * 0.5 + q * 2, g.lineCap = 'round', g.lineJoin = 'round'; g.beginPath(), g.moveTo(x + r * 1.5, y - r * 0.75), g.lineTo(x + r * 1.5, y + r * 0.75), g.moveTo(x + r * 2.4, y - r * 0.75), g.lineTo(x + r * 1.65, y), g.lineTo(x + r * 2.4, y + r * 0.75), g.moveTo(x + r * 3.05, y - r * 0.8), g.lineTo(x + r * 3, y + r * 0.2), g.moveTo(x + r * 2.98, y + r * 0.78), g.lineTo(x + r * 2.98, y + r * 0.8), g.stroke(); }
  (g.fillStyle = '#c9781a'); for (const d of [-0.32, 0.32]) g.beginPath(), g.arc(x + r * d, y - r * 0.25, r * 0.1, 0, 7), g.fill(); g.strokeStyle = '#c9781a', g.lineWidth = r * 0.1, g.beginPath(), g.arc(x, y + r * 0.02, r * 0.52, 0.35, Math.PI - 0.35), g.stroke();
};
const band = (at) => (g, w, h) => { ground(g, w, h, '#e2571f'), (g.fillStyle = '#f7f3ea'), g.fillRect(0, h * 0.93, w, h * 0.07); at.forEach((x) => says(g, 'anytime...markets', x, h * 0.52, 158, 'soft', h * 0.48, '#fdf6ea')); ok(g, w * 0.44, h * 0.48, h * 0.27); };
const badge = (g, w, h) => { ground(g, w, h, '#1f8a3a'), ok(g, w * 0.24, h * 0.42, h * 0.27), says(g, 'anytime...markets', w * 0.5, h * 0.88, w * 0.8, 'soft', h * 0.13, '#eef3e2'); };
/** Photographs of food over the shut windows. */
const tomatoes = (g, w, h) => { ground(g, w, h, '#d9dad5'); const r = dice(12); for (let k = 0; k < 15; k++) { const x = w * (0.12 + 0.6 * r()), y = h * (0.28 + 0.55 * r()), q = h * 0.1; const f = g.createRadialGradient(x - q * 0.3, y - q * 0.4, 1, x, y, q); f.addColorStop(0, '#f08a6a'), f.addColorStop(0.35, '#c8321f'), f.addColorStop(1, '#7c1a12'), (g.fillStyle = f), g.beginPath(), g.arc(x, y, q, 0, 7), g.fill(), (g.fillStyle = '#3f6b2a'), g.fillRect(x - 5, y - q * 0.7, 10, 3); } g.save(), g.translate(w * 0.55, h * 0.72), scrawl(g, w * 0.42, h * 0.22, 6, '#b3242c', 4), g.restore(); };
const pasta = (g, w, h) => { ground(g, w, h, '#1f7f38'); ok(g, w * 0.13, h * 0.15, h * 0.055); (g.fillStyle = '#e9e64a'); for (const [y, k] of [[0.3, 0.3], [0.36, 0.24], [0.42, 0.33], [0.48, 0.2]]) g.fillRect(w * 0.06, h * y, w * k, h * 0.025); (g.fillStyle = '#e9e4d2'), g.fillRect(w * 0.55, 0, w * 0.45, h); g.strokeStyle = '#dcb353', g.lineWidth = 4; for (let k = 0; k < 16; k++) g.beginPath(), g.moveTo(w * (0.75 + 0.006 * k), h * 0.98), g.quadraticCurveTo(w * (0.76 + 0.004 * k), h * 0.5, w * (0.58 + 0.026 * k), h * 0.08), g.stroke(); (g.fillStyle = '#4e5a57'), g.fillRect(w * 0.51, 0, w * 0.05, h); };
const eggs = (g, w, h) => { ground(g, w, h, '#cfd2d0'); for (const [x, y] of [[0.2, 0.7], [0.36, 0.72], [0.52, 0.7], [0.28, 0.5], [0.44, 0.5]]) (g.fillStyle = '#b98a62'), g.beginPath(), g.ellipse(w * x, h * y, w * 0.085, h * 0.13, 0.2, 0, 7), g.fill(), (g.fillStyle = 'rgba(255,255,255,.25)'), g.beginPath(), g.ellipse(w * x - 5, h * y - 8, w * 0.03, h * 0.04, 0, 0, 7), g.fill(); (g.fillStyle = '#55686f'), g.fillRect(w * 0.66, h * 0.1, w * 0.3, h * 0.85); g.save(), g.translate(w * 0.62, h * 0.6), scrawl(g, w * 0.36, h * 0.3, 22, '#25272b', 5), g.restore(); };
const pharmacy = (g, w, h) => { ground(g, w, h, '#a9adb0'), (g.fillStyle = '#8d9194'); for (let y = 0; y < h; y += 7) g.fillRect(0, y, w, 3); (g.fillStyle = '#c3c7ca'), g.fillRect(w * 0.41, 0, w * 0.12, h); says(g, 'ΦΑΡΜΑΚΕΙΟ', w * 0.4 + 2, h * 0.52 + 3, w * 0.72, 'plain', h * 0.72, '#17602c', 800), says(g, 'ΦΑΡΜΑΚΕΙΟ', w * 0.4, h * 0.52, w * 0.72, 'plain', h * 0.72, '#2fd45c', 800); };
const posters = (g, w, h) => { ground(g, w, h, '#c9c8c4'); const r = dice(8); for (let k = 0; k < 9; k++) { const x = w * (0.04 + 0.5 * r()), y = h * (0.03 + 0.8 * r()); (g.fillStyle = ['#d8542a', '#efeeea', '#e6b62e', '#23262a', '#b8322e'][k % 5]), g.fillRect(x, y, w * 0.4, h * 0.17), (g.fillStyle = 'rgba(30,30,30,.55)'), g.fillRect(x + 4, y + 6, w * 0.28, 4), g.fillRect(x + 4, y + 14, w * 0.2, 3); } };
const tag = (back, seed, col) => (g, w, h) => { ground(g, w, h, back), scrawl(g, w, h, seed, col, 7); };
const market = {
  name: 'fokionos-ag-zonis market', at: AT, seed: 8430, levels: 6, gf: 4.6, fh: 3, back: 1, first: 1, paint: TAN, slab: [0.3, 0xd9d0c0],
  ring: [[17, -17, 2], [21.7, -16.5, 0], [20.6, -9.4, 1], [3.2, -6.2, 1], [-0.7, -10.2, 1], [1.4, -19.6, 0]],
  frames: { S: { wall: 2 }, X: { wall: 3 }, W: { wall: 4 }, ...sides({ S: 2, W: 4, X: 3 }, [['S', 0.12, 7.38, 1.2], ['S', 11.92, 17.38, 1.2], ['X', 0.12, 5.38, 1.2], ['W', 4.12, 9.38, 1.2]]) },
  storeys: { 2: [[7.5, 'flats', { deep: 1.2 }], [11.8, 'blind'], [17.5, 'flats', { deep: 1.2 }], [17.69, 'blind']], 3: [[5.5, 'flats', { deep: 1.2 }], [5.59, 'blind']], 4: [[4, 'blind'], [9.5, 'flats', { deep: 1.2 }], [9.63, 'blind']] },
  plain: [['X', 0, null, -1.6, 4.6, 0, OKGREEN], ['S', 0, 4.4, -1.6, 4.6, 0, OKGREEN], ['S', 4.4, 7.8, -1.6, 4.6, 0, 0xb3aea5], ['S', 7.8, 16.3, -1.6, 4.6, 0, STEEL], ['S', 16.3, null, -1.6, 4.6, 0, 0xcfcdc8], ['W', 0, 4.5, -1.6, 4.6, 0, 0xa89a84], ['W', 4.5, null, -1.6, 4.6, 0, OKGREEN]],
  panes: [['X', 1.2, 4.3, 0.05, 2.7, 0.05, BIG, MARKET], ['S', 5.2, 6.9, 0.2, 3, 0.05, DOOR], ['S', 8.2, 10.8, 0.05, 2.75, 0.05, BIG, PHARMACY], ['S', 12.3, 15.7, 0.4, 2.65, 0.05, BIG, PHARMACY], ['W', 1.2, 2.3, 0, 2.6, 0.05, DOOR], ['W', 2.9, 4.1, 1.5, 2.8, 0.05, BIG, OFFICE]],
  boxes: [
    ['S', 0, 3.9, 2.75, 3.55, 0, 0.05, 0x4a4d4b], ['W', 5.1, 9.6, 2.75, 3.45, 0, 0.05, 0x4a4d4b], ['S', 0.15, 3.9, 2.55, 2.85, 0, 0.35, 0xc4c6c4], ['W', 5.2, 9.5, 2.5, 2.8, 0, 0.35, 0xc4c6c4], ['X', 0.5, 5.1, 3.25, 3.7, 0, 0.05, 0x4a4d4b],
    ['S', 7.8, 16.3, 4.05, 4.6, 0, 0.75, 0xc6cacd], ['S', 7.85, 8.15, -0.6, 4.05, 0, 0.14, 0xd2d5d8], ['S', 10.9, 12.2, -0.6, 4.05, 0, 0.14, 0xc9ccd0], ['S', 15.85, 16.25, -0.6, 4.05, 0, 0.14, 0xd2d5d8], ['S', 11.15, 11.95, 0.3, 1.25, 0.14, 0.18, 0x3b3f42], ['S', 11.15, 11.95, 1.4, 1.9, 0.14, 0.18, 0x3b3f42],
    ['S', 11.42, 11.68, 2.1, 2.9, 0.14, 0.26, 0x2fd45c], ['S', 11.15, 11.95, 2.37, 2.63, 0.14, 0.26, 0x2fd45c], ['S', 4.7, 7.4, -0.6, 0.16, 0, 0.4, 0xe3e0d8],
    // the cross that hangs over the pavement
    ['S', 16.62, 16.7, 2.95, 4.25, 0.7, 1.15, 0x37e06a], ['S', 16.62, 16.7, 3.38, 3.83, 0.28, 1.57, 0x37e06a], ['S', 16.64, 16.68, 3.55, 3.65, 0, 0.3, 0x3a3c3e],
    ...upTo(6).map((k) => ['X', 4.75, 4.95, 0.5 + k * 0.38, 0.7 + k * 0.38, 0, 0.04, 0xe9ece4]), ...upTo(6).map((k) => ['X', 0.65, 0.85, 0.5 + k * 0.38, 0.7 + k * 0.38, 0, 0.04, 0xe9ece4]),
  ],
  rails: panels([['S', 0.12, 7.38, 1.2], ['S', 11.92, 17.38, 1.2], ['X', 0.12, 5.38, 1.2], ['W', 4.12, 9.38, 1.2]], 4, (k) => F1(k) + 0.14, 0xc3b8a6, 0.86, 0xecebe5),
  cloths: [['X', 0, 5.59, 3.2, 1.6, 0.6, 0x93cfa2]], sun: true,
  boards: [...upTo(4).flatMap((k) => [['S', 9, 10.4, F1(k) + 0.95, F1(k) + 2.35, 0.05, k % 2 ? 'shut' : 'pane', 0.1], ['W', 1.3, 2.7, F1(k) + 0.95, F1(k) + 2.35, 0.05, k % 2 ? 'pane' : 'shut', 0.1]]), ['S', 0, 4.2, 3.6, 4.35, 0.1, 'band', 0.45], ['W', 4.9, 9.6, 3.5, 4.25, 0.1, 'band', 0.45], ['X', 1.65, 3.95, 3.28, 4.2, 0.12, 'badge', 0.5], ['S', 0.1, 1.9, 0.1, 2.5, 0.06, 'tomatoes'], ['S', 2.1, 3.9, 0.1, 2.5, 0.06, 'pasta', 0.1], ['W', 7.6, 9.5, 0.1, 2.45, 0.06, 'eggs'], ['W', 5.2, 7.2, 0.1, 2.45, 0.06, 'tomatoes'],
    ['S', 8.2, 15.8, 2.85, 4, 0.16, 'pharmacy', 0.7], ['S', 12.3, 15.7, 2.62, 2.86, 0.2, 'news', 1], ['S', 16.35, 17.6, 0.6, 2.7, 0.05, 'posters'], ['S', 7.05, 7.75, 0.5, 2.5, 0.05, 'posters'], ['S', 0.3, 2.2, 2.57, 2.83, 0.37, 'mark'], ['W', 0.2, 1.1, 0.5, 1.6, 0.05, 'mark2']],
  pictures: { pane: [90, 90, casement('#e9e4d8', '#c9c0ae', 0.25)], shut: [90, 90, casement('#e9e4d8', '#8d7359', 0.8)], band: [460, 82, band([86, 374])], badge: [260, 102, badge], tomatoes: [180, 240, tomatoes], pasta: [180, 240, pasta], eggs: [190, 235, eggs], pharmacy: [640, 97, pharmacy], posters: [110, 200, posters], news: plate(300, 22, '#0d1a12', [['RAPID TEST · ΔΙΑΝΥΚΤΕΡΕΥΟΝΤΑ', 0.54, 'tech', 16, '#3cf07a']]), mark: [180, 25, tag('#c4c6c4', 4, '#232427')], mark2: [90, 110, tag('#a89a84', 15, '#4a4f7a')] },
  glows: [['X', 2.8, 1.4, 3, 2.3, 2.3, 1.6], ['S', 9.5, 1.3, 2.8, 1.7, 2.4, 1.9], ['S', 14, 1.3, 2.8, 1.6, 2.5, 1.8]],
};

const PALE = 0xe6e4dd, YOLK = 0xf0b41c;
const bank = {
  name: 'fokionos-ag-zonis bank', at: AT, seed: 8429, levels: 6, gf: 4.4, fh: 3, back: 1, first: 1, paint: PALE, slab: [0.3, 0xdedbd2],
  ring: [[24.6, -26, 2], [28.1, -36.7, 2], [38.8, -34.4, 2], [38.2, -28.7, 0], [32.9, -27.7, 0], [34.5, -12, 1], [20.6, -9.4, 0]],
  frames: { S: { wall: 5 } }, storeys: { 5: [[0.3, 'blind'], [13.8, 'flats', { deep: 1.5 }], [14.14, 'blind']] },
  plain: [['S', 0, 8.6, -1.6, 4.4, 0, 0x5c5f63], ['S', 8.6, null, -1.6, 4.4, 0, 0xcfccc4]],
  panes: [['S', 2.4, 4.8, 0.1, 3, 0.05, SHUTTER], ['S', 5.4, 8.2, 0.1, 3, 0.05, BIG, OFFICE], ['S', 9.1, 13.6, 0.1, 2.9, 0.05, BIG, CAFE, 2]],
  boxes: [['S', 0.4, 1.9, 0, 2.5, 0, 0.12, YOLK], ['S', 0.75, 1.5, 1, 1.9, 0.12, 0.16, 0x31475c], ['S', 2, 2.3, -1.6, 4.2, 0, 0.12, 0x43464a], ['S', 4.9, 5.3, -1.6, 4.2, 0, 0.12, 0x43464a], ['S', 0.3, 8.4, 3.15, 3.95, 0, 0.14, 0x7a7d80], ['S', 2.7, 4.4, 3.35, 3.8, 0.14, 0.2, YOLK], ['S', 8.4, 8.8, -1.6, 4.4, 0, 0.14, 0xdedbd2]],
  cloths: [['S', 9, 13.9, 3.7, 1.8, 0.7, 0xe8e2d2]], sun: true,
  boards: [['S', 5.7, 7.4, 3, 4, 0.22, 'sign', 0.5]],
  pictures: { sign: [160, 94, (g, w, h) => { ground(g, w, h, '#f0b41c'), (g.fillStyle = '#4a3a1a'); for (const [x, y] of [[0.44, 0.28], [0.56, 0.28], [0.44, 0.44], [0.56, 0.44], [0.44, 0.6], [0.56, 0.6], [0.5, 0.74]]) g.beginPath(), g.arc(w * x, h * y, h * 0.06, 0, 7), g.fill(); }] },
  glows: [['S', 1.2, 1, 2, 2.2, 1.8, 0.9]],
};

const SNOW = 0xe9eae8, STONE = 0xcabda6, F2 = (k) => 5.7 + k * 2.95, GLASS = [['S', 0.42, 25.88, 1.5], ['E', 0.32, 15.78, 1.5]];
const arcade = {
  name: 'fokionos-ag-zonis arcade', at: AT, seed: 8435, levels: 7, gf: 5.7, fh: 2.95, back: 1, first: 1, paint: SNOW, slab: [0.3, 0xe4e3de],
  ring: [[-40.7, -7.3, 2], [-41.4, -18.3, 2], [-33.9, -16.8, 2], [-37.5, -20.8, 2], [-39.5, -28.1, 0], [-38.9, -31.4, 1], [-14.5, -27.7, 1], [-14.7, -26.1, 1], [-13, -25.9, 1], [-13.9, -22.4, 1], [-10.5, -21.7, 1], [-13.6, -5.8, 1], [-16.6, -6.1, 1], [-16.9, -2.4, 1], [-44.7, 2, 0]],
  frames: { E: { wall: 10 }, M: { wall: 11 }, V: { wall: 12 }, S: { wall: 13 }, in: { wall: 10, from: [0, -3], to: [16.2, -3] }, end: { wall: 10, from: [16.2, -3], to: [16.2, 0] }, ...sides({ S: 13, E: 10 }, GLASS) },
  storeys: { 10: [[0.2, 'blind'], [15.9, 'flats', { deep: 1.5 }], [16.2, 'blind']], 11: [[3.01, 'blind']], 12: [[3.71, 'blind']], 13: [[0.3, 'blind'], [26, 'flats', { deep: 1.5 }], [28.15, 'blind']] },
  plain: [['V', 0, null, -1.6, 5.7, 0, SNOW], ['S', 0, 10.4, -1.6, 5.7, 0, 0xdccfae], ['S', 10.4, null, -1.6, 5.7, 0, SNOW], ['in', 0, 5.4, -1.6, 5.7, 0, SNOW], ['in', 5.4, 9.2, -1.6, 5.7, 0, 0x8b8a84], ['in', 9.2, null, -1.6, 5.7, 0, STONE], ['end', 0, null, -1.6, 5.7, 0, STONE]],
  panes: [
    ['in', 0.8, 4.8, 3.2, 5.2, 0.05, BIG, OFFICE, 1], ['in', 0.8, 4.8, 0.7, 2.4, 0.05, BIG, OFFICE, 1], ['in', 6.8, 7.8, 0, 3, 0.05, DOOR], ['in', 9.7, 12.2, 3.9, 4.7, 0.05, BIG, OFFICE], ['in', 10.2, 11.7, 0, 2.8, 0.05, DOOR], ['in', 12.8, 15.9, 3.2, 4.7, 0.05, BIG, OFFICE], ['in', 12.8, 15.9, 0.05, 2.8, 0.05, SHOP, OFFICE],
    ['V', 0.5, 3.2, 3.2, 5.2, 0.05, BIG, OFFICE], ['V', 0.5, 3.2, 0.6, 2.4, 0.05, BIG, CAFE], ['S', 11.4, 16.6, 3.6, 5.3, 0.05, BIG, OFFICE, 2], ['S', 18.6, 26.4, 3.6, 5.3, 0.05, BIG, OFFICE, 3], ['S', 12.4, 16.6, 0.9, 2.4, 0.05, BIG, CAFE, 2], ['S', 18.4, 27.4, 0.05, 2.9, 0.05, BIG, CAFE, 3], ['S', 0.8, 9.8, 0.05, 2.7, 0.05, BIG, CAFE, 3]],
  boxes: [
    ...[[0, 0.8], [5.1, 5.9], [9.5, 10.3], [15.3, 16.2]].map(([a, z]) => ['E', a, z, -1.6, 5.25, -0.75, 0.02, 0xc2b5a0]), ['E', 0, 16.2, 5.2, 5.75, -0.6, 0.04, 0xbfae93], ['M', 0, 3.01, 5.2, 5.75, -0.4, 0.03, 0xd8d3c8], ['in', 12.4, 12.7, 0, 5.2, 0, 0.1, 0xb8a888], ['in', 9.4, 16.1, 2.85, 3.1, 0, 0.12, 0x9b8462], ['in', 9.35, 9.5, 0.3, 5, 0.05, 0.17, 0xd9a01e], ['in', 5, 5.35, 3.6, 4.4, 0, 0.4, 0xdcdad4],
    ['S', 1, 9.8, 4, 5, 0, 0.06, 0xd0c096],
    // the glass fence of the café
    ['S', 18, 27.4, -0.4, 0.25, 3.5, 3.6, 0x2a2b2d], ['S', 18, 27.4, 0.25, 0.95, 3.53, 3.57, 0xc9d3d0], ['S', 18, 27.4, 0.95, 1.05, 3.5, 3.6, 0x2a2b2d], ...[18, 20.3, 22.7, 25, 27.35].map((u) => ['S', u, u + 0.1, -0.4, 1.05, 3.48, 3.62, 0x2a2b2d]), ['S', 27.35, 27.42, -0.4, 1, 0.3, 3.5, 0xb9c2c0], ['S', 18, 18.07, -0.4, 1, 0.3, 3.5, 0xb9c2c0],
    // beds with a red kerb before the arcade
    ['E', 0.4, 6.4, -0.4, 0.16, 2, 3.5, 0xa84a3a], ['E', 10.5, 15, -0.4, 0.16, 0.7, 1.7, 0xa84a3a],
  ],
  floors: [['E', [[0, 0], [16.2, 0], [16.2, -3], [0, -3]], 5.65, false, 0xe0ddd4]],
  rails: panels(GLASS, 5, (k) => F2(k) + 0.14, 0x93a9b1, 0.8, 0xe6e8e6),
  cloths: [['S', 18, 27.8, 3.3, 2.6, 0.7, 0xe2dac6], ['S', 11, 17.4, 3.3, 1, 0.3, 0xe2dac6], ['S', 0.4, 10, 3.6, 2.8, 0.9, 0xd9cda8], ['S', 1, 9.6, F2(1) + 2.6, 1.55, 1.2, 0xded8c8], ['S', 1, 8, F2(2) + 2.6, 1.55, 0.6, 0xded8c8], ['S', 18, 24, F2(3) + 2.6, 1.55, 0.7, 0xded8c8], ['E', 1, 8, F2(1) + 2.6, 1.55, 0.7, 0xc9c1b2], ['E', 8.4, 15, F2(2) + 2.6, 1.55, 0.4, 0xc9c1b2]], sun: true,
  hedges: [['E', 0.8, 6.2, 2.4, 1.1], ['E', 1, 6, 3.1, 0.85], ['E', 10.9, 14.7, 1.1, 1.1], ['E', 11.1, 14.6, 1.4, 0.8]],
  boards: [['E', 5.15, 5.85, 0.7, 2.3, 0.05, 'bills'], ['E', 9.55, 10.25, 0.6, 2.2, 0.05, 'bills'], ['E', 15.4, 16.1, 0.8, 2.4, 0.05, 'bills2']],
  pictures: { bills: [80, 180, (g, w, h) => { ground(g, w, h, '#c6b9a4'); [['#b8322e', 0.05], ['#efeae0', 0.3], ['#b8322e', 0.42], ['#d9d4c8', 0.72]].forEach(([c, y]) => { (g.fillStyle = c), g.fillRect(w * 0.1, h * y, w * 0.78, h * 0.24), (g.fillStyle = 'rgba(255,255,255,.6)'), g.fillRect(w * 0.18, h * (y + 0.05), w * 0.5, 4), g.fillRect(w * 0.18, h * (y + 0.1), w * 0.6, 3); }); }],
    bills2: [80, 180, (g, w, h) => { ground(g, w, h, '#c6b9a4'); [['#2f62a8', 0.4], ['#d9a53a', 0.08], ['#efeae0', 0.24], ['#c4502e', 0.68]].forEach(([c, y], k) => { (g.fillStyle = c), g.fillRect(w * (0.05 + 0.12 * (k % 2)), h * y, w * 0.74, h * 0.23); }); }] },
  glows: [['S', 22.5, 1.6, 3.4, 2.3, 1.7, 1], ['S', 5, 1.5, 3.2, 2.3, 1.7, 1], ['in', 13, 1.3, 2.8, 1.9, 1.6, 1]],
};

const CREAM = 0xe4d9b9, F3 = (k) => 5 + k * 3.1, SHADES = [3, 8.4, 13.8];
const terrace = {
  name: 'fokionos-ag-zonis cafe', at: AT, seed: 30729, levels: 6, gf: 5, fh: 3.1, back: 1, first: 1, paint: CREAM, slab: [0.3, 0xe2dccb],
  ring: [[10.7, 39.8, 0], [8.9, 31, 1], [26.6, 27.5, 1], [29.7, 40.8, 0], [22.9, 42.7, 2]],
  frames: { N: { wall: 1 }, E: { wall: 2 }, ...Object.assign({}, ...SHADES.map((u, k) => rounded(`p${k}`, 1, u, 5.2, 2.1))) },
  storeys: { 1: [[0.2, 'blind'], [7.8, 'flats', { deep: 1.2 }], [18.04, 'blind']], 2: [[3.8, 'blind'], [13.4, 'flats', { deep: 1.2 }], [13.66, 'blind']] },
  plain: [['N', 0, null, -1.6, 5, 0, 0x4a4038], ['E', 0, null, -1.6, 5, 0, 0xd8ccab]],
  panes: [['N', 0.5, 5.6, 0.05, 2.9, 0.05, BIG, CAFE, 2], ['N', 6.1, 9.6, 0.05, 2.9, 0.05, BIG, CAFE, 1], ['N', 10.2, 14.6, 0.05, 2.9, 0.05, BIG, CAFE, 2], ['N', 16.3, 17.6, 0, 2.7, 0.05, DOOR], ['E', 7.4, 13, 0.05, 2.9, 0.05, BIG, CAFE, 2], ['E', 1, 6, 0.1, 2.8, 0.05, SHUTTER, 0, 2]],
  boxes: [['N', 0, 18.04, 3.9, 5, 0, 0.06, CREAM], ...[5.7, 9.75, 15.1].map((u) => ['N', u, u + 0.35, -1.6, 3.9, 0, 0.14, 0xcfc3a2]), ...SHADES.map((u) => ['N', u - 0.04, u + 0.04, 0, 3.2, 5.16, 5.24, 0x8a7a62]), ['N', 14.9, 15.5, 1.7, 3.9, 0.14, 0.3, 0x2a1d1b]],
  sweeps: SHADES.map((_, k) => ({ path: about(`p${k}`), col: 0x2b3247, profile: [[0, 2.35], [0, 2.5], [-2.05, 3.15]] })),
  cloths: [['N', 0.1, 9.8, 3.95, 3, 0.9, 0xd8ccac], ['N', 10, 14.7, 3.9, 2.6, 1, 0xcfc4a6], ['E', 7, 13.5, 3.8, 1.6, 0.8, 0xd8ccac]], sun: true,
  hedges: [['N', 0.5, 4.5, 8, 0.75], ['N', 7, 15, 8, 0.75]],
  boards: [...upTo(4).flatMap((k) => [9, 12.2, 15.4].map((u, q) => ['N', u, u + 1.5, F3(k) + 0.95, F3(k) + 2.4, 0.05, (k + q) % 3 ? 'pane' : 'shut', 0.1])), ['N', 14.92, 15.48, 1.75, 3.85, 0.32, 'after', 0.8]],
  pictures: { pane: [90, 90, casement('#e9e4d8', '#c9c0ae', 0.25)], shut: [90, 90, casement('#e9e4d8', '#8d7359', 0.8)], after: [60, 225, (g, w, h) => { ground(g, w, h, '#231718'); [...'AFTER'].forEach((c, k) => says(g, c, w / 2, h * (0.12 + k * 0.19), w, 'plain', 34, '#d8453a')); }] },
  glows: [['N', 3, 2, 3.4, 2.4, 1.6, 0.9], ['N', 8, 2, 3.4, 2.4, 1.6, 0.9], ['N', 12.4, 2, 3.4, 2.4, 1.6, 0.9]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_15': { 8430: market, 8429: bank, 8435: arcade, 30729: terrace } };
