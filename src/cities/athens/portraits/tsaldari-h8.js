// Hotel Vienna with the mural of the praying hands, Τσαλδάρη by the car park. Mapillary 433959571959422 (August 2022), 981237342577044 (April 2022).
// The front stands 1.4 m behind the line of the map: there the balconies end, flush with the house next door, as in the photographs.
import { BIG, DOOR, OFFICE, ground, plate, says } from './draw.js';

const AT = [-834, -844];
const PINK = '#b3a090', WIDE = 17.95, GF = 7, TOP = 27.65;
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

/** Plaster of the side wall: both pictures on it share it, so that no seam shows between them. */
const plaster = (g, w, h, seed) => {
  ground(g, w, h, PINK); const r = dice(seed);
  for (let k = 0; k < 60; k++) (g.fillStyle = k % 2 ? 'rgba(225,208,194,.10)' : 'rgba(110,88,76,.07)'), g.fillRect(w * r() - 30, h * r(), 30 + 90 * r(), 4 + 14 * r());
};

function hands(g, w, h) {
  plaster(g, w, h, 7);
  const m = w / WIDE, X = (u) => u * m, Y = (y) => h - (y - GF) * m;
  const path = (pts, close = true) => {
    g.beginPath(), g.moveTo(X(pts[0][0]), Y(pts[0][1]));
    for (let k = 1; k < pts.length - 1; k++) g.quadraticCurveTo(X(pts[k][0]), Y(pts[k][1]), X((pts[k][0] + pts[k + 1][0]) / 2), Y((pts[k][1] + pts[k + 1][1]) / 2));
    const e = pts[pts.length - 1]; g.lineTo(X(e[0]), Y(e[1])); if (close) g.closePath();
  };
  const form = (pts, light, dark, u0, u1) => { const f = g.createLinearGradient(X(u0), 0, X(u1), 0); f.addColorStop(0, dark), f.addColorStop(0.35, light), f.addColorStop(0.7, light), f.addColorStop(1, dark); path(pts), (g.fillStyle = f), g.fill(), (g.strokeStyle = '#3f4048'), (g.lineWidth = 1.6), g.stroke(); };
  const crease = (pts, col, wide) => (path(pts, false), (g.strokeStyle = col), (g.lineWidth = wide * m), (g.lineCap = 'round'), g.stroke());
  /** Strokes that follow the fingers, light on their backs and dark between them: flat greys looked like a cartoon. */
  const grain = (n, fingers, at, seed) => {
    const r = dice(seed); g.save(), g.clip(), (g.lineCap = 'round');
    for (let k = 0; k < n; k++) {
      const s = r(), t = r() * 0.94, l = 0.05 + 0.1 * r(), light = 0.5 - 0.5 * Math.cos(2 * Math.PI * fingers * s) + 0.5 * (r() - 0.5), c = Math.round(48 + 178 * Math.max(0, Math.min(1, light)));
      const [a, b, e] = [t, t + l / 2, t + l].map((q) => at(s, q)); g.beginPath(), g.moveTo(X(a[0]), Y(a[1])), g.quadraticCurveTo(X(b[0]), Y(b[1]), X(e[0]), Y(e[1]));
      (g.strokeStyle = `rgba(${c},${c},${c + 7},.34)`), (g.lineWidth = m * (0.08 + 0.2 * r())), g.stroke();
    }
    g.restore();
  };
  form([[3.2, 28.5], [2.6, 26.4], [1.6, 25.2], [1.9, 24], [3.6, 23.6], [5, 24.4], [6.4, 28.5]], '#a9a8ac', '#64646c', 1.4, 6.4);
  for (const [u, d] of [[2.2, 0.5], [3, 0.9], [4, 1.2], [5, 1]]) crease([[u + 1.2, 28], [u + 0.2, 26], [u + d, 24.4]], 'rgba(62,62,70,.6)', 0.16), crease([[u + 1.5, 28], [u + 0.5, 26], [u + d + 0.25, 24.5]], 'rgba(228,228,232,.5)', 0.22);
  form([[4.4, 26], [4.2, 23.4], [4.9, 21.6], [6.2, 19.4], [6.5, 17], [7.3, 15.4], [9, 14.2], [10.4, 13], [11.3, 12.3], [11.9, 13], [11, 16], [9, 22], [8, 26]], '#7c7c84', '#43444c', 4.2, 11), grain(170, 2, (s, t) => [4.4 + 3.6 * s + 6.2 * t * t + 0.6 * t, 26 - 13.4 * t], 21);
  form([[5.2, 28.5], [5.2, 25], [5.6, 22.4], [7, 20.2], [8.6, 18.4], [9.7, 15.8], [10.9, 13.8], [11.7, 11.9], [12.5, 10.8], [13.5, 10.9], [13.7, 12.4], [14.5, 12.8], [14.7, 15.6], [14.6, 18.4], [14.8, 19.8], [15.3, 18.5], [16.2, 18.4], [16.1, 19.5], [15, 21.4], [14.4, 23.8], [13.2, 26.4], [12.4, 28.5]], '#97979e', '#50515a', 5, 16), grain(420, 4, (s, t) => [5.4 + 7 * s + t * (5.2 - 2.6 * s) + 1.1 * Math.sin(Math.PI * t) * s, 28 - 16.8 * t], 33);
  for (const [u0, y0, u1, y1, u2, y2] of [[8.8, 21.4, 10.4, 17, 12.3, 12.2], [10.6, 22, 11.8, 17.4, 13, 12], [12.4, 22, 13.3, 17.6, 13.8, 12.7]]) crease([[u0, y0], [u1, y1], [u2, y2]], '#2f3038', 0.26), crease([[u0 + 0.5, y0], [u1 + 0.55, y1], [u2 + 0.3, y2 + 0.8]], 'rgba(226,226,230,.65)', 0.28);
  for (const [a, b, c] of [[7, 8.2, 9.6], [8.6, 9.8, 11], [10.2, 11.2, 12.2], [11.6, 12.6, 13.4]]) crease([[a, 27.4], [b - 0.5, 24.4], [b, 22.6], [c, 19.6]], 'rgba(52,53,61,.55)', 0.18), crease([[a + 0.35, 27.2], [b - 0.1, 24.4], [b + 0.4, 22.6], [c + 0.35, 19.8]], 'rgba(226,226,232,.4)', 0.2);
  crease([[5.2, 23.4], [6.8, 19.2], [8.4, 16], [10.8, 13]], 'rgba(205,205,212,.5)', 0.3), crease([[14.2, 21.6], [15.1, 20.2], [15.8, 18.9]], 'rgba(60,61,68,.6)', 0.14);
  for (const [u, y] of [[10.9, 17.4], [12.2, 17.6], [13.6, 17.4], [11.6, 14.6], [12.8, 14.3], [14, 14.8]]) for (let k = 0; k < 3; k++) crease([[u - 0.35, y + k * 0.28], [u, y + 0.12 + k * 0.28], [u + 0.4, y + k * 0.28]], 'rgba(62,63,71,.6)', 0.07);
  for (const [u, y] of [[12.9, 11.5], [13.9, 13.4], [11.4, 13]]) (g.fillStyle = '#d3d2d4'), g.beginPath(), g.ellipse(X(u), Y(y), m * 0.27, m * 0.45, 0.15, 0, 7), g.fill();
  (g.fillStyle = '#c3b3aa'), g.fillRect(X(15.3), Y(10), m * 1.7, m * 2.3), (g.fillStyle = 'rgba(80,62,62,.6)');
  for (let k = 0; k < 11; k++) g.fillRect(X(15.5), Y(9.2 - k * 0.13), m * (0.8 + 0.5 * ((k * 7) % 5) / 5), 1.5);
  for (const [k, c] of ['#9a4a50', '#7b8d72', '#6a6f94'].entries()) (g.fillStyle = c), g.fillRect(X(15.55 + k * 0.45), Y(9.75), m * 0.28, m * 0.25);
}

function lot(g, w, h) {
  plaster(g, w, h, 19); const m = w / 13.23, Y = (y) => h - y * m, r = dice(5);
  const scrawl = (u0, u1, y0, y1, col, wide) => { (g.strokeStyle = col), (g.lineWidth = wide * m), (g.lineJoin = 'round'), g.beginPath(); for (let u = u0; u < u1; u += 0.32) g.moveTo(u * m, Y(y0 + (y1 - y0) * r())), g.bezierCurveTo((u + 0.5) * m, Y(y1), (u - 0.2) * m, Y(y0), (u + 0.45) * m, Y(y0 + (y1 - y0) * r())); g.stroke(); };
  (g.fillStyle = 'rgba(222,214,206,.16)'), g.fillRect(0, Y(2.7), 9.6 * m, 2.7 * m), scrawl(0.4, 9, 1, 2.7, '#4b4a4c', 0.07), scrawl(1, 8.6, 0.4, 1.6, 'rgba(90,96,120,.8)', 0.05);
  (g.fillStyle = '#d9d2c9'), g.fillRect(11.7 * m, Y(5.35), 1.45 * m, 1.95 * m); for (const y of [4.75, 4.2, 3.65]) scrawl(11.85, 12.8, y, y + 0.45, '#a93a35', 0.06);
  (g.fillStyle = '#39332f'), g.fillRect(11 * m, Y(3.3), 2.23 * m, 3.3 * m), (g.fillStyle = '#59504a'), g.fillRect(11.25 * m, Y(2.7), 1.5 * m, 2.7 * m), scrawl(11.3, 12.4, 1.2, 1.9, '#8d3f3b', 0.05);
}

const shut = (g, w, h) => {
  ground(g, w, h, '#a5a49c'), (g.fillStyle = 'rgba(70,70,66,.35)'); for (let y = 4; y < h; y += 8) g.fillRect(0, y, w, 2); const r = dice(11);
  for (const [y, c, l] of [[0.32, '#26262a', 6], [0.62, '#26262a', 6], [0.8, '#5f86a4', 4]]) { (g.strokeStyle = c), (g.lineWidth = l), g.beginPath(); for (let x = 0.08; x < 0.85; x += 0.15) g.moveTo(w * x, h * (y + 0.1 * r())), g.bezierCurveTo(w * (x + 0.16), h * (y - 0.14), w * (x - 0.05), h * (y + 0.16), w * (x + 0.12), h * (y - 0.08 * r())); g.stroke(); }
};

const upright = (g, w, h) => {
  ground(g, w, h, '#e3e6e6'), (g.fillStyle = '#28465c'), g.fillRect(0, 0, w, h * 0.17), says(g, 'HOTEL', w / 2, h * 0.09, w * 0.88, 'plain', h * 0.1, '#eef1f1', 800);
  g.save(), g.translate(w / 2, h * 0.585), g.rotate(-Math.PI / 2), says(g, 'VIENNA', 0, 0, h * 0.78, 'plain', w * 0.8, '#28465c', 800), g.restore();
};

const CREAM = 0xd8c896, WHITE = 0xd6d3ca, STONE = 0xa9a59c, DARK = 0x3a332c;
const vienna = {
  name: 'tsaldari-h8 vienna', at: AT, seed: 31561, levels: 8, gf: GF, fh: 2.95, back: 0, first: 1, sun: true, paint: 0xb3a090, slab: [0.24, WHITE],
  flats: { rail: 'wall', iron: WHITE, cloth: false },
  ring: [[7, -8.5, 0], [16.01, 7.19, 1], [7.11, 12.08, 1], [-1.8, -3.5, 2]],
  frames: {
    F: { wall: 1 }, M: { wall: 2 }, R: { wall: 3 }, A: { wall: 1, from: [0, -4.7], to: [10.15, -4.7] }, end: { wall: 1, from: [10.15, -4.7], to: [10.15, 0] },
    K: { wall: 1, from: [0.35, 2.2], to: [0.35, 4.2] }, S: { wall: 1, from: [-0.24, 0.1], to: [-0.24, 1.15] }, T: { wall: 1, from: [-0.06, 1.15], to: [-0.06, 0.1] },
  },
  storeys: { 1: [[5.05, 'flats', { tint: CREAM }], [10.15, 'flats', { tint: CREAM }]], 2: [[WIDE, 'blind']], 3: [[10.11, 'blind']] },
  plain: [['M', 0, 13.25, -0.8, GF, 0, 0xb3a090], ['R', 0, null, -0.8, GF, 0, 0xb3a090, 0.6], ['A', 0, null, -0.8, GF, 0, DARK], ['end', 0, null, -0.8, GF, 0, 0xa39a8c]],
  panes: [['A', 0.5, 4.6, 0.1, 4.1, 0.05, BIG, OFFICE, 2], ['A', 5.1, 7.1, 0, 4.1, 0.05, DOOR], ['A', 7.6, 9.8, 0.1, 4.1, 0.05, BIG, OFFICE], ['A', 0.5, 9.8, 5.1, 6.2, 0.05, BIG, OFFICE, 5]],
  boxes: [
    ['F', 0, 0.8, -0.8, GF, -0.8, 0, STONE], ['F', 4.7, 5.4, -0.8, GF, -0.7, 0, STONE], ['F', 9.4, 10.14, -0.8, GF, -0.7, 0, STONE], ['F', 0.8, 9.4, 6.5, GF, -0.4, 0, STONE],
    ['F', -0.22, -0.08, 7.9, 10.6, 0.1, 1.15, 0x9fa5a6], ['A', 0.2, 10, 4.25, 4.95, 0, 0.16, 0x2a241d], // the kiosk has been closed for years: the one of the game is open and full of papers
    ['F', 0.4, 2.6, -0.4, 2.35, 2.2, 4.2, 0xa5a49c], ['F', -0.1, 3.1, 2.35, 2.5, 1.7, 4.7, 0xc2beb2], ['F', 0.1, 2.9, 2.5, 2.75, 1.9, 4.5, 0xb7b3a7], ['F', 0.35, 2.65, 2.75, 3, 2.15, 4.25, 0xb7b3a7], ['F', 0.6, 2.4, 3, 3.3, 2.4, 4, 0xc2beb2],
    ['M', 10.9, 13.2, 3.3, 3.45, 0, 0.5, 0x2b2725],
  ],
  floors: [['F', [[0, 0], [10.15, 0], [10.15, -4.75], [0, -4.75]], GF - 0.02, false, 0x6d6156]],
  boards: [
    ['M', 0.02, WIDE - 0.02, GF, TOP, 0.04, 'hands'], ['M', 0.02, 13.23, 0, GF, 0.04, 'lot'], ['M', 11.7, 13.15, 5.5, 6.05, 0.08, 'parking'],
    ['A', 1, 5.4, 4.32, 4.88, 0.19, 'hotel', 0.4], ['S', 0, 1.05, 7.9, 10.6, 0.02, 'upright', 0.2], ['T', 0, 1.05, 7.9, 10.6, 0.02, 'upright', 0.2], ['K', 0.02, 1.98, 0, 2.33, 0.02, 'shut'], ['F', 0.42, 2.58, 0, 2.33, 4.23, 'shut'],
  ],
  pictures: {
    hands: [682, 785, hands], lot: [595, 315, lot], upright: [105, 270, upright], hotel: plate(440, 56, '#2a241d', [['HOTEL VIENNA', 0.54, 'plain', 44, '#d6b14c']]),
    shut: [200, 230, shut], parking: plate(174, 66, '#e4dfd6', [['PARKING', 0.54, 'plain', 36, '#8f2f33']]),
  },
  glows: [['A', 5, 1.4, 4, 2.6, 2.8, 1.2]],
  street: [['clear', 'F', 1.4, 3.3, 1.8], ['lamp', 'F', -2.8, 3.6], ['mulberry', 'F', 5, 3.7, 1.2], ['mulberry', 'F', 9.4, 3.7, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '14_23': { 31561: vienna } };
