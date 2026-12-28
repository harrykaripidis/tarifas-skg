// The block with the owl on Ιερά Οδός. Mapillary 260091002997578, 1294761154268036, 1125443361642168, 1177633292641621, 652777775994000 and 692323605148276 (all February 2022).
// The map draws it 3.3 m too far into the empty lot. The body is only the part that goes up to the fourth step, since nothing may stand far above the roof of a body: the lower steps are boxes before it, and F and M are measured from where the real front is.
import { BIG, OFFICE, WINDOW } from './draw.js';

const AT = [-2234, -667];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

// The mural is painted in the pixels of the straightened photograph, so that it can be compared with it: 44.6 to the metre, the left end of the wall at 103, the pavement at 1090.
const PM = 44.6, X0 = 103, Y0 = 1090, SHARP = 60;
const px = (u) => X0 + u * PM, py = (y) => Y0 - y * PM;
function mural(g) {
  const r = dice(11);
  const shape = (col, pts) => { g.fillStyle = col; g.beginPath(); pts.forEach(([x, y], k) => (k ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); };
  const oval = (col, x, y, a, b, turn = 0) => { g.fillStyle = col; g.beginPath(); g.ellipse(x, y, a, b, turn, 0, 7); g.fill(); };
  const line = (col, wide, pts) => { g.strokeStyle = col; g.lineWidth = wide; g.beginPath(); pts.forEach(([x, y], k) => (k ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); };
  g.lineCap = 'round';
  const sky = g.createLinearGradient(0, 40, 0, 850);
  for (const [at, col] of [[0, '#15506b'], [0.12, '#1a5b76'], [0.2, '#4f9ba3'], [0.3, '#6fb3b2'], [0.42, '#2f8b9c'], [0.6, '#1f6f8b'], [0.635, '#a9c4b0'], [0.72, '#d9d2a4'], [0.8, '#e8c878'], [0.9, '#e6a63c'], [0.96, '#b9681f'], [1, '#c9742a']]) sky.addColorStop(at, col);
  g.fillStyle = sky; g.fillRect(0, 0, 720, 850);
  for (let k = 0; k < 16; k++) oval('rgba(190,214,196,.28)', 100 + 500 * r(), 552 + 24 * r(), 40 + 30 * r(), 9 + 8 * r());

  // The striped field runs to a far edge and then falls to the foot of the wall.
  const far = [103, 160, 205, 245, 285, 325, 355, 382, 420, 465, 520, 600], near = [103, 157, 207, 260, 312, 350, 385, 432, 489, 600];
  const top = ['#c9785a', '#d98a3a', '#e9dc4a', '#c6d8c2', '#d9803a', '#b9604a', '#efe07a', '#c08aa0', '#a9cfa0', '#ecd92c', '#d9803a'];
  for (let k = 0; k < 9; k++) shape(top[k], [[far[k + 1] - 25, 832], [far[k + 2] - 25, 832], [near[k + 1], 906], [near[k], 906]]);
  shape('#c9785a', [[103, 832], [140, 832], [103, 906]]), shape('#ecd92c', [[440, 832], [600, 832], [600, 906], [489, 906]]);
  ['#a08c50', '#b8641f', '#a4cc1e', '#d2481a', '#8a5236', '#ecd21c', '#98a6bc', '#2b8a5c', '#a8935a'].forEach((col, k) => { g.fillStyle = col; g.fillRect(near[k], 905, near[k + 1] - near[k] + 1, 200); });
  const hill = g.createLinearGradient(0, 950, 0, 1090); hill.addColorStop(0, '#d99a2c'), hill.addColorStop(1, '#e8ac44');
  oval(hill, 338, 1100, 238, 148);
  shape('#dfddd6', [[380, 1062], [470, 1046], [560, 1034], [588, 985], [600, 950], [600, 1100], [380, 1100]]);
  shape('#8d8272', [[90, 1078], [380, 1066], [600, 1062], [600, 1110], [90, 1110]]);

  for (const [x, y, w, h] of [[176, 735, 58, 156], [521, 715, 56, 186]]) {
    shape('#e0709a', [[x - 3, y - 4], [x + w, y + h - 6], [x + w - 8, y + h], [x - w + 14, y + h], [x - w + 10, y + h - 12]]);
    shape('#232a66', [[x, y], [x - w + 14, y + h - 4], [x - 8, y + h]]), shape('#5a6bb0', [[x, y], [x - 12, y + h], [x + w - 12, y + h - 8]]), shape('#2c2f72', [[x, y], [x + w - 24, y + h - 7], [x + w - 8, y + h - 10]]);
  }
  shape('#2c2f72', [[155, 684], [192, 688], [175, 734]]), shape('#8a78c0', [[166, 685], [180, 686], [175, 730]]);
  oval('#1f8a5c', 521, 696, 18, 18), shape('#7fd0a0', [[521, 696], [506, 686], [521, 678]]), shape('#7fd0a0', [[521, 696], [538, 700], [527, 713]]);

  const flower = (x, y, a, foot) => {
    line('#2c3a2a', 5, [[x, y], [x + 1, foot]]), oval('#7e2a24', x, y, a + 4, a + 4), oval('#4fae7a', x, y, a, a);
    for (let k = 0; k < 12; k++) line('#d9e29a', 2, [[x + a * 0.4 * Math.cos(k / 1.91), y + a * 0.4 * Math.sin(k / 1.91)], [x + a * 0.85 * Math.cos(k / 1.91), y + a * 0.85 * Math.sin(k / 1.91)]]);
    oval('#2a5a48', x, y, a * 0.35, a * 0.35), oval('#e0b040', x, y, a * 0.16, a * 0.16);
  };
  flower(264, 746, 27, 885), flower(410, 794, 15, 868);
  oval('#3f9a6a', 250, 797, 15, 8, 0.4), oval('#3f9a6a', 281, 797, 15, 8, -0.4), oval('#3f9a6a', 252, 824, 12, 7, 0.4), oval('#3f9a6a', 278, 824, 12, 7, -0.4);
  line('#4a2a24', 5, [[355, 735], [357, 855]]), shape('#8c2a26', [[322, 692], [384, 690], [368, 728], [338, 728]]), shape('#49a884', [[330, 692], [376, 691], [364, 706], [342, 706]]), shape('#a83428', [[337, 733], [372, 733], [355, 744]]);
  oval('#c8452c', 342, 768, 7, 15, -0.6), oval('#c8452c', 370, 764, 7, 15, 0.6);
  g.strokeStyle = '#3a2426', g.lineWidth = 4, g.beginPath(), g.moveTo(412, 872), g.bezierCurveTo(385, 840, 402, 812, 412, 836), g.bezierCurveTo(424, 812, 440, 842, 412, 872), g.stroke();
  line('#5a3230', 3, [[333, 838], [336, 878]]), oval('#a83a34', 333, 830, 8, 9), line('#6a4a5a', 3, [[381, 830], [383, 892]]), oval('#c78a8a', 381, 826, 8, 10);

  // The branches: a dark one below for the shadow, a lighter one on it, and the bark in strokes.
  const branch = (pts, a, b) => {
    const side = (d) => pts.map(([x, y], k) => { const w = a + ((b - a) * k) / (pts.length - 1); return [x - d * w * 0.45, y + d * w]; });
    shape('#7c3c20', [...side(1.05), ...side(-1).reverse()]), shape('#c06a30', [...side(0.6), ...side(-1).reverse()]);
    for (let k = 0; k < pts.length - 1; k++) for (let n = 0; n < 11; n++) {
      const t = r(), w = (a + ((b - a) * (k + t)) / (pts.length - 1)) * (r() * 1.6 - 0.8), dx = pts[k + 1][0] - pts[k][0], dy = pts[k + 1][1] - pts[k][1], l = 12 / Math.hypot(dx, dy);
      const x = pts[k][0] + dx * t - w * 0.45, y = pts[k][1] + dy * t + w; line(n % 3 ? '#e0914a' : '#4a2618', 2.2, [[x, y], [x + dx * l, y + dy * l]]);
    }
  };
  branch([[255, 548], [320, 530], [385, 522], [440, 508]], 3, 11);
  branch([[192, 390], [255, 408], [330, 450], [410, 488], [480, 532], [540, 588], [600, 640]], 8, 34);
  branch([[440, 40], [475, 85], [500, 145], [530, 215], [565, 260], [600, 292]], 17, 15);
  branch([[540, 205], [572, 165], [584, 110], [588, 60]], 7, 4);

  // The bird: feathers in rows from the tail up, so that each row lies over the one below it.
  shape('#8d8a78', [[362, 300], [490, 300], [530, 380], [546, 480], [520, 584], [492, 520], [440, 480], [385, 455], [360, 390]]);
  for (let row = 15; row >= 0; row--) {
    const y = 308 + row * 15, left = 366 + (row > 7 ? (row - 7) * 15 : 0), right = 486 + Math.min(row, 9) * 6.5;
    for (let x = left; x < right; x += 14) {
      const mid = Math.abs((x - left) / (right - left) - 0.45) < 0.22 && row < 8, col = mid ? ['#b9a45e', '#cdbd80', '#a08c4c'][(r() * 3) | 0] : ['#b9b3a0', '#857c68', '#5f5646', '#9c927a'][(r() * 4) | 0];
      const long = row > 8 ? 19 : 13; oval('#4a4238', x + 2, y + 3, 7, long, -0.25), oval(col, x + 1, y, 5.6, long - 1.5, -0.25), line('rgba(60,50,40,.5)', 1.2, [[x - 1, y - 6], [x + 3, y + 8]]);
    }
  }
  for (const [x, y] of [[418, 340], [482, 312], [392, 372], [470, 405], [495, 368], [515, 450]]) oval('#e2836a', x, y, 4, 9, -0.2);
  for (let k = 0; k < 6; k++) line(k % 2 ? '#d9d8ce' : '#6d6558', 7, [[486 + k * 9, 470 + k * 6], [508 + k * 6, 560 + k * 3]]);
  oval('#8c7f4e', 427, 252, 66, 50), oval('#b3a566', 427, 240, 60, 38);
  for (let k = 0; k < 40; k++) { const a = Math.PI * (1 + r()); line('#5f5636', 2, [[427 + 52 * Math.cos(a), 248 + 38 * Math.sin(a)], [427 + 62 * Math.cos(a), 246 + 46 * Math.sin(a)]]); }
  oval('#d8d9e0', 400, 262, 32, 42, 0.2), oval('#d8d9e0', 456, 262, 30, 42, -0.2);
  shape('#2a2c34', [[410, 212], [452, 212], [434, 268]]), shape('#c9b67a', [[424, 206], [440, 206], [433, 236]]);
  for (const x of [405, 459]) oval('#c98a4a', x, 258, 15, 14), oval('#e8a04a', x, 258, 11, 10), oval('#8a2a1c', x, 258, 6, 6), oval('#1c1412', x, 258, 3.5, 3.5);
  shape('#e8a33c', [[428, 268], [441, 268], [435, 300]]);
  for (const x of [404, 416, 428]) line('#c9b98a', 5, [[x, 474], [x - 7, 490]]);

  const bloom = (x, y, s, a, b) => { for (let k = 0; k < 7; k++) { const t = -2.6 + k * 0.36; oval(k % 2 ? a : b, x + s * Math.cos(t), y + s * Math.sin(t), s * 0.55, s * 0.17, t); } oval('#8c1f3c', x, y, s * 0.55, s * 0.45); };
  bloom(452, 132, 38, '#e8dc8a', '#c8323c'), shape('#d9532c', [[386, 140], [440, 112], [446, 146]]), shape('#e8a04a', [[400, 138], [440, 122], [440, 140]]);
  for (let k = 0; k < 6; k++) oval(k % 2 ? '#4aa06a' : '#cfe09a', 524 + 15 * Math.cos(k * 1.05), 86 + 15 * Math.sin(k * 1.05), 12, 4, k * 1.05);
  for (const x of [512, 545, 572]) oval('#b8445a', x, 62, 14, 5, 0.5);
  oval('#7fc46a', 545, 166, 21, 19), oval('#2f8a5c', 545, 166, 14, 12), oval('#c9e08a', 545, 166, 6, 5);
  shape('#4aa86a', [[368, 194], [398, 176], [394, 198], [376, 202]]), shape('#d8502c', [[384, 180], [402, 174], [392, 188]]);
  bloom(306, 376, 22, '#1f3a6a', '#1f7a5c'), line('#1f3a4a', 3, [[306, 384], [322, 418]]);
  oval('#8c2f48', 243, 478, 28, 27), oval('#2f9a78', 243, 478, 23, 21), oval('#e2d9a0', 243, 480, 14, 13), oval('#c23a48', 243, 484, 8, 9), line('#3a4a3a', 3, [[250, 502], [286, 528]]);
  oval('#1c3252', 320, 500, 19, 13, 0.4), oval('#c96a5a', 316, 494, 9, 6, 0.4);
  oval('#3fa870', 221, 585, 13, 13), oval('#1f5a4a', 221, 585, 6, 6), oval('#7a2a5a', 258, 580, 22, 9, -0.1), line('#3a6a4a', 3, [[276, 556], [290, 585], [304, 612]]);
  shape('#2f9a6a', [[304, 598], [334, 650], [312, 642], [304, 658], [296, 642], [280, 646]]), shape('#e0b84a', [[304, 618], [314, 644], [294, 644]]);
  for (const [x, y, col] of [[272, 334, '#d98a8a'], [560, 342, '#c0604a'], [342, 568, '#b8483c'], [378, 594, '#b85a50'], [447, 592, '#9ab0a0'], [196, 526, '#8c5a7a'], [392, 640, '#7aa89a']]) shape(col, [[x - 15, y - 12], [x, y - 3], [x + 14, y - 13], [x + 6, y], [x + 13, y + 14], [x, y + 5], [x - 12, y + 13], [x - 5, y]]);
  for (let k = 0; k < 90; k++) {
    const x = 112 + 480 * r(), y = 55 + 770 * r(), s = 2 + 4 * r(); if (x > 345 && x < 555 && y > 195 && y < 600) continue;
    const col = y < 420 ? ['#cfe6e6', '#e59aa0', '#1f4a78'][k % 3] : ['#e8d98a', '#c9604a', '#6a8a98'][k % 3]; shape(col, [[x, y - s * 1.6], [x + s * 0.4, y], [x, y + s * 1.6], [x - s * 0.4, y]]), shape(col, [[x - s, y], [x, y - s * 0.4], [x + s, y], [x, y + s * 0.4]]);
  }
  for (const [x, y] of [[118, 929], [176, 960], [247, 936], [332, 926], [192, 850], [532, 796], [495, 846]]) shape('#efe6b8', [[x, y - 9], [x + 2, y - 2], [x + 6, y], [x + 2, y + 2], [x, y + 9], [x - 2, y + 2], [x - 6, y], [x - 2, y - 2]]);
}
const END = 11.05;
/** One step of the wall. Together the five show one picture. */
const part = (u0, y0, y1) => [Math.round((END - u0) * SHARP), Math.round((y1 - y0) * SHARP), (g, w) => { const k = w / ((END - u0) * PM); g.save(), g.scale(k, k), g.translate(-px(u0), -py(y1)), mural(g), g.restore(); }];
const STEPS = [[0, 0, 9.24], [1.25, 9.24, 16], [2.8, 16, 17.9], [4.4, 17.9, 21.8], [6.65, 21.8, 23.4]];

const slats = (g, w, h) => { g.fillStyle = '#17181a', g.fillRect(0, 0, w, h); g.fillStyle = '#4a4744'; for (let y = h * 0.24; y < h - 4; y += 7) g.fillRect(3, y, w - 6, 3); g.fillStyle = '#2a2a2b'; for (const x of [0, 0.545, 0.985]) g.fillRect(w * x, h * 0.2, 6, h * 0.8); };
const shutter = (g, w, h) => { g.fillStyle = '#242527', g.fillRect(0, 0, w, h); g.fillStyle = '#313335'; for (let y = 3; y < h; y += 8) g.fillRect(0, y, w, 3); };

const PALE = 0xc3c4c6, BAND = 0x55575c, TAUPE = 0x6e6961, GLASS = 0xbfd4d2, W = 10.79;
/** Balconies: foot, top, how far in and out, colour of the end that belongs to the mural. */
const BANDS = [[3.15, 4.15, 0, 1.8, 0xa08c50], [6.05, 7.3, 0, 1.8, 0xe09a2e], [9, 10.2, -1.25, 1, 0xdccb98], [11.7, 13.1, -1.25, 1, 0x2a7a8e], [14.8, 16, -2.8, -0.15, 0x2f8b9c]];
const owl = {
  name: 'iera-odos-h6 owl', at: AT, seed: 5272, levels: 6, gf: 3.4, fh: 3.2, back: 0, first: 9, paint: PALE, slab: [0.2, BAND],
  ring: [[-7.86, -0.48, 1], [-1.84, 2.50, 1], [-6.64, 12.15, 2], [-12.66, 9.17, 2]],
  frames: { M: { wall: 0, from: [-4.4, 0], to: [6.71, 0] }, F: { wall: 1, from: [0, 4.4], to: [10.78, 4.4] }, B: { wall: 0 }, C: { wall: 1 }, G: { wall: 2 }, R: { wall: 3 } },
  storeys: { 0: [[6.71, 'blind']], 1: [[10.78, 'blind']], 2: [[6.71, 'blind']], 3: [[10.78, 'blind']] },
  plain: [['B', 0, null, -0.8, 3.4, 0, 0xa8935a], ['C', 0, null, -0.8, 3.4, 0, TAUPE], ['G', 0, null, -0.8, 3.4, 0, PALE], ['R', 0, null, -0.8, 3.4, 0, PALE]],
  panes: [
    ...[[4.15, 5.95, 0], [7.3, 8.9, 0], [10.2, 11.65, -1.25], [13.1, 14.75, -1.25], [16, 17.7, -2.8]].flatMap(([a, z, o], k) => [['F', 0.6, 5, a, z, o + 0.04, BIG, OFFICE, 3, k + 1], ['F', 5.9, 10.2, a, z, o + 0.04, BIG, OFFICE, 3, k + 1]]),
    ['F', 2, 4.4, 18.1, 20.4, -4.36, WINDOW, 0, 1, 6], ['F', 6, 8.6, 18.1, 20.4, -4.36, WINDOW, 0, 1, 6],
  ],
  boxes: [
    ['F', 0, W, -0.8, 3.2, -4.6, 0, TAUPE], ['F', 0, W, 3.2, 9.24, -4.6, 0, PALE], ...STEPS.slice(1, 3).map(([u, a, z]) => ['F', 0, W, a, z, -4.6, -u, PALE]), ...STEPS.slice(3).map(([u, a, z]) => ['F', 0, W, a, z, -END, -u + 0.01, PALE]),
    ['F', 0, 4.85, 3.15, 4.15, 0, 1.8, BAND], ['F', 5.2, W, 3.15, 4.15, 0, 1.8, BAND], ...BANDS.slice(1).map(([a, z, i, o]) => ['F', 0, W, a, z, i, o, BAND]),
    ...BANDS.map(([a, z, i, o, col]) => ['M', -o, Math.max(-i, 0.02), a, z, 0, 0.07, col]),
    ['F', 4.35, 4.6, -0.8, 3.15, 0, 0.9, TAUPE], ['F', 0, 0.3, -0.8, 3.15, 0, 0.9, TAUPE],
    ['M', 7.7, 8.9, 23.6, 24.1, -1, -0.5, 0xb9bcbc], ['M', 7.8, 8.8, 23.4, 23.6, -0.9, -0.6, 0x8a8c8c],
    // Posts and wire of the empty lot, with the gap where one walks in from the side street.
    ...[0.3, 3, 5.7, 8.4, 11].map((u) => ['M', u, u + 0.07, -0.2, 1.7, 8.6, 8.67, 0x9a9c9b]), ...[0.5, 1.1, 1.65].map((y) => ['M', 0.3, 11.07, y, y + 0.025, 8.62, 8.645, 0xa4a6a5]),
  ],
  rounds: [['M', 4.9, 13.6, 3.2, -0.8, 0.2, 0x9a958a], ['M', 4.9, 13.6, 3, -0.8, 0.27, 0x6f9440], ['M', 3.6, -0.3, 0.08, 17.9, 20.9, 0x3a3c3f], ['M', 4.25, -0.3, 0.08, 17.9, 22.4, 0x3a3c3f]],
  rails: BANDS.map(([, z, , o]) => ['F', 0.02, W - 0.02, z, 0.4, o - 0.06, 'glass', GLASS]),
  floors: [['M', [[-0.2, 0.05], [11.6, 0.05], [11.6, 8.6], [-0.2, 8.6]], 0.05, true, 0x85715a]],
  boards: [...STEPS.map(([u, a, z], k) => ['M', u, END, a, z, 0.05, `owl${k}`]), ['F', 1.2, 3.6, 0, 2.6, 0.05, 'shutter'], ['F', 4.75, 10.3, 0, 2.9, 0.05, 'slats']],
  pictures: { ...Object.fromEntries(STEPS.map(([u, a, z], k) => [`owl${k}`, part(u, a, z)])), shutter: [150, 160, shutter], slats: [330, 175, slats] },
  street: [['orange', 'M', 2.9, 14.6, 1.3], ['mulberry', 'M', 7.4, 13.2, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '9_24': { 5272: owl } };
