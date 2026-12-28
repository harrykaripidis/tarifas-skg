// The closed cinema Άστρον on Λεωφόρος Κηφισίας. Measured on Mapillary 658925355444692 (August 2022), 1655960861417333, 1453269791755758, 1977739395757999 and 4695543997220841 (January 2022).
// The photographs disagree by up to two metres along the front: both were stretched to the two ends of the wall, and then the pillars agree.
import { ground, says } from './draw.js';

const AT = [2503, -1444];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const LILAC = 0x9c99ca, lilac = '#9c99ca', CREAM = 0xd9d3c6, cream = '#cfc8b8', BEIGE = 0xb7a08c;

/** Strokes of a spray can that spell nothing. */
const scrawl = (g, x, y, w, h, col, thick, seed, n = 6) => {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = g.lineJoin = 'round'), g.beginPath();
  for (let k = 0; k < n; k++) { const a = x + (w * k) / n, b = w / n; const m = a + b * 0.45, c = y + h * (0.35 + 0.3 * r()); if (r() < 0.45) g.moveTo(a + b * 0.8, c), g.ellipse(m, c, b * 0.35, h * (0.25 + 0.15 * r()), 0, 0, 5 + r()); else g.moveTo(a + b * 0.1, y + h * r() * 0.3), g.lineTo(a + b * (0.1 + 0.2 * r()), y + h * (0.75 + 0.25 * r())), g.quadraticCurveTo(a + b * 1.1, c, a + b * 0.3, y + h * 0.1 * r()), g.lineTo(a + b, y + h * (0.6 + 0.4 * r())); }
  g.stroke();
};
/** Boards under years of torn posters. */
const torn = (g, x, y, w, h, seed) => {
  const r = dice(seed); g.save(), g.beginPath(), g.rect(x, y, w, h), g.clip(), (g.fillStyle = '#a5a39f'), g.fillRect(x, y, w, h);
  for (let k = 0; k < (w * h) / 70; k++) {
    (g.fillStyle = ['#d6d4cf', '#c9c7c3', '#e3e1dc', '#a3a2a0', '#c0c1c3', '#d3cfc6', r() < 0.4 ? '#5a5b60' : '#cfcdc9', '#dcdbd8', r() < 0.4 ? '#8795a6' : '#d9d8d6', r() < 0.3 ? '#b98a80' : '#bdbbb8'][Math.floor(r() * 10)]);
    const a = x + w * r(), b = y + h * r(), c = 3 + 11 * r() * r() * 2, d = 3 + 15 * r(); g.beginPath(), g.moveTo(a, b), g.lineTo(a + c, b + 5 * r()), g.lineTo(a + c * (0.6 + 0.5 * r()), b + d), g.lineTo(a - 4 * r(), b + d * 0.8), g.fill();
  }
  (g.fillStyle = 'rgba(40,38,36,.25)'), g.fillRect(x, y + h * 0.95, w, h * 0.05), g.restore();
};
const reds = (g, x, y, w, h, n, rows) => {
  for (let i = 0; i < n; i++) for (let j = 0; j < rows; j++) {
    const a = x + (w * i) / n, b = y + (h * j) / rows, c = w / n - 2, d = h / rows - 2;
    (g.fillStyle = '#c3202d'), g.fillRect(a, b, c, d), (g.fillStyle = '#7d1420'), g.beginPath(), g.arc(a + c * 0.5, b + d * 0.45, c * 0.24, 0, 7), g.fill(), (g.fillStyle = '#eccfcb'), g.fillRect(a + c * 0.12, b + d * 0.1, c * 0.5, 2), g.fillRect(a + c * 0.12, b + d * 0.78, c * 0.72, 3), g.fillRect(a + c * 0.12, b + d * 0.88, c * 0.5, 2);
  }
};
const seam = (g, x, y, h) => ((g.fillStyle = '#4b4947'), g.fillRect(x, y, 3, h));

function left(g, w, h) {
  ground(g, w, h, '#81776a'); (g.fillStyle = '#4e4340'), g.fillRect(w * 0.03, h * 0.06, w * 0.29, h * 0.94), (g.fillStyle = '#6d4a48'), g.fillRect(w * 0.06, h * 0.55, w * 0.23, h * 0.42);
  (g.strokeStyle = '#2f2a29'), (g.lineWidth = 2), g.beginPath(); for (let k = 1; k < 8; k++) g.moveTo(w * (0.03 + 0.036 * k), h * 0.08), g.lineTo(w * (0.03 + 0.036 * k), h * 0.52); g.stroke();
  (g.fillStyle = '#9a8b78'), g.fillRect(w * 0.33, 0, w * 0.1, h), scrawl(g, w * 0.35, h * 0.3, w * 0.05, h * 0.4, '#3a3532', 3, 5, 2);
  (g.fillStyle = '#394039'), g.fillRect(w * 0.45, h * 0.06, w * 0.53, h * 0.94), (g.fillStyle = '#242a2b'), g.fillRect(w * 0.64, h * 0.1, w * 0.32, h * 0.44), (g.fillStyle = '#6b4c37'), g.fillRect(w * 0.63, h * 0.58, w * 0.34, h * 0.4);
  for (const [x, y] of [[0.67, 0.27], [0.77, 0.3], [0.5, 0.35]]) (g.fillStyle = '#cfccc4'), g.fillRect(w * x, h * y, w * 0.07, h * 0.12);
  scrawl(g, w * 0.07, h * 0.2, w * 0.2, h * 0.12, '#b9b4ae', 3, 7, 4), scrawl(g, w * 0.07, h * 0.68, w * 0.2, h * 0.13, '#b5384a', 4, 8, 4), scrawl(g, w * 0.47, h * 0.72, w * 0.14, h * 0.13, '#d9d9d2', 4, 9, 3), scrawl(g, w * 0.66, h * 0.68, w * 0.28, h * 0.14, '#cbbfae', 4, 10, 5);
}
function first(g, w, h) {
  ground(g, w, h, cream), (g.fillStyle = '#b8722f'), g.fillRect(0, h * 0.13, w, h * 0.23), torn(g, 0, h * 0.37, w, h * 0.63, 11);
  (g.fillStyle = '#85847f'), g.fillRect(w * 0.02, h * 0.82, w * 0.5, h * 0.17), (g.fillStyle = '#66645f'); for (let y = h * 0.83; y < h * 0.98; y += 7) g.fillRect(w * 0.02, y, w * 0.5, 2);
  reds(g, w * 0.02, h * 0.4, w * 0.52, h * 0.38, 4, 2), seam(g, w * 0.56, h * 0.37, h * 0.63);
}
function middle(g, w, h) {
  ground(g, w, h, cream), torn(g, 0, h * 0.38, w, h * 0.62, 23); (g.fillStyle = '#4c456b'), g.fillRect(0, h * 0.12, w, h * 0.26), scrawl(g, w * 0.03, h * 0.18, w * 0.3, h * 0.12, '#a9a3bd', 4, 12, 5);
  (g.fillStyle = '#c9b22c'), g.fillRect(w * 0.4, h * 0.12, w * 0.27, h * 0.88), (g.fillStyle = '#8f8437'), g.fillRect(w * 0.4, h * 0.72, w * 0.27, h * 0.28), torn(g, w * 0.43, h * 0.76, w * 0.21, h * 0.2, 31);
  scrawl(g, w * 0.46, h * 0.17, w * 0.15, h * 0.05, '#3c3618', 3, 13, 5), scrawl(g, w * 0.44, h * 0.25, w * 0.19, h * 0.05, '#3c3618', 3, 14, 6);
  (g.fillStyle = '#26262a'), g.fillRect(w * 0.4, h * 0.36, w * 0.26, h * 0.16), (g.fillStyle = '#c9c7c1'); for (let k = 0; k < 3; k++) g.fillRect(w * 0.42, h * (0.385 + 0.045 * k), w * (0.22 - 0.03 * k), h * 0.018);
  (g.fillStyle = '#3b3b3a'), g.fillRect(w * 0.44, h * 0.55, w * 0.19, h * 0.15), (g.fillStyle = '#b8b6af'); for (let k = 0; k < 4; k++) g.fillRect(w * 0.45, h * (0.565 + 0.033 * k), w * 0.17, h * 0.018);
  (g.fillStyle = '#c3a878'), g.beginPath(), g.moveTo(w * 0.86, h * 0.16), g.lineTo(w * 0.86, h * 0.31), g.lineTo(w * 0.79, h * 0.31), g.fill(), g.beginPath(), g.moveTo(w * 0.875, h * 0.18), g.lineTo(w * 0.92, h * 0.31), g.lineTo(w * 0.875, h * 0.31), g.fill(), g.fillRect(w * 0.78, h * 0.325, w * 0.15, h * 0.02);
  (g.fillStyle = '#c89a3c'), g.fillRect(w * 0.1, h * 0.46, w * 0.14, h * 0.1); seam(g, w * 0.39, h * 0.38, h * 0.62), seam(g, w * 0.67, h * 0.38, h * 0.62);
}
function last(g, w, h) {
  ground(g, w, h, cream), scrawl(g, w * 0.03, h * 0.12, w * 0.86, h * 0.22, '#c0262d', 9, 15, 7), torn(g, 0, h * 0.37, w, h * 0.63, 47), (g.fillStyle = '#3a393b'), g.fillRect(0, h * 0.365, w, 5);
  (g.fillStyle = '#3f8fc0'), g.fillRect(w * 0.37, h * 0.55, w * 0.06, h * 0.09), reds(g, w * 0.44, h * 0.4, w * 0.53, h * 0.38, 4, 2), seam(g, w * 0.36, h * 0.38, h * 0.62);
}
function right(g, w, h) {
  ground(g, w, h, '#bdb7ab'); (g.fillStyle = '#59645a'), g.fillRect(0, h * 0.05, w * 0.61, h * 0.95), (g.fillStyle = '#78866f'), g.fillRect(0, h * 0.05, w * 0.35, h * 0.2);
  torn(g, w * 0.02, h * 0.34, w * 0.52, h * 0.52, 59), scrawl(g, w * 0.03, h * 0.17, w * 0.36, h * 0.12, '#c6cabf', 5, 16, 5), scrawl(g, w * 0.46, h * 0.68, w * 0.13, h * 0.2, '#4fa58c', 4, 18, 3), seam(g, w * 0.3, h * 0.34, h * 0.66);
  (g.fillStyle = '#232427'), g.fillRect(w * 0.7, h * 0.04, w * 0.25, h * 0.96), (g.fillStyle = '#383a3d'), g.fillRect(w * 0.73, h * 0.08, w * 0.19, h * 0.88), scrawl(g, w * 0.76, h * 0.4, w * 0.12, h * 0.25, '#8d8c88', 3, 19, 2);
}
/** Steel windows with dusty panes. */
const steel = (n, broken) => (g, w, h) => {
  ground(g, w, h, '#c9c7c0'); const b = w / n, r = dice(77);
  for (let k = 0; k < n; k++) for (const [y, a] of [[0.03, 0.33], [0.39, 0.58]]) { const f = g.createLinearGradient(0, h * y, b, h * (y + a)); f.addColorStop(0, broken ? '#aeb5b0' : '#7f8a90'), f.addColorStop(1, broken ? '#8f9993' : '#4d565b'), (g.fillStyle = f), g.fillRect(k * b + 4, h * y, b - 8, h * a); }
  if (broken) for (const [x, y] of [[0.42, 0.17], [0.12, 0.66], [0.86, 0.72], [0.1, 0.2]]) { (g.fillStyle = '#191b1d'), g.beginPath(); for (let k = 0; k < 7; k++) { const s = 0.05 + 0.11 * r(); g.lineTo(w * x + w * s * Math.cos(k * 0.9), h * y + h * s * Math.sin(k * 0.9)); } g.fill(); }
  else (g.fillStyle = '#c98a5a'), g.beginPath(), g.arc(w * 0.9, h * 0.19, h * 0.1, 0, 7), g.fill();
};
/** The big painting between the windows: its letters belong to a football club, so only their shapes are here. */
function mural(g, w, h) {
  ground(g, w, h, '#a9a6cf'), (g.fillStyle = '#6fae45'), g.fillRect(0, 0, w, h * 0.34); g.lineJoin = g.lineCap = 'round';
  const fat = (pts, t, col, edge) => { for (const [c, d] of [[edge, t + 7], [col, t]]) { (g.strokeStyle = c), (g.lineWidth = d), g.beginPath(); pts.forEach(([x, y], k) => (k ? g.lineTo(w * x, h * y) : g.moveTo(w * x, h * y))); g.stroke(); } };
  for (const p of [[[0.12, 0.1], [0.14, 0.3], [0.22, 0.2], [0.27, 0.31]], [[0.45, 0.1], [0.36, 0.12], [0.38, 0.3], [0.48, 0.28]], [[0.65, 0.09], [0.56, 0.11], [0.58, 0.29], [0.68, 0.27]], [[0.78, 0.31], [0.76, 0.1], [0.9, 0.11], [0.8, 0.21]]]) fat(p, 13, '#f1f0ec', '#3c4a34');
  fat([[0.16, 0.9], [0.12, 0.55], [0.25, 0.46], [0.36, 0.56], [0.33, 0.92]], 22, '#e9e8e4', '#4d4b48'), fat([[0.6, 0.5], [0.67, 0.46], [0.67, 0.92]], 20, '#b5b0a0', '#4d4b48'), fat([[0.78, 0.48], [0.93, 0.5], [0.84, 0.67], [0.94, 0.8], [0.79, 0.92]], 18, '#e9e8e4', '#4d4b48');
  g.fillStyle = '#39a574'; for (const [x, y] of [[0.46, 0.66], [0.53, 0.66], [0.495, 0.56]]) g.beginPath(), g.arc(w * x, h * y, w * 0.034, 0, 7), g.fill(); g.fillRect(w * 0.488, h * 0.66, w * 0.014, h * 0.15);
}
function name(g, w, h) {
  ground(g, w, h, lilac); const f = g.createLinearGradient(0, h * 0.5, 0, h); f.addColorStop(0, 'rgba(225,222,240,0)'), f.addColorStop(1, 'rgba(225,222,240,.22)'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  [...'ΑΣΤΡΟΝ'].forEach((c, k) => says(g, c, w * (0.17 + 0.128 * k), h * 0.5, w * 0.085, 'plain', h * 0.27, '#cfa08c', 400));
}

const astron = {
  name: 'kifisias-h6 astron', at: AT, seed: 4797, levels: 2, gf: 4.2, fh: 5.1, back: 0, first: 9, sun: false, paint: LILAC, slab: [0.2, CREAM],
  ring: [[-17.3, 2.2, 1], [-38.5, -15.3, 0], [-43, -19.3, 2], [-35.9, -29.6, 2], [-5, -11.2, 2], [-3.7, -12.1, 0], [5.2, -4.8, 1], [-9.2, 10.1, 0]],
  frames: { S: { wall: 0 }, E: { wall: 6 } },
  storeys: { 0: [[27.56, 'blind']], 6: [[20.75, 'blind']] },
  plain: [['E', 0, null, -0.8, 4.2, 0, 0xc4bdae, 0.4], ['S', 0, null, -0.8, 9.3, 0.02, BEIGE, 0.6]],
  boxes: [
    // the hall behind is higher than the front, which hides it from the avenue
    ['S', 0, 27.4, 9.3, 13.3, -12, 0, BEIGE],
    ['E', 4, 16.6, 9.2, 10.6, -10, 0.03, LILAC], ['E', 3.4, 17.2, 10.6, 10.82, -10, 0.85, CREAM],
    ['E', 0, 4, 9.15, 9.38, 0, 0.18, CREAM], ['E', 16.6, 20.75, 9.15, 9.38, 0, 0.18, CREAM],
    ...[4, 7.8, 12.5, 16.4].map((u) => ['E', u - 0.2, u + 0.2, 4.2, 10.6, 0, 0.2, CREAM]),
    ['E', 3.6, 17, 3.82, 4.2, 0, 2.6, 0x8b8278], ['E', 3.55, 17.05, 4.08, 4.22, 0, 2.66, CREAM],
    ['E', 3.4, 17.1, -0.5, 0.18, 0, 3.3, 0xcfcabd], ['E', 3.6, 17, 0.1, 0.36, 0, 2.95, 0xd6d1c5], ['E', 3.8, 16.9, 0.3, 0.54, 0, 2.6, 0xc9c4b8],
    ['E', 17.1, 20.7, 3.4, 3.68, 0, 1.3, 0x4a4744], ['E', 0, 3.7, 3.02, 3.1, 0, 1.1, 0x76574a],
    ['E', 1, 1.8, 3.2, 3.75, 0, 0.32, 0xcfcdc6],
    ['E', 4.2, 7.6, 6.9, 7.05, 0, 0.14, CREAM], ['E', 8, 12.3, 6.9, 7.05, 0, 0.14, CREAM], ['E', 12.7, 16.2, 6.9, 7.05, 0, 0.14, CREAM],
    ['E', 1, 3.4, 4.7, 7.05, 0, 0.08, CREAM], ['E', 17.3, 20.1, 4.7, 7.05, 0, 0.08, CREAM],
    ...[8.6, 9.7, 10.8, 11.9].map((u) => ['E', u - 0.05, u + 0.05, 7.6, 7.7, 0, 0.3, 0x35343a]),
    ['E', 0.25, 0.37, 3.2, 8.8, 0, 0.12, 0x8a86b4], ['E', 20.35, 20.47, 3.8, 8.8, 0, 0.12, 0x8a86b4],
    ...[8.02, 12.75, 16.4].map((u) => ['E', u, u + 0.38, 0.54, 3.82, 0, 0.12, CREAM]),
  ],
  rails: [['E', 3.65, 16.95, 4.22, 0.9, 2.5, 'ornate', 0x35332f], ['E', 0, 6.1, 0, 0.95, 5.1, 'bars', 0x2e2d2c], ['E', 10.2, 20, 0, 0.95, 5.1, 'bars', 0x2e2d2c]],
  boards: [
    ['E', 0.1, 3.7, 0, 3, 0.05, 'left'], ['E', 4.6, 8, 0.55, 3.8, 0.05, 'first'], ['E', 8.42, 12.73, 0.55, 3.8, 0.05, 'middle'], ['E', 13.15, 16.38, 0.55, 3.8, 0.05, 'last'], ['E', 16.95, 20.5, 0, 3.4, 0.05, 'right'],
    ['E', 4.2, 7.6, 4.3, 6.9, 0.05, 'steel'], ['E', 12.7, 16.2, 4.3, 6.9, 0.05, 'steel'], ['E', 1.12, 3.28, 4.82, 6.92, 0.1, 'steel'], ['E', 17.42, 19.98, 4.82, 6.92, 0.1, 'broken'],
    ['E', 8, 12.3, 4.25, 6.9, 0.05, 'mural'], ['E', 8, 12.3, 7.05, 10.58, 0.06, 'name'],
  ],
  pictures: { left: [396, 330, left], first: [374, 358, first], middle: [474, 358, middle], last: [356, 358, last], right: [370, 354, right], steel: [272, 208, steel(3, false)], broken: [220, 180, steel(3, true)], mural: [344, 212, mural], name: [344, 282, name] },
  // planes stand in for the two pollarded mulberries, which the game did not draw here
  street: [['clear', 'E', 13.9, 7.7, 1.5, 'tree'], ['plane', 'E', 4.3, 3.7, 1.1], ['orange', 'E', 9.8, 4.1, 0.9], ['plane', 'E', 14.3, 4.5, 0.6], ['plane', 'E', 19.8, 4.5, 0.6]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '27_21': { 4797: astron } };
