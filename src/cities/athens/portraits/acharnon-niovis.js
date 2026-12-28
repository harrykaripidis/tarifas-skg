// Αχαρνών with Νιόβης. Measured on Mapillary 126927739943704, 538935161183135, 1001332730774948, 146322924575297, 401830888616184, 1341327456369127, 330910212468118, 993824244588443 and 988296728487753 (April 2022).
// The map has two storeys for the pharmacy and three for the greengrocer; the photographs show seven for both.
// Beside the clothes shop, the pharmacy and the pink house the map's outline takes in a strip of the next house: such strips have a colour of their own.
import { BIG, CAFE, CLOTHES, DOOR, PHARMACY, SHOP, SMALL, WINDOW, film, ground, says } from './draw.js';

const AT = [-561, -3141];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const box = (g, x, y, w, h, col) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); for (let y = 3; y < h; y += 7) box(g, 0, y, w, 2.5, dark); };
/** Letters that no photograph lets one read. */
const strokes = (g, x, y, w, h, col, seed) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = h * 0.2); for (let a = x; a < x + w; a += h * 0.8) g.beginPath(), g.moveTo(a, y + h * r()), g.lineTo(a + h * 0.25, y + h * r()), g.lineTo(a + h * 0.5, y + h * r()), g.stroke(); };
const storeys = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();

const NAVY = '#20222d';
const flag = (g, x, y, a) => { box(g, x, y, a, a * 0.86, '#d9d9dc'), box(g, x + a * 0.07, y + a * 0.22, a * 0.43, a * 0.42, '#f4f4f4'), box(g, x + a * 0.5, y + a * 0.22, a * 0.43, a * 0.42, '#b3202c'), box(g, x + a * 0.07, y + a * 0.07, a * 0.86, a * 0.13, '#1d2340'), box(g, x + a * 0.07, y + a * 0.66, a * 0.86, a * 0.13, '#1d2340'); };
const clothes = (words) => (g, w, h) => { ground(g, w, h, NAVY); const n = words.length, b = w / n; words.forEach((t, k) => { flag(g, b * k + h * 0.15, h * 0.12, h * 0.85), says(g, t, b * k + (b + h) / 2, h * 0.54, b - h * 1.4, 'plain', h * 0.52, '#e8e8ea'); }); };
function prices(g, w, h) { ground(g, w, h, '#17181c'); says(g, 'Outlet', w / 2, h * 0.05, w * 0.85, 'plain', w * 0.26, '#e4e4e4'); ['3,99', '4,99', '4,99', '6,99', '5,99', '6,99'].forEach((t, k) => says(g, t + '€', w / 2, h * (0.2 + 0.14 * k), w * 0.86, 'plain', w * 0.32, '#e6e6e6')); }
function dress(g, w, h) { // dark glass with clothes on rails behind it, posters along its upper edge
  ground(g, w, h, '#b9bab8'); const n = 3, b = w / n, r = dice(9);
  for (let k = 0; k < n; k++) {
    const x = b * k + 4, a = b - 8, f = g.createLinearGradient(x, 0, x + a, h); f.addColorStop(0, '#30363c'), f.addColorStop(1, '#15181b'), (g.fillStyle = f), g.fillRect(x, 5, a, h - 14);
    for (let j = 0; j < 3; j++) { const u = x + a * (0.04 + 0.32 * j); box(g, u, 9, a * 0.28, h * 0.19, '#85898b'), box(g, u + a * 0.1, h * 0.06, a * 0.08, h * 0.08, ['#2b3140', '#1d1d22', '#4b3a38'][j]), box(g, u + a * 0.08, h * 0.13, a * 0.12, h * 0.07, '#33353b'); }
    for (let j = 0; j < 15; j++) (g.fillStyle = ['#343a45', '#4d525a', '#472f35', '#27303f', '#5b5a56'][Math.floor(r() * 5)]), g.beginPath(), g.moveTo(x + a * (0.05 + 0.06 * j), h * 0.55), g.lineTo(x + a * (0.09 + 0.06 * j), h * 0.55), g.lineTo(x + a * (0.105 + 0.06 * j), h * (0.74 + 0.08 * r())), g.lineTo(x + a * (0.04 + 0.06 * j), h * 0.78), g.fill();
    if (k !== 1) (g.fillStyle = '#c9cac8'), g.beginPath(), g.moveTo(x + a * 0.36, h * 0.6), g.lineTo(x + a * 0.64, h * 0.6), g.lineTo(x + a * 0.59, h * 0.67), g.lineTo(x + a * 0.59, h * 0.86), g.lineTo(x + a * 0.41, h * 0.86), g.lineTo(x + a * 0.41, h * 0.67), g.fill();
    (g.fillStyle = 'rgba(210,222,228,.07)'), g.beginPath(), g.moveTo(x + a * 0.1, h - 9), g.lineTo(x + a * 0.4, 5), g.lineTo(x + a * 0.62, 5), g.lineTo(x + a * 0.32, h - 9), g.fill();
  }
  for (const k of [0, 2]) says(g, 'ΕΠΩΝΥΜΑ ΡΟΥΧΑ', b * (k + 0.5), h * 0.31, b * 0.8, 'plain', h * 0.05, '#e4e4e4'), says(g, 'ΑΝΔΡΙΚΑ - ΓΥΝΑΙΚΕΙΑ', b * (k + 0.5), h * 0.37, b * 0.8, 'plain', h * 0.042, '#e4e4e4'), says(g, '2,99€', b * (k + 0.5), h * 0.46, b * 0.5, 'plain', h * 0.09, '#e4e4e4');
}
function paints(g, w, h) { // yellow bars behind orange posts
  ground(g, w, h, '#2a1f18'); for (let x = w * 0.05; x < w; x += w * 0.028) box(g, x, h * 0.1, 3, h * 0.84, '#b98a2c'); for (const y of [0.1, 0.38, 0.66, 0.93]) box(g, 0, h * y, w, 5, '#cf9a2e');
  for (const x of [0, 0.31, 0.63, 0.95]) box(g, w * x, 0, w * 0.05, h, '#c2491f'); box(g, 0, h * 0.95, w, h * 0.05, '#a93e1c');
}
const tiles = (g, w, h) => { ground(g, w, h, '#4c453f'); [...'ΧΡΩΜΑΤΑ'].forEach((t, k) => { const x = (w / 7) * k; box(g, x + 7, 3, h * 0.92, h - 6, '#d5c6cd'), says(g, t, x + 7 + h * 0.46, h * 0.54, h * 0.7, 'plain', h * 0.66, '#a2577c'); }); };
const yellow = (g, w, h) => { ground(g, w, h, '#c9ab2b'); strokes(g, w * 0.04, h * 0.25, w * 0.9, h * 0.5, '#2c2a22', 5); };
const hall = (g, w, h) => { ground(g, w, h, '#24211f'); box(g, w * 0.5, h * 0.03, w * 0.34, h * 0.97, '#8a552b'); for (const x of [0.03, 0.24, 0.47, 0.86]) box(g, w * x, 0, 5, h, '#6e675e'); box(g, 0, h * 0.2, w, 4, '#6e675e'); };

const SAND = 0xb5a99c, PALE = 0xe6e4de, CREAM = 0xcbc2b0, SMOKE = 0x3f4048;
const up = (base, fh) => (k) => base + fh * k;
const y8 = up(4.3, 3.05);
const outlet = {
  name: 'acharnon-niovis outlet', at: AT, seed: 8720, levels: 7, gf: 4.3, fh: 3.05, back: 0, first: 1, sun: true, paint: SAND, slab: [0.28, 0xd8d3ca], flats: { rail: 'wall', iron: SMOKE, cloth: 0x2a7a60, stripes: false }, worn: 0.25,
  ring: [[-35, -26.5, 2], [-34.3, -26.3, 2], [-34, -27.6, 2], [-22.8, -25, 2], [-23.2, -23.5, 2], [-19.6, -22.6, 2], [-17, -33.5, 2], [-15.9, -33.2, 2], [-15.7, -34.2, 0], [-3.1, -31.3, 1], [-9.9, -5.1, 1], [-38.5, -12, 0]],
  frames: { E: { wall: 9 }, S: { wall: 10 } },
  storeys: { 9: [[2.4, 'blind'], [9.4, 'flats'], [16.4, 'flats'], [17, 'blind', { tint: CREAM }], [27.02, 'flats', { tint: CREAM, rail: 'bars', iron: 0x6a6a66 }]], 10: [[0.4, 'blind'], [9, 'flats'], [17.8, 'flats'], [26.4, 'flats'], [29.42, 'blind']] },
  plain: [['E', 0, 16.6, -0.8, 4.3, 0, 0x8d857b], ['E', 16.6, null, -0.8, 4.3, 0, CREAM], ['S', 0, 11.2, -0.8, 4.3, 0, 0xb9b2a6], ['S', 11.2, null, -0.8, 4.3, 0, 0xcfccc5]],
  panes: [
    ['E', 0.8, 6, 3.5, 4.2, 0.04, SHOP, CLOTHES, 3], ['S', 11.5, 29, 3.5, 4.2, 0.04, SHOP, CLOTHES, 8],
    ['S', 11.6, 14, 0.9, 2.85, 0.04, SHOP, CLOTHES], ['S', 14.6, 18.2, 0.9, 2.85, 0.04, SHOP, CLOTHES, 2], ['S', 18.9, 22.4, 0.9, 2.85, 0.04, SHOP, CLOTHES, 2],
    ['E', 11.9, 16.2, 0.1, 2.7, 0.04, BIG, SMALL, 2], ['E', 17.2, 20.6, 0.1, 2.7, 0.04, BIG, CAFE, 2], ['E', 21, 26.4, 0.1, 2.7, 0.04, BIG, CAFE, 3],
  ],
  boxes: [
    ['E', -0.02, 6.2, 2.82, 3.4, 0, 0.9, 0xd2cfc8], ['S', 11.2, 30.3, 2.81, 3.41, 0, 0.88, 0xd2cfc8], ['E', 6.2, 12.4, 2.85, 3.4, 0, 0.5, 0x6d6257], ['E', 12.4, 16.6, 2.95, 3.35, 0, 0.5, 0xcac6bc],
    ['S', 26.4, 30.5, 4.3, 4.6, 0, 1.1, 0xd8d3ca], ['E', 0, 2.4, 4.31, 4.59, 0, 1.1, 0xd8d3ca], ['E', 0.95, 1.2, 4.6, 22.3, 0, 0.03, 0x34343a], ...storeys(6, (k) => [['E', 0, 2.4, y8(k) - 0.05, y8(k) + 0.28, 0, 0.12, 0xd8d3ca], ['S', 26.4, 29.42, y8(k) - 0.04, y8(k) + 0.27, 0, 0.12, 0xd8d3ca]]),
    ['S', 6.3, 7.1, -0.8, 4.2, 0, 0.35, 0xc9c4b9], ['S', 9.9, 11.2, -0.8, 4.2, 0, 0.35, 0xc9c4b9], ['S', 11.4, 24, -0.8, 0.85, 0, 0.08, 0xc6c6c4],
    ['E', 0, 27.02, 22.6, 22.85, 0, 1, 0xd8d3ca], ['S', 0, 29.42, 22.61, 22.84, 0, 1, 0xd8d3ca],
  ],
  cloths: [['E', 2.7, 9.2, 7.1, 1.7, 1.2, 0x1c8062], ['E', 2.7, 9.2, 10.2, 1.3, 0.4, 0x3d7564], ['E', 9.6, 16.2, 10.2, 1.3, 0.4, 0x37705e], ['E', 2.7, 8.6, 13.2, 1.4, 0.7, 0xb9a596], ['S', 9.4, 17.6, 7.1, 1.4, 0.8, 0x2f7d5d], ['S', 21, 26.2, 7.1, 1.4, 0.8, 0x2f7d5d], ['E', 12.2, 19.8, 3.2, 2.6, 0.7, 0xb5b3ac], ['E', 20.3, 26.2, 3, 2.2, 0.6, 0x2f4d80], ['S', 0, 2.2, 3.3, 0.9, 1, 0xb9b3a5]],
  boards: [
    ['E', 0, 6.2, 2.84, 3.38, 0.93, 'clothes', 0.25], ['S', 11.6, 20.8, 2.84, 3.38, 0.91, 'clothes', 0.25], ['S', 20.8, 30, 2.84, 3.38, 0.91, 'clothes', 0.25],
    ['E', 0.5, 6, 0.05, 2.8, 0.06, 'dress', 0.22], ['S', 23, 29, 0.05, 2.8, 0.06, 'dress', 0.22], ['E', 0.02, 0.48, 0.2, 2.75, 0.1, 'prices', 0.08], ...[14.05, 18.3, 22.5].map((u) => ['S', u, u + 0.46, 0.2, 2.75, 0.12, 'prices', 0.08]),
    ['E', 6.3, 11.6, 0, 2.8, 0.06, 'paints', 0.06], ['E', 6.4, 12.3, 2.87, 3.38, 0.53, 'yellow', 0.15], ['E', 6.5, 12.2, 3.5, 4.1, 0.06, 'tiles', 0.1],
    ['S', 2.3, 4.6, 0, 2.9, 0.06, 'roller'], ['S', 4.8, 6.1, 0, 2.9, 0.06, 'roller'], ['S', 0.2, 2.1, 0, 2.7, 0.06, 'roller'], ['S', 7.15, 9.85, 0, 3.2, 0.06, 'hall', 0.05], ['E', 17.6, 19.3, 3.3, 3.75, 0.08, 'neon', 0.7],
  ],
  pictures: {
    clothes: [690, 60, clothes(['ΕΠΩΝΥΜΑ ΡΟΥΧΑ', 'ΑΝΔΡΙΚΑ ΓΥΝΑΙΚΕΙΑ'])], dress: [600, 300, dress], prices: [54, 290, prices], paints: [480, 250, paints], yellow: [590, 50, yellow], tiles: [560, 60, tiles], roller: [150, 180, roller('#8b867d', '#625e57')], hall: [250, 290, hall],
    neon: [150, 40, (g, w, h) => { ground(g, w, h, '#0d1512'), strokes(g, 10, 9, 80, 22, '#2fd08a', 3), box(g, 104, 8, 30, 24, '#1f9c62'), box(g, 112, 14, 14, 12, '#d8404a'); }],
  },
  rails: [['E', 0.8, 12.6, -0.1, 0.95, 6.9, 'bars', 0x3d3a36], ['E', 14.4, 25, -0.1, 0.95, 6.9, 'bars', 0x3d3a36]],
  glows: [['E', 3, 1.4, 3.4, 3, 2.2, 1.2], ['S', 25, 1.3, 3.4, 3, 2.2, 1.1], ['E', 21, 1.4, 3.4, 3, 2, 1]],
  street: [['clear', 'E', 8.3, 6.8, 1.5, 'tree'], ['clear', 'E', 27.3, 7.6, 1.5, 'tree'], ['mulberry', 'E', 1.5, 6.2, 0.8], ['mulberry', 'E', 5.6, 6.2, 0.9], ['mulberry', 'E', 9.6, 6.2, 0.95], ['mulberry', 'E', 13.7, 6.2, 1], ['mulberry', 'E', 18.3, 6.2, 0.95], ['cabinet', 'E', 3, 6.1]],
};

const GREEN = '#1f5a3c';
const chemist = (g, w, h) => { ground(g, w, h, '#c9ccc4'), box(g, 0, h * 0.94, w, h * 0.06, '#8d918a'), says(g, 'ΦΑΡΜΑΚΕΙΟ', w * 0.52, h * 0.48, w * 0.9, 'plain', h * 0.66, GREEN, 800); };
const cross = (g, w, h) => { ground(g, w, h, '#20262a'), box(g, w * 0.3, 2, w * 0.4, h - 4, '#cfd6d0'), box(g, 2, h * 0.3, w - 4, h * 0.4, '#cfd6d0'), box(g, w * 0.36, h * 0.09, w * 0.28, h * 0.82, '#1c7a4b'), box(g, w * 0.09, h * 0.36, w * 0.82, h * 0.28, '#1c7a4b'); };
function grille(g, w, h) { // shop panes behind an open grille
  ground(g, w, h, '#bdbdb6'); box(g, w * 0.02, 5, w * 0.44, h - 10, '#5b625e'), box(g, w * 0.5, 5, w * 0.48, h - 10, '#6d7571'), box(g, w * 0.54, h * 0.3, w * 0.09, h * 0.5, '#2d6a46'), box(g, w * 0.82, h * 0.18, w * 0.1, h * 0.7, '#c2458c'), box(g, w * 0.66, h * 0.32, w * 0.12, h * 0.22, '#d9dbd6'), box(g, w * 0.12, h * 0.25, w * 0.16, h * 0.4, '#8f9a94');
  (g.strokeStyle = 'rgba(225,225,215,.35)'), (g.lineWidth = 1), g.beginPath(); for (let x = -h; x < w; x += 9) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke();
}
const lattice = (g, w, h) => { ground(g, w, h, '#a7a79f'); const n = 5; for (let k = 0; k < n; k++) for (let j = 0; j < 3; j++) box(g, (w / n) * k + 3, (h / 3) * j + 3, w / n - 6, h / 3 - 6, j < 2 ? '#7f8984' : '#949a92'); for (let k = 0; k < 5; k++) (g.strokeStyle = ['#3f8f9a', '#2b2b30'][k % 2]), (g.lineWidth = 3), g.beginPath(), g.ellipse(w * (0.2 + 0.14 * k), h * 0.84, 16, 9, k, 0, 5), g.stroke(); };
const cafe = (g, w, h) => { ground(g, w, h, '#15161a'); for (let k = 0; k < 4; k++) box(g, w * (0.04 + 0.24 * k), h * 0.2, w * 0.19, h * 0.5, '#2a2b2e'), box(g, w * (0.07 + 0.24 * k), h * 0.3, w * 0.12, h * 0.14, '#7d7565'), box(g, w * (0.1 + 0.24 * k), h * 0.09, 14, 8, '#ff9b42'); };
const pharmacy = {
  name: 'acharnon-niovis pharmacy', at: AT, seed: 11411, levels: 7, gf: 4.3, fh: 3.05, back: 0, first: 1, sun: true, paint: PALE, slab: [0.28, 0xe2ded5], flats: { rail: 'wall', iron: 0x8f949a, cloth: 0xa79d90, stripes: false }, worn: 0.25,
  ring: [[-37.8, -3.2, 1], [-37.1, -3, 2], [-36.8, -3.8, 1], [-13.6, 1.8, 1], [-16.4, 14.8, 2], [-17.3, 14.6, 2], [-17.6, 15.5, 0], [-29.1, 12.1, 2], [-28.2, 8.6, 2], [-35, 7.1, 2], [-34.7, 5.9, 2], [-36.6, 5.5, 2], [-36.9, 7, 2], [-38.7, 6.6, 2], [-38.5, 5.6, 2], [-39.6, 5.4, 0]],
  frames: { N: { wall: 2 }, E: { wall: 3 } },
  storeys: { 2: [[3.2, 'blind'], [13, 'flats'], [23, 'flats'], [23.87, 'blind']], 3: [[3.3, 'flats', { tint: 0xa9a49b, rail: 'bars' }], [3.7, 'blind'], [10.9, 'flats'], [13.3, 'blind']] },
  plain: [['E', 0, 3.5, -0.8, 4.3, 0, 0x8c877e], ['E', 3.5, null, -0.8, 4.3, 0, 0xbab6ac], ['N', 0, 11, -0.8, 4.3, 0, 0xb9b5aa], ['N', 11, null, -0.8, 4.3, 0, 0xb8ab94]],
  panes: [['N', 0.5, 3.6, 3.1, 4.05, 0.04, SHOP, PHARMACY, 3], ['N', 0.5, 3.6, 0.2, 2.3, 0.04, SHOP, PHARMACY, 2], ['N', 12, 13.2, 2.9, 4, 0.04, WINDOW, 0, 1, 0], ['N', 14.6, 15.8, 2.9, 4, 0.04, WINDOW, 0, 1, 0], ['N', 11.6, 13.2, 0, 2.3, 0.04, DOOR], ...storeys(6, (k) => [['E', 11.7, 12.7, y8(k), y8(k) + 3, 0.04, WINDOW, 0, 1, k + 1]])],
  boxes: [
    ['N', 0, 11, 4.08, 4.28, 0, 0.7, 0x6b3029], ['N', -1.1, 3.2, 4.3, 4.58, 0, 1.1, 0xe2ded5], ['E', 10.9, 13.3, 4.31, 4.57, 0, 1.1, 0xe2ded5], ['E', 8.2, 13.3, 2.25, 3.15, 0, 0.35, 0xb9bcb4], ['E', 7.8, 8.2, -0.8, 4.1, 0, 0.2, 0xd2cec4], ['E', 12.95, 13.3, -0.8, 2.25, 0, 0.12, 0xd2cec4],
    ...storeys(6, (k) => [['E', 10.9, 13.3, y8(k) - 0.05, y8(k) + 0.27, 0, 0.14, 0xe2ded5], ['N', 0, 3.2, y8(k) - 0.04, y8(k) + 0.26, 0, 0.14, 0xe2ded5]]),
    ['E', 0, 13.3, 22.6, 22.85, 0, 1, 0xe2ded5], ['N', 0, 23.87, 22.61, 22.84, 0, 1, 0xe2ded5], ['E', 12.6, 13.6, 2.35, 3.35, 0.55, 0.7, 0x2a3034],
  ],
  cloths: [['E', 8.3, 12.6, 4.15, 1.1, 0.8, 0x77726c], ['E', 3.7, 7.7, 3.15, 2, 0.7, 0x2c4a40], ['E', 0.1, 3.4, 3.2, 2, 0.7, 0x2b2c2c], ['E', 4, 10.7, 13.2, 1.3, 0.7, 0xa7937c], ['E', 4, 10.7, 16.3, 1.3, 0.5, 0xb5ad9f]],
  boards: [['E', 8.25, 12.95, 2.27, 3.13, 0.38, 'chemist', 0.5], ['E', 8.3, 12.9, 0.05, 2.2, 0.06, 'grille', 0.2], ['E', 3.7, 7.7, 3.2, 4.2, 0.08, 'cream', 0.4], ['E', 3.6, 7.7, 0, 3.1, 0.06, 'cafe', 0.2], ['E', 0.1, 3.4, 0, 3.1, 0.06, 'cafe', 0.2], ['E', 12.65, 13.55, 2.4, 3.3, 0.73, 'cross', 0.8], ['N', 0.6, 3.5, 2.4, 2.95, 0.1, 'chemist', 0.5], ['N', 3.9, 9.6, 0.4, 4.05, 0.06, 'lattice'], ['N', 9.8, 11, 0, 2.6, 0.06, 'roller'], ['N', 14.4, 17.2, 0, 2.7, 0.06, 'roller'], ['N', 18.2, 21, 0, 2.7, 0.06, 'roller']],
  pictures: { chemist: [500, 92, chemist], cross: [90, 90, cross], grille: [440, 206, grille], lattice: [420, 270, lattice], cafe: [360, 270, cafe], roller: [150, 180, roller('#8b867d', '#625e57')], cream: [400, 100, (g, w, h) => { ground(g, w, h, '#d8c27a'); (g.fillStyle = '#4a4038'), g.beginPath(), g.ellipse(w * 0.62, h * 0.45, w * 0.17, h * 0.2, 0, 0, 7), g.fill(), strokes(g, w * 0.5, h * 0.36, w * 0.22, h * 0.17, '#c9c1ae', 8); }] },
  rails: [['E', 5, 12.8, -0.1, 0.95, 6.2, 'bars', 0x3d3a36]],
  glows: [['E', 10.6, 1.3, 3.2, 2.6, 2, 1.2], ['E', 5.6, 1.3, 3, 2.6, 2, 1]],
  street: [['clear', 'E', 9.8, 8.4, 2.8, 'tree'], ['mulberry', 'E', 10.6, 5.5, 1.05], ['mulberry', 'E', 4.6, 5.5, 1]],
};

const y3 = up(6, 3.05);
const kilo = (g, w, h) => { ground(g, w, h, '#6fae37'), says(g, 'STOP SHOP', w * 0.42, h * 0.36, w * 0.5, 'plain', h * 0.17, '#dcebc8'), says(g, 'ΡΟΥΧΑ & ΜΕ ΤΟ ΚΙΛΟ', w * 0.52, h * 0.76, w * 0.92, 'plain', h * 0.21, '#e6f0d8'); };
function greens(g, w, h) { ground(g, w, h, '#1b1a17'); const r = dice(21); for (let j = 0; j < 3; j++) { box(g, w * 0.05, h * (0.52 + 0.16 * j), w * 0.9, 6, '#8f8a7c'); for (let k = 0; k < 26; k++) (g.fillStyle = ['#b8472c', '#6f9a3a', '#cf9a35', '#8fae58', '#7a3148'][Math.floor(k / 5.3)]), g.beginPath(), g.arc(w * (0.07 + 0.034 * k), h * (0.5 + 0.16 * j) - 4 * r(), 8, 0, 7), g.fill(); } box(g, w * 0.3, h * 0.24, w * 0.16, h * 0.08, '#c9c2ae'); for (const x of [0, 0.49, 0.97]) box(g, w * x, 0, w * 0.03, h, '#57544d'); }
function fridge(g, w, h) { ground(g, w, h, '#9a9c98'); const r = dice(33), n = 4, b = w / n; for (let k = 0; k < n; k++) { box(g, b * k + 4, 5, b - 8, h - 10, '#2b302e'); for (let j = 0; j < 6; j++) { box(g, b * k + 5, h * (0.17 + 0.16 * j), b - 10, 2, '#c5c8c2'); for (let x = b * k + 8; x < b * (k + 1) - 12; x += 9) box(g, x, h * (0.17 + 0.16 * j) - 9 - 8 * r(), 7, 9 + 6 * r(), ['#b04a3a', '#d8cfae', '#3f7f58', '#cda63c', '#5877a0'][Math.floor(r() * 5)]); } } }
const gate = (g, w, h) => { ground(g, w, h, '#35332f'); box(g, 0, h * 0.42, w, h * 0.2, '#c6c4bc'), box(g, w * 0.48, h * 0.48, 12, 12, '#1d1d1c'); for (let x = 3; x < w; x += 9) box(g, x, h * 0.62, 4, h * 0.38, '#c3c0b6'); };
const grocer = {
  name: 'acharnon-niovis greengrocer', at: AT, seed: 32619, levels: 7, gf: 6, fh: 3.05, back: 0, first: 1, sun: true, paint: 0xd6c2a6, slab: [0.26, 0xded7ca], flats: { rail: 'bars', iron: 0xb9b6ae, cloth: 0xd9a03a, stripes: false }, worn: 0.2,
  ring: [[29.9, -11.1, 2], [29.6, -9.6, 2], [36.7, -8.2, 0], [34.4, 3.4, 1], [14.4, -0.6, 1], [17.1, -13.7, 0], [18.1, -13.5, 0]],
  frames: { S: { wall: 3 }, W: { wall: 4 } },
  storeys: { 3: [[1.9, 'blind'], [8.8, 'flats'], [15.4, 'flats'], [20.4, 'blind', { tint: 0xb3aa9b }]], 4: [[0.4, 'blind'], [6, 'flats'], [11.6, 'flats'], [13.37, 'blind']] },
  plain: [['W', 0, 5.2, -0.8, 6, 0, 0xa8957c], ['W', 5.2, null, -0.8, 6, 0, 0xdcd8ce], ['S', 0, 11.6, -0.8, 6, 0, 0xd3d1ca], ['S', 11.6, 15.4, -0.8, 6, 0, 0x8f8069], ['S', 15.4, null, -0.8, 6, 0, 0xb3aa9b]],
  panes: [['W', 0.6, 4.8, 0.1, 2.9, 0.04, SHOP, CLOTHES, 2], ['S', 12.4, 14, 0, 3.4, 0.04, DOOR], ['S', 16.4, 17.4, 1.4, 2.9, 0.04, WINDOW, 0, 1, 0], ['S', 18.6, 19.6, 1.4, 2.9, 0.04, WINDOW, 0, 1, 0], ...storeys(6, (k) => [['S', 0.5, 1.5, y3(k), y3(k) + 3, 0.04, WINDOW, 0, 1, k + 1], ['S', 16.6, 18.6, y3(k), y3(k) + 3, 0.04, WINDOW, 0, 1, k + 1]])],
  boxes: [['S', 0.3, 3, 2.85, 3.15, 0, 0.4, 0x85857f], ['S', 3.3, 7, 2.85, 3.15, 0, 0.4, 0x85857f], ['S', 7.8, 8.8, 4.2, 4.9, 0, 0.4, 0xd0cfc8], ['S', 3.02, 3.28, -0.8, 5.9, 0, 0.12, 0xe2e0d9], ['S', 7.1, 7.4, -0.8, 5.9, 0, 0.12, 0xe2e0d9], ['W', 12.6, 13.37, -0.8, 5.9, 0, 0.12, 0xe2e0d9], ['W', 5.1, 5.35, -0.8, 5.9, 0, 0.12, 0xc9bda6], ['S', 0, 20.4, 24.3, 24.55, 0, 1.1, 0xded7ca], ['W', 0, 13.37, 24.31, 24.54, 0, 1.1, 0xded7ca]],
  cloths: [['W', 6.2, 12.4, 3.75, 1.6, 0.9, 0xd2542a], ['W', 0.4, 5, 3.45, 1.3, 0.6, 0x8e2f33], ['W', 6.3, 11.4, 11.9, 1.5, 0.9, 0xd9a03a], ['W', 6.3, 11.4, 15, 1.5, 0.9, 0xdba53f], ['W', 6.3, 11.4, 18.1, 1.4, 0.7, 0xcf9838], ['W', 0.7, 5.8, 15, 1.3, 0.5, 0xb5523a], ['S', 9, 15.2, 8.9, 1.2, 0.8, 0xc9c5bb]],
  boards: [['W', 0.3, 5, 3.6, 5.2, 0.08, 'kilo', 0.3], ['W', 5.6, 12.5, 0, 2.9, 0.06, 'greens', 0.25], ['S', 0.4, 2.95, 0.3, 2.85, 0.06, 'fridge', 0.3], ['S', 3.35, 7, 0.3, 2.85, 0.06, 'fridge', 0.3], ['S', 8.7, 11.4, 0, 3.6, 0.06, 'gate']],
  pictures: { kilo: [500, 170, kilo], greens: [600, 252, greens], fridge: [360, 250, fridge], gate: [220, 290, gate] },
  glows: [['W', 9.2, 1.4, 3.2, 3, 2.2, 1.3], ['S', 4, 1.2, 3, 2.8, 2, 1]],
  street: [['clear', 'W', 6.6, 8.8, 2.5, 'tree'], ['mulberry', 'W', 7.8, 7, 1], ['mulberry', 'W', 2.2, 7, 1]],
};

const ROSE = 0xdcae92, EMPTY = '#9b9f96';
const y5 = up(5, 3.05);
const bare = (g, w, h) => { film(2, EMPTY)(g, w, h), box(g, 0, 0, w, h * 0.24, '#22231f'); };
const scrawl = (g, w, h) => { ground(g, w, h, '#ae957c'); [['#a5352f', 0.05], ['#26242a', 0.2], ['#3d7a4a', 0.42], ['#26242a', 0.62], ['#2f7d80', 0.84]].forEach(([c, x], k) => strokes(g, w * x, h * (0.25 + 0.12 * (k % 3)), w * 0.13, h * 0.42, c, 11 + k)); };
const irondoor = (g, w, h) => { ground(g, w, h, '#4b1d1c'); for (const x of [0.06, 0.53]) { box(g, w * x, h * 0.05, w * 0.41, h * 0.62, '#23201f'); for (let y = 0.08; y < 0.66; y += 0.06) box(g, w * x, h * y, w * 0.41, 3, '#b7b2a6'); for (let k = 0; k < 4; k++) box(g, w * (x + 0.04 + 0.11 * k), h * 0.05, 3, h * 0.62, '#b7b2a6'); } };
const pink = {
  name: 'acharnon-niovis pink', at: AT, seed: 255, levels: 5, gf: 5, fh: 3.05, back: 0, first: 1, sun: false, paint: ROSE, slab: [0.24, 0xc5b5a2], flats: { rail: 'ornate', iron: 0xcdbca8, cloth: false }, worn: 0.35,
  ring: [[33.6, 11.3, 0], [31.5, 20.6, 2], [28.8, 20, 2], [28.6, 21, 2], [19.6, 19, 2], [18.9, 21.8, 2], [17.8, 21.6, 0], [10.2, 19.8, 2], [10.6, 17.8, 2], [9.6, 17.5, 1], [13.1, 6.8, 1]],
  frames: { W: { wall: 9 }, N: { wall: 10 } },
  storeys: { 9: [[4.9, 'blind', { tint: 0xdcd5c6 }], [11.26, 'flats', { tint: 0xdcd5c6 }]], 10: [[5.6, 'flats', { tint: 0xa9a598, rail: 'bars', iron: 0x36453d }], [7.4, 'blind'], [9.8, 'flats'], [12, 'blind'], [16.4, 'flats'], [18.5, 'blind'], [20.99, 'flats']] },
  plain: [['N', 0, 6.4, -0.8, 5, 0, 0x9d988b], ['N', 6.4, 15.8, -0.8, 5, 0, 0xae957c], ['N', 15.8, null, -0.8, 5, 0, 0xcfcdc5], ['W', 0, 4.9, -0.8, 5, 0, 0xcfcdc5], ['W', 4.9, null, -0.8, 5, 0, 0x5d5850]],
  panes: [
    ['N', 0.2, 1.4, 1.4, 3.2, 0.04, WINDOW, 0, 1, 0], ['N', 2, 3.2, 0, 3, 0.04, DOOR], ['N', 4, 5.2, 1.6, 3.2, 0.04, WINDOW, 0, 1, 0], ['N', 10.3, 11.3, 1.7, 3.2, 0.04, WINDOW, 0, 1, 0], ['N', 12.4, 13.4, 1.7, 3.2, 0.04, WINDOW, 0, 1, 0],
    ['W', 5.3, 11, 0.1, 3, 0.04, BIG, CAFE, 3], ...storeys(4, (k) => [['N', 10.3, 11.4, y5(k), y5(k) + 3, 0.04, WINDOW, 0, 1, k + 1], ['N', 17, 18, y5(k), y5(k) + 3, 0.04, WINDOW, 0, 1, k + 1]]),
  ],
  boxes: [
    ['W', 0, 0.45, -0.8, 4, 0, 0.14, 0xd6d5ce], ['W', 4.4, 4.9, -0.8, 4.9, 0, 0.14, 0xc2ac86], ['W', 0, 4.4, 3.6, 4, 0, 0.13, 0xd6d5ce], ['W', 0.2, 4.4, 4.05, 4.75, 0, 0.05, 0x7a5a42],
    ['N', 15.8, 16.1, -0.8, 4, 0, 0.14, 0xd6d5ce], ['N', 17.5, 17.9, -0.8, 4, 0, 0.14, 0xd6d5ce], ['N', 20.55, 20.99, -0.8, 4, 0, 0.14, 0xd6d5ce], ['N', 16.1, 20.55, 3.6, 4, 0, 0.13, 0xd6d5ce], ['N', 16, 20.8, 4.05, 4.75, 0, 0.05, 0x5b4c40],
    ['W', 0, 4.9, 4.84, 5.06, 0, 1, 0xc5b5a2], ['W', 2.3, 3.5, 5.4, 6.3, 0, 0.4, 0xd3d3cc], ['N', 14.3, 15.6, 3.1, 3.8, 0, 0.04, 0x4e463d],
    ['W', 0, 11.26, 17.2, 17.45, 0, 0.5, 0xc5b5a2], ['N', 0, 20.99, 17.21, 17.44, 0, 0.5, 0xc5b5a2],
  ],
  cloths: [['W', 5.1, 11.2, 4.3, 2.2, 0.8, 0xaaa79f], ['W', 5.2, 11, 16.9, 1.6, 0.9, 0x2a7564], ['N', 0.3, 5.4, 10.8, 1.2, 0.5, 0x8d8b82]],
  boards: [['W', 0.5, 4.35, 0.1, 3.6, 0.06, 'bare'], ['N', 16.15, 17.45, 0.3, 3.55, 0.06, 'bare'], ['N', 17.95, 20.5, 0.3, 3.55, 0.06, 'bare'], ['N', 8.6, 14, 0.4, 1.65, 0.03, 'scrawl'], ['N', 7.2, 8.2, 0, 3, 0.06, 'irondoor'], ['N', 14.3, 15.6, 0, 3, 0.06, 'irondoor']],
  pictures: { bare: [260, 240, bare], scrawl: [540, 125, scrawl], irondoor: [120, 270, irondoor] },
  glows: [['W', 8, 1.4, 3, 2.8, 2, 0.9]],
  street: [['clear', 'W', 4.8, 10.4, 2, 'tree'], ['mulberry', 'W', 9.6, 7.8, 1.05], ['palm', 'W', 8, 7.6, 0.4], ['bush', 'W', 6.4, 7.8, 0.8], ['bush', 'W', 8.9, 7.8, 0.8], ['bush', 'W', 11.2, 7.8, 0.8]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_14': { 8720: outlet, 11411: pharmacy, 32619: grocer, 255: pink } };
