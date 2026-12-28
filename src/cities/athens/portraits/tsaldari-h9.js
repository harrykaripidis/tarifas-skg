// Παναγή Τσαλδάρη, the house with the mural over the car park. Mapillary 112282908131125, 187829236902733, 975295996519459, 445875920674442, 364577852381674 (April 2022).
// The map has 8 storeys on a square plot. The photographs, crossed from two places each, show 4 storeys, a front 2.3 m narrower than the map's, and a lower wing at the back.
import { BIG, DOOR, OFFICE, SMALL, ground } from './draw.js';

const AT = [-950, -792];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

const PX = 36; // the mural is drawn in the pixels of the straightened photograph, 36 to the metre, so that every tile of the wall takes its own part of one drawing
const poly = (g, col, ...p) => { (g.fillStyle = col), g.beginPath(); for (let k = 0; k < p.length; k += 2) g.lineTo(p[k], p[k + 1]); g.closePath(), g.fill(); };
const line = (g, col, wide, ...p) => { (g.strokeStyle = col), (g.lineWidth = wide), g.beginPath(); for (let k = 0; k < p.length; k += 2) g.lineTo(p[k], p[k + 1]); g.stroke(); };
function mural(g) {
  const DARK = '#5d5856', MID = '#8a8582', PALE = '#b9b5b2', INK = '#8f8b89';
  ground(g, 900, 900, '#e8e5e4');
  poly(g, '#d3d0ce', 70, 520, 215, 440, 285, 470, 340, 480, 495, 478, 500, 560, 712, 660, 712, 850, 60, 850);
  // shoulders, sleeve and vest on the left
  line(g, INK, 1.5, 75, 440, 130, 405, 215, 375, 236, 350), line(g, INK, 1.5, 180, 420, 215, 500, 205, 560), line(g, INK, 1.5, 250, 410, 262, 480, 240, 560), line(g, INK, 1.5, 335, 390, 400, 420, 480, 480);
  poly(g, PALE, 65, 440, 120, 415, 160, 440, 205, 520, 200, 560, 150, 540, 60, 515), poly(g, DARK, 52, 455, 100, 470, 155, 472, 150, 505, 110, 530, 64, 514), poly(g, MID, 100, 440, 140, 430, 155, 470, 105, 470);
  poly(g, PALE, 75, 545, 190, 560, 216, 640, 215, 700, 180, 742, 120, 745, 85, 690), poly(g, MID, 80, 560, 100, 640, 140, 690, 170, 742, 110, 735, 85, 680), poly(g, '#4d4849', 92, 568, 165, 578, 172, 628, 140, 675, 100, 630), poly(g, MID, 175, 600, 212, 640, 200, 715, 165, 690);
  // jacket in the middle
  poly(g, PALE, 345, 485, 405, 490, 470, 482, 495, 540, 470, 640, 480, 750, 430, 750, 385, 600), poly(g, MID, 440, 500, 470, 520, 462, 590, 440, 600), poly(g, MID, 395, 610, 440, 640, 470, 745, 438, 748), poly(g, PALE, 225, 700, 310, 610, 350, 750, 240, 750), poly(g, MID, 290, 655, 325, 640, 345, 745, 300, 740);
  // head
  poly(g, DARK, 212, 300, 210, 245, 228, 200, 262, 176, 300, 172, 326, 195, 331, 235, 312, 205, 280, 196, 246, 210, 232, 250, 236, 300, 226, 318), poly(g, MID, 232, 215, 262, 186, 296, 184, 300, 196, 262, 200);
  poly(g, PALE, 214, 290, 230, 295, 232, 318, 218, 316), poly(g, MID, 234, 300, 262, 322, 300, 326, 346, 300, 340, 345, 312, 372, 282, 376, 240, 345), poly(g, '#736e6b', 240, 318, 262, 330, 268, 362, 246, 348), poly(g, '#736e6b', 300, 340, 342, 322, 338, 346, 312, 371, 290, 374), poly(g, '#a5a09d', 268, 326, 300, 328, 292, 344, 272, 342);
  (g.fillStyle = '#f0eeed'), g.beginPath(), g.ellipse(289, 256, 47, 60, -0.15, 0, 7), g.fill();
  line(g, INK, 1.3, 252, 218, 268, 232, 262, 254, 280, 270, 274, 300, 290, 316), line(g, INK, 1.3, 300, 200, 292, 222, 308, 236, 300, 262, 318, 280, 312, 306), line(g, INK, 1.3, 244, 262, 258, 276, 252, 296, 270, 310), line(g, INK, 1.3, 270, 206, 282, 226, 276, 246, 292, 252), line(g, INK, 1.3, 326, 226, 318, 246, 332, 262);
  // collar and tie
  poly(g, '#f3f1f0', 236, 350, 285, 385, 262, 420, 228, 378), poly(g, '#f3f1f0', 338, 350, 322, 388, 345, 420, 356, 385), line(g, INK, 1.5, 236, 350, 285, 385, 262, 420, 228, 378), line(g, INK, 1.5, 338, 350, 322, 388, 345, 420, 356, 385);
  poly(g, DARK, 280, 386, 324, 385, 332, 424, 375, 590, 437, 750, 360, 750, 308, 600, 288, 480, 298, 432), poly(g, MID, 298, 432, 332, 424, 342, 462, 318, 482, 300, 462), poly(g, MID, 294, 520, 330, 500, 352, 545, 312, 560), poly(g, '#747070', 350, 640, 400, 640, 418, 690, 362, 700), poly(g, PALE, 300, 445, 316, 440, 312, 458);
  // fist and forearm on the right
  poly(g, PALE, 478, 640, 520, 600, 570, 560, 640, 556, 672, 630, 650, 692, 590, 716, 540, 737, 490, 716), poly(g, MID, 575, 560, 640, 556, 672, 630, 655, 672, 575, 640), poly(g, DARK, 610, 590, 650, 585, 670, 632, 612, 640), poly(g, MID, 484, 672, 560, 700, 630, 690, 590, 716, 540, 737, 492, 716);
  poly(g, MID, 568, 510, 580, 484, 612, 474, 645, 486, 652, 520, 632, 558, 590, 568, 566, 546), poly(g, '#dcd9d7', 574, 540, 596, 528, 606, 545, 588, 562); for (let k = 0; k < 3; k++) line(g, '#4d4849', 2.5, 584 + 15 * k, 484 - 2 * k, 598 + 14 * k, 508, 592 + 14 * k, 530);
  // the notes with eyes on them
  poly(g, MID, 35, 255, 100, 290, 165, 324, 110, 322, 74, 306, 58, 335, 38, 292), poly(g, '#dedbd9', 44, 272, 66, 284, 56, 318), poly(g, '#dedbd9', 104, 299, 146, 319, 112, 317), poly(g, '#332f30', 50, 283, 62, 287, 57, 304), poly(g, '#332f30', 116, 304, 132, 313, 116, 314);
  poly(g, PALE, 500, 188, 606, 200, 590, 236, 526, 232), poly(g, DARK, 508, 192, 590, 200, 560, 212, 530, 222), poly(g, '#332f30', 540, 204, 566, 204, 560, 222, 543, 222);
  poly(g, MID, 555, 370, 600, 342, 632, 346, 630, 370), poly(g, '#dedbd9', 582, 362, 606, 349, 622, 364);
  // light shaft: sunk in reality, here its shade is painted
  poly(g, '#8d8b8c', 390, 200, 428, 200, 428, 473, 390, 473), poly(g, '#c3bfc2', 428, 200, 505, 200, 505, 473, 428, 473); for (const x of [397, 408, 417]) line(g, '#d5d3d2', 4, x, 200, x, 473), line(g, '#5f5d5e', 1.5, x + 3, 200, x + 3, 473);
  const f = dice(77); // the mural is a collage of torn greys: without them its figures look like cut paper
  for (let k = 0; k < 330; k++) { const x = 70 + 590 * f(), y = 480 + 265 * f(), a = 5 + 15 * f(); poly(g, f() < 0.5 ? 'rgba(255,252,250,.16)' : 'rgba(60,54,54,.13)', x, y, x + a * 1.6 * f(), y + a * 0.5, x + a, y + a * 1.8, x - a * 0.4, y + a * 1.2 * f()); }
  for (let k = 0; k < 40; k++) { const y = 390 + 340 * f(), x = 285 + (y - 390) * 0.28 + 40 * f(), a = 5 + 11 * f(); poly(g, f() < 0.5 ? 'rgba(255,252,250,.14)' : 'rgba(40,36,36,.2)', x, y, x + a * 1.4, y + a * 0.6, x + a * 0.7, y + a * 1.9); }
  // the blue bird and the white stroke lie over all the rest
  poly(g, '#7db9cd', 218, 640, 226, 605, 250, 578, 290, 568, 335, 577, 358, 586, 412, 600, 352, 606, 320, 634, 290, 640, 262, 670, 238, 704, 217, 706), poly(g, '#5d9cb8', 246, 655, 258, 650, 258, 684, 246, 698);
  poly(g, '#f4f2f1', 62, 516, 380, 596, 712, 676, 712, 690, 380, 607, 62, 524);
  const r = dice(23); for (let k = 0; k < 46; k++) { let x = 80 + 600 * r(), y = 490 + 240 * r(); const p = [x, y]; for (let n = 0; n < 4; n++) p.push((x += 26 * (r() - 0.5)), (y += 12 + 14 * r())); line(g, 'rgba(80,75,74,.38)', 1.1, ...p); }
  for (let k = 0; k < 5; k++) line(g, '#8c8886', 3, 632 + 9 * k, 428, 636 + 9 * k, 440); line(g, '#4a4a4c', 4, 346, 515, 346, 575), line(g, '#4a4a4c', 4, 572, 684, 572, 740);
}
const LOOK = 40; // pixels to the metre of the tiles
const TILES = { a: [0, 9.85, 0, 16.9], b: [4, 9.85, 16.9, 18.2], c: [9.85, 16.2, 0, 16.15], d: [13.05, 16.2, 16.15, 17.9], e: [16.2, 18.8, 0, 11.5] };
const tile = ([u0, u1, y0, y1]) => [Math.round((u1 - u0) * LOOK), Math.round((y1 - y0) * LOOK), (g) => { g.save(), g.scale(LOOK / PX, LOOK / PX), g.translate(-35 - PX * u0, -PX * (23 - y1)), mural(g), g.restore(); }];

function scrawl(g, w, h) { // tags that nobody can read, on the colour of the wall
  ground(g, w, h, '#7f7467'); const r = dice(9); g.lineJoin = g.lineCap = 'round';
  const curl = (x, y, a, b) => { g.beginPath(), g.moveTo(x, y + b); for (let n = 0; n < 3; n++) g.bezierCurveTo(x + a * r(), y + b * (r() - 0.2), x + a * r(), y + b * r() * 1.2, x + a * (0.2 + 0.8 * r()), y + b * r()); };
  for (let k = 0; k < 6; k++) { curl(w * (0.03 + 0.155 * k), h * 0.1, w * 0.13, h * 0.36); for (const [col, wide] of [['#a03a40', 24], ['#cfc6c1', 16], ['#a03a40', 3]]) (g.strokeStyle = col), (g.lineWidth = wide), g.stroke(); }
  for (let k = 0; k < 12; k++) curl(w * (0.02 + 0.08 * k), h * 0.62, w * 0.08, h * 0.3), (g.strokeStyle = k % 4 ? '#2c2829' : '#8f3a40'), (g.lineWidth = 3), g.stroke();
}
function stones(g, w, h) {
  ground(g, w, h, '#77706a'); const r = dice(31), m = w / 6.4;
  for (let y = 0; y < h; y += 17) for (let x = -20 * r(); x < w; x += 34) (g.fillStyle = ['#8b837a', '#6c655f', '#958b7f', '#7d756c'][(4 * r()) | 0]), g.fillRect(x, y, 32, 15);
  for (const c of [1.3, 3.5]) { // two dark arches with pale brick in them
    const arch = (a, top) => { g.beginPath(), g.moveTo((c - a) * m, h), g.lineTo((c - a) * m, h * 0.5), g.quadraticCurveTo((c - a) * m, top, c * m, top), g.quadraticCurveTo((c + a) * m, top, (c + a) * m, h * 0.5), g.lineTo((c + a) * m, h), g.fill(); };
    (g.fillStyle = '#292425'), arch(1.06, h * 0.05), (g.fillStyle = '#9a8f88'), arch(0.8, h * 0.17);
    for (let y = h * 0.36; y < h * 0.82; y += 15) line(g, '#8f5450', 2, (c - 0.6) * m, y, (c - 0.3) * m, y + 5 * r(), c * m, y - 4 * r(), (c + 0.55) * m, y + 3);
  }
  for (let k = 0; k < 5; k++) line(g, '#262223', 5, w * 0.78 + 22 * k, h * (0.4 + 0.3 * r()), w * 0.79 + 26 * k, h * 0.85, w * 0.8 + 24 * k, h * 0.55);
}
function letters(g, w, h) { // bronze letters over the door, too small in the photographs to be read
  ground(g, w, h, '#a3978a'); const r = dice(5); (g.fillStyle = '#4e4035');
  for (const [y, a, z] of [[0.1, 0.04, 0.96], [0.42, 0.34, 0.66], [0.72, 0.25, 0.75]]) for (let x = a; x < z; x += 0.034) if (r() > 0.12) g.fillRect(w * x, h * y, w * 0.007, h * 0.18), g.fillRect(w * x, h * (y + 0.16 * r()), w * 0.02, h * 0.045);
}
function plaque(g, w, h) { ground(g, w, h, '#d9dcd8'); (g.fillStyle = '#b5303a'), g.fillRect(w * 0.05, h * 0.2, w * 0.07, h * 0.25), (g.fillStyle = '#2f7a62'), g.fillRect(w * 0.14, h * 0.5, w * 0.07, h * 0.25), (g.fillStyle = '#59706c'); for (const y of [0.24, 0.48, 0.7]) g.fillRect(w * 0.32, h * y, w * 0.58, h * 0.09); }

const CLAY = 0xa99b88, EDGE = 0x9a8d7c, WHITE = 0xe8e5e4, MARBLE = 0xb8b0a4;
const BAYS = [[3.4, 5], [6.1, 7.6], [8.8, 10.3], [11.4, 12.9]], SILLS = [[6.2, 8.1], [10.15, 11.85], [13.55, 15]];
const ridge = (u) => (u < 8.6 ? 17 + ((u - 0.4) / 8.2) * 3 : 19.85);
const house = {
  name: 'tsaldari-h9 mural', at: AT, seed: 28939, levels: 4, gf: 5.2, fh: 3.65, back: 0, first: 9, paint: CLAY, slab: [0.2, EDGE], worn: { F: 0.4 },
  ring: [[-4.41, -18.31, 2], [3.21, -4.14, 1], [-11.08, 3.57, 1], [-18.7, -10.6, 0]],
  frames: { M: { wall: 1 }, F: { wall: 2 } },
  storeys: { 1: [[16.24, 'blind', { tint: WHITE }]], 2: [[16.1, 'blind']] },
  plain: [['M', 0, null, -0.8, 5.2, 0, WHITE], ['F', 0, null, -0.8, 5.2, 0, 0x9c8f7f, 0.5]],
  panes: [
    ...SILLS.flatMap(([a, z], k) => BAYS.map(([l, r]) => ['F', l, r, a, z, 0.04, BIG, OFFICE, 2, k + 1])),
    ['F', 2.8, 4.8, 2, 4.3, 0.04, BIG, SMALL, 2], ['F', 11.7, 13.2, 2, 4.2, 0.04, BIG, SMALL, 2], ['F', 7.9, 9.5, 0, 2.55, 0.05, DOOR], ['F', 14.65, 15.55, 0, 3.4, 0.05, DOOR],
  ],
  boxes: [
    ...SILLS.flatMap(([a, z]) => [['F', 2.7, 13.8, z + 0.42, z + 0.72, 0, 0.65, EDGE], ['F', 3.2, 13.2, a - 0.16, a, 0, 0.2, EDGE], ...[[5, 6.1], [7.6, 8.8], [10.3, 11.4]].map(([l, r]) => ['F', l + 0.12, r - 0.12, a, z + 0.42, 0, 0.14, CLAY])]),
    ['F', 0, 16.1, 16.1, 16.9, -0.4, 0, CLAY],
    ['F', 2.6, 6, 4.5, 4.7, 0, 0.35, EDGE], ['F', 6, 11.3, 4.45, 4.8, 0, 1.1, MARBLE], ['F', 7, 7.7, -0.8, 4.45, 0, 0.5, MARBLE], ['F', 9.75, 10.45, -0.8, 4.45, 0, 0.5, MARBLE], ['F', 7.7, 9.75, 3.45, 4.45, 0, 0.4, 0xa3978a],
    ['F', 13.8, 16.1, 4.4, 4.7, 0, 1.1, MARBLE], ['F', 14, 14.5, -0.8, 4.4, 0, 0.5, MARBLE], ['F', 15.65, 16.08, -0.8, 4.4, 0, 0.5, MARBLE], ['F', 14.5, 15.65, 3.5, 4.4, 0, 0.3, 0xa3978a],
    ['F', 3.4, 4.8, 0.2, 0.8, 0, 0.03, 0x2b2826], ['F', 11.8, 13.3, 0.2, 0.9, 0, 0.03, 0x2b2826],
    ...Array.from({ length: 42 }, (_, k) => ['M', 0.4 + 0.225 * k, 0.625 + 0.225 * k, 16.1, ridge(0.5125 + 0.225 * k), -15.6, 0, WHITE]),
    ['M', 13.05, 16.2, 16.1, 17.9, -15.6, 0, WHITE], ['M', 16.2, 18.8, -0.8, 11.5, -15.6, 0, WHITE],
    ['F', 16.12, 19.4, -0.8, 2.75, -0.45, -0.05, 0x77706a], ['F', 19.4, 22.5, -0.8, 2.4, -0.45, -0.05, 0x77706a],
  ],
  rails: [['M', 16.3, 18.6, 11.5, 1, -0.1, 'bars', 0x3a4048], ['F', 11.75, 13.15, 2, 2.2, 0.12, 'bars', 0x2e2b29], ['F', 0.3, 1.7, -0.1, 0.9, 2.9, 'bars', 0x9b9a94], ['F', 3.6, 6.8, -0.1, 0.9, 2.9, 'bars', 0x9b9a94], ['F', 10.6, 13.6, -0.1, 0.9, 2.9, 'bars', 0x9b9a94], ['F', 17, 20, -0.1, 0.9, 2.9, 'bars', 0x9b9a94]],
  boards: [
    ...Object.entries(TILES).map(([k, [a, z, y0, y1]]) => ['M', a, z, y0, y1, 0.04, `mural-${k}`]),
    ['F', 0.5, 6.7, 0.9, 1.95, 0.03, 'scrawl'], ['F', 7.75, 9.7, 3.5, 4.35, 0.43, 'letters'], ['F', 7.75, 9.7, 2.6, 3.4, 0.3, 'plaque'],
    ['F', 16.14, 22.48, 0, 2.38, -0.02, 'stones'],
  ],
  pictures: { ...Object.fromEntries(Object.entries(TILES).map(([k, t]) => [`mural-${k}`, tile(t)])), scrawl: [620, 105, scrawl], letters: [240, 104, letters], plaque: [200, 82, plaque], stones: [640, 240, stones] },
  street: [['orange', 'F', 2.5, 2.4]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '14_23': { 28939: house } };
