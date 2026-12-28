// Ηρώων Πολυτεχνείου, the Terpsithea centre beside its square. Mapillary 1310216229765156, 2126848627502928, 141608988378935, 120334964212306, 652820486320260 and 825115442146276 (October 2022).
// The map has the middle 4 m behind the two stone slabs. In the photos the glass stands flush with them and only the hall with the escalators lies back, so the glass is on a frame of its own, F, and the hall is what the map leaves free.
import { BIG, CAFE, CLOTHES, DOOR, OFFICE, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [-7863, 3853];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const STONE = 0xd3cfc4, IRON = 0x35332f, BRONZE = 0x4b453e, DARK = 0x1d1e1e, GREEN = 0x3c4a42;

/** 7.68 by 16.3 m of stone from y 5.2; the two wide joints go round the whole building. */
function slab(g, w, h) {
  const m = w / 7.68, r = dice(9); ground(g, w, h, '#d3cfc4');
  for (let y = 0; y < h; y += m * 0.9) for (let x = 0; x < w; x += m * 1.28) (g.fillStyle = `rgba(${r() < 0.5 ? '120,100,80' : '255,255,250'},${0.03 + 0.07 * r()})`), g.fillRect(x, y, m * 1.28, m * 0.9);
  for (let k = 0; k < 60; k++) (g.fillStyle = 'rgba(135,115,90,.09)'), g.fillRect(w * r(), h * r(), 2 + 3 * r(), m * (0.5 + 2 * r()));
  (g.fillStyle = 'rgba(95,88,78,.4)'); for (let y = m * 0.9; y < h; y += m * 0.9) g.fillRect(0, y, w, 1); for (let x = m * 1.28; x < w - 4; x += m * 1.28) g.fillRect(x, 0, 1, h);
  (g.fillStyle = 'rgba(80,72,62,.6)'); for (let y = m * 0.45; y < h; y += m * 0.9) for (let x = m * 0.32; x < w; x += m * 0.64) g.fillRect(x, y, 2, 2);
  (g.fillStyle = '#3b3630'); for (const y of [10, 17]) g.fillRect(0, h - (y - 5.2) * m, w, 4);
}
function emblem(g, w, h) {
  ground(g, w, h, '#d3cfc4'); const r = dice(5); (g.strokeStyle = '#2b2a28'), (g.lineWidth = 5);
  // the upper words cannot be read in any photo
  for (let k = 0; k < 14; k++) { const x = w * (0.06 + 0.45 * ((k % 7) / 3.6)), y = h * (k < 7 ? 0.05 : 0.14); g.beginPath(), g.moveTo(x, y), g.lineTo(x, y + h * 0.055), g.lineTo(x + w * 0.07 * (0.4 + r()), y + (r() < 0.5 ? 0 : h * 0.05)), g.stroke(); }
  (g.lineWidth = 9), g.strokeRect(w * 0.06, h * 0.25, w * 0.88, h * 0.54);
  (g.lineWidth = 5), g.beginPath(), g.arc(w * 0.5, h * 0.35, w * 0.065, 0, 7), g.stroke();
  g.beginPath(), g.moveTo(w * 0.44, h * 0.41), g.quadraticCurveTo(w * 0.3, h * 0.5, w * 0.4, h * 0.6), g.lineTo(w * 0.36, h * 0.75), g.moveTo(w * 0.56, h * 0.41), g.quadraticCurveTo(w * 0.72, h * 0.48, w * 0.6, h * 0.6), g.lineTo(w * 0.68, h * 0.75), g.moveTo(w * 0.62, h * 0.45), g.lineTo(w * 0.8, h * 0.35), g.stroke();
  (g.fillStyle = '#2b2a28'), g.beginPath(), g.moveTo(w * 0.4, h * 0.78), g.lineTo(w * 0.47, h * 0.62), g.lineTo(w * 0.53, h * 0.78), g.fill();
  says(g, 'ΤΕΡΨΙΘΕΑ', w / 2, h * 0.9, w * 0.92, 'plain', h * 0.13, '#2b2a28');
}
/** Front of a terrace: metal panels, with rust running down where they are pale. */
const fascia = (col, line, rust) => (g, w, h) => {
  const r = dice(23); ground(g, w, h, col);
  for (let k = 0; k < 18; k++) (g.fillStyle = `rgba(${k % 2 ? '255,240,220' : '20,15,10'},${0.04 + 0.1 * r()})`), g.fillRect((w * k) / 18, 0, w / 18, h);
  if (rust) for (let k = 0; k < 130; k++) (g.fillStyle = `rgba(85,48,30,${0.15 + 0.35 * r()})`), g.fillRect(w * r(), 0, 2 + 3 * r(), h * (0.15 + 0.7 * r()));
  (g.fillStyle = line); for (let k = 0; k <= 18; k++) g.fillRect((w * k) / 18 - 1.5, 0, 3, h); g.fillRect(0, 0, w, 4), g.fillRect(0, h - 4, w, 4);
};
function envie(g, w, h) {
  ground(g, w, h, '#17294a'); (g.strokeStyle = '#dfe4ea'), (g.lineWidth = 3), g.beginPath(), g.moveTo(w * 0.45, h * 0.16), g.lineTo(w * 0.5, h * 0.34), g.lineTo(w * 0.55, h * 0.16), g.stroke();
  says(g, 'ENVIE', w / 2, h * 0.55, w * 0.7, 'plain', h * 0.24, '#e8ecf0'); (g.fillStyle = '#9fb0c4'), g.fillRect(w * 0.34, h * 0.74, w * 0.32, 3);
}
function medal(g, w, h) {
  ground(g, w, h, '#8f8c80'); const x = w / 2, y = h * 0.52, r = h * 0.38; (g.fillStyle = '#c0914a'), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill(), g.fillRect(x - r * 0.2, y - r * 1.25, r * 0.4, r * 0.4);
  (g.strokeStyle = '#4a3218'), (g.lineWidth = 3), g.beginPath(), g.arc(x, y, r * 0.86, 0, 7), g.stroke(); (g.fillStyle = '#4a3218'); for (let k = 0; k < 9; k++) g.fillRect(x - r * 0.66 + k * r * 0.15, y - r * 0.1, r * 0.09, r * (k % 2 ? 0.2 : 0.26)); g.fillRect(x - r * 0.4, y + r * 0.35, r * 0.8, 3);
}
function counter(g, w, h) {
  ground(g, w, h, '#191613'); const r = dice(3); (g.fillStyle = '#b9b4a8'), g.fillRect(0, h * 0.68, w, h * 0.32), (g.fillStyle = '#d8d4c8'), g.fillRect(0, h * 0.66, w, 6);
  for (let k = 0; k < 40; k++) (g.fillStyle = ['#a3271f', '#c8552f', '#7d1c1a', '#c7a35a'][k % 4]), g.fillRect(w * (0.1 + 0.8 * r()), h * (0.42 + 0.2 * r()), 12, 8);
}
/** The glass mirrors the sky and, below it, the sunlit houses across the avenue: the rooms of the game behind it would make it dark. */
function mirror(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h), r = dice(31); for (const [k, c] of [[0, '#5f93b5'], [0.38, '#8fb9cc'], [0.42, '#7c7466'], [1, '#3b3835']]) f.addColorStop(k, c); (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#b99b6c'), g.beginPath(), g.moveTo(0, h * 0.36), g.lineTo(w * 0.55, h * 0.3), g.lineTo(w * 0.6, h * 0.38), g.lineTo(w, h * 0.42), g.lineTo(w, h * 0.68), g.lineTo(0, h * 0.66), g.fill();
  for (let y = 0; y < 4; y++) { (g.fillStyle = '#d9bd8b'), g.fillRect(0, h * (0.42 + 0.065 * y), w, 5); for (let x = 0; x < 7; x++) (g.fillStyle = '#5b5248'), g.fillRect(w * (0.04 + 0.14 * x), h * (0.44 + 0.065 * y), w * 0.06, h * 0.035); }
  for (let y = 0; y < 6; y++) for (let x = 0; x < 4; x++) (g.fillStyle = `rgba(${r() < 0.5 ? '15,18,20' : '225,235,240'},${0.03 + 0.13 * r()})`), g.fillRect((w * x) / 4, (h * y) / 6, w / 4, h / 6);
}
function strips(g, w, h) { ground(g, w, h, '#3a3c3d'); (g.fillStyle = '#b9b7b0'); for (let k = 1; k < 4; k++) g.fillRect(0, (h * k) / 4, w, 3); }

/** A run of moving stairs as many low blocks, from [u, y] to [u, y]. */
const stairs = (a, b, o0, o1, col, n = 22) => Array.from({ length: n }, (_, k) => { const u = a[0] + ((b[0] - a[0]) * k) / n, d = (b[0] - a[0]) / n, y = a[1] + ((b[1] - a[1]) * (k + 0.5)) / n; return ['G', u, u + d, y - 0.3, y + 0.75, o0, o1, col]; });
const mullions = (a, z, n) => Array.from({ length: n + 1 }, (_, k) => { const u = a + ((z - a) * k) / n; return ['F', u - 0.04, u + 0.04, 5, 14.9, 0.04, 0.14, IRON]; });
const crossbars = (a, z) => [5, 6.6, 8.3, 9.9, 11.6, 13.2].map((y) => ['F', a, z, y - 0.05, y + 0.05, 0.05, 0.12, IRON]);
const fence = (f, o, ...runs) => runs.map(([a, z]) => [f, a, z, 0, 0.95, o, 'bars', GREEN]);

const centre = {
  name: 'iroon-polytechniou-h3 terpsithea', at: AT, seed: 4321, levels: 6, gf: 5, fh: 3.3, back: 0, first: 9, sun: false, paint: STONE, slab: [0.2, STONE],
  ring: [[42, -17.9, 0], [38.7, -13.2, 2], [33, -17.2, 2], [26, -7.4, 2], [26.8, -6.9, 2], [20.6, 2, 2], [19.8, 1.4, 2], [12.9, 11.1, 2], [18.7, 15.2, 0], [15.4, 19.9, 2], [-4.3, 6, 1], [0.1, -0.3, 1], [3.4, 2, 1], [21.2, -23.1, 2], [17.9, -25.4, 1], [22.3, -31.7, 1]],
  frames: {
    P: { wall: 9 }, S: { wall: 10 }, R: { wall: 11 }, G: { wall: 12 }, L: { wall: 13 }, N: { wall: 14 }, Q: { wall: 15 },
    F: { wall: 12, from: [0, 3.6], to: [30.82, 3.6] }, HL: { wall: 12, from: [8, 3.6], to: [8, 0] }, HR: { wall: 12, from: [23, 0], to: [23, 3.6] },
    A: { wall: 14, from: [0, -4], to: [5.5, -4] }, B: { wall: 14, from: [5.5, -4], to: [5.5, 0] },
  },
  storeys: { 9: [[24.06, 'blind']], 10: [[7.68, 'blind']], 11: [[3.99, 'blind']], 12: [[30.82, 'blind']], 13: [[3.99, 'blind']], 14: [[7.68, 'blind']], 15: [[24.06, 'blind']] },
  plain: [['S', 0, null, -0.8, 5, 0, STONE], ['R', 0, null, -0.8, 5, 0, STONE], ['L', 0, null, -0.8, 5, 0, STONE], ['P', 0, null, -0.8, 5, 0, STONE], ['G', 0, null, -0.8, 5, 0, DARK], ['N', 5.5, null, -0.8, 5, 0, STONE], ['Q', 0, 20.06, -0.8, 5, 0, STONE], ['A', 0, null, -0.8, 5, 0, 0xaaa69b], ['B', 0, null, -0.8, 5, 0, 0xb5b1a6]],
  panes: [
    ['G', 8, 23, 6, 8.2, 0.12, BIG, SMALL, 8, 1], ['G', 8, 23, 9.6, 12.4, 0.12, BIG, SMALL, 8, 2],
    ['G', 0.3, 30.5, 15.7, 17.6, 0.1, BIG, OFFICE, 18, 4], ['G', 0.3, 30.5, 19, 20.9, 0.1, BIG, OFFICE, 18, 5],
    ['G', 8.2, 22.8, 0.1, 3.4, 0.05, BIG, SMALL, 7], ['HL', 0.2, 3.5, 0.1, 3.6, 0.03, SHOP, CLOTHES, 2], ['HR', 0.2, 3.5, 0.1, 3.6, 0.03, BIG, SMALL, 2],
    ['F', 2.75, 5.3, 0, 2.7, 0.04, DOOR], ['F', 5.5, 7.9, 0.1, 4.6, 0.04, SHOP, CLOTHES, 2], ['F', 23.1, 25, 0.1, 4.6, 0.04, SHOP, CLOTHES], ['F', 25.2, 27.7, 0.1, 2.9, 0.04, SHOP, CLOTHES, 2], ['F', 0.2, 2.4, 0, 2.4, 0.04, SHOP, SMALL],
    ['F', 28, 30.7, 3.3, 4.9, 0.04, BIG, SMALL],
    ['S', 1.2, 3.7, 0, 2.95, 0.04, SHOP, CLOTHES, 2], ['S', 4.4, 6.7, 0, 2.95, 0.04, SHOP, CAFE, 2], ['S', 1.2, 3.7, 3.25, 5, 0.04, BIG, SMALL], ['S', 4.4, 6.7, 3.25, 5, 0.04, BIG, SMALL],
    ['S', 4.65, 5.2, 6.3, 9.8, 0.09, BIG, OFFICE, 1, 1], ['S', 4.65, 5.2, 10.2, 13.4, 0.09, BIG, OFFICE, 1, 2], ['N', 2.5, 3.05, 6.3, 9.8, 0.09, BIG, OFFICE, 1, 1], ['N', 2.5, 3.05, 10.2, 13.4, 0.09, BIG, OFFICE, 1, 2],
    ['N', 5.9, 7.5, 0.1, 3.6, 0.04, SHOP, SMALL], ['B', 0.5, 3.4, 0.1, 3.2, 0.04, SHOP, SMALL], ['P', 1.2, 8.7, 0.1, 3, 0.04, SHOP, CAFE, 4],
    ['P', 5.2, 6, 10.2, 20.9, 0.04, BIG, OFFICE], ...[0, 1, 2, 3, 4].flatMap((k) => [[8.3, 10.6], [12.4, 14.7], [16.5, 18.8], [20.6, 22.9]].map(([a, z]) => ['P', a, z, 5.6 + 3.3 * k, 7.8 + 3.3 * k, 0.04, BIG, OFFICE, 1, k + 1])),
  ],
  boxes: [
    ['G', 0.02, 8, -0.8, 14.9, 0, 3.59, DARK], ['G', 23, 30.8, -0.8, 14.9, 0, 3.59, DARK], ['G', 8, 23, 5, 14.9, 0, 0.1, DARK], ['G', 0, 30.82, 14.9, 21.5, 0, 0.06, BRONZE],
    ['G', 0.02, 30.8, 14.88, 15.15, 0, 3.95, BRONZE], ['G', 0.02, 30.8, 18.1, 18.4, 0, 1.9, BRONZE], ['G', 0.02, 30.8, 21.2, 21.5, 0, 0.9, BRONZE],
    ...[[3.8, 0], [1.75, 3.25]].flatMap(([o, y]) => [['G', 0.1, 30.7, 15.8 + y, 15.88 + y, o, o + 0.08, IRON]]),
    ['G', 0.03, 1.7, 15.15, 18.1, 0, 3.97, STONE], ['G', 29.1, 30.79, 15.15, 18.1, 0, 3.97, STONE], ['G', 0.03, 0.9, 18.4, 19.9, 0, 3.97, STONE], ['G', 29.9, 30.79, 18.4, 19.9, 0, 3.97, STONE],
    ['G', 3, 7, 15.15, 15.6, 3, 3.6, 0x4d6135], ['G', 9, 11.5, 15.15, 15.5, 3, 3.6, 0x586b3c], ['G', 21, 25, 15.15, 15.55, 3, 3.6, 0x4d6135],
    ['G', 6.3, 24.7, 4.8, 6, 0, 5.9, BRONZE], ['G', 6.9, 24.1, 8.3, 9.5, 0, 5.7, 0x6d5a4c], ['G', 6.3, 24.7, 7.1, 7.2, 5.84, 5.92, IRON], ['G', 6.9, 24.1, 10.6, 10.7, 5.64, 5.72, 0x7a3a2c],
    ...mullions(0, 6.3, 4), ...mullions(24.7, 30.8, 4), ...crossbars(0, 6.3), ...crossbars(24.7, 30.8),
    ...stairs([11.5, 0], [19, 4.8], 3.2, 4.3, 0x5c5f5a, 48), ...stairs([11.5, 4.8], [19.5, 0], 1.3, 2.4, 0x7d796f, 48), ...stairs([13.5, 6], [18, 8.6], 2.2, 3.2, 0x6f6c64, 26),
    ['G', 15.8, 22.4, -0.3, 0.3, 4.5, 5.6, 0x6b382e],
    ['S', 0.9, 7.68, 3, 3.22, 0, 1.3, 0x2c2c2c], ['S', 0, 1.15, -0.8, 5.2, 0, 0.12, STONE], ['S', 3.75, 4.35, -0.8, 5.2, 0, 0.12, STONE], ['S', 6.75, 7.68, -0.8, 5.2, 0, 0.12, STONE],
    ['S', 4.5, 5.35, 5.95, 6.25, 0, 0.45, STONE], ['N', 2.35, 3.2, 5.95, 6.25, 0, 0.45, STONE],
    ['N', 0, 0.8, -0.8, 5, -0.8, 0, STONE], ['N', 4.8, 5.6, -0.8, 5, -0.8, 0.02, STONE], ['N', 0, 5.6, 4.5, 5, -0.4, 0, STONE], ['Q', 20, 24.06, 4.5, 5, -0.4, -0.01, STONE],
    ...[7.2, 11.3, 15.4, 19.5, 23.2].map((u) => ['P', u, u + 0.7, -0.8, 21.5, 0, 0.6, STONE]), ['F', 2.6, 2.75, -0.8, 5, 0, 0.12, IRON], ['F', 5.3, 5.5, -0.8, 5, 0, 0.12, IRON], ['F', 27.75, 28, -0.8, 5, 0, 0.12, IRON],
    ['F', 25.2, 26.4, 3.2, 4.7, 0.03, 0.08, 0xc9c6bb], ['F', 28.1, 30.7, -0.6, 0.02, 0, 0.1, IRON],
    ['G', 24.42, 24.54, -0.2, 4, 6.7, 6.82, 0x1f5f85], ['G', 23.2, 24.42, 2.9, 3.8, 6.7, 6.8, 0xdfe4e6],
    ...[3, 7.5, 12].map((u) => ['P', u, u + 0.1, -0.2, 3, 6.3, 6.4, 0x55575a]), ...[2, 5.7, 9.4].map((u) => ['P', u, u + 3.4, -0.2, 0.5, 6.9, 7.3, 0x2f6e68]),
  ],
  floors: [['N', [[0, 0], [5.5, 0], [5.5, -4], [0, -4]], 4.98, false, 0x6a5148]],
  rails: [
    ['G', 6.3, 24.7, 6, 1.15, 5.88, 'glass', 0x85888a], ['G', 6.9, 24.1, 9.5, 1.15, 5.68, 'glass', 0x8ea9b8], ['G', 0.1, 30.7, 15.15, 0.7, 3.84, 'ornate', IRON], ['G', 0.1, 30.7, 18.4, 0.7, 1.79, 'ornate', IRON],
    ...fence('G', 7.4, [1, 4.5], [5.5, 9], [10, 13.5], [17, 21], [25, 28.5]), ...fence('S', 3.5, [0.5, 3.6], [4.4, 7.4]), ...fence('N', 3.5, [3.8, 7]),
  ],
  cloths: [['F', 0.15, 2.5, 3.2, 1.1, 0.8, 0x1d3358], ['F', 2.8, 5.3, 3, 0.9, 0.35, 0xb7ad93], ['F', 28.05, 30.75, 3.2, 1.2, 1, 0x3a3c3d], ['P', 1.5, 13, 3.9, 6.4, 0.9, 0x4c4a4a]],
  boards: [
    ['S', 0, 7.68, 5.2, 21.5, 0.05, 'slab'], ['N', 0, 7.68, 5.2, 21.5, 0.05, 'slab'], ['P', 0.9, 4.5, 10.4, 16.7, 0.06, 'emblem'],
    ['G', 6.3, 24.7, 4.8, 6, 5.92, 'low'], ['G', 6.9, 24.1, 8.3, 9.5, 5.72, 'high'],
    ['F', 0.02, 7.9, 5, 14.88, 0.03, 'mirror'], ['F', 23.05, 30.8, 5, 14.88, 0.03, 'mirror'], ['F', 0.1, 2.55, 3.3, 4.8, 0.06, 'envie', 0.2], ['F', 2.8, 5.25, 3.1, 4.9, 0.06, 'medal', 0.1], ['F', 28.1, 30.7, 0.02, 2.6, 0.06, 'counter', 0.15], ['F', 28.1, 30.7, 2.25, 3.15, 0, 'strips', 0, 'cloth'],
    ['S', 4.5, 6.6, 3.5, 4.6, 0.1, 'blue', 0.4], ['F', 25.6, 26.7, 0.9, 2, 0.12, 'price', 0.1], ['G', 23.22, 24.4, 2.92, 3.78, 6.83, 'medical', 0.15],
  ],
  pictures: {
    slab: [308, 654, slab], emblem: [252, 441, emblem], low: [640, 42, fascia('#5b554d', '#2c2926', false)], high: [640, 45, fascia('#a8937f', '#4a3a30', true)],
    envie: [245, 150, envie], medal: [245, 180, medal], counter: [230, 230, counter], strips: [64, 64, strips], mirror: [300, 380, mirror], blue: plate(210, 110, '#5d686b', [['igloo', 0.5, 'plain', 76, '#35b4cc']]),
    price: plate(120, 120, '#eeeeea', [['ΟΛΑ', 0.3, 'plain', 36, '#222'], ['9,99€', 0.7, 'plain', 40, '#222']]), medical: plate(150, 110, '#dfe4e6', [['Βιοϊατρική', 0.5, 'slab', 26, '#2a4a66']]),
  },
  hedges: [['P', 2, 12.8, 7.1, 1]],
  street: [
    ['clear', 'S', 3.8, 3, 5, 'tree'], ['clear', 'G', 8, 7, 7, 'tree'], ['clear', 'G', 22, 7, 7, 'tree'], ['clear', 'N', 4, 3, 5, 'tree'],
    ['orange', 'S', 8.6, 3, 1.5], ['orange', 'G', 29.6, 6.8, 0.75], ['orange', 'G', 23, 6.8, 1], ['orange', 'N', 4, 2.9, 1], ['orange', 'G', 2.2, 6.8, 1],
    ...[2, 7, 12, 17, 22, 27, 31].map((u) => ['clear', 'G', u, 12.1, 3, 'tree']), ...[6.8, 14.8, 22.8, 30.8].map((u) => ['palm', 'G', u, 12.1, 1]),
    ['bush', 'G', 17, 5, 0.6], ['bush', 'G', 19, 5, 0.7], ['bush', 'G', 21.4, 5, 0.6], ['planter', 'G', 9.5, 6.9], ['lamp', 'S', 2.6, 3.1], ['lamp', 'G', 19.5, 6.9],
  ],
  glows: [['S', 3.9, 1.3, 3.2, 2.8, 2, 1.3], ['F', 6.8, 1.2, 2.6, 2.4, 2, 1.5], ['F', 26.4, 1.2, 2.6, 2.4, 2, 1.5], ['P', 5, 2, 4, 3.6, 2.2, 1.2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '-14_42': { 4321: centre } };
