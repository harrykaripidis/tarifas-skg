// Λιοσίων with Σουρμελή. Measured on Mapillary 1177459609718818, 665236378080618, 3122338761354833, 1184914629005611, 142382754978037, 523970285979541 and 676672900251615 (April 2022), 2217929581691911 and 690748835299692 (March 2022),
// 171460932131868, 760334158370226, 205197161853230 and 379983517541072 (August 2022). The map gives the old two-storey house five floors and the ruin six: both are lower here, and the party wall of the old house stands 1.4 m nearer to the corner, where the photographs have it.
// The two blocks on the west side share one arcade along Λιοσίων, deeper under the southern one: hence the inner frames and the piece of wall between them.
import { BIG, CLOTHES, DOOR, MARKET, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-855, -1482];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const slats = (g, x, y, w, h, col, dark, step = 7) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let k = y + 3; k < y + h; k += step) g.fillRect(x, k, w, 2); };
/** Letters nobody can read, as they are on every shutter here. */
const scrawl = (g, x, y, w, h, fill, line, n, seed) => {
  const r = dice(seed * 7919 + 13), b = w / n; for (let k = 0; k < 5; k++) r();
  g.lineJoin = g.lineCap = 'round';
  for (let k = 0; k < n; k++) {
    const m = 5 + Math.floor(r() * 3), cx = x + b * (k + 0.5), cy = y + h * (0.44 + 0.14 * r()), P = [];
    for (let i = 0; i < m; i++) { const a = (i / m) * 6.283 + r() * 0.7, d = 0.62 + 0.55 * r(); P.push([cx + Math.cos(a) * b * 0.6 * d, cy + Math.sin(a) * h * 0.5 * d]); }
    g.beginPath(), g.moveTo((P[m - 1][0] + P[0][0]) / 2, (P[m - 1][1] + P[0][1]) / 2);
    for (let i = 0; i < m; i++) { const q = P[(i + 1) % m]; if (r() > 0.5) g.lineTo(...P[i]); g.quadraticCurveTo(...P[i], (P[i][0] + q[0]) / 2, (P[i][1] + q[1]) / 2); }
    g.closePath(), (g.fillStyle = fill), g.fill(), (g.strokeStyle = line), (g.lineWidth = Math.max(2.5, h * 0.045)), g.stroke();
    g.beginPath(), g.moveTo(cx - b * 0.2 * r(), cy - h * 0.2 * r()), g.quadraticCurveTo(cx + b * 0.3 * r(), cy, cx - b * 0.1 + b * 0.3 * r(), cy + h * 0.22 * r()), g.stroke();
  }
};
const shutter = (col, dark, fill, line, n, seed) => (g, w, h) => { slats(g, 0, 0, w, h, col, dark); if (n) scrawl(g, w * 0.04, h * 0.36, w * 0.9, h * 0.5, fill, line, n, seed); };

const BROWN = 0x9c8a78, PLASTER = 0xc9c0b0;
const press = (g, w, h) => {
  slats(g, 0, 0, w, h, '#b98a34', '#7d5a20'); scrawl(g, w * 0.06, h * 0.36, w * 0.88, h * 0.18, '#e6dfcc', '#3a3020', 6, 5), scrawl(g, w * 0.06, h * 0.62, w * 0.88, h * 0.2, '#d9b45a', '#3a3020', 5, 8);
  (g.fillStyle = '#a9b92e'), g.fillRect(0, 0, w, h * 0.17), says(g, 'PRESS', w * 0.4, h * 0.09, w * 0.6, 'plain', h * 0.1, '#28401c', 800);
};
const eyes = (g, w, h) => {
  ground(g, w, h, '#2b2422'), (g.fillStyle = '#e4e0da'), g.fillRect(w * 0.06, h * 0.04, w * 0.88, h * 0.9), (g.fillStyle = '#b3282c'); for (const y of [0.07, 0.13]) g.fillRect(w * 0.12, h * y, w * 0.76, h * 0.03);
  (g.fillStyle = '#e3c43a'), g.fillRect(w * 0.1, h * 0.19, w * 0.8, h * 0.05);
  for (let k = 0; k < 6; k++) { const x = w * (0.24 + 0.26 * (k % 3)), y = h * (k < 3 ? 0.4 : 0.64); (g.fillStyle = '#a99c94'), g.beginPath(), g.ellipse(x, y, w * 0.1, h * 0.05, 0, 0, 7), g.fill(), (g.fillStyle = '#27333c'), g.beginPath(), g.arc(x, y, h * 0.032, 0, 7), g.fill(); }
  (g.fillStyle = '#b3282c'), g.fillRect(w * 0.14, h * 0.8, w * 0.7, h * 0.05);
  (g.strokeStyle = 'rgba(40,40,40,.35)'), (g.lineWidth = 1), g.beginPath(); for (let x = -h; x < w; x += 10) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke();
};
const trade = (g, w, h) => {
  ground(g, w, h, '#17171a'), (g.fillStyle = '#d8741c'), g.beginPath(), g.moveTo(w * 0.62, h * 0.12), g.lineTo(w, h * 0.2), g.lineTo(w, h * 0.8), g.fill(), (g.fillStyle = '#17171a'), g.fillRect(w * 0.7, h * 0.35, 3, h * 0.6);
  says(g, 'BEST TRADE Ο.Ε.', w * 0.36, h * 0.52, w * 0.64, 'plain', h * 0.12, '#e8e4dc', 800), (g.fillStyle = '#d8741c'), g.fillRect(w * 0.05, h * 0.62, w * 0.5, 4);
};
const cafe = (g, w, h) => { ground(g, w, h, '#1b1517'), (g.fillStyle = '#5b1f2a'), g.fillRect(0, 0, w, h * 0.16), says(g, 'Cafe', w / 2, h * 0.085, w * 0.6, 'brush', h * 0.13, '#e2c3b4'); (g.fillStyle = '#35292c'), g.fillRect(w * 0.08, h * 0.25, w * 0.36, h * 0.68), g.fillRect(w * 0.54, h * 0.25, w * 0.38, h * 0.68), scrawl(g, w * 0.12, h * 0.6, w * 0.6, h * 0.16, '#1b1517', '#a58f92', 4, 21); };
const gate = (g, w, h) => { ground(g, w, h, '#8b8783'), (g.fillStyle = '#1d1c1c'), g.fillRect(w * 0.16, h * 0.14, w * 0.68, h * 0.86), (g.fillStyle = '#56504a'); for (let k = 0; k < 9; k++) g.fillRect(w * (0.17 + 0.08 * k), h * 0.14, 4, h * 0.86); for (const y of [0.3, 0.5, 0.75]) g.fillRect(w * 0.16, h * y, w * 0.68, 4); };
const S6 = [0, 1, 2, 3, 4, 5].map((k) => 3.7 + 3 * k);
const brown = {
  name: 'liosion-sourmeli brown', at: AT, seed: 25017, levels: 7, gf: 3.7, fh: 3, back: 0, first: 1, sun: true, paint: BROWN, slab: [0.2, 0xa89a8a], worn: 0.45,
  flats: { rail: 'bars', iron: 0x4a4641, cloth: 0x1f8a62, stripes: false },
  ring: [[-20.6, 5.3, 2], [-21.4, 1.7, 2], [-24.8, 2.3, 0], [-24.9, -5.2, 1], [-14.4, -7.1, 1], [-10.8, -5.4, 1], [-5.5, 3.1, 0]],
  frames: { S: { wall: 3 }, C: { wall: 4 }, L: { wall: 5 }, A: { wall: 5, from: [0, -2.16], to: [13.37, -2.16] } },
  storeys: { 3: [[2.4, 'blind'], [7.4, 'flats'], [10.67, 'blind']], 4: [[3.98, 'flats']], 5: [[2.6, 'flats'], [4.6, 'blind'], [10.02, 'flats']] },
  plain: [['S', 0, 7.5, -0.8, 3.7, 0, PLASTER, 0.4], ['S', 7.5, null, -0.8, 3.7, 0, 0xcdb67c, 0.4], ['A', 0, null, -0.8, 3.7, 0, 0xa39a8c, 0.4]],
  panes: [...S6.flatMap((y, k) => [['S', 0.7, 1.9, y + 0.9, y + 2.3, 0.04, WINDOW, 0, 1, k + 1], ['L', 3, 4.2, y + 0.9, y + 2.3, 0.04, WINDOW, 0, 1, k + 1]]), ['A', 3.4, 4.6, 0, 2.7, 0.05, SHOP, SMALL], ['A', 11.2, 12.9, 0, 2.6, 0.05, DOOR]],
  boxes: [...[[0.02, 0.6], [3.1, 3.65], [6.2, 6.75], [9.4, 10]].flatMap(([a, z]) => [['L', a, z, -0.8, 3.7, -0.5, 0, 0xcfc8bb], ['L', a - 0.01, z + 0.01, -0.8, 0.5, -0.5, 0.02, 0x4b4a48]]), ['C', 3.4, 3.95, -0.8, 3.7, -0.5, 0, 0xcfc8bb],
    ['L', 0, 10, 3.35, 3.7, -0.3, 0, BROWN], ['C', 0, 3.95, 3.35, 3.7, -0.3, 0, BROWN], ['S', 2.4, 3, 2.4, 2.9, 0, 0.35, 0xd6d4cd], ['C', -0.1, 4.05, 21.7, 22, -0.1, 0.4, 0xa89a8a], ['L', 0, 10.02, 21.71, 21.99, 0, 0.4, 0xa89a8a], ['S', 0, 10.67, 21.71, 21.99, 0, 0.4, 0xa89a8a]],
  floors: [['L', [[0, 0], [10.02, 0], [13.37, -2.16], [0, -2.16]], 3.68, false, 0x8f8476]],
  cloths: [['A', 4.8, 6.9, 2.9, 1.1, 0.35, 0x0f7a55], ['L', 5, 9.6, 12.4, 1.5, 0.6, 0x1f8a62], ['L', 5, 9.6, 18.4, 1.5, 0.8, 0x167c58], ['L', 5, 9.6, 9.4, 1.5, 0.5, 0xc9bfae]],
  boards: [['S', 0.4, 2.3, 0.1, 3.1, 0.06, 'press'], ['S', 2.95, 4.75, 0.2, 3, 0.06, 'eyes'], ['S', 5.2, 7.2, 0, 2.7, 0.06, 'gate'], ['S', 7.9, 10.4, 0, 2.9, 0.06, 'shut'], ['A', 0.4, 3.2, 0, 3, 0.06, 'trade', 0.05], ['A', 4.8, 6.9, 0, 2.6, 0.06, 'shut'], ['A', 7.3, 9.6, 0, 3, 0.06, 'cafe', 0.1]],
  pictures: { press: [210, 330, press], eyes: [198, 308, eyes], gate: [180, 243, gate], shut: [250, 260, shutter('#8f8a80', '#5c5850', '#b9b2a6', '#5c2a48', 4, 11)], trade: [308, 330, trade], cafe: [230, 300, cafe] },
  glows: [['A', 4, 1, 2.6, 1.3, 1.6, 0.8]],
  street: [['mulberry', 'L', 7.6, 1.3, 0.7], ['bollard', 'L', 1.6, 1], ['bollard', 'L', 4.6, 1.1], ['bollard', 'L', 9, 1.7]],
};

const logo = (g, x, y, r) => { (g.strokeStyle = '#c98a4a'), (g.lineWidth = r * 0.22), g.beginPath(), g.arc(x + r * 0.7, y, r * 0.55, 0, 7), g.stroke(), g.beginPath(), g.moveTo(x + r * 0.15, y), g.lineTo(x + r * 0.15, y + r * 1.3), g.stroke(), g.beginPath(), g.arc(x - r * 0.75, y, r * 0.32, Math.PI, 0), g.arc(x - r * 0.12, y, r * 0.32, Math.PI, 0), g.stroke(); };
const market = (g, w, h) => {
  ground(g, w, h, '#211f20'), logo(g, w * 0.13, h * 0.24, h * 0.17), (g.fillStyle = '#c98a4a'), g.fillRect(w * 0.02, h * 0.64, w * 0.96, 3);
  says(g, 'MARKET', w * 0.69, h * 0.33, w * 0.56, 'plain', h * 0.46, '#e0b185', 800), says(g, 'ХРАНИТЕЛНИ СТОКИ', w * 0.2, h * 0.55, w * 0.36, 'plain', h * 0.12, '#d7a878');
  says(g, 'ΤΑ ΚΑΛΥΤΕΡΑ ΠΡΟΪΟΝΤΑ ΑΠΟ ΤΗ ΒΟΥΛΓΑΡΙΑ', w * 0.3, h * 0.81, w * 0.54, 'plain', h * 0.11, '#e9e4dc'), says(g, 'PROVIK', w * 0.78, h * 0.81, w * 0.32, 'plain', h * 0.24, '#c98a4a');
};
const short = (g, w, h) => { ground(g, w, h, '#211f20'), logo(g, w * 0.16, h * 0.3, h * 0.17), says(g, 'MARKET', w * 0.64, h * 0.36, w * 0.62, 'plain', h * 0.42, '#e0b185', 800), says(g, 'PROVIK', w * 0.66, h * 0.8, w * 0.45, 'plain', h * 0.22, '#c98a4a'), (g.fillStyle = '#c98a4a'), g.fillRect(w * 0.03, h * 0.64, w * 0.94, 3); };
const poster = (g, w, h) => { ground(g, w, h, '#a9353c'), (g.fillStyle = '#d7cfca'), g.fillRect(0, 0, w, h * 0.06), scrawl(g, w * 0.12, h * 0.25, w * 0.76, h * 0.3, '#c96d70', '#e6d9d5', 2, 9), scrawl(g, w * 0.1, h * 0.66, w * 0.8, h * 0.2, '#a9353c', '#dcc4c2', 3, 14); };
const black = (g, w, h) => { ground(g, w, h, '#1c1b1c'), (g.fillStyle = '#6d6a64'), g.beginPath(), g.moveTo(w * 0.28, h * 0.12), g.lineTo(w * 0.74, h * 0.1), g.lineTo(w * 0.68, h * 0.26), g.lineTo(w * 0.36, h * 0.28), g.fill(), scrawl(g, w * 0.03, h * 0.5, w * 0.45, h * 0.4, '#8fb83c', '#121212', 3, 31), scrawl(g, w * 0.5, h * 0.46, w * 0.47, h * 0.44, '#d6d2cb', '#a3322f', 3, 37); };
const TAN = 0xb9a48d, PALE = 0xd2cabd;
const arcade = {
  name: 'liosion-sourmeli market', at: AT, seed: 25019, levels: 7, gf: 4.4, fh: 3, back: 0, first: 1, sun: true, paint: TAN, slab: [0.24, 0xcfc7ba], worn: 0.3,
  flats: { rail: 'bars', iron: 0xcfc9be, cloth: 0x1c7d63, stripes: false },
  ring: [[-15.2, 19.5, 2], [-13.2, 19, 2], [-12.9, 13.3, 2], [-22.7, 13.3, 2], [-22.7, 9.2, 2], [-24.6, 9.7, 0], [-24.7, 5.9, 0], [-5.5, 3.1, 1], [-0.4, 10.2, 1], [-3.7, 12.3, 1], [-1.5, 15.6, 1], [-0.8, 18.2, 1], [-3.4, 27.8, 1], [-15.1, 27, 0]],
  frames: { W: { wall: 7 }, G: { wall: 8 }, H: { wall: 9 }, J: { wall: 10 }, M: { wall: 11 }, R: { wall: 12 }, A: { wall: 7, from: [0.22, -3.9], to: [8.74, -3.9] }, end: { wall: 7, from: [8.74, -3.9], to: [8.74, -2.1] } },
  storeys: { 7: [[8.74, 'flats', { tint: 0xcba56c }]], 8: [[3.91, 'blind']], 9: [[3.97, 'flats']], 10: [[2.69, 'flats']], 11: [[4, 'blind'], [9.95, 'flats']], 12: [[11.73, 'blind']] },
  plain: [['M', 0, null, -0.8, 4.4, 0, PALE], ['J', 0, null, -0.8, 4.4, 0, PALE], ['H', 0, null, -0.8, 4.4, 0, PALE], ['A', 0, null, -0.8, 4.4, 0, 0x857b70, 0.4], ['end', 0, null, -0.8, 4.4, 0, 0xa39a8c, 0.4], ['R', 0, null, -0.8, 4.4, 0, 0xb5a794, 0.5]],
  panes: [...[0, 1, 2, 3, 4, 5].map((k) => ['M', 1.4, 2.8, 4.4 + 3 * k + 0.4, 4.4 + 3 * k + 2.4, 0.04, WINDOW, 0, 1, k + 1]), ['M', 6.6, 9.3, 0.05, 2.75, 0.05, BIG, MARKET, 2], ['J', 0.4, 2.3, 0.05, 2.75, 0.05, SHOP, MARKET], ['A', 0.3, 1.6, 0, 3, 0.05, SHOP, OFFICE], ['M', 0.6, 1.9, 0, 2.6, 0.05, DOOR]],
  boxes: [...[[0.02, 0.62], [4.2, 4.8], [8.1, 8.7]].map(([a, z]) => ['W', a, z, -0.8, 4.4, -0.6, 0, PALE]), ['W', 0, 8.74, 3.95, 4.4, -0.3, 0, TAN], ['G', 0, 3.6, 3.96, 4.4, -0.3, 0, TAN], ['M', 9.55, 9.95, -0.8, 2.8, 0, 0.1, 0x9b928a], ['M', 4.3, 4.7, -0.8, 2.8, 0, 0.1, 0x9b928a],
    ['M', 0, 9.95, 22.4, 22.7, 0, 0.5, 0xcfc7ba], ['W', 0, 8.74, 22.41, 22.69, 0, 0.5, 0xcfc7ba]],
  floors: [['W', [[0, 0], [8.74, 0], [8.74, -3.9], [0.22, -3.9]], 4.38, false, 0x9a8c7b]],
  cloths: [['M', 4.5, 9.7, 13.3, 1.5, 0.6, 0x1c7d63], ['M', 4.5, 9.7, 19.3, 1.5, 0.9, 0x176e58], ['W', 0.5, 8.2, 16.3, 1.5, 0.7, 0x1a7460], ['W', 0.5, 4.4, 10.3, 1.5, 0.5, 0x23806a]],
  boards: [['M', 4.4, 9.9, 2.85, 4.2, 0.14, 'market', 0.35], ['J', 0.04, 2.64, 2.85, 4.2, 0.12, 'short', 0.35], ['H', 0.04, 3.9, 2.85, 4.2, 0.12, 'short', 0.35], ['M', 4.8, 6.4, 0.05, 2.75, 0.06, 'poster'], ['H', 0.4, 1.9, 0.05, 2.75, 0.06, 'poster'], ['H', 2.1, 3.7, 0.05, 2.75, 0.06, 'grey'], ['M', 2.3, 4.1, 0, 2.7, 0.06, 'grey'], ['A', 1.7, 4.3, 0, 3.9, 0.06, 'black'], ['A', 5, 7.9, 0, 3.2, 0.06, 'grey']],
  pictures: { market: [620, 152, market], short: [320, 152, short], poster: [130, 220, poster], black: [260, 390, black], grey: [220, 240, shutter('#8d8880', '#5f5b55', '#a9a49b', '#38343a', 4, 27)] },
  glows: [['M', 8, 1.2, 3, 2.2, 2, 1.2]],
  street: [['bollard', 'W', 1.5, 1], ['bollard', 'W', 3.5, 1], ['bollard', 'W', 6, 1]],
};

const LIME = 0xd7dc7c, CREAM = 0xe6e2bf;
/** The figures on the sign are painted as the clothes alone. */
const clothes = (g, w, h) => {
  ground(g, w, h, '#dfe4e8'); const C = ['#6d86a5', '#9a2f3a', '#2b3a56', '#33353b', '#4b3430', '#7c5144', '#8fb4d2', '#79a5cf', '#5b4478', '#2d3448'], b = (w * 0.62) / 10;
  C.forEach((c, k) => { const x = w * 0.02 + b * k, y = h * (0.1 + 0.04 * (k % 3)); (g.fillStyle = c), g.fillRect(x + b * 0.24, y, b * 0.52, h * 0.36), g.fillRect(x + b * 0.08, y + h * 0.03, b * 0.16, h * 0.32), g.fillRect(x + b * 0.76, y + h * 0.03, b * 0.16, h * 0.32), (g.fillStyle = k % 2 ? '#2a3040' : '#4e617c'), g.fillRect(x + b * 0.27, y + h * 0.36, b * 0.2, h * 0.36), g.fillRect(x + b * 0.53, y + h * 0.36, b * 0.2, h * 0.36); });
  (g.fillStyle = '#eceae4'), g.fillRect(w * 0.655, 0, w * 0.345, h), (g.fillStyle = '#d5cdbf'); for (let k = 0; k < 6; k++) g.beginPath(), g.ellipse(w * (0.71 + 0.05 * k), h * (0.35 + 0.2 * (k % 2)), w * 0.035, h * 0.13, 0.4, 0, 7), g.fill();
  says(g, 'market', w * 0.57, h * 0.87, w * 0.13, 'plain', h * 0.2, '#8b9298', 800);
};
const wares = (seed) => (g, w, h) => {
  ground(g, w, h, '#e6e6e4'); const r = dice(seed), n = 11, b = w / n;
  for (let k = 0; k < n; k++) {
    const x = b * k + b * 0.12, c = ['#23252a', '#a8282c', '#3b4757', '#1f5da8', '#8b6a48', '#2d2d30'][Math.floor(r() * 6)]; g.fillStyle = c;
    if (k % 3 === 0) g.fillRect(x, h * 0.25, b * 0.72, h * 0.5), (g.fillStyle = '#c4c8ca'), g.fillRect(x + b * 0.08, h * 0.33, b * 0.4, h * 0.3);
    else if (k % 3 === 1) g.beginPath(), g.ellipse(x + b * 0.36, h * 0.52, b * 0.34, h * 0.32, 0, 0, 7), g.fill(), (g.fillStyle = '#6d7076'), g.fillRect(x + b * 0.18, h * 0.5, b * 0.36, h * 0.2);
    else for (let i = 0; i < 6; i++) (g.fillStyle = ['#23252a', '#a8282c', '#3e6f9b', '#c48d2e'][Math.floor(r() * 4)]), g.fillRect(x + b * 0.27 * (i % 3), h * (i < 3 ? 0.16 : 0.54), b * 0.21, h * 0.3);
  }
  (g.fillStyle = '#b4262c'), g.fillRect(0, h * 0.94, w, h * 0.06);
};
/** Bags on a string, trousers, coats and suitcases before the dark of the shop. */
const goods = (seed) => (g, w, h) => {
  ground(g, w, h, '#16161a'); const r = dice(seed), pick = (a) => a[Math.floor(r() * a.length)], n = 22;
  for (let k = 0; k < n; k++) (g.fillStyle = pick(['#7a2b52', '#2f4a86', '#a32a30', '#3f3f49', '#5a3f7c', '#25614f'])), g.beginPath(), g.ellipse((w * (k + 0.5)) / n, h * (0.12 + 0.02 * r()), w * 0.021, h * 0.075, 0, 0, 7), g.fill(), (g.fillStyle = 'rgba(255,255,255,.15)'), g.fillRect((w * (k + 0.35)) / n, h * 0.12, w * 0.012, h * 0.03);
  for (let k = 0; k < 4; k++) for (let i = 0; i < 20; i++) (g.fillStyle = pick(['#d8dde0', '#7fa3bd', '#33506a', '#8a857b', '#454a52'])), g.fillRect(w * (0.13 + 0.25 * k + 0.021 * (i % 5)), h * (0.4 + 0.1 * Math.floor(i / 5)), w * 0.018, h * 0.08);
  for (let x = 0.005; x < 0.97; x += 0.022 + 0.034 * r()) {
    if (x % 0.25 > 0.12 && x % 0.25 < 0.22) continue;
    const b = w * (0.03 + 0.02 * r()), X = w * x, y = h * (0.24 + 0.14 * r()), t = h * (0.18 + 0.1 * r());
    (g.fillStyle = pick(['#b3262d', '#cfccc5', '#2a2c33', '#7a6248', '#475f79', '#24262b', '#5f5145', '#7d2030', '#33363d'])), g.beginPath(), g.moveTo(X + b * 0.2, y), g.lineTo(X + b * 0.8, y), g.lineTo(X + b * 1.05, y + t * 0.7), g.lineTo(X + b * 0.85, y + t), g.lineTo(X + b * 0.15, y + t), g.lineTo(X - b * 0.05, y + t * 0.7), g.fill();
    g.fillStyle = pick(['#8d7856', '#2b3346', '#4a4f3c', '#1f2025', '#4c6680', '#6e5a42']); if (r() > 0.3) g.fillRect(X + b * 0.18, y + t, b * 0.3, h * 0.3), g.fillRect(X + b * 0.53, y + t, b * 0.3, h * 0.3); else g.beginPath(), g.moveTo(X + b * 0.2, y + t), g.lineTo(X + b * 0.8, y + t), g.lineTo(X + b, y + t + h * 0.26), g.lineTo(X, y + t + h * 0.26), g.fill();
  }
  for (let k = 0; k < 10; k++) (g.fillStyle = pick(['#2f3137', '#55585e', '#7d2830', '#33506a'])), g.fillRect(w * (0.05 + 0.093 * k), h * 0.86, w * 0.07, h * 0.13);
};
const tiles = (g, w, h) => { ground(g, w, h, '#7d5f49'); const r = dice(3), a = h / 7; for (let y = 0; y < 7; y++) for (let x = 0; x < w / a; x++) (g.fillStyle = ['#8f7763', '#816853', '#998370', '#775e4b'][Math.floor(r() * 4)]), g.fillRect(x * a + 1, y * a + 1, a - 3, a - 3); };
const arch = (g, w, h) => { ground(g, w, h, '#d7dc7c'); const f = (d, c) => { (g.fillStyle = c), g.beginPath(), g.arc(w / 2, w / 2, w / 2 - d, Math.PI, 0), g.lineTo(w - d, h), g.lineTo(d, h), g.fill(); }; f(0, '#a9c9cf'), f(w * 0.12, '#59686c'); for (const [x, y, c] of [[0.3, 0.4, '#c9b27c'], [0.52, 0.36, '#a5553a'], [0.36, 0.66, '#d9d2c2'], [0.56, 0.64, '#b98b3c']]) (g.fillStyle = c), g.fillRect(w * x, h * y, w * 0.18, h * 0.2); };
const door = (g, w, h) => { ground(g, w, h, '#8f9bab'); (g.strokeStyle = '#66717f'), (g.lineWidth = 3); for (const x of [0.06, 0.54]) for (const [y, a] of [[0.24, 0.36], [0.64, 0.3]]) g.strokeRect(w * x, h * y, w * 0.4, h * a); (g.fillStyle = '#4b5460'), g.fillRect(w * 0.06, h * 0.03, w * 0.88, h * 0.15), g.fillRect(w * 0.49, h * 0.2, 4, h * 0.8); (g.fillStyle = '#9aa5b3'); for (let k = 1; k < 9; k++) g.fillRect(w * (0.06 + 0.098 * k), h * 0.03, 2, h * 0.15); };
const blinds = (g, w, h) => { ground(g, w, h, '#e4e0d0'), slats(g, w * 0.1, h * 0.06, w * 0.38, h * 0.9, '#4f3a35', '#33241f', 6), slats(g, w * 0.52, h * 0.06, w * 0.38, h * 0.9, '#4f3a35', '#33241f', 6); };
const mural = (g, w, h) => {
  ground(g, w, h, '#77787a'), (g.fillStyle = '#5d6d70'), g.beginPath(), g.ellipse(w * 0.45, h * 0.42, w * 0.44, h * 0.4, 0, 0, 7), g.fill(), (g.fillStyle = '#53283c'), g.fillRect(0, h * 0.5, w, h * 0.5), scrawl(g, w * 0.08, h * 0.24, w * 0.84, h * 0.24, '#8fa79f', '#2a3436', 8, 41);
  const r = dice(43); for (let k = 0; k < 15; k++) (g.fillStyle = ['#c3cf34', '#3f8794', '#c58c93', '#2d5a78', '#d9c94a'][k % 5]), (g.strokeStyle = '#22181f'), (g.lineWidth = 4), g.beginPath(), g.ellipse(w * (0.06 + 0.062 * k), h * (0.6 + 0.26 * r()), w * 0.05, h * (0.08 + 0.06 * r()), r() * 3, 0, 7), g.fill(), g.stroke();
};
const old = {
  name: 'liosion-sourmeli old', at: AT, seed: 23094, levels: 2, gf: 4.8, fh: 4.3, back: 0, first: 1, sun: true, paint: CREAM, slab: [0.2, 0xd9d4bb], worn: 0.2,
  ring: [[5.9, -20.1, 2], [8, -21, 0], [10.7, -12.85, 1], [0.9, -8.6, 1], [-1.2, -9.5, 1], [-6.1, -20.8, 1], [3.8, -25, 2]],
  frames: { S: { wall: 2 }, C: { wall: 3 }, L: { wall: 4 }, N: { wall: 5 } },
  storeys: { 2: [[10.68, 'blind']], 3: [[2.28, 'blind']], 4: [[12.32, 'blind']], 5: [[10.75, 'blind', { worn: 0.6 }]] },
  plain: [['S', 0, 7.3, -0.8, 4.8, 0, LIME, 0.2], ['S', 7.3, null, -0.8, 4.8, 0, 0xdedbd0, 0.4], ['C', 0, null, -0.8, 4.8, 0, LIME], ['L', 0, null, -0.8, 4.8, 0, LIME, 0.2], ['N', 0, null, -0.8, 4.8, 0, 0x77787a, 0.4]],
  panes: [['C', 0.35, 1.95, 0, 2.9, 0.05, SHOP, CLOTHES]],
  boxes: [
    ['S', -0.1, 10.68, 8.95, 9.25, 0, 0.4, 0x9a7a62], ['C', -0.15, 2.43, 8.96, 9.24, 0, 0.4, 0x9a7a62], ['L', 0, 12.42, 8.95, 9.25, 0, 0.4, 0x9a7a62],
    ['S', 7.4, 7.7, -0.8, 4.3, 0, 0.14, 0xd9d6cc], ['S', 9.2, 9.5, -0.8, 4.3, 0, 0.14, 0xd9d6cc], ['S', 7.3, 9.6, 4.3, 4.55, 0, 0.22, 0xd9d6cc], ['S', 7.5, 9.4, -0.3, 0.15, 0, 0.45, 0xb9b5aa], ['S', 10.3, 10.66, -0.8, 9, 0, 0.08, 0xdedbd0],
    ['S', 3.2, 4.1, 4.9, 6.15, 0.1, 0.5, 0xd8d6cf], ['S', 6.4, 7.3, 4.9, 6.15, 0.1, 0.5, 0xd8d6cf],
    ['C', 0, 2.28, 5, 5.2, 0, 0.85, 0xcfcab4], ['L', 3.7, 7.7, 5, 5.2, 0, 0.85, 0xcfcab4], ['C', 0, 2.28, 2.95, 3.35, 0, 0.5, 0x55585a],
    ['S', 6.4, 7.35, 0.3, 1.6, 0.35, 0.75, 0x5f6b5c], ['S', 6.4, 7.35, -0.3, 0.3, 0.33, 0.77, 0x9a3f38], ['S', 5.4, 6.3, 0.3, 1.6, 0.35, 0.75, 0x9aa295], ['S', 5.4, 6.3, -0.3, 0.3, 0.33, 0.77, 0x9a3f38],
  ],
  rails: [['C', 0.02, 2.26, 5.2, 0.95, 0.8, 'bars', 0x2c2826], ['L', 3.75, 7.65, 5.2, 0.95, 0.8, 'bars', 0x2c2826]],
  cloths: [['S', 1, 3.4, 3.15, 0.8, 0.7, 0xa39a90], ['L', 0.1, 5.9, 3.55, 1.2, 0.35, 0xdedcd6], ['L', 6.1, 11.9, 3.55, 1.2, 0.35, 0xd8d6d0]],
  boards: [['S', 0.1, 6.5, 3.4, 4.75, 0.1, 'clothes'], ['S', 0.15, 6.45, -0.3, 1.5, 0.05, 'tiles'], ['S', 1.3, 2.9, 1.5, 2.9, 0.06, 'arch'], ['S', 4.4, 6, 1.5, 3.1, 0.06, 'arch'], ['S', 7.7, 9.2, 0.15, 4.3, 0.05, 'door'],
    ...[1.35, 4.5, 7.8].map((u) => ['S', u, u + 1.2, 6, 8.2, 0.05, 'blinds']), ['C', 0.6, 1.7, 5.2, 8.2, 0.05, 'blinds'], ...[[0.7, 6], [4.2, 5.2], [6.1, 5.2], [9.3, 6]].map(([u, y]) => ['L', u, u + 1.2, y, 8.2, 0.05, 'blinds']),
    ['L', 0.05, 6.1, 3.6, 4.75, 0.12, 'wares'], ['L', 6.1, 12.2, 3.6, 4.75, 0.12, 'more'], ['L', 0.1, 5.8, 0, 3.4, 0.08, 'goods', 0.12], ['L', 5.9, 11.6, 0, 3.4, 0.08, 'rack', 0.12], ['C', 0.05, 2.23, 3.4, 4.75, 0.1, 'jackets'], ['N', 3.1, 10.7, 0, 4.7, 0.05, 'mural']],
  pictures: { clothes: [620, 130, clothes], tiles: [360, 100, tiles], arch: [120, 120, arch], door: [140, 380, door], blinds: [90, 170, blinds], wares: [560, 106, wares(5)], more: [560, 106, wares(12)], goods: [470, 280, goods(7)], rack: [470, 280, goods(23)], jackets: [200, 124, wares(31)], mural: [460, 284, mural] },
  glows: [['L', 3, 1.2, 3, 2.4, 2, 1], ['L', 9, 1.2, 3, 2.4, 2, 1]],
  street: [['bollard', 'S', 2.5, 2], ['bollard', 'S', 5, 2], ['bollard', 'L', 3, 1.7], ['bollard', 'L', 5.6, 1.7], ['bollard', 'L', 8.2, 1.7], ['mulberry', 'N', 8.5, 4, 0.7]],
};

const ROSE = 0xc9aa97, IRON = 0x6b3b3c;
const alaziz = plate(440, 86, '#dfe1e2', [['MINI ΜΑΡΚΕΤ ALAZIZ', 0.34, 'plain', 46, '#b3303a', 800], ['ΤΥΠΟΠΟΙΗΜΕΝΑ ΠΡΟΪΟΝΤΑ ΑΝΑΨΥΚΤΙΚΑ ΞΗΡΟΙ ΚΑΡΠΟΙ', 0.8, 'plain', 18, '#2d3566']]);
const veritas = (g, w, h) => {
  ground(g, w, h, '#dcc9c0'), says(g, 'ΚΕΝΤΡΟ ΕΞΥΠΗΡΕΤΗΣΗΣ', w / 2, h * 0.13, w * 0.94, 'plain', h * 0.15, '#cf6f3c', 800), says(g, 'VERITAS', w / 2, h * 0.84, w * 0.5, 'plain', h * 0.2, '#4c4a4c', 500);
  (g.fillStyle = '#3b3436'), g.beginPath(), g.moveTo(w * 0.42, h * 0.28), g.lineTo(w * 0.47, h * 0.28), g.lineTo(w * 0.51, h * 0.66), g.lineTo(w * 0.49, h * 0.66), g.fill(), (g.fillStyle = '#cf5f2c'), g.beginPath(), g.moveTo(w * 0.51, h * 0.66), g.lineTo(w * 0.5, h * 0.42), g.lineTo(w * 0.57, h * 0.28), g.lineTo(w * 0.58, h * 0.4), g.fill();
};
const hall = (g, w, h) => {
  ground(g, w, h, '#b07a66'), (g.fillStyle = '#2f3533'), g.fillRect(w * 0.03, h * 0.03, w * 0.92, h * 0.62), (g.fillStyle = '#d9d8d0'); for (const x of [0.03, 0.24, 0.45]) g.fillRect(w * x, h * 0.03, 5, h * 0.62); for (const y of [0.03, 0.2, 0.42, 0.64]) g.fillRect(w * 0.03, h * y, w * 0.44, 5);
  g.fillRect(w * 0.5, h * 0.2, w * 0.33, h * 0.78), (g.strokeStyle = '#aaa9a2'), (g.lineWidth = 3), g.strokeRect(w * 0.55, h * 0.27, w * 0.23, h * 0.28), g.strokeRect(w * 0.55, h * 0.6, w * 0.23, h * 0.3), (g.fillStyle = '#c08c78'), g.fillRect(0, h * 0.72, w * 0.47, h * 0.28);
};
const long = {
  name: 'liosion-sourmeli long', at: AT, seed: 23092, levels: 5, gf: 5, fh: 3.1, back: 0, first: 1, sun: true, paint: ROSE, slab: [0.28, 0xcdbcae], worn: 0.3,
  flats: { rail: 'bars', iron: IRON, cloth: false },
  ring: [[6.8, -25.3, 2], [17.3, -29.7, 0], [21.8, -17.7, 1], [10.7, -12.85, 0]],
  frames: { S: { wall: 2 } },
  storeys: { 2: [[0.3, 'blind'], [12.11, 'flats']] },
  plain: [['S', 0, null, -0.8, 5, 0, 0x8f7d72, 0.4]],
  panes: [['S', 4.4, 7.1, 3.55, 4.75, 0.04, BIG, OFFICE, 2]],
  boxes: [['S', 0.1, 4.1, 3.3, 3.85, 0, 0.35, 0x9fa3a4], ['S', 4.1, 7.5, 3.15, 3.35, 0, 0.9, 0xd6d2ca], ['S', 4.6, 5.6, 3.5, 4.2, 0.08, 0.5, 0xd5d3cc], ['S', 11.6, 12.08, -0.8, 5, 0, 0.12, 0xb98d7c], ['S', 0, 12.11, 17.4, 17.6, 0, 1.3, 0xcdbcae]],
  rails: [['S', 0.1, 12, 17.6, 0.9, 1.25, 'bars', IRON]],
  cloths: [['S', 0, 4.15, 3.3, 0.9, 0.25, 0xcfcac2], ['S', 7.5, 12.1, 3.5, 0.9, 0.25, 0xd9d3ca]],
  boards: [['S', 0.05, 4.15, 3.95, 4.75, 0.2, 'alaziz', 0.12], ['S', 0.1, 4.05, 0, 3, 0.06, 'roll'], ['S', 4.25, 7.35, 0, 3.1, 0.06, 'hall'], ['S', 7.5, 12.1, 3.55, 4.95, 0.22, 'veritas', 0.2], ['S', 7.6, 11.5, 0, 3.1, 0.06, 'steel']],
  pictures: { alaziz, veritas: [480, 146, veritas], hall: [280, 280, hall], roll: [360, 273, shutter('#8d888a', '#5b575a', '#5a4a55', '#cfc8cc', 5, 51)], steel: [360, 286, shutter('#b9b4ad', '#8b867f', '#d5d2cb', '#4a2530', 5, 57)] },
  street: [['clear', 'S', 6.3, 10.9, 1.5, 'tree']],
};

const NET = 0x1f8f68, POLE = 0x57504a;
const ruin = {
  name: 'liosion-sourmeli ruin', at: AT, seed: 19234, levels: 4, gf: 4, fh: 3.4, back: 0, first: 9, sun: false, paint: 0x857362, slab: [0.2, 0x6d6156], worn: 0.95,
  ring: [[33.7, -8.7, 0], [37.7, 1.6, 2], [24.8, 6.7, 1], [20.7, -3.6, 1]],
  frames: { W: { wall: 2 }, N: { wall: 3 } },
  storeys: { 2: [[11.08, 'blind', { worn: 0.95 }]], 3: [[13.94, 'blind', { worn: 0.95 }]] },
  plain: [['W', 0, null, -0.8, 4, 0, 0x4d4a44, 0.9], ['N', 0, null, -0.8, 4, 0, 0x4d4a44, 0.9]],
  panes: [],
  boxes: [
    ...[0.1, 3.7, 7.3, 10.9].map((u) => ['W', u, u + 0.08, -0.4, 15.6, 1, 1.08, POLE]), ...[4.6, 9.2, 13.8].map((u) => ['N', u, u + 0.08, -0.4, 15.6, 1, 1.08, POLE]),
    ...[7.4, 10.8, 14].flatMap((y) => [['W', 0, 11.08, y, y + 0.1, 0.1, 1, 0x4a3f36], ['N', 0, 13.94, y, y + 0.1, 0.1, 1, 0x4a3f36]]), ['W', 0, 11, 15.1, 15.16, 1, 1.06, POLE],
    ['W', 2.6, 4, -0.3, 2.4, 0.2, 1, 0xd6d2c6], ...[0.3, 5.5, 10.7].map((u) => ['W', u, u + 0.16, -0.4, 3.4, 3.5, 3.66, 0x7a5a48]),
  ],
  rails: [['W', 0, 11.08, 0.4, 7, 1.12, 'net', NET], ['N', 0, 13.94, 0.4, 11, 1.12, 'net', NET], ['W', 7.4, 11.08, 7.4, 3.4, 1.12, 'net', 0x239a70], ['W', 0, 11, 0, 2.7, 3.58, 'bars', 0x9b948a]],
  boards: [['W', 0.2, 9.8, 10.95, 13.6, 0.06, 'stones'], ['W', 0.05, 11, 3.2, 9.4, 1.18, 'drape'], ['W', 2.9, 3.7, 1.1, 2, 1.02, 'hatch']],
  pictures: {
    stones: [560, 155, (g, w, h) => { ground(g, w, h, '#8b7a68'); const r = dice(61); for (let k = 0; k < 420; k++) (g.fillStyle = ['#a39280', '#75655a', '#93806c', '#5f534a'][k % 4]), g.fillRect(w * r(), h * r(), 14, 8); scrawl(g, w * 0.02, h * 0.18, w * 0.94, h * 0.7, '#c9c8c4', '#5a2f3c', 7, 67); }],
    drape: [480, 272, (g, w, h) => { ground(g, w, h, '#1f7f5e'); const f = [['#249a72', 0], ['#1a6d51', 0.2], ['#2aa67b', 0.42], ['#1c7758', 0.64], ['#259670', 0.82]]; for (const [c, x] of f) (g.fillStyle = c), g.beginPath(), g.moveTo(w * x, 0), g.quadraticCurveTo(w * (x + 0.12), h * 0.6, w * (x + 0.05), h), g.lineTo(w * (x + 0.16), h), g.quadraticCurveTo(w * (x + 0.2), h * 0.5, w * (x + 0.14), 0), g.fill();
      (g.strokeStyle = 'rgba(8,50,36,.55)'), (g.lineWidth = 3); for (let k = 0; k < 9; k++) g.beginPath(), g.moveTo(0, h * (0.1 + 0.1 * k)), g.quadraticCurveTo(w * 0.25, h * (0.3 + 0.1 * k), w * 0.5, h * (0.08 + 0.1 * k)), g.quadraticCurveTo(w * 0.75, h * (0.3 + 0.1 * k), w, h * (0.06 + 0.1 * k)), g.stroke();
      (g.fillStyle = '#2b2a26'), g.beginPath(), g.moveTo(w * 0.05, 0), g.quadraticCurveTo(w * 0.3, h * 0.5, w * 0.62, 0), g.fill(); }],
    hatch: plate(80, 90, '#4d5a5c', [['', 0.5, 'plain', 10, '#4d5a5c']]),
  },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '14_21': { 25017: brown, 25019: arcade, 19234: ruin }, '14_20': { 23094: old, 23092: long } };
