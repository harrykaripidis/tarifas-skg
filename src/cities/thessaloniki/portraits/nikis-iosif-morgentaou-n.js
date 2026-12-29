// Νίκης from Αγίου Ιωσήφ to Μοργκεντάου, north side, measured on panoramas of Saturday 8 August 2026 (mapillary 1711251063439554, 1643342237217412, 2229899874411173, 4627468950863937, 1355659950014191, 1042483871519854, 1037454502478194, 1356520543334438).
import { BIG, CAFE, DOOR, OFFICE, SMALL, entrance, ground, says } from './draw.js';

const AT = [415, 420], up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();
/** The upper floor of the cafés: a deck over the pavement with a parapet that carries the name, posts and a roof. */
const terrace = (w, top, face, { post = 0x6f7170, roof = 0xbfc1bf, n = 4 } = {}) => ({
  boxes: [['S', 0, w, 2.95, 3.15, 0, 2.5, 0x5b5a56], ['S', 0, w, 3, top, 2.5, 2.64, face], ['S', 0, w, 5.5, 5.75, 0, 2.7, roof], ...up(n + 1, (k) => [['S', 0.1 + ((w - 0.35) * k) / n, 0.25 + ((w - 0.35) * k) / n, top, 5.5, 2.45, 2.6, post]])],
  panes: [['S', 0.4, w - 0.4, 3.2, 5.4, 0.05, BIG, CAFE, 6, 1]],
});

// ---- Castello
const PALE = 0xe4e4e0, A0 = 5.75, A1 = 2.95, deckA = terrace(18.42, 4.25, 0xd4ccc0);
const castello = {
  name: 'nikis-iosif-morgentaou-n castello', at: AT, seed: 27008, levels: 8, gf: A0, fh: A1, back: 0, first: 1, paint: PALE, slab: [0.35, 0xecebe7],
  ring: [[-33.8, -56.3, 0], [-25.2, -48.8, 2], [-28.2, -45.5, 2], [-22.9, -40.7, 0], [-32.8, -29.7, 1], [-46.5, -42, 1]],
  frames: { S: { wall: 4 }, W: { wall: 5 } }, storeys: { 4: [[14.9, 'flats'], [18.43, 'flats', { cloth: false }]] }, flats: { rail: 'bars', iron: 0xd3d5d4, cloth: 0xd0c8bb },
  plain: [['S', 0, null, -0.8, A0, 0, 0x8b8984], ['W', 0, null, -0.8, A0, 0, 0xd5d2ca]],
  panes: [...deckA.panes, ['S', 0.5, 4.3, 0.05, 2.7, 0.05, BIG, CAFE, 3], ['S', 5.3, 8.2, 0.05, 2.7, 0.05, BIG, CAFE, 2], ['S', 9.2, 15, 0.05, 2.7, 0.05, BIG, CAFE, 4], ['S', 15.8, 17.2, 0, 2.5, 0.05, DOOR], ['W', 11, 18.6, 0.05, 2.7, 0.05, BIG, CAFE, 5], ['W', 7.4, 8.9, 0, 2.7, 0.05, DOOR], ['W', 1, 6, 0.4, 2.7, 0.05, BIG, OFFICE, 3], ['W', 1, 18, 3.6, 5.1, 0.05, BIG, 0, 8, 1]],
  boxes: [...deckA.boxes, ...[[0, 0.4], [4.4, 5.2], [8.3, 9.1], [15.1, 15.7], [17.8, 18.42]].map(([a, z]) => ['S', a, z, -0.6, 2.95, 0, 0.25, 0xa9a7a1]), ['S', 0, 9, 2.6, 3, 2.62, 2.7, 0x76889c], ['S', 9.1, 18.4, 2.6, 3, 2.62, 2.7, 0x76889c], ['S', 0, 18.43, A0 + 7 * A1, A0 + 7 * A1 + 0.4, -0.3, 1.2, 0xecebe7]],
  boards: [['S', 0.1, 10.1, 3.12, 4.18, 2.66, 'name', 0], ['S', 11, 13.4, 2.1, 2.5, 0.09, 'neon', 1.3]],
  pictures: {
    name: [500, 53, (g, w, h) => { ground(g, w, h, '#d4ccc0'); for (const [d, c] of [[2, '#5a4a3e'], [0, '#9a7f69']]) g.save(), g.scale(1.35, 1), says(g, 'Castello', w * 0.2 + d, h * 0.5 + d, w * 0.38, 'slab', 46, c), says(g, 'cafe bar', w * 0.54 + d, h * 0.53 + d, w * 0.28, 'slab', 34, c), g.restore(); }],
    neon: [120, 22, (g, w, h) => { ground(g, w, h, '#2a1c1a'), says(g, 'castello', w / 2, h / 2, w * 0.8, 'round', 18, '#ff9d86'); }],
  },
  street: [['orange', 'S', 8.4, 3.7, 0.65], ['orange', 'S', 11.8, 3.7, 0.65]],
  glows: [['S', 3, 1.5, 4, 2.5, 1.8, 1.2], ['S', 9, 1.5, 4, 2.5, 1.8, 1.2], ['S', 14, 1.5, 4, 2.5, 1.8, 1.2]],
};

// ---- Del Mar
const B0 = 5.9, B1 = 2.95, deckB = terrace(16.9, 4.35, 0x343a3a, { post: 0x34433e, roof: 0x55595a }), GREEN = 0x1f6b52;
const leaves = [420, 34, (g, w, h) => {
  ground(g, w, h, '#343a3a');
  for (let k = 0; k < 26; k++) { const x = (k * 97) % w, y = (k * 41) % h, a = k * 1.3; (g.strokeStyle = ['#5e7343', '#46604b', '#7c8a4c', '#3f5a5c'][k % 4]), (g.lineWidth = 2); for (let q = -3; q < 4; q++) g.beginPath(), g.moveTo(x, y), g.lineTo(x + Math.cos(a + q * 0.22) * 26, y + Math.sin(a + q * 0.22) * 18), g.stroke(); }
  says(g, 'Del Mar', w * 0.68, h * 0.53, w * 0.42, 'plain', 34, '#f0ebe6');
}];
const delmar = {
  name: 'nikis-iosif-morgentaou-n delmar', at: AT, seed: 27007, levels: 8, gf: B0, fh: B1, back: 0, first: 1, paint: 0xdddad3, slab: [0.4, 0xe6e4de],
  ring: [[-22.9, -40.7, 2], [-20.2, -42.8, 2], [-18.9, -41.8, 2], [-17.3, -44, 2], [-8, -35.8, 2], [-7.2, -34.1, 2], [-7.5, -32.4, 2], [-8.4, -30.1, 2], [-7.7, -28.5, 2], [-8.8, -27.6, 2], [-10.1, -27.6, 0], [-20.3, -18.3, 1], [-32.8, -29.7, 0]],
  frames: { S: { wall: 11 } }, storeys: { 11: [[8.5, 'flats'], [16.92, 'flats']] }, flats: { rail: 'bars', iron: 0x8d8f92, cloth: 0xcac3b7 },
  plain: [['S', 0, null, -0.8, B0, 0, 0x6e6c67]],
  panes: [...deckB.panes, ['S', 0.4, 5.3, 0.05, 2.7, 0.05, BIG, CAFE, 3], ['S', 6.6, 9.8, 0.05, 2.7, 0.05, BIG, CAFE, 3], ['S', 10.6, 14.4, 0.05, 2.7, 0.05, BIG, CAFE, 2], ['S', 15.2, 16.6, 0, 2.6, 0.05, DOOR]],
  boxes: [...deckB.boxes, ...[[5.4, 6.3], [9.85, 10.45], [14.5, 15.1]].map(([a, z]) => ['S', a, z, -0.6, 2.95, 0, 0.3, 0xd6d5d0]), ['S', 10.45, 10.6, -0.6, 2.75, 0, 0.2, GREEN], ['S', 14.35, 14.5, -0.6, 2.75, 0, 0.2, GREEN], ['S', 0, 16.92, 5.3, 5.85, 2.7, 2.78, GREEN], ['S', 0, 16.92, B0 + 7 * B1, B0 + 7 * B1 + 0.45, -0.3, 1.2, 0xe6e4de]],
  cloths: [['S', 0, 14.8, 3, 3.5, 0.45, GREEN], ['S', 14.9, 16.9, 3, 3.5, 0.45, GREEN]],
  boards: [['S', 0.05, 16.85, 3.02, 4.33, 2.66, 'leaves', 0.3], ...[2.4, 6.6, 10.8, 14.6].map((u) => ['S', u, u + 1.6, 5.35, 5.8, 2.8, 'small', 0.2]), ['S', 15.95, 16.15, 1, 2.2, 0.12, 'red', 1.4]],
  pictures: { leaves, small: [90, 26, (g, w, h) => { ground(g, w, h, '#1f6b52'), says(g, 'Del Mar', w / 2, h / 2, w * 0.8, 'soft', 19, '#e4efe6'); }], red: [12, 60, (g, w, h) => { ground(g, w, h, '#3a1212'), (g.fillStyle = '#ff4a3c'), g.fillRect(3, 3, 6, h - 6); }] },
  glows: [['S', 3, 1.5, 4, 2.5, 1.8, 1.2], ['S', 8.4, 1.5, 4, 2.5, 1.8, 1.2], ['S', 13, 1.5, 4, 2.5, 1.8, 1.2]],
};

// ---- Μπαλκονάκι: the taverna with flower boxes on its deck
const C0 = 5.95, C1 = 2.95, WOOD = 0x8d5544, BRICK = 0x7a6050, POT = 0xae7047, deckC = terrace(16.9, 3.75, 0x77706a, { post: WOOD, roof: 0x5f4a42, n: 4 });
const taverna = {
  name: 'nikis-iosif-morgentaou-n taverna', at: AT, seed: 27005, levels: 8, gf: C0, fh: C1, back: 0, first: 1, paint: 0xeeece6, slab: [0.35, 0xe2ded5],
  ring: [[-20.3, -18.3, 0], [-10.1, -27.6, 2], [-6.8, -24.5, 2], [-7.9, -23.3, 2], [-5.8, -21.5, 2], [-3.1, -24.4, 0], [3.2, -18.3, 1], [-7.9, -6.8, 1]],
  frames: { S: { wall: 7 }, E: { wall: 6 } }, storeys: { 7: [[3.3, 'blind'], [16.92, 'flats']] }, flats: { rail: 'bars', iron: 0xe1dfd9, cloth: 0xcfc8bc },
  plain: [['S', 0, null, -0.8, C0, 0, 0x5a4c42], ['E', 0, null, -0.8, C0, 0, 0xcfc7b8]],
  panes: [...deckC.panes, ['S', 0.9, 4.3, 0, 2.7, 0.05, BIG, 0, 3], ['S', 5.7, 9.5, 0.05, 2.7, 0.05, BIG, CAFE, 3], ['S', 11, 12.2, 0, 2.6, 0.05, DOOR], ['S', 12.4, 16.3, 0.05, 2.7, 0.05, BIG, CAFE, 3], ['E', 0.6, 6, 0.4, 2.6, 0.05, BIG, CAFE, 3], ['E', 8, 9.4, 0, 2.6, 0.05, DOOR], ['S', 0.9, 2.2, C0 + 0.4, C0 + 2.3, 0.05, BIG, 0, 2, 1], ...up(6, (k) => [['S', 0.9, 2.2, C0 + 0.4 + C1 * (k + 1), C0 + 2.3 + C1 * (k + 1), 0.05, BIG, 0, 2, k + 2]])],
  boxes: [...deckC.boxes, ['S', 0, 0.8, -0.6, 2.95, 0, 0.3, 0xd8cfbf], ...[[4.4, 5.6], [9.6, 10.9], [16.4, 16.9]].map(([a, z]) => ['S', a, z, -0.6, 2.95, 0, 0.22, BRICK]), ...up(7, (k) => [['S', 0.7 + k * 2.35, 1.95 + k * 2.35, 3.75, 4.15, 2.62, 2.95, POT]]), ...up(7, (k) => [['S', 0, 3.3, C0 - 0.35 + C1 * k, C0 + 0.05 + C1 * k, 0, 0.06, 0xaaa59c]]), ['S', 0, 16.92, C0 + 7 * C1, C0 + 7 * C1 + 0.45, -0.3, 1, 0xe2ded5]],
  cloths: [['S', 0, 6.4, 3, 3.6, 0.45, 0x55504b], ['S', 6.5, 16.9, 3, 3.6, 0.45, 0x55504b]],
  boards: [['S', 9.7, 10.8, 1.7, 2.6, 0.25, 'chalk', 0.5], ...up(7, (k) => [['S', 0.7 + k * 2.35, 1.95 + k * 2.35, 4.1, 4.55, 2.8, 'plants', 0]])],
  pictures: {
    chalk: [130, 106, (g, w, h) => { ground(g, w, h, '#6d4838'), (g.fillStyle = '#26362c'), g.beginPath(), g.ellipse(w / 2, h / 2, 62, 49, 0, 0, 7), g.fill(), says(g, 'Μπαλκονάκι', w / 2, h * 0.46, w * 0.86, 'comic', 25, '#e9e2b8'); }],
    plants: [80, 30, (g, w, h) => { ground(g, w, h, '#4c4340'); for (let k = 0; k < 60; k++) (g.fillStyle = ['#5f7d43', '#3f5c37', '#6e4a5c', '#7f9a55'][k % 4]), g.beginPath(), g.ellipse((k * 37) % w, 8 + ((k * 13) % 22), 6, 4, k, 0, 7), g.fill(); }],
  },
  glows: [['S', 7.5, 1.5, 4, 2.5, 1.7, 1], ['S', 14, 1.5, 4, 2.5, 1.7, 1]],
};

// ---- the glass bow: balconies of glass in an arc, the upper ones shorter towards the side street
const SAND = 0xdccfb4, D0 = 3.4, D1 = 3.05, R = 31, DEG = Math.PI / 180, spot = (a) => [7.8 + R * Math.sin(a * DEG), -29.6 + R * Math.cos(a * DEG)];
const from = (k) => [-14.6, -14.6, -14.6, -14.6, -14.6, -12.6, -10.4, -8][k], arcs = [0, 1, 2, 3].flatMap((t) => up(8, (k) => [[`g${k}${t}`, { wall: 4, from: spot(from(k) + ((14 - from(k)) * t) / 4), to: spot(from(k) + ((14 - from(k)) * (t + 1)) / 4) }]]));
const width = (k) => 2 * R * Math.sin(((14 - from(k)) / 8) * DEG);
const bow = {
  name: 'nikis-iosif-morgentaou-n bow', at: AT, seed: 14815, levels: 9, gf: D0, fh: D1, back: 0, first: 9, paint: SAND,
  ring: [[29.8, -10.6, 2], [25.3, -14.8, 2], [20.1, -9.2, 2], [24.6, -4.7, 0], [11.1, 9.9, 1], [-0.7, -0.2, 1], [29.3, -32.4, 1], [40.4, -22.1, 0]],
  frames: { S: { wall: 4 }, W: { wall: 5 }, ...Object.fromEntries(arcs) }, storeys: { 4: [[15.53, 'blind']], 5: [[44.03, 'flats']] }, flats: { rail: 'glass', iron: 0x9fb0a8, cloth: false },
  plain: [['S', 0, null, -0.8, D0, 0, 0xcfc4ae], ['W', 0, null, -0.8, D0, 0, 0xcfc4ae]],
  panes: [['S', 1.9, 4.5, 0.1, 2.8, 0.05, BIG, CAFE, 4], ['S', 5.3, 7.8, 0.1, 2.8, 0.05, BIG, CAFE, 4], ['S', 8.6, 10.6, 0, 2.8, 0.05, BIG, CAFE, 2], ['S', 11.4, 13.7, 0.1, 2.8, 0.05, BIG, CAFE, 3], ['W', 30, 43.4, 0.3, 2.8, 0.05, BIG, CAFE, 9], ['W', 26, 27.5, 0, 2.7, 0.05, DOOR], ['W', 6, 24, 0.6, 2.7, 0.05, BIG, OFFICE, 10], ...up(8, (k) => [['S', 0.8, 13.6, D0 + 0.1 + D1 * k, D0 + 2.4 + D1 * k, 0.05, BIG, 0, 9, k + 1]])],
  boxes: [...[[0, 1.8], [4.55, 5.25], [7.85, 8.55], [10.65, 11.35], [13.75, 15.5]].map(([a, z]) => ['S', a, z, -0.6, 3, 0, 0.18, SAND]), ['S', 8.5, 10.7, 2.75, 2.95, 0, 0.22, 0xb69a5c], ['S', 0, 15.5, D0 + 8 * D1, D0 + 8 * D1 + 0.4, -0.3, 0.6, SAND]],
  rounds: up(8, (k) => [['S', 7.8, -29.6, R, D0 - 0.32 + D1 * k, D0 + 0.02 + D1 * k, k ? 0x54443e : 0xe6e0d3, from(k), 14, undefined, 4]]),
  rails: up(8, (k) => [0, 1, 2, 3].map((t) => [`g${k}${t}`, 0, width(k), D0 + 0.05 + D1 * k, 1.05, 0.03, 'glass', k ? 0xb9d0c6 : 0xd6d3b4])),
  cloths: [['S', 0, 5.2, 3.05, 1.6, 0.4, 0xd8cdb6], ['S', 7, 11.2, 3.05, 1.6, 0.4, 0xd8cdb6]],
  boards: [], pictures: {},
  street: [['privet', 'S', 12.6, 3.6, 1.05]],
  glows: [['S', 3.2, 1.5, 4, 2.4, 1.9, 1.2], ['S', 8.5, 1.5, 4, 2.4, 1.9, 1.2]],
};

// ---- the consulate's house: raised ground floor over marble, two rows of deep balconies with green awnings
const E0 = 4.9, E1 = 3.15, DUST = 0xdcd6c9, STONE = 0xb7b6b1;
const portal = entrance('S', 7.3, 9, 3.2, { wood: 0x3b3a37, glass: 0.06, light: 0, jamb: 0xa9a8a4 });
const consul = {
  name: 'nikis-iosif-morgentaou-n consulate', at: AT, seed: 14816, levels: 6, gf: E0, fh: E1, back: 0, first: 1, paint: DUST, slab: [0.35, 0xd6cfc1], worn: 0.15,
  ring: [[11.1, 9.9, 0], [24.6, -4.7, 2], [25.7, -3.8, 2], [27.8, -6.1, 2], [28.8, -5.2, 2], [30.6, -7.1, 2], [40.1, 1.5, 0], [22.8, 20.5, 1]],
  frames: { S: { wall: 7 } }, storeys: { 7: [[0.6, 'blind'], [7, 'flats'], [8.9, 'blind'], [15.2, 'flats'], [15.78, 'blind']] }, flats: { rail: 'wall', iron: 0xd8d1c3, cloth: 0x2f7259 },
  plain: [['S', 0, null, -0.8, E0, 0, DUST]],
  panes: [...portal.panes, ['S', 1.7, 4, 2, 3.7, 0.05, BIG, 0, 3, 1], ['S', 5.1, 6.3, 2.5, 3.7, 0.05, BIG, 0, 2, 1], ['S', 7.4, 8.8, 3.75, 4.3, 0.05, BIG, 0, 3, 1], ['S', 11.9, 14.5, 2, 3.9, 0.05, BIG, 0, 2, 1]],
  boxes: [...portal.boxes, ['S', 0, 7.2, -0.6, 1.75, 0, 0.08, STONE], ['S', 9.1, 15.78, -0.6, 1.75, 0, 0.08, STONE], ['S', 7, 9.3, -0.6, 0.28, 0.3, 1.2, 0xc9c8c3], ['S', 1.4, 4.4, 1.5, 2.15, 0, 0.6, 0xe0dacd], ['S', 11.6, 14.8, 1.5, 2.2, 0, 0.6, 0xe0dacd], ['S', 9.7, 11, 2.6, 3.95, 0, 0.09, 0xc9c1b2], ['S', 9.8, 11, -0.4, 1.8, 0.08, 0.13, 0x33363a], ['S', 12.1, 14.6, 0.3, 1.3, 0.08, 0.12, 0x5a5e62], ['S', 1, 3.6, 0.3, 1.3, 0.08, 0.12, 0x8d8d88], ['S', 0, 15.78, E0 + 5 * E1, E0 + 5 * E1 + 0.35, -0.3, 1, 0xd6cfc1]],
  boards: [['S', 11.05, 11.65, 3.2, 3.95, 0.08, 'arms', 0], ['S', 11.95, 12.35, 2.7, 4, 0.7, 'flag', 0]],
  pictures: {
    arms: [60, 74, (g, w, h) => { ground(g, w, h, '#dcd6c9'); for (const [r, c] of [[1, '#8a6f34'], [0.86, '#c9ab5c'], [0.6, '#7d6531'], [0.42, '#d6d2c6']]) (g.fillStyle = c), g.beginPath(), g.ellipse(w / 2, h / 2, 28 * r, 35 * r, 0, 0, 7), g.fill(); }],
    flag: [40, 130, (g, w, h) => { ground(g, w, h, '#c8313a'), (g.fillStyle = '#eceae6'), g.fillRect(0, 0, 14, h), (g.fillStyle = '#2f4787'), g.beginPath(), g.moveTo(0, h), g.lineTo(w, h), g.lineTo(18, h * 0.55), g.fill(); }],
  },
  street: [['orange', 'S', 6, 3.6, 0.8], ['orange', 'S', 12.6, 3.6, 0.7]],
};

// ---- the white and rose house with horseshoe arches, Ensayar
const LIME = 0xf9f7f5, ROSE = 0xd9b0ab, WINE = 0x6b3e38, F0 = 6, F1 = 3.2, OAK = 0x5b372a;
const gates = [entrance('S', 1.35, 3.35, 2.55, { wood: OAK, glass: 0.62, light: 0, jamb: 0xf4f1ec }), entrance('S', 12.4, 14.2, 2.55, { wood: OAK, glass: 0.62, light: 0, jamb: 0xf4f1ec })];
const lace = (g, x, y, w, h) => { (g.fillStyle = '#ead5d0'), g.fillRect(x, y, w, h), (g.strokeStyle = '#b98f8a'), (g.lineWidth = 2); for (let r = 0; r * 9 < h; r++) for (let q = 0; q * 12 < w; q++) g.beginPath(), g.arc(x + q * 12 + (r % 2 ? 6 : 0), y + r * 9, 5, 0, Math.PI), g.stroke(); (g.fillStyle = '#8f4a48'), g.fillRect(x, y + h - 4, w, 4); };
/** Arches on slim columns under a band of plaster lace, in shade or with windows behind them. */
const arches = (n, w, glass) => [w, 170, (g, W, h) => {
  ground(g, W, h, '#f4f1ec'), lace(g, 0, 0, W, 52); const p = W / n;
  for (let k = 0; k < n; k++) {
    const m = p * (k + 0.5), r = p * 0.42; (g.fillStyle = '#f4f1ec'), g.beginPath(), g.arc(m, 50, r + 5, Math.PI, 0), g.fill();
    (g.fillStyle = glass ? '#cfc6be' : '#857a72'), g.beginPath(), g.arc(m, 50, r, Math.PI * 0.9, Math.PI * 0.1), g.lineTo(m + r * 0.88, h - 34), g.lineTo(m - r * 0.88, h - 34), g.fill();
    if (glass) (g.fillStyle = '#f4f1ec'), g.fillRect(m - r * 0.66, 34, r * 1.32, h - 70), (g.fillStyle = '#56616a'), g.fillRect(m - r * 0.52, 40, r * 0.46, h - 80), g.fillRect(m + r * 0.06, 40, r * 0.46, h - 80);
    if (k) (g.fillStyle = '#fbf9f5'), g.fillRect(p * k - 3, 50, 6, h - 84), (g.fillStyle = '#efe0da'), g.fillRect(p * k - 6, h - 60, 12, 46), (g.strokeStyle = '#8f4a48'), (g.lineWidth = 2), g.strokeRect(p * k - 4, h - 56, 8, 38);
  }
  (g.fillStyle = '#e8d3cd'), g.fillRect(p * 0.1, h - 30, W - p * 0.2, 12);
}];
const balusters = (n) => [n * 11, 36, (g, w, h) => { ground(g, w, h, '#f1ebe5'), (g.fillStyle = '#9b5a55'); for (let k = 0; k < n; k++) if (k % 5 !== 4) g.beginPath(), g.ellipse(k * 11 + 6, 14, 3.4, 5, 0, 0, 7), g.ellipse(k * 11 + 6, 25, 3, 5, 0, 0, 7), g.fill(); }];
const ensayar = {
  name: 'nikis-iosif-morgentaou-n ensayar', at: AT, seed: 14817, levels: 4, gf: F0, fh: F1, back: 0, first: 9, paint: LIME, worn: 0.1,
  ring: [[34.9, 7.2, 2], [37.2, 9.2, 2], [43.3, 2.3, 2], [52.4, 10.3, 0], [34.2, 30.8, 1], [22.8, 20.5, 0]],
  frames: { S: { wall: 4 } }, storeys: { 4: [[15.36, 'blind']] },
  plain: [['S', 0, null, -0.8, F0, 0, LIME]],
  panes: [...gates.flatMap((x) => x.panes), ['S', 5.7, 9.7, 0.05, 2.65, 0.05, BIG, CAFE, 4], ['S', 5.7, 9.7, 2.8, 3.8, 0.05, BIG, CAFE, 3], ...[0.75, 2.35, 12, 13.6].map((u) => ['S', u, u + 1.05, 7.2, 9.4, 0.06, BIG, 0, 2, 2])],
  boxes: [
    ...gates.flatMap((x) => x.boxes), ['S', 0, 1.3, -0.6, 2.25, 0, 0.12, LIME], ['S', 3.4, 5.1, -0.6, 2.25, 0, 0.12, LIME], ['S', 10.3, 12.3, -0.6, 2.25, 0, 0.12, LIME], ['S', 14.3, 15.36, -0.6, 2.25, 0, 0.12, LIME],
    ...[[0, 1.3], [3.4, 5.1], [10.3, 12.3], [14.3, 15.36]].map(([a, z]) => ['S', a, z, 2.25, 2.85, 0, 0.2, ROSE]),
    ['S', 5.1, 5.65, -0.6, 5.5, 0, 0.3, WINE], ['S', 9.75, 10.3, -0.6, 5.5, 0, 0.3, WINE], ['S', 5.65, 9.75, 3.85, 5.5, 0, 0.3, WINE], ['S', 5.65, 9.75, 2.62, 2.82, 0, 0.16, 0xb9bcbc],
    ['S', 0.2, 4.4, 5.55, 5.9, 0, 0.5, LIME], ['S', 11.1, 15.2, 5.55, 5.9, 0, 0.5, LIME], ['S', 0.5, 4.1, 5.15, 5.55, 0, 0.3, ROSE], ['S', 11.4, 14.9, 5.15, 5.55, 0, 0.3, ROSE],
    ['S', 4.8, 10.6, 6.8, 7.8, 0, 1.05, LIME], ['S', 0.5, 3.9, 6.8, 7.7, 0, 0.85, LIME], ['S', 11.7, 14.8, 6.8, 7.7, 0, 0.85, LIME], ...[5.2, 6, 9.2, 10].map((u) => ['S', u, u + 0.28, 6.25, 6.8, 0, 0.75, WINE]), ...[0.9, 3.1, 12.1, 14].map((u) => ['S', u, u + 0.24, 6.3, 6.8, 0, 0.6, WINE]),
    ['S', 4.35, 4.65, 5.9, 15, 0, 0.15, LIME], ['S', 10.85, 11.15, 5.9, 15, 0, 0.15, LIME], ['S', 0, 15.36, 15, 15.7, -0.3, 0.7, LIME],
  ],
  boards: [
    ['S', 1.05, 3.65, 2.57, 3.95, 0.32, 'gate', 0], ['S', 12, 14.6, 2.57, 3.95, 0.32, 'gate', 0], ['S', 7, 8.4, 4, 5.4, 0.33, 'medal', 0], ...[[0, 1.3], [3.4, 5.1], [10.3, 12.3], [14.3, 15.36]].map(([a, z]) => ['S', a, z, 0, 2.2, 0.14, 'blocks', 0]),
    ['S', 4.85, 10.55, 7.02, 7.72, 1.07, 'long', 0], ['S', 0.55, 3.85, 7, 7.62, 0.87, 'short', 0], ['S', 11.75, 14.75, 7, 7.62, 0.87, 'short', 0], ['S', 5.2, 10.2, 7.8, 10.3, 0.06, 'fan', 0],
    ['S', 4.7, 10.8, 11, 14.9, 0.05, 'loggia', 0], ['S', 0.4, 3.9, 11, 14.9, 0.05, 'twin', 0], ['S', 11.4, 14.9, 11, 14.9, 0.05, 'twin', 0], ['S', 0.9, 3.3, 10, 10.7, 0.05, 'panel', 0], ['S', 12, 14.4, 10, 10.7, 0.05, 'panel', 0],
  ],
  pictures: {
    loggia: arches(5, 260, false), twin: arches(2, 140, true), long: balusters(26), short: balusters(15),
    gate: [208, 110, (g, w, h) => {
      ground(g, w, h, '#f4f1ec'); const m = w / 2; for (const [r, c] of [[104, '#a5605b'], [100, '#f7f3ee'], [82, '#a5605b'], [78, '#f4f1ec'], [70, '#4a4a3e']]) (g.fillStyle = c), g.beginPath(), g.arc(m, h, r, Math.PI, 0), g.fill();
      (g.strokeStyle = '#a5605b'), (g.lineWidth = 3); for (let k = 0; k < 13; k++) { const a = Math.PI + ((k + 0.5) * Math.PI) / 13; g.beginPath(), g.arc(m + Math.cos(a) * 91, h + Math.sin(a) * 91, 6, a, a + 4), g.stroke(); }
      g.save(), g.beginPath(), g.arc(m, h, 70, Math.PI, 0), g.clip(); for (let y = 0; y < 8; y++) for (let x = 0; x < 12; x++) (g.fillStyle = ['#7a7350', '#5d6b4e', '#8a6248', '#5a5f5c'][(x * 3 + y * 5) % 4]), g.fillRect(m - 70 + x * 12, h - 72 + y * 9.4, 10.5, 8); g.restore();
    }],
    medal: [126, 126, (g, w, h) => {
      ground(g, w, h, '#6b3e38'); for (const [r, c] of [[60, '#c08a68'], [56, '#8f4a40'], [38, '#c9926c'], [12, '#8f4a40']]) (g.fillStyle = c), g.beginPath(), g.arc(63, 63, r, 0, 7), g.fill();
      for (let k = 0; k < 40; k++) (g.fillStyle = '#8f4a40'), g.beginPath(), g.arc(63 + Math.cos(k * 2.4) * (13 + k * 0.6), 63 + Math.sin(k * 2.4) * (13 + k * 0.6), 1.8, 0, 7), g.fill();
      [...'ENSAYAR'].forEach((c, k) => { const a = ((k - 3) * 38 * Math.PI) / 180; g.save(), g.translate(63 + Math.sin(a) * 47, 63 - Math.cos(a) * 47), g.rotate(a), says(g, c, 0, 0, 20, 'slab', 17, '#ecc9a4'), g.restore(); });
    }],
    blocks: [80, 110, (g, w, h) => { ground(g, w, h, '#f4f1ec'), (g.fillStyle = '#bdb6b0'); for (let r = 0; r < 5; r++) g.fillRect(0, r * 22, w, 2), g.fillRect(r % 2 ? 24 : 54, r * 22, 2, 22); }],
    fan: [250, 125, (g, w, h) => { ground(g, w, h, '#f4f1ec'); const m = w / 2, c = h * 1.02; for (const [r, k] of [[122, '#cfc6be'], [116, '#efdcd6'], [84, '#e2cdc6']]) (g.fillStyle = k), g.beginPath(), g.arc(m, c, r, Math.PI, 0), g.fill(); (g.fillStyle = '#f7f4ef'), g.beginPath(), g.ellipse(m, c, 58, 76, 0, Math.PI, 0), g.fill(), (g.fillStyle = '#59636a'); for (const [x, t] of [[-48, 44], [-22, 62], [4, 62], [30, 44]]) g.fillRect(m + x, h - t, 19, t); (g.fillStyle = '#fbf9f5'); for (const x of [-78, 64]) g.fillRect(m + x, h - 60, 14, 60); }],
    panel: [100, 30, (g, w, h) => { ground(g, w, h, '#8f4a48'), (g.fillStyle = '#e4c8c2'), g.fillRect(4, 4, w - 8, h - 8), (g.strokeStyle = '#a8706b'), (g.lineWidth = 2), g.beginPath(), g.moveTo(6, h / 2), g.lineTo(w / 2, 6), g.lineTo(w - 6, h / 2), g.lineTo(w / 2, h - 6), g.closePath(), g.stroke(); }],
  },
  glows: [['S', 7.7, 1.5, 3.6, 2.4, 1.9, 1.3]],
};

// ---- the long balconies over the snack bars, on the corner of Μοργκεντάου
const MILK = 0xf1ebdc, G0 = 4.1, G1 = 2.97, bays = [[1.1, 6.4], [7.1, 9.7], [10.4, 13.1], [13.8, 16.2], [16.8, 19]];
const counter = (back, spots) => [120, 44, (g, w, h) => { ground(g, w, h, back), spots.forEach((c, k) => { (g.fillStyle = c), g.beginPath(), g.ellipse(14 + ((k * 31) % 96), 12 + ((k * 17) % 22), 9 - (k % 3) * 2, 6, k, 0, 7), g.fill(); }); }];
const snacks = {
  name: 'nikis-iosif-morgentaou-n snacks', at: AT, seed: 10186, levels: 7, gf: G0, fh: G1, back: 0, first: 1, paint: MILK, slab: [0.3, 0xf2eee3], worn: 0.05,
  ring: [[63.8, 27.7, 1], [48.7, 43.6, 1], [34.2, 30.8, 0], [44.9, 18.8, 2], [46.2, 19.9, 2], [48.5, 17.4, 2], [49.6, 18.4, 2], [56.2, 11.1, 2], [57.9, 12.6, 2], [58.6, 11.8, 2], [62.9, 15.7, 2], [64.1, 14.3, 0], [70.3, 19.9, 1]],
  frames: { S: { wall: 1 }, E: { wall: 0 } }, storeys: { 1: [[0.8, 'blind'], [18.6, 'flats'], [19.34, 'blind']] }, flats: { rail: 'bars', iron: 0x8b8e90, cloth: 0xddd8cc },
  plain: [['S', 0, null, -0.8, G0, 0, 0xf1ebdc], ['E', 0, null, -0.8, G0, 0, 0xf1ebdc]],
  panes: [...bays.flatMap(([a, z], k) => [['S', a, z, 0.05, 2.35, 0.05, BIG, k === 1 ? SMALL : CAFE, k ? 3 : 5], ['S', a + 0.1, z - 0.1, 2.8, 3.2, 0.05, BIG, 0, 1]]), ['E', 0.6, 3.2, 0.05, 2.35, 0.05, BIG, CAFE, 3], ['E', 6, 7.4, 0, 2.4, 0.05, DOOR], ['E', 9, 14, 0.4, 2.4, 0.05, BIG, OFFICE, 3]],
  boxes: [...bays.flatMap(([a, z]) => [['S', a - 0.08, z + 0.08, 2.35, 2.45, 0, 0.12, 0xffffff], ['S', a - 0.08, a + 0.02, -0.4, 2.35, 0, 0.12, 0xffffff], ['S', z - 0.02, z + 0.08, -0.4, 2.35, 0, 0.12, 0xffffff]]), ...[1, 5.4, 9.9, 14.2, 18.4].map((u) => ['S', u, u + 0.07, G0 + 0.1, G0 + 6 * G1, 1.45, 1.52, 0x85898b]), ['S', 0, 19.34, G0 + 6 * G1 - 0.05, G0 + 6 * G1 + 0.3, -0.3, 1.5, 0xf2eee3]],
  boards: [['S', 4, 6.2, 0.05, 0.95, 0.1, 'pink', 0.1], ['S', 7.9, 9.6, 0.05, 0.9, 0.1, 'blue', 0.1], ['S', 10.5, 13, 0.05, 0.95, 0.1, 'blue', 0.1], ['S', 13.9, 16.1, 0.05, 0.95, 0.1, 'blue', 0.1], ['S', 16.9, 18.9, 0.05, 0.95, 0.1, 'wave', 0.2]],
  pictures: {
    pink: counter('#e58fae', ['#ffffff', '#c9486f', '#f6d9a0', '#ffffff', '#c9486f']), blue: counter('#5ab0d6', ['#e8933f', '#f2f0ea', '#d9503c', '#e8933f', '#f3d35a', '#e8933f']),
    wave: [120, 44, (g, w, h) => { ground(g, w, h, '#eef0ec'), (g.fillStyle = '#ecc53c'), g.beginPath(), g.moveTo(0, h), g.lineTo(0, 26); for (let x = 0; x <= w; x += 4) g.lineTo(x, 24 + Math.sin(x / 9) * 8); g.lineTo(w, h), g.fill(); }],
  },
  street: [['orange', 'S', 8.2, 3.6, 0.75], ['palm', 'S', 15.4, 3.6, 0.55], ['orange', 'S', 18.7, 3.6, 0.6]],
  glows: [['S', 4, 1.4, 3.6, 2.3, 2, 1.6], ['S', 11, 1.4, 4, 2.3, 2, 1.7], ['S', 16.5, 1.4, 4, 2.3, 2, 1.6]],
};
export const PORTRAITS = { '22_28': { 27008: castello, 27007: delmar, 27005: taverna, 14815: bow, 14816: consul, 14817: ensayar, 10186: snacks } };
