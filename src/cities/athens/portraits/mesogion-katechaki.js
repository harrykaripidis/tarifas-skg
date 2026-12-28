// Μεσογείων and Κατεχάκη, the side of the shops, measured on panoramas of 2021 and 2022 (Mapillary 184646130620330, 747045523017321, 321968286413661, 295289002670130, 532181251487568, 1311090882690546)
// that tools/fronts-flat.py straightened. See src/world/portrait.js for what the numbers are. The wide plates on the balconies are doctors' plates: only the trade is kept.
import { BIG, CAFE, DOOR, PHARMACY, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [3608, -1950], FRENCH = 3, SHUTTERS = 4; // two more layers of the wall shader: balcony doors with curtains, and with shutters
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

/** A slab that goes round the house. */
const slab = (path, y, out, col, thick = 0.2, up = 0.06) => ({ path, col, profile: [[0, y - thick], [out, y - thick], [out, y + up], [0, y + up]] });
/** Rails that lie along it, one over the other: [from, to, colour]. The layers of the props have only upright bars. */
const tubes = (path, y, out, list) => list.map(([a, z, col]) => ({ path, col, profile: [[out - 0.05, y + a], [out, y + a], [out, y + z], [out - 0.05, y + z], [out - 0.05, y + a]] }));

/* ---------- the café on the corner ---------- */
function mikelMark(g, x, y, r) {
  const disc = (q, col) => ((g.fillStyle = col), g.beginPath(), g.arc(x, y, q, 0, 7), g.fill());
  disc(r, '#f2ede4'), disc(r * 0.95, '#8e1b26'), disc(r * 0.68, '#f2ede4'), disc(r * 0.62, '#2a2524');
  (g.fillStyle = '#f2ede4'), g.beginPath(), g.ellipse(x, y + r * 0.05, r * 0.33, r * 0.42, 0, 0, 7), g.fill();
  (g.fillStyle = '#2a2524'), g.beginPath(), g.ellipse(x, y - r * 0.3, r * 0.4, r * 0.17, 0, 0, 7), g.fill();
  for (const s of [-1, 1]) g.beginPath(), g.ellipse(x + s * r * 0.14, y, r * 0.06, r * 0.045, 0, 0, 7), g.fill(), g.beginPath(), g.ellipse(x + s * r * 0.13, y + r * 0.21, r * 0.17, r * 0.06, s * 0.35, 0, 7), g.fill();
  says(g, 'mikel', x + r * 0.05 + 2, y + r * 0.86 + 2, r * 1.9, 'soft', r * 0.62, '#40130f'), says(g, 'mikel', x + r * 0.05, y + r * 0.86, r * 1.9, 'soft', r * 0.62, '#f0cf8e');
}
/** Black with chalk scribbles of cups, beans and hats. */
const chalk = (mark) => (g, w, h) => {
  ground(g, w, h, '#1d1c1d'); const r = dice(90210);
  g.strokeStyle = '#b9b5ac', g.lineWidth = 1.6;
  for (let x = 14; x < w - 14; x += 20 + 12 * r()) {
    const y = h * (0.4 + 0.2 * r()), q = h * (0.1 + 0.09 * r());
    if (mark && Math.abs(x - mark) < h * 0.75) continue;
    g.beginPath(), r() < 0.5 ? g.arc(x, y, q, 0, 5 + r()) : (g.moveTo(x - q, y + q), g.quadraticCurveTo(x, y - 2 * q, x + q, y + q * r()), g.lineTo(x - q * r(), y)), g.stroke();
  }
  if (mark) mikelMark(g, mark, h * 0.44, h * 0.42);
};
function cafeInside(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h), r = dice(21); f.addColorStop(0, '#191614'), f.addColorStop(0.5, '#3a2c20'), f.addColorStop(1, '#1b1715'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  for (let i = 0; i < 12; i++) { const x = w * r(), y = h * (0.12 + 0.2 * r()); (g.fillStyle = 'rgba(255,205,130,.25)'), g.beginPath(), g.arc(x, y, 12, 0, 7), g.fill(), (g.fillStyle = '#ffe3b0'), g.beginPath(), g.arc(x, y, 3.5, 0, 7), g.fill(); }
  for (let i = 0; i < 26; i++) (g.fillStyle = ['#6b4a30', '#8a6a48', '#50545a', '#7d2f2b'][i % 4]), g.fillRect(w * r(), h * (0.42 + 0.16 * r()), 8 + 16 * r(), 5 + 9 * r());
  for (let x = 20; x < w; x += 74) (g.fillStyle = '#0f0e0e'), g.fillRect(x, h * 0.8, 40, 4), g.fillRect(x + 18, h * 0.8, 4, h * 0.2), (g.fillStyle = '#6d5136'), g.fillRect(x - 13, h * 0.84, 11, h * 0.16), g.fillRect(x + 43, h * 0.84, 11, h * 0.16);
  (g.fillStyle = '#0b0b0b'); for (let x = 0; x <= w; x += w / 4) g.fillRect(x - 2, 0, 4, h);
}
function bearSign(g, w, h) {
  ground(g, w, h, '#ecebe7');
  g.fillStyle = '#22201f'; const x = w * 0.2, y = h * 0.52;
  for (const [dx, dy, a, b] of [[0, 14, 19, 22], [0, -16, 12, 12], [-9, -27, 5, 5], [9, -27, 5, 5]]) g.beginPath(), g.ellipse(x + dx, y + dy, a, b, 0, 0, 7), g.fill();
  (g.fillStyle = '#ecebe7'), g.beginPath(), g.ellipse(x, y + 14, 8, 11, 0, 0, 7), g.fill();
  says(g, 'coffee', w * 0.66, h * 0.24, w * 0.4, 'brush', h * 0.26, '#c98a2f'), says(g, 'bear', w * 0.66, h * 0.62, w * 0.6, 'slab', h * 0.56, '#22201f');
}
const RED = 0x9c2f31, PINK = 0xc9606a, STEEL = 0xe6e3e2, round = [['K', 0.05], ['K'], ['C'], ['M', 14.7]], up = [4.35, 7.35, 10.35];
const mikel = {
  name: 'mesogion-katechaki mikel', at: AT, seed: 27298, levels: 4, gf: 4.35, fh: 3, back: 0, first: 9, paint: 0xe3cdb2,
  ring: [[-48.1, -15.4, 2], [-53.1, -18.6, 2], [-57.5, -14.3, 2], [-63.4, -21.1, 0], [-46.5, -35, 1], [-34, -25.2, 1], [-30, -16, 1], [-40, -8.1, 0]],
  frames: { M: { wall: 4 }, C: { wall: 5 }, K: { wall: 6 } },
  storeys: { 4: [[15.88, 'blind']], 5: [[10.03, 'blind']], 6: [[12.74, 'blind']] },
  plain: [['M', 0, 1.1, -0.8, 4.35, 0, 0x2a2827], ['M', 1.1, 7.5, -0.8, 4.35, 0, 0xe9e7e2], ['M', 7.5, 9.9, -0.8, 4.35, 0, 0x6e6a66], ['M', 9.9, null, -0.8, 4.35, 0, 0xdedfe0], ['C', 0, null, -0.8, 4.35, 0, 0x2a2827], ['K', 0, null, -0.8, 4.35, 0, 0x2a2827]],
  panes: [
    ...up.flatMap((y, k) => [['K', 0.6, 12.2, y, y + 2.6, 0.03, k === 1 ? SHUTTERS : FRENCH, 0, 4, k + 1], ['C', 0.5, 9.5, y, y + 2.6, 0.03, k ? SHUTTERS : FRENCH, 0, 3, k + 1], ['M', 0.6, 14.4, y, y + 2.6, 0.03, k === 1 ? SHUTTERS : FRENCH, 0, 5, k + 1]]),
    ['M', 1.75, 3.65, 0.95, 2.45, 0.05, BIG, CAFE], ['M', 4, 4.85, 0, 2.5, 0.05, DOOR], ['M', 5.2, 7.1, 0.4, 2.45, 0.05, BIG, CAFE], ['M', 7.9, 9.5, 0, 2.75, 0.05, DOOR], ['M', 10.4, 10.95, 0.9, 2.2, 0.05, SHOP, SMALL], ['M', 11.3, 12.7, 1, 2.1, 0.05, BIG, CAFE], ['M', 13.3, 15.5, 0.1, 2.7, 0.05, BIG, CAFE],
  ],
  boxes: [
    // wooden frames of the little café, and the wall of laths that ends the tables of the large one
    ['M', 1.65, 3.75, 2.45, 2.55, 0, 0.1, 0xb98a55], ['M', 1.65, 3.75, 0.85, 0.95, 0, 0.22, 0xb98a55], ['M', 5.1, 7.2, 2.45, 2.55, 0, 0.1, 0xb98a55], ['M', 5.1, 7.2, 0.3, 0.4, 0, 0.1, 0xb98a55], ...[1.65, 3.65, 3.9, 4.85, 5.1, 7.1].map((u) => ['M', u, u + 0.1, 0.4, 2.5, 0, 0.1, 0xb98a55]),
    ['M', 1.1, 7.4, 3.95, 4.15, 0, 1.1, 0xe9e7e2], ['M', 1.3, 7.3, 3.3, 3.42, 0.05, 0.5, 0xd2d0cb],
    ...[0.2, 3.4, 6.6, 9.8].map((u) => ['K', u, u + 0.35, -0.6, 3.4, 0, 0.12, 0xd9d3c9]), ...[0.1, 4.8, 9.6].map((u) => ['C', u, u + 0.3, -0.6, 3.4, 0, 0.12, 0x3a3735]),
    // the frame of the awning over the pavement, with its roller blinds half down
    ...[1.6, 4, 6.4, 8.8].map((u) => ['C', u, u + 0.09, -0.3, 2.45, 1.52, 1.6, 0x1f1f20]), ['C', 1.6, 8.89, 2.45, 2.55, 1.5, 1.62, 0x1f1f20], ...[1.72, 4.12, 6.52].map((u) => ['C', u, u + 2.24, 1.75, 2.45, 1.54, 1.58, 0x77787a]),
    // troughs of the hedges
    ...[1.7, 4.1, 6.5].map((u) => ['C', u, u + 2.05, -0.2, 0.42, 1.65, 2.05, 0xb06f35]), ...[0.6, 3, 5.4].map((u) => ['K', u, u + 2.05, -0.2, 0.42, 2.12, 2.55, 0xb06f35]),
    ['M', 9.95, 15.7, 3.55, 3.75, 0, 0.5, 0xc9c9c8],
  ],
  cloths: [
    ['K', 0.3, 10.6, 3.4, 1.7, 1.05, 0xd9ac62], ['C', 1.2, 9.4, 3.4, 1.6, 0.8, 0x8c8480], ['M', 10.2, 15.7, 3.5, 2.1, 0.75, 0xb5493c],
    ['K', 0.6, 6.2, 13.1, 0.45, 1.25, 0x1f7a58, 0.95], ['K', 6.5, 12.3, 13.1, 0.45, 1.25, 0x1f7a58, 0.95], ['K', 7.4, 12.3, 10.12, 0.45, 1.45, 0x169a66, 0.95], ['K', 0.6, 5, 7.1, 1.1, 0.5, 0x1d6b4e],
    ...[[0.15, 3.2], [3.35, 6.5], [6.65, 9.8]].flatMap(([a, z]) => [['C', a, z, 13.1, 0.45, 1.25, 0x1f8a63, 0.95], ['C', a, z, 10.12, 0.45, 1.45, 0x14a56c, 0.95]]),
    ['M', 0.3, 5.4, 13.1, 0.45, 1.15, 0x1f7a58, 0.95], ['M', 5.6, 10.6, 13.1, 0.45, 1.15, 0x1f7a58, 0.95], ['M', 0.3, 8, 10.15, 0.5, 0.2, 0x1d5a44], ['M', 3.2, 8, 7.15, 0.5, 0.2, 0x1d5a44],
  ], sun: true,
  hedges: [['C', 1.9, 8.4, 1.85, 0.95], ['K', 0.8, 7.3, 2.34, 0.95]],
  sweeps: [
    ...up.map((y) => slab(round, y, 1.2, 0xe5d6c4)), slab(round, 13.35, 1.2, 0xe5d6c4, 0.25, 0.1),
    ...up.flatMap((y) => tubes(round, y, 1.18, [[0.08, 0.26, RED], [0.42, 0.46, STEEL], [0.6, 0.64, STEEL], [0.78, 0.82, STEEL], [0.92, 1, RED]])),
    ...tubes(round, 13.45, 1.18, [[0.02, 0.14, PINK], [0.32, 0.37, STEEL], [0.52, 0.57, STEEL], [0.74, 0.82, PINK]]),
    { path: [['K', 0.05], ['K'], ['C'], ['M', 1.1]], col: 0x1d1c1d, profile: [[0, 3.42], [0.5, 3.42], [0.5, 4.14], [0, 4.14]] },
  ],
  boards: [
    ['K', 0.1, 12.7, 3.45, 4.12, 0.52, 'chalk'], ['C', 0.1, 9.95, 3.45, 4.12, 0.52, 'chalk'], ['C', 1.9, 3.3, 3.3, 4.7, 1.32, 'mikel', 0.5], ['C', 0.1, 1.2, 2.2, 3.3, 1.64, 'mikel', 0.5],
    ['K', 0.6, 3.35, 0.15, 3.1, 0.06, 'inside', 0.35], ['K', 3.8, 6.55, 0.15, 3.1, 0.06, 'inside', 0.35], ['K', 7, 9.75, 0.15, 3.1, 0.06, 'inside', 0.35], ['K', 10.2, 12.6, 0.15, 3.1, 0.06, 'inside', 0.35], ['C', 0.45, 4.75, 0.1, 3.1, 0.06, 'inside', 0.35], ['C', 5.15, 9.55, 0.1, 3.1, 0.06, 'inside', 0.35],
    ['M', 3.3, 5.5, 2.62, 3.25, 0.04, 'bear', 0.25], ['M', 10.5, 12.9, 2.5, 3.1, 0.04, 'kafe', 0.1],
    ['K', 7.6, 10.6, 6.15, 6.85, 0.05, 'physio'], ['C', 0.4, 2.7, 6.15, 6.85, 0.05, 'physio'], ['M', 2.7, 3.8, 5.95, 6.75, 0.06, 'ear'], ['M', 9.3, 10.4, 5.5, 6.1, 1.22, 'green'],
  ],
  pictures: {
    chalk: [640, 44, chalk(0)], mikel: [150, 150, (g, w, h) => (ground(g, w, h, '#1d1c1d'), mikelMark(g, w / 2, h * 0.47, h * 0.45))], inside: [330, 240, cafeInside], bear: [230, 100, bearSign], kafe: plate(240, 60, '#dedfe0', [['Καφενές', 0.52, 'brush', 40, '#3c4a5c']]),
    physio: (() => { const [w, h, draw] = plate(300, 78, '#cfcac0', [['ΧΕΙΡΟΥΡΓΟΣ ΟΔΟΝΤΙΑΤΡΟΣ', 0.32, 'plain', 20, '#3d4654'], ['ΙΑΤΡΕΙΟ', 0.68, 'plain', 22, '#3d4654']]); return [w, h, (g) => { draw(g); (g.fillStyle = '#a03434'), g.fillRect(12, 30, 26, 8), g.fillRect(21, 21, 8, 26); }]; })(),
    ear: plate(110, 80, '#8c2430', [['ΩΡΛ', 0.3, 'plain', 24, '#fff'], ['ΙΑΤΡΕΙΟ', 0.68, 'plain', 20, '#fff']]), green: plate(110, 60, '#1f8a4c', [['✚', 0.52, 'plain', 34, '#fff']]),
  },
  glows: [['K', 5, 1.4, 4, 3, 2.1, 1.2], ['C', 5, 1.6, 4, 3, 2.1, 1.2], ['M', 4.5, 1.4, 3, 2.8, 2.2, 1.4]],
};

/* ---------- the chemist's, and the workshop for scooters ---------- */
const GREEN = '#118a3e';
const cross = (g, x, y, r, col) => { (g.fillStyle = col), g.fillRect(x - r, y - r * 0.33, 2 * r, r * 0.66), g.fillRect(x - r * 0.33, y - r, r * 0.66, 2 * r); };
function chemist(g, w, h) {
  ground(g, w, h, GREEN), (g.fillStyle = '#e9efe9'), g.fillRect(w * 0.13, h * 0.22, w * 0.74, h * 0.56);
  for (const x of [0.066, 0.934]) cross(g, w * x + 3, h * 0.5 + 3, h * 0.29, '#0a4d24'), cross(g, w * x, h * 0.5, h * 0.29, '#2fae63');
  says(g, 'Φ Α Ρ Μ Α Κ Ε Ι Ο', w / 2 + 3, h * 0.53 + 3, w * 0.7, 'plain', h * 0.52, '#7fa58c', 500), says(g, 'Φ Α Ρ Μ Α Κ Ε Ι Ο', w / 2, h * 0.53, w * 0.7, 'plain', h * 0.52, '#137a3b', 500);
}
function makes(g, w, h) {
  ground(g, w, h, '#e4e6e8');
  [['PIAGGIO', '#2aa0b8'], ['Vespa', '#57bfa6'], ['aprilia', '#c5303f'], ['GILERA', '#4a3d40'], ['DERBI', '#c93b45'], ['PIAGGIO', '#2b9cc0']].forEach(([t, col], k) => { const x = w * (0.01 + k * 0.106); (g.fillStyle = col), g.fillRect(x, h * 0.12, w * 0.1, h * 0.76), says(g, t, x + w * 0.05, h * 0.55, w * 0.085, 'plain', h * 0.25, '#fff'); });
  (g.fillStyle = '#d2d6d9'), g.fillRect(w * 0.655, h * 0.12, w * 0.33, h * 0.76), says(g, 'SERVICE', w * 0.82, h * 0.38, w * 0.28, 'plain', h * 0.28, '#4a4f55'), says(g, 'ΤΣΑΝΤΕΡΙΔΗΣ', w * 0.82, h * 0.68, w * 0.28, 'plain', h * 0.25, '#4a4f55');
}
/** The parapets are of concrete and of dark panes by turns. */
const parapet = (shift) => (g, w, h) => {
  ground(g, w, h, '#b9aa95'); const n = 13;
  for (let k = 0; k < n; k++) { const x = (w * k) / n, dark = (k + shift) % 3 === 0; (g.fillStyle = dark ? '#4b5057' : k % 2 ? '#a99a86' : '#beb09a'), g.fillRect(x + 1.5, h * 0.08, w / n - 3, h * 0.84); if (dark) (g.fillStyle = 'rgba(255,255,255,.12)'), g.fillRect(x + 4, h * 0.12, w / n / 3, h * 0.74); }
};
const poster = (g, w, h) => { ground(g, w, h, '#c22a30'); (g.fillStyle = '#f3efe6'), g.fillRect(w * 0.16, h * 0.18, w * 0.42, 4), g.fillRect(w * 0.16, h * 0.25, w * 0.5, 4); (g.fillStyle = '#e9c24a'), g.beginPath(), g.arc(w * 0.42, h * 0.62, w * 0.12, 0, 7), g.fill(), (g.fillStyle = '#2f8a4c'), g.fillRect(w * 0.55, h * 0.56, w * 0.17, h * 0.17), (g.fillStyle = '#f3efe6'), g.fillRect(w * 0.26, h * 0.76, w * 0.5, 5); };
const floors = [4.55, 7.55, 10.55], BEIGE = 0xb3a48f;
const farmakeio = {
  name: 'mesogion-katechaki farmakeio', at: AT, seed: 27300, levels: 4, gf: 4.55, fh: 3, back: 0, first: 9, paint: 0xc5b7a0,
  ring: [[-62.5, -1.6, 2], [-48.1, -15.4, 0], [-40, -8.1, 1], [-57.4, 6.5, 0]],
  frames: { F: { wall: 2 } },
  storeys: { 2: [[22.71, 'blind']] },
  plain: [['F', 0, 10.4, -0.8, 4.55, 0, 0xe7e7e6], ['F', 10.4, null, -0.8, 4.55, 0, 0x178a42]],
  panes: [...floors.map((y, k) => ['F', 0.4, 21.2, y, y + 2.5, 0.03, k === 1 ? FRENCH : SHUTTERS, 0, 7, k + 1]),
    ['F', 0.7, 3.4, 0.1, 2.7, 0.05, BIG, SMALL], ['F', 4.3, 7.4, 0.1, 2.7, 0.05, BIG, SMALL, 2], ['F', 8.6, 9.8, 0, 2.5, 0.05, DOOR], ['F', 15.4, 17.9, 0.2, 2.65, 0.05, BIG, PHARMACY], ['F', 18.4, 21.7, 0, 2.7, 0.05, BIG, PHARMACY, 2]],
  boxes: [
    ['F', 0, 10.35, 2.95, 4.25, 0, 0.35, 0xe7e7e6], ['F', 10.4, 22.6, 2.95, 4.4, 0, 0.45, 0x178a42], ['F', 10.5, 22.5, 2.8, 2.93, 0, 0.8, 0xd9dcd9],
    ...[...floors, 13.55].flatMap((y) => [['F', 0, 21.3, y - 0.28, y + 0.05, 0, 1.4, BEIGE], ['F', 0, 21.3, y + 0.05, y + 1, 1.22, 1.38, BEIGE], ['F', 0, 0.15, y + 0.05, y + 1, 0, 1.22, BEIGE], ['F', 21.15, 21.3, y + 0.05, y + 1, 0, 1.22, BEIGE]]),
    // the lit cross on its pole
    ['F', 9.7, 9.82, -0.2, 5.4, 2.6, 2.72, 0x1d5a3c], ['F', 9.5, 10.02, 4.2, 5.5, 2.45, 2.6, 0x27c765], ['F', 9.12, 10.4, 4.6, 5.1, 2.46, 2.59, 0x27c765],
  ],
  cloths: [['F', 0.6, 7, 13.2, 1.1, 0.35, 0xa49c90], ['F', 8, 20.8, 13.2, 1.1, 0.35, 0xc9c5bc]], sun: true,
  boards: [
    ['F', 0.15, 10.2, 3.1, 4.05, 0.37, 'makes', 0.3], ['F', 10.6, 22.4, 3.02, 4.34, 0.47, 'name', 0.6], ['F', 12.3, 14.9, 0.4, 2.6, 0.06, 'poster', 0.3], ['F', 11, 11.9, 1.5, 2.5, 0.04, 'leaf', 0.3],
    ...[...floors, 13.55].map((y, k) => ['F', 0.02, 21.28, y + 0.05, y + 0.99, 1.4, k % 2 ? 'odd' : 'even']), ['F', 18.6, 20, 5.2, 5.75, 1.43, 'notary'],
  ],
  pictures: { makes: [700, 66, makes], name: [700, 78, chemist], poster: [190, 160, poster], leaf: [80, 90, (g, w, h) => (ground(g, w, h, '#178a42'), cross(g, w * 0.45, h * 0.45, w * 0.32, '#f2f6f2'))], odd: [640, 28, parapet(0)], even: [640, 28, parapet(1)], notary: plate(140, 55, '#3b3d3f', [['ΣΥΜΒΟΛΑΙΟΓΡΑΦΟΣ', 0.52, 'plain', 16, '#e9e7e0']]) },
  glows: [['F', 17, 1.6, 4, 1.8, 3, 2.2], ['F', 13, 1.6, 3, 1.8, 3, 2.2], ['F', 5, 1.4, 3, 2, 2, 2]],
};

/* ---------- the bakery ---------- */
const VIOLET = '#706d6e', yeast = (g, x, y, r) => {
  (g.fillStyle = '#c9b283'), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill();
  g.strokeStyle = '#6b5a37', g.lineWidth = 1.5, g.beginPath(), g.arc(x, y, r * 0.86, 0, 7), g.stroke(), g.beginPath(), g.moveTo(x - r * 0.2, y - r * 0.3), g.quadraticCurveTo(x + r * 0.2, y - r * 0.8, x + r * 0.45, y - r * 0.5), g.stroke();
  says(g, 'Μαγιά', x, y + r * 0.2, r * 2.5, 'brush', r * 0.95, '#1d1b1c');
};
const bakery = (at, word) => (g, w, h) => { ground(g, w, h, '#dcdad8'), (g.fillStyle = VIOLET), g.fillRect(6, 6, w - 12, h - 12), yeast(g, at, h / 2, h * 0.37), says(g, 'BAKERY', word, h * 0.5, w * 0.25, 'plain', h * 0.34, '#e6d9b8', 600); };
function loaves(g, w, h) {
  const r = dice(33), f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#2a1d14'), f.addColorStop(0.4, '#6a4322'), f.addColorStop(1, '#2a1c14'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  for (let i = 0; i < 9; i++) (g.fillStyle = '#ffe0a3'), g.beginPath(), g.arc(w * r(), h * (0.08 + 0.14 * r()), 4, 0, 7), g.fill();
  for (const y of [0.42, 0.6, 0.78]) { (g.fillStyle = '#c69a5e'), g.fillRect(0, h * y, w, 4); for (let x = 5; x < w - 12; x += 17 + 6 * r()) (g.fillStyle = ['#d49a4c', '#b46f2c', '#e3bd7a', '#8b4f22'][Math.floor(4 * r())]), g.beginPath(), g.ellipse(x + 8, h * y - 5, 9, 6 + 3 * r(), 0, Math.PI, 0), g.fill(); }
  (g.fillStyle = '#3a3b45'), g.fillRect(0, h * 0.86, w, h * 0.14), (g.fillStyle = '#17171a'); for (const x of [0, 0.5, 1]) g.fillRect(w * x - 3, 0, 6, h);
}
const PINE = 0x33504a, GREY = 0x716e6e, mfloors = [4.1, 7.1, 10.1], turnW = [['W', 0.7], ['W'], ['A', 12.2]];
const magia = {
  name: 'mesogion-katechaki magia', at: AT, seed: 12711, levels: 4, gf: 4.1, fh: 3, back: 0, first: 9, paint: 0xcfc1b0,
  ring: [[0.6, -44.7, 1], [-9.6, -35.2, 1], [-18.3, -44.1, 0], [-8, -54.1, 2], [-7.5, -53.4, 0]],
  frames: { A: { wall: 0 }, W: { wall: 1 } },
  storeys: { 0: [[13.94, 'blind']], 1: [[12.45, 'blind']] },
  plain: [['W', 0, 4.2, -0.8, 4.1, 0, 0x8f877e], ['W', 4.2, null, -0.8, 4.1, 0, GREY], ['A', 0, 12.3, -0.8, 4.1, 0, GREY], ['A', 12.3, null, -0.8, 4.1, 0, 0xcfc1b0]],
  panes: [...mfloors.flatMap((y, k) => [['W', 1.2, 11.7, y, y + 2.6, 0.03, SHUTTERS, 0, 3, k + 1], ['A', 0.7, 12, y, y + 2.6, 0.03, k ? FRENCH : SHUTTERS, 0, 4, k + 1]]),
    ['W', 2.55, 3.9, 0, 2.5, 0.05, DOOR], ['A', 6.7, 8, 0, 2.6, 0.05, DOOR]],
  boxes: [
    ['W', 4.1, 12.45, 2.95, 4.02, 0, 1.15, GREY], ['A', -1.15, 12.2, 2.95, 4.02, 0, 1.15, GREY], ['W', 0.6, 4.1, 3.05, 3.3, 0, 0.6, 0x7d766e],
    ['W', 4.5, 12.45, -0.6, 0.35, 0, 0.1, 0x424143], ['A', 0, 12.3, -0.6, 0.45, 0, 0.1, 0x424143],
    // the flue behind it, which one sees from far down the avenue
    ['W', 6.3, 7.1, 13.1, 20.5, -4, -3.2, 0xe4e6e6], ['W', 12.2, 13.35, -0.1, 0.5, 0.4, 1, 0x8a7a68],
  ],
  cloths: [['A', -0.6, 11.9, 2.95, 1.75, 0.55, 0x77747f, 0.25], ['W', 0.9, 13.3, 12.85, 1.2, 0.3, 0xb5afa6], ['A', -1, 12, 12.85, 1.2, 0.3, 0xb5afa6], ['W', 1, 6.7, 9.85, 1.3, 1.1, 0xb7b6b2], ['W', 6.9, 12.8, 9.85, 1.3, 1.1, 0xb7b6b2]], sun: true,
  hedges: [['W', 12.4, 13.2, 0.7, 0.8]],
  sweeps: [...mfloors.slice(1).map((y) => slab(turnW, y, 1.15, 0xd3c8ba)), slab([['W', 1.3], ['W'], ['A', 12.2]], 4.1, 1.15, 0xd3c8ba, 0.08), slab(turnW, 13.1, 1.15, 0xd3c8ba, 0.2, 0.12), ...[...mfloors, 13.12].flatMap((y) => tubes(turnW, y, 1.12, [[0.18, 0.22, PINE], [0.46, 0.5, PINE], [0.7, 0.74, PINE], [0.9, 0.97, PINE]]))],
  rails: [...mfloors, 13.12].flatMap((y) => [0.72, 3.6, 6.5, 9.4, 12.4].map((u) => ['W', u, u + 0.06, y, 0.95, 1.1, 'bars', PINE])),
  boards: [
    ['W', 4.12, 13.58, 2.97, 4.0, 1.17, 'long', 0.35], ['A', -1.14, 12.18, 2.97, 4.0, 1.17, 'other', 0.35],
    ['W', 4.7, 7.7, 0.35, 2.8, 0.06, 'loaves', 0.55], ['W', 8.2, 10.2, 0.35, 2.8, 0.06, 'loaves', 0.55], ['A', 1.6, 5.4, 0.45, 2.7, 0.06, 'loaves', 0.55], ['A', 8.6, 11.8, 0.45, 2.7, 0.06, 'loaves', 0.55],
    ['W', 0.7, 2, 0.9, 2.7, 0.04, 'bills'], ['W', 8.4, 11.2, 7.35, 7.95, 1.17, 'psych'], ['A', 5.6, 8.2, 4.3, 4.85, 1.17, 'psych'], ['A', -0.05, 1, 5, 6.5, 0.06, 'nerves'],
  ],
  pictures: {
    long: [700, 76, bakery(210, 575)], other: [700, 54, bakery(110, 430)], loaves: [260, 200, loaves], psych: plate(280, 60, '#3b3a86', [['ΨΥΧΙΑΤΡΟΣ', 0.32, 'plain', 21, '#fff'], ['ΨΥΧΟΘΕΡΑΠΕΥΤΗΣ', 0.7, 'plain', 21, '#fff']]), nerves: plate(100, 140, '#e8e6e0', [['ΝΕΥΡΟΛΟΓΙΚΟ', 0.2, 'plain', 15, '#24262a'], ['ΙΑΤΡΕΙΟ', 0.36, 'plain', 17, '#24262a']]),
    bills: [100, 140, (g, w, h) => { ground(g, w, h, '#a49d92'); const r = dice(5); for (let i = 0; i < 13; i++) (g.fillStyle = ['#e6e2d8', '#d8d2c4', '#b5423c', '#efeee9', '#7f8f9c'][i % 5]), g.fillRect(w * 0.75 * r(), h * (0.3 + 0.5 * r()), 22, 30); }],
  },
  glows: [['W', 6.2, 1.5, 3.4, 3.2, 2.2, 1.2], ['W', 9.2, 1.5, 3, 3.2, 2.2, 1.2], ['A', 3.6, 1.5, 3.4, 3.2, 2.2, 1.2], ['A', 10, 1.5, 3, 3.2, 2.2, 1.2]],
};

/* ---------- the exhaust pipes ---------- */
function centaur(g, w, h) {
  ground(g, w, h, '#d99a22');
  (g.fillStyle = 'rgba(90,55,5,.28)'); for (let x = 0; x < w; x += 11) g.fillRect(x, 0, 2, h);
  g.save(), g.translate(w / 2, h * 0.36), g.transform(1, 0, -0.14, 1, 0, 0);
  for (const [d, col] of [[5, '#5c4412'], [0, '#2e3350']]) says(g, 'ΚΕΝΤΑΥΡΟΣ', d, d, w * 0.92, 'fat', h * 0.62, col);
  g.restore(), says(g, 'ΕΞΑΤΜΙΣΕΙΣ · ΚΑΤΑΛΥΤΕΣ', w / 2, h * 0.83, w * 0.92, 'plain', h * 0.21, '#a5402a');
}
function workshop(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#1b1918'), f.addColorStop(0.6, '#38332f'), f.addColorStop(1, '#4b4641'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#dfe9ea'), g.fillRect(w * 0.12, h * 0.14, w * 0.3, 3), g.fillRect(w * 0.55, h * 0.2, w * 0.28, 3);
  (g.fillStyle = '#77848a'), g.fillRect(w * 0.2, h * 0.35, 7, h * 0.6), g.fillRect(w * 0.72, h * 0.35, 7, h * 0.6);
  (g.fillStyle = '#262c36'), g.beginPath(), g.ellipse(w * 0.47, h * 0.72, w * 0.22, h * 0.1, 0, 0, 7), g.fill(), g.beginPath(), g.ellipse(w * 0.47, h * 0.62, w * 0.13, h * 0.09, 0, 0, 7), g.fill();
}
const checks = (g, w, h) => { ground(g, w, h, '#dc9226'), (g.fillStyle = '#1f1b16'); const q = w / 4; for (let y = 0, k = 0; y < h; y += q, k++) for (let x = k % 2; x < 4; x += 2) g.fillRect(x * q, y, q, q); };
const posts = [0, 3.55, 7, 10.55];
const kentavros = {
  name: 'mesogion-katechaki kentavros', at: AT, seed: 12708, levels: 2, gf: 3.95, fh: 2.95, back: 0, first: 9, paint: 0xd8c8ab,
  ring: [[-18.3, -44.1, 1], [-26.2, -51.9, 0], [-19.4, -58.9, 2], [-15.9, -62.2, 1], [-8, -54.1, 0]],
  frames: { F: { wall: 0 } },
  storeys: { 0: [[11.1, 'blind']] },
  plain: [['F', 0, null, -0.8, 3.95, 0, 0x2a2624]], panes: [],
  boxes: [['F', 0, 11.1, 2.85, 3.6, 0, 0.12, 0xd78f24], ['F', -0.1, 11.05, 3.62, 3.9, 0, 1.7, 0xc9cccb], ['F', 0.05, 11.05, 3.98, 6.95, 0, 0.12, 0xd99a22], ...posts.map((u) => ['F', u, u + 0.55, -0.5, 2.85, 0, 0.16, 0xdc9226])],
  boards: [['F', 0.06, 11.04, 4, 6.93, 0.14, 'name', 0.25], ['F', 3, 8.2, 2.92, 3.52, 0.14, 'small', 0.1], ...posts.map((u) => ['F', u + 0.02, u + 0.53, 0, 2.84, 0.18, 'checks']), ...[0, 1, 2].map((k) => ['F', posts[k] + 0.55, posts[k + 1], 0, 2.85, 0.03, 'workshop', 0.25])],
  pictures: { name: [700, 186, centaur], small: plate(420, 48, '#d78f24', [['ΚΕΝΤΑΥΡΟΣ', 0.52, 'fat', 42, '#3a3b4c']]), checks: [32, 176, checks], workshop: [200, 180, workshop] },
  glows: [['F', 5.5, 1.5, 4, 2, 2, 1.8]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '32_19': { 27298: mikel, 27300: farmakeio, 12711: magia }, '32_18': { 12708: kentavros } };
