// The corner house on the square of Κυψέλη, supermarket Κρητικός and Dental Laser Care, at 661,-3014. Measured on Mapillary 1252668498860792, 402961835238433 and 167767089155741 (April 2022)
// and on 393324179581638, 592690898898531 and 3241733179448010 (July 2022). See src/world/portrait.js for what the numbers are.
// The map cuts the corner off; the photographs show one sharp edge, so both street walls are drawn out until they meet.
import { BIG, DOOR, MARKET, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [661, -3014];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const strokes = (g, x, y, w, h, col) => { g.fillStyle = col; for (let k = 0, a = x; a < x + w - h; k++) { const b = h * (0.5 + ((k * 7) % 5) * 0.22); g.fillRect(a, y, Math.min(b, x + w - a), h), (a += b + h * 0.35); } };
const slats = (g, x, y, w, h, col, dark, step = 7) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let v = y + 3; v < y + h; v += step) g.fillRect(x, v, w, 2); };
/** Bills pasted over each other: blocks of print, never words. */
const bills = (seed, back, n, lively) => (g, w, h) => {
  ground(g, w, h, back); const r = dice(seed);
  for (let k = 0; k < n; k++) {
    const a = h * (0.13 + 0.13 * r()), b = a * 1.35, x = w * r() - a / 2, y = h * (lively ? 1.1 * r() - 0.15 : 0.12 + 0.6 * r());
    (g.fillStyle = (lively ? ['#cfc9c0', '#a8463f', '#b99a55', '#76866a', '#566a80', '#d8d2c9', '#94606f'] : ['#d6d0c8', '#cfc8bf', '#ddd8d0', '#a5564e', '#d2cbc2', '#c4bcb2'])[Math.floor(r() * (lively ? 7 : 6))]), g.fillRect(x, y, a, b);
    (g.fillStyle = 'rgba(40,34,36,.55)'); for (let j = 0; j < 4; j++) g.fillRect(x + a * 0.12, y + b * (0.14 + 0.2 * j), a * (0.4 + 0.36 * r()), b * 0.07);
  }
};
const scrawl = (g, seed, x, y, w, h, col, wide, n) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = wide), (g.lineCap = 'round'), (g.lineJoin = 'round'); for (let k = 0; k < n; k++) { const a = x + (w * k) / n, b = (w / n) * 0.85; g.beginPath(), g.moveTo(a, y + h * (0.6 + 0.4 * r())), g.quadraticCurveTo(a + b * r(), y - h * 0.1, a + b * 0.6, y + h * r()), g.quadraticCurveTo(a + b, y + h, a + b, y + h * 0.3 * r()), g.stroke(); } };
const metalDoor = (seed) => (g, w, h) => { ground(g, w, h, '#4a4643'), (g.fillStyle = '#6a6460'), g.fillRect(w * 0.48, 0, 3, h), scrawl(g, seed, w * 0.16, h * 0.16, w * 0.66, h * 0.62, '#1f1c1c', 24, 1), scrawl(g, seed, w * 0.16, h * 0.16, w * 0.66, h * 0.62, '#b8932f', 14, 1); };
const bigTag = (g, w, h) => { slats(g, 0, 0, w, h, '#4d4743', '#332f2d'); scrawl(g, 31, w * 0.07, h * 0.12, w * 0.86, h * 0.76, '#2a2321', 34, 3), scrawl(g, 31, w * 0.07, h * 0.12, w * 0.86, h * 0.76, '#c98a27', 23, 3); };
const tagged = (g, w, h) => { slats(g, 0, 0, w, h, '#837d79', '#645f5c'); scrawl(g, 5, 14, h * 0.05, w * 0.85, h * 0.14, '#2c2a2e', 5, 5), scrawl(g, 9, 20, h * 0.27, w * 0.6, h * 0.14, '#39363a', 4, 5), scrawl(g, 13, w * 0.45, h * 0.47, w * 0.48, h * 0.18, '#a3283c', 6, 4); };
const flower = (g, x, y, r) => { (g.strokeStyle = '#a9cdea'), (g.lineWidth = r * 0.24); for (let k = 0; k < 6; k++) g.beginPath(), g.arc(x + Math.cos(k * 1.047) * r * 0.55, y + Math.sin(k * 1.047) * r * 0.55, r * 0.4, 0, 7), g.stroke(); };
const dental = (g, w, h) => { ground(g, w, h, '#2b3350'), flower(g, w * 0.17, h * 0.42, h * 0.3), says(g, 'DENTAL LASER CARE', w * 0.6, h * 0.42, w * 0.7, 'plain', h * 0.3, '#8fc4e6'), strokes(g, w * 0.5, h * 0.7, w * 0.35, h * 0.08, '#b9c3d6'); };
const dentalList = (g, w, h) => {
  ground(g, w, h, '#2b3350'), flower(g, w * 0.2, h * 0.17, h * 0.11); ['DENTAL', 'LASER', 'CARE'].forEach((t, k) => says(g, t, w * 0.64, h * (0.08 + 0.1 * k), w * 0.5, 'plain', h * 0.1, '#8fc4e6'));
  ['ΟΡΘΟΔΟΝΤΙΚΗ', 'ΕΜΦΥΤΕΥΜΑΤΑ', 'ΕΝΔΟΔΟΝΤΙΑ', 'ΘΕΡΑΠΕΙΕΣ ΜΕ LASER', 'ΠΕΡΙΟΔΟΝΤΟΛΟΓΙΑ', 'ΠΑΙΔΟΔΟΝΤΙΑ'].forEach((t, k) => says(g, t, w * 0.5, h * (0.47 + 0.09 * k), w * 0.86, 'plain', h * 0.07, '#d5dbe6'));
};
function kritikos(g, w, h) {
  ground(g, w, h, '#4c5a66'); (g.fillStyle = '#8796a3'), g.fillRect(0, 0, w, h * 0.3), (g.fillStyle = '#23272c'); for (let k = 0; k < 7; k++) g.fillRect((w * k) / 6 - 3, 0, 6, h); g.fillRect(0, h * 0.3, w, 5);
  says(g, 'ΚΡΗΤΙΚΟΣ', w * 0.6, h * 0.44, w * 0.74, 'slab', h * 0.42, '#f1e9e6', 800), says(g, 'ΚΡΗΤΙΚΟΣ', w * 0.597, h * 0.43, w * 0.73, 'slab', h * 0.41, '#b3172f', 800);
  (g.fillStyle = '#eeecea'), g.fillRect(w * 0.23, h * 0.67, w * 0.33, h * 0.14), says(g, 'SUPER MARKET', w * 0.395, h * 0.745, w * 0.3, 'plain', h * 0.12, '#25262a'), (g.fillStyle = '#2d3a86'), g.fillRect(w * 0.56, h * 0.67, w * 0.42, h * 0.14), says(g, 'Κάθε μέρα δίπλα σας!', w * 0.77, h * 0.745, w * 0.38, 'plain', h * 0.1, '#eceef6');
  const x = w * 0.115, y = h * 0.52, r = h * 0.41; (g.fillStyle = '#b3172f'), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill(), (g.strokeStyle = '#f0e9e6'), (g.lineWidth = r * 0.22); for (let k = 0; k < 4; k++) g.beginPath(), g.arc(x, y, r * (0.52 - 0.02 * k), k * 1.571, k * 1.571 + 1.2), g.stroke(); (g.lineWidth = r * 0.12), g.beginPath(), g.arc(x, y, r * 0.24, 0, 7), g.stroke();
}
const chemist = (g, w, h) => { ground(g, w, h, '#8f958d'), says(g, 'ΦΑΡΜΑΚΕΙΟΝ', w / 2, h * 0.4, w * 0.92, 'plain', h * 0.56, '#1d5c46', 800), strokes(g, w * 0.12, h * 0.78, w * 0.76, h * 0.1, '#3b4a45'); };
const grille = (g, w, h) => { ground(g, w, h, '#3e4a45'); (g.strokeStyle = 'rgba(150,165,155,.45)'), (g.lineWidth = 1.5), g.beginPath(); for (let x = 0; x < w; x += 10) g.moveTo(x, 0), g.lineTo(x, h); for (let y = 0; y < h; y += 10) g.moveTo(0, y), g.lineTo(w, y); g.stroke(); const r = dice(8); for (let k = 0; k < 9; k++) (g.fillStyle = k % 3 ? '#cfd3d2' : '#a9bccb'), g.fillRect(w * (0.05 + 0.095 * k), h * (0.4 + 0.12 * r()), 21, 27); };
const redSign = (g, w, h) => { ground(g, w, h, '#a01c2c'), strokes(g, w * 0.1, h * 0.28, w * 0.8, h * 0.44, '#efe2df'); };
const blind = (col, dark, sill) => (g, w, h) => { slats(g, 0, 0, w, h * sill, col, dark, 6); if (sill < 1) (g.fillStyle = '#20262b'), g.fillRect(0, h * sill, w, h), (g.fillStyle = '#c9c1b5'), g.fillRect(w * 0.48, h * sill, 4, h); (g.strokeStyle = '#7d6350'), (g.lineWidth = 4), g.strokeRect(0, 0, w, h); };
const cross = (word) => (g, w, h) => { ground(g, w, h, '#dedcd6'), (g.fillStyle = '#c0282d'), g.fillRect(h * 0.42, h * 0.2, h * 0.16, h * 0.6), g.fillRect(h * 0.2, h * 0.42, h * 0.6, h * 0.16), says(g, word, w * 0.62, h * 0.38, w * 0.6, 'plain', h * 0.3, '#33363c'), strokes(g, w * 0.36, h * 0.68, w * 0.52, h * 0.1, '#74777c'); };
const clinic = (g, w, h) => { ground(g, w, h, '#c9cbc8'), says(g, 'DENTAL CLINIC', w / 2, h * 0.22, w * 0.8, 'plain', h * 0.24, '#8d4a4a'), strokes(g, w * 0.1, h * 0.44, w * 0.8, h * 0.1, '#4a4d52'), says(g, 'ΑΚΤΙΝΟΓΡΑΦΙΕΣ', w / 2, h * 0.78, w * 0.7, 'plain', h * 0.2, '#3c4046'); };
const limeBanner = (g, w, h) => { ground(g, w, h, '#a5ad3c'), (g.fillStyle = '#e6e3da'), g.fillRect(0, 0, w * 0.27, h), (g.strokeStyle = '#c23b45'), (g.lineWidth = 7), g.beginPath(), g.arc(w * 0.1, h * 0.45, h * 0.24, 0, 5), g.stroke(), g.beginPath(), g.arc(w * 0.18, h * 0.5, h * 0.22, 2, 7), g.stroke(); for (const y of [0.16, 0.42, 0.68]) strokes(g, w * 0.32, h * y, w * 0.62, h * 0.14, '#eef0dc'); };

const OCHRE = 0xa58268, SLAB = 0xb39a84, GREY = 0x8b8689, WHITE = 0xd9d6cf, IRON = 0xc4bdb4;
const Y = (k) => 6.2 + 3.15 * k;
const five = [0, 1, 2, 3, 4];
const house = {
  name: 'kypselis-fokionos-h5 corner', at: AT, seed: 8473, levels: 6, gf: 6.2, fh: 3.15, back: 0, first: 1, sun: false, paint: OCHRE, slab: [0.3, SLAB], worn: 0.35,
  flats: { rail: 'bars', iron: IRON, cloth: false },
  ring: [[12.1, 8.7, 2], [10.9, 8.3, 2], [9, 12.1, 2], [10.1, 12.7, 0], [8.1, 17.1, 2], [5.5, 19.5, 2], [2.5, 17.5, 2], [1.5, 19.1, 2], [3.9, 20.9, 2], [1.7, 23.5, 2], [3.1, 24.9, 2], [0.3, 28, 0], [-2.2, 26.5, 0], [-13.5, 16.6, 1], [2.7, -3.6, 1], [16, 1.2, 0]],
  frames: { W: { wall: 13 }, E: { wall: 14 } },
  storeys: { 13: [[4.7, 'flats', { deep: 0.9 }], [12.6, 'blind'], [19.6, 'flats', { deep: 1.3 }], [25.89, 'flats', { deep: 1.3 }]], 14: [[5, 'flats', { deep: 1.3 }], [9.9, 'flats', { deep: 1.3 }], [14.14, 'blind']] },
  plain: [['W', 0, 9.2, -0.8, 6.2, 0, GREY], ['W', 9.2, 12.9, -0.8, 6.2, 0, 0x7c4a3a], ['W', 12.9, 19.8, -0.8, 6.2, 0, 0xa39a8e], ['W', 19.8, null, -0.8, 6.2, 0, 0x34363a], ['E', 0, 11, -0.8, 6.2, 0, 0xb3a598, 0.7], ['E', 11, null, -0.8, 6.2, 0, GREY]],
  panes: [
    ['W', 4.1, 8.9, 0.35, 2.7, 0.04, SHOP, SMALL, 3], ['W', 9.7, 10.8, 0.1, 3.3, 0.04, DOOR], ['W', 11, 12.6, 0.9, 3.5, 0.04, SHOP, SMALL], ['W', 13.4, 16.3, 4.65, 5.8, 0.04, BIG, SMALL, 2],
    ['W', 17, 19.4, 0.05, 2.85, 0.04, BIG, SMALL, 3], ['W', 20.3, 22.4, 0.3, 2.9, 0.04, SHOP, MARKET], ['W', 22.6, 24.2, 0, 2.7, 0.04, BIG, MARKET], ['W', 24.4, 25.6, 0.3, 2.9, 0.04, SHOP, MARKET],
    ...[[6.8, 1], [6.8, 4], [9.7, 4]].map(([u, k]) => ['W', u, u + 1.3, Y(k) + 0.85, Y(k) + 2.3, 0.04, WINDOW, 0, 1, k + 1]),
  ],
  boxes: [
    ['W', 6.25, 6.78, Y(1) + 0.8, Y(1) + 2.35, 0, 0.07, 0x7a4a30], ['W', 8.12, 8.65, Y(1) + 0.8, Y(1) + 2.35, 0, 0.07, 0x7a4a30],
    ...[12.65, 19.55, 25.75].map((u) => ['W', u, u + 0.12, 6.2, 21.9, 1.2, 1.32, WHITE]), ...[0.05, 4.95, 9.75].map((u) => ['E', u, u + 0.12, 6.2, 21.9, 1.2, 1.32, WHITE]),
    ['W', 0, 12.6, 21.95, 22.2, 0, 0.7, SLAB], ['W', 12.6, 25.89, 21.95, 22.2, 0, 1.45, SLAB], ['E', 9.9, 14.14, 21.95, 22.2, 0, 0.45, SLAB], ['E', 0, 9.9, 21.95, 22.2, 0, 1.45, SLAB],
    ['W', 9.05, 9.4, -0.8, 5.9, 0, 0.1, 0x8d8986], ['W', 12.8, 13.15, -0.8, 5.9, 0, 0.12, 0xb8b0a4], ['W', 16.5, 16.85, -0.8, 5.9, 0, 0.12, 0xc2bbb0], ['W', 19.5, 19.8, -0.8, 5.9, 0, 0.12, 0x5a4a40],
    ['W', 16.85, 19.5, 3.55, 4.75, 0, 0.08, 0x8a6d5a], ['W', 16.85, 19.5, 2.95, 3.3, 0, 0.55, 0xc9c5a4],
    ['W', 19.8, 25.89, 3.05, 3.5, 0, 1.5, WHITE], ['W', 19.8, 25.89, 5.75, 6.1, 0, 0.5, WHITE], ['W', 19.8, 20.15, 3.5, 5.75, 0, 0.5, WHITE], ['W', 20.35, 20.65, 3.5, 5.75, 0, 0.4, WHITE], ['W', 25.7, 25.89, 3.5, 5.75, 0, 0.5, WHITE],
    ['W', 2.9, 3.7, 8.2, 8.8, 0, 0.4, 0xd3d1ca], ['W', 3.3, 4.1, 11.4, 12, 0, 0.4, 0xd3d1ca], ['W', 9.5, 10.4, 5.2, 5.8, 0, 0.4, 0xc9c7c0], ['W', 13.6, 14.4, 5.2, 5.8, 0.06, 0.45, 0xc9c7c0],
    ['W', 16.4, 20, 2.5, 2.6, 2.9, 4.3, 0xcfcaa2], ['W', 16.5, 16.6, 0, 2.5, 2.95, 4.2, 0x59605e], ['W', 19.8, 19.88, 0, 2.5, 2.95, 3.05, 0x59605e], ['W', 17, 19.6, 0.42, 0.5, 3, 3.4, 0x6a6e6c],
  ],
  cloths: [
    ['W', 0.7, 3.8, 3.3, 0.9, 0.5, 0x77757c], ['W', 4, 8.9, 3.3, 0.9, 0.5, 0x6b6a70], ['W', 0.2, 4.5, Y(3) - 0.35, 1, 1.3, 0xb5733f],
    ['W', 12.9, 16.1, Y(1) - 0.35, 1.5, 1.8, 0xc58a2f], ['W', 16.2, 19.4, Y(1) - 0.35, 1.5, 1.8, 0xc58a2f], ['W', 19.8, 25.6, Y(1) - 0.35, 1.5, 1.8, 0xa98a6e],
    ['W', 12.9, 16.1, Y(2) - 0.35, 1.5, 1.7, 0xa88c74], ['W', 16.2, 19.4, Y(2) - 0.35, 1.5, 1.7, 0xa88c74], ['W', 19.8, 25.6, Y(2) - 0.35, 1.5, 0.6, 0xb5694a], ['W', 12.9, 19.4, Y(3) - 0.35, 1.5, 1.1, 0xbf8a45],
  ],
  boards: [
    ['W', 0.02, 9.05, 3.4, 4.6, 0.05, 'strip'], ['E', 11.2, 14.12, 3.4, 4.6, 0.05, 'stripE'], ['E', 11.3, 13.8, 0, 3.1, 0.05, 'tagged'], ['W', 0.85, 3.7, 0, 2.95, 0.05, 'bigTag'], ['W', 0.05, 0.75, 0.5, 2.6, 0.04, 'billsB'],
    ['E', 0.1, 6.1, 0, 3.1, 0.04, 'bills'], ['E', 6.2, 7.4, 0, 2.8, 0.05, 'doorA'], ['E', 7.5, 8.9, 0, 3.1, 0.04, 'billsB'], ['E', 9, 10.2, 0, 2.8, 0.05, 'doorB'], ['E', 10.3, 11.2, 0, 3.1, 0.04, 'billsB'],
    ['W', 0, 4.7, 6.15, 7.2, 1, 'dental', 0.25], ['W', 4.95, 6.45, 6.4, 8.35, 0.12, 'dentalList', 0.1], ['W', 0.3, 3.3, Y(1) + 0.1, Y(1) + 0.95, 1, 'lime'],
    ['W', 9.5, 12.7, 3.75, 4.3, 0.1, 'redSign', 0.3], ['W', 13.2, 16.45, 3.7, 4.5, 0.08, 'chemist', 0.3], ['W', 13.25, 16.4, 0, 3.6, 0.05, 'grille'], ['W', 16.95, 19.4, 4.8, 5.85, 0.06, 'blindTan'],
    ['W', 20.7, 25.65, 3.55, 5.7, 0.3, 'kritikos', 0.6],
    ['W', 6.8, 8.1, Y(0) + 0.85, Y(0) + 2.35, 0.05, 'blindWhite'], ['W', 0.9, 2.3, Y(0) + 0.9, Y(0) + 2.4, 0.06, 'blindWhite'],
    ...[[9.7, 0, 'blindHalf'], [9.7, 1, 'blindBrown'], [6.8, 2, 'blindHalf'], [9.7, 2, 'blindBrown'], [6.8, 3, 'blindBrown'], [9.7, 3, 'blindBrown']].map(([u, k, n]) => ['W', u, u + 1.3, Y(k) + 0.85, Y(k) + 2.3, 0.05, n]),
    ['W', 13.3, 15, Y(0) + 0.2, Y(0) + 0.85, 1.4, 'redSign'], ['W', 16.9, 18.8, Y(0) + 0.2, Y(0) + 0.9, 1.4, 'clinic'], ['W', 13.3, 15.3, Y(2) + 0.2, Y(2) + 0.85, 1.4, 'surgeon'], ['W', 16.5, 18.6, Y(4) + 0.2, Y(4) + 0.85, 1.4, 'doctor'], ['W', 11.4, 12.4, 6.6, 7.2, 0.15, 'dentist', 0.15],
  ],
  pictures: {
    strip: [700, 100, bills(3, '#b9b2ad', 260, true)], stripE: [292, 120, bills(19, '#b9b2ad', 110, true)], tagged: [250, 300, tagged], bigTag: [285, 290, bigTag], bills: [600, 310, bills(23, '#b5aaa0', 85)], billsB: [140, 310, bills(41, '#b5aaa0', 22)], doorA: [120, 270, metalDoor(6)], doorB: [120, 270, metalDoor(77)],
    dental: [470, 105, dental], dentalList: [165, 215, dentalList], lime: [255, 72, limeBanner], redSign: [240, 60, redSign], chemist: [325, 80, chemist], grille: [252, 288, grille], blindTan: [180, 80, blind('#a89684', '#8a7a6a', 1)], kritikos: [594, 258, kritikos],
    blindWhite: [100, 110, blind('#d6d3cd', '#bdb9b2', 1)], blindBrown: [100, 110, blind('#76503f', '#5a3b2e', 1)], blindHalf: [100, 110, blind('#76503f', '#5a3b2e', 0.55)], clinic: [170, 65, clinic], surgeon: [170, 56, cross('ΧΕΙΡΟΥΡΓΟΣ')], doctor: [170, 54, cross('ΙΑΤΡΕΙΟ')], dentist: [130, 78, cross('ΟΔΟΝΤΙΑΤΡΟΣ')],
  },
  glows: [['W', 23, 1.8, 3.6, 3.2, 2.4, 1.6], ['W', 6.5, 1.3, 2.4, 1.6, 1.8, 1]],
  street: [
    ['clear', 'W', 2.5, 3.5, 2, 'tree'],
    ['orange', 'W', 6, 3.8, 1.2], ['orange', 'W', 10.6, 3.6, 1.15], ['cypress', 'W', 14.6, 3.4, 1],
    ['orange', 'E', 11, 2.4, 1.2], ['orange', 'E', 7.3, 4, 1.4], ['orange', 'E', 5.3, 3.6, 1.25], ['orange', 'E', 2.4, 4, 0.9], ['bush', 'E', 8.3, 4.4, 1],
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '20_14': { 8473: house } };
