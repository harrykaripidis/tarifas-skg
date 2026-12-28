// 3ης Σεπτεμβρίου opposite the OTE building: the terracotta block of between the wars, right of the pink neoclassical house. Measured on Mapillary 456316089701374 and 632215748094310 (April 2022), 2393960887437506 and 2717164905120160 (June 2023).
// The trees are planes here, though they look like another kind: mulberries stand bare in the game, and in June these are in full leaf.
// The notes gave this number to the pink house, but the row of plots puts that one on 30346. The photos show some 11 m of front where the map has 14.4: the bays are stretched to the map.
import { BIG, ground } from './draw.js';

const AT = [-394, -2033];
const TERRA = 0x94553f, CSS = '#94553f', SHADE = 0x82493a, IRON = 0x2b2826;
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** Strokes that look like tags from the cab and say nothing. */
const tags = (g, r, x, y, w, h, n, cols, thick) => {
  (g.lineCap = 'round'), (g.lineJoin = 'round');
  for (let k = 0; k < n; k++) {
    let a = x + w * r(), b = y + h * (0.25 + 0.6 * r()); (g.strokeStyle = cols[k % cols.length]), (g.lineWidth = thick * (0.6 + 0.8 * r())), g.beginPath(), g.moveTo(a, b);
    for (let q = 0; q < 5; q++) (a = Math.min(x + w, a + 9 * r())), (b = Math.max(y, Math.min(y + h, b + 26 * (r() - 0.5)))), g.lineTo(a, b);
    g.stroke();
  }
};
const TALL = 2.6, WIDE = 9;
function doors(g, w, h) {
  const m = w / WIDE, Y = (y) => h - y * m, r = dice(11); ground(g, w, h, CSS);
  (g.fillStyle = '#cfc8bb'), g.fillRect(0, Y(0.95), w, 0.95 * m);
  tags(g, r, 0, Y(2.2), 0.8 * m, 2 * m, 9, ['#3b3a3c', '#d8d3c8', '#5c86a0'], 2), tags(g, r, 3.75 * m, Y(2), 0.8 * m, 1.9 * m, 12, ['#2c2b2d', '#4a7f9c', '#d8d3c8'], 2), tags(g, r, 5.5 * m, Y(1.9), 0.8 * m, 1.8 * m, 12, ['#2c2b2d', '#d8d3c8', '#4a7f9c'], 2), tags(g, r, 1.6 * m, Y(2.35), 3.6 * m, 0.45 * m, 12, ['#5c93b5', '#e0dcd2', '#7a4a3c'], 3), tags(g, r, 8 * m, Y(1.7), 0.9 * m, 1.6 * m, 10, ['#2c2b2d', '#8b8a86'], 2);
  (g.fillStyle = '#1d3a2c'), g.fillRect(0.86 * m, Y(1.75), 2.85 * m, 1.75 * m), (g.strokeStyle = '#122319'), (g.lineWidth = 2);
  for (let k = 0; k <= 4; k++) g.strokeRect((0.86 + 0.57 * k) * m, Y(1.75), 0.57 * m, 1.75 * m);
  tags(g, r, 1 * m, Y(1.6), 2.5 * m, 1.4 * m, 16, ['#b9c1b5', '#c9c23f', '#77927f'], 2.5), (g.fillStyle = '#8cc3d2'), g.fillRect(2.95 * m, Y(1.35), 0.5 * m, 0.6 * m);
  (g.fillStyle = '#b3262b'), g.beginPath(), g.arc(1.65 * m, Y(1), 0.24 * m, 0, 7), g.fill(), (g.fillStyle = '#e8e4dc'), g.fillRect(1.48 * m, Y(1.05), 0.34 * m, 0.1 * m);
  (g.fillStyle = '#1b1c1c'), g.fillRect(4.6 * m, Y(1.8), 0.9 * m, 1.8 * m), tags(g, r, 4.7 * m, Y(1.6), 0.7 * m, 1.3 * m, 6, ['#8d9490', '#5d6663'], 2);
  (g.fillStyle = '#17181a'), g.fillRect(6.35 * m, Y(2.55), 1.55 * m, 2.25 * m), (g.strokeStyle = '#3a3d40'), (g.lineWidth = 1.5);
  for (let i = 0; i < 6; i++) for (let j = 0; j < 8; j++) g.strokeRect((6.42 + 0.236 * i) * m, Y(2.5 - 0.27 * j), 0.236 * m, 0.27 * m);
  (g.fillStyle = '#54585b'), g.fillRect(7.1 * m, Y(2.55), 3, 2.25 * m);
}
function mural(g, w, h) {
  const m = w / 5.4, Y = (y) => h - y * m, r = dice(23); ground(g, w, h, CSS);
  (g.fillStyle = '#cfc8bb'), g.fillRect(0, Y(0.95), w, 0.95 * m), (g.fillStyle = '#a99c45');
  for (let k = 0; k < 6; k++) g.beginPath(), g.ellipse((0.3 + 4.3 * r()) * m, Y(1.5 + 0.25 * r()), 0.42 * m, 0.4 * m, 0, 0, 7), g.fill();
  (g.fillStyle = '#6fa3b8'), g.fillRect(3.9 * m, Y(2.15), 1.2 * m, 0.9 * m);
  (g.lineJoin = 'round'), (g.lineWidth = 5), (g.strokeStyle = '#1d1d20');
  for (let k = 0; k < 9; k++) {
    const x = (0.1 + 0.44 * k) * m, q = () => (r() - 0.5) * 0.45 * m; g.beginPath(), g.moveTo(x + q(), Y(1.15) + q() * 0.4);
    for (const [a, b] of [[0.1, 1.95], [0.5, 2], [0.55, 1.6], [0.95, 1.75], [0.8, 1.15], [0.4, 1.35]]) g.lineTo(x + a * m + q(), Y(b) + q() * 0.4);
    g.closePath(), (g.fillStyle = ['#9da1a2', '#777d80', '#b3b6b6'][k % 3]), g.fill(), g.stroke();
  }
  for (const x of [4.35, 4.85]) g.beginPath(), g.arc(x * m, Y(1.6), 0.3 * m, 0, 7), (g.fillStyle = '#d3d5d4'), g.fill(), g.stroke();
  (g.fillStyle = '#2a2725'), g.fillRect(0.75 * m, Y(0.85), 1.4 * m, 0.55 * m), g.fillRect(2.4 * m, Y(0.85), 1.5 * m, 0.55 * m);
  tags(g, r, 0, Y(0.95), 0.75 * m, 0.85 * m, 14, ['#232224'], 2.5), tags(g, r, 4 * m, Y(0.95), 1.3 * m, 0.85 * m, 12, ['#232224', '#a8433c', '#4a7f9c'], 2.5);
}
function brown(g, w, h) {
  ground(g, w, h, '#4b3527'); (g.fillStyle = '#6d4e3a'); for (let y = 3; y < h; y += 6) g.fillRect(w * 0.27, y, w * 0.71, 3);
  (g.fillStyle = '#d9d5cb'), g.fillRect(0, 0, w * 0.26, h), g.fillRect(w * 0.27, h * 0.7, w * 0.44, h * 0.3), (g.fillStyle = '#4a4742');
  for (const x of [0.02, 0.145]) g.fillRect(w * x, h * 0.04, w * 0.1, h * 0.9); for (const x of [0.29, 0.51]) g.fillRect(w * x, h * 0.73, w * 0.18, h * 0.23);
}
const roller = (g, w, h) => { ground(g, w, h, '#e4e2dc'); (g.fillStyle = '#b3b3af'), g.fillRect(6, 6, w - 12, h - 12), (g.fillStyle = '#94958f'); for (let y = 9; y < h - 8; y += 6) g.fillRect(6, y, w - 12, 2); };
const white = (n) => (g, w, h) => {
  ground(g, w, h, '#e6e4de'); const b = w / n;
  for (let k = 0; k < n; k++) (g.fillStyle = '#4d585b'), g.fillRect(k * b + 6, 7, b - 12, h - 14), (g.fillStyle = 'rgba(226,222,208,.6)'), g.fillRect(k * b + 6 + (k % 2 ? b * 0.4 : 0), 7, b * 0.45, h - 14);
};
/** The open corner on the left: a deep recess, drawn since the wall of the map is flat. */
const recess = (back, pane) => (g, w, h) => {
  ground(g, w, h, '#331a13'); (g.fillStyle = back), g.fillRect(w * 0.3, h * 0.16, w * 0.7, h * 0.84), (g.fillStyle = '#24120d'), g.beginPath(), g.moveTo(0, 0), g.lineTo(w, 0), g.lineTo(w, h * 0.16), g.lineTo(w * 0.3, h * 0.16), g.fill();
  if (pane) (g.fillStyle = '#26251f'), g.fillRect(w * 0.62, h * 0.35, w * 0.32, h * 0.65);
};

const GF = 4.5, FH = 3.3, TOP = GF + 2 * FH, up = [0, 1].map((k) => GF + FH * k);
const terra = {
  name: 'septemvriou-h8 terracotta', at: AT, seed: 30353, levels: 3, gf: GF, fh: FH, back: 0, first: 1, paint: TERRA, slab: [0.2, SHADE], flats: { rail: 'bars', iron: IRON, cloth: false },
  ring: [[1.5, -8.5, 1], [-1.3, 5.7, 0], [-14.9, 3, 2], [-13.9, -2, 2], [-18, -2.8, 2], [-16.6, -9.4, 2], [-11, -8.3, 2], [-10.5, -10.8, 0]],
  frames: { N: { wall: 0 }, side: { wall: 0, from: [9, 0], to: [9, 1] } },
  storeys: { 0: [[14.44, 'blind']] },
  worn: { N: 0.2 },
  plain: [['N', 0, null, -0.8, GF, 0, TERRA]],
  panes: [
    ['N', 6.15, 7.85, 3.05, 3.7, 0.04, BIG, 0, 1, 0],
  ],
  boxes: [
    ['N', 9, 14.4, GF - 0.1, TOP + 0.8, 0, 1, TERRA], ['N', 0.02, 9, TOP - 0.45, TOP + 0.6, 0, 0.8, TERRA],
    ...up.flatMap((y) => [['N', 2.1, 9, y - 0.1, y + 0.12, 0, 1, TERRA], ['N', 2.1, 8.98, y + 0.12, y + 0.7, 0.88, 1, TERRA], ['N', 2.1, 2.22, y + 0.12, y + 0.7, 0, 0.88, TERRA], ['N', 0.02, 2.1, y - 0.1, y + 0.3, 0, 0.35, TERRA]]),
    ['N', 4.9, 8.7, 2.68, 2.84, 0, 0.75, SHADE], ['N', 5.6, 8.3, -0.6, 0.14, 0, 0.45, 0xcfc8bb], ['N', 9.45, 12.95, 2.0, 2.1, 0, 0.14, SHADE],
    ['N', 13.15, 14, 2.75, 3.35, 0, 0.35, 0xd9d8d2],
  ],
  rails: [['N', 0.15, 3.85, 2.62, 0.55, 0.12, 'bars', IRON], ...up.flatMap((y) => [['N', 2.15, 8.95, y + 0.7, 0.35, 0.94, 'bars', IRON], ['N', 0.1, 2.1, y + 0.3, 0.75, 0.3, 'bars', IRON]])],
  boards: [
    ['N', 0.02, 9, 0, TALL, 0.05, 'h8 doors'], ['N', 9.02, 14.42, 0, 2.2, 0.05, 'h8 mural'], ['N', 0.1, 3.9, TALL + 0.02, 4.25, 0.05, 'h8 yellow'], ['N', 9.55, 12.85, 2.12, 3.85, 0.05, 'h8 brown'],
    ...up.map((y) => ['N', 0.1, 2.05, y + 0.3, y + 2.8, 0.05, 'h8 recess']), ...up.flatMap((y) => [['N', 2.5, 3.9, y + 0.14, y + 2.55, 0.05, 'h8 french'], ['N', 4.3, 6.1, y + 0.14, y + 2.55, 0.05, 'h8 french']]),
    ['N', 9.15, 12.4, up[0] + 1.05, up[0] + 2.65, 1.04, 'h8 roller'], ['N', 9.15, 12.4, up[1] + 1.05, up[1] + 2.6, 1.04, 'h8 white'], ...up.map((y) => ['side', 0.08, 0.92, y + 1.05, y + 2.62, 0.04, 'h8 one']),
  ],
  pictures: { 'h8 doors': [675, 195, doors], 'h8 mural': [594, 242, mural], 'h8 yellow': [266, 114, recess('#8d6a1c', true)], 'h8 brown': [330, 173, brown], 'h8 recess': [120, 154, recess('#4d281c', false)], 'h8 roller': [228, 112, roller], 'h8 white': [228, 109, white(4)], 'h8 french': [130, 170, white(2)], 'h8 one': [60, 112, white(1)] },
  street: [['clear', 'N', 6.9, 4.3, 1.5, 'tree'], ['plane', 'N', 3.6, 4.2, 0.9], ['plane', 'N', 9.4, 4.2, 0.5], ['bollard', 'N', 1, 4.5], ['bollard', 'N', 6, 4.5], ['bollard', 'N', 11.5, 4.5]],
};

export const PORTRAITS = { '16_18': { 30353: terra } };
