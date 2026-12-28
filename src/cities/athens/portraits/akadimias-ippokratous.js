// Ακαδημίας with Ιπποκράτους, measured on panoramas of 2021 and 2022 (Mapillary 1692355554430040, 3144718669149943, 1629435944092482, 1505667999834925, 1415963675595369, 253025297003109,
// 747015346260673, 219262713761730, 5513769515365639, 1277993699684717, 850679612777791). See src/world/portrait.js for what the numbers are.
import { BIG, DOOR, SHOP, WINDOW, ground, plate, says } from './draw.js';

const AT = [-71, -719], DEEP = 18, STRIP = 6, SHUTTER = 14, DOORS = 3, LOUVRES = 10, BOOKS = 9;
const row = (n, f) => Array.from({ length: n }, (_, k) => f(k));
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

// --- the bookshop's house: white, of the twenties, round at the corner
const WHITE = 0xe3ddd1, TRIM = 0xebe6dc, G = 7.6, F = 4.05, floorAt = (k) => G + F * k, ARC = ['c6', 'c5', 'c4', 'c3', 'c2', 'c1'], SEG = 1.21;
/** The sign goes round the corner, a quarter of it on each piece of the wall. */
const books = (k) => (g, w, h) => { ground(g, w, h, '#6d1f33'), g.save(), g.translate(-w * k, 0), says(g, 'greekbooks.gr', w * 2, h * 0.5, w * 3.5, 'soft', h * 0.62, '#f3eee9'), g.restore(); };
function shelves(g, w, h) {
  const r = dice(17); ground(g, w, h, '#22282a'), (g.fillStyle = '#3a4a4d'), g.fillRect(0, 0, w, h * 0.36), (g.fillStyle = '#7f77c9'), g.fillRect(w * 0.42, h * 0.24, w * 0.24, h * 0.34);
  for (const y of [0.64, 0.8, 0.97]) {
    (g.fillStyle = '#5f7b84'), g.fillRect(0, h * y, w, 4);
    for (let x = 3; x < w - 8; x += 11 + 5 * r()) (g.fillStyle = ['#b6402f', '#e7e0cf', '#33507e', '#d8a13b', '#8a2f3c', '#cfd6d8', '#55794f'][Math.floor(7 * r())]), g.fillRect(x, h * y - 9 - 13 * r(), 9, 22), (g.fillStyle = '#22282a'), g.fillRect(x, h * y + 4, 9, 13);
  }
  (g.strokeStyle = '#4c6b7c'), (g.lineWidth = 7), g.strokeRect(2, 2, w - 4, h - 4), g.beginPath(), g.moveTo(0, h * 0.3), g.lineTo(w, h * 0.3), g.stroke();
}
function used(g, w, h) { // the old books of the bazaar
  ground(g, w, h, '#a72a28'), (g.fillStyle = '#efc62a'), g.beginPath(), g.moveTo(0, h * 0.52), g.lineTo(w * 0.24, h * 0.55), g.lineTo(w * 0.5, h * 0.8), g.lineTo(w * 0.76, h * 0.55), g.lineTo(w, h * 0.52), g.lineTo(w, h), g.lineTo(0, h), g.fill();
  says(g, 'ΜΕΤΑΧΕΙΡΙΣΜΕΝΑ ΠΑΛΑΙΑ ΒΙΒΛΙΑ', w / 2, h * 0.11, w * 0.94, 'slab', h * 0.15, '#f0c840'), says(g, 'ΜΕΓΑΛΟ ΠΑΖΑΡΙ', w * 0.28, h * 0.29, w * 0.5, 'plain', h * 0.14, '#fff'), says(g, 'ΖΑΜΠΑΡΑ', w * 0.52, h * 0.47, w * 0.6, 'didot', h * 0.26, '#f3cf45');
  says(g, 'ΑΓΟΡΕΣ - ΠΩΛΗΣΕΙΣ', w / 2, h * 0.65, w * 0.34, 'plain', h * 0.1, '#fff'), says(g, '1€ - 2€ - 3€ - 5€', w * 0.8, h * 0.76, w * 0.32, 'plain', h * 0.12, '#b02a22'), says(g, 'ΛΟΓΟΤΕΧΝΙΑ · ΙΣΤΟΡΙΑ · ΠΟΙΗΣΗ · ΤΕΧΝΗ', w / 2, h * 0.92, w * 0.92, 'plain', h * 0.09, '#5b3a16');
}
/** A shutter with what is sprayed on it. */
const sprayed = (kind) => (g, w, h) => {
  ground(g, w, h, '#5a5c5e'); for (let y = 0; y < h; y += 7) (g.fillStyle = '#46484a'), g.fillRect(0, y, w, 2);
  if (kind === 'bird') {
    (g.fillStyle = '#e8742a'), g.beginPath(), g.ellipse(w * 0.4, h * 0.5, w * 0.2, h * 0.17, -0.4, 0, 7), g.fill(), (g.fillStyle = '#f0dc1e'), g.beginPath(), g.arc(w * 0.62, h * 0.45, w * 0.19, 0, 7), g.fill(), g.beginPath(), g.ellipse(w * 0.68, h * 0.86, w * 0.26, h * 0.26, 0, 0, 7), g.fill();
    (g.fillStyle = '#d8a51c'), g.beginPath(), g.ellipse(w * 0.4, h * 0.58, w * 0.17, h * 0.05, -0.2, 0, 7), g.fill(); (g.strokeStyle = '#eee'), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * 0.1, h * 0.2), g.lineTo(w * 0.2, h * 0.14), g.lineTo(w * 0.28, h * 0.22), g.lineTo(w * 0.42, h * 0.12), g.lineTo(w * 0.7, h * 0.2), g.stroke();
  } else if (kind === 'blue') {
    (g.fillStyle = '#5f93b5'), (g.strokeStyle = '#e8d62a'), (g.lineWidth = 6);
    for (let k = 0; k < 4; k++) g.beginPath(), g.moveTo(w * (0.08 + 0.2 * k), h * 0.92), g.lineTo(w * (0.1 + 0.2 * k), h * 0.42), g.lineTo(w * (0.2 + 0.2 * k), h * 0.55), g.lineTo(w * (0.29 + 0.2 * k), h * 0.4), g.lineTo(w * (0.3 + 0.2 * k), h * 0.9), g.closePath(), g.fill(), g.stroke();
  } else {
    (g.fillStyle = '#a37424'), g.beginPath(), g.arc(w / 2, h * 0.6, w * 0.44, 0, 7), g.fill(), (g.fillStyle = '#4c8f45'), g.beginPath(), g.arc(w / 2, h * 0.6, w * 0.32, 0, 7), g.fill(), (g.strokeStyle = '#d6e6c4'), (g.lineWidth = 6), g.beginPath(), g.arc(w * 0.45, h * 0.58, w * 0.15, 0.3, 4.4), g.stroke(), g.beginPath(), g.arc(w * 0.6, h * 0.62, w * 0.12, 3, 6.8), g.stroke();
  }
};
const cellar = plate(300, 98, '#5d3a28', [['ΤΟ ΚΕΛΑΡΙ', 0.4, 'slab', 34, '#efe6d6'], ['ΤΗΣ ΜΟΝΗΣ', 0.74, 'slab', 28, '#efe6d6']]);
const akad = [1, 6, 11.1, 16.2], ippo = [5.6, 11.6, 17.2, 22.8, 28.4, 34];
const around = [['I', 0], ['I', null], ...ARC.map((c) => [c, null]), ['K', 20.83]];
const upper = (f, c, one) => [ // one: the single window next to the corner
  [f, c - 1.7, c + 1.7, floorAt(0), floorAt(1), 0.03, LOUVRES, 0, 1, 1], [f, c - 1.6, c + 1.6, floorAt(1), floorAt(2), 0.03, 19, 0, 1, 2], one ? [f, c - 0.9, c + 0.9, floorAt(2), floorAt(3), 0.03, WINDOW, 0, 1, 3] : [f, c - 1.7, c + 1.7, floorAt(2), floorAt(3), 0.03, WINDOW, 0, 3, 3], [f, c - 1.95, c + 1.95, floorAt(3) - 0.2, floorAt(4) - 0.6, 0.03, WINDOW, 0, 1, 4],
];
const pier = (f, a, z) => [[f, a, z, -0.8, 6.1, 0, 0.16, TRIM], [f, a - 0.08, z + 0.08, 6.1, 6.45, 0, 0.26, TRIM]], pilaster = (f, a, z) => [[f, a, z, G + 0.1, 19, 0, 0.17, TRIM], [f, a - 0.06, z + 0.06, 18.7, 19.2, 0, 0.27, TRIM]];
const mezz = (f, a, z) => [f, a, z, 3.55, 6.15, 0.03, WINDOW, 0, 3, 1];
const bookshop = {
  name: 'akadimias-ippokratous greekbooks', at: AT, seed: 29036, levels: 5, gf: G, fh: F, back: 0, first: 9, paint: WHITE,
  ring: [[-53.4, -4.1, 2], [-51.7, -1.5, 2], [-35.4, -12.3, 2], [-37, -14.8, 0], [-25.8, -22.2, 1], [-14.31, -4.82, 1], [-13.78, -3.73, 1], [-13.55, -2.56, 1], [-13.64, -1.36, 1], [-14.03, -0.22, 1], [-14.7, 0.77, 1], [-15.61, 1.56, 1], [-47.5, 22.6, 0], [-56.2, 9.4, 2], [-51.1, 6, 2], [-56.4, -2.1, 0]],
  frames: { K: { wall: 4 }, ...Object.fromEntries(row(6, (k) => [`c${k + 1}`, { wall: 5 + k }])), I: { wall: 11 } },
  storeys: { 4: [[20.83, 'blind']], ...Object.fromEntries(row(6, (k) => [5 + k, [[SEG, 'blind']]])), 11: [[38.21, 'blind']] },
  plain: ['K', ...ARC, 'I'].map((f) => [f, 0, null, -0.8, G, 0, WHITE]),
  panes: [
    ...akad.flatMap((c, k) => upper('K', c, !k)), ...ippo.flatMap((c) => upper('I', c, false)), ...upper('I', 36.9, true).slice(0, 3),
    ...row(4, (k) => ['c4', 'c3'].map((f) => [f, 0, SEG, floorAt(k), floorAt(k + 1), 0.03, k < 3 ? DOORS : WINDOW, 0, 1, k + 1])).flat(), ...row(3, (k) => ['c6', 'c1'].map((f) => [f, -0.3, 1.5, floorAt(k), floorAt(k + 1), 0.03, WINDOW, 0, 1, k + 1])).flat(),
    mezz('K', 4.1, 8.1), mezz('K', 14.8, 18.6), ['K', -0.6, 2.7, 3.7, 6.1, 0.03, WINDOW, 0, 1, 1], ...[11.6, 17.2, 22.8, 28.4, 34].map((c) => mezz('I', c - 2, c + 2)), ...['c5', 'c4', 'c3', 'c2'].map((f) => [f, -0.2, 1.4, 3.9, 6.3, 0.03, WINDOW, 0, 1, 1]), ['I', 36.3, 38.2, 3.7, 6.1, 0.03, WINDOW, 0, 1, 1],
    ['K', 4.4, 8, -0.1, 3.7, 0.04, SHUTTER], ['K', 9.9, 13, 0, 5.2, 0.04, DOOR], ['K', 15, 18.4, 0.1, 2.75, 0.04, BIG, BOOKS], ['I', 27, 30, 0.1, 3.2, 0.04, BIG], ['I', 4.2, 6.6, 0, 3.6, 0.04, DOOR],
  ],
  boxes: [
    ...[[3, 4.2], [8.2, 9.4], [13.3, 14.6], [18.8, 20.2]].flatMap(([a, z]) => pier('K', a, z)), ...[[8, 9.4], [13.7, 15.1], [19.4, 20.7], [24.8, 26.2], [30.6, 32], [35.2, 36.3]].flatMap(([a, z]) => pier('I', a, z)),
    ...[2.9, 8.1, 13.2, 18.4].flatMap((a) => pilaster('K', a, a + 1)), ...[2.4, 8.2, 14, 19.6, 25.2, 30.8, 35.1].flatMap((a) => pilaster('I', a, a + 1)), ...[4.35, 9.6, 14.8].map((a) => ['K', a - 0.7, a + 0.7, floorAt(3) + 0.35, 23.2, 0, 0.17, TRIM]), ...[2.9, 8.7, 14.5, 20.1, 25.7, 31.3].map((a) => ['I', a - 0.7, a + 0.7, floorAt(3) + 0.35, 23.2, 0, 0.17, TRIM]),
    // bands between shop and mezzanine
    ['K', 4.2, 8.2, 3.3, 3.62, 0, 0.22, TRIM], ['K', 14.6, 18.8, 3.75, 3.95, 0, 0.14, TRIM], ...[11.6, 17.2, 22.8, 28.4, 34].map((c) => ['I', c - 2.15, c + 2.15, 3.35, 3.62, 0, 0.22, TRIM]),
    // brackets under the great cornice
    ...row(16, (k) => ['I', 1.4 + 2.35 * k, 1.75 + 2.35 * k, 19.05, 19.5, 0, 0.75, TRIM]), ...row(8, (k) => ['K', 1.5 + 2.45 * k, 1.85 + 2.45 * k, 19.05, 19.5, 0, 0.75, TRIM]),
    // the entrance of ΙΡΙΣ on Ακαδημίας under its canopy, and the gabled one on Ιπποκράτους
    ['K', 9.2, 14.4, 6.05, 6.5, 0, 2.1, 0xcfc8bb], ['K', 9.9, 13, 3.3, 3.95, 0, 0.12, 0x9b8a63], ['I', 3.2, 4, -0.8, 5, 0, 0.45, TRIM], ['I', 6.8, 7.6, -0.8, 5, 0, 0.45, TRIM], ['I', 2.8, 8, 4.7, 5.15, 0, 0.7, TRIM], ['I', 3.5, 7.3, 5.15, 5.5, 0, 0.6, TRIM], ['I', 4.3, 6.5, 5.5, 5.85, 0, 0.55, TRIM], ['I', 5, 5.8, 5.85, 6.15, 0, 0.5, TRIM],
    ['K', 15.9, 17.1, 4.5, 5.35, 0.05, 0.4, 0xdedfdc], ['I', 32.3, 35, -0.4, 3.1, 0, 0.05, 0xefece6],
  ],
  cloths: [['I', 15.3, 19, 3.35, 1.2, 0.65, 0x222326], ['I', 20.9, 24.6, 3.35, 1.2, 0.65, 0x222326], ['I', 9.8, 13.4, 2.6, 1.1, 0.6, 0xb7ad9f]],
  sweeps: [
    { path: around, col: TRIM, profile: [[0, 6.5], [0.2, 6.6], [0.32, 6.95], [0.7, 7.15], [0.75, 7.5], [0, 7.62]] }, { path: around, col: TRIM, profile: [[0, 19.2], [0.35, 19.4], [0.95, 19.6], [1.05, 19.95], [0, 20.1]] },
    { path: around, col: TRIM, profile: [[0, 23.3], [0.3, 23.4], [0.5, 23.75], [0.5, 23.95], [0, 24]] }, { path: [['c6', 1.1], ['c6', null], ['c5', null], ['c4', null], ['c3', null], ['c2', null], ['c2', 1.21]], col: 0x6d1f33, profile: [[0, 3.2], [0.12, 3.2], [0.12, 4.1], [0, 4.1]] },
  ],
  boards: [
    ...['c5', 'c4', 'c3', 'c2'].flatMap((f, k) => [[f, 0, SEG, 3.22, 4.08, 0.15, `sign${k}`, 0.5], [f, 0.06, SEG - 0.06, 0.1, 2.95, 0.04, 'shelves', 0.45]]), ['K', 0, 0.97, 0.1, 2.95, 0.04, 'shelves', 0.45], ['K', 0.98, 1.95, 0.1, 2.95, 0.04, 'shelves', 0.45], ['I', 36.6, 38, 0.1, 2.95, 0.04, 'shelves', 0.45], ['K', 15, 18.4, 0.15, 2.7, 0.07, 'stall', 0.4],
    ['K', 14.7, 18.8, 2.72, 4.02, 0.2, 'used', 0.35], ['K', 10.2, 12.7, 3.36, 3.9, 0.14, 'iris'], ['I', 10.1, 13.1, 2.62, 3.58, 0.24, 'cellar', 0.2], ['I', 10.3, 12.9, 0, 2.55, 0.05, 'wreath'], ['I', 15.8, 18.6, 0, 2.75, 0.05, 'blue'], ['I', 21.4, 24.2, 0, 2.75, 0.05, 'bird'],
  ],
  pictures: {
    ...Object.fromEntries(row(4, (k) => [`sign${k}`, [146, 104, books(k)]])), shelves: [120, 280, shelves], stall: [340, 255, (g, w, h) => (shelves(g, w, h), says(g, 'ΒΙΒΛΙΑ', w * 0.4, h * 0.3, w * 0.4, 'plain', 34, '#d5342c'))], used: [451, 143, used], iris: plate(200, 43, '#a8956b', [['Ι Ρ Ι Σ', 0.54, 'didot', 32, '#4a3f2c']]),
    cellar, wreath: [208, 204, sprayed('wreath')], blue: [224, 220, sprayed('blue')], bird: [224, 220, sprayed('bird')],
  },
  glows: [['c4', 0, 1.6, 3.8, 2.6, 2.4, 1.9], ['K', 1.4, 1.4, 2.8, 2.6, 2.4, 1.9], ['K', 16.7, 1.4, 3, 2.8, 2.1, 1.3]],
};

// --- ΤΑΠΙΤ: open galleries behind thin white fins, and a blind tower in the corner
const GREY = 0xbdbab2, FIN = 0xdedfdb, BROWN = 0x4a3029, TG = 7, TF = 2.75, deck = (k) => TG + TF * k, KU = 19.89;
function galleries(f, a, z, n) {
  const step = (z - a) / n;
  return [
    ...row(7, (k) => [[f, a, z, deck(k) - 0.22, deck(k) + 0.08, 0, 1.5, 0xc9c6be], [f, a, z, deck(k) + 0.28, deck(k) + 0.52, 1.42, 1.5, FIN], [f, a, z, deck(k) + 0.86, deck(k) + 0.93, 1.4, 1.48, FIN]]).flat(),
    ...row(n + 1, (k) => [f, a + step * k - 0.05, a + step * k + 0.05, TG - 0.5, deck(7) + 0.4, 1.5, 1.66, FIN]), [f, a, z, deck(7) - 0.12, deck(7) + 0.5, 0, 1.5, 0xc9c6be], ...row(n - 1, (k) => [f, a + step * (k + 1) - 0.12, a + step * (k + 1) + 0.12, TG - 0.75, TG - 0.2, 0, 1.45, 0xaeaba3]),
  ];
}
function murals(g, w, h) {
  const r = dice(41); ground(g, w, h, '#57504e');
  for (let k = 0; k < 7; k++) { const x = (w * k) / 7; (g.fillStyle = ['#4a4040', '#3d3a44', '#5b5550'][k % 3]), g.fillRect(x + 6, h * 0.14, w / 7 - 12, h * 0.86); (g.fillStyle = '#c9c4b8'), g.fillRect(x - 5, 0, 10, h); }
  const cols = ['#d8892f', '#3f9a8c', '#7a4aa0', '#d9d4c8', '#3b6db0', '#b8344a', '#8fb23a'];
  for (let k = 0; k < 26; k++) { const x = w * r(), y = h * (0.35 + 0.5 * r()); g.strokeStyle = cols[k % 7], g.lineWidth = 3 + 5 * r(), g.beginPath(), g.moveTo(x, y); for (let q = 0; q < 4; q++) g.quadraticCurveTo(x + 40 * (r() - 0.3), y - 50 * r(), x + 14 * q + 20 * r(), y + 34 * (r() - 0.4)); g.stroke(); }
}
const stood = (g, text, w, h, size, col, top = 0) => [...text].forEach((c, k, l) => says(g, c, w / 2, top + (h - top) * ((k + 0.5) / l.length), w, 'plain', size, col));
const tapit = {
  name: 'akadimias-ippokratous tapit', at: AT, seed: 23412, levels: 8, gf: TG, fh: TF, back: 0, first: 9, paint: GREY,
  ring: [[4.7, -38.7, 2], [8.2, -33.4, 2], [18.8, -40.1, 0], [28, -25.9, 1], [8.2, -13.2, 1], [6.3, -16.1, 1], [1.7, -13.2, 1], [-9.1, -29.9, 0]],
  frames: { I: { wall: 3 }, T: { wall: 4 }, S: { wall: 5 }, K: { wall: 6 }, inK: { wall: 6, from: [2.5, -6.64], to: [20.86, -6.64] }, inI: { wall: 3, from: [1.2, -2.5], to: [23.5, -2.5] }, end: { wall: 6, from: [2.5, 0], to: [2.5, -6.64] } },
  storeys: { 3: [[23.52, 'blind']], 4: [[3.47, 'blind', { tint: 0xd2d0c8 }]], 5: [[5.44, 'blind', { tint: 0xc9c7bf }]], 6: [[KU, 'blind']] },
  plain: [['K', 0, 2.5, -0.8, TG, 0, 0xa99c86], ['K', 2.5, null, 3.6, TG, 0, GREY], ['S', 0, null, 3.6, TG, 0, 0xc9c7bf], ['T', 0, null, 3.6, TG, 0, 0xd2d0c8], ['I', 0, null, 3.6, TG, 0, GREY], ['inK', 0, null, -0.8, 3.7, 0, 0x8d8880], ['inI', 0, null, -0.8, 3.7, 0, 0x8d8880], ['end', 0, null, -0.8, 3.7, 0, 0xb5b1a8]],
  panes: [
    ...row(7, (k) => [['K', 0.1, 19.8, deck(k), deck(k + 1), 0.03, DOORS, 0, 7, k + 1], ['I', 1.3, 23.4, deck(k), deck(k + 1), 0.03, DOORS, 0, 8, k + 1], ['S', 3.6, 5.4, deck(k), deck(k + 1), 0.03, WINDOW, 0, 1, k + 1]]).flat(),
    ['K', 2.9, 19.7, 4.05, 6.7, 0.03, STRIP, 0, 6, 1], ['I', 1.4, 23.4, 4.05, 6.7, 0.03, STRIP, 0, 7, 1], ['S', 3.6, 5.4, 4.3, 7, 0.03, WINDOW, 0, 1, 1], ['inI', 0.6, 21.9, -0.1, 3.5, 0.04, SHUTTER, 0, 7],
  ],
  boxes: [
    ...galleries('K', 0, KU - 0.05, 7), ...galleries('I', 1.25, 23.5, 6),
    ...[[2.5, 3.2], [6.6, 7.7], [11, 12.1], [15.4, 16], [KU - 0.75, KU - 0.02]].map(([a, z]) => ['K', a, z, -0.8, 3.62, -0.75, 0, 0xd6d3cb]), ['T', 2.55, 3.46, -0.8, 3.62, -0.8, 0, 0xd6d3cb], ['T', 0, 0.5, -0.8, 3.62, -0.8, 0, 0xd6d3cb], ...[5.4, 9.9, 14.4, 18.9, 22.8].map((a) => ['I', a, a + 0.6, -0.8, 3.62, -0.7, 0, 0xd6d3cb]),
    // brown frames of the long windows over the arcade
    ...[['K', 2.8, 19.8], ['I', 1.3, 23.45]].flatMap(([f, a, z]) => [[f, a, z, 4, 4.14, 0, 0.12, BROWN], [f, a, z, 6.1, 6.22, 0, 0.12, BROWN], [f, a, z, 4.75, 4.84, 0, 0.1, BROWN]]), ...row(13, (k) => ['K', 2.8 + 1.4 * k, 2.92 + 1.4 * k, 4.1, 6.1, 0, 0.1, BROWN]),
    // what is left of the stone house that stood here
    ['K', 0.2, 2.35, -0.8, 6.2, 0, 0.2, 0xa3957d], ['K', 0.1, 2.45, 4.1, 4.4, 0, 0.42, 0xb3a78f], ['K', 7.2, 9.2, 3.6, 4.1, 0, 0.14, 0xd8d6cf],
  ],
  floors: [['K', [[2.5, 0], [KU, 0], [KU, -6.7], [2.5, -6.7]], 3.62, false, 0xb0ada5], ['K', [[KU, -5.44], [KU + 3.47, -5.44], [KU + 3.47, -6.7], [KU, -6.7]], 3.62, false, 0xb0ada5], ['I', [[0, 0], [23.52, 0], [23.52, -2.55], [0, -2.55]], 3.63, false, 0xb0ada5]],
  boards: [
    ['inK', 0.2, 18.2, -0.05, 3.55, 0.05, 'murals'], ['S', 0.35, 3.35, 3.9, 8.3, 0.05, 'fund'], ['T', 0.35, 3.1, 3.75, 8.2, 0.05, 'short'], ['K', 15.1, 19.7, 3.4, 4.03, 0.1, 'metal'], ['K', 12.4, 14.9, 3.45, 3.95, 0.1, 'health'], ['T', 1.5, 1.95, 11, 21, 0.05, 'down'], ['K', 0.6, 1.9, 0, 3.9, 0.22, 'old'],
  ],
  pictures: {
    murals: [700, 140, murals], fund: plate(210, 308, '#e9eceb', [['ΤΑΜΕΙΟ', 0.17, 'plain', 40, '#2f4f8f'], ['ΠΡΟΝΟΙΑΣ', 0.38, 'plain', 40, '#2f4f8f'], ['ΙΔΙΩΤΙΚΟΥ', 0.59, 'plain', 40, '#2f4f8f'], ['ΤΟΜΕΑ', 0.8, 'plain', 40, '#2f4f8f']]), short: [192, 312, (g, w, h) => (ground(g, w, h, '#eceeed'), stood(g, 'ΤΑΠΙΤ', w, h * 0.95, 46, '#2f4f8f', h * 0.05))],
    metal: [414, 57, (g, w, h) => (ground(g, w, h, '#bdbab2'), says(g, 'Τ. Α. Π. Ι. Τ.', w / 2, h * 0.28, w * 0.4, 'plain', 25, '#4f4a43'), says(g, 'ΤΑΜΕΙΟ ΠΡΟΝΟΙΑΣ ΙΔΙΩΤΙΚΟΥ ΤΟΜΕΑ', w / 2, h * 0.74, w * 0.96, 'plain', 22, '#4f4a43'))],
    health: plate(225, 45, '#e6e3e6', [['ΚΕΝΤΡΟ ΥΓΕΙΑΣ', 0.54, 'plain', 22, '#8a4470']]), down: [28, 620, (g, w, h) => (ground(g, w, h, '#d2d0c8'), stood(g, 'ΤΑΜΕΙΟ ΠΡΟΝΟΙΑΣ ΙΔΙΩΤΙΚΟΥ ΤΟΜΕΑ', w, h, 17, '#77746d'))],
    old: [65, 195, (g, w, h) => { ground(g, w, h, '#a3957d'), (g.fillStyle = '#2b2622'), g.fillRect(w * 0.26, h * 0.5, w * 0.48, h * 0.5), g.beginPath(), g.arc(w / 2, h * 0.3, w * 0.36, Math.PI, 0), g.fill(), g.fillRect(w * 0.14, h * 0.3, w * 0.72, h * 0.03); g.strokeStyle = '#8a7d66', g.lineWidth = 2; for (let y = 0; y < h; y += 16) g.strokeRect(-4, y, w * 0.22, 16), g.strokeRect(w * 0.84, y, w * 0.3, 16); }],
  },
};

// --- the white offices, a grid of deep fins over closed shutters
const PURE = 0xe4e3de, WG = 8, WF = 2.8, level = (k) => WG + WF * k;
const grid = {
  name: 'akadimias-ippokratous grid', at: AT, seed: 21271, levels: 6, gf: WG, fh: WF, back: 0, first: 9, paint: PURE,
  ring: [[13.9, -3.6, 1], [29.1, -13.2, 0], [36.2, -2.3, 2], [31.4, 0.8, 2], [32.8, 3.1, 0], [18.3, 12.3, 1], [11.9, 2.4, 1], [16, -0.2, 1]],
  frames: { I: { wall: 0 }, K: { wall: 5 }, W: { wall: 6 }, Q: { wall: 7 }, inI: { wall: 0, from: [0, -1.4], to: [16.58, -1.4] }, inQ: { wall: 7, from: [1.4, -1.4], to: [5.4, -1.4] }, inW: { wall: 6, from: [-1.4, -1.4], to: [3.45, -1.4] }, inK: { wall: 5, from: [1.4, -1.4], to: [11.79, -1.4] } },
  storeys: { 0: [[17.98, 'blind']], 5: [[11.79, 'blind']], 6: [[4.85, 'blind']], 7: [[4, 'blind']] },
  plain: [...['I', 'K', 'W', 'Q'].map((f) => [f, 0, null, 5.4, WG, 0, PURE]), ...['inI', 'inQ', 'inW', 'inK'].map((f) => [f, 0, null, -0.8, 5.5, 0, 0xc6c4bd])],
  panes: [
    ...row(5, (k) => [['I', 0.3, 17.7, level(k), level(k + 1), 0.03, DEEP, 0, 12, k + 1], ['K', 0.7, 11.5, level(k), level(k + 1), 0.03, DEEP, 0, 6, k + 1], ['Q', 0.2, 3.8, level(k), level(k + 1), 0.03, DEEP, 0, 2, k + 1]]).flat(),
    ['I', 0.3, 17.7, 5.9, 8, 0.03, STRIP, 0, 7, 1], ['Q', 0.2, 3.8, 5.9, 8, 0.03, STRIP, 0, 2, 1], ['K', 3.8, 11.4, 5.9, 8, 0.03, STRIP, 0, 3, 1],
    ['inI', 0.4, 16.2, -0.1, 4.9, 0.04, SHUTTER, 0, 5], ['inQ', 0.3, 3.7, -0.1, 4.9, 0.04, SHUTTER, 0, 1], ['inW', 0.3, 4.6, -0.1, 4.9, 0.04, SHUTTER, 0, 1], ['inK', 0.3, 10.1, -0.1, 4.9, 0.04, SHUTTER, 0, 3],
  ],
  boxes: [
    // fins, and the open frame that they carry over the roof
    ...row(13, (k) => ['I', 0.22 + 1.45 * k, 0.38 + 1.45 * k, WG, 22.9, 0, 0.42, 0xeeede9]), ...row(7, (k) => ['K', 0.6 + 1.8 * k, 0.78 + 1.8 * k, WG, 22.9, 0, 0.42, 0xeeede9]), ...[0.1, 1.92, 3.75].map((u) => ['Q', u, u + 0.16, WG, 22.9, 0, 0.42, 0xeeede9]),
    ['I', 0.2, 17.98, 22.85, 23.05, -0.1, 0.45, 0xeeede9], ['K', 0.5, 11.79, 22.85, 23.05, -0.1, 0.45, 0xeeede9], ['Q', 0, 4, 22.85, 23.05, -0.1, 0.45, 0xeeede9], ...['I', 'K', 'Q', 'W'].map((f) => [f, 0, { I: 17.98, K: 11.79, Q: 4, W: 4.85 }[f], WG - 0.28, WG - 0.05, 0, 0.12, 0xd4d3cd]),
    ...[2.8, 7.4, 12, 15.9].map((u) => ['I', u, u + 0.55, -0.8, 5.42, -1.38, -0.5, 0xdddbd5]), ['K', 0, 0.7, -0.8, 5.42, -0.9, -0.05, 0xdddbd5], ['K', 6, 6.6, -0.8, 5.42, -1.38, -0.5, 0xdddbd5], ['K', 11, 11.78, -0.8, 5.42, -1.38, -0.05, 0xdddbd5],
  ],
  floors: ['I', 'K', 'W', 'Q'].map((f, k) => { const z = [17.98, 11.79, 4.85, 4][k]; return [f, [[0, 0], [z, 0], [z, -1.5], [0, -1.5]], 5.41 + 0.004 * k, false, 0xc9c7c0]; }).concat([['K', [[-1.6, -1.6], [0, 0], [1.4, -1.5], [1.4, -5]], 5.4, false, 0xc9c7c0]]),
  boards: [], pictures: {},
};

// --- ΟΜΗΡΟΣ: his head on a wall of dark glass
const PLATE = 0xd9dbda, HG = 7.6, HF = 2.8;
function homer(g, w, h) {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#28324f'), f.addColorStop(0.6, '#333f61'), f.addColorStop(1, '#222a43'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  const X = (x) => w * x, Y = (y) => h * y, r = dice(77); g.fillStyle = '#eceef0';
  const blob = (x, y, a, b, t = 0) => (g.beginPath(), g.ellipse(X(x), Y(y), X(a), Y(b), t, 0, 7), g.fill());
  // the curls round the brow and the beard; the face is left dark, as on a stencil
  for (let k = 0; k < 17; k++) { const a = Math.PI * (0.97 + (1.06 * k) / 16); blob(0.52 + 0.235 * Math.cos(a), 0.31 + 0.2 * Math.sin(a), 0.026 + 0.012 * r(), 0.02 + 0.008 * r(), a); }
  for (let k = 0; k < 9; k++) blob(0.285 + 0.012 * (r() - 0.5), 0.3 + 0.02 * k, 0.02 + 0.01 * r(), 0.012), blob(0.755 + 0.012 * (r() - 0.5), 0.3 + 0.02 * k, 0.018 + 0.01 * r(), 0.012);
  blob(0.52, 0.235, 0.15, 0.05), blob(0.44, 0.315, 0.066, 0.012, -0.15), blob(0.6, 0.315, 0.066, 0.012, 0.15), blob(0.43, 0.355, 0.045, 0.01), blob(0.61, 0.355, 0.045, 0.01), blob(0.52, 0.37, 0.018, 0.055), blob(0.4, 0.42, 0.035, 0.028, 0.5), blob(0.64, 0.42, 0.035, 0.028, -0.5);
  blob(0.47, 0.455, 0.05, 0.012, -0.3), blob(0.57, 0.455, 0.05, 0.012, 0.3);
  for (let k = 0; k < 40; k++) { const t = r(), y = 0.47 + 0.15 * t, s = 0.17 * (1 - t * 0.75); blob(0.52 + s * (2 * r() - 1), y, 0.012 + 0.012 * r(), 0.006 + 0.012 * r(), r() * 3); }
  says(g, 'ΟΜΗΡΟΣ', X(0.52), Y(0.79), X(0.72), 'fat', h * 0.125, '#eceef0');
  g.strokeStyle = 'rgba(150,165,190,.55)', g.lineWidth = 1.5;
  for (let k = 0; k <= 8; k++) g.beginPath(), g.moveTo(X(k / 8), 0), g.lineTo(X(k / 8), h), g.stroke();
  for (let k = 0; k <= 12; k++) g.beginPath(), g.moveTo(0, Y(k / 12)), g.lineTo(w, Y(k / 12)), g.stroke();
  (g.fillStyle = '#11151f'); for (const y of [0.1, 0.27, 0.44]) g.beginPath(), g.moveTo(X(0.5), Y(y)), g.lineTo(X(0.625), Y(y)), g.lineTo(X(0.65), Y(y + 0.05)), g.lineTo(X(0.5), Y(y + 0.05)), g.fill();
}
function school(g, w, h) {
  ground(g, w, h, '#1c1e24'), (g.fillStyle = '#2d6db4'), g.fillRect(0, 0, h * 1.05, h), (g.fillStyle = '#e9eef2'), g.beginPath(), g.ellipse(h * 0.52, h * 0.5, h * 0.3, h * 0.38, 0, 0, 7), g.fill(), (g.fillStyle = '#2d6db4'), g.beginPath(), g.ellipse(h * 0.52, h * 0.46, h * 0.17, h * 0.2, 0, 0, 7), g.fill();
  says(g, 'ΟΜΗΡΟΣ', h * 1.05 + (w - h) / 2, h * 0.46, w - h * 1.4, 'fat', h * 0.52, '#f1f2f3');
}
const omiros = {
  name: 'akadimias-ippokratous omiros', at: AT, seed: 21268, levels: 6, gf: HG, fh: HF, back: 0, first: 9, paint: PLATE,
  ring: [[41.6, -2.5, 2], [47.7, 7.1, 0], [24.4, 21.9, 1], [18.3, 12.3, 0]], frames: { K: { wall: 2 }, in: { wall: 2, from: [0, -2.4], to: [11.37, -2.4] } }, storeys: { 2: [[11.37, 'blind']] },
  plain: [['K', 0, null, 4.4, HG, 0, PLATE], ['in', 0, null, -0.8, 4.5, 0, 0xb5b6b4]],
  panes: [['in', 0.4, 10.4, -0.1, 3.9, 0.04, SHUTTER, 0, 4]],
  boxes: [
    ['K', 0, 11.37, 21.2, 21.75, 0, 0.55, PLATE], ['K', 0, 0.55, 4.4, 21.3, 0, 0.55, PLATE], ['K', 10.8, 11.37, 4.4, 21.3, 0, 0.55, PLATE], ['K', 0.55, 10.8, 9.5, 21.2, 0, 0.3, 0x1b2030], ['K', 0.55, 10.8, 8.5, 9.5, 0, 0.05, 0x23262b], ['K', 0.55, 10.8, 7.9, 8.5, 0, 0.55, PLATE], ['K', 0.55, 10.8, 4.4, 6.2, 0, 0.55, PLATE], ['K', 0.55, 10.8, 6.2, 7.9, 0, 0.5, PLATE],
    ['K', 10.3, 11.3, -0.8, 4.42, -0.9, 0, 0xe3e3df], ['K', 0.05, 0.7, -0.8, 4.42, -0.9, 0, 0xe3e3df],
  ],
  floors: [['K', [[0, 0.5], [11.37, 0.5], [11.37, -2.45], [0, -2.45]], 4.39, false, 0xbfc0be]],
  boards: [['K', 0.6, 10.75, 9.55, 21.15, 0.33, 'homer', 0.1], ['K', 0.7, 10.65, 6.3, 7.75, 0.53, 'institute', 0.15], ['in', 5, 9.4, 2.9, 4, 0.1, 'school', 0.4]],
  pictures: { homer: [420, 480, homer], institute: plate(690, 100, '#1f2a4a', [['ΙΝΣΤΙΤΟΥΤΟ ΕΠΑΓΓΕΛΜΑΤΙΚΗΣ ΚΑΤΑΡΤΙΣΗΣ', 0.53, 'plain', 32, '#eef0f2']]), school: [352, 88, school] },
};

// --- the block with the coffee shops under it
const PEACH = 0xe6d2bf, CG = 5.3, CF = 2.75, up = (k) => CG + CF * k;
function dessert(g, w, h) {
  ground(g, w, h, '#a9a9a7'), (g.fillStyle = '#e58a35'), g.beginPath(), g.ellipse(w * 0.52, h * 0.44, w * 0.27, h * 0.27, 0, 0, 7), g.fill();
  (g.fillStyle = '#2f7a4c'), g.beginPath(), g.moveTo(w * 0.14, h * 0.32), g.lineTo(w * 0.28, h * 0.42), g.lineTo(w * 0.2, h * 0.58), g.lineTo(w * 0.32, h * 0.6), g.lineTo(w * 0.78, h * 0.44), g.lineTo(w * 0.9, h * 0.52), g.lineTo(w * 0.86, h * 0.34), g.fill();
  (g.fillStyle = '#33513a'), g.beginPath(), g.moveTo(w * 0.24, h * 0.46), g.quadraticCurveTo(w * 0.5, h * 0.36, w * 0.8, h * 0.28), g.lineTo(w * 0.8, h * 0.5), g.quadraticCurveTo(w * 0.5, h * 0.52, w * 0.26, h * 0.68), g.fill();
  g.save(), g.translate(w * 0.53, h * 0.47), g.rotate(-0.16), says(g, 'Το Προδόρπιον', 0, 0, w * 0.5, 'lady', h * 0.17, '#f1ead8'), g.restore();
  (g.fillStyle = '#23407e'), g.beginPath(), g.moveTo(w * 0.17, h * 0.72), g.lineTo(w * 0.24, h * 0.82), g.lineTo(w * 0.17, h * 0.93), g.lineTo(w * 0.1, h * 0.82), g.fill(), says(g, 'FIX', w * 0.17, h * 0.82, w * 0.1, 'plain', h * 0.07, '#fff');
}
const network = (text) => plate(135, 32, '#cf4a4e', [[text, 0.54, 'plain', 15, '#f6eeee']]);
const cafes = {
  name: 'akadimias-ippokratous cafes', at: AT, seed: 21266, levels: 7, gf: CG, fh: CF, back: 0, first: 9, paint: PEACH,
  ring: [[36.1, 14.5, 0], [43.9, 26.7, 1], [37.4, 30.8, 1], [36.2, 29, 1], [31, 32.3, 1], [24.4, 21.9, 0]], frames: { K: { wall: 4 }, E: { wall: 3 }, D: { wall: 2 }, B: { wall: 1 }, in: { wall: 4, from: [0, -3.2], to: [12.32, -3.2] } },
  storeys: { 1: [[7.69, 'blind']], 2: [[2.16, 'blind']], 3: [[6.16, 'blind']], 4: [[12.32, 'blind']] },
  plain: [['K', 0, null, 4.5, CG, 0, PEACH], ['in', 0, null, -0.8, 4.6, 0, 0x5a524c], ...['E', 'D', 'B'].map((f) => [f, 0, null, -0.8, CG, 0, 0xb9b1a6])],
  panes: [...row(6, (k) => [['K', 1.9, 11.7, up(k), up(k + 1), 0.03, WINDOW, 0, 4, k + 1], ['B', 0.8, 6.8, up(k), up(k + 1), 0.03, WINDOW, 0, 2, k + 1]]).flat(), ['in', 5.4, 8.4, 0, 3.4, 0.04, SHOP, 3], ['in', 1.6, 4.6, 0, 3.2, 0.04, SHUTTER], ['E', 0.8, 5.4, 0.1, 3.6, 0.04, BIG, 3, 2]],
  boxes: [
    ['K', 0.6, 1.6, -0.8, 4.52, -0.9, 0, 0xdcd3c8], ['K', 4.7, 5.25, -0.8, 4.52, -0.6, 0, 0xdcd3c8], ['K', 8.5, 9.15, -0.8, 4.52, -0.9, 0, 0xdcd3c8], ['K', 11.75, 12.3, -0.8, 4.52, -0.6, 0, 0xdcd3c8], ['K', 0.4, 12.4, 4.62, 4.85, 0, 0.2, 0xefe5d8],
    ...row(6, (k) => [['K', 1.9, 11.7, up(k) + 0.55, up(k) + 0.68, 0, 0.16, 0xefe3d4], ['K', 1.9, 11.7, up(k) + 2.02, up(k) + 2.12, 0, 0.1, 0xefe3d4]]).flat(), ['K', 0, 12.4, up(6) + 0.1, up(6) + 0.4, 0, 0.8, 0xefe3d4],
    ...[[2.1, 0], [3.3, 1], [5.8, 1], [2, 2], [5.6, 2], [8, 2], [4.2, 3], [2.2, 4], [4.4, 4], [4.4, 5], [7, 5], [9.4, 5], [6.8, 6]].filter(([, k]) => k < 6).map(([u, k]) => ['K', u, u + 0.8, up(k) + 0.02, up(k) + 0.54, 0.02, 0.36, 0xe4e4df]),
    // the bar of the pastry shop, open to the pavement
    ['K', 9.15, 11.8, 2.75, 4.5, -0.25, 0.02, 0xa9a9a7], ['K', 9.2, 9.3, 0, 1.25, 0.1, 2.2, 0x59614f], ['K', 9.2, 12.6, 0, 0.95, 2.15, 2.25, 0x59614f], ['K', 12.5, 12.6, 0, 1.25, 0.1, 2.2, 0x59614f], ['K', 5.25, 8.5, 3.9, 4.5, -0.5, -0.3, 0x1f1d1c],
  ],
  cloths: [['K', 8.7, 12.7, 2.75, 2.3, 0.35, 0xd8d3c6, 0.05]],
  floors: [['K', [[0, 0], [12.32, 0], [12.32, -3.3], [0, -3.3]], 4.51, false, 0xd0c4b6]],
  boards: [['K', 9.17, 11.78, 2.78, 4.48, 0.05, 'dessert', 0.35], ['K', 9.6, 12.5, 2.2, 2.4, 2.37, 'fix'], ...[2.55, 5, 7.43, 9.9].map((u, k) => ['K', u - 0.05, u + 1.25, up(0) + 1.68, up(0) + 1.98, 0.12, ['one', 'two', 'three', 'one'][k]]), ['in', 5.6, 8.2, 2.7, 3.7, 0.12, 'gold', 0.3]],
  pictures: { dessert: [261, 170, dessert], fix: plate(290, 20, '#d8d3c6', [['FIX HELLAS  •  Μια χώρα, μια μπύρα!', 0.55, 'plain', 14, '#2a3350']]), one: network('HELLASNETWORK.GR'), two: network('BUSINESS TRAINING'), three: network('HELLAS NETWORK'), gold: [208, 80, (g, w, h) => (ground(g, w, h, '#1d1a18'), (g.fillStyle = '#c99a35'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.36, h * 0.42, 0, 0, 7), g.fill(), says(g, 'ΚΟΥΛΟΥΡΑΔΕΣ', w / 2, h * 0.52, w * 0.62, 'slab', 22, '#2a1c10'))] },
  glows: [['in', 6.9, 1.4, 3.4, 2.8, 2, 1.1], ['K', 10.6, 0.8, 3, 2.8, 2, 1.1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_24': { 29036: bookshop, 23412: tapit, 21271: grid, 21268: omiros, 21266: cafes } };
