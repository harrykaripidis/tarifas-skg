// Λιοσίων with Νικομηδείας, the ruin alone. Measured on Mapillary 688630245766000, 544034777219122, 519366139588016, 5213889401979137 and 1449619628788657 (all February 2022).
// The paintings are drawn in the pixels of the straightened photographs, so that a place on the wall can be compared with them directly.
import { ground } from './draw.js';

const AT = [-942, -1623];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const blot = (g, r, x, y, a, b, col) => { (g.fillStyle = col), g.beginPath(); for (let k = 0; k < 9; k++) { const t = (k / 9) * 6.283, q = 0.55 + 0.45 * r(); g.lineTo(x + Math.cos(t) * a * q, y + Math.sin(t) * b * q); } g.closePath(), g.fill(); };
const poly = (g, pts, fill, line, thick = 3) => { g.beginPath(); for (let k = 0; k < pts.length; k += 2) g.lineTo(pts[k], pts[k + 1]); g.closePath(); if (fill) (g.fillStyle = fill), g.fill(); if (line) (g.strokeStyle = line), (g.lineWidth = thick), (g.lineJoin = 'round'), g.stroke(); };
const path = (g, pts, col, thick) => { g.beginPath(); for (let k = 0; k < pts.length; k += 2) g.lineTo(pts[k], pts[k + 1]); (g.strokeStyle = col), (g.lineWidth = thick), (g.lineJoin = 'round'), (g.lineCap = 'round'), g.stroke(); };
const disc = (g, x, y, a, b, fill, line, thick = 3) => { g.beginPath(), g.ellipse(x, y, a, b, 0, 0, 7); if (fill) (g.fillStyle = fill), g.fill(); if (line) (g.strokeStyle = line), (g.lineWidth = thick), g.stroke(); };
/** Layers of torn bills on cement. */
const torn = (g, r, x0, y0, x1, y1, n, cols) => {
  g.save(); for (let k = 0; k < n * 3; k++) (g.globalAlpha = 0.25 + 0.4 * r()), blot(g, r, x0 + (x1 - x0) * r(), y0 + (y1 - y0) * r(), 2 + 11 * r() * r() + 3 * r(), 2 + 10 * r(), cols[(r() * cols.length) | 0]); g.restore();
};
/** Dirt over paint and wall alike: without it the colours look new. */
const age = (g, r, x0, y0, x1, y1, n, dark) => {
  (g.fillStyle = `rgba(52,46,38,${dark})`), g.fillRect(x0, y0, x1 - x0, y1 - y0);
  for (let k = 0; k < n; k++) blot(g, r, x0 + (x1 - x0) * r(), y0 + (y1 - y0) * r(), 1 + 4 * r(), 1 + 4 * r(), ['rgba(190,186,174,.4)', 'rgba(48,43,37,.38)', 'rgba(125,117,104,.42)'][k % 3]);
  for (let k = 0; k < n / 14; k++) (g.fillStyle = 'rgba(40,35,29,.12)'), g.fillRect(x0 + (x1 - x0) * r(), y0 + (y1 - y0) * 0.6 * r(), 2 + 5 * r(), (y1 - y0) * (0.1 + 0.3 * r()));
};
const GREYS = ['#a3a29c', '#8b8a85', '#b9b7b0', '#75746f', '#c6c4bd', '#97938a', '#6a6761'];
const BILLS = [...GREYS, '#c6c4bd', '#b9b7b0', '#6f9fae', '#86705a'];
const weeds = (g, r, x0, x1, y, tall) => { for (let x = x0; x < x1; x += 2.5) path(g, [x, y, x + 8 * (r() - 0.5), y - tall * (0.3 + 0.7 * r())], ['#3f4d2a', '#56653a', '#2f3b22'][(r() * 3) | 0], 2.5); };
const scrawl = (g, r, x, y, wide, n, col, thick) => { for (let k = 0; k < n; k++) { const a = x + (wide * k) / n; path(g, [a, y + 8 * r(), a + 6, y - 10 * r(), a + 3, y + 12 * r(), a + 10, y + 4 * r()], col, thick); } };

function liosion(g, w, h) {
  const r = dice(31); g.save(), g.scale(w / 670, h / 396), g.translate(-112, -54);
  ground(g, 800, 460, '#8d8b85'), torn(g, r, 112, 54, 782, 450, 480, GREYS), torn(g, r, 440, 60, 780, 400, 260, BILLS);
  (g.fillStyle = '#7f8086'), g.fillRect(112, 60, 331, 178), torn(g, r, 112, 60, 290, 90, 40, GREYS);
  poly(g, [126, 104, 160, 92, 205, 80, 212, 104, 280, 118, 300, 94, 432, 90, 436, 142, 452, 146, 446, 228, 408, 226, 350, 232, 338, 212, 292, 214, 276, 240, 250, 212, 210, 206, 156, 230, 126, 214, 132, 170], '#33211f', '#e0bd2c', 7);
  path(g, [136, 206, 156, 218, 208, 198], '#b5402c', 10), path(g, [298, 196, 336, 200, 352, 218, 440, 212], '#b5402c', 11);
  poly(g, [132, 116, 152, 110, 172, 146, 172, 100, 197, 94, 200, 180, 180, 188, 154, 154, 156, 198, 132, 194], '#c9c8c8', '#1d1b1c', 3);
  poly(g, [298, 108, 322, 106, 324, 134, 346, 106, 372, 106, 344, 146, 376, 190, 348, 192, 326, 160, 326, 188, 300, 188], '#c9c8c8', '#1d1b1c', 3);
  poly(g, [380, 108, 426, 104, 428, 122, 400, 126, 400, 138, 422, 138, 424, 154, 402, 158, 404, 176, 438, 172, 440, 198, 382, 200], '#c9c8c8', '#1d1b1c', 3);
  disc(g, 193, 142, 11, 18, '#4fa79c', '#173c3a'), disc(g, 279, 140, 10, 20, '#4fa79c', '#173c3a'), disc(g, 236, 150, 38, 44, '#5cb8ab', '#173c3a');
  path(g, [250, 160, 262, 188, 272, 204], '#173c3a', 27), path(g, [250, 160, 262, 188, 272, 204], '#5cb8ab', 20), disc(g, 228, 134, 13, 15, '#ecebe4', '#173c3a'), disc(g, 248, 134, 10, 14, '#ecebe4', '#173c3a'), disc(g, 232, 138, 4, 5, '#111'), disc(g, 250, 138, 3, 5, '#111');
  // the bill of a show: half of its words are torn off, so only what is left of the letters is here
  (g.fillStyle = '#3d8fab'), g.fillRect(330, 70, 94, 20), g.fillRect(436, 114, 80, 26), g.fillRect(462, 182, 200, 25); (g.fillStyle = '#bfc0b8'), g.fillRect(462, 138, 200, 44);
  for (const x of [470, 494, 518, 638]) path(g, [x, 178, x + 9, 144, x + 18, 178], '#2a6f8c', 7); scrawl(g, r, 500, 193, 84, 8, '#e4e0cf', 2.5);
  poly(g, [500, 120, 560, 132, 652, 158, 640, 184, 604, 200, 570, 176, 530, 156], '#97928a', '#6b675f', 2);
  (g.fillStyle = '#7d8ea6'), g.fillRect(666, 80, 90, 126), torn(g, r, 672, 110, 750, 200, 26, ['#a9b4c4', '#5e7ba0', '#93546c', '#c9ccd0', '#4f8ea5']), (g.fillStyle = '#8d4560'), g.fillRect(666, 80, 90, 9), g.fillRect(672, 98, 56, 12);
  (g.fillStyle = '#3f8fae'), g.fillRect(764, 212, 16, 10), g.fillRect(497, 262, 32, 68), torn(g, r, 498, 264, 528, 312, 12, ['#d2d0c8', '#bcbab3']);
  (g.fillStyle = '#37302a'), g.fillRect(646, 66, 14, 384), torn(g, r, 646, 200, 662, 440, 16, ['#7a4c2e', '#2a2521']);
  (g.fillStyle = 'rgba(40,38,34,.7)'), g.fillRect(112, 238, 670, 4), torn(g, r, 470, 214, 645, 256, 26, ['#c4c1b8', '#a5a198', '#7d796f']);
  (g.fillStyle = '#8f8069'), g.fillRect(312, 246, 178, 204), torn(g, r, 316, 250, 486, 440, 60, ['#9c8a70', '#83745f', '#a7977d', '#75685a']); (g.strokeStyle = '#6d6151'), (g.lineWidth = 1.5); for (let y = 262; y < 440; y += 22) path(g, [314, y, 354, y], '#6d6151', 1.5), path(g, [432, y, 488, y], '#6d6151', 1.5);
  (g.fillStyle = '#5d5b57'), g.fillRect(357, 248, 72, 202), (g.fillStyle = '#403e3b'), g.fillRect(357, 248, 3, 202), g.fillRect(392, 248, 2, 202), g.fillRect(426, 248, 3, 202);
  scrawl(g, r, 382, 300, 34, 4, '#2c2a29', 3), scrawl(g, r, 380, 340, 36, 4, '#2c2a29', 3), scrawl(g, r, 372, 374, 34, 4, '#2c2a29', 3), scrawl(g, r, 366, 310, 8, 1, '#c9c8c2', 3); for (const y of [272, 288, 304]) scrawl(g, r, 442, y, 38, 5, '#1f1b1a', 2.5);
  poly(g, [262, 242, 306, 242, 304, 396, 246, 420], '#5b5148'), poly(g, [112, 246, 268, 246, 244, 432, 112, 432], '#8a8a87'), torn(g, r, 116, 254, 248, 424, 34, ['#a4a4a0', '#868683', '#b4b3ae']), path(g, [268, 246, 244, 432], '#3b3733', 4);
  path(g, [492, 262, 486, 420], '#2f2b27', 4), path(g, [584, 330, 576, 425], '#2f2b27', 6);
  (g.fillStyle = '#2f2722'), g.fillRect(285, 54, 380, 9), (g.fillStyle = 'rgba(38,34,30,.45)'), g.fillRect(112, 432, 670, 18), age(g, r, 112, 54, 782, 450, 1500, 0.16), weeds(g, r, 112, 780, 450, 16), weeds(g, r, 610, 780, 450, 52), g.restore();
}

/** Both halves of the wall on the side street are cut out of one painting. */
const side = (from) => (g, w, h) => {
  const r = dice(77); g.save(), g.scale(w / 595, h / 352), g.translate(-from, -48); ground(g, 1400, 460, '#8c8a85'), torn(g, r, 160, 48, 1350, 400, 820, GREYS), torn(g, r, 160, 60, 600, 400, 230, BILLS);
  (g.fillStyle = '#1f2331'), g.fillRect(332, 48, 1018, 166); torn(g, r, 340, 48, 600, 74, 16, ['#2a3045', '#171a25', '#343a4c']);
  const PALE = '#93a2ab', INK = '#11141c', BLUE = '#4d8fb4';
  disc(g, 380, 118, 27, 36, '#6fb0cc', '#235a7c'); for (let k = 0; k < 4; k++) path(g, [356 + 4 * k, 98 + 14 * k, 402, 92 + 15 * k], '#235a7c', 2);
  (g.fillStyle = '#7fa9bd'), g.fillRect(378, 160, 34, 50), disc(g, 394, 158, 24, 9, '#b5c7cd', INK); for (let k = 0; k < 3; k++) path(g, [384 + 9 * k, 170, 384 + 9 * k, 206], INK, 2);
  disc(g, 428, 90, 38, 13, '#b9c6ca', INK), (g.fillStyle = '#b9c6ca'), g.fillRect(408, 100, 46, 78); for (let k = 0; k < 4; k++) path(g, [410 + 14 * k, 112, 410 + 14 * k, 176], INK, 3);
  poly(g, [464, 108, 560, 178, 556, 212, 440, 212, 464, 170], PALE, INK); for (let k = 0; k < 5; k++) poly(g, [464 + 18 * k, 118 + 14 * k, 480 + 18 * k, 130 + 14 * k, 450 + 24 * k, 210, 428 + 24 * k, 210], k % 2 ? '#2f6789' : '#a4bcc7', INK, 2);
  (g.fillStyle = '#86c06a'), g.fillRect(413, 178, 32, 28), scrawl(g, r, 418, 192, 20, 3, '#e6efdc', 2);
  poly(g, [486, 126, 484, 86, 504, 74, 530, 76, 536, 100, 520, 132], '#c3c8c8', INK); for (let k = 0; k < 4; k++) path(g, [494 + 9 * k, 82, 490 + 9 * k, 104, 500 + 8 * k, 124], INK, 3);
  poly(g, [530, 130, 552, 72, 604, 58, 612, 160, 600, 186, 566, 188], PALE), poly(g, [560, 92, 590, 84, 594, 108, 562, 114], '#a9b6bc', INK, 4);
  poly(g, [612, 96, 628, 84, 640, 104, 626, 122, 638, 142, 622, 164, 610, 146, 620, 124], '#5fc36f', '#1d6a38', 2);
  poly(g, [650, 100, 660, 76, 690, 70, 720, 88, 712, 118, 690, 140, 730, 150, 720, 190, 640, 190, 668, 140, 690, 108, 672, 98], '#b7bdbd', INK, 4);
  poly(g, [556, 168, 612, 158, 626, 172, 664, 150, 686, 178, 670, 196, 600, 192, 562, 184], null, '#c23a33', 4), path(g, [636, 190, 650, 160, 662, 190, 684, 160], '#c23a33', 3);
  path(g, [672, 166, 700, 128, 726, 130, 744, 92, 770, 96, 780, 76], '#4fc4a4', 5), path(g, [700, 140, 730, 120, 742, 126, 772, 100], '#c04c86', 3);
  disc(g, 738, 178, 32, 36, '#aeb6b6', INK, 4); for (let k = 0; k < 3; k++) path(g, [710, 164 + 14 * k, 768, 160 + 14 * k], INK, 2), path(g, [722 + 15 * k, 146, 718 + 17 * k, 212], INK, 2); path(g, [758, 146, 758, 118], INK, 9), path(g, [758, 146, 758, 118], '#aeb6b6', 4);
  poly(g, [776, 90, 800, 64, 834, 72, 842, 110, 826, 140, 850, 196, 820, 214, 776, 206], '#7fa9bd', '#3b7ea1', 3); for (let k = 0; k < 5; k++) path(g, [778, 90 + 24 * k, 838, 84 + 24 * k], '#4f93b5', 2); path(g, [782, 126, 806, 120, 828, 126, 826, 100, 804, 96], INK, 4), disc(g, 822, 206, 22, 9, '#a9b6bc', INK), path(g, [780, 214, 800, 192], '#dfe3e2', 4);
  scrawl(g, r, 734, 58, 54, 6, '#c9ccc9', 3), scrawl(g, r, 634, 204, 84, 9, '#cfd3d2', 3), disc(g, 610, 204, 7, 7, BLUE);
  poly(g, [852, 66, 960, 78, 984, 116, 960, 146, 992, 212, 936, 212, 916, 170, 906, 214, 852, 214], '#9ca3a8'), poly(g, [890, 200, 898, 92, 912, 82, 920, 96, 918, 196, 904, 212], '#b9bcbb', '#b5352f', 4), path(g, [904, 100, 906, 188], '#b5352f', 4), disc(g, 903, 192, 13, 15, null, INK, 3);
  torn(g, r, 990, 70, 1130, 210, 46, ['#2f4967', '#5d8fb0', '#1a1e2b', '#7d99aa', '#22314a']), poly(g, [1040, 96, 1122, 60, 1132, 190, 1066, 200], '#7f9aab'), path(g, [1010, 90, 1040, 130, 1020, 160, 1064, 190], INK, 5), disc(g, 970, 154, 17, 17, '#b5352f', INK, 2);
  poly(g, [1130, 60, 1186, 60, 1190, 214, 1128, 206], '#6f93aa'), path(g, [1150, 70, 1160, 200], INK, 4), poly(g, [1176, 64, 1216, 60, 1222, 86, 1176, 88], '#b32f33'), poly(g, [1146, 88, 1240, 86, 1246, 116, 1152, 116], '#a9b2b5', INK);
  poly(g, [1184, 118, 1236, 118, 1236, 160, 1282, 196, 1280, 220, 1178, 220, 1204, 170], '#b32f33'), poly(g, [1240, 118, 1306, 122, 1336, 160, 1326, 206, 1290, 214, 1238, 158], '#a3a9aa', INK), disc(g, 1258, 104, 15, 17, null, INK, 5);
  // the lower half, which the parked cars hide in part, goes on as it is between them
  (g.fillStyle = 'rgba(40,38,34,.7)'), g.fillRect(160, 213, 1190, 4); poly(g, [812, 218, 990, 218, 992, 292, 950, 276, 900, 262, 860, 240, 814, 236], '#a93034'), path(g, [810, 222, 810, 320], INK, 4), torn(g, r, 1000, 218, 1186, 300, 30, ['#5a7f9c', '#33475f', '#8fa3ad', '#1f2433']); disc(g, 1012, 206, 14, 18, '#c9a43c', INK, 2), disc(g, 1040, 230, 15, 18, '#c9a43c', INK, 2);
  (g.fillStyle = '#4a463f'), g.fillRect(428, 224, 82, 82), torn(g, r, 432, 236, 508, 300, 14, ['#6b645a', '#3a362f', '#7d766a']), poly(g, [444, 224, 494, 224, 484, 268, 462, 246], '#c3c5c3'), path(g, [512, 226, 516, 384], '#25211d', 9);
  (g.fillStyle = '#7b6c59'), g.fillRect(598, 226, 154, 160), torn(g, r, 602, 230, 750, 380, 44, ['#87775f', '#6f6252', '#94856c']), (g.fillStyle = '#857b6b'), g.fillRect(654, 236, 94, 148); for (const y of [270, 306, 344]) path(g, [656, y, 748, y], '#5c5145', 3); (g.fillStyle = '#7a2e27'), g.fillRect(622, 226, 8, 160), (g.fillStyle = '#4b433a'), g.fillRect(598, 222, 154, 6);
  (g.fillStyle = '#85837d'), g.fillRect(1190, 226, 126, 174), path(g, [1190, 226, 1190, 400], '#4b4843', 3), (g.fillStyle = '#2b2825'), g.fillRect(1318, 220, 12, 180);
  (g.fillStyle = 'rgba(38,34,30,.45)'), g.fillRect(160, 382, 1190, 18), age(g, r, 160, 48, 1350, 400, 2600, 0.18), weeds(g, r, 160, 600, 400, 26), weeds(g, r, 230, 430, 400, 48), weeds(g, r, 600, 1350, 400, 10), g.restore();
};

/** A hole in the ruin: the roof is gone, so there is daylight behind the upper part of it. */
const hole = (g, x, y, a, b, sky, leaves) => {
  (g.fillStyle = '#231d19'), g.fillRect(x, y, a, b), (g.fillStyle = sky), g.fillRect(x + a * 0.3, y + b * 0.06, a * 0.4, b * 0.5), (g.fillStyle = '#3a2c22'), g.fillRect(x + a * 0.3, y + b * 0.2, a * 0.4, b * 0.04), g.fillRect(x + a * 0.48, y, a * 0.04, b * 0.56);
  for (const q of leaves) { (g.fillStyle = '#4a3a2e'), g.fillRect(x + a * q, y, a * 0.27, b); (g.fillStyle = '#2f251e'); for (let k = 0; k < 14; k++) g.fillRect(x + a * (q + 0.04), y + b * (0.03 + 0.068 * k), a * 0.19, b * 0.025); }
  (g.strokeStyle = '#a99a84'), (g.lineWidth = a * 0.12), g.strokeRect(x - a * 0.05, y - a * 0.05, a * 1.1, b + a * 0.1);
};
const TOP = 9.4, FOOT = 4.4;
function plaster(g, w, h) {
  const r = dice(9), m = w / 6.65, Y = (y) => ((TOP - y) / (TOP - FOOT)) * h; ground(g, w, h, '#a3835c');
  for (let k = 0; k < 190; k++) blot(g, r, w * r(), h * r(), 8 + 34 * r(), 5 + 26 * r(), ['rgba(181,148,106,.5)', 'rgba(140,108,74,.45)', 'rgba(118,92,66,.35)', 'rgba(189,163,126,.4)'][k % 4]);
  for (const [x, y, a] of [[0.4, 8.6, 30], [0.3, 6, 26], [3.6, 8.8, 34], [6.3, 5.4, 30], [6.4, 8.3, 24], [3.6, 5.2, 22]]) blot(g, r, x * m, Y(y), a, a * 0.8, '#8a6550'), blot(g, r, x * m + 5, Y(y) + 4, a * 0.6, a * 0.45, '#9c8168');
  for (let k = 0; k < 26; k++) (g.fillStyle = 'rgba(50,38,28,.13)'), g.fillRect(w * r(), 0, 3 + 9 * r(), h * (0.15 + 0.5 * r()));
  age(g, r, 0, 0, w, h, 700, 0.14);
  hole(g, 1.65 * m, Y(7.9), 1.1 * m, 3.05 * m, '#b9c9d6', [0, 0.73]), hole(g, 4.4 * m, Y(7.9), 1.1 * m, 3.05 * m, '#b9c9d6', [0, 0.73]); (g.fillStyle = 'rgba(40,30,24,.5)'), g.fillRect(0, Y(4.62), w, h);
}
function stone(g, w, h) {
  const r = dice(23), m = w / 13.22, Y = (y) => ((TOP - y) / (TOP - FOOT)) * h; ground(g, w, h, '#84705c');
  // rubble, with brick only round the windows: courses that ran straight would look like a new wall
  for (let k = 0; k < 5200; k++) { const a = 3 + 6 * r(); blot(g, r, w * r(), h * r(), a, a * 0.62, ['#8f7c65', '#84705b', '#9b8a72', '#7b6452', '#a59679', '#86624f', '#6e5e4e'][(r() * 7) | 0]); }
  for (const u of [2.4, 5.75, 9.1]) for (let y = Y(8.3); y < Y(5.4); y += 4) for (const x of [u - 0.38, u + 1.05]) (g.fillStyle = ['#8a5644', '#7d4f3f', '#96664f'][(r() * 3) | 0]), g.fillRect(x * m + 4 * r(), y, 0.33 * m, 2.8);
  // what is left of the plaster hangs on at the corner and under the eaves
  for (let k = 0; k < 46; k++) blot(g, r, w * r(), k % 3 ? h * 0.06 * r() : h * (0.75 + 0.25 * r()), 12 + 34 * r(), 5 + 9 * r(), ['#ad9474', '#a3835c', '#b8a586'][k % 3]); for (let y = 0; y < h; y += 12) blot(g, r, 7, y, 13 + 8 * r(), 13, '#a78a65');
  for (let x = 0; x < w; x += 12) blot(g, r, x, Y(8.25), 11, 4, '#9b5f48');
  for (const [u, sky] of [[2.4, '#4c4740'], [5.75, '#a9b6bf'], [9.1, '#4c4740']]) hole(g, u * m, Y(7.95), 1.05 * m, 2.35 * m, sky, u === 5.75 ? [0] : [0, 0.36, 0.73]);
  age(g, r, 0, 0, w, h, 900, 0.1), (g.fillStyle = '#85745c'), g.fillRect(0, Y(4.95), w, 0.22 * m), (g.fillStyle = 'rgba(40,30,24,.4)'), g.fillRect(0, Y(4.73), w, 0.08 * m);
}
/** Not to be read for certain, and a telephone number beside it: strokes only. */
const omen = (g, w, h) => { ground(g, w, h, '#c9c8c0'); const r = dice(5); for (let k = 0; k < 5; k++) path(g, [w * (0.06 + 0.115 * k), h * 0.8, w * (0.09 + 0.115 * k), h * 0.22, w * (0.13 + 0.115 * k), h * (0.3 + 0.5 * r())], '#55585a', 5); for (const y of [0.32, 0.68]) scrawl(g, r, w * 0.66, h * y, w * 0.3, 5, '#6c6f70', 2); };

const YELLOW = 0x9c7a2a, TILE = 0x5c4335, OCHRE = 0x8f7350, IRON = 0x2b2725, TRIM = 0x85745c, GREY = 0x86837c;
const lintel = (f, a, b, y) => [[f, a, b, y, y + 0.14, 0, 0.14, TRIM], [f, a - 0.1, b + 0.1, y + 0.14, y + 0.26, 0, 0.26, TRIM]];
const tiles = (f, long) => Array.from({ length: Math.round(long / 0.62) }, (_, k) => [f, k * 0.62 + 0.03, Math.min(long, k * 0.62 + 0.5), 9.72, 9.8 + 0.07 * ((k * 7) % 4), -0.3, 0.42 + 0.03 * ((k * 5) % 3), k % 3 ? TILE : 0x7d5a45]);
const ruin = {
  name: 'liosion-h9 ruin', at: AT, seed: 19659, levels: 2, gf: FOOT, fh: 5.3, back: 0, first: 9, sun: false, paint: OCHRE, slab: [0.1, TRIM],
  ring: [[-14.8, -6.9, 1], [-2, -3.8, 1], [0.6, 2.3, 2], [-8.1, 5.1, 2], [-17.2, 3.7, 0]],
  frames: { N: { wall: 0 }, L: { wall: 1 }, B: { wall: 2 }, C: { wall: 3 } },
  storeys: { 0: [[13.22, 'blind']], 1: [[6.65, 'blind']], 2: [[9.18, 'blind', { worn: 0.9 }]], 3: [[9.17, 'blind', { worn: 0.9 }]] },
  worn: 0.8,
  plain: [['N', 0, null, -0.8, FOOT, 0, GREY, 0.8], ['L', 0, null, -0.8, FOOT, 0, GREY, 0.8], ['B', 0, null, -0.8, FOOT, 0, 0x94836b, 0.9], ['C', 0, null, -0.8, FOOT, 0, 0x94836b, 0.9]],
  boxes: [
    ['N', 0, 5.2, 4.38, 4.52, 0, 0.12, 0x6b6257], ['N', 5.2, 13.2, 4.36, 4.52, 0, 0.14, YELLOW], ['L', 0, 1.2, 4.36, 4.52, 0, 0.14, YELLOW], ['L', 1.2, 6.65, 4.38, 4.52, 0, 0.12, 0x4a3a2a], ['N', 13.06, 13.22, 0, 4.36, 0, 0.12, YELLOW],
    ['L', 0.75, 6.1, 4.8, 4.93, 0, 0.95, 0x8d8271], ...[1, 2.55, 4.1, 5.6].flatMap((u) => [['L', u, u + 0.2, 4.55, 4.8, 0, 0.62, 0x9a8c76]]),
    ...lintel('L', 1.5, 2.9, 8.02), ...lintel('L', 4.25, 5.65, 8.02), ...[2.4, 5.75, 9.1].flatMap((u) => [...lintel('N', u - 0.15, u + 1.2, 8.08), ['N', u - 0.1, u + 1.15, 5.46, 5.58, 0, 0.16, TRIM]]),
    ['N', 0, 13.22, 9.38, 9.72, 0, 0.24, TRIM], ['L', 0, 6.65, 9.37, 9.71, 0, 0.24, OCHRE], ...tiles('N', 13.22), ...tiles('L', 6.65),
    ...[0.8, 3.1, 5.4].map((u) => ['L', u, u + 0.06, -0.1, 2.3, 0.7, 0.76, 0x8a8d8a]), ...[0.7, 2.5, 4.9, 7.4, 9.2].map((u) => ['N', u, u + 0.06, -0.1, 2.3, 0.7, 0.76, 0x8a8d8a]),
  ],
  rails: [['L', 0.78, 6.07, 4.93, 0.95, 0.9, 'ornate', IRON]],
  boards: [['L', 0, 6.65, 0, 4.38, 0.05, 'wall'], ['N', 0, 6.61, 0, 4.36, 0.05, 'left'], ['N', 6.61, 13.22, 0, 4.36, 0.05, 'right'], ['L', 0, 6.65, FOOT, TOP, 0.04, 'plaster'], ['N', 0, 13.22, FOOT, TOP, 0.04, 'stone'], ['L', 5.6, 6.6, 4.56, 4.84, 1.0, 'omen']],
  pictures: { wall: [630, 415, liosion], left: [560, 370, side(160)], right: [560, 370, side(755)], plaster: [460, 346, plaster], stone: [690, 261, stone], omen: [100, 30, omen] },
  street: [['clear', 'N', 0.8, 8.2, 1.5, 'tree'], ...[-0.6, 1.3, 3.1, 4.75, 6.4].map((u) => ['bollard', 'L', u, 2])],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '14_20': { 19659: ruin } };
