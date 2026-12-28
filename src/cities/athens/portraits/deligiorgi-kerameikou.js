// Δεληγιώργη with Κεραμεικού. Measured on Mapillary 127249203242177, 648716976584507, 415374083257103, 165516659257360, 380643373950717, 119424220718914, 541471834164984, 723604872341817 and 135576795716501 (all April 2022).
// The map draws the house of the arcade as one block over the low bakery beside it and without its cut corner: its ring is corrected here, and the bakery is a box beside it.
import { BIG, DOOR, OFFICE, WINDOW, ground, plate, says } from './draw.js';

const AT = [-1029, -897];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); };
const sheets = (g, w, h, a, b) => { ground(g, w, h, a); (g.fillStyle = b); for (let x = 0; x < w; x += 7) g.fillRect(x, 0, 3, h); (g.fillStyle = 'rgba(60,45,35,.18)'); const r = dice(w); for (let k = 0; k < 9; k++) g.fillRect(w * r(), h * r() * 0.5, 14 + 30 * r(), h); };
/** Fat letters that nobody can read: [x, wide, fill, edge] as shares of the picture, y0 and y1 likewise. */
const tag = (g, w, h, seed, x, wide, y0, y1, fill, edge) => {
  const r = dice(seed), n = Math.max(3, Math.round((wide * w) / ((y1 - y0) * h * 0.55))), b = (wide * w) / n; (g.lineWidth = Math.max(3, h * 0.022)), (g.strokeStyle = edge), (g.fillStyle = fill), (g.lineJoin = 'round');
  for (let k = 0; k < n; k++) {
    const X = (x * w) + b * (k + 0.5), Y = h * (y0 + y1) / 2, H = (h * (y1 - y0)) / 2, m = 7, p = [...Array(m)].map((_, i) => { const a = (i / m) * 6.283 + 0.5 * r(), q = i % 2 ? 0.62 + 0.2 * r() : 0.95 + 0.15 * r(); return [X + Math.cos(a) * b * 0.66 * q, Y + Math.sin(a) * H * q]; });
    g.beginPath(), g.moveTo((p[0][0] + p[m - 1][0]) / 2, (p[0][1] + p[m - 1][1]) / 2), p.forEach(([a, c], i) => { const [d, e] = p[(i + 1) % m]; g.quadraticCurveTo(a, c, (a + d) / 2, (c + e) / 2); }), g.closePath(), g.fill(), g.stroke();
    const t = r() * 3; g.beginPath(), g.arc(X, Y, Math.min(b, H) * 0.32, t, t + 2 + r()), g.stroke();
  }
};
const scrawl = (g, w, h, seed, x, y, wide, col) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = 2.5), g.beginPath(), g.moveTo(x * w, y * h); for (let k = 1; k < 13; k++) g.lineTo(w * (x + (wide * k) / 13), h * (y + 0.16 * (r() - 0.5))); g.stroke(); };
const goods = (g, x, y, w, h, seed, cols, a, b) => { const r = dice(seed); for (let j = 0; j < b; j++) for (let k = 0; k < a; k++) (g.fillStyle = cols[Math.floor(r() * cols.length)]), g.fillRect(x + (w * (k + 0.1)) / a, y + (h * (j + 0.08)) / b, (w * 0.78) / a, (h * (0.7 + 0.2 * r())) / b); };

// ---- the house with the arcade, and the bakery beside it
const ROSE = 0xd9bdae, POST = 0xc9b9a4;
const bakery = (g, w, h) => {
  ground(g, w, h, '#b5291d'); const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, 'rgba(240,110,40,.05)'), f.addColorStop(1, 'rgba(245,130,40,.55)'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#3a1a10'), g.beginPath(), g.ellipse(w * 0.16, h * 0.45, w * 0.1, h * 0.3, -0.3, 0, 7), g.fill(), (g.strokeStyle = '#e2a24a'), (g.lineWidth = 4); for (let k = 0; k < 6; k++) g.beginPath(), g.ellipse(w * 0.16, h * 0.45, w * 0.085, h * 0.24, k * 0.52, 0, 1.2), g.stroke();
  says(g, 'Milan', w * 0.62, h * 0.4, w * 0.55, 'brush', h * 0.6, '#f3dfc2'), says(g, 'SWEETS & BAKERS', w * 0.62, h * 0.82, w * 0.55, 'slab', h * 0.17, '#f0c83c');
};
const bakeryShop = (g, w, h) => { ground(g, w, h, '#1d1512'); goods(g, w * 0.08, h * 0.12, w * 0.86, h * 0.36, 7, ['#8a3b22', '#c0712c', '#4a2a1c', '#a7432f'], 14, 2), goods(g, w * 0.08, h * 0.56, w * 0.86, h * 0.36, 9, ['#c98b3a', '#7a4a26', '#d8c39a', '#51301f'], 16, 2); (g.fillStyle = '#c9881f'), g.fillRect(0, 0, w * 0.06, h), (g.fillStyle = '#7d2119'); for (const x of [0.33, 0.62, 0.97]) g.fillRect(w * x, 0, w * 0.02, h); };
const indian = (g, w, h) => { ground(g, w, h, '#1f2f66'); (g.fillStyle = '#e9e4d2'), g.fillRect(w * 0.06, h * 0.04, w * 0.88, h * 0.22), says(g, 'ΙΝΔΙΚΟ', w * 0.4, h * 0.15, w * 0.56, 'plain', h * 0.12, '#1f3a86', 800); (g.strokeStyle = '#d9682a'), (g.lineWidth = 4), g.beginPath(), g.arc(w * 0.82, h * 0.15, h * 0.055, 0, 7), g.moveTo(w * 0.82, h * 0.07), g.lineTo(w * 0.82, h * 0.23), g.stroke(); for (let k = 0; k < 3; k++) scrawl(g, w, h, 31 + k, 0.2, 0.4 + 0.14 * k, 0.6, '#cfd3df'); };
const floor = [0, 1, 2, 3, 4].map((k) => 4.2 + 3 * k);
const arcade = {
  name: 'deligiorgi-kerameikou arcade', at: AT, seed: 28464, levels: 6, gf: 4.2, fh: 3, back: 0, first: 1, sun: true, paint: ROSE, slab: [0.2, 0xcdbfae], worn: 0.35, flats: { rail: 'bars', iron: 0xb9b4aa, cloth: false },
  ring: [[-7.2, -19.8, 0], [3.93, -26.6, 2], [13.19, -11.59, 1], [4.66, -6.37, 1], [2.98, -9.09, 1], [0.42, -7.52, 1]],
  frames: { K: { wall: 2 }, S: { wall: 3 }, B: { wall: 4 }, D: { wall: 5 }, A: { wall: 2, from: [0, -3.2], to: [10, -3.2] }, end: { wall: 2, from: [10, -3.2], to: [10, 0] }, M: { wall: 2, from: [10, 0], to: [16.3, 0] } },
  storeys: { 1: [[17.64, 'blind']], 2: [[3.9, 'blind'], [10, 'flats']], 3: [[3.2, 'blind']], 4: [[3, 'flats']], 5: [[0.3, 'blind'], [6.2, 'flats'], [11.6, 'flats'], [14.44, 'blind']] },
  plain: [['A', 0, null, -0.8, 4.2, 0, 0xa99b86], ['end', 0, null, -0.8, 4.2, 0, 0xb8aa94], ['B', 0, null, -0.8, 4.2, 0, 0x857a6d], ['D', 0, null, -0.8, 4.2, 0, 0x8b8175, 0.5]],
  panes: floor.flatMap((y, k) => [['K', 0.7, 3.3, y, y + 2.98, 0.04, WINDOW, 0, 1, k + 1], ['S', 0.5, 2.7, y, y + 2.98, 0.04, WINDOW, 0, 1, k + 1], ['D', 11.9, 14.1, y, y + 2.98, 0.04, WINDOW, 0, 1, k + 1]]),
  boxes: [
    ...[[0, 0.5], [3.6, 4.1], [6.9, 7.4], [9.45, 10]].map(([a, z]) => ['K', a, z, -0.8, 4.2, -0.5, 0, POST]), ['K', 0.5, 10, 3.85, 4.19, -0.3, 0, POST], ['D', 13.95, 14.44, -0.8, 4.2, 0, 0.12, POST], ['D', 7, 7.5, -0.8, 4.2, 0, 0.12, POST],
    ['K', -0.3, 10, 19.2, 19.42, 0, 0.6, 0xc6b7a3], ['D', 0, 14.44, 19.2, 19.42, 0, 0.6, 0xc6b7a3],
    ['M', 0.02, 6.3, -0.8, 5.1, -11, 0, 0xb4a48e], ['M', 0.1, 6.25, 3.35, 5.05, 0.02, 0.3, 0x8f1f17],
  ],
  floors: [['K', [[0, 0], [10, 0], [10, -3.25], [0, -3.25]], 4.18, false, 0xb3a692]],
  cloths: [['B', 0.2, 2.9, 3.9, 1.7, 0.7, 0xded8c8], ['M', 0.1, 6.2, 3.3, 1.5, 0.5, 0xd9622c]],
  boards: [['A', 0.9, 3.1, 0, 2.9, 0.06, 'indian'], ['A', 4, 6.6, 0, 2.7, 0.06, 'shut'], ['A', 7.1, 9.6, 0, 3, 0.06, 'shut'], ['B', 0.6, 2.6, 0, 2.8, 0.06, 'red'], ['D', 7.8, 10.6, 0, 3, 0.06, 'shut'], ['D', 11, 13.6, 0, 3, 0.06, 'shut'], ['D', 1, 4, 0, 3, 0.06, 'shut'],
    ['M', 0.12, 6.23, 3.4, 5, 0.34, 'bakery', 0.35], ['M', 0.15, 6.2, 0.05, 2.75, 0.05, 'bakeryShop', 0.3], ['K', 4.5, 9.4, 4.4, 5.2, 1.32, 'club']],
  pictures: { indian: [220, 290, indian], shut: [150, 160, roller('#5b564e', '#38342f')], red: [120, 160, roller('#5e1f1a', '#381512')], bakery: [560, 146, bakery], bakeryShop: [460, 206, bakeryShop], club: plate(400, 66, '#cfd6d2', [['ΧΟΡΩΔΙΑ · ΜΑΝΤΟΛΙΝΑΤΑ', 0.3, 'plain', 22, '#3f7f86'], ['ΠΑΡΑΔΟΣΙΑΚΟΙ ΧΟΡΟΙ', 0.72, 'plain', 22, '#a8574c']]) },
  glows: [['M', 3.1, 1.3, 2.8, 2.8, 2, 1.1]],
  street: [['cabinet', 'B', 0.5, 2.3], ['orange', 'D', 6, 1.6, 1]],
};

// ---- the two low houses with the Pakistani restaurant and the telephones
const TURQ = 0x7fc3a6, SAND = 0xcbb592;
const family = (g, w, h) => {
  ground(g, w, h, '#15130f'); (g.fillStyle = '#b3261c'), g.beginPath(), g.arc(w * 0.075, h * 0.5, h * 0.44, 0, 7), g.fill(), (g.strokeStyle = '#e2a93b'), (g.lineWidth = 4), g.stroke(), says(g, 'Milan', w * 0.075, h * 0.5, h * 0.75, 'brush', h * 0.3, '#f4e6c4');
  says(g, 'Milan', w * 0.24, h * 0.46, w * 0.16, 'brush', h * 0.5, '#d9402c'), says(g, 'Traditional Family Hall', w * 0.65, h * 0.32, w * 0.6, 'brush', h * 0.34, '#e8c23a'), says(g, 'Παραδοσιακό Εστιατόριο', w * 0.65, h * 0.78, w * 0.5, 'plain', h * 0.16, '#d8d0bd');
};
const familyShop = (g, w, h) => {
  ground(g, w, h, '#17120f'); (g.fillStyle = '#4a3a2e'); for (const x of [0, 0.25, 0.44, 0.76, 0.97]) g.fillRect(w * x, 0, w * 0.03, h);
  (g.fillStyle = '#2b2420'), g.fillRect(w * 0.29, h * 0.08, w * 0.14, h * 0.9), says(g, 'WELCOME', w * 0.36, h * 0.72, w * 0.12, 'plain', h * 0.08, '#d9a23a'), (g.fillStyle = '#4f2a1f'), g.fillRect(w * 0.48, h * 0.08, w * 0.27, h * 0.5), goods(g, w * 0.48, h * 0.62, w * 0.27, h * 0.24, 3, ['#d08a2c', '#a5361f', '#e1c27a', '#5c7a34'], 8, 2);
  (g.fillStyle = '#d9c9a2'), g.fillRect(w * 0.8, h * 0.06, w * 0.16, h * 0.9), goods(g, w * 0.81, h * 0.5, w * 0.14, h * 0.4, 5, ['#c2602a', '#8a2a1c', '#dba33a'], 3, 3);
};
const phones = (g, w, h) => {
  ground(g, w, h, '#d9d6cc'); (g.fillStyle = '#e7c931'), g.fillRect(0, 0, w, h * 0.13), says(g, 'SHANI MOBILE CENTER', w / 2, h * 0.065, w * 0.92, 'plain', h * 0.075, '#c0281f', 800);
  goods(g, w * 0.02, h * 0.2, w * 0.18, h * 0.76, 11, ['#3f7fae', '#d0573f', '#e8e4d8', '#2c2f38', '#c6b13d'], 2, 7), goods(g, w * 0.6, h * 0.36, w * 0.38, h * 0.6, 13, ['#3f7fae', '#b8433a', '#ece9df', '#2c2f38', '#5fa38a'], 4, 6);
  (g.fillStyle = '#20272b'), g.fillRect(w * 0.23, h * 0.36, w * 0.34, h * 0.64), goods(g, w * 0.4, h * 0.42, w * 0.16, h * 0.5, 17, ['#8fb0bd', '#d8d4c8', '#b06a4a'], 3, 6), (g.fillStyle = '#4fa3a8'), g.fillRect(w * 0.385, h * 0.36, 4, h * 0.64), (g.fillStyle = '#c9c6bd'), g.fillRect(w * 0.64, h * 0.18, w * 0.28, h * 0.14);
};
const shoes = (g, w, h) => { ground(g, w, h, '#d58aa0'); (g.fillStyle = '#e6d9d2'), g.fillRect(0, 0, w, h * 0.3), says(g, 'ΧΟΝΔΡΙΚΗ · ΛΙΑΝΙΚΗ', w * 0.4, h * 0.16, w * 0.6, 'plain', h * 0.17, '#a5263a'); const r = dice(5); for (let k = 0; k < 9; k++) (g.fillStyle = ['#2f6f9e', '#3a8f8d', '#b8324a'][k % 3]), g.beginPath(), g.ellipse(w * (0.08 + 0.105 * k), h * (0.62 + 0.12 * r()), w * 0.04, h * 0.13, -0.5, 0, 7), g.fill(); };
const french = (g, w, h) => { ground(g, w, h, '#dcdcd2'); for (const x of [0.09, 0.54]) (g.fillStyle = '#3b4850'), g.fillRect(w * x, h * 0.06, w * 0.37, h * 0.62), (g.fillStyle = '#c3c5ba'), g.fillRect(w * x, h * 0.73, w * 0.37, h * 0.22); };
const pots = [13.2, 13.9, 14.7, 15.5, 16.6, 17.3, 18.6, 20, 20.7];
const milan = {
  name: 'deligiorgi-kerameikou milan', at: AT, seed: 26988, levels: 2, gf: 4.6, fh: 3.3, back: 0, first: 1, sun: true, paint: SAND, slab: [0.2, 0xb8ab98], worn: 0.35,
  ring: [[31.3, 2.6, 0], [12.4, 13.2, 1], [6.2, 2.3, 1], [25.1, -8.4, 0]],
  frames: { D: { wall: 1 }, K: { wall: 2 } },
  storeys: { 1: [[12.54, 'blind']], 2: [[12.4, 'blind', { tint: TURQ }], [21.71, 'blind']] },
  plain: [['K', 0, 7.3, -0.8, 4.6, 0, 0x2a231e], ['K', 7.3, 13, -0.8, 4.6, 0, 0xbfae96, 0.5], ['K', 13, null, -0.8, 4.6, 0, 0x8d8071], ['D', 0, null, -0.8, 4.6, 0, 0x8d8071, 0.5]],
  panes: [['K', 7.8, 9.5, 0, 2.7, 0.05, DOOR], ...[14, 17.4].map((u) => ['K', u - 0.5, u + 2, 4.68, 7.7, 0.04, WINDOW, 0, 1, 1]), ...[2, 5.6, 9.2].map((u) => ['D', u - 0.5, u + 2, 4.68, 7.7, 0.04, WINDOW, 0, 1, 1])],
  boxes: [
    ['K', 0, 21.71, 4.42, 4.66, 0, 1.1, 0xb3a796], ['D', -1.1, 12.5, 4.42, 4.66, 0, 1.1, 0xb3a796], ['K', 12.4, 21.71, 7.8, 8.05, 0, 0.9, 0xa8947a], ['D', -0.9, 12.5, 7.8, 8.05, 0, 0.9, 0xa8947a], ['K', 0, 12.35, 7.72, 7.98, 0, 0.35, 0x9a5b42],
    ['K', 16, 16.3, -0.8, 4.4, 0, 0.1, 0x5f554b], ['K', 21.3, 21.71, -0.8, 4.4, 0, 0.1, 0x9b8e7d], ['K', 18.4, 19.2, 2.65, 3.2, 0, 0.35, 0xcfccc2], ['D', 4.2, 4.6, -0.8, 4.4, 0, 0.1, 0x9b8e7d], ['D', 8.6, 9, -0.8, 4.4, 0, 0.1, 0x9b8e7d],
  ],
  rounds: pots.map((u, k) => ['K', u, 0.8, 0.24 + 0.05 * (k % 3), 4.66, 5.5 + 0.22 * (k % 4), [0x4c6b34, 0x3d5a2c, 0x5f7a3e][k % 3]]),
  rails: [['K', 0.05, 12.4, 4.66, 0.95, 1.05, 'bars', 0xc9d2c4], ['K', 12.4, 22.75, 4.66, 0.95, 1.05, 'bars', 0x4a4540], ['D', -1.05, 12.45, 4.66, 0.95, 1.05, 'bars', 0x4a4540]],
  // the panes of windows bring the paint of the house with them, which would stripe the turquoise wall
  boards: [...[1.6, 5.2, 8.9].map((u) => ['K', u, u + 1.5, 4.68, 7.05, 0.05, 'french']), ['K', 0.1, 7.2, 2.9, 4.35, 0.75, 'family', 0.35, 0.5], ['K', 0.1, 7.2, 0.02, 2.9, 0.06, 'familyShop', 0.3], ['K', 9.8, 12.8, 0, 3.6, 0.07, 'phones', 0.3], ['K', 13.1, 15.95, 0, 3.5, 0.06, 'black'], ['K', 16.35, 21.25, 0, 3.5, 0.06, 'black'], ['K', 16.6, 21.3, 3.3, 4.35, 1.0, 'shoes', 0.03],
    ['D', 0.3, 4.15, 0, 3.6, 0.06, 'black'], ['D', 4.65, 8.55, 0, 3.6, 0.06, 'black'], ['D', 9.05, 12.4, 0, 3.6, 0.06, 'black']],
  pictures: { french: [90, 142, french], family: [600, 122, family], familyShop: [420, 172, familyShop], phones: [260, 312, phones], black: [180, 170, roller('#40302b', '#231a18')], shoes: [420, 94, shoes] },
  glows: [['K', 3.6, 1.4, 3, 3.2, 2, 1.2], ['K', 11.2, 1.2, 2.6, 1.8, 2, 1]],
  street: [['orange', 'D', 1.9, 1.7, 1], ['orange', 'D', 8, 1.7, 1.1]],
};

// ---- the offices over the Indian clothes
const asiaSign = (g, w, h) => { ground(g, w, h, '#d9cba0'); for (const x of [0.02, 0.88]) (g.fillStyle = '#b5513c'), g.fillRect(w * x, h * 0.1, w * 0.1, h * 0.8), (g.fillStyle = '#e3b48f'), g.fillRect(w * (x + 0.03), h * 0.2, w * 0.04, h * 0.55); says(g, 'SUPER ASIA', w / 2, h * 0.26, w * 0.7, 'slab', h * 0.4, '#b3281f'), says(g, 'ΧΟΝΔΡΙΚΗ - ΛΙΑΝΙΚΗ', w / 2, h * 0.6, w * 0.7, 'plain', h * 0.21, '#2d6d82'), says(g, 'ΙΝΔΙΚΑ ΡΟΥΧΑ - ΑΞΕΣΟΥΑΡ', w / 2, h * 0.85, w * 0.72, 'plain', h * 0.2, '#2d6d82'); };
const asiaShop = (g, w, h) => {
  ground(g, w, h, '#1b1e20'); const r = dice(23), cols = ['#b5473c', '#3f8f8d', '#d8cfc0', '#3a5f9a', '#c77f92', '#5b8a4a'];
  for (let j = 0; j < 2; j++) for (let k = 0; k < 5; k++) { const x = w * (0.08 + 0.18 * k), y = h * (0.08 + 0.42 * j), b = w * 0.13, a = h * (0.3 + 0.08 * r()); (g.fillStyle = cols[(k * 2 + j * 3) % 6]), g.beginPath(), g.moveTo(x + b * 0.3, y), g.lineTo(x + b * 0.7, y), g.lineTo(x + b * 1.1, y + a * 0.3), g.lineTo(x + b * 0.85, y + a * 0.38), g.lineTo(x + b, y + a), g.lineTo(x, y + a), g.lineTo(x + b * 0.15, y + a * 0.38), g.lineTo(x - b * 0.1, y + a * 0.3), g.fill(), (g.fillStyle = 'rgba(255,255,255,.3)'); for (let i = 0; i < 5; i++) g.fillRect(x + b * (0.2 + 0.6 * r()), y + a * (0.2 + 0.7 * r()), 3, 3); }
  (g.strokeStyle = '#b9b6ae'), (g.lineWidth = 6), g.strokeRect(3, 3, w - 6, h - 6), g.beginPath(), g.moveTo(w * 0.42, 0), g.lineTo(w * 0.42, h), g.stroke();
};
const hairSign = (g, w, h) => { ground(g, w, h, '#23306b'); const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#4fae9c'), f.addColorStop(1, '#c9b7c4'), (g.fillStyle = f), g.fillRect(0, 0, w, h * 0.55), says(g, 'NIGAHAIN HAIR DRESSER', w * 0.55, h * 0.24, w * 0.8, 'slab', h * 0.22, '#28356e'), scrawl(g, w, h, 41, 0.2, 0.45, 0.6, '#3d4a78'), scrawl(g, w, h, 43, 0.12, 0.78, 0.5, '#e6d77a'); (g.fillStyle = '#c98a6a'), g.fillRect(w * 0.76, h * 0.62, w * 0.2, h * 0.3); };
const hairShop = (g, w, h) => {
  ground(g, w, h, '#2a2422'); goods(g, w * 0.45, h * 0.15, w * 0.5, h * 0.4, 19, ['#5a3a30', '#7a6a58', '#3a4a52'], 4, 2); g.save(), g.translate(w * 0.27, h * 0.42); for (const [t, a0, s] of [['ΚΟΜΜΩΤΗΡΙΟ', -Math.PI / 2, 1], ['ΚΟΥΡΕΜΑ', Math.PI / 2, -1]]) [...t].forEach((c, k) => { g.save(), g.rotate(a0 + Math.PI / 2 + s * (k - (t.length - 1) / 2) * 0.27), s < 0 && g.rotate(Math.PI), says(g, c, 0, s < 0 ? h * 0.2 : -h * 0.2, 30, 'plain', h * 0.075, '#eceae4'), g.restore(); });
  says(g, '5€', 0, 0, 60, 'plain', h * 0.11, '#eceae4'), g.restore(), (g.fillStyle = '#26346e'), g.fillRect(w * 0.6, h * 0.72, w * 0.34, h * 0.22), (g.fillStyle = '#d9b93a'), g.fillRect(w * 0.56, h * 0.2, w * 0.05, h * 0.55), (g.strokeStyle = '#c9c4ba'), (g.lineWidth = 6), g.strokeRect(3, 3, w - 6, h - 6), g.beginPath(), g.moveTo(w * 0.54, 0), g.lineTo(w * 0.54, h), g.stroke();
};
const hanging = (g, w, h) => { ground(g, w, h, '#cfd3cf'); for (let k = 0; k < 4; k++) says(g, ['ΚΟΜΜΩΤΗΡΙΟ', 'ΑΝΔΡΙΚΟ', 'ΓΥΝΑΙΚΕΙΟ', 'ΠΑΙΔΙΚΟ'][k], w / 2, h * (0.1 + 0.12 * k), w * 0.9, 'plain', h * 0.09, '#5a3a6a'); (g.fillStyle = '#2f7a4c'), g.fillRect(w * 0.55, h * 0.62, w * 0.35, h * 0.24), (g.fillStyle = '#4a72a8'), g.fillRect(w * 0.1, h * 0.62, w * 0.35, h * 0.24); };
const gate = (g, w, h) => { ground(g, w, h, '#1b1a19'); (g.fillStyle = '#4a4540'); for (let x = 4; x < w; x += 12) g.fillRect(x, 0, 4, h); for (const y of [0, 0.3, 0.65, 0.97]) g.fillRect(0, h * y, w, 5); };
const mesh = (g, w, h) => { ground(g, w, h, '#23282a'); (g.fillStyle = 'rgba(190,200,200,.25)'), g.fillRect(w * 0.1, h * 0.1, w * 0.35, h * 0.5), goods(g, 0, h * 0.8, w, h * 0.18, 29, ['#6a5a4a', '#8a7a66', '#4f3f36'], 6, 1), (g.strokeStyle = 'rgba(150,145,135,.6)'), (g.lineWidth = 1.5), g.beginPath(); for (let x = -h; x < w; x += 11) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(); };
const daubed = (g, w, h) => { ground(g, w, h, '#a99882'), tag(g, w, h, 51, 0.06, 0.86, 0.1, 0.44, '#b9b4ab', '#3d3a3a'), (g.fillStyle = '#d3bd3a'), g.fillRect(w * 0.08, h * 0.52, w * 0.82, h * 0.42), tag(g, w, h, 53, 0.14, 0.68, 0.57, 0.9, '#3a4f8a', '#1f2a52'); };
const band = [0, 1, 2, 3].map((k) => 4.5 + 3.1 * k), PINK = 0xc7ac98, WHITE = 0xd6d0c4;
const asia = {
  name: 'deligiorgi-kerameikou asia', at: AT, seed: 25667, levels: 5, gf: 4.5, fh: 3.1, back: 0, first: 1, sun: true, paint: PINK, slab: [0.2, 0xb9a996], worn: 0.4,
  ring: [[-7.5, 11, 1], [-0.4, 7.3, 1], [4.7, 16.7, 2], [-2.4, 20.5, 0]],
  frames: { K: { wall: 0 }, D: { wall: 1 } },
  storeys: { 0: [[8.01, 'blind']], 1: [[10.69, 'blind']] },
  plain: [['K', 0, null, -0.8, 4.5, 0, WHITE, 0.4], ['D', 0, 4, -0.8, 4.5, 0, 0xa99882, 0.6], ['D', 4, null, -0.8, 4.5, 0, WHITE, 0.4]],
  panes: band.flatMap((y, k) => [['K', 0.3, 7.7, y + 0.95, y + 2.75, 0.04, BIG, OFFICE, 4, k + 1], ['D', 0.3, 10.4, y + 0.95, y + 2.75, 0.04, BIG, OFFICE, 6, k + 1]]),
  boxes: [
    ['K', -1.1, 8, 4.2, 4.5, 0, 1.1, 0xbdb2a2], ['D', 0, 10.69, 4.2, 4.5, 0, 1.1, 0xbdb2a2], ['K', 0, 8, 16.9, 17.1, 0, 0.12, 0xb39c88], ['D', 0, 10.69, 16.9, 17.1, 0, 0.12, 0xb39c88],
    ['K', 3.8, 4.6, 3.1, 3.65, 0, 0.45, 0xcfccc2], ['K', 3.85, 4.55, 2.4, 2.9, 0, 0.4, 0xc4c0b5], ['K', 5.8, 6.6, 12.6, 13.2, 0, 0.35, 0xd2cfc6], ['K', 3, 3.8, 9.45, 9.95, 0, 0.35, 0xd2cfc6],
    ['K', 7.52, 7.62, 2.3, 3.9, 0.05, 1.05, 0xb9bdb9],
  ],
  boards: [['K', 0.75, 3.7, 3.2, 4.15, 0.1, 'asiaSign', 0.2], ['K', 0.9, 3.7, 0.05, 3.15, 0.06, 'asiaShop', 0.3], ['K', 4.65, 7.45, 3, 4.1, 0.1, 'hairSign', 0.2], ['K', 4.7, 7.4, 0.05, 2.95, 0.06, 'hairShop', 0.3], ['K', 7.05, 8, 2.35, 3.85, 1.1, 'hanging', 0.1],
    ['D', 7.1, 10.1, 3.2, 4.15, 0.1, 'asiaSign', 0.2], ['D', 7.2, 10.05, 0.05, 3.15, 0.06, 'asiaShop', 0.3], ['D', 4.1, 6.4, 0.3, 3.2, 0.06, 'mesh'], ['D', 0.1, 2.2, 0, 3.1, 0.06, 'gate'], ['D', 2.3, 3.9, 0.2, 2.8, 0.05, 'daubed']],
  pictures: { asiaSign: [370, 118, asiaSign], asiaShop: [260, 280, asiaShop], hairSign: [340, 134, hairSign], hairShop: [280, 300, hairShop], hanging: [110, 174, hanging], gate: [130, 190, gate], mesh: [150, 190, mesh], daubed: [150, 240, daubed] },
  glows: [['K', 2.3, 1.2, 2.8, 1.8, 2, 1], ['K', 6, 1.2, 2.8, 1.8, 2, 1], ['D', 8.6, 1.2, 2.8, 1.8, 2, 1]],
  street: [['orange', 'D', 6.8, 1.6, 1.1], ['orange', 'D', 1.2, 1.6, 1.1]],
};

// ---- the empty concrete house behind its hoarding
const CLAY = 0xcdb698, OCHRE = 0xa98456;
const long = (g, w, h) => { sheets(g, w, h, '#77756f', '#5f5e59'), tag(g, w, h, 61, 0.05, 0.22, 0.14, 0.62, '#2f9e47', '#1c3320'), tag(g, w, h, 63, 0.33, 0.12, 0.22, 0.72, '#26262a', '#c9c9c6'), tag(g, w, h, 65, 0.46, 0.2, 0.26, 0.76, '#26262a', '#c9c9c6'), tag(g, w, h, 67, 0.73, 0.2, 0.2, 0.82, '#1f1f23', '#d4d4d0'), scrawl(g, w, h, 69, 0.12, 0.78, 0.28, '#4a4a86'), scrawl(g, w, h, 71, 0.4, 0.12, 0.5, '#3f6660'); (g.fillStyle = '#3a4046'), g.fillRect(w * 0.665, h * 0.56, w * 0.05, h * 0.2); };
const purple = (g, w, h) => { sheets(g, w, h, '#b9bdb9', '#94988f'), tag(g, w, h, 73, 0.2, 0.62, 0.3, 0.86, '#b07a98', '#4a2a44'), scrawl(g, w, h, 75, 0.05, 0.14, 0.5, '#a5283c'), scrawl(g, w, h, 77, 0.72, 0.3, 0.24, '#38343c'); };
const orange = (g, w, h) => { sheets(g, w, h, '#a9aba5', '#878a84'); (g.fillStyle = '#c24f22'), g.fillRect(w * 0.12, h * 0.1, w * 0.62, h * 0.8), tag(g, w, h, 79, 0.16, 0.52, 0.18, 0.62, '#e08a2c', '#8a2f16'), scrawl(g, w, h, 81, 0.2, 0.76, 0.45, '#e8dcc8'); };
const deli = (g, w, h) => { ground(g, w, h, '#a39a8c'); for (const [x, y, s] of [[0.15, 0.7, 0.5], [0.8, 0.6, 0.62], [0.9, 0.2, 0.26], [0.12, 0.22, 0.24]]) says(g, 'Deli27', w * x, h * y, w * 0.3, 'slab', h * s, '#857b6e'); (g.fillStyle = '#b5ad9f'), g.fillRect(w * 0.33, h * 0.1, w * 0.3, h * 0.8), says(g, 'DEL', w * 0.42, h * 0.5, w * 0.15, 'plain', h * 0.5, '#2b2725', 800), says(g, 'i', w * 0.505, h * 0.5, w * 0.04, 'plain', h * 0.5, '#b3281f', 800), says(g, '27', w * 0.565, h * 0.5, w * 0.1, 'plain', h * 0.5, '#2b2725', 800); };
const up = [8.6, 11.6, 14.6, 17.6];
const concrete = {
  name: 'deligiorgi-kerameikou concrete', at: AT, seed: 16935, levels: 6, gf: 5.6, fh: 3, back: 0, first: 1, sun: true, paint: CLAY, slab: [0.2, 0xb9a384], worn: 0.65,
  ring: [[-14, -17.6, 1], [-7.2, -6.2, 1], [-9, -5.2, 1], [-7.3, -2.4, 1], [-12.2, 0.5, 0], [-20.7, -13.7, 0]],
  frames: { D: { wall: 0 }, P: { wall: 1 }, Q: { wall: 2 }, K: { wall: 3 }, H: { wall: 2, from: [0, 0], to: [3.27, 2.06] }, A: { wall: 0, from: [0, -2.6], to: [13.27, -2.6] }, left: { wall: 0, from: [0, 0], to: [0, -2.6] }, right: { wall: 0, from: [13.27, -2.6], to: [13.27, 0] } },
  storeys: { 0: [[13.27, 'blind']], 1: [[2.06, 'blind', { tint: 0xc8a08e }]], 2: [[3.28, 'blind', { tint: 0xc8a08e }]], 3: [[5.69, 'blind']] },
  plain: [['A', 0, null, -0.8, 5.6, 0, 0xb5ada0], ['left', 0, null, -0.8, 5.6, 0, 0xa0927e], ['right', 0, null, -0.8, 5.6, 0, 0xa0927e], ['P', 0, null, -0.8, 5.6, 0, 0xa98f78, 0.6], ['Q', 0, null, -0.8, 5.6, 0, 0xa98f78, 0.6], ['K', 0, null, -0.8, 5.6, 0, 0x6f6456]],
  panes: [['A', 7.4, 12.6, 3.1, 4.9, 0.05, BIG, 0, 3], ['D', 0.3, 13, 6.5, 8.3, 0.84, BIG, OFFICE, 6, 1], ['K', 0.3, 5.4, 6.5, 8.3, 0.84, BIG, OFFICE, 3, 1], ...up.flatMap((y, k) => [['D', 0.5, 12.8, y + 0.9, y + 2.3, 0.04, BIG, 0, 6, k + 2], ['K', 0.5, 5.2, y + 0.9, y + 2.3, 0.04, BIG, 0, 2, k + 2]])],
  boxes: [
    ...[[0, 0.75], [4.3, 5], [8.6, 9.3], [12.55, 13.27]].map(([a, z]) => ['D', a, z, -0.8, 5.6, -0.6, 0, OCHRE]), ['D', 0, 13.27, 5.2, 5.6, -0.4, 0, OCHRE], ['K', 0, 0.6, -0.8, 5.6, 0, 0.12, OCHRE], ['K', 5.05, 5.69, -0.8, 5.6, 0, 0.12, OCHRE],
    ['D', 0, 13.27, 5.6, 8.6, 0, 0.8, 0xc2aa8a], ['K', 0, 5.69, 5.6, 8.6, 0, 0.8, 0xc2aa8a],
    ...up.flatMap((y) => [['D', 0, 13.27, y + 0.02, y + 0.2, 0, 0.7, 0xb39b7c], ['D', 0, 13.27, y + 0.02, y + 0.85, 0.7, 0.8, 0xc6ae8e], ['K', 0, 5.69, y + 0.02, y + 0.2, 0, 0.7, 0xb39b7c], ['K', 0, 5.69, y + 0.02, y + 0.85, 0.7, 0.8, 0xc6ae8e]]),
    ...[0, 4.35, 8.7, 13.05].map((u) => ['D', u, u + 0.2, 8.6, 20.6, 0, 0.84, 0xcbb494]), ...[0, 5.49].map((u) => ['K', u, u + 0.2, 8.6, 20.6, 0, 0.84, 0xcbb494]), ['D', 0, 13.27, 20.6, 20.85, 0, 0.86, 0xb9a182], ['K', 0, 5.69, 20.6, 20.85, 0, 0.86, 0xb9a182],
  ],
  floors: [['D', [[0, 0], [13.27, 0], [13.27, -2.65], [0, -2.65]], 5.58, false, 0xb0a48f]],
  boards: [['D', 0, 13.27, 0, 3, 0.18, 'long'], ['H', 0, 3.86, 0, 3, 0.18, 'orange'], ['K', 0, 5.69, 0, 2.9, 0.18, 'purple'], ['A', 0.8, 7.2, 3.15, 4.5, 0.5, 'deli'], ['K', 0.7, 4.95, 3, 4.1, 0.05, 'deli'], ['K', 0.8, 4.4, 4.1, 5.4, 0.2, 'blind']],
  pictures: { long: [700, 160, long], orange: [240, 186, orange], purple: [350, 180, purple], deli: [480, 102, deli], blind: plate(90, 32, '#cdbf86', []) },
  street: [['plane', 'K', 7.1, 1.5, 1.2]],
};

// ---- the ruin under its scaffold
const ruinFence = (g, w, h) => { sheets(g, w, h, '#b4b7b4', '#92958f'), (g.fillStyle = '#d8b32c'), g.beginPath(), g.ellipse(w * 0.08, h * 0.4, w * 0.018, h * 0.36, 0, 0, 7), g.fill(), scrawl(g, w, h, 83, 0.12, 0.6, 0.2, '#b8324a'), scrawl(g, w, h, 85, 0.17, 0.3, 0.16, '#4a4650'), tag(g, w, h, 87, 0.38, 0.2, 0.1, 0.84, '#7a5a98', '#d8943a'), tag(g, w, h, 89, 0.7, 0.27, 0.1, 0.72, '#dcc22e', '#b8402a'), scrawl(g, w, h, 91, 0.74, 0.86, 0.18, '#3a3840'); };
const lotWall = (g, w, h) => { ground(g, w, h, '#b09c82'); (g.fillStyle = '#80735f'), g.fillRect(w * 0.55, h * 0.7, w * 0.45, h * 0.3), tag(g, w, h, 93, 0.04, 0.46, 0.2, 0.74, '#a99f94', '#5a545a'), tag(g, w, h, 95, 0.57, 0.4, 0.16, 0.62, '#b9a3ae', '#5b4a66'); };
const ruin = {
  name: 'deligiorgi-kerameikou ruin', at: AT, seed: 16931, levels: 2, gf: 4.2, fh: 3.2, back: 0, first: 1, sun: true, paint: 0x9c8574, slab: [0.15, 0x8f8272], worn: 0.95,
  ring: [[-12.2, 0.5, 1], [-20.6, 5.35, 2], [-24.3, -7.3, 2], [-18.8, -10.6, 0]],
  frames: { R: { wall: 0 }, L: { wall: 0, from: [-5.3, 0], to: [0, 0] } },
  storeys: { 0: [[9.7, 'blind']], 1: [[13.18, 'blind']], 2: [[6.41, 'blind']] },
  plain: [['R', 0, null, -0.8, 4.2, 0, 0x8d8378, 0.9]],
  boxes: [
    ['L', 0, 5.28, -0.8, 2.7, -0.3, 0, 0xa8957c], ['R', 0, 9.7, 7.2, 7.45, 0, 0.3, 0x8a4f3a], ['R', 0, 9.7, -0.8, 2.5, 0.5, 0.56, 0xa6a9a5], ['R', 0, 0.05, -0.8, 2.5, 0, 0.5, 0xa6a9a5],
    ['R', 0, 9.7, 3.95, 4.05, 0, 1.2, 0x6f665a], ...[0.1, 3.2, 6.4, 9.5].map((u) => ['R', u, u + 0.07, 2.5, 5.2, 0.45, 0.52, 0x4a4643]),
  ],
  rails: [['R', -0.1, 9.8, 4.05, 1.2, 1.2, 'net', 0x3f9ecb]],
  cloths: [['R', 0, 9.7, 5.5, 1.2, 0.35, 0x4d9fc0]],
  boards: [['R', 0, 9.7, 0, 2.5, 0.6, 'fence'], ['L', 0.02, 5.2, 0, 2.6, 0.04, 'lot'], ...[1.3, 4.3, 7.2].map((u) => ['R', u, u + 1, 5.6, 6.9, 0.05, 'hole']), ['R', 1.2, 2.6, 0, 3.7, 0.05, 'hole'], ['R', 4.6, 5.7, 1, 3.6, 0.05, 'hole'], ['R', 7, 8.6, 0, 3.5, 0.05, 'hole']],
  pictures: { fence: [560, 144, ruinFence], lot: [360, 180, lotWall], hole: plate(40, 60, '#2a2320', []) },
  street: [['mulberry', 'R', -0.2, 1.9, 0.9], ['mulberry', 'R', 6.4, 1.9, 0.9]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '13_23': { 28464: arcade, 26988: milan, 25667: asia, 16935: concrete, 16931: ruin } };
