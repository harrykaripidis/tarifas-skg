// Κλεομένους under Λυκαβηττός, down to Αναπήρων Πολέμου; its corner with Αριστοδήμου is in odos-aristodimou.js. Measured on Mapillary 657085448912485 and 158649733207202 (March 2022),
// 2182531518587331, 734789294213951 and 1123707851886941 (April 2022), and on 316549439913929, 747839485882318, 1159977904477954 and 182747550377103 (October 2018), the only ones of the corner with Ηροφίλου and of the garden front.
// The pavement falls by up to five metres along one front, so heights are from the middle of each house and low doors stand below 0. See src/world/portrait.js for what the numbers are.
import { DOOR, WINDOW, ground } from './draw.js';

const WEST = [1043, -554], EAST = [1209, -615];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

const roller = (col, line, frame, glass = 0) => (g, w, h) => {
  ground(g, w, h, frame), (g.fillStyle = col), g.fillRect(5, 5, w - 10, h - 8), (g.fillStyle = line); for (let y = 9; y < h * (1 - glass); y += 6) g.fillRect(5, y, w - 10, 2);
  if (glass) (g.fillStyle = '#2b3236'), g.fillRect(5, h * (1 - glass), w - 10, h * glass - 4), (g.fillStyle = frame), g.fillRect(w / 2 - 2, h * (1 - glass), 4, h * glass);
};
const pane = (g, w, h) => { ground(g, w, h, '#e4e0d6'); for (const x of [6, w / 2 + 3]) (g.fillStyle = '#39434a'), g.fillRect(x, 6, w / 2 - 9, h - 12), (g.fillStyle = 'rgba(225,228,224,.45)'), g.fillRect(x, 6, w / 6, h - 12); };
const grille = (bar, back) => (g, w, h) => { ground(g, w, h, back), (g.fillStyle = bar); for (let x = 1; x < w; x += 9) g.fillRect(x, 0, 3, h); for (const y of [0, h / 2 - 1, h - 3]) g.fillRect(0, y, w, 3); };
const louvre = (g, w, h) => { ground(g, w, h, '#2e3133'), (g.fillStyle = '#43484b'); for (let y = 7; y < h - 8; y += 5) g.fillRect(6, y, w / 2 - 10, 2), g.fillRect(w / 2 + 4, y, w / 2 - 10, 2); (g.fillStyle = '#15171a'), g.fillRect(w / 2 - 1, 0, 2, h); };
/** Tags that nobody can read, on the colour of the wall behind them. */
const tags = (wall, seed, cols) => (g, w, h) => {
  ground(g, w, h, wall); const r = dice(seed); (g.lineCap = 'round'), (g.lineJoin = 'round');
  cols.forEach((col, k) => { (g.strokeStyle = col), (g.lineWidth = h * 0.05), g.beginPath(); let x = (w * (k + 0.12)) / cols.length; const to = (w * (k + 0.85)) / cols.length; g.moveTo(x, h * 0.6); while (x < to) { const n = x + h * (0.12 + 0.2 * r()); g.quadraticCurveTo(x + h * 0.3 * r(), h * (0.1 + 0.3 * r()), n, h * (0.45 + 0.45 * r())), (x = n); } g.stroke(); });
};
const fan = (g, w, h) => { ground(g, w, h, '#d9d7cf'), (g.fillStyle = '#4a4d4e'), g.beginPath(), g.arc(w * 0.4, h / 2, h * 0.38, 0, 7), g.fill(), (g.strokeStyle = '#8b8d8b'), (g.lineWidth = 1.5); for (const q of [0.15, 0.27]) g.beginPath(), g.arc(w * 0.4, h / 2, h * q, 0, 7), g.stroke(); };
const bricks = (g, w, h) => { ground(g, w, h, '#b7a588'); const r = dice(9), a = 23, b = 8; for (let y = 0, k = 0; y < h; y += b, k++) for (let x = k % 2 ? -a / 2 : 0; x < w; x += a) (g.fillStyle = ['#c9a878', '#c2a071', '#cfb085', '#b98d63', '#bd9a6d'][Math.floor(5 * r())]), g.fillRect(x + 1, y + 1, a - 2, b - 2); };

const SHUT = { brown: [66, 84, roller('#5f4334', '#432d22', '#d8d0c0')], orange: [66, 72, roller('#a5623d', '#7d4428', '#ded6c6', 0.35)], pale: [66, 84, roller('#d6d3c9', '#aeaba1', '#e6e1d3', 0.28)], grey: [66, 84, roller('#5d6163', '#43474a', '#cfcabd', 0.16)], pane: [66, 72, pane], white: [80, 72, grille('#dcd8cd', '#33363a')], dark: [80, 72, grille('#2a2624', '#50463c')], louvre: [66, 110, louvre], fan: [60, 42, fan] };

/** Adds to a portrait what repeats on every block of flats: `bals` [front, from, to, floor, how far out, slab, rail, its colour], with railings at both ends; `wins` [front, from, wide, sill, high, picture, out]; `acs` [front, u, y, out]; `juts` [front, from, to, y0, y1, out, colour]. */
function flats({ bals = [], wins = [], acs = [], juts = [], ...p }) {
  const frames = { ...p.frames }, boxes = [...(p.boxes || [])], rails = [...(p.rails || [])], boards = [...(p.boards || [])], pictures = { ...p.pictures };
  bals.forEach(([f, a, z, y, out, col, kind, iron], k) => {
    const { wall } = p.frames[f]; (frames[`l${k}`] = { wall, from: [a, 0], to: [a, out] }), (frames[`r${k}`] = { wall, from: [z, out], to: [z, 0] });
    boxes.push([f, a, z, y - 0.2, y, 0, out, col]), rails.push([f, a, z, y, 0.95, out - 0.04, kind, iron], [`l${k}`, 0, out - 0.04, y, 0.95, -0.04, kind, iron], [`r${k}`, 0.04, out, y, 0.95, -0.04, kind, iron]);
  });
  juts.forEach(([f, a, z, y0, y1, out, col]) => boxes.push([f, a, z, y0, y1, 0, out, col]));
  wins.forEach(([f, u, wide, y, high, pic, out = 0]) => { boards.push([f, u, u + wide, y, y + high, out + 0.04, pic]), boxes.push([f, u - 0.08, u + wide + 0.08, y - 0.1, y - 0.02, out, out + 0.12, 0xcfc8b8]); });
  acs.forEach(([f, u, y, out = 0]) => { boxes.push([f, u, u + 0.85, y, y + 0.6, out + 0.05, out + 0.38, 0xd2d0c8]), boards.push([f, u + 0.02, u + 0.83, y + 0.02, y + 0.58, out + 0.41, 'fan']); });
  for (const [, , , , , , pic] of boards) pictures[pic] ??= SHUT[pic];
  return { plain: [], panes: [], ...p, frames, boxes, rails, boards, pictures };
}
const each = (list, f) => list.flatMap(f);

// Yellow and tall, with white bars before balconies edged with grey marble, and two bitter-orange trees at the door.
const YELLOW = 0xdcc88f, VEIN = 0x85827c;
const yellow = flats({
  name: 'odos-kleomenous yellow', at: WEST, seed: 22709, levels: 6, gf: 3.5, fh: 3.05, back: 1, first: 9, paint: YELLOW,
  ring: [[20, -1.8, 1], [29.7, -5.6, 0], [38.2, 3.5, 2], [28.5, 10.3, 2], [26.8, 8.6, 0]],
  frames: { N: { wall: 0 } }, storeys: { 0: [[10.42, 'blind']] },
  plain: [['N', 0, 3.1, -0.8, 3.5, 0, 0x45484a], ['N', 3.1, 5.8, -0.8, 3.5, 0, 0x2b2d2f], ['N', 5.8, null, -0.8, 3.5, 0, VEIN]],
  panes: [...each([1, 2, 3], (k) => [['N', 3.5, 6.3, 3.5 + 3.05 * k, 6.5 + 3.05 * k, 0.03, WINDOW, 0, 1, k + 1]])],
  bals: [['N', 0.05, 3.2, 3.5, 1.15, VEIN, 'bars', 0xe9e6de], ['N', 5.85, 9.6, 3.5, 1.15, VEIN, 'bars', 0xe9e6de], ...each([6.55, 9.6, 12.65], (y) => [['N', 0.05, 9.2, y, 1.45, VEIN, 'bars', 0xe9e6de], ['N', 9.21, 10.2, y, 0.9, VEIN, 'bars', 0xe9e6de]])],
  wins: [...each([6.6, 9.65, 12.7], (y) => [['N', 0.8, 1.8, y, 2.2, 'brown'], ['N', 7.2, 1.8, y, 2.2, 'brown']]), ['N', 0.7, 1.8, 3.6, 2.1, 'brown'], ['N', 7, 1.7, 3.6, 2.1, 'brown']],
  acs: [['N', 0.15, 8.7], ['N', 3, 8.75], ['N', 3, 11.8], ['N', 6.1, 5.6]],
  boxes: [
    // the marble under each balcony hangs down before the slab
    ...each([6.55, 9.6, 12.65], (y) => [['N', 0.05, 9.2, y - 0.38, y + 0.02, 1.45, 1.52, 0x918e87]]), ['N', 0.05, 3.2, 3.1, 3.52, 1.15, 1.22, 0x7b7872], ['N', 5.85, 9.6, 3.1, 3.52, 1.15, 1.22, 0x6f7a82],
    ['N', 2.95, 3.3, -0.8, 3.5, 0, 0.3, 0x918e88], ['N', 5.62, 5.95, -0.8, 3.5, 0, 0.3, 0x8d9296], ['N', 3.2, 5.7, 5.55, 6.15, 0, 0.35, 0x34373a], ['N', 3, 5.8, 1, 1.38, 0, 0.75, 0xa9a7a0],
    ['N', 6.35, 6.6, 6.55, 15.3, 0, 0.7, 0xd6c28a], ['N', -0.05, 10.3, 15.35, 15.8, -0.4, 1.6, 0xdcd9d0], ['N', 3.9, 9.7, 17.9, 18.02, 0.9, 1, 0x4a4a48], ...[3.9, 5.8, 7.7, 9.6].map((u) => ['N', u, u + 0.08, 15.8, 17.95, 0.9, 1, 0x4a4a48]),
  ],
  rails: [['N', 3.9, 9.7, 16.9, 1, 1.02, 'bars', 0x6d5f4c]],
  boards: [['N', 6.5, 8.4, 1.45, 2.95, 0.06, 'shutter'], ['N', 3.32, 5.6, 1.38, 5.55, 0.1, 'entry', 0.08]], pictures: { entry: [150, 270, (g, w, h) => { ground(g, w, h, '#1b1d1f'); for (const [x, y, a, b] of [[0.06, 0.03, 0.88, 0.2], [0.06, 0.26, 0.4, 0.7], [0.54, 0.26, 0.4, 0.7]]) { const s = g.createLinearGradient(0, h * y, w, h * (y + b)); s.addColorStop(0, '#4c5557'), s.addColorStop(0.5, '#23282a'), s.addColorStop(1, '#3a3630'), (g.fillStyle = s), g.fillRect(w * x, h * y, w * a, h * b); } (g.fillStyle = '#1b1d1f'), g.fillRect(0, h * 0.58, w, 5), (g.fillStyle = '#b9b4a6'), g.fillRect(w * 0.43, h * 0.5, 4, h * 0.2), g.fillRect(w * 0.56, h * 0.5, 4, h * 0.2); }], shutter: [130, 100, roller('#a3a5a2', '#7f827f', '#8b8f90')] },
  street: [['clear', 'N', 1.8, 2.4, 1.6], ['clear', 'N', 7.8, 2.4, 1.6], ['orange', 'N', 1.9, 2.4, 0.75], ['orange', 'N', 7.6, 2.4, 0.75]],
});

// One house on the map, two in the street: a low white one, and round the bend an ochre one that hangs over the pavement of Ηροφίλου. How the ochre one ends above no photograph shows.
const WHITE = 0xe6dfd0, OCHRE = 0x9f8a69, SILL = 0xb5a78f;
const bend = flats({
  name: 'odos-kleomenous bend', at: WEST, seed: 22713, levels: 4, gf: 5.1, fh: 3.1, back: 1, first: 9, paint: WHITE, worn: 0.15,
  ring: [[43.8, 8.9, 2], [43.4, 7.5, 2], [39, 8.6, 2], [37.2, 7.2, 2], [38.2, 3.5, 0], [31.4, -3.8, 1], [41.6, -7, 1], [47.9, -3.7, 1], [51.3, 6.6, 0]],
  frames: { N: { wall: 5 }, K: { wall: 6 }, I: { wall: 7 } }, storeys: { 5: [[10.69, 'blind']], 6: [[7.11, 'blind', { tint: OCHRE }]], 7: [[10.85, 'blind', { tint: OCHRE }]] },
  plain: [['N', 0, null, -0.8, 5.1, 0, WHITE], ['K', 0, null, -0.8, 5.1, 0, OCHRE, 0.55], ['I', 0, null, -1.9, 5.1, 0, OCHRE, 0.55]],
  bals: [5.1, 8.2].map((y) => ['N', 0.1, 9.3, y, 1.15, 0xcdc6b7, 'bars', 0xdedcd5]),
  juts: [['K', -0.8, 6.9, 5.1, 11.3, 0.8, 0xa08b6b], ['I', 0, 10.85, 5.1, 11.3, 0.8, 0xa28d6d]],
  wins: [
    ...each([5.15, 8.25], (y) => [['N', 2.4, 1, y, 2.15, 'pane'], ['N', 4.7, 1.1, y + 0.9, 1.3, 'brown'], ['N', 7.8, 1.1, y, 2.15, 'brown']]), ['N', 4.7, 1.1, 3.2, 1.3, 'white'], ['N', 7.9, 1.2, 3.2, 1.3, 'white'], ['N', 2.3, 0.7, 3.2, 1.3, 'pale'],
    ['K', 0.35, 1.6, 2.4, 1.55, 'brown'], ['K', 0.3, 1.5, 0.45, 1.2, 'white'], ['K', 4, 1.1, 2.5, 1.35, 'brown'], ['K', 4.1, 0.9, 1.2, 0.8, 'grey'], ['I', 8.9, 1.6, 2.4, 1.55, 'brown'], ['I', 5.6, 1.4, 2.4, 1.45, 'orange'], ['I', 2.2, 1.5, 2.4, 1.45, 'brown'], ['I', 8.6, 1.2, -0.05, 1.2, 'white'], ['I', 6, 1.2, -0.4, 1.3, 'white'],
    ...each([6.1, 9.2], (y) => [['K', 0.7, 1.3, y, 1.4, 'brown', 0.8], ['K', 4.6, 1.3, y, 1.4, 'brown', 0.8], ['I', 1.6, 1.4, y, 1.4, 'brown', 0.8], ['I', 8, 1.4, y, 1.4, 'brown', 0.8]]),
  ],
  acs: [['I', 7.3, 3.1], ['I', 8, 3.15], ['N', 1.1, 3]],
  boxes: [
    // the sill that goes round the corner
    ['K', -0.5, 2.3, 2, 2.28, 0, 0.5, SILL], ['I', 8.5, 10.85, 2, 2.28, 0, 0.5, SILL], ['K', 3.8, 5.3, 2.1, 2.36, 0, 0.4, SILL], ['I', 5.4, 7.2, 2, 2.26, 0, 0.4, SILL], ['I', 2, 3.9, 2, 2.26, 0, 0.4, SILL],
    ['K', 3, 3.1, -0.5, 5.1, 0, 0.1, 0xa78a62], ['I', 7.85, 7.97, -1, 5.1, 0, 0.12, 0xb8a588], ['N', 0, 10.69, 0.4, 2.7, 0, 0.12, 0xa9a49a], ['N', -0.1, 10.69, 11.3, 11.55, -0.3, 0.4, 0xc3bcad], ['N', 9.35, 10.69, 5.1, 11.3, 0, 0.3, 0xded7c8],
  ],
  rails: [['N', 0.2, 10.4, 11.55, 0.85, 0.2, 'bars', 0xdedcd5]],
  panes: [['K', 5.7, 6.8, 0.95, 3.4, 0.05, DOOR]],
  boards: [['N', 0.2, 5, 1.6, 2.6, 0.15, 'dado'], ['K', 1.95, 2.95, 0.6, 1.5, 0.03, 'loops'], ['I', 3.6, 5.6, 0.2, 1.2, 0.03, 'dark tag']], pictures: { dado: [340, 72, tags('#a39e94', 53, ['#4b4a48', '#6d4a44', '#4b4a48'])], loops: [100, 90, tags('#94805f', 61, ['#3a6fae'])], 'dark tag': [180, 90, tags('#94805f', 67, ['#2e2a26', '#7c4a30'])] },
});

// Where the street ends: brick between white bands, balconies like boxes with dark frames, above a garden of bitter oranges.
const BAND = 0xd9d3c6, BRICK = 0xbf9f72, FRAME = 0x33292a, up = (k) => 1.1 + 3.06 * k;
const box = (f, a, z, k, out) => [[f, a, z, up(k) - 0.25, up(k) + 0.75, 0, out, BAND], [f, a, z, up(k) + 2.55, up(k) + 2.72, 0, out, FRAME], [f, a, a + 0.12, up(k) + 0.75, up(k) + 2.6, out - 0.12, out, FRAME], [f, z - 0.12, z, up(k) + 0.75, up(k) + 2.6, out - 0.12, out, FRAME], [f, a, z, up(k) + 1.05, up(k) + 1.12, out - 0.08, out - 0.02, FRAME]];
const brick = flats({
  name: 'odos-kleomenous brick', at: EAST, seed: 2489, levels: 6, gf: 1.1, fh: 3.06, back: 0, first: 9, paint: BRICK,
  ring: [[25, 13.5, 1], [13.3, 18.9, 1], [6.4, -0.1, 1], [10.5, -4.2, 2], [11.8, -2.7, 1], [13, -4.6, 0], [19.9, 2.8, 0]],
  frames: { S: { wall: 0 }, W: { wall: 1 }, N: { wall: 2 } }, storeys: { 0: [[12.89, 'blind']], 1: [[20.21, 'blind']], 2: [[5.8, 'blind']] },
  plain: [['S', 0, null, -1.95, 1.1, 0, BRICK], ['W', 0, null, -1.95, 1.1, 0, BRICK], ['N', 0, null, -0.8, 1.1, 0, BRICK]],
  panes: [['S', 1.5, 2.75, -1.85, 0.05, 0.05, DOOR], ...each([1, 2, 3, 4], (k) => [['S', 5.6, 10.6, up(k), up(k) + 3, 0.05, WINDOW, 0, 2, k + 1], ['W', 2, 6.5, up(k), up(k) + 3, 0.05, WINDOW, 0, 1, k + 1], ['W', 9.6, 14.6, up(k), up(k) + 3, 0.05, WINDOW, 0, 2, k + 1]])],
  boxes: [
    ['S', 0.1, 10.9, 0.1, 1.05, 0, 0.14, 0xe2ded4], ...each([1, 2, 3, 4], (k) => [['S', 0, 12.89, up(k) - 0.95, up(k) - 0.02, 0, 0.1, BAND], ['W', 0, 20.21, up(k) - 0.95, up(k) - 0.02, 0, 0.1, BAND], ['N', 0, 5.8, up(k) - 0.95, up(k) - 0.02, 0, 0.1, BAND]]), ['S', -0.1, 12.89, 15.7, 16.6, -0.3, 0.12, BAND], ['W', 0, 20.31, 15.71, 16.59, -0.3, 0.12, BAND], ['N', 0, 5.9, 15.7, 16.6, -0.3, 0.12, BAND],
    ...each([1, 2, 3, 4], (k) => [...box('S', 5.4, 10.8, k, 1.4), ...box('W', 1.8, 6.6, k, 1.5), ...box('W', 9.4, 14.8, k, 1.5)]),
    ['S', 12.4, 12.52, -1.9, 15.6, 0, 0.14, 0x8b8378], ['S', 9.9, 11.3, -0.9, 0.1, 0, 0.25, 0xcfccc2],
    // the wall of upright marble slabs that holds the garden
    ...Array.from({ length: 14 }, (_, k) => ['W', 9.2 + 0.8 * k, 9.96 + 0.8 * k, -1.95, -0.1 - 0.04 * k, 2.2, 2.4, [0xb5aca0, 0xa9a095, 0xbdb4a6][k % 3]]),
  ],
  wins: [...each([0, 1, 2, 3, 4], (k) => [['S', 0.4, 1.25, up(k) + 0.45, 1.55, 'grey'], ['W', 16.6, 1.4, up(k) + 0.45, 1.5, 'grey'], ['W', 7.4, 1.1, up(k) + 0.45, 1.5, 'grey'], ['N', 2.2, 1.3, up(k) + 0.45, 1.5, 'grey']]), ['S', 5.4, 2.8, 1.25, 1.85, 'grey']],
  acs: [['S', 4.5, 4.4]],
  cloths: [['S', 5.5, 10.7, up(2) + 2.5, 1.65, 0.35, 0x2c5c49], ['S', 5.5, 10.7, up(4) + 2.5, 1.7, 0.9, 0x189a72], ['W', 9.5, 14.7, up(1) + 2.5, 1.7, 0.35, 0x2c6b52], ['W', 1.9, 6.5, up(3) + 2.5, 1.7, 0.35, 0x2c6b52]],
  hedges: [['W', 1.5, 9, 1.8, 1.7], ['W', 9.6, 19.6, 1.6, 1.3]],
  boards: [['S', 2.95, 6.1, -1.5, -0.02, 0.05, 'dark'], ['S', 6.6, 9, -1.5, -0.02, 0.05, 'dark'],
    ...each([0, 1, 2, 3, 4], (k) => [['S', 4, 12.89], ['W', 6, 20.21], ['N', 2, 5.8]].flatMap(([f, n, long]) => Array.from({ length: n }, (_, i) => [f, (long * i) / n, (long * (i + 1)) / n, up(k), up(k) + 2.08, 0.02, 'bricks'])))],
  pictures: { bricks: [330, 190, bricks] },
  street: [['orange', 'W', 13.5, 3.4, 1.2], ['orange', 'W', 17.5, 3.4, 1.1], ['cypress', 'W', 8.3, 2.9, 0.9]],
});

// Next to it: pillars of yellow brick with grey gates between them, and balconies with panels the red of old wood.
const PIER = 0xc79a4c, OXBLOOD = 0x6e3a30, PLASTER = 0xcdc4b2;
const gates = flats({
  name: 'odos-kleomenous gates', at: EAST, seed: 2473, levels: 4, gf: 4.2, fh: 3.05, back: 0, first: 9, paint: PLASTER,
  ring: [[34, 9.3, 1], [25, 13.5, 0], [19.9, 2.8, 2], [28.9, -1.4, 0]],
  frames: { S: { wall: 0 } }, storeys: { 0: [[9.93, 'blind']] },
  plain: [['S', 0, null, -1.5, 4.2, 0, 0x8a7a5c]],
  panes: each([1, 2, 3], (k) => [['S', 0.6, 9.6, 1.15 + 3.05 * k, 4.15 + 3.05 * k, 0.03, WINDOW, 0, 3, k]]),
  bals: [4.2, 7.25, 10.3].map((y) => ['S', 0.3, 9.85, y, 1.6, 0xd6d0c3, 'bars', 0xc9c8c4]),
  acs: [['S', 5.8, 9.5], ['S', 7.2, 6.4]],
  boxes: [
    ...each([4.2, 7.25, 10.3], (y) => [[0.45, 2.5], [2.65, 4.9], [5.05, 7.3], [7.45, 9.7]].map(([a, z]) => ['S', a, z, y + 0.12, y + 0.62, 1.46, 1.52, OXBLOOD])),
    ['S', 0.2, 9.93, 13.35, 13.55, -0.3, 1.9, 0xc9c1b0],
    ...[[3.1, 3.7, 2.2], [6.1, 7, 4], [9.2, 9.93, 4]].map(([a, z, y]) => ['S', a, z, -1.5, y, 0, 0.42, PIER]),
  ],
  boards: [['S', 3.7, 6.1, -0.9, 2.2, 0.36, 'gate'], ['S', 7, 9.2, -0.9, 2.2, 0.36, 'gate'], ['S', 0.4, 6, 2.3, 3.75, 0.05, 'wide'], ['S', 7.05, 9.15, 2.3, 3.75, 0.2, 'wide']],
  pictures: { gate: [200, 250, (g, w, h) => { ground(g, w, h, '#7f8482'), (g.fillStyle = '#5a5f5e'), g.fillRect(0, h * 0.52, w, h * 0.48), (g.fillStyle = '#d9d7d0'); for (let y = h * 0.54; y < h; y += 13) g.fillRect(4, y, w - 8, 7); }], wide: [260, 90, roller('#573a30', '#3f2822', '#b9ad98')] },
  hedges: [['S', 0.7, 2.6, 0.9, 2.1]],
});

// The white mansion across from it, with louvred shutters nearly black and an attic under red tiles.
const LIME = 0xf4efe4;
const mansion = flats({
  name: 'odos-kleomenous mansion', at: EAST, seed: 2486, levels: 2, gf: 4.6, fh: 3.9, back: 0, first: 9, paint: LIME,
  ring: [[25.4, 21, 0], [31.1, 33.6, 1], [18.5, 39.6, 1], [14.1, 30.2, 1], [16, 29.3, 1], [14.5, 26, 1]],
  frames: { N: { wall: 5 }, W: { wall: 4 }, G: { wall: 2 }, J: { wall: 3 } }, storeys: { 5: [[11.99, 'blind']], 4: [[3.62, 'blind']], 2: [[10.38, 'blind']], 3: [[2.1, 'blind']] },
  plain: ['N', 'W', 'G', 'J'].map((f) => [f, 0, null, -1.2, 4.6, 0, LIME]),
  wins: [['N', 2.5, 1.1, 1.1, 2.4, 'louvre'], ['N', 4.9, 0.85, 1.1, 2.4, 'louvre'], ['N', 6.65, 1.05, 0.95, 2.5, 'louvre'], ['N', 8.8, 1.15, 1.1, 2.4, 'louvre'], ['N', 2.4, 1.25, 5.1, 2.4, 'louvre'], ['N', 4.9, 0.95, 5.3, 2.6, 'louvre'], ['N', 8.9, 1.35, 5.2, 2.4, 'louvre'], ['N', 2.6, 0.8, 9.6, 1.2, 'grey'], ['N', 5, 0.8, 9.6, 1.2, 'grey'],
    ['W', 1.1, 1.3, 1.4, 2.3, 'louvre'], ['W', 1.1, 1.3, 5.3, 2.3, 'louvre'], ['G', 1.4, 1.3, 1.2, 2.3, 'louvre'], ['G', 1.4, 1.3, 5.3, 2.3, 'louvre'], ['G', 6.6, 1.3, 5.3, 2.3, 'louvre']],
  panes: [['G', 6.4, 7.9, 0, 2.9, 0.05, DOOR]],
  boxes: [
    ['N', 0, 12.4, 8.2, 8.55, -0.4, 0.6, 0xe9e3d6], ['W', -0.4, 3.62, 8.21, 8.54, -0.4, 0.6, 0xe9e3d6], ['G', 0, 10.8, 8.21, 8.54, -0.4, 0.6, 0xe9e3d6], ['N', 0, 11.99, 7.75, 7.83, 0, 0.06, 0xd2ccbf], ['N', 10.7, 10.82, 0.4, 8.2, 0, 0.12, 0xd6d0c4],
    ['N', 0, 8.1, 8.5, 12.1, -9, -0.02, LIME], ['N', -0.3, 8.4, 12.1, 12.32, -9.3, 0.3, 0x9b4433], ['N', 0.9, 7.2, 12.3, 12.75, -8, -1.1, 0x8f3d2f], ['N', 8.1, 11.7, 8.54, 9, -0.35, -0.1, 0xe9e3d6],
  ],
  rails: [['G', 0.4, 10, 0.1, 1, 2.6, 'ornate', 0x2b2c2d]],
});

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '22_24': { 22709: yellow, 22713: bend, 2489: brick, 2473: gates, 2486: mansion } };
