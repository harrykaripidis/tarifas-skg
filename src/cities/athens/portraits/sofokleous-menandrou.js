// Σοφοκλέους with Μενάνδρου. Measured on Mapillary 685396776050133, 5000796930041428, 2127475250767835, 2143079232520847, 796182758022204, 320137733598660, 525356092397808, 146159281259572, 1420467428411420
// and 728739648277900, 413257690175699 (all April 2022). The photos' own positions are some metres out, so widths were fitted to the walls of the map. See src/world/portrait.js for what the numbers are.
// The low shops reach further along Σοφοκλέους than the map has them: the grey house beside them is narrower, and its bare side shows above their roof.
// Three of the corners stand on pillars: their shops are on inner walls with frames of their own.
import { BIG, CLOTHES, DOOR, MARKET, OFFICE, SHOP, SMALL, ground, says } from './draw.js';

const AT = [-898, -663];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const disc = (g, col, x, y, r) => ((g.fillStyle = col), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill());
const slats = (g, x, y, w, h, col, dark, step = 6) => { box(g, col, x, y, w, h); for (let k = 2; k < h; k += step) box(g, dark, x, y + k, w, 1.6); };
const scrawl = (g, x, y, w, h, col, seed, wide = 3) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = wide), g.beginPath(), g.moveTo(x, y + h / 2); for (let k = 1; k <= 7; k++) g.quadraticCurveTo(x + w * r(), y + h * r(), x + (w * k) / 7, y + h * r()); g.stroke(); };
const heap = (g, x, y, w, h, cols, n, seed, a = 9) => { const r = dice(seed); for (let k = 0; k < n; k++) box(g, cols[k % cols.length], x + (w - a) * r(), y + (h - a) * r(), a * (0.6 + 0.6 * r()), a * (0.6 + 0.6 * r())); };
const WARES = ['#a33a34', '#d8d2c4', '#3c5a78', '#c79a3c', '#4d7a58', '#2a2a30'];
const checks = (g, x, y, w, h, a) => { box(g, '#22242c', x, y, w, h); for (let j = 0; j * a * 0.55 < h; j++) for (let i = j % 2; i * a < w; i += 2) box(g, '#e09a2c', x + i * a, y + j * a * 0.55, Math.min(a, w - i * a), Math.min(a * 0.55, h - j * a * 0.55)); };
const jeans = (g, x, y, a, h, col) => { box(g, col, x, y, a, h * 0.3), box(g, col, x, y, a * 0.43, h), box(g, col, x + a * 0.57, y, a * 0.43, h); };
const dummy = (g, x, y, h, top, legs) => { disc(g, '#e9e6e0', x, y, h * 0.08), box(g, top, x - h * 0.13, y + h * 0.1, h * 0.26, h * 0.38), jeans(g, x - h * 0.1, y + h * 0.48, h * 0.2, h * 0.5, legs); };
const PURPLE = '#6b2a86', MAGENTA = '#a81f6d', TEAL = '#1b93a8';

const wares = (g, x, y, w, h) => { box(g, '#e7e2e6', x, y, w * 0.3, h); heap(g, x, y, w * 0.3, h, ['#8c4b34', '#3a3a40', '#c33a3a'], 10, 5, h * 0.16); box(g, '#dfe3ea', x + w * 0.33, y, w * 0.67, h); for (let k = 0; k < 3; k++) jeans(g, x + w * (0.38 + 0.2 * k), y + h * 0.05, w * 0.13, h * 0.9, ['#2d4468', '#7f97b5', '#4a6690'][k]); };
function garments(g, w, h) {
  ground(g, w, h, PURPLE), says(g, 'HA 4U', w * 0.27, h * 0.5, w * 0.48, 'plain', h * 0.7, '#f3eef4', 800), says(g, 'GARMENTS', w * 0.33, h * 0.1, w * 0.12, 'plain', h * 0.09, '#f3eef4');
  box(g, '#f3eef4', w * 0.04, h * 0.88, w * 0.44, 2), wares(g, w * 0.54, h * 0.08, w * 0.42, h * 0.8);
}
function bareera(g, w, h) {
  ground(g, w, h, PURPLE), says(g, 'BAREERA', w * 0.13, h * 0.2, w * 0.2, 'plain', h * 0.22, '#f3eef4', 800), says(g, 'MOBILE SERVICE', w * 0.13, h * 0.4, w * 0.2, 'plain', h * 0.13, '#f3eef4');
  for (let k = 0; k < 7; k++) box(g, '#1c2230', w * (0.03 + 0.03 * k), h * 0.62, w * 0.022, h * 0.32), box(g, ['#5fb1c4', '#c78fb4', '#8fb06a'][k % 3], w * (0.033 + 0.03 * k), h * 0.66, w * 0.016, h * 0.22);
  box(g, '#d9d5dc', w * 0.26, h * 0.06, w * 0.1, h * 0.86), heap(g, w * 0.265, h * 0.1, w * 0.09, h * 0.8, WARES, 16, 9, h * 0.13);
  says(g, 'HA 4U', w * 0.49, h * 0.42, w * 0.22, 'plain', h * 0.58, '#f3eef4', 800), box(g, '#f3eef4', w * 0.38, h * 0.76, w * 0.22, 2), wares(g, w * 0.64, h * 0.06, w * 0.34, h * 0.86);
}
function grill(g, w, h) {
  ground(g, w, h, '#cf3a22'); const plates = (x, wide) => { box(g, '#efe6d2', x, h * 0.1, wide, h * 0.44); for (let k = 0; k < 4; k++) disc(g, ['#d98a2e', '#e7b64a', '#b5572a', '#dfa23a'][k], x + wide * (0.16 + 0.22 * k), h * 0.34, h * 0.13), box(g, '#efe6d2', x + (wide / 3) * (k % 3), h * 0.6, wide / 3.3, h * 0.3), box(g, '#b98238', x + (wide / 3) * (k % 3) + 4, h * 0.67, wide / 4, h * 0.14); };
  plates(w * 0.03, w * 0.35), plates(w * 0.64, w * 0.22), box(g, '#7a2417', w * 0.88, h * 0.08, w * 0.1, h * 0.84);
  disc(g, '#f4efe6', w * 0.51, h * 0.5, h * 0.45), disc(g, '#cf3a22', w * 0.51, h * 0.5, h * 0.42), disc(g, '#f4efe6', w * 0.51, h * 0.5, h * 0.26), disc(g, '#c98a3a', w * 0.51, h * 0.5, h * 0.18);
  g.font = `800 ${h * 0.12}px sans-serif`, (g.fillStyle = '#f4efe6'), (g.textAlign = 'center'); [...'GRILL FAST FOOD'].forEach((c, k) => { const a = -2.3 + 0.33 * k; g.save(), g.translate(w * 0.51 + Math.cos(a - 0.8) * h * 0.34, h * 0.5 + Math.sin(a - 0.8) * h * 0.34), g.rotate(a - 0.8 + Math.PI / 2), g.fillText(c, 0, 2), g.restore(); });
}
function best(g, w, h) {
  ground(g, w, h, '#e8edf0'), box(g, '#2264a8', 0, 0, w, h * 0.12), box(g, '#2264a8', 0, h * 0.86, w, h * 0.14), box(g, '#2264a8', 0, 0, w * 0.04, h);
  says(g, 'BEST MOBILE', w * 0.5, h * 0.62, w * 0.86, 'plain', h * 0.26, '#1d3e74', 800), disc(g, '#4a9a4a', w * 0.2, h * 0.3, h * 0.11), box(g, '#5a88b8', w * 0.32, h * 0.24, w * 0.5, h * 0.1);
}
function menandrou(g, w, h) { // 14.45 m of it, u from the corner
  const m = w / 14.45; ground(g, w, h, '#26211f'), checks(g, 0, 0, 1.3 * m, h, 0.35 * m), box(g, '#17181a', 1.4 * m, 0, 2.7 * m, h);
  box(g, '#c9cdc4', 2.2 * m, h * 0.18, 1.8 * m, h * 0.7); for (let k = 0; k < 4; k++) box(g, '#5c5a52', 2.3 * m, h * (0.24 + 0.15 * k), 1.6 * m, h * 0.11), heap(g, 2.35 * m, h * (0.26 + 0.15 * k), 1.5 * m, h * 0.09, WARES, 9, 3 + k, 7);
  for (const u of [1.3, 4.05, 7, 11.2]) box(g, '#8fb8a4', u * m, 0, 0.14 * m, h); checks(g, 4.2 * m, 0, 2.7 * m, h, 0.35 * m);
  slats(g, 7.15 * m, 0, 1.95 * m, h, '#a3b8a3', '#7d917f'), slats(g, 9.2 * m, 0, 2 * m, h, '#a3b8a3', '#7d917f'), scrawl(g, 7.4 * m, h * 0.35, 1.5 * m, h * 0.3, '#4a5450', 21), scrawl(g, 9.6 * m, h * 0.25, 1.2 * m, h * 0.3, '#2f3532', 33);
  box(g, '#6fb59a', 11.35 * m, 0, 3.1 * m, h), box(g, '#1b2024', 11.6 * m, h * 0.06, 1.2 * m, h * 0.94), box(g, '#2c3438', 13 * m, h * 0.06, 1.2 * m, h * 0.8), heap(g, 13 * m, h * 0.1, 1.2 * m, h * 0.7, WARES, 26, 14, 6);
}
function clothes(g, w, h) { // from the phone shop to the corner, 9 m
  const m = w / 9; ground(g, w, h, '#1b1a1c'), box(g, '#c25a34', 0, 0, 0.25 * m, h), box(g, '#30383c', 0.3 * m, 0, 1.9 * m, h); heap(g, 0.5 * m, h * 0.1, 1.5 * m, h * 0.75, ['#cfd8d8', '#4f7f9a', '#c7a04a', '#e4e0d8'], 60, 8, 7), box(g, '#8fb8a4', 2.2 * m, 0, 0.12 * m, h), checks(g, 2.35 * m, 0, 0.7 * m, h, 0.23 * m);
  heap(g, 3.1 * m, h * 0.02, 4.6 * m, h * 0.35, ['#8f2a30', '#2e3a34', '#474a52', '#70352f', '#23262c'], 70, 12, 20), heap(g, 3.1 * m, h * 0.42, 1.5 * m, h * 0.5, ['#c8b89a', '#a34236', '#d9d4c8', '#53606a'], 50, 6, 8);
  dummy(g, 5.1 * m, h * 0.25, h * 0.7, '#d9d9d4', '#22242a'), dummy(g, 5.7 * m, h * 0.25, h * 0.7, '#33373d', '#2a3342'), dummy(g, 7.4 * m, h * 0.25, h * 0.7, '#17181b', '#1f2126');
  checks(g, 7.9 * m, 0, 1.1 * m, h, 0.3 * m); for (let k = 0; k < 4; k++) jeans(g, (7.95 + 0.26 * k) * m, h * 0.55, 0.2 * m, h * 0.42, ['#b08a62', '#23252b', '#8a6a4c', '#2f3d33'][k]);
}
function denim(g, w, h) {
  ground(g, w, h, '#1a191b'), box(g, '#6d706c', w * 0.3, h * 0.72, w * 0.36, h * 0.28), heap(g, w * 0.68, h * 0.4, w * 0.28, h * 0.5, WARES, 60, 7, 8), heap(g, w * 0.02, h * 0.42, w * 0.3, h * 0.5, ['#2a2c33', '#b9b4aa', '#5a2f34', '#3a4a42'], 34, 18, 13);
  heap(g, w * 0.34, h * 0.45, w * 0.3, h * 0.26, ['#4a6a4c', '#a8a498', '#6b7a8c'], 26, 4, 10); for (let k = 0; k < 13; k++) jeans(g, w * (0.03 + 0.073 * k), h * 0.02, w * 0.055, h * 0.36, ['#22252d', '#3d5a80', '#6d8cb0', '#2b3a52'][k % 4]);
  dummy(g, w * 0.07, h * 0.42, h * 0.55, '#e2e2de', '#3a3b40'), dummy(g, w * 0.93, h * 0.42, h * 0.55, '#d9a0a4', '#26272c');
}
function eastland(g, w, h) {
  ground(g, w, h, '#bdb69a'), disc(g, '#a5452c', w * 0.14, h * 0.42, h * 0.17), disc(g, '#3a3530', w * 0.36, h * 0.48, h * 0.12), box(g, '#bdb69a', w * 0.28, h * 0.32, w * 0.16, h * 0.16);
  says(g, 'E.L.', w * 0.32, h * 0.2, w * 0.2, 'plain', h * 0.2, '#4a2a24', 800), says(g, 'EAST', w * 0.75, h * 0.3, w * 0.4, 'plain', h * 0.3, '#6a221e', 800), says(g, 'LAND', w * 0.75, h * 0.6, w * 0.4, 'plain', h * 0.3, '#6a221e', 800), box(g, '#6f6752', w * 0.08, h * 0.8, w * 0.84, h * 0.05);
}
function store(g, w, h) {
  ground(g, w, h, '#b9b6ac'); for (const [x, y, a, b] of [[0.03, 0.03, 0.3, 0.22], [0.36, 0.03, 0.36, 0.22], [0.75, 0.03, 0.22, 0.22], [0.03, 0.28, 0.3, 0.7], [0.36, 0.28, 0.36, 0.7], [0.75, 0.28, 0.22, 0.7]]) box(g, '#23262a', w * x, h * y, w * a, h * b);
  heap(g, w * 0.04, h * 0.35, w * 0.27, h * 0.35, ['#4a5458', '#8a8a80', '#6a4a34'], 30, 7, 9); for (const x of [0.06, 0.2, 0.42, 0.8]) box(g, '#a8622c', w * x, h * 0.78, w * 0.11, h * 0.18); for (const x of [0.16, 0.45]) box(g, '#e8e6dc', w * x, h * 0.42, w * 0.1, h * 0.06);
}
function household(g, w, h) {
  const O = '#e8893a', dia = (x, a) => { (g.fillStyle = O), g.beginPath(), g.moveTo(w * x - a, h * 0.5), g.lineTo(w * x, h * 0.5 - a), g.lineTo(w * x + a, h * 0.5), g.lineTo(w * x, h * 0.5 + a), g.fill(); };
  ground(g, w, h, '#e9e4d8'), dia(0.12, h * 0.46), dia(0.9, h * 0.46), box(g, O, w * 0.35, 0, w * 0.31, h), (g.strokeStyle = O), (g.lineWidth = 5), g.beginPath(), g.moveTo(w * 0.2, 0), g.lineTo(w * 0.35, h), g.moveTo(w * 0.35, 0), g.lineTo(w * 0.2, h), g.moveTo(w * 0.66, 0), g.lineTo(w * 0.8, h), g.moveTo(w * 0.8, 0), g.lineTo(w * 0.66, h), g.stroke();
  heap(g, w * 0.24, h * 0.1, w * 0.08, h * 0.75, ['#5a9a8a', '#b5442c', '#4a4a44'], 7, 5, 13), heap(g, w * 0.69, h * 0.08, w * 0.09, h * 0.8, ['#8a9a7a', '#5a5a50', '#c9c03a'], 8, 9, 14);
  says(g, '百货', w * 0.12, h * 0.4, w * 0.1, 'plain', h * 0.17, '#fbf6ea', 800), says(g, '日用', w * 0.12, h * 0.6, w * 0.1, 'plain', h * 0.17, '#fbf6ea', 800);
  says(g, 'ΚΑΤΑΣΤΗΜΑ', w * 0.505, h * 0.14, w * 0.27, 'plain', h * 0.16, '#fbf6ea', 800), says(g, '新达贸易', w * 0.505, h * 0.36, w * 0.27, 'plain', h * 0.22, '#fbf6ea', 800), says(g, 'ΧΟΝΔΡΙΚΗ-ΛΙΑΝΙΚΗ', w * 0.505, h * 0.57, w * 0.25, 'plain', h * 0.1, '#fbf6ea', 800), says(g, 'ΣΟΦΟΚΛΕΟΥΣ 49', w * 0.505, h * 0.87, w * 0.27, 'plain', h * 0.11, '#fbf6ea', 800);
}
function bags(g, w, h) {
  ground(g, w, h, '#26282a'), shelves(g, w * 0.03, h * 0.25, w * 0.24, h * 0.72, 61), shelves(g, w * 0.64, h * 0.25, w * 0.33, h * 0.72, 71), box(g, '#77756c', w * 0.3, h * 0.8, w * 0.32, h * 0.2);
  for (let k = 0; k < 9; k++) disc(g, ['#a3302c', '#23262c', '#c9502c', '#3a3a44', '#b8a890'][k % 5], w * (0.06 + 0.11 * k), h * (0.09 + 0.03 * (k % 3)), h * 0.07); for (let k = 0; k < 3; k++) disc(g, ['#d8592c', '#4a7a4a', '#c23a30'][k], w * 0.03, h * (0.22 + 0.13 * k), h * 0.055);
}
function sprayed(g, w, h) { slats(g, 0, 0, w, h, '#8a847c', '#625d57', 6), box(g, '#5a554f', w * 0.31, 0, w * 0.03, h), scrawl(g, w * 0.04, h * 0.15, w * 0.3, h * 0.6, '#b8a63a', 13, 4), scrawl(g, w * 0.1, h * 0.25, w * 0.82, h * 0.55, '#2c2a2c', 37, 11); }
const PLASTER = 0x9d978f, three = [0, 1, 2].map((k) => 6.8 + 3.9 * k);
const grey = {
  name: 'sofokleous-menandrou grey', at: AT, seed: 31083, levels: 4, gf: 6.8, fh: 3.9, back: 0, first: 9, sun: false, paint: PLASTER, slab: [0.12, 0x8c867e], worn: 0.3,
  ring: [[24.7, 24.8, 0], [17.1, 22.25, 2], [19.83, 6.05, 1], [27.7, 7.6, 0]],
  frames: { E: { wall: 1 }, N: { wall: 2 } },
  storeys: { 1: [[16.43, 'blind', { worn: 0.5 }]], 2: [[8.02, 'blind']] },
  plain: [['E', 0, null, -0.8, 6.8, 0, PLASTER, 0.5], ['N', 0, null, -0.8, 6.8, 0, 0x8f8981, 0.4]],
  panes: three.flatMap((y, s) => [['N', 0.4, 3.2, y + 1, y + 2.6, 0.04, BIG, OFFICE, 4, s + 1], ['N', s ? 3.9 : 4.4, 6.9, y + 1, y + 2.6, 0.04, BIG, OFFICE, 4, s + 1]]),
  boxes: [['N', 3.2, 3.85, -0.8, 3, 0, 0.12, 0x857d74], ['N', 0.15, 7.75, 3, 5.4, 0, 0.2, 0xd8d2c4], ['N', 0, 8.02, 10.6, 10.72, 0, 0.08, 0x8c867e]],
  boards: [['N', 0.17, 7.73, 3.02, 5.38, 0.23, 'sm household', 0.15], ['N', 0.05, 3.15, 0, 2.95, 0.05, 'sm sprayed'], ['N', 3.9, 7.9, 0, 2.95, 0.05, 'sm bags', 0.18]],
  pictures: { 'sm household': [560, 175, household], 'sm sprayed': [230, 200, sprayed], 'sm bags': [300, 220, bags] },
  glows: [['N', 5.9, 1.2, 3, 2.4, 2, 1]],
};
const GREYED = 0x8b857b;
const shed = {
  name: 'sofokleous-menandrou shed', at: AT, seed: 31084, levels: 1, gf: 4.5, fh: 3, back: 0, first: 9, sun: false, paint: GREYED, slab: [0.15, 0x77726a],
  ring: [[17.1, 22.25, 0], [13.4, 21, 0], [-0.5, 16.8, 1], [2.3, 2.6, 1], [16, 5.3, 1], [19.83, 6.05, 0]],
  frames: { W: { wall: 2 }, N: { wall: 3 }, M: { wall: 4 } },
  storeys: { 2: [[14.45, 'blind']], 3: [[13.92, 'blind']], 4: [[3.88, 'blind']] },
  panes: [],
  plain: [['W', 0, null, -0.8, 4.5, 0, 0x6f675f], ['N', 0, null, -0.8, 4.5, 0, 0x6f675f], ['M', 0, null, -0.8, 4.5, 0, 0x5d564f]],
  boxes: [
    ['W', 0, 6.2, 3.55, 4.95, 0, 0.35, 0x57226d], ['W', 6.2, 11.6, 3.55, 4.95, 0, 0.33, 0xa82e1b], ['N', 5, 13.92, 3.55, 4.95, 0, 0.35, 0x57226d],
    ['W', 11.6, 14.4, 3.1, 4.4, 0, 0.12, 0x6fb59a], ['W', 11.8, 14.2, 4.6, 5.9, 0, 0.12, 0xd5dadd],
    ['M', 0, 3.88, 4.5, 6.3, -6, -0.05, 0x4b4742], ['M', -0.5, 3.68, 6.3, 6.65, -7, 1.6, 0x716b63], ['M', 0, 0.45, -0.8, 4.5, 0, 0.12, 0x7d4a38], ['M', 0.05, 0.95, 3.1, 4, 0.12, 0.6, 0xcfccc4],
    ['N', 0, 5, 4.5, 6.3, -6, -0.05, 0x4b4742], ['N', -0.2, 5.3, 6.3, 6.65, -7, 1.6, 0x716b63], ['N', 0, 0.35, -0.8, 6.3, -0.1, 0.12, 0x7d5a48], ['N', 4.75, 5, -0.8, 6.3, -0.1, 0.12, 0x7d766c],
  ],
  cloths: [['W', 0, 11.4, 3.55, 1.3, 0.5, 0x4a3b3d], ['N', 5, 13.92, 3.55, 1.3, 0.5, 0x35343a]],
  rounds: [['W', 11.7, -0.6, 0.05, 4.4, 6.2, 0x8c8c8a]],
  boards: [['W', 0.02, 6.18, 3.57, 4.93, 0.38, 'sm ha', 0.15], ['W', 6.22, 11.58, 3.57, 4.93, 0.36, 'sm grill', 0.15], ['N', 5.02, 13.9, 3.57, 4.93, 0.38, 'sm bareera', 0.15], ['W', 11.82, 14.18, 4.62, 5.88, 0.15, 'sm best', 0.15], ['W', 12.2, 13.6, 4, 4.35, 0.15, 'sm yellow'],
    ['W', 0.02, 14.43, 0, 3.08, 0.05, 'sm menandrou', 0.12], ['N', 5.02, 13.9, 0, 3.4, 0.05, 'sm clothes', 0.18], ['N', 0.37, 4.73, 0, 3.4, 0.05, 'sm denim', 0.18], ['N', 0.2, 4.9, 3.45, 5.1, 0.3, 'sm lemon'], ['M', 0.98, 3.8, 3.4, 4.6, 0.14, 'sm eastland', 0.1], ['M', 0.5, 3.84, 0, 3.35, 0.05, 'sm store', 0.12]],
  pictures: {
    'sm eastland': [280, 120, eastland], 'sm store': [260, 260, store],
    'sm ha': [500, 110, garments], 'sm grill': [430, 110, grill], 'sm bareera': [680, 104, bareera], 'sm best': [236, 126, best], 'sm menandrou': [640, 137, menandrou], 'sm clothes': [500, 190, clothes], 'sm denim': [260, 200, denim],
    'sm yellow': [100, 25, (g, w, h) => { ground(g, w, h, '#e8d43a'), box(g, '#4a4420', 10, 7, 80, 4), box(g, '#4a4420', 22, 15, 56, 4); }], 'sm lemon': [120, 60, (g, w, h) => slats(g, 0, 0, w, h, '#e3cc22', '#8a7a14', 6)],
  },
  glows: [['N', 9, 1.2, 4, 2.6, 2, 1.1], ['N', 2.5, 1.2, 3, 2.6, 2, 1.1], ['W', 2.8, 1.2, 2.4, 2, 2, 1]],
  street: [['bollard', 'W', 9.5, 1.5], ['bollard', 'W', 11, 1.5], ['bollard', 'W', 12.5, 1.5], ['bollard', 'W', 14, 1.5]],
};

function shelves(g, x, y, w, h, seed) { box(g, '#3a4038', x, y, w, h); for (let k = 0; k < 6; k++) heap(g, x, y + (h * k) / 6, w, h / 6 - 3, ['#d8cf9a', '#c8d8c8', '#c97f3a', '#6a8f5a', '#e4e0d4'], 22, seed + k, 8), box(g, '#8a8f84', x, y + (h * (k + 1)) / 6 - 2, w, 2); }
function malik(g, w, h) {
  ground(g, w, h, MAGENTA), box(g, '#d8cfbc', 0, 0, w, h * 0.16), box(g, MAGENTA, w * 0.12, h * 0.03, w * 0.07, h * 0.1), says(g, 'tazamobile', w * 0.56, h * 0.085, w * 0.66, 'plain', h * 0.11, '#8f1f58', 800);
  says(g, 'MALIK BROTHERS', w * 0.55, h * 0.235, w * 0.74, 'plain', h * 0.085, '#f0e6ea', 800), says(g, 'MOBILE SERVICES - MOBILE CARDS', w * 0.55, h * 0.3, w * 0.6, 'plain', h * 0.028, '#f0e6ea'), says(g, 'MALIK BROTHERS', w * 0.5, h * 0.385, w * 0.55, 'plain', h * 0.045, '#f0e6ea');
  box(g, '#5c6b4a', w * 0.05, h * 0.42, w * 0.7, h * 0.56), shelves(g, w * 0.07, h * 0.45, w * 0.4, h * 0.5, 3), box(g, '#b9532c', w * 0.47, h * 0.44, w * 0.025, h * 0.54), shelves(g, w * 0.53, h * 0.45, w * 0.21, h * 0.5, 13), box(g, '#ece6ea', w * 0.79, h * 0.45, w * 0.18, h * 0.24), box(g, MAGENTA, w * 0.79, h * 0.45, w * 0.18, h * 0.08), heap(g, w * 0.8, h * 0.55, w * 0.16, h * 0.12, ['#23262c', '#5a6a80'], 12, 5, 7);
}
function lyca(g, w, h) {
  ground(g, w, h, '#1c3f7e'); for (const [x, y, c] of [[0.2, 0.1, '#3a93a0'], [0.8, 0.09, '#4b8a4e'], [0.2, 0.26, '#b23a48'], [0.8, 0.22, '#3a93a0']]) disc(g, c, w * x, h * y, h * 0.05);
  box(g, '#e6ece6', w * 0.34, h * 0.05, w * 0.32, h * 0.23), disc(g, '#2f8f86', w * 0.45, h * 0.13, h * 0.055), disc(g, '#2f8f86', w * 0.55, h * 0.13, h * 0.055), disc(g, '#e6ece6', w * 0.5, h * 0.14, h * 0.045), says(g, 'Lycachat', w * 0.5, h * 0.235, w * 0.28, 'plain', h * 0.05, '#23508c', 800);
  says(g, 'Pakistan Mobile Shop', w * 0.52, h * 0.36, w * 0.82, 'plain', h * 0.07, '#eef2f6', 800), box(g, '#d8dfe8', w * 0.2, h * 0.41, w * 0.6, h * 0.03), box(g, '#2f66b4', w * 0.05, h * 0.46, w * 0.9, h * 0.055);
  box(g, '#101317', w * 0.2, h * 0.56, w * 0.24, h * 0.44), shelves(g, w * 0.44, h * 0.56, w * 0.17, h * 0.44, 31), box(g, '#17356c', w * 0.63, h * 0.55, w * 0.25, h * 0.45), box(g, '#ded6d2', w * 0.66, h * 0.6, w * 0.16, h * 0.13), box(g, '#b5443c', w * 0.67, h * 0.61, w * 0.14, h * 0.04);
  for (let k = 0; k < 7; k++) for (const x of [0.04, 0.9]) box(g, '#e4e8ec', w * x, h * (0.36 + 0.09 * k), w * 0.05, h * 0.05);
}
function butcher(g, w, h) {
  ground(g, w, h, '#8f2f24'), box(g, '#d9cda6', w * 0.03, h * 0.02, w * 0.94, h * 0.38), box(g, '#7d9a4a', w * 0.03, h * 0.24, w * 0.94, h * 0.13), says(g, 'ΚΡΕΟΠΩΛΕΙΟ', w * 0.5, h * 0.1, w * 0.86, 'plain', h * 0.12, '#a8362c', 800);
  for (let k = 0; k < 5; k++) box(g, ['#6b3a26', '#8a5030', '#e2dccb'][k % 3], w * (0.1 + 0.17 * k), h * 0.22, w * 0.11, h * 0.08), box(g, '#4a2a1c', w * (0.12 + 0.17 * k), h * 0.29, w * 0.015, h * 0.04);
  box(g, '#d8d4c4', w * 0.03, h * 0.41, w * 0.94, h * 0.08), box(g, '#5f8a4a', w * 0.1, h * 0.43, w * 0.8, h * 0.04), box(g, '#d8b98a', w * 0.06, h * 0.5, w * 0.6, h * 0.5), box(g, '#4a2a20', w * 0.68, h * 0.5, w * 0.26, h * 0.5);
  for (let k = 0; k < 6; k++) disc(g, '#fff0c0', w * (0.12 + 0.1 * k), h * 0.56, 4), box(g, ['#a5362c', '#7f2a22', '#c98a70'][k % 3], w * (0.1 + 0.09 * k), h * 0.62, w * 0.05, h * 0.18); box(g, '#cfd4d4', w * 0.06, h * 0.84, w * 0.6, h * 0.16);
}
const FRUIT = ['#d8652a', '#6f9a3a', '#c7302c', '#e0b83a', '#8fb84a', '#5a3a5a'];
function fruit(g, w, h) {
  ground(g, w, h, '#20332f'), box(g, '#23565a', 0, 0, w, h * 0.4), heap(g, w * 0.08, h * 0.05, w * 0.84, h * 0.28, FRUIT, 34, 41, 13), box(g, '#d6d0b8', w * 0.25, h * 0.12, w * 0.5, h * 0.05), box(g, '#2f86a0', 0, h * 0.4, w, h * 0.07);
  heap(g, w * 0.05, h * 0.5, w * 0.9, h * 0.25, ['#c9b684', '#7a3a2c', '#8aa07a'], 40, 5, 8), heap(g, 0, h * 0.74, w, h * 0.24, FRUIT, 150, 23, 9);
}
function grocer(g, w, h) {
  ground(g, w, h, '#2a2723'), box(g, '#cfd8c4', w * 0.02, h * 0.04, w * 0.6, h * 0.2), scrawl(g, w * 0.08, h * 0.06, w * 0.48, h * 0.15, '#b3352c', 14, 4), box(g, '#3f7a4c', w * 0.02, h * 0.24, w * 0.6, h * 0.08), box(g, '#55606a', w * 0.66, h * 0.06, w * 0.32, h * 0.26);
  heap(g, w * 0.04, h * 0.4, w * 0.92, h * 0.25, ['#c9b684', '#7a3a2c', '#8aa07a', '#d8d2c4'], 50, 15, 8), heap(g, 0, h * 0.7, w, h * 0.28, FRUIT, 170, 29, 9);
}
function shut(g, w, h) { ground(g, w, h, '#cbbd9c'), slats(g, 0, h * 0.55, w, h * 0.45, '#6b665e', '#48443f'), scrawl(g, w * 0.05, h * 0.6, w * 0.5, h * 0.3, '#b04a4c', 51, 5), scrawl(g, w * 0.5, h * 0.62, w * 0.45, h * 0.3, '#d8d4cc', 7, 4), box(g, '#a8997a', 0, h * 0.52, w, h * 0.03); }

const CREAM = 0xdccba6, CONCRETE = 0xa7a29a;
const six = [0, 1, 2, 3, 4, 5].map((k) => 6 + 3.1 * k);
const pillarsE = [29.45, 25.7, 22.2, 18.8, 15.4, 12, 7.4, 0.02];
const office = {
  name: 'sofokleous-menandrou office', at: AT, seed: 6344, levels: 7, gf: 6, fh: 3.1, back: 0, first: 9, sun: false, paint: CREAM, slab: [0.2, 0xd5c49e],
  ring: [[-8.7, 0.5, 1], [-15.3, 29.9, 0], [-28.6, 26.5, 0], [-22.6, -2.1, 1]],
  frames: { E: { wall: 0 }, N: { wall: 3 }, A: { wall: 3, from: [4, -4], to: [14.13, -4] }, B: { wall: 0, from: [0, -4], to: [26.3, -4] }, endN: { wall: 3, from: [14.13, -4], to: [14.13, 0] }, endE: { wall: 0, from: [0, 0], to: [0, -4] } },
  storeys: { 0: [[30.18, 'blind']], 3: [[14.13, 'blind']] },
  plain: [['A', 0, null, -0.8, 6, 0, 0xc9bb99], ['B', 0, null, -0.8, 6, 0, 0xbdb090], ['endN', 0, null, -0.8, 6, 0, 0xb5a98c], ['endE', 0, null, -0.8, 6, 0, 0xb5a98c]],
  panes: [
    ...six.flatMap((y, s) => [...[0, 1, 2, 3, 4, 5].map((k) => ['E', 0.5 + 4.9 * k, 5.1 + 4.9 * k, y + 1, y + 2.75, 0.04, BIG, OFFICE, 4, s + 1]), ['N', 0.6, 6.8, y + 1, y + 2.75, 0.04, BIG, OFFICE, 6, s + 1], ['N', 7.2, 13.5, y + 1, y + 2.75, 0.04, BIG, OFFICE, 6, s + 1]]),
    ['A', 8.6, 10, 0, 2.8, 0.05, DOOR],
  ],
  boxes: [
    ...six.flatMap((y) => [['E', 0, 30.18, y + 2.82, y + 3.02, 0, 0.16, 0xe6d8b6], ['N', 0, 14.13, y + 2.82, y + 3.02, 0, 0.16, 0xe6d8b6]]),
    ...[0.1, 5.1, 10, 14.9, 19.8, 24.7, 29.75].map((u) => ['E', u, u + 0.4, 6, 24.4, 0, 0.12, CREAM]), ...[0.02, 6.8, 13.65].map((u) => ['N', u, u + 0.4, 6, 24.4, 0, 0.12, CREAM]),
    ...pillarsE.map((u) => ['E', u, u + 0.7, -0.8, 6, -0.7, -0.01, CONCRETE]), ['N', 6.3, 7, -0.8, 6, -0.7, -0.01, CONCRETE], ['N', 12.6, 13.3, -0.8, 6, -0.7, -0.01, CONCRETE],
    ['N', 6.28, 7.02, 0, 1.3, -0.72, 0.01, 0xa81f6d], ['N', 0, 0.72, 0.1, 1.3, -0.1, 0.01, 0xa8455f], ['N', 12.58, 13.32, 0, 2.7, -0.72, 0.01, 0x1c3f7e],
    ...[22.2, 18.8].map((u) => ['E', u - 0.02, u + 0.72, 2.1, 3.7, -0.72, 0.01, 0x1b93a8]),
    ['E', 3, 3.9, 9.2, 9.8, 0.16, 0.55, 0xd8d6d0], ['E', 21, 21.9, 12.3, 12.9, 0.16, 0.55, 0xd8d6d0], ['N', 1, 1.9, 24, 24.6, 0.16, 0.55, 0xd8d6d0], ['A', 4.75, 5.5, 3.3, 3.9, 0.08, 0.45, 0xcfccc4],
    ...[[17.2, 19.4], [20, 21.8], [13.6, 15.2]].flatMap(([a, z]) => [['E', a, z, 0, 0.55, -2.6, -1.2, 0x35603f], ['E', a, z, 0.55, 0.72, -2.55, -1.25, 0xc77a2f]]),
  ],
  floors: [['N', [[0, 0], [14.13, 0], [14.13, -4.05], [0, -4.05]], 5.98, false, 0xb8a988], ['E', [[0, 0], [30.18, 0], [30.18, -4.05], [0, -4.05]], 5.95, false, 0xb8a988]],
  boards: [['A', 0.02, 4.7, 0, 4.7, 0.05, 'sm malik', 0.25], ['A', 4.75, 8.4, 0, 4.7, 0.05, 'sm lyca', 0.2], ['B', 22.6, 26.2, 0, 4.4, 0.05, 'sm malik', 0.25], ['B', 19, 22.4, 0, 4.4, 0.05, 'sm butcher', 0.3], ['B', 15.6, 18.8, 0, 4.2, 0.05, 'sm fruit', 0.2], ['B', 9.6, 15.4, 0, 3.9, 0.05, 'sm grocer', 0.2], ['B', 2.4, 9.2, 0, 4, 0.05, 'sm shut'],
    ['E', 22.24, 22.86, 2.2, 3.6, 0.03, 'sm talk'], ['E', 18.84, 19.46, 2.2, 3.6, 0.03, 'sm talk'], ['E', 20, 22, 4.9, 5.5, -0.3, 'sm printer']],
  pictures: { 'sm malik': [330, 290, malik], 'sm lyca': [270, 320, lyca], 'sm butcher': [200, 230, butcher], 'sm fruit': [180, 220, fruit], 'sm grocer': [260, 170, grocer], 'sm shut': [220, 130, shut],
    'sm talk': [62, 140, (g, w, h) => { ground(g, w, h, TEAL), says(g, 'TALK', w / 2, h * 0.22, w * 0.8, 'plain', 18, '#e8f0f0', 800), says(g, 'HOME', w / 2, h * 0.38, w * 0.8, 'plain', 18, '#e8f0f0', 800), box(g, '#16262c', 8, h * 0.6, w - 16, 16), box(g, '#16262c', 8, h * 0.78, w - 16, 16); }],
    'sm printer': [160, 48, (g, w, h) => { ground(g, w, h, '#dcd8cc'), says(g, 'ΤΥΠΟΓΡΑΦΕΙΑ', w / 2, h * 0.5, w * 0.88, 'plain', 19, '#34383c'); }] },
  glows: [['A', 2.4, 1.4, 3.4, 3, 2.3, 1.3], ['B', 20.7, 1.4, 3, 2.6, 2.2, 1.3], ['B', 14, 1.4, 4, 2.6, 2.2, 1]],
  street: [['scooter', 'E', 24, 1, 80], ['scooter', 'E', 25.2, 1, 80]],
};

function anmol(g, w, h) {
  const teal = '#2a7f7c'; ground(g, w, h, '#c4662a'), box(g, teal, 0, 0, w, h * 0.24), box(g, '#1d3038', w * 0.05, h * 0.03, w * 0.17, h * 0.18), says(g, 'TALK', w * 0.135, h * 0.08, w * 0.14, 'plain', h * 0.07, '#dfe8e4', 800), says(g, 'HOME', w * 0.135, h * 0.155, w * 0.14, 'plain', h * 0.07, '#dfe8e4', 800);
  for (let k = 0; k < 3; k++) box(g, '#b9d0c8', w * 0.3, h * (0.04 + 0.04 * k), w * 0.36, h * 0.018); box(g, '#14202a', w * 0.32, h * 0.17, w * 0.14, h * 0.05), box(g, '#14202a', w * 0.49, h * 0.17, w * 0.14, h * 0.05), box(g, '#1d3038', w * 0.75, h * 0.04, w * 0.15, h * 0.15);
  box(g, '#2590b4', 0, h * 0.25, w, h * 0.21), says(g, 'ΚΟΜΜΩΤΗΡΙΟΝ', w * 0.42, h * 0.32, w * 0.42, 'plain', h * 0.08, '#c7342f', 800), says(g, 'انمول', w * 0.82, h * 0.35, w * 0.28, 'plain', h * 0.17, '#c7342f', 800), disc(g, '#e4cf3a', w * 0.64, h * 0.41, h * 0.03), box(g, '#2f4a5c', w * 0.03, h * 0.28, w * 0.14, h * 0.16);
  box(g, '#1d6f96', 0, h * 0.47, w, h * 0.06), box(g, '#1f2a24', w * 0.03, h * 0.55, w * 0.3, h * 0.42), box(g, '#1f2a24', w * 0.37, h * 0.55, w * 0.3, h * 0.45);
  for (const x of [0.18, 0.52]) (g.fillStyle = '#5a9a3a'), g.beginPath(), g.moveTo(w * (x - 0.12), h * 0.56), g.lineTo(w * (x + 0.12), h * 0.56), g.lineTo(w * x, h * 0.72), g.lineTo(w * (x + 0.1), h * 0.94), g.lineTo(w * (x - 0.1), h * 0.94), g.lineTo(w * x, h * 0.72), g.fill();
  box(g, '#e8dfd8', w * 0.03, h * 0.88, w * 0.3, h * 0.09), heap(g, w * 0.04, h * 0.89, w * 0.28, h * 0.07, ['#a84a4a', '#4a5a7a'], 16, 3, 7);
  box(g, '#6a5320', w * 0.74, h * 0.55, w * 0.22, h * 0.42); for (let k = 0; k < 6; k++) box(g, '#d9b92f', w * 0.76, h * (0.57 + 0.065 * k), w * 0.18, h * 0.035);
}
function phones(g, w, h) { ground(g, w, h, '#1d4f8c'), box(g, TEAL, 0, 0, w, h * 0.2), box(g, '#dde4e8', w * 0.08, h * 0.05, w * 0.5, h * 0.09), box(g, '#1a2026', w * 0.06, h * 0.32, w * 0.5, h * 0.66), heap(g, w * 0.08, h * 0.36, w * 0.46, h * 0.4, ['#dfe4e6', '#4f8fc0', '#c9a03a'], 50, 6, 8), box(g, '#0f1316', w * 0.62, h * 0.32, w * 0.3, h * 0.68), heap(g, w * 0.02, h * 0.23, w * 0.94, h * 0.07, ['#e8e4da', '#c0392f', '#e0c23a'], 22, 9, 8); }
function garage(g, w, h) { ground(g, w, h, '#211f1e'), scrawl(g, w * 0.3, h * 0.18, w * 0.4, h * 0.16, '#a8a49a', 17, 3), box(g, '#3a3532', 0, h * 0.42, w, 4), heap(g, w * 0.04, h * 0.66, w * 0.92, h * 0.3, ['#4a4a6a', '#a06a58', '#5a3a34', '#8a8478', '#343a4a'], 60, 26, 15); }
const post = (f, u, o, r = 0.27) => [[f, u, o, r, -0.8, 2.3, 0xcf8a30], [f, u, o, r + 0.01, 2.3, 4.9, 0x9a958c]];
const BEIGE = 0xbfb5a5;
const flats = {
  name: 'sofokleous-menandrou flats', at: AT, seed: 5021, levels: 7, gf: 4.9, fh: 3, back: 1, first: 1, sun: true, paint: BEIGE, slab: [0.24, 0xa9a297], flats: { rail: 'bars', iron: 0x8a857b, cloth: false }, worn: 0.35,
  ring: [[-2.5, -20.5, 1], [-5.8, -5.4, 1], [-20.9, -8.3, 0], [-17.9, -22, 2], [-16.9, -21.8, 2], [-16.3, -24, 0]],
  frames: { E: { wall: 0 }, S: { wall: 1 }, A: { wall: 1, from: [0, -3.5], to: [15.3, -3.5] }, end: { wall: 1, from: [0, 0], to: [0, -3.5] } },
  storeys: { 0: [[7.7, 'flats'], [15.42, 'flats']], 1: [[7.7, 'flats'], [15.38, 'flats']] },
  plain: [['E', 3.45, null, -0.8, 4.9, 0, 0x8d7f70], ['A', 0, null, -0.8, 4.9, 0, 0x57646a], ['end', 0, null, -0.8, 4.9, 0, 0x8d877c]],
  panes: [['A', 0.5, 3, 0, 2.9, 0.05, BIG, SMALL]],
  boxes: [
    ['E', 3.4, 3.95, -0.8, 2.3, 0, 0.08, 0xd07f2e], ['E', 3.4, 3.95, 2.3, 4.6, 0, 0.08, 0x1b93a8], ['A', 14.8, 15.35, -0.8, 2.3, 0, 0.08, 0xd07f2e], ['A', 14.8, 15.35, 2.3, 4.6, 0, 0.08, 0x1b93a8],
    ['E', 8.9, 9.8, 3.1, 3.7, 0.05, 0.45, 0xd4d1c9], ['E', 9, 10.4, 0, 2.3, 0, 0.05, 0x77756f], ['E', 10.5, 10.85, -0.8, 4.9, 0, 0.14, 0x8f877c], ['E', 15, 15.42, -0.8, 4.9, 0, 0.14, 0x8f877c],
  ],
  rails: [['E', 9, 10.4, 0.08, 0.1, 2.2, 'bars', 0xb4b0a8], ['E', 8.9, 10.4, 0.06, 3.75, 1.05, 'bars', 0x6d5a4a]],
  floors: [['S', [[0, 0], [15.38, 0], [15.38, -3.55], [0, -3.55]], 4.88, false, 0x8a857c]],
  rounds: [...[14.9, 11.6, 8.3, 5, 1.2].flatMap((u) => post('S', u, -0.35))],
  boards: [['E', 4, 8.7, 0, 4.4, 0.05, 'sm anmol', 0.2], ['A', 10.1, 14.7, 0, 4.4, 0.05, 'sm anmol', 0.2], ['A', 6.8, 9.8, 0, 3.9, 0.05, 'sm phones', 0.2], ['A', 3.5, 6.5, 0, 3.9, 0.05, 'sm phones', 0.2], ['E', 10.9, 14.95, 0, 4.3, 0.05, 'sm garage']],
  pictures: { 'sm anmol': [340, 310, anmol], 'sm phones': [170, 220, phones], 'sm garage': [200, 190, garage] },
  glows: [['E', 6, 1.2, 3, 2.4, 2, 0.9], ['A', 9, 1.2, 4, 2.4, 2, 1]],
  street: [2, 4, 6, 8, 10, 12].map((u) => ['bollard', 'S', u, 1.3]),
};

function redfood(g, w, h) {
  ground(g, w, h, '#96281e'); for (let k = 0; k < 8; k++) disc(g, '#e6d9bb', w * (0.08 + 0.12 * k), h * (0.1 + 0.1 * (k % 2)), h * 0.05), disc(g, '#c9772c', w * (0.08 + 0.12 * k), h * (0.1 + 0.1 * (k % 2)), h * 0.035);
  box(g, '#c4502a', 0, h * 0.28, w, h * 0.09), box(g, '#e8dcc0', w * 0.1, h * 0.3, w * 0.5, h * 0.045), box(g, '#1d1614', w * 0.04, h * 0.4, w * 0.92, h * 0.34), box(g, '#5a4a3a', w * 0.08, h * 0.44, w * 0.3, h * 0.2), box(g, '#d8a050', w * 0.42, h * 0.5, w * 0.16, h * 0.1), box(g, '#d9c8c0', w * 0.04, h * 0.74, w * 0.92, h * 0.22), heap(g, w * 0.06, h * 0.76, w * 0.88, h * 0.18, ['#b04a3a', '#c98a4a', '#7a9a4a', '#a83440'], 44, 19, 11);
}
function egypt(g, w, h) {
  ground(g, w, h, '#e0a41c'), box(g, '#c98a18', 0, h * 0.72, w, h * 0.28), disc(g, '#f0d060', w * 0.8, h * 0.22, h * 0.1); const tri = (x, a) => { (g.fillStyle = '#1c1712'), g.beginPath(), g.moveTo(x - a, h * 0.74), g.lineTo(x, h * 0.74 - a * 0.9), g.lineTo(x + a, h * 0.74), g.fill(); };
  tri(w * 0.2, h * 0.2), tri(w * 0.3, h * 0.16), tri(w * 0.76, h * 0.26), tri(w * 0.9, h * 0.2); for (let k = 0; k < 3; k++) box(g, '#1c1712', w * (0.45 + 0.07 * k), h * 0.5, w * 0.035, h * 0.06), box(g, '#1c1712', w * (0.453 + 0.07 * k), h * 0.55, 2, h * 0.1), box(g, '#1c1712', w * (0.48 + 0.07 * k), h * 0.44, 2, h * 0.1);
  box(g, '#1c1712', w * 0.05, h * 0.3, 3, h * 0.45), disc(g, '#1c1712', w * 0.055, h * 0.3, h * 0.07);
}
function nile(g, w, h) { ground(g, w, h, '#5f87a0'), box(g, '#b98a5c', 0, h * 0.45, w, h * 0.16), box(g, '#3f6a86', 0, h * 0.61, w, h * 0.2); for (const x of [0.36, 0.46]) (g.fillStyle = '#e8e2d2'), g.beginPath(), g.moveTo(w * x, h * 0.3), g.lineTo(w * x, h * 0.66), g.lineTo(w * (x + 0.07), h * 0.66), g.fill(); scrawl(g, w * 0.3, h * 0.04, w * 0.6, h * 0.28, '#b8342c', 8, 5), box(g, '#d8d4c4', 0, h * 0.82, w, h * 0.18), says(g, 'MARKET', w * 0.6, h * 0.915, w * 0.4, 'plain', h * 0.14, '#4a6a4a'); }

const WHITE = 0xe2dfd6, SALMON = 0xd9825a, FOOT = 0x8f9294, GREY = 0x98938a;
const pile = (f, u, wide = 0.6) => [[f, u, u + wide, 2, 4.4, -0.6, -0.01, SALMON], [f, u - 0.01, u + wide + 0.01, -0.8, 2, -0.61, 0, FOOT]];
const upper = [1, 2, 3, 4, 5].map((k) => 4.4 + 3.05 * k);
const white = {
  name: 'sofokleous-menandrou white', at: AT, seed: 3521, levels: 7, gf: 4.4, fh: 3.05, back: 0, first: 9, sun: false, paint: WHITE, slab: [0.2, 0xcfcbc0],
  ring: [[21.8, -26.5, 2], [38.3, -22.7, 2], [36.8, -17, 0], [33, 1.8, 1], [6.6, -3.3, 1], [7.3, -6.6, 1], [4.8, -7, 1], [8.9, -23.8, 0], [20.5, -21, 0]],
  frames: { S: { wall: 3 }, K: { wall: 4 }, J: { wall: 5 }, W: { wall: 6 }, A: { wall: 3, from: [1.87, -3.3], to: [26.87, -3.3] }, B: { wall: 6, from: [0, -4.4], to: [16.96, -4.4] }, endS: { wall: 3, from: [26.87, -3.3], to: [26.87, 0] }, endW: { wall: 6, from: [0, 0], to: [0, -4.4] } },
  storeys: { 3: [[26.87, 'blind']], 4: [[3.35, 'blind']], 5: [[2.54, 'blind']], 6: [[17.2, 'blind']] },
  plain: [['A', 0, null, -0.8, 4.4, 0, 0x9a6a52], ['B', 0, null, -0.8, 4.4, 0, 0x9a4a38], ['endS', 0, null, -0.8, 4.4, 0, 0xa09a90], ['endW', 0, null, -0.8, 4.4, 0, 0xa09a90]],
  panes: [
    ['S', 1.2, 13.2, 5.5, 7, 0.1, BIG, OFFICE, 8, 1], ['S', 13.8, 26, 5.5, 7, 0.1, BIG, OFFICE, 8, 1], ['W', 1, 9.4, 5.5, 7, 0.1, BIG, OFFICE, 5, 1],
    ...upper.flatMap((y, k) => [['S', 1, 8.4, y + 0.95, y + 2.5, 0.04, BIG, OFFICE, 6, k + 2], ['S', 9.6, 17, y + 0.95, y + 2.5, 0.04, BIG, OFFICE, 6, k + 2], ['S', 18.2, 25.8, y + 0.95, y + 2.5, 0.04, BIG, OFFICE, 6, k + 2], ['W', 1, 5.4, y + 0.95, y + 2.5, 0.04, BIG, OFFICE, 3, k + 2]]),
    ['A', 0.6, 3, 0, 2.7, 0.05, SHOP, SMALL], ['A', 3.4, 7.4, 0, 2.6, 0.05, BIG, SMALL, 2], ['A', 7.8, 12.2, 0, 2.6, 0.05, BIG, MARKET, 2], ['A', 13, 17, 0, 2.8, 0.05, BIG, CLOTHES, 2], ['A', 18, 23.5, 0, 2.8, 0.05, BIG, SMALL, 2], ['B', 1, 5, 0, 2.8, 0.05, BIG, SMALL, 2], ['B', 6, 9.8, 0, 2.8, 0.05, BIG, MARKET, 2],
  ],
  boxes: [
    ['S', 0, 26.87, 4.4, 7.4, 0, 0.06, GREY], ['W', 0, 17.2, 4.4, 7.4, 0, 0.06, GREY], ['K', 0, 3.35, 4.41, 5.4, 0, 0.05, GREY], ['J', 0, 2.54, 4.41, 5.4, 0, 0.05, GREY],
    ...upper.flatMap((y) => [['S', 0, 26.87, y - 0.05, y + 0.05, 0, 0.1, 0xb9b5aa], ['W', 0, 17.2, y - 0.05, y + 0.05, 0, 0.1, 0xb9b5aa]]),
    ...[0.02, 5.6, 11.2, 16.8, 22.2, 26.2].flatMap((u) => pile('S', u)), ...[0.05, 4, 8.2, 12.4, 16.55].flatMap((u) => pile('W', u, 0.62)),
    ['A', 0, 0.5, -0.8, 4.4, 0, 0.2, 0xa88a74], ['W', 15.7, 16.4, 0.7, 1.75, -0.55, -0.1, 0xe2c21e], ['W', 15.95, 16.15, 0, 0.7, -0.4, -0.2, 0x8a8a86], ['S', 0.75, 1.7, 0, 1.75, -0.55, -0.05, 0x3a5a9a],
    ...[[4, 8], [12.6, 14], [21, 11], [17.4, 17], [8.6, 20]].map(([u, y]) => ['S', u, u + 0.8, y, y + 0.55, 0.06, 0.45, 0xd0cdc5]), ['B', 11.1, 12, 3.6, 4.2, 0.08, 0.45, 0xd4d1c9],
  ],
  floors: [['S', [[0, 0], [26.87, 0], [26.87, -3.35], [0, -3.35]], 4.38, false, 0xaaa59b], ['W', [[0, 0], [17.2, 0], [16.96, -4.45], [0, -4.45]], 4.35, false, 0xaaa59b]],
  cloths: [['W', 12.9, 16.6, 4.4, 0.9, 0.7, 0x2467c4], ['W', 8.7, 12.5, 4.4, 0.9, 0.7, 0x2467c4], ['J', 0.1, 2.45, 4.4, 0.7, 0.6, 0x2560b4], ['S', 6.3, 14, 4.45, 0.7, 1, 0x2f8f80]],
  boards: [['B', 10.4, 16.9, 0, 4.3, 0.05, 'sm redfood', 0.3], ['A', 0.55, 3.1, 2.85, 4.1, 0.08, 'sm coral', 0.2], ['A', 3.3, 7.5, 2.75, 4.3, 0.08, 'sm egypt', 0.2], ['A', 7.6, 12.4, 2.75, 4.3, 0.08, 'sm nile', 0.2]],
  pictures: { 'sm redfood': [340, 225, redfood], 'sm egypt': [270, 100, egypt], 'sm nile': [270, 88, nile], 'sm coral': [130, 64, (g, w, h) => { ground(g, w, h, '#b8402c'), box(g, '#e9d9c8', 14, 18, 100, 8), box(g, '#e9d9c8', 28, 36, 72, 6); }] },
  glows: [['B', 13.6, 1.4, 4, 3, 2.2, 1.2], ['A', 6, 1.4, 4, 2.6, 2.2, 1.1]],
  street: [3, 5.5, 8, 10.5, 13].map((u) => ['bollard', 'S', u, 1.3]),
};

function pakasia(g, w, h) { ground(g, w, h, '#a8508c'), says(g, 'PAK ASIA', w * 0.3, h * 0.2, w * 0.46, 'plain', h * 0.24, '#f0e4ec', 800), says(g, 'MOBILE SERVICE', w * 0.76, h * 0.2, w * 0.42, 'plain', h * 0.15, '#f0e4ec'), box(g, '#d8bccf', 0, h * 0.4, w, h * 0.42); for (let k = 0; k < 4; k++) box(g, ['#5a6a8a', '#8a9ab0', '#4a4a5a', '#9a8a9a'][k], w * (0.06 + 0.24 * k), h * 0.46, w * 0.17, h * 0.28); }
function gadgets(g, w, h) { ground(g, w, h, '#3a3834'), box(g, '#14171a', w * 0.05, h * 0.05, w * 0.36, h * 0.95), box(g, '#c9c6be', w * 0.42, 0, w * 0.05, h), box(g, '#252c30', w * 0.5, h * 0.05, w * 0.46, h * 0.95), heap(g, w * 0.52, h * 0.08, w * 0.42, h * 0.6, ['#d8d4c4', '#c9a03a', '#4f8fc0', '#a8382f'], 50, 11, 8), box(g, '#a3262c', w * 0.62, h * 0.72, w * 0.26, h * 0.16); }
function red(g, w, h) { slats(g, 0, 0, w, h, '#3a3634', '#24211f', 7), (g.lineWidth = w * 0.12), (g.strokeStyle = '#8f2f2a'), g.beginPath(), g.ellipse(w * 0.5, h * 0.2, w * 0.33, h * 0.11, 0, 0, 7), g.stroke(), g.beginPath(), g.moveTo(w * 0.12, h * 0.42), g.lineTo(w * 0.88, h * 0.42), g.moveTo(w * 0.5, h * 0.42), g.lineTo(w * 0.5, h * 0.62), g.moveTo(w * 0.12, h * 0.68), g.lineTo(w * 0.5, h * 0.94), g.lineTo(w * 0.88, h * 0.68), g.stroke(); }
function jianan(g, w, h) {
  ground(g, w, h, '#d9d6cc'), says(g, 'ΕΜΠΟΡΙΚΟ ΚΑΤΑΣΤΗΜΑ', w * 0.5, h * 0.08, w * 0.88, 'plain', h * 0.05, '#4a8a5a'), says(g, 'JIA NAN', w * 0.5, h * 0.155, w * 0.5, 'plain', h * 0.08, '#b32f34', 800), says(g, 'ΠΩΛΗΣΗ ΕΝΔΥΜΑΤΩΝ ΧΟΝΔΡΙΚΗ - ΛΙΑΝΙΚΗ', w * 0.5, h * 0.235, w * 0.92, 'plain', h * 0.045, '#2f3a6a');
  box(g, '#2a2c2c', w * 0.05, h * 0.31, w * 0.9, h * 0.69), box(g, '#4a5050', w * 0.38, h * 0.34, w * 0.54, h * 0.4), heap(g, w * 0.39, h * 0.38, w * 0.5, h * 0.32, ['#c9b684', '#a85a4a', '#5a8a9a', '#d8d4c4'], 30, 16, 9), box(g, '#b5b3ac', w * 0.38, h * 0.74, w * 0.54, h * 0.26), box(g, '#d8d8d0', w * 0.05, h * 0.31, w * 0.02, h * 0.69);
}
function shoes(g, w, h) { // 7.7 m wide, 5.6 high: the grooved band above, two black-framed windows under it
  ground(g, w, h, '#1b1718'), slats(g, 0, 0, w, h * 0.34, '#4a4a4c', '#2f2f31', 5), box(g, '#e9b41f', w * 0.06, h * 0.04, w * 0.32, h * 0.23), (g.strokeStyle = '#4a3a6a'), (g.lineWidth = 6), g.beginPath(), g.moveTo(w * 0.16, h * 0.24), g.lineTo(w * 0.22, h * 0.16), g.lineTo(w * 0.29, h * 0.22), g.moveTo(w * 0.22, h * 0.16), g.lineTo(w * 0.23, h * 0.09), g.lineTo(w * 0.3, h * 0.12), g.moveTo(w * 0.23, h * 0.09), g.lineTo(w * 0.16, h * 0.13), g.stroke(), disc(g, '#4a3a6a', w * 0.24, h * 0.065, 5);
  says(g, '进出口公司', w * 0.7, h * 0.1, w * 0.42, 'plain', h * 0.1, '#f2d32a', 800), says(g, 'IMPORT - EXPORT', w * 0.7, h * 0.2, w * 0.46, 'plain', h * 0.05, '#f2d32a', 800), says(g, 'ΥΠΟΔΗΜΑΤΑ ΧΟΝΔΡΙΚΗ ΛΙΑΝΙΚΗ', w * 0.7, h * 0.28, w * 0.48, 'plain', h * 0.045, '#f2d32a', 800);
  box(g, '#c9c9c6', w * 0.07, h * 0.4, w * 0.36, h * 0.58), box(g, '#4d5558', w * 0.08, h * 0.41, w * 0.34, h * 0.56), box(g, '#b9c0c0', w * 0.09, h * 0.52, w * 0.1, h * 0.36), heap(g, w * 0.28, h * 0.52, w * 0.13, h * 0.34, ['#d8d8d4', '#a3302c', '#6a7a8a'], 30, 21, 8), box(g, '#a3302c', w * 0.1, h * 0.88, w * 0.14, h * 0.07);
  box(g, '#c9c9c6', w * 0.53, h * 0.4, w * 0.37, h * 0.58), box(g, '#231c1d', w * 0.54, h * 0.41, w * 0.35, h * 0.56), box(g, '#6a2a24', w * 0.54, h * 0.87, w * 0.35, h * 0.1); (g.strokeStyle = '#d8d8d2'), (g.lineWidth = 4); for (const [x, y] of [[0.56, 0.72], [0.62, 0.72], [0.69, 0.64], [0.75, 0.64], [0.81, 0.56], [0.81, 0.72], [0.69, 0.8]]) g.strokeRect(w * x, h * y, w * 0.055, h * 0.075);
}
const ASH = 0xb3aca0, four = [2, 3, 4].map((k) => 7.4 + 3.1 * k);
const hole = [1, 2, 3, 4, 5].map((s) => 7.4 + 3.1 * (s - 1));
const ashen = {
  name: 'sofokleous-menandrou ashen', at: AT, seed: 31085, levels: 6, gf: 7.4, fh: 3.1, back: 0, first: 9, sun: false, paint: ASH, slab: [0.2, 0xa8a196], worn: 0.35,
  ring: [[13.4, 21, 0], [24.7, 24.8, 0], [24.1, 28.4, 0], [19.6, 41.2, 1], [-4.3, 33.8, 1], [-0.5, 16.8, 0]],
  frames: { S: { wall: 3 }, W: { wall: 4 } },
  storeys: { 0: [[11.92, 'blind', { worn: 0.5 }]], 3: [[25.02, 'blind']], 4: [[17.36, 'blind']], 5: [[14.52, 'blind', { worn: 0.5 }]] },
  plain: [['W', 0, null, -0.8, 7.4, 0, 0xa39d93, 0.6], ['S', 0, null, -0.8, 7.4, 0, 0xa39d93, 0.5]],
  panes: [
    ...hole.flatMap((y, s) => [...[1.3, 6.7, 10.5, 14.6].map((u) => ['W', u, u + 1.5, y + 0.8, y + 2.5, 0.04, BIG, OFFICE, 2, s + 1]), ['S', 1.5, 3, y + 0.8, y + 2.5, 0.04, BIG, OFFICE, 2, s + 1], ['S', 6, 7.5, y + 0.8, y + 2.5, 0.04, BIG, OFFICE, 2, s + 1], ['S', 11, 12.5, y + 0.8, y + 2.5, 0.04, BIG, OFFICE, 2, s + 1], ['S', 16, 17.5, y + 0.8, y + 2.5, 0.04, BIG, OFFICE, 2, s + 1]]),
    ['W', 0.4, 4.4, 5.9, 7, 0.04, BIG, 0, 3, 0], ['W', 5.6, 9.2, 5.9, 7, 0.04, BIG, 0, 3, 0],
  ],
  boxes: [
    ['W', 0, 17.36, 7.2, 7.5, 0, 0.4, 0xb9b2a6], ['S', 0, 25, 7.21, 7.49, 0, 0.35, 0xb9b2a6], ['W', 0, 9.6, 5.45, 5.8, 0, 0.15, 0x9a948a], ['W', 5.2, 5.6, -0.8, 7.2, 0, 0.15, 0xb0aaa0], ['W', 9.2, 9.6, -0.8, 7.2, 0, 0.15, 0xb0aaa0],
    ...four.flatMap((y) => [['W', 5.5, 13.3, y - 0.2, y + 0.02, 0, 1, 0xa8a196], ['W', 5.6, 13.2, y + 0.02, y + 0.85, 0.88, 0.98, ASH]]), ...[5.5, 9.3, 13.15].map((u) => ['W', u, u + 0.15, 10.3, 22.9, 0, 0.99, ASH]), ['W', 5.5, 13.3, 22.7, 22.95, 0, 1, 0xa8a196],
    ['W', 3.8, 5.2, 2.6, 3, 0, 0.25, 0x7d7a80], ['W', 3.8, 5.2, 3, 5.4, 0, 0.06, 0x6f6b66], ['W', 9.65, 17.36, 0, 5.6, 0, 0.1, 0x1b1718], ['S', 0, 10, 3.6, 5.6, 0, 0.1, 0x4a4a4c], ['S', 0, 1.2, 0, 3.6, 0, 0.1, 0x1b1718], ['S', 1.2, 10, 0, 0.5, 0, 0.08, 0x2a2627],
  ],
  cloths: [['W', 0, 3.8, 3.3, 1.5, 0.6, 0x2a5aa8]],
  boards: [['W', 0.2, 3.7, 3.4, 5, 0.12, 'sm pak', 0.1], ['W', 0.1, 3.75, 0, 2.9, 0.05, 'sm gadgets', 0.18], ['W', 3.85, 5.15, 0, 2.58, 0.05, 'sm red'], ['W', 5.65, 9.15, 0, 4.4, 0.08, 'sm jianan', 0.15], ['W', 9.67, 17.34, 0, 5.58, 0.13, 'sm shoes', 0.2], ['W', 3.85, 5.15, 3.2, 5, 0.09, 'sm scrawl'], ['S', 1.3, 5.4, 0.5, 3.55, 0.11, 'sm lattice'], ['S', 5.8, 9.9, 0.5, 3.55, 0.11, 'sm lattice'], ['S', 0.9, 4, 3.75, 5.45, 0.13, 'sm runner', 0.2]],
  pictures: { 'sm pak': [230, 105, pakasia], 'sm gadgets': [200, 160, gadgets], 'sm red': [90, 180, red], 'sm jianan': [270, 330, jianan], 'sm shoes': [440, 320, shoes],
    'sm scrawl': [80, 110, (g, w, h) => { ground(g, w, h, '#6f6b66'), scrawl(g, 8, 12, 62, 50, '#9a3a3c', 5, 4), scrawl(g, 14, 60, 50, 34, '#c9c5bc', 11, 3); }], 'sm lattice': [140, 104, (g, w, h) => { ground(g, w, h, '#a89a9c'), (g.strokeStyle = '#6a5a5e'), (g.lineWidth = 1.5), g.beginPath(); for (let x = -h; x < w; x += 8) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(); }],
    'sm runner': [140, 78, (g, w, h) => { ground(g, w, h, '#e9b41f'), (g.strokeStyle = '#4a3a6a'), (g.lineWidth = 6), g.beginPath(), g.moveTo(40, 68), g.lineTo(66, 46), g.lineTo(90, 62), g.moveTo(66, 46), g.lineTo(70, 24), g.lineTo(96, 32), g.moveTo(70, 24), g.lineTo(46, 36), g.stroke(), disc(g, '#4a3a6a', 74, 14, 6); }] },
  glows: [['W', 13.5, 1.4, 4, 3, 2.4, 1.2], ['W', 7.4, 1.2, 2.6, 2, 2, 1]],
  street: [['bollard', 'W', 2, 1.4], ['bollard', 'W', 6, 1.4], ['bollard', 'W', 8, 1.4]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '14_24': { 31084: shed, 6344: office, 5021: flats, 3521: white, 31085: ashen, 31083: grey } };
