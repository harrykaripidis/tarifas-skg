// Λακωνίας from Αώου to its square. Measured on panoramas of January 2022, the newest there are (Mapillary 678746656594374, 536323074382952, 370356301615280, 1592331154476202, 144200138078447,
// 1690806074590593, 926832214681684, 1158750028231035, 502047491269113, 144141641416603, 643454250269403), straightened by tools/fronts-flat.py. See src/world/portrait.js for what the numbers are.
// The panoramas of the square lie some 8 m off their true place, and those before the yellow and the brown house make all look a fifth too small: the numbers here are set right by the walls of the map.
import { BIG, DOOR, MARKET, OFFICE, PHARMACY, SHOP, SMALL, ground, says } from './draw.js';

const AT = [2575, -1736];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const shade = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x + w * 0.4, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
/** Small print that nobody can read on the photographs. */
const print = (g, x, y, w, lines, step, col, s = 3) => { const r = dice(s); (g.fillStyle = col); for (let k = 0; k < lines; k++) g.fillRect(x, y + k * step, w * (0.45 + 0.55 * r()), step * 0.34); };

/** Wooden shutters of so many leaves in the frame of their window. */
const leaves = (n, wood, slit, rim) => (g, w, h) => {
  ground(g, w, h, rim); const b = (w - 10) / n;
  for (let k = 0; k < n; k++) {
    const x = 5 + k * b; (g.fillStyle = slit), g.fillRect(x, 5, b, h - 10), (g.fillStyle = wood), g.fillRect(x + 1, 5, b - 2, h - 10);
    for (const [a, z] of [[0.09, 0.44], [0.52, 0.92]]) { (g.fillStyle = slit); for (let y = h * a; y < h * z; y += 5) g.fillRect(x + b * 0.2, y, b * 0.6, 2.4); }
  }
};
/** A door on to a balcony with its roller let down: `open` is how much of it, from below, is glass. */
const roller = (open, slats, rim, curtain = '#59615c') => (g, w, h) => {
  ground(g, w, h, rim), (g.fillStyle = slats), g.fillRect(7, 7, w - 14, h - 7);
  (g.fillStyle = 'rgba(0,0,0,.24)'); for (let y = 10; y < h; y += 5) g.fillRect(7, y, w - 14, 1.6);
  if (!open) return;
  const y = h * (1 - open); (g.fillStyle = '#e6e2d8'), g.fillRect(7, y, w - 14, h - y);
  for (const k of [0, 1]) shade(g, 12 + (k * (w - 20)) / 2, y + 5, (w - 32) / 2, h - y - 9, curtain, '#1f2422');
};
/** The pictures of a house, all but its signs drawn smaller: nobody comes near enough to a shutter to see the difference, and a piece of the map has one canvas for them all. */
const spare = (signs, all, k = 0.68) => Object.fromEntries(Object.entries(all).map(([n, [w, h, draw]]) => [n, signs.includes(n) ? [w, h, draw] : [Math.round(w * k), Math.round(h * k), (g) => (g.scale(k, k), draw(g, w, h))]]));
/** The two ends of a balcony on a wall, as fronts of their own, so that its railing goes round them. */
const ends = (id, wall, u0, u1, out) => ({ [`${id}l`]: { wall, from: [u0, 0], to: [u0, out] }, [`${id}r`]: { wall, from: [u1, out], to: [u1, 0] } });
const round = (id, f, u0, u1, y, out, high, kind, col) => [[f, u0, u1, y, high, out, kind, col], [`${id}l`, 0, null, y, high, 0, kind, col], [`${id}r`, 0, null, y, high, 0, kind, col]];
/** A flat bar along a balcony and back to the wall at both its ends. */
const bar = (f, u0, u1, y0, y1, out, col, t = 0.06) => [[f, u0, u1, y0, y1, out - t, out, col], [f, u0, u0 + t, y0, y1, 0.02, out - t, col], [f, u1 - t, u1, y0, y1, 0.02, out - t, col]];

const YELLOW = 0xeec021, GREY = 0x5c5e62;
const yellow = {
  name: 'lakonias yellow', at: AT, seed: 25332, levels: 5, gf: 3.4, fh: 3, back: 0, first: 1, paint: YELLOW, slab: [0.2, GREY], flats: { rail: 'wall', iron: GREY, cloth: 0xcfc3ae },
  // the map has its yard as part of the house
  ring: [[33.5, 25.4, 1], [40.4, 30.4, 2], [33.65, 39.1, 0], [26.8, 34.1, 0]],
  frames: { N: { wall: 0 }, E: { wall: 1 }, ...ends('b', 0, 1.2, 3.8, 1) },
  storeys: { 0: [[8.52, 'blind']], 1: [[2.2, 'blind'], [5.4, 'flats'], [8.4, 'flats'], [11.05, 'blind']] },
  plain: [['N', 0, null, -0.8, 3.4, 0, YELLOW], ['E', 0, null, -0.8, 3.4, 0, YELLOW]],
  panes: [],
  boxes: [
    ['N', 5.5, 7.8, 3.45, 14.9, 0, 0.45, GREY], ['N', 4.3, 4.42, -0.5, 15.2, 0, 0.1, 0xcfa31a], ['N', 0.25, 1.05, -0.4, 1.55, 0.05, 0.5, 0xa9a493],
    ...[0, 1, 2, 3].flatMap((k) => [['N', 1.2, 3.8, 3.4 + 3 * k, 3.55 + 3 * k, 0, 1, GREY], ...bar('N', 1.2, 3.8, 3.55 + 3 * k, 4.25 + 3 * k, 1, GREY, 0.08)]),
    ['N', -0.7, 8.5, 15.4, 15.6, 0, 0.95, 0xe3b53a], ['E', 0, 11, 15.41, 15.59, 0, 0.7, 0xe3b53a],
    ['N', -5.8, 0, -0.8, 1, -0.25, -0.02, 0xb8b0a0], ['E', 0, 11, -0.8, 1, 5.55, 5.78, 0xb8b0a0], ['N', 2.25, 3.35, 1.28, 1.36, 0, 0.1, 0xd9d5ca], ['N', 5.9, 7.1, 1.28, 1.36, 0, 0.1, 0xd9d5ca],
  ],
  floors: [['N', [[-5.7, -0.1], [0, -0.1], [0, -11], [-5.7, -11]], 0.12, true, 0xa39c8c]],
  rails: [...[0, 1, 2, 3].flatMap((k) => round('b', 'N', 1.2, 3.8, 4.25 + 3 * k, 0.97, 0.28, 'bars', 0x4a4a4a)), ['N', -5.7, -0.05, 1, 0.9, -0.13, 'bars', 0xe5e3dc], ['E', 0.05, 11, 1, 0.9, 5.66, 'bars', 0xe5e3dc]],
  hedges: [['N', -5.2, -0.8, -1.3, 1.5]],
  cloths: [['N', 1.1, 3.9, 6.3, 1.5, 0.75, 0xcbbda6], ['N', 1.1, 3.9, 12.3, 1.5, 0.7, 0xcbbda6], ['N', 1.1, 3.9, 15.3, 1.6, 0.5, 0xcbbda6]],
  boards: [['N', 2.25, 3.35, 1.36, 2.78, 0.05, 'low'], ['N', 5.9, 7.1, 1.36, 2.78, 0.05, 'low'], ...[0, 1, 2, 3].flatMap((k) => [['N', 2.4, 3.6, 3.55 + 3 * k, 5.85 + 3 * k, 0.05, 'door'], ['N', 6, 7.4, 4.45 + 3 * k, 5.85 + 3 * k, 0.5, 'four']])],
  pictures: spare([], { low: [100, 128, leaves(3, '#c9c8c2', '#8f8e88', '#e3e0d6')], door: [100, 190, leaves(2, '#dcd8cc', '#a09b8e', '#ece8dc')], four: [126, 126, leaves(4, '#e6e3da', '#a8a499', '#f1eee6')] }),
};

const EARTH = 0x8c7a68, STONE = 0xc2b49d, STAIN = 0xb7a992;
const brown = {
  name: 'lakonias brown', at: AT, seed: 25342, levels: 5, gf: 4.5, fh: 3, back: 1, first: 9, paint: EARTH, slab: [0.25, STAIN], worn: 0.35,
  ring: [[13.7, 31.4, 1], [22.4, 18.3, 1], [33.5, 25.4, 0], [26.8, 34.1, 2], [26.3, 35.2, 2], [24.8, 34.1, 2], [22.2, 37.8, 0]],
  frames: {
    N: { wall: 1 }, W: { wall: 0 }, Nl: { wall: 1, from: [1.3, 0], to: [1.3, 1.4] }, Wr: { wall: 0, from: [8, 1.4], to: [8, 0] },
    hall: { wall: 1, from: [5.2, -0.45], to: [7, -0.45] }, sign: { wall: 0, from: [0.7, 0.25], to: [0.7, 1.35] }, back: { wall: 0, from: [0.72, 1.35], to: [0.72, 0.25] }, cross: { wall: 1, from: [9.75, 0.8], to: [9.75, 0.15] },
  },
  storeys: { 1: [[13.18, 'blind']], 0: [[8.2, 'blind'], [11.8, 'flats', { rail: 'bars', iron: 0xb9b2a4, cloth: false }], [15.73, 'blind']] },
  plain: [['N', 0, 5.2, -0.8, 4.5, 0, EARTH], ['N', 7, null, -0.8, 4.5, 0, EARTH], ['N', 5.2, 7, 3.85, 4.5, 0, EARTH], ['hall', 0, null, -0.8, 3.9, 0, 0xa8998a, 0], ['W', 0, null, -0.8, 4.5, 0, EARTH]],
  panes: [['hall', 0.2, 1.6, 0.1, 3.7, 0.05, DOOR]],
  boxes: [
    // the frame of stone round the entrance, and its two cheeks
    ['N', 4.45, 5.2, -0.6, 4.25, -0.45, 0.12, STONE], ['N', 7, 7.35, -0.6, 4.25, -0.45, 0.12, STONE], ['N', 4.45, 7.35, 3.85, 4.25, -0.45, 0.13, STONE], ['N', 4.9, 7.2, -0.7, 0.1, -0.45, 0.35, 0xcfc8ba],
    ['N', 0.15, 4.4, 1.62, 1.78, 0, 0.08, STONE], ['N', 7.35, 13.18, 1.42, 1.55, 0, 0.08, STONE], ['N', 12, 13.2, -0.8, 1.42, 0, 0.06, 0xc9c2b4], ['W', 0, 0.9, -0.8, 1.42, 0, 0.06, 0xc9c2b4], ['W', 0.9, 9, 1.42, 1.55, 0, 0.08, STONE],
    ...[0, 1, 2, 3].flatMap((k) => [['N', 1.3, 14.6, 4.22 + 3 * k, 4.5 + 3 * k, 0, 1.4, STAIN], ['W', 0, 8, 4.221 + 3 * k, 4.499 + 3 * k, 0, 1.4, STAIN],
      ['N', 1.3, 14.6, 5.38 + 3 * k, 5.46 + 3 * k, 1.32, 1.4, 0x5a3d2e], ['W', -1.32, 8, 5.38 + 3 * k, 5.46 + 3 * k, 1.32, 1.4, 0x5a3d2e], ['N', 1.3, 1.36, 5.38 + 3 * k, 5.46 + 3 * k, 0, 1.32, 0x5a3d2e], ['W', 7.94, 8, 5.38 + 3 * k, 5.46 + 3 * k, 0, 1.32, 0x5a3d2e]]),
    ...[0, 1, 2].map((k) => ['N', 8.95, 13.15, 4.5 + 3 * k, 7.22 + 3 * k, 0, 0.3, EARTH]),
    ['N', 0.3, 0.42, -0.4, 4.1, 0, 0.12, 0x8f8a80], ...[3.95, 7.1, 10.1].map((y) => ['N', 12.1, 12.9, y, y + 0.55, y < 4 ? 0.05 : 0.32, y < 4 ? 0.4 : 0.66, 0xd8d4ca]), ['cross', 0, 0.65, 3.4, 3.8, -0.1, -0.02, 0xe8e6e0],
  ],
  rails: [
    ...[0, 1, 2, 3].flatMap((k) => [['N', 1.3, 14.56, 4.5 + 3 * k, 0.9, 1.36, 'bars', 0xcfc9bd], ['W', -1.36, 8, 4.5 + 3 * k, 0.9, 1.36, 'bars', 0xcfc9bd], ['Nl', 0, null, 4.5 + 3 * k, 0.9, 0, 'bars', 0xcfc9bd], ['Wr', 0, null, 4.5 + 3 * k, 0.9, 0, 'bars', 0xcfc9bd]]),
    ['N', 2.4, 4.1, 1.95, 1, 0.22, 'bars', 0xc4beb2], ['N', 7.35, 8.9, 1.7, 1, 0.22, 'bars', 0x6e5544], ['N', 10.2, 11.75, 1.7, 1, 0.22, 'bars', 0x6e5544], ['W', 2, 4.3, 1.7, 1, 0.22, 'bars', 0x6e5544], ['W', 5.8, 7.3, 1.7, 1, 0.22, 'bars', 0x6e5544],
  ],
  boards: [
    ['N', 0.75, 1.7, 3.2, 4.12, 0.05, 'lattice'], ['N', 2.7, 3.95, 1.85, 4.12, 0.05, 'shut'], ['N', 7.5, 8.75, 1.62, 3.85, 0.05, 'curtain'], ['N', 10.3, 11.6, 1.62, 3.85, 0.05, 'curtain'], ['N', 0.5, 4.1, -0.25, 1.6, 0.05, 'shop', 0.12],
    ['N', 7.4, 9.5, -0.2, 1.4, 0.05, 'ribs'], ['N', 9.8, 11.95, -0.2, 1.4, 0.05, 'ribs'], ['W', 1, 4.6, -0.2, 1.4, 0.05, 'ribs'], ['W', 4.9, 8.5, -0.2, 1.4, 0.05, 'ribs'], ['W', 2.1, 4.2, 1.62, 3.9, 0.05, 'shut'], ['W', 5.9, 7.2, 1.62, 3.9, 0.05, 'shut'],
    ...[0, 1, 2].flatMap((k) => [['N', 1.7, 2.7, 4.52 + 3 * k, 6.8 + 3 * k, 0.05, 'shut'], ['N', 4, 5.3, 4.52 + 3 * k, 6.8 + 3 * k, 0.05, 'shut'], ['N', 6.6, 7.9, 4.52 + 3 * k, 6.8 + 3 * k, 0.05, 'shut'], ['N', 9.7, 11.4, 4.52 + 3 * k, 6.8 + 3 * k, 0.35, 'shut'], ['W', 1.6, 3.2, 4.52 + 3 * k, 6.8 + 3 * k, 0.05, 'shut'], ['W', 5, 6.6, 4.52 + 3 * k, 6.8 + 3 * k, 0.05, 'shut']]),
    // reeds behind the railing of the first storey
    ['N', 3.4, 13.4, 4.55, 5.55, 1.3, 'reeds'], ['sign', 0, 1.1, 2.55, 3.25, 0, 'gift', 0.25], ['back', 0, 1.1, 2.55, 3.25, 0, 'gift', 0.25], ['cross', 0.02, 0.63, 3.42, 3.78, 0.0, 'cross', 0.1], ['hall', 0.2, 1.6, 0.1, 3.7, 0.07, 'entry', 0.05],
  ],
  pictures: spare(['gift'], {
    shut: [96, 170, roller(0, '#694c3e', '#c9b89e')], curtain: [100, 180, roller(0.86, '#6b463b', '#cbbba0', '#7d9186')], ribs: [200, 140, (g, w, h) => { ground(g, w, h, '#cfc7ae'); for (let x = 0; x < w; x += 12) (g.fillStyle = '#8f8873'), g.fillRect(x, 0, 4, h), (g.fillStyle = '#e3dcc6'), g.fillRect(x + 4, 0, 3, h); }],
    lattice: [96, 96, (g, w, h) => { ground(g, w, h, '#c9bca4'); (g.fillStyle = '#4b3a2e'); for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) g.beginPath(), g.ellipse(11 + x * 18.5, 11 + y * 18.5, (x + y) % 2 ? 7 : 4, (x + y) % 2 ? 4 : 7, 0, 0, 7), g.fill(); }],
    shop: [430, 220, (g, w, h) => {
      ground(g, w, h, '#b9ad98'); for (let k = 0; k < 4; k++) shade(g, 6 + k * 107, 6, 97, h - 14, '#2f2f2c', '#141515');
      const G = '#c8962e'; says(g, 'ΡΟΜΑΝ', 161, 22, 90, 'plain', 21, G), says(g, 'ΚΟΥΡΤΙΝΕΣ', 161, 45, 92, 'plain', 21, G), says(g, 'ΜΑΞΙΛΑΡΙΑ', 268, 24, 92, 'plain', 21, G);
      print(g, 338, 22, 76, 6, 22, '#c9bfa8', 8), (g.strokeStyle = 'rgba(190,190,180,.35)'), (g.lineWidth = 5), g.beginPath(), g.arc(268, 105, 34, 0, 7), g.stroke(), (g.fillStyle = '#d9d7cf'), g.fillRect(120, 64, 18, 24);
    }],
    reeds: [512, 52, (g, w, h) => { ground(g, w, h, '#9a7350'); const r = dice(9); for (let x = 0; x < w; x += 3) (g.fillStyle = ['#7f5b3d', '#ab845c', '#8d684a', '#b8946b'][Math.floor(4 * r())]), g.fillRect(x, 5 * r(), 2.4, h); (g.fillStyle = '#6b4c33'), g.fillRect(0, h * 0.3, w, 1.5), g.fillRect(0, h * 0.75, w, 1.5); }],
    gift: [150, 96, (g, w, h) => { ground(g, w, h, '#8c7a68'), (g.fillStyle = '#e9ece6'), g.beginPath(), g.ellipse(w / 2, h / 2, w / 2, h / 2, 0, 0, 7), g.fill(), (g.fillStyle = '#1f8a52'), g.beginPath(), g.ellipse(w / 2, h / 2, w / 2 - 5, h / 2 - 5, 0, 0, 7), g.fill(); says(g, 'Regalo', w / 2, h * 0.58, w * 0.8, 'brush', 42, '#f2f4ee'); (g.fillStyle = '#e8a13a'); for (const x of [-9, 0, 9]) g.beginPath(), g.ellipse(w / 2 + x, h * 0.22, 4, 8, x / 20, 0, 7), g.fill(); (g.fillStyle = '#c23b2c'), g.fillRect(w / 2 - 13, h * 0.29, 26, 4); }],
    cross: [80, 48, (g, w, h) => { ground(g, w, h, '#efede8'), (g.fillStyle = '#c7281f'), g.fillRect(9, 5, 6, 18), g.fillRect(3, 11, 18, 6), print(g, 28, 8, 44, 4, 10, '#a04a44'); }],
    entry: [116, 298, (g, w, h) => { ground(g, w, h, '#5e2f22'); shade(g, 9, 9, w - 18, h * 0.24, '#8a9188', '#4a4a40'), shade(g, 9, h * 0.29, w * 0.36, h * 0.68, '#6f746b', '#22211d'), shade(g, w * 0.5, h * 0.29, w * 0.43, h * 0.68, '#7e8479', '#2b2a24'); (g.fillStyle = '#d8d4c8'), g.fillRect(w * 0.52, h * 0.55, 4, h * 0.14); }],
  }),
};

const PLASTER = 0xc6bca2, PALE = 0xcac99e, OLIVE = 0x56622f;
const green = {
  name: 'lakonias green', at: AT, seed: 25346, levels: 3, gf: 3.9, fh: 3.6, back: 0, first: 9, paint: PLASTER, slab: [0.2, 0xa39878], worn: 0.3,
  ring: [[6.6, 10.6, 1], [15.1, 16.4, 1], [9.4, 24, 2], [7.1, 22, 2], [0.5, 20.2, 0]],
  frames: { N: { wall: 0 }, E: { wall: 1 }, ...ends('b', 0, 3.7, 9.8, 0.95), ...ends('e', 1, 2.6, 5.4, 0.95), hall: { wall: 0, from: [4.75, -0.4], to: [6.05, -0.4] } },
  storeys: { 0: [[10.29, 'blind']], 1: [[9.5, 'blind']] },
  plain: [['N', 0, 4.75, -0.8, 3.9, 0, PALE], ['N', 6.05, null, -0.8, 3.9, 0, PALE], ['N', 4.75, 6.05, 2.5, 3.9, 0, PALE], ['hall', 0, null, -0.8, 2.6, 0, OLIVE, 0], ['E', 0, null, -0.8, 3.9, 0, PALE]],
  panes: [],
  boxes: [
    ['N', 0, 4.25, -0.8, 0.45, 0, 0.04, OLIVE], ['N', 6.45, 10.29, -0.8, 0.45, 0, 0.04, 0x6b6a42], ['E', 0, 9.5, -0.8, 0.45, 0, 0.04, OLIVE], ['N', 4.25, 4.75, -0.8, 2.9, -0.4, 0.05, OLIVE], ['N', 6.05, 6.45, -0.8, 2.9, -0.4, 0.05, OLIVE], ['N', 4.25, 6.45, 2.5, 2.9, -0.4, 0.051, OLIVE],
    ...[3.9, 7.5].flatMap((y) => [['N', 3.7, 9.8, y - 0.22, y, 0, 0.95, 0xa39a7c], ['E', 2.6, 5.4, y - 0.22, y, 0, 0.95, 0xa39a7c]]), ['N', 3.9, 9.9, 11.05, 11.25, 0, 1, 0xa79c80],
    ['N', 0, 10.29, 3.86, 3.92, 0, 0.05, 0x8f8566], ['E', 0, 9.5, 3.86, 3.92, 0, 0.05, 0x8f8566], ['N', -0.02, 10.31, 11.1, 11.95, -0.25, 0.01, PLASTER], ['E', 0.01, 9.5, 11.1, 11.94, -0.25, 0.01, PLASTER],
    ...[1.25, 5.05, 8.65].map((y) => ['N', 0.6, 2.55, y, y + 0.08, 0, 0.1, 0x9a8f78]), ['N', 7.6, 9.25, 0.94, 1.02, 0, 0.1, 0x9a8f78],
  ],
  rails: [...[3.9, 7.5].flatMap((y) => [...round('b', 'N', 3.7, 9.8, y, 0.92, 0.95, 'ornate', 0x9da295), ...round('e', 'E', 2.6, 5.4, y, 0.92, 0.95, 'ornate', 0x9da295)])],
  boards: [
    ['N', 0.65, 2.5, 1.33, 3.12, 0.05, 'six'], ['N', 7.65, 9.2, 1.02, 2.8, 0.05, 'four'], ['hall', 0.25, 1.2, 0.05, 2.2, 0.05, 'door'], 
    ...[5.13, 8.73].flatMap((y) => [['N', 0.65, 2.5, y, y + 1.65, 0.05, 'six'], ['E', 6.9, 8.7, y, y + 1.65, 0.05, 'six'], ['E', 3.3, 4.7, y - 1.2, y + 1.25, 0.05, 'tall']]), ...[4.45, 7.7].flatMap((u) => [['N', u, u + 1.6, 3.92, 6.4, 0.05, 'tall'], ['N', u, u + 1.6, 7.52, 10, 0.05, 'tall']]), ['E', 6.9, 8.8, 1.33, 3.12, 0.05, 'six'],
  ],
  pictures: spare([], {
    six: [180, 170, leaves(6, '#8c9184', '#6d5f4c', '#8f8d78')], four: [150, 170, leaves(4, '#8c9184', '#6d5f4c', '#8f8d78')], tall: [150, 230, leaves(4, '#8f9486', '#6b6252', '#9a9780')],
    door: [100, 226, (g, w, h) => { ground(g, w, h, '#7c7a68'); (g.fillStyle = '#26241f'), g.fillRect(28, 20, w - 44, h * 0.66); g.strokeStyle = '#e8e4d8', g.lineWidth = 3.4; for (let k = 0; k < 3; k++) { const y = 22 + k * 49; g.strokeRect(29, y, w - 46, 47), g.beginPath(), g.moveTo(29, y), g.lineTo(w - 17, y + 47), g.moveTo(w - 17, y), g.lineTo(29, y + 47), g.stroke(), g.beginPath(), g.arc((w + 12) / 2, y + 23, 13, 0, 7), g.stroke(); } (g.fillStyle = '#c9c4b4'), g.fillRect(12, h * 0.42, 6, 20); }],
  }),
};

const SKY = 0xd3dadc, ROSE = 0xe8bda8, LIME = 0xddd8ce, TEAL = '#2fa389';
/** The mark of the speech therapists: a circle in a ring for its o. */
const logen = (g, x, y, s) => { const c = '#26332f'; (g.fillStyle = c), g.fillRect(x - s * 1.42, y - s * 0.36, s * 0.27, s * 0.76), g.fillRect(x - s * 1.42, y + s * 0.2, s * 0.6, s * 0.2), (g.strokeStyle = c), (g.lineWidth = s * 0.07), g.beginPath(), g.arc(x - s * 0.55, y + s * 0.12, s * 0.3, 0, 7), g.stroke(), (g.lineWidth = s * 0.04), g.beginPath(), g.arc(x - s * 0.7, y, s * 0.62, 0, 7), g.stroke(); says(g, 'γεπ', x + s * 0.78, y + s * 0.02, s * 1.5, 'fat', s * 0.95, c); };
const teal = (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#3fb396'), f.addColorStop(0.35, '#a9d8c4'), f.addColorStop(0.6, '#cfe6d8'), f.addColorStop(1, TEAL), (g.fillStyle = f), g.fillRect(0, 0, w, h); };
const pink = {
  name: 'lakonias pink', at: AT, seed: 25324, levels: 2, gf: 4.1, fh: 3.5, back: 0, first: 9, paint: ROSE, slab: [0.25, LIME],
  ring: [[-2.7, 3.4, 1], [6.6, 10.6, 0], [0.5, 20.2, 2], [-7.2, 15.7, 0]],
  frames: { N: { wall: 0 }, l: { wall: 0, from: [0.7, 0], to: [0.7, 1.35] }, r: { wall: 0, from: [11.72, 1.35], to: [11.72, 0] } },
  storeys: { 0: [[0.7, 'blind', { tint: LIME }], [11.76, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.1, 0, SKY, 0.2]],
  panes: [],
  boxes: [
    // the loggia over the whole of the front
    ['N', 0.7, 11.72, 3.85, 4.12, 0, 1.35, LIME], ['N', 0.6, 11.75, 7.5, 7.72, -0.3, 1.45, LIME], ['N', 0, 0.68, -0.8, 7.6, 0, 0.1, 0xd4d6d4], ...[0.7, 4.35, 8, 11.47].map((u) => ['N', u, u + 0.25, 4.12, 7.5, 1.1, 1.351, 0xe3ddd2]), ...bar('N', 0.95, 11.47, 5.02, 5.1, 1.3, 0x6f6a63),
    ['N', 4.25, 6.75, 2.78, 2.95, 0, 0.65, 0xd9d8d2], ['N', 9.95, 11.74, 2.45, 2.6, 0, 0.5, 0xd9d8d2], ['N', 4.85, 6.3, -0.8, 0.2, 0, 0.6, 0xc9c4b8], ['N', 5, 6.15, 0.2, 0.4, 0, 0.32, 0xc9c4b8],
    ['N', 1.85, 3.6, 1.42, 1.5, 0, 0.12, 0xb99f8a], ['N', 7.35, 8.8, 1.12, 1.2, 0, 0.12, 0xb99f8a], ['N', 9.75, 9.83, -0.4, 3.85, 0, 0.09, 0xb9c0c2], ['N', 0.95, 1.02, -0.4, 3.4, 0, 0.09, 0xb9c0c2], ['N', 6.7, 6.95, 1.2, 1.55, 0, 0.12, 0xe8e6de],
  ],
  rails: [['N', 0.95, 11.47, 4.12, 0.92, 1.28, 'bars', 0xe6e2d8], ['l', 0, null, 4.12, 0.92, 0, 'bars', 0xe6e2d8], ['r', 0, null, 4.12, 0.92, 0, 'bars', 0xe6e2d8]],
  boards: [
    ['N', 1.8, 4.05, 3.08, 3.8, 0.07, 'name', 0.15], ['N', 3.62, 4.2, 1.3, 2.95, 0.05, 'list', 0.1], ['l', 0.1, 1.2, 4.2, 4.95, 0.04, 'name', 0.1], ['N', 1.92, 3.52, 1.5, 3.03, 0.05, 'open'], ['N', 5.08, 6.08, 0.4, 2.62, 0.05, 'door'], ['N', 5.05, 6.1, 3, 3.6, 0.05, 'grate'],
    ['N', 7.4, 8.75, 1.2, 2.72, 0.05, 'cream'], ['N', 10.25, 11.05, 0.05, 2.35, 0.05, 'glass'], ['N', 10.4, 11.3, 2.75, 3.3, 0.05, 'grate'], ...[2.9, 5.7, 8.5].map((u, k) => ['N', u, u + 1.4, 4.14, 6.5, 0.05, k ? 'ajar' : 'grey']),
  ],
  pictures: spare(['name'], {
    name: [260, 84, (g, w, h) => { teal(g, w, h), logen(g, w * 0.5, h * 0.42, 38), print(g, w * 0.24, h * 0.86, w * 0.7, 1, 16, '#4d6b60'); }], list: [70, 200, (g, w, h) => { teal(g, w, h), logen(g, w * 0.54, 15, 17), print(g, 9, 34, w - 18, 17, 9, '#2f5a4e', 21); }],
    open: [160, 153, (g, w, h) => { ground(g, w, h, '#ece8dd'), shade(g, 43, 8, w - 86, h - 14, '#3c3835', '#171616'), (g.fillStyle = '#e8e4da'), g.fillRect(w / 2 - 4, 5, 8, h), g.save(), leaves(1, '#e4dfd2', '#aca596', '#ece8dd')(g, 40, h), g.translate(w - 40, 0), leaves(1, '#e4dfd2', '#aca596', '#ece8dd')(g, 40, h), g.restore(); }],
    door: [104, 230, (g, w, h) => { ground(g, w, h, '#cfccc2'), (g.fillStyle = '#efece3'), g.fillRect(6, 6, w - 12, 26), g.fillRect(8, 38, w - 16, h - 40), (g.strokeStyle = '#bdb8aa'), (g.lineWidth = 2), g.strokeRect(17, 48, w - 34, h - 62); (g.fillStyle = '#23262a'); for (const x of [0.36, 0.56]) g.beginPath(), g.roundRect(w * x, 64, 9, 62, 4), g.fill(); (g.fillStyle = '#a8a497'), g.fillRect(w * 0.4, 138, 26, 4); }],
    grate: [104, 60, (g, w, h) => { ground(g, w, h, '#2a2523'), (g.strokeStyle = '#6d5a4c'), (g.lineWidth = 2); for (let x = 5; x < w; x += 11) g.beginPath(), g.moveTo(x, 0), g.lineTo(x, h), g.arc(x + 5, h / 2, 4, 0, 7), g.stroke(); g.strokeRect(1, 1, w - 2, h - 2); }],
    cream: [136, 152, leaves(4, '#ded8c4', '#aaa38f', '#e9e4d6')], grey: [140, 230, leaves(4, '#a3aca4', '#727a72', '#c4c1b2')],
    ajar: [140, 230, (g, w, h) => { ground(g, w, h, '#d5c9b8'), shade(g, 40, 8, w - 80, h - 8, '#4a4540', '#1d1b1a'), (g.fillStyle = '#e8e3d8'), g.fillRect(w / 2 - 4, 5, 8, h), g.save(), leaves(1, '#a3aca4', '#727a72', '#c4c1b2')(g, 38, h), g.translate(w - 38, 0), leaves(1, '#a3aca4', '#727a72', '#c4c1b2')(g, 38, h), g.restore(); }],
    glass: [80, 230, (g, w, h) => { ground(g, w, h, '#a5a9a6'), shade(g, 8, 8, w - 16, h - 40, '#7d8987', '#39413f'), (g.fillStyle = '#c6cac6'); for (let x = 16; x < w - 8; x += 11) g.fillRect(x, 8, 2.5, h - 40); }],
  }),
};

const BUTTER = 0xe6d7ae, BEIGE = 0xcdc2ab, MAROON = 0x5c382c;
function meat(g, w, h) {
  ground(g, w, h, '#5e3a2b'), (g.fillStyle = 'rgba(0,0,0,.2)'); for (let y = 0; y < h; y += 22) g.fillRect(0, y, w, 2);
  (g.fillStyle = '#8fb3bd'), g.beginPath(), g.roundRect(20, 16, w - 40, h - 34, 14), g.fill();
  const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#e2b964'), f.addColorStop(0.12, '#efe4c2'), f.addColorStop(0.88, '#efe6c8'), f.addColorStop(1, '#dfb765'), (g.fillStyle = f), g.beginPath(), g.roundRect(28, 24, w - 56, h - 50, 9), g.fill();
  says(g, 'ΚΡΕΟΠΩΛΕΙΟ', w * 0.52, h * 0.38, w * 0.66, 'comic', 66, '#7b2a26'), says(g, 'ΚΡΕΟΠΩΛΕΙΟ', w * 0.517, h * 0.37, w * 0.66, 'comic', 66, '#b5423c'), says(g, 'ΕΚΛΕΚΤΑ ΚΡΕΑΤΑ', w * 0.5, h * 0.7, w * 0.44, 'comic', 40, '#3f6f8d');
  g.save(), g.translate(40, h * 0.55), g.transform(1, -0.1, 0.1, 1, 0, 0); for (let k = 0; k < 7; k++) (g.fillStyle = k % 2 ? '#eef2f2' : '#2f6f9c'), g.fillRect(0, k * 6, 62, 6); (g.fillStyle = '#2f6f9c'), g.fillRect(0, 0, 24, 24), (g.fillStyle = '#eef2f2'), g.fillRect(9, 0, 5, 24), g.fillRect(0, 9, 24, 5), g.restore();
  g.save(), g.translate(w - 98, h * 0.56), g.transform(1, 0.12, -0.1, 1, 0, 0), (g.fillStyle = '#2c6d90'), g.fillRect(0, 0, 56, 42), (g.fillStyle = '#eef2f2'), g.fillRect(24, 0, 8, 42), g.fillRect(0, 17, 56, 8), g.restore();
}
const cow = (g, x, y, s, col, dark) => {
  g.fillStyle = col; for (const d of [-1, 1]) g.beginPath(), g.moveTo(x + d * s * 0.3, y - s * 0.42), g.quadraticCurveTo(x + d * s * 0.95, y - s * 0.4, x + d * s * 0.78, y - s * 0.95), g.quadraticCurveTo(x + d * s * 0.6, y - s * 0.62, x + d * s * 0.2, y - s * 0.6), g.fill(), g.beginPath(), g.ellipse(x + d * s * 0.72, y - s * 0.18, s * 0.28, s * 0.13, d * 0.3, 0, 7), g.fill();
  g.beginPath(), g.moveTo(x - s * 0.48, y - s * 0.5), g.quadraticCurveTo(x, y - s * 0.8, x + s * 0.48, y - s * 0.5), g.lineTo(x + s * 0.3, y + s * 0.4), g.lineTo(x - s * 0.3, y + s * 0.4), g.fill(), g.beginPath(), g.ellipse(x, y + s * 0.45, s * 0.42, s * 0.28, 0, 0, 7), g.fill();
  g.fillStyle = dark; for (const d of [-1, 1]) g.beginPath(), g.ellipse(x + d * s * 0.2, y - s * 0.2, s * 0.07, s * 0.1, 0, 0, 7), g.fill(), g.beginPath(), g.ellipse(x + d * s * 0.16, y + s * 0.42, s * 0.07, s * 0.05, 0, 0, 7), g.fill();
};
const panel = (g, x, y, w, h) => { // the paper that closes the first bay
  (g.fillStyle = '#d8c4a4'), g.fillRect(x, y, w, h), (g.fillStyle = '#4d2c25'), g.beginPath(), g.roundRect(x + w * 0.2, y + h * 0.09, w * 0.56, h * 0.27, 6), g.fill(), (g.fillStyle = '#efe6d3'), g.beginPath(), g.ellipse(x + w * 0.48, y + h * 0.22, w * 0.22, h * 0.13, 0, 0, 7), g.fill(), cow(g, x + w * 0.48, y + h * 0.23, h * 0.1, '#5e3a30', '#efe6d3');
  (g.fillStyle = '#efe6d3'), g.fillRect(x + w * 0.36, y + h * 0.355, w * 0.46, h * 0.06), says(g, 'ΕΚΛΕΚΤΑ ΚΡΕΑΤΑ', x + w * 0.59, y + h * 0.388, w * 0.44, 'plain', h * 0.045, '#4d2c25'), (g.fillStyle = '#4d2c25'), g.beginPath(), g.roundRect(x + w * 0.1, y + h * 0.6, w * 0.76, h * 0.3, 5), g.fill();
  says(g, 'Από το 1978 στον χώρο', x + w * 0.48, y + h * 0.655, w * 0.66, 'slab', h * 0.05, '#e9dcc6'), says(g, 'Από το 2003 στην γειτονιά σας', x + w * 0.48, y + h * 0.72, w * 0.7, 'slab', h * 0.05, '#e9dcc6'), print(g, x + w * 0.18, y + h * 0.78, w * 0.6, 3, h * 0.035, '#bda58f');
};
function butcherShop(g, w, h) {
  ground(g, w, h, '#17120f'); const m = w / 4.4; panel(g, 5, 5, m * 2, h - 16);
  shade(g, m * 2.1, 6, m * 1.05, h - 18, '#7d5f48', '#3a2c22'); const r = dice(6); for (let k = 0; k < 6; k++) { const y = h * (0.24 + 0.125 * k); (g.fillStyle = '#e4dccb'), g.fillRect(m * 2.13, y + 14, m * 0.42, 4); for (let x = 0; x < 4; x++) (g.fillStyle = ['#a5302a', '#d9b34c', '#7d2430', '#e8e1cf'][Math.floor(4 * r())]), g.fillRect(m * (2.14 + x * 0.1), y, m * 0.08, 14); }
  shade(g, m * 3.25, 6, m * 1.1, h - 12, '#6b523f', '#2a211b'), (g.strokeStyle = '#b08a3c'), (g.lineWidth = 4), g.strokeRect(m * 3.25, 6, m * 1.1, h - 8), (g.fillStyle = '#ffedc8'), g.fillRect(m * 2.2, 14, m * 0.8, 4), g.fillRect(m * 3.4, 16, m * 0.8, 4), (g.fillStyle = '#9a6b3e'), g.fillRect(m * 3.34, h * 0.5, m * 0.9, h * 0.08);
}
function cowWindow(g, w, h) {
  ground(g, w, h, '#1a1512'), shade(g, 6, 6, w - 12, h - 14, '#7a6654', '#3a2e27'); const r = dice(17); for (let k = 0; k < 40; k++) (g.fillStyle = 'rgba(255,225,165,.7)'), g.fillRect(w * r(), h * 0.4 * r(), 2, 2);
  g.save(), g.beginPath(), g.moveTo(w * 0.62, h * 0.95), g.lineTo(w * 0.66, h * 0.66), g.lineTo(w * 0.94, h * 0.64), g.lineTo(w * 0.96, h * 0.95), g.clip(); for (let y = 0; y < 12; y++) for (let x = 0; x < 12; x++) (g.fillStyle = (x + y) % 2 ? '#e9ded4' : '#ae3330'), g.fillRect(w * 0.6 + x * 9, h * 0.62 + y * 9, 9, 9); g.restore();
  print(g, w * 0.32, h * 0.29, w * 0.4, 2, 13, '#c95a4c'), cow(g, w * 0.46, h * 0.6, h * 0.17, '#eec3b4', '#6b2a28');
}
const bars = (red) => (g, w, h) => { ground(g, w, h, '#8d8a82'), (g.fillStyle = red ? '#a5403c' : '#c4beb2'), g.fillRect(w * 0.08, h * 0.12, w * 0.84, h * 0.8), (g.fillStyle = '#d9d3c6'), g.fillRect(w * 0.12, h * 0.42, w * 0.76, h * 0.3), (g.fillStyle = '#1d1c1c'); for (let x = 2; x < w; x += 12) g.fillRect(x, 0, 4, h); for (const y of [0.02, 0.33, 0.64, 0.96]) g.fillRect(0, h * y, w, 4); };
const butcher = {
  name: 'lakonias butcher', at: AT, seed: 25341, levels: 4, gf: 5.3, fh: 3.2, back: 0, first: 1, paint: BUTTER, slab: [0.25, 0xe6dccb], sun: true, flats: { rail: 'glass', iron: 0xb4b8b4, cloth: 0x1f8f6a, stripes: false },
  ring: [[-31.8, 7.8, 1], [-18.1, -7.3, 1], [-2.7, 3.4, 0], [-7.2, 15.7, 2], [-14.8, 9.5, 1], [-17.8, 13.7, 0]],
  frames: { N: { wall: 1 }, W: { wall: 0 }, ...ends('b', 1, 0.2, 15.6, 1.45), hall: { wall: 1, from: [7.7, -0.6], to: [10.1, -0.6] } },
  storeys: { 1: [[18.75, 'blind']], 0: [[3.6, 'blind'], [7.8, 'flats'], [12, 'flats'], [16.2, 'flats'], [20.39, 'flats']] },
  plain: [['N', 0, 7.7, -0.8, 5.3, 0, 0xdfcb8c], ['N', 10.1, null, -0.8, 5.3, 0, 0xdfcb8c], ['N', 7.7, 10.1, 4.5, 5.3, 0, BEIGE], ['hall', 0, null, -0.8, 4.6, 0, BEIGE, 0], ['W', 0, null, -0.8, 5.3, 0, 0xdfcb8c]],
  panes: [['hall', 0.15, 2.25, 0.5, 4.3, 0.05, DOOR], ['W', 0.7, 3.4, 0.35, 2.7, 0.04, BIG, MARKET], ['W', 4, 6.4, 0.35, 2.7, 0.04, BIG, MARKET]],
  boxes: [
    ['N', 0.1, 7, -0.8, 2.55, 0, 0.03, 0xd6cdba], ['N', 6.9, 7.7, -0.8, 5, -0.6, 0.12, BEIGE], ['N', 10.1, 10.6, -0.8, 5, -0.6, 0.12, BEIGE], ['N', 6.9, 10.6, 4.5, 5, -0.6, 0.121, BEIGE], ['N', 7.5, 10.3, -0.8, 0.5, -0.6, 0.25, 0xd5cfc2],
    ['N', 10.62, 18.75, 2.55, 3.05, 0, 0.55, MAROON], ['W', 0, 6.6, 2.551, 3.049, 0, 0.55, MAROON], ['N', 10.62, 18.75, -0.8, 0.35, 0, 0.1, 0xcdc6b8], ['W', 0, 6.6, -0.8, 0.35, 0, 0.1, 0xcdc6b8], ['N', 15.05, 15.45, 0.3, 2.55, 0, 0.12, 0xd4c9b4], ['N', 17.95, 18.76, 0.3, 2.55, 0, 0.12, 0xd4c9b4], ['W', 0, 0.65, 0.3, 2.55, 0, 0.12, 0xd4c9b4], ['W', 3.45, 3.95, -0.8, 5.2, 0, 0.12, 0xd4c9b4], ['W', 6.45, 6.9, -0.8, 5.2, 0, 0.12, 0xd4c9b4],
    ...[0, 1, 2].flatMap((k) => { const y = 5.3 + 3.2 * k; return [['N', 0.2, 15.6, y - 0.05, y + 0.22, 0, 1.45, 0xe6dccb], ...bar('N', 0.2, 15.6, y + 1.1, y + 1.17, 1.45, 0x262626), ...Array.from({ length: 11 }, (_, q) => ['N', 0.2 + q * 1.534, 0.28 + q * 1.534, y + 0.22, y + 1.1, 1.39, 1.44, 0x262626])]; }),
    ['N', -0.1, 18.75, 14.85, 15.05, 0, 1, 0xe6dccb], ['W', -0.99, 20, 14.851, 15.049, 0, 1, 0xe6dccb], ['N', 0.1, 0.22, -0.4, 5.1, 0, 0.12, 0xa89f8c],
    ...[[0.35, 4.3], [4, 3.6], [9.2, 12.8], [14.2, 12.8]].map(([u, y]) => ['N', u, u + 0.85, y, y + 0.6, 0.03, 0.38, 0xddd9cf]), ...[0.95, 4.4].flatMap((u) => [['N', u, u + 2.15, 2.72, 2.8, 0, 0.5, 0x2c2c2a], ['N', u + 0.15, u + 2, 2.8, 3.5, 0.44, 0.47, 0x7e8a76]]),
  ],
  rails: [...[0, 1, 2].flatMap((k) => round('b', 'N', 0.2, 15.6, 5.52 + 3.2 * k, 1.4, 0.88, 'glass', 0xc3c6c2)), ...[0.95, 4.4].map((u) => ['N', u, u + 2.15, 2.8, 0.85, 0.5, 'bars', 0x262624])],
  cloths: [['N', 2.2, 8.9, 8.3, 1.75, 0.95, 0x1f8f6a], ['N', 9.1, 15.5, 8.3, 1.75, 0.95, 0x1c8a66], ['N', 0.3, 7.8, 14.75, 1.8, 0.6, 0x1f8264], ['N', 8, 15.6, 14.75, 1.8, 0.6, 0x1f8a6a], ['N', 16.3, 17.9, 7.95, 0.7, 0.45, 0x5a4038]],
  boards: [
    ['N', 14.4, 18.74, 3.08, 4.95, 0.14, 'sign', 0.12], ['W', 0.02, 4.36, 3.08, 4.95, 0.14, 'sign', 0.12], ['N', 10.65, 15.05, 0.35, 2.55, 0.06, 'shop', 0.35], ['N', 15.45, 17.95, 0.35, 2.55, 0.06, 'cow', 0.35], ['W', 0.7, 3.4, 0.35, 2.55, 0.06, 'cow', 0.35],
    ['N', 13.05, 14.3, 3.15, 4.75, 0.05, 'brown'], ['N', 1.4, 2.85, 2.75, 5, 0.05, 'half'], ['N', 4.85, 6.3, 2.75, 5, 0.05, 'half'], ['N', 0.7, 3, 0.35, 2.4, 0.05, 'cage'], ['N', 4, 6.65, 0.35, 2.3, 0.05, 'redcage'], ['hall', 0.15, 2.25, 0.5, 4.3, 0.07, 'entry', 0.1],
    ...[0, 1, 2].flatMap((k) => { const y = 5.3 + 3.2 * k; return [...[1.3, 4.6, 7.6, 10.4, 13.2].map((u, q) => ['N', u, u + 1.6, y + 0.22, y + 2.5, 0.05, (q + k) % 3 ? 'half' : 'brown']), ['N', 16.4, 17.75, y + 1, y + 2.4, 0.05, k === 1 ? 'white' : 'dark'], ['W', 1, 2.6, y + 1, y + 2.4, 0.05, 'brown']]; }),
    ['N', 1.1, 2.9, 3.4, 3.95, 0.52, 'pots'], ['N', 4.55, 6.4, 3.4, 3.95, 0.52, 'pots'],
  ],
  pictures: spare(['sign'], {
    sign: [440, 190, meat], shop: [484, 242, butcherShop], cow: [240, 212, cowWindow], brown: [120, 150, roller(0, '#5f463a', '#cbbba0')], half: [130, 200, roller(0.72, '#694c3e', '#ddd3bd', '#9aa39b')], white: [120, 126, roller(0, '#d9d6cd', '#e6e0d0')], dark: [120, 126, roller(0.6, '#8a7a68', '#ddd3bd', '#59615c')], cage: [150, 134, bars(false)], redcage: [170, 126, bars(true)],
    entry: [170, 308, (g, w, h) => { ground(g, w, h, '#a8873f'), shade(g, 7, 7, w - 14, h * 0.26, '#8d938c', '#4c4a42'), shade(g, 7, h * 0.31, w * 0.45, h * 0.67, '#6e7067', '#2c2a25'), shade(g, w * 0.52, h * 0.31, w * 0.44, h * 0.67, '#7a7668', '#33302a'); (g.fillStyle = 'rgba(214,190,140,.55)'); for (let k = 0; k < 9; k++) g.fillRect(w * (0.56 + 0.035 * k), h * (0.92 - 0.045 * k), w * 0.2, 4); (g.fillStyle = '#e2ddce'), g.fillRect(w * 0.45, h * 0.6, 4, 26), g.fillRect(w * 0.54, h * 0.6, 4, 26); }],
    pots: [170, 52, (g, w, h) => { ground(g, w, h, '#93967c'); const r = dice(31); for (let k = 0; k < 90; k++) (g.fillStyle = ['#4d6b3c', '#648249', '#3b5631'][k % 3]), g.beginPath(), g.ellipse(w * r(), h * 0.48 * r() + 6, 7, 4, r() * 3, 0, 7), g.fill(); for (let k = 0; k < 5; k++) (g.fillStyle = k % 2 ? '#a8442f' : '#86505f'), g.fillRect(8 + k * 33, h * 0.56, 22, h * 0.44); }],
  }),
  glows: [['N', 13, 1.3, 3.2, 2.6, 2, 1.3], ['N', 16.7, 1.3, 2.6, 2.6, 2, 1.3], ['W', 2, 1.3, 2.6, 2.6, 2, 1.3]],
  street: [['orange', 'W', 5.2, 2.3, 0.85], ['orange', 'W', 10.5, 2.3, 1], ['orange', 'W', 15.5, 2.3, 0.95]],
};

const ASH = 0xc6c3bc, MILK = 0xe6e4dc, NAVY = 0x1d4391;
const chemist = (g, w, h) => {
  ground(g, w, h, '#7f7f7a'); (g.fillStyle = '#c9c9c2'), g.fillRect(4, 4, w - 8, h - 8), (g.strokeStyle = '#4c8a78'), (g.lineWidth = 3), g.beginPath(), g.moveTo(24, h * 0.82), g.bezierCurveTo(2, h * 0.6, 44, h * 0.5, 20, h * 0.34), g.bezierCurveTo(12, h * 0.2, 30, h * 0.14, 32, h * 0.24), g.stroke(), g.beginPath(), g.moveTo(12, h * 0.42), g.lineTo(38, h * 0.42), g.stroke();
  const s = 'ΦΑΡΜΑΚΕΙΟ', b = (w - 54) / 9; [...s].forEach((c, k) => { (g.fillStyle = '#e4e3dc'), g.fillRect(50 + k * b, 5, b - 3, h - 10), says(g, c, 50 + (k + 0.47) * b, h * 0.42, b * 0.9, 'fat', h * 0.62, '#b3232e'); }), print(g, w * 0.68, h * 0.82, w * 0.3, 1, 18, '#43433f');
};
function pacific(g, w, h) {
  ground(g, w, h, '#d9502b'), (g.strokeStyle = '#efe6da'), (g.lineWidth = 3), g.strokeRect(2, 2, w - 4, h - 4), g.save(), g.translate(w * 0.3, h * 0.5), g.transform(1, -0.03, -0.12, 1, 0, 0), says(g, 'Pacific', 0, 0, w * 0.54, 'brush', h * 0.95, '#27246b'), g.restore(), says(g, 'FOOD MARKET', w * 0.78, h * 0.58, w * 0.38, 'plain', h * 0.34, '#f6efe6');
}
const wrap = (mark) => (g, w, h) => {
  ground(g, w, h, '#c48a55'); const r = dice(mark ? 7 : 13); g.save(), g.rotate(-0.35), (g.fillStyle = 'rgba(240,210,170,.32)'); for (let y = -h; y < h * 3; y += 13) for (let x = -w; x < w * 1.4; x += 48) g.fillRect(x + (y % 26), y, 34, 5); g.restore();
  for (let k = 0; k < 16; k++) (g.fillStyle = ['#8a5b3c', '#c7ccb6', '#7d8f78', '#b04a3a'][k % 4]), g.beginPath(), g.ellipse(w * r(), h * r(), 8, 6, 0, 0, 7), g.fill();
  if (mark) (g.fillStyle = '#2f3f8f'), g.beginPath(), g.ellipse(w / 2, h * 0.56, w * 0.29, h * 0.4, 0, 0, Math.PI), g.fill(), (g.fillStyle = '#4f9a4a'), g.beginPath(), g.ellipse(w / 2, h * 0.58, w * 0.29, h * 0.42, 0, Math.PI, 0), g.fill(), (g.fillStyle = '#2f3f8f'), g.fillRect(w * 0.215, h * 0.45, w * 0.57, h * 0.16), says(g, 'Pacific', w / 2, h * 0.56, w * 0.5, 'brush', h * 0.32, '#e8dcc0'), says(g, 'FOOD MARKET', w / 2, h * 0.76, w * 0.34, 'plain', h * 0.09, '#e8dcc0');
  (g.strokeStyle = '#d8d5cc'), (g.lineWidth = 7), g.strokeRect(0, 0, w, h);
};
function store(g, w, h) { // 4.7 m: window, door, window
  ground(g, w, h, '#1b4596'); const m = w / 4.7, r = dice(23); shade(g, 0, 0, w, h * 0.62, '#5b4a3e', '#2a211d'); for (let k = 0; k < 120; k++) (g.fillStyle = ['#c33d2e', '#e0b340', '#e6e1d4', '#4d8a57', '#3f6fae', '#d9772f'][Math.floor(6 * r())]), g.fillRect(w * r(), h * (0.14 + 0.44 * r()), 9, 11);
  for (const [a, b] of [[0, 1.8], [2.65, 4.7]]) { (g.fillStyle = '#d2552f'), g.fillRect(a * m, h * 0.6, (b - a) * m, h * 0.06), (g.fillStyle = '#3f7f96'), g.fillRect(a * m, h * 0.66, (b - a) * m, h * 0.3); for (let x = a + 0.12; x < b - 0.3; x += 0.36) (g.fillStyle = ['#e9ecee', '#b9d3df', '#dfe58a', '#f1f1ee'][Math.floor(4 * r())]), g.fillRect(x * m, h * (0.2 + 0.1 * r()), 0.24 * m, h * 0.24); }
  (g.fillStyle = '#2a5fb0'), g.beginPath(), g.arc(0.7 * m, h * 0.32, h * 0.15, 0, 7), g.fill(), (g.fillStyle = '#e8d26a'), g.beginPath(), g.arc(0.7 * m, h * 0.32, h * 0.115, 0, 7), g.fill(), (g.fillStyle = '#f3f1ea'), g.fillRect(0.55 * m, h * 0.25, 0.28 * m, h * 0.13);
  shade(g, 1.85 * m, h * 0.06, 0.75 * m, h * 0.94, '#8a6a4c', '#3a2a22'), (g.fillStyle = '#ffe9c4'), g.fillRect(1.95 * m, h * 0.1, 0.5 * m, 5), (g.fillStyle = '#1b4596'); for (const x of [0, 1.78, 2.58, 3.6, 4.62]) g.fillRect(x * m, 0, 0.08 * m, h); g.fillRect(0, 0, w, 7);
}
const pharmacy = {
  name: 'lakonias pharmacy', at: AT, seed: 27749, levels: 5, gf: 5.3, fh: 3.2, back: 1, first: 9, paint: ASH, slab: [0.25, MILK], sun: true,
  ring: [[-61, -37.8, 1], [-47.2, -27, 0], [-53.9, -17.3, 2], [-60.9, -21.9, 2], [-62.3, -19.9, 2], [-71.2, -26.8, 2], [-68.2, -29.7, 0]],
  frames: { N: { wall: 0 }, ...ends('b', 0, 0.7, 17.2, 1.35), green: { wall: 0, from: [0.8, 0.12], to: [0.8, 0.95] }, verso: { wall: 0, from: [0.82, 0.95], to: [0.82, 0.12] }, hall: { wall: 0, from: [7.75, -1.1], to: [10.05, -1.1] } },
  storeys: { 0: [[17.52, 'blind']] },
  plain: [['N', 0, 7.75, -0.8, 5.3, 0, ASH], ['N', 10.05, null, -0.8, 5.3, 0, ASH], ['N', 7.75, 10.05, 2.7, 5.3, 0, ASH], ['hall', 0, null, -0.8, 2.8, 0, 0x4a4844, 0]],
  panes: [['N', 0.9, 7.2, 3.5, 4.85, 0.04, BIG, OFFICE, 3], ['N', 7.65, 9.95, 3.45, 4.75, 0.04, BIG, OFFICE, 2], ['N', 3.75, 7.2, 0.05, 2.75, 0.04, BIG, PHARMACY, 2], ['hall', 0.1, 2.2, 0, 2.6, 0.05, DOOR]],
  boxes: [
    ['N', 7.25, 7.7, -0.8, 3.4, -1.1, 0.08, 0xbdb8b0], ['N', 10.05, 10.3, -0.8, 3.4, -1.1, 0.08, 0xbdb8b0], ['N', 7.25, 10.3, 2.7, 3.38, -1.1, 0.09, 0xc4bfb6], ['N', 7.25, 7.62, 3.4, 5.1, 0, 0.1, 0xc9c4ba], ['N', 10, 10.35, 3.4, 5.1, 0, 0.1, 0xc9c4ba],
    ['N', 0.9, 3.65, 1.5, 1.68, 0, 0.14, 0xc9c4ba], ['N', 1.6, 7.22, 2.76, 3.46, 0.02, 0.2, 0xa8a8a2], ['N', 10.35, 17.2, 2.28, 2.74, 0, 0.45, NAVY], ['N', 11.9, 15.9, 2.76, 3.42, 0, 0.12, 0xb84a2c], ['N', 7.75, 10.05, -0.8, 0, -1.1, 0.05, 0xb5b0a6],
    ...[3.62, 6.12].map((u) => ['N', u, u + 0.1, 0, 4.85, 0, 0.1, 0xcfccc4]), ['N', 0.8, 7.3, 4.85, 4.95, 0, 0.09, 0xd9d6ce], ['green', 0, 0.83, 2.72, 3.52, -0.1, -0.02, 0x8f938e], ['N', 0.1, 0.2, -0.4, 5.1, 0, 0.1, 0xa29d94],
    ...[0, 1, 2, 3].flatMap((k) => { const y = 5.3 + 3.2 * k; return [['N', 0.7, 17.2, y - 0.25, y, 0, 1.35, MILK], ...bar('N', 0.7, 17.2, y, y + 0.55, 1.35, MILK, 0.1), ...bar('N', 0.7, 17.2, y + 1.02, y + 1.08, 1.33, 0x1f1f22)]; }), ...[5.3, 8.5, 11.7].map((y) => ['N', 10.3, 10.5, y, y + 2.9, 0, 1.2, 0xcac5bb]),
  ],
  rails: [...[0, 1, 2, 3].flatMap((k) => round('b', 'N', 0.7, 17.2, 5.85 + 3.2 * k, 1.3, 0.5, 'ornate', 0x1f1f22)), ['N', 0.9, 3.6, 1.68, 1, 0.16, 'bars', 0xe9e7e0], ['N', 3.75, 6.1, 0, 1.95, 0.2, 'bars', 0xe9e7e0], ['N', 6.25, 7.2, 0, 2.2, 0.2, 'bars', 0xf1efe9]],
  cloths: [['N', 0.9, 5.4, 8.2, 1.6, 1.05, 0xdccb9c], ['N', 5.5, 10.2, 8.2, 1.6, 1.05, 0xd8c694], ['N', 10.6, 17, 8.2, 1.6, 1, 0xdccb9c], ['N', 7.2, 12, 11.4, 1.6, 1.05, 0xd9c794], ['N', 12.1, 17, 11.4, 1.6, 1.05, 0xdccb9c], ['N', 0.8, 7.2, 14.6, 1.6, 1.1, 0xd9be96], ['N', 7.3, 12, 14.6, 1.6, 1.1, 0xcfc4b0], ['N', 12.1, 17.1, 14.6, 1.6, 1.1, 0xd9be96]],
  boards: [
    ['N', 1.6, 7.2, 2.78, 3.44, 0.22, 'chemist', 0.35], ['green', 0, 0.83, 2.72, 3.52, 0, 'cross', 0.8], ['verso', 0, 0.83, 2.72, 3.52, 0, 'cross', 0.8], ['N', 0.95, 3.6, 1.68, 2.74, 0.05, 'dim', 0.05], ['N', 1.45, 3.45, -0.5, 1.42, 0.05, 'garage'],
    ['N', 10.35, 12.7, 3.5, 4.7, 0.06, 'wrap', 0.05], ['N', 12.7, 15.1, 3.5, 4.7, 0.06, 'mark', 0.05], ['N', 15.1, 17, 3.5, 4.7, 0.06, 'wrap', 0.05], ['N', 11.9, 15.9, 2.76, 3.42, 0.14, 'pacific', 0.4], ['N', 10.35, 15.05, -0.02, 2.3, 0.06, 'store', 0.5], ['N', 15.1, 17, -0.05, 2.3, 0.06, 'blue'], ['hall', 0.1, 2.2, 0, 2.6, 0.08, 'entry'], ['N', 16.7, 17.3, 0.2, 2.95, 1.3, 'flag', 0.05],
    ...[0, 1, 2].flatMap((k) => [1.6, 4.4, 7.2, 11.4, 14.4].map((u, q) => ['N', u, u + (q % 2 ? 2 : 1.6), 5.32 + 3.2 * k, 7.6 + 3.2 * k, 0.05, (q + k) % 2 ? 'half' : 'wood'])),
  ],
  pictures: spare(['chemist', 'pacific', 'cross'], {
    chemist: [600, 70, chemist], cross: [84, 80, (g, w, h) => { ground(g, w, h, '#d5dcd6'), (g.fillStyle = '#14854b'), g.fillRect(w * 0.37, 8, w * 0.26, h - 16), g.fillRect(10, h * 0.36, w - 20, h * 0.28); }], dim: [190, 74, (g, w, h) => { shade(g, 0, 0, w, h, '#4b4643', '#262524'), (g.fillStyle = '#6b2f33'), g.beginPath(), g.ellipse(w * 0.4, h * 0.7, 40, 14, 0, 0, 7), g.fill(); }],
    garage: [150, 140, (g, w, h) => { ground(g, w, h, '#cdc8b6'), (g.fillStyle = 'rgba(90,86,70,.25)'); for (let x = 0; x < w; x += 9) g.fillRect(x, 0, 2, h); (g.fillStyle = '#7d7869'), g.fillRect(w / 2 - 1, 0, 2, h), (g.fillStyle = '#3a3833'), g.fillRect(w * 0.55, h * 0.56, 5, 13); }],
    wrap: [230, 118, wrap(false)], mark: [236, 118, wrap(true)], pacific: [420, 70, pacific], store: [500, 246, store], blue: [150, 180, (g, w, h) => { ground(g, w, h, '#1f4690'), (g.fillStyle = '#143067'); for (let y = 4; y < h; y += 8) g.fillRect(0, y, w, 2.5); says(g, 'ΧΩΡΟΣ', w / 2, h * 0.36, w * 0.4, 'plain', 14, '#e3e7ee'), says(g, 'ΠΑΡΑΛΑΒΩΝ', w / 2, h * 0.47, w * 0.6, 'plain', 14, '#e3e7ee'); }],
    entry: [170, 200, (g, w, h) => { ground(g, w, h, '#1a1a1b'); for (let k = 0; k < 3; k++) shade(g, 8 + k * 53, 30, 46, h - 36, '#5a605f', '#191b1c'); (g.fillStyle = '#111'); for (let x = 12; x < w; x += 10) g.fillRect(x, 30, 2, h - 40); }],
    flag: [62, 280, (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#2e9f86'), f.addColorStop(0.12, '#2f79b8'), f.addColorStop(0.2, '#c2187a'), f.addColorStop(1, '#c2187a'), (g.fillStyle = f), g.fillRect(0, 0, w, h), g.save(), g.translate(w * 0.54, h * 0.52), g.rotate(-Math.PI / 2), says(g, 'InstaShop', 0, 0, h * 0.62, 'round', 40, '#fff'), g.restore(); }],
    half: [130, 190, roller(0.8, '#a59a86', '#d7d1c4', '#6b706a')], wood: [130, 190, roller(0.55, '#6d5a4a', '#d7d1c4', '#5d5148')],
  }),
  glows: [['N', 5.4, 1.3, 2.8, 1.9, 2.4, 2], ['N', 12.6, 1.3, 3.4, 2.6, 2.2, 1.5]],
  street: [['clear', 'N', 7, 1.5, 6.5, 'tree'], ['clear', 'N', 13, 1.5, 6, 'tree']],
};

const SANDY = 0xd9c9a6, PEACH = 0xc98d58;
const tents = (g, w, h) => { ground(g, w, h, '#e6e1d8'); says(g, 'ΤΕΝΤΕΣ', w / 2, h * 0.55, w * 0.86, 'slab', h * 0.78, '#b52430'); };
const awnings = {
  name: 'lakonias tentes', at: AT, seed: 23101, levels: 6, gf: 4.4, fh: 3.2, back: 1, first: 9, paint: SANDY, slab: [0.25, 0xd8c8a8], sun: true,
  ring: [[-51.9, -78.1, 1], [-50.3, -90.1, 0], [-37.7, -92.4, 2], [-32.3, -91.3, 0], [-34.3, -88.5, 2], [-37.7, -88.7, 2], [-37.7, -85.3, 2], [-33.3, -84.5, 0], [-37, -79.2, 2]],
  frames: { W: { wall: 0 }, S: { wall: 8 }, ...ends('b', 0, 0.3, 10.7, 1.3), hall: { wall: 0, from: [5.7, -1], to: [7.9, -1] }, plate: { wall: 0, from: [1.6, 0.2], to: [1.6, 1.4] }, verso: { wall: 0, from: [1.62, 1.4], to: [1.62, 0.2] } },
  storeys: { 0: [[12.11, 'blind']], 8: [[14.94, 'blind', { tint: 0xe6dcc4 }]] },
  plain: [['W', 0, 5.7, -0.8, 4.4, 0, SANDY], ['W', 7.9, null, -0.8, 4.4, 0, SANDY], ['W', 5.7, 7.9, 2.65, 4.4, 0, SANDY], ['hall', 0, null, -0.8, 2.7, 0, 0x23252e, 0], ['S', 0, null, -0.8, 4.4, 0, 0xe0d5bc]],
  panes: [['W', 2.75, 5.25, 0.35, 2.4, 0.04, BIG, SMALL], ['W', 9, 11.45, 0.2, 3.35, 0.04, BIG, SMALL], ['hall', 1, 2.15, 0, 2.4, 0.05, SHOP, OFFICE]],
  boxes: [
    ['W', 4.6, 8.15, 2.65, 2.82, 0, 0.75, 0xb0a693], ['W', 2.65, 5.3, 2.42, 3.5, 0, 0.1, 0xe6e2d8], ['W', 0, 2.6, 1.95, 2.35, 0, 0.12, 0xe0dbcf], ['W', 8.4, 8.9, 1.1, 3.5, 0, 0.12, 0xd8d3c8], ['W', 11.52, 12.06, 1.1, 3.5, 0, 0.12, 0xd8d3c8], ['W', 8.7, 11.5, 3.42, 3.9, 0, 0.2, 0xd8d3c8], ['W', 10.2, 12.4, 4.02, 4.6, 1.25, 1.5, 0xd8d3c8],
    ['W', 0.25, 0.75, -0.8, 4.3, 0, 0.1, 0xd3c4a2], ['W', 12.12, 12.2, -0.3, 19, -0.2, -0.05, 0xc9bb9c], ['plate', 0, 1.2, 2.5, 3.02, -0.1, -0.02, 0x222428],
    ...[0, 1, 2, 3, 4].flatMap((k) => { const y = 4.4 + 3.2 * k; return [['W', 0.3, 10.7, y - 0.3, y + 0.15, 0, 1.3, 0xd8c8a8], ...bar('W', 0.3, 10.7, y + 0.98, y + 1.06, 1.3, 0xe9e6dd), ...bar('W', 0.3, 10.7, y + 0.28, y + 0.35, 1.28, 0xe9e6dd), ...Array.from({ length: 8 }, (_, q) => ['W', 0.3 + q * 1.476, 0.37 + q * 1.476, y + 0.15, y + 0.98, 1.24, 1.29, 0xe9e6dd])]; }),
    ['W', 1.1, 2, 3.7, 4.05, 0.05, 0.45, 0xe6e2d8],
  ],
  rails: [0, 1, 2, 3, 4].flatMap((k) => round('b', 'W', 0.3, 10.7, 4.75 + 3.2 * k, 1.25, 0.62, 'glass', 0x85847f)),
  cloths: [['W', 0.4, 3.9, 7.2, 1.9, 1.15, PEACH], ['W', 4.1, 10.5, 7.2, 1.9, 1.15, 0xcf9560], ['W', 0.4, 6.6, 10.4, 1.9, 1.05, 0xc99a55], ['W', 6.8, 10.5, 10.4, 1.9, 1.05, 0xcc9468], ['W', 1.6, 10.4, 13.6, 0.9, 0.25, 0xc9925e], ['W', 2.4, 9.8, 16.8, 1.6, 0.6, 0xc99c86], ['W', 0.1, 4.2, 3.95, 0.95, 0.3, 0xe0dbcf]],
  boards: [
    ['W', 8.72, 11.48, 3.44, 3.88, 0.22, 'across', 0.2], ['W', 10.2, 12.4, 4.03, 4.59, 1.52, 'across', 0.2], ['W', 8.42, 8.88, 1.12, 3.48, 0.14, 'down', 0.15], ['W', 11.54, 12.04, 1.12, 3.48, 0.14, 'down', 0.15], ['W', 5.6, 7.8, 2.95, 3.75, 0.05, 'blocks'], ['W', 3.5, 4.5, 2.5, 3.4, 0.12, 'seal'],
    ['plate', 0.02, 1.18, 2.52, 3, 0, 'black'], ['verso', 0.02, 1.18, 2.52, 3, 0, 'black'], ['W', 0.15, 1.2, 0.3, 1.9, 0.05, 'low'], ['W', 1.35, 2.4, 0.3, 1.9, 0.05, 'low'], ...[0, 1, 2, 3].flatMap((k) => [1.2, 4.3, 7.6].map((u) => ['W', u, u + 1.9, 4.57 + 3.2 * k, 6.9 + 3.2 * k, 0.05, k % 2 ? 'half' : 'low'])),
  ],
  pictures: spare(['across', 'down'], {
    across: [300, 60, tents], down: [56, 270, (g, w, h) => { ground(g, w, h, '#e6e1d8'); [...'ΤΕΝΤΕΣ'].forEach((c, k) => says(g, c, w / 2, h * (0.1 + 0.162 * k), w * 0.8, 'slab', 43, '#b52430')); }],
    blocks: [210, 80, (g, w, h) => { ground(g, w, h, '#d3ccbd'); for (let y = 0; y < 5; y++) for (let x = 0; x < 11; x++) (g.fillStyle = '#4b443c'), g.beginPath(), g.roundRect(4 + x * 19, 4 + y * 15.4, 14, 10, 4), g.fill(), (g.fillStyle = '#d3ccbd'), g.fillRect(4 + x * 19, 8 + y * 15.4, 14, 2); }],
    seal: [96, 90, (g, w, h) => { ground(g, w, h, '#e6e2d8'), (g.fillStyle = '#55524d'), g.beginPath(), g.arc(w / 2, h / 2, 34, 0, 7), g.fill(), (g.strokeStyle = '#cfccc4'), (g.lineWidth = 2), g.beginPath(), g.arc(w / 2, h / 2, 29, 0, 7), g.stroke(), print(g, w * 0.28, h * 0.42, w * 0.46, 2, 12, '#cfccc4'); }], black: [116, 48, (g, w, h) => { ground(g, w, h, '#222428'), print(g, w * 0.34, 14, w * 0.4, 1, 24, '#9a9a96'), print(g, 18, 34, w - 34, 1, 9, '#77777a'); }],
    low: [110, 160, roller(0, '#9b8d76', '#e0d8c4')], half: [130, 190, roller(0.7, '#a08a6c', '#e3dac4', '#6b6a62')],
  }),
  glows: [['W', 10.2, 1.3, 3, 2.2, 2.1, 1.7]],
};

const OCHRE = 0xcbb077, BRICK = 0xab7259, CLOUD = 0xcdc09a;
/** Glass that is covered from within with pale green. */
const frosted = (name) => (g, w, h) => {
  ground(g, w, h, '#3d4340'), shade(g, 5, 5, w - 10, h - 8, '#a9c4bb', '#86a79f'), (g.fillStyle = 'rgba(255,255,255,.14)'), g.beginPath(), g.moveTo(w * 0.1, h), g.lineTo(w * 0.4, 5), g.lineTo(w * 0.62, 5), g.lineTo(w * 0.32, h), g.fill();
  if (name) (g.fillStyle = '#5a5583'), g.fillRect(w * 0.26, 5, w * 0.48, h * 0.13), says(g, 'no sé', w * 0.5, h * 0.23, w * 0.52, 'didot', h * 0.13, '#4c5160');
};
const ochre = {
  name: 'lakonias ochre', at: AT, seed: 23086, levels: 2, gf: 3.9, fh: 3.3, back: 0, first: 9, paint: OCHRE, worn: 0.4,
  // the way in to the yard, with its blue gate, is house on the map
  ring: [[-49.2, -62.9, 1], [-55.8, -67.7, 1], [-52.8, -75.7, 2], [-40.4, -73.2, 0]],
  frames: { S: { wall: 0 }, W: { wall: 1 }, N: { wall: 2 } },
  storeys: { 1: [[2.3, 'blind', { tint: CLOUD }], [8.54, 'blind', { tint: BRICK }]], 0: [[8.16, 'blind']], 2: [[12.65, 'blind', { tint: CLOUD }]] },
  plain: [['W', 0, 2.3, -0.8, 3.9, 0, CLOUD], ['W', 2.3, null, -0.8, 3.9, 0, OCHRE], ['S', 0, null, -0.8, 3.9, 0, OCHRE], ['N', 0, null, -0.8, 3.9, 0, CLOUD]],
  panes: [],
  boxes: [
    ['W', -2.5, -0.02, -0.8, 2.6, -0.35, -0.2, 0x2b3570], ['W', -2.6, -2.35, -0.8, 3.1, -0.5, 0, 0xb3a796], ['W', 0.85, 2.3, 2.75, 2.93, 0, 0.5, 0xddd8cc], ['W', 1.05, 2.2, -0.8, 0.12, 0, 0.45, 0xd5d0c6], ['W', 2.3, 8.54, -0.8, 0.45, 0, 0.05, 0xc4c0ba], ['S', 0, 8.16, -0.8, 0.45, 0, 0.05, 0xc4c0ba], ['W', 5.4, 6.05, -0.8, 3.85, 0, 0.06, 0xa9a49c],
    ['W', 2.3, 8.54, 3.86, 4.02, 0, 0.12, 0xb9a988], ['S', 0, 8.16, 3.86, 4.02, 0, 0.12, 0xb9a988], ['W', 2.28, 8.55, 7.15, 7.6, -0.2, 0.04, BRICK], ['S', 0.03, 8.16, 7.15, 7.6, -0.2, 0.04, 0xc7b27e], ['W', 0, 2.28, 7.15, 7.3, -0.2, 0.05, 0xbdb193],
    ['W', 0.15, 0.23, -0.4, 6.4, 0, 0.09, 0x8fae9f], ['W', 0.3, 0.37, -0.4, 4.4, 0, 0.09, 0x8fae9f], ['W', 2.62, 2.72, -0.4, 7, 0, 0.1, 0x5f5a52], ['W', 3.1, 3.95, 5.6, 6.2, 0.03, 0.4, 0xd9d6cd],
  ],
  rails: [['W', -2.4, -0.05, 2.6, 0.4, -0.27, 'bars', 0x232a55]],
  cloths: [['W', 4.4, 8.9, 7.1, 2, 1.5, 0x969594], ['S', -0.4, 4.3, 7.1, 2, 1.5, 0x969594], ['S', 5.9, 7.4, 6.45, 0.5, 0.75, 0x5a4a3e]],
  boards: [
    ['W', 3, 4.9, 0.2, 3.05, 0.06, 'named'], ['W', 6.4, 8.1, 0.2, 3.05, 0.06, 'pale'], ['S', 0.5, 2.7, 0.2, 3.05, 0.06, 'pale'], ['S', 5.7, 7.6, 0.2, 2.9, 0.06, 'pale'], ['W', 5.3, 7.9, 5.9, 6.75, 0, 'cloth', 0, 'cloth'], ['W', 1.15, 2.1, 0.12, 2.7, 0.05, 'iron'],
    ['W', -2.48, -0.04, -0.1, 2.58, -0.18, 'gate'], ['W', 0.5, 1.7, 4.9, 6.2, 0.05, 'window'], ['W', 5, 6.4, 4.1, 6.4, 0.05, 'window'], ['W', 6.9, 8.2, 4.1, 6.4, 0.05, 'window'], ['S', 0.8, 2.2, 4.1, 6.4, 0.05, 'window'], ['S', 6, 7.3, 5, 6.4, 0.05, 'window'],
  ],
  pictures: spare(['cloth'], {
    named: [190, 285, frosted(true)], pale: [170, 270, frosted(false)], window: [110, 150, roller(0.75, '#6a5444', '#a8946a', '#5d6260')],
    cloth: [260, 104, (g, w, h) => { ground(g, w, h, '#969594'), says(g, 'no sé', w * 0.5, h * 0.52, w * 0.8, 'didot', h * 0.72, '#4a5a9a'); }],
    iron: [96, 250, (g, w, h) => { ground(g, w, h, '#2a2c33'), shade(g, 6, 6, w - 12, h * 0.68, '#77726a', '#3a3834'), (g.fillStyle = '#24262d'); for (let x = 8; x < w; x += 12) g.fillRect(x, 6, 4, h * 0.7); (g.fillStyle = '#2b3357'), g.fillRect(6, h * 0.72, w - 12, h * 0.26); }],
    gate: [244, 268, (g, w, h) => {
      ground(g, w, h, '#2c3672'); for (let x = 0; x < w; x += 14) (g.fillStyle = '#202857'), g.fillRect(x, 0, 3, h), (g.fillStyle = '#3b4788'), g.fillRect(x + 3, 0, 2, h);
      (g.strokeStyle = '#4654a0'), (g.lineWidth = 3); for (const y of [0.34, 0.68]) for (let x = 8; x < w; x += 20) g.beginPath(), g.arc(x, h * y, 7, 0, 7), g.stroke(); (g.fillStyle = '#1a2148'), g.fillRect(w / 2 - 2, 0, 4, h);
      (g.fillStyle = '#b5322e'), g.beginPath(), g.arc(w * 0.68, h * 0.5, 23, 0, 7), g.fill(), (g.fillStyle = '#4b86b8'), g.beginPath(), g.arc(w * 0.68, h * 0.5, 18, 0, 7), g.fill(), (g.strokeStyle = '#b5322e'), (g.lineWidth = 5), g.beginPath(), g.moveTo(w * 0.68 - 13, h * 0.5 - 13), g.lineTo(w * 0.68 + 13, h * 0.5 + 13), g.moveTo(w * 0.68 + 13, h * 0.5 - 13), g.lineTo(w * 0.68 - 13, h * 0.5 + 13), g.stroke();
    }],
  }),
  street: [['clear', 'W', 4, 2, 6, 'tree'], ['orange', 'W', 1.2, 2.4, 0.95], ['orange', 'W', 6, 2.4, 1.1], ['orange', 'S', 4.2, 2.2, 0.8]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '28_20': { 25332: yellow, 25342: brown, 25346: green, 25324: pink, 25341: butcher }, '28_19': { 27749: pharmacy, 23101: awnings, 23086: ochre } };
