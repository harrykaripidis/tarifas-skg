// The black club ENASTRON on Πειραιώς. Measured on Mapillary 776293927282416, 936935234287142, 723321842809153 and 694071389188524 (January 2022 to 2023).
// The map draws club and petrol station shop as one block of 44 m: the club ends at 31.4 m, and the low shop beside it is made of boxes.
// Mural, screen and poster show performers in the photographs: here they are only light and shapes.
import { BIG, SMALL, ground, says } from './draw.js';

const AT = [-2884, 601];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const BLACK = 0x25262a, DEEP = 0x1b1c1f, KHAKI = 0x47453e, STEP = 0x2c2b2b;

const sign = (g, w, h) => { ground(g, w, h, '#222327'), says(g, 'ENASTRoN', w / 2, h * 0.53, w * 0.96, 'plain', h * 0.92, '#f4f4f1', 500); };
function sticks(g, w, h) {
  ground(g, w, h, '#17181b'); const r = dice(23);
  (g.strokeStyle = '#c9ccd0'), (g.lineWidth = 1.6);
  for (let k = 0; k < 34; k++) { const x = w * r(), y = h * r(), a = Math.PI * r(), l = w * (0.12 + 0.16 * r()); if (y > h * 0.3 && y < h * 0.56) continue; g.beginPath(), g.moveTo(x - Math.cos(a) * l, y - Math.sin(a) * l), g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l), g.stroke(); }
  says(g, 'CIRROC', w * 0.5, h * 0.42, w * 0.7, 'plain', h * 0.17, '#d8dadc', 400);
}
function mural(g, w, h) {
  ground(g, w, h, '#14262c'); const r = dice(9);
  for (let k = 0; k < 420; k++) {
    const c = [0.16, 0.38, 0.6, 0.83][k % 4], x = w * (c + 0.2 * (r() - 0.5) * (0.4 + r())), y = h * (0.3 + 0.7 * r()), l = h * (0.05 + 0.13 * r());
    (g.strokeStyle = ['#2f4a50', '#6c8a8b', '#b4c6c3', '#1b3037', '#43636a'][k % 5]), (g.lineWidth = 3 + 9 * r()), g.beginPath(), g.moveTo(x, y), g.lineTo(x + l * (r() - 0.5), y + l), g.stroke();
  }
  for (let k = 0; k < 60; k++) (g.fillStyle = k % 3 ? '#dfe8e6' : '#8fa9a8'), g.beginPath(), g.ellipse(w * r(), h * (0.04 + 0.3 * r()), 3 + 9 * r(), 4 + 8 * r(), r() * 3, 0, 7), g.fill();
}
function screen(g, w, h) {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#6a2a2a'), f.addColorStop(0.5, '#b5524f'), f.addColorStop(1, '#8c1f2a'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.strokeStyle = 'rgba(240,205,170,.6)'), (g.lineWidth = 4), g.beginPath(); for (let x = -h; x < w * 0.5; x += 38) g.moveTo(x, 0), g.lineTo(x + h * 0.5, h * 0.5), g.moveTo(x + h * 0.5, 0), g.lineTo(x, h * 0.5); g.stroke();
  const blob = (x, y, a, b, t, c) => { (g.fillStyle = c), g.beginPath(), g.ellipse(w * x, h * y, w * a, h * b, t, 0, 7), g.fill(); };
  blob(0.62, 0.34, 0.24, 0.32, 0.3, '#e3b878'), blob(0.5, 0.5, 0.1, 0.3, 0.5, '#efcf98'), blob(0.78, 0.5, 0.09, 0.32, -0.3, '#d9a765'), blob(0.5, 0.86, 0.44, 0.24, -0.15, '#d765bd'), blob(0.7, 0.72, 0.16, 0.26, -0.4, '#e283cc');
}
function poster(g, w, h) {
  ground(g, w, h, '#b9b6b8'); const r = dice(5);
  for (let k = 0; k < 26; k++) (g.fillStyle = ['#3a383b', '#77747a', '#e9e7e8'][k % 3]), g.beginPath(), g.ellipse(w * r(), h * r(), w * 0.13, h * 0.1, r() * 3, 0, 7), g.fill();
  (g.fillStyle = '#d02a68'); for (let k = 0; k < 9; k++) g.fillRect(w * (0.06 + 0.1 * k), h * 0.5, w * 0.075, h * (0.06 + 0.04 * (k % 2)));
}
// The letters on the mesh are unlit tubes that no photograph shows clearly enough to read.
function mesh(g, w, h) {
  ground(g, w, h, '#24272d'); (g.fillStyle = '#3d4552'); for (let y = 3; y < h; y += 8) for (let x = 3; x < w; x += 8) g.fillRect(x, y, 4, 4);
  (g.strokeStyle = '#8b8d90'), (g.lineWidth = 2.5), g.beginPath(); for (let k = 0; k < 8; k++) { const x = w * (0.05 + 0.115 * k); g.moveTo(x, h * 0.88), g.lineTo(x + w * (k % 2 ? 0.05 : 0.01), h * 0.4), g.lineTo(x + w * 0.075, h * (k % 3 ? 0.88 : 0.4)); } g.stroke();
}
const roller = (g, w, h) => { ground(g, w, h, '#8f9496'); (g.fillStyle = '#6d7376'); for (let y = 4; y < h; y += 8) g.fillRect(0, y, w, 2.5); };
const mart = (g, w, h) => { ground(g, w, h, '#b3202c'), says(g, 'Speed Mart', w / 2, h * 0.54, w * 0.7, 'plain', h * 0.6, '#f6f1ee'); };

const club = {
  name: 'pireos-h25 enastron', at: AT, seed: 2169, levels: 2, gf: 5, fh: 3, back: 0, first: 9, sun: false, paint: BLACK, slab: [0.1, BLACK],
  // The long walls have a point in the middle, since nothing may lie more than 20 m from a point of the ring.
  ring: [[-46.5, -5.8, 2], [-32.1, -33.7, 2], [-12.45, -23.6, 2], [7.2, -13.5, 1], [-7.2, 14.4, 1], [-26.85, 4.3, 1]],
  frames: {
    B2: { wall: 1 }, B: { wall: 2 }, F: { wall: 3 }, L2: { wall: 4 }, L: { wall: 5, from: [0, 0], to: [44.19, 0] },
    C: { wall: 3, from: [11.5, 0], to: [22.5, 5.2] }, R: { wall: 3, from: [22.5, 5.2], to: [25.5, 0] },
    S: { wall: 3, from: [6.5, 1.8], to: [31.1, 5] }, M: { wall: 3, from: [31.5, 0], to: [31.5, 9.5] },
  },
  storeys: { 1: [[22.09, 'blind']], 2: [[22.09, 'blind']], 3: [[31.4, 'blind']], 4: [[22.09, 'blind']], 5: [[22.09, 'blind']] },
  plain: [['F', 0, null, -0.8, 5, 0, BLACK], ['L', 0, null, -0.8, 5, 0, BLACK], ['B', 0, null, -0.8, 5, 0, BLACK], ['B2', 0, null, -0.8, 5, 0, BLACK]],
  panes: [['F', 12.2, 14.8, 1.1, 6.2, 0.05, BIG, SMALL], ['F', 15.2, 18.8, 1.1, 6.2, 0.05, BIG, SMALL]],
  boxes: [
    // The roof lies at 8 m and only the fronts go up to 10, as the side street shows.
    ['F', 0, 31.4, 7.9, 10, -0.5, 0, BLACK], ['L', 36, 44.2, 7.9, 9.98, -0.5, 0, BLACK], ['L', 28.4, 35.9, 7.9, 9.8, -0.4, 0.02, 0x2b3038], ['B', 0, 12, 7.9, 9.97, -0.5, 0, BLACK],
    ['F', 0, 3.6, -0.8, 9.7, 0, 1, DEEP], ['F', 5, 9, -0.8, 9.7, 0, 1, DEEP], ['F', 0.35, 3.3, 1.5, 9.1, 1, 1.05, KHAKI], ['F', 5.35, 8.7, 1.5, 9.1, 1, 1.05, KHAKI], ['F', 3.6, 5, -0.8, 0.5, 0, 0.8, DEEP],
    ['C', 0, 12.17, 6.4, 8.6, -0.3, 0, BLACK], ['R', 0, 6, 6.4, 8.59, -0.3, 0, BLACK], ['F', 14.85, 15.15, 1.1, 6.4, 0, 0.12, DEEP], ['F', 18.85, 19.15, 1.1, 6.4, 0, 0.12, DEEP],
    ...[0, 1, 2, 3].map((k) => ['S', 0.02 * k, 24.8, -0.8, 0.28 * (k + 1), -4.5, -0.36 * k, k % 2 ? STEP : 0x55524e]),
    ['M', 0, 9.5, -0.8, 7.6, -0.3, 0, DEEP],
    ...[4, 8, 12, 16, 20, 24, 28.3, 36].map((u) => ['L', u, u + 0.05, 0, 7.9, 0, 0.03, 0x3a3a3d]), ...[2.7, 5.3].map((y) => ['L', 0, 36, y, y + 0.05, 0, 0.025, 0x36363a]), ['L', 28.6, 29.8, -0.8, 2.3, 0, 0.05, 0x3b3c40],
    ['F', 32, 43.9, -0.8, 4.4, -14, 0, 0xb9bcbb], ['F', 32, 36.9, 3.3, 4.4, 0, 0.12, 0x1f5f8e], ['F', 36.9, 43.9, 3.3, 4.4, 0, 0.12, 0xb3202c],
  ],
  floors: [['F', [[11.5, 0], [18, 0], [25.5, 0], [22.5, 5.2]], 6.42, false, DEEP], ['F', [[11.5, 0], [18, 0], [25.5, 0], [22.5, 5.2]], 8.5, true, BLACK]],
  boards: [['C', 3.6, 11.2, 6.55, 8.55, 0.06, 'sign', 0.7], ['F', 19.3, 24.9, 1.1, 6.2, 0.06, 'sticks', 0.1], ['F', 25.8, 28.8, 4.5, 8.3, 0.08, 'poster', 0.1], ['M', 0.2, 9.4, 1.3, 7.4, 0.05, 'mural'],
    ['L', 36.6, 43.4, 2.5, 8.9, 0.1, 'screen', 0.8], ['L', 28.5, 35.8, 6.6, 9.75, 0.06, 'mesh'], ['F', 32.4, 36.5, 0, 3.3, 0.05, 'roller'], ['F', 37.2, 43.6, 3.4, 4.3, 0.16, 'mart', 0.5]],
  pictures: { sign: [700, 184, sign], sticks: [420, 382, sticks], poster: [240, 304, poster], mural: [600, 398, mural], screen: [408, 384, screen], mesh: [438, 189, mesh], roller: [160, 130, roller], mart: [448, 63, mart] },
  street: [['clear', 'F', 8, 8, 8, 'tree'], ['clear', 'F', 28, 9, 9, 'tree'], ['clear', 'F', 18, 17, 4, 'tree'], ['bush', 'F', 26.8, 1.8, 2.7]],
  glows: [['F', 17, 2.5, 4, 3, 3, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '6_29': { 2169: club } };
