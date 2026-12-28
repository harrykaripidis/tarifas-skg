// Two houses with shops of one household store on Φωκίωνος Νέγρη's side of Κυψέλη. Measured on Mapillary 439124961593766, 210003644700834, 594633562041180 and 3367425790147914 (July 2022), and on 290981529726853 and 2265369003614667 (February 2022) for the side street.
// The cameras stand some metres off in the data, so heights and pillars are scaled to the length the map has for each front.
// The blade of the gym hangs on the house between these two, not on either of them.
import { BIG, DOOR, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [584, -2921];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const RED = '#8f1825', GREY = '#96928a', INK = '#25272b';

const hp = (g, x, y, a) => { (g.fillStyle = RED), g.beginPath(), g.roundRect(x, y, a, a, a * 0.16), g.fill(), says(g, 'HP', x + a / 2, y + a * 0.53, a * 0.8, 'plain', a * 0.56, '#efece6', 800); };
/** The long sign: the small mark on the left, the big slanting one on the right. */
function long(g, w, h) {
  ground(g, w, h, RED), (g.fillStyle = GREY), g.fillRect(0, h * 0.12, w, h * 0.72), hp(g, w * 0.025, h * 0.2, h * 0.56);
  says(g, 'HOME', w * 0.2, h * 0.33, w * 0.15, 'plain', h * 0.28, INK, 800), says(g, 'PLUS', w * 0.2, h * 0.57, w * 0.15, 'plain', h * 0.28, INK, 800), says(g, 'STORES', w * 0.2, h * 0.76, w * 0.13, 'plain', h * 0.11, RED);
  says(g, 'ΜΥΛΩΝΑΣ', w * 0.58, h * 0.49, w * 0.42, 'slab', h * 0.56, INK, 800);
  (g.fillStyle = RED), g.beginPath(), g.moveTo(w * 0.855, 0), g.lineTo(w, 0), g.lineTo(w, h), g.lineTo(w * 0.885, h), g.fill();
  g.save(), g.translate(w * 0.938, h * 0.49), g.rotate(-0.28), says(g, 'HP', 0, 0, w * 0.1, 'plain', h * 0.66, '#efece6', 800), g.restore();
}
function short(g, w, h) {
  ground(g, w, h, RED), (g.fillStyle = '#77777a'), g.fillRect(0, h * 0.12, w, h * 0.72), hp(g, w * 0.03, h * 0.19, h * 0.58);
  says(g, 'HOME', w * 0.27, h * 0.33, w * 0.18, 'plain', h * 0.28, INK, 800), says(g, 'PLUS', w * 0.27, h * 0.57, w * 0.18, 'plain', h * 0.28, INK, 800), says(g, 'STORES', w * 0.27, h * 0.76, w * 0.15, 'plain', h * 0.11, RED), says(g, 'ΜΥΛΩΝΑΣ', w * 0.69, h * 0.49, w * 0.54, 'slab', h * 0.5, INK, 800);
}
function plates(g, w, h) {
  ground(g, w, h, '#d3cdc0'); const p = (y, a, col) => ((g.fillStyle = col), g.fillRect(2, h * y, w - 4, h * a));
  p(0.01, 0.1, RED), says(g, 'HP PLUS', w / 2, h * 0.06, w * 0.8, 'plain', h * 0.07, '#efece6'), p(0.12, 0.13, '#77777a'), says(g, 'ΜΥΛΩΝΑΣ', w / 2, h * 0.185, w * 0.86, 'slab', h * 0.08, INK);
  p(0.26, 0.36, RED), says(g, 'ΝΕΟ', w / 2, h * 0.34, w * 0.8, 'plain', h * 0.11, '#efece6'), says(g, 'ΚΑΤΑΣΤΗΜΑ', w / 2, h * 0.45, w * 0.86, 'plain', h * 0.075, '#efece6'), says(g, 'ΣΚΟΠΕΛΟΥ 2', w / 2, h * 0.54, w * 0.86, 'plain', h * 0.07, '#efece6');
  p(0.63, 0.36, '#77777a'), ['ΕΠΙΠΛΑ', 'ΕΙΣΑΓΩΓΗΣ', 'ΜΑΣ'].forEach((t, k) => says(g, t, w / 2, h * (0.7 + 0.1 * k), w * 0.84, 'plain', h * 0.08, INK));
}
const scrawl = (seed, cols) => (g, w, h) => {
  ground(g, w, h, '#c6bdaa'); const r = dice(seed); g.lineWidth = 2;
  for (let k = 0; k < 6; k++) { (g.strokeStyle = cols[k % cols.length]), g.beginPath(); let x = w * (0.2 + 0.5 * r()), y = h * (0.12 + 0.12 * k); g.moveTo(x, y); for (let i = 0; i < 5; i++) g.quadraticCurveTo(w * r(), y + h * 0.34 * (r() - 0.5), w * (0.1 + 0.8 * r()), y + h * 0.16 * (r() - 0.4)); g.stroke(); }
};
/** Dark glass crammed with pots, tins and boxes, lit from above. */
const goods = (bays, seed) => (g, w, h) => {
  ground(g, w, h, '#17191b'); const r = dice(seed), b = w / bays;
  for (let y = 0; y < 2; y++) for (let x = 0; x < w; x += 26) (g.fillStyle = ['#5b564c', '#6f695c', '#4a3f3a', '#6b4038'][(r() * 4) | 0]), g.fillRect(x + 2, h * (0.03 + 0.09 * y), 21, h * 0.07);
  for (let s = 0; s < 6; s++) {
    const y = h * (0.36 + 0.115 * s); (g.fillStyle = 'rgba(190,195,190,.3)'), g.fillRect(0, y, w, 1.5);
    for (let x = 5; x < w; ) { const a = 5 + 14 * r(), t = h * (0.02 + 0.05 * r()); (g.fillStyle = ['#7f7d77', '#a8a499', '#5e5c58', '#6d3b34', '#4a5148', '#86714c', '#8f8a80'][(r() * 7) | 0]); if (r() < 0.6) g.beginPath(), g.ellipse(x + a / 2, y - t / 2, a / 2, t / 2, 0, 0, 7), g.fill(), g.fillRect(x + a * 0.2, y - t * 0.5, a * 0.6, t * 0.5); else g.fillRect(x, y - t, a, t); x += a + 2 + 7 * r(); }
  }
  for (let k = 0; k < bays * 3; k++) { const x = w * r(), f = g.createRadialGradient(x, h * 0.27, 1, x, h * 0.27, 26); f.addColorStop(0, 'rgba(255,246,220,.9)'), f.addColorStop(1, 'rgba(255,246,220,0)'), (g.fillStyle = f), g.fillRect(x - 26, h * 0.27 - 26, 52, 52); }
  (g.fillStyle = '#8d8b85'); for (let k = 0; k <= bays; k++) g.fillRect(k * b - 3, h * 0.22, 6, h); g.fillRect(0, h * 0.21, w, 6), g.fillRect(0, h * 0.97, w, h * 0.03);
};
/** Furniture behind dark glass, with the pale strip of letters across it. */
const sofas = (bays, seed, strip, offer) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#2c3032'), f.addColorStop(0.5, '#1b1e20'), f.addColorStop(1, '#2b2724'), (g.fillStyle = f), g.fillRect(0, 0, w, h); const r = dice(seed), b = w / bays;
  for (let k = 0; k < bays * 2; k++) { const x = w * (k + 0.5 + 0.4 * r()) / (bays * 2), a = h * 0.17; (g.fillStyle = ['#8b8377', '#5f5347', '#a39c90', '#4c5557'][k % 4]), g.fillRect(x - a, h * 0.8, a * 1.5, h * 0.1), g.fillRect(x - a, h * 0.72, a * 0.25, h * 0.22), g.fillRect(x + a * 0.3, h * 0.72, a * 0.22, h * 0.22), (g.fillStyle = '#ffd98c'), g.beginPath(), g.arc(x, h * (0.44 + 0.06 * r()), 4, 0, 7), g.fill(); }
  (g.fillStyle = 'rgba(205,215,220,.13)'), g.fillRect(w * 0.1, 0, w * 0.16, h), g.fillRect(w * 0.6, 0, w * 0.1, h);
  (g.fillStyle = '#a99f7e'), g.fillRect(0, h * 0.26, w, h * 0.09), says(g, strip, w / 2, h * 0.308, w * 0.9, 'slab', h * 0.08, '#2a2a28', 800);
  if (offer) ['ΕΙΔΙΚΟΤΕΡΕΣ ΤΙΜΕΣ', 'ΣΤΟΥΣ ΚΑΝΑΠΕΔΕΣ'].forEach((t, k) => says(g, t, w * 0.34, h * (0.54 + 0.055 * k), w * 0.5, 'plain', h * 0.05, k ? '#e8e8e4' : '#4e9fd6')), (g.fillStyle = '#cfd8cf'), g.fillRect(w * 0.7, h * 0.5, w * 0.18, h * 0.16), (g.fillStyle = '#4d8d78'), g.fillRect(w * 0.72, h * 0.52, w * 0.14, h * 0.05);
  (g.fillStyle = '#4b4b4f'); for (let k = 0; k <= bays; k++) g.fillRect(k * b - 4, 0, 8, h); g.fillRect(0, h * 0.965, w, h * 0.035);
};
/** Last bay of the side street: boxes of many colours on the shelf over the sign. */
function imports(g, w, h) {
  sofas(1, 9, '', false)(g, w, h), (g.fillStyle = '#25282a'), g.fillRect(4, h * 0.2, w - 8, h * 0.2);
  ['#d9d8d0', '#7d2f4a', '#86c46a', '#d3307a', '#c4323a'].forEach((c, k) => ((g.fillStyle = c), g.fillRect(w * (0.2 + 0.155 * k), h * 0.115, w * 0.145, h * 0.085))), (g.fillStyle = '#c9c6b8'), g.beginPath(), g.ellipse(w * 0.11, h * 0.155, w * 0.075, h * 0.045, 0, 0, 7), g.fill();
  (g.fillStyle = '#8b8b8b'), g.fillRect(w * 0.02, h * 0.2, w * 0.96, h * 0.21), says(g, 'ΜΥΛΩΝΑΣ', w / 2, h * 0.275, w * 0.86, 'slab', h * 0.12, INK, 800), says(g, 'ΕΠΙΠΛΑ ΕΙΣΑΓΩΓΗΣ ΜΑΣ', w / 2, h * 0.37, w * 0.84, 'plain', h * 0.055, RED);
}
function bedding(g, w, h) { // the poster has people on it: here there is only the bed
  ground(g, w, h, '#2b2b2d'); for (let k = 0; k < 2; k++) (g.fillStyle = '#6e5a52'), g.fillRect(6, h * (0.03 + 0.17 * k), w - 12, h * 0.15), (g.fillStyle = '#b9aca0'), g.fillRect(14, h * (0.1 + 0.17 * k), w - 28, h * 0.05);
  (g.fillStyle = '#d2c4b4'), g.fillRect(6, h * 0.42, w - 12, h * 0.56), says(g, 'LINEA', w * 0.4, h * 0.48, w * 0.6, 'slab', h * 0.055, RED), says(g, 'STROM', w * 0.55, h * 0.54, w * 0.6, 'slab', h * 0.055, RED), (g.fillStyle = '#ece4d9'), g.beginPath(), g.ellipse(w / 2, h * 0.82, w * 0.38, h * 0.08, 0, 0, 7), g.fill();
}
function oak(g, w, h) {
  ground(g, w, h, '#232323'), (g.fillStyle = '#a89a80'), g.fillRect(0, 0, w, h * 0.2), says(g, '92', w * 0.5, h * 0.14, w * 0.2, 'plain', h * 0.05, '#33302c');
  (g.fillStyle = '#6d3f1e'), g.fillRect(w * 0.04, h * 0.24, w * 0.92, h * 0.05), g.fillRect(w * 0.04, h * 0.36, w * 0.92, h * 0.03), (g.fillStyle = '#9a5420'), g.fillRect(w * 0.32, h * 0.39, w * 0.42, h * 0.58), (g.fillStyle = '#6d3f1e'); for (const x of [0.04, 0.29, 0.53, 0.74, 0.92]) g.fillRect(w * x, h * 0.24, w * 0.03, h * 0.73);
}
function booth(g, w, h) {
  ground(g, w, h, '#b9b09a'), (g.fillStyle = '#23272a'), g.fillRect(w * 0.12, h * 0.02, w * 0.6, h * 0.2), (g.fillStyle = '#a48d58'), g.fillRect(0, h * 0.26, w, h * 0.17), (g.strokeStyle = '#3a3226'), (g.lineWidth = 3), g.beginPath(); for (let k = 0; k < 9; k++) g.moveTo(w * (0.12 + 0.085 * k), h * 0.33), g.lineTo(w * (0.15 + 0.085 * k), h * 0.38); g.stroke();
  (g.fillStyle = '#6d6c66'), g.fillRect(w * 0.08, h * 0.45, w * 0.84, h * 0.09), (g.fillStyle = '#17191a'), g.fillRect(w * 0.08, h * 0.55, w * 0.84, h * 0.32);
}
function chairs(g, w, h) { ground(g, w, h, '#bcb29d'), (g.fillStyle = '#1d1f20'); for (let k = 0; k < 4; k++) { const x = w * (0.08 + 0.23 * k), y = h * (k % 2 ? 0.5 : 0.1); g.fillRect(x, y, 5, h * 0.4), g.fillRect(x, y + h * 0.2, w * 0.13, 5), g.fillRect(x + w * 0.12, y + h * 0.2, 4, h * 0.2); } }
function upright(g, w, h) { ground(g, w, h, '#55555a'); [...'ΜΥΛΩΝΑΣ'].forEach((c, k) => says(g, c, w / 2, h * (0.09 + 0.137 * k), w * 0.7, 'slab', h * 0.11, '#1f2023', 800)); }

const CREAM = 0xc9c0ac, TAN = 0x8e7355, BAND = 0xd6d0c3, METAL = 0x47474c, SLAB = 0xbab3a5, IRON = 0x6c6c69;
const G = 4.95, F = 3.1;
const bands = (front, len) => [1, 2, 3, 4, 5].flatMap((k) => [[front, 0, len, G + F * (k - 1), G + F * (k - 1) + 1.15, 0.02, BAND, 0.3], [front, 0, len, G + F * (k - 1) + 1.15, G + F * k, 0.02, TAN, 0.5]]);
const corner = {
  name: 'kypselis-fokionos-h2 corner', at: AT, seed: 3066, levels: 6, gf: G, fh: F, back: 0, first: 1, sun: true, paint: 0xd2c6ae, slab: [0.24, SLAB], flats: { rail: 'bars', iron: IRON, cloth: false },
  ring: [[3.9, 13.7, 2], [1.3, 16.7, 2], [3.6, 18.6, 0], [-4, 27.9, 1], [-10.7, 21.9, 1], [-7.1, 17.8, 1], [-11.6, 13.9, 1], [-4.9, 6.2, 0]],
  frames: { S: { wall: 3 }, R: { wall: 4 }, K: { wall: 5 }, M: { wall: 6 }, A: { wall: 6, from: [0, -3.2], to: [10.2, -3.2] }, end: { wall: 6, from: [0, 0], to: [0, -3.2] } },
  storeys: { 3: [[6.4, 'flats'], [8.99, 'blind']], 4: [[5.46, 'blind']], 5: [[5.95, 'blind']], 6: [[5.1, 'flats'], [10.2, 'flats']] },
  plain: [['A', 0, null, -0.8, G, 0, 0x6d675c], ['end', 0, null, -0.8, G, 0, CREAM], ['K', 3.2, null, -0.8, G, 0, METAL], ['R', 0, null, -0.8, G, 0, METAL], ['S', 0, null, -0.8, G, 0, METAL], ...bands('K', 5.95), ...bands('R', 5.46)],
  panes: [1, 2, 3, 4, 5].map((k) => ['K', 4.9, 5.6, G + F * (k - 1) + 1.0, G + F * (k - 1) + 2.4, 0.05, WINDOW, 0, 1, k]),
  boxes: [
    ['M', 0.05, 0.75, -0.8, G, -0.6, 0, CREAM], ['M', 3, 3.6, -0.8, G, -0.6, 0, CREAM], ['M', 6.9, 7.3, -0.8, G, -0.6, 0, CREAM], ['M', 9.6, 10.2, -0.8, G, -0.6, 0, CREAM], ['M', 0, 10.2, 4.4, G, -0.3, -0.02, CREAM],
    ['M', 2.9, 10.45, 3.6, 4.6, 0, 0.25, 0x8f1825], ['K', 0, 5.7, 3.6, 4.6, 0, 0.25, 0x8f1825],
    ['R', 0.1, 5.3, 5.05, 5.17, 0, 2.2, 0x8a7660], ['S', 2.7, 3.1, -0.8, G, 0, 0.15, METAL], ['S', 5, 5.35, -0.8, G, 0, 0.15, METAL], ['S', 8.55, 8.97, -0.8, G, 0, 0.15, METAL],
    ['M', 0.2, 0.32, -0.3, 17, 0, 0.12, 0xb5b0a5],
  ],
  rounds: [['R', 5.2, -0.05, 0.34, -0.6, 4.7, METAL], ['K', 5.55, -0.05, 0.3, -0.6, 3.6, METAL]],
  floors: [['M', [[0, 0], [10.2, 0], [10.2, -3.25], [0, -3.25]], G - 0.03, false, 0x7d766a]],
  cloths: [['M', 0.1, 4.9, 7.85, 1.9, 1.7, 0x28493f], ['M', 3, 6.5, 10.95, 1.8, 1.2, 0x2f4a78], ['M', 6.6, 10, 10.95, 1.8, 1.2, 0x2f4a78], ['M', 0.2, 5, 14.05, 1.6, 1.2, 0x3a7f68], ['M', 5.3, 9.8, 14.05, 1.5, 0.5, 0x3a8a70], ['S', 0.3, 6.1, 7.85, 1.7, 1, 0x355a80], ['S', 0.3, 6.1, 14.05, 1.6, 0.8, 0x5d6063]],
  boards: [
    ['M', 2.9, 10.45, 3.6, 4.6, 0.27, 'long', 0.12], ['K', -0.25, 5.7, 3.6, 4.6, 0.27, 'short', 0.12], ['M', 9.62, 10.18, 1.75, 3.55, 0.02, 'plates', 0.05], ['K', 0.02, 0.58, 1.75, 3.55, 0.02, 'plates', 0.05],
    ['M', 3.03, 3.57, 0.1, 2.1, 0.02, 'red'], ['M', 6.92, 7.28, 0.1, 2.1, 0.02, 'red'], ['M', 9.62, 10.18, 0.05, 1.72, 0.02, 'green'], ['K', 0.02, 0.58, 0.05, 1.72, 0.02, 'green'], ['M', 0.08, 0.72, 0.1, 2, 0.02, 'black'],
    ['A', 0.5, 2.6, 0.05, 3.2, 0.05, 'dark', 0.15], ['A', 3, 4.4, 0, 3.6, 0.05, 'booth'], ['A', 4.6, 6.2, 0, 3.4, 0.05, 'oak'], ['A', 6.35, 7.2, 0.1, 3.8, 0.05, 'bedding', 0.1], ['A', 7.3, 10.15, 0.05, 4.4, 0.05, 'glass', 0.3],
    ['K', 3.25, 5.3, 0.05, 3.55, 0.05, 'glass', 0.3], ['R', 0.2, 4.85, 0.05, 4.65, 0.05, 'offer', 0.3], ['S', 0.4, 2.65, 0.05, 4.65, 0.05, 'glass', 0.25], ['S', 3.15, 4.95, 0.05, 4.65, 0.05, 'glass', 0.25], ['S', 5.4, 8.5, 0.05, 4.65, 0.05, 'imports', 0.3],
  ],
  pictures: { long: [700, 93, long], short: [560, 94, short], plates: [72, 232, plates], red: [60, 220, scrawl(5, ['#b3262e', '#b3262e', '#2c2c30'])], green: [60, 180, scrawl(11, ['#2f7f5c', '#2b2b2f', '#b0443c'])], black: [60, 180, scrawl(23, ['#2b2b2f', '#46688c'])],
    dark: [180, 270, sofas(2, 31, '', false)], booth: [140, 360, booth], oak: [160, 340, oak], bedding: [90, 390, bedding], glass: [250, 390, sofas(2, 7, 'ΕΙΣΑΓΩΓΗΣ ΜΑΣ', false)], offer: [420, 415, sofas(2, 13, 'ΜΥΛΩΝΑΣ', true)], imports: [310, 460, imports] },
  glows: [['A', 8.7, 1.2, 3, 2.4, 2, 1.3], ['R', 2.5, 1.2, 3, 2.4, 2, 1.3]],
  street: [['clear', 'M', 2, 1.8, 3.5, 'stuff'], ['clear', 'M', 8, 1.8, 4, 'stuff'], ['clear', 'K', 3, 2, 3.5, 'stuff'], ['bollard', 'M', 1.5, 1.7], ['bollard', 'M', 4.2, 1.7], ['bollard', 'M', 6.9, 1.7], ['bollard', 'M', 9.6, 1.7]],
};

const H = 4.6, L = 15.54, P = 0xc4baa4;
const arcade = {
  name: 'kypselis-fokionos-h2 arcade', at: AT, seed: 3068, levels: 5, gf: H, fh: F, back: 0, first: 1, sun: true, paint: 0xd8cca9, slab: [0.24, 0xc6c0b2], flats: { rail: 'bars', iron: 0x65665f, cloth: false },
  ring: [[23.8, -2.5, 2], [34.2, 6.9, 2], [29.1, 13.2, 2], [26, 10.7, 2], [21.6, 16, 2], [10.6, 6.9, 0], [1.2, -0.9, 1], [11.2, -12.8, 0]],
  frames: { M: { wall: 6 }, A: { wall: 6, from: [0, -3.4], to: [L, -3.4] }, left: { wall: 6, from: [0, 0], to: [0, -3.4] }, right: { wall: 6, from: [L, -3.4], to: [L, 0] } },
  storeys: { 6: [[5.2, 'flats'], [10.4, 'flats'], [L, 'flats']] },
  plain: [['A', 0, null, -0.8, H, 0, 0x8d8471], ['left', 0, null, -0.8, H, 0, P], ['right', 0, null, -0.8, H, 0, P]],
  panes: [['A', 8.9, 10.9, 0, 2.6, 0.05, DOOR], ['A', 11.7, 15, 0.1, 3.6, 0.05, BIG, SMALL, 2]],
  boxes: [...[[0, 0.6], [3.8, 4.4], [7.65, 8.3], [11.4, 12.1], [14.9, L]].map(([a, z]) => ['M', a, z, -0.8, H, -0.65, 0, P]), ['M', 0, L, 4.3, H, -0.3, -0.02, P], ['M', 0, 8.35, 3.4, 4.5, 0, 0.25, 0x8f1825], ['A', 8.3, 8.7, -0.8, H, 0, 0.12, P], ['A', 11.05, 11.45, -0.8, H, 0, 0.12, P]],
  floors: [['M', [[0, 0], [L, 0], [L, -3.45], [0, -3.45]], H - 0.03, false, 0x857e70]],
  cloths: [['M', 0.4, 5, 7.5, 1.8, 1.9, 0x28453b], ['M', 5.2, 9.9, 7.5, 1.8, 1.9, 0x28453b], ['M', 0.2, 4.6, 10.6, 1.5, 0.5, 0x23594a], ['M', 5, 10.2, 10.6, 1.7, 0.8, 0x4c9a80], ['M', 10.6, 15.2, 10.6, 1.5, 0.4, 0x2f7a63], ['M', 0.2, 10.2, 13.7, 1.5, 0.4, 0x27453f], ['M', 10.5, 15.3, 13.7, 1.5, 0.5, 0x2d4468], ['M', 0.2, 4.6, 16.8, 1.7, 0.6, 0x2c8a90], ['M', 4.8, 10, 16.8, 1.7, 0.6, 0x2c8a90]],
  boards: [['M', 0, 8.35, 3.4, 4.5, 0.27, 'long', 0.12], ['A', 0.3, 4.2, 0.05, 4.3, 0.05, 'goods', 0.4], ['A', 4.3, 8.2, 0.05, 4.3, 0.05, 'goods', 0.4], ['left', 0.9, 1.7, 1.2, 3.8, 0.05, 'upright'], ['A', 8.75, 11, 2.75, 4.1, 0.05, 'chairs'], ['M', 14.95, 15.5, 0.1, 2.1, 0.02, 'red'], ['M', 7.7, 8.25, 0.1, 2.1, 0.02, 'black'], ['M', 3.83, 4.37, 0.1, 2.1, 0.02, 'black']],
  pictures: { long: [700, 93, long], goods: [400, 436, goods(2, 77)], upright: [80, 260, upright], chairs: [200, 120, chairs], red: [60, 220, scrawl(41, ['#b3262e', '#2c2c30'])], black: [60, 220, scrawl(53, ['#2b2b2f', '#7d3f4d'])] },
  glows: [['A', 4.2, 1.3, 3.4, 2.6, 2.1, 1.4]],
  street: [['clear', 'M', 3, 1.8, 4, 'stuff'], ['clear', 'M', 11, 1.8, 4.5, 'stuff'], ...[0.2, 3, 5.8, 8.6, 11.4, 14.2].map((u) => ['bollard', 'M', u, 1.7])],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '20_15': { 3066: corner, 3068: arcade } };
