// Ιερά Οδός, the black clothes shop on the corner of the side street. Measured on Mapillary 1013918799501945, 1099215037295743, 142299428289764, 1057297618183759, 1662175974141760 and 1073106423417290 (February 2022).
import { BIG, CLOTHES, ground, says } from './draw.js';

const AT = [-2113, -617];
const BLACK = 0x151415, EDGE = 0x1d1c1d, WHITE = 0xc8c4bb;

function sign(g, w, h) {
  ground(g, w, h, '#3b3d42');
  says(g, 'SCAPEGRACE', w * 0.52, h * 0.54, w * 0.62, 'plain', h * 0.86, '#d9d8d2', 400);
  says(g, 'Shop', w * 0.07, h * 0.3, w * 0.08, 'plain', h * 0.2, '#c9c8c2', 400), says(g, 'Online', w * 0.07, h * 0.55, w * 0.08, 'plain', h * 0.2, '#c9c8c2', 400);
  (g.strokeStyle = '#d9d8d2'), (g.lineWidth = 2);
  for (let k = 0; k < 3; k++) g.beginPath(), g.arc(w * 0.87, h * (0.3 + 0.2 * k), h * 0.11, 0, 7), g.stroke();
  g.strokeRect(w * 0.88, h * 0.2, w * 0.01, h * 0.62);
}
/** Black arch on the black wall; only its edges catch the light. */
const arch = (blind) => (g, w, h) => {
  ground(g, w, h, '#0f0e0f');
  const m = w / 2.3, Y = (y) => h - y * m, r = w * 0.44;
  for (const [a, col] of [[r, '#242224'], [r - 0.06 * m, '#121112'], [r - 0.2 * m, '#201e20'], [r - 0.24 * m, '#0a090a']]) {
    (g.fillStyle = col), g.beginPath(), g.moveTo(w / 2 - a, Y(0.5)), g.lineTo(w / 2 - a, Y(2.75)), g.arc(w / 2, Y(2.75), a, Math.PI, 0), g.lineTo(w / 2 + a, Y(0.5)), g.fill();
  }
  (g.fillStyle = '#262426'), g.fillRect(w * 0.04, Y(2.8), w * 0.13, 5), g.fillRect(w * 0.83, Y(2.8), w * 0.13, 5), g.fillRect(w * 0.1, Y(0.55), w * 0.8, 5);
  if (!blind) return;
  const f = g.createLinearGradient(0, Y(2.85), w, Y(0.85)); f.addColorStop(0, '#a9bcbf'), f.addColorStop(1, '#8fa5a9'), (g.fillStyle = f), g.fillRect(w * 0.18, Y(2.85), w * 0.64, 2 * m);
  (g.fillStyle = '#e4e4df'), g.fillRect(w * 0.45, Y(0.83), w * 0.1, 0.24 * m), (g.fillStyle = '#b08a86'), g.fillRect(w * 0.48, Y(0.76), w * 0.04, 0.1 * m);
};
const blind = (g, w, h) => {
  ground(g, w, h, '#b9bfc3'); (g.fillStyle = '#d3d3ce'), g.fillRect(0, 0, w, 6), g.fillRect(0, 0, 5, h), g.fillRect(w - 5, 0, 5, h);
  (g.fillStyle = 'rgba(70,80,90,.25)'), g.fillRect(5, 6, w - 10, 7), g.fillRect(w * 0.5, 6, 2, h);
};
// the photographs show the way in as a dark hole, without the lit hall that the game puts behind a door
const door = (g, w, h) => {
  ground(g, w, h, '#0c0c0d'); (g.fillStyle = '#1b1e20'), g.fillRect(w * 0.08, h * 0.05, w * 0.38, h * 0.93), g.fillRect(w * 0.54, h * 0.05, w * 0.38, h * 0.93);
  (g.fillStyle = 'rgba(170,185,190,.12)'), g.fillRect(w * 0.16, h * 0.05, w * 0.1, h * 0.93), (g.fillStyle = '#77787a'), g.fillRect(w * 0.42, h * 0.5, 3, h * 0.16), g.fillRect(w * 0.56, h * 0.5, 3, h * 0.16);
};
const upper = [['S', 1.4, 2.8], ['S', 3.95, 5.3], ['S', 6.5, 7.85], ['I', 0.9, 2.3], ['I', 4.4, 5.9], ['I', 8.2, 9.6]];
const brackets = [['S', 3.1], ['S', 5.75], ['S', 8.5], ['I', 0.95], ['I', 4.1], ['I', 7.3], ['I', 10.2], ['S', 0.35]];

const black = {
  name: 'iera-odos-h4 black', at: AT, seed: 6492, levels: 2, gf: 6.2, fh: 4, back: 0, first: 9, sun: false, paint: BLACK, slab: [0.2, BLACK],
  ring: [[7.2, 3.8, 0], [2.9, 12.2, 2], [-6.5, 7.4, 1], [-2.2, -1, 1]],
  frames: { E: { wall: 0 }, B: { wall: 1 }, S: { wall: 2 }, I: { wall: 3 } },
  storeys: { 1: [[10.54, 'blind']], 2: [[9.45, 'blind']], 3: [[10.53, 'blind']] },
  // the back was never painted black: its old plaster shows above the low house next door
  plain: [['S', 0, null, -0.8, 6.2, 0, BLACK], ['I', 0, null, -0.8, 6.2, 0, BLACK], ['B', 0, null, -0.8, 10.2, 0.02, 0xb79c84, 0.5]],
  panes: [['I', 4.4, 6, 0.75, 3.2, 0.07, BIG, CLOTHES], ['I', 7.9, 9.5, 0.75, 3.2, 0.07, BIG, CLOTHES]],
  boxes: [
    ['I', 0.45, 0.72, -0.4, 3.3, 0, 0.12, EDGE], ['I', 2.28, 2.55, -0.4, 3.3, 0, 0.12, EDGE], ['I', 0.35, 2.65, 3.3, 3.65, 0, 0.2, EDGE],
    ['S', 0, 9.1, 6.06, 6.28, 0, 0.9, EDGE], ['I', 0.6, 11.42, 6.05, 6.29, 0, 0.91, EDGE],
    ...brackets.flatMap(([f, u]) => [[f, u - 0.12, u + 0.12, 5.75, 6.04, 0, 0.75, WHITE], [f, u - 0.11, u + 0.11, 5.3, 5.75, 0, 0.3, WHITE]]),
    ...upper.flatMap(([f, a, z]) => [[f, a - 0.18, a, 6.28, 8.75, 0, 0.1, WHITE], [f, z, z + 0.18, 6.28, 8.75, 0, 0.1, WHITE], [f, a - 0.28, z + 0.28, 8.75, 9, 0, 0.2, WHITE]]),
    ['S', -0.3, 9.6, 9.72, 9.98, 0, 0.3, WHITE], ['I', -0.15, 10.84, 9.71, 9.99, 0, 0.31, WHITE],
    ['S', -0.7, 9.8, 10.1, 10.45, 0, 0.7, EDGE], ['I', -0.4, 11.24, 10.09, 10.46, 0, 0.71, EDGE],
    ['S', -0.5, 9.8, 10.45, 11.6, 0.2, 0.5, 0x3b3d42], ['I', -0.4, 11.04, 10.44, 11.61, 0.2, 0.51, 0x3b3d42], ['E', 6.2, 9.85, 10.45, 11.59, 0.1, 0.38, 0x3b3d42],
    ...[3.4, 7.9].flatMap((u) => [['S', u - 0.03, u + 0.03, 11.6, 12, 0.3, 0.36, 0x222222], ['S', u - 0.16, u + 0.16, 11.95, 12.3, 0.25, 0.45, 0x222222]]),
    ['I', -0.5, 10.6, -0.3, 0.16, 2.7, 2.85, 0x6e2a2c],
  ],
  boards: [
    ['I', 0.72, 2.28, 0, 3.3, 0.05, 'door'],
    ...[1.75, 4.45, 7.1].map((u) => ['S', u - 1.15, u + 1.15, 0, 4, 0.04, 'arched']), ...[5.2, 8.7].map((u) => ['I', u - 1.15, u + 1.15, 0, 4, 0.04, 'arch']),
    ...upper.map(([f, a, z]) => [f, a, z, 6.28, 8.75, 0.04, 'blind']),
    ['S', -0.5, 9.8, 10.47, 11.58, 0.53, 'sign', 0.12], ['I', -0.4, 11.04, 10.47, 11.58, 0.54, 'sign', 0.12], ['E', 6.2, 9.85, 10.6, 11.4, 0.41, 'sign', 0.12],
  ],
  pictures: { door: [150, 317, door], sign: [700, 72, sign], arched: [230, 400, arch(true)], arch: [230, 400, arch(false)], blind: [90, 160, blind] },
  hedges: [['I', -0.3, 10.4, 3.2, 0.8]],
  street: [
    ['clear', 'I', -1.7, 3.9, 1.5, 'tree'], ['clear', 'I', 6.8, 3.9, 1.5, 'tree'], ['clear', 'S', 8.9, 1.5, 1.5, 'tree'], ['clear', 'S', 9.1, 9.7, 1.5, 'tree'],
    // a broad fir with two tops: the game has no fir, so low cypresses stand close together
    ['cypress', 'I', 5.3, 3.9, 0.72], ['cypress', 'I', 6.1, 4, 0.62], ['cypress', 'I', 4.6, 3.9, 0.45], ['cypress', 'I', 6.8, 3.9, 0.4],
    ['bush', 'I', 1, 3.8, 1], ['bush', 'I', 3.2, 3.8, 1.1], ['bush', 'I', 8.3, 3.8, 1.1], ['bush', 'I', 9.7, 3.8, 0.8],
    ['bollard', 'S', 1.2, 1.3], ['bollard', 'S', 9.2, 1.3],
  ],
  glows: [['I', 5.2, 1.2, 3, 2.4, 1.8, 1]],
};

export const PORTRAITS = { '9_24': { 6492: black } };
