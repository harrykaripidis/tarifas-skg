// The bank on Συγγρού with the marble fins. Measured on Mapillary 1323987802818001, 766805609742942 and 866573655878914 (November 2025), and on 309104361296018, 388576946461424 and 1699964937022487 (February 2022) for the arcade behind the parked cars.
// The house was refaced after 2022: the fins and the teal board are from the newer photos.
import { BIG, OFFICE, ground, says } from './draw.js';

const AT = [-517, 1002];
const STONE = 0xd6d8d9, SHADE = 0xb2b4b6, PIER = 0xe2e4e5, TEAL = 0x0b7299;
const GF = 4.4, FH = 3, FLOORS = [0, 1, 2, 3, 4, 5, 6];

/** Windows between fins, from u0 to u1. deep: how far a fin stands out, which makes the wave that runs over the front. */
const finned = (f, u0, u1, end, bays, deep) => {
  const fins = Array.from({ length: bays - 1 }, (_, i) => u0 + ((u1 - u0) * (i + 1)) / bays);
  const foot = (u) => 0.4 + 0.55 * (Math.max(...FLOORS.map((k) => deep(u, k))) - 0.42);
  return {
    panes: FLOORS.map((k) => [f, u0, u1, GF + FH * k + 0.95, GF + FH * k + 2.5, 0.04, BIG, OFFICE, bays, k + 1]),
    boxes: [
      [f, 0, u0, GF, 25.75, 0, 0.36, STONE], [f, u1, end, GF, 25.75, 0, 0.36, STONE], [f, u0, u1, 25.2, 25.74, 0, 0.35, STONE], [f, u0, u1, GF, GF + 0.42, 0, 0.35, STONE],
      ...FLOORS.slice(0, 6).map((k) => [f, u0, u1, GF + FH * k + 2.5, GF + FH * k + 3, 0, 0.3, SHADE]),
      ...fins.map((u) => [f, u - 0.07, u + 0.07, GF + 0.42, 25.2, 0, foot(u), PIER]),
      // Boxes cannot slope: two steps to a storey stand for the slanting edge of a fin.
      ...fins.flatMap((u) => FLOORS.flatMap((k) => {
        const d = deep(u, k), y = GF + FH * k, o = foot(u);
        return d < o + 0.06 ? [] : [[f, u - 0.065, u + 0.065, y + 2.1, Math.min(y + 3.1, 25.2), o - 0.02, d, PIER], [f, u - 0.06, u + 0.06, y + 1.5, Math.min(y + 3.6, 25.19), o - 0.02, (d + o) / 2, PIER]];
      })),
    ],
    boards: FLOORS.map((k) => [f, u0, u1, GF + FH * k + (k ? 0 : 0.42), GF + FH * k + 0.95, 0.31, 'syngrou-h4 sill', 0, 0.26]),
  };
};
const avenue = finned('S', 0.8, 17.6, 18.79, 21, (u, k) => 0.42 + 0.5 * Math.max(0, Math.sin(((17.6 - u) / 17) * 2.5 + k * 0.22 - 0.3)));
const side = finned('B', 0.95, 8.2, 9.32, 10, (u, k) => 0.42 + 0.28 * Math.max(0, Math.sin((u / 9) * 3.1)) * (k > 1 ? 1 : 0.4));

const roller = (g, w, h) => { ground(g, w, h, '#6d6e6e'); for (let y = 2; y < h; y += 8) (g.fillStyle = '#4b4c4c'), g.fillRect(0, y, w, 2.5), (g.fillStyle = '#7f8080'), g.fillRect(0, y + 4, w, 1.5); (g.fillStyle = '#434444'), g.fillRect(0, h - 6, w, 6); };
function logo(g, w, h) {
  ground(g, w, h, '#0b7299'), says(g, 'ΕΘΝΙΚΗ', w * 0.36, h * 0.3, w * 0.6, 'plain', h * 0.36, '#eef4f5'), says(g, 'ΤΡΑΠΕΖΑ', w * 0.62, h * 0.71, w * 0.68, 'plain', h * 0.36, '#eef4f5');
  (g.fillStyle = '#4fc0d6'), g.beginPath(), g.ellipse(w * 0.14, h * 0.71, h * 0.17, h * 0.15, 0, 0, 7), g.fill();
}
function relief(g, w, h) {
  ground(g, w, h, '#0b7299'), (g.strokeStyle = '#075673'), (g.lineWidth = 3);
  for (let k = 0; k < 16; k++) g.beginPath(), g.arc((w * k) / 15, h * (k % 2 ? 0.95 : 0.1), h * 0.5, 0, 7), g.stroke();
}
function entrance(g, w, h) {
  ground(g, w, h, '#17191b'), (g.fillStyle = '#2f3638'); for (let k = 0; k < 4; k++) g.fillRect(w * (0.03 + 0.245 * k), h * 0.05, w * 0.2, h * 0.9);
  (g.strokeStyle = '#0a0b0c'), (g.lineWidth = 5), g.beginPath(); for (let x = w * 0.05; x < w; x += w * 0.06) g.moveTo(x, h * 0.05), g.lineTo(x, h * 0.95); g.stroke();
}

const bank = {
  name: 'syngrou-h4 bank', at: AT, seed: 32253, levels: 8, gf: GF, fh: FH, back: 0, first: 1, paint: STONE, slab: [0.2, SHADE], flats: { rail: 'none', cloth: false },
  ring: [[2.3, -21.9, 1], [8.9, -15.3, 1], [5.9, -11.5, 1], [9.3, -8.4, 1], [-4.3, 4.6, 0], [-12.5, -3.2, 2], [-9.3, -5.7, 2], [-12.2, -9.4, 2]],
  frames: { B: { wall: 0 }, C: { wall: 1 }, G: { wall: 2 }, S: { wall: 3 }, A: { wall: 3, from: [0, -4.6], to: [18.6, -4.6] }, end: { wall: 3, from: [0, 0], to: [0, -4.6] } },
  storeys: { 0: [[9.32, 'blind']], 1: [[4.81, 'blind']], 2: [[4.63, 'blind']], 3: [[18.79, 'blind']] },
  plain: [['B', 0, null, -0.8, GF, 0, STONE], ['C', 0, null, -0.8, GF, 0, STONE], ['A', 0, null, -0.8, GF, 0, 0xc2c4c5], ['end', 0, null, -0.8, GF, 0, STONE]],
  panes: [...avenue.panes, ...side.panes, ...FLOORS.map((k) => ['C', 0.25, 1.1, GF + FH * k + 0.05, GF + FH * k + 2.95, 0.04, BIG, OFFICE, 1, k + 1])],
  boxes: [
    ...avenue.boxes, ...side.boxes,
    ...[2.8, 10.4, 17.88].flatMap((u) => [['S', u, u + 0.9, -0.8, GF, -1.2, 0, PIER], ['S', u + 0.38, u + 0.52, -0.8, GF, 0, 0.03, 0x77757a]]),
    ['B', -0.25, 9.32, 3.6, 4.3, 0, 0.25, TEAL], ['C', 0, 4.81, 3.6, 4.3, 0, 0.25, TEAL], ['A', 3.8, 18.6, 3.6, 4.3, 0, 0.25, TEAL],
    ['A', 3.8, 18.6, -0.8, 0.28, 0, 0.12, PIER], ['A', 11.95, 12.4, 0.28, 3.6, 0, 0.12, PIER], ['A', 17, 17.4, 0.28, 3.6, 0, 0.12, PIER],
    ...[1.1, 2.6, 4.1, 5.5, 7.3, 8.6].map((u) => ['B', u, u + 0.13, -0.3, 0.95, 0.5, 0.63, 0xd29a2a]), ['C', 2.2, 2.33, -0.3, 0.95, 0.5, 0.63, 0xd29a2a],
  ],
  floors: [['S', [[0, 0], [18.79, 0], [18.6, -4.65], [0, -4.65]], GF - 0.02, false, 0xbcbebf]],
  rails: [['S', 1.8, 4.6, -0.1, 0.95, 5.9, 'bars', 0x26332e], ['S', 12.8, 17.6, -0.1, 0.95, 5.9, 'bars', 0x26332e]],
  boards: [
    ...avenue.boards, ...side.boards,
    ...[[0.75, 3.3], [3.42, 5.9], [6.5, 9.1]].map(([a, z]) => ['B', a, z, 0, 3.58, 0.05, 'syngrou-h4 roller']), ['C', 0.3, 3.9, 0, 3.58, 0.05, 'syngrou-h4 roller'],
    ...[[5.8, 8.8], [8.92, 11.9], [12.45, 14.7], [14.8, 16.95]].map(([a, z]) => ['A', a, z, 0.28, 3.58, 0.05, 'syngrou-h4 roller']),
    ['A', 0.3, 3.6, 0, 3.3, 0.05, 'syngrou-h4 entrance'],
    ['B', -0.15, 1.65, 3.62, 4.28, 0.28, 'syngrou-h4 logo', 0.4], ['B', 4.6, 9.3, 3.62, 4.28, 0.28, 'syngrou-h4 relief'], ['A', 12.6, 14.4, 3.62, 4.28, 0.28, 'syngrou-h4 logo', 0.4],
  ],
  pictures: { 'syngrou-h4 sill': [16, 16, (g, w, h) => ground(g, w, h, '#dcdedf')], 'syngrou-h4 roller': [260, 360, roller], 'syngrou-h4 logo': [234, 86, logo], 'syngrou-h4 relief': [517, 73, relief], 'syngrou-h4 entrance': [330, 330, entrance] },
  street: [['clear', 'S', -1, 5.5, 3, 'tree'], ['pine', 'S', 0.8, 5.1, 1.3], ['pine', 'S', 18.3, 5.1, 1.3], ['mulberry', 'S', 12, 5.1, 0.6]],
};

export const PORTRAITS = { '15_30': { 32253: bank } };
