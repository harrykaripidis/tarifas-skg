// Μέτωνος, from Υμηττού down to Κύπρου. Measured on Mapillary panoramas of August and September 2020: 205396477964700, 2888587778123316 and 328107402145923 (Σαρανταπόρου), 385507446120518, 1323795991396488 (number 61),
// 188216033193094, 483471892892973, 827426044568552 and 213618340598218 (Ξανθίππου), 509653043568956 and 147318410755861 (Τσιάκα). See src/world/portrait.js for what the numbers are.
// The places of the August photos are some three metres off along the street: what was measured on them is moved by as much here.
import { BIG, CAFE, DOOR, OFFICE, SHOP, WINDOW, ground, says } from './draw.js';

const AT = [4967, -2831], up = (from, high, many) => Array.from({ length: many }, (_, k) => from + high * k);
/** The edge of the balconies that go round a house, with the game's own slabs hidden in it. */
const edges = (path, out, col, floors, high = 0.4) => floors.map((y) => ({ path, col, profile: [[0, y - 0.28], [out, y - 0.28], [out, y + high], [out - 0.12, y + high], [out - 0.12, y + 0.02], [0, y + 0.02]] }));
/** Their railing on the two fronts that meet at the right end of the first. */
const round = ([a, long], [c, wide], out, floors, from, high, kind, col) => floors.flatMap((y) => [[a, 0, long + out - 0.06, y + from, high, out - 0.06, kind, col], [c, 0.06 - out, wide, y + from, high, out - 0.06, kind, col]]);
const wood = (g, w, h) => {
  ground(g, w, h, '#2b1d14'); (g.fillStyle = '#7c2f1f'), g.fillRect(0, 0, w, h * 0.05), g.fillRect(0, 0, w * 0.03, h), g.fillRect(w * 0.97, 0, w * 0.03, h);
  (g.fillStyle = '#c07a34'); for (const x of [0.06, 0.12, 0.18, 0.79, 0.85, 0.91]) g.fillRect(w * x, h * 0.17, w * 0.035, h * 0.83);
  g.fillRect(w * 0.25, h * 0.17, w * 0.5, h * 0.83), (g.fillStyle = '#a76526'); for (let y = 0.24; y < 0.95; y += 0.18) g.fillRect(w * 0.29, h * y, w * 0.42, h * 0.012);
  (g.fillStyle = '#e4d9b8'), g.fillRect(w * 0.29, h * 0.5, w * 0.025, h * 0.2);
};
const school = (g, w, h) => {
  ground(g, w, h, '#eef0ee'); says(g, 'L', w * 0.055, h * 0.5, w * 0.1, 'plain', h * 0.8, '#c8202c');
  says(g, 'ΣΧΟΛΗ  ΟΔΗΓΩΝ', w * 0.48, h * 0.34, w * 0.7, 'plain', h * 0.5, '#2d6d9c'), says(g, 'ΚΕΝΤΡΟ ΘΕΩΡΗΤΙΚΗΣ ΕΚΠΑΙΔΕΥΣΗΣ', w * 0.5, h * 0.78, w * 0.72, 'plain', h * 0.24, '#38474f');
};
const grille = (g, w, h) => { ground(g, w, h, '#6e6a62'); (g.fillStyle = '#eceae4'); for (let x = 2; x < w; x += 11) g.fillRect(x, 0, 5, h); for (const y of [0, 0.3, 0.62, 0.96]) g.fillRect(0, h * y, w, 6); };
const slats = (g, w, h) => { ground(g, w, h, '#e6e3da'); (g.fillStyle = '#c9c5ba'); for (let x = 0; x < w; x += 9) g.fillRect(x, 0, 3, h); (g.fillStyle = '#b5b1a6'), g.fillRect(0, h * 0.48, w, 3); };
const hair = (g, w, h) => {
  ground(g, w, h, '#23252a'); (g.strokeStyle = '#b9a47c'), (g.lineWidth = 4);
  const x = w * 0.5, y = h * 0.4, r = h * 0.17; g.beginPath(), g.moveTo(x - r * 1.6, y - r), g.lineTo(x + r, y + r), g.moveTo(x + r * 1.6, y - r), g.lineTo(x - r, y + r), g.moveTo(x - r * 1.6, y + r * 0.6), g.lineTo(x, y - r * 0.9), g.lineTo(x + r * 1.6, y + r * 0.6), g.stroke();
  for (const s of [-1, 1]) g.beginPath(), g.arc(x + s * r * 1.3, y + r * 0.9, r * 0.36, 0, 7), g.stroke();
  says(g, 'HAIR 4 HER', x, h * 0.75, w * 0.6, 'plain', h * 0.16, '#cdb88c');
};
const shutter = (col, dark) => (g, w, h) => { ground(g, w, h, '#e9e6df'), (g.fillStyle = col), g.fillRect(5, 5, w - 10, h - 10), (g.fillStyle = dark); for (let y = 9; y < h - 6; y += 8) g.fillRect(5, y, w - 10, 3); };
/** Stones hewn rough, that stand out of the plaster. */
const hewn = (g, w, h) => {
  ground(g, w, h, '#8f8a80'); let s = 9; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let y = 0; y < h; y += 17) for (let x = -w * 0.5 * r(); x < w;) { const a = w * (0.35 + 0.35 * r()), c = 205 + 45 * r(); (g.fillStyle = `rgb(${c},${c - 4},${c - 14})`), g.beginPath(), g.roundRect(x + 1, y + 1, a - 3, 14, 4), g.fill(), (g.fillStyle = 'rgba(90,84,74,.4)'), g.fillRect(x + 4, y + 11, a - 9, 3), g.fillRect(x + a * r() * 0.6 + 4, y + 5, 7, 3); x += a; }
};
const gate = (g, w, h) => {
  ground(g, w, h, '#eceae5');
  for (const x of [0.04, 0.52]) for (const [a, b, c, d] of [[0.03, 0.06, 0.08, 0.5], [0.15, 0.06, 0.14, 0.5], [0.33, 0.06, 0.08, 0.5], [0.03, 0.64, 0.38, 0.28]]) (g.fillStyle = '#8f958f'), g.fillRect(w * (x + a), h * b, w * c, h * d), (g.fillStyle = '#c9cec8'), g.fillRect(w * (x + a) + 3, h * b + 3, w * c - 6, h * d - 6);
  (g.fillStyle = '#6d6a63'), g.fillRect(w * 0.497, 0, 3, h);
};
const pane = (g, w, h) => { ground(g, w, h, '#f1f0ec'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#8a979c'), f.addColorStop(1, '#39434a'), (g.fillStyle = f), g.fillRect(6, 6, w - 12, h - 12); };

const PINK = 0xb09a8c, TRAVERTINE = 0xc6b79f, OXBLOOD = 0x5c2422, high = up(5.2, 3, 4);
const cafe = {
  name: 'odos-metonos cafe', at: AT, seed: 16731, levels: 6, gf: 5.2, fh: 3, back: 1, first: 1, paint: 0xc9bba8, slab: [0.2, PINK],
  ring: [[-14, -28.5, 1], [-14.8, -29.4, 0], [-7, -36.7, 2], [0.2, -29, 2], [3.5, -32.1, 0], [9.4, -25.8, 1], [-3.3, -14, 1], [-15.5, -27, 2]],
  frames: { M: { wall: 5 }, S: { wall: 6 } }, flats: { rail: 'none', cloth: 0xd8a23c, stripes: false },
  storeys: { 5: [[8.9, 'flats', { deep: 1.4 }], [17.336, 'flats', { deep: 1.4 }]], 6: [[8.8, 'flats', { deep: 1.4 }], [17.829, 'flats', { deep: 1.4 }]] },
  plain: [['M', 0, null, -0.8, 5.2, 0, TRAVERTINE], ['S', 0, null, -0.8, 5.2, 0, TRAVERTINE]],
  panes: [
    ['M', 0.5, 4.5, 0.1, 2.9, 0.05, BIG, CAFE, 1], ['M', 4.8, 8.8, 0.1, 2.9, 0.05, BIG, CAFE, 1], ['M', 0.6, 4.4, 3.3, 4.4, 0.05, BIG, OFFICE], ['M', 4.8, 8.6, 3.3, 4.4, 0.05, BIG, OFFICE], ['M', 9.85, 12, 3.2, 4.3, 0.05, BIG, OFFICE], ['M', 12.75, 14.75, 0, 2.75, 0.05, SHOP, OFFICE],
    ['S', 0.4, 5.6, 0.1, 2.95, 0.05, BIG, OFFICE, 2], ['S', 6.2, 9.8, 0.1, 2.9, 0.05, BIG, CAFE], ['S', 10.1, 13.7, 0.1, 2.9, 0.05, BIG, CAFE], ['S', 14, 17.4, 0.1, 2.9, 0.05, BIG, CAFE], ...[6.4, 10.3, 14.2].map((u) => ['S', u, u + 3.3, 3.5, 4.5, 0.05, BIG, OFFICE]),
  ],
  boxes: [['M', 0, 9.2, 4.55, 4.9, 0, 0.12, OXBLOOD], ['M', 12.6, 17.33, 4.55, 4.9, 0, 0.12, OXBLOOD], ['S', 5.5, 17.82, 4.62, 4.9, 0, 0.12, OXBLOOD],
    ['M', 9.2, 9.65, -0.8, 4.9, 0, 0.18, 0xd3c6ae], ['M', 12.15, 12.6, -0.8, 4.9, 0, 0.18, 0xd3c6ae], ['M', 9.65, 12.15, 2.65, 3.1, 0, 0.18, 0xd3c6ae], ['M', 16.95, 17.33, -0.8, 4.9, 0, 0.14, 0xd3c6ae],
    ...[[0, 0.35], [5.7, 6.1], [17.45, 17.82]].map(([a, z]) => ['S', a, z, -0.8, 4.6, 0, 0.14, 0xd3c6ae]), ['M', 7.6, 8.3, 3.2, 4.3, 0.1, 0.5, 0xe2dfd6],
    ['S', 17.4, 17.46, 0, 3, 2.5, 2.56, 0x2e2f31], ['S', 9.8, 9.86, 0, 3, 2.5, 2.56, 0x2e2f31], ['M', 8.5, 8.56, 0, 2.5, 2.3, 2.36, 0x2e2f31]],
  cloths: [['S', 2.6, 9.9, 3.75, 2.6, 0.75, 0x8e7a63], ['S', 9.95, 17.6, 3.75, 2.6, 0.75, 0x9c8163], ['M', 0.2, 8.7, 3.25, 2.4, 0.65, 0xd6bf7c]],
  sweeps: edges([['S', 0], ['S'], ['M', null]], 1.6, PINK, high, 0.42),
  rails: round(['S', 17.829], ['M', 17.336], 1.6, high, 0.42, 0.55, 'glass', 0x6d7478),
  hedges: [['M', 0.6, 8, 4.2, 1.5], ['S', 2.4, 16.6, 3.7, 1]],
  street: [['clear', 'M', 4, 4.5, 5], ['clear', 'M', 13, 4, 4], ['clear', 'S', 4, 4.5, 4], ['clear', 'S', 13, 4.5, 4], ['pine', 'S', 3, 4.6, 0.8], ['pine', 'S', 14.4, 4.6, 0.8], ['fan', 'M', 0.6, 4.8, 1], ['bush', 'M', 9.1, 2.6, 0.7], ['planter', 'M', 12.7, 2.4]],
  boards: [['M', 9.68, 12.12, 0, 2.65, 0.07, 'wood'], ['M', 12.62, 16.93, 2.82, 3.4, 0.16, 'school', 0.12], ['M', 14.85, 16.9, 0, 2.75, 0.08, 'grille'], ['M', 12.66, 16.9, 3.45, 4.5, 0.06, 'slats'], ['S', 0.36, 5.5, 3, 4.95, 0.1, 'hair', 0.12]],
  pictures: { wood: [200, 217, wood], school: [500, 67, school], grille: [180, 240, grille], slats: [260, 66, slats], hair: [440, 166, hair] },
  glows: [['S', 9, 1.4, 3.4, 2.4, 1.7, 1], ['S', 15, 1.4, 3, 2.4, 1.7, 1], ['M', 4.5, 1.4, 3, 2.4, 1.7, 1], ['M', 14, 1.3, 2, 1.6, 1.7, 1.7]],
};

const TILES = 0xdedbd2, CREAM = 0xd9c4a0, green = up(2.4, 3, 5);
const awnings = {
  name: 'odos-metonos green', at: AT, seed: 13210, levels: 6, gf: 2.4, fh: 3, back: 0, first: 1, paint: 0xe3d0ae, slab: [0.2, TILES],
  ring: [[23.2, 14, 1], [9.6, -0.7, 1], [18.8, -9.2, 2], [24.8, -2.8, 2], [21.9, -0.1, 2], [24, 2.1, 2], [26.6, -0.3, 2], [32.2, 5.7, 0]],
  frames: { S: { wall: 0 }, M: { wall: 1 } }, flats: { rail: 'none', cloth: 0x2d6a57, stripes: false },
  storeys: { 0: [[11, 'flats', { deep: 1.4 }], [20.026, 'flats', { deep: 1.4 }]], 1: [[12.525, 'flats', { deep: 1.4 }]] },
  plain: [['S', 0, null, -0.8, 2.4, 0, CREAM], ['M', 0, null, -0.8, 2.4, 0, CREAM]],
  panes: [['S', 9.4, 11, 0, 2.05, 0.05, DOOR]],
  boxes: [['S', 0, 8.6, -0.8, 0.55, 3.5, 3.7, 0xcfcabd], ['S', 11.8, 20, -0.8, 0.55, 3.5, 3.7, 0xcfcabd], ['M', 0, 12.5, -0.8, 0.5, 3.3, 3.5, 0xcfcabd], ['S', 10.85, 11.05, 2.7, 17.3, 0, 1.45, 0xd8cbb0], ['S', -1.6, 20, 17.1, 17.45, 0, 1.6, TILES], ['M', 0, 12.52, 17.1, 17.45, 0, 1.6, TILES]],
  sweeps: edges([['M', 0], ['M'], ['S', null]], 1.6, TILES, green, 0.18),
  rails: round(['M', 12.525], ['S', 20.026], 1.6, green, 0.18, 0.8, 'bars', 0x33473f),
  hedges: [['S', 0.4, 8.4, 3, 1.3], ['S', 12, 19.6, 3, 1.3], ['M', 0.4, 12, 2.7, 1.4]],
  street: [['clear', 'S', 4, 4, 5, 'tree'], ['clear', 'S', 14, 4, 6, 'tree'], ['clear', 'M', 6, 4, 6, 'tree'], ['orange', 'S', 5, 2.6, 1], ['orange', 'S', 13, 2.6, 1], ['orange', 'S', 17.6, 2.6, 0.9], ['pine', 'M', 11, 3.4, 0.7], ['pine', 'M', 4, 3.4, 0.8]],
  boards: [], pictures: {}, glows: [],
};

const PURE = 0xf8f6f1, ROCK = 0xb08d78, sixty = up(3.5, 3, 4);
const portico = {
  name: 'odos-metonos 61', at: AT, seed: 16698, levels: 5, gf: 3.5, fh: 3, back: 0, first: 1, paint: 0xfbf9f5, slab: [0.2, PURE],
  ring: [[20.3, -58.4, 2], [22.7, -60.6, 2], [21.8, -61.6, 2], [24.3, -64, 2], [25.3, -62.9, 2], [31.1, -68.3, 0], [42.3, -56.3, 1], [31.6, -46.4, 0]],
  frames: { M: { wall: 6 }, back: { wall: 6, from: [0.5, -5], to: [6.9, -5] }, side: { wall: 6, from: [6.9, -5], to: [6.9, 0] } }, flats: { rail: 'none', cloth: 0xeee0d0, stripes: false },
  storeys: { 6: [[0.4, 'blind'], [7.2, 'flats', { deep: 1.3 }], [14.578, 'blind']] },
  plain: [['M', 0, 0.5, -0.8, 3.5, 0, PURE], ['back', 0, null, -0.8, 3.5, 0, 0x8f7f72], ['side', 0, null, -0.8, 3.5, 0, ROCK], ['M', 6.9, null, -0.8, 3.5, 0, 0xd8cdbd]],
  panes: [...sixty.map((y, k) => ['M', 8.1, 13.3, y, y + 3, 0.04, WINDOW, 0, 2, k + 1]), ['M', 8.3, 9.9, 0, 2.5, 0.05, DOOR]],
  boxes: [['M', 7.2, 8, 3.2, 15.8, 0, 1.1, PURE], ['M', 13.4, 14.55, -0.8, 15.8, 0, 0.7, PURE], ['M', 0, 0.45, -0.8, 15.6, 0, 0.5, PURE],
    ...sixty.flatMap((y) => [0.45, 2.6, 4.8, 6.9].map((u) => ['M', u, u + 0.3, y + 0.3, y + 0.95, 1.26, 1.46, PURE])), ...sixty.map((y) => ['M', 0.4, 7.2, y + 0.95, y + 1.05, 1.24, 1.48, PURE]),
    ['M', 0, 14.58, 15.5, 15.95, 0, 1.6, PURE],
    // the porch at the pavement, and the walls on either side of it
    ['M', 5, 5.75, -0.8, 3, 3.6, 4.3, PURE], ['M', 9.9, 10.65, -0.8, 3, 3.6, 4.3, PURE], ['M', 4.7, 10.95, 3, 3.2, 3.4, 4.5, PURE], ['M', 4.5, 11.15, 3.2, 3.42, 3.2, 4.7, 0xf0ede6], ['M', 4.3, 11.35, 3.42, 3.65, 3, 4.9, PURE],
    ['M', 9.6, 9.92, -0.8, 2.6, 3.7, 4.2, ROCK], ['M', 10.65, 14.5, -0.8, 0.95, 3.9, 4.2, ROCK], ['M', 10.65, 14.5, 0.95, 1.05, 3.85, 4.25, 0xd9cdbd], ['M', 4.5, 5, -0.8, 1.3, 3.8, 4.2, ROCK], ['M', 0.1, 4.45, 0.1, 1.1, 3.95, 4.05, 0xd5d6d0]],
  sweeps: edges([['M', 0.4], ['M', 7.2]], 1.5, PURE, sixty, 0.3),
  rails: sixty.map((y) => ['M', 0.5, 7.1, y + 0.3, 0.65, 1.36, 'glass', 0xb4c0cc]),
  rounds: sixty.map((y) => ['M', 10.7, -1.35, 3, y - 0.28, y + 0.62, PURE, -63, 63]),
  floors: [['M', [[0.4, 0], [7, 0], [7, -5], [0.4, -5]], 3.45, false, 0xcfc8bc]],
  cloths: [['M', 8.2, 13.2, 9.3, 1.9, 0.75, 0xe3d3c0]],
  street: [['clear', 'M', 4, 5, 4], ['clear', 'M', 11, 5, 4], ['bush', 'M', 12.6, 2.6, 0.9], ['bush', 'M', 11.4, 2.4, 0.7]],
  boards: [['M', 5.77, 9.58, 0, 2.55, 4, 'gate'], ['M', 5.18, 5.56, 1.9, 2.2, 4.32, 'number'], ['M', 0.2, 2.2, 0.2, 1, 4.07, 'pane'], ['M', 2.4, 4.35, 0.2, 1, 4.07, 'pane']],
  pictures: { gate: [360, 241, gate], number: [48, 38, (g, w, h) => (ground(g, w, h, '#e6e2da'), says(g, '61', w / 2, h / 2, w, 'slab', 30, '#55504a'))], pane: [160, 64, pane] }, glows: [],
};

const SNOW = 0xf6f4f0, STEEL = 0x77787b, snowy = up(1.7, 3, 5);
const white = {
  name: 'odos-metonos white', at: [4821, -2679], seed: 30119, levels: 6, gf: 1.7, fh: 3, back: 0, first: 1, paint: 0xefede8, slab: [0.2, SNOW],
  ring: [[-33.2, -5.9, 2], [-35.7, -8, 2], [-29.9, -15.1, 1], [-11.2, 0.1, 1], [-20.2, 11.1, 2], [-36.4, -2, 2]],
  frames: { X: { wall: 2 }, M: { wall: 3 } }, flats: { rail: 'none', cloth: 0xd9ab7c, stripes: false },
  storeys: { 2: [[12, 'flats', { deep: 1.5 }], [24.098, 'flats', { deep: 1.5 }]], 3: [[5.4, 'flats', { deep: 1.5, cloth: 0xc98a3e }], [14.213, 'flats', { deep: 1.5 }]] },
  plain: [['X', 0, null, -0.8, 1.7, 0, 0xc2beb6], ['M', 0, null, -0.8, 1.7, 0, 0xc2beb6]], panes: [],
  boxes: [...snowy.flatMap((y) => [['M', 0, 14.2, y + 2.4, y + 2.72, 0, 0.14, STEEL], ['X', 0, 24, y + 2.4, y + 2.72, 0, 0.14, STEEL]]), ...snowy.slice(0, 4).map((y) => ['M', 5.35, 5.45, y + 0.1, y + 1.9, 0, 1.55, 0xd9dcda])],
  sweeps: [...edges([['M', 0], ['M'], ['X', null]], 1.7, SNOW, snowy, 0.32), ...edges([['M', 0], ['M'], ['X', null]], 1.7, SNOW, [16.7], 0.5)],
  rails: round(['M', 14.213], ['X', 24.098], 1.7, snowy, 0.32, 0.65, 'glass', 0xaebbb4),
  hedges: [['M', 0.2, 17, 3.4, 1.25], ['X', -3.3, 22, 3.4, 1.25]],
  street: [['clear', 'M', 4, 4, 5, 'tree'], ['clear', 'M', 12, 4, 5, 'tree'], ['clear', 'X', 4, 4, 5, 'tree'], ['clear', 'X', 14, 4, 6, 'tree'], ['orange', 'X', 5.5, 5, 0.7], ['orange', 'X', 12.5, 5, 0.9], ['orange', 'X', 19, 5, 0.9]],
  boards: [], pictures: {}, glows: [],
};

const TAUPE = 0x8a817b, CLEAN = 0xd9d7d3, five = up(3.1, 2.9, 5);
const fresh = {
  name: 'odos-metonos grey', at: [4821, -2679], seed: 30083, levels: 6, gf: 3.1, fh: 2.9, back: 0, first: 9, paint: 0x9c948d,
  ring: [[-0.4, 9.3, 1], [10.2, 18.3, 2], [0.1, 30, 2], [-10.5, 21, 1]],
  // the corner of the ground floor is open, for cars
  frames: { X: { wall: 0 }, M: { wall: 3 }, back: { wall: 0, from: [6.9, -6.4], to: [13.9, -6.4] }, side: { wall: 0, from: [6.9, 0], to: [6.9, -6.4] } },
  storeys: { 0: [[13.905, 'blind']], 3: [[15.445, 'blind']] },
  plain: [['X', 0, 6.9, -0.8, 3.1, 0, CLEAN], ['M', 6.4, null, -0.8, 3.1, 0, CLEAN], ['back', 0, null, -0.8, 3.1, 0, 0xa9a5a0], ['side', 0, null, -0.8, 3.1, 0, 0xb7b3ad]],
  panes: [['X', 5, 6.4, 0, 2.3, 0.05, DOOR], ...five.flatMap((y) => [['X', 10.6, 13.5, y + 0.1, y + 2.5, 0.05, BIG, OFFICE], ['M', 0.5, 6, y + 0.1, y + 2.5, 0.05, BIG, OFFICE, 2]]), ...five.map((y, k) => ['X', 0.7, 3.7, y, y + 2.9, 0.04, WINDOW, 0, 1, k + 1])],
  boxes: [['X', 13.35, 14.6, -0.8, 17.6, -0.55, 0.7, CLEAN], ['X', 10, 10.5, 3.1, 17.6, 0, 0.7, CLEAN], ['M', 6.1, 6.6, 3.1, 17.6, 0, 0.7, CLEAN],
    ...five.flatMap((y) => [['X', 10.5, 13.35, y - 0.3, y + 0.32, 0, 0.7, CLEAN], ['M', 0.55, 6.1, y - 0.3, y + 0.32, 0, 0.7, CLEAN], ['X', 0.2, 4.6, y - 0.2, y + 0.95, 0, 1.7, CLEAN]]),
    ['X', 6.2, 10, 3.1, 17.4, 0, 0.35, TAUPE], ['X', 7.9, 10, 3.3, 17.2, 0.35, 0.6, 0x7f7670], ['M', 6.6, 14.6, 3.1, 17.4, 0, 0.35, TAUPE], ['X', 0, 14.6, 17.2, 18.3, 0, 0.95, CLEAN], ['M', -0.7, 15.44, 17.2, 18.3, 0, 0.95, CLEAN], ['X', 0.1, 4.8, 17.9, 18.2, 0.95, 2, CLEAN],
    ...[1, 2].map((k) => ['M', 6.4, 15.44, k, k + 0.03, 0, 0.02, 0xaaa7a2]),
    // the wall of the garden with three slats on it
    ['M', -3.6, 15.4, -0.8, 0.85, 3.6, 3.8, 0xc9c5c0], ['X', 0, 4.4, -0.8, 0.85, 3.6, 3.8, 0xc9c5c0], ['X', 11.6, 17.5, -0.8, 0.85, 3.6, 3.8, 0xc9c5c0],
    ...[1, 1.26].flatMap((y) => [['M', -3.6, 15.4, y, y + 0.13, 3.66, 3.74, 0xe2e0dc], ['X', 0, 4.4, y, y + 0.13, 3.66, 3.74, 0xe2e0dc], ['X', 11.6, 17.5, y, y + 0.13, 3.66, 3.74, 0xe2e0dc]]), ...[0.1, 0.36, 0.62, 0.88, 1.14].map((y) => ['X', 6, 11.5, y, y + 0.17, 3.66, 3.74, 0xe2e0dc]), ['X', 4.4, 6, -0.8, 1.5, 3.4, 3.8, 0xbdb6ac]],
  floors: [['X', [[6.9, 0], [13.9, 0], [13.9, -6.4], [6.9, -6.4]], 3.08, false, 0xc5c2bd]],
  rails: five.flatMap((y) => [['X', 10.5, 13.35, y + 0.32, 0.65, 0.62, 'glass', 0xb4c0cc], ['M', 0.6, 6.1, y + 0.32, 0.65, 0.62, 'glass', 0xb4c0cc]]),
  hedges: [['M', 0, 14, 2.6, 0.9]],
  street: [['clear', 'M', 4, 4.5, 5, 'tree'], ['clear', 'M', 12, 4.5, 5, 'tree'], ['clear', 'X', 5, 4.5, 6, 'tree'], ['orange', 'M', 3, 4.7, 0.9], ['orange', 'M', 9.5, 4.7, 1], ['orange', 'X', 1.6, 4.8, 0.9], ['cypress', 'M', 7, 2.4, 0.35]],
  boards: [], pictures: {}, glows: [['X', 10.4, -3, 3, 1.4, 1.4, 1.3]],
};

const PLASTER = 0xf6f3ec;
const low = {
  name: 'odos-metonos low', at: [4821, -2679], seed: 30085, levels: 1, gf: 4.5, fh: 3, back: 0, first: 9, paint: PLASTER,
  ring: [[-3.7, -30.7, 2], [6.6, -22.7, 1], [-1.1, -12.8, 1], [-11.4, -20.7, 2]],
  frames: { M: { wall: 1 }, X: { wall: 2 }, E: { wall: 0 }, W: { wall: 3 } }, storeys: { 0: [[13.042, 'blind']], 1: [[12.542, 'blind']], 2: [[12.981, 'blind']], 3: [[12.622, 'blind']] },
  plain: [['M', 0, null, -0.8, 4.5, 0, PLASTER], ['X', 0, null, -0.8, 4.5, 0, PLASTER], ['E', 0, null, -0.8, 4.5, 0, PLASTER], ['W', 0, null, -0.8, 4.5, 0, PLASTER]], panes: [['X', 3.6, 5, 0, 2.5, 0.05, DOOR]],
  boxes: [['X', 7.4, 13.05, 4.5, 5.2, -4, 0.06, PLASTER], ['X', 7.3, 13.1, 5.2, 5.32, -4.1, 0.16, 0xd2cec4], ['X', 0, 7.35, 4.4, 4.56, 0, 0.35, 0xd2cec4], ['M', 4.05, 12.55, 4.4, 4.56, 0, 0.3, 0xd2cec4],
    ['X', 12.2, 13.25, -0.8, 5.3, 0, 0.3, 0xcac6bb], ['M', 2.6, 3.3, -0.8, 5.05, 0, 0.55, 0xcac6bb], ['X', -3, 16.2, -0.8, 0.3, 3.5, 3.7, 0xd5d1c7], ['M', -3.2, 12.5, -0.8, 0.3, 3.2, 3.4, 0xd5d1c7]],
  rails: [['X', -0.5, 16.4, 0.3, 1.05, 3.62, 'bars', 0xf0eee8], ['M', -3.4, 12.5, 0.3, 1.05, 3.32, 'bars', 0xf0eee8]],
  street: [['clear', 'M', 3, 4, 5, 'tree'], ['clear', 'M', 10, 4, 5, 'tree'], ['clear', 'X', 4, 4, 5, 'tree'], ['clear', 'X', 11, 4, 5, 'tree'], ['orange', 'M', 6, 2, 0.8], ['orange', 'M', 10.6, 2, 0.9], ['orange', 'X', 1.6, 2, 0.8], ['bush', 'X', 7.6, 2, 1.6], ['bush', 'X', 9.2, 2.1, 1.3], ['orange', 'M', -2.2, 4.6, 0.9]],
  boards: [['X', 9.9, 11.95, 1.4, 3.1, 0.06, 'shutter'], ['X', 5.9, 7, 1.4, 3.1, 0.06, 'shutter'], ['M', 0.4, 2.3, 1.4, 3.1, 0.06, 'shutter'], ['M', 3.9, 5, 1.4, 3.1, 0.06, 'shutter'], ['M', 8.4, 10, 1.4, 3.1, 0.06, 'shutter'], ['X', 12.22, 13.23, 0, 5.2, 0.32, 'hewn'], ['M', 2.62, 3.28, 0, 5, 0.57, 'hewn']],
  pictures: { shutter: [180, 150, shutter('#6f3d2e', '#43221a')], hewn: [96, 480, hewn] }, glows: [],
};

const CORAL = 0xd8683c, warm = up(2, 2.8, 5);
const coral = {
  name: 'odos-metonos coral', at: [4774, -2623], seed: 30120, levels: 6, gf: 2, fh: 2.8, back: 0, first: 1, paint: 0xe9e4da, slab: [0.2, SNOW],
  ring: [[-19.1, -29.1, 2], [-14, -24.9, 2], [-11.1, -28.5, 2], [3.5, -16.6, 1], [-6.4, -4.6, 2], [-26.1, -20.7, 2]],
  frames: { E: { wall: 2 }, M: { wall: 3 }, W: { wall: 4 } }, flats: { rail: 'none', cloth: CORAL },
  storeys: { 2: [[9, 'flats', { deep: 1.4 }], [18.836, 'blind']], 3: [[7.2, 'flats', { deep: 1.4, tint: 0xa8584a }], [15.557, 'flats', { deep: 1.4, cloth: false }]], 4: [[25.442, 'blind']] },
  plain: [['M', 0, null, -0.8, 2, 0, 0xd8d2c6], ['E', 0, null, -0.8, 2, 0, 0xd8d2c6], ['W', 0, null, -0.8, 2, 0, 0xd8d2c6]], panes: [['M', 6.4, 7.8, -0.1, 1.7, 0.05, DOOR]],
  boxes: [['M', 0, 15.5, -0.8, 0.75, 3.8, 4, 0xe3e0d8], ['M', 0, 17, 15.85, 16.3, 0, 1.6, SNOW], ['E', -1.6, 9, 15.86, 16.29, 0, 1.6, SNOW]],
  sweeps: edges([['M', 0], ['M'], ['E', 9]], 1.6, SNOW, warm, 0.3),
  rails: [...round(['M', 15.557], ['E', 9], 1.6, warm, 0.3, 0.65, 'bars', 0xdcdad4), ['M', 0, 15.5, 0.75, 0.75, 3.9, 'bars', 0xeceae4]],
  cloths: warm.slice(0, 4).flatMap((y, k) => [['M', 7.4, 11.3, y + 2.5, 1.75, [1.5, 1.3, 1.1, 0.5][k], CORAL], ['M', 11.4, 15.5, y + 2.5, 1.75, [1.5, 1.2, 1.1, 0.5][k], 0xdd7443]]),
  hedges: [['M', 0.4, 15, 3, 1.3]],
  street: [['clear', 'M', 3, 4.5, 5, 'tree'], ['clear', 'M', 12, 4.5, 5, 'tree'], ['orange', 'M', 4.4, 4.5, 0.8], ['mulberry', 'M', 9.4, 2.4, 0.5], ['cypress', 'E', 1.8, 2.8, 0.9]],
  boards: [], pictures: {}, glows: [],
};

const CHALK = 0xfaf9f6, SEAM = 0xc4c2bd, four = up(3.1, 3, 4);
const boxes = {
  name: 'odos-metonos boxes', at: [4774, -2623], seed: 30082, levels: 5, gf: 3.1, fh: 3, back: 0, first: 9, paint: 0xf5f3ef,
  ring: [[-27.1, -9.2, 2], [-16.8, -1.7, 2], [-17.8, -0.3, 2], [-13.2, 3, 1], [-21.2, 10.9, 1], [-35.4, 2.1, 2]],
  frames: { M: { wall: 3 }, T: { wall: 4 } }, storeys: { 3: [[11.243, 'blind']], 4: [[16.706, 'blind']] },
  plain: [['M', 0, null, -0.8, 3.1, 0, CHALK], ['T', 0, null, -0.8, 3.1, 0, CHALK]],
  panes: [['M', 7.4, 9.2, 0, 2.4, 0.05, DOOR], ...four.flatMap((y, k) => [['M', 1, 4, y, y + 3, 0.04, WINDOW, 0, 1, k + 1], ['M', 7, 10, y, y + 3, 0.04, WINDOW, 0, 1, k + 1], ['T', 1, 16, y, y + 3, 0.04, WINDOW, 0, 5, k + 1]])],
  boxes: [...four.flatMap((y) => [['M', 1, 4, y - 0.2, y + 0.95, 0, 1.6, CHALK], ['M', 7, 10, y - 0.2, y + 0.95, 0, 1.6, CHALK], ['T', 3.8, 7.2, y - 0.2, y + 0.95, 0, 1.4, CHALK], ['T', 9.9, 13.2, y - 0.2, y + 0.95, 0, 1.4, CHALK], ['M', 0, 1, y, y + 0.04, 0, 0.02, SEAM], ['M', 4, 7, y, y + 0.04, 0, 0.02, SEAM], ['M', 10, 11.24, y, y + 0.04, 0, 0.02, SEAM]]),
    ['M', 4.3, 6.6, 3.1, 16, 0, 0.45, CHALK], ['M', 0, 11.24, 15.1, 15.9, 0, 0.12, CHALK], ['M', 0.8, 4.2, 15.1, 15.45, 0, 1.8, CHALK], ['M', 6.8, 10.2, 15.1, 15.45, 0, 1.8, CHALK], ['T', 0, 16.7, 15.1, 15.9, 0, 0.12, CHALK], ['M', 0, 5, -0.8, 0.6, 3.6, 3.8, 0xd8d5cf]],
  hedges: [['M', 0.2, 5, 3, 1.2]],
  street: [['clear', 'M', 9, 4, 4, 'tree'], ['mulberry', 'M', 11.6, 3.6, 0.9]],
  boards: four.map((y) => ['M', 4.75, 5.45, y + 1.2, y + 2.05, 0.48, 'pane']), pictures: { pane: [80, 96, pane] }, glows: [],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '37_15': { 16731: cafe, 13210: awnings, 16698: portico }, '37_16': { 30119: white, 30083: fresh, 30085: low, 30120: coral, 30082: boxes } };
