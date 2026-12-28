// Λεωφόρος Αλεξάνδρας with Παπαρρηγοπούλου, Λασκάρεως and Κωνσταντίνου Παπαρρηγοπούλου, measured on panoramas of 2022 (Mapillary 5786771591357696, 115013144526834, 2203146409840402, 2254851014679394, 1028509437788050, 143512094857764, 3214608732193765, 3018482975067518, 516457090097418, 988096035175399, 774166733728249)
// that tools/fronts-flat.py straightened. See src/world/portrait.js for what the numbers are. The places that come with these photos are some metres off: widths were scaled to the houses of the map.
import { BIG, CAFE, DOOR, SHOP, SMALL, ground, says } from './draw.js';

const AT = [678, -1597];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const each = (n, y, fh, f) => Array.from({ length: n }, (_, k) => f(y + k * fh, k)).flat();
const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
/** Lines that cannot be read, as print looks from the street. */
const print = (g, x, y, w, rows, step, col, seed, size = 3) => { const r = dice(seed); for (let k = 0; k < rows; k++) for (let a = x, e = x + w * (0.6 + 0.4 * r()); a < e; ) { const l = Math.min(4 + 14 * r(), e - a); box(g, col, a, y + k * step, l, size), (a += l + 4); } };
const glass = (g, x, y, w, h) => { const f = g.createLinearGradient(x, y, x + w, y + h); f.addColorStop(0, '#66757f'), f.addColorStop(0.5, '#2c353c'), f.addColorStop(1, '#46525b'), box(g, f, x, y, w, h); };
/** A window in its frame; how far the roller shutter is down. */
const sash = (frame, shutter, shut) => (g, w, h) => { ground(g, w, h, frame); const a = w * 0.06, b = h * 0.05; glass(g, a, b, w - 2 * a, h - 2 * b), box(g, frame, w / 2 - 3, b, 6, h - 2 * b), box(g, shutter, a, b, w - 2 * a, (h - 2 * b) * shut); for (let y = b; y < b + (h - 2 * b) * shut; y += 5) box(g, 'rgba(40,36,30,.3)', a, y, w - 2 * a, 1.5); };
/** A tag that says nothing: a row of loops and hooks, each as high as it likes. */
const scrawl = (g, x, y, w, h, col, seed, thick = 0.13) => {
  const r = dice(seed), n = Math.max(3, Math.min(8, Math.round((w / h) * 1.5))), s = w / n; (g.strokeStyle = col), (g.lineWidth = Math.max(1.5, h * thick)), (g.lineJoin = g.lineCap = 'round');
  for (let k = 0; k < n; k++) { const a = x + k * s, t = y + h * 0.3 * r(), b = y + h * (0.72 + 0.28 * r()), q = s * (0.75 + 0.35 * r()), up = r() < 0.5; g.beginPath(), g.moveTo(a, up ? b : t), g.bezierCurveTo(a + q * r() * 0.4, up ? t : b, a + q * (0.6 + 0.4 * r()), up ? t : b, a + q * 0.8, (t + b) / 2), g.quadraticCurveTo(a + q * (r() - 0.1), b, a + q * 1.05, up ? b : t), g.stroke(); }
};
const roller = (col, more) => (g, w, h) => { ground(g, w, h, col); for (let y = 0; y < h; y += 7) box(g, 'rgba(0,0,0,.2)', 0, y, w, 1.5), box(g, 'rgba(255,255,255,.12)', 0, y + 2, w, 1.5); more?.(g, w, h); };
/** Blots where the sign bears somebody's name. */
const blurred = (g, x, y, w, h, n, col, seed) => { const r = dice(seed), q = w / n; for (let k = 0; k < n; k++) { const t = h * (0.7 + 0.3 * r()); box(g, col, x + k * q, y + h - t, q * 0.74, t); } };
/** The panes of a closed shop, papered over from within. */
const papered = (n, bills) => (g, w, h) => { ground(g, w, h, '#4a4845'); const s = w / n; for (let k = 0; k < n; k++) { box(g, k % 2 ? '#cfd6c8' : '#d8dccf', k * s + 4, 4, s - 7, h - 8), box(g, 'rgba(120,126,110,.35)', k * s + 4, h * 0.28, s - 7, 2); if (bills.includes(k)) box(g, '#dcc93a', k * s + s * 0.3, h * 0.36, s * 0.4, h * 0.27), print(g, k * s + s * 0.34, h * 0.42, s * 0.32, 4, h * 0.05, '#4a4420', k + 3, 3); } };

/* The pink block with blue awnings, its corner shop closed */
const PINK = 0xf0d0c0, IVORY = 0xe6ddc6, A1 = 4, AF = 2.75, BLUE = 0x3a5b8c, GREY = 0x55647a;
const band = (g, w, h) => { ground(g, w, h, '#c79a72'), box(g, '#b6322c', w * 0.05, h * 0.2, w * 0.1, h * 0.62), print(g, w * 0.22, h * 0.34, w * 0.36, 1, 1, '#f0e2cc', 7, h * 0.36), print(g, w * 0.66, h * 0.3, w * 0.3, 1, 1, '#e8b23a', 12, h * 0.42); };
const cafe = (g, w, h) => { ground(g, w, h, '#e7e2d8'), (g.fillStyle = '#a01f2b'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.46, h * 0.44, 0, 0, 7), g.fill(), says(g, 'Café', w / 2, h * 0.52, w * 0.6, 'brush', h * 0.6, '#f4ece2'); };
const pink = {
  name: 'alexandras-paparrigopoulou pink', at: AT, seed: 11310, levels: 6, gf: A1, fh: AF, back: 0, first: 1, paint: PINK, slab: [0.22, 0xe9e4d8], worn: 0.12, flats: { rail: 'bars', iron: 0xd3d6d8, cloth: BLUE },
  ring: [[-8.1, -53.6, 2], [-2.8, -52.5, 2], [-1.5, -59.2, 2], [9.2, -57.4, 1], [3.9, -30, 1], [-12.1, -33.2, 0]],
  frames: { E: { wall: 3 }, S: { wall: 4 } },
  storeys: { 4: [[3.8, 'blind', { tint: IVORY }], [9.1, 'flats', { deep: 1.2 }], [12.7, 'blind'], [16.32, 'flats', { deep: 1.2 }]], 3: [[1.8, 'blind', { tint: IVORY }], [8, 'flats', { deep: 1.2 }], [10.2, 'blind'], [20.6, 'flats', { deep: 1.2 }], [23, 'blind'], [27.91, 'flats', { deep: 1.2 }]] },
  plain: [['S', 0, null, -0.8, A1, 0, 0xd8cdbb], ['E', 0, 15, -0.8, A1, 0, 0xdccfbd], ['E', 15, null, -0.8, A1, 0, 0xb3a596]],
  panes: [['S', 6.2, 8.7, 0.1, 2.75, 0.04, BIG, SMALL], ['S', 0.4, 3.2, 0.1, 2.6, 0.04, BIG, CAFE], ['E', 16, 18, 0, 2.7, 0.04, DOOR]],
  boxes: [
    ...each(5, A1, AF, (y) => [['S', 0, 3.6, y + 0.1, y + 0.75, 0, 0.07, 0xcfc3a0], ['S', 0, 3.6, y + 2.3, y + 2.45, 0, 0.1, 0xc2b795], ['S', 10.1, 11.7, y + 0.05, y + AF - 0.05, 0, 0.06, IVORY], ['E', 8.4, 9.8, y + 0.05, y + AF - 0.05, 0, 0.06, IVORY], ['E', 21, 22.6, y + 0.05, y + AF - 0.05, 0, 0.06, IVORY]]), ['S', 3.62, 3.88, 0, 17.75, 0, 0.3, 0xcfc5b3],
    ['S', 2.1, 8.9, 3.05, 3.75, 0, 0.35, 0xc79a72], ['S', 9, 16.35, 3.35, 3.6, 0, 2, 0xe5e0d6], ['S', 9, 16.35, 3.05, 3.35, 1.86, 2, 0xa8303a], ['S', 0, 3.4, 2.75, 2.95, 0, 2.4, 0xe3dfd5], ...[0.05, 3.2].map((u) => ['S', u, u + 0.1, 0, 2.75, 2.25, 2.35, 0xe3dfd5]),
    ...[8.8, 16].map((u) => ['S', u, u + 0.3, -0.4, 3.3, 0, 0.14, 0xe5ddce]), ['S', 0, 16.3, 17.7, 17.95, 0, 1.25, 0xe3ddd0], ['E', 0, 27.9, 17.7, 17.95, 0, 1.25, 0xe3ddd0], ['S', 4, 14, 17.9, 20, -6, -2.5, 0xe0d6c4],
  ],
  rails: [['S', 0, 16.3, 17.95, 0.85, 1.2, 'bars', 0xe4e5e4], ['E', 0, 27.9, 17.95, 0.85, 1.2, 'bars', 0xe4e5e4], ['S', 0.1, 3.3, 0, 0.9, 2.3, 'bars', 0xc9c2b4]],
  hedges: [['S', 0.2, 3.2, 2.7, 1.2]],
  cloths: [['S', 3.9, 9, A1 + 2.65, 1.3, 0.5, 0x3f86b8], ['S', 3.9, 9, A1 + AF + 2.65, 1.3, 0.65, 0x34465e], ['S', 3.9, 9, A1 + 3 * AF + 2.7, 1.35, 1.25, GREY], ['S', 3.9, 9, A1 + 4 * AF + 2.7, 1.2, 0.35, BLUE], ['S', 12.8, 16.2, A1 + 2 * AF + 2.7, 1.35, 1.25, GREY], ['S', 12.8, 16.2, A1 + 3 * AF + 2.7, 1.35, 0.9, GREY], ['S', 12.8, 16.2, A1 + 4 * AF + 2.7, 1.2, 0.35, BLUE], ['E', 10.3, 20.5, A1 + 2 * AF + 2.7, 1.3, 1.2, BLUE], ['E', 1.9, 7.9, A1 + 3 * AF + 2.7, 1.3, 0.4, 0x34465e], ['E', 10.3, 20.5, A1 + 4 * AF + 2.7, 1.3, 0.4, BLUE], ['E', 23.1, 27.8, A1 + 3 * AF + 2.7, 1.3, 1, BLUE], ['E', 1.9, 7.9, A1 + AF + 2.7, 1.3, 0.4, GREY]], sun: true,
  boards: [['S', 9.15, 15.95, 0.05, 2.95, 0.06, 'papered'], ['E', 0.7, 6, 0.05, 2.95, 0.06, 'paper'], ['E', 6.8, 12.1, 0.05, 2.95, 0.06, 'paper'], ['S', 2.12, 8.88, 3.07, 3.73, 0.37, 'band', 0.1], ['S', 12.2, 13.9, 2.95, 3.7, 2.03, 'cafe', 0.1], ['E', 19, 21.4, 0, 2.6, 0.05, 'steel'], ['E', 23, 25.4, 0, 2.6, 0.05, 'steel'],
    ...each(5, A1, AF, (y, k) => [['S', 0.5, 2.1, y + 0.8, y + 2.25, 0.05, k % 2 ? 'half' : 'down'], ['S', 10.2, 11.6, y + 0.85, y + 2.2, 0.07, k === 1 || k === 4 ? 'open' : 'down', k === 1 ? 0.3 : 0], ['E', 8.4, 9.8, y + 0.85, y + 2.2, 0.07, k % 2 ? 'open' : 'down'], ['E', 21.1, 22.5, y + 0.85, y + 2.2, 0.07, k % 2 ? 'down' : 'open']])],
  pictures: { papered: [470, 200, papered(6, [4, 5])], paper: [300, 164, papered(4, [1])], band: [470, 46, band], cafe: [180, 80, cafe], steel: [130, 140, roller('#8f8a84', (g, w, h) => scrawl(g, 12, h * 0.4, w * 0.8, h * 0.35, '#5a5468', 14))], open: [80, 77, sash('#efece4', '#efece4', 0.05)], half: [80, 77, sash('#efece4', '#dcdad2', 0.5)], down: [80, 77, sash('#efece4', '#e4e2da', 0.95)] },
  glows: [['S', 7.4, 1.6, 2.6, 1.7, 1.7, 1.2]],
};

/* The yellow block across, behind its garden */
const BUTTER = 0xfdf4d2, SHADE = 0xeee6d0, B1 = 3.7, BF = 3.15;
const doors = (g, w, h) => { ground(g, w, h, '#dfe6e4'), glass(g, w * 0.06, h * 0.05, w * 0.88, h * 0.12); for (const x of [0.06, 0.52]) { glass(g, w * x, h * 0.22, w * 0.42, h * 0.76), (g.strokeStyle = '#cfe0de'), (g.lineWidth = 3); for (let y = 0.24; y < 0.95; y += 0.12) g.beginPath(), g.moveTo(w * (x + 0.12), h * y), g.lineTo(w * (x + 0.3), h * (y + 0.12)), g.moveTo(w * (x + 0.3), h * y), g.lineTo(w * (x + 0.12), h * (y + 0.12)), g.stroke(); } };
const butter = {
  name: 'alexandras-paparrigopoulou yellow', at: AT, seed: 22038, levels: 6, gf: B1, fh: BF, back: 0, first: 1, paint: BUTTER, slab: [0.24, 0xf3f1ea], worn: 0, flats: { rail: 'bars', iron: 0xd4d3cc, cloth: false },
  ring: [[35.5, -50.2, 2], [33.1, -38.6, 2], [42.4, -36.8, 0], [40, -24, 1], [14.4, -28.7, 1], [19.3, -53.4, 0]],
  frames: { S: { wall: 3 }, W: { wall: 4 } },
  storeys: { 3: [[0.5, 'blind'], [3.9, 'flats', { deep: 1, tint: SHADE }], [7.2, 'blind'], [19, 'flats', { deep: 1.1, tint: SHADE }], [22.3, 'blind'], [25.8, 'flats', { deep: 1, tint: SHADE }], [26.03, 'blind']], 4: [[4.6, 'flats', { deep: 1.3 }], [7, 'blind'], [13.4, 'flats', { deep: 1.3 }], [15.6, 'blind'], [22, 'flats', { deep: 1.3 }], [25.18, 'blind']] },
  plain: [['S', 0, null, -0.8, B1, 0, BUTTER], ['W', 0, null, -0.8, B1, 0, 0xf3e9c4]],
  panes: [],
  boxes: [
    ['S', 10.5, 11.1, -0.3, 3.35, 0, 0.25, 0xe9e5da], ['S', 13.7, 14.3, -0.3, 3.35, 0, 0.25, 0xe9e5da], ['S', 10.5, 14.3, 2.95, 3.4, 0, 0.3, 0xe9e5da], ['S', 10.3, 14.6, -0.4, 0.3, 0, 1.6, 0xdcd7ca], ['S', 10.3, 14.6, -0.4, 0.15, 1.6, 2, 0xdcd7ca],
    ['S', -0.1, 26.1, 19.4, 19.65, -0.2, 1.1, 0xeceae2], ['W', 0, 25.2, 19.4, 19.65, -0.2, 1.3, 0xeceae2], ['S', 2.5, 24.5, 19.6, 21.8, -7, -2.4, 0xe9e0c4], ['S', 0.2, 9.9, -0.6, 0.55, 3.2, 3.45, 0xd9cfb4], ['S', 15, 25.9, -0.6, 0.55, 3.2, 3.45, 0xd9cfb4],
  ],
  rails: [['S', -0.1, 26, 19.65, 0.95, 1.05, 'bars', 0xe6e5de], ['W', 0, 25.2, 19.65, 0.95, 1.25, 'bars', 0xe6e5de], ['S', 0.2, 9.9, 0.55, 0.8, 3.32, 'bars', 0x6d7568], ['S', 15, 25.9, 0.55, 0.8, 3.32, 'bars', 0x6d7568]],
  hedges: [['S', 0.5, 9.4, 2.5, 1.5], ['S', 15.4, 25.6, 2.5, 1.3], ['W', 3, 22, 1.4, 1]],
  street: [...[[13.2, 1], [15, 1.1], [17.1, 1.2], [19.8, 1], [27.3, 1.1], [30.5, 1.1]].map(([u, k]) => ['mulberry', 'S', u, 9.5, k]), ['kiosk', 'S', 23.3, 8.7, 2.8], ['orange', 'S', 5.8, 2.4, 1.4], ['palm', 'S', 9, 2.3, 0.5], ['orange', 'S', 17, 2.4, 1.3], ['palm', 'S', 22.6, 2.3, 0.6]],
  cloths: [['S', 13.4, 18.8, B1 + 2.75, 1.2, 0.5, 0x2f7a5c], ['S', 22.4, 25.7, B1 + 2.75, 1, 0.4, 0x2f7a5c], ['S', 11, 18.8, B1 + BF + 2.85, 1.1, 0.15, 0x2f5a48], ['S', 11, 18.8, B1 + 4 * BF + 2.8, 1.1, 0.3, 0xb8b09c], ['S', 0.6, 3.8, B1 + 2 * BF + 2.85, 1, 0.2, 0x33506f], ['W', 7.2, 13.2, B1 + 2 * BF + 2.8, 1.3, 0.4, 0x2d8f7a], ['S', 3, 24, 21.7, 1.6, 0.4, 0xa89a80, -2.4]], sun: true,
  boards: [['S', 11.15, 13.65, 0.3, 2.9, 0.06, 'doors', 0.35], ['S', 1.2, 2.9, 0.9, 2.5, 0.05, 'brown'], ['S', 4.8, 6.2, 0.9, 2.3, 0.05, 'brown'], ['S', 19.7, 21.1, 0.9, 2.3, 0.05, 'brown'], ...[5, 13.8, 17.6].map((u) => ['W', u, u + 1.4, 0.9, 2.3, 0.05, 'brown']),
    ...each(5, B1, BF, (y, k) => [['S', 4.8, 6.2, y + 0.95, y + 2.35, 0.05, ['brown', 'pale', 'open', 'red', 'red'][k], k === 2 ? 0.3 : 0], ['S', 19.8, 21.2, y + 0.95, y + 2.35, 0.05, ['pale', 'open', 'open', 'brown', 'red'][k], k === 1 ? 0.3 : 0], ['W', 5.1, 6.5, y + 0.95, y + 2.35, 0.05, k % 2 ? 'pale' : 'brown'], ['W', 13.8, 15.2, y + 0.95, y + 2.35, 0.05, k % 2 ? 'brown' : 'open']])],
  pictures: { doors: [250, 260, doors], open: [90, 90, sash('#f1efe6', '#f1efe6', 0.05)], pale: [90, 90, sash('#f1efe6', '#d9cfae', 0.6)], brown: [90, 90, sash('#f1efe6', '#7d5f4c', 0.92)], red: [90, 90, sash('#f1efe6', '#7f3d36', 0.92)] },
  glows: [['S', 12.4, 1.6, 2.6, 2.4, 2, 1.4]],
};

/* The mint shop on the corner of Λασκάρεως. In April 2022 it was still a dark blue crêperie: the photographs of July show it repainted, with no name on it yet */
const ROSE = 0xc3a899, UMBER = 0x877970, MINT = 0x93c9b0, C1 = 5.3, CF = 3.1;
const stripes = (g, w, h) => { ground(g, w, h, '#e4dcda'); for (let x = 0; x < w; x += 14) box(g, '#a4636c', x, 0, 7, h); };
/** The left window: a blue ice chest and a white counter behind the glass. */
const chest = (g, w, h) => { glass(g, 0, 0, w, h), box(g, 'rgba(24,26,28,.45)', 0, 0, w, h), box(g, '#a9b3b1', w * 0.46, h * 0.62, w * 0.5, h * 0.38), box(g, '#23357e', w * 0.05, h * 0.66, w * 0.36, h * 0.34), box(g, '#3d53a6', w * 0.05, h * 0.66, w * 0.36, h * 0.04), box(g, '#e6e8ea', w * 0.27, h * 0.78, w * 0.07, h * 0.06); for (const x of [0, 0.93, 1]) box(g, '#dfe3df', w * x - 3, 0, 6, h); box(g, '#dfe3df', 0, h * 0.17, w, 4), box(g, '#dfe3df', 0, 0, w, 5); };
const leaves = (g, w, h) => { glass(g, 0, 0, w, h), box(g, 'rgba(190,204,200,.6)', 0, h * 0.6, w, h * 0.4); for (const x of [0, 0.34, 0.68, 1]) box(g, '#e6e9e5', w * x - 5, h * 0.17, 10, h); box(g, '#e6e9e5', 0, h * 0.17, w, 6), box(g, '#e6e9e5', 0, h - 7, w, 7); };
const creperie = {
  name: 'alexandras-paparrigopoulou mint', at: AT, seed: 7160, levels: 6, gf: C1, fh: CF, back: 0, first: 1, paint: ROSE, slab: [0.24, 0xb8a99b], worn: { N: 0.35, E: 0.55 }, flats: { rail: 'bars', iron: 0xc8c3b8, cloth: false },
  ring: [[-18.3, 7.9, 1], [-10.7, 15.5, 1], [-26.2, 31.9, 0], [-34.1, 22.8, 2], [-27.1, 16.7, 0]],
  frames: { N: { wall: 0 }, E: { wall: 1 } },
  storeys: { 0: [[1.7, 'blind'], [7.8, 'flats', { deep: 1.15, tint: UMBER }], [10.75, 'blind']], 1: [[6.9, 'flats', { deep: 1.2, tint: 0xa8988b }], [10.4, 'blind', { tint: 0xa38f84 }], [22.57, 'flats', { deep: 1.2, tint: UMBER }]] },
  plain: [['N', 0, null, -0.8, C1, 0, MINT], ['E', 12.4, null, -0.8, C1, 0, MINT], ['E', 0, 12.4, -0.8, C1, 0, 0x7b7069]],
  panes: [['E', 9.8, 11.8, 0.15, 2.9, 0.04, DOOR], ...[[12.9, 15], [16.2, 18.4], [19.3, 21.7]].map(([a, z]) => ['E', a, z, 0.4, 3.1, 0.04, SHOP, SMALL])],
  boxes: [
    ...[[12.9, 15], [16.2, 18.4], [19.3, 21.7]].flatMap(([a, z]) => [['E', a - 0.1, z + 0.1, 3.1, 3.2, 0, 0.1, 0xd6d8d4], ['E', a - 0.1, a, 0.3, 3.1, 0, 0.1, 0xd6d8d4], ['E', z, z + 0.1, 0.3, 3.1, 0, 0.1, 0xd6d8d4]]),
    ['E', 9.3, 9.7, -0.4, 4.4, 0, 0.3, 0x6b615b], ['E', 12, 12.4, -0.4, 4.4, 0, 0.3, 0x6b615b], ['E', 9.3, 12.4, 3, 3.2, 0, 0.5, 0x8d8279], ['E', 17.6, 18.8, 4, 4.9, 0.05, 0.6, 0xd9d6cc], ['E', 2.6, 3.7, 3.4, 4.1, 0.05, 0.5, 0xd9d6cc], ['N', 0, 9.6, -0.6, 0.12, 0, 0.08, 0xb9b2a6], ['N', 9.65, 10.7, -0.6, C1, 0, 0.35, 0x6b615b],
    ...each(5, C1, CF, (y) => [['E', 8, 8.12, y, y + CF, 0, 0.12, 0xb9b2a8]]), ['N', 0, 10.75, 20.7, 20.95, 0, 1.2, 0xb8a99b], ['E', 0, 22.5, 20.7, 20.95, 0, 1.2, 0xb8a99b],
  ],
  rails: [...each(5, C1, CF, (y) => [['N', 8.3, 10, y + 0.15, 0.85, 0.12, 'bars', 0xc8c3b8], ['E', 8.5, 10.1, y + 0.15, 0.85, 0.12, 'bars', 0xc8c3b8]]), ['N', 0, 10.75, 20.95, 0.8, 1.15, 'bars', 0xc8c3b8], ['E', 0, 22.5, 20.95, 0.8, 1.15, 'bars', 0xc8c3b8], ['N', 0.3, 1.6, 0, 0.95, 3, 'bars', 0x2c3032], ['N', 2.6, 8.8, 0, 0.95, 3.3, 'bars', 0x2c3032]],
  rounds: [['N', 9.3, 2.9, 0.22, 0.5, 3.3, 0xc98f96], ['N', 9.3, 2.9, 0.04, -0.2, 0.5, 0xd8d8d4]],
  hedges: [['N', 3, 4.8, 2.8, 0.6], ['N', 5.6, 7.8, 2.8, 0.6]],
  cloths: [['N', 0.1, 9.4, 3.62, 0.9, 0.5, 0xb9868c], ['E', 0.2, 6.6, C1 + 2 * CF + 2.8, 1.3, 0.8, 0xd3b48a], ['E', 8.4, 10.2, C1 + 2 * CF + 2.6, 0.7, 1.1, 0xc4792f], ['E', 10.8, 15, C1 + 2 * CF + 2.8, 1.3, 1, 0x8a6a4c], ['N', 4, 7.6, C1 + 2 * CF + 2.8, 1, 0.3, 0x38453f]], sun: true,
  boards: [['N', 0.12, 9.38, 3.14, 3.6, 0, 'stripes', 0, 'cloth'], ['N', 0.9, 4.35, 0.13, 3.1, 0.06, 'chest', 0.15], ['N', 5.25, 9.2, 0.13, 3.1, 0.06, 'leaves', 0.15], ['E', 1, 2.4, 1.6, 3.4, 0.05, 'shut'], ['E', 5.6, 7.2, 1.6, 3.4, 0.05, 'shut'],
    ...each(5, C1, CF, (y, k) => [['N', 8.4, 9.9, y + 0.12, y + 2.45, 0.05, k === 4 ? 'tall' : 'closed'], ['E', 8.6, 10, y + 0.12, y + 2.45, 0.05, k % 2 ? 'tall' : 'closed', k === 1 ? 0.3 : 0]])],
  pictures: { stripes: [560, 30, stripes], chest: [270, 232, chest], leaves: [300, 225, leaves], shut: [100, 128, roller('#5b463c')], tall: [84, 134, sash('#e3e0d6', '#5a4a44', 0.1)], closed: [84, 134, sash('#d9d3c7', '#4b3f3b', 0.95)] },
  glows: [['N', 5, 1.4, 3.2, 2.4, 1.2, 0.8], ['E', 17.5, 1.2, 3, 1.8, 1.4, 0.9]],
};

/* The World of Birds */
const DUST = 0xa89387, MUD = 0x7d6b62, D1 = 4.8, DF = 3.1, LEMON = 0xc9d614;
/** Quarters of circles, with a bird here and there. */
const quarters = (seed, n) => (g, w, h) => {
  ground(g, w, h, '#f0ede8'); const s = w / n, r = dice(seed), C = ['#1f9f6b', '#2f2f86', '#e2679f', '#e3a92e', '#cf3340', '#6a4aa0'];
  for (let q = 0; q * s < h; q++) for (let k = 0; k < n; k++) {
    const x = k * s, y = q * s, m = Math.floor(r() * 4), col = C[Math.floor(r() * 6)]; if (r() < 0.45) box(g, C[Math.floor(r() * 6)], x, y, s, s);
    (g.fillStyle = col), g.beginPath(), g.moveTo(x + (m & 1) * s, y + (m >> 1) * s), g.arc(x + (m & 1) * s, y + (m >> 1) * s, s, [0, 0.5, 1.5, 1][m] * Math.PI, [0.5, 1, 2, 1.5][m] * Math.PI), g.fill();
    if (r() < 0.16) (g.fillStyle = '#2f2f86'), g.beginPath(), g.ellipse(x + s * 0.45, y + s * 0.6, s * 0.42, s * 0.26, -0.5, 0, 7), g.fill(), g.beginPath(), g.arc(x + s * 0.76, y + s * 0.34, s * 0.2, 0, 7), g.fill(), (g.fillStyle = '#ffffff'), g.beginPath(), g.arc(x + s * 0.8, y + s * 0.3, s * 0.05, 0, 7), g.fill();
  }
};
/** The mark of the shop: a bird of a dark, a green and a red leaf. */
const bird = (g, x, y, s) => { for (const [dx, dy, a, c] of [[-0.35, -0.1, 0.9, '#2f2f86'], [0.32, -0.3, -0.7, '#1f9f6b'], [0.3, 0.32, 0.7, '#cf3340']]) (g.fillStyle = c), g.beginPath(), g.ellipse(x + dx * s, y + dy * s, s * 0.52, s * 0.25, a, 0, 7), g.fill(); (g.fillStyle = '#2f2f86'), g.beginPath(), g.arc(x - 0.55 * s, y - 0.5 * s, s * 0.2, 0, 7), g.fill(); };
const strip = (g, w, h) => { ground(g, w, h, '#eceaee'), box(g, '#2f2f86', w * 0.94, 0, w * 0.06, h), bird(g, h * 0.62, h * 0.5, h * 0.34), says(g, 'Ο ΚΟΣΜΟΣ', w * 0.3, h * 0.42, w * 0.28, 'plain', h * 0.44, '#2a9a72'), says(g, 'ΤΩΝ', w * 0.51, h * 0.42, w * 0.12, 'plain', h * 0.44, '#cf4450'), says(g, 'ΠΟΥΛΙΩΝ', w * 0.72, h * 0.42, w * 0.26, 'plain', h * 0.44, '#2f2f86'), print(g, w * 0.24, h * 0.76, w * 0.6, 1, 1, '#6b6a86', 5, h * 0.09); };
const shield = (g, w, h) => { ground(g, w, h, '#f1f0f2'), bird(g, w * 0.5, h * 0.32, w * 0.3), says(g, 'Ο ΚΟΣΜΟΣ', w / 2, h * 0.64, w * 0.8, 'plain', h * 0.1, '#2a9a72'), says(g, 'ΤΩΝ ΠΟΥΛΙΩΝ', w / 2, h * 0.76, w * 0.84, 'plain', h * 0.1, '#cf4450'), print(g, w * 0.2, h * 0.87, w * 0.6, 1, 1, '#8a89a0', 5, 4); };
const cage = (seed) => (g, w, h) => {
  ground(g, w, h, '#26282d'); const r = dice(seed); for (const y of [0.45, 0.62, 0.8]) { box(g, '#54585c', 0, h * y, w, 3); for (let x = 6; x < w - 12; x += 18 + 10 * r()) box(g, ['#8d7a5a', '#6b7f86', '#a08a70', '#4f6a58'][Math.floor(4 * r())], x, h * y - 16, 12, 16); }
  const C = ['#1f9f6b', '#e2679f', '#e3a92e', '#cf3340', '#4a6ad0']; for (let k = 0; k < (w * h) / 3400; k++) { const a = r() * 6.3; (g.fillStyle = C[k % 5]), g.beginPath(), g.arc(w * r(), h * r(), 8 + 9 * r(), a, a + (r() < 0.4 ? 6.3 : 2.2)), g.fill(); }
  g.strokeStyle = 'rgba(196,196,200,.75)', (g.lineWidth = 1.4); for (let x = -h; x < w; x += 11) g.beginPath(), g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h), g.stroke();
};
const mural = (g, w, h) => { ground(g, w, h, '#75645b'), box(g, 'rgba(40,34,36,.55)', w * 0.02, h * 0.08, w * 0.96, h * 0.86); for (const [x, c, s] of [[0.03, '#b3434a', 41], [0.19, '#c9c4c0', 58], [0.33, '#a84a55', 73], [0.54, '#6a3f6e', 86], [0.76, '#5d3a63', 99]]) scrawl(g, w * x, h * 0.2, w * 0.2, h * 0.6, '#1a1618', s, 0.34), scrawl(g, w * x, h * 0.2, w * 0.2, h * 0.6, c, s, 0.19); };
const birds = {
  name: 'alexandras-paparrigopoulou birds', at: AT, seed: 7161, levels: 6, gf: D1, fh: DF, back: 0, first: 1, paint: DUST, slab: [0.24, 0xb5a597], worn: { N: 0.45, W: 0.65 }, flats: { rail: 'bars', iron: 0xb9b1a5, cloth: false },
  ring: [[-6.6, 20.1, 1], [5.1, 31.3, 0], [-5.7, 42.2, 0], [-16.8, 31.7, 1]],
  frames: { N: { wall: 0 }, W: { wall: 3 } },
  // the park across the street has no house to hang its trees and hedges on; they reach as far as a front may put things
  street: [['plane', 'N', -0.7, 12.9, 1.6], ['mulberry', 'N', 4.4, 20.4, 1.5], ['mulberry', 'N', -1.0, 26.3, 1.4], ['plane', 'N', -8.0, 24.7, 1.5], ['mulberry', 'N', -11.4, 16.9, 1.4], ['bush', 'N', 7.8, 19.8, 1.2], ['bush', 'N', 2.3, 17.0, 1.2], ['bush', 'N', 11.6, 20.9, 0.9], ['bush', 'N', 9.5, 20.3, 0.9], ['bush', 'N', 7.3, 19.7, 0.9], ['bush', 'N', 5.2, 19.1, 0.9], ['bush', 'N', 1.0, 17.9, 0.9], ['bush', 'N', -1.1, 17.3, 0.9], ['bush', 'N', -3.2, 16.7, 0.9], ['bush', 'N', -5.3, 16.1, 0.9], ['bush', 'N', -7.5, 15.5, 0.9], ['bush', 'N', -9.6, 14.9, 0.9], ['bush', 'N', -11.7, 14.3, 0.9], ['bush', 'N', 9.3, 21.9, 0.9], ['bush', 'N', 7.4, 23.1, 0.9], ['bush', 'N', 5.6, 24.3, 0.9], ['bush', 'N', 3.7, 25.4, 0.9], ['bush', 'N', -0.1, 27.7, 0.9]],
  storeys: { 0: [[0.5, 'blind'], [6.1, 'flats', { deep: 1.2, tint: MUD }], [9.5, 'blind'], [13.9, 'flats', { deep: 1.2, tint: MUD }], [16.2, 'blind']], 3: [[1.6, 'blind'], [15.45, 'flats', { deep: 1.25, tint: MUD }]] },
  plain: [['N', 0, null, -0.8, D1, 0, 0x9c8e84], ['W', 0, null, -0.8, D1, 0, 0x75645b]],
  panes: [['N', 9.1, 10.9, 0.1, 2.8, 0.04, DOOR]],
  boxes: [
    ['N', 11.2, 16.25, 4.1, 4.75, 0, 0.15, LEMON], ['W', -0.05, 7, 4.1, 4.75, 0, 0.15, LEMON], ['N', 11.2, 15.6, 3.45, 4.1, 0, 0.5, 0x2f2f86], ['W', 0.1, 3.9, 3.45, 4.1, 0, 0.5, 0x2f2f86], ['N', 15.35, 16.35, 2.9, 4.2, 0.6, 0.78, 0xe9e8ea],
    ['N', 8.6, 9, -0.4, 3.6, 0, 0.5, 0xb9ab9e], ['N', 8.6, 11.2, 3.2, 3.6, 0, 0.6, 0xb9ab9e], ['N', 8.6, 11.2, -0.4, 0.12, 0, 0.6, 0xc9bfb2], ['N', 4.4, 5.6, 3.7, 4.4, 0.05, 0.5, 0xd9d6cc], ['W', 6.2, 7.5, 3.5, 4.5, 0.16, 0.7, 0xd9d6cc], ['W', 7.7, 8.7, 3.5, 4.1, 0.05, 0.6, 0xd3cfc4],
    ...[14.3, 15, 15.7].map((u) => ['N', u, u + 0.1, D1, 20.2, 0, 0.07, 0x8f7c71]), ...[0.4, 1.1].map((u) => ['W', u, u + 0.1, D1, 20.2, 0, 0.07, 0x8f7c71]), ['N', 0, 16.3, 20.25, 20.5, 0, 0.9, 0xb5a597], ['W', 0, 15.4, 20.25, 20.5, 0, 0.9, 0xb5a597],
  ],
  rails: [['N', 0, 16.2, 20.5, 0.85, 0.8, 'bars', 0xb9b1a5], ['W', 0, 15.4, 20.5, 0.85, 0.8, 'bars', 0xb9b1a5]],
  cloths: [['N', 0.6, 6, D1 + 4 * DF + 2.8, 1.3, 0.9, 0xd9d0b8], ['N', 9.6, 13.8, D1 + 4 * DF + 2.8, 1.1, 0.3, 0xa39a8c]], sun: true,
  boards: [['N', 11.2, 15.6, 3.47, 4.08, 0.52, 'strip', 0.3], ['W', 0.1, 3.9, 3.47, 4.08, 0.52, 'strip', 0.3], ['N', 15.38, 16.32, 2.93, 4.17, 0.8, 'shield', 0.3],
    ['N', 11.75, 15.35, 0.1, 3.4, 0.05, 'cage', 0.2], ['N', 11.2, 11.75, -0.05, 3.45, 0.07, 'post'], ['N', 15.35, 16.22, -0.05, 4.1, 0.07, 'pier'], ['W', 0, 0.85, -0.05, 3.45, 0.07, 'pier'], ['W', 0.85, 3.5, 0.1, 3.4, 0.05, 'cage2', 0.2], ['W', 3.5, 4.1, -0.05, 3.45, 0.07, 'post'], ['W', 4.1, 6.5, 0.1, 2.85, 0.05, 'cage2', 0.2], ['W', 3.95, 7, 2.85, 4.1, 0.08, 'over'], ['W', 6.5, 7, -0.05, 2.85, 0.07, 'post'],
    ['W', 7.5, 15.3, 0.5, 2.3, 0.05, 'mural'], ['W', 8.6, 10.2, 2.5, 4.1, 0.05, 'shut'], ['W', 12.3, 13.9, 2.5, 4.1, 0.05, 'shut'], ['N', 5.2, 7.2, 0, 2.9, 0.05, 'iron'], ['N', 1, 4.2, 0, 2.9, 0.05, 'zinc'], ['N', 7.35, 8.5, 1.5, 2.3, 0.05, 'tag'],
    ...each(5, D1, DF, (y, k) => [['N', 7.1, 8.6, y + 0.95, y + 2.35, 0.05, k === 4 ? 'open' : k % 2 ? 'half' : 'down', k === 4 ? 0.3 : 0]])],
  pictures: { strip: [470, 75, strip], shield: [120, 158, shield], cage: [280, 256, cage(5)], cage2: [215, 258, cage(17)], post: [52, 310, quarters(9, 2)], pier: [84, 380, quarters(23, 3)], over: [260, 106, quarters(37, 7)], mural: [560, 130, mural], shut: [90, 90, roller('#4f3a30')], tag: [90, 62, (g, w, h) => { ground(g, w, h, '#a5978c'), scrawl(g, 8, h * 0.15, w * 0.75, h * 0.6, '#2a2524', 27, 0.09); }],
    iron: [130, 188, (g, w, h) => { ground(g, w, h, '#4a4543'), glass(g, 8, 8, w - 16, h * 0.36); for (let x = 8; x < w - 8; x += 12) box(g, '#6d625b', x, 8, 3, h - 14); box(g, '#5d2f28', 8, h * 0.44, w - 16, h * 0.54); }], zinc: [200, 181, (g, w, h) => { ground(g, w, h, '#a9a49b'); for (let x = 0; x < w; x += 9) box(g, 'rgba(0,0,0,.18)', x, 0, 3, h); scrawl(g, w * 0.08, h * 0.3, w * 0.3, h * 0.4, '#26262a', 63), scrawl(g, w * 0.5, h * 0.35, w * 0.42, h * 0.3, '#33333a', 71); }],
    open: [90, 84, sash('#e0dace', '#e0dace', 0.08)], half: [90, 84, sash('#cfc6b9', '#5d4a42', 0.5)], down: [90, 84, sash('#cfc6b9', '#5d4038', 0.95)] },
  glows: [['N', 13.5, 1.5, 3, 2.3, 2.1, 1.8], ['W', 3, 1.3, 3, 2.3, 2.1, 1.8]],
};

/* General trade, and a café under blue awnings, behind the big trees */
const PUTTY = 0xcfc5b3, E1 = 4.5, EF = 3.05;
const trade = (g, w, h) => { ground(g, w, h, '#3a3a3d'), says(g, 'ΓΕΝΙΚΟ ΕΜΠΟΡΙΟ', w * 0.24, h * 0.16, w * 0.42, 'plain', h * 0.17, '#e6e3dc'), print(g, w * 0.72, h * 0.1, w * 0.25, 1, 1, '#e6e3dc', 5, h * 0.1), blurred(g, w * 0.16, h * 0.4, w * 0.76, h * 0.4, 9, '#cf6a34', 8), (g.strokeStyle = '#cf6a34'), (g.lineWidth = 4), g.beginPath(), g.ellipse(w * 0.2, h * 0.6, w * 0.13, h * 0.32, 0, 0.6, 5.7), g.stroke(); };
const goods = (g, w, h) => { const r = dice(6); ground(g, w, h, '#3c3f3e'); for (let y = 0.3; y < 1; y += 0.2) { box(g, '#b9a98a', w * 0.08, h * y, w * 0.62, 4); for (let x = w * 0.09; x < w * 0.66; x += 14 + 6 * r()) box(g, ['#e0dccf', '#7fa3b8', '#c9b48c', '#b8584a', '#e9e6de'][Math.floor(5 * r())], x, h * y - 20, 12, 20); } for (const [x, y] of [[0.02, 0.06], [0.02, 0.3], [0.02, 0.55], [0.3, 0.08], [0.5, 0.06], [0.76, 0.3], [0.88, 0.1]]) box(g, '#eceae4', w * x, h * y, 34, 26), print(g, w * x + 4, h * y + 5, 24, 3, 7, '#55524c', 9, 3); for (const x of [0, 0.74, 1]) box(g, '#d9d3c4', w * x - 5, 0, 10, h); };
const market = {
  name: 'alexandras-paparrigopoulou trade', at: AT, seed: 7152, levels: 6, gf: E1, fh: EF, back: 0, first: 1, paint: PUTTY, slab: [0.24, 0xd3cabb], worn: 0.4, flats: { rail: 'bars', iron: 0xa8a297, cloth: 0x9a8f7c },
  ring: [[-39.5, 3.4, 1], [-18.3, 7.9, 0], [-27.1, 16.7, 2], [-32.8, 13.6, 2], [-34.8, 12.9, 2], [-38.6, 14.7, 2], [-36, 17.7, 2], [-43.4, 25.2, 2], [-51.7, 19.1, 2], [-50.5, 17, 0]],
  frames: { N: { wall: 0 } },
  storeys: { 0: [[0.6, 'blind'], [7.2, 'flats', { deep: 1.2 }], [10, 'blind'], [18.6, 'flats', { deep: 1.2 }], [21.67, 'blind']] },
  plain: [['N', 0, 5.8, -0.8, E1, 0, 0xc3b8a4], ['N', 5.8, null, -0.8, E1, 0, 0x8a8074]],
  panes: [['N', 6.4, 8.4, 0, 2.6, 0.04, SHOP, SMALL], ['N', 9.6, 14.6, 0.1, 2.8, 0.04, BIG, CAFE, 2], ['N', 15.2, 20.2, 0.1, 2.8, 0.04, BIG, CAFE, 2]],
  boxes: [['N', 0.5, 5.6, 2.75, 3.45, 0, 0.25, 0x3a3a3d], ['N', 0, 0.45, -0.4, 4.3, 0, 0.2, 0x7d776f], ['N', 5.7, 6.1, -0.4, 4.3, 0, 0.2, 0x7a5a3f], ...[9.2, 14.9, 20.5].map((u) => ['N', u, u + 0.25, -0.4, 4.3, 0, 0.2, 0x6f675d]), ...[9.4, 14.6, 20.2].map((u) => ['N', u, u + 0.08, 0, 2.6, 3.1, 3.18, 0x33353a])],
  cloths: [['N', 9.3, 14.8, 3.4, 3.2, 0.8, 0x24407e], ['N', 15, 20.6, 3.4, 3.2, 0.8, 0x24407e]], sun: true,
  hedges: [['N', 9.5, 20.2, 3.3, 0.7]],
  street: [['plane', 'N', 1.5, 5.8, 1.4], ['plane', 'N', 4.5, 8, 1.6]],
  boards: [['N', 0.5, 5.6, 2.77, 3.43, 0.27, 'trade', 0.2], ['N', 0.6, 5.5, 0.1, 2.72, 0.06, 'goods', 0.3], ['N', 0.6, 5.5, 3.5, 4.4, 0.06, 'high'], ['N', 6.2, 9.1, 2.75, 3.4, 0.06, 'orange', 0.2], ...each(5, E1, EF, (y, k) => [['N', 7.9, 9.3, y + 0.95, y + 2.3, 0.05, k % 2 ? 'open' : 'down'], ['N', 19.4, 20.8, y + 0.95, y + 2.3, 0.05, k % 2 ? 'down' : 'open']])],
  pictures: { trade: [470, 61, trade], goods: [400, 214, goods], high: [260, 48, (g, w, h) => glass(g, 0, 0, w, h)], orange: [270, 60, (g, w, h) => { ground(g, w, h, '#d9814a'), (g.fillStyle = '#efc33a'), g.beginPath(), g.arc(w * 0.12, h * 0.5, h * 0.36, 0, 7), g.fill(), print(g, w * 0.26, h * 0.24, w * 0.66, 2, h * 0.32, '#f6ecdc', 6, h * 0.18); }], open: [84, 81, sash('#e6e0d3', '#e6e0d3', 0.1)], down: [84, 81, sash('#e6e0d3', '#a3978a', 0.95)] },
  glows: [['N', 3, 1.4, 3.2, 2.3, 2.1, 1.6], ['N', 12, 2, 3.6, 2.2, 1.8, 1.2], ['N', 17.8, 2, 3.6, 2.2, 1.8, 1.2]],
};

/* The office block of green glass beyond the yellow one: one skin from the pavement to the roof, a light and a dark row by turns */
const JADE = 0x1f7d78, NAVY = 0x23303c;
const skin = (n, rows) => (g, w, h) => {
  const s = w / n, q = h / rows, r = dice(31), light = g.createLinearGradient(0, 0, 0, h); light.addColorStop(0, '#33948c'), light.addColorStop(0.6, '#258483'), light.addColorStop(1, '#1f6c5e'), ground(g, w, h, light);
  for (let k = 0; k < rows; k++) { if (k % 2) box(g, 'rgba(8,62,82,.5)', 0, k * q, w, q); for (let a = 0; a < n; a++) box(g, `rgba(${r() < 0.5 ? '190,235,220' : '0,40,50'},${0.1 * r()})`, a * s, k * q, s, q); box(g, '#1d5a5c', 0, k * q, w, 1.5); }
  for (let a = 0; a <= n; a++) box(g, '#1d5a5c', a * s - 0.75, 0, 1.5, h);
};
const tower = {
  name: 'alexandras-paparrigopoulou glass', at: AT, seed: 22025, levels: 7, gf: 3.3, fh: 3, back: 0, first: 9, paint: JADE, slab: [0.2, JADE], worn: 0,
  ring: [[57.7, -35.6, 1], [55, -21.2, 1], [40, -24, 0], [42.8, -38.4, 0]],
  frames: { E: { wall: 0 }, S: { wall: 1 } },
  storeys: { 0: [[14.65, 'blind']], 1: [[15.26, 'blind']] },
  plain: [['S', 0, null, -0.8, 3.3, 0, JADE], ['E', 0, null, -0.8, 3.3, 0, JADE]],
  panes: [['S', 6.4, 9.4, 0, 2.7, 0.08, DOOR]],
  boxes: [['S', 0, 0.75, -0.6, 21.4, 0, 0.3, NAVY], ['S', 0.2, 13.6, 21.3, 22.1, -7, -0.5, NAVY], ['S', 0, 13.8, 22.1, 23.9, -7.2, 0.1, JADE]],
  boards: [['S', 0.78, 15.24, 0.05, 21.25, 0.05, 'skin'], ['E', 0.02, 14.6, 0.05, 21.25, 0.05, 'skin'], ['S', 0.02, 13.78, 22.12, 23.88, 0.12, 'crown']],
  pictures: { skin: [264, 360, skin(13, 15)], crown: [330, 40, skin(13, 1)] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '20_20': { 11310: pink, 22038: butter, 7160: creperie, 7161: birds, 7152: market, 22025: tower } };
