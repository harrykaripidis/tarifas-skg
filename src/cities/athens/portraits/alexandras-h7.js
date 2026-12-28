// The neoclassical house in its walled garden on Λεωφόρος Αλεξάνδρας. Measured on Mapillary 713839516665721, 651262189436737, 716980482643296, 1587357131621291, 363981005291225, 1266161130577053 (November 2021),
// 138954328691573 (April 2022) and 452511483504448 (August 2022).
// The map has one height for the whole house: the ring is as high as the wings, and the third storey of the middle stands on it as a box.
import { ground } from './draw.js';

const AT = [10, -1723];
const CREAM = 0xdccdb8, QUOIN = 0x8f8c86, STONE = 0xb0b6b4, IRON = 0x26332f, TILE = 0x8a5a45;
const EAVE = 10, TOP = 14, DEEP = 17.9;

/** Louvred shutters, closed. */
function shut(g, w, h) {
  ground(g, w, h, '#23251f');
  for (let k = 0; k < 4; k++) {
    (g.fillStyle = '#4a4b3c'), g.fillRect((w * k) / 4 + 2, 3, w / 4 - 3, h - 6), (g.fillStyle = '#2f3129');
    for (let y = 10; y < h - 8; y += 5) if (Math.abs(y - h * 0.5) > 6) g.fillRect((w * k) / 4 + 6, y, w / 4 - 11, 2.5);
  }
}
/** Dark sashes between shutters folded back into the reveal. */
function open(g, w, h) {
  ground(g, w, h, '#1f2a28'); const f = g.createLinearGradient(0, 0, w * 0.5, h); f.addColorStop(0, '#5d6c7a'), f.addColorStop(1, '#222b34');
  (g.fillStyle = f), g.fillRect(w * 0.17, h * 0.05, w * 0.66, h * 0.92), (g.fillStyle = '#171c20'), g.fillRect(w * 0.17, h * 0.27, w * 0.66, h * 0.035), g.fillRect(w * 0.46, h * 0.29, w * 0.08, h * 0.7);
  (g.fillStyle = '#3c4c47'), g.fillRect(2, 2, w * 0.12, h - 4), g.fillRect(w * 0.87, 2, w * 0.12, h - 4);
}
function door(g, w, h) {
  ground(g, w, h, '#171d27'); (g.fillStyle = '#51616b'), g.fillRect(w * 0.07, h * 0.03, w * 0.38, h * 0.25), g.fillRect(w * 0.55, h * 0.03, w * 0.38, h * 0.25);
  g.strokeStyle = '#323c4b', g.lineWidth = 3; for (const x of [0.07, 0.55]) for (const [y, a] of [[0.36, 0.26], [0.66, 0.12], [0.81, 0.14]]) g.strokeRect(w * x, h * y, w * 0.38, h * a);
  (g.fillStyle = '#0b0e13'), g.fillRect(w * 0.49, h * 0.31, 3, h * 0.69);
}
const dentil = (g, w, h) => { ground(g, w, h, '#77756d'); (g.fillStyle = '#c3c2b8'); for (let x = 0; x < w; x += 10) g.fillRect(x, 0, 6, h * 0.75); };
/** Spray paint that says nothing. */
function scrawl(g, w, h) {
  ground(g, w, h, '#cdbb9d'); (g.strokeStyle = '#3b3a3c'), (g.lineWidth = 3);
  for (let k = 0; k < 19; k++) {
    const x = w * (0.02 + 0.051 * k), y = h * (0.12 + 0.05 * (k % 3)), t = h * 0.6; g.beginPath(), g.moveTo(x, y + t);
    if (k % 4 === 0) g.lineTo(x + 3, y), g.lineTo(x + 19, y + t), g.lineTo(x + 20, y + 4); else if (k % 4 === 1) g.bezierCurveTo(x - 4, y - 8, x + 28, y - 8, x + 18, y + t); else if (k % 4 === 2) g.lineTo(x + 9, y), g.lineTo(x + 20, y + t * 0.8), g.moveTo(x, y + t * 0.5), g.lineTo(x + 22, y + t * 0.4); else g.bezierCurveTo(x + 30, y + t, x - 10, y + t * 0.3, x + 20, y);
    g.stroke();
  }
}

const boxes = [], boards = [];
/** kind: 'hood' on pilasters, 'gable' the same with a pediment, 'plain' only a frame. */
const opening = (f, u, y, tall, name, kind) => {
  boxes.push([f, u - 0.87, u + 0.87, y - (kind === 'plain' ? 0.1 : 0.55), y + tall + 0.35, 0, 0.07, STONE]);
  boards.push([f, u - 0.52, u + 0.52, y, y + tall, 0.09, name]);
  if (kind === 'plain') return;
  boxes.push([f, u - 1, u + 1, y - 0.7, y - 0.55, 0, 0.2, STONE], [f, u - 0.95, u + 0.95, y + tall + 0.35, y + tall + 0.52, 0, 0.16, 0x94958e], [f, u - 1.08, u + 1.08, y + tall + 0.52, y + tall + 0.66, 0, 0.3, STONE]);
  if (kind === 'gable') for (let k = 0; k < 4; k++) boxes.push([f, u - 1.05 + 0.26 * k, u + 1.05 - 0.26 * k, y + tall + 0.66 + 0.11 * k, y + tall + 0.77 + 0.11 * k, 0, 0.27, STONE]);
};
const pair = (f, u, kind = 'hood') => { opening(f, u, 2.1, 2.05, 'shut', 'hood'), opening(f, u, 6.35, 2.25, 'open', kind); };
/** right: the corner is at the right end, at u. */
const quoins = (f, u, right, y0, y1) => { for (let y = y0, k = 0; y < y1 - 0.2; y += 0.45, k++) { const a = k % 2 ? 0.5 : 0.75; boxes.push([f, right ? u - a : u - 0.06, right ? u + 0.06 : u + a, y + 0.02, Math.min(y + 0.43, y1), 0, 0.06, QUOIN]); } };
const cornice = (f, a, z, y, la, lz) => {
  boxes.push([f, a, z, y - 0.62, y - 0.3, 0, 0.1, STONE], [f, a - la * 0.35, z + lz * 0.35, y - 0.3, y - 0.02, 0, 0.35, 0xc9c5b8], [f, a - la * 0.75, z + lz * 0.75, y - 0.02, y + 0.24, 0, 0.75, 0xd2cfc4]);
  const n = Math.max(1, Math.round((z - a) / 5)); for (let k = 0; k < n; k++) boards.push([f, a + ((z - a) * k) / n, a + ((z - a) * (k + 1)) / n, y - 0.58, y - 0.32, 0.12, 'dentil']);
};

for (const u of [2.3, 5.53, 8.77]) opening('C', u, 6.35, 2.25, 'open', u === 5.53 ? 'hood' : 'gable'), opening('C', u, 10.6, 2, 'open', 'plain');
for (const u of [2.3, 8.77]) opening('C', u, 2.1, 2.05, 'shut', 'hood');
pair('R', 2.45), pair('L', 3.5);
for (const f of ['W', 'E']) for (const u of [2.5, 6.05, 9.6, 13.15]) pair(f, u);

quoins('C', 0, false, 1.1, 13.2), quoins('C', 11.07, true, 1.1, 13.2), quoins('R', 5.15, true, 1.1, 9.3), quoins('L', 0, false, 1.1, 9.3), quoins('W', 0, false, 1.1, 9.3), quoins('E', 15.63, true, 1.1, 9.3);
quoins('CE', DEEP, true, 10.3, 13.2), quoins('CW', 0, false, 10.3, 13.2);
cornice('R', 0, 5.15, EAVE, 0, 1), cornice('L', 0, 6.21, EAVE, 1, 0), cornice('W', 0, 15.65, EAVE, 0, 0), cornice('E', 0, 15.63, EAVE, 0, 0);
cornice('C', 0, 11.07, TOP, 1, 1), cornice('CE', 0, DEEP, TOP, 0, 0), cornice('CW', 0, DEEP, TOP, 0, 0);

boxes.push(
  ['C', 0, 11.07, EAVE - 0.1, TOP + 0.1, -DEEP, 0, CREAM], ['C', -0.72, 11.79, TOP + 0.24, TOP + 0.36, -DEEP, 0.72, TILE], ['C', 0.8, 10.2, 10.3, 10.44, 0, 0.1, STONE],
  ...Array.from({ length: 29 }, (_, k) => ['C', -0.68 + 0.435 * k, -0.48 + 0.435 * k, TOP + 0.36, TOP + 0.58, 0.45, 0.72, 0xa07a62]),
  ...['CE', 'CW'].flatMap((f) => Array.from({ length: 24 }, (_, k) => [f, 0.3 + 0.74 * k, 0.55 + 0.74 * k, TOP + 0.36, TOP + 0.56, 0.45, 0.7, 0xa07a62])),
  ...[3.6, 7.2].map((u) => ['C', u, u + 0.6, TOP + 0.3, TOP + 1.7, -4.6, -4, 0xcfc4ae]),
  ...['W', 'E'].flatMap((f) => [1.6, 6.2, 9.4, 14].map((u) => [f, u - 0.3, u + 0.3, EAVE, EAVE + 1.35, -1.5, -0.9, 0xcfc4ae])),
  ...[['C', 11.07], ['R', 5.15], ['L', 6.21], ['W', 15.65], ['E', 15.63]].map(([f, z]) => [f, 0, z, -0.8, 1.1, 0, 0.09, 0x74746f]),
  ['C', 4.35, 6.71, 1.1, 4.95, 0, 0.12, 0xcfcfca], ['C', 4.25, 6.81, 4.95, 5.12, 0, 0.28, 0xcfcfca],
  ...[0, 1, 2, 3].map((k) => ['C', 4.3, 6.76, -0.4, 1.08 - 0.27 * k, 0.09, 0.75 + 0.33 * k, 0xc4c2ba]),
  ...[2.5, 6.05].map((u) => ['W', u - 0.4, u + 0.4, 6.1, 6.72, 0.09, 0.45, 0xd9d9d4]),
);
boards.push(['C', 4.68, 6.38, 1.1, 4.7, 0.14, 'door']);

// The garden: a low kerb with railing towards the avenue, a rendered wall under the railing in both side streets.
boxes.push(
  ['C', -8.5, 4.2, -0.5, 0.3, 2.15, 2.45, 0x857469], ['C', 6.86, 18.5, -0.5, 0.3, 2.15, 2.45, 0x857469],
  ...[4.2, 6.76].map((u) => ['C', u, u + 0.1, -0.4, 2.35, 2.25, 2.35, IRON]),
  ['W', -3.4, 0.6, -0.5, 0.3, 2.05, 2.3, 0x857469], ['W', 0.6, 15.65, -0.6, 1.3, 2, 2.3, 0xcdbb9d], ['W', 0.55, 15.65, 1.3, 1.4, 1.95, 2.36, 0xbfae92],
  ['E', 12, 19, -0.5, 0.3, 2.05, 2.3, 0x857469], ['E', 0, 12, -0.6, 1.5, 2, 2.3, 0xc9ae84], ['E', 0, 12.05, 1.5, 1.6, 1.95, 2.36, 0xb99f79],
);
boards.push(['W', 2, 8, 0.1, 1.2, 2.32, 'scrawl']);

const blind = (z) => [[z, 'blind']];
const house = {
  name: 'alexandras-h7 garden house', at: AT, seed: 7216, levels: 2, gf: 5.1, fh: 4.9, back: 0, first: 9, paint: CREAM, slab: [0.05, CREAM],
  ring: [[-8.8, 15.1, 1], [-13.9, 14.2, 1], [-11, -1.2, 1], [-5.9, -0.3, 2], [-5.7, -1.3, 1], [5.2, 0.7, 2], [5, 1.8, 1], [11.1, 2.9, 1], [8.2, 18.3, 2], [2.1, 17.1, 2], [1.8, 18.3, 2], [-9, 16.3, 2]],
  frames: { W: { wall: 1 }, R: { wall: 2 }, RC: { wall: 3 }, C: { wall: 4 }, LC: { wall: 5 }, L: { wall: 6 }, E: { wall: 7 }, B0: { wall: 0 }, CE: { wall: 4, from: [0, -DEEP], to: [0, 0] }, CW: { wall: 4, from: [11.07, 0], to: [11.07, -DEEP] } },
  storeys: { 0: blind(5.15), 1: blind(15.65), 2: blind(5.15), 3: blind(1.1), 4: blind(11.07), 5: blind(1.08), 6: blind(6.21), 7: blind(15.63), 8: blind(6.2), 9: blind(1.2), 10: blind(11.07), 11: blind(1.2) },
  plain: ['W', 'R', 'RC', 'C', 'LC', 'L', 'E', 'B0'].map((f) => [f, 0, null, -0.8, 5.1, 0, CREAM]),
  worn: 0.2,
  boxes, boards,
  rails: [
    ['C', -8.5, 4.2, 0.3, 1.6, 2.3, 'bars', IRON], ['C', 4.3, 6.76, 0.05, 1.95, 2.3, 'bars', IRON], ['C', 6.86, 18.5, 0.3, 1.6, 2.3, 'bars', IRON],
    ['W', -3.4, 0.6, 0.3, 1.8, 2.18, 'bars', IRON], ['W', 0.6, 15.65, 1.4, 0.95, 2.15, 'bars', IRON], ['E', 12, 19, 0.3, 1.8, 2.18, 'bars', IRON], ['E', 0, 12, 1.6, 0.95, 2.15, 'bars', IRON],
    ['C', -7, 4, -0.1, 0.85, 5.35, 'bars', 0x2b2a28], ['C', 7, 16, -0.1, 0.85, 5.35, 'bars', 0x2b2a28],
  ],
  hedges: [['C', -8, 3.9, 1.6, 1.5], ['C', 7.2, 18, 1.6, 1.5], ['W', 1.6, 3.4, 1.1, 2.2], ['W', 5.1, 6.9, 1.1, 2.3]],
  // Trees of the west garden (a pine at the corner, two orange trees) would stand on piece 17_20, which the house is not listed in: planted here they never show.
  street: [
    ['clear', 'R', -2.1, 6, 1.5, 'tree'], ['clear', 'C', 9, 5, 1.5, 'tree'],
    ['mulberry', 'C', 0.5, 4.8, 0.9], ['mulberry', 'C', 12.6, 4.8, 0.85],
    ['orange', 'C', 9.6, 1.3, 1.6], ['orange', 'C', -6.6, 1.2, 1.6], ['orange', 'E', 17.2, 1.1, 1.7],
  ],
  pictures: { shut: [110, 210, shut], open: [110, 230, open], door: [170, 350, door], dentil: [400, 24, dentil], scrawl: [540, 100, scrawl] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_20': { 7216: house } };
