// Λεωφ. Αμαλίας 44 with Θάλου. Measured on Mapillary 1090140881544102, 363385729090568, 4944557005580501, 568374534537056 and 285031200510168 (April 2022).
// The photographs lie some 3.4 m too far west along the avenue: door, bays and cut corner fit the ring of the map only once they are moved by that.
// The yellow house with the barred basement stands across Θάλου and is not this one.
import { WINDOW, ground, plate, says } from './draw.js';

const AT = [-210, 522], GF = 4.3, FH = 3.45, TOP = 14.65;
const WALL = 0xcfbca3, PLASTER = 0xe9d8c2, LOW = 0xe3d0b8, MARBLE = 0xe6e2d8, IRON = 0x2c2b2a, SLAB = 0xd6c5ac;
const ring = [[-14.7, -11.2, 1], [-0.5, -2.1, 1], [-0.6, 5.2, 1], [-20.7, 19.9, 1], [-31.3, 12.9, 1]];
const long = ring.map((p, i) => { const q = ring[(i + 1) % ring.length]; return Math.hypot(p[0] - q[0], p[1] - q[1]); });
const floors = [0, 1, 2].map((k) => GF + FH * k);

/** Balcony with a low solid parapet and two thin bars on it. lift keeps the tops apart where two of them meet at a corner. */
const balcony = (f, a, z, y, deep, lift = 0, ends = [true, true]) => [
  [f, a, z, y - 0.3 + lift, y + lift, 0, deep, SLAB], [f, a, z, y + lift, y + 0.5 + lift, deep - 0.12, deep, SLAB], [f, a, z, y + 0.5 + lift, y + 0.56 + lift, deep - 0.16, deep + 0.04, MARBLE],
  ...[0.68, 0.84].map((h) => [f, a, z, y + h + lift, y + h + 0.035 + lift, deep - 0.09, deep - 0.05, IRON]),
  ...(ends[0] ? [[f, a, a + 0.12, y + lift, y + 0.5 + lift, 0, deep - 0.12, SLAB]] : []), ...(ends[1] ? [[f, z - 0.12, z, y + lift, y + 0.5 + lift, 0, deep - 0.12, SLAB]] : []),
];
const bay = (f, a, z, deep) => [[f, a, z, GF - 0.1, TOP + 0.35, 0, deep, WALL]];

const slats = (g, x, y, w, h, col, dark) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let k = y + 3; k < y + h; k += 6) g.fillRect(x, k, w, 2); };
const shut = (g, w, h) => { ground(g, w, h, '#e4dfd5'), slats(g, 8, 7, w - 16, h - 16, '#5a4034', '#3d2a22'); };
const half = (g, w, h) => {
  ground(g, w, h, '#e4dfd5'), (g.fillStyle = '#3d4a4c'), g.fillRect(8, 7, w - 16, h - 16);
  (g.fillStyle = 'rgba(205,218,216,.55)'); for (let x = 12; x < w - 14; x += 11) g.fillRect(x, h * 0.5, 7, h * 0.44);
  slats(g, 8, 7, w - 16, h * 0.46, '#a58a68', '#80694e');
};
function door(g, w, h) {
  ground(g, w, h, '#141516'); const pane = (x, y, a, b) => { const f = g.createLinearGradient(x, y, x + a, y + b); f.addColorStop(0, '#39424a'), f.addColorStop(0.5, '#20262a'), f.addColorStop(1, '#2d2723'), (g.fillStyle = f), g.fillRect(x, y, a, b); };
  pane(w * 0.07, h * 0.04, w * 0.86, h * 0.2), pane(w * 0.07, h * 0.29, w * 0.4, h * 0.6), pane(w * 0.53, h * 0.29, w * 0.4, h * 0.6);
  (g.fillStyle = '#77736b'), g.fillRect(w * 0.44, h * 0.55, 4, h * 0.14), g.fillRect(w * 0.54, h * 0.55, 4, h * 0.14);
}
const cellar = (g, w, h) => { ground(g, w, h, '#2a201b'); (g.fillStyle = '#4a372d'); for (let y = 4; y < h; y += 8) g.fillRect(4, y, w - 8, 4); };
function travel(g, w, h) {
  ground(g, w, h, '#d9df1f'), (g.fillStyle = '#5b2a1c'), g.fillRect(0, 0, w * 0.1, h);
  g.save(), g.translate(w * 0.05, h / 2), g.rotate(-Math.PI / 2), says(g, 'TICKETS', 0, 0, h * 0.9, 'plain', 15, '#e8c33a'), g.restore();
  says(g, 'travel agency', w * 0.55, h * 0.42, w * 0.8, 'plain', h * 0.44, '#23301f'), says(g, 'Tours - Cruises - Tickets', w * 0.55, h * 0.8, w * 0.75, 'plain', h * 0.17, '#3d6a2a');
}

const shutLow = [['A', 3.9, 6.4], ['A', 7.8, 9.15], ['A', 15.5, 17.2], ['A', 18.4, 20.85], ['A', 23.6, 24.4], ['C', 0.7, 3.35], ['C', 4.2, 6.75], ['T', 0.5, 1.2], ['T', 3.7, 4.9], ['T', 7, 8.1], ['T', 11.2, 12.2]];
const house = {
  name: 'amalias-filellinon-h7 beige', at: AT, seed: 20526, levels: 4, gf: GF, fh: FH, back: 0, first: 1, paint: PLASTER, slab: [0.25, SLAB], flats: { rail: 'none', cloth: false }, ring,
  frames: { T: { wall: 0 }, C: { wall: 1 }, A: { wall: 2 }, W: { wall: 3 }, B: { wall: 4 } },
  storeys: { 0: [[long[0], 'blind']], 1: [[long[1], 'blind']], 2: [[long[2], 'blind']], 3: [[6.3, 'flats'], [long[3], 'flats']], 4: [[7.3, 'flats'], [14.6, 'flats'], [21.9, 'flats'], [long[4], 'flats']] },
  plain: ['T', 'C', 'A', 'W', 'B'].map((f) => [f, 0, null, -0.8, GF, 0, LOW]),
  panes: floors.flatMap((y, k) => [
    ['A', 23.7, 24.45, y + 0.05, y + 2.35, 0.04, WINDOW, 0, 1, k + 1], ['A', 0.5, 1.25, y + 0.05, y + 2.35, 0.04, WINDOW, 0, 1, k + 1],
    ['T', 0.6, 1.4, y + 0.05, y + 2.35, 0.04, WINDOW, 0, 1, k + 1], ['T', 12.6, 13.7, y + 0.05, y + 2.35, 0.04, WINDOW, 0, 1, k + 1],
  ]),
  boxes: [
    ...bay('A', 2.8, 6.4, 0.6), ...bay('A', 18.2, 21.9, 0.6), ...bay('T', 3.1, 10.8, 0.5),
    ...floors.flatMap((y) => [
      ...balcony('A', 5.9, 18.7, y, 1.35), ...balcony('A', 0, 2, y, 1.1), ...balcony('T', 11.6, 14.6, y, 1.1),
      ...balcony('A', 22.9, long[2] + 0.66, y, 1.3, 0, [true, false]), ...balcony('C', -0.66, long[1] + 0.71, y, 1.3, 0.02, [false, false]), ...balcony('T', -0.71, 2.3, y, 1.3, 0, [false, true]),
    ]),
    ['A', 0, 10.35, -0.8, 0.95, 0, 0.06, MARBLE], ['A', 14.4, long[2] + 0.03, -0.8, 0.6, 0, 0.06, MARBLE], ['C', -0.03, long[1] + 0.03, -0.8, 0.5, 0, 0.06, MARBLE], ['T', -0.03, long[0], -0.8, 0.45, 0, 0.06, MARBLE],
    ['A', 10.4, 11.15, -0.8, 4, 0, 0.3, MARBLE], ['A', 13.65, 14.4, -0.8, 4, 0, 0.3, MARBLE], ['A', 11.15, 13.65, 3.15, 4, 0, 0.29, MARBLE], ['A', 10.3, 14.5, 3.88, 4.02, 0, 0.4, MARBLE],
    ['A', 10.25, 11.2, -0.8, 0.55, 0, 0.48, MARBLE], ['A', 13.6, 14.55, -0.8, 0.55, 0, 0.48, MARBLE], ['A', 11.2, 13.6, -0.8, 0.2, 0, 0.6, MARBLE],
    ['A', 3.3, 9.5, 1.6, 1.76, 0, 0.16, SLAB],
    ['T', 0, long[0], TOP, TOP + 0.3, -0.25, 0.02, WALL], ['C', 0, long[1], TOP, TOP + 0.31, -0.25, 0.02, WALL], ['A', 0, long[2], TOP, TOP + 0.3, -0.25, 0.02, WALL],
  ],
  boards: [
    ...shutLow.map(([f, a, z]) => [f, a, z, 1.8, 3.25, 0.05, z - a > 1.8 ? 'shut' : 'slim']),
    ...floors.flatMap((y, k) => [
      ['A', 3.35, 5.85, y + 0.85, y + 2.55, 0.65, k === 1 ? 'shut' : 'half'], ['A', 18.85, 21.4, y + 0.85, y + 2.55, 0.65, k ? 'shut' : 'half'],
      ['C', 0.9, 3.4, y + 0.6, y + 2.45, 0.05, k ? 'shut' : 'half'], ['C', 4.2, 6.5, y + 0.2, y + 2.45, 0.05, k === 2 ? 'shut' : 'half'],
      ...[[7.95, 9.35], [11.85, 13.35], [15.85, 17.25]].map(([a, z], i) => ['A', a, z, y + 0.05, y + 2.45, 0.05, k === 1 && i !== 1 ? 'slim' : 'leaf']),
      ['T', 4, 5.5, y + 0.85, y + 2.5, 0.55, 'slim'], ['T', 7.8, 9.2, y + 0.85, y + 2.5, 0.55, 'slim'],
    ]),
    ['A', 11.17, 13.63, 0.2, 3.15, 0.06, 'door'], ['A', 15.6, 17, 0.06, 0.58, 0.09, 'cellar'], ['A', 18.4, 20.7, 0.06, 0.58, 0.09, 'cellar'], ['A', 21.9, 23.1, 0.1, 0.5, 0.09, 'cellar'],
    ['A', 3.7, 6.1, 0.2, 0.92, 0.09, 'travel'], ['A', 7.7, 9, 0.2, 0.92, 0.09, 'tours'], ['A', 24.25, 24.75, 3.4, 3.7, 0.06, 'street'], ['A', 14.75, 14.98, 2.35, 2.55, 0.05, 'number'],
  ],
  pictures: {
    shut: [260, 160, shut], half: [260, 180, half], slim: [130, 150, shut], leaf: [130, 220, half], door: [246, 295, door], cellar: [160, 48, cellar], travel: [288, 86, travel],
    tours: plate(156, 86, '#efefec', [['Hop in', 0.22, 'plain', 22, '#b3262e'], ['Tours - 1 Day Cruises', 0.52, 'plain', 15, '#2b3f63'], ['Ferry Tickets', 0.76, 'plain', 15, '#2b3f63']]),
    street: plate(66, 40, '#1f4f9a', [['ΛΕΩΦΟΡΟΣ', 0.3, 'plain', 10, '#f0f2f5'], ['ΑΜΑΛΙΑΣ', 0.66, 'plain', 14, '#f0f2f5']]), number: plate(30, 26, '#2a5ea8', [['44', 0.54, 'plain', 18, '#f3f4f6']]),
  },
  street: [['clear', 'A', -0.3, 5, 1.5, 'tree'], ['clear', 'A', 8.5, 7.2, 1.5, 'tree'], ['clear', 'A', 25.7, 8.6, 1.5, 'tree'], ['clear', 'A', 9.5, 7.3, 3, 'stuff'], ['mulberry', 'A', 15, 3.2, 0.55], ['mulberry', 'A', 24.6, 3, 0.5]],
  rails: [['A', 7, 21.5, 0, 0.95, 6.6, 'bars', 0x2f3a33]],
  glows: [['A', 12.4, 1.2, 2.4, 2, 2.4, 1]],
};

export const PORTRAITS = { '17_29': { 20526: house } };
