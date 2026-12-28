// Φιλελλήνων with Νίκης, before the Anglican church. Measured on Mapillary 119178860754542, 1275500322984160, 1048256972442324, 1964207510435259, 171055018681552, 3534749466649253, 795615168070163, 375498784592088, 684009182837391, 1329446160899463 (April 2022) and 1065440187340575, 701627741192755, 330263099083086 (March 2022).
// The church is built up from boxes: with the map's style for churches the game draws nothing of what hangs on the walls.
import { BIG, OFFICE, ground, says } from './draw.js';

const AT = [-117, 341];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const times = (n, f) => Array.from({ length: n }, (_, k) => f(k));

const slats = (g, x, y, w, h, col, dark) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let k = y + 3; k < y + h; k += 7) g.fillRect(x, k, w, 2.5); };
const shutter = (g, w, h) => { slats(g, 0, 0, w, h, '#8d8880', '#6b665f'); (g.fillStyle = '#5b5751'), g.fillRect(0, 0, 4, h), g.fillRect(w - 4, 0, 4, h); };
const travel = (g, w, h) => { ground(g, w, h, '#1d4f9c'); for (const x of [0.17, 0.5, 0.83]) says(g, 'MOUZENIDIS', w * x, h * 0.42, w * 0.22, 'plain', h * 0.5, '#f1f4f8'), says(g, 'TRAVEL', w * x, h * 0.8, w * 0.1, 'plain', h * 0.24, '#7fc3e8'); };
const estate = (g, w, h) => { ground(g, w, h, '#b9b4ab'); (g.fillStyle = '#b3202c'), g.beginPath(), g.moveTo(0, 0), g.lineTo(w * 0.72, 0), g.lineTo(w * 0.8, h), g.lineTo(0, h), g.fill(); says(g, 'REAL ESTATE', w * 0.24, h * 0.32, w * 0.4, 'plain', h * 0.34, '#fff'), says(g, 'IN GREECE & CYPRUS', w * 0.24, h * 0.7, w * 0.42, 'plain', h * 0.28, '#fff'); };

const stones = (g, w, h, m, seed) => {
  ground(g, w, h, '#a3998a'); const r = dice(seed);
  for (let y = 0; y < h; y += m * 0.34) for (let x = -r() * m * 0.5; x < w;) { const a = m * (0.35 + 0.45 * r()); (g.fillStyle = ['#c9bfae', '#bdb2a0', '#d3cab9', '#b3a896', '#c4b8a2'][Math.floor(r() * 5)]), g.fillRect(x + 1, y + 1, a - 2, m * 0.34 - 2), (x += a); }
};
const lancet = (g, x, top, a, foot, col) => { g.beginPath(), g.moveTo(x, foot), g.lineTo(x, top + a), g.quadraticCurveTo(x + a * 0.05, top + a * 0.35, x + a / 2, top), g.quadraticCurveTo(x + a * 0.95, top + a * 0.35, x + a, top + a), g.lineTo(x + a, foot), g.closePath(), (g.fillStyle = col), g.fill(); };
const leaded = (g, x, top, a, foot, m, n) => {
  lancet(g, x - m * 0.28, top - m * 0.34, a + m * 0.56, foot + m * 0.2, '#b58d66'), lancet(g, x, top, a, foot, '#262d33');
  (g.fillStyle = '#8b7d6c'); for (let k = 1; k < n; k++) g.fillRect(x + (a * k) / n - m * 0.05, top + a * 0.45, m * 0.1, foot - top - a * 0.45);
  (g.fillStyle = 'rgba(150,165,170,.25)'); for (let y = top + a; y < foot; y += m * 0.4) g.fillRect(x, y, a, 1.5);
};
function westFront(g, w, h) {
  const m = w / 7.4, Y = (y) => h - y * m; stones(g, w, h, m, 7);
  leaded(g, w / 2 - m * 1.05, Y(10.2), m * 2.1, Y(5.7), m, 3);
  lancet(g, w / 2 - m * 1.5, Y(4.9), m * 3, h, '#b58d66'), lancet(g, w / 2 - m * 1.1, Y(4.3), m * 2.2, h, '#3a2a20');
  (g.fillStyle = '#1a1512'), g.fillRect(w / 2 - 1.5, Y(3.2), 3, h);
}
const belfry = (g, w, h) => { stones(g, w, h, w / 2.25, 13), lancet(g, w * 0.29, h * 0.1, w * 0.42, h * 0.9, '#7f97ad'); (g.fillStyle = '#3b352b'), g.beginPath(), g.moveTo(w * 0.38, h * 0.72), g.quadraticCurveTo(w * 0.43, h * 0.38, w / 2, h * 0.36), g.quadraticCurveTo(w * 0.57, h * 0.38, w * 0.62, h * 0.72), g.fill(); };
const armFront = (g, w, h) => { const m = w / 7.65; stones(g, w, h, m, 23); leaded(g, w / 2 - m * 0.6, m * 0.9, m * 1.2, h - m * 2, m, 2); };
const rubble = (g, w, h) => stones(g, w, h, w / 3.95, 41);

const WHITE = 0xe6e3dc, SOFFIT = 0xc4c0b8, IRON = 0x3d4440, STONE = 0xbfb5a4;
const rows = times(5, (k) => 5.4 + 2.95 * k);
const cooler = (f, u, k) => [f, u, u + 0.8, rows[k] + 0.3, rows[k] + 0.85, 0.03, 0.4, 0xcfcdc6];

const white = {
  name: 'filellinon-nikis white', at: AT, seed: 25698, levels: 6, gf: 5.4, fh: 2.95, back: 0, first: 9, paint: WHITE, slab: [0.2, WHITE],
  ring: [[-42.9, 5.8, 2], [-43.7, 0.7, 2], [-34.3, -1.4, 2], [-31.8, -4.7, 0], [-28.3, -2.7, 0], [-22.1, -12.1, 1], [-13.9, -6.2, 1], [-15.7, -3.5, 1], [-12.2, -1.3, 1], [-22.5, 14.5, 1], [-35.5, 17.6, 0], [-38.2, 5, 0]],
  frames: {
    N: { wall: 5 }, J: { wall: 6 }, K: { wall: 7 }, F: { wall: 8 }, S: { wall: 9 },
    A: { wall: 8, from: [0, -3], to: [16, -3] }, E: { wall: 8, from: [16, -3], to: [19.1, -5.93] }, B: { wall: 8, from: [19.1, -5.93], to: [19.5, -14.3] },
    endA: { wall: 8, from: [0, 0], to: [0, -3] }, endB: { wall: 8, from: [19.5, -14.3], to: [22.5, -14.2] },
  },
  storeys: { 5: [[10.12, 'blind']], 6: [[3.3, 'blind']], 7: [[4.1, 'blind']], 8: [[18.85, 'blind']], 9: [[13.35, 'blind']] },
  plain: [['S', 0, null, -0.8, 5.4, 0, WHITE], ['A', 0, null, -0.8, 5.4, 0, 0xcbc6bc], ['E', 0, null, -0.8, 5.4, 0, 0x8b867d], ['B', 0, null, -0.8, 5.4, 0, 0xb9b3a8], ['endA', 0, null, -0.8, 5.4, 0, WHITE], ['endB', 0, null, -0.8, 5.4, 0, 0xc9c4ba]],
  panes: [
    ...rows.flatMap((y, k) => [['F', 0.9, 18, y + 0.95, y + 2.6, 0.04, BIG, OFFICE, 10, k + 1], ['N', 0.6, 9.5, y + 0.95, y + 2.6, 0.04, BIG, OFFICE, 6, k + 1], ['K', 0.7, 1.9, y + 0.95, y + 2.5, 0.04, BIG, OFFICE, 1, k + 1], ['S', 1, 12.4, y + 0.95, y + 2.6, 0.04, BIG, OFFICE, 6, k + 1]]),
    ['E', 0.4, 3.9, 0.05, 3.2, 0.05, BIG, OFFICE, 2], ['A', 6.3, 8.6, 0.05, 3, 0.05, BIG, OFFICE],
  ],
  boxes: [
    ...times(6, (k) => ['F', 0.7 + 3.42 * k, 0.95 + 3.42 * k, 5.4, 20.1, 0, 0.14, WHITE]), ...times(4, (k) => ['N', 0.45 + 2.97 * k, 0.7 + 2.97 * k, 5.4, 20.1, 0, 0.14, WHITE]),
    ['F', 0, 18.85, 4.95, 5.6, -0.3, 0.3, WHITE], ['N', 0, 10.1, 4.95, 5.6, -0.3, 0.3, 0xd2cdc3], ['K', 0, 4.1, 4.95, 5.6, -0.3, 0.05, WHITE], ['J', 0, 3.3, 4.95, 5.6, -0.3, 0.05, WHITE],
    ...[[0.3, 1.3], [7.95, 8.65], [11.5, 12.1], [17.9, 18.8]].map(([a, z]) => ['F', a, z, -0.8, 4.95, -0.8, 0, WHITE]), ...[[0.1, 1], [9.2, 10]].map(([a, z]) => ['N', a, z, -0.8, 4.95, -0.8, 0, 0xcfcabf]),
    ['F', 0, 18.85, 20.1, 20.5, -0.2, 0.12, WHITE], ['N', 0, 10.1, 20.1, 20.5, -0.2, 0.12, WHITE],
    ...[[1.2, 3], [2.9, 3], [4.6, 3], [11.6, 3], [12.9, 3], [1, 1], [6.4, 1], [8.2, 1], [9.6, 1], [12, 1], [16.4, 1]].map(([u, k]) => cooler('F', u, k)), ...[[1, 1], [4, 1], [7.6, 1], [3.8, 3]].map(([u, k]) => cooler('N', u, k)),
  ],
  floors: [['F', [[0, 0], [18.85, 0], [18.85, -3], [0, -3]], 5.38, false, SOFFIT], ['F', [[16, -3], [18.83, -3], [18.8, -4.13], [19.1, -5.93]], 5.38, false, SOFFIT], ['F', [[18.8, -4.13], [22.04, -4.1], [22.5, -14.2], [19.5, -14.3], [19.1, -5.93]], 5.38, false, SOFFIT]],
  rails: [
    ['F', 1, 17.5, 0, 0.95, 2.8, 'bars', IRON], ['N', 0.5, 4.5, 0, 0.95, 2.6, 'bars', IRON],
  ],
  boards: [
    ...[[0.5, 3], [3.1, 5.7], [8.9, 11.2], [11.3, 13.6], [13.7, 15.9]].map(([a, z]) => ['A', a, z, 0, 4.1, 0.05, 'shutter']), ...[[0.5, 3], [3.1, 5.6], [5.7, 8.2]].map(([a, z]) => ['B', a, z, 0, 4.1, 0.05, 'shutter']),
    ['A', 8.9, 15.9, 2.95, 3.4, 0.12, 'travel', 0.1], ['B', 0.5, 8.2, 2.95, 3.4, 0.12, 'travel', 0.1], ['A', 0.5, 5.7, 2.95, 3.4, 0.12, 'estate', 0.1],
  ],
  pictures: { shutter: [150, 246, shutter], travel: [700, 45, travel], estate: [520, 45, estate] },
  street: [
    ['orange', 'F', 6.9, 1.9, 1.2], ['orange', 'F', 17.4, 1.9, 1.2], ['orange', 'N', 9.4, 1.9, 1.1],
  ],
};

const CONCRETE = 0xdedad0, SHADE = 0xaaa59b, EARTH = 0xb7ab98;
const decks = times(5, (k) => 4.6 + 2.65 * k);
const crate = (f, a, z, n) => [...times(n + 1, (k) => [f, a + ((z - a) * k) / n - 0.07, a + ((z - a) * k) / n + 0.07, 4.9, 17, 0, 0.7, CONCRETE]), ...decks.slice(1).map((y) => [f, a, z, y - 0.12, y + 0.12, 0, 0.66, CONCRETE])];
function snacks(g, w, h) {
  ground(g, w, h, '#1b1512'); (g.fillStyle = '#8e1f1c'), g.fillRect(0, h * 0.12, w, h * 0.13), g.fillRect(0, h * 0.72, w, h * 0.16); const r = dice(31);
  for (let k = 0; k < 70; k++) (g.fillStyle = ['#c23a2c', '#d9a23b', '#d8d2c4', '#3f7a58', '#4a78a8'][k % 5]), g.fillRect(w * r(), h * (0.3 + 0.12 * (k % 3)), 12, 14);
  (g.fillStyle = '#f0d9a0'); for (let k = 0; k < 6; k++) g.fillRect(w * (0.05 + 0.16 * k), h * 0.16, w * 0.1, h * 0.04);
}
const menus = (g, w, h) => { ground(g, w, h, '#e4dfd2'); const r = dice(5); for (let k = 0; k < 8; k++) (g.fillStyle = ['#a8583a', '#6d8a4a', '#c79a4a'][k % 3]), g.fillRect(w * (0.08 + 0.46 * (k % 2)), h * (0.06 + 0.23 * (k >> 1)), w * 0.36, h * 0.13 + r() * 4); };
const scrawl = (g, w, h) => { ground(g, w, h, '#c9c3b8'); const r = dice(9); for (const [col, y] of [['#b8323c', 0.3], ['#4a3f9c', 0.66]]) { (g.strokeStyle = col), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * 0.1, h * y); for (let k = 1; k < 13; k++) g.quadraticCurveTo(w * r(), h * (y - 0.14 + 0.28 * r()), w * (0.1 + 0.065 * k), h * (y - 0.1 + 0.2 * r())); g.stroke(); } };
const hellas = (g, w, h) => { ground(g, w, h, '#f2f4f6'); (g.fillStyle = '#1f55a5'); for (let k = 0; k < 9; k += 2) g.fillRect(0, (h * k) / 9, w, h / 9); g.fillRect(0, 0, (h * 5) / 9, (h * 5) / 9), (g.fillStyle = '#f2f4f6'), g.fillRect((h * 2) / 9, 0, h / 9, (h * 5) / 9), g.fillRect(0, (h * 2) / 9, (h * 5) / 9, h / 9); };
const europe = (g, w, h) => { ground(g, w, h, '#1f3f94'); (g.fillStyle = '#f3cf3a'); for (let k = 0; k < 12; k++) g.beginPath(), g.arc(w / 2 + h * 0.3 * Math.sin((k * Math.PI) / 6), h / 2 - h * 0.3 * Math.cos((k * Math.PI) / 6), h * 0.05, 0, 7), g.fill(); };

const fins = {
  name: 'filellinon-nikis fins', at: AT, seed: 1824, levels: 6, gf: 4.6, fh: 2.65, back: 0, first: 9, paint: CONCRETE, slab: [0.2, CONCRETE],
  ring: [[2.1, -39.4, 1], [3, -36.3, 2], [5.7, -35.7, 1], [3.5, -22.4, 1], [-3.7, -11.8, 1], [-21.9, -23.4, 1], [-23.7, -32.5, 2]],
  frames: {
    R: { wall: 0 }, P: { wall: 2 }, C: { wall: 3 }, M: { wall: 4 }, W: { wall: 5 },
    inC: { wall: 3, from: [3, -4], to: [13.06, -4] }, inM: { wall: 3, from: [2.4, -21.65], to: [3, -4] }, inP: { wall: 3, from: [13.06, -4], to: [23.64, -8.86] },
    endM: { wall: 3, from: [-0.6, -21.65], to: [2.4, -21.65] }, endP: { wall: 3, from: [23.64, -8.86], to: [25.1, -5.68] },
  },
  storeys: { 0: [[3.18, 'blind']], 2: [[13.57, 'blind']], 3: [[12.77, 'blind']], 4: [[21.64, 'blind']], 5: [[9.21, 'blind']] },
  plain: [['R', 0, null, -0.8, 4.6, 0, EARTH], ['W', 0, null, -0.8, 4.6, 0, EARTH], ['inC', 0, null, -0.8, 4.6, 0, SHADE], ['inM', 0, null, -0.8, 4.6, 0, EARTH], ['inP', 0, null, -0.8, 4.6, 0, 0x5d564e], ['endM', 0, null, -0.8, 4.6, 0, EARTH], ['endP', 0, null, -0.8, 4.6, 0, SHADE]],
  panes: [
    ...decks.flatMap((y, k) => [['C', 1.4, 11.4, y + 0.3, y + 2.4, 0.04, BIG, OFFICE, 8, k + 1], ['M', 9, 21.2, y + 0.3, y + 2.4, 0.04, BIG, OFFICE, 10, k + 1], ['M', 0.6, 8.2, y + 1, y + 2.3, 0.04, BIG, OFFICE, 5, k + 1], ['P', 0.8, 13.2, y + 1.1, y + 2.3, 0.04, BIG, OFFICE, 9, k + 1], ['W', 0.8, 8.4, y + 1, y + 2.3, 0.04, BIG, OFFICE, 5, k + 1]]),
    ['inC', 1.6, 5.4, 0.05, 2.7, 0.06, BIG, OFFICE, 2],
  ],
  boxes: [
    ...crate('C', 1.4, 11.4, 8), ...crate('M', 9, 21.2, 10),
    ['C', 0, 12.77, 3.5, 4.9, -0.3, 1, 0xe9e6de], ['M', 8.6, 21.64, 3.5, 4.9, -0.3, 1, 0xe9e6de], ['M', 0, 8.6, 3.9, 4.9, -0.3, 0.3, CONCRETE], ['P', 0, 13.57, 3.8, 4.9, -0.3, 0.4, CONCRETE],
    ...decks.slice(1).flatMap((y) => [['P', 0.4, 13.57, y - 0.25, y + 0.95, 0, 0.5, CONCRETE], ['M', 0, 8.6, y - 0.25, y + 0.85, 0, 0.4, CONCRETE]]),
    ['C', -0.3, 12.77, 17, 18.1, -0.2, 1.5, 0xe9e6de], ['M', 8.6, 21.9, 17.02, 18.08, -0.2, 1.45, 0xe9e6de], ['P', 0, 13.57, 17.4, 18, -0.2, 0.5, CONCRETE],
    // The roof garden that hangs over the edge.
    ...[[1, 3.4, 0.7], [3.4, 4.6, 1.1], [7.6, 9.2, 0.6], [9.2, 10.8, 1]].map(([a, z, y]) => ['C', a, z, 18.1, 18.1 + y, 0.2, 1.1, 0x5f7040]),
    ['C', 0.4, 1.2, -0.8, 3.5, -0.9, 0, 0xd8d3c8], ['C', 11, 12, -0.8, 3.5, -0.9, 0, 0xd8d3c8], ['M', 14.6, 15.6, -0.8, 3.5, -0.9, 0, 0xd8d3c8], ['M', 7, 8, -0.8, 3.9, -0.9, 0, EARTH], ['P', 0.6, 1.7, -0.8, 3.8, -0.9, 0, 0xc9c3b8], ['P', 12.6, 13.4, -0.8, 3.8, -0.9, 0, SHADE],
  ],
  floors: [['C', [[0, 0], [12.77, 0], [13.06, -4], [0, -4]], 4.58, false, SOFFIT], ['C', [[0, -4], [3, -4], [2.4, -21.65], [-0.6, -21.65]], 4.58, false, SOFFIT], ['C', [[12.77, 0], [25.1, -5.68], [23.64, -8.86], [13.06, -4]], 4.58, false, 0x8a857c]],
  rails: [['C', 0.5, 11.5, 0, 0.95, 1.7, 'bars', IRON], ['P', 1, 9.5, 0, 0.95, 1.7, 'bars', IRON]],
  boards: [
    ['inC', 0.1, 1.5, 0, 3.4, 0.06, 'shutter'], ['inC', 5.5, 8.1, 0, 3.4, 0.06, 'shutter'], ...[[2, 4.4], [8.4, 10], [12.2, 14.4]].map(([a, z]) => ['inM', a, z, 0, 3.4, 0.06, 'shutter']),
    ['inP', 1.2, 7.4, 0, 3.4, 0.06, 'snacks', 0.45], ['P', 2.6, 3.3, 0.05, 1.5, 0.5, 'menus', 0, 0.3], ['P', 6.4, 7.1, 0.05, 1.5, 0.5, 'menus', 0, 0.3], ['P', 0.65, 1.65, 0.8, 2.6, 0.03, 'scrawl'],
    ['C', 5.2, 6.7, 5.6, 6.6, 1.3, 'hellas'], ['C', 8, 9.5, 5.6, 6.6, 1.3, 'europe'],
  ],
  pictures: { shutter: [150, 246, shutter], snacks: [620, 340, snacks], menus: [84, 174, menus], scrawl: [120, 216, scrawl], hellas: [135, 90, hellas], europe: [135, 90, europe] },
  street: [
    ['planter', 'C', 2.6, 0.5, 0], ['planter', 'C', 8.6, 0.5, 0], ...[4.2, 5.2, 6.2, 7.2].map((u) => ['bollard', 'C', u, 0.7]), ['fan', 'inM', 10.9, 1.2, 0.6], ['fan', 'inM', 15.2, 1.2, 0.6],
    ['orange', 'M', 7.7, 3.4, 1.2], ['orange', 'P', 5.2, 1.1, 1.2], ['bush', 'P', 3.6, 1.1, 0.5],
  ],
  glows: [['inP', 4.3, 1.4, 3.2, 4, 2.4, 1.4]],
};

const RUBBLE = 0xc9bfae, TILES = 0xa8644a;
/** A gable of courses, each as wide as the slope is at its foot: the coping stands a little above the tiles. */
const gable = (f, wide, foot, rise, n, o0, o1) => times(n, (k) => [f, (wide / 2) * (k / n), wide - (wide / 2) * (k / n), foot + (rise * k) / n, foot + (rise * (k + 1)) / n, o0, o1, RUBBLE]);
const church = {
  name: 'filellinon-nikis church', at: AT, seed: 15281, levels: 3, gf: 4.1, fh: 3.65, back: 0, first: 9, paint: RUBBLE, slab: [0.1, RUBBLE],
  // Only nave and chancel: the arms of the cross are lower, and a house has one height.
  ring: [[11, 11.1, 1], [15.3, 4.8, 2], [28.2, 13.6, 2], [27.55, 14.5, 2], [30.3, 16.4, 2], [27.25, 20.85, 2], [24.5, 19, 2], [23.9, 19.9, 2]],
  frames: {
    church: { wall: 0 }, ...Object.fromEntries(times(7, (k) => [`w${k + 1}`, { wall: k + 1 }])),
    south: { wall: 0, from: [11.7, -4.1], to: [11.7, -11.85] }, north: { wall: 0, from: [-4.1, -11.85], to: [-4.1, -4.1] }, armN: { wall: 0, from: [-4.1, -4.1], to: [0, -4.1] }, armS: { wall: 0, from: [7.65, -4.1], to: [11.7, -4.1] },
    ridgeN: { wall: 0, from: [3.82, -15.6], to: [3.82, 0] }, ridgeS: { wall: 0, from: [3.82, 0], to: [3.82, -15.6] }, ridgeW: { wall: 0, from: [-4.1, -7.97], to: [11.7, -7.97] }, ridgeE: { wall: 0, from: [11.7, -7.97], to: [-4.1, -7.97] },
  },
  storeys: Object.fromEntries([7.63, 15.6, 1.11, 3.34, 5.39, 3.32, 1.08, 15.62].map((long, k) => [k, [[long, 'blind']]])),
  plain: ['church', ...times(7, (k) => `w${k + 1}`)].map((f) => [f, 0, null, -0.8, 4.1, 0, RUBBLE]),
  panes: [],
  boxes: [
    ['church', -4.1, 0.05, -0.8, 7.9, -11.85, -4.1, RUBBLE], ['church', 7.6, 11.7, -0.8, 7.9, -11.85, -4.1, RUBBLE],
    ...gable('church', 7.63, 11.4, 3.5, 14, -0.45, 0), ...gable('church', 7.63, 11.4, 3.4, 10, -15.55, -15.2), ...gable('south', 7.75, 7.9, 2.2, 9, -0.4, 0), ...gable('north', 7.75, 7.9, 2.2, 9, -0.4, 0),
    // The opening of the belfry is painted: the map's own church still stands inside this one, and its tower would fill a real one.
    ['church', 2.65, 5, 14, 16.1, -0.9, 0.08, RUBBLE], ['church', 2.5, 5.15, 16.1, 16.35, -1, 0.16, RUBBLE],
    // The garden lies on a low wall to Φιλελλήνων, higher where the street falls away to the south.
    ['church', -6, 1.55, -0.6, 0.45, 5.85, 6.15, STONE], ['church', 3.95, 13.2, -0.6, 0.45, 5.85, 6.15, STONE], ['south', -10.1, 7.7, -0.6, 1.55, 1.35, 1.65, STONE], ['north', 0, 17.8, -0.6, 0.45, 1.85, 2.15, STONE],
    ...[1.55, 3.55].flatMap((u) => [['church', u, u + 0.4, -0.6, 2.7, 5.8, 6.2, 0xcabda8], ['church', u + 0.07, u + 0.33, 2.7, 3.1, 5.87, 6.13, 0xcabda8], ['church', u + 0.14, u + 0.26, 3.1, 3.45, 5.94, 6.06, 0xcabda8]]),
  ],
  // The awning is the one leaning surface there is, so the tiles are awnings hung from the ridge.
  cloths: [['ridgeN', 0.3, 15.2, 14.7, 4, 3.4, TILES], ['ridgeS', 0.4, 15.3, 14.7, 4, 3.4, TILES], ['ridgeW', 0.35, 15.45, 9.95, 4.1, 2.1, TILES], ['ridgeE', 0.35, 15.45, 9.95, 4.1, 2.1, TILES]],
  rails: [['church', -6, 1.55, 0.45, 1.5, 6, 'bars', 0x23282a], ['church', 3.95, 13.2, 0.45, 1.5, 6, 'bars', 0x23282a], ['south', -10.1, 7.7, 1.55, 1.4, 1.5, 'bars', 0x23282a], ['north', 0, 17.8, 0.45, 1.5, 2, 'bars', 0x23282a], ['church', -6, -3, 0, 0.95, 8.7, 'bars', IRON]],
  boards: [['church', 0.05, 7.58, 0, 11.2, 0.05, 'west'], ['church', 2.7, 4.95, 14.05, 16.1, 0.13, 'bell'], ['south', 0.05, 7.7, 0, 7.85, 0.05, 'arm'], ['north', 0.05, 7.7, 0, 7.85, 0.05, 'arm'], ['armN', 0.05, 4, 0, 7.85, 0.05, 'rubble'], ['armS', 0.1, 4, 0, 7.85, 0.05, 'rubble']],
  pictures: { west: [407, 605, westFront], arm: [410, 420, armFront], rubble: [212, 420, rubble], bell: [180, 164, belfry] },
  street: [
    ['clear', 'church', -10.3, 8.35, 2, 'tree'], ['clear', 'south', -1.5, 4.7, 2, 'tree'], ['orange', 'south', -1.5, 4.7, 1.3],
    ['palm', 'church', -0.4, 3, 0.8], ['palm', 'church', 6.6, 3, 0.8], ['cypress', 'church', 8.3, 8.7, 1.3], ['orange', 'church', -7, 8.7, 1.3], ['cypress', 'north', 10.2, 0.9, 1.1], ['cypress', 'north', 4.8, 1, 1],
    ['bush', 'church', 9.5, 4.3, 0.9], ['bush', 'church', 11.8, 4, 0.9], ...[0, 2.6, 5.2].map((u) => ['thicket', 'south', u, 0.7, 0.6]), ...[2, 7.5, 13].map((u) => ['thicket', 'north', u, 0.9, 0.6]),
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_28': { 25698: white, 1824: fins, 15281: church } };
