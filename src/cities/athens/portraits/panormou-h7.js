// Πανόρμου, the tyre garage under the old Pirelli board. Measured on Mapillary 1492748561179709, 121853300441217, 750588166221011 and 587926596134485 (July 2022), and on 582289676877861, 174564325013704, 767559267895808
// and 1405413689887022 (May 2022) for the side street and the back. Two photos of each front agree that the walls on the side streets stand further back than the map has them: hence the ring.
import { BIG, OFFICE, SMALL, ground, says } from './draw.js';
import { type } from '../../../world/letters.js';

const AT = [2047, -1472];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const strokes = (g, x, y, w, h, col, seed) => { const r = dice(seed); g.fillStyle = col; for (let a = x; a < x + w - h * 0.5; a += h * 0.85) g.fillRect(a, y + h * 0.15 * r(), h * 0.55, h * (0.6 + 0.25 * r())); };

const slats = (g, w, h) => {
  ground(g, w, h, '#dcb01f'); const r = dice(23);
  for (let x = 0; x < w; x += 25) (g.fillStyle = `rgba(${r() > 0.5 ? '255,215,80' : '150,95,10'},${0.1 + 0.15 * r()})`), g.fillRect(x, 0, 25, h), (g.fillStyle = '#5e4312'), g.fillRect(x, 0, 3, h);
  (g.fillStyle = '#8a3a1e'), g.fillRect(0, 0, w, 6), g.fillRect(0, h - 6, w, 6);
};
// The letters on the wall are cut out broad and heavy: the face is stretched to the width they have there.
const pirelli = (g, x, y, wide, size, col) => {
  g.save(), g.translate(x, y), (g.font = type('plain', size, 900)), (g.textAlign = 'center'), (g.textBaseline = 'middle'); const k = wide / g.measureText('PIRELLI').width; g.scale(k, 1), (g.lineJoin = 'miter');
  for (const [d, line, c] of [[4, 15, '#4a1512'], [0, 13, '#7d1f22'], [0, 6, col]]) (g.lineWidth = line), (g.strokeStyle = g.fillStyle = c), g.strokeText('PIRELLI', d, d), g.fillText('PIRELLI', d, d);
  g.restore();
};
// The owner's name stands on both boards: a private person's, so only strokes of it are here.
const front = (g, w, h) => { slats(g, w, h), pirelli(g, w * 0.39, h * 0.36, w * 0.7, 80, '#d9708a'), says(g, 'SERVICE', w * 0.12, h * 0.78, w * 0.2, 'plain', 27, '#8c1f1c', 900), strokes(g, w * 0.24, h * 0.7, w * 0.52, 24, '#8c1f1c', 5); };
const left = (g, w, h) => { slats(g, w, h), says(g, 'SERVICE', w * 0.68, h * 0.32, w * 0.5, 'plain', 30, '#7a2a18', 900), strokes(g, w * 0.08, h * 0.54, w * 0.84, 28, '#7a2a18', 9); };
const middle = (g, w, h) => { slats(g, w, h), pirelli(g, w * 0.5, h * 0.52, w * 0.92, 100, '#cf3f4c'); };
const right = (g, w, h) => { slats(g, w, h), says(g, 'ΕΛΑΣΤΙΚΑ', w * 0.3, h * 0.32, w * 0.46, 'plain', 28, '#7a2a18', 900), says(g, 'AUTO - MOTO', w * 0.44, h * 0.68, w * 0.8, 'plain', 38, '#7a2a18', 900); };

const housing = (g, w, h) => { ground(g, w, h, '#8f8f89'); for (let x = 0; x < w; x += 9) (g.fillStyle = '#5f605c'), g.fillRect(x, 0, 3, h); };
const bars = (g, x, y, w, h) => { g.fillStyle = '#cfcdc4'; for (let a = x; a < x + w; a += 14) g.fillRect(a, y, 4, h); g.fillRect(x, y, w, 5), g.fillRect(x, y + h * 0.5, w, 5), g.fillRect(x, y + h - 6, w, 6); };
const grille = (g, w, h) => {
  ground(g, w, h, '#191b1c'); const r = dice(31), top = h * 0.3;
  for (let k = 0; k < 9; k++) (g.strokeStyle = '#34373a'), (g.lineWidth = 9), g.beginPath(), g.arc(w * r(), h * (0.62 + 0.28 * r()), 20, 0, 7), g.stroke();
  (g.fillStyle = '#a9b7ba'), g.fillRect(w * 0.12, h * 0.36, w * 0.3, 5), g.fillRect(w * 0.55, h * 0.38, w * 0.3, 5);
  g.save(), g.beginPath(), g.rect(0, 0, w, top), g.clip(), housing(g, w, h), g.restore(), bars(g, 0, top, w, h - top);
};
const garage = (g, w, h) => {
  ground(g, w, h, '#101113'); const top = h * 0.3, r = dice(12);
  (g.fillStyle = '#2f2e2c'), g.beginPath(), g.moveTo(0, h), g.lineTo(w * 0.2, h * 0.8), g.lineTo(w * 0.62, h * 0.8), g.lineTo(w * 0.7, h), g.fill();
  (g.fillStyle = '#e8ecdf'), g.fillRect(w * 0.25, h * 0.42, w * 0.25, 4), (g.fillStyle = '#1e2123'), g.fillRect(w * 0.2, h * 0.5, w * 0.42, h * 0.3);
  for (let k = 0; k < 8; k++) (g.strokeStyle = '#08090a'), (g.lineWidth = 7), g.beginPath(), g.arc(w * (0.24 + 0.34 * r()), h * (0.6 + 0.16 * r()), 12, 0, 7), g.stroke();
  g.save(), g.beginPath(), g.rect(0, 0, w, top), g.clip(), housing(g, w, h), g.restore(), bars(g, w * 0.7, top, w * 0.3, h * 0.6);
};
const michelin = (g, w, h) => { ground(g, w, h, '#1f2c52'), (g.fillStyle = '#e2b526'), g.fillRect(4, 4, w - 8, h - 8); [...'MICHELIN'].forEach((c, k) => says(g, c, w / 2, h * (0.2 + 0.102 * k), w * 0.7, 'plain', 25, '#1f2c52', 900)); (g.fillStyle = '#1f2c52'), g.beginPath(), g.arc(w / 2, h * 0.08, w * 0.24, 0, 7), g.fill(); };
const blueSign = (g, w, h) => { const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#cdbfa8'), f.addColorStop(1, '#e6e0d6'), (g.fillStyle = f), g.fillRect(0, 0, w, h), strokes(g, w * 0.06, h * 0.22, w * 0.52, 10, '#6a5b4a', 3), strokes(g, w * 0.06, h * 0.6, w * 0.36, 8, '#8a7a66', 8), (g.fillStyle = '#d99a2a'), g.fillRect(0, h * 0.84, w * 0.56, h * 0.16); for (const [x, y, s] of [[0.64, 0.42, 22], [0.72, 0.3, 28], [0.81, 0.36, 24], [0.76, 0.55, 20]]) (g.fillStyle = '#8272ac'), g.fillRect(w * x, h * y, s, s), (g.fillStyle = '#5c4d88'), g.fillRect(w * x + s * 0.6, h * y, s * 0.4, s); };
const entrance = (g, w, h) => { ground(g, w, h, '#22282b'), (g.fillStyle = '#a7a9a4'); for (const x of [0, 0.3, 0.68, 0.96]) g.fillRect(w * x, 0, w * 0.045, h); g.fillRect(0, 0, w, 6), g.fillRect(0, h * 0.2, w, 6), g.fillRect(0, h - 22, w, 22), (g.fillStyle = 'rgba(190,205,205,.16)'), g.fillRect(w * 0.36, h * 0.24, w * 0.14, h * 0.66); };
const icons = (g, w, h) => { ground(g, w, h, '#26282a'); for (let k = 0; k < 4; k++) { const y = h * (0.02 + 0.245 * k); (g.fillStyle = '#e4e3de'), g.fillRect(3, y, w - 6, h * 0.225), (g.fillStyle = k ? '#33363a' : '#b8322c'), g.beginPath(), g.ellipse(w / 2, y + h * 0.11, w * 0.26, h * (0.04 + 0.02 * (k % 2)), 0.4 * k, 0, 7), g.fill(); } };
const roller = (g, w, h) => { ground(g, w, h, '#cfc3a6'), (g.fillStyle = '#4d3a30'), g.fillRect(7, 7, w - 14, h - 7), (g.fillStyle = '#382a23'); for (let y = 12; y < h; y += 7) g.fillRect(7, y, w - 14, 2); };
const poster = (g, w, h) => { ground(g, w, h, '#d8d0da'), (g.fillStyle = '#6b3f86'), g.fillRect(3, 3, w - 6, h * 0.62), strokes(g, 8, 12, w - 14, 10, '#e6dcea', 4), strokes(g, 8, 32, w - 14, 10, '#e6dcea', 6), strokes(g, 6, h * 0.76, w - 12, 8, '#6b3f86', 7); };

const OCHRE = 0xdfc998, SLAB = 0xc9c2b2, GREEN = 0x1f6e5a, MARBLE = 0xb4aa98, BLUE = 0x7f929f;
const FH = 2.9, GF = 5.1, floor = (k) => GF + FH * (k - 1), under = (k) => floor(k + 1) - 0.32;
const garageHouse = {
  name: 'panormou-h7 garage', at: AT, seed: 1197, levels: 6, gf: GF, fh: FH, back: 0, first: 1, sun: true, paint: OCHRE, slab: [0.25, SLAB], worn: 0.15,
  flats: { rail: 'bars', iron: 0x3a302a, cloth: false },
  ring: [[-21.9, 3.7, 1], [-12.95, -3.3, 1], [0.15, -0.2, 1], [-3.5, 13.9, 0], [-10.7, 9.4, 0], [-13.9, 11.1, 0]],
  frames: { B: { wall: 0 }, S: { wall: 1 }, P: { wall: 2 } },
  storeys: { 0: [[3.3, 'flats'], [5.8, 'blind'], [10.8, 'flats'], [11.36, 'blind']], 1: [[3.9, 'blind'], [8.7, 'flats'], [13.46, 'flats']], 2: [[6.6, 'flats'], [13.7, 'flats'], [14.56, 'blind']] },
  plain: [['P', 0, 5.05, -0.8, GF, 0, MARBLE], ['P', 5.05, 8.2, -0.8, GF, 0, BLUE], ['P', 8.2, null, -0.8, GF, 0, 0x9c8a74], ['S', 0, null, -0.8, GF, 0, 0xa8977d], ['B', 0, null, -0.8, GF, 0, OCHRE]],
  panes: [
    ['P', 0.1, 1.8, 0.1, 3.3, 0.05, BIG, SMALL], ['P', 0.1, 1.8, 3.45, 4.7, 0.05, BIG, SMALL], ['P', 5.4, 7.75, 0.1, 2.85, 0.05, BIG, OFFICE, 2],
  ],
  boxes: [
    ['P', -0.02, 16.1, 4.82, 5.08, 0, 1.6, SLAB], ['S', 0, 13.4, 4.83, 5.07, 0, 1.58, SLAB],
    ['P', 2.2, 3.0, -0.8, 3.75, 0, 0.12, 0xc4bcab], ['P', 4.5, 5.0, -0.8, 3.75, 0, 0.12, 0xc4bcab], ['P', 3.0, 4.5, 3.35, 3.75, 0, 0.12, 0xc4bcab], ['P', 2.3, 4.95, 4.08, 4.76, 0, 0.05, 0xd3c6a4],
    ['P', 7.15, 8, 4, 4.6, 0, 0.4, 0xd8d6cf], ['P', 13.95, 14.54, -0.8, 3.2, 0, 0.08, MARBLE],
    ['S', 0.02, 0.55, -0.8, 3.2, 0, 0.08, MARBLE], ['S', 5, 5.65, -0.8, 3.2, 0, 0.12, MARBLE], ['S', 9.35, 10.05, -0.8, 3.2, 0, 0.12, MARBLE], ['S', 13.1, 13.44, -0.8, 3.2, 0, 0.08, MARBLE],
    ['S', 3.72, 3.84, 5.1, 19.5, 0, 0.12, 0xb9ae92], ['B', 0.1, 0.22, -0.8, 19.5, 0, 0.12, 0x4e5450], ['B', 0.45, 1.2, 1.1, 1.75, 0, 0.18, 0xb9b3a2],
  ],
  cloths: [
    ['P', 6.8, 13.4, under(1), 1.3, 2.1, GREEN], ['P', 0.3, 6.4, under(1), 1.3, 0.4, 0x9a9a4e], ['P', 0.3, 6.4, under(2), 1.3, 2.1, GREEN], ['P', 6.8, 13.4, under(2), 1.3, 2.1, 0x237561], ['P', 6.8, 13.4, under(3), 1.7, 0.8, GREEN], ['P', 0.3, 6.4, under(4), 1.6, 0.7, 0x2a7c62], ['P', 6.8, 13.4, under(4), 1.3, 2.1, GREEN], ['P', 0.3, 13.4, under(5), 1.6, 0.5, GREEN],
    ['S', 4.1, 9.2, under(1), 1.3, 2.1, GREEN], ['S', 4.1, 8.6, under(2), 1.3, 2.1, GREEN], ['S', 8.9, 13.2, under(2), 1.3, 2.1, 0x4f8a72], ['S', 8.9, 13.2, under(4), 1.3, 2.1, GREEN],
    ['B', 0.3, 3.2, under(2), 1.3, 2.1, GREEN], ['B', 6, 10.7, under(2), 1.3, 2.1, GREEN],
  ],
  boards: [
    ['P', 8.2, 14.55, 3.2, 4.65, 0.16, 'panormou-h7 front', 0.08], ['S', 0, 3.25, 3.2, 4.65, 0.16, 'panormou-h7 left', 0.08], ['S', 3.25, 9.45, 3.2, 4.65, 0.16, 'panormou-h7 middle', 0.08], ['S', 9.45, 13, 3.2, 4.65, 0.16, 'panormou-h7 right', 0.08],
    ['P', 8.25, 11.05, 0, 3.2, 0.06, 'panormou-h7 grille'], ['P', 11.6, 13.95, 0, 3.2, 0.06, 'panormou-h7 garage', 0.15], ['P', 11.1, 11.55, 0.05, 2.35, 0.1, 'panormou-h7 michelin'], ['S', 0.06, 0.5, 0.05, 2.35, 0.1, 'panormou-h7 michelin'],
    ['S', 0.55, 5, 0, 3.2, 0.06, 'panormou-h7 grille'], ['S', 5.65, 9.35, 0, 3.2, 0.06, 'panormou-h7 grille'], ['S', 10.05, 13.1, 0, 3.2, 0.06, 'panormou-h7 grille'],
    ['P', 5.2, 8.1, 2.95, 3.8, 0.12, 'panormou-h7 blue', 0.15], ['P', 3, 4.5, 0, 3.35, 0.05, 'panormou-h7 entrance'], ['P', 1.84, 2.16, 0.4, 2.9, 0.08, 'panormou-h7 icons'],
    ...[1, 2, 3, 4, 5].flatMap((k) => [['S', 1.6, 3.3, floor(k) + 0.9, floor(k) + 2.35, 0.05, 'panormou-h7 blind'], ['B', 3.85, 5.3, floor(k) + 0.9, floor(k) + 2.35, 0.05, 'panormou-h7 blind']]),
    ['S', 5.05, 5.6, 1.5, 2.45, 0.15, 'panormou-h7 poster'], ['S', 9.42, 9.97, 1.5, 2.45, 0.15, 'panormou-h7 poster'],
    ['B', 1.75, 2.55, 2.75, 3.75, 0.05, 'panormou-h7 roller'], ['B', 3.75, 4.85, 1.1, 3.7, 0.05, 'panormou-h7 roller'], ['B', 6.2, 7.3, 1.1, 3.7, 0.05, 'panormou-h7 roller'], ['B', 8.75, 9.8, 1.1, 3.7, 0.05, 'panormou-h7 roller'],
  ],
  rails: [['B', 3.6, 5, 1.1, 0.85, 0.25, 'bars', 0x3a302a], ['B', 6.05, 7.45, 1.1, 0.85, 0.25, 'bars', 0x3a302a], ['B', 8.6, 9.95, 1.1, 0.85, 0.25, 'bars', 0x3a302a]],
  pictures: {
    'panormou-h7 front': [635, 145, front], 'panormou-h7 left': [325, 145, left], 'panormou-h7 middle': [620, 145, middle], 'panormou-h7 right': [355, 145, right], 'panormou-h7 grille': [370, 300, grille], 'panormou-h7 garage': [235, 320, garage],
    'panormou-h7 michelin': [50, 250, michelin], 'panormou-h7 blue': [320, 94, blueSign], 'panormou-h7 entrance': [150, 335, entrance], 'panormou-h7 icons': [40, 300, icons], 'panormou-h7 roller': [100, 230, roller], 'panormou-h7 blind': [120, 102, roller], 'panormou-h7 poster': [55, 95, poster],
  },
  glows: [['P', 12.7, 1.2, 2.6, 2.4, 1.8, 1], ['P', 6.6, 1.2, 2.6, 2.4, 1.8, 1]],
  // Each of the two trunks was seen from two places; on the middle strip the photos show lamps and no trees.
  street: [
    ['clear', 'P', 3.6, 1.2, 1.5, 'tree'], ['clear', 'P', 13.1, 1.2, 1.5, 'tree'], ['clear', 'P', 3.4, 11.4, 1.5, 'tree'], ['clear', 'P', 13.1, 11.3, 1.5, 'tree'],
    ['mulberry', 'P', 2, 2.3, 1], ['orange', 'P', 6.6, 2.4, 0.9], ['cabinet', 'P', 3.1, 2.3],
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '26_21': { 1197: garageHouse } };
