// Λιοσίων with Νεοφύτου Μεταξά and Ηπείρου. Measured on Mapillary 328309382791801, 1365172380616587, 473739514444468, 1059819327956151, 431277519000828, 730805861302249, 336416685120312, 2818586091771272 (February 2022), 335859235098846 and 351365933698856 (April 2022). See src/world/portrait.js for what the numbers are.
// Three of the houses stand up to two and a half metres further back than on the map: two photographs of each front, crossed, say so.
// The banner on the corner of the café announced a feast of one winter: here it hangs without words.
import { BIG, CAFE, DOOR, OFFICE, PHARMACY, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-959, -1690];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const fade = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x + w * 0.3, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
/** Fat painted shapes that look like letters and are none. */
const SHAPES = [[[0, 0.1], [0.9, 0], [1, 0.35], [0.6, 0.45], [1, 0.8], [0.8, 1], [0.1, 0.95], [0.25, 0.5]], [[0.2, 0], [0.75, 0.05], [0.7, 0.35], [1, 0.4], [0.95, 0.7], [0.6, 0.65], [0.5, 1], [0.05, 0.9], [0.3, 0.4]], [[0, 0.2], [0.35, 0], [0.55, 0.3], [0.8, 0], [1, 0.15], [0.85, 1], [0.55, 0.85], [0.3, 1], [0.1, 0.8]], [[0.1, 0], [1, 0.1], [0.9, 0.3], [0.45, 0.35], [0.95, 0.55], [0.9, 0.95], [0, 1], [0.05, 0.7], [0.4, 0.65]]];
const tag = (seed, back, fill, edge, n) => (g, w, h) => {
  ground(g, w, h, back); const r = dice(seed), a = (w / n) * 1.02; g.lineJoin = 'round';
  for (let k = 0; k < n; k++) {
    const pts = SHAPES[Math.floor(4 * r())], x = (w * k) / n, y = h * (0.1 + 0.06 * r()), b = h * 0.74, path = () => (g.beginPath(), pts.forEach(([u, v], q) => g[q ? 'lineTo' : 'moveTo'](x + a * u, y + b * v)), g.closePath());
    path(), (g.strokeStyle = edge), (g.lineWidth = h * 0.13), g.stroke(), path(), (g.fillStyle = fill), g.fill(), (g.fillStyle = edge), g.beginPath(), g.ellipse(x + a * (0.42 + 0.2 * r()), y + b * (0.25 + 0.4 * r()), a * 0.09, b * 0.07, 0.4, 0, 7), g.fill();
  }
};
const curtains = (bars, gold) => (g, w, h) => {
  fade(g, 0, 0, w, h, '#5b6160', '#25292a'); for (let x = 0; x < w; x += 6) (g.fillStyle = `rgba(205,200,186,${0.1 + 0.05 * ((x / 6) % 4)})`), g.fillRect(x, h * 0.04, 6, h * 0.92);
  (g.fillStyle = gold); for (let k = 0; k <= bars; k++) g.fillRect((w * k) / bars - 4, 0, 8, h); g.fillRect(0, h * 0.24, w, 6), g.fillRect(0, 0, w, 7), g.fillRect(0, h - 7, w, 7);
};

const CREAM = 0xf3e6bd, MARBLE = 0xd8d4ca;
function gilded(g, w, h) { // the entrance of the hotel, all in gold-coloured metal
  ground(g, w, h, '#b98f2e'); const m = w / 8.2;
  for (const [a, b] of [[0.2, 1.7], [4.5, 6.75]]) fade(g, a * m, h * 0.05, (b - a) * m, h * 0.9, '#6b6d68', '#2f3230'), (g.fillStyle = 'rgba(214,210,196,.4)'), g.fillRect(a * m, h * 0.08, (b - a) * m * 0.5, h * 0.86), (g.fillStyle = '#c79f3c'), g.fillRect(a * m, h * 0.27, (b - a) * m, 5);
  fade(g, 1.85 * m, h * 0.05, 2.5 * m, h * 0.92, '#3a3b38', '#121312'), (g.fillStyle = '#d3ad4a'), g.fillRect(1.85 * m, h * 0.25, 2.5 * m, 7), g.fillRect(3.07 * m, h * 0.25, 5, h * 0.7), g.fillRect(2.4 * m, h * 0.25, 4, h * 0.7), g.fillRect(3.75 * m, h * 0.25, 4, h * 0.7);
  (g.fillStyle = '#d2a544'), g.fillRect(6.95 * m, h * 0.03, 1.02 * m, h * 0.95), (g.strokeStyle = '#8f6a1c'), (g.lineWidth = 2); for (const [y, t] of [[0.08, 0.14], [0.36, 0.2], [0.6, 0.32]]) g.strokeRect(7.1 * m, h * y, 0.7 * m, h * t);
}
const balasca = {
  name: 'liosion-metaxa balasca', at: AT, seed: 25335, levels: 9, gf: 4.9, fh: 2.72, back: 0, first: 1, paint: CREAM, slab: [0.24, 0xe4e0d4], flats: { rail: 'glass', iron: 0x7d9096, cloth: false },
  // the front on Λιοσίων stands two metres further back than on the map, behind the red pavement
  ring: [[-10.4, 24.4, 2], [-16.2, 26, 2], [-18.7, 22.9, 2], [-21.1, 16.3, 2], [-22.3, 8.8, 1], [-20.9, 4.7, 1], [-14.6, 4.7, 1], [-13.3, 6.3, 1], [-9, 6.85, 1], [-3.8, 22.05, 0]],
  frames: { Z: { wall: 4 }, N: { wall: 5 }, C: { wall: 6 }, D: { wall: 7 }, E: { wall: 8 }, A: { wall: 8, from: [0, -4], to: [17.98, -4] }, end: { wall: 8, from: [0, 0], to: [0, -4] }, ad: { wall: 8, from: [0.05, 3.6], to: [0.05, 0.1] }, out: { wall: 5, from: [5.95, 1.4], to: [5.95, 2.3] }, in: { wall: 5, from: [6.01, 2.3], to: [6.01, 1.4] } },
  storeys: { 4: [[4.33, 'blind']], 5: [[0.2, 'blind'], [6, 'flats'], [6.3, 'blind']], 6: [[2.06, 'flats']], 7: [[4.33, 'blind']], 8: [[1.2, 'blind'], [14.9, 'flats'], [16.07, 'blind']] },
  plain: [['Z', 0, null, -0.8, 4.9, 0, MARBLE], ['N', 0, null, -0.8, 4.9, 0, MARBLE], ['C', 0, null, -0.8, 4.9, 0, MARBLE], ['A', 0, null, -0.8, 4.9, 0, 0x8d887c], ['end', 0, null, -0.8, 4.9, 0, 0xb9b4a6]],
  panes: [['A', 1.1, 3.2, 0, 2.7, 0.05, DOOR], ['C', 0.2, 1.85, 0.15, 3.5, 0.04, BIG, OFFICE], ['D', 0.5, 3.8, 5, 7.3, 0.05, BIG, OFFICE, 2, 1], ['E', 1.6, 14.6, 5, 7.3, 0.05, BIG, OFFICE, 4, 1]],
  boxes: [
    ...[[0, 1], [3.7, 4.3], [7.2, 7.8], [10.7, 11.3], [15.2, 16.05]].map(([a, z]) => ['E', a, z, -0.8, 4.4, -0.6, 0, MARBLE]),
    ['E', 0, 16.07, 4.4, 4.66, -0.7, 1.3, 0xe3e0d6], ['D', 0, 4.33, 4.4, 4.9, -0.4, 0, 0xe3e0d6], ['N', 0, 6.3, 4.1, 4.66, 0, 1.3, 0xe3e0d6], ['C', 0, 2.06, 4.1, 4.65, 0, 1.2, 0xe3e0d6],
    // the block on Λιοσίων is a storey higher at its two ends, where the walls have no windows
    ['E', 0, 1.2, 4.9, 28.4, 0, 0.12, 0xece4c8], ['E', 14.9, 16.07, 4.9, 28.4, 0, 0.12, 0xece4c8],
    ['E', 14.3, 14.8, 0.1, 1.1, 0.7, 0.9, 0xd9b92c], ['E', 13.9, 14.5, 1.1, 2.1, 0.5, 1, 0xe5c52f], ['E', 14.6, 15.2, 1.1, 2.1, 0.5, 1, 0xe5c52f],
    ['N', 5.93, 6.03, 9.4, 25.2, 1.25, 1.38, 0x55585a],
  ],
  floors: [['E', [[0, 0], [16.07, 0], [17.98, -3.89], [17.98, -4], [0, -4]], 4.86, false, 0xc9c4b8]],
  rails: [['E', 0, 16.07, 26.7, 1, 0.3, 'bars', 0x2e3a44], ['N', 0, 6.3, 26.7, 1, 0.3, 'bars', 0x2e3a44]],
  boards: [['A', 4.2, 9.4, 0.1, 3.6, 0.05, 'curtain', 0.1], ['A', 9.9, 15.6, 0.1, 3.6, 0.05, 'curtain', 0.1], ['N', 0.1, 6.2, 0, 3.7, 0.05, 'gold', 0.15], ['C', 0.2, 1.85, 0.15, 3.6, 0.06, 'curtain'],
    ['ad', 0.15, 3.4, 4.1, 6, 0.03, 'taxi'], ['ad', 0.1, 3.4, 0.2, 3.7, 0.03, 'wall'], ['out', 0, 0.9, 9.6, 25, 0.03, 'name', 0.5], ['in', 0, 0.9, 9.6, 25, 0.03, 'name', 0.5]],
  pictures: { curtain: [330, 200, curtains(4, '#b9973e')], gold: [450, 200, gilded], wall: [240, 250, tag(23, '#cfc8b8', '#58a9b5', '#16323a', 4)],
    taxi: [330, 190, (g, w, h) => { ground(g, w, h, '#33699c'), (g.fillStyle = '#f0b42a'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.47, h * 0.42, 0, 0, 7), g.fill(), says(g, 'TAXI', w / 2, h * 0.38, w * 0.7, 'fat', h * 0.36, '#c42a1e'); (g.fillStyle = '#c4572a'); for (const y of [0.62, 0.72]) for (let k = 0; k < 9; k++) g.fillRect(w * (0.2 + 0.065 * k), h * y, w * 0.045, h * 0.045); }],
    name: [40, 690, (g, w, h) => { const n = 13, a = h / n; [...'HOTELBALASCA'].forEach((c, k) => { (g.fillStyle = '#17181a'), g.fillRect(1, (k + (k > 4)) * a + 3, w - 2, a - 6), says(g, c, w / 2, (k + (k > 4) + 0.5) * a, w, 'plain', 40, '#f2cf2e', 800); }); (g.fillStyle = '#55585a'); for (let k = 0; k <= n; k++) g.fillRect(0, k * a - 3, w, 6); }] },
  street: [['clear', 'E', 1.5, 4, 4, 'tree'], ['clear', 'E', 12, 5, 5, 'tree'], ['clear', 'E', 5.7, 5.3, 2.5, 'tree'], ['clear', 'Z', 1, 6.5, 3.5, 'tree'], ...[0.6, 3.9, 4.7].map((u) => ['planter', 'N', u, 0.55]), ...[1, 3.2, 5.4].map((u) => ['bollard', 'N', u, 2.9]), ...[2.5, 5, 7.5, 10, 12.5].map((u) => ['bollard', 'E', u, 5.4])],
  glows: [['N', 2.4, 1.2, 3, 2.4, 1.8, 1.1], ['E', 8, -2, 4, 1.4, 1.2, 0.8]],
};

const PEACH = 0xd8ab84, SAND = 0xcdb48a, LEAD = 0x4b4a55;
const pipe = (g, x, y, s, col) => { (g.strokeStyle = g.fillStyle = col), (g.lineWidth = s * 0.05); g.beginPath(), g.arc(x, y + s * 0.3, s * 0.13, 0, 7), g.fill(), g.fillRect(x - s * 0.03, y - s * 0.32, s * 0.06, s * 0.55), g.fillRect(x - s * 0.1, y - s * 0.4, s * 0.2, s * 0.09), g.fillRect(x - s * 0.07, y - s * 0.12, s * 0.14, s * 0.06), g.beginPath(), g.ellipse(x - s * 0.2, y + s * 0.02, s * 0.14, s * 0.2, 0.4, 0, 7), g.stroke(); };
const lounge = (n, at) => (g, w, h) => {
  fade(g, 0, 0, w, h, '#545a58', '#16181a'), (g.fillStyle = '#7d1f22'), g.fillRect(w * 0.3, h * 0.6, w * 0.12, h * 0.2), g.fillRect(w * 0.7, h * 0.62, w * 0.08, h * 0.18), (g.fillStyle = '#0f1011'), g.fillRect(0, h * 0.8, w, h * 0.2);
  (g.fillStyle = 'rgba(214,206,170,.16)'), g.fillRect(w * 0.12, 0, w * 0.2, h), (g.fillStyle = 'rgba(200,205,205,.55)'); for (let k = 1; k < n; k++) g.fillRect((w * k) / n, 0, 2, h); (g.fillStyle = '#c9c9c4'), g.fillRect(0, 0, w, 6), g.fillRect(0, h - 8, w, 8), pipe(g, w * at, h * 0.45, h * 0.42, '#e6e6e2');
};
const kimbo = (g, x, w, h) => { says(g, 'KIMBO', x, h * 0.42, w * 0.2, 'plain', h * 0.36, '#c2203c', 800), says(g, 'il Caffè di Napoli', x, h * 0.74, w * 0.2, 'brush', h * 0.17, '#5b5560'); };
const dover = {
  name: 'liosion-metaxa dover', at: AT, seed: 26511, levels: 3, gf: 4.3, fh: 3.3, back: 0, first: 1, paint: PEACH, slab: [0.3, 0xcaa07c], flats: { rail: 'wall', iron: 0xcfa27c, cloth: false }, worn: 0.25,
  ring: [[-28.6, -15.5, 2], [-29, -20, 2], [-14.25, -23.1, 1], [-10.5, -10.96, 1], [-12.6, -7.7, 1], [-28.6, -8.6, 0]],
  frames: { L: { wall: 2 }, C: { wall: 3 }, M: { wall: 4 } },
  storeys: { 2: [[2.5, 'flats'], [5.4, 'blind'], [10.8, 'flats'], [12.71, 'blind']], 3: [[3.88, 'blind']], 4: [[4.9, 'blind', { tint: SAND }], [10.9, 'flats', { tint: SAND }], [13.2, 'blind', { tint: SAND }], [16.03, 'flats', { tint: SAND }]] },
  plain: [['L', 0, null, -0.8, 3.4, 0, LEAD], ['L', 0, null, 3.4, 4.3, 0, 0xd6a650], ['C', 0, null, -0.8, 4.3, 0, LEAD], ['M', 0, 13.2, -0.8, 4.3, 0, SAND], ['M', 13.2, null, -0.8, 4.3, 0, LEAD]],
  panes: [...[4.3, 7.6].flatMap((y) => [['L', 3.1, 5.1, y, y + 3.25, 0.04, WINDOW, 0, 1, 1], ['L', 10.9, 12.5, y, y + 3.25, 0.04, WINDOW, 0, 1, 2], ['M', 1.1, 2.4, y, y + 3.25, 0.04, WINDOW, 0, 1, 2], ['M', 3.1, 4.8, y, y + 3.25, 0.04, WINDOW, 0, 1, 1], ['M', 11.1, 12.9, y, y + 3.25, 0.04, WINDOW, 0, 1, 1]]), ['M', 9.4, 11, 0, 2.3, 0.05, DOOR], ['L', 0.5, 5.7, 0.35, 2.95, 0.04, BIG, CAFE, 2], ['L', 6.2, 8.8, 0.35, 2.95, 0.04, BIG, CAFE], ['L', 9.4, 12.2, 0.35, 2.95, 0.04, BIG, CAFE], ['C', 0.35, 3.5, 0, 2.95, 0.04, BIG, CAFE]],
  boxes: [
    ['L', 0.6, 5.5, 3.75, 4.1, 0, 0.05, 0x5a2a26], ['L', 6.1, 8.9, 3.75, 4.1, 0, 0.05, 0x5a2a26], ['L', 9.3, 12.3, 3.75, 4.1, 0, 0.05, 0x5a2a26],
    ['M', 9, 9.4, -0.6, 2.4, 0, 0.18, 0xdcd9d2], ['M', 11, 11.4, -0.6, 2.4, 0, 0.18, 0xdcd9d2], ['M', 8.8, 11.6, 2.4, 2.75, 0, 0.3, 0xd8d5ce], ['M', 12.2, 13.1, 2.4, 3, 0.05, 0.4, 0xd9d8d2], ['M', 3.7, 4.6, 2.5, 3.1, 0.05, 0.4, 0xd9d8d2],
    ['L', 0, 2.5, 10.88, 11.27, 0, 1, 0xcaa07c], ['L', 5.4, 10.8, 10.88, 11.27, 0, 1, 0xcaa07c], ['M', 4.9, 10.9, 10.88, 11.27, 0, 1, 0xc3aa80], ['M', 13.2, 16, 10.88, 11.27, 0, 1, 0xc3aa80], ['L', -0.05, 12.7, 10.9, 11.25, 0, 0.2, 0xcaa07c], ['M', 0, 16.03, 10.9, 11.25, 0, 0.2, 0xc3aa80],
  ],
  sweeps: [{ path: [['M', 13.3], ['M'], ['C'], ['L', 12.7]], col: 0x5c5d66, profile: [[0, 3.12], [1.45, 3.3], [1.45, 3.58], [0, 3.66]] }],
  rails: [['L', 0, 2.5, 11.25, 1, 0.9, 'ornate', 0x2f3134], ['L', 5.4, 10.8, 11.25, 1, 0.9, 'bars', 0x3a3c40], ['L', 2.5, 5.4, 11.25, 0.7, 0.1, 'ornate', 0x2f3134], ['M', 4.9, 10.9, 11.25, 1, 0.9, 'ornate', 0x2f3134], ['M', 13.2, 16, 11.25, 1, 0.9, 'ornate', 0x2f3134],
    // the lattice mast on the pavement
    ['M', 6.85, 7.35, 0, 7, 1.9, 'ornate', 0x2b2a28]],
  boards: [['L', 0.5, 5.7, 0.35, 2.95, 0.06, 'wide', 0.25], ['L', 6.2, 8.8, 0.35, 2.95, 0.06, 'mid', 0.25], ['L', 9.4, 12.2, 0.35, 2.95, 0.06, 'mid', 0.25], ['C', 0.35, 3.5, 0.1, 2.95, 0.06, 'mid', 0.25],
    ['C', -0.35, 4.23, 3.6, 4.5, 1.5, 'kimbo', 0.35], ['C', 0.02, 3.86, 4.75, 10.75, 0.9, 'banner'], ['M', 13.35, 15.9, 2.35, 3.05, 0.06, 'black', 0.2], ['M', 13.45, 15.8, 0.5, 2.25, 0.06, 'pipes', 0.2], ['M', 4, 5.6, 0.8, 2.2, 0.05, 'shut'], ['M', 7, 8.1, 0.8, 2.2, 0.05, 'shut']],
  pictures: { wide: [500, 203, lounge(5, 0.42)], mid: [280, 200, lounge(3, 0.72)], shut: [110, 100, (g, w, h) => { ground(g, w, h, '#2f3a33'); (g.fillStyle = '#4a574d'); for (let y = 2; y < h; y += 7) g.fillRect(0, y, w, 3); }],
    kimbo: [480, 108, (g, w, h) => { ground(g, w, h, '#ecdfe4'), kimbo(g, w * 0.14, w, h), kimbo(g, w * 0.86, w, h), says(g, 'Dover', w * 0.5, h * 0.36, w * 0.24, 'lady', h * 0.46, '#c2445a'), says(g, 'café nargiles', w * 0.5, h * 0.74, w * 0.3, 'brush', h * 0.27, '#c2445a'), pipe(g, w * 0.3, h * 0.5, h * 0.8, '#3a3a40'), pipe(g, w * 0.7, h * 0.5, h * 0.8, '#3a3a40'); }],
    banner: [130, 240, (g, w, h) => { fade(g, 0, 0, w, h, '#2a2224', '#4a2e24'), (g.fillStyle = 'rgba(190,110,50,.16)'), g.beginPath(), g.ellipse(w * 0.5, h * 0.7, w * 0.34, h * 0.16, 0, 0, 7), g.fill(), (g.strokeStyle = 'rgba(0,0,0,.3)'), (g.lineWidth = 2), g.beginPath(); for (const x of [0.2, 0.48, 0.8]) g.moveTo(w * x, 0), g.quadraticCurveTo(w * (x + 0.05), h * 0.5, w * x, h); g.stroke(); }],
    black: plate(270, 76, '#22242a', [['café nargiles', 0.3, 'comic', 25, '#c9c9c4'], ['Dover', 0.7, 'slab', 32, '#f0efe9']]), pipes: [230, 175, (g, w, h) => { fade(g, 0, 0, w, h, '#8fa3b0', '#4d6472'), pipe(g, w * 0.32, h * 0.45, h * 0.8, '#a3283a'), pipe(g, w * 0.72, h * 0.45, h * 0.8, '#7a2c52'), (g.fillStyle = '#c99a3a'), g.fillRect(0, h * 0.88, w, h * 0.12); }] },
  street: [['clear', 'C', 1.9, 4, 6, 'tree'], ['clear', 'L', 11.5, 2.5, 3, 'tree'], ...[2, 4.4, 6.8, 9.2].map((u) => ['bollard', 'L', u, 3.4])],
  glows: [['L', 3, 1.3, 3.4, 2, 1.6, 1.2], ['L', 9, 1.3, 3.4, 2, 1.6, 1.2], ['C', 1.9, 1.4, 2.4, 2.2, 1.7, 1.2]],
};

const ASH = 0xdfe3e6, STONE = 0x74777e, RED = '#c42a30';
/** One long piece of paint over the five sides of the bend, and here a side of it. */
const over = (k) => (g, w, h) => { ground(g, w, h, '#a9aeb2'), g.save(), g.translate(-k * w, 0), tag(43, 'rgba(0,0,0,0)', '#f2f4f4', '#15191d', 11)(g, w * 4, h), g.restore(), (g.fillStyle = 'rgba(70,160,190,.7)'), g.fillRect(w * 0.1, h * 0.82, w * 0.5, h * 0.05); };
const phones = (g, w, h) => {
  fade(g, 0, 0, w, h, '#d5dde0', '#5d6a72'); const r = dice(9);
  for (let y = 0.16; y < 0.95; y += 0.13) { (g.fillStyle = '#f2f4f3'), g.fillRect(w * 0.04, h * (y + 0.1), w * 0.92, 3); for (let x = 0.06; x < 0.9; x += 0.085) (g.fillStyle = ['#2f63a8', '#e5762c', '#1d1f22', '#58a7c9', '#c33a44', '#e8e8e4'][Math.floor(r() * 6)]), g.fillRect(w * x, h * (y + 0.03 * r()), w * 0.06, h * 0.075); }
  (g.fillStyle = '#8f9496'), g.fillRect(w * 0.49, 0, 5, h), g.fillRect(0, 0, w, 5);
};
/** The sides of the bend from right to left, and their lengths. */
const SIDES = [['a', 2.04], ['b', 2.14], ['c', 2.11], ['d', 1.92]];
const bend = {
  name: 'liosion-metaxa bend', at: AT, seed: 30291, levels: 3, gf: 4.8, fh: 3.4, back: 0, first: 9, paint: ASH, slab: [0.3, 0x9a9d9f], worn: 0.4,
  ring: [[34.8, 17.5, 2], [21.6, 18.6, 0], [17.5, 20.13, 1], [14.8, 12.9, 1], [15.2, 10.9, 1], [16.5, 9.2, 1], [18.3, 8.1, 1], [20.2, 7.85, 1], [35.3, 8.6, 0]],
  frames: { W: { wall: 2 }, a: { wall: 3 }, b: { wall: 4 }, c: { wall: 5 }, d: { wall: 6 }, N: { wall: 7 } },
  storeys: { 2: [[7.72, 'blind']], 3: [[2.04, 'blind']], 4: [[2.14, 'blind']], 5: [[2.11, 'blind']], 6: [[1.92, 'blind']], 7: [[4.5, 'blind', { tint: 0xc9bca6 }], [15.12, 'blind']] },
  plain: [['W', 0, 1.95, -0.8, 4.8, 0, STONE], ['W', 1.95, 6.3, -0.8, 4.8, 0, 0xb5b0a0], ['W', 6.3, null, -0.8, 4.8, 0, 0x6e675e], ...SIDES.map(([f]) => [f, 0, null, -0.8, 4.8, 0, STONE]), ['N', 0, 4.5, -0.8, 4.8, 0, 0xc4b79f, 0.5], ['N', 4.5, 11.6, -0.8, 4.8, 0, 0x595650, 0.9], ['N', 11.6, null, -0.8, 4.8, 0, STONE]],
  panes: [...SIDES.map(([f, l]) => [f, 0.1, l - 0.1, 9.6, 10.9, 0.04, BIG, OFFICE, 1, 2]), ['N', 12.4, 13.6, 0, 2.7, 0.05, DOOR], ['b', 0.12, 2.02, 0.1, 2.9, 0.04, BIG, SMALL], ['c', 0.12, 2, 0.1, 2.9, 0.04, BIG, SMALL]],
  boxes: [
    // the shutter with its marble frame, and the pillar of the passage beside it
    ['W', 2, 2.45, -0.8, 4.3, 0, 0.1, 0xc4bfae], ['W', 5.35, 6.3, -0.8, 4.3, 0, 0.1, 0xc4bfae], ['W', 7, 7.65, -0.8, 4.4, 0, 0.35, 0x9d978b],
    ['N', 4.9, 11.3, 1.9, 2.1, 0, 0.35, 0x77736b], ['N', 4.6, 5, -0.8, 4.3, 0, 0.15, 0x6d6a64], ['N', 11.2, 11.6, -0.8, 4.3, 0, 0.15, 0x7d8087], ['N', 12.1, 13.9, 2.75, 2.95, 0, 0.3, 0xb9b8b2], ['a', 0.6, 1.4, 3.1, 3.7, 0.05, 0.4, 0xd5d2c8],
    ...[8, 11.4].map((y) => ['N', 4.5, 10.8, y, y + 0.22, 0, 0.18, 0x8a8780]), ...SIDES.map(([f, l]) => [f, 0, l, 11.5, 12, 0, 0.1, 0xc5c9cb]),
    ['N', 11.7, 12.05, 0.7, 1.6, 0.05, 0.4, 0xe0b52c],
  ],
  rounds: [['N', 12.9, 0, 1.6, 8, 8.9, 0xb4b8ba, -90, 90], ['W', 1.8, 0, 1.5, 8, 8.9, 0xb4b8ba, -90, 90]],
  sweeps: [{ path: [['N', 11.6], ['N'], ['d'], ['c'], ['b'], ['a'], ['W', 5.2]], col: 0x85888c, profile: [[0, 4.3], [1.9, 4.46], [1.9, 4.74], [0, 4.86]] }],
  cloths: SIDES.map(([f, l]) => [f, 0.12, l - 0.12, 10.95, 0.7, 0.6, 0xc9bfb0]),
  rails: SIDES.slice(0, 3).map(([f, l]) => [f, 0, l, 12, 0.7, 0, 'bars', 0x4a4d50]),
  boards: [...[5.5, 8.95].flatMap((y) => [['W', 1.1], ['W', 4.3], ['N', 1.2], ['N', 5.6], ['N', 8.4], ['N', 12.2]].map(([f, u]) => [f, u, u + 1.5, y, y + 1.6, 0.05, 'window'])), ...[...SIDES].reverse().map(([f, l], k) => [f, 0.02, l - 0.02, 5.5, 6.9, 0.05, `paint${k}`]), ['b', 0, 2.14, 3, 4.25, 0.12, 'red', 0.35], ['c', 0, 2.11, 3, 4.25, 0.12, 'red2', 0.35], ['b', 0.12, 2.02, 0.1, 2.9, 0.06, 'phones', 0.5], ['c', 0.12, 2, 0.1, 2.9, 0.06, 'phones', 0.5],
    ['W', 2.5, 5.3, 0.2, 3, 0.05, 'roller'], ['W', 2.45, 5.35, 3.05, 3.9, 0.12, 'slats'], ['W', 5.5, 6.2, 0.4, 1.7, 0.12, 'scrawl'], ['N', 5.1, 11.1, 0, 1.85, 0.05, 'planks'], ['N', 5.3, 10.9, 3, 3.9, 0.03, 'chalk'], ['N', 0.4, 4.1, 0, 2.7, 0.05, 'letters']],
  pictures: { window: [120, 128, (g, w, h) => { ground(g, w, h, '#c9c6bd'), fade(g, 9, 9, w - 18, h - 16, '#56616a', '#1f2428'), (g.fillStyle = '#7d776c'), g.fillRect(9, 9, w - 18, h * 0.3), (g.fillStyle = '#5f5a51'); for (let y = 12; y < 9 + h * 0.3; y += 5) g.fillRect(9, y, w - 18, 1.5); (g.fillStyle = '#d5d2c9'), g.fillRect(w / 2 - 3, 9, 6, h - 16); }], ...Object.fromEntries([0, 1, 2, 3].map((k) => [`paint${k}`, [170, 93, over(k)]])), phones: [220, 270, phones],
    red: [260, 125, (g, w, h) => { ground(g, w, h, RED); (g.fillStyle = '#e9e7e2'), g.beginPath(), g.arc(w * 0.42, h * 0.42, h * 0.35, 0, 7), g.fill(), (g.strokeStyle = '#26282c'), (g.lineWidth = 3), g.beginPath(), g.arc(w * 0.42, h * 0.42, h * 0.27, 0, 7), g.stroke(), (g.fillStyle = '#26282c'), g.fillRect(w * 0.42 - 11, h * 0.22, 22, h * 0.4), (g.fillStyle = '#dfe3e3'), g.fillRect(w * 0.42 - 8, h * 0.27, 16, h * 0.13); for (let k = 0; k < 9; k++) g.fillRect(w * 0.42 - 8 + 6 * (k % 3), h * (0.44 + 0.055 * Math.floor(k / 3)), 4, 4); says(g, 'ΑΝΤΑΛΛΑΓΕΣ SERVICE', w / 2, h * 0.9, w * 0.94, 'plain', h * 0.13, '#fff'); }],
    red2: plate(260, 125, RED, [['ΑΓΟΡΕΣ  ΠΩΛΗΣΕΙΣ', 0.9, 'plain', 16, '#fff']]),
    scrawl: [70, 130, tag(31, '#b5b0a0', '#e6e6e2', '#16171a', 1)], letters: [370, 270, tag(12, '#b9b6ae', '#a8262e', '#efe9e4', 5)],
    chalk: [420, 68, (g, w, h) => { ground(g, w, h, '#4f4a44'); const r = dice(5); (g.strokeStyle = '#b9b6ae'), (g.lineWidth = 4), g.beginPath(); for (let k = 0; k < 12; k++) { const x = w * (0.04 + 0.078 * k); g.moveTo(x, h * (0.15 + 0.2 * r())); for (let q = 0; q < 3; q++) g.lineTo(x + 26 * r(), h * (0.2 + 0.65 * r())); } g.stroke(); }],
    roller: [170, 175, (g, w, h) => { ground(g, w, h, '#565a66'); (g.fillStyle = '#3c3f4a'); for (let y = 4; y < h; y += 9) g.fillRect(0, y, w, 3); }], slats: [180, 60, (g, w, h) => { ground(g, w, h, '#cfcabb'); (g.fillStyle = '#8d8778'); for (const y of [0.2, 0.42, 0.64, 0.86]) g.fillRect(0, h * y, w, 3); for (const x of [0, 0.4, 0.99]) g.fillRect(w * x, 0, 3, h); }],
    planks: [330, 111, (g, w, h) => { ground(g, w, h, '#2e2c2a'); const r = dice(17); for (let x = 0; x < w; x += 30) (g.fillStyle = ['#3d3a36', '#4a443c', '#34363a', '#57503f'][Math.floor(4 * r())]), g.fillRect(x, h * 0.05, 27, h); }] },
  street: [['clear', 'b', 1.3, 3, 6, 'tree'], ['clear', 'N', 11.5, 3, 5, 'tree'], ['mulberry', 'N', 8.3, 2.2, 0.9], ['mulberry', 'N', 11.9, 2.2, 0.8], ...[1, 3.2, 5.4, 7.6].map((u) => ['bollard', 'W', u, 3.2]), ...[2, 4.5, 7, 10].map((u) => ['bollard', 'N', u, 2.5])],
  glows: [['b', 1.1, 1.2, 2.8, 2, 2.1, 2.1], ['c', 1, 1.2, 2.8, 2, 2.1, 2.1]],
};

const WHITE = 0xf4f3ec, PALE = 0xd0ccbd;
const grille = (g, w, h, x, y, a, b) => { g.save(), g.beginPath(), g.rect(x, y, a, b), g.clip(), (g.strokeStyle = 'rgba(206,204,192,.75)'), (g.lineWidth = 1.5), g.beginPath(); for (let k = -b; k < a; k += 11) g.moveTo(x + k, y), g.lineTo(x + k + b, y + b), g.moveTo(x + k + b, y), g.lineTo(x + k, y + b); g.stroke(), g.restore(); };
const closed = (g, w, h) => { fade(g, 0, 0, w, h, '#3d403c', '#1a1c1b'), (g.fillStyle = '#d8d6cc'); for (const [x, y] of [[0.62, 0.45], [0.7, 0.42], [0.78, 0.47], [0.66, 0.58], [0.76, 0.6]]) g.fillRect(w * x, h * y, w * 0.05, h * 0.1); grille(g, w, h, 0, 0, w, h), (g.fillStyle = '#a9a798'), g.fillRect(w * 0.33, 0, 5, h), g.fillRect(0, 0, w, 6), g.fillRect(0, h - 6, w, 6); };
const word = (g, w, h) => { ground(g, w, h, '#c9c6b9'); [...'ΦΑΡΜΑΚΕΙΟΝ'].forEach((c, k) => says(g, c, w * (0.06 + 0.098 * k), h * 0.54, h, 'didot', h * 0.74, '#23513f')); };
const cross = (g, x, y, r) => { (g.fillStyle = '#1c6a45'), g.fillRect(x - r, y - r / 3, 2 * r, (2 * r) / 3), g.fillRect(x - r / 3, y - r, (2 * r) / 3, 2 * r); };
const floors = [1, 2, 3, 4, 5].map((k) => 5.5 + 2.9 * (k - 1));
const chemist = {
  name: 'liosion-metaxa chemist', at: AT, seed: 24696, levels: 8, gf: 5.5, fh: 2.9, back: 0, first: 9, paint: WHITE, slab: [0.25, 0xd9d8d0], worn: 0,
  ring: [[21.5, -5.9, 1], [14.3, -3.4, 1], [12.2, -9.3, 1], [8.3, -7.9, 1], [5.5, -15.7, 2], [16.6, -19.6, 0]],
  frames: { B: { wall: 4 }, N: { wall: 0 }, S: { wall: 1 }, T: { wall: 2 }, W: { wall: 3 }, P: { wall: 1, from: [-8.25, 0], to: [6.26, 0] }, s: { wall: 3, from: [0.02, 0], to: [0.02, -4.1] } },
  storeys: { 0: [[7.62, 'blind']], 1: [[6.26, 'blind']], 2: [[4.14, 'blind']], 3: [[8.29, 'blind']], 4: [[11.8, 'blind', { tint: 0xd0bda6 }]] },
  plain: [['B', 0, null, -0.8, 5.5, 0, 0x685d57], ['N', 0, null, -0.8, 5.5, 0, 0x8b8a86], ['P', 0, null, -0.8, 5.5, 0, 0x3f403f], ['s', 0, null, -0.8, 5.5, 0, 0x4a4a48]],
  panes: [...floors.flatMap((y, k) => [['W', 0.35, 7.95, y + 0.35, y + 1.25, 0.05, BIG, OFFICE, 6, k + 1], ['W', 0.35, 7.95, y + 1.35, y + 2.45, 0.05, BIG, OFFICE, 6, k + 1]]), ['W', 0.6, 6.6, 20.4, 21, 0.05, BIG, OFFICE, 5, 6], ['W', 1.4, 5.4, 23.6, 25.1, 0.05, BIG, OFFICE, 4, 7],
    ...[...floors, 20, 22.9].map((y, k) => ['N', 0.8, 6.9, y, y + 2.85, 0.04, WINDOW, 0, 2, 1 + (k % 3)]), ['P', 1.3, 2.2, 0, 2.7, 0.05, DOOR], ['P', 6.95, 8, 0, 2.7, 0.05, SHOP, PHARMACY], ['N', 3.1, 4.1, 0, 2.8, 0.05, SHOP, PHARMACY], ['N', 4.8, 6.4, 0, 2.7, 0.05, DOOR]],
  boxes: [
    ['B', 0, 11.78, 5.5, 12.2, 0, 0.04, 0x685d57], ['W', -0.1, 8.29, 4.7, 5.55, 0, 0.55, 0xdad8ce], ['T', -0.5, 4.14, 4.7, 5.55, 0, 0.5, 0xdad8ce],
    ...floors.slice(1).map((y) => ['W', 0.3, 8, y - 0.42, y + 0.3, 0, 0.1, PALE]), ...[0.3, 1.57, 2.84, 4.11, 5.38, 6.65, 7.92].map((u) => ['W', u, u + 0.1, 5.6, 19.6, 0.05, 0.16, 0xe6e6e0]), ['W', 0, 0.3, 5.55, 25.7, 0, 0.2, 0xe8e7e0], ['W', 8.02, 8.3, 5.55, 25.7, 0, 0.2, 0xe8e7e0],
    ['W', 0, 0.55, -0.8, 4.7, -0.7, 0, 0xc9c4b8], ['W', 7.4, 8.05, -0.8, 4.7, -0.7, 0, 0xc9c4b8],
    ['P', 8.2, 8.9, -0.8, 4.4, 0, 0.12, 0xc0bcb0], ['P', 14.2, 14.5, -0.8, 5.5, 0, 0.12, 0x9c9d9c], ['N', 0, 0.25, -0.8, 5.5, 0, 0.12, 0x9c9d9c], ['N', 4.3, 4.7, -0.8, 4.4, 0, 0.12, 0xb2aea4], ['N', 6.6, 7.6, -0.8, 4.4, 0, 0.1, 0xb2aea4],
    ['P', 8.4, 14.5, 4.55, 4.75, 0, 0.12, 0x8c3b38], ['N', 1.6, 7.6, 4.8, 5.55, 0, 1, 0xdad8ce], ['N', 4.75, 6.4, 3.1, 4.1, 0.5, 0.75, 0xd9dad4], ['N', 5.5, 5.6, 3.3, 3.5, 0, 0.5, 0x8a8a86], ['N', 5.4, 6.2, 8.5, 9.1, 0.05, 0.45, 0xe1e0da], ['N', 5.4, 6.2, 14.3, 14.9, 0.05, 0.45, 0xe1e0da],
  ],
  floors: [['T', [[-0.2, 0], [4.14, 0], [4.14, -8.29], [-0.2, -8.29]], 4.69, false, 0xb9b6ab]],
  cloths: [['P', 8.6, 14.3, 4.55, 1.1, 0.35, 0xb4b0a6, 0.13]],
  boards: [['B', 3.4, 10.9, 3.2, 7.4, 0.12, 'taxis', 0.2], ['P', 3.2, 13.2, 3.3, 4, 0.1, 'word', 0.15], ['P', 2.5, 6.8, 0.1, 3.1, 0.05, 'closed', 0.1], ['P', 9.2, 12.9, 0.1, 3.1, 0.06, 'blue', 0.15], ['P', 13, 14.1, 0.1, 3.2, 0.06, 'brown', 0.1], ['s', 0.8, 3.95, 3.2, 4.1, 0.05, 'small', 0.1], ['s', 0.8, 3.95, 0.1, 3, 0.05, 'grey'],
    ['N', 0.35, 4.2, 3.3, 4, 0.1, 'half', 0.15], ['N', 0.4, 2.95, 0.1, 3, 0.05, 'closed', 0.1], ['N', 4.77, 6.38, 3.12, 4.08, 0.77, 'cross', 1]],
  // the board of the taxi office carries a surname and telephones: here strokes stand for them
  pictures: { taxis: [560, 314, (g, w, h) => {
    ground(g, w, h, '#4d5056'), (g.fillStyle = '#e9b92f'), g.beginPath(), g.moveTo(0, 0), g.lineTo(w * 0.72, 0), g.lineTo(0, h * 0.94), g.fill();
    for (let k = 0; k < 40; k++) for (const q of [0, 1]) (g.fillStyle = (k + q) % 2 ? '#1d1e20' : '#e9b92f'), g.fillRect(w * 0.72 * (1 - k / 40) + 9 * q, h * 0.94 * (k / 40), 9, 8);
    g.save(), g.translate(w * 0.2, h * 0.32), g.rotate(-0.45), says(g, 'ταξί', -w * 0.03, -h * 0.13, w * 0.2, 'brush', h * 0.12, '#55585c'), (g.strokeStyle = '#3a3d42'), (g.lineWidth = 5), g.beginPath(), g.moveTo(-w * 0.15, h * 0.05); for (let k = 1; k < 15; k++) g.lineTo(w * (-0.15 + 0.022 * k), h * (k % 2 ? -0.06 : 0.05)); g.stroke(), g.restore();
    ['Αγορές', 'Πωλήσεις', 'Ανταλλαγές', 'Διαχείριση ταξί'].forEach((t, k) => says(g, t, w * 0.76, h * (0.24 + 0.16 * k), w * 0.42, 'plain', h * 0.1, '#f1f0ea'));
    (g.fillStyle = '#c9c9c4'); for (let k = 0; k < 22; k++) g.fillRect(w * (0.12 + 0.038 * k), h * 0.93, w * 0.026, 5);
  }], word: [700, 50, word], closed: [300, 210, closed], half: [300, 55, (g, w, h) => { ground(g, w, h, '#b9b6ab'), says(g, 'ΦΑΡΜΑΚΕΙΟΝ', w / 2, h * 0.54, w * 0.94, 'didot', h * 0.7, '#4b5a58'); }],
    blue: [260, 211, (g, w, h) => { fade(g, 0, 0, w, h, '#4d9ac4', '#1e3f8c'), says(g, 'MÖLLER’S', w * 0.5, h * 0.11, w * 0.6, 'slab', h * 0.1, '#e9d98a'), (g.fillStyle = '#2a2e30'), g.fillRect(w * 0.06, h * 0.2, w * 0.86, h * 0.6), grille(g, w, h, w * 0.06, h * 0.2, w * 0.86, h * 0.6), (g.fillStyle = '#d8c23a'), g.fillRect(w * 0.03, h * 0.86, w * 0.1, h * 0.09); }],
    brown: [90, 250, (g, w, h) => { ground(g, w, h, '#5a2a2c'), (g.fillStyle = '#7fa552'), g.beginPath(), g.ellipse(w * 0.55, h * 0.4, w * 0.3, h * 0.05, -0.4, 0, 7), g.fill(), (g.fillStyle = '#d3b53a'), g.fillRect(w * 0.05, h * 0.84, w * 0.7, h * 0.12), (g.fillStyle = 'rgba(255,255,255,.5)'); for (let k = 0; k < 7; k++) g.fillRect(w * 0.15, h * (0.07 + 0.03 * k), w * 0.65, 2); }],
    small: plate(300, 76, '#b7b4a8', [['ΦΑΡΜΑΚΕΙΟ', 0.5, 'didot', 44, '#2c3a36']]), grey: [220, 178, tag(77, '#3f4042', '#8d9096', '#17181a', 3)], cross: [150, 90, (g, w, h) => { ground(g, w, h, '#d9ddd5'), says(g, 'ΦΑΡΜΑΚΕΙΟ', w / 2, h * 0.14, w * 0.9, 'plain', 13, '#2b4a3d'), cross(g, w / 2, h * 0.6, h * 0.31); }] },
  street: [['clear', 'W', 4, 4, 6, 'tree'], ['clear', 'N', 2, 3, 4, 'tree'], ['clear', 'W', -3.4, 5.5, 2, 'tree'], ['clear', 'W', 13.2, 1.4, 2.5, 'tree'], ['mulberry', 'W', 0.95, 2, 0.8], ['mulberry', 'N', 9, 2.6], ...[1.5, 4, 6.5].map((u) => ['bollard', 'N', u, 3])],
  glows: [['P', 7.5, 1.4, 3.4, 1.5, 1.7, 1.5], ['N', 5.5, 1.3, 2.6, 1, 2.2, 1.3]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '14_20': { 25335: balasca, 26511: dover, 30291: bend, 24696: chemist } };
