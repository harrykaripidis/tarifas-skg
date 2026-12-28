// The office block at Αχαρνών 282 with the purple London front. Measured on Mapillary 1028254507777388 and 134126339164271 (April 2022), 499622328558079 and 937824733459426 (February 2022), and on 676236353630914.
// The wall to the side street in the north is in none of them: it is left plain.
import { BIG, CAFE, OFFICE, ground, says } from './draw.js';

const AT = [-431, -3644];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

const stones = (rows, seed) => (g, w, h) => {
  ground(g, w, h, '#6f6b62'); const r = dice(seed), b = h / rows;
  for (let k = 0; k < rows; k++) for (let x = -b * r(); x < w;) { const a = b * (0.9 + 1.7 * r()), c = 140 + 55 * r(); (g.fillStyle = `rgb(${c},${c - 6},${c - 18})`), g.fillRect(x + 1.5, k * b + 1.5, a - 3, b - 3), (g.fillStyle = 'rgba(40,36,30,.18)'), g.fillRect(x + 1.5, k * b + b * 0.7, a - 3, b * 0.24); x += a; }
};

function london(g, w, h) {
  const f = g.createLinearGradient(0, 0, w, 0); for (const [at, c] of [[0, '#4a2150'], [0.3, '#54285f'], [0.62, '#8a4f8e'], [0.85, '#a8649a'], [1, '#5d3a74']]) f.addColorStop(at, c); (g.fillStyle = f), g.fillRect(0, 0, w, h);
  const low = g.createLinearGradient(0, 0, 0, h); low.addColorStop(0, 'rgba(45,20,70,.55)'), low.addColorStop(0.6, 'rgba(0,0,0,0)'), low.addColorStop(1, 'rgba(225,120,130,.45)'), (g.fillStyle = low), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#e8b552'), g.beginPath(), g.arc(w * 0.165, h * 0.62, h * 0.5, Math.PI, 0), g.fill();
  (g.strokeStyle = '#8c4a2c'), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * 0.165, h * 0.42), g.bezierCurveTo(w * 0.15, h * 0.3, w * 0.182, h * 0.28, w * 0.165, h * 0.15), g.stroke();
  g.fillStyle = '#8a3042'; g.fillRect(w * 0.49, h * 0.7, w * 0.07, h * 0.3), g.fillRect(w * 0.495, h * 0.5, w * 0.012, h * 0.3), g.fillRect(w * 0.54, h * 0.56, w * 0.012, h * 0.3), g.fillRect(w * 0.6, h * 0.66, w * 0.012, h * 0.34);
  g.beginPath(), g.moveTo(w * 0.596, h * 0.68), g.lineTo(w * 0.606, h * 0.4), g.lineTo(w * 0.616, h * 0.68), g.fill();
  (g.fillStyle = '#3a2350'), g.fillRect(w * 0.885, h * 0.3, w * 0.03, h * 0.7), g.beginPath(), g.moveTo(w * 0.883, h * 0.3), g.lineTo(w * 0.9, h * 0.04), g.lineTo(w * 0.917, h * 0.3), g.fill();
  (g.fillStyle = '#f0dfc0'), g.beginPath(), g.arc(w * 0.9, h * 0.42, h * 0.075, 0, 7), g.fill();
  g.lineJoin = 'round'; says(g, 'London', w * 0.165, h * 0.7, w * 0.27, 'brush', h * 0.56, '#fff'), (g.strokeStyle = '#1d1420'), (g.lineWidth = 9), g.strokeText('London', w * 0.165, h * 0.7, w * 0.27), g.fillStyle = '#fff', g.fillText('London', w * 0.165, h * 0.7, w * 0.27);
  (g.strokeStyle = 'rgba(30,15,40,.35)'), (g.lineWidth = 1); for (const x of [0.36, 0.58, 0.79]) g.beginPath(), g.moveTo(w * x, 0), g.lineTo(w * x, h), g.stroke();
}
function hookah(g, w, h) {
  ground(g, w, h, '#34182f'); (g.fillStyle = '#e0a63c'), g.beginPath(), g.arc(w * 0.5, h * 0.12, w * 0.36, Math.PI, 0), g.fill();
  (g.strokeStyle = g.fillStyle = '#c98a35'), (g.lineWidth = 3); g.fillRect(w * 0.46, h * 0.3, w * 0.09, h * 0.4), g.beginPath(), g.ellipse(w * 0.5, h * 0.76, w * 0.19, h * 0.075, 0, 0, 7), g.fill(), g.fillRect(w * 0.38, h * 0.28, w * 0.25, h * 0.03);
  g.beginPath(), g.moveTo(w * 0.5, h * 0.6), g.bezierCurveTo(w * 0.05, h * 0.55, w * 0.1, h * 0.85, w * 0.3, h * 0.9), g.stroke();
}
function number(g, w, h) { ground(g, w, h, '#1b1216'); says(g, '282', w * 0.56, h * 0.42, w * 0.3, 'slab', h * 0.62, '#c08a3a'); (g.fillStyle = '#8a6430'), g.fillRect(w * 0.47, h * 0.8, w * 0.18, 3); }

function lab(g, w, h) {
  ground(g, w, h, '#4668b4'); (g.fillStyle = '#f2c02e'), g.beginPath(), g.moveTo(0, 0), g.lineTo(w * 0.2, 0), g.quadraticCurveTo(w * 0.26, h * 0.6, w * 0.13, h * 0.72), g.lineTo(0, h * 0.72), g.fill();
  for (const [t, x, y] of [['C', 0.07, 0.17], ['D', 0.07, 0.5], ['C', 0.145, 0.34]]) says(g, t, w * x, h * y, w * 0.1, 'plain', h * 0.32, '#c5762a', 800);
  says(g, 'άλφα διαγνωστική', w * 0.61, h * 0.19, w * 0.72, 'plain', h * 0.23, '#f0c84a', 800), says(g, 'μικροβιολογικό ιατρείο', w * 0.61, h * 0.44, w * 0.7, 'plain', h * 0.18, '#f0c84a');
  says(g, 'ΑΙΜΑΤΟΛΟΓΙΚΟ - ΟΡΜΟΝΟΛΟΓΙΚΟ', w * 0.6, h * 0.68, w * 0.74, 'plain', h * 0.13, '#f3dc8a'), says(g, 'ΒΙΟΧΗΜΙΚΟ - ΑΝΟΣΟΛΟΓΙΚΟ - ΝΕΟΠΛ. ΔΕΙΚΤΕΣ', w * 0.5, h * 0.87, w * 0.95, 'plain', h * 0.13, '#f3dc8a');
}
function piatsa(g, w, h) { ground(g, w, h, '#17171a'); says(g, 'piatsa', w * 0.5, h * 0.36, w * 0.92, 'brush', h * 0.6, '#c3222f', 800), says(g, 'café snack', w * 0.62, h * 0.8, w * 0.6, 'plain', h * 0.22, '#d9d6d0'); }

function louvres(g, w, h) {
  ground(g, w, h, '#232326'); for (const x of [0.05, 0.27]) (g.fillStyle = '#0f1012'), g.fillRect(w * x, h * 0.2, w * 0.14, h * 0.62), (g.fillStyle = '#75828a'), g.fillRect(w * x + 5, h * 0.24, w * 0.14 - 8, h * 0.54);
  (g.fillStyle = '#121214'), g.fillRect(w * 0.5, 0, w * 0.48, h), (g.fillStyle = '#34343a'); for (let y = 3; y < h; y += 8) g.fillRect(w * 0.5, y, w * 0.48, 3);
}
/** The shop beside the stairs stands empty: no lit room may show behind its glass. */
function vacant(g, w, h) {
  ground(g, w, h, '#8b8d88'); const pane = (x, y, a, b) => { const f = g.createLinearGradient(x, y, x + a, y + b); f.addColorStop(0, '#4a4e50'), f.addColorStop(1, '#25282a'), (g.fillStyle = '#c4c5c1'), g.fillRect(x - 3, y - 3, a + 6, b + 6), (g.fillStyle = f), g.fillRect(x, y, a, b); };
  pane(w * 0.02, h * 0.02, w * 0.33, h * 0.14), pane(w * 0.03, h * 0.2, w * 0.31, h * 0.78), pane(w * 0.38, h * 0.02, w * 0.6, h * 0.78);
  (g.fillStyle = '#c4c5c1'), g.fillRect(w * 0.03, h * 0.75, w * 0.31, 6), g.fillRect(w * 0.31, h * 0.55, 6, 22), (g.fillStyle = '#e4e4df'), g.fillRect(w * 0.39, h * 0.6, w * 0.08, h * 0.13);
}
function upper(g, w, h) { ground(g, w, h, '#c4c5c1'); for (const [x, a] of [[0.015, 0.36], [0.395, 0.59]]) { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#54595b'), f.addColorStop(1, '#303436'), (g.fillStyle = f), g.fillRect(w * x, h * 0.03, w * a, h * 0.94); } }
/** The light box over the door has lost its face: the lamp holders stand open. */
function gutted(g, w, h) {
  ground(g, w, h, '#a9aca8'); (g.strokeStyle = '#6d6f6c'), (g.lineWidth = 2); for (const y of [0.25, 0.5, 0.75]) g.beginPath(), g.moveTo(0, h * y), g.lineTo(w, h * y), g.stroke();
  (g.fillStyle = '#4b4238'); for (const x of [0.3, 0.6, 0.86]) for (const y of [0.25, 0.5, 0.75]) g.fillRect(w * x, h * y - 5, 15, 9); (g.strokeStyle = '#3a3b3b'), (g.lineWidth = 6), g.strokeRect(0, 0, w, h);
}

const GREY = 0xa6a8a1, PALE = 0xb2b3ab, BLACK = 0x1d1d20, WHITE = 0xd9dad6, GF = 5.6, FH = 2.95;
const ring = [[2.8, 11.8, 1], [-6.8, 11.4, 1], [-7.7, -5.9, 2], [-7.3, -7.1, 1], [-6.0, -7.5, 1], [3.7, -7.3, 0], [3.5, -2.8, 2], [-0.5, -3.0, 2], [-0.5, -0.1, 2], [0.9, -0.2, 2], [1.2, 7.2, 2], [3.0, 7.3, 0]];
const long = (k) => { const a = ring[k], b = ring[(k + 1) % ring.length]; return Math.hypot(b[0] - a[0], b[1] - a[1]); };
// Each front is two blocks with a groove between them: [front, block from, to, windows from, to, how many lights]
const blocks = [['B', 0, 8.95, 0.9, 8.5, 7], ['B', 9.55, 17.36, 9.95, 16.3, 6], ['A', 0.02, 5.12, 0.4, 4.95, 4], ['A', 5.55, 9.58, 5.7, 8.7, 3]];
const floors = [0, 1, 2, 3].map((k) => GF + FH * k), TOP = GF + FH * 4;
const strips = blocks.flatMap(([f, a, z, u0, u1, n], j) => {
  const e = j * 0.006; // the blocks meet at the corner of the house: a hair apart, or their tops flicker
  return [...floors.flatMap((y) => [
    [f, a, z, y + e, y + 0.98 + e, 0, 0.26, PALE], [f, a, z, y + 0.04 + e, y + 0.2 + e, 0.26, 0.36, GREY], [f, a, z, y + 0.32 + e, y + 0.48 + e, 0.26, 0.36, GREY],
    [f, u0, u1, y + 0.98 + e, y + 1.05 + e, 0, 0.12, WHITE], [f, u0, u1, y + 2.4, y + 2.46, 0, 0.1, WHITE],
    ...Array.from({ length: n + 1 }, (_, i) => { const u = u0 + ((u1 - u0) * i) / n; return [f, u - 0.035, u + 0.035, y + 1.05, y + 2.4, 0, 0.1, WHITE]; }),
  ]), [f, a, z, TOP - 0.3 + e, TOP + 0.75 + e, 0, 0.34, PALE]];
});

const house = {
  name: 'acharnon-h14 london', at: AT, seed: 16840, levels: 5, gf: GF, fh: FH, back: 0, first: 9, sun: false, paint: 0x9b9d96, slab: [0.2, PALE], ring, worn: 0.35,
  frames: { A: { wall: 0 }, B: { wall: 1 }, C: { wall: 2 }, D: { wall: 3 }, N: { wall: 4 }, P: { wall: 0, from: [-5.2, 0.12], to: [0, 0.12] } },
  storeys: Object.fromEntries([0, 1, 2, 3, 4, 6, 7, 8, 9, 10].map((k) => [k, [[long(k), 'blind']]])),
  plain: [
    ['B', 0, 7.5, -0.8, GF, 0, 0x2a1d29], ['B', 7.5, null, -0.8, GF, 0, BLACK], ['A', 0, 5.2, -0.8, GF, 0, BLACK], ['A', 5.2, null, -0.8, GF, 0, 0x8b8d88],
    ['C', 0, null, -0.8, GF, 0, GREY], ['D', 0, null, -0.8, GF, 0, GREY], ['N', 0, null, -0.8, GF, 0, GREY],
  ],
  panes: [
    ...blocks.flatMap(([f, , , u0, u1, n]) => floors.map((y, k) => [f, u0, u1, y + 1, y + 2.42, 0.04, BIG, OFFICE, n, k + 1])),
    ['B', 1.15, 6.3, 0.1, 2.85, 0.05, BIG, CAFE, 3], ['B', 9.6, 15.6, 0.55, 2.8, 0.05, BIG, CAFE, 4], ['A', 0.95, 4.8, 0.45, 2.85, 0.05, BIG, CAFE, 2],
  ],
  boxes: [
    ...strips,
    ['B', 7.6, 17.72, 4.82, 5.42, 0, 0.34, 0x8d897e], ['A', -0.34, 5.1, 4.825, 5.415, 0, 0.34, 0x8d897e], ['B', 16.2, 17.5, -0.8, 4.82, 0, 0.12, 0x8d897e], ['A', -0.12, 0.8, -0.8, 4.815, 0, 0.12, 0x8d897e],
    ['B', 7.42, 7.6, -0.8, 5.5, 0, 0.3, 0x55565a], ['A', 0, 5.15, 3.42, 3.56, 0, 1, 0x2b2c2f], ['A', 8.8, 9.58, -0.8, GF, 0, 0.12, GREY], ['A', 5.2, 5.55, -0.8, GF, 0, 0.12, GREY],
    ['A', 5.6, 8.75, 2.75, 3.6, 0, 0.25, 0x6f716e], ['B', 9.5, 15.7, 0.1, 0.5, 0.1, 0.5, 0x7d5638],
    ['B', 4.4, 8.75, 5.75, 7.25, 0.36, 0.5, 0x3f5c9f], ['B', 1.7, 2.6, 6.45, 7.05, 0.36, 0.85, 0xc9c6b8], ['B', 11.9, 12.7, 6.45, 7.0, 0.36, 0.8, 0xc9c6b8], ['B', 11, 11.8, 9.6, 10.1, 0.36, 0.8, 0xc9c6b8],
    // the frame of the canvas roof, under the cloth
    ['B', 8, 17.7, 3.12, 3.32, 5.1, 5.25, BLACK], ...[8, 9.6, 11.2, 12.8, 14.4, 16, 17.58].map((u) => ['B', u, u + 0.1, 3.12, 3.28, 0.1, 5.1, BLACK]), ...[8, 12.8, 17.58].map((u) => ['B', u, u + 0.1, -0.4, 3.12, 5.1, 5.22, BLACK]),
  ],
  cloths: [['B', 0, 7.4, 4.05, 3.4, 1.35, 0xb3a89c, 0.3], ['B', 8, 17.7, 3.75, 5.2, 0.4, 0xcfc6b2]],
  rounds: [[10.3, 0.95], [12.5, 1.25], [14.3, 0.95]].flatMap(([u, r]) => [['B', u, 7.4, r, 2.2, 2.3, 0x7d6a72], ['B', u, 7.4, r * 0.55, 2.3, 2.48, 0x7d6a72], ['B', u, 7.4, 0.04, -0.3, 2.2, 0x3a3a3c]]),
  rails: [['B', 8.6, 16.4, -0.1, 1.1, 8.6, 'bars', 0x1c1d20]],
  boards: [
    ['B', 0, 7.4, 4.1, 5.45, 0.08, 'acharnon-h14 london', 0.35], ['B', 0.05, 0.95, 0, 2.95, 0.06, 'acharnon-h14 hookah', 0.1], ['B', 0.95, 7.4, 2.95, 3.6, 0.06, 'acharnon-h14 number'],
    ['B', 4.42, 8.73, 5.77, 7.23, 0.52, 'acharnon-h14 lab', 0.15], ['P', 2.2, 4.4, 3.5, 4.75, 0.06, 'acharnon-h14 piatsa', 0.3],
    ['B', 7.62, 17.7, 4.84, 5.4, 0.36, 'acharnon-h14 band'], ['A', -0.32, 5.08, 4.84, 5.4, 0.36, 'acharnon-h14 band'], ['B', 16.22, 17.48, -0.1, 4.8, 0.14, 'acharnon-h14 pillar'], ['A', -0.1, 0.78, -0.1, 4.8, 0.14, 'acharnon-h14 pillar'],
    ['A', 0.85, 5.1, 3.58, 4.8, 0.06, 'acharnon-h14 louvres'], ['A', 5.62, 8.73, 2.77, 3.58, 0.27, 'acharnon-h14 gutted'], ['A', 5.62, 8.73, 0, 2.73, 0.05, 'acharnon-h14 vacant'], ['A', 5.62, 8.73, 3.65, 5.1, 0.05, 'acharnon-h14 upper'],
  ],
  pictures: {
    'acharnon-h14 london': [700, 128, london], 'acharnon-h14 hookah': [90, 290, hookah], 'acharnon-h14 number': [450, 46, number], 'acharnon-h14 lab': [480, 162, lab], 'acharnon-h14 piatsa': [240, 136, piatsa],
    'acharnon-h14 band': [640, 48, stones(3, 7)], 'acharnon-h14 pillar': [100, 400, stones(17, 23)], 'acharnon-h14 louvres': [380, 110, louvres], 'acharnon-h14 gutted': [280, 74, gutted], 'acharnon-h14 vacant': [320, 280, vacant], 'acharnon-h14 upper': [280, 130, upper],
  },
  glows: [['B', 3.7, 1.2, 3.2, 3, 2, 1], ['B', 12.6, 1.4, 3.4, 3, 2, 1.1], ['A', 2.9, 1.1, 2.6, 2.2, 1.9, 1]],
  street: [
    ['clear', 'B', 1.4, 9.3, 1.5, 'tree'], ['clear', 'B', 10.9, 9.2, 1.5, 'tree'], ['mulberry', 'B', 1.8, 6.2, 1], ['mulberry', 'B', 9.5, 6.3, 0.9], ['mulberry', 'B', 15.6, 6.3, 1],
    ...[1.2, 2.5, 3.8, 5].map((u) => ['thicket', 'B', u, 8.3, 0.24]), ['bush', 'B', 6.3, 8.1, 0.5], ['planter', 'B', 0.3, 4.4], ['planter', 'B', -0.5, 4.9],
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_12': { 16840: house } };
