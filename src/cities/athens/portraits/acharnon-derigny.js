// Αχαρνών with Δεριγνύ and Παρασίου, measured on panoramas of 2022 (Mapillary 660142975705965, 410870871009571, 1558081504628169, 473010581222132, 833779377623281, 730006988011331, 1415549072223094, 499135768665105,
// 150252857497811, 2915947658665771, 393390819326142, 1075323366386885), and trees on 321645489896571, 3193903650854721 and 149390607579296. The two old houses on Αχαρνών meet two metres north of where the map has it. See src/world/portrait.js for what the numbers are.
import { BIG, CLOTHES, DOOR, MARKET, OFFICE, SHOP, SMALL, WINDOW, film, ground, plate, says } from './draw.js';

const AT = [-666, -2206];
const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const oval = (g, col, x, y, a, b = a, turn = 0) => ((g.fillStyle = col), g.beginPath(), g.ellipse(x, y, a, b, turn, 0, 7), g.fill());
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const range = (n) => Array.from({ length: n }, (_, k) => k);
/** What is sprayed on a wall, never a word. */
function scrawl(g, x, y, w, h, col, seed, thick = 4) {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y + h * r());
  for (let k = 1; k < 9; k++) g.quadraticCurveTo(x + (w * (k - r())) / 8, y + h * r(), x + (w * k) / 8, y + h * r());
  g.stroke();
}
const roller = (col, dark, ...tags) => (g, w, h) => { ground(g, w, h, col); for (let y = 0; y < h; y += 7) box(g, dark, 0, y, w, 2); for (const [x, y, a, b, ink, seed] of tags) scrawl(g, x * w, y * h, a * w, b * h, ink, seed); };
const pane = (down, wood) => (g, w, h) => {
  ground(g, w, h, '#ece9e1'), box(g, '#3a4149', 5, 5, w - 10, h - 10), box(g, 'rgba(210,220,225,.25)', 8, 5, w * 0.3, h - 10), box(g, '#ece9e1', w / 2 - 3, 5, 6, h - 10);
  box(g, wood, 5, 5, w - 10, (h - 10) * down); for (let y = 8; y < h * down; y += 5) box(g, 'rgba(0,0,0,.2)', 5, y, w - 10, 1.5);
};

// ---- the betting shop, in the block with the fluted pillars
const P1 = 4.4, PF = 3.05, STONE = 0xc9bca6, SLATE = 0x73777d, WHITE = 0xe9e7e2;
/** The wheel of coloured feathers that goes with the name. */
function wheel(g, x, y, r) {
  ['#e8b52c', '#ef8a2c', '#d8432f', '#b52c3c', '#7a2f6a', '#31408f', '#2b6cb0', '#2f9a8f', '#4f9a3f', '#9ab53a'].forEach((col, k) => {
    g.save(), g.translate(x, y), g.rotate((k * Math.PI) / 5), (g.fillStyle = col), g.beginPath(), g.moveTo(r * 0.3, 0), g.bezierCurveTo(r * 0.55, -r * 0.55, r * 0.95, -r * 0.4, r, r * 0.18), g.bezierCurveTo(r * 0.8, -r * 0.12, r * 0.55, -r * 0.1, r * 0.34, r * 0.16), g.fill(), g.restore();
  });
}
const play = (x, back) => (g, w, h) => { ground(g, w, h, back), says(g, 'play', w * x, h * 0.42, w * 0.4, 'round', h * 0.66, '#2a4f9e'), says(g, 'οπαπ', w * x + h * 0.4, h * 0.86, h, 'round', h * 0.2, '#4a5a7a'), wheel(g, w * x + h * 1.35, h * 0.42, h * 0.36); };
const shutter = (g, w, h, what) => { ground(g, w, h, '#dcdbd7'), box(g, '#8f8f8c', 0, h * 0.72, w, 4), box(g, '#c4c3bf', 0, h * 0.74, w, h * 0.26), box(g, '#5d5f62', 0, 0, w, h * 0.05), what(); };
const betting = {
  name: 'acharnon-derigny play', at: AT, seed: 6221, levels: 6, gf: P1, fh: PF, back: 0, first: 1, paint: 0xb9a78e, slab: [0.25, 0xa99c88], worn: 0.45,
  flats: { rail: 'bars', iron: 0xbab4a5, cloth: 0x2c7357, stripes: false },
  ring: [[31.3, 0.7, 1], [9.4, -3.7, 1], [13.4, -27, 0], [28.5, -23.7, 2], [27.4, -16.2, 2], [31.3, -15.3, 2], [30.8, -12.3, 2], [32.7, -11.9, 0]],
  frames: { S: { wall: 0 }, W: { wall: 1 } },
  storeys: { 0: [[5.1, 'flats', { deep: 1.2 }], [7.5, 'blind', { tint: WHITE }], [15.5, 'flats', { deep: 1.35 }], [17.2, 'blind', { tint: WHITE }], [21.6, 'flats', { deep: 1.2 }], [22.34, 'blind']], 1: [[0.6, 'blind'], [5.7, 'flats', { deep: 1.2 }], [9.2, 'blind', { tint: WHITE }], [18.2, 'flats', { deep: 1.35 }], [20.6, 'blind', { tint: WHITE }], [23.64, 'flats', { deep: 1.2 }]] },
  plain: [['S', 0, null, -0.8, P1, 0, STONE], ['W', 0, null, -0.8, P1, 0, STONE]],
  panes: [['S', 0.9, 3.3, 0.1, 2.9, 0.05, BIG, OFFICE, 1], ['S', 11, 13, 0, 2.9, 0.05, DOOR], ['S', 16.8, 19.2, 0, 2.6, 0.05, BIG, MARKET], ['W', 20.1, 22.7, 0, 2.85, 0.05, BIG, OFFICE, 1]],
  boxes: [
    // the fluted pillars, and the grey frames of the openings between them
    ...[0.1, 5.35, 8.9, 12.35, 15.9, 19.05, 22.95].map((u) => ['W', u, u + 0.65, -0.8, 4.2, 0, 0.16, 0xd3c8b4]), ...[0.05, 3.45, 6.2, 9.6].map((u) => ['S', u, u + 0.65, -0.8, 4.2, 0, 0.16, 0xd3c8b4]),
    ...[2.3, 6.1, 9.65, 13.1, 16.6].flatMap((u) => [['W', u, u + 0.45, -0.7, 3.3, 0, 0.08, SLATE], ['W', u + 1.95, u + 2.4, -0.7, 3.3, 0, 0.08, SLATE], ['W', u, u + 2.4, 2.95, 3.35, 0, 0.09, SLATE]]),
    ['S', 4.15, 6.15, 2.9, 3.3, 0, 0.09, SLATE], ['S', 6.9, 7.25, -0.7, 3.3, 0, 0.08, SLATE], ['S', 9.2, 9.55, -0.7, 3.3, 0, 0.08, SLATE], ['S', 6.9, 9.55, 2.95, 3.35, 0, 0.09, SLATE],
    ['W', 19.8, 22.9, 2.9, 3.65, 0, 0.14, 0xeceae4], ['S', 0.75, 3.4, 2.9, 3.6, 0, 0.14, 0xeceae4], ['S', 0, 22.34, 4.18, 4.4, 0, 0.12, 0xb9ad98], ['W', 0, 23.64, 4.18, 4.4, 0, 0.12, 0xb9ad98],
    ['S', 13.4, 13.65, -0.6, 3.5, 0, 0.2, 0xb0242a], ['S', 16.35, 16.6, -0.6, 3.5, 0, 0.2, 0xb0242a], ['S', 19.3, 19.5, -0.6, 3.5, 0, 0.2, 0xb0242a],
  ],
  cloths: [['S', 13.4, 16.45, 2.95, 1.1, 0.35, 0xe9b52e], ['S', 16.6, 19.5, 2.9, 1.1, 0.35, 0xe9b52e]],
  boards: [
    ['W', 19.85, 22.85, 2.93, 3.62, 0.16, 'sign', 0.5], ['S', 0.8, 3.35, 2.93, 3.57, 0.16, 'sign', 0.5],
    ...[2.75, 9.95 + 0.15, 17.05].map((u) => ['W', u, u + 1.5, 0.05, 2.95, 0.05, 'wheel']), ...[6.55, 13.55].map((u) => ['W', u, u + 1.5, 0.05, 2.95, 0.05, 'named']), ['S', 7.25, 9.2, 0.05, 2.95, 0.05, 'wheel'], ['S', 4.2, 6.1, 0, 2.9, 0.05, 'grey'],
    ['W', 20.7, 21.9, 0.4, 2, 0.07, 'poster', 0.4], ['S', 1.7, 2.6, 0.9, 2.7, 0.07, 'poster', 0.4],
    ...[5.45, 9, 12.45, 16, 19.15].map((u) => ['W', u, u + 0.45, 3.45, 3.9, 0.17, 'ring']), ...[3.55, 6.3, 9.7].map((u) => ['S', u, u + 0.45, 3.45, 3.9, 0.17, 'ring']),
    ['S', 13.65, 16.35, 2.98, 3.75, 0.1, 'drinks', 0.5], ['S', 16.6, 19.3, 2.98, 3.7, 0.1, 'balkan', 0.5], ['S', 13.65, 16.35, 0, 2.75, 0.05, 'fruit', 0.4], ['S', 20.1, 21.9, 0.1, 1.6, 0.05, 'bars'],
    ...range(5).flatMap((k) => [['S', 5.65, 7.05], ['S', 15.65, 16.95], ['W', 6.9, 8.5], ['W', 18.7, 20.2]].map(([f, a, z], n) => [f, a, z, P1 + 0.95 + k * PF, P1 + 2.4 + k * PF, 0.05, (n + 2 * k) % 3 ? 'half' : 'shut'])),
  ],
  pictures: {
    sign: [330, 76, play(0.38, '#eceae4')], wheel: [120, 232, (g, w, h) => shutter(g, w, h, () => wheel(g, w / 2, h * 0.38, w * 0.46))], named: [120, 232, (g, w, h) => shutter(g, w, h, () => (says(g, 'play', w * 0.36, h * 0.4, w * 0.62, 'round', 50, '#2a4f9e'), says(g, 'οπαπ', w * 0.52, h * 0.5, 40, 'round', 15, '#4a5a7a'), wheel(g, w * 0.82, h * 0.31, 19)))],
    grey: [130, 190, (g, w, h) => { ground(g, w, h, '#c9c9c6'), box(g, '#6d7075', w * 0.42, 0, w * 0.1, h), box(g, '#a9aaa8', 0, h * 0.7, w, 4); }], poster: [84, 120, (g, w, h) => { ground(g, w, h, '#4a2370'), oval(g, '#d9c23a', w / 2, h * 0.38, w * 0.26), box(g, '#e8e4f0', w * 0.15, h * 0.7, w * 0.7, 6), box(g, '#e8e4f0', w * 0.25, h * 0.8, w * 0.5, 5); }],
    ring: [34, 34, (g, w, h) => { ground(g, w, h, '#d3c8b4'), oval(g, '#8f8572', w / 2, h / 2, w * 0.45), oval(g, '#cfc4b0', w / 2, h / 2, w * 0.35); }],
    drinks: [270, 77, (g, w, h) => { ground(g, w, h, '#d9d4c6'); for (const x of [0, 0.82]) box(g, '#c3202a', w * x, 0, w * 0.18, h), (g.strokeStyle = '#f4efe9'), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * x + 6, h * 0.75), g.bezierCurveTo(w * x + 20, h * 0.2, w * x + 26, h * 0.85, w * x + 42, h * 0.3), g.stroke(); says(g, 'ΤΣΙΓΑΡΑ - ΠΟΤΑ', w / 2, h * 0.32, w * 0.6, 'plain', 25, '#2a2a2c'), says(g, 'ΑΝΑΨΥΚΤΙΚΑ', w / 2, h * 0.7, w * 0.6, 'plain', 25, '#2a2a2c'); }],
    balkan: [270, 72, (g, w, h) => { ground(g, w, h, '#efece4'), box(g, '#1f8a55', 0, h * 0.34, w, h * 0.33), box(g, '#c4262e', 0, h * 0.67, w, h * 0.33), says(g, 'БЪЛГАРИЯ', w / 2, h * 0.19, w * 0.7, 'slab', 23, '#2f5d46'), says(g, 'МАРКЕТ', w / 2, h * 0.84, w * 0.6, 'slab', 21, '#f4efe9'); }],
    fruit: [180, 180, (g, w, h) => { ground(g, w, h, '#241f1c'); const r = dice(8); box(g, '#ffe9bf', w * 0.1, h * 0.1, w * 0.8, 4); for (let k = 0; k < 9; k++) oval(g, '#e3c43a', w * (0.55 + 0.045 * k), h * 0.47, 5, 14, 0.4); for (const y of [0.66, 0.8]) { box(g, '#7a5a3a', 0, h * (y + 0.05), w, h * 0.06); for (let x = 6; x < w; x += 11) oval(g, ['#d98a2a', '#b8322c', '#e3c43a', '#5f8f3a', '#8a5a7a'][Math.floor(x / 50) % 5], x, h * (y + 0.03 * r()), 6); } }],
    bars: [110, 92, (g, w, h) => { ground(g, w, h, '#4a4740'); for (let x = 2; x < w; x += 10) box(g, '#dcd8cd', x, 0, 4, h); for (const y of [0.05, 0.5, 0.92]) box(g, '#dcd8cd', 0, h * y, w, 4); }], shut: [84, 86, pane(1, '#a49c90')], half: [84, 86, pane(0.35, '#8a6a58')],
  },
  rounds: [['W', 16, 2.4, 0.14, -0.3, 0.75, 0xa8201f], ['W', 16, 2.4, 0.2, 0.45, 0.6, 0xa8201f]],
  street: [
    ['clear', 'W', 1.2, 5.6, 1.5, 'tree'], ['clear', 'W', 10.7, 5.2, 1.5, 'tree'], ['clear', 'W', 24.9, 0.1, 1.6, 'tree'], ['clear', 'S', 8.4, 1.1, 1, 'tree'], ['clear', 'S', 17, 1, 1, 'tree'],
    ['mulberry', 'W', 5, 4.2, 0.6], ['mulberry', 'W', 12, 4.2, 0.7], ['bush', 'W', 17.6, 4, 1.8], ['mulberry', 'S', 8.8, 1.3, 0.75], ['mulberry', 'S', 22.9, 1.3, 0.8],
    ['bollard', 'W', 0.8, 4.7], ['bollard', 'W', 4, 4.7], ['bollard', 'W', 21.2, 4.7], ['bollard', 'W', 22.8, 4.7],
  ],
  glows: [['W', 21.4, 1.4, 3, 2, 2, 2.2], ['S', 16.4, 1.5, 4, 2.6, 2.2, 1.5]],
};

// ---- the pet shop, whose storeys above stand on one pillar. Two photographs from different places put its windows 1.5 m behind the line of the map, which is the edge of the balconies.
const B1 = 5, BF = 3, PALE = 0xe6e3dc, COAL = 0x232225;
/** Film on the panes with an animal on each, in grey as they are printed. */
const beast = (dogs) => (g, w, h) => {
  ground(g, w, h, '#b7cfc6'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, 'rgba(255,255,255,.35)'), f.addColorStop(1, 'rgba(110,140,130,.25)'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  const n = dogs.length; dogs.forEach((dog, k) => {
    const x = (w * (k + 0.5)) / n, y = h * 0.6, s = Math.min((w / n) * 0.3, h * 0.3), c = dog ? '#5f6260' : '#767873';
    box(g, '#c23a3f', x - s * 0.35, h * 0.06, s * 0.7, 4), oval(g, '#c23a3f', x, h * 0.05, s * 0.14);
    oval(g, c, x, y, s * 0.75, s * 0.36), oval(g, c, x + s * 0.68, y - s * 0.55, s * 0.3, s * 0.27); for (const d of [-0.6, -0.42, 0.38, 0.56]) box(g, c, x + s * d, y, s * 0.13, s * 0.88);
    oval(g, c, x + s * 0.52, y - s * 0.28, s * 0.22, s * 0.4, -0.4), dog ? (oval(g, c, x + s * 0.95, y - s * 0.48, s * 0.2, s * 0.12), oval(g, '#454846', x + s * 0.52, y - s * 0.62, s * 0.1, s * 0.25, 0.3)) : ((g.fillStyle = c), g.beginPath(), g.moveTo(x + s * 0.45, y - s * 0.7), g.lineTo(x + s * 0.5, y - s), g.lineTo(x + s * 0.68, y - s * 0.78), g.lineTo(x + s * 0.88, y - s), g.lineTo(x + s * 0.92, y - s * 0.66), g.fill());
    (g.strokeStyle = c), (g.lineWidth = s * 0.12), (g.lineCap = 'round'), g.beginPath(), g.moveTo(x - s * 0.7, y - s * 0.1), g.quadraticCurveTo(x - s * 1.1, y - s * 0.2, x - s * 0.95, y - s * 0.75), g.stroke();
    if (k) box(g, '#4b514f', (w * k) / n - 2, 0, 4, h);
  });
};
const bird = (g, w, h) => { ground(g, w, h, '#232225'), says(g, 'BirdMarket', w / 2, h * 0.52, w * 0.8, 'round', h * 0.62, '#f2f1ee'); };
const magic = (g, w, h) => { ground(g, w, h, '#232225'), says(g, 'MAGIC', w / 2, h * 0.36, w * 0.5, 'comic', h * 0.56, '#d3dc3a'), says(g, 'Pet Shop', w / 2, h * 0.8, w * 0.4, 'comic', h * 0.3, '#eceae4'); };
const pets = {
  name: 'acharnon-derigny pets', at: AT, seed: 14814, levels: 7, gf: B1, fh: BF, back: 0, first: 1, paint: 0xe0d6c4, slab: [0.35, 0xd6cdbf], worn: 0.3,
  flats: { rail: 'wall', iron: 0x666c7d, cloth: 0x2f7d62, stripes: false },
  ring: [[12.3, 11.8, 1], [12.25, 10.5, 1], [27.35, 12.9, 0], [26.8, 18.2, 2], [18.9, 17.2, 2], [18.3, 22.3, 0], [7.4, 20.9, 1], [8.6, 11.4, 1]],
  frames: { Q: { wall: 0 }, N: { wall: 1 }, W: { wall: 6 }, C: { wall: 7 }, A: { wall: 6, from: [0, -3.8], to: [8.5, -3.8] }, end: { wall: 6, from: [8.5, -3.8], to: [8.5, 0] } },
  storeys: { 0: [[1.31, 'blind']], 1: [[0.6, 'blind'], [7, 'flats', { deep: 1.5 }], [8.6, 'blind'], [14.9, 'flats', { deep: 1.5 }], [15.29, 'blind']], 6: [[8.9, 'flats', { deep: 1.7 }], [9.58, 'blind']], 7: [[3.72, 'blind']] },
  plain: [['N', 0, null, -0.8, B1, 0, PALE], ['Q', 0, null, -0.8, B1, 0, PALE], ['A', 0, null, -0.8, B1, 0, PALE], ['end', 0, null, -0.8, B1, 0, PALE], ['W', 8.5, null, -0.8, B1, 0, PALE], ['W', 0, 8.5, 4.55, B1, 0, 0xd6cdbf], ['C', 0, null, 4.55, B1, 0, 0xd6cdbf]],
  panes: [['N', 0.2, 0.5, 5.9, 7.3, 0.04, WINDOW], ['A', 4.7, 6.1, 0.1, 2.65, 0.05, SHOP, SMALL]],
  boxes: [['W', 2.3, 2.95, -0.8, 4.56, -0.65, 0, PALE], ['N', 0, 15.29, 4.3, 4.62, 0, 1.5, 0xd6cdbf], ...[[0.9, 4.6], [5.2, 9.5], [10.3, 14.75]].map(([a, z]) => ['N', a, z, 2.72, 3.32, 0, 0.12, COAL]), ['A', 0.05, 2.05, 2.72, 3.32, 0, 0.12, COAL], ['A', 2.85, 6.2, 2.72, 3.32, 0, 0.12, COAL], ['A', 7.4, 8.3, 3.3, 4.1, 0.1, 0.5, 0xd9d7d0], ['A', 7.1, 8.45, 2.6, 4.4, 0, 0.06, 0xb9ad9a],
    // the yellow telephone before the arcade
    ['W', 5.45, 5.6, -0.3, 1.2, 2.2, 2.35, 0xd9b81f], ['W', 5.1, 5.95, 1.1, 2.1, 2.15, 2.3, 0xe3c224], ['W', 5.1, 5.18, 1.1, 2.1, 2.3, 2.85, 0xe3c224], ['W', 5.87, 5.95, 1.1, 2.1, 2.3, 2.85, 0xe3c224], ['W', 5.1, 5.95, 2.1, 2.22, 2.15, 2.9, 0xe3c224],
    ['N', 0.05, 0.85, 1.9, 2.6, 0.1, 0.45, 0xdcdad3], ['N', 0.1, 0.8, 2.75, 3.4, 0.1, 0.45, 0xdcdad3]],
  floors: [['W', [[0, 0], [9.58, 0], [9.58, -3.8], [0, -3.8]], 4.56, false, 0xd8d1c4]],
  boards: [
    ['N', 1.05, 4.5, 0.25, 2.72, 0.06, 'pair', 0.3], ['N', 5.3, 9.4, 0.25, 2.72, 0.06, 'mixed', 0.3], ['N', 10.4, 14.65, 0.25, 2.72, 0.06, 'pair', 0.3], ['N', 1.05, 4.5, 3.32, 4.28, 0.06, 'small', 0.3], ['N', 5.3, 9.4, 3.32, 4.28, 0.06, 'small', 0.3], ['N', 10.4, 14.65, 3.32, 4.28, 0.06, 'small', 0.3],
    ['N', 0.95, 4.55, 2.75, 3.3, 0.14, 'magic', 0.5], ['N', 5.25, 9.45, 2.75, 3.3, 0.14, 'bird', 0.5], ['N', 10.4, 14.7, 2.75, 3.3, 0.14, 'magic', 0.5], ['A', 0.1, 2, 2.75, 3.3, 0.14, 'short', 0.5], ['A', 2.9, 4.8, 2.75, 3.3, 0.14, 'short', 0.5],
    ['A', 0.1, 2, 0.25, 2.7, 0.06, 'one', 0.3], ['A', 0.1, 2, 3.32, 4.4, 0.06, 'small', 0.3], ['A', 2.9, 4.6, 0.25, 2.7, 0.06, 'one', 0.3], ['A', 2.9, 6.1, 3.32, 4.4, 0.06, 'glass'], ['A', 7.25, 8.35, 0, 2.55, 0.05, 'wood'],
    ...range(6).map((k) => ['N', 7.35, 8.3, B1 + 0.9 + k * BF, B1 + 2.35 + k * BF, 0.05, 'win']),
  ],
  pictures: { pair: [300, 180, beast([1, 1])], mixed: [300, 180, beast([1, 0])], small: [230, 80, beast([0, 1])], one: [160, 170, beast([1])], magic: [300, 42, magic], bird: [300, 40, bird], short: [210, 44, bird], glass: [150, 60, film(2, '#56585a')], wood: [100, 230, (g, w, h) => { ground(g, w, h, '#a8672f'); for (const x of [0.08, 0.54]) for (const y of [0.05, 0.36, 0.67]) box(g, '#8a5226', w * x, h * y, w * 0.38, h * 0.27), box(g, '#b9763a', w * (x + 0.04), h * (y + 0.02), w * 0.3, h * 0.23); }], win: [62, 94, pane(0.4, '#c9c2b4')] },
  street: [['clear', 'N', 3.7, 3.2, 1.6, 'tree'], ['mulberry', 'N', 0.8, 2.7, 0.7], ['mulberry', 'N', 5, 2.7, 0.7], ['mulberry', 'W', 12.9, 4.2, 1]],
  glows: [['N', 7.4, 1.4, 5, 1.9, 2.2, 2], ['W', 2, -2, 3.5, 1.9, 2.1, 1.9]],
};

// ---- the two old houses
/** Two leaves of wooden slats, as over the windows of the first storeys. */
const leaves = (g, w, h) => { ground(g, w, h, '#4b4d55'); for (const x of [0.04, 0.29, 0.52, 0.77]) { box(g, '#8f909c', w * x, 3, w * 0.2, h - 6); for (let y = 8; y < h - 8; y += 5) box(g, '#6b6c78', w * (x + 0.03), y, w * 0.14, 2); } };
const portal = (g, w, h) => { ground(g, w, h, '#5d6673'), box(g, '#3a3f49', w * 0.05, h * 0.03, w * 0.9, h * 0.15); for (let x = 0.08; x < 0.92; x += 0.07) box(g, '#99a2ac', w * x, h * 0.03, 2, h * 0.15); for (const x of [0.06, 0.53]) box(g, '#8793a0', w * x, h * 0.21, w * 0.41, h * 0.79), box(g, '#2b3038', w * (x + 0.09), h * 0.26, w * 0.23, h * 0.27), (g.strokeStyle = '#6b7784'), (g.lineWidth = 3), g.strokeRect(w * (x + 0.08), h * 0.62, w * 0.25, h * 0.3); };
const Y1 = 5.7, BUTTER = 0xe6dab8, TRIM = 0xf1ead6, ICE = 0xc3cccd, FROST = 0xdbe1e0;
const yellow = {
  name: 'acharnon-derigny yellow', at: AT, seed: 22407, levels: 2, gf: Y1, fh: 4.6, back: 0, first: 9, paint: BUTTER, worn: 0.4,
  ring: [[18.3, 22.3, 2], [17.55, 31, 0], [6.48, 29.45, 1], [7.4, 20.9, 0]],
  frames: { W: { wall: 2 } }, storeys: { 2: [[8.6, 'blind']] }, plain: [['W', 0, null, -0.8, Y1, 0, 0xdfd3b0]],
  panes: [['W', 2.9, 5.7, 3.85, 5.05, 0.05, BIG, 0, 1, 1], ['W', 6.6, 8, 3.85, 5.05, 0.05, BIG, 0, 1, 1]],
  boxes: [
    ...[0.1, 2.15, 5.75, 8.1].flatMap((u) => range(9).map((k) => ['W', u, u + 0.45, 0.1 + k * 0.6, 0.62 + k * 0.6, 0, 0.09, BUTTER])), ['W', 0, 8.6, 5.5, 5.75, 0, 0.18, TRIM], ['W', 0, 8.6, 5.95, 6.05, 0, 0.1, TRIM], ['W', 0, 8.6, 9.65, 9.85, 0, 0.2, TRIM], ['W', 0, 8.6, 9.95, 10.25, 0, 0.5, TRIM],
    ...[5.5, 5.85, 8.1, 8.35].map((u) => ['W', u, u + 0.2, 9, 9.7, 0, 0.3, TRIM]), ['W', 6.1, 8.3, 5.75, 5.95, 0, 0.95, 0xd3c7a8], ['W', 6.3, 6.5, 5.35, 5.75, 0, 0.6, 0xd3c7a8], ['W', 7.9, 8.1, 5.35, 5.75, 0, 0.6, 0xd3c7a8], ['W', 0.5, 1.95, 5.75, 5.95, 0, 0.8, 0xd3c7a8], ['W', 2.4, 8.4, 3.05, 3.2, 0, 0.35, 0xd9d6cc],
  ],
  rails: [['W', 6.15, 8.25, 5.95, 0.95, 0.9, 'ornate', 0x5b5852], ['W', 0.55, 1.9, 5.95, 0.95, 0.75, 'ornate', 0x5b5852]],
  boards: [...[[0.75, 1.7], [2.95, 3.95], [4.55, 5.55], [6.7, 7.7]].map(([a, z]) => ['W', a, z, 6.05 + (a > 2 && a < 6 ? 0.7 : 0), 8.9, 0.05, 'leaves']), ['W', 0.6, 1.8, 0, 2.95, 0.05, 'door'], ['W', 2.9, 5.7, 0, 3.05, 0.05, 'tagged'], ['W', 6.6, 8, 0, 3.05, 0.05, 'grey']],
  pictures: { leaves: [90, 190, leaves], door: [110, 210, portal],
    tagged: [210, 180, (g, w, h) => { ground(g, w, h, '#4a4038'), box(g, '#2f2a27', 0, 0, w, h * 0.3); for (let x = 0; x < w; x += 47) box(g, '#5f5247', x, h * 0.32, 43, h * 0.66); box(g, '#cfcac0', w * 0.1, h * 0.42, w * 0.2, h * 0.36), scrawl(g, w * 0.36, h * 0.45, w * 0.6, h * 0.45, '#8d6fc0', 3, 5), scrawl(g, w * 0.4, h * 0.5, w * 0.5, h * 0.36, '#c9b8e0', 33, 3), scrawl(g, w * 0.36, h * 0.32, w * 0.5, h * 0.08, '#d9d6cd', 12, 4); }],
    grey: [150, 240, (g, w, h) => { roller('#8d8b85', '#6d6b66')(g, w, h), box(g, '#3c3733', 0, 0, w, h * 0.24), scrawl(g, w * 0.1, h * 0.45, w * 0.8, h * 0.4, '#dcdad6', 15, 9), scrawl(g, w * 0.1, h * 0.45, w * 0.8, h * 0.4, '#43434a', 15, 3), scrawl(g, w * 0.1, h * 0.27, w * 0.7, h * 0.09, '#c9c23a', 6, 4); }] },
};
const rags = (g, w, h) => { ground(g, w, h, '#2b2b33'); const r = dice(19); (g.strokeStyle = '#8d97a2'), (g.lineWidth = 9), g.strokeRect(2, 2, w - 4, h - 4), box(g, '#8d97a2', w / 2 - 3, h * 0.2, 6, h), box(g, '#8d97a2', 0, h * 0.18, w, 6); for (let k = 0; k < 9; k++) { const x = w * (0.1 + 0.27 * (k % 3)), y = h * (0.24 + 0.24 * Math.floor(k / 3)); box(g, ['#d9d4cc', '#a13a55', '#3b4f7a', '#c48aa0', '#22222a', '#b0a08a'][Math.floor(6 * r())], x + 3, y, w * 0.18, h * 0.17), box(g, 'rgba(255,255,255,.2)', x + 3, y, w * 0.18, 5); } };
const blue = {
  name: 'acharnon-derigny blue', at: AT, seed: 22408, style: 1, levels: 2, gf: Y1, fh: 4.4, back: 0, first: 9, paint: ICE, worn: 0.3,
  ring: [[17.55, 31, 2], [17.1, 34.3, 0], [16.1, 42.4, 1], [5.3, 40.4, 1], [6.48, 29.45, 0]],
  frames: { S: { wall: 2 }, W: { wall: 3 } }, storeys: { 2: [[10.98, 'blind']], 3: [[11.01, 'blind']] }, plain: [['W', 0, null, -0.8, Y1, 0, ICE], ['S', 0, null, -0.8, Y1, 0, ICE]],
  panes: [],
  boxes: [
    ['W', 0.05, 0.45, -0.8, 9.6, 0, 0.18, FROST], ['W', 2.2, 2.6, -0.8, 9.6, 0, 0.18, FROST], ['W', 10.6, 11, -0.8, 9.6, 0, 0.14, FROST], ['W', 0, 11.1, 5.55, 5.8, 0, 0.24, FROST], ['W', 0, 11.1, 9.6, 9.8, 0, 0.2, FROST], ['W', 0, 11.2, 9.85, 10.1, 0, 0.45, FROST],
    ...range(5).map((k) => ['W', 2.6, 10.6, 3.35 + k * 0.45, 3.4 + k * 0.45, 0, 0.03, 0xa9b4b6]),
    // over each window a cornice on two brackets
    ...[1.35, 3.6, 5.7, 7.7, 9.6].flatMap((u) => [['W', u - 0.75, u + 0.75, 8.95, 9.12, 0, 0.3, FROST], ['W', u - 0.72, u - 0.55, 8.6, 8.95, 0, 0.22, FROST], ['W', u + 0.55, u + 0.72, 8.6, 8.95, 0, 0.22, FROST], ['W', u - 0.65, u + 0.65, 6.2, 6.32, 0, 0.14, FROST]]),
    ['W', 4.6, 7.9, 5.72, 5.92, 0, 1, 0xd3d9d8], ['W', 4.9, 5.1, 5.3, 5.72, 0, 0.65, FROST], ['W', 7.4, 7.6, 5.3, 5.72, 0, 0.65, FROST], ['W', 2.55, 3.35, 2.95, 3.55, 0.05, 0.45, 0xdcdad3],
  ],
  rails: [['W', 4.65, 7.85, 5.92, 1, 0.95, 'ornate', 0x26262c]],
  boards: [...[1.35, 3.6, 5.7, 7.7, 9.6].map((u) => ['W', u - 0.48, u + 0.48, u === 5.7 ? 5.95 : 6.35, 8.6, 0.05, 'leaves']), ['W', 0.8, 1.95, 0, 2.95, 0.05, 'door'], ['W', 0.85, 1.9, 3.7, 4.9, 0.05, 'dark'], ...[3.6, 5.7, 7.7, 9.6].map((u) => ['W', u - 0.6, u + 0.6, 0, 3, 0.05, 'rags', 0.3]), ['W', 2.65, 2.98, 0.9, 2.2, 0.03, 'red'], ['W', 6.4, 6.95, 0.6, 1.5, 0.03, 'ink']],
  pictures: { leaves: [90, 190, leaves], door: [110, 210, portal], dark: [60, 70, plate(60, 70, '#6f7f8d', [])[2]], rags: [120, 260, rags], red: [36, 110, (g, w, h) => { ground(g, w, h, '#c3cccd'); for (const y of [4, 40, 76]) scrawl(g, 4, y, w - 8, 28, '#b8303a', y + 2, 3); }], ink: [56, 80, (g, w, h) => { ground(g, w, h, '#c3cccd'), scrawl(g, 5, 8, w - 10, 30, '#33343c', 7, 3), scrawl(g, 5, 44, w - 10, 28, '#33343c', 27, 3); }] },
  glows: [['W', 7, 1.3, 3.6, 1.8, 1.7, 1.6]],
};

// ---- the brown offices: one house for whoever stands before it, two on the map, with a step at the corner
const O1 = 5.6, OF = 3, SAND = 0xd0c199, PLUM = 0x6b3f49, ROSE = 0x93604f;
const rows = (f, wins, n) => range(5).flatMap((k) => wins.map(([a, z, m = n], q) => [f, a, z, O1 + 0.8 + k * OF, O1 + 2.45 + k * OF, 0.05, (q + k) % 4 ? 'tinted' : 'lit', (q * 3 + k) % 5 ? 0 : 0.12, 0].slice(0, 8)));
const ledges = (f, l, posts) => [...range(5).flatMap((k) => [[f, 0, l, O1 + 0.28 + k * OF, O1 + 0.34 + k * OF, 0, 0.03, 0xa3946e], [f, 0, l, O1 + 2.6 + k * OF, O1 + 2.66 + k * OF, 0, 0.03, 0xa3946e]]), ...posts.map((u) => [f, u, u + 0.3, O1, O1 + 5 * OF + 0.4, 0, 0.12, 0xdacca6]), [f, 0, l, 4.65, O1, 0, 0.08, PLUM]];
const tinted = (col) => (g, w, h) => { ground(g, w, h, '#33302f'); const n = 3; for (let k = 0; k < n; k++) { const f = g.createLinearGradient(0, 0, w / 2, h); f.addColorStop(0, col), f.addColorStop(1, '#3b4152'), (g.fillStyle = f), g.fillRect((w * k) / n + 3, 4, w / n - 5, h - 8); } box(g, '#2a2828', w / 3, h * 0.76, w / 3, 2), box(g, '#2a2828', w / 3, h * 0.85, w / 3, 2); };
const unit = (f, u, y) => [f, u, u + 0.85, y, y + 0.62, 0.08, 0.42, 0xdcdad3];
const officeN = {
  name: 'acharnon-derigny offices', at: AT, seed: 10740, levels: 6, gf: O1, fh: OF, back: 0, first: 9, paint: SAND, worn: 0.25,
  ring: [[-28.2, 3.5, 1], [-14.8, 4.1, 1], [-15, 11, 0], [-28.5, 10.3, 0]],
  frames: { N: { wall: 0 }, E: { wall: 1 } }, storeys: { 0: [[13.41, 'blind']], 1: [[6.9, 'blind']] },
  plain: [['N', 0, 3.2, -0.8, O1, 0, PLUM], ['N', 3.2, 9.9, -0.8, 2.95, 0, 0xd9d3c8], ['N', 3.2, 9.9, 2.95, O1, 0, PLUM], ['N', 9.9, null, -0.8, O1, 0, PLUM], ['E', 0, null, -0.8, O1, 0, PLUM]],
  panes: [['N', 0.45, 2.95, 0.3, 4.6, 0.05, BIG, SMALL], ['N', 7, 9.6, 3.05, 4.6, 0.05, BIG, OFFICE], ['N', 10.4, 13, 3.05, 4.6, 0.05, BIG, OFFICE], ['E', 0.3, 3.2, 0.2, 4.6, 0.05, BIG, SMALL], ['E', 3.6, 6.6, 0.2, 4.6, 0.05, BIG, SMALL]],
  boxes: [...ledges('N', 13.41, [0, 3.1, 9.75, 13.1]), ...ledges('E', 6.9, [3.25, 6.6]), ['N', 0, 0.35, -0.8, 4.65, 0, 0.1, PLUM], ['N', 3.1, 9.95, 2.8, 2.98, 0, 0.12, 0xe4dfd4], ['N', 9.7, 10.1, -0.8, 2.9, 0, 0.1, 0xd9d3c8], unit('N', 7.2, O1 - 0.2), unit('N', 6.6, O1 + 3.2), unit('N', 4, O1 + 6.2), unit('N', 6.8, O1 + 6.2), unit('N', 7.2, O1 + 9.2), unit('N', 4.2, O1 + 12.1), unit('N', 5.4, O1 + 12.1), unit('E', 5.6, O1 + 0.1), unit('E', 5.6, O1 + 6.1)],
  boards: [...rows('N', [[0.4, 3], [3.55, 6.5], [6.6, 9.6], [10.2, 13]]), ...rows('E', [[0.3, 3.15], [3.65, 6.5]]), ['N', 3.6, 6.8, 3.05, 4.55, 0.07, 'coolers'], ['N', 3.7, 6.5, 0.6, 2.4, 0.05, 'clima', 0.1], ['N', 7, 9.4, 0, 2.5, 0.05, 'brown'], ['N', 10.4, 13, 0, 3, 0.05, 'brown']],
  pictures: { tinted: [180, 100, tinted('#7b83a0')], lit: [180, 100, tinted('#b0a08a')], brown: [150, 160, roller('#4d2d28', '#37201d')],
    coolers: [300, 140, (g, w, h) => { ground(g, w, h, '#3a3337'); for (let k = 0; k < 3; k++) { const x = 5 + (w * k) / 3; box(g, '#dfe0de', x, 3, w / 3 - 10, h - 6), oval(g, '#d8662c', x + 13, 17, 6), says(g, 'CLIMA', x + w / 6 + 3, 17, 56, 'plain', 15, '#33343c'), box(g, '#fafaf8', x + 18, 48 + k * 6, 52, 22), box(g, '#9aa3a8', x + 18, 64 + k * 6, 52, 3), box(g, '#c23a3f', x + 12, h - 26, 64, 5), box(g, '#c23a3f', x + 20, h - 17, 46, 4); } }],
    clima: [200, 129, (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#1c3f6a'), f.addColorStop(1, '#2f86a8'), (g.fillStyle = f), g.fillRect(0, 0, w, h), says(g, 'CLIMA', w * 0.55, h * 0.13, w * 0.5, 'plain', 28, '#f1f0ea'), (g.fillStyle = 'rgba(170,215,230,.75)'), g.beginPath(), g.moveTo(20, h * 0.66), g.lineTo(w * 0.42, h * 0.3), g.lineTo(w * 0.62, h * 0.42), g.lineTo(w * 0.24, h * 0.82), g.fill(); for (let k = 0; k < 4; k++) box(g, '#e4c84a', w * 0.58, h * (0.45 + 0.09 * k), w * (0.34 - 0.05 * k), 6); box(g, '#dfe6e8', w * 0.1, h * 0.9, w * 0.8, 6); }] },
  street: [['mulberry', 'N', 14, 1.3, 1]],
  glows: [['E', 3.4, 1.5, 4, 2.6, 2.3, 1.7]],
};
const officeE = {
  name: 'acharnon-derigny portico', at: AT, seed: 7365, levels: 6, gf: O1, fh: OF, back: 0, first: 9, paint: SAND, worn: 0.25,
  ring: [[-10.3, 11.4, 1], [-10.6, 17.9, 0], [-25.2, 17.4, 2], [-25.1, 10.5, 1]],
  frames: { E: { wall: 0 }, N: { wall: 3 }, A: { wall: 0, from: [0, -4.5], to: [6.5, -4.5] }, L: { wall: 0, from: [0, 0], to: [0, -4.5] } }, storeys: { 0: [[6.51, 'blind']], 3: [[4.6, 'blind'], [14.83, 'blind']] },
  plain: [['E', 0, null, 4.65, O1, 0, PLUM], ['N', 0, 4.6, 4.65, O1, 0, PLUM], ['A', 0, null, -0.8, O1, 0, PLUM], ['L', 0, null, -0.8, O1, 0, ROSE]],
  panes: [['A', 0.3, 2.6, 0.2, 4.4, 0.05, BIG, SMALL], ['A', 3, 6.4, 0.2, 4.4, 0.05, BIG, SMALL]],
  boxes: [...ledges('E', 6.51, [0, 3.1, 6.21]), ...ledges('N', 4.6, [0]), ...[0, 3.05, 6].map((u) => ['E', u, u + 0.5, -0.8, 4.7, -0.5, 0.06, PLUM]), unit('E', 4.4, O1 + 12), unit('N', 3, O1 + 3.1), unit('N', 3, O1 + 9.1)],
  floors: [['E', [[0, 0], [6.51, 0], [6.51, -4.5], [0, -4.5]], 4.66, false, 0xcfc8bd]],
  boards: [...rows('E', [[0.35, 3.05], [3.45, 6.15]]), ...rows('N', [[0.6, 4.1]]), ['A', 4.4, 5.9, 0.4, 1.7, 0.07, 'red', 0.4]],
  pictures: { tinted: [180, 100, tinted('#7b83a0')], lit: [180, 100, tinted('#b0a08a')], red: [120, 104, (g, w, h) => { ground(g, w, h, '#2c2724'), box(g, '#b8302c', 6, 6, w * 0.6, h * 0.4), box(g, '#e8e2d6', 12, 16, w * 0.4, 6), box(g, '#e8e2d6', 12, 28, w * 0.3, 5), (g.fillStyle = '#d9642c'), g.beginPath(), g.moveTo(w * 0.1, h), g.lineTo(w * 0.45, h * 0.5), g.lineTo(w * 0.95, h), g.fill(); }] },
  street: [['clear', 'E', 3, 5.3, 1.5, 'tree'], ['bollard', 'E', 1.2, 4.9], ['bollard', 'E', 4.2, 4.9]],
  glows: [['E', 3.3, -2, 4, 2.6, 2.3, 1.7]],
};

// ---- the empty mansion next to the offices
const R1 = 5.4, OCHRE = 0xc09457, WORN = 0xa99a84;
const ruin = {
  name: 'acharnon-derigny mansion', at: AT, seed: 10734, levels: 2, gf: R1, fh: 4.2, back: 0, first: 9, paint: OCHRE, worn: 0.9,
  ring: [[-29.1, 24.4, 2], [-28.8, 17.2, 0], [-10.6, 17.9, 1], [-10.7, 25.2, 0]],
  frames: { E: { wall: 2 } }, storeys: { 2: [[7.3, 'blind']] }, plain: [['E', 0, null, -0.8, R1, 0, 0xae8a58, 0.95]], panes: [],
  boxes: [
    ['E', 0, 0.22, -0.8, 9.3, 0, 0.12, WORN], ['E', 7.08, 7.3, -0.8, 9.3, 0, 0.12, WORN], ['E', 1.85, 2.05, 0, 9, 0, 0.1, WORN], ['E', 0, 7.3, 9, 9.25, 0, 0.25, WORN], ['E', 0, 7.3, 9.4, 9.65, 0, 0.6, 0x948672], ['E', 0, 7.3, 10.35, 10.5, 0, 0.3, 0x948672], ...[0, 1.6, 2.2, 4.4, 5, 6.9].map((u) => ['E', u, u + 0.4, 9.65, 10.5, -0.2, 0.2, WORN]), ['E', 4.45, 4.95, 9.65, 10.4, -0.05, 0.08, 0x9a6f58], ['E', 5.4, 6.9, 9.65, 10.35, -0.05, 0.08, 0x9a6f58],
    ...[0.95, 3.15, 5.95].flatMap((u) => [['E', u - 0.85, u + 0.85, 5.45, 5.65, 0, 0.75, WORN], ['E', u - 0.7, u - 0.4, 4.9, 5.45, 0, 0.5, 0x8d7f6b], ['E', u + 0.4, u + 0.7, 4.9, 5.45, 0, 0.5, 0x8d7f6b], ['E', u - 0.72, u - 0.5, 5.65, 8.5, 0, 0.12, WORN], ['E', u + 0.5, u + 0.72, 5.65, 8.5, 0, 0.12, WORN], ['E', u - 0.85, u + 0.85, 8.5, 8.68, 0, 0.3, WORN]]),
    ['E', 0.1, 0.35, 0, 3.2, 0, 0.18, WORN], ['E', 1.55, 1.8, 0, 3.2, 0, 0.18, WORN], ['E', 0.05, 1.85, 3.15, 3.35, 0, 0.26, WORN], ['E', 2.2, 7.1, 2.05, 2.2, 0, 0.12, WORN], ['E', 3.4, 6.95, 2.95, 4.7, 0, 0.1, 0xb7b4ab],
  ],
  rails: [...[0.95, 3.15, 5.95].map((u) => ['E', u - 0.82, u + 0.82, 5.65, 0.85, 0.7, 'ornate', 0x3c3833]), ['E', 2.6, 4.4, 9.65, 0.7, 0.1, 'bars', 0xa99a84], ['E', 0.4, 1.6, 9.65, 0.7, 0.1, 'bars', 0xa99a84]],
  boards: [...[0.95, 3.15, 5.95].map((u) => ['E', u - 0.48, u + 0.48, 5.7, 8.45, 0.05, 'broken']), ['E', 0.38, 1.53, 0, 3.1, 0.05, 'door'], ['E', 0.4, 1.5, 3.4, 4.35, 0.05, 'arch'], ['E', 2.25, 7.05, -0.1, 2.05, 0.05, 'mural'], ['E', 3.45, 6.9, 3, 4.65, 0.12, 'paper'], ['E', 2.3, 3.3, 2.25, 4.4, 0.05, 'tin']],
  pictures: {
    broken: [96, 270, (g, w, h) => { ground(g, w, h, '#25211f'), box(g, '#857b6e', 0, 0, 7, h), box(g, '#857b6e', w - 7, 0, 7, h), box(g, '#857b6e', w / 2 - 3, h * 0.2, 6, h), box(g, '#857b6e', 0, h * 0.2, w, 6), box(g, '#6f747a', w * 0.62, h * 0.05, w * 0.3, h * 0.9); for (let y = h * 0.08; y < h * 0.92; y += 7) box(g, '#4e5257', w * 0.65, y, w * 0.24, 3); }],
    door: [110, 290, (g, w, h) => { ground(g, w, h, '#2e2926'); for (const x of [0.06, 0.53]) { box(g, '#8d8a84', w * x, h * 0.22, w * 0.41, h * 0.78); for (let y = h * 0.26; y < h * 0.55; y += 6) box(g, '#5d5a55', w * (x + 0.06), y, w * 0.28, 3); } for (const y of [0.45, 0.7]) box(g, '#24211f', 0, h * y, w, 5); box(g, '#d9d6ce', w * 0.2, h * 0.6, w * 0.3, h * 0.2); }],
    arch: [110, 95, (g, w, h) => { ground(g, w, h, '#a99a84'), (g.fillStyle = '#2b2623'), g.beginPath(), g.arc(w / 2, h, w * 0.42, Math.PI, 0), g.fill(), (g.strokeStyle = '#6d5f4e'), (g.lineWidth = 6), g.stroke(); }],
    mural: [320, 143, (g, w, h) => { ground(g, w, h, '#3b7f82'); const r = dice(4); for (let k = 0; k < 9; k++) (g.strokeStyle = ['#cfe0dc', '#1f4f55', '#7fb3ac'][k % 3]), (g.lineWidth = 9), (g.lineCap = 'round'), g.beginPath(), g.moveTo(w * r(), h * r()), g.bezierCurveTo(w * r(), h * r(), w * r(), h * r(), w * r(), h * r()), g.stroke(); scrawl(g, 20, 30, 110, 60, '#eceae4', 44, 5); }],
    paper: [240, 116, (g, w, h) => { ground(g, w, h, '#b9b7b0'); const r = dice(6); for (let k = 0; k < 70; k++) box(g, ['#a3a19a', '#cfcdc6', '#8f8d86', '#d9d7d0'][k % 4], w * r(), h * r(), 12 + 40 * r(), 6 + 22 * r()); (g.fillStyle = '#eceae4'), g.beginPath(), g.moveTo(w * 0.38, h * 0.95), g.lineTo(w, h * 0.55), g.lineTo(w, h * 0.95), g.fill(), says(g, 'ΤΑΙ', w * 0.88, h * 0.76, w * 0.2, 'plain', 30, '#c4262e'); }], tin: [80, 170, (g, w, h) => { ground(g, w, h, '#b0a79a'); for (let x = 0; x < w; x += 9) box(g, '#8a8176', x, 0, 4, h); }],
  },
};

// ---- the flats across. The shop under the yellow band is closed, all its shutters down.
const G1 = 4.2, GF = 3, PINK = 0xdcc3b0;
const corner = {
  name: 'acharnon-derigny shutters', at: AT, seed: 19551, levels: 6, gf: G1, fh: GF, back: 0, first: 1, paint: PINK, slab: [0.24, 0xbdb0a0], worn: 0.3,
  flats: { rail: 'bars', iron: 0xb8b3a6, cloth: 0x2b7356, stripes: false },
  ring: [[-22.5, -18.4, 2], [-19.4, -18.2, 2], [-18.4, -30.7, 2], [-21.6, -31, 2], [-21, -38.5, 0], [-5, -37.3, 1], [-7.3, -5.7, 1], [-23.3, -6.9, 0]],
  frames: { E: { wall: 5 }, S: { wall: 6 } },
  storeys: { 5: [[0.9, 'blind'], [3.7, 'flats', { deep: 0.9 }], [6.8, 'blind'], [13.5, 'flats', { deep: 1.3 }], [20.6, 'flats', { deep: 1.3 }], [23.4, 'blind'], [27.2, 'flats', { deep: 1 }], [28.2, 'blind'], [31.68, 'flats', { tint: 0xc9bfae }]], 6: [[5.8, 'flats', { deep: 1.3 }], [10.6, 'blind', { tint: 0xe9e4da }], [16.04, 'blind', { tint: 0xe9e4da }]] },
  plain: [['E', 0, 20.6, -0.8, G1, 0, 0xc4baa9], ['E', 20.6, 25.8, -0.8, G1, 0, 0x6d1c3f], ['E', 25.8, null, -0.8, G1, 0, 0x7d6252], ['S', 0, null, -0.8, G1, 0, 0xe6e2d8]],
  panes: [['E', 11.1, 13.3, 0.1, 2.7, 0.05, BIG, SMALL], ['E', 16.3, 17.4, 0, 2.7, 0.05, DOOR], ['E', 18, 20.4, 0.1, 2.8, 0.05, BIG, MARKET], ['E', 20.9, 22.9, 0.2, 2.9, 0.05, BIG, CLOTHES], ['E', 23.4, 25.5, 0.2, 2.9, 0.05, BIG, CLOTHES], ['E', 29.9, 31.4, 0.3, 2.7, 0.05, BIG, SMALL]],
  boxes: [
    ['S', 0.05, 0.75, -0.6, 2.7, 0, 0.05, 0x4fa552], ['S', 15.25, 16.04, -0.6, 2.7, 0, 0.05, 0x4fa552], ['E', 0, 0.7, -0.6, 2.7, 0, 0.05, 0x4fa552],
    ['S', 2.25, 15.2, 3.05, 3.95, 0, 0.22, 0xf0cf12], ['S', 2.3, 15.2, 2.55, 3, 0, 0.12, 0xb0aeac], ['S', 11, 11.7, -0.6, 2.55, 0, 0.12, 0xece9e2], ['S', 6.6, 7.2, -0.6, 2.55, 0, 0.12, 0xd9cf9a], ['S', 0.9, 2.1, 2.7, 3.7, 0.1, 0.6, 0xdcdad3], ['S', 8.1, 9, G1 + 0.2, G1 + 0.85, 0.05, 0.4, 0xdcdad3], ['S', 10.6, 16.04, G1, G1 + 5 * GF + 0.4, 0, 0.05, 0xe9e4da],
    ['E', 4.5, 4.75, -0.6, 2.9, 0, 0.12, 0xe6dfb0], ['E', 7.9, 8.3, -0.6, 4.1, 0, 0.14, 0xe9e2cf], ['E', 8.7, 9.6, 2.3, 3, 0.05, 0.45, 0xdcdad3], ['E', 8.7, 9.6, 3.1, 3.8, 0.05, 0.45, 0xdcdad3], ['E', 12.8, 13.6, 3.1, 3.75, 0.05, 0.45, 0xdcdad3],
    ['E', 15.9, 16.2, -0.6, 3, 0, 0.1, 0xd8c63a], ['E', 17.5, 17.8, -0.6, 3, 0, 0.1, 0xd8c63a], ['E', 15.9, 17.8, 2.8, 3.1, 0, 0.1, 0xd8c63a],
    ['E', 20.6, 25.8, 2.95, 3.9, 0, 0.25, 0x5e1836], ['E', 22.95, 23.3, -0.6, 2.95, 0, 0.14, 0x8f1f50], ['E', 25.3, 25.8, 2.8, 4, 0.25, 1.3, 0xa8387a],
    // the bare black frame of an awning
    ['E', 25.9, 29.6, 4.75, 4.95, 0, 1.4, 0x1f1e1f], ['E', 25.9, 29.6, 3, 3.12, 1.3, 1.4, 0x1f1e1f], ...range(7).map((k) => ['E', 25.9 + k * 0.6, 25.97 + k * 0.6, 3.12, 4.75, 1.32, 1.39, 0x1f1e1f]), ['E', 25.9, 25.97, 3, 4.75, 0, 1.3, 0x1f1e1f], ['E', 29.53, 29.6, 3, 4.75, 0, 1.3, 0x1f1e1f],
    ['E', 29.65, 29.88, -0.6, 2.9, 0, 0.12, 0xb3202c], ['E', 31.42, 31.66, -0.6, 2.9, 0, 0.12, 0xb3202c],
  ],
  cloths: [['E', 0.2, 7.8, 3.8, 2.4, 1.2, 0xcfc7ba], ['S', 2.4, 6.5, 2.6, 1.3, 0.6, 0xd9cfbc], ['S', 7.2, 10.9, 2.6, 1.3, 0.6, 0xd9cfbc]],
  street: [
    ['mulberry', 'E', 16, 4, 1.1], ['mulberry', 'E', 19.9, 4, 1.1], ['mulberry', 'E', 23.7, 4, 0.8], ['mulberry', 'S', 5.4, 1.3, 0.6], ['mulberry', 'S', -1.6, 1.3, 0.7],
    ...[1, 3.6, 6.2, 8.8, 11.4].map((u) => ['bollard', 'E', u, 4.6]),
  ],
  boards: [
    ['E', 0.8, 4.4, 0, 3, 0.05, 'inked'], ['E', 4.85, 7.8, 0, 3, 0.05, 'pale'], ['E', 8.4, 10.6, 0, 2.2, 0.05, 'pale'], ['E', 10, 12.6, 2.8, 4.05, 0.08, 'swirl', 0.4], ['E', 13.8, 15.7, 0, 2.7, 0.05, 'mesh'], ['E', 13.8, 15.7, 2.8, 3.95, 0.05, 'panels'], ['E', 18, 20.4, 2.9, 3.85, 0.1, 'omid', 0.5], ['E', 21, 25.2, 3.05, 3.8, 0.27, 'pink', 0.15], ['E', 26.2, 29.3, 0, 2.9, 0.05, 'ochre'], ['E', 29.7, 31.66, 2.95, 3.65, 0.06, 'barber', 0.4],
    ['S', 2.4, 6.5, 0, 2.55, 0.05, 'pale'], ['S', 7.3, 10.9, 0, 2.55, 0.05, 'pale'], ['S', 11.8, 15.1, 0, 2.55, 0.05, 'inked'],
    ...range(5).flatMap((k) => [['E', 4.5, 6.1], ['E', 21.2, 22.8], ['S', 7.4, 9.2]].map(([f, a, z], n) => [f, a, z, G1 + 0.95 + k * GF, G1 + 2.4 + k * GF, 0.05, (n + k) % 3 ? 'shut' : 'half'])),
  ],
  pictures: {
    pale: [170, 130, roller('#b9b3a8', '#99938a')], inked: [260, 200, roller('#aaa59b', '#8b867d', [0.08, 0.35, 0.8, 0.45, '#2b2a2c', 13], [0.3, 0.5, 0.5, 0.35, '#3a3940', 31])], ochre: [210, 190, roller('#4c4238', '#352e28', [0.05, 0.2, 0.9, 0.25, '#a8893a', 5], [0.05, 0.5, 0.9, 0.3, '#8f7a40', 9])],
    pink: [380, 68, (g, w, h) => { ground(g, w, h, '#5e1836'), scrawl(g, 24, 14, w * 0.55, h - 28, '#e0508c', 21, 6), box(g, '#c9447c', w * 0.68, h * 0.4, w * 0.24, 7); }], barber: plate(200, 71, '#ece8e0', [['ΚΟΜΜΩΤΗΡΙΟ', 0.52, 'slab', 32, '#b3202c']]),
    swirl: [220, 100, (g, w, h) => { ground(g, w, h, '#efece6'), box(g, '#c8322c', w * 0.8, 0, w * 0.2, h), oval(g, '#cf2f2c', w * 0.42, h * 0.36, 25), (g.strokeStyle = '#efece6'), (g.lineWidth = 6), g.beginPath(), g.arc(w * 0.42, h * 0.36, 12, 0.3, 4.6), g.stroke(), box(g, '#c8322c', w * 0.12, h * 0.74, w * 0.6, 8); }],
    mesh: [170, 170, roller('#5a5a58', '#454543')], panels: [150, 54, (g, w, h) => { ground(g, w, h, '#8b8f92'), box(g, '#6d7072', w / 3, 0, 3, h), box(g, '#6d7072', (2 * w) / 3, 0, 3, h); }],
    omid: [270, 86, (g, w, h) => { ground(g, w, h, '#eceae2'), box(g, '#2f8a4a', 0, 0, w * 0.2, h), box(g, '#2f8a4a', w * 0.8, 0, w * 0.2, h), says(g, 'OMID', w / 2, h * 0.36, w * 0.5, 'plain', 42, '#c4262e'), box(g, '#6b9a3f', w * 0.26, h * 0.72, w * 0.48, 8); }], shut: [80, 78, pane(1, '#7a4a3c')], half: [80, 78, pane(0.4, '#7a4a3c')],
  },
  glows: [['E', 19.2, 1.4, 2.6, 2.6, 2.3, 1.6], ['E', 23.2, 1.4, 3.4, 2.4, 1.6, 2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_18': { 6221: betting, 14814: pets, 22407: yellow, 22408: blue, 10740: officeN, 7365: officeE, 10734: ruin, 19551: corner } };
