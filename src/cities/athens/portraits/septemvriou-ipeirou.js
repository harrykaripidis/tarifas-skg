// 3ης Σεπτεμβρίου with Ηπείρου. Measured on Mapillary 265754212816339, 997050334659107, 258055443516639 (July 2023), 1671480716636041, 1305189000380830, 712894793938378 (June 2023),
// and on 143748458344903, 377839817759037, 789391808857393, 749160033000299, 6726812874093446, 276307214715659, 666609524594326, 520573476117262, 3076401259277391 (April 2022) for what leaves hid later.
// The photographs put the corners a metre or two behind the map's walls: the fronts are stretched to the map's length, so that no gap opens to the neighbours.
import { BIG, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [-464, -1627];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const fade = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x + w * 0.5, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
const slats = (g, x, y, w, h, col, dark, step = 7) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let k = y + 2; k < y + h; k += step) g.fillRect(x, k, w, 2); };
/** Tags: strokes that look like writing and say nothing. */
const tags = (g, x, y, w, h, col, thick, seed, n = 5) => {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = g.lineJoin = 'round');
  for (let k = 0; k < n; k++) { const a = x + (w * (k + 0.1)) / n, b = w / n; g.beginPath(), g.moveTo(a, y + h * r()); for (let i = 0; i < 3; i++) g.quadraticCurveTo(a + b * r(), y + h * r(), a + b * r() * 1.1, y + h * r()); g.stroke(); }
};
/** Fat shapes of a sprayer, bent and hooked like letters; none of them is one, so that no word can come of them. */
const SHAPES = [[[0.1, 0.9], [0, 0.1], [0.6, 0], [0.4, 0.6], [1, 0.5], [0.8, 1]], [[0, 0.2], [0.7, 0], [0.2, 0.5], [1, 0.4], [0.5, 1], [0.1, 0.7]], [[0, 0.6], [0.3, 0], [0.5, 0.8], [0.9, 0.1], [1, 0.9], [0.3, 1]], [[0.9, 0.2], [0.3, 0], [0, 0.5], [0.8, 0.5], [0.4, 0.9], [1, 1]], [[0, 0], [0.5, 0.3], [0, 0.8], [0.6, 1], [1, 0.4], [0.6, 0.1]]];
const fat = (g, x, y, w, h, fill, edge, seed, n = 4) => {
  const r = dice(seed), b = w / n; g.lineCap = g.lineJoin = 'round';
  for (let k = 0; k < n; k++) {
    const a = x + b * (k + 0.12), q = SHAPES[(seed + k * 2) % 5].map(([p, o]) => [a + p * b * 0.8, y + h * (0.12 + 0.76 * o + 0.08 * (r() - 0.5))]);
    for (const [col, thick] of [[edge, 0.42], [fill, 0.29]]) { (g.strokeStyle = col), (g.lineWidth = Math.min(b, h) * thick), g.beginPath(), g.moveTo(...q[0]); for (let m = 1; m < 5; m++) g.quadraticCurveTo(...q[m], (q[m][0] + q[m + 1][0]) / 2, (q[m][1] + q[m + 1][1]) / 2); g.lineTo(...q[5]), g.stroke(); }
  }
};
const mezzanine = (g, w, h) => { ground(g, w, h, '#8d897f'); for (let k = 0; k < 3; k++) fade(g, (w * k) / 3 + 3, 4, w / 3 - 6, h - 8, '#4a4a49', '#29292b'); };
const shut = (g, w, h) => { ground(g, w, h, '#cfcac0'), slats(g, w * 0.1, h * 0.09, w * 0.8, h * 0.78, '#45484a', '#2c2e30', 6); };

const PINK = 0xd2c6b8, GREY = 0x9a9b9b;
/** The folded concrete between two rows of windows: lit in the middle, dark under the fold. */
const hood = (g, w, h) => {
  ground(g, w, h, '#d6cabc'); const tri = (pts, col) => { (g.fillStyle = col), g.beginPath(); pts.forEach(([x, y], k) => (k ? g.lineTo(w * x, h * y) : g.moveTo(w * x, h * y))); g.fill(); };
  tri([[0, 0.3], [0.5, 0.12], [1, 0.3], [1, 1], [0, 1]], '#b9ab9b'), tri([[0.5, 0.12], [0.2, 0.9], [0.8, 0.9]], '#a39687'), tri([[0, 0.3], [0.5, 0.12], [0.2, 0.9], [0, 1]], '#c4b6a5'), tri([[0, 0.9], [1, 0.9], [1, 1], [0, 1]], '#ddd1c3');
  tags(g, 0, h * 0.02, w, h * 0.12, 'rgba(90,75,62,.25)', 2, 9, 7);
};
const pinks = (g, w, h) => { ground(g, w, h, '#e8e2dc'); for (const x of [0.02, 0.51]) fade(g, w * x, h * 0.04, w * 0.47, h * 0.9, '#c2418f', '#a22e77'); (g.fillStyle = 'rgba(255,235,245,.6)'); for (const y of [0.4, 0.5]) g.fillRect(w * 0.62, h * y, w * 0.22, 3); };
const milky = (g, w, h) => { ground(g, w, h, '#b9bab4'); for (const x of [0.02, 0.51]) fade(g, w * x, h * 0.03, w * 0.47, h * 0.93, '#dfe3dc', '#bfc6bf'); (g.fillStyle = 'rgba(110,105,95,.35)'), g.fillRect(w * 0.3, h * 0.3, w * 0.4, 3), g.fillRect(w * 0.34, h * 0.44, w * 0.3, 3); };
const dim = (g, w, h) => { ground(g, w, h, '#8d8a84'); for (const x of [0.02, 0.51]) fade(g, w * x, h * 0.03, w * 0.47, h * 0.94, '#8f9189', '#5c5e58'); };
const poster = (g, w, h) => { ground(g, w, h, '#f1f0ec'), says(g, 'ΜΕΤΑΦΕΡΟΜΑΣΤΕ', w / 2, h * 0.17, w * 0.94, 'plain', h * 0.24, '#c1272d'), says(g, 'ΠΡΕΒΕΖΗΣ 50', w / 2, h * 0.47, w * 0.9, 'plain', h * 0.26, '#1d1d1f'), says(g, 'ΛΟΦΟΣ ΣΚΟΥΖΕ', w / 2, h * 0.76, w * 0.8, 'plain', h * 0.19, '#1d1d1f'); };
const oval = (g, w, h) => { ground(g, w, h, '#77797a'), (g.fillStyle = '#c9cac6'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.47, h * 0.42, 0, 0, 7), g.fill(), tags(g, w * 0.2, h * 0.35, w * 0.6, h * 0.3, '#8d8f8e', 2, 5, 6); };
const roll = (g, w, h) => slats(g, 0, 0, w, h, '#6b6964', '#4a4844');

const B1 = 3.2, B0 = 19.46 / 6;
const bays = [...[0, 1, 2, 3].map((k) => ['E', k * B1, B1]), ...[0, 1, 2, 3, 4, 5].map((k) => ['N', k * B0, B0])];
const office = {
  name: 'septemvriou-ipeirou office', at: AT, seed: 3836, levels: 5, gf: 6.9, fh: 3.3, back: 0, first: 9, paint: PINK, slab: [0.2, PINK],
  ring: [[-30.3, -1.5, 1], [-11.2, 2.2, 1], [-13.7, 14.8, 0], [-27.1, 12.2, 2], [-26.2, 8, 2], [-32, 6.9, 0]],
  frames: { N: { wall: 0 }, E: { wall: 1 } },
  storeys: { 0: [[19.46, 'blind']], 1: [[12.85, 'blind']], 3: [[4.26, 'blind']], 4: [[5.85, 'blind']] },
  plain: [['N', 0, null, -0.8, 6.9, 0, PINK], ['E', 0, null, -0.8, 6.9, 0, PINK]],
  panes: [
    ...bays.flatMap(([f, u, b], n) => [0, 1, 2, 3].filter((k) => !(f === 'E' && (k === 1 || k === 2)) && !(n === 4 && k === 2)).map((k) => [f, u + 0.42, u + b - 0.3, 7.75 + 3.3 * k, 9.4 + 3.3 * k, 0.04, BIG, OFFICE, 2])),
    ['E', 3.6, 6.1, 0.1, 2.55, 0.05, BIG, SMALL], ['E', 9.95, 12.45, 0.35, 2.55, 0.05, BIG, SMALL], ['N', 0.4, 2.95, 0.3, 2.55, 0.05, BIG, SMALL], ['N', 3.65, 6.2, 0.3, 2.55, 0.05, BIG, SMALL], ['N', 6.9, 9.4, 0.3, 2.55, 0.05, BIG, SMALL], ['N', 13.4, 15.9, 0, 3.6, 0.05, DOOR],
  ],
  boxes: [
    ...bays.flatMap(([f, u]) => [[f, u - (u ? 0.18 : 0), u + 0.3, -0.8, 20.6, 0, 0.3, PINK]]), ['E', 12.5, 12.95, -0.8, 20.6, 0, 0.3, PINK], ['N', 19.16, 19.46, -0.8, 20.6, 0, 0.3, PINK],
    ['E', 0.3, 12.5, 3.15, 4.15, 0, 0.16, 0xa9abab], ['E', 0.3, 12.5, 2.58, 3.12, 0, 0.12, 0x77797a], ['N', 0.3, 9.7, 3.15, 4.15, 0, 0.16, GREY], ['N', 0.3, 9.7, 2.58, 3.12, 0, 0.12, 0x6e7071], ['N', 9.7, 12.9, 3, 6, 0, 0.1, 0x77777a],
    ['N', 11.2, 11.7, 3.9, 5.2, 0.1, 0.35, 0x4d4d4c], ['N', 12.9, 19.2, 3.6, 4.1, 0, 0.12, 0x6d6c6a],
    ...[[0, 1], [1, 2], [3, 0], [5, 1], [6, 2], [7, 1], [7, 2], [9, 2], [9, 1], [4, 3], [8, 0]].map(([n, k]) => [bays[n][0], bays[n][1] + 1.35, bays[n][1] + 2.05, 7.72 + 3.3 * k, 8.27 + 3.3 * k, 0.05, 0.42, 0xd9d6cc]),
  ],
  boards: [
    ...bays.flatMap(([f, u, b]) => [6, 9.4, 12.7, 16, 19.3].map((y, k) => [f, u + 0.3, u + b - 0.18, y, y + (k ? 1.62 : 1.72), 0.62, 'septip hood', 0, 0.5])),
    ...[0, 1, 2, 3].flatMap((n) => [1, 2].map((k) => ['E', n * B1 + 0.42, n * B1 + 2.9, 7.75 + 3.3 * k, 9.4 + 3.3 * k, 0.05, 'septip pinks'])), ['N', B0 * 0 + 0.42, B0 * 0 + 1.7, 14.35, 16, 0.07, 'septip pinks'],
    ...[0, 1, 2, 3].map((n) => ['E', n * B1 + 0.42, n * B1 + 2.9, 4.2, 5.95, 0.05, n === 2 ? 'septip dim' : 'septip milky']), ...[0, 1, 2, 4, 5].map((n) => ['N', n * B0 + 0.42, n * B0 + 2.95, 4.2, 5.95, 0.05, 'septip dim']),
    ['E', 0.42, 2.9, 0.25, 2.55, 0.06, 'septip milky'], ['E', 6.85, 9.35, 0.25, 2.55, 0.06, 'septip milky'], ['E', 10.4, 12, 1.65, 2.5, 0.1, 'septip poster'], ['N', 7.2, 8.8, 1.65, 2.5, 0.1, 'septip poster'], ['E', 4.4, 5.4, 2.63, 3.07, 0.14, 'septip oval'],
    ['N', 10.05, 12.7, 0, 2.95, 0.06, 'septip roll'], ['N', 16.6, 19.1, 0, 3.55, 0.06, 'septip roll'],
  ],
  pictures: { 'septip hood': [270, 140, hood], 'septip pinks': [240, 150, pinks], 'septip milky': [240, 210, milky], 'septip dim': [200, 140, dim], 'septip poster': [220, 116, poster], 'septip oval': [110, 48, oval], 'septip roll': [160, 190, roll] },
  street: [...[2.3, 4.8, 7.8, 10.4].map((u) => ['bollard', 'E', u, 3.3]), ...[3, 6.2, 9.6, 13, 16.4].map((u) => ['bollard', 'N', u, 3])],
};

const SKY = 0x82b4c4, CREAM = 0xcfc8b8, FIRE = '#d1481f';
const shutterA = (g, w, h) => { slats(g, 0, 0, w, h, '#a9aaa6', '#868783'), fat(g, w * 0.05, h * 0.12, w * 0.86, h * 0.62, '#b9bdb6', '#5a5d5c', 21, 4), tags(g, w * 0.04, h * 0.82, w * 0.8, h * 0.1, '#1d1d1f', 4, 8, 9), tags(g, w * 0.04, h * 0.02, w * 0.9, h * 0.08, '#2a2a2c', 3, 12, 9); };
const shutterB = (g, w, h) => { slats(g, 0, 0, w, h, '#b4b7b2', '#8d908b'), (g.fillStyle = '#25282a'), g.fillRect(0, h * 0.1, w, h * 0.72), fat(g, w * 0.03, h * 0.14, w * 0.92, h * 0.64, '#6ea58a', '#e4e8e2', 33, 4), tags(g, w * 0.05, h * 0.88, w * 0.85, h * 0.09, '#1d1d1f', 4, 18, 11); };
const bubbles = (g, w, h) => { slats(g, 0, 0, w, h, '#b9b7b2', '#9b9994'), (g.fillStyle = '#2f5f9c'), g.beginPath(), g.moveTo(0, h * 0.05), g.quadraticCurveTo(w * 0.5, h * 0.12, w, 0), g.lineTo(w, h * 0.8), g.lineTo(0, h * 0.75), g.fill(), fat(g, w * 0.03, h * 0.1, w * 0.92, h * 0.78, '#e4e2dd', '#17181a', 41, 4); };
const teal = (g, w, h) => { ground(g, w, h, '#5f8f88'), fade(g, 5, 5, w - 10, h - 10, '#8fc0b6', '#6fa39a'), (g.fillStyle = '#50736e'), g.fillRect(w * 0.62, 0, 5, h), tags(g, w * 0.14, h * 0.22, w * 0.3, h * 0.12, '#39457c', 3, 7, 6), tags(g, w * 0.42, h * 0.42, w * 0.26, h * 0.08, '#c0392f', 3, 15, 7), tags(g, w * 0.7, h * 0.35, w * 0.25, h * 0.14, '#7a4a8c', 3, 29, 4); };
const pale = (g, w, h) => { ground(g, w, h, '#c3c8c2'), fade(g, w * 0.03, h * 0.04, w * 0.35, h * 0.92, '#a9b7b0', '#8b9a93'), (g.fillStyle = '#3a3f40'), g.fillRect(w * 0.44, h * 0.06, w * 0.52, h * 0.12), fade(g, w * 0.44, h * 0.22, w * 0.52, h * 0.7, '#b3c0b8', '#93a39b'), tags(g, w * 0.5, h * 0.3, w * 0.3, h * 0.14, '#4d5a55', 3, 9, 4), tags(g, w * 0.62, h * 0.72, w * 0.3, h * 0.14, '#6a3f86', 4, 6, 4); };
const pier = (g, w, h) => { ground(g, w, h, '#bdb6a6'); for (let k = 0; k < 6; k++) tags(g, w * 0.1, h * (0.05 + 0.155 * k), w * 0.75, h * 0.1, ['#1b1b1d', '#b3302b', '#1b1b1d'][k % 3], 3, 30 + k, 3); };
const bills = (g, w, h) => { ground(g, w, h, FIRE); const r = dice(3); for (let k = 0; k < 12; k++) (g.fillStyle = ['#e9e4da', '#d8cfc4', '#c8372d'][k % 3]), g.fillRect(w * (0.08 + 0.45 * r()), h * (0.15 + 0.65 * r()), w * 0.36, h * 0.07); tags(g, w * 0.1, h * 0.6, w * 0.8, h * 0.3, '#ddd8d0', 3, 11, 3); };
const fascia = (g, w, h) => { ground(g, w, h, FIRE), tags(g, w * 0.32, h * 0.2, w * 0.4, h * 0.6, '#ece6de', 5, 27, 6); };
/** The hoarding of the building site: ribbed sheet on a yellow foot. */
const sheet = (g, w, h) => {
  ground(g, w, h, '#c3c9cb'); (g.fillStyle = '#a4adb1'); for (let x = 0; x < w; x += 11) g.fillRect(x, 0, 3, h);
  (g.fillStyle = '#4f93b0'), g.fillRect(w * 0.7, 0, w * 0.16, h), fat(g, w * 0.03, h * 0.3, w * 0.36, h * 0.55, '#8fb7b0', '#26292c', 51, 4), fat(g, w * 0.46, h * 0.38, w * 0.22, h * 0.45, '#c46a8c', '#ecebe6', 63, 3), tags(g, w * 0.7, h * 0.3, w * 0.28, h * 0.5, '#1f2224', 5, 71, 5);
};
const up = [0, 1, 2, 3, 4].map((k) => 4.6 + 2.95 * k);
const blue = {
  name: 'septemvriou-ipeirou blue', at: AT, seed: 25900, levels: 6, gf: 4.6, fh: 2.95, back: 0, first: 1, worn: { S: 0.3, W: 0.3 }, paint: SKY, slab: [0.2, 0xd9d3c6],
  ring: [[21.8, -22.1, 0], [18.7, -5.3, 1], [9.9, -6.9, 1], [12.9, -23.7, 0]],
  frames: { S: { wall: 1 }, W: { wall: 2 }, L: { wall: 1, from: [20.6, 15], to: [0.2, 15] }, M: { wall: 1, from: [0.2, 15], to: [0.2, 19.6] } },
  flats: { rail: 'bars', iron: 0xd8d4ca, cloth: false },
  storeys: { 1: [[5.9, 'flats', { tint: 0xe2ddd0 }], [8.94, 'blind']], 2: [[1, 'blind'], [12.8, 'flats', { tint: 0xcdb877 }], [17.07, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.6, 0, CREAM], ['W', 0, null, -0.8, 4.6, 0, 0xbdb29c]],
  panes: [
    ...up.flatMap((y, k) => [['W', 13, 15.8, y, y + 2.93, 0.04, WINDOW, 0, 1, k + 1], ['S', 6.05, 8.8, y, y + 2.93, 0.04, WINDOW, 0, 1, k + 1]]),
    ['W', 4.75, 7.05, 0, 2.95, 0.05, DOOR],
  ],
  boxes: [
    ['W', 7.8, 17.07, 3.05, 3.2, 0, 0.55, 0x9b978d], ['S', 0, 8.3, 3.05, 3.2, 0, 0.55, 0x9b978d], ['W', 0.7, 3.85, 2.5, 3, 0, 0.12, 0x24609f], ['W', 11.8, 12.4, -0.8, 3.05, 0, 0.1, 0xb9402a], ['W', 12.4, 16.4, 2.62, 3.05, 0, 0.1, 0xd1481f],
    ['W', 16.45, 17.07, -0.8, 3.05, 0, 0.15, 0x8f8d86], ['S', 0, 0.6, -0.8, 3.05, 0, 0.15, 0x8f8d86], ['S', 0.6, 8.2, 2.62, 3.05, 0, 0.1, 0xd1481f], ['S', 3.6, 4.1, -0.8, 2.62, 0, 0.1, 0xd1481f], ['W', 1.1, 2, 3.5, 4.1, 0, 0.4, 0xd6d2c8],
    ['W', -0.1, 17.9, 19.35, 19.6, 0, 1, 0xd9d6cc], ['S', 0, 8.94, 19.36, 19.59, 0, 0.98, 0xd9d6cc],
    ['L', 0, 20.4, -0.4, 0.4, -0.35, 0.1, 0xc9a22a], ['M', 0, 4.6, -0.4, 0.4, -0.35, 0.1, 0xc9a22a], ['L', 0, 20.4, 0.4, 2.45, -0.06, 0, 0x8d9698], ['M', 0, 4.6, 0.4, 2.45, -0.06, 0, 0x8d9698],
  ],
  boards: [
    ['W', 8.2, 11.8, 3.35, 4.25, 0.05, 'septip mezzanine'], ['W', 12.4, 16.3, 3.35, 4.25, 0.05, 'septip mezzanine'], ['S', 0.7, 3.6, 3.35, 4.25, 0.05, 'septip mezzanine'], ['S', 4.1, 7.4, 3.35, 4.25, 0.05, 'septip mezzanine'],
    ['W', 0.75, 3.85, 0, 2.5, 0.06, 'septip pale'], ['W', 3.9, 4.7, 0, 2.9, 0.06, 'septip pier'], ['W', 7.1, 8.05, 0, 2.9, 0.06, 'septip pier'], ['W', 8.1, 11.8, 2.55, 3.05, 0.1, 'septip fascia'], ['W', 8.15, 11.75, 0, 2.55, 0.06, 'septip teal'], ['W', 12.42, 16.42, 0, 2.6, 0.06, 'septip bubbles'],
    ['S', 0.65, 3.6, 0, 2.6, 0.06, 'septip shutterA'], ['S', 4.1, 7.6, 0, 2.6, 0.06, 'septip shutterB'], ['S', 7.62, 8.2, 0, 2.6, 0.06, 'septip bills'],
    ...[0, 1, 2, 3].map((k) => ['L', 0.02 + 5.09 * k, 5.1 + 5.09 * k, 0.42, 2.43, 0.03, 'septip sheet']), ['M', 0.02, 4.58, 0.42, 2.43, 0.03, 'septip sheet'],
  ],
  pictures: { 'septip mezzanine': [240, 60, mezzanine], 'septip pale': [280, 226, pale], 'septip pier': [84, 280, pier], 'septip fascia': [330, 45, fascia], 'septip teal': [330, 234, teal], 'septip bubbles': [400, 260, bubbles], 'septip shutterA': [295, 260, shutterA], 'septip shutterB': [350, 260, shutterB], 'septip bills': [58, 250, bills], 'septip sheet': [480, 170, sheet] },
  street: [
    ['clear', 'W', -1.3, 4, 1.5, 'tree'], ['clear', 'W', 8.2, 4, 1.5, 'tree'], ['clear', 'W', 17.7, 4.1, 1.5, 'tree'],
    ['mulberry', 'W', 8.7, 3, 0.95], ['mulberry', 'W', 4.1, 3, 0.45], ['mulberry', 'W', 16, 3, 1.05], ['mulberry', 'S', 3, 3.1, 1.05], ['mulberry', 'S', 13, 3, 1.1], ['mulberry', 'S', 1.6, 12.2, 1.15], ['mulberry', 'S', 10, 12.2, 1], ['mulberry', 'S', 17, 12.2, 1],
    ['bollard', 'S', 5, 3.3], ['bollard', 'S', 7.2, 3.3], ['bollard', 'S', 10, 3.3],
  ],
};

const ORANGE = 0xd9b387, WHITE = 0xd6d0c4;
const name = (word, wide) => [wide, 104, (g, w, h) => { ground(g, w, h, '#33373a'), says(g, word, w * 0.55, h * 0.68, w * 0.8, 'slab', h * 0.5, '#14161a'), says(g, word, w * 0.545, h * 0.66, w * 0.8, 'slab', h * 0.5, '#e6dcc0'); }];
const mesh = (g, w, h) => { fade(g, 0, 0, w, h, '#4b4e50', '#26282a'); (g.fillStyle = '#8b8e8c'), g.fillRect(w * 0.6, 0, 6, h), g.fillRect(0, h * 0.96, w, h * 0.04); (g.fillStyle = 'rgba(205,208,204,.35)'), g.fillRect(w * 0.64, h * 0.05, w * 0.3, h * 0.85); (g.strokeStyle = 'rgba(190,192,188,.6)'), (g.lineWidth = 1.5); for (let y = 4; y < h; y += 9) { g.beginPath(), g.moveTo(0, y); for (let x = 0; x < w; x += 10) g.lineTo(x + 5, y + 4), g.lineTo(x + 10, y); g.stroke(); } };
const redtag = (g, w, h) => { slats(g, 0, 0, w, h, '#77746e', '#56534e'), tags(g, w * 0.06, h * 0.3, w * 0.86, h * 0.26, '#c2404a', 6, 14, 4), tags(g, w * 0.06, h * 0.6, w * 0.86, h * 0.26, '#c2404a', 6, 24, 4); };
const upper = (g, w, h) => slats(g, 0, 0, w, h, '#4d5355', '#3b4042', 8);
const badge = (g, w, h) => { ground(g, w, h, '#d6d0c4'), (g.fillStyle = '#4a4f5c'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.49, h * 0.47, 0, 0, 7), g.fill(), (g.fillStyle = '#e9e7e0'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.45, h * 0.4, 0, 0, 7), g.fill(), tags(g, w * 0.18, h * 0.3, w * 0.64, h * 0.22, '#3c4354', 4, 19, 8), tags(g, w * 0.3, h * 0.62, w * 0.4, h * 0.1, '#3c4354', 2, 13, 7); };
const sound = {
  name: 'septemvriou-ipeirou sound', at: AT, seed: 26310, levels: 6, gf: 5.6, fh: 3.05, back: 0, first: 1, paint: ORANGE, slab: [0.2, 0xe0b27c],
  ring: [[-18.6, -33.4, 0], [-3.6, -31.1, 1], [-6.9, -10.1, 1], [-22, -12.5, 0]],
  frames: { E: { wall: 1 }, S: { wall: 2 } },
  flats: { rail: 'bars', iron: 0xb9ab98, cloth: 0xe6e0d2, stripes: false },
  storeys: { 1: [[4.4, 'blind'], [12.5, 'flats'], [20.6, 'flats'], [21.26, 'blind']], 2: [[0.4, 'blind'], [7.9, 'flats'], [15.29, 'blind']] },
  plain: [['E', 0, null, -0.8, 5.6, 0, WHITE], ['S', 0, null, -0.8, 5.6, 0, WHITE]],
  panes: [
    ...[0, 1, 2, 3, 4].flatMap((k) => [[8.4, 11.2], [11.8, 14.6]].map(([a, z]) => ['S', a, z, 5.62 + 3.05 * k, 8.63 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1])), ...[0, 1, 2, 3, 4].map((k) => ['E', 1.1, 3.9, 5.62 + 3.05 * k, 8.63 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1]),
    ['E', 12.5, 14.1, 0, 2.9, 0.05, DOOR], ['E', 16, 20.4, 0.1, 2.95, 0.05, SHOP, SMALL, 2],
  ],
  boxes: [
    ['E', -0.1, 21.26, 5.35, 5.6, 0, 0.5, 0xe0b27c], ['S', 0, 15.35, 5.36, 5.59, 0, 0.5, 0xe0b27c], ['E', -0.1, 21.26, 20.85, 21.1, 0, 0.95, 0xe3bd8c], ['S', 0, 15.35, 20.86, 21.09, 0, 0.95, 0xe3bd8c],
    ...[0, 4.4, 8.15, 12.05, 14.4].map((u) => ['E', u, u + 0.35, -0.8, 5.35, 0, 0.12, WHITE]), ...[0, 3.7, 7.4, 11.1, 14.75].map((u) => ['S', u, u + 0.45, -0.8, 5.35, 0, 0.12, WHITE]),
  ],
  boards: [
    ['S', 11.6, 14.7, 3.65, 5.2, 0.06, 'septip teac'], ['E', 0.4, 4.35, 3.65, 5.2, 0.06, 'septip tascam'], ['E', 8.55, 12, 3.65, 5.2, 0.06, 'septip maudio'],
    ['S', 0.5, 3.65, 3.65, 5.2, 0.06, 'septip upper'], ['S', 4.2, 7.35, 3.65, 5.2, 0.06, 'septip upper'], ['S', 7.9, 11.05, 3.65, 5.2, 0.06, 'septip upper'], ['E', 4.8, 8.1, 3.65, 5.2, 0.06, 'septip upper'], ['E', 16, 20.4, 3.65, 5.2, 0.06, 'septip upper'],
    ['S', 0.5, 3.65, 0, 3, 0.06, 'septip redtag'], ['S', 4.2, 7.35, 0, 3, 0.06, 'septip mesh'], ['S', 7.9, 11.05, 0, 3, 0.06, 'septip mesh'], ['S', 11.6, 14.7, 0, 3, 0.06, 'septip mesh'],
    ['E', 0.4, 4.35, 0, 3, 0.06, 'septip mesh'], ['E', 4.8, 8.1, 0, 3, 0.06, 'septip mesh'], ['E', 8.55, 12, 0, 3, 0.06, 'septip mesh'], ['S', 2.4, 4, 3.05, 3.8, 0.2, 'septip badge'],
  ],
  pictures: { 'septip teac': name('TEAC', 220), 'septip tascam': name('TASCAM', 270), 'septip maudio': name('M-AUDIO', 240), 'septip upper': [150, 76, upper], 'septip redtag': [260, 250, redtag], 'septip mesh': [270, 260, mesh], 'septip badge': [150, 70, badge] },
  street: [
    ['clear', 'E', 18.1, 4.9, 1.5, 'tree'], ['mulberry', 'E', 6.5, 3.6, 1], ['mulberry', 'E', 13.8, 3.6, 1.1], ['mulberry', 'E', 19.6, 3.6, 1.1], ['mulberry', 'S', 1.6, 2.4, 1], ['mulberry', 'S', 6.9, 2.4, 1],
    ['bollard', 'S', 9.6, 2.9], ['bollard', 'S', 11.8, 2.9], ['bollard', 'S', 13.8, 2.9], ['cabinet', 'S', 15, 0.5],
  ],
};

const DOVE = 0xa8aeb6;
const pasted = (g, w, h) => { ground(g, w, h, '#7f8a88'), fade(g, 5, 5, w - 10, h - 10, '#74827f', '#586663'); const r = dice(77); for (let k = 0; k < 22; k++) (g.fillStyle = ['#d8d6cc', '#c3c4bb', '#dcd2b8'][k % 3]), g.fillRect(w * (0.18 + 0.62 * r()), h * (0.36 + 0.24 * r()), w * 0.08, h * 0.1); (g.strokeStyle = '#b8283a'), (g.lineWidth = 9), (g.lineJoin = 'round'), g.beginPath(); [[0.05, 0.62], [0.07, 0.36], [0.3, 0.4], [0.55, 0.38], [0.6, 0.5], [0.72, 0.36], [0.97, 0.36], [0.86, 0.5], [0.95, 0.68], [0.6, 0.66], [0.3, 0.7], [0.05, 0.62]].forEach(([x, y], k) => (k ? g.lineTo(w * x, h * y) : g.moveTo(w * x, h * y))), g.stroke(); tags(g, w * 0.4, h * 0.13, w * 0.42, h * 0.1, '#eceae4', 6, 61, 6), tags(g, w * 0.1, h * 0.78, w * 0.45, h * 0.13, '#dfe2de', 6, 45, 5), tags(g, w * 0.62, h * 0.72, w * 0.32, h * 0.2, '#1f2325', 5, 38, 4); };
const wallA = (g, w, h) => { ground(g, w, h, '#a8aeb6'); for (let k = 0; k < 7; k++) tags(g, w * 0.08, h * (0.04 + 0.135 * k), w * 0.8, h * 0.08, ['#1f2022', '#27406f', '#1f2022', '#b3303c'][k % 4], 3, 80 + k, 5); };
const gate = (g, w, h) => { ground(g, w, h, '#3b2a24'); (g.fillStyle = '#17181a'); for (let x = 0; x < w; x += 9) g.fillRect(x, 0, 4, h); for (let y = 0; y < h; y += h / 6) g.fillRect(0, y, w, 4); };
const dove = {
  name: 'septemvriou-ipeirou dove', at: AT, seed: 3829, levels: 3, gf: 4.3, fh: 4.4, back: 0, first: 9, paint: DOVE, slab: [0.15, DOVE],
  ring: [[-13.7, 14.8, 1], [-15.1, 21.8, 0], [-28.5, 19.2, 2], [-27.1, 12.2, 0]],
  frames: { E: { wall: 0 } },
  storeys: { 0: [[7.14, 'blind']], 2: [[7.13, 'blind']] },
  plain: [['E', 0, null, -0.8, 4.3, 0, DOVE]],
  panes: [0, 1].flatMap((k) => [[0.35, 2.55], [2.6, 4.8], [4.85, 7.05]].map(([a, z]) => ['E', a, z, 4.85 + 4.4 * k, 8.3 + 4.4 * k, 0.04, WINDOW, 0, 1, k + 1])),
  boxes: [
    ['E', 0, 6.9, 3.55, 4.15, 0, 0.5, 0xd8d2c4], ['E', -0.1, 7.14, 12.75, 13.1, 0, 0.6, 0xc9ccd0], ['E', 0, 7.14, 8.75, 8.9, 0, 0.08, 0xbcc1c7],
    ...[0, 1].flatMap((k) => [['E', 2.3, 5.2, 4.6 + 4.4 * k, 4.8 + 4.4 * k, 0, 0.95, 0xb4bac1], ['E', 2.3, 5.2, 4.8 + 4.4 * k, 5.25 + 4.4 * k, 0.85, 0.95, 0xb4bac1]]),
    // the yellow telephone of the photographs stands by the kerb, not on the wall
    ['E', 5.25, 5.4, -0.2, 2.1, 2.7, 2.85, 0xe0b41c], ['E', 5.05, 5.85, 1, 2.15, 2.75, 3.15, 0xe3b71d], ['E', 5.15, 5.75, 1.05, 1.9, 2.7, 2.75, 0x2c4c86],
  ],
  rails: [['E', 2.3, 5.2, 5.25, 0.4, 0.9, 'bars', 0xc9ccd0], ['E', 2.3, 5.2, 9.65, 0.4, 0.9, 'bars', 0xc9ccd0]],
  boards: [['E', 0.05, 1.05, 0, 3.2, 0.06, 'septip wallA'], ['E', 1.1, 4.1, 0, 3.4, 0.06, 'septip pasted'], ['E', 5.1, 6.25, 0, 2.8, 0.06, 'septip gate']],
  pictures: { 'septip wallA': [100, 300, wallA], 'septip pasted': [300, 320, pasted], 'septip gate': [110, 230, gate] },
  street: [['clear', 'E', -3.8, 6.4, 1.5, 'tree'], ['mulberry', 'E', 3.9, 2.8, 0.85], ['mulberry', 'E', -1.4, 2.8, 0.95], ['cabinet', 'E', 4.6, 0.4], ['bollard', 'E', 1, 3.3]],
};

const SOOT = 0x606364, ROUGH = 0x9c8f82;
const greens = (g, w, h) => { ground(g, w, h, '#606364'), fat(g, w * 0.04, h * 0.14, w * 0.9, h * 0.62, '#1f7d5c', '#cfd6cf', 91, 5), tags(g, w * 0.1, h * 0.3, w * 0.8, h * 0.3, '#d8923a', 3, 92, 5); };
const greys = (g, w, h) => { ground(g, w, h, '#606364'), fat(g, w * 0.03, h * 0.08, w * 0.68, h * 0.42, '#747778', '#a9adad', 95, 6), tags(g, w * 0.72, h * 0.45, w * 0.24, h * 0.2, '#b3303c', 5, 96, 3), tags(g, w * 0.66, h * 0.72, w * 0.3, h * 0.16, '#b3303c', 3, 97, 5), tags(g, w * 0.75, h * 0.05, w * 0.22, h * 0.16, '#cdb443', 3, 98, 4); };
const rough = {
  name: 'septemvriou-ipeirou rough', at: AT, seed: 26315, levels: 7, gf: 4.4, fh: 3.05, back: 2, first: 1, paint: ROUGH, slab: [0.2, 0xd2cdc2],
  ring: [[-31.4, -33.3, 2], [-25.7, -32.4, 2], [-26.1, -30.1, 2], [-19.3, -29, 0], [-22, -12.5, 1], [-34.4, -14.4, 0]],
  frames: { S: { wall: 4 } },
  flats: { rail: 'bars', iron: 0x9b9890, cloth: 0xd9d3c4, stripes: false },
  storeys: { 4: [[3.9, 'flats', { tint: 0xa9a69f }], [8.3, 'blind'], [12.55, 'flats', { tint: 0xc9c5bc }]] },
  plain: [['S', 0, null, -0.8, 4.4, 0, SOOT]],
  panes: [...[0, 1, 2, 3].map((k) => ['S', 4.7, 7.5, 4.42 + 3.05 * k, 7.43 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1]), ['S', 5.5, 7.1, 0, 2.8, 0.09, DOOR]],
  boxes: [['S', 4.4, 7.8, -0.8, 3.3, 0, 0.06, 0xcbc6b9], ['S', 4.1, 8.1, 3.3, 3.5, 0, 0.8, 0xc4c0b5], ['S', 0.15, 0.3, -0.4, 4.4, 0, 0.14, 0x8b8d8d], ['S', 0.45, 0.6, -0.4, 4.4, 0, 0.14, 0x8b8d8d], ['S', 1, 1.8, 3.6, 4.15, 0, 0.35, 0xd6d3ca], ['S', 8.3, 9.1, 3.1, 3.7, 0, 0.35, 0xd6d3ca]],
  boards: [['S', 1.8, 3, 2.35, 3.5, 0.05, 'septip shut'], ['S', 9.4, 10.7, 2.35, 3.5, 0.05, 'septip shut'], ['S', 0.8, 4.35, 0.2, 2.2, 0.05, 'septip greys'], ['S', 8, 12, 0.2, 2.3, 0.05, 'septip greens']],
  pictures: { 'septip shut': [110, 105, shut], 'septip greys': [300, 170, greys], 'septip greens': [350, 184, greens] },
  rails: [['S', 1.8, 3, 0.2, 0.9, 0.12, 'bars', 0x2b2d2e], ['S', 9.3, 10.8, 0.2, 1, 0.12, 'bars', 0x2b2d2e]],
  street: [['mulberry', 'S', 1.6, 2.3, 1], ['mulberry', 'S', 8.7, 2.3, 0.7]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_20': { 3836: office, 25900: blue, 26310: sound, 3829: dove, 26315: rough } };
