// Βλαχοπούλου with Ασκληπιού and Λάμπρου Κατσώνη. Measured on Mapillary 955821821802954, 110381258314585, 357082163135579, 499785781817109, 172451321800711, 141876265046357, 8116598298365761 (April 2022)
// and on 378164314148842, 481758666813989, 495775265256744, 3136550086627021 (November 2021) for what cars hid later.
// The camera positions of some photos are a few metres off, so the fronts are scaled to the length the map gives them.
import { BIG, CLOTHES, DOOR, OFFICE, SHOP, SMALL, ground, says } from './draw.js';

const AT = [1158, -1427];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const scrawl = (g, x, y, w, h, col, seed, thick = 3) => {
  const r = dice(seed * 7919 + 13), n = 6, a = w / n; r(), (g.strokeStyle = col), (g.lineWidth = thick), (g.lineJoin = g.lineCap = 'round'), g.beginPath();
  for (let k = 0; k < n; k++) { const l = x + a * k, t = y + h * 0.25 * r(); g.moveTo(l, y + h * (0.7 + 0.3 * r())), g.bezierCurveTo(l + a * r(), t, l + a * (0.6 + r()), t, l + a * 0.8, y + h * (0.5 + 0.3 * r())), g.bezierCurveTo(l + a * 0.5, y + h * 1.1, l + a * 0.1, y + h * 0.6, l + a * 1.1, y + h * (0.4 + 0.5 * r())); }
  g.stroke();
};
const bars = (g, x, y, w, h, back, col, step = 11) => { (g.fillStyle = back), g.fillRect(x, y, w, h), (g.fillStyle = col); for (let k = 0; k <= w; k += step) g.fillRect(x + k, y, 4, h); for (const f of [0, 0.5, 0.97]) g.fillRect(x, y + h * f, w, 4); };
const dirt = (g, w, h, seed, n = 60) => { const r = dice(seed); for (let k = 0; k < n; k++) (g.fillStyle = `rgba(60,50,40,${0.03 + 0.06 * r()})`), g.fillRect(w * r(), h * r(), 6 + 50 * r(), 5 + 40 * r()); };

const WHITE = 0xe4dfd4, IRON = 0x33302e, SHUT = 0x7d4334;
// Pictures, because the window of the wall shader fills only the middle of its pane and brings no white frame; a few are lit at night.
const win = (f, u, a, y, b, k = 0) => [f, u - 0.14, a + 0.14, y - 0.14, b + 0.14, 0.05, (k + Math.round(u)) % 3 ? 'vlach shutter' : 'vlach curtain', (k + Math.round(u)) % 3 ? 0 : 0.2];
const curtain = (g, w, h) => { ground(g, w, h, '#e9e5da'), (g.fillStyle = '#30363a'), g.fillRect(w * 0.1, h * 0.08, w * 0.8, h * 0.84), (g.fillStyle = '#b9b5a8'), g.fillRect(w * 0.14, h * 0.12, w * 0.2, h * 0.76), g.fillRect(w * 0.68, h * 0.12, w * 0.18, h * 0.76), (g.fillStyle = '#efece3'), g.fillRect(w * 0.47, h * 0.08, w * 0.06, h * 0.84); };
const shutter = (g, w, h) => { ground(g, w, h, '#e9e5da'), (g.fillStyle = '#7b5040'), g.fillRect(w * 0.1, h * 0.08, w * 0.8, h * 0.84), (g.fillStyle = '#5d3a2e'); for (let y = h * 0.1; y < h * 0.7; y += 6) g.fillRect(w * 0.1, y, w * 0.8, 2); (g.fillStyle = '#2a2e31'), g.fillRect(w * 0.1, h * 0.72, w * 0.8, h * 0.2); };
const cooler = (f, u, y, o = 0) => [[f, u, u + 0.85, y, y + 0.6, o, o + 0.35, 0xd9d6cc], [f, u + 0.1, u + 0.55, y + 0.07, y + 0.53, o + 0.35, o + 0.37, 0x55534f]];

// ---- the plumbers' house
const BROWN = 0xab9382;
const foot = (g, w, h) => {
  ground(g, w, h, '#c9c3b8'), dirt(g, w, h, 5, 80); const m = w / 13;
  for (const [u, a, door] of [[0.3, 1.4], [2.2, 1.5, 1], [5.5, 1.5], [7.7, 1.5]]) bars(g, u * m, door ? h * 0.1 : h * 0.16, a * m, door ? h * 0.9 : h * 0.6, '#24221f', door ? '#7d8583' : '#8f8b82', 9);
  scrawl(g, w * 0.13, h * 0.2, w * 0.16, h * 0.3, '#c2553a', 7), scrawl(g, w * 0.3, h * 0.5, w * 0.1, h * 0.3, '#4c9aa8', 12), scrawl(g, w * 0.72, h * 0.3, w * 0.24, h * 0.4, '#55507a', 31), scrawl(g, w * 0.02, h * 0.1, w * 0.07, h * 0.3, '#2a2a2c', 9);
};
const plumber = (g, w, h) => {
  ground(g, w, h, '#efece6'), says(g, 'ΥΔΡΑΥΛΙΚΕΣ ΕΓΚΑΤΑΣΤΑΣΕΙΣ', w / 2, h * 0.24, w * 0.94, 'plain', h * 0.27, '#a3262b', 800);
  says(g, 'ΕΠΙΣΚΕΥΕΣ-ΑΝΑΚΑΙΝΙΣΕΙΣ-ΑΠΟΦΡΑΞΕΙΣ', w / 2, h * 0.53, w * 0.94, 'plain', h * 0.2, '#a3262b', 800);
  (g.fillStyle = '#4b4a63'); for (let k = 0; k < 15; k++) if (k !== 7) g.fillRect(w * (0.2 + 0.041 * k), h * 0.74, w * 0.022, h * 0.1);
};
const stairs = (g, w, h) => {
  ground(g, w, h, '#8f8377'), (g.fillStyle = '#e4dfd4'), g.fillRect(0, 0, w, 12), g.fillRect(0, 0, 12, h), g.fillRect(w - 12, 0, 12, h);
  (g.fillStyle = '#5e554d'), g.fillRect(12, 12, w - 24, h * 0.2); (g.fillStyle = '#e8e5dc'), g.fillRect(w * 0.18, h * 0.27, w * 0.66, h * 0.42);
  (g.fillStyle = '#3a4146'); for (const x of [0.21, 0.7]) g.fillRect(w * x, h * 0.31, w * 0.11, h * 0.34); g.beginPath(), g.ellipse(w * 0.51, h * 0.45, w * 0.06, h * 0.09, 0, 0, 7), g.fill();
  for (let k = 0; k < 8; k++) (g.fillStyle = k % 2 ? '#8b857b' : '#c9c4b8'), g.fillRect(12, h * (0.69 + 0.039 * k), w - 24, h * 0.04);
};
const vents = (g, w, h) => { ground(g, w, h, '#ddd6c8'); (g.fillStyle = '#4a443d'); for (let y = 6; y < h - 6; y += 13) for (let x = 5; x < w - 6; x += 15) g.fillRect(x, y, 10, 8); };
const UP = [0, 1, 2].map((k) => 6 + 3.1 * k);
const sWins = [win('S', 3.6, 4.9, 3.5, 5, 0), win('S', 11.3, 12.8, 2.75, 5.1), win('S', 14.6, 16.1, 2.75, 5.1), ...UP.flatMap((y, k) => [win('S', 7.4, 8.9, y + 1, y + 2.6, k + 1), win('S', 11.3, 12.8, y + 1, y + 2.6, k + 1)]), win('E', 2.6, 3.9, 3.4, 4.9), win('S', 1.4, 2.4, 2.95, 5), win('E', 8, 9.4, 3, 5), win('E', 12, 13.4, 3, 5), ...UP.map((y, k) => win('E', 2.6, 3.9, y + 1, y + 2.5, k + 1))];
const plumbers = {
  name: 'vlachopoulou-asklipiou plumbers', at: AT, seed: 31771, levels: 5, gf: 6, fh: 3.1, back: 1, first: 1, paint: BROWN, slab: [0.2, 0xd8d2c5], worn: 0.3,
  flats: { rail: 'ornate', iron: IRON, cloth: 0x1f7a55, stripes: false },
  ring: [[-29.7, -22.1, 0], [-10.4, -24.2, 1], [-4.8, -3.3, 1], [-27.2, -8.2, 0]],
  frames: { E: { wall: 1 }, S: { wall: 2 } },
  storeys: { 1: [[6.6, 'blind'], [14, 'flats'], [21.65, 'flats']], 2: [[6.1, 'flats'], [14, 'blind'], [21.3, 'flats'], [22.98, 'blind']] },
  plain: [['S', 0, null, -0.8, 6, 0, 0xa08a7a, 0.3], ['E', 0, null, -0.8, 6, 0, 0xa48e7d, 0.3]],
  panes: [['S', 1.2, 2.6, 0, 1.95, 0.1, SHOP, SMALL]],
  boxes: [['S', 0, 6.2, -0.8, 2.3, 0, 0.06, 0xcfcac0], ['S', 3.2, 5.5, 0, 1.9, 0.06, 0.09, 0x4b5355], ['S', 0.8, 3.3, 2.68, 2.9, 0, 0.9, WHITE],
    ['S', 18.78, 20.63, 3.37, 5.13, 0, 0.06, WHITE], ['S', 18.9, 20.5, 3.5, 5, 0.06, 0.09, SHUT], ...cooler('S', 17.6, 3.5), ['E', 0, 21.6, -0.8, 2.3, 0, 0.05, 0xb5aa9d],
    ...UP.map((y) => ['S', 6.1, 14, y - 0.06, y + 0.06, 0, 0.03, 0xc5b3a4])],
  rails: [['S', 0.85, 3.25, 2.9, 0.86, 0.9, 'ornate', IRON], ['S', 11.2, 12.9, 2.6, 0.3, 0.9, 'ornate', IRON], ['S', 14.5, 16.2, 2.6, 0.3, 0.9, 'ornate', IRON]],
  boards: [...sWins, ['S', 9.95, 22.95, -0.05, 2.3, 0.05, 'vlach foot'], ['S', 6.5, 9.9, -0.05, 5.3, 0.06, 'vlach stairs'], ['S', 19.1, 22.7, 2.35, 3.3, 0.12, 'vlach plumber'], ...[2.9, ...UP.map((y) => y + 0.6)].map((y) => ['E', 5, 5.7, y, y + 2, 0.06, 'vlach vents'])],
  pictures: { 'vlach shutter': [110, 130, shutter], 'vlach curtain': [110, 130, curtain], 'vlach foot': [690, 125, foot], 'vlach stairs': [250, 390, stairs], 'vlach plumber': [440, 116, plumber], 'vlach vents': [50, 140, vents] },
  street: [['scooter', 'S', 17, 1.2]],
};

// ---- the brown house with the trees
const scribbled = (g, w, h) => { ground(g, w, h, '#62564c'), dirt(g, w, h, 21, 50); scrawl(g, w * 0.04, h * 0.1, w * 0.3, h * 0.35, '#e9e4de', 3, 7), scrawl(g, w * 0.04, h * 0.1, w * 0.3, h * 0.35, '#8a2f3a', 3, 3), scrawl(g, w * 0.45, h * 0.15, w * 0.5, h * 0.4, '#b9b2a8', 14, 6); };
const lobby = (g, w, h) => {
  ground(g, w, h, '#a39789'), (g.fillStyle = '#1d1e1f'), g.fillRect(w * 0.08, h * 0.12, w * 0.84, h * 0.88), (g.fillStyle = '#6d6a64');
  for (const x of [0.08, 0.34, 0.62, 0.89]) g.fillRect(w * x, h * 0.12, w * 0.03, h * 0.88); g.fillRect(w * 0.08, h * 0.32, w * 0.84, h * 0.02), (g.fillStyle = '#6b4a36'), g.fillRect(0, h * 0.05, w, h * 0.06);
};
const F = [4.4, 7.5];
const bWins = [win('S', 10.6, 11.8, 1.3, 3.5), win('S', 13.9, 15.1, 1.3, 3.5), win('W', 20.6, 22.1, 1.9, 3.5), win('W', 9, 10.3, 1.9, 3.5), win('W', 3, 4.3, 1.9, 3.5), win('W', 14.5, 15.8, 1.9, 3.5), ...F.map((y, k) => win('W', 20.6, 22.1, y + 1, y + 2.5, k + 1))];
const brown = {
  name: 'vlachopoulou-asklipiou brown', at: AT, seed: 31765, levels: 6, gf: 4.4, fh: 3.1, back: 3, first: 1, paint: 0xa8937f, slab: [0.2, 0xd5cec0], worn: 0.25,
  flats: { rail: 'bars', iron: 0xc9c4b9, cloth: 0xd9d4c6, stripes: false },
  ring: [[-5, -27.2, 2], [10.8, -31.6, 0], [14, -13.3, 1], [0.3, -4, 1]],
  frames: { N: { wall: 0 }, S: { wall: 2 }, W: { wall: 3 } },
  storeys: { 2: [[0.6, 'blind'], [6.2, 'flats'], [10.2, 'blind'], [16.56, 'flats']], 3: [[0.5, 'blind'], [8, 'flats'], [12, 'blind'], [19.4, 'flats'], [23.82, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.4, 0, 0xa39384, 0.25], ['W', 0, null, -0.8, 4.4, 0, 0xa8937f, 0.4], ['N', 0, null, -0.8, 4.4, 0, 0x8f8478, 0.5]],
  boxes: [...cooler('S', 12.4, 2.8), ...cooler('S', 12.4, 2.1), ...cooler('W', 18.9, 2),
    ['S', 10.5, 12, 0.05, 0.7, 0, 0.04, 0x25231f], ['S', 13.7, 15.3, 0.05, 0.7, 0, 0.04, 0x25231f], ['S', 0, 0.3, 4.4, 10.6, 0, 0.08, 0xcabfae]],
  rails: [['S', 10.5, 11.9, 1.2, 0.3, 0.9, 'bars', IRON], ['S', 13.8, 15.2, 1.2, 0.3, 0.9, 'bars', IRON]],
  boards: [...bWins, ['S', 0.1, 6.8, 0, 2.4, 0.04, 'vlach scribble'], ['S', 7.1, 10, 0, 3.2, 0.06, 'vlach lobby'], ['S', 4.1, 5.1, 2.7, 3.8, 0.05, 'vlach grid'], ...F.map((y) => ['S', 7.4, 9.2, y + 0.7, y + 2.5, 0.05, 'vlach grid'])],
  pictures: { 'vlach shutter': [110, 130, shutter], 'vlach curtain': [110, 130, curtain], 'vlach scribble': [470, 168, scribbled], 'vlach lobby': [230, 254, lobby], 'vlach grid': [110, 110, vents] },
  street: [['orange', 'S', 2.7, 1.7, 1.3], ['orange', 'S', 6.6, 1.8, 1.6], ['orange', 'S', 16, 1.8, 1.2]],
};

// ---- the block with the blue balconies
const tags = (g, x, y, w, h, seed) => { for (let k = 0; k < 4; k++) scrawl(g, x + (w * k) / 4, y, w * 0.2, h, ['#2b2340', '#4a3a8a', '#25303f', '#7fae3a'][k], seed + 13 * k, k === 3 ? 3 : 5); };
const garage = (g, w, h) => { ground(g, w, h, '#d6cdbd'), dirt(g, w, h, 8, 90); const y = h * 0.47; bars(g, w * 0.03, y, w * 0.44, h * 0.5, '#5b554b', '#c3b9a3'), bars(g, w * 0.53, y, w * 0.44, h * 0.5, '#5b554b', '#c3b9a3'), tags(g, w * 0.05, h * 0.12, w * 0.88, h * 0.22, 5); };
const posters = (g, w, h) => {
  ground(g, w, h, '#d6cdbd'), dirt(g, w, h, 18, 70), scrawl(g, w * 0.3, h * 0.08, w * 0.22, h * 0.15, '#3c3a3a', 6, 4), scrawl(g, w * 0.66, h * 0.05, w * 0.28, h * 0.18, '#2c2a2c', 15, 5);
  (g.fillStyle = '#5b6a72'), g.fillRect(w * 0.06, h * 0.33, w * 0.58, h * 0.64); const r = dice(44);
  for (let k = 0; k < 46; k++) { const x = w * (0.06 + 0.53 * r()), y = h * (0.34 + 0.48 * r()), a = 18 + 22 * r(); (g.fillStyle = ['#d8d4ca', '#b8c4c6', '#d3b53a', '#94604a', '#dedad0', '#7f909c'][k % 6]), g.fillRect(x, y, a, a * 1.3), (g.fillStyle = 'rgba(40,40,45,.5)'); for (let i = 1; i < 4; i++) g.fillRect(x + 3, y + a * 0.3 * i, a - 7, 2); }
  bars(g, w * 0.69, h * 0.33, w * 0.28, h * 0.64, '#6b655a', '#c3b9a3');
};
const steps = (g, w, h) => {
  ground(g, w, h, '#4d4a47'); (g.strokeStyle = 'rgba(150,145,138,.3)'), (g.lineWidth = 1), g.beginPath(); for (let y = 0; y < h; y += 14) g.moveTo(0, y), g.lineTo(w, y); g.stroke();
  (g.fillStyle = '#7b6a5c'), g.fillRect(0, 0, w, h * 0.13), (g.fillStyle = '#1f1c18'), g.fillRect(w * 0.28, h * 0.2, w * 0.4, h * 0.33), (g.fillStyle = '#b98a3a');
  for (const x of [0.28, 0.47, 0.66]) g.fillRect(w * x, h * 0.2, 6, h * 0.33); g.fillRect(w * 0.28, h * 0.2, w * 0.4, 6), g.fillRect(w * 0.28, h * 0.28, w * 0.4, 4);
  for (let k = 0; k < 13; k++) (g.fillStyle = k % 2 ? '#6d675f' : '#a8a195'), g.fillRect(w * 0.3, h * (0.53 + 0.036 * k), w * 0.62, h * 0.037); (g.fillStyle = '#8d857a'), g.fillRect(0, h * 0.6, w * 0.3, h * 0.4); scrawl(g, w * 0.02, h * 0.66, w * 0.24, h * 0.12, '#2a2a2c', 77, 4);
};
const RUST = 0x86604f, PALE = 0xd6cdbd;
const blue = {
  name: 'vlachopoulou-asklipiou blue', at: AT, seed: 20035, levels: 6, gf: 6, fh: 3.1, back: 1, first: 1, paint: 0x9a7866, slab: [0.24, 0xb9c0c4], worn: 0.3,
  flats: { rail: 'wall', iron: 0x9db3c6, cloth: false },
  ring: [[23.3, 19.4, 0], [6.8, 25.6, 1], [1.6, 7.1, 1], [5.2, 5.5, 1], [24.6, 10.3, 2]],
  frames: { W: { wall: 1 }, C: { wall: 2 }, N: { wall: 3 }, E: { wall: 4 } },
  storeys: { 1: [[9.5, 'flats'], [19.17, 'flats']], 2: [[3.99, 'flats']], 3: [[10, 'flats'], [19.93, 'flats']] },
  plain: [['N', 0, null, -0.8, 6, 0, RUST, 0.4], ['C', 0, null, -0.8, 6, 0, RUST, 0.4], ['W', 0, null, -0.8, 6, 0, RUST, 0.4], ['E', 0, null, -0.8, 6, 0, 0xb9ab98, 0.5]],
  boxes: [['N', 0.3, 8.7, -0.8, 3.7, 0, 0.3, PALE], ['N', 12.2, 19.93, -0.8, 4.1, 0, 0.3, PALE], ['C', -0.1, 4.1, -0.8, 4.1, 0, 0.29, PALE], ['W', 0, 19.1, -0.8, 4.1, 0, 0.3, PALE], ['N', 6.4, 7.6, 3.7, 5.6, 0, 0.04, 0x6d4c3e], ...cooler('N', 1.4, 4.6), ...cooler('N', 4.6, 4.8)],
  boards: [win('N', 13.9, 15.1, 4.4, 5.8), win('N', 16.9, 18, 4.4, 5.8), win('C', 1.3, 2.7, 4.4, 5.8), win('W', 3, 4.4, 4.4, 5.8), win('W', 8, 9.4, 4.4, 5.8), ['N', 0.32, 8.68, -0.05, 3.68, 0.32, 'vlach garage'], ['N', 8.75, 12.15, -0.05, 5.6, 0.05, 'vlach steps'], ['N', 12.22, 19.9, -0.05, 4.08, 0.32, 'vlach posters'], ['W', 0.3, 7.98, -0.05, 4.08, 0.32, 'vlach posters'], ['W', 9, 17.36, -0.05, 3.68, 0.32, 'vlach garage']],
  pictures: { 'vlach shutter': [110, 130, shutter], 'vlach curtain': [110, 130, curtain], 'vlach garage': [480, 213, garage], 'vlach posters': [500, 268, posters], 'vlach steps': [250, 415, steps] },
  street: [['scooter', 'N', 8.3, 1.2], ['thicket', 'E', 8.4, 1.4, 1], ['thicket', 'E', 8.4, 3.2, 1], ['fan', 'E', 6.8, 2.2, 0.5]],
};

// ---- the white house with the boutiques
const mama = (g, w, h) => {
  ground(g, w, h, '#1c1b1c'), (g.fillStyle = '#4c443c'), g.fillRect(w * 0.31, h * 0.05, w * 0.65, h * 0.88); const r = dice(9);
  for (let k = 0; k < 11; k++) (g.fillStyle = ['#7c5b6b', '#c5b9a6', '#3f5a68', '#8c3f35'][k % 4]), g.fillRect(w * (0.36 + 0.05 * k), h * 0.42, w * 0.035, h * (0.25 + 0.16 * r()));
  (g.fillStyle = '#c49a45'), g.fillRect(w * 0.33, h * 0.24, w * 0.14, h * 0.13), says(g, 'Mamacoo', w * 0.64, h * 0.16, w * 0.5, 'brush', h * 0.17, '#e9e6e0');
  (g.fillStyle = 'rgba(235,232,225,.8)'); for (let k = 0; k < 8; k++) g.fillRect(w * 0.07, h * (0.2 + 0.085 * k), w * (0.1 + 0.08 * r()), 4);
};
const upright = (g, w, h) => { ground(g, w, h, '#17171a'); [...'velluto'].forEach((c, k) => says(g, c, w / 2, h * (0.11 + 0.125 * k), w, 'plain', w * 0.62, '#e8e6e2')); };
const grille = (g, w, h) => { bars(g, 0, 0, w, h, '#3b3230', '#d9d6ce', 13); (g.fillStyle = '#a02a2c'), g.fillRect(0, h * 0.88, w, h * 0.12), g.fillRect(w * 0.27, 0, 9, h), g.fillRect(0, 0, 7, h), g.fillRect(w * 0.5, h * 0.25, w * 0.3, h * 0.16); };
const copies = (g, w, h) => { ground(g, w, h, '#e9e8e6'), says(g, 'ΦΩΤΟΤΥΠΙΚΟ ΚΕΝΤΡΟ', w / 2, h * 0.33, w * 0.95, 'plain', h * 0.42, '#b3242c', 800), says(g, 'ΦΩΤΟΑΝΤΙΓΡΑΦΑ · ΞΗΡΟΓΡΑΦΙΚΑ', w / 2, h * 0.74, w * 0.93, 'plain', h * 0.28, '#2b3566', 800); };
const papers = (g, w, h) => { ground(g, w, h, '#e6e4e0'), says(g, 'ΦΩΤΟΤΥΠΙΕΣ', w * 0.6, h * 0.28, w * 0.72, 'plain', h * 0.32, '#b3242c', 800), says(g, 'ΒΙΒΛΙΟΔΕΣΙΕΣ', w * 0.6, h * 0.62, w * 0.6, 'plain', h * 0.2, '#2b3566'), (g.fillStyle = '#c25a4a'), g.fillRect(w * 0.04, h * 0.3, w * 0.13, h * 0.4); };
const stone = (g, w, h) => { ground(g, w, h, '#83766a'); const r = dice(61); for (let k = 0; k < 260; k++) (g.fillStyle = ['#6f6459', '#9a8b7c', '#7a5e50', '#8f8a80', '#5f574c'][k % 5]), g.fillRect(w * r(), h * r(), 9 + 20 * r(), 6 + 9 * r()); bars(g, w * 0.14, h * 0.3, w * 0.4, h * 0.7, '#4d544c', '#93a091', 10), scrawl(g, w * 0.16, h * 0.5, w * 0.36, h * 0.15, '#5a3f86', 23, 6); };
const earth = (g, w, h) => { ground(g, w, h, '#7a634f'); const r = dice(3); for (let k = 0; k < 420; k++) (g.fillStyle = ['#6a5442', '#8b735c', '#96806a', '#5c4a3a'][k % 4]), g.fillRect(w * r(), h * (0.25 + 0.75 * r()), 4 + 12 * r(), 3 + 7 * r()); (g.fillStyle = '#a98d6e'), g.fillRect(0, 0, w, h * 0.25); for (let k = 0; k < 90; k++) (g.fillStyle = k % 2 ? '#5d6b2f' : '#48592a'), g.fillRect(w * (0.5 + 0.09 * r()), h * (0.3 + 0.7 * r()), 8, 8); };
const CREAM = 0xdcd6c8, L = [2.9, 6, 9.1];
const boutiques = {
  name: 'vlachopoulou-asklipiou boutiques', at: AT, seed: 20085, levels: 5, gf: 2.9, fh: 3.1, back: 1, first: 1, paint: CREAM, slab: [0.24, 0xcfcabf], worn: 0.2,
  flats: { rail: 'bars', iron: 0xd9d5ca, cloth: 0xcfc8b8, stripes: false },
  // the map draws the old garden wall into the house: the house ends 3.5 m earlier
  ring: [[-14.9, 22.7, 1], [-19, 15.6, 1], [-7.2, 7.8, 1], [-3.4, 9.6, 1], [-2.2, 11.8, 1], [-1, 18.2, 0]],
  frames: { G: { wall: 0 }, A: { wall: 1 }, C: { wall: 2 }, D: { wall: 3 }, B: { wall: 4 }, R: { wall: 1, from: [17.67, 0], to: [17.8, -7.7] } },
  storeys: { 0: [[8.2, 'blind']], 1: [[3.8, 'blind'], [14.14, 'flats']], 2: [[4.2, 'flats']], 3: [[2.5, 'blind']], 4: [[6.51, 'flats']] },
  plain: [['A', 0, null, -0.8, 2.9, 0, 0xc9c4b8], ['C', 0, null, -0.8, 2.9, 0, 0xc9c4b8], ['D', 0, null, -0.8, 2.9, 0, 0xc9c4b8], ['B', 0, null, -0.8, 2.9, 0, 0xc9c4b8], ['G', 0, null, -0.8, 2.9, 0, 0xb5ab9b, 0.4]],
  panes: [['A', 4.1, 6.9, 0, 2.4, 0.06, BIG, SMALL, 2], ['A', 7.6, 9.3, 0.15, 2.4, 0.06, BIG, CLOTHES], ['A', 9.4, 10.3, 0, 2.4, 0.06, DOOR], ['C', 0.2, 2.3, 0.1, 2.15, 0.06, BIG, OFFICE], ['C', 2.6, 4.05, 0, 2.15, 0.06, SHOP, OFFICE], ['D', 0.3, 2.2, 0.1, 2.2, 0.06, BIG, OFFICE], ['B', 0.4, 2.8, 0.1, 2.4, 0.06, BIG, SMALL], ['B', 3.6, 5.8, 0.1, 2.4, 0.06, BIG, SMALL]],
  boxes: [['A', 7.05, 7.5, 0, 2.45, 0, 0.1, 0x17171a], ['A', 10.45, 10.9, 0, 2.45, 0, 0.1, 0x17171a], ['A', 0, 14.1, 2.5, 2.72, 0, 0.35, 0xbfb9ad],
    ...cooler('A', 5.7, 4.75), ...cooler('A', 6.7, 4.75), ...cooler('A', 6.2, 4.05),
    ['A', 14.14, 17.67, -0.8, 4.6, -0.4, 0, 0x83766a], ['R', 0, 7.7, -0.8, 7, -0.4, 0, 0x7a634f], ['A', 0, 14.1, 11.95, 12.2, 0, 0.9, 0x9fc0cc]],
  boards: [['A', 0.35, 3.6, 0, 2.4, 0.06, 'vlach mamacoo', 0.3], ['A', 7.07, 7.48, 0.1, 2.4, 0.12, 'vlach velluto', 0.1], ['A', 10.47, 10.88, 0.1, 2.4, 0.12, 'vlach velluto', 0.1], ['A', 11, 13.8, 0, 2.4, 0.06, 'vlach grille'],
    ...L.map((y) => ['A', 0.5, 3.1, y + 1.45, y + 2.3, 0.04, 'vlach blocks']), ['C', 0.05, 2.45, 2.2, 2.8, 0.15, 'vlach copies', 0.1], ['C', 2.55, 4.2, 2.2, 2.7, 0.15, 'vlach papers', 0.1],
    ['A', 14.16, 17.65, 0, 4.58, 0.03, 'vlach stone'], ['R', 0.02, 7.68, 0, 6.98, 0.03, 'vlach earth']],
  pictures: { 'vlach mamacoo': [360, 266, mama], 'vlach velluto': [45, 252, upright], 'vlach grille': [250, 214, grille], 'vlach blocks': [180, 60, vents], 'vlach copies': [312, 78, copies], 'vlach papers': [200, 61, papers], 'vlach stone': [250, 328, stone], 'vlach earth': [200, 182, earth] },
  glows: [['A', 2, 1.2, 2.6, 2.4, 1.6, 1]],
};

// ---- the neoclassical house with the round corner
const arch = (g, w, h) => {
  ground(g, w, h, '#eaddb6'); const pane = (x, col) => { (g.fillStyle = col), g.beginPath(), g.moveTo(x, h), g.lineTo(x, w / 2), g.arc(w / 2, w / 2, w / 2 - x, Math.PI, 0), g.lineTo(w - x, h), g.fill(); };
  pane(2, '#efe9db'), pane(12, '#7f98a6'), pane(17, '#4a5b66'); (g.fillStyle = '#b9c8ce'), g.fillRect(w / 2 - 3, 12, 6, h), g.fillRect(12, h * 0.36, w - 24, 5), g.fillRect(12, h * 0.68, w - 24, 4);
};
const sash = (g, w, h) => { ground(g, w, h, '#efe9db'), (g.fillStyle = '#5d7480'), g.fillRect(8, 8, w - 16, h - 8), (g.fillStyle = '#e4e4da'), g.fillRect(w / 2 - 3, 8, 6, h), g.fillRect(8, h * 0.3, w - 16, 5), g.fillRect(8, h * 0.65, w - 16, 4); };
const ashlar = (g, w, h) => { ground(g, w, h, '#a39f97'), dirt(g, w, h, 4, 40); (g.fillStyle = '#7f7b74'); for (let k = 0; k < 6; k++) { g.fillRect(0, (h * k) / 6, w, 3); for (let x = (k % 2) * 26; x < w; x += 52) g.fillRect(x, (h * k) / 6, 2, h / 6); } (g.fillStyle = '#2a2b2c'), g.fillRect(w * 0.4, h * 0.45, w * 0.2, h * 0.25), scrawl(g, w * 0.05, h * 0.62, w * 0.9, h * 0.25, '#3f7a62', 19, 5); };
const SIDES = [['N', 11.3, [1.1, 3.4, 5.65, 7.9, 10.2]], ['P', 2.94, [1.47]], ['Q', 3.78, [1.89]], ['T', 4.34, [2.17]], ['U', 4.12, [2.06]], ['S', 13.5, [1.2, 3.4, 5.6, 7.9, 10.1, 12.3]]];
const villa = {
  name: 'vlachopoulou-asklipiou villa', at: AT, seed: 643, levels: 3, gf: 3.2, fh: 4, back: 0, first: 9, style: 0, paint: 0xeaddb6, slab: [0.2, 0xeae3d2],
  ring: [[-43.5, 7.9, 0], [-41.2, 4.9, 0], [-38.8, -3.4, 1], [-28, 0, 1], [-25.1, 0.5, 1], [-22.7, 3.4, 1], [-22.7, 7.7, 1], [-25.8, 10.5, 1], [-37.6, 17, 2]],
  frames: { N: { wall: 2 }, P: { wall: 3 }, Q: { wall: 4 }, T: { wall: 5 }, U: { wall: 6 }, S: { wall: 7 } },
  storeys: { 2: [[11.3, 'blind']], 3: [[2.94, 'blind']], 4: [[3.78, 'blind']], 5: [[4.34, 'blind']], 6: [[4.12, 'blind']], 7: [[13.5, 'blind']] },
  plain: SIDES.map(([f]) => [f, 0, null, -0.8, 3.2, 0, 0xa39f97]),
  boxes: SIDES.flatMap(([f, long, at]) => [
    [f, -0.04, long + 0.04, 3.1, 3.35, 0, 0.14, 0xc9c3b6], [f, -0.04, long + 0.04, 7, 7.2, 0, 0.12, 0xefe8d8], [f, -0.1, long + 0.1, 10.75, 11.2, 0, 0.45, 0xefe8d8], [f, 0, long, 11.2, 12.1, -0.3, 0.05, 0xe6d6a6],
    [f, 0, 0.28, 3.35, 10.75, 0, 0.09, 0xefe8d8], [f, long - 0.28, long, 3.35, 10.75, 0, 0.09, 0xefe8d8], ...at.map((u) => [f, u - 0.72, u + 0.72, 7.85, 10.38, 0, 0.06, 0xefe8d8])]),
  boards: SIDES.flatMap(([f, long, at]) => [...at.map((u) => [f, u - 0.6, u + 0.6, 7.95, 10.25, 0.08, 'vlach sash']), ...at.map((u) => [f, u - 0.6, u + 0.6, 4, 6.5, 0.05, 'vlach arch']), ...at.map((u) => [f, u - Math.min(1.05, long / 2 - 0.05), u + Math.min(1.05, long / 2 - 0.05), -0.05, 3.08, 0.04, 'vlach ashlar'])]),
  pictures: { 'vlach sash': [90, 172, sash], 'vlach arch': [100, 208, arch], 'vlach ashlar': [210, 313, ashlar] },
};

export const PORTRAITS = { '22_21': { 31771: plumbers, 31765: brown, 20035: blue, 20085: boutiques, 643: villa } };
