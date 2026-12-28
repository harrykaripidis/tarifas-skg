// The Pavlidis chocolate factory on Πειραιώς (Pireos). Measured on Mapillary 144559768479717, 192998373615254 and 211225355030263 (January 2023), and for the garden side on 2750025151959735 (March 2022).
// The straightened sheets are about 1.6 times too large: their cameras were taken to stand 12 m from the wall. Bearings in the three panoramas put them at 6.5 m, and then the front has the 30.25 m of the map and the eaves lie at 8 m.
import { ground } from './draw.js';

const AT = [-2230, 96];
const OCHRE = 0xdacdac, PALE = 0xd8d4ca, TRIM = 0xcdb888, TILE = 0x8a5140, IRON = 0x34322f, LEAD = 0xcfba8a;
const PAINT = '#dacdac';

const barred = (cols, rows) => (g, w, h) => {
  ground(g, w, h, '#3f6b50'), (g.fillStyle = '#1d2a26'), g.fillRect(w * 0.1, h * 0.05, w * 0.8, h * 0.9);
  (g.fillStyle = 'rgba(190,205,190,.22)'), g.fillRect(w * 0.16, h * 0.08, w * 0.28, h * 0.4);
  (g.fillStyle = '#4c7a5c'), g.fillRect(w * 0.46, 0, w * 0.08, h), g.fillRect(0, h * 0.3, w, h * 0.03);
  (g.fillStyle = '#6d8a72'); for (let k = 1; k < cols; k++) g.fillRect((w * k) / cols - 1.5, 0, 3, h); for (let k = 1; k < rows; k++) g.fillRect(0, (h * k) / rows - 1.5, w, 3);
};
function sash(g, w, h) {
  ground(g, w, h, '#6f6a56'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#6d8494'), f.addColorStop(0.5, '#3a474f'), f.addColorStop(1, '#22292d');
  (g.fillStyle = f), g.fillRect(w * 0.08, h * 0.05, w * 0.84, h * 0.91), (g.fillStyle = '#7d785f'), g.fillRect(w * 0.46, 0, w * 0.08, h);
  for (const y of [0.33, 0.64]) g.fillRect(0, h * y, w, h * 0.03);
}
function gate(g, w, h) {
  ground(g, w, h, '#7f8d66');
  for (const x of [0.03, 0.52]) for (const [y, t] of [[0.03, 0.4], [0.47, 0.5]]) {
    g.save(), g.beginPath(), g.rect(w * x, h * y, w * 0.45, h * t), g.clip(), (g.strokeStyle = '#5f6d4c'), (g.lineWidth = 2.5), g.beginPath();
    for (let k = -h; k < w + h; k += 9) x < 0.5 ? (g.moveTo(k, 0), g.lineTo(k + h, h)) : (g.moveTo(k, 0), g.lineTo(k - h, h));
    g.stroke(), g.restore();
  }
  (g.fillStyle = '#4b563c'), g.fillRect(w * 0.495, 0, 4, h), g.fillRect(0, h * 0.445, w, 3);
}
function name(g, w, h) {
  // each letter by itself: on the wall they are metal letters set far apart
  ground(g, w, h, PAINT); const text = 'ΕΡΓΟΣΤΑΣΙΑ ΠΑΥΛΙΔΟΥ', step = w / text.length;
  (g.font = `700 ${h * 0.74}px sans-serif`), (g.textAlign = 'center'), (g.textBaseline = 'middle');
  [...text].forEach((c, k) => { (g.fillStyle = '#f0e2bd'), g.fillText(c, step * (k + 0.5) - 1.5, h * 0.53 - 1.5), (g.fillStyle = '#5d5546'), g.fillText(c, step * (k + 0.5), h * 0.53); });
}
const scrawl = (back, inks, seed) => (g, w, h) => {
  ground(g, w, h, back); let s = seed; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; g.lineCap = 'round';
  inks.forEach((ink, k) => {
    const y = (h * (k + 0.5)) / inks.length, t = (h / inks.length) * 0.4; let x = w * 0.12; (g.strokeStyle = ink), (g.lineWidth = 3.5), g.beginPath(), g.moveTo(x, y);
    while (x < w * 0.8) { const a = w * (0.05 + 0.12 * r()), up = t * (0.4 + 0.6 * r()), down = t * (0.3 + 0.7 * r()); g.bezierCurveTo(x + a * 2, y - up * 1.3, x - a, y - up, x + a * 0.4, y + down), g.quadraticCurveTo(x + a * 0.8, y + down * 0.6, x + a, y + t * (r() - 0.6)), (x += a); }
    g.stroke();
  });
};

const low = [3.15, 6.3, 9.2, 12.95, 15.05, 18.2, 23.5, 26.1, 28.3];
const arched = [3.15, 6.3, 9.2, 12.95, 14.85], middle = [17, 18.68, 20.35, 22.03, 23.7];
const garden = Array.from({ length: 18 }, (_, k) => 3.2 + 1.95 * k), pairs = [5, 9.5, 14.5, 20.1, 22.6, 27.3, 29.9];
/** An upper window: its head is cut to a flat arch by two corners of wall. */
const arch = (f, u) => [[f, u - 0.5, u - 0.26, 6.93, 7.07, 0, 0.07, OCHRE], [f, u + 0.26, u + 0.5, 6.93, 7.07, 0, 0.07, OCHRE], [f, u - 0.62, u + 0.62, 7.07, 7.17, 0, 0.1, TRIM], [f, u - 0.6, u + 0.6, 5.38, 5.47, 0, 0.1, TRIM]];

const factory = {
  name: 'pireos-h22 pavlidis', at: AT, seed: 12338, levels: 2, gf: 4.9, fh: 3.1, back: 0, first: 9, paint: OCHRE, slab: [0.1, TRIM],
  // cut at u 24.7 of the front: the wing to the right of it has one storey only, and stands as a box in frame N
  ring: [[15.4, 1.6, 2], [10.1, 6.1, 2], [2.32, -2.6, 1], [20.7, -19.1, 2], [45.9, 9.4, 0], [39.1, 15.3, 0], [36.1, 11.8, 0], [29.6, 17.6, 2]],
  frames: { S: { wall: 1 }, N: { wall: 2 }, G: { wall: 3 } },
  storeys: { 1: [[11.67, 'blind']], 2: [[24.7, 'blind']], 3: [[38.04, 'blind']] },
  worn: { N: 0.3, G: 0.25 },
  plain: [['N', 0, null, -0.8, 4.9, 0, OCHRE, 0.4], ['G', 0, null, -0.8, 4.9, 0, OCHRE, 0.3], ['S', 0, null, -0.8, 4.9, 0, OCHRE]],
  boxes: [
    ['N', 24.7, 30.25, -0.8, 4.85, -11.6, 0, OCHRE], ['N', 24.6, 30.45, 4.85, 5, -11.7, 0.22, PALE], ['N', 24.72, 30.35, 5, 5.12, -11.6, 0.14, TILE],
    ['N', 0, 24.7, 4.42, 4.7, 0, 0.1, PALE], ['N', 0, 24.7, 4.7, 4.9, 0, 0.2, PALE], ['N', 24.7, 30.25, 4.45, 4.85, 0, 0.1, PALE],
    ['G', 0, 38.04, 4.42, 4.7, 0, 0.1, PALE], ['G', 0, 38.04, 4.7, 4.9, 0, 0.2, PALE],
    ['N', -0.2, 15.95, 7.86, 8.05, 0, 0.3, TRIM], ['N', 15.85, 24.85, 7.8, 8.05, 0, 0.35, PALE], ['N', 15.8, 24.9, 8.05, 8.22, -0.5, 0.42, TILE], ['G', 0, 38.24, 7.86, 8.05, 0, 0.3, TRIM], ['S', 0, 11.67, 7.86, 8.05, 0, 0.25, TRIM],
    ...[0, 7.55, 10.35, 11.25, 15.5].map((u) => ['N', u, u + 0.4, 4.9, 7.86, 0, 0.08, OCHRE]), ...[15.95, 24.3].map((u) => ['N', u, u + 0.4, -0.8, 7.8, 0, 0.13, OCHRE]),
    ...[0.1, 12, 25.6, 37.6].map((u) => ['G', u, u + 0.4, 4.9, 7.86, 0, 0.08, OCHRE]),
    ...arched.flatMap((u) => arch('N', u)), ...garden.flatMap((u) => arch('G', u).slice(2)), ['N', 16.4, 24.3, 5.33, 5.45, 0, 0.1, TRIM],
    ...low.flatMap((u) => [['N', u - 0.75, u + 0.75, 0.5, 3.02, 0, 0.07, PALE], ['N', u - 0.85, u + 0.85, 2.86, 3.08, 0, 0.11, PALE]]),
    ...pairs.map((u) => ['G', u - 0.62, u + 0.62, 1.45, 4.1, 0, 0.06, PALE]),
    ['N', 19.75, 20.05, -0.8, 3.3, 0, 0.1, TRIM], ['N', 22.15, 22.45, -0.8, 3.3, 0, 0.1, TRIM], ['N', 19.65, 22.55, 3.3, 3.5, 0, 0.16, TRIM], ['N', 19.5, 22.7, 3.5, 3.62, 0, 0.28, PALE],
    ['N', 10.92, 11.06, -0.2, 7.86, 0.02, 0.17, LEAD], ['N', 24.78, 24.9, -0.2, 4.45, 0.02, 0.16, LEAD], ['N', 10.6, 10.82, -0.2, 0.75, 0.05, 0.27, 0x9c2a22],
    ['N', 16.42, 16.47, 0.9, 7.8, 0.2, 0.25, LEAD], ['N', 16.8, 16.85, 0.9, 7.8, 0.2, 0.25, LEAD], ...Array.from({ length: 14 }, (_, k) => ['N', 16.47, 16.8, 1.1 + 0.48 * k, 1.14 + 0.48 * k, 0.21, 0.24, LEAD]),
    ['N', 18.9, 21.8, 8.22, 8.4, -0.5, 0.1, PALE],
  ],
  // the two figures on the roof: from the road no more than a pale shape with a head
  rounds: [19.45, 21.25].flatMap((u) => [['N', u, -0.2, 0.2, 8.4, 9.0, 0xd5cfc0], ['N', u + 0.06, -0.2, 0.14, 9.0, 9.3, 0xd5cfc0], ['N', u + 0.04, -0.2, 0.09, 9.3, 9.5, 0xd5cfc0]]),
  rails: [['N', 0.8, 29.4, -0.1, 0.95, 1.4, 'bars', IRON]],
  boards: [
    ...low.map((u) => ['N', u - 0.5, u + 0.5, 0.72, 2.8, 0.1, 'pireos-h22 barred']), ...pairs.flatMap((u) => [['G', u - 0.42, u + 0.42, 1.65, 2.55, 0.09, 'pireos-h22 small'], ['G', u - 0.42, u + 0.42, 3, 3.9, 0.09, 'pireos-h22 small']]),
    // pictures and not the game's window layer: that one leaves a broad rim of wall round its glass
    ...arched.map((u) => ['N', u - 0.5, u + 0.5, 5.47, 7.07, 0.05, 'pireos-h22 sash']), ...middle.map((u) => ['N', u - 0.5, u + 0.5, 5.45, 6.97, 0.05, 'pireos-h22 sash']),
    ...garden.map((u) => ['G', u - 0.45, u + 0.45, 5.47, 7.07, 0.05, 'pireos-h22 sash']), ['S', 5.2, 6.2, 5.6, 7, 0.05, 'pireos-h22 sash'],
    ['N', 20.05, 22.15, -0.1, 3.28, 0.05, 'pireos-h22 gate'], ['N', 16.7, 24.05, 7.2, 7.64, 0.05, 'pireos-h22 name'],
    ['N', 0.35, 2.2, 0.4, 2.2, 0.03, 'pireos-h22 patch'], ['N', 10.02, 10.55, 0.6, 2.1, 0.03, 'pireos-h22 tags'], ['N', 11.2, 12.05, 1, 2.5, 0.03, 'pireos-h22 tags'], ['N', 18.98, 19.6, 0.5, 1.9, 0.03, 'pireos-h22 tags'], ['N', 29.12, 30, 0.7, 2, 0.03, 'pireos-h22 tags'],
  ],
  pictures: {
    'pireos-h22 sash': [100, 160, sash],
    'pireos-h22 barred': [120, 250, barred(5, 9)], 'pireos-h22 small': [90, 96, barred(5, 5)], 'pireos-h22 gate': [210, 338, gate], 'pireos-h22 name': [700, 42, name],
    'pireos-h22 patch': [185, 180, scrawl('#d6cdb6', ['#a83a3c', '#3b3733'], 11)], 'pireos-h22 tags': [100, 170, scrawl(PAINT, ['#2f2c2a', '#4f9a86', '#2f2c2a'], 29)],
  },
  street: [
    // in the photos the island in the road bears lamps only
    ...[-3, 0, 3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33].flatMap((u) => [['clear', 'N', u, 7.3, 2.2, 'tree'], ['clear', 'N', u, 7.3, 2.2, 'fence']]),
    ['orange', 'G', 34.2, 2.4], ['orange', 'G', 27, 2.4], ['bench', 'G', 31, 1.6, 0],
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '9_27': { 12338: factory } };
