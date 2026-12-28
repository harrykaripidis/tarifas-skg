// Πανεπιστημίου with Αμερικής, measured on panoramas of 2022 (Mapillary 434396188791359, 8192554680758370, 603012444837139, 2016370398571753, 787344892541393, 163399646184553, 390554096382080,
// 361268342727939, 1141348266656736). See src/world/portrait.js for what the numbers are. The fourth corner, the block of the Army Share Fund with attica in it, is a model of its own.
import { BIG, CLOTHES, DOOR, OFFICE, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [7, -288], DEEP = 18, STRIP = 6, SHUTTER = 14, DOORS = 3;
const row = (n, f) => Array.from({ length: n }, (_, k) => f(k));

// --- west: a white office block on pillars, with the shoes of nak
const MARBLE = 0xe6dfd3, INK = 0x1c1b1b, IRON = 0x34383a;
const nakLetters = (g, x, y, size, col) => { says(g, 'nak', x, y, size * 3, 'fat', size, col); };
function nakPanel(g, w, h) {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#8fb0a3'), f.addColorStop(0.5, '#7fa194'), f.addColorStop(1, '#8aac9f'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  g.strokeStyle = '#2b3633', g.lineWidth = 5, g.strokeRect(1, 1, w - 2, h - 2);
  nakLetters(g, w / 2 + 2, h / 2 + 3, h * 0.36, '#4c625a'), nakLetters(g, w / 2, h / 2, h * 0.36, '#d9d6cc');
}
function shoes(g, w, h) {
  let s = 23; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#5b4a37'), f.addColorStop(0.4, '#a08a6a'), f.addColorStop(1, '#54402c'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  for (const y of [0.5, 0.68, 0.88]) {
    (g.fillStyle = '#e9dfcb'), g.fillRect(0, h * y, w, 4);
    for (let x = 8; x < w - 16; x += 20 + 9 * r()) (g.fillStyle = ['#2a1d16', '#7a3b22', '#b98a55', '#a3232a', '#e5ddd0', '#30353f'][Math.floor(6 * r())]), g.beginPath(), g.moveTo(x, h * y), g.lineTo(x + 2, h * y - 11), g.quadraticCurveTo(x + 8, h * y - 5, x + 16, h * y - 3), g.lineTo(x + 16, h * y), g.fill();
  }
  // the band of the summer sales
  (g.fillStyle = '#c3202c'), g.fillRect(0, h * 0.24, w, h * 0.13);
  for (let x = w / 8; x < w; x += w / 4) (g.fillStyle = '#f2c52b'), g.beginPath(), g.arc(x, h * 0.305, h * 0.1, 0, 7), g.fill(), says(g, '%', x, h * 0.31, h * 0.2, 'plain', h * 0.12, '#c3202c');
  (g.fillStyle = '#171616'); for (let k = 0; k <= 4; k++) g.fillRect((w * k) / 4 - 3, 0, 6, h);
}
const NG = 7.8, NF = 2.85, floorN = (k) => NG + NF * k;
const single = [1.4, 5.25, 9.1, 12.95, 16.8, 20.65], pair = [3.05, 9, 14.95];
const nak = {
  name: 'panepistimiou-amerikis nak', at: AT, seed: 28259, levels: 8, gf: NG, fh: NF, back: 0, first: 9, paint: MARBLE,
  ring: [[-45.8, -0.8, 2], [-48.6, -5, 0], [-31, -16.3, 1], [-21.2, -1.3, 1], [-25.1, 1.2, 1], [-22.8, 4.7, 1], [-42.2, 17.3, 0], [-51.6, 3, 2]],
  frames: { P: { wall: 2 }, R: { wall: 3 }, Q: { wall: 4 }, A: { wall: 5 }, shopP: { wall: 2, from: [-1.2, -5.2], to: [17.92, -5.2] }, shopA: { wall: 5, from: [0, -3], to: [22.5, -3] } },
  storeys: { 2: [[17.92, 'blind']], 3: [[4.63, 'blind']], 4: [[4.19, 'blind']], 5: [[23.13, 'blind']] },
  plain: [...['P', 'R', 'Q', 'A'].map((f) => [f, 0, null, 4.4, NG, 0, MARBLE]), ['shopP', 0, null, -0.8, 4.5, 0, INK], ['shopA', 0, null, -0.8, 4.5, 0, 0xb9b1a4]],
  panes: [
    ...row(7, (k) => single.map((c) => ['A', c - 1.12, c + 1.12, floorN(k), floorN(k + 1), 0.03, DEEP, 0, 1, k + 1])).flat(), ...row(7, (k) => ['Q', 0.98, 3.22, floorN(k), floorN(k + 1), 0.03, DEEP, 0, 1, k + 1]),
    ...row(7, (k) => pair.map((c) => ['P', c - 2.2, c + 2.2, floorN(k), floorN(k + 1), 0.03, DEEP, 0, 2, k + 1])).flat(),
    ['shopP', 1, 18.6, 2.95, 4.35, 0.04, BIG, CLOTHES, 9], ['shopP', 1, 18.6, 0.12, 2.6, 0.04, BIG, CLOTHES, 5], ['shopA', 14.8, 22.3, 0.12, 2.6, 0.04, BIG, CLOTHES, 2], ['shopA', 14.8, 22.3, 2.95, 4.35, 0.04, BIG, CLOTHES, 4], ['shopA', 7.6, 13.6, 0.1, 3.2, 0.04, BIG, OFFICE, 2], ['shopA', 1.2, 6.2, -0.1, 3.4, 0.04, SHUTTER, 0, 1],
  ],
  boxes: [
    // the pillars
    ...[[0, 0.95], [6.45, 7.5], [14.3, 15.3], [22, 23.12]].map(([a, z]) => ['A', a, z, -0.8, 4.42, -1.05, 0.01, MARBLE]), ...[[0, 0.95], [5.65, 6.4], [11.55, 12.3], [17, 17.9]].map(([a, z]) => ['P', a, z, -0.8, 4.42, -0.95, 0.01, MARBLE]),
    // two grooves at every storey, which make its long shadows
    ...row(8, (k) => ['P', 'Q', 'A'].map((f) => [f, 0, { P: 17.92, Q: 4.19, A: 23.13 }[f], floorN(k) - 0.12, floorN(k) - 0.02, 0, 0.07, 0xd9d1c3])).flat(),
    // the long balcony of the fifth floor
    ['P', 0.2, 17.7, floorN(4) - 0.3, floorN(4) + 0.02, 0, 1.6, 0xd2c5b4],
    ['shopP', 0, 19.1, 2.6, 2.95, 0, 0.16, INK], ['shopA', 14.4, 22.4, 2.6, 2.95, 0, 0.16, INK],
  ],
  floors: [['P', [[0, 0], [17.92, 0], [17.92, -5.3], [0, -5.3]], 4.41, false, 0xc9bda9], ['A', [[0, 0], [23.1, 0], [23.1, -5.3], [0, -3.1]], 4.42, false, 0xc9bda9]],
  rails: [
    ...row(7, (k) => single.map((c) => ['A', c - 0.98, c + 0.98, floorN(k) + 0.25, 0.85, 0.1, 'ornate', IRON])).flat(), ...row(7, (k) => ['Q', 1.12, 3.08, floorN(k) + 0.25, 0.85, 0.1, 'ornate', IRON]),
    ...[0, 1, 2, 3, 5, 6].flatMap((k) => pair.map((c) => ['P', c - 2.05, c + 2.05, floorN(k) + 0.25, 0.85, 0.1, 'ornate', IRON])),
    ['P', 0.25, 17.65, floorN(4), 1, 1.55, 'ornate', IRON], ['P', 0, null, floorN(7) + 0.55, 0.7, -0.1, 'ornate', 0xcfc6b8], ['A', 0, null, floorN(7) + 0.55, 0.7, -0.1, 'ornate', 0xcfc6b8],
  ],
  boards: [
    ...[[0.35, 6.35], [7.6, 14.2], [15.4, 21.9]].map(([a, z]) => ['A', a, z, 5.35, 7.15, 0.03, 'panel', 0.12]), ...[[0.6, 5.7], [6.4, 11.5], [12.2, 17.3]].map(([a, z]) => ['P', a, z, 5.35, 7.15, 0.03, 'mid', 0.12]), ['Q', 0.35, 3.85, 5.35, 7.15, 0.03, 'short', 0.12], ['R', 0.4, 4.2, 5.35, 7.15, 0.03, 'short', 0.12],
    ...[1.1, 5.6, 10.1, 14.6].map((u) => ['shopP', u, u + 4.4, 0.2, 2.58, 0.07, 'shoes', 0.5]), ['shopA', 15, 19.4, 0.2, 2.58, 0.07, 'shoes', 0.5], ['shopP', 6, 7.2, 2.62, 2.93, 0.18, 'small', 0.9], ['shopP', 14, 15.2, 2.62, 2.93, 0.18, 'small', 0.9], ['shopA', 17.8, 19, 2.62, 2.93, 0.18, 'small', 0.9],
  ],
  pictures: { panel: [396, 112, nakPanel], mid: [320, 112, nakPanel], short: [220, 112, nakPanel], shoes: [308, 166, shoes], small: [120, 31, (g, w, h) => (ground(g, w, h, '#1c1b1b'), nakLetters(g, w / 2, h / 2, 26, '#f4f3ef'))] },
  glows: [['shopP', 4, 1.6, 3.8, 3, 2.4, 1.5], ['shopP', 10, 1.6, 3.8, 3, 2.4, 1.5], ['shopP', 16, 1.6, 3.8, 3, 2.4, 1.5], ['shopA', 18.5, 1.6, 3.4, 3, 2.4, 1.5]],
};

// --- north: grey, with deep loggias over the canopy of the bank
const STONE = 0xc2beb6, PALE = 0xcbc7bf, YELLOW = 0xf0a81c, TIN = 0xb4b8bb;
const PG = 8.2, PF = 3.1, floorP = (k) => PG + PF * k;
function lattice(n) {
  return (g, w, h) => {
    ground(g, w, h, '#6b6964'), (g.strokeStyle = '#d3cfc6'), (g.lineWidth = h * 0.17);
    const s = w / n; for (let k = 0; k < n; k++) g.beginPath(), g.moveTo(k * s, 0), g.lineTo((k + 1) * s, h), g.moveTo((k + 1) * s, 0), g.lineTo(k * s, h), g.stroke();
    (g.fillStyle = '#d3cfc6'), g.fillRect(0, 0, w, h * 0.14), g.fillRect(0, h * 0.86, w, h * 0.14);
  };
}
function louvres(g, w, h) {
  ground(g, w, h, '#83878a'); for (let y = 2; y < h; y += 6) (g.fillStyle = '#c9cccd'), g.fillRect(0, y, w, 3.4);
  (g.fillStyle = '#d5d7d7'), g.fillRect(0, 0, 5, h), g.fillRect(w - 5, 0, 5, h);
}
const winged = (name, size) => (g, w, h) => {
  ground(g, w, h, '#f0a81c'), says(g, name, w / 2, h * 0.24, w * 0.86, 'plain', size, '#23306e');
  const q = h * 0.36, x = w / 2 - q / 2, y = h * 0.48; (g.fillStyle = '#23306e'), g.fillRect(x, y, q, q), (g.strokeStyle = '#f0a81c'), (g.lineWidth = 2.4);
  for (const k of [0.3, 0.48, 0.66]) g.beginPath(), g.moveTo(x + q * 0.1, y + q * (k + 0.12)), g.quadraticCurveTo(x + q * 0.34, y + q * (k - 0.14), x + q * 0.52, y + q * k), g.quadraticCurveTo(x + q * 0.72, y + q * (k + 0.16), x + q * 0.92, y + q * (k - 0.06)), g.stroke();
};
function tree(g, w, h) {
  ground(g, w, h, '#b4b8bb'), (g.fillStyle = '#f3f3ef'), g.beginPath(), g.arc(w / 2, h / 2, w * 0.48, 0, 7), g.fill(), (g.fillStyle = '#5d7268'), g.fillRect(w * 0.47, h * 0.42, w * 0.06, h * 0.3);
  for (const [x, y] of [[0.4, 0.36], [0.5, 0.28], [0.6, 0.36], [0.5, 0.4]]) g.beginPath(), g.arc(w * x, h * y, w * 0.11, 0, 7), g.fill();
}
function roses(g, w, h) {
  ground(g, w, h, '#171313'), (g.fillStyle = '#7fc9b4'), g.beginPath(), g.roundRect(w * 0.08, h * 0.12, w * 0.84, h * 0.8, 10), g.fill();
  says(g, 'MEAT', w / 2, h * 0.36, w * 0.62, 'slab', h * 0.3, '#33211c'), says(g, 'ROSES', w / 2, h * 0.68, w * 0.7, 'slab', h * 0.3, '#b3222d');
}
/** The same on both streets, one the other way round. a: where the loggias begin. */
const side = (f, deep, a, doors, low, high) => ({
  plain: [[f, 0, null, -0.8, PG, 0, STONE], [f, a, a + 16 + doors, PG, floorP(1), 0, STONE]],
  panes: [
    [f, a, a + 16 + doors, PG, floorP(1), 0.03, WINDOW, 0, 4, 1], ...row(6, (k) => [[f, low - 1.75, low + 1.65, floorP(k), floorP(k + 1), 0.03, WINDOW, 0, 1, k + 1], [f, high - 1.65, high + 1.65, floorP(k), floorP(k + 1), 0.03, WINDOW, 0, 1, k + 1]]).flat(),
    ...row(5, (k) => [deep, 0, null, floorP(k + 1), floorP(k + 2), 0.03, DOORS, 0, 4, k + 2]),
  ],
  boxes: [
    [f, 0, a + 16 + doors + a, floorP(1) - 0.14, floorP(1) + 0.12, 0, 0.36, PALE], ...row(4, (k) => [f, a, a + 16 + doors, floorP(k + 2) - 0.2, floorP(k + 2) + 0.06, -1.29, 0.02, PALE]),
    ...row(5, (k) => { const u = a + ((16 + doors) / 4) * k; return [f, u - 0.17, u + 0.17, floorP(1) + 0.12, floorP(6), -1.29, 0.16, PALE]; }), [f, a, a + 16 + doors, floorP(6) - 0.25, floorP(6) + 0.55, -1.29, 0.18, PALE],
    [f, 1.5, a + 16 + doors, floorP(7) - 0.05, floorP(7) + 0.17, -4, -0.6, PALE],
  ],
  floors: [[f, [[a, 0], [a + 16 + doors, 0], [a + 16 + doors, -1.3], [a, -1.3]], floorP(1) + 0.01, true, 0x9d9a94]],
  boards: [...row(5, (k) => [f, a + 0.1, a + 15.9 + doors, floorP(k + 1) + 0.12, floorP(k + 1) + 0.92, 0.06, 'lattice']), ...[low, high, ...row(4, (k) => a + ((16 + doors) / 4) * (k + 0.5))].map((c) => [f, c - 1.1, c + 1.1, PG - 0.28, PG + 0.22, 0.05, 'panel'])],
});
const pan = side('P', 'inP', 3.3, 1.8, 1.75, 22.95), ame = side('A', 'inA', 3.6, 0, 1.8, 21.7);
const piraeus = {
  name: 'panepistimiou-amerikis piraeus', at: AT, seed: 30388, levels: 8, gf: PG, fh: PF, back: 1, first: 9, paint: STONE, slab: [0.2, PALE],
  ring: [[9.3, -41.1, 2], [13.2, -35.3, 2], [20.4, -40.2, 0], [30.4, -25.3, 1], [26.83, -22.93, 2], [26.11, -24.02, 1], [12.78, -15.17, 2], [13.5, -14.09, 1], [10.5, -12.1, 1], [8.44, -15.17, 2], [9.52, -15.89, 1], [-0.38, -30.68, 2], [-1.46, -29.96, 1], [-3.3, -32.7, 0]],
  frames: { A: { wall: 7, from: [0, 0], to: [23.88, 0] }, inA: { wall: 5 }, P: { wall: 12, from: [0, 0], to: [24.8, 0] }, inP: { wall: 10 } },
  storeys: { 3: [[4.28, 'blind']], 5: [[16, 'blind']], 7: [[3.6, 'blind']], 8: [[3.7, 'blind']], 10: [[17.8, 'blind']], 12: [[3.3, 'blind']] },
  plain: [...pan.plain, ...ame.plain],
  panes: [
    ...pan.panes, ...ame.panes, ['P', 0, 2.9, 5.7, 7.7, 0.05, STRIP, 0, 1, 1], ['P', 3.2, 6.9, 5.7, 7.7, 0.05, STRIP, 0, 1, 1], ['P', 0.2, 2.8, 0, 3.4, 0.04, BIG, SMALL], ['P', 3.6, 6.9, 0, 3.4, 0.04, BIG, 1], ['P', 7.5, 23.9, 7.05, 7.85, 0.04, BIG, OFFICE, 7],
    ['P', 7.6, 10.8, -0.1, 4.2, 0.04, SHUTTER], ['P', 11.4, 14.6, -0.1, 4.2, 0.04, SHUTTER], ['P', 15.2, 18.6, -0.1, 4.2, 0.04, SHUTTER], ['P', 19.4, 23.6, 0, 4.1, 0.04, BIG, OFFICE, 2],
    ['A', 0.9, 3.3, -0.1, 4.2, 0.04, SHUTTER], ['A', 3.9, 6.8, -0.1, 4.2, 0.04, SHUTTER], ['A', 7.5, 10.2, -0.1, 4.2, 0.04, SHUTTER], ['A', 10.8, 13.3, -0.1, 4.2, 0.04, SHUTTER], ['A', 0.6, 13.3, 7.05, 7.85, 0.04, BIG, OFFICE, 5],
    ['A', 14.4, 17.4, 0, 3, 0.05, DOOR], ['A', 18.2, 21.6, 0.1, 2.6, 0.05, BIG, 5],
  ],
  boxes: [
    ...pan.boxes, ...ame.boxes, ['A', -0.75, 0.55, -0.8, 4.6, -0.4, 0.75, 0xcfc6b8], ...[[3.35, 3.85], [6.85, 7.45], [10.25, 10.75], [13.4, 14.3], [17.5, 18.1], [21.7, 22.2]].map(([a, z]) => ['A', a, z, -0.8, a > 13 ? 6.7 : 4.4, 0, 0.18, 0xb9ad9b]), ...[[2.9, 3.4], [7, 7.5], [10.85, 11.35], [14.65, 15.15], [18.7, 19.3]].map(([a, z]) => ['P', a, z, -0.8, 4.4, 0, 0.18, 0xb9ad9b]),
    ['A', 14.3, 17.5, 6.5, 6.8, 0, 0.3, 0xb9ad9b], ['A', 14.35, 17.45, 3, 6.5, 0, 0.06, 0x17191a], ['A', 18.1, 21.7, 3.9, 6.4, 0, 0.06, 0x191716], ['A', 18.1, 21.7, 2.65, 3.9, 0, 0.12, 0xa99f90],
    // the crosses of the two pharmacies
    ['P', 3, 3.5, 4.35, 5.65, 0.75, 0.95, 0x27d06a], ['P', 2.6, 3.9, 4.77, 5.23, 0.75, 0.95, 0x27d06a], ['P', 3.2, 3.3, 4.9, 5, 0, 0.75, IRON], ['A', 15.7, 16.4, 6.95, 9.05, 0.9, 1.15, 0x2a7a5c], ['A', 15, 17.1, 7.65, 8.35, 0.9, 1.15, 0x2a7a5c], ['A', 16, 16.1, 7.9, 8, 0, 0.9, IRON],
    // the yellow signs of the bank
    ['P', 23.4, 26.2, 4.35, 6, 1.1, 1.5, YELLOW], ['P', 14.2, 16.6, 4.4, 5.9, 1.1, 1.55, YELLOW], ['A', 6, 8.4, 4.4, 5.9, 1.1, 1.55, YELLOW],
    ['P', 0, 7, 3.45, 4.1, 0, 0.7, 0xa9a49a],
  ],
  floors: [...pan.floors, ...ame.floors],
  rails: [['A', 14.4, 17.4, 3.05, 3.4, 0.09, 'bars', 0x55595b]],
  sweeps: [
    { path: [['P', 7.2], ['P', null], ['A', 13.7]], col: TIN, profile: [[0, 4.4], [1.3, 4.42], [1.3, 5.45], [0, 5.5]] }, { path: [['P', 7.2], ['P', null], ['A', 13.7]], col: YELLOW, profile: [[1.3, 4.98], [1.33, 4.98], [1.33, 5.24], [1.3, 5.24]] },
    { path: [['P', 7.2], ['P', null], ['A', 13.7]], col: 0xa4a8aa, profile: [[1, 5.48], [1.02, 6.8], [0.94, 6.8], [0.94, 5.48]] },
  ],
  boards: [...pan.boards, ...ame.boards, ...row(6, (k) => ['P', 7.25 + 3.06 * k, 10.31 + 3.06 * k, 5.55, 6.78, 1.05, 'louvres']), ...row(5, (k) => ['A', -1 + 2.93 * k, 1.93 + 2.93 * k, 5.55, 6.78, 1.05, 'louvres']),
    ['P', 23.4, 26.2, 4.35, 6, 1.52, 'greek', 0.8], ['P', 14.2, 16.6, 4.4, 5.9, 1.57, 'latin', 0.8], ['A', 6, 8.4, 4.4, 5.9, 1.57, 'latin', 0.8], ['P', 20.4, 21.1, 4.35, 5.05, 1.37, 'tree', 0.3], ['A', 9.6, 10.3, 4.35, 5.05, 1.37, 'tree', 0.3], ['A', 11.7, 13.5, 4.5, 4.78, 1.35, 'web'],
    ['A', 19.2, 20.7, 2.7, 3.85, 0.14, 'roses', 0.7], ['P', 3.5, 6.9, 3.5, 4.05, 0.72, 'pharmacy', 0.4]],
  pictures: { lattice: [640, 30, lattice(28)], panel: [88, 20, lattice(5)], louvres: [122, 49, louvres], greek: [238, 140, winged('ΤΡΑΠΕΖΑ ΠΕΙΡΑΙΩΣ', 24)], latin: [204, 128, winged('PIRAEUS BANK', 24)], tree: [64, 64, tree], roses: [130, 100, roses],
    web: plate(180, 28, '#b4b8bb', [['www.piraeusbank.gr', 0.5, 'plain', 18, '#3a3f45']]), pharmacy: plate(290, 47, '#e9ece8', [['ΦΑΡΜΑΚΕΙΟ', 0.54, 'plain', 34, '#1f8a55']]) },
  glows: [['A', 19.9, 1.3, 3, 3, 1.9, 1.2], ['A', 15.9, 1.3, 2.6, 2.6, 2.2, 1.6], ['P', 5.3, 1.3, 2.8, 1.4, 2.8, 1.9], ['P', 21.5, 1.4, 3, 1.8, 2, 2.1]],
};

// --- east: the round corner of the thirties, with its balconies and the deep canopy
const CREAM = 0xd9cfbd, LIGHT = 0xe2d9c8, OCHRE = 0xb8873f, RUST = 0x7b4438;
const G = 5.2, F = 2.85, floorA = (k) => G + F * k, ARC = ['c5', 'c4', 'c3', 'c2', 'c1'];
function mark(g, x, y, r) {
  g.strokeStyle = g.fillStyle = '#ffffff', g.lineWidth = r * 0.16, g.beginPath(), g.arc(x, y, r, 0, 7), g.stroke();
  g.lineWidth = r * 0.3, g.beginPath(), g.moveTo(x - r * 0.55, y), g.lineTo(x + r * 0.5, y), g.moveTo(x + r * 0.45, y - r * 0.55), g.lineTo(x - r * 0.1, y), g.lineTo(x + r * 0.45, y + r * 0.6), g.stroke();
}
function alpha(g, w, h) {
  ground(g, w, h, '#a9a8a3'), (g.fillStyle = '#26365f'), g.fillRect(0, 0, h * 1.2, h), mark(g, h * 0.6, h / 2, h * 0.34), says(g, 'ALPHA BANK', h * 1.2 + (w - h * 1.2) / 2, h * 0.54, w - h * 1.5, 'plain', h * 0.66, '#26365f');
}
function cash(g, w, h) {
  ground(g, w, h, '#a5a7a6'), (g.fillStyle = '#26365f'), g.fillRect(w * 0.4, h * 0.16, w * 0.2, w * 0.2), (g.fillStyle = '#1b1e22'), g.fillRect(w * 0.18, h * 0.42, w * 0.64, h * 0.2), (g.fillStyle = '#6f9cc4'), g.fillRect(w * 0.24, h * 0.44, w * 0.4, h * 0.14);
  (g.fillStyle = '#e2e2df'), g.fillRect(w * 0.18, h * 0.66, w * 0.64, h * 0.05), (g.fillStyle = '#c33a30'), g.fillRect(w * 0.6, h * 0.67, w * 0.14, h * 0.03);
}
const all = [['A', 4.7], ['A', null], ...ARC.map((c) => [c, null]), ['P', 12.95]], round = [['A', 12.75], ['A', null], ...ARC.map((c) => [c, null]), ['P', 0.5]];
const bank = {
  name: 'panepistimiou-amerikis alpha', at: AT, seed: 28977, levels: 6, gf: G, fh: F, back: 0, first: 9, style: 1, paint: CREAM, // an old house, since the shader faces some of the others with brick
  ring: [[38.8, -0.1, 2], [24.8, 9.3, 1], [17.51, -1.43, 1], [17.02, -2.46, 1], [16.88, -3.58, 1], [17.1, -4.7, 1], [17.66, -5.69, 1], [18.5, -6.45, 1], [29.6, -13.8, 0]],
  frames: { P: { wall: 1 }, c1: { wall: 2 }, c2: { wall: 3 }, c3: { wall: 4 }, c4: { wall: 5 }, c5: { wall: 6 }, A: { wall: 7 } },
  storeys: { 1: [[12.97, 'blind']], 2: [[1.14, 'blind']], 3: [[1.13, 'blind']], 4: [[1.14, 'blind']], 5: [[1.14, 'blind']], 6: [[1.13, 'blind']], 7: [[13.31, 'blind']] },
  plain: ['P', 'A', ...ARC].map((f) => [f, 0, null, -0.8, G, 0, f === 'A' || f === 'P' ? 0xcabfac : OCHRE]),
  panes: [
    ...row(5, (k) => [
      ...[0.95, 3.6].map((c) => ['A', c - 1.35, c + 1.25, floorA(k), floorA(k + 1), 0.03, WINDOW, 0, 1, k + 1]), ['A', 5.9, 11.1, floorA(k), floorA(k + 1), 0.03, WINDOW, 0, 2, k + 1], ['P', 3.6, 11.4, floorA(k), floorA(k + 1), 0.03, WINDOW, 0, 3, k + 1],
      ...ARC.slice(1, 5).map((f) => [f, 0, 1.13, floorA(k), floorA(k + 1), 0.03, DOORS, 0, 1, k + 1]),
    ]).flat(),
    ['A', 5.05, 7.2, -0.1, 3.4, 0.04, SHUTTER], ['A', 7.9, 10, -0.1, 3.4, 0.04, SHUTTER], ['A', 10.6, 12.7, -0.1, 3.4, 0.04, SHUTTER], ['A', 0.6, 2.7, 0, 3.6, 0.04, DOOR], ['c4', 0, 1.13, -0.1, 3.4, 0.04, SHUTTER], ['c3', 0, 1.13, -0.1, 3.4, 0.04, SHUTTER],
    ['P', 0.7, 2.5, -0.1, 3.4, 0.04, SHUTTER], ['P', 3.9, 7, -0.1, 2.6, 0.04, SHUTTER], ['P', 10.9, 12.7, -0.1, 3.4, 0.04, SHUTTER],
  ],
  boxes: [
    ...[[4.3, 5], [7.25, 7.85], [10.05, 10.55], [12.75, 13.3]].map(([a, z]) => ['A', a, z, -0.8, 3.4, 0, 0.12, OCHRE]), ['P', 0.02, 0.65, -0.8, 3.4, 0, 0.12, OCHRE], ['P', 8.7, 10.8, -0.8, 3.4, 0, 0.12, OCHRE],
    // pilasters with their capitals
    ...[['A', 1.9, 2.7], ['A', 4.75, 5.55], ['A', 11.5, 12.3], ['P', 2.1, 3.1], ['P', 11.9, 12.9]].flatMap(([f, a, z]) => [[f, a, z, G, floorA(4) - 0.5, 0, 0.2, LIGHT], [f, a - 0.08, z + 0.08, floorA(4) - 1, floorA(4) - 0.45, 0, 0.32, LIGHT]]),
    // the straight balconies: a parapet of stone on the second floor, iron on the third
    ['A', 5.7, 11.4, floorA(1) - 0.25, floorA(1) + 0.05, 0, 1.05, LIGHT], ['A', 5.7, 11.4, floorA(1) + 0.05, floorA(1) + 0.95, 0.88, 1.03, LIGHT], ['P', 3.3, 11.7, floorA(1) - 0.25, floorA(1) + 0.05, 0, 1.05, LIGHT], ['P', 3.3, 11.7, floorA(1) + 0.05, floorA(1) + 0.95, 0.88, 1.03, LIGHT],
    ['A', 5.7, 11.4, floorA(2) - 0.25, floorA(2) + 0.05, 0, 1, LIGHT], ['P', 3.3, 11.7, floorA(2) - 0.25, floorA(2) + 0.05, 0, 1, LIGHT],
    ...[['A', 6.2], ['A', 8.4], ['A', 10.6], ['P', 3.8], ['P', 7.4], ['P', 11]].map(([f, u]) => [f, u, u + 0.3, floorA(1) - 0.75, floorA(1) - 0.24, 0, 0.6, LIGHT]),
    ['A', 5.7, 11.4, floorA(3) + 0.3, floorA(3) + 0.45, 0, 0.2, LIGHT], ['P', 3.3, 11.7, floorA(3) + 0.3, floorA(3) + 0.45, 0, 0.2, LIGHT],
    // beams under the canopy
    ...row(6, (k) => ['P', 1 + 2.1 * k, 1.25 + 2.1 * k, 4.12, 4.62, 0, 2.2, 0xc9bda8]), ...row(4, (k) => ['A', 5.6 + 2.1 * k, 5.85 + 2.1 * k, 4.12, 4.62, 0, 2.2, 0xc9bda8]),
    ['P', 3.7, 7.3, 2.6, 3.22, 0, 0.2, 0xdcdcd8],
  ],
  rails: [['A', 5.75, 11.35, floorA(2) + 0.05, 0.9, 0.95, 'ornate', RUST], ['P', 3.35, 11.65, floorA(2) + 0.05, 0.9, 0.95, 'ornate', RUST], ...ARC.map((f) => [f, -0.35, 1.49, floorA(2) + 0.08, 0.85, 1.02, 'ornate', RUST])],
  sweeps: [
    { path: all, col: LIGHT, profile: [[0, 4.3], [1.4, 4.5], [2.5, 4.72], [2.62, 4.8], [2.62, 5.12], [2.5, 5.16], [0, 5.3]] }, { path: all, col: 0xa9a8a3, profile: [[0, 3.4], [0.5, 3.4], [0.5, 4.1], [0, 4.1]] },
    { path: round, col: LIGHT, profile: [[0, floorA(1) - 0.7], [0.75, floorA(1) - 0.35], [1.15, floorA(1) - 0.1], [1.15, floorA(1) + 0.95], [1, floorA(1) + 0.95], [1, floorA(1) + 0.05], [0, floorA(1) + 0.05]] },
    { path: round, col: LIGHT, profile: [[0, floorA(2) - 0.4], [0.8, floorA(2) - 0.22], [1.08, floorA(2) - 0.05], [1.08, floorA(2) + 0.1], [0, floorA(2) + 0.12]] },
    { path: round, col: LIGHT, profile: [[0, floorA(3)], [0.25, floorA(3) + 0.05], [0.25, floorA(3) + 0.6], [0, floorA(3) + 0.62]] },
    { path: [['A', 0], ...all.slice(1)], col: LIGHT, profile: [[0, floorA(4) - 0.45], [0.5, floorA(4) - 0.25], [0.8, floorA(4)], [0.8, floorA(4) + 0.22], [0, floorA(4) + 0.32]] },
    { path: all, col: LIGHT, profile: [[0, floorA(5) - 0.3], [1.5, floorA(5) - 0.05], [1.62, floorA(5) + 0.1], [1.62, floorA(5) + 0.5], [0, floorA(5) + 0.62]] },
  ],
  boards: [['A', 5.6, 11.2, 3.43, 4.07, 0.53, 'name', 0.5], ['P', 3, 8.6, 3.43, 4.07, 0.53, 'name', 0.5], ['P', 3.9, 7.1, 2.68, 3.14, 0.22, 'door', 0.6], ['P', 2.65, 3.75, 0.1, 2.5, 0.05, 'cash', 0.3], ['P', 7.35, 8.45, 0.1, 2.5, 0.05, 'cash', 0.3]],
  pictures: { name: [500, 57, alpha], door: plate(320, 46, '#dcdcd8', [['ALPHA BANK', 0.54, 'plain', 38, '#26365f']]), cash: [99, 216, cash] },
  glows: [['P', 5.5, 1.4, 3.4, 2, 1.9, 1.6], ['A', 9, 1.4, 3, 1.4, 1.5, 1.5]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_25': { 28259: nak }, '18_25': { 30388: piraeus, 28977: bank } };
