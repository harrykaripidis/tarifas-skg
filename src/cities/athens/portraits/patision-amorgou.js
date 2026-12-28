// Πατησίων with Αμοργού. Measured on Mapillary 743202536791110, 117514044372441 (July 2022), 283952873872360, 324246419797628, 1699710453698887 and 3210353515868646 (February 2022), upper floors and the west side on 604459854566065 and 427614522732743 (July 2022).
import { BIG, DOOR, SHOP, SMALL, MARKET, ground, plate, says } from './draw.js';

const AT = [26, -3638];
const OCHRE = 0xbd9f74, CREAM = 0xf8efcf, DARK = 0x2a2624, TRIM = 0xc9b08a, SHUT = 0x5c3b2b;

const louvres = (g, x, y, w, h) => { (g.fillStyle = '#6a4330'), g.fillRect(x, y, w, h), (g.fillStyle = '#3f2519'); for (let k = y + 6; k < y + h - 4; k += 8) g.fillRect(x + 4, k, w - 8, 3); g.fillRect(x + w / 2 - 2, y, 4, h); };
const shutter = (g, w, h) => { ground(g, w, h, '#d6bd92'), louvres(g, 8, 8, w - 16, h - 14); };
const arch = (g, w, h) => {
  ground(g, w, h, '#bd9f74');
  const shape = (m) => { g.beginPath(), g.moveTo(m, h), g.lineTo(m, w / 2), g.arc(w / 2, w / 2, w / 2 - m, Math.PI, 0), g.lineTo(w - m, h), g.closePath(); };
  shape(1), (g.fillStyle = '#d8c096'), g.fill(), g.save(), shape(10), g.clip(), louvres(g, 10, 0, w - 20, h), g.restore(), (g.fillStyle = '#d8c096'), g.fillRect(10, w / 2, w - 20, 6);
};
const glass = (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#49555a'), f.addColorStop(0.45, '#1d2224'), f.addColorStop(1, '#343a3a'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = 'rgba(225,215,190,.35)'), g.fillRect(w * 0.1, h * 0.76, w * 0.8, h * 0.05), g.fillRect(w * 0.16, h * 0.66, w * 0.34, h * 0.1);
  (g.fillStyle = 'rgba(225,235,235,.13)'), g.beginPath(), g.moveTo(w * 0.1, h), g.lineTo(w * 0.5, 0), g.lineTo(w * 0.78, 0), g.lineTo(w * 0.38, h), g.fill();
  (g.strokeStyle = '#15130f'), (g.lineWidth = 8), g.strokeRect(0, 0, w, h);
};
const matWindow = (g, w, h) => {
  glass(g, w, h), (g.strokeStyle = 'rgba(205,208,210,.42)'), (g.lineWidth = w * 0.07); for (const q of [0.16, 0.31, 0.46]) g.beginPath(), g.arc(w * 0.5, h * 0.24, w * q, 0, 7), g.stroke();
  (g.fillStyle = 'rgba(190,205,225,.75)'), g.beginPath(), g.moveTo(w * 0.72, h * 0.42), g.lineTo(w * 0.72, h * 0.78), g.lineTo(w * 0.46, h * 0.78), g.fill();
  says(g, 'COCO-MAT', w / 2, h * 0.84, w * 0.86, 'plain', w * 0.17, '#f4f1e8'), says(g, 'sleep on nature', w / 2, h * 0.9, w * 0.62, 'plain', w * 0.085, '#e8e4da');
};
const blind = (g, w, h) => { ground(g, w, h, '#b9822f'); (g.fillStyle = '#9a6a22'); for (let y = 4; y < h; y += 7) g.fillRect(0, y, w, 2); says(g, 'COCO-MAT', w / 2, h * 0.17, w * 0.9, 'plain', h * 0.2, '#3a2a1c', 800); };
const market = (g, w, h) => {
  ground(g, w, h, '#e9e6de'); for (let k = 0; k < 16; k++) (g.fillStyle = ['#c2332b', '#3b7d46', '#d8a32a', '#35528c'][k % 4]), g.fillRect(12 + (k * (w - 30)) / 16, 6 + (k % 3) * 4, 18, h * 0.34);
  says(g, 'ΠΑΝΤΟΠΩΛΕΙΟ', w * 0.24, h * 0.62, w * 0.44, 'plain', h * 0.2, '#22262a'), says(g, 'ΤΣΙΓΑΡΑ · ΑΝΑΨΥΚΤΙΚΑ', w * 0.24, h * 0.84, w * 0.44, 'plain', h * 0.12, '#22262a'), says(g, 'MINI MARKET', w * 0.72, h * 0.72, w * 0.5, 'plain', h * 0.3, '#c2272b', 800);
};
const roller = (g, w, h) => {
  ground(g, w, h, '#6b6660'); (g.fillStyle = '#4a4642'); for (let y = 3; y < h; y += 8) g.fillRect(0, y, w, 3);
  (g.lineWidth = 7), (g.lineJoin = 'round'); for (const [c, d] of [['#2f55a8', 0], ['#d9d6cf', 5]]) { (g.strokeStyle = c), g.beginPath(), g.moveTo(w * 0.1 + d, h * 0.8); for (let k = 1; k < 8; k++) g.quadraticCurveTo(w * (0.1 * k + 0.03), h * (k % 2 ? 0.3 : 0.95), w * (0.1 + 0.11 * k) + d, h * (k % 2 ? 0.75 : 0.45)); g.stroke(); }
};
const scrawl = (g, w, h) => { ground(g, w, h, '#e6d6a4'); (g.strokeStyle = '#a5262c'), (g.lineWidth = 4), g.beginPath(), g.moveTo(5, h * 0.7); for (let k = 1; k < 7; k++) g.quadraticCurveTo(w * (k / 7 - 0.1), h * (k % 2 ? 0.05 : 0.95), (w * k) / 7, h * (0.4 + 0.1 * (k % 3))); g.stroke(); };
const banner = (g, w, h) => { ground(g, w, h, '#e9e6dc'); (g.fillStyle = '#4a5578'); for (let y = 14; y < h - 10; y += 16) g.fillRect(w * 0.16, y, w * (0.45 + 0.23 * ((y / 16) % 2)), 5); };

const panels = (g, w, h) => { for (let k = 0; k < 3; k++) { const x = (k * w) / 3; (g.fillStyle = '#f1f1ec'), g.fillRect(x, 0, w / 3, h), (g.fillStyle = '#2f5596'), g.fillRect(x, h * 0.86, w / 3, h * 0.14); for (let y = 0.16; y < 0.75; y += 0.14) g.fillRect(x + w * 0.05, h * y, w * 0.22, 3); (g.fillStyle = '#8b8f90'), g.fillRect(x, 0, 3, h); } };
/** The raised frame round a shop window: without it the panes lie flat in the wall. */
const reveal = (f, a, z) => [[f, a - 0.14, a, 0.3, 3.64, 0, 0.14, CREAM], [f, z, z + 0.14, 0.3, 3.64, 0, 0.14, CREAM], [f, a, z, 3.5, 3.64, 0, 0.14, CREAM], [f, a - 0.14, z + 0.14, 0.18, 0.3, 0, 0.2, 0xd9cfb2]];

const up = [4.6, 8.4, 12.2];
const oldHouse = {
  name: 'patision-amorgou cocomat', at: AT, seed: 7717, levels: 4, gf: 4.6, fh: 3.8, back: 0, first: 1, paint: OCHRE, slab: [0.22, TRIM], worn: 0.4,
  ring: [[17.3, 22.3, 2], [17.4, 20.3, 2], [10, 20.1, 1], [10.6, 2.3, 1], [26.6, 2.8, 0], [26.3, 8.9, 2], [25.1, 8.9, 2], [24.7, 20.3, 2], [22.4, 20.2, 2], [22.3, 22.5, 0]],
  frames: { P: { wall: 2 }, A: { wall: 3 } },
  storeys: { 2: [[17.81, 'blind']], 3: [[5.5, 'flats', { tint: 0xcfccc4 }], [16.01, 'blind']] },
  flats: { rail: 'wall', cloth: false },
  plain: [['P', 0, null, -0.8, 4.6, 0, CREAM], ['A', 0, 5.5, -0.8, 4.6, 0, 0xb9b6ae, 0.6], ['A', 5.5, null, -0.8, 4.6, 0, CREAM]],
  panes: [['A', 1.9, 3.9, 0, 2.3, 0.05, SHOP, MARKET], ['A', 0.3, 1.5, 0, 2.6, 0.05, DOOR], ['P', 10.9, 12.3, 0, 3.2, 0.04, DOOR]],
  boxes: [
    ...[[1, 2.7], [6.8, 8.4], [14.7, 16.3]].flatMap(([a, z]) => reveal('P', a, z)), ...[[6.6, 7.7], [9.1, 10.2], [11.5, 12.6], [14.1, 15.6]].flatMap(([a, z]) => reveal('A', a, z)),
    ['A', 10.2, 11, 6.9, 7.5, 0, 0.4, 0xd9d8d2], ['A', 10.2, 11, 8.5, 9.1, 0.1, 0.45, 0xd9d8d2], ['A', 5.6, 6.3, 2.5, 3.2, 0, 0.35, 0xd9d8d2],
    ['P', 0, 0.9, 1.35, 1.55, 0, 0.04, DARK], ['P', 2.8, 6.6, 1.35, 1.55, 0, 0.04, DARK], ['P', 8.5, 10.8, 1.35, 1.55, 0, 0.04, DARK], ['P', 12.4, 14.6, 1.35, 1.55, 0, 0.04, DARK], ['P', 16.4, 17.77, 1.35, 1.55, 0, 0.04, DARK],
    ...[[5.5, 6.5], [8, 9], [10.5, 11.4], [12.9, 14.3], [15.8, 16.07]].map(([a, z]) => ['A', a, z, 1.35, 1.55, 0, 0.04, DARK]),
    ['P', 0, 17.77, 4.5, 4.75, 0, 0.18, CREAM], ['A', 5.5, 16.07, 4.5, 4.75, 0, 0.18, CREAM], ['P', -0.3, 17.8, 16, 16.3, 0, 0.45, TRIM], ['A', 5.5, 16.3, 16, 16.3, 0, 0.45, TRIM],
    ['A', 8.2, 11.4, 8.3, 8.45, 0, 0.8, TRIM], ['A', 5.8, 13.8, 12.1, 12.25, 0, 0.9, TRIM], ['A', 6.2, 8.4, 15.2, 15.32, 0, 0.7, TRIM], ['A', 11.2, 13.4, 15.2, 15.32, 0, 0.7, TRIM],
    ['P', 8.2, 10.6, 12.1, 12.25, 0, 0.8, TRIM], ['P', 14, 16.8, 12.1, 12.25, 0, 0.8, TRIM], ['P', 14, 16.8, 8.3, 8.45, 0, 0.8, TRIM],
  ],
  rails: [['A', 8.2, 11.4, 8.45, 0.8, 0.95, 'ornate', DARK], ['A', 5.8, 13.8, 12.25, 0.9, 0.95, 'bars', DARK], ['A', 6.2, 8.4, 15.32, 0.7, 0.6, 'bars', DARK], ['A', 11.2, 13.4, 15.32, 0.7, 0.6, 'bars', DARK],
    ['P', 8.2, 10.6, 12.25, 0.8, 0.95, 'bars', DARK], ['P', 14, 16.8, 12.25, 0.8, 0.95, 'bars', DARK], ['P', 14, 16.8, 8.45, 0.8, 0.95, 'bars', DARK]],
  // the rounded bay that turns the corner, its closed shutters bent round it
  rounds: [['P', 1.3, -0.7, 2.1, 4.6, 16, 0xc4a87e, -180, 100],
    ...[4.5, 8.25, 12.05, 15.95].map((y, k) => ['P', 1.3, -0.7, k === 3 ? 2.4 : 2.22, y, y + 0.28, TRIM, -180, 100]),
    ...up.flatMap((y) => [-102, -58, -14, 30].flatMap((a) => [['P', 1.3, -0.7, 2.12, y + 0.7, y + 3.05, TRIM, a - 11, a + 11], ['P', 1.3, -0.7, 2.15, y + 0.8, y + 2.95, SHUT, a - 8, a + 8]]))],
  boards: [
    ...[6, 8.9, 11.7, 14.9].flatMap((u) => [['P', u, u + 1.15, 5.3, 7.6, 0.05, 'shutter'], ['P', u, u + 1.15, 8.5, 11.1, 0.05, 'shutter'], ['P', u, u + 1.15, 12.3, 14.9, 0.05, u < 7 ? 'arch' : 'shutter']]),
    ...[6.7, 9.2, 11.7].flatMap((u) => [['A', u, u + 1.3, 5.2, 7.9, 0.05, 'arch'], ['A', u, u + 1.2, 8.45, 11.1, 0.05, 'shutter'], ['A', u, u + 1.2, 12.3, 14.8, 0.05, 'shutter']]),
    ['P', 1, 2.7, 0.3, 3.5, 0.06, 'mat', 0.3], ['P', 6.8, 8.4, 0.3, 3.5, 0.06, 'mat', 0.3], ['P', 14.7, 16.3, 0.3, 3.5, 0.06, 'mat', 0.3], ['P', 2.9, 6.4, 1.75, 3.9, 0.1, 'blind', 0.2],
    ...[6.6, 9.1, 11.5].map((u) => ['A', u, u + 1.1, 0.3, 3.5, 0.05, 'glass', 0.15]), ['A', 14.1, 15.6, 0.3, 3.5, 0.05, 'mat', 0.25],
    ['A', 14.4, 15.2, 9, 13.4, 1.02, 'banner'], ['P', 0.1, 2.7, 13.1, 14.3, 1.56, 'panels'],
    ['A', 0, 5.4, 2.7, 3.95, 0.12, 'market', 0.4], ['P', 11.9, 13.9, 4.8, 5.9, 0.2, 'hair', 0.1],
  ],
  pictures: { shutter: [90, 190, shutter], arch: [110, 220, arch], mat: [150, 290, matWindow], glass: [110, 300, glass], banner: [70, 330, banner], panels: [260, 120, panels], blind: [360, 220, blind], market: [600, 140, market], hair: plate(220, 120, '#8e3040', [['ΚΕΝΤΡΟ', 0.2, 'plain', 28, '#f2e9e4'], ['ΜΕΤΑΜΟΣΧΕΥΣΗΣ', 0.5, 'plain', 26, '#f2e9e4'], ['ΜΑΛΛΙΩΝ', 0.8, 'plain', 28, '#f2e9e4']]) },
  street: [['clear', 'P', 9, 3, 9.5, 'tree'], ['clear', 'A', 8, 2, 8, 'tree'], ['mulberry', 'P', 10.4, 2.3, 1.15], ...[7.6, 9.2, 12].map((u) => ['bollard', 'P', u, 2.7])],
  glows: [['P', 4.6, 1.2, 3, 2.8, 1.8, 1.2], ['A', 2.7, 1.2, 2.6, 2.2, 1.8, 1.2]],
};

const WHITE = 0xf6f0de, PILL = 0xf3ead0;
// the letters run once round the inner corner, half of them on each wall
const half = (text, small) => plate(400, 84, '#f3ead0', [[text, 0.42, 'plain', 70, '#12241c'], ...(small ? [[small, 0.88, 'plain', 15, '#2b2f2c']] : [])]);
const barred = (g, w, h) => { ground(g, w, h, '#d9d2bd'), (g.fillStyle = '#6e4a3c'), g.fillRect(5, 5, w - 10, h - 10), (g.fillStyle = '#4c3128'); for (let y = 10; y < h - 8; y += 9) g.fillRect(5, y, w - 10, 3); (g.fillStyle = '#2d2a28'); for (let x = 10; x < w - 6; x += 12) g.fillRect(x, 3, 2, h - 6); };
const ads = (col, band) => (g, w, h) => { ground(g, w, h, '#23282a'), (g.fillStyle = col), g.fillRect(w * 0.08, h * 0.3, w * 0.55, h * 0.62), (g.fillStyle = band), g.fillRect(w * 0.08, h * 0.06, w * 0.84, h * 0.16), (g.fillStyle = '#cfd6d2'), g.fillRect(w * 0.68, h * 0.4, w * 0.24, h * 0.4); (g.strokeStyle = 'rgba(25,28,28,.8)'), (g.lineWidth = 2), g.beginPath(); for (let x = -h; x < w; x += 20) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(); };
const herbs = plate(260, 80, '#f3ead0', [['ΦΥΤΟΘΕΡΑΠΕΙΑ', 0.28, 'plain', 28, '#23282a'], ['ΠΑΙΔΙΚΑ', 0.74, 'plain', 28, '#23282a']]);
const chemistShop = (g, w, h) => {
  ground(g, w, h, '#d8d2bd'), (g.fillStyle = '#262c30'), g.fillRect(8, h * 0.2, w - 16, h * 0.76);
  for (let y = h * 0.3; y < h * 0.9; y += 34) for (let x = 16; x < w - 30; x += 22) (g.fillStyle = ['#7d8a84', '#b9bdb4', '#4f7a66', '#8a6a5c'][(x + y * 3) % 4 | 0]), g.fillRect(x, y, 15, 17);
  (g.fillStyle = '#a3272f'), g.fillRect(w * 0.14, h * 0.55, w * 0.3, h * 0.2), g.fillRect(w * 0.54, h * 0.55, w * 0.3, h * 0.2);
  (g.strokeStyle = 'rgba(200,205,200,.35)'), (g.lineWidth = 1), g.beginPath(); for (let x = -h; x < w; x += 14) g.moveTo(x, h * 0.2), g.lineTo(x + h, h * 1.2), g.moveTo(x + h, h * 0.2), g.lineTo(x, h * 1.2); g.stroke();
  says(g, 'ΦΑΡΜΑΚΕΙΟ', w / 2, h * 0.1, w * 0.9, 'plain', h * 0.11, '#1d4a36');
};
const pharmacy = {
  name: 'patision-amorgou pharmacy', at: AT, seed: 7992, levels: 6, gf: 4.4, fh: 3.04, back: 0, first: 1, paint: WHITE, slab: [0.22, 0xe2dcca], worn: 0.05,
  ring: [[36.1, -16.4, 2], [36, -13.7, 2], [61.8, -11.8, 0], [61.5, -4.3, 1], [14.1, -5.9, 1], [14.2, -10.8, 1], [10.1, -10.9, 1], [10.3, -17.2, 2]],
  frames: { S: { wall: 3 }, E: { wall: 4 }, F: { wall: 5 }, W: { wall: 6 } },
  storeys: { 3: [[6, 'flats'], [13, 'blind'], [30, 'flats'], [47.43, 'flats']], 4: [[4.9, 'blind']], 5: [[4.1, 'blind']], 6: [[6.3, 'flats']] },
  flats: { rail: 'bars', iron: 0x3a3c3c, cloth: 0x2f8a62 },
  plain: [['S', 0, 13, -0.8, 4.4, 0, PILL], ['S', 13, null, -0.8, 4.4, 0, 0xd6cfb9, 0.3], ['E', 0, null, -0.8, 4.4, 0, PILL], ['F', 0, null, -0.8, 4.4, 0, PILL], ['W', 0, null, -0.8, 4.4, 0, PILL]],
  panes: [['F', 0.3, 1.7, 0, 3, 0.04, DOOR], ['S', 14, 15.5, 0, 2.6, 0.05, DOOR], ['S', 17, 20, 0, 2.8, 0.05, BIG, SMALL, 2], ['S', 23, 26, 0, 2.8, 0.05, BIG, SMALL, 2], ['S', 31, 32.5, 0, 2.6, 0.05, DOOR], ['S', 35, 38, 0, 2.8, 0.05, BIG, SMALL, 2], ['S', 41, 44, 0, 2.8, 0.05, BIG, SMALL, 2]],
  boxes: [['E', 0, 4.9, 3.45, 4.4, 0, 0.3, PILL], ['F', 0, 4.1, 3.45, 4.4, 0, 0.3, PILL], ['W', 0, 6.3, 3.45, 4.4, 0, 0.3, PILL], ['W', 0, 2.6, -0.8, 3.45, 0, 0.04, 0x252423], ['S', 4.4, 5.2, 2.9, 4.2, 0, 0.45, 0xc9c0aa], ['S', 8.9, 9.6, 2.5, 3, 0, 0.35, 0xd9d8d2]],
  boards: [['E', 0.4, 4.5, 3.5, 4.36, 0.33, 'right', 0.15], ['F', 0.4, 3.7, 3.5, 4.2, 0.33, 'left', 0.15],
    ...[0, 1, 2, 3, 4].flatMap((k) => [['E', 1.7, 3.1], ['F', 1.6, 3], ['S', 7, 8.3], ['S', 10.3, 11.6]].map(([f, a, z]) => [f, a, z, 5.35 + 3.04 * k, 6.75 + 3.04 * k, 0.05, 'barred'])),
    ['S', 0.8, 3.4, 0.2, 3.2, 0.06, 'orange', 0.25], ['S', 4, 6, 0.2, 2.85, 0.06, 'red', 0.25], ['S', 6.6, 8.5, 0.2, 2.9, 0.06, 'teal', 0.25], ['S', 6.3, 8.8, 3.1, 3.87, 0.05, 'herbs', 0.1], ['S', 10.3, 11.6, 1.4, 2.7, 0.05, 'barred'],
    ['E', 0.4, 2.3, 0.2, 3.4, 0.06, 'chemist', 0.5], ['E', 2.6, 4.5, 0.2, 3.4, 0.06, 'chemist', 0.5], ['F', 2, 3.9, 0.2, 3.4, 0.06, 'chemist', 0.5], ['W', 3, 4.5, 0.2, 3.4, 0.06, 'chemist', 0.5], ['W', 4.7, 6.2, 0.2, 3.4, 0.06, 'chemist', 0.5]],
  pictures: { left: half('Φ Α Ρ Μ'), right: half('Α Κ Ε Ι Ο', 'ΑΠΟ ΤΟ 1931'), herbs, barred: [120, 120, barred], orange: [230, 260, ads('#c9c6bd', '#d9632c')], red: [180, 240, ads('#a82a2a', '#2f7a52')], teal: [170, 240, ads('#3f9a93', '#2c7f78')], chemist: [190, 320, chemistShop] },
  street: [['clear', 'W', 3, 3, 4, 'tree'], ['clear', 'S', 7, 2, 7, 'tree'], ['clear', 'S', 20, 2, 7, 'tree']],
  glows: [['E', 2.4, 1.2, 3.4, 2.8, 1.8, 1.2]],
};

const YELLOW = 0xefe2b6, GREY = 0xa39c91;
const gate = (g, w, h) => { ground(g, w, h, '#1c1a1b'); (g.strokeStyle = '#6d6560'), (g.lineWidth = 3); for (let x = 8; x < w; x += 18) g.beginPath(), g.moveTo(x, 0), g.lineTo(x, h), g.stroke(); for (let y = 30; y < h; y += 45) g.beginPath(), g.moveTo(0, y), g.lineTo(w, y), g.stroke(); };
const grille = (g, w, h) => { ground(g, w, h, '#23272a'); (g.strokeStyle = '#9a9c98'), (g.lineWidth = 1.5), g.beginPath(); for (let x = -h; x < w; x += 16) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(); };
const redSign = (g, w, h) => { ground(g, w, h, '#e4e1da'), (g.fillStyle = '#b5272c'), g.fillRect(0, 0, w, h * 0.36); (g.fillStyle = '#eee'); for (let x = 14; x < w - 20; x += 17) g.fillRect(x, h * 0.1, 11, h * 0.16); (g.fillStyle = '#35456a'); for (let x = 14; x < w - 20; x += 14) g.fillRect(x, h * 0.55, 9, h * 0.14), g.fillRect(x, h * 0.78, 7, h * 0.08); };
const yellowSign = (g, w, h) => { ground(g, w, h, '#e6c62f'); (g.fillStyle = '#1f2a55'); for (let y = 0.2; y < 0.8; y += 0.28) for (let x = 12; x < w - 16; x += 15) g.fillRect(x, h * y, 10, h * 0.16); };
const maroon = (g, w, h) => { ground(g, w, h, '#ded9cc'), (g.fillStyle = '#6b3a37'), g.fillRect(5, 5, w - 10, h - 10), (g.fillStyle = '#54292a'); for (let y = 11; y < h - 8; y += 8) g.fillRect(5, y, w - 10, 2); };
const white3 = [0, 1, 2].map((k) => 4 + 3.05 * k);
/** The narrow balconies, one door wide, that this house has instead of long ones: front, door from and to. */
const little = [['a', 0.9, 1.9], ['d', 1, 2], ['N', 3.6, 4.6]];
const corner = {
  name: 'patision-amorgou white', at: AT, seed: 28588, levels: 4, gf: 4, fh: 3.05, back: 0, first: 1, paint: WHITE, slab: [0.2, 0xe2dccd], worn: 0.25,
  ring: [[-29.9, -0.8, 0], [-29.8, -8.8, 1], [-9.2, -8.7, 1], [-9.2, -5.9, 1], [-8.6, -5.9, 1], [-8.6, -1.7, 1], [-9.3, -1.7, 1], [-9.3, 1.3, 0], [-15.7, 1.2, 2], [-15.7, 0.1, 2], [-19.7, 0.1, 2], [-19.7, 1.2, 0], [-27.4, 1.1, 2], [-27.4, -0.8, 2]],
  frames: { N: { wall: 1 }, a: { wall: 2 }, b: { wall: 3 }, E: { wall: 4 }, c: { wall: 5 }, d: { wall: 6 } },
  storeys: { 1: [[5.5, 'blind'], [20.6, 'flats', { tint: GREY }]], 2: [[2.8, 'blind']], 3: [[0.6, 'blind']], 4: [[4.2, 'blind']], 5: [[0.7, 'blind']], 6: [[3, 'blind']] },
  flats: { rail: 'bars', iron: 0x8a8a85, cloth: false },
  plain: [['N', 0, 5.5, -0.8, 4, 0, YELLOW, 0.2], ['N', 5.5, null, -0.8, 4, 0, GREY, 0.6], ...['a', 'b', 'E', 'c', 'd'].map((f) => [f, 0, null, -0.8, 4, 0, YELLOW, 0.2])],
  panes: [['N', 3, 5, 0, 2.7, 0.05, SHOP, SMALL], ['N', 14, 17, 0, 2.6, 0.05, BIG, SMALL, 2]],
  boxes: little.flatMap(([f, a, z]) => white3.map((y) => [f, a - 0.4, z + 0.4, y - 0.12, y + 0.06, 0, 0.75, 0xe2dccd])).concat([1, 2].flatMap((k) => [['a', 2, 2.7, 5.1 + 3.05 * k, 5.65 + 3.05 * k, 0, 0.35, 0xd6d5cf], ['d', 0.15, 0.85, 5.1 + 3.05 * k, 5.65 + 3.05 * k, 0, 0.35, 0xd6d5cf]])),
  rails: little.flatMap(([f, a, z]) => white3.map((y) => [f, a - 0.38, z + 0.38, y + 0.06, 0.72, 0.9, 'bars', 0x4a4a47])),
  boards: [...little.flatMap(([f, a, z]) => white3.map((y) => [f, a, z, y + 0.08, y + 2.35, 0.05, 'maroon'])), ...white3.flatMap((y) => [['E', 1.4, 2.8, y + 0.95, y + 2.35, 0.05, 'maroon'], ['N', 0.9, 2.1, y + 0.95, y + 2.35, 0.05, 'maroon']]),
    ['E', 1.5, 3, 0, 2.7, 0.05, 'gate'], ['E', 3.2, 4.1, 0.8, 1.6, 0.04, 'scrawl'], ['a', 0.4, 2.4, 0, 2.7, 0.05, 'grille'], ['a', 0.3, 2.6, 2.8, 3.5, 0.08, 'red', 0.2], ['d', 0.4, 2.7, 0, 2.6, 0.05, 'grille'],
    ['N', 0.3, 2.7, 2.8, 3.5, 0.08, 'red', 0.2], ['N', 0.5, 2.5, 0, 2.7, 0.05, 'grille'], ['N', 6, 8.2, 2.9, 3.8, 0.1, 'yellow', 0.2], ['N', 6, 9, 0, 2.6, 0.05, 'roller'], ['N', 9.5, 12.5, 0, 2.6, 0.05, 'roller']],
  cloths: [['N', 5.8, 13, 2.95, 0.9, 0.4, 0x6e2e34], ['d', 0.2, 2.8, 3.4, 1.1, 0.5, 0x7a2f38]],
  pictures: { maroon: [90, 170, maroon], gate: [150, 270, gate], scrawl: [130, 90, scrawl], grille: [200, 270, grille], red: [240, 80, redSign], yellow: [220, 90, yellowSign], roller: [200, 180, roller] },
  street: [['clear', 'E', 3, 3, 6.5, 'tree'], ['mulberry', 'E', 4.7, 2.3, 1], ...[1, 2.7, 6.2].map((u) => ['bollard', 'E', u, 2.7])],
  glows: [['N', 4, 1.2, 2.4, 2, 1.8, 1.2]],
};

const PINK = 0xb59b8c;
const fusion = plate(300, 70, '#161516', [['FUSION', 0.42, 'plain', 36, '#e8e4dc'], ['— · —', 0.8, 'plain', 18, '#b8b4ac']]);
const casement = (g, w, h) => { ground(g, w, h, '#eeeae0'), (g.fillStyle = '#59646a'); for (const x of [0.08, 0.54]) g.fillRect(w * x, h * 0.2, w * 0.38, h * 0.74); (g.fillStyle = 'rgba(240,238,230,.6)'); for (const x of [0.08, 0.76]) g.fillRect(w * x, h * 0.2, w * 0.16, h * 0.74); (g.fillStyle = '#d2cdc0'), g.fillRect(0, 0, w, h * 0.14); };
const strokes = (g, w, h) => { ground(g, w, h, '#e3ae22'), (g.strokeStyle = '#c23324'), (g.lineWidth = 8), (g.lineJoin = 'round'), g.beginPath(), g.moveTo(w * 0.08, h * 0.75); for (let k = 1; k < 12; k++) g.lineTo(w * (0.08 + 0.076 * k), h * (k % 2 ? 0.25 : 0.72)); g.stroke(); };
const brown3 = [0, 1, 2].map((k) => 3.8 + 3.05 * k);
const brown = {
  name: 'patision-amorgou fusion', at: AT, seed: 28585, levels: 4, gf: 3.8, fh: 3.05, back: 0, first: 1, paint: PINK, slab: [0.2, 0xa89284], worn: 0.5,
  ring: [[-18.6, 1.2, 2], [-18.6, 2.6, 2], [-14.7, 2.6, 2], [-14.7, 1.1, 0], [-9.3, 1.3, 1], [-9.3, 2.4, 1], [-8.3, 2.4, 1], [-8.5, 8.9, 2], [-9.4, 8.9, 1], [-9.4, 10.8, 0], [-24.3, 10.5, 2], [-24.3, 9.4, 2], [-25.7, 9.4, 2], [-25.6, 1.1, 0]],
  frames: { a: { wall: 4 }, b: { wall: 5 }, E: { wall: 6 }, c: { wall: 8 } },
  storeys: { 4: [[1.1, 'blind']], 5: [[1, 'blind']], 6: [[6.5, 'blind']], 8: [[1.9, 'blind']] },
  flats: { rail: 'wall', iron: 0xa58c7e, cloth: false },
  plain: [...['a', 'b', 'c'].map((f) => [f, 0, null, -0.8, 3.8, 0, 0x9d897c, 0.5]), ['E', 0, null, -0.8, 3.8, 0, 0x8f7d72, 0.6]],
  panes: [],
  boards: [['E', 1.2, 3.5, 0, 2.6, 0.05, 'roller'], ['E', 4, 6.3, 0, 2.6, 0.05, 'roller'], ['E', 1.1, 3.6, 2.75, 3.4, 0.72, 'fusion', 0.15], ['E', 0.2, 1, 0, 2.6, 0.05, 'dark'],
    ...brown3.flatMap((y) => [['E', 0.6, 1.9, y + 0.9, y + 2.3, 0.05, 'casement'], ['E', 3.9, 5.3, y + 0.08, y + 2.35, 0.05, 'casement']]), ['E', 0.9, 5.9, 13.3, 14.6, 0.04, 'blank'], ['E', 5.4, 8.2, 3.2, 3.7, 2.77, 'strokes', 0.1]],
  // the wall goes on above the roof and carries an empty hoarding; the kiosk has a yellow roof in steps because nothing slopes to four sides
  boxes: [['E', 0, 6.5, 12.9, 15, -0.3, 0, PINK], ['E', 1.1, 3.6, 2.75, 3.4, 0, 0.7, 0x161516], ['E', 3.55, 3.95, -0.8, 2.75, 0, 0.1, 0xd8d6d0], ['E', 4, 6.4, 2.75, 3.15, 0, 0.6, 0x3a8f97], ['E', 2.4, 5.9, 12.35, 12.5, 0, 0.9, 0x8f7a6e],
    ...brown3.flatMap((y) => [['E', 2.5, 5.9, y - 0.12, y + 0.06, 0, 0.9, 0xa89284], ['E', 2.5, 5.9, y + 0.06, y + 0.5, 0.82, 0.9, PINK]]), ['E', 2.8, 3.6, 11.4, 12, 0, 0.35, 0xd9d8d2],
    ['E', 5.2, 8.4, 2.95, 3.2, 0.75, 2.9, 0xe3ae22], ['E', 5.4, 8.2, 3.2, 3.7, 0.9, 2.75, 0xe3ae22], ['E', 5.9, 7.7, 3.7, 4.1, 1.2, 2.3, 0xe8bb35]],
  rails: brown3.map((y) => ['E', 2.52, 5.88, y + 0.5, 0.86, 0.45, 'bars', 0x5a5450]),
  street: [['clear', 'E', 2, 3, 6.5, 'tree'], ['kiosk', 'E', 6.8, 1.6, 2], ['mulberry', 'E', 4, 2.4, 1.3], ['mulberry', 'E', -2, 2.4, 0.7], ...[-3.2, -0.4, 1.4, 3].map((u) => ['bollard', 'E', u, 2.7])],
  pictures: { fusion, roller: [200, 180, roller], casement: [110, 180, casement], strokes: [260, 44, strokes], dark: [30, 60, (g, w, h) => ground(g, w, h, '#2a2524')], blank: [60, 20, (g, w, h) => ground(g, w, h, '#f1efe9')] },
};

export const PORTRAITS = { '18_12': { 7717: oldHouse, 7992: pharmacy, 28588: corner, 28585: brown } };
