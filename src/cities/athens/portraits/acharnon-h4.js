// Αχαρνών, the house beside the corner with the greengrocer. Measured on Mapillary 1034902360764868, 533015728286013 and 377841780609364 (February 2022).
// The note for this number spoke of a bare tower over a greengrocer: the photographs have those on the plots 14459 and 14458, and on this one a white house of two storeys.
// The three cameras agree only if the front is 12.6 m from them, not 8.7 as the map has it: all measures are taken with that.
import { WINDOW, ground, says } from './draw.js';

const AT = [-377, -5374];
const RED = '#a3141c';
const glass = (g, x, y, w, h, a = '#2c3335', b = '#0f1213') => { const f = g.createLinearGradient(x, y, x + w * 0.5, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };

function tuning(g, w, h) {
  const m = w / 6.45, X = (u) => (u - 0.25) * m, Y = (y) => h - y * m; ground(g, w, h, '#121214');
  const red = (u0, u1, y1) => { (g.fillStyle = RED), g.fillRect(X(u0), Y(y1), (u1 - u0) * m, y1 * m); };
  red(0.65, 2.35, 2.95), glass(g, X(0.78), Y(2.1), 1.44 * m, 1.95 * m), (g.fillStyle = '#17181a'), g.fillRect(X(0.78), Y(2.85), 1.44 * m, 0.75 * m);
  (g.fillStyle = '#e8ecee'), g.beginPath(), g.ellipse(X(1.5), Y(2.5), 0.62 * m, 0.33 * m, 0, 0, 7), g.fill(), (g.strokeStyle = '#3d6f9c'), (g.lineWidth = 3), g.stroke();
  says(g, 'TOPGEAR', X(1.5), Y(2.5), 1.05 * m, 'plain', 0.24 * m, '#245a8a', 800);
  red(3.55, 6.3, 2.95), glass(g, X(3.7), Y(2.2), 2.45 * m, 2.1 * m);
  (g.fillStyle = RED), g.fillRect(X(3.7), Y(1.12), 2.45 * m, 0.1 * m), g.fillRect(X(4.9), Y(2.2), 0.06 * m, 2.1 * m);
  (g.fillStyle = '#4a4b4e'), g.fillRect(X(3.6), Y(2.92), 2.65 * m, 0.6 * m), (g.fillStyle = '#d9dadc'), g.fillRect(X(3.7), Y(2.82), 0.28 * m, 0.4 * m);
  says(g, 'THE SOUL OF A SUPERCAR', X(5.1), Y(2.62), 2.1 * m, 'slab', 0.2 * m, '#e4e4e4');
  (g.fillStyle = '#d6d6d6'); for (let k = 0; k < 4; k++) g.fillRect(X(2.5), Y(2.8 - 0.14 * k), [0.45, 0.85, 0.75, 0.6][k] * m, 0.07 * m);
  for (let k = 0; k < 11; k++) (g.fillStyle = k > 8 ? RED : '#8d8d8f'), g.fillRect(X(2.5), Y(2.1 - 0.12 * k), (0.45 + 0.08 * ((k * 5) % 6)) * m, 0.04 * m);
  (g.fillStyle = '#c9c9c9'), g.fillRect(X(2.75), Y(0.65), 0.35 * m, 0.35 * m);
  (g.strokeStyle = '#cf2a2c'), (g.lineWidth = 0.09 * m), g.beginPath(), g.arc(X(2.05), Y(3.42), 0.24 * m, 0, 7), g.stroke(), g.beginPath(), g.moveTo(X(1.86), Y(3.5)), g.quadraticCurveTo(X(1.9), Y(3.85), X(2.12), Y(3.95)), g.stroke();
  g.save(), g.transform(1, 0, -0.25, 1, X(3.35), Y(3.45)), says(g, 'tuning', 0, 0, 1.6 * m, 'plain', 0.52 * m, '#dcdcde', 800), g.restore();
  // the end of the name cannot be read in any photograph
  (g.fillStyle = '#b3242a'), g.beginPath(), g.moveTo(X(4.2), Y(3.28)), g.lineTo(X(4.32), Y(3.62)), g.lineTo(X(5.4), Y(3.62)), g.lineTo(X(5.05), Y(3.28)), g.fill();
  (g.fillStyle = '#8f9092'), g.fillRect(X(2.6), Y(3.18), 2.4 * m, 0.03 * m);
}

function papered(g, w, h) {
  const m = w / 5.05, X = (u) => (u - 9.65) * m, Y = (y) => h - y * m; ground(g, w, h, '#17181a');
  (g.fillStyle = '#8d8e8c'), g.fillRect(X(9.7), Y(3.9), 2.8 * m, 3.9 * m), g.fillRect(X(12.9), Y(3.9), 1.7 * m, 3.9 * m);
  glass(g, X(9.78), Y(3.82), 1.28 * m, 1.35 * m, '#4a4f50', '#25292b'), glass(g, X(11.14), Y(3.82), 1.28 * m, 1.35 * m, '#4a4f50', '#25292b'), glass(g, X(12.98), Y(3.82), 1.54 * m, 1.4 * m, '#4a4f50', '#25292b');
  (g.fillStyle = '#c3c3bf'), g.fillRect(X(9.7), Y(2.4), 2.8 * m, 2.4 * m);
  for (const u of [9.82, 11.16]) glass(g, X(u), Y(2.27), 1.22 * m, 1.95 * m, '#b49f7f', '#9d896b');
  (g.strokeStyle = 'rgba(80,65,45,.35)'), (g.lineWidth = 2), g.beginPath(), g.moveTo(X(10.1), Y(2.2)), g.lineTo(X(10.4), Y(0.4)), g.moveTo(X(11.9), Y(2.2)), g.lineTo(X(11.6), Y(0.4)), g.stroke();
  (g.fillStyle = '#2b3c93'); for (let k = 0; k < 4; k++) g.fillRect(X(10.05 + 0.24 * k), Y(1.95 + 0.04 * (k % 2)), 0.19 * m, 0.17 * m);
  glass(g, X(12.98), Y(2.25), 1.54 * m, 2.2 * m, '#a79a86', '#857a69'), (g.fillStyle = '#c3c0b8'); for (let k = 0; k < 9; k++) g.fillRect(X(13 + 0.185 * k), Y(2.25), 0.045 * m, 2.2 * m);
  g.fillRect(X(12.98), Y(1.2), 1.54 * m, 0.05 * m), (g.fillStyle = '#d8d8d4'), g.fillRect(X(12.6), Y(2), 0.2 * m, 0.25 * m);
}

/** A shutter let down in its white frame. */
const shutter = (g, w, h) => { ground(g, w, h, '#4b352b'); (g.fillStyle = '#35241d'); for (let y = 4; y < h; y += 7) g.fillRect(0, y, w, 2); };
const door = (g, w, h) => { ground(g, w, h, '#74777a'); for (const x of [0.06, 0.3, 0.76]) glass(g, w * x, h * 0.24, w * (x === 0.3 ? 0.4 : 0.18), h * 0.7, '#4b5052', '#24282a'); glass(g, w * 0.06, h * 0.04, w * 0.88, h * 0.16, '#4b5052', '#2a2e30'), (g.fillStyle = '#8f9294'); for (let k = 1; k < 5; k++) g.fillRect(w * (0.3 + 0.08 * k), h * 0.24, 2, h * 0.7); };
const blue = (g, w, h) => { ground(g, w, h, '#2f5f95'); glass(g, w * 0.1, h * 0.05, w * 0.36, h * 0.88, '#b9c2c8', '#66727c'), glass(g, w * 0.55, h * 0.05, w * 0.36, h * 0.88, '#4f5b66', '#29313a'); };
// The balcony is known by its plants, and hedges can only stand on the ground.
const plants = [[3.3, 0.8, 0.5], [4.7, 0.9, 0.7], [5.5, 0.5, 0.45], [8.7, 0.4, 0.35], [10.8, 0.9, 0.95], [11.5, 0.6, 0.6], [13.2, 1.3, 0.8]];

// Hoops against parking: a railing of the game would have pickets.
const hoops = [[1.4, 3.3, 0x96302c], [4.4, 6.3, 0x96302c], [10.8, 12.3, 0xc9c9c4]];

const WHITE = 0xcfccc6, MARBLE = 0x55534f, SLAB = 0x9d9c98, IRON = 0x2b2b2c;
const white = {
  name: 'acharnon-h4 white', at: AT, seed: 14457, levels: 2, gf: 4.5, fh: 3.4, back: 0, first: 1, paint: WHITE, slab: [0.2, SLAB],
  ring: [[-2.8, 9.3, 0], [-7.1, 8, 0], [-9.2, 15, 2], [-20.1, 11.7, 2], [-18.7, 6.7, 0], [-13.5, -9.1, 1], [1.4, -4.4, 2]],
  frames: { N: { wall: 5 }, R: { wall: 6 } },
  storeys: { 2: [[11.36, 'blind']], 3: [[5.19, 'blind']], 5: [[15.62, 'blind']], 6: [[14.34, 'blind']] },
  worn: { N: 0.3, R: 0.5 },
  plain: [['N', 0, null, -0.8, 4.5, 0, MARBLE], ['R', 0, null, -0.8, 4.5, 0, WHITE]],
  panes: [['N', 9.95, 11.1, 4.6, 6.75, 0.05, WINDOW, 0, 1, 1]],
  boxes: [
    ['N', 0.4, 14.9, 4.32, 4.56, 0, 1.3, SLAB], ['N', 0, 15.6, 7.8, 8.02, 0, 1.3, SLAB],
    ['N', 6.8, 8.8, -0.8, 0.24, 0, 1.3, 0xb9b6ae], ['N', 6.8, 8.8, 0.24, 0.48, 0, 0.95, 0xb9b6ae], ['N', 6.8, 8.8, 0.48, 0.72, 0, 0.6, 0xb9b6ae],
    ['N', 2.42, 3, 6.15, 6.65, 0, 0.35, 0xd9d8d2],
    ...plants.map(([u, wide]) => ['N', u, u + wide, 4.56, 4.8, 0.8, 1.05, 0x8a5a42]),
    ...hoops.flatMap(([a, z, col]) => [['N', a, a + 0.06, -0.4, 0.8, 2.67, 2.73, col], ['N', z - 0.06, z, -0.4, 0.8, 2.67, 2.73, col], ['N', a, z, 0.8, 0.86, 2.67, 2.73, col]]),
  ],
  rounds: plants.flatMap(([u, wide, high]) => [[0.15, 1, 0.17, 0x47583a], [0.5, 0.65, 0.21, 0x566844], [0.88, 0.85, 0.15, 0x3f5236]].map(([at, tall, r, col]) => ['N', u + wide * at, 0.92, r, 4.8, 4.8 + high * tall, col])),
  rails: [
    ['N', 0.45, 14.85, 4.56, 0.95, 1.25, 'bars', IRON], ['N', 0.1, 15.5, 8.02, 0.9, 1.2, 'bars', 0x5c625f],
  ],
  boards: [
    ['N', 0.25, 6.7, 0, 4.2, 0.06, 'acharnon-h4 tuning', 0.06], ['N', 9.65, 14.7, 0, 4.1, 0.06, 'acharnon-h4 papered'],
    ['N', 7, 8.4, 0.72, 3.2, 0.05, 'acharnon-h4 door'],
    ['N', 1.3, 2.3, 4.9, 6.75, 0.05, 'acharnon-h4 shutter'], ['N', 4.15, 5.3, 4.58, 6.75, 0.05, 'acharnon-h4 blue'], ['N', 7, 8.15, 4.58, 6.75, 0.05, 'acharnon-h4 shutter'], ['N', 12.8, 13.8, 4.58, 6.75, 0.05, 'acharnon-h4 shutter'],
  ],
  pictures: { 'acharnon-h4 tuning': [690, 449, tuning], 'acharnon-h4 papered': [505, 410, papered], 'acharnon-h4 shutter': [90, 170, shutter], 'acharnon-h4 door': [140, 248, door], 'acharnon-h4 blue': [100, 185, blue] },
  street: [['clear', 'N', 1, 2, 2.5, 'stuff'], ['clear', 'N', 5, 2, 2.5, 'stuff'], ['clear', 'N', 9, 2, 2.5, 'stuff'], ['clear', 'N', 13, 2, 2.5, 'stuff'], ['planter', 'N', 6.35, 0.9], ['planter', 'N', 9.25, 0.9]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_5': { 14457: white } };
