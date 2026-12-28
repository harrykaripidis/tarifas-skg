// The four corners of Κεφαλληνίας, Κυψέλης and Παξών, measured on panoramas of July 2022 (Mapillary 1139954616556809, 1507005769728437, 155638523790469, 1462194700860114, 125427873562160, 769147800867713, 751589366051016)
// and one of February 2022 (501045794714401) that tools/fronts-flat.py straightened.
import { BIG, CAFE, DOOR, OFFICE, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [286, -2540], SHUTTER = 14, up = [0, 1, 2, 3, 4];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** Strokes that cannot be read, whatever stands on the real wall. */
const scrawl = (g, w, h, seed, col, thick) => {
  const r = dice(seed + 101), n = Math.max(3, Math.round(w / h / 0.8)); g.strokeStyle = col, g.lineWidth = thick, g.lineCap = g.lineJoin = 'round';
  for (let k = 0; k < n; k++) { const x = (q) => w * (0.06 + (0.88 * (k + q)) / n), y = () => h * (0.08 + 0.84 * r()); g.beginPath(), g.moveTo(x(0.1 + 0.2 * r()), y()); for (let q = 0; q < 3; q++) g[r() < 0.5 ? 'lineTo' : 'quadraticCurveTo'](x(r()), y(), x(0.2 + 0.8 * r()), y()); g.stroke(); }
};
/** Panels before the railings that the house has by its number: these are of another colour. */
const panels = (at, y0, col, high, bars) => at.flatMap(([f, a, z, deep]) => up.flatMap((k) => [[f, a, z, deep], [`${f}${a}l`, 0, null, 0], [`${f}${a}r`, 0, null, 0]].flatMap(([q, u, v, o]) => [[q, u, v, y0(k), high, o + 0.05, 'plain', col], ...(bars ? [[q, u, v, y0(k), high + 0.06, o + 0.08, 'bars', bars]] : [])])));
const sides = (wall, at) => Object.fromEntries(at.flatMap(([f, a, z, deep]) => [[`${f}${a}l`, { wall: wall[f], from: [a, 0.1], to: [a, deep] }], [`${f}${a}r`, { wall: wall[f], from: [z, deep], to: [z, 0.1] }]]));
/** A roller blind part of the way down. */
const roller = (frame, slat, down) => (g, w, h) => { ground(g, w, h, frame), (g.fillStyle = '#4b5055'), g.fillRect(6, 6, w - 12, h - 12), (g.fillStyle = '#c9ccc8'), g.fillRect(w / 2 - 3, 6, 6, h - 12), (g.fillStyle = slat), g.fillRect(6, 6, w - 12, (h - 12) * down), (g.fillStyle = 'rgba(0,0,0,.22)'); for (let y = 10; y < h * down; y += 6) g.fillRect(6, y, w - 12, 2); };

const fat = (back, col, edge, seed) => (g, w, h) => {
  ground(g, w, h, back); const r = dice(seed);
  for (const [grow, c] of [[9, edge], [0, col]]) for (let k = 0; k < 3; k++) { (g.fillStyle = c), g.beginPath(), g.ellipse(w * (0.22 + 0.28 * k), h * 0.52, w * 0.14 + grow, h * (0.3 + 0.06 * (k % 2)) + grow, 0.3 * (k - 1), 0, 7), g.fill(); }
  g.strokeStyle = edge, g.lineWidth = 6, g.lineCap = 'round'; for (let k = 0; k < 6; k++) g.beginPath(), g.moveTo(w * (0.12 + 0.13 * k), h * (0.35 + 0.2 * r())), g.quadraticCurveTo(w * (0.2 + 0.13 * k), h * r(), w * (0.17 + 0.13 * k), h * (0.55 + 0.2 * r())), g.stroke();
};

const BLACK = 0x232426, STONE = 0xc3b098, BROWN = 0x85766a;
const hexagon = (g, x, y, r) => { for (const [q, c] of [[1, '#e9a21d'], [0.7, '#26272a']]) { (g.fillStyle = c), g.beginPath(); for (let k = 0; k < 6; k++) g.lineTo(x + r * q * Math.cos((k * Math.PI) / 3), y + r * q * Math.sin((k * Math.PI) / 3)); g.fill(); } (g.fillStyle = '#e9a21d'), g.beginPath(), g.ellipse(x, y + r * 0.08, r * 0.3, r * 0.2, 0, 0, 7), g.fill(), g.fillRect(x - r * 0.12, y - r * 0.36, r * 0.24, r * 0.3); };
const hive = (at) => (g, w, h) => { ground(g, w, h, '#2b2c2f'), hexagon(g, w * at, h * 0.5, h * 0.42); };
const shut = (seed, col) => (g, w, h) => { ground(g, w, h, '#2b2a2b'); for (let y = 0; y < h; y += 9) (g.fillStyle = '#1b1b1c'), g.fillRect(0, y, w, 3); g.save(), g.translate(0, h * 0.25), scrawl(g, w, h * 0.3, seed, col, 4), g.translate(w * 0.1, h * 0.35), scrawl(g, w * 0.7, h * 0.22, seed + 9, col, 3), g.restore(); };
const HIVE = [['P', 4.52, 12.68, 1.4], ['P', 16.32, 26.38, 1.4], ['W', 3.92, 10.08, 1.2], ['N', 0.42, 3.74, 1.1]];
const hiveHouse = {
  name: 'kefallinias-kypselis hive', at: AT, seed: 9300, levels: 6, gf: 5, fh: 3.05, back: 0, first: 1, paint: STONE, slab: [0.32, 0xc9bba8],
  ring: [[5.2, 11.3, 1], [6.8, 8.5, 1], [28, 24.9, 0], [21.5, 32.4, 2], [16.6, 29.3, 2], [13.1, 29.2, 0], [-3.7, 17.8, 1], [2.1, 9, 1]],
  frames: { D: { wall: 0 }, P: { wall: 1 }, W: { wall: 6 }, N: { wall: 7 }, in: { wall: 6, from: [0.21, -3.86], to: [9.6, -3.86] }, end: { wall: 6, from: [9.6, -3.86], to: [9.6, 0] }, ...sides({ P: 1, W: 6, N: 7 }, HIVE) },
  rails: panels(HIVE, (k) => 5.12 + k * 3.05, 0xa9a7a8, 0.92, 0xdcdde0),
  storeys: { 0: [[3.22, 'blind', { tint: BROWN }]], 1: [[4.4, 'blind'], [12.8, 'flats', { deep: 1.4 }], [16.2, 'blind'], [26.5, 'flats', { deep: 1.4 }], [26.8, 'blind']], 6: [[3.8, 'blind'], [10.2, 'flats', { deep: 1.2 }], [10.54, 'blind']], 7: [[0.3, 'blind', { tint: BROWN }], [3.86, 'flats', { deep: 1.1, tint: BROWN }]] },
  plain: [['P', 0, 19.6, -1.6, 5, 0, STONE], ['P', 19.6, null, -1.6, 5, 0, BLACK], ['D', 0, null, -1.6, 5, 0, BLACK], ['in', 0, 2.7, -1.6, 5, 0, BLACK], ['in', 2.7, null, -1.6, 5, 0, 0xb8a78f], ['end', 0, null, -1.6, 5, 0, 0xd8d3c8], ['W', 9.6, null, -1.6, 5, 0, STONE],
    ...up.flatMap((k) => [['W', 0.25, 3.45, 5.75 + k * 3.05, 7.5 + k * 3.05, 0.02, BROWN], ['P', 0.6, 4, 5.75 + k * 3.05, 7.5 + k * 3.05, 0.02, BROWN], ['P', 13, 16, 5.75 + k * 3.05, 7.5 + k * 3.05, 0.02, BROWN]])],
  panes: [
    ['P', 21.7, 23.9, 0.4, 2.7, 0.05, SHUTTER], ['P', 24.2, 26.5, 0.4, 2.7, 0.05, SHUTTER], ['P', 21.7, 23.9, 3.5, 4.7, 0.05, BIG, OFFICE], ['P', 24.2, 26.5, 3.5, 4.7, 0.05, BIG, OFFICE], ['P', 17.2, 19.2, 0, 2.7, 0.05, DOOR],
    ['P', 12.3, 14.5, 0.4, 3.9, 0.05, SHUTTER], ['P', 14.9, 17, 0.4, 3.9, 0.05, SHUTTER], ['P', 7, 9.2, 0.1, 2.8, 0.05, SHOP, SMALL], ['P', 1.2, 4.4, 0.1, 2.8, 0.05, SHUTTER],
    ['in', 0.4, 2.4, 3.3, 4.6, 0.05, BIG, OFFICE], ['in', 3.1, 5.3, 2.7, 4.6, 0.05, BIG, OFFICE], ['in', 3.7, 4.8, 0, 2.5, 0.05, DOOR], ['in', 5.9, 8.9, 0.2, 2.5, 0.05, BIG, OFFICE], ['in', 5.9, 8.9, 3.3, 4.6, 0.05, BIG, OFFICE], ['end', 0.5, 3.3, 3.1, 4.5, 0.05, BIG, OFFICE]],
  boxes: [
    ...[[0, 0.8], [4.3, 5.1], [9.75, 10.54]].map(([a, z]) => ['W', a, z, -1.6, 4.6, -0.7, 0.02, 0xdcd3c3]), ['W', 0, 10.54, 4.55, 5.05, -0.5, 0.04, 0xcdbfa8], ['N', 0.1, 3.8, 4.55, 5.05, -0.4, 0.02, 0xb3a593],
    ['P', 21.4, 26.87, 2.72, 3.45, 0, 0.18, 0x2f3033], ['D', 0.02, 3.2, 2.72, 3.45, 0, 0.18, 0x2f3033], ['in', 0, 2.7, 2.6, 3.25, 0, 0.14, 0x2f3033], ['P', 19.8, 21.3, 1.4, 2.7, 0, 0.05, 0xb5253a], ['P', 21.2, 21.5, -1.6, 5, 0, 0.1, 0x3a3c3f],
    ['in', 2.75, 3, 0, 4.9, 0, 0.12, 0xc9b89c], ['in', 5.45, 5.8, 0, 4.9, 0, 0.12, 0xc9b89c], ['in', 3, 8.9, 2.5, 2.7, 0, 0.08, 0xc9b89c],
    ['W', 2, 3.3, -0.2, 0.42, -1.1, -0.65, 0xeeece6], ['W', 7.1, 8.4, -0.2, 0.42, -1.1, -0.65, 0xeeece6], ['P', 6.6, 9.6, 2.9, 3.6, 0, 0.2, 0xb32a35],
    ['P', 0, 26.87, 20.9, 21.15, -0.2, 0.9, 0xb7a996], ['W', 0, 10.54, 20.9, 21.15, -0.2, 0.7, 0xb7a996],
  ],
  floors: [['W', [[0, 0], [10.54, 0], [10.54, -3.86], [0.21, -3.86]], 4.95, false, 0xbfb3a2]],
  cloths: [['D', 0.05, 3.15, 4.85, 2.7, 1.75, 0x4a4447]], sun: true,
  hedges: [['W', 2.2, 3.3, -0.87, 1], ['W', 7.3, 8.4, -0.87, 1]],
  boards: [...up.flatMap((k) => [['W', 0.95, 2.75, 5.85 + k * 3.05, 7.4 + k * 3.05, 0.05, k === 1 ? 'half' : 'roller', 0.1], ['P', 1.4, 3.1, 5.85 + k * 3.05, 7.4 + k * 3.05, 0.05, k % 2 ? 'half' : 'roller', 0.1], ['P', 13.7, 15.3, 5.85 + k * 3.05, 7.4 + k * 3.05, 0.05, k === 3 ? 'half' : 'roller', 0.1]]),
    ['P', 24, 26.8, 2.74, 3.43, 0.2, 'hive', 0.25], ['D', 0.1, 2.6, 2.74, 3.43, 0.2, 'hiveD', 0.25], ['D', 0.15, 3.1, 0.15, 2.68, 0.05, 'shutA'], ['in', 0.2, 2.5, 0.15, 2.58, 0.05, 'shutB'], ['end', 0.6, 3.6, 0.25, 2.4, 0.05, 'yellow']],
  pictures: { roller: [110, 95, roller('#cdc3b4', '#74493d', 1)], half: [110, 95, roller('#cdc3b4', '#8a6f60', 0.35)], hive: [280, 69, hive(0.72)], hiveD: [250, 69, hive(0.3)], shutA: [260, 220, shut(31, '#3f7f6c')], shutB: [210, 220, shut(77, '#c9c6c2')], yellow: [270, 194, fat('#d8d3c8', '#e0a51e', '#211f22', 5)] },
  glows: [['in', 4.2, 1.5, 3, 2, 2, 1.8]],
};

/** The café's own hand: a large round letter and thin upright ones. */
const conito = (small) => (g, w, h) => {
  ground(g, w, h, '#232326');
  if (small) { g.strokeStyle = '#f1f0ec', g.lineWidth = h * 0.06, g.beginPath(), g.arc(w * 0.27, h * 0.5, h * 0.33, 0.8, 5.4), g.stroke(), says(g, 'onito', w * 0.6, h * 0.5, w * 0.52, 'didot', h * 0.42, '#f1f0ec'), says(g, 'CAFE DELIVERY', w * 0.62, h * 0.18, w * 0.4, 'didot', h * 0.1, '#e6e4de'), says(g, 'ΚΑΦΕΚΟΠΤΕΙΟΝ', w * 0.62, h * 0.85, w * 0.5, 'plain', h * 0.09, '#e6e4de'); return; }
  says(g, 'Conito', w * 0.5, h * 0.3, w * 0.92, 'didot', h * 0.62, '#f4f3ef'), says(g, 'CAFE', w * 0.5, h * 0.66, w * 0.4, 'didot', h * 0.13, '#e6e4de'), says(g, 'DELIVERY', w * 0.5, h * 0.81, w * 0.4, 'didot', h * 0.12, '#e6e4de');
  g.strokeStyle = '#e6e4de', g.lineWidth = 2, g.strokeRect(w * 0.05, h * 0.68, w * 0.1, h * 0.2), g.strokeRect(w * 0.85, h * 0.68, w * 0.1, h * 0.2), (g.fillStyle = '#8b8b89'); for (const x of [0.29, 0.56]) g.fillRect(w * x, 0, 2, h);
};
const list = (g, w, h) => { ground(g, w, h, '#232326'), says(g, 'Conito', w / 2, h * 0.1, w * 0.8, 'didot', h * 0.1, '#f1f0ec'); (g.fillStyle = '#bdbab2'); for (let y = 0.22; y < 0.95; y += 0.075) g.fillRect(w * 0.16, h * y, w * (0.5 + 0.18 * Math.sin(y * 40)), h * 0.025); };
/** Paper with leaves and circles in five colours, pasted over the pillars and the windows of the shop next door. */
const petals = (g, w, h) => {
  ground(g, w, h, '#eceae4'); const r = dice(23), s = 44, col = ['#c8283a', '#e6c22e', '#2f8f4e', '#8d8f94', '#7b2b57', '#f4f3ef', '#2c5f9c'];
  for (let y = 0; y < h; y += s) for (let x = 0; x < w; x += s) (g.fillStyle = col[Math.floor(7 * r())]), g.fillRect(x, y, s, s), (g.fillStyle = col[Math.floor(7 * r())]), g.beginPath(), g.ellipse(x + s / 2, y + (r() < 0.5 ? 0 : s), s * 0.55, s * 0.5, 0, 0, 7), g.fill();
};
const SALMON = 0xe0bda3, YELLOW = 0xf0deb0, CREAM = 0xe6d8bc, GREY = 0xcfcdc8;
const DECKS = [['K', 0.47, 10.77, 1.5], ['E', 11.72, 15.78, 1.4]];
/** Points of a round thing, as fronts one after the other: a parasol, a dome. */
const rounded = (name, wall, u, o, r) => Object.fromEntries([0, 1, 2, 3].map((k) => { const [from, to] = [2 * k, 2 * k + 1].map((q) => [u + r * Math.sin((q * Math.PI) / 4), o + r * Math.cos((q * Math.PI) / 4)]); return [name + k, { wall, from, to }]; }));
const about = (name) => [...[0, 1, 2, 3].flatMap((k) => [[name + k, 0], [name + k, null]]), [`${name}0`, 0]];
const cafe = {
  name: 'kefallinias-kypselis conito', at: AT, seed: 22977, levels: 6, gf: 4.7, fh: 2.95, back: 0, first: 1, paint: CREAM, slab: [0.28, 0xcfc8bb],
  ring: [[-30.5, 4.7, 0], [-28.8, -3.6, 1], [-21.2, -2, 1], [-11.8, 3.5, 1], [-14, 7.3, 1], [-10.4, 9.4, 1], [-19.2, 22.8, 1], [-20.6, 23.4, 0], [-23.2, 22.7, 2], [-31.4, 21.6, 2]],
  frames: { K2: { wall: 1 }, K: { wall: 2 }, Y: { wall: 3 }, N: { wall: 4 }, E: { wall: 5 }, in: { wall: 5, from: [11.8, -4.17], to: [16.03, -4.17] }, side: { wall: 5, from: [11.8, 0], to: [11.8, -4.17] }, ...rounded('p', 5, 15.4, 1.1, 1.75), ...sides({ K: 2, E: 5 }, DECKS) },
  rails: panels(DECKS, (k) => 4.98 + k * 2.95, 0x7f8b9d, 0.68), sweeps: [{ path: about('p'), col: 0x2f55b0, profile: [[0, 2.3], [0, 2.5], [-1.7, 3.1]] }],
  storeys: { 1: [[6.6, 'flats', { deep: 1.5 }], [7.77, 'blind']], 2: [[0.35, 'blind'], [10.89, 'flats', { deep: 1.5 }]], 3: [[4.39, 'blind', { tint: YELLOW }]], 4: [[4.17, 'blind', { tint: SALMON }]], 5: [[1, 'blind', { tint: SALMON }], [7.6, 'flats', { deep: 1.4, tint: SALMON }], [11.6, 'blind', { tint: SALMON }], [15.9, 'flats', { deep: 1.4, tint: SALMON }], [16.03, 'blind', { tint: SALMON }]] },
  plain: [['K', 0, 5.4, -1.6, 4.7, 0, GREY], ['K', 5.4, null, -1.6, 4.7, 0, 0xa49c90], ['K2', 0, null, -1.6, 4.7, 0, 0xa49c90], ['Y', 0, null, -1.6, 4.7, 0, GREY], ['E', 0, 11.8, -1.6, 4.7, 0, 0xe2d2b8], ['in', 0, null, -1.6, 4.7, 0, 0xe0d6c4], ['side', 0, null, -1.6, 4.7, 0, 0x6a4a3a]],
  panes: [
    ['K', 0.12, 2.15, 1.35, 2.62, 0.05, BIG, CAFE, 1], ['K', 2.55, 3.25, 0, 2.6, 0.05, DOOR], ['K', 3.4, 4.4, 1.7, 2.7, 0.05, SHOP, CAFE], ['K', 5.7, 7.1, 0.1, 4, 0.05, BIG, OFFICE], ['K', 7.9, 9.4, 0.1, 2.9, 0.05, SHUTTER], ['K', 9.7, 10.8, 0.1, 2.9, 0.05, SHOP, SMALL], ['K2', 0.4, 2.4, 0.1, 2.9, 0.05, SHOP, SMALL], ['K2', 3, 6.8, 0.1, 2.9, 0.05, SHUTTER, 0, 2],
    ['Y', 0.35, 3.35, 0.05, 2.75, 0.05, BIG, CAFE], ['E', 6.3, 8.6, 0.2, 2.7, 0.05, BIG, SMALL], ['E', 9.2, 10.6, 0, 2.6, 0.05, SHOP, SMALL], ['in', 0.5, 1.4, 0, 2.5, 0.05, DOOR], ['in', 1.9, 4, 2.15, 3.1, 0.05, BIG, SMALL], ['side', 0.5, 3.6, 0.2, 2.8, 0.05, SHUTTER]],
  boxes: [
    ['E', 15.37, 15.43, 0, 3.1, 1.07, 1.13, 0xd9d9d6], ['E', 11.7, 12.5, -1.6, 4.4, -0.75, 0.02, 0xb9bab8], ['E', 11.6, 16.03, 4.35, 4.75, -0.45, 0.03, 0x77736d], ['N', 0, 4.17, 4.35, 4.75, -0.35, 0.03, 0x77736d], ['E', 11.75, 11.95, 4.7, 19.4, 0, 0.14, 0xb9a596],
    ['K', -0.05, 0.14, -1.6, 4.68, 0, 0.1, 0xd8d6d1], ['K', 0.1, 2.2, 2.62, 2.88, 0, 0.1, 0x39393b], ['K', 4.75, 5.35, 3.5, 4.5, 0, 0.5, 0xdcdad4], ['K', 5, 5.12, 0, 3.5, 0, 0.12, 0xc9c7c1], ['K', 7.6, 8.4, 2.95, 3.5, 0.05, 0.45, 0xe6e4de], ['K', 9.6, 10.85, 3, 3.6, 0, 0.12, 0x2d5fa8], ['Y', 0.1, 3.5, 2.8, 2.95, 0, 0.14, 0x39393b],
    ['K', 0, 10.89, 20.35, 20.6, -0.2, 1.3, 0xc9b9a0], ['E', 11.6, 16.03, 20.35, 20.6, -0.2, 1.2, 0xc9b9a0],
  ],
  floors: [['E', [[11.8, 0], [16.03, 0], [16.03, -4.17], [11.8, -4.17]], 4.65, false, 0xd8d0c2]],
  cloths: [['Y', 0.1, 3.5, 3, 2.3, 0.55, 0x39424f], ['E', 5.9, 11.4, 4.2, 2.1, 1.25, 0xeadfbe]], sun: true,
  hedges: [['E', 13.3, 15.9, 1.3, 1.1], ['Y', -1.8, 0.4, 3.2, 1.1]],
  boards: [...up.flatMap((k) => [['Y', 0.3, 1.75, 5.5 + k * 2.95, 6.95 + k * 2.95, 0.05, k % 3 ? 'roller' : 'half', 0.1], ['E', 8.8, 10.4, 5.5 + k * 2.95, 6.95 + k * 2.95, 0.05, k % 2 ? 'roller' : 'half', 0.1]]),
    ['K', 0.12, 2.18, 2.9, 4.2, 0.12, 'large', 0.5], ['Y', 0.35, 3.3, 3.05, 4.2, 0.08, 'large', 0.5], ['K', 2.6, 4.3, 3.2, 4.1, 0.06, 'small', 0.4], ['Y', 1.1, 2.6, 4.25, 4.68, 0.08, 'small', 0.3], ['Y', 3.55, 4.25, 0.9, 2.9, 0.06, 'list', 0.2], ['K', 0.15, 2.15, 2.64, 2.86, 0.12, 'roast', 0.3],
    ['E', 0.2, 1.7, 0, 3.6, 0.05, 'petals'], ['E', 2.4, 3.9, 0, 3.6, 0.05, 'petals'], ['E', 4.6, 6.1, 0, 3.6, 0.05, 'petals'], ['E', 10.75, 11.35, 0.4, 2.8, 0.06, 'epirus'], ['in', 1.8, 4.1, 3.2, 3.95, 0.06, 'socks', 0.1], ['in', 1.8, 4.1, 0.2, 1.9, 0.06, 'green']],
  pictures: { roller: [110, 100, roller('#e9e4d8', '#b7a184', 1)], half: [110, 100, roller('#e9e4d8', '#a58f76', 0.5)], large: [300, 160, conito(false)], small: [230, 120, conito(true)], list: [84, 240, list], roast: plate(240, 28, '#232326', [['Καφεκοπτείον', 0.52, 'didot', 23, '#efece4']]), petals: [132, 308, petals], socks: plate(240, 80, '#cfc2a6', [['το καλτσάδικο', 0.5, 'comic', 34, '#4a2f22']]), green: [200, 148, fat('#e0d6c4', '#7ccb3c', '#1f2a1c', 41)],
    epirus: [60, 240, (g, w, h) => { ground(g, w, h, '#2b2320'); [...'ΗΠΕΙΡΟΣ'].forEach((c, k) => says(g, c, w / 2, h * (0.1 + k * 0.133), w, 'plain', 27, '#ece6d8')); }] },
  glows: [['Y', 2, 1.4, 3.2, 2.6, 2, 1.2], ['K', 1.3, 1.2, 2.6, 2.6, 2, 1.2]],
};

const OCHRE = 0xe7cc94, TRIM = 0xe2ded4, GROOVE = 0xb9935f;
/** Barred window under a round arch, in its marble frame. */
const arch = (g, w, h) => {
  ground(g, w, h, '#dfc188'); const r = w / 2;
  for (const [d, c] of [[0, '#e6e2d9'], [w * 0.14, '#3e4a48']]) (g.fillStyle = c), g.beginPath(), g.arc(r, r, r - d, Math.PI, 0), g.lineTo(w - d, h), g.lineTo(d, h), g.fill();
  g.strokeStyle = '#8fa198', g.lineWidth = 3; for (let x = w * 0.22; x < w * 0.84; x += w * 0.113) g.beginPath(), g.moveTo(x, h), g.lineTo(x, r - Math.sqrt(Math.max(0, (r * 0.72) ** 2 - (x - r) ** 2))), g.stroke();
  for (const y of [0.42, 0.7]) g.beginPath(), g.moveTo(w * 0.14, h * y), g.lineTo(w * 0.86, h * y), g.stroke();
};
/** The hollow over the balcony: a window between two pilasters that carry a gable. */
const hollow = (g, w, h) => {
  ground(g, w, h, '#dfc188'); const r = w / 2;
  (g.fillStyle = '#cfae74'), g.beginPath(), g.arc(r, r, r, Math.PI, 0), g.lineTo(w, h), g.lineTo(0, h), g.fill(), (g.fillStyle = '#e4cb98'), g.beginPath(), g.arc(r, r + 5, r - 7, Math.PI, 0), g.lineTo(w - 7, h), g.lineTo(7, h), g.fill();
  (g.fillStyle = '#e6e2d9'); for (const x of [0.1, 0.76]) g.fillRect(w * x, h * 0.5, w * 0.14, h * 0.5); g.fillRect(w * 0.05, h * 0.455, w * 0.9, h * 0.06), g.beginPath(), g.moveTo(w * 0.03, h * 0.455), g.lineTo(r, h * 0.35), g.lineTo(w * 0.97, h * 0.455), g.fill();
  (g.fillStyle = '#d3bd90'), g.beginPath(), g.moveTo(w * 0.2, h * 0.445), g.lineTo(r, h * 0.38), g.lineTo(w * 0.8, h * 0.445), g.fill();
  (g.fillStyle = '#48505f'), g.beginPath(), g.arc(r, h * 0.64, w * 0.21, Math.PI, 0), g.lineTo(w * 0.71, h), g.lineTo(w * 0.29, h), g.fill();
  g.strokeStyle = '#9fae9e', g.lineWidth = 4; for (const x of [0.29, 0.43, 0.57, 0.71]) g.beginPath(), g.moveTo(w * x, h * 0.64), g.lineTo(w * x, h), g.stroke(); for (const y of [0.64, 0.76, 0.88]) g.beginPath(), g.moveTo(w * 0.29, h * y), g.lineTo(w * 0.71, h * y), g.stroke();
};
const gate = (g, w, h) => {
  ground(g, w, h, '#dedad0'), (g.fillStyle = '#c4beb1'), g.fillRect(w * 0.12, h * 0.09, w * 0.76, h * 0.91), (g.fillStyle = '#e6e2d9'), g.fillRect(w * 0.14, h * 0.105, w * 0.72, h * 0.9);
  (g.fillStyle = '#5f7067'), g.fillRect(w * 0.19, h * 0.15, w * 0.62, h * 0.85); g.strokeStyle = '#46544d', g.lineWidth = 3;
  for (const x of [0.22, 0.52]) for (const [y, k] of [[0.18, 0.13], [0.33, 0.2], [0.56, 0.18], [0.77, 0.19]]) g.strokeRect(w * x, h * y, w * 0.26, h * k);
  (g.fillStyle = '#36423c'), g.fillRect(w * 0.495, h * 0.15, 3, h * 0.85), (g.fillStyle = '#e6e4dc'), g.fillRect(w * 0.31, h * 0.52, w * 0.09, h * 0.035);
  for (const [y, s, c] of [[0.42, 3, '#23252a'], [0.6, 8, '#8a2438'], [0.7, 14, '#8a2438'], [0.84, 21, '#9fb9c4']]) g.save(), g.translate(w * 0.2, h * y), scrawl(g, w * 0.6, h * 0.1, s, c, 4), g.restore();
};
const tags = (list) => (g, w, h) => { ground(g, w, h, '#e6cf96'); list.forEach(([c, t], k) => { g.save(), g.translate(0, (h * k) / list.length), scrawl(g, w, h / list.length, 7 + k * 13 + list.length, c, t), g.restore(); }); };
const sash = (n) => (g, w, h) => {
  ground(g, w, h, '#93a598'), (g.fillStyle = '#4b5468'); const c = (w - 6) / n;
  for (let k = 0; k < n; k++) { g.fillRect(5 + k * c, 6, c - 5, h - 12); }
  g.strokeStyle = '#8c9c93', g.lineWidth = 3; for (let k = 0; k < n; k++) g.beginPath(), g.moveTo(3 + (k + 0.5) * c, 0), g.lineTo(3 + (k + 0.5) * c, h), g.stroke(); for (const y of [0.3, 0.53, 0.76]) g.beginPath(), g.moveTo(0, h * y), g.lineTo(w, h * y), g.stroke();
};
const three = (f, us, wide, y0, y1) => us.map((u) => [f, u, u + wide, y0, y1, 0.05, wide > 2 ? 'wide' : 'sash', 0.08]);
const lyceum = {
  name: 'kefallinias-kypselis lyceum', at: AT, seed: 18053, levels: 3, gf: 8.6, fh: 4.2, back: 0, first: 9, style: 5, paint: OCHRE,
  ring: [[10.1, -6.6, 1], [14.7, -10.7, 1], [22, -25.3, 2], [29.1, -21.7, 2], [28.3, -19.3, 2], [35.6, -15, 2], [33.4, -10.3, 2], [34.7, -6.1, 2], [38.9, -3.1, 2], [35.6, 1.3, 2], [44.2, 7.7, 2], [37.7, 17.4, 1], [18.1, 1, 1], [11.4, -0.7, 1]],
  frames: { L: { wall: 0 }, K: { wall: 1 }, P: { wall: 11 }, R: { wall: 12 }, S: { wall: 13 } },
  storeys: { 0: [[6.16, 'blind']], 1: [[16.32, 'blind']], 11: [[25.56, 'blind']], 12: [[6.91, 'blind']], 13: [[6.04, 'blind']] },
  plain: ['L', 'K', 'P', 'R', 'S'].map((f) => [f, 0, null, -1.6, 8.6, 0, OCHRE]),
  panes: [],
  boxes: [
    ['S', 0.7, 5.35, 8, 8.35, 0, 1.2, TRIM], ['S', 0.75, 5.3, 8.35, 9.3, 1, 1.15, TRIM], ['S', 0.75, 0.9, 8.35, 9.3, 0, 1.05, TRIM], ['S', 5.15, 5.3, 8.35, 9.3, 0, 1.05, TRIM], ...[[0.8, 1.35], [4.7, 5.25]].flatMap(([a, z]) => [['S', a, z, 6.9, 8, 0, 1, TRIM], ['S', a, z, 5.9, 6.9, 0, 0.6, TRIM]]),
    ['S', 0.9, 5.15, -0.6, 0.2, 0, 0.95, 0xc9b9a4], ['S', 1.15, 4.9, 0.2, 0.4, 0, 0.7, 0xc9b9a4], ['S', 1.4, 4.65, 0.4, 0.6, 0, 0.45, 0xc9b9a4],
    ...['L', 'R'].flatMap((f) => [...[1.75, 4.2].flatMap((u) => [[f, u, u + 0.45, 9.1, 13.4, 0, 0.18, TRIM], [f, u - 0.05, u + 0.5, 12.3, 13.4, 0.18, 0.45, TRIM]]), [f, 1.4, 5, 13.4, 14.1, 0, 0.55, TRIM]]),
    ['P', 1.6, 7.3, 13.1, 13.4, 0, 0.22, TRIM], ['P', 10.3, 14, 13, 13.3, 0, 0.22, TRIM], ['P', 18.4, 22.1, 13, 13.3, 0, 0.22, TRIM], ['K', 10.5, 15.5, 13.1, 13.4, 0, 0.22, TRIM], ['K', 3.7, 7.7, 13, 13.3, 0, 0.22, TRIM], ['P', 9.3, 15.2, 3.15, 3.45, 0, 0.2, TRIM], ['P', 17.6, 23.4, 3.15, 3.45, 0, 0.2, TRIM], ['K', 3.1, 9.5, 3.15, 3.45, 0, 0.2, TRIM],
  ],
  sweeps: [
    { path: [['K', 0], ['L', 0], ['S', 0], ['R', 0], ['P', 0], ['P', null]], col: TRIM, profile: [[0, 8.4], [0.2, 8.5], [0.25, 9], [0, 9.1]] },
    { path: [['K', 0], ['L', 0], ['S', 0], ['R', 0], ['P', 0], ['P', null]], col: 0xe9dcc0, profile: [[0, 17.1], [0.25, 17.2], [0.7, 17.9], [0.75, 18.1], [0, 18.3]] },
    { path: [['L', 0], ['S', 0], ['R', 0], ['R', null]], col: OCHRE, profile: [[0.06, 17], [0.06, 19.9]] },
    { path: [['L', 0], ['S', 0], ['R', 0], ['R', null]], col: 0xb98a63, profile: [[0.06, 19.7], [0.8, 20], [0.8, 20.2], [-5.5, 21.6], [-5.5, 18]] },
    // courses of plastered stone: narrow ones below and on the tower
    ...Array.from({ length: 13 }, (_, k) => ({ path: [['K', 0], ['L', 0], ['S', 0], ['R', 0], ['P', 0], ['P', null]], col: GROOVE, profile: [[0.02, 0.9 + k * 0.58], [0.02, 0.96 + k * 0.58]] })),
    ...Array.from({ length: 13 }, (_, k) => ({ path: [['L', 0], ['S', 0], ['R', 0], ['R', null]], col: GROOVE, profile: [[0.08, 9.6 + k * 0.78], [0.08, 9.66 + k * 0.78]] })),
  ],
  boards: [
    ...three('P', [1.9, 4.9], 1.6, 3.7, 6.8), ...three('P', [9.6, 13.7, 17.9, 21.9], 1.2, 3.5, 6), ...three('P', [1.9, 3.8, 5.7, 9.8, 11.7, 13.6, 18, 19.8, 21.6], 1.15, 9.3, 11.8), ...three('P', [2, 3.9, 5.8], 1.05, 13.6, 15.4), ...three('P', [10.6, 18.7], 3.1, 13.4, 15.5),
    ...three('K', [3.4, 8], 1.2, 3.5, 6), ...three('K', [11, 13.7], 1.5, 3.7, 6.8), ...three('K', [3.8, 5.6, 7.4, 10.8, 12.5, 14.2], 1.1, 9.3, 11.8), ...three('K', [4], 3.4, 13.4, 15.5), ...three('K', [10.8, 12.5, 14.2], 1, 13.6, 15.4),
    ...['L', 'R'].flatMap((f) => [...three(f, [2.45], 1.5, 9.4, 12.1), ...three(f, [1.4, 2.75, 4.1], 1, 14.6, 16.5)]),
    ['S', 1.47, 4.57, 0.6, 5.55, 0.1, 'gate'], ['S', 2.02, 4.02, 5.75, 7.15, 0.06, 'oval'], ['S', 1.05, 4.99, 9.3, 17.1, 0.12, 'hollow'], ['S', 2.42, 3.62, 8.42, 9.24, 1.17, 'name'], ['L', 2.1, 4.3, 3.1, 7.1, 0.06, 'arch'], ['R', 2.1, 4.3, 3.1, 7.1, 0.06, 'arch'], ['P', 11.25, 13.45, 3.45, 7.3, 0.06, 'arch'], ['P', 19.4, 21.6, 3.45, 7.3, 0.06, 'arch'], ['K', 5.2, 7.4, 3.45, 7.3, 0.06, 'arch'],
    ['S', 0.1, 1.35, 0.5, 2.4, 0.05, 'left'], ['S', 4.72, 5.9, 0.5, 2.4, 0.05, 'right']],
  pictures: { sash: [60, 130, sash(2)], wide: [180, 120, sash(5)], gate: [230, 367, gate], hollow: [200, 396, hollow], arch: [120, 216, arch], name: plate(180, 123, '#dcd8ce', [['15ο ΛΥΚΕΙΟ', 0.34, 'didot', 30, '#6f6c66'], ['ΑΘΗΝΩΝ', 0.7, 'didot', 30, '#6f6c66']]),
    oval: [140, 98, (g, w, h) => { ground(g, w, h, '#dfc188'); for (const [q, c] of [[1, '#c9a468'], [0.9, '#66786f']]) (g.fillStyle = c), g.beginPath(), g.ellipse(w / 2, h / 2, (w / 2) * q, (h / 2) * q, 0, 0, 7), g.fill(); g.strokeStyle = '#a7b3aa', g.lineWidth = 3, g.beginPath(), g.moveTo(w / 2, 4), g.lineTo(w / 2, h - 4), g.moveTo(6, h / 2), g.quadraticCurveTo(w * 0.45, h * 0.45, w / 2, 6), g.quadraticCurveTo(w * 0.55, h * 0.45, w - 6, h / 2), g.quadraticCurveTo(w * 0.55, h * 0.55, w / 2, h - 6), g.quadraticCurveTo(w * 0.45, h * 0.55, 6, h / 2), g.stroke(); }],
    left: [110, 167, tags([['#c8322c', 4], ['#2a2a36', 5], ['#2a2a36', 6], ['#3fb08c', 10]])], right: [104, 167, tags([['#3c3f78', 4], ['#a8263a', 4], ['#a8263a', 5]])] },
};

const WHITE = 0xf8f7f3, GOLD = 0xc9a04a, BRONZE = 0x3a3d3a;
/** Porch of blue-grey marble, with the saint in the arch over the door. */
const portal = (g, w, h) => {
  ground(g, w, h, '#f3f2ee');
  (g.fillStyle = '#a4adb8'), g.fillRect(w * 0.04, h * 0.2, w * 0.92, h * 0.035), g.beginPath(), g.moveTo(0, h * 0.2), g.lineTo(w / 2, h * 0.03), g.lineTo(w, h * 0.2), g.fill(), (g.fillStyle = '#c9ae84'), g.beginPath(), g.moveTo(w * 0.17, h * 0.183), g.lineTo(w / 2, h * 0.07), g.lineTo(w * 0.83, h * 0.183), g.fill();
  (g.fillStyle = '#bcc3cb'), g.fillRect(w * 0.08, h * 0.235, w * 0.84, h * 0.09), (g.fillStyle = '#c7a869'), g.fillRect(w * 0.08, h * 0.235, w * 0.84, h * 0.012), g.fillRect(w * 0.08, h * 0.315, w * 0.84, h * 0.008);
  for (const x of [0.09, 0.75]) (g.fillStyle = '#b3bac2'), g.fillRect(w * x, h * 0.33, w * 0.16, h * 0.67), (g.fillStyle = '#d9dcdf'), g.fillRect(w * x + w * 0.03, h * 0.35, w * 0.1, h * 0.3), g.fillRect(w * x + w * 0.03, h * 0.7, w * 0.1, h * 0.26);
  const r = w * 0.22, y = h * 0.52; for (const [q, c] of [[1.12, '#dfe1e2'], [1, '#6c3b25']]) (g.fillStyle = c), g.beginPath(), g.arc(w / 2, y, r * q, Math.PI, 0), g.lineTo(w / 2 + r * q, h), g.lineTo(w / 2 - r * q, h), g.fill();
  (g.fillStyle = '#c29a4f'), g.beginPath(), g.arc(w / 2, y - r * 0.45, r * 0.28, 0, 7), g.fill(), (g.fillStyle = '#3f5147'), g.beginPath(), g.moveTo(w / 2 - r * 0.5, y + r * 0.35), g.lineTo(w / 2 - r * 0.2, y - r * 0.3), g.lineTo(w / 2 + r * 0.2, y - r * 0.3), g.lineTo(w / 2 + r * 0.5, y + r * 0.35), g.fill();
  (g.fillStyle = '#26282a'), g.fillRect(w / 2 - r, y + r * 0.4, r * 2, h), g.strokeStyle = '#a8a58c', g.lineWidth = 2.5; for (let k = 0; k < 4; k++) g.strokeRect(w / 2 + r * 0.12, y + r * 0.9 + k * r * 0.42, r * 0.38, r * 0.42), g.strokeRect(w / 2 + r * 0.5, y + r * 0.9 + k * r * 0.42, r * 0.38, r * 0.42);
};
const grid = (g, w, h) => { ground(g, w, h, '#4d5147'); g.strokeStyle = '#d6d2b4', g.lineWidth = 3; for (let x = 0; x <= w; x += w / 3) g.beginPath(), g.moveTo(x, 0), g.lineTo(x, h), g.stroke(); for (let y = 0; y <= h; y += h / 7) g.beginPath(), g.moveTo(0, y), g.lineTo(w, y), g.stroke(); };
const chapel = {
  name: 'kefallinias-kypselis chapel', at: AT, seed: 27513, levels: 1, gf: 5, fh: 3, back: 0, first: 9, style: 5, paint: WHITE,
  ring: [[-4.3, -35, 2], [-1, -34.3, 2], [0.6, -31.4, 1], [-1.4, -24.5, 2], [1.5, -23.6, 1], [-0.1, -18.3, 2], [-2.3, -18.9, 1], [-4.3, -12, 1], [-13.3, -14.7, 2], [-11.2, -21.8, 2], [-13.9, -22.6, 2], [-12.6, -27, 2], [-9.5, -26.1, 2], [-7.3, -33.7, 2]],
  frames: { E: { wall: 6 }, S: { wall: 7 }, B: { wall: 4 }, F: { wall: 2 }, G: { wall: 5 }, H: { wall: 3 }, J: { wall: 8 }, nave: { wall: 6, from: [-0.5, -3], to: [7.2, -3] }, ...rounded('c', 6, 8.6, -4.6, 2.3) },
  storeys: { 2: [[7.18, 'blind']], 3: [[3.04, 'blind']], 4: [[5.54, 'blind']], 5: [[2.28, 'blind']], 6: [[7.18, 'blind']], 7: [[9.4, 'blind']], 8: [[7.4, 'blind']] },
  plain: ['E', 'S', 'B', 'F', 'G', 'H', 'J'].map((f) => [f, 0, null, -1.6, 5, 0, WHITE]), panes: [],
  boxes: [
    ['S', 0, 6.4, -1.6, 5.95, 0, 0.5, WHITE], ['S', -0.05, 6.45, -1.6, 0.5, 0.5, 0.56, 0xc9cbcc], ['E', -0.05, 7.2, -1.6, 1, 0, 0.06, 0xc4c6c7], ['B', 0, 5.54, -1.6, 1, 0, 0.06, 0xc4c6c7],
    ['S', 0.6, 5.8, -0.6, 0.17, 0.5, 2.6, 0xe6e4de], ['S', 0.9, 5.5, 0.17, 0.34, 0.5, 2.1, 0xe6e4de], ['S', 1.2, 5.2, 0.34, 0.5, 0.5, 1.6, 0xe6e4de],
    ['E', 0.35, 1.5, 5.15, 5.22, 0.02, 0.6, BRONZE], ...[[0.45, 4.6], [0.8, 4.45], [1.15, 4.6]].flatMap(([u, y]) => [['E', u, u + 0.3, y, y + 0.18, 0.3, 0.6, BRONZE], ['E', u + 0.05, u + 0.25, y + 0.18, y + 0.42, 0.35, 0.55, BRONZE], ['E', u + 0.13, u + 0.17, y + 0.42, 5.2, 0.43, 0.47, BRONZE]]),
    ['nave', 0.02, 0.1, 8, 8.7, -3.24, -3.16, 0xdedbd3], ['nave', 0.02, 0.1, 8.35, 8.45, -3.42, -2.98, 0xdedbd3],
  ],
  sweeps: [
    { path: [['nave', 0], ['nave', null]], col: 0xe3e0d8, profile: [[0.35, 5.93], [0.35, 6.15], [-3.2, 8.05], [-6.75, 6.15], [-6.75, 5.93], [0.35, 5.93]] },
    { path: [['S', 3.2], ['S', 9.65]], col: 0xe3e0d8, profile: [[0.32, 5.93], [0.32, 6.12], [-2.8, 7.4], [-5.9, 6.12], [-5.9, 5.93], [0.32, 5.93]] },
    { path: about('c'), col: WHITE, profile: [[0, 5.9], [0, 7.7]] }, { path: about('c'), col: GOLD, profile: [[0.12, 7.65], [0.05, 8.2], [-0.4, 8.9], [-1.1, 9.35], [-2.25, 9.6]] },
  ],
  hedges: [['S', 6, 9.2, 1.6, 1.1], ['S', 6.4, 9, 2.3, 0.7], ['S', -1.5, 0.3, 1.7, 1.2], ['E', 1, 5.5, 0.5, 0.75]],
  boards: [['S', 1.5, 4.9, 0.5, 5.75, 0.53, 'portal', 0.2], ...[1.9, 2.95, 4].map((u) => ['E', u, u + 0.62, 2.2, 4.4, 0.05, 'grid', 0.15]), ['B', 1.7, 3, 2.1, 4.6, 0.05, 'grid', 0.15], ['F', 3, 4.3, 2.1, 4.6, 0.05, 'grid', 0.15]],
  pictures: { portal: [250, 386, portal], grid: [60, 200, grid] },
  glows: [['S', 3.2, 2, 2.6, 2.4, 1.9, 1.1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '19_16': { 9300: hiveHouse, 22977: cafe, 18053: lyceum, 27513: chapel } };
