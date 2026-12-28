// Πριγκηποννήσων with Τσαλδάρη Κωνσταντίνου. Measured on Mapillary 1145929529470491, 952162948844180, 567567948219603, 686277736007642, 1307207469805120, 144192404854750, 415179860215753,
// 1205429890228659, 131271009528220, 1207324166539013, 1979842248879821, 374963521324930, 424525802822687, 136399648719280, 684080672680055, 160333569790202 and 292876262975443 (all February 2022).
// The map draws the pink house and the block with the green awnings as one house (32688). They are of 2 and 6 storeys, so the block has gone over to its neighbour 32683, which is as tall.
import { BIG, DOOR, MARKET, OFFICE, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [1264, -2232];
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); };
const box = (g, x, y, w, h, col) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const glass = (g, x, y, w, h) => { const f = g.createLinearGradient(x, y, x + w * 0.5, y + h); f.addColorStop(0, '#46535a'), f.addColorStop(1, '#14181b'), (g.fillStyle = f), g.fillRect(x, y, w, h), box(g, x + w * 0.3, y, w * 0.13, h, 'rgba(215,228,232,.12)'); };
/** Graffiti that spells nothing. */
const scrawl = (g, x, y, w, h, col, n = 5) => { (g.strokeStyle = col), (g.lineWidth = Math.max(3, h * 0.06)), (g.lineJoin = 'round'); for (let k = 0; k < n; k++) { const b = w / n, a = x + b * k, s = k % 2 ? 1 : -1, c = a + b / 2, m = y + h / 2; g.beginPath(), g.ellipse(c, m + s * h * 0.12, b * 0.62, h * 0.3, s * 0.5, k, k + 5), g.stroke(), g.beginPath(), g.moveTo(c - s * b * 0.5, y + h * 0.05), g.quadraticCurveTo(c + s * b * 0.7, m, c - s * b * 0.2, y + h * 0.95), g.stroke(); } };
const strokes = (g, x, y, w, rows, step, col) => { (g.fillStyle = col); for (let k = 0; k < rows; k++) g.fillRect(x, y + k * step, w * (0.65 + 0.35 * ((k * 7) % 5) / 4), step * 0.4); };

const lattice = (g, w, h) => { ground(g, w, h, '#7d4a40'), (g.strokeStyle = '#e0a797'), (g.lineWidth = 4); for (let x = 0; x < w; x += 18) for (let y = 0; y < h; y += 18) g.strokeRect(x + ((y / 18) % 2) * 7, y, 18, 10); };
const steps = (g, w, h) => { ground(g, w, h, '#4a2f2b'), box(g, w * 0.12, 0, w * 0.76, h * 0.68, '#5d3a30'), box(g, w * 0.48, 0, 4, h * 0.68, '#2f1d1a'); for (let k = 0; k < 5; k++) box(g, 0, h * (0.68 + 0.064 * k), w, h * 0.045, k % 2 ? '#a99a90' : '#bdb0a5'); };
const PINK = 0xd99a88;
const pink = {
  name: 'prigkiponnison-konstantinou pink', at: AT, seed: 32688, levels: 2, gf: 4.2, fh: 3.5, back: 0, first: 1, sun: true, paint: PINK, slab: [0.24, 0xcfc4b8],
  ring: [[5, 37.8, 1], [-2.2, 36, 1], [-8.9, 34.6, 0], [-5.7, 16.7, 1], [10.2, 19.9, 0]],
  frames: { N: { wall: 3 }, B: { wall: 0 }, C: { wall: 1 } },
  storeys: { 3: [[16.22, 'blind']], 0: [[7.42, 'blind']], 1: [[6.84, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.2, 0, 0xd39482, 0.35], ['N', 1.4, 9.2, -0.8, 2.3, 0.02, 0xc2a9ae, 0.3], ['N', 11.4, 16, -0.8, 2.1, 0.02, 0xc2a9ae, 0.3], ['B', 0, null, -0.8, 4.2, 0, PINK], ['C', 0, null, -0.8, 4.2, 0, PINK]],
  panes: [...[4.2, 7.8, 12.4].map((u) => ['N', u - 1.35, u + 1.35, 4.3, 7.5, 0.04, WINDOW, 0, 1, 1]), ['B', 2, 3.4, 5, 6.5, 0.04, WINDOW, 0, 1, 1], ['C', 2, 3.4, 5, 6.5, 0.04, WINDOW, 0, 1, 1]],
  boxes: [
    ['N', 1.6, 14.6, 4.05, 4.28, 0, 1.15, 0xd8cdc2], ['N', 0, 16.22, 7.55, 7.8, 0, 0.45, 0xc98a79],
    ...[3.3, 6.3, 12.4].map((u) => ['N', u, u + 1.3, 1.95, 3.35, 0, 0.08, 0xe6e2da]), ['N', 8, 8.75, 2.75, 3.25, 0, 0.35, 0xc9c5bc],
  ],
  rails: [['N', 1.65, 14.55, 4.28, 0.95, 1.1, 'bars', 0xe4dcd4]],
  boards: [['N', 0.25, 1.15, 0, 2.7, 0.05, 'steps'], ['N', 0.2, 1.2, 2.8, 3.4, 0.05, 'lattice'], ['N', 9.6, 11.1, 0, 3, 0.05, 'steps'], ['N', 9.6, 11.1, 3.1, 3.8, 0.05, 'lattice'], ['N', 4.65, 6.25, 0.95, 2.2, 0.05, 'tag']],
  pictures: { 'steps': [150, 290, steps], 'lattice': [150, 70, lattice], 'tag': [190, 150, (g, w, h) => { ground(g, w, h, '#c2a9ae'), scrawl(g, w * 0.1, h * 0.14, w * 0.72, h * 0.72, '#2e2a30', 3); }] },
  street: [['clear', 'N', 8, 2.5, 8, 'tree'], ['clear', 'N', 4, 13, 7, 'tree'], ['clear', 'N', 13, 13, 6, 'tree'], ['mulberry', 'N', 2.6, 2.1, 0.75], ['mulberry', 'N', 14.2, 2.1, 0.8]],
};

function opap(g, w, h) {
  const m = w / 5.6; ground(g, w, h, '#b9b4a8'), box(g, 0, 0, w, h * 0.2, '#1597bd'), box(g, 0, h * 0.17, w, h * 0.03, '#0d6f8e'), says(g, 'οπαπ', w * 0.9, h * 0.1, w * 0.17, 'plain', h * 0.13, '#eaf6fa');
  box(g, 0, h * 0.24, 1.7 * m, h * 0.68, '#eceae4'); const man = (x, y, r) => [['#2f8fc6', 0, -2.6], ['#4aa84e', 0, -1.2], ['#4aa84e', -1.2, -1.3], ['#4aa84e', 1.2, -1.3], ['#2c6fb0', -2.3, -1.7], ['#2c6fb0', 2.3, -1.7], ['#c8372f', 0, 0.1], ['#c8372f', -0.9, 1.2], ['#c8372f', 0.9, 1.2], ['#e08a2c', -1.7, 2.2], ['#e08a2c', 1.7, 2.2]].forEach(([c, a, b]) => ((g.fillStyle = c), g.beginPath(), g.arc(x + a * r, y + b * r, r * 0.55, 0, 7), g.fill()));
  man(0.85 * m, h * 0.58, h * 0.1), box(g, 1.75 * m, 0, 0.85 * m, h * 0.23, '#0f84a8'), man(2.17 * m, h * 0.115, h * 0.034);
  glass(g, 1.8 * m, h * 0.26, 0.9 * m, h * 0.7), box(g, 2.78 * m, h * 0.26, 0.45 * m, h * 0.26, '#cfe3ea'), strokes(g, 2.83 * m, h * 0.29, 0.3 * m, 5, h * 0.04, '#2f7da0');
  glass(g, 3.3 * m, h * 0.24, 1.45 * m, h * 0.6), box(g, 3.4 * m, h * 0.34, 0.8 * m, h * 0.13, '#d9d4c6'), box(g, 3.5 * m, h * 0.36, 0.25 * m, h * 0.09, '#c0392f'), box(g, 3.3 * m, h * 0.62, 1.45 * m, h * 0.2, '#20407a'), glass(g, 4.85 * m, h * 0.24, 0.7 * m, h * 0.72), box(g, 4.8 * m, h * 0.22, 5, h * 0.74, '#d5d5d0');
}
function tents(g, w, h) {
  ground(g, w, h, '#8d8a80'), box(g, 0, 0, w, h * 0.17, '#e3cf1c'), says(g, 'ΤΕΝΤΕΣ', w * 0.5, h * 0.085, w * 0.7, 'plain', h * 0.11, '#a5281f');
  glass(g, w * 0.04, h * 0.2, w * 0.9, h * 0.66), (g.strokeStyle = '#d9d8d2'), (g.lineWidth = 6), g.strokeRect(w * 0.05, h * 0.36, w * 0.28, h * 0.6), g.beginPath(), g.moveTo(w * 0.05, h * 0.68), g.lineTo(w * 0.33, h * 0.68), g.stroke();
  says(g, 'ΤΕΝΤΕΣ', w * 0.66, h * 0.4, w * 0.52, 'plain', h * 0.09, '#f0df2a'), box(g, w * 0.44, h * 0.49, w * 0.44, h * 0.03, '#a5281f'), box(g, w * 0.38, h * 0.68, w * 0.56, h * 0.16, '#9fb8a8');
}
function garage(g, w, h) {
  ground(g, w, h, '#2a1315'), box(g, 0, h * 0.28, w, h * 0.72, '#4a1517'), box(g, w * 0.08, h * 0.5, w * 0.3, h * 0.4, '#8c1f1f'), box(g, w * 0.55, h * 0.42, w * 0.35, h * 0.14, '#b32a26'), box(g, w * 0.5, h * 0.62, w * 0.4, h * 0.3, '#1b1618');
  box(g, 0, 0, w, h * 0.27, '#d8d4cc'), box(g, 5, 5, w - 10, h * 0.27 - 10, '#17171a'), scrawl(g, w * 0.4, h * 0.04, w * 0.2, h * 0.12, '#c42a2a', 2), says(g, 'Service', w * 0.52, h * 0.2, w * 0.3, 'brush', h * 0.07, '#d23a34'), strokes(g, w * 0.08, h * 0.05, w * 0.2, 2, h * 0.05, '#77706c'), strokes(g, w * 0.72, h * 0.05, w * 0.2, 2, h * 0.05, '#77706c');
}
const list = (g, w, h) => { ground(g, w, h, '#a81f26'), box(g, 0, 0, w, h * 0.36, '#e4ddd2'), says(g, 'SERVICE', w / 2, h * 0.035, w * 0.8, 'plain', h * 0.04, '#6b2a28'), strokes(g, w * 0.15, h * 0.075, w * 0.7, 7, h * 0.038, '#8a5a55'), box(g, 0, h * 0.38, w, h * 0.12, '#e4ddd2'), says(g, 'TOYOTA', w / 2, h * 0.41, w * 0.85, 'plain', h * 0.045, '#a5281f'), says(g, 'NISSAN', w / 2, h * 0.465, w * 0.85, 'plain', h * 0.045, '#a5281f'), box(g, w * 0.14, h * 0.55, w * 0.72, h * 0.42, '#5a1518'); for (let k = 1; k < 5; k++) box(g, w * (0.14 + 0.144 * k), h * 0.55, 3, h * 0.42, '#c4353a'); };

const TILE = 0xc79f78, GREEN = 0x14594a, NAVY = 0x2a3350, SAIL = 0xa39c90;
const south = {
  name: 'prigkiponnison-konstantinou opap', at: AT, seed: 32683, levels: 6, gf: 4.2, fh: 3.05, back: 0, first: 1, sun: true, paint: 0xd2c4a6, slab: [0.24, 0xc9bda8],
  flats: { rail: 'bars', iron: 0x34312f, cloth: SAIL, stripes: false },
  ring: [[42.3, 45.8, 1], [14.2, 40, 1], [5, 37.8, 0], [10.2, 19.9, 1], [19.4, 22.6, 1], [28, 26.2, 1], [45.4, 32.7, 0]],
  frames: { R: { wall: 0 }, Q: { wall: 1 }, T: { wall: 3 }, O: { wall: 4 }, L: { wall: 5 } },
  storeys: { 3: [[0.4, 'blind'], [9.1, 'flats', { rail: 'bars', iron: NAVY, cloth: GREEN }], [9.59, 'blind']], 4: [[8.6, 'flats'], [9.32, 'blind']], 5: [[0.4, 'blind'], [9.3, 'flats'], [18.57, 'flats']] },
  plain: [['T', 0, null, -0.8, 4.2, 0, 0x8b8882], ['O', 0, null, -0.8, 4.2, 0, 0xb4aea2], ['L', 0, null, -0.8, 4.2, 0, 0xa9a397], ['R', 0, null, -0.8, 4.2, 0, 0xb4aea2], ['Q', 0, null, -0.8, 4.2, 0, 0xb4aea2]],
  panes: [['T', 0.4, 1.7, 0.7, 2.9, 0.05, SHOP, SMALL], ['T', 1.75, 2.5, 0, 2.9, 0.05, DOOR], ['T', 7.3, 9, 0, 3, 0.05, DOOR], ['L', 1, 4.6, 0.3, 3, 0.05, BIG, SMALL], ['L', 5.6, 9, 0.3, 3, 0.05, BIG, OFFICE], ['L', 12.6, 15.4, 0.3, 3, 0.05, BIG, SMALL]],
  boxes: [
    ['T', 0, 9.59, 3.98, 4.2, 0, 1.2, TILE], ...[0, 2.6, 5.65, 6.95, 9.15].map((u) => ['T', u, u + 0.35, -0.8, 3.98, 0, 0.12, 0x77746f]), ['T', 7.3, 9.15, 3, 3.98, 0, 0.06, 0x5f5d59], ['T', 1.9, 2.55, 3.2, 3.7, 0, 0.4, 0xcac7bf],
    ['T', -0.1, 9.59, 19.45, 19.7, 0, 1.3, 0xd9c9ac], ['O', 0, 8.9, 19.44, 19.69, 0, 1.1, 0xc4baa8], ['L', 0, 18.57, 19.45, 19.7, 0, 1.1, 0xc4baa8],
    ['O', 6.12, 6.4, 2.6, 3.6, 0.1, 0.65, 0xe0b81c], ['O', 8.65, 9.3, 2.9, 3.4, 0, 0.38, 0xcac7bf], ['L', 9.7, 12.2, 3, 3.6, 0, 0.12, 0xb9aea0],
  ],
  cloths: [...[0, 1, 2, 3].map((k) => ['T', 0.5, 9, 6.98 + 3.05 * k, 1.8, 1.3, GREEN]), ['O', 0.2, 6.2, 6.98, 1.6, 1.1, SAIL], ['O', 5.6, 8.5, 10.03, 1.6, 1.1, SAIL]],
  boards: [['O', 0.4, 6, 0, 3.15, 0.06, 'opap', 0.35], ['O', 6.45, 8.65, 0, 3.75, 0.06, 'tents', 0.12], ['T', 2.98, 5.62, 0, 3.9, 0.06, 'garage', 0.12], ['T', 6.03, 6.92, 0, 3.7, 0.06, 'list'], ['L', 16.4, 18.2, 0, 3, 0.05, 'wood'], ['L', 9.8, 12.1, 0, 2.95, 0.05, 'roller']],
  pictures: { opap: [616, 346, opap], tents: [240, 410, tents], garage: [290, 429, garage], list: [110, 457, list], roller: [160, 200, roller('#85827b', '#5c5a55')], wood: [130, 216, (g, w, h) => { ground(g, w, h, '#26221f'), box(g, w * 0.36, h * 0.12, w * 0.6, h * 0.88, '#8a5227'), box(g, w * 0.46, h * 0.2, w * 0.4, h * 0.3, '#75431f'), box(g, w * 0.46, h * 0.58, w * 0.4, h * 0.34, '#75431f'); }] },
  glows: [['O', 3.4, 1.2, 2.8, 2.6, 1.9, 1.2]],
  street: [['clear', 'T', 4.5, 4, 6, 'tree'], ['clear', 'T', 4, 13, 7, 'tree'], ['clear', 'O', 4.6, 4, 6, 'tree'], ['clear', 'O', 5, 12.5, 8, 'tree']],
};

function barber(g, w, h) {
  const m = w / 5; ground(g, w, h, '#1d2a55'), box(g, 0.9 * m, h * 0.02, 2.5 * m, h * 0.16, '#33241f'), says(g, 'BARBER-SHOP', 2.15 * m, h * 0.1, 1.9 * m, 'slab', h * 0.085, '#e9e2d6');
  glass(g, 0.15 * m, h * 0.22, 2.9 * m, h * 0.7), glass(g, 3.2 * m, h * 0.2, 1.65 * m, h * 0.72);
  [['#e3c22d', 0, 0], ['#d2452e', 0.16, 0.05], ['#3f9d62', -0.05, 0.1], ['#d9772a', 0.12, 0.16], ['#b32f3a', 0.03, 0.22]].forEach(([c, a, b]) => ((g.fillStyle = c), g.beginPath(), g.ellipse((2.45 + a) * m, h * (0.32 + b), 0.22 * m, h * 0.07, 0.4, 0, 7), g.fill()));
  says(g, 'BARBER-SHOP', 2.5 * m, h * 0.69, 0.9 * m, 'slab', h * 0.05, '#dfe3ea'), box(g, 3.35 * m, h * 0.32, 0.5 * m, h * 0.2, '#c9cbd0'), strokes(g, 3.4 * m, h * 0.35, 0.35 * m, 4, h * 0.04, '#3b4152'), box(g, 3.98 * m, h * 0.2, 6, h * 0.72, '#1d2a55'), strokes(g, 3.4 * m, h * 0.64, 0.45 * m, 4, h * 0.05, '#bfc6d4');
}
function pub(g, w, h) {
  const m = w / 7.7; ground(g, w, h, '#6e1c20'), (g.fillStyle = 'rgba(30,5,8,.35)'); for (let x = 0; x < w; x += 9) g.fillRect(x, h * 0.13, 2, h);
  box(g, 0, 0, w, h * 0.16, '#b98f7c'), says(g, 'Admiral', 2 * m, h * 0.085, 3.2 * m, 'brush', h * 0.18, '#a8121c');
  for (const x of [0.6, 4.4]) { glass(g, x * m, h * 0.2, 1.9 * m, h * 0.62), (g.strokeStyle = '#4e4c4a'), (g.lineWidth = 6), g.strokeRect(x * m, h * 0.2, 1.9 * m, h * 0.62), box(g, (x + 0.92) * m, h * 0.2, 5, h * 0.62, '#4e4c4a'); for (const y of [0.4, 0.6]) box(g, x * m, h * y, 1.9 * m, 4, '#4e4c4a'); box(g, (x - 0.3) * m, h * 0.86, 2.5 * m, h * 0.05, '#a89f96'), box(g, (x - 0.45) * m, h * 0.92, 2.8 * m, h * 0.08, '#8f8780'); }
}
const yard = (g, w, h) => { ground(g, w, h, '#6c6a5e'); for (let k = 0; k < 7; k++) { box(g, (w * k) / 7, h * (0.1 + 0.05 * (k % 3)), w / 7 - 5, h, k % 3 ? '#4d7f84' : '#6b9396'); for (let x = 3; x < w / 7 - 8; x += 9) box(g, (w * k) / 7 + x, h * 0.2, 2, h, 'rgba(20,40,45,.35)'); } scrawl(g, w * 0.3, h * 0.35, w * 0.12, h * 0.3, '#1b2022', 3); };
const bars = {
  name: 'prigkiponnison-konstantinou bars', at: AT, seed: 32673, levels: 2, gf: 4.2, fh: 3.6, back: 0, first: 1, sun: true, paint: 0xc8b59c, slab: [0.24, 0xcfc6b8],
  ring: [[-7.5, 26.9, 1], [-22.8, 25, 0], [-20.5, 12.3, 1], [-5.7, 16.7, 0]],
  frames: { N: { wall: 2 }, B: { wall: 0 } }, storeys: { 2: [[15.43, 'blind']], 0: [[15.4, 'blind', { worn: 0.6 }]] },
  plain: [['N', 0, 15, -0.8, 4.2, 0, 0x5b4038], ['N', 15, null, -0.8, 4.2, 0, 0xc9c2b4], ['B', 0, null, -0.8, 4.2, 0, 0xa89a88, 0.6]],
  panes: [...[2, 7, 12.6].map((u) => ['N', u - 1.4, u + 1.4, 4.32, 7.55, 0.04, WINDOW, 0, 1, 1]), ['B', 5, 6.1, 5, 6.3, 0.04, WINDOW, 0, 1, 1], ['B', 9.6, 10.7, 5, 6.3, 0.04, WINDOW, 0, 1, 1]],
  boxes: [['N', 0.1, 15, 3.95, 4.3, 0, 1.2, 0xcfc6b8], ['N', 0, 15.43, 7.6, 8, 0, 0.5, 0xbfae98], ['N', 4, 4.8, 6.6, 7.1, 0, 0.35, 0xd0ccc3]],
  rails: [['N', 0.15, 14.95, 4.3, 0.95, 1.14, 'bars', 0x4c4038], ['N', 0.4, 3.4, 0, 0.75, 1.3, 'bars', 0xb9b5ac]],
  boards: [['N', 0.15, 5.15, 0, 3.9, 0.06, 'barber', 0.2], ['N', 5.3, 7.05, 0, 3.9, 0.06, 'entry'], ['N', 7.2, 14.9, 0, 3.9, 0.06, 'pub', 0.12], ['B', 0.2, 15.2, 0, 2.2, 0.3, 'yard']],
  pictures: { barber: [550, 429, barber], pub: [693, 351, pub], yard: [600, 88, yard], entry: [160, 357, (g, w, h) => { ground(g, w, h, '#4c4a49'), box(g, w * 0.17, h * 0.16, w * 0.66, h * 0.84, '#2a1a1a'), box(g, w * 0.23, h * 0.22, w * 0.54, h * 0.76, '#471f20'), box(g, w * 0.36, h * 0.54, w * 0.26, h * 0.06, '#d8d5cf'); }] },
  glows: [['N', 2.6, 1.2, 2.6, 2.4, 1.9, 1]],
  street: [['clear', 'N', 7.7, 2.5, 7, 'tree'], ['clear', 'N', 8, 13, 9, 'tree'], ['clear', 'N', 13.6, 19.3, 4.5, 'tree'], ['mulberry', 'N', 5.5, 2.3, 0.6], ['orange', 'N', 12.6, 2.4, 1.2]],
};

function brand(g, w, h) {
  ground(g, w, h, '#d5d0c6'), (g.fillStyle = '#b9b4aa'); for (let x = 0; x < w; x += w / 9) g.fillRect(x, 0, 2, h); for (let y = 0; y < h; y += h / 2) g.fillRect(0, y, w, 2);
  const a = h * 0.94; (g.fillStyle = '#1c569b'), g.beginPath(), g.roundRect(4, h * 0.03, a, a, a * 0.16), g.fill(), box(g, a * 0.1, h * 0.49, a * 0.86, h * 0.03, '#f2f2ee'), says(g, 'A', a * 0.53, h * 0.28, a, 'plain', h * 0.44, '#f2f2ee', 800), says(g, 'B', a * 0.53, h * 0.74, a, 'plain', h * 0.44, '#f2f2ee', 800);
  says(g, 'Βασιλόπουλος', w * 0.62, h * 0.36, w * 0.7, 'plain', h * 0.44, '#c8252c', 800), says(g, '...και του πουλιού το γάλα!', w * 0.62, h * 0.74, w * 0.68, 'plain', h * 0.2, '#1c569b');
}
const poster = (g, x, y, w, h, top, foot, price) => { box(g, x, y, w, h, '#f1efea'), box(g, x + w * 0.12, y + h * 0.1, w * 0.76, h * 0.48, top), box(g, x, y + h * 0.66, w, h * 0.34, foot), says(g, price, x + w / 2, y + h * 0.84, w * 0.9, 'plain', h * 0.24, '#ffffff'); };
function shopfront(g, w, h) {
  ground(g, w, h, '#2b2d2f'), glass(g, 4, 4, w - 8, h - 8), box(g, 4, 6, w - 8, 5, '#e6ecec');
  poster(g, w * 0.17, h * 0.12, w * 0.23, h * 0.6, '#7fa6bd', '#dfe6ea', ''), poster(g, w * 0.66, h * 0.08, w * 0.24, h * 0.62, '#5a2730', '#c9252c', '-40%'), box(g, w * 0.49, 0, 5, h, '#3a3d3f'), box(g, 0, h * 0.8, w, h * 0.2, '#8f908c');
}
function entrance(g, w, h) {
  ground(g, w, h, '#33373a'), glass(g, 5, h * 0.22, w - 10, h * 0.78), box(g, 0, h * 0.06, w, h * 0.14, '#1f93b4'), says(g, 'ΕΙΣΟΔΟΣ', w * 0.45, h * 0.13, w * 0.4, 'plain', h * 0.1, '#eef7f9');
  for (const x of [0.25, 0.5, 0.75]) box(g, w * x, h * 0.2, 5, h * 0.8, '#5a5f62'); box(g, w * 0.06, h * 0.55, w * 0.14, h * 0.22, '#2ba0c0'), poster(g, w * 0.78, h * 0.3, w * 0.19, h * 0.42, '#b5533a', '#c9252c', '3,55');
}
const box24 = (g, w, h) => { ground(g, w, h, '#74b72b'), (g.strokeStyle = '#55901c'), (g.lineWidth = 3); for (let x = 0; x < 6; x++) for (let y = 1; y < 6; y++) g.strokeRect((w * x) / 6, (h * y) / 6, w / 6, h / 6); says(g, 'BOX NOW', w * 0.5, h * 0.1, w * 0.7, 'plain', h * 0.14, '#f4f8ec', 800), box(g, w * 0.52, h * 0.36, w * 0.12, h * 0.16, '#26301a'); };
const PALE = 0xd3cec3, SEAM = 0xb3aea3, IRON = 0x4a4850;
const market = {
  name: 'prigkiponnison-konstantinou market', at: AT, seed: 32684, levels: 2, gf: 5.6, fh: 5.6, back: 0, first: 9, sun: false, paint: PALE, slab: [0.2, PALE],
  ring: [[-22.8, 25, 1], [-23.5, 30.6, 1], [-47.8, 24.1, 1], [-41.9, 3.8, 1], [-20.5, 12.3, 0]],
  frames: { N: { wall: 3 }, W: { wall: 2 }, B: { wall: 1 }, E: { wall: 0 } }, storeys: { 0: [[5.64, 'blind']], 1: [[25.15, 'blind']], 2: [[21.14, 'blind']], 3: [[23.03, 'blind']] },
  plain: ['N', 'W', 'B', 'E'].map((f) => [f, 0, null, -0.8, 5.6, 0, PALE]),
  panes: [...[0.6, 3.3, 18, 20.4].map((u) => ['N', u, u + 1.4, 6.9, 9.4, 0.05, BIG, OFFICE]), ['N', 10.8, 14.4, 0.6, 3.2, 0.05, BIG, MARKET, 2], ...[2, 6, 10, 14, 18].map((u) => ['W', u, u + 1.4, 6.9, 9.4, 0.05, BIG, OFFICE])],
  boxes: [
    ...[1.25, 2.5, 3.75, 5, 6.25, 7.5, 8.75, 10].flatMap((y) => [['N', 0, 23.03, y, y + 0.03, 0, 0.02, SEAM], ['W', 0, 21.14, y, y + 0.03, 0, 0.02, SEAM]]), ...[2.6, 5.9, 10, 14.8, 19.35, 22].map((u) => ['N', u, u + 0.03, 0, 11.2, 0, 0.025, SEAM]),
    ['N', 0, 1, -0.4, 2.6, 0, 0.05, IRON], ['N', 3.3, 5.3, -0.4, 3.2, 0, 0.05, IRON], ['N', 2.6, 5.6, 3.6, 3.72, 0, 0.8, 0x77736c], ['N', 19.6, 21.3, -0.4, 2.9, 0, 0.05, 0x26282b], ['N', 19.6, 21.3, 2.9, 3.2, 0, 0.12, 0x1f93b4],
    ['N', 9.9, 23, 4.35, 4.55, 0, 0.9, 0x5d6062], ['N', 9.9, 10, 0, 4.35, 0, 0.12, 0x4d5052], ['N', 10.3, 13.4, 0, 2.15, 0.15, 0.8, 0x5f9a22], ['N', 0, 23.03, 11.1, 11.5, 0, 0.12, PALE], ['W', 0, 21.14, 11.1, 11.5, 0, 0.12, PALE],
  ],
  boards: [['N', 5.4, 17.4, 7.1, 9.6, 0.08, 'brand', 0.3], ['N', 6.2, 9.6, 0.4, 2.9, 0.07, 'shopfront', 0.25], ['N', 15.1, 19, 0, 3.4, 0.07, 'entrance', 0.35], ['N', 10.32, 13.38, 0.02, 2.13, 0.83, 'box24', 0.12], ['N', 21.55, 22.25, 1.4, 2.5, 0.06, 'offerA'], ['N', 22.35, 23, 1.4, 2.5, 0.06, 'offerB']],
  pictures: { brand: [696, 145, brand], shopfront: [360, 265, shopfront], entrance: [410, 357, entrance], box24: [306, 211, box24], offerA: [77, 121, (g, w, h) => poster(g, 0, 0, w, h, '#c58a52', '#c9252c', '8,57')], offerB: [77, 121, (g, w, h) => poster(g, 0, 0, w, h, '#a8b27a', '#c9252c', '6,98')] },
  glows: [['N', 17, 1.4, 3.4, 3, 2.2, 1.3]],
  street: [['clear', 'N', 11, 12.5, 12, 'tree'], ['mulberry', 'N', -1, 2.4, 0.7], ['mulberry', 'N', 23.4, 2.6, 0.8]],
};

const vacant = (g, w, h) => { ground(g, w, h, '#8f9d98'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#74857f'), f.addColorStop(1, '#3d4845'), box(g, 0, 0, w, h * 0.96, f); for (let k = 0; k <= 4; k++) box(g, (w * k) / 4 - 2, 0, 4, h, '#b9c4bf'); box(g, w * 0.56, h * 0.36, w * 0.1, h * 0.1, '#ecebe4'), strokes(g, w * 0.57, h * 0.38, w * 0.08, 2, h * 0.04, '#7a3a34'); };
const tagged = (g, w, h) => { vacant(g, w, h), (g.strokeStyle = '#c9bf3c'), (g.lineWidth = 6), g.beginPath(), g.ellipse(w * 0.3, h * 0.5, h * 0.3, h * 0.32, 0, 0, 7), g.stroke(), scrawl(g, w * 0.2, h * 0.38, w * 0.2, h * 0.22, '#c9bf3c', 4); };
const WHITE = 0xe2dfd8, RAIL = 0x2f5a50;
const euca = {
  name: 'prigkiponnison-konstantinou eucalyptus', at: AT, seed: 15049, levels: 4, gf: 4.4, fh: 2.95, back: 1, first: 2, sun: true, paint: 0xe0cb9c, slab: [0.5, WHITE],
  flats: { rail: 'bars', iron: RAIL, cloth: 0xd9d5ca, stripes: false },
  // The house stands more than 2 m behind the line of the map: the paved forecourt with the big trees lies before it.
  ring: [[38.9, -11.9, 2], [37.5, -9, 2], [42.9, -6.4, 0], [38.76, 2.1, 1], [24, -4.9, 1], [29.56, -16.4, 0]],
  frames: { S: { wall: 3 }, W: { wall: 4 } },
  storeys: { 3: [[8.1, 'flats'], [16.33, 'flats']], 4: [[6.4, 'flats'], [12.77, 'flats']] },
  plain: [['S', 0, 13.3, -0.8, 4.4, 0, 0xcfcac0], ['S', 13.3, null, -0.8, 4.4, 0, 0x54483d], ['W', 0, null, -0.8, 4.4, 0, 0xd8d4ca]],
  panes: [['W', 1, 2.9, 0.6, 3.1, 0.05, BIG, SMALL], ['W', 4.1, 6.5, 0, 3.4, 0.05, BIG, SMALL, 2], ['S', 13.9, 15.6, 0, 2.7, 0.05, DOOR]],
  boxes: [
    ['S', -1.2, 16.33, 3.65, 5, 1.05, 1.2, WHITE], ['W', 0, 13.95, 3.66, 4.99, 1.05, 1.19, WHITE], ['S', -1.04, 16.33, 3.7, 3.85, 0, 1.05, 0xcfcbc2], ['W', 0, 12.77, 3.71, 3.86, 0, 1.04, 0xcfcbc2],
    ['S', 2.6, 3.5, -0.6, 3.7, 0, 0.35, 0xe9e7e2], ['S', 9.75, 10.05, -0.6, 3.7, 0, 0.12, 0xe9e7e2], ['W', 3.1, 3.95, -0.6, 3.7, 0, 0.2, 0xe9e7e2], ['W', 6.6, 6.95, -0.6, 3.7, 0, 0.2, 0xe9e7e2], ['S', 15.8, 16.3, -0.6, 2.2, 1.6, 2.1, 0xc4a884],
    ['W', -0.4, 3.6, -0.6, 0.75, 2.1, 2.45, 0xb8ab94], ['W', 3.25, 3.6, -0.6, 0.75, 0.3, 2.1, 0xb8ab94],
  ],
  rails: [['S', -1.15, 16.3, 5, 0.32, 1.12, 'bars', RAIL], ['W', 0, 13.9, 5, 0.32, 1.12, 'bars', RAIL]],
  hedges: [['W', -0.2, 3.2, 1.3, 1.2]],
  boards: [['S', 0.05, 2.6, 0, 3.6, 0.06, 'vacant'], ['S', 3.55, 9.7, 0, 3.6, 0.06, 'vacant'], ['W', 7, 12.72, 0, 3.6, 0.06, 'tagged'], ['S', 10.1, 13.2, 0, 3.5, 0.06, 'roller']],
  pictures: { vacant: [500, 300, vacant], tagged: [560, 352, tagged], roller: [180, 200, roller('#c3c0b8', '#8f8c85')] },
  street: [
    ['clear', 'S', 3, 14.5, 7, 'tree'], ['clear', 'S', 14, 14.5, 8, 'tree'], ['clear', 'S', 7, 6, 4, 'tree'], ['clear', 'S', 14.4, 6, 3, 'tree'], ['clear', 'W', -4, 7.8, 2.5, 'tree'], ['clear', 'W', 15, 7.9, 2.5, 'tree'],
    ['plane', 'S', 4, 5.3, 1], ['plane', 'S', 7.1, 5.5, 0.85], ['bush', 'S', 14.6, 2.6, 1.3], ['mulberry', 'W', 8.2, 2.6, 1.2], ['orange', 'W', 2.2, 1.4, 1.1], ['palm', 'W', -1.2, 1.8, 0.4],
    ...[-0.5, 1.4, 3.1, 5.6, 8.8, 10.6].map((u) => ['bollard', 'S', u, 6.3]), ...[6, 7.8, 9.8, 11.8].map((u) => ['bollard', 'W', u, 6.3]),
  ],
};

function ortho(g, w, h) {
  const m = w / 5.3; ground(g, w, h, '#e4e0d6');
  for (const [x, a] of [[0.05, 0.95], [2.15, 3.05]]) glass(g, x * m, h * 0.03, a * m, h * 0.94), box(g, x * m, h * 0.03, a * m, h * 0.32, '#4f7f63'), strokes(g, (x + 0.12) * m, h * 0.13, a * 0.38 * m, 5, h * 0.04, '#cfe0d4');
  strokes(g, 3.75 * m, h * 0.13, 1.2 * m, 5, h * 0.04, '#cfe0d4'), says(g, 'ΟΡΘΟΠΕΔΙΚΑ - ΙΑΤΡΙΚΑ  ΠΡΟΪΟΝΤΑ ΥΓΕΙΑΣ', 3.67 * m, h * 0.075, 2.9 * m, 'plain', h * 0.06, '#f0f4ee');
  box(g, 1.05 * m, 0, 1.02 * m, h, '#efede8'), glass(g, 1.12 * m, h * 0.05, 0.88 * m, h * 0.92), box(g, 2.6 * m, h * 0.4, 1.1 * m, h * 0.32, '#d9c98c'), box(g, 2.7 * m, h * 0.44, 0.4 * m, h * 0.2, '#c2553c'), box(g, 3.2 * m, h * 0.5, 0.4 * m, h * 0.18, '#7b4a86');
  for (const x of [4, 4.65]) (g.fillStyle = '#e6d9c8'), g.beginPath(), g.roundRect(x * m, h * 0.52, 0.36 * m, h * 0.4, 8), g.fill();
}
const hall = (g, w, h) => { ground(g, w, h, '#cdbb8e'); for (const [x, a] of [[0.05, 0.4], [0.52, 0.43]]) for (const [y, b] of [[0.04, 0.4], [0.5, 0.45]]) glass(g, w * x, h * y, w * a, h * b); box(g, w * 0.56, h * 0.36, w * 0.12, h * 0.05, '#eeeae0'), box(g, w * 0.47, h * 0.46, 5, h * 0.12, '#8f7b45'); };
function cafe(g, w, h) {
  ground(g, w, h, '#3b3d3e'), box(g, 0, 0, w, h * 0.14, '#d5762a'); for (let k = 0; k < 5; k++) (g.fillStyle = k % 2 ? '#e8c07a' : '#8c4a22'), g.beginPath(), g.ellipse(w * (0.05 + 0.075 * k), h * 0.07, w * 0.03, h * 0.045, 0.3, 0, 7), g.fill(); strokes(g, w * 0.55, h * 0.04, w * 0.22, 1, h * 0.16, '#7a3514');
  for (let k = 0; k < 5; k++) glass(g, w * (0.01 + 0.198 * k), h * 0.17, w * 0.185, h * 0.79); box(g, w * 0.03, h * 0.17, w * 0.18, h * 0.08, '#b7b8b4'), box(g, w * 0.23, h * 0.32, w * 0.09, h * 0.26, '#a8262a'), box(g, w * 0.41, h * 0.2, w * 0.05, h * 0.18, '#e2742c'); for (const x of [0.3, 0.36]) (g.fillStyle = '#e6c62e'), g.beginPath(), g.arc(w * x, h * 0.24, h * 0.045, 0, 7), g.fill();
}
const under = (g, w, h) => { ground(g, w, h, '#2f3634'), scrawl(g, w * 0.2, h * 0.12, w * 0.6, h * 0.34, '#d6d9d2', 6), scrawl(g, w * 0.25, h * 0.56, w * 0.4, h * 0.3, '#d6d9d2', 4); };
const blinds = roller('#a08a68', '#7c6a4e');
const LIGHT = 0xe6dfcd, SMOKE = 0x5f6568, FLAX = 0xd9d2c4;
const north = {
  name: 'prigkiponnison-konstantinou north', at: AT, seed: 21958, levels: 6, gf: 4.1, fh: 3, back: 0, first: 2, sun: true, paint: LIGHT, slab: [0.28, 0xeae6dc],
  flats: { rail: 'wall', iron: SMOKE, cloth: FLAX, stripes: false },
  ring: [[-19, -41.8, 2], [-15.2, -39.9, 2], [-14.6, -41.1, 2], [-16.5, -42, 2], [-15, -45, 0], [-1.9, -38.5, 1], [-9.7, -22.9, 1], [-24.8, -30.4, 0]],
  frames: { E: { wall: 5 }, S: { wall: 6 } },
  storeys: { 5: [[7.4, 'flats'], [14.6, 'flats'], [17.44, 'blind']], 6: [[8.4, 'flats'], [16.86, 'flats']] },
  plain: [['E', 0, null, -0.8, 4.1, 0, 0xb5aea2], ['S', 0, null, -0.8, 4.1, 0, 0xe9e5db]],
  panes: [['E', 13.6, 17.1, 0.2, 3.3, 0.05, BIG, SMALL, 2], ['E', 11.4, 12.8, 0, 2.6, 0.05, DOOR]],
  boxes: [
    ['S', 0, 16.86, 3.65, 4.05, 0, 0.15, 0xefece4], ...[[0.8, 2.3], [2.9, 4.6], [7.4, 9.2], [9.8, 11.6], [14.4, 16.2]].map(([a, z]) => ['S', a, z, 4.15, 4.85, 0, 0.3, SMOKE]),
    ...[5.35, 9].map((u) => ['S', u, u + 0.5, -0.6, 3.65, 0, 0.12, 0xefece4]),
    ['S', 8.9, 17.4, 3.2, 3.3, 0.1, 3.1, 0xcdbb9f], ...[9.1, 13, 17.1].map((u) => ['S', u, u + 0.14, -0.3, 3.2, 2.9, 3.04, 0x2b2c2e]),
    ['E', 0.6, 6.4, 2.1, 2.45, 0, 1.6, 0xd6d1c5], ...[5.7, 8.5, 11, 13].map((u) => ['E', u, u + 0.4, -0.6, 4.1, 0, 0.12, 0xcfc9bc]), ['E', 8.9, 9.6, 3.2, 3.7, 0.12, 0.45, 0xd2cfc6],
    ['E', 0, 14.7, 19, 19.25, 0, 1.2, 0xe4dfd4], ['S', 0, 16.86, 19.01, 19.24, 0, 1.2, 0xe4dfd4],
    ['S', 8.95, 10.6, -0.3, 0.45, 2.1, 2.6, 0xd9d3c6], ['S', 5.5, 6, -0.3, 0.45, 1.5, 2.2, 0xe6e2d8],
  ],
  cloths: [['E', 1, 6, 4, 1.4, 1.5, 0xaaa79f], ['S', 3.6, 16.4, 12.9, 1.6, 1, 0xdf9f3a], ['S', 0.5, 8, 18.9, 1.6, 0.9, FLAX], ['S', 8.8, 16.4, 18.9, 1.6, 0.8, FLAX], ['E', 0.4, 7, 18.9, 1.6, 0.9, 0xb9b6ae], ['E', 7.7, 14.2, 18.9, 1.6, 0.9, 0xb9b6ae], ['E', 7.7, 14.2, 12.9, 1.4, 0.7, 0xcf8a3c]],
  hedges: [['S', 9, 10.55, 2.35, 0.8]],
  boards: [['S', 0.05, 5.3, 0, 3.6, 0.06, 'ortho', 0.3], ['S', 5.95, 8.85, 0, 3.3, 0.06, 'hall', 0.1], ['S', 9.55, 16.75, 0, 3.6, 0.06, 'cafe', 0.3], ['E', 0.8, 5.6, 0, 2.1, 0.06, 'under'], ['E', 6.2, 8.4, 2.3, 3.8, 0.06, 'blinds'], ['E', 9.7, 10.9, 2.3, 3.8, 0.06, 'blinds']],
  pictures: { ortho: [583, 396, ortho], hall: [260, 296, hall], cafe: [690, 345, cafe], under: [336, 147, under], blinds: [120, 90, blinds] },
  glows: [['S', 13, 1.4, 3, 3, 2.2, 1.2], ['S', 3.4, 1.2, 2.8, 2.6, 2, 1.2]],
  street: [['clear', 'S', 3.7, 7.8, 2.5, 'tree'], ['clear', 'S', 12.2, 7.7, 2.5, 'tree'], ['clear', 'S', 20.7, 7.6, 2.5, 'tree'], ['mulberry', 'S', 2.3, 7.7, 0.9], ['mulberry', 'S', 8.1, 7.7, 1], ['mulberry', 'E', 1.8, 5, 0.9], ['mulberry', 'E', 11, 3, 0.8], ['mulberry', 'E', 14.6, 3.6, 0.8], ['planter', 'S', 6.2, 1.9]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '23_18': { 32688: pink, 32683: south, 15049: euca }, '22_18': { 32673: bars, 32684: market }, '22_17': { 21958: north } };
