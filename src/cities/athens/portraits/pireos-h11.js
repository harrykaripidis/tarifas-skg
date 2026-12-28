// The long cream block on Πειραιώς with the bank, INOX design and the play shop. Measured on Mapillary 1277524199514436 and 908176273576195 (January 2023).
// Both photographs place the wall 1.2 m behind the map's and some metres shorter at either end, and show three storeys where the map says six: hence the ring.
import { ground, says } from './draw.js';

const AT = [-3530, 999];
const CREAM = 0xf8eec6, PALE = 0xf0ebdc, GREY = 0x55555a, SLATE = 0x47474c, SILVER = 0xb4b4b6, RUST = 0xb8692c;
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const mark = (g, x, y, r) => { // the red sign of the bank
  (g.strokeStyle = '#e0263c'), (g.lineWidth = r * 0.34), (g.lineJoin = 'round'), g.beginPath(), g.moveTo(x - r, y + r * 0.7), g.lineTo(x - r * 0.1, y - r * 0.8), g.lineTo(x + r * 0.2, y + r * 0.5), g.moveTo(x - r * 0.1, y + r * 0.7), g.lineTo(x + r * 0.5, y - r * 0.6), g.lineTo(x + r, y + r * 0.7), g.stroke();
};
function swirl(g, x, y, r) {
  ['#d8352f', '#ee8a2c', '#f0c53a', '#7fb842', '#2f9a57', '#2a9bb0', '#2f6fc0', '#6fb7e4'].forEach((c, k) => {
    const a = (k / 8) * Math.PI * 2 - 1; (g.strokeStyle = c), (g.lineWidth = r * 0.26), (g.lineCap = 'round');
    g.beginPath(), g.moveTo(x + Math.cos(a) * r * 0.36, y + Math.sin(a) * r * 0.36), g.quadraticCurveTo(x + Math.cos(a + 0.35) * r * 0.85, y + Math.sin(a + 0.35) * r * 0.85, x + Math.cos(a + 1.05) * r * 0.95, y + Math.sin(a + 1.05) * r * 0.95), g.stroke();
  });
}

function bank(g, w, h) {
  const m = w / 4.7, Y = (y) => h - y * m; ground(g, w, h, '#e6e4e0');
  box(g, '#5d6a63', 0, 0, w, Y(2.42)); for (const x of [0, 1.15, 2.2, 3.3]) box(g, '#8b9a90', (x + 0.06) * m, 4, 0.98 * m, Y(2.42) - 6);
  for (const x of [1.15, 3.3]) box(g, '#2d3032', x * m - 4, 0, 8, Y(2.42)); box(g, '#f1f1ec', 0, 0, w, 7);
  box(g, '#1c2036', 0, Y(2.42), w, 0.36 * m), says(g, 'EUROBANK', w * 0.5, Y(2.24), m, 'plain', m * 0.17, '#d9dbe4');
  box(g, '#1c2036', 0, Y(2.06), 0.7 * m, 1.3 * m), box(g, '#3f7fa6', 0.1 * m, Y(1.9), 0.5 * m, 0.95 * m);
  for (const x of [1.3, 2.35]) box(g, '#c9cac8', x * m, Y(2), 0.86 * m, 2 * m), box(g, '#1d2124', (x + 0.08) * m, Y(1.95), 0.7 * m, 1.9 * m), box(g, '#5f7772', (x + 0.08) * m, Y(0.8), 0.7 * m, 0.7 * m), box(g, '#eceeea', (x + 0.32) * m, Y(1.5), 0.2 * m, 0.26 * m);
  box(g, '#7c1f46', 3.52 * m, Y(2.04), 1.1 * m, 2.04 * m), box(g, '#1f2445', 3.6 * m, Y(2), 0.94 * m, 2 * m), box(g, '#b9bcbd', 3.76 * m, Y(1.62), 0.6 * m, 0.82 * m), box(g, '#33424c', 3.86 * m, Y(1.52), 0.4 * m, 0.3 * m), box(g, '#6b7073', 3.86 * m, Y(1.08), 0.4 * m, 0.13 * m);
  box(g, '#3f8fd0', 3.7 * m, Y(0.68), 0.56 * m, 0.68 * m), box(g, '#2f6fae', 3.8 * m, Y(0.55), 0.36 * m, 0.55 * m);
}
function crown(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#171c33'), f.addColorStop(0.75, '#3b4668'), f.addColorStop(1, '#c9cede'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  box(g, '#1b203a', 0, 0, h * 0.9, h), box(g, '#1b203a', w - h * 0.9, 0, h * 0.9, h), mark(g, h * 0.45, h * 0.5, h * 0.24), mark(g, w - h * 0.45, h * 0.5, h * 0.24), says(g, 'EUROBANK', w * 0.46, h * 0.45, w * 0.36, 'plain', h * 0.42, '#f3f4f7');
}
/** The two closed shops: a half wheel of white bars above, painted shutters below. */
const closed = (seed, blue) => (g, w, h) => {
  const r = dice(seed), low = h * 0.44, cx = w * 0.5; ground(g, w, h, '#77706a');
  (g.strokeStyle = '#d8d3c8'), (g.lineWidth = w * 0.017), g.beginPath(), g.arc(cx, low, w * 0.25, Math.PI, 0);
  for (let k = 1; k < 6; k++) { const a = Math.PI * (1 + k / 6); g.moveTo(cx + Math.cos(a) * w * 0.05, low + Math.sin(a) * w * 0.05), g.lineTo(cx + Math.cos(a) * w * 0.25, low + Math.sin(a) * w * 0.25); }
  g.moveTo(cx, low - w * 0.25), g.lineTo(cx, 0), g.moveTo(cx - w * 0.19, low - w * 0.17), g.lineTo(w * 0.1, 0), g.moveTo(cx + w * 0.19, low - w * 0.17), g.lineTo(w * 0.9, 0);
  for (const x of [0.09, 0.91]) g.moveTo(w * x, 0), g.lineTo(w * x, low); g.moveTo(0, low * 0.52), g.lineTo(w * 0.09, low * 0.52), g.moveTo(w * 0.91, low * 0.52), g.lineTo(w, low * 0.52), g.stroke();
  const scrawl = (col, wide, x0, x1, y0, y1, n) => { (g.strokeStyle = col), (g.lineWidth = wide), (g.lineCap = g.lineJoin = 'round'), g.beginPath(); for (let k = 0; k < n; k++) { const x = x0 + ((x1 - x0) * (k + r())) / n, y = y0 + (y1 - y0) * r(); k ? g.quadraticCurveTo(x - 14 + 28 * r(), y0 + (y1 - y0) * r(), x, y) : g.moveTo(x, y); } g.stroke(); };
  scrawl('rgba(165,28,38,.85)', 9, w * 0.02, w * 0.98, low * 0.56, low * 0.98, 34), scrawl('rgba(165,28,38,.8)', 5, 0, w, low * 0.7, low, 40);
  box(g, blue ? '#4a4644' : '#6f716f', 0, low, w, h - low);
  if (blue) {
    box(g, '#a9b9ba', w * 0.5, low, w * 0.5, h - low);
    scrawl('#e07a35', 12, w * 0.03, w * 0.47, low + 14, h - 14, 13), scrawl('#e07a35', 6, w * 0.03, w * 0.47, low + 10, h - 10, 9);
    for (const [x, a] of [[0.53, 0.15], [0.75, 0.21]]) { g.beginPath(), g.roundRect(w * x, low + 16, w * a, h - low - 34, 24), (g.fillStyle = '#2f7f9d'), g.fill(), (g.strokeStyle = '#eef0ea'), (g.lineWidth = 6), g.stroke(); }
    scrawl('#eef0ea', 5, w * 0.54, w * 0.95, low + 30, h - 26, 12);
  } else scrawl('#e8e8e2', 10, w * 0.02, w * 0.98, low + 14, h - 16, 26), scrawl('#26282a', 4, w * 0.02, w * 0.98, low + 14, h - 16, 26);
  (g.fillStyle = 'rgba(30,30,30,.55)'); for (let k = 1; k < 6; k++) g.fillRect((w * k) / 6, low, 2, h - low); box(g, '#5c5650', 0, low - 3, w, 5);
};
function inox(g, w, h) {
  const low = h * 0.52; ground(g, w, h, '#a7a7ac'); box(g, '#d9a92f', 0, h * 0.25, w, h * 0.105);
  const f = g.createLinearGradient(0, h * 0.14, 0, h * 0.47); f.addColorStop(0, '#26262a'), f.addColorStop(0.42, '#77777b'), f.addColorStop(0.5, '#d5d5d8'), f.addColorStop(0.58, '#8a8a8e'), f.addColorStop(1, '#1d1d20');
  box(g, '#b9b9bd', w * 0.3, h * 0.24, w * 0.32, h * 0.12), says(g, 'inox', w * 0.46, h * 0.29, w * 0.36, 'plain', h * 0.35, f, 900);
  says(g, 'ΜΠΑΝΙΟ', w * 0.09, h * 0.12, w * 0.14, 'plain', h * 0.055, '#2d2d30'), says(g, 'ΚΟΥΖΙΝΑ', w * 0.24, h * 0.06, w * 0.16, 'plain', h * 0.055, '#2d2d30');
  for (const [x, y, a] of [[0.68, 0.06, 0.13], [0.85, 0.12, 0.11], [0.8, 0.475, 0.16]]) for (let k = 0; k < 7; k++) box(g, '#3b3b3e', w * (x + (a * k) / 7), h * y, w * a * 0.1, h * 0.035);
  box(g, '#8f8f8b', 0, low, w, h - low);
  for (const [x, a, cut] of [[0.01, 0.1, 0.45], [0.13, 0.1, 0.2], [0.25, 0.09, 0], [0.67, 0.11, 0], [0.8, 0.09, 0.2], [0.905, 0.085, 0.55]]) { box(g, '#39413f', w * x, low + 8, w * a, h - low - 16), box(g, 'rgba(190,205,200,.22)', w * x, low + 8, w * a * 0.5, h - low - 16); if (cut) box(g, '#8f8f8b', w * x, low + (h - low) * cut, w * a, 7); }
  box(g, '#17191a', w * 0.355, low + 4, w * 0.3, h - low - 8); for (let k = 0; k <= 12; k++) box(g, '#a9aaa8', w * (0.355 + 0.0242 * k), low + 4, 5, h - low - 8);
}
function fascia(g, w, h) {
  ground(g, w, h, '#58585c'), box(g, '#4a4a4e', 0, h * 0.55, w, 2);
  box(g, '#e9e7df', w * 0.03, h * 0.06, w * 0.2, h * 0.6), box(g, '#d9a92f', w * 0.03, h * 0.3, w * 0.2, h * 0.13), says(g, 'inox', w * 0.12, h * 0.37, w * 0.12, 'plain', h * 0.42, '#2a2a2c', 900), box(g, '#1e1e1e', w * 0.03, h * 0.68, w * 0.2, h * 0.2);
  for (let k = 0; k < 5; k++) box(g, '#c99a3a', w * (0.055 + 0.032 * k), h * 0.73, w * 0.014, h * 0.09);
  says(g, 'INO', w * 0.33, h * 0.44, w * 0.15, 'plain', h * 0.72, '#8d8d91', 900), (g.strokeStyle = '#b4b4b8'), (g.lineWidth = w * 0.022), g.beginPath(), g.moveTo(w * 0.42, h * 0.72), g.lineTo(w * 0.5, 0), g.moveTo(w * 0.42, h * 0.15), g.lineTo(w * 0.5, h), g.stroke();
  says(g, 'design', w * 0.65, h * 0.68, w * 0.24, 'brush', h * 0.5, '#f4f4f2');
}
const cube = (g, w, h) => { ground(g, w, h, '#e6e4dc'), box(g, '#d9a92f', 0, h * 0.4, w, h * 0.2), says(g, 'inox', w * 0.46, h * 0.5, w * 0.8, 'plain', h * 0.62, '#2a2a2c', 900); };
function empty(g, w, h) {
  ground(g, w, h, '#232524'); for (let k = 0; k < 4; k++) box(g, k % 2 ? '#2c302e' : '#303532', (w * k) / 4 + 3, 0, w / 4 - 6, h * 0.42);
  box(g, '#8f8f8d', 0, h * 0.42, w, 8), box(g, '#d9d8d0', 0, h * 0.5, w, h * 0.5); const r = dice(5);
  for (let k = 0; k < 16; k++) (g.fillStyle = '#3c4640'), g.beginPath(), g.arc(w * (0.03 + 0.94 * r()), h * (0.86 + 0.05 * r()), 3 + 4 * r(), 0, 7), g.fill();
  for (let k = 1; k < 5; k++) box(g, '#5b5d5b', (w * k) / 5, h * 0.42, 5, h * 0.58);
}
function play(g, w, h) {
  ground(g, w, h, '#4c4845'), box(g, '#5d5753', w * 0.04, h * 0.06, w * 0.8, h * 0.3), box(g, '#e8e8e2', w * 0.14, h * 0.02, w * 0.36, 4), swirl(g, w * 0.3, h * 0.22, h * 0.1);
  box(g, '#9a9a98', 0, h * 0.38, w, h * 0.12), says(g, 'play', w * 0.1, h * 0.43, w * 0.12, 'plain', h * 0.12, '#2f62b5', 800), swirl(g, w * 0.2, h * 0.44, h * 0.045);
  const r = dice(9); box(g, '#2e2b27', 0, h * 0.5, w, h * 0.5);
  for (const [x, a] of [[0, 0.2], [0.29, 0.21], [0.62, 0.17], [0.81, 0.19]]) { box(g, '#46542c', w * x, h * 0.53, w * a, h * 0.33); for (let k = 0; k < 230; k++) box(g, ['#6f7d3f', '#8c9450', '#35431f', '#58683a'][k % 4], w * (x + a * r() * 0.97), h * (0.53 + 0.31 * r()), 5, 4); }
  for (const x of [0.21, 0.51, 0.585]) box(g, '#b98d64', w * x, h * 0.5, w * 0.03, h * 0.5);
}
const swirls = (g, w, h) => { ground(g, w, h, '#b9b9bb'), swirl(g, w * 0.36, h * 0.5, h * 0.42), swirl(g, w * 0.5, h * 0.5, h * 0.42); };
const one = (g, w, h) => { ground(g, w, h, '#b9b9bb'), swirl(g, w * 0.3, h * 0.5, h * 0.42); };
const menu = (g, w, h) => { ground(g, w, h, '#1b1a1c'), (g.strokeStyle = '#8d8d8d'), (g.lineWidth = 3), g.strokeRect(2, 2, w - 4, h - 4); const r = dice(3); for (let k = 0; k < 13; k++) { const a = w * (k < 2 ? 0.62 : 0.4 + 0.3 * r()); box(g, '#d8d8d4', (w - a) / 2, h * (0.1 + 0.065 * k), a, k < 2 ? 7 : 3); } };

const sash = (seed) => (g, w, h) => {
  const r = dice(seed); ground(g, w, h, '#eeece4');
  for (let k = 0; k < 4; k++) { const x = w * (0.02 + 0.243 * k), a = w * 0.225; box(g, '#4b5a66', x, h * 0.05, a, h * 0.9); if (r() < 0.65) { box(g, '#c9c9c0', x, h * 0.05, a, h * 0.9); for (let n = 0; n < 6; n++) box(g, '#a4a69f', x + (a * (n + 0.4)) / 6, h * 0.05, 3, h * 0.9); } }
};
const mid = [2.85, 7.9, 13.15, 18.5, 23.5, 29.4], bays = [0.1, 5.5, 10.7, 15.9, 21, 26, 32.1];
const block = {
  name: 'pireos-h11 block', at: AT, seed: 26274, levels: 3, gf: 4.3, fh: 2.9, back: 0, first: 9, paint: CREAM, slab: [0.2, PALE], worn: 0.08, flats: { rail: 'none', cloth: false },
  ring: [[-0.5, 0.1, 2], [-5.1, -3.3, 2], [2.4, -13.1, 2], [7, -9.7, 2], [11.8, -15.9, 2], [30.53, -1.69, 1], [10.91, 23.96, 2], [-7.84, 9.8, 2]],
  frames: { V: { wall: 5 }, E: { wall: 6 }, R: { wall: 4 } },
  storeys: { 4: [[23.5, 'blind']], 5: [[32.29, 'blind']], 6: [[23.49, 'blind']] },
  plain: [['V', 0, null, -0.8, 4.3, 0, CREAM, 0.1], ['E', 0, null, -0.8, 4.3, 0, CREAM, 0.12], ['R', 0, null, -0.8, 4.3, 0, CREAM, 0.12]],
  boxes: [
    ...mid.flatMap((u) => [['V', u - 1.6, u + 1.6, 7.8, 9.5, 0, 0.03, 0xf4f1e8], ['V', u - 0.95, u + 0.95, 5.1, 5.32, 0, 0.3, 0xcdb88e], ['V', u - 0.95, u + 0.95, 7.62, 7.84, 0, 0.3, 0xcdb88e], ...[-1.3, 0, 1.3].map((d) => ['V', u + d - 0.05, u + d + 0.05, 6.72, 7.1, 0, 0.35, PALE])]),
    ...bays.map((u) => ['V', u - 0.05, u + 0.05, 4.3, 9.98, 0, 0.1, 0xd9d2ba]),
    ['V', -0.5, 32.8, 7.1, 7.24, 0, 0.5, PALE], ['V', -0.9, 33.2, 9.98, 10.24, 0, 0.95, PALE], ['E', 0, 23.48, 9.98, 10.24, 0, 0.9, PALE], ['R', 0, 23.48, 9.98, 10.24, 0, 0.9, PALE],
    ['V', 4.72, 5.1, -0.8, 3.45, 0, 0.2, 0xdfd09c], ['V', 9.8, 10.3, -0.8, 3.45, 0, 0.2, 0xdfd09c], ['V', 15.2, 15.68, -0.8, 3.45, 0, 0.2, 0x7b7b78], ['V', 20.42, 20.75, -0.8, 3.45, 0, 0.25, 0x8a8a87], ['V', 20.75, 21, -0.8, 3.45, 0, 0.35, RUST], ['V', 25.32, 26, -0.8, 3.45, 0, 0.4, RUST], ['V', 26, 26.38, -0.8, 3.45, 0, 0.3, 0x77777a],
    ['V', -0.25, 4.55, 3.45, 4.1, 0, 1.4, 0xf1efea], ['V', -0.2, 4.5, 4.1, 4.86, 0, 1.38, 0x1b203a],
    ['V', 5.05, 15.5, 3.45, 3.78, 0, 1.4, PALE], ['V', 5.05, 15.5, 3.78, 4.3, 0, 0.7, CREAM],
    ['V', 16, 21.9, 3.45, 3.6, 0, 1.5, SLATE], ['V', 16, 21.9, 3.6, 4.7, 0, 1.05, GREY], ['V', 22.4, 26.8, 3.45, 4.45, 0, 1.45, SLATE], ['V', 27.2, 33, 3.45, 4.4, 0, 1.5, SILVER], ['R', 0, 2.6, 3.45, 4.4, 0, 0.7, SILVER],
    ...[[-0.6, CREAM], [4.57, CREAM], [10.1, CREAM], [15.5, CREAM], [21.92, 0x9a9a98], [26.75, 0xb0b0ac]].flatMap(([u, c]) => [['V', u, u + 0.45, 3.4, 4.0, 0, 1.58, c], ['V', u + 0.05, u + 0.4, 4.0, 4.75, 0, 1.3, c]]),
    ['V', 21, 32.3, 1.95, 2.03, 1.5, 1.57, 0x3a3a3c], ...[21.05, 23.2, 28.4, 30.4, 32.25].map((u) => ['V', u - 0.04, u + 0.04, -0.4, 2.03, 1.5, 1.57, 0x3a3a3c]),
    ['V', 24.4, 25.3, 1.4, 3.3, 1.6, 1.7, 0x1b1a1c], ['V', 24.42, 24.5, -0.4, 1.4, 1.62, 1.68, 0x1b1a1c], ['V', 25.2, 25.28, -0.4, 1.4, 1.62, 1.68, 0x1b1a1c],
    ['V', 31, 32.2, 1.1, 3.2, 2.4, 2.5, 0x1b1a1c], ['V', 31.02, 31.1, -0.4, 1.1, 2.42, 2.48, 0x1b1a1c], ['V', 32.1, 32.18, -0.4, 1.1, 2.42, 2.48, 0x1b1a1c],
    ['V', 16.3, 17.2, 2.55, 3.35, 1.8, 2.05, 0xd5d4cc], ['V', 14.6, 15.4, 4.36, 4.95, 0, 0.35, 0xdedcd2], ['V', 5.6, 6.4, 4.32, 4.85, 0, 0.35, 0xdedcd2],
    ...[1.9, 3.2].flatMap((u) => [['V', u, u + 0.05, -0.4, 0.9, 2.3, 2.35, 0x3f8296], ['V', u + 0.85, u + 0.9, -0.4, 0.9, 2.3, 2.35, 0x3f8296], ['V', u, u + 0.9, 0.86, 0.91, 2.3, 2.35, 0x3f8296]]),
  ],
  rounds: [['V', 16.75, 1.92, 0.08, 1, 2.55, 0xa9adb0], ['V', 16.75, 1.92, 0.1, -0.4, 1, 0xb0483f]],
  boards: [
    ...mid.flatMap((u, k) => [['V', u - 1.15, u + 1.15, 5.38, 6.62, 0.07, `sash${k % 3}`], ['V', u - 1.15, u + 1.15, 8.03, 9.27, 0.07, `sash${(k + 1) % 3}`, k % 3 ? 0 : 0.12]]),
    ...['E', 'R'].flatMap((f) => [4, 11.5, 19].flatMap((u, k) => [[f, u - 1.15, u + 1.15, 5.38, 6.62, 0.07, `sash${k}`], [f, u - 1.15, u + 1.15, 8.03, 9.27, 0.07, `sash${(k + 2) % 3}`]])),
    ['V', 0, 4.7, 0, 3.45, 0.06, 'bank', 0.3], ['V', -0.2, 4.5, 4.1, 4.86, 1.42, 'crown', 0.7], ['V', 5.1, 9.8, 0, 3.45, 0.06, 'orange'], ['V', 10.3, 15.2, 0, 3.45, 0.06, 'white'],
    ['V', 15.7, 20.4, 0, 3.45, 0.06, 'inox', 0.1], ['V', 16, 21.9, 3.6, 4.72, 1.5, 'fascia', 0.2, 0.4], ['V', 21, 25.3, 0, 3.45, 0.06, 'empty'], ['V', 26.4, 32.28, 0, 3.45, 0.06, 'play', 0.2],
    ['V', 27.25, 33, 3.47, 4.38, 1.54, 'swirls', 0.4], ['R', 0, 2.6, 3.47, 4.38, 0.74, 'one', 0.4], ['V', 24.4, 25.3, 1.4, 3.3, 1.73, 'menu'], ['V', 31, 32.2, 1.1, 3.2, 2.53, 'menu'], ['V', 16.3, 17.2, 2.55, 3.35, 2.08, 'cube', 0.2],
  ],
  pictures: { sash0: [180, 97, sash(7)], sash1: [180, 97, sash(12)], sash2: [180, 97, sash(31)], bank: [500, 367, bank], crown: [500, 81, crown], orange: [420, 308, closed(11, true)], white: [430, 303, closed(23, false)], inox: [500, 367, inox], fascia: [520, 99, fascia], empty: [320, 257, empty], play: [480, 282, play], swirls: [480, 76, swirls], one: [200, 70, one], menu: [90, 180, menu], cube: [90, 80, cube] },
  glows: [['V', 2.4, 1.8, 3.2, 3, 2, 1], ['V', 29.4, 1.8, 3, 2.6, 2, 1]],
  street: [['clear', 'V', 9, 13.5, 4, 'tree'], ['clear', 'V', 22.5, 13.5, 4, 'tree'], ['mulberry', 'V', 35.4, 2.6, 0.8]],
};

export const PORTRAITS = { '3_30': { 26274: block } };
