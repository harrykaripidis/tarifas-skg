// Τσιμισκή from Εθνικής Αμύνης to Αγγελάκη, north side, measured on panoramas of 2026 (mapillary 1859976921346349, 3772430112899221, 4440226222898421, 3224015724464965, 26828710723451736 of Tuesday 5 May, 1622769372157472 of Saturday 23 May, 28054129927532710, 1005027552358539 of a Sunday in August).
// The first two houses of the map are one white block of flats: the same balconies go on over both.
import { BIG, CAFE, CLOTHES, OFFICE, SMALL, entrance, ground, plate, says } from './draw.js';

const AT = [908, 538], ring = (...l) => l.map(([x, z, s]) => [+(x - AT[0]).toFixed(2), +(z - AT[1]).toFixed(2), s]), up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();

const MILK = 0xe9e6de, ASH = 0x8d8f91, G1 = 6.3, F1 = 3.2, flats = { rail: 'bars', iron: 0xc4c8c6, cloth: 0x5f7266, stripes: false }, small = (f, a, z, room = OFFICE) => up(6, (k) => [[f, a, z, G1 + F1 * k + 0.95, G1 + F1 * k + 2.4, 0.05, BIG, room, 2, k + 1]]);
const scrawl = (g, x, y, w, h, col, seed) => { (g.strokeStyle = col), (g.lineWidth = 5), (g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y + h * 0.7); for (let k = 1; k < 9; k++) g.quadraticCurveTo(x + (w * (k - 0.5)) / 8, y + ((k * seed) % 11) * h * 0.09, x + (w * k) / 8, y + h * (0.35 + ((k * seed * 3) % 7) * 0.09)); g.stroke(); };

// ---- the white flats: the stairs and the empty grey shop
const doors = entrance('S', 15.7, 18.9, 2.9, { wood: 0xc9ccce, glass: 0.05, light: 0, jamb: null });
const white = {
  name: 'tsimiski-amynis-angelaki-n white', at: AT, seed: 13030, levels: 7, gf: G1, fh: F1, back: 1, first: 1, paint: MILK, slab: [0.4, 0xf0eee8], flats,
  ring: ring([880.9, 517.5, 0], [888.8, 506.7, 0], [906.9, 519.7, 0], [898.3, 531.1, 1]), frames: { S: { wall: 3 } },
  storeys: { 3: [[4.6, 'flats', { tint: MILK }], [7, 'blind'], [13, 'flats', { tint: MILK }], [16.3, 'blind'], [22, 'flats', { tint: MILK }]] },
  plain: [['S', 0, 5.4, -0.8, G1, 0, 0xd8d3c8], ['S', 5.4, null, -0.8, G1, 0, ASH]],
  panes: [...doors.panes, ['S', 6, 9.7, 0.3, 3.9, 0.05, BIG, 0, 1], ['S', 11, 14.5, 0.3, 3.9, 0.05, BIG, 0, 1], ['S', 19.3, 21.2, 0.1, 3.6, 0.05, BIG, 0, 1], ...small('S', 5.1, 6.5), ...small('S', 14, 15.4)],
  boxes: [...doors.boxes, ['S', 15.7, 18.9, 2.95, 4.1, 0, 0.16, 0x3a3c3e], ...[0, 1, 2, 3].map((k) => ['S', 0.8, 4.9, -0.8, 0.02 + k * 0.24, 0.1, 1.5 - k * 0.35, 0xe6e2d8]), ...[[0, 0.7], [4.95, 5.95], [9.75, 10.95], [14.55, 15.6], [21.3, 22.05]].map(([a, z], k) => ['S', a, z, -0.8, 4.3, 0, 0.3, k ? ASH : 0xe6e2d8])],
  sweeps: [{ path: [['S', 5], ['S', 22.05]], profile: [[0, 4.3], [0.8, 4.3], [0.8, 5.3], [1.5, 5.9], [1.5, 6.4], [0, 6.4]], col: 0xa9a6a0 }],
  boards: [['S', 0.8, 4.9, 0.98, 3.9, 0.04, 'stair'], ['S', 5, 22, 4.3, 5.3, 0.84, 'ribs'], ['S', 6.1, 9.6, 1, 2.7, 0.09, 'tagA'], ['S', 11.1, 14.4, 0.6, 2.6, 0.09, 'tagB'], ['S', 15.8, 18.8, 3, 4.05, 0.2, 'eslm']],
  pictures: {
    stair: [160, 115, (g, w, h) => { ground(g, w, h, '#c9c3b7'), (g.fillStyle = '#8d877d'), g.beginPath(), g.moveTo(0, 0), g.lineTo(w, 0), g.lineTo(0, h * 0.8), g.fill(), (g.strokeStyle = '#4b4742'), (g.lineWidth = 3), g.beginPath(), g.moveTo(20, h), g.lineTo(w, 46), g.stroke(); }],
    ribs: [510, 26, (g, w, h) => { ground(g, w, h, '#b7b4ae'), (g.fillStyle = '#77746f'); for (let x = 2; x < w; x += 15) g.fillRect(x, 0, 3, h); }],
    tagA: [230, 112, (g, w, h) => { ground(g, w, h, '#59686a'), scrawl(g, 12, 6, 200, 78, '#e2dc4e', 7), scrawl(g, 8, 74, 70, 34, '#c9473c', 5); }],
    tagB: [230, 140, (g, w, h) => { ground(g, w, h, '#4d5a5e'), scrawl(g, 30, 4, 170, 40, '#eef1f1', 5), scrawl(g, 10, 44, 200, 88, '#b9c0c2', 7); }], eslm: plate(200, 70, '#2b2d2f', [['ESLM', 0.54, 'wide', 60, '#a9adaf']]),
  },
  glows: [['S', 10, 1.6, 6, 2.2, 2, 0.6]],
};

// ---- the same flats to the lane: the empty shop under the wooden canopy, on its round pillar
const WOOD = 0x5e4a38, INK = 0x34373b;
const wood = {
  name: 'tsimiski-amynis-angelaki-n wood', at: AT, seed: 13031, levels: 7, gf: G1, fh: F1, back: 1, first: 1, paint: MILK, slab: [0.4, 0xf0eee8], flats,
  ring: ring([906.9, 519.7, 0], [918.6, 524.7, 1], [908.8, 539.4, 1], [898.3, 531.1, 0]), frames: { E: { wall: 1 }, S: { wall: 2 } },
  storeys: { 1: [[4, 'flats', { tint: MILK }], [7.6, 'blind'], [12, 'flats', { tint: MILK }], [17.6, 'blind']], 2: [[3.4, 'blind'], [13.35, 'flats', { tint: MILK }]] },
  plain: [['S', 0, null, -0.8, G1, 0, INK], ['E', 0, 9, -0.8, G1, 0, INK], ['E', 9, null, -0.8, G1, 0, 0xd8d3c8]],
  panes: [['S', 2.7, 5.2, 0.2, 3.9, 0.05, BIG, 0, 2], ['S', 9, 12.9, 0.2, 3.9, 0.05, BIG, 0, 3], ['E', 0.5, 5, 0.2, 3.9, 0.05, BIG, 0, 3], ...small('S', 1, 2.5), ...small('E', 5, 6.6), ...small('E', 13.6, 15.2)],
  boxes: [['S', 0, 2.5, -0.8, 4.3, 0, 0.45, ASH], ['E', 5.2, 5.6, -0.8, 4.3, 0, 0.2, 0x24272a]],
  rounds: [['S', 11.7, 1.1, 0.7, -0.8, 3, 0x4a4d51, 0, 360, null, 10], ['S', 11.7, 1.1, 0.74, 3, 4.4, WOOD, 0, 360, null, 10]],
  sweeps: [{ path: [['S', 2.5], ['S'], ['E', 8]], profile: [[0, 4.35], [2, 4.35], [2, 4.7], [0.9, 4.75]], col: WOOD }, { path: [['S', 0], ['S'], ['E', 8]], profile: [[0.9, 4.72], [1.6, 5.8], [1.6, 6.4], [0, 6.4]], col: 0xe4e1d8 }],
  boards: [['S', 2.5, 13.3, 4.75, 5.75, 1.62, 'fins'], ['E', 0, 8, 4.75, 5.75, 1.62, 'fins'], ['S', 5.4, 8.8, 0, 3.9, 0.1, 'shutter'], ['S', 2.8, 5.1, 1.9, 2.8, 0.1, 'let'], ['S', 0.3, 2.2, 0.7, 2.6, 0.48, 'tag']],
  pictures: {
    fins: [330, 32, (g, w, h) => { ground(g, w, h, '#4a4643'), (g.fillStyle = '#8a5f36'); for (let x = 3; x < w; x += 12) g.fillRect(x, 0, 5, h); }],
    shutter: [220, 250, (g, w, h) => { ground(g, w, h, '#8f8c8e'), (g.fillStyle = '#716f72'); for (let y = 6; y < h; y += 11) g.fillRect(0, y, w, 3); for (const [x, y] of [[40, 150], [86, 146], [132, 152], [178, 148]]) (g.fillStyle = '#3a363c'), g.beginPath(), g.ellipse(x, y, 30, 46, 0.15, 0, 7), g.fill(), (g.fillStyle = '#c3a9bb'), g.beginPath(), g.ellipse(x, y, 24, 39, 0.15, 0, 7), g.fill(); }],
    let: plate(180, 70, '#eceff0', [['ΕΝΟΙΚΙΑΖΕΤΑΙ', 0.52, 'plain', 25, '#b03a34']]), tag: [130, 130, (g, w, h) => { ground(g, w, h, '#8d8f91'), scrawl(g, 10, 4, 100, 40, '#33363a', 5), scrawl(g, 16, 46, 90, 76, '#5b5e62', 7); }],
  },
  glows: [['S', 7, 1.6, 5, 2.2, 2, 0.5]],
};

// ---- the cream house of the Armenian centre: the blue awnings and Titania
const CREAM = 0xebe5d3, MINT = 0xa9d5d0, STONE = 0xd9d6cf, SOOT = 0x46474a, G3 = 5.3, F3 = 3.1, door = entrance('S', 16, 18.2, 3, { wood: 0x7a4a2c, glass: 0.2, light: 0, jamb: 0x55524e }), BAYS = [[0.9, 3.9], [4.7, 7.6], [8.4, 11.3], [12, 14.9]];
const titania = {
  name: 'tsimiski-amynis-angelaki-n titania', at: AT, seed: 31514, levels: 8, gf: G3, fh: F3, back: 1, first: 1, paint: CREAM, slab: [0.35, 0xf1eee4], flats: { rail: 'glass', iron: 0xdfe5df, cloth: 0x55705f, stripes: false },
  ring: ring([920.2, 535.3, 2], [946.9, 552, 1], [947, 553.5, 1], [943.2, 559.2, 1], [933.3, 559.6, 1], [914.7, 544.2, 1]), frames: { E: { wall: 2 }, C: { wall: 3 }, S: { wall: 4 }, W: { wall: 5 } },
  storeys: { 2: [[3.4, 'flats', { tint: CREAM }], [6.85, 'blind']], 3: [[3.3, 'blind'], [6.6, 'flats', { tint: CREAM }], [9.9, 'blind']], 4: [[24.1, 'flats', { tint: CREAM }]], 5: [[10.5, 'blind']] },
  plain: [['S', 0, 15.3, -0.8, G3, 0, MINT], ['S', 15.3, null, -0.8, G3, 0, STONE], ['C', 0, null, -0.8, G3, 0, STONE], ['E', 0, null, -0.8, G3, 0, STONE], ['W', 5.6, 9.7, 3.3, 4.5, 0.04, MINT]],
  panes: [
    ...door.panes, ['S', 16.1, 18.1, 3.2, 5, 0.05, BIG, OFFICE, 2], ...BAYS.map(([a, z], k) => ['S', a, z, 0.2, 2.9, 0.05, BIG, 0, 2]), ['S', 19.5, 23.6, 0.6, 3, 0.1, BIG, CAFE, 2], ['C', 0.6, 3.2, 0.6, 3, 0.1, BIG, CAFE, 1], ['C', 3.9, 6.6, 0.2, 3, 0.1, BIG, CAFE, 2], ['C', 7.2, 9.6, 0.2, 3, 0.1, BIG, CAFE, 2], ['E', 0.6, 5.6, 0.2, 3, 0.1, BIG, CAFE, 3],
    ...up(6, (k) => [['C', 0.7, 2.8, G3 + F3 * (k + 1) + 0.95, G3 + F3 * (k + 1) + 2.3, 0.05, BIG, OFFICE, 2, k + 2]]), ...up(7, (k) => [['C', 7.2, 9.2, G3 + F3 * k + 0.95, G3 + F3 * k + 2.3, 0.05, BIG, OFFICE, 2, k + 1], ['E', 4, 6, G3 + F3 * k + 0.95, G3 + F3 * k + 2.3, 0.05, BIG, OFFICE, 2, k + 1]]),
  ],
  boxes: [...door.boxes, ...[[0, 0.8], [4, 4.6], [7.7, 8.3], [11.4, 11.9], [15, 15.7], [18.4, 19]].map(([a, z]) => ['S', a, z, -0.8, G3, 0, 0.5, STONE]), ['S', 0.8, 15, 2.95, 3.2, 0, 0.3, 0x9da3a4], ['S', 19, 24.1, -0.8, 0.5, 0, 0.14, SOOT], ['C', 0, 9.9, -0.8, 0.15, 0, 0.14, SOOT], ['C', 3.3, 3.8, 0.1, 3.3, 0, 0.18, SOOT], ['C', 6.7, 7.1, 0.1, 3.3, 0, 0.18, SOOT], ['W', 9.7, 10.5, -0.8, G3, 0, 0.12, STONE]],
  sweeps: [{ path: [['S', 19], ['S'], ['C'], ['E', 5]], profile: [[0, 3.45], [0.3, 3.45], [0.3, 4.4], [0, 4.4]], col: 0xb4b6b8 }],
  cloths: [['S', 0.1, 15.3, 3.6, 1.3, 0.55, 0x3a8fc0], ['S', 19.2, 24, 3.5, 1.5, 0.5, 0xcfc8ba], ['C', 0.1, 9.8, 3.5, 1.6, 0.5, 0xcfc8ba]],
  boards: [['S', 20.4, 22.8, 3.45, 4.5, 0.34, 'titania', 0.5], ['C', 3.9, 6.3, 3.45, 4.5, 0.34, 'titania', 0.5], ['C', 0.3, 3.4, 3.65, 4.2, 0.34, 'bread', 0.3], ['S', 1.2, 3.6, 1.6, 2.6, 0.1, 'let'], ['W', 5.6, 9.7, -0.2, 3.1, 0.06, 'yg'], ['C', 0.5, 3, G3 + 0.6, G3 + 2.5, 0.06, 'armenia']],
  pictures: {
    titania: [190, 84, (g, w, h) => { ground(g, w, h, '#b4b6b8'), (g.fillStyle = '#d9d9d6'), g.beginPath(), g.ellipse(w / 2, h / 2, w / 2 - 2, h / 2 - 2, 0, 0, 7), g.fill(), (g.fillStyle = '#4a4b4e'), g.beginPath(), g.ellipse(w / 2, h / 2, w / 2 - 7, h / 2 - 7, 0, 0, 7), g.fill(), says(g, 'TITANIA', w / 2, h * 0.53, w * 0.74, 'didot', 36, '#f0efea'); }],
    bread: plate(240, 42, '#b4b6b8', [['άρτος • γλυκά • καφέ', 0.52, 'soft', 24, '#57413a']]), let: plate(180, 74, '#eef0ee', [['ΕΝΟΙΚΙΑΖΕΤΑΙ', 0.55, 'plain', 24, '#3d4247']]),
    yg: [246, 198, (g, w, h) => { ground(g, w, h, '#3d86b4'), (g.fillStyle = '#e9ecec'); for (const [x, y, a, b] of [[14, 20, 26, 70], [78, 20, 26, 70], [14, 78, 90, 26], [46, 90, 26, 94], [126, 20, 104, 28], [126, 20, 28, 164], [126, 156, 104, 28], [204, 96, 26, 88], [172, 90, 58, 26]]) g.fillRect(x, y, a, b); (g.fillStyle = 'rgba(40,50,60,.25)'); for (let y = 8; y < h; y += 11) g.fillRect(0, y, w, 2); }],
    armenia: plate(170, 130, '#eef0ee', [['ΑΡΜΕΝΙΚΟ ΚΕΝΤΡΟ', 0.2, 'plain', 19, '#3a5fa0'], ['ARMENIAN', 0.55, 'plain', 19, '#3a5fa0'], ['COMMUNITY CENTER', 0.75, 'plain', 19, '#3a5fa0']]),
  },
  glows: [['S', 21.5, 1.5, 4, 2.2, 1.9, 1.8], ['C', 5, 1.5, 8, 2.2, 1.9, 1.8]],
};
export const PORTRAITS = { '24_29': { 13030: white, 13031: wood, 31514: titania } };
