// Θεόδωρου Δηληγιάννη with Νισύρου, by Larissa station. Measured on Mapillary 129411973051472, 3108522432795330, 419180926721681, 513598840376670, 3155433768034245, 123001706979007, 1492532194496690 and 1240387866789293 (all February 2022).
// The front of the hotel is shorter than on the map: its north end is a wall that stands back behind the parking lot.
import { BIG, DOOR, OFFICE, WINDOW, film, ground, plate, says } from './draw.js';

const AT = [-1294, -1467];
const slats = (g, x, y, w, h, col, dark, step) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let k = y + 2; k < y + h; k += step) g.fillRect(x, k, w, 2); };
const roller = (col, dark, step = 7) => (g, w, h) => slats(g, 0, 0, w, h, col, dark, step);
const scrawl = (g, x, y, w, h, col, line, n = 5) => {
  (g.strokeStyle = col), (g.lineWidth = line), (g.lineJoin = g.lineCap = 'round'); const a = w / n, wob = (k) => ((k * 37) % 11) / 11;
  for (let k = 0; k < n; k++) { const l = x + a * k, t = y + h * 0.25 * wob(k + 1), b = y + h * (1 - 0.2 * wob(k + 4)); g.beginPath(), g.moveTo(l + a * 0.1, b), g.bezierCurveTo(l - a * 0.1, t, l + a * (0.5 + wob(k)), t - h * 0.1, l + a * 0.75, t + h * 0.3), g.bezierCurveTo(l + a * 0.3, t + h * 0.5, l + a * 1.3, t + h * 0.4, l + a * 0.9, b), g.lineTo(l + a * (0.35 + 0.2 * wob(k + 2)), b - h * 0.12), g.closePath(), g.stroke(); }
};

/** Two narrow leaves with curtains behind and a light above them. */
const leaves = (frame, glass) => (g, w, h) => {
  ground(g, w, h, frame);
  for (const x of [0.09, 0.54]) for (const [y, t] of [[0.04, 0.2], [0.28, 0.67]]) (g.fillStyle = '#39434a'), g.fillRect(w * x, h * y, w * 0.37, h * t), (g.fillStyle = glass), g.fillRect(w * (x + (x < 0.5 ? 0 : 0.12)), h * y, w * 0.25, h * t);
};

const PEACH = 0xe3d2b4, PALE = 0xece4d4, RUST = 0x857060, WOOD = 0x8f6048, IRON = 0x5c4a40;
const opening = (curtain) => (g, w, h) => {
  ground(g, w, h, '#7a5136'), slats(g, w * 0.06, h * 0.02, w * 0.88, h * 0.26, '#86593d', '#553725', 6);
  for (const x of [0.07, 0.53]) {
    (g.fillStyle = curtain ? '#b9c1c0' : '#3b2c22'), g.fillRect(w * x, h * 0.31, w * 0.4, h * 0.6);
    if (curtain) { (g.fillStyle = 'rgba(90,105,110,.35)'); for (let k = 0; k < 5; k++) g.fillRect(w * (x + 0.03 + 0.08 * k), h * 0.31, w * 0.025, h * 0.6); }
  }
};
function fringe(g, w, h) { // the iron lace that hangs from the edge of the canopy
  ground(g, w, h, '#9a8370'), (g.fillStyle = '#66503f'), g.fillRect(0, 0, w, h * 0.12), g.fillRect(0, h * 0.86, w, h * 0.14);
  for (let x = 0; x < w; x += 20) (g.fillStyle = '#5a3a2a'), g.fillRect(x + 4, h * 0.26, 11, h * 0.42), (g.fillStyle = '#c4ae98'), g.fillRect(x + 7, h * 0.4, 5, h * 0.14);
}
function oval(g, w, h) {
  ground(g, w, h, '#5a3a26'), (g.fillStyle = '#e9dfb8'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.48, h * 0.46, 0, 0, 7), g.fill();
  says(g, 'HOTEL', w / 2, h * 0.3, w * 0.5, 'plain', h * 0.2, '#5d6b34'), says(g, 'OLYMPOS', w / 2, h * 0.58, w * 0.78, 'slab', h * 0.3, '#7b3526');
}
function roofSign(g, w, h) {
  ground(g, w, h, '#e3d2b4'), (g.strokeStyle = '#9a4a34'), (g.lineWidth = 4);
  for (const [text, x] of [['HOTEL', 0.25], ['OLYMPOS', 0.75]]) g.strokeRect(w * (x - 0.235), h * 0.08, w * 0.47, h * 0.84), says(g, text, w * x, h * 0.54, w * 0.42, 'plain', h * 0.72, '#9a4a34', 800);
}
const up = [5.6, 9.15, 12.7], cols = [4.95, 7.4, 10], side = [3.6, 6.2, 8.65, 11.25, 13.8];
const every = [...cols.map((c) => ['N', c]), ...side.map((c) => ['S', c])];
const hotel = {
  name: 'diligianni-nisyrou olympos', at: AT, seed: 26861, levels: 5, gf: 5.6, fh: 3.55, back: 0, first: 1, paint: PEACH, slab: [0.2, PALE],
  ring: [[24.2, 2, 1], [8.7, -1.5, 1], [11.46, -13.46, 2], [15.35, -12.56, 2], [15.9, -14.92, 2], [27.5, -12.3, 0]],
  frames: { S: { wall: 0 }, N: { wall: 1 }, K: { wall: 2 }, R: { wall: 3 }, P: { wall: 4 } },
  storeys: { 0: [[15.89, 'blind']], 1: [[12.27, 'blind']], 2: [[3.99, 'blind', { worn: 0.4 }]], 3: [[2.42, 'blind', { worn: 0.4 }]], 4: [[11.89, 'blind', { worn: 0.5 }]] },
  plain: [['S', 0, null, -0.8, 5.6, 0, 0xdcc8a8, 0.3], ['N', 0, null, -0.8, 5.6, 0, 0xe0ceb0, 0.2], ['K', 0, null, -0.8, 5.6, 0, 0xb9a88e, 0.4], ['R', 0, null, -0.8, 5.6, 0, 0xa99c88, 0.4], ['P', 0, null, -0.8, 5.6, 0, 0xa99c88, 0.5]],
  panes: [],
  boxes: [
    ['N', 0, 3, 5.6, 16, 0, 0.55, PEACH], ...up.flatMap((y) => [['N', 0.9, 2.5, y + 0.88, y + 1.03, 0.55, 0.68, PALE], ['N', -0.05, 3.05, y + 3.3, y + 3.42, 0.5, 0.65, PALE]]),
    ...every.flatMap(([f, c]) => [
      [f, c - 0.8, c - 0.56, 5.6, 15.9, 0, 0.08, PALE], [f, c + 0.56, c + 0.8, 5.6, 15.9, 0, 0.08, PALE],
      ...up.flatMap((y) => [[f, c - 0.55, c + 0.55, y + 2.27, y + 2.85, 0, 0.09, WOOD], [f, c - 0.8, c + 0.8, y - 0.16, y + 0.02, 0, 0.6, PALE]]),
      [f, c - 0.55, c + 0.55, 18.12, 18.6, 0, 0.09, WOOD], [f, c - 1.15, c - 1, 15.4, 15.98, 0, 0.7, PALE], [f, c + 1, c + 1.15, 15.4, 15.98, 0, 0.7, PALE]]),
    ['N', 1.6, 2.7, 18.12, 18.6, 0, 0.09, WOOD],
    ['N', -0.2, 12.27, 16, 16.24, 0, 1, PALE], ['N', -0.2, 3.3, 16.01, 16.23, 1, 1.5, PALE], ['S', -1, 15.88, 16, 16.24, 0, 1, PALE],
    ['N', 0, 12.27, 19.5, 19.8, 0, 0.45, PALE], ['S', -0.45, 15.88, 19.5, 19.8, 0, 0.45, PALE], ['N', 0, 12.27, 19.8, 20.75, -0.3, 0, PEACH], ['S', 0, 15.88, 19.8, 20.75, -0.3, 0, PEACH],
    ...[0, 3.1, 9.1, 11.6].map((u) => ['N', u, u + 0.6, 20.75, 20.95, -0.3, 0.03, PEACH]),
    ['N', -1, 12.27, 5, 5.35, 0, 2, RUST], ['S', 0, 15.88, 5, 5.35, 0, 2, RUST],
    ...[0.1, 3.1, 6, 8.5, 11.4].map((u) => ['N', u, u + 0.65, -0.8, 5, 0, 0.14, 0xe6d6bb]), ...[0.2, 1.9, 4.6, 7.1, 9.6, 12.3, 15.1].map((u) => ['S', u, u + 0.7, -0.8, 5, 0, 0.14, 0xe2cfb0]),
    ...[0.05, 3.05, 5.95, 8.45, 11.35].flatMap((u) => [['N', u, u + 0.75, 1.55, 1.72, 0, 0.2, PALE], ['N', u + 0.34, u + 0.4, 4.86, 5, 0, 1.6, IRON], ['N', u + 0.34, u + 0.4, 4.55, 4.86, 0.5, 0.62, IRON], ['N', u + 0.34, u + 0.4, 4.1, 4.55, 0.24, 0.34, IRON], ['N', u + 0.34, u + 0.4, 3.6, 5, 0.14, 0.2, IRON]]),
    ...[0.15, 1.85, 4.55, 7.05, 9.55, 12.25, 15.05].flatMap((u) => [['S', u, u + 0.8, 1.55, 1.72, 0, 0.2, PALE], ['S', u + 0.36, u + 0.42, 4.86, 5, 0, 1.6, IRON], ['S', u + 0.36, u + 0.42, 4.55, 4.86, 0.5, 0.62, IRON], ['S', u + 0.36, u + 0.42, 4.1, 4.55, 0.24, 0.34, IRON], ['S', u + 0.36, u + 0.42, 3.6, 5, 0.14, 0.2, IRON]]),
    ['S', 2, 2.8, 3.1, 3.65, 0.14, 0.5, 0xdadad4], ['S', 11.5, 12.2, 2.5, 3, 0.05, 0.42, 0xd2d2cc],
  ],
  rounds: [['S', 0, 0, 2, 5, 5.35, RUST, -90, 0]],
  rails: [...every.flatMap(([f, c]) => up.map((y) => [f, c - 0.78, c + 0.78, y + 0.02, 0.95, 0.56, 'ornate', RUST])), ['N', 3.3, 13.2, 16.24, 0.9, 0.95, 'ornate', RUST], ['N', -0.15, 3.3, 16.24, 0.9, 1.45, 'ornate', RUST], ['S', -0.95, 15.8, 16.24, 0.9, 0.95, 'ornate', RUST],
    ['S', 1.2, 2.8, 0, 0.75, 1.75, 'bars', 0x7d5440], ['S', 5, 6.6, 0, 0.75, 1.75, 'bars', 0x7d5440]],
  boards: [
    // a pane of the game keeps a frame of wall round its window, which makes these narrow ones far too small
    ...every.flatMap(([f, c], n) => [...up.map((y, k) => [f, c - 0.55, c + 0.55, y + 0.03, y + 2.27, 0.05, 'french', (n * 3 + k) % 5 ? 0 : 0.12]), [f, c - 0.55, c + 0.55, 16.26, 18.12, 0.05, 'french', n % 4 ? 0 : 0.12]]), ['N', 1.6, 2.7, 16.26, 18.12, 0.05, 'french'],
    ...up.map((y) => ['N', 1.1, 2.3, y + 1.04, y + 3.1, 0.6, 'french']),
    ['N', 4.1, 5.5, 0, 4.1, 0.05, 'glazed'], ['N', 6.7, 8.2, 0, 4.1, 0.05, 'glazed'], ['N', 9.3, 10.7, 0.8, 4.1, 0.05, 'glazed'], ['N', 1, 2.7, 0, 4.1, 0.05, 'entry'], ['N', 1.25, 2.6, 3, 3.8, 0.9, 'oval', 0.35],
    ['S', 2.9, 4.3, 0, 4.1, 0.05, 'glazed'], ['S', 5.6, 6.8, 0, 4.1, 0.05, 'slats'], ['S', 7.9, 9.4, 0, 4.1, 0.05, 'slats'], ['S', 10.5, 12.1, 0, 3.6, 0.05, 'slats'], ['S', 13.2, 14.8, 0, 3.6, 0.05, 'slats'],
    ...[0, 1, 2, 3].map((k) => ['N', -1 + 3.3175 * k, 2.3175 + 3.3175 * k, 4.85, 5.4, 2.03, 'fringe']), ...[0, 1, 2, 3, 4].map((k) => ['S', 3.176 * k, 3.176 * (k + 1), 4.85, 5.4, 2.03, 'fringe']),
    ['N', 3.55, 8.8, 19.88, 20.7, 0.03, 'roof', 0.05],
  ],
  pictures: { french: [90, 184, leaves('#6d4735', '#8d9799')], glazed: [150, 410, opening(true)], entry: [150, 370, opening(false)], slats: [130, 360, roller('#a08468', '#6e5742', 8)], fringe: [330, 55, fringe], oval: [176, 104, oval], roof: [440, 68, roofSign] },
  street: [['mulberry', 'N', -0.3, 3, 0.7], ['mulberry', 'N', 3.3, 3, 0.75], ['mulberry', 'N', 6.75, 3, 0.75],
    ...[-1, 3, 7, 11].flatMap((u) => [['clear', 'N', u, 12.9, 3.2], ['clear', 'N', u, 17, 3, 'tree']]), ...[0, 4, 8].flatMap((u) => [['planter', 'N', u, 12.9], ['palm', 'N', u, 12.9, 0.25]])],
  glows: [['N', 1.9, 1.2, 3, 2.4, 1.8, 1.2]],
};

const CHALK = 0xe9e7e0, BLUE = 0x2f6f9c, TILE = 0x7d5548, CREAM = 0xdfd4be;
function sunset(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#d9c3d3'), f.addColorStop(0.45, '#e4e6e0'), f.addColorStop(0.72, '#e8c9ab'), f.addColorStop(1, '#5c5a5c'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
for (let k = 0; k < 16; k++) { const x = w * (0.03 + 0.063 * k), y = h * (0.97 - 0.05 * ((k * 5) % 3) - (k > 9 ? 0.12 : 0)), a = h * 0.2, d = g.createRadialGradient(x, y, 2, x, y, a); d.addColorStop(0, 'rgba(45,42,46,.6)'), d.addColorStop(1, 'rgba(45,42,46,0)'), (g.fillStyle = d), g.fillRect(x - a, y - a, 2 * a, 2 * a); }
}
const shutters = (g, w, h) => { ground(g, w, h, '#2a5f86'); for (const x of [0.05, 0.53]) slats(g, w * x, h * 0.04, w * 0.42, h * 0.92, '#3f82ad', '#275a7e', 6); };
const steps = [0, 1, 2, 3, 4];
const church = {
  name: 'diligianni-nisyrou church', at: AT, seed: 26877, levels: 2, gf: 4.2, fh: 3.9, back: 0, first: 1, paint: CHALK, slab: [0.2, CHALK],
  ring: [[5.6, 15.9, 1], [7.8, 5.2, 1], [33, 10.4, 2], [30.8, 21.1, 0]],
  frames: { C: { wall: 0 }, G: { wall: 1 }, E: { wall: 2 } },
  storeys: { 0: [[10.92, 'blind']], 1: [[25.73, 'blind', { tint: CREAM }]], 2: [[10.92, 'blind', { worn: 0.95 }]] },
  plain: [['C', 0, null, -0.8, 4.2, 0, CHALK, 0.15], ['G', 0, null, -0.8, 4.2, 0, CREAM, 0.2], ['E', 0, null, -0.8, 4.2, 0, 0x8d7a62, 0.95]],
  panes: [],
  boxes: [
    ['C', -0.12, 10.9, 4.1, 4.32, 0, 0.18, 0xd9d8d2], ['G', 0, 25.85, 4.11, 4.31, 0, 0.12, 0xd6cab2], ['C', -0.1, 0.75, -0.8, 8, 0, 0.09, 0xf0efea], ['C', 10.3, 10.88, -0.8, 8, 0, 0.09, 0xf0efea], ['G', 25, 25.8, -0.8, 8, 0, 0.09, 0xe6dcc8],
    ...[[1.2, 2.1, 4.9], [3.75, 4.75, 4.4], [6.3, 7.2, 4.9], [8.8, 9.7, 4.9]].flatMap(([a, z, y]) => [['C', a - 0.16, a, y, 7.05, 0, 0.1, 0xf4f3ee], ['C', z, z + 0.16, y, 7.05, 0, 0.1, 0xf4f3ee], ['C', a - 0.16, z + 0.16, 6.92, 7.12, 0, 0.13, 0xf4f3ee], ['C', a + 0.02, a + 0.22, y, 6.9, 0.05, 0.1, BLUE], ['C', z - 0.22, z - 0.02, y, 6.9, 0.05, 0.1, BLUE]]),
    ['C', 3, 5.7, 4.22, 4.38, 0, 0.85, 0xe4e3dd], ['C', 3.2, 4, 4.4, 5.3, 0.2, 0.6, 0xcfd0ca], ['C', 4.6, 5.4, 4.4, 5.3, 0.2, 0.6, 0xcfd0ca],
    ...steps.map((k) => ['C', 0.75 * k - 0.35, 11.24 - 0.75 * k, 8.1 + 0.27 * k, 8.37 + 0.27 * k, -25.6 + 0.75 * k, 0.4 - 0.75 * k, TILE]),
  ],
  rails: [['C', 3.02, 5.68, 4.38, 0.95, 0.82, 'ornate', 0x2d2b2a], ['C', 0.4, 6.6, -0.1, 0.95, 3.2, 'bars', 0x3d3a36]],
  boards: [['C', 1.6, 7.6, 0.25, 3, 0.06, 'sunset'], ['C', 8.8, 10.2, 0, 2.95, 0.06, 'door'], ['C', 2.4, 9.75, 3.2, 3.9, 0.04, 'name'], ['C', 0.8, 1.45, 1.1, 1.45, 0.03, 'red'], ['C', 6.3, 7.2, 4.9, 6.9, 0.06, 'shutters'], ['C', 1.2, 2.1, 4.9, 6.9, 0.04, 'pane'], ['C', 3.75, 4.75, 4.4, 6.9, 0.04, 'pane'], ['C', 8.8, 9.7, 4.9, 6.9, 0.04, 'pane'],
    ...[2, 5, 8, 11, 14, 17, 20, 23].map((u) => ['G', u, u + 1.1, 5, 7, 0.05, 'shutters']), ['G', 10, 12.6, 0, 3.2, 0.05, 'door'], ['G', 17, 19.6, 0.5, 3.6, 0.05, 'glass'], ['G', 21.2, 23.8, 0.5, 3.6, 0.05, 'poster']],
  pictures: {
    sunset: [540, 248, sunset], shutters: [90, 180, shutters], pane: [90, 180, leaves('#2f6f9c', '#a9b7bc')], name: plate(700, 67, '#e9e7e0', [['Ελληνική Χριστιανική Εκκλησία', 0.54, 'slab', 47, '#33506f']]),
    door: [130, 270, (g, w, h) => { ground(g, w, h, '#5f6a66'), (g.fillStyle = '#4a5451'), g.fillRect(w * 0.06, h * 0.03, w * 0.42, h * 0.95), g.fillRect(w * 0.52, h * 0.03, w * 0.42, h * 0.95), (g.fillStyle = '#c9cbc6'), g.fillRect(w * 0.45, h * 0.5, 5, 16); }],
    glass: [208, 248, film(1, '#5f7d72')], poster: [208, 248, (g, w, h) => { film(1, '#5f7d72')(g, w, h), (g.fillStyle = '#e9ded6'), g.fillRect(w * 0.2, h * 0.14, w * 0.5, h * 0.25), (g.fillStyle = '#b23a4a'), g.fillRect(w * 0.2, h * 0.14, w * 0.5, h * 0.05), g.beginPath(), g.arc(w * 0.45, h * 0.28, h * 0.065, 0, 7), g.fill(); }],
    red: [65, 35, (g, w, h) => { ground(g, w, h, '#e6e4dd'), scrawl(g, 4, 8, w - 8, h - 14, '#b8402f', 3, 4); }],
  },
  street: [['clear', 'C', 10.3, 4.3, 1.5, 'tree'], ...[-4, 0, 4, 8, 12].flatMap((u) => [['clear', 'C', u, 12.9, 3.2], ['clear', 'C', u, 17, 3, 'tree']]), ...[-2, 1.5, 5, 8.5].flatMap((u) => [['planter', 'C', u, 12.9], ['palm', 'C', u, 12.9, 0.25]]), ['scooter', 'C', 3.6, 1.5], ['scooter', 'C', 5.7, 1.5]],
};

const BRICK = 0xcbb57e, LIME = 0xe6e2d8;
function portal(g, w, h) {
  ground(g, w, h, '#46306f'), (g.strokeStyle = '#58c3cf'), (g.lineWidth = 4), g.beginPath(), g.arc(w * 0.085, h * 0.5, h * 0.36, 0.5, 5.6), g.stroke();
  says(g, 'PC', w * 0.085, h * 0.52, w * 0.08, 'plain', h * 0.34, '#ffffff', 800), says(g, 'Portal', w * 0.24, h * 0.5, w * 0.2, 'plain', h * 0.34, '#ffffff');
  (g.fillStyle = 'rgba(255,255,255,.4)'), g.fillRect(w * 0.4, h * 0.12, 2, h * 0.76), says(g, 'PCPORTAL.GR', w * 0.83, h * 0.28, w * 0.28, 'plain', h * 0.22, '#ffffff'), (g.fillStyle = '#cfc4e2'); for (let k = 0; k < 9; k++) g.fillRect(w * (0.52 + 0.052 * k), h * 0.76, w * 0.043, 4);
}
function bacacos(g, w, h) {
  ground(g, w, h, '#cfc8bb'), (g.fillStyle = '#b5702f'), g.fillRect(w * 0.02, h * 0.16, w * 0.11, h * 0.66), (g.fillStyle = '#7c3a34'), g.fillRect(w * 0.15, h * 0.16, w * 0.08, h * 0.66);
  (g.fillStyle = '#cfc8bb'); for (const x of [0.045, 0.085, 0.175]) g.fillRect(w * x, h * 0.36, w * 0.018, h * 0.46);
  says(g, 'ΜΠΑΚΑΚΟΣ', w * 0.62, h * 0.29, w * 0.7, 'plain', h * 0.42, '#7a5148'), says(g, 'BACACOS', w * 0.62, h * 0.73, w * 0.7, 'plain', h * 0.42, '#7a5148');
}
const bays = [[1.4, 7], [8.1, 13], [13.6, 19]];
const office = {
  name: 'diligianni-nisyrou portal', at: AT, seed: 26878, levels: 4, gf: 5.5, fh: 4, back: 0, first: 1, paint: LIME, slab: [0.2, LIME],
  ring: [[5.6, 15.9, 0], [28.6, 20.7, 2], [31.7, 36.4, 2], [23.5, 36.8, 2], [22.9, 40, 2], [1.4, 34.8, 1]],
  frames: { B: { wall: 0 }, O: { wall: 5 } },
  storeys: { 0: [[23.5, 'blind', { tint: 0xcfc8bb }]], 1: [[16.01, 'blind']], 2: [[8.21, 'blind']], 3: [[3.26, 'blind']], 4: [[22.12, 'blind']], 5: [[19.36, 'blind']] },
  plain: [['O', 0, null, -0.8, 5.5, 0, LIME, 0.2]],
  panes: [...bays.flatMap(([a, z]) => [[6.9, 8.8], [10.9, 12.8], [14.9, 16.1]].map(([y, t], k) => ['O', a, z, y, t, 0.05, BIG, OFFICE, 4, k + 1])), ['O', 1.6, 6, 3.3, 4.4, 0.05, BIG, OFFICE, 4], ['O', 13.8, 18.9, 3.75, 4.85, 0.05, BIG, OFFICE, 3]],
  boxes: [
    ...bays.flatMap(([a, z]) => [['O', a, z, 4.95, 6.88, 0, 0.14, BRICK], ['O', a, z, 8.82, 10.88, 0, 0.14, BRICK], ['O', a, z, 12.82, 14.88, 0, 0.14, BRICK], ['O', a, z, 16.12, 17.6, 0, 0.14, 0xd8c79a]]),
    ...[[0.1, 0.6], [0.9, 1.4], [7, 8.1], [13, 13.6], [19, 19.33]].map(([a, z]) => ['O', a, z, -0.8, 17.75, 0, 0.35, 0xf0ede5]),
    ['O', 8.1, 13, 17.6, 18, -0.3, 0.14, 0xd8c79a], ['O', 8.8, 12.3, 18, 18.28, -0.3, 0.14, 0xd8c79a], ['O', 9.6, 11.5, 18.28, 18.46, -0.3, 0.14, 0xd8c79a],
    ['O', 8.1, 13, 4.15, 4.7, 0, 0.42, 0x2f7a57], ['O', 6.2, 6.7, 3.7, 4.2, 0, 0.25, 0x55574f],
  ],
  rails: [['O', 1.8, 6, -0.1, 0.95, 3.2, 'bars', 0x3d3a36], ['O', 13.4, 16.2, -0.1, 0.95, 3.2, 'bars', 0x3d3a36]],
  boards: [['O', 2.2, 6, 0, 2.35, 0.06, 'green'], ['O', 8.3, 12.9, 0, 4.15, 0.06, 'grey'], ['O', 13.7, 18.95, 2.75, 3.65, 0.12, 'portal'], ['O', 14.4, 15.6, 0, 2.2, 0.06, 'metal'], ['O', 16.2, 18.8, 0.1, 2.6, 0.06, 'grille'], ['O', 10.05, 11.05, 16.6, 17.7, 0.18, 'clock'], ['B', 13.5, 22.3, 14.1, 16.5, 0.05, 'bacacos']],
  pictures: {
    portal: [630, 108, portal], bacacos: [440, 120, bacacos], grey: [230, 208, roller('#a4aaa6', '#7f8683', 7)], metal: [60, 110, (g, w, h) => { ground(g, w, h, '#8b8a82'), (g.fillStyle = '#6f6e67'), g.fillRect(w / 2 - 1, 0, 3, h); }],
    green: [340, 210, (g, w, h) => { slats(g, 0, 0, w, h, '#3c6b54', '#2c5342', 8), scrawl(g, 26, 40, w * 0.82, h * 0.6, '#1e2321', 15), scrawl(g, 26, 40, w * 0.82, h * 0.6, '#d9dcd8', 4); }],
    grille: [208, 200, (g, w, h) => { ground(g, w, h, '#b7b3a4'), (g.fillStyle = '#8d8a7d'); for (let k = 0; k < 14; k++) g.fillRect((w * k) / 13 - 1, 0, 3, h), g.fillRect(0, (h * k) / 13 - 1, w, 3); }],
    clock: [90, 100, (g, w, h) => { ground(g, w, h, '#d8c79a'), (g.fillStyle = '#9a8a62'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.46, h * 0.46, 0, 0, 7), g.fill(), (g.fillStyle = '#b9ccd2'), g.beginPath(), g.arc(w / 2, h / 2, w * 0.33, 0, 7), g.fill(), (g.fillStyle = '#3a3a38'), g.fillRect(w / 2 - 1, h * 0.27, 3, h * 0.24), g.fillRect(w / 2, h / 2 - 1, w * 0.2, 3); }],
  },
  street: [['clear', 'O', -0.7, 4.3, 1.5, 'tree'], ['clear', 'O', 8.8, 4, 1.5, 'tree'], ['clear', 'O', -0.3, 12.9, 1.5, 'tree'], ['mulberry', 'O', 7.9, 3, 0.8]],
};

const TEAL = 0x2288a8;
const hostel = {
  name: 'diligianni-nisyrou hostel', at: AT, seed: 26862, levels: 2, gf: 3.7, fh: 3.2, back: 1, first: 1, paint: 0xe3e2dc, slab: [0.2, 0xe3e2dc],
  ring: [[33.9, 4.2, 1], [24.2, 2, 0], [27.1, -10.5, 2], [31.2, -9.5, 2], [30.5, -6.2, 2], [36, -4.9, 0]],
  frames: { H: { wall: 0 } },
  storeys: { 0: [[9.95, 'blind']], 2: [[4.22, 'blind']], 3: [[3.37, 'blind']], 4: [[5.65, 'blind']] },
  plain: [['H', 0, 5.5, -0.8, 3.7, 0, 0xe3dfd2, 0.2], ['H', 5.5, null, -0.8, 3.7, 0, 0x9d978b, 0.7]],
  panes: [['H', 2.15, 2.85, 0, 2.4, 0.06, DOOR], ['H', 3.4, 4.3, 0.7, 2.2, 0.05, WINDOW, 0, 1, 0]],
  boxes: [['H', 0, 5.5, -0.8, 0.45, 0, 0.05, TEAL], ['H', 0, 0.2, 0.45, 3, 0, 0.06, TEAL], ['H', 1.9, 2.13, 0.45, 2.7, 0, 0.08, TEAL], ['H', 2.87, 3.1, 0.45, 2.7, 0, 0.08, TEAL], ['H', 1.9, 3.1, 2.42, 2.7, 0, 0.09, TEAL], ['H', 4.6, 5.5, 0.45, 2.4, 0, 0.07, TEAL], ['H', 0, 8.2, 3.05, 3.6, 0, 1.2, TEAL], ['H', 1.1, 1.8, 2.3, 2.75, 0, 0.4, 0xd6d6d0]],
  rails: [['H', 0, 8.2, 3.6, 0.6, 1.1, 'bars', 0xd8d8d2]],
  boards: [['H', 0.4, 1.05, 0.9, 2.3, 0.05, 'blind'], ['H', 3.15, 5.4, 2.45, 2.98, 0.14, 'remo', 0.15], ['H', 5.8, 9.6, 0.5, 2, 0.04, 'scrawl']],
  pictures: { blind: [65, 140, roller('#4a7894', '#2f5870', 6)], remo: plate(236, 56, '#dfe2e2', [['HOSTEL', 0.3, 'plain', 25, '#2b3f86'], ['SAN REMO', 0.74, 'plain', 25, '#2b3f86']]), scrawl: [304, 120, (g, w, h) => { ground(g, w, h, '#969085'), scrawl(g, 8, 14, w - 16, h - 28, '#39345f', 9, 7); }] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '12_21': { 26861: hotel, 26877: church, 26878: office, 26862: hostel } };
