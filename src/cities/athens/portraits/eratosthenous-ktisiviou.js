// Ερατοσθένους with Κτησιβίου in Παγκράτι. Measured on Mapillary 186272007177862, 450017093714321, 385783480361923, 1260182894781377, 458218032838615, 136245882435375, 433092375509768 and 194791896243749 (July 2022),
// 906695704060430 (May 2022), 733888237780536 and 690864432109735 (March 2022).
// In the photographs the north-east side stands some 6 m further back than on the map; the houses keep the place of the map, so that they meet their neighbours and the road.
// The mini market on the corner had become a tool shop by July 2022: the newest photographs count.
import { BIG, CAFE, DOOR, OFFICE, WINDOW, ground, plate, says } from './draw.js';

const AT = [707, 675];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const roller = (col, dark, spray) => (g, w, h) => {
  ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2);
  if (spray) scribble(g, w, h, spray, 5);
};
const scribble = (g, w, h, cols, n) => {
  const r = dice(7 + n); g.lineWidth = Math.max(2, w * 0.012);
  for (let k = 0; k < n; k++) { let x = w * (0.1 + 0.5 * r()), y = h * (0.45 + 0.4 * r()); (g.strokeStyle = cols[k % cols.length]), g.beginPath(), g.moveTo(x, y); for (let i = 0; i < 5; i++) g.quadraticCurveTo(x + w * 0.05, y - h * 0.18 * r(), (x += w * 0.07), y + h * 0.06 * (r() - 0.5)); g.stroke(); }
};
const strokes = (g, x, y, wide, rows, step, col) => { const r = dice(rows * 31 + 5); g.fillStyle = col; for (let k = 0; k < rows; k++) g.fillRect(x, y + k * step, wide * (0.55 + 0.45 * r()), step * 0.4); };

// ---- the corner house with the tool shop
const TAN = 0xd8ae80, GREY = 0x7f7a74, POST = 0x7b7f86;
const sign = (g, w, h) => { ground(g, w, h, '#77706e'); (g.strokeStyle = '#5b5553'), (g.lineWidth = 4), g.strokeRect(0, 0, w, h); (g.font = `700 ${h * 0.5}px sans-serif`), (g.lineWidth = 5), (g.strokeStyle = '#a5273a'), (g.textAlign = 'center'), (g.textBaseline = 'middle'), (g.lineJoin = 'round'), g.strokeText('ΤΕΧΝΙΚΟ MARKET', w / 2, h * 0.53, w * 0.9), (g.fillStyle = '#f1ecea'), g.fillText('ΤΕΧΝΙΚΟ MARKET', w / 2, h * 0.53, w * 0.9); };
function handyman(g, w, h) {
  ground(g, w, h, '#7f7a74'); const o = (x, y, a, b, c) => { (g.fillStyle = c), g.beginPath(), g.ellipse(w * x, h * y, w * a, h * b, 0, 0, 7), g.fill(); }, b = (x, y, a, c, col) => { (g.fillStyle = col), g.fillRect(w * x, h * y, w * a, h * c); };
  o(0.5, 0.5, 0.49, 0.49, '#b9bcbc'), o(0.5, 0.5, 0.45, 0.45, '#f7f7f5');
  b(0.4, 0.62, 0.08, 0.25, '#23252b'), b(0.52, 0.62, 0.08, 0.25, '#23252b'), b(0.38, 0.36, 0.24, 0.26, '#3f9ec4'), b(0.42, 0.44, 0.16, 0.2, '#2c3a52'), b(0.3, 0.3, 0.07, 0.22, '#e0aa84'), b(0.62, 0.3, 0.17, 0.22, '#dfe3e4'), b(0.6, 0.45, 0.06, 0.06, '#e0aa84'), b(0.27, 0.22, 0.1, 0.07, '#2a2a2c');
  o(0.5, 0.27, 0.09, 0.09, '#e0aa84'), b(0.4, 0.17, 0.2, 0.06, '#c5282c');
}
function poster(g, w, h) {
  ground(g, w, h, '#2a2526'); const r = dice(9);
  for (let k = 0; k < 26; k++) (g.fillStyle = ['#8d9a94', '#c8c5bd', '#b8432f', '#4b6b60', '#d8b24a'][k % 5]), g.fillRect(w * (0.24 + 0.72 * r()), h * (0.08 + 0.45 * r()), 12 + 22 * r(), 10 + 18 * r());
  (g.fillStyle = '#f0ece6'), g.fillRect(w * 0.02, h * 0.06, w * 0.19, h * 0.6), says(g, 'ΣΥΣΤΗΜΑΤΑ', w * 0.115, h * 0.18, w * 0.17, 'plain', h * 0.13, '#b3202a'), says(g, 'ΑΛΟΥΜΙΝΙΟΥ', w * 0.115, h * 0.33, w * 0.17, 'plain', h * 0.13, '#b3202a'), says(g, 'europa', w * 0.115, h * 0.53, w * 0.15, 'plain', h * 0.17, '#3a3a3c');
  (g.fillStyle = '#c4202b'), g.fillRect(0, h * 0.74, w, h * 0.26), strokes(g, w * 0.08, h * 0.82, w * 0.6, 1, h * 0.25, '#f2dcd8');
}
function barred(g, w, h) {
  ground(g, w, h, '#a9a49c'), (g.fillStyle = '#4c4a43'), g.fillRect(4, h * 0.05, w - 8, h * 0.8), (g.fillStyle = '#878270'), g.fillRect(4, h * 0.05, w - 8, h * 0.2);
  (g.fillStyle = '#d5d2cb'); for (let x = 6; x < w - 4; x += 12) g.fillRect(x, h * 0.28, 6, h * 0.66); g.fillRect(0, h * 0.34, w, 5), g.fillRect(0, h * 0.86, w, 5);
}
const glassy = (col, bars, low = 0.05) => (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, col), f.addColorStop(1, '#59625f'), (g.fillStyle = f), g.fillRect(0, 0, w, h); (g.fillStyle = 'rgba(255,255,255,.13)'), g.fillRect(w * 0.12, 0, w * 0.1, h), g.fillRect(w * 0.6, 0, w * 0.15, h); (g.fillStyle = '#c3c2bd'); for (let k = 0; k <= bars; k++) g.fillRect((w * k) / bars - 3, 0, 6, h); g.fillRect(0, 0, w, 6), g.fillRect(0, h * (1 - low), w, h * low); };

const tools = {
  name: 'eratosthenous-ktisiviou tools', at: AT, seed: 2110, levels: 6, gf: 5.2, fh: 3, back: 0, first: 1, sun: true, paint: TAN, slab: [0.3, TAN], flats: { rail: 'wall', iron: 0xd2a578, cloth: 0xc9a878 },
  ring: [[5.4, -0.6, 1], [20.2, -12, 0], [24.8, -6.7, 0], [9.4, 5.1, 1]],
  frames: { K: { wall: 0 }, W: { wall: 3 }, A: { wall: 3, from: [-0.18, -4], to: [6.99, -4] }, end: { wall: 3, from: [6.99, -4], to: [6.99, 0] } },
  storeys: { 0: [[5.4, 'flats'], [11.4, 'flats'], [18.69, 'blind']], 3: [[6.99, 'flats', { rail: 'wall', iron: 0xd2a578, cloth: 0x9a6b4c }]] },
  plain: [['K', 0, 11.9, -0.8, 5.2, 0, 0x9b958c], ['K', 11.9, 14.69, -0.8, 5.2, 0, GREY], ['A', 0, 4.5, -0.8, 5.2, 0, 0x8c867e], ['A', 4.5, null, -0.8, 5.2, 0, 0x5f4a41], ['end', 0, null, -0.8, 5.2, 0, 0xa88765]],
  panes: [['A', 5.6, 6.8, 0, 2.6, 0.05, DOOR]],
  boxes: [
    ['K', 11.9, 14.66, 3.35, 3.38, 0, 0.02, 0x5d5953], ['K', 11.9, 14.66, 1.65, 1.68, 0, 0.02, 0x5d5953],
    ['W', 0, 0.75, -0.8, 5.2, -0.75, 0, POST], ['W', 3.7, 4.25, -0.8, 5.2, -0.6, 0, POST], ['W', 6.35, 6.95, -0.8, 5.2, -0.6, 0, POST],
    ['W', 0, 6.95, 4.7, 5.2, -0.35, -0.02, 0xbfa486], ['K', 14.7, 18.67, 4.7, 5.2, -0.35, -0.02, 0xbfa486], ['W', 0.78, 3.68, 3, 4.7, -0.3, -0.25, 0xcdc6b8], ['A', 0.3, 4.4, 2.75, 3.1, 0, 0.35, 0x8f8b86],
  ],
  floors: [['W', [[0, 0], [6.99, 0], [6.99, -4.05], [-0.18, -4.05]], 5.18, false, 0xc4ae92]],
  cloths: [['K', 5.8, 11, 13.9, 1.7, 0.9, 0xd8b765], ['K', 0.4, 5, 7.9, 1.7, 0.9, 0xc9b88a], ['K', 5.8, 11, 7.9, 1.7, 0.7, 0xd6bd86]],
  boards: [['K', 5.3, 11.8, 3.4, 4.2, 0.14, 'sign', 0.15], ['K', 5.3, 11.8, 4.25, 5.15, 0.1, 'poster', 0.06], ['K', 5.5, 8.4, 0.3, 3.2, 0.06, 'barred'], ['K', 8.8, 11.7, 0.3, 3.2, 0.06, 'barred'], ['K', 1, 4.4, 0, 3, 0.06, 'shutter'],
    ['K', 12.5, 14.1, 3.45, 5.05, 0.05, 'man', 0.1], ['K', 13.35, 14.25, 2.2, 3.25, 0.05, 'list', 0.05], ['A', 0.3, 4.4, 0.1, 2.75, 0.06, 'window', 0.12], ['A', 0.4, 4, 3.2, 3.95, 0.12, 'sign', 0.15]],
  pictures: { sign: [600, 80, sign], poster: [640, 90, poster], barred: [200, 200, barred], shutter: [160, 140, roller('#85817a', '#605c56', ['#3b4a78', '#8c3b52'])], man: [160, 160, handyman], window: [330, 213, glassy('#9db0aa', 4)],
    list: plate(110, 128, '#eef1ec', [['ΧΡΩΜΑΤΑ', 0.16, 'comic', 20, '#c4532f'], ['ΣΙΔΗΡΙΚΑ', 0.38, 'plain', 15, '#2d5f6e'], ['ΚΛΕΙΔΑΡΙΕΣ', 0.54, 'plain', 15, '#2d5f6e'], ['ΚΑΘΑΡΙΣΤΙΚΑ', 0.7, 'plain', 15, '#2d5f6e'], ['ΚΟΛΛΕΣ', 0.86, 'plain', 15, '#2d5f6e']]) },
  glows: [['A', 2.4, 1.2, 3.4, 2.4, 2, 1]],
  street: [['orange', 'W', 6.1, 1.3, 1]],
};

// ---- the conservatoire
const CREAM = 0xe9dfc8, YELLOW = 0xdcae66, PALE = 0xeee8d9;
const quoin = (g, w, h) => { ground(g, w, h, '#dcae66'); (g.fillStyle = '#a97d40'); for (let y = 12; y < h; y += 13) g.fillRect(0, y, w, 1.6); };
const arch = (g, w, h) => { ground(g, w, h, '#eadfc6'); (g.strokeStyle = '#c9bda2'), (g.lineWidth = 1.5), g.beginPath(); for (const x of [0.33, 0.66]) g.moveTo(w * x, 0), g.lineTo(w * x, h * 0.3); g.stroke(); (g.fillStyle = '#b48e55'), g.beginPath(), g.arc(w / 2, h, Math.min(w * 0.44, h * 0.78), Math.PI, 0), g.fill(), (g.strokeStyle = '#cbbb98'), (g.lineWidth = 3), g.stroke(); };
const niche = (g, w, h) => { ground(g, w, h, '#eadfc8'); (g.fillStyle = '#d3b98a'), g.beginPath(), g.arc(w / 2, h, Math.min(w * 0.46, h * 0.92), Math.PI, 0), g.fill(), (g.strokeStyle = '#f7f2e6'), (g.lineWidth = 5), g.stroke(); };
function letters(g, w, h) {
  ground(g, w, h, '#eee8d9'); const t = (s, y, size, face, wide = 0.9) => { says(g, s, w / 2 + 2, h * y + 3, w * wide, face, size, '#8c7a55'), says(g, s, w / 2, h * y, w * wide, face, size, '#b08d4e'); };
  (g.strokeStyle = '#a98548'), (g.lineWidth = 6), g.beginPath(), g.moveTo(w * 0.52, h * 0.2), g.lineTo(w * 0.52, h * 0.05), g.bezierCurveTo(w * 0.68, h * 0.02, w * 0.6, h * 0.09, w * 0.42, h * 0.12), g.bezierCurveTo(w * 0.3, h * 0.17, w * 0.62, h * 0.2, w * 0.62, h * 0.15), g.bezierCurveTo(w * 0.6, h * 0.11, w * 0.44, h * 0.13, w * 0.48, h * 0.16), g.stroke();
  t('ΑΤΤΙΚΟ', 0.33, 50, 'slab'), t('ΩΔΕΙΟ', 0.47, 50, 'slab', 0.8), t('&', 0.58, 34, 'slab'), t('Σχολή', 0.7, 50, 'slab', 0.7), t('Χορού', 0.84, 50, 'slab', 0.7);
}
function banner(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#75678f'), f.addColorStop(0.24, '#d8b6a6'), f.addColorStop(0.68, '#e9d3bd'), f.addColorStop(1, '#e2c6b4'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#4b4a7c'), g.beginPath(), g.ellipse(w * 0.6, h * 0.92, w * 0.75, h * 0.24, -0.15, 0, 7), g.fill();
  says(g, 'ΑΤΤΙΚΟ ΩΔΕΙΟ', w / 2, h * 0.07, w * 0.9, 'plain', w * 0.12, '#f2eef2'), says(g, '40', w * 0.34, h * 0.19, w * 0.5, 'plain', w * 0.34, '#d2473d'), says(g, 'Χρόνια', w * 0.73, h * 0.21, w * 0.42, 'plain', w * 0.13, '#54406e');
  strokes(g, w * 0.1, h * 0.31, w * 0.72, 13, h * 0.028, '#a1676c'), strokes(g, w * 0.14, h * 0.77, w * 0.75, 6, h * 0.032, '#dcd9e8');
}
const music = (n, text) => (g, w, h) => {
  ground(g, w, h, '#22201f'); (g.fillStyle = '#7d1f24'), g.fillRect(0, 0, w, h * 0.14); (g.fillStyle = 'rgba(190,205,205,.16)'), g.fillRect(w * 0.55, 0, w * 0.2, h);
  (g.strokeStyle = '#d8d6cf'), (g.lineWidth = 1.5), g.beginPath(); for (let k = 0; k < 5; k++) g.moveTo(w * 0.06, h * (0.7 + 0.03 * k)), g.lineTo(w * 0.94, h * (0.68 + 0.03 * k)); g.stroke();
  (g.fillStyle = '#e4e2da'); for (let k = 0; k < 7; k++) { const x = w * (0.22 + 0.1 * k), y = h * (0.73 + 0.03 * (k % 3)); g.beginPath(), g.ellipse(x, y, 4, 3, 0, 0, 7), g.fill(), g.fillRect(x + 3, y - 17, 1.5, 17); }
  (g.fillStyle = '#d9d6cb'), g.fillRect(w * 0.14, h * 0.3, w * 0.13, h * 0.16), g.fillRect(w * 0.36, h * 0.38, w * 0.1, h * 0.12);
  if (text) strokes(g, w * 0.54, h * 0.28, w * 0.3, 3, h * 0.07, '#cdb46a');
  (g.fillStyle = '#3f2a22'); for (let k = 0; k <= n; k++) g.fillRect((w * k) / n - 3, 0, 6, h);
};
const Y = [4.4, 7.6, 10.8, 14];
/** One bay with windows on the two middle storeys behind round balconies, as on both streets. */
const bay = (f, a, z) => {
  const m = (a + z) / 2, r = Math.min(1.35, (z - a) / 2 - 0.05);
  return { panes: Y.map((y) => [f, m - 0.85, m + 0.85, y + 1, y + 2.5, 0.05, BIG, OFFICE]), rounds: [1, 2].map((k) => [f, m, 0, r, Y[k] - 0.15, Y[k] + 0.85, PALE, -90, 90]), boards: [[f, m - 1.15, m + 1.15, Y[2] + 2.5, Y[2] + 3.15, 0.04, 'niche']], sills: [[f, a + 0.1, z - 0.1, 4.4, 5.2, 0, 0.25, 0xe3d2b0]] };
};
const bays = [bay('R', 0.62, 3.33), bay('R', 8.52, 10.68), bay('S', 3.62, 6.4), bay('S', 7.02, 10.6), bay('S', 11.22, 14.3)];
const posts = [['R', 0, 0.6], ['R', 3.35, 3.9], ['R', 8, 8.5], ['R', 10.7, 11.26], ['S', 3.02, 3.6], ['S', 6.42, 7], ['S', 10.62, 11.2], ['S', 14.32, 15]];
const music1 = {
  name: 'eratosthenous-ktisiviou odeio', at: AT, seed: 18391, levels: 5, gf: 4.4, fh: 3.2, back: 0, first: 1, sun: true, paint: CREAM, slab: [0.2, PALE],
  ring: [[-19.5, 8.8, 0], [-26.5, -0.1, 1], [-12.7, -10.7, 1], [-5.8, -1.8, 0]],
  frames: { S: { wall: 1 }, R: { wall: 2 }, A: { wall: 2, from: [0, -2.5], to: [11.26, -2.5] }, end: { wall: 2, from: [0, 0], to: [0, -2.5] } },
  storeys: Object.fromEntries([1, 2].map((w) => [w, [[w === 1 ? 17.36 : 11.26, 'blind']]])),
  plain: [['S', 2.5, null, -0.8, 4.4, 0, PALE], ['A', 0, null, -0.8, 4.4, 0, 0xcf9c52], ['end', 0, null, -0.8, 4.4, 0, 0xcf9c52]],
  panes: [...bays.flatMap((b) => b.panes), ['R', 4.7, 7.2, 14.9, 16.6, 0.05, BIG, OFFICE], ['S', 15.3, 17.1, 1.1, 3.5, 0.05, BIG, OFFICE], ['S', 15.4, 17, 5.4, 6.9, 0.05, BIG, OFFICE], ['S', 15.4, 17, 8.6, 10.1, 0.05, BIG, OFFICE], ['S', 15.4, 17, 11.8, 13.3, 0.05, BIG, OFFICE]],
  rounds: bays.flatMap((b) => b.rounds),
  boxes: [
    ...bays.flatMap((b) => b.sills), ...posts.map(([f, a, z]) => [f, a, z, f === 'R' ? -0.8 : 4.4, 17.2, f === 'R' ? -0.55 : 0, 0.1, YELLOW]), ['S', 3.02, 3.6, -0.8, 4.4, 0, 0.1, YELLOW], ['S', 6.42, 7, -0.8, 4.4, 0, 0.1, YELLOW],
    ...[[0.6, 3.35], [3.9, 8], [8.5, 10.7]].map(([a, z]) => ['R', a, z, 2.9, 4.4, -0.3, 0, CREAM]), ['S', 0.6, 2.5, 3, 4.4, -0.3, 0, CREAM],
    ['R', 3.92, 7.98, 3.75, 5.2, 0, 0.9, 0xeadfc6], ['R', 3.92, 7.98, 10.6, 10.85, 0, 0.9, PALE], ['R', 3.92, 7.98, 13.8, 14.05, 0, 0.9, PALE], ['R', 0, 11.26, 17, 17.7, -0.3, 0.16, PALE], ['S', 0, 17.36, 17, 17.7, -0.3, 0.15, PALE],
    ['S', 10.2, 14.1, -0.8, 2.9, 0, 1.5, 0xe6e0d2], ['S', 14.7, 17.36, 3.75, 4.2, 0, 1.9, PALE], ['S', 15.05, 17.36, -0.8, 1.05, 0, 0.6, 0xc9c6bd], ['S', 15.05, 17.36, -0.8, 0.7, 0.6, 0.95, 0xc9c6bd], ['S', 15.05, 17.36, -0.8, 0.35, 0.95, 1.3, 0xc9c6bd],
  ],
  floors: [['R', [[0, 0], [11.26, 0], [11.26, -2.55], [0, -2.55]], 4.38, false, 0xd8c49a]],
  rails: [['R', 3.95, 7.95, 10.85, 0.95, 0.86, 'ornate', 0x2e2c2b], ['R', 3.95, 7.95, 14.05, 0.95, 0.86, 'ornate', 0x2e2c2b], ['S', 3, 17.2, 17.7, 0.8, -0.1, 'bars', 0x33353a]],
  boards: [...bays.flatMap((b) => b.boards), ...posts.flatMap(([f, a, z]) => (f === 'R' ? [[f, a, z, 0, 8.6, 0.12, 'quoin'], [f, a, z, 8.6, 17, 0.12, 'quoin']] : [[f, a, z, a > 10 ? 4.4 : 0, 8.6, 0.12, 'quoin'], [f, a, z, 8.6, 17, 0.12, 'quoin']])),
    ['R', 0.62, 3.33, 2.9, 4.38, 0.03, 'arch'], ['R', 8.52, 10.68, 2.9, 4.38, 0.03, 'arch'], ['R', 4.25, 7.65, 5.3, 12.9, 0.93, 'banner', 0.04], ['S', 0.1, 2.95, 4.9, 12.7, 0.05, 'letters', 0.04],
    ['A', 1.2, 3.3, 0.2, 2.9, 0.05, 'glass'], ['A', 4, 7.4, 0.3, 2.9, 0.05, 'wide', 0.12], ['A', 8.3, 10.9, 0.3, 2.9, 0.05, 'forty', 0.12], ['S', 3.7, 6.3, 0.5, 3.6, 0.05, 'glass'], ['S', 7.15, 10, 1.3, 3.9, 0.05, 'glass'], ['S', 11.2, 13.6, 0, 2.2, 1.53, 'garage']],
  pictures: { quoin: [40, 340, quoin], arch: [230, 126, arch], niche: [150, 43, niche], letters: [230, 630, letters], banner: [250, 559, banner], glass: [200, 220, glassy('#39423f', 2)], wide: [340, 260, music(3)], forty: [250, 250, music(2, true)], garage: [150, 138, roller('#ded8ca', '#c4bdac')] },
  glows: [['A', 5.7, 1.1, 3.2, 2.2, 2, 1]],
  street: [['orange', 'R', 3.6, 1.1, 1.1], ['orange', 'R', 8.5, 1.1, 1.1], ['bush', 'S', 14.3, 2.4, 1]],
};

// ---- the block of flats beside it, over an arcade
const APRICOT = 0xdfb088, CONC = 0x9a9287;
const lift = (g, w, h) => { ground(g, w, h, '#1d2022'); (g.strokeStyle = 'rgba(190,200,200,.25)'), (g.lineWidth = 1); g.beginPath(); for (let x = 0; x < w; x += 8) g.moveTo(x, h * 0.12), g.lineTo(x, h * 0.42); g.stroke(); const d = (cx, cy, a) => { g.save(), g.translate(cx, cy), g.rotate(a), g.beginPath(), g.moveTo(0, 0), g.lineTo(-w * 0.1, -h * 0.13), g.lineTo(0, -h * 0.26), g.lineTo(w * 0.1, -h * 0.13), g.closePath(), (g.fillStyle = '#d8231f'), g.fill(), g.restore(); }; for (const a of [0, 2.094, -2.094]) d(w / 2, h * 0.64, a); (g.fillStyle = '#4b4742'), g.fillRect(0, 0, 5, h), g.fillRect(w - 5, 0, 5, h), g.fillRect(0, h * 0.94, w, h * 0.06); };
const mural = (g, w, h) => { ground(g, w, h, '#2b2d30'), (g.fillStyle = '#e8e6e0'), g.fillRect(w * 0.12, h * 0.1, w * 0.72, h * 0.13), says(g, 'MITSUBISHI', w * 0.52, h * 0.168, w * 0.52, 'plain', h * 0.075, '#2a2a2c'), (g.fillStyle = '#d8231f'), g.beginPath(), g.moveTo(w * 0.2, h * 0.12), g.lineTo(w * 0.24, h * 0.2), g.lineTo(w * 0.16, h * 0.2), g.fill(); (g.fillStyle = '#28285c'), g.fillRect(w * 0.05, h * 0.36, w * 0.9, h * 0.62); const r = dice(12); for (let k = 0; k < 22; k++) (g.fillStyle = ['#b4557e', '#6e5aa8', '#d49ab0', '#e3d58a'][k % 4]), g.beginPath(), g.ellipse(w * (0.12 + 0.76 * r()), h * (0.42 + 0.5 * r()), 4 + 13 * r(), 4 + 9 * r(), r(), 0, 7), g.fill(); (g.fillStyle = '#b4557e'), g.fillRect(w * 0.3, h * 0.55, 6, h * 0.42); };
const cafe = (g, w, h) => { ground(g, w, h, '#1f1c1b'), (g.fillStyle = '#8e2320'), g.fillRect(0, 0, w, h), (g.fillStyle = '#2d2422'), g.fillRect(w * 0.42, h * 0.1, w * 0.56, h * 0.8); (g.strokeStyle = '#f0b35a'), (g.lineWidth = 4), g.beginPath(), g.arc(w * 0.2, h * 0.45, h * 0.27, Math.PI, 0), g.stroke(), strokes(g, w * 0.1, h * 0.55, w * 0.2, 2, h * 0.18, '#f3cf8e'), strokes(g, w * 0.48, h * 0.25, w * 0.3, 3, h * 0.2, '#8f8077'), (g.fillStyle = '#c9332c'), g.beginPath(), g.ellipse(w * 0.88, h * 0.5, h * 0.3, h * 0.22, 0, 0, 7), g.fill(); };
const entry = (g, w, h) => { ground(g, w, h, '#8b7350'); (g.fillStyle = '#5c4a32'); for (let k = 0; k <= 4; k++) g.fillRect((w * k) / 4 - 2, 0, 4, h * 0.36); (g.fillStyle = '#c9c4b6'), g.fillRect(0, h * 0.36, w, h * 0.64); (g.fillStyle = '#4d5551'), g.fillRect(w * 0.05, h * 0.41, w * 0.42, h * 0.56), g.fillRect(w * 0.53, h * 0.41, w * 0.42, h * 0.56); (g.fillStyle = 'rgba(230,210,160,.35)'), g.fillRect(w * 0.6, h * 0.45, w * 0.14, h * 0.5); };
const through = (g, w, h) => { ground(g, w, h, '#cf9c52'); (g.fillStyle = '#4c4238'), g.beginPath(), g.moveTo(w * 0.2, h), g.lineTo(w * 0.2, h * 0.35), g.arc(w / 2, h * 0.35, w * 0.3, Math.PI, 0), g.lineTo(w * 0.8, h), g.fill(); (g.fillStyle = '#e6dcc3'), g.beginPath(), g.arc(w / 2, h * 0.35, w * 0.3, Math.PI, 0), g.fill(); };
const flats = {
  name: 'eratosthenous-ktisiviou arcade', at: AT, seed: 18392, levels: 5, gf: 4.9, fh: 3.15, back: 0, first: 1, sun: true, paint: APRICOT, slab: [0.32, 0xc9c0b2], flats: { rail: 'bars', iron: 0x4a4644, cloth: 0x8d8087 },
  ring: [[-1.6, 22.6, 2], [-5.3, 17.8, 2], [-12.7, 23.5, 2], [-17.8, 17, 2], [-15.9, 15.5, 2], [-20.6, 9.6, 0], [-5.8, -1.8, 1], [7.6, 15.5, 0]],
  frames: { L: { wall: 6 }, A: { wall: 6, from: [0, -4], to: [21.88, -4] }, l: { wall: 6, from: [0, 0], to: [0, -4] }, r: { wall: 6, from: [21.88, -4], to: [21.88, 0] } },
  storeys: { 6: [[7.3, 'flats'], [14.6, 'flats'], [21.88, 'flats']] },
  plain: [['A', 0, null, -0.8, 4.9, 0, 0x4a4642], ['l', 0, null, -0.8, 4.9, 0, 0x857d72], ['r', 0, null, -0.8, 4.9, 0, 0xcf9c52]],
  panes: [['A', 9.2, 13, 0, 2.7, 0.05, BIG, CAFE, 2]],
  boxes: [...[[1.4, 2.2], [8.6, 9.3], [15.4, 15.95], [21.2, 21.86]].map(([a, z]) => ['L', a, z, -0.8, 4.9, -0.6, 0, CONC]), ['L', 0, 21.86, 4.45, 4.9, -0.35, -0.02, 0xa59c8f]],
  floors: [['L', [[0, 0], [21.88, 0], [21.88, -4.05], [0, -4.05]], 4.88, false, 0x8f877b]],
  cloths: [['L', 7.6, 11.6, 7.85, 2.1, 1.5, 0x2c5c9e], ['L', 11.8, 15.8, 7.85, 2.1, 1.5, 0x2c5c9e], ['L', 0.4, 7, 7.85, 1.8, 0.6, 0x5a6b85], ['L', 0.4, 7, 11, 1.7, 0.4, 0x4d5a78], ['L', 0.4, 7, 14.2, 1.7, 0.6, 0xb7aaa4], ['L', 7.5, 21.4, 14.2, 1.7, 0.5, 0xb8a7a1], ['L', 7.5, 14.6, 17.35, 1.8, 0.6, 0x5c5470], ['L', 14.8, 21.5, 17.35, 1.8, 0.6, 0x5c5470]],
  boards: [['A', 3.2, 6, 0, 3.6, 0.06, 'mural'], ['A', 6.2, 8.8, 0, 2.8, 0.06, 'shutter'], ['A', 0.4, 2.9, 0, 3, 0.06, 'shutter'], ['A', 9, 13.2, 2.8, 3.6, 0.1, 'cafe', 0.35], ['A', 13.6, 16.6, 0, 4.2, 0.06, 'entry', 0.06], ['A', 17, 20, 0, 4, 0.06, 'lift', 0.12], ['r', 0.5, 3.6, 0, 3.9, 0.04, 'through']],
  pictures: { mural: [300, 386, mural], shutter: [180, 194, roller('#5f5b57', '#45413d', ['#8c3b32', '#b9b4aa'])], cafe: [380, 72, cafe], entry: [210, 294, entry], lift: [260, 347, lift], through: [140, 176, through] },
  glows: [['A', 11.1, 1.2, 3.4, 2.6, 2, 1.1]],
  street: [['orange', 'L', 2.4, 1.3, 1.1], ['orange', 'L', 7.7, 1.3, 1.1], ['orange', 'L', 14.9, 1.3, 1.1], ['orange', 'L', 20.4, 1.2, 1]],
};

// ---- across the side street: marble pillars, and a storey of glass over them
const SAND = 0xd9cfba, MARBLE = 0xa39c94;
const strip = (n, frame, pale) => (g, w, h) => { ground(g, w, h, frame); for (let k = 0; k < n; k++) { const x = (w * k) / n + 4, a = w / n - 8; (g.fillStyle = pale[k % pale.length]), g.fillRect(x, 5, a, h * 0.62), (g.fillStyle = '#7fa3a4'), g.fillRect(x, h * 0.7, a, h * 0.25); (g.fillStyle = 'rgba(255,255,255,.18)'), g.fillRect(x + a * 0.2, 5, a * 0.25, h * 0.62); } };
function alu(g, w, h) {
  ground(g, w, h, '#b8b1a6'); (g.fillStyle = '#a91f28'), g.fillRect(0, 0, w * 0.64, h); (g.fillStyle = '#2b2a2c'), g.fillRect(w * 0.27, h * 0.02, w * 0.32, h * 0.32), (g.fillStyle = '#ece8e2'), g.fillRect(w * 0.03, h * 0.02, w * 0.2, h * 0.32), (g.fillStyle = '#7c8c8c'), g.fillRect(w * 0.3, h * 0.05, w * 0.1, h * 0.24);
  (g.fillStyle = '#e9e5de'), g.fillRect(0, h * 0.38, w, h * 0.14), says(g, 'europa', w * 0.13, h * 0.45, w * 0.22, 'plain', h * 0.1, '#b3202a', 800), says(g, 'ΚΟΥΦΩΜΑΤΑ ΑΛΟΥΜΙΝΙΟΥ', w * 0.63, h * 0.435, w * 0.62, 'plain', h * 0.06, '#54504c'), strokes(g, w * 0.4, h * 0.48, w * 0.4, 1, h * 0.05, '#8d8780');
  (g.fillStyle = '#d9dedd'), g.fillRect(w * 0.03, h * 0.57, w * 0.22, h * 0.36), (g.fillStyle = '#1f2224'), g.fillRect(w * 0.31, h * 0.57, w * 0.13, h * 0.43), (g.fillStyle = '#39464a'), g.fillRect(w * 0.48, h * 0.57, w * 0.15, h * 0.36); (g.fillStyle = '#eeeae3'); for (let x = w * 0.48; x < w * 0.8; x += 8) g.fillRect(x, h * 0.66, 3, h * 0.3); g.fillRect(w * 0.48, h * 0.66, w * 0.32, 4);
  (g.fillStyle = '#3c342e'), g.fillRect(w * 0.84, h * 0.55, w * 0.14, h * 0.45);
}
const pale = (g, w, h) => { ground(g, w, h, '#c6cf9f'); (g.fillStyle = '#e8ebdd'), g.fillRect(w * 0.3, h * 0.45, w * 0.7, h * 0.4), (g.fillStyle = 'rgba(80,95,80,.35)'), g.fillRect(0, 0, w * 0.28, h), (g.fillStyle = '#d9b13e'), g.fillRect(w * 0.66, h * 0.3, w * 0.09, h * 0.1), (g.fillStyle = '#8b9187'); for (const x of [0, 0.32, 0.66, 0.985]) g.fillRect(w * x, 0, 4, h); g.fillRect(0, 0, w, 4), g.fillRect(0, h - 6, w, 6); };
const lattice = (g, w, h) => { ground(g, w, h, '#c9c3b6'); (g.fillStyle = '#5a605a'), g.fillRect(w * 0.06, h * 0.02, w * 0.88, h * 0.33), (g.fillStyle = '#c9c3b6'), g.fillRect(w * 0.48, 0, w * 0.04, h * 0.36); (g.fillStyle = '#ddd5c2'), g.fillRect(0, h * 0.37, w, h * 0.12), strokes(g, w * 0.2, h * 0.405, w * 0.6, 1, h * 0.11, '#8f826a'); (g.fillStyle = '#5b5a57'), g.fillRect(w * 0.04, h * 0.51, w * 0.92, h * 0.48); (g.strokeStyle = '#c4c0b8'), (g.lineWidth = 2), g.beginPath(); for (let y = h * 0.52; y < h; y += 8) g.moveTo(w * 0.04, y), g.lineTo(w * 0.96, y); for (let x = w * 0.04; x < w * 0.96; x += 10) g.moveTo(x, h * 0.51), g.lineTo(x, h); g.stroke(); };
const glassHouse = {
  name: 'eratosthenous-ktisiviou glass', at: AT, seed: 2104, levels: 6, gf: 4.7, fh: 3, back: 1, first: 1, sun: true, paint: SAND, slab: [0.25, 0xbcb3a4], flats: { rail: 'bars', iron: 0xd6cfc2, cloth: 0xd9cdb8 },
  ring: [[-8.4, -23.8, 0], [-3.4, -27.2, 2], [1, -21, 2], [3.5, -22.4, 0], [9, -15.3, 1], [1.4, -9.2, 1]],
  frames: { K: { wall: 4 }, G: { wall: 5 }, A: { wall: 5, from: [3.5, -4.1], to: [17.3, -4.1] }, end: { wall: 5, from: [3.5, 0], to: [3.5, -4.1] } },
  storeys: { 4: [[9.73, 'blind']], 5: [[17.65, 'blind']] },
  plain: [['G', 0, 3.5, -0.8, 4.7, 0, 0xb9b2a6], ['K', 4.1, null, -0.8, 4.7, 0, 0xd8caa6], ['A', 0, null, -0.8, 4.7, 0, 0xc3b79e], ['end', 0, null, -0.8, 4.7, 0, 0xb9ad98]],
  panes: [['G', 0.8, 8.6, 13.75, 16.65, 0.04, WINDOW, 0, 3, 4], ['G', 9.2, 17, 13.75, 16.65, 0.04, WINDOW, 0, 3, 4], ['K', 0.8, 8.8, 13.75, 16.65, 0.04, WINDOW, 0, 3, 4]],
  boxes: [
    ['G', 3.5, 4.05, -0.8, 4.7, -0.55, 0, MARBLE], ['G', 10, 10.6, -0.8, 4.7, -0.55, 0, MARBLE], ['G', 16.95, 17.62, -0.8, 4.7, -0.6, 0, MARBLE], ['K', 3.6, 4.15, -0.8, 4.7, -0.5, 0.03, MARBLE],
    ['G', 3.5, 17.62, 4.25, 4.7, -0.35, -0.02, 0x8f8a83], ['K', 0.6, 4.1, 4.25, 4.7, -0.35, -0.02, 0x8f8a83],
    ['G', 0, 17.65, 4.7, 5.3, 0, 0.5, 0xc2bbae], ['K', 0, 9, 4.7, 5.3, 0, 0.5, 0xc2bbae], ['G', 0, 17.65, 7.3, 7.65, 0, 0.5, 0xc2bbae], ['K', 0, 9, 7.3, 7.65, 0, 0.5, 0xc2bbae], ['G', 0, 17.6, 5.3, 7.3, 0, 0.42, 0x9fa3a0], ['K', 0.05, 8.95, 5.3, 7.3, 0, 0.42, 0x9fa3a0],
    ['G', 0, 18.9, 13.4, 13.7, 0, 1.25, 0xbcb3a4], ['K', 0, 9.6, 13.42, 13.68, 0, 1.25, 0xbcb3a4],
    ['K', 5.2, 6.1, 4.55, 5.2, 0.5, 0.85, 0xd8d6cf],
  ],
  floors: [['G', [[3.5, 0], [17.65, 0], [17.3, -4.15], [3.5, -4.15]], 4.68, false, 0xa8a092]],
  rails: [['G', 0.05, 18.85, 13.7, 0.95, 1.2, 'bars', 0xd6cfc2], ['K', -1.2, 9.55, 13.7, 0.95, 1.2, 'bars', 0xd6cfc2]],
  cloths: [['G', 4.15, 9.9, 4.25, 0.9, 0.2, 0xe0d6c2], ['G', 10.7, 16.8, 4.25, 0.7, 0.15, 0xc9b894], ['K', 0.7, 3.5, 4.25, 0.7, 0.15, 0xc9b894], ['G', 0.4, 8.6, 16.5, 1.7, 0.8, 0xe1d8c8], ['G', 9, 17.3, 16.5, 1.7, 0.6, 0xe1d8c8], ['K', 0.4, 9.2, 16.5, 1.7, 0.8, 0xddcfb8]],
  boards: [['G', 0.1, 8.8, 5.32, 7.28, 0.45, 'strip', 0.06], ['G', 8.85, 17.55, 5.32, 7.28, 0.45, 'strip', 0.06], ['K', 0.1, 8.9, 5.32, 7.28, 0.45, 'strip', 0.06],
    ...[8.7, 11.7].flatMap((y) => [['G', 1, 7.4, y, y + 1.4, 0.05, 'row', 0.05], ['G', 9.6, 16, y, y + 1.4, 0.05, 'row', 0.05], ['K', 4.1, 7.3, y, y + 1.4, 0.05, 'small', 0.05]]),
    ['G', 0.15, 3.4, 0, 4.4, 0.05, 'lattice'], ['A', 0.4, 6.9, 0, 4.4, 0.05, 'alu', 0.15], ['A', 7.6, 13.4, 0.1, 2.9, 0.05, 'pale', 0.06], ['K', 4.3, 7, 0.2, 2.5, 0.05, 'pale', 0.06]],
  pictures: { strip: [600, 135, strip(8, '#aeb2ae', ['#8eaeb3', '#a9c0c0', '#7d9aa1'])], row: [380, 84, strip(5, '#d2ccc0', ['#4c5a62', '#6b7a7e'])], small: [200, 88, strip(3, '#d2ccc0', ['#4c5a62', '#a08d70'])], lattice: [260, 352, lattice], alu: [560, 379, alu], pale: [330, 160, pale] },
  glows: [['A', 3.2, 1.2, 3.4, 2.4, 2, 0.9]],
};

// ---- further down: the map has two storeys here, the photographs six
const BEIGE = 0xb99f80;
const shelves = (g, w, h) => { ground(g, w, h, '#25211d'); const r = dice(21); for (let y = 0; y < 5; y++) for (let x = 0; x < 16; x++) (g.fillStyle = ['#a5482f', '#c9a24a', '#6e8256', '#d6cdb8', '#7a4a5a'][Math.floor(r() * 5)]), g.fillRect(w * (0.05 + 0.057 * x), h * (0.36 + 0.12 * y), w * 0.045, h * 0.075); (g.fillStyle = '#57483a'), g.fillRect(0, 0, 5, h), g.fillRect(w / 2, 0, 5, h), g.fillRect(w - 5, 0, 5, h); };
const down = {
  name: 'eratosthenous-ktisiviou down', at: AT, seed: 18393, levels: 6, gf: 5, fh: 3, back: 0, first: 1, sun: true, paint: 0xc9a98c, slab: [0.36, BEIGE], flats: { rail: 'bars', iron: 0xc9c4ba, cloth: 0xcfc4b6 },
  ring: [[0.7, 26.3, 2], [2.4, 25, 2], [-0.3, 21.5, 0], [7.6, 15.5, 1], [18.8, 29.9, 2], [9.2, 37.3, 0]],
  frames: { Q: { wall: 3 }, A: { wall: 3, from: [0, -4], to: [18.24, -4] }, l: { wall: 3, from: [0, 0], to: [0, -4] }, r: { wall: 3, from: [18.24, -4], to: [18.24, 0] } },
  storeys: { 3: [[8.8, 'flats'], [18.24, 'flats']] },
  plain: [['A', 0, null, -0.8, 5, 0, 0x5b5047], ['l', 0, null, -0.8, 5, 0, 0x7f7162], ['r', 0, null, -0.8, 5, 0, 0x857d72]],
  panes: [['A', 8.3, 10.6, 0, 3.4, 0.05, BIG, OFFICE]],
  boxes: [...[[3.3, 4], [8.6, 9.3], [13.5, 14.3], [17.6, 18.2]].map(([a, z]) => ['Q', a, z, -0.8, 5, -0.7, 0, BEIGE])],
  floors: [['Q', [[0, 0], [18.24, 0], [18.24, -4.05], [0, -4.05]], 4.98, false, 0x7d7165]],
  cloths: [['Q', 1.6, 8.6, 7.9, 2.1, 1.5, 0xb9b0aa], ['Q', 9, 14.6, 7.9, 2.1, 1.4, 0xb9b0aa], ['Q', 0.6, 8.6, 10.9, 1.7, 0.5, 0xd8d0c4], ['Q', 0.6, 8.6, 16.9, 1.7, 0.5, 0xd8d0c4], ['Q', 0.6, 17.8, 19.9, 1.7, 0.5, 0x8a8794]],
  boards: [['A', 3.2, 7.8, 0, 3.6, 0.06, 'dark', 0.06], ['A', 11, 13.2, 0, 2.9, 0.06, 'yellow'], ['A', 13.6, 17.6, 0, 3.6, 0.06, 'shelves', 0.2]],
  pictures: { dark: [330, 258, (g, w, h) => { glassy('#2c3331', 2)(g, w, h), scribble(g, w, h, ['#5fb7ae', '#d6dcd8', '#8d6ab0'], 6); }], yellow: [180, 237, roller('#d3a31c', '#a87f12', ['#3a3426'])], shelves: [320, 288, shelves] },
  glows: [['A', 15.6, 1.2, 3.2, 2.2, 2, 0.9]],
  street: [['orange', 'Q', 9.6, 1.3, 1.2], ['bush', 'Q', 13.9, 0.7, 1.2], ['orange', 'Q', 4.6, 1.3, 1.2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '20_29': { 2110: tools, 18391: music1, 18392: flats, 2104: glassHouse, 18393: down } };
