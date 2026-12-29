// Εγνατία, south side from Αντιγονιδών to Συγγρού, measured on panoramas of 11 August 2026 (mapillary 2277104489705286, 1618227099730526, 1903149664404374, 27676780611994161, 1489507713213832, 1069266098954190), of 23 May 2026 (3168510420003257, 1310441181046465) and on photos of winter, when the trees are bare (1528463121162232, 3490511014414053, 956620668215144).
import { BAKERY, BIG, CLOTHES, OFFICE, SMALL, ground, plate, says } from './draw.js';

const AT = [-115, -642], up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();
/** The door of a house in few pieces: `entrance` of draw.js alone would take half of what a house may cost here. */
const gate = (f, a, z, h, wood, jamb, room = OFFICE) => ({
  boxes: [[f, a, a + 0.18, -0.4, h, 0, 0.28, jamb], [f, z - 0.18, z, -0.4, h, 0, 0.28, jamb], [f, a, z, h, h + 0.2, 0, 0.32, jamb], [f, a + 0.18, z - 0.18, -0.4, 0.5, 0.03, 0.12, wood], [f, (a + z) / 2 - 0.09, (a + z) / 2 + 0.09, 0.5, h, 0.03, 0.13, wood], [f, a + 0.18, z - 0.18, h * 0.76, h * 0.76 + 0.12, 0.03, 0.13, wood]],
  panes: [[f, a + 0.18, z - 0.18, 0.4, h, 0.04, BIG, room, 2]],
});
const glare = (back, stroke, w = 180) => [w, 46, (g, a, h) => { ground(g, a, h, back), (g.fillStyle = stroke); for (let k = 0; k < 5; k++) g.fillRect(a * 0.1 + k * a * 0.16, h * 0.32, a * (0.09 + 0.03 * (k % 2)), h * 0.36); }];

// ---- the tower of offices over the perfume shop
const PLASTER = 0xd9d3c6, G1 = 4.7, F1 = 3.1, Y = (k) => G1 + F1 * k, W1 = 10.54, lobby = gate('N', 5.7, 7.7, 2.6, 0x4a4037, 0xb5ab97);
const wycon = {
  name: 'egnatia-antigonidon-syngrou-s wycon', at: [-96, -625], seed: 18725, levels: 8, gf: G1, fh: F1, back: 0, first: 9, paint: PLASTER, worn: 0.25,
  ring: [[-4.3, 15.2, 2], [-13, 9.1, 0], [-4.3, -3.2, 1], [4.5, 2.6, 0]], frames: { N: { wall: 2 } }, storeys: { 1: [[15.07, 'blind', { tint: 0xd8d3c8 }]], 2: [[W1, 'blind', { tint: 0x8d7562 }]] },
  plain: [['N', 0, null, -0.8, G1, 0, 0x33302d]],
  panes: [...lobby.panes, ['N', 0.5, 4.9, 0.1, 2.5, 0.05, BIG, SMALL, 3], ['N', 8, 10.3, 0.2, 2.5, 0.05, BIG, SMALL, 2], ...up(7, (k) => [['N', 0.2, W1 - 0.2, Y(k) + 0.85, Y(k) + 2.6, 0.05, BIG, OFFICE, 8, k + 1]])],
  boxes: [
    ...lobby.boxes, ...[0, 2.56, 5.12, 7.68, 10.16].map((u) => ['N', u, u + 0.38, G1, Y(7) + 0.7, 0, 0.5, PLASTER]), ...up(6, (k) => [['N', 0.2, W1 - 0.2, Y(k + 1) - 0.2, Y(k + 1) - 0.02, 0, 0.32, 0x5f4d40]]),
    ['N', 0, W1, Y(7) - 0.1, Y(7) + 0.35, 0, 0.4, PLASTER], ['N', 0, W1, G1 - 0.3, G1, 0, 1.7, 0xb3ada0], ['N', 0.1, 5.2, 2.65, 3.6, 0, 0.45, 0x2e2d2c], ['N', 5.4, W1, 3.6, 3.95, 0, 1.2, 0xb8ae98], ['N', 5.4, W1, 2.85, 3.6, 0, 0.8, 0xa89e89],
  ],
  boards: [['N', 0.1, 5.2, 2.7, 3.55, 0.47, 'wycon', 0.4], ['N', 0.6, 2.45, 5.5, 7.1, 0.09, 'poster'], ['N', 2.95, 5.05, 7.8, 8.7, 0.33, 'lime', 0.1], ['N', 0.4, 2.5, 7.9, 9.7, 0.33, 'green', 0.1], ['N', 8, 10.2, 2.9, 3.5, 0.83, 'dark', 0.3]],
  pictures: {
    wycon: [400, 66, (g, w, h) => { ground(g, w, h, '#2e2d2c'), says(g, 'W Y C O N', w * 0.62, h * 0.48, w * 0.3, 'thin', 32, '#c9c5bd', 500); }],
    poster: [90, 78, (g, w, h) => { ground(g, w, h, '#9fb6bd'), (g.fillStyle = '#3d434a'), g.beginPath(), g.ellipse(52, 34, 22, 14, 0.8, 0, 7), g.fill(), g.fillRect(30, 44, 44, 34); }], lime: plate(110, 46, '#d9b51f', []), green: [60, 50, (g, w, h) => { ground(g, w, h, '#9fb02c'), (g.fillStyle = '#e8edf0'), g.beginPath(), g.arc(26, 24, 15, 0, 7), g.fill(); }], dark: glare('#3a2320', '#c9b39a'),
  },
  glows: [['N', 2.7, 1.5, 3.2, 2.5, 2.3, 2.1]],
};

// ---- the ornate house of 1920 over the clothes shop
const SAND = 0xc4b48f, LIME = 0xd6caa9, G2 = 5.4, F2 = 3.75, Z = (k) => G2 + F2 * k, W2 = 13.12, doors = [0.75, 3.35, 6, 8.65, 11.25];
const ornate = {
  name: 'egnatia-antigonidon-syngrou-s ornate', at: AT, seed: 18723, levels: 4, gf: G2, fh: F2, back: 0, first: 9, paint: SAND, worn: 0.45,
  ring: [[6, 26.1, 2], [-4.6, 18.7, 0], [3.8, 6.6, 1], [14.7, 13.8, 0]], frames: { N: { wall: 2 } }, storeys: { 1: [[14.72, 'blind']], 2: [[W2, 'blind']] },
  plain: [['N', 0, null, -0.8, 3.1, 0, 0xd9d7d0], ['N', 0, null, 3.1, G2, 0, 0x8b8474, 0.6]],
  panes: [['N', 0.6, 2.6, 0.2, 2.45, 0.05, BIG, CLOTHES, 1], ['N', 3.4, 5.1, 0, 2.45, 0.05, BIG, CLOTHES, 1], ['N', 5.9, 7.4, 0.2, 2.45, 0.05, BIG, CLOTHES, 1], ['N', 8.2, 9.9, 0, 2.45, 0.05, BIG, CLOTHES, 2], ['N', 10.6, 12.5, 0.2, 2.45, 0.05, BIG, SMALL, 1], ...up(3, (k) => doors.filter((_, n) => (n + k) % 3 === 1).map((u) => ['N', u, u + 1.15, Z(k) + 0.12, Z(k) + 2.8, 0.05, BIG, OFFICE, 1, k + 2]))],
  boxes: [
    ...[0, 2.7, 5.2, 7.5, 10, 12.6].map((u) => ['N', u + 0.03, u + 0.5, -0.4, 2.5, 0, 0.16, 0xe4e2dc]), ['N', 0, W2, 2.5, 3.05, 0, 0.18, 0xe1dfd8], ['N', 0, W2, 3.05, 3.25, 0, 0.9, 0xc9c5ba], ['N', 0, W2, G2 - 0.3, G2, 0, 0.35, LIME],
    ...[0, 5.05, 7.8, 12.6].map((u) => ['N', u, u + 0.5, G2, Z(3) - 0.3, 0, 0.25, LIME]), ...up(3, (k) => [[0.4, 12.75]].map(([a, z]) => ['N', a, z, Z(k) - 0.12, Z(k) + 0.08, 0, 0.95, LIME])),
    ['N', 0, W2, Z(3) - 0.3, Z(3) + 0.15, 0, 0.85, LIME], ['N', 0, W2, Z(3) + 0.15, Z(3) + 0.75, 0, 0.12, SAND], ...[0, 10.3, 12.5].map((u) => ['N', u, u + 0.6, Z(3) + 0.15, Z(3) + 1.15, 0, 0.3, LIME]),
  ],
  rounds: [['N', 6.6, 0, 1.5, Z(3) + 0.1, Z(3) + 0.8, LIME, -90, 90, undefined, 6]],
  rails: up(3, (k) => [['N', 0.45, 4.95, Z(k) + 0.08, 0.9, 0.9, 'ornate', 0x2f302e], ['N', 5.55, 7.65, Z(k) + 0.08, 0.9, 0.9, 'ornate', 0x2f302e], ['N', 8.35, 12.7, Z(k) + 0.08, 0.9, 0.9, 'ornate', 0x2f302e]]),
  boards: [
    ...up(3, (k) => doors.filter((_, n) => (n + k) % 3 !== 1).map((u) => ['N', u, u + 1.15, Z(k) + 0.12, Z(k) + 2.8, 0.04, 'shut'])), ...[0.7, 3.4, 5.95, 8.6, 11].map((u) => ['N', u, u + 1.6, 3.55, 4.9, 0.05, 'triple']),
    ['N', 0.8, 2.4, 2.6, 2.95, 0.2, 'women', 0.15], ['N', 6, 7.3, 2.6, 2.95, 0.2, 'men', 0.15], ['N', 10.75, 12.35, 2.6, 2.95, 0.2, 'shoes', 0.15],
  ],
  pictures: {
    shut: [44, 96, (g, w, h) => { ground(g, w, h, '#b8aa88'), (g.fillStyle = '#6d6455'), g.fillRect(4, 4, w - 8, h - 4), (g.fillStyle = '#35312b'), g.fillRect(16, 4, 12, h), (g.fillStyle = 'rgba(0,0,0,.25)'); for (let y = 8; y < h; y += 5) g.fillRect(5, y, 11, 2), g.fillRect(28, y, 11, 2); }],
    triple: [90, 72, (g, w, h) => { ground(g, w, h, '#7a7364'), (g.fillStyle = '#4a443b'); for (let k = 0; k < 3; k++) g.fillRect(5 + k * 29, 4, 23, h - 8); (g.fillStyle = '#6a6253'); for (let k = 0; k < 3; k++) for (let y = 8; y < h - 8; y += 6) g.fillRect(8 + k * 29, y, 17, 3); }],
    women: plate(150, 32, '#e1dfd8', [['W O M E N', 0.52, 'slab', 25, '#2a2928']]), men: plate(120, 32, '#e1dfd8', [['M E N', 0.52, 'slab', 25, '#2a2928']]), shoes: plate(150, 32, '#e1dfd8', [['S H O E S', 0.52, 'slab', 25, '#2a2928']]),
  },
  glows: [['N', 2, 1.5, 3, 2.5, 2.4, 2.2], ['N', 6.6, 1.5, 3, 2.5, 2.4, 2.2], ['N', 11.4, 1.5, 3, 2.5, 2.4, 2.2]],
};

// ---- the low house of the nut shop
const YOLK = 0xd9b03c, G3 = 3.6, F3 = 3.5, W3 = 11.94, PINE = 0x1f3a2a;
const nuts = {
  name: 'egnatia-antigonidon-syngrou-s nuts', at: AT, seed: 18726, levels: 3, gf: G3, fh: F3, back: 0, first: 9, paint: 0xc9bd9f, worn: 0.5,
  ring: [[-4.6, 18.7, 2], [-14.4, 12, 0], [-6.2, 0, 1], [3.8, 6.6, 0]], frames: { N: { wall: 2 } }, storeys: { 2: [[W3, 'blind']] },
  plain: [['N', 0, null, -0.8, G3, 0, 0x3a3733]],
  panes: [['N', 0.5, 3.3, 0, 2.5, 0.05, BIG, CLOTHES, 2], ['N', 7.75, 9.35, 0.55, 2.35, 0.05, BIG, BAKERY, 1], ['N', 9.95, 11.6, 0, 2.35, 0.05, BIG, BAKERY, 1], ...[0, 1].map((k) => ['N', 0.8, 11.2, G3 + F3 * k + 0.7, G3 + F3 * k + 2.6, 0.05, BIG, OFFICE, 5, k + 1])],
  boxes: [
    ['N', 0, W3, 3.05, 3.35, 0, 1.1, 0xcfcbc0], ['N', 7.3, W3, 2.4, 3.05, 0, 0.12, YOLK], ['N', 9.35, 9.45, 0, 2.4, 0, 0.14, YOLK], ...[7.3, 9.5, 11.6].map((u) => ['N', u, u + 0.4, -0.4, 2.35, 0, 0.2, PINE]), ['N', 3.35, 3.65, -0.4, 3, 0, 0.18, 0x8a8478], ['N', 6.85, 7.25, -0.4, 3, 0, 0.18, 0x24211f], ['N', 7.7, 9.35, -0.4, 0.55, 0, 0.35, 0x7a3324],
    ['N', 0.4, 11.6, G3 + F3 - 0.15, G3 + F3 + 0.05, 0, 1, 0xcabfa3], ['N', 1.1, 2, 3.4, 4.15, 0.1, 0.6, 0xd9d7cf], ['N', 5.2, 6.1, 3.4, 4.15, 0.1, 0.6, 0xd9d7cf], ['N', 0, W3, G3 + F3 * 2 - 0.1, G3 + F3 * 2 + 0.6, 0, 0.3, 0xcabfa3], ['N', 5.6, 6, G3, G3 + F3 * 2, 0, 0.1, 0xb3a78a],
  ],
  rails: [['N', 0.4, 11.6, G3 + F3 + 0.05, 0.9, 0.95, 'bars', 0x2f302e]],
  boards: [['N', 3.7, 6.8, 0, 3, 0.07, 'hatch'], ['N', 4, 5.3, 0.6, 2.4, 0.5, 'neon', 1], ['N', 1.6, 2.7, 2.55, 2.95, 0.4, 'blue', 1], ['N', 8.6, 11, 2.2, 3.35, 0.45, 'karpo', 0.8], ['N', 7.4, 8.4, 2.5, 3, 0.16, 'leafs', 0.6]],
  pictures: {
    hatch: [150, 145, (g, w, h) => { ground(g, w, h, '#3b3a3a'), (g.fillStyle = '#2c2b2b'); for (let y = 0; y < h; y += 8) g.fillRect(0, y, w, 2); (g.strokeStyle = '#8f8a70'), (g.lineWidth = 4), g.beginPath(), g.moveTo(16, 92); for (let k = 1; k < 9; k++) g.lineTo(16 + k * 14, k % 2 ? 60 : 90); g.stroke(), g.beginPath(), g.moveTo(20, 132); for (let k = 1; k < 8; k++) g.lineTo(20 + k * 15, k % 2 ? 104 : 130); g.stroke(); }],
    neon: [80, 110, (g, w, h) => { ground(g, w, h, '#f0d9cc'), (g.strokeStyle = '#e0653a'), (g.lineWidth = 7), g.beginPath(), g.arc(w / 2, 42, 22, 0, 7), g.stroke(), (g.fillStyle = '#7a2f6a'), g.fillRect(w / 2 - 5, 30, 10, 48), g.fillRect(20, 88, 40, 6); }], blue: glare('#1f2a78', '#dfe4f6', 120),
    karpo: [290, 138, (g, w, h) => { ground(g, w, h, '#d9b03c'), (g.fillStyle = '#7f8f2e'), g.beginPath(), g.moveTo(4, 96), g.lineTo(44, 84), g.lineTo(44, 126), g.lineTo(6, 128), g.lineTo(18, 112), g.fill(), g.beginPath(), g.moveTo(w - 4, 96), g.lineTo(w - 44, 84), g.lineTo(w - 44, 126), g.lineTo(w - 6, 128), g.lineTo(w - 18, 112), g.fill(), (g.fillStyle = '#b8a23a'), g.beginPath(), g.moveTo(30, 122), g.lineTo(30, 56), g.quadraticCurveTo(w / 2, -34, w - 30, 56), g.lineTo(w - 30, 122), g.fill(), (g.fillStyle = '#23422f'), g.beginPath(), g.moveTo(37, 116), g.lineTo(37, 60), g.quadraticCurveTo(w / 2, -24, w - 37, 60), g.lineTo(w - 37, 116), g.fill(), (g.fillStyle = '#dfe6d2'); for (const x of [-26, -8, 10, 28]) g.beginPath(), g.ellipse(w / 2 + x, 42 - Math.abs(x) * 0.15, 14, 6, x * 0.02, 0, 7), g.fill(); says(g, 'Εν καρπώ', w / 2, 86, 190, 'lady', 42, '#e2b53c'); }],
    leafs: [80, 40, (g, w, h) => { ground(g, w, h, '#d9b03c'), (g.fillStyle = '#4d6a2c'), g.beginPath(), g.ellipse(w / 2, h / 2, 34, 15, -0.1, 0, 7), g.fill(), (g.fillStyle = '#e8d27a'), g.fillRect(18, 17, 44, 7); }],
  },
  glows: [['N', 2, 1.4, 2.4, 2.3, 2, 1.7], ['N', 9.6, 1.6, 4, 2.9, 2.2, 1], ['N', 4.6, 1.4, 2, 2, 1.2, 1]],
};

// ---- a white box without windows over two shops
const WHITE = 0xd6d6d2, G4 = 3.7, W4 = 15.81;
const nova = {
  name: 'egnatia-antigonidon-syngrou-s nova', at: AT, seed: 18727, levels: 3, gf: G4, fh: 3.6, back: 0, first: 9, paint: WHITE, worn: 0.4,
  ring: [[-14.4, 12, 2], [-27.6, 3.1, 0], [-19.3, -8.7, 1], [-6.2, 0, 0]], frames: { N: { wall: 2 } }, storeys: { 2: [[W4, 'blind']] },
  plain: [['N', 0, null, -0.8, G4, 0, 0xc2bba9]],
  panes: [['N', 0.6, 3.5, 0, 2.45, 0.05, BIG, CLOTHES, 2], ['N', 4.2, 7.1, 0, 2.45, 0.05, BIG, CLOTHES, 2], ['N', 10.6, 15.2, 0, 2.45, 0.05, BIG, SMALL, 3]],
  boxes: [['N', 0, 7.9, 3.05, 3.4, 0, 1.1, 0xcfcbc0], ['N', 0, 7.9, 2.5, 3.05, 0, 0.15, 0xd8d3c6], ...[0.1, 3.55, 7.15].map((u) => ['N', u, u + 0.55, -0.4, 2.55, 0, 0.3, 0x8e2a22]), ['N', 8.1, W4, 2.5, 3.65, 0, 0.35, 0x1c1c1f], ...[7.9, 10, 15.25].map((u) => ['N', u, u + 0.5, -0.4, 2.5, 0, 0.28, 0xd2c8ae]), ['N', 0, W4, G4, 10.9, 0, 0.9, WHITE], ['N', 0, W4, 7.4, 7.5, 0.9, 0.93, 0xb5b5b0]],
  boards: [['N', 10, 13.6, 2.65, 3.5, 0.37, 'nova', 1], ['N', 8.45, 9.95, 0, 2.45, 0.08, 'hatch'], ['N', 1.3, 2.9, 2.6, 2.95, 0.17, 'red', 0.4], ['N', 11, 12.3, 0.7, 1.7, 0.08, 'offer', 0.4]],
  pictures: {
    nova: plate(330, 78, '#1c1c1f', [['NOVA', 0.54, 'fat', 66, '#f4f4f2']]), hatch: [80, 120, (g, w, h) => { ground(g, w, h, '#4d5052'), (g.fillStyle = '#3c3f41'); for (let y = 0; y < h; y += 7) g.fillRect(0, y, w, 2); }], red: glare('#a3302a', '#e9ddd2', 150), offer: [90, 70, (g, w, h) => { ground(g, w, h, '#a9c9d8'), (g.fillStyle = '#e9f0f2'), g.fillRect(10, 10, 70, 12), g.fillRect(10, 30, 50, 8), g.fillRect(10, 46, 60, 8); }],
  },
  glows: [['N', 2, 1.4, 2.8, 2.4, 2.2, 1.9], ['N', 5.7, 1.4, 2.8, 2.4, 2.2, 1.9], ['N', 12.6, 1.4, 3, 2, 2.1, 2.3]],
};

// ---- the tower of blue glass
const GRID = 0x7d837f, G5 = 6.2, F5 = 3, D = (k) => G5 + F5 * k, W5 = 14.74;
const glass = {
  name: 'egnatia-antigonidon-syngrou-s glass', at: [-140, -655], seed: 18776, levels: 8, gf: G5, fh: F5, back: 0, first: 9, paint: 0xc9bca6, worn: 0.2,
  ring: [[-4.5, 18.6, 2], [-17.1, 9.8, 0], [-6.6, -3.8, 1], [5.7, 4.3, 0]], frames: { N: { wall: 2 } }, storeys: { 3: [[17.52, 'blind']], 2: [[W5, 'blind', { tint: GRID }]] },
  plain: [['N', 0, null, -0.8, G5, 0, 0x2f2d2b]],
  panes: [['N', 4.1, 8.3, 0, 2.6, 0.05, BIG, SMALL, 2], ['N', 9, 13.6, 0, 2.5, 0.05, BIG, CLOTHES, 3], ...up(7, (k) => [['N', 0.1, W5 - 0.1, D(k) + 0.75, D(k + 1) - 0.12, 0.05, BIG, OFFICE, 9, k + 2]])],
  boxes: [
    ...up(8, (k) => [['N', 0, W5, D(k) - 0.12, D(k) + 0.08, 0, 0.16, GRID]]), ...[0, 3.65, 7.3, 10.95, 14.6].map((u) => ['N', u, u + 0.14, G5, D(7) + 0.4, 0, 0.2, GRID]),
    ['N', 0, W5, 5.6, 6.1, 0, 1.6, 0xa9a69d], ['N', 0.2, 3.9, 3, 3.75, 0, 1.3, 0x9a5a28], ['N', 0, 0.35, -0.4, 5.6, 0, 0.3, 0xc2b69c], ['N', 3.7, 4.1, -0.4, 3, 0, 0.3, 0xd6cdb6], ['N', 8.35, 8.95, -0.4, 3, 0, 0.3, 0xd6cdb6], ['N', 13.7, 14.05, -0.4, 3, 0, 0.3, 0xd6cdb6], ['N', 4.1, 8.4, 2.7, 3.1, 0, 0.3, 0xcfc8b8], ['N', 8.9, 14.1, 2.65, 3.7, 0, 0.35, 0x1d1b1b],
  ],
  boards: [...up(7, (k) => [['N', 0.1, W5 - 0.1, D(k) + 0.08, D(k) + 0.75, 0.06, 'spandrel']]), ['N', 0.3, W5 - 0.3, 3.8, 5.5, 0.12, 'slats'], ['N', 0.35, 3.7, 0, 3, 0.06, 'hall', 0.2], ['N', 0.25, 3.85, 3.05, 3.7, 1.32, 'gold', 0.2], ['N', 1.3, 3.4, 2.2, 2.95, 1.25, 'buys', 0.8], ['N', 9.6, 13.2, 2.75, 3.6, 0.37, 'dress', 0.5]],
  pictures: {
    spandrel: [220, 12, (g, w, h) => { ground(g, w, h, '#5e7880'), (g.fillStyle = '#7d837f'); for (let k = 0; k <= 9; k++) g.fillRect((k * w) / 9 - 1, 0, 2, h); }],
    slats: [240, 40, (g, w, h) => { ground(g, w, h, '#3a3936'), (g.fillStyle = '#77736a'); for (let x = 0; x < w; x += 6) g.fillRect(x, 0, 2.5, h); }],
    hall: [120, 110, (g, w, h) => { ground(g, w, h, '#1c1917'), (g.fillStyle = '#5a4a38'), g.fillRect(6, 30, 18, 78), g.fillRect(w - 26, 24, 20, 84), (g.fillStyle = '#c9c2b2'), g.fillRect(9, 40, 12, 12), g.fillRect(9, 58, 12, 10), g.fillRect(w - 22, 40, 12, 14), (g.fillStyle = '#3b352c'), g.fillRect(44, 34, 34, 74); }],
    gold: [330, 60, (g, w, h) => { ground(g, w, h, '#a8652e'), (g.fillStyle = '#7f481d'), g.fillRect(0, 18, w, 2), g.fillRect(0, 40, w, 2), says(g, 'ΑΓΟΡΑ ΧΡΥΣΟΥ', w / 2, 31, w * 0.6, 'plain', 25, '#5e1f16'); }],
    buys: [170, 62, (g, w, h) => { ground(g, w, h, '#6a4fa0'), (g.fillStyle = '#e8b92a'), g.fillRect(4, 16, w - 8, 32), says(g, 'ΑΓΟΡΕΣ', 42, 33, 68, 'plain', 19, '#5a2fa0'), (g.fillStyle = '#7a4a2a'), g.fillRect(90, 22, 66, 4), g.fillRect(90, 31, 58, 4), g.fillRect(90, 40, 64, 4), (g.fillStyle = '#e9e4f2'), g.fillRect(16, 5, 136, 6); }],
    dress: plate(300, 72, '#1d1b1b', [['Dress Code', 0.5, 'brush', 40, '#e6e1d8']]),
  },
  glows: [['N', 6.2, 1.5, 3.2, 2.7, 2.6, 2.4], ['N', 11.4, 1.5, 3.2, 2.5, 2.3, 2]],
};
export const PORTRAITS = { '20_24': { 18725: wycon, 18723: ornate, 18726: nuts, 18727: nova, 18776: glass } };
