// Εμμανουήλ Μπενάκη with Αραχώβης in Εξάρχεια. Measured on Mapillary 1054348738756017, 320094010081278, 327924985946369, 1365089773961860, 826116198789095, 361097365831777 (November 2021)
// and on 3156445817930916, 561612281804917, 683797429611249, 790713221910095, 162940512803903 (April 2022).
// The map's outline of the low white building takes in its pergola: the wall itself stands three metres behind, so its ground floor is on a frame of its own.
import { BIG, OFFICE, SMALL, SHOP, ground, says } from './draw.js';

const AT = [101, -1183];
// The game's mulberry stands bare in winter; the ones here keep their leaves, so tall orange trees stand in for them.
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** Lettering nobody can read: loops, as on the photographs, without the words that stand there. */
const tag = (g, x, y, w, h, col, seed, thick = 3) => {
  const r = dice(seed * 7919), n = Math.max(3, Math.round((w / h) * 1.5)), b = w / n; (g.strokeStyle = col), (g.lineWidth = thick), (g.lineJoin = g.lineCap = 'round');
  for (let k = 0; k < n; k++) {
    const c = x + b * (k + 0.5), t = y + h * 0.2 * r(), kind = (k + seed) % 3; g.beginPath();
    if (kind === 0) g.moveTo(c - b * 0.6, t + h * 0.7), g.bezierCurveTo(c + b * 0.9, t + h * 0.9, c + b * 0.5, t - h * 0.4, c - b * 0.1, t + h * 0.3), g.quadraticCurveTo(c - b * 0.2, t + h * 0.9, c + b * 0.6, t + h * 0.6);
    else if (kind === 1) g.moveTo(c - b * 0.5, t + h * 0.6), g.quadraticCurveTo(c - b * 0.2, t - h * 0.3, c, t + h * 0.7), g.quadraticCurveTo(c + b * 0.2, t - h * 0.1, c + b * 0.6, t + h * 0.65);
    else g.moveTo(c - b * 0.5, t + h * 0.65), g.bezierCurveTo(c, t + h * 0.2, c + b * 0.2, t + h * 1.5, c - b * 0.15, t + h), g.quadraticCurveTo(c - b * 0.1, t + h * 0.3, c + b * 0.6, t + h * 0.5);
    g.stroke();
  }
};
/** Swollen letters that lean on each other, with an outline and a shine. */
const blob = (g, x, y, w, h, fill, line, seed) => {
  const r = dice(seed * 7919), n = Math.max(2, Math.round((w / h) * 1.5)), b = w / n; (g.lineJoin = 'round'), (g.lineWidth = Math.max(2, h * 0.06));
  for (let k = 0; k < n; k++) {
    const c = x + b * (k + 0.5), t = y + h * 0.12 * r(), d = h * (0.8 + 0.08 * r()), q = b * (0.5 + 0.12 * r()), kind = Math.floor(r() * 3); (g.fillStyle = fill), (g.strokeStyle = line);
    g.beginPath(), g.moveTo(c - q, t + d * 0.15), g.bezierCurveTo(c - q * 0.4, t - d * 0.1, c + q, t - d * 0.05, c + q, t + d * 0.25), g.bezierCurveTo(c + q * 1.1, t + d * 0.5, c + q * 0.5, t + d * 0.5, c + q, t + d * 0.8), g.bezierCurveTo(c + q * 0.7, t + d * 1.1, c - q * 0.6, t + d * 1.05, c - q, t + d * 0.9), g.bezierCurveTo(c - q * 0.6, t + d * 0.6, c - q * 1.1, t + d * 0.4, c - q, t + d * 0.15), g.fill(), g.stroke();
    g.beginPath(); if (kind === 0) g.ellipse(c, t + d * 0.5, q * 0.2, d * 0.2, 0.2, 0, 7); else if (kind === 1) g.moveTo(c, t + d), g.lineTo(c + q * 0.1, t + d * 0.62), g.moveTo(c, t + d * 0.32), g.lineTo(c + q * 0.3, t + d * 0.3); else g.moveTo(c + q, t + d * 0.45), g.lineTo(c - q * 0.1, t + d * 0.42), g.moveTo(c - q, t + d * 0.68), g.lineTo(c, t + d * 0.7); g.stroke();
    (g.strokeStyle = 'rgba(255,255,255,.35)'), g.beginPath(), g.moveTo(c - q * 0.65, t + d * 0.2), g.lineTo(c - q * 0.1, t + d * 0.1), g.stroke();
  }
};
const bills = (g, x, y, w, h, n, seed) => { const r = dice(seed); for (let k = 0; k < n; k++) { const a = x + (w * k) / n, b = (w / n) * 0.88, t = y + h * 0.25 * r(), c = h * (0.6 + 0.15 * r()); (g.fillStyle = ['#d9d5cb', '#8c2a25', '#2c2b2e', '#c8542a', '#d8c23a', '#b9b6ae', '#3c7f73'][Math.floor(r() * 7)]), g.fillRect(a, t, b, c), (g.fillStyle = r() > 0.5 ? 'rgba(20,20,20,.65)' : 'rgba(240,235,225,.75)'); for (let j = 1; j < 5; j++) g.fillRect(a + b * 0.12, t + c * 0.17 * j, b * (0.4 + 0.35 * r()), c * 0.06); } };
const slats = (g, x, y, w, h, col, dark, step = 6) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let k = 2; k < h; k += step) g.fillRect(x, y + k, w, 2); };

const PLASTER = '#ecdcd2';
const windows = (g, m, Y, list, col = '#8d8070') => { for (const [u, a] of list) (g.fillStyle = '#c9b5a5'), g.fillRect(u * m - 4, Y(5.75), a * m + 8, 2.35 * m), slats(g, u * m, Y(5.7), a * m, 2.2 * m, col, '#5f564b'); };
/** The sleeper under his blanket, all along the wall; in two halves, since one picture would be too wide. */
const sleeper = (half) => (g, w, h) => {
  const W = w * 2, m = W / 12.42, Y = (y) => h - y * m; g.translate(-half * w, 0), ground(g, W, h, PLASTER);
  const r = dice(11); (g.fillStyle = '#37342f'), g.fillRect(0, Y(2.5), W, 2.5 * m), (g.fillStyle = '#7d766c'), g.fillRect(0, Y(0.4), W, 0.4 * m);
  const shape = (pts, col) => { (g.fillStyle = col), g.beginPath(), pts.forEach(([u, y], k) => (k ? g.lineTo(u * m, Y(y)) : g.moveTo(u * m, Y(y)))), g.closePath(), g.fill(); };
  shape([[2.3, 2.4], [2.1, 3.6], [3, 4.9], [4.2, 5.4], [5.2, 6], [10.8, 6], [11.4, 4.4], [11.2, 2.4]], '#5b5854');
  for (let k = 0; k < 120; k++) { const u = 2.3 + 7.4 * r(), y = 2.6 + 3.2 * r(); (g.strokeStyle = ['#ebe8e1', '#1d1c1b', '#c4c0b8', '#45423f'][k % 4]), (g.lineWidth = m * (0.06 + 0.12 * r())), g.beginPath(), g.moveTo(u * m, Y(y)), g.bezierCurveTo((u + 0.7) * m, Y(y + 0.45), (u + 1.3) * m, Y(y - 0.4), (u + 2.2) * m, Y(y + 0.15)), g.stroke(); }
  windows(g, m, Y, [[1.2, 1.2]]), windows(g, m, Y, [[4.4, 1.15], [7.3, 1.15], [10.1, 1.1]], '#94794b');
  shape([[2.4, 3.4], [2.8, 4.8], [3.7, 5.2], [4.4, 4.7], [4, 3.7], [3.2, 3.2]], '#8a6a3c'), shape([[8.2, 5.9], [10.6, 5.9], [10.3, 5], [9.2, 4.3], [8.3, 4.9]], '#b58c42'), shape([[8.8, 3.9], [9.8, 4.4], [10.4, 3.6], [9.4, 3]], '#a27a3c');
  shape([[10.9, 3.5], [10.9, 4.8], [11.4, 5.5], [12.2, 5.4], [12.42, 4.6], [12.2, 3.5], [11.6, 3.1]], '#b98d52'), shape([[11, 4.9], [11.4, 5.8], [12.3, 5.7], [12.42, 4.2], [12.1, 5], [11.6, 5.2]], '#2b241e');
  (g.strokeStyle = '#3a2817'), (g.lineWidth = m * 0.05), g.beginPath(); for (const [a, b, c, d] of [[11.05, 4.45, 11.45, 4.35], [11.7, 4.4, 12.1, 4.5], [11.5, 4.4, 11.45, 3.9], [11.3, 3.65, 11.8, 3.65], [11.1, 4.7, 11.5, 4.6]]) g.moveTo(a * m, Y(b)), g.lineTo(c * m, Y(d)); g.stroke();
  for (let u = 9.6; u < 12.3; u += 0.22) (g.fillStyle = '#c9c4ba'), g.fillRect(u * m, Y(3.3), m * 0.1, m * 0.8);
  for (let y = 5.4; y > 3; y -= 0.32) tag(g, 0.08 * m, Y(y), 0.95 * m, m * 0.16, '#3c3a3a', Math.round(y * 90), 1.4);
  blob(g, 0.9 * m, Y(2.9), 1.6 * m, 1.5 * m, '#d8d5cd', '#1b1a1a', 5), blob(g, 2.8 * m, Y(2.3), 1.5 * m, 0.9 * m, '#b46a6d', '#2a2224', 6), blob(g, 6.4 * m, Y(2.2), 4.4 * m, 1.6 * m, '#c9c8c2', '#141414', 9);
  tag(g, 2.7 * m, Y(2.85), 1.2 * m, 0.4 * m, '#b2404d', 21), tag(g, 4 * m, Y(2.8), 1.7 * m, 0.4 * m, '#c9c92f', 22, 4), tag(g, 5.8 * m, Y(2.8), 1.6 * m, 0.35 * m, '#d5cb3a', 23), tag(g, 6.2 * m, Y(0.9), 4.6 * m, 0.4 * m, '#a32832', 24, 4);
  bills(g, 0.1 * m, Y(1.9), 0.8 * m, 1.6 * m, 1, 3), bills(g, 2.5 * m, Y(1.9), 0.9 * m, 1.5 * m, 1, 8), bills(g, 5 * m, Y(1.9), 1.2 * m, 1.1 * m, 2, 9);
  (g.fillStyle = '#4c3c34'), g.fillRect(11.15 * m, Y(2.2), 0.8 * m, 1.8 * m), tag(g, 11.2 * m, Y(1.8), 0.6 * m, 1.1 * m, '#d06aa0', 31, 3);
};
function bennaki(g, w, h) {
  const m = w / 13.68, Y = (y) => h - y * m; ground(g, w, h, PLASTER);
  windows(g, m, Y, [[7.3, 1.25], [11.1, 1.2]]);
  (g.fillStyle = '#4a3b30'), g.beginPath(), g.ellipse(0.9 * m, Y(3.6), 1.35 * m, 2.2 * m, 0, 0, 7), g.fill(), (g.fillStyle = '#cfc4b2'), g.fillRect(0.25 * m, Y(5.5), 1.4 * m, 2.6 * m), (g.fillStyle = '#93734a'), g.fillRect(0.45 * m, Y(5.3), m, 2.3 * m), (g.strokeStyle = '#2e241c'), (g.lineWidth = 3), g.beginPath(), g.arc(1.1 * m, Y(4.6), 0.25 * m, 0, 7), g.stroke();
  (g.fillStyle = '#a63127'), g.fillRect(0, Y(2.6), 4.1 * m, 1.5 * m), blob(g, 0, Y(2.6), 4 * m, 1.3 * m, '#c9a24a', '#7b1f1c', 41);
  (g.fillStyle = '#c7b4a5'), g.fillRect(3.7 * m, Y(5.4), 1.4 * m, 0.9 * m), (g.fillStyle = '#3b3632'), g.fillRect(3.9 * m, Y(5.3), m, 0.7 * m);
  (g.fillStyle = '#cbb8aa'), g.fillRect(4 * m, Y(3.6), 1.6 * m, 3.6 * m), (g.fillStyle = '#4d2f27'), g.fillRect(4.2 * m, Y(3.4), 1.2 * m, 3.3 * m), (g.fillStyle = '#2e1c18'), g.fillRect(4.78 * m, Y(3.4), 2, 3.3 * m);
  tag(g, 3.4 * m, Y(4.3), 1.9 * m, 0.4 * m, '#4a5a8a', 51, 2), tag(g, 5.7 * m, Y(5), 1.4 * m, 0.8 * m, '#2a2727', 52), tag(g, 5.6 * m, Y(3.6), 1.6 * m, 0.7 * m, '#5a4152', 53, 4), tag(g, 8.9 * m, Y(5.1), 1 * m, m, '#2d2c30', 54), tag(g, 10 * m, Y(5.4), m, 1.1 * m, '#3e5a80', 55), blob(g, 9.2 * m, Y(3.8), 1.4 * m, 1.1 * m, '#cbbdb4', '#5b5552', 56), tag(g, 11 * m, Y(3), 1.8 * m, 0.3 * m, '#2f2b2b', 57), blob(g, 11.2 * m, Y(2.75), 1.4 * m, 0.35 * m, '#69a04a', '#3f7a34', 58);
  const face = 13 * m, e = m; (g.fillStyle = '#5a5858'), g.beginPath(), g.ellipse(face, Y(4), 0.5 * e, 0.85 * e, 0, 0, 7), g.fill(), (g.fillStyle = '#8d8a88'), g.beginPath(), g.ellipse(face - 0.1 * e, Y(3.9), 0.33 * e, 0.65 * e, 0, 0, 7), g.fill(), (g.fillStyle = '#252526'), g.beginPath(), g.ellipse(face, Y(4.65), 0.58 * e, 0.36 * e, 0, Math.PI, 0), g.fill(), g.fillRect(face - 0.75 * e, Y(4.68), 1.2 * e, 0.14 * e), g.fillRect(face - 0.32 * e, Y(4.25), 0.18 * e, 0.07 * e), g.fillRect(face + 0.02 * e, Y(4.25), 0.18 * e, 0.07 * e), g.fillRect(face - 0.22 * e, Y(3.6), 0.28 * e, 0.06 * e);
  (g.fillStyle = 'rgba(70,55,55,.35)'), g.fillRect(5.7 * m, Y(1.4), 8 * m, 1.4 * m), bills(g, 5.8 * m, Y(2.5), 7.8 * m, 1.1 * m, 13, 61), bills(g, 11 * m, Y(1.4), 2.6 * m, 0.9 * m, 4, 62), tag(g, 6 * m, Y(1.1), 4.6 * m, 0.7 * m, '#43363a', 63, 3);
}
const CREAM = 0xecdcd2, TRIM = 0xd2bfb1, IRON = 0x2b2a2b;
const hole = (g, w, h) => { ground(g, w, h, '#cdbbae'), (g.fillStyle = '#4b4745'), g.fillRect(w * 0.12, h * 0.05, w * 0.76, h * 0.95), (g.fillStyle = '#9a8f86'), g.fillRect(w * 0.12, h * 0.05, w * 0.14, h * 0.95), (g.fillStyle = '#6f6157'), g.fillRect(w * 0.3, h * 0.5, w * 0.5, h * 0.5); };
const caps = (f, us) => us.flatMap((u) => [[f, u, u + 0.42, 6.35, 10.1, 0, 0.12, 0xe6d8cb], [f, u - 0.08, u + 0.5, 10.1, 10.65, 0, 0.2, 0xb9a99b]]);
const mural = {
  name: 'mpenaki-arachovis mural', at: AT, seed: 28248, levels: 2, gf: 6, fh: 4.9, back: 0, first: 9, sun: true, paint: CREAM, slab: [0.2, TRIM], worn: 0.45,
  ring: [[-12.5, 15.3, 1], [-2, 8.7, 1], [5.4, 20.2, 0], [-2.8, 25.4, 2], [-4.6, 22.6, 2], [-3.5, 21.9, 2], [-5.1, 19.5, 2], [-8.5, 21.6, 0]],
  frames: { A: { wall: 0 }, B: { wall: 1 } },
  storeys: { 0: [[12.42, 'blind']], 1: [[13.68, 'blind']] },
  plain: [['A', 0, null, -0.8, 6, 0, CREAM], ['B', 0, null, -0.8, 6, 0, CREAM]],
  boxes: [
    ['A', 3.5, 11.3, 6, 6.25, 0, 1.15, 0x6b625b], ['B', 0, 8.1, 6, 6.25, 0, 1.15, 0x6b625b],
    ...[3.9, 6, 8.4, 10.6].map((u) => ['A', u, u + 0.22, 5.55, 6, 0, 0.8, 0x4c4642]), ...[0.6, 2.9, 5.2, 7.5].map((u) => ['B', u, u + 0.22, 5.55, 6, 0, 0.8, 0x4c4642]),
    ...caps('A', [3.7, 6.1, 8.5, 10.9]), ...caps('B', [1.6, 4, 6.4]),
    ['A', 0, 12.42, 10.75, 11, 0, 0.12, TRIM], ['B', 0, 13.68, 10.75, 11, 0, 0.12, TRIM], ['A', 0, 12.5, 11.1, 11.4, -0.1, 0.5, 0xc4ae9f], ['B', 0, 13.68, 11.11, 11.39, -0.1, 0.48, 0xc4ae9f],
    ['A', 2.9, 11.6, 11.4, 11.95, -0.4, 0.05, 0xcdbbae], ['B', 0.2, 7.5, 11.4, 11.95, -0.4, 0.05, 0xcdbbae],
  ],
  rails: [['A', 3.55, 11.25, 6.25, 1, 1.08, 'ornate', IRON], ['B', 0.05, 8.05, 6.25, 1, 1.08, 'ornate', IRON]],
  boards: [['A', 0, 6.21, 0, 5.95, 0.04, 'sleeper0'], ['A', 6.21, 12.42, 0, 5.95, 0.04, 'sleeper1'], ['B', 0, 13.68, 0, 5.95, 0.04, 'bennaki'],
    ['A', 1.1, 2.4, 7, 9.7, 0.05, 'hole'], ...[4.6, 7, 9.4].map((u) => ['A', u, u + 1.25, 6.25, 9.8, 0.05, 'hole']), ['B', 11.1, 12.4, 7, 9.7, 0.05, 'hole'], ...[0.25, 2.5, 4.9].map((u) => ['B', u, u + 1.25, 6.25, 9.8, 0.05, 'hole'])],
  pictures: { sleeper0: [420, 402, sleeper(0)], sleeper1: [420, 402, sleeper(1)], bennaki: [700, 304, bennaki], hole: [60, 150, hole] },
  street: [['clear', 'B', -1.7, 2, 1.5, 'tree']],
  panes: [],
};

const YELLOW = 0xf2dd92, WHITE = 0xece7da, TEAL = 0x7fb8a4, WOOD = 0x8f5a2c;
const shutter = (col, dark, ink, seed) => (g, w, h) => { slats(g, 0, 0, w, h, col, dark, 7), (g.fillStyle = dark), g.fillRect(0, 0, w, h * 0.13), blob(g, w * 0.08, h * 0.55, w * 0.84, h * 0.36, 'rgba(190,195,200,.45)', ink, seed), tag(g, w * 0.1, h * 0.3, w * 0.75, h * 0.17, ink, seed + 3, 3); };
const french = (lit) => (g, w, h) => { ground(g, w, h, '#ece7da'), (g.fillStyle = '#8f5a2c'), g.fillRect(w * 0.05, h * 0.06, w * 0.24, h * 0.94), g.fillRect(w * 0.71, h * 0.06, w * 0.24, h * 0.94), (g.fillStyle = '#6b411d'); for (let y = h * 0.1; y < h; y += 7) g.fillRect(w * 0.08, y, w * 0.18, 2), g.fillRect(w * 0.74, y, w * 0.18, 2); (g.fillStyle = lit ? '#e3c388' : '#4d5a60'), g.fillRect(w * 0.33, h * 0.1, w * 0.34, h * 0.86), (g.fillStyle = '#f2efe6'), g.fillRect(w * 0.485, h * 0.06, w * 0.03, h * 0.94), g.fillRect(w * 0.3, h * 0.27, w * 0.4, h * 0.025); };
function entrance(g, w, h) { // 7.4 m: the cellar door, the marble door of the house, the window beside it
  const m = w / 7.4, Y = (y) => h - y * m; ground(g, w, h, '#f2dd92'); (g.fillStyle = '#d8c077'); for (let y = 0.6; y < 4.8; y += 0.6) g.fillRect(0, Y(y), w, 2);
  slats(g, 0.5 * m, Y(4.3), 1.2 * m, 1.4 * m, '#8f5a2c', '#6b411d'), (g.fillStyle = '#2f2723'), g.fillRect(0.5 * m, Y(2.4), 1.1 * m, 2.4 * m);
  (g.fillStyle = '#d9d6cf'), g.beginPath(), g.roundRect(2.1 * m, Y(4.35), 2.6 * m, 4.6 * m, 0.4 * m), g.fill(), (g.fillStyle = '#241f1d'), g.fillRect(2.55 * m, Y(3.9), 1.7 * m, 3.7 * m), (g.strokeStyle = '#6d6259'), (g.lineWidth = 2), g.beginPath(); for (let k = 1; k < 8; k++) g.moveTo((2.55 + 0.2125 * k) * m, Y(3.8)), g.lineTo((2.55 + 0.2125 * k) * m, Y(0.9)); g.moveTo(2.55 * m, Y(3)), g.lineTo(4.25 * m, Y(3)), g.stroke();
  slats(g, 5.6 * m, Y(4.2), 1.3 * m, 1.7 * m, '#8f5a2c', '#6b411d'), (g.fillStyle = '#f0ebdf'), g.beginPath(), g.arc(5.95 * m, Y(1.85), 0.17 * m, 0, 7), g.arc(6.5 * m, Y(1.85), 0.17 * m, 0, 7), g.fill(), (g.fillStyle = '#3a332b'), g.fillRect(5.8 * m, Y(1), 0.9 * m, 0.7 * m);
}
const F = [0, 1, 2].map((k) => 5 + 3.7 * k);
const bay = (f, us, wide = 1.9) => F.flatMap((y) => us.map((u) => [f, u - wide / 2, u + wide / 2, y - 0.1, y + 0.14, 0, 1, WHITE]));
const bow = (f, u, o, r, a) => [[f, u, o, r, 4.55, 16.1, WHITE, -a, a], [f, u, o, r + 0.95, 16.35, 16.65, TEAL, -a, a], [f, u, o, r + 0.35, 16.65, 17.1, TEAL, -a, a],
  ...F.flatMap((y, k) => [[f, u, o, r + 0.12, y + 0.95, y + 3, 0, -a * 0.78, a * 0.78, BIG, 3, OFFICE, k + 1], ...[-0.86, -0.34, 0.18, 0.7].map((c) => [f, u, o, r + 0.15, y + 0.9, y + 3.05, WOOD, a * c, a * (c + 0.16)]), [f, u, o, r + 0.05, y + 0.2, y + 0.7, 0xeed98a, -a * 0.7, a * 0.7]])];
const yellow = {
  name: 'mpenaki-arachovis yellow', at: AT, seed: 3605, levels: 4, gf: 5, fh: 3.7, back: 0, first: 9, sun: true, paint: YELLOW, slab: [0.2, WHITE], worn: 0.12,
  ring: [[14.2, -5.8, 0], [18.4, 0.6, 2], [17.3, 1.2, 2], [22, 8.4, 2], [26.4, 5.5, 2], [30.6, 11.7, 0], [17.8, 20.1, 1], [16.2, 17.7, 2], [15.7, 18, 1], [4.3, 0.7, 1]],
  frames: { S: { wall: 6 }, B: { wall: 8 }, A: { wall: 9 } },
  storeys: { 6: [[2.85, 'blind']], 8: [[20.75, 'blind']], 9: [[11.86, 'blind']] },
  plain: [['B', 0, null, -0.8, 5, 0, YELLOW, 0.3], ['A', 0, null, -0.8, 5, 0, YELLOW, 0.3], ['S', 0, null, -0.8, 5, 0, YELLOW]],
  boxes: [
    ...[0.6, 1.2, 1.8, 2.4, 3, 3.6, 4.2].flatMap((y) => [['A', 0, 11.86, y, y + 0.04, 0, 0.03, 0xd8c077], ['B', 0, 13, y, y + 0.04, 0, 0.03, 0xd8c077]]),
    ['A', 0, 11.92, 4.65, 4.88, 0, 0.16, WHITE], ['B', 0, 20.75, 4.66, 4.87, 0, 0.16, WHITE],
    ...bay('A', [2.1, 9.2]), ...bay('B', [1.8, 5.2, 14.6, 18.2]),
    ['A', 0, 11.86, 15.6, 16.1, 0, 0.14, WHITE], ['B', 0, 20.75, 15.61, 16.09, 0, 0.14, WHITE], ['A', 0, 12.7, 16.1, 16.45, -0.2, 0.9, TEAL], ['B', -0.9, 20.75, 16.11, 16.44, -0.2, 0.9, TEAL],
  ],
  rounds: [...bow('A', 5.7, -0.6, 1.6, 67), ...bow('B', 9.8, -0.9, 2, 62)],
  rails: F.flatMap((y) => [['A', [2.1, 9.2]], ['B', [1.8, 5.2, 14.6, 18.2]]].flatMap(([f, us]) => us.map((u) => [f, u - 0.92, u + 0.92, y + 0.14, 0.95, 0.95, 'ornate', IRON]))),
  boards: [
    ['A', 0.9, 3.4, 0, 3.7, 0.06, 'grey'], ['A', 4.6, 6.8, 0, 3.9, 0.06, 'brown'], ['A', 7.9, 10.4, 0, 3.7, 0.06, 'grey'],
    ['B', 0.8, 2.9, 0, 3.8, 0.06, 'grey'], ['B', 3.9, 6.4, 0, 3.9, 0.06, 'brown'], ['B', 8.3, 11.3, 1.2, 4.2, 0.06, 'brown'], ['B', 13, 20.4, 0, 4.6, 0.06, 'entrance'],
    ...F.flatMap((y, k) => [['A', [2.1, 9.2]], ['B', [1.8, 5.2, 14.6, 18.2]]].flatMap(([f, us]) => us.map((u, j) => (k * 2 + j * 3) % 5 === 1 ? [f, u - 0.8, u + 0.8, y + 0.15, y + 2.9, 0.05, 'lit', 0.12] : [f, u - 0.8, u + 0.8, y + 0.15, y + 2.9, 0.05, 'french']))),
  ],
  pictures: { grey: [200, 280, shutter('#8d949a', '#5f666c', '#23262b', 71)], brown: [200, 280, shutter('#6d4a40', '#4a3029', '#b7a49c', 83)], entrance: [560, 348, entrance], french: [96, 165, french(false)], lit: [96, 165, french(true)] },
  panes: [],
};

function murals(g, w, h) { // brown ribbed boards above, a wall of stones below, painted over from end to end
  slats(g, 0, 0, w, h * 0.5, '#5d4433', '#3b2a20', 5); const r = dice(91); (g.fillStyle = '#8e8b86'), g.fillRect(0, h * 0.5, w, h * 0.5);
  for (let k = 0; k < 230; k++) (g.fillStyle = ['#b4b0a9', '#9c9891', '#c6c2ba'][k % 3]), g.beginPath(), g.ellipse(w * r(), h * (0.52 + 0.46 * r()), 11, 7, r(), 0, 7), g.fill();
  blob(g, w * 0.03, h * 0.12, w * 0.5, h * 0.33, '#17130f', '#c2a37e', 92), blob(g, w * 0.02, h * 0.5, w * 0.26, h * 0.42, '#9c4a86', '#2b1d33', 93), blob(g, w * 0.3, h * 0.53, w * 0.22, h * 0.36, '#6fa58c', '#7b2f4a', 94), (g.strokeStyle = '#5f9a35'), (g.lineWidth = 12), g.beginPath(), g.arc(w * 0.62, h * 0.98, w * 0.07, Math.PI, 0), g.stroke(), blob(g, w * 0.74, h * 0.2, w * 0.2, h * 0.5, '#c78a35', '#2a211c', 95), tag(g, w * 0.55, h * 0.6, w * 0.16, h * 0.14, '#201d1c', 96);
}
function doors(g, w, h) { // 7.47 m of painted shutters, blue, green, purple, with orange between
  const m = w / 7.47, Y = (y) => h - y * m; ground(g, w, h, '#e6e3da'); const door = (u, a, col, dark, seed) => { (g.fillStyle = '#1c1b1c'), g.fillRect((u - 0.1) * m, Y(4), (a + 0.2) * m, 3.4 * m), slats(g, u * m, Y(3.88), a * m, 3.2 * m, col, dark, 6), (g.fillStyle = '#d2452a'), g.fillRect(u * m, Y(1.6), 0.75 * m, 0.9 * m), tag(g, (u + 0.3) * m, Y(3), (a - 0.6) * m, 0.8 * m, '#1f2226', seed, 3); };
  door(0.4, 3.2, '#5aa3b8', '#3a7488', 101), door(4.8, 2.4, '#5da66a', '#3d7a4a', 102), (g.fillStyle = '#e0672a'), g.fillRect(3.8 * m, Y(4), 0.25 * m, 3.4 * m), g.fillRect(7.25 * m, Y(4), 0.22 * m, 3.4 * m);
}
function blue(g, w, h) { ground(g, w, h, '#e4e2dc'), (g.fillStyle = '#4f9cc4'), g.beginPath(), g.moveTo(0, h), g.lineTo(0, h * 0.55), g.quadraticCurveTo(w * 0.4, h * 0.25, w, h * 0.5), g.lineTo(w, h), g.fill(), tag(g, w * 0.1, h * 0.12, w * 0.7, h * 0.09, '#2b2b2e', 111, 2), blob(g, w * 0.55, h * 0.66, w * 0.4, h * 0.22, '#7a5fae', '#23305a', 112), bills(g, w * 0.08, h * 0.38, w * 0.62, h * 0.26, 5, 113), bills(g, w * 0.14, h * 0.6, w * 0.5, h * 0.26, 4, 114); }
function poppies(g, w, h) { ground(g, w, h, '#eceae4'); for (const [x, y, s] of [[0.35, 0.4, 1], [0.62, 0.22, 0.8], [0.72, 0.5, 0.7]]) (g.strokeStyle = '#4a5a44'), (g.lineWidth = 2), g.beginPath(), g.moveTo(w * x, h * y), g.quadraticCurveTo(w * (x + 0.08), h * 0.75, w * 0.52, h), g.stroke(), (g.fillStyle = '#c33a34'), g.beginPath(), g.ellipse(w * x - 6 * s, h * y, 11 * s, 9 * s, 0.4, 0, 7), g.ellipse(w * x + 7 * s, h * y - 2, 11 * s, 9 * s, -0.4, 0, 7), g.fill(), (g.fillStyle = '#2a1a1a'), g.beginPath(), g.arc(w * x, h * y, 3 * s, 0, 7), g.fill(); }
function pillar(g, w, h) { ground(g, w, h, '#cfcac0'), tag(g, w * 0.15, h * 0.2, w * 0.6, h * 0.2, '#2a2929', 121, 2), bills(g, w * 0.1, h * 0.42, w * 0.8, h * 0.22, 1, 122), tag(g, w * 0.1, h * 0.7, w * 0.7, h * 0.22, '#a3343a', 123, 2); }
const CHALK = 0xe2dfd6;
const posts = [0.1, 4.2, 8.4, 12.6, 16.64], row = [0.4, 3.6, 7];
const white = {
  name: 'mpenaki-arachovis pergola', at: AT, seed: 10943, levels: 3, gf: 4.7, fh: 3.5, back: 2, first: 9, sun: true, paint: CHALK, slab: [0.25, 0xd6d2c8],
  ring: [[4.2, -34.6, 0], [10.2, -25.3, 0], [13.4, -20.2, 0], [9.5, -17.7, 1], [7.1, -21.2, 1], [0.9, -17.1, 2], [3.2, -13.6, 1], [-2.5, -9.8, 1], [-11.9, -24, 2]],
  frames: { D: { wall: 3 }, C: { wall: 4 }, R: { wall: 5 }, A: { wall: 6 }, B: { wall: 7 }, I: { wall: 7, from: [0, -3], to: [17.04, -3] }, end: { wall: 7, from: [0, 0], to: [0, -3] } },
  storeys: { 3: [[4.19, 'blind']], 4: [[7.47, 'blind']], 5: [[4.24, 'blind']], 6: [[6.87, 'blind']], 7: [[17.04, 'blind']] },
  plain: [['D', 0, null, -0.8, 4.7, 0, CHALK, 0.3], ['C', 0, null, -0.8, 4.7, 0, CHALK], ['R', 0, null, -0.8, 4.7, 0, CHALK, 0.3], ['A', 3, null, -0.8, 4.7, 0, CHALK], ['I', 0, null, -0.8, 4.7, 0, 0x6e675e], ['end', 0, null, -0.8, 4.7, 0, CHALK]],
  floors: [['B', [[0, 0], [17.04, 0], [17.04, -3.05], [0, -3.05]], 4.66, false, 0xc9c5ba]],
  boxes: [
    ...posts.map((u) => ['B', u, u + 0.4, -0.8, 4.3, -0.4, 0, 0xcfcac0]), ['B', 0, 17.04, 4.3, 4.7, -0.3, 0, CHALK], ['A', 0, 3, 4.31, 4.69, -0.3, 0, CHALK],
    ...Array.from({ length: 13 }, (_, k) => ['B', 0.9 + 1.25 * k, 1.02 + 1.25 * k, 4.42, 4.64, -3, -0.3, 0xe6e3da]),
    // the open pergola in the notch of the house, before the painted doors
    ...row.map((u) => ['C', u, u + 0.35, -0.8, 4.4, 3.5, 3.85, 0xdedbd2]), ['C', 0, 7.47, 4.4, 4.65, 3.5, 3.85, CHALK], ...Array.from({ length: 8 }, (_, k) => ['C', 0.3 + 0.95 * k, 0.42 + 0.95 * k, 4.42, 4.62, 0, 3.5, CHALK]),
    ['A', 0.4, 4.4, 4.7, 15.2, -7, -1.4, 0xe9e7e0],
  ],
  rails: [['B', 0.1, 16.9, 4.75, 1, -0.2, 'bars', 0xc9c7c0], ['A', 0.1, 3.3, 4.75, 1, -0.2, 'bars', 0xc9c7c0], ['C', 0.1, 7.3, 4.75, 1, -0.2, 'bars', 0xc9c7c0]],
  boards: [['I', 0, 17.04, 0, 4.3, 0.05, 'murals'], ['C', 0, 7.47, 0, 4.3, 0.05, 'doors'], ['A', 3.05, 6.8, 0, 4, 0.05, 'blue'], ['A', 0.8, 3.9, 10.4, 14.8, -1.36, 'poppies'], ...posts.map((u) => ['B', u + 0.02, u + 0.38, 0, 2.6, 0.03, 'pillar']), ...row.map((u) => ['C', u + 0.02, u + 0.33, 0, 2.6, 3.88, 'pillar'])],
  rounds: [['A', 0.9, 1.3, 0.62, -0.1, 1.05, 0x4c9fce], ['A', 0.9, 1.3, 0.42, 1.05, 1.45, 0x4c9fce]],
  pictures: { murals: [700, 177, murals], doors: [520, 299, doors], blue: [260, 277, blue], poppies: [90, 126, poppies], pillar: [36, 200, pillar] },
  street: [['clear', 'C', 3, 7, 8, 'fence'], ['orange', 'A', 3.1, 2.6, 2], ['orange', 'A', 7.8, 1.9, 1.9], ['plane', 'C', 8.2, 7.5, 0.8], ...[3, 5.2, 7.4, 9.6, 11.8, 14].map((u) => ['bollard', 'B', u, 0.9])],
  panes: [],
};

const CEMENT = 0xd3ccc1, FRAME = 0xd8d5cc;
const dark = (g, w, h) => { const n = Math.max(2, Math.round(w / 90)); ground(g, w, h, '#23282b'); for (let k = 0; k < n; k++) (g.fillStyle = '#30383b'), g.fillRect((w * k) / n + 4, h * 0.2, w / n - 8, h * 0.76), (g.fillStyle = 'rgba(190,205,205,.12)'), g.fillRect((w * (k + 0.3)) / n, h * 0.2, w / n / 5, h * 0.76); (g.fillStyle = '#b77f3c'), g.fillRect(w * 0.4, h * 0.22, w * 0.18, h * 0.09); tag(g, w * 0.1, h * 0.72, w * 0.35, h * 0.14, '#a7a49b', 131, 2); };
const G = 0x2f8a68;
const block = {
  name: 'mpenaki-arachovis arcade', at: AT, seed: 12084, levels: 6, gf: 4.2, fh: 3.1, back: 1, first: 1, sun: true, paint: CEMENT, slab: [0.2, 0xd6d1c6], worn: 0.25, flats: { rail: 'wall', cloth: G, stripes: false },
  ring: [[-18.6, -20.1, 1], [-9.9, -5.4, 1], [-12, -4.1, 1], [-9.4, 0.3, 1], [-17, 5.4, 0], [-26.2, -9.4, 2], [-27.9, -12.6, 2], [-24.9, -14.4, 2], [-25.8, -15.9, 0]],
  frames: { B: { wall: 0 }, K: { wall: 1 }, P: { wall: 2 }, A: { wall: 3 }, I: { wall: 0, from: [0, -2.46], to: [17.08, -2.46] }, end: { wall: 0, from: [17.08, -2.46], to: [17.08, 0] } },
  storeys: { 0: [[2.6, 'blind'], [9.8, 'flats'], [17.08, 'flats']], 1: [[2.47, 'blind']], 2: [[5.11, 'blind']], 3: [[2.4, 'blind'], [9.15, 'flats']] },
  plain: [['P', 0, null, -0.8, 4.2, 0, 0x8b857b, 0.5], ['A', 0, null, -0.8, 4.2, 0, 0x8b857b, 0.5], ['I', 0, null, -0.8, 4.2, 0, 0x716c64], ['end', 0, null, -0.8, 4.2, 0, 0x8b857b]],
  floors: [['B', [[0, 0], [17.08, 0], [17.08, -2.5], [0, -2.5]], 4.18, false, 0x9d978c]],
  panes: [...[0, 1, 2, 3].map((k) => ['B', 0.7, 1.9, 5.1 + 3.1 * k, 6.6 + 3.1 * k, 0.04, BIG, OFFICE, 1, k + 1]), ...[0, 1, 2, 3].map((k) => ['A', 0.7, 1.9, 5.1 + 3.1 * k, 6.6 + 3.1 * k, 0.04, BIG, OFFICE, 1, k + 1])],
  boxes: [
    ...[0.05, 4.4, 8.6, 12.8, 16.6].map((u) => ['B', u, u + 0.45, -0.8, 4.2, -0.45, 0, FRAME]), ['B', 0, 17.08, 3.8, 4.2, -0.3, 0, FRAME], ['K', 0, 2.44, 3.81, 4.19, -0.3, 0, FRAME],
    ['P', 0, 0.45, -0.8, 4.2, 0, 0.18, FRAME], ['P', 3.6, 4.05, -0.8, 4.2, 0, 0.18, FRAME], ['P', 0, 4.05, 3.75, 4.2, 0, 0.2, FRAME], ['P', 2.3, 2.6, 4.2, 16.6, 0, 0.06, 0xb5ada0],
    ...[0.05, 4.3, 8.7].map((u) => ['A', u, u + 0.42, -0.8, 4.2, 0, 0.18, FRAME]), ['A', 0, 9.15, 3.8, 4.2, 0, 0.2, FRAME],
  ],
  cloths: [['A', 2.8, 8.8, 9.9, 1.5, 0.9, G], ['A', 2.8, 8.8, 13, 1.5, 0.6, G]],
  boards: [['P', 0.45, 3.6, 0, 3.7, 0.06, 'dark'], ['A', 0.5, 4.25, 0, 3.7, 0.06, 'dark'], ['A', 4.75, 8.65, 0, 3.7, 0.06, 'dark'], ...[0.4, 4.6, 8.8, 13].map((u) => ['I', u, u + 3.7, 0, 3.6, 0.06, 'dark'])],
  pictures: { dark: [280, 276, dark] },
  street: [['clear', 'A', -1.6, 1.1, 1.5, 'tree'], ['clear', 'A', 5.9, 1.1, 1.5, 'tree'], ['orange', 'A', 8.2, 2.2, 2], ['bush', 'A', 6.2, 2, 1.2], ['bush', 'A', 4.4, 2.2, 1.1], ['orange', 'A', 1.6, 2, 1], ...[3.2, 7, 10.8, 14.5].map((u) => ['orange', 'B', u, 1.4, 1.5])],
};

function market(g, w, h) { // 7 m: the shut shop with its red sign, then the door of the house
  const m = w / 7, Y = (y) => h - y * m; ground(g, w, h, '#8d867c');
  slats(g, 0.1 * m, Y(2.9), 1.7 * m, 2.9 * m, '#4a4d4f', '#303335'), tag(g, 0.2 * m, Y(2), 1.4 * m, 1.1 * m, '#d8d6d0', 141, 3), (g.fillStyle = '#4f9a52'), g.fillRect(2 * m, Y(2.6), 1.8 * m, 2.5 * m), (g.fillStyle = 'rgba(235,245,225,.6)'); for (let y = 2.45; y > 0.3; y -= 0.17) for (let k = 0; k < 4; k++) g.fillRect((2.1 + 0.43 * k) * m, Y(y), (0.24 + 0.1 * ((k + Math.round(y * 6)) % 2)) * m, 2.5);
  (g.fillStyle = '#9b9c99'), g.fillRect(0, Y(3.5), 4.2 * m, 0.6 * m), tag(g, 0.4 * m, Y(3.45), 3 * m, 0.4 * m, '#33363a', 142, 3), (g.fillStyle = '#c5402c'), g.fillRect(0.1 * m, Y(4.4), 4.1 * m, 0.9 * m), says(g, 'any time...markets', 1.75 * m, Y(3.95), 3 * m, 'plain', 0.34 * m, '#f3ddd2');
  (g.fillStyle = '#e6df6a'), g.beginPath(), g.arc(3.75 * m, Y(3.97), 0.38 * m, 0, 7), g.fill(), (g.strokeStyle = '#4a4a20'), (g.lineWidth = 2), g.beginPath(), g.arc(3.75 * m, Y(3.97), 0.22 * m, 0.3, 2.8), g.stroke();
  (g.fillStyle = '#c5bcb0'), g.fillRect(4.4 * m, Y(4.4), 2.6 * m, 4.4 * m), (g.fillStyle = '#5a5653'), g.fillRect(4.6 * m, Y(4.3), 2.2 * m, 0.9 * m), (g.fillStyle = '#2b2d33'), g.fillRect(4.8 * m, Y(2.6), 1.7 * m, 2.6 * m), (g.fillStyle = '#4c5660'), g.fillRect(5.05 * m, Y(2.3), 0.75 * m, 1.9 * m), tag(g, 4.6 * m, Y(3.3), 1.5 * m, 0.4 * m, '#26262a', 143, 3), tag(g, 6.55 * m, Y(2.4), 0.35 * m, 1.8 * m, '#b03040', 144, 2);
}
const PALE = 0xdcd8ce;
const next = {
  name: 'mpenaki-arachovis market', at: AT, seed: 3636, levels: 5, gf: 5, fh: 3.05, back: 0, first: 1, sun: true, paint: PALE, slab: [0.22, 0xe4e1d8], flats: { rail: 'wall', iron: 0xe0ddd4, cloth: false },
  ring: [[14.2, -5.8, 1], [23.3, -11.7, 0], [34.1, 4.6, 2], [28.3, 8.3, 2], [24.4, 2.4, 2], [21.1, 4.6, 0]],
  frames: { A: { wall: 0 } }, storeys: { 0: [[5.4, 'flats'], [10.84, 'flats']] },
  plain: [['A', 0, null, -0.8, 5, 0, 0xa8a196, 0.6]],
  panes: [['A', 0.4, 3.5, 0.2, 3.2, 0.05, SHOP, SMALL]],
  boards: [['A', 3.8, 10.8, 0, 4.4, 0.06, 'market']],
  pictures: { market: [560, 352, market] },
  boxes: [],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_22': { 28248: mural, 3605: yellow, 10943: white, 12084: block, 3636: next } };
