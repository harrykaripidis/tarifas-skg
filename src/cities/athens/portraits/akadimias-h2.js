// Ζωοδόχος Πηγή on Ακαδημίας. Measured on Mapillary 354358396499856, 382113260593234, 675723173679258, 733750097982932, 381562977185310 and 864488401611309 (all April 2022).
// The map has one plain rectangle for church and apse: the garden in front of the apse is deeper in reality than the map leaves room for, so it is shortened here.
import { WINDOW } from './draw.js';

const AT = [-185, -859];
/** Metres along Ακαδημίας from the garden end of the map's wall, and metres into the church. */
const P = (u, q) => [0.6 - 0.5235 * u - 0.852 * q, 1.7 - 0.852 * u + 0.5235 * q];
const OCHRE = 0xe8cb8c, GREY = 0xc3c5c4, RED = 0x8e3a32, TILE = 0xa04c38, WHITE = 0xd9d8d2;
const ochre = '#e3c27c', grey = '#c3c5c4', red = '#8e3a32', dark = '#4a5254';

const arch = (g, x, y, a, foot, col) => { (g.fillStyle = col), g.beginPath(), g.moveTo(x - a / 2, foot), g.lineTo(x - a / 2, y + a / 2), g.arc(x, y + a / 2, a / 2, Math.PI, 0), g.lineTo(x + a / 2, foot), g.fill(); };
const dentils = (g, w, y, m) => { for (let x = m * 0.1; x < w; x += m * 0.3) arch(g, x + m * 0.08, y, m * 0.15, y + m * 0.34, '#8f8d85'); };

/** One bay under the eaves, 3.06 m by 4.1 m: the red line climbs over each window and runs on into the next bay. */
function bay(g, w, h) {
  const m = h / 4.1, x = w / 2;
  (g.fillStyle = ochre), g.fillRect(0, 0, w, h), (g.fillStyle = grey), g.fillRect(0, 0, w, m * 0.75), dentils(g, w, m * 0.3, m);
  (g.strokeStyle = red), (g.lineWidth = m * 0.13), g.beginPath(), g.moveTo(0, m * 1.95), g.lineTo(x - m * 0.82, m * 1.95), g.arc(x, m * 1.85, m * 0.82, Math.PI, 0), g.lineTo(x + m * 0.82, m * 1.95), g.lineTo(w, m * 1.95), g.stroke();
  arch(g, x, m * 1.2, m * 1.02, m * 3.92, grey), arch(g, x, m * 1.36, m * 0.7, m * 3.8, '#a9adab');
  (g.fillStyle = dark); for (let k = 0; k < 7; k++) for (const s of [-1, 1]) g.beginPath(), g.arc(x + s * m * 0.16, m * (1.72 + 0.31 * k), m * 0.115, 0, 7), g.fill();
  (g.fillStyle = red), g.fillRect(0, h - m * 0.14, w, m * 0.14);
}
/** A face of the apse, 5.4 m high; only the middle one has glass. */
const apse = (glass) => (g, w, h) => {
  const m = h / 5.4; (g.fillStyle = grey), g.fillRect(0, 0, w, h), dentils(g, w, m * 0.12, m);
  (g.fillStyle = ochre), g.fillRect(w * 0.12, m * 0.7, w * 0.76, h);
  (g.strokeStyle = '#cdb27a'), (g.lineWidth = m * 0.08), g.beginPath(), g.ellipse(w / 2, m * 1.4, w * 0.17, m * 0.4, 0, 0, 7), g.stroke();
  for (const k of [-1, 0, 1]) arch(g, w * (0.5 + 0.23 * k), m * 2.15, w * 0.19, m * 5.2, glass ? grey : '#d2b26e'), arch(g, w * (0.5 + 0.23 * k), m * 2.3, w * 0.12, m * 5.1, glass ? dark : '#dfc184');
  (g.fillStyle = red), g.fillRect(0, h - m * 0.15, w, m * 0.15);
};
function portal(g, w, h) {
  const m = w / 3.2, x = w / 2; (g.fillStyle = ochre), g.fillRect(0, 0, w, h);
  (g.fillStyle = grey), g.beginPath(), g.moveTo(0, m * 0.85), g.lineTo(x, m * 0.08), g.lineTo(w, m * 0.85), g.lineTo(w, m * 1.1), g.lineTo(w * 0.92, m * 1.1), g.lineTo(w * 0.92, h), g.lineTo(w * 0.08, h), g.lineTo(w * 0.08, m * 1.1), g.lineTo(0, m * 1.1), g.fill();
  (g.strokeStyle = '#96978f'), (g.lineWidth = m * 0.05), g.beginPath(), g.moveTo(0, m * 1.08), g.lineTo(0, m * 0.87), g.lineTo(x, m * 0.12), g.lineTo(w, m * 0.87), g.stroke();
  arch(g, x, m * 1.12, m * 1.85, h, '#a3a39b'), arch(g, x, m * 1.2, m * 1.7, m * 2.2, ochre), (g.fillStyle = WHITEISH), g.fillRect(x - m * 0.95, m * 2.1, m * 1.9, h);
  (g.fillStyle = '#4b2a25'), g.fillRect(x - m * 0.74, m * 2.3, m * 1.48, h);
  (g.strokeStyle = '#2d1917'), (g.lineWidth = m * 0.04); for (const s of [-0.7, 0.03]) for (let k = 0; k < 4; k++) g.strokeRect(x + s * m, m * (2.4 + 0.72 * k), m * 0.66, m * 0.6);
  (g.fillStyle = '#1e100f'), g.fillRect(x - m * 0.02, m * 2.3, m * 0.04, h);
}
const WHITEISH = '#d0d0ca';
function tiles(g, w, h) { (g.fillStyle = '#a04c38'), g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 8) (g.fillStyle = '#7c382b'), g.fillRect(x, 0, 3, h), (g.fillStyle = '#b9634a'), g.fillRect(x + 5, 0, 2, h); (g.fillStyle = 'rgba(70,30,22,.35)'); for (let y = 9; y < h; y += 14) g.fillRect(0, y, w, 2); }

const L = 24.98, W = 16.53, bays = [[1.5, 4.5], ...[0, 1, 2, 3, 4].map((k) => [5.6 + 3.06 * k, 8.66 + 3.06 * k]), [21.6, 24.2]];
/** Gable ends stand in steps below the slope of the tiles. */
const steps = [0, 1, 2, 3, 4];
// The game puts a parapet on every flat roof: the walls end lower than the eaves, so that it stays behind them and the tiles are seen.
const church = {
  name: 'akadimias-h2 church', at: AT, seed: 1213, levels: 2, gf: 5.9, fh: 3.4, back: 0, first: 9, paint: OCHRE, slab: [0.1, GREY], flats: { rail: 'none', cloth: false },
  ring: [[...P(30.18, 0), 1], [...P(5.2, 0), 1], [...P(5.2, 5), 1], [...P(3, 5), 1], [...P(1.4, 6.6), 1], [...P(1.4, 9.9), 1], [...P(3, 11.5), 1], [...P(5.2, 11.5), 1], [...P(5.2, W), 2], [...P(30.18, W), 2]],
  frames: {
    N: { wall: 0 }, R: { wall: 1 }, a: { wall: 2 }, b: { wall: 3 }, c: { wall: 4 }, d: { wall: 5 }, e: { wall: 6 }, Q: { wall: 7 }, S: { wall: 8 }, O: { wall: 9 },
    G: { wall: 0, from: [0, -W], to: [0, 0] }, H: { wall: 0, from: [L, 0], to: [L, -W] }, C: { wall: 0, from: [0, -5], to: [L, -5] }, D: { wall: 0, from: [L, -11.5], to: [0, -11.5] },
    F: { wall: 0, from: [-7.5, -W], to: [-7.5, 0] },
  },
  storeys: { 0: [[L, 'blind']], 1: [[5, 'blind']], 2: [[2.2, 'blind']], 3: [[2.262, 'blind']], 4: [[3.3, 'blind']], 5: [[2.262, 'blind']], 6: [[2.2, 'blind']], 7: [[5.03, 'blind']], 8: [[L, 'blind']], 9: [[W, 'blind']] },
  plain: ['N', 'R', 'a', 'b', 'c', 'd', 'e', 'Q', 'S', 'O'].map((f) => [f, 0, null, -0.8, 5.9, 0, OCHRE]),
  panes: [[ 'S', 3, 22, 6.4, 8.6, 0.04, WINDOW, 0, 6, 1]],
  boxes: [
    ...[[0, 1.5], [4.5, 5.6], [20.9, 21.6], [24.2, L]].map(([a, z]) => ['N', a, z, -0.8, 10, 0, 0.16, GREY]), ['N', 0, L, -0.8, 0.55, 0, 0.2, GREY],
    ['R', 3.9, 5.02, -0.8, 10, 0, 0.14, GREY], ['Q', 0, 1.1, -0.8, 10, 0, 0.14, GREY],
    ['N', -0.35, L + 0.35, 10, 10.22, 0, 0.5, TILE], ['S', -0.35, L + 0.35, 10, 10.22, 0, 0.5, TILE], ['R', 0, 5.3, 10, 10.21, 0, 0.35, TILE], ['Q', -0.3, 5.03, 10, 10.21, 0, 0.35, TILE], ['O', 0, W, 10, 10.21, 0, 0.35, TILE],
    ...[['a', 2.2], ['b', 2.262], ['c', 3.3], ['d', 2.262], ['e', 2.2]].map(([f, z], k) => [f, -0.1, z + 0.1, 9.9, 10.19 + 0.004 * k, 0, 0.32, TILE]),
    ['N', 11.7, 14.9, -0.4, 0.16, 0, 0.7, 0xc9c8c0],
    ['G', 5.03, 11.53, 10.2, 11.7, -L, 0, GREY],
    ...['G', 'H'].flatMap((f) => steps.flatMap((k) => [[f, 5.03 + 0.65 * k, 11.53 - 0.65 * k, 11.7 + 0.24 * k, 11.94 + 0.24 * k, -0.3, 0, GREY], [f, 11.53, W - 0.9 * (k + 1), 10.2 + 0.26 * k, 10.46 + 0.26 * k, -0.3, 0, GREY], [f, 0.9 * (k + 1), 5.03, 10.2 + 0.26 * k, 10.46 + 0.26 * k, -0.3, 0, GREY]])),
    ['N', 18.95, 19.05, 13.3, 14.2, -8.3, -8.2, 0x5a5550], ['N', 18.75, 19.25, 13.8, 13.9, -8.31, -8.19, 0x5a5550],
    ['N', -7.05, -3.9, 1.05, 1.85, -0.95, -0.4, 0x3c5f2a], ['N', -3.45, 0, 1.05, 1.85, -0.95, -0.4, 0x3c5f2a], ['F', 9.6, W - 1, 0.95, 1.6, -0.95, -0.4, 0x3c5f2a],
    ['N', -7.5, 0, -0.8, 1.05, -0.3, 0, WHITE], ...[-7.5, -3.9].map((u) => ['N', u, u + 0.45, 1.05, 2.05, -0.38, 0.04, WHITE]),
    ['F', 0, 7.6, -0.8, 0.95, -0.3, 0, WHITE], ['F', 9, W - 0.3, -0.8, 0.95, -0.3, 0, WHITE],
    ...[0, 3.8].map((u) => ['F', u, u + 0.45, 0.95, 1.95, -0.36, 0.05, WHITE]), ['F', 12.5, 12.95, 0.95, 1.95, -0.36, 0.05, WHITE], ['F', 7.2, 7.65, -0.8, 2.5, -0.42, 0.06, WHITE], ['F', 8.95, 9.4, -0.8, 2.5, -0.42, 0.06, WHITE],
  ],
  rounds: [
    ...[2.5, 14].flatMap((u) => [['G', u, 0, 1.25, -0.8, 7.7, OCHRE, -90, 90], ['G', u, 0, 1.3, 4.35, 4.5, RED, -90, 90], ['G', u, 0, 1.5, 7.7, 7.95, TILE, -90, 90], ['G', u, 0, 0.9, 7.95, 8.3, TILE, -90, 90]]),
    ['N', 19, -8.25, 1.2, 11, 12.2, 0xd9c79a], ['N', 19, -8.25, 1.4, 12.2, 12.35, RED], ['N', 19, -8.25, 1.15, 12.35, 12.8, RED], ['N', 19, -8.25, 0.75, 12.8, 13.15, RED], ['N', 19, -8.25, 0.3, 13.15, 13.35, RED],
    ['G', 8.28, 1.1, 2.9, 10.2, 10.55, TILE], ['G', 8.28, 1.1, 2, 10.55, 10.9, TILE], ['G', 8.28, 1.1, 1, 10.9, 11.2, TILE],
  ],
  rails: [['F', 0.45, 3.8, 0.95, 0.85, -0.15, 'bars', 0x24262a], ['F', 4.25, 7.2, 0.95, 0.85, -0.15, 'bars', 0x24262a], ['F', 9.4, 12.5, 0.95, 0.85, -0.15, 'bars', 0x24262a], ['F', 12.95, W - 0.4, 0.95, 0.85, -0.15, 'bars', 0x24262a], ['F', 7.65, 8.95, 0, 2.1, -0.15, 'bars', 0x1c1d20]],
  boards: [
    ...bays.map(([a, z]) => ['N', a, z, 5.9, 10, 0.05, 'akadimias-h2 bay']), ['N', 11.7, 14.9, 0.16, 5.36, 0.07, 'akadimias-h2 portal'],
    ['c', 0, 3.3, 4.5, 9.9, 0.05, 'akadimias-h2 apse'], ['b', 0, 2.262, 4.5, 9.9, 0.05, 'akadimias-h2 blind'], ['d', 0, 2.262, 4.5, 9.9, 0.05, 'akadimias-h2 blind'],
    ['N', -0.35, L + 0.35, 10.22, 11.7, 0.5, 'akadimias-h2 tiles', 0, 5.5], ['S', -0.35, L + 0.35, 10.22, 11.7, 0.5, 'akadimias-h2 tiles', 0, 5.5],
    ['C', -0.35, L + 0.35, 11.7, 13, 0.3, 'akadimias-h2 tiles', 0, 3.55], ['D', -0.35, L + 0.35, 11.7, 13, 0.3, 'akadimias-h2 tiles', 0, 3.55],
  ],
  pictures: { 'akadimias-h2 bay': [306, 410, bay], 'akadimias-h2 portal': [320, 520, portal], 'akadimias-h2 apse': [300, 490, apse(true)], 'akadimias-h2 blind': [206, 490, apse(false)], 'akadimias-h2 tiles': [700, 110, tiles] },
  street: [
    ['mulberry', 'N', 0.8, 2.9, 0.75], ['mulberry', 'N', 9.8, 2.9, 0.8], ['mulberry', 'N', 18.4, 2.9, 0.8], ['lamp', 'N', 6.5, 3.1], ['cabinet', 'N', 0.9, 0.55],
    ...[-6.3, -5, -2.6, -1.2].map((u) => ['thicket', 'N', u, -0.8, 0.25]), ...[-6, -4.5, -2].map((o) => ['thicket', 'N', -6.6, o, 0.25]),
    ['mulberry', 'N', -5.7, -14.1, 0.6], ['mulberry', 'N', -5.9, -10.5, 0.6], ['bush', 'N', -6.3, -11.6, 0.6],
  ],
};

export const PORTRAITS = { '17_23': { 1213: church } };
