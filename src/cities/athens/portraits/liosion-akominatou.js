// Λιοσίων with Ακομινάτου. Measured on Mapillary 529618695395280, 556705749324079, 688630245766000 and 419496113095065 (February 2022), and on 929523534673093, 1193743828020243, 481007297071392 and 836990290997475 (August 2022).
// The map draws the ochre house out to the edge of its canopy: its walls stand 1.6 m behind that, and so does the nursery school behind its fence.
import { BIG, CAFE, DOOR, MARKET, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-917, -1592];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const PACKS = ['#c8402f', '#e0b83a', '#3f7f4f', '#d9d4c6', '#3a68a8', '#d77a2c', '#8a3a6a'];
const packs = (g, r, x, y, w, h, a, b) => { for (let j = y; j < y + h; j += b) for (let i = x; i < x + w - a * 0.6; i += a) (g.fillStyle = PACKS[(r() * 7) | 0]), g.fillRect(i, j, a - 2, b - 3); };
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); };
const strokes = (g, x, y, w, h, col, r) => { (g.fillStyle = col); for (let i = x; i < x + w; i += h * 0.9) g.fillRect(i, y, h * (0.35 + 0.4 * r()), h); };

/** The open shop: a dark door, panes, and racks of crisps out on the pavement. */
const goods = (seed, door) => (g, w, h) => {
  const r = dice(seed); ground(g, w, h, '#2a2d2e');
  packs(g, r, w * door, h * 0.14, w * (1 - door), h * 0.3, 13, 24); (g.fillStyle = 'rgba(38,42,44,.68)'), g.fillRect(0, 0, w, h * 0.5);
  for (let k = 0; k < 4; k++) { const y = h * (0.46 + 0.125 * k); (g.fillStyle = '#1c1b1c'), g.fillRect(w * (door + 0.04), y, w * (0.93 - door), h * 0.12); for (let x = w * (door + 0.05); x < w * 0.94; x += 8 + 7 * r()) (g.fillStyle = PACKS[(r() * 7) | 0]), g.fillRect(x, y + h * (0.02 + 0.035 * r()), 6 + 5 * r(), h * 0.065); (g.fillStyle = 'rgba(20,18,20,.28)'), g.fillRect(w * (door + 0.04), y, w * (0.93 - door), h * 0.12); }
  (g.fillStyle = '#17191b'), g.fillRect(w * 0.03, h * 0.1, w * (door - 0.06), h * 0.88);
  (g.fillStyle = '#c9ccca'); for (const x of [0, door - 0.02, (1 + door) / 2, 0.985]) g.fillRect(w * x, 0, 5, h * 0.5); g.fillRect(0, h * 0.07, w, 5);
};
function sumaya(g, w, h) {
  ground(g, w, h, '#e6ded8'); const r = dice(5);
  says(g, 'SUMAYA MINI MARKET', w * 0.52, h * 0.17, w * 0.62, 'plain', h * 0.24, '#c4545c'), says(g, 'ΠΑΝΤΟΠΩΛΕΙΟ', w * 0.5, h * 0.42, w * 0.44, 'plain', h * 0.24, '#4a4648');
  packs(g, r, w * 0.12, h * 0.6, w * 0.78, h * 0.26, 24, 32); (g.fillStyle = '#b9cdd2'), g.fillRect(0, h * 0.93, w, h * 0.07);
  (g.fillStyle = '#7d4444'), g.fillRect(w * 0.06, h * 0.1, w * 0.05, h * 0.36), (g.fillStyle = '#4d4b50'), g.fillRect(w * 0.12, h * 0.12, w * 0.04, h * 0.32), (g.fillStyle = '#a56a50'), g.fillRect(w * 0.84, h * 0.2, w * 0.12, h * 0.3);
}
function blank(g, w, h) { ground(g, w, h, '#d8d8d2'); (g.fillStyle = 'rgba(120,125,120,.13)'); for (let k = 0; k < 9; k++) g.fillRect(w * (0.08 + 0.1 * k), h * (0.25 + 0.05 * (k % 3)), w * 0.05, h * 0.45); (g.strokeStyle = '#8b8c88'), (g.lineWidth = 3), g.strokeRect(1, 1, w - 2, h - 2); }
function bazaar(g, w, h) {
  ground(g, w, h, '#2f8f55'); says(g, 'ΠΑΝΤΟΠΩΛΕΙΟ', w * 0.52, h * 0.16, w * 0.56, 'plain', h * 0.22, '#e9f2e4'), says(g, 'MB MINI MARKET', w * 0.52, h * 0.4, w * 0.58, 'plain', h * 0.2, '#f3d9d0');
  (g.fillStyle = '#e6d39a'), g.fillRect(0, h * 0.55, w, h * 0.3), packs(g, dice(9), w * 0.03, h * 0.58, w * 0.94, h * 0.24, 17, 17), (g.fillStyle = '#c3303a'), g.fillRect(0, h * 0.86, w, h * 0.14);
  for (const x of [0.09, 0.9]) (g.fillStyle = '#f1efe6'), g.beginPath(), g.arc(w * x, h * 0.27, h * 0.2, 0, 7), g.fill(), (g.fillStyle = '#b8483a'), g.fillRect(w * x - 9, h * 0.18, 18, h * 0.18);
}
/** Teal corner with a throw-up in thin black lines that nobody can read. */
function teal(g, w, h) {
  ground(g, w, h, '#79c3c4'); (g.strokeStyle = '#33474a'), (g.lineWidth = 2.5);
  for (let k = 0; k < 6; k++) { const x = w * (0.2 + 0.12 * k), y = h * (0.42 + 0.04 * (k % 2)); g.beginPath(), g.ellipse(x, y, w * 0.085, h * 0.17, 0.25, 0, 7), g.stroke(), g.beginPath(), g.ellipse(x + 4, y - 6, w * 0.035, h * 0.07, -0.3, 0.6, 5.6), g.stroke(); }
  (g.fillStyle = 'rgba(70,90,85,.25)'), g.fillRect(0, h * 0.92, w, h * 0.08);
}
const animals = (g, w, h) => { ground(g, w, h, '#d99a68'); (g.fillStyle = '#8a4a30'), g.beginPath(), g.ellipse(w * 0.24, h * 0.1, w * 0.08, h * 0.03, 0, 0, 7), g.fill(), g.fillRect(w * 0.72, h * 0.07, w * 0.1, h * 0.05), g.fillRect(w * 0.8, h * 0.04, w * 0.03, h * 0.07); (g.fillStyle = '#77685a'), g.fillRect(w * 0.03, h * 0.2, w * 0.36, h * 0.8), g.fillRect(w * 0.68, h * 0.2, w * 0.28, h * 0.8); (g.fillStyle = '#e3c64a'), g.fillRect(w * 0.46, h * 0.32, w * 0.15, h * 0.2), (g.fillStyle = '#6a4a86'), g.fillRect(w * 0.46, h * 0.54, w * 0.15, h * 0.1); };

const OCHRE = 0xa89770, BROWN = 0x7d6c57, DARK = 0x4a4238, SLAB = 0xa39a8a, TEAL = 0x79c3c4;
const Y = [4.9, 8.5, 12.1];
const ochre = {
  name: 'liosion-akominatou ochre', at: AT, seed: 19656, levels: 4, gf: 4.9, fh: 3.6, back: 0, first: 1, paint: OCHRE, slab: [0.2, SLAB], worn: 0.6,
  ring: [[-23.9, -11, 0], [-18.8, -12.6, 1], [-16.4, -12.5, 1], [-9.2, 4, 1], [-11.2, 6.2, 1], [-25.1, 4.7, 0]],
  frames: { N: { wall: 1 }, L: { wall: 2 }, C: { wall: 3 }, S: { wall: 4 } },
  storeys: { 1: [[2.4, 'blind']], 2: [[4.4, 'blind', { tint: BROWN }], [12.2, 'blind'], [18, 'blind', { tint: BROWN }]], 3: [[2.97, 'blind', { tint: BROWN }]], 4: [[13.98, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.9, 0, 0xc9c5b8], ['L', 0, null, -0.8, 4.9, 0, 0xd2cfc4], ['C', 0, null, -0.8, 4.9, 0, 0xd2cfc4], ['S', 0, 6.6, -0.8, 4.9, 0, 0xb5a67e], ['S', 6.6, null, -0.8, 4.9, 0, 0xc9c5b8]],
  panes: [
    ...Y.flatMap((y, k) => [['L', 4.9, 5.65, y + 0.9, y + 2.6, 0.04, WINDOW, 0, 1, k + 1], ['L', 7.35, 9.4, y + 0.9, y + 2.7, 0.04, WINDOW, 0, 1, k + 1], ['L', 11, 11.7, y + 0.9, y + 2.6, 0.04, WINDOW, 0, 1, k + 1], ['L', 13, 15.2, y + 0.15, y + 2.6, 0.04, WINDOW, 0, 1, k + 1], ['L', 15.7, 16.9, y + 0.15, y + 2.6, 0.04, WINDOW, 0, 1, k + 1],
      ['L', 0.7, 2.7, y + 0.15, y + 2.6, 0.04, WINDOW, 0, 1, k + 1], ['C', 0.4, 2.5, y + 0.15, y + 2.6, 0.04, WINDOW, 0, 1, k + 1], ['S', 7.6, 9, y + 0.9, y + 2.5, 0.04, WINDOW, 0, 1, k + 1], ['S', 3, 4.6, y + 0.9, y + 2.5, 0.04, WINDOW, 0, 1, k + 1]]),
    ['S', 1, 2.2, 0, 2.5, 0.05, DOOR], ['S', 4.4, 5.6, 0, 2.5, 0.05, DOOR],
  ],
  boxes: [
    ['L', -0.9, 18, 3.62, 3.84, 0, 1.6, 0xc3c0b6], ['C', -0.7, 3.8, 3.63, 3.83, 0, 1.58, 0xc3c0b6], ['S', 5.5, 14.6, 3.64, 3.82, 0, 1.2, 0xc3c0b6],
    ['L', -1.1, 10.3, 3.72, 5.1, 1.62, 1.8, 0x9a9a94], ['C', -0.8, 4, 3.73, 5.09, 1.6, 1.78, 0x9a9a94], ['S', 8.4, 14.7, 3.74, 5.08, 1.2, 1.36, 0x9a9a94],
    ['L', 14, 17.7, 2.85, 4.2, 1.62, 1.75, 0x4a6a55], ['L', 0, 2.65, -0.8, 2.85, 0, 0.06, TEAL], ['L', 7.2, 7.8, -0.8, 2.95, 0, 0.1, TEAL], ['L', 10.6, 11.3, -0.8, 2.95, 0, 0.1, TEAL], ['S', 6.6, 13.98, -0.8, 2.85, 0, 0.06, TEAL], ['S', 8, 10.6, -0.1, 2.4, 0.06, 0.1, 0x8ccbca],
    ['L', 13.1, 14.3, 3.84, 4.5, 0.5, 1.1, 0xcfcfc8],
    ...Y.slice(1).flatMap((y) => [['L', -0.8, 4.6, y - 0.2, y + 0.35, 0, 1.3, 0x8d7f6c], ['C', -0.55, 3.7, y - 0.19, y + 0.34, 0, 1.28, 0x8d7f6c], ['S', 9.6, 14.5, y - 0.18, y + 0.33, 0, 1, 0x8d7f6c]]),
    ...Y.map((y) => ['L', 12.4, 17.2, y - 0.15, y + 0.3, 0, 1, 0x7c705f]),
    ['L', 4.4, 4.7, 4.9, 15.5, 0, 0.12, 0xb3a27b], ['L', 11.9, 12.2, 4.9, 15.5, 0, 0.12, 0xb3a27b],
    ['L', -0.4, 18, 15.5, 15.8, 0, 0.7, 0x75695a], ['C', -0.35, 3.4, 15.51, 15.79, 0, 0.68, 0x75695a], ['S', 0, 14.3, 15.52, 15.78, 0, 0.6, 0x75695a],
  ],
  rails: [...Y.slice(1).flatMap((y) => [['L', -0.8, 4.6, y + 0.35, 0.65, 1.25, 'bars', DARK], ['C', -0.5, 3.6, y + 0.35, 0.65, 1.23, 'bars', DARK], ['S', 9.6, 14.4, y + 0.35, 0.65, 0.95, 'bars', DARK]]), ...Y.map((y) => ['L', 12.4, 17.2, y + 0.3, 0.7, 0.95, 'bars', DARK])],
  boards: [
    ['L', -1.05, 4.65, 3.75, 5.07, 1.83, 'sumaya'], ['L', 4.7, 10.28, 3.75, 5.07, 1.83, 'blank'], ['C', -0.75, 3.95, 3.76, 5.06, 1.81, 'sumaya'], ['S', 8.45, 14.65, 3.77, 5.05, 1.39, 'blank'],
    ['L', 14.03, 17.67, 2.87, 4.18, 1.78, 'bazaar', 0.12], ['C', 0, 2.97, 0, 2.85, 0.05, 'teal'],
    ['L', 2.7, 7.15, 0, 2.85, 0.06, 'shop', 0.15], ['L', 7.85, 10.55, 0, 2.85, 0.06, 'racks', 0.15], ['L', 11.35, 14.15, 0, 2.95, 0.06, 'animals'], ['L', 14.25, 17.05, 0, 2.7, 0.06, 'racks', 0.15], ['L', 14.25, 17.05, 2.7, 3.15, 0.08, 'purple'],
  ],
  pictures: { sumaya: [480, 111, sumaya], blank: [330, 80, blank], bazaar: [340, 122, bazaar], teal: [220, 210, teal], shop: [360, 230, goods(3, 0.28)], racks: [200, 200, goods(8, 0.3)], animals: [190, 200, animals], purple: plate(250, 40, '#4b2350', [['ΨΙΛΙΚΑ - ΜΙΝΙ', 0.54, 'plain', 25, '#cfa9cc']]) },
  glows: [['L', 5, 1.2, 2.8, 2.6, 1.8, 1], ['L', 15.6, 1.2, 2.6, 2, 1.8, 1]],
  // The trees the game has far out belong to the other side of the street.
  street: [['orange', 'L', 18.9, 0.9, 1.2], ...[0, 1, 2, 4, 5, 6, 7, 8, 9].map((k) => ['bollard', 'L', 1 + 1.6 * k, 4.5])],
};

const LONG = 29.53, IN = -4;
function waves(g, w, h) { // the map of Europe and Asia that hangs over the front of the café
  ground(g, w, h, '#3b2a40'); g.save(), g.translate(w * 0.05, h * 0.2); const a = w * 0.9, b = h * 0.74; (g.fillStyle = '#7fb9c4'), g.fillRect(0, 0, a, b);
  const land = (col, pts) => { (g.fillStyle = col), g.beginPath(); for (const [x, y] of pts) g.lineTo(a * x, b * y); g.fill(); };
  land('#c9c98a', [[0.12, 0.5], [0.2, 0.36], [0.3, 0.38], [0.28, 0.1], [0.42, 0.02], [0.5, 0.2], [1, 0.16], [1, 0.62], [0.9, 0.86], [0.82, 0.6], [0.7, 0.62], [0.62, 0.86], [0.5, 0.66], [0.38, 0.55], [0.3, 0.62], [0.2, 0.6]]);
  land('#d6c27c', [[0.1, 0.78], [0.3, 0.72], [0.5, 0.78], [0.6, 1], [0.12, 1]]), land('#8fb585', [[0.5, 0.2], [1, 0.16], [1, 0.4], [0.6, 0.45]]), land('#7fb9c4', [[0.42, 0.55], [0.54, 0.52], [0.54, 0.58], [0.44, 0.61]]);
  g.translate(a * 0.64, b * 0.2), g.rotate(-0.13), says(g, 'ΡΩΣΙΚΟ ΚΑΦΕΝΕΙΟ', 0, -b * 0.04, a * 0.7, 'slab', b * 0.13, '#2b2f33'), says(g, '“ τα 40 κύματα”', a * 0.05, b * 0.11, a * 0.56, 'slab', b * 0.12, '#2b2f33'), g.restore();
}
const wood = (g, w, h) => { ground(g, w, h, '#c9812e'); (g.fillStyle = '#8a5219'); for (let y = 0; y < h; y += 9) g.fillRect(0, y, w, 2); };
/** A shop deep under the arcade: sign, dark glass, something red inside. */
const deep = (back, col, name, under, mid) => (g, w, h) => { ground(g, w, h, '#24272a'); (g.fillStyle = back), g.fillRect(0, 0, w, h * 0.17), says(g, name, w / 2, h * 0.07, w * 0.92, 'plain', h * 0.095, col); if (under) says(g, under, w / 2, h * 0.14, w * 0.9, 'plain', h * 0.045, '#4a3a38'); (g.strokeStyle = '#4d5256'), (g.lineWidth = 1); for (let y = h * 0.2; y < h; y += 7) g.beginPath(), g.moveTo(0, y), g.lineTo(w, y), g.stroke(); (g.fillStyle = mid), g.fillRect(w * 0.48, h * 0.6, w * 0.48, h * 0.24); (g.fillStyle = '#7d8182'); for (const x of [0, 0.46, 0.98]) g.fillRect(w * x, h * 0.17, 4, h); };
const keys = (g, w, h) => { ground(g, w, h, '#b9b6a8'); (g.fillStyle = '#caa02e'), g.fillRect(0, h * 0.14, w, h * 0.16), (g.fillStyle = '#34312c'), g.fillRect(w * 0.08, h * 0.34, w * 0.84, h * 0.5), (g.fillStyle = '#d8a62a'), g.fillRect(w * 0.1, h * 0.36, w * 0.34, h * 0.3), (g.fillStyle = '#c33a2c'), g.fillRect(w * 0.5, h * 0.62, w * 0.36, h * 0.07); };
const key = (g, w, h) => { ground(g, w, h, '#565d5c'); (g.strokeStyle = '#7fe0b0'), (g.lineWidth = 3), g.beginPath(), g.arc(w / 2, h * 0.68, w * 0.2, 0, 7), g.moveTo(w / 2, h * 0.58), g.lineTo(w / 2, h * 0.18), g.lineTo(w * 0.68, h * 0.18), g.moveTo(w / 2, h * 0.28), g.lineTo(w * 0.66, h * 0.28), g.stroke(); };
const market = (g, w, h) => { goods(21, 0.35)(g, w, h); (g.fillStyle = '#e3dfd2'), g.fillRect(0, 0, w, h * 0.13), says(g, 'MARKET', w * 0.7, h * 0.07, w * 0.5, 'plain', h * 0.1, '#23262a'), (g.fillStyle = '#d99a2b'), g.fillRect(0, h * 0.13, w, h * 0.11), says(g, 'MINI MARKET', w * 0.3, h * 0.19, w * 0.5, 'plain', h * 0.075, '#7a2320'); };
const POST = 0x8f8b84, CREAM = 0xd9cfb9;
const cafe = {
  name: 'liosion-akominatou waves', at: AT, seed: 30302, levels: 7, gf: 4.7, fh: 3, back: 1, first: 1, sun: true, paint: 0xbdb3a3, slab: [0.22, 0xd2ccc0], worn: 0.3,
  flats: { rail: 'bars', iron: 0xd5d6d0, cloth: 0x3c6b52 },
  ring: [[14.6, 10.5, 1], [0.3, -15.3, 2], [16.3, -23.8, 2], [21.9, -13.5, 2], [20.2, -12.7, 2], [28.5, 3.5, 0]],
  frames: { D: { wall: 0 }, A: { wall: 0, from: [0, IN], to: [LONG, IN] }, end: { wall: 0, from: [0, 0], to: [0, IN] } },
  storeys: { 0: [[9.8, 'flats'], [19.6, 'flats'], [LONG, 'flats']] },
  plain: [['A', 0, null, -0.8, 4.7, 0, 0x5d5650], ['end', 0, null, -0.8, 4.7, 0, 0x2484a8]],
  panes: [['A', 0.5, 4, 0, 3, 0.05, BIG, CAFE], ['A', 12.6, 17.6, 0, 3.2, 0.05, BIG, CAFE, 2], ['A', 18.2, 20.2, 0, 3, 0.05, SHOP, CAFE]],
  boxes: [
    ...[0.6, 7.9, 11.4, 21.3, 24.6, 28].map((u) => ['D', u, u + 0.5, -0.8, 4.7, -0.65, 0, POST]), ['D', 4.45, 4.95, -0.8, 4.7, -0.65, 0, POST],
    ['D', 14.7, 15.3, -0.8, 4.7, -0.65, 0, 0x6d5a45], ['D', 18.7, 19.3, -0.8, 4.7, -0.65, 0, 0x6d5a45], ['D', 0, LONG, 4.35, 4.7, -0.3, 0, 0x5b514a],
    ['D', 1.12, 4.43, 0.95, 1.05, -0.35, -0.05, 0xb5712c], ['D', 1.12, 4.43, 2, 4.33, -0.25, -0.12, 0x3b2a40], ['D', 15.32, 18.68, 1.95, 4.34, -0.2, -0.14, CREAM], ['D', 15.32, 18.68, -0.3, 0.75, -0.4, -0.1, 0xb87328], ['end', 0.2, 3.8, 1.7, 2.05, 0, 0.03, 0x6d5d4c],
  ],
  floors: [['D', [[0, 0], [LONG, 0], [LONG, IN - 0.05], [0, IN - 0.05]], 4.68, false, 0x8a8278]],
  cloths: [['D', 0.6, 9, 7.45, 1.8, 1.2, 0x5d6b52], ['D', 10.2, 18.8, 7.45, 1.8, 1.3, 0x3c6b52], ['D', 20, 28.8, 7.45, 1.8, 1.3, 0x55745a], ['D', 10.2, 18.8, 10.45, 1.6, 1.1, 0x44735a], ['D', 20, 28.8, 13.45, 1.6, 1.2, 0x2f7a5c]],
  hedges: [['D', 15.5, 18.5, -0.25, 1.4]],
  boards: [
    ['D', 1.14, 4.41, 2.02, 4.31, -0.09, 'waves'], ['D', 14.68, 15.32, 0, 2.7, 0.03, 'wood'], ['D', 18.68, 19.32, 0, 2.7, 0.03, 'wood'], ['D', 10.6, 11.2, 2.9, 4.2, -0.3, 'key', 0.3],
    ['A', 4.3, 7.1, 0, 3.8, 0.06, 'paint', 0.05], ['A', 7.6, 10.5, 0, 3.8, 0.06, 'lathe'], ['A', 10.8, 12.2, 0, 3.8, 0.06, 'keys', 0.12], ['A', 20.6, 22.4, 2.9, 3.7, 0.08, 'red', 0.2], ['A', 20.6, 22.4, 0, 2.85, 0.06, 'shut'], ['A', 24.2, 29.3, 0, 3.8, 0.06, 'market', 0.25],
  ],
  pictures: { waves: [400, 280, waves], wood: [50, 160, wood], key: [60, 130, key], paint: [180, 244, deep('#b9aca0', '#a8282c', 'ΧΡΩΜΑΤΑ', 'ΕΡΓΑΛΕΙΑ', '#a02a2c')], lathe: [180, 236, deep('#a59a8c', '#96322e', 'ΡΕΚΤΙΦΙΕ', 'ΚΥΛΙΝΔΡΩΝ', '#24272a')], keys: [110, 260, keys], red: [150, 66, (g, w, h) => { ground(g, w, h, '#a8262b'), strokes(g, w * 0.1, h * 0.3, w * 0.75, h * 0.4, '#efe6df', dice(4)); }], shut: [130, 200, roller('#8a8b88', '#666866')], market: [300, 223, market] },
  glows: [['A', 15, 1.5, 3.4, 3, 2.2, 1], ['A', 26.5, 1.5, 3.2, 3, 2.2, 1.1], ['A', 2.4, 1.4, 2.6, 2, 2, 0.8]],
  street: [['clear', 'D', 4.8, 2.8, 2, 'tree'], ['clear', 'D', -3.8, 2.3, 2, 'tree'], ['mulberry', 'D', 11.8, 2.1, 0.85], ['mulberry', 'D', 21.8, 2.1, 1.2], ['planter', 'D', 2, 0.4], ['planter', 'D', 3.4, 0.4], ...[2.5, 5.5, 8.5, 14.4, 17].map((u) => ['bollard', 'D', u, 2.6])],
};

const WIDE = 21.41;
const school = plate(230, 150, '#d9d8d2', [['ΣΧΟΛΗ ΘΕΩΡΗΤΙΚΗΣ', 0.17, 'slab', 19, '#2b2f3a'], ['& ΠΡΑΚΤΙΚΗΣ ΕΚΠ/ΣΗΣ', 0.4, 'slab', 18, '#2b2f3a'], ['ΥΠΟΨΗΦΙΩΝ ΟΔΗΓΩΝ', 0.63, 'slab', 19, '#2b2f3a']]);
const upright = (text) => (g, w, h) => { ground(g, w, h, '#a92a2b'); const n = text.length; [...text].forEach((c, k) => says(g, c, w / 2, (h * (k + 0.5)) / n, w * 0.8, 'plain', w * 0.62, '#efe6df')); };
function grille(g, w, h) { ground(g, w, h, '#a39880'); (g.fillStyle = '#4a3230'), g.fillRect(w * 0.02, h * 0.5, w * 0.96, h * 0.42), (g.fillStyle = '#7a3030'), g.fillRect(w * 0.04, h * 0.56, w * 0.7, h * 0.13), (g.fillStyle = '#d2cfc2'); for (let x = 0; x < w; x += 13) g.fillRect(x, 0, 2.5, h); for (const y of [0, 0.44, 0.5, 0.93]) g.fillRect(0, h * y, w, 7); for (const x of [0.38, 0.76]) g.fillRect(w * x, h * 0.45, 8, h * 0.5); }
const hall = (g, w, h) => { ground(g, w, h, '#b9a878'); (g.fillStyle = '#3d3a32'); for (const [x, a] of [[0.05, 0.24], [0.33, 0.34], [0.71, 0.24]]) g.fillRect(w * x, h * 0.4, w * a, h * 0.42), g.fillRect(w * x, h * 0.05, w * a, h * 0.3); };
const posts = [0.05, 2.7, 5.7, 9.2, 12.5, 15.8, 19.4];
const courier = {
  name: 'liosion-akominatou courier', at: AT, seed: 30303, levels: 7, gf: 4.6, fh: 2.95, back: 0, first: 1, sun: true, paint: 0xa3927f, slab: [0.28, 0xc9b19e], worn: 0.25,
  flats: { rail: 'ornate', iron: 0x6f6c64, cloth: 0x3f7a60 },
  ring: [[23.6, 6, 2], [24.8, 8.3, 2], [28.3, 6.2, 2], [30.7, 6.2, 2], [30.4, 3.3, 0], [40.8, 3.9, 1], [39.8, 25.9, 1], [33.8, 29.6, 1], [30.4, 25.9, 1], [26.1, 28.6, 1], [14.6, 10.5, 0]],
  frames: { D: { wall: 9 }, E: { wall: 8 }, F: { wall: 7 }, G: { wall: 6 }, H: { wall: 5 }, A: { wall: 9, from: [0, IN], to: [WIDE, IN] }, end: { wall: 9, from: [WIDE, IN], to: [WIDE, 0] } },
  storeys: { 9: [[0.5, 'blind', { tint: 0xc4a68f }], [7.4, 'flats'], [14.4, 'flats', { cloth: 0x7f9470 }], [WIDE, 'flats']] },
  plain: [['A', 0, null, -0.8, 4.6, 0, 0x574d45], ['end', 0, null, -0.8, 4.6, 0, 0x6b6058], ...['E', 'F', 'G', 'H'].map((f) => [f, 0, null, -0.8, 4.6, 0, 0x81766a])],
  panes: [['A', 0.3, 2.2, 0, 2.2, 0.05, DOOR], ['A', 14.4, 17.5, 0, 2.8, 0.05, BIG, SMALL], ['A', 18, 20.8, 0, 2.8, 0.05, BIG, SMALL], ['G', 1, 5.8, 0.1, 3, 0.05, BIG, OFFICE, 2], ['E', 0.8, 4.2, 0.1, 3, 0.05, BIG, MARKET]],
  boxes: [...posts.map((u, k) => ['D', u, u + 0.6, -0.8, 4.6, -0.7, 0, k ? 0x77706a : 0xbda28e]), ['D', 0, WIDE, 4.2, 4.6, -0.3, 0, 0x51473f], ['D', 0.66, 0.78, 0, 4.2, -0.2, -0.08, 0xd5d0c4],
    ['D', 13.12, 15.78, 3, 4.18, -0.2, -0.14, 0xb9b8a6], ['D', 16.42, 19.38, 2.3, 4.19, -0.2, -0.14, CREAM]],
  floors: [['D', [[0, 0], [WIDE, 0], [WIDE, IN - 0.05], [0, IN - 0.05]], 4.58, false, 0xa39786]],
  cloths: [['D', 7.6, 14.2, 7.1, 2, 1.5, 0x8b8d88], ['D', 9.9, 12.4, 4.2, 1.4, 0.6, 0xc9b28c]],
  boards: [['A', 0.2, 2.3, 2.25, 3.65, 0.08, 'school', 0.05], ['A', 2.4, 4.4, 0.8, 3.4, 0.06, 'posters'], ['A', 4.5, 5, 1.4, 4, 0.12, 'left'], ['A', 5.05, 10, 0, 3.9, 0.06, 'grille'], ['A', 10.05, 10.55, 1.7, 4, 0.12, 'right'], ['A', 11, 13, 0, 3.9, 0.06, 'hall', 0.04], ['A', 14.2, 17.7, 2.85, 3.5, 0.08, 'blue', 0.05]],
  pictures: { school, left: [50, 250, (g, w, h) => { ground(g, w, h, '#a92a2b'); const r = dice(6); (g.fillStyle = '#efe6df'); for (let k = 0; k < 7; k++) g.fillRect(w * 0.25, h * (0.05 + 0.135 * k), w * (0.25 + 0.3 * r()), h * 0.08); }], right: [50, 230, upright('КУРИЕРСК')], grille: [300, 236, grille], hall: [120, 220, hall],
    posters: [130, 165, (g, w, h) => { ground(g, w, h, '#5b514c'); const r = dice(12); for (let k = 0; k < 4; k++) (g.fillStyle = k % 2 ? '#a5333a' : '#8a3038'), g.fillRect(w * 0.06, h * (0.04 + 0.24 * k), w * 0.88, h * 0.2), strokes(g, w * 0.12, h * (0.09 + 0.24 * k), w * 0.7, h * 0.08, '#dccfca', r); }], blue: [300, 60, (g, w, h) => { ground(g, w, h, '#24788f'); (g.fillStyle = '#7a2a3a'), g.fillRect(w * 0.32, h * 0.2, w * 0.1, h * 0.6); }] },
  glows: [['A', 16, 1.4, 3, 2.4, 2, 0.8]],
  street: [['bush', 'D', 13.8, 0.6, 1.3], ['bush', 'D', 15.4, 0.7, 1.5], ['bush', 'D', 16.6, 0.6, 1.1], ...[1.5, 8.5, 11, 17.6].map((u) => ['bollard', 'D', u, 2.6])],
};

/** The long piece on the side wall, silver and green over black, drawn as shapes and no word. */
function piece(g, w, h) {
  ground(g, w, h, '#a8a399'); const r = dice(31), top = h * 0.24; (g.fillStyle = '#6e4a35'); for (let k = 0; k < 16; k++) g.beginPath(), g.ellipse(w * (0.05 + 0.06 * k), top + h * 0.12 * r(), w * 0.05, h * 0.09, 0, 0, 7), g.fill();
  (g.lineJoin = 'round'); const SHAPES = [[[0, 0], [0.9, 0.1], [0.75, 0.35], [0.4, 0.3], [0.45, 0.55], [0.9, 0.6], [0.7, 1], [0, 0.9]], [[0.1, 0.1], [0.6, 0], [1, 0.9], [0.7, 1], [0.5, 0.6], [0.3, 0.95], [0, 0.8]], [[0, 0.2], [0.35, 0], [0.5, 0.4], [0.8, 0], [1, 0.3], [0.65, 0.6], [0.8, 1], [0.3, 0.9]]];
  for (let row = 0; row < 2; row++) for (let k = 0; k < 11; k++) { // two rows of interlocked shapes
    const x = w * (0.03 + 0.084 * k), y = top + h * (0.05 + 0.32 * row + 0.05 * r()), a = w * 0.112, b = h * (0.32 + 0.06 * r()), pts = SHAPES[(k + row) % 3];
    g.beginPath(); for (const [p, q] of pts) g.lineTo(x + a * p, y + b * q); g.closePath(), (g.fillStyle = (k * 2 + row) % 5 === 0 ? '#3fa077' : row ? '#8d918c' : '#a9ad95'), g.fill(), (g.strokeStyle = '#1b1c1e'), (g.lineWidth = 6), g.stroke();
    (g.strokeStyle = k % 3 ? '#1b1c1e' : '#4fb58a'), (g.lineWidth = 2.5), g.beginPath(), g.arc(x + a * 0.45, y + b * 0.5, a * (0.12 + 0.12 * r()), 3 * r(), 3 + 3 * r()), g.moveTo(x + a * 0.1, y + b * 0.2), g.quadraticCurveTo(x + a * 0.8, y + b * 0.3, x + a * 0.6, y + b * 0.9), g.stroke();
  }
  (g.fillStyle = '#a19a8c'); for (let k = 0; k < 14; k++) g.beginPath(), g.ellipse(w * r(), h * (0.9 + 0.08 * r()), w * 0.06, h * 0.05, 0, 0, 7), g.fill();
}
function georgian(g, w, h) {
  ground(g, w, h, '#e4e0d8'); const RED = '#b02a36', BLUE = '#2f3578'; for (const [x, y, c] of [[0, 0, BLUE], [w, 0, BLUE], [0, h, RED], [w, h, RED]]) (g.fillStyle = c), g.beginPath(), g.arc(x, y, h * 0.24, 0, 7), g.fill();
  [['რესტორანი', BLUE], ['ჩვენებური', RED], ['RESTAURANT', RED], ['CHVENEBURI', BLUE]].forEach(([t, c], k) => says(g, [...t].join(' '), w / 2, h * (0.16 + 0.23 * k), w * 0.8, 'plain', h * 0.2, c, 800));
  (g.strokeStyle = '#3a3a52'), (g.lineWidth = 4), g.strokeRect(2, 2, w - 4, h - 4);
}
const red = (g, w, h) => { ground(g, w, h, '#1d1517'); (g.fillStyle = '#a3202b'), g.fillRect(0, 0, w, h * 0.1); for (let k = 0; k < 4; k++) g.fillRect(w * 0.12, h * (0.2 + 0.2 * k), w * 0.26, h * 0.1), g.fillRect(w * 0.62, h * (0.2 + 0.2 * k), w * 0.26, h * 0.1); };
const PINK = 0xc98f7c, TILE = 0xa4553d;
const restaurant = {
  name: 'liosion-akominatou restaurant', at: AT, seed: 18966, levels: 1, gf: 5.4, fh: 3, back: 0, first: 1, paint: 0xc9c5bc, slab: [0.2, PINK],
  ring: [[-19.6, 11.2, 1], [-9.5, 13.4, 1], [-12.1, 25.4, 0], [-22.3, 23.2, 0]],
  frames: { G: { wall: 0 }, L: { wall: 1 } },
  storeys: {},
  plain: [['G', 0, null, -0.8, 5.4, 0, 0xa8a399], ['L', 0, null, -0.8, 5.4, 0, 0xc9c5bc]],
  boxes: [['L', 0, 12.4, 4.75, 5.3, 0, 0.12, PINK], ['G', -0.1, 10.3, 4.76, 5.29, 0, 0.11, PINK], ['L', 0, 12.6, 5.3, 5.48, -0.5, 0.3, TILE], ['G', -0.28, 10.3, 5.31, 5.47, -0.5, 0.28, TILE], ['L', 3.9, 12.28, 3, 3.05, 0, 0.04, 0xb5b1a8],
    ['L', 1.6, 4.3, 2.9, 4.1, 0, 0.1, 0xd6d2c8], ['L', 6.2, 11.6, 2.98, 4.52, 0.04, 0.14, 0x3a3a52]],
  panes: [],
  cloths: [['L', 1.3, 4.6, 2.9, 0.9, 0.3, TILE]],
  boards: [['G', 0.02, 10.34, 0, 4.7, 0.04, 'piece'], ['L', 6.22, 11.58, 3, 4.5, 0.17, 'georgian', 0.05], ['L', 1.9, 3.9, 0, 2.5, 0.05, 'red'], ['L', 1.95, 2.8, 3.1, 3.95, 0.13, 'hole'], ['L', 3.05, 3.9, 3.1, 3.95, 0.13, 'hole']],
  pictures: { piece: [540, 245, piece], georgian: [430, 120, georgian], red: [110, 138, red], hole: [32, 32, (g, w, h) => ground(g, w, h, '#262422')] },
  street: [['clear', 'L', 6, 1.1, 1.5, 'tree'], ['clear', 'L', -1.5, 1, 1.5, 'tree']],
};

const BLUE = 0x2f5fa8, YELLOW = 0xd8b93a, CHERRY = 0xa32c3a, VIOLET = 0x5b4a9c;
const bars = [BLUE, YELLOW, BLUE, VIOLET, BLUE, YELLOW, CHERRY, BLUE, YELLOW, VIOLET, CHERRY, YELLOW];
const nursery = {
  name: 'liosion-akominatou nursery', at: AT, seed: 30266, levels: 1, gf: 3.4, fh: 3, back: 0, first: 1, paint: 0xc9c6bb, slab: [0.15, 0xbdbab0],
  ring: [[0.16, -18.94, 1], [14.75, -26.7, 2], [16.3, -23.8, 0], [1.71, -16.05, 1]],
  frames: { N: { wall: 0 }, W: { wall: 3 } },
  storeys: {},
  plain: [['N', 0, null, -0.8, 3.4, 0, 0x9c2f35], ['W', 0, null, -0.8, 3.4, 0, 0xb9b5a8]],
  panes: [['N', 3, 5.4, 1, 2.4, 0.05, BIG, OFFICE, 2], ['N', 9, 11.4, 1, 2.4, 0.05, BIG, OFFICE, 2]],
  boxes: [['N', 6.4, 8, -0.8, 3.1, 0, 0.05, 0x6b4a3c], ['N', 12.5, 14, -0.8, 3.1, 0, 0.05, 0x4c6b45], ['N', 0, 18, -0.8, 0.5, 1.45, 1.6, 0xcfccc0], ['N', 0, 18, 0.5, 0.6, 1.4, 1.62, 0x6fb4cf], ['W', -1.45, 3.28, -0.8, 0.49, 1.45, 1.6, 0xcfccc0], ['W', -1.45, 3.28, 0.49, 0.59, 1.4, 1.62, 0x6fb4cf]],
  boards: [], pictures: {},
  rails: [...bars.map((c, k) => ['N', 1.5 * k, 1.5 * k + 1.5, 0.6, 2.5, 1.52, 'bars', c]), ['W', -1.5, 3.28, 0.6, 2.5, 1.52, 'bars', BLUE], ['W', -2, 1.4, 0, 0.9, 4, 'bars', 0x2b2e2c]],
  street: [['clear', 'N', 1.3, 2.7, 1.5, 'tree'], ['clear', 'W', 1.2, 4, 1.5, 'tree'], ['mulberry', 'N', 4.6, 3, 0.7], ['mulberry', 'N', 14.4, 3, 0.7], ['mulberry', 'W', -0.7, 0.8, 0.9]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '14_20': { 19656: ochre, 30302: cafe, 30303: courier, 18966: restaurant, 30266: nursery } };
