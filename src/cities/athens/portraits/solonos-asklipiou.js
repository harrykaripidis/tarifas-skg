// Σόλωνος with Ασκληπιού, measured on panoramas of 2021 and 2022 (Mapillary 645236443776650, 456817722903199, 5652491304814133, 3317865691812710, 754041889031712, 1575371226167278,
// 161896426237129, 141120988437711, 2173634969477503, 3205556919681996, 846364996342310). See src/world/portrait.js for what the numbers are. The shutters are down because it was August.
import { BIG, DOOR, SHOP, WINDOW, ground, plate, says } from './draw.js';

const AT = [55, -732], STRIP = 6, SHUTTER = 14, DOORS = 3, PANES = 12, BOOKS = 9;
const row = (n, f) => Array.from({ length: n }, (_, k) => f(k));
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const slats = (g, w, h, col, dark) => { ground(g, w, h, col); for (let y = 0; y < h; y += 7) box(g, dark, 0, y, w, 2); };
/** Fat letters with an edge, as they are sprayed. */
const throwUp = (g, text, x, y, size, wide, fill, edge) => { g.save(), g.translate(x, y), g.transform(1, -0.05, -0.12, 1, 0, 0), (g.font = `900 ${size}px "Arial Black", Arial, sans-serif`), (g.textAlign = 'center'), (g.textBaseline = 'middle'), (g.lineJoin = 'round'), (g.strokeStyle = edge), (g.lineWidth = size * 0.2), g.strokeText(text, 0, 0, wide), (g.fillStyle = fill), g.fillText(text, 0, 0, wide), g.restore(); };
function scrawl(g, w, h, seed, n, cols) {
  const r = dice(seed); g.lineCap = 'round';
  for (let k = 0; k < n; k++) { let x = w * r(), y = h * (0.15 + 0.75 * r()); g.strokeStyle = cols[k % cols.length], g.lineWidth = 1.5 + 2 * r(), g.beginPath(), g.moveTo(x, y); for (let q = 0; q < 6; q++) g.quadraticCurveTo(x + 18 * (r() - 0.3), y - 26 * r(), (x += 10 * r() + 2), (y += 20 * (r() - 0.5))); g.stroke(); }
}

// --- the black glass box, with old books under one awning and juices next door
const TILE = 0xb09a74, PIER = 0x9b8878, BLACK = 0x1d1f22;
/** Panes that mirror the sky between black bars, wide and narrow in turn. */
const mirror = (cols, seed) => (g, w, h) => {
  const r = dice(seed), all = cols.reduce((a, b) => a + b); ground(g, w, h, '#1a1c1f');
  for (let y = 0; y < 5; y++) for (let c = 0, x = 0; c < cols.length; x += (cols[c++] / all) * w) {
    const l = (cols[c] / all) * w, t = h * (0.05 + 0.19 * y), v = 108 + Math.floor(44 * r()), f = g.createLinearGradient(x, t, x + l, t + h * 0.19);
    f.addColorStop(0, `rgb(${v + 22},${v + 27},${v + 27})`), f.addColorStop(1, `rgb(${v - 14},${v - 8},${v - 6})`), (g.fillStyle = f), g.fillRect(x + 3, t + 2, l - 6, h * 0.19 - 5);
    if (cols[c] < 1.5 && y % 2) box(g, '#4d5357', x + 3, t + 2, l - 6, h * 0.05), box(g, '#1a1c1f', x + 3, t + h * 0.06, l - 6, 2);
  }
};
function awning(g, w, h) {
  ground(g, w, h, '#1e1f22'); for (const x of [0.25, 0.5, 0.75]) box(g, '#292b2e', w * x, 0, 2, h);
  says(g, 'BOOKS - COMICS', w * 0.5, h * 0.49, w * 0.92, 'fat', h * 0.17, '#efefec'), says(g, 'ΒΙΒΛΙΑ - ΠΕΡΙΟΔΙΚΑ', w * 0.5, h * 0.67, w * 0.92, 'fat', h * 0.17, '#efefec'), says(g, '"ΑΣΚΛΗΠΙΟΥ 11"', w * 0.52, h * 0.85, w * 0.6, 'fat', h * 0.135, '#efefec');
}
function heaps(g, w, h) {
  const r = dice(31); ground(g, w, h, '#1f1d1c'), box(g, '#e9ecea', w * 0.2, h * 0.05, w * 0.25, 4), box(g, '#2f3233', w * 0.04, h * 0.08, w * 0.34, h * 0.5), box(g, '#0f0e0e', w * 0.4, h * 0.14, w * 0.14, h * 0.86);
  const pile = (x, base, n, l) => { for (let k = 0; k < n; k++) box(g, ['#d8cfb8', '#b5a07a', '#8a4a35', '#5b6f80', '#e4dfd0', '#a83a30', '#6e7a56'][Math.floor(7 * r())], x + 3 * (r() - 0.5), base - 5 * (k + 1), l, 4); };
  for (let k = 0; k < 13; k++) pile(w * (0.02 + 0.031 * k), h * 0.98, 6 + Math.floor(13 * r()), 13); for (let k = 0; k < 5; k++) pile(w * (0.14 + 0.03 * k), h * 0.7, 6 + Math.floor(16 * r()), 11);
  box(g, '#8a5b33', w * 0.56, h * 0.62, w * 0.42, 5), box(g, '#8a5b33', w * 0.56, h * 0.86, w * 0.42, 5);
  for (let k = 0; k < 13; k++) box(g, ['#35518c', '#a9b7c4', '#a83a30', '#d9c38a'][k % 4], w * (0.57 + 0.031 * k), h * (0.52 + 0.02 * (k % 2)), 11, h * 0.1), box(g, ['#b4793f', '#94602f'][k % 2], w * (0.57 + 0.031 * k), h * 0.74, 12, h * 0.12);
  box(g, '#e4ddca', w * 0.6, h * 0.2, w * 0.32, h * 0.2), says(g, 'ΒΙΒΛΙΑ 1€', w * 0.76, h * 0.31, w * 0.28, 'slab', h * 0.13, '#b3262a');
}
function juice(g, w, h) {
  slats(g, w, h, '#25282b', '#191b1d'); const r = dice(9);
  const band = (x, l, col) => { (g.fillStyle = col), g.beginPath(), g.moveTo(x, h * 0.06), g.lineTo(x + l, h * 0.06), g.lineTo(x + l + h * 0.9, h * 0.96), g.lineTo(x + h * 0.9, h * 0.96), g.fill(); };
  band(w * 0.02, w * 0.05, '#8c9494'), band(w * 0.2, w * 0.09, '#a9b0b0'), band(w * 0.46, w * 0.03, '#4d5557'), band(w * 0.52, w * 0.1, '#9ba3a4');
  for (const [x, y, a, col] of [[0.08, 0.32, 0.055, '#2f8f69'], [0.16, 0.6, 0.05, '#b9bdbb'], [0.27, 0.75, 0.05, '#3d6cb0'], [0.43, 0.28, 0.035, '#37a276'], [0.6, 0.82, 0.05, '#466fb5'], [0.72, 0.4, 0.06, '#aab0ae'], [0.8, 0.22, 0.045, '#2fa070'], [0.88, 0.5, 0.06, '#6e7c86'], [0.92, 0.8, 0.045, '#3b70b8']]) (g.fillStyle = col), g.beginPath(), g.ellipse(w * x, h * y, w * a, h * (0.08 + 0.1 * r()), 0.7, 0, 7), g.fill();
  for (let y = 0; y < h; y += 7) box(g, 'rgba(20,22,24,.45)', 0, y, w, 2); for (const x of [0, 0.485, 0.985]) box(g, '#131415', w * x, 0, w * 0.018, h);
}
const wood = (w, at) => [w, 80, (g, W, h) => { ground(g, W, h, '#74402e'); for (let y = 0; y < h; y += 13) box(g, '#673627', 0, y, W, 1.5); says(g, 'Recharge Your Day', W * at, h * 0.52, 250, 'soft', 31, '#efe6de'); }];
function bookpath(g, w, h) {
  ground(g, w, h, '#d9d5cf'), box(g, '#a92c2c', 0, h * 0.68, w, h * 0.32), says(g, 'Bookpath', w * 0.6, h * 0.36, w * 0.66, 'thin', h * 0.46, '#4b4648'), says(g, 'Ξενόγλωσσα Επιστημονικά Βιβλία', w * 0.5, h * 0.85, w * 0.9, 'plain', h * 0.17, '#f3ebe4');
  (g.strokeStyle = '#c0453c'), (g.lineWidth = 3), g.beginPath(), g.moveTo(w * 0.09, h * 0.56), g.lineTo(w * 0.09, h * 0.16), g.lineTo(w * 0.13, h * 0.28), g.lineTo(w * 0.17, h * 0.16), g.lineTo(w * 0.17, h * 0.56), g.closePath(), g.stroke();
}
const glassHouse = {
  name: 'solonos-asklipiou glass', at: AT, seed: 21264, levels: 5, gf: 4.8, fh: 3, back: 0, first: 9, paint: TILE,
  ring: [[-16.5, -19.9, 1], [-8.6, -7.6, 1], [-21.7, 0.7, 0], [-24.3, -3.4, 2], [-19.8, -6.3, 2], [-25.1, -14.5, 0]],
  frames: { S: { wall: 0 }, A: { wall: 1 }, inA: { wall: 1, from: [0.6, -1], to: [12.5, -1] }, inS: { wall: 0, from: [1, -3.01], to: [12.5, -3.01] }, ret: { wall: 1, from: [10.45, 0.92], to: [10.45, 0] }, near: { wall: 0, from: [12.45, -3.01], to: [12.45, 0] } },
  storeys: { 0: [[14.62, 'blind', { tint: PIER }]], 1: [[15.51, 'blind']] },
  plain: [['A', 0, null, 4.4, 4.8, 0, BLACK], ['S', 0, null, 4.4, 4.8, 0, BLACK], ['inA', 0, null, -0.8, 4.5, 0, 0x2a2827], ['inS', 0, null, -0.8, 4.5, 0, 0x2a2827]],
  panes: [['inA', 5.8, 11.6, 3.45, 4.5, 0.03, BIG, 0, 3], ['inS', 3.2, 5.8, 0, 3.1, 0.04, SHOP], ['inS', 0.2, 5.8, 3.45, 4.5, 0.03, BIG, 0, 3]],
  boxes: [
    ['A', 0.55, 10.45, 4.35, 17.15, 0, 0.9, BLACK], ['S', 0.15, 12.4, 4.35, 17.15, 0, 0.25, BLACK], ['A', 0, 0.55, -0.8, 17.3, -1, 0.05, 0xc9c5bd], ['S', 12.45, 14.62, -0.8, 4.82, -3, 0.02, PIER], ['S', 6.2, 7, -0.8, 4.4, -0.85, -0.05, PIER], ['A', 14.65, 15.5, -0.8, 4.4, -0.85, -0.02, 0xa89a8d],
    // courses of the tiled wall
    ...row(14, (k) => ['A', 10.45, 15.5, 5.6 + 0.85 * k, 5.63 + 0.85 * k, 0, 0.02, 0x7d6b4d]), ['A', 10.45, 15.55, 4.4, 4.75, 0, 0.12, BLACK],
    ['A', 0.75, 5.85, 2.75, 5.1, -0.95, 1.1, 0x1e1f22], ['A', 0.9, 3.4, 0, 0.55, -0.3, 0.6, 0x5d4430], ['A', 3.9, 5.7, 0, 0.75, -0.5, 0.2, 0x5d4430],
    ['inA', 5.5, 12.05, 2.62, 3.42, 0, 0.3, 0x74402e], ['inS', -0.12, 2.9, 2.62, 3.42, 0, 0.3, 0x74402e], ['inS', 5.9, 10.4, 2.75, 3.85, 0, 0.25, 0xd9d5cf],
  ],
  floors: [['A', [[0, 0.9], [15.5, 0.05], [15.5, -3.1], [0, -1.05]], 4.36, false, 0x6d655c], ['S', [[0, 0], [12.5, 0], [12.5, -3.05], [0, -3.05]], 4.34, false, 0x6d655c]],
  boards: [
    ...row(3, (k) => [...[0.6, 5.5].map((u) => ['A', u, u + 4.9, 4.95 + 4.03 * k, 8.95 + 4.03 * k, 0.93, 'wide', 0.05]), ...[0.2, 4.27, 8.34].map((u) => ['S', u, u + 4.03, 4.95 + 4.03 * k, 8.95 + 4.03 * k, 0.28, 'narrow', 0.05]), ['ret', 0.02, 0.9, 4.95 + 4.03 * k, 8.95 + 4.03 * k, 0.03, 'edge', 0.05]]).flat(),
    ['A', 0.75, 5.85, 2.78, 5.08, 1.13, 'awning', 0.12], ['inA', 0.3, 5.2, 0, 2.7, 0.05, 'heaps', 0.5], ['inA', 5.6, 11.8, 0, 2.6, 0.05, 'juice', 0.1], ['inA', 5.5, 12.05, 2.63, 3.41, 0.33, 'recharge', 0.35], ['inS', -0.1, 2.9, 2.63, 3.41, 0.33, 'charge', 0.35], ['inS', 0.1, 2.9, 0, 2.6, 0.05, 'half', 0.1], ['inS', 5.95, 10.35, 2.77, 3.83, 0.28, 'bookpath', 0.3], ['inS', 6.1, 10.2, 0, 2.7, 0.05, 'sprayed'],
    ['A', 14.72, 15.44, 0.7, 2.6, 0.02, 'stuck'],
  ],
  pictures: {
    wide: [196, 160, mirror([2.3, 1.2, 2.3, 1.2], 5)], narrow: [160, 160, mirror([2, 1, 2, 1], 12)], edge: [36, 160, mirror([1], 3)], awning: [400, 181, awning], heaps: [400, 220, heaps], juice: [480, 201, juice], recharge: wood(640, 0.5), charge: wood(300, 0.52),
    half: [216, 200, juice], bookpath: [340, 82, bookpath], sprayed: [260, 171, (g, w, h) => (slats(g, w, h, '#4a4442', '#383331'), throwUp(g, 'GAMO', w * 0.45, h * 0.34, 62, w * 0.8, '#b8963a', '#3a2c20'), throwUp(g, 'HOLA', w * 0.52, h * 0.7, 62, w * 0.8, '#b0344a', '#46c0b0'))],
    stuck: [72, 190, (g, w, h) => { ground(g, w, h, '#1a1b1c'), box(g, '#d9d7d1', 0, 0, w, h * 0.3), g.save(), g.translate(w / 2, h * 0.15), g.rotate(Math.PI / 4), box(g, '#1a1b1c', -19, -19, 38, 38), g.restore(), says(g, 'JUICE', w / 2, h * 0.15, w * 0.5, 'plain', 12, '#7fc27a'); (g.fillStyle = '#e08a2c'), g.beginPath(), g.ellipse(w / 2, h * 0.42, w * 0.36, h * 0.07, 0, 0, 7), g.fill(); ['ΚΑΦΕΣ', 'ΧΥΜΟΙ', 'SMOOTHIES'].forEach((t, k) => says(g, t, w / 2, h * (0.58 + 0.12 * k), w * 0.84, 'plain', 15, '#e9e6df')); }],
  },
  glows: [['inA', 2.8, 2, 3.2, 2.8, 2.5, 1.9], ['inS', 7.5, 1.6, 3, 1.5, 1.4, 1.2]],
};

// --- the pharmacy, round at the corner like a ship
const SAND = 0xcbb995, EDGE = 0xd3c3a2, RAIL = 0x4a4f4d, G = 4.6, F = 3.1, floorAt = (k) => G + F * k, ARC = ['c5', 'c4', 'c3', 'c2', 'c1'], SEG = 0.93;
const bow = [['S', 13.4], ['S', null], ...ARC.map((c) => [c, null]), ['A', 2.6]], around = [['S', 0], ['S', null], ...ARC.map((c) => [c, null]), ['A', 11.1]];
const chemist = (g, w, h) => { ground(g, w, h, '#e9ebe7'), (g.strokeStyle = '#232826'), (g.lineWidth = h * 0.12), g.strokeRect(0, 0, w, h), says(g, 'ΦΑΡΜΑΚΕΙΟΝ  ΑΡΝΑΟΥΤΑΚΗ', w * 0.5, h * 0.53, w * 0.92, 'plain', h * 0.56, '#26302f'); };
function herbs(g, w, h) {
  ground(g, w, h, '#eef0ec'), (g.strokeStyle = '#232826'), (g.lineWidth = h * 0.08), g.strokeRect(0, 0, w, h), says(g, 'ΟΡΘΟΠΕΔΙΚΑ', w * 0.32, h * 0.52, w * 0.54, 'plain', h * 0.5, '#1f9a5f');
  ['ομοιοπαθητικά', 'φυτοθεραπεία', 'διαιτητικά'].forEach((t, k) => { says(g, t, w * 0.81, h * (0.23 + 0.28 * k), w * 0.3, 'plain', h * 0.25, '#2f7a55', 400), (g.fillStyle = '#d9692f'), g.beginPath(), g.arc(w * 0.635, h * (0.23 + 0.28 * k), h * 0.04, 0, 7), g.fill(); });
}
const cross = (f, u, y) => [[f, u - 0.17, u + 0.17, y - 0.5, y + 0.5, 0.75, 0.95, 0x1f4a3c], [f, u - 0.5, u + 0.5, y - 0.17, y + 0.17, 0.75, 0.95, 0x1f4a3c], [f, u - 0.04, u + 0.04, y - 0.04, y + 0.04, 0, 0.75, RAIL]];
const pharmacy = {
  name: 'solonos-asklipiou pharmacy', at: AT, seed: 23403, levels: 5, gf: G, fh: F, back: 1, first: 9, paint: SAND, slab: [0.2, EDGE],
  ring: [[-2.8, -32.3, 2], [-1.9, -30.8, 2], [2.3, -33.4, 0], [11.1, -19.2, 1], [1.64, -13.37, 1], [0.78, -13.01, 1], [-0.15, -12.93, 1], [-1.06, -13.14, 1], [-1.87, -13.63, 1], [-2.48, -14.34, 1], [-10.6, -27.4, 0]],
  frames: { A: { wall: 3 }, ...Object.fromEntries(row(5, (k) => [`c${k + 1}`, { wall: 4 + k }])), S: { wall: 9 } },
  storeys: { 3: [[11.11, 'blind']], ...Object.fromEntries(row(5, (k) => [4 + k, [[SEG, 'blind']]])), 9: [[15.38, 'blind']] },
  plain: ['A', ...ARC, 'S'].map((f) => [f, 0, null, -0.8, G, 0, 0xa8937a]),
  panes: [
    ...row(3, (k) => [
      ['S', 2, 5.8, floorAt(k), floorAt(k + 1), 0.03, WINDOW, 0, 1, k + 1], ['S', 6.2, 9.2, floorAt(k), floorAt(k + 1), 0.03, DOORS, 0, 1, k + 1], ['S', 10.1, 13.7, floorAt(k), floorAt(k + 1), 0.03, WINDOW, 0, 1, k + 1], ['A', 2.4, 6, floorAt(k), floorAt(k + 1), 0.03, WINDOW, 0, 1, k + 1], ['A', 7.4, 10.4, floorAt(k), floorAt(k + 1), 0.03, DOORS, 0, 1, k + 1],
      ...['c4', 'c2'].map((f) => [f, 0, 0.92, floorAt(k), floorAt(k + 1), 0.03, 0, 0, 1, k + 1]), ['c3', -0.35, 1.28, floorAt(k), floorAt(k + 1), 0.05, DOORS, 0, 1, k + 1],
    ]).flat(),
    ['S', 1, 3.2, 0, 3.5, 0.04, SHOP], ['S', 4.1, 7.3, -0.1, 3.4, 0.04, SHUTTER], ['S', 8.4, 10, 0, 3, 0.04, DOOR], ['A', 4.4, 7, 0.4, 3.4, 0.04, WINDOW], ['A', 7.6, 10.2, 0.4, 3.4, 0.04, WINDOW],
  ],
  boxes: [
    // straight balconies on either street
    ...row(3, (k) => [['S', 5.8, 9.6, floorAt(k) - 0.25, floorAt(k) + 0.05, 0, 1.1, EDGE], ['S', 5.8, 9.6, floorAt(k) + 0.05, floorAt(k) + 0.6, 0.98, 1.1, EDGE], ['A', 6.6, 11, floorAt(k) - 0.25, floorAt(k) + 0.05, 0, 1.1, EDGE], ['A', 6.6, 11, floorAt(k) + 0.05, floorAt(k) + 0.6, 0.98, 1.1, EDGE], ['S', 0, 1.6, floorAt(k) - 0.25, floorAt(k) + 0.6, 0, 1, EDGE]]).flat(),
    // the pillars of the roof terrace
    ...[0.4, 3.6, 6.8, 10, 13.4].map((u) => ['S', u, u + 0.35, floorAt(3), floorAt(4) - 0.35, -0.6, -0.2, EDGE]), ...[1.6, 4.8, 8, 10.6].map((u) => ['A', u, u + 0.35, floorAt(3), floorAt(4) - 0.35, -0.6, -0.2, EDGE]), ['c3', 0.3, 0.65, floorAt(3), floorAt(4) - 0.35, -0.6, -0.2, EDGE],
    // the dark red shutters on either side of the round window
    ...row(3, (k) => [['c4', 0.42, 0.93], ['c2', 0, 0.51]].map(([f, a, z]) => [f, a, z, floorAt(k) + 0.6, floorAt(k) + 2.45, 0.06, 0.1, 0x5e2c28])).flat(),
    ['A', 0.1, 11, 3.75, 4.6, 0, 1.14, 0x2a2f2d], ['S', 10.7, 15.3, 3.15, 3.85, 0, 0.22, 0x2a2f2d], ...cross('S', 15.1, 3.35), ...cross('A', 0.35, 3.2), ['S', 8.1, 8.4, -0.8, 3.2, 0, 0.12, 0xd9d4c9], ['S', 10, 10.3, -0.8, 3.2, 0, 0.12, 0xd9d4c9],
    ...[[4.5, 4.7], [1.2, 5.2], [3.7, 2.9]].map(([u, y], k) => [k === 1 ? 'S' : 'A', u - 0.4, u + 0.4, y, y + 0.55, 0.02, 0.36, 0xdddcd6]),
  ],
  rails: [...row(3, (k) => [['S', 5.85, 9.55, floorAt(k) + 0.6, 0.4, 1.05, 'bars', RAIL], ['A', 6.65, 10.95, floorAt(k) + 0.6, 0.4, 1.05, 'bars', RAIL]]).flat()],
  sweeps: [
    ...row(3, (k) => ({ path: bow, col: EDGE, profile: [[0, floorAt(k) - 0.45], [0.7, floorAt(k) - 0.32], [1.05, floorAt(k) - 0.12], [1.12, floorAt(k) + 0.05], [1.12, floorAt(k) + 0.55], [1, floorAt(k) + 0.55], [1, floorAt(k) + 0.04], [0, floorAt(k) + 0.04]] })),
    ...row(3, (k) => [0.72, 0.92]).flatMap((l, k) => l.map((d) => ({ path: bow, col: RAIL, profile: [[1.03, floorAt(k) + d], [1.08, floorAt(k) + d], [1.08, floorAt(k) + d + 0.04], [1.03, floorAt(k) + d + 0.04]] }))),
    { path: around, col: EDGE, profile: [[-1.9, floorAt(4) - 0.32], [0.45, floorAt(4) - 0.3], [0.5, floorAt(4) + 0.02], [-1.9, floorAt(4) + 0.04]] }, { path: around, col: EDGE, profile: [[0, floorAt(3) - 0.2], [0.5, floorAt(3) - 0.12], [0.55, floorAt(3) + 0.65], [0.42, floorAt(3) + 0.65], [0, floorAt(3) + 0.65]] },
  ],
  boards: [
    ['A', 0.12, 6.6, 3.77, 4.58, 1.17, 'long', 0.3], ['A', 6.62, 10.98, 3.77, 4.58, 1.17, 'herbs', 0.3], ['S', 10.75, 15.25, 3.18, 3.82, 0.25, 'short', 0.3], ['S', 10.75, 12.85, 0, 2.75, 0.05, 'anom'], ['S', 13.1, 15.3, 0, 2.75, 0.05, 'able'], ...['c2', 'c1'].map((f, k) => [f, 0, SEG, 0, 2.75, 0.04, k ? 'right' : 'left']), ['c5', 0, SEG, 0, 2.75, 0.04, 'bare'], ['A', 0.05, 2.7, 0, 2.75, 0.05, 'silver'], ['A', 0.9, 3.4, 2.95, 3.6, 0.05, 'green'],
    ['A', 2.85, 4.75, 0, 2.6, 0.05, 'amok'], ['A', 4.8, 10.9, 0, 1.15, 0.05, 'wall'],
  ],
  pictures: {
    bare: [72, 210, (g, w, h) => (slats(g, w, h, '#4b4d4c', '#3a3c3b'), scrawl(g, w, h, 11, 3, ['#cfd2cc', '#6a5bb0']))],
    long: [600, 75, chemist], short: [400, 57, chemist], herbs: [400, 75, herbs], anom: [160, 210, (g, w, h) => (slats(g, w, h, '#4b4d4c', '#3a3c3b'), throwUp(g, 'ANOM', w / 2, h * 0.76, 62, w * 0.86, '#2f3232', '#dcdcd6'))],
    able: [168, 210, (g, w, h) => (slats(g, w, h, '#4b4d4c', '#3a3c3b'), box(g, '#5d7f3a', 0, h * 0.86, w, h * 0.14), throwUp(g, 'ABLE', w / 2, h * 0.7, 72, w * 0.86, '#5a4bb0', '#c9d6ea'))],
    left: [72, 210, (g, w, h) => (slats(g, w, h, '#4b4d4c', '#3a3c3b'), throwUp(g, 'M', w * 0.5, h * 0.76, 66, w, '#8a4a30', '#d6cfc0'))], right: [72, 210, (g, w, h) => (slats(g, w, h, '#4b4d4c', '#3a3c3b'), throwUp(g, 'O', w * 0.5, h * 0.76, 66, w, '#c9762f', '#e0d9c9'))],
    silver: [205, 210, (g, w, h) => (slats(g, w, h, '#4b4d4c', '#3a3c3b'), throwUp(g, 'SR', w * 0.48, h * 0.74, 84, w * 0.9, '#cfd2cf', '#33363a'), scrawl(g, w, h * 0.4, 5, 5, ['#d9dcd8']))],
    green: plate(250, 65, '#a8937a', [['φαρμακείο', 0.5, 'round', 46, '#e6e4dc']]), amok: [150, 205, (g, w, h) => (ground(g, w, h, '#a8937a'), throwUp(g, 'AMOK', w / 2, h * 0.4, 56, w * 0.92, '#c3bfa6', '#3f4a42'), box(g, '#3b3a37', w * 0.34, h * 0.62, w * 0.36, h * 0.38))],
    wall: [490, 92, (g, w, h) => (ground(g, w, h, '#a8937a'), throwUp(g, 'ΜΑΡΣΕΩΝ', w * 0.24, h * 0.5, 48, w * 0.42, '#a9b84a', '#4c5a34'), throwUp(g, 'TOY', w * 0.62, h * 0.55, 48, w * 0.2, '#b8323a', '#e6e0d4'), throwUp(g, 'NBK', w * 0.86, h * 0.5, 46, w * 0.22, '#c66a2c', '#5b3420'))],
  },
  glows: [['c2', 0, 1.8, 2.8, 1.2, 1.9, 1.5]],
};

// --- the white office with the blue blinds of Panam
const CHALK = 0xe2dfd6, PG = 4.8, PF = 2.5, tier = (k) => PG + PF * k, BLUE = 0x1f4d86;
function panam(g, w, h) {
  ground(g, w, h, '#1f4d86'); g.save(), g.translate(w / 2, h * 0.52);
  (g.strokeStyle = '#eef1f3'), (g.lineCap = 'butt'), (g.lineWidth = h * 0.036);
  // the letters stand like legs of different length
  const u = h * 0.062, L = [[[0, 5], [0, 0], [2, 0], [2, 2.2], [0, 2.2]], [[0, 5.4], [0, 1], [1, 0.2], [2, 1], [2, 5.4], [2, 3], [0, 3]], [[0, 5.8], [0, 0.6], [2, 5], [2, 0.2]], [[0, 5.4], [0, 1], [1, 0.2], [2, 1], [2, 5.4], [2, 3], [0, 3]], [[0, 5], [0, 0], [1.1, 2], [2.2, 0], [2.2, 5]]];
  L.forEach((l, k) => { g.beginPath(); l.forEach(([x, y], q) => g[q ? 'lineTo' : 'moveTo']((k * 2.75 - 6.6 + x) * u, (y - 2.6) * u)); g.stroke(); });
  (g.fillStyle = '#d8332f'), g.beginPath(), g.ellipse(0, -h * 0.23, h * 0.05, h * 0.075, 0, 0, 7), g.fill(); for (const a of [-0.6, 0, 0.6]) g.beginPath(), g.ellipse(a * h * 0.07, -h * 0.32, h * 0.022, h * 0.045, a, 0, 7), g.fill();
  (g.fillStyle = '#f1f2f0'), g.beginPath(), g.arc(h * 0.012, -h * 0.245, h * 0.016, 0, 7), g.fill(), (g.fillStyle = '#e8b23a'), g.beginPath(), g.moveTo(h * 0.045, -h * 0.24), g.lineTo(h * 0.085, -h * 0.22), g.lineTo(h * 0.04, -h * 0.205), g.fill();
  (g.strokeStyle = '#eef1f3'), (g.lineWidth = h * 0.05), g.beginPath(), g.moveTo(-h * 0.24, h * 0.27), g.quadraticCurveTo(0, h * 0.35, h * 0.24, h * 0.27), g.stroke(), g.restore(); box(g, '#dfe5ea', 0, h * 0.965, w, 2);
}
function press(g, w, h) {
  ground(g, w, h, '#d8cbbb'); (g.strokeStyle = '#3a3f3c'), (g.lineWidth = 5), g.beginPath(), g.arc(w * 0.5, h * 0.45, h * 0.09, 1.2, 4.4), g.stroke(), (g.strokeStyle = '#6fa06a'), g.beginPath(), g.arc(w * 0.54, h * 0.43, h * 0.08, 1.7, 4.2), g.stroke();
  says(g, 'ΕΚΔΟΣΕΙΣ ΑΝΤ. Ν. ΣΑΚΚΟΥΛΑ Ε.Ε.', w / 2, h * 0.68, w * 0.76, 'plain', h * 0.075, '#4a4540');
}
const offices = {
  name: 'solonos-asklipiou panam', at: AT, seed: 9639, levels: 6, gf: PG, fh: PF, back: 0, first: 9, paint: CHALK,
  ring: [[14.3, -2.5, 0], [12.3, -1.2, 0], [20.2, 11.6, 0], [14.7, 15.1, 1], [6.1, 1.6, 1], [8.7, -0.1, 1], [7.4, -1.9, 1], [12.5, -5.2, 0]],
  frames: { S: { wall: 3 }, W: { wall: 4 }, N: { wall: 5 }, A: { wall: 6 }, inS: { wall: 3, from: [1.2, -2.2], to: [16, -2.2] }, inW: { wall: 4, from: [0, -1.2], to: [0.91, -1.2] } },
  storeys: { 3: [[16.01, 'blind']], 4: [[3.11, 'blind']], 5: [[2.22, 'blind']], 6: [[6.07, 'blind']] },
  plain: [['S', 0, null, 4.2, PG, 0, CHALK], ['W', 0, null, 4.2, PG, 0, CHALK], ['N', 0, null, -0.8, PG, 0, CHALK], ['A', 0, null, -0.8, PG, 0, CHALK], ['inS', 0, null, -0.8, 4.3, 0, 0x57504c], ['inW', 0, null, -0.8, 4.3, 0, 0x57504c]],
  panes: [
    ...row(5, (k) => [['S', 0.75, 15.25, tier(k), tier(k + 1), 0.03, STRIP, 0, 5, k + 1], ['A', 0.4, 5.5, tier(k), tier(k + 1), 0.03, STRIP, 0, 2, k + 1], ['N', 1.05, 1.95, tier(k), tier(k + 1), 0.03, STRIP, 0, 1, k + 1]]).flat(),
    ['inS', 0.2, 3.6, -0.1, 3, 0.04, SHUTTER], ['inS', 5, 8.6, 0, 3.2, 0.04, DOOR, 0, 2], ['inS', 10.4, 13.6, 0, 3, 0.04, SHOP], ['A', 0.6, 5.6, 0, 2.9, 0.04, BIG, 3, 2],
  ],
  boxes: [
    ...[[0, 0.72], [4.95, 5.7], [10, 10.7], [15.2, 16]].map(([a, z]) => ['S', a, z, -0.8, 4.22, -0.8, 0, 0xd3cdc2]), ['S', 15.3, 16, PG, 17.6, 0, 0.35, CHALK],
    // white bands between the rows of windows, then the tall fins with a balcony across them
    ...[0, 1, 2, 4].flatMap((k) => [['S', 0.7, 15.3, tier(k) - 0.45, tier(k) + 0.12, 0, 0.35, 0xe9e6de], ['A', 0.2, 6, tier(k) - 0.45, tier(k) + 0.12, 0, 0.35, 0xe9e6de]]), ['S', 0.7, 15.3, tier(5) - 0.4, tier(5) + 0.75, 0, 0.35, 0xe9e6de], ['A', 0.2, 6, tier(5) - 0.4, tier(5) + 0.75, 0, 0.35, 0xe9e6de],
    ...row(13, (k) => ['S', 0.72 + 1.2 * k, 0.86 + 1.2 * k, tier(2) + 0.12, tier(4) - 0.45, 0, 0.42, 0xe9e6de]), ...row(5, (k) => ['A', 0.3 + 1.35 * k, 0.44 + 1.35 * k, tier(2) + 0.12, tier(4) - 0.45, 0, 0.42, 0xe9e6de]), ['S', 0.8, 9.2, tier(3) - 0.2, tier(3) - 0.02, 0, 0.85, 0xe9e6de],
    ['S', 0.75, 4.92, 2.05, 4.2, -0.2, -0.1, BLUE], ['W', 0.05, 2.3, 2.05, 4.2, -0.2, -0.1, BLUE], ['A', 0.3, 6, 2.6, 4.2, 0, 0.12, BLUE], ['S', 5.75, 9.95, 3.3, 4.2, -0.2, -0.1, 0xaaa69d], ['S', 10.72, 15.18, 1.95, 4.2, -0.2, -0.1, 0xd8cbbb],
  ],
  floors: [['S', [[0, 0], [16, 0], [16, -2.25], [0, -2.25]], 4.21, false, 0x8f8a82]],
  boards: [['S', 0.78, 4.9, 2.07, 4.18, -0.07, 'panam', 0.15], ['W', 0.07, 2.28, 2.07, 4.18, -0.07, 'narrow', 0.15], ['A', 0.9, 4.6, 2.62, 4.18, 0.15, 'side', 0.15], ['S', 10.75, 15.15, 1.97, 4.18, -0.07, 'press', 0.05]],
  pictures: { panam: [350, 180, panam], narrow: [189, 180, panam], side: [290, 122, panam], press: [330, 166, press] },
  glows: [['A', 3, 1.4, 3, 2.6, 2, 1.2]],
};

// --- the garage, on both streets, and the glass front in white and wine red
const CEMENT = 0x9b9fa2, VIOLET = '#3b3390';
function hall(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#4a3a33'), f.addColorStop(0.5, '#2b2422'), f.addColorStop(1, '#3a3331'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  for (const [x, y] of [[0.16, 0.14], [0.36, 0.24], [0.58, 0.12], [0.72, 0.2], [0.44, 0.08]]) box(g, '#eef4ea', w * x, h * y, w * 0.09, 3); box(g, '#a7503a', 0, h * 0.62, w, 4);
  for (const [x, col] of [[0.22, '#5b6168'], [0.44, '#3a3d42'], [0.66, '#b9bcbc'], [0.86, '#6f2c2c']]) { (g.fillStyle = col), g.beginPath(), g.roundRect(w * x - 42, h * 0.72, 84, h * 0.17, 9), g.fill(), g.beginPath(), g.roundRect(w * x - 28, h * 0.6, 56, h * 0.16, 9), g.fill(), box(g, '#15171a', w * x - 23, h * 0.63, 46, h * 0.08); for (const d of [-26, 26]) (g.fillStyle = '#0d0d0e'), g.beginPath(), g.arc(w * x + d, h * 0.9, 9, 0, 7), g.fill(); }
}
const stood = (text, back, col, size) => (g, w, h) => { ground(g, w, h, back); [...text].forEach((c, k, l) => says(g, c, w / 2, h * 0.02 + (h * 0.96 * (k + 0.5)) / l.length, w, 'plain', size, col)); };
const garage = {
  name: 'solonos-asklipiou garage', at: AT, seed: 9645, levels: 5, gf: 4.4, fh: 2.45, back: 0, first: 9, paint: CEMENT,
  ring: [[31.5, -0.2, 2], [33, 2, 2], [38.3, -1.3, 2], [38.9, 0, 2], [61.2, -5.2, 2], [65.5, -0.8, 2], [69.4, -2.8, 0], [76.5, 7.8, 2], [68, 12.6, 2], [65.1, 7.3, 2], [55.3, 12.8, 2], [53.5, 18.9, 2], [44.2, 22.2, 0], [25.2, 31.3, 1], [20.5, 24, 0], [37.4, 12.9, 0], [30.5, 4.5, 0], [28, 6.5, 0], [20.2, 11.6, 0], [16.7, 6.1, 0], [18.9, 4.7, 0], [12.5, -5.2, 1], [22.4, -11.5, 0]],
  frames: { A: { wall: 21 }, S: { wall: 13 }, in: { wall: 21, from: [0.6, -3.5], to: [11.1, -3.5] }, flag: { wall: 21, from: [0.42, 1.5], to: [0.42, 0.15] }, far: { wall: 21, from: [0.3, 0.15], to: [0.3, 1.5] } },
  storeys: { 13: [[8.68, 'blind', { tint: 0xdadbd9 }]], 21: [[11.73, 'blind']] },
  plain: [['A', 0, null, 3.6, 4.4, 0, CEMENT], ['A', 0, 0.6, -0.8, 3.6, 0, 0x4a4542], ['A', 11.1, null, -0.8, 3.6, 0, CEMENT], ['in', 0, null, -0.8, 3.7, 0, 0x2b2422], ['S', 0, null, -0.8, 4.4, 0, 0xdadbd9]],
  panes: [...row(4, (k) => { const y = 4.4 + 2.45 * k; return [['A', 0.1, 1.4, y + 0.85, y + 1.95, 0.04, PANES, 0, 1, k + 1], ['A', 2.4, 7.8, y + 0.85, y + 1.95, 0.04, PANES, 0, 3, k + 1], ['A', 9.1, 10.5, y + 0.85, y + 1.95, 0.04, PANES, 0, 1, k + 1], ['S', 1, 7.7, y, y + 2.45, 0.03, STRIP, 0, 2, k + 1]]; }).flat()],
  boxes: [
    ['A', -0.05, 11.7, 3.75, 4.02, 0, 0.55, 0xa9adaf], ...row(4, (k) => ['A', 0.1, 10.6, 5.65 + 2.45 * k, 5.73 + 2.45 * k, 0, 0.12, 0xb1b5b7]), ['A', 10.8, 11.1, 4.6, 13.6, 0.02, 0.32, 0xb9bcbd], ['A', 11.05, 11.7, -0.8, 4.4, 0, 0.1, 0xb9aea2],
    ['A', 0.32, 0.4, 5.6, 11.8, 0.1, 1.55, 0x2f5f66], ['S', 0, 0.5, -0.8, 14.4, 0, 0.3, 0xe3e4e2], ['S', 8.18, 8.68, -0.8, 14.4, 0, 0.3, 0xe3e4e2], ['S', 0.5, 8.18, 3.6, 5, 0, 0.3, 0xe3e4e2], ['S', 0.6, 8.1, -0.4, 3.5, 0, 0.06, 0x3a3a8c], ...row(16, (k) => ['S', 0.7 + 0.47 * k, 0.76 + 0.47 * k, -0.4, 3.5, 0.06, 0.12, 0x5a5ab0]),
    ['A', 8.4, 9.2, 4.03, 4.75, 0.1, 0.5, 0xd5d6d2], ['A', 9.35, 10.2, 4.03, 4.95, 0.1, 0.5, 0xd5d6d2],
  ],
  floors: [['A', [[0.6, 0], [11.1, 0], [11.1, -3.55], [0.6, -3.55]], 3.64, false, 0x5d524c]],
  boards: [['in', 0.05, 10.45, 0, 3.6, 0.04, 'hall', 0.35], ['A', 0.4, 8.2, 4.05, 4.85, 0.5, 'name', 0.2], ['S', 1.2, 7.5, 3.95, 4.65, 0.33, 'name'], ['A', 0.02, 0.58, 0, 3.3, 0.04, 'post', 0.3], ['flag', 0.05, 1.3, 5.7, 11.7, 0.04, 'parking', 0.3], ['far', 0.05, 1.3, 5.7, 11.7, 0.04, 'parking', 0.3]],
  pictures: { hall: [480, 166, hall], name: [470, 50, (g, w, h) => (ground(g, w, h, '#a3a7aa'), says(g, 'ΓΚΑΡΑΖ  ΓΕΠΑ', w / 2, h * 0.54, w * 0.94, 'fat', h * 0.92, VIOLET))], post: [45, 250, stood('PARKING', '#17181a', '#ecebe6', 28)], parking: [75, 360, stood('PARKING', '#d9e4e2', '#2f7f86', 50)] },
  glows: [['A', 5.8, -1, 4.5, 2.4, 2.4, 2]],
};
const WINE = 0x5a1c2c, SNOW = 0xe2e1dc;
const wine = {
  name: 'solonos-asklipiou wine', at: AT, seed: 21265, levels: 6, gf: 4.6, fh: 2.95, back: 0, first: 9, paint: SNOW,
  ring: [[-28.4, -9.8, 2], [-20.7, 2.1, 1], [-29.1, 7.5, 0], [-36.8, -4.5, 2]], frames: { A: { wall: 1 }, in: { wall: 1, from: [0, -1.8], to: [9.99, -1.8] } }, storeys: { 1: [[9.99, 'blind']] },
  plain: [['A', 0, null, 3.7, 4.6, 0, SNOW], ['in', 0, null, -0.8, 3.8, 0, 0x34322f]],
  panes: [...row(5, (k) => ['A', 0.2, 9.2, 4.6 + 2.95 * k, 7.55 + 2.95 * k, 0.03, STRIP, 0, 3, k + 1]), ['in', 0.4, 8.8, 0, 3.4, 0.04, BIG, BOOKS, 3]],
  boxes: [
    ...row(5, (k) => ['A', 0.2, 9.2, 6.75 + 2.95 * k, 7.5 + 2.95 * k, 0, 0.09, WINE]), ...row(5, (k) => ['A', 0.2, 9.2, 4.62 + 2.95 * k, 5.02 + 2.95 * k, 0, 0.09, WINE]), ...row(9, (k) => ['A', 0.2 + 1.115 * k, 0.28 + 1.115 * k, 4.6, 19.3, 0, 0.16, SNOW]), ...row(6, (k) => ['A', 0.2, 9.2, 4.5 + 2.95 * k, 4.62 + 2.95 * k, 0, 0.16, SNOW]),
    ['A', 9.2, 9.99, -0.8, 19.9, 0, 0.35, SNOW], ['A', 0, 0.2, 4.4, 19.9, 0, 0.35, SNOW], ['A', 0, 0.6, -0.8, 3.72, -0.7, 0, SNOW], ['A', 4.7, 5.2, -0.8, 3.72, -0.7, 0, SNOW],
  ],
  floors: [['A', [[0, 0], [9.99, 0], [9.99, -1.85], [0, -1.85]], 3.71, false, 0x8d8a84]], boards: [], pictures: {},
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_23': { 23403: pharmacy }, '18_24': { 21264: glassHouse, 9639: offices, 9645: garage, 21265: wine } };
