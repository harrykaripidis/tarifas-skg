// Πειραιώς with Ανδριανόπουλου in Πειραιάς. Drawn from Mapillary 1363851231014584, 1429905124493739 and 196272006569419 (January 2023).
// The places given with these photographs are 6 to 8 m off along Πειραιώς: laid on the map as they are, 16943 would show the plastics shop,
// which is the next house and stands further back. The arches belong to 16943: it lies between the street and that shop, and its width agrees.
import { BIG, CAFE, OFFICE, SHOP, WINDOW, ground, says } from './draw.js';

const AT = [-4156, 1793];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

const CREAM = 0xe6d9b8, STONE = 0xddcfad, TRIM = 0xcbb493, EAVE = 0x7a6857;
/** An arch in its frame of stone. kind: 'shutter' towards Πειραιώς, 'glass' round the corner */
const arch = (kind) => (g, w, h) => {
  ground(g, w, h, '#ddcfad'); const b = w * 0.1, r = w / 2;
  const hole = (d) => { const a = r - d, rise = a * 0.72; g.beginPath(), g.moveTo(d, h), g.lineTo(d, d + rise), g.ellipse(r, d + rise, a, rise, 0, Math.PI, 0), g.lineTo(w - d, h), g.closePath(); };
  hole(1), (g.fillStyle = '#c9b190'), g.fill(), hole(b), (g.fillStyle = kind === 'shutter' ? '#7d8580' : '#26332f'), g.fill();
  g.save(), hole(b), g.clip();
  if (kind === 'shutter') for (let y = 0; y < h; y += 8) (g.fillStyle = '#626a66'), g.fillRect(0, y, w, 3);
  else (g.fillStyle = 'rgba(190,210,210,.16)'), g.fillRect(w * 0.2, 0, w * 0.2, h), (g.fillStyle = '#171c1b'), g.fillRect(w * 0.49, 0, 5, h), g.fillRect(0, h * 0.4, w, 5);
  g.restore();
};
function topWindow(g, w, h) {
  ground(g, w, h, '#e6d9b8');
  const hole = (d) => { g.beginPath(), g.moveTo(d, h - d), g.lineTo(d, h * 0.34), g.ellipse(w / 2, h * 0.34, w / 2 - d, h * 0.34 - d, 0, Math.PI, 0), g.lineTo(w - d, h - d), g.closePath(); };
  hole(1), (g.fillStyle = '#cbb493'), g.fill(), hole(w * 0.13), (g.fillStyle = '#35424b'), g.fill(), (g.strokeStyle = '#23272a'), (g.lineWidth = 6), g.stroke();
  (g.fillStyle = '#23272a'), g.fillRect(w / 2 - 3, h * 0.12, 6, h * 0.75);
}
function poster(g, w, h) { ground(g, w, h, '#14191b'), (g.fillStyle = '#2f9c78'), g.fillRect(w * 0.08, h * 0.32, w * 0.84, h * 0.1), (g.fillStyle = '#a9b3b0'), g.fillRect(w * 0.15, h * 0.1, w * 0.45, h * 0.05), g.fillRect(w * 0.2, h * 0.5, w * 0.3, h * 0.28); }

const joints = [0.5, 1.1, 1.7, 2.3, 2.9, 3.5, 4.1], floorsUp = [4.6, 7.7, 10.8];
const arches = {
  name: 'peiraios-andrianopoulou arches', at: AT, seed: 16943, levels: 4, gf: 4.6, fh: 3.1, back: 0, first: 1, paint: CREAM, slab: [0.2, STONE],
  ring: [[-6.7, -34.7, 2], [5.5, -40.7, 0], [9.9, -31.4, 2], [14.6, -22.4, 1], [2.4, -16.4, 1]],
  frames: { F: { wall: 3 }, A: { wall: 4 } },
  storeys: { 0: [[13.6, 'blind']], 2: [[10.19, 'blind']], 3: [[13.6, 'blind']], 4: [[20.42, 'blind']] },
  plain: [['F', 0, null, -0.8, 4.6, 0, STONE], ['A', 0, null, -0.8, 4.6, 0, STONE]],
  panes: [
    ...floorsUp.flatMap((y, k) => [['F', 0.05, 1.05, y + 0.1, y + 3, 0.05, BIG, OFFICE, 1, k + 1], ['F', 12, 13.55, y + 0.1, y + 3, 0.05, BIG, OFFICE, 1, k + 1], ['A', 13.9, 20.35, y + 0.1, y + 3, 0.05, BIG, OFFICE, 4, k + 1], ['A', 0.1, 2.9, y + 0.1, y + 3, 0.05, BIG, OFFICE, 2, k + 1]]),
    ...[0, 1].flatMap((k) => [...[2.9, 5.7, 8.9].map((u) => ['F', u - 0.75, u + 0.75, floorsUp[k] + 0.75, floorsUp[k] + 2.25, 0.1, BIG, OFFICE, 1, k + 1]), ...[4.9, 8.3, 11.7].map((u) => ['A', u - 0.75, u + 0.75, floorsUp[k] + 0.75, floorsUp[k] + 2.25, 0.1, BIG, OFFICE, 1, k + 1])]),
  ],
  boxes: [
    ...joints.flatMap((y) => [['F', 0, 13.6, y, y + 0.035, 0, 0.025, 0xb9a888], ['A', 0, 20.42, y, y + 0.035, 0, 0.025, 0xb9a888]]),
    ['F', -0.15, 13.6, 4.45, 4.7, 0, 0.16, TRIM], ['A', 0, 20.42, 4.46, 4.69, 0, 0.15, TRIM], ['F', 1.1, 11.95, 10.7, 10.85, 0, 0.1, TRIM], ['A', 3, 13.8, 10.7, 10.85, 0, 0.1, TRIM],
    ...[0, 1].flatMap((k) => [...[2.9, 5.7, 8.9].map((u) => ['F', u - 0.97, u + 0.97, floorsUp[k] + 0.53, floorsUp[k] + 2.47, 0, 0.06, TRIM]), ...[4.9, 8.3, 11.7].map((u) => ['A', u - 0.97, u + 0.97, floorsUp[k] + 0.53, floorsUp[k] + 2.47, 0, 0.06, TRIM])]),
    ['F', -0.95, 13.6, 13.95, 14.25, 0, 0.95, EAVE], ['A', 0, 20.42, 13.96, 14.24, 0, 0.94, EAVE],
    ...Array.from({ length: 15 }, (_, k) => ['F', 0.2 + 0.92 * k, 0.42 + 0.92 * k, 13.7, 13.95, 0, 0.75, 0xcdbfa2]), ...Array.from({ length: 20 }, (_, k) => ['A', 0.4 + 1.02 * k, 0.62 + 1.02 * k, 13.7, 13.96, 0, 0.75, 0xcdbfa2]),
    ['F', 8.8, 12.8, 2.4, 2.55, 5.9, 7.5, 0x8d9294], ['F', 8.9, 12.7, 0.9, 2.3, 5.95, 6, 0x6b7779], ['F', 9, 11.2, 0.42, 0.5, 6.1, 6.5, 0x55595b], ['F', 8.9, 9, -0.3, 2.4, 6, 6.1, 0x3a3f41], ['F', 11.4, 12.7, 0, 2.4, 7.1, 7.28, 0x25292b],
  ],
  hedges: [['F', 0, 8.6, 4.8, 1], ['A', 9, 20, 2.2, 0.9]],
  boards: [
    ['F', 1.55, 4.25, 0, 3.7, 0.07, 'wide'], ['F', 4.8, 6.6, 0, 3.5, 0.07, 'narrow'], ['F', 7.5, 10.3, 0, 3.7, 0.07, 'wide'], ...[1.6, 4.9, 8.3, 11.7, 16.9].map((u) => ['A', u - 1.15, u + 1.15, 0, 3.6, 0.07, 'pane']),
    ...[2.9, 5.7, 8.9].map((u) => ['F', u - 0.95, u + 0.95, 11.3, 13.3, 0.05, 'top']), ...[4.9, 8.3, 11.7].map((u) => ['A', u - 0.95, u + 0.95, 11.3, 13.3, 0.05, 'top']), ['F', 11.45, 12.65, 0.4, 2.3, 7.31, 'poster', 0.5],
  ],
  pictures: { wide: [270, 360, arch('shutter')], narrow: [180, 350, arch('shutter')], pane: [210, 330, arch('glass')], top: [150, 158, topWindow], poster: [130, 206, poster] },
  street: [['clear', 'F', 1.3, 9.8, 2, 'tree'], ['orange', 'F', 3.2, 5.8, 0.6]],
};

const WHITE = 0xe9e4d8, SAND = 0xd9ceb8, STEEL = 0x8d9399;
function plants(g, w, h) {
  ground(g, w, h, '#4b483f'); const r = dice(23);
  for (let k = 0; k < 230; k++) (g.fillStyle = ['#6d7a35', '#8a8440', '#4f6230', '#9a8a4c'][k % 4]), g.fillRect(w * r(), h * (0.3 + 0.62 * r() * r()), 5 + 12 * r(), 5 + 16 * r());
}
/** Panes covered from inside with milky film in slanting greys. */
const milky = (splash) => (g, w, h) => {
  ground(g, w, h, '#a9bab0'); (g.fillStyle = '#8b9a94'), g.beginPath(), g.moveTo(w * 0.3, h), g.lineTo(w * 0.52, h * 0.1), g.lineTo(w * 0.74, h), g.fill(), (g.fillStyle = '#c0cdc4'), g.beginPath(), g.moveTo(w * 0.6, h), g.lineTo(w * 0.8, h * 0.3), g.lineTo(w, h), g.fill();
  if (splash) for (const [x, y, s] of [[0.5, 0.5, 0.3], [0.36, 0.4, 0.14], [0.64, 0.42, 0.15], [0.4, 0.68, 0.14], [0.62, 0.66, 0.13], [0.7, 0.72, 0.05], [0.3, 0.6, 0.05]]) (g.fillStyle = '#e2e04a'), g.beginPath(), g.arc(w * x, h * y, h * s, 0, 7), g.fill();
  (g.fillStyle = '#6f7773'); for (let k = 0; k <= 3; k++) g.fillRect((w * k) / 3 - 2, 0, 4, h);
};
const BAY = 47.13 / 8, bays = Array.from({ length: 8 }, (_, k) => k * BAY);
// The point in the middle of the long front changes no shape: what hangs on a wall has to be within 20 m of a corner of the ring.
const terraces = {
  name: 'peiraios-andrianopoulou terraces', at: AT, seed: 16931, levels: 3, gf: 4, fh: 3.6, back: 0, first: 1, paint: WHITE, slab: [0.2, WHITE],
  ring: [[-78.9, -23.6, 2], [-77.5, -24.2, 2], [-78.6, -26.9, 2], [-75.3, -28.3, 2], [-70.5, -17.1, 2], [-31.9, -33.4, 1], [-23.2, -13, 1], [-44.95, -3.85, 1], [-66.7, 5.3, 2]],
  frames: { P: { wall: 7, from: [0, 0], to: [47.13, 0] }, S: { wall: 5 } },
  storeys: { 0: [[1.59, 'blind']], 1: [[2.93, 'blind']], 2: [[3.62, 'blind']], 3: [[12.17, 'blind']], 4: [[41.91, 'blind']], 5: [[22.12, 'blind']], 6: [[23.6, 'blind']], 7: [[23.6, 'blind']], 8: [[31.37, 'blind']] },
  plain: [['P', 0, null, -0.8, 4, 0, SAND], ['S', 0, null, -0.8, 4, 0, SAND]],
  panes: [
    ...bays.map((u) => ['P', u + 0.7, u + BAY - 0.7, 4.9, 7.2, 0.05, BIG, OFFICE, 2, 1]), ['S', 0.8, 5, 4.9, 7.2, 0.05, BIG, OFFICE, 2, 1],
    ...[0.9, 4.7, 8].map((y, k) => ['S', 15.2, 19.2, y, y + 1.7, 0.05, WINDOW, 0, 2, k]), ...[4.3, 7.9].map((y, k) => ['S', 10.4, 11.8, y, y + 2.2, 0.05, WINDOW, 0, 1, k + 1]),
  ],
  boxes: [
    ['P', 0, 47.13, 3.2, 4.5, 0, 0.35, SAND], ['P', 0, 47.4, 10.2, 11.5, 0, 0.35, WHITE], ['S', 0, 6, 3.21, 4.49, 0, 0.3, SAND], ['S', 0, 22.12, 10.21, 11.49, 0, 0.3, WHITE],
    ['S', 9.6, 12.6, 3.9, 4.9, 0, 1.3, SAND], ['S', 9.6, 12.6, 7.5, 8.5, 0, 1.3, SAND],
    ['P', 4, 43.6, -0.4, 0.65, 8.6, 8.9, 0xe4e2db], ['P', 44.6, 45.1, -0.4, 4.4, 7, 8.3, 0xc9cac8],
    ['S', 2, 4.2, -0.3, 2.6, 3.4, 5.6, 0xecebe6], ['S', 1.8, 4.4, 2.6, 2.72, 3.2, 5.8, 0xd7d6d0], ['S', 2.5, 3.6, 1.2, 2.1, 5.6, 5.63, 0x2b3238],
  ],
  rounds: [...bays.map((u) => ['P', Math.max(u, 0.5), 0.45, 0.42, -0.4, 10.6, STEEL]), ['P', 46.7, 0.45, 0.42, -0.4, 10.6, STEEL], ['S', 5.6, 0.4, 0.4, -0.4, 10.6, STEEL]],
  boards: [
    ...bays.flatMap((u, k) => [['P', u + 0.6, u + BAY - 0.6, 0.2, 3.1, 0.06, k === 7 ? 'splash' : 'milky'], ['P', u + 0.5, u + BAY - 0.5, 8.5, 10.15, 0.06, 'plants']]),
    ['S', 0.6, 5.1, 0.2, 3.1, 0.06, 'milky'], ['S', 0.6, 5.1, 8.5, 10.15, 0.06, 'plants'],
  ],
  pictures: { plants: [420, 142, plants], milky: [330, 205, milky(false)], splash: [330, 205, milky(true)] },
  street: [...[[5, 0.9], [11.5, 1], [18, 0.9], [24.5, 1], [31, 1], [37.5, 1.1]].map(([u, s]) => ['plane', 'P', u, 6, s]), ['bush', 'P', 43, 3.4, 1.6]],
};

const SLATE = 0x3a3c45, ASH = 0x55575a;
function casa(g, w, h) {
  ground(g, w, h, '#3a3c45'); (g.fillStyle = '#2c2e36'); for (let y = 4; y < h; y += 9) g.fillRect(0, y, w, 3);
  says(g, 'Casa di metallo', w * 0.49, h * 0.32, w * 0.6, 'slab', h * 0.26, '#e2572e', 400), says(g, 'έπιπλο | διακόσμηση | ειδικές κατασκευές', w * 0.5, h * 0.57, w * 0.44, 'plain', h * 0.1, '#e8e6e0', 400);
}
function used(g, w, h) { ground(g, w, h, '#d9dad6'), says(g, 'ΜΕΤΑΧΕΙΡΙΣΜΕΝΟΣ ΕΞΟΠΛΙΣΜΟΣ', w / 2, h * 0.17, w * 0.92, 'plain', h * 0.17, '#3a3d42'); for (let k = 0; k < 6; k++) (g.fillStyle = k % 2 ? '#8b9094' : '#a9adad'), g.fillRect(w * (0.05 + 0.155 * k), h * (0.38 + 0.08 * (k % 2)), w * 0.13, h * 0.42); }
function inled(g, w, h) { ground(g, w, h, '#c8614c'), (g.strokeStyle = '#f3e4dc'), (g.lineWidth = 7), g.beginPath(), g.arc(w * 0.22, h * 0.5, h * 0.22, -0.4, 5), g.stroke(), g.beginPath(), g.moveTo(w * 0.17, h * 0.46), g.lineTo(w * 0.22, h * 0.56), g.lineTo(w * 0.31, h * 0.3), g.stroke(), says(g, 'inLED', w * 0.63, h * 0.52, w * 0.52, 'plain', h * 0.38, '#f7efe9'); }
const metal = {
  name: 'peiraios-andrianopoulou metal', at: AT, seed: 8111, levels: 2, gf: 4.5, fh: 3.4, back: 0, first: 1, paint: ASH, slab: [0.1, SLATE],
  ring: [[40.9, 25.9, 1], [45.4, 24.1, 1], [51.6, 38.6, 2], [39.6, 44.3, 2], [37.6, 40.9, 2], [33.3, 42.3, 0], [30.3, 42.9, 2], [20.5, 21.1, 1], [35.2, 13.2, 2]],
  frames: { C: { wall: 7 }, G: { wall: 0 }, H: { wall: 1 }, E: { wall: 8 } },
  storeys: { 0: [[4.85, 'blind']], 1: [[15.76, 'blind']], 2: [[13.33, 'blind']], 3: [[3.96, 'blind']], 4: [[4.47, 'blind']], 6: [[23.92, 'blind']], 7: [[16.7, 'blind']], 8: [[13.88, 'blind']] },
  plain: [['C', 0, null, -0.8, 4.5, 0, ASH], ['G', 0, null, -0.8, 4.5, 0, ASH], ['H', 0, null, -0.8, 4.5, 0, ASH]],
  panes: [['C', 6.4, 10.2, 0.1, 2.8, 0.05, SHOP, OFFICE, 2], ['C', 10.6, 12.8, 0.1, 2.8, 0.05, BIG, OFFICE], ['C', 13.1, 15.9, 0.1, 2.8, 0.05, SHOP, OFFICE]],
  boxes: [['C', 0, 16.7, 4.5, 8.1, 0, 0.7, SLATE], ['C', 1.3, 5.9, -0.4, 4.2, 0, 0.05, 0x5a3b2c], ['C', 0, 0.9, -0.8, 4.5, 0, 0.3, 0x6a6a68], ['C', 10.5, 12.9, 3, 4.2, 0, 0.08, 0xb9822f], ['C', 16, 16.7, -0.8, 4.5, 0, 0.3, 0x4b4d50], ['C', 16.1, 16.6, -0.3, 3.6, 3, 3.2, 0xe3c21f]],
  boards: [['C', 0.05, 16.65, 4.55, 8.05, 0.73, 'casa', 0.15], ['C', 6.3, 10.3, 2.95, 4.25, 0.08, 'used'], ['C', 13, 15.9, 2.95, 4.25, 0.08, 'inled', 0.2]],
  pictures: { casa: [690, 146, casa], used: [400, 130, used], inled: [290, 130, inled] },
  street: [...[2, 13].flatMap((u) => [['clear', 'C', u, 9, 8, 'tree'], ['clear', 'C', u, 18, 6, 'tree']]), ['planter', 'C', 15.2, 3], ['bush', 'C', 15.2, 3.4, 0.8]],
};

const MILK = 0xe4e0d4, WOOD = 0xc18a35;
function berry(g, w, h) {
  ground(g, w, h, '#e4e0d4'); (g.fillStyle = '#4a3a30'); g.fillRect(w * 0.49, h * 0.35, w * 0.025, h * 0.5); const r = dice(9);
  for (let k = 0; k < 40; k++) g.beginPath(), g.arc(w * (0.5 + 0.17 * (r() - 0.5) * 2), h * (0.27 + 0.18 * (r() - 0.5) * 2), 4, 0, 7), g.fill();
  says(g, 'coffee', w * 0.25, h * 0.7, w * 0.44, 'plain', h * 0.34, '#4a3a30', 400), says(g, 'berry', w * 0.76, h * 0.7, w * 0.42, 'plain', h * 0.34, '#4a3a30', 400);
}
function fruit(g, w, h) { ground(g, w, h, '#cfcabd'), says(g, 'Chiquita', w * 0.505, h * 0.55, w * 0.9, 'plain', h * 0.8, '#3f3c37', 800), says(g, 'Chiquita', w * 0.49, h * 0.52, w * 0.9, 'plain', h * 0.8, '#fbfaf5', 800); }
const cafe = {
  name: 'peiraios-andrianopoulou cafe', at: AT, seed: 8116, levels: 2, gf: 4.6, fh: 4.4, back: 0, first: 1, paint: MILK, slab: [0.1, MILK],
  ring: [[16.6, 22.4, 2], [22.9, 44.3, 2], [33.3, 42.3, 2], [36.9, 61.9, 2], [41.2, 81.3, 2], [20.6, 87.3, 2], [4.2, 28.2, 1]],
  frames: { K: { wall: 6 } },
  storeys: { 0: [[22.81, 'blind']], 1: [[10.67, 'blind']], 2: [[19.92, 'blind']], 3: [[19.84, 'blind']], 4: [[21.48, 'blind']], 5: [[61.27, 'blind']], 6: [[13.7, 'blind']] },
  plain: [['K', 0, null, -0.8, 4.6, 0, MILK]],
  panes: [['K', 0.4, 13.3, 6.2, 7.4, 0.05, BIG, OFFICE, 5, 1], ['K', 0.8, 13.2, 4.05, 4.55, 0.05, SHOP, CAFE, 5], ['K', 0.5, 6.4, 0.1, 3.5, 0.05, SHOP, CAFE, 3], ['K', 7.2, 13.2, 0.1, 3.5, 0.05, SHOP, CAFE, 4]],
  boxes: [['K', 0, 13.7, 3.65, 3.9, 0, 1.6, 0xd9d6cc], ['K', 6.5, 7.1, -0.6, 3.65, 0, 0.2, 0x4a4640], ...[7, 9.2, 11.4, 13.4].map((u) => ['K', u, u + 0.25, -0.4, 3.2, 4.6, 4.85, WOOD]), ['K', 6.8, 13.7, 3.2, 3.5, 4.55, 4.9, WOOD], ...[7, 9.2, 11.4, 13.4].map((u) => ['K', u, u + 0.2, 3.21, 3.45, 0.2, 4.55, WOOD])],
  hedges: [['K', 8, 13, 5.4, 0.7]],
  boards: [['K', 1.6, 5.2, 4.75, 5.95, 0.05, 'berry', 0.1], ['K', 6.8, 12.2, 7.55, 8.8, 0.05, 'fruit', 0.1]],
  pictures: { berry: [360, 120, berry], fruit: [430, 100, fruit] },
  street: [6, 16].flatMap((u) => [['clear', 'K', u, 9, 8, 'tree'], ['clear', 'K', u, 18, 6, 'tree']]),
  glows: [['K', 4, 1.6, 3, 3, 2, 1.2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '1_34': { 16943: arches, 16931: terraces, 8111: metal, 8116: cafe } };
