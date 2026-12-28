// Λιοσίων 146-148, the taxi office with the long hoarding. Measured on Mapillary 1021152405201198, 582803233388333 and 576258694168541 (July 2022).
// The real front is about 15 m long, the map's only 10.6 m: the whole hoarding is drawn narrower, since all of it is what one knows the place by.
import { ground, says } from './draw.js';

const AT = [-1098, -2956];
const BLUE = '#1f4f97', NAVY = '#2b3580', YELLOW = '#f4e62c', PALE = '#f3f4f4';

const shape = (g, col, ...p) => { (g.fillStyle = col), g.beginPath(); for (const [x, y] of p) g.lineTo(x, y); g.closePath(), g.fill(); };
/** Strokes in place of telephone numbers and addresses, which are left out on purpose. */
const strokes = (g, x, y, wide, tall, col) => {
  (g.strokeStyle = col), (g.lineWidth = tall * 0.17), g.beginPath();
  for (let k = 0, a = x; a < x + wide - tall * 0.5; k++, a += tall * 0.66) {
    if (k % 6 === 3) continue;
    const t = y - tall / 2, b = y + tall / 2, r = a + tall * 0.4;
    if (k % 3 === 0) g.moveTo(r, t), g.lineTo(a, t), g.lineTo(a, b), g.lineTo(r, b); else if (k % 3 === 1) g.moveTo(a, t), g.lineTo(r, t), g.lineTo(r, b); else g.moveTo(a, t), g.lineTo(a, y), g.lineTo(r, y), g.lineTo(r, b);
  }
  g.stroke();
};

/** One half of the hoarding: a single picture of it would be too wide. */
const half = (k) => (g, w, h) => {
  const W = 2 * w; g.save(), g.translate(-k * w, 0); ground(g, W, h, PALE);
  shape(g, BLUE, [0, h * 0.28], [W * 0.12, h * 0.28], [W * 0.12, h * 0.64], [0, h * 0.64]);
  shape(g, NAVY, [W * 0.1, h * 0.28], [W * 0.232, h * 0.28], [W * 0.195, h * 0.64], [W * 0.1, h * 0.64]);
  (g.fillStyle = YELLOW), g.beginPath(), g.ellipse(W * 0.053, h * 0.46, W * 0.042, h * 0.155, 0, 0, 7), g.fill();
  says(g, 'ΛΙΟΣΙΩΝ', W * 0.053, h * 0.41, W * 0.068, 'plain', h * 0.11, BLUE), says(g, '146/148', W * 0.053, h * 0.52, W * 0.06, 'plain', h * 0.11, BLUE);
  ['ΕΙΣΑΓΩΓΕΣ', 'ΕΜΠΟΡΙΑ', 'ΑΔΕΙΕΣ', 'ΑΣΦΑΛΕΙΕΣ'].forEach((t, i) => says(g, '• ' + t, W * 0.148, h * (0.335 + 0.083 * i), W * 0.082, 'plain', h * 0.074, '#ffffff'));
  strokes(g, W * 0.012, h * 0.71, W * 0.16, h * 0.055, '#5a83b8');
  shape(g, YELLOW, [W * 0.258, h * 0.2], [W * 0.504, h * 0.2], [W * 0.504, h * 0.72], [W * 0.2, h * 0.72]);
  says(g, 'TAXI', W * 0.458, h * 0.28, W * 0.06, 'plain', h * 0.14, BLUE);
  g.save(), g.transform(1, 0, -0.14, 1, h * 0.075, 0), says(g, 'ΒΟΥΤΟΥ', W * 0.37, h * 0.53, W * 0.24, 'plain', h * 0.37, BLUE, 800), g.restore();
  shape(g, BLUE, [W * 0.504, h * 0.2], [W * 0.7, h * 0.2], [W * 0.7, h * 0.7], [W * 0.504, h * 0.7]);
  shape(g, NAVY, [W * 0.69, h * 0.2], [W * 0.9, h * 0.2], [W * 0.845, h * 0.7], [W * 0.69, h * 0.7]);
  shape(g, '#2f6fb8', [W * 0.715, h * 0.5], [W * 0.995, h * 0.5], [W * 0.98, h * 0.64], [W * 0.715, h * 0.64]), strokes(g, W * 0.725, h * 0.57, W * 0.24, h * 0.07, '#e8eef6');
  says(g, 'ΠΡΑΚΤΟΡΕΙΟ ΓΕΝΙΚΩΝ', W * 0.685, h * 0.34, W * 0.33, 'plain', h * 0.18, '#ffffff'), says(g, 'ΑΣΦΑΛΕΙΩΝ', W * 0.61, h * 0.56, W * 0.18, 'plain', h * 0.18, '#ffffff');
  (g.fillStyle = BLUE), g.fillRect(0, h * 0.78, W, h * 0.22);
  says(g, 'ΤΗΛ.:', W * 0.04, h * 0.89, W * 0.055, 'plain', h * 0.13, YELLOW), strokes(g, W * 0.075, h * 0.89, W * 0.28, h * 0.1, '#eef2f7');
  strokes(g, W * 0.42, h * 0.89, W * 0.2, h * 0.1, YELLOW), says(g, 'ΤΗΛ.:', W * 0.7, h * 0.89, W * 0.055, 'plain', h * 0.13, YELLOW), strokes(g, W * 0.735, h * 0.89, W * 0.25, h * 0.1, '#eef2f7');
  // the arms of the lamps throw these long shadows in every photo, and the sign looks bare without them
  for (let i = 0; i < 11; i++) shape(g, 'rgba(45,58,92,.5)', [W * (0.017 + 0.094 * i), 0], [W * (0.025 + 0.094 * i), 0], [W * (0.028 + 0.094 * i), h * 0.3], [W * (0.014 + 0.094 * i), h * 0.3]);
  g.restore();
};
const shutter = (g, w, h) => { ground(g, w, h, '#96989b'); for (let y = 2; y < h; y += 8) (g.fillStyle = '#7b7d81'), g.fillRect(0, y, w, 2.5), (g.fillStyle = '#a7a9ab'), g.fillRect(0, y + 3, w, 1.5); (g.fillStyle = 'rgba(30,34,44,.35)'), g.fillRect(0, 0, w, h * 0.13), (g.fillStyle = '#6d6f73'), g.fillRect(0, h - 7, w, 7); };

// the pavement falls away along the front, so the shutters go down below its zero
const L = 0.38, LONG = 10.06, at = (f) => L + LONG * f, POST = 0x85888c;
const taxi = {
  name: 'liosion-h14 taxi', at: AT, seed: 16963, levels: 1, gf: 5.5, fh: 3, back: 0, first: 9, sun: false, paint: 0xd9d6cd, slab: [0.12, 0x5a6270],
  ring: [[-2.1, -7.8, 0], [18.6, -8.1, 2], [17.7, 1.4, 2], [16, 1.6, 0], [0, 2.6, 1]],
  frames: { L: { wall: 4 }, B: { wall: 1 }, C: { wall: 2 } },
  storeys: {},
  plain: [['L', 0, null, -0.8, 5.5, 0, 0xd8d5cd, 0.5], ['B', 0, null, -0.8, 5.5, 0, 0xc9c4b8, 0.4], ['C', 0, null, -0.8, 5.5, 0, 0xc9c4b8, 0.4]],
  boxes: [
    ...[[0, 0.028], [0.235, 0.246], [0.44, 0.449], [0.483, 0.492], [0.726, 0.737], [0.948, 0.955], [0.994, 1]].map(([a, z]) => ['L', at(a), at(z), -0.8, 3.02, 0, 0.12, POST]),
    ['L', L, L + LONG, 3, 5.45, 0, 0.2, 0xe9ebec], ['L', L, L + LONG, 5.45, 5.53, 0, 0.26, 0x4a5263],
    ...Array.from({ length: 11 }, (_, i) => at(0.021 + 0.094 * i)).flatMap((u) => [['L', u - 0.02, u + 0.02, 5.5, 5.54, 0.2, 0.62, 0x4a4d52], ['L', u - 0.1, u + 0.1, 5.4, 5.52, 0.6, 0.76, 0x8c8f92]]),
    ['L', 10.46, 10.59, -0.8, 5.5, 0, 0.16, 0x3f7fb4],
  ],
  boards: [
    ['L', L, L + LONG / 2, 3.02, 5.44, 0.23, 'left', 0.12], ['L', L + LONG / 2, L + LONG, 3.02, 5.44, 0.23, 'right', 0.12],
    ...[[0.028, 0.235], [0.246, 0.44], [0.449, 0.483], [0.492, 0.726], [0.737, 0.948], [0.955, 0.994]].map(([a, z]) => ['L', at(a), at(z), -0.55, 3, 0.06, 'shutter']),
  ],
  pictures: { left: [620, 298, half(0)], right: [620, 298, half(1)], shutter: [230, 300, shutter] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '13_15': { 16963: taxi } };
