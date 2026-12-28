// Μπουμπουλίνας with Μετσόβου. Measured on Mapillary 140615661817816, 129308036107142, 703119710875969, 704462474031758, 2497882023679914, 693074678676583, 953128351902548 and 497318498550073 (April 2022),
// and on 4859113394204437, 449631360189714, 4800491190006657, 657806688702294 and 675021523637155 (November 2021), 901657590530815 for the church and its kiosk and the north side of the peach house.
// The white house was still bare grey concrete in 2021: the newer photographs win.
import { BIG, DOOR, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-83, -1651];
const mesh = (g, x, y, w, h, step, col) => { g.save(), g.beginPath(), g.rect(x, y, w, h), g.clip(), (g.strokeStyle = col), (g.lineWidth = 1.6), g.beginPath(); for (let k = -h; k < w; k += step) g.moveTo(x + k, y), g.lineTo(x + k + h, y + h), g.moveTo(x + k + h, y), g.lineTo(x + k, y + h); g.stroke(), g.restore(); };
/** An empty shop behind a lattice. backs: what is seen through each of its panes */
const lattice = (backs, frame, wire) => (g, w, h) => {
  ground(g, w, h, frame); const b = w / backs.length;
  backs.forEach((c, k) => { (g.fillStyle = '#2b2824'), g.fillRect(k * b + 4, 5, b - 8, h - 10), (g.fillStyle = c), g.fillRect(k * b + 4, h * 0.3, b - 8, h * 0.68), (g.fillStyle = 'rgba(225,225,210,.13)'), g.fillRect(k * b + b * 0.2, 5, b * 0.25, h - 10); });
  (g.fillStyle = frame), g.fillRect(0, h * 0.28, w, 5), mesh(g, 0, 0, w, h, 13, wire);
};
const scrawl = (g, x, y, s, col) => { (g.strokeStyle = col), (g.lineWidth = s * 0.12), g.beginPath(), g.moveTo(x, y); for (let k = 1; k < 9; k++) g.quadraticCurveTo(x + s * (k * 0.3 - 0.3), y + (k % 2 ? -s : s * 0.5), x + s * k * 0.3, y + (k % 3) * s * 0.2); g.stroke(); };
const tagged = (g, w, h) => { ground(g, w, h, '#8b8a84'), (g.fillStyle = '#23211f'), g.fillRect(6, 5, w - 12, h * 0.25), mesh(g, 6, 5, w - 12, h * 0.25, 9, '#77746c'); (g.fillStyle = '#c3c2bb'), g.fillRect(6, h * 0.3, w - 12, h * 0.68), scrawl(g, w * 0.15, h * 0.5, w * 0.27, '#1d1c1c'), scrawl(g, w * 0.12, h * 0.8, w * 0.27, '#1d1c1c'); };

const PEACH = 0xffe8c4, SLABS = 0xf0e6d0, TAN = 0xcdb083;
const bays = [[1, 3.8], [4.4, 7.4], [10.4, 13.2], [13.7, 16.6], [17.2, 20], [20.6, 24.35]];
const up = (n, gf, fh, make) => Array.from({ length: n }, (_, k) => make(gf + fh * k, k + 1)).flat();
const peach = {
  name: 'mpoumpoulinas-metsovou peach', at: AT, seed: 23239, levels: 5, gf: 3.9, fh: 3.05, back: 1, first: 1, sun: false, paint: PEACH, slab: [0.2, 0xd9c7a8],
  ring: [[-17.1, -1.3, 1], [-4, 1.3, 1], [-8.8, 25.8, 0], [-21.7, 23.3, 2], [-20.7, 18.2, 2], [-25.8, 17.2, 2], [-25.1, 13.9, 2], [-20.3, 14.8, 0]],
  frames: { N: { wall: 0 }, E: { wall: 1 } }, flats: { rail: 'bars', iron: 0xa9aca4, cloth: false },
  storeys: { 0: [[3.9, 'blind'], [9, 'flats'], [13.36, 'flats']], 1: [[10.4, 'flats'], [17.3, 'flats'], [21.6, 'blind'], [24.5, 'flats'], [24.96, 'blind']] },
  plain: [['N', 0, null, -0.8, 3.9, 0, SLABS, 0.35], ['E', 0, null, -0.8, 3.9, 0, SLABS, 0.15]],
  panes: [...up(3, 3.9, 3.05, (y, s) => [['N', 1.7, 3.3, y, y + 3, 0.04, WINDOW, 0, 1, s], ['E', 18.6, 20.4, y, y + 3, 0.34, WINDOW, 0, 1, s]]), ['E', 8.2, 9.8, 0, 2.7, 0.04, DOOR], ['N', 7.5, 8.6, 0, 2.7, 0.04, DOOR]],
  boxes: [['E', 17.7, 21.3, 3.95, 13.05, 0, 0.3, 0xe9d5b0], ['E', 0, 17, 3.2, 3.88, 0, 0.05, TAN], ['E', -0.05, 25, 13.05, 13.3, 0, 0.45, 0xe6dcc6], ['N', 0, 13.36, 13.06, 13.29, 0, 0.45, 0xe6dcc6], ['N', 4.6, 5.3, 3.15, 3.7, 0, 0.35, 0xd6d6d0], ['N', 6.6, 7.3, 3.15, 3.7, 0, 0.35, 0xd6d6d0]],
  boards: [...bays.map(([a, z], k) => ['E', a, z, 0.1, 3.12, 0.06, k > 3 ? 'pale' : 'boarded']), ['E', 19.1, 20.1, 3.2, 3.95, 0.12, 'mikant', 0.1], ['E', 24.42, 24.92, 3.3, 3.65, 0.08, 'road'],
    ['N', 0.45, 2.2, 0.1, 3.05, 0.06, 'boarded'], ['N', 2.6, 3.9, 0.1, 3.05, 0.06, 'boarded'], ['N', 4.3, 5.5, 0.1, 3.05, 0.06, 'tagged'], ['N', 5.9, 7.1, 0.1, 3.05, 0.06, 'boarded'], ['N', 9.6, 12.4, 0.1, 3.05, 0.06, 'boarded']],
  pictures: { pale: [330, 270, lattice(['#6b5c44', '#564a38', '#443c30'], '#56585a', '#6f7274')], boarded: [280, 290, lattice(['#a3916c', '#76532f'], '#5e5a44', '#4e4c44')], tagged: [130, 300, tagged],
    mikant: plate(120, 90, '#b3262b', [['home collection', 0.2, 'plain', 14, '#f5e9e4'], ['MIKANT', 0.52, 'plain', 28, '#ffffff'], ['έπιπλο • φως', 0.82, 'plain', 14, '#f5e9e4']]), road: plate(90, 62, '#1f4a86', [['ΟΔΟΣ', 0.25, 'plain', 13, '#ffffff'], ['ΜΠΟΥΜΠΟΥΛΙΝΑΣ', 0.6, 'plain', 14, '#ffffff']]) },
  street: [['mulberry', 'E', 15, 1.6, 0.6], ['mulberry', 'N', 12, 2, 0.9], ...[1.5, 4, 6.5, 9, 11.5, 14, 16.5, 19, 21.5, 24].map((u) => ['bollard', 'E', u, 2])],
};

const boards = (g, w, h) => { ground(g, w, h, '#d9a55c'); for (let x = 0; x < w; x += 24) (g.fillStyle = '#b07c3b'), g.fillRect(x, 0, 2.5, h), (g.fillStyle = 'rgba(255,225,160,.18)'), g.fillRect(x + 5, 0, 7, h); };
/** The painted sign of the wine shop: letters on an arch, vine leaves in the corners. */
const cava = (back, ink) => (g, w, h) => {
  ground(g, w, h, '#3f3a22'), (g.fillStyle = back), g.fillRect(5, 5, w - 10, h - 10);
  for (const x of [0.07, 0.93]) for (const y of [0.13, 0.87]) (g.fillStyle = '#5d6a35'), g.beginPath(), g.arc(w * x, h * y, h * 0.09, 0, 7), g.fill();
  const t = 'ΟΙΝΟΘΗΚΗ'; [...t].forEach((c, k) => { const a = (k - 3.5) * 0.17; g.save(), g.translate(w * 0.5 + Math.sin(a) * w * 0.52, h * 0.3 + (1 - Math.cos(a)) * w * 0.55), g.rotate(a), says(g, c, 0, 0, w, 'slab', h * 0.22, ink), g.restore(); });
  says(g, 'ΚΑΒΑ', w / 2, h * 0.58, w * 0.5, 'slab', h * 0.22, ink), says(g, 'ΞΗΡΟΙ ΚΑΡΠΟΙ', w / 2, h * 0.82, w * 0.76, 'slab', h * 0.16, ink);
};
const wood = (g, w, h) => { ground(g, w, h, '#4b1f16'); for (let x = 0; x < w; x += 9) (g.fillStyle = x % 18 ? '#5f2a1c' : '#35150f'), g.fillRect(x, 0, 3, h); };
const parking = (g, w, h) => {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#3f8f3a'), f.addColorStop(0.45, '#c9cf3a'), f.addColorStop(1, '#e2cf35'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#f1e04a'), g.beginPath(), g.ellipse(w * 0.09, h * 0.2, w * 0.07, h * 0.15, 0, 0, 7), g.fill(), says(g, '24', w * 0.09, h * 0.15, w * 0.1, 'plain', h * 0.13, '#2b4a1c'), says(g, 'ΩΡΕΣ', w * 0.09, h * 0.27, w * 0.1, 'plain', h * 0.08, '#2b4a1c');
  says(g, 'PARKING', w * 0.575 + 3, h * 0.22 + 3, w * 0.76, 'plain', h * 0.36, '#5a2a10', 900), says(g, 'PARKING', w * 0.575, h * 0.22, w * 0.76, 'plain', h * 0.36, '#f08a24', 900);
  says(g, 'ΠΛΥΝΤΗΡΙΟ', w * 0.55, h * 0.58, w * 0.72, 'plain', h * 0.25, '#b5281f', 900), says(g, 'ΛΙΠΑΝΣΗ', w * 0.52, h * 0.84, w * 0.6, 'plain', h * 0.25, '#b5281f', 900);
};
const open = (g, w, h) => { ground(g, w, h, '#1d2a55'); [...'PARKING'].forEach((c, k) => says(g, c, w / 2, h * (0.08 + 0.115 * k), w * 0.8, 'plain', h * 0.11, '#f4f2ea', 800)); says(g, 'ΑΝΟΙΧΤΑ', w / 2, h * 0.92, w * 0.9, 'plain', h * 0.08, '#f0d23c'); };
const APRICOT = 0xd99a68, GREY = 0xcfc7b7, OCHRE = 0xd9a55c, BROWN = 0x54241a, CANVAS = 0xb5644a;
const cavaHouse = {
  name: 'mpoumpoulinas-metsovou cava', at: AT, seed: 12697, levels: 7, gf: 4.9, fh: 3.05, back: 1, first: 1, sun: false, paint: GREY, slab: [0.2, 0xddd7ca],
  ring: [[3.4, 3.8, 1], [49.5, 13.5, 1], [46.7, 25.5, 0], [36.5, 23.4, 2], [36.9, 21.6, 2], [12.2, 16.4, 2], [11, 19.5, 1], [0.5, 17.3, 1]],
  frames: { N: { wall: 0 }, F: { wall: 1 }, S: { wall: 6 }, W: { wall: 7 }, K: { wall: 7, from: [13.81, 0], to: [26, 0] } }, flats: { rail: 'bars', iron: 0xe2e0d8, cloth: false },
  storeys: { 0: [[14, 'flats'], [28, 'flats'], [33, 'blind'], [37, 'flats'], [40.6, 'blind'], [44.4, 'flats'], [47.1, 'blind']], 6: [[10.73, 'blind', { tint: 0xf3efe4 }]], 7: [[3.1, 'flats'], [10.7, 'blind'], [13.81, 'flats']] },
  plain: [['N', 0, 33, -0.8, 4.9, 0, 0xc4bcab], ['N', 33, null, -0.8, 4.9, 0, OCHRE], ['F', 0, null, -0.8, 4.9, 0, 0xc4bcab], ['W', 0, 7.9, -0.8, 4.9, 0, OCHRE], ['W', 7.9, null, -0.8, 4.9, 0, 0x37322e], ['S', 0, null, -0.8, 4.9, 0, 0xf3efe4]],
  panes: [...up(5, 4.9, 3.05, (y, s) => [['W', 4.7, 6.3, y, y + 3, 0.34, WINDOW, 0, 1, s], ['W', 8.6, 10.1, y, y + 3, 0.04, WINDOW, 0, 1, s], ['N', 29.7, 31.3, y, y + 3, 0.04, WINDOW, 0, 1, s], ['N', 38, 39.6, y, y + 3, 0.04, WINDOW, 0, 1, s], ['N', 45, 46.4, y, y + 3, 0.04, WINDOW, 0, 1, s]]),
    ['W', 8.1, 10.7, 3.7, 4.7, 0.05, BIG, SMALL, 3], ['W', 11.2, 13.4, 0.1, 2.7, 0.05, BIG, SMALL], ['N', 22, 27, 0.1, 3, 0.05, BIG, SMALL, 3], ['N', 29, 30.6, 0, 2.7, 0.05, DOOR], ['N', 4, 18, 0.1, 3, 0.05, BIG, SMALL, 6]],
  boxes: [['W', 3.2, 7.7, 4.95, 20.1, 0, 0.3, 0xd8d1c3], ['W', 0, 13.8, 4.76, 4.93, 0, 0.5, 0xddd7ca], ...[0.05, 3.75, 7.2].map((u) => ['W', u, u + 0.65, -0.8, 3, 0, 0.12, BROWN]), ['N', 46.4, 47.1, -0.8, 3, 0, 0.12, BROWN],
    ['N', 46.5, 47.1, 3.6, 4.2, 0, 0.75, 0xc4502a], ['N', 41, 42, 2.9, 3.7, 0, 0.4, 0xd6d6d0], ['W', 10.75, 11.1, -0.8, 4.7, 0, 0.12, 0x26241f], ['W', 12.3, 13.1, 3.95, 4.55, 0, 0.35, 0xd6d6d0],
    ['K', 0.1, 5.3, -0.8, 2.95, -0.25, 0, APRICOT], ['K', 0.1, 0.55, 2.95, 4.6, -0.25, 0.02, APRICOT], ['K', 0.55, 5.4, 2.95, 3.15, -0.35, 0.12, 0xe9e6dd], ['K', 5.3, 5.7, -0.8, 2.9, -0.35, 0.05, APRICOT], ['K', 11.7, 12.1, -0.8, 2.9, -0.35, 0.05, APRICOT],
    ['K', 5.42, 12.2, 2.9, 3.2, -4.5, 0.15, 0xdad6cb], ['K', 5.75, 6.9, 0.05, 2.88, -0.3, -0.12, 0x1f7a56]],
  rails: [['K', 0.7, 5.2, 0.95, 1.15, 0.12, 'bars', 0x24262a]],
  rounds: [['W', 0.35, 0.3, 0.16, 2.25, 2.55, 0xf0ede2], ['N', 46.7, 0.3, 0.16, 2.25, 2.55, 0xf0ede2], ['N', 41.6, 0.3, 0.16, 2.25, 2.55, 0xf0ede2]],
  cloths: [['W', 0.1, 7.9, 3.15, 1.3, 0.45, 0xb98472], ['W', 8, 13.7, 3.6, 1.8, 0.9, CANVAS]],
  boards: [['W', 0.02, 7.88, 3, 4.75, 0.03, 'planks'], ['N', 39, 47.08, 3, 4.75, 0.03, 'planks'], ['W', 2.4, 5.4, 3.35, 4.68, 0.09, 'cava', 0.06], ['N', 43, 45.4, 3.5, 4.6, 0.09, 'faded'],
    ['W', 0.75, 3.7, 0.1, 2.95, 0.06, 'boarded'], ['W', 4.45, 7.15, 0.1, 2.95, 0.06, 'boarded'], ['W', 7.95, 10.7, 0.1, 3.1, 0.06, 'pale'], ['N', 42.6, 46.35, 0.1, 2.95, 0.06, 'boarded'], ['N', 39, 42.5, 0, 2.95, 0.06, 'wood'], ['K', 0.65, 5.25, 0.9, 2.9, 0.04, 'parking', 0.08], ['K', 0.02, 0.62, 4.7, 6.3, 0.05, 'open']],
  pictures: { planks: [560, 126, boards], cava: [330, 146, cava('#c06a2c', '#2f1d12')], faded: [220, 100, cava('#b58d92', '#5b3b48')], wood: [200, 160, wood], parking: [460, 200, parking], open: [66, 176, open], pale: [330, 270, lattice(['#6b5c44', '#564a38', '#443c30'], '#56585a', '#6f7274')], boarded: [280, 290, lattice(['#a3916c', '#76532f'], '#5e5a44', '#4e4c44')] },
  street: [['mulberry', 'W', 6.4, 2, 0.6], ['mulberry', 'N', 42.3, 1.6, 0.7], ['bush', 'W', 2.2, 1, 0.6], ['bush', 'W', 5.4, 1, 0.8], ['bollard', 'W', 7.6, 2.4], ['bollard', 'W', 9.6, 2.4], ['mulberry', 'W', 13.6, 2, 0.9]],
};

const LIME = 0xfffbee, SHUT = 0xd3c9ae;
const FLOORS = [3.4, 6.5, 9.6];
/** Balcony of the white house: a slab with a smooth parapet, and one pipe above it. */
const band = (f, a, z) => FLOORS.flatMap((y) => [[f, a, z, y - 0.15, y + 0.08, 0, 0.9, LIME], [f, a, z, y + 0.08, y + 0.85, 0.78, 0.9, LIME]]);
const white = {
  name: 'mpoumpoulinas-metsovou white', at: AT, seed: 3760, levels: 5, gf: 3.4, fh: 3.1, back: 1, first: 1, sun: false, paint: LIME, slab: [0.2, LIME],
  ring: [[-11.5, -24.2, 0], [0, -21.9, 1], [-3.6, -4.3, 1], [-15.1, -6.8, 0]],
  frames: { E: { wall: 1 }, S: { wall: 2 } },
  storeys: { 1: [[17.96, 'blind']], 2: [[11.76, 'blind']] },
  plain: [['E', 0, null, -0.8, 3.4, 0, 0xf8f3e2], ['S', 0, null, -0.8, 3.4, 0, 0xf8f3e2]],
  panes: FLOORS.flatMap((y, k) => [['S', 3.4, 5.4, y, y + 3, 0.04, WINDOW, 0, 1, k + 1], ['S', 5.8, 7.8, y, y + 3, 0.04, WINDOW, 0, 1, k + 1], ['E', 1.2, 3.2, y, y + 3, 0.04, WINDOW, 0, 1, k + 1], ['E', 3.8, 5.8, y, y + 3, 0.04, WINDOW, 0, 1, k + 1], ['E', 7.2, 11.4, y, y + 3, 0.94, WINDOW, 0, 3, k + 1], ['E', 15, 17, y, y + 3, 0.04, WINDOW, 0, 1, k + 1]]),
  boxes: [...band('S', 1.6, 8.4), ...band('E', 0, 6.5), ...band('E', 14.5, 17.9), ['S', 8.4, 11.72, 3.25, 12.7, 0, 0.9, LIME], ['E', 6.5, 14.5, 3.25, 12.7, 0, 0.9, LIME],
    ...FLOORS.map((y) => ['S', 9.2, 11, y + 0.95, y + 2.5, 0.9, 0.95, SHUT]),
    ['S', 1.4, 3.3, 0.95, 2.4, 0, 0.06, SHUT], ['S', 8.2, 10, 0.95, 2.4, 0, 0.06, SHUT], ...[[1.8, 3.4], [6.6, 8.2], [9.4, 11], [12.6, 14.4]].map(([a, z]) => ['E', a, z, 1, 2.3, 0, 0.06, SHUT]), ['S', 7.2, 7.5, 1.1, 1.7, 0, 0.12, 0x1f1f1f],
    ['S', 1.6, 11.7, 12.7, 12.9, 0, 0.95, LIME], ['E', 0, 17.9, 12.71, 12.89, 0, 0.95, LIME]],
  rounds: [...FLOORS.map((y) => ['S', 11.74, 0, 0.9, y - 0.15, y + 0.85, LIME, 0, 90]), ['S', 11.74, 0, 0.95, 12.7, 12.9, LIME, 0, 90]],
  rails: FLOORS.flatMap((y) => [['E', 0, 6.4, y + 0.85, 0.35, 0.84, 'bars', 0x3c4642], ['S', 5.2, 6.6, y + 0.85, 0.5, 0.84, 'bars', 0x3c4642]]),
  boards: [['S', 4.7, 7, 0, 2.65, 0.06, 'porch'], ['S', 11, 11.55, 2.6, 2.95, 0.07, 'road2']],
  pictures: { porch: [230, 265, (g, w, h) => { ground(g, w, h, '#a9aba0'); for (let k = 0; k < 16; k++) (g.fillStyle = k % 2 ? 'rgba(80,90,85,.25)' : 'rgba(235,235,225,.25)'), g.fillRect((k * 53) % w, (k * 71) % h, 46, 22); (g.fillStyle = '#17191a'), g.fillRect(w * 0.62, h * 0.12, w * 0.33, h * 0.88), g.fillRect(w * 0.2, h * 0.42, w * 0.24, h * 0.22), (g.fillStyle = '#5b6668'), g.fillRect(w * 0.67, h * 0.18, w * 0.23, h * 0.6), (g.fillStyle = 'rgba(0,0,0,.3)'), g.fillRect(0, 0, w, h * 0.08); }],
    road2: plate(90, 58, '#1f4a86', [['ΟΔΟΣ', 0.27, 'plain', 13, '#ffffff'], ['ΜΕΤΣΟΒΟΥ', 0.64, 'plain', 16, '#ffffff']]) },
  street: [...[1.5, 4, 6.5, 9, 11.5, 14, 16.5].map((u) => ['bollard', 'E', u, 2])],
};

const YELLOW = 0xf8dc98, RED = 0xa03a2c, MARBLE = 0xfaf8f0;
const arch = (g, x, y, r, foot, col) => { (g.fillStyle = col), g.beginPath(), g.arc(x, y, r, Math.PI, 0), g.lineTo(x + r, foot), g.lineTo(x - r, foot), g.fill(); };
/** Three lights of pierced plaster under one brick arch, as over every door of this church. */
const lights = (g, x, y, r) => { arch(g, x, y, r * 1.22, y + r * 0.5, '#a03a2c'), arch(g, x, y, r, y + r * 1.4, '#eed495'); for (const k of [-1, 0, 1]) { const s = r * 0.25, a = x + k * r * 0.6, t = y - (k ? 0 : r * 0.3); arch(g, a, t, s, y + r * 1.3, '#e6e3da'), (g.fillStyle = '#4a4742'); for (let j = 0; j < 5; j++) for (const i of [-0.45, 0.45]) g.beginPath(), g.arc(a + i * s, t + j * r * 0.28, s * 0.27, 0, 7), g.fill(); } };
const leaves = (g, x, foot, b, t) => { (g.fillStyle = '#43231b'), g.fillRect(x - b / 2, foot - t, b, t), (g.strokeStyle = '#6b3a2c'), (g.lineWidth = 3); for (const k of [0, 1]) for (const j of [0.06, 0.38, 0.7]) g.strokeRect(x - b / 2 + (k * b) / 2 + 5, foot - t + t * j, b / 2 - 10, t * 0.25); };
const facade = (g, w, h) => {
  const m = h / 10; ground(g, w, h, '#e9ca83'), (g.fillStyle = '#a03a2c'), g.fillRect(0, h - 4.5 * m, w, m * 0.14), lights(g, w * 0.6, h - 7.4 * m, 1.7 * m), lights(g, w * 0.16, h - 6 * m, 0.62 * m);
  arch(g, w * 0.16, h - 3.4 * m, 0.95 * m, h - 3 * m, '#a03a2c'), arch(g, w * 0.16, h - 3.4 * m, 0.7 * m, h, '#dcb96f'), leaves(g, w * 0.16, h, 1.1 * m, 2.9 * m);
  arch(g, w * 0.6, h - 3.5 * m, 1.2 * m, h, '#d9b06a'), arch(g, w * 0.6, h - 3.5 * m, 0.95 * m, h - 3.4 * m, '#8a7740'), leaves(g, w * 0.6, h, 1.8 * m, 3.3 * m);
  (g.fillStyle = '#d2d2cc'), g.fillRect(w * 0.31, h - 2.3 * m, 0.75 * m, m);
};
const aisle = (g, w, h) => { const m = h / 10; ground(g, w, h, '#e9ca83'), (g.fillStyle = '#a03a2c'), g.fillRect(0, h - 4.5 * m, w, m * 0.14); for (const x of [0.25, 0.75]) lights(g, w * x, h - 6.6 * m, 0.95 * m), arch(g, w * x, h - 2.9 * m, 0.3 * m, h - 1.6 * m, '#e6e3da'); };
/** Steps and the two columns of a portal in the middle of u. */
const steps = (f, a, z) => [0, 1, 2, 3].map((k) => [f, a + 0.3 * k, z - 0.3 * k, -0.4, 0.16 * (k + 1), 0, 1.7 - 0.35 * k, MARBLE]);
const portal = (f, u) => [[f, u - 1.55, u + 1.55, 4.0, 4.3, 0, 0.7, 0xfff0c8], [f, u - 1.2, u + 1.2, 4.3, 4.6, 0, 0.6, 0xfff0c8], ...[-1.35, 1.35].map((d) => [f, u + d - 0.26, u + d + 0.26, 3.72, 4, 0.1, 0.66, MARBLE])];
const columns = (f, u) => [-1.35, 1.35].map((d) => [f, u + d, 0.38, 0.19, 0.6, 3.75, MARBLE]);
const church = {
  name: 'mpoumpoulinas-metsovou church', at: AT, seed: 26483, levels: 2, gf: 5, fh: 5, back: 0, first: 9, sun: false, style: 4, paint: YELLOW, slab: [0.2, RED],
  ring: [[32.7, -0.3, 1], [27.4, -1.25, 1], [27.3, -0.2, 1], [19.2, -1.7, 1], [19.5, -3.2, 1], [9.3, -5, 1], [10, -8.8, 1], [9.4, -8.9, 1], [10.9, -16.8, 1], [11.5, -16.6, 1], [12.2, -20.1, 2], [14.3, -20.7, 2], [14.7, -22.7, 2], [19.1, -21.9, 2], [18.5, -18.6, 2], [22.4, -17.8, 2], [22.5, -18.7, 2], [30.8, -17.2, 2], [35.5, -15.2, 2], [34.4, -9.6, 2], [36, -7.5, 2], [33.7, -5.6, 2]],
  frames: { Q: { wall: 0 }, q: { wall: 1 }, P: { wall: 2 }, p: { wall: 3 }, S: { wall: 4 }, s: { wall: 5 }, w: { wall: 6 }, W: { wall: 7 }, n: { wall: 8 }, T: { wall: 9 } },
  storeys: { 0: [[5.38, 'blind']], 1: [[1.05, 'blind']], 2: [[8.24, 'blind']], 3: [[1.53, 'blind']], 4: [[10.36, 'blind']], 5: [[3.86, 'blind']], 6: [[0.61, 'blind']], 7: [[8.04, 'blind']], 8: [[0.63, 'blind']], 9: [[3.57, 'blind']] },
  plain: ['Q', 'q', 'P', 'p', 'S', 's', 'w', 'W', 'n', 'T'].map((f) => [f, 0, null, -0.8, 5, 0, YELLOW]),
  panes: [],
  boxes: [...steps('W', 0.2, 7.6), ...portal('W', 4.82), ...steps('P', 1.6, 8), ...portal('P', 4.94),
    ...[['Q', 5.38], ['P', 8.24], ['S', 10.36], ['s', 3.86], ['W', 8.04], ['T', 3.57]].map(([f, l], k) => [f, 0, l, 10 + 0.01 * k, 10.3 + 0.01 * k, 0, 0.35, RED]),
    ['P', 1.2, 7.4, 10, 11.7, -14, -0.3, YELLOW], ['P', 1, 7.6, 11.7, 12, -14.2, -0.05, RED], ['W', 1.2, 7.2, 10, 11.6, -20, -0.3, YELLOW], ['W', 1, 7.4, 11.6, 11.9, -20, -0.05, RED],
    ['T', 0.2, 3.3, 10, 13.6, -3.4, -0.2, YELLOW], ['T', 0, 3.5, 13.6, 13.9, -3.6, 0, RED]],
  rounds: [...columns('W', 4.82), ...columns('P', 4.94), ['P', 4.3, -8.5, 3.5, 10, 12.6, YELLOW], ...[[3.9, 12.6, 12.85], [3.3, 12.85, 13.3], [2.6, 13.3, 13.7], [1.6, 13.7, 14], [0.6, 14, 14.25]].map(([r, a, z]) => ['P', 4.3, -8.5, r, a, z, RED])],
  boards: [['W', 0.02, 8.02, 0, 10, 0.05, 'facade'], ['P', 0.12, 8.12, 0, 10, 0.05, 'facade'], ['S', 0.18, 10.18, 0, 10, 0.05, 'aisle']],
  pictures: { facade: [396, 495, facade], aisle: [450, 450, aisle] },
  street: [['orange', 'P', -0.9, 2.4, 1.2], ['orange', 'P', 8.1, 2.4, 1.2], ['orange', 'Q', 2.7, 2.4, 1.2], ['orange', 'W', -0.8, 2.6, 1.2], ['orange', 'W', -4, 2.6, 1.2], ['kiosk', 'Q', 6.8, 1.8, 2.8]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_20': { 23239: peach, 12697: cavaHouse, 3760: white, 26483: church } };
