// The telephone building (ΟΤΕ, now Cosmote) on Αχαρνών. Measured on Mapillary 546084093381086, 380285427398809, 1418438395263437, 3118880425054338, 419559133306716, 380468390549843 and 505704557841890 (all February 2022).
// The photographs put its north side some 3 m further in than the map does, behind a forecourt with clipped trees: the ring follows them.
// One portrait has one height: the ring is the tower, and the wings, all lower, stand round it as boxes.
// Left out at the far ends, because parts must stay within 20 m of the ring: the last windows in the side street and the last downpipe on Αχαρνών.
import { film, ground, says } from './draw.js';

const AT = [-372, -5252];
/** p metres in from Αχαρνών, q metres along it to the south: every mass of the house is square to these two. */
const spot = (p, q, sort) => [+(3.4 + 0.9545 * p - 0.299 * q).toFixed(2), +(-10.8 + 0.299 * p + 0.9545 * q).toFixed(2), sort];
const on = (p, q) => [q - 2.75, 4.7 - p];
const mass = (p0, p1, q0, q1, y0, y1, col) => ['G', q0 + 10, q1 + 10, y0, y1, -Math.max(p0, p1), -Math.min(p0, p1), col];

const PINK = 0xe2d0c4, LEDGE = 0xd9cabd, COPPER = 0x8a6153, MARBLE = 0xd3d2cc, STEEL = 0xd4d3cd, RUST = 0x5d3630, BRICK = 0x7d5c50;
const HIGH = 13.8, LOW = 9.7, TOWER = 20.9;

const strip = (n) => (g, w, h) => {
  ground(g, w, h, '#6a4339'); const b = w / n;
  for (let k = 0; k < n; k++) for (let r = 0; r < 3; r++) (g.fillStyle = ['#2c2a2b', '#3a3636', '#4b4542', '#302d2f', '#574e49'][(k * 7 + r * (k % 3)) % 5]), g.fillRect(k * b + 2, (r * h) / 3 + 2, b - 4, h / 3 - 4);
};
const sash = (n) => (g, w, h) => {
  ground(g, w, h, '#6e4238'); const b = w / n;
  for (let k = 0; k < n; k++) for (let r = 0; r < 4; r++) (g.fillStyle = r % 2 ? '#39383a' : '#2b2b2e'), g.fillRect(k * b + 5, (r * h) / 4 + 4, b - 10, h / 4 - 6);
};
function logo(g, w, h) {
  ground(g, w, h, '#dcdedd'); const x = h * 0.55, y = h * 0.5, r = h * 0.36;
  (g.lineWidth = r * 0.5), (g.lineCap = 'round');
  for (const [col, a, z] of [['#1d5f9e', 1.7, 4.1], ['#2fa39a', 4.1, 5.6], ['#6db52d', 5.6, 7.7]]) (g.strokeStyle = col), g.beginPath(), g.arc(x, y, r * 0.72, a, z), g.stroke();
  const f = g.createLinearGradient(h * 1.1, 0, w, 0); f.addColorStop(0, '#5aa82f'), f.addColorStop(0.6, '#2d8c74'), f.addColorStop(1, '#1f5f9c');
  says(g, 'COSMOTE', w * 0.62, h * 0.53, w * 0.7, 'plain', h * 0.6, f, 800);
}
function swoosh(g, w, h) {
  ground(g, w, h, '#dcdedd'); g.fillStyle = '#86b92c'; g.beginPath(), g.moveTo(0, h), g.quadraticCurveTo(w * 0.15, 0, w * 0.55, 0), g.lineTo(w, 0), g.lineTo(w, h), g.fill();
  g.fillStyle = '#24508c'; g.beginPath(), g.moveTo(w * 0.52, h), g.quadraticCurveTo(w * 0.62, h * 0.2, w * 0.86, 0), g.lineTo(w, 0), g.lineTo(w, h), g.fill();
}
function green(g, w, h) {
  ground(g, w, h, '#e2d0c4'); (g.strokeStyle = '#3f9d35'), (g.lineWidth = h * 0.1);
  for (const r of [0.4, 0.22]) g.beginPath(), g.arc(h * 0.5, h * 0.5, h * r, 0.7, 5.6), g.stroke();
  says(g, 'COSMOTE', w * 0.6, h * 0.54, w * 0.74, 'plain', h * 0.62, '#3f9d35', 800);
}
function portal(g, w, h) {
  ground(g, w, h, '#a39a92'); (g.fillStyle = '#cfc4ba'), g.beginPath(), g.moveTo(0, 0), g.lineTo(w * 0.5, h * 0.2), g.lineTo(w * 0.5, h * 0.9), g.lineTo(0, h), g.fill();
  (g.fillStyle = '#1b1c1e'), g.fillRect(w * 0.52, h * 0.1, w * 0.46, h * 0.84);
  (g.fillStyle = '#5b6164'); for (let k = 0; k < 5; k++) g.fillRect(w * (0.54 + 0.1 * k), h * 0.24, 4, h * 0.7); g.fillRect(w * 0.52, h * 0.24, w * 0.46, 4);
}
function glazed(g, w, h) {
  ground(g, w, h, '#8a4a3c'); g.fillStyle = '#54605c';
  for (const x of [0.07, 0.53]) for (const [y, a] of [[0.03, 0.17], [0.24, 0.34], [0.61, 0.34]]) g.fillRect(w * x, h * y, w * 0.4, h * a);
}
const leaves = (g, w, h) => { ground(g, w, h, '#a9a8a4'); g.fillStyle = '#c3c2bd'; g.fillRect(5, 5, w / 2 - 7, h - 5), g.fillRect(w / 2 + 2, 5, w / 2 - 7, h - 5); g.fillStyle = '#4b4b4b'; g.fillRect(w / 2 + 6, h * 0.5, 5, 14); };
function entry(g, w, h) {
  ground(g, w, h, '#c08f7c'); (g.fillStyle = '#a87665'); for (const x of [0.05, 0.16, 0.78, 0.9]) g.fillRect(w * x, 0, 5, h);
  (g.fillStyle = '#4a3c38'), g.fillRect(w * 0.24, h * 0.03, w * 0.52, h); g.fillStyle = '#23262a';
  for (let k = 0; k < 4; k++) for (let r = 0; r < 5; r++) g.fillRect(w * (0.26 + 0.122 * k), h * (0.06 + 0.185 * r), w * 0.1, h * 0.16);
}
/** What is sprayed on it in the photographs is a slogan: here it is strokes. */
function slabs(g, w, h) {
  ground(g, w, h, '#d3d2cc'); for (let r = 0; r < 5; r++) for (let k = 0; k < 9; k++) (g.fillStyle = ['#d8d7d2', '#cbcac4', '#d2cfc6'][(k * 5 + r * 2) % 3]), g.fillRect((k * w) / 9 + 1, (r * h) / 5 + 1, w / 9 - 2, h / 5 - 2);
  (g.strokeStyle = '#2f9a55'), (g.lineWidth = 5), g.beginPath(); for (let k = 0; k < 5; k++) g.moveTo(w * (0.06 + 0.06 * k), h * 0.42), g.quadraticCurveTo(w * (0.13 + 0.06 * k), h * (0.3 + 0.09 * (k % 3)), w * (0.08 + 0.06 * k), h * 0.62); g.stroke();
}
function container(g, w, h) {
  ground(g, w, h, '#dedcd4'); g.fillStyle = '#b4b1a8'; for (let x = 4; x < w; x += 13) g.fillRect(x, h * 0.07, 5, h * 0.86);
  (g.fillStyle = '#e4e2da'), g.fillRect(w * 0.36, h * 0.16, w * 0.17, h * 0.78), g.fillRect(w * 0.84, h * 0.16, w * 0.09, h * 0.78);
  (g.fillStyle = '#eceae4'), g.fillRect(w * 0.05, h * 0.13, w * 0.28, h * 0.33), (g.fillStyle = '#f0c419'), g.beginPath(), g.moveTo(w * 0.09, h * 0.27), g.lineTo(w * 0.115, h * 0.15), g.lineTo(w * 0.14, h * 0.27), g.fill();
  says(g, 'POWER', w * 0.24, h * 0.24, w * 0.16, 'plain', h * 0.13, '#1d1d1d', 800), says(g, 'GENERATORS', w * 0.19, h * 0.38, w * 0.26, 'plain', h * 0.12, '#1d1d1d', 800);
}

const seven = [0, 1, 2, 3, 4, 5, 6].map((k) => 2.15 + 1.75 * k), six = [0, 1, 2, 3, 4, 5].map((k) => 2.2 + 1.65 * k);
const north = Array.from({ length: 21 }, (_, k) => 1.2 + 1.92 * k).filter((u) => u > 4 && u < 35.4);
const stair = (p0, p1, y0, y1, q) => Array.from({ length: 7 }, (_, k) => mass(p0 + ((p1 - p0) * k) / 7, p0 + ((p1 - p0) * (k + 1)) / 7, q, q + 1.1, y0 + ((y1 - y0) * k) / 7, y0 + ((y1 - y0) * k) / 7 + 0.2, RUST));

const exchange = {
  name: 'acharnon-h18 exchange', at: AT, seed: 31525, levels: 6, gf: 4.9, fh: 3.2, back: 0, first: 9, paint: PINK, slab: [0.2, LEDGE],
  ring: [spot(4.7, 2.75, 1), spot(19, 2.75, 1), spot(19, 18.9, 1), spot(4.7, 18.9, 1)],
  frames: {
    U: { wall: 0 }, E: { wall: 1 }, S: { wall: 2 }, T: { wall: 3 },
    P: { wall: 3, from: on(6.8, -1.35), to: on(6.8, 2.75) }, N: { wall: 3, from: on(43, -1.35), to: on(6.8, -1.35) },
    G: { wall: 3, from: on(0, -10), to: on(0, 40.7) },
    F: { wall: 3, from: on(43, -1.35), to: on(-3, -1.35) }, C: { wall: 3, from: on(-3.9, -10), to: on(-3.9, 40) }, M: { wall: 3, from: on(-2.2, -5.65), to: on(-2.2, 2.4) },
  },
  storeys: { 0: [[14.3, 'blind']], 1: [[16.15, 'blind']], 2: [[14.3, 'blind']], 3: [[16.15, 'blind']] },
  plain: ['U', 'E', 'S', 'T'].map((f) => [f, 0, null, -0.8, 4.9, 0, PINK]),
  panes: [],
  boxes: [
    mass(0, 4.8, 3.8, 12.5, -0.8, LOW, PINK), mass(0, 18, 12.5, 40.77, -0.8, HIGH, PINK), mass(6.8, 43, -1.35, 2.75, -0.8, LOW, PINK), mass(19, 43, 2.75, 15, -0.8, HIGH, PINK), mass(18, 43.5, 15, 40.77, -0.8, LOW, PINK),
    mass(10.9, 19, 2.75, 18.9, TOWER, 24.5, PINK), mass(4.7, 10.9, 6.2, 18.9, TOWER, 24.48, PINK),
    mass(-0.4, 18.2, 12.1, 38, HIGH - 0.3, HIGH + 0.05, LEDGE), mass(19, 38.2, 2.4, 15.3, HIGH - 0.3, HIGH + 0.04, LEDGE), mass(4.3, 19.4, 2.35, 19.3, TOWER - 0.3, TOWER + 0.05, LEDGE),
    mass(-0.4, 4.7, 3.4, 12.5, LOW - 0.3, LOW + 0.06, LEDGE), mass(6.4, 38.2, -1.75, 2.75, LOW - 0.5, LOW + 0.06, LEDGE),
    mass(-0.1, 0, 5.8, 22.5, 5.78, 5.95, LEDGE), mass(-0.1, 0, 23, 37.8, 5.78, 5.95, LEDGE), mass(-0.1, 0, 12.8, 22.5, 10.03, 10.2, LEDGE), mass(-0.1, 0, 23, 37.8, 10.03, 10.2, LEDGE),
    mass(-0.18, 0, 4.5, 4.68, -0.4, 9, COPPER), mass(-0.18, 0, 22.67, 22.85, -0.4, 12.9, COPPER), mass(4.52, 4.7, 3.05, 3.23, 4, 20.2, COPPER), mass(6.95, 7.13, -1.53, -1.35, -0.4, 8.9, COPPER), mass(18.9, 19.08, -1.53, -1.35, -0.4, 8.9, COPPER),
    mass(-0.25, 0, 8, 22.6, 3.25, 4.2, 0xdcdedd),
    // the marble stairs: from the forecourt up to the south, and from the landing there up to the door
    mass(-2.2, -1.9, -5.65, 2.4, -0.4, 2.9, MARBLE), mass(-1.9, 1, -2.9, 2.4, -0.4, 2.2, MARBLE), mass(-1.9, 4.7, 2.4, 2.7, -0.4, 4.6, MARBLE), mass(1, 1.3, -4.6, -1.35, -0.4, 3, MARBLE),
    ...Array.from({ length: 8 }, (_, k) => mass(-1.9, 1, -5.3 + 0.3 * k, -2.9, -0.4, 0.27 * (k + 1), k % 2 ? 0xc6c5bf : 0xdad9d4)),
    ...Array.from({ length: 9 }, (_, k) => mass(1 + 0.45 * k, 6.8, -1.05, 2.4, 2.2, 2.2 + 0.26 * (k + 1), k % 2 ? 0xc6c5bf : 0xdad9d4)),
    ...[[0.4, 1.1, 3.2], [1.1, 2.05, 4.1], [2.05, 3.1, 4.7], [3.1, 3.95, 5.2], [3.95, 5.9, 5.8], [5.9, 6.8, 4.6]].map(([a, z, y]) => mass(a, z, -1.35, -1.05, -0.4, y, MARBLE)),
    ['P', 0.4, 3.6, 7.6, 7.78, 0, 0.95, LEDGE],
    // the escape stairs
    ...[[30.4, -2.4], [36.6, -2.4], [30.4, -4.1], [36.6, -4.1]].map(([p, q]) => mass(p, p + 0.2, q, q + 0.2, -0.4, 8.6, STEEL)),
    ...[2.9, 5.7, 8.4].flatMap((y) => [mass(30.4, 36.8, -4.1, -3.95, y, y + 0.18, STEEL), mass(30.4, 36.8, -2.35, -2.2, y, y + 0.18, STEEL)]),
    mass(30.6, 32, -3.9, -1.4, 2.9, 3.02, RUST), mass(35.2, 36.6, -3.9, -1.4, 5.7, 5.82, RUST), ...stair(36.4, 32, 0, 2.9, -3.8), ...stair(32, 35.2, 2.9, 5.7, -2.7), ...stair(35.2, 31, 5.7, 8.4, -3.8),
    ...[[7.4, 13.4], [18, 24.4]].map(([a, z]) => mass(-3.9, -1.5, a, z, -0.3, 2.8, 0xdedcd4)),
    ...[16.1, 10.2, 7, 3.4].map((p) => mass(p - 0.6, p + 0.6, -6.1, -4.9, -0.3, 0.45, BRICK)),
  ],
  boards: [
    // the ledges stop short of the far ends for the same 20 m: their faces go on as boards, which are measured from the middle
    ['G', 34, 50.77, HIGH - 0.3, HIGH + 0.05, 0.42, 'ledge'], ['G', 33, 49.7, 5.78, 5.95, 0.12, 'ledge'], ['G', 33, 49.7, 10.03, 10.2, 0.12, 'ledge'], ['F', 0, 30, LOW - 0.5, LOW + 0.06, 0.42, 'ledge'], ['F', 0, 24, HIGH - 0.3, HIGH + 0.04, -3.73, 'ledge'],
    ...[17.5, 13.9, 10.4].flatMap((y) => [...seven.filter((u) => y > 13 || u < 9).map((u) => ['T', u, u + 1.05, y, y + 1.9, 0.05, 'sash']), ...six.map((u) => ['U', u, u + 1, y, y + 1.9, 0.05, 'sash'])]),
    ...[10.6, 12.35].map((u) => ['T', u, u + 1.05, 21.8, 23.5, 0.05, 'sash']), ...six.slice(0, 3).map((u) => ['U', u, u + 1, 21.8, 23.5, 0.05, 'sash']),
    ...north.map((u) => ['N', u, u + 1.25, 5.2, 6.6, 0.05, 'low']),
    ...[7.9, 9.5, 11.1, 13.3, 17.1, 18.9, 20.7].map((q) => ['G', q + 10, q + 11.3, 0.4, 2.95, 0.05, 'pale', 0.1]), ['G', 25, 26.8, 0, 2.95, 0.05, 'door', 0.1],
    ['G', 16, 32.3, 5.95, 7.4, 0.05, 'long'], ['G', 33.2, 49.5, 5.95, 7.4, 0.05, 'long'], ['G', 22.9, 32.3, 10.2, 11.7, 0.05, 'short'], ['G', 33.2, 49.5, 10.2, 11.7, 0.05, 'long'],
    ['G', 23.3, 27.3, 3.27, 4.18, 0.28, 'logo', 0.6], ['G', 30.2, 32.58, 3.27, 4.18, 0.28, 'swoosh', 0.4],
    ['G', 14.8, 16.1, 0.7, 2.9, 0.05, 'sash'], ...[[29.6, 31], [31.5, 33], [33.7, 35.2], [35.7, 37.1]].map(([a, z], k) => ['G', a + 10, z + 10, k ? 0.7 : 0, 2.9, 0.05, 'sash']), 
    ['N', 14.6, 23, 0, 3.05, 0.05, 'portal', 0.1], ['N', 16.7, 21.4, 3.45, 4.55, 0.1, 'green', 0.4],
    ['N', 24.7, 26.4, 0, 2.4, 0.05, 'leaves'], ['N', 27.6, 29.3, 0, 2.4, 0.05, 'leaves'], ['F', 37.1, 38.7, 0, 2.7, 0.05, 'leaves'], ['F', 40.2, 41.2, 0, 2.4, 0.05, 'leaves'],
    ['P', 0.6, 3.3, 4.55, 7.3, 0.05, 'entry'], ['M', 0, 8.05, 0, 2.88, 0.04, 'slabs'], ['C', 17.4, 23.4, 0, 2.78, 0.04, 'container'], ['C', 28, 34.4, 0, 2.78, 0.04, 'container'],
  ],
  pictures: { ledge: [16, 16, (g, w, h) => ground(g, w, h, '#d9cabd')], long: [690, 62, strip(13)], short: [400, 64, strip(7)], logo: [440, 100, logo], swoosh: [220, 84, swoosh], green: [420, 98, green], portal: [420, 152, portal], leaves: [130, 190, leaves], entry: [250, 254, entry], slabs: [560, 200, slabs], sash: [130, 190, sash(2)], low: [130, 146, sash(2)], pale: [140, 270, film(1, '#a9c4b6')], door: [200, 320, glazed], container: [540, 252, container] },
  street: [
    ['clear', 'G', 23.7, 8.5, 3, 'tree'], ['clear', 'G', 33.2, 8.6, 3, 'tree'], ['clear', 'G', 42.7, 8.7, 3, 'tree'],
    ['cypress', 'G', 8.8, 3.3, 0.5], ['cypress', 'G', 13.3, 1.1, 0.5], ['thicket', 'G', 11.2, 3.1, 0.6],
    ...[15.5, 18.9, 23.9, 29.9].map((u) => ['bush', 'N', u, 4.6, 1.8]), ...[26.9, 32.8, 36, 39.6].map((u) => ['cypress', 'F', u, 4.15, 0.35]),
  ],
  glows: [['G', 25.5, 1.3, 3.4, 5, 2.4, 1.2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_6': { 31525: exchange } };
