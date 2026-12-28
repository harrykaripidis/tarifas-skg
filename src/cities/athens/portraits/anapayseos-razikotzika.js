// Αναπαύσεως with Ραζηκότζικα and Ευγενίου Βουλγάρεως, by the First Cemetery. Measured on Mapillary 1088130892124421, 1398261867246980, 2926652184303225, 1297776900964700, 1035683520463421, 3225412107775230,
// 613640880478276, 318746710406457 (July 2022), 616732316514140, 1049315269356215, 184406623946074 (May 2022) and 714467673642665 (December 2022).
// The map gives the low taverna and the marble yard whole blocks of storeys: here the first has one floor under a sloping roof, and the second is cut out round its open yard.
import { BIG, DOOR, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [14, 1098];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** Lettering nobody can read, or that names a person. */
const strokes = (g, x, y, w, size, col, s = 7) => { const r = dice(s * 991); g.fillStyle = col; for (let a = x; a < x + w - size * 0.5; a += size * 0.75) g.fillRect(a, y - size / 2, size * 0.16, size), g.fillRect(a, y - size / 2 + size * 0.8 * r(), size * 0.5, size * 0.17); };
const scrawl = (g, x, y, w, h, col, s, thick = 3) => { const r = dice(s * 7919); (g.strokeStyle = col), (g.lineWidth = thick), (g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y + h / 2); for (let k = 1; k <= 14; k++) g.quadraticCurveTo(x + (w * (k - r())) / 14, y + h * r(), x + (w * k) / 14, y + h * r()); g.stroke(); };
const lattice = (g, x, y, w, h, back, col, step = 9) => { g.save(), g.beginPath(), g.rect(x, y, w, h), g.clip(), (g.fillStyle = back), g.fillRect(x, y, w, h), (g.strokeStyle = col), (g.lineWidth = 1.6), g.beginPath(); for (let a = -h; a < w; a += step) g.moveTo(x + a, y), g.lineTo(x + a + h, y + h), g.moveTo(x + a + h, y), g.lineTo(x + a, y + h); g.stroke(), g.restore(); };

const YELLOW = 0xe3cd98, WHITE = 0xebe7dc, GREEN = 0x1f6b4c, LILAC = 0x9396a8;

function studioShop(g, w, h) {
  const m = w / 4.4; ground(g, w, h, '#22262a');
  (g.fillStyle = '#4a5358'), g.fillRect(0, 0, w * 0.6, h); const r = dice(12);
  for (let k = 0; k < 30; k++) (g.fillStyle = ['#d8d5cc', '#7f98a8', '#b59a7c', '#eceae4'][k % 4]), g.fillRect(w * 0.55 * r(), h * (0.3 + 0.17 * (k % 4)), 10 + 14 * r(), 12 + 12 * r());
  (g.fillStyle = '#8d9498'); for (const y of [0.29, 0.47, 0.64, 0.81]) g.fillRect(0, h * y + 24, w * 0.6, 3);
  (g.fillStyle = '#d8b6da'), g.fillRect(w * 0.6, h * 0.04, m * 0.28, h), (g.fillStyle = '#e8e4d2'), g.fillRect(w * 0.6, 0, w * 0.4, h * 0.13);
  says(g, 'FOTOCERAMICA', w * 0.81, h * 0.07, w * 0.35, 'plain', h * 0.075, '#2c2c2c');
  (g.fillStyle = '#6d7274'), g.fillRect(w * 0.72, h * 0.55, w * 0.22, h * 0.05), (g.fillStyle = '#d6d2c6'), g.fillRect(0, h * 0.95, w, h * 0.05);
}
const studioSign = (g, w, h) => { ground(g, w, h, '#eae5dd'); says(g, 'STUDIO', w * 0.36, h * 0.42, w * 0.34, 'plain', h * 0.42, '#b5579a', 800), strokes(g, w * 0.57, h * 0.42, w * 0.4, h * 0.36, '#b5579a', 3), strokes(g, w * 0.72, h * 0.8, w * 0.24, h * 0.14, '#b5579a', 5); (g.strokeStyle = '#b5579a'), (g.lineWidth = 5), g.strokeRect(w * 0.05, h * 0.24, h * 0.36, h * 0.36), g.strokeRect(w * 0.08, h * 0.32, h * 0.36, h * 0.36); };
const redSign = (g, w, h) => { ground(g, w, h, '#e6e2da'), strokes(g, w * 0.1, h * 0.25, w * 0.6, h * 0.3, '#3a3a40', 4), (g.fillStyle = '#7d1f2a'), g.fillRect(0, h * 0.52, w, h * 0.48), strokes(g, w * 0.08, h * 0.76, w * 0.82, h * 0.22, '#ecdfd8', 8); };
const meshed = (g, w, h) => { lattice(g, 0, 0, w, h, '#4c4a42', '#a9a18c', 10), (g.strokeStyle = '#c9c4b6'), (g.lineWidth = 6), g.strokeRect(0, 0, w, h); };
const tagged = (g, w, h) => { ground(g, w, h, '#8b8d99'), scrawl(g, w * 0.1, h * 0.12, w * 0.8, h * 0.08, '#28386f', 5), scrawl(g, w * 0.08, h * 0.32, w * 0.8, h * 0.16, '#33343c', 9, 2.5), scrawl(g, w * 0.3, h * 0.7, w * 0.4, h * 0.07, '#33343c', 14, 2); };
const shutters = (g, w, h) => { ground(g, w, h, '#b9a67c'); for (const x of [0.02, 0.53]) lattice(g, w * x, h * 0.03, w * 0.45, h * 0.97, '#35362f', '#77745f', 8), (g.fillStyle = '#3a3a34'), g.fillRect(w * (x + 0.215), 0, 5, h); (g.fillStyle = '#cfccc0'), g.fillRect(w * 0.78, h * 0.12, w * 0.1, h * 0.12); };
const street = (g, w, h) => { ground(g, w, h, '#1f4a94'), (g.strokeStyle = '#e8ecf2'), (g.lineWidth = 3), g.strokeRect(4, 4, w - 8, h - 8), says(g, 'ΟΔΟΣ', w / 2, h * 0.28, w * 0.8, 'plain', h * 0.22, '#f0f2f6'), says(g, 'ΑΝΑΠΑΥΣΕΩΣ', w / 2, h * 0.64, w * 0.86, 'plain', h * 0.26, '#f0f2f6'); };

const F = [0, 1, 2].map((k) => 3.9 + 3.1 * k);
const studio = {
  name: 'anapayseos-razikotzika studio', at: AT, seed: 25946, levels: 4, gf: 3.9, fh: 3.1, back: 0, first: 1, sun: true, paint: YELLOW, slab: [0.34, WHITE],
  ring: [[11.7, -24.1, 2], [17.7, -26.6, 0], [24.2, -17, 1], [6.3, -7.2, 1], [2, -15.6, 0]],
  frames: { S: { wall: 2 }, W: { wall: 3 } },
  flats: { rail: 'bars', iron: 0xb8b4a8, cloth: GREEN, stripes: false },
  storeys: { 2: [[5.2, 'flats'], [14.8, 'blind'], [20.44, 'flats']], 3: [[2.6, 'flats'], [9.44, 'flats', { tint: 0x7d2a33, cloth: false }]] },
  plain: [['W', 0, null, -0.8, 3.9, 0, 0xd9d4c8], ['S', 0, 4.5, -0.8, 3.9, 0, 0xd5d0c4], ['S', 4.5, null, -0.8, 3.9, 0, 0xdcc083, 0.35]],
  panes: [['W', 0.5, 3.2, 0.35, 2.9, 0.05, BIG, SMALL], ['S', 9.3, 11, 0.1, 2.6, 0.05, DOOR], ...F.flatMap((y) => [['S', 6.6, 8.4, y, y + 3.05, 0.04, WINDOW, 0, 1, 1], ['S', 10.9, 12.7, y, y + 3.05, 0.04, WINDOW, 0, 1, 1]])],
  boxes: [
    ['W', 0.3, 3.4, -0.8, 0.32, 0, 0.12, 0x232326], ['W', 3.4, 3.95, -0.8, 3.05, 0, 0.18, LILAC], ['W', 8.5, 9.42, -0.8, 3.05, 0, 0.2, LILAC], ['W', 0, 0.28, -0.8, 3.9, 0, 0.16, WHITE], ['W', 4, 8.45, -0.8, 0.12, 0, 0.3, 0xd6d2c6],
    ['S', 0, 0.6, -0.8, 3.05, 0, 0.2, LILAC], ['S', 5.2, 14.8, 3.62, 3.88, 0, 0.55, WHITE], ['S', 4.6, 5.6, 2.95, 3.5, 0.02, 0.45, 0xcfcdc4], ['S', 13.4, 14.2, 5, 5.6, 0, 0.4, 0xd6d5ce], ['S', 18.9, 19.8, 2.9, 3.5, 0, 0.4, 0xd0cec6],
    ['W', 0, 9.44, 13.2, 13.45, -0.3, 0.9, WHITE], ['S', 0, 20.44, 13.21, 13.44, -0.3, 0.7, WHITE],
  ],
  rails: [['W', 0.05, 9.4, 13.45, 0.95, 0.85, 'bars', 0xb8b4a8], ['S', 0.05, 20.4, 13.45, 0.95, 0.65, 'bars', 0xb8b4a8], ['S', 5.3, 14.7, 3.9, 0.75, 0.5, 'bars', 0x9a968a]],
  cloths: [['W', 0.3, 9.2, 6.8, 1.6, 1.5, GREEN], ['S', 0.4, 5.1, 6.8, 1.6, 1.2, GREEN], ['S', 6.2, 8.8, 6.7, 0.6, 0.4, 0x24573f], ['W', 0.3, 5, 9.9, 1.5, 0.4, 0x7a1f30], ['W', 5.2, 9.2, 9.9, 1.6, 1.4, GREEN]],
  boards: [['W', 3.98, 8.4, 0.12, 2.95, 0.07, 'anraShop', 0.15], ['W', 3.45, 9.4, 3.05, 3.55, 0.22, 'anraSign', 0.12], ['W', 0.3, 3.35, 2.95, 3.55, 0.12, 'anraRed', 0.1], ['W', 8.6, 9.25, 2.05, 2.5, 0.23, 'anraStreet'],
    ['S', 0.62, 3.6, 0.35, 2.7, 0.06, 'anraMesh'], ['S', 0.3, 4.4, 3.05, 3.5, 0.22, 'anraSign', 0.12], ['S', 3.62, 4.5, 0, 3.02, 0.07, 'anraTag'],
    ['S', 4.75, 8.3, 0, 2.55, 0.06, 'anraShut'], ['S', 12.7, 16.1, 0.3, 2.55, 0.06, 'anraShut'], ['S', 16.8, 18.5, 0, 2.55, 0.06, 'anraMesh']],
  pictures: { anraShop: [484, 311, studioShop], anraSign: [540, 60, studioSign], anraRed: [300, 60, redSign], anraMesh: [260, 205, meshed], anraTag: [100, 300, tagged], anraShut: [320, 230, shutters], anraStreet: [120, 80, street] },
  street: [['clear', 'W', 3.4, 3.6, 2.5, 'tree'], ['pine', 'W', 3.65, 3.7, 0.7], ['bollard', 'W', 6, 3.9], ['bollard', 'W', 7.8, 3.9], ['planter', 'W', 9, 0.6]],
  glows: [['W', 6.2, 1.3, 3, 2.2, 1.8, 1]],
  floors: [],
};

const CREAM = 0xe9d8a8, CHALK = 0xf0ece1, SAIL = 0xe6dec8, IRON = 0x33403a;
const hall = (g, w, h) => { ground(g, w, h, '#b9bab6'), says(g, 'ΑΙΘΟΥΣΑ ΔΕΞΙΩΣΕΩΝ', w / 2, h * 0.42, w * 0.94, 'slab', h * 0.42, '#2c3134'), strokes(g, w * 0.25, h * 0.8, w * 0.5, h * 0.2, '#50565a', 6); };
const coffee = (g, w, h) => { ground(g, w, h, '#e4d3a3'), says(g, 'ΚΑΦΕΣ', w / 2, h / 2, w * 0.9, 'slab', h * 0.7, '#2f5a45'); };
const plaque = (g, w, h) => { ground(g, w, h, '#262d4a'), says(g, 'ΑΙΘΟΥΣΑ', w / 2, h * 0.3, w * 0.86, 'plain', h * 0.3, '#d9dbe4'), strokes(g, w * 0.12, h * 0.68, w * 0.76, h * 0.2, '#b9bdcc', 2); };
/** Dark glass with the pale wooden chairs of the coffee room behind it. */
const chairs = (n) => (g, w, h) => {
  ground(g, w, h, '#2a2420'); (g.fillStyle = '#4a2f22'), g.fillRect(0, h * 0.2, w, h * 0.3), (g.fillStyle = 'rgba(190,205,200,.13)'), g.fillRect(w * 0.1, 0, w * 0.12, h), g.fillRect(w * 0.58, 0, w * 0.18, h);
  const c = w / n; for (let k = 0; k < n; k++) { const x = c * (k + 0.2), y = h * 0.6, a = Math.min(c * 0.55, 34); g.fillStyle = k % 2 ? '#c98d42' : '#b87a35'; for (let j = 0; j < 4; j++) g.fillRect(x, y + j * h * 0.05, a, h * 0.02); g.fillRect(x, y, 4, h * 0.4), g.fillRect(x + a - 4, y, 4, h * 0.4), g.fillRect(x - 3, y + h * 0.2, a + 6, h * 0.03); }
  (g.fillStyle = '#54605a'), g.fillRect(0, 0, w, 5), g.fillRect(0, 0, 5, h), g.fillRect(w - 5, 0, 5, h), g.fillRect(w * 0.5 - 2, 0, 4, h);
};
const louvre = (g, w, h) => { ground(g, w, h, '#e9e3d2'); (g.fillStyle = '#b9b29d'); for (let y = 5; y < h - 5; y += 7) g.fillRect(5, y, w / 2 - 8, 2.5), g.fillRect(w / 2 + 3, y, w / 2 - 8, 2.5); };
const cafe = {
  name: 'anapayseos-razikotzika cafe', at: AT, seed: 25948, levels: 5, gf: 3.4, fh: 3.05, back: 1, first: 1, sun: true, paint: CREAM, slab: [0.45, CHALK],
  ring: [[16.4, -37.1, 0], [17.5, -36.5, 2], [14.1, -31, 2], [10, -34.5, 2], [6.8, -29.5, 2], [11.7, -24.1, 0], [2, -15.6, 1], [-5.4, -27.1, 1], [4.3, -41.9, 0]],
  frames: { K: { wall: 6 }, V: { wall: 7 } },
  flats: { rail: 'ornate', iron: IRON, cloth: SAIL, stripes: false },
  storeys: { 6: [[4.4, 'flats'], [9.2, 'flats'], [13.67, 'flats']], 7: [[9.6, 'flats'], [11, 'blind'], [13.2, 'flats', { rail: 'wall', iron: CHALK }], [13.9, 'blind'], [17.67, 'flats', { rail: 'wall', iron: CHALK }]] },
  plain: [['K', 0, null, -0.8, 3.4, 0, CREAM], ['V', 0, null, -0.8, 3.4, 0, 0xecdfb6]],
  panes: [['V', 0.3, 1.5, 0, 2.5, 0.05, DOOR]],
  boxes: [
    ['K', 6.6, 12, -0.8, 0.45, 0, 0.35, CHALK], ['K', 0.1, 0.8, -0.8, 3.1, 0, 0.12, 0xf0e4bd], ['K', 5.7, 6.5, -0.8, 3.1, 0, 0.12, 0xf0e4bd], ['K', 12.1, 13.6, -0.8, 3.1, 0, 0.12, 0xf0e4bd],
    ['V', 13.4, 14, -0.8, 3.1, 0, 0.12, 0xf0e4bd], ['V', 16.9, 17.6, -0.8, 3.1, 0, 0.12, 0xf0e4bd], ['V', 2, 10.6, -0.8, 0.35, 0.9, 1.1, CHALK],
    ['K', -0.1, 13.6, 15.62, 15.85, -1.6, 0.25, 0x9c5a42], ['V', 0, 17.7, 15.61, 15.84, -1.6, 0.25, 0x9c5a42],
  ],
  rails: [['V', 2, 10.6, 0.35, 0.8, 1, 'ornate', IRON]],
  cloths: [['K', 0.2, 6.2, 2.95, 1.7, 0.75, 0xf3eee0], ['K', 6.3, 12.8, 2.95, 1.7, 0.75, 0xf3eee0], ['V', 14.2, 17.4, 2.76, 1.4, 0.6, 0xf3eee0], ['K', 0.2, 6.6, 6, 1.6, 1, SAIL], ['K', 6.8, 13.4, 6, 1.6, 1, 0xcdb594], ['V', 3.5, 9.4, 6, 1.6, 1.1, SAIL], ['V', 11.1, 13.1, 6, 1.3, 1, SAIL], ['V', 14, 17.4, 9.05, 1.4, 1, SAIL], ['V', 0.4, 9.4, 9.05, 1.6, 1.2, 0xd8d0ba]],
  boards: [['K', 1, 5.6, 0.1, 2.75, 0.06, 'anraChairs', 0.3], ['K', 6.6, 12, 0.45, 2.75, 0.06, 'anraChairs', 0.3], ['K', 12.4, 13.3, 1.7, 2.3, 0.14, 'anraPlaque'], ['V', 14.1, 16.8, 0.35, 2.75, 0.06, 'anraFew', 0.3], ['V', 11, 13.2, 0.1, 2.75, 0.06, 'anraFew', 0.3],
    ['V', 10.8, 13.35, 2.78, 3.3, 0.14, 'anraHall', 0.1], ['V', 14.6, 16, 2.78, 3.05, 0.05, 'anraCoffee', 0.1], ['V', 2.4, 3.6, 1.1, 2.4, 0.05, 'anraLouvre'], ['V', 5, 6.5, 1.7, 2.4, 0.05, 'anraLouvre'], ['V', 7.8, 9.3, 1.7, 2.4, 0.05, 'anraLouvre']],
  pictures: { anraChairs: [480, 270, chairs(9)], anraFew: [250, 250, chairs(4)], anraPlaque: [110, 74, plaque], anraHall: [330, 66, hall], anraCoffee: [150, 30, coffee], anraLouvre: [130, 100, louvre] },
  street: [['clear', 'K', 7.3, 2.9, 2, 'tree'], ['mulberry', 'K', 9.5, 15, 0.9], ['thicket', 'K', 4, 17, 0.6], ['thicket', 'K', 8, 17, 0.6], ['pine', 'K', 12.5, 3.7, 0.7], ['mulberry', 'K', 1.2, 3.4, 0.75], ['bush', 'K', 0.2, 3.4, 0.9], ['basket', 'K', 5.2, 3.2], ['bollard', 'K', 3, 4], ['bollard', 'K', 7, 4], ['bollard', 'K', 9.6, 4]],
  glows: [['K', 3.3, 1.4, 3, 2.8, 1.8, 1.2], ['K', 9.2, 1.4, 3, 2.8, 1.8, 1.2]],
  floors: [],
};

const TILE = 0xa9583c, BUTTER = 0xdccb98, PALE = 0xdfd6c2, EAVE = 0x55504a;
const greenWindow = (g, w, h) => { ground(g, w, h, '#1d4a3a'); (g.fillStyle = '#20282a'), g.fillRect(8, h * 0.2, w - 16, h * 0.74); lattice(g, 10, h * 0.45, w - 20, h * 0.48, '#2a3334', '#aeb3aa', 9); (g.fillStyle = '#1d4a3a'); for (const x of [0.33, 0.66]) g.fillRect(w * x - 3, h * 0.2, 6, h * 0.76); };
const barred = (g, w, h) => { ground(g, w, h, '#24443a'), (g.fillStyle = '#20262a'), g.fillRect(7, 7, w - 14, h - 14), (g.fillStyle = '#5f6b66'); for (let x = 14; x < w - 8; x += 13) g.fillRect(x, 5, 2.5, h - 10); g.fillRect(5, h * 0.3, w - 10, 3), g.fillRect(5, h * 0.7, w - 10, 3); };
const greenDoor = (g, w, h) => { ground(g, w, h, '#17382f'); (g.strokeStyle = '#0d2720'), (g.lineWidth = 4), g.strokeRect(4, 4, w - 8, h), g.strokeRect(w * 0.14, h * 0.1, w * 0.3, h * 0.8), g.strokeRect(w * 0.56, h * 0.1, w * 0.3, h * 0.8), g.beginPath(), g.moveTo(w / 2, 0), g.lineTo(w / 2, h), g.stroke(); };
const rubble = (g, w, h) => {
  ground(g, w, h, '#6f675a'); const r = dice(31), n = 6, m = 9, at = Array.from({ length: m + 1 }, () => Array.from({ length: n + 1 }, (_, x) => [(w * (x + 0.55 * (r() - 0.5))) / n, 0])).map((row, y) => row.map(([x]) => [x, (h * (y + 0.55 * (r() - 0.5))) / m]));
  (g.lineJoin = 'round'), (g.lineWidth = 3), (g.strokeStyle = '#6f675a');
  for (let y = 0; y < m; y++) for (let x = 0; x < n; x++) { g.fillStyle = ['#a89f8d', '#978d7b', '#b5ac99', '#8b8171'][Math.floor(4 * r())]; g.beginPath(); for (const [a, b] of [at[y][x], at[y][x + 1], at[y + 1][x + 1], at[y + 1][x]]) g.lineTo(a, b); g.closePath(), g.fill(), g.stroke(); }
};
/** The painted wall under the windows: three blue birds, and scribbles left and right of them. */
function graffiti(g, w, h) {
  ground(g, w, h, '#d9c896'); scrawl(g, w * 0.01, h * 0.05, w * 0.05, h * 0.8, '#a5402f', 3), scrawl(g, w * 0.08, h * 0.35, w * 0.16, h * 0.45, '#6a5fa8', 6, 6), scrawl(g, w * 0.26, h * 0.12, w * 0.2, h * 0.16, '#3a3a38', 8, 2), scrawl(g, w * 0.27, h * 0.4, w * 0.14, h * 0.2, '#4c4a86', 11, 3), scrawl(g, w * 0.43, h * 0.45, w * 0.09, h * 0.35, '#b8403a', 13, 5), scrawl(g, w * 0.54, h * 0.12, w * 0.13, h * 0.36, '#2f2f2e', 17, 3), scrawl(g, w * 0.94, h * 0.1, w * 0.055, h * 0.7, '#2f2f2e', 19, 2.5);
  (g.lineWidth = 4), (g.strokeStyle = '#1c2a33'); for (const x of [0.74, 0.805, 0.87]) (g.fillStyle = '#d08a35'), g.beginPath(), g.moveTo(w * (x - 0.012), h * 0.5), g.lineTo(w * (x + 0.018), h * 0.5), g.lineTo(w * (x + 0.006), h * 0.95), g.closePath(), g.fill(), g.stroke(), (g.fillStyle = '#5fa5c9'), g.beginPath(), g.ellipse(w * x, h * 0.32, w * 0.036, h * 0.24, 0.15, 0, 7), g.fill(), g.stroke();
}
const rise = (d) => 3.9 + (2.5 * d) / 12.1;
const taverna = {
  name: 'anapayseos-razikotzika taverna', at: AT, seed: 30203, levels: 1, gf: 3.9, fh: 3, back: 0, first: 9, storeys: {}, sun: true, paint: PALE, slab: [0.1, EAVE],
  ring: [[-8.3, 31.3, 0], [-17.7, 12.8, 1], [-7.1, 6.8, 1], [2.6, 25.8, 0]],
  frames: { L: { wall: 1 }, A: { wall: 2 }, R: { wall: 2, from: [0, -12.1], to: [21.33, -12.1] }, M: { wall: 2, from: [7.3, -12.1], to: [7.3, 0] }, F: { wall: 1, from: [0.9, 0.2], to: [0.9, 1.4] }, E: { wall: 1, from: [0.9, 1.4], to: [0.9, 0.2] } },
  plain: [['L', 0, null, -0.8, 3.9, 0, PALE, 0.25], ['A', 0, 7.3, -0.8, 3.1, 0, 0xe0cd97], ['A', 0, 7.3, 3.1, 3.9, 0, TILE], ['A', 7.3, null, -0.8, 3.9, 0, BUTTER, 0.2]],
  boxes: [
    ...Array.from({ length: 20 }, (_, k) => ['L', k * 0.6, k * 0.6 + 0.6, 3.88, rise(k * 0.6 + 0.2), -0.3, 0.04, PALE]), ...Array.from({ length: 12 }, (_, k) => ['M', k, k + 1, 3.88, rise(12.1 - k - 0.9), -0.3, 0.04, PALE]),
    ['A', 7.3, 21.5, 3.62, 3.85, 0, 0.5, EAVE], ['L', 3.3, 5.5, -0.8, 0.15, 0, 0.7, 0xc9c5ba], ['L', 0.88, 0.92, 4.32, 4.37, 0, 1.6, 0xd8d8d4],
    ['A', 7.5, 8.3, 2.85, 3.4, 0, 0.35, 0xd6d6d0], ['A', 15.4, 16.2, 2.9, 3.45, 0, 0.35, 0xd6d6d0], ['A', 17.2, 18, 2.9, 3.45, 0, 0.35, 0xd6d6d0], ['L', 8, 9, 3.1, 3.8, 0, 0.4, 0xd6d6d0], ['L', 11.2, 12.1, 2.7, 3.35, 0, 0.4, 0xcfcfc8],
  ],
  cloths: [['R', 7.3, 21.5, 6.55, 12.7, 2.62, TILE], ['A', 0.1, 7.3, 3.45, 0.6, 0.4, TILE], ['L', 2.8, 6.2, 3.25, 1.1, 0.4, 0xc0643f]],
  boards: [['A', 7.5, 21.1, 0, 1.35, 0.05, 'anraGraffiti'], ...[[2.1, 3.7], [5.8, 7.2], [8.7, 11], [11.9, 14.2], [15.1, 16.7], [17.1, 18.6], [18.9, 20.5]].map(([a, z]) => ['A', a, z, 1.3, 2.85, 0.07, 'anraGreen', 0.12]), ['A', 4, 5.5, 0, 2.7, 0.07, 'anraDoor'],
    ['L', 1.1, 2.7, 1.8, 3, 0.05, 'anraBars'], ['L', 7.1, 9.2, 1.2, 2.5, 0.05, 'anraBars'], ['L', 3.5, 5.3, 0.15, 2.8, 0.05, 'anraDoor'], ['L', 10.4, 11.95, 4.1, 5.3, 0.05, 'anraBars'], ['L', 10, 11.9, 0, 2.6, 0.05, 'anraRubble'], ['L', 0.2, 0.85, 2.5, 2.9, 0.05, 'anraOdos'], ...['F', 'E'].flatMap((f) => [[f, 0.05, 0.6, 3.3, 4.3, 0.03, f === 'F' ? 'anraFlag' : 'anraFlagB'], [f, 0.62, 1.15, 3.3, 4.3, 0.03, f === 'F' ? 'anraFlagB' : 'anraFlag']])],
  rounds: [['A', 21.2, 1.9, 0.13, -0.6, 8.5, 0x7d6f60]],
  pictures: { anraFlag: [60, 110, (g, w, h) => { ground(g, w, h, '#eef0f2'); (g.fillStyle = '#2a5aa6'); for (let k = 0; k < 5; k++) g.fillRect((w * k * 2) / 9, 0, w / 9, h); g.fillRect(0, 0, (w * 5) / 9, h * 0.4), (g.fillStyle = '#eef0f2'), g.fillRect(w * 0.23, 0, w * 0.1, h * 0.4), g.fillRect(0, h * 0.16, w * 0.555, h * 0.07); }], anraFlagB: [60, 110, (g, w, h) => { ground(g, w, h, '#27407c'), (g.fillStyle = '#a3323c'), g.fillRect(w * 0.6, 0, w * 0.4, h); }], anraGraffiti: [700, 70, graffiti], anraGreen: [200, 150, greenWindow], anraDoor: [170, 250, greenDoor], anraBars: [170, 120, barred], anraRubble: [190, 250, rubble],
    anraOdos: [90, 56, (g, w, h) => { ground(g, w, h, '#1f4a94'), says(g, 'ΟΔΟΣ', w / 2, h * 0.3, w * 0.8, 'plain', h * 0.24, '#f0f2f6'), says(g, 'ΡΑΖΗΚΟΤΖΙΚΑ', w / 2, h * 0.68, w * 0.88, 'plain', h * 0.26, '#f0f2f6'); }] },
  street: [...[-3.3, 6.2, 15.7].map((u) => ['clear', 'A', u, 4.5, 2, 'tree']), ['pine', 'A', 0.5, 3.1, 0.75], ['pine', 'A', 4.8, 3.1, 0.8], ['pine', 'A', 9.6, 3.1, 0.85], ['pine', 'A', 13.8, 3.1, 0.75], ['pine', 'A', 17.9, 3.1, 0.75], ['pine', 'A', 22.4, 3.1, 0.95], ['orange', 'L', 6.6, 1.5, 1.1]],
  panes: [], floors: [], rails: [], glows: [],
};

const LIME = 0xe9e6de, RUST = 0x7a6656;
const marbles = (g, w, h) => { ground(g, w, h, '#eeece6'), (g.strokeStyle = '#8d8f90'), (g.lineWidth = 4), g.strokeRect(2, 2, w - 4, h - 4); says(g, 'ΜΑΡΜΑΡΙΚΕΣ ΕΡΓΑΣΙΕΣ', w / 2, h * 0.22, w * 0.9, 'plain', h * 0.24, '#33373c'), says(g, 'ΚΑΤΑΣΚΕΥΕΣ ΜΝΗΜΕΙΩΝ', w / 2, h * 0.5, w * 0.92, 'plain', h * 0.24, '#33373c'), strokes(g, w * 0.08, h * 0.79, w * 0.84, h * 0.14, '#4b4f54', 9); };
const blueShutter = (g, w, h) => { ground(g, w, h, '#7fa9bb'), (g.strokeStyle = '#5c8799'), (g.lineWidth = 5), g.strokeRect(5, 5, w - 10, h - 10), g.beginPath(), g.moveTo(w / 2, 0), g.lineTo(w / 2, h), g.stroke(), scrawl(g, w * 0.05, h * 0.06, w * 0.9, h * 0.24, '#1f2224', 4, 7), scrawl(g, w * 0.1, h * 0.5, w * 0.35, h * 0.3, '#a8434a', 6, 3); };
const oldPanes = (g, w, h) => { ground(g, w, h, '#6b5a48'); for (let x = 0; x < 5; x++) for (let y = 0; y < 3; y++) (g.fillStyle = (x + y) % 3 ? '#cbc8b6' : '#aeb0a2'), g.fillRect(6 + (x * (w - 8)) / 5, 6 + (y * (h - 8)) / 3, (w - 8) / 5 - 5, (h - 8) / 3 - 5); };
const tags = (col, s) => (g, w, h) => { ground(g, w, h, '#e9e6de'), scrawl(g, w * 0.05, h * 0.1, w * 0.4, h * 0.35, '#2b2c30', s, 4), scrawl(g, w * 0.5, h * 0.4, w * 0.45, h * 0.4, col, s + 3, 4); };
const yard = {
  name: 'anapayseos-razikotzika yard', at: AT, seed: 32347, levels: 1, gf: 3.6, fh: 3, back: 0, first: 9, storeys: {}, sun: true, paint: LIME, slab: [0.1, RUST],
  ring: [[21.9, 10.3, 1], [19.73, 5.55, 2], [22.37, 4.35, 2], [18.44, -4.3, 1], [21.3, -5.6, 2], [27.4, 7.8, 0]],
  frames: { H: { wall: 0 }, G: { wall: 0, from: [-9.5, 0], to: [0, 0] }, B: { wall: 2 }, C: { wall: 1 }, N: { wall: 3 }, P: { wall: 3, from: [3.14, 0], to: [6.04, 0] } },
  plain: [['H', 0, null, -0.8, 3.6, 0, LIME, 0.35], ['B', 0, null, -0.8, 3.6, 0, 0xd9d3c4, 0.5], ['C', 0, null, -0.8, 3.6, 0, LIME, 0.4], ['N', 0, null, -0.8, 3.6, 0, 0xb29a78, 0.8]],
  boxes: [
    ['P', 0, 2.9, -0.8, 1.25, -0.25, 0, LIME], ['G', 0, 0.3, -0.8, 3.8, -0.3, 0, LIME], ['G', 4.7, 5, -0.8, 3.8, -0.3, 0, LIME], ['G', 5, 9.5, -0.8, 1.15, -0.25, 0, LIME],
    ['G', 1, 2, 0, 1.7, -2.7, -2.5, 0xf1efe9], ['G', 2.2, 2.9, 0, 1.3, -2.6, -2.35, 0xdedcd6], ['G', 3.4, 4.3, 0, 1.5, -2.75, -2.5, 0xe8e6e0], ['G', 3.2, 4.4, 0, 0.6, -1.9, -1.3, 0xf1efe9],
    ['H', -0.1, 5.23, 3.4, 3.62, 0, 0.55, RUST], ['H', 0.3, 1.1, 2.35, 2.95, 0, 0.35, 0xd6d6d0], ['N', -0.1, 3.2, 3.35, 3.75, 0, 0.3, 0x94816a], ['N', 1.1, 3.1, 1.95, 2.1, 0, 0.8, 0x8b7862],
  ],
  floors: [['G', [[0, 0], [9.5, 0], [9.5, -2.9], [0, -2.9]], 0.06, false, 0xbdb8ac]],
  rails: [['P', 0.05, 2.85, 1.25, 0.9, -0.12, 'bars', 0x8f9a92], ['G', 5.05, 9.45, 1.15, 0.95, -0.12, 'bars', 0x3f4442]],
  boards: [['G', 0.1, 4.9, 2.75, 3.85, 0.04, 'anraMarble', 0.05], ['H', 1.7, 3.4, 0.9, 2.7, 0.05, 'anraBlue'], ['H', 3.5, 5.1, 0.5, 2.3, 0.05, 'anraTagsA'], ['P', 0.2, 2.7, 0, 1.15, 0.03, 'anraTagsB'], ['N', 1.2, 3, 2.15, 3.2, 0.05, 'anraOld']],
  pictures: { anraMarble: [560, 128, marbles], anraBlue: [180, 190, blueShutter], anraTagsA: [160, 180, tags('#a84a58', 21)], anraTagsB: [250, 115, tags('#8a7f9c', 27)], anraOld: [180, 105, oldPanes] },
  street: [['clear', 'G', 4.6, 10.2, 2.5, 'tree'], ['clear', 'G', 14.1, 9.8, 2.5, 'tree'], ['pine', 'G', 6.7, 10, 0.95], ['pine', 'G', 13.6, 9.9, 0.8]],
  rounds: [['G', 9.4, 10.2, 0.13, -0.6, 8.5, 0x7d6f60]],
  panes: [], cloths: [], glows: [],
};

/** Only its edge is in the photographs: white wall over the taverna, cream balconies, closed grey ground floor. Without it a wall of bare brick stands over the crossing. */
const white = {
  name: 'anapayseos-razikotzika white', at: AT, seed: 30205, levels: 5, gf: 3.3, fh: 3, back: 0, first: 1, sun: true, paint: 0xe6dfcf, slab: [0.3, CHALK],
  ring: [[-0.4, 41.3, 2], [-5.3, 40, 2], [-4.3, 44.8, 2], [-15.9, 44.1, 1], [-15.7, 39.3, 1], [-18.2, 36.8, 2], [-8.3, 31.3, 0], [2.6, 25.8, 1], [8.2, 36.7, 0]],
  frames: { U: { wall: 7 }, Q: { wall: 6 } },
  flats: { rail: 'bars', iron: 0x4a4038, cloth: SAIL, stripes: false },
  storeys: { 6: [[12.21, 'blind', { tint: 0xe9e5da }]], 7: [[6.1, 'flats'], [12.25, 'flats']] },
  plain: [['U', 0, null, -0.8, 3.3, 0, 0xb5ab99], ['Q', 0, null, -0.8, 3.3, 0, 0xe9e5da]],
  panes: [['U', 4.9, 6.9, 0, 2.6, 0.05, DOOR]], boxes: [['U', 0, 12.25, 15.3, 15.5, -0.6, 1.1, TILE]],
  boards: [['U', 0.6, 4.3, 0, 2.7, 0.05, 'anraShut'], ['U', 7.8, 11.6, 0, 2.7, 0.05, 'anraShut']],
  pictures: { anraShut: [320, 230, shutters] }, cloths: [], floors: [], rails: [], glows: [], street: [],
};

/** The low neighbour on Ραζηκότζικα: the map's seven storeys of brick stood over the whole crossing. */
const eaves = {
  name: 'anapayseos-razikotzika eaves', at: AT, seed: 30202, levels: 2, gf: 3.5, fh: 4, back: 0, first: 9, sun: true, paint: PALE, slab: [0.2, 0xb7afa0],
  ring: [[-10.7, 26.6, 2], [-19.4, 31, 0], [-26.4, 17.2, 1], [-17.7, 12.8, 0]],
  frames: { Y: { wall: 2 } }, storeys: { 2: [[9.75, 'blind']], 3: [[15.47, 'blind', { tint: 0xe2dac8 }]] },
  plain: [['Y', 0, null, -0.8, 3.5, 0, PALE, 0.25]], panes: [['Y', 1.6, 4.2, 4.1, 6.2, 0.05, BIG, SMALL, 2], ['Y', 6, 9, 4.1, 6.2, 0.05, BIG, SMALL, 2]],
  boxes: [['Y', -0.2, 9.9, 7.5, 7.8, -0.5, 1.9, 0xb7afa0], ['Y', 0.1, 1, 2.8, 3.5, 0, 0.4, 0xcfcfc8], ['Y', 1.4, 2.3, 2.7, 3.4, 0, 0.4, 0xcfcfc8], ['Y', 7.9, 8.8, 2.8, 3.5, 0, 0.4, 0xcfcfc8]],
  boards: [['Y', 4.7, 6, 0, 2.7, 0.05, 'anraGrey']], pictures: { anraGrey: [130, 230, (g, w, h) => { ground(g, w, h, '#6d6f70'), (g.fillStyle = '#4a4c4e'), g.fillRect(w / 2 - 2, 0, 4, h), g.fillRect(0, 0, w, 5); }] },
  floors: [], rails: [], cloths: [], glows: [], street: [['orange', 'Y', 3.6, 1.5, 1.1]],
};

const STUCCO = 0xd2bb9c;
const oldShutters = (g, w, h) => { ground(g, w, h, '#4a4038'); for (const x of [0, 0.68]) { (g.fillStyle = '#d9d2c0'), g.fillRect(w * x, 0, w * 0.32, h), (g.fillStyle = '#a59c88'); for (let y = 6; y < h; y += 8) g.fillRect(w * (x + 0.04), y, w * 0.24, 3); } };
const script = (g, w, h) => { ground(g, w, h, '#ebe5d8'), scrawl(g, w * 0.2, h * 0.2, w * 0.4, h * 0.55, '#7c6a58', 23, 3); };
const old = {
  name: 'anapayseos-razikotzika old', at: AT, seed: 32349, levels: 2, gf: 4.4, fh: 4.1, back: 0, first: 9, sun: true, paint: STUCCO, slab: [0.12, STUCCO],
  ring: [[15.9, 13, 0], [33, 5.3, 2], [36.2, 12.2, 2], [19.1, 19.9, 1]],
  frames: { O: { wall: 3 }, T: { wall: 0 } }, storeys: { 0: [[18.75, 'blind', { tint: STUCCO }]], 3: [[7.6, 'blind', { worn: 0.4 }]] },
  plain: [['O', 0, null, -0.8, 4.4, 0, 0xe6e0d2], ['T', 0, null, -0.8, 4.4, 0, STUCCO, 0.4]], panes: [],
  boxes: [['O', 0, 7.55, 4.35, 4.6, 0, 0.75, 0xe9e4d8], ['O', 0, 7.55, 3.3, 3.42, 0, 0.6, 0xe0d9ca]],
  boards: [['O', 1.5, 2.8, 4.65, 6.9, 0.05, 'anraOldShut'], ['O', 4.4, 5.7, 4.65, 6.9, 0.05, 'anraOldShut'], ['O', 0.1, 7.4, 3.45, 4.3, 0.05, 'anraScript'], ['O', 3.2, 5, 1.2, 2.8, 0.05, 'anraOldShut'], ['O', 5.6, 7, 0, 2.9, 0.05, 'anraGrey']],
  rails: [['O', 0.1, 7.4, 4.6, 0.9, 0.7, 'bars', 0x4a4540]],
  pictures: { anraOldShut: [150, 200, oldShutters], anraScript: [460, 54, script], anraGrey: [130, 230, (g, w, h) => { ground(g, w, h, '#8f8b82'), (g.fillStyle = '#5a5854'), g.fillRect(w / 2 - 2, 0, 4, h), g.fillRect(0, 0, w, 5); }] },
  floors: [], cloths: [], glows: [], street: [],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_31': { 25946: studio, 25948: cafe, 30203: taverna, 32347: yard, 30205: white, 32349: old }, '17_31': { 30202: eaves } };
