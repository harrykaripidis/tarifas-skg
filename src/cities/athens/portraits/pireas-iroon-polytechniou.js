// Ηρώων Πολυτεχνείου at Βασιλέως Γεωργίου Α΄ in Piraeus, with πλατεία Κοραή: measured on panoramas of October 2022 (Mapillary 459337866124317, 511770247640353, 130166106532786, 5551845724852295,
// 2780589715407954, 696053045222078) and on photos of October 2023 (1079240296775663, 1390376785224517). See src/world/portrait.js for what the numbers are. The theatre is a building of the game's own.
import { BAKERY, BIG, CAFE, CLOTHES, OFFICE, SMALL, ground, plate, says } from './draw.js';

const AT = [-7712, 3611];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647, many = (n, f) => Array.from({ length: n }, (_, k) => f(k));
const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const shape = (g, col, ...pts) => ((g.fillStyle = col), g.beginPath(), pts.forEach(([x, y], k) => g[k ? 'lineTo' : 'moveTo'](x, y)), g.fill());
const glass = (g, x, y, w, h, a = '#7d8c93', b = '#2f383c') => { const f = g.createLinearGradient(x, y, x + w * 0.6, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
/** A row of n windows, each of so many panes, in frames of one colour; what is behind them differs. */
const row = (n, panes, back, frame, gap, seed) => (g, w, h) => {
  const r = dice(seed), b = w / n; ground(g, w, h, back);
  for (let k = 0; k < n; k++) {
    const x = b * (k + gap / 2), ww = b * (1 - gap); box(g, frame, x, 0, ww, h);
    for (let q = 0; q < panes; q++) { const t = r(), c = t < 0.3 ? ['#cdd9dc', '#92a5ac'] : t < 0.65 ? ['#8aa0a8', '#46565d'] : t < 0.85 ? ['#a39a88', '#6a6253'] : ['#4f5f66', '#1f2629']; glass(g, x + 2 + (q * (ww - 2)) / panes, 2.5, (ww - 2) / panes - 2, h - 5, ...c); }
  }
};
const cooler = (f, u, y, o = 0) => [f, u, u + 0.85, y, y + 0.6, o + 0.05, o + 0.4, 0xdedcd4];

// --- west: the block that has stood for years behind a net, a house printed on it ---
const NET = 0xc6baa9, NETS = '#c6baa9', LOW = '#a59581';
const folds = (g, w, h, s, n) => { const r = dice(s); for (let k = 0; k < n; k++) { const x = w * r(), ww = w * (0.01 + 0.05 * r()), f = g.createLinearGradient(x, 0, x + ww, 0); f.addColorStop(0, 'rgba(70,50,35,0)'), f.addColorStop(0.5, r() < 0.5 ? 'rgba(70,50,35,.16)' : 'rgba(255,245,230,.16)'), f.addColorStop(1, 'rgba(70,50,35,0)'), (g.fillStyle = f), g.fillRect(x, 0, ww, h); } };
/** The drawing of the old front that is printed on the net, half washed out. */
const net = (bays, s, address) => (g, w, h) => {
  const r = dice(s); ground(g, w, h, NETS), box(g, LOW, 0, h * 0.5, w, h * 0.5), box(g, 'rgba(110,85,62,.35)', 0, h * 0.72, w, h * 0.28);
  g.strokeStyle = 'rgba(96,74,54,.5)', g.lineWidth = 1;
  for (let j = 0; j < 6; j++) for (let k = 0; k < bays; k++) { const b = w / bays, x = b * (k + 0.2), y = h * (0.08 + j * 0.153), ww = b * 0.6, hh = h * 0.1; g.strokeRect(x, y, ww, hh), g.strokeRect(x + ww * 0.12, y + hh * 0.1, ww * 0.34, hh * 0.8), g.strokeRect(x + ww * 0.54, y + hh * 0.1, ww * 0.34, hh * 0.8); }
  for (let k = 0; k <= bays; k++) g.beginPath(), g.moveTo((k * w) / bays, 0), g.lineTo((k * w) / bays, h), g.stroke();
  folds(g, w, h, s, 40); for (let k = 0; k < 9; k++) box(g, 'rgba(180,140,90,.22)', w * r(), h * 0.4 * r(), w * 0.08, h * 0.012);
  if (address) says(g, 'www.destinationpiraeus.com', w * 0.55, h * 0.025, w * 0.62, 'thin', h * 0.034, 'rgba(120,95,70,.9)');
};
const plainNet = (s) => (g, w, h) => { ground(g, w, h, '#b7a692'), box(g, '#9d8974', 0, h * 0.8, w, h * 0.2), folds(g, w, h, s, 60); g.strokeStyle = 'rgba(70,52,38,.6)', g.lineWidth = 1.5; for (const u of [0.2, 0.42, 0.66, 0.85]) g.beginPath(), g.moveTo(w * u, 0), g.quadraticCurveTo(w * (u + 0.006), h / 2, w * u, h), g.stroke(); };
const emblem = (g, w, h) => {
  ground(g, w, h, '#b7a692'), folds(g, w, h, 77, 12); g.strokeStyle = '#a8453a', g.lineWidth = w * 0.06, g.beginPath(), g.arc(w * 0.5, h * 0.36, w * 0.3, 0, 7), g.stroke();
  g.lineWidth = 2, g.beginPath(), g.moveTo(w * 0.36, h * 0.42), g.quadraticCurveTo(w * 0.44, h * 0.22, w * 0.5, h * 0.36), g.quadraticCurveTo(w * 0.58, h * 0.24, w * 0.64, h * 0.42), g.stroke(), says(g, 'ΕΥΓΕΝΗΣ ΧΟΡΗΓΙΑ', w * 0.5, h * 0.82, w * 0.86, 'slab', h * 0.1, '#6f4f40');
};
const TOP = 27.4, wrapped = (s) => ({ tint: s });
const veiled = {
  name: 'pireas-iroon-polytechniou-net', at: AT, seed: 12814, style: 2, levels: 7, gf: 5.5, fh: 3.65, back: 0, first: 99, paint: NET,
  ring: [[-49, 3.5, 2], [-46.9, 4.9, 1], [-60.7, 25.4, 2], [-62.8, 23.9, 1], [-69, 33.2, 2], [-74.1, 29.8, 2], [-75.2, 31.5, 2], [-100.9, 14.2, 2], [-99.9, 12.8, 2], [-107, 8.3, 1], [-79.4, -31.8, 1], [-72, -26.5, 2], [-70.5, -28.4, 1], [-46.8, -12.6, 2], [-48, -11, 1], [-41.9, -7, 1]],
  frames: { a: { wall: 1 }, b: { wall: 3 }, c: { wall: 15 }, n: { wall: 12 }, m: { wall: 14 }, p: { wall: 10 }, q: { wall: 9 } },
  storeys: { 1: [[24.71, 'blind', wrapped(NET)]], 3: [[11.18, 'blind', wrapped(NET)]], 9: [[48.65, 'blind', wrapped(0xb7a692)]], 10: [[9.1, 'blind', wrapped(0xb7a692)]], 12: [[28.47, 'blind', wrapped(0xb7a692)]], 14: [[7.29, 'blind', wrapped(0xb7a692)]], 15: [[12.67, 'blind', wrapped(NET)]] },
  plain: [['a', 0, null, -0.8, 5.5, 0, 0x8b7864], ['b', 0, null, -0.8, 5.5, 0, 0x8b7864], ['c', 0, null, -0.8, 5.5, 0, 0x8b7864], ['n', 0, null, -0.8, 5.5, 0, 0xc9c5ba], ['m', 0, null, -0.8, 5.5, 0, 0xc9c5ba], ['p', 0, null, -0.8, 5.5, 0, 0xc9c5ba], ['q', 0, null, -0.8, 5.5, 0, 0x9d8974]],
  panes: [['n', 1.5, 6, 0, 2.9, 0.04, BIG, SMALL, 2], ['n', 22, 27, 0, 2.9, 0.04, BIG, OFFICE, 2]],
  boxes: [
    // the net hangs from a scaffold, over the hollows between the parts of the front
    ['a', -2.5, 27.2, 27.3, 27.6, -2.5, 0.12, 0x6b5a4a], ['a', 24.75, 25.4, 2.4, TOP, -2.6, 0.02, 0x4f4034], ['a', -0.5, -0.06, 2.4, TOP, -2.6, 0.02, 0x7c6a58], ['m', 7.25, 7.75, 5.5, TOP, -1.9, 0.02, 0x4a3b30], ['n', -0.08, -0.02, 5.5, TOP, -2.1, 0.02, 0x4a3b30], ['p', 9.1, 9.16, 5.5, TOP, -2.4, 0, 0x9d8974],
    // the low part that stands out, wrapped as well
    ['a', -3.3, 23.6, 2.5, 8.6, 0.1, 3.4, 0xd6c8b4],
    // the white boards of the site
    ['a', -13.6, 38.2, -0.6, 2.25, 4.2, 4.3, 0xeceae4], ['a', 37.9, 38.2, -0.6, 2.25, -2.4, 4.2, 0xeceae4], ['a', -13.6, -13.3, -0.6, 2.25, -2.4, 4.2, 0xeceae4],
    // over the closed shops of Βασιλέως Γεωργίου
    ['n', 0, 28.4, 4.55, 4.85, 0, 1.2, 0xd8d3c6], ['m', 0, 7.2, 4.55, 4.85, 0, 1, 0xd8d3c6], ...[0, 7, 14, 21, 28].map((u) => ['n', Math.min(u, 27.9), Math.min(u, 27.9) + 0.55, -0.8, 4.55, 0, 0.15, 0xdcd8cc]), ['n', 0, 28.4, 5.3, 5.55, 0, 0.1, 0x5b4a3c],
  ],
  boards: [
    ['a', 0.02, 24.68, 2.5, TOP, 0.06, 'middle'], ['b', 0.02, 11.14, 2.5, TOP, 0.06, 'wing'], ['c', 0.02, 12.65, 2.5, TOP, 0.06, 'wing'], ['a', -3.28, 23.58, 2.52, 8.58, 3.43, 'low'],
    ['n', 0.02, 28.44, 5.56, TOP, 0.06, 'side'], ['p', 0.02, 9.08, 5.56, TOP, 0.06, 'side'], ['m', 0.02, 7.26, 5.56, TOP, 0.06, 'side'], ['m', 1.6, 5.4, 6.2, 10.4, 0.09, 'emblem'],
    ['n', 8, 13.4, 0, 3.4, 0.05, 'shut'], ['n', 15, 20.4, 0, 3.4, 0.05, 'shut'], ['m', 1, 3.8, 0, 3, 0.05, 'dark'], ['m', 4.4, 6.6, 0, 3, 0.05, 'shut'], ['p', 1, 8, 0, 3.4, 0.05, 'shut'],
  ],
  pictures: {
    middle: [420, 420, net(7, 3, true)], wing: [200, 400, net(3, 8)], low: [360, 82, (g, w, h) => { ground(g, w, h, '#d9ccb8'), folds(g, w, h, 12, 40); g.strokeStyle = 'rgba(120,95,70,.45)'; for (let k = 0; k < 9; k++) g.strokeRect(w * (0.02 + k * 0.11), h * 0.12, w * 0.07, h * 0.74); }],
    side: [420, 300, plainNet(19)], emblem: [120, 134, emblem], shut: [120, 80, (g, w, h) => { ground(g, w, h, '#7d8079'); for (let y = 0; y < h; y += 4) box(g, '#656860', 0, y, w, 1.4); box(g, '#b8b39f', w * 0.1, h * 0.5, w * 0.14, h * 0.22), box(g, '#c4b7a8', w * 0.3, h * 0.44, w * 0.1, h * 0.25); }], dark: plate(60, 60, '#1c1e1e', [['ZEI', 0.5, 'didot', 13, '#d8d2c4']]),
  },
  glows: [['n', 4, 1.3, 2.6, 1.6, 1.5, 1.2]],
};

// --- south-west: offices with a pharmacy-black shop under them ---
const STONE = 0xe6dccc, WS = 3.2, G1 = 5.7;
const ROWS7 = many(7, (k) => G1 + 0.85 + k * WS);
const corner = {
  name: 'pireas-iroon-polytechniou-corner', at: AT, seed: 2829, style: 2, levels: 8, gf: G1, fh: WS, back: 0, first: 99, paint: STONE,
  ring: [[-82, 62.2, 0], [-73.8, 50, 2], [-56.6, 61.6, 1], [-68.2, 78.8, 0], [-74.8, 74.4, 2], [-73.9, 73, 2], [-81.1, 68.1, 2], [-78.6, 64.4, 2]].map(([x, z, s], i) => [x, z, i === 1 ? 1 : s]),
  frames: { N: { wall: 1 }, E: { wall: 2 } },
  storeys: { 1: [[20.75, 'blind']], 2: [[20.75, 'blind']] },
  plain: [['N', 0, null, -0.8, G1, 0, 0x26282a], ['E', 0, null, -0.8, G1, 0, 0x26282a]],
  panes: [['N', 0.6, 9, 0, 3.5, 0.04, BIG, SMALL, 3], ['N', 10, 20, 0, 3.2, 0.04, BIG, CAFE, 3], ['E', 14.2, 20.2, 0, 3.5, 0.04, BIG, SMALL, 2], ['E', 7.6, 13, 0, 3.3, 0.04, BIG, CLOTHES, 2], ['E', 0.6, 6.6, 0, 3.3, 0.04, BIG, OFFICE, 2]],
  boxes: [
    ['N', 0, 20.75, 4.55, 4.95, 0, 1.9, 0xd9d2c4], ['E', 0, 22.65, 4.55, 4.95, 0, 1.9, 0xd9d2c4], ['N', 0, 20.75, 3.75, 4.5, 0, 0.35, 0x17181a], ['E', 0, 20.75, 3.75, 4.5, 0, 0.35, 0x17181a],
    // the thin ribs and bands between the windows
    ...many(7, (k) => ['N', Math.min(k * 3.43, 20.5), Math.min(k * 3.43, 20.5) + 0.25, G1, 28.1, 0, 0.16, 0xf0e8da]), ...many(7, (k) => ['E', Math.min(k * 3.43, 20.5), Math.min(k * 3.43, 20.5) + 0.25, G1, 28.1, 0, 0.16, 0xf0e8da]),
    ...ROWS7.flatMap((y) => [['N', 0, 20.75, y - 0.14, y - 0.02, 0, 0.2, 0xf0e8da], ['E', 0, 20.75, y - 0.14, y - 0.02, 0, 0.2, 0xf0e8da]]),
    ['N', 0, 20.75, 28, 28.3, 0, 0.35, 0xefe7d8], ['E', 0, 20.75, 28, 28.3, 0, 0.35, 0xefe7d8],
    // the storey that stands back
    ['N', 1.8, 20.2, 28.1, 30.6, -14, -1.8, 0xe6dccc], ['N', 1.2, 20.4, 30.6, 30.85, -14.4, -1.1, 0xefe7d8],
    ...[[2, 1], [4.2, 0], [5.4, 0], [8, 0], [2.6, 2], [6, 2], [9.4, 1], [12.2, 3], [5, 4], [15, 3], [11, 5], [3, 6], [8.6, 6], [13, 6], [17, 5], [18, 2]].flatMap(([u, k]) => [cooler('N', u, ROWS7[k] - 0.75), cooler('E', 19 - u, ROWS7[k] - 0.75)]),
  ],
  rails: [['N', 0, 20.7, 28.3, 0.9, 0.2, 'bars', 0x8d8a83], ['E', 0, 20.7, 28.3, 0.9, 0.2, 'bars', 0x8d8a83], ['N', 1.6, 20.2, 30.85, 0.9, -1.4, 'bars', 0x8d8a83]],
  cloths: [['E', 13.8, 20.4, 4.5, 1.8, 1.3, 0x1c1d1f, 0.36], ['N', 12, 20.2, 4.5, 2.4, 0.9, 0xddd9d0, 0.36]],
  boards: [
    ...ROWS7.flatMap((y, k) => [['N', 0.3, 20.5, y, y + 1.65, 0.05, k % 2 ? 'rowA' : 'rowB', 0], ['E', 0.3, 20.5, y, y + 1.65, 0.05, k % 2 ? 'rowB' : 'rowA', 0]]),
    ['N', 2.6, 6.4, 28.9, 30.2, -1.76, 'rowC'], ['N', 7, 19.8, 28.9, 30.2, -1.76, 'rowA'],
    ['N', 0.4, 9.2, 0.05, 3.7, 0.08, 'fasma', 0.5], ['E', 14.2, 20.4, 0.05, 3.7, 0.08, 'fasma', 0.5], ['E', 0.6, 13, 3.78, 4.47, 0.37, 'band', 0.4],
  ],
  pictures: {
    rowA: [480, 40, row(6, 2, '#e2d8c8', '#efece4', 0.16, 11)], rowB: [480, 40, row(6, 2, '#e2d8c8', '#efece4', 0.16, 37)], rowC: [90, 32, row(2, 2, '#e2d8c8', '#efece4', 0.16, 5)], band: plate(420, 24, '#17181a', []),
    fasma: [460, 190, (g, w, h) => {
      const r = dice(4); ground(g, w, h, '#121314'); for (const x of [0.02, 0.35, 0.68]) glass(g, w * x, h * 0.04, w * 0.3, h * 0.92, '#3a3630', '#15151a'), box(g, '#b79a5e', w * x, h * 0.04, 2, h * 0.92), box(g, '#b79a5e', w * x, h * 0.26, w * 0.3, 2);
      for (let k = 0; k < 26; k++) box(g, ['#a3987f', '#6d7278', '#8a4a40', '#8f7a48'][k % 4], w * (0.04 + 0.92 * r()), h * (0.45 + 0.12 * Math.floor(4 * r())), 7, 8);
      box(g, '#121314', w * 0.38, h * 0.1, w * 0.26, h * 0.17), says(g, 'φασμα', w * 0.51, h * 0.18, w * 0.22, 'round', h * 0.14, '#f2f0ea');
    }],
  },
  glows: [['N', 5, 1.4, 3.4, 2.2, 2, 1.6], ['E', 17, 1.4, 3, 2.2, 2, 1.6], ['N', 15, 1.4, 3.2, 2.4, 2, 1.4]],
};

// --- south: the long cream house of public offices ---
const CREAM = 0xf0e6d0, YS = [[7.2, 1.75], [10.9, 2.6], [15.3, 1.7], [18.8, 1.75]], GB = 5.6;
const wide = (u) => YS.map(([y, h], k) => ['N', u, u + 4.9, y, y + h, 0.05, k === 1 ? 'tall' : k % 2 ? 'longA' : 'longB', 0]);
const narrow = (u, k0) => YS.map(([y, h], k) => ['W', u, u + 4.2, y, y + h, 0.05, k === 1 ? 'tall' : (k + k0) % 2 ? 'longA' : 'longB', 0]);
const offices = {
  name: 'pireas-iroon-polytechniou-offices', at: AT, seed: 18114, style: 2, levels: 5, gf: GB, fh: 4.1, back: 0, first: 99, paint: CREAM,
  ring: [[-7.5, 90.7, 0], [-18, 105.9, 0], [-14.2, 108.5, 0], [-26.4, 126.2, 2], [-58.8, 103.9, 1], [-36, 71.1, 1]],
  frames: { W: { wall: 4 }, N: { wall: 5 } },
  storeys: { 4: [[39.95, 'blind']], 5: [[34.59, 'blind']] },
  plain: [['W', 0, null, -0.8, GB, 0, 0x3b3c3b], ['N', 0, null, -0.8, GB, 0, 0xb9b3a4]],
  panes: [['W', 1.2, 12, 0, 3.4, 0.04, BIG, CLOTHES, 4], ['W', 13.2, 25, 0, 3.4, 0.04, BIG, SMALL, 4], ['W', 26.2, 39, 0, 3.4, 0.04, BIG, CAFE, 4], ['N', 23, 33.6, 0, 3.4, 0.04, BIG, CLOTHES, 4], ['N', 1.5, 11, 0, 3.2, 0.04, BIG, OFFICE, 3], ['N', 12.5, 21.5, 0, 3.2, 0.04, BIG, OFFICE, 3]],
  boxes: [
    // the canopy goes round the corner
    ['N', 0, 34.6, 4.7, 5.1, 0, 2.6, 0xdcd5c6], ['W', -2.6, 39.9, 4.7, 5.1, 0, 2.6, 0xdcd5c6], ['N', 0, 34.6, 21.8, 22.1, 0, 0.12, 0xfaf1dd], ['W', 0, 39.9, 21.8, 22.1, 0, 0.12, 0xfaf1dd],
    ...YS.flatMap(([y, h]) => many(6, (k) => ['N', 0.55 + k * 5.65, 5.65 + k * 5.65, y - 0.14, y - 0.02, 0, 0.14, 0xfaf1dd])), ...[0, 12, 22, 34].map((u) => ['N', u, u + 0.6, -0.8, 4.7, 0, 0.2, 0xcfc8b8]), ...[0, 12.4, 25.4, 39.3].map((u) => ['W', u, u + 0.6, -0.8, 4.7, 0, 0.2, 0xcfc8b8]),
    ...[2, 9, 14.6, 20, 27, 31].map((u) => cooler('N', u, 6.2)), ['N', 2, 10, 22, 25.2, -9, -3, 0xd8c9b8],
  ],
  boards: [...many(6, (k) => wide(0.65 + k * 5.65)).flat(), ...many(7, (k) => narrow(3.6 + k * 5.2, k)).flat(), ['N', 7, 21, 9.6, 10.25, 0.04, 'title'], ['W', 1.4, 11.8, 3.5, 4.5, 0.06, 'fascia', 0.4], ['N', 23, 33.6, 3.5, 4.5, 0.06, 'fascia', 0.4]],
  pictures: {
    longA: [150, 52, row(1, 5, '#e9e0cc', '#a9aaa4', 0.02, 6)], longB: [150, 52, row(1, 5, '#e9e0cc', '#a9aaa4', 0.02, 29)], tall: [150, 78, (g, w, h) => (row(1, 5, '#e9e0cc', '#a9aaa4', 0.02, 14)(g, w, h), box(g, '#a9aaa4', 0, h * 0.35, w, 2.5))], fascia: plate(300, 28, '#1d1e20', []),
    // the letters of the office are too small to be read on any photo
    title: [420, 20, (g, w, h) => { ground(g, w, h, '#efe5cf'); const r = dice(8); for (let x = 4; x < w - 10; x += 11) if (r() > 0.14) (g.strokeStyle = '#a99c86'), (g.lineWidth = 1.6), g.strokeRect(x, h * 0.2, 6, h * 0.55); }],
  },
  glows: [['W', 6, 1.5, 4, 2.2, 1.9, 1.5], ['W', 19, 1.5, 4, 2.2, 2, 1.7], ['N', 28, 1.5, 4, 2.2, 1.9, 1.5]],
};

// --- north: the grey house with the tutors, over the bakery ---
const GREY = 0xb3afa7, G2 = 5.8, F2 = 2.87;
const spoudi = (g, w, h) => {
  ground(g, w, h, '#433a6b'); const x = h * 0.55, y = h * 0.47, r = h * 0.24; shape(g, '#e0525a', [x - r, y], [x, y - r], [x + r, y], [x, y + r]), shape(g, '#433a6b', [x - r * 0.4, y], [x, y - r * 0.4], [x + r * 0.4, y], [x, y + r * 0.4]);
  says(g, 'ΣΠΟΥΔΗ', (w + h) * 0.52, h * 0.42, w - h * 1.25, 'plain', h * 0.34, '#fff', 800), says(g, 'ΦΡΟΝΤΙΣΤΗΡΙΟ', (w + h) * 0.52, h * 0.72, w - h * 1.3, 'plain', h * 0.12, '#d8d4ea');
};
const ovens = (g, w, h) => { const r = dice(12), f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#d9a45c'), f.addColorStop(1, '#4a3020'), (g.fillStyle = f), g.fillRect(0, 0, w, h); for (const y of [0.25, 0.42, 0.6, 0.78]) { box(g, '#6d4a2c', 0, h * y, w, 3); for (let x = 4; x < w - 10; x += 14) (g.fillStyle = ['#e2b065', '#b9772f', '#f0d29a', '#8e5426'][Math.floor(4 * r())]), g.beginPath(), g.ellipse(x + 6, h * y - 6, 7, 5, 0, 0, 7), g.fill(); } for (const x of [0, 0.33, 0.66, 0.985]) box(g, '#2a1c14', w * x, 0, w * 0.015, h); };
const bakery = {
  name: 'pireas-iroon-polytechniou-bakery', at: AT, seed: 4293, style: 2, levels: 8, gf: G2, fh: F2, back: 0, first: 99, paint: GREY,
  ring: [[23.2, -86.7, 2], [27.6, -83.7, 2], [25.3, -80.5, 2], [28.3, -78.4, 2], [33.9, -86.4, 0], [41.5, -81.2, 1], [30.6, -65.6, 1], [15.6, -75.9, 0]],
  frames: { E: { wall: 5 }, S: { wall: 6 } },
  storeys: { 5: [[19.03, 'blind']], 6: [[18.2, 'blind']] },
  plain: [['E', 0, null, -0.8, G2, 0, 0x5c2f22], ['S', 0, null, -0.8, G2, 0, 0x5c2f22]],
  panes: [['S', 9, 17, 0.6, 2.9, 0.05, BIG, BAKERY, 3], ['S', 1, 8, 0.1, 2.9, 0.05, BIG, CAFE, 3], ['E', 1.5, 9.5, 0, 2.9, 0.05, BIG, BAKERY, 3], ['E', 10.8, 18, 0, 2.9, 0.05, BIG, CLOTHES, 3]],
  boxes: [
    ['S', 0, 18.2, 4.75, 5.2, 0, 2, 0xe2ddd2], ['E', -2, 19, 4.75, 5.2, 0, 2, 0xe2ddd2], ['S', 0, 18.2, 5.2, 5.32, 0, 2.1, 0x9ba6a8], ['E', -2.1, 19, 5.2, 5.32, 0, 2.1, 0x9ba6a8],
    ['S', 17.1, 18.2, -0.8, 1, -0.1, 0.35, 0x8f766d], ['S', 17.1, 18.2, 1, 2.9, -0.1, 0.35, 0xd8cdb8], ['E', 0, 1, -0.8, 1, 0, 0.35, 0x8f766d], ['E', 0, 1, 1, 2.9, 0, 0.35, 0xd8cdb8], ['E', 9.8, 10.6, -0.8, 4.7, 0, 0.25, 0xb9b3a6], ['S', 8.1, 8.8, -0.8, 4.7, 0, 0.25, 0xb9b3a6], ['S', 9, 17, -0.4, 0.6, 0, 0.12, 0xc9bda8],
    ['S', 8.8, 18.6, 2.95, 3.3, 0, 0.6, 0x2b1d17], ['E', -0.6, 9.7, 2.95, 3.3, 0, 0.6, 0x2b1d17],
    ['S', 0, 18.2, 25.7, 26, 0, 0.3, 0xc9c5bc], ['E', 0, 19, 25.7, 26, 0, 0.3, 0xc9c5bc], ['S', 2, 16.5, 26, 28.4, -11, -2, 0xc6c2b9],
    ...many(7, (k) => ['S', 0.7, 14.2, G2 + 0.62 + k * F2, G2 + 0.76 + k * F2, 0, 0.1, 0xc9c5bc]), ...many(7, (k) => ['E', 0.3, 18.7, G2 + 0.62 + k * F2, G2 + 0.76 + k * F2, 0, 0.1, 0xc9c5bc]),
    ...[[1, 1], [2, 1], [6.4, 1], [12, 1], [1.4, 2], [5.6, 2], [9, 3], [3.4, 4], [10, 4], [2.2, 5], [8.4, 5], [11.8, 6], [3, 6], [4.2, 3]].map(([u, k]) => cooler('S', u, G2 - 0.02 + k * F2)), ...[[2, 1], [3.2, 1], [7, 1], [11, 1], [2.4, 2], [8, 2], [3, 3], [4, 3], [9.4, 3], [6, 4], [13, 4], [2, 5], [3, 5], [15, 5], [5, 6], [6, 6], [12, 6]].map(([u, k]) => cooler('E', u, G2 - 0.02 + k * F2)),
  ],
  rails: [['S', 0, 18.2, 26, 1, 0.1, 'bars', 0xd9d6cf], ['E', 0, 19, 26, 1, 0.1, 'bars', 0xd9d6cf]],
  boards: [
    ...many(7, (k) => G2 + 0.76 + k * F2).flatMap((y, k) => [['S', 0.8, 14.1, y, y + 1.5, 0.05, k % 2 ? 'stripA' : 'stripB', 0], ['E', 0.4, 18.6, y, y + 1.5, 0.05, k % 2 ? 'stripC' : 'stripA', 0]]),
    ['S', 13.2, 18.1, 5.9, 8.2, 0.3, 'spoudi', 0.3], ['E', 0.05, 3.4, 5.9, 8.2, 0.3, 'spoudi', 0.3], ['S', 9.4, 17, 0.62, 2.9, 0.08, 'ovens', 0.8], ['E', 1.5, 9.5, 0.05, 2.9, 0.08, 'ovens', 0.8], ['E', 2.6, 7.2, 3.6, 4.3, 0.06, 'name', 0.4], ['S', 11.6, 16.2, 3.6, 4.3, 0.06, 'name', 0.4],
  ],
  pictures: { stripA: [400, 46, row(6, 2, '#b3afa7', '#eceae4', 0.04, 15)], stripB: [400, 46, row(6, 2, '#b3afa7', '#eceae4', 0.04, 41)], stripC: [400, 46, row(6, 2, '#b3afa7', '#eceae4', 0.04, 63)], spoudi: [340, 160, spoudi], ovens: [400, 144, ovens], name: plate(280, 43, '#5c2f22', [['ΑΡΤΟΠΟΙΕΙΑ', 0.52, 'didot', 30, '#eadfc8']]) },
  glows: [['S', 13, 1.5, 4, 3, 2.3, 1.3], ['E', 5.5, 1.5, 4, 3, 2.3, 1.3], ['E', 14, 1.4, 3, 2, 1.9, 1.7]],
};

// --- beside it the doctors' association, all fins ---
const FIN = 0xe0d3bf, G3 = 6, F3 = 2.75, W3 = 16.37, B3 = W3 / 10;
const bays = (s, pale) => (g, w, h) => { const r = dice(s), b = w / 5; ground(g, w, h, '#8f8577'); for (let k = 0; k < 5; k++) { const x = k * b + b * 0.2, ww = b * 0.66; box(g, '#efebe2', x, h * 0.1, ww, h * 0.62); for (const q of [0, 1]) glass(g, x + 2 + (q * (ww - 2)) / 2, h * 0.13, (ww - 2) / 2 - 2, h * 0.56, r() < 0.4 ? '#c9d3d6' : '#8d9ca2', '#4a565b'); box(g, pale ? '#8f9cab' : '#d3c8b6', k * b, h * 0.74, b, h * 0.26); } };
const doctors = {
  name: 'pireas-iroon-polytechniou-doctors', at: AT, seed: 22850, style: 2, levels: 8, gf: G3, fh: F3, back: 0, first: 99, paint: FIN,
  ring: [[14, -102.2, 2], [27.5, -92.9, 0], [15.6, -75.9, 1], [2.1, -85.1, 0]],
  frames: { S: { wall: 2 } }, storeys: { 2: [[16.34, 'blind']] },
  plain: [['S', 0, null, -0.8, G3, 0, 0x57524a]],
  panes: [['S', 0.8, 7.6, 0, 3, 0.04, BIG, CAFE, 3], ['S', 8.6, 15.6, 0, 3, 0.04, BIG, CAFE, 3]],
  boxes: [
    ...many(11, (k) => ['S', Math.min(k * B3, W3 - 0.24) - (k ? 0.02 : 0), Math.min(k * B3, W3 - 0.24) + 0.22, G3, 24.1, 0, 0.55, FIN]), ...many(7, (k) => ['S', 0, W3 - 0.02, G3 + k * F3 - 0.05, G3 + k * F3 + 0.13, 0, 0.5, FIN]),
    ['S', 0, W3 - 0.02, 24.05, 25.25, -0.5, 0.45, FIN], ['S', 0, W3, 4.9, 5.3, 0, 1.2, 0x8b8a84], ...[0, 7.9, 15.7].map((u) => ['S', u, u + 0.6, -0.8, 4.9, 0, 0.2, 0xbdb5a6]),
    // the dark slats on the roof
    ...many(9, (k) => ['S', 0.3 + k * 1.95, 0.5 + k * 1.95, 26.6, 26.75, -5, 1, 0x4a4038]), ['S', 0, W3, 26.45, 26.6, -0.2, 0, 0x4a4038], ...[0.2, 5.4, 10.7, 15.9].map((u) => ['S', u, u + 0.15, 25.2, 26.5, -0.2, -0.05, 0x4a4038]),
    ...[[1, 1], [3, 3], [8, 3], [1, 2], [5, 2], [0, 0], [6, 5], [9, 4], [2, 6]].map(([k, y]) => cooler('S', k * B3 + 0.4, G3 + y * F3 + 0.15, 0.15)),
  ],
  cloths: [['S', 0.6, 15.8, 3.9, 3.2, 0.8, 0x5d5e60]],
  boards: [...many(7, (k) => [0, 1].map((q) => ['S', q * 5 * B3 + 0.02, (q + 1) * 5 * B3 - 0.02, G3 + k * F3 + 0.13, G3 + (k + 1) * F3 - 0.05, 0.05, k === 1 ? 'pale' : (k + q) % 2 ? 'baysA' : 'baysB', 0])).flat(), ['S', 0.1, W3 - 0.1, 24.1, 25.2, 0.48, 'title', 0.1], ['S', 2.2, 16, 5.9, 8, 0.62, 'banner', 0.2]],
  pictures: {
    baysA: [250, 82, bays(9)], baysB: [250, 82, bays(33)], pale: [250, 82, bays(21, true)],
    title: [560, 38, (g, w, h) => { ground(g, w, h, '#dfd2bd'), says(g, 'ΙΑΤΡΙΚΟΣ ΣΥΛΛΟΓΟΣ ΠΕΙΡΑΙΑ', w / 2, h * 0.54, w * 0.82, 'plain', h * 0.72, '#4a443c', 800); for (const x of [0.04, 0.96]) (g.strokeStyle = '#3f9468'), (g.lineWidth = 5), g.beginPath(), g.arc(w * x, h / 2, h * 0.27, 0, 7), g.stroke(); }],
    banner: [480, 73, (g, w, h) => { ground(g, w, h, '#2f5a80'), box(g, '#c4483b', 0, 0, w * 0.46, h), says(g, 'Αγγλικά', w * 0.2, h * 0.27, w * 0.24, 'plain', h * 0.32, '#fff', 800), says(g, 'Γαλλικά • Γερμανικά', w * 0.2, h * 0.58, w * 0.34, 'plain', h * 0.2, '#fff'), says(g, 'Ιταλικά • Ισπανικά', w * 0.2, h * 0.82, w * 0.34, 'plain', h * 0.2, '#fff'), (g.fillStyle = '#f2f0ea'), g.beginPath(), g.ellipse(w * 0.49, h * 0.5, w * 0.11, h * 0.46, 0, 0, 7), g.fill(), says(g, 'ΓΡΑΨΑ', w * 0.49, h * 0.52, w * 0.17, 'plain', h * 0.34, '#2f5a80', 800); for (const [y, u] of [[0.3, 0.3], [0.56, 0.32], [0.78, 0.26]]) box(g, 'rgba(255,255,255,.75)', w * 0.64, h * y - 4, w * u, 7); }],
  },
  glows: [['S', 4, 1.6, 3.6, 2.6, 2, 1.2], ['S', 12, 1.6, 3.6, 2.6, 2, 1.2]],
};

// --- north-east: a white house, brown behind its long balconies on Ηρώων Πολυτεχνείου; of the sign only Α Τ . Ι Κ Ο can be read ---
const IVORY = 0xefe6d6, G4 = 6.4, F4 = 3.07, L4 = 17.18, N4 = 36.13;
const loggias = (g, w, h) => { const r = dice(52), n = 9, b = w / n; const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#4b2f24'), f.addColorStop(0.4, '#7c4d3a'), f.addColorStop(1, '#8a5743'), (g.fillStyle = f), g.fillRect(0, 0, w, h); for (let k = 0; k < n; k++) { glass(g, b * (k + 0.12), h * 0.2, b * 0.5, h * 0.8, r() < 0.4 ? '#a39b8c' : '#57595a', '#221f1d'), box(g, '#c9bda9', b * (k + 0.36), h * 0.2, 2, h * 0.8), box(g, '#a3705a', b * (k + 0.86), 0, 4, h); } };
const attikon = {
  name: 'pireas-iroon-polytechniou-attikon', at: AT, seed: 31750, style: 2, levels: 7, gf: G4, fh: F4, back: 0, first: 99, paint: IVORY,
  ring: [[72.3, -82.5, 1], [86.1, -73.3, 0], [80.5, -65, 2], [79.5, -65.7, 2], [71.4, -54, 2], [72.4, -53.3, 0], [65.4, -43.3, 1], [51.3, -53.1, 1]],
  frames: { S: { wall: 6 }, N: { wall: 7 }, R: { wall: 0 } },
  storeys: { 0: [[16.59, 'blind']], 6: [[L4, 'blind']], 7: [[36.1, 'blind']] },
  plain: [['S', 0, null, -0.8, G4, 0, 0x77726a], ['N', 0, null, -0.8, G4, 0, 0x4a4744], ['R', 0, null, -0.8, G4, 0, 0x77726a]],
  panes: [['N', 26, 35.4, 0, 3, 0.04, BIG, CAFE, 3], ['N', 14, 25, 0, 3, 0.04, BIG, CLOTHES, 4], ['N', 1.5, 13, 0, 3, 0.04, BIG, SMALL, 4], ['S', 0.6, 4.4, 0.2, 2.9, 0.04, BIG, OFFICE, 2]],
  boxes: [
    ['S', -2.4, L4, 5.5, 5.95, 0, 2.4, 0xd9d1c2], ['N', 0, N4, 5.5, 5.95, 0, 2.4, 0xd9d1c2], ['S', 0, L4, 24.9, 25.25, 0, 0.3, 0xfaf2e4], ['N', 0, N4, 24.9, 25.25, 0, 0.3, 0xfaf2e4],
    // the frame round the seven windows, and ribs between them
    ['S', 3.3, 3.65, G4, 24.4, 0, 0.3, 0xfaf2e4], ['S', 14, 14.35, G4, 24.4, 0, 0.3, 0xfaf2e4], ['S', 3.3, 14.35, 24.4, 24.65, 0, 0.5, 0xfaf2e4], ...many(6, (k) => ['S', 5.05 + k * 1.48, 5.2 + k * 1.48, G4, 24.4, 0, 0.18, 0xe2d8c6]), ['S', 0.05, 0.3, G4, 24.9, 0, 0.12, 0xdfd3c2], ['S', 16.8, 17.1, G4, 24.9, 0, 0.12, 0xdfd3c2],
    ['S', 1.5, 16, 25.2, 27.4, -11, -2, 0xefe6d6], ['S', 0, 5, -0.8, 4.6, 0.02, 0.1, 0xb7b0a4],
    // the balconies
    ...many(6, (k) => ['N', 6.6, 34.2, G4 + k * F4 - 0.05, G4 + k * F4 + 0.16, 0, 1.5, 0xe6ddcd]), ['N', 6.6, 34.2, 24.5, 24.85, 0, 1.6, 0xe6ddcd], ['N', 6.2, 6.6, G4, 24.85, 0, 1.6, IVORY], ['N', 34.2, 34.6, G4, 24.85, 0, 1.6, IVORY],
    ...[[4.5, 0], [8.8, 1], [10.6, 1], [5.6, 3], [7, 3], [11.6, 3], [5.4, 4], [9.6, 4], [6.8, 5], [15.6, 4], [15.4, 2], [8, 2]].map(([u, k]) => cooler('S', u, G4 + k * F4 + 0.1, 0.1)),
  ],
  rails: [...many(6, (k) => ['N', 6.6, 34.2, G4 + k * F4 + 0.16, 0.95, 1.46, 'bars', 0x6d5a4d]), ['S', 0, L4, 25.25, 0.9, 0.1, 'bars', 0x9b958a], ['S', 1.5, 16, 27.4, 0.9, -2.1, 'bars', 0x9b958a]],
  cloths: [['N', 14, 25.6, 3.6, 2.2, 0.7, 0xc9bfae], ['N', 26.2, 35.6, 3.6, 2.2, 0.7, 0xa33a34], ['S', 13.8, 17, 4.6, 2, 0.8, 0xcfc6b6]],
  boards: [
    ...many(6, (k) => G4 + 0.85 + k * F4).flatMap((y, k) => [['S', 3.7, 13.95, y, y + 1.6, 0.05, k % 2 ? 'sevenA' : 'sevenB', 0], ['S', 1.4, 2.5, y, y + 1.6, 0.05, 'one', 0], ['S', 15.2, 16.3, y, y + 1.6, 0.05, 'one', 0]]),
    ...many(6, (k) => ['N', 6.62, 34.18, G4 + k * F4 + 0.16, G4 + (k + 1) * F4 - 0.05, 0.05, 'loggias', 0]),
    ['S', 6.8, 13.6, 6.05, 7.15, 0.55, 'attikon', 0.5], ['S', 5.4, 13.6, 0, 3.4, 0.05, 'doors', 0.1], ['S', 5.3, 13.6, 3.5, 5.4, 0.05, 'dim'],
  ],
  pictures: {
    sevenA: [300, 47, row(7, 2, '#efe6d6', '#ddd8cc', 0.12, 18)], sevenB: [300, 47, row(7, 2, '#efe6d6', '#ddd8cc', 0.12, 55)], one: [34, 50, row(1, 2, '#efe6d6', '#ddd8cc', 0.04, 7)], loggias: [560, 58, loggias], dim: plate(60, 14, '#4a4a49', []),
    attikon: plate(330, 53, '#47545c', [['ATTIKON', 0.54, 'plain', 42, '#cf4a3c']]), doors: [240, 100, (g, w, h) => { ground(g, w, h, '#5b5954'); for (let k = 0; k < 5; k++) glass(g, w * (0.02 + k * 0.2), h * 0.06, w * 0.16, h * 0.94, '#9aa09d', '#4b504f'), box(g, k % 2 ? '#d9d5c8' : '#b8c4cc', w * (0.05 + k * 0.2), h * 0.3, w * 0.08, h * 0.26); }],
  },
  glows: [['N', 30, 1.6, 4, 2.7, 2, 1.3], ['N', 20, 1.6, 4, 2.3, 2, 1.7]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '-14_41': { 12814: veiled, 2829: corner }, '-13_41': { 18114: offices, 4293: bakery, 22850: doctors, 31750: attikon } };
