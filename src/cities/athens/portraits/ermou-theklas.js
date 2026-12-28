// Ερμού with Αγίας Θέκλας, measured on panoramas of 2022, 2023 and December 2025 (Mapillary 592188119683925, 1219339988606547, 1378437962636162, 215311391401428, 277001361502752, 840538951015242, 593515729282497, 3448224205451510,
// 1392438712416780, 1559902941808311, 1165278512483460, 1182573780670714, 1574922283535076). Of the firm of locks only the short name is kept.
import { BIG, CAFE, CLOTHES, DOOR, MARKET, OFFICE, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [-840, -147], BAND = 6;
const range = (n) => Array.from({ length: n }, (_, k) => k), dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

/** Tags that nobody can read, over whatever is painted already. */
const spray = (g, w, h, inks, seed, n = 5) => {
  const r = dice(seed); g.lineCap = g.lineJoin = 'round';
  for (let k = 0; k < n; k++) {
    g.strokeStyle = inks[k % inks.length], g.lineWidth = 2 + 4 * r(); let x = w * ((k + 0.2 * r()) / n), y = h * (0.35 + 0.45 * r()); g.beginPath(), g.moveTo(x, y);
    for (let q = 0; q < 5; q++) { const X = x + (w / n) * (0.32 * r() - 0.04), Y = y + h * 0.36 * (r() - 0.5); g.bezierCurveTo(x + 8, y - h * 0.16, X - 10, Y + h * 0.16, X, Y), (x = X), (y = Y); } g.stroke();
  }
};
/** Fat letters of no alphabet, as they cover a whole shutter. */
const piece = (g, w, h, fill, line, seed, n = 4) => {
  const r = dice(seed); g.lineJoin = 'round', (g.lineWidth = Math.max(4, h * 0.035));
  for (let k = 0; k < n; k++) { const x = w * ((k + 0.5) / n), y = h * (0.55 + 0.08 * (r() - 0.5)), a = (w / n) * 0.6, b = h * 0.26; g.beginPath(), g.moveTo(x - a, y + b * r()), g.bezierCurveTo(x - a, y - b * 1.4, x - a * 0.1, y - b * 1.3, x + a * 0.2, y - b * r()), g.bezierCurveTo(x + a * 1.2, y - b, x + a, y + b * 0.6, x + a * 0.5, y + b), g.bezierCurveTo(x, y + b * (0.4 + r()), x - a * 0.4, y + b * 1.2, x - a, y + b * 0.7), (g.fillStyle = fill), g.fill(), (g.strokeStyle = line), g.stroke(), g.beginPath(), g.ellipse(x + a * 0.1, y, a * 0.16, b * 0.2, 0.3, 0, 7), g.stroke(); }
};
const slats = (g, w, h, col, dark, step = 8) => { ground(g, w, h, col); g.fillStyle = dark; for (let y = 0; y < h; y += step) g.fillRect(0, y, w, 2.5); };
/** A roller shutter under paint: its colours, the piece on it, the tags over that. */
const shutter = (col, fill, line, inks, seed) => (g, w, h) => { slats(g, w, h, col, 'rgba(0,0,0,.25)'), fill && piece(g, w, h, fill, line, seed), spray(g, w, h, inks, seed + 7, 4), (g.fillStyle = 'rgba(0,0,0,.14)'); for (let y = 0; y < h; y += 8) g.fillRect(0, y, w, 2); };

/* The ruin on the corner, held up by planks since years, and the rest of its long front in Αγίας Θέκλας */
const OCHRE = 0xd6c391, SOOT = 0x9c8f7c, PLANK = 0x2f2822;
const gone = (back) => (g, w, h) => {
  ground(g, w, h, back), (g.fillStyle = '#14120f'), g.fillRect(w * 0.12, h * 0.06, w * 0.76, h * 0.94), (g.fillStyle = '#5b564e'), g.fillRect(w * 0.12, h * 0.06, w * 0.05, h * 0.9), g.fillRect(w * 0.48, h * 0.06, w * 0.04, h * 0.5);
  (g.fillStyle = '#66342c'); for (let k = 0; k < 6; k++) g.beginPath(), g.ellipse(w * (0.19 + k * 0.125), h * 0.83, w * 0.045, h * 0.1, 0, 0, 7), g.fill(), g.fillRect(w * (0.165 + k * 0.125), h * 0.66, w * 0.05, h * 0.34);
  g.fillRect(w * 0.12, h * 0.64, w * 0.76, h * 0.045);
};
/** A door of iron under its grating, painted over from top to bottom. */
const gate = (col, fill, line, seed) => (g, w, h) => {
  ground(g, w, h, '#24211e'), (g.strokeStyle = '#5a5a56'), (g.lineWidth = 2.5); for (let x = 10; x < w; x += 18) g.beginPath(), g.arc(x, h * 0.1, 8, 0, 7), g.stroke(), g.beginPath(), g.moveTo(x, 0), g.lineTo(x, h * 0.2), g.stroke();
  g.save(), g.translate(0, h * 0.21); const t = h * 0.79; ground(g, w, t, col), piece(g, w, t, fill, line, seed, 3), spray(g, w, t, ['#1b1b1d', '#ece8de', '#2f5fae', '#b8302c'], seed + 3, 4), (g.fillStyle = 'rgba(0,0,0,.3)'), g.fillRect(w / 2 - 1, 0, 2, t), g.restore();
};
const planks = { col: PLANK, profile: [[0.05, 7.35], [2.7, 8.75], [2.72, 8.95], [0.05, 7.6]] };
const ruin = {
  name: 'ermou-theklas ruin', at: AT, seed: 11070, levels: 3, gf: 5.1, fh: 3.75, back: 0, first: 9, paint: OCHRE, worn: { S: 0.95, C: 0.8, E: 0.65 },
  ring: [[-15, -20.5, 0], [-12.9, -21.7, 0], [-14.5, -24.2, 0], [-11.3, -26.2, 1], [-3.4, -14.7, 1], [-3.9, -10.7, 1], [-17.5, -12.7, 0]],
  frames: { E: { wall: 3 }, C: { wall: 4 }, S: { wall: 5 } },
  storeys: { 3: [[13.95, 'blind']], 4: [[4.03, 'blind']], 5: [[13.75, 'blind', { tint: SOOT }]] },
  plain: [['S', 0, null, -0.8, 5.1, 0, 0xb3a78f], ['C', 0, null, -0.8, 5.1, 0, OCHRE], ['E', 0, null, -0.8, 5.1, 0, OCHRE]],
  panes: [],
  boxes: [
    ...[['S', 13.75], ['C', 4.03], ['E', 13.95]].flatMap(([f, l]) => [[f, 0, l, 4.75, 5.05, 0, 0.2, 0xc3b38c], [f, 0, l, 5.05, 5.16, 0, 0.28, 0x6f97ab], [f, 0, l, 9.1, 9.35, 0, 0.25, 0xb7a988], [f, 0, l, 9.35, 9.6, 0, 0.42, 0xb7a988], [f, 0, l, 12.4, 12.62, -0.1, 0.22, 0xa99c80], [f, 0, l, 13.35, 13.5, -0.2, 0.1, 0xa99c80], ...range(Math.round(l / 2)).map((k) => [f, k * 2 * (l / 2 / Math.round(l / 2)), k * 2 * (l / 2 / Math.round(l / 2)) + 0.4, 12.62, 13.75, -0.2, 0.1, 0xb3a68a])]),
    ...[[0, 0.55], [3.35, 4], [6.6, 7.4], [9.75, 10.4], [12.75, 13.75]].map(([a, z]) => ['S', a, z, -0.8, 4.75, 0, 0.16, 0xd0bd8b]), ...[[0, 0.3], [1.55, 1.9], [3.65, 4.03]].map(([a, z]) => ['C', a, z, -0.8, 4.75, 0, 0.14, OCHRE]), ...range(7).map((k) => ['E', k * 2.25, k * 2.25 + 0.42, -0.8, 4.75, 0, 0.16, OCHRE]),
    // the heads of the beams under the planks
    ...range(8).map((k) => ['S', 0.4 + k * 1.8, 0.52 + k * 1.8, 7.1, 7.24, 0, 3.1, 0x43382d]), ...range(8).map((k) => ['E', 0.5 + k * 1.8, 0.62 + k * 1.8, 7.1, 7.24, 0, 3.1, 0x43382d]), ['S', 0, 13.75, 8.6, 8.72, 2.35, 2.5, 0x43382d], ['E', 0, 13.95, 8.6, 8.72, 2.35, 2.5, 0x43382d], ['S', 0, 13.75, 7.55, 7.66, 1.1, 1.22, 0x241e19], ['E', 0, 13.95, 7.55, 7.66, 1.1, 1.22, 0x241e19],
    // one balcony on Ερμού, one on the corner
    ['S', 2.6, 5.3, 5.2, 5.45, 0, 1, 0xa89a80], ['S', 2.9, 3.15, 4.6, 5.2, 0, 0.7, 0xa89a80], ['S', 4.75, 5, 4.6, 5.2, 0, 0.7, 0xa89a80], ['C', 0.7, 3.3, 5.2, 5.45, 0, 1, 0xc3b38c], ['C', 0.9, 1.15, 4.7, 5.2, 0, 0.7, 0xc3b38c], ['C', 2.85, 3.1, 4.7, 5.2, 0, 0.7, 0xc3b38c],
    ['S', 0.55, 5.55, 4.15, 4.5, 0, 0.18, 0x77787a],
    // the gaps between the planks, seen from below
    ...['S', 'E'].flatMap((f) => [0.45, 0.85, 1.65, 2.05].map((o) => [f, 0, f === 'S' ? 13.75 : 13.95, 7.27 + o * 0.528, 7.33 + o * 0.528, o, o + 0.07, 0x15110e])),
    // black cloth that hangs over the shops
    ['S', 5.6, 13.7, 4.42, 4.78, 0.2, 0.34, 0x1e2422],
  ],
  sweeps: [{ path: [['S', 0], ['S'], ['C'], ['E', null]], ...planks }],
  street: [['mulberry', 'S', 7.5, 4.6, 0.8], ['planter', 'S', 5, 4.6], ['scooter', 'E', 3, 1.3], ['scooter', 'E', 4.2, 1.3], ['scooter', 'E', 5.4, 1.3], ['scooter', 'E', 7.6, 1.3]],
  rails: [['S', 2.6, 5.3, 5.45, 0.95, 0.96, 'ornate', 0x211e1b], ['C', 0.7, 3.3, 5.45, 0.95, 0.96, 'ornate', 0x211e1b]],
  boards: [
    ...[1.3, 3.95, 6.9, 9.5, 12.1].flatMap((u) => [['S', u - 0.62, u + 0.62, 5.5, 7.05, 0.04, 'gone'], ['S', u - 0.45, u + 0.45, 10.4, 11.7, 0.04, 'hole']]), ['C', 1.35, 2.65, 5.5, 7.05, 0.04, 'goneE'], ['C', 1.55, 2.45, 10.4, 11.7, 0.04, 'hole'],
    ...range(6).flatMap((k) => [['E', 0.85 + k * 2.25, 1.95 + k * 2.25, 5.5, 7.05, 0.04, 'goneE'], ['E', 1 + k * 2.25, 1.8 + k * 2.25, 10.4, 11.7, 0.04, 'hole']]),
    ['S', 0.55, 3.35, 0, 2.9, 0.05, 'blue'], ['S', 0.55, 3.35, 2.95, 4.1, 0.07, 'fittings'], ['S', 4, 6.6, 0, 2.75, 0.05, 'striped'], ['S', 4, 6.6, 2.85, 4.1, 0.14, 'bronze'], ['S', 0.55, 5.55, 4.15, 4.5, 0.2, 'wheels'], ['S', 7.4, 9.75, 0, 4.2, 0.05, 'red'], ['S', 10.4, 12.75, 0, 4.2, 0.05, 'pink'],
    ['C', 0.3, 1.55, 0, 3.5, 0.05, 'parking'], ['C', 1.9, 3.65, 0, 3.5, 0.05, 'posters'], ['C', 0.15, 3.9, 3.55, 4.65, 0.2, 'mirrors'],
    ...['door1', 'door2', 'door3', 'door1', 'door3', 'door2'].map((p, k) => ['E', 0.42 + k * 2.25, 2.25 + k * 2.25, 0, 4.4, 0.05, p]),
  ],
  pictures: {
    gone: [90, 110, gone('#5f574c')], goneE: [90, 110, gone('#978a68')], hole: [60, 86, (g, w, h) => { ground(g, w, h, '#7d5b45'), (g.fillStyle = '#5e4232'); for (let y = 4; y < h; y += 9) g.fillRect(0, y, w, 1.5); (g.fillStyle = '#12100e'), g.fillRect(w * 0.16, h * 0.12, w * 0.68, h * 0.88); }],
    blue: [230, 238, shutter('#4f7fae', '#17181c', '#e6e4dc', ['#1a1a1c', '#a8302a'], 11)], striped: [220, 232, shutter('#a0607a', '#1b1c20', '#dcdad2', ['#17181a', '#d9d7d0'], 29)], red: [190, 340, shutter('#7f8184', '#a82a2e', '#f0ece2', ['#ece8df', '#1a1a1c'], 41)], pink: [190, 340, shutter('#85888b', '#d977b4', '#3a2333', ['#1c1a1d', '#c8a83c'], 53)],
    fittings: [290, 119, (g, w, h) => { ground(g, w, h, '#c9c7bf'), says(g, 'ΕΞΟΠΛΙΣΜΟΙ ΚΑΤΑΣΤΗΜΑΤΩΝ', w / 2, h * 0.2, w * 0.92, 'plain', 21, '#3c3d40'), says(g, 'ΥΛΙΚΑ ΚΑΤΑΣΚΕΥΕΣ', w / 2, h * 0.47, w * 0.8, 'plain', 21, '#3c3d40'), spray(g, w, h, ['#a8382e', '#55565a'], 5, 3); }],
    bronze: [250, 120, (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#8a8a6a'), f.addColorStop(1, '#5e7467'), (g.fillStyle = f), g.fillRect(0, 0, w, h), spray(g, w, h, ['#3c8f8c', '#1b1c1b'], 61, 4); }],
    wheels: plate(480, 28, '#8b8c8e', [['ΠΑΝΤΟΣ ΤΥΠΟΥ ΤΡΟΧΟΙ', 0.54, 'plain', 23, '#ecebe6']]),
    parking: [120, 330, (g, w, h) => { ground(g, w, h, '#a8a69c'), (g.fillStyle = '#eceae3'), g.fillRect(w * 0.1, h * 0.02, w * 0.5, h * 0.8), [...'PARKING'].forEach((c, k) => says(g, c, w * 0.35, h * (0.075 + k * 0.115), w * 0.4, 'plain', 38, '#23449c')), spray(g, w, h, ['#1c1c1e', '#b0342e'], 71, 2); }],
    posters: [170, 330, (g, w, h) => { ground(g, w, h, '#a39f92'), (g.fillStyle = '#e8b52c'), g.fillRect(w * 0.05, h * 0.04, w * 0.55, h * 0.4), (g.fillStyle = '#2f6d66'), g.beginPath(), g.ellipse(w * 0.32, h * 0.29, 34, 11, -0.4, 0, 7), g.fill(), (g.fillStyle = '#b23a31'), g.fillRect(w * 0.66, h * 0.16, w * 0.28, h * 0.3), (g.fillStyle = '#efe4d2'); for (let y = 0.2; y < 0.42; y += 0.045) g.fillRect(w * 0.7, h * y, w * 0.2, 3); spray(g, w, h, ['#1c1c1e', '#c9c5b8', '#3a64a8'], 83, 4); }],
    mirrors: [380, 112, (g, w, h) => { ground(g, w, h, '#36514b'), (g.strokeStyle = '#a9b8a8'), (g.lineWidth = 3), g.strokeRect(5, 5, w - 10, h - 10), says(g, 'ΚΡΥΣΤΑΛΛΑ - ΚΑΘΡΕΠΤΕΣ', w / 2, h * 0.34, w * 0.88, 'plain', 27, '#d7dccd'), says(g, 'ΚΟΡΝΙΖΕΣ', w / 2, h * 0.69, w * 0.7, 'plain', 33, '#d7dccd'); }],
    door1: [120, 290, gate('#5f7f8c', '#e0b63a', '#1c2a3c', 7)], door2: [120, 290, gate('#8c8a80', '#c4473a', '#f0e6d2', 19)], door3: [120, 290, gate('#6f756f', '#4b8fb8', '#1b1d20', 37)],
  },
};
const long = {
  name: 'ermou-theklas long', at: AT, seed: 11071, levels: 2, gf: 5.1, fh: 4.1, back: 0, first: 9, paint: OCHRE, worn: 0.6,
  ring: [[-14.5, -24.2, 0], [-12.9, -21.7, 0], [-15, -20.5, 0], [-33, -29.9, 2], [-31.1, -32, 2], [-19, -39.1, 1], [-11.3, -26.2, 0]],
  frames: { E: { wall: 5 } },
  storeys: { 5: [[15.02, 'blind']] },
  plain: [['E', 0, null, -0.8, 5.1, 0, OCHRE]],
  panes: [],
  boxes: [['E', 0, 15.02, 4.75, 5.05, 0, 0.2, 0xc3b38c], ['E', 0, 15.02, 5.05, 5.16, 0, 0.28, 0x6f97ab], ['E', 0, 15.02, 8.9, 9.2, 0, 0.4, 0xb7a988], ['E', 0, 15.02, 9.2, 9.9, -0.2, 0.05, 0xc3b38c], ...range(7).map((k) => ['E', k * 2.42, k * 2.42 + 0.42, -0.8, 4.75, 0, 0.16, OCHRE]),
    ...[2.6, 9.9].flatMap((u) => [['E', u, u + 2.5, 5.2, 5.42, 0, 0.95, 0xc3b38c], ['E', u + 0.2, u + 0.42, 4.7, 5.2, 0, 0.7, 0xc3b38c], ['E', u + 2.1, u + 2.32, 4.7, 5.2, 0, 0.7, 0xc3b38c]])],
  rails: [2.6, 9.9].map((u) => ['E', u, u + 2.5, 5.42, 0.95, 0.9, 'ornate', 0x211e1b]),
  boards: range(6).flatMap((k) => [['E', 0.42 + k * 2.42, 2.42 + k * 2.42, 0, 4.4, 0.05, ['front1', 'front2', 'front3'][k % 3]], ['E', 0.8 + k * 2.42, 2.05 + k * 2.42, 5.55, 7.9, 0.04, 'leaves']]),
  pictures: {
    front1: [120, 264, gate('#8a6f5a', '#58a08c', '#20201f', 43)], front2: [120, 264, gate('#59616b', '#d88a3a', '#1c1d22', 59)], front3: [120, 264, gate('#92897a', '#8c5aa0', '#efe8da', 73)],
    leaves: [80, 150, (g, w, h) => { ground(g, w, h, '#c9b88a'), (g.fillStyle = '#4e4a40'), g.fillRect(w * 0.1, h * 0.05, w * 0.8, h * 0.95), (g.fillStyle = '#6f6a5a'); for (let y = h * 0.09; y < h * 0.95; y += 6) g.fillRect(w * 0.15, y, w * 0.32, 3), g.fillRect(w * 0.53, y, w * 0.32, 3); }],
  },
};

/* White offices on the other side of the lane */
const WHITE = 0xe8e8e4, PANEL = 0xd9dbd9, NAVY = 0x2f6c8f;
const shelves = (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#5c6b69'), f.addColorStop(1, '#2b3231'), (g.fillStyle = f), g.fillRect(0, 0, w, h); const r = dice(9);
  for (const y of [0.45, 0.68, 0.9]) { (g.fillStyle = '#a9b1ac'), g.fillRect(0, h * y, w, 3); for (let x = 10; x < w - 40; x += 36 + 22 * r()) (g.fillStyle = ['#6f7f86', '#8f8a7a', '#c9c5b8', '#4a5458'][Math.floor(4 * r())]), g.fillRect(x, h * y - 14 - 16 * r(), 24, 30), g.fillRect(x, h * y - 14, 24, 14); }
  (g.fillStyle = '#c3c7c4'); for (const x of [0, 0.5, 0.985]) g.fillRect(w * x, 0, 5, h);
};
const white = {
  name: 'ermou-theklas white', at: AT, seed: 13090, levels: 6, gf: 5.9, fh: 3.1, back: 0, first: 9, paint: WHITE, worn: 0.25,
  ring: [[4.3, -9.9, 1], [-12.8, -35.2, 0], [1.8, -42.3, 2], [2.2, -41.5, 2], [4.5, -42.8, 2], [6.1, -42.7, 2], [5.8, -31.5, 2], [0.9, -31.1, 2], [7.3, -21.1, 0]],
  frames: { W: { wall: 0 } },
  storeys: { 0: [[30.54, 'blind']] },
  plain: [['W', 0, null, -0.8, 5.9, 0, 0xb9b7ae]],
  panes: [
    ...range(5).flatMap((k) => [[0.4, 7.2], [7.7, 14.5], [15, 22.2], [22.7, 30.2]].map(([a, z]) => ['W', a, z, 7 + k * 3.1, 8.6 + k * 3.1, 0.04, BAND, 0, 3, k + 1])),
    ['W', 0.5, 3.6, 0, 2.8, 0.04, BIG, SMALL], ['W', 4.1, 7, 0, 2.8, 0.04, BIG, CLOTHES], ['W', 7.8, 14.2, 0, 2.9, 0.04, BIG, CLOTHES, 2], ['W', 15.1, 22, 4.3, 5.7, 0.04, BAND, 0, 3, 1], ['W', 22.8, 28.6, 4.3, 5.75, 0.05, BAND, 0, 3, 1], ['W', 22.8, 28.6, 0, 3.6, 0.05, BIG, CAFE, 2],
  ],
  boxes: [
    ...range(5).flatMap((k) => [['W', 0, 30.54, 5.9 + k * 3.1, 6.95 + k * 3.1, 0, 0.09, PANEL], ['W', 0, 30.54, 6.36 + k * 3.1, 6.42 + k * 3.1, 0.09, 0.11, 0xaeb2b1]]), ...[0, 7.25, 14.55, 22.25, 30.2].map((u) => ['W', u, u + 0.34, 5.9, 21.4, 0, 0.16, WHITE]), ['W', 0, 30.54, 21.2, 21.6, -0.2, 0.3, WHITE],
    ...[0, 7.2, 14.4, 22.2].map((u) => ['W', u, u + 0.5, -0.8, 5.9, 0, 0.14, 0xcfcdc4]), ['W', 28.75, 30.54, -0.8, 5.9, 0, 0.2, NAVY], ['W', 22.7, 28.7, 3.95, 4.3, 0, 0.12, 0x1d1e21], ['W', 20.1, 21, 6.2, 6.85, 0.1, 0.5, 0xd3d2cb],
  ],
  cloths: [['W', 22.6, 28.8, 3.95, 1.7, 0.75, 0x1b1c20], ['W', 7.6, 14.4, 4.1, 2.2, 0.7, 0xcdbd96], ['W', 0.4, 7.1, 3.9, 1.8, 0.6, 0xd9a53a]],
  rails: [['W', 15.05, 22.1, 3.65, 1, 0.12, 'bars', 0xd9dad6], ['W', 1, 29.5, 21.6, 1, -0.2, 'bars', 0xcfd0cc]],
  boards: [
    ['W', 15, 20.1, 0, 2.95, 0.06, 'shelves', 0.25], ['W', 20.4, 21.9, 0, 2.95, 0.06, 'way'], ['W', 15, 22, 2.98, 3.62, 0.16, 'firm', 0.2], ['W', 22.6, 30.2, 5.95, 7, 0.14, 'letters', 0.1], ['W', 28.95, 30.4, 0.2, 2.6, 0.22, 'orange'],
  ],
  pictures: {
    shelves: [380, 220, shelves], way: [110, 220, (g, w, h) => { ground(g, w, h, '#b9beba'), (g.fillStyle = '#39423f'), g.fillRect(9, h * 0.2, w - 18, h * 0.34), g.fillRect(9, h * 0.58, w - 18, h * 0.38), g.fillRect(9, 8, w - 18, h * 0.14); }],
    firm: [520, 48, (g, w, h) => { ground(g, w, h, '#efeee9'), says(g, 'ΠΟΛΛΑΛΗΣ Α.Ε.', w / 2, h * 0.32, w * 0.5, 'slab', 25, '#26448c'), says(g, 'ΕΙΣΑΓΩΓΕΣ - ΑΝΤΙΠΡΟΣΩΠΕΙΕΣ', w / 2, h * 0.77, w * 0.6, 'plain', 15, '#26448c'), (g.fillStyle = '#b8443c'); for (const x of [0.03, 0.82]) for (const y of [0.2, 0.45, 0.7]) g.fillRect(w * x, h * y, w * 0.14, 3); }],
    letters: [620, 86, (g, w, h) => { ground(g, w, h, '#dcdedc'), (g.fillStyle = '#c6c9c7'); for (let x = 0; x < w; x += 9) g.fillRect(x, 0, 2, h); says(g, 'ΠΟΛΛΑΛΗΣ Α.Ε.', w / 2, h * 0.24, w * 0.8, 'slab', 36, '#4f8f7c'), says(g, 'ΑΝΤΙΠΡΟΣΩΠΕΙΕΣ', w / 2, h * 0.56, w * 0.6, 'plain', 21, '#c4503c'), says(g, 'ΣΥΣΤΗΜΑΤΑ ΑΣΦΑΛΕΙΑΣ - ΚΛΕΙΔΑΡΙΕΣ', w / 2, h * 0.84, w * 0.86, 'plain', 19, '#4a5a5c'); }],
    orange: [110, 180, (g, w, h) => { ground(g, w, h, '#2f6c8f'), spray(g, w, h, ['#e8702a', '#e9e6dc', '#e8702a'], 47, 3); }],
  },
  street: [['bollard', 'W', 1.2, 3], ['bollard', 'W', 3.2, 3], ['bollard', 'W', 5.2, 3]],
  glows: [['W', 11, 1.4, 3, 2.2, 1.9, 1.3], ['W', 25.7, 1.4, 3, 2.6, 1.8, 1.2]],
};

/* Its neighbour on Ερμού, with the restaurant in the passage under it */
const BONE = 0xd9d3c2, IN = -3, TURN = 1.21;
const arcade = {
  name: 'ermou-theklas arcade', at: AT, seed: 12090, levels: 7, gf: 5.2, fh: 3.1, back: 0, first: 9, paint: BONE, worn: 0.25,
  ring: [[4.3, -9.9, 0], [8.2, -24.6, 2], [15, -24.1, 2], [16.6, -28.4, 2], [26.6, -26.2, 0], [26, -18.8, 2], [30.2, -18.5, 2], [30.1, -13.3, 2], [27.4, -13.5, 0], [25.9, -2.6, 1], [7.6, -5.5, 1]],
  frames: { S: { wall: 9 }, C: { wall: 10 }, inS: { wall: 9, from: [TURN, IN], to: [18.53, IN] }, inC: { wall: 10, from: [0, IN], to: [5.5 - TURN, IN] }, endS: { wall: 9, from: [18.53, IN], to: [18.53, 0] }, endC: { wall: 10, from: [0, 0], to: [0, IN] }, sideE: { wall: 10, from: [2.25, 1.5], to: [2.25, 0.3] }, sideW: { wall: 10, from: [2, 0.3], to: [2, 1.5] } },
  storeys: { 9: [[18.53, 'blind']], 10: [[5.5, 'blind']] },
  plain: [['inS', 0, null, -0.8, 5.2, 0, 0xcbc5b6], ['inC', 0, null, -0.8, 5.2, 0, 0xcbc5b6], ['endS', 0, null, -0.8, 5.2, 0, 0xcbc5b6], ['endC', 0, null, -0.8, 5.2, 0, NAVY]],
  panes: [...range(6).flatMap((k) => [['S', 0.6, 18, 6.15 + k * 3.1, 7.75 + k * 3.1, 0.04, BAND, 0, 6, k + 1], ['C', 0.4, 5.1, 6.15 + k * 3.1, 7.75 + k * 3.1, 0.04, BAND, 0, 2, k + 1]]), ['inS', 0.3, 5.2, 0, 2.8, 0.04, BIG, CAFE, 2], ['inS', 6.2, 9, 0, 2.8, 0.04, SHOP, CLOTHES], ['inS', 13.2, 16.6, 0, 2.8, 0.04, BIG, SMALL]],
  boxes: [
    ...[['S', 18.53], ['C', 5.5]].flatMap(([f, l]) => [[f, 0, l, 4.95, 5.55, 0, 0.35, WHITE], ...range(6).map((k) => [f, 0, l, 5.6 + k * 3.1, 6.05 + k * 3.1, 0, 0.06, 0x8a7f73]), [f, 0, l, 23.6, 24.2, -0.2, 0.3, WHITE]]),
    ...range(5).map((k) => ['S', k * 4.53, k * 4.53 + 0.4, 5.55, 23.7, 0, 0.28, 0xe6dfcc]), ...[[0, 0.6], [4.4, 5], [8.9, 9.5], [13.4, 14], [17.9, 18.5]].map(([a, z]) => ['S', a, z, -0.8, 4.95, -0.6, 0, 0xddd5bd]), ['C', 0, 0.5, -0.8, 4.95, -0.5, 0, NAVY],
    ['S', 1.1, 5.4, 8.75, 9.8, 0.3, 0.42, 0x1b1c20], ['S', 0.02, 0.58, 1.1, 4.1, 0, 0.12, 0xeceae4], ['C', 2, 2.25, 8.8, 12.6, 0.3, 1.5, 0x1b1c20], ['C', 2.08, 2.17, 11.9, 12, 0, 0.3, 0x1b1c20], ['C', 2.08, 2.17, 9.4, 9.5, 0, 0.3, 0x1b1c20],
  ],
  floors: [['S', [[0, 0], [18.53, 0], [18.53, IN], [TURN, IN]], 4.97, false, 0xc9c4b6], ['C', [[0, 0], [5.5, 0], [5.5 - TURN, IN], [0, IN]], 4.97, false, 0xc9c4b6]],
  cloths: [['C', 0.6, 5.3, 4.5, 0.9, 0.95, 0xc9a24a], ['S', 0.7, 4.3, 4.4, 0.8, 1, 0xb8342e]],
  rounds: [['S', 1.3, 0.5, 0.16, 3.05, 3.42, 0xd98a3a], ['S', 2.4, 0.5, 0.16, 3.1, 3.47, 0xc23a5a], ['S', 3.6, 0.5, 0.16, 3.05, 3.42, 0xc2342e], ['C', 3.4, 0.5, 0.16, 3.1, 3.47, 0xe0b04a]],
  boards: [
    ['S', 0.8, 4.2, 3.5, 4.2, 0, 'hoian', 0.4, 'cloth'], ['C', 0.8, 5.1, 3.65, 4.3, 0, 'hoianC', 0.4, 'cloth'], ['S', 0.04, 0.56, 1.15, 4.05, 0.14, 'wash', 0.2], ['S', 4.5, 7.1, 5.7, 7.9, 0.4, 'attic', 0.2], ['S', 1.15, 5.35, 8.8, 9.75, 0.44, 'dark'],
    ['sideE', 0.05, 1.15, 8.85, 12.55, 0.03, 'hair', 0.15], ['sideW', 0.05, 1.15, 8.85, 12.55, 0.03, 'hair', 0.15], ['inC', 0.1, 2.1, 0, 3, 0.05, 'shutBlue'], ['inC', 2.2, 2.9, 0.3, 3.6, 0.06, 'tents', 0.15], ['inC', 0.1, 2.1, 3.1, 4.2, 0.06, 'doors', 0.2], ['inS', 9.6, 12.8, 0, 3.4, 0.05, 'mural'],
  ],
  pictures: {
    hoian: plate(400, 74, '#c22a34', [['HOI AN', 0.52, 'plain', 46, '#f6efe4']]), hoianC: plate(430, 60, '#c9a24a', [['ASIAN CUISINE', 0.54, 'plain', 32, '#7c2a22']]),
    wash: [60, 290, (g, w, h) => { ground(g, w, h, '#eceae4'), [...'ΠΛΥΣΙΜΟ'].forEach((c, k) => says(g, c, w / 2, h * (0.09 + k * 0.137), w, 'plain', 36, '#26448c')); }],
    attic: [280, 236, (g, w, h) => { ground(g, w, h, '#d6cabc'), (g.strokeStyle = '#8f857b'), (g.lineWidth = 3); for (let k = 0; k < 6; k++) g.beginPath(), g.ellipse(w / 2 + 17 * Math.cos(k * 1.047), h * 0.24 + 17 * Math.sin(k * 1.047), 14, 8, k * 1.047, 0, 7), g.stroke(); says(g, 'ATTIC', w / 2, h * 0.6, w * 0.8, 'thin', 66, '#6d645c', 400), g.fillStyle = '#8f857b', g.fillRect(w * 0.24, h * 0.76, w * 0.52, 4); }],
    hair: [96, 324, (g, w, h) => { ground(g, w, h, '#1b1c20'), (g.strokeStyle = '#dedbd2'), (g.lineWidth = 3), g.beginPath(), g.moveTo(24, 20), g.lineTo(74, 46), g.moveTo(24, 46), g.lineTo(74, 20), g.stroke(); for (const y of [17, 49]) g.beginPath(), g.arc(19, y, 6, 0, 7), g.stroke(); [...'V.GRANCY'].forEach((c, k) => says(g, c, w / 2, 82 + k * 31, w * 0.6, 'plain', 29, '#dedbd2')); }],
    dark: [240, 55, (g, w, h) => { ground(g, w, h, '#1b1c20'), (g.fillStyle = '#cfcdc6'); for (let k = 0; k < 7; k++) g.fillRect(w * (0.16 + k * 0.1), h * 0.32, 4, h * 0.36), k % 2 && g.fillRect(w * (0.16 + k * 0.1), h * 0.32, 14, 4); }],
    shutBlue: [150, 225, shutter('#5f8296', null, null, ['#dfe6e6', '#e8702a', '#1c2a34'], 21)], tents: [54, 250, (g, w, h) => { ground(g, w, h, '#23408c'), [...'ΤΕΝΤΕΣ'].forEach((c, k) => says(g, c, w / 2, h * (0.1 + k * 0.16), w, 'plain', 36, '#f0c832')); }],
    doors: plate(170, 94, '#e6c23a', [['ΠΟΡΤΕΣ', 0.28, 'plain', 32, '#b8302a'], ['ΤΕΝΤΕΣ', 0.7, 'plain', 32, '#26448c']]),
    mural: [280, 298, (g, w, h) => { ground(g, w, h, '#3f8fae'), (g.fillStyle = '#7ec3cf'), g.beginPath(), g.ellipse(w * 0.5, h * 0.95, w * 0.5, h * 0.25, 0, 0, 7), g.fill(), piece(g, w, h, '#d4572e', '#f3e3b8', 33, 3), (g.fillStyle = '#e8b83a'), g.beginPath(), g.moveTo(w * 0.32, h * 0.2), g.lineTo(w * 0.36, h * 0.06), g.lineTo(w * 0.44, h * 0.15), g.lineTo(w * 0.5, h * 0.03), g.lineTo(w * 0.57, h * 0.15), g.lineTo(w * 0.65, h * 0.06), g.lineTo(w * 0.68, h * 0.2), g.fill(); }],
  },
  street: [['planter', 'C', 1.7, 0.9], ['mulberry', 'S', 17.5, 3.6, 0.8]],
  glows: [['inS', 2.5, 1.4, 3.4, 2.5, 1.6, 1.1], ['C', 3, 0.6, 2.6, 2.5, 1.6, 1.1]],
};

/* The toy shop behind its long slats */
const BEAM = 0xcfc4ae, SLAT = 0xb5ab99, DUSK = 0x35302b, PILLAR = 0x6d7472, NL = 38.06, BAY = 4.12;
/** The man with the moustache on his yellow disc, under his red ribbon. */
const face = (g, x, y, r) => {
  const disc = (dx, dy, a, b, col, turn = 0) => ((g.fillStyle = col), g.beginPath(), g.ellipse(x + dx * r, y + dy * r, a * r, b * r, turn, 0, 7), g.fill());
  disc(0, 0.16, 0.92, 0.88, '#f3cf1d'), disc(-0.6, 0.56, 0.22, 0.17, '#eab592', 0.5), disc(0.56, 0.6, 0.22, 0.17, '#eab592', -0.5), disc(0, 0.75, 0.45, 0.25, '#4a86b8'), disc(0, 0.12, 0.5, 0.54, '#efbd99'), disc(-0.52, 0.12, 0.12, 0.16, '#efbd99'), disc(0.52, 0.12, 0.12, 0.16, '#efbd99');
  for (const s of [-1, 1]) disc(s * 0.18, -0.08, 0.12, 0.17, '#ffffff'), disc(s * 0.15, -0.05, 0.05, 0.08, '#1d2a3c'), disc(s * 0.22, 0.32, 0.27, 0.12, '#c0392b', s * 0.25), disc(s * 0.2, -0.3, 0.13, 0.035, '#8c4a2c', s * 0.2);
  disc(0, 0.17, 0.13, 0.1, '#e09a78'), disc(0, 0.5, 0.16, 0.06, '#8c2a22');
};
const logo = (g, w, h) => {
  slats(g, w, h, '#35302b', '#b5ab99', h / 9), face(g, w / 2, h * 0.52, w * 0.45);
  (g.fillStyle = '#d32a2a'), g.beginPath(), g.moveTo(0, h * 0.34), g.lineTo(w * 0.1, h * 0.14), g.quadraticCurveTo(w * 0.5, h * -0.08, w * 0.9, h * 0.14), g.lineTo(w, h * 0.34), g.lineTo(w * 0.84, h * 0.33), g.quadraticCurveTo(w * 0.5, h * 0.12, w * 0.16, h * 0.33), g.fill();
  [...'ΜΟΥΣΤΑΚΑΣ'].forEach((c, k) => { const t = (k - 4) / 4; g.save(), g.translate(w * (0.5 + t * 0.32), h * (0.125 + t * t * 0.09)), g.rotate(t * 0.42), says(g, c, 0, 0, 60, 'comic', w * 0.115, '#ffffff'), g.restore(); });
};
const sky = (g, w, h, seed) => { const f = g.createLinearGradient(0, 0, 0, h), r = dice(seed); f.addColorStop(0, '#1f6fc0'), f.addColorStop(1, '#4fb0dc'), (g.fillStyle = f), g.fillRect(0, 0, w, h); for (let k = 0; k < 9; k++) (g.fillStyle = ['#e8402e', '#f3cf1d', '#58b34a', '#ef8a2a', '#c04a9c'][k % 5]), g.beginPath(), g.arc(w * r(), h * r() * 0.8, 6 + 9 * r(), 0, 7), g.fill(); (g.fillStyle = '#4fa84a'), g.beginPath(), g.ellipse(w * 0.5, h * 1.06, w * 0.7, h * 0.24, 0, 0, 7), g.fill(); };
/** The panels hang deep under the beam, where it is dark by day too. */
const deep = (draw) => (g, w, h) => { draw(g, w, h), (g.fillStyle = 'rgba(8,12,22,.38)'), g.fillRect(0, 0, w, h); };
const hall = {
  name: 'ermou-theklas toys', at: AT, seed: 7093, levels: 2, gf: 7.4, fh: 9.4, back: 0, first: 9, paint: BEAM,
  ring: [[36.3, 27.7, 0], [19.5, 27.9, 2], [15.9, 27.7, 0], [-7.7, 19.2, 0], [-5.4, 4.4, 1], [32.1, 10.9, 1], [32.2, 15.3, 1], [36.3, 15.9, 1]],
  frames: { N: { wall: 4 }, E: { wall: 5 }, step: { wall: 6 }, far: { wall: 7 } },
  storeys: { 4: [[NL, 'blind', { tint: DUSK }]], 5: [[4.4, 'blind', { tint: DUSK }]], 6: [[4.14, 'blind']], 7: [[11.8, 'blind']] },
  plain: [['N', 0, null, -0.8, 7.4, 0, 0x34383a], ['E', 0, null, -0.8, 7.4, 0, 0x34383a], ['step', 0, null, -0.8, 7.4, 0, 0x8c8f8b], ['far', 0, null, -0.8, 7.4, 0, 0x8c8f8b]],
  panes: [['N', 0.8, 37.2, 8, 15.3, 0.04, BAND, 0, 10, 1], ['N', 17.5, 20.5, 0, 3.2, 0.05, DOOR], ...[0, 7].map((k) => ['N', 1.05 + k * BAY, 4.02 + k * BAY, 0, 3.4, 0.05, BIG, SMALL])],
  boxes: [
    ...range(19).flatMap((k) => [['N', -0.35, NL + 0.1, 7.6 + k * 0.43, 7.73 + k * 0.43, 0.3, 0.85, SLAT], ['E', 0, 4.75, 7.6 + k * 0.43, 7.73 + k * 0.43, 0.3, 0.85, SLAT]]), ...range(10).map((k) => ['N', 0.3 + k * 4.14, 0.42 + k * 4.14, 7.4, 15.7, 0.1, 0.3, 0x4a443d]),
    ['N', -0.4, NL + 0.15, 15.75, 17, 0, 0.9, BEAM], ['E', 0, 4.8, 15.75, 17, 0, 0.9, BEAM], ['N', -0.4, NL, 6.3, 7.45, 0, 0.8, BEAM], ['E', 0, 4.8, 6.3, 7.45, 0, 0.8, BEAM],
    ...range(10).map((k) => ['N', 0.05 + k * BAY, 0.95 + k * BAY, -0.8, 6.3, 0, 0.62, PILLAR]),
  ],
  boards: [
    ['N', 15.9, 20.6, 8.1, 13.2, 0.9, 'logo', 0.35], ...[3.7, 21.6].flatMap((u) => [['N', u, u + 2.7, 6.55, 7.2, 0.83, 'toysGr', 0.25], ['N', u + 3.4, u + 7.4, 6.45, 7.2, 0.83, 'name', 0.35], ['N', u + 8.2, u + 11.2, 6.55, 7.2, 0.83, 'toys', 0.25]]),
    ...[1, 3, 6, 8].map((k) => ['N', 0.98 + k * BAY, 4.1 + k * BAY, 0, 4.4, 0.06, 'big', 0.1]), ...[2, 5].map((k) => ['N', 0.98 + k * BAY, 4.1 + k * BAY, 0, 4.4, 0.06, 'best', 0.1]), ...[0, 4, 7].map((k) => ['N', 1.02 + k * BAY, 4.05 + k * BAY, 3.45, 4.6, 0.07, 'over', 0.12]),
  ],
  pictures: {
    logo: [340, 372, logo], name: [400, 72, (g, w, h) => { ground(g, w, h, '#cfc4ae'), says(g, 'ΜΟΥΣΤΑΚΑΣ', w / 2 + 2, h * 0.54, w * 0.96, 'comic', 62, '#7c2018'), says(g, 'ΜΟΥΣΤΑΚΑΣ', w / 2, h * 0.51, w * 0.96, 'comic', 62, '#d32a22'); }],
    toysGr: plate(240, 58, '#cfc4ae', [['παιχνίδια', 0.52, 'comic', 40, '#d32a22']]), toys: plate(260, 56, '#cfc4ae', [['toys - bebe', 0.52, 'comic', 40, '#d32a22']]),
    big: [290, 376, deep((g, w, h) => { sky(g, w, h, 5), face(g, w * 0.5, h * 0.46, w * 0.52), (g.fillStyle = '#f3cf1d'), g.fillRect(w * 0.08, h * 0.8, w * 0.42, h * 0.12), (g.fillStyle = '#2f8f4a'), g.fillRect(w * 0.12, h * 0.74, w * 0.3, h * 0.07), (g.fillStyle = '#20242a'); for (const x of [0.16, 0.4]) g.beginPath(), g.arc(w * x, h * 0.93, 12, 0, 7), g.fill(); })],
    best: [290, 376, deep((g, w, h) => { sky(g, w, h, 12), (g.fillStyle = '#c22a2a'), g.fillRect(0, h * 0.16, w, h * 0.17), says(g, 'ΜΟΥΣΤΑΚΑΣ', w / 2, h * 0.25, w * 0.92, 'comic', 44, '#ffffff'), says(g, 'Τα καλύτερα παιχνίδια!', w / 2, h * 0.41, w * 0.9, 'comic', 23, '#ffffff'), (g.fillStyle = '#ef8a2a'), g.beginPath(), g.arc(w * 0.3, h * 0.72, 34, 0, 7), g.fill(), (g.fillStyle = '#f3cf1d'), g.fillRect(w * 0.56, h * 0.62, 62, 62), (g.fillStyle = '#c04a9c'), g.beginPath(), g.moveTo(w * 0.56, h * 0.62), g.lineTo(w * 0.56 + 31, h * 0.53), g.lineTo(w * 0.56 + 62, h * 0.62), g.fill(); })],
    over: [260, 100, deep((g, w, h) => { sky(g, w, h, 31), face(g, w * 0.5, h * 0.46, h * 0.46); })],
  },
  glows: [['N', 20.5, 1.5, 4, 2.4, 2.1, 1.5], ['N', 8, 1.5, 3.4, 1.8, 2, 2], ['N', 31, 1.5, 3.4, 1.8, 2, 2]],
};

/* The rosy restaurant */
const ROSE = 0xc2a599, PALE = 0xd6bfb3, IRONY = 0xcfc3b8;
const sash = (g, w, h) => {
  ground(g, w, h, '#c2a599'), (g.fillStyle = '#d9c5ba'), g.fillRect(w * 0.06, 0, w * 0.88, h), (g.fillStyle = '#eee9e2'), g.fillRect(w * 0.16, h * 0.08, w * 0.68, h * 0.88);
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#8fa3b0'), f.addColorStop(1, '#3a4248'), (g.fillStyle = f), g.fillRect(w * 0.21, h * 0.12, w * 0.26, h * 0.8), g.fillRect(w * 0.53, h * 0.12, w * 0.26, h * 0.8);
};
const rosy = {
  name: 'ermou-theklas rosy', at: AT, seed: 7068, levels: 3, gf: 4.6, fh: 3.7, back: 0, first: 9, paint: ROSE,
  ring: [[-5.4, 4.4, 0], [-7.7, 19.2, 2], [-13.3, 18.3, 2], [-13, 16.4, 2], [-19.8, 15.3, 2], [-19.6, 14.6, 2], [-23.7, 13.9, 0], [-21.5, 1.6, 1]],
  frames: { N: { wall: 7 } },
  storeys: { 7: [[16.34, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.6, 0, 0x3a302c]],
  panes: [['N', 0.9, 4.2, 0, 3, 0.04, BIG, CAFE], ['N', 4.6, 7.9, 0, 3, 0.04, BIG, CAFE], ['N', 8.6, 10.2, 0, 2.9, 0.04, DOOR], ['N', 10.6, 15.4, 0, 3, 0.04, BIG, CAFE, 2]],
  boxes: [
    ['N', 0, 16.34, 4, 4.7, 0, 0.75, ROSE], ['N', 0, 16.34, 4.7, 4.95, 0, 0.35, PALE], ['N', 0, 16.34, 8.05, 8.3, 0, 0.22, PALE], ['N', 0, 16.34, 11.65, 11.9, 0, 0.35, PALE], ['N', 0, 16.34, 11.9, 12.6, -0.3, 0.05, ROSE], ['N', 0, 16.34, 12.6, 12.75, -0.32, 0.12, PALE], ['N', 0.4, 15.9, 12.6, 14.2, -3, -2, 0xb5604a],
    ...[[0, 0.7], [7.95, 8.5], [15.6, 16.34]].map(([a, z]) => ['N', a, z, -0.8, 4, 0, 0.7, PALE]), ...[0.05, 5, 11.05, 15.8].flatMap((u) => [['N', u, u + 0.5, 4.95, 11.65, 0, 0.14, PALE], ['N', u, u + 0.5, 12.75, 13.2, -0.3, 0.1, PALE]]),
    ...[8.3, 4.62].flatMap((y) => [['N', 5.5, 11, y, y + 0.3, 0, 1.3, ROSE], ['N', 6, 6.25, y - 0.45, y, 0, 0.9, PALE], ['N', 10.3, 10.55, y - 0.45, y, 0, 0.9, PALE]]),
  ],
  rails: [4.92, 8.6].map((y) => ['N', 5.5, 11, y, 0.95, 1.25, 'ornate', IRONY]),
  street: [1.5, 4.6, 7.7, 10.8, 13.9].map((u) => ['planter', 'N', u, 2.5]),
  hedges: [['N', 0.9, 7.4, 1.35, 1.2], ['N', 9.8, 15.4, 1.35, 1.2]],
  boards: [
    ...[5.45, 9].flatMap((y) => [...[1.75, 3.75, 12.7, 14.7].map((u) => ['N', u - 0.7, u + 0.7, y, y + 2.05, 0.04, 'sash']), ...[6.8, 9.7].map((u) => ['N', u - 0.7, u + 0.7, y - 0.4, y + 2.05, 0.04, 'sash'])]),
    ['N', 7.5, 8.95, 9.65, 11.1, 0.5, 'disc', 0.2], ...[2.6, 6, 12.4].map((u) => ['N', u, u + 0.75, 3.15, 3.9, 0.78, 'round', 0.3]),
  ],
  pictures: {
    sash: [100, 146, sash], disc: [160, 160, (g, w, h) => { ground(g, w, h, '#c2a599'), (g.fillStyle = '#eceae6'), g.beginPath(), g.arc(80, 80, 78, 0, 7), g.fill(), (g.fillStyle = '#6d6a6c'), g.beginPath(), g.arc(80, 42, 24, -0.4, Math.PI + 0.4), g.fill(), g.fillRect(77, 62, 6, 30), g.fillRect(62, 90, 36, 5), (g.fillStyle = '#7d9bb0'); for (let k = 0; k < 7; k++) g.fillRect(40 + k * 12, 108 + 3 * (k % 2), 8, 13); }],
    round: [80, 80, (g, w, h) => { ground(g, w, h, '#4a211c'), (g.fillStyle = '#7a2a22'), g.beginPath(), g.arc(40, 40, 44, 0, 7), g.fill(), (g.strokeStyle = '#ecd9c8'), (g.lineWidth = 4), g.beginPath(), g.moveTo(16, 44), g.bezierCurveTo(28, 18, 34, 62, 44, 36), g.bezierCurveTo(50, 28, 54, 54, 64, 36), g.stroke(); }],
  },
  glows: [['N', 4.5, 1.2, 3.6, 2.6, 1.9, 1.1], ['N', 12.6, 1.2, 3.6, 2.6, 1.9, 1.1]],
};

/* The inn next to the ruin */
const SAND = 0xe0d0b4;
const inn = {
  name: 'ermou-theklas inn', at: AT, seed: 11069, levels: 4, gf: 4.4, fh: 3.4, back: 0, first: 9, paint: SAND,
  ring: [[-33, -29.9, 0], [-15, -20.5, 0], [-17.5, -12.7, 1], [-27.6, -14.2, 1], [-33.8, -28.9, 2]],
  frames: { S: { wall: 2 }, W: { wall: 3 } },
  storeys: { 2: [[10.21, 'blind']], 3: [[15.95, 'blind']] },
  plain: ['S', 'W'].map((f) => [f, 0, null, -0.8, 4.4, 0, SAND]),
  panes: [['S', 5.4, 8.9, 0, 2.9, 0.05, BIG, MARKET], ['W', 9.5, 12.6, 0, 2.9, 0.05, BIG, CAFE]],
  boxes: [
    ...[['S', 10.21], ['W', 15.95]].flatMap(([f, l]) => [[f, 0, l, -0.8, 1.1, 0, 0.05, 0x8592a0], [f, 0, l, 4.2, 4.42, 0, 0.16, 0xf0e8d8], [f, 0, l, 3.9, 4.2, 0, 0.06, 0xd19a86], [f, 0, l, 11, 11.2, 0, 0.2, 0xf0e8d8], [f, 0, l, 14.4, 14.7, 0, 0.35, 0xa8674e]]),
    ...[[5.15, 5.4], [8.9, 9.15]].map(([a, z]) => ['S', a, z, -0.6, 3.3, 0, 0.12, 0xf2eee6]), ['S', 5.15, 9.15, 2.95, 3.3, 0, 0.14, 0xf2eee6], ['S', 2, 3.6, -0.6, 3.3, 0, 0.1, 0xf2eee6],
    ...[4.45, 7.85].map((y) => ['S', 0, 3.4, y, y + 0.22, 0, 1, 0xd9ccb4]), ...[4.45, 7.85].map((y) => ['W', 12.8, 15.95, y, y + 0.22, 0, 1, 0xd9ccb4]),
  ],
  rails: [4.67, 8.07].flatMap((y) => [['S', -0.6, 3.4, y, 0.95, 0.95, 'ornate', 0x4c5a68], ['W', 12.8, 16.5, y, 0.95, 0.95, 'ornate', 0x4c5a68]]),
  boards: [
    ...range(3).flatMap((k) => [...[1.7, 5.9, 8.6].map((u) => ['S', u - 0.65, u + 0.65, 5.1 + k * 3.4 - (u < 2 && k < 2 ? 0.4 : 0), 7.2 + k * 3.4, 0.04, 'blueWin']), ...[2.2, 6, 9.9, 14.2].map((u) => ['W', u - 0.65, u + 0.65, 5.1 + k * 3.4, 7.2 + k * 3.4, 0.04, 'blueWin'])]),
    ['S', 2.2, 3.4, 0, 2.95, 0.12, 'drink', 0.3], ['S', 6.4, 7.9, 3, 4.3, 0.2, 'forks', 0.3], ['S', 3.75, 4.65, 7.5, 11.2, 0.3, 'lotus', 0.35],
  ],
  pictures: {
    blueWin: [90, 146, (g, w, h) => { ground(g, w, h, '#f2eadb'), (g.fillStyle = '#54728f'), g.fillRect(w * 0.16, h * 0.07, w * 0.68, h * 0.93); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#93a5b0'), f.addColorStop(1, '#39434b'), (g.fillStyle = f), g.fillRect(w * 0.23, h * 0.12, w * 0.24, h * 0.84), g.fillRect(w * 0.53, h * 0.12, w * 0.24, h * 0.84); }],
    drink: [110, 270, (g, w, h) => { ground(g, w, h, '#e9dcc4'), (g.fillStyle = '#7d3f22'); for (const x of [0.2, 0.42, 0.64]) g.fillRect(w * x, h * 0.55, 19, 70), g.fillRect(w * x + 6, h * 0.46, 7, 30); (g.fillStyle = '#c99a4e'); for (const x of [0.2, 0.42, 0.64]) g.fillRect(w * x, h * 0.65, 19, 18); says(g, 'Cava', w / 2, h * 0.2, w * 0.8, 'brush', 34, '#3a2a20'); }],
    forks: [160, 138, (g, w, h) => { ground(g, w, h, '#e0d0b4'), (g.fillStyle = '#1d1c1b'), g.beginPath(), g.arc(w / 2, h / 2, h * 0.49, 0, 7), g.fill(), (g.fillStyle = '#d9a93c'); for (const x of [-24, 0, 24]) { g.fillRect(w / 2 + x - 2, h * 0.3, 4, h * 0.42); for (const d of [-6, 0, 6]) g.fillRect(w / 2 + x + d - 1.5, h * 0.2, 3, h * 0.16); g.fillRect(w / 2 + x - 7, h * 0.34, 14, 4); } }],
    lotus: [76, 312, (g, w, h) => { ground(g, w, h, '#2f7fae'), [...'LOTUS INN'].forEach((c, k) => says(g, c, w / 2, h * (0.07 + k * 0.108), w, 'plain', 32, '#ffffff')); }],
  },
  street: [['mulberry', 'S', 1, 4.6, 0.8]],
  glows: [['S', 7.1, 1.2, 3, 2.3, 2, 1.5]],
};

/* The grey house of glass past the rosy one; of its signs only the trade can be read */
const GREY = 0x8b8b8c, STEEL = 0xa3a4a5;
const oven = {
  name: 'ermou-theklas oven', at: AT, seed: 7078, levels: 3, gf: 5.1, fh: 3.4, back: 0, first: 9, paint: GREY,
  ring: [[-35.7, -0.8, 1], [-21.5, 1.6, 0], [-24.3, 17.4, 2], [-32.3, 16, 2], [-33, 20, 2], [-39.2, 19, 0]],
  frames: { N: { wall: 0 } },
  storeys: { 0: [[14.4, 'blind']] },
  plain: [['N', 0, null, -0.8, 5.1, 0, 0x26272a]],
  panes: [['N', 0.7, 13.7, 0, 3.1, 0.04, BIG, CAFE, 4], ['N', 0.4, 14, 5.75, 8.05, 0.04, BIG, OFFICE, 8, 1], ['N', 0.4, 14, 9.2, 11.45, 0.04, BIG, OFFICE, 6, 2]],
  boxes: [['N', 0, 14.4, 4.35, 5.7, 0, 0.45, GREY], ['N', 0, 14.4, 8.1, 9.15, 0, 0.3, GREY], ['N', 0, 14.4, 11.5, 11.9, -0.2, 0.35, STEEL], ['N', 0.3, 14.1, 6.55, 6.65, 0.05, 0.12, 0xd5d6d6], ...range(5).map((k) => ['N', k * 3.5, k * 3.5 + 0.38, 5.7, 8.1, 0, 0.38, STEEL]), ['N', 0, 0.5, -0.8, 4.35, 0, 0.4, GREY], ['N', 13.7, 14.4, -0.8, 4.35, 0, 0.4, 0xc4c0b8]],
  boards: [['N', 0.7, 13.7, 4.55, 5.55, 0.48, 'sign', 0.2]],
  hedges: [['N', 0.8, 6, 1.9, 1.2], ['N', 7.6, 13.4, 1.9, 1.2]],
  pictures: { sign: [700, 54, (g, w, h) => { ground(g, w, h, '#8b8b8c'), says(g, 'Handmade Peynirli & Lahmacun', w * 0.18, h * 0.5, w * 0.34, 'brush', 27, '#f1f0ec'), (g.lineWidth = 6), (g.lineCap = 'round'), (g.strokeStyle = '#7a5c40'), g.beginPath(), g.moveTo(w * 0.4, 44); for (let k = 0; k < 6; k++) g.quadraticCurveTo(w * (0.41 + k * 0.025), k ? 14 : 0, w * (0.425 + k * 0.025), 42); g.stroke(), (g.lineWidth = 3), (g.strokeStyle = '#f1f0ec'), g.beginPath(), g.moveTo(w * 0.62, 34); for (let k = 0; k < 16; k++) g.quadraticCurveTo(w * (0.63 + k * 0.02), 12 + 5 * (k % 3), w * (0.64 + k * 0.02), 34); g.stroke(); }] },
  glows: [['N', 7, 1.3, 3.4, 4, 1.8, 1]],
};

/** All pictures of a corner share one canvas with those round it: drawn at four fifths of the size that they are measured in, they stay sharp enough from the street. */
const less = (p) => ({ ...p, pictures: Object.fromEntries(Object.entries(p.pictures).map(([name, [w, h, draw]]) => [name, [Math.round(w * 0.79), Math.round(h * 0.79), (g) => (g.scale(0.79, 0.79), draw(g, w, h))]])) });

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '14_26': { 11070: less(ruin), 11071: less(long), 13090: less(white), 12090: less(arcade), 7093: less(hall), 7068: less(rosy), 11069: less(inn), 7078: less(oven) } };
