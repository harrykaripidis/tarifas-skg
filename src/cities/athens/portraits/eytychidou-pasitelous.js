// Ευτυχίδου with Πασιτέλους in Παγκράτι. Measured on Mapillary 107321161995763, 407996821195937, 406953801348233, 767289321347873, 564682901946663 and 528631715398795 (February 2022),
// 781532542898390, 694475831646332, 436538368247380, 421222613347826, 740508473679257 and 1224350094997823 (May 2022).
// The photographs lie 2 to 3 m beside the map along the street, so everything is measured from the edges of the houses and not from the ends of the map's walls.
import { BIG, CLOTHES, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [963, 841];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const range = (n) => Array.from({ length: n }, (_, k) => k);
const scrawl = (g, x, y, wide, high, col, seed, thick = 3) => {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), g.beginPath(), g.moveTo(x, y + high / 2);
  for (let k = 1; k <= 9; k++) g.quadraticCurveTo(x + (wide * (k - 0.6)) / 9, y + high * r(), x + (wide * k) / 9, y + high * r()); g.stroke();
};
const goods = (g, x, y, w, h, rows, seed, cols) => {
  const r = dice(seed); for (let j = 0; j < rows; j++) { const b = y + (h * (j + 1)) / rows; (g.fillStyle = '#6d655a'), g.fillRect(x, b - 2, w, 2); for (let q = x; q < x + w - 8;) { const a = 5 + 8 * r(), t = (h / rows) * (0.35 + 0.45 * r()); (g.fillStyle = cols[Math.floor(r() * cols.length)]), g.fillRect(q, b - 2 - t, a, t), (q += a + 2 + 5 * r()); } }
};
const apertura = plate(200, 90, '#2b2a2c', [['apertura', 0.55, 'plain', 40, '#e4e2dc']]);
const box = (g, w, h) => { ground(g, w, h, '#a9aba0'), (g.fillStyle = '#9fc0b0'), g.fillRect(0, h * 0.58, w, h * 0.42), says(g, 'BOX', w / 2, h * 0.27, w * 0.85, 'plain', h * 0.32, '#4b4d49'), (g.fillStyle = '#5c6f66'), g.fillRect(w * 0.2, h * 0.74, w * 0.6, 3); };
const leaf = (g, x, y, r, col) => { (g.fillStyle = col); for (const [a, l] of [[-90, 1], [-50, 0.85], [-130, 0.85], [-15, 0.6], [-165, 0.6]]) { const t = (a * Math.PI) / 180; g.beginPath(), g.ellipse(x + (Math.cos(t) * r * l) / 2, y + (Math.sin(t) * r * l) / 2, (r * l) / 2, r * 0.13, t, 0, 7), g.fill(); } };
const sativa = (g, w, h) => { ground(g, w, h, '#b9b7b0'), leaf(g, w * 0.2, h * 0.85, h * 0.75, '#ffffff'), says(g, 'SATIVA HOUSE', w * 0.68, h * 0.62, w * 0.58, 'plain', h * 0.36, '#ffffff'); };
const hemp = (g, w, h) => { ground(g, w, h, '#23241f'), goods(g, 6, h * 0.42, w - 12, h * 0.5, 3, 5, ['#8e8150', '#a8a06c', '#2f7a68', '#c8c4b0']), (g.fillStyle = '#4b463c'), g.fillRect(w * 0.08, h * 0.12, w * 0.62, h * 0.16), leaf(g, w * 0.16, h * 0.26, h * 0.11, '#e8e6dc'), says(g, 'SATIVA HOUSE', w * 0.45, h * 0.2, w * 0.42, 'plain', h * 0.07, '#e8e6dc'); };
const gifts = (g, w, h) => { ground(g, w, h, '#2a2521'), goods(g, 5, h * 0.18, w - 10, h * 0.8, 5, 8, ['#c9b48e', '#8f5b3a', '#d9d4c6', '#4d6f74', '#b0763a']), (g.fillStyle = '#ffc872'), g.fillRect(w * 0.45, h * 0.1, w * 0.12, h * 0.04); };

const PALE = 0xd6cfc0, PANEL = 0xb8ac9b, WARM = 0xcbb8a0, STONE = 0xc9c5bd;
const ap = [0, 1, 2, 3, 4].map((k) => 4.7 + 3.05 * k);
const aper = {
  name: 'eytychidou-pasitelous apertura', at: AT, seed: 18141, levels: 6, gf: 4.7, fh: 3.05, back: 0, first: 1, sun: true, paint: PALE, slab: [0.2, 0xd5d0c6],
  ring: [[-15.3, 19.8, 2], [-14.9, 16.1, 2], [-23.8, 15.1, 0], [-22.7, 5.9, 1], [-3.5, 8.1, 1], [-5, 21, 0]],
  frames: { E: { wall: 3 }, P: { wall: 4 } },
  flats: { rail: 'bars', iron: 0xd2cfc6, cloth: 0xcdbf9f },
  storeys: { 3: [[0.3, 'blind'], [7.2, 'flats'], [13, 'blind', { tint: PANEL }], [19.32, 'flats']], 4: [[3.6, 'blind', { tint: WARM }], [7.3, 'flats'], [12.98, 'blind', { tint: WARM }]] },
  plain: [['E', 0, null, -0.8, 4.7, 0, STONE], ['P', 0, null, -0.8, 4.7, 0, 0xc4b7a4]],
  panes: [
    ['E', 2, 4.4, 0.15, 3.6, 0.05, BIG, CLOTHES], ['E', 4.95, 7.1, 0, 3.1, 0.05, SHOP, SMALL], ['E', 10.7, 12.3, 0, 3.5, 0.05, DOOR], ['E', 16.4, 18.8, 0.3, 3.5, 0.05, BIG, SMALL], ['P', 10.2, 12.3, 0.4, 3.4, 0.05, BIG, CLOTHES],
    ['P', 1.2, 2.3, 1.6, 2.9, 0.05, WINDOW, 0, 1, 0],
    ...ap.flatMap((y, k) => [...[7.75, 9.55, 11.35].map((u) => ['E', u, u + 1.35, y + 1.05, y + 2.55, 0.05, WINDOW, 0, 1, k + 1]), ...[1.4, 8.1, 11].map((u) => ['P', u, u + 1.15, y + 1, y + 2.35, 0.05, WINDOW, 0, 1, k + 1])]),
  ],
  boxes: [
    ['E', -0.05, 19.32, 4.45, 4.68, 0, 1.3, 0xc9c5bc], ['P', 7.4, 13, 4.46, 4.67, 0, 1, 0xc9c5bc],
    ...[[0.05, 0.75], [4.45, 4.9], [7.15, 7.75], [10.15, 10.65], [12.35, 13.15], [15.85, 16.3]].map(([a, z]) => ['E', a, z, -0.8, 4.4, 0, 0.12, 0xd3cfc8]),
    ...ap.flatMap((y) => [['E', 7.25, 7.5, y + 0.9, y + 2.9, 0, 0.16, 0xe4e0d8], ['E', 9.2, 9.45, y + 0.95, y + 2.65, 0, 0.14, 0xe4e0d8], ['E', 11, 11.25, y + 0.95, y + 2.65, 0, 0.14, 0xe4e0d8], ['E', 12.8, 13, y + 0.9, y + 2.9, 0, 0.16, 0xe4e0d8], ['E', 7.5, 12.8, y + 0.82, y + 0.94, 0, 0.18, 0xd8d3c9]]),
    ['E', 9, 9.9, 3.5, 4.15, 0.02, 0.4, 0xdad8d0], ['E', 12.9, 13.7, 3.35, 4, 0.13, 0.5, 0xdad8d0],
    ['P', 8.2, 9, 8.1, 8.6, 0, 0.35, 0xdad8d0], ['P', 8.2, 9, 14.2, 14.7, 0, 0.35, 0xdad8d0],
    ['E', 0, 19.32, 19.95, 20.15, 0, 0.7, 0xcfcac0], ['P', 0, 12.98, 19.96, 20.14, 0, 0.4, 0xcfcac0],
  ],
  hedges: [['E', 0.6, 6.9, 11.8, 1.1]],
  boards: [
    ['E', 0.7, 2.5, 3.65, 4.4, 0.16, 'apertura', 0.12], ['P', 11.2, 12.9, 3.65, 4.4, 0.14, 'apertura', 0.12], ['E', 5.6, 6.8, 3.25, 4.4, 0.1, 'box'], ['E', 7.2, 8, 2.65, 3.05, 0.4, 'boxes', 0.1],
    ['E', 7.8, 10.1, 0.3, 3.1, 0.06, 'gifts', 0.25], ['E', 13.2, 15.8, 0.4, 3.4, 0.06, 'hemp', 0.25], ['E', 13.9, 15.8, 3.6, 4.2, 0.14, 'sativa', 0.7],
  ],
  pictures: {
    apertura, box: [130, 124, box], boxes: plate(90, 44, '#c9ccc8', [['BOX BOX', 0.52, 'plain', 18, '#6b6f6c']]), gifts: [230, 280, gifts], hemp: [260, 300, hemp], sativa: [200, 62, sativa],
  },
  glows: [['E', 6, 1.2, 3, 2.4, 1.8, 1], ['E', 14.5, 1.2, 3, 2.6, 1.9, 1]],
  street: [['clear', 'E', 9.6, 3.5, 11, 'tree'], ['orange', 'E', 7.7, 3.2, 1], ['orange', 'E', 13.8, 3.2, 1], ['bollard', 'P', 12.4, 1.6], ['bollard', 'P', 10.9, 1.6],
    // The park across the street is dark with pines behind its fence; the map leaves its edge nearly bare.
    ...[[1, 22.5, 1.2], [6.5, 23.5, 1], [12, 22.5, 1.2], [17.5, 23.8, 1.1]].map(([u, o, m]) => ['pine', 'E', u, o, m]), ...[1.5, 5, 9, 12.5, 16].map((u) => ['bush', 'E', u, 21, 1.1])],
  rails: [['E', 0, 19.3, 0, 1.3, 19.8, 'bars', 0x2e3230]],
};

const PURPLE = 0x6b2a72, VIOLET = '#6b2a72', CREAM = 0xdccfae;
function tag(g, w, h) { // the big piece on the wall says no word that anybody could read
  ground(g, w, h, VIOLET); const r = dice(23); (g.lineJoin = 'round');
  for (const [col, wide] of [['#e9b23c', 26], ['#4aa3d6', 18], ['#e8eef0', 9]]) { (g.strokeStyle = col), (g.lineWidth = wide), g.beginPath(); for (const [x, y] of [[0.12, 0.66], [0.16, 0.3], [0.32, 0.66], [0.36, 0.3], [0.5, 0.48], [0.62, 0.64], [0.68, 0.32], [0.9, 0.66]]) g.lineTo(w * x, h * y); g.stroke(); }
  (g.strokeStyle = '#d8d3dc'), (g.lineWidth = 2); for (let k = 0; k < 5; k++) g.beginPath(), g.arc(w * (0.3 + 0.1 * k), h * (0.82 + 0.04 * r()), 9 + 5 * r(), 0, 7), g.stroke();
}
const smeared = (seed, red) => (g, w, h) => {
  ground(g, w, h, '#3c4352'); (g.fillStyle = '#6f7d92'), g.fillRect(5, h * 0.05, w - 10, h * 0.9); const r = dice(seed);
  for (let k = 0; k < 12; k++) (g.fillStyle = ['#56647c', '#8391a0', '#7a6a8c', '#5d7f86'][k % 4]), g.fillRect(w * r() * 0.85, h * (0.1 + 0.7 * r()), w * 0.18, h * 0.14);
  scrawl(g, w * 0.08, h * 0.25, w * 0.8, h * 0.25, '#e0c24a', seed + 1, 4), scrawl(g, w * 0.06, h * 0.55, w * 0.85, h * 0.28, red ? '#c7434a' : '#2c2f3a', seed + 2, red ? 11 : 5); if (red) scrawl(g, w * 0.06, h * 0.55, w * 0.85, h * 0.28, '#eee7e4', seed + 2, 4);
  (g.fillStyle = '#2a2430'), g.fillRect(w * 0.5 - 2, 0, 4, h);
};
const faded = (g, w, h) => { ground(g, w, h, '#a79a9f'), (g.strokeStyle = '#7e6d78'), (g.lineWidth = 2), scrawl(g, w * 0.12, h * 0.25, w * 0.76, h * 0.5, '#6f5c6b', 41, 3); };
const posters = (g, w, h) => { ground(g, w, h, VIOLET); [['#c7cf4e', 0.05], ['#8fb9c9', 0.3], ['#d8d2c4', 0.55], ['#c98a94', 0.76]].forEach(([col, y], k) => { (g.fillStyle = col), g.fillRect(w * (k % 2 ? 0.2 : 0.06), h * y, w * 0.7, h * 0.2), (g.fillStyle = 'rgba(40,40,50,.6)'); for (let j = 0; j < 3; j++) g.fillRect(w * 0.26, h * (y + 0.04 + 0.05 * j), w * 0.4, 2); }); };
const flower = (g, x, y, r) => { (g.strokeStyle = '#d9d2cc'), (g.lineWidth = 2); for (let k = 0; k < 5; k++) { const t = (k * Math.PI * 2) / 5 - 1.57; g.beginPath(), g.ellipse(x + Math.cos(t) * r * 0.6, y + Math.sin(t) * r * 0.6, r * 0.45, r * 0.2, t, 0, 7), g.stroke(); } };
const aroma = (g, w, h) => { ground(g, w, h, '#241a20'), says(g, 'AROMATOPOLITA', w / 2, h * 0.3, w * 0.9, 'serif', h * 0.28, '#cfc7c0'), says(g, 'Boutique', w * 0.52, h * 0.7, w * 0.42, 'brush', h * 0.38, '#a8324a'), flower(g, w * 0.2, h * 0.68, h * 0.2), flower(g, w * 0.84, h * 0.68, h * 0.2); };
const ergo = (g, w, h) => { ground(g, w, h, '#8a8780'), (g.fillStyle = '#dcd9d0'), g.fillRect(w * 0.55, 0, w * 0.45, h), says(g, 'ERGO', w * 0.775, h * 0.55, w * 0.4, 'plain', h * 0.8, '#c3272c', 800), (g.fillStyle = '#5b5a56'), g.fillRect(w * 0.05, h * 0.3, w * 0.25, 3), g.fillRect(w * 0.05, h * 0.55, w * 0.18, 3); };
const grille = (g, w, h) => { ground(g, w, h, '#8d8a8c'), (g.fillStyle = '#2c2b2e'), g.fillRect(w * 0.32, h * 0.3, w * 0.36, h * 0.45), (g.strokeStyle = '#b5b2b4'), (g.lineWidth = 1.5), g.beginPath(); for (let x = -h; x < w; x += 9) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(); };

const vi = range(5).map((k) => 4.5 + 3.05 * k);
const violet = {
  name: 'eytychidou-pasitelous violet', at: AT, seed: 23213, levels: 6, gf: 4.5, fh: 3.05, back: 0, first: 1, sun: false, paint: CREAM, slab: [0.2, 0xdcd6c8],
  ring: [[15.7, 13.1, 0], [14.5, 21.8, 2], [12.4, 21.5, 2], [12, 24.6, 0], [0.7, 23.1, 1], [2.4, 11.2, 1]],
  frames: { E: { wall: 5 }, P: { wall: 4 } },
  storeys: { 5: [[3.2, 'blind'], [10.2, 'flats', { rail: 'bars', iron: 0xe0ddd4, cloth: false }], [13.44, 'blind']], 4: [[12.02, 'blind']] },
  plain: [['E', 0, 7, -0.8, 4.5, 0, 0xb98f8c], ['E', 7, null, -0.8, 4.5, 0, PURPLE], ['P', 0, 6.1, -0.8, 3.6, 0, PURPLE], ['P', 6.1, null, -0.8, 3.6, 0, 0xcdbb95], ['P', 0, null, 3.6, 4.5, 0, CREAM]],
  panes: [
    ['E', 1.5, 3.35, 0.4, 3.6, 0.05, DOOR], ['E', 4.2, 5.75, 0.95, 3, 0.05, SHOP, SMALL], ['E', 5.9, 6.75, 0.1, 2.7, 0.05, DOOR], ['P', 6.35, 7.5, 0.1, 2.75, 0.05, DOOR],
    ...vi.flatMap((y, k) => [['E', 1, 2.6, y + 0.95, y + 2.4, 0.05, WINDOW, 0, 1, k + 1], ...[[0.7, 1.95], [4.4, 5.9], [7.1, 8.5], [10.4, 11.6]].map(([a, z], j) => ['P', a, z, y + (k === 0 && (j === 1 || j === 2) ? 0.1 : 0.95), y + 2.4, 0.05, WINDOW, 0, 1, k + 1])]),
  ],
  boxes: [
    ['E', -0.02, 13.5, 4.2, 4.42, 0, 1.2, 0xd2cbbd], ['E', 1.2, 3.6, -0.5, 0.35, 0, 0.35, 0xc9c0b4], ['E', 3.5, 3.95, 0.9, 2.5, 0, 0.06, 0x232326], ['E', 4.1, 5.85, -0.5, 0.9, 0, 0.08, 0xb4a698],
    ['P', 2.2, 8.5, 4.3, 4.48, 0, 1, 0xdcd6c8], ['P', 9.9, 11.5, 0.1, 0.9, 0, 0.06, 0xc4b290],
    ...vi.flatMap((y) => [['E', 0.9, 2.7, y + 0.8, y + 0.93, 0, 0.14, 0xe6dfcd], ['P', 0.6, 2.05, y + 0.8, y + 0.93, 0, 0.12, 0xe6dfcd], ['P', 10.3, 11.7, y + 0.8, y + 0.93, 0, 0.12, 0xe6dfcd]]),
    ['E', 5, 5.8, 6.7, 7.2, 0, 0.35, 0xdad8d0], ['E', 7.2, 8, 6.7, 7.2, 0, 0.35, 0xdad8d0], ['P', 11.1, 11.8, 4.65, 5.1, 0, 0.35, 0xdad8d0],
    ['E', 0, 13.44, 19.75, 19.95, 0, 0.6, 0xdcd6c8], ['P', 0, 12.02, 19.76, 19.94, 0, 0.4, 0xdcd6c8],
  ],
  boards: [
    ['E', 3.8, 6.9, 3, 4.1, 0.1, 'aroma', 0.12], ['E', 7.5, 10.1, 0.2, 2.9, 0.06, 'smear'], ['E', 7.4, 10.2, 3, 3.75, 0.08, 'faded'], ['E', 10.3, 11.1, 0.7, 2.9, 0.06, 'posters'], ['E', 11.3, 13.1, 0.4, 2.9, 0.06, 'smear'],
    ['P', 0.25, 1.8, 0.4, 3, 0.06, 'daub'], ['P', 1.95, 3.55, 0.7, 2.6, 0.03, 'tag'], ['P', 3.7, 5.4, 1.7, 2.9, 0.06, 'grille'], ['P', 4.4, 8.4, 2.95, 3.55, 0.14, 'ergo', 0.12], ['P', 10, 11.4, 1.2, 2.3, 0.06, 'grille'],
  ],
  pictures: { aroma: [360, 128, aroma], smear: [240, 250, smeared(31, false)], daub: [170, 280, smeared(57, true)], faded: [200, 54, faded], posters: [90, 240, posters], tag: [240, 280, tag], grille: [120, 90, grille], ergo: [400, 60, ergo] },
  glows: [['E', 5, 1.2, 2.6, 2.4, 1.8, 1]],
  street: [['clear', 'E', 5, 6.5, 9, 'tree'], ['orange', 'E', 3.9, 6.2, 1], ['orange', 'E', 8.9, 6.2, 1.1], ...[[1, 25.5, 1.1], [6, 26.5, 1.2], [11, 25.2, 1]].map(([u, o, m]) => ['pine', 'E', u, o, m]), ...[2.5, 6, 9.5].map((u) => ['bush', 'E', u, 23.4, 1.1])],
  rails: [['P', 2.25, 8.45, 4.48, 0.95, 0.96, 'bars', 0xe4e1d8]],
};

const gianni = (g, w, h) => { ground(g, w, h, '#d9d3c4'), (g.strokeStyle = '#a99a78'), (g.lineWidth = 1.5), g.beginPath(); for (let k = 0; k < 7; k++) g.moveTo(w * 0.45, h), g.lineTo(w, h * (0.35 + 0.1 * k)); g.stroke(), g.save(), g.translate(w * 0.36, h * 0.52), g.rotate(-0.08), says(g, 'GIANNI', 0, 0, w * 0.62, 'plain', h * 0.52, '#8b7440'), g.restore(); };
const rantia = (g, w, h) => { ground(g, w, h, '#d6cbbb'), says(g, 'ΡΑΝΤΙΑ', w / 2, h * 0.34, w * 0.8, 'comic', h * 0.44, '#a8323a'), says(g, 'ΚΑΛΛΥΝΤΙΚΑ', w / 2, h * 0.76, w * 0.8, 'comic', h * 0.28, '#a8323a'); };
const florist = (g, w, h) => { ground(g, w, h, '#d8cfae'), says(g, 'aroma', w * 0.42, h * 0.32, w * 0.6, 'brush', h * 0.5, '#5a3a30'), says(g, 'Ανθοπωλείο', w * 0.42, h * 0.62, w * 0.5, 'plain', h * 0.17, '#5a3a30'), says(g, 'Βαπτίσια - Άνθοι - Φυτά', w * 0.42, h * 0.83, w * 0.7, 'plain', h * 0.14, '#5a3a30'); const r = dice(9); for (let k = 0; k < 26; k++) (g.fillStyle = ['#c8433a', '#d9694c', '#e2a08c'][k % 3]), g.beginPath(), g.arc(w * (0.8 + 0.18 * r()), h * (0.5 + 0.45 * r()), 5, 0, 7), g.fill(); };
const GREY = 0xa9a49a, SLATE = 0x84879a;
const giannis = {
  name: 'eytychidou-pasitelous gianni', at: AT, seed: 23212, levels: 6, gf: 5, fh: 3.05, back: 0, first: 1, sun: false, paint: GREY, slab: [0.36, 0xdedbd4],
  ring: [[15.7, 13.1, 1], [27.3, 14.7, 0], [26.2, 23, 2], [21, 22.3, 2], [20.8, 23.5, 2], [18.1, 23.1, 2], [18, 24.1, 2], [15.1, 23.7, 2], [15.2, 22.8, 2], [14.4, 22.7, 0]],
  frames: { E: { wall: 0 } }, flats: { rail: 'glass', iron: 0x9fb0bb, cloth: false },
  storeys: { 0: [[0.3, 'blind'], [11.4, 'flats'], [11.71, 'blind']] },
  plain: [['E', 0, 2.9, -0.8, 5, 0, SLATE], ['E', 2.9, 5.6, -0.8, 5, 0, 0x857c72], ['E', 5.6, null, -0.8, 5, 0, 0xc4bfb6]],
  panes: [['E', 0.25, 2.5, 0.2, 2.7, 0.05, BIG, CLOTHES], ['E', 0.2, 2.6, 3.95, 4.75, 0.05, BIG, OFFICE], ['E', 3.2, 5.2, 0, 2.9, 0.05, DOOR], ['E', 5.8, 8.5, 0.2, 2.7, 0.05, BIG, SMALL], ['E', 5.7, 8.8, 3.95, 4.75, 0.05, BIG, OFFICE, 2], ['E', 9.3, 11.5, 0.2, 2.6, 0.05, BIG, SMALL], ['E', 3.3, 5.1, 3.7, 4.75, 0.05, WINDOW, 0, 1, 1]],
  boxes: [['E', 0, 2.8, 3.55, 3.9, 0, 0.15, 0xdad5cc], ['E', 5.6, 9.1, 3.5, 3.9, 0, 0.2, 0xdedad2], ['E', 2.6, 2.95, -0.8, 5, 0, 0.12, SLATE], ['E', 5.35, 5.65, -0.8, 5, 0, 0.12, 0xb0a99e], ['E', 8.75, 9.15, -0.8, 5, 0, 0.12, 0xb0a99e], ['E', 9.15, 9.35, -0.8, 2.75, 0, 0.1, 0x9c2b30], ['E', 11.5, 11.7, -0.8, 2.75, 0, 0.1, 0x9c2b30], ...[1.3, 3.9, 9.6].map((u) => ['E', u, u + 0.8, 7.1, 7.6, 0, 0.35, 0xdad8d0])],
  boards: [['E', 0.05, 2.6, 2.8, 3.5, 0.14, 'gianni', 0.1], ['E', 5.8, 8.6, 2.75, 3.45, 0.14, 'rantia', 0.1], ['E', 9.2, 11.7, 2.8, 3.8, 0.14, 'florist', 0.12]],
  pictures: { gianni: [290, 80, gianni], rantia: [300, 76, rantia], florist: [300, 120, florist] },
  glows: [['E', 1.4, 1.2, 2.6, 2.2, 1.8, 1], ['E', 7.2, 1.2, 2.6, 2.4, 1.8, 1]],
  street: [['clear', 'E', 2.8, 7.1, 3, 'tree'], ['clear', 'E', 12.3, 6.9, 2, 'tree'], ['orange', 'E', 2.7, 6.4, 1.2], ['orange', 'E', 9.6, 6.4, 1], ['bush', 'E', 9.5, 1.3, 0.8], ['bush', 'E', 11.3, 1.3, 0.8]],
};

const OCHRE = 0xd0a067, BLUE = 0x5d7786;
const banner = (g, w, h) => { ground(g, w, h, '#d9d6cc'), g.save(), g.translate(w / 2, h / 2), g.rotate(-Math.PI / 2), scrawl(g, -h * 0.42, -w * 0.28, h * 0.84, w * 0.56, '#8e4a3c', 71, 6), g.restore(); };
const crest = (g, w, h) => { ground(g, w, h, '#a97a48'), (g.fillStyle = '#d8cfc0'), g.beginPath(), g.arc(w / 2, h / 2, h * 0.44, 0, 7), g.fill(), (g.strokeStyle = '#a03a34'), (g.lineWidth = h * 0.07), g.beginPath(), g.arc(w / 2, h / 2, h * 0.34, 0, 7), g.stroke(); };
const low = {
  name: 'eytychidou-pasitelous ochre', at: AT, seed: 18142, levels: 2, gf: 4.1, fh: 3.6, back: 0, first: 9, sun: false, paint: OCHRE, slab: [0.2, 0xb98a58],
  ring: [[-24, 18.8, 0], [-5, 21, 1], [-6.4, 33.4, 1], [-25.5, 31.2, 0]],
  frames: { P: { wall: 1 }, B: { wall: 2 } },
  storeys: { 1: [[12.48, 'blind']], 2: [[19.23, 'blind']] },
  plain: [['P', 0, null, -0.8, 1.3, 0, BLUE], ['P', 0, null, 1.3, 4.1, 0, OCHRE], ['B', 0, null, -0.8, 1.3, 0, BLUE], ['B', 0, null, 1.3, 4.1, 0, OCHRE]],
  panes: [['P', 1.9, 3.2, 1.75, 3.25, 0.05, WINDOW, 0, 1, 0], ['P', 5.2, 6.2, 1.75, 3.25, 0.05, WINDOW, 0, 1, 0], ['P', 7.7, 8.9, 1.75, 3.25, 0.05, WINDOW, 0, 1, 0], ...[1.5, 7, 13].map((u) => ['B', u, u + 1.4, 1.75, 3.2, 0.05, WINDOW, 0, 1, 0]), ...[1.5, 7, 13].map((u) => ['B', u, u + 2, 5.1, 6.6, 0.05, WINDOW, 0, 1, 1]), ['P', 8.4, 10.8, 4.6, 6.4, 0.05, WINDOW, 0, 1, 1]],
  boxes: [
    ['P', 0, 12.48, 1.3, 1.42, 0, 0.1, 0x6d8794], ['P', 0, 5.6, 4.1, 7.7, 0, 1.1, OCHRE], ['P', 5.6, 11.8, 4.1, 4.32, 0, 1.1, 0xb98a58], ['P', 5.6, 11.8, 7.4, 7.68, 0, 1.1, 0xb07c4a],
    ...[[2.3, 3.5], [5.3, 6.4], [7.8, 8.6]].map(([a, z]) => ['P', a, z, 0.25, 0.95, 0, 0.03, 0x2f4458]), ['P', 5.62, 5.78, 4.8, 8.3, 1.1, 2, 0xcfcbc0],
  ],
  rails: [['P', 5.8, 11.7, 4.32, 0.6, 1.05, 'ornate', 0x3a3028], ['P', 7.7, 8.9, 1.75, 1.5, 0.1, 'bars', 0xe6e2d8]],
  boards: [['P', 4.55, 5.5, 4.6, 7.6, 1.16, 'banner'], ['P', 6.4, 8, 4.8, 6.4, 0.06, 'crest'], ['P', 0.25, 0.85, 2.75, 3.1, 0.06, 'plaque']],
  pictures: { banner: [90, 284, banner], crest: [120, 120, crest], plaque: plate(80, 46, '#2c4f9c', [['ΠΑΣΙΤΕΛΟΥΣ', 0.52, 'plain', 13, '#f2f2ee']]) },
};

const kourio = (g, w, h) => { ground(g, w, h, '#d6d6d6'), (g.fillStyle = '#a8322c'), g.fillRect(0, 0, w, h * 0.33), says(g, 'MON HAIR CUTTING', w / 2, h * 0.18, w * 0.94, 'plain', h * 0.24, '#f0e8e2', 800), says(g, 'ΚΟΥΡΕΙΟ', w * 0.62, h * 0.57, w * 0.6, 'brush', h * 0.4, '#1f1d1f'), (g.fillStyle = '#26262c'), g.fillRect(0, h * 0.84, w, h * 0.16), says(g, 'ΕΥΤΥΧΙΔΟΥ 14', w * 0.62, h * 0.92, w * 0.5, 'plain', h * 0.12, '#eeeeee'); };
const shears = (g, w, h) => { ground(g, w, h, '#2a2c26'), (g.fillStyle = '#6f7748'), g.fillRect(w * 0.04, h * 0.05, w * 0.92, h * 0.9), goods(g, w * 0.5, h * 0.3, w * 0.42, h * 0.45, 3, 12, ['#d8d8cc', '#4d5a66', '#c9b23c']), says(g, 'Κουρείο', w * 0.36, h * 0.16, w * 0.56, 'brush', h * 0.13, '#c0392f'), (g.fillStyle = '#1e1f1c'), g.fillRect(w * 0.49, 0, 5, h), (g.fillStyle = '#a03028'), g.fillRect(w * 0.08, h * 0.66, w * 0.36, h * 0.05); };
const optics = (g, w, h) => { ground(g, w, h, '#1d1c22'), says(g, 'ΟΠΤΙΚΑ', w * 0.42, h * 0.5, w * 0.6, 'plain', h * 0.5, '#cfd0d4'); };
const rags = (g, w, h) => { ground(g, w, h, '#c99d62'); const r = dice(77); (g.fillStyle = '#ece6da'), g.fillRect(w * 0.42, 0, w * 0.45, h); for (let k = 0; k < 9; k++) (g.fillStyle = ['#d9d3c8', '#7f7a74', '#b23a3e', '#e6dccb'][k % 4]), g.fillRect(w * (0.04 + 0.042 * k), h * (0.28 + 0.04 * r()), w * 0.036, h * 0.4); for (let k = 0; k < 4; k++) (g.fillStyle = '#b3242f'), g.beginPath(), g.arc(w * (0.5 + 0.1 * k), h * 0.62, w * 0.04, 0, 7), g.fill(); says(g, '-25%', w * 0.65, h * 0.36, w * 0.3, 'plain', h * 0.1, '#3a3836'); goods(g, w * 0.4, h * 0.72, w * 0.56, h * 0.24, 1, 4, ['#c8962e', '#8d2e34', '#5a2c4a']); };
const WHITISH = 0xc9c7c2, DARK = 0x34323a;
const barber = {
  name: 'eytychidou-pasitelous barber', at: AT, seed: 18143, levels: 8, gf: 4.4, fh: 3.05, back: 1, first: 1, sun: true, paint: WHITISH, slab: [0.28, 0xd9d6cf],
  ring: [[-23.8, 15.1, 2], [-32.1, 14.2, 2], [-32.5, 17.8, 2], [-24, 18.8, 0], [-25.5, 31.2, 1], [-42.8, 29.2, 1], [-39.9, 3.9, 1], [-22.7, 5.9, 0]],
  frames: { E: { wall: 6 }, S: { wall: 5 }, B: { wall: 4 } }, flats: { rail: 'bars', iron: 0xc4c6c6, cloth: 0x2f4f86 },
  storeys: { 6: [[0.4, 'blind'], [8.8, 'flats'], [17.31, 'flats']] },
  plain: [['E', 0, 3.5, -0.8, 4.4, 0, 0xb9b8bd], ['E', 3.5, 6.5, -0.8, 4.4, 0, 0x73718e], ['E', 6.5, null, -0.8, 4.4, 0, DARK], ['S', 0, null, -0.8, 4.4, 0, 0xa7a29a], ['B', 0, null, -0.8, 4.4, 0, 0xb3ada3]],
  panes: [['E', 1.1, 3.1, 0.1, 3, 0.05, BIG, OFFICE], ['E', 6.9, 9.5, 0.2, 2.9, 0.05, BIG, SMALL], ['E', 13.2, 15.9, 0.1, 3, 0.05, BIG, CLOTHES], ['S', 20.5, 23.5, 0.2, 3, 0.05, BIG, CLOTHES], ['S', 12, 13.6, 0, 2.7, 0.05, DOOR], ['S', 5, 8, 0.3, 2.8, 0.05, BIG, SMALL], ['B', 7, 8.6, 0, 2.7, 0.05, DOOR]],
  boxes: [['E', 0, 17.3, 4.1, 4.34, 0, 1.3, 0xd3d0c9], ['E', 3.15, 3.55, -0.8, 4.05, 0, 0.14, 0xb9b8bd], ['E', 6.3, 6.55, -0.8, 4.05, 0, 0.14, 0x73718e], ['E', 9.8, 16.6, 3.2, 3.85, 0, 0.12, 0x3f3c40], ['E', 12.6, 13.1, -0.8, 3.2, 0, 0.12, 0x2b2a2e], ['E', 16, 17.3, -0.8, 4.05, 0, 0.12, 0x3b393e], ['E', 9.75, 10.6, 3.3, 3.95, 0.13, 0.5, 0xcfcfc8]],
  hedges: [['E', 0.7, 8.6, 7.6, 1.1]],
  boards: [['E', 3.6, 6.7, 2.95, 4.05, 0.16, 'kourio', 0.3], ['E', 3.8, 6.2, 0.1, 2.85, 0.06, 'shears', 0.3], ['E', 6.8, 9.6, 3.1, 3.8, 0.1, 'optics', 0.1], ['E', 10, 12.55, 0.1, 3.1, 0.06, 'rags', 0.5]],
  pictures: { kourio: [360, 128, kourio], shears: [240, 275, shears], optics: [280, 70, optics], rags: [255, 300, rags] },
  glows: [['E', 5, 1.2, 2.8, 2.6, 1.9, 1.2], ['E', 11.4, 1.2, 3, 2.8, 2, 1.4], ['E', 14.5, 1.2, 3, 2.8, 2, 1.2]],
  street: [['clear', 'E', 8.5, 3.5, 9, 'tree'], ['orange', 'E', 3, 3.2, 1], ['orange', 'E', 8.3, 3.2, 1.1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '21_30': { 18141: aper, 23213: violet, 23212: giannis, 18142: low, 18143: barber } };
