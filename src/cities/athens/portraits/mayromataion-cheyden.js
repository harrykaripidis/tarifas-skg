// Μαυροματαίων with Χέυδεν at the Πεδίον του Άρεως. Measured on Mapillary 133882312456105, 586416159639679, 389756313288333, 139485161824562, 459074506083462, 595635035571422, 5448564905187443 (July 2022)
// and 527690885389645, 574083250409285, 134980409101546 (April 2022).
// The map draws the blocks of flats out to their garden fences; in the photos they stand some 4.6 m behind them, so the rings are cut back and the gardens lie before the fronts.
import { BIG, CAFE, ground, says } from './draw.js';

const AT = [-187, -1908];

/** Roller shutter in a pale frame; open: how much of the glass below shows. */
const shutter = (col, dark, open = 0) => (g, w, h) => {
  ground(g, w, h, '#d6cfc2'), (g.fillStyle = '#23272a'), g.fillRect(5, 5, w - 10, h - 10);
  const low = 5 + (h - 10) * (1 - open); (g.fillStyle = col), g.fillRect(5, 5, w - 10, low - 5), (g.fillStyle = dark);
  for (let y = 8; y < low; y += 5) g.fillRect(5, y, w - 10, 1.6);
  if (open) (g.fillStyle = '#d6cfc2'), g.fillRect(w / 2 - 2, low, 4, h - low);
};
const barred = (n) => (g, w, h) => {
  ground(g, w, h, '#d9d4c8'), (g.fillStyle = '#6a4a40'), g.fillRect(4, 4, w - 8, h - 10), (g.fillStyle = '#4b332c'); for (let y = 6; y < h - 8; y += 5) g.fillRect(4, y, w - 8, 1.6);
  (g.fillStyle = '#efece6'); for (let k = 0; k <= n; k++) g.fillRect(3 + ((w - 9) * k) / n, 2, 3, h - 8); for (const y of [0.1, 0.5, 0.88]) g.fillRect(2, h * y, w - 4, 3);
};
const scrawled = (g, w, h) => {
  shutter('#8d6f5e', '#6f5548')(g, w, h), (g.strokeStyle = '#e8e4dc'), (g.lineWidth = 2.5), g.beginPath();
  for (let k = 0; k < 9; k++) { const x = w * (0.12 + 0.085 * k); g.moveTo(x, h * (0.45 + 0.1 * (k % 2))), g.lineTo(x + w * 0.05, h * (0.75 - 0.12 * (k % 3))), g.lineTo(x + w * 0.02, h * 0.62); } g.stroke();
};
const ironDoor = (g, w, h) => {
  ground(g, w, h, '#1b2021'), (g.fillStyle = '#39474a'); for (const x of [0.07, 0.54]) for (const [y, a] of [[0.05, 0.27], [0.36, 0.27], [0.67, 0.27]]) g.fillRect(w * x, h * y, w * 0.39, h * a);
  (g.strokeStyle = '#101314'), (g.lineWidth = 3), g.beginPath(); for (const x of [0.265, 0.735]) for (const y of [0.18, 0.8]) for (const r of [0.06, 0.12]) g.moveTo(w * (x + r), h * y), g.ellipse(w * x, h * y, w * r, h * 0.05, 0, 0, 7); g.stroke();
  (g.fillStyle = '#0c0e0f'), g.fillRect(w / 2 - 2, 0, 4, h);
};
/** The tall panes of the café: dark, curtains drawn behind them. */
const curtain = (door) => (g, w, h) => {
  ground(g, w, h, '#ece6da'); const a = w * 0.055, b = door ? h : h - a; (g.fillStyle = '#29211f'), g.fillRect(a, a, w - 2 * a, b - a);
  for (let x = a + 4; x < w - a - 4; x += 9) (g.fillStyle = 'rgba(150,135,125,.2)'), g.fillRect(x, a + 5, 4, b - a - 8);
  (g.fillStyle = 'rgba(190,205,210,.2)'), g.fillRect(a, h * 0.72, w - 2 * a, h * 0.07);
  if (door) (g.fillStyle = '#3d211b'), g.fillRect(a, a, 6, h), g.fillRect(w - a - 6, a, 6, h), g.fillRect(w / 2 - 5, a, 10, h), g.fillRect(a, h * 0.8, w - 2 * a, h * 0.2);
};
function green(g, w, h) {
  ground(g, w, h, '#dfb871'); says(g, 'Green Park', w * 0.5 + 4, h * 0.5 + 4, w * 0.94, 'brush', h * 0.86, '#7b5f3c'), says(g, 'Green Park', w * 0.5, h * 0.5, w * 0.94, 'brush', h * 0.86, '#6b665f'), says(g, 'Green Park', w * 0.5 - 2, h * 0.5 - 2, w * 0.94, 'brush', h * 0.86, '#efebe3');
}
function banner(g, w, h) {
  ground(g, w, h, '#5d4334'); for (const [x, y, a, b, c] of [[0, 0.5, 0.7, 0.5, '#6e2f28'], [0.05, 0.1, 0.3, 0.5, '#9a7b58'], [0.38, 0.2, 0.28, 0.4, '#7f8a72'], [0.2, 0.55, 0.3, 0.3, '#b08a5e']]) (g.fillStyle = c), g.fillRect(w * x, h * y, w * a, h * b);
  (g.fillStyle = '#cfc9bd'), g.fillRect(w * 0.72, 0, w * 0.28, h), (g.fillStyle = '#6d675f'); for (let k = 0; k < 7; k++) g.fillRect(w * 0.75, h * (0.12 + 0.11 * k), w * (0.13 + 0.08 * (k % 3) / 2), 3);
}
const blue = (g, w, h) => { ground(g, w, h, '#1d4b8f'), says(g, 'ΧΕΥΔΕΝ', w / 2, h * 0.5, w * 0.86, 'plain', h * 0.42, '#eef2f6'); };

// The same few shutters hang on all the houses, so they are drawn once.
const SHARED = { shut: [110, 90, shutter('#7c4a3d', '#5e352c')], half: [110, 90, shutter('#7c4a3d', '#5e352c', 0.45)], dark: [90, 110, shutter('#4a3a34', '#332825', 0.2)], tallway: [110, 130, shutter('#6b5247', '#4c3a33', 0.55)], iron: [140, 200, ironDoor] };
const shared = (...names) => Object.fromEntries(names.map((k) => [k, SHARED[k]]));

/** Slab with a parapet of short pillars, as the old houses here have before their middle rooms. */
const balusters = (f, a, z, y, deep, col) => [[f, a, z, y - 0.18, y + 0.14, 0, deep, col], [f, a, z, y + 0.86, y + 1, deep - 0.2, deep, col], [f, a, a + 0.18, y + 0.14, y + 0.86, deep - 0.2, deep, col], [f, z - 0.18, z, y + 0.14, y + 0.86, deep - 0.2, deep, col],
  ...[1, 2, 3, 4].map((k) => [f, a + ((z - a) * k) / 5 - 0.1, a + ((z - a) * k) / 5 + 0.1, y + 0.14, y + 0.86, deep - 0.18, deep - 0.03, col]), [f, a, a + 0.12, y + 0.14, y + 1, 0, deep - 0.21, col], [f, z - 0.12, z, y + 0.14, y + 1, 0, deep - 0.21, col]];
const slab = (f, a, z, y, deep, col) => [f, a, z, y - 0.18, y + 0.1, 0, deep, col];
const EARTH = 0x57523a, KERB = 0xbdb6a8, IRON = 0x25282a;

/** What keeps cars off the pavement in Χέυδεν: balls, and among them tall posts. There is no ball to draw with, so five drums make one. up: how much higher the pavement lies than the foot of the house. */
const balls = (f, o, us, up = 0) => us.flatMap((u) => [[0.13, 0], [0.21, 0.08], [0.24, 0.16], [0.21, 0.3], [0.13, 0.38]].map(([r, y], k, all) => [f, u, o, r, up + y, up + (all[k + 1]?.[1] ?? 0.45), 0x8a5428]));
const posts = (f, o, us, up = 0) => us.map((u) => [f, u, o, 0.08, -0.1, up + 1.25, 0x5e1c1f]);

const OCHRE = 0xc47a28, TAUPE = 0xa8957b, TRIM = 0xb9a88e;
const up = [0, 1, 2, 3].map((k) => 3.5 + 3.2 * k);
const clay = {
  panes: [], cloths: [], glows: [],
  name: 'mayromataion-cheyden ochre', at: AT, seed: 2182, levels: 5, gf: 3.5, fh: 3.2, back: 0, first: 1, paint: TAUPE, slab: [0.2, TRIM], worn: 0.3,
  ring: [[-34.1, -25.5, 2], [-27, -24.3, 2], [-27.5, -22.1, 2], [-19.5, -20.6, 2], [-19.1, -22.8, 0], [-15.2, -22.1, 1], [-17.8, -7.97, 1], [-36.7, -11.4, 0]],
  frames: { E: { wall: 5 }, H: { wall: 6 } },
  storeys: { 5: [[14.37, 'blind']], 6: [[19.21, 'blind']] },
  plain: [['H', 0, null, -0.8, 0.85, 0, 0xd8d2c6], ['H', 0, null, 0.85, 3.5, 0, OCHRE], ['E', 0, null, -0.8, 0.85, 0, 0xcbc4b6], ['E', 0, null, 0.85, 3.5, 0, OCHRE]],
  boxes: [
    ['H', 5.95, 6.4, -0.8, 3, 0, 0.18, 0xd9d2c3], ['H', 7.65, 8.05, -0.8, 3, 0, 0.18, 0xd9d2c3], ['H', 6.4, 7.65, 2.55, 3, 0, 0.18, 0xd9d2c3],
    ['H', 0, 19.2, 3.36, 3.5, 0, 0.06, 0x9c6a33], ['H', 13.5, 14.4, 2.75, 3.3, 0, 0.4, 0xd5d3cc],
    // the right part hangs over the pavement on two storeys and carries deep balconies above
    ['H', 11.8, 19.2, 3.55, 9.75, 0, 0.55, TAUPE], ...up.slice(2).flatMap((y) => [slab('H', 11.8, 19.9, y, 1.3, TRIM), slab('E', -1.3, 3.4, y - 0.01, 1.25, TRIM)]), slab('H', 11.6, 19.9, 16.4, 1.3, TRIM),
    ...up.slice(0, 2).flatMap((y) => balusters('H', 4.9, 9.6, y + 0.1, 1.05, 0xb7a68c)), ...up.map((y) => slab('H', 0.8, 2.9, y, 0.9, TRIM)),
    ...up.slice(2).map((y) => ['H', 4.1, 10.7, y + 0.78, y + 0.92, 0, 0.12, TRIM]), slab('E', 7.6, 10.9, up[3], 0.9, TRIM), slab('E', 7.6, 10.9, up[1], 0.9, TRIM), ['H', 0, 19.2, 16.25, 16.45, 0, 0.3, TRIM], ['E', 0, 14.36, 16.24, 16.44, 0, 0.3, TRIM],
    ['E', 0, 14.36, -0.4, 0.5, 4.55, 4.85, KERB], ['H', 19.2, 24, -0.4, 0.5, -0.3, 0, KERB], ['E', 3.3, 5.8, -0.2, 0.75, 6, 6.9, 0xaaa79e], ['E', 3.4, 5.7, 0.75, 0.77, 6.1, 6.8, 0x4c4636],
  ],
  floors: [['E', [[0, 0], [14.36, 0], [14.36, 4.6], [0, 4.6]], 0.08, true, EARTH]],
  rails: [['E', 0, 14.36, 0.5, 1.6, 4.7, 'bars', IRON], ['H', 19.2, 23.9, 0.5, 1.6, -0.15, 'bars', IRON],
    ...up.map((y) => ['H', 0.85, 2.85, y + 0.1, 0.9, 0.85, 'ornate', IRON]), ...up.slice(2).flatMap((y) => [['H', 11.85, 19.85, y + 0.1, 0.9, 1.25, 'bars', IRON], ['E', -1.25, 3.35, y + 0.1, 0.9, 1.2, 'bars', IRON]]),
    ['E', 7.65, 10.85, up[3] + 0.1, 0.9, 0.85, 'bars', IRON], ['E', 7.65, 10.85, up[1] + 0.1, 0.9, 0.85, 'bars', IRON], ['H', 0.1, 19.1, 16.45, 0.8, 0.1, 'bars', IRON]],
  rounds: [...balls('H', 2.9, [3.2, 9.4, 12, 16.4, 18.6]), ...posts('H', 2.9, [6, 13.4])],
  hedges: [['E', 0.3, 14.2, 4.1, 1.7]],
  boards: [
    ['H', 1.2, 2.35, 1.4, 2.5, 0.05, 'scrawled'], ['H', 3.3, 4.5, 1.4, 2.5, 0.05, 'scrawled'], ['H', 6.4, 7.65, 0, 2.55, 0.05, 'iron'], ['H', 8.12, 8.75, 0, 1.95, 0.05, 'iron'], ['H', 9.6, 10.9, 1.2, 2.45, 0.06, 'wide'],
    ['H', 12.45, 13, 1.15, 2.45, 0.06, 'slim'], ['H', 13.35, 14.15, 1.15, 2.45, 0.06, 'wide'], ['H', 14.45, 15, 1.15, 2.45, 0.06, 'slim'], ['H', 16.1, 17.7, 1.2, 2.45, 0.06, 'wide'], ['H', 18.5, 19.05, 2.75, 3.1, 0.05, 'blue'],
    ...up.slice(0, 2).flatMap((y, k) => [['H', 12.9, 15.4, y + 0.95, y + 2.3, 0.6, k ? 'half' : 'shut'], ['H', 16.3, 18.6, y + 0.95, y + 2.3, 0.6, k ? 'half' : 'shut'], ['H', 5.5, 8.9, y + 0.15, y + 2.4, 0.05, 'tallway'], ['H', 3.6, 4.2, y + 0.9, y + 2.3, 0.05, 'dark'], ['H', 10.3, 11, y + 0.9, y + 2.3, 0.05, 'shut']]),
    ...up.slice(2).flatMap((y, k) => [['H', 4.2, 5.4, y + 0.95, y + 2.3, 0.05, 'half'], ['H', 6.4, 8.2, y + 0.95, y + 2.3, 0.05, 'half'], ['H', 9.4, 10.6, y + 0.95, y + 2.3, 0.05, k ? 'dark' : 'shut'], ['H', 12.9, 15, y + 0.12, y + 2.35, 0.05, 'tallway'], ['H', 16.3, 18.4, y + 0.12, y + 2.35, 0.05, 'dark'], ['E', 0.8, 2.8, y + 0.12, y + 2.35, 0.05, 'dark']]),
    ...up.flatMap((y, k) => [['H', 1.2, 2.5, y + 0.12, y + 2.35, 0.05, 'tallway'], ['E', 8, 10.5, y + 0.12, y + 2.35, 0.05, k % 2 ? 'dark' : 'tallway'], ['E', 11.8, 13.6, y + 0.9, y + 2.35, 0.05, k % 2 ? 'half' : 'shut'], ['E', 4.4, 6, y + 0.9, y + 2.35, 0.05, 'shut']]),
    ['E', 5.6, 9.2, 0.65, 1.95, 4.78, 'banner'],
  ],
  pictures: { ...shared('shut', 'half', 'dark', 'tallway', 'iron'), scrawled: [120, 110, scrawled], wide: [130, 110, barred(9)], slim: [60, 120, barred(4)], banner: [300, 108, banner], blue: [66, 42, blue] },
  street: [
    ['clear', 'H', 12, 5, 18, 'tree'], ['clear', 'E', 7, 8, 9, 'tree'],
    ...[1.7, 7.5, 14.2, 20.4].map((u) => ['mulberry', 'H', u, 2.2, 0.75]),
    ['palm', 'E', 2, 3, 0.9], ['orange', 'E', 5, 2.4, 2.1], ['orange', 'E', 7.6, 3, 1.6], ['orange', 'E', 10.2, 2.8, 1.7], ['orange', 'E', 12.8, 3, 1.6],
    ['bollard', 'E', -1.4, 10.1], ['bollard', 'E', 1.2, 10.1],
  ],
};

const STONE = 0xcdbfa6, PALE = 0xd9cdb7;
const top = [0, 1, 2, 3, 4].map((k) => 3.7 + 3.35 * k);
/** Garden before a front: low wall, fence and hedge with a gate in it. */
const garden = (f, long, gate) => ({
  boxes: [[f, 0, gate[0], -0.4, 0.45, 4.35, 4.65, KERB], [f, gate[1], long, -0.4, 0.45, 4.35, 4.65, KERB]],
  rails: [[f, 0, gate[0], 0.45, 1.85, 4.5, 'bars', IRON], [f, gate[1], long, 0.45, 1.85, 4.5, 'bars', IRON], [f, gate[0], gate[1], 0, 2, 4.5, 'ornate', IRON]],
  hedges: [[f, 0.2, gate[0] - 0.1, 3.9, 1.95], [f, gate[1] + 0.1, long - 0.2, 3.9, 1.95]],
  floors: [[f, [[0, 0], [long, 0], [long, 4.6], [0, 4.6]], 0.08, true, EARTH]],
});

const g1 = garden('E', 20.6, [8.8, 11.6]);
const stone = {
  panes: [], cloths: [], glows: [],
  name: 'mayromataion-cheyden stone', at: AT, seed: 2176, levels: 6, gf: 3.7, fh: 3.35, back: 1, first: 1, paint: STONE, slab: [0.2, PALE],
  ring: [[-28.5, -24.5, 0], [-24.8, -44.8, 1], [-11.6, -42.4, 1], [-15.2, -22.1, 2]],
  frames: { K: { wall: 1 }, E: { wall: 2 } },
  storeys: { 2: [[20.62, 'blind']] },
  plain: [['E', 0, null, -0.8, 3.7, 0, 0xc2b49b], ['K', 0, null, -0.8, 3.7, 0, 0xc2b49b]],
  boxes: [...g1.boxes, ...top.slice(0, 4).flatMap((y) => [...balusters('E', 5.6, 10.4, y, 1.1, PALE), slab('E', 14.3, 20.3, y, 1.2, PALE)]), ['E', 0, 20.6, 16.95, 17.2, 0, 0.6, PALE]],
  rails: [...g1.rails, ...top.slice(0, 4).map((y) => ['E', 14.35, 20.25, y + 0.1, 0.9, 1.15, 'ornate', IRON])],
  hedges: g1.hedges, floors: g1.floors,
  boards: [
    ...top.slice(0, 4).flatMap((y, k) => [['E', 6.4, 9.6, y + 0.15, y + 2.45, 0.05, k % 2 ? 'dark' : 'tallway'], ['E', 11.5, 13.5, y + 0.9, y + 2.4, 0.05, k === 1 ? 'half' : 'shut'], ['E', 15.8, 18.2, y + 0.12, y + 2.4, 0.05, k % 2 ? 'tallway' : 'dark'], ['E', 3.2, 4.8, y + 0.9, y + 2.4, 0.05, 'half']]),
    ['E', 9, 11.2, 0, 2.6, 0.05, 'iron'], ['E', 12.8, 14.6, 1, 2.6, 0.05, 'grille'], ['E', 16.4, 18.2, 1, 2.6, 0.05, 'grille'], ['E', 4.5, 6.3, 1, 2.6, 0.05, 'grille'], ['K', 2, 3.8, 1, 2.6, 0.05, 'grille'], ['K', 8, 9.8, 1, 2.6, 0.05, 'grille'],
  ],
  pictures: { ...shared('shut', 'half', 'dark', 'tallway', 'iron'), grille: [130, 110, barred(9)] },
  street: [['clear', 'E', 10, 8, 12, 'tree'], ['mulberry', 'E', 7.4, 9.8, 1.2], ['mulberry', 'E', 20, 9.6, 0.9], ['bush', 'E', 3, 2.4, 1.3], ['orange', 'E', 13.6, 2.8, 1.3], ['orange', 'E', 17, 2.6, 1.2]],
};

const g2 = garden('E', 19.6, [5.2, 7.6]);
const cream = {
  panes: [], cloths: [], glows: [],
  name: 'mayromataion-cheyden cream', at: AT, seed: 2161, levels: 6, gf: 3.7, fh: 3.35, back: 1, first: 1, paint: PALE, slab: [0.2, 0xe2d9c8],
  ring: [[-30.9, -1.1, 1], [-19.5, 0.9, 1], [-22.9, 20.2, 0], [-28, 19.3, 2], [-27.7, 17.3, 2], [-33.9, 16.2, 0], [-32.9, 10.6, 2], [-30.2, 11.1, 2], [-29.8, 8.8, 2], [-32.5, 8.3, 0]],
  frames: { H: { wall: 0 }, E: { wall: 1 } },
  storeys: { 0: [[11.58, 'blind']], 1: [[19.6, 'blind']] },
  plain: [['E', 0, null, -0.8, 3.7, 0, 0xcfc3ad], ['H', 0, null, -0.8, 3.7, 0, 0xc8bba4]],
  boxes: [
    ...g2.boxes, ...top.slice(0, 4).flatMap((y) => [...balusters('E', 4.7, 8.7, y, 1.1, 0xe2d9c8), slab('E', 13, 19.6, y, 1.1, 0xe2d9c8), slab('H', -1.1, 4.4, y - 0.01, 1.05, 0xe2d9c8)]),
    ['E', 5.1, 5.7, -0.4, 3.1, 0, 0.25, 0xe2d9c8], ['E', 7.9, 8.5, -0.4, 3.1, 0, 0.25, 0xe2d9c8], ['E', 5.7, 7.9, 2.6, 3.1, 0, 0.25, 0xe2d9c8], ['E', 0, 19.6, 16.9, 17.2, 0, 1, 0xe2d9c8], ['H', -1, 11.5, 16.91, 17.19, 0, 0.95, 0xe2d9c8],
    ['H', -4.6, 0, -0.4, 0.45, -0.3, 0, KERB], ['E', 1.3, 2.2, 2.5, 3.1, 0, 0.35, 0xd5d3cc],
  ],
  rails: [...g2.rails, ['H', -4.6, 0, 0.45, 1.85, -0.15, 'bars', IRON], ...top.slice(0, 4).flatMap((y) => [['E', 13.05, 19.55, y + 0.1, 0.9, 1.05, 'bars', IRON], ['H', -1.05, 4.35, y + 0.1, 0.9, 1, 'bars', IRON]]), ['E', 0.2, 19.4, 17.2, 0.9, 0.6, 'bars', IRON]],
  rounds: [...balls('H', 1.5, [-1, 1.4, 5.8, 8], 0.2), ...posts('H', 1.5, [-4, 3, 11], 0.2)],
  hedges: [...g2.hedges, ['H', -4.2, -0.3, -0.7, 1.95]], floors: g2.floors,
  boards: [
    ['E', 5.7, 7.9, 0, 2.6, 0.05, 'iron'], ['E', 2.5, 4.1, 0.9, 2.6, 0.05, 'dark'], ['E', 9.5, 10.8, 0.9, 2.6, 0.05, 'dark'], ['E', 14.2, 15.5, 0.9, 2.6, 0.05, 'dark'], ['H', 1.2, 2.6, 1, 2.5, 0.05, 'shut'], ['H', 5.4, 6.8, 1, 2.5, 0.05, 'shut'], ['H', 8.8, 10.2, 1, 2.5, 0.05, 'shut'],
    ...top.slice(0, 4).flatMap((y, k) => [['E', 2.4, 4.1, y + 0.9, y + 2.4, 0.05, 'dark'], ['E', 5.3, 8.1, y + 0.15, y + 2.45, 0.05, k % 2 ? 'dark' : 'tallway'], ['E', 9.6, 11.3, y + 0.9, y + 2.4, 0.05, 'dark'], ['E', 14.1, 15.6, y + 0.12, y + 2.4, 0.05, 'dark'], ['E', 16.8, 18.4, y + 0.12, y + 2.4, 0.05, 'tallway'],
      ['H', 1.2, 2.8, y + 0.12, y + 2.4, 0.05, 'shut'], ['H', 5.6, 7, y + 0.9, y + 2.4, 0.05, 'shut'], ['H', 8.8, 10.2, y + 0.9, y + 2.4, 0.05, 'half']]),
  ],
  pictures: shared('shut', 'half', 'dark', 'tallway', 'iron'),
  street: [['clear', 'E', 10, 9, 13, 'tree'], ['mulberry', 'E', 1.6, 10.2, 1.1], ['mulberry', 'E', 8.4, 10.3, 1], ['mulberry', 'E', 14.1, 10.3, 1.15], ['mulberry', 'E', 17.8, 10.2, 0.85], ['orange', 'E', 11.6, 2.2, 0.9], ...[-2.6, 4.4, 9.6].map((u) => ['mulberry', 'H', u, 1.2, 0.7])],
};

const g3 = garden('E', 18.7, [8.2, 10.4]);
// Of this one the photos show only its northern balconies and that it keeps the line of its neighbour; without it a blank side wall would stand out by the depth of the garden.
const next = {
  panes: [], cloths: [], glows: [],
  name: 'mayromataion-cheyden next', at: AT, seed: 2163, levels: 6, gf: 3.7, fh: 3.35, back: 1, first: 1, paint: 0xd3c7b1, slab: [0.2, 0xe2d9c8],
  ring: [[-22.9, 20.2, 1], [-26.1, 38.7, 0], [-40.9, 36.1, 0], [-39.8, 29.8, 2], [-33.6, 30.9, 2], [-32.8, 26.2, 2], [-41.3, 24.7, 2], [-40.9, 22.6, 2], [-45, 21.9, 2], [-44, 16.5, 2]],
  frames: { E: { wall: 0 } }, storeys: { 0: [[18.77, 'flats']] }, flats: { rail: 'bars', iron: IRON, cloth: false },
  plain: [['E', 0, null, -0.8, 3.7, 0, 0xc8bca6]], boxes: g3.boxes, rails: g3.rails, hedges: g3.hedges, floors: g3.floors,
  boards: [['E', 8.4, 10.2, 0, 2.6, 0.05, 'iron'], ...[2, 5, 12.4, 15.6].map((u) => ['E', u, u + 1.4, 0.9, 2.6, 0.05, 'dark'])],
  pictures: shared('dark', 'iron'),
};

const YELLOW = 0xdfb871, PINK = 0xb58a70, WHITE = 0xe4ded2, LEDGE = 0xb9b7b8;
const lantern = (f, u) => [[f, u - 0.11, u + 0.11, 2.45, 2.85, 0.12, 0.34, 0x1d1c1b], [f, u - 0.04, u + 0.04, 2.25, 2.6, 0, 0.16, 0x1d1c1b]];
const cafe = {
  floors: [], cloths: [],
  name: 'mayromataion-cheyden cafe', at: AT, seed: 15394, levels: 1, gf: 6.3, fh: 3, back: 0, first: 1, paint: YELLOW, slab: [0.2, LEDGE],
  ring: [[11.02, 7.17, 1], [12.2, 7.4, 1], [13.82, -0.85, 1], [12.64, -1.08, 1], [14.03, -8.18, 1], [27.6, -5.5, 2], [30.9, -3.7, 2], [32.5, -2, 2], [33.7, 0, 2], [34.5, 2.3, 2], [34.7, 4.9, 2], [34.1, 7.7, 2], [33, 10, 2], [31.6, 11.7, 2], [29.7, 13.2, 2], [28.2, 13.9, 2], [26.3, 14.5, 2], [24.5, 14.7, 2], [9.82, 13.36, 1]],
  frames: { b: { wall: 0 }, P: { wall: 1 }, a: { wall: 2 }, L: { wall: 3 }, T: { wall: 4 }, R: { wall: 18 } }, storeys: {},
  plain: [['P', 0, null, -0.8, 4.4, 0, PINK], ['P', 0, null, 4.4, 6.3, 0, YELLOW], ...['a', 'b', 'L', 'T', 'R'].map((f) => [f, 0, null, -0.8, 6.3, 0, YELLOW])],
  panes: [['T', 1.2, 6.2, 0.1, 3.1, 0.05, BIG, CAFE, 2], ['T', 7.4, 12.4, 0.1, 3.1, 0.05, BIG, CAFE, 2]],
  boxes: [
    ['P', 0, 8.4, 4.4, 4.9, 0, 1.75, LEDGE], ['P', 0, 8.4, 4.24, 4.39, 0, 1.55, WHITE], ['P', 0.1, 8.3, 4.9, 6.25, 1.2, 1.5, YELLOW], ['L', 0, 7.22, 4.4, 4.9, 0, 0.55, LEDGE], ['R', 0, 6.3, 4.4, 4.9, 0, 0.55, LEDGE], ['T', -0.5, 13.8, 4.41, 4.89, 0, 0.55, LEDGE],
    ['P', 3.6, 6, -0.4, 0.14, 0, 0.8, 0xd4cec2], ...lantern('P', 3.5), ...lantern('P', 6.1), ...lantern('L', 2.3), ...lantern('L', 5.6), ...lantern('R', 2.1), ...lantern('R', 5.4),
    // the pergola on the roof
    ...[1, 3, 5, 7].flatMap((u) => [['L', u, u + 0.22, 6.3, 8.5, -1.2, -0.98, WHITE], ['L', u, u + 0.22, 6.3, 8.5, -3.6, -3.38, WHITE], ['L', u + 0.04, u + 0.18, 8.68, 8.82, -4, -0.6, 0xb9764a]]), ['L', 0.6, 7.2, 8.5, 8.68, -1.2, -0.98, 0xb9764a], ['L', 0.6, 7.2, 8.5, 8.68, -3.6, -3.38, 0xb9764a],
    // the black parasols of the tables to the north
    ...[5.4, 9.6].flatMap((u) => [['T', u, u + 3.8, 2.75, 2.95, 1.2, 5, 0x2a2a2c], ['T', u + 0.7, u + 3.1, 2.95, 3.2, 1.9, 4.3, 0x2a2a2c], ['T', u + 1.86, u + 1.94, -0.4, 2.75, 3.06, 3.14, 0x3a3a3a]]),
    ['P', -5, 3.4, -0.3, 0.32, 3, 4, 0xc3bcae], ['P', 6.4, 10.6, -0.3, 0.32, 3, 4, 0xc3bcae], ['P', 13.4, 14.6, -0.3, 0.32, 3, 4, 0xc3bcae],
  ],
  rails: [['P', 0, 8.4, 6.3, 0.6, 0, 'bars', 0x9fb3bd], ['L', 0.1, 7.1, 6.3, 0.6, -0.1, 'bars', 0x9fb3bd]],
  hedges: [['P', -4.9, 3.3, 3.5, 0.7], ['P', 6.5, 10.5, 3.5, 0.65], ['P', 13.5, 14.5, 3.5, 0.6]],
  boards: [
    ['P', 0.25, 3.05, 0.75, 3.15, 0.06, 'pane', 0.12], ['P', 3.8, 5.8, 0.15, 3.2, 0.06, 'leaves', 0.12], ['P', 6.45, 8.35, 0.75, 3.15, 0.06, 'pane', 0.12], ['L', 2.8, 4.95, 0.05, 3.2, 0.06, 'leaves', 0.12], ['R', 2.7, 4.8, 0.05, 3.2, 0.06, 'leaves', 0.12],
    ['P', 0.9, 7.6, 4.95, 6.2, 1.53, 'green', 0.25],
  ],
  pictures: { pane: [220, 190, curtain(false)], leaves: [190, 290, curtain(true)], green: [670, 125, green] },
  glows: [['P', 4.8, 1.2, 3, 3, 2.4, 1]],
  street: [['clear', 'P', 4, 6, 28, 'fence'], ['clear', 'P', -18, 5, 20, 'fence'], ['clear', 'P', 4, 6, 15, 'tree'], ['pine', 'P', -7.7, 7.2, 1.1], ['pine', 'P', 6.6, 7.4, 1.1], ['pine', 'P', 14.3, 7, 1]],
};

export const PORTRAITS = { '17_19': { 2182: clay, 2176: stone, 2161: cream, 2163: next, 15394: cafe } };
