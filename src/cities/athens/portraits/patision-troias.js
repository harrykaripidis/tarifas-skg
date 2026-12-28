// Πατησίων with Τροίας, measured on panoramas of 2022 and 2023 (Mapillary 191027696903343, 249737891002419, 570477861835456, 584121226931869, 186509603753680, 3565101947053136, 118687034147562, 628259995280845, 387129596607493, 1052342322117196) that
// tools/fronts-flat.py straightened. See src/world/portrait.js for what the numbers are. The places that come with the photos of the avenue are 3.4 m too far south: they were found again from the corners of the houses.
import { BIG, CLOTHES, DOOR, ground, says } from './draw.js';

const AT = [-207, -2311];
/** Pictures at k of the size that they are drawn at: all of a corner have to go on one small canvas. The signs, which one reads, stay as they are. */
const smaller = (k, signs, all) => Object.fromEntries(Object.entries(all).map(([name, [w, h, draw]]) => [name, signs.includes(name) ? [w, h, draw] : [Math.round(w * k), Math.round(h * k), (g) => (g.scale(k, k), draw(g, w, h))]]));
const SIGNS = ['popair', 'banner', 'signW', 'signN', 'awning', 'psilika', 'initials', 'chemist', 'kasmir', 'triumph', 'apple', 'thiros'];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const long = (ring, i) => { const [a, b] = [ring[i], ring[(i + 1) % ring.length]]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
const blind = (ring, ...walls) => Object.fromEntries(walls.map((i) => [i, [[long(ring, i), 'blind']]]));
const up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();
const rect = (g, x, y, w, h, col) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const shade = (g, w, h, ...cols) => { const f = g.createLinearGradient(0, 0, w * 0.3, h); cols.forEach((c, k) => f.addColorStop(k / (cols.length - 1), c)), (g.fillStyle = f), g.fillRect(0, 0, w, h); };
/** A window in its frame, n leaves wide; shut: how far each leaf's shutter is down. */
const sash = (n, frame, glass, shut, slat, edge = 7) => (g, w, h) => {
  ground(g, w, h, frame); const d = (w - 2 * edge) / n;
  for (let k = 0; k < n; k++) {
    const x = edge + d * k + 2, W = d - 4, H = h - 2 * edge, s = H * (shut[k % shut.length] || 0), f = g.createLinearGradient(x, 0, x + W * 0.5, h);
    f.addColorStop(0, glass), f.addColorStop(1, '#2b3238'), (g.fillStyle = f), g.fillRect(x, edge, W, H);
    if (s) { rect(g, x, edge, W, s, slat), (g.fillStyle = 'rgba(40,38,34,.28)'); for (let y = edge + 4; y < edge + s; y += 6) g.fillRect(x, y, W, 1.6); }
  }
};
function tags(g, x0, y0, w, h, inks, seed, n, thick = 3) {
  const r = dice(seed); g.lineCap = g.lineJoin = 'round';
  for (let k = 0; k < n; k++) { let x = x0 + (w * (k + 0.2 * r())) / n, y = y0 + h * (0.35 + 0.35 * r()); g.strokeStyle = inks[k % inks.length], g.lineWidth = thick * (0.7 + 0.6 * r()), g.beginPath(), g.moveTo(x, y); for (let q = 0; q < 6; q++) { const X = x + (w / n) * 0.2 * r(), Y = y0 + h * (0.15 + 0.7 * r()); g.quadraticCurveTo(x + 9, Y, X, (y + Y) / 2), (x = X), (y = Y); } g.stroke(); }
}
/** Fat letters that nobody can read. */
function piece(g, x, y, w, h, fill, line, seed) {
  const r = dice(seed), n = Math.max(3, Math.round(w / h / 0.62)), d = w / n; g.lineJoin = g.lineCap = 'round';
  for (let k = 0; k < n; k++) {
    const X = x + d * (k + 0.5), Y = y + h * (0.46 + 0.1 * r()), a = d * (0.56 + 0.1 * r()), b = h * (0.4 + 0.1 * r()), t = 0.25 * (r() - 0.5), pts = up(9, (q) => [[X + a * Math.cos(0.7 * q) * (0.8 + 0.4 * r()) + b * t * Math.sin(0.7 * q), Y + b * Math.sin(0.7 * q) * (0.8 + 0.35 * r())]]);
    g.beginPath(), pts.forEach(([p, q], m) => g[m ? 'lineTo' : 'moveTo'](p, q)), g.closePath(), (g.fillStyle = fill), g.fill(), (g.strokeStyle = line), (g.lineWidth = h * 0.09), g.stroke();
    g.lineWidth = h * 0.08, g.beginPath(), g.moveTo(X - a * 0.2, Y - b * (0.5 * r())), g.lineTo(X + a * (0.35 * r()), Y - b * 0.1 * r()), r() > 0.4 && g.lineTo(X - a * 0.1, Y + b * 0.45), g.stroke(), (g.strokeStyle = 'rgba(255,255,255,.35)'), (g.lineWidth = h * 0.03), g.beginPath(), g.moveTo(X - a * 0.6, Y - b * 0.2), g.lineTo(X - a * 0.4, Y - b * 0.6), g.stroke();
  }
}
const slats = (g, w, h, col, step = 7) => { ground(g, w, h, col), (g.fillStyle = 'rgba(0,0,0,.22)'); for (let y = 0; y < h; y += step) g.fillRect(0, y, w, 2); };
const scrawl = (g, x, y, w, h, n, col, seed) => { const r = dice(seed); (g.fillStyle = col); for (let k = 0; k < n; k++) for (let u = 0; u < 0.96; ) { const l = 0.05 + 0.12 * r(); g.fillRect(x + w * u, y + (h * (k + 0.2)) / n, w * Math.min(l, 1 - u), (h * 0.5) / n), (u += l + 0.03); } };
/** A shop window with n figures in clothes. */
const dummies = (n, back, robes, seed) => (g, w, h) => {
  const r = dice(seed); shade(g, w, h, '#17191b', '#2d2f30', '#1c1e1f'), rect(g, w * 0.25, h * 0.3, w * 0.5, h * 0.58, back);
  (g.fillStyle = '#ffedc4'); for (let k = 0; k < n + 3; k++) g.beginPath(), g.ellipse(w * r(), h * (0.05 + 0.12 * r()), 5, 2.4, 0, 0, 7), g.fill();
  for (let k = 0; k < n; k++) {
    const x = (w * (k + 0.5)) / n + 8 * (r() - 0.5), s = h * (0.62 + 0.05 * r()), y = h * 0.93 - s, p = (pts, col) => ((g.fillStyle = col), g.beginPath(), pts.forEach(([a, b], q) => g[q ? 'lineTo' : 'moveTo'](x + s * a, y + s * b)), g.fill());
    (g.fillStyle = '#b3a99a'), g.beginPath(), g.ellipse(x, y + s * 0.05, s * 0.035, s * 0.05, 0, 0, 7), g.fill(), g.fillRect(x - s * 0.015, y + s * 0.08, s * 0.03, s * 0.06);
    p([[-0.07, 0.48], [0.07, 0.48], [0.065, 0.98], [0.012, 0.98], [0, 0.56], [-0.012, 0.98], [-0.065, 0.98]], k % 2 ? '#3c4654' : '#2a2c30'), p([[-0.09, 0.14], [0.09, 0.14], [0.125, 0.48], [0.09, 0.5], [0.08, 0.54], [-0.08, 0.54], [-0.09, 0.5], [-0.125, 0.48]], robes[k % robes.length]);
  }
  rect(g, 0, h * 0.93, w, h * 0.07, '#5d5a55'), (g.fillStyle = 'rgba(255,255,255,.08)'), g.beginPath(), g.moveTo(w * 0.1, h), g.lineTo(w * 0.35, 0), g.lineTo(w * 0.55, 0), g.lineTo(w * 0.3, h), g.fill(), (g.strokeStyle = '#17181a'), (g.lineWidth = 7), g.strokeRect(0, 0, w, h);
};
/** A balcony from a to z, open at its front and its ends. */
const ledge = (f, a, z, y, d, slab, bar, iron, high = 0.9, thick = 0.2) => ({
  boxes: [[f, a, z, y - thick, y, 0, d, slab], [f, a, z, y + high - 0.02, y + high + 0.04, d - 0.09, d - 0.02, iron], ...[a, z - 0.05].flatMap((u) => [[f, u, u + 0.05, y + high - 0.02, y + high + 0.04, 0, d - 0.05, iron], [f, u, u + 0.05, y + high / 2, y + high / 2 + 0.03, 0, d - 0.05, iron]])],
  rails: [[f, a, z, y, high, d - 0.05, bar, iron]],
});

/* North east: Pop-Air in the old mansion, with its chequered banners */
const CREAM = 0xefe5c8, STONE = 0xf0e9d8, MARBLE = 0xb7b2a9, INK = '#1a1a1c';
const mansionRing = [[15.85, -18.75, 2], [26, -16.9, 2], [26.2, -18, 2], [39, -15.7, 2], [37.6, -8, 2], [34.8, -8.5, 2], [33, 1.3, 1], [12.8, -2.4, 1]];
const W1 = long(mansionRing, 7), S1 = long(mansionRing, 6), PAIRS = [['W', 4.2, 0.27], ['W', 10.3, 0.27], ['S', 3.45, 0.02], ['S', 7.1, 0.02], ['S', 10.8, 0.27], ['S', 15.1, 0.27]];
const chequer = (g, x, y, w, h, n, dark, light) => { rect(g, x, y, w, h, light), (g.fillStyle = dark); const d = w / n; for (let q = 0; q * d < h; q++) for (let k = q % 2; k < n; k += 2) g.fillRect(x + k * d, y + q * d, d + 0.5, Math.min(d, h - q * d) + 0.5); };
const round1 = [['W', 0], ['W'], ['S', null]];
const mansion = {
  name: 'patision-troias mansion', at: AT, seed: 9316, levels: 2, gf: 7.2, fh: 6.1, back: 0, first: 9, paint: CREAM, ring: mansionRing,
  frames: { S: { wall: 6 }, W: { wall: 7 }, B1: { wall: 6, from: [0.3, 1.35], to: [0.3, 0.35] }, B2: { wall: 6, from: [0.3, 0.35], to: [0.3, 1.35] }, B3: { wall: 7, from: [W1 - 0.35, 1.35], to: [W1 - 0.35, 0.35] }, B4: { wall: 7, from: [W1 - 0.35, 0.35], to: [W1 - 0.35, 1.35] } },
  storeys: blind(mansionRing, 0, 1, 5, 6, 7),
  plain: [['W', 0, null, -0.8, 7.2, 0, CREAM], ['S', 0, null, -0.8, 7.2, 0, CREAM]],
  panes: [],
  boxes: [
    // the middle of the front to the avenue and the bay at the end of the side street stand forward
    ['W', 4.1, 11.5, -0.8, 13, 0, 0.25, CREAM], ['S', 10.7, 16.6, -0.8, 13, 0, 0.25, CREAM],
    // the low wing beside it, with a shop of its own
    ['W', -3.4, 0, -0.8, 7.3, -7, 0, CREAM], ['W', -3.45, 0, 7.3, 7.55, -7, 0.18, STONE], ['W', -3.4, 0, 7.55, 8.5, -0.3, 0, STONE], ['W', -3.45, 0, 2.95, 3.15, 0, 0.14, STONE],
    ...PAIRS.flatMap(([f, u, o]) => [0, 0.72].flatMap((d) => [[2.5, 6.3], [7.75, 12]].flatMap(([a, z]) => [[f, u + d, u + d + 0.55, a, z, o, o + 0.12, STONE], [f, u + d - 0.05, u + d + 0.6, z, z + 0.28, o, o + 0.2, STONE]]))),
    ...[6.85, 8.2].flatMap((u) => [[2.5, 6.9], [7.4, 12]].map(([a, z]) => ['W', u, u + 0.55, a, z, 0.25, 0.37, STONE])),
    ['W', 4.9, 10.9, 7.1, 7.36, 0, 1.25, STONE], ...[4.9, 6.8, 8.6, 10.6].map((u) => ['W', u, u + 0.3, 7.36, 8.3, 0.95, 1.25, STONE]), ['W', 4.9, 10.9, 8.24, 8.34, 0.95, 1.25, STONE],
    ['W', 5.5, 10.5, 2.38, 2.56, 0, 0.85, STONE], ['W', 5.5, 10.5, 3.35, 3.45, 0.6, 0.85, STONE], ...[5.5, 7.85, 10.2].map((u) => ['W', u, u + 0.3, 2.56, 3.35, 0.6, 0.85, STONE]),
    // the joints of its plaster and of the marble below: no picture, as those take no shadow
    ...[['W', 0, 4.1], ['W', 11.5, W1], ['S', 0, 3.4], ['S', 8, 10.7], ['S', 16.6, S1], ['W', -3.4, 0]].flatMap(([f, a, z], n) => up(n < 5 ? 20 : 9, (k) => [[f, a, z, (k < 10 ? 2.9 : 3.85) + 0.42 * k, (k < 10 ? 2.93 : 3.88) + 0.42 * k, 0, 0.022, 0xa3977b]])),
    ...[['W', 0, 4.1, 0], ['W', 4.1, 5.8, 0.25], ['W', 10.3, 11.5, 0.25], ['W', 11.5, W1, 0], ['S', 0, 4.35, 0], ['S', 6.55, 10.7, 0], ['S', 10.7, 16.6, 0.25], ['S', 16.6, S1, 0]].flatMap(([f, a, z, o]) => [[f, a, z, -0.8, 2.2, o - 0.02, o + 0.04, MARBLE], ...up(3, (k) => [[f, a, z, 0.3 + 0.55 * k, 0.335 + 0.55 * k, o, o + 0.062, 0x7f7c77]])]),
    // sills and heads of the windows
    ...[['W', 2.8, 0], ['W', 13.1, 0], ['S', 2.4, 0], ['S', 9.25, 0]].flatMap(([f, u, o]) => [[f, u - 0.9, u + 0.9, 8.05, 8.25, o, o + 0.18, STONE], [f, u - 0.95, u + 0.95, 11.1, 11.35, o, o + 0.24, STONE], [f, u - 0.75, u + 0.75, 3.15, 3.32, o, o + 0.15, STONE]]),
    // the marble door to the side street
    ['S', 4.35, 4.75, -0.6, 4.75, 0, 0.32, 0xdcd8cf], ['S', 6.15, 6.55, -0.6, 4.75, 0, 0.32, 0xdcd8cf], ['S', 4.35, 6.55, 4.75, 5.1, 0, 0.34, 0xdcd8cf], ['S', 4.15, 6.75, 5.1, 5.35, 0, 0.6, STONE], ['S', 4, 6.9, -0.6, 0.16, 0, 0.9, 0xd9d5cc],
    // the parapet with its piers
    ['W', 0, W1, 13.25, 14.3, -0.35, 0, STONE], ['S', 0, S1, 13.25, 14.3, -0.35, 0, STONE],
    ...[['W', 0], ['W', 4.3], ['W', 10.3], ['W', W1 - 1.05], ['S', 0.02], ['S', 3.5], ['S', 7.2], ['S', 11], ['S', 15.4], ['S', S1 - 1.1]].flatMap(([f, u]) => [[f, u, u + 1.05, 13.25, 14.75, -0.6, 0.08, STONE], [f, u - 0.06, u + 1.11, 14.75, 14.9, -0.66, 0.14, STONE]]),
    // poles of the banners
    ...[['W', W1 - 0.38], ['S', 0.27]].flatMap(([f, u]) => [2.95, 7.02, 8.1, 12.15].map((y) => [f, u, u + 0.06, y, y + 0.05, 0, 1.45, 0x2a2a2c])),
  ],
  rounds: [['W', 0.5], ['W', 4.8], ['W', 10.8], ['W', W1 - 0.5], ['S', 4], ['S', 7.7], ['S', 11.5], ['S', 15.9]].flatMap(([f, u]) => [[f, u, -0.26, 0.14, 14.9, 15.1, STONE], [f, u, -0.26, 0.32, 15.1, 15.5, STONE], [f, u, -0.26, 0.2, 15.5, 15.65, STONE]]),
  rails: [['W', 5.2, 10.6, 7.36, 0.88, 1.1, 'ornate', 0xe6ddc8], ['W', 5.8, 10.2, 2.56, 0.8, 0.72, 'ornate', 0xe6ddc8], ['W', -3, 13, -0.1, 0.95, 2.7, 'bars', 0x3d3a36]],
  sweeps: [
    { path: round1, col: MARBLE, profile: [[0, 2.2], [0.3, 2.24], [0.34, 2.46], [0, 2.52]] },
    { path: round1, col: STONE, profile: [[0, 6.62], [0.3, 6.7], [0.36, 6.95], [0.48, 7.02], [0.48, 7.3], [0, 7.42]] },
    { path: round1, col: STONE, profile: [[0, 12.2], [0.34, 12.32], [0.34, 12.78], [0.95, 12.8], [1, 13.12], [0, 13.28]] },
  ],
  boards: [
    ...[['W', 2.8], ['W', 13.1], ['S', 2.4], ['S', 9.25]].flatMap(([f, u], n) => [[f, u - 0.65, u + 0.65, 3.32, 5.8, 0.06, 'dark', n === 1 ? 0.35 : 0], [f, u - 0.85, u + 0.85, 8.25, 11.1, 0.06, 'teal']]),
    ...[6.22, 9.5].flatMap((u, n) => [['W', u - 0.62, u + 0.62, 3.1, 5.8, 0.28, 'dark', n ? 0.35 : 0], ['W', u - 0.62, u + 0.62, 7.4, 10.8, 0.28, 'teal2']]), ['S', 4.8, 6.1, 8.2, 10.9, 0.06, 'teal2'], ['S', 12.35, 15, 3.1, 5.9, 0.28, 'grid'], ['S', 12.35, 15, 7.9, 11.2, 0.28, 'grid'],
    ['W', 5.6, 10.1, 5.85, 6.62, 0.4, 'popair', 0.25], ['S', 4.75, 6.15, 0.16, 4.75, 0.06, 'door', 0.12],
    ['W', 5.8, 10.3, 0, 2.18, 0.31, 'grille', 0.3], ['W', 2.35, 3.4, 0, 1.95, 0.09, 'hatch', 0.1], ['W', 13.5, 14.5, 0, 1.95, 0.09, 'gap'], ['S', 2, 2.95, 0, 1.95, 0.09, 'gap'], ['S', 9, 9.9, 0.2, 1.95, 0.09, 'gap'], ['S', 12, 13, 0.5, 1.9, 0.34, 'louvre'], ['S', 7.2, 8, 0.6, 1.9, 0.09, 'louvre'],
    ['W', -3, -0.35, 0.1, 2.9, 0.05, 'dolls', 0.6],
    ...['B1', 'B2', 'B3', 'B4'].flatMap((f) => [[f, 0, 0.95, 3, 7, 0, 'banner', 0.1], [f, 0, 0.95, 8.15, 12.15, 0, 'banner', 0.1]]),
  ],
  pictures: smaller(0.7, SIGNS, {
    dark: [76, 146, sash(2, '#d6d1c4', '#4d565c', [0], '#fff')], teal: [100, 168, (g, w, h) => { ground(g, w, h, '#ece4cf'), rect(g, 5, 6, 2, h, '#bdb296'), rect(g, w - 7, 6, 2, h, '#bdb296'), g.translate(w * 0.17, h * 0.07), sash(2, '#cfd3cb', '#86a5a3', [0.12], '#6d8c8b', 5)(g, w * 0.66, h * 0.93); }],
    teal2: [76, 180, sash(2, '#d9d8ce', '#8aa8a6', [0.1], '#6d8c8b')],
    grid: [170, 190, (g, w, h) => { shade(g, w, h, '#6f7f80', '#42494c', '#59656a'), (g.fillStyle = '#c6bfb1'); for (let k = 0; k <= 4; k++) g.fillRect((w * k) / 4 - (k % 2 ? 1.5 : 3), 0, k % 2 ? 3 : 7, h), g.fillRect(0, (h * k) / 4 - 2, w, k === 1 ? 7 : 4); g.fillRect(0, h - 6, w, 6); }],
    popair: [440, 76, (g, w, h) => { ground(g, w, h, '#efe5c8'); for (const [d, c] of [[4, '#8a7f66'], [0, INK]]) { says(g, 'POP', w * 0.21 + d, h * 0.52 + d, w * 0.36, 'plain', h * 0.98, c, 900), rect(g, w * 0.43 + d, h * 0.47 + d, w * 0.12, h * 0.11, c), says(g, 'AIR', w * 0.79 + d, h * 0.52 + d, w * 0.36, 'plain', h * 0.98, c, 900); } (g.fillStyle = '#d8cda9'); for (let x = 4; x < w; x += 9) g.beginPath(), g.arc(x, h * 0.52, 1.5, 0, 7), g.fill(); }],
    door: [110, 330, (g, w, h) => { shade(g, w, h, '#93b1a4', '#7fa092', '#8dac9f'), rect(g, 0, h * 0.3, w, 4, '#4b5552'), chequer(g, 0, h * 0.33, w, h * 0.1, 9, INK, '#eceae4'), says(g, 'POP-AIR', w / 2, h * 0.38, w * 0.94, 'plain', 32, '#c8283a', 900), (g.strokeStyle = '#5a6562'), (g.lineWidth = 5), g.strokeRect(0, 0, w, h); }],
    grille: [360, 175, (g, w, h) => { shade(g, w, h, '#5d6360', '#2e3233', '#444a49'); for (let k = 0; k <= 6; k++) rect(g, (w * k) / 6 - 4, 0, 8, h, '#dcd8cd'); rect(g, 0, 0, w, 8, '#dcd8cd'); (g.strokeStyle = '#17181a'), (g.lineWidth = 2.4); for (let k = 0; k < 6; k++) for (let q = 0; q < 3; q++) { const x = (w * (k + 0.5)) / 6, y = h * (0.2 + 0.29 * q); g.beginPath(), g.ellipse(x, y, 15, 22, 0, 0, 7), g.moveTo(x - 24, y), g.lineTo(x + 24, y), g.moveTo(x, y - 25), g.lineTo(x, y + 25), g.stroke(), g.beginPath(), g.arc(x, y, 7, 0, 7), g.stroke(); } }],
    hatch: [80, 150, (g, w, h) => { ground(g, w, h, '#22272a'), chequer(g, w * 0.12, h * 0.12, w * 0.76, h * 0.34, 4, '#3b4144', '#c9cbc7'), rect(g, w * 0.5, 0, 3, h, '#0f1112'); }], gap: [60, 120, (g, w, h) => { shade(g, w, h, '#1c1e20', '#33383a', '#1e2021'), (g.strokeStyle = '#6f6b62'), (g.lineWidth = 6), g.strokeRect(0, 0, w, h); }],
    louvre: [60, 90, (g, w, h) => { slats(g, w, h, '#8f8e8a', 6), (g.strokeStyle = '#7b7974'), (g.lineWidth = 6), g.strokeRect(0, 0, w, h); }],
    dolls: [250, 260, (g, w, h) => { dummies(4, '#3a3236', ['#b8322e', '#c9543f', '#8f2f45', '#d9cfc0'], 7)(g, w, h), chequer(g, w * 0.42, h * 0.08, w * 0.24, h * 0.3, 5, '#5a2a30', '#b9a48c'); }],
    banner: [70, 300, (g, w, h) => { chequer(g, 0, 0, w, h, 3, INK, '#f0eee9'), g.translate(w / 2, h / 2), g.rotate(-Math.PI / 2); for (const [c, l] of [['#f0eee9', 9], [null, 0]]) c ? ((g.font = '900 60px "Helvetica Neue", Arial, sans-serif'), (g.textAlign = 'center'), (g.textBaseline = 'middle'), (g.strokeStyle = c), (g.lineWidth = l), g.strokeText('POP-AIR', 0, 2, h * 0.86)) : says(g, 'POP-AIR', 0, 2, h * 0.86, 'plain', 60, '#d3283f', 900); }],
  }),
  street: [['clear', 'W', 11.4, 1.8, 1.5, 'tree'], ['mulberry', 'W', 0.6, 2, 0.75], ['mulberry', 'W', 5.8, 2, 0.75], ['mulberry', 'W', 11.4, 2, 0.6]],
  glows: [['W', -1.7, 1.3, 2.8, 2.4, 1.7, 1.3], ['W', 8, 1.3, 3, 1.9, 1.7, 1.2]],
};

/* South east: Γερμανός under flats with grey panels for railings */
const PLASTER = 0xada196, BROWN = 0x8c7767, RIM = 0xcfccc4, PANEL = 0x99958f, Y2 = (k) => 4.5 + 3.15 * k;
const shopRing = [[42, 9.6, 0], [38.1, 29.1, 2], [30.7, 27.6, 2], [32.3, 19.7, 2], [28.2, 18.9, 2], [27.8, 20.9, 2], [20.2, 19.4, 2], [18.7, 26.6, 2], [26.8, 28.2, 2], [25.4, 35.4, 0], [6.1, 31.6, 1], [11.5, 3.5, 1]];
const W2 = long(shopRing, 10), N2 = long(shopRing, 11), LEDGES = [['W', 0.2, 7.3], ['W', 11.3, 18.3], ['W', 21.8, W2 - 0.1], ['N', 8.4, 13.6], ['N', 15.9, 18.7], ['N', 21.7, 26.7]], COLUMNS = [['W', 7.5, 11.1], ['W', 18.5, 21.6], ['N', 13.8, 15.7], ['N', 18.9, 21.5], ['N', 26.9, N2]];
const shopLedges = LEDGES.flatMap(([f, a, z]) => up(5, (k) => [ledge(f, a, z, Y2(k), 1.25, RIM, 'glass', k ? PANEL : 0xb1b5b5, 0.85, 0.32)]));
/** The mark of the shop: a red ring that a bar enters, as on the button of a machine. */
const mark = (g, x, y, r) => { g.strokeStyle = g.fillStyle = '#d2222d', (g.lineWidth = r * 0.46), g.beginPath(), g.arc(x, y, r * 0.76, -0.62, 0.35, true), g.stroke(), g.fillRect(x - r * 0.12, y - r * 0.2, r * 1.12, r * 0.44); };
const germanos = (at, wide) => (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#f1f0f3'), f.addColorStop(0.45, '#e2e2ec'), f.addColorStop(0.75, '#8b8cc4'), f.addColorStop(1, '#4a4a9c'), (g.fillStyle = f), g.fillRect(0, 0, w, h), mark(g, w * at, h * 0.46, h * 0.33), says(g, 'ΓΕΡΜΑΝΟΣ', w * at + h * (0.5 + wide / 2), h * 0.47, h * wide, 'plain', h * 0.44, '#23233f', 800); };
const phones = (g, w, h) => { const r = dice(8); shade(g, w, h, '#50585c', '#7d8587', '#3b4144'); (g.fillStyle = '#f4f3ec'); for (let k = 0; k < 9; k++) g.fillRect(w * r(), h * (0.04 + 0.12 * r()), 34, 4); rect(g, w * 0.06, h * 0.22, w * 0.13, h * 0.44, '#d9dcdc'), rect(g, w * 0.075, h * 0.26, w * 0.1, h * 0.34, '#2a3038'), rect(g, w * 0.05, h * 0.72, w * 0.2, h * 0.28, '#dcdcd8'); rect(g, w * 0.62, h * 0.16, w * 0.2, h * 0.2, '#1d5a62'), scrawl(g, w * 0.64, h * 0.18, w * 0.16, h * 0.15, 3, '#d8e8e4', 4); (g.fillStyle = '#8fc4d8'), g.beginPath(), g.ellipse(w * 0.76, h * 0.55, w * 0.11, h * 0.09, 0, 0, 7), g.fill(), (g.fillStyle = '#e8c13a'), g.beginPath(), g.ellipse(w * 0.7, h * 0.52, w * 0.05, h * 0.07, 0, 0, 7), g.fill(), (g.fillStyle = '#d23a34'), g.beginPath(), g.ellipse(w * 0.77, h * 0.55, w * 0.045, h * 0.04, 0, 0, 7), g.fill(); (g.fillStyle = '#24282c'); for (const x of [0, 0.27, 0.45, 0.52, 0.985]) g.fillRect(w * x, 0, w * 0.015, h); g.fillRect(0, h * 0.1, w, 4); };
const flats = {
  name: 'patision-troias germanos', at: AT, seed: 14970, levels: 7, gf: 4.5, fh: 3.15, back: 1, first: 9, paint: PLASTER, worn: 0.45, ring: shopRing,
  frames: { W: { wall: 10 }, N: { wall: 11 } }, storeys: { 10: [[W2, 'blind']], 11: [[8.2, 'flats'], [N2, 'blind']] }, flats: { rail: 'glass', iron: PANEL, cloth: false },
  plain: [['W', 0, 8.2, -0.8, 4.5, 0, 0x3a3c40], ['W', 8.2, null, -0.8, 4.5, 0, 0x232426], ['N', 26.9, null, -0.8, 4.5, 0, 0x3a3c40], ['N', 22.4, 26.9, -0.8, 4.5, 0, 0xcfc3a4], ['N', 0, 22.4, -0.8, 4.5, 0, 0x8f8273]],
  panes: [['N', 20.3, 22.1, 0, 2.7, 0.05, DOOR], ['W', 15.9, 18.4, 0.3, 3, 0.04, BIG, 1]],
  boxes: [
    ...shopLedges.flatMap((l) => l.boxes),
    // brown piers beside the windows, and the white lines of the floors at the corner
    ...COLUMNS.flatMap(([f, a, z]) => (f === 'N' && a > 26 ? up(5, (k) => [[f, a, z, Y2(k + 1) - 0.14, Y2(k + 1) + 0.08, 0, 0.06, 0xd8d3c8]]) : [[f, a, a + 0.6, 4.5, 20.2, 0, 0.1, BROWN], [f, z - 0.45, z, 4.5, 20.2, 0, 0.1, 0xa89c90]])),
    ...COLUMNS.flatMap(([f, a, z]) => up(5, (k) => [[f, (a + z) / 2 - 1, (a + z) / 2 + 1, Y2(k) + 0.82, Y2(k) + 0.92, 0, 0.16, RIM]])),
    ['W', 0, W2, 20.1, 20.4, 0, 1.5, 0xc9c5bc], ['N', 8.2, N2 + 1.5, 20.1, 20.4, 0, 1.5, 0xc9c5bc],
    // the white frame and the long sign
    ['W', -0.02, 0.7, -0.6, 3.75, 0, 0.16, 0xdedee2], ['W', 7.4, 8.15, -0.6, 4.3, 0, 0.2, 0xdedee2], ['W', 0, 7.6, 2.55, 3.75, 0, 0.45, 0xe4e4ea], ['N', 26.95, N2 + 0.45, 2.55, 3.75, 0, 0.45, 0xe4e4ea], ['N', 30.3, N2 + 0.02, -0.6, 2.6, 0, 0.16, 0xdedee2], ['N', 26.9, 27.35, -0.6, 2.6, 0, 0.12, 0xdedee2],
    ['W', 0.1, 7.4, 4.05, 4.18, 0, 0.9, 0x5d6d74], ['W', 10.95, 12.4, -0.6, 3.6, 0, 0.14, 0xd9d8d8], ['W', 8.3, 18.5, 3.05, 3.15, 0, 0.7, 0x33353a], ['W', 18.7, 22.5, 4.2, 4.3, 0, 0.12, 0xc7a93e], ['W', 18.55, 18.75, -0.6, 4.3, 0, 0.14, 0x17181a], ['W', 22.4, 22.6, -0.6, 4.3, 0, 0.14, 0x17181a],
    ...[23.1, 24, 24.9, 25.8].map((u) => ['N', u, u + 0.75, 3.35, 3.9, 0, 0.35, 0xc9c9c4]), ['N', 22.3, 22.75, -0.6, 4.3, 0, 0.12, 0x8d5a42], ['N', 13.9, 14.2, -0.6, 4.3, 0, 0.12, 0x9d9184], ['N', 16.9, 17.2, -0.6, 4.3, 0, 0.12, 0x9d9184],
  ],
  cloths: [['W', 11.5, 14.8, Y2(3) + 2.75, 1.3, 1.1, 0xc9ab95, 0.06], ['W', 14.9, 18.1, Y2(3) + 2.75, 1.3, 1.1, 0xc9ab95, 0.06], ['W', 22, 28, Y2(1) + 2.8, 1.2, 0.8, 0xcfc8ba, 0.06], ['N', 8.6, 13.4, Y2(2) + 2.8, 1.2, 0.8, 0xbdb5a6, 0.06]],
  rails: [...shopLedges.flatMap((l) => l.rails), ['W', 0, W2, 20.4, 0.9, 1.3, 'bars', 0xb9b9b6], ['N', 8.2, N2 + 1.3, 20.4, 0.9, 1.3, 'bars', 0xb9b9b6]],
  hedges: [],
  boards: [
    ...LEDGES.flatMap(([f, a, z], n) => up(5, (k) => (z - a < 4 ? [0.5] : [0.24, 0.72]).map((t, q) => [f, a + (z - a) * t - 0.75, a + (z - a) * t + 0.75, Y2(k) + 0.03, Y2(k) + 2.35, 0.05, (n + k + q) % 3 ? 'door' : 'open', (3 * n + 2 * k + q) % 8 === 1 ? 0.45 : 0]))),
    ...COLUMNS.flatMap(([f, a, z], n) => up(5, (k) => [[f, (a + z) / 2 - 0.9, (a + z) / 2 + 0.9, Y2(k) + 0.92, Y2(k) + 2.4, 0.05, ['pane', 'green', 'pane', 'grey'][(2 * n + 3 * k) % 4], (n + k) % 6 === 2 ? 0.4 : 0]])),
    ['W', -0.1, 7.6, 2.57, 3.73, 0.47, 'signW', 0.55], ['N', 26.95, N2 + 0.42, 2.57, 3.73, 0.47, 'signN', 0.55], ['W', 0.72, 7.38, 0, 2.52, 0.06, 'phones', 0.6], ['N', 27.35, 30.3, 0, 2.52, 0.06, 'mint'],
    ['W', 8.25, 10.9, 0, 3, 0.05, 'blue'], ['W', 12.45, 15.6, 0, 3, 0.05, 'smoke'], ['W', 8.3, 15.7, 3.25, 4.2, 0.05, 'beauty', 0.12], ['W', 15.8, 18.5, 3.2, 3.75, 0.05, 'chemist', 0.3], ['W', 19.2, 22, 3.25, 3.75, 0.16, 'optic', 0.35], ['W', 19.3, 21.9, 0.1, 2.9, 0.05, 'specs', 0.3], ['W', 22.8, 28.4, 0, 3.4, 0.05, 'shut'],
    ['N', 22.8, 26.7, 0.2, 2.3, 0.04, 'wall'], ['N', 17.3, 20, 0.1, 2.7, 0.05, 'glaze', 0.15], ['N', 14.3, 16.8, 0, 2.7, 0.05, 'red'], ['N', 10.6, 13.7, 0, 2.7, 0.05, 'shut'], ['N', 5.4, 10, 0, 2.7, 0.05, 'shut'], ['N', 0.6, 4.6, 0, 2.7, 0.05, 'red'],
  ],
  pictures: smaller(0.62, SIGNS, {
    door: [84, 126, sash(1, '#dddbd5', '#66727a', [0.9], '#a59e93')], open: [84, 126, sash(2, '#dddbd5', '#66727a', [0.15, 0.4], '#a59e93')], pane: [100, 82, sash(3, '#dcdad4', '#7c8d99', [0.12], '#b9b5a9')], green: [100, 82, sash(2, '#dcdad4', '#6f8078', [0.95, 0.6], '#6f9a84')], grey: [100, 82, sash(2, '#dcdad4', '#77858f', [0.95], '#9d978c')],
    signW: [700, 104, germanos(0.28, 3.1)], signN: [420, 106, germanos(0.14, 2.85)], phones: [560, 210, phones],
    mint: [260, 220, (g, w, h) => { slats(g, w, h, '#4b4d4e'), piece(g, w * 0.05, h * 0.36, w * 0.78, h * 0.42, '#9fc9bd', '#17191b', 29), tags(g, w * 0.7, h * 0.05, w * 0.28, h * 0.25, ['#b8a73c'], 3, 1, 4); }],
    blue: [230, 250, (g, w, h) => { slats(g, w, h, '#474a50'), piece(g, w * 0.06, h * 0.12, w * 0.88, h * 0.46, '#7f8fc0', '#e4e4e6', 31); for (let k = 0; k < 14; k++) rect(g, w * (0.1 + 0.058 * k), h * 0.5, 6, h * (0.12 + 0.2 * ((k * 7) % 5) / 5), '#dcdcde'); }],
    smoke: [250, 240, (g, w, h) => { slats(g, w, h, '#2a2b2d'), piece(g, w * 0.08, h * 0.24, w * 0.8, h * 0.36, '#3a3b3e', '#a9a9ab', 57), tags(g, w * 0.1, h * 0.68, w * 0.7, h * 0.22, ['#8f8f92'], 12, 3, 3); }],
    beauty: [560, 70, (g, w, h) => { ground(g, w, h, '#1b1b1d'), rect(g, w * 0.09, 4, w * 0.12, h - 8, '#2c2d31'), rect(g, w * 0.135, h * 0.14, 9, 26, '#d53a3a'), rect(g, w * 0.13, h * 0.28, 18, 8, '#e9e9ea'), rect(g, w * 0.38, h * 0.36, w * 0.13, h * 0.36, '#d9d9d8'), says(g, 'BEAUTY PRODUCTS', w * 0.78, h * 0.4, w * 0.3, 'plain', 15, '#c6c6c8', 500); }],
    chemist: [270, 55, (g, w, h) => { ground(g, w, h, '#3c4440'), says(g, 'φαρμακείο', w / 2, h * 0.5, w * 0.86, 'soft', 38, '#c3c8c4'); }], optic: [270, 48, (g, w, h) => { ground(g, w, h, '#d9dadb'), says(g, 'οπτικά', w * 0.3, h * 0.5, w * 0.4, 'plain', 27, '#c08a35', 600), scrawl(g, w * 0.55, h * 0.2, w * 0.38, h * 0.7, 1, '#3a3c44', 5); }],
    specs: [250, 270, (g, w, h) => { shade(g, w, h, '#1c1d20', '#2b2d31', '#17181a'), rect(g, w * 0.3, h * 0.3, w * 0.62, h * 0.55, '#aebfcc'); (g.fillStyle = '#8aa0b2'); for (let y = 0; y < 9; y++) for (let x = y % 2; x < 16; x += 2) g.fillRect(w * 0.3 + x * 9.6, h * 0.3 + y * 16, 6, 9); (g.fillStyle = '#26282c'), g.beginPath(), g.ellipse(w * 0.6, h * 0.55, 26, 34, 0, 0, 7), g.fill(), (g.fillStyle = '#e8d9c8'), g.beginPath(), g.ellipse(w * 0.6, h * 0.57, 16, 24, 0, 0, 7), g.fill(), rect(g, w * 0.5, h * 0.53, w * 0.09, 10, INK), rect(g, w * 0.61, h * 0.53, w * 0.09, 10, INK), rect(g, w * 0.05, h * 0.2, w * 0.18, h * 0.5, '#b8302c'), scrawl(g, w * 0.07, h * 0.24, w * 0.13, h * 0.4, 5, '#f0d25a', 6); }],
    shut: [300, 180, (g, w, h) => { slats(g, w, h, '#3d3b3a'), tags(g, w * 0.08, h * 0.35, w * 0.8, h * 0.5, ['#a9a7a3', '#6b6966'], 41, 3, 4); }], red: [200, 180, (g, w, h) => { slats(g, w, h, '#7c2320'), rect(g, 0, 0, w, 12, '#5b1a18'); }],
    wall: [340, 184, (g, w, h) => { ground(g, w, h, '#cfc3a4'), piece(g, w * 0.14, h * 0.24, w * 0.6, h * 0.5, '#58b06a', '#20352a', 71), tags(g, w * 0.02, h * 0.1, w * 0.95, h * 0.3, ['#7b4f9a', '#c96aa0'], 9, 4, 3), rect(g, 0, h * 0.88, w, h * 0.12, '#a99d83'); }],
    glaze: [240, 230, (g, w, h) => { shade(g, w, h, '#66716a', '#8d978c', '#4f5853'); rect(g, w * 0.4, h * 0.36, 16, 20, '#d9b93a'), (g.fillStyle = '#c4bfb0'); for (const x of [0, 0.33, 0.66, 0.97]) g.fillRect(w * x, 0, 7, h); g.fillRect(0, h * 0.22, w, 6); }],
  }),
  street: [['mulberry', 'W', 13.5, 2.2, 1], ...[2, 4.6, 7.8, 10.8, 16.4, 19.2, 22].map((u) => ['bollard', 'W', u, 2.7])],
  glows: [['W', 4, 1.4, 3.2, 2.2, 2.2, 2.5], ['W', 20.5, 1.3, 2.4, 1.6, 1.6, 1.5]],
};

/* South west: Rodolfo Valentino under the white flats */
const WHITE = 0xf4f1e8, COAL = 0x2b2c30, Y3 = (k) => 4.6 + 3.05 * k;
const whiteRing = [[-54.9, -8.4, 1], [-16.9, -1.5, 1], [-19, 9.8, 2], [-57, 2.9, 2]], N3 = long(whiteRing, 0), E3 = long(whiteRing, 1);
const whiteLedges = up(5, (k) => [ledge('E', 0, E3 - 0.75, Y3(k), 1, 0xe6e5e0, 'bars', 0x55565a, 0.85, 0.16), ledge('N', 1.2, 6.4, Y3(k), 1, 0xe6e5e0, 'bars', 0x55565a, 0.85, 0.16)]);
const awning = (g, w, h) => {
  ground(g, w, h, '#d9d8d4'), (g.fillStyle = '#2f2f33'); for (let x = 0; x < w; x += 13) g.fillRect(x, 0, 6.5, h);
  (g.strokeStyle = '#8e2430'), (g.lineWidth = 5), (g.lineCap = g.lineJoin = 'round'); g.beginPath(), g.moveTo(w * 0.42, h * 0.55), g.lineTo(w * 0.42, h * 0.12), g.bezierCurveTo(w * 0.52, h * 0.06, w * 0.52, h * 0.34, w * 0.42, h * 0.33), g.lineTo(w * 0.5, h * 0.55), g.lineTo(w * 0.6, h * 0.1), g.moveTo(w * 0.49, h * 0.16), g.lineTo(w * 0.53, h * 0.52), g.stroke();
  says(g, 'Rodolfo Valentino', w / 2, h * 0.79, w * 0.82, 'brush', h * 0.24, '#8e2430');
};
const white = {
  name: 'patision-troias valentino', at: AT, seed: 29215, levels: 7, gf: 4.6, fh: 3.05, back: 1, first: 1, paint: WHITE, ring: whiteRing,
  frames: { N: { wall: 0 }, E: { wall: 1 } }, storeys: { 0: [[7, 'blind'], [N3, 'flats']], 1: [[E3, 'blind']] }, flats: { rail: 'bars', iron: 0x6d6e72, cloth: false },
  plain: [['E', 0, 5, -0.8, 4.6, 0, 0x5e5148], ['E', 5, null, -0.8, 4.6, 0, COAL], ['N', 0, 7.6, -0.8, 4.6, 0, COAL], ['N', 7.6, null, -0.8, 4.6, 0, 0xb9b6ae]],
  panes: [['N', 9, 10.8, 0, 2.7, 0.05, DOOR]],
  boxes: [
    ...whiteLedges.flatMap((l) => l.boxes), ['E', 0, E3 + 0.6, 19.7, 19.95, 0, 1.5, 0xe6e5e0], ['N', -1.5, 7, 19.7, 19.95, 0, 0.6, 0xe6e5e0], ['E', 0, E3 + 0.2, 4.3, 4.6, 0, 1.25, 0xdcdbd6],
    ['E', 4.95, 5.55, -0.6, 4.2, 0, 0.16, 0x35363b], ['E', 7.9, 8.6, -0.6, 4.2, 0, 0.16, 0x35363b], ['E', 10.75, E3 + 0.02, -0.6, 4.2, 0, 0.16, 0x35363b], ['E', 5.5, 10.8, 2.95, 3.3, 0, 0.12, 0x1d1e21], ['E', 0, 0.3, -0.6, 4.2, 0, 0.14, 0x74655a], ['E', 4.6, 4.95, -0.6, 4.2, 0, 0.14, 0x74655a], ['E', 2.3, 2.7, -0.6, 4.2, 0, 0.14, 0x74655a],
    ['E', 8.1, 8.75, Y3(1) + 1.75, Y3(1) + 2.3, 0, 0.4, 0xcfcfca], ['E', 4.9, 5.55, Y3(3) + 1.75, Y3(3) + 2.3, 0, 0.4, 0xcfcfca], ['E', 8.1, 8.75, Y3(0) + 0.1, Y3(0) + 0.65, 0, 0.4, 0xcfcfca],
    ['N', 7.5, 7.9, -0.6, 4.2, 0, 0.1, 0x8d8a83], ['N', 7.9, N3, 3.1, 3.3, 0, 0.12, 0x9c9992],
  ],
  cloths: [['E', 4.95, 8.25, 4.25, 1.65, 1.15, 0x8b8a88], ['E', 8.35, E3 + 0.6, 4.25, 1.65, 1.15, 0x8b8a88], ['E', -1.2, 2.3, 4.15, 1.4, 1, 0x6f625b], ['E', 2.5, 4.85, 4.15, 1.4, 1, 0x94706a], ['E', 0.3, 5.4, Y3(3) + 2.7, 1.2, 0.7, 0x8d8579, 0.06]],
  rails: [...whiteLedges.flatMap((l) => l.rails), ['E', 0, E3 + 0.4, 19.95, 0.9, 1.3, 'bars', 0x4a4b4f], ['E', 0, 6.6, 0.12, 0.95, 4.3, 'bars', 0x3d3a36]],
  boards: [
    ...up(5, (k) => [0.75, 3.7, 6.5, 9.2].map((u, n) => ['E', u, u + 1.35, Y3(k) + 0.03, Y3(k) + 2.3, 0.05, (3 * n + k) % 5 === 2 ? 'open' : 'door', (n + 2 * k) % 7 === 3 ? 0.45 : 0])), ...up(5, (k) => [2.2, 4.6].map((u, n) => ['N', u, u + 1.2, Y3(k) + 0.03, Y3(k) + 2.3, 0.05, (n + k) % 3 ? 'door' : 'open'])),
    ['E', 5.05, 8.15, 3.12, 4.2, 0, 'awning', 0.08, 'cloth'], ['E', 8.45, E3 + 0.5, 3.12, 4.2, 0, 'awning', 0.08, 'cloth'], ['E', 5.55, 7.9, 0.15, 2.95, 0.06, 'shoes', 0.6], ['E', 8.6, 10.75, 0.15, 2.95, 0.06, 'suits', 0.6], ['E', 0.35, 2.25, 0.1, 2.9, 0.05, 'brown', 0.4], ['E', 2.75, 4.55, 0.1, 2.9, 0.05, 'mask'], ['E', -0.7, 1.8, 3.3, 3.95, 0, 'triumph', 0.08, 'cloth'], ['E', 2.75, 4.6, 3.35, 3.95, 0, 'apple', 0.08, 'cloth'],
    ['N', 0.6, 4, 0.2, 2.95, 0.05, 'suits', 0.5], ['N', 4.6, 7.2, 0.1, 2.95, 0.05, 'steel'], ['N', 11.6, 15.6, 0, 2.9, 0.05, 'steel'], ['N', 16.4, 20, 0, 2.9, 0.05, 'steel2'], ['N', 21.5, 25.5, 0, 2.9, 0.05, 'steel'], ['N', 27, 31, 0, 2.9, 0.05, 'steel2'], ['N', 32, 36.5, 0, 2.9, 0.05, 'steel'],
  ],
  pictures: smaller(0.7, SIGNS, {
    door: [80, 126, sash(1, '#e6e5e0', '#66727a', [0.93], '#8f857a')], open: [80, 126, sash(2, '#e6e5e0', '#66727a', [0.15, 0.3], '#8f857a')], awning: [330, 150, awning],
    shoes: [240, 270, (g, w, h) => { dummies(2, '#514c46', ['#33415c', '#b9b2a4'], 19)(g, w, h); for (let k = 0; k < 6; k++) (g.fillStyle = ['#2a1f1a', '#6b4a33', '#17181a'][k % 3]), g.beginPath(), g.ellipse(w * (0.12 + 0.15 * k), h * 0.9, 13, 5, 0, 0, 7), g.fill(); }], suits: [240, 270, dummies(3, '#5e5b56', ['#2f3542', '#cfd2d3', '#5b4638'], 43)],
    brown: [190, 270, (g, w, h) => { dummies(2, '#7d4a3a', ['#c9b9a4', '#8a4a44'], 61)(g, w, h), (g.strokeStyle = 'rgba(150,140,130,.35)'), (g.lineWidth = 1), g.beginPath(); for (let x = -h; x < w; x += 9) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(); }],
    mask: [180, 270, (g, w, h) => { slats(g, w, h, '#56713f'), (g.fillStyle = '#c9c9c4'), g.beginPath(), g.ellipse(w * 0.5, h * 0.48, w * 0.36, h * 0.3, 0, 0, 7), g.fill(), (g.strokeStyle = '#23262a'), (g.lineWidth = 6), g.beginPath(), g.moveTo(w * 0.25, h * 0.36), g.lineTo(w * 0.47, h * 0.42), g.moveTo(w * 0.75, h * 0.36), g.lineTo(w * 0.53, h * 0.42), g.moveTo(w * 0.5, h * 0.42), g.lineTo(w * 0.5, h * 0.5), g.stroke(); }],
    triumph: [280, 72, (g, w, h) => { ground(g, w, h, '#6f625b'), says(g, 'Triumph', w / 2, h * 0.5, w * 0.92, 'brush', h * 0.72, '#a3303a'); }], apple: [200, 65, (g, w, h) => { ground(g, w, h, '#94706a'), says(g, 'APPLE', w / 2, h * 0.5, w * 0.9, 'didot', h * 0.68, '#4a3634'); }],
    steel: [260, 180, (g, w, h) => { slats(g, w, h, '#83827e'), tags(g, w * 0.06, h * 0.25, w * 0.85, h * 0.6, ['#33353a', '#6d3f56'], 77, 4, 4); }], steel2: [240, 180, (g, w, h) => { slats(g, w, h, '#6b7076'), piece(g, w * 0.12, h * 0.36, w * 0.7, h * 0.4, '#c4c5c4', '#2a2c30', 83); }],
  }),
  street: [['clear', 'E', 1.9, 5, 3, 'tree'], ['mulberry', 'E', 1.9, 3.6, 1.3], ...[8.4, 9.9, 11.3].map((u) => ['bollard', 'E', u, 4.3])],
  glows: [['E', 6.8, 1.4, 2.8, 2.2, 2, 1.7], ['E', 9.7, 1.4, 2.8, 2.2, 2, 1.7], ['E', 2.4, 1.3, 2.6, 2, 1.6, 1.1]],
};

/* North west: the worn beige flats, pulled back 3 m from where the map has them, as the side street is wider than there */
const SAND = 0xc2ad97, IRONS = 0xb3b0a8, SLAB = 0x8b8175, Y4 = (k) => 4.45 + 3.1 * k;
const sandRing = [[-26.9, -35.9, 0], [-11.1, -32.8, 1], [-15.8, -9.05, 1], [-31.65, -12.15, 0]], E4 = long(sandRing, 1), S4 = long(sandRing, 2), BAYS = [['E', 3.5, 7.9], ['E', 9.1, 15], ['E', 16.5, 20.4], ['S', 1.9, 10.4]], WINS = [['E', 1.3, 3.1], ['E', 21.4, 23.4], ['S', S4 - 3.7, S4 - 1.9]];
const sandLedges = BAYS.flatMap(([f, a, z]) => up(3, (k) => [ledge(f, a, z, Y4(k + 1), 1.2, SLAB, 'ornate', IRONS, 0.85, 0.24)]));
const sand = {
  name: 'patision-troias minimarket', at: AT, seed: 20028, levels: 6, gf: 4.45, fh: 3.1, back: 1, first: 9, paint: SAND, worn: 0.4, ring: sandRing,
  frames: { E: { wall: 1 }, S: { wall: 2 } }, storeys: { 1: [[3.5, 'blind'], [7.9, 'blind', { tint: 0xa19080 }], [9.1, 'blind'], [15, 'blind', { tint: 0xa19080 }], [16.5, 'blind'], [20.4, 'blind', { tint: 0xa19080 }], [E4, 'blind']], 2: [[1.9, 'blind'], [10.4, 'blind', { tint: 0xa19080 }], [S4, 'blind']] },
  plain: [['E', 0, 14.6, -0.8, 4.45, 0, 0x242426], ['E', 14.6, 17.7, -0.8, 4.45, 0, 0xb39f88], ['E', 17.7, null, -0.8, 4.45, 0, 0xa79a8b], ['S', 0, 6, -0.8, 4.45, 0, 0xb9aa90, 0.7], ['S', 6, null, -0.8, 4.45, 0, 0x4a4845]],
  panes: [['E', 15.2, 17.2, 0, 2.9, 0.05, DOOR], ['S', S4 - 5.2, S4 - 0.7, 0.4, 2.9, 0.04, BIG, CLOTHES, 2]],
  boxes: [
    ...sandLedges.flatMap((l) => l.boxes),
    // the canopy that is the first balcony as well
    ['E', 0, E4, 4.15, 4.45, 0, 1.45, 0x77716a], ['S', S4 - 9, S4 + 1.45, 4.15, 4.45, 0, 1.45, 0x77716a],
    ...WINS.flatMap(([f, a, z]) => up(4, (k) => [[f, a - 0.1, z + 0.1, Y4(k) + 0.8, Y4(k) + 0.92, 0, 0.16, 0xc3b7a5]])), ['E', 0, E4 + 0.4, 16.85, 17.1, 0, 0.5, 0x8d8376], ['S', 1.4, S4 + 0.5, 16.85, 17.1, 0, 0.5, 0x8d8376],
    ...[[0, 0.6], [4.6, 5.2], [8.9, 9.5], [14.1, 14.7]].map(([a, z]) => ['E', a, z, -0.6, 4.1, 0, 0.18, 0x19191b]), ['E', 0.6, 14.1, 3.2, 4.1, 0, 0.14, 0x1c1c1e], ['E', 0.6, 14.1, -0.6, 0.35, 0, 0.12, 0x2b2b2d], ['S', S4 - 0.7, S4 + 0.02, -0.6, 4.1, 0, 0.18, 0x19191b],
    ['E', 14.7, 15.15, -0.6, 3.6, 0, 0.12, 0xc3ab95], ['E', 17.25, 17.7, -0.6, 3.6, 0, 0.12, 0xc3ab95], ['E', 15.15, 17.25, 2.95, 3.6, 0, 0.12, 0xc3ab95], ['E', 20.85, 21.15, -0.6, 4.1, 0, 0.14, 0x9b9085],
    ['E', 7.9, 8.6, Y4(0) + 1.7, Y4(0) + 2.25, 0, 0.4, 0xcfcfca], ['E', 11.8, 12.5, Y4(1) + 2, Y4(1) + 2.55, 0, 0.4, 0xcfcfca], ['E', 12.6, 13.3, Y4(1) + 2, Y4(1) + 2.55, 0, 0.4, 0xcfcfca], ['E', 11.4, 12.1, Y4(2) + 2, Y4(2) + 2.55, 0, 0.4, 0xcfcfca],
    // what hangs before the mini market, and its blue cooler of ice cream
    ['E', 23.75, 24.05, 0.9, 2.5, 0.05, 0.5, 0xb03a34], ['E', 23.2, 23.7, 0, 0.95, 0.4, 0.9, 0x2f7fc4],
  ],
  cloths: [['E', 17.8, 24, 4.1, 1.7, 0.95, 0x7d7186], ['E', 0.1, 4.8, 4.1, 1.5, 1, 0xb5a892], ['E', 9.3, 14.8, Y4(1) + 2.7, 1.1, 0.25, 0xb3a98f, 0.06]],
  rails: [...sandLedges.flatMap((l) => l.rails), ...BAYS.map(([f, a, z]) => [f, a, z, Y4(0), 0.85, 1.35, 'ornate', IRONS]), ['E', 0, E4, 17.1, 0.9, 0.3, 'bars', 0xbdbbb4], ['S', 1.4, S4, 17.1, 0.9, 0.3, 'bars', 0xbdbbb4], ['E', 11.4, 24, 0.12, 0.95, 4.3, 'bars', 0x3d3a36]],
  boards: [
    ...BAYS.flatMap(([f, a, z], n) => up(4, (k) => (z - a < 4.2 ? [0.5] : z - a < 6 ? [0.25, 0.75] : [0.15, 0.5, 0.85]).map((t, q) => [f, a + (z - a) * t - 0.7, a + (z - a) * t + 0.7, Y4(k) + 0.03, Y4(k) + 2.35, 0.05, (n + k + q) % 2 ? 'door' : 'open', (2 * n + 3 * k + q) % 7 === 2 ? 0.45 : 0]))),
    ...WINS.flatMap(([f, a, z], n) => up(4, (k) => [[f, a, z, Y4(k) + 0.92, Y4(k) + 2.3, 0.05, (n + k) % 3 ? 'shut' : 'pane', n + k === 3 ? 0.4 : 0]])),
    ['E', 0.62, 4.58, 0.36, 3.18, 0.06, 'glass', 0.45], ['E', 5.22, 8.88, 0.36, 3.18, 0.06, 'clothes', 0.55], ['E', 9.52, 14.08, 0.36, 3.18, 0.06, 'glass', 0.45], ['E', 9.4, 12.1, 3.1, 3.95, 1.3, 'initials', 0.15], ['E', 1, 4, 3.25, 3.85, 0, 'kasmir', 0, 'cloth'],
    ['E', 17.85, 20.8, 0, 3.05, 0.05, 'blue'], ['E', 21.2, 23.7, 0.05, 2.55, 0.05, 'market', 0.6], ['E', 21.1, 24.1, 2.6, 3.1, 0.12, 'psilika', 0.45], ['S', S4 - 9.4, S4 - 5.7, 0, 3, 0.05, 'dark'], ['S', 0.4, 5.6, 0.1, 2.1, 0.04, 'scribble'],
  ],
  pictures: smaller(0.7, SIGNS, {
    door: [80, 126, sash(1, '#cfc9bd', '#5e6970', [0.9], '#9a9184')], open: [80, 126, sash(2, '#cfc9bd', '#5e6970', [0.12, 0.35], '#9a9184')], shut: [100, 80, sash(1, '#c9bfae', '#66717a', [0.96], '#a39d90')], pane: [100, 80, sash(2, '#d4cfc4', '#7e93a2', [0.2, 0.05], '#a39d90')],
    glass: [330, 230, (g, w, h) => { shade(g, w, h, '#1a1b1d', '#3c4042', '#202122'); const r = dice(27); for (let k = 0; k < 8; k++) rect(g, w * (0.05 + 0.115 * k), h * (0.42 + 0.1 * r()), w * 0.08, h * 0.4, ['#5a5f66', '#8a8378', '#39404c', '#a7a196'][k % 4]); (g.fillStyle = '#ffedc4'); for (let k = 0; k < 7; k++) g.beginPath(), g.ellipse(w * r(), h * 0.1, 6, 2.5, 0, 0, 7), g.fill(); rect(g, 0, h * 0.9, w, h * 0.1, '#77736c'); }],
    clothes: [300, 230, dummies(4, '#55524e', ['#cfcabf', '#2c3440', '#9a8f80', '#6b3a3c'], 91)],
    initials: [270, 84, (g, w, h) => { ground(g, w, h, '#d9d8d3'), says(g, 'G', w * 0.13, h * 0.45, 60, 'didot', 56, '#33343a'), says(g, 'N', w * 0.58, h * 0.45, 60, 'didot', 56, '#33343a'), scrawl(g, w * 0.23, h * 0.36, w * 0.24, h * 0.4, 1, '#5a5b60', 3), scrawl(g, w * 0.69, h * 0.36, w * 0.24, h * 0.4, 1, '#5a5b60', 8); }], kasmir: [270, 60, (g, w, h) => { ground(g, w, h, '#b5a892'), (g.strokeStyle = '#6f8cae'), (g.lineWidth = 3), g.beginPath(), g.moveTo(w * 0.5, -h * 0.1), g.lineTo(w * 0.8, h * 0.4), g.lineTo(w * 0.5, h * 0.92), g.lineTo(w * 0.2, h * 0.4), g.closePath(), g.stroke(), rect(g, w * 0.24, h * 0.16, w * 0.52, h * 0.46, '#b5a892'), says(g, 'KASMIR', w / 2, h * 0.4, w * 0.5, 'slab', h * 0.46, '#3f6796'); }],
    blue: [240, 240, (g, w, h) => { slats(g, w, h, '#22408a'), tags(g, w * 0.08, h * 0.5, w * 0.8, h * 0.3, ['#8fa2cc'], 33, 3, 3); }], dark: [260, 200, (g, w, h) => { slats(g, w, h, '#4d4b49'), tags(g, w * 0.05, h * 0.4, w * 0.85, h * 0.5, ['#d2d0ca', '#a9a7a0'], 45, 5, 3); }],
    market: [250, 240, (g, w, h) => { const r = dice(5); ground(g, w, h, '#1f1a17'), rect(g, w * 0.66, 0, w * 0.2, h, '#0f0e0e'); for (let q = 0; q < 8; q++) { rect(g, 0, h * (0.1 + 0.115 * q), w * 0.64, 3, '#c7c1b2'); for (let x = 3; x < w * 0.62; x += 9 + 5 * r()) rect(g, x, h * (0.1 + 0.115 * q) - 6 - 12 * r(), 8, 16, ['#c9403a', '#e0b83c', '#3f7f4e', '#3b6fb0', '#e6e2d8', '#8a4f9a', '#d9813a'][Math.floor(7 * r())]); } for (let k = 0; k < 12; k++) (g.fillStyle = ['#c9403a', '#3b6fb0', '#d9a3b8', '#e0b83c'][k % 4]), g.beginPath(), g.ellipse(w * (0.89 + 0.07 * (k % 2)), h * (0.1 + 0.07 * k), 9, 11, 0, 0, 7), g.fill(); }],
    psilika: [330, 56, (g, w, h) => { ground(g, w, h, '#e9e8ee'), rect(g, 0, h * 0.84, w, h * 0.16, '#3a4fa0'), says(g, 'ΨΙΛΙΚΑ MINI MARKET', w / 2, h * 0.44, w * 0.92, 'plain', 30, '#2b3f98', 800); }], scribble: [360, 140, (g, w, h) => { ground(g, w, h, '#b9aa90'), rect(g, w * 0.62, h * 0.05, w * 0.2, h * 0.6, '#4a4640'), tags(g, 4, h * 0.2, w * 0.95, h * 0.7, ['#7a3f3a', '#33353a', '#5b6f9a'], 51, 5, 3); }],
  }),
  street: [['clear', 'E', 21.9, 5.6, 2.5, 'tree'], ['mulberry', 'E', 7.1, 3.6, 1.1], ['mulberry', 'E', 19.1, 3.6, 0.85], ['mulberry', 'E', 24, 3.6, 0.95], ...[0.3, 1.9, 9.5].map((u) => ['bollard', 'E', u, 4.3])],
  glows: [['E', 22.4, 1.4, 2.6, 2.5, 2.2, 1.7], ['E', 6.5, 1.4, 3, 1.9, 1.7, 1.4], ['S', S4 - 3, 1.3, 2.8, 1.9, 1.7, 1.4]],
};

/* West, beside the white flats: salmon walls behind white balconies. Its last metre and a half on the map belongs to the white house already. */
const SALMON = 0xdba491, CHALK = 0xe4e1da, Y5 = (k) => 4.4 + 3 * k;
const pinkRing = [[-19, 9.8, 1], [-21.3, 22.3, 0], [-41.4, 18.7, 2], [-40.9, 16.3, 2], [-44.7, 15.6, 2], [-43.6, 9.7, 2], [-38.8, 10.5, 2], [-38.4, 7.9, 2], [-32.4, 9, 2], [-32.2, 7.5, 0]], E5 = long(pinkRing, 0);
const pinkLedges = [[0.1, 3.95], [4.15, 10.6]].flatMap(([a, z]) => up(5, (k) => (k % 2 ? [ledge('E', a, z, Y5(k), 1.1, CHALK, 'bars', 0x5a4a46, 0.85, 0.3)] : [])));
const salmon = {
  name: 'patision-troias salmon', at: AT, seed: 29210, levels: 6, gf: 4.4, fh: 3, back: 0, first: 9, paint: CHALK, ring: pinkRing,
  frames: { E: { wall: 0 } }, storeys: { 0: [[E5, 'blind']] },
  plain: [['E', 0, null, -0.8, 4.4, 0, 0x8a7566]],
  panes: [['E', 0.2, 4.2, 0.2, 3.1, 0.05, BIG, CLOTHES, 2], ['E', 7.6, 10.9, 0.5, 2.9, 0.05, BIG, CLOTHES]],
  boxes: [
    // a box and no tint: a tint comes out plum on these walls
    ['E', 0.1, 10.6, 4.4, 19.2, 0, 0.03, SALMON],
    ...pinkLedges.flatMap((l) => l.boxes), ...[0, 2, 4].flatMap((k) => [['E', 0.1, 10.6, Y5(k) - 0.3, Y5(k) + 0.85, 1, 1.12, CHALK], ['E', 0.1, 10.6, Y5(k) - 0.3, Y5(k), 0, 1, CHALK]]),
    ...[0, 3.95, 10.6].map((u) => ['E', u, u + 0.2, 4.4, 19.4, 0, 1.08, CHALK]), ['E', 0, 10.8, 19.2, 19.45, 0, 1.2, CHALK],
    ['E', 4.3, 4.75, -0.6, 4.1, 0, 0.14, 0xa08d7c], ['E', 7.1, 7.5, -0.6, 4.1, 0, 0.14, 0xa08d7c], ['E', 11, 11.45, -0.6, 4.1, 0, 0.14, 0xa08d7c],
  ],
  cloths: [['E', 7.3, 11.2, 3.75, 1.5, 0.95, 0x8b8279]],
  rails: [...pinkLedges.flatMap((l) => l.rails), ['E', 5, E5, 0.12, 0.95, 4.3, 'bars', 0x3d3a36]],
  boards: [
    ...up(5, (k) => [[1.2, 2.7], [5.9, 7.3], [8.3, 9.9]].map(([a, z], n) => ['E', a, z, Y5(k) + 0.03, Y5(k) + 2.3, 0.05, (n + k) % 2 ? 'door' : 'open', (n + 2 * k) % 6 === 1 ? 0.4 : 0])),
    ['E', 4.9, 7, 0, 2.95, 0.05, 'wood', 0.1], ['E', 0.7, 2.3, 2, 2.5, 0.09, 'thiros', 0.3], ['E', 8.4, 9.6, 1.9, 2.4, 0.09, 'sale', 0.3], ['E', 11.5, 12.6, 0.2, 2.9, 0.05, 'grid', 0.15],
  ],
  pictures: smaller(0.7, SIGNS, {
    door: [80, 126, sash(1, '#dcd6cc', '#5e6970', [0.9], '#9a8a80')], open: [80, 126, sash(2, '#dcd6cc', '#5e6970', [0.12, 0.35], '#9a8a80')],
    wood: [210, 290, (g, w, h) => { ground(g, w, h, '#4a2f22'), rect(g, 0, h * 0.13, w, 6, '#7a5238'); for (const x of [0.04, 0.38, 0.7]) rect(g, w * x, h * 0.17, w * 0.26, h * 0.8, '#241a17'), rect(g, w * x + 6, h * 0.2, w * 0.26 - 12, h * 0.74, '#3a3230'); for (let k = 0; k < 9; k++) rect(g, w * (0.06 + 0.1 * k), h * 0.05, 8, 8, '#1c1512'); }],
    thiros: [180, 56, (g, w, h) => { ground(g, w, h, '#2b2928'), says(g, 'THIROS', w / 2, h * 0.52, w * 0.86, 'didot', 38, '#d8d4cc'); }],
    sale: [130, 54, (g, w, h) => { ground(g, w, h, '#a63a33'), says(g, '50%', w / 2, h * 0.52, w * 0.8, 'plain', 42, '#ead9d2', 800); }],
    grid: [110, 270, (g, w, h) => { shade(g, w, h, '#3a2a24', '#6b3f2a', '#2a201c'), (g.strokeStyle = 'rgba(160,150,140,.4)'), (g.lineWidth = 1), g.beginPath(); for (let x = -h; x < w; x += 9) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(); }],
  }),
  street: [['mulberry', 'E', 8.3, 3.6, 0.65]],
  glows: [['E', 2.2, 1.3, 2.8, 2.4, 1.8, 1.4]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_17': { 9316: mansion, 14970: flats, 29215: white, 20028: sand, 29210: salmon } };
