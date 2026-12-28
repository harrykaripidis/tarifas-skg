// Αγίου Μελετίου with Επτανήσου. Measured on Mapillary 1273402780211857, 165019999742137 and 580240627555780 (June 2023), 2269329326576924, 3291973867698792, 1095625561058023 and 139533702105880 (July 2022),
// and on 563165538839726, 3313189605626412, 622644842878648, 1780259705646433 and 133946619116234 (April 2022).
// The places of the photos are some metres off, so heights were taken from doors and storeys and not from the straightened walls.
import { BIG, CLOTHES, DOOR, MARKET, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [95, -2703];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); };
const slats = (g, w, h) => { ground(g, w, h, '#8d897e'); const n = Math.round(w / 45); for (let k = 0; k < n; k++) { (g.fillStyle = '#b9b5a8'), g.fillRect((w * k) / n + 3, 4, w / n - 6, h - 8), (g.fillStyle = '#77736a'); for (let y = 10; y < h - 8; y += 7) g.fillRect((w * k) / n + 8, y, w / n - 16, 3); } };
/** Tags that say nothing: loops of a spray can. */
const scrawl = (g, r, x, y, s, col, n = 6, thick = 3) => { (g.strokeStyle = col), (g.lineWidth = thick), (g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y); for (let k = 0; k < n; k++) { const a = x + s * (k + 0.2) * 0.55; g.quadraticCurveTo(a + s * (r() - 0.3), y - s * (0.4 + r() * 0.7), a + s * 0.45, y + s * (r() - 0.45) * 0.8); } g.stroke(); };
/** A row of fat letters, none of which can be read. */
const throwUp = (g, r, x, y, wide, high, n, fill, line, halo) => {
  const b = wide / n; if (halo) { (g.fillStyle = halo); for (let k = 0; k < n * 2; k++) g.beginPath(), g.ellipse(x + (wide * (k + 0.5)) / (n * 2), y + high * (0.12 + 0.76 * (k % 2)), b * 0.55, high * 0.26, 0, 0, 7), g.fill(); }
  for (let k = 0; k < n; k++) {
    const p = x + b * k, t = y + high * 0.1 * r(), f = y + high * (0.92 + 0.08 * r()); (g.fillStyle = fill[k % fill.length]), (g.strokeStyle = line), (g.lineWidth = 5), (g.lineJoin = 'round');
    g.beginPath(), g.moveTo(p + b * 0.08, t + 8), g.quadraticCurveTo(p + b * 0.5, t - 10, p + b * 1.02, t + high * 0.12), g.lineTo(p + b * (0.7 + 0.25 * r()), t + high * 0.45), g.quadraticCurveTo(p + b * 1.15, f - high * 0.3, p + b * 0.95, f), g.lineTo(p + b * 0.02, f - 4), g.quadraticCurveTo(p + b * 0.25, t + high * 0.5, p + b * 0.08, t + 8), g.fill(), g.stroke();
    g.beginPath(), g.ellipse(p + b * 0.5, t + high * (0.3 + 0.35 * (k % 2)), b * 0.12, high * 0.08, 0.4, 0, 7), g.stroke();
  }
};
const CREAM_WALL = '#b3a78c';
function sprayedOne(g, w, h) {
  const r = dice(23); ground(g, w, h, CREAM_WALL); g.save(), g.translate(w * 0.1, h * 0.7), g.scale(0.36, 0.3), g.beginPath(), g.rect(0, 0, w, h), g.clip(), slats(g, w, h), g.restore();
  throwUp(g, r, w * 0.03, h * 0.12, w * 0.6, h * 0.56, 4, ['#8f9f8d', '#9aa79a', '#869b74'], '#4c5d6c', '#c9a052');
  throwUp(g, r, w * 0.7, h * 0.1, w * 0.36, h * 0.66, 2, ['#c9c7c3'], '#26262a', '#e2571f');
  scrawl(g, r, w * 0.02, h * 0.9, 24, '#4aa2a0', 5), scrawl(g, r, w * 0.36, h * 0.07, 20, '#2f2f33', 6), scrawl(g, r, w * 0.6, h * 0.92, 22, '#2b7f86', 3, 4);
}
function sprayedTwo(g, w, h) {
  const r = dice(41); ground(g, w, h, CREAM_WALL); (g.fillStyle = '#c23467'), g.fillRect(w * 0.6, h * 0.14, w * 0.4, h * 0.7);
  throwUp(g, r, -w * 0.06, h * 0.1, w * 0.5, h * 0.66, 3, ['#c9c7c3'], '#26262a', '#e2571f'); (g.fillStyle = '#d9511f'), g.fillRect(w * 0.47, h * 0.18, w * 0.1, h * 0.5), scrawl(g, r, w * 0.48, h * 0.5, 22, '#f0d9c0', 3, 2);
  throwUp(g, r, w * 0.62, h * 0.18, w * 0.42, h * 0.62, 3, ['#bdbbb9', '#c8c6c4'], '#232327', '#c23467'), scrawl(g, r, w * 0.1, h * 0.06, 20, '#3b4a7a', 6);
}
function tags(g, w, h) {
  const r = dice(7); ground(g, w, h, CREAM_WALL); for (const a of [0.06, 0.42, 0.78]) g.save(), g.translate(w * a, h * 0.5), g.scale(0.17, 0.44), g.beginPath(), g.rect(0, 0, w, h), g.clip(), slats(g, w, h), g.restore();
  throwUp(g, r, w * 0.44, h * 0.08, w * 0.26, h * 0.5, 4, ['#c4c2be'], '#1f1f22');
  for (let k = 0; k < 15; k++) scrawl(g, r, w * r() * 0.92, h * (0.15 + 0.75 * r()), 15 + 12 * r(), ['#26262a', '#26262a', '#a8332c', '#3c9aa0', '#2f2f33'][k % 5], 3 + (k % 4), 2.5);
}
const strokes = (back, col, seed) => (g, w, h) => { ground(g, w, h, back); const r = dice(seed); (g.fillStyle = col); for (let x = w * 0.08; x < w * 0.88; ) { const a = h * (0.12 + 0.2 * r()); g.fillRect(x, h * 0.28, a, h * 0.44), (x += a + h * 0.1); } };

function chemist(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#5f7672'), f.addColorStop(0.5, '#93aea6'), f.addColorStop(1, '#a9c0b8'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#0d8f4d'), g.fillRect(w * 0.7, h * 0.4, w * 0.035, h * 0.17), g.fillRect(w * 0.665, h * 0.455, w * 0.105, h * 0.06), says(g, 'φαρμακείο', w * 0.717, h * 0.67, w * 0.3, 'plain', h * 0.1, '#0d8f4d');
  (g.fillStyle = '#4b9db0'), g.fillRect(w * 0.04, h * 0.62, w * 0.3, h * 0.33), (g.fillStyle = '#d9e4e4'), g.fillRect(w * 0.12, h * 0.83, w * 0.18, h * 0.09);
  (g.fillStyle = '#c9b7a0'), g.fillRect(w * 0.45, 0, w * 0.06, h), (g.fillStyle = '#8b8f8c'); for (const x of [0, 0.44, 0.51, 0.85, 0.992]) g.fillRect(w * x, 0, w * 0.008, h);
}
function chemistSide(g, w, h) {
  ground(g, w, h, '#3c4b49'), (g.fillStyle = '#c8d3d2'), g.fillRect(w * 0.42, h * 0.42, w * 0.52, h * 0.52), (g.fillStyle = '#8397a6'), g.fillRect(w * 0.44, h * 0.62, w * 0.48, h * 0.3); const r = dice(9);
  (g.fillStyle = '#a7b4ba'); for (let k = 0; k < 16; k++) g.fillRect(w * (0.45 + 0.029 * k), h * (0.6 + 0.14 * r()), w * 0.022, h * 0.3);
  (g.fillStyle = '#7f9891'), g.fillRect(w * 0.04, h * 0.05, w * 0.3, h * 0.9), (g.fillStyle = '#0d8f4d'), g.fillRect(w * 0.17, h * 0.4, w * 0.04, h * 0.17), g.fillRect(w * 0.13, h * 0.455, w * 0.12, h * 0.06), (g.fillStyle = '#b8b0a0'); for (const x of [0, 0.36, 0.985]) g.fillRect(w * x, 0, w * 0.015, h);
}
const cross = (g, w, h) => { ground(g, w, h, '#12201a'), (g.fillStyle = '#25d873'), g.fillRect(w * 0.34, h * 0.05, w * 0.32, h * 0.9), g.fillRect(w * 0.05, h * 0.34, w * 0.9, h * 0.32), (g.strokeStyle = '#0b5a30'), (g.lineWidth = 3), g.strokeRect(w * 0.42, h * 0.15, w * 0.16, h * 0.7); };
const pillar = (g, w, h) => { ground(g, w, h, '#cfc8ba'); (g.fillStyle = '#137f86'), g.fillRect(w * 0.4, h * 0.1, w * 0.2, h * 0.14), g.fillRect(w * 0.18, h * 0.145, w * 0.64, h * 0.05); const r = dice(3); for (let k = 0; k < 4; k++) scrawl(g, r, w * 0.1, h * (0.42 + 0.14 * k), w * 0.3, '#2b2b2e', 4, 2); };
function grille(g, w, h) {
  ground(g, w, h, '#1d1614'); const r = dice(12); for (let k = 0; k < 26; k++) (g.fillStyle = ['#6d5a49', '#8b8377', '#4a5058'][k % 3]), g.fillRect(w * (0.04 + 0.5 * r()), h * (0.32 + 0.16 * (k % 4)), 14, 14);
  (g.strokeStyle = 'rgba(150,130,115,.45)'), (g.lineWidth = 1), g.beginPath(); for (let x = -h; x < w; x += 10) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke();
  (g.strokeStyle = '#8a2a22'), (g.lineWidth = 8), g.strokeRect(4, h * 0.2, w * 0.6, h * 0.8), g.strokeRect(w * 0.62, h * 0.2, w * 0.36, h * 0.8);
}
const STUCCO = 0xb09f8c, SLAB = 0xc3b8a8;
const pharmacy = {
  name: 'meletiou-eptanisou pharmacy', at: AT, seed: 27094, levels: 6, gf: 4, fh: 3, back: 1, first: 1, paint: STUCCO, slab: [0.22, SLAB], worn: 0.25,
  ring: [[16.4, -2, 1], [4.8, -3.6, 1], [7, -17.5, 0], [17.5, -17.2, 2], [16.9, -12, 2], [17.8, -11.5, 0]],
  frames: { S: { wall: 0 }, W: { wall: 1 } },
  flats: { rail: 'bars', iron: 0x4a4844, cloth: 0xc9c4b6, stripes: false },
  storeys: { 0: [[0.6, 'blind'], [7.8, 'flats'], [11.67, 'blind']], 1: [[4.4, 'blind'], [12.2, 'flats'], [14.07, 'blind']] },
  plain: [['S', 0, null, -0.8, 4, 0, 0xc2b29e, 0.3], ['W', 0, null, -0.8, 4, 0, 0xbfb09c, 0.3]],
  panes: [['W', 6.7, 8.2, 0, 2.7, 0.05, DOOR], ...[0, 1, 2, 3].flatMap((k) => [['W', 0.9, 3.5, 4.02 + 3 * k, 6.98 + 3 * k, 0.04, WINDOW, 0, 1, k + 1], ['S', 8.4, 11, 4.02 + 3 * k, 6.98 + 3 * k, 0.04, WINDOW, 0, 1, k + 1]])],
  boxes: [['S', 0, 6.6, 3.05, 3.12, 0, 0.12, 0x8b8f8c], ['S', 6.4, 6.75, -0.8, 4, 0, 0.12, 0xb99f8c], ['S', 10.75, 11.1, -0.8, 4, 0, 0.12, 0xb99f8c], ['W', 8.5, 8.8, -0.8, 4, 0, 0.12, 0xc9bda9], ['W', 13.82, 13.86, 3.2, 3.95, 0, 0.5, 0x2a2d2b], ['S', 0.5, 0.54, 3.2, 3.95, 0, 0.5, 0x2a2d2b]],
  cloths: [['S', 6.8, 10.7, 3.85, 1.4, 0.8, 0xd3c3ae], ['W', 5, 9.2, 6.85, 1.9, 1.3, 0xd4d0c4], ['S', 1, 5.4, 6.85, 1.8, 1.2, 0xcdc7b9]],
  boards: [
    ['S', 0.55, 6.35, 0.1, 3.05, 0.06, 'mel chemist', 0.35], ['S', 1.2, 6.2, 3.2, 3.85, 0.06, 'mel letters', 0.15], ['S', 6.8, 10.7, 0, 3, 0.06, 'mel grille', 0.05],
    ['W', 8.85, 13.3, 0.1, 3.05, 0.06, 'mel side', 0.3], ['W', 9, 13.2, 3.2, 3.85, 0.06, 'mel letters', 0.15], ['W', 13.35, 14.05, 0, 3, 0.05, 'mel pillar'], ['W', 4.4, 6.3, 0, 3, 0.05, 'mel roller'],
    ['W', 13.45, 14.25, 3.2, 3.95, 0.53, 'mel cross', 0.9], ['S', 0.1, 0.9, 3.2, 3.95, 0.53, 'mel cross', 0.9],
  ],
  pictures: { 'mel chemist': [580, 295, chemist], 'mel side': [445, 295, chemistSide], 'mel letters': plate(400, 60, '#c6b7a3', [['pharmacie', 0.52, 'plain', 50, '#37332f']]), 'mel grille': [312, 240, grille], 'mel pillar': [70, 280, pillar], 'mel cross': [90, 84, cross], 'mel roller': [150, 200, roller('#5b5650', '#3d3a36')] },
  glows: [['S', 3.4, 1.3, 3, 3, 1.4, 2]],
  street: [['orange', 'S', 6.5, 1.7, 1.5], ['orange', 'W', 11.8, 1.7, 1.5], ['orange', 'W', 8.3, 1.7, 1.35], ['orange', 'W', 3.6, 1.7, 0.9]],
};

const CREAM = 0xf0e4c6, WHITE = 0xcfcdc6;
const sprayed = {
  name: 'meletiou-eptanisou sprayed', at: AT, seed: 4218, levels: 6, gf: 4.9, fh: 3, back: 1, first: 1, paint: WHITE, slab: [0.24, 0xc4c1b8], worn: 0.25,
  ring: [[-35.1, -15.8, 2], [-34.5, -22.1, 2], [-30.9, -21.5, 2], [-31, -19.9, 2], [-19.7, -18.5, 2], [-19.6, -16.3, 2], [-15.9, -15.8, 2], [-15.2, -21.6, 0], [-1.2, -18.9, 1], [-4, -4.2, 1], [-36.2, -9, 0]],
  frames: { E: { wall: 8 }, S: { wall: 9 } },
  flats: { rail: 'bars', iron: 0xb9b7b0, cloth: 0x2f7a5f, stripes: false },
  storeys: { 8: [[6.8, 'blind'], [14.96, 'flats']], 9: [[3, 'blind'], [11, 'flats'], [19, 'flats'], [25.4, 'flats', { tint: 0xc6caca }], [31.9, 'flats', { tint: 0xc6caca }], [32.55, 'blind']] },
  plain: [['E', 0, null, -0.8, 4.9, 0, CREAM, 0.3], ['S', 20, null, -0.8, 4.9, 0, CREAM, 0.35], ['S', 0, 9.6, -0.8, 4.9, 0, 0xa9a9a4, 0.4], ['S', 9.6, 20, -0.8, 4.9, 0, 0xc9b994, 0.4]],
  panes: [['S', 7.8, 9.3, 0, 2.5, 0.05, DOOR], ['S', 17, 18.8, 0, 2.6, 0.05, DOOR], ...[0, 1, 2, 3].map((k) => ['E', 2.8, 5.2, 4.95 + 3 * k, 7.87 + 3 * k, 0.6, WINDOW, 0, 1, k + 1])],
  // The storeys above stand out over the ground floor at the corner.
  boxes: [['E', 0, 6.8, 4.9, 19.7, 0, 0.55, WHITE], ['E', 0, 14.9, 4.7, 4.9, 0, 0.6, 0xa9a69c],
    ['S', 10.9, 11.3, -0.8, 4.9, 0, 0.15, 0xb8ab8c], ['S', 19.4, 19.9, -0.8, 4.9, 0, 0.2, 0xc4bca8]],
  rails: [['E', 9.8, 12.6, 2.75, 1.95, 0.22, 'bars', 0xd5d2c9], ['E', 13, 14.7, 2.75, 1.95, 0.22, 'bars', 0xd5d2c9], ...[21, 25, 29].map((u) => ['S', u, u + 2.1, 2.55, 0.75, 0.2, 'bars', 0xb5b1a6])],
  cloths: [['S', 11.4, 18.6, 7.7, 1.9, 1.3, 0x2f7a5f], ['E', 7.4, 14, 13.7, 1.6, 0.9, 0x2f7a5f]],
  boards: [
    ['E', 0.1, 7.4, 0, 2.7, 0.05, 'mel spray one'], ['E', 7.4, 14.85, 0, 2.7, 0.05, 'mel spray two'], ['S', 20.6, 32.4, 0, 2.45, 0.05, 'mel tags'],
    ['E', 3.4, 5.3, 2.95, 4.65, 0.06, 'mel shutter'], ['E', 9.9, 12.5, 2.85, 4.6, 0.06, 'mel dark'], ['E', 13.1, 14.6, 2.85, 4.6, 0.06, 'mel dark'], ...[21, 25, 29].map((u) => ['S', u, u + 2.1, 2.5, 4.55, 0.06, 'mel shutter']),
    ['S', 2.2, 7.4, 0, 3, 0.05, 'mel blue'], ['S', 11.8, 16.4, 0, 3, 0.05, 'mel low'],
    ['E', 0.1, 0.95, 3.7, 4.2, 0.06, 'mel plate e'],
  ],
  pictures: { 'mel spray one': [700, 260, sprayedOne], 'mel spray two': [700, 254, sprayedTwo], 'mel tags': [700, 146, tags], 'mel shutter': [150, 150, roller('#4d312b', '#3a2420')], 'mel dark': [180, 130, roller('#46302b', '#2c1d1a')],
    'mel blue': [360, 208, (g, w, h) => { ground(g, w, h, '#3d6288'), (g.fillStyle = '#a7a49b'), g.fillRect(0, 0, w, h * 0.22), g.fillRect(w * 0.34, h * 0.34, w * 0.34, h * 0.44), (g.strokeStyle = '#3c3a38'), (g.lineWidth = 3); for (let k = 0; k < 9; k++) g.strokeRect(w * (0.36 + 0.034 * k), h * 0.36, w * 0.034, h * 0.4); const r = dice(5); for (let k = 0; k < 5; k++) scrawl(g, r, w * (0.05 + 0.17 * k), h * 0.9, 16, '#20242a', 4, 2); }],
    'mel low': [330, 215, (g, w, h) => { ground(g, w, h, '#c9b994'); g.save(), g.translate(w * 0.5, h * 0.25), g.scale(0.36, 0.5), g.beginPath(), g.rect(0, 0, w, h), g.clip(), slats(g, w, h), g.restore(); const r = dice(8); (g.fillStyle = '#d7d05a'), g.fillRect(w * 0.28, h * 0.35, w * 0.12, h * 0.2); for (let k = 0; k < 9; k++) scrawl(g, r, w * r() * 0.8, h * (0.15 + 0.8 * r()), 17, ['#232327', '#232327', '#a8433a'][k % 3], 4, 2.5); }],
    'mel plate e': plate(110, 64, '#24478f', [['ΟΔΟΣ', 0.28, 'plain', 14, '#eef1f6'], ['ΕΠΤΑΝΗΣΟΥ', 0.66, 'plain', 18, '#eef1f6']]) },
  street: [['orange', 'E', 13.3, 1.7, 1.5], ['orange', 'E', 9.4, 1.7, 1.35]],
};

const PINK = 0xd9807a, GRANITE = 0x7a4c40, BROWN = 0xa8917c, GREY = 0x68666a;
const hair = (back, box) => (g, w, h) => { ground(g, w, h, back); (g.strokeStyle = '#c8503f'), (g.lineWidth = 2); if (box) g.strokeRect(3, 3, w - 6, h - 6); for (let k = 0; k < 6; k++) (g.fillStyle = k < 3 ? '#1f1f22' : '#c9c8c8'), g.beginPath(), g.ellipse(w * (0.23 + 0.27 * (k % 3)), h * (k < 3 ? 0.24 : 0.52), w * 0.125, h * 0.13, 0, 0, 7), g.fill(), (g.fillStyle = k < 3 ? '#c9c8c8' : '#4a4a4e'), g.fillRect(w * (0.215 + 0.27 * (k % 3)), h * (k < 3 ? 0.17 : 0.45), w * 0.03, h * 0.14); says(g, 'FELONIS', w / 2, h * 0.82, w * 0.8, 'plain', h * 0.2, '#e4e2e0'); };
const granite = (g, w, h) => { ground(g, w, h, '#643c32'); const r = dice(31); for (let k = 0; k < 900; k++) (g.fillStyle = ['#7a4a3c', '#50302a', '#6e4336'][k % 3]), g.fillRect(w * r(), h * r(), 2, 2); (g.fillStyle = '#45281f'), g.fillRect(0, h * 0.5, w, 2); };
const felonis = {
  name: 'meletiou-eptanisou felonis', at: AT, seed: 24611, levels: 5, gf: 3.9, fh: 3.05, back: 0, first: 1, paint: BROWN, slab: [0.24, 0xb8a996], worn: 0.2,
  ring: [[22.2, 7.8, 0], [20.6, 18.5, 2], [14.6, 17.6, 2], [14.4, 18.8, 0], [0.9, 16.4, 1], [3, 5, 1]],
  frames: { W: { wall: 4 }, N: { wall: 5 } },
  flats: { rail: 'ornate', iron: 0x4b4a48, cloth: 0x2f8f7c, stripes: false },
  storeys: { 4: [[1.3, 'blind'], [8.4, 'flats'], [11.59, 'blind']], 5: [[7.2, 'flats'], [14.2, 'flats'], [19.42, 'blind']] },
  plain: [['W', 0, null, -0.8, 3.9, 0, BROWN], ['N', 0, 13.4, -0.8, 3.9, 0, 0xb9a893, 0.3], ['N', 13.4, null, -0.8, 3.9, 0, GRANITE]],
  panes: [
    ['N', 15.1, 18.5, 0.55, 2.75, 0.05, BIG, CLOTHES], ['W', 3.4, 6.1, 0.35, 2.75, 0.05, BIG, CLOTHES], ['W', 6.9, 8.3, 0.2, 2.75, 0.05, SHOP, CLOTHES], ['W', 9.2, 10.6, 0, 2.6, 0.05, DOOR],
    ['N', 9.6, 12.9, 0.1, 2.8, 0.05, BIG, SMALL, 2], ['N', 5.2, 8.4, 0.1, 2.8, 0.05, BIG, SMALL], ['N', 3.2, 4.5, 0, 2.6, 0.05, DOOR],
    ...[0, 1, 2, 3].flatMap((k) => [['N', 15.3, 18.1, 3.92 + 3.05 * k, 6.94 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1], ['W', 8.8, 11.2, 3.92 + 3.05 * k, 6.94 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1]]),
  ],
  boxes: [
    ['N', 13.4, 19.5, 2.8, 3.9, 0, 0.1, PINK], ['W', -0.1, 3.1, 2.8, 3.9, 0, 0.1, PINK], ['W', 3.1, 8.6, 2.8, 3.9, 0, 0.08, PINK],
    ['N', 12.7, 13.5, 3, 3.6, 0.02, 0.4, 0xd6d4cc], ['N', 11.7, 12.5, 3, 3.6, 0.02, 0.4, 0xcfcdc5],
    ['N', 0, 19.45, 16.1, 16.35, 0, 0.5, 0xb8a996], ['W', 0, 11.57, 16.11, 16.34, 0, 0.5, 0xb8a996],
  ],
  cloths: [['N', 14.7, 18.8, 3.8, 1.3, 1.2, GREY], ['W', 1.1, 7.6, 3.65, 1.6, 1.1, 0x7b7876], ['N', 5, 9.4, 3.6, 1.2, 0.7, 0xcbbfa8], ['W', 1.8, 8.2, 6.75, 1.5, 0.9, 0x2f9a86], ['W', 1.8, 8.2, 9.8, 1.5, 0.9, 0x2f9a86], ['N', 8, 13.6, 6.75, 1.6, 1.1, 0x4c8f78]],
  boards: [
    ['N', 15.4, 16.6, 2.85, 3.6, 0, 'mel felonis', 0, 'cloth'], ['W', 1.8, 3.1, 2.8, 3.45, 0, 'mel felonis', 0, 'cloth'], ['N', 18.95, 19.45, 2.85, 3.75, 0.13, 'mel felonis dark'],
    ['N', 18.6, 19.4, 0, 2.8, 0.05, 'mel granite'], ['W', 0.02, 0.9, 0, 2.8, 0.05, 'mel granite'], ['N', 13.5, 15, 0, 2.8, 0.05, 'mel granite'], ['W', 6.15, 6.85, 0, 2.8, 0.05, 'mel granite'],
    ['W', 0.95, 3.1, 0, 2.8, 0.06, 'mel shut'], ['N', 0.4, 2.8, 0, 2.8, 0.05, 'mel shut'], ['N', 9.6, 11.5, 2.95, 3.55, 0.06, 'mel strokes', 0.15],
    ['N', 18.2, 19.1, 4.2, 4.7, 0.05, 'mel plate m'], ['W', 0.15, 1.05, 4.2, 4.7, 0.05, 'mel plate e2'],
  ],
  pictures: { 'mel felonis': [140, 90, hair('#454447', true)], 'mel felonis dark': [80, 130, hair('#3a1a1e', false)], 'mel granite': [110, 260, granite], 'mel shut': [200, 260, roller('#8b8782', '#67635f')], 'mel strokes': [220, 70, strokes('#a8322b', '#efe6d8', 19)],
    'mel plate m': plate(120, 66, '#24478f', [['ΟΔΟΣ', 0.28, 'plain', 14, '#eef1f6'], ['ΑΓΙΟΥ ΜΕΛΕΤΙΟΥ', 0.66, 'plain', 16, '#eef1f6']]), 'mel plate e2': plate(120, 66, '#24478f', [['ΟΔΟΣ', 0.28, 'plain', 14, '#eef1f6'], ['ΕΠΤΑΝΗΣΟΥ', 0.66, 'plain', 18, '#eef1f6']]) },
  glows: [['N', 16.8, 1.2, 2.6, 2.6, 1.6, 1], ['W', 4.8, 1.2, 2.6, 2.4, 1.6, 1]],
  street: [['bollard', 'W', 1.2, 1.7], ['bollard', 'W', 2.6, 1.7], ['orange', 'W', 10, 1.7, 1.2]],
};

const FRAME = 0x55565a;
const logo = (g, w, h) => { ground(g, w, h, '#1c62a8'); (g.strokeStyle = '#eef3f8'), (g.lineWidth = w * 0.04), g.strokeRect(w * 0.05, h * 0.05, w * 0.9, h * 0.9), says(g, 'A', w * 0.36, h * 0.33, w * 0.5, 'plain', h * 0.44, '#f4f7fa', 800), says(g, 'B', w * 0.6, h * 0.72, w * 0.5, 'plain', h * 0.44, '#f4f7fa', 800); };
// Eptanisou side lies in shade, where a picture comes out lighter than the wall round it: hence a darker ground there.
const SHADE = '#74777b';
const lattice = (back, bars) => (g, w, h) => { ground(g, w, h, back); (g.strokeStyle = bars), (g.lineWidth = 5), g.strokeRect(3, 3, w - 6, h - 6), g.strokeRect(w * 0.3, h * 0.3, w * 0.4, h * 0.4), g.beginPath(), g.moveTo(3, 3), g.lineTo(w - 3, h - 3), g.moveTo(w - 3, 3), g.lineTo(3, h - 3), g.stroke(); };
const goods = (g, w, h) => { ground(g, w, h, '#1b1c1f'); const r = dice(14); for (let k = 0; k < 8; k++) { const x = w * (0.04 + 0.24 * (k % 4)), y = h * (0.08 + 0.46 * (k >> 2)); (g.fillStyle = ['#5f2320', '#7d786e', '#4a2a21', '#6b332a'][Math.floor(r() * 4)]), g.fillRect(x, y, w * 0.2, h * 0.36), (g.fillStyle = 'rgba(200,185,165,.4)'), g.beginPath(), g.arc(x + w * 0.1, y + h * 0.18, h * 0.09, 0, 7), g.fill(); } (g.strokeStyle = '#4b4d52'), (g.lineWidth = 6), g.strokeRect(3, 3, w - 6, h - 6); };
const welcome = (g, w, h) => { ground(g, w, h, '#2b2d31'), says(g, 'καλώς ήρθατε', w / 2, h * 0.07, w * 0.86, 'plain', h * 0.055, '#e8ecef'), says(g, 'στα δικά σας', w / 2, h * 0.13, w * 0.8, 'plain', h * 0.055, '#e8ecef'), (g.fillStyle = '#25a0c4'), g.fillRect(w * 0.08, h * 0.19, w * 0.84, h * 0.78), (g.fillStyle = '#c9803f'); for (let k = 0; k < 3; k++) g.beginPath(), g.ellipse(w * 0.34, h * (0.36 + 0.2 * k), w * 0.17, h * 0.055, 0, 0, 7), g.fill(), (g.fillStyle = '#e9f3f6'), g.fillRect(w * 0.58, h * (0.33 + 0.2 * k), w * 0.26, 5), g.fillRect(w * 0.58, h * (0.36 + 0.2 * k), w * 0.2, 5), (g.fillStyle = '#c9803f'); };
const offer = (g, w, h) => { ground(g, w, h, '#918d87'), (g.fillStyle = '#7d2620'), g.fillRect(0, 0, w, h * 0.22), (g.fillStyle = '#8c8f90'), g.beginPath(), g.ellipse(w * 0.5, h * 0.45, w * 0.32, h * 0.12, -0.2, 0, 7), g.fill(), (g.fillStyle = '#c23a30'), g.fillRect(w * 0.18, h * 0.68, w * 0.5, h * 0.2); };
const market = {
  name: 'meletiou-eptanisou market', at: AT, seed: 2784, levels: 2, gf: 5, fh: 4, back: 0, first: 9, paint: 0xc6c8c8, slab: [0.2, 0xc6c7c5], worn: 0.1,
  ring: [[-33.5, 24.6, 2], [-23.1, 26.3, 2], [-23, 12.6, 0], [-21.5, 2.7, 1], [-6, 5.2, 1], [-14.1, 48.8, 1], [-36.5, 44, 0]],
  frames: { N: { wall: 3 }, E: { wall: 4 }, R: { wall: 5 } },
  storeys: { 3: [[15.74, 'blind']], 4: [[44.35, 'blind']], 5: [[22.96, 'blind']] },
  plain: ['N', 'E', 'R'].map((f) => [f, 0, null, -0.8, 5, 0, 0xe2e4e3]),
  panes: [['N', 5, 9.4, 0, 2.5, 0.06, BIG, MARKET, 3]],
  boxes: [
    ['N', -0.6, 15.7, 5, 5.35, 0, 0.6, 0xc6c7c5], ['E', 0, 44.9, 5, 5.35, 0, 0.6, 0xc6c7c5], ['N', -0.6, 15.7, 8.7, 9.15, 0, 0.6, 0xc6c7c5], ['E', 0, 44.9, 8.7, 9.15, 0, 0.6, 0xc6c7c5],
    ...[1, 2.1, 3.2, 4.3].flatMap((y) => [['E', 0, 44.3, y, y + 0.03, 0, 0.015, 0x909291]]), ...[3.7, 4.4].map((y) => ['N', 0, 15.7, y, y + 0.03, 0, 0.015, 0x909291]),
    ...[8, 15, 22, 29, 36].map((u) => ['E', u, u + 0.45, -0.8, 5, 0, 0.18, 0xa5a7a6]), ...[8.7, 22.7, 36.7].map((u) => ['E', u, u + 0.12, -0.8, 8.7, 0, 0.2, 0x7b7d7e]),
    ['N', 4, 4.4, -0.4, 3.9, 0, 0.12, FRAME], ['N', 10, 10.4, -0.4, 3.9, 0, 0.12, FRAME], ['N', 4, 10.4, 3.55, 3.95, 0, 0.13, FRAME],
  ],
  cloths: [['N', 4.6, 9.9, 3.45, 1.5, 0.5, 0x8d9a9c]],
  boards: [
    ['N', 0.3, 3.1, 5.6, 8.5, 0.08, 'mel lattice'], ['N', 3.9, 5.3, 6.1, 7.9, 0.12, 'mel ab', 0.7], ['N', 5.5, 11.7, 6.45, 7.65, 0.1, 'mel name', 0.5],
    ['E', 42, 43.3, 3.35, 4.95, 0.3, 'mel ab', 0.7], ['N', 1.7, 3.8, 0, 3, 0.06, 'mel welcome', 0.15],
    ['E', 39.8, 42, 0.8, 2.9, 0.06, 'mel goods', 0.12], ['E', 36.9, 39.1, 0.8, 2.9, 0.06, 'mel goods', 0.12], ['E', 19, 21.2, 0.8, 2.9, 0.06, 'mel goods', 0.12],
    ...[30, 31.6, 34].map((u) => ['E', u, u + 0.9, 1.3, 2.6, 0.06, 'mel offer']), ...[17, 23.6, 30.2, 36.8, 41.2].map((u) => ['E', u, u + 2.8, 5.6, 8.5, 0.08, 'mel lattice e']),
    ['E', 25.4, 29, 0.5, 1.4, 0.05, 'mel purple'],
  ],
  pictures: { 'mel ab': [150, 180, logo], 'mel lattice': [200, 206, lattice('#9fa1a1', '#55585d')], 'mel lattice e': [200, 206, lattice(SHADE, '#3d4045')], 'mel goods': [230, 220, goods], 'mel offer': [90, 130, offer], 'mel welcome': [230, 320, welcome],
    'mel name': [560, 108, (g, w, h) => { ground(g, w, h, '#9fa1a1'), says(g, 'Βασιλόπουλος', w * 0.5, h * 0.4, w * 0.96, 'slab', h * 0.66, '#c3202b', 800), (g.fillStyle = '#2f7fb8'); const r = dice(6); for (let x = w * 0.14; x < w * 0.86; ) { const a = 6 + 12 * r(); g.fillRect(x, h * 0.83, a, h * 0.09), (x += a + 5); } }],
    'mel purple': [300, 75, (g, w, h) => { ground(g, w, h, SHADE); const r = dice(77); scrawl(g, r, 8, h * 0.6, 34, '#3f2c7c', 14, 3); }] },
  glows: [['N', 7.2, 1.3, 3, 3, 1.6, 2]],
  street: [],
};

/** The bakery: brick piers, a yellow sign, dark glass. */
const brick = (g, w, h) => { ground(g, w, h, '#4a342c'); const r = dice(15); for (let y = 0, n = 0; y < h; y += 9, n++) for (let x = -(n % 2) * 12; x < w; x += 24) (g.fillStyle = ['#6b4335', '#5c392e', '#74503f'][Math.floor(r() * 3)]), g.fillRect(x + 1, y + 1, 22, 7); };
const oven = (g, w, h) => {
  ground(g, w, h, '#1d1c1a'); const r = dice(28); for (let k = 0; k < 30; k++) (g.fillStyle = ['#7a5a35', '#9a7747', '#57463a'][k % 3]), g.fillRect(w * (0.05 + 0.85 * r()), h * (0.55 + 0.12 * (k % 3)), 22, 9);
  (g.strokeStyle = '#9c2b25'), (g.lineWidth = h * 0.04), g.beginPath(), g.arc(w * 0.5, h * 0.5, h * 0.27, Math.PI * 1.08, Math.PI * 1.92), g.stroke(), says(g, 'ΧΕΙΡΟΠΟΙΗΤΑ', w * 0.5, h * 0.48, w * 0.44, 'plain', h * 0.085, '#d8d3c6'); (g.fillStyle = '#5b4a3e'); for (const x of [0, 0.66, 0.985]) g.fillRect(w * x, 0, w * 0.015, h);
};
const bakery = {
  name: 'meletiou-eptanisou bakery', at: AT, seed: 24610, levels: 5, gf: 4.1, fh: 3, back: 1, first: 1, paint: 0xc0aa9d, slab: [0.24, 0xc2b7a8], worn: 0.3,
  ring: [[15.8, 19, 2], [14.4, 29.6, 0], [-1.3, 26.9, 1], [0.9, 16.4, 0]],
  frames: { B: { wall: 2 } },
  flats: { rail: 'bars', iron: 0x55524d, cloth: 0x3f8f78, stripes: false },
  storeys: { 2: [[0.5, 'blind'], [10.2, 'flats'], [10.73, 'blind']] },
  plain: [['B', 0, null, -0.8, 4.1, 0, 0xc9b9a8, 0.3]],
  panes: [['B', 0.7, 2.9, 0.1, 2.8, 0.05, BIG, SMALL]],
  cloths: [['B', 3.5, 10.5, 4.05, 1.5, 0.6, 0xd0c5b0], ['B', 0.5, 3.1, 3.3, 1.2, 0.6, 0x2f7f9e]],
  boards: [['B', 3.5, 4.1, 0, 3.9, 0.06, 'mel brick'], ['B', 9.9, 10.5, 0, 3.9, 0.06, 'mel brick'], ['B', 4.1, 9.9, 0, 2.7, 0.06, 'mel oven', 0.25], ['B', 4.1, 9.9, 2.7, 3.7, 0.1, 'mel fournos', 0.3]],
  pictures: { 'mel brick': [70, 390, brick], 'mel oven': [500, 233, oven], 'mel fournos': plate(560, 96, '#c79a1c', [['Ο ΦΟΥΡΝΟΣ', 0.53, 'slab', 66, '#23452c']]) },
  glows: [['B', 7, 1.2, 2.8, 2.8, 1.8, 1]],
  street: [['orange', 'B', 2.2, 1.7, 1], ['bush', 'B', 5.3, 1.8, 0.8]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_16': { 27094: pharmacy, 4218: sprayed, 24611: felonis, 2784: market, 24610: bakery } };
