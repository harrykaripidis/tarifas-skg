// Πατριάρχου Ιωακείμ with Αναγνωστοπούλου in Κολωνάκι. Measured on Mapillary 740326367046552, 1212635786213579, 439647368213800 and 431183528969668 (May 2022), 761089948589776, 141409278410852 and 132206972723224 (April 2022), 482556330094945, 521608445938921 and 373574391259377 (November 2021).
// The real walls stand one to two metres off those of the map, so what was read off the photographs is stretched to the map's ends.
import { BIG, CAFE, CLOTHES, DOOR, OFFICE, PHARMACY, SHOP, SMALL, WINDOW, film, ground, plate, says } from './draw.js';

const AT = [577, -211];
const slats = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); };
const strokes = (g, x, y, wide, col, n = 9) => { (g.fillStyle = col); for (let k = 0; k < n; k++) g.fillRect(x + (wide * k) / n, y + (k % 3), (wide / n) * 0.6, 5 + (k % 2) * 2); };

/** The game counts heights from the lowest ground at a house, and Πατριάρχου Ιωακείμ climbs to the east: without this its shops would stand a metre deep in the pavement. low: fronts that lie at the foot and only have their upper parts raised. */
const lift = (by, house, low = []) => {
  const y = (f, v) => (v <= -0.8 || (low.includes(f) && v < 3.3) ? v : v + by), both = ([f, a, z, b, t, ...rest]) => [f, a, z, y(f, b), y(f, t), ...rest], one = ([f, a, z, b, ...rest]) => [f, a, z, low.includes(f) ? b : b + by, ...rest];
  const out = { ...house, gf: house.gf + by };
  for (const k of ['plain', 'panes', 'boxes', 'boards']) if (house[k]) out[k] = house[k].map(both);
  for (const k of ['rails', 'cloths']) if (house[k]) out[k] = house[k].map(one);
  return out;
};

const WHITE = 0xdedbd4, RAIL = 0xe9e7e1, WINE = 0x53302a;
const kalogirou = lift(0.6, {
  name: 'ioakeim-anagnostopoulou shoes', at: AT, seed: 18259, levels: 6, gf: 4.1, fh: 3.2, back: 0, first: 1, paint: WHITE, slab: [0.25, 0xe4e1da],
  ring: [[10.4, 3.4, 1], [26.8, -1.6, 0], [26.6, 16.4, 2], [14.3, 19.5, 0]],
  frames: { K: { wall: 0 } },
  storeys: { 0: [[17.15, 'blind']] },
  plain: [['K', 0, 13.1, -0.8, 4.1, 0, 0xb8aea0], ['K', 13.1, null, -0.8, 4.1, 0, WINE]],
  panes: [['K', 1.7, 7.6, 0.35, 2.95, 0.06, BIG, CLOTHES, 2], ['K', 7.8, 9.4, 0, 2.95, 0.06, SHOP, CLOTHES], ['K', 9.6, 12.7, 0.35, 2.95, 0.06, BIG, CLOTHES],
    ...[0, 1, 2, 3, 4].flatMap((k) => [[2.4, 5.7], [6.9, 9.2], [10.2, 12.6]].map(([a, z]) => ['K', a, z, 4.4 + 3.2 * k, 6.8 + 3.2 * k, 0.04, BIG, OFFICE, 1, k + 1])),
    ...[0, 1, 2, 3, 4].map((k) => ['K', 13.9, 16.5, 4.75 + 3.2 * k, 6.95 + 3.2 * k, 0.12, BIG, OFFICE, 1, k + 1])],
  boxes: [
    ['K', 1.45, 1.65, 0.1, 3.1, 0, 0.1, 0xb98a34], ['K', 12.75, 12.95, 0.1, 3.1, 0, 0.1, 0xb98a34], ['K', 1.45, 12.95, 2.96, 3.1, 0, 0.1, 0xb98a34], ['K', 1.45, 12.95, 0.1, 0.32, 0, 0.1, 0xb98a34],
    ['K', 13, 17.15, 2.72, 2.86, 0, 0.12, 0xe6e2da], ['K', 13, 13.15, -0.8, 2.72, 0, 0.12, 0xe6e2da],
    // each balcony has three white bands of concrete with air between them
    ...[0, 1, 2, 3, 4].flatMap((k) => { const y = 4.1 + 3.2 * k; return [['K', 0.4, 13.2, y - 0.2, y + 0.06, 0, 1.4, RAIL], ['K', 0.4, 13.2, y + 0.18, y + 0.5, 1.3, 1.4, RAIL], ['K', 0.4, 13.2, y + 0.72, y + 0.94, 1.3, 1.4, RAIL], ['K', 0.4, 0.5, y + 0.18, y + 0.94, 0, 1.3, RAIL], ['K', 13.1, 13.2, y + 0.18, y + 0.94, 0, 1.3, RAIL], ['K', 13.6, 16.8, y + 0.35, y + 0.6, 0, 0.3, RAIL]]; }),
    ['K', 13.3, 13.5, 4.1, 20.1, 0, 0.18, 0xcfccc6], ['K', 16.95, 17.15, 4.1, 20.1, 0, 0.18, 0xcfccc6], ['K', 0, 17.15, 20.02, 20.35, 0, 1.4, RAIL],
  ],
  cloths: [['K', 0.6, 5.6, 13.1, 1.6, 1, 0x2b3a86], ['K', 5.9, 12.7, 13.1, 1.6, 1, 0x2d4f7c], ['K', 8, 12.9, 9.95, 1.3, 0.35, 0x2f466e], ['K', 1.4, 13, 3.85, 0.6, 0.2, 0xd6cdb9]],
  boards: [['K', 5.9, 10.2, 3.15, 3.6, 0.07, 'ioakan-kalogirou', 0.25], ['K', 14, 16.3, -0.05, 2.7, 0.06, 'ioakan-gate']],
  pictures: {
    'ioakan-kalogirou': [470, 50, (g, w, h) => { ground(g, w, h, '#a99f90'), says(g, 'KALOGIROU', w * 0.56, h * 0.54, w * 0.72, 'plain', 38, '#8a6420'); (g.strokeStyle = '#8a6420'), (g.lineWidth = 6), g.beginPath(), g.moveTo(26, 9), g.lineTo(26, 41), g.moveTo(64, 9), g.lineTo(34, 25), g.lineTo(64, 41), g.stroke(); }],
    'ioakan-gate': [184, 220, (g, w, h) => { ground(g, w, h, '#2c1c1b'); (g.fillStyle = '#191112'); for (let k = 1; k < 6; k++) g.fillRect((w * k) / 6 - 1, 0, 3, h); g.fillRect(w / 2 - 3, 0, 6, h), (g.fillStyle = '#8d8174'), g.fillRect(w / 2 + 9, h * 0.52, 5, 20); }],
  },
  street: [['clear', 'K', 9.9, 10.9, 1.5, 'tree'], ['mulberry', 'K', 0.5, 1.6, 0.6], ['mulberry', 'K', 4.9, 1.6, 0.65], ['mulberry', 'K', 9.9, 1.6, 0.7], ['mulberry', 'K', 14.7, 1.6, 0.65]],
  rails: [['K', 5.6, 11.9, 0, 0.95, 1.95, 'bars', 0x3d3a36], ['K', 14, 17.1, -0.2, 0.95, 1.95, 'bars', 0x3d3a36]],
  glows: [['K', 4.6, 1.3, 3.4, 3, 2, 1.2], ['K', 11, 1.3, 2.8, 2.4, 2, 1.2]],
});

const CONCRETE = 0x857565, PIER = 0x94836f, BLACK = 0x25201f;
/** Two storeys of deep frames between bands of glass, the same on all sides. */
const office = (f, a, z, bays) => {
  const n = z - a, piers = [];
  for (let k = 0; k <= bays; k++) { const u = a + 0.12 + ((n - 0.24) * k) / bays; piers.push([f, u - 0.12, u + 0.12, 6.95, 12.4, 0, 0.45, PIER], [f, u - 0.12, u + 0.12, 15.35, 18.1, 0, 0.45, PIER]); }
  return {
    panes: [[f, a + 0.1, z - 0.1, 5.05, 6.2, 0.05, BIG, OFFICE, bays >> 1, 1], [f, a + 0.1, z - 0.1, 7.85, 9.5, 0.04, BIG, OFFICE, bays, 2], [f, a + 0.1, z - 0.1, 10.65, 12.2, 0.04, BIG, OFFICE, bays, 3], [f, a + 0.1, z - 0.1, 13.55, 14.8, 0.05, BIG, OFFICE, bays >> 1, 4], [f, a + 0.1, z - 0.1, 16.2, 17.9, 0.04, BIG, OFFICE, bays, 5]],
    boxes: [...piers, [f, a, z, 4.05, 5, 0, 0.3, CONCRETE], [f, a, z, 6.25, 6.95, 0, 0.45, CONCRETE], [f, a, z, 9.6, 9.85, 0, 0.45, PIER], [f, a, z, 12.4, 12.62, 0, 0.2, 0x3a2f2a], [f, a, z, 12.62, 13.5, 0, 0.45, CONCRETE], [f, a, z, 14.85, 15.35, 0, 0.45, CONCRETE], [f, a, z, 18.1, 18.75, 0, 0.5, CONCRETE]],
  };
};
const onN = office('N', 0, 19.42, 12), onC = office('C', 0, 9.73, 5), onW = office('W', 0, 18.2, 8);
/** Trellis with round tops before the tables on the side of the street of the square. */
function trellis(g, w, h) {
  ground(g, w, h, '#1d1614'); const n = 5, b = w / n;
  for (let k = 0; k < n; k++) {
    g.save(), g.beginPath(), g.moveTo(k * b + 3, h), g.lineTo(k * b + 3, h * 0.2), g.quadraticCurveTo(k * b + b / 2, -h * 0.1, (k + 1) * b - 3, h * 0.2), g.lineTo((k + 1) * b - 3, h), g.closePath(), g.clip();
    (g.fillStyle = '#2a1a15'), g.fillRect(k * b, 0, b, h), (g.strokeStyle = '#6e3524'), (g.lineWidth = 3), g.beginPath(); for (let x = -h; x < b + h; x += 13) g.moveTo(k * b + x, 0), g.lineTo(k * b + x + h, h), g.moveTo(k * b + x, 0), g.lineTo(k * b + x - h, h); g.stroke(), g.restore();
    (g.strokeStyle = '#7d3d29'), (g.lineWidth = 7), g.beginPath(), g.moveTo(k * b + 4, h), g.lineTo(k * b + 4, h * 0.2), g.quadraticCurveTo(k * b + b / 2, -h * 0.1, (k + 1) * b - 4, h * 0.2), g.lineTo((k + 1) * b - 4, h), g.stroke();
  }
}
const bank = lift(1, {
  name: 'ioakeim-anagnostopoulou bank', at: AT, seed: 18263, levels: 6, gf: 4.1, fh: 2.9, back: 0, first: 9, paint: CONCRETE, slab: [0.2, CONCRETE],
  // above the ground floor the house ends before the map's corner: the rest there is only a canopy
  ring: [[-8.2, 9, 1], [10.4, 3.4, 0], [14.3, 19.5, 2], [2.8, 23.2, 2], [7.5, 30.9, 0], [-2.9, 36.7, 1], [-14.4, 16.5, 1]],
  frames: { N: { wall: 0 }, W: { wall: 5 }, C: { wall: 6 } },
  storeys: { 0: [[19.42, 'blind']], 5: [[18.2, 'blind'], [23.24, 'blind', { tint: 0xc9b6a2 }]], 6: [[9.73, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.1, 0, BLACK], ['C', 0, null, -0.8, 4.1, 0, BLACK], ['W', 0, 18.2, -0.8, 4.1, 0, BLACK], ['W', 18.2, null, -0.8, 4.1, 0, 0x3a3634]],
  panes: [...onN.panes, ...onC.panes, ...onW.panes, ['N', 16.5, 19.1, -0.5, 3.3, 0.05, BIG, CAFE], ['C', 0.6, 4.6, 0.1, 3.4, 0.05, BIG, CAFE, 2], ['C', 5.4, 9.2, 0.1, 3.4, 0.05, BIG, CAFE, 2], ['W', 0.7, 6.2, 0.1, 3.7, 0.05, BIG, CAFE, 2], ['W', 6.8, 12.8, 0.1, 3.7, 0.05, BIG, CAFE, 2]],
  boxes: [...onN.boxes, ...onC.boxes, ...onW.boxes,
    ['N', 6.7, 22.9, 3.42, 3.68, 0, 1.5, 0x4a423f], ['N', 6.75, 7, -0.8, 3.4, 0, 0.2, 0x3a2d2a], ['N', 13.1, 13.35, -0.8, 3.4, 0, 0.2, 0x3a2d2a], ['N', 16.1, 16.4, -0.8, 3.4, 0, 0.2, 0x1c1918],
    ['N', 13.8, 15.1, 3.68, 4.6, 0.32, 0.9, 0xb9b8b2], ['N', 15.4, 16.6, 3.68, 4.45, 0.32, 0.9, 0xc6c5bf],
    ['C', 4.7, 5.3, -0.8, 4.05, 0, 0.35, 0x1b1817], ['C', 0, 0.45, -0.8, 4.05, 0, 0.3, 0x1b1817], ['C', 0.7, 4.5, 0, 1.05, 0.07, 0.5, 0x9c1a1c],
    ['W', 13.2, 13.7, -0.8, 4.05, 0, 0.4, 0x1b1817], ['W', 17.8, 18.3, -0.8, 4.05, 0, 0.4, 0x1b1817], ['W', 5, 14.5, 3.75, 4.02, 0, 1.6, 0x2a2523]],
  cloths: [['C', 1, 9.4, 3.6, 3, 0.9, 0x2a2626], ['W', 0.2, 11.6, 3.35, 3, 0.55, 0x6f8a6d]],
  boards: [['N', 0.15, 3.3, 0, 3.4, 0.06, 'ioakan-frost', 0.12], ['N', 3.45, 6.7, 0, 3.4, 0.06, 'ioakan-shut'], ['N', 7.05, 13.05, 2.55, 3.25, 0.25, 'ioakan-alpha', 0.5], ['N', 7.05, 13.05, 0, 2.55, 0.06, 'ioakan-cash', 0.2], ['N', 13.4, 16.05, 2.35, 3.3, 0.22, 'ioakan-wings', 0.12], ['N', 13.4, 16.05, 0, 2.35, 0.06, 'ioakan-small', 0.15],
    ['W', 0.2, 5.8, 0, 2.7, 3, 'ioakan-trellis'], ['W', 5.8, 11.4, 0, 2.7, 3, 'ioakan-trellis'], ['W', 13.8, 17.7, 0, 3.9, 0.06, 'ioakan-stairs', 0.1], ['W', 18.5, 23.1, 0, 5.4, 0.08, 'ioakan-garage']],
  pictures: {
    'ioakan-frost': [330, 350, (g, w, h) => { ground(g, w, h, '#1c1a1a'); (g.fillStyle = '#56645f'), g.fillRect(8, h * 0.3, w * 0.68, h * 0.68), (g.fillStyle = '#39433f'), g.fillRect(8, 8, w * 0.68, h * 0.25), (g.fillStyle = '#2c302f'), g.fillRect(w * 0.74, 8, w * 0.23, h * 0.96); (g.strokeStyle = '#1b211f'), (g.lineWidth = 9), g.beginPath(), g.arc(w * 0.36, h * 0.6, 62, 0, 7), g.stroke(), (g.lineWidth = 13), g.beginPath(), g.moveTo(w * 0.36, h * 0.47), g.lineTo(w * 0.36, h * 0.73), g.moveTo(w * 0.36, h * 0.6), g.lineTo(w * 0.46, h * 0.5), g.moveTo(w * 0.36, h * 0.6), g.lineTo(w * 0.46, h * 0.71), g.stroke(); }],
    'ioakan-shut': [160, 170, slats('#38262a', '#261a1c')],
    'ioakan-alpha': [600, 70, (g, w, h) => { ground(g, w, h, '#b9b6b1'), says(g, 'ALPHA BANK', w * 0.57, h * 0.54, w * 0.52, 'plain', 46, '#1c3563'); (g.fillStyle = '#1c3563'), g.beginPath(), g.arc(w * 0.2, h / 2, 25, 0, 7), g.fill(), (g.strokeStyle = '#d9dde2'), (g.lineWidth = 4), g.beginPath(), g.arc(w * 0.19, h / 2, 10, 0, 7), g.moveTo(w * 0.225, 22), g.lineTo(w * 0.205, 35), g.lineTo(w * 0.225, 48), g.stroke(); }],
    'ioakan-cash': [480, 204, (g, w, h) => { film(6, '#3c4346')(g, w, h); for (const x of [0.52, 0.68]) (g.fillStyle = '#c3c6c8'), g.fillRect(w * x, h * 0.12, w * 0.12, h * 0.75), (g.fillStyle = '#1c3f86'), g.fillRect(w * x, h * 0.12, w * 0.12, h * 0.16), (g.fillStyle = '#5e87b8'), g.fillRect(w * (x + 0.02), h * 0.35, w * 0.08, h * 0.17), (g.fillStyle = '#44484b'), g.fillRect(w * (x + 0.02), h * 0.58, w * 0.08, h * 0.08); }],
    'ioakan-wings': [320, 115, (g, w, h) => { ground(g, w, h, '#dcdad5'); (g.fillStyle = '#24211f'); for (const s of [-1, 1]) for (let k = 0; k < 4; k++) g.fillRect(w / 2 + (s > 0 ? 10 : -10 - (58 - k * 11)), 16 + k * 11, 58 - k * 11, 7); g.fillRect(w / 2 - 5, 12, 10, 52), strokes(g, w * 0.14, h * 0.76, w * 0.72, '#35312e', 17); }],
    'ioakan-small': [250, 220, (g, w, h) => { film(3, '#544a42')(g, w, h), (g.fillStyle = '#a62420'), g.fillRect(w * 0.08, h * 0.5, w * 0.22, h * 0.4), (g.fillStyle = '#e4ddd2'), g.fillRect(w * 0.1, h * 0.16, w * 0.18, h * 0.26); }],
    'ioakan-trellis': [560, 270, trellis],
    'ioakan-stairs': [300, 300, (g, w, h) => { ground(g, w, h, '#1f1b19'); (g.fillStyle = '#4d443b'), g.fillRect(w * 0.08, h * 0.08, w * 0.84, h * 0.4); for (let k = 0; k < 11; k++) (g.fillStyle = k % 2 ? '#8d8479' : '#5f584f'), g.fillRect(w * (0.24 - 0.018 * k), h * (0.48 + 0.046 * k), w * (0.52 + 0.036 * k), h * 0.047); (g.fillStyle = '#d8c79c'); for (const x of [0.3, 0.5, 0.7]) g.fillRect(w * x, h * 0.12, 12, 5); }],
    'ioakan-garage': [440, 516, (g, w, h) => { ground(g, w, h, '#e3e1dc'); (g.fillStyle = '#34322f'); for (const y of [0, 0.17, 0.41, 0.52]) g.fillRect(0, h * y, w, 8); for (const [x, a, z] of [[0, 0, 1], [0.3, 0, 0.17], [0.72, 0, 0.17], [0.15, 0.17, 0.41], [0.85, 0.17, 0.41], [0.4, 0.41, 0.52], [0.98, 0, 1]]) g.fillRect(w * x, h * a, 8, h * (z - a)); (g.fillStyle = '#1a1918'), g.fillRect(w * 0.07, h * 0.56, w * 0.86, h * 0.44), (g.fillStyle = '#3b3937'), g.beginPath(), g.moveTo(w * 0.07, h), g.lineTo(w * 0.33, h * 0.78), g.lineTo(w * 0.67, h * 0.78), g.lineTo(w * 0.93, h), g.fill(); says(g, 'A', w / 2, h * 0.26, 80, 'slab', 58, '#b98d4c'), says(g, 'Angelos', w / 2, h * 0.355, 150, 'slab', 30, '#b98d4c'); }],
  },
  street: [['mulberry', 'N', 7.2, 1.6, 0.65], ['mulberry', 'C', 5.6, 3.8, 1], ['bush', 'C', 7.6, 4.3, 0.8], ['mulberry', 'W', 1.5, 4.2, 0.9]],
  rails: [['N', 0.3, 5.8, 0.3, 0.95, 1.95, 'bars', 0x3d3a36], ['N', 8.4, 13, -0.1, 0.95, 1.95, 'bars', 0x3d3a36], ['N', 13.6, 18, -0.5, 0.95, 1.95, 'bars', 0x3d3a36], ['N', 14.5, 20, -0.6, 0.95, 14, 'bars', 0x3f6b58]],
  glows: [['N', 10, 1.4, 3, 2.6, 2.2, 1], ['C', 5, 1.8, 3.6, 3, 2.2, 1.1]],
}, ['C', 'W']);

const CHALK = 0xe9e4da, NIGHT = 0x2c2c2e, RED = 0xb8202c;
const flat = [0, 1, 2].map((k) => 4.2 + 3.2 * k);
const lapin = {
  name: 'ioakeim-anagnostopoulou lapin', at: AT, seed: 20116, levels: 5, gf: 4.2, fh: 3.2, back: 0, first: 1, sun: true, paint: CHALK, slab: [0.2, 0xe3ded3], flats: { rail: 'bars', iron: 0x8b8983, cloth: 0x2d6f5a, stripes: false },
  ring: [[36.1, -49.6, 0], [42.6, -41.7, 2], [42.5, -37.2, 2], [39.6, -35.5, 2], [40, -31.8, 2], [42.2, -32.1, 0], [44.5, -21.3, 1], [18.7, -14.1, 1], [8.3, -32.2, 1]],
  frames: { S: { wall: 6 }, L: { wall: 7 }, B: { wall: 8 } },
  storeys: { 7: [[4.7, 'flats', { cloth: false }], [8.5, 'blind'], [13, 'flats', { cloth: false }], [16.2, 'blind'], [20.88, 'flats', { cloth: false }]] },
  plain: [['L', 0, null, -0.8, 4.2, 0, 0xddd3c8], ['S', 0, null, -0.8, 4.2, 0, 0xddd6cc], ['B', 0, null, -0.8, 4.2, 0, 0xd2ccc0]],
  panes: [['L', 1.6, 4.4, 0, 2.95, 0.05, BIG, CLOTHES], ['L', 5.7, 8.2, 0.3, 2.95, 0.05, SHOP, CLOTHES], ['L', 9.4, 12.2, 0.2, 3.1, 0.05, BIG, CLOTHES], ['L', 13.4, 15.9, 0, 2.5, 0.05, SHOP, CLOTHES], ['L', 16.9, 20.2, 0.3, 3.1, 0.05, BIG, CLOTHES],
    ['S', 0.8, 4.2, 0.3, 3.1, 0.05, BIG, CLOTHES], ['S', 5, 8.4, 0.3, 3.1, 0.05, BIG, CLOTHES], ['S', 9.6, 11.2, 0, 2.7, 0.05, DOOR], ['S', 12.2, 16.8, 0.2, 3.1, 0.05, BIG, SMALL, 2], ['S', 18, 25.8, 0.2, 3.1, 0.05, BIG, CLOTHES, 3],
    ...flat.flatMap((y, k) => [['L', 5.2, 8.1, y, y + 3.18, 0.04, WINDOW, 0, 1, k + 1], ['L', 13.2, 16, y, y + 3.18, 0.04, WINDOW, 0, 1, k + 1]])],
  boxes: [['L', 9.25, 9.4, 0, 3.2, 0, 0.1, 0xf0eee9], ['L', 12.2, 12.35, 0, 3.2, 0, 0.1, 0xf0eee9], ['L', 13.25, 13.4, 0, 2.6, 0, 0.1, 0xf0eee9], ['L', 15.9, 16.05, 0, 2.6, 0, 0.1, 0xf0eee9], ['L', 8.55, 8.75, -0.8, 4.2, 0, 0.05, 0xc9beb2],
    ['L', -0.2, 20.88, 13.6, 13.8, 0, 1.5, 0xe3ded3], ['L', 0, 20.88, 16.98, 17.2, 0, 1.2, 0xe3ded3], ['S', 0, 26.8, 16.99, 17.19, 0, 1.1, 0xe3ded3], ['L', 14, 15.2, 6.7, 6.8, 0, 0.6, NIGHT]],
  cloths: [['L', -0.3, 8.75, 3.95, 2.2, 1.05, NIGHT], ['L', 8.85, 20.9, 4.05, 1.7, 1, RED], ['S', 0.1, 9.2, 4.05, 1.7, 1, RED],
    ['L', 0.3, 8.6, 16.7, 1.9, 0.9, 0x1f6f56], ['L', 8.9, 15.8, 16.7, 1.8, 0.5, 0x7d968a], ['L', 16.2, 20.6, 16.7, 1.8, 0.4, 0xb9c0ae], ['L', 8.6, 12.9, 13.3, 1.3, 0.4, 0x2d7d64], ['L', 0.2, 4.6, 7.2, 1.2, 1, 0xece8df], ['L', 16.4, 20.7, 10.4, 1.2, 1, 0xece8df]],
  boards: [['L', 0.6, 3.4, 3.1, 3.65, 0, 'ioakan-petridis', 0, 'cloth'], ['L', 5, 7.8, 3.1, 3.65, 0, 'ioakan-petridis', 0, 'cloth'], ['L', 4.5, 5.5, 1.7, 1.95, 0.05, 'ioakan-petridis2'], ['L', 13.4, 15.9, 2.65, 3.1, 0.06, 'ioakan-lapin', 0.15],
    ...[9.2, 12.2, 15.2, 18.1].map((u) => ['L', u, u + 2.4, 3.23, 3.47, 0, 'ioakan-valance', 0, 'cloth']), ...[0.6, 3.6, 6.6].map((u) => ['S', u, u + 2.4, 3.23, 3.47, 0, 'ioakan-valance', 0, 'cloth']), ['L', 16.4, 20.6, 5.5, 6.8, 1.3, 'ioakan-georges']],
  pictures: {
    'ioakan-petridis': [330, 66, (g, w, h) => { ground(g, w, h, '#2c2c2e'); (g.fillStyle = '#eceae6'), g.fillRect(6, 12, 20, 42), g.fillRect(32, 12, 20, 42), (g.fillStyle = '#2c2c2e'), g.fillRect(13, 12, 5, 30), g.fillRect(39, 24, 5, 30), says(g, 'Πετρίδης', w * 0.59, h * 0.5, w * 0.7, 'brush', 50, '#eceae6'); }],
    'ioakan-petridis2': plate(130, 34, '#ddd3c8', [['Πετρίδης', 0.52, 'brush', 25, '#2a2826']]),
    'ioakan-lapin': plate(300, 54, '#ddd3c8', [['LAPIN HOUSE', 0.54, 'plain', 38, '#6f6d6b']]),
    'ioakan-valance': plate(260, 28, '#b8202c', [['LAPIN HOUSE', 0.54, 'plain', 21, '#f2dcdc']]),
    'ioakan-georges': plate(340, 106, '#ece8df', [['Georges', 0.45, 'brush', 58, '#4b4642']]),
  },
  street: [['clear', 'L', 8.1, 2.9, 1.5, 'tree'], ['clear', 'L', 22.9, 6.4, 1.5, 'tree'], ['mulberry', 'L', 2.8, 2.4, 0.6], ['orange', 'L', 12.5, 3.8, 0.8], ['bush', 'L', 14.6, 4.4, 1], ['pine', 'L', 18, 4.6, 1.3]],
  glows: [['L', 3, 1.3, 3, 2.4, 2, 1], ['L', 11, 1.3, 3, 2.4, 2, 1.1], ['L', 18.5, 1.3, 3, 2.6, 2, 1.1]],
};

const PEARL = 0xcfc9bd, BRONZE = 0x3b342f;
const up = [0, 1, 2, 3].map((k) => 3.8 + 3.05 * k);
const chemist = lift(1.3, {
  name: 'ioakeim-anagnostopoulou chemist', at: AT, seed: 18254, levels: 6, gf: 3.8, fh: 3.05, back: 1, first: 9, paint: PEARL, slab: [0.22, 0xd8d3c8],
  ring: [[26.8, -1.6, 1], [43.2, -6.6, 2], [49.9, 18.6, 1], [54.6, 16.9, 2], [57.2, 26.1, 2], [49.4, 28.2, 2], [40.4, 28.8, 2], [38.9, 23.5, 2], [32.5, 26.6, 2], [26.4, 26.2, 0]],
  frames: { G: { wall: 0 } },
  storeys: { 0: [[17.1, 'blind']] },
  plain: [['G', 0, null, -0.8, 3.8, 0, BRONZE]],
  panes: [['G', 1.6, 3.1, 0, 2.6, 0.05, DOOR], ['G', 3.9, 8.1, 0.25, 2.6, 0.05, BIG, CLOTHES, 2], ['G', 9.6, 13, 0.1, 2.75, 0.05, BIG, PHARMACY, 2], ['G', 13.9, 16.6, 0.1, 2.75, 0.05, BIG, PHARMACY, 2],
    ...up.flatMap((y, k) => [['G', 0.4, 1.7, y + 0.35, y + 2.4, 0.04, BIG, OFFICE, 1, k + 1], ['G', 9.8, 12.7, y + 0.9, y + 2.4, 0.04, BIG, OFFICE, 2, k + 1], ['G', 4, 8.1, y + 0.9, y + 2.45, 0.68, BIG, OFFICE, 3, k + 1], ['G', 13.6, 16.5, y + 0.9, y + 2.45, 0.68, BIG, OFFICE, 2, k + 1]])],
  boxes: [...up.flatMap((y) => [['G', 3.7, 8.4, y - 0.1, y + 2.75, 0, 0.64, PEARL], ['G', 13.3, 16.8, y - 0.1, y + 2.75, 0, 0.64, PEARL], ['G', 8.4, 13.3, y - 0.1, y + 0.7, 0, 0.64, 0xd6d0c4], ['G', 0.2, 3.7, y - 0.1, y + 0.1, 0, 0.9, 0xd8d3c8]]),
    ['G', 0, 17.1, 15.9, 16.2, 0, 0.95, 0xdedad0],
    ['G', 9.05, 9.3, 0, 2.8, 0, 0.08, 0x3fae4a], ['G', 13.3, 13.5, 0, 2.8, 0, 0.08, 0x3fae4a], ['G', 8.35, 8.6, -0.8, 3, 0, 0.12, 0x5a5049],
    // the cross of the chemist stands out over the pavement
    ['G', 8.25, 8.4, 3, 4.1, 0.95, 1.25, 0x1f7a45], ['G', 8.25, 8.4, 3.4, 3.7, 0.65, 1.55, 0x1f7a45]],
  rails: [...up.map((y) => ['G', 0.25, 3.65, y + 0.1, 0.9, 0.85, 'ornate', 0x77736c]), ...up.map((y) => ['G', 8.45, 13.25, y + 0.7, 0.3, 0.58, 'bars', 0x77736c]), ['G', 1.5, 8.2, 0.35, 0.95, 1.95, 'bars', 0x3d3a36]],
  cloths: [['G', 0.4, 3.3, 3.3, 1.5, 0.7, 0x3a3a3c], ['G', 3.5, 8.2, 3.3, 1.5, 0.7, 0x3a3a3c]],
  boards: [['G', 8.8, 17, 2.9, 3.55, 0.2, 'ioakan-chemist', 0.6]],
  pictures: { 'ioakan-chemist': [690, 55, (g, w, h) => { ground(g, w, h, '#453b35'), says(g, 'φαρμακείο', w * 0.52, h * 0.45, w * 0.4, 'plain', 42, '#d9efe0'), (g.fillStyle = '#4fd06a'), g.fillRect(w * 0.16, h * 0.87, w * 0.82, 4), g.fillRect(24, 8, 12, 38), g.fillRect(11, 21, 38, 12), strokes(g, w * 0.77, h * 0.42, w * 0.2, '#c9d2ca', 9); }] },
  street: [['clear', 'G', 4.5, 10.8, 1.5, 'tree'], ['clear', 'G', 12, 10.8, 1.5, 'tree'], ['mulberry', 'G', 3.3, 1.6, 1.15], ['mulberry', 'G', 9.2, 1.6, 0.55]],
  glows: [['G', 11.4, 1.3, 3, 2.6, 2, 1], ['G', 15.2, 1.3, 2.4, 2.2, 2, 0.8]],
});

const CREAM = 0xe4dac2, POST = 0x2e3a38;
const storey = [4.7, 9.3];
const windows = (f, axes, col) => ({
  panes: storey.flatMap((y, k) => axes.map((u) => [f, u - 0.6, u + 0.6, y + 0.8, y + 3.1, 0.05, BIG, OFFICE, 1, k + 1])),
  boxes: storey.flatMap((y) => axes.flatMap((u) => [[f, u - 0.85, u + 0.85, y + 3.2, y + 3.4, 0, 0.22, col], [f, u - 0.75, u + 0.75, y + 0.62, y + 0.76, 0, 0.16, col]])),
});
const onY = windows('Y', [2.4, 7, 11.6], 0xefe7d3), onE = windows('E', [2, 5.8, 9.8, 13.6], 0xefe2c4);
const kafeneio = {
  name: 'ioakeim-anagnostopoulou lykovrisi', at: AT, seed: 20090, levels: 3, gf: 4.7, fh: 4.6, back: 0, first: 9, paint: CREAM, slab: [0.2, 0xefe7d3],
  ring: [[-11, -44.4, 1], [-2.8, -31, 1], [-14.8, -23.8, 2], [-18.7, -30.2, 2], [-20.1, -29.3, 2], [-24.4, -36.3, 0]],
  frames: { E: { wall: 0 }, Y: { wall: 1 } },
  storeys: { 0: [[15.67, 'blind']], 1: [[13.97, 'blind']] },
  plain: [['E', 0, null, -0.8, 4.7, 0, 0xdccba4], ['Y', 0, null, -0.8, 4.7, 0, 0xdccba4]],
  panes: [...onY.panes, ...onE.panes, ['Y', 1, 3.6, 0, 3, 0.05, BIG, CAFE], ['Y', 5.6, 8.2, 0, 3, 0.05, BIG, CAFE], ['Y', 9.9, 11.4, 0, 2.9, 0.05, DOOR], ['E', 2.6, 4.4, 0, 2.9, 0.05, SHOP, CAFE], ['E', 8.8, 11, 0, 2.9, 0.05, SHOP, CAFE]],
  boxes: [...onY.boxes, ...onE.boxes,
    ...[['Y', 13.97, 8], ['E', 15.67, 9]].flatMap(([f, z, n]) => [[f, 0, z, 4.6, 4.85, 0, 0.25, 0xefe7d3], [f, 0, z, 9.15, 9.35, 0, 0.18, 0xefe7d3], [f, 0, z, 13.55, 13.8, 0, 1, 0x4c4a4c], [f, 0, z, 13.8, 14.5, 0, 0.35, 0xefe7d3], [f, 0, 0.5, 4.85, 13.5, 0, 0.12, 0xefe7d3], [f, z - 0.5, z, 4.85, 13.5, 0, 0.12, 0xefe7d3], ...Array.from({ length: n }, (_, k) => [f, 0.5 + ((z - 1.2) * k) / (n - 1), 0.72 + ((z - 1.2) * k) / (n - 1), 13.1, 13.54, 0, 0.8, 0xefe7d3])]),
    ['Y', 5.4, 8.6, 9.36, 9.55, 0, 1, 0xefe7d3], ['Y', 5.4, 8.6, 4.86, 5, 0, 1, 0xefe7d3],
    ...[0.2, 4.3, 8.4, 12.5].map((u) => ['Y', u, u + 0.16, -0.8, 3.35, 4, 4.16, POST]), ['Y', 0.2, 12.66, 2.75, 2.87, 4.02, 4.14, POST], ['Y', 0.2, 12.66, 0.75, 0.87, 4.02, 4.14, POST]],
  cloths: [['Y', 0, 12.9, 4.4, 4.3, 1, 0xd8cbb0], ['E', 0.4, 5.6, 3.9, 1.8, 0.8, 0x2a2b45], ['E', 5.7, 7.6, 3.9, 1.8, 0.8, 0xd9b25a], ['E', 7.7, 13, 3.9, 1.8, 0.8, 0x2a2b45], ['Y', 5.5, 8.5, 8.3, 1.2, 0.8, 0xb9a98c]],
  boards: [['Y', 0.6, 3, 1.95, 3.35, 4.2, 'ioakan-lykovrisi', 0.12], ['Y', 8.5, 9.6, 0.7, 1.9, 0.07, 'ioakan-lykovrisi'], ['Y', 11.7, 12.8, 0.7, 1.9, 0.07, 'ioakan-lykovrisi']],
  pictures: { 'ioakan-lykovrisi': [270, 158, (g, w, h) => { ground(g, w, h, '#2b2623'); (g.strokeStyle = '#c79a5a'), (g.lineWidth = 3); for (let k = 0; k < 9; k++) { const a = Math.PI * (1.12 + 0.095 * k); g.beginPath(), g.moveTo(w / 2 + 34 * Math.cos(a), h * 0.45 + 24 * Math.sin(a)), g.lineTo(w / 2 + 66 * Math.cos(a), h * 0.45 + 46 * Math.sin(a)), g.stroke(); } g.beginPath(), g.ellipse(w / 2, h * 0.52, 104, 46, 0, 0, 7), g.stroke(), (g.fillStyle = '#2b2623'), g.fillRect(w * 0.08, h * 0.4, w * 0.84, h * 0.26), says(g, 'LYKOVRISI', w / 2, h * 0.53, w * 0.8, 'plain', 38, '#ece5da'), strokes(g, w * 0.3, h * 0.7, w * 0.4, '#c79a5a', 10); }] },
  street: [['orange', 'Y', 3, 7, 1], ['mulberry', 'Y', 8, 9, 0.8], ['mulberry', 'Y', 13, 7, 0.7], ['orange', 'Y', -9, 12.5, 1.4], ['plane', 'Y', -5, 14.5, 0.9], ['orange', 'Y', -1, 17, 1.4], ['orange', 'Y', 2.5, 13.5, 1.3], ['bush', 'Y', -3.4, 16.4, 0.8], ['bush', 'Y', 0.5, 15.5, 0.8]],
  rails: [['Y', 5.45, 8.55, 9.55, 1, 0.95, 'ornate', 0x2b2927], ['Y', 5.45, 8.55, 5, 1, 0.95, 'ornate', 0x2b2927]],
  glows: [['Y', 4, 2, 3.6, 3, 2.2, 1.2], ['Y', 9, 2, 3.6, 3, 2.2, 1.2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '20_26': { 18259: kalogirou, 18263: bank, 20116: lapin, 18254: chemist, 20090: kafeneio } };
