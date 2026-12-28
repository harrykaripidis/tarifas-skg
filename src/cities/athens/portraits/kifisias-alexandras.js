// The corner of Κηφισίας, Αλεξάνδρας and Φειδιππίδου, measured on panoramas of 2021 and 2022 (Mapillary 202315742136398, 556408619397794, 758334825197947, 1024070831850182, 256296713376380,
// 1653592494991902, 321808443345640, 3108988239315010, 696448654691835, 1498280023902614, 1853484744845112) that tools/fronts-flat.py straightened. See src/world/portrait.js for what the numbers are.
import { BIG, CAFE, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [2336, -1217];
/** More layers of the wall shader: a strip of office windows, doors to a balcony, a window with its blind down. */
const STRIP = 6, DOORS = 3, BLIND = 1;
const row = (n, of) => Array.from({ length: n }, (_, k) => of(k)).flat();
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

// --- east: the National Bank on its pillars, four galleries over each other ---
const PALE = 0xcfcabb, STEEL = 0x3f434f, PILLAR = 0x9fa39a, SOFFIT = 0x8d8c85;
const slab = (y0, y1, out, path) => ({ path, col: PALE, profile: [[0, y0], [out, y0], [out, y1], [0, y1]] });
const pane = (y0, y1, out, path) => ({ path, col: STEEL, profile: [[out, y0], [out, y1], [out - 0.06, y1], [out - 0.06, y0]] });
const ROUND = [['A', 0], ['A'], ['B'], ['C']], SHORT = [['A', 0], ['A'], ['B'], ['C', 28.4]];
function marble(g, w, h) {
  ground(g, w, h, '#1d1f1f'); const r = dice(5);
  for (let k = 0; k < 46; k++) { g.strokeStyle = `rgba(190,196,190,${0.08 + 0.22 * r()})`, g.lineWidth = 0.5 + r(); let x = w * r(), y = h * r(); g.beginPath(), g.moveTo(x, y); for (let q = 0; q < 4; q++) g.lineTo((x += 16 * r()), (y += 34 * (r() - 0.3))); g.stroke(); }
  g.strokeStyle = 'rgba(0,0,0,.6)', g.lineWidth = 1.5; for (let k = 1; k < 5; k++) g.strokeRect(0, (h * k) / 5, w, 0.1), g.strokeRect((w * k) / 5, 0, 0.1, h);
  says(g, 'ΕΘΝΙΚΗ ΤΡΑΠΕΖΑ', w * 0.52, h * 0.17, w * 0.8, 'didot', 35, '#8d7044'), says(g, 'ΤΗΣ ΕΛΛΑΔΟΣ', w * 0.52, h * 0.255, w * 0.62, 'didot', 35, '#8d7044');
}
function tiles(g, w, h) {
  ground(g, w, h, '#dddcd6'), (g.strokeStyle = 'rgba(120,118,110,.55)'), (g.lineWidth = 1);
  for (let y = 0; y < h; y += 26) g.strokeRect(-2, y, w + 4, 26); for (let x = 0; x < w; x += 26) g.strokeRect(x, -2, 26, h + 4);
}
/** Upright slats before the windows of the mezzanine. */
function slats(g, w, h) { ground(g, w, h, '#17181a'); for (let x = 1; x < w; x += 7) (g.fillStyle = '#4b4a47'), g.fillRect(x, 0, 3, h), (g.fillStyle = '#6b6a65'), g.fillRect(x, 0, 1, h); }
function shutters(g, w, h) { ground(g, w, h, '#25272a'), (g.fillStyle = '#34373a'); for (let y = 0; y < h; y += 5) g.fillRect(0, y, w, 2); (g.fillStyle = '#17181a'), g.fillRect(0, 0, 6, h), g.fillRect(w - 6, 0, 6, h); }
function scrawl(seed, col) { return (g, w, h) => { ground(g, w, h, '#9fa39a'); const r = dice(seed); g.strokeStyle = col, g.lineWidth = 3, g.lineCap = 'round', g.lineJoin = 'round', g.beginPath(), g.moveTo(w * 0.3, h * 0.2); for (let k = 0; k < 9; k++) g.quadraticCurveTo(w * (0.1 + 0.8 * r()), h * (0.1 + 0.09 * k), w * (0.15 + 0.7 * r()), h * (0.15 + 0.08 * k)); g.stroke(); }; }
const floorE = (k) => 8.2 + 3.28 * (k - 1);
const bank = {
  name: 'kifisias-alexandras-ethniki', at: AT, seed: 13632, levels: 6, gf: 8.2, fh: 3.28, back: 0, first: 9, paint: 0xa9a598,
  // the walls stand 1.5 m behind the edge of the galleries, which is what the map has
  ring: [[41.3, -10.7, 2], [43, -17.5, 2], [50.8, -16.9, 2], [51, -18.8, 2], [56.5, -18, 0], [51.68, 0.35, 1], [22.14, -7.3, 1], [21.88, -9.07, 1], [26.93, -15.31, 0]],
  frames: { C: { wall: 5 }, B: { wall: 6 }, A: { wall: 7 }, tile: { wall: 7, from: [0.1, 1.2], to: [2.6, -2.2] }, glass: { wall: 7, from: [2.6, -2.2], to: [5.64, -3.19] }, black: { wall: 5, from: [3.2, -2.5], to: [8, -2.5] }, end: { wall: 5, from: [8, -2.5], to: [8, -3.5] }, dark: { wall: 5, from: [8, -3.5], to: [30.4, -3.5] }, lounge: { wall: 5, from: [8, -3.5], to: [8, 1.5] } },
  storeys: { 5: [[30.58, 'blind']], 6: [[1.79, 'blind']], 7: [[8.03, 'blind']] },
  plain: [['tile', 0, null, -0.8, 7.5, 0, 0xdddcd6], ['glass', 0, null, -0.8, 7.5, 0, 0x33363a], ['black', 0, null, -0.8, 7.5, 0, 0x1d1f1f], ['end', 0, null, -0.8, 3.6, 0, 0x1d1f1f], ['dark', 0, null, -0.8, 3.6, 0, 0x2a2c2f], ['lounge', 0, null, 3.6, 7.5, 0, 0x8b8d88], ['C', 8, null, 3.6, 8.2, 0.02, 0x3a3c3e]],
  panes: [
    ['glass', 0.15, 3.05, 0.1, 4.9, 0.04, BIG, OFFICE], ['glass', 0.15, 3.05, 4.9, 7.3, 0.04, BIG, OFFICE], ['lounge', 0.2, 4.7, 4.8, 7.2, 0.04, BIG, OFFICE, 2],
    ...row(4, (k) => [['A', 0, 8.03, floorE(k + 2), floorE(k + 3), 0.03, STRIP, 0, 3, k + 2], ['B', 0, 1.79, floorE(k + 2), floorE(k + 3), 0.03, STRIP, 0, 1, k + 2], ['C', 0, 30.5, floorE(k + 2), floorE(k + 3), 0.03, STRIP, 0, 9, k + 2]]),
    ['A', 0.6, 2.7, 8.3, 11.4, 0.03, STRIP, 0, 1, 1], ['A', 3.4, 7.7, 8.3, 11.4, 0.03, STRIP, 0, 1, 1], ...row(4, (k) => [['C', 3.4 + 6.4 * k, 7.6 + 6.4 * k, 8.3, 11.4, 0.03, WINDOW, 0, 2, 1]]),
  ],
  boxes: [
    ...[0.2, 7.9, 14.1, 21, 27.6].map((u) => ['C', u, u + 0.95, -0.8, u < 8 ? 7.45 : 3.6, 0.35, 1.2, PILLAR]), ['A', 3.7, 4.6, -0.8, 7.45, 0.4, 1.2, PILLAR],
    ...[[8.3, 15.2], [15.5, 22.4], [22.7, 29.4]].flatMap(([a, z]) => [['C', a, z, 3.6, 4.75, 0, 1.62, 0xb5b2a6], ['C', a + 0.05, z - 0.05, 4.75, 7.3, 0, 1.5, 0x232427]]),
    // the posts between the galleries
    ...row(9, (k) => [['C', 0.1 + 3.4 * k, 0.17 + 3.4 * k, 11.5, 24, 1.36, 1.43, STEEL]]), ['A', 0.02, 0.09, 11.5, 24, 1.36, 1.43, STEEL], ['A', 4.3, 4.37, 11.5, 24, 1.36, 1.43, STEEL], ['C', 30.4, 30.47, 11.5, 24, 1.36, 1.43, STEEL],
    ['A', 0.02, 0.3, -0.8, 11, 0.9, 1.45, 0xdddcd6],
  ],
  floors: [['A', [[0, 1.45], [8.03, 1.45], [8.03, -4], [0, -4]], 7.44, false, SOFFIT], ['C', [[-0.6, 1.45], [8.1, 1.45], [8.1, -8.5], [-0.6, -8.5]], 7.42, false, SOFFIT], ['C', [[8, 1.55], [30.4, 1.55], [30.4, -3.6], [8, -3.6]], 3.58, false, 0xa9a69c]],
  sweeps: [slab(7.45, 8.2, 1.45, SHORT), pane(8.2, 8.95, 1.38, SHORT), ...row(4, (k) => [slab(floorE(k + 2) - 0.75, floorE(k + 2), 1.5, ROUND), pane(floorE(k + 2), floorE(k + 2) + 0.85, 1.42, ROUND)]), slab(23.9, 24.75, 1.5, ROUND)],
  boards: [
    ['black', 0.02, 4.78, -0.1, 7.4, 0.03, 'marble', 0.1], ['tile', 0.02, 4.2, -0.1, 7.4, 0.03, 'tiles'],
    ...[[8.35, 15.15], [15.55, 22.35], [22.75, 29.35]].map(([a, z]) => ['C', a, z, 4.77, 7.28, 1.53, 'slats']), ...row(6, (k) => [['dark', 0.2 + 3.7 * k, 3.7 + 3.7 * k, 0, 3.2, 0.04, 'shutters']]),
    ['C', 7.95, 8.8, 0.5, 2.6, 1.23, 'tag'], ['C', 21.05, 21.9, 0.7, 2, 1.23, 'mark'], ['C', 0.3, 1, 2.5, 3.1, 1.23, 'street'],
  ],
  pictures: { marble: [360, 545, marble], tiles: [210, 380, tiles], slats: [340, 120, slats], shutters: [180, 160, shutters], tag: [90, 220, scrawl(11, '#4f9c80')], mark: [90, 140, scrawl(29, '#24262a')], street: plate(120, 100, '#2b4a97', [['ΟΔΟΣ', 0.24, 'plain', 18, '#fff'], ['ΦΕΙΔΙΠΠΙΔΟΥ', 0.62, 'plain', 20, '#fff']]) },
  glows: [['glass', 1.5, 1.4, 3, 2.6, 2.5, 2.2]],
};

// --- south: the offices behind a grid of concrete, WIND under them ---
const GREY = 0x8b8f81, FIN = 0x7c8274, WOOD = 0xd2b588;
const gridRow = (k) => 7.4 + 3.3 * k;
function grid(f, a, z, columns, rows) {
  const step = (z - a) / columns, top = gridRow(rows - 1) + 1.65;
  return [
    ...row(columns + 1, (k) => [[f, a + step * k - 0.06, a + step * k + 0.06, 7.3, top, 0, 0.7, FIN]]),
    ...row(rows, (k) => [[f, a, z, gridRow(k) - 0.1, gridRow(k), 0, 0.68, FIN], [f, a, z, gridRow(k) + 1.62, gridRow(k) + 1.74, 0, 0.68, FIN], ...(k < rows - 1 ? [[f, a, z, gridRow(k) + 1.74, gridRow(k) + 2.85, 0, 0.14, WOOD]] : [])]),
  ];
}
function windMark(g, x, y, r) {
  says(g, 'WIND', x, y + r * 0.5, r * 3, 'plain', r * 0.95, '#2f7fae');
  g.strokeStyle = '#c63a34', g.lineWidth = r * 0.17, g.lineCap = 'round', g.lineJoin = 'round', g.beginPath(), g.moveTo(x - r * 0.8, y - r * 0.55), g.quadraticCurveTo(x - r * 0.4, y - r * 0.05, x - r * 0.05, y - r * 0.4), g.quadraticCurveTo(x + r * 0.3, y, x + r * 0.95, y - r * 0.75), g.stroke();
}
/** The blue strip over the windows, dots thinning out to where the white begins. */
function windStrip(g, w, h) {
  ground(g, w, h, '#1f93bd'), (g.fillStyle = 'rgba(214,236,244,.85)');
  for (let x = w * 0.62; x < w; x += 9) for (let y = 6; y < h; y += 9) { const t = (x / w - 0.62) / 0.38; g.beginPath(), g.arc(x, y, 0.6 + 2.6 * t, 0, 7), g.fill(); }
  says(g, 'www.wind.gr', w * 0.07, h * 0.82, w * 0.12, 'plain', 13, '#e8f4f8');
}
/** White, with the edge of a large circle, and dots on the glass inside it. */
function windSide(g, w, h) {
  ground(g, w, h, '#dfe2e4'), g.save(), g.beginPath(), g.ellipse(-w * 0.35, h * 0.62, w * 0.9, h * 0.6, 0, 0, 7), g.clip(), ground(g, w, h, '#23282d'), (g.fillStyle = '#1f93bd'), g.fillRect(0, 0, w, h * 0.21), (g.fillStyle = 'rgba(225,232,236,.75)');
  for (let x = 4; x < w; x += 8) for (let y = 4; y < h; y += 8) g.beginPath(), g.arc(x, y, 0.5 + 2.6 * (x / w), 0, 7), g.fill();
  g.restore(), (g.strokeStyle = '#8f2a2c'), (g.lineWidth = 3), g.beginPath(), g.ellipse(-w * 0.35, h * 0.62, w * 0.9, h * 0.6, 0, -1.2, 1.2), g.stroke(), windMark(g, w * 0.66, h * 0.1, h * 0.055);
}
function arag(g, w, h) {
  ground(g, w, h, '#33352f'), (g.fillStyle = '#d9b43a'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.48, h * 0.47, 0, 0, 7), g.fill(), (g.fillStyle = '#26261f'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.42, h * 0.38, 0, 0, 7), g.fill();
  says(g, 'ARAG', w / 2, h * 0.53, w * 0.68, 'plain', h * 0.44, '#e3c04a');
}
const panesOf = (n) => (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#5d7287'), f.addColorStop(0.5, '#2f3c49'), f.addColorStop(1, '#46586a'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = '#2a2d2b'); for (let k = 0; k <= n; k++) g.fillRect((w * k) / n - 2, 0, 4, h); g.fillRect(0, 0, w, 3), g.fillRect(0, h - 3, w, 3); };
const offices = {
  name: 'kifisias-alexandras-wind', at: AT, seed: 13581, levels: 6, gf: 6.7, fh: 3.3, back: 0, first: 9, paint: GREY,
  // the glass is 0.7 m behind the edge of the grid
  ring: [[35.5, 40.8, 2], [34.2, 40.4, 0], [4.91, 24.04, 1], [9.43, 16.23, 1], [38.85, 24.99, 0]],
  frames: { K: { wall: 2 }, F: { wall: 3 }, shop: { wall: 3, from: [0, -3.09], to: [31.95, -3.09] } },
  storeys: { 2: [[9.02, 'blind']], 3: [[30.7, 'blind']] },
  plain: [['shop', 0, null, -0.8, 5.7, 0, 0x4a4b48], ['K', 3.3, 9.02, -0.8, 5.7, 0.5, 0xb4b8ba]],
  panes: [
    ...row(5, (k) => [['K', 0.35, 8.55, gridRow(k), gridRow(k) + 2.05, 0.03, STRIP, 0, 2, k + 1]]), ...row(4, (k) => [['F', 0, 26.6, gridRow(k), gridRow(k) + 2.05, 0.03, STRIP, 0, 7, k + 1]]), ['F', 0.3, 13, 20.1, 22, 0.03, STRIP, 0, 5, 5],
    ['K', 3.5, 5.75, 0.35, 3.65, 0.55, BIG, SMALL, 1], ['K', 5.8, 7, 0.35, 3.65, 0.55, SHOP, SMALL, 1], ['shop', 28.3, 31.8, 0.1, 3.65, 0.05, BIG, SMALL, 2], ['shop', 25, 28.1, 0.1, 3.65, 0.05, BIG, SMALL, 1],
    ['shop', 1, 3.8, 0.1, 3.2, 0.05, BIG, OFFICE], ['shop', 5, 11, 0.1, 3.2, 0.05, BIG, OFFICE, 2], ['shop', 15.6, 18, 0, 3.2, 0.05, DOOR],
  ],
  boxes: [
    ...grid('F', 0, 26.6, 20, 4), ...grid('K', 0.35, 8.55, 6, 5),
    // the bare corner, the beams over the arcade and the strips of planks
    ['F', 26.66, 31.36, 6.5, 22, 0, 0.7, GREY], ['K', -0.05, 0.3, 6.5, 22, 0, 0.68, GREY], ['K', 8.61, 9.02, 5.6, 22, 0, 0.7, GREY], ['F', -0.1, 26.6, 19.1, 20.1, 0, 0.6, GREY], ['F', 13.3, 26.66, 20.1, 22, 0, 0.66, GREY],
    ['F', -0.1, 31.36, 5.6, 6.5, 0, 0.72, GREY], ['K', -0.05, 8.61, 5.6, 6.5, 0, 0.7, GREY], ['F', -0.1, 26.66, 6.5, 7.28, 0, 0.55, WOOD], ['K', 0.3, 8.61, 6.5, 7.28, 0, 0.55, WOOD],
    // the frame that stands open along the edge of the roof
    ['F', 13.3, 31.36, 22.75, 23.15, 0.3, 0.72, GREY], ['K', -0.05, 9.02, 22.75, 23.15, 0.3, 0.7, GREY], ...row(5, (k) => [['K', 0.1 + 2.1 * k, 0.3 + 2.1 * k, 22, 22.75, 0.35, 0.65, GREY]]), ...row(6, (k) => [['F', 13.4 + 3.5 * k, 13.65 + 3.5 * k, 22, 22.75, 0.35, 0.65, GREY]]),
    ...[-0.1, 4, 11, 17.5, 24.3, 30.4].map((u) => ['F', u, u + 0.9, -0.8, 5.6, -0.25, 0.68, FIN]), ['K', 3.2, 3.5, -0.8, 5.6, 0.45, 0.62, 0xc3c7c9], ['K', 3.3, 9, -0.8, 0.33, 0.5, 0.62, 0xc9cbcb], ['K', 5.72, 5.84, 0.3, 3.7, 0.5, 0.62, 0xc3c7c9],
    ['F', 29.2, 29.35, 23.1, 23.6, 0.35, 0.45, 0x3a3c3a], ['F', 30.8, 30.95, 23.1, 23.6, 0.35, 0.45, 0x3a3c3a],
  ],
  floors: [['F', [[-0.1, 0.7], [31.4, 0.7], [31.9, -3.2], [-0.1, -3.2]], 5.58, false, 0x77796f], ['K', [[-0.1, 0.68], [9, 0.68], [9, -1], [-0.1, -1]], 5.55, false, 0x77796f]],
  boards: [
    ['K', 3.3, 6.95, 3.7, 4.8, 0.64, 'strip', 0.25], ['K', 6.95, 9.0, 0.35, 4.95, 0.64, 'side', 0.25], ['shop', 26.4, 31.9, 3.7, 4.8, 0.1, 'strip', 0.25], ['shop', 24.7, 26.4, 0.2, 4.8, 0.1, 'white', 0.2], ['shop', 19, 22.2, 0.1, 3.3, 0.08, 'blue', 0.2],
    ['shop', 5, 11, 3.3, 4.1, 0.08, 'euro', 0.3], ['shop', 12, 15, 0.4, 3.5, 0.06, 'cream'], ['F', 14.6, 16.9, 20.4, 21.6, 0.7, 'two'], ['F', 17.6, 24.2, 20.4, 21.6, 0.7, 'six'], ['F', 24.8, 26.5, 20.4, 21.6, 0.7, 'two'], ['F', 28.8, 31.3, 23.3, 25.1, 0.5, 'arag', 0.7],
  ],
  pictures: { strip: [430, 120, windStrip], side: [200, 450, windSide], white: [150, 400, (g, w, h) => (ground(g, w, h, '#dfe2e4'), windMark(g, w / 2, h * 0.12, h * 0.055))], blue: plate(220, 220, '#1f86b5', [['WIND', 0.5, 'plain', 54, '#dcecf3']]), euro: plate(500, 66, '#23273a', [['EUROBANK', 0.54, 'plain', 34, '#fff']]), cream: plate(60, 60, '#b39a78', []), two: [120, 64, panesOf(2)], six: [300, 56, panesOf(6)], arag: [200, 144, arag] },
  glows: [['K', 5, 1.8, 3.4, 1.8, 2.1, 2.4], ['shop', 28, 1.6, 3.4, 1.8, 2.1, 2.4]],
};

// --- Κηφισίας, beside the bank: everest under flats the colour of peach ---
const PEACH = 0xe3cbb4;
const everestWord = (back, col, size, at = [0.5]) => (g, w, h) => { ground(g, w, h, back); for (const x of at) says(g, 'everest', w * x, h * 0.52, w * 0.5, 'fat', size, col); };
function buy(g, w, h) {
  ground(g, w, h, '#d9d6cf'), (g.fillStyle = 'rgba(0,0,0,.12)'), g.fillRect(w * 0.5, 0, 2, h);
  says(g, 'BUY', w * 0.19, h * 0.38, w * 0.24, 'fat', h * 0.6, '#3d9dc4'), says(g, '2', w * 0.36, h * 0.36, w * 0.1, 'fat', h * 0.74, '#c22e3a'), says(g, 'GReece', w * 0.67, h * 0.38, w * 0.5, 'fat', h * 0.6, '#3d9dc4'), says(g, 'Greek Property Promotion', w * 0.66, h * 0.78, w * 0.52, 'plain', h * 0.16, '#4a4d5a');
  (g.fillStyle = '#b9b5ab'); for (let x = 0; x < w; x += 12) g.beginPath(), g.arc(x + 6, h, 6, Math.PI, 0), g.fill();
}
const everest = {
  name: 'kifisias-alexandras-everest', at: AT, seed: 13636, levels: 4, gf: 4.7, fh: 3.5, back: 0, first: 9, paint: PEACH,
  ring: [[26.42, -15.47, 1], [32.34, -22.95, 0], [38.3, -19.1, 2], [37.2, -12, 0]],
  frames: { E: { wall: 0 } }, storeys: { 0: [[9.54, 'blind']] },
  plain: [['E', 0, null, -0.8, 4.7, 0, 0x57534e]],
  panes: [['E', 0.35, 6.2, 0, 2.35, 0.05, BIG, CAFE, 3], ['E', 6.7, 8.1, 0, 2.6, 0.05, DOOR], ['E', 0.5, 4.8, 4.9, 8.1, 0.03, DOORS, 0, 2, 1], ['E', 0.3, 8.2, 11.9, 15, 0.03, BLIND, 0, 4, 3]],
  boxes: [
    ['E', 0, 8.6, 4.15, 5.25, 0, 1, PEACH], ['E', 5, 8.6, 5.25, 8.2, 0, 1, PEACH], ['E', 0, 8.6, 8, 9.05, 0, 1.02, PEACH], ['E', 0, 8.6, 11.35, 12.35, 0, 1.02, PEACH], ['E', 0, 8.6, 15, 16.1, 0, 1.02, PEACH], ['E', 8.65, 9.54, 4.7, 15.8, 0, 0.35, PEACH], ['E', 8.6, 9.54, -0.8, 4.7, 0, 0.35, 0x635f5a],
    ...[[0.5, 2.3], [3, 4.2], [5, 6.2], [6.8, 8.3]].map(([a, z]) => ['E', a, z, 8.6, 11, 0, 0.06, 0x7d4a40]), ['E', 0.1, 6.4, 3.05, 3.3, 0, 0.14, 0xa32026],
  ],
  cloths: [['E', -0.1, 8.7, 4.15, 2.1, 0.85, 0x46464a], ['E', 0.2, 8.3, 11.35, 1.4, 0.2, 0xd2cfc7, 1], ['E', 0.4, 8, 14.95, 1.3, 1, 0xd6cbbb, 0.6]],
  rails: [['E', 0.1, 5, 5.25, 0.55, 0.95, 'bars', 0x3d3e40], ['E', 0.1, 8.5, 9.05, 0.5, 0.95, 'bars', 0x3d3e40], ['E', 0.1, 8.5, 12.35, 0.35, 0.95, 'bars', 0x3d3e40]],
  boards: [['E', 0.3, 6.3, 2.4, 3.02, 0.13, 'sign', 0.4], ['E', -0.08, 8.68, 3.06, 3.3, 2.15, 'edge', 0.1], ['E', 0.2, 8.3, 9.75, 11.13, 2.45, 'buy', 0.05], ['E', 5.35, 8.3, 6.1, 7.75, 1.03, 'bay']],
  pictures: { sign: [600, 62, everestWord('#e8e5e0', '#c1272d', 46, [0.66])], edge: [700, 20, everestWord('#46464a', '#b3262c', 18, [0.12, 0.5, 0.88])], buy: [640, 110, buy], bay: [200, 112, panesOf(1)] },
  glows: [['E', 3.2, 1.6, 3.4, 2.6, 1.7, 1.1]],
};

// --- Κηφισίας, the next one: ΓΕΡΜΑΝΟΣ ---
const OCHRE = 0xc8c1ac;
function germanos(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#dadbe2'), f.addColorStop(0.55, '#c9cbdc'), f.addColorStop(1, '#4a55a5'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  g.strokeStyle = '#c4283a', g.lineWidth = h * 0.13; const x = w * 0.31, y = h * 0.46, r = h * 0.24;
  g.beginPath(), g.arc(x, y, r, 0.05, 1.72 * Math.PI), g.stroke(), g.beginPath(), g.moveTo(x - r * 0.1, y), g.lineTo(x + r * 1.35, y), g.stroke();
  says(g, 'ΓΕΡΜΑΝΟΣ', w * 0.6, h * 0.46, w * 0.4, 'plain', h * 0.44, '#2c2f63');
}
const down = (words) => (g, w, h) => { ground(g, w, h, '#d8c574'); [...words].forEach((c, k) => says(g, c, w / 2, (h * (k + 0.7)) / (words.length + 0.4), w, 'plain', 15, '#5a3a22')); };
const flats = {
  name: 'kifisias-alexandras-germanos', at: AT, seed: 13639, levels: 7, gf: 5.2, fh: 2.95, back: 1, first: 1, paint: OCHRE, slab: [0.4, 0xcac4b4],
  ring: [[31.5, -23.5, 1], [39.1, -34.8, 0], [50.9, -27.1, 2], [48.3, -22.9, 2], [45.8, -24.5, 2], [41.1, -17.3, 0]],
  frames: { G: { wall: 0 } }, storeys: { 0: [[3.3, 'blind'], [7.6, 'flats', { deep: 1.5 }], [11.9, 'flats', { deep: 1.5 }], [13.62, 'blind']] },
  plain: [['G', 0, 4.4, -0.8, 5.2, 0, 0xb8b09a], ['G', 4.4, null, -0.8, 5.2, 0, 0xe4e4e2]],
  panes: [['G', 1.6, 3.6, 0, 2.3, 0.04, DOOR], ['G', 5.1, 7, 0.1, 2.75, 0.04, SHOP, SMALL], ['G', 8, 12.7, 0.1, 2.75, 0.04, BIG, SMALL, 2], ...row(5, (k) => [['G', 0.6, 3, 5.2 + 2.95 * k, 8.15 + 2.95 * k, 0.03, k % 2 ? WINDOW : BLIND, 0, 1, k + 1]])],
  boxes: [
    ...row(5, (k) => [['G', 0.6, 3, 5.2 + 2.95 * k, 5.95 + 2.95 * k, 0, 0.05, 0xa7b2bd]]), ['G', 3.1, 3.4, 5.2, 19.95, 0, 0.35, OCHRE], ...row(5, (k) => [['G', 3.35, 11.85, 5.3 + 2.95 * k, 6.15 + 2.95 * k, 1.56, 1.62, 0xb9b7ad], ['G', 3.3, 11.9, 6.15 + 2.95 * k, 6.22 + 2.95 * k, 1.52, 1.65, 0xd5d2c6]]), ['G', 11.9, 12.2, 5.2, 19.95, 0, 0.35, OCHRE], ['G', 13.4, 13.62, 5.2, 19.95, 0, 0.2, OCHRE],
    ['G', 0.7, 4.1, 2.45, 2.6, 0, 0.5, 0xb8b09a], ['G', 1.5, 2.3, 2.62, 3.15, 0, 0.35, 0xd9d9d4], ['G', 4.8, 12.6, 3.15, 4.45, 0, 0.22, 0xcfd1da],
  ],
  boards: [['G', 4.8, 12.6, 3.15, 4.45, 0.24, 'germanos', 0.4], ['G', 0.55, 4.2, 4.35, 5.1, 0.1, 'gold', 0.1], ['G', 0.55, 1, 2.65, 4.35, 0.08, 'left'], ['G', 3.75, 4.2, 2.65, 4.35, 0.08, 'right'], ['G', 3.7, 6.6, 9.25, 10.95, 1.5, 'beauty'], ['G', 5.2, 6.9, 1.1, 2.2, 0.07, 'phone', 0.3]],
  pictures: { germanos: [640, 106, germanos], gold: plate(330, 68, '#d8c574', [['ΑΓΟΡΑ ΧΡΥΣΟΥ', 0.34, 'plain', 33, '#b8342c'], ['ΟΛΩΝ ΤΩΝ ΕΙΔΩΝ', 0.76, 'plain', 21, '#5a3a22']]), left: [40, 150, down('ΕΝΕΧΥΡΑ')], right: [40, 150, down('ΠΛΗΡΩΝΟΥΜΕ')], beauty: plate(260, 150, '#bdb3a0', [['ΑΔΥΝΑΤΙΣΜΑ', 0.17, 'plain', 27, '#8f8674'], ['ΑΙΣΘΗΤΙΚΗ', 0.39, 'plain', 27, '#8f8674'], ['ΚΥΤΤΑΡΙΤΙΔΑ', 0.61, 'plain', 27, '#8f8674'], ['ΑΠΟΤΡΙΧΩΣΗ', 0.83, 'plain', 27, '#8f8674']]), phone: plate(150, 96, '#2b3036', [['cosmote', 0.4, 'soft', 22, '#7fc04a'], ['TV', 0.72, 'plain', 20, '#e6e8ea']]) },
  glows: [['G', 9.5, 1.4, 3.2, 1.9, 2, 2.2]],
};

// --- Βασιλίσσης Σοφίας, beside the offices: Optima bank ---
const CHALK = 0xd8d8d3, PLUM = 0x2e2140;
function optimaSign(g, w, h) { ground(g, w, h, '#2e2140'), says(g, 'Optima', w * 0.33, h * 0.42, w * 0.2, 'round', h * 0.6, '#e2683f'), says(g, 'bank', w * 0.385, h * 0.8, w * 0.1, 'soft', h * 0.3, '#e2683f'); }
/** Slanting bars of colour on the lower part of the glass. */
const barsOn = (back, cols, high) => (g, w, h) => { const r = dice(17); ground(g, w, h, back); for (let x = -10, k = 0; x < w; x += 30, k++) g.save(), g.translate(x + 14, h), g.rotate(0.22 - 0.1 * r()), (g.fillStyle = cols[k % cols.length]), g.fillRect(0, -h * high * (0.6 + 0.4 * r()), 15, h * high * 1.2), g.restore(); };
const optima = {
  name: 'kifisias-alexandras-optima', at: AT, seed: 13575, levels: 6, gf: 4.1, fh: 3.15, back: 0, first: 1, paint: CHALK, slab: [0.2, 0xc9c9c4],
  ring: [[34.2, 40.4, 2], [23.9, 58.7, 2], [22.9, 58.1, 0], [14.4, 73.1, 2], [0.1, 65.1, 2], [-1.3, 67.8, 0], [-14.9, 60.2, 1], [-7.2, 46.6, 2], [11.3, 57, 1], [15.6, 49.3, 2], [-2.94, 38.94, 1], [5.26, 24.24, 0]],
  frames: { O: { wall: 10 } }, storeys: { 10: [[3.9, 'blind'], [8.05, 'flats', { deep: 1 }], [12.3, 'flats', { deep: 1 }], [16.83, 'blind']] },
  plain: [['O', 0, null, -0.8, 4.1, 0.9, CHALK]],
  panes: [['O', 4.75, 7.3, 0.05, 2.65, 0.95, BIG, OFFICE], ['O', 8.6, 12, 0.35, 2.75, 0.95, BIG, OFFICE], ['O', 12.7, 16.1, 0.35, 2.75, 0.95, BIG, OFFICE],
    ...row(5, (k) => [['O', 0.9, 3.4, 4.1 + 3.15 * k, 7.25 + 3.15 * k, 1.14, k === 4 ? WINDOW : BLIND, 0, 1, k + 1], ['O', 13.1, 15.6, 4.1 + 3.15 * k, 7.25 + 3.15 * k, 1.14, k === 1 ? WINDOW : BLIND, 0, 1, k + 1]])],
  boxes: [
    // the wings stand forward, so that the balconies lie between them
    ['O', 0, 3.9, 4.1, 19.85, 0, 1.1, CHALK], ['O', 12.3, 16.83, 4.1, 19.85, 0, 1.1, CHALK], ['O', 8, 8.2, 4.1, 19.85, 0, 1.12, CHALK], ['O', -0.1, 17.3, 19.85, 20.2, 0, 1.7, 0xc2beb4], ...row(5, (k) => [['O', 0, 3.9, 7.2 + 3.15 * k, 7.24 + 3.15 * k, 1.1, 1.12, 0xb5b5b0], ['O', 12.3, 16.83, 7.2 + 3.15 * k, 7.24 + 3.15 * k, 1.1, 1.12, 0xb5b5b0]]),
    ['O', 0.05, 16.8, 2.8, 4, 0.9, 1.25, PLUM], ...[[0.05, 0.5], [4.15, 4.6], [8.15, 8.55], [12.05, 12.6], [16.2, 16.8]].map(([a, z]) => ['O', a, z, -0.8, 2.8, 0.9, 1.1, 0xe4e4e0]),
  ],
  cloths: [['O', 4, 7.9, 9.95, 1.1, 0.35, 0x1d7a5e, 0.95], ['O', 4, 7.9, 13.1, 1.5, 0.95, 0x1c8a66, 0.95], ['O', 4, 7.9, 16.25, 1.1, 0.35, 0x1d7a5e, 0.95]],
  rails: [['O', 3, 16, 20.2, 0.9, 0.6, 'bars', 0x8f9296]],
  boards: [['O', 0.05, 16.8, 2.8, 4, 1.27, 'sign', 0.3], ['O', 0.55, 2.1, 0, 2.75, 0.94, 'shut'], ['O', 2.3, 4.1, 0, 2.75, 0.94, 'atm', 0.2], ['O', 7.35, 8.12, 0.05, 2.7, 0.96, 'edge', 0.1], ['O', 8.62, 11.98, 0.36, 1.1, 0.99, 'bars', 0.1], ['O', 12.72, 16.08, 0.36, 1.1, 0.99, 'bars', 0.1]],
  pictures: {
    sign: [700, 50, optimaSign], shut: [100, 180, (g, w, h) => { ground(g, w, h, '#a8a9a8'), (g.fillStyle = '#8b8c8b'); for (let y = 0; y < h; y += 6) g.fillRect(0, y, w, 2); }],
    atm: [150, 230, (g, w, h) => { barsOn('#2e2140', ['#d9703c'], 1.05)(g, w, h), (g.fillStyle = '#26282c'), g.fillRect(w * 0.28, h * 0.12, w * 0.5, h * 0.5), (g.fillStyle = '#7fa0b4'), g.fillRect(w * 0.36, h * 0.2, w * 0.34, h * 0.13), (g.fillStyle = '#c9cccd'), g.fillRect(w * 0.33, h * 0.4, w * 0.4, h * 0.08); }],
    edge: [70, 240, barsOn('#2e2140', ['#d9703c'], 0.3)], bars: [330, 72, barsOn('#1f2729', ['#58696b', '#3f4e50'], 0.95)],
  },
  glows: [['O', 6, 2.2, 3, 2.3, 1.8, 1.4], ['O', 13, 2.2, 3.2, 2.2, 1.9, 1.5]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '27_22': { 13632: bank, 13581: offices, 13636: everest, 13639: flats, 13575: optima } };
