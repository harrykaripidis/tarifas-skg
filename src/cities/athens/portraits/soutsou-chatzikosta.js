// Δημητρίου Σούτσου with Χατζηκώστα in Αμπελόκηποι. Measured on Mapillary 497774408744840, 738937920853436, 679589336661226, 531405051930465, 355195789992533, 1217382742403212, 717871619225603, 554652182613108 and 388608292929603 (April 2022).
// The map has flat chords where the pharmacy is round, and a gap beside the villa that its garage wall closes: rings and frames differ from it there.
import { BIG, DOOR, OFFICE, WINDOW, ground, plate, says } from './draw.js';

const AT = [1931, -972];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const box = (g, x, y, w, h, col) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const bars = (g, x, y, w, h, step, thick, col) => { for (let k = x; k < x + w; k += step) box(g, k, y, thick, h, col); };
const scribble = (g, x, y, w, h, col, seed, thick = 3) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), g.beginPath(), g.moveTo(x, y + h / 2); for (let k = 1; k < 9; k++) g.quadraticCurveTo(x + w * ((k - 0.5) / 9), y + h * r(), x + (w * k) / 9, y + h * r()); g.stroke(); };
const slats = (col, dark, step = 7) => (g, w, h) => { ground(g, w, h, col); for (let y = 3; y < h; y += step) box(g, 0, y, w, 2, dark); };
const leaves = (g, x, y, w, h, n, seed) => { const r = dice(seed); for (let k = 0; k < n; k++) (g.fillStyle = ['#2f4a2b', '#456238', '#22371f'][k % 3]), g.beginPath(), g.ellipse(x + w * r(), y + h * r(), 7, 4, 3 * r(), 0, 7), g.fill(); };

// --- the villa -------------------------------------------------------------
const PINK = 0xb58c80, GREY = 0xb3aaa6, WHITE = 0xe6e2d8;
function loggia(g, w, h) {
  ground(g, w, h, '#e6e2d8'); const m = w / 3.8;
  for (const [x, a] of [[0.05, 1.72], [2.02, 1.72]]) for (const y of [0.05, 0.25]) box(g, x * m, y * m, a * m, 0.12 * m, '#4a4744');
  box(g, 0.05 * m, 0.55 * m, 3.7 * m, 2 * m, '#b9b2a6'), box(g, 0.05 * m, 0.55 * m, 3.7 * m, 0.28 * m, '#8f897f'), box(g, 0.05 * m, 0.55 * m, 0.3 * m, 2 * m, '#99938a');
  box(g, 1.05 * m, 1.1 * m, 1.5 * m, 1.4 * m, '#a08877'); for (let y = 1.13; y < 2.5; y += 0.07) box(g, 1.05 * m, y * m, 1.5 * m, 1.5, '#7f6a5c');
  leaves(g, 0.15 * m, 1.8 * m, 2.6 * m, 0.7 * m, 130, 5), bars(g, 0.05 * m, 1.95 * m, 3.7 * m, 0.62 * m, 9, 2, '#3b3735'), box(g, 0.05 * m, 1.92 * m, 3.7 * m, 4, '#3b3735');
}
const garage = (g, w, h) => { slats('#a08a7c', '#8a7568', 9)(g, w, h); for (let k = 0; k < 9; k++) for (const y of [0.05, 0.12]) box(g, w * (0.04 + 0.106 * k), h * y, w * 0.07, h * 0.045, '#4b423d'); };
const lattice = (g, w, h) => { ground(g, w, h, '#4b4644'), (g.strokeStyle = '#d5d0c8'), (g.lineWidth = 2); for (let y = 5; y < h; y += 13) for (let x = 6; x < w; x += 13) g.beginPath(), g.arc(x, y, 6, 0, 7), g.stroke(); g.strokeRect(1, 1, w - 2, h - 2); };
const villa = {
  name: 'soutsou-chatzikosta villa', at: AT, seed: 25050, levels: 2, gf: 2.5, fh: 3.4, back: 0, first: 3, paint: WHITE, slab: [0.2, WHITE],
  ring: [[17.5, -7.5, 2], [19.7, -3.9, 0], [13.4, 2.5, 0], [12, 4.4, 1], [4.3, -2.2, 1], [11.3, -9.2, 0]],
  frames: { N: { wall: 3 }, W: { wall: 4 }, G: { wall: 3, from: [-4.4, -7.3], to: [-1.2, 0] } },
  storeys: { 0: [[4.2, 'blind']], 3: [[10.1, 'blind']], 4: [[9.9, 'blind']] },
  plain: [['N', 0, null, -0.8, 2.5, 0, WHITE], ['W', 0, null, -0.8, 2.5, 0, 0xcabcab]],
  panes: [['W', 2, 3.4, 3.1, 4.6, 0.04, WINDOW, 0, 1, 1], ['W', 6, 7.4, 3.1, 4.6, 0.04, WINDOW, 0, 1, 1]],
  boxes: [
    ['N', 0, 4.7, 5.7, 9, -9.2, 0, WHITE], ['N', -0.1, 4.8, 8.98, 9.14, -9.3, 0.12, 0xcfc9be],
    ['N', 2.1, 3.75, -0.8, 2.45, 0, 0.3, GREY], ['N', 3.75, 5.4, -0.8, 2.95, 0, 0.3, GREY], ['N', 5.4, 10.12, -0.8, 6.3, 0, 0.3, GREY], ['N', 2.05, 3.75, 2.45, 2.52, 0, 0.34, WHITE], ['N', 3.72, 5.4, 2.95, 3.02, 0, 0.34, WHITE],
    ['N', 1.25, 2.1, -0.8, 1.35, 0, 0.32, PINK], ['N', 1.22, 2.1, 1.35, 1.45, 0, 0.36, WHITE], ['N', 0.05, 1.25, -0.3, 0.15, 0, 0.5, 0xe8e4dc], ['N', 0.05, 1.25, 0.15, 0.32, 0, 0.3, 0xe8e4dc],
    ['N', -1.2, 0.05, -0.8, 1.1, -0.05, 0.3, PINK], ['N', -1.24, 0.05, 1.1, 1.2, -0.1, 0.34, WHITE], ['G', 0, 7.95, -0.8, 0.85, -0.3, 0, PINK], ['G', 0, 7.95, 0.85, 0.95, -0.34, 0.04, 0xcfc3b4],
    ['N', 5.85, 5.97, -0.3, 2.35, 0.3, 0.42, 0xd99a1c], ['N', 5.8, 6.1, 4.75, 5.05, 0.3, 0.5, 0xd9d6d0], ['N', 4.42, 4.6, 4.3, 4.65, 0, 0.25, 0x2a2725],
    ...[5.2, 6.2, 7.2, 8.2, 9.2].map((u) => ['N', u, u + 0.12, 7.95, 8.1, -4, 0.1, 0xded9cf]), ['N', 5, 9.9, 7.8, 7.94, -0.4, -0.25, 0xded9cf],
  ],
  rails: [['N', 0.1, 1.22, 0.33, 1.85, 0.25, 'bars', 0x6d5a50], ['N', 1.25, 2.1, 1.45, 0.75, 0.2, 'bars', 0x6d5a50], ['N', -1.2, 0.05, 1.2, 1.05, 0.15, 'bars', 0x5b4a42], ['G', 0, 7.95, 0.95, 1.1, -0.15, 'bars', 0x5b4a42], ['N', 0.05, 4.65, 9.14, 0.5, 0, 'bars', 0x8a857d], ['N', 5.4, 10.1, 6.3, 0.75, 0.2, 'bars', 0x9a958c]],
  floors: [['N', [[-4.4, -7.3], [-1.2, 0], [0, 0], [0, -9.8]], 0.12, false, 0x6b5a45]],
  boards: [['N', 0.8, 4.6, 2.6, 5.2, 0.05, 'loggia'], ['N', 4.7, 5.35, 3.02, 4.9, 0.05, 'white'], ['N', 2.05, 3.55, 6.2, 7.4, 0.05, 'blind'], ['N', 6.65, 7.3, 3.2, 4.85, 0.36, 'lattice'], ['N', 8.9, 10.05, 3.3, 4.9, 0.36, 'pale'], ['N', 8.4, 10.05, 0, 2.4, 0.36, 'garage']],
  pictures: {
    loggia: [380, 260, loggia], garage: [165, 240, garage], lattice: [65, 165, lattice],
    white: [65, 188, (g, w, h) => { ground(g, w, h, '#f1eee8'), box(g, 9, 9, w - 18, h - 9, '#d9d5cd'), box(g, 14, 16, w - 28, h * 0.4, '#c3beb5'); }],
    blind: [120, 96, (g, w, h) => { ground(g, w, h, '#f1eee8'), g.save(), g.translate(7, 7), slats('#b59f8d', '#98836f')(g, w - 14, h - 7), g.restore(); }],
    pale: [92, 128, (g, w, h) => { ground(g, w, h, '#f4f1eb'), box(g, 10, 10, w - 20, h - 20, '#c9beb4'), box(g, w / 2 - 2, 10, 4, h - 20, '#ece8e0'); }],
  },
  street: [['pine', 'W', 3.7, 2.9, 0.75], ['pine', 'W', 6, 1.7, 0.8], ['pine', 'W', 8.3, 0.9, 0.7], ['cypress', 'W', 4.8, 2.2, 0.6], ['cypress', 'W', 7.1, 1.2, 0.6], ['cypress', 'W', 2.6, 3.2, 0.6], ['bollard', 'N', -0.9, 0.9], ['bollard', 'N', 1.65, 0.9]],
};

// --- the round house -------------------------------------------------------
const IVORY = 0xe4dfd4, BROWN = 0x5a534c, STONE = '#c9a26a';
const ashlar = (g, w, h) => { ground(g, w, h, STONE); const r = dice(9); for (let y = 0, k = 0; y < h; y += 38, k++) for (let x = k % 2 ? -26 : 0; x < w; x += 52) box(g, x + 1, y + 1, 50, 36, ['#d0ab74', '#c39a62', '#c8a470', '#b98f5b'][Math.floor(r() * 4)]); };
/** The whole round window, 7.75 m unrolled; each of the five flat pieces shows its own part. */
const curve = (part) => (g, w, h) => {
  const m = w / 1.555; g.translate(-part * w, 0); const W = w * 5; ground(g, W, h, '#2b2826');
  bars(g, 0, 0, W, 1.42 * m, 11, 5, '#8b8177'), box(g, 0, 1.42 * m, W, 9, '#4d453f'), box(g, 0, h - 10, W, 10, '#4d453f'), box(g, 0, 0, W, 8, '#4d453f');
  box(g, 0, 1.5 * m, 1.1 * m, h, '#544d47'), bars(g, 0, 1.5 * m, 1.1 * m, h, 13, 3, '#6a625a'), scribble(g, 0.2 * m, 2 * m, 0.7 * m, 0.7 * m, '#2d2a28', 7);
  box(g, 1.15 * m, 1.5 * m, 1.35 * m, h, '#443f3b'); for (let k = 0; k < 9; k++) box(g, (1.3 + 0.36 * (k % 3)) * m, (1.62 + 0.36 * Math.floor(k / 3)) * m, 0.32 * m, 0.31 * m, ['#a33a34', '#1f1d20', '#c9c0b5', '#7d2a2e'][(k * 5) % 4]);
  box(g, 2.45 * m, 0.75 * m, 0.8 * m, 0.72 * m, '#cfc4b2'), box(g, 2.6 * m, 1.5 * m, 0.7 * m, h, '#d5cab8');
  box(g, 3.3 * m, 1.5 * m, 2.4 * m, h, '#5b4c41'); const r = dice(31);
  for (let y = 1.75; y < 3.2; y += 0.27) { box(g, 3.35 * m, y * m, 1.05 * m, 3, '#d8c8ac'), box(g, 5.1 * m, y * m, 0.55 * m, 3, '#d8c8ac'); for (let k = 0; k < 14; k++) box(g, (k < 9 ? 3.38 + 0.112 * k : 5.12 + 0.105 * (k - 9)) * m, (y - 0.16) * m, 7, 0.15 * m, ['#e8e2d6', '#c2543f', '#5f8f9a', '#d9b45a'][Math.floor(r() * 4)]); }
  box(g, 4.42 * m, 1.5 * m, 0.62 * m, h, '#332d2a'), box(g, 4.62 * m, 2 * m, 0.24 * m, 0.08 * m, '#d5302c'), box(g, 4.7 * m, 1.92 * m, 0.08 * m, 0.24 * m, '#d5302c');
  for (const x of [1.12, 2.52, 3.28, 4.38, 5.04, 5.72, 7.2]) box(g, x * m, 0, 0.07 * m, h, '#4d453f');
  box(g, 5.8 * m, 1.5 * m, 1.4 * m, h, '#4a1f22'); for (const [x, y, a, b, c] of [[5.9, 1.65, 0.4, 0.5, '#efe9e2'], [6.4, 1.6, 0.7, 0.55, '#b3212b'], [5.9, 2.3, 0.55, 0.8, '#d9d2c8'], [6.55, 2.25, 0.55, 0.9, '#c02d36'], [6.65, 1.7, 0.25, 0.3, '#66b7c4']]) box(g, x * m, y * m, a * m, b * m, c);
  g.save(), g.translate(7.27 * m, 0), ashlar(g, 0.5 * m, h), g.restore();
};
function chemist(g, w, h) {
  const m = w / 3.5; ground(g, w, h, '#3a3835'), box(g, 0.1 * m, 0.75 * m, 3.3 * m, h, '#4d4a3e'), box(g, 0.2 * m, 0.8 * m, 1.7 * m, 0.4 * m, '#a59a62'); const r = dice(12);
  for (let k = 0; k < 60; k++) box(g, (0.2 + 3 * r()) * m, (1.3 + 0.28 * (k % 5)) * m, 10, 16, ['#d9d4c5', '#7f9a86', '#b8694e', '#a7b7c4'][k % 4]);
  bars(g, 0.1 * m, 1.05 * m, 3.3 * m, h, 14, 5, '#46403a'), box(g, 0.1 * m, 1.03 * m, 3.3 * m, 6, '#46403a'), box(g, 1.7 * m, 0.75 * m, 7, h, '#2f2c2a');
  box(g, 0, 0.12 * m, w, 0.6 * m, '#33322f'), says(g, 'ΦΑΡΜΑΚΕΙΟ', w * 0.5, 0.43 * m, w * 0.92, 'plain', 0.58 * m, '#0f8a4c', 800);
}
function paints(g, w, h) {
  const m = w / 3.75, RED = '#8f1f26'; ground(g, w, h, '#2b2523'), box(g, 0.1 * m, 0.1 * m, 3.5 * m, 0.95 * m, '#3a2f2b'), bars(g, 0.1 * m, 0.1 * m, 3.5 * m, 0.95 * m, 13, 4, RED);
  const r = dice(3); for (let k = 0; k < 40; k++) box(g, (0.2 + 3.2 * r()) * m, (1.8 + 1.3 * r()) * m, 12, 14, ['#4f5f6a', '#8a7a4d', '#a34a35', '#59635a'][k % 4]);
  bars(g, 0.1 * m, 1.5 * m, 1.2 * m, 0.45 * m, 13, 4, RED); for (const x of [0, 1.25, 2.45, 3.62]) box(g, x * m, 0, 0.12 * m, h, RED); box(g, 0, h - 14, w, 14, RED), box(g, 0, 0, w, 8, RED);
  box(g, 0.2 * m, 2 * m, 0.95 * m, 0.7 * m, '#1f2a2c'), says(g, 'BISON', 0.65 * m, 2.12 * m, 0.8 * m, 'plain', 0.22 * m, '#e9efec', 800), box(g, 0.3 * m, 2.4 * m, 0.4 * m, 0.3 * m, '#3a9a9a'), box(g, 1.4 * m, 2.1 * m, 0.3 * m, 0.35 * m, '#e2b23a'), box(g, 3.02 * m, 0.45 * m, 0.42 * m, 0.55 * m, '#eceef4'), box(g, 3.02 * m, 0.45 * m, 0.42 * m, 0.17 * m, '#3a4fa0');
  box(g, 0, 1.08 * m, w, 0.42 * m, '#dfe3ea'), says(g, 'ΧΡΩΜΑΤΑ - ΣΙΔΗΡΙΚΑ - ΟΙΚΙΑΚΑ', w * 0.5, 1.23 * m, w * 0.8, 'plain', 0.2 * m, '#26468f', 800), says(g, 'ΔΗΜ. ΣΟΥΤΣΟΥ 18', w * 0.25, 1.42 * m, w * 0.4, 'plain', 0.1 * m, '#3f5688'), box(g, 0.1 * m, 1.17 * m, 0.25 * m, 0.18 * m, '#7f93bd');
}
const closed = (g, w, h) => { ground(g, w, h, '#4c4844'), box(g, 8, 8, w - 16, h * 0.28, '#2e3233'), bars(g, 8, 8, w - 16, h * 0.28, w / 3 - 6, 6, '#6b645d'); for (let y = h * 0.34; y < h; y += 7) box(g, 0, y, w, 2, '#3b3835'); scribble(g, w * 0.4, h * 0.62, w * 0.5, h * 0.2, '#9fb0a2', 23), scribble(g, w * 0.08, h * 0.5, w * 0.16, h * 0.18, '#c99a3a', 41, 5); };
const hall = (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#2b2420'), f.addColorStop(1, '#7a634a'), (g.fillStyle = f), g.fillRect(0, 0, w, h), box(g, w * 0.55, h * 0.25, w * 0.3, h * 0.45, '#3a2119'); for (let k = 0; k < 6; k++) box(g, 0, h * (0.7 + 0.05 * k), w * (0.62 + 0.076 * k), h * 0.03, '#c9c2b4'); };
const shut = (g, w, h) => { ground(g, w, h, '#d8d3c8'), g.save(), g.translate(6, 6), slats('#6a5b52', '#51453e', 6)(g, w - 12, h * 0.62), g.restore(), box(g, 6, h * 0.62, w - 12, h * 0.38, '#8c877f'), bars(g, 6, h * 0.62, w - 12, h * 0.38, 9, 3, '#dedad0'), box(g, 0, h * 0.6, w, 6, '#dedad0'); };
const chord = [[0, 0], [1.24, 0.94], [2.71, 1.44], [4.27, 1.44], [5.74, 0.94], [6.98, 0]], five = [0, 1, 2, 3, 4], three = [0, 1, 2], up = (k) => 4.3 + 3.1 * k;
const round = {
  name: 'soutsou-chatzikosta round', at: AT, seed: 14465, levels: 4, gf: 4.3, fh: 3.1, back: 0, first: 1, sun: true, paint: IVORY, slab: [0.34, 0xe0dbd0],
  ring: [[-2.9, 21.4, 1], [-0.3, 12.8, 1], [6.1, 9.9, 1], [21, 22, 0], [19.4, 25.4, 1], [10.8, 24.2, 0]],
  frames: { A: { wall: 0 }, C: { wall: 1 }, S: { wall: 2 }, B: { wall: 4 }, ...Object.fromEntries(five.map((k) => ['C' + k, { wall: 1, from: chord[k], to: chord[k + 1] }])) },
  storeys: { 0: [[0.3, 'blind'], [7.9, 'flats', { rail: 'bars', iron: 0xb9b5ab, cloth: 0x2b3a58 }], [8.98, 'blind']], 1: [[7.03, 'blind']], 2: [[3.4, 'flats', { rail: 'wall', cloth: false }], [7.1, 'blind'], [18.4, 'flats', { rail: 'bars', iron: 0xb9b5ab, cloth: false }], [19.19, 'blind']] },
  plain: [['A', 0, null, -0.8, 4.3, 0, BROWN], ['C', 0, null, -0.8, 4.3, 0, BROWN], ['S', 0, 3.4, -0.8, 4.3, 0, 0xd6d1c6, 0.4], ['S', 3.4, null, -0.8, 4.3, 0, 0x716b64], ['B', 0, null, -0.8, 4.3, 0, 0xc9c3b6], ...five.map((k) => ['C' + k, 0, null, -0.8, 4.3, 0, BROWN])],
  panes: three.flatMap((k) => [['S', 4.1, 6.9, up(k) + 0.95, up(k) + 2.55, 0.04, WINDOW, 0, 2, k + 1]]),
  rounds: [['C', 3.49, -3.31, 4.83, 4.25, 13.6, IVORY, -46.5, 46.5, null], ['C', 3.49, -3.31, 5.0, 3.85, 4.28, 0x6b645d, -46.5, 46.5], ['C', 3.49, -3.31, 4.95, -0.8, 0.4, 0x8b857c, -46.5, 46.5], ['C', 3.49, -3.31, 5.5, 13.6, 13.82, 0xd9d4c9, -50, 50]],
  boxes: [
    ['A', 0, 8.98, 13.6, 13.82, 0, 0.7, 0xd9d4c9], ['S', 3.4, 19.19, 13.6, 13.82, 0, 0.7, 0xd9d4c9], ['A', 0, 8.98, 3.86, 4.27, 0, 0.12, 0x6b645d], ['S', 3.4, 19.19, 3.5, 4.27, 0, 0.12, 0x6b645d],
    ['S', 4.25, 9.65, 0.6, 3.1, 0, 0.06, 0xd9dadb], ['A', 4.42, 4.58, -0.8, 3.86, 0, 0.14, 0x3b3835], ['A', 8.4, 8.6, -0.8, 3.86, 0, 0.14, 0x3b3835],
    ['C4', 0.75, 1.65, 2.98, 3.26, 0.7, 0.85, 0x0f7a45], ['C4', 1.06, 1.34, 2.68, 3.56, 0.7, 0.84, 0x0f7a45], ['C4', 1.17, 1.23, 3.1, 3.2, 0, 0.7, 0x3b3835],
  ],
  cloths: [['A', 0.5, 4.4, 3.8, 1.9, 1, 0xd8d2c6], ['A', 4.6, 8.4, 3.84, 0.7, 0.2, 0x2f8061]],
  boards: [
    ...five.map((k) => ['C' + k, 0, 1.555, 0.4, 3.87, 0.03, 'curve' + k, 0.12]), ...three.map((k) => ['C2', 0.02, 1.4, up(k) + 0.25, up(k) + 2.6, 0.12, 'shut']),
    ['A', 0.02, 0.7, -0.1, 3.85, 0.05, 'ashlar'], ['A', 0.9, 4.4, 0, 3.1, 0.06, 'chemist', 0.3], ['A', 4.6, 8.38, 0, 3.5, 0.06, 'paints', 0.15],
    ['S', 3.45, 4.2, -0.1, 3.5, 0.07, 'ashlar'], ['S', 9.7, 11.5, -0.1, 3.5, 0.07, 'ashlar2'], ['S', 11.5, 13.8, 0, 3.5, 0.05, 'hall', 0.06], ['S', 13.8, 14.9, -0.1, 3.5, 0.07, 'ashlar'], ['S', 14.95, 18.6, 0, 3.45, 0.06, 'closed'],
    ['S', 4.5, 6.1, 1.75, 3.05, 0.1, 'roller'], ['S', 7.7, 9.3, 1.75, 3.05, 0.1, 'roller'], ['S', 6.8, 8.6, 0.8, 1.5, 0.1, 'mark'], ['S', 1.1, 2.1, 1.3, 2.6, 0.06, 'roller'],
    ['C4', 0.77, 1.63, 3, 3.24, 0.87, 'green', 0.9], ['C4', 1.08, 1.32, 2.7, 3.54, 0.89, 'green', 0.9],
  ],
  pictures: {
    ...Object.fromEntries(five.map((k) => ['curve' + k, [155, 346, curve(k)]])), shut: [97, 164, shut], ashlar: [80, 270, ashlar], ashlar2: [180, 270, ashlar], chemist: [350, 310, chemist], paints: [378, 350, paints], hall: [161, 245, hall], closed: [292, 276, closed],
    roller: [96, 78, slats('#4f443e', '#38302c', 6)], mark: [126, 49, (g, w, h) => { ground(g, w, h, '#d9dadb'), scribble(g, 5, 4, w - 10, h - 8, '#b3262e', 77, 4); }], green: [16, 16, (g, w, h) => ground(g, w, h, '#25c777')],
  },
  glows: [['A', 2.6, 1.3, 3, 2.4, 1.9, 1.1], ['C', 3.5, 2.6, 3.4, 2.6, 1.9, 0.9]],
};

// --- the ochre flats -------------------------------------------------------
const OCHRE = 0xc49a68, SAND = 0xd4b06c;
function entrance(g, w, h) {
  const m = w / 2.5; ground(g, w, h, '#6f6860'); const r = dice(8); (g.strokeStyle = 'rgba(200,190,178,.35)'), (g.lineWidth = 2);
  for (let k = 0; k < 16; k++) { const x = w * r(), y = h * r(); g.beginPath(), g.moveTo(x, y), g.lineTo(x + 30 - 60 * r(), y + 60 * r()), g.stroke(); }
  box(g, 0.35 * m, 0.4 * m, 1.75 * m, 0.45 * m, '#2c2a28'), box(g, 0.35 * m, 1.15 * m, 1.75 * m, h, '#5a3f27'), box(g, 0.45 * m, 1.25 * m, 0.45 * m, 2.6 * m, '#231f1c'), box(g, 1.05 * m, 1.75 * m, 0.9 * m, 1.9 * m, '#28231f'), box(g, 0.95 * m, 1.65 * m, 5, h, '#8a6238'), box(g, 1.95 * m, 1.65 * m, 5, h, '#8a6238'), box(g, 1.25 * m, 2.45 * m, 0.3 * m, 0.22 * m, '#e4e0d6'), box(g, 1.3 * m, 1.95 * m, 0.4 * m, 0.12 * m, '#c9443a');
  box(g, 2.2 * m, 1.8 * m, 0.17 * m, 0.55 * m, '#3a2a22'), box(g, 0, h - 0.18 * m, w, 0.18 * m, '#d8d3c8');
}
const jealousy = (g, w, h) => { ground(g, w, h, '#cbb8a0'), g.save(), g.translate(5, 5), slats('#66463a', '#4a3029', 6)(g, w - 10, h - 10), g.restore(); };
const ochre = {
  name: 'soutsou-chatzikosta ochre', at: AT, seed: 25039, levels: 4, gf: 4.7, fh: 3.25, back: 0, first: 1, sun: true, paint: OCHRE, slab: [0.28, 0xd9b27a],
  ring: [[26.8, -16.7, 2], [32, -13.9, 2], [31.1, -11, 2], [29.2, -11.2, 2], [28.4, -8.2, 2], [25.4, -9.2, 2], [24.1, -5.7, 0], [5.7, -10.7, 1], [8.7, -21.3, 0]],
  frames: { V: { wall: 7 }, X: { wall: 6 } },
  storeys: { 7: [[1.6, 'blind'], [10.6, 'flats', { rail: 'bars', iron: 0x3a302a, cloth: 0xa98f72 }], [11.02, 'blind']] },
  plain: [['V', 0, 1.15, -0.8, 4.7, 0, 0xd9b76c], ['V', 1.15, null, -0.8, 4.7, 0, OCHRE]],
  panes: [],
  boxes: [
    ['X', 0.1, 18.9, 0, 14.5, 0, 0.03, 0xcbb3a0],
    ['V', 7.5, 10.95, -0.8, 2.65, 0, 0.04, SAND], ['V', 2, 4.7, -0.8, 2.4, 0, 0.04, SAND], ['V', 1.12, 1.24, -0.8, 14.4, 0, 0.12, 0xc9c2b4], ['V', 1.55, 7.5, 4.05, 4.12, 0, 0.12, 0xe0b878],
    ['V', 1.9, 2.7, 3.2, 3.75, 0, 0.35, 0xd8d3c6], ['V', 9.9, 10.85, 2.95, 3.55, 0, 0.35, 0xd8d3c6], ['V', 0, 1.1, 1.85, 2.55, 0, 0.5, 0xdcc07c], ['V', 1.2, 11.02, 14.25, 14.6, 0, 0.45, 0xdcb06c],
  ],
  rails: [['V', 2, 4.4, 0.05, 1, 0.55, 'ornate', 0xe2ded4], ['V', 1.3, 11, 14.6, 0.7, 0.3, 'bars', 0x4a4038]],
  cloths: [['V', 2, 4.5, 1.8, 0.7, 0.2, 0xb09a80]],
  boards: [['V', 4.85, 7.35, 0, 4.05, 0.07, 'entrance', 0.08], ['V', 3, 4.45, 2.7, 3.95, 0.07, 'jealousy'], ['V', 8, 9.6, 2.75, 4.15, 0.07, 'jealousy'], ['V', 8.2, 9.9, 0.4, 1.3, 0.07, 'cellar'], ['V', 2.4, 4.3, 0.3, 1.2, 0.07, 'cellar'], ['V', 0.05, 1.08, 0, 1.8, 0.06, 'salon', 0.1], ['V', 0.7, 1.3, 2.65, 3.25, 0.6, 'malou', 0.15]],
  pictures: {
    entrance: [225, 365, entrance], jealousy: [116, 100, jealousy], cellar: [136, 72, (g, w, h) => { ground(g, w, h, '#2a2420'), bars(g, 2, 0, w, h, 11, 4, '#7a6a5c'); }],
    salon: [103, 180, (g, w, h) => { ground(g, w, h, '#6b6a69'), box(g, 14, 10, w - 24, h, '#1d1b1c'), box(g, 30, 24, w - 56, 78, '#8d6d60'), box(g, 38, 24, w - 72, 26, '#2c1c1a'), says(g, 'WELLA', w * 0.53, 124, w * 0.5, 'plain', 16, '#b9b5b2'); }],
    malou: [66, 66, (g, w, h) => { ground(g, w, h, '#8f8a84'), box(g, 3, 3, w - 6, h - 6, '#e3e1dd'), says(g, 'MALOU', w / 2, h * 0.5, w * 0.8, 'slab', 16, '#5d5a5a'); }],
  },
  street: [['bush', 'V', 4.7, 0.7, 1]],
};

// --- the maternity hospital ------------------------------------------------
const TAUPE = 0x8b7d74, CONCRETE = 0xe2ddd2;
const L = 41.4, bays = [0, 1, 2, 3, 4, 5], bay = (k) => 1.3 + 6.65 * k;
const louvre = (g, w, h) => { ground(g, w, h, '#e6e1d7'); for (let k = 0; k < 24; k++) for (const [y, a] of [[0.04, 0.2], [0.28, 0.2], [0.52, 0.2], [0.76, 0.2]]) box(g, w * (0.015 + k / 24.6), h * y, w * 0.022, h * a, '#6d6863'); };
const supply = (g, w, h) => { slats('#b5a690', '#8d806e', 8)(g, w, h); scribble(g, w * 0.2, h * 0.35, w * 0.35, h * 0.28, '#3a3d5a', 13, 5), scribble(g, w * 0.62, h * 0.38, w * 0.28, h * 0.4, '#3a3a44', 57), scribble(g, w * 0.42, h * 0.76, w * 0.28, h * 0.12, '#33333a', 91); };
const maternity = {
  name: 'soutsou-chatzikosta maternity', at: AT, seed: 14603, style: 5, levels: 5, gf: 4.1, fh: 3.1, back: 0, first: 9, paint: 0xcfc6ba, slab: [0.2, CONCRETE],
  ring: [[-1.1, -54, 2], [5.6, -52.3, 1], [0.05, -32.3, 1], [-5.5, -12.3, 2], [-15.9, -15, 2], [-15.2, -18.4, 2], [-33.1, -22.5, 2], [-34.3, -19.6, 2], [-41.3, -18.3, 2], [-41.2, -22.7, 2], [-43.3, -23.3, 2], [-33.8, -62, 0], [-25.1, -59.9, 2], [-24.6, -61.6, 2], [-18.7, -60.1, 2], [-19.2, -58.5, 2], [-14.4, -57.3, 2], [1.9, -124.3, 2], [3.1, -124.4, 2], [4, -127.4, 0], [18.7, -123.6, 1], [2.6, -59, 2], [0.1, -59.6, 1]],
  frames: { H: { wall: 2, from: [0, 0], to: [41.51, 0] }, E: { wall: 3 }, F: { wall: 20 }, D: { wall: 22 } }, // the long front is two walls of the ring: the tests want a corner of it within 20 m of everything
  storeys: { 1: [[20.76, 'blind']], 2: [[20.76, 'blind']], 3: [[10.74, 'blind']] },
  plain: [['H', 0, null, -0.8, 4.1, 0, 0x5e554f, 0.5], ['E', 0, null, -0.8, 4.1, 0, 0xc4ad9c, 0.4], ['F', 0, null, -0.8, 4.1, 0, 0xb9aea1], ['D', 0, null, -0.8, 4.1, 0, 0xb9aea1]],
  panes: [...bays.flatMap((k) => [['H', bay(k) + 0.6, bay(k) + 2.4, 4.75, 6.5, 0.1, WINDOW, 0, 1, 1], ['H', bay(k) + 3.8, bay(k) + 5.6, 4.75, 6.5, 0.1, WINDOW, 0, 1, 1]]), ['F', 2, 64, 1, 3, 0.05, BIG, OFFICE, 18], ['H', 36, 38, 0, 2.6, 0.05, DOOR]],
  boxes: [
    ['H', 0, L, 4.1, 7.8, 0, 0.05, TAUPE], ['H', 0, L, 7.8, 21.3, -14, 0.02, CONCRETE], ['H', 0, L, 7.75, 8, 0, 0.35, CONCRETE], ['H', 0, L, 19.95, 20.2, 0, 0.35, CONCRETE],
    ['H', 0, 5.6, 3.55, 4.05, 0, 0.3, 0xcbbfa9], ['H', 0.55, 1.5, 4.12, 4.7, 0.05, 0.45, 0xd8d3c6], ['H', 4.6, 5.5, 4.12, 4.7, 0.05, 0.45, 0xd8d3c6],
    ['H', -3.2, 0, -0.8, 4, -0.4, 0, 0xd2b8a4], ['H', -3.2, 0, 4, 4.15, -0.5, 0.08, 0xbfae9d],
  ],
  boards: [
    ...bays.flatMap((k) => three.map((n) => ['H', bay(k) + 0.1, bay(k) + 6.4, 8.1 + 3.95 * n, 11.9 + 3.95 * n, 0.08, 'louvre'])),
    ['H', 0.1, 5.45, 0, 3.55, 0.07, 'supply'], ['H', 1.3, 3.5, 3.5, 4.2, 0.48, 'elena', 0.1], ['H', -2.9, -1.1, 2.5, 3.1, 0.05, 'holes'],
    ...[8, 14.6, 21.2, 27.8].map((u) => ['H', u, u + 3.6, 0.3, 3.2, 0.06, 'gates']),
  ],
  pictures: {
    louvre: [252, 162, louvre], supply: [374, 248, supply], elena: plate(242, 77, '#2f86ad', [['Π.Γ.Ν. ΜΑΙΕΥΤΗΡΙΟ', 0.22, 'plain', 22, '#f0f4f4'], ['"ΕΛΕΝΑΣ ΒΕΝΙΖΕΛΟΥ"', 0.53, 'plain', 22, '#f0f4f4'], ['ΕΙΣΟΔΟΣ ΤΡΟΦΟΔΟΣΙΑΣ', 0.82, 'plain', 16, '#f0f4f4']]),
    holes: [144, 48, (g, w, h) => { ground(g, w, h, '#d9c3ae'); for (let k = 0; k < 9; k++) for (let n = 0; n < 3; n++) box(g, 4 + 15.6 * k, 3 + 15 * n, 11, 11, '#4a3f38'); }],
    gates: [216, 174, (g, w, h) => { slats('#5d5651', '#48423e', 7)(g, w, h), scribble(g, w * 0.1, h * 0.45, w * 0.75, h * 0.35, '#7d8796', 19, 3); }],
  },
};

// --- the old hospital behind its garden wall -------------------------------
const CREAM = 0xeadfc6, POST = 0xe9e4d8, GREEN = 0x3f6a5c;
const rubble = (g, w, h) => {
  ground(g, w, h, '#a89a85'); const r = dice(6);
  for (let y = 0; y < h + 20; y += 25) for (let x = -10; x < w + 20; x += 37) {
    const X = x + 24 * r(), Y = y + 12 * r(), a = 15 + 8 * r(), b = 11 + 5 * r(), t = r(); (g.fillStyle = ['#cbbba2', '#bda892', '#c5b19c', '#d3c6b0'][Math.floor(r() * 4)]), g.beginPath();
    for (let k = 0; k < 6; k++) { const q = t + k * 1.047 + 0.5 * r(), f = 0.85 + 0.3 * r(); g.lineTo(X + a * f * Math.cos(q), Y + b * f * Math.sin(q)); }
    (g.strokeStyle = '#8d806e'), (g.lineWidth = 2), g.closePath(), g.fill(), g.stroke();
  }
};
const shutters = (g, w, h) => { ground(g, w, h, '#f3ecda'); for (const x of [0.1, 0.52]) { box(g, w * x, h * 0.06, w * 0.38, h * 0.92, '#4f7d6b'); for (let y = 0.1; y < 0.95; y += 0.045) box(g, w * (x + 0.04), h * y, w * 0.3, 2, '#3a6153'); } };
const elena = {
  name: 'soutsou-chatzikosta elena', at: AT, seed: 6947, style: 5, levels: 2, gf: 4.6, fh: 4.4, back: 0, first: 9, paint: CREAM, slab: [0.2, 0xf1ead9],
  ring: [[-34.6, 25, 2], [-33.9, 22.3, 2], [-40.3, 20.8, 2], [-38.8, 14.6, 2], [-29.8, 16.7, 2], [-29.2, 14, 2], [-34.1, 12.8, 2], [-33.8, 11.4, 2], [-42.7, 9.3, 2], [-40.2, -1.2, 2], [-26.3, 2, 2], [-25.7, -0.8, 2], [-34.7, -3, 2], [-32.9, -10.6, 2], [-26, -9, 2], [-25.4, -11.7, 2], [-15.9, -9.5, 1], [-19, 3.7, 2], [-16, 4.5, 1], [-18.4, 14.9, 2], [-21.5, 14.2, 1], [-24.6, 27.8, 2]],
  frames: { P: { wall: 16 }, Q: { wall: 18 }, R: { wall: 20 }, p: { wall: 16, from: [0.3, 7.8], to: [11.3, 7.8] }, q: { wall: 18, from: [-6, 7], to: [10.9, 7] } },
  storeys: { 16: [[13.56, 'blind']], 18: [[10.67, 'blind']], 20: [[13.95, 'blind']] },
  plain: ['P', 'Q', 'R'].map((f) => [f, 0, null, -0.8, 4.6, 0, CREAM]),
  panes: [],
  boxes: [
    ...[['P', 13.56], ['Q', 10.67], ['R', 13.95]].flatMap(([f, w]) => [[f, 0, w, 8.75, 9.05, 0, 0.4, 0xf4eddd], [f, 0, w, 4.5, 4.7, 0, 0.12, 0xf4eddd]]),
    ['Q', 4.2, 7, 4.5, 4.72, 0, 1.1, 0xf4eddd], ['Q', 3.4, 7.8, 9.05, 10, -4, 0.1, CREAM],
    ['p', 0, 4.9, -0.8, 1.4, -0.35, 0, 0xbcae98], ['p', 0, 4.9, 1.4, 1.52, -0.4, 0.05, POST], ['p', -0.5, 0.2, -0.8, 3.2, -0.6, 0.1, POST], ['p', -0.58, 0.28, 3.2, 3.38, -0.68, 0.18, POST],
    ['p', 4.9, 5.8, -0.8, 3.3, -0.85, 0.05, POST], ['p', 4.82, 5.88, 3.3, 3.5, -0.93, 0.13, POST], ['p', 10.1, 11, -0.8, 3.3, -0.85, 0.05, POST], ['p', 10.02, 11.08, 3.3, 3.5, -0.93, 0.13, POST], ['p', 8.6, 10, -0.4, 2.7, -3.2, -1.1, 0xe3d9c2],
    ['q', 0, 7.6, -0.8, 1.4, -0.35, 0, 0xbcae98], ['q', 0, 7.6, 1.4, 1.52, -0.4, 0.05, POST], ['q', 10.6, 16.4, -0.8, 1.4, -0.35, 0, 0xbcae98], ['q', 10.6, 16.4, 1.4, 1.52, -0.4, 0.05, POST],
    ...[7.6, 9.85].flatMap((u) => [['q', u, u + 0.75, -0.8, 3.3, -0.7, 0.05, POST], ['q', u - 0.08, u + 0.83, 3.3, 3.5, -0.78, 0.13, POST]]),
  ],
  rails: [['p', 0.2, 4.9, 1.52, 1.35, -0.18, 'bars', GREEN], ['q', 0, 7.6, 1.52, 1.35, -0.18, 'bars', 0x26332d], ['q', 10.6, 16.4, 1.52, 1.35, -0.18, 'bars', 0x26332d], ['q', 8.35, 9.85, 0, 2.9, -0.35, 'bars', 0x22302a], ['Q', 4.25, 6.95, 4.72, 0.9, 1, 'bars', 0x3a3a36]],
  boards: [
    ...[2.1, 5, 8.3].map((u) => ['P', u, u + 1.25, 5.4, 7.6, 0.05, 'shutters']), ['P', 8.3, 9.55, 0.1, 2.9, 0.05, 'shutters'], ['P', 2.1, 3.35, 1, 3.1, 0.05, 'shutters'],
    ...[0.8, 5, 8.9].flatMap((u) => [['Q', u, u + 1.2, 5.2, 7.5, 0.05, 'shutters'], ['Q', u, u + 1.2, 1, 3.2, 0.05, 'shutters']]), ...[2, 6.3, 10.6].flatMap((u) => [['R', u, u + 1.2, 5.3, 7.5, 0.05, 'shutters'], ['R', u, u + 1.2, 1, 3.2, 0.05, 'shutters']]),
    ['p', 0.2, 4.9, -0.1, 1.4, 0.03, 'rubble'], ['q', 0, 3.8, -0.1, 1.4, 0.03, 'rubble'], ['q', 3.8, 7.6, -0.1, 1.4, 0.03, 'rubble'], ['q', 10.6, 13.5, -0.1, 1.4, 0.03, 'rubble'], ['q', 13.5, 16.4, -0.1, 1.4, 0.03, 'rubble'],
    ['q', 7.68, 8.27, 1.7, 2.15, 0.08, 'name'], ['q', 9.93, 10.52, 1.7, 2.15, 0.08, 'name'], ['p', 8.75, 9.85, 1, 2, -1.07, 'booth', 0.1],
  ],
  pictures: { shutters: [80, 144, shutters], rubble: [330, 130, rubble], name: plate(84, 64, '#d9d6cd', [['ΝΟΣΟΚΟΜΕΙΟΝ', 0.35, 'slab', 12, '#4a4a48'], ['ΑΓΙΑ ΕΛΕΝΗ', 0.68, 'slab', 12, '#4a4a48']]), booth: [99, 90, (g, w, h) => { ground(g, w, h, '#355a4d'), box(g, 5, 5, w - 10, h - 10, '#7f9494'), box(g, w / 2 - 2, 0, 4, h, '#355a4d'); }] },
  street: [['palm', 'Q', 8.7, 4, 1.3], ['orange', 'P', 1.6, 5.2, 0.9], ['orange', 'P', 4, 5.2, 0.9], ['orange', 'P', 5.2, 3.4, 1], ['thicket', 'Q', -4, 5.5, 0.5], ['thicket', 'Q', -1, 5.5, 0.5], ['thicket', 'Q', 6, 5.5, 0.5], ['thicket', 'Q', 8.4, 5.5, 0.5]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '25_23': { 25050: villa, 14465: round, 25039: ochre, 6947: elena }, '25_22': { 14603: maternity } };
