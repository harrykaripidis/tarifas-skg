// The optician's corner on Αχαρνών. Measured on Mapillary 3283323175223831 (March 2022, the avenue front from the square), 1012754186342614 and 1192727604799859 (February 2022, the side street and the ground floor).
// The side street beyond the optician (S, u over 9.8) is hidden in every photo: it is kept plain on purpose.
import { BIG, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [-502, -4018];
const TEAL = 0x0c9a8a, SLAB = 0xe2dccd, GREEN = 0x17775c, IRON = 0xd6cfbf, RED = 0xc01f22;
const GF = 4.5, FH = 3.1, floor = (k) => GF + FH * k, four = [0, 1, 2, 3];

function lattice(g, w, h) {
  ground(g, w, h, '#23282a');
  (g.fillStyle = '#b9b4a6'), g.fillRect(0, 0, w, h * 0.13);
  for (let k = 0; k < 6; k++) (g.fillStyle = k % 2 ? '#a5503a' : '#e4dfd2'), g.fillRect(w * (0.05 + 0.16 * k), h * 0.02, w * 0.1, h * 0.09);
  (g.fillStyle = '#4d5553'), g.fillRect(w * 0.06, h * 0.3, w * 0.16, h * 0.62);
  (g.fillStyle = '#8d9690'), g.fillRect(w * 0.3, h * 0.3, w * 0.58, h * 0.48);
  for (let x = 0; x < 13; x++) for (let y = 0; y < 9; y++) (g.fillStyle = '#2b2f31'), g.fillRect(w * (0.315 + 0.0435 * x), h * (0.325 + 0.05 * y), w * 0.026, h * 0.022);
  (g.strokeStyle = 'rgba(214,216,208,.62)'), (g.lineWidth = 1.4), g.beginPath();
  for (let x = -h; x < w + h; x += 15) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x, 0), g.lineTo(x - h, h);
  g.stroke(), (g.fillStyle = '#8f938f'), g.fillRect(0, h * 0.965, w, h * 0.035);
}
const strokes = (g, x, y, w, h, col) => { (g.strokeStyle = col), (g.lineWidth = h * 0.22), g.beginPath(); for (let k = 0; k < 11; k++) g.moveTo(x + (w * k) / 11, y + h), g.lineTo(x + (w * (k + 0.35)) / 11, y), g.lineTo(x + (w * (k + 0.65)) / 11, y + h * (k % 3 ? 1 : 0.5)); g.stroke(); };
// The second line of the real sign is the owner's surname: only its colour is given.
const optika = (edge) => (g, w, h) => {
  ground(g, w, h, '#c4191f'); if (edge) (g.strokeStyle = '#dcdcd4'), (g.lineWidth = 9), g.strokeRect(0, 0, w, h);
  says(g, 'ΟΠΤΙΚΑ', w * 0.52, h * 0.34, w * 0.72, 'plain', h * 0.42, '#f6f1ea', 800), strokes(g, w * 0.13, h * 0.64, w * 0.74, h * 0.17, '#f0dcc8');
};
function phones(g, w, h) {
  ground(g, w, h, '#c01f22'); (g.fillStyle = '#efe6e2'), g.beginPath(), g.arc(h * 0.6, h * 0.5, h * 0.33, 0, 7), g.fill();
  (g.fillStyle = '#c01f22'), g.beginPath(), g.arc(h * 0.62, h * 0.56, h * 0.17, 0, 7), g.fill(), says(g, 'vodafone', w * 0.58, h * 0.5, w * 0.66, 'plain', h * 0.62, '#efe6e2');
}
const roller = (col, dark, step) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += step) g.fillRect(0, y, w, 2); };
function shutter(g, w, h) { ground(g, w, h, '#e6e0d2'); (g.fillStyle = '#7a5138'), g.fillRect(w * 0.08, h * 0.05, w * 0.84, h * 0.95); (g.fillStyle = '#5f3e2b'); for (let y = h * 0.07; y < h; y += 7) g.fillRect(w * 0.08, y, w * 0.84, 2); }
function entrance(g, w, h) {
  ground(g, w, h, '#37322b'); (g.fillStyle = '#6d6353'), g.fillRect(0, 0, w, h * 0.17), (g.fillStyle = '#8a7c63'), g.fillRect(w * 0.6, h * 0.17, w * 0.4, h * 0.83);
  (g.fillStyle = '#1a1c1c'), g.fillRect(w * 0.04, h * 0.2, w * 0.54, h * 0.8), (g.strokeStyle = '#a9813f'), (g.lineWidth = 7);
  for (const x of [0.05, 0.32]) g.strokeRect(w * x, h * 0.32, w * 0.26, h * 0.66), g.strokeRect(w * x, h * 0.21, w * 0.26, h * 0.11), g.strokeRect(w * x, h * 0.68, w * 0.26, 1);
}
const blue = (g, w, h) => { ground(g, w, h, '#4f8fb0'), strokes(g, w * 0.25, h * 0.28, w * 0.5, h * 0.42, '#dfeaee'); };

const optician = {
  name: 'acharnon-h16 optician', at: AT, seed: 24952, levels: 6, gf: GF, fh: FH, back: 1, first: 1, sun: true, paint: 0xd0bb98, slab: [0.2, SLAB],
  flats: { rail: 'bars', iron: IRON, cloth: false },
  ring: [[11.7, -18.7, 2], [14, -10.3, 2], [12.1, -9.9, 2], [12.6, -7.6, 2], [9.9, -6.9, 2], [10.6, -4.7, 2], [13, -4.9, 2], [13, -6.9, 2], [17.3, -7.3, 0], [17.9, 6, 1], [1.2, 7.1, 1], [-4.3, -15.4, 0]],
  frames: { S: { wall: 9 }, W: { wall: 10 } },
  // The balcony that goes round the corner is built below out of boxes and rails: two 'flats' would leave a hole at the corner.
  storeys: { 9: [[16.74, 'blind']], 10: [[0.9, 'blind'], [9.7, 'flats'], [13.3, 'blind'], [16.2, 'flats'], [23.22, 'blind']] },
  plain: [['S', 0, 9.8, -0.8, GF, 0, TEAL], ['S', 9.8, null, -0.8, GF, 0, 0xcfc0a2], ['W', 0, 12.6, -0.8, GF, 0, 0xcfccc4], ['W', 12.6, 18.85, -0.8, GF, 0, 0x8d8474], ['W', 18.85, null, -0.8, GF, 0, TEAL]],
  panes: [
    ['W', 15.4, 18.75, 0.1, 3.1, 0.05, BIG, SMALL, 2],
    ...four.flatMap((k) => [['W', 10.2, 13.1, floor(k), floor(k) + 3.08, 0.04, WINDOW, 0, 1, k + 1], ['W', 16.6, 19.5, floor(k), floor(k) + 3.08, 0.04, WINDOW, 0, 1, k + 1], ['S', 11, 13.9, floor(k), floor(k) + 3.08, 0.04, WINDOW, 0, 1, k + 1]]),
  ],
  boxes: [
    // Skins of plain plaster: the wall itself comes out in tiles on this front, which the photos do not show.
    ['S', 0, 16.74, GF, floor(4) - 0.2, 0, 0.022, 0xe4d9c0], ['S', 9.8, 16.74, -0.8, 4.24, 0, 0.022, 0xcfc0a2],
    ['S', 0, 0.65, -0.8, 4.2, 0, 0.18, TEAL], ['S', 5.1, 5.9, -0.8, 4.2, 0, 0.18, TEAL], ['S', 9.35, 9.8, -0.8, 4.2, 0, 0.18, TEAL], ['W', 18.85, 19.65, -0.8, 4.2, 0, 0.18, TEAL], ['W', 22.75, 23.22, -0.8, 4.2, 0, 0.18, TEAL],
    ['S', 4.3, 8.4, 3.4, 4.05, 0, 0.1, 0x1fcdb0],
    ['W', 0.2, 12.6, 3.2, 4.05, 0, 0.25, RED],
    ['S', -1.05, 10.6, 4.25, 4.47, 0, 1.3, SLAB], ['W', 0, 24.25, 4.24, 4.46, 0, 1.29, SLAB],
    ...[1, 2, 3].flatMap((k) => [['S', -1, 10.6, floor(k) - 0.2, floor(k), 0, 1.2, SLAB], ['W', 20, 24.2, floor(k) - 0.21, floor(k) - 0.01, 0, 1.19, SLAB]]),
    ['S', -1.05, 10.6, floor(4) - 0.2, floor(4) + 0.04, 0, 1.3, SLAB], ['W', 0, 24.25, floor(4) - 0.21, floor(4) + 0.03, 0, 1.29, SLAB],
  ],
  rails: [
    ...four.flatMap((k) => [['S', -0.95, 10.55, floor(k), 0.95, 1.14, 'bars', IRON], ['W', 20.05, 24.15, floor(k), 0.95, 1.14, 'bars', IRON]]),
    ['S', -1, 10.55, floor(4) + 0.04, 0.9, 1.2, 'bars', IRON],
    ['W', 13.5, 25.2, -0.1, 1, 4.8, 'bars', 0x2a2b2c],
  ],
  cloths: [
    ['S', 0.1, 10.4, floor(1) + 2.85, 1.7, 1.3, GREEN],
    ['W', 6.6, 9.6, floor(3) + 2.85, 1.4, 1, GREEN], ['W', 1.1, 4, floor(3) + 2.85, 0.7, 0.3, GREEN],
    ['W', 6.6, 9.6, floor(2) + 2.85, 1.4, 1.1, GREEN], ['W', 1.1, 6.4, floor(2) + 2.85, 0.7, 0.3, GREEN], ['W', 13.4, 16.1, floor(2) + 2.85, 1.4, 1.8, GREEN],
    ['W', 6.6, 9.6, floor(1) + 2.85, 1.4, 1.6, GREEN], ['W', 1.1, 6.4, floor(1) + 2.85, 0.7, 0.3, GREEN], ['W', 13.4, 16.1, floor(1) + 2.85, 1.4, 1.4, GREEN], ['W', 20.1, 23.5, floor(1) + 2.85, 1.7, 1.6, GREEN],
    ['W', 6.6, 9.6, floor(0) + 2.85, 1.4, 1.1, GREEN], ['W', 10.2, 12.9, floor(0) + 2.6, 1, 1.1, GREEN], ['W', 13.4, 16.1, floor(0) + 2.85, 1.4, 1.3, GREEN], ['W', 16.9, 22.4, floor(0) + 2.85, 1.7, 1.7, GREEN],
    ['W', 15.3, 18.8, 4.15, 2.2, 1.4, 0xd8d8d4],
  ],
  boards: [
    ['S', 0.67, 5.08, 0.1, 3.3, 0.05, 'acharnon-h16 lattice', 0.08], ['S', 5.92, 9.33, 0.1, 3.3, 0.05, 'acharnon-h16 lattice', 0.08], ['W', 19.67, 22.73, 0.1, 3.3, 0.05, 'acharnon-h16 lattice', 0.08],
    ['S', 1.8, 4.2, 3.25, 4.15, 0.25, 'acharnon-h16 optika', 0.6], ['W', 20, 22.4, 3.25, 4.15, 0.25, 'acharnon-h16 optika', 0.6],
    ['W', 16, 18.1, 3, 3.95, 0, 'acharnon-h16 awning', 0, 'cloth'],
    ['W', 2.4, 6.8, 3.24, 4.01, 0.28, 'acharnon-h16 phones', 0.5],
    ['W', 0.4, 2, 0, 3.15, 0.05, 'acharnon-h16 roller'], ['W', 3, 5.6, 0, 3.15, 0.05, 'acharnon-h16 roller'], ['W', 6.4, 8.8, 0, 3.15, 0.05, 'acharnon-h16 roller'], ['W', 9.1, 12, 0, 3.15, 0.05, 'acharnon-h16 roller'],
    ['W', 12.7, 15.2, 0, 4.2, 0.05, 'acharnon-h16 entrance', 0.05],
    ['W', 16.2, 18.7, 4.5, 5, 1.32, 'acharnon-h16 blue', 0.2],
    ...four.flatMap((k) => [['S', 2, 3.5, floor(k) + 0.02, floor(k) + 2.3, 0.05, 'acharnon-h16 shutter'], ['S', 6.8, 8.2, floor(k) + 0.02, floor(k) + 2.3, 0.05, 'acharnon-h16 shutter'], ['W', 21, 22.4, floor(k) + 0.02, floor(k) + 2.3, 0.05, 'acharnon-h16 shutter']]),
  ],
  pictures: {
    'acharnon-h16 lattice': [485, 350, lattice], 'acharnon-h16 optika': [300, 112, optika(true)], 'acharnon-h16 awning': [240, 110, optika(false)], 'acharnon-h16 phones': [440, 77, phones],
    'acharnon-h16 roller': [130, 160, roller('#84908b', '#5f6a66', 7)], 'acharnon-h16 entrance': [270, 450, entrance], 'acharnon-h16 blue': [225, 45, blue], 'acharnon-h16 shutter': [110, 170, shutter],
  },
  // The blue parasol of the stall on the wide pavement.
  rounds: [['W', 17.4, 3.1, 1.5, 2.35, 2.5, 0x20489c], ['W', 17.4, 3.1, 0.04, -0.1, 2.35, 0xb8b8b4]],
  // The avenue pavement has no tree before this house in the photos.
  street: [['clear', 'W', 18.2, 3, 1.8], ['clear', 'W', 9.2, 3.2, 1.8], ['bollard', 'S', -1.3, 2.5], ['bollard', 'S', -3.4, 2.9]],
};

export const PORTRAITS = { '16_10': { 24952: optician } };
