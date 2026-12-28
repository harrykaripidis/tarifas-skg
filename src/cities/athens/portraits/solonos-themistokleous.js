// Σόλωνος with Θεμιστοκλέους. Measured on Mapillary 290774916568750, 953883255260343, 348524337250935, 5078241692268832, 689633025392680, 903887150303815, 1111581859590068, 463990588691398, 1333054117182075, 363140189094381 and 318387247016112 (November 2021 to April 2022).
// The places of these photos are off by some metres, so widths are fitted to the walls of the map and heights to the storeys.
import { BIG, CLOTHES, DOOR, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [-174, -1090];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** Graffiti that nobody can read: loops one after another, as letters would stand. */
const scrawl = (g, x, y, w, h, col, seed, thick = 3) => {
  // small seeds begin alike: without this every tag would open with the same letter
  const r = dice(seed * 7919 + 104729); for (let k = 0; k < 5; k++) r();
  const n = Math.max(3, Math.round(w / (h * 0.62))), a = w / n;
  (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = g.lineJoin = 'round'), g.beginPath();
  for (let k = 0; k < n; k++) {
    const p = x + a * k, X = (f) => p + a * f, Y = (f) => y + h * f, kind = Math.floor(r() * 6), s = r() * 0.25;
    if (kind === 0) g.moveTo(X(0.1), Y(1)), g.lineTo(X(0.3 + s), Y(0)), g.lineTo(X(0.6), Y(0.9)), g.lineTo(X(1.1), Y(s));
    else if (kind === 1) g.moveTo(X(0.95), Y(0.5)), g.ellipse(X(0.5), Y(0.5), a * 0.45, h * (0.3 + s), 0.3, 0, 6), g.moveTo(X(0.4), Y(0.3)), g.lineTo(X(0.7), Y(0.7));
    else if (kind === 2) g.moveTo(X(0.9), Y(s)), g.bezierCurveTo(X(-0.4), Y(-0.1), X(1.5), Y(0.8), X(0.1), Y(0.95));
    else if (kind === 3) g.moveTo(X(0.2), Y(s)), g.lineTo(X(0.15), Y(1.05)), g.moveTo(X(0), Y(0.55)), g.lineTo(X(1), Y(0.1 + s)), g.moveTo(X(0.4), Y(0.45)), g.lineTo(X(1), Y(1));
    else if (kind === 4) g.moveTo(X(0), Y(0.1)), g.quadraticCurveTo(X(0.4), Y(1.5), X(0.8), Y(s)), g.lineTo(X(1), Y(0.9));
    else g.moveTo(X(0.05), Y(0.15 + s)), g.lineTo(X(1), Y(0.05)), g.lineTo(X(0.3), Y(0.6)), g.lineTo(X(0.95), Y(0.55)), g.lineTo(X(0.2), Y(1));
  }
  g.stroke();
};
const slats = (g, x, y, w, h, col, dark) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let k = 2; k < h; k += 6) g.fillRect(x, y + k, w, 2); };
const net = (g, x, y, w, h, col = 'rgba(150,145,135,.55)') => {
  g.save(), g.beginPath(), g.rect(x, y, w, h), g.clip(), (g.strokeStyle = col), (g.lineWidth = 1.2), g.beginPath();
  for (let k = -h; k < w; k += 9) g.moveTo(x + k, y), g.lineTo(x + k + h, y + h), g.moveTo(x + k + h, y), g.lineTo(x + k, y + h);
  g.stroke(), g.restore();
};
const tagged = (col, dark, tags) => (g, w, h) => { slats(g, 0, 0, w, h, col, dark); tags.forEach(([x, y, a, b, c, t], k) => scrawl(g, w * x, h * y, w * a, h * b, c, 31 + 7 * k, t)); };
const shirt = (g, x, y, s, col) => { (g.fillStyle = col), g.beginPath(); for (const [a, b] of [[-0.25, -0.5], [0.25, -0.5], [0.6, -0.2], [0.42, 0.02], [0.3, -0.08], [0.3, 0.5], [-0.3, 0.5], [-0.3, -0.08], [-0.42, 0.02], [-0.6, -0.2]]) g.lineTo(x + a * s, y + b * s); g.fill(), (g.fillStyle = 'rgba(20,20,20,.5)'), g.fillRect(x - s * 0.15, y - s * 0.12, s * 0.3, s * 0.22); };
const TEES = ['#5d8fb0', '#7fb548', '#d9683a', '#d8c53c'];
const tees = (g, x, h, s) => TEES.forEach((c, k) => shirt(g, x, h * (0.2 + 0.2 * k), s, c));

const shutters = (col) => (g, w, h) => { ground(g, w, h, '#d9d2c0'); for (const x of [0.08, 0.53]) { (g.fillStyle = col), g.fillRect(w * x, h * 0.05, w * 0.39, h * 0.93), (g.fillStyle = 'rgba(0,0,0,.28)'); for (let y = h * 0.09; y < h * 0.94; y += 5) if (Math.abs(y - h * 0.5) > 5) g.fillRect(w * (x + 0.05), y, w * 0.29, 2); } };
const rolled = (g, w, h) => { ground(g, w, h, '#b9ab94'), slats(g, 4, 4, w - 8, h - 8, '#5d4a3e', '#43352c'); };
const aircon = (g, w, h) => { ground(g, w, h, '#cfccc2'), (g.fillStyle = '#4b4b48'), g.beginPath(), g.arc(w * 0.38, h * 0.5, h * 0.38, 0, 7), g.fill(), (g.strokeStyle = '#9a9890'), (g.lineWidth = 2), g.beginPath(), g.arc(w * 0.38, h * 0.5, h * 0.22, 0, 7), g.stroke(); };
const balusters = (g, w, h) => { ground(g, w, h, '#a89a84'), (g.fillStyle = '#4a4238'); for (let k = 0; k < 14; k++) g.beginPath(), g.ellipse((w * (k + 0.5)) / 14, h * 0.52, w * 0.022, h * 0.3, 0, 0, 7), g.fill(); };
const ac = (f, u, y, o = 0) => [[f, u, u + 0.85, y, y + 0.6, o, o + 0.35, 0xcfccc2], [f, u + 0.02, u + 0.83, y + 0.02, y + 0.58, o + 0.38, 'aircon']];

// ---- the pharmacy: a house of 1900 with a low storey on top, at the corner only
const PEACH = 0xd9ae90, STUCCO = 0xe0d5a4, TRIM = 0xdfd6c4, TILE = 0x9c5a45;
const letters = (g, w, h) => { ground(g, w, h, '#a9a9a4'), (g.strokeStyle = '#6b6b68'), (g.lineWidth = 4), g.strokeRect(2, 2, w - 4, h - 4); [...'ΦΑΡΜΑΚΕΙΟΝ'].forEach((c, k) => says(g, c, w * (0.065 + 0.0965 * k), h * 0.54, w * 0.09, 'slab', h * 0.72, '#33363b')); };
const chemist = (g, w, h) => {
  ground(g, w, h, '#1c211f'), (g.fillStyle = '#2f7a55'), g.fillRect(0, h * 0.1, w * 0.05, h * 0.8), (g.fillStyle = '#d9d6c8'), g.fillRect(w * 0.1, h * 0.22, w * 0.42, h * 0.56);
  (g.fillStyle = '#8fae52'), g.beginPath(), g.ellipse(w * 0.27, h * 0.42, w * 0.13, h * 0.09, 0.4, 0, 7), g.fill(), (g.fillStyle = '#c58a3c'), g.fillRect(w * 0.4, h * 0.5, w * 0.11, h * 0.22);
  (g.fillStyle = '#e4e2da'), g.fillRect(w * 0.66, h * 0.22, w * 0.12, h * 0.16), g.fillRect(w * 0.66, h * 0.44, w * 0.12, h * 0.16), (g.fillStyle = '#b13a36'), g.beginPath(), g.arc(w * 0.88, h * 0.4, w * 0.045, 0, 7), g.fill();
  (g.fillStyle = '#3f403d'); for (const x of [0, 0.56, 0.62, 0.975]) g.fillRect(w * x, 0, w * 0.025, h); g.fillRect(0, h * 0.13, w, 4), g.fillRect(0, h * 0.94, w, h * 0.06), net(g, 0, 0, w, h);
};
const drawers = (g, w, h) => { ground(g, w, h, '#23211f'), (g.fillStyle = '#b9b2a4'), g.fillRect(w * 0.06, h * 0.48, w * 0.88, h * 0.42); for (const x of [0.1, 0.39, 0.68]) (g.fillStyle = '#a8434a'), g.fillRect(w * x, h * 0.26, w * 0.22, h * 0.24), (g.fillStyle = '#4c4a46'), g.fillRect(w * (x + 0.06), h * 0.64, w * 0.1, h * 0.05); (g.fillStyle = '#8a8478'), g.fillRect(w * 0.49, 0, 5, h), net(g, 0, 0, w, h); };
const window2 = (g, w, h) => { ground(g, w, h, '#24272a'), (g.fillStyle = '#d6d3ca'), g.fillRect(w * 0.06, h * 0.2, w * 0.24, h * 0.72), (g.fillStyle = '#b8323a'), g.fillRect(w * 0.1, h * 0.24, w * 0.16, h * 0.16), g.beginPath(), g.arc(w * 0.17, h * 0.8, w * 0.07, 0, 7), g.fill(), (g.fillStyle = '#4d92b3'), g.fillRect(w * 0.4, h * 0.3, w * 0.07, h * 0.3), (g.fillStyle = '#17181a'), g.fillRect(w * 0.68, h * 0.24, w * 0.2, h * 0.28), (g.fillStyle = '#d9d7cf'), g.fillRect(w * 0.6, h * 0.6, w * 0.34, h * 0.3), (g.fillStyle = '#4b4b48'), g.fillRect(w * 0.33, 0, 5, h), g.fillRect(w * 0.55, 0, 5, h), g.fillRect(0, h * 0.13, w, 4), net(g, 0, 0, w, h); };
const mark = (g, x, y, s) => { (g.fillStyle = '#c22d86'), g.beginPath(), g.moveTo(x, y - s), g.lineTo(x + s, y + s * 0.8), g.lineTo(x - s, y + s * 0.8), g.fill(); };
const fileas = (g, w, h) => { ground(g, w, h, '#3b3a3d'), mark(g, w * 0.14, h * 0.5, h * 0.3), says(g, 'F.I.L.E.A.S.', w * 0.6, h * 0.42, w * 0.6, 'plain', h * 0.42, '#d8d6d2'), (g.fillStyle = '#a5a3a0'), g.fillRect(w * 0.34, h * 0.72, w * 0.52, h * 0.07); };
const board = (g, w, h) => { ground(g, w, h, '#35343a'), mark(g, w * 0.24, h * 0.36, w * 0.14), says(g, 'F.I.L.E.A.S.', w * 0.46, h * 0.68, w * 0.76, 'plain', h * 0.1, '#dedcd8'), (g.fillStyle = '#a7a5a2'); for (const y of [0.22, 0.3, 0.38, 0.46, 0.8, 0.87]) g.fillRect(w * 0.42, h * y, w * 0.48, 2); };
const upright = (g, w, h) => { ground(g, w, h, '#1f8a55'); [...'ΦΑΡΜΑΚΕΙΟΝ'].forEach((c, k) => says(g, c, w / 2, h * (0.07 + 0.095 * k), w * 0.8, 'plain', h * 0.085, '#e4efe6')); };
const golden = (g, w, h) => { slats(g, 0, 0, w, h, '#2c5660', '#1f424b'), scrawl(g, w * 0.05, h * 0.14, w * 0.9, h * 0.3, '#17120c', 5, 16), scrawl(g, w * 0.05, h * 0.14, w * 0.9, h * 0.3, '#c08d34', 5, 9), scrawl(g, w * 0.05, h * 0.55, w * 0.9, h * 0.3, '#17120c', 9, 16), scrawl(g, w * 0.05, h * 0.55, w * 0.9, h * 0.3, '#c9a24a', 9, 9); };

const bills = (g, w, h) => { ground(g, w, h, '#d3cab8'); const r = dice(918273); for (let k = 0; k < 9; k++) (g.fillStyle = ['#ece8de', '#b5494a', '#2e2d30', '#9fb79a', '#e2dccd'][k % 5]), g.fillRect(w * 0.5 * r(), h * r(), w * (0.3 + 0.3 * r()), h * 0.09); scrawl(g, 2, h * 0.08, w * 0.9, h * 0.1, '#2a2a2c', 3, 2), scrawl(g, 2, h * 0.5, w * 0.9, h * 0.1, '#a33d48', 4, 2), scrawl(g, 2, h * 0.78, w * 0.9, h * 0.1, '#2a2a2c', 6, 2); };
const pil = (f, u0, u1) => [[f, u0, u1, -0.8, 5, 0, 0.12, TRIM], [f, u0 - 0.06, u1 + 0.06, 4.55, 4.8, 0, 0.2, TRIM]];
const sill = (f, u0, u1) => [[f, u0 - 0.2, u1 + 0.2, 6.15, 6.35, 0, 0.16, TRIM], [f, u0 - 0.2, u1 + 0.2, 8.72, 8.95, 0, 0.2, TRIM]];
const pharmacy = {
  name: 'solonos-themistokleous pharmacy', at: AT, seed: 9504, levels: 2, gf: 5.4, fh: 4.4, back: 0, first: 9, sun: true, paint: STUCCO, slab: [0.2, TRIM],
  ring: [[8.4, 9.8, 1], [3.6, 2.2, 1], [14.9, -4.5, 0], [19.8, 2.8, 0]],
  frames: { T: { wall: 0 }, S: { wall: 1 } },
  panes: [],
  storeys: { 0: [[8.99, 'blind']], 1: [[13.14, 'blind']] },
  plain: [['T', 0, null, -0.8, 5.4, 0, STUCCO, 0.45], ['S', 0, null, -0.8, 5.4, 0, STUCCO, 0.55]],
  boxes: [
    ...pil('S', 0, 0.45), ...pil('S', 4.85, 5.6), ...pil('S', 7.45, 7.85), ...pil('S', 9.55, 10.1), ...pil('S', 12.66, 13.1), ...pil('T', 0, 0.6), ...pil('T', 1.95, 2.6), ...pil('T', 8.55, 8.97),
    ['S', 5.6, 12.66, 4.9, 5.2, 0, 0.1, PEACH], ['S', 0.45, 4.85, 4.9, 5.2, 0, 0.1, PEACH], ['T', 0.6, 8.55, 4.9, 5.2, 0, 0.1, PEACH],
    ['S', -0.02, 13.3, 5.2, 5.5, 0, 0.3, TRIM], ['T', -0.26, 8.97, 5.21, 5.49, 0, 0.29, TRIM],
    ['S', 11.9, 13.1, 5.5, 9.2, 0, 0.07, PEACH], ['S', 9.7, 10.4, 5.5, 9.2, 0, 0.07, PEACH], ['S', 4.9, 5.5, 5.5, 9.2, 0, 0.07, PEACH], ['T', 0, 0.8, 5.5, 9.2, 0, 0.07, PEACH], ['T', 5, 5.5, 5.5, 9.2, 0, 0.07, PEACH], ['T', 8.4, 8.97, 5.5, 9.2, 0, 0.07, PEACH],
    ['S', -0.02, 13.45, 9.3, 9.8, 0, 0.42, TRIM], ['T', -0.4, 8.97, 9.31, 9.79, 0, 0.41, TRIM],
    ...Array.from({ length: 21 }, (_, k) => ['S', 0.2 + 0.62 * k, 0.4 + 0.62 * k, 9.1, 9.3, 0, 0.34, TRIM]), ...Array.from({ length: 14 }, (_, k) => ['T', 0.2 + 0.62 * k, 0.4 + 0.62 * k, 9.1, 9.3, 0, 0.34, TRIM]),
    ['T', 0, 8.97, 9.8, 12.1, -3.7, 0, 0xe4dcc4], ['T', -0.35, 9, 12.1, 12.28, -3.95, 0.4, TILE],
    ['S', 5.1, 10.2, 6, 6.2, 0, 1, TRIM], ['S', 5.6, 5.85, 5.5, 6, 0, 0.7, TRIM], ['S', 9.45, 9.7, 5.5, 6, 0, 0.7, TRIM], ['T', 5.7, 8.6, 6, 6.2, 0, 0.95, TRIM], ['T', 5.95, 6.2, 5.5, 6, 0, 0.7, TRIM], ['T', 8.1, 8.35, 5.5, 6, 0, 0.7, TRIM],
    ...sill('S', 1.7, 2.8), ...sill('S', 10.75, 11.75), ...sill('T', 1.2, 2.2), ...sill('T', 3.4, 4.4), ['S', 6.9, 8.3, 8.85, 9.05, 0, 0.2, TRIM], ['T', 6.4, 7.7, 8.85, 9.05, 0, 0.2, TRIM],
    ac('S', 6.15, 4.05)[0],
  ],
  rails: [['S', 5.12, 10.18, 6.2, 0.95, 0.94, 'ornate', 0x24272b], ['T', 5.72, 8.58, 6.2, 0.95, 0.89, 'ornate', 0x24272b]],
  boards: [
    ['S', 5.3, 12.95, 3.32, 3.95, 0.3, 'sign', 0.12], ['T', 0.05, 4.8, 3.32, 3.9, 0.3, 'sign', 0.12], ['S', 12.72, 13.06, 1.1, 2.75, 0.15, 'upright', 0.1],
    ['S', 5.68, 7.4, 0, 2.95, 0.05, 'grey'], ['S', 7.9, 9.5, 0, 2.95, 0.05, 'drawers'], ['S', 10.15, 12.6, 0.15, 2.95, 0.05, 'chemist', 0.05], ['T', 0.66, 1.9, 0.1, 2.95, 0.05, 'narrow', 0.05], ['T', 2.65, 4.6, 0.1, 2.95, 0.05, 'window2', 0.05],
    ['T', 4.7, 5.65, 0.7, 2, 0.08, 'board'], ['T', 5.6, 8.5, 3.1, 3.65, 0.3, 'fileas'], ['T', 5.78, 8.45, 0, 3.05, 0.05, 'silver'],
    ['S', 0.5, 4.8, 3.3, 4.7, 0.05, 'teal'], ['S', 0.5, 4.8, 2.85, 3.2, 0.14, 'strip'], ['S', 0.5, 4.8, 0, 2.8, 0.05, 'golden'],
    ac('S', 6.15, 4.05)[1], ['S', 5, 5.45, 0.5, 2.5, 0.14, 'bills'], ['S', 7.48, 7.82, 0.6, 2.6, 0.14, 'bills'], ['S', 9.65, 10, 0.4, 2.7, 0.14, 'bills'], ['S', 0.05, 0.4, 0.4, 2.4, 0.14, 'bills'], ['S', 12.72, 13.06, 0, 1.05, 0.14, 'bills'],
    ...[['S', 1.7, 2.8], ['S', 10.75, 11.75]].map(([f, a, b]) => [f, a, b, 6.35, 8.72, 0.05, 'blue']), ['S', 7, 8.2, 6.2, 8.85, 0.05, 'blue'], ['T', 1.2, 2.2, 6.35, 8.72, 0.05, 'green'], ['T', 3.4, 4.4, 6.35, 8.72, 0.05, 'green'], ['T', 6.5, 7.6, 6.2, 8.85, 0.05, 'green'],
    ...[1.2, 4, 6.7].map((u) => ['T', u, u + 0.95, 10.35, 11.7, 0.05, 'green']), ['S', 10.8, 11.6, 10.35, 11.7, 0.05, 'blue'],
  ],
  pictures: {
    sign: [700, 60, letters], upright: [36, 170, upright], grey: tag(130, 220, '#6d7474', '#565d5e', [[0.1, 0.12, 0.8, 0.16, '#b5404e', 4], [0.08, 0.42, 0.85, 0.45, '#3f7794', 11]]), drawers: [120, 220, drawers], chemist: [230, 260, chemist], narrow: [100, 230, window2], window2: [170, 250, window2],
    board: [110, 150, board], bills: [50, 250, bills], fileas: [290, 56, fileas], silver: tag(200, 225, '#a5a5a1', '#7f7f7c', [[0.1, 0.42, 0.8, 0.4, '#25262a', 5]]), teal: tag(160, 60, '#3d7f7d', '#2f6766', []), strip: [160, 14, (g, w, h) => { ground(g, w, h, '#c3a13e'), (g.fillStyle = '#6a5426'), g.fillRect(w * 0.1, h * 0.35, w * 0.8, 4); }],
    golden: [280, 180, golden], blue: [60, 130, shutters('#53687a')], green: [60, 130, shutters('#7f9f86')], aircon: [54, 38, aircon],
  },
  street: [2, 4, 6, 8].map((u) => ['bollard', 'T', u, 1.35]),
};
function tag(w, h, col, dark, tags) { return [w, h, tagged(col, dark, tags)]; }

// ---- the orange corner: between the wars, stone balconies, posters in dead shops
const SAND = 0xb9a78c, RUST = 0xc9723a, WINE = 0x5b2426, GREY = 0x8c9092;
const orange = (seed) => (g, w, h) => { ground(g, w, h, '#c8713a'), (g.fillStyle = 'rgba(120,60,25,.35)'), g.beginPath(), g.ellipse(w * 0.25, h * 0.35, w * 0.12, h * 0.25, 0, 0, 7), g.fill(), scrawl(g, w * 0.04, h * 0.3, w * 0.36, h * 0.55, '#6e2f1c', seed, 3), scrawl(g, w * 0.5, h * 0.45, w * 0.4, h * 0.3, '#7c3a22', seed + 4, 2); };
const wine = (seed) => (g, w, h) => { ground(g, w, h, '#57282a'), scrawl(g, w * 0.03, h * 0.2, w * 0.4, h * 0.6, '#d5cfc6', seed, 3), scrawl(g, w * 0.55, h * 0.2, w * 0.4, h * 0.6, '#d5cfc6', seed + 9, 3); };
const posters = (hub) => (g, w, h) => {
  ground(g, w, h, '#2a2322'), (g.fillStyle = '#c9c838'), g.fillRect(w * 0.05, h * 0.12, w * 0.42, h * 0.76), g.fillRect(w * 0.53, h * 0.12, w * 0.42, h * 0.76); const r = dice(hub ? 3 : 8);
  for (let k = 0; k < 14; k++) (g.fillStyle = ['#8a5f8f', '#4c7f94', '#b2584a'][k % 3]), g.fillRect(w * (0.08 + 0.2 * (k % 2)), h * (0.18 + 0.095 * (k >> 1)), w * 0.16, h * 0.035);
  if (hub) says(g, 'HUBSPOT', w * 0.78, h * 0.2, w * 0.28, 'plain', h * 0.07, '#26241c'); (g.fillStyle = '#77772a'); for (let k = 0; k < 6; k++) g.fillRect(w * 0.57, h * (0.3 + 0.05 * k), w * (0.14 + 0.18 * r()), 2);
  (g.fillStyle = '#2b2526'), g.beginPath(), g.moveTo(w * 0.53, h * 0.8), g.lineTo(w * 0.8, h * 0.62), g.lineTo(w * 0.95, h * 0.7), g.lineTo(w * 0.95, h * 0.88), g.lineTo(w * 0.53, h * 0.88), g.fill(), (g.fillStyle = '#4e2022'), g.fillRect(w * 0.485, 0, w * 0.03, h), net(g, 0, 0, w, h);
};
const film = (g, w, h) => { ground(g, w, h, '#241d1c'), (g.fillStyle = '#d6d2c8'), g.fillRect(w * 0.05, h * 0.16, w * 0.5, h * 0.34), says(g, 'HUBSPOT', w * 0.3, h * 0.24, w * 0.3, 'plain', h * 0.07, '#26241c'), (g.fillStyle = '#c9c838'), g.fillRect(w * 0.12, h * 0.34, w * 0.36, h * 0.58), (g.fillStyle = '#80802c'); for (let k = 0; k < 6; k++) g.fillRect(w * 0.17, h * (0.42 + 0.07 * k), w * 0.26, 3); (g.fillStyle = '#3a1d17'), g.fillRect(w * 0.64, h * 0.14, w * 0.3, h * 0.72); const q = dice(77777); for (let k = 0; k < 26; k++) (g.fillStyle = ['rgba(205,110,45,.5)', 'rgba(230,175,90,.4)', 'rgba(110,45,30,.6)', 'rgba(25,15,15,.6)'][k % 4]), g.beginPath(), g.ellipse(w * (0.68 + 0.22 * q()), h * (0.22 + 0.5 * q()), w * 0.035, h * 0.06, q() * 3, 0, 7), g.fill(); (g.fillStyle = '#d9c9a8'), g.fillRect(w * 0.68, h * 0.77, w * 0.22, h * 0.03), (g.fillStyle = '#4e2022'), g.fillRect(w * 0.58, 0, w * 0.03, h), net(g, 0, 0, w, h); };
const peeled = (g, w, h) => { ground(g, w, h, '#b5aa9a'); const r = dice(12); for (let k = 0; k < 40; k++) (g.fillStyle = ['#d8d2c6', '#7f766b', '#94473c', '#e4e0d8', '#4e4a46'][k % 5]), g.fillRect(w * r() * 0.8, h * r(), w * (0.2 + 0.3 * r()), h * 0.04); };
const proto = (g, w, h) => { ground(g, w, h, '#cfccba'), says(g, 'Πρωτότυπον', w / 2, h * 0.5, w * 0.76, 'slab', h * 0.46, '#4b4c45', 500), (g.fillStyle = '#77776c'), g.fillRect(w * 0.2, h * 0.16, w * 0.6, 3), g.fillRect(w * 0.24, h * 0.84, w * 0.52, 3); };
const door = (g, w, h) => { ground(g, w, h, '#4a2230'), (g.fillStyle = '#2f1720'), g.fillRect(w * 0.1, h * 0.06, w * 0.36, h * 0.88), g.fillRect(w * 0.54, h * 0.06, w * 0.36, h * 0.88), scrawl(g, w * 0.14, h * 0.12, w * 0.7, h * 0.18, '#cfc7c2', 6, 3), scrawl(g, w * 0.14, h * 0.45, w * 0.7, h * 0.2, '#a9707c', 16, 3); };
const press = (g, w, h) => { ground(g, w, h, '#33383a'), (g.fillStyle = '#4b5356'), g.fillRect(w * 0.08, h * 0.2, w * 0.84, h * 0.72), (g.fillStyle = '#b6ac58'), g.fillRect(w * 0.52, h * 0.5, w * 0.36, h * 0.4), (g.fillStyle = '#1f2426'), g.fillRect(w * 0.47, 0, 5, h), net(g, 0, 0, w, h); };
const balcony = (f, u0, u1, y, o = 1) => [[[f, u0, u1, y - 0.24, y, 0, o + 0.05, 0xb3a48b], [f, u0, u1, y, y + 0.9, o - 0.12, o, 0xa89a84], [f, u0, u0 + 0.12, y, y + 0.9, 0, o - 0.12, 0xa89a84], [f, u1 - 0.12, u1, y, y + 0.9, 0, o - 0.12, 0xa89a84]], [f, u0 + 0.05, u1 - 0.05, y + 0.05, y + 0.85, o + 0.03, 'balusters']];
const stone = [4.7, 8.1].flatMap((y) => [balcony('S', 0.1, 4.9, y), balcony('T', 14.6, 17.4, y), balcony('T', 8.4, 10.5, y, 0.75), balcony('T', 0.9, 3.7, y)]);
const corner = {
  name: 'solonos-themistokleous orange', at: AT, seed: 13172, levels: 4, gf: 4.7, fh: 3.4, back: 1, first: 9, sun: true, paint: SAND, slab: [0.2, 0xb3a48b], worn: 0.55,
  ring: [[-21.6, 11.7, 0], [-27.5, 2.1, 2], [-21.8, -1.5, 2], [-23.2, -3.6, 0], [-14.9, -9.2, 1], [-6.9, 2.2, 1]],
  frames: { S: { wall: 4 }, T: { wall: 5 } },
  panes: [],
  storeys: { 4: [[13.93, 'blind']], 5: [[17.5, 'blind']] },
  plain: [['S', 0, 8.9, -0.8, 4.7, 0, WINE], ['S', 8.9, null, -0.8, 4.7, 0, SAND, 0.7], ['T', 0, 7.8, -0.8, 4.7, 0, GREY, 0.6], ['T', 7.8, 11, -0.8, 4.7, 0, 0x7d6c68, 0.7], ['T', 11, null, -0.8, 4.7, 0, WINE]],
  boxes: [
    ...stone.flatMap((b) => b[0]),
    ['S', 0, 8.8, 3.25, 4.4, 0, 0.16, RUST], ['T', 11.1, 17.6, 3.25, 4.4, 0, 0.16, RUST], ['S', 0, 8.8, 2.8, 3.2, 0, 0.2, WINE], ['T', 11.1, 17.65, 2.8, 3.2, 0, 0.2, WINE], ['T', 8, 10.9, 3.1, 3.3, 0, 0.7, 0xa88f88],
    ['S', 6.3, 9, 4.75, 11.4, 0, 0.45, SAND], ['T', 11.4, 14.1, 4.75, 11.4, 0, 0.45, SAND], ['T', 4.6, 7.6, 4.75, 11.4, 0, 0.45, SAND],
    ['S', -0.5, 13.9, 11.45, 11.7, 0, 0.75, 0xa3937b], ['T', 0, 17.9, 11.46, 11.69, 0, 0.74, 0xa3937b],
    ac('S', 3.5, 10.2)[0], ac('T', 10.6, 6.6)[0],
  ],
  boards: [
    ...stone.map((b) => b[1]), ac('S', 3.5, 10.2)[1], ac('T', 10.6, 6.6)[1],
    ['S', 0.5, 8.75, 3.3, 4.35, 0.19, 'orangeT'], ['T', 11.15, 17.3, 3.3, 4.35, 0.19, 'orangeS'], ['S', 0.5, 8.75, 2.82, 3.18, 0.23, 'wineT'], ['T', 11.15, 17.3, 2.82, 3.18, 0.23, 'wineS'],
    ['S', 0.8, 4.2, 0.2, 2.75, 0.05, 'hub'], ['S', 4.9, 8.2, 0.2, 2.75, 0.05, 'film'], ['S', 0.08, 0.72, 0, 2.7, 0.05, 'peeled'], ['S', 4.25, 4.85, 0, 2.75, 0.08, 'peeled'], ['S', 9.3, 13.4, 0, 3, 0.05, 'dirty'],
    ['T', 11.3, 13.7, 0.2, 2.75, 0.05, 'plainhub'], ['T', 13.75, 14.25, 0, 2.75, 0.08, 'peeled'], ['T', 14.3, 16.9, 0.2, 2.75, 0.05, 'film'], ['T', 16.95, 17.42, 0, 2.7, 0.05, 'peeled'],
    ['T', 8.1, 10.85, 3.35, 4.45, 0.06, 'big'], ['T', 8.7, 10.2, 0, 3.05, 0.05, 'door'], ['T', 2.3, 7.1, 3.35, 4.4, 0.12, 'proto'], ['T', 1.6, 3.9, 0.2, 2.9, 0.05, 'press'], ['T', 4.8, 7.4, 0, 2.9, 0.05, 'dark'],
    ...[4.7, 8.1].flatMap((y) => [['S', 1.2, 2.3, y, y + 2.5, 0.05, 'wood'], ['S', 7, 8.2, y + 0.7, y + 2.5, 0.5, 'wood'], ['S', 10.6, 11.7, y + 0.7, y + 2.5, 0.05, 'wood'], ['T', 12.1, 13.3, y + 0.7, y + 2.5, 0.5, 'wood'], ['T', 15.4, 16.5, y, y + 2.5, 0.05, 'wood'], ['T', 8.9, 10, y, y + 2.5, 0.05, 'wood'], ['T', 5.5, 6.7, y + 0.7, y + 2.5, 0.5, 'wood'], ['T', 1.7, 2.8, y, y + 2.5, 0.05, 'wood']]),
  ],
  pictures: {
    orangeT: [560, 70, orange(3)], orangeS: [430, 74, orange(14)], wineT: [560, 26, wine(5)], wineS: [430, 26, wine(21)], hub: [310, 232, posters(true)], plainhub: [200, 212, posters(false)], film: [240, 200, film], peeled: [40, 160, peeled],
    dirty: tag(200, 150, '#8b8a85', '#6a6965', [[0.05, 0.2, 0.9, 0.5, '#e0ded8', 9], [0.05, 0.2, 0.9, 0.5, '#2d2b30', 3]]), big: [200, 80, (g, w, h) => { ground(g, w, h, '#5f5a5a'), scrawl(g, w * 0.05, h * 0.15, w * 0.9, h * 0.7, '#d9d6d0', 8, 14), scrawl(g, w * 0.05, h * 0.15, w * 0.9, h * 0.7, '#2a2828', 8, 4); }],
    door: [110, 220, door], proto: [440, 96, proto], press: [150, 176, press], dark: [160, 178, (g, w, h) => { ground(g, w, h, '#2b2f30'), (g.fillStyle = '#5a6163'), g.fillRect(w * 0.32, 0, 5, h), g.fillRect(w * 0.66, 0, 5, h), net(g, 0, 0, w, h); }], wood: [60, 130, shutters('#6b6156')], balusters: [240, 60, balusters], aircon: [54, 38, aircon],
  },
  street: [1.5, 3.5, 5.5, 7.5].map((u) => ['bollard', 'S', u, 1.35]),
};

// ---- the T-shirt shop: beige flats with long balconies on Σόλωνος
const BEIGE = 0xc4ae90, BAND = 0xb7a07f;
const nakama = (big) => (g, w, h) => {
  ground(g, w, h, '#241f1f'); if (big) (g.fillStyle = 'rgba(160,30,40,.75)'), g.fillRect(w * 0.2, h * 0.08, w * 0.6, h * 0.1), (g.fillStyle = '#c8323a'), g.beginPath(), g.arc(w * 0.32, h * 0.44, w * 0.08, 0, 7), g.fill(), (g.fillStyle = '#ded9cf'), g.fillRect(w * 0.27, h * 0.42, w * 0.1, h * 0.04), (g.fillStyle = '#4486b5'), g.fillRect(w * 0.43, h * 0.38, w * 0.15, h * 0.14), (g.fillStyle = '#c8323a'), g.beginPath(), g.moveTo(w * 0.7, h * 0.37), g.lineTo(w * 0.8, h * 0.52), g.lineTo(w * 0.6, h * 0.52), g.fill(), (g.fillStyle = '#b9a86a'), g.fillRect(w * 0.42, h * 0.55, w * 0.17, h * 0.22);
  else (g.fillStyle = '#cf3b35'), g.beginPath(), g.moveTo(w * 0.52, h * 0.66), g.bezierCurveTo(w * 0.1, h * 0.4, w * 0.36, h * 0.2, w * 0.52, h * 0.36), g.bezierCurveTo(w * 0.68, h * 0.2, w * 0.94, h * 0.4, w * 0.52, h * 0.66), g.fill(), says(g, 'NAKAMA', w * 0.52, h * 0.43, w * 0.34, 'plain', h * 0.055, '#f0dcd2');
  net(g, 0, 0, w, h), big ? tees(g, w * 0.92, h, w * 0.13) : 0, tees(g, w * 0.09, h, w * 0.13);
};
const bench = (g, w, h) => { ground(g, w, h, '#2b2928'), (g.fillStyle = '#8f897c'), g.fillRect(w * 0.12, h * 0.42, w * 0.86, h * 0.1), (g.fillStyle = '#47433f'), g.fillRect(w * 0.2, h * 0.6, w * 0.7, h * 0.25), net(g, 0, 0, w, h), tees(g, w * 0.08, h, w * 0.13); };
const prints = (g, w, h) => { ground(g, w, h, '#231e1f'); ['#b5453a', '#6f7f8c', '#b98f45', '#a43a44'].forEach((c, k) => { (g.fillStyle = c), g.fillRect(w * (0.12 + 0.19 * k), h * 0.3, w * 0.15, h * 0.34), (g.fillStyle = 'rgba(235,225,205,.6)'), g.fillRect(w * (0.15 + 0.19 * k), h * 0.36, w * 0.09, h * 0.12); }); net(g, 0, 0, w, h), tees(g, w * 0.93, h, w * 0.1); };
const names = (g, w, h) => { ground(g, w, h, '#1b1a19'), (g.fillStyle = '#c9a24c'); for (let k = 0; k < 8; k++) g.fillRect(w * (0.1 + 0.43 * (k % 2)), h * (0.12 + 0.18 * (k >> 1)), w * 0.37, h * 0.15); };
const comics = (g, w, h) => { ground(g, w, h, '#b7b3a4'), says(g, 'comicStrip', w * 0.5, h * 0.45, w * 0.7, 'comic', h * 0.5, '#6b4a78', 800), says(g, 'bookstore', w * 0.42, h * 0.76, w * 0.3, 'comic', h * 0.2, '#6b4a78'); };
const sunstone = (g, w, h) => { ground(g, w, h, '#b39c7b'), (g.fillStyle = '#a7a25f'), g.fillRect(w * 0.34, h * 0.15, w * 0.36, h * 0.7), says(g, 'ηλιόπετρα', w * 0.52, h * 0.5, w * 0.3, 'slab', h * 0.36, '#4b4a2c', 500), scrawl(g, w * 0.04, h * 0.25, w * 0.24, h * 0.5, '#3e6796', 4, 3), scrawl(g, w * 0.74, h * 0.25, w * 0.23, h * 0.5, '#4a463f', 7, 3); };
const pera = (g, w, h) => { ground(g, w, h, '#d5d0c6'), (g.fillStyle = '#26191c'), g.beginPath(), g.ellipse(w * 0.3, h * 0.48, h * 0.4, h * 0.44, 0, 0, 7), g.fill(), (g.strokeStyle = '#b8283a'), (g.lineWidth = h * 0.06); for (const a of [0, 2.1, 4.2]) g.beginPath(), g.arc(w * 0.3 + Math.cos(a) * h * 0.12, h * 0.48 + Math.sin(a) * h * 0.12, h * 0.17, a, a + 2.4), g.stroke(); says(g, 'pera', w * 0.62, h * 0.45, w * 0.3, 'plain', h * 0.42, '#b8283a', 600), scrawl(g, w * 0.02, h * 0.15, w * 0.12, h * 0.7, '#2a2826', 5, 3), scrawl(g, w * 0.46, h * 0.76, w * 0.32, h * 0.16, '#33302e', 9, 2), scrawl(g, w * 0.84, h * 0.6, w * 0.13, h * 0.26, '#4d9a83', 2, 3); };
const seeds = (g, w, h) => { ground(g, w, h, '#a9b3b8'), (g.fillStyle = '#3f7da0'), g.beginPath(), g.arc(w * 0.12, h * 0.5, h * 0.34, 0, 7), g.fill(), says(g, 'spyseeds', w * 0.58, h * 0.4, w * 0.66, 'plain', h * 0.5, '#3a5a74'), (g.fillStyle = '#5a6d78'), g.fillRect(w * 0.26, h * 0.76, w * 0.64, 3); };
const scribbled = (g, w, h) => { ground(g, w, h, '#b7a07f'), scrawl(g, w * 0.03, h * 0.2, w * 0.4, h * 0.55, '#5c7a4a', 3, 4), scrawl(g, w * 0.55, h * 0.15, w * 0.4, h * 0.65, '#3b3835', 12, 4); };
const painted = (g, w, h) => { ground(g, w, h, '#bfa98a'), says(g, 'ΝαΚαΜα', w * 0.47, h * 0.55, w * 0.72, 'comic', h * 0.72, '#b8482c', 800); };
const grille = (g, w, h) => { ground(g, w, h, '#3a322b'), (g.fillStyle = '#6d5a48'); for (let x = 3; x < w; x += 9) g.fillRect(x, 0, 3, h); };
const shopS = (u0, u1) => ['T', u0, u1, 0.15, 2.65, 0.05];
const shirts = {
  name: 'solonos-themistokleous beige', at: AT, seed: 11407, levels: 5, gf: 4.1, fh: 3.2, back: 1, first: 1, sun: true, paint: BEIGE, slab: [0.24, 0xc9b799],
  ring: [[-2.9, 22.7, 2], [-3.9, 21.4, 2], [-7.5, 25.4, 2], [-12.1, 31.3, 0], [-26.9, 23.7, 1], [-4.5, 7.2, 1], [3.4, 18.1, 0]],
  frames: { T: { wall: 4 }, S: { wall: 5 } },
  flats: { rail: 'ornate', iron: 0x4a4844, cloth: false },
  storeys: { 4: [[0.6, 'blind'], [8.6, 'flats'], [15.7, 'flats'], [22.9, 'flats'], [27.82, 'blind']], 5: [[1.6, 'blind'], [9.5, 'flats'], [13.46, 'blind']] },
  plain: [['T', 0, null, -0.8, 4.1, 0, BAND, 0.55], ['S', 0, null, -0.8, 4.1, 0, BEIGE, 0.4]],
  panes: [[...shopS(7.2, 10.5), SHOP, CLOTHES], [...shopS(12.6, 15.5), SHOP, CLOTHES], ['T', 11.1, 12.5, 0, 2.65, 0.05, DOOR]],
  boxes: [
    ['S', 4.7, 6.8, -0.1, 2.85, 0, 0.03, 0x8e7354], ['S', 4.55, 4.7, -0.8, 2.95, 0, 0.12, 0xcdbb9e], ['S', 6.8, 6.95, -0.8, 2.95, 0, 0.12, 0xcdbb9e], ['S', 0.9, 3.75, 2.7, 3.4, 0, 0.15, 0xb7b3a4], ['S', 7.6, 10.2, 2.7, 3.2, 0, 0.12, BAND], ['S', 10.7, 13.3, 2.7, 3.2, 0, 0.12, 0xbfa98a],
    ['T', 0.5, 10.6, 2.7, 3.2, 0, 0.14, BAND], ['T', 10.8, 15.8, 2.7, 3.95, 0, 0.12, 0xd5d0c6], ['T', 16.1, 23, 2.7, 3.3, 0, 0.12, 0x6d6c69], ['T', 23, 27.8, -0.8, 4.1, 0, 0.04, 0xa9a59c],
    ...[[0, 0.5], [2.6, 3.4], [6.5, 7.1], [10.55, 10.95], [15.7, 16.1], [19.4, 19.8]].map(([a, b]) => ['T', a, b, -0.8, 3.98, 0, 0.18, 0xbca685]), ['S', 13.05, 13.46, -0.8, 4, 0, 0.1, BEIGE],
    ac('T', 5, 3.3, 0.1)[0], ac('T', 7.2, 3.3, 0.1)[0], ac('S', 2.6, 9.4)[0], ac('S', 5.8, 9.4)[0],
  ],
  boards: [
    ['S', 1, 3.65, 2.72, 3.38, 0.18, 'comics'], ['S', 1, 3.65, 0, 2.65, 0.05, 'dark'], ['S', 3.88, 4.5, 0.7, 2.35, 0.06, 'names'], ['S', 7, 7.5, 0.7, 2.35, 0.06, 'names'], ['S', 7.7, 10.1, 0.1, 2.65, 0.05, 'bench'], ['S', 10.75, 13, 0.1, 2.65, 0.05, 'nakama'], ['S', 10.8, 13.2, 2.72, 3.18, 0.15, 'painted'], ['S', 7.7, 10.1, 2.72, 3.18, 0.15, 'faint'], ['S', 10.2, 10.65, 0.3, 2.6, 0.03, 'column'],
    ['T', 0.6, 2.5, 0.1, 2.65, 0.05, 'heart'], ['T', 3.5, 6.4, 0.1, 2.65, 0.05, 'prints'], ['T', 0.55, 6.45, 2.72, 3.18, 0.2, 'scribbled'], ['T', 7.15, 10.5, 2.72, 3.18, 0.2, 'sunstone', 0.1], ['T', 10.98, 15.68, 2.75, 3.9, 0.15, 'pera', 0.15],
    ['T', 0.6, 2.5, 3.3, 3.95, 0.05, 'grille'], ['T', 3.5, 4.9, 3.3, 3.95, 0.05, 'grille'], ['T', 8.2, 10.4, 3.3, 3.95, 0.05, 'grille'],
    ['T', 16.2, 19.3, 2.72, 3.28, 0.15, 'seeds'], ['T', 16.2, 19.3, 0, 2.65, 0.05, 'dark'], ['T', 19.9, 22.9, 2.72, 3.28, 0.15, 'design'], ['T', 19.9, 22.9, 0, 2.65, 0.05, 'dark'], ['T', 23.4, 27.4, 0.2, 2.4, 0.07, 'wall'],
    ...[0, 1, 2].flatMap((k) => [['S', 10, 12.4, 5 + 3.2 * k, 6.7 + 3.2 * k, 0.05, 'rolled'], ['S', 0.15, 1.35, 5 + 3.2 * k, 6.7 + 3.2 * k, 0.05, 'rolled']]), ac('T', 5, 3.3, 0.1)[1], ac('T', 7.2, 3.3, 0.1)[1], ac('S', 2.6, 9.4)[1], ac('S', 5.8, 9.4)[1],
  ],
  pictures: {
    comics: [260, 66, comics], dark: [170, 170, (g, w, h) => { ground(g, w, h, '#262423'), (g.fillStyle = '#4a4744'), g.fillRect(w * 0.5, 0, 5, h), (g.fillStyle = '#b5b0a4'), g.fillRect(w * 0.6, h * 0.6, w * 0.12, h * 0.16), g.fillRect(w * 0.2, h * 0.66, w * 0.1, h * 0.12), net(g, 0, 0, w, h); }], names: [60, 160, names], bench: [220, 232, bench], nakama: [240, 260, nakama(true)], heart: [180, 230, nakama(false)], prints: [260, 226, prints], painted: [260, 50, painted],
    faint: [200, 38, (g, w, h) => { ground(g, w, h, '#b7a07f'), scrawl(g, w * 0.32, h * 0.25, w * 0.28, h * 0.5, '#6fa9ab', 6, 2); }], column: [44, 200, (g, w, h) => { ground(g, w, h, '#bda688'), g.save(), g.translate(w, 0), g.rotate(Math.PI / 2), scrawl(g, h * 0.1, w * 0.2, h * 0.7, w * 0.6, '#2f2b29', 17, 4), g.restore(); }],
    scribbled: [500, 40, scribbled], sunstone: [340, 48, sunstone], pera: [480, 118, pera], grille: [140, 48, grille], seeds: [260, 48, seeds], design: plate(240, 46, '#36363a', [['peradesign', 0.52, 'plain', 27, '#c9c8c6']]), wall: [240, 130, (g, w, h) => { ground(g, w, h, '#b3b0a8'), scrawl(g, w * 0.04, h * 0.2, w * 0.9, h * 0.6, '#26262a', 3, 6); }], rolled: [100, 70, rolled], aircon: [54, 38, aircon],
  },
  glows: [['T', 8.8, 1.2, 2.6, 1.8, 1.8, 0.8], ['T', 13.4, 1.2, 2.6, 2.2, 1.8, 0.8]],
  street: [...[2.5, 4.5, 6.5, 8.5, 10.5].map((u) => ['bollard', 'S', u, 1.35]), ['mulberry', 'T', 27.2, 1, 0.9]],
};

// ---- the stamp maker: flats of the fifties with red railings
const CREAM = 0xd0bf9f, GREYISH = 0xb0a592;
const stamps = (g, w, h) => { ground(g, w, h, '#b9562f'), says(g, 'ΣΦΡΑΓΙΔΕΣ · ΕΠΙΓΡΑΦΕΣ', w / 2, h * 0.34, w * 0.92, 'plain', h * 0.36, '#2c1a12', 800), (g.fillStyle = '#e0c39a'), g.fillRect(w * 0.06, h * 0.66, w * 0.88, 3), g.fillRect(w * 0.12, h * 0.8, w * 0.76, 3); };
const upwards = (g, w, h) => { ground(g, w, h, '#b9ae97'); [...'ΣΦΡΑΓΙΔΕΣ'].forEach((c, k) => says(g, c, w * 0.5, h * (0.07 + 0.105 * k), w * 0.8, 'plain', h * 0.09, '#37322c', 800)); };
const hall = (g, w, h) => { const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#5d574d'), f.addColorStop(0.3, '#2c2925'), f.addColorStop(1, '#6a6357'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = '#1b1c1d'), g.fillRect(w * 0.28, h * 0.12, w * 0.5, h * 0.8), (g.fillStyle = '#5b5e5f'); for (const x of [0.28, 0.44, 0.6, 0.76]) g.fillRect(w * x, h * 0.12, 4, h * 0.8); (g.fillStyle = '#aaa294'), g.fillRect(0, h * 0.92, w, h * 0.08); };
const redshop = (g, w, h) => { ground(g, w, h, '#1f2c22'), (g.fillStyle = '#6b3b34'), g.fillRect(0, 0, w, h * 0.2), scrawl(g, w * 0.3, h * 0.04, w * 0.4, h * 0.12, '#ddd5cc', 4, 3), slats(g, w * 0.08, h * 0.24, w * 0.24, h * 0.7, '#86303a', '#64222b'), slats(g, w * 0.36, h * 0.24, w * 0.58, h * 0.46, '#93323c', '#6d242d'), scrawl(g, w * 0.4, h * 0.32, w * 0.5, h * 0.28, '#3a1a20', 8, 5), (g.fillStyle = '#c9b8a0'), g.fillRect(w * 0.32, h * 0.22, 5, h * 0.74), (g.fillStyle = '#1b1716'), g.fillRect(w * 0.36, h * 0.72, w * 0.58, h * 0.22); };
const heliotrope = (g, w, h) => { ground(g, w, h, '#3c3156'), (g.fillStyle = '#8d7434'), g.fillRect(w * 0.05, h * 0.02, w * 0.9, h * 0.13), says(g, 'ΚΑΣΣΕΤΕΣ', w * 0.6, h * 0.085, w * 0.5, 'plain', h * 0.07, '#2b2212'), (g.fillStyle = '#26211d'), g.fillRect(w * 0.05, h * 0.18, w * 0.9, h * 0.12), says(g, 'ΛΙΟΤΡΟΠΙΟ', w * 0.5, h * 0.245, w * 0.8, 'slab', h * 0.09, '#d3b564'), (g.fillStyle = '#1c1b1f'), g.fillRect(w * 0.05, h * 0.34, w * 0.9, h * 0.6), (g.fillStyle = '#a2463a'), g.fillRect(w * 0.08, h * 0.42, w * 0.2, h * 0.3), (g.fillStyle = '#b09a4a'), g.fillRect(w * 0.4, h * 0.5, w * 0.36, h * 0.12), net(g, w * 0.05, h * 0.34, w * 0.9, h * 0.6); };
const violet = (g, w, h) => { ground(g, w, h, '#51456b'), scrawl(g, w * 0.2, h * 0.05, w * 0.5, h * 0.1, '#302842', 3, 3), (g.fillStyle = '#2b2a2c'), g.fillRect(w * 0.08, h * 0.22, w * 0.84, h * 0.7), net(g, w * 0.08, h * 0.22, w * 0.84, h * 0.7, 'rgba(180,176,166,.7)'); };
const cream = {
  name: 'solonos-themistokleous stamps', at: AT, seed: 14795, levels: 5, gf: 4.2, fh: 3.2, back: 1, first: 1, sun: true, paint: CREAM, slab: [0.24, 0xd2c8b4],
  ring: [[4.2, -26.6, 2], [8.1, -29.3, 0], [17.6, -14.8, 1], [0.2, -3.2, 1], [-7.6, -14.5, 0]],
  frames: { T: { wall: 2 }, S: { wall: 3 } },
  flats: { rail: 'bars', iron: 0x74362f, cloth: false },
  storeys: { 2: [[3.8, 'flats'], [7.9, 'blind', { tint: GREYISH }], [14.4, 'flats'], [20.92, 'flats']], 3: [[5, 'blind', { tint: GREYISH }], [13.74, 'flats']] },
  plain: [['T', 0, null, -0.8, 4.2, 0, 0xa79c89, 0.5], ['S', 0, null, -0.8, 4.2, 0, 0x9a9285, 0.5]],
  panes: [['T', 17.6, 20.4, 0.1, 2.9, 0.05, BIG, SMALL]],
  boxes: [['S', 4.85, 5.05, -0.8, 3.3, 0, 0.2, 0xaea594], ['S', 7.9, 8.45, -0.8, 4.1, 0, 0.15, 0xaea594], ['S', 5.05, 7.9, 3.1, 3.3, 0, 0.3, 0xaea594], ['T', 3.92, 4.1, -0.8, 4.1, 0, 0.14, 0x24382b], ['T', 7.55, 7.75, -0.8, 4.1, 0, 0.14, 0x24382b], ac('S', 7.6, 3.3, 0.16)[0], ac('T', 7.9, 3.42, 0.06)[0], ac('T', 11.4, 3.42, 0.06)[0], ac('S', 4.2, 5.1)[0]],
  boards: [
    ['T', 1.05, 3.85, 3.02, 3.6, 0.15, 'stamps'], ['T', 1.05, 3.85, 0, 3, 0.05, 'green'], ['T', 0.1, 0.55, 0.3, 3.4, 0.05, 'upwards'], ['T', 0.56, 1, 0.3, 3.4, 0.05, 'upwards'], ['T', 4.12, 7.53, 0, 3.3, 0.06, 'redshop'], ['T', 7.8, 10.6, 0, 3.35, 0.05, 'heliotrope'], ['T', 10.75, 13.6, 0, 3.35, 0.05, 'violet'], ['T', 14, 17.2, 0, 3, 0.05, 'silver'],
    ['S', 8.6, 12.85, 0, 2.95, 0.05, 'green'], ['S', 9.2, 12.85, 3, 3.5, 0.15, 'stamps'], ['S', 13, 13.6, 0.3, 3.4, 0.05, 'upwards'], ['S', 5.06, 7.89, 0, 3.08, 0.05, 'hall'], ['S', 2.35, 4.6, 0, 3.1, 0.05, 'silver'], ['S', 0.3, 1.95, 0, 2.9, 0.05, 'bluish'], ['S', 0.3, 1.95, 2.95, 3.4, 0.1, 'yellow'], ['S', 8, 8.35, 1.8, 2.05, 0.18, 'number'],
    ...[0, 1, 2].flatMap((k) => [['S', 2.1, 4.1, 5.2 + 3.2 * k, 6.8 + 3.2 * k, 0.05, 'rolled'], ['T', 4.7, 7, 5.2 + 3.2 * k, 6.8 + 3.2 * k, 0.05, 'rolled']]), ac('S', 7.6, 3.3, 0.16)[1], ac('T', 7.9, 3.42, 0.06)[1], ac('T', 11.4, 3.42, 0.06)[1], ac('S', 4.2, 5.1)[1],
  ],
  pictures: {
    stamps: [320, 62, stamps], silver: tag(230, 240, '#7d7b77', '#5c5a57', [[0.1, 0.08, 0.75, 0.14, '#ddd9d2', 4], [0.05, 0.32, 0.9, 0.24, '#e4e0d8', 9], [0.05, 0.32, 0.9, 0.24, '#4c2f55', 4], [0.05, 0.64, 0.9, 0.26, '#29262b', 6]]), green: tag(300, 210, '#5d6a62', '#465049', [[0.04, 0.1, 0.9, 0.2, '#d3cfc8', 4], [0.05, 0.4, 0.88, 0.4, '#cfcac8', 12], [0.05, 0.4, 0.88, 0.4, '#6b3f78', 5]]),
    bluish: tag(110, 190, '#8c8f94', '#6b6e74', [[0.08, 0.3, 0.84, 0.4, '#33477c', 6]]), upwards: [40, 260, upwards], redshop: [300, 290, redshop], heliotrope: [260, 310, heliotrope], violet: [170, 200, violet], hall: [160, 174, hall], yellow: [120, 34, (g, w, h) => { ground(g, w, h, '#c9ab3a'), (g.fillStyle = '#8c3f3a'), g.fillRect(w * 0.12, h * 0.25, w * 0.7, 5), g.fillRect(w * 0.12, h * 0.55, w * 0.76, 5); }], number: plate(40, 28, '#234a8c', [['134', 0.54, 'plain', 18, '#eef0f2']]), rolled: [100, 70, rolled], aircon: [54, 38, aircon],
  },
  street: [1.5, 3.8, 8.6, 11].map((u) => ['bollard', 'S', u, 1.35]),
};

// All pictures of a corner share one budget: what has no lettering is drawn smaller.
const SHARP = new Set(['sign', 'upright', 'board', 'fileas', 'proto', 'comics', 'painted', 'sunstone', 'pera', 'seeds', 'design', 'stamps', 'upwards', 'number', 'heliotrope', 'aircon']);
for (const house of [pharmacy, corner, shirts, cream]) for (const [name, [w, h, draw]] of Object.entries(house.pictures)) {
  if (SHARP.has(name)) continue;
  const a = Math.round(w * 0.76), b = Math.round(h * 0.76);
  house.pictures[name] = [a, b, (g) => { g.save(), g.scale(a / w, b / h), draw(g, w, h), g.restore(); }];
}

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_22': { 9504: pharmacy, 13172: corner, 11407: shirts, 14795: cream } };
