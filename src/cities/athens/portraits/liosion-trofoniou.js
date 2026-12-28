// Λιοσίων with Τροφωνίου. Measured on Mapillary 751271542876247, 334273385206301, 952695575414738, 149128584332229, 697878557953016, 760242088693204, 139379725263649, 397458379048656 1139090666850198, 170608511976193 and 706854460323888 (February 2022), and on 158108126604762 (April 2022).
// Where the map has a block of six storeys on the south-west corner there is a yard full of taxis for sale, and a car wash across the street: both are built as what stands in them. See src/world/portrait.js for what the numbers are.
import { DOOR, OFFICE, SMALL, BIG, ground, plate, says } from './draw.js';

const AT = [-1065, -2093];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** Letters like balloons that say nothing. */
function balloons(g, w, h, fill, line, seed, n = 5) {
  const r = dice(seed), step = w / (n + 0.6);
  g.lineJoin = 'round';
  for (let k = 0; k < n; k++) {
    const x = step * (k + 0.75), y = h * (0.5 + 0.08 * (r() - 0.5)), a = step * (0.62 + 0.14 * r()), b = h * (0.36 + 0.08 * r());
    g.beginPath(), g.moveTo(x - a, y + b * (r() - 0.5));
    for (let q = 1; q <= 7; q++) { const t = Math.PI + (q * 2 * Math.PI) / 7, u = t - Math.PI / 7, s = 0.85 + 0.35 * r(); g.quadraticCurveTo(x + a * 1.25 * Math.cos(u), y + b * 1.25 * Math.sin(u), x + a * s * Math.cos(t), y + b * s * Math.sin(t)); }
    g.closePath(), (g.fillStyle = fill), g.fill(), (g.strokeStyle = line), (g.lineWidth = Math.max(3, h * 0.035)), g.stroke();
    g.beginPath(), g.moveTo(x - a * 0.3, y - b * 0.4 * r()), g.quadraticCurveTo(x + a * 0.4, y, x - a * 0.1 * r(), y + b * 0.5), g.stroke();
  }
}
const scrawl = (g, x, y, w, h, col, seed) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = Math.max(2, h * 0.09)), g.beginPath(), g.moveTo(x, y + h * r()); for (let k = 1; k < 9; k++) g.quadraticCurveTo(x + (w * (k - 0.5)) / 8, y + h * (1.5 * r() - 0.25), x + (w * k) / 8, y + h * r()); g.stroke(); };
/** Words nobody could read on the photo, and numbers of telephones. */
const strokes = (g, x, y, w, h, col, seed) => { const r = dice(seed); g.fillStyle = col; for (let q = x; q < x + w - 4; ) { const a = Math.min(x + w - q, h * (1 + 3 * r())); g.fillRect(q, y, a, h * 0.7), (q += a + h * 0.5); } };
const slats = (col, dark, step = 7) => (g, w, h) => { ground(g, w, h, col), (g.fillStyle = dark); for (let y = 2; y < h; y += step) g.fillRect(0, y, w, 1.6); };
const mesh = (g, x, y, w, h, col = 'rgba(190,190,186,.55)') => { g.save(), g.beginPath(), g.rect(x, y, w, h), g.clip(), (g.strokeStyle = col), (g.lineWidth = 1.3), g.beginPath(); for (let k = -h; k < w; k += 10) g.moveTo(x + k, y), g.lineTo(x + k + h, y + h), g.moveTo(x + k + h, y), g.lineTo(x + k, y + h); g.stroke(), g.restore(); };
/** Soot, peeled plaster and what shows under it. */
const blotches = (g, w, h, cols, seed, n, big = 0.1) => { const r = dice(seed); for (let k = 0; k < n; k++) (g.fillStyle = cols[k % cols.length]), g.beginPath(), g.ellipse(w * r(), h * r(), w * big * (0.2 + r()), h * big * (0.3 + 1.6 * r()), r() * 0.6, 0, 7), g.fill(); };

/* South-west: taxis bought and sold, in a yard behind white mesh, with a hut of glass at the back */
const WHITE = 0xe2e2dd, YELLOW = 0xd9c21f;
const HA = [-11.3, 11.4], HB = [-10.4, 16.5], HL = Math.hypot(HA[0] - HB[0], HA[1] - HB[1]), HR = [(HA[0] - HB[0]) / HL, (HA[1] - HB[1]) / HL];
/** A place of the map as the east wall of the hut counts: along it, and out of it. */
const place = (x, z) => [(x - HB[0]) * HR[0] + (z - HB[1]) * HR[1], -(x - HB[0]) * HR[1] + (z - HB[1]) * HR[0]];
const line = (from, to) => ({ wall: 1, from: place(...from), to: place(...to) });
const TAXIS = [[-10.7, 6.4, -1, 0.02], [-7.9, 10.6, 0.98, -0.2], [-7.4, 13.5, 0.98, -0.16], [-6.9, 16.5, 0.98, -0.2]];
const wide = 1.76, spots = Object.fromEntries(TAXIS.map(([x, z, a, c], k) => { const l = Math.hypot(a, c), r = [c / l, -a / l]; return [`taxi${k}`, line([x - (r[0] * wide) / 2, z - (r[1] * wide) / 2], [x + (r[0] * wide) / 2, z + (r[1] * wide) / 2])]; }));
const body = (f, col) => [
  { path: [[f, 0], [f]], col, profile: [[0, 0.24], [2.1, 0.26], [2.24, 0.5], [2.16, 0.7], [1.1, 0.88], [-1.4, 0.94], [-2.1, 0.92], [-2.24, 0.5], [-2.15, 0.28], [0, 0.24]] },
  { path: [[f, 0.1], [f, wide - 0.1]], col: 0x1d2326, profile: [[-0.3, 0.86], [1.15, 0.87], [0.42, 1.34], [-1.05, 1.36], [-1.75, 0.93], [-0.3, 0.86]] },
  { path: [[f, 0.12], [f, wide - 0.12]], col, profile: [[-0.3, 1.33], [0.46, 1.32], [0.36, 1.4], [-1, 1.43], [-1.1, 1.35], [-0.3, 1.33]] },
];
/** The swept body has no sides of its own: these fill it from within. */
const sides = (f, col) => [[0.26, 0.68, -2.1, 2.1], [0.68, 0.86, -2.08, 1.15], [0.68, 0.77, 1.15, 1.7]].map(([y0, y1, a, z]) => [f, 0.01, wide - 0.01, y0, y1, a, z, col]).concat([[0.86, 1.02, -1.58, 0.86], [1.02, 1.18, -1.32, 0.62], [1.18, 1.33, -1.08, 0.4]].map(([y0, y1, a, z]) => [f, 0.11, wide - 0.11, y0, y1, a, z, 0x1d2326]));
const under = (f, col) => [...sides(f, col), ...[-0.02, wide - 0.2].flatMap((u) => [-1.65, 1.08].map((o) => [f, u, u + 0.22, 0, 0.6, o, o + 0.6, 0x141517])), ...[-0.01, wide - 0.03].map((u) => [f, u, u + 0.04, 0.9, 1.36, -0.42, -0.34, col])];
const lampOn = (f) => [f, 0.6, 1.16, 1.42, 1.56, -0.4, -0.22, 0xf0e9c8];
const TITLE = '#8d3f77', RED = '#b3262f';
const netTaxi = (g, w, h) => { ground(g, w, h, '#e6e5e0'), says(g, 'ΤΑΞΙ', w / 2, h * 0.36, w * 0.84, 'slab', h * 0.56, RED), strokes(g, w * 0.08, h * 0.68, w * 0.56, h * 0.1, '#33373c', 5), strokes(g, w * 0.08, h * 0.83, w * 0.56, h * 0.1, '#33373c', 7), says(g, 'ΛΙΟΣΙΩΝ', w * 0.82, h * 0.7, w * 0.26, 'plain', h * 0.09, RED), (g.fillStyle = RED), g.beginPath(), g.arc(w * 0.82, h * 0.86, h * 0.11, 0, 7), g.fill(), says(g, '99', w * 0.82, h * 0.87, w * 0.1, 'plain', h * 0.15, '#f2efe9'); };
const trade = (g, w, h) => { ground(g, w, h, '#e4e2db'), says(g, 'ΤΑΞΙ', w / 2, h * 0.34, w * 0.6, 'slab', h * 0.46, RED), says(g, 'ΑΓΟΡΕΣ ΠΩΛΗΣΕΙΣ ΑΝΤΑΛΛΑΓΗ', w / 2, h * 0.78, w * 0.94, 'plain', h * 0.2, '#3a4d74'); };
const hutGlass = (g, w, h) => { ground(g, w, h, '#e3e3de'); for (let k = 0; k < 4; k++) { (g.fillStyle = '#3c4645'), g.fillRect(w * (0.015 + 0.247 * k), h * 0.05, w * 0.225, h * 0.2), g.fillRect(w * (0.015 + 0.247 * k), h * 0.3, w * 0.225, h * (k === 1 ? 0.68 : 0.42)); (g.fillStyle = '#8d9a92'), g.fillRect(w * (0.05 + 0.247 * k), h * 0.34, w * 0.06, h * 0.3); } };
const yard = {
  name: 'liosion-trofoniou taxis', at: AT,
  street: [['clear', 'east', 1, 3.5, 1.5, 'tree'], ['clear', 'east', 9.5, 3.3, 1.5, 'tree'], ['clear', 'north', 4, 10.2, 1.5, 'tree']], seed: 6509, style: 2, levels: 1, gf: 2.1, fh: 3, back: 0, first: 9, paint: WHITE,
  ring: [[-14.8, 11.4, 1], HA.concat(1), HB.concat(2), [-14.2, 17.2, 2]],
  frames: { HN: { wall: 0 }, HE: { wall: 1 }, east: line([-3.7, 19.2], [-6.6, 4.3]), north: line([-6.6, 4.3], [-14.6, 4.3]), signN: line([-4.7, 4.1], [-6.6, 4.1]), signS: line([-6.6, 3.98], [-4.7, 3.98]), ...spots },
  storeys: { 0: [[3.5, 'blind']], 1: [[5.179, 'blind']] },
  plain: [['HN', 0, null, -0.8, 2.1, 0, WHITE], ['HE', 0, null, -0.8, 2.1, 0, WHITE]], panes: [],
  boxes: [
    ['HE', -0.2, 5.4, 2.95, 3.1, -4, 0.7, 0xd3d3cd], ['HN', -0.6, 3.6, 2.94, 3.09, 0, 0.6, 0xd3d3cd],
    ...Object.keys(spots).flatMap((f) => [...under(f, YELLOW), lampOn(f)]),
    // white mesh gates, the lamp and the sign on its pole
    ...[0, 2.1, 4.2, 6.3, 8.4, 10.5].map((u) => ['east', u, u + 0.08, -0.4, 1.75, -0.08, 0, WHITE]), ['east', 0, 10.58, 1.7, 1.76, -0.07, -0.01, WHITE], ['east', 0, 10.58, 0.1, 0.16, -0.07, -0.01, WHITE], ['east', 0, 10.58, 0.9, 0.94, -0.07, -0.01, WHITE],
    ...[2.2, 4.1, 6, 7.9].map((u) => ['north', u, u + 0.08, -0.4, 1.8, -0.08, 0, WHITE]), ['north', 2.2, 7.98, 1.75, 1.81, -0.07, -0.01, WHITE], ['north', 2.2, 7.98, 0.15, 0.21, -0.07, -0.01, WHITE], ['north', 2.2, 7.98, 0.95, 0.99, -0.07, -0.01, WHITE],
    ['signN', -0.14, -0.02, -0.6, 6.3, -0.09, 0.03, 0x4a4f50], ['signN', -0.14, -0.02, 0, 3.4, -0.1, 0.04, 0xd3cdb4], ['signN', -0.1, 1.95, 6.1, 6.2, -0.09, 0.03, 0x4a4f50], ['signN', 0, 1.9, 4.7, 5.95, -0.1, 0.02, 0xdcdbd5],
  ],
  rails: [['east', 0, 10.5, 0.14, 1.58, -0.05, 'bars', WHITE], ['north', 2.2, 7.98, 0.18, 1.6, -0.05, 'bars', WHITE]],
  floors: [['HE', [place(-3.7, 19.2), place(-6.6, 4.3), place(-14.7, 4.3), place(-14.8, 21.5)], 0.04, true, 0x8b8880]],
  sweeps: Object.keys(spots).flatMap((f) => body(f, YELLOW)),
  cloths: [['HE', 0.2, 3.4, 2.9, 1.7, 0.6, 0xcdc6a8]],
  boards: [
    ['HE', 0.05, 5.1, 0, 2.6, 0.05, 'glass', 0.25], ['HN', 0.1, 3.4, 0, 2.6, 0.05, 'glass', 0.25], ['HE', 0.4, 3.2, 3.15, 4.05, 0.6, 'trade'], ['HE', 3.4, 5, 3.15, 3.95, 0.55, 'trade'], ['HE', 0.6, 3, 2.1, 2.32, 1.76, 'cloth'],
    ['signN', 0.03, 1.87, 4.74, 5.91, 0.05, 'lamp', 0.5], ['signS', 0.03, 1.87, 4.74, 5.91, 0.05, 'lamp', 0.5], ['north', 0.15, 0.85, 0.2, 1.1, 0.03, 'lamp'],
  ],
  pictures: { glass: [252, 130, hutGlass], trade: [277, 89, trade], cloth: plate(221, 20, '#cdc6a8', [['ΑΓΟΡΕΣ ΠΩΛΗΣΕΙΣ ΑΝΤΑΛΛΑΓΕΣ', 0.52, 'plain', 15, '#8a4b52']]), lamp: [139, 88, netTaxi] },
  glows: [['HE', 2.5, 1.2, 2.6, 2.4, 2, 1.3]],
};

/* The paint shop beside it, and the wall over the yard with its great signs */
const CREAM = 0xcdc4b1;
function plaster(g, w, h) {
  ground(g, w, h, '#b8b2a8'), blotches(g, w, h, ['rgba(226,222,214,.5)', 'rgba(110,104,98,.35)', 'rgba(196,186,172,.5)', 'rgba(82,78,76,.25)'], 11, 90, 0.09);
  const r = dice(19); for (let k = 0; k < 40; k++) { const x = w * r(); (g.fillStyle = `rgba(66,62,60,${0.08 + 0.14 * r()})`), g.fillRect(x, 0, 5 + 14 * r(), h * (0.15 + 0.35 * r())); }
  (g.fillStyle = '#c3aea6'), g.fillRect(w * 0.5, h * 0.05, w * 0.3, h * 0.17), (g.fillStyle = '#8f7f70'), g.fillRect(w * 0.95, 0, w * 0.05, h * 0.8), (g.fillStyle = '#7d6f62'); for (let k = 0; k < 16; k++) g.fillRect(w * (0.95 + 0.02 * (k % 2)), h * (0.03 + 0.046 * k), w * 0.026, h * 0.025);
  (g.fillStyle = '#a08a76'); for (const [x, y, a, b] of [[0.2, 0.74, 0.09, 0.07], [0.4, 0.8, 0.06, 0.1], [0.62, 0.86, 0.2, 0.08], [0.3, 0.9, 0.1, 0.06]]) g.beginPath(), g.ellipse(w * x, h * y, w * a * 0.6, h * b * 0.7, 0, 0, 7), g.fill();
}
function bigTaxi(g, w, h) {
  ground(g, w, h, '#d99b1f'), (g.fillStyle = '#3585ad'), g.fillRect(0, h * 0.8, w, h * 0.2);
  says(g, 'ΤΑΞΙ', w * 0.24, h * 0.36, w * 0.46, 'slab', h * 0.56, TITLE), says(g, 'ΜΙΣΑ - ΟΛΟΚΛΗΡΑ - ΕΥΚΟΛΙΕΣ', w * 0.74, h * 0.09, w * 0.48, 'plain', h * 0.085, '#e9d9a0'), says(g, '0% ΠΡΟΚΑΤΑΒΟΛΗ', w * 0.66, h * 0.24, w * 0.32, 'plain', h * 0.12, '#4d9aa0'), says(g, 'ΤΟΚΟΣ', w * 0.92, h * 0.19, w * 0.13, 'plain', h * 0.12, TITLE), says(g, 'ΤΡΑΠΕΖΗΣ', w * 0.92, h * 0.3, w * 0.12, 'plain', h * 0.07, TITLE);
  strokes(g, w * 0.5, h * 0.4, w * 0.47, h * 0.15, '#3a2c1c', 23), says(g, 'ΑΓΟΡΕΣ-ΠΩΛΗΣΕΙΣ-ΑΝΤΑΛΛΑΓΕΣ-ΑΔΕΙΕΣ', w / 2, h * 0.7, w * 0.97, 'plain', h * 0.16, '#93866f'), strokes(g, w * 0.02, h * 0.86, w * 0.32, h * 0.12, '#eef1f2', 29), strokes(g, w * 0.38, h * 0.86, w * 0.32, h * 0.12, '#eef1f2', 31), says(g, 'ΛΙΟΣΙΩΝ 99', w * 0.85, h * 0.905, w * 0.24, 'plain', h * 0.15, '#f0dbe0');
}
const smallTaxi = (g, w, h) => { ground(g, w, h, '#e3e4e1'), says(g, 'ΤΑΞΙ', w * 0.23, h * 0.27, w * 0.42, 'slab', h * 0.44, RED), says(g, 'ΑΓΟΡΕΣ-ΠΩΛΗΣΕΙΣ', w * 0.72, h * 0.14, w * 0.5, 'plain', h * 0.19, '#4b6f92'), says(g, 'ΑΔΕΙΕΣ', w * 0.72, h * 0.37, w * 0.3, 'plain', h * 0.19, '#4b6f92'), strokes(g, w * 0.04, h * 0.58, w * 0.36, h * 0.13, '#2a2c30', 37), strokes(g, w * 0.5, h * 0.55, w * 0.42, h * 0.18, '#2a2c30', 41), says(g, 'ΦΙΛΙΚΗ ΚΑΙ ΕΠΑΓΓΕΛΜΑΤΙΚΗ ΚΑΤΑΝΟΗΣΗ', w / 2, h * 0.88, w * 0.78, 'plain', h * 0.1, '#7d93a8'); };
function colours(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#3c6472'), f.addColorStop(1, '#4b9bb4'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  says(g, 'ΧΡΩΜΑΤΑ', w / 2, h * 0.32, w * 0.84, 'plain', h * 0.44, '#eef0ec', 800), says(g, 'Χρώματα - Διακοσμητικά', w / 2, h * 0.75, w * 0.94, 'didot', h * 0.36, '#d9a545');
}
function duco(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#dfe2e0'), f.addColorStop(0.55, '#e3d3d8'), f.addColorStop(1, '#cf8ba3'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = '#7fb6c6'), g.fillRect(0, 0, w * 0.2, h * 0.5);
  g.save(), g.translate(w * 0.27, h * 0.52), g.rotate(-0.5), (g.fillStyle = '#c8708c'), g.fillRect(-w * 0.15, -h * 0.3, w * 0.3, h * 0.6), (g.fillStyle = '#ece9e4'), g.fillRect(-w * 0.15, -h * 0.12, w * 0.3, h * 0.26), says(g, 'ikkens', 0, 0, w * 0.26, 'plain', h * 0.2, '#2a2c30'), (g.fillStyle = '#a4a7a6'), g.beginPath(), g.ellipse(0, -h * 0.3, w * 0.15, h * 0.1, 0, 0, 7), g.fill(), (g.fillStyle = '#e4d8cc'), g.beginPath(), g.ellipse(0, -h * 0.3, w * 0.12, h * 0.07, 0, 0, 7), g.fill(), g.restore();
  says(g, 'DUCO-DELUX', w * 0.72, h * 0.16, w * 0.54, 'didot', h * 0.24, '#2b2b2e', 800), says(g, 'AUTOCRYL', w * 0.75, h * 0.42, w * 0.48, 'didot', h * 0.24, '#2b2b2e', 800), strokes(g, w * 0.55, h * 0.76, w * 0.38, h * 0.12, '#f0dfe4', 43);
}
const banner = (top, what) => (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#22507e'), f.addColorStop(1, '#3f8fb4'), (g.fillStyle = f), g.fillRect(0, 0, w, h); top.forEach((t, k) => says(g, t, w / 2, h * (0.07 + 0.065 * k), w * 0.88, 'plain', w * 0.2, '#eef0ee')); what(g, w, h); (g.fillStyle = '#d9c84a'), g.fillRect(w * 0.12, h * 0.95, w * 0.76, 4); };
const plierPic = (g, w, h) => { (g.lineCap = 'round'), (g.strokeStyle = '#c4483a'), (g.lineWidth = w * 0.13); g.beginPath(), g.moveTo(w * 0.45, h * 0.5), g.quadraticCurveTo(w * 0.2, h * 0.68, w * 0.3, h * 0.88), g.moveTo(w * 0.55, h * 0.5), g.quadraticCurveTo(w * 0.85, h * 0.68, w * 0.72, h * 0.88), g.stroke(), (g.strokeStyle = '#d6d9da'), g.beginPath(), g.moveTo(w * 0.45, h * 0.5), g.lineTo(w * 0.6, h * 0.3), g.moveTo(w * 0.55, h * 0.5), g.lineTo(w * 0.42, h * 0.3), g.stroke(); };
const keyPic = (g, w, h) => { (g.strokeStyle = '#e0dfd6'), (g.lineWidth = w * 0.13), g.beginPath(), g.arc(w / 2, h * 0.34, w * 0.24, 0, 7), g.stroke(), (g.fillStyle = '#e0dfd6'), g.fillRect(w * 0.43, h * 0.42, w * 0.14, h * 0.32), g.fillRect(w * 0.5, h * 0.62, w * 0.24, h * 0.03), g.fillRect(w * 0.5, h * 0.69, w * 0.2, h * 0.03); };
const gunPic = (g, w, h) => { (g.fillStyle = '#d3d8da'), g.fillRect(w * 0.26, h * 0.52, w * 0.48, h * 0.26), g.fillRect(w * 0.38, h * 0.36, w * 0.16, h * 0.18), g.fillRect(w * 0.2, h * 0.34, w * 0.66, h * 0.05), (g.fillStyle = '#8f989c'), g.fillRect(w * 0.26, h * 0.6, w * 0.48, h * 0.03); };
const lockPic = (g, w, h) => { (g.strokeStyle = '#d3d8da'), (g.lineWidth = w * 0.09), g.beginPath(), g.arc(w * 0.5, h * 0.58, w * 0.2, Math.PI, 0), g.stroke(), (g.fillStyle = '#d6a63c'), g.fillRect(w * 0.2, h * 0.58, w * 0.6, h * 0.16), (g.strokeStyle = '#eef0ee'), (g.lineWidth = 3), g.beginPath(), g.ellipse(w * 0.5, h * 0.3, w * 0.32, h * 0.045, 0, 0, 7), g.stroke(); };
const paints = (g, w, h) => { ground(g, w, h, '#57504a'), (g.fillStyle = '#c9c4ba'), g.fillRect(w * 0.45, h * 0.03, w * 0.1, h * 0.97), (g.fillStyle = '#e2ded4'); const r = dice(47); for (const y of [0.4, 0.6, 0.8, 0.95]) for (let x = 0.04; x < 0.94; x += 0.09) (g.fillStyle = ['#c9c3b6', '#a5473c', '#54799a', '#d2b24c', '#8f8a80'][Math.floor(5 * r())]), g.fillRect(w * x, h * (y - 0.1), w * 0.06, h * 0.1); mesh(g, 0, 0, w, h, 'rgba(70,66,60,.85)'); };
const ironDoor = (g, w, h) => { ground(g, w, h, '#8a4a3c'), (g.fillStyle = '#2c2724'), g.fillRect(w * 0.1, h * 0.04, w * 0.8, h * 0.68), (g.strokeStyle = '#d3cbb8'), (g.lineWidth = 2.5); for (let k = 1; k < 5; k++) for (const [x, y, a, b] of [[0.1, 0.72, -Math.PI / 2, 0], [0.9, 0.72, Math.PI, 1.5 * Math.PI], [0.5, 0.32, Math.PI, 0]]) g.beginPath(), g.arc(w * x, h * y, w * 0.17 * k * (x === 0.5 ? 0.55 : 1), a, b), g.stroke(); };
const redShut = (g, w, h) => { ground(g, w, h, '#4b2522'), (g.fillStyle = '#7a3a35'); for (const x of [0.05, 0.36, 0.67]) g.fillRect(w * x, 4, w * 0.28, h - 6); (g.fillStyle = '#42201d'); for (const x of [0.09, 0.4, 0.71]) for (let y = 14; y < h * 0.9; y += 7) g.fillRect(w * x, y, w * 0.2, 2.5); };
const sideWall = (g, w, h) => {
  const X = (u) => (w * u) / 11, Y = (y) => h * (1 - y / 4.4);
  ground(g, w, h, '#c6bca8'), blotches(g, w, h, ['rgba(150,140,122,.3)', 'rgba(222,214,198,.4)'], 53, 40, 0.09);
  (g.fillStyle = '#e6e6e0'), g.fillRect(X(0.05), Y(4.1), X(1.7), Y(2.8) - Y(4.1)), (g.fillStyle = '#e0c23a'), g.fillRect(X(0.1), Y(3.85), X(1.6), Y(3.3) - Y(3.85)), says(g, 'DURO', X(0.8), Y(3.72), X(1.1), 'plain', h * 0.08, '#2a3a63', 800), says(g, 'STICK', X(1), Y(3.42), X(1.1), 'plain', h * 0.08, '#2a3a63', 800), strokes(g, X(0.2), Y(3.15), X(1.3), h * 0.03, '#66707c', 57);
  (g.fillStyle = '#eceae4'), g.fillRect(X(0.05), Y(2.72), X(2.2), Y(2.2) - Y(2.72)), says(g, 'ΒΙΒΕΧΡΩΜ', X(1.15), Y(2.45), X(2), 'plain', h * 0.1, '#b0303c', 800);
  (g.fillStyle = '#33302c'), g.fillRect(X(2), Y(3.55), X(0.8), Y(2.95) - Y(3.55)), g.fillRect(X(8), Y(3.8), X(1.1), Y(3.2) - Y(3.8)), (g.fillStyle = '#d9d8d2'), g.fillRect(X(2.6), Y(3.35), X(1.1), Y(2.7) - Y(3.35)), (g.fillStyle = '#77787a'), g.beginPath(), g.arc(X(3.3), Y(3.02), h * 0.055, 0, 7), g.fill();
  scrawl(g, X(0.1), Y(1.9), X(2), h * 0.14, '#a5483f', 59), scrawl(g, X(0.2), Y(1.1), X(1.8), h * 0.16, '#a5483f', 61), scrawl(g, X(4.6), Y(3), X(3.6), h * 0.09, '#3a3936', 63);
  g.save(), g.translate(X(2.7), Y(2.15)), balloons(g, X(5.3), h * 0.36, '#37a3a0', '#1d2f33', 67, 5), g.restore(), g.save(), g.translate(X(8), Y(2.5)), balloons(g, X(2.8), h * 0.36, '#8d8a50', '#22221f', 69, 3), g.restore();
};
const byHand = (g, w, h) => { ground(g, w, h, '#e2d23c'), (g.fillStyle = '#2f9a4f'), g.fillRect(0, 0, w, h * 0.45), says(g, 'ALI CAR WASH', w / 2, h * 0.24, w * 0.9, 'plain', h * 0.34, '#f2eeda', 800), says(g, 'ΠΛΥΣΙΜΟ ΜΕ ΧΕΡΙ', w / 2, h * 0.72, w * 0.9, 'plain', h * 0.32, '#b8302c', 800); };
const STEEL = 0x6d7072;
/** Where a corner of the car wash lies before the north wall of the paint shop. */
const across = (x, z) => { const l = Math.hypot(9.3, 1.8), a = -9.3 / l, b = -1.8 / l; return [(x + 14.7) * a + (z - 2.9) * b, -(x + 14.7) * b + (z - 2.9) * a]; };
const over = (from, to) => ({ wall: 3, from: across(...from), to: across(...to) });
const paint = {
  name: 'liosion-trofoniou paints', at: AT, seed: 15311, style: 2, levels: 2, gf: 4.9, fh: 3.5, back: 0, first: 9, paint: CREAM,
  street: [['clear', 'N', 5.2, 1.4, 1, 'tree']],
  ring: [[-14.7, 2.9, 1], [-16.4, 13.9, 0], [-26.1, 11.9, 1], [-24, 1.1, 1]],
  // The fence across the street is built with this house: from the green wall it would be more than twenty metres off, which is as far as a thing may stand from its house.
  frames: { E: { wall: 0 }, S: { wall: 2 }, N: { wall: 3 }, front: over([-23.9, -11.8], [-9.8, -11.2]), road: over([-9.8, -11.2], [-10.6, -15.2]), cabin: over([-25.8, -12.9], [-23.6, -12.9]) },
  floors: [['N', [across(-9.8, -11.2), across(-10.6, -15.2), across(-24, -14), across(-23.9, -11.8)], 0.04, true, 0x85827b]],
  rounds: [[-8.5, -9.9, 0.13, 0x2f4a40], [-6.4, -8.9, 0.13, 0x2f4a40], [-9.1, -8.6, 0.2, 0xa39d92]].map(([x, z, thick, col]) => ['N', ...across(x, z), thick, -0.4, 9.5, col]),
  storeys: { 0: [[11.131, 'blind']], 2: [[11.002, 'blind']], 3: [[9.473, 'blind']] },
  plain: [['E', 0, null, -0.8, 4.9, 0, 0xb8b2a8], ['S', 0, null, -0.8, 4.9, 0, CREAM], ['N', 0, null, -0.8, 4.9, 0, CREAM]], panes: [],
  boxes: [
    ...[0, 0.9, 8.9, 10.2, 11.5, 12.8, 14.03].map((u) => ['front', u, u + 0.07, -0.5, 1.9, -0.07, 0, STEEL]), ['front', 8.9, 14.1, 1.84, 1.9, -0.06, 0, STEEL], ['front', 0, 0.97, 1.84, 1.9, -0.06, 0, STEEL], ['road', 0, 4.07, 1.69, 1.75, -0.06, 0, STEEL], ['road', 2, 2.07, -0.5, 1.75, -0.07, 0, STEEL],
    ['cabin', 0, 2.2, -0.4, 2.6, -3.2, 0, 0xd8d6cf], ['cabin', -0.1, 2.3, 2.6, 2.72, -3.3, 0.1, 0xb9b6ae],
    ['N', 1.1, 8.6, 4.75, 4.95, 0, 1.3, CREAM], ['N', 1.1, 8.6, 4.95, 5.7, 1.18, 1.3, CREAM], ['N', 1.1, 1.22, 4.95, 5.7, 0, 1.18, CREAM], ['N', 8.48, 8.6, 4.95, 5.7, 0, 1.18, CREAM], ['N', 1.2, 9.1, 8.35, 8.55, 0, 1.35, 0xc2b9a7],
    ['N', -0.02, 0.3, -0.8, 2.95, 0, 0.12, 0xbfb6a3], ['N', 1.3, 8.5, -0.8, 0.12, 0, 0.35, 0xa9a297], ['N', 8.5, 9.47, -0.8, 4.5, 0, 0.1, CREAM], ['N', -1.8, 2.05, 3, 4.35, 0.02, 0.2, 0xb0aeac], ['N', 2.1, 8.4, 2.9, 4.3, 0.02, 0.2, 0x3c6472], ['N', -0.75, -0.1, 0.1, 2.95, 0, 0.1, 0x22507e],
    ['S', 0.6, 3.3, 4.7, 4.9, 0, 0.95, CREAM], ['S', 0.4, 3.5, 8.3, 8.5, 0, 1, 0xc2b9a7], ['S', 7.1, 9.7, 4.7, 4.9, 0, 0.95, CREAM], ['S', 6.9, 9.9, 8.3, 8.5, 0, 1, 0xc2b9a7],
    ['E', 0.05, 10.3, 4.35, 7.45, 0.04, 0.16, 0x7a5a24], ['E', 5.05, 10.3, 2.1, 3.5, 0.04, 0.12, 0x9a9b98], ['E', 0, 11.13, 9.28, 9.42, -0.3, 0.1, 0x86807a],
  ],
  rails: [['front', 8.9, 14, 0.05, 1.8, -0.03, 'bars', 0x7d8082], ['front', 0, 0.9, 0.05, 1.8, -0.03, 'bars', 0x7d8082], ['road', 0, 4, 0.05, 1.65, -0.03, 'bars', 0x7d8082], ['N', 1.1, 8.6, 5.7, 0.5, 1.24, 'ornate', 0xe0ddd2], ['S', 0.6, 3.3, 4.9, 0.9, 0.9, 'ornate', 0x6d665c], ['S', 7.1, 9.7, 4.9, 0.9, 0.9, 'ornate', 0x6d665c]],
  boards: [
    ['E', 0, 11.13, 0, 9.3, 0.02, 'plaster'], ['E', 0.1, 10.25, 4.4, 7.4, 0.19, 'big', 0.12], ['E', 5.1, 10.25, 2.13, 3.47, 0.15, 'small', 0.1],
    ['N', 2.12, 8.38, 2.92, 4.28, 0.23, 'colours', 0.1], ['N', -1.78, 2.03, 3.02, 4.33, 0.23, 'duco', 0.1], ['N', -0.73, -0.12, 0.12, 2.93, 0.13, 'pliers'], ['N', 1.5, 2.1, 0.15, 2.88, 0.1, 'keys'], ['N', 4.6, 5.15, 0.15, 2.88, 0.1, 'guns'], ['N', 7.75, 8.35, 0.15, 2.88, 0.1, 'locks'],
    ['N', 0.35, 1.35, 0, 2.9, 0.05, 'door'], ['N', 2.15, 4.5, 0.12, 2.88, 0.05, 'paints', 0.1], ['N', 5.25, 7.65, 0.12, 2.88, 0.05, 'paints', 0.1], ['N', 1.75, 3.15, 5, 7.5, 0.04, 'red'], ['N', 6.05, 7.5, 5, 7.5, 0.04, 'red'], ['S', 1.8, 3, 5, 7.4, 0.04, 'red'], ['S', 4.7, 5.9, 5.8, 7.3, 0.04, 'red'], ['S', 8, 9.2, 5, 7.4, 0.04, 'red'], ['S', 0, 11, 0, 4.4, 0.04, 'side'], ['front', 11, 13.8, 0.75, 1.75, 0.04, 'hand'],
  ],
  pictures: { plaster: [277, 232, plaster], big: [645, 191, bigTaxi], small: [387, 101, smallTaxi], colours: [553, 120, colours], duco: [350, 120, duco], pliers: [55, 249, banner(['ΕΡΓΑΛΕΙΑ', 'ΣΥΝΕΡΓΕΙΩΝ'], plierPic)], keys: [55, 249, banner(['ΚΛΕΙΔΙΑ', 'ΠΑΝΤΟΣ', 'ΤΥΠΟΥ'], keyPic)], guns: [55, 249, banner(['ΠΙΣΤΟΛΕΤΑ', 'ΒΑΦΗΣ'], gunPic)], locks: [55, 249, banner(['ΛΟΥΚΕΤΑ', 'ΑΣΦΑΛΕΙΑΣ'], lockPic)], door: [69, 189, ironDoor], paints: [145, 170, paints], red: [76, 132, redShut], side: [560, 224, sideWall], hand: [280, 100, byHand] },
  glows: [['N', 5, 1.3, 2.8, 1.8, 1.7, 1.3]],
};

/* South-east of the bend, from north to south: offices on pillars, flats, tyres, a café and a chemist's */
const HOOP = 0xd29a1e, CHALK = 0xd9d5ca, blinds = (g, w, h) => { ground(g, w, h, '#c9c5ba'); for (const x of [0.015, 0.51]) { (g.fillStyle = '#5b6780'), g.fillRect(w * x, h * 0.04, w * 0.475, h * 0.92), (g.fillStyle = '#46516a'); for (let y = h * 0.07; y < h * 0.95; y += 6) g.fillRect(w * x, y, w * 0.475, 2); } }, half = (g, w, h) => { blinds(g, w, h); for (const x of [0.03, 0.17, 0.31, 0.52, 0.67, 0.82]) (g.fillStyle = '#c9cdd0'), g.fillRect(w * x, h * 0.34, w * 0.09, h * 0.6), (g.fillStyle = '#2b3036'), g.fillRect(w * (x + 0.09), h * 0.34, w * 0.045, h * 0.6); }, skylight = (g, w, h) => { ground(g, w, h, '#c9c5ba'); for (const x of [0.03, 0.53]) { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#6fa3b8'), f.addColorStop(1, '#4d7f95'), (g.fillStyle = f), g.fillRect(w * x, h * 0.05, w * 0.44, h * 0.9); } };
const lace = (g, w, h) => { ground(g, w, h, '#2c2a27'), (g.strokeStyle = '#d8d4c8'), (g.lineWidth = 3); const a = w / 4; for (let x = 0; x < 4; x++) for (let y = 0; y * a < h; y++) g.strokeRect(x * a, y * a, a, a), g.beginPath(), g.moveTo(x * a, y * a), g.lineTo(x * a + a, y * a + a), g.moveTo(x * a + a, y * a), g.lineTo(x * a, y * a + a), g.stroke(), g.strokeRect(x * a + a * 0.3, y * a + a * 0.3, a * 0.4, a * 0.4); };
const DESK = [0, 1, 2, 3].map((k) => 5 + 3.1 * k), BAYS = [2.95, 6.7, 10.35], POSTS = [[2.35, 2.9], [6.1, 6.65], [9.75, 10.3], [13.43, 13.98]];
const offices = {
  name: 'liosion-trofoniou offices', at: AT, seed: 26763, style: 2, levels: 6, gf: 5, fh: 3.1, back: 0, first: 9, paint: CHALK,
  ring: [[25.9, -15.6, 2], [17.7, -15.4, 2], [18.3, -12.5, 0], [6.8, -7.45, 1], [4.2, -21.2, 1], [9.4, -22.8, 2], [8.8, -25.6, 1], [23.7, -25.3, 0]],
  // The map ends this house two metres too early: on the photos its last pillar stands where the map has the flats.
  frames: { W: { wall: 3 }, V: { wall: 4 }, back: { wall: 3, from: [2.4, -4.5], to: [13.95, -4.5] }, right: { wall: 3, from: [13.9, -4.5], to: [13.9, 0] }, left: { wall: 3, from: [2.4, 0], to: [2.4, -4.5] } },
  street: [
    ['clear', 'W', -3.4, 4.4, 1.5, 'tree'], ['clear', 'V', 9.4, 3.8, 1.5, 'tree'],
    ['orange', 'W', -0.6, 2.9, 1.3], ['orange', 'W', 2, 2.8, 1.55], ['orange', 'W', 5, 2.8, 1.3], ['orange', 'V', 2.8, 2.7, 1.45],
    ['thicket', 'W', 0.6, 2.2, 1], ['thicket', 'W', 3.4, 2.2, 1], ['bush', 'W', 8.6, 0.8, 0.9],
  ],
  storeys: { 3: [[13.993, 'blind']], 4: [[5.441, 'blind']] },
  plain: [['back', 0, null, -0.8, 5, 0, 0xb3aea2], ['right', 0, null, -0.8, 5, 0, 0xc4bfb3], ['left', 0, null, -0.8, 5, 0, 0xc4bfb3], ['V', 0, null, -0.8, 5, 0, CHALK], ['W', 0, 2.36, -0.8, 5, 0, CHALK]],
  panes: [['back', 4.6, 6.4, 0, 2.8, 0.05, DOOR], ['back', 0.8, 3.8, 0.5, 3, 0.05, BIG, OFFICE]],
  boxes: [
    ...POSTS.flatMap(([a, z]) => [['W', a, z, -0.8, 5, -0.7, 0.06, CHALK], ['W', a, z, 5, 20.4, 0, 0.14, CHALK]]), ...DESK.map((y) => ['W', 0, 13.98, y - 0.02, y + 0.12, 0, 0.18, 0xc9c4b7]), ...DESK.flatMap((y) => [['W', 0, 13.98, y + 2.65, y + 2.77, 0, 0.18, 0xc9c4b7], ...BAYS.map((u) => ['W', u + 0.9, u + 2.4, y + 0.22, y + 0.95, 0, 0.05, 0xc6c1b5])]),
    ['W', 2.4, 13.98, 4.5, 5, -0.5, -0.02, CHALK], ['back', 6.6, 8, 0, 4.6, 0, 0.15, 0xa8432f], ['back', 6.4, 9.6, 3, 3.9, 0.02, 0.2, 0x8f2f2a],
    // the closed terrace of the café at the blunt corner, blue as its awning
    ...[0.8, 2.1, 3.4, 4.6].map((u) => ['V', u, u + 0.08, -0.4, 2.5, 1.62, 1.7, 0x25348f]), ['V', 0.8, 4.68, 2.42, 2.5, 1.62, 1.7, 0x25348f], ['V', 3.4, 4.68, -0.4, 0.9, 1.6, 1.66, 0x25348f],
    ...[-2.4, -0.4, 1.5, 4, 6].flatMap((u) => [['W', u - 0.4, u - 0.33, -0.3, 0.8, 3.4, 3.47, HOOP], ['W', u + 0.33, u + 0.4, -0.3, 0.8, 3.4, 3.47, HOOP], ['W', u - 0.4, u + 0.4, 0.8, 0.87, 3.4, 3.47, HOOP]]),
    ...[3.6, 5.8].flatMap((u) => [['V', u - 0.4, u - 0.33, -0.3, 0.8, 3.3, 3.37, HOOP], ['V', u + 0.33, u + 0.4, -0.3, 0.8, 3.3, 3.37, HOOP], ['V', u - 0.4, u + 0.4, 0.8, 0.87, 3.3, 3.37, HOOP]]),
  ],
  floors: [['W', [[2.4, 0], [13.98, 0], [13.98, -4.5], [2.4, -4.5]], 4.98, false, 0xaaa599]],
  cloths: [['V', 0.7, 4.8, 4.3, 1.75, 1.8, 0x26304f]],
  rails: [['W', 0, 13.98, 21.4, 0.9, 0.02, 'bars', 0x8d9092]],
  boards: [...DESK.flatMap((y, k) => BAYS.map((u, j) => ['W', u, u + 3.1, y + 1.05, y + 2.55, 0.04, k < 2 && j ? 'half' : 'blinds'])), ...DESK.map((y) => ['V', 1.1, 4.3, y + 1.05, y + 2.55, 0.04, 'blinds']), ...BAYS.map((u) => ['W', u, u + 3.1, 18.4, 19.6, 0.04, 'sky']), ['V', 0.9, 4.5, 0, 2.6, 0.04, 'terrace', 0.15], ['back', 8.4, 11.2, 0, 2.9, 0.05, 'lace']],
  pictures: { blinds: [151, 73, blinds], half: [151, 73, half], sky: [139, 54, skylight], lace: [126, 131, lace], terrace: [180, 130, (g, w, h) => { ground(g, w, h, '#1d2023'), (g.fillStyle = '#56646b'); for (const x of [0.04, 0.28, 0.74]) g.fillRect(w * x, h * 0.1, w * 0.2, h * 0.5); (g.fillStyle = '#25348f'), g.fillRect(0, 0, w, h * 0.06), g.fillRect(w * 0.7, h * 0.64, w * 0.3, h * 0.36); }] },
  glows: [['back', 5.5, 1.5, 2.8, 1.8, 1.7, 1.3]],
};

const SAND = 0xb3a184, RAIL = 0xd6d5cf, STOREYS = [0, 1, 2, 3].map((k) => 4.2 + 3.1 * k);
const stripes = (g, w, h) => { ground(g, w, h, '#e6e8ea'), (g.fillStyle = '#3f6795'); for (let x = 0; x < w; x += 16) g.fillRect(x, 0, 8, h); };
const hangout = (g, w, h) => { ground(g, w, h, '#33352f'), (g.fillStyle = '#6b6f62'), g.fillRect(w * 0.04, h * 0.04, w * 0.92, h * 0.9), (g.fillStyle = 'rgba(214,220,212,.35)'), g.beginPath(), g.moveTo(w * 0.1, h), g.lineTo(w * 0.4, 0), g.lineTo(w * 0.6, 0), g.lineTo(w * 0.3, h), g.fill(); const r = dice(71); for (let k = 0; k < 90; k++) (g.fillStyle = ['#4d6b3e', '#3b5432', '#66824f'][k % 3]), g.beginPath(), g.arc(w * (0.06 + 0.88 * r()), h * (0.62 + 0.3 * r()), 5 + 5 * r(), 0, 7), g.fill(); (g.fillStyle = '#e2e2dc'); for (const x of [0, 0.5, 0.97]) g.fillRect(w * x, 0, w * 0.03, h); };
const porch = (g, w, h) => { ground(g, w, h, '#4a4038'), (g.fillStyle = '#23211f'), g.fillRect(w * 0.06, h * 0.1, w * 0.88, h * 0.86), (g.fillStyle = '#46544f'), g.fillRect(w * 0.1, h * 0.36, w * 0.42, h * 0.38), (g.fillStyle = '#77766e'), g.fillRect(w * 0.12, h * 0.14, w * 0.3, h * 0.1), (g.fillStyle = '#c9c4b5'), g.fillRect(w * 0.6, h * 0.24, w * 0.32, h * 0.72); g.save(), g.translate(w * 0.62, h * 0.26), g.scale(0.28, 0.68), lace(g, w, h), g.restore(); };
const flats = {
  name: 'liosion-trofoniou flats', at: AT,
  street: [['planter', 'W', 0.9, 0.7], ['planter', 'W', 3.8, 0.7]], seed: 26762, levels: 5, gf: 4.2, fh: 3.1, back: 0, first: 9, sun: true, paint: SAND,
  ring: [[18.3, -12.5, 2], [22.7, -13.4, 2], [25.4, -6.2, 2], [21.6, -4.8, 2], [22.4, -2.3, 0], [8.5, 1.2, 1], [6.8, -7.45, 0]],
  frames: { W: { wall: 5 }, S: { wall: 4 } },
  storeys: { 5: [[1.2, 'blind'], [4.75, 'flats'], [8.3, 'flats'], [8.815, 'blind']] },
  plain: [['W', 0, null, -0.8, 4.2, 0, 0x9a8d78]], panes: [],
  boxes: [
    ...STOREYS.flatMap((y) => [['W', 1.2, 8.3, y - 0.26, y + 0.1, 0.02, 1.4, 0xc9bda6], ['W', 1.2, 8.3, y + 1.05, y + 1.1, 1.31, 1.37, RAIL], ['W', 1.2, 1.25, y + 1.05, y + 1.1, 0.02, 1.31, RAIL], ['W', 8.25, 8.3, y + 1.05, y + 1.1, 0.02, 1.31, RAIL], ['W', 4.72, 4.79, y + 0.1, y + 2.1, 0.02, 1.1, 0xb9ab8f]]),
    ['W', 1.2, 8.3, 16.45, 16.75, 0.02, 1.5, 0xb9a47c], ['W', 0, 0.45, -0.8, 4.2, 0, 0.1, 0x8f9594], ['W', 4.25, 4.75, -0.8, 3.9, 0, 0.14, 0x9c2f33], ['W', 8.3, 8.8, -0.8, 3.9, 0, 0.14, 0x8f9594], ['W', 1.9, 4.1, 2.2, 2.75, 0.06, 0.2, 0xa39c8e],
  ],
  rails: STOREYS.map((y) => ['W', 1.2, 8.3, y + 0.1, 0.98, 1.34, 'bars', RAIL]),
  cloths: [['W', 4.9, 8.2, 6.95, 1.5, 0.9, 0x2f7f5f], ['W', 1.3, 4.65, 10.05, 1.7, 1.3, 0x2f8a66], ['W', 4.9, 8.2, 10.05, 1.4, 0.5, 0x7f9a72], ['W', 1.3, 4.6, 13.15, 1.5, 0.5, 0x5f8f6e], ['W', 4.9, 8.2, 13.15, 1.4, 0.4, 0xb3a985], ['W', 4.8, 8.3, 16.4, 1.5, 0.4, 0x2f7f5f]],
  boards: [['W', 0.5, 4.2, 0, 3.2, 0.05, 'porch', 0.1], ['W', 4.8, 8.25, 0, 2.7, 0.05, 'cafe', 0.25], ['W', 8.35, 8.75, 0.7, 1.9, 0.16, 'menu'], ['W', 4.3, 4.7, 0.7, 1.9, 0.16, 'menu'], ['W', 4.8, 8.25, 2.72, 3.75, 0.95, 'stripes', 0, 0.7], ['W', 4.8, 8.25, 2.45, 2.72, 0.95, 'stripes']],
  pictures: { porch: [227, 151, porch], cafe: [239, 142, hangout], menu: [50, 88, (g, w, h) => { ground(g, w, h, '#a8303a'), [0, 1, 2, 3, 4].forEach((k) => strokes(g, w * 0.12, h * (0.1 + 0.17 * k), w * 0.76, h * 0.08, '#e9dcd2', 73 + k)); }], stripes: [252, 25, stripes] },
  glows: [['W', 6.5, 1.4, 3, 2.2, 1.8, 1.1]],
};

const TIN = '#b9bdbf', COAL = 0x1c1e24;
const corrugated = (g, w, h) => { for (let y = 0; y < h; y += 14) { const f = g.createLinearGradient(0, y, 0, y + 14); f.addColorStop(0, '#d9dcdd'), f.addColorStop(0.55, TIN), f.addColorStop(1, '#777c80'), (g.fillStyle = f), g.fillRect(0, y, w, 14); } };
const pirelli = (g, w, h) => { ground(g, w, h, '#d9c02a'), (g.fillStyle = '#b8272f'), g.fillRect(w * 0.13, h * 0.24, w * 0.76, h * 0.12), says(g, 'PIRELLI', w * 0.52, h * 0.55, w * 0.78, 'slab', h * 0.6, '#b8272f', 800); };
const driver = (g, w, h) => { ground(g, w, h, '#2b2d38'), says(g, 'DRIVER', w * 0.5, h * 0.4, w * 0.74, 'plain', h * 0.52, '#eceef0', 800), says(g, 'ΟΙ ΕΙΔΙΚΟΙ ΤΩΝ ΤΡΟΧΩΝ', w * 0.52, h * 0.79, w * 0.66, 'plain', h * 0.17, '#b9bcc4', 500); };
const script = (g, w, h) => { corrugated(g, w, h), g.save(), g.translate(w * 0.5, h * 0.48), g.transform(1, 0, -0.25, 1, 0, 0), (g.strokeStyle = '#2f3236'), (g.lineWidth = 9), (g.lineJoin = 'round'), says(g, 'Ελαστικά', 0, 0, w * 0.9, 'brush', h * 0.56, '#2f3236'), g.strokeText('Ελαστικά', 0, 0, w * 0.9), says(g, 'Ελαστικά', -2, -2, w * 0.9, 'brush', h * 0.56, '#eef0f0'), (g.fillStyle = '#3a3d42'), g.fillRect(-w * 0.32, h * 0.33, w * 0.72, 5), g.restore(); };
const pylon = (g, w, h) => { ground(g, w, h, '#191a1e'), says(g, 'DRIVER', w / 2, h * 0.03, w * 0.8, 'plain', w * 0.17, '#e6e8ea'); [['PIRELLI', '#d9c02a', '#b8272f'], ['GOODYEAR', '#2c4a8c', '#e0c33a'], ['DUNLOP', '#e3cf52', '#26262a'], ['MICHELIN', '#2f56a0', '#eef0f2'], ['HANKOOK', '#e8e8e4', '#b8472f'], ['Continental', '#d99a22', '#26262a']].forEach(([t, b, c], k) => { (g.fillStyle = b), g.fillRect(w * 0.1, h * (0.065 + 0.075 * k), w * 0.8, h * 0.066), says(g, t, w / 2, h * (0.1 + 0.075 * k), w * 0.7, 'plain', w * 0.13, c); }); (g.strokeStyle = '#d6d8da'), (g.lineWidth = 2); for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) g.strokeRect(w * (0.12 + 0.2 * x), h * (0.55 + 0.085 * y), w * 0.15, h * 0.06), g.beginPath(), g.arc(w * (0.195 + 0.2 * x), h * (0.58 + 0.085 * y), w * 0.045, 0, 7), g.stroke(); strokes(g, w * 0.16, h * 0.92, w * 0.66, h * 0.02, '#c9cbce', 79); };
const face = (g, w, h) => { slats('#4a4d52', '#36383d', 7)(g, w, h); g.save(), g.translate(w * 0.05, h * 0.22), balloons(g, w * 0.56, h * 0.5, '#e4e5e4', '#1d1e22', 83, 2), g.restore(), (g.fillStyle = '#a9abab'), g.beginPath(), g.ellipse(w * 0.79, h * 0.46, w * 0.15, h * 0.17, 0, 0, 7), g.fill(), (g.strokeStyle = '#17181b'), (g.lineWidth = 4), g.stroke(), g.beginPath(), g.moveTo(w * 0.7, h * 0.4), g.lineTo(w * 0.77, h * 0.44), g.moveTo(w * 0.88, h * 0.4), g.lineTo(w * 0.81, h * 0.44), g.moveTo(w * 0.72, h * 0.55), g.quadraticCurveTo(w * 0.79, h * 0.5, w * 0.86, h * 0.55), g.stroke(), scrawl(g, w * 0.3, h * 0.74, w * 0.45, h * 0.12, '#d6d8d8', 89), scrawl(g, w * 0.02, h * 0.84, w * 0.28, h * 0.08, '#e6e8e8', 97), scrawl(g, w * 0.78, h * 0.74, w * 0.18, h * 0.12, '#3fae8f', 101), scrawl(g, w * 0.1, h * 0.12, w * 0.4, h * 0.06, '#c9bd3a', 103); };
const cloud = (g, w, h) => { slats('#4a4d52', '#36383d', 7)(g, w, h); g.save(), g.translate(w * 0.06, h * 0.32), balloons(g, w * 0.8, h * 0.52, '#a9acad', '#17181b', 107, 3), g.restore(), scrawl(g, w * 0.55, h * 0.1, w * 0.36, h * 0.1, '#d6d8d8', 109), scrawl(g, w * 0.02, h * 0.26, w * 0.5, h * 0.08, '#3fae8f', 113), scrawl(g, w * 0.7, h * 0.28, w * 0.28, h * 0.08, '#c9bd3a', 127), scrawl(g, w * 0.08, h * 0.88, w * 0.8, h * 0.08, '#c9d6d6', 131); };
const tyres = {
  name: 'liosion-trofoniou tyres', at: AT, seed: 26761, style: 2, levels: 1, gf: 4.1, fh: 3, back: 0, first: 9, paint: 0x9a9d9f,
  street: [['clear', 'W', 5.7, 3.3, 1.5, 'tree'], ['clear', 'W', 14.2, 2.8, 1.5, 'tree']],
  ring: [[27.3, -3.6, 0], [27.9, 6.3, 0], [10.1, 11.5, 1], [8.5, 1.2, 0]],
  frames: { W: { wall: 2 } },
  storeys: { 2: [[10.424, 'blind']] },
  plain: [['W', 0, null, -0.8, 4.1, 0, COAL]], panes: [],
  boxes: [['W', 0.05, 9.45, 3.55, 5.06, 0, 0.34, 0xc9cccd], ['W', 0.1, 9.4, 2.95, 3.55, 0, 0.22, COAL], ['W', 0.1, 1.5, -0.8, 2.95, 0, 0.2, COAL], ['W', 4.7, 5.9, -0.8, 2.95, 0, 0.26, COAL], ['W', 8.75, 9.4, -0.8, 2.95, 0, 0.2, COAL], ['W', 9.45, 10.42, -0.8, 5.05, 0, 0.12, 0x8d9296], ['W', 0, 2.45, 3.98, 4.7, 0.36, 0.52, 0xb39f22], ['W', 6.95, 9.4, 3.98, 4.7, 0.36, 0.52, 0x24262f]],
  boards: [['W', 0.07, 9.43, 3.57, 5.04, 0.36, 'tin'], ['W', 0.02, 2.43, 4, 4.68, 0.54, 'pirelli', 0.35], ['W', 2.9, 6.6, 3.9, 4.75, 0.42, 'script', 0.2], ['W', 6.97, 9.38, 4, 4.68, 0.54, 'driver', 0.35], ['W', 4.78, 5.82, 0.1, 2.93, 0.28, 'pylon', 0.15], ['W', 1.55, 4.65, 0, 2.9, 0.05, 'face'], ['W', 5.95, 8.7, 0, 2.9, 0.05, 'cloud']],
  pictures: { tin: [189, 71, corrugated], pirelli: [240, 68, pirelli], script: [369, 89, script], driver: [240, 68, driver], pylon: [111, 295, pylon], face: [195, 183, face], cloud: [176, 183, cloud] },
  glows: [['W', 4.5, 1.4, 3, 1.6, 1.6, 1.4]],
};

const MARBLE = 0x8b949b, WINE = '#6a3a50';
const veins = (g, w, h) => { ground(g, w, h, '#8b949b'); const r = dice(137); for (let k = 0; k < 26; k++) (g.strokeStyle = ['rgba(214,220,224,.55)', 'rgba(70,78,88,.4)'][k % 2]), (g.lineWidth = 1 + 3 * r()), g.beginPath(), g.moveTo(w * r(), h * r()), g.quadraticCurveTo(w * r(), h * r(), w * r(), h * r()), g.stroke(); };
const afrin = (g, w, h) => { ground(g, w, h, WINE); const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, 'rgba(0,0,0,.14)'), f.addColorStop(0.4, 'rgba(255,255,255,.05)'), f.addColorStop(1, 'rgba(0,0,0,.16)'), (g.fillStyle = f), g.fillRect(0, 0, w, h), says(g, 'AFRIN', w / 2, h * 0.66, w * 0.5, 'plain', h * 0.16, '#e6dfe2', 800), says(g, 'CAFE', w / 2, h * 0.8, w * 0.32, 'plain', h * 0.11, '#e6dfe2', 800); };
const plants = (g, w, h) => { ground(g, w, h, '#26282a'), (g.fillStyle = '#4d4438'), g.fillRect(w * 0.35, h * 0.3, w * 0.3, h * 0.6), (g.fillStyle = '#c8cac6'); for (const x of [0, 0.4, 0.62, 0.97]) g.fillRect(w * x, 0, w * 0.02, h); const r = dice(139); for (let k = 0; k < 110; k++) { const s = k % 2; (g.fillStyle = ['#3f5f3a', '#567a48', '#2f4a30'][k % 3]), g.beginPath(), g.arc(w * (s ? 0.05 + 0.26 * r() : 0.7 + 0.25 * r()), h * (0.2 + 0.65 * r()), 5 + 4 * r(), 0, 7), g.fill(); } (g.fillStyle = '#b98a5c'), g.fillRect(w * 0.04, h * 0.84, w * 0.3, h * 0.12), g.fillRect(w * 0.68, h * 0.84, w * 0.3, h * 0.12); };
const chemist = (g, w, h) => { ground(g, w, h, '#2c3230'), (g.fillStyle = '#4f7f86'), g.fillRect(w * 0.42, h * 0.03, w * 0.52, h * 0.26), (g.fillStyle = '#1f6b52'), g.fillRect(0, h * 0.32, w, h * 0.1), says(g, 'ΦΑΡΜΑΚΕΙΟΝ', w * 0.5, h * 0.37, w * 0.9, 'plain', h * 0.09, '#5fd6a0'); const r = dice(149); for (const y of [0.56, 0.68, 0.8, 0.92]) for (let x = 0.04; x < 0.94; x += 0.055) (g.fillStyle = ['#d9dcd8', '#c9586a', '#5f8fb0', '#d6c06a', '#8fb08a'][Math.floor(5 * r())]), g.fillRect(w * x, h * (y - 0.06), w * 0.04, h * 0.06); (g.fillStyle = '#c3c6c2'); for (const x of [0, 0.48, 0.97]) g.fillRect(w * x, h * 0.42, w * 0.03, h * 0.58); };
const cafe = {
  name: 'liosion-trofoniou cafe', at: AT, seed: 26760, style: 2, levels: 1, gf: 4.4, fh: 3, back: 0, first: 9, paint: 0x8f969a,
  ring: [[24.8, 7.1, 0], [23.9, 26, 1], [12.7, 25.2, 1], [10.1, 11.5, 0]],
  frames: { S: { wall: 1 }, W: { wall: 2 }, in: { wall: 2, from: [9.7, -3.2], to: [13.94, -3.2] }, turn: { wall: 2, from: [9.7, 0], to: [9.7, -3.2] } },
  storeys: { 1: [[11.229, 'blind']], 2: [[13.944, 'blind']] },
  plain: [['W', 0, 9.7, -0.8, 4.4, 0, MARBLE], ['in', 0, null, -0.8, 4.4, 0, 0x6f777c], ['turn', 0, null, -0.8, 4.4, 0, MARBLE], ['S', 3.2, null, -0.8, 4.4, 0, 0x9aa0a3]],
  panes: [['S', 4, 7, 0.1, 3, 0.05, BIG, SMALL], ['S', 7.6, 10.6, 0.1, 3, 0.05, BIG, SMALL]],
  boxes: [
    ['W', -0.3, 14.6, 4.4, 4.95, 0.02, 1.7, MARBLE], ['S', -1.7, 11, 4.4, 4.95, 0.02, 1.2, MARBLE], ['W', 13.2, 13.9, -0.8, 4.4, -0.7, -0.03, MARBLE], ['W', 9.75, 13.2, 3.45, 4.2, -0.12, -0.04, 0xc6c9c2],
    ...[1.15, 4.75, 5.55, 8.95].map((u) => ['W', u, u + 0.2, 1.9, 4.2, 0.02, 0.34, 0xc02a34]), ['W', 13.35, 13.55, 3, 4.1, 0.02, 1.3, 0x1b4a3c], ['W', 13.35, 13.55, 3.35, 3.75, 0.02, 1.62, 0x1b4a3c],
    // the telephone
    ['W', 9.1, 9.6, 0.9, 2, 1.3, 1.75, 0xd6b81f], ['W', 9.28, 9.42, -0.4, 0.9, 1.45, 1.6, 0xd6b81f],
  ],
  floors: [['W', [[9.7, 0], [13.94, 0], [13.94, -3.2], [9.7, -3.2]], 4.38, false, 0x9ea3a5]],
  rails: [['W', -0.3, 14.6, 4.95, 1, 1.62, 'bars', 0x9a9bb8], ['S', -1.7, 11, 4.95, 1, 1.12, 'bars', 0x9a9bb8]],
  boards: [
    ['W', 1.35, 4.75, 1.9, 4.2, 0.25, 'afrin', 0.1], ['W', 5.75, 8.95, 1.9, 4.2, 0.25, 'afrin', 0.1], ['W', 1.3, 4.8, 0, 1.95, 0.05, 'plants', 0.35], ['W', 5.7, 9, 0, 1.95, 0.05, 'plants', 0.35], ['W', 0.05, 1.1, 0, 4.35, 0.04, 'veins'], ['W', 4.95, 5.5, 0, 4.35, 0.04, 'veins'], ['W', 9.12, 9.68, 0, 4.35, 0.04, 'veins'], ['W', 13.22, 13.88, 0, 4.35, 0.01, 'veins'], ['W', -0.28, 14.58, 4.43, 4.93, 1.73, 'edge'],
    ['in', 0.1, 4.1, 0, 3.4, 0.05, 'chemist', 0.4], ['W', 9.8, 13.15, 3.5, 4.15, -0.01, 'white'],
  ],
  pictures: { afrin: [295, 199, afrin], plants: [202, 117, plants], veins: [50, 202, veins], edge: [441, 16, veins], chemist: [239, 202, chemist], white: [202, 39, (g, w, h) => { ground(g, w, h, '#c9ccc5'), strokes(g, w * 0.2, h * 0.36, w * 0.6, h * 0.3, '#6fae9a', 151); }] },
  glows: [['W', 3, 1.4, 3, 2.4, 1.7, 1.2], ['W', 7.3, 1.4, 3, 2.4, 1.7, 1.2], ['in', 2, 1.5, 3, 1.5, 2.8, 2]],
};

/* North-west: cars washed by hand under a green net, before a wall painted green */
const washPic = (photos) => (g, w, h) => { ground(g, w, h, '#2c3f78'); says(g, 'ALI SUPER CARWASH', w * 0.5, h * 0.14, w * 0.94, 'plain', h * 0.2, '#dfe5ee'), says(g, 'ΠΛΥΝΤΗΡΙΟ', w * (photos ? 0.42 : 0.6), h * 0.33, w * 0.66, 'plain', h * 0.2, '#e0cf3a'); if (photos) says(g, 'με χέρι', w * 0.88, h * 0.34, w * 0.2, 'plain', h * 0.12, '#e0cf3a'); for (let k = 0; k < 6; k++) strokes(g, w * 0.04, h * (0.48 + 0.08 * k), w * 0.24, h * 0.05, '#cdd5e4', 153 + k); if (photos) for (const x of [0.32, 0.54, 0.76]) (g.fillStyle = '#7f8b9a'), g.fillRect(w * x, h * 0.48, w * 0.2, h * 0.44), (g.fillStyle = '#c2c7cc'), g.fillRect(w * (x + 0.03), h * 0.66, w * 0.14, h * 0.14), (g.fillStyle = '#33383f'), g.fillRect(w * (x + 0.05), h * 0.58, w * 0.09, h * 0.09); else (g.fillStyle = '#d6bd2c'), g.beginPath(), g.moveTo(w * 0.42, h * 0.78), g.lineTo(w * 0.52, h * 0.64), g.lineTo(w * 0.62, h * 0.52), g.lineTo(w * 0.78, h * 0.52), g.lineTo(w * 0.94, h * 0.66), g.lineTo(w * 0.94, h * 0.78), g.fill(), (g.fillStyle = '#16181b'), g.beginPath(), g.arc(w * 0.54, h * 0.79, h * 0.08, 0, 7), g.arc(w * 0.84, h * 0.79, h * 0.08, 0, 7), g.fill(); };
const greenWall = (g, w, h) => { ground(g, w, h, '#3f9a5f'), blotches(g, w, h, ['rgba(110,190,120,.35)', 'rgba(36,110,70,.35)', 'rgba(170,196,110,.25)'], 163, 60, 0.08), (g.fillStyle = 'rgba(210,214,212,.75)'), g.fillRect(0, h * 0.62, w * 0.86, h * 0.38); };
const prices = (g, w, h) => { ground(g, w, h, '#e0cc2c'), says(g, 'TAXI', w / 2, h * 0.2, w * 0.8, 'plain', h * 0.26, '#c0302c'), says(g, '5 €', w / 2, h * 0.52, w * 0.6, 'plain', h * 0.26, '#c0302c'), says(g, 'ΜΕΣΑ', w / 2, h * 0.82, w * 0.8, 'plain', h * 0.24, '#c0302c'); };
const wash = {
  name: 'liosion-trofoniou wash', at: AT, seed: 29688, style: 2, levels: 1, gf: 2.9, fh: 3, back: 0, first: 9, paint: 0x3f9a5f,
  ring: [[-14.8, -36.8, 1], [-14.2, -34, 1], [-29.6, -31.4, 2], [-30, -34.1, 0]],
  frames: { E: { wall: 0 }, G: { wall: 1 }, road: { wall: 1, from: [16.12, 19], to: [15.7, 0.2] }, cab1: { wall: 1, from: [6.3, 3.6], to: [8.06, 3.6] }, cab2: { wall: 1, from: [10.2, 3.6], to: [11.96, 3.6] } },
  storeys: { 0: [[2.864, 'blind']], 1: [[15.618, 'blind']] },
  plain: [['E', 0, null, -0.8, 2.9, 0, 0x3f9a5f], ['G', 0, null, -0.8, 2.9, 0, 0x3f9a5f]], panes: [],
  boxes: [
    // the hut with red posts, the net on its poles and the fence
    ['G', 0.1, 2.6, -0.4, 2.3, 0.02, 2.2, 0xb9bcbd], ['G', 0, 2.8, 2.3, 2.42, 0.02, 2.7, 0x8a4a52], ['G', 0.1, 0.4, -0.4, 2.3, 2.2, 2.5, 0xb02a30], ['G', 2.3, 2.6, -0.4, 2.3, 2.2, 2.5, 0xb02a30], ['G', 3.4, 14.9, 2.5, 2.55, 0.04, 4.2, 0x2a5a4a], ...[3.5, 7.3, 11, 14.8].map((u) => ['G', u, u + 0.08, -0.5, 2.5, 4, 4.08, 0x5a5d5c]),
    ...[0, 3.8, 7.6, 11.4, 15.2, 18.7].map((u) => ['road', u, u + 0.07, -0.5, 1.75, -0.07, 0, STEEL]), ['road', 0, 18.8, 1.69, 1.75, -0.06, 0, STEEL],
    ...under('cab1', YELLOW), ...under('cab2', YELLOW), lampOn('cab1'), lampOn('cab2'),
    ['G', 6.6, 11.4, 3.95, 5.85, 0.2, 0.28, 0x22315f], ['G', 11.6, 15.5, 4.1, 6.1, 0.2, 0.28, 0x22315f], ['G', 6.8, 6.88, 3.5, 6.1, 0.1, 0.2, 0x55585a], ['G', 11.2, 11.28, 3.5, 6.1, 0.1, 0.2, 0x55585a], ['G', 15.2, 15.28, 3.5, 6.4, 0.1, 0.2, 0x55585a],
  ],
  rails: [['road', 0, 18.8, 0.05, 1.65, -0.03, 'bars', 0x7d8082]],
  floors: [['G', [[16.12, 19], [15.7, 0.2], [0, 0.2], [2, 19]], 0.04, true, 0x85827b]],
  sweeps: [...body('cab1', YELLOW), ...body('cab2', YELLOW)],
  boards: [['G', 2.9, 15.6, 0, 2.85, 0.04, 'green'], ['G', 6.65, 11.35, 4, 5.8, 0.31, 'photos', 0.1], ['G', 11.65, 15.45, 4.15, 6.05, 0.31, 'taxi', 0.1], ['road', 0.3, 1.4, 0.3, 1.6, 0.04, 'prices']],
  pictures: { green: [277, 63, greenWall], photos: [433, 166, washPic(true)], taxi: [350, 175, washPic(false)], prices: [110, 130, prices] },
};

/* Behind the yard: flats with white balconies look over the taxis */
const DEEP = [0, 1, 2].map((k) => 3.6 + 3.05 * k), PALE = 0xdfdcd4;
const behind = {
  name: 'liosion-trofoniou behind', at: AT, seed: 15325, levels: 4, gf: 3.6, fh: 3.05, back: 0, first: 9, sun: true, paint: 0xcdb596,
  ring: [[-16.4, 13.9, 2], [-13.9, 14.6, 1], [-15.4, 21.7, 2], [-27.6, 19.6, 1], [-26.1, 11.9, 1]],
  frames: { E: { wall: 1 }, W: { wall: 3 } },
  storeys: { 0: [[2.596, 'blind']], 1: [[7.257, 'flats']], 2: [[12.379, 'blind']], 3: [[7.845, 'flats']], 4: [[9.904, 'flats']] },
  plain: [['E', 0, null, -0.8, 3.6, 0, 0xb5a78f], ['W', 0, null, -0.8, 3.6, 0, 0xb5a78f]], panes: [['W', 3, 4.4, 0, 2.5, 0.04, DOOR]],
  boxes: ['E', 'W'].flatMap((f) => DEEP.flatMap((y) => [[f, 0.15, 7.1, y - 0.22, y + 0.06, 0.02, 1.2, PALE], [f, 0.15, 7.1, y + 0.06, y + 0.85, 1.12, 1.2, PALE], [f, 0.15, 0.22, y + 0.06, y + 0.85, 0.02, 1.12, PALE], [f, 7.03, 7.1, y + 0.06, y + 0.85, 0.02, 1.12, PALE]])),
  cloths: [['E', 0.4, 3.4, 9.35, 1.5, 0.8, 0x8d5f86], ['E', 3.7, 6.9, 12.4, 1.5, 0.6, 0xb7b2a2]],
  pictures: {},
};

/* North of the car wash, on Λιοσίων: a low workshop, where the map has five storeys that would hide the sky over the green wall */
const MUD = 0xb7a390;
const workshop = (g, w, h) => {
  const X = (u) => (w * u) / 11.6, Y = (y) => h * (1 - y / 6);
  ground(g, w, h, '#b7a390'), blotches(g, w, h, ['rgba(214,200,184,.35)', 'rgba(120,104,92,.25)'], 173, 50, 0.08);
  (g.fillStyle = '#4a4744'), g.fillRect(X(2.2), Y(4.6), X(5), Y(2.7) - Y(4.6)), (g.fillStyle = '#d8d4ca'); for (let k = 0; k <= 10; k++) g.fillRect(X(2.2 + 0.5 * k) - 1, Y(4.6), 2, Y(2.7) - Y(4.6)); for (let k = 0; k < 4; k++) g.fillRect(X(2.2), Y(4.6 - 0.63 * k), X(5), 2);
  (g.fillStyle = '#6b5a50'), g.fillRect(X(8.6), Y(2.9), X(2), h), scrawl(g, X(0.4), Y(2.3), X(1.5), h * 0.12, '#c9a93c', 179), scrawl(g, X(2.6), Y(2.2), X(4), h * 0.1, '#8e3f3a', 181), scrawl(g, X(2.8), Y(1.4), X(3.4), h * 0.1, '#8e3f3a', 191);
};
const low = {
  name: 'liosion-trofoniou workshop', at: AT, seed: 29689, style: 2, levels: 1, gf: 6, fh: 3, back: 0, first: 9, paint: MUD,
  ring: [[-23.8, -45.2, 2], [-24.2, -46.9, 2], [-17.1, -48.2, 1], [-14.8, -36.8, 2], [-42.8, -31.8, 2], [-44.6, -41.4, 2]],
  frames: { E: { wall: 2 }, S: { wall: 3 } },
  storeys: { 2: [[11.629, 'blind']] },
  plain: [['E', 0, null, -0.8, 6, 0, MUD], ['S', 0, 16, -0.8, 4.6, 0, 0x3f9a5f], ['S', 16, null, -0.8, 4.6, 0, MUD], ['S', 0, null, 4.6, 6, 0, MUD]], panes: [],
  boards: [['E', 0, 11.6, 0, 6, 0.04, 'wall']],
  pictures: { wall: [464, 240, workshop] },
};

/* South of the yard, seen along the whole of Λιοσίων: a bare white side wall, and rusty frames before the front */
const RUST = 0x3d2f2b;
const frame = {
  name: 'liosion-trofoniou frame', at: AT, seed: 15342, style: 2, levels: 7, gf: 4.2, fh: 3.2, back: 0, first: 9, paint: 0xdcdad3, worn: 0.3,
  ring: [[-6.8, 66.2, 1], [4, 64.9, 1], [5.7, 73.2, 0], [-1.9, 74, 0], [-5.7, 73.6, 2]],
  frames: { N: { wall: 0 }, E: { wall: 1 } },
  storeys: { 0: [[10.878, 'blind']], 1: [[8.472, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.2, 0, 0xcfccc4], ['E', 0, null, -0.8, 4.2, 0, 0x4a4643]],
  panes: [0, 1, 2, 3, 4, 5].map((k) => ['E', 0.3, 8.1, 4.5 + 3.2 * k, 7.1 + 3.2 * k, 0.04, BIG, OFFICE, 4, k + 1]),
  boxes: [...[0, 2.8, 5.6, 8.3].map((u) => ['E', u, u + 0.14, -0.4, 23.6, 0.7, 0.84, RUST]), ...[0, 1, 2, 3, 4, 5, 6].map((k) => ['E', 0, 8.44, 4.1 + 3.2 * k, 4.3 + 3.2 * k, 0.05, 0.8, RUST]), ['E', 5.9, 7.1, 9, 18, 0.88, 0.94, 0xa8545a]],
  rails: [['E', 0, 8.4, 23.6, 3.4, 0.76, 'bars', RUST]],
  pictures: {},
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '13_18': { 6509: yard, 15311: paint, 26763: offices, 26762: flats, 26761: tyres, 26760: cafe, 29688: wash, 15325: behind, 29689: low, 15342: frame } };
