// Ηλία Ηλιού with Κουτσονίκα. Mapillary 684793633666483, 7208519365844715, 992630981982104, 1501104594056785 and 820965082822053 (June 2023), and
// 1048627432395915, 311498071098104, 132627006010141, 326636219569728, 801734650787283 and 160017183069249 (February and March 2022).
// The photos put the ground of the map about a metre too low: heights here are counted from the foot of the pillars.
import { BIG, CAFE, DOOR, OFFICE, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [-445, 1952];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

/** Mirror glass: sky above, and below it the reflection of the houses opposite. */
const mirror = (cols, rows, low) => (g, w, h) => {
  const r = dice(cols * 31 + rows), a = w / cols, b = h / rows;
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    const t = y / rows, dark = low && t > 0.42 + 0.12 * Math.sin(x * 0.9) && x > cols * 0.22, k = Math.floor(8 * r());
    (g.fillStyle = dark ? `rgb(${84 + k},${98 + k},${102 + k})` : `rgb(${104 + 22 * t + k},${134 + 8 * t + k},${157 - 8 * t + k})`), g.fillRect(x * a, y * b, a + 1, b + 1);
    if (r() < 0.2) (g.fillStyle = 'rgba(235,242,245,.12)'), g.fillRect(x * a, y * b, a, b * 0.55);
  }
  (g.fillStyle = '#b3b5ad'); for (let x = 0; x <= cols; x++) g.fillRect(x * a - 1.3, 0, 2.6, h); for (let y = 0; y <= rows; y++) g.fillRect(0, y * b - 1.3, w, 2.6);
};
const ribs = (g, w, h) => { ground(g, w, h, '#3d6594'); (g.fillStyle = '#2f5180'); for (let x = 0; x < w; x += 9) g.fillRect(x, 0, 3, h); };
const relief = (g, text, x, y, wide, size) => (says(g, text, x + 2, y + 3, wide, 'slab', size, '#23395a', 800), says(g, text, x, y, wide, 'slab', size, '#eceae2', 800));
const mark = (g, x, y, r) => { (g.strokeStyle = '#2c9a72'), (g.lineWidth = r * 0.42); for (const [a, b] of [[0, -0.62], [-0.68, 0.45], [0.68, 0.45]]) { g.beginPath(); for (let k = 0; k < 6; k++) g.lineTo(x + a * r + 0.55 * r * Math.cos(k * 1.047), y + b * r + 0.55 * r * Math.sin(k * 1.047)); g.closePath(), g.stroke(); } };
const scrawl = (g, x, y, s, col, seed) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = s * 0.12), g.beginPath(), g.moveTo(x, y); for (let k = 1; k < 9; k++) g.quadraticCurveTo(x + s * (k * 0.3 - 0.3 * r()), y - s * r(), x + s * k * 0.3, y + s * (r() - 0.5)); g.stroke(); };
function lobby(g, w, h) { // empty for years: dark panes, posters, and the offer to sell
  ground(g, w, h, '#2b302f'); const n = 9, r = dice(23);
  for (let k = 0; k < n; k++) (g.fillStyle = ['#363d3c', '#2f3534', '#3f4745'][k % 3]), g.fillRect((w * k) / n + 3, 4, w / n - 6, h - 8);
  (g.fillStyle = '#7b7f79'); for (let k = 0; k <= n; k++) g.fillRect((w * k) / n - 2, 0, 4, h); g.fillRect(0, h * 0.27, w, 3);
  (g.strokeStyle = '#a9aca4'), (g.lineWidth = 4), g.strokeRect(w * 0.13, h * 0.3, w * 0.075, h * 0.7), g.strokeRect(w * 0.205, h * 0.3, w * 0.075, h * 0.7);
  for (let k = 0; k < 15; k++) (g.fillStyle = ['#d8d6cf', '#b9322f', '#8f928c', '#c9c7c0', '#5c615e'][k % 5]), g.fillRect(w * (0.34 + 0.043 * k), h * (0.46 + 0.16 * r()), w * 0.034, h * 0.19);
  (g.fillStyle = '#ecebe6'), g.fillRect(w * 0.87, h * 0.12, w * 0.11, h * 0.44), says(g, 'ΠΩΛΕΙΤΑΙ', w * 0.925, h * 0.2, w * 0.1, 'plain', h * 0.09, '#c02a26'); (g.fillStyle = '#8d8d8d'); for (let k = 0; k < 4; k++) g.fillRect(w * 0.885, h * (0.29 + 0.06 * k), w * 0.08, 2);
  (g.fillStyle = '#c4322e'), g.fillRect(w * 0.88, h * 0.58, w * 0.1, h * 0.2), scrawl(g, w * 0.62, h * 0.86, 30, '#c8ccc8', 5), scrawl(g, w * 0.45, h * 0.86, 24, '#9fa5a2', 9);
}
function yard(g, w, h) {
  ground(g, w, h, '#d3cdbf'); const r = dice(8); for (let k = 0; k < 26; k++) (g.fillStyle = `rgba(120,108,90,${0.05 + 0.1 * r()})`), g.fillRect(w * r(), h * r(), 8 + 40 * r(), 5 + 26 * r());
  (g.fillStyle = '#c2bbab'), g.fillRect(0, h * 0.36, w, 5); (g.fillStyle = '#6f695e'), g.fillRect(w * 0.42, h * 0.17, w * 0.09, h * 0.1);
  const slats = (x, y, a, b) => { (g.fillStyle = '#e2ddd0'), g.fillRect(x, y, a, b), (g.fillStyle = '#a49d8f'); for (let k = y + 4; k < y + b; k += 7) g.fillRect(x + 4, k, a - 8, 2.5); };
  slats(w * 0.02, h * 0.5, w * 0.32, h * 0.24), slats(w * 0.45, h * 0.44, w * 0.5, h * 0.52), (g.fillStyle = '#a49d8f'), g.fillRect(w * 0.695, h * 0.44, 4, h * 0.52), scrawl(g, w * 0.5, h * 0.7, 24, '#35332f', 3), scrawl(g, w * 0.76, h * 0.7, 26, '#35332f', 6);
}
const BLUE = 0x3d6594, PILLAR = 0x8f938c, METAL = 0xb3b5ad;
const union = {
  name: 'iliou-koutsonika glass', at: AT, seed: 6260, levels: 5, gf: 4.1, fh: 3, back: 0, first: 9, paint: 0xcbc3bb, slab: [0.2, METAL],
  // the map draws the yard behind as one with the tower of glass: here the house ends where the glass does
  ring: [[-15.4, -21.05, 2], [-3.72, -19.3, 1], [-5.1, -8.1, 1], [-13, -3.8, 1], [-18.2, -12.6, 0]],
  frames: {
    K: { wall: 1 }, W: { wall: 2 }, L: { wall: 3 }, A: { wall: 2, from: [0, -2.5], to: [10.75, -2.5] }, Y: { wall: 1, from: [11.3, -0.3], to: [16.35, -0.3] }, R: { wall: 2, from: [-0.15, -0.3], to: [-1.35, -0.3] },
    T1: { wall: 1, from: [-1.86, -6.1], to: [2.5, 0] }, T2: { wall: 1, from: [2.5, 0], to: [5.6, 0] }, T3: { wall: 1, from: [5.6, 0], to: [5.6, -6.1] }, T4: { wall: 1, from: [5.6, -6.1], to: [-1.86, -6.1] },
  },
  storeys: { 0: [[11.81, 'blind']], 1: [[11.28, 'blind']], 2: [[8.99, 'blind']], 3: [[10.22, 'blind']] },
  plain: [['K', 3.05, null, -0.8, 4.1, 0, 0x6d7977], ['L', 0, 7.6, -0.8, 4.1, 0, 0xcbc3bb], ['A', 0, null, -0.8, 4.1, 0, 0x4b504e], ...['T1', 'T2', 'T3', 'T4'].map((f) => [f, 0, null, 15.9, 20.9, 0, 0x8b9ba2])],
  boxes: [
    ['W', 0.05, 0.5, -0.8, 4.1, -0.5, -0.02, PILLAR], ['W', 3.8, 4.25, -0.8, 4.1, -0.5, -0.02, PILLAR], ['W', 8.3, 8.85, -0.8, 4.1, -0.5, -0.02, PILLAR],
    ['W', 0, 8.99, 3, 4.1, 0, 0.14, BLUE], ['K', 0.02, 3.1, 3, 4.1, 0, 0.14, BLUE],
    ['W', 0.1, 8.7, 15.55, 15.9, 0, 0.5, 0xc6c6bf], ['K', 5.6, 11.3, 15.7, 15.95, 0, 0.45, 0xc6c6bf],
    ['K', 5.62, 9.9, 15.9, 18.7, -5, -0.7, 0x8b9ba2],
    ['W', -1.35, -0.15, 4.7, 16, -0.3, 0, BLUE], ['W', -0.15, 0, 6, 6.2, -0.2, -0.1, PILLAR], ['W', -0.15, 0, 13, 13.2, -0.2, -0.1, PILLAR],
    ['Y', 0, 5.05, -0.8, 3.8, -8, 0, 0xd3cdbf], ['K', 11, 11.2, -0.4, 5.6, 1.5, 1.7, 0x3f6fae], ['K', 8.7, 11, 4.3, 5.6, 1.5, 1.7, 0x2f5c98],
  ],
  floors: [['K', [[2.5, 0], [5.6, 0], [5.6, -6.1], [-1.86, -6.1]], 20.9, true, 0xa5a7a0], ['W', [[0, 0], [8.99, 0], [10.75, -2.5], [0, -2.5]], 4.05, false, 0x77797a]],
  boards: [
    ['K', 3.1, 11.24, 0, 4.1, 0.05, 'low'], ['K', 0.03, 11.24, 4.12, 15.9, 0.05, 'east'], ['W', 0.03, 8.96, 4.12, 15.55, 0.05, 'south'],
    ['T1', 0, 7.5, 16.1, 20.85, 0.05, 'top'], ['T2', 0.02, 3.08, 15.9, 20.85, 0.05, 'slim'], ['K', 5.7, 9.85, 16, 18.65, -0.65, 'step'],
    ['A', 0, 10.7, 0, 3, 0.05, 'lobby'], ['W', 0.02, 8.95, 3.02, 4.08, 0.18, 'union'], ['K', 0.05, 3.08, 3.02, 4.08, 0.18, 'insurer'],
    ['W', -1.33, -0.17, 4.72, 15.98, 0.04, 'tall'], ['R', 0.02, 1.18, 4.72, 15.98, 0.04, 'tall'], ['Y', 0.02, 5.03, 0, 3.78, 0.04, 'yard'], ['K', 8.72, 10.98, 4.32, 5.58, 1.74, 'parking'],
  ],
  pictures: {
    low: [240, 120, mirror(7, 3.5, true)], east: [330, 326, mirror(10, 9, true)], south: [252, 304, mirror(8, 9, false)], top: [196, 126, mirror(7, 4, false)], slim: [84, 136, mirror(3, 4, false)], step: [112, 72, mirror(4, 2, false)],
    lobby: [560, 157, lobby], yard: [300, 228, yard],
    union: [672, 80, (g, w, h) => { ribs(g, w, h), mark(g, w * 0.055, h * 0.52, h * 0.34), relief(g, 'ΔΙΕΘΝΗΣ', w * 0.32, h * 0.52, w * 0.4, h * 0.72), relief(g, 'ΕΝΩΣΙΣ', w * 0.76, h * 0.52, w * 0.4, h * 0.72); }],
    insurer: [330, 116, (g, w, h) => { ribs(g, w, h), relief(g, 'ΑΝΩΝΥΜΟΣ', w / 2, h * 0.2, w * 0.7, h * 0.27), relief(g, 'ΑΣΦΑΛΙΣΤΙΚΗ', w / 2, h * 0.5, w * 0.9, h * 0.27), relief(g, 'ΕΤΑΙΡΙΑ', w / 2, h * 0.8, w * 0.6, h * 0.27); }],
    tall: [62, 600, (g, w, h) => { ground(g, w, h, '#3d6594'), (g.fillStyle = '#d9ddd6'), g.fillRect(0, 0, w, h * 0.09), mark(g, w / 2, h * 0.047, w * 0.36); [...'ΔΙΕΘΝΗΣ ΕΝΩΣΙΣ'].forEach((c, k) => relief(g, c, w / 2, h * (0.125 + 0.0635 * k), w * 0.85, 40)); }],
    parking: [240, 134, (g, w, h) => { ground(g, w, h, '#2f5c98'), (g.strokeStyle = '#7fa3cf'), (g.lineWidth = 4), g.strokeRect(3, 3, w - 6, h - 6), says(g, 'PARKING', w * 0.45, h * 0.32, w * 0.78, 'plain', 44, '#e08a4a', 800), says(g, 'ΠΛΥΝΤΗΡΙΟ', w * 0.46, h * 0.7, w * 0.8, 'plain', 38, '#f0efe9', 800), (g.strokeStyle = '#e08a4a'), (g.lineWidth = 5), g.beginPath(), g.moveTo(w * 0.87, h * 0.2), g.lineTo(w * 0.95, h * 0.33), g.lineTo(w * 0.87, h * 0.46), g.stroke(); }],
  },
  street: [['clear', 'W', 2.5, 4.1, 2, 'tree'], ['clear', 'W', 1.3, 12.8, 2, 'tree'], ['thicket', 'L', 1.4, 1.6, 1], ['thicket', 'L', 3.6, 1.6, 1], ['thicket', 'L', 5.8, 1.6, 1]],
};

const CREAM = 0xd8d2c4, SAND = 0xd9ccb4, IRON = 0x2c2a29, PALE = 0xdad9d3;
const slabs = [3.9, 7.05, 10.2, 13.35];
function language(g, w, h) {
  ground(g, w, h, '#129a72'), says(g, 'iconnect', w * 0.235, h * 0.4, w * 0.4, 'comic', h * 0.62, '#1d2f5e', 800), says(g, 'language school', w * 0.31, h * 0.82, w * 0.28, 'comic', h * 0.22, '#c32f35');
  (g.fillStyle = '#c8414d'), g.beginPath(), g.arc(w * 0.165, h * 0.44, h * 0.19, 0, 7), g.fill(), (g.fillStyle = '#3f62b4'), g.beginPath(), g.arc(w * 0.17, h * 0.4, h * 0.11, 0, 7), g.fill();
  says(g, 'ΚΕΝΤΡΟ ΞΕΝΩΝ ΓΛΩΣΣΩΝ', w * 0.72, h * 0.2, w * 0.5, 'plain', h * 0.24, '#c32f35', 800), (g.fillStyle = '#27407f'), g.fillRect(w * 0.48, h * 0.36, w * 0.48, h * 0.18), says(g, 'ΑΓΓΛΙΚΑ • ΓΑΛΛΙΚΑ • ΓΕΡΜΑΝΙΚΑ • ΙΤΑΛΙΚΑ • ΙΣΠΑΝΙΚΑ', w * 0.72, h * 0.46, w * 0.46, 'plain', h * 0.13, '#f1f1ea');
  (g.fillStyle = 'rgba(240,240,230,.75)'), g.fillRect(w * 0.55, h * 0.68, w * 0.34, 3), g.fillRect(w * 0.55, h * 0.82, w * 0.3, 3);
}
const badge = (g, x, y, r) => { (g.fillStyle = '#f2efec'), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill(), (g.strokeStyle = '#c3202f'), (g.lineWidth = r * 0.24), g.beginPath(), g.moveTo(x, y - r * 0.55), g.lineTo(x + r * 0.55, y + r * 0.4), g.lineTo(x - r * 0.55, y + r * 0.4), g.closePath(), g.stroke(); };
const after = (g, w, h) => { (g.fillStyle = '#ecebea'), g.beginPath(), g.ellipse(w * 0.93, h * 0.45, w * 0.17, h * 0.62, 0, 0, 7), g.fill(), says(g, 'AFTER', w * 0.9, h * 0.33, w * 0.13, 'plain', h * 0.17, '#e08a3a'), says(g, 'SCHOOL', w * 0.9, h * 0.54, w * 0.15, 'plain', h * 0.19, '#3a8fb5'), (g.fillStyle = '#5da05a'), g.fillRect(w * 0.83, h * 0.7, w * 0.14, 3); };
const word = (g, x, y, a, b, h) => ((g.fillStyle = '#17161a'), g.fillRect(x - a / 2, y - b / 2, a, b), (g.strokeStyle = '#e9e6e4'), (g.lineWidth = 2), g.strokeRect(x - a / 2, y - b / 2, a, b), says(g, 'ΔΙΑΚΡΟΤΗΜΑ', x + a * 0.03, y + 1, a * 0.88, 'plain', h, '#f4f2f0', 800));
const school = {
  name: 'iliou-koutsonika school', at: AT, seed: 6254, levels: 5, gf: 3.9, fh: 3.15, back: 0, first: 1, paint: PALE, slab: [0.22, SAND],
  ring: [[6.6, -27.4, 2], [17.4, -25.1, 2], [18.4, -22.7, 2], [23.4, -24.7, 1], [26.2, -17.4, 1], [7.5, -10.5, 1], [5.1, -15.5, 2], [2.8, -15.5, 1], [4.5, -26.8, 2]],
  frames: { E: { wall: 3 }, S: { wall: 4 }, C: { wall: 5 }, B: { wall: 7 }, A: { wall: 4, from: [0, -2.8], to: [19.93, -2.8] } },
  flats: { rail: 'bars', iron: IRON, cloth: false },
  storeys: { 3: [[7.82, 'blind', { tint: 0xcfc6b8 }]], 4: [[19.93, 'blind']], 5: [[5.55, 'blind', { tint: 0xcfc6b8 }]] },
  plain: [['A', 0, null, -0.8, 3.9, 0, 0xb9b3a6], ['E', 2.8, null, -0.8, 3.9, 0, 0xa9a499, 0.5], ['C', 0, 2.75, -0.8, 3.9, 0, 0xc9c3b6, 0.4], ['B', 0, null, -0.8, 3.9, 0, 0xc9c3b6, 0.4], ['S', 0, null, 3.9, 10.2, 0.01, 0xeeede8], ['S', 0, null, 13.35, 16.5, 0.01, 0xeeede8], ['S', 0, null, 10.2, 13.35, 0.01, 0xf0e4a4]],
  panes: [
    ['A', 1.4, 3.9, 0.3, 2.8, 0.05, BIG, OFFICE], ['A', 4.7, 7.3, 0.3, 2.8, 0.05, BIG, OFFICE], ['A', 8.3, 9.9, 0, 2.8, 0.05, DOOR], ['A', 10.4, 12.4, 0.3, 2.8, 0.05, BIG, OFFICE], ['A', 13.4, 16, 0, 2.8, 0.05, DOOR, 0, 2],
    ...slabs.flatMap((y, k) => [[1.2, 3.4], [4.2, 6.4], [7.4, 10], [11, 13.6], [14.6, 16.6], [17.2, 18.9]].map(([a, z]) => ['S', a, z, y + 0.12, y + 2.65, 0.05, WINDOW, 0, z - a > 2.3 ? 2 : 1, k + 1])),
  ],
  boxes: [
    ...[0.15, 4.05, 7.75, 12.2, 16.1, 19.2].map((u) => ['S', u, u + 0.65, -0.8, 3.3, -0.65, -0.02, CREAM]), ['E', 2.3, 2.8, -0.8, 3.3, -0.4, -0.02, CREAM],
    ['S', 0, 19.93, 3.2, 3.9, -0.35, 0.25, CREAM], ['E', 0, 2.8, 3.3, 3.9, -0.3, 0, CREAM], ['C', 2.75, 5.55, 3.3, 3.9, -0.3, 0, CREAM],
    ...slabs.flatMap((y, k) => { const c = k ? SAND : PALE, a = k ? 0.35 : 0.1, z = k ? 19.55 : 19.85, e = k ? 1.5 : 1.2; return [['S', a, z, y - 0.12, y + 0.12, 0, 1.4, c], ['S', a, a + e, y + 0.12, y + 1.05, 1.26, 1.4, c], ['S', z - e, z, y + 0.12, y + 1.05, 1.26, 1.4, c], ['S', a + e, z - e, y + 0.12, y + 0.4, 1.26, 1.4, c], ['S', a, a + 0.12, y + 0.12, y + 1.05, 0, 1.26, c], ['S', z - 0.12, z, y + 0.12, y + 1.05, 0, 1.26, c]]; }),
    ['S', 0.3, 19.6, 16.4, 16.65, 0, 1.5, 0xcac6bd], ['S', 0.4, 3.2, 14.4, 16.38, 1.1, 1.2, 0x8d979a],
    ...[[3.5, 6.2], [10.1, 6.2], [13.7, 6.2], [16.8, 7.4], [1.3, 12.4]].map(([u, y]) => ['S', u, u + 0.8, y, y + 0.55, 0.06, 0.4, 0xd2d1cb]),
  ],
  floors: [['S', [[0, 0], [19.93, 0], [19.93, -2.8], [0, -2.8]], 3.88, false, 0xb5afa2]],
  rounds: [[1.7, 0.34, 5.6], [2.4, 0.26, 5.2], [3.3, 0.3, 5.4], [4.6, 0.24, 5.1], [5.9, 0.33, 5.5], [15.3, 0.3, 5.3], [16.4, 0.24, 5.1], [17.3, 0.3, 5.5], [18.2, 0.4, 5.9]].map(([u, a, y], k) => ['S', u, 0.85, a, 4.1, y, k % 2 ? 0x4f6a3c : 0x3f5a32]),
  rails: slabs.map((y, k) => ['S', k ? 1.85 : 1.3, k ? 18.05 : 18.65, y + 0.4, 0.68, 1.33, 'bars', IRON]),
  boards: [['S', 7, 14.8, 3.95, 5.1, 1.5, 'language', 0.15], ['S', 6.4, 13.2, 7, 8.05, 1.5, 'red', 0.1], ['S', 6.6, 13.1, 8.08, 9.3, 1.46, 'crimson', 0.1], ['S', 5.8, 13.6, 10.2, 11.4, 1.5, 'physio', 0.1], ['A', 4.72, 7.28, 0.32, 2.78, 0.1, 'poster'], ['E', 0.35, 2.2, 0.3, 1.9, -2.6, 'dim']],
  pictures: {
    language: [632, 93, language],
    red: [544, 84, (g, w, h) => { ground(g, w, h, '#c3202f'), after(g, w, h), badge(g, w * 0.1, h * 0.42, h * 0.28), word(g, w * 0.4, h * 0.4, w * 0.46, h * 0.5, h * 0.4), says(g, 'Τα καλύτερα Φροντιστήρια της πόλης', w * 0.4, h * 0.83, w * 0.45, 'plain', h * 0.17, '#f3dcdc'); }],
    crimson: [520, 98, (g, w, h) => { ground(g, w, h, '#b91d2c'), after(g, w, h), ['ΦΡΟΝΤΙΣΤΗΡΙΑ', 'ΜΕΣΗΣ', 'ΕΚΠΑΙΔΕΥΣΗΣ'].forEach((t, k) => says(g, t, w * 0.14, h * (0.22 + 0.2 * k), w * 0.22, 'plain', h * 0.17, '#f4e9e8')), badge(g, w * 0.5, h * 0.3, h * 0.2), word(g, w * 0.5, h * 0.73, w * 0.38, h * 0.32, h * 0.26); }],
    physio: [624, 96, (g, w, h) => { ground(g, w, h, '#dfe2de'), (g.fillStyle = '#5cb544'), g.fillRect(0, 0, 9, h), g.fillRect(w - 9, 0, 9, h), says(g, 'THERA', w * 0.26, h * 0.42, w * 0.2, 'plain', h * 0.44, '#5cb544', 800), says(g, 'Motion', w * 0.44, h * 0.42, w * 0.16, 'plain', h * 0.42, '#7a7f7d', 400), says(g, 'PHYSIOTHERAPY', w * 0.33, h * 0.78, w * 0.32, 'plain', h * 0.18, '#7a7f7d'), (g.strokeStyle = '#8fa08c'), (g.lineWidth = 3), g.beginPath(), g.arc(w * 0.1, h * 0.6, h * 0.28, 3.3, 5.9), g.stroke(), (g.fillStyle = '#5cb544'), g.fillRect(w * 0.68, h * 0.24, w * 0.24, 5), (g.fillStyle = '#8a8f8d'), g.fillRect(w * 0.7, h * 0.48, w * 0.22, 7), g.fillRect(w * 0.73, h * 0.74, w * 0.18, 4); }],
    poster: [150, 144, (g, w, h) => { ground(g, w, h, '#2f7f93'), (g.fillStyle = '#d9772f'), g.beginPath(), g.moveTo(w * 0.45, 0), g.lineTo(w, 0), g.lineTo(w, h * 0.6), g.closePath(), g.fill(), (g.fillStyle = '#e7ecea'), g.fillRect(w * 0.12, h * 0.55, w * 0.4, 5), g.fillRect(w * 0.12, h * 0.65, w * 0.3, 5), (g.fillStyle = '#4b4e4d'), g.fillRect(w * 0.49, 0, 5, h); }],
    dim: [60, 52, (g, w, h) => { ground(g, w, h, '#23282a'), (g.strokeStyle = '#8b8f8c'), (g.lineWidth = 3), g.strokeRect(1, 1, w - 2, h - 2); }],
  },
  street: [
    ['clear', 'S', 6, 2.9, 2, 'tree'], ['clear', 'S', 14.5, 3, 2, 'tree'],
    ...[-21, -16.5, -9.9, -5.7, 1.5, 8.5, 15].map((u, k) => ['mulberry', 'S', u, 11.7, 0.85 + 0.1 * (k % 3)]),
    ...[-22.6, -19.4, -18.1, -14.8, -13.2, -11.6, -8.3, -7.1, -4, -2.3, -0.4, 3.3, 5, 6.7, 10.3, 12, 13.5, 16.8].map((u, k) => ['bush', 'S', u, 11.7, 0.8 + 0.1 * (k % 3)]),
    ['orange', 'E', 4.4, 1.5, 0.9], ['thicket', 'E', 4, 2.4, 0.9], ['thicket', 'E', 6.4, 1.8, 1],
  ],
};

const BLACK = 0x1f1f21, DUSK = 0x34343a, CONCRETE = 0xb7b3a9;
const wedge = (g, x, y, s) => { (g.fillStyle = '#e8e8e6'), g.beginPath(), g.moveTo(x + s * 0.25, y - s * 0.5), g.lineTo(x + s * 0.75, y - s * 0.5), g.lineTo(x + s * 0.62, y), g.lineTo(x + s * 0.7, y + s * 0.5), g.lineTo(x - s * 0.55, y + s * 0.5), g.closePath(), g.fill(), (g.fillStyle = '#1f1f21'), g.beginPath(), g.arc(x + s * 0.28, y + s * 0.22, s * 0.16, 0, 7), g.fill(), g.beginPath(), g.arc(x + s * 0.36, y - s * 0.24, s * 0.11, 0, 7), g.fill(), (g.fillStyle = '#d0202c'), g.beginPath(), g.moveTo(x - s * 0.05, y - s * 0.5), g.lineTo(x + s * 0.28, y - s * 0.5), g.lineTo(x - s * 0.1, y + s * 0.1), g.lineTo(x - s * 0.42, y + s * 0.1), g.closePath(), g.fill(); };
const slanted = (g, text, x, y, wide, size) => { g.save(), g.transform(1, 0, -0.18, 1, x, y), says(g, text, 0, 0, wide, 'plain', size, '#eeeeec', 800), g.restore(); };
const wheel = (g, x, y, r) => { (g.fillStyle = '#17181a'), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill(), (g.strokeStyle = '#b9bcbe'), (g.lineWidth = r * 0.16), g.beginPath(), g.arc(x, y, r * 0.86, 0, 7), g.stroke(), g.beginPath(); for (let k = 0; k < 5; k++) g.moveTo(x, y), g.lineTo(x + r * 0.8 * Math.cos(k * 1.257 + x), y + r * 0.8 * Math.sin(k * 1.257 + x)); g.stroke(); };
function tyres(g, w, h) {
  ground(g, w, h, '#242427'); const m = w / 7.45; g.translate(-2.15 * m, 0);
  (g.fillStyle = '#b3202c'), g.fillRect(2.95 * m, h - 2.9 * m, 0.6 * m, 0.55 * m), (g.fillStyle = '#e4e4e2'), g.fillRect(2.95 * m, h - 2.2 * m, 0.6 * m, 0.5 * m), says(g, 'F', 3.25 * m, h - 2.62 * m, m, 'slab', 0.45 * m, '#f0f0ee', 800), wedge(g, 3.22 * m, h - 1.95 * m, 0.34 * m);
  says(g, 'Firestone', 4.1 * m, h * 0.12, 2.2 * m, 'slab', 0.42 * m, '#c9c9c7', 800), says(g, 'WHEELS · TYRES', 7.4 * m, h * 0.12, 2.4 * m, 'plain', 0.3 * m, '#c9c9c7', 800);
  for (const [a, b] of [[4.1, 6.3], [6.7, 9.3]]) {
    (g.fillStyle = '#41484c'), g.fillRect(a * m, h - 2.65 * m, (b - a) * m, 2.6 * m), (g.fillStyle = 'rgba(220,230,235,.16)'), g.fillRect(a * m, h - 2.65 * m, (b - a) * m, 0.5 * m);
    for (let x = a + 0.35; x < b - 0.2; x += 0.56) for (let y = 0; y < 4; y++) if (!(a > 6 && x > 7.5 && x < 8.2)) wheel(g, x * m, h - (0.38 + 0.56 * y) * m, 0.25 * m);
    (g.strokeStyle = '#6c7174'), (g.lineWidth = 3), g.strokeRect(a * m, h - 2.65 * m, (b - a) * m, 2.62 * m);
  }
  (g.fillStyle = '#0e0f10'), g.fillRect(7.5 * m, h - 2.4 * m, 0.75 * m, 2.4 * m);
}
const stacks = (g, w, h) => { ground(g, w, h, '#1c1c1e'); for (let x = 0; x < 6; x++) for (let y = 0; y < 8 - (x % 3); y++) (g.fillStyle = y % 2 ? '#101012' : '#2c2c30'), g.fillRect(3 + (x * w) / 6, h - (y + 1) * 13, w / 6 - 3, 11); };
const ring = (g, x, y, r, col) => { (g.strokeStyle = col), (g.lineWidth = r * 0.28), g.beginPath(), g.arc(x, y, r * 0.8, 0, 7), g.stroke(), g.beginPath(), g.arc(x, y, r * 0.36, 0.6, 5.6), g.stroke(); };
function counter(g, w, h) {
  ground(g, w, h, '#202022'); const m = w / 3.37, top = h - 2.3 * m, sill = h - 1.05 * m;
  (g.fillStyle = '#5a4a38'), g.fillRect(0, top, w, sill - top); for (let k = 0; k < 3; k++) (g.fillStyle = ['#8a6a44', '#6d6f6c', '#a07b4c'][k % 3]), g.fillRect(w * (k / 3) + 5, top + 6, w / 3 - 10, (sill - top) * 0.55), (g.fillStyle = '#c79b58'), g.fillRect(w * (k / 3) + 8, sill - 14, w / 3 - 16, 9);
  (g.fillStyle = '#1b1b1d'); for (let k = 0; k <= 3; k++) g.fillRect(w * (k / 3) - 3, top, 6, sill - top);
  for (const u of [0.85, 2.5]) ring(g, u * m, h - 0.55 * m, 0.27 * m, '#e9e8e4');
}
const stripes = (g, w, h) => { ground(g, w, h, '#e9e7e1'); (g.fillStyle = '#26262a'); for (let x = 0; x < w; x += 16) g.fillRect(x, 0, 8, h); };
const tyre = {
  name: 'iliou-koutsonika tyres', at: AT, seed: 11489, levels: 5, gf: 5.4, fh: 3.05, back: 0, first: 1, paint: 0xcfcbc1, slab: [0.24, 0xd2cec4],
  // the party wall of the next house runs aslant into the open shop: its left end follows that wall, or the neighbour's plaster would show
  // the map lets the middle of the front jut out; in the photos the shops stand in one line, and only the western two thirds of them carry flats
  ring: [[8.7, 15.6, 1], [21.64, 10.76, 2], [25.2, 20.3, 0], [31.7, 24.4, 1], [19, 37.2, 1]],
  frames: { N: { wall: 0 }, F: { wall: 0, from: [-7, 0], to: [13.8, 0] }, G: { wall: 4 }, A: { wall: 0, from: [-4.85, -3.9], to: [2.7, -3.9] }, Q: { wall: 0, from: [2.7, -3], to: [13.8, -3] }, D: { wall: 0, from: [2.5, -0.1], to: [4.5, -2.9] }, end: { wall: 0, from: [-6.95, 0], to: [-4.85, -3.9] }, rest: { wall: 0, from: [13.8, -3], to: [13.8, 0] } },
  flats: { rail: 'wall', cloth: false },
  storeys: { 0: [[2.5, 'flats'], [10.4, 'blind', { tint: 0x8c7568 }], [13.81, 'flats']] },
  plain: [['A', 0, null, -0.8, 5.4, 0, BLACK], ['Q', 0, null, -0.8, 5.4, 0, 0xdedcd6], ['end', 0, null, -0.8, 5.4, 0, BLACK], ['rest', 0, null, -0.8, 5.4, 0, 0xdedcd6], ['G', 0, null, -0.8, 5.4, 0, 0xc4bfb3]],
  panes: [['Q', 0.7, 3, 0.2, 2.4, 0.05, BIG, CAFE], ['G', 2, 6, 0.2, 3, 0.05, BIG, SMALL, 2], ['G', 8, 10, 0, 2.6, 0.05, DOOR]],
  boxes: [
    ...[0, 5, 9.35, 13.05, 16.8, 20.4].map((u) => ['F', u, u + 0.38, -0.8, 5, -0.4, -0.02, DUSK]),
    ['F', 0, 20.8, 5, 5.55, -0.4, 0.18, CONCRETE], ['F', 0.1, 9.7, 3.7, 5, -0.2, 0.05, BLACK], ['D', 0, 3.44, 3.7, 5, -0.12, 0, BLACK],
    ['F', 0, 6.98, 5.05, 5.5, -10, -0.4, CONCRETE], ['F', 0, 6.98, -0.8, 5.05, -10, -4.1, CONCRETE], ['F', 0.02, 6.9, 5.55, 6.2, -0.05, 0.1, CONCRETE],
    ['F', 13.43, 16.8, -0.8, 2.3, -0.3, -0.06, BLACK], ['F', 17.18, 20.4, -0.8, 2.3, -0.3, -0.06, BLACK],
    ['Q', 1.7, 2.5, 3.6, 4.2, 0, 0.35, 0xd0cfca],
  ],
  floors: [['F', [[0, 0], [20.8, 0], [20.8, -4], [0, -4]], 5.02, false, 0x8e8b84]],
  rails: [['F', 0.1, 6.9, 6.2, 0.45, 0.02, 'bars', 0x8d8d88]],
  cloths: [['F', 13.3, 16.9, 3, 1.1, 0.6, 0xdedbd4], ['F', 17.1, 20.7, 3, 1.1, 0.6, 0xdedbd4]],
  boards: [
    ['F', 0.12, 9.68, 3.72, 4.98, 0.09, 'band', 0.35], ['D', 0.05, 3.4, 3.72, 4.98, 0.04, 'turn', 0.35], ['F', 0.45, 1.2, 0.5, 3.3, 0.1, 'amber', 0.2], ['A', 0.05, 7.5, 0, 3.7, 0.05, 'tyres', 0.12], ['end', 0.45, 4.38, 0, 4.95, 0.05, 'stacks'],
    ['F', 13.43, 16.8, 0, 2.3, -0.02, 'counter', 0.2], ['F', 17.18, 20.4, 0, 2.3, -0.02, 'counter', 0.2], ['Q', 4.6, 9.6, 3.1, 4.5, 0.05, 'bagels'],
    ['F', 13.32, 16.88, 2.42, 2.98, 0, 'stripes', 0, 'cloth'], ['F', 17.12, 20.68, 2.42, 2.98, 0, 'stripes', 0, 'cloth'],
  ],
  pictures: {
    band: [688, 91, (g, w, h) => { ground(g, w, h, '#1f1f21'), (g.fillStyle = '#d8d8d6'), g.fillRect(0, h - 4, w, 3), wedge(g, w * 0.245, h * 0.47, h * 0.68), slanted(g, 'BRIDGESTONE', w * 0.76, h * 0.5, w * 0.43, h * 0.56); }],
    turn: [270, 101, (g, w, h) => { ground(g, w, h, '#1f1f21'), (g.fillStyle = '#c3242c'), g.fillRect(0, h - 4, w, 3), slanted(g, 'BRIDGESTONE', w * 0.5, h * 0.5, w * 0.86, h * 0.4); }],
    amber: [75, 280, (g, w, h) => { ground(g, w, h, '#eda21c'), g.save(), g.translate(w * 0.5, h * 0.5), g.rotate(-Math.PI / 2), says(g, 'Continental', 0, 0, h * 0.8, 'slab', 46, '#1d1a16', 800), g.restore(); }],
    tyres: [447, 222, tyres], counter: [300, 205, counter], stacks: [152, 200, stacks], stripes: [256, 40, stripes],
    bagels: [350, 98, (g, w, h) => { ground(g, w, h, '#dedcd6'), says(g, 'BAGELS', w * 0.2, h * 0.62, w * 0.38, 'plain', 30, '#26262a', 800), says(g, 'COFFEE', w * 0.81, h * 0.62, w * 0.36, 'plain', 30, '#26262a', 800), ring(g, w * 0.5, h * 0.48, h * 0.38, '#26262a'); }],
  },
  glows: [['A', 4.4, 1.4, 4, 3, 2.4, 1], ['F', 17, 1.2, 4, 2.4, 1.9, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_34': { 6260: union, 6254: school, 11489: tyre } };
