// Αχαρνών with Κοδριγκτώνος, measured on panoramas of 2022 (Mapillary 1255030855276046, 1246112595933248, 962709337770721, 767491051206395, 457523752829951, 1205008850228527, 630124055417024, 1167175597375460, 413997843425490, 372526231474787, 344625277553224, 195909132880566).
// The map has Smile with two storeys and two metres too narrow on Αχαρνών: its party walls are moved here as the photographs have them. See src/world/portrait.js for what the numbers are.
import { BAKERY, BIG, CAFE, CLOTHES, DOOR, MARKET, OFFICE, SHOP, SMALL, film, ground, plate, says } from './draw.js';

const AT = [-651, -2313];
const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const range = (n) => Array.from({ length: n }, (_, k) => k);
/** What is sprayed on a shutter, never a word. */
function scrawl(g, x, y, w, h, col, seed, thick = 4) {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y + h * r());
  for (let k = 1; k < 9; k++) g.quadraticCurveTo(x + (w * (k - r())) / 8, y + h * r(), x + (w * k) / 8, y + h * r());
  g.stroke();
}
const roller = (col, dark, ...tags) => (g, w, h) => { ground(g, w, h, col); for (let y = 0; y < h; y += 7) box(g, dark, 0, y, w, 2); for (const [x, y, a, b, ink, seed] of tags) scrawl(g, x * w, y * h, a * w, b * h, ink, seed); };
/** A window of a flat: how far its brown shutter is down. */
const pane = (down, wood = '#7b4a3c') => (g, w, h) => {
  ground(g, w, h, '#e8e4da'), box(g, '#3a4149', 5, 5, w - 10, h - 10), box(g, 'rgba(210,220,225,.25)', 8, 5, w * 0.3, h - 10), box(g, '#e8e4da', w / 2 - 3, 5, 6, h - 10);
  box(g, wood, 5, 5, w - 10, (h - 10) * down); for (let y = 8; y < h * down; y += 5) box(g, 'rgba(0,0,0,.22)', 5, y, w - 10, 1.5);
};

// ---- the bank
const NAVY = 0x23233f, PANEL = 0xb39c88, B1 = 4.6, BF = 3.05;
function atms(g, w, h) {
  ground(g, w, h, '#1f2038'), (g.strokeStyle = '#c8202f'), (g.lineWidth = 7), g.strokeRect(3, 3, w - 6, h - 6);
  for (const x of [0.28, 0.74]) says(g, 'EUROBANK', w * x, h * 0.2, w * 0.4, 'plain', 17, '#d9dae2'), box(g, '#a9b0b8', w * (x - 0.15), h * 0.3, w * 0.3, h * 0.42), box(g, '#26343f', w * (x - 0.1), h * 0.34, w * 0.2, h * 0.13), box(g, '#5f6871', w * (x - 0.1), h * 0.52, w * 0.2, h * 0.05), box(g, '#7fc4a4', w * (x + 0.06), h * 0.6, w * 0.05, h * 0.05);
}
/** The logo of the bank as it stands on the glass beside its corner door. */
function wing(g, w, h) {
  film(2, '#8fb5a6')(g, w, h), (g.fillStyle = '#d23127');
  g.beginPath(), g.moveTo(w * 0.1, h * 0.62), g.lineTo(w * 0.24, h * 0.46), g.lineTo(w * 0.2, h * 0.62), g.fill(), g.beginPath(), g.moveTo(w * 0.24, h * 0.62), g.lineTo(w * 0.36, h * 0.42), g.lineTo(w * 0.44, h * 0.62), g.fill();
}
const bank = {
  name: 'acharnon-kodrigktonos bank', at: AT, seed: 6016, levels: 7, gf: B1, fh: BF, back: 1, first: 1, paint: 0xd8cfc0, slab: [0.24, 0xb8afa2], worn: 0.3,
  flats: { rail: 'bars', iron: 0xd9d5ca, cloth: 0x2f6f55, stripes: false },
  ring: [[26.9, -21.6, 2], [26, -16.9, 2], [36.5, -15, 0], [33.5, 1.8, 1], [7.2, -2.8, 1], [11.1, -24.4, 0]],
  frames: { S: { wall: 3 }, W: { wall: 4 } },
  storeys: { 3: [[5.9, 'blind', { tint: 0xe3dccf }], [15.4, 'flats'], [16.4, 'blind'], [25.8, 'flats'], [26.7, 'blind']], 4: [[0.6, 'blind'], [4.4, 'flats', { deep: 1.0 }], [8.8, 'flats', { deep: 1.5, iron: 0x5a5a58 }], [18.2, 'flats', { deep: 1.3, iron: 0x8a8880 }], [18.9, 'blind'], [21.95, 'flats', { deep: 1.0 }]] },
  plain: [['W', 0, null, -0.8, B1, 0, PANEL], ['S', 0, 18.2, -0.8, B1, 0, PANEL], ['S', 18.2, null, -0.8, B1, 0, 0xc9bda9]],
  panes: [['W', 4.95, 7.6, 0.05, 2.85, 0.05, BIG, OFFICE, 1], ['S', 15.6, 17.9, 0, 2.75, 0.04, DOOR]],
  boxes: [
    // the stone panels between the windows, and the dark band with its red edge
    ...[[0, 0.55], [4, 4.8], [7.7, 8.2], [11.1, 11.7], [14.4, 15], [17.6, 18.1], [20.7, 21.95]].map(([a, z]) => ['W', a, z, -0.8, 3.35, 0, 0.12, 0xa58d7a]),
    ...[[0, 2.4], [5.3, 5.95], [8.5, 9], [11.6, 12.05], [14.8, 15.2]].map(([a, z]) => ['S', a, z, -0.8, 3.35, 0, 0.12, 0xa58d7a]),
    ['W', 0, 22.1, 3.35, 4.2, 0, 0.16, NAVY], ['S', -0.16, 15, 3.35, 4.2, 0, 0.16, NAVY], ['W', 0, 22.12, 3.29, 3.39, 0, 0.19, 0xc8202f], ['S', -0.18, 15, 3.29, 3.39, 0, 0.19, 0xc8202f], ['S', 15.2, 18.2, 2.85, 3.6, 0, 0.2, 0x4a3e38], ['S', 18.2, 26.6, 2.9, 3.5, 0, 0.14, 0x7a7d5e], ['S', 21.3, 21.65, -0.6, 2.9, 0, 0.1, 0xb9b3a6],
    ...range(5).flatMap((k) => [['S', 2.3, 5.85, B1 + 0.62 + k * BF, B1 + 0.74 + k * BF, 0, 0.12, 0xb8afa2]]),
  ],
  boards: [
    ['W', 0, 11, 3.37, 4.19, 0.18, 'euro', 0.4], ['W', 11, 22, 3.37, 4.19, 0.18, 'euro', 0.4], ['S', 4, 15, 3.37, 4.19, 0.18, 'euro', 0.4], ['S', -0.14, 4, 3.37, 4.19, 0.18, 'dark', 0.4], ['W', 0.6, 3.95, 0.05, 3.2, 0.06, 'atms', 0.5],
    ...[8.25, 11.75, 15.05, 18.15].map((u) => ['W', u, u + 2.5, 0.35, 3.1, 0.06, 'glass', 0.2]), ...[6, 9.05, 12.1].map((u) => ['S', u, u + 2.45, 0.35, 3.1, 0.06, 'glass', 0.2]), ['S', 2.45, 5.25, 0.1, 3.1, 0.06, 'wing', 0.25],
    ['S', 18.4, 21.25, 0, 2.85, 0.05, 'down'], ['S', 21.7, 24.6, 0, 2.85, 0.05, 'down'], ['S', 19.2, 23.6, 2.95, 3.45, 0.16, 'photo'],
    ...range(5).map((k) => ['S', 3.2, 4.9, B1 + 0.76 + k * BF, B1 + 2.35 + k * BF, 0.05, k % 2 ? 'half' : 'shut']),
  ],
  pictures: {
    euro: plate(620, 47, '#23233f', [['EUROBANK', 0.52, 'plain', 28, '#e9e8ee', 500]]), dark: plate(60, 12, '#23233f', []), atms: [270, 254, atms], glass: [150, 165, film(2, '#a4c4b4')], wing: [170, 182, wing], down: [150, 150, roller('#8f8b80', '#6c685f')],
    photo: plate(330, 38, '#c9d3b4', [['ΦΩΤΟΤΕΧΝΙΚΟ ΥΛΙΚΟ', 0.54, 'plain', 22, '#3d4a35']]), shut: [90, 84, pane(1)], half: [90, 84, pane(0.35)],
  },
  cloths: [['S', 9.7, 20.5, 19.7, 1.9, 1, 0x2f6fb0]],
  street: [['clear', 'W', 7.7, 3, 1.5, 'tree'], ['mulberry', 'W', 8.9, 2.4, 0.8], ['mulberry', 'W', 15.6, 2.4, 1.1], ['mulberry', 'S', 7.8, 1.4, 1], ['mulberry', 'S', 14.9, 1.4, 1], ['mulberry', 'S', 20.8, 1.4, 1],
    ...[3.6, 6.5, 13.7].map((u) => ['bollard', 'W', u, 3.1])],
  glows: [['W', 2.2, 1.2, 3, 1.6, 1.7, 2.2], ['W', 6.3, 1.2, 3, 2, 2, 2]],
};

// ---- Smile, and what else is under its house
const CREAM = 0xe6d8bf, BLACK = 0x1f1d20, S1 = 4.6, SF = 3.2, up = (k) => S1 + k * SF;
function smile(g, w, h) {
  ground(g, w, h, '#1f1d20');
  for (const [d, col] of [[3, '#4a0f14'], [0, '#e0333a']]) (g.save(), g.translate(w / 2 + d, h * 0.42 + d), g.transform(1, -0.12, -0.1, 1, 0, 0), says(g, 'Smile', 0, 0, w * 0.9, 'brush', h * 0.74, col), g.restore());
  says(g, 'coffee & snack', w * 0.74, h * 0.87, w * 0.45, 'plain', h * 0.14, '#efece6', 500);
}
/** A strip with pictures of what one can eat there. */
const foods = (seed) => (g, w, h) => { ground(g, w, h, '#f2efe9'); const r = dice(seed); for (let k = 0; k < 5; k++) { const y = h * (0.12 + 0.19 * k); (g.fillStyle = ['#c98a3c', '#b5432c', '#e2a94a', '#8d5a2e', '#d9742c'][Math.floor(5 * r())]), g.beginPath(), g.ellipse(w / 2, y, w * 0.36, h * 0.05, 0.3 * (r() - 0.5), 0, 7), g.fill(), box(g, '#5e8a3a', w * 0.2, y, w * 0.6, h * 0.014), (g.fillStyle = '#e8c98a'), g.beginPath(), g.ellipse(w / 2, y - h * 0.02, w * 0.32, h * 0.03, 0, Math.PI, 0), g.fill(); } };
function counter(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#2b2728'), f.addColorStop(1, '#5a5451'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  box(g, '#a01f22', w * 0.8, h * 0.12, w * 0.18, h * 0.38), box(g, '#1a1c22', w * 0.24, h * 0.22, w * 0.13, h * 0.5), box(g, '#3c62b8', w * 0.25, h * 0.24, w * 0.11, h * 0.05); for (let k = 0; k < 4; k++) box(g, '#c9b48a', w * 0.255, h * (0.34 + 0.09 * k), w * 0.1, h * 0.03);
  box(g, '#cfd6d6', w * 0.36, h * 0.5, w * 0.64, h * 0.1), box(g, '#c57a2c', w * 0.36, h * 0.6, w * 0.64, h * 0.36); for (let x = 0.42; x < 0.98; x += 0.055) box(g, ['#e6c04a', '#d9d3c4', '#7a4a2a', '#b7372d'][Math.round(x * 90) % 4], w * x, h * 0.45, w * 0.03, h * 0.07);
  box(g, '#e8efe9', w * 0.05, h * 0.42, w * 0.13, h * 0.46), box(g, '#c23a33', w * 0.07, h * 0.46, w * 0.09, h * 0.16), box(g, '#dfe3e2', w * 0.18, 0, 5, h), box(g, '#ffe7b8', w * 0.45, h * 0.1, w * 0.3, 4);
}
function plane(g, w, h) {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#2c9db3'), f.addColorStop(1, '#8fd0dc'), (g.fillStyle = f), g.fillRect(0, 0, w, h), box(g, '#c4252d', 0, h * 0.86, w, h * 0.14);
  (g.fillStyle = '#f4f6f6'), g.beginPath(), g.ellipse(w * 0.66, h * 0.55, w * 0.25, h * 0.1, -0.2, 0, 7), g.fill(), g.beginPath(), g.moveTo(w * 0.62, h * 0.55), g.lineTo(w * 0.78, h * 0.8), g.lineTo(w * 0.72, h * 0.5), g.fill(), g.beginPath(), g.moveTo(w * 0.45, h * 0.62), g.lineTo(w * 0.42, h * 0.34), g.lineTo(w * 0.52, h * 0.56), g.fill();
  says(g, 'TRAVELS', w * 0.3, h * 0.26, w * 0.5, 'plain', h * 0.28, '#12405c');
}
/** Cards of airlines and cities one below the other, too small to be read. */
const cards = (dark) => (g, w, h) => { ground(g, w, h, dark ? '#20303a' : '#eceae4'); const r = dice(dark ? 8 : 5), n = dark ? 6 : 8; for (let k = 0; k < n; k++) { const y = (h * (k + 0.12)) / n, col = ['#b8352f', '#2b5f9e', '#3c3f7a', '#4d8a8f', '#7a2448'][Math.floor(5 * r())]; dark ? (box(g, ['#c98a4a', '#5d8fb5', '#7a9a6a', '#d9b46a'][Math.floor(4 * r())], 4, y, w - 8, (h / n) * 0.84), box(g, 'rgba(30,30,50,.45)', w * 0.3, y + h / n / 3, w * 0.3, h / n / 2)) : (box(g, '#fbfaf7', 3, y, w - 6, (h / n) * 0.8), box(g, col, w * 0.2, y + (h / n) * 0.35, w * (0.35 + 0.25 * r()), (h / n) * 0.16)); } };
function twoLeaves(g, w, h) {
  ground(g, w, h, '#cfc2ac'), box(g, '#2c221f', w * 0.05, h * 0.03, w * 0.9, h * 0.97), box(g, '#6d3423', w * 0.28, h * 0.12, w * 0.46, h * 0.88);
  for (const [x, a] of [[0.33, 0.15], [0.54, 0.15]]) for (const y of [0.18, 0.5]) (g.strokeStyle = '#4b2217'), (g.lineWidth = 3), g.strokeRect(w * x, h * y, w * a, h * 0.26);
  for (const x of [0.09, 0.78]) for (let y = 0.16; y < 0.95; y += 0.11) box(g, 'rgba(180,140,120,.4)', w * x, h * y, w * 0.13, 3);
}
const smiles = {
  name: 'acharnon-kodrigktonos smile', at: AT, seed: 6677, levels: 4, gf: S1, fh: SF, back: 0, first: 9, paint: CREAM, worn: 0.35,
  ring: [[5.95, 18.9, 1], [7.9, 9.1, 1], [23.7, 11.9, 0], [21.3, 22.2, 0]],
  frames: { W: { wall: 0 }, N: { wall: 1 } },
  storeys: { 0: [[9.99, 'blind']], 1: [[16.05, 'blind']] },
  plain: [['N', 0, 9, -0.8, S1, 0, 0xd9cbb2], ['N', 9, null, -0.8, S1, 0, BLACK], ['W', 0, 5.7, -0.8, S1, 0, BLACK], ['W', 5.7, null, -0.8, S1, 0, 0xcfc6b6]],
  panes: [['N', 9.5, 11.5, 0.1, 2.7, 0.05, SHOP, CAFE], ['N', 12.25, 15.25, 0.05, 2.7, 0.05, BIG, CAFE, 1]],
  boxes: [
    ['N', 9, 16.17, 2.75, 4.25, 0, 0.12, BLACK], ['W', 0, 5.6, 2.75, 4.25, 0, 0.12, BLACK], ['N', 11.55, 12.2, -0.6, 2.75, 0, 0.1, BLACK], ['N', 15.3, 16.17, -0.6, 2.75, 0, 0.12, BLACK], ['W', 0, 0.95, -0.6, 2.75, 0, 0.12, BLACK],
    ['N', 6.6, 8.85, -0.6, 2.85, 0, 0.08, 0xe9d91e], ['W', 5.65, 5.95, -0.6, 3.75, 0, 0.1, 0xd9d6cf], ['W', 9.65, 9.99, -0.6, 3.75, 0, 0.1, 0xd9d6cf],
    // the windows that stand out of the wall, storey by storey
    ...range(3).flatMap((k) => [[3.85, 6.45], [9.2, 11.75]].map(([a, z]) => ['N', a, z, up(k) + 0.15, up(k) + 2.75, 0, 0.55, 0xdccdb3])), ...range(3).map((k) => ['W', 7.1, 9.2, up(k) + 0.35, up(k) + 2.7, 0, 0.5, 0xdccdb3]),
    ...range(3).flatMap((k) => [['N', 1.2, 3.5, up(k) - 0.12, up(k) + 0.06, 0, 0.95, 0xcdbfa6], ...(k ? [['N', 13, 15.6, up(k) - 0.12, up(k) + 0.06, 0, 1, 0xcdbfa6], ['W', 1.4, 4.2, up(k) - 0.12, up(k) + 0.06, 0, 1, 0xcdbfa6]] : [])]),
    ...[[6.65, 2.95], [7.75, 2.95], [7.2, 3.7]].map(([u, y]) => ['N', u, u + 0.95, y, y + 0.68, 0.06, 0.42, 0xdcdad3]), ['N', 11.95, 12.85, up(0) + 0.4, up(0) + 1.05, 0.05, 0.4, 0xdcdad3], ['N', 11.95, 12.85, up(1) + 1.2, up(1) + 1.85, 0.05, 0.4, 0xdcdad3],
  ],
  // the canopy goes round the corner, and the first floor uses it as its terrace
  sweeps: [{ path: [['N', 8.6], ['N'], ['W', null]], col: 0xd9d3c6, profile: [[0, 4.28], [1.7, 4.34], [1.7, 4.6], [0, 4.64]] }, { path: [['N', 0], ['N'], ['W', null]], col: 0xe9e0cd, profile: [[0, 14.3], [0.25, 14.32], [0.25, 14.5], [0, 14.52]] }],
  rails: [['N', 12.9, 17.65, 4.62, 0.95, 1.62, 'ornate', 0xb9b2a2], ['W', -1.6, 4.4, 4.62, 0.95, 1.62, 'ornate', 0xb9b2a2], ...range(3).flatMap((k) => [['N', 1.25, 3.45, up(k) + 0.06, 0.95, 0.9, 'ornate', 0x8d897e], ...(k ? [['N', 13.05, 15.55, up(k) + 0.06, 0.95, 0.95, 'ornate', 0xb9b2a2], ['W', 1.45, 4.15, up(k) + 0.06, 0.95, 0.95, 'ornate', 0xb9b2a2]] : [])])],
  cloths: [['W', 5.95, 9.7, 2.95, 1.1, 0.4, 0x24453a]],
  boards: [
    ['N', 11.4, 14.6, 2.78, 4.22, 0.14, 'smile', 0.55], ['W', 1.6, 4.8, 2.78, 4.22, 0.14, 'smile', 0.55], ['W', 1, 5.55, 0.05, 2.7, 0.05, 'counter', 0.6],
    ['N', 11.62, 12.13, 0.15, 2.65, 0.12, 'foods', 0.25], ['N', 15.45, 16.05, 0.15, 2.65, 0.14, 'more', 0.25], ['W', 0.15, 0.8, 0.15, 2.65, 0.14, 'foods', 0.25], ['W', 0.05, 0.92, 2.85, 3.55, 0.14, 'always', 0.4],
    ['N', 0.75, 3.1, 2.6, 3.65, 0.08, 'plane', 0.3], ['N', 0.12, 0.72, 0.1, 2.55, 0.05, 'cards'], ['N', 3.05, 3.65, 0.1, 2.55, 0.05, 'cards'], ['N', 0.8, 1.45, 0.05, 2.5, 0.05, 'cities', 0.2], ['N', 2.35, 3, 0.05, 2.5, 0.05, 'cities', 0.2], ['N', 1.45, 2.35, 0.05, 2.5, 0.05, 'inside', 0.25],
    ['N', 4.35, 6.2, 0, 2.75, 0.04, 'leaves'], ['N', 7, 8.45, 0.1, 2.25, 0.1, 'lunch'], ['N', 6.75, 8.7, 2.3, 2.8, 0.1, 'yellow'], ['N', 3.65, 4.3, 0.5, 1.7, 0.03, 'red'],
    ['W', 6, 9.6, 2.98, 3.75, 0.08, 'phones', 0.35], ['W', 6, 9.6, 0, 2.95, 0.05, 'tagged'],
    ...range(3).flatMap((k) => [[4.1, 6.2, 'N', 0.57], [9.45, 11.5, 'N', 0.57], [7.3, 9, 'W', 0.52]].map(([a, z, f, o], n) => [f, a, z, up(k) + 1.05, up(k) + 2.5, o, (n + k) % 3 ? 'triple' : 'open'])),
    ...range(3).flatMap((k) => [['N', 1.75, 3, up(k) + 0.1, up(k) + 2.4, 0.04, 'shut'], ['N', 7.3, 7.95, up(k) + 1.3, up(k) + 2.4, 0.04, 'small'], ['N', 13.6, 14.9, up(k) + 0.1, up(k) + 2.4, 0.04, 'shut'], ['W', 2.2, 3.5, up(k) + 0.1, up(k) + 2.4, 0.04, 'shut'], ['W', 5.3, 6, up(k) + 1.2, up(k) + 2.4, 0.04, 'small']]),
  ],
  pictures: {
    smile: [320, 144, smile], counter: [330, 194, counter], foods: [50, 200, foods(3)], more: [56, 200, foods(11)], always: plate(87, 70, '#1f1d20', [['24 hours', 0.3, 'plain', 19, '#f2efe9'], ['Smile', 0.68, 'brush', 24, '#e0333a']]), plane: [235, 105, plane], cards: [48, 196, cards(false)], cities: [52, 196, cards(true)],
    inside: [72, 196, (g, w, h) => { ground(g, w, h, '#27303c'), box(g, '#3a5fae', w * 0.15, h * 0.2, w * 0.35, h * 0.5), box(g, '#7a5232', 0, h * 0.78, w, h * 0.22), box(g, '#fff1cf', w * 0.3, h * 0.07, w * 0.4, 4); }],
    leaves: [148, 220, twoLeaves], lunch: [130, 194, roller('#a9a69d', '#7d7a72', [0.1, 0.1, 0.8, 0.22, '#2c2b2d', 5], [0.15, 0.5, 0.7, 0.2, '#3a3839', 9])], yellow: [176, 45, (g, w, h) => { ground(g, w, h, '#e9d91e'), scrawl(g, 12, 6, w - 26, h - 14, '#26241c', 21, 5); }], red: [60, 110, (g, w, h) => { ground(g, w, h, '#d2c5ad'), scrawl(g, 6, 8, w - 14, 40, '#b8443a', 4, 3), scrawl(g, 6, 54, w - 14, 40, '#b8443a', 14, 3); }],
    phones: [360, 77, (g, w, h) => { ground(g, w, h, '#a5cfd9'), says(g, 'TELECOM & MOBILE HOSPITAL', w * 0.5, h * 0.24, w * 0.94, 'plain', 25, '#b03a34'), says(g, 'We Fix Smartphone Tablet & Computer', w * 0.63, h * 0.55, w * 0.66, 'plain', 15, '#1f2f52'); for (let k = 0; k < 4; k++) box(g, ['#1f2f52', '#b03a34', '#2b2b30', '#3b77b0'][k], 14 + k * 25, h * 0.45, 17, 30); for (let k = 0; k < 6; k++) box(g, '#5b86a8', 128 + k * 36, h * 0.78, 26, 7); }],
    tagged: [200, 163, roller('#a3a29c', '#7f7e78', [0.05, 0.3, 0.85, 0.16, '#4a3a86', 6], [0.3, 0.5, 0.6, 0.14, '#4a3a86', 17], [0.1, 0.76, 0.75, 0.1, '#b9ad3a', 23])],
    shut: [66, 122, pane(1)], small: [40, 66, pane(0.5)], triple: [126, 88, pane(1)], open: [126, 88, pane(0.55)],
  },
  street: [['clear', 'N', 3.7, 3.9, 1.5, 'tree'], ['clear', 'N', 13.2, 4.1, 1.5, 'tree'], ['clear', 'N', -5.7, 3.7, 1.5, 'tree'], ['mulberry', 'N', 0.4, 1.9, 0.8], ['mulberry', 'N', 7.2, 1.9, 1], ['mulberry', 'W', 4.6, 3.5, 1.2]],
  glows: [['N', 13, 1.4, 3.6, 3, 2.3, 1.5], ['W', 3.2, 1.4, 3.6, 3, 2.3, 1.5]],
};

// ---- the narrow house beside it, whose dark shop stood empty
const D1 = 4.4, DF = 3.1;
const empty = {
  name: 'acharnon-kodrigktonos empty', at: AT, seed: 6678, levels: 5, gf: D1, fh: DF, back: 1, first: 1, paint: 0xd9d0c0, slab: [0.2, 0xc4bbab], worn: 0.3,
  flats: { rail: 'bars', iron: 0xa3988a, cloth: 0x2f6f55, stripes: false },
  ring: [[4.35, 26.2, 1], [5.95, 18.9, 0], [21.3, 22.2, 0], [19.8, 29.4, 0]],
  frames: { W: { wall: 0 } },
  storeys: { 0: [[0.4, 'blind'], [3.6, 'flats', { deep: 0.95 }], [7.47, 'blind']] },
  plain: [['W', 0, null, -0.8, D1, 0, BLACK]],
  panes: [['W', 2.6, 4.9, 0.1, 2.75, 0.05, BIG, SMALL], ['W', 5.2, 7.1, 0.1, 2.75, 0.05, BIG, SMALL]],
  boxes: [['W', 0, 7.47, 2.85, 4.2, 0, 0.18, BLACK], ['W', 4.1, 7.1, D1 + 0.17, D1 + 2.7, 0, 0.01, 0xd9d0c0], ['W', 3.6, 7.4, D1 - 0.15, D1 + 0.1, 0, 1, 0xc4bbab], ...range(2).map((k) => ['W', 4.4, 6.8, D1 + DF * (k + 1) + 0.3, D1 + DF * (k + 1) + 2.7, 0, 0.5, 0xd3c9b8])],
  rails: [['W', 3.6, 7.35, D1 + 0.1, 1, 0.95, 'bars', 0xa3988a]],
  cloths: [['W', 0.4, 7.2, 2.8, 0.9, 0.45, 0xd8ccb2, 0.19], ['W', 3.8, 7.3, D1 + 2.8, 1.1, 0.5, 0x2f7d5c]],
  boards: [['W', 0.3, 2.4, 0.05, 2.75, 0.05, 'dark'], ['W', 4.6, 6.6, D1 + DF + 1.1, D1 + DF + 2.5, 0.52, 'bay'], ['W', 4.6, 6.6, D1 + 2 * DF + 1.1, D1 + 2 * DF + 2.5, 0.52, 'bay'], ['W', 4.7, 6.2, D1 + 0.15, D1 + 2.5, 0.04, 'bay']],
  street: [['bollard', 'W', 1.9, 3.3]],
  pictures: { dark: [130, 165, (g, w, h) => { film(2, '#4a4648')(g, w, h), box(g, '#f0eee6', w * 0.16, h * 0.42, w * 0.5, h * 0.2), box(g, '#e8b72c', w * 0.16, h * 0.42, w * 0.5, h * 0.05), says(g, 'ΕΝΟΙΚΙΑΖΕΤΑΙ', w * 0.41, h * 0.525, w * 0.47, 'plain', 14, '#2a2826'); }], bay: [120, 84, pane(0.7, '#8d857a')] },
};

// ---- the long house after it, with the kebab, the telephones and the bags
const K1 = 4, KF = 3.05;
function wares(g, w, h) { // cases of telephones in rows
  ground(g, w, h, '#33343a'); const r = dice(9); for (let y = 6; y < h - 8; y += 18) for (let x = 5; x < w * 0.6; x += 12) box(g, ['#d9dadb', '#5b6b88', '#b0455a', '#22242a', '#7f9a8c', '#c9a45a'][Math.floor(6 * r())], x, y, 9, 15);
  box(g, '#5f646b', w * 0.62, h * 0.12, w * 0.32, h * 0.86), box(g, '#1a1c20', w * 0.65, h * 0.15, w * 0.26, h * 0.83);
}
function bags(g, w, h) {
  ground(g, w, h, '#1f1c20'); const r = dice(12);
  for (let y = 0; y < 3; y++) for (let x = 4; x < w - 18; x += 23) (g.fillStyle = ['#2b3f8a', '#8a2f3a', '#3a3f46', '#5b3f7a', '#2f6a5a', '#b7682a'][Math.floor(6 * r())]), g.beginPath(), g.ellipse(x + 10, h * (0.1 + 0.13 * y), 10, h * 0.055, 0, 0, 7), g.fill();
  for (let y = 0.48; y < 0.8; y += 0.1) for (let x = 4; x < w * 0.7; x += 9) box(g, ['#c9b3a0', '#a33b45', '#7d8fa8', '#d9d2c4'][Math.floor(4 * r())], x, h * y, 7, h * 0.07);
  for (let k = 0; k < 4; k++) box(g, ['#d79aa8', '#c23b3b', '#8f9aa8', '#7a4a8a'][k], w * (0.2 + 0.13 * k), h * 0.85, w * 0.1, h * 0.13);
}
function clothing(g, w, h) {
  ground(g, w, h, '#2a2628'); const r = dice(31); for (const y of [0.05, 0.38]) for (let x = 4; x < w - 22; x += 24) { const c = ['#b0374a', '#d9d4c8', '#2c2c34', '#a8a03a', '#5f7f9a', '#7a2f4a'][Math.floor(6 * r())]; box(g, c, x + 4, h * y, 14, h * 0.26), box(g, c, x, h * y, 22, h * 0.07); }
  box(g, '#cfc8bb', 0, h * 0.72, w * 0.5, h * 0.1), box(g, '#7d6a58', 0, h * 0.82, w * 0.5, h * 0.18);
}
function kebab(g, w, h) {
  ground(g, w, h, '#8f1f22'), box(g, '#2a1c1a', w * 0.12, h * 0.02, w * 0.86, h * 0.98), box(g, '#a32326', w * 0.14, h * 0.08, w * 0.8, h * 0.1), box(g, '#d9dcda', w * 0.42, h * 0.22, w * 0.48, h * 0.4), box(g, '#40352e', w * 0.45, h * 0.25, w * 0.2, h * 0.34), box(g, '#57504a', w * 0.68, h * 0.25, w * 0.2, h * 0.34);
  (g.fillStyle = '#a8683a'), g.beginPath(), g.ellipse(w * 0.55, h * 0.44, w * 0.045, h * 0.12, 0, 0, 7), g.fill(), box(g, '#ffd9a0', w * 0.46, h * 0.26, w * 0.4, 4), box(g, '#b8262a', w * 0.42, h * 0.64, w * 0.48, h * 0.3); for (let k = 0; k < 4; k++) (g.fillStyle = '#d9a05a'), g.beginPath(), g.arc(w * (0.48 + 0.12 * k), h * 0.79, h * 0.045, 0, 7), g.fill();
  box(g, '#a32f36', 0, 0, w * 0.11, h); for (let k = 0; k < 5; k++) (g.fillStyle = '#e3b86a'), g.beginPath(), g.arc(w * 0.055, h * (0.14 + 0.18 * k), w * 0.035, 0, 7), g.fill();
}
const fruit = (g, w, h) => { ground(g, w, h, '#3a322b'); const r = dice(77); for (let y = 0.2; y < 0.95; y += 0.13) { const c = ['#b8322c', '#d98a2a', '#5f8f3a', '#d9c23a', '#7a3a5a', '#8fae4a'][Math.floor(6 * r())]; box(g, '#6d5138', 0, h * (y + 0.05), w, h * 0.045); for (let x = 5; x < w; x += 9) (g.fillStyle = Math.floor(x / 45) % 2 ? c : ['#c9a04a', '#b8322c', '#6a9a3f'][Math.floor(x / 90) % 3]), g.beginPath(), g.arc(x, h * (y + 0.03 * r()), 5, 0, 7), g.fill(); } };
const long = {
  name: 'acharnon-kodrigktonos long', at: AT, seed: 6679, levels: 6, gf: K1, fh: KF, back: 0, first: 1, paint: 0xbfae98, slab: [0.24, 0xb3a896], worn: 0.45,
  flats: { rail: 'bars', iron: 0xcfcabd, cloth: 0x2b6650, stripes: false },
  ring: [[18.4, 62.3, 1], [-0.1, 62.2, 1], [4.35, 26.2, 0], [19.8, 29.4, 2], [15, 51.9, 2], [18.3, 52.5, 0]],
  frames: { W: { wall: 1 } },
  storeys: { 1: [[1, 'blind'], [8.3, 'flats', { deep: 1.3 }], [11.2, 'blind'], [21.2, 'flats', { deep: 1.3 }], [23.4, 'blind'], [31.6, 'flats', { deep: 1.4, tint: 0xc9bba6 }], [32.6, 'blind', { tint: 0xa3937f }], [36.27, 'flats', { iron: 0x55504a, tint: 0xa3937f }]] },
  plain: [['W', 0, 12.3, -0.8, K1, 0, 0xa59786], ['W', 12.3, 15.6, -0.8, K1, 0, 0xb5a48b], ['W', 15.6, null, -0.8, K1, 0, 0xa59786]],
  panes: [['W', 12.9, 15.1, 0, 3, 0.05, DOOR], ['W', 23.6, 27, 0.05, 2.8, 0.05, BIG, MARKET], ['W', 27.6, 31.2, 0.05, 2.8, 0.05, BIG, SMALL], ['W', 32.8, 35.9, 0.05, 2.8, 0.05, BIG, CLOTHES]],
  boxes: [['W', 8.05, 8.3, -0.6, 3, 0, 0.1, 0x2f7d55], ['W', 27.05, 27.55, -0.6, 3, 0, 0.12, 0xb8322f], ['W', 31.3, 31.6, -0.6, 3, 0, 0.12, 0xb8322f], ['W', 27.05, 31.6, 2.85, 3.5, 0, 0.14, 0xb8322f], ...range(5).map((k) => ['W', 9, 10.5, K1 + 0.85 + k * KF, K1 + 0.97 + k * KF, 0, 0.12, 0xd6cdbd])],
  cloths: [['W', 0, 4.6, 3.75, 2, 0.85, 0x575060], ['W', 4.7, 8.2, 3.7, 1.3, 0.7, 0x23433f], ['W', 8.4, 12.2, 3.6, 0.8, 0.5, 0x2b3f9a], ['W', 15.8, 19.2, 3.1, 1.2, 0.45, 0xb8502c], ['W', 19.5, 27, 3.4, 1.9, 0.75, 0xe4dfd2]],
  boards: [['W', 0.05, 4.55, 2.56, 2.93, 2.05, 'halal', 0.4], ['W', 0.4, 4.6, 0, 2.95, 0.05, 'kebab', 0.7], ['W', 4.75, 8, 0, 3, 0.05, 'wares', 0.5], ['W', 8.4, 12.2, 0, 3.1, 0.05, 'bags', 0.4], ['W', 15.8, 19.2, 0, 2.8, 0.05, 'clothing', 0.4], ['W', 19.6, 23.4, 0, 2.7, 0.05, 'fruit', 0.4],
    ...range(5).map((k) => ['W', 9.1, 10.4, K1 + 0.98 + k * KF, K1 + 2.4 + k * KF, 0.05, k % 2 ? 'half' : 'shut'])],
  pictures: { halal: [500, 41, (g, w, h) => { ground(g, w, h, '#4b4556'), says(g, '• Halal •', w * 0.11, h * 0.52, w * 0.2, 'soft', 26, '#e8b83a'), says(g, 'Abdullah  Pita  kebab', w * 0.53, h * 0.52, w * 0.56, 'soft', 26, '#f4f2ee'), says(g, 'حلال', w * 0.9, h * 0.5, w * 0.16, 'plain', 25, '#f4f2ee'); }], kebab: [270, 190, kebab], wares: [228, 210, wares], bags: [220, 180, bags], clothing: [200, 165, clothing], fruit: [250, 178, fruit], shut: [72, 80, pane(1, '#8a8072')], half: [72, 80, pane(0.3, '#8a8072')] },
  glows: [['W', 2.5, 1.6, 3.2, 2.8, 1.9, 1.2], ['W', 6.4, 1.3, 2.8, 1.9, 2.1, 2.2], ['W', 10.3, 1.3, 2.8, 2.2, 2, 1.5]],
};

// ---- the bakery with the red strips, at the corner of the square
const BRICK = 0x6f5f57, STRIP = 0xb51f33, C1 = 5.6, CF = 3.1, RUST = 0x7d372b, OCHRE = 0xa8672f;
function bricks(g, w, h, col = '#7b6a62') { ground(g, w, h, '#5f524c'); const r = dice(2); for (let y = 0, k = 0; y < h; y += 8, k++) for (let x = -(k % 2) * 12; x < w; x += 24) box(g, r() < 0.5 ? col : '#6f5f58', x, y, 23, 7); }
/** The sign of the bakery: an oval with ears of corn, and before it the name. The photograph in it is of somebody: here only a cap and a loaf. */
function oven(g, w, h) {
  bricks(g, w, h); const x = w * 0.5, y = h * 0.44;
  (g.fillStyle = '#2a1d18'), g.beginPath(), g.ellipse(x, y, w * 0.27, h * 0.43, 0, 0, 7), g.fill(), (g.strokeStyle = '#d9a24a'), (g.lineWidth = 5), g.stroke();
  (g.fillStyle = '#f4efe4'), g.beginPath(), g.arc(x - 12, h * 0.17, 13, 0, 7), g.arc(x + 12, h * 0.17, 13, 0, 7), g.arc(x, h * 0.12, 14, 0, 7), g.fill(), g.fillRect(x - 17, h * 0.19, 34, 15);
  (g.fillStyle = '#c98a45'), g.beginPath(), g.ellipse(x, h * 0.47, w * 0.17, h * 0.13, 0, 0, 7), g.fill(), (g.strokeStyle = '#f0cf94'), (g.lineWidth = 4); for (const d of [-0.08, 0, 0.08]) g.beginPath(), g.moveTo(x + w * d - 6, h * 0.4), g.lineTo(x + w * d + 6, h * 0.52), g.stroke();
  (g.fillStyle = '#cfae5a'); for (const s of [-1, 1]) for (let k = 0; k < 6; k++) { const a = 0.35 + k * 0.32; g.beginPath(), g.ellipse(x + s * w * 0.3 * Math.sin(a), y - h * 0.46 * Math.cos(a) + h * 0.06, 9, 4, s * a, 0, 7), g.fill(); }
  for (const [t, yy, size, wide] of [['το', 0.6, 0.2, 0.2], ['χωριάτικο', 0.82, 0.29, 0.94]]) { const X = t === 'το' ? w * 0.16 : w * 0.5; (g.lineJoin = 'round'), (g.lineWidth = 9), (g.strokeStyle = '#7d1420'), says(g, t, X, h * yy, w * wide, 'soft', h * size, '#fff'), g.strokeText(t, X, h * yy, w * wide), says(g, t, X, h * yy, w * wide, 'soft', h * size, '#fff'); }
}
const red = (words) => (g, w, h) => { ground(g, w, h, '#a59b8b'); for (const [t, x, a] of words) says(g, t, x * w + 2, h * 0.52 + 2, a * w, 'soft', h * 0.66, '#5c1018'), says(g, t, x * w, h * 0.52, a * w, 'soft', h * 0.66, '#c42436'); };
function loaves(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#3a2c20'), f.addColorStop(1, '#6b4c2e'), (g.fillStyle = f), g.fillRect(0, 0, w, h); const r = dice(41);
  box(g, '#ffe9bf', w * 0.1, h * 0.05, w * 0.8, 5);
  for (const y of [0.4, 0.55, 0.7]) { box(g, '#c9a86a', w * 0.03, h * (y + 0.035), w * 0.94, 4); for (let x = w * 0.05; x < w * 0.92; x += 17) (g.fillStyle = ['#d9a04e', '#b8752f', '#e6c58a', '#8d5426'][Math.floor(4 * r())]), g.beginPath(), g.ellipse(x + 6, h * y + 4, 9, 6, 0, 0, 7), g.fill(); }
  box(g, '#4a2f1c', 0, h * 0.78, w, h * 0.22); for (let k = 0; k < 46; k++) (g.fillStyle = ['#e0a850', '#c07a30', '#f0d29a', '#9a5a26'][k % 4]), g.beginPath(), g.ellipse(w * r(), h * (0.82 + 0.15 * r()), 14, 9, r(), 0, 7), g.fill();
  says(g, 'χωριάτικο', w * 0.55, h * 0.24, w * 0.5, 'soft', h * 0.085, '#f2ece0');
}
const club = (g, w, h) => { ground(g, w, h, '#9b9384'); says(g, 'cafe', w * 0.22, h * 0.52, w * 0.4, 'soft', h * 0.8, '#7d2f26'), says(g, 'club', w * 0.76, h * 0.52, w * 0.4, 'soft', h * 0.8, '#7d2f26'); };
const horiatiko = {
  name: 'acharnon-kodrigktonos bakery', at: AT, seed: 19560, levels: 5, gf: C1, fh: CF, back: 0, first: 1, paint: 0xb7ab9b, slab: [0.22, 0xa89d8e], worn: 0.5,
  flats: { rail: 'bars', iron: 0x77858a, cloth: false },
  ring: [[-33.1, 19.4, 1], [-16, 21.3, 1], [-17.8, 42.9, 0], [-26, 42.2, 2], [-25.4, 35.4, 2], [-34.6, 34.6, 0]],
  frames: { N: { wall: 0 }, E: { wall: 1 } },
  storeys: { 0: [[2.3, 'flats', { deep: 1.2 }], [9.9, 'blind'], [17.2, 'flats', { deep: 1.5 }]], 1: [[8.8, 'blind'], [12.8, 'blind'], [21, 'flats', { deep: 1.4, iron: 0x6f9a94 }], [21.67, 'blind']] },
  plain: [['N', 0, 6.25, -0.8, C1, 0, BRICK], ['N', 6.25, null, -0.8, 3.6, 0, RUST], ['N', 6.25, null, 3.6, C1, 0, 0xb5a896], ['E', 0, 9.2, -0.8, C1, 0, 0x968b7e], ['E', 9.2, null, -0.8, C1, 0, BRICK]],
  panes: [['N', 3.75, 5.8, 0.1, 2.75, 0.05, BIG, BAKERY], ['E', 13.7, 16.6, 0.1, 2.75, 0.05, BIG, BAKERY], ['E', 18.2, 20.6, 0.05, 2.75, 0.05, BIG, BAKERY], ['E', 6.5, 8.6, 0, 2.7, 0.05, DOOR]],
  boxes: [
    // the first storeys of the middle stand out of the front
    ['N', 2.3, 9.9, C1, C1 + 4 * CF + 0.35, 0, 0.55, 0xb7ab9b], ['E', 0.4, 8.8, C1, C1 + 4 * CF + 0.35, 0, 0.45, 0xb7ab9b], ['N', 2.95, 3.1, C1 + 0.5, C1 + 4 * CF - 0.4, 0.55, 0.62, 0xd9d2c5], ['N', 9.05, 9.2, C1 + 0.5, C1 + 4 * CF - 0.4, 0.55, 0.62, 0xd9d2c5], ['E', 1.3, 1.45, C1 + 0.5, C1 + 4 * CF - 0.4, 0.45, 0.52, 0xd9d2c5], ['E', 7.6, 7.75, C1 + 0.5, C1 + 4 * CF - 0.4, 0.45, 0.52, 0xd9d2c5],
    // the bakery: a grey band between red strips, and bricks over it
    ['N', 0, 6.25, 2.85, 3.5, 0, 0.5, 0xa59b8b], ['N', 0, 6.25, 3.5, 3.72, 0, 0.55, STRIP], ['N', 0, 6.25, 3.72, 5.3, 0, 0.3, BRICK], ['N', 0, 6.25, 5.3, 5.5, 0, 0.55, STRIP],
    ['E', 9.2, 22.2, 2.85, 3.5, 0, 0.5, 0xa59b8b], ['E', 9.2, 22.2, 3.5, 3.72, 0, 0.55, STRIP], ['E', 9.2, 22, 3.72, 5.3, 0, 0.3, BRICK], ['E', 9.2, 22.2, 5.3, 5.5, 0, 0.55, STRIP],
    // the closed café: orange pillars and a brown canopy
    ...[6.3, 9.25, 12.35, 15.5].map((u) => ['N', u, u + 0.5, -0.8, 2.95, 0, 0.2, OCHRE]), ['N', 6.25, 16.6, 3.2, 3.62, 0, 1, 0x5b4642], ['N', 6.25, 16.6, 3, 3.2, 0, 1.02, 0xcfc6b5], ['N', 9.3, 9.5, 3.7, 5.5, 0, 0.12, RUST], ['N', 12.6, 12.8, 3.7, 5.5, 0, 0.12, RUST], ['N', 6.25, 17.1, 5.35, 5.55, 0, 0.12, RUST],
    ['E', 0, 6, 2.75, 3.6, 0, 0.35, 0xe2ddd0],
  ],
  sweeps: [{ path: [['E', 0], ['E'], ['N', null]], col: 0xa89d8e, profile: [[0, C1 + 4 * CF + 0.3], [0.8, C1 + 4 * CF + 0.35], [0.8, C1 + 4 * CF + 0.55], [0, C1 + 4 * CF + 0.6]] }],
  cloths: [['E', 0, 3, 2.7, 1.5, 0.6, 0xd9ccb0], ['E', 3.1, 6, 2.7, 1.5, 0.6, 0xd9ccb0]],
  boards: [
    ['N', 0.05, 6.2, 2.87, 3.49, 0.52, 'north', 0.4], ['E', 9.6, 11.6, 2.87, 3.49, 0.52, 'bread', 0.4], ['E', 14.3, 16.3, 2.87, 3.49, 0.52, 'pastry', 0.4], ['E', 19.3, 21.3, 2.87, 3.49, 0.52, 'coffee', 0.4], ...[6.3, 9.25, 12.35, 15.5].map((u) => ['N', u + 0.02, u + 0.48, 1.3, 2.5, 0.22, 'lozenge']), ['N', 1.15, 3.55, 3.75, 5.28, 0.32, 'oven', 0.4], ['E', 10.4, 12.8, 3.75, 5.28, 0.32, 'oven', 0.4], ['E', 17.6, 20, 3.75, 5.28, 0.32, 'oven', 0.4], ['N', 3.8, 5.9, 3.8, 5.25, 0.32, 'cage'],
    ['N', 0.75, 3.1, 0.1, 2.8, 0.05, 'loaves', 0.6], ['E', 10.2, 12.9, 0.1, 2.8, 0.05, 'loaves', 0.6], ['N', 9.9, 12.3, 3.74, 4.12, 0.03, 'club'], ['N', 6.85, 9.2, 0.15, 2.05, 0.05, 'pale', 0.1], ['N', 9.8, 12.3, 0.15, 2.05, 0.05, 'black'], ['N', 12.9, 15.45, 0.15, 2.05, 0.05, 'black'], ['N', 16.1, 17.1, 0, 2.7, 0.05, 'grille'],
    ...[7.6, 10.7, 13.8].map((u) => ['N', u, u + 0.9, 2.2, 2.85, 0.05, 'blank']), ...[6.5, 9.75, 13].flatMap((u) => ['N'].map((f) => [f, u, u + 2.6, 4.2, 5.3, 0.05, 'boarded'])),
    ['E', 0.05, 5.95, 2.78, 3.58, 0.37, 'butcher', 0.4], ['E', 0.2, 5.8, 0.1, 2.7, 0.05, 'fruits', 0.4],
    ...range(4).flatMap((k) => [['N', 3.7], ['N', 7], ['E', 2.3], ['E', 5.6], ['E', 10]].map(([f, u], n) => [f, u, u + 1.45, C1 + 0.95 + k * CF, C1 + 2.45 + k * CF, f === 'N' ? 0.57 : u > 9 ? 0.04 : 0.47, (n * 3 + k) % 4 ? 'half' : 'shut'])),
  ],
  pictures: {
    north: [615, 62, red([['bakery', 0.2, 0.3], ['coffee', 0.82, 0.3]])], ...Object.fromEntries(['bread', 'pastry', 'coffee'].map((t) => [t, [200, 62, red([[t, 0.5, 0.9]])]])),
    lozenge: [46, 120, (g, w, h) => { ground(g, w, h, '#a8672f'); for (const y of [0.25, 0.5, 0.75]) (g.strokeStyle = '#5a2c1e'), (g.lineWidth = 4), g.beginPath(), g.moveTo(w / 2, h * (y - 0.16)), g.lineTo(w * 0.9, h * y), g.lineTo(w / 2, h * (y + 0.16)), g.lineTo(w * 0.1, h * y), g.closePath(), g.stroke(); }], oven: [236, 150, oven], loaves: [200, 221, loaves], club: [240, 38, club],
    cage: [150, 104, (g, w, h) => { ground(g, w, h, '#35302e'); for (const x of [0.06, 0.54]) box(g, '#a9a69c', w * x, h * 0.22, w * 0.4, h * 0.74), (g.fillStyle = '#4b4a48'), g.beginPath(), g.arc(w * (x + 0.2), h * 0.6, h * 0.2, 0, 7), g.fill(); for (let x = 0; x < w; x += 9) box(g, '#1f1c1c', x, 0, 1.5, h); }],
    pale: [150, 120, (g, w, h) => { ground(g, w, h, '#a9c0c4'), box(g, '#6d4b40', w / 2 - 3, 0, 5, h), box(g, '#e8ecec', w * 0.16, h * 0.4, 30, 9), box(g, '#b8535a', w * 0.3, h * 0.55, 24, 14); }], black: [150, 120, film(2, '#4d5255')], grille: [70, 180, (g, w, h) => { ground(g, w, h, '#23211f'); for (let y = 4; y < h; y += 14) for (let x = 3; x < w; x += 13) (g.strokeStyle = '#4a4a4a'), (g.lineWidth = 2), g.strokeRect(x, y, 10, 11); }], blank: plate(50, 38, '#c9ab95', []), boarded: [120, 52, (g, w, h) => { ground(g, w, h, '#b0a897'), box(g, '#8f8776', w * 0.34, 0, 2, h), box(g, '#8f8776', w * 0.67, 0, 2, h), box(g, '#3a332f', w * 0.42, 3, 18, 12); }],
    butcher: [470, 64, (g, w, h) => { ground(g, w, h, '#ece6da'), box(g, '#b8302c', 0, h * 0.8, w, h * 0.2), says(g, 'ΠΑΝΤΟΠΩΛΕΙΟ', w * 0.23, h * 0.4, w * 0.4, 'plain', 28, '#b8302c'), says(g, 'ΚΡΕΟΠΩΛΕΙΟ', w * 0.79, h * 0.4, w * 0.36, 'plain', 28, '#b8302c'), (g.fillStyle = '#c4504a'), g.beginPath(), g.ellipse(w * 0.52, h * 0.42, 20, 13, 0.2, 0, 7), g.fill(); }], fruits: [210, 98, fruit],
    shut: [84, 86, pane(1, '#a07a70')], half: [84, 86, pane(0.35, '#8f7a6a')],
  },
  // the kiosk and its old tree stand on the square, across the slip road from this front
  street: [['clear', 'N', 9.4, 3.4, 1.5, 'tree'], ['mulberry', 'N', 3.2, 2.6, 0.7], ['mulberry', 'N', 11.9, 2.1, 0.8], ['mulberry', 'N', 16.8, 2.1, 0.7], ['basket', 'N', 4, 2.6], ['kiosk', 'N', -0.3, 19, 2.8], ['mulberry', 'N', 0.5, 15.7, 1.1]],
  glows: [['N', 3, 1.4, 3.6, 3.2, 2.4, 1.4], ['E', 16, 1.4, 4.2, 3.2, 2.4, 1.4], ['E', 3, 1.4, 3, 2, 1.9, 1.5]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_17': { 6016: bank, 6677: smiles, 6678: empty, 6679: long, 19560: horiatiko } };
