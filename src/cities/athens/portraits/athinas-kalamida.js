// Αθηνάς with Καλαμίδα. Measured on Mapillary 602941191934233, 998677221499095, 627790502396176, 789881526105729 (June 2023) and
// 1419418689606605, 3734495216858375, 1662495074712513, 2006887983189271, 871423238615811 (December 2025). See src/world/portrait.js for what the numbers are.
// The office block stands on an arcade: its ground floor has frames of its own, four metres behind the front.
import { BIG, CLOTHES, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-706, -400];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** Writing that the photos do not let one read. */
const strokes = (g, x, y, w, h, col, n = 7) => { const r = dice(n * 31 + 5); g.fillStyle = col; for (let k = 0; k < n; k++) g.fillRect(x + (w * k) / n, y + h * 0.3 * r(), (w / n) * 0.7, h * (0.35 + 0.35 * r())); };
const scrawl = (g, x, y, w, h, col, seed) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = Math.max(2, h * 0.07)), g.beginPath(), g.moveTo(x, y + h * r()); for (let k = 1; k < 9; k++) g.quadraticCurveTo(x + (w * (k - r())) / 8, y + h * r(), x + (w * k) / 8, y + h * r()); g.stroke(); };
const lattice = (back, line, tag) => (g, w, h) => { ground(g, w, h, back); (g.strokeStyle = line), (g.lineWidth = 1.5), g.beginPath(); for (let y = 0; y < h; y += 7) g.moveTo(0, y), g.lineTo(w, y); for (let x = 0; x < w; x += 12) g.moveTo(x, 0), g.lineTo(x, h); g.stroke(); (g.fillStyle = '#1b1a1a'), g.fillRect(0, 0, w, h * 0.1); if (tag) scrawl(g, w * 0.1, h * 0.35, w * 0.8, h * 0.3, tag, 9); };
/** Bags, caps and clothes hung up in rows in the dark, and suitcases in all colours on the pavement. */
function goods(g, w, h) {
  ground(g, w, h, '#0f0f11'); const r = dice(23), bag = ['#1d2b47', '#26322a', '#191b1f', '#1f2226', '#3b3428', '#2a2d33', '#4d2422', '#5e4a2a'], cases = ['#a3262c', '#23838b', '#b98d2a', '#777b80', '#a9abae', '#23262b', '#4b3766', '#2c3c5c'];
  const pack = (x, y, a, b) => { (g.fillStyle = bag[Math.floor(r() * 8)]), g.beginPath(), g.ellipse(x + a / 2, y + b * 0.3, a / 2, b * 0.3, 0, Math.PI, 0), g.lineTo(x + a, y + b), g.lineTo(x, y + b), g.fill(), (g.fillStyle = 'rgba(0,0,0,.35)'), g.fillRect(x + a * 0.14, y + b * 0.55, a * 0.72, b * 0.34), (g.fillStyle = 'rgba(200,205,210,.25)'), g.fillRect(x + a * 0.14, y + b * 0.53, a * 0.72, 2); if (r() < 0.3) (g.fillStyle = '#d5d3cc'), g.fillRect(x + a * 0.6, y + b * 0.65, 6, 8); };
  for (let row = 0; row < 3; row++) for (let x = -10 * r(); x < w; ) { const a = 26 + 18 * r(); pack(x, h * (0.02 + 0.23 * row + 0.04 * r()), a, h * (0.2 + 0.05 * r())), (x += a + 3 + 7 * r()); }
  for (let k = 0; k < 7; k++) (g.fillStyle = ['#c9581d', '#2c78a8', '#b9bb2b'][k % 3]), g.fillRect(w * r(), h * 0.05 + h * 0.4 * r(), 14, 24);
  for (let x = 3; x < w; ) { const a = 19 + 9 * r(), b = h * (0.15 + 0.09 * r()); (g.fillStyle = cases[Math.floor(r() * 8)]), g.fillRect(x, h * 0.97 - b, a, b), (g.fillStyle = 'rgba(0,0,0,.3)'); for (let q = 4; q < a - 2; q += 6) g.fillRect(x + q, h * 0.98 - b, 2, b - 5); (g.fillStyle = '#4a4c50'), g.fillRect(x + a * 0.3, h * 0.93 - b, a * 0.4, 3), (x += a + 2 + 9 * r()); }
}

/** The windows of the wall shader are wider than high: these houses have tall ones with two leaves. */
const sash = (glass) => [60, 124, (g, w, h) => { ground(g, w, h, '#e9e6de'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, glass), f.addColorStop(1, '#262d33'), (g.fillStyle = f); for (const x of [5, 32]) g.fillRect(x, 5, 23, 26), g.fillRect(x, 36, 23, 83); (g.fillStyle = 'rgba(240,238,230,.4)'), g.fillRect(5, 36, 8, 83), g.fillRect(47, 36, 8, 83); }];
const SASH = { sash: sash('#6b7f8c'), lit: sash('#c9a765') };
const glass = (f, a, z, y0, y1, n) => [f, a, z, y0, y1, 0.05, ...(n % 4 === 1 ? ['lit', 0.12] : ['sash'])];

// ---- Hotel Cecil
const WHITE = 0xdcd8cf, IRON = 0x2a2c2f, F = [5.6, 9.2, 12.8];
function earth(g, w, h) {
  ground(g, w, h, '#1d1a18'); const r = dice(8), c = ['#e8c14c', '#d9d3c4', '#c4552d', '#5a87a8', '#e07ab0'];
  for (let k = 0; k < 150; k++) (g.fillStyle = c[k % 5]), g.fillRect(w * (0.04 + 0.9 * r()), h * (0.36 + 0.5 * r()), 5 + 8 * r(), 5 + 10 * r());
  (g.fillStyle = '#8f7a55'); for (const x of [0, 0.37, 0.63, 0.985]) g.fillRect(w * x, h * 0.3, 8, h * 0.7); (g.fillStyle = '#15120f'), g.fillRect(w * 0.4, h * 0.42, w * 0.22, h * 0.58);
  (g.fillStyle = '#6d6252'), g.fillRect(0, h * 0.92, w * 0.37, h * 0.08), g.fillRect(w * 0.65, h * 0.92, w * 0.35, h * 0.08);
  (g.fillStyle = '#eba51c'), g.fillRect(0, 0, w, h * 0.31), (g.fillStyle = '#c2281f'), g.beginPath(), g.arc(w * 0.25, h * 0.08, h * 0.065, 0, 7), g.fill(), g.fillRect(w * 0.07, h * 0.165, w * 0.86, h * 0.115);
  (g.strokeStyle = '#f3e4c0'), (g.lineWidth = 3), g.beginPath(), g.arc(w * 0.25, h * 0.07, h * 0.028, 0, 7), g.stroke(); says(g, 'ΗΛΕΚΤΡΟΓΕΙΩΣΗ', w * 0.5, h * 0.225, w * 0.8, 'plain', h * 0.095, '#f7efdc', 800);
}
function keys(g, w, h) {
  ground(g, w, h, '#2a2723'); (g.fillStyle = '#eda71b'), g.fillRect(0, 0, w, h * 0.31), says(g, 'ΚΑΤΑΣΚΕΥΑΙ', w * 0.5, h * 0.075, w * 0.9, 'plain', h * 0.09, '#a3271c', 800), says(g, 'ΚΛΕΙΔΙΩΝ', w * 0.52, h * 0.17, w * 0.8, 'plain', h * 0.1, '#a3271c', 800), says(g, 'ΚΑΛΑΜΙΔΑ 2', w * 0.76, h * 0.27, w * 0.4, 'plain', h * 0.05, '#1f3f86', 800);
  (g.fillStyle = '#d99a1e'), g.fillRect(w * 0.2, h * 0.34, w * 0.27, h * 0.18), g.fillRect(w * 0.51, h * 0.34, w * 0.44, h * 0.18); for (let k = 0; k < 4; k++) strokes(g, w * 0.55, h * (0.36 + 0.038 * k), w * 0.36, h * 0.03, '#a3271c', 9 + k), strokes(g, w * 0.23, h * (0.36 + 0.038 * k), w * 0.2, h * 0.03, '#a3271c', 5 + k);
  (g.fillStyle = '#d7d5ce'), g.fillRect(w * 0.18, h * 0.32, 6, h * 0.68), g.fillRect(w * 0.48, h * 0.32, 7, h * 0.68), g.fillRect(w * 0.96, h * 0.32, 7, h * 0.68), g.fillRect(w * 0.5, h * 0.93, w * 0.48, h * 0.07), (g.fillStyle = '#121212'), g.fillRect(w * 0.2, h * 0.54, w * 0.27, h * 0.46), (g.fillStyle = '#4a4a45'), g.fillRect(w * 0.51, h * 0.6, w * 0.44, h * 0.33);
  (g.fillStyle = '#1c1c1e'), g.fillRect(w * 0.51, h * 0.54, w * 0.44, h * 0.05), (g.fillStyle = '#e07a1c'); for (const x of [0.58, 0.84]) g.beginPath(), g.arc(w * x, h * 0.72, w * 0.045, 0, 7), g.fill(), g.fillRect(w * (x - 0.018), h * 0.73, w * 0.036, h * 0.15);
  (g.fillStyle = '#e4cf2b'), g.beginPath(), g.moveTo(w * 0.09, h * 0.02), g.lineTo(w * 0.14, h * 0.02), g.lineTo(w * 0.15, h * 0.97), g.lineTo(0, h * 0.97), g.fill();
}
const upright = (word) => (g, w, h) => { ground(g, w, h, '#e9edf0'); (g.strokeStyle = '#8c9aa5'), (g.lineWidth = 4), g.strokeRect(2, 2, w - 4, h - 4); [...word].forEach((c, k) => says(g, c, w / 2, (h * (k + 0.55)) / word.length, w * 0.8, 'plain', w * 0.72, '#23272e', 800)); };
const row = (n, long, wide = 1.15) => Array.from({ length: n }, (_, k) => [(long * (k + 0.5)) / n - wide / 2, (long * (k + 0.5)) / n + wide / 2]);
const bays = [['A', row(6, 17.07)], ['M', row(3, 8.3)], ['K', row(5, 16.34)]];
const cecil = {
  name: 'athinas-kalamida cecil', at: AT, seed: 14321, levels: 4, gf: 5.6, fh: 3.6, back: 0, first: 9, paint: WHITE, slab: [0.2, 0xcfcac0], worn: 0.25,
  ring: [[-18.4, -33.8, 2], [-12.3, -29, 0], [-11.3, -28.8, 2], [-11.9, -26.5, 2], [-5.3, -25.3, 1], [-8.5, -8.6, 1], [-16.6, -10.4, 1], [-29.5, -20.4, 0]],
  frames: { A: { wall: 4 }, M: { wall: 5 }, K: { wall: 6 }, south: { wall: 4, from: [0.25, 0.15], to: [0.25, 1.15] }, north: { wall: 4, from: [0.4, 1.15], to: [0.4, 0.15] } },
  storeys: { 4: [[17.07, 'blind']], 5: [[8.3, 'blind']], 6: [[16.34, 'blind']] },
  plain: [['A', 0, null, -0.8, 5.6, 0, 0x8d8675], ['M', 0, null, -0.8, 5.6, 0, 0x99948a], ['K', 0, null, -0.8, 5.6, 0, 0x8f8a80, 0.8]],
  panes: [['A', 0.3, 2.8, 0, 3.4, 0.05, SHOP, SMALL], ['A', 3.2, 6, 0, 3.4, 0.05, SHOP, SMALL], ['A', 6.9, 8.3, 0, 3.6, 0.05, DOOR], ['A', 15, 16.8, 0, 3.3, 0.05, SHOP, CLOTHES], ['M', 0.4, 3.8, 0.4, 3.4, 0.05, BIG, SMALL], ['M', 4.4, 7.8, 0.4, 3.4, 0.05, BIG, SMALL], ['K', 14.4, 16.2, 0.4, 3.4, 0.05, SHOP, SMALL]],
  boxes: [
    ...bays.flatMap(([f, us]) => us.flatMap(([a, z]) => F.flatMap((y, k) => [...(k || f !== 'A' ? [[f, a - 0.25, z + 0.25, y - 0.16, y, 0, 0.62, 0xcfcac0]] : []), [f, a - 0.12, z + 0.12, y + 2.62, y + 2.82, 0, 0.14, 0xe6e2da]]))),
    ['A', 0.4, 16.7, 5.45, 5.62, 0, 0.95, 0xcfcac0], ['A', 0, 17.07, 12.45, 12.62, 0, 0.16, 0xcfcac0], ['M', 0, 8.3, 12.46, 12.61, 0, 0.15, 0xcfcac0], ['K', 0, 16.34, 12.45, 12.62, 0, 0.16, 0xcfcac0],
    ['A', -1.5, 17.07, 16.3, 16.75, -0.1, 1.5, 0xc9c5bb], ['M', -0.5, 8.3, 16.32, 16.73, -0.1, 1.48, 0xc9c5bb], ['K', 0, 16.8, 16.3, 16.75, -0.1, 1.46, 0xc9c5bb],
    ['A', -1.4, 17.07, 16.22, 16.29, 0, 1.4, 0x5d7280], ['M', -0.4, 8.3, 16.23, 16.3, 0, 1.38, 0x5d7280], ['K', 0, 16.7, 16.22, 16.29, 0, 1.36, 0x5d7280],
    ['A', -1.9, 17.07, 4.85, 5.1, 0, 2, 0x35322f], ['M', -0.7, 8.3, 4.87, 5.08, 0, 1.97, 0x35322f], ['K', 0, 17, 4.85, 5.1, 0, 1.94, 0x35322f],
    ['A', 6.1, 6.8, -0.8, 4.8, 0, 0.2, 0xc9c0ab], ['A', 8.35, 8.85, -0.8, 4.8, 0, 0.2, 0xc9c0ab], ['K', 13.25, 14.2, -0.8, 1.6, 0, 0.12, 0x2f4a86], ['K', 13.25, 14.2, 1.62, 2.4, 0, 0.12, 0xa8332e],
    ['A', 0.27, 0.38, 8.1, 16.1, 0.12, 1.18, 0xdfe4e8],
  ],
  rails: [...bays.flatMap(([f, us]) => us.flatMap(([a, z]) => F.flatMap((y, k) => (k || f !== 'A' ? [[f, a - 0.2, z + 0.2, y, 0.9, 0.58, 'ornate', IRON]] : [])))), ['A', 0.45, 16.65, 5.62, 0.95, 0.9, 'ornate', IRON]],
  cloths: [['A', 0.1, 2.9, 4.4, 1.6, 0.8, 0x6f9a5e], ['M', 0.2, 8.1, 4.4, 1.7, 0.9, 0x6f9a5e], ['A', 14.8, 17, 3.6, 1.4, 0.4, 0x4b3a4e]],
  boards: [...bays.flatMap(([f, us]) => us.flatMap(([a, z], n) => F.map((y, k) => glass(f, a, z, y + 0.05, y + 2.6, n * 3 + k)))), ['A', 8.9, 14.6, 0, 4.4, 0.08, 'earth', 0.4], ['A', 3.1, 6.05, 3.42, 4.6, 0.12, 'bread', 0.1], ['A', 14.8, 17, 3.7, 4.6, 0.1, 'brown'], ['K', 8.8, 13.2, 0, 4.7, 0.08, 'keys', 0.25], ['K', 5.3, 8.4, 0, 4.4, 0.06, 'net'], ['K', 1.5, 4, 0, 4.2, 0.06, 'boarded'], ['M', 0.3, 8, 3.55, 4.3, 0, 'stripes', 0, 'cloth'], ['A', 0.15, 2.85, 3.65, 4.35, 0, 'stripes', 0, 'cloth'],
    ['south', 0.02, 0.98, 12.4, 16, 0.02, 'hotel', 0.5], ['south', 0.02, 0.98, 8.2, 11.9, 0.02, 'cecil', 0.5], ['north', 0.02, 0.98, 12.4, 16, 0.02, 'hotel', 0.5], ['north', 0.02, 0.98, 8.2, 11.9, 0.02, 'cecil', 0.5]],
  pictures: { ...SASH, earth: [500, 386, earth], keys: [396, 423, keys], net: [150, 210, lattice('#2b2827', '#4a4643', '#8d8a86')], hotel: [60, 225, upright('HOTEL')], cecil: [60, 231, upright('CECIL')],
    bread: plate(236, 94, '#d9c39a', [['ΨΩΜΙ', 0.5, 'plain', 60, '#a3342a']]), brown: [176, 72, (g, w, h) => { ground(g, w, h, '#2b2320'), (g.fillStyle = '#e4d9c4'), g.fillRect(w * 0.1, h * 0.12, w * 0.8, h * 0.76), (g.fillStyle = '#7d2a22'), g.fillRect(w * 0.14, h * 0.2, w * 0.72, h * 0.6), strokes(g, w * 0.22, h * 0.36, w * 0.56, h * 0.4, '#efe4cc', 8); }],
    boarded: [120, 200, (g, w, h) => { ground(g, w, h, '#34302c'); (g.fillStyle = '#5a5d5e'), g.fillRect(6, h * 0.45, w - 12, h * 0.55); (g.fillStyle = '#44484a'); for (let x = 8; x < w - 8; x += 9) g.fillRect(x, h * 0.45, 3, h * 0.55); (g.fillStyle = '#54271f'), g.fillRect(12, h * 0.14, w - 24, h * 0.13), scrawl(g, 14, h * 0.8, w - 30, h * 0.12, '#c9c4bb', 4); }],
    stripes: [256, 40, (g, w, h) => { ground(g, w, h, '#e4e6d8'); (g.fillStyle = '#6f9a5e'); for (let x = 0; x < w; x += 16) g.fillRect(x, 0, 8, h); }] },
  glows: [['A', 11.7, 1.4, 3, 3.6, 2.2, 1.4], ['K', 11, 1.3, 2.4, 2.4, 1.8, 1.1]],
  street: [['clear', 'A', 9, 4, 9, 'tree'], ['plane', 'A', 4.5, 4, 1.25], ['plane', 'A', 9, 4, 1.2], ['plane', 'A', 13.8, 4, 1.25], ...[2, 6.6, 11.4].map((u) => ['bollard', 'A', u, 4.4])],
};

// ---- the cream house on the corner
const CREAM = 0xd8c39c, GROOVE = 0xb09b75, LAMP = 0x1f1f20;
const tall = [6.1, 10], wins = { A: [1.3, 3.4, 5.5, 7.6, 9.7, 11.7, 13.5], K: [1.2, 8.7], L: [1.4, 4.9, 8.6, 12] };
const long = { A: 14.32, K: 9.89, L: 13.25 };
const grooves = (f, gaps) => { const out = []; for (let y = 2.3; y < 4.9; y += 0.52) { let u = 0; for (const [a, z] of [...gaps, [long[f], 0]]) a - u > 0.2 && out.push([f, u, a, y, y + 0.035, 0, 0.02, GROOVE]), (u = z); } return out; };
const cream = {
  name: 'athinas-kalamida cream', at: AT, seed: 25681, levels: 3, gf: 5.4, fh: 3.9, back: 0, first: 9, paint: CREAM, slab: [0.2, 0xe2d5b8],
  ring: [[-28, 11.7, 1], [-19.4, 1.6, 1], [-9.7, 3.3, 1], [-12.6, 17.3, 0]],
  frames: { L: { wall: 0 }, K: { wall: 1 }, A: { wall: 2 } },
  storeys: { 0: [[13.25, 'blind']], 1: [[9.89, 'blind']], 2: [[14.32, 'blind']] },
  plain: ['A', 'K', 'L'].map((f) => [f, 0, null, -0.8, 5.4, 0, CREAM]),
  panes: [['A', 0.5, 2.9, 0, 3.4, 0.05, BIG, SMALL], ['A', 5.2, 7.3, 0, 3.4, 0.05, SHOP, SMALL], ['A', 7.8, 9.6, 0, 3.4, 0.05, SHOP, SMALL], ['A', 10, 11.6, 0.1, 3.2, 0.05, SHOP, SMALL], ['A', 12.1, 13.6, 0, 2.9, 0.05, DOOR]],
  boxes: [
    ...Object.entries(wins).flatMap(([f, us]) => us.flatMap((u) => tall.map((y) => [f, u - 0.62, u + 0.62, y + 0.18, y + 0.29, 0, 0.12, 0xe6dcc4]))),
    ...['A', 'K', 'L'].flatMap((f, k) => [[f, 0, long[f], 5.2, 5.5, 0, 0.14 + 0.01 * k, 0xe2d5b8], [f, 0, long[f], 12.8, 13.25, 0, 0.42 + 0.01 * k, 0xe2d5b8], [f, 0, long[f], 9.45, 9.55, 0, 0.07, 0xe2d5b8]]),
    ...grooves('A', [[0.4, 3], [5.1, 9.7], [9.9, 13.7]]), ...grooves('K', [[1.1, 5.5], [8, 9.3]]), ...grooves('L', [[0, 1], [3, 5.6], [8.4, 9.8], [12, 13.25]]),
    ['K', 0, 1.15, -0.8, 1.6, 0, 0.05, 0xc4c1ba], ['K', 5.45, 8.05, -0.8, 1.6, 0, 0.05, 0xc4c1ba], ['L', 1.05, 2.95, -0.8, 1.6, 0, 0.05, 0xc4c1ba], ['L', 5.65, 8.35, -0.8, 1.6, 0, 0.05, 0xc4c1ba], ['L', 9.85, 11.95, -0.8, 1.6, 0, 0.05, 0xc4c1ba],
    ['A', 5, 14.2, 4.55, 4.65, 0, 1.3, 0x8f9288], ['A', 11.75, 13.9, -0.8, 4.2, 0, 0.04, 0x201f1f], ['L', 11.05, 11.17, -0.8, 12.8, 0, 0.12, 0x5a4a3c],
    ...[['K', 6.7], ['L', 2], ['L', 7], ['L', 10.5], ['A', 4.2], ['A', 11.8]].flatMap(([f, u]) => [[f, u - 0.04, u + 0.04, 3.35, 3.42, 0, 0.35, LAMP], [f, u - 0.13, u + 0.13, 2.95, 3.34, 0.2, 0.46, LAMP]]),
  ],
  cloths: [['A', 9.85, 11.7, 4.4, 1.3, 0.9, 0x5f8a45]],
  rounds: [['A', 9.3, 2.7, 1.55, 2.6, 2.78, 0x86a650], ['A', 9.3, 2.7, 0.75, 2.79, 2.98, 0x7c9c49], ['A', 9.3, 2.7, 0.04, -0.2, 2.6, 0x3a3936]],
  boards: [...Object.entries(wins).flatMap(([f, us]) => us.flatMap((u, n) => tall.map((y, k) => glass(f, u - 0.5, u + 0.5, y + 0.3, y + 2.35, n * 3 + k)))), ['A', 0.5, 2.9, 3.45, 4.3, 0.1, 'dark', 0.1], ['A', 5.2, 7.3, 3.45, 4.3, 0.1, 'dark', 0.1], ['A', 7.8, 9.6, 3.45, 4.3, 0.1, 'dark', 0.1], ['A', 12.1, 13.6, 3, 3.6, 0.1, 'dark', 0.2],
    ['K', 1.15, 5.45, 0, 4.4, 0.06, 'net'], ['K', 8.05, 9.25, 0, 3.6, 0.06, 'net'], ['L', 0, 1, 0, 4.4, 0.06, 'net'], ['L', 3, 5.6, 0, 4.4, 0.06, 'net'], ['L', 8.4, 9.8, 0, 4.4, 0.06, 'net'], ['L', 12, 13.2, 0, 3.4, 0.06, 'net']],
  pictures: { ...SASH, net: [150, 210, lattice('#262322', '#443f3a')], dark: [200, 80, (g, w, h) => { ground(g, w, h, '#19191a'), strokes(g, w * 0.2, h * 0.32, w * 0.6, h * 0.45, '#cfccc4', 9); }] },
  glows: [['A', 12.8, 1.2, 2.2, 2, 1.8, 1.1], ['A', 6.3, 1.2, 2.4, 2.4, 1.8, 1.1]],
  street: [['clear', 'A', 1.4, 4.2, 1.5, 'tree'], ['clear', 'A', 10.9, 4.2, 1.5, 'tree'], ['plane', 'A', -1, 4.1, 1.15], ['plane', 'A', 6, 4.1, 1.2], ...[1.6, 3.9, 8.3, 10.6, 12.8].map((u) => ['bollard', 'A', u, 4.5])],
};

// ---- the old house with the awnings
const SAND = 0xb3a894, CLOTH = 0xddd2b8;
function army(g, w, h) {
  ground(g, w, h, '#ddd2b8'); (g.fillStyle = '#6d3a30'), g.fillRect(0, 0, w, h * 0.05);
  says(g, 'ΚΟΝΤΟΥΛΗΣ', w * 0.5, h * 0.24, w * 0.75, 'plain', h * 0.32, '#b3201f', 900), says(g, 'ΣΤΡΑΤΙΩΤΙΚΑ ΕΙΔΗ - ΕΙΔΗ ΕΡΓΑΣΙΑΣ - ΕΙΔΗ ΤΑΞΙΔΙΟΥ', w * 0.5, h * 0.45, w * 0.92, 'plain', h * 0.125, '#1f2b26', 800);
  says(g, 'ΕΙΔΗ CAMPING', w * 0.27, h * 0.6, w * 0.3, 'plain', h * 0.105, '#d08a4e'), says(g, '- ΕΙΔΗ ΣΩΜΑΤΩΝ ΑΣΦΑΛΕΙΑΣ', w * 0.67, h * 0.6, w * 0.48, 'plain', h * 0.105, '#6f8fa6'), says(g, 'ΕΝΔΥΜΑΤΑ', w * 0.25, h * 0.75, w * 0.24, 'plain', h * 0.105, '#bb2f2b'), says(g, '- ΥΠΟΔΥΜΑΤΑ - ΕΣΩΡΟΥΧΑ', w * 0.62, h * 0.75, w * 0.46, 'plain', h * 0.105, '#33413a');
  (g.fillStyle = 'rgba(90,75,50,.25)'), g.fillRect(0, h * 0.86, w, 3);
}
function candles(g, w, h) { ground(g, w, h, '#ddd5c0'); [['ΕΙΔΗ ΜΝΗΜΟΣΥΝΩΝ', 0.27], ['ΕΚΚΛΗΣΙΑΣΤΙΚΑ', 0.53], ['ΚΕΡΙΑ', 0.79]].forEach(([t, y]) => says(g, t, w / 2, h * y, w * 0.8, 'plain', h * 0.2, '#2c4a8c', 800)); }
function deer(g, w, h) {
  ground(g, w, h, '#a62f3a'), (g.fillStyle = '#23478a'), g.fillRect(w * 0.1, h * 0.07, w * 0.8, h * 0.86), (g.fillStyle = '#ece3b4'), g.beginPath(), g.arc(w * 0.36, h * 0.18, w * 0.09, 0, 7), g.fill();
  const r = dice(6); for (let k = 0; k < 26; k++) (g.fillStyle = ['#2f8a6a', '#d9e2e6', '#3f6fb4'][k % 3]), g.beginPath(), g.ellipse(w * (0.14 + 0.72 * r()), h * (0.12 + 0.76 * r()), 7, 4, 3 * r(), 0, 7), g.fill();
  (g.fillStyle = '#d58a55'), g.beginPath(), g.ellipse(w * 0.45, h * 0.52, w * 0.24, h * 0.08, 0, 0, 7), g.fill(), g.beginPath(), g.ellipse(w * 0.7, h * 0.33, w * 0.12, h * 0.045, 0.3, 0, 7), g.fill(), g.fillRect(w * 0.6, h * 0.34, w * 0.1, h * 0.18); for (const x of [0.26, 0.36, 0.56, 0.63]) g.fillRect(w * x, h * 0.54, w * 0.045, h * 0.24);
}
const old = {
  name: 'athinas-kalamida old', at: AT, seed: 26800, levels: 2, gf: 4.9, fh: 3.9, back: 0, first: 9, paint: SAND, slab: [0.2, 0x9b907e], worn: 0.85,
  ring: [[20, -15.9, 0], [26.2, -11.9, 2], [23.6, 4.1, 2], [11.6, 1.5, 1], [15.6, -18.4, 0]],
  frames: { E: { wall: 1 }, T: { wall: 2 }, A: { wall: 3 } },
  storeys: { 1: [[16.14, 'blind']], 2: [[12.2, 'blind']], 3: [[20.3, 'blind']] },
  plain: [['A', 0, null, -0.8, 4.9, 0, 0x9a8f7c, 0.7], ['T', 0, null, -0.8, 4.9, 0, 0x857b6b, 0.7], ['E', 0, null, -0.8, 4.9, 0, 0xc98a52]],
  panes: [['E', 1, 7, 0, 3.6, 0.05, BIG, OFFICE, 2], ['E', 9, 15, 0, 3.6, 0.05, BIG, OFFICE, 2]],
  boxes: [
    ...[3.6, 7.2, 10.8, 14.4, 18].flatMap((u) => [['A', u - 0.75, u + 0.75, 7.65, 7.85, 0, 0.25, 0xa89c87], ['A', u - 0.72, u - 0.56, 5.1, 7.64, 0, 0.08, 0xc2b8a5], ['A', u + 0.56, u + 0.72, 5.1, 7.64, 0, 0.08, 0xc2b8a5]]), ...[1.6, 5, 8.6].flatMap((u) => [['T', u - 0.75, u + 0.75, 7.65, 7.83, 0, 0.23, 0xa89c87]]),
    ['A', 0, 20.3, 8.45, 8.85, 0, 0.5, 0x81776a], ['T', -0.4, 12.2, 8.46, 8.84, 0, 0.48, 0x81776a], ...Array.from({ length: 13 }, (_, k) => ['A', 0.6 + 1.55 * k, 0.86 + 1.55 * k, 8.85, 9.25, 0.2, 0.4, 0x5f574c]), ...Array.from({ length: 7 }, (_, k) => ['T', 0.9 + 1.7 * k, 1.16 + 1.7 * k, 8.85, 9.25, 0.18, 0.38, 0x5f574c]),
    ['A', 5.4, 12.6, 4.88, 5.06, 0, 0.95, 0xa69a86], ['A', 9.7, 20.2, 4.62, 4.8, 0, 0.3, 0x6d3a30], ['T', 0.1, 7.6, 4.62, 4.8, 0, 0.3, 0x6d3a30], ['A', 2.5, 3.1, -0.8, 4.5, 0, 0.15, 0xc9c1ae],
  ],
  rails: [['A', 5.45, 12.55, 5.06, 0.95, 0.9, 'ornate', 0x2b2927]],
  cloths: [['A', 9.8, 20.2, 4.6, 2.6, 1.6, CLOTH, 0.3], ['T', 0.1, 7.6, 4.6, 2.5, 1.6, CLOTH, 0.3], ['A', 3.2, 9.3, 4.4, 1.9, 1.3, 0xddd5c0, 0.3]],
  boards: [...[3.6, 7.2, 10.8, 14.4, 18].map((u) => ['A', u - 0.55, u + 0.55, 5.1, 7.5, 0.05, 'shutter']), ...[1.6, 5, 8.6].map((u) => ['T', u - 0.55, u + 0.55, 5.2, 7.5, 0.05, 'shutter']), ['A', 9.95, 20.05, 3.05, 4.55, 0, 'army', 0, 'cloth'], ['T', 0.25, 7.45, 3.05, 4.55, 0, 'army', 0, 'cloth'], ['A', 3.35, 9.15, 3.15, 4.35, 0, 'candles', 0, 'cloth'], ['A', 0.3, 2.3, 0.1, 3.1, 0.06, 'deer'],
    ['A', 9.8, 14.9, 0, 2.9, 0.08, 'goods', 0.1], ['A', 15.1, 20.2, 0, 2.9, 0.08, 'goods', 0.1], ['T', 0.1, 5.2, 0, 2.9, 0.08, 'goods', 0.1], ['T', 5.4, 10.4, 0, 2.9, 0.08, 'goods', 0.05], ['A', 3.3, 9.2, 0, 3, 0.08, 'white', 0.15]],
  pictures: { shutter: [60, 124, (g, w, h) => { ground(g, w, h, '#8b8272'); (g.fillStyle = '#2b2825'), g.fillRect(5, 5, w - 10, h - 10), (g.fillStyle = '#77705f'), g.fillRect(6, 8, 21, h - 16), g.fillRect(34, 8, 20, h - 16), (g.fillStyle = '#4c463b'); for (let y = 12; y < h - 10; y += 6) g.fillRect(8, y, 17, 2), g.fillRect(36, y, 16, 2); }], army: [700, 200, army], candles: [380, 130, candles], deer: [130, 195, deer], goods: [440, 250, goods],
    white: [300, 152, (g, w, h) => { ground(g, w, h, '#2b2723'); const r = dice(12); for (let k = 0; k < 90; k++) (g.fillStyle = ['#e9e1cf', '#c9a552', '#8f3a30', '#d8d3c6'][k % 4]), g.fillRect(w * r(), h * (0.36 + 0.2 * (k % 3)) - 5 - (k % 5) * 3, 3 + (k % 4) * 3, 5 + (k % 5) * 3); (g.fillStyle = '#6a3a33'), g.fillRect(0, h * 0.78, w, h * 0.22), (g.fillStyle = '#b8ab95'); for (const x of [0, 0.32, 0.65, 0.97]) g.fillRect(w * x, 0, 10, h); }] },
  glows: [['A', 15, 1.4, 3, 4, 2, 1.2], ['T', 3, 1.4, 3, 3, 2, 1.1]],
};

// ---- the offices over the arcade
const TAUPE = 0x9d9184, BAY = [2, 5.45, 8.9, 12.35, 15.8, 19.25], UP = [0, 1, 2, 3, 4, 5].map((k) => 5.4 + 3.3 * k);
const letter = (c) => [150, 122, (g, w, h) => { ground(g, w, h, '#b9ccd0'); (g.fillStyle = 'rgba(255,255,255,.25)'), g.fillRect(w * 0.1, 0, w * 0.25, h); says(g, c, w / 2, h * 0.54, w * 0.8, 'plain', h * 1.02, '#4d5d86', 900); (g.strokeStyle = '#d8d3c8'), (g.lineWidth = 6), g.strokeRect(3, 3, w - 6, h - 6); }];
const offices = {
  name: 'athinas-kalamida offices', at: AT, seed: 23693, levels: 7, gf: 5.4, fh: 3.3, back: 0, first: 9, paint: TAUPE, slab: [0.2, 0xa89c8e], worn: 0.3,
  ring: [[13, 6.6, 2], [13.5, 4.1, 2], [25.2, 6.8, 2], [26.2, 10.1, 2], [13.6, 26.1, 0], [10.6, 26, 2], [10.7, 25, 1], [6.9, 25, 1], [10.7, 6.2, 1]],
  frames: { N: { wall: 1 }, S: { wall: 7 }, Z: { wall: 8 }, Y: { wall: 0 }, A: { wall: 7, from: [0, -3.6], to: [19.25, -3.6] }, left: { wall: 7, from: [0.1, 0], to: [0.1, -3.6] }, right: { wall: 7, from: [19.15, -3.6], to: [19.15, 0] } },
  storeys: { 0: [[2.48, 'blind']], 1: [[11.99, 'blind']], 7: [[19.25, 'blind']], 8: [[2.38, 'blind']] },
  plain: [['A', 0, null, -0.8, 5.4, 0, 0x3b3835], ['left', 0, null, -0.8, 5.4, 0, 0x4a4641], ['right', 0, null, -0.8, 5.4, 0, 0x4a4641], ['Z', 0, null, -0.8, 5.4, 0, 0x8d8378], ['Y', 0, null, -0.8, 5.4, 0, 0x8d8378], ['N', 0, null, -0.8, 5.4, 0, 0x8d8378]],
  panes: [...UP.flatMap((y, k) => BAY.slice(0, 5).flatMap((u, b) => (k === 0 && b > 0 ? [] : [['S', u + 0.45, u + 3, y + 0.85, y + 2.9, 0.04, BIG, OFFICE, 2, k + 1]]))), ...UP.map((y, k) => ['N', 0.6, 11.4, y + 0.2, y + 3.1, 0.04, WINDOW, 0, 4, k + 1]), ['N', 1, 6, 0, 3.4, 0.05, BIG, CLOTHES, 2], ['N', 7, 11, 0, 3.4, 0.05, BIG, SMALL, 2]],
  boxes: [
    ...BAY.map((u, k) => ['S', u - (k === 5 ? 0.35 : 0.15), u + (k === 5 ? 0 : 0.2), 5.4, 25.2, 0, 0.32, 0xb0a395]), ...UP.map((y) => ['S', 0, 19.25, y - 0.12, y + 0.14, 0, 0.2, 0xa89c8e]), ['S', 0, 19.25, 25, 25.5, 0, 0.4, 0xa89c8e], ['Z', 0, 2.38, 25.01, 25.49, 0, 0.1, 0xa89c8e],
    ...BAY.map((u, k) => ['S', u - (k === 5 ? 0.5 : 0.15), u + (k === 5 ? -0.05 : 0.3), -0.8, 5, -0.5, -0.02, 0x47484c]), ['S', 0, 19.25, 4.9, 5.4, -0.4, 0, 0x47484c],
  ],
  floors: [['S', [[0, 0], [19.25, 0], [19.25, -3.65], [0, -3.65]], 5.38, false, 0xb79f78]],
  cloths: [['S', 2.4, 8.6, 5.2, 2, 1.1, 0xd9d2c4, 0.25], ['S', 9.2, 19, 5.3, 1.8, 0.8, 0x8f8b84]],
  boards: [...[...'STEF'].map((c, k) => ['S', BAY[k + 1] + 0.45, BAY[k + 1] + 3, 6.25, 8.3, 0.06, c, 0.03]), ...[0, 1, 2].map((k) => ['A', 0.3 + 6.3 * k, 6.3 + 6.3 * k, 0, 3.4, 0.06, 'goods', 0.14]), ['left', 0.1, 3.4, 0, 3, 0.06, 'goods', 0.12], ['right', 0.1, 3.4, 0, 3, 0.06, 'goods', 0.12]],
  pictures: { S: letter('S'), T: letter('T'), E: letter('E'), F: letter('F'), goods: [440, 250, goods] },
  glows: [['A', 5, 1.5, 3, 4, 2.4, 1.2], ['A', 14, 1.5, 3, 4, 2.4, 1.2]],
  street: [['clear', 'S', 9, 4, 9, 'tree'], ['plane', 'S', 6.4, 4.1, 1.2], ['plane', 'S', 16.6, 4.1, 1.25], ['kiosk', 'S', 11.8, 3.2, 2.6]],
};

// ---- the church with the clock
const PEACH = 0xd6b07a;
function church(g, w, h) {
  const m = w / 9.06, Y = (y) => h - y * m, r = dice(41); ground(g, w, h, '#d6b07a');
  const arch = (up) => { g.beginPath(), g.moveTo(0, h), g.lineTo(0, Y(3.7 + up)), g.quadraticCurveTo(w / 2, Y(6.6 + up), w, Y(3.7 + up)), g.lineTo(w, h), g.closePath(); };
  arch(0.28), (g.fillStyle = '#a4583c'), g.fill(), arch(0), (g.fillStyle = '#6f604e'), g.fill(), g.save(), g.clip();
  for (let y = 0; y < h; y += 9) for (let x = -8 * r(); x < w; ) { const a = 10 + 18 * r(); (g.fillStyle = ['#a08c72', '#8d7a63', '#b39d80', '#94765a', '#7f7263'][Math.floor(5 * r())]), g.fillRect(x, y + 2 * r(), a - 2, 6.5), (x += a); }
  g.restore(), (g.fillStyle = '#7a4640'), g.fillRect(0, Y(0.65), w, h);
  (g.fillStyle = '#a4583c'), g.fillRect(3.45 * m, Y(8), 2.3 * m, 2.6 * m), (g.fillStyle = '#d9b98a'), g.fillRect(3.65 * m, Y(7.85), 1.9 * m, 2.4 * m), (g.fillStyle = '#2a211c'), g.beginPath(), g.arc(4.6 * m, Y(5.85), 0.36 * m, 0, 7), g.fill();
  (g.fillStyle = '#8e3f2c'), g.beginPath(), g.arc(4.6 * m, Y(6.95), 0.88 * m, 0, 7), g.fill(), (g.fillStyle = '#f0efe9'), g.beginPath(), g.arc(4.6 * m, Y(6.95), 0.72 * m, 0, 7), g.fill();
  (g.strokeStyle = '#1b1b1c'), (g.lineWidth = 3), g.beginPath(); for (let k = 0; k < 12; k++) { const a = (k * Math.PI) / 6; g.moveTo((4.6 + 0.5 * Math.sin(a)) * m, Y(6.95 + 0.5 * Math.cos(a))), g.lineTo((4.6 + 0.66 * Math.sin(a)) * m, Y(6.95 + 0.66 * Math.cos(a))); } g.moveTo(4.6 * m, Y(6.95)), g.lineTo(4.66 * m, Y(7.45)), g.moveTo(4.6 * m, Y(6.95)), g.lineTo(4.5 * m, Y(6.58)), g.stroke();
  (g.fillStyle = '#d8cdb6'), g.fillRect(3.75 * m, Y(2.75), 2.1 * m, 2.75 * m), (g.fillStyle = '#17120f'), g.fillRect(4 * m, Y(2.5), 1.6 * m, 2.5 * m);
}
const chapel = {
  name: 'athinas-kalamida church', at: AT, seed: 26801, levels: 2, gf: 4.7, fh: 3.7, back: 0, first: 9, paint: PEACH, slab: [0.2, 0xa4583c],
  ring: [[27.1, -23.9, 0], [31.8, -17.3, 2], [26.2, -11.9, 0], [20, -15.9, 0], [15.6, -18.4, 1], [17.4, -27.2, 0]],
  frames: { A: { wall: 4 } },
  storeys: { 4: [[9.06, 'blind']] },
  plain: [['A', 0, null, -0.8, 4.7, 0, 0x7a4640]],
  panes: [],
  boxes: [['A', 0, 9.06, 8.35, 8.6, 0, 0.3, 0xa4583c], ['A', 3.35, 5.85, 8.6, 9.2, -0.5, 0.2, 0xd9b98a], ['A', 3.2, 6, 9.2, 9.4, -0.6, 0.35, 0xa4583c], ['A', 4.55, 4.65, 9.4, 10.3, -0.1, 0, 0xe6e2d8], ['A', 4.32, 4.88, 9.9, 10, -0.1, 0, 0xe6e2d8],
    ['A', 3, 7.2, 2.95, 3.03, 0, 1.3, 0x6d7d78], ['A', 3.1, 3.16, 0, 2.95, 1.15, 1.21, 0x2f3331], ['A', 7.04, 7.1, 0, 2.95, 1.15, 1.21, 0x2f3331],
    ['A', 7.5, 8.6, -0.8, 1.5, 0.08, 0.6, 0xdcd7cb], ['A', 7.62, 8.48, 1.5, 2.2, 0.08, 0.5, 0xdcd7cb], ['A', 7.45, 8.65, 2.2, 2.32, 0.08, 0.62, 0xcfc9bb], ['A', 7.85, 8.25, 1.6, 2, 0.5, 0.53, 0x2a2725]],
  boards: [['A', 0, 9.06, 0, 8.3, 0.05, 'church']],
  pictures: { church: [500, 458, church] },
  glows: [['A', 4.8, 1.3, 2.4, 2, 1.9, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_25': { 14321: cecil, 25681: cream, 26800: old, 23693: offices, 26801: chapel } };
