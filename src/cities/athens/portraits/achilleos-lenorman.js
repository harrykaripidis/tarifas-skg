// Αχιλλέως with Λένορμαν and Κολοκυνθούς in Μεταξουργείο: the tyre shop, the old house in ochre and the flats over the café. Measured on Mapillary 130655772889963, 580621919732176, 120140320646916, 123005693685630,
// 2935570823405617, 1087381665179814, 1936020849933245, 772649870340995 and 3311138199107724 (April 2022). See src/world/portrait.js for what the numbers are.
import { BIG, CAFE, OFFICE, ground, plate, says } from './draw.js';

const AT = [-1354, -1045];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const disc = (g, col, x, y, r) => ((g.fillStyle = col), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill());

// ---- the tyre shop
const GREY = '#8f8b86', LIME = '#c3c447', BLUE = 0x2f3f86, YELLOW = 0xd8b437;
/** A rim: spokes on black. */
function rim(g, x, y, r, spokes, col = '#c9cdcf') {
  disc(g, '#15171a', x, y, r), (g.strokeStyle = col), (g.lineWidth = r * 0.14), g.beginPath(), g.arc(x, y, r * 0.86, 0, 7), g.stroke();
  (g.lineWidth = r * 0.17), g.beginPath();
  for (let k = 0; k < spokes; k++) { const a = (k / spokes) * 2 * Math.PI + r; g.moveTo(x, y), g.lineTo(x + Math.cos(a) * r * 0.84, y + Math.sin(a) * r * 0.84); }
  g.stroke(), disc(g, col, x, y, r * 0.2);
}
const winged = (g, x, y, s, col) => { (g.fillStyle = col), g.beginPath(), g.moveTo(x - s, y - s * 0.75), g.lineTo(x + s * 0.55, y - s * 0.8), g.arc(x + s * 0.1, y, s * 0.8, -1, 1.7), g.lineTo(x - s * 0.55, y - s * 0.1), g.fill(), disc(g, '#c8262b', x + s * 0.12, y, s * 0.52), says(g, 'D', x + s * 0.12, y + 1, s, 'plain', s * 0.8, '#fff'); };
function dunlop(g, x, y, wide, size, col, edge) {
  g.save(), g.translate(x, y), g.transform(1, 0, -0.22, 1, 0, 0), (g.lineJoin = 'round');
  if (edge) (g.font = `900 ${size}px "Helvetica Neue", Arial, sans-serif`), (g.textAlign = 'center'), (g.textBaseline = 'middle'), (g.strokeStyle = edge), (g.lineWidth = size * 0.2), g.strokeText('DUNLOP', 0, 0, wide);
  says(g, 'DUNLOP', 0, 0, wide, 'plain', size, col, 900), g.restore();
}
function tasos(g, w, h) {
  ground(g, w, h, GREY); const m = w / 12.1, x = m * 5.15, foot = h * 0.61;
  // the bow of the logo, cut off straight below
  g.save(), g.beginPath(), g.rect(0, 0, w, foot), g.clip();
  g.fillStyle = LIME, g.beginPath(), g.ellipse(x, foot + m * 0.1, m * 2.95, m * 1.55, 0, 0, 7), g.fill(), (g.fillStyle = '#4f4b4c'), g.beginPath(), g.ellipse(x, foot + m * 0.1, m * 1.95, m * 0.92, 0, 0, 7), g.fill(), g.restore();
  // DUNLOP follows the bow, letter by letter
  g.lineJoin = 'round';
  [...'DUNLOP'].forEach((c, k) => { const a = (k - 2.5) * 0.155; g.save(), g.translate(x + m * 0.12 + Math.sin(a) * m * 3.3, h * 0.2 + (1 - Math.cos(a)) * m * 3.3), g.rotate(a), g.transform(1.25, 0, -0.25, 1, 0, 0), (g.font = `900 ${m * 0.56}px "Helvetica Neue", Arial, sans-serif`), (g.textAlign = 'center'), (g.textBaseline = 'middle'), (g.strokeStyle = '#e4e2dc'), (g.lineWidth = m * 0.13), g.strokeText(c, 0, 0), (g.fillStyle = '#3d4046'), g.fillText(c, 0, 0), g.restore(); });
  winged(g, x - m * 1.5, h * 0.27, m * 0.25, '#e4e2dc');
  box(g, '#e9e7e2', x - m * 0.72, h * 0.38, m * 1.5, 3), says(g, 'Τασος', x, h * 0.5, m * 1.7, 'plain', m * 0.6, '#f3f1ec', 800);
  g.save(), g.translate(x, h * 0.73), g.transform(1, 0, -0.12, 1, 0, 0), says(g, 'GOOD', -m * 0.8, 0, m * 1.4, 'plain', m * 0.44, '#e8d32c', 900), says(g, 'YEAR', m * 0.86, 0, m * 1.3, 'plain', m * 0.44, '#e8d32c', 900);
  (g.fillStyle = '#e8d32c'), g.beginPath(), g.moveTo(-m * 0.1, m * 0.3), g.lineTo(m * 0.02, -m * 0.2), g.lineTo(m * 0.32, -m * 0.34), g.lineTo(m * 0.2, -m * 0.08), g.lineTo(m * 0.06, m * 0.02), g.fill(), g.restore();
  says(g, 'ΕΛΑΣΤΙΚΑ AUTO MOTO', m * 3.7, h * 0.905, m * 3.4, 'plain', m * 0.33, '#d9d7d2', 500), says(g, 'ΖΑΝΤΕΣ', m * 6.45, h * 0.905, m * 1.4, 'plain', m * 0.33, '#d9d7d2', 500), says(g, 'SERVICE', m * 8.1, h * 0.905, m * 1.4, 'plain', m * 0.33, '#d9d7d2', 500);
  for (const u of [5.55, 7.3]) box(g, '#c0504a', m * u, h * 0.85, 3, h * 0.11);
  // the small yellow poster at its end
  box(g, '#dfe0db', m * 10.6, h * 0.06, m * 1.15, h * 0.44), box(g, '#e0a92c', m * 10.6, h * 0.24, m * 1.15, h * 0.2), box(g, '#ead83a', m * 10.6, h * 0.42, m * 1.15, h * 0.08), says(g, 'ΠΡΟΣΟΧΗ', m * 11.17, h * 0.463, m, 'plain', m * 0.17, '#222');
}
/** A racing motorcycle leaning into the bend, and its rider as a shape without a face. */
function racer(g, x, y, s, suit) {
  g.save(), g.translate(x, y), g.scale(s, s), g.rotate(-0.42);
  disc(g, '#1b1c1f', -34, 26, 19), disc(g, '#1b1c1f', 36, 26, 19), disc(g, '#6d6e70', -34, 26, 8), disc(g, '#6d6e70', 36, 26, 8);
  (g.fillStyle = '#d9d8d5'), g.beginPath(), g.moveTo(-44, -4), g.lineTo(-8, 0), g.lineTo(30, -14), g.lineTo(48, 4), g.lineTo(20, 34), g.lineTo(-18, 32), g.fill();
  (g.fillStyle = '#a53034'), g.beginPath(), g.moveTo(-10, 14), g.lineTo(38, -4), g.lineTo(20, 28), g.fill();
  (g.fillStyle = suit), g.beginPath(), g.moveTo(-30, -8), g.lineTo(-14, -34), g.lineTo(16, -36), g.lineTo(28, -14), g.lineTo(4, -4), g.fill(), disc(g, '#24262a', 30, -34, 13), box(g, '#8c8f93', 30, -38, 13, 6);
  g.restore();
}
function moto(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#a7a6a2'), f.addColorStop(0.45, '#8c8a86'), f.addColorStop(1, '#6d6b68'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#b9b8b3'), g.beginPath(), g.moveTo(0, h * 0.62), g.lineTo(w, h * 0.3), g.lineTo(w, h * 0.42), g.lineTo(0, h * 0.75), g.fill();
  racer(g, w * 0.14, h * 0.42, h / 230, '#4a4b4f'), racer(g, w * 0.32, h * 0.38, h / 200, '#6a6a6c'), racer(g, w * 0.68, h * 0.4, h / 150, '#3d3f44'), racer(g, w * 0.88, h * 0.24, h / 230, '#85383a');
  for (const [k, c] of [[0, '#d8d7d3'], [1, '#8c2a2e'], [2, '#d8d7d3'], [3, '#1c1d20']]) box(g, c, w * 0.465 + k * 9, 0, 9, h * 0.72);
  box(g, LIME, 0, h * 0.72, w, h * 0.28), says(g, 'ΕΛΑΣΤΙΚΑ ΜΟΤΟ', w * 0.2, h * 0.87, w * 0.32, 'plain', h * 0.14, '#33352c', 600), winged(g, w * 0.645, h * 0.83, h * 0.065, '#33352c'), dunlop(g, w * 0.8, h * 0.83, w * 0.25, h * 0.14, '#33352c'), says(g, 'FOREVER FORWARD', w * 0.8, h * 0.94, w * 0.2, 'plain', h * 0.055, '#33352c');
}
function sideName(g, w, h) {
  ground(g, w, h, '#4a4849'), box(g, '#9a9893', 0, 0, w, h * 0.55), racer(g, w * 0.4, h * 0.26, h / 230, '#3d3f44'), racer(g, w * 0.75, h * 0.24, h / 260, '#6a6a6c');
  box(g, LIME, w * 0.26, h * 0.36, w * 0.44, h * 0.18), dunlop(g, w * 0.49, h * 0.455, w * 0.36, h * 0.12, '#33352c'), says(g, 'Τασος', w * 0.5, h * 0.76, w * 0.42, 'plain', h * 0.28, '#f3f1ec', 800), box(g, '#f3f1ec', w * 0.33, h * 0.6, w * 0.34, 3), says(g, 'ΕΛΑΣΤΙΚΑ', w * 0.15, h * 0.8, w * 0.26, 'plain', h * 0.1, '#e4e2dc'), says(g, 'ΜΟΤΟ', w * 0.85, h * 0.8, w * 0.2, 'plain', h * 0.1, '#e4e2dc');
}
function rims(g, w, h) {
  ground(g, w, h, '#23262a'); const s = h / 4;
  for (let j = 0; j < 4; j++) for (let k = 0; k < Math.floor(w / s); k++) rim(g, (k + 0.5) * s * (w / s / Math.floor(w / s)), (j + 0.47) * s, s * 0.42, [5, 7, 10, 6, 14][(j * 3 + k) % 5], ['#d3d6d7', '#a9aeb2', '#e3e4e2'][(j + k) % 3]);
  for (let j = 1; j <= 4; j++) box(g, '#0f1113', 0, j * s - 4, w, 4);
}
/** What one sees in the dark under the sign: shelves of tyres and rims, machines, a door. */
function workshop(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#1b1a1b'), f.addColorStop(0.6, '#29272a'), f.addColorStop(1, '#3d3935'), (g.fillStyle = f), g.fillRect(0, 0, w, h); const r = dice(9);
  for (let j = 0; j < 4; j++) for (let k = 0; k < 9; k++) rim(g, w * 0.58 + k * 21, h * 0.17 + j * 25, 10, 5 + ((k + j) % 4), '#9ea3a6');
  for (let j = 0; j < 3; j++) for (let k = 0; k < 7; k++) disc(g, '#0e0f11', w * 0.05 + k * 17, h * 0.45 + j * 26, 12), disc(g, '#3a3b3e', w * 0.05 + k * 17, h * 0.45 + j * 26, 5);
  box(g, '#c8591f', w * 0.17, h * 0.1, 60, 25), says(g, 'PIRELLI', w * 0.17 + 30, h * 0.1 + 13, 54, 'plain', 14, '#f0d24a'), box(g, '#565a5c', w * 0.42, h * 0.22, 40, h * 0.62), box(g, '#1d1e20', w * 0.42 + 5, h * 0.27, 30, h * 0.5);
  for (const [x, c] of [[0.33, '#8f2622'], [0.51, '#24459a'], [0.55, '#8f2622'], [0.93, '#8f2622']]) box(g, c, w * x, h * 0.68, 26, h * 0.22), box(g, '#17181a', w * x + 4, h * 0.6, 18, h * 0.1);
  for (let k = 0; k < 6; k++) box(g, '#dfe5e6', w * (0.1 + 0.16 * k), h * 0.03, 34, 3); for (let k = 0; k < 40; k++) box(g, ['#6e6a62', '#8b8f91', '#a8412d', '#4d5a68'][k % 4], w * r(), h * (0.35 + 0.5 * r()), 5, 6);
}
const flag = (g, w, h) => { ground(g, w, h, '#1f4e9c'); for (let k = 1; k < 9; k += 2) box(g, '#f1f2f2', 0, (k * h) / 9, w, h / 9); box(g, '#1f4e9c', 0, 0, (h * 5) / 9, (h * 5) / 9), box(g, '#f1f2f2', (h * 2) / 9, 0, h / 9, (h * 5) / 9), box(g, '#f1f2f2', 0, (h * 2) / 9, (h * 5) / 9, h / 9); };
function sprayed(g, w, h) {
  ground(g, w, h, '#33363b'), (g.fillStyle = 'rgba(0,0,0,.25)'); for (let y = 0; y < h; y += 7) g.fillRect(0, y, w, 2);
  g.lineJoin = 'round';
  for (const [x0, a, b] of [[0.3, '#e3e1e6', '#5a2347'], [0.72, '#49b6cf', '#12314a']]) for (const [col, wide] of [['#0c0d10', 24], [a, 15], [b, 3]]) { (g.strokeStyle = col), (g.lineWidth = wide), g.beginPath(); for (let k = 0; k < 3; k++) { const x = w * x0 + (k - 1) * 30, y = h * (0.35 + 0.08 * (k % 2)); g.moveTo(x + 12, y - 16), g.quadraticCurveTo(x - 24, y, x + 6, y + 18), g.quadraticCurveTo(x + 24, y + 34, x - 12, y + 54); } g.stroke(); }
}
/** One of the shop's towers of blue lattice with its two yellow plates. */
const tower = (f, u, o, top) => [
  ...[[0, 0], [0.5, 0], [0, 0.5], [0.5, 0.5]].map(([a, c]) => [f, u + a, u + a + 0.07, -0.4, top, o + c, o + c + 0.07, BLUE]), ...Array.from({ length: Math.floor(top / 0.75) }, (_, k) => [f, u, u + 0.57, 0.6 + 0.75 * k, 0.65 + 0.75 * k, o, o + 0.57, BLUE]),
  [f, u - 0.35, u + 0.92, top - 0.75, top - 0.66, o - 0.35, o + 0.92, YELLOW], [f, u - 0.1, u + 0.67, top, top + 0.16, o - 0.1, o + 0.67, YELLOW],
];
const WALL = 0xc9c7c0;
const tyres = {
  name: 'achilleos-lenorman tyres', at: AT, seed: 14764, levels: 1, gf: 5, fh: 3, back: 0, first: 9, paint: 0x8f8b86,
  ring: [[20.2, 29.7, 2], [11.5, 34.3, 1], [4.3, 20, 1], [14.1, 12.8, 1], [23.4, 10.9, 1], [27.3, 15.8, 2], [25.5, 17.5, 2], [28, 22.1, 2], [18.8, 27.4, 2]],
  frames: { W: { wall: 1 }, N: { wall: 2 }, M: { wall: 3 }, deep: { wall: 2, from: [0.3, -4.6], to: [10.2, -4.6] }, left: { wall: 2, from: [0.3, 0], to: [0.3, -4.6] }, inner: { wall: 1, from: [4.2, 0], to: [4.2, -3] } },
  storeys: { 1: [[16.01, 'blind']], 2: [[12.16, 'blind']], 3: [[9.49, 'blind']] },
  plain: [['deep', 0, null, -0.4, 5, 0, 0x2b2a2b], ['left', 0, null, -0.4, 5, 0, 0x55524e], ['W', 4.2, 12, -0.8, 5, 0, 0xdedcd4], ['W', 12, null, -0.8, 5, 0, 0x77757a], ['inner', 0, null, -0.4, 5, 0, 0x55524e], ['M', 0, null, -0.8, 5, 0, WALL]],
  panes: [['M', 0.8, 3.1, 0.7, 2.6, 0.04, BIG, OFFICE]],
  boxes: [
    ['N', -0.05, 12.2, 2.95, 5.98, 0, 0.3, 0x8f8b86], ['M', 0, 9.52, 3, 5.98, 0, 0.26, 0x8f8b86], ['W', 0, 4.2, 2.95, 5.98, 0, 0.28, 0x4a4849], ['W', 4.2, 12, 3.7, 5.96, 0, 0.12, 0xe2e0d8], ['W', 12, 16, 3.3, 5.97, 0, 0.2, 0x5e5d62],
    ...tower('N', -0.1, 0.45, 8.2), ...tower('N', 11.3, 0.45, 7), ...tower('W', 3.6, 0.35, 8.6),
    // between the grilles, and the lamps over them
    ...[4.9, 7.25, 9.6, 11.85].map((u) => ['W', u - 0.07, u + 0.07, 0.3, 2.75, 0, 0.14, BLUE]), ['W', 4.85, 11.95, 2.7, 2.82, 0, 0.16, 0xd2d0c8], ['W', 4.85, 11.95, 0.25, 0.36, 0, 0.16, 0xd2d0c8], ...[6, 9.3, 12.6].map((u) => ['W', u, u + 0.06, 4.05, 4.11, 0.1, 1, 0x4c4a47]), ...[6, 9.3, 12.6].map((u) => ['W', u - 0.2, u + 0.26, 3.92, 4.05, 0.9, 1.12, 0x4c4a47]),
    // the rack of rims at the corner, the drums and the trolley
    ['N', 8.6, 11.1, 0, 2.5, 0.35, 0.75, 0x23262a], ['N', 1.2, 2.2, -0.2, 0.85, -0.6, 0.3, 0xb02a26], ['N', 2.4, 2.9, -0.2, 0.7, -0.4, 0.1, 0x24459a], ['N', 7.4, 8, -0.2, 0.9, -1.4, -0.8, 0xb02a26],
    ...[0, 1, 2, 3, 4, 5].map((k) => ['M', 8.5, 9.15, -0.1 + 0.24 * k, 0.11 + 0.24 * k, 0.1, 0.75, 0x1a1b1d]), ['M', 4.6, 5.7, -0.3, 1.55, 0.02, 0.5, 0x9b9c96], ['M', 6, 6.8, -0.3, 1.25, 0.02, 0.45, 0xa3a49e],
    ['N', 1.9, 1.95, 5.9, 8.7, 0, 0.05, 0xd4d5d4],
  ],
  floors: [['N', [[0.3, 0], [12.16, 0], [10.2, -4.6], [0.3, -4.6]], 2.96, false, 0x3a3838], ['N', [[0.3, 0], [12.16, 0], [10.2, -4.6], [0.3, -4.6]], 0.04, true, 0x6f6a63]],
  cloths: [['M', 0.5, 3.6, 2.85, 1.1, 0.35, 0xd9d3c4]],
  boards: [['deep', 0.05, 9.85, 0.02, 2.94, 0.05, 'workshop', 0.1], ['N', 0.02, 12.1, 2.98, 5.95, 0.33, 'tasos', 0.1], ['M', 0.05, 9.4, 3.02, 5.95, 0.29, 'moto', 0.08], ['W', 0.05, 4.15, 2.98, 5.95, 0.31, 'side', 0.08], ['N', 8.65, 11.05, 0.05, 2.45, 0.78, 'rims'],
    ...[4.97, 7.32, 9.67].map((u) => ['W', u, u + 2.2, 0.37, 2.68, 0.05, 'rims', 0.1]), ['W', 8.7, 11.8, 4.7, 5.7, 0.15, 'dunlop'], ['W', 12.05, 14, 4.5, 5.7, 0.23, 'sava'], ['W', 14.15, 15.95, 4.6, 5.6, 0.23, 'fulda'], ['W', 12.4, 15.7, 0.02, 2.9, 0.05, 'sprayed'], ['N', 1.98, 3.7, 7.5, 8.62, 0.03, 'flag'], ['M', 7.1, 7.9, 1.6, 2.6, 0.05, 'poster']],
  pictures: { workshop: [500, 150, workshop], tasos: [700, 172, tasos], moto: [560, 175, moto], side: [260, 180, sideName], rims: [230, 230, rims], dunlop: [220, 71, (g, w, h) => (ground(g, w, h, '#e2e0d8'), winged(g, w * 0.13, h * 0.5, h * 0.2, '#4a4b3a'), dunlop(g, w * 0.6, h * 0.5, w * 0.7, h * 0.46, '#4a4b3a'))],
    sava: [170, 105, (g, w, h) => { ground(g, w, h, '#b9c02f'); g.save(), g.translate(w / 2, h * 0.45), g.transform(1, 0, -0.2, 1, 0, 0), says(g, 'Sava', 0, 0, w * 0.7, 'plain', 50, '#f4f4ea', 900), g.restore(), box(g, '#2f3033', 0, h * 0.8, w, h * 0.2); }],
    fulda: [180, 100, (g, w, h) => { ground(g, w, h, '#d9d8d6'), box(g, '#c4242c', w * 0.05, h * 0.18, w * 0.9, h * 0.62); (g.strokeStyle = '#fff'), (g.lineWidth = 5), g.beginPath(); for (const x of [18, 28, 38]) g.moveTo(x, h * 0.62), g.lineTo(x + 9, h * 0.32); g.stroke(), says(g, 'FULDA', w * 0.62, h * 0.47, w * 0.6, 'plain', 38, '#fff', 800); }],
    sprayed: [230, 200, sprayed], flag: [150, 98, flag], poster: plate(64, 80, '#e0a92c', [['···', 0.3, 'plain', 20, '#33312a'], ['MOTO', 0.75, 'plain', 18, '#33312a']]) },
  glows: [['N', 5.5, -1.5, 4.5, 1.9, 2.1, 2.2], ['W', 8.4, 1.2, 3, 1.7, 1.9, 2]],
  street: [['clear', 'N', 0, 6.1, 4, 'tree'], ['clear', 'N', -7, 6.1, 4, 'tree'], ['clear', 'N', 8, 6.1, 4, 'tree'], ['clear', 'M', 4, 6, 4, 'tree'], ['clear', 'M', 0.4, 3.4, 1, 'stuff']],
};

// ---- the old house, today with a tin canopy all round
const OCHRE = 0xdfcba2, TRIM = 0xc9ccc9, TIN = 0x3f434b;
function leaves(g, w, h) { // blue-grey shutters in a pale frame
  ground(g, w, h, '#cfd2cf'), box(g, '#a9aead', w * 0.17, h * 0.08, w * 0.66, h * 0.92), box(g, '#3b4152', w * 0.19, h * 0.095, w * 0.62, h * 0.905);
  for (const x of [0.2, 0.505]) { box(g, '#7f88a0', w * x, h * 0.105, w * 0.295, h * 0.89); for (const y of [0.13, 0.56]) { box(g, '#616a83', w * (x + 0.04), h * y, w * 0.215, h * 0.4); for (let q = h * (y + 0.01); q < h * (y + 0.39); q += 5) box(g, '#8f98ae', w * (x + 0.05), q, w * 0.195, 2); } }
}
function doors(g, w, h) { // glass doors under a grating of scrolls
  ground(g, w, h, '#5b6069'), box(g, '#6f757f', w * 0.05, 0, w * 0.9, h), box(g, '#23272d', w * 0.12, h * 0.035, w * 0.76, h * 0.15);
  (g.strokeStyle = '#8b9199'), (g.lineWidth = 2), g.beginPath(); for (let k = 0; k < 5; k++) g.moveTo(w * (0.24 + k * 0.13) + 9, h * 0.11), g.arc(w * (0.24 + k * 0.13), h * 0.11, 9, 0, 6); g.stroke();
  for (const x of [0.14, 0.53]) { box(g, '#7b818c', w * x, h * 0.215, w * 0.33, h * 0.77); for (const [y, a] of [[0.24, 0.24], [0.5, 0.2]]) { const f = g.createLinearGradient(0, h * y, w, h * (y + a)); f.addColorStop(0, '#2b343d'), f.addColorStop(0.5, '#7f8f98'), f.addColorStop(1, '#2a3036'), (g.fillStyle = f), g.fillRect(w * (x + 0.06), h * y, w * 0.21, h * a); } box(g, '#686e79', w * (x + 0.06), h * 0.74, w * 0.21, h * 0.2); }
}
const roller = (g, w, h) => { ground(g, w, h, '#878b90'); for (let y = 2; y < h; y += 6) box(g, '#6d7176', 0, y, w, 2); box(g, '#9a9da1', 0, 0, w, h * 0.09); };
const upstairs = { S: [1.45, 4.5, 7.15, 9.8], E: [2.05, 4.75, 7.5, 10.3], N: [1.6, 3.8, 6.3] }, below = { S: [1.45, 4.5, 7.15, 9.8], E: [2.05, 4.75, 7.5, 10.3], N: [1.6, 3.8, 6.3] };
const every = (of, make) => Object.entries(of).flatMap(([f, us]) => us.flatMap((u) => make(f, u)));
const wide = { S: 11.9, E: 12.9, N: 17.5 }, faces = Object.entries(wide);
const old = {
  name: 'achilleos-lenorman ochre', at: AT, seed: 4961, style: 1, levels: 2, gf: 4.6, fh: 4.3, back: 0, first: 9, paint: OCHRE,
  ring: [[-18, -13.9, 1], [-19.7, -1.1, 1], [-31.3, 1.7, 1], [-35.1, -17.5, 1]],
  frames: { E: { wall: 0 }, S: { wall: 1 }, W: { wall: 2 }, N: { wall: 3 } },
  storeys: { 0: [[12.91, 'blind']], 1: [[11.93, 'blind']], 2: [[19.57, 'blind', { tint: 0xc2a880 }]], 3: [[17.48, 'blind']] },
  plain: [['E', 0, null, -0.8, 4.6, 0, 0xdcc08a], ['S', 0, null, -0.8, 4.6, 0, 0xdcc08a], ['N', 0, null, -0.8, 4.6, 0, 0xdcc08a], ['W', 0, null, -0.8, 4.6, 0, 0xb39a76]],
  panes: [['N', 11.6, 14.6, 5.7, 7.9, 1.36, BIG, OFFICE, 1]],
  boxes: [
    ...faces.flatMap(([f, w]) => [[f, 0, w, -0.8, 0.2, 0, 0.06, 0xb5b3ac], [f, 0, w, 4.5, 4.68, 0, 0.2, 0xdad6c8], [f, 0, w, 3.72, 3.84, 0, 0.1, 0xdad6c8], [f, 0, w, 8.1, 8.22, 0, 0.12, 0xd9d3bd], [f, 0, w, 8.75, 8.92, 0, 0.42, 0xb9c3b6]]),
    ...every(below, (f, u) => [[f, u - 0.98, u - 0.62, 0, 3.05, 0, 0.17, TRIM], [f, u + 0.62, u + 0.98, 0, 3.05, 0, 0.17, TRIM], [f, u - 1.04, u - 0.56, 3.05, 3.2, 0, 0.23, TRIM], [f, u + 0.56, u + 1.04, 3.05, 3.2, 0, 0.23, TRIM]]),
    ...[['S', 7.15, 1.35], ['E', 6.1, 2.85]].flatMap(([f, u, half]) => [[f, u - half, u + half, 4.72, 4.88, 0, 0.92, 0xc9c5b6], ...(half > 2 ? [-2.5, -0.35, 0.2, 2.3] : [-1.1, 0.85]).flatMap((d) => [[f, u + d, u + d + 0.24, 4.42, 4.72, 0, 0.7, 0xc9c5b6]])]),
    ...[2.95, 5.85, 8.5, 11.2].map((u) => ['S', u, u + 0.1, 1.9, 2.15, 0, 0.1, 0x6b6a66]), ...[3.4, 6.1, 8.9, 12].map((u) => ['E', u, u + 0.1, 1.9, 2.15, 0, 0.1, 0x6b6a66]),
    // the red kerb round the palms, and the old concrete mast of the trolley wires beside the cabinet
    ['E', 17.3, 20.2, -0.3, 0.65, 12.4, 12.6, 0x6f3a34], ['E', 17.3, 20.2, -0.3, 0.65, 16.4, 16.6, 0x6f3a34], ['E', 17.3, 17.5, -0.3, 0.64, 12.6, 16.4, 0x6f3a34], ['E', 20, 20.2, -0.3, 0.64, 12.6, 16.4, 0x6f3a34], ['E', 12.7, 13, -0.3, 10.5, 18, 18.3, 0xb8b2a8],
    // the rough stones at the end towards the car park, and the room that hangs over the back street
    ['S', 0, 0.35, -0.8, 8.1, 0, 0.05, 0x9d7f6c], ['S', 2.6, 3.4, 1.35, 1.95, 0, 0.08, 0x55534f], ['N', 11, 16.6, 4.95, 8.6, 0, 1.3, 0xdfc09a], ['N', 11.4, 14.8, 5.5, 8.1, 1.3, 1.34, 0x5b6069],
  ],
  rails: [['S', 5.8, 8.5, 4.88, 0.98, 0.88, 'ornate', 0x2d2e30], ['E', 3.25, 8.95, 4.88, 0.98, 0.88, 'ornate', 0x2d2e30]],
  sweeps: [{ path: [['S', 0], ['S'], ['E'], ['N', null]], col: TIN, profile: [[0, 3.68], [1.45, 3.32], [1.45, 3.24], [0, 3.6]] }, { path: [['S', 0], ['S'], ['E'], ['N', null]], col: 0x93452f, profile: [[0, 8.93], [0.6, 8.95], [0.6, 9.08], [0, 9.32]] }],
  boards: [...every(upstairs, (f, u) => [[f, u - 0.75, u + 0.75, 4.95, 7.75, 0.06, 'leaves']]), ...every(below, (f, u) => [[f, u - 0.62, u + 0.62, 0.05, 3.1, 0.05, 'doors', 0.1]]), ['N', 8.7, 9.9, 5.5, 7.6, 0.05, 'leaves'], ['N', 8.6, 10.4, 0.05, 3, 0.05, 'roller'], ['N', 11.6, 13.4, 0.05, 3, 0.05, 'roller'], ['N', 14.7, 15.8, 0.1, 3, 0.05, 'doors']],
  // the palms in their tubs on the island, where the map has a lawn with bushes
  street: [['clear', 'E', 14, 18, 13, 'tree'], ['palm', 'E', 19.2, 15.6, 0.42], ['palm', 'E', 18.6, 13.8, 0.42], ...[[19.6, 14.6], [18.3, 15.8], [18, 14.8], [19.5, 13.2]].map(([u, o]) => ['bush', 'E', u, o, 0.4]), ['cabinet', 'E', 13.9, 17]],
  pictures: { leaves: [110, 205, leaves], doors: [120, 290, doors], roller: [120, 190, roller] },
};

// ---- the flats, with the café in the arcade
const UMBER = 0x65504a, SKIN = 0xb9ab9c, ORANGE = 0xd58a66;
function bar(g, w, h) { // behind the glass of the café: shelves, a machine, a lit strip
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#1e1a19'), f.addColorStop(1, '#2c2522'), (g.fillStyle = f), g.fillRect(0, 0, w, h); const r = dice(5);
  for (const [x, ww] of [[0.03, 0.34], [0.44, 0.52]]) { box(g, '#4d4a47', w * x, h * 0.18, w * ww, h * 0.46), box(g, '#26282a', w * x + 3, h * 0.18 + 3, w * ww - 6, h * 0.46 - 6); for (let u = w * x + 8; u < w * (x + ww) - 12; u += 11) box(g, ['#d8d4c9', '#7c5a3c', '#b0b5b7', '#a43a30', '#dcb35e'][Math.floor(5 * r())], u, h * (0.4 + 0.08 * r()), 7, h * 0.14); }
  for (let k = 0; k < 3; k++) disc(g, '#ffe3ae', w * (0.55 + 0.14 * k), h * 0.25, 4);
  box(g, '#d9d5cd', 0, h * 0.68, w, h * 0.045), box(g, '#2a201e', 0, h * 0.725, w, h * 0.28);
}
function mug(g, w, h) {
  ground(g, w, h, '#a5988c'), (g.strokeStyle = '#241f1e'), (g.lineCap = 'round');
  for (const [wide2, pts] of [[6, [0.55, 0.06, 0.2, 0.24, 0.5, 0.3, 0.75, 0.42, 0.42, 0.56]], [4, [0.62, 0.2, 0.42, 0.3, 0.62, 0.36, 0.8, 0.46, 0.58, 0.55]]]) (g.lineWidth = wide2), g.beginPath(), g.moveTo(w * pts[0], h * pts[1]), g.quadraticCurveTo(w * pts[2], h * pts[3], w * pts[4], h * pts[5]), g.quadraticCurveTo(w * pts[6], h * pts[7], w * pts[8], h * pts[9]), g.stroke();
  (g.lineWidth = 5), g.beginPath(), g.moveTo(w * 0.2, h * 0.6), g.quadraticCurveTo(w * 0.24, h * 0.9, w * 0.48, h * 0.92), g.quadraticCurveTo(w * 0.72, h * 0.9, w * 0.72, h * 0.6), g.stroke(), g.beginPath(), g.arc(w * 0.8, h * 0.7, w * 0.09, -1.6, 1.9), g.stroke();
}
function persian(g, w, h) {
  ground(g, w, h, '#54423b'); const r = dice(3);
  for (let y = 0, k = 0; y < h; y += 7, k++) for (let x = -(k % 2) * 9; x < w; x += 18) box(g, ['#5e4940', '#4c3a34', '#665047', '#574239'][Math.floor(4 * r())], x, y, 17, 6);
  says(g, 'PERSIAN', w * 0.23, h * 0.62, w * 0.4, 'didot', h * 0.42, '#16110f'), says(g, 'SANGAKI', w * 0.77, h * 0.64, w * 0.41, 'didot', h * 0.42, '#16110f');
  (g.fillStyle = '#16110f'); for (let k = 0; k < 5; k++) for (const s of [-1, 1]) g.beginPath(), g.ellipse(w * 0.5 + s * 6, h * (0.08 + 0.07 * k), 7, 3, s * 0.7, 0, 7), g.fill();
}
const cyrano = {
  name: 'achilleos-lenorman cyrano', at: AT, seed: 28654, levels: 6, gf: 4.4, fh: 2.9, back: 0, first: 1, paint: SKIN, slab: [0.24, 0xc3bcb2],
  ring: [[-34.4, 20.7, 1], [-14.2, 14.1, 1], [-13.8, 16.6, 1], [-9, 15.3, 1], [-7.1, 19.9, 2], [-28.7, 33.3, 0]],
  frames: { N: { wall: 0 }, D: { wall: 2 }, E: { wall: 3 }, S: { wall: 4 }, CE: { wall: 0, from: [-2.2, -7.6], to: [-2.2, -5.4] }, CB: { wall: 0, from: [-2.2, -5.4], to: [0.6, -3.4] }, CN: { wall: 0, from: [0.6, -3.4], to: [6.9, -3.4] }, P: { wall: 0, from: [6.9, -1.7], to: [14.9, -1.7] }, turn: { wall: 0, from: [6.9, -3.4], to: [6.9, -1.7] }, Q: { wall: 0, from: [14.9, -2.6], to: [20.4, -0.7] }, step: { wall: 0, from: [14.9, -1.7], to: [14.9, -2.6] }, back: { wall: 0, from: [-3.7, -7.6], to: [-2.2, -7.6] } },
  storeys: { 0: [[0.4, 'blind'], [7.4, 'flats', { deep: 1.35 }], [20.7, 'flats', { deep: 1.35 }], [21.25, 'blind']], 1: [[2.53, 'blind']], 2: [[4.97, 'flats', { deep: 1.35 }]], 3: [[4.98, 'blind', { tint: 0xc4b9a8 }]], 4: [[9, 'blind', { tint: 0xbfb2a0 }], [25.42, 'blind', { tint: 0xc6baa8 }]] },
  plain: [['CE', 0, null, -0.4, 4.4, 0, 0xa5988c], ['CB', 0, null, -0.4, 4.4, 0, 0xa5988c], ['CN', 0, null, -0.4, 4.4, 0, 0xa5988c], ['turn', 0, null, -0.4, 4.4, 0, UMBER], ['back', 0, null, -0.4, 4.4, 0, UMBER], ['P', 0, null, -0.4, 4.4, 0, 0x54423b], ['step', 0, null, -0.4, 4.4, 0, ORANGE], ['Q', 0, null, -0.4, 4.4, 0, ORANGE], ['N', 20.4, null, -0.8, 4.4, 0, ORANGE], ['S', 0, null, -0.8, 4.4, 0, 0xb3a593],
    // the first floor is another colour: brown over the café, pale over the shops
    ['N', 7.4, 20.7, 4.42, 7.05, 0.03, 0xbab8b6]],
  panes: [
    ['N', 7.8, 10.6, 4.5, 6.9, 0.05, BIG, OFFICE, 1], ...[11.6, 14.5, 17.4].map((u) => ['N', u, u + 2.4, 5.2, 6.8, 0.05, BIG, OFFICE, 1]),
    ['P', 4.7, 6.3, 0.05, 2.45, 0.05, BIG, CAFE, 1], ['P', 0.2, 1.3, 0.02, 3, 0.05, BIG, OFFICE, 1], ['Q', 0.2, 2, 0.02, 2.5, 0.05, BIG, OFFICE, 1],
  ],
  boxes: [
    // the pillars of the arcade
    ...[[0, 0.65], [6.5, 7.25]].map(([a, z]) => ['N', a, z, -0.8, 4.4, -0.65, 0, UMBER]), ['N', 0.65, 6.5, 3.85, 4.4, -0.4, 0, UMBER], ['D', 0, 0.65, -0.8, 4.4, -0.65, 0, UMBER], ['D', 4.4, 4.97, -0.8, 4.4, -0.65, 0, UMBER], ['D', 0.65, 4.4, 3.9, 4.4, -0.4, 0, UMBER], ['E', 0, 0.65, -0.8, 4.4, -0.65, 0, UMBER], ['E', 0.65, 4.35, 3.9, 4.4, -0.4, 0, UMBER],
    ['N', 13.3, 14.4, 0.4, 3.5, -0.75, 0, ORANGE], ['N', 13.28, 14.42, -0.8, 0.4, -0.77, 0.02, 0x2e2a29], ['N', 20.38, 21.27, -0.8, 0.4, -0.4, 0.03, 0x2e2a29], ['N', 7.25, 10.2, 3.5, 4.4, -0.4, 0, 0x8f938b], ['N', 10.2, 20.5, 3.5, 4.4, -0.4, 0, ORANGE],
    ['N', 7.5, 20.8, 4.95, 5.06, 1.36, 1.44, 0xd5d4d1], ['CE', 0, 2.2, 2.55, 2.75, 0, 0.08, UMBER], ['CB', 0, 3.44, 2.55, 2.75, 0, 0.08, UMBER], ['CN', 0, 6.3, 2.55, 2.75, 0, 0.08, UMBER], ['CN', 5.2, 6.3, -0.2, 3.4, 0, 0.06, 0x1f1c1b],
    ...[2.2, 4.6].map((u) => ['N', u, u + 0.34, 3.3, 3.64, -0.9, -0.56, 0xe9e4d6]), ...[2.36, 4.76].map((u) => ['N', u, u + 0.03, 3.64, 4.4, -0.75, -0.72, 0x4c4a47]), ['P', 1.65, 4.35, 0, 2.45, 0.02, 0.1, 0xb9bbb9], ['P', 1.6, 4.4, 2.4, 2.7, 0.02, 0.24, 0xc6c4bd], ['Q', 2.4, 5.2, 0.9, 3.1, 0.01, 0.06, 0xd9d5cc],
    ['N', 8.6, 10.2, 3.6, 4.1, 0.75, 0.83, 0x2f2d2c],
    // two folded sunshades
    ...[[1.6, -1.6], [-2.4, -2]].flatMap(([u, o]) => [['N', u, u + 0.06, 0, 2.7, o, o + 0.06, 0xd9d9d6], ['N', u - 0.14, u + 0.2, 1.1, 2.6, o - 0.14, o + 0.2, 0xc3c6cb], ['N', u - 0.15, u + 0.21, 0.75, 1.1, o - 0.15, o + 0.21, 0xb83a36]]),
    // wall over the open ground: what the photo shows of shafts and openings
    ['S', 14.5, 15.1, 5.6, 6.6, 0, 0.03, 0x4b4742], ['S', 14.5, 15.1, 8.5, 9.5, 0, 0.03, 0x4b4742], ['S', 18.2, 21.4, 0, 2.7, 0, 0.03, 0x3a3532],
  ],
  floors: [['N', [[0, 0], [6.9, 0], [6.9, -3.4], [0.6, -3.4], [0, -3.4]].slice(0, 4), 4.38, false, 0x8d837b], ['N', [[6.9, 0], [20.4, 0], [20.4, -2.7], [6.9, -2.7]], 4.37, false, 0xb99a88], ['N', [[-4.6, -2.7], [0.6, -2.7], [0.6, -7.7], [-4.9, -7.7]], 4.38, false, 0x8d837b],
    ['N', [[0, 0], [20.4, 0], [20.4, -2.7], [0, -3.5]], 0.03, true, 0x8b8783], ['N', [[-4.6, -2.7], [0.6, -2.7], [0.6, -7.7], [-4.9, -7.7]], 0.035, true, 0x8b8783]],
  sun: true, cloths: [['N', 0.9, 7, 13, 1.9, 1, 0xdcd9d3], ['N', 7.8, 14, 10.05, 1.9, 0.8, 0x4a5263], ['N', 14.4, 20.2, 15.9, 1.7, 0.8, 0x3f6a5c], ['D', 0.8, 4.6, 10.05, 1.7, 1.1, 0x3c4657]],
  hedges: [['N', 1, 6.2, 0.4, 0.75]],
  sweeps: [{ path: [['N', 0], ['N', null]], col: 0xb4aca2, profile: [[0, 18.55], [1.5, 18.75], [1.5, 18.98], [0, 19.05]] }, { path: [['D', 0], ['D', null]], col: 0xb4aca2, profile: [[0, 18.55], [1.5, 18.75], [1.5, 18.98], [0, 19.05]] }],
  boards: [['CE', 0.05, 2.15, 3, 3.5, 0.06, 'name', 0.35], ['CN', 1.6, 4, 3, 3.57, 0.06, 'name', 0.35], ['CB', 0.35, 1.15, 2.85, 4.2, 0.05, 'mug'], ['CB', 1.7, 3.2, 3.05, 3.5, 0.06, 'red', 0.2], ['CE', 0.05, 2.1, 0.05, 2.5, 0.05, 'drinks', 0.5], ['CB', 0.1, 3.35, 0.05, 2.53, 0.05, 'bar', 0.4], ['CN', 0.1, 5.1, 0.05, 2.53, 0.05, 'bar', 0.4], ['P', 1.35, 6.35, 2.72, 3.5, 0.06, 'persian'], ['N', 8.62, 10.18, 3.62, 4.08, 0.85, 'bakery', 0.1], ['P', 1.65, 4.35, 0.02, 2.4, 0.12, 'roller']],
  pictures: { name: plate(230, 55, '#a5988c', [['CYRANO', 0.54, 'slab', 44, '#a8322f']]), mug: [90, 150, mug], red: [140, 42, (g, w, h) => { ground(g, w, h, '#a5988c'), box(g, '#a3262c', w * 0.12, h * 0.25, w * 0.86, h * 0.6), box(g, '#d8b437', 4, 2, 9, h - 4); (g.strokeStyle = '#e9d9d2'), (g.lineWidth = 2), g.beginPath(); for (let x = w * 0.2; x < w * 0.9; x += 9) g.moveTo(x, h * 0.65), g.lineTo(x + 5, h * 0.42); g.stroke(); }],
    drinks: [160, 190, (g, w, h) => { ground(g, w, h, '#211c1b'), box(g, '#b3243a', w * 0.12, h * 0.12, w * 0.4, h * 0.85), box(g, '#d9e3e6', w * 0.17, h * 0.3, w * 0.3, h * 0.6); for (let y = 0.34; y < 0.86; y += 0.13) for (let x = 0.19; x < 0.45; x += 0.05) box(g, ['#a3262c', '#2d6b45', '#d49a2c', '#26282b'][Math.floor(x * 40 + y * 30) % 4], w * x, h * y, 5, h * 0.09); box(g, '#3a3532', w * 0.62, h * 0.2, w * 0.3, h * 0.45), box(g, '#d9d5cd', w * 0.55, h * 0.68, w * 0.45, 7); }],
    bar: [330, 170, bar], persian: [420, 66, persian], bakery: plate(150, 44, '#2f2d2c', [['BAKERY', 0.55, 'thin', 28, '#d6cfc4']]), roller: [150, 130, (g, w, h) => { ground(g, w, h, '#c3c4c4'); for (let y = 2; y < h; y += 5) box(g, '#a6a8aa', 0, y, w, 1.5); }] },
  // the strip between the two carriageways is bare paving in the photos
  street: [...[0.5, 3, 5.5, 8.5, 11.5, 14, 16.5, 19].map((u) => ['clear', 'N', u, 9.4, 2.2, 'tree']), ['planter', 'E', 1.2, 0.9], ['bush', 'E', 1.2, 0.9, 0.4]],
  glows: [['N', 3.6, -1.8, 3.6, 2.6, 2, 1.3], ['N', -2.8, -5, 3, 2.4, 1.8, 1.2], ['N', 11.5, 0.4, 3, 1.8, 1.6, 1.3]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '12_22': { 14764: tyres, 4961: old, 28654: cyrano } };
