// The Škoda service yard on Λιοσίων. Measured on Mapillary 1470926053334138, 784497736318393 and 401799112057306 (July 2022).
// The house with the salmon and white stripes seen above it is not this one but 13_13/14442 behind: two cameras put its wall 11 to 13 m behind this front.
// Fence and sign stand 4.3 m before the shed, which is where the lines from the two cameras cross.
import { ground, says } from './draw.js';

const AT = [-1096, -3270];
const WHITE = 0xe9e8e3, GREEN = 0x14693c, LONG = 20.24, OUT = 4.3;

function shed(g, w, h) {
  const m = w / 20, Y = (y) => h - (y / 3.7) * h; ground(g, w, h, '#0e1312');
  (g.fillStyle = '#343a37'), g.fillRect(0, Y(0.5), w, h); (g.fillStyle = '#18201e'); for (let u = 0; u < 20; u += 2.5) g.fillRect(u * m, Y(3.1), m * 1.9, m * 1.7);
  (g.fillStyle = '#59625d'), g.fillRect(6.4 * m, Y(1.2), 4.2 * m, 0.7 * m), (g.fillStyle = '#1f4a5c'), g.fillRect(5.4 * m, Y(1.5), 0.7 * m, 1.1 * m), (g.fillStyle = '#3b5a4b'), g.fillRect(17.6 * m, Y(3), 1.8 * m, 2.6 * m);
  const car = (u, col, tall) => {
    (g.fillStyle = col), g.beginPath(), g.moveTo(u * m, Y(0.4)), g.lineTo(u * m, Y(1.05)), g.lineTo((u + 0.5) * m, Y(1.1)), g.lineTo((u + 0.9) * m, Y(tall)), g.lineTo((u + 2.9) * m, Y(tall)), g.lineTo((u + 3.5) * m, Y(1.1)), g.lineTo((u + 4.1) * m, Y(0.95)), g.lineTo((u + 4.1) * m, Y(0.4)), g.fill();
    (g.fillStyle = '#2a353b'), g.fillRect((u + 1) * m, Y(tall - 0.1), 0.85 * m, 0.45 * m), g.fillRect((u + 1.95) * m, Y(tall - 0.1), 0.85 * m, 0.45 * m);
    for (const x of [0.8, 3.3]) (g.fillStyle = '#111'), g.beginPath(), g.arc((u + x) * m, Y(0.4), 0.33 * m, 0, 7), g.fill(), (g.fillStyle = '#9a9d9c'), g.beginPath(), g.arc((u + x) * m, Y(0.4), 0.18 * m, 0, 7), g.fill();
  };
  car(1.2, '#4a121c', 1.75), car(12.6, '#858d91', 1.5);
  (g.strokeStyle = '#0c0d0d'), (g.lineWidth = m * 0.13); for (let k = 0; k < 6; k++) g.beginPath(), g.ellipse(0.55 * m, Y(0.7 + 0.42 * k), 0.36 * m, 0.17 * m, 0, 0, 7), g.stroke();
}
function band(g, w, h) {
  ground(g, w, h, '#e6e6e2'), (g.fillStyle = '#cfd1ce'); for (let x = 0; x < w; x += 9) g.fillRect(x, 0, 2, h);
  (g.fillStyle = '#3c74a8'), g.fillRect(w * 0.262, h * 0.72, w * 0.024, h * 0.2);
}
function owner(g, w, h) { ground(g, w, h, '#27a06c'), (g.fillStyle = '#b9bcbb'), g.fillRect(w * 0.14, 0, w * 0.71, h), says(g, 'Καντζος', w * 0.5, h * 0.54, w * 0.4, 'plain', h * 0.72, '#d2544e'); }
function service(g, w, h) { ground(g, w, h, '#27a06c'), says(g, 'Service', w * 0.2, h * 0.54, w * 0.3, 'plain', h * 0.66, '#f2f5f2'); }
// a telephone number stands here: only its strokes
function number(g, w, h) { ground(g, w, h, '#ecebe7'), (g.fillStyle = '#b8505a'); [0, 1, 2, 4, 5, 7, 8, 10, 11, 12].forEach((k, i) => g.fillRect(w * (0.1 + 0.062 * k), h * (0.36 + 0.03 * (i % 2)), w * 0.04, h * 0.25)); }
function parking(g, w, h) { ground(g, w, h, '#eeeeea'), (g.strokeStyle = '#c03a34'), (g.lineWidth = 5), g.beginPath(), g.arc(w / 2, h * 0.42, w * 0.3, 0, 7), g.stroke(), says(g, 'P', w / 2, h * 0.44, w * 0.4, 'plain', h * 0.36, '#22262a'); }

// Pictures are always square-cornered, so the round badge is cut into strips as wide as the circle is there.
const BADGE = { u: 1.25, y: 5.4, r: 0.72, n: 12 }, PX = 130;
const strips = Array.from({ length: BADGE.n }, (_, k) => {
  const { r, n } = BADGE, t = (2 * r) / n, low = -r + k * t, half = Math.sqrt(r * r - (low + t / 2) ** 2);
  return { name: `badge${k}`, low, t, half, draw: [Math.round(2 * half * PX), Math.round(t * PX), (g, w, h) => {
    ground(g, w, h, '#16191b'), g.save(), g.translate(w / 2, h + low * PX);
    const disc = (a, col) => ((g.fillStyle = col), g.beginPath(), g.arc(0, 0, a * PX, 0, 7), g.fill());
    disc(0.7, '#d9dcda'), disc(0.67, '#16191b'), disc(0.4, '#d9dcda'), disc(0.37, '#2f9a5c');
    (g.fillStyle = '#10201a'), g.beginPath(), g.moveTo(-30, 14), g.lineTo(4, -26), g.lineTo(34, -12), g.lineTo(10, -4), g.lineTo(20, 8), g.lineTo(-4, 6), g.lineTo(-14, 24), g.fill();
    const round = (text, from, step, turn) => [...text].forEach((c, i) => { g.save(), g.rotate(from + step * i), says(g, c, 0, turn * 0.535 * PX, 40, 'plain', 25, '#eef0ee'), g.restore(); });
    round('SKODA', -0.84, 0.42, -1), round('AUTO', 0.54, -0.36, 1), g.restore();
  }] };
});

const POSTS = [0.1, 5.3, 11, 14.4, 17.1, 20];
const yard = {
  name: 'liosion-h16 yard', at: AT, seed: 14443, levels: 1, gf: 5.1, fh: 3, back: 0, first: 1, paint: WHITE, slab: [0.15, 0xd5d5cf],
  ring: [[10.37, -2.9, 0], [7.4, 17.1, 2], [-2.4, 15.6, 1], [0.57, -4.4, 1]],
  frames: { N: { wall: 2 }, L: { wall: 3 }, R: { wall: 1 } },
  storeys: {},
  plain: [['N', 0, null, -0.8, 5.1, 0, WHITE], ['L', 0, null, -0.8, 5.1, 0, WHITE, 0.3], ['R', 0, null, -0.8, 5.1, 0, WHITE, 0.3]],
  panes: [],
  boxes: [
    ...POSTS.map((u) => ['N', u, u + 0.22, -0.8, 4.4, OUT - 0.12, OUT + 0.1, WHITE]),
    ['N', 0.1, LONG, 4.3, 4.72, OUT - 0.14, OUT + 0.14, WHITE], ['N', 2.2, LONG, 4.72, 5.46, OUT - 0.1, OUT + 0.12, WHITE],
    ['N', 1.15, 1.35, 4.71, 5, OUT - 0.1, OUT + 0.05, 0x3a3d3e], ['N', 0, 0.1, -0.8, 4.72, 0, OUT, WHITE],
  ],
  rails: POSTS.slice(1).map((u, k) => ['N', POSTS[k] + 0.22, u, 0, 2.9, OUT, 'bars', GREEN]),
  cloths: [['N', 5, 11.5, 3.75, 1.3, 0.35, 0x6fa58c], ['N', 14.8, 19.8, 3.75, 1.2, 0.3, 0x6fa58c]],
  boards: [
    ['N', 0.12, 20.12, 0, 3.7, 0.05, 'shed'], ['N', 0.02, 20.2, 3.7, 5.08, 0.08, 'band'],
    ['N', 2.4, 10.3, 4.74, 5.44, OUT + 0.15, 'owner', 0.12], ['N', 10.7, 17, 4.74, 5.44, OUT + 0.15, 'service', 0.12], ['N', 17.1, 20.2, 4.34, 5.48, OUT + 0.17, 'number'],
    ['N', 8, 8.45, 1.3, 1.85, OUT + 0.08, 'parking'],
    ...strips.map((s) => ['N', BADGE.u - s.half, BADGE.u + s.half, BADGE.y + s.low, BADGE.y + s.low + s.t, OUT + 0.18, s.name, 0.08]),
  ],
  pictures: { shed: [700, 130, shed], band: [700, 48, band], owner: [700, 62, owner], service: [560, 62, service], number: [280, 103, number], parking: [54, 66, parking], ...Object.fromEntries(strips.map((s) => [s.name, s.draw])) },
  street: [['clear', 'N', 15.3, 11.5, 1.5, 'tree']],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '13_13': { 14443: yard } };
