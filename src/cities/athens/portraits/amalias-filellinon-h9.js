// Βασιλίσσης Αμαλίας 36, the stone mansion beside ΑΙΩΝ. Mapillary 1384485312065862, 398477158958400 and 960741687923971 (April 2022), and 436368144941755, 2776833149277726 and 257526383220988 (November 2021, dusk) for the upper storeys.
// The poses of the dusk photographs lie about 4 m off along the avenue: the front is measured from its own corners, which fit the map's wall, and both gates stand outside of it.
// The map gives 16.5 m; beside the neighbour, whose height is known, the cornice comes to a little over 20.
import { ground, says } from './draw.js';

const AT = [-135, 434];
const STONE = 0xd8ccb0, PIER = 0xdfd4ba, MARBLE = 0xe6e2d8, TRIM = 0xcfc4a9, IRON = 0x1f2022;
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

function win(g, w, h) {
  ground(g, w, h, '#33211a'); const col = w / 3;
  for (let k = 0; k < 3; k++) for (const [y, t] of [[0.04, 0.3], [0.39, 0.57]]) {
    const f = g.createLinearGradient(0, h * y, w * 0.4, h * (y + t)); f.addColorStop(0, '#8496a0'), f.addColorStop(1, '#2a3238');
    (g.fillStyle = f), g.fillRect(k * col + 6, h * y, col - 12, h * t);
  }
}
/** The pierced parapets: rings with a cross in them, dark where one sees through. */
function lace(g, w, h) {
  ground(g, w, h, '#ddd2b8'); const n = 5, b = (w - 16) / n, r = Math.min(b, h * 0.7) / 2 - 3;
  for (let k = 0; k < n; k++) {
    const x = 8 + b * (k + 0.5), y = h * 0.52;
    (g.fillStyle = '#6b604f'), g.fillRect(x - b / 2 + 3, y - r, b - 6, r * 2);
    (g.strokeStyle = '#ddd2b8'), (g.lineWidth = 6), g.beginPath(), g.arc(x, y, r - 2, 0, 7), g.moveTo(x - r, y - r), g.lineTo(x + r, y + r), g.moveTo(x + r, y - r), g.lineTo(x - r, y + r), g.stroke();
    (g.fillStyle = '#ddd2b8'), g.beginPath(), g.arc(x, y, r * 0.3, 0, 7), g.fill();
  }
}
function slots(g, w, h) { ground(g, w, h, '#cfc4a9'); for (let k = 0; k < 6; k++) (g.fillStyle = '#4a4238'), g.fillRect(w * (0.03 + k * 0.162), h * 0.18, w * 0.125, h * 0.64); }
function gate(g, w, h) {
  ground(g, w, h, '#15171a'); g.lineWidth = 2;
  for (const x0 of [0.05, 0.52]) {
    const x = w * x0, b = w * 0.43; g.save(), g.beginPath(), g.rect(x, h * 0.03, b, h * 0.94), g.clip();
    (g.fillStyle = '#2b3033'), g.fillRect(x, 0, b, h), (g.strokeStyle = '#6d7172'), g.beginPath();
    for (let d = -h; d < h + b; d += 17) g.moveTo(x, d), g.lineTo(x + b, d + b), g.moveTo(x, d), g.lineTo(x + b, d - b);
    g.stroke(), g.restore(), (g.strokeStyle = '#0c0d0f'), (g.lineWidth = 6), g.strokeRect(x, h * 0.03, b, h * 0.94), g.strokeRect(x, h * 0.72, b, 1), (g.lineWidth = 2);
  }
}
function rustic(g, w, h) {
  ground(g, w, h, '#e3dfd4'); const r = dice(9), row = h / 5;
  for (let k = 0; k < 5; k++) for (let x = k % 2 ? -w * 0.25 : 0, i = 0; x < w; x += w * 0.5, i++) {
    const v = 214 + Math.floor(12 * r()); (g.fillStyle = `rgb(${v},${v - 5},${v - 17})`), g.fillRect(x + 3, k * row + 3, w * 0.5 - 6, row - 6);
    (g.strokeStyle = '#a49c8b'), (g.lineWidth = 3), g.strokeRect(x + 3, k * row + 3, w * 0.5 - 6, row - 6);
  }
}
function grille(g, w, h) { ground(g, w, h, '#1b1e20'); (g.fillStyle = '#4c5052'); for (let k = 1; k < 9; k++) g.fillRect((w * k) / 9 - 1.5, 0, 3, h); for (const y of [0.2, 0.5, 0.8]) g.fillRect(0, h * y, w, 4); }
function gem(g, w, h) {
  ground(g, w, h, '#dfd4ba');
  for (const [s, c] of [[0.48, '#8f836c'], [0.4, '#d3c7ab'], [0.24, '#978b74'], [0.15, '#dcd1b6']]) (g.fillStyle = c), g.beginPath(), g.moveTo(w / 2, h * (0.5 - s)), g.lineTo(w * (0.5 + s), h / 2), g.lineTo(w / 2, h * (0.5 + s)), g.lineTo(w * (0.5 - s), h / 2), g.fill();
}
function sun(g, w, h) {
  ground(g, w, h, '#e6e4de'); const x = w / 2, y = h * 0.4, r = h * 0.17; g.fillStyle = '#b8923c';
  for (let k = 0; k < 16; k++) g.beginPath(), g.arc(x + r * 1.15 * Math.cos((k * Math.PI) / 8), y + r * 1.15 * Math.sin((k * Math.PI) / 8), r * 0.23, 0, 7), g.fill();
  g.beginPath(), g.arc(x, y, r * 1.05, 0, 7), g.fill(), says(g, 'αμαλίας 36', x, h * 0.8, w * 0.6, 'plain', h * 0.12, '#8d8a84', 400);
}
/** The show it announces is over long ago, so its words stay strokes. */
function sheet(g, w, h) {
  ground(g, w, h, '#efeeea'); const r = dice(5);
  (g.fillStyle = '#e8b431'), g.fillRect(w * 0.2, h * 0.1, w * 0.5, h * 0.09); for (const y of [0.55, 0.88]) g.beginPath(), g.arc(w * 0.42, h * y, w * 0.08, 0, 7), g.fill();
  (g.fillStyle = '#4a4a4c'), g.fillRect(w * 0.12, h * 0.38, w * 0.7, h * 0.025); for (let k = 0; k < 7; k++) g.fillRect(w * 0.15, h * (0.63 + k * 0.03), w * (0.3 + 0.35 * r()), 3);
}
function tags(g, w, h) {
  ground(g, w, h, '#b9b09c'); const r = dice(23); g.lineCap = 'round';
  (g.strokeStyle = '#8f8674'), (g.lineWidth = 2), g.beginPath(); for (let k = 1; k < 3; k++) g.moveTo(0, (h * k) / 3), g.lineTo(w, (h * k) / 3); g.stroke();
  for (let k = 0; k < 15; k++) {
    let x = w * r() * 0.92, y = h * (0.3 + 0.5 * r()); (g.strokeStyle = ['#2b3a4c', '#3d6f7d', '#29292b', '#5a4a78'][k % 4]), (g.lineWidth = 3 + 5 * r()), g.beginPath(), g.moveTo(x, y);
    for (let j = 0; j < 5; j++) g.quadraticCurveTo(x + 14 * r(), y - h * 0.4 * r(), (x += 11), y + h * 0.25 * (r() - 0.5)); g.stroke();
  }
}
function flag(g, w, h) { ground(g, w, h, '#2f5fa8'); g.fillStyle = '#e9ecef'; for (let k = 1; k < 9; k += 2) g.fillRect(0, (h * k) / 9, w, h / 9); (g.fillStyle = '#2f5fa8'), g.fillRect(0, 0, w * 0.37, (h * 5) / 9), (g.fillStyle = '#e9ecef'), g.fillRect(w * 0.148, 0, w * 0.074, (h * 5) / 9), g.fillRect(0, (h * 2) / 9, w * 0.37, h / 9); }

/** A balcony with a pierced parapet: slab, three sides, and the pattern on the front. */
const balcony = (f, a, z, y, o) => [[f, a, z, y - 0.28, y, 0, o, TRIM], [f, a, z, y, y + 0.85, o - 0.14, o, PIER], [f, a, a + 0.14, y, y + 0.85, 0, o - 0.14, PIER], [f, z - 0.14, z, y, y + 0.85, 0, o - 0.14, PIER]];
const pierced = (f, a, z, y, o) => [f, a + 0.05, z - 0.05, y + 0.04, y + 0.8, o + 0.03, 'lace'];
const SIDES = [2.3, 14.9], LEVELS = [4.8, 8.1, 12, 16.8];

const mansion = {
  name: 'amalias-filellinon-h9 mansion', at: AT, seed: 29154, levels: 5, gf: 4.3, fh: 3.8, back: 0, first: 9, sun: false, paint: STONE, slab: [0.2, TRIM], worn: 0.4,
  ring: [[-16, -23.5, 0], [-14.6, -18.4, 2], [-6.9, -12.5, 2], [-8.3, -10.8, 2], [2.2, -3.5, 1], [-8.4, 12.9, 1], [-28, -0.3, 2], [-24.7, -5.2, 2], [-22.9, -4.1, 2], [-20.1, -8.2, 2], [-21.7, -9, 2], [-21.7, -11.8, 2], [-19.2, -12.6, 2], [-19.7, -16.7, 2], [-21.3, -16.7, 0], [-22.7, -22, 0]],
  frames: { R: { wall: 3 }, N: { wall: 4 }, S: { wall: 5 } },
  storeys: { 3: [[12.79, 'blind']], 4: [[19.53, 'blind']], 5: [[23.63, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.3, 0, MARBLE, 0.15], ['S', 0, null, -0.8, 4.3, 0, STONE, 0.5], ['R', 0, null, -0.8, 4.3, 0, STONE, 0.4]],
  boxes: [
    ...[[0, 2], [4.9, 8.1], [11.5, 14.6], [17.6, 19.5]].flatMap(([a, z]) => [['N', a, z, 4.3, 16, 0, 0.35, PIER], ['N', a, z, -0.8, 4.3, 0, 0.37, MARBLE]]),
    ...SIDES.flatMap((u) => [['N', u - 0.3, u + 2.7, -0.8, 1.3, 0, 0.36, MARBLE], ['N', u - 0.3, u + 2.7, 3.3, 4, 0, 0.36, MARBLE], ...balcony('N', u - 0.4, u + 2.8, 4.02, 0.75), ...balcony('N', u - 0.29, u + 2.69, 11.9, 0.55), ['N', u - 0.29, u + 2.69, 15.3, 16, 0, 0.3, TRIM], ['N', u - 0.29, u + 2.69, 7.7, 8.02, 0, 0.25, TRIM]]),
    ['N', 8.12, 8.65, -0.8, 6.5, 0, 0.42, MARBLE], ['N', 10.95, 11.48, -0.8, 6.5, 0, 0.42, MARBLE], ['N', 8.65, 10.95, 6.1, 6.5, 0, 0.42, MARBLE], ['N', 8.65, 10.95, 4.1, 4.8, 0, 0.3, MARBLE],
    ['N', 6.3, 13.3, -0.8, 0.22, 0.37, 1.5, MARBLE], ['N', 7, 12.6, 0.22, 0.44, 0.37, 1.1, MARBLE], ['N', 7.6, 12, 0.44, 0.66, 0.42, 0.8, MARBLE], ['N', 8.65, 10.95, -0.8, 0.66, 0, 0.42, MARBLE],
    ...balcony('N', 7.5, 12.1, 8, 1.15), ['N', 7.9, 8.2, 7.2, 7.72, 0.35, 1, TRIM], ['N', 11.4, 11.7, 7.2, 7.72, 0.35, 1, TRIM],
    ['N', -0.1, 19.63, 16, 16.12, 0, 0.42, TRIM], ['N', -0.6, 20.1, 19.5, 19.8, 0, 0.75, 0x8d826e], ['N', -0.8, 20.3, 19.8, 20.25, 0, 0.95, TRIM], ['S', 0, 23.6, 19.51, 19.81, 0, 0.6, 0x8d826e], ['S', 0, 23.6, 19.81, 20.24, 0, 0.8, TRIM], ['R', 0, 12.7, 19.51, 19.81, 0, 0.6, 0x8d826e], ['R', 0, 12.7, 19.81, 20.24, 0, 0.8, TRIM],
    ['N', 9.76, 9.82, 16.2, 19.2, 0.9, 0.96, 0xb9b6ae],
    // the two gates beside the house
    ['N', -2.6, -1.95, -1.8, 4.9, -0.65, 0, MARBLE], ['N', -0.3, -0.02, -0.8, 3.4, -0.65, 0, MARBLE], ['N', -1.95, -0.02, 3.4, 4.7, -0.5, -0.02, MARBLE], ['N', -1.95, -0.3, -1.8, 0.18, -0.6, 0.35, MARBLE], ['N', -1.95, -0.3, 0.18, 3.4, -0.4, -0.25, IRON],
    ['N', 19.55, 19.85, -0.8, 3.3, -0.65, 0, MARBLE], ['N', 21.55, 22.1, -0.8, 4.7, -0.65, 0, MARBLE], ['N', 19.55, 21.55, 3.3, 4.5, -0.5, -0.02, MARBLE], ['N', 19.85, 21.55, -0.8, 0.35, -0.6, 0.5, MARBLE], ['N', 19.85, 21.55, 0.35, 3.3, -0.4, -0.25, IRON],
    // side of the garden, seen by whoever comes from the south
    ...[[21.9, 23.6], [18, 18.9], [15.6, 16.4], [8.6, 9.5], [4.6, 5.5], [0, 0.9]].map(([a, z]) => ['S', a, z, -0.8, 16, 0, 0.35, PIER]), ['S', 0, 23.6, 16.01, 16.13, 0, 0.42, TRIM],
    ...[4.3, 8.1, 11.9].flatMap((y) => balcony('S', 9.5, 15.6, y, 1.3)), ...[4.3, 11.9].flatMap((y) => balcony('S', 18.9, 21.9, y, 0.5)),
    ['S', 1, 23, -1.8, 1.3, 2.25, 2.6, 0xb9b09c],
  ],
  rounds: [...SIDES.flatMap((u) => [u + 0.02, u + 2.38].map((x) => ['N', x, 0.2, 0.12, 12.7, 15.3, PIER])), ['N', -2.28, -0.32, 0.2, 4.9, 5.15, MARBLE], ['N', -2.28, -0.32, 0.27, 5.15, 5.6, MARBLE], ['N', -2.28, -0.32, 0.12, 5.6, 5.85, MARBLE], ['N', 21.82, -0.32, 0.25, 4.7, 5.3, MARBLE]],
  rails: [['S', 1, 23, 1.3, 1.6, 2.42, 'bars', IRON], ['N', 0.3, 21.5, -0.1, 1, 6.6, 'bars', 0x3d3a36]],
  boards: [
    ...SIDES.flatMap((u) => [['N', u, u + 2.4, 4.9, 7.2, 0.05, 'win'], ['N', u, u + 2.4, 8.1, 10.8, 0.05, 'win'], ['N', u + 0.2, u + 2.2, 12, 15.2, 0.05, 'win'], ['N', u + 0.1, u + 2.3, 16.85, 18.6, 0.05, 'win'], ['N', u, u + 2.4, 1.32, 3.28, 0.05, 'grille'], ['N', u - 0.2, u + 2.6, 16.14, 16.75, 0.06, 'slots'], pierced('N', u - 0.4, u + 2.8, 4.02, 0.75), pierced('N', u - 0.29, u + 2.69, 11.9, 0.55)]),
    ...[[0.05, 1.95], [4.95, 6.2], [13.4, 14.55], [17.65, 19.45]].map(([a, z]) => ['N', a, z, 1.35, 3.95, 0.39, 'rustic']),
    ['N', 8.67, 10.93, 0.68, 4.08, 0.06, 'gate'], ['N', 8.67, 10.93, 4.82, 6.08, 0.06, 'win'], ['N', 8.6, 11, 8.2, 10.8, 0.05, 'win'], ['N', 8.6, 11, 16.85, 18.6, 0.05, 'win'], ['N', 8.4, 11.2, 16.14, 16.75, 0.06, 'slots'], pierced('N', 7.5, 12.1, 8, 1.15),
    ['N', 7.75, 11.85, 11.95, 15.1, 0.42, 'sun'], ['N', 6.3, 7.6, 1.5, 4.2, 0.42, 'sheet'], ...[6.4, 12.05].flatMap((u) => [['N', u, u + 1.15, 15.0 - 0.15, 15.95, 0.38, 'gem'], ['N', u, u + 1.15, 4.4, 5.5, 0.38, 'gem']]),
    ['N', 9.84, 11.1, 17.5, 18.4, 0.93, 'flag'],
    ['N', -1.93, -0.32, 0.2, 3.38, -0.22, 'gate'], ['N', 19.87, 21.53, 0.37, 3.28, -0.22, 'gate'], ['N', -1.9, -0.1, 3.8, 4.55, 0.01, 'lace'], ['N', 19.65, 21.5, 3.7, 4.4, 0.01, 'lace'],
    ...LEVELS.flatMap((y, k) => [...(k ? [] : [['S', 19.2, 21.6, 1.4, 3.6, 0.05, 'grille'], ['S', 16.6, 17.8, 1.4, 3.6, 0.05, 'grille']]), ['S', 19.2, 21.6, y + 0.1, y + (k === 3 ? 1.8 : 2.5), 0.05, 'win'], ['S', 16.7, 17.7, y + 0.1, y + (k === 3 ? 1.8 : 2.5), 0.05, 'win'], ...[10, 11.9, 13.8].map((u) => ['S', u, u + 1.2, y + 0.1, y + (k === 3 ? 1.8 : 2.4), 0.05, 'win']), ...[1.4, 6].map((u) => ['S', u, u + 2.2, y + 0.1, y + (k === 3 ? 1.8 : 2.4), 0.05, 'win']), ...[1.6, 6, 9.6].map((u) => ['R', u, u + 1.8, y + 0.1, y + (k === 3 ? 1.8 : 2.4), 0.05, 'win'])]),
    ...[4.3, 8.1, 11.9].map((y) => pierced('S', 9.5, 15.6, y, 1.3)), ...[4.3, 11.9].map((y) => pierced('S', 18.9, 21.9, y, 0.5)),
    ['S', 12, 22.95, 0, 1.28, 2.62, 'tags'], ['S', 1.05, 12, 0, 1.28, 2.62, 'tags'],
  ],
  pictures: { win: [220, 240, win], lace: [320, 80, lace], slots: [280, 60, slots], gate: [230, 340, gate], rustic: [190, 260, rustic], grille: [200, 170, grille], gem: [100, 100, gem], sun: [360, 280, sun], sheet: [150, 310, sheet], tags: [680, 80, tags], flag: [120, 80, flag] },
  glows: [['N', 6.95, 0.9, 1.8, 1.6, 5.6, 1], ['N', 12.6, 0.9, 1.8, 1.6, 5.6, 1]],
  // The game's pavement is wider than the one in the photographs: railing and trees keep to its kerb. The bins are those of the restaurant that the game had here.
  street: [...[3, 8, 13, 18].flatMap((u) => [['clear', 'N', u, 2.5, 3.2, 'stuff'], ['clear', 'N', u, 7.4, 3.2, 'stuff']]), ['mulberry', 'N', 4.1, 5.9, 0.95], ['mulberry', 'N', 10.2, 5.9, 0.95], ['mulberry', 'N', 16.8, 5.9, 1]],
};

export const PORTRAITS = { '17_28': { 29154: mansion } };
