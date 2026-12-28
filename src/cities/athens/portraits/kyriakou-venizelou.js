// Παναγή Κυριάκου with Έλενας Βενιζέλου in Ambelokipi: the two schools, the café on the corner and the bookshop next to it. Measured on Mapillary 3354654368114129, 357225606522375, 594987555350539, 541228731036585 and
// 130836926116915 (May 2022), 4957441801043963, 664156158199075, 157750186640937 and 955602341820254 (April 2022). The places that come with the photos of May are some 2.4 m too far west: see src/world/portrait.js for what the numbers are.
import { BIG, CAFE, DOOR, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [1750, -1113];
const times = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** A balcony with a railing of bars; its two ends are rails on frames of their own. */
const slab = (f, u0, u1, y, out, col, rail) => [[f, u0, u1, y - 0.2, y, 0, out, col], [f, u0, u1, y + 0.95, y + 1, out - 0.06, out, rail]];

/** A window with its roller shutter down so far (0 to 1). */
const sash = (shut, frame = '#d9d6cd', blind = '#cfcbc0') => (g, w, h) => {
  ground(g, w, h, frame); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#56636c'), f.addColorStop(1, '#262d33'), (g.fillStyle = f), g.fillRect(5, 5, w - 10, h - 10);
  (g.fillStyle = frame), g.fillRect(w / 2 - 3, 5, 6, h - 10), (g.fillStyle = blind), g.fillRect(5, 5, w - 10, (h - 10) * shut), (g.fillStyle = 'rgba(60,55,45,.35)');
  for (let y = 8; y < 5 + (h - 10) * shut; y += 6) g.fillRect(5, y, w - 10, 1.5);
};
/** The wall behind a balcony, with its doors: [from, to, how far the shutter is down] of the width. */
const behind = (wall, doors, blind = '#d3cfc4') => (g, w, h) => {
  ground(g, w, h, wall); const f = g.createLinearGradient(0, 0, 0, h * 0.5); f.addColorStop(0, 'rgba(20,20,24,.5)'), f.addColorStop(1, 'rgba(20,20,24,0)'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  for (const [a, z, shut] of doors) {
    const x = w * a, b = w * (z - a), t = h * 0.13; (g.fillStyle = '#c9c6bd'), g.fillRect(x - 3, t - 3, b + 6, h), (g.fillStyle = '#2d343a'), g.fillRect(x, t, b, h), (g.fillStyle = '#c9c6bd'), g.fillRect(x + b / 2 - 2, t, 4, h);
    (g.fillStyle = blind), g.fillRect(x, t, b, (h - t) * shut), (g.fillStyle = 'rgba(60,55,45,.3)'); for (let y = t + 4; y < t + (h - t) * shut; y += 6) g.fillRect(x, y, b, 1.5);
  }
};

function lattice(g, w, h) {
  ground(g, w, h, '#23282b'), (g.fillStyle = '#d9643a'), g.fillRect(w * 0.02, h * 0.77, w * 0.23, h * 0.22), g.fillRect(w * 0.58, h * 0.77, w * 0.4, h * 0.22), (g.fillStyle = '#3f6f74'), g.fillRect(w * 0.02, h * 0.96, w * 0.96, h * 0.04), (g.fillStyle = '#8fb3b0'), g.fillRect(w * 0.34, h * 0.8, w * 0.13, h * 0.08);
  const r = dice(5); for (let k = 0; k < 16; k++) (g.fillStyle = ['#c22f2a', '#e7b43c', '#4d8a45', '#efe3cf'][k % 4]), g.beginPath(), g.arc(w * (k % 3 ? 0.62 + 0.32 * r() : 0.05 + 0.17 * r()), h * (0.8 + 0.16 * r()), 5 + 5 * r(), 0, 7), g.fill();
  (g.fillStyle = 'rgba(150,60,45,.8)'), g.fillRect(w * 0.04, h * 0.42, w * 0.18, 13), (g.fillStyle = 'rgba(165,55,75,.8)'), g.fillRect(w * 0.32, h * 0.42, w * 0.26, 13), (g.fillStyle = 'rgba(200,175,60,.8)'), g.fillRect(w * 0.72, h * 0.42, w * 0.2, 13);
  (g.fillStyle = 'rgba(160,152,146,.5)'), g.fillRect(0, 0, w, h * 0.28), (g.strokeStyle = 'rgba(172,166,160,.8)'), (g.lineWidth = 1.6), g.beginPath();
  for (let x = -h; x < w; x += 11) g.moveTo(x, 0), g.lineTo(x + h * 0.74, h * 0.74), g.moveTo(x + h * 0.74, 0), g.lineTo(x, h * 0.74); g.stroke(), (g.fillStyle = '#b9b3ac'), g.fillRect(0, h * 0.73, w, 7);
}
function grille(g, w, h) { ground(g, w, h, '#3a3d3e'), (g.fillStyle = '#d5d2ca'); for (let x = 0; x <= w; x += w / 9) g.fillRect(x - 2, 0, 4, h); for (let y = 0; y <= h; y += h / 8) g.fillRect(0, y - 2, w, 4); g.fillRect(w / 2 - 4, 0, 8, h); }
function brick(g, w, h) {
  ground(g, w, h, '#b48a70'); const r = dice(9);
  for (let y = 0, k = 0; y < h; y += 9, k++) for (let x = k % 2 ? -11 : 0; x < w; x += 23) (g.fillStyle = ['#a4614a', '#97543f', '#b0715a', '#8c4d3b'][Math.floor(4 * r())]), g.fillRect(x, y, 21, 7.4);
}
function coffee(g, w, h) { ground(g, w, h, '#1b1a19'); [...'ΚΑΦΕ'].forEach((c, k) => says(g, c, w / 2, h * (0.15 + 0.235 * k), w * 0.8, 'plain', h * 0.19, '#e39a2d')); }
function rocker(g, w, h) {
  ground(g, w, h, '#1d5a3c'); const r = dice(23); for (let k = 0; k < 60; k++) (g.fillStyle = ['#2f7a52', '#174a31', '#3f8d62'][k % 3]), g.beginPath(), g.arc(w * r(), h * r(), 4 + 7 * r(), 0, 7), g.fill();
  g.save(), g.translate(w * 0.47, h * 0.54), g.transform(1, -0.03, -0.16, 1, 0, 0); for (const [lw, col] of [[11, '#10261a'], [2, '#f3f3ec']]) (g.lineWidth = lw), (g.lineJoin = 'round'), (g.strokeStyle = col), says(g, 'SHAM ROCKERS', 0, 0, w * 0.86, 'comic', h * 0.62, '#f3f3ec'), g.strokeText('SHAM ROCKERS', 0, 0, w * 0.86); says(g, 'SHAM ROCKERS', 0, 0, w * 0.86, 'comic', h * 0.62, '#f6f6f0'); g.restore();
}
function rigani(g, w, h) {
  ground(g, w, h, '#d4502b'), (g.fillStyle = '#26221f'), g.fillRect(0, h * 0.88, w, h * 0.12); g.save(), g.translate(w * 0.24, h * 0.46), g.transform(1, -0.07, 0, 1, 0, 0), (g.fillStyle = '#1d1a18'), g.beginPath(), g.ellipse(0, 0, w * 0.21, h * 0.4, 0, 0, 7), g.fill();
  (g.lineWidth = 9), (g.lineJoin = 'round'), (g.strokeStyle = '#1d1a18'), says(g, 'η Ρίγανη', 0, 0, w * 0.38, 'brush', h * 0.62, '#b7cf3d'), g.strokeText('η Ρίγανη', 0, 0, w * 0.38), says(g, 'η Ρίγανη', 0, 0, w * 0.38, 'brush', h * 0.62, '#b7cf3d'), g.restore();
  // what stands beside the name cannot be read
  const r = dice(41); (g.strokeStyle = '#f1e7dc'), (g.lineCap = 'round');
  for (const [x0, x1, y, t] of [[0.5, 0.86, 0.32, 0.26], [0.56, 0.95, 0.66, 0.17]]) {
    g.lineWidth = h * t * 0.17; g.beginPath();
    for (let x = w * x0, k = 0; x < w * x1; k++) { const a = h * t * (0.4 + 0.25 * r()), m = h * y; if (k % 6 === 5) { x += a; continue; } g.moveTo(x + a, m - h * t * 0.4), g.quadraticCurveTo(x - a * 0.3, m + h * t * (r() - 0.5), x + a * r(), m + h * t * 0.4); if (r() < 0.5) g.lineTo(x + a, m + h * t * 0.1); x += a * 1.55; }
    g.stroke();
  }
}
function selida(g, w, h) {
  ground(g, w, h, '#1d4247'), (g.fillStyle = '#e6e6e0'), g.fillRect(w * 0.12, h * 0.06, w * 0.76, h * 0.84), (g.fillStyle = '#44687f'), g.save(), g.translate(w * 0.7, h * 0.36), g.rotate(0.25), g.fillRect(-w * 0.09, -h * 0.18, w * 0.2, h * 0.34), g.restore(), (g.fillStyle = '#2b5a7d'), g.fillRect(w * 0.22, h * 0.62, w * 0.52, h * 0.12);
  says(g, 'Σελίδα', w * 0.42, h * 0.4, w * 0.5, 'brush', h * 0.36, '#33302d', 400);
}
function roller(g, w, h) { ground(g, w, h, '#5a5653'), (g.fillStyle = '#403d3b'); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); }
function books(g, w, h) {
  ground(g, w, h, '#171a1c'); const r = dice(31), cols = ['#a83a30', '#d8c89a', '#4d7a62', '#c98a3a', '#e6e2d6', '#3f6288', '#8a5a7a'];
  for (const y of [0.4, 0.6, 0.78, 0.95]) { (g.fillStyle = '#6b5744'), g.fillRect(0, h * y, w, 4); for (let x = 5; x < w - 14; x += 15 + 9 * r()) { const t = h * (0.09 + 0.05 * r()); (g.fillStyle = cols[Math.floor(7 * r())]), g.fillRect(x, h * y - t, 13, t), (g.fillStyle = 'rgba(255,255,255,.35)'), g.fillRect(x + 3, h * y - t * 0.7, 7, 2); } }
  (g.fillStyle = 'rgba(200,220,225,.12)'), g.beginPath(), g.moveTo(w * 0.1, h), g.lineTo(w * 0.4, 0), g.lineTo(w * 0.6, 0), g.lineTo(w * 0.3, h), g.fill(), (g.strokeStyle = '#4b4e50'), (g.lineWidth = 8), g.strokeRect(0, 0, w, h);
}

const CLAY = 0xdfcbb4, YELLOW = 0xd6ab16, ORANGE = 0xe07d1f, WINE = 0x7f1e33, PALE = 0xe4dfd3, GREY = 0x8f9294, RAIL = 0xc4c5c0;
const cafe = {
  name: 'kyriakou-venizelou cafe', at: AT, seed: 32184, levels: 5, gf: 4.1, fh: 3.1, back: 0, first: 1, sun: true, paint: CLAY, slab: [0.2, 0xd3c3b1],
  ring: [[24.9, -11.5, 2], [27.7, -8.9, 1], [21.5, 4.5, 1], [3.9, 0.2, 1], [7.7, -15.6, 0]],
  frames: { E: { wall: 1 }, S: { wall: 2 }, W: { wall: 3 }, a0: { wall: 2, from: [0.4, 0], to: [0.4, 1.3] }, a1: { wall: 2, from: [4.4, 1.3], to: [4.4, 0] }, b0: { wall: 2, from: [7.7, 0], to: [7.7, 1.4] }, b1: { wall: 2, from: [15.6, 1.4], to: [15.6, 0] }, w0: { wall: 3, from: [1.5, 0], to: [1.5, 1.3] }, w1: { wall: 3, from: [5.2, 1.3], to: [5.2, 0] } },
  storeys: { 1: [[1, 'blind'], [7.4, 'flats'], [14.76, 'blind']], 2: [[18.12, 'blind']], 3: [[16.25, 'blind']] },
  plain: [['E', 0, 2.3, -0.8, 4.1, 0, GREY], ['E', 2.3, 6.8, -0.8, 4.1, 0, 0xb89c80], ['E', 6.8, null, -0.8, 4.1, 0, 0xb9b0a3], ['S', 0, 3.6, -0.8, 4.1, 0, PALE], ['S', 3.6, 7.9, -0.8, 4.1, 0, 0xc9c6bd], ['S', 7.9, 10.5, -0.8, 4.1, 0, 0xb5a48c], ['S', 10.5, null, -0.8, 4.1, 0, GREY], ['W', 0, 6.9, -0.8, 4.1, 0, ORANGE], ['W', 6.9, null, -0.8, 4.1, 0, PALE]],
  panes: [['E', 0.6, 1.9, 1.1, 2.5, 0.05, SHOP, SMALL], ['W', 7.4, 10, 0, 2.45, 0.1, BIG, CAFE], ['W', 11.1, 15.3, 1.1, 2.45, 0.1, BIG, CAFE, 1], ['S', 0.95, 3.05, 0, 2.45, 0.1, SHOP, CAFE], ['S', 3.7, 6.7, 0.1, 2.5, 0.06, BIG, CAFE], ['S', 8.1, 10, 0.15, 2.85, 0.06, DOOR], ['S', 11.2, 13.5, 1.2, 2.75, 0.06, BIG, SMALL], ['S', 14.05, 15, 0.1, 2.75, 0.06, DOOR], ['S', 15.2, 17.4, 1.2, 2.75, 0.06, BIG, SMALL]],
  boxes: [
    ...times(4, (k) => { const y = 4.1 + 3.1 * k; return [...slab('S', 0.4, 4.4, y + 0.1, 1.3, 0xc9b7a3, RAIL), ...slab('S', 7.7, 15.6, y + 0.1, 1.4, 0xc9b7a3, RAIL), ...slab('W', 1.5, 5.2, y + 0.1, 1.3, 0xc9b7a3, RAIL),
      ['W', 12.3, 13.9, y + 2.42, y + 3.1 + (k < 3 ? 0.8 : 0), 0, 0.05, PALE], ['S', 16.4, 17.7, y + 2.42, y + 3.1 + (k < 3 ? 0.8 : 0), 0, 0.05, PALE], ['W', 6.8, 8.8, y + 0.72, y + 0.84, 0, 0.14, 0xd8d2c5], ['S', 5.1, 6.7, y + 0.72, y + 0.84, 0, 0.14, 0xd8d2c5], ['S', 11.2, 12.1, y + 1.95, y + 2.5, 0.06, 0.4, 0xe2e1db]]; }),
    ['W', 10.6, 10.74, 4.1, 16.5, 0, 0.13, 0xb7aa9c], ['W', 0, 16.25, 16.5, 16.75, -0.2, 0.18, 0xd8cbb9], ['S', 0, 18.12, 16.5, 16.75, -0.2, 0.18, 0xd8cbb9], ['S', 3, 13.5, 16.75, 18.4, -5, -2.6, 0xcbb9a2],
    // the bar: yellow pillars and the band its old name has come off
    ['W', 6.9, 7.4, -0.8, 3, 0, 0.14, YELLOW], ['W', 10, 11.1, -0.8, 3, 0, 0.2, YELLOW], ['W', 15.3, 16.27, -0.8, 3.75, 0, 0.2, YELLOW], ['W', 7.4, 15.3, 2.45, 3, 0, 0.12, YELLOW], ['W', 10.7, 15.3, 3, 3.72, 0, 0.16, YELLOW],
    ['S', -0.2, 0.95, -0.8, 3.75, 0, 0.2, YELLOW], ['S', 3.05, 3.6, -0.8, 3, 0, 0.2, YELLOW], ['S', 0.95, 3.05, 2.45, 3, 0, 0.12, YELLOW], ['S', 0.95, 3.6, 3, 3.72, 0, 0.16, YELLOW],
    ['W', 11.1, 15.3, 1.06, 1.14, 0.1, 0.5, 0x6b4a30], ...[11.8, 13, 14.3].flatMap((u) => [['W', u, u + 0.34, 0.72, 0.78, 0.75, 1.09, 0xb52a2e], ['W', u + 0.14, u + 0.2, 0, 0.72, 0.89, 0.95, 0x9a9b9b]]),
    ['W', 7, 15.6, 3.92, 3.97, 0.02, 1.1, 0x8f7a60], ['W', 7.1, 10.4, 3.02, 3.07, 0.1, 0.75, 0x2b2c2d], ['W', 7.2, 8.4, 3.07, 3.8, 0.15, 0.6, 0xdedcd5], ['W', 8.6, 10.2, 3.07, 3.6, 0.15, 0.6, 0x33363a], ['W', 5, 6.7, 2.35, 3.05, 0, 0.05, PALE],
    ['W', 0.6, 0.8, -0.3, 3, 0, 0.08, 0xc9c4ba], ['W', 4.4, 4.6, -0.3, 3, 0, 0.08, 0xc9c4ba], ['W', 0.6, 4.6, 2.9, 3.05, 0, 0.09, 0xc9c4ba],
    ['S', 6.85, 7.8, 2.85, 3.75, 0.1, 0.5, 0xe0dfd9], ['S', 7.85, 10.3, -0.4, 0.13, 0, 0.6, 0xc4bcae], ['S', 10.45, 11, -0.8, 4, 0, 0.12, 0x85888a], ['S', 13.6, 13.95, -0.8, 2.85, 0, 0.12, 0x85888a], ['S', 17.65, 18.1, -0.8, 4, 0, 0.12, 0x85888a],
    ['E', 3, 3.9, 0, 2, 0, 0.05, 0x9fa3a3], ['E', 5.4, 6.2, 0, 2, 0, 0.05, 0x9fa3a3], ['E', 2.7, 3.9, 2.5, 3.8, 0, 0.05, 0xb5652c], ['E', 5, 6.2, 2.5, 3.8, 0, 0.05, 0xb5652c],
    ['S', 18.3, 18.36, 2.6, 3.3, 0.2, 1, 0xd4502b],
  ],
  rails: times(4, (k) => { const y = 4.2 + 3.1 * k; return [['S', 0.4, 4.4, y, 0.98, 1.27, 'bars', RAIL], ['S', 7.7, 15.6, y, 0.98, 1.37, 'bars', RAIL], ['W', 1.5, 5.2, y, 0.98, 1.27, 'bars', RAIL], ...['a0', 'a1', 'b0', 'b1', 'w0', 'w1'].map((f) => [f, 0, null, y, 0.98, 0, 'bars', RAIL])]; }).concat([['E', 2.6, 4, 2.5, 0.5, 0.3, 'bars', 0x8e2f28], ['E', 4.9, 6.3, 2.5, 0.5, 0.3, 'bars', 0x8e2f28]]),
  cloths: [
    ['W', 7.3, 16.2, 3.55, 2.1, 0.7, WINE, 0.2], ['S', 0.1, 3.9, 3.5, 1.9, 0.7, WINE, 0.2], ['S', 3.95, 7, 2.8, 1.4, 0.3, 0x3a3d3c], ['E', 0.2, 2.3, 3.1, 1.2, 0.4, 0xcfcabd], ['S', 10.6, 18.1, 4.05, 2.3, 0.55, 0xd9bfa2, 0.14],
    ...[0, 1, 2, 3].map((k) => ['S', 7.9, 15.5, 6.75 + 3.1 * k, [1.1, 0.5, 0.7, 1.2][k], 0.3, 0x2a3658]), ['S', 0.5, 4.3, 9.85, 0.8, 0.3, 0x2a3658], ['S', 0.5, 4.3, 16.05, 1, 0.4, 0x2a3658], ['W', 1.6, 5.1, 9.85, 0.9, 0.3, 0x3a3f4a],
  ],
  boards: [
    ...times(4, (k) => { const y = 4.1 + 3.1 * k; return [['S', 0.7, 4.1, y + 0.12, y + 2.6, 0.04, k % 2 ? 'nook' : 'nook2'], ['S', 8, 15.3, y + 0.12, y + 2.6, 0.04, 'long'], ['W', 1.7, 5, y + 0.12, y + 2.6, 0.04, k % 2 ? 'nook2' : 'nook'], ['W', 6.95, 8.65, y + 0.84, y + 2.35, 0.04, ['shut', 'open', 'half', 'half'][k]], ['W', 12.35, 13.85, y + 0.82, y + 2.4, 0.04, ['shut', 'open', 'half', 'shut'][k]], ['S', 5.2, 6.6, y + 0.84, y + 2.3, 0.04, ['shut', 'open', 'half', 'open'][k]], ['S', 16.45, 17.65, y + 0.82, y + 2.4, 0.04, ['half', 'shut', 'open', 'shut'][k]]]; }),
    ['W', 0.8, 4.4, 0, 2.9, 0.06, 'lattice'], ['W', 5.15, 6.6, 0, 2.3, 0.06, 'grille'], ['W', 11.1, 15.3, -0.35, 1.06, 0.12, 'brick'], ['S', 3.75, 6.75, 2.95, 3.65, 0.08, 'rocker', 0.15], ['S', 3.12, 3.53, 0.5, 2, 0.23, 'coffee'], ['S', 11, 17.6, 2.88, 3.72, 0.14, 'rigani', 0.25],
  ],
  pictures: { nook: [230, 170, behind('#b9b4aa', [[0.12, 0.44, 0.35], [0.56, 0.88, 1]], '#3f8a80')], nook2: [230, 170, behind('#b3bcc4', [[0.1, 0.5, 1]])], long: [480, 165, behind('#aab4be', [[0.05, 0.24, 0.6], [0.36, 0.5, 1], [0.68, 0.9, 0.3]])], shut: [110, 100, sash(1)], half: [110, 100, sash(0.45)], open: [110, 100, sash(0.05)],
    lattice: [360, 290, lattice], grille: [110, 170, grille], brick: [420, 140, brick], coffee: [50, 180, coffee], rocker: [360, 84, rocker], rigani: [660, 84, rigani] },
  // two tall cypresses in the green across the street close the view down the hill
  street: [['clear', 'S', 2.3, 6.5, 1.5, 'tree'], ['mulberry', 'S', 2.3, 6.5, 1.4], ['cypress', 'S', 0.6, 12, 1.6], ['cypress', 'S', 6, 12.5, 1.6]],
  glows: [['W', 13, 1.2, 3.4, 3, 2.1, 1.1], ['W', 8.7, 1.2, 2.8, 3, 2.1, 1.1], ['S', 2, 1.2, 2.8, 3, 2.1, 1.1], ['S', 5.2, 1.2, 2.4, 2.6, 2.1, 1.3], ['S', 14.5, 1.3, 3, 2.4, 2.3, 1.7]],
};

const CREAM = 0xd9d1c0, BROWN = 0x6f5c58;
/** A storey of the bookshop's house: two bays of balconies with walls of plaster before them. */
const bay = (u0, u1, y, col = CREAM) => [['W', u0, u1, y - 0.25, y - 0.02, 0, 1.5, col], ['W', u0, u1, y - 0.02, y + 0.72, 1.38, 1.5, col], ['W', u0, u0 + 0.12, y - 0.02, y + 0.72, 0, 1.38, col], ['W', u1 - 0.12, u1, y - 0.02, y + 0.72, 0, 1.38, col], ['W', u0 + 0.03, u1 - 0.03, y + 0.97, y + 1.01, 1.42, 1.46, 0x4a3b36]];
const bookshop = {
  name: 'kyriakou-venizelou books', at: AT, seed: 32183, levels: 6, gf: 3.4, fh: 2.9, back: 1, first: 1, sun: true, paint: 0xcfc6b5, slab: [0.24, CREAM],
  ring: [[27.6, -31.8, 0], [30.5, -30, 1], [24.9, -11.5, 0], [7.7, -15.6, 1], [12, -35.4, 0]],
  frames: { W: { wall: 3 }, E: { wall: 1 } },
  storeys: { 1: [[0.6, 'blind'], [9.6, 'flats'], [18.7, 'flats'], [19.33, 'blind']], 3: [[20.26, 'blind']] },
  plain: [['W', 0, null, -0.8, 3.4, 0, 0xbdb4a4], ['E', 0, null, -0.8, 3.4, 0, 0x4a4540]],
  panes: [['W', 0.1, 1, 0, 2.5, 0.05, DOOR], ['W', 2, 3.4, 0, 2.5, 0.05, DOOR], ['W', 6.4, 7.2, 0, 2.5, 0.05, DOOR], ['W', 8, 10.8, 0, 2.7, 0.05, DOOR]],
  boxes: [
    ...times(4, (k) => [...bay(1.6, 9.9, 3.4 + 2.9 * k), ...bay(11.5, 20.1, 3.4 + 2.9 * k)]), ['W', 1.6, 9.9, 14.75, 15.7, 0, 1.5, CREAM], ['W', 11.5, 20.1, 14.75, 15.7, 0, 1.5, CREAM],
    ...[[11, 11.4], [13.95, 14.5], [17.15, 17.9]].map(([u, z]) => ['W', u, z, -0.8, 3.15, 0, 0.14, BROWN]), ['W', 19.6, 20.24, -0.8, 3.15, 0, 0.08, 0x1d4247], ['W', 11.4, 19.6, 2.7, 3.15, 0, 0.1, BROWN], ['W', 12.75, 13.9, 0, 2.65, 0, 0.07, 0x6e2a22],
    ...[1.2, 4.6, 8.2, 11.8, 15.4, 18.6].map((u) => ['E', u, u + 0.5, -0.8, 3.4, 0, 0.12, 0xcfc6b5]),
  ],
  rails: times(4, (k) => [['W', 1.65, 9.85, 3.4 + 2.9 * k + 0.7, 0.3, 1.44, 'bars', 0x4a3b36], ['W', 11.55, 20.05, 3.4 + 2.9 * k + 0.7, 0.3, 1.44, 'bars', 0x4a3b36]]).concat([['W', 8, 10.8, 0, 1.3, 0.12, 'bars', 0xe6e6e0], ['E', 0.1, 3, 0, 2, 0.6, 'bars', 0x232323]]),
  cloths: [['W', 1.7, 9.8, 6.1, 2, 1.3, 0xb8782c], ['W', 11.6, 20, 6.1, 2, 1.4, 0xb9aa9b], ['W', 1.7, 9.8, 9, 1.4, 0.5, 0xb9873f], ['W', 11.6, 20, 9, 1.2, 0.4, 0xc4bbab], ['W', 1.7, 9.8, 11.9, 1.1, 0.3, 0xc09a5c], ['W', 11.6, 20, 11.9, 1.3, 0.4, 0xc4bbab], ['W', 11.6, 20, 14.7, 1.6, 0.5, 0xc9c1b2], ['W', 11.6, 20, 3.1, 1.7, 0.4, 0xd8d0bf, 0.16], ['W', 2.6, 8.4, 3.1, 1.4, 0.3, 0xcfc6b4]],
  hedges: [['E', 3.1, 19.2, 0.6, 2.3]],
  boards: [...times(4, (k) => [['W', 2, 9.5, 3.42 + 2.9 * k, 5.9 + 2.9 * k, 0.04, 'dark'], ['W', 11.9, 19.7, 3.42 + 2.9 * k, 5.9 + 2.9 * k, 0.04, 'dark']]), ['W', 4.2, 6.3, 0, 2.6, 0.06, 'roller'], ['W', 11.45, 12.7, 0.25, 2.65, 0.07, 'books', 0.3], ['W', 14.55, 17.1, 0.25, 2.65, 0.07, 'books', 0.3], ['W', 17.95, 19.55, 0.25, 2.65, 0.07, 'books', 0.3], ['W', 18.35, 20.15, 1.75, 2.65, 0.16, 'selida', 0.1]],
  pictures: { dark: [360, 120, behind('#6f665c', [[0.04, 0.2, 0.5], [0.3, 0.46, 0], [0.56, 0.72, 0.3], [0.82, 0.96, 1]], '#8d7f6e')], roller: [140, 170, roller], books: [200, 240, books], selida: [230, 115, selida] },
  glows: [['W', 17, 1.3, 3.2, 2.8, 2.2, 1.5]],
};

const BUTTER = 0xe2d3ad, BLUE = 0xa5afbc, STONE = 0xd9d2c4, BARS = 0x7f9fb0, BASE = 0xb39c90;
function mural(g, w, h) { // the children's painting on the wall beside the gate, near enough
  ground(g, w, h, '#a9bd86'), (g.fillStyle = '#a3342d'), g.fillRect(w * 0.04, h * 0.12, w * 0.92, h * 0.76); const blob = (x, y, r, col) => { (g.fillStyle = col), g.beginPath(), g.arc(w * x, h * y, r, 0, 7), g.fill(); };
  (g.fillStyle = '#c9b06a'), g.beginPath(), g.ellipse(w * 0.3, h * 0.85, w * 0.24, h * 0.3, 0, Math.PI, 0), g.fill(), blob(0.77, 0.42, h * 0.17, '#e5a92e'), (g.strokeStyle = '#e9d9b3'), (g.lineWidth = 7), g.beginPath(), g.moveTo(w * 0.06, h * 0.7), g.quadraticCurveTo(w * 0.3, h * 0.2, w * 0.55, h * 0.7), g.quadraticCurveTo(w * 0.7, h * 0.95, w * 0.94, h * 0.75), g.stroke();
  for (let k = 0; k < 8; k++) g.save(), g.translate(w * 0.77, h * 0.42), g.rotate(k * 0.785), (g.fillStyle = '#e5a92e'), g.fillRect(h * 0.2, -3, h * 0.1, 6), g.restore(); (g.fillStyle = '#4c7a4f'), g.fillRect(w * 0.1, h * 0.2, w * 0.12, h * 0.16), g.fillRect(w * 0.56, h * 0.62, w * 0.1, h * 0.2);
}
function pupils(g, w, h) {
  ground(g, w, h, '#c9c9c2'), (g.fillStyle = '#efeee8'), g.fillRect(5, 5, w - 10, h - 10); says(g, 'ΥΠΟΥΡΓΕΙΟ ΠΑΙΔΕΙΑΣ, ΕΡΕΥΝΑΣ & ΘΡΗΣΚΕΥΜΑΤΩΝ', w / 2, h * 0.17, w * 0.9, 'plain', h * 0.115, '#3a3b40'), (g.fillStyle = '#6d6e72'), g.fillRect(w * 0.1, h * 0.29, w * 0.8, 2);
  (g.strokeStyle = '#6b2f35'), (g.lineWidth = 5), g.beginPath(), g.arc(w * 0.12, h * 0.64, h * 0.19, 0, 7), g.stroke(), (g.fillStyle = '#8a5a5c'), g.beginPath(), g.arc(w * 0.12, h * 0.64, h * 0.1, 0, 7), g.fill();
  says(g, '15ο ΟΛΟΗΜΕΡΟ', w * 0.59, h * 0.5, w * 0.6, 'plain', h * 0.22, '#33343a'), says(g, 'ΔΗΜΟΤΙΚΟ ΣΧΟΛΕΙΟ ΑΘΗΝΑΣ', w * 0.59, h * 0.77, w * 0.72, 'plain', h * 0.2, '#33343a');
}
function tall(g, w, h) { ground(g, w, h, '#e9e4d8'); const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#2b3239'), f.addColorStop(1, '#4e5a63'), (g.fillStyle = f), g.fillRect(9, 9, w - 18, h - 14), (g.fillStyle = '#8a8f8d'), g.fillRect(w / 2 - 3, 9, 6, h - 14), g.fillRect(9, h * 0.36, w - 18, 5), (g.fillStyle = 'rgba(225,225,215,.35)'), g.fillRect(12, 12, w * 0.3, h * 0.3); }
function cellar(g, w, h) { ground(g, w, h, '#23282d'), (g.fillStyle = '#6f7d86'); for (let k = 0; k <= 7; k++) g.fillRect((w * k) / 7 - 1.5, 0, 3, h); g.fillRect(0, 0, w, 4), g.fillRect(0, h * 0.5, w, 3), g.fillRect(0, h - 4, w, 4); }
const flagged = (g, w, h) => { for (let k = 0; k < 9; k++) (g.fillStyle = k % 2 ? '#f2f2ee' : '#2a5cab'), g.fillRect(0, (h * k) / 9, w, h / 9 + 1); (g.fillStyle = '#2a5cab'), g.fillRect(0, 0, w * 0.4, (h * 5) / 9), (g.fillStyle = '#f2f2ee'), g.fillRect(w * 0.16, 0, w * 0.08, (h * 5) / 9), g.fillRect(0, (h * 2) / 9, w * 0.4, h / 9); };
const FROM = [15.75 - 13, 15.75 - 10.1, 15.75 - 7.4, 15.75 - 4.5], ROW = [...FROM, ...FROM.map((u) => 31.5 - u)], SIDE = [3.1, 7.1, 10.9, 13.7, 17.6, 21.8], CELLAR = 0xa3a9b8;
const school = {
  name: 'kyriakou-venizelou primary', at: AT, seed: 9187, levels: 2, gf: 7.6, fh: 4.4, back: 0, first: 9, paint: BUTTER,
  ring: [[-28.9, -53.1, 2], [-4.9, -46, 1], [-12.4, -15.4, 1], [-36.7, -21.3, 2]],
  frames: { N: { wall: 0 }, E: { wall: 1 }, S: { wall: 2 }, gate: { wall: 1, from: [14.4, 4.5], to: [17.6, 4.5] } },
  storeys: { 1: [[12.8, 'blind'], [18.7, 'blind', { tint: BLUE }], [31.51, 'blind']], 2: [[25.01, 'blind']] },
  plain: [['E', 0, null, -0.8, 7.6, 0, BUTTER], ['S', 0, null, -0.8, 7.6, 0, BUTTER], ['N', 0, null, -0.8, 7.6, 0, BUTTER]],
  panes: [['E', 14.7, 16.8, 2.2, 5.3, 0.24, DOOR]],
  boxes: [
    ['E', -0.08, 31.6, -0.8, 3.75, 0, 0.1, CELLAR], ['S', 0, 25, -0.8, 3.75, 0, 0.1, CELLAR], ['E', -0.08, 31.6, 3.75, 3.95, 0, 0.16, 0xc9a48f], ['S', 0, 25, 3.75, 3.95, 0, 0.16, 0xc9a48f], ['S', 6.4, 7.8, -0.4, 2.7, 0.1, 0.14, 0x8fa3a6], ['E', -0.08, 31.6, 7.35, 7.6, 0, 0.14, STONE], ['S', 0, 25, 7.35, 7.6, 0, 0.14, STONE],
    ['E', 12.8, 18.7, -0.8, 7.3, 0, 0.2, 0xc6cbd0], ['E', 12.8, 13.35, 7.6, 11.9, 0, 0.2, STONE], ['E', 18.15, 18.7, 7.6, 11.9, 0, 0.2, STONE], ['E', 13, 18.5, 12.5, 14.2, -0.9, -0.3, 0xe2ddd0], ...[12.7, 13.7, 17.1, 18.1].map((u) => ['E', u, u + 0.7, 12.5, 14.7, -1, -0.1, 0xe9e4d8]),
    ['E', 14.2, 14.7, 2, 5.6, 0.2, 0.5, STONE], ['E', 16.8, 17.3, 2, 5.6, 0.2, 0.5, STONE], ['E', 14, 17.5, 5.6, 6, 0.2, 0.6, STONE], ...[0, 1, 2, 3, 4].map((k) => ['E', 14.1, 17.4, -0.8, 2 - 0.42 * k, 0.2 + 0.35 * k, 0.55 + 0.35 * k, 0xcfc8ba]),
    ...ROW.flatMap((u) => [['E', u - 0.85, u + 0.85, 11.05, 11.25, 0, 0.22, STONE], ['E', u - 0.7, u + 0.7, 8.2, 8.34, 0, 0.12, STONE], ['E', u - 0.7, u + 0.7, 4.3, 4.44, 0, 0.12, STONE]]), ...SIDE.flatMap((u) => [['S', u - 0.85, u + 0.85, 11.05, 11.25, 0, 0.22, STONE], ['S', u - 0.7, u + 0.7, 8.2, 8.34, 0, 0.12, STONE], ['S', u - 0.7, u + 0.7, 4.3, 4.44, 0, 0.12, STONE]]),
    // the wall of the yard and the posts of its fence
    ['S', 0, 29.4, -0.8, 0.8, 4.4, 4.62, 0xb5ad99], ['E', -4.6, 11, -0.8, 0.5, 4.4, 4.62, BASE], ['E', 22, 31.4, -0.8, 0.5, 4.4, 4.62, BASE], ['E', 11, 14.2, -0.8, 1.85, 4.35, 4.65, 0xa9bd86], ['E', 17.8, 22, -0.8, 1.85, 4.35, 4.65, 0xa9bd86], ['E', 13.75, 14.2, -0.8, 2.1, 4.3, 4.75, BASE], ['E', 17.8, 18.25, -0.8, 2.1, 4.3, 4.75, BASE],
    ...[-4.6, -2, 0.6, 3.2, 5.8, 8.4, 11, 22, 24.6, 27.2, 29.8, 31.2].map((u) => ['E', u - 0.06, u + 0.06, 0.45, 2.95, 4.43, 4.6, BARS]), ...times(12, (k) => [['S', 0.1 + 2.6 * k, 0.24 + 2.6 * k, 0.75, 2.95, 4.43, 4.6, BARS]]), ['E', -4.6, 11, 2.88, 2.95, 4.48, 4.55, BARS], ['E', 22, 31.3, 2.88, 2.95, 4.48, 4.55, BARS], ['S', 0, 29.4, 2.88, 2.95, 4.48, 4.55, BARS],
    ['E', 14.2, 14.3, -0.4, 3.9, 4.45, 4.55, BARS], ['E', 17.7, 17.8, -0.4, 3.9, 4.45, 4.55, BARS],
  ],
  rails: [['S', 0, 29.4, 0.75, 2.15, 4.51, 'bars', BARS], ['E', -4.6, 11, 0.45, 2.45, 4.51, 'bars', BARS], ['E', 22, 31.3, 0.45, 2.45, 4.51, 'bars', BARS], ['E', 11, 14.2, 1.85, 1.1, 4.51, 'bars', BARS], ['E', 17.8, 22, 1.85, 1.1, 4.51, 'bars', BARS], ['E', 14.3, 17.7, -0.1, 2.4, 4.51, 'bars', BARS]],
  sweeps: [{ path: [['S', 0], ['S'], ['E'], ['N']], col: 0xd5cdbd, profile: [[0, 11.7], [0.75, 11.95], [0.8, 12.15], [0, 12.18]] }, { path: [['S', 0], ['S'], ['E'], ['N']], col: 0x96604a, profile: [[0.9, 12.15], [0.92, 12.27], [-5, 13.9], [-5, 12.2]] }],
  boards: [...ROW.flatMap((u) => [['E', u - 0.62, u + 0.62, 8.34, 10.6, 0.04, 'tall'], ['E', u - 0.62, u + 0.62, 4.44, 6.7, 0.04, 'tall']]), ...SIDE.flatMap((u) => [['S', u - 0.62, u + 0.62, 8.34, 10.6, 0.04, 'tall'], ['S', u - 0.62, u + 0.62, 4.44, 6.7, 0.04, 'tall']]), ...ROW.map((u) => ['E', u - 0.6, u + 0.6, 1.5, 3.1, 0.13, 'cellar']), ...SIDE.filter((u) => u !== 7.1).map((u) => ['S', u - 0.6, u + 0.6, 1.5, 3.1, 0.13, 'cellar']), ['E', 15.13, 16.37, 8.34, 10.6, 0.05, 'tall'],
    ['E', 11, 13.7, 0.15, 1.75, 4.68, 'mural'], ['E', 18.3, 21.9, 0.15, 1.75, 4.68, 'mural'], ['gate', 0, 3.2, 2.85, 3.85, 0.08, 'pupils', 0.05], ['gate', 0.1, 3.1, 2.4, 2.78, 0.08, 'small', 0.05], ['E', 17, 18.5, 5.9, 6.9, 0.75, 'flagged']],
  street: [['clear', 'S', 10.9, 5.6, 2.5, 'tree'], ['clear', 'S', 19.4, 6, 2.5, 'tree'], ['clear', 'S', 27.8, 6.3, 2.5, 'tree'], ['mulberry', 'S', 26.5, 2, 1.2], ['mulberry', 'E', 4.6, 2.5, 1.2], ['orange', 'E', 8.7, 2.5, 1.3], ['orange', 'E', 11.7, 2.4, 1.3], ['mulberry', 'E', 18.6, 2.5, 1.1], ['plane', 'E', 22.5, 2.5, 1], ['mulberry', 'E', 27.4, 2.5, 1.1]],
  pictures: { cellar: [80, 106, cellar], tall: [90, 164, tall], mural: [330, 160, mural], pupils: [400, 125, pupils], small: plate(300, 38, '#b9b4ae', [['15ο ΝΗΠΙΑΓΩΓΕΙΟ ΑΘΗΝΑΣ', 0.54, 'plain', 23, '#3a3b40']]), flagged: [90, 60, flagged] },
};

const WHITE = 0xe9e6de, PIER = 0xa9b0c0, ROSE = 0xb98f85, HIGH = 5.2;
function strip(g, w, h) { // a row of windows between two pillars; those at its ends reach lower down
  ground(g, w, h, '#e4e0d6'); const n = 5, b = w / n; for (let k = 0; k < n; k++) { const low = k === 0 || k === n - 1, t = h * (low ? 0.98 : 0.68), f = g.createLinearGradient(0, 0, w * 0.2, h); f.addColorStop(0, '#8fa0b4'), f.addColorStop(1, '#5c6b80'), (g.fillStyle = '#c3c4c0'), g.fillRect(k * b + 2, 3, b - 4, t - 3), (g.fillStyle = f), g.fillRect(k * b + 6, 7, b - 12, t * (low ? 0.62 : 0.88)), low && g.fillRect(k * b + 6, h * 0.72, b - 12, h * 0.21); if (k === 3) (g.fillStyle = '#262a30'), g.fillRect(k * b + 6, 7, b * 0.5, t * 0.88); }
}
function pierced(g, w, h) { ground(g, w, h, '#e4e1d8'); const r = dice(13); (g.fillStyle = '#34363a'); for (let y = 2, k = 0; y < h - 4; y += 9, k++) for (let x = k % 2 ? 2 : 9; x < w; x += 15) if (r() < 0.86) g.fillRect(x, y, 10, 5.5); }
function creature(g, w, h) { // the figure that the whole wall is painted with
  ground(g, w, h, '#dedbd2'); const r = dice(77), f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#7fa899'), f.addColorStop(0.35, '#8f9896'), f.addColorStop(0.75, '#8fae7c'), f.addColorStop(1, '#8a9a88'), (g.fillStyle = f), g.fillRect(w * 0.12, h * 0.02, w * 0.78, h * 0.94);
  for (let y = 0; y < h; y += 7) for (const s of [0, 1]) { const b = w * (0.05 + 0.16 * r()); (g.fillStyle = r() < 0.5 ? '#dedbd2' : ['#8fb0a2', '#9fa7a2', '#7fa38f'][Math.floor(3 * r())]), g.fillRect(s ? w - b : 0, y, b, 5); }
  for (let k = 0; k < 330; k++) (g.fillStyle = ['#7f8fae', '#b98f97', '#8fae9a', '#d8d4c6', '#6f7686', '#a9a27f'][k % 6]), g.beginPath(), g.ellipse(w * (0.06 + 0.86 * r()), h * (0.8 + 0.17 * r()), 5 + 5 * r(), 4 + 3 * r(), r() * 3, 0, 7), g.fill();
  (g.lineWidth = 3), (g.strokeStyle = '#4c5060'); const part = (col, draw) => { g.beginPath(), draw(), (g.fillStyle = col), g.fill(), g.stroke(); };
  part('#8d97ae', () => (g.moveTo(w * 0.27, h * 0.57), g.lineTo(w * 0.75, h * 0.57), g.lineTo(w * 0.72, h * 0.81), g.lineTo(w * 0.62, h * 0.81), g.quadraticCurveTo(w * 0.52, h * 0.64, w * 0.4, h * 0.8), g.lineTo(w * 0.29, h * 0.8), g.closePath()));
  part('#4b5a8c', () => g.ellipse(w * 0.51, h * 0.51, w * 0.24, h * 0.12, 0, 0, 7)), part('#d6cfc6', () => (g.moveTo(w * 0.32, h * 0.41), g.quadraticCurveTo(w * 0.38, h * 0.33, w * 0.42, h * 0.26), g.quadraticCurveTo(w * 0.53, h * 0.14, w * 0.62, h * 0.27), g.quadraticCurveTo(w * 0.69, h * 0.34, w * 0.71, h * 0.41), g.quadraticCurveTo(w * 0.5, h * 0.48, w * 0.32, h * 0.41)));
  part('#c9a9a6', () => (g.moveTo(w * 0.41, h * 0.27), g.quadraticCurveTo(w * 0.53, h * 0.13, w * 0.63, h * 0.27), g.quadraticCurveTo(w * 0.52, h * 0.31, w * 0.41, h * 0.27))), part('#d6cfc6', () => (g.ellipse(w * 0.4, h * 0.545, w * 0.13, h * 0.028, 0.08, 0, 7))), part('#e6e2da', () => g.arc(w * 0.55, h * 0.515, w * 0.045, 0, 7));
}
const rooms = (g, w, h) => { ground(g, w, h, '#d9cfa6'), (g.fillStyle = 'rgba(40,40,40,.35)'), g.fillRect(0, 0, w, h * 0.2); for (let k = 0; k < 4; k++) (g.fillStyle = '#dfe0da'), g.fillRect(w * (0.03 + 0.25 * k), h * 0.24, w * 0.19, h * 0.4), (g.fillStyle = '#55626a'), g.fillRect(w * (0.04 + 0.25 * k), h * 0.27, w * 0.08, h * 0.34), g.fillRect(w * (0.13 + 0.25 * k), h * 0.27, w * 0.08, h * 0.34); };
const BAYS = [[0.55, 4.1], [4.65, 8], [8.65, 15.65], [16.35, 23.2], [24, 31], [36.8, 43.6]];
const lyceum = {
  name: 'kyriakou-venizelou school', at: AT, seed: 9225, levels: 5, gf: HIGH, fh: 3.2, back: 0, first: 9, paint: WHITE,
  // The house of the map is the whole yard: only its long high wing stands here, and the low one with the galleries leans on it as boxes.
  ring: [[-64.5, -9.6, 1], [-21.7, 1.2, 1], [-25.6, 16.7, 2], [-47, 11.3, 2], [-68.4, 5.9, 0]],
  frames: { N: { wall: 0 }, B: { wall: 1 }, S1: { wall: 2 }, G: { wall: 0, from: [-6.3, -27], to: [-6.3, -0.2] }, R: { wall: 0, from: [-8, -27.2], to: [-8, -0.3] }, Y: { wall: 0, from: [-13, -38], to: [-13, 0] } },
  storeys: { 0: [[44.14, 'blind']], 1: [[15.98, 'blind']] },
  plain: [['N', 0, null, -0.8, HIGH, 0, WHITE], ['B', 0, null, -0.8, HIGH, 0, WHITE], ['S1', 0, null, -0.8, HIGH, 0, WHITE]],
  panes: [['N', 8.7, 15.6, 0, 3.7, 0.04, DOOR, 0, 3]],
  boxes: [
    ...[[0, 0.5], [4.12, 4.6], [8.05, 8.6], [15.7, 16.3], [23.25, 23.95], [31.1, 36.7], [43.7, 44.14]].map(([a, z]) => ['N', a, z, -0.8, 18.1, 0, 0.22, PIER]), ['N', -0.1, 44.2, 18, 18.3, -0.25, 0.26, WHITE], ['B', 0, 15.98, 18, 18.3, -0.25, 0.1, WHITE],
    // the low wing: its rooms, the galleries before them and the wall with the painting
    ['N', -6.3, 0, -0.8, 9.2, -27, -0.3, 0xd9cfa6], ['N', -8.1, 0, -0.8, 9.5, -0.3, 0, WHITE], ['N', -8.3, 0.3, 9.2, 9.75, -27.6, -0.02, WHITE], ['N', -8.1, -6.3, 2.75, 3.1, -27.4, -0.3, WHITE], ['N', -8.1, -6.3, 5.95, 6.3, -27.4, -0.3, WHITE],
    ...times(7, (k) => [['N', -7.9, -7.72, -0.8, 9.2, -4.3 * k - 1.2, -4.3 * k - 1.02, ROSE]]), ...[3.1, 6.3].flatMap((y) => [['N', -8.1, -8, y + 0.95, y + 1.05, -27.4, -0.3, ROSE]]),
    // the wall along the street, and the older low house with tiles behind it
    ['Y', 24.8, 38, 0.9, 2.6, -0.25, 0, 0xc69b8c], ['Y', 24.8, 38, -0.8, 0.9, -0.25, 0.03, 0x8d8a86], ['Y', 13.6, 18.2, 2.5, 2.65, -1.2, 0.3, ROSE], ['N', -13, -8.1, -0.8, 2.6, -0.25, 0, 0xc69b8c], ['Y', 2, 13.5, -0.8, 2.9, -0.4, 0, 0x7e7a76], ['Y', 2.8, 12.8, 0.7, 2.1, 0, 0.06, 0x7a4f3c], ...[7.7, 10.2, 12.7].map((u) => ['Y', u, u + 0.12, 0.6, 2.2, 0, 0.1, ROSE]), ['Y', 13.5, 24.8, 0.05, 0.2, -0.2, -0.1, ROSE], ['Y', 13.5, 24.8, 2, 2.12, -0.2, -0.1, ROSE],
    ['N', -7, 0, -0.8, 4.4, -33.7, -27.7, 0xd8cdb4], ['N', -7.3, 0.2, 4.4, 4.7, -33.9, -27.65, 0xa5604a], ['N', -6, -1, 4.7, 5.3, -32.8, -28.6, 0xa5604a],
  ],
  rails: [['R', 0, null, 3.1, 0.95, 0, 'bars', ROSE], ['R', 0, null, 6.3, 0.95, 0, 'bars', ROSE], ['Y', 18.2, 24.8, 0.1, 2, -0.12, 'bars', ROSE]],
  street: [['clear', 'Y', 4.7, 3.4, 2.5, 'tree'], ['clear', 'Y', 21.7, 3.1, 2.5, 'tree'], ['clear', 'N', -4, 3, 4, 'tree']],
  boards: [...times(4, (k) => BAYS.map(([a, z]) => ['N', a, z, HIGH + 0.75 + 3.2 * k, HIGH + 2.55 + 3.2 * k, 0.04, 'strip'])), ...[[0.5, 4.12], [4.6, 8.05], [16.3, 23.25], [23.95, 31.1], [36.7, 43.7]].map(([a, z]) => ['N', a, z, 3.95, 4.75, 0.04, 'pierced']), ['N', -6.6, -0.5, 2.3, 9.05, 0.04, 'creature'], ...times(3, (k) => times(3, (j) => [['G', 0.4 + 8.9 * j, 8.8 + 8.9 * j, [-0.2, 3.1, 6.3][k], [2.7, 5.9, 9.15][k], 0.04, 'rooms']]))],
  pictures: { strip: [440, 116, strip], pierced: [420, 56, pierced], creature: [400, 442, creature], rooms: [330, 108, rooms] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '25_22': { 32184: cafe, 32183: bookshop }, '24_22': { 9187: school, 9225: lyceum } };
