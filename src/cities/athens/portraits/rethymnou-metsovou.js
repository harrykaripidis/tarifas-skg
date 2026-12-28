// Μετσόβου with Ρεθύμνου in Εξάρχεια. Measured on Mapillary 378544407476769, 1096736594391543, 159888019778248, 1820445224829741, 701315804649390, 736811353997560, 711596163518864, 462105232354191, 433530588576515,
// 144633294740179 (April 2022), and on 655425555678607 and 162963026083757 (November 2021) for what cars hid later.
// The map draws the white house 1.5 m too far into Μετσόβου and over the entrance of the car park beside it: its ring is drawn back here.
import { BIG, DOOR, OFFICE, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-174, -1670];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

const shutter = (col, slat, frame, leaves = 2) => (g, w, h) => {
  ground(g, w, h, frame); const b = w / leaves;
  for (let k = 0; k < leaves; k++) { (g.fillStyle = col), g.fillRect(k * b + 2, 3, b - 4, h - 6), (g.fillStyle = slat); for (let y = 9; y < h - 9; y += 5) if (Math.abs(y - h * 0.5) > 5) g.fillRect(k * b + b * 0.2, y, b * 0.6, 2); }
};
const grate = (g, w, h) => { ground(g, w, h, '#17191a'); (g.fillStyle = '#3d4042'); for (let x = 3; x < w; x += 12) g.fillRect(x, 0, 3, h); g.fillRect(0, h * 0.12, w, 4), g.fillRect(0, h * 0.86, w, 4); };
const scrawl = (g, x, y, w, h, col, seed, line = 4) => {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = line), (g.lineJoin = g.lineCap = 'round'), g.beginPath(), g.moveTo(x, y + h * r());
  for (let k = 1; k < 11; k++) g.quadraticCurveTo(x + (w * (k - r())) / 10, y + h * r(), x + (w * k) / 10, y + h * r()); g.stroke();
};
const bubbles = (back, fill, n, seed) => (g, w, h) => {
  ground(g, w, h, back); const r = dice(seed), b = w / n;
  for (const [grow, col] of [[9, '#14130f'], [0, fill]]) { const q = dice(seed); g.fillStyle = col; for (let k = 0; k < n; k++) for (let j = 0; j < 3; j++) g.beginPath(), g.ellipse(b * (k + 0.5 + 0.2 * (q() - 0.5)), h * (0.24 + 0.26 * j), b * 0.42 + grow, h * 0.17 + grow, q() - 0.5, 0, 7), g.fill(); }
  for (let k = 0; k < n; k++) scrawl(g, b * (k + 0.2), h * 0.25, b * 0.6, h * 0.5, '#14130f', seed + k + 1, 4);
  (g.fillStyle = 'rgba(255,255,255,.75)'); for (let k = 0; k < 9; k++) g.beginPath(), g.arc(w * r(), h * (0.15 + 0.6 * r()), 3, 0, 7), g.fill();
};
const tags = (back, cols, seed) => (g, w, h) => { ground(g, w, h, back); const n = cols.length; cols.forEach((c, k) => scrawl(g, w * (0.03 + k / n), h * (0.15 + 0.12 * (k % 3)), (w / n) * 0.8, h * 0.5, c, seed + 7 * k, 3)); };
const roll = (seed) => (g, w, h) => { ground(g, w, h, '#2c2824'), (g.fillStyle = '#191715'); for (let y = 3; y < h; y += 8) g.fillRect(0, y, w, 3); if (seed) scrawl(g, w * 0.04, h * 0.08, w * 0.92, h * 0.8, 'rgba(12,11,11,.85)', seed, 17), scrawl(g, w * 0.3, h * 0.1, w * 0.4, h * 0.3, '#24211f', seed + 5, 3); };
const oldDoor = (col, dark) => (g, w, h) => {
  ground(g, w, h, dark); for (const x of [0.04, 0.52]) { (g.fillStyle = col), g.fillRect(w * x, h * 0.02, w * 0.44, h * 0.96), (g.fillStyle = '#15191a'), g.fillRect(w * (x + 0.08), h * 0.09, w * 0.28, h * 0.42);
    (g.strokeStyle = '#6d726c'), (g.lineWidth = 2); for (let k = 0; k < 4; k++) g.beginPath(), g.arc(w * (x + 0.22), h * (0.15 + 0.1 * k), w * 0.09, 0, 7), g.stroke(); (g.strokeStyle = dark), g.strokeRect(w * (x + 0.08), h * 0.6, w * 0.28, h * 0.3); }
};
const stones = (g, w, h) => { ground(g, w, h, '#8b7a61'); const r = dice(9); for (let y = 0; y < h; y += 12) for (let x = -10 * r(); x < w; ) { const b = 14 + 22 * r(); (g.fillStyle = ['#a8926f', '#93805f', '#b7a27c', '#7d6c55'][Math.floor(r() * 4)]), g.fillRect(x + 1, y + 1, b - 2, 10), (x += b); } };
const fanlight = (g, w, h) => { ground(g, w, h, '#e6b9a6'), (g.fillStyle = '#d3a08d'), g.beginPath(), g.arc(w / 2, w / 2, w * 0.44, Math.PI, 0), g.lineTo(w * 0.94, h), g.lineTo(w * 0.06, h), g.fill(), (g.strokeStyle = '#f0d3c4'), (g.lineWidth = 3); for (let k = 0; k <= 8; k++) g.beginPath(), g.moveTo(w / 2, w * 0.5), g.lineTo(w / 2 + Math.cos((Math.PI * k) / 8) * w * 0.42, w * 0.5 - Math.sin((Math.PI * k) / 8) * w * 0.42), g.stroke(); };
const blue = plate(90, 60, '#27468c', [['ΟΔΟΣ', 0.28, 'plain', 15, '#e9edf5'], ['ΡΕΘΥΜΝΟΥ', 0.64, 'plain', 16, '#e9edf5']]);

/** An old window: [front, middle, wide, foot, top, picture, how far the frame goes above and below]. */
const old = (list, trim) => ({
  boxes: list.flatMap(([f, u, w, a, z, , over = 0.35, under = 0.35, side = 0.32]) => [[f, u - w / 2 - side, u + w / 2 + side, a - under, z + over, 0, 0.06, trim], [f, u - w / 2 - side - 0.08, u + w / 2 + side + 0.08, z + over, z + over + 0.16, 0, 0.22, trim], [f, u - w / 2 - 0.12, u + w / 2 + 0.12, a - 0.1, a, 0.06, 0.16, trim]]),
  boards: list.map(([f, u, w, a, z, pic]) => [f, u - w / 2, u + w / 2, a, z, 0.09, pic]),
});
const GRATE = [110, 90, grate], IRONDOOR = [150, 290, oldDoor('#15191a', '#0b0d0d')];
const lines = (f, u0, u1, ys, col) => ys.map((y) => [f, u0, u1, y, y + 0.04, 0, 0.025, col]);
const grates = (f, us, w, y0, y1) => us.map((u) => [f, u - w / 2, u + w / 2, y0, y1, 0.05, 'metsovou grate']);
/** A balcony on brackets, with its railing. */
const balcony = (f, u0, u1, y, deep, col) => [[f, u0, u1, y - 0.22, y, 0, deep, col], [f, u0 + 0.25, u0 + 0.5, y - 0.75, y - 0.22, 0, deep * 0.7, col], [f, u1 - 0.5, u1 - 0.25, y - 0.75, y - 0.22, 0, deep * 0.7, col]];
const IRON = 0x2b2c2e;

const CREAM = 0xf7f1df, PALE = 0xfbf8f0, GROOVE = 0xb9ac8e;
const whiteWin = old([
  ...[2.5, 4.7, 6.9].flatMap((u) => [['E', u, 1.05, 2.35, 3.95, 'metsovou green', 0.2, 0.1, 0.12], ['E', u, 1.1, 5.35, 7.6, 'metsovou green'], ['E', u, 1.1, 9.2, 11.3, 'metsovou green']]),
  ...[1, 3.1, 8.4, 12.4, 16.2].flatMap((u) => [['W', u, 1.1, 2.35, 4.05, 'metsovou green', 0.2, 0.1, 0.12], ['W', u, 1.1, 5.35, 7.6, 'metsovou green'], ['W', u, 1.1, 9.2, 11.3, 'metsovou green']]),
], PALE);
const white = {
  name: 'metsovou white', at: AT, seed: 3763, levels: 3, gf: 4.7, fh: 3.95, back: 0, first: 1, sun: true, paint: CREAM, slab: [0.2, PALE],
  floors: [], cloths: [], glows: [],
  ring: [[7.9, -23, 0], [20, -20.5, 2], [17.1, -0.8, 1], [4.65, -3.48, 1]],
  frames: { Y: { wall: 1 }, E: { wall: 2 }, W: { wall: 3 } },
  storeys: { 1: [[19.91, 'blind', { worn: 0.6 }]], 2: [[12.73, 'blind']], 3: [[19.79, 'blind']] },
  plain: [['Y', 0, null, -0.8, 4.7, 0, 0xddd3bd, 0.6], ['E', 0, null, -0.8, 4.7, 0, CREAM], ['W', 0, null, -0.8, 4.7, 0, CREAM]],
  panes: [...[5.3, 9.1].map((y) => ['E', 9.7, 10.9, y, y + 2.3, 0.08, WINDOW, 0, 2, 1])],
  boxes: [
    ...whiteWin.boxes, ['E', 0, 12.7, -0.8, 0.5, 0, 0.1, PALE], ['W', 0, 19.7, -0.8, 0.5, 0, 0.1, PALE], ['E', 0, 8.6, 1.75, 1.95, 0, 0.12, PALE], ['W', 0, 19.7, 1.75, 1.95, 0, 0.12, PALE],
    ...lines('E', 0, 12.7, [2.15, 2.6, 3.05, 3.5, 3.95, 4.4], GROOVE), ...lines('W', 0, 19.7, [2.15, 2.6, 3.05, 3.5, 3.95, 4.4], GROOVE),
    ['E', 0, 12.7, 4.65, 4.9, 0, 0.16, PALE], ['W', 0, 19.7, 4.65, 4.9, 0, 0.16, PALE], ['E', 8.5, 8.75, 0.5, 12.5, 0, 0.12, PALE],
    ['E', -1.3, 13, 12.45, 12.75, 0, 1.3, PALE], ['W', 0, 19.75, 12.47, 12.73, 0, 1.3, PALE],
    ['E', 9.3, 11.4, -0.1, 3.75, 0, 0.16, PALE], ['E', 9.3, 11.4, -0.1, 0.2, 0.16, 0.7, 0xd8d2c5],
    ...balcony('E', 3.1, 6.3, 5.15, 1, PALE), ...[2.5, 4.7, 6.9].flatMap((u) => balcony('E', u - 0.95, u + 0.95, 9.05, 0.8, PALE)), ...balcony('W', 0.1, 4.1, 5.15, 1, PALE), ...balcony('W', 0.1, 4.1, 9.05, 1, PALE),
    ['Y', 0.6, 2.6, -0.1, 2.25, 0.5, 2, 0x1f4a35], ['Y', 0.4, 2.8, 2.25, 2.5, 0.3, 2.2, 0xa04a35],
  ],
  rounds: [['E', 10.35, 0.1, 1.9, 4.15, 4.27, 0xe8dfbf, -90, 90]],
  rails: [['E', 3.15, 6.25, 5.15, 0.95, 0.95, 'ornate', IRON], ...[2.5, 4.7, 6.9].map((u) => ['E', u - 0.9, u + 0.9, 9.05, 0.95, 0.75, 'ornate', IRON]), ['W', 0.15, 4.05, 5.15, 0.95, 0.95, 'ornate', IRON], ['W', 0.15, 4.05, 9.05, 0.95, 0.95, 'ornate', IRON],
    ['E', 2.6, 3.8, 0, 0.8, 2.3, 'bars', 0x4a4438], ['E', 5.2, 6.4, 0, 0.8, 2.3, 'bars', 0x4a4438]],
  boards: [...whiteWin.boards, ...grates('E', [2.5, 4.7, 6.9], 0.85, 0.75, 1.25), ...grates('W', [1, 3.1, 8.4, 12.4, 16.2], 1.1, 0.75, 1.3), ['E', 9.65, 11.05, 0.2, 2.9, 0.18, 'metsovou iron door'],
    ['W', 0.2, 6.2, 1.97, 2.33, 0.05, 'metsovou tags pale'], ['W', 9.2, 15.2, 1.97, 2.33, 0.05, 'metsovou tags pale'], ['Y', 3, 7, 0.4, 2.4, 0.04, 'metsovou mural'], ['Y', 7.2, 13.4, -0.1, 2.9, 0.04, 'metsovou stones'], ['Y', 13.4, 19.6, -0.1, 2.9, 0.04, 'metsovou stones'],
    ['Y', 0.65, 2.55, 0.1, 2.2, 2.03, 'metsovou parking', 0.1]],
  pictures: {
    'metsovou green': [110, 200, shutter('#183429', '#0d1d16', '#12271e')], 'metsovou grate': GRATE, 'metsovou iron door': IRONDOOR,
    'metsovou tags pale': [480, 30, tags('#f7f1df', ['#2a2826', '#a5574b', '#2a2826', '#2a2826', '#35506b', '#2a2826'], 31)], 'metsovou mural': [400, 200, bubbles('#d6ccb5', '#69a88a', 5, 41)], 'metsovou stones': [440, 210, stones],
    'metsovou parking': [200, 220, (g, w, h) => { ground(g, w, h, '#1f4a35'), (g.fillStyle = '#10201a'), g.fillRect(w * 0.06, h * 0.1, w * 0.4, h * 0.36), g.fillRect(w * 0.54, h * 0.1, w * 0.4, h * 0.36), (g.fillStyle = '#e9e6dc'), g.fillRect(w * 0.12, h * 0.16, w * 0.12, h * 0.13), says(g, 'PARKING', w / 2, h * 0.62, w * 0.9, 'plain', 42, '#f0d83a', 800), says(g, '5€', w / 2, h * 0.82, w * 0.5, 'plain', 40, '#f0d83a', 800); }],
  },
  street: [['orange', 'E', 0.9, 2, 0.8], ['orange', 'E', 7.6, 2, 0.5], ['bush', 'E', 1.8, 1.9, 0.6], ['bush', 'E', 4.6, 1.9, 0.7]],
};

const YOLK = 0xf4dfa6, TRIM = 0xf3f0e8;
const yellowWin = old([
  ...[6.5, 13.4].flatMap((u) => [['M', u, 1.3, 3.1, 5.5, 'metsovou black', 0.45, 0.75], ['M', u, 1.2, 7.9, 10.2, 'metsovou black', 0.35, 0.5]]), ['M', 10.1, 1.2, 7.05, 10.2, 'metsovou black', 0.35, 0], ['M', 1, 1.1, 3.1, 5.5, 'metsovou black', 0.45, 0.75], ['M', 1, 1.1, 7.9, 10.2, 'metsovou black', 0.35, 0.5],
  ['R', 4.7, 1.3, 3.1, 5.5, 'metsovou black', 0.45, 0.75], ['R', 4.7, 1.2, 7.9, 10.2, 'metsovou black', 0.35, 0.5], ['R', 9.7, 1.2, 2.35, 5.5, 'metsovou black', 0.45, 0], ['R', 9.7, 1.2, 7.05, 10.2, 'metsovou black', 0.35, 0], ['R', 13.7, 1.2, 3.1, 5.5, 'metsovou black', 0.45, 0.75], ['R', 13.7, 1.2, 7.9, 10.2, 'metsovou black', 0.35, 0.5],
], TRIM);
const yellow = {
  name: 'metsovou yellow', at: AT, seed: 3232, levels: 3, gf: 2.2, fh: 4.8, back: 0, first: 1, sun: true, paint: YOLK, slab: [0.2, TRIM],
  floors: [], cloths: [], glows: [],
  ring: [[-0.5, 19.4, 1], [2.6, 4.1, 1], [18.6, 7.1, 0], [17, 16.4, 2], [13.1, 15.6, 2], [12.3, 19, 2], [8.8, 18.2, 2], [8.2, 21.2, 0]],
  frames: { R: { wall: 0 }, M: { wall: 1 } },
  storeys: { 0: [[15.61, 'blind']], 1: [[16.28, 'blind']] },
  plain: [['R', 0, null, -0.8, 2.2, 0, YOLK, 0.3], ['M', 0, null, -0.8, 2.2, 0, YOLK, 0.3]],
  boxes: [
    ...yellowWin.boxes, ['R', 0, 15.6, -0.8, 0.35, 0, 0.1, TRIM], ['M', 0, 9, -0.8, 0.35, 0, 0.1, TRIM], ['M', 11.2, 16.28, -0.8, 0.35, 0, 0.1, TRIM], ['R', 0, 15.6, 2.05, 2.3, 0, 0.14, TRIM], ['M', 0, 9, 2.05, 2.3, 0, 0.14, TRIM], ['M', 11.2, 16.28, 2.05, 2.3, 0, 0.14, TRIM],
    ['R', 0, 15.6, 6.85, 7.02, 0, 0.12, TRIM], ['M', 0, 16.28, 6.85, 7.02, 0, 0.12, TRIM], ['R', 0, 15.6, 10.9, 11.8, 0, 0.1, TRIM], ['M', 0, 16.28, 10.9, 11.8, 0, 0.1, TRIM], ['R', -0.7, 15.6, 11.75, 12.05, 0, 0.7, TRIM], ['M', 0, 16.26, 11.77, 12.03, 0, 0.7, TRIM],
    ['M', 9, 11.2, -0.1, 5.75, 0, 0.12, TRIM], ['M', 8.85, 11.35, 3.75, 3.95, 0.12, 0.45, TRIM], ['M', 9.2, 11, -0.1, 0.25, 0.12, 0.6, 0xd2ccbf], ['M', 9.5, 10.35, 3.97, 4.6, 0.15, 0.5, 0xe2e0da],
    ...balcony('M', 8.4, 11.8, 7.02, 1.1, TRIM), ...balcony('R', 8.3, 11.1, 7.02, 1, TRIM), ['R', 8.8, 10.6, 2.2, 2.34, 0, 0.45, TRIM], ['M', 3.85, 3.98, 0.3, 11, 0, 0.14, 0xd9bf83],
  ],
  rails: [['M', 8.45, 11.75, 7.02, 0.95, 1.05, 'ornate', IRON], ['R', 8.35, 11.05, 7.02, 0.95, 0.95, 'ornate', IRON], ['R', 8.85, 10.55, 2.34, 0.95, 0.42, 'ornate', IRON]],
  panes: [['M', 9.6, 10.75, 4, 5.3, 0.14, WINDOW, 0, 1, 1], ['M', 2.75, 3.2, 3.6, 5, 0.05, WINDOW, 0, 1, 1], ['M', 2.75, 3.2, 8.3, 9.7, 0.05, WINDOW, 0, 1, 2]],
  boards: [...yellowWin.boards, ...grates('M', [6.5, 13.4], 1.35, 0.4, 1.85), ...grates('R', [4.7, 13.7], 1.3, 0.4, 1.85), ['M', 9.35, 10.85, 0.25, 3.25, 0.14, 'metsovou iron door'],
    ['M', 14.15, 16.2, 0.4, 2, 0.05, 'metsovou yolk 3'], ['M', 11.3, 12.65, 0.4, 2, 0.05, 'metsovou yolk 2'], ['M', 7.3, 8.9, 0.4, 2, 0.05, 'metsovou grey'], ['M', 4.05, 5.75, 0.4, 2, 0.05, 'metsovou grey'],
    ['M', 11.3, 12.35, 2.4, 3, 0.05, 'metsovou lilac'], ['M', 7.6, 8.9, 2.4, 2.9, 0.05, 'metsovou ink'], ['R', 0.9, 2.2, 2.4, 3.3, 0.05, 'metsovou mint'], ['R', 0.6, 1.9, 0.5, 1.8, 0.05, 'metsovou ink'], ['R', 1.1, 1.85, 3.55, 4.05, 0.06, 'metsovou plate']],
  pictures: {
    'metsovou grate': GRATE, 'metsovou iron door': IRONDOOR, 'metsovou black': [120, 220, shutter('#33363a', '#1c1e20', '#26282b')], 'metsovou yolk 3': [230, 180, bubbles('#2a2618', '#ecd021', 3, 51)], 'metsovou yolk 2': [150, 180, bubbles('#2a2618', '#ecd021', 2, 63)], 'metsovou grey': [170, 170, bubbles('#b7ab90', '#a9a59b', 2, 77)],
    'metsovou lilac': [120, 68, tags('#e6cf95', ['#7f62a6', '#7f62a6'], 87)], 'metsovou ink': [130, 60, tags('#e6cf95', ['#25211d', '#25211d'], 91)], 'metsovou mint': [130, 90, (g, w, h) => { ground(g, w, h, '#e6cf95'), scrawl(g, 8, 6, w - 20, h * 0.36, '#4fb98f', 17, 4), scrawl(g, 14, h * 0.5, w - 30, h * 0.42, '#25211d', 23, 5); }], 'metsovou plate': blue,
  },
  street: [['clear', 'R', 7.5, 1.5, 7, 'stuff'], ['clear', 'R', 7.5, 1.5, 7, 'fence'], ['orange', 'M', 7.9, 0.75, 0.6], ['mulberry', 'M', 15.3, 0.7, 1]],
};

const SAND = 0xf0e5c4, CHALK = 0xf0ece2, OLIVE = 'metsovou olive';
const oldWin = old([
  ['N', 2.3, 1.2, 3, 5.5, OLIVE, 0.45, 0.75], ['N', 6, 1.25, 2.3, 5.5, OLIVE, 0.45, 0], ['N', 9.7, 1.25, 2.3, 5.5, OLIVE, 0.45, 0], ['N', 13.4, 1.2, 3, 5.5, OLIVE, 0.45, 0.75], ['N', 2.3, 1.1, 7.4, 9.5, OLIVE], ...[6, 7.9, 9.8].map((u) => ['N', u, 1.05, 6.7, 9.5, OLIVE, 0.35, 0]), ['N', 13.4, 1.1, 7.4, 9.5, OLIVE],
  ...[2.4, 7.3, 12.2].flatMap((u) => [['B', u, 1.2, 3, 5.5, OLIVE, 0.45, 0.75], ['B', u, 1.1, 7.4, 9.5, OLIVE]]),
], CHALK);
const sand = {
  name: 'metsovou sand', at: AT, seed: 22649, levels: 3, gf: 2.1, fh: 4.4, back: 0, first: 1, sun: true, paint: SAND, slab: [0.2, CHALK],
  floors: [], cloths: [], glows: [],
  ring: [[-18.1, -15.5, 2], [-16.3, -15.2, 2], [-14.2, -25.6, 2], [-2.9, -23.3, 2], [-3.2, -21.5, 2], [-0.3, -20.9, 1], [-3.3, -6.5, 1], [-19.3, -9.7, 0]],
  frames: { B: { wall: 5 }, N: { wall: 6 } },
  storeys: { 5: [[14.71, 'blind']], 6: [[16.32, 'blind']] },
  panes: [],
  plain: [['B', 0, null, -0.8, 2.1, 0, 0xddd8cb, 0.4], ['N', 0, null, -0.8, 2.1, 0, 0xddd8cb, 0.4]],
  boxes: [
    ...oldWin.boxes, ...lines('N', 0, 16.3, [0.5, 0.9, 1.3, 1.7], 0xa9a496), ...lines('B', 0, 14.7, [0.5, 0.9, 1.3, 1.7], 0xa9a496),
    ['N', 0, 16.32, 2, 2.22, 0, 0.18, CHALK], ['B', 0, 14.7, 2, 2.22, 0, 0.18, CHALK], ['N', 0, 16.32, 6.3, 6.5, 0, 0.2, CHALK], ['B', 0, 14.7, 6.3, 6.5, 0, 0.2, CHALK],
    ['N', 15.6, 16.32, 2.22, 10.7, 0, 0.08, CHALK], ['B', 0, 0.7, 2.22, 10.7, 0, 0.08, CHALK], ['N', 3.85, 3.97, 0.3, 10.7, 0, 0.13, CHALK], ['N', 11.8, 11.92, 0.3, 10.7, 0, 0.13, CHALK],
    ['N', 0, 17.1, 10.75, 11, 0, 0.8, CHALK], ['B', 0, 14.7, 10.77, 10.98, 0, 0.8, CHALK], ['N', 0, 16.3, 11, 11.3, -0.3, 0.3, CHALK], ['B', 0, 14.7, 11, 11.28, -0.3, 0.3, CHALK],
    ...[0.6, 3.2, 5, 6.9, 8.8, 10.7, 12.3, 14.6].map((u) => ['N', u, u + 0.22, 10.35, 10.75, 0, 0.6, CHALK]), ...[1.2, 4, 6.8, 9.6, 12.4].map((u) => ['B', u, u + 0.22, 10.35, 10.75, 0, 0.6, CHALK]),
    ...balcony('N', 4.6, 11.4, 6.68, 1.1, CHALK), ['N', 7.8, 8.05, 5.93, 6.46, 0, 0.75, CHALK], ['N', 5.1, 6.9, 2.1, 2.28, 0.18, 0.45, CHALK], ['N', 8.8, 10.6, 2.1, 2.28, 0.18, 0.5, 0x55524c], ['N', 11.95, 12.75, 2.5, 3.1, 0, 0.4, 0xdedcd5],
  ],
  rails: [['N', 4.65, 11.35, 6.68, 0.95, 1.05, 'ornate', IRON], ['N', 5.15, 6.85, 2.28, 0.95, 0.42, 'ornate', IRON], ['N', 8.85, 10.55, 2.28, 0.95, 0.47, 'ornate', IRON]],
  boards: [...oldWin.boards, ...grates('N', [2.3, 6, 13.4], 1.3, 0.55, 1.75), ...grates('B', [2.4, 7.3, 12.2], 1.3, 0.55, 1.75), ['N', 9.1, 10.3, -0.05, 1.95, 0.05, 'metsovou low door'], ['N', 6.8, 8.95, 0.4, 1.9, 0.05, 'metsovou scribbles'], ['N', 10.45, 11.75, 0.4, 1.9, 0.05, 'metsovou scribbles 2'], ['N', 14.3, 15.6, 0.3, 1.8, 0.05, 'metsovou round'], ['N', 14.35, 15.55, 2.5, 3.9, 0.05, 'metsovou thin']],
  pictures: {
    'metsovou grate': GRATE, 'metsovou olive': [120, 250, shutter('#8b9272', '#626a50', '#747b5e')], 'metsovou low door': [120, 200, oldDoor('#3c4a38', '#262f24')], 'metsovou scribbles': [215, 150, (g, w, h) => { ground(g, w, h, '#ddd8cb'), scrawl(g, 8, 6, w * 0.6, 30, '#5a86a0', 5, 3), scrawl(g, 12, 50, w * 0.7, 30, '#2b2a28', 15, 3), scrawl(g, 8, 90, w * 0.9, 50, '#2b2a28', 25, 4); }],
    'metsovou scribbles 2': [130, 150, (g, w, h) => { ground(g, w, h, '#ddd8cb'), scrawl(g, 8, 8, w * 0.8, 34, '#b9413c', 6, 2), scrawl(g, 8, 48, w * 0.8, 34, '#2b2a28', 16, 3), scrawl(g, 8, 96, w * 0.85, 44, '#c23a78', 26, 7); }],
    'metsovou round': [130, 150, (g, w, h) => { ground(g, w, h, '#ddd8cb'), (g.fillStyle = '#27406f'), g.beginPath(), g.arc(w / 2, h / 2, w * 0.46, 0, 7), g.fill(), scrawl(g, w * 0.2, h * 0.25, w * 0.6, h * 0.24, '#e8e8ea', 8, 5), scrawl(g, w * 0.2, h * 0.52, w * 0.6, h * 0.24, '#e8e8ea', 18, 5); }],
    'metsovou thin': [120, 140, (g, w, h) => { ground(g, w, h, '#f0e5c4'); for (let k = 0; k < 3; k++) scrawl(g, 8, 6 + 46 * k, w * 0.84, 36, '#6d6a62', 33 + k, 2); }],
  },
  street: [['orange', 'N', 0.6, 1.4, 1], ['bush', 'B', 0.6, 0.9, 0.9], ['cabinet', 'N', 15.9, 0.5]],
};

const CONCRETE = 0xcfc4ac, PIER = 0x8f897f, DARK = 0x3a4149;
const bays = [[0.45, 3.45], [3.75, 6.95], [7.25, 10.45], [10.75, 14]];
const block = {
  name: 'metsovou block', at: AT, seed: 22622, levels: 6, gf: 5.3, fh: 3.1, back: 1, first: 1, sun: true, paint: CONCRETE, slab: [0.42, 0xd8cfba], flats: { rail: 'wall', iron: DARK, cloth: false },
  floors: [], cloths: [], glows: [],
  ring: [[-22.9, -0.9, 1], [-4.5, 2.8, 1], [-7, 15.4, 0], [-18, 13.2, 2], [-17.7, 11.6, 2], [-25.2, 10.2, 0]],
  frames: { S: { wall: 0 }, T: { wall: 1 } },
  storeys: { 0: [[0.5, 'blind'], [6.6, 'flats'], [12.7, 'flats'], [18.77, 'flats']], 1: [[0.6, 'blind'], [8.2, 'flats'], [12.85, 'blind']] },
  plain: [['S', 0, null, -0.8, 5.3, 0, 0xb9af9b], ['T', 0, null, -0.8, 5.3, 0, 0xb9af9b]],
  panes: [
    ...bays.map(([a, z]) => ['S', a + 0.1, z - 0.1, 3.3, 4.7, 0.05, BIG, OFFICE, 2]), ['T', 4.55, 7.9, 3.3, 4.7, 0.05, BIG, OFFICE, 2], ['T', 8.85, 12.2, 3.3, 4.7, 0.05, BIG, OFFICE, 2], ['T', 0.5, 3.8, 0, 2.7, 0.05, DOOR], ['T', 0.5, 3.8, 3, 4.9, 0.05, BIG, SMALL],
    ...[0, 1, 2, 3].map((k) => ['T', 9.6, 11, 5.4 + 3.1 * k, 7.9 + 3.1 * k, 0.05, WINDOW, 0, 1, k + 1]),
  ],
  boxes: [
    ...[0, 3.45, 6.95, 10.45, 14].map((u) => ['S', u, u + 0.3, -0.8, 5.3, 0, 0.14, PIER]), ['S', 0.3, 14, 2.62, 3.1, 0, 0.1, CONCRETE], ['S', 14.3, 18.77, 4.9, 5.3, 0, 0.1, CONCRETE],
    ...[[0, 0.35], [3.95, 4.4], [8, 8.7], [12.35, 12.85]].map(([a, z]) => ['T', a, z, -0.8, 5.3, 0, 0.14, PIER]), ['T', 4.4, 12.35, 2.62, 3.1, 0, 0.1, CONCRETE], ['T', 0.35, 3.95, 2.72, 2.9, 0, 0.1, 0x8a8a86],
    ...[0, 1, 2, 3].map((k) => ['T', 9.4, 11.2, 5.35 + 3.1 * k, 6.25 + 3.1 * k, 0.08, 0.2, DARK]), ...[4.3, 7.6, 8.6, 13].map((u) => ['S', u, u + 0.85, 2.95, 3.5, 0.1, 0.45, 0xd9d6cc]), ['T', 5.4, 6.2, 2.95, 3.5, 0.1, 0.45, 0xd9d6cc],
  ],
  hedges: [['S', 7.5, 12, 11.5, 1]],
  boards: [...bays.map(([a, z], k) => ['S', a, z, 0, 2.6, 0.06, `metsovou roll ${k}`]), ['T', 4.4, 8, 0, 2.6, 0.06, 'metsovou roll 3'], ['T', 8.7, 12.35, 0, 2.6, 0.06, 'metsovou roll 2'], ['S', 14.4, 16.6, 0, 4.9, 0.06, 'metsovou sheet'], ['S', 16.8, 18.4, 0, 2.7, 0.06, 'metsovou sheet']],
  pictures: { 'metsovou roll 0': [300, 230, roll(3)], 'metsovou roll 1': [300, 230, roll(14)], 'metsovou roll 2': [300, 230, roll(29)], 'metsovou roll 3': [200, 160, roll(0)], 'metsovou sheet': [120, 240, (g, w, h) => { ground(g, w, h, '#4a4641'), (g.fillStyle = '#35322e'); for (let x = 3; x < w; x += 9) g.fillRect(x, 0, 4, h); g.fillRect(0, h * 0.48, w, 8); }] },
  street: [['cabinet', 'S', 1.1, 0.5], ['basket', 'S', 0.3, 1]],
};

const PINK = 0xe6b9a6, BLUSH = 0xecc9b8, ICE = 'metsovou ice';
const pinkWin = old([[3.5, 1], [6.3, 1], [8.3, 0.95]].flatMap(([u, w]) => [['P', u, w, 2.95, 5.3, ICE, 0.35, 0.65, 0.2], ['P', u, w, 7.7, 9.9, ICE, 0.3, 0.2, 0.2]]).concat([['P', 1.3, 1, 7.7, 9.9, ICE, 0.3, 0.2, 0.2]]), BLUSH);
const pink = {
  name: 'metsovou pink', at: AT, seed: 3231, levels: 3, gf: 2.1, fh: 5, back: 0, first: 1, sun: true, paint: PINK, slab: [0.2, BLUSH],
  floors: [], cloths: [], glows: [],
  ring: [[-2.4, 28.5, 1], [-0.5, 19.4, 0], [9.3, 21.5, 2], [9.5, 20.7, 2], [13.9, 21.7, 2], [11.7, 31.6, 0]],
  frames: { P: { wall: 0 } },
  storeys: { 0: [[9.3, 'blind']] },
  panes: [],
  plain: [['P', 0, null, -0.8, 2.1, 0, PINK]],
  boxes: [
    ...pinkWin.boxes, ...lines('P', 2.4, 9.29, [0.55, 0.95, 1.35, 1.75], 0xc89a88), ['P', 2.4, 9.29, 2, 2.2, 0, 0.16, BLUSH], ['P', 0, 9.29, 6.3, 6.5, 0, 0.2, BLUSH], ['P', 0, 9.29, 11.95, 12.2, 0, 0.9, BLUSH], ['P', 0, 9.29, 10.5, 10.7, 0, 0.18, BLUSH],
    ...[0.7, 2.6, 4.5, 6.4, 8.3].map((u) => ['P', u, u + 0.2, 11.3, 11.95, 0, 0.6, BLUSH]), ['P', 0.4, 2.3, -0.1, 5.5, 0, 0.12, BLUSH], ['P', 0.2, 2.45, 5.5, 5.75, 0, 0.35, BLUSH], ['P', 0.2, 2.4, -0.1, 0.35, 0.12, 0.7, 0xd8cdbd],
    ...balcony('P', 1.4, 7.4, 7.3, 1.1, BLUSH), ['P', 4.3, 4.55, 6.55, 7.08, 0, 0.75, BLUSH], ['P', 7.6, 9, 1.92, 1.99, 0, 0.6, 0xc9c1b4],
  ],
  rails: [['P', 1.45, 7.35, 7.3, 0.95, 1.05, 'ornate', IRON]],
  boards: [...pinkWin.boards, ['P', 0.8, 1.9, 0.35, 4.6, 0.14, 'metsovou ice door'], ['P', 4.45, 5.4, 2.95, 5.4, 0.04, 'metsovou niche'], ['P', 4.45, 5.4, 7.7, 10, 0.04, 'metsovou niche'], ['P', 3.05, 3.95, 0.75, 1.7, 0.05, ICE], ['P', 7.95, 8.65, 0, 1.75, 0.05, 'metsovou ice door']],
  pictures: { 'metsovou ice': [110, 220, shutter('#bccacb', '#93a4a7', '#a5b5b8', 3)], 'metsovou ice door': [110, 300, oldDoor('#b9cacd', '#94a8ac')], 'metsovou niche': [95, 230, fanlight] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_20': { 3763: white, 3232: yellow, 22649: sand, 22622: block, 3231: pink } };
