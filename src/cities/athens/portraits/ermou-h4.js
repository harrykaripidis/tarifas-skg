// Ερμού with Αιόλου, the white corner house. Measured on Mapillary 2304691286623725 and 1424896512688451 (December 2025), 1646161016363271 (December 2025) for the pavement, 1666410547134167 (June 2023) for the outline.
// AT is -109 and not the -110 of facts.txt: the ring only meets the house of the map, and the distances of the cameras, with -109.
// BSB is not here: 2841218806269268 (January 2026) has it under the long balcony of the next house to the west.
import { ground, says, plate } from './draw.js';

const AT = [-643, -109];
const WHITE = 0xe8e5de, GREY = 0x9b9690, IRON = 0x24231f, GOLD = '#a47c44', RED = '#d3202c';

const shade = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };

/** One shop opening, 4.1 m by 5: a fan of gilt bars over a beam, and below it the window or the open door. */
const arch = (door) => (g, w, h) => {
  const m = w / 4.1, Y = (y) => h - y * (h / 5);
  ground(g, w, h, '#1b1c1e'); shade(g, 0, 0, w, Y(3.05), '#39414a', '#23262a');
  (g.strokeStyle = GOLD), (g.lineWidth = m * 0.05);
  const x = w / 2, y = Y(3.05);
  for (const r of [0.75, 1.5]) g.beginPath(), g.arc(x, y, r * m, Math.PI, 0), g.stroke();
  for (let k = 1; k < 8; k++) { const a = Math.PI + (Math.PI * k) / 8; g.beginPath(), g.moveTo(x, y), g.lineTo(x + Math.cos(a) * 2.6 * m, y + Math.sin(a) * 2.6 * m), g.stroke(); }
  shade(g, 0, Y(2.7), w, Y(0) - Y(2.7), '#6d6a68', '#241f1e');
  (g.fillStyle = '#f4efe2'); for (let k = 0; k < 14; k++) g.fillRect(w * (0.08 + 0.065 * k), Y(2.5 - 0.12 * (k % 3)), 8, 4);
  const goods = ['#9c3340', '#b58d97', '#56799a', '#b5ada0', '#8f7038'];
  for (let r = 0; r < 4; r++) for (let k = 0; k < 15; k++) (g.fillStyle = goods[(k * 3 + r * 2) % 5]), g.fillRect(w * (0.1 + 0.054 * k), Y(1.62 - 0.36 * r + 0.05 * ((k * 5 + r) % 4)), w * 0.042, m * (0.18 + 0.05 * ((k * 5 + r) % 4)));
  (g.fillStyle = GOLD);
  if (door) {
    for (const u of [2.25, 2.7, 3.15, 3.6]) g.fillRect(u * m, Y(2.7), m * 0.06, m * 2.7);
    for (const v of [0.15, 1.05, 1.95]) g.fillRect(2.25 * m, Y(v), m * 1.7, m * 0.05);
    g.fillRect(m * 0.3, Y(2.7), m * 0.07, m * 2.7);
  } else {
    (g.fillStyle = '#4d7391'), g.beginPath(), g.ellipse(w * 0.66, Y(1), m * 0.3, m * 0.4, 0, 0, 7), g.fill(), (g.fillStyle = GOLD);
    for (const v of [1.1, 1.9]) g.fillRect(0, Y(v), w, m * 0.05);
    for (const u of [0.55, 1.1]) g.fillRect(u * m, Y(2.7), m * 0.05, m * 2.7);
    g.fillRect(0, Y(0.22), w, m * 0.22);
  }
  g.fillRect(0, Y(3.05), w, m * 0.35), g.fillRect(0, 0, w, m * 0.14), g.fillRect(0, 0, m * 0.14, h), g.fillRect(w - m * 0.14, 0, m * 0.14, h);
};
function stone(g, w, h) {
  ground(g, w, h, '#e6e3dc');
  for (let k = 1; k < 13; k++) { const y = (h * k) / 13; (g.fillStyle = '#a9a59d'), g.fillRect(0, y - 3, w, 4), (g.fillStyle = '#f5f3ee'), g.fillRect(0, y + 1, w, 2); }
  const f = g.createLinearGradient(0, h * 0.85, 0, h); f.addColorStop(0, 'rgba(110,104,95,0)'), f.addColorStop(1, 'rgba(110,104,95,.35)'), (g.fillStyle = f), g.fillRect(0, h * 0.85, w, h * 0.15);
}
function entry(g, w, h) { // 1.5 m by 4: the white door of the flats, with a grille above
  ground(g, w, h, '#d9d6cf'); (g.fillStyle = '#26282a'), g.fillRect(w * 0.12, h * 0.04, w * 0.76, h * 0.2);
  (g.strokeStyle = '#8b8a86'), (g.lineWidth = 2), g.beginPath(); for (let k = 0; k < 9; k++) g.moveTo(w * (0.12 + 0.084 * k), h * 0.04), g.lineTo(w * (0.2 + 0.084 * k), h * 0.24), g.moveTo(w * (0.2 + 0.084 * k), h * 0.04), g.lineTo(w * (0.12 + 0.084 * k), h * 0.24); g.stroke();
  for (const x of [0.1, 0.515]) { (g.fillStyle = '#efede7'), g.fillRect(w * x, h * 0.28, w * 0.385, h * 0.72), (g.fillStyle = '#303335'), g.fillRect(w * (x + 0.1), h * 0.34, w * 0.18, h * 0.24), (g.strokeStyle = '#b3afa7'), g.strokeRect(w * (x + 0.07), h * 0.66, w * 0.24, h * 0.26); }
  (g.fillStyle = '#8f8b84'), g.fillRect(w * 0.495, h * 0.28, 3, h * 0.72);
}
function casement(g, w, h) {
  ground(g, w, h, '#33271f'); shade(g, w * 0.08, h * 0.03, w * 0.84, h * 0.95, '#5f6c78', '#23282d');
  (g.fillStyle = 'rgba(232,230,222,.5)'), g.fillRect(w * 0.1, h * 0.27, w * 0.2, h * 0.7), g.fillRect(w * 0.7, h * 0.27, w * 0.2, h * 0.7);
  (g.fillStyle = '#33271f'), g.fillRect(w * 0.45, h * 0.24, w * 0.1, h), g.fillRect(0, h * 0.23, w, h * 0.035), g.fillRect(0, h * 0.62, w, h * 0.02);
}
const smile = (g, x, y, r) => { (g.strokeStyle = '#fff'), (g.lineWidth = r * 0.3), g.beginPath(), g.arc(x, y, r, 0.1 * Math.PI, 0.9 * Math.PI), g.stroke(), (g.fillStyle = '#fff'); for (const s of [-1, 1]) g.beginPath(), g.arc(x + s * r * 0.55, y - r * 0.35, r * 0.2, 0, 7), g.fill(); };
const flag = (g, w, h) => { ground(g, w, h, RED), smile(g, w / 2, h * 0.36, w * 0.24), ((g.fillStyle = '#f6efe9'), g.fillRect(w * 0.04, h * 0.76, w * 0.92, h * 0.2)), says(g, 'MINISO', w / 2, h * 0.865, w * 0.8, 'plain', h * 0.16, RED); };
const bag = (g, w, h) => { ground(g, w, h, RED), says(g, 'MINI', w / 2, h * 0.34, w * 0.8, 'plain', h * 0.34, '#fff'), says(g, 'SO', w * 0.34, h * 0.7, w * 0.5, 'plain', h * 0.34, '#fff'), smile(g, w * 0.74, h * 0.68, w * 0.12); };
function icon(g, w, h) { // the small line below the name cannot be read
  ground(g, w, h, '#1f1e1c'), (g.strokeStyle = GOLD), (g.lineWidth = 6), g.strokeRect(3, 3, w - 6, h - 6), says(g, 'ATHENS ICON', w / 2, h * 0.5, w * 0.8, 'plain', h * 0.2, '#e8dcc3');
  (g.fillStyle = '#a99a7c'); for (let k = 0; k < 8; k++) g.fillRect(w * (0.27 + 0.06 * k), h * 0.7, w * 0.035, h * 0.06);
}

// Windows of the two upper storeys: [left edge, how many side by side]
const EAST = [[1.15, 1], [4.65, 2], [9.85, 2]], NORTH = [[1.75, 2], [6.75, 1], [9.95, 2]];
const W = 1.05, GAP = 0.35;
const rows = (F, list) => list.flatMap(([u, n]) => [[6.15, 9.35], [12.45, 14.9]].flatMap(([a, z]) => Array.from({ length: n }, (_, k) => [F, u + k * (W + GAP), u + k * (W + GAP) + W, a, z, 0.05, 'casement'])));
const trims = (F, list) => list.flatMap(([u, n]) => {
  const z = u + n * W + (n - 1) * GAP;
  return [[6.0, 9.35, 1], [12.3, 14.9, 0]].flatMap(([a, b, low]) => [
    ...Array.from({ length: n + 1 }, (_, k) => { const c = k === 0 ? u - 0.28 : k === n ? z : u + k * (W + GAP) - GAP; return [F, c, c + (k === 0 || k === n ? 0.28 : GAP), a, b, 0, 0.12, WHITE]; }),
    [F, u - 0.35, z + 0.35, b, b + 0.35, 0, 0.16, WHITE], [F, u - 0.45, z + 0.45, b + 0.35 + 0.45 * low, b + 0.52 + 0.45 * low, 0, 0.3, WHITE],
    ...(low ? [[F, u - 0.2, z + 0.2, b + 0.35, b + 0.8, 0, 0.1, WHITE]] : [[F, u - 0.4, z + 0.4, 12.1, 12.3, 0, 0.22, WHITE]]),
  ]);
});
const bands = (F, long, over) => [
  [F, 0, long + over * 0.25, 5.5, 5.85, 0, 0.25, WHITE], [F, 0, long + over * 0.18, 11.45, 11.75, 0, 0.18, WHITE],
  [F, 0, long + over * 0.2, 16.1, 16.9, 0, 0.2, WHITE], [F, 0, long + over * 0.6, 16.9, 17.25, 0, 0.6, WHITE], [F, 0, long + over * 0.95, 17.25, 17.62, 0, 0.95, 0xdedad2],
  ...Array.from({ length: 16 }, (_, k) => [F, 0.25 + k * 0.89, 0.5 + k * 0.89, 16.55, 16.88, 0.2, 0.52, WHITE]),
];
const pillars = (F, list) => list.map(([a, z]) => [F, a, z, 5.85, 16.1, 0, 0.13, WHITE]);
const balcony = (F, a, z, y) => [[F, a, z, y - 0.17, y + 0.03, 0, 0.8, WHITE], [F, a + 0.3, a + 0.55, y - 0.55, y - 0.17, 0, 0.5, WHITE], [F, z - 0.55, z - 0.3, y - 0.55, y - 0.17, 0, 0.5, WHITE]];

const miniso = {
  name: 'ermou-h4 miniso', at: AT, seed: 22742, levels: 3, gf: 5.8, fh: 5.9, back: 0, first: 1, style: 0, paint: GREY, slab: [0.2, WHITE],
  ring: [[-1.6, 13.7, 0], [-11.9, 10.4, 2], [-11, 7.2, 2], [-15.9, 6, 0], [-13.4, -2.8, 1], [0.7, -0.4, 1]],
  frames: {
    N: { wall: 4 }, E: { wall: 5 },
    cornerA: { wall: 5, from: [14.45, 0.22], to: [15.1, 0.87] }, cornerB: { wall: 5, from: [15.1, 0.87], to: [14.45, 0.22] },
    flagA: { wall: 4, from: [9.15, 0.2], to: [9.15, 1.15] }, flagB: { wall: 4, from: [9.15, 1.15], to: [9.15, 0.2] },
    iconA: { wall: 5, from: [3.3, 0.15], to: [3.3, 1.45] }, iconB: { wall: 5, from: [3.3, 1.45], to: [3.3, 0.15] },
  },
  storeys: { 4: [[14.32, 'blind']], 5: [[14.23, 'blind']] },
  plain: [['N', 0, null, -0.8, 5.8, 0, WHITE], ['E', 0, null, -0.8, 5.8, 0, WHITE]],
  boxes: [
    ...bands('E', 14.23, 1), ...bands('N', 14.32, 0),
    ...pillars('E', [[0, 0.7], [2.75, 3.75], [7.8, 9], [13.45, 14.23]]), ...pillars('N', [[0, 0.95], [4.85, 5.75], [8.75, 9.4], [13.2, 14.32]]),
    ...trims('E', EAST), ...trims('N', NORTH),
    ...balcony('E', 4.05, 7.7, 5.95), ...balcony('E', 9.25, 12.9, 5.95), ...balcony('N', 6.05, 8.55, 12.3),
    ['cornerA', 0, 0.92, 4.72, 4.77, -0.02, 0.02, 0xa47c44], ['iconA', -0.15, 1.3, 4.78, 4.83, -0.02, 0.02, 0xa47c44],
  ],
  rails: [['E', 4.1, 7.65, 5.98, 0.95, 0.76, 'ornate', IRON], ['E', 9.3, 12.85, 5.98, 0.95, 0.76, 'ornate', IRON], ['N', 6.1, 8.5, 12.33, 0.95, 0.76, 'ornate', IRON]],
  boards: [
    ...rows('E', EAST), ...rows('N', NORTH),
    ['E', 3.9, 8, 0, 5, 0.06, 'window', 0.25], ['E', 9.05, 13.15, 0, 5, 0.06, 'open', 0.3],
    ['N', 0.95, 5.05, 0, 5, 0.06, 'window', 0.25], ['N', 5.75, 8.9, 0, 5, 0.06, 'window', 0.25], ['N', 9.45, 13.3, 0, 5, 0.06, 'window', 0.25],
    ...[[0, 1.2], [2.8, 3.86], [8.04, 9.01], [13.19, 14.23]].map(([a, z]) => ['E', a, z, 0, 5.5, 0.05, 'stone']),
    ...[[0, 0.91], [5.09, 5.71], [8.94, 9.41], [13.34, 14.32]].map(([a, z]) => ['N', a, z, 0, 5.5, 0.05, 'stone']),
    ['E', 1.25, 2.75, 0, 4, 0.06, 'entry'], ['E', 10.65, 11.45, 3.05, 3.9, 0.16, 'bag', 0.6], ['E', 13.4, 14.05, 3.85, 4.2, 0.08, 'plate'],
    ['cornerA', 0, 0.92, 3.6, 4.72, 0.03, 'flag', 0.5], ['cornerB', 0, 0.92, 3.6, 4.72, 0.03, 'flag', 0.5],
    ['flagA', 0, 0.95, 3.6, 4.7, 0.03, 'flag', 0.5], ['flagB', 0, 0.95, 3.6, 4.7, 0.03, 'flag', 0.5],
    ['iconA', 0, 1.3, 4.02, 4.78, 0.03, 'icon', 0.2], ['iconB', 0, 1.3, 4.02, 4.78, 0.03, 'icon', 0.2],
  ],
  pictures: {
    window: [410, 500, arch(false)], open: [410, 500, arch(true)], stone: [110, 550, stone], entry: [150, 400, entry], casement: [90, 270, casement], bag: [100, 106, bag], flag: [110, 128, flag], icon: [150, 88, icon],
    plate: plate(90, 48, '#dcdad2', [['ΟΔΟΣ', 0.3, 'plain', 16, '#4b4a46'], ['ΑΙΟΛΟΥ', 0.7, 'plain', 16, '#4b4a46']]),
  },
  glows: [['E', 6, 1.3, 3, 2.8, 2, 1.2], ['E', 11.1, 1.3, 3, 2.8, 2, 1.2], ['N', 3, 1.3, 3, 2.8, 2, 1.2], ['N', 11.3, 1.3, 3, 2.8, 2, 1.2]],
  // No planters: that kind is a long box with a hedge, and here two single pots stand beside the door.
  street: [
    ...[2.7, 4.2, 5.8, 7.4, 9].map((u) => ['bollard', 'E', u, 1.7]),
    ['fan', 'E', 3.3, 0.6, 0.5], ['fan', 'E', 0.4, 0.6, 0.5],
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_26': { 22742: miniso } };
