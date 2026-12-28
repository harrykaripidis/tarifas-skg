// The car park on the corner of Ιπποκράτους and Διδότου. Measured on Mapillary 523456669239297, 123887470247641, 329828515801165 and 378406090868906 (April 2022), and on 1139009180236446 (November 2021) for the bus shelter.
// The map draws the house up to the corner of the pavement, but a fenced garden lies there: the ring is 4.3 m shorter on that side.
import { BIG, OFFICE, SMALL, ground } from './draw.js';

const AT = [170, -879];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const WALL = 0xcfcfcb, PALE = '#cfcfcb', SILVER = 0x8f97a5, METAL = '#8f97a5', BLUE = 0x1f55a8, POLE = 0x1d74b8, FRAME = 0xd3d8da;
// The sun grazes the long front: anything standing out further than this throws a shadow over the whole wall.
const SKIN = 0.03;
const LONG = 30.58, SIDE = 13.83, FOOT = 7.3, MOUTH = 4.2, DEEP = 5, TOP = 19.8;

/** Letters nobody can read, as sprayers leave them: crooked blocks that lean on one another. */
const spray = (g, seed, x, y, w, h, n, fill, line) => {
  const r = dice(seed), a = w / n; for (let k = 0; k < 5; k++) r();
  (g.lineWidth = Math.max(2, h * 0.045)), (g.strokeStyle = line), (g.lineJoin = 'round');
  for (let k = 0; k < n; k++) {
    const l = x + a * k, j = () => (r() - 0.5) * a * 0.4, up = y + h * 0.16 * r(), low = y + h * (0.86 + 0.14 * r()), mid = (up + low) / 2;
    g.beginPath(), g.moveTo(l + j(), up), g.lineTo(l + a * 0.9 + j(), up + h * 0.1 * r()), g.quadraticCurveTo(l + a * 1.25, mid + j(), l + a * 0.75 + j(), mid + h * 0.06), g.lineTo(l + a * 1.1 + j(), low), g.lineTo(l + a * 0.6 + j(), low - h * 0.1), g.quadraticCurveTo(l + a * 0.3, low + j() * 0.3, l + j(), low - h * 0.05), g.closePath();
    if (fill) (g.fillStyle = fill[k % fill.length]), g.fill();
    g.stroke(), g.beginPath(), g.moveTo(l + a * 0.35, up + h * 0.24), g.lineTo(l + a * 0.7, up + h * 0.28), g.moveTo(l + a * 0.35, mid + h * 0.12), g.lineTo(l + a * 0.5, low - h * 0.2), g.stroke();
  }
};
const tag = (g, seed, x, y, w, h, col) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = Math.max(1.5, h * 0.09)), g.beginPath(), g.moveTo(x, y + h * r()); for (let k = 1; k < 9; k++) g.quadraticCurveTo(x + (w * (k - 0.7)) / 8, y + h * r(), x + (w * k) / 8, y + h * r()); g.stroke(); };

const foot = (g, w, h) => { ground(g, w, h, PALE); (g.fillStyle = METAL), g.beginPath(), g.moveTo(0, 0), g.lineTo(w, 0), g.lineTo(w * 0.75, h), g.lineTo(w * 0.25, h), g.fill(); (g.strokeStyle = '#6f747d'), (g.lineWidth = 4), g.beginPath(), g.moveTo(0, 0), g.lineTo(w * 0.25, h - 2), g.lineTo(w * 0.75, h - 2), g.lineTo(w, 0), g.stroke(); };
const slats = (g, w, h) => { ground(g, w, h, '#c3c7cc'); (g.fillStyle = '#4e535a'); for (let y = 4; y < h - 4; y += 7) g.fillRect(4, y, w - 8, 3.5); };
const mural = (g, w, h) => { ground(g, w, h, PALE); spray(g, 7, w * 0.22, h * 0.05, w * 0.74, h * 0.85, 6, ['#6d7061', '#5c6054', '#777a69'], '#2a2b28'); (g.fillStyle = '#93806c'), g.beginPath(), g.ellipse(w * 0.13, h * 0.58, w * 0.1, h * 0.36, 0, 0, 7), g.fill(), g.stroke(); };
const pier = (seed) => (g, w, h) => {
  ground(g, w, h, PALE); tag(g, seed, w * 0.15, h * 0.12, w * 0.6, h * 0.13, '#2b2b2d'), tag(g, seed + 5, w * 0.3, h * 0.36, w * 0.5, h * 0.08, '#45464a'), tag(g, seed + 9, w * 0.1, h * 0.72, w * 0.7, h * 0.16, '#26262a');
  (g.fillStyle = '#e6e4dc'), g.fillRect(w * 0.18, h * 0.5, w * 0.24, h * 0.14), g.fillRect(w * 0.46, h * 0.5, w * 0.24, h * 0.14), (g.fillStyle = '#5b6f86'); for (let k = 0; k < 6; k++) g.fillRect(w * (k % 2 ? 0.49 : 0.21), h * (0.52 + 0.035 * (k >> 1)), w * 0.17, h * 0.015);
  (g.fillStyle = '#3f77b0'), g.fillRect(w * 0.12, h * 0.92, w * 0.2, h * 0.03);
};
const bubbles = (g, w, h) => { ground(g, w, h, '#8d8983'); tag(g, 3, w * 0.05, h * 0.05, w * 0.4, h * 0.2, '#e4e2de'), tag(g, 8, w * 0.5, h * 0.08, w * 0.45, h * 0.16, '#b5512f'); spray(g, 11, w * 0.02, h * 0.36, w * 0.96, h * 0.56, 6, ['#6d5245', '#7a6153', '#5e4a42'], '#e2dcd4'); };
const shutter = (g, w, h) => { ground(g, w, h, '#83857f'); (g.fillStyle = '#6d6f6a'); for (let y = 4; y < h; y += 8) g.fillRect(0, y, w, 2); spray(g, 23, w * 0.04, h * 0.2, w * 0.92, h * 0.7, 6, ['#b9bab5', '#a5a7a2'], '#2f302f'); };
const long = (g, w, h) => { ground(g, w, h, '#c4c4bf'); spray(g, 31, w * 0.05, h * 0.2, w * 0.9, h * 0.72, 7, ['#9b9d99', '#b4b6b1', '#85888a'], '#2d2f31'); };
const advert = (g, w, h) => { ground(g, w, h, '#1b1e22'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#2f9fd6'), f.addColorStop(1, '#134f8d'), (g.fillStyle = f), g.fillRect(6, 6, w - 12, h - 22); (g.fillStyle = '#dcebf4'); for (let k = 0; k < 4; k++) g.fillRect(w * 0.2, h * (0.3 + 0.08 * k), w * (0.6 - 0.1 * k), h * 0.03); };

const bays = [[3.4, 7.8, 4.75], [12.4, 17, 13.9], [21.9, 26.6, 23.45]], glass = [[7.8, 12.4], [17, 21.9], [26.6, LONG]];
const rows = [0, 1, 2, 3, 4].map((k) => FOOT + 2.5 * k);
const lattice = (f, a, z, n) => [...rows.map((y) => [f, a, z, y - 0.05, y + 0.05, 0, 0.08, FRAME]), ...Array.from({ length: n + 1 }, (_, k) => a + ((z - a) * k) / n).map((u) => [f, Math.max(a, u - 0.05), Math.min(z, u + 0.05), FOOT, TOP, 0, 0.07, FRAME])];

const park = {
  name: 'ippokratous-h6 car park', at: AT, seed: 8000, levels: 6, gf: FOOT, fh: 2.5, back: 0, first: 9, paint: WALL, slab: [0.2, WALL],
  ring: [[-7.18, -11.41, 0], [7.2, -20.6, 2], [4.2, -25.9, 2], [9.4, -29.1, 2], [11.6, -25.4, 2], [16.1, -28.2, 2], [13.9, -32.2, 2], [16.5, -33.9, 0], [26.2, -16.5, 1], [0.51, 0.08, 1]],
  frames: { F: { wall: 8 }, D: { wall: 9 }, A: { wall: 8, from: [0, -DEEP], to: [LONG, -DEEP] }, end: { wall: 8, from: [LONG, -DEEP], to: [LONG, 0] }, G: { wall: 9, from: [8.6, 4.1], to: [8.6, 0] } },
  storeys: { 8: [[LONG, 'blind']], 9: [[SIDE, 'blind']] },
  plain: [['F', 0, null, MOUTH, FOOT, 0, WALL], ['D', 0, 8.8, -0.8, FOOT, 0, WALL], ['D', 8.8, null, MOUTH, FOOT, 0, WALL], ['A', 0, null, -0.8, MOUTH, 0, 0x55534f], ['end', 0, null, -0.8, MOUTH, 0, 0x6b6965]],
  panes: [...rows.flatMap((y, k) => [...glass.map(([a, z]) => ['F', a, z, y, y + 2.5, 0.04, BIG, OFFICE, 3, k + 1]), ['D', 0, 2.7, y, y + 2.5, 0.04, BIG, OFFICE, 2, k + 1]]), ['A', 6.4, 12.6, 0.6, 3.4, 0.05, BIG, SMALL, 4], ['A', 25.6, 30.4, 0.3, 3.4, 0.05, BIG, SMALL, 3]],
  boxes: [
    ['F', 0, 3.4, FOOT, TOP, 0, 0.05, BLUE], ['D', 9.8, SIDE, FOOT, TOP, 0, 0.05, BLUE], ['D', 2.7, 5.5, FOOT, TOP, 0, 0.05, BLUE],
    ...bays.map(([a, z]) => ['F', a, z, FOOT, TOP, 0, 0.07, SILVER]), ['D', 5.5, 9.8, FOOT, TOP, 0, 0.07, SILVER],
    ...glass.flatMap(([a, z]) => lattice('F', a, z, 3)), ...lattice('D', 0, 2.7, 2),
    ...[[4, 6.2], [12.8, 15.4], [21.9, 25.4]].map(([a, z]) => ['F', a, z, -0.8, MOUTH, -1, SKIN, WALL]), ['F', 0, LONG, MOUTH, FOOT - 0.01, -0.3, SKIN, WALL], ['D', 8.8, 9.6, -0.8, MOUTH, -1, 0, WALL],
    ['F', 0, LONG, TOP, TOP + 0.25, -0.3, 0.1, FRAME], ['D', 0, SIDE, TOP, TOP + 0.24, -0.3, 0.09, FRAME],
    ['D', 0, 8.6, -0.8, 0.5, 4, 4.2, 0xc9c6bd], ['G', 0, 4, -0.8, 0.49, -0.2, 0, 0xc9c6bd],
    ['F', 7, 7.12, -0.3, 3.4, 1.5, 1.62, POLE], ['F', 12.4, 12.52, -0.3, 3.4, 1.5, 1.62, POLE],
    ['F', 7.3, 12.2, 2.7, 2.8, 1.2, 2.5, 0xd6d8d6], ['F', 7.3, 12.2, 2.8, 2.88, 1.45, 2.25, 0xe2e4e2], ['F', 7.3, 12.2, 2.62, 2.7, 2.44, 2.5, 0x8f9496],
    ...[7.9, 9.9, 11.9].map((u) => ['F', u, u + 0.09, -0.3, 2.7, 1.25, 1.34, 0x232527]), ['F', 9.9, 12, 0.45, 0.53, 1.35, 1.75, 0x2b2d2f], ['F', 7.6, 7.76, 0.1, 2.4, 1.3, 2.45, 0x1b1e22],
  ],
  floors: [['F', [[0, 0], [LONG, 0], [LONG, -DEEP], [0, -DEEP]], MOUTH, false, 0x8b8984], ['D', [[0, 0], [8.5, 0], [8.5, 4], [0, 4]], 0.3, true, 0x6f8148]],
  rails: [['D', 0, 8.6, 0.5, 1.7, 4.1, 'bars', 0xd6d3ca], ['G', 0, 4, 0.5, 1.7, -0.1, 'bars', 0xd6d3ca]],
  boards: [
    ...bays.flatMap(([a, z, l]) => [['F', a, z, 5, FOOT, 0.09, 'ippokratous-h6 foot'], ['F', l, l + 1.5, FOOT + 0.1, TOP - 0.4, 0.1, 'ippokratous-h6 slats']]), ['D', 5.5, 9.8, 5, FOOT, 0.09, 'ippokratous-h6 foot'], ['D', 6.9, 8.4, FOOT + 0.1, TOP - 0.4, 0.1, 'ippokratous-h6 slats'],
    ['F', 7.4, 12.3, 4.4, 6, 0.05, 'ippokratous-h6 mural'], ['F', 4.1, 6.1, 0.1, 3.4, 0.05, 'ippokratous-h6 pier'], ['F', 13, 15.2, 0.1, 3.4, 0.05, 'ippokratous-h6 pier'], ['F', 22.3, 25, 0.1, 3.4, 0.05, 'ippokratous-h6 pier2'],
    ['A', 0.1, 6, 0, 2.7, 0.05, 'ippokratous-h6 bubbles'], ['A', 15.2, 22, 0, 3.4, 0.05, 'ippokratous-h6 shutter'], ['D', 1, 8.6, 0.3, 2.8, 0.04, 'ippokratous-h6 long'],
  ],
  pictures: {
    'ippokratous-h6 foot': [264, 138, foot], 'ippokratous-h6 slats': [60, 480, slats], 'ippokratous-h6 mural': [500, 164, mural], 'ippokratous-h6 pier': [200, 330, pier(4)], 'ippokratous-h6 pier2': [240, 294, pier(19)],
    'ippokratous-h6 bubbles': [480, 220, bubbles], 'ippokratous-h6 shutter': [500, 250, shutter], 'ippokratous-h6 long': [600, 198, long],
  },
  street: [['mulberry', 'D', 12.6, 6, 0.7], ['lamp', 'F', 5.5, 2], ['lamp', 'F', 25.4, 2], ...[0.6, 2.4, 4.2, 14.2, 16, 17.8, 19.6, 21.4].map((u) => ['bollard', 'F', u, 2.9]), ['cabinet', 'F', 13.4, 0.6]],
};
// The advertisement of the shelter stands across the pavement, so it needs a front of its own on either face.
Object.assign(park.frames, { P: { wall: 8, from: [7.6, 1.3], to: [7.6, 2.45] }, Q: { wall: 8, from: [7.76, 2.45], to: [7.76, 1.3] } });
park.boards.push(['P', 0.04, 1.11, 0.2, 2.36, 0.02, 'ippokratous-h6 advert', 0.3], ['Q', 0.04, 1.11, 0.2, 2.36, 0.02, 'ippokratous-h6 advert', 0.3]);
park.pictures['ippokratous-h6 advert'] = [130, 260, advert];

export const PORTRAITS = { '18_23': { 8000: park } };
