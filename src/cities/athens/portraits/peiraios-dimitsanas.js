// Πειραιώς with Δημητσάνας. Measured on Mapillary 578498201014772, 624142409621791, 1314671902791569, 1719713321776008, 744236543855292 and 1715884175527693 (January 2023).
// The places given with these photos lie about 12 m too near to the furniture store: at the scale of its doors it fills the whole 44.8 m of the map's front, so everything is measured from there.
// Shed, plot and shop are low: the map has them with three to six storeys.
import { BIG, CLOTHES, OFFICE, SHOP, SMALL, ground, says } from './draw.js';

const AT = [-4020, 1719];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const strokes = (g, x, y, w, h, col, n, seed) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = h * 0.13), (g.lineJoin = 'round'), g.beginPath(); for (let k = 0; k < n; k++) { const a = x + (w * k) / n, b = w / n; g.moveTo(a, y + h * r()), g.quadraticCurveTo(a + b * r(), y - h * 0.2, a + b * 0.8, y + h * r()), g.lineTo(a + b * r(), y + h); } g.stroke(); };

const glass = (cols, seed) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w * 0.3, h); f.addColorStop(0, '#4f7fae'), f.addColorStop(0.55, '#8db0cd'), f.addColorStop(0.75, '#6d7f8c'), f.addColorStop(1, '#2c343a'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  const r = dice(seed); for (let k = 0; k < 7; k++) (g.fillStyle = 'rgba(235,242,248,.2)'), g.beginPath(), g.ellipse(w * r(), h * (0.15 + 0.5 * r()), w * (0.1 + 0.25 * r()), h * 0.035, -0.3, 0, 7), g.fill();
  (g.fillStyle = '#4a5358'); for (let k = 0; k < 5; k++) g.fillRect(w * r(), h * (0.78 + 0.1 * r()), w * 0.28, h * 0.3);
  (g.fillStyle = '#26292c'); for (let k = 0; k <= cols; k++) g.fillRect((w * k) / cols - 2, 0, 4, h); for (let k = 0; k <= 4; k++) g.fillRect(0, (h * k) / 4 - 2, w, 4);
};
function entos(g, w, h) {
  ground(g, w, h, '#5c5a5a'), says(g, 'entos', w / 2, h * 0.58, w * 0.98, 'plain', h * 1.02, '#f6f5f2', 800);
  (g.strokeStyle = '#d8243a'), (g.lineWidth = h * 0.12), (g.lineJoin = 'round'), g.beginPath(), g.moveTo(w * 0.62, h * 0.24), g.lineTo(w * 0.7, h * 0.09), g.lineTo(w * 0.78, h * 0.24), g.stroke();
}
const box = (g, w, h) => { ground(g, w, h, '#dcdad2'), strokes(g, w * 0.1, h * 0.2, w * 0.7, h * 0.22, '#d2622c', 4, 3), strokes(g, w * 0.2, h * 0.55, w * 0.6, h * 0.3, '#3b3d44', 6, 8); };
const DARK = 0x5c5a5a, DEEP = 0x454446;
const posts = [[0, 0.6], [6.2, 7.1], [13.1, 14.4], [18.7, 19.9], [35.4, 36], [44, 44.77]];
const store = {
  name: 'peiraios-dimitsanas entos', at: AT, seed: 16958, levels: 4, gf: 4.1, fh: 3.15, back: 0, first: 9, paint: DARK, slab: [0.12, DEEP],
  ring: [[-10.8, -45.9, 1], [-7.1, -46.2, 2], [5.8, -64.7, 1], [18.8, -59, 1], [19.9, -53.4, 1], [-6.4, -17.2, 2], [-7.1, -21.1, 0]],
  frames: { E: { wall: 4 }, G: { wall: 5 }, B: { wall: 3 }, Y: { wall: 4, from: [-7.3, -17.9], to: [4.4, -10.2] } },
  storeys: { 0: [[3.71, 'blind']], 1: [[22.55, 'blind']], 2: [[14.19, 'blind']], 3: [[5.71, 'blind']], 4: [[14.4, 'blind'], [30.4, 'blind'], [44.75, 'blind']], 5: [[3.96, 'blind']] },
  plain: [['E', 0, null, -0.8, 4.1, 0, DEEP], ['G', 0, null, -0.8, 4.1, 0, DARK], ['B', 0, null, -0.8, 4.1, 0, DARK]],
  panes: [['E', 0.6, 6.2, 0.1, 2.9, 0.04, SHOP, OFFICE, 2], ['E', 7.1, 13.1, 0.1, 2.9, 0.04, SHOP, OFFICE, 2], ['E', 14.4, 18.7, 0.1, 2.9, 0.04, SHOP, OFFICE, 2], ['E', 20.7, 30.4, 0.1, 2.9, 0.04, SHOP, OFFICE, 3], ['E', 31.3, 35.4, 0.1, 2.9, 0.04, SHOP, OFFICE, 2], ['E', 36, 44, 0.1, 2.9, 0.04, SHOP, OFFICE, 2]],
  boxes: [
    ...posts.map(([a, z]) => ['E', a, z, -0.8, 13.5, 0, 0.5, DARK]),
    ['E', 0.6, 6.2, 2.9, 3.75, 0, 0.9, DEEP], ['E', 7.1, 13.1, 2.9, 3.75, 0, 0.45, DEEP], ['E', 14.4, 18.7, 2.9, 3.75, 0, 0.45, DEEP], ['E', 36, 44.77, 2.9, 3.6, 0, 1.2, DEEP],
    ['E', 19.9, 31.2, 2.9, 13.5, 0, 1, DARK], ['E', 19.9, 20.7, -0.8, 2.9, 0, 1, DARK], ['E', 30.4, 31.2, -0.8, 2.9, 0, 1, DARK],
    ...[[-0.3, 6.5], [6.7, 13.6], [13.8, 19.6], [19.8, 31.3], [31.5, 35.5], [35.7, 45.2]].map(([a, z]) => ['E', a, z, 13.5, 14.4, -1.2, 1.5, DEEP]),
    // The yard between store and shed is nearer to this house than to the other.
    ['Y', 2, 8, -0.8, 2.7, -5, -1.5, 0xddd8cb], ['Y', 1.7, 8.3, 2.7, 2.9, -5.3, -0.6, 0x7c3a30], ['Y', 5, 7.2, 0.6, 2.4, -1.5, -1.42, 0x8a8a52], ['Y', 8.4, 9.9, -0.4, 1.45, 4.3, 4.85, 0xdcdad2],
  ],
  rails: [['E', 36, 44, 0, 0.5, 1.5, 'bars', 0x3a3a3c], ['Y', 3.5, 7, 0, 2, 3, 'bars', 0x9c9a92]],
  boards: [['E', 0.6, 6.2, 3.75, 13.5, 0.06, 'glass'], ['E', 7.1, 13.1, 3.75, 13.5, 0.06, 'glass2'], ['E', 14.4, 18.7, 3.75, 13.5, 0.06, 'glass'], ['E', 31.2, 35.4, 2.95, 13.5, 0.06, 'glass2'], ['E', 36, 44, 3.6, 13.5, 0.06, 'glass'], ['E', 22.2, 28.9, 7.2, 10, 1.05, 'entos', 0.7], ['E', 25.5, 26.9, 3.05, 3.95, 1.05, '79', 0.5], ['Y', 8.42, 9.88, 0, 1.43, 4.88, 'box']],
  pictures: { glass: [240, 380, glass(4, 7)], glass2: [240, 380, glass(4, 31)], entos: [470, 196, entos], 79: [120, 77, (g, w, h) => { ground(g, w, h, '#5c5a5a'), says(g, '79', w / 2, h * 0.54, w * 0.9, 'plain', h * 0.95, '#f6f5f2', 600); }], box: [110, 108, box] },
  street: [['clear', 'E', 9.6, 6.9, 2, 'tree'], ['clear', 'E', 18.1, 7.3, 2, 'tree'], ['clear', 'E', 34.7, 7.7, 2, 'tree'], ['palm', 'E', -2.5, 3, 1.1],
    ...[2, 8, 14, 20].map((u) => ['palm', 'E', u, 29, 1.1]), ...[-2, 8, 18, 28, 38].map((u) => ['clear', 'E', u, 13, 6, 'tree']), ...[-8, 5, 18].map((u) => ['clear', 'E', u, 24, 6, 'tree']), ['clear', 'E', -23.5, 11.4, 5, 'tree'], ['bush', 'E', -1.2, 1.6, 0.9]],
  glows: [['E', 25.5, 1.6, 9, 2.6, 2.2, 1.6]],
};

// Seen from Πειραιώς this house is the dark blind side of the store.
const side = {
  name: 'peiraios-dimitsanas side', at: AT, seed: 16957, levels: 4, gf: 4.1, fh: 3.15, back: 0, first: 9, paint: DARK, slab: [0.12, DEEP],
  ring: [[-13.2, -67, 0], [-7.1, -21.1, 1], [-10.6, -20.5, 2], [-14, -43.7, 2], [-26.7, -43.2, 2], [-27.4, -66.5, 1]],
  frames: { O: { wall: 1 }, U: { wall: 5 } },
  storeys: { 1: [[3.55, 'blind']], 2: [[12, 'blind'], [23.45, 'blind']], 3: [[12.71, 'blind']], 4: [[12, 'blind'], [23.31, 'blind']], 5: [[14.21, 'blind']] },
  plain: [['O', 0, null, -0.8, 4.1, 0, DARK], ['U', 0, null, -0.8, 4.1, 0, DARK]], panes: [], boards: [], pictures: {},
};

function oldWall(g, w, h) {
  ground(g, w, h, '#d9ccae'); const r = dice(23);
  for (let k = 0; k < 60; k++) (g.fillStyle = ['rgba(150,128,96,.25)', 'rgba(240,232,214,.4)', 'rgba(120,104,84,.2)'][k % 3]), g.beginPath(), g.ellipse(w * r(), h * r(), 6 + 30 * r(), 5 + 16 * r(), 0, 0, 7), g.fill();
  for (let k = 0; k < 9; k++) (g.fillStyle = 'rgba(150,78,34,.35)'), g.fillRect(w * (0.8 + 0.2 * r()), 0, 3 + 8 * r(), h * (0.3 + 0.6 * r()));
  (g.fillStyle = '#4a4038'), g.fillRect(w * 0.36, h * 0.2, w * 0.08, h * 0.1), (g.fillStyle = '#8e8a80'), g.fillRect(w * 0.42, h * 0.48, w * 0.1, h * 0.52);
  strokes(g, w * 0.5, h * 0.14, w * 0.3, h * 0.13, 'rgba(90,82,76,.55)', 7, 5), strokes(g, w * 0.02, h * 0.62, w * 0.36, h * 0.2, '#8a8478', 9, 11), strokes(g, w * 0.56, h * 0.62, w * 0.4, h * 0.22, '#c79a35', 9, 77), strokes(g, w * 0.55, h * 0.66, w * 0.4, h * 0.2, '#4b4641', 11, 19);
}
const tin = (col, dark, rust) => (g, w, h) => { ground(g, w, h, col); const r = dice(9); (g.fillStyle = dark); for (let x = 0; x < w; x += 8) g.fillRect(x, 0, 3, h); if (rust) for (let k = 0; k < 40; k++) (g.fillStyle = 'rgba(146,74,34,.35)'), g.fillRect(w * (1 - r() * r()), h * r() * 0.6, 8 + 16 * r(), h * 0.5); };
const BRICK = 0xa88a63;
const shed = {
  name: 'peiraios-dimitsanas shed', at: AT, seed: 16952, style: 3, levels: 7, gf: 5.4, fh: 3.3, back: 0, first: 9, paint: BRICK, slab: [0.02, BRICK],
  // Nothing may rise more than 5 m above its house, so the chimney is the house and the shed before it is made of boxes.
  ring: [[-43.73, -27.81, 2], [-42.43, -28.31, 2], [-41.93, -27.00, 2], [-43.23, -26.50, 2]],
  frames: { N: { wall: 2, from: [-11.8, 10.8], to: [14.2, 10.8] } },
  storeys: { 0: [[1.4, 'blind']], 1: [[1.4, 'blind']], 2: [[1.4, 'blind']], 3: [[1.4, 'blind']] },
  plain: [], panes: [],
  boxes: [
    ['N', 0, 26, -0.8, 5.4, -8.8, 0, 0xd3c5a6], ['N', 0.1, 25.9, 5.4, 6.1, -7.4, -1.6, 0xcbbd9f], ['N', 0.1, 25.9, 6.1, 6.9, -6, -3, 0xcbbd9f],
    ['N', 0, 9, -0.6, 0.7, 2.9, 3.15, 0xcfc4ac], ['N', 10, 13, -0.6, 1, 2.9, 3.15, 0xd6ccb8], ['N', 20, 26, -0.6, 0.5, 2.9, 3.1, 0xc4b89e],
  ],
  rounds: [['N', 12.5, -11.5, 1.35, 0, 9, BRICK], ['N', 12.5, -11.5, 1.2, 9, 18, BRICK], ['N', 12.5, -11.5, 1.05, 18, 26, BRICK], ['N', 12.5, -11.5, 1.2, 26, 27, 0x957650]],
  rails: [['N', 13, 26, 0, 2, 3, 'bars', 0x9c9a92]],
  boards: [['N', 0, 26, 0, 5.4, 0.05, 'wall'], ['N', -0.3, 26.3, 5.35, 7.7, 0.4, 'tin', 0, 4.7]],
  pictures: { wall: [700, 146, oldWall], tin: [500, 90, tin('#a9a294', '#8b8577', true)] },
  street: [['thicket', 'N', 7, 3.9, 1], ['bush', 'N', 11.5, 3.8, 1.1], ['bush', 'N', 14.5, 3.7, 0.8], ['bush', 'N', 37, 2.6, 0.9]],
};

const PINK = 0xb48b7a;
const office = {
  name: 'peiraios-dimitsanas pink', at: AT, seed: 27464, levels: 4, gf: 4, fh: 3.5, back: 0, first: 9, paint: PINK, slab: [0.08, 0xa57c6b],
  ring: [[40.2, 17.5, 1], [48.1, 15.4, 2], [57.6, 50.1, 2], [49.7, 52.3, 1]],
  frames: { F: { wall: 0 }, W: { wall: 3 }, Z: { wall: 0, from: [8, -4], to: [28, -4] } },
  storeys: { 0: [[8.17, 'blind']], 1: [[35.98, 'blind']], 2: [[8.20, 'blind']], 3: [[36.07, 'blind']] },
  plain: [['F', 0, null, -0.8, 4, 0, PINK], ['W', 0, null, -0.8, 4, 0, PINK]],
  panes: [
    ...[1, 5.4, 9.8, 14.2, 18.6, 23, 27.4, 31.8].flatMap((u, k) => [['W', u, u + 3.2, 11.3, 13, 0.04, BIG, OFFICE, 3, 3], ['W', u, u + 3.2, 7.9, 9.4, 0.04, BIG, OFFICE, 3, 2], ['W', u, u + 3.2, 4.9, 5.8, 0.04, BIG, OFFICE, 4, 1]]),
    ['F', 1, 5.4, 11.3, 12.8, 0.04, BIG, OFFICE, 3, 3], ['F', 1, 5.4, 7.9, 9.3, 0.04, BIG, OFFICE, 3, 2],
  ],
  // The yard before it is fenced in the line of its short side as far as Δημητσάνας; the farther half of the fence is with the plot over there.
  boxes: [
    ['F', 21, 27, -0.8, 0.65, -0.25, 0, 0xddd9d0], ['F', 21, 27, 0.65, 2, -0.16, -0.08, 0x2f86b8],
  ],
  boards: [['F', 6.1, 7.6, 12.2, 13.7, 0.05, 'mark']],
  pictures: { mark: [100, 100, (g, w, h) => { ground(g, w, h, '#b48b7a'), (g.fillStyle = '#d9e6e4'), g.beginPath(), g.arc(50, 50, 46, 0, 7), g.fill(), strokes(g, 24, 30, 52, 40, '#2c7f86', 3, 6); }] },
  street: [['orange', 'Z', 9, 1, 1.8], ['orange', 'Z', 12.5, 0.6, 2], ['orange', 'Z', 16, 1.1, 1.8]],
};

const plot = {
  name: 'peiraios-dimitsanas plot', at: AT, seed: 27534, levels: 1, storeys: {}, gf: 3, fh: 3, back: 0, first: 9, paint: 0xc9c5bb, slab: [0.08, 0x8f8b82],
  ring: [[-4.8, 32.1, 1], [5.5, 28.3, 1], [16.9, 56.8, 2], [2.1, 60.5, 0]],
  frames: { S: { wall: 0 }, T: { wall: 1 }, K: { wall: 0, from: [0.5, -13], to: [9.5, -13] }, V: { wall: 0, from: [-17.55, -0.1], to: [-6.6, 0.87] } },
  plain: [['S', 0, null, -0.8, 3, 0, 0xd9d6cd], ['T', 0, null, -0.8, 3, 0, 0xb9bcbc]],
  boxes: [
    ['S', 0.2, 10.8, 0.75, 2.6, 0, 0.06, 0x2a62a0], ['T', 19.6, 23.4, -0.2, 2.4, 0, 0.08, 0x9aa1a6], ['T', 24, 30.4, -0.2, 2.2, 0, 0.06, 0xa9aeb0],
    ['K', 0, 9, 3, 7.7, -8, 0, 0xdedbd2], ['K', 0, 9, 7.7, 7.9, -8.2, 0.2, 0xa9a59b], ['K', 0, 9, 3, 7.9, -15, -8.2, 0x8a6250],
    ['V', 0, 11, -0.8, 0.65, -0.25, 0, 0xddd9d0], ['V', 0, 4.8, 0.65, 2, -0.16, -0.08, 0x2f86b8], ['V', 8.2, 11, 0.65, 2, -0.16, -0.08, 0x2f86b8],
    ['V', 4.8, 5.1, -0.8, 2.6, -0.3, 0.05, 0xddd9d0], ['V', 8, 8.3, -0.8, 2.6, -0.3, 0.05, 0xddd9d0], ['V', 5.1, 8, 0, 2.7, -0.14, 0.02, 0x2a7eb2],
    ['V', 3, 9, -0.8, 4, -13, -7, 0xd2c3b4], ['V', 6.8, 8.8, 4, 5.6, -12, -9, 0xd8d3ca],
  ],
  panes: [],
  boards: [['S', -0.2, 11.1, 2.55, 3.6, 1.1, 'rust', 0, 1.6], ['S', -0.2, 11.1, 3.58, 5, -0.55, 'grey', 0, 4], ['S', 3.6, 8.4, 3.35, 4.45, 0.12, 'sale'], ['K', 2, 7.4, 6, 7.4, 0.05, 'firm']],
  pictures: {
    rust: [300, 40, tin('#7d5348', '#5f3d35', false)], grey: [300, 90, tin('#a5a59f', '#878781', false)],
    sale: [400, 92, (g, w, h) => { ground(g, w, h, '#ecebe6'), says(g, 'PLOT FOR SALE', w / 2, h * 0.36, w * 0.9, 'plain', h * 0.5, '#2a2c30', 800), strokes(g, w * 0.2, h * 0.72, w * 0.6, h * 0.14, '#55585c', 12, 21); }],
    firm: [330, 86, (g, w, h) => { ground(g, w, h, '#dedbd2'), strokes(g, w * 0.24, h * 0.14, w * 0.7, h * 0.3, '#2c2e33', 8, 14), strokes(g, w * 0.24, h * 0.6, w * 0.7, h * 0.22, '#2c2e33', 13, 41), (g.fillStyle = '#2c2e33'), g.beginPath(), g.arc(w * 0.11, h * 0.5, h * 0.3, 0, 7), g.fill(); }],
  },
  street: [['clear', 'S', 9, 5, 6, 'tree'], ['mulberry', 'T', 4, 1.3, 1.2], ['mulberry', 'T', 9.5, 1.3, 1.2], ['mulberry', 'T', 15, 1.3, 1.1]],
};

function revival(g, w, h) {
  ground(g, w, h, '#e4e2dc'), says(g, 'Revival', w * 0.6, h * 0.55, w * 0.6, 'slab', h * 0.62, '#3a3d44');
  (g.lineWidth = h * 0.09), (g.strokeStyle = '#2f77b4'), g.beginPath(), g.moveTo(w * 0.17, h * 0.2), g.lineTo(w * 0.21, h * 0.5), g.lineTo(w * 0.21, h * 0.82), g.stroke(), (g.strokeStyle = '#c33a36'), g.beginPath(), g.moveTo(w * 0.26, h * 0.2), g.lineTo(w * 0.21, h * 0.5), g.stroke();
}
const shop = {
  name: 'peiraios-dimitsanas revival', at: AT, seed: 27536, levels: 1, storeys: {}, gf: 4.9, fh: 3, back: 0, first: 9, paint: 0xcfcac0, slab: [0.1, 0xa9a59c],
  ring: [[-14, 42.3, 1], [-3.1, 39, 0], [6.3, 77.6, 2], [-5.5, 80.4, 0]],
  frames: { R: { wall: 0 } },
  plain: [['R', 0, null, -0.8, 4.9, 0, 0x3f7fae]],
  panes: [['R', 1.3, 6.1, 0.05, 3.1, 0.05, BIG, CLOTHES, 4], ['R', 6.7, 10.2, 0.05, 3.1, 0.05, BIG, SMALL, 3]],
  boxes: [['R', 0.1, 11.2, 3.3, 4.8, 0, 0.3, 0xe4e2dc], ['R', 6.1, 6.7, -0.8, 3.3, 0, 0.12, 0xe4e2dc]],
  boards: [['R', 1.6, 9.6, 3.4, 4.7, 0.33, 'name', 0.2]],
  pictures: { name: [600, 98, revival] },
  street: [['clear', 'R', 7, 5, 6, 'tree']],
  glows: [['R', 5.5, 1.3, 4, 2.6, 2.2, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '1_33': { 16958: store, 16957: side, 16952: shed }, '1_34': { 27534: plot, 27536: shop }, '2_34': { 27464: office } };
