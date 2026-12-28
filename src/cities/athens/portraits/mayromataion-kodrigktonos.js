// Μαυροματαίων with Κοδριγκτώνος and Ιωάννου Δροσοπούλου, measured on panoramas of 2022 and 2023 (Mapillary 2588434217961290, 787416726245756, 788147066255446, 800103228381097, 805271797872345, 1101540350486477,
// 1301866817013997, 1905736442958791, 458786682926922, 965914980789502, 413225360637859, 1444798735951845, 2952968811671472, 803963370839489, 125668003589013) that tools/fronts-flat.py straightened. See src/world/portrait.js for what the numbers are. The map has the low hall with the murals as six storeys.
import { DOOR, ground, says } from './draw.js';

const AT = [-125, -2209];
/** Pictures at k of the size that they are drawn at: all of a corner have to go on one small canvas. The signs, which one reads, and the murals stay as they are. */
const smaller = (k, all) => Object.fromEntries(Object.entries(all).map(([name, [w, h, draw]]) => [name, SIGNS.includes(name) ? [w, h, draw] : [Math.round(w * k), Math.round(h * k), (g) => (g.scale(k, k), draw(g, w, h))]]));
const SIGNS = ['mosaicA', 'mosaicB', 'lilacA', 'lilacB', 'skull', 'doctor', 'estate', 'coiffures', 'school', 'tours', 'opapA', 'opapB', 'bakery', 'stores', 'pool'];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const long = (ring, i) => { const [a, b] = [ring[i], ring[(i + 1) % ring.length]]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
const blind = (ring, ...walls) => Object.fromEntries(walls.map((i) => [i, [[long(ring, i), 'blind']]]));
const up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();
const rect = (g, x, y, w, h, col) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const shade = (g, w, h, ...cols) => { const f = g.createLinearGradient(0, 0, w * 0.3, h); cols.forEach((c, k) => f.addColorStop(k / (cols.length - 1), c)), (g.fillStyle = f), g.fillRect(0, 0, w, h); };
/** A window in its frame, n leaves wide; shut: how far each leaf's shutter is down. */
const sash = (n, frame, glass, shut, slat, edge = 7) => (g, w, h) => {
  ground(g, w, h, frame); const d = (w - 2 * edge) / n;
  for (let k = 0; k < n; k++) {
    const x = edge + d * k + 2, W = d - 4, H = h - 2 * edge, s = H * (shut[k % shut.length] || 0), f = g.createLinearGradient(x, 0, x + W * 0.5, h);
    f.addColorStop(0, glass), f.addColorStop(1, '#2b3238'), (g.fillStyle = f), g.fillRect(x, edge, W, H);
    if (s) { rect(g, x, edge, W, s, slat), (g.fillStyle = 'rgba(40,38,34,.28)'); for (let y = edge + 4; y < edge + s; y += 6) g.fillRect(x, y, W, 1.6); }
  }
};
function tags(g, x0, y0, w, h, inks, seed, n, thick = 3) {
  const r = dice(seed); g.lineCap = g.lineJoin = 'round';
  for (let k = 0; k < n; k++) { let x = x0 + (w * (k + 0.2 * r())) / n, y = y0 + h * (0.35 + 0.35 * r()); g.strokeStyle = inks[k % inks.length], g.lineWidth = thick * (0.7 + 0.6 * r()), g.beginPath(), g.moveTo(x, y); for (let q = 0; q < 6; q++) { const X = x + (w / n) * 0.2 * r(), Y = y0 + h * (0.15 + 0.7 * r()); g.quadraticCurveTo(x + 9, Y, X, (y + Y) / 2), (x = X), (y = Y); } g.stroke(); }
}
/** Fat letters that nobody can read. */
function piece(g, x, y, w, h, fill, line, seed) {
  const r = dice(seed), n = Math.max(3, Math.round(w / h / 0.4)), d = w / n; g.lineJoin = g.lineCap = 'round';
  for (let k = 0; k < n; k++) {
    const X = x + d * (k + 0.5), Y = y + h * (0.46 + 0.1 * r()), a = d * (0.56 + 0.1 * r()), b = h * (0.4 + 0.1 * r()), t = 0.25 * (r() - 0.5), pts = up(9, (q) => [[X + a * Math.cos(0.7 * q) * (0.8 + 0.4 * r()) + b * t * Math.sin(0.7 * q), Y + b * Math.sin(0.7 * q) * (0.8 + 0.35 * r())]]);
    g.beginPath(), pts.forEach(([p, q], m) => g[m ? 'lineTo' : 'moveTo'](p, q)), g.closePath(), (g.fillStyle = fill), g.fill(), (g.strokeStyle = line), (g.lineWidth = h * 0.06), g.stroke();
    g.lineWidth = h * 0.08, g.beginPath(), g.moveTo(X - a * 0.2, Y - b * (0.5 * r())), g.lineTo(X + a * (0.35 * r()), Y - b * 0.1 * r()), r() > 0.4 && g.lineTo(X - a * 0.1, Y + b * 0.45), g.stroke(), (g.strokeStyle = 'rgba(255,255,255,.35)'), (g.lineWidth = h * 0.03), g.beginPath(), g.moveTo(X - a * 0.6, Y - b * 0.2), g.lineTo(X - a * 0.4, Y - b * 0.6), g.stroke();
  }
}
const slats = (g, w, h, col, step = 7) => { ground(g, w, h, col), (g.fillStyle = 'rgba(0,0,0,.22)'); for (let y = 0; y < h; y += step) g.fillRect(0, y, w, 2); };
const scrawl = (g, x, y, w, h, n, col, seed) => { const r = dice(seed); (g.fillStyle = col); for (let k = 0; k < n; k++) for (let u = 0; u < 0.96; ) { const l = 0.05 + 0.12 * r(); g.fillRect(x + w * u, y + (h * (k + 0.2)) / n, w * Math.min(l, 1 - u), (h * 0.5) / n), (u += l + 0.03); } };
/** A balcony from a to z, open at its front and its ends. */
const ledge = (f, a, z, y, d, slab, bar, iron, high = 0.9, thick = 0.2) => ({
  boxes: [[f, a, z, y - thick, y, 0, d, slab], [f, a, z, y + high - 0.02, y + high + 0.04, d - 0.09, d - 0.02, iron], ...[a, z - 0.05].flatMap((u) => [[f, u, u + 0.05, y + high - 0.02, y + high + 0.04, 0, d - 0.05, iron], [f, u, u + 0.05, y + high / 2, y + high / 2 + 0.03, 0, d - 0.05, iron]])],
  rails: [[f, a, z, y, high, d - 0.05, bar, iron]],
});

/* South: the low hall behind its painted wall */
const ORANGE = 0xd57a2e, SKY = 0x93a9c6, CEMENT = 0xb1aaa0, TINROOF = 0xb7b2a4;
const hallRing = [[5.7, 16.8, 1], [31.3, 21.8, 2], [24.3, 57.5, 2], [-1.3, 52.6, 1]], NH = long(hallRing, 0), WH = long(hallRing, 3);
/** Stained glass in house paint: crooked cells with black joints, and among them an arch of colours, a ladder, a wheel, a sun. */
const mosaic = (seed, sun) => (g, w, h) => {
  const r = dice(seed), cols = ['#2c4f9c', '#3c6bb5', '#c23a32', '#e3b93a', '#d9d5c9', '#a7a3c4', '#7d6fa8', '#d9782f', '#2c4f9c', '#b9b4cc'], nx = Math.round(w / 34), ny = 5, at = Array.from({ length: (nx + 1) * (ny + 1) }, (_, k) => { const i = k % (nx + 1), j = Math.floor(k / (nx + 1)); return [((i + (i % nx ? 0.75 * (r() - 0.5) : 0)) * w) / nx, ((j + (j % ny ? 0.75 * (r() - 0.5) : 0)) * h) / ny]; });
  g.lineJoin = 'round', (g.strokeStyle = '#1b1c26'), (g.lineWidth = 3);
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const [a, b, c, d] = [at[j * (nx + 1) + i], at[j * (nx + 1) + i + 1], at[(j + 1) * (nx + 1) + i + 1], at[(j + 1) * (nx + 1) + i]], split = r() > 0.45;
    for (const pts of split ? [[a, b, c], [a, c, d]] : [[a, b, c, d]]) (g.fillStyle = cols[Math.floor(r() * cols.length)]), g.beginPath(), g.moveTo(...pts[0]), pts.slice(1).forEach(([x, y]) => g.quadraticCurveTo(x + 9 * (r() - 0.5), y + 9 * (r() - 0.5), x, y)), g.closePath(), g.fill(), g.stroke();
  }
  if (sun) {
    for (let k = 0; k < 12; k++) (g.fillStyle = k % 2 ? '#c23a32' : '#e3b93a'), g.beginPath(), g.moveTo(w * 0.3, h * 0.5), g.arc(w * 0.3, h * 0.5, h * 0.47, 0.524 * k, 0.524 * k + 0.4), g.closePath(), g.fill(), g.stroke();
    (g.fillStyle = '#e8c64a'), g.beginPath(), g.arc(w * 0.3, h * 0.5, h * 0.26, 0, 7), g.fill(), g.stroke(), (g.fillStyle = '#1b1c26'); for (const d of [-0.09, 0.09]) g.beginPath(), g.arc(w * 0.3 + h * d, h * 0.44, h * 0.03, 0, 7), g.fill(); g.beginPath(), g.arc(w * 0.3, h * 0.52, h * 0.13, 0.3, 2.84), g.stroke();
    (g.fillStyle = '#c23a32'), g.beginPath(), g.moveTo(w * 0.72, h * 0.75), g.bezierCurveTo(w * 0.56, h * 0.45, w * 0.64, h * 0.15, w * 0.72, h * 0.36), g.bezierCurveTo(w * 0.8, h * 0.15, w * 0.88, h * 0.45, w * 0.72, h * 0.75), g.fill(), g.stroke();
    return;
  }
  ['#c23a32', '#d9782f', '#e3b93a', '#d9d5c9', '#3c6bb5'].forEach((c, k) => { (g.strokeStyle = c), (g.lineWidth = 8), g.beginPath(), g.arc(w * 0.2, h * 0.62, h * (0.52 - 0.075 * k), Math.PI, 0), g.stroke(); });
  (g.strokeStyle = '#1b1c26'), (g.lineWidth = 2.5), g.beginPath(), g.arc(w * 0.2, h * 0.62, h * 0.56, Math.PI, 0), g.stroke();
  (g.fillStyle = '#b3a9d0'), g.beginPath(), g.ellipse(w * 0.46, h * 0.5, h * 0.3, h * 0.36, 0.3, 0, 7), g.fill(), g.stroke(), (g.fillStyle = '#e3b93a'), g.beginPath(), g.arc(w * 0.41, h * 0.56, h * 0.17, 0, 7), g.fill(), g.stroke();
  for (const [x, c] of [[0.68, '#e3b93a'], [0.72, '#e3b93a']]) rect(g, w * x, h * 0.18, 6, h * 0.7, c); for (let k = 0; k < 6; k++) rect(g, w * 0.665, h * (0.26 + 0.1 * k), w * 0.066, 6, '#c23a32');
  (g.strokeStyle = '#e3b93a'), (g.lineWidth = 6), g.beginPath(), g.arc(w * 0.89, h * 0.42, h * 0.2, 0, 7), g.stroke(), (g.lineWidth = 2); for (let k = 0; k < 6; k++) g.beginPath(), g.moveTo(w * 0.89, h * 0.42), g.lineTo(w * 0.89 + h * 0.2 * Math.cos(k * 1.05), h * 0.42 + h * 0.2 * Math.sin(k * 1.05)), g.stroke();
};
/** Black, white and lilac, with green under them, torn like paper. */
const torn = (seed) => (g, w, h) => {
  const r = dice(seed); ground(g, w, h, '#8f88b6');
  const shards = (n, col, size, thin) => { (g.fillStyle = col); for (let k = 0; k < n; k++) { const x = w * r(), y = h * r(), a = 3.14 * r(), l = size * (0.4 + r()), c = Math.cos(a), s = Math.sin(a); g.beginPath(), g.moveTo(x, y); for (let q = 1; q < 7; q++) { const t = q < 4 ? q / 3 : (7 - q) / 3, o = (q < 4 ? 1 : -1) * l * thin * (0.3 + r()); g.lineTo(x + l * t * c - o * s, y + l * t * s + o * c); } g.closePath(), g.fill(); } };
  shards(16, '#6fbf6c', 60, 0.3), shards(46, '#cfcac6', 80, 0.32), shards(60, '#17171b', 85, 0.22), shards(24, '#d6d1cd', 34, 0.25), shards(12, '#7fce78', 20, 0.3), shards(40, '#17171b', 32, 0.18);
  rect(g, 0, h * 0.94, w, h * 0.06, 'rgba(60,56,60,.6)');
};
/** Athletes in red, orange and green, a wheel of yellow wedges and a green head in profile. */
const runners = (g, w, h) => {
  const r = dice(33), m = h / 130; shade(g, w, h, '#a8412f', '#c4472f', '#b8322f');
  for (let k = 0; k < 70; k++) { const x = w * r(), y = h * r(), l = (14 + 30 * r()) * m; (g.fillStyle = ['#d9782f', '#b02c33', '#4f8a4a', '#e0a63a', '#7c8fae', '#c23a32'][k % 6]), g.beginPath(), g.moveTo(x, y), g.lineTo(x + l, y - l * 0.4 * r()), g.lineTo(x + l * 0.8, y + l * 0.5), g.lineTo(x - l * 0.2, y + l * 0.4 * r()), g.fill(); }
  for (let k = 0; k < 9; k++) (g.fillStyle = k % 2 ? '#d9782f' : '#e8b840'), g.beginPath(), g.moveTo(w * 0.5, h * 0.62), g.arc(w * 0.5, h * 0.62, h * 0.42, 0.7 * k, 0.7 * k + 0.6), g.fill();
  g.lineCap = g.lineJoin = 'round', (g.lineWidth = 8 * m);
  for (const [x, c] of [[0.12, '#e0a63a'], [0.24, '#8fa3c0'], [0.36, '#e0a63a'], [0.68, '#4f8a4a']]) { const X = w * x, line = (...q) => { g.beginPath(), q.forEach(([i, j], n) => g[n ? 'lineTo' : 'moveTo'](X + i * m, j * m)), g.stroke(); }; (g.strokeStyle = g.fillStyle = c), g.beginPath(), g.arc(X + 6 * m, 26 * m, 8 * m, 0, 7), g.fill(), line([2, 38], [-3, 70]), line([-18, 60], [0, 44], [20, 56]), line([-24, 104], [-14, 84], [-3, 70], [18, 82], [12, 106]); }
  (g.fillStyle = '#3f7a48'), g.beginPath(), g.ellipse(w * 0.87, h * 0.46, h * 0.27, h * 0.34, -0.2, 0, 7), g.fill(), g.fillRect(w * 0.86, h * 0.6, h * 0.24, h * 0.4), (g.fillStyle = '#e0a63a'), g.beginPath(), g.ellipse(w * 0.855, h * 0.5, h * 0.16, h * 0.23, -0.2, 0, 7), g.fill(), rect(g, w * 0.84, h * 0.42, h * 0.1, h * 0.05, '#24352a'), rect(g, w * 0.84, h * 0.62, h * 0.12, h * 0.04, '#b02c33');
};
/** The same torn paper thinning out over lilac, and at the corner the green creature with its long arm. */
const creature = (g, w, h) => {
  ground(g, w, h, '#8f88b6'), g.save(), g.beginPath(), g.moveTo(0, 0), g.lineTo(w * 0.42, 0), g.lineTo(w * 0.36, h * 0.4), g.lineTo(w * 0.44, h), g.lineTo(0, h), g.clip(), torn(52)(g, w, h), g.restore();
  g.save(), g.beginPath(), g.rect(w * 0.5, h * 0.35, w * 0.14, h * 0.65), g.clip(), torn(88)(g, w, h), g.restore();
  g.lineCap = g.lineJoin = 'round';
  for (const [col, more] of [['#25307e', 13], ['#3fc46a', 0]]) { (g.strokeStyle = g.fillStyle = col); const go = (t, ...q) => { (g.lineWidth = t + more), g.beginPath(), q.forEach(([x, y], n) => g[n ? 'lineTo' : 'moveTo'](w * x, h * y)), g.stroke(); }; go(17, [0.64, 0.24], [0.74, 0.3], [0.86, 0.45]), go(12, [0.65, 0.3], [0.7, 0.42]), go(46, [0.88, 0.52], [0.84, 1.05]), go(34, [0.93, 0.22], [0.9, 0.5]), go(26, [0.93, 0.6], [0.96, 1.05]); }
  const r = dice(12); (g.strokeStyle = '#25307e'), (g.lineWidth = 2); for (let k = 0; k < 26; k++) { const x = w * (0.82 + 0.13 * r()), y = h * (0.3 + 0.65 * r()); g.beginPath(), g.moveTo(x, y), g.quadraticCurveTo(x + 8, y - 6, x + 4, y + 9), g.stroke(); }
};
const truss = (g, w, h) => { shade(g, w, h, '#8f9a92', '#cfd2b8', '#7f8a86'); (g.strokeStyle = '#4c5352'), (g.lineWidth = 2), g.beginPath(); for (let x = 0; x < w; x += 18) g.moveTo(x, h * 0.75), g.lineTo(x + 9, h * 0.35), g.lineTo(x + 18, h * 0.75); g.moveTo(0, h * 0.35), g.lineTo(w, h * 0.35), g.moveTo(0, h * 0.75), g.lineTo(w, h * 0.75), g.stroke(), (g.strokeStyle = '#d6d1c6'), (g.lineWidth = 5), g.strokeRect(0, 0, w, h), rect(g, w / 2 - 2, 0, 4, h, '#d6d1c6'); };
const hall = {
  name: 'mayromataion-kodrigktonos hall', at: AT, seed: 27496, levels: 2, gf: 3.4, fh: 1.7, back: 0, first: 9, paint: CEMENT, worn: 0.4, ring: hallRing,
  frames: { N: { wall: 0 }, W: { wall: 3 } }, storeys: blind(hallRing, 0, 1, 2, 3),
  plain: [['N', 0, null, -0.8, 3.4, 0, 0x9a9490], ['W', 0, null, -0.8, 3.4, 0, 0x8f8a86]], panes: [],
  boxes: [
    ['N', 0, NH + 0.1, 3.36, 3.5, 0, 0.14, 0xd6d1c6], ['W', 0, WH, 3.36, 3.5, 0, 0.14, 0xd6d1c6],
    // the field between two ribs of the hall is orange, the next one blue
    ...up(9, (k) => [...(k < 4 || k > 7 ? [['W', 0.12 + 4 * k, Math.min(3.72 + 4 * k, WH), 3.52, 5, 0, 0.05, k > 7 ? 0xc9ccd0 : k % 2 ? SKY : ORANGE]] : []), ...(k > 7 ? [] : [ ['W', 3.72 + 4 * k, 4.12 + 4 * k, 3.5, 5.05, 0, 0.16, 0xc3bdb0]])]),
    ['W', 31.9, 32.3, -0.6, 3.4, 0, 0.16, 0xc9ccd0], ['W', 35.9, WH, -0.6, 3.4, 0, 0.16, 0xc9ccd0], ['W', 32.3, 35.9, 2.6, 3.3, 0, 0.2, 0xe4e6e4],
    ['N', 15.4, 16.8, 0, 2.05, 0.02, 0.42, 0x9ba09c],
  ],
  // its roof of metal leans back from the eaves
  sweeps: [{ path: [['N', 0], ['N'], ['W', WH]], col: TINROOF, profile: [[0, 4.96], [0.55, 4.98], [0.55, 5.14], [-1.7, 6.9], [-7, 7.3]] }],
  boards: [
    ['W', 0.02, 7.9, 0, 3.36, 0.03, 'mosaicA'], ['W', 7.9, 15.8, 0, 3.36, 0.03, 'mosaicB'], ['W', 15.8, 30, 0, 3.36, 0.03, 'runners'], ['W', 30, 31.9, 0, 3.36, 0.03, 'flank'], ['W', 32.3, 35.9, 0, 2.6, 0.04, 'gate'], ['W', 32.3, 35.9, 2.62, 3.28, 0.22, 'pool', 0.05], ...up(4, (k) => [['W', 16.14 + 4 * k, 19.7 + 4 * k, 3.54, 4.94, 0.03, 'truss', 0.06]]), ['N', 0.02, NH / 2, 0, 3.36, 0.03, 'lilacA'], ['N', NH / 2, NH - 0.02, 0, 3.36, 0.03, 'lilacB'],
    ['N', 15.45, 16.75, 0.1, 2, 0.44, 'panel'],
  ],
  pictures: smaller(0.6, {
    mosaicA: [440, 212, mosaic(5)], mosaicB: [440, 212, mosaic(71, true)], lilacA: [600, 158, torn(9)], lilacB: [600, 158, creature], runners: [640, 150, runners], truss: [150, 60, truss],
    flank: [80, 140, (g, w, h) => { ground(g, w, h, '#8d8cb8'), rect(g, 0, 0, w * 0.4, h, '#d9b04a'), rect(g, w * 0.4, h * 0.45, w * 0.5, h * 0.1, '#b8322f'), scrawl(g, w * 0.5, h * 0.62, w * 0.36, h * 0.24, 4, '#b8322f', 7); }],
    gate: [170, 122, (g, w, h) => { ground(g, w, h, '#6f8fc0'), rect(g, w * 0.36, h * 0.04, w * 0.42, h * 0.96, '#22304a'), rect(g, w * 0.56, h * 0.04, 4, h, '#6f8fc0'), scrawl(g, w * 0.1, h * 0.35, w * 0.16, h * 0.3, 4, '#a83a48', 5); }],
    pool: [360, 66, (g, w, h) => { ground(g, w, h, '#e9ebea'), says(g, 'ΠΑΝΕΛΛΗΝΙΟ', w / 2, h * 0.28, w * 0.8, 'plain', 22, '#2c3f74', 700), says(g, 'ΚΟΛΥΜΒΗΤΗΡΙΟ', w / 2, h * 0.69, w * 0.92, 'plain', 34, '#2c3f74', 800); }],
    panel: [80, 120, (g, w, h) => { ground(g, w, h, '#9ba09c'), rect(g, w * 0.12, h * 0.1, w * 0.34, h * 0.3, '#b8453a'), rect(g, w * 0.56, h * 0.12, w * 0.3, h * 0.28, '#d8d5cc'), rect(g, w * 0.4, h * 0.55, w * 0.44, h * 0.3, '#d9b93a'), tags(g, 4, h * 0.45, w - 10, h * 0.5, ['#7a3a55'], 9, 2, 3); }],
  }),
  street: [['clear', 'N', 19.5, 7.2, 2, 'tree'], ['clear', 'W', 21.9, 8.7, 2, 'tree'], ['clear', 'W', 31.4, 8.6, 2, 'tree'],
    ['mulberry', 'N', 12.8, 6.6, 1.3], ['mulberry', 'N', 20, 6.6, 1.35], ['mulberry', 'W', 9.3, 1.5, 0.9], ['mulberry', 'W', 16.5, 1.8, 1], ['mulberry', 'W', 17, 7.1, 1.35], ['mulberry', 'W', 25.4, 3.1, 1.1], ['mulberry', 'W', 32, 5, 1.3], ['mulberry', 'W', 9.5, 7.2, 0.5],
    ...up(7, (k) => [['bollard', 'W', 1.5 + 2 * k, 8.2]]), ...up(3, (k) => [['bollard', 'N', 22.5 + 1.7 * k, 7.2]])],
};

/* North: flats whose balconies go round the corner of Δροσοπούλου in a curve */
const OAT = 0xbeb4a3, OATDARK = 0x9f9688, EDGE = 0xd2cabb, WIRE = 0x3d4044, Y1 = (k) => 4.6 + 3.15 * k, R = 1.25;
const curveRing = [[-5.1, -27.2, 2], [-3.3, -26.8, 2], [-2.8, -30.6, 2], [-6.9, -31.4, 2], [-6.4, -34.4, 0], [1.6, -32.8, 2], [1.3, -31, 2], [5.2, -30.2, 2], [5.7, -32, 0], [12.4, -30.7, 1], [8.8, -14.3, 1], [-7.1, -17.3, 0]];
const S1 = long(curveRing, 10), E1 = long(curveRing, 9), bend = (u, k) => [u + R * Math.sin((k * Math.PI) / 6), R * Math.cos((k * Math.PI) / 6)];
const curveSlabs = [['S', 8.4, S1], ['E', 5.2, 12.2]];
const curve = {
  name: 'mayromataion-kodrigktonos curve', at: AT, seed: 14956, levels: 6, gf: 4.6, fh: 3.15, back: 1, first: 9, paint: OAT, worn: 0.3, ring: curveRing,
  frames: { E: { wall: 9 }, S: { wall: 10 }, ...Object.fromEntries(['a', 'b', 'c'].flatMap((n, k) => [[`S${n}`, { wall: 10, from: bend(S1, k), to: bend(S1, k + 1) }], [`E${n}`, { wall: 9, from: bend(12.2, k), to: bend(12.2, k + 1) }]])) },
  storeys: { 9: [[5.2, 'blind'], [13.4, 'blind', { tint: OATDARK }], [E1, 'blind']], 10: [[8.4, 'blind'], [S1, 'blind', { tint: OATDARK }]] },
  plain: [['S', 0, null, 2.15, 4.6, 0, 0xaaa092], ['S', 0, null, -0.8, 2.15, 0, 0xc9bfab], ['E', 0, 13.6, 2.15, 4.6, 0, 0x968a7b], ['E', 0, 13.6, -0.8, 2.15, 0, 0xbcb09c, 0.6], ['E', 13.6, null, -0.8, 4.6, 0, 0x55504a]],
  panes: [],
  boxes: [
    ...curveSlabs.flatMap(([f, a, z]) => up(5, (k) => [[f, a, z, Y1(k) - 0.3, Y1(k) + 0.12, 0, R, EDGE], [f, a, z, Y1(k) + 0.9, Y1(k) + 0.95, R - 0.09, R - 0.03, WIRE], [f, a, z, Y1(k) + 0.5, Y1(k) + 0.53, R - 0.08, R - 0.04, WIRE]])), ...up(5, (k) => ['Sa', 'Sb', 'Sc', 'Ea', 'Eb', 'Ec'].map((f) => [f, 0, 0.65, Y1(k) + 0.9, Y1(k) + 0.95, -0.06, 0, WIRE])),
    ['S', 0, S1 + 0.1, 2.12, 2.24, 0, 0.12, 0xd6cdba], ['E', 0, 13.6, 2.12, 2.24, 0, 0.12, 0xd6cdba],
    // the stone round the green iron door
    ['S', 8.1, 8.6, -0.6, 3.1, 0, 0.2, 0xd2cabb], ['S', 9.9, 10.4, -0.6, 3.1, 0, 0.2, 0xd2cabb], ['S', 8.1, 10.4, 3.1, 3.5, 0, 0.22, 0xd2cabb], ['S', 7.9, 10.6, -0.6, 0.12, 0, 0.6, 0xc9c0b0],
    ...up(4, (k) => [[1.1, 2.9], [4.4, 6.8]].map(([a, z]) => ['S', a - 0.1, z + 0.1, Y1(k) + 0.78, Y1(k) + 0.9, 0, 0.16, EDGE])), ...up(4, (k) => [['E', 0.8, 3.2, Y1(k) + 0.78, Y1(k) + 0.9, 0, 0.16, EDGE]]),
    ['S', 3.55, 3.85, 4.6, 20.4, 0, 0.12, 0xa89f8f], ...[[0, 1.9, 2.55], [1, 1.9, 2.5], [2, 1.2, 1.85], [3, 1.9, 2.55]].map(([k, a, z]) => ['S', a, z, Y1(k) + 0.1, Y1(k) + 0.65, 0, 0.36, 0xd6d6d0]), ['S', 7.1, 7.8, 2.4, 2.95, 0, 0.36, 0xd6d6d0], ['E', 6, 6.7, 2.4, 2.95, 0, 0.36, 0xd6d6d0], ['E', 7.2, 7.9, 2.4, 2.95, 0, 0.36, 0xd6d6d0],
    ...up(4, (k) => [['S', 12.2, 12.32, Y1(k), Y1(k) + 1.7, 0, 1, 0xd9d4c8]]), ['E', 13.6, 13.95, -0.6, 4.5, 0, 0.14, 0x8f8576],
  ],
  rounds: up(5, (k) => [['S', S1, 0, R, Y1(k) - 0.3, Y1(k) + 0.12, EDGE, 0, 90], ['E', 12.2, 0, R, Y1(k) - 0.3, Y1(k) + 0.12, EDGE, 0, 90]]),
  rails: [...curveSlabs.flatMap(([f, a, z]) => up(5, (k) => [[f, a, z, Y1(k) + 0.12, 0.8, R - 0.05, 'bars', WIRE]])), ...up(5, (k) => ['Sa', 'Sb', 'Sc', 'Ea', 'Eb', 'Ec'].map((f) => [f, 0, null, Y1(k) + 0.12, 0.8, -0.03, 'bars', WIRE]))],
  cloths: [['S', 8.7, 15.8, Y1(4) + 2.75, 1.5, 0.6, 0xa8815c, 0.06], ['S', 8.7, 12.4, Y1(3) + 2.75, 1.1, 0.4, 0x8fb0ae, 0.06]],
  boards: [
    ...up(4, (k) => [['S', 1.1, 2.9, Y1(k) + 0.9, Y1(k) + 2.35, 0.05, ['sash', 'blue', 'grey', 'rust'][k], k === 1 ? 0.35 : 0], ['S', 4.4, 6.8, Y1(k) + 0.9, Y1(k) + 2.35, 0.05, ['three', 'three', 'grey', 'rust'][k], k === 0 ? 0.35 : 0], ['E', 0.8, 3.2, Y1(k) + 0.9, Y1(k) + 2.35, 0.05, k % 2 ? 'three' : 'grey'],
      ...[['S', 9.3], ['S', 13.7], ['E', 5.9], ['E', 8.4], ['E', 10.6]].map(([f, u], n) => [f, u, u + 1.5, Y1(k) + 0.13, Y1(k) + 2.3, 0.05, (n + k) % 3 ? 'door' : 'open', (3 * n + 2 * k) % 7 === 2 ? 0.45 : 0])]),
    ['S', 4.1, 6.6, 2.4, 4, 0.05, 'maroon'], ['S', 13.4, 15.4, 2.4, 3.9, 0.05, 'maroon'], ['S', 1, 2.7, 2.4, 3.9, 0.05, 'maroon'], ['E', 3.2, 5.2, 2.4, 3.9, 0.05, 'maroon'], ['E', 8.4, 9.7, 2.4, 3.9, 0.05, 'maroon'], ['E', 10.3, 11.6, 2.4, 3.9, 0.05, 'maroon'],
    ['S', 8.6, 9.9, 0.12, 3.1, 0.05, 'iron'], ['S', 10.7, S1 - 0.1, 0.05, 2.08, 0.04, 'fat'], ['S', 3.2, 6.9, 0, 1.45, 0.05, 'cellar', 0.3], ['S', 0.2, 2.6, 0, 1.45, 0.05, 'cellar', 0.3], ['S', 3.7, 5.6, 1.55, 1.95, 0.1, 'wood'], ['S', 0.5, 2.2, 1.55, 1.95, 0.1, 'wood'],
    ['E', 0.1, 6.6, 0, 2.08, 0.04, 'scribA'], ['E', 6.6, 13.5, 0, 2.08, 0.04, 'scribB'], ['E', 14.2, 16.4, 0, 2.7, 0.05, 'cellar'],
  ],
  pictures: smaller(0.6, {
    sash: [90, 74, sash(2, '#dedbd3', '#8295a2', [0.1], '#b9b5a9')], blue: [90, 74, sash(2, '#dedbd3', '#9fc0d8', [0], '#b9b5a9')], three: [120, 74, sash(3, '#dedbd3', '#90adc2', [0.1, 0], '#b9b5a9')], grey: [110, 74, sash(1, '#d6d1c6', '#77858f', [0.97], '#8a867f')], rust: [110, 74, sash(1, '#d6d1c6', '#77858f', [0.97], '#9a5f48')], maroon: [110, 84, sash(1, '#cfc6b6', '#4a3a3a', [0.97], '#583a36')],
    door: [84, 122, sash(1, '#dcd8cd', '#66727a', [0.92], '#8d8379')], open: [84, 122, sash(2, '#dcd8cd', '#8fa9ba', [0.1, 0.2], '#8d8379')],
    iron: [100, 220, (g, w, h) => { ground(g, w, h, '#1f3a30'), rect(g, w * 0.08, h * 0.12, w * 0.84, h * 0.7, '#141d1a'), (g.strokeStyle = '#3f6b58'), (g.lineWidth = 3); for (let k = 0; k < 4; k++) for (let q = 0; q < 6; q++) { const x = w * (0.18 + 0.21 * k), y = h * (0.18 + 0.115 * q); g.beginPath(), g.moveTo(x, y - 12), g.lineTo(x + 10, y), g.lineTo(x, y + 12), g.lineTo(x - 10, y), g.closePath(), g.stroke(); } rect(g, w * 0.48, 0, 5, h, '#2c5042'), rect(g, 0, h * 0.84, w, h * 0.16, '#254a3c'), rect(g, w * 0.55, h * 0.3, 16, 14, '#d9c93a'); }],
    fat: [480, 190, (g, w, h) => { ground(g, w, h, '#c9bfab'); const r = dice(4); (g.fillStyle = '#b52f3a'), g.beginPath(), g.ellipse(w * 0.5, h * 0.56, w * 0.47, h * 0.38, 0, 0, 7), g.fill(); for (let k = 0; k < 26; k++) g.beginPath(), g.arc(w * r(), h * (0.15 + 0.8 * r()), 3 + 6 * r(), 0, 7), g.fill(); piece(g, w * 0.07, h * 0.24, w * 0.84, h * 0.64, '#dedbd8', '#1a1a1c', 47), tags(g, w * 0.02, 0, w * 0.9, h * 0.2, ['#b52f3a'], 23, 7, 3); }],
    cellar: [220, 100, (g, w, h) => { shade(g, w, h, '#17181a', '#35393a', '#1b1c1e'); const r = dice(3); for (let k = 0; k < 16; k++) rect(g, w * r(), h * (0.5 + 0.35 * r()), 12, 14, ['#6f6a5f', '#8f5a3a', '#4c5a66'][k % 3]); (g.strokeStyle = '#8d8576'), (g.lineWidth = 6), g.strokeRect(0, 0, w, h), rect(g, w * 0.5, 0, 4, h, '#8d8576'); }],
    wood: [170, 38, (g, w, h) => { ground(g, w, h, '#a9803f'), rect(g, 0, 0, w, 4, '#7c5a28'), rect(g, 0, h - 4, w, 4, '#7c5a28'), scrawl(g, w * 0.14, h * 0.2, w * 0.72, h * 0.75, 1, '#4a3114', 6); }],
    scribA: [420, 140, (g, w, h) => { ground(g, w, h, '#b9ae9b'), rect(g, w * 0.55, h * 0.3, w * 0.16, h * 0.6, '#4a4338'), tags(g, 6, h * 0.05, w * 0.94, h * 0.45, ['#33302e', '#6b2f2f'], 19, 8, 3), piece(g, w * 0.02, h * 0.5, w * 0.48, h * 0.42, '#b9ae9b', '#7f8fa0', 11); }], scribB: [420, 140, (g, w, h) => { ground(g, w, h, '#b9ae9b'), piece(g, w * 0.03, h * 0.12, w * 0.36, h * 0.72, '#a9b9ae', '#7a4a78', 37), tags(g, w * 0.42, h * 0.05, w * 0.54, h * 0.42, ['#2c2a2a'], 29, 6, 3), tags(g, w * 0.42, h * 0.45, w * 0.54, h * 0.42, ['#7a2a2a', '#2c2a2a'], 39, 6, 3); }],
  }),
  street: [['clear', 'S', 3.2, 7.6, 2, 'tree'], ['clear', 'S', 17.3, 3.8, 1.5, 'tree'], ['mulberry', 'E', 7, 1.5, 0.8], ['mulberry', 'E', 14.5, 1.5, 0.9]],
  glows: [['S', 5, 1.2, 2.2, 1.4, 1.2, 0.8]],
};

/* North, next to it: the driving school and the travel agency */
const SMOKE = 0xaca495, Y2 = (k) => 4 + 3.1 * k;
const schoolRing = [[-14.8, -41, 2], [-6.8, -39.9, 2], [-8.6, -31.2, 2], [-7.7, -31, 2], [-8.2, -28.9, 2], [-4.9, -28.1, 0], [-7.1, -17.3, 1], [-18.5, -19.4, 0]], S2 = long(schoolRing, 6);
const schoolLedges = up(5, (k) => [ledge('S', 3.2, S2 - 0.35, Y2(k), 1.25, 0xd9d4c9, 'bars', 0xc6c5bf, 0.85, 0.24)]);
const school = {
  name: 'mayromataion-kodrigktonos school', at: AT, seed: 14958, levels: 6, gf: 4, fh: 3.1, back: 0, first: 9, paint: SMOKE, worn: 0.35, ring: schoolRing,
  frames: { S: { wall: 6 } }, storeys: { 6: [[3.2, 'blind'], [S2 - 0.3, 'blind', { tint: 0x968d80 }], [S2, 'blind']] },
  plain: [['S', 0, 3.1, -0.8, 4, 0, 0x1c1d20], ['S', 3.1, null, -0.8, 4, 0, 0xd3cec3]], panes: [['S', 3.95, 5.75, 0, 2.75, 0.05, DOOR]],
  boxes: [
    ...schoolLedges.flatMap((l) => l.boxes), ...up(5, (k) => [['S', 0.4, 2.6, Y2(k) + 0.75, Y2(k) + 0.87, 0, 0.16, 0xd6d0c4]]), ['S', 0, S2, 19.4, 19.6, 0, 0.3, 0xd6d0c4],
    ['S', 3.5, 3.95, -0.6, 3.1, 0, 0.14, 0xe3dfd6], ['S', 5.75, 6.2, -0.6, 3.1, 0, 0.14, 0xe3dfd6], ['S', 3.5, 6.2, 2.75, 3.15, 0, 0.16, 0xe3dfd6], ['S', 0, 0.2, -0.6, 3.9, 0, 0.14, 0x2a2b2f], ['S', 2.9, 3.1, -0.6, 3.9, 0, 0.14, 0x2a2b2f],
    ['S', 3.5, 4.2, Y2(0) + 1.75, Y2(0) + 2.3, 0, 0.4, 0xcfcfca], ['S', 10.2, 10.9, Y2(0) + 1.75, Y2(0) + 2.3, 0, 0.4, 0xcfcfca], ['S', 6.5, 7.2, Y2(1) + 1.9, Y2(1) + 2.45, 0, 0.4, 0xcfcfca], ['S', 7.4, 8.1, Y2(1) + 1.9, Y2(1) + 2.45, 0, 0.4, 0xcfcfca],
  ],
  cloths: [['S', 0.2, 2.9, Y2(0) + 2.7, 0.7, 0.45, 0xb9ab8c, 0.03], ['S', 3.4, 11.1, Y2(3) + 2.75, 1.2, 0.35, 0x9a7a45, 0.06], ['S', 3.4, 11.1, Y2(2) + 2.75, 1.2, 0.35, 0x7a6e60, 0.06]],
  rails: [...schoolLedges.flatMap((l) => l.rails), ['S', 0, S2, 19.6, 0.9, 0.2, 'bars', 0xc6c5bf]],
  street: [['orange', 'S', -1.8, 3, 1]],
  boards: [
    ...up(5, (k) => [['S', 0.5, 2.5, Y2(k) + 0.87, Y2(k) + 2.2, 0.04, ['pane', 'pane', 'grey', 'grey', 'pane'][k], k === 4 ? 0.35 : 0], ...[4.7, 8.2].map((u, n) => ['S', u, u + 1.5, Y2(k) + 0.03, Y2(k) + 2.35, 0.05, (n + k) % 2 ? 'door' : 'open', (n + k) % 4 === 2 ? 0.45 : 0])]),
    ['S', 0.05, 3.05, 3.05, 3.75, 0.16, 'school', 0.35], ['S', 0.25, 2.85, 0, 2.95, 0.05, 'dark', 0.2], ['S', 6.6, 10.1, 2.75, 3.4, 0.12, 'tours', 0.3], ['S', 6.75, 10, 0, 2.7, 0.05, 'agency', 0.4], ['S', 10.25, 11.45, 0.5, 3.3, 0.06, 'trips'],
  ],
  pictures: smaller(0.6, {
    pane: [100, 72, sash(2, '#dedbd3', '#8fa7b8', [0.1], '#b9b5a9')], grey: [100, 72, sash(1, '#d6d1c6', '#77858f', [0.97], '#97918a')], door: [84, 126, sash(1, '#dedbd3', '#66727a', [0.9], '#a59e93')], open: [84, 126, sash(2, '#dedbd3', '#7c92a0', [0.1], '#a59e93')],
    school: [330, 77, (g, w, h) => { ground(g, w, h, '#15161b'), says(g, 'ΣΧΟΛΗ ΟΔΗΓΩΝ', w / 2, h * 0.36, w * 0.92, 'plain', 41, '#4a78d8', 800), says(g, 'ΣΧΟΛΗ ΟΔΗΓΩΝ', w / 2, h * 0.36, w * 0.9, 'plain', 39, '#e6ebf4', 500), scrawl(g, w * 0.16, h * 0.62, w * 0.66, h * 0.3, 1, '#b9bcc4', 4); }],
    dark: [230, 250, (g, w, h) => { shade(g, w, h, '#1b1c1f', '#34373a', '#191a1c'), rect(g, w * 0.1, h * 0.55, w * 0.34, h * 0.2, '#4a4540'), rect(g, w * 0.74, h * 0.06, w * 0.2, h * 0.36, '#2f56a0'), scrawl(g, w * 0.76, h * 0.1, w * 0.16, h * 0.28, 5, '#dfe3ea', 8); (g.fillStyle = '#0e0f10'), g.fillRect(w * 0.5, 0, 5, h), g.fillRect(w * 0.7, 0, 5, h); }],
    tours: [350, 65, (g, w, h) => { const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#79b3b0'), f.addColorStop(0.6, '#e6e8e3'), (g.fillStyle = f), g.fillRect(0, 0, w, h); (g.strokeStyle = '#7a3f6e'), (g.lineWidth = 4); for (const a of [4, 10]) g.beginPath(), g.arc(w * 0.3, h * 0.3, a, 0.5, 6), g.stroke(); scrawl(g, w * 0.36, h * 0.08, w * 0.36, h * 0.42, 1, '#2d6c78', 11), says(g, 'tours', w * 0.62, h * 0.7, w * 0.4, 'soft', 34, '#2d6c78', 800), (g.fillStyle = '#c8402f'), g.beginPath(), g.arc(w * 0.47, h * 0.74, 7, 0, 7), g.fill(); }],
    agency: [330, 260, (g, w, h) => { shade(g, w, h, '#3a4043', '#7f8785', '#33383a'), rect(g, 0, 0, w * 0.26, h, '#4a2437'), rect(g, w * 0.34, h * 0.1, w * 0.26, h * 0.9, '#d9d8d2'), rect(g, w * 0.38, h * 0.16, w * 0.18, h * 0.5, '#5c676b'); for (let k = 0; k < 10; k++) rect(g, w * (0.03 + 0.11 * (k % 2)), h * (0.06 + 0.18 * Math.floor(k / 2)), w * 0.09, h * 0.14, ['#d98a35', '#3b6fb0', '#e9e4d6', '#4a8f5a', '#b8372c'][k % 5]); for (let k = 0; k < 6; k++) rect(g, w * (0.66 + 0.11 * (k % 3)), h * (0.12 + 0.3 * Math.floor(k / 3)), w * 0.09, h * 0.2, ['#e9e4d6', '#5b9fd0', '#d9b93a'][k % 3]); (g.fillStyle = '#e3e0d8'); for (const x of [0.27, 0.32, 0.61, 0.98]) g.fillRect(w * x, 0, 5, h); }],
    trips: [120, 250, (g, w, h) => { ['#c4694a', '#4a8fb0', '#8a4f7a', '#d9a94a', '#4f7f5a'].forEach((c, k) => { rect(g, 0, (h * k) / 5, w, h / 5 - 3, c), scrawl(g, w * 0.1, (h * (k + 0.2)) / 5, w * 0.7, h * 0.1, 2, '#f2eee4', k + 3); }); }],
  }),
  glows: [['S', 8.4, 1.3, 2.4, 1.9, 1.9, 1.8]],
};

/* North east: the flats over the hairdresser's, long white balconies round the corner */
const PEACH = 0xcdbfad, SHADE = 0xa79b8d, CREAMY = 0xe0dbd0, STEEL = 0xc9c9c4, NIGHT = 0x212225, Y3 = (k) => 4.15 + 3.1 * k, D = 1.25;
const hairRing = [[17.5, -11.7, 1], [21.2, -29.8, 0], [34.7, -27.1, 0], [31.1, -9.2, 1]], W3 = long(hairRing, 0), S3 = long(hairRing, 3);
const hairLedges = [ledge('W', 0, W3 + D, Y3(0), D, CREAMY, 'bars', STEEL, 0.85, 0.22), ledge('S', -D, S3, Y3(0), D, CREAMY, 'bars', STEEL, 0.85, 0.22), ...up(4, (k) => [ledge('W', 5.4, W3 + D, Y3(k + 1), D, CREAMY, 'bars', STEEL, 0.85, 0.22), ledge('W', 0.1, 2.6, Y3(k + 1), 1.1, CREAMY, 'bars', STEEL, 0.85, 0.22), ledge('S', 0, 7.3, Y3(k + 1), D, CREAMY, 'bars', STEEL, 0.85, 0.22), ledge('S', 10.7, S3, Y3(k + 1), 1.1, CREAMY, 'bars', STEEL, 0.85, 0.22)])];
const hair = {
  name: 'mayromataion-kodrigktonos hair', at: AT, seed: 7968, levels: 6, gf: 4.15, fh: 3.1, back: 0, first: 9, paint: PEACH, worn: { W: 0.3 }, ring: hairRing,
  frames: { W: { wall: 0 }, S: { wall: 3 } },
  storeys: { 0: [[2.6, 'blind', { tint: SHADE }], [5.4, 'blind', { tint: 0x8d8074 }], [W3, 'blind', { tint: 0xc0b4a4 }]], 3: [[S3, 'blind']] },
  plain: [['W', 0, 7.2, -0.8, 4.15, 0, 0x6d6052, 0.6], ['W', 7.2, 10.2, -0.8, 4.15, 0, 0xa3917f], ['W', 10.2, null, -0.8, 4.15, 0, NIGHT], ['S', 0, 6.9, -0.8, 4.15, 0, NIGHT], ['S', 6.9, null, -0.8, 4.15, 0, 0x9c2f33]],
  panes: [['W', 7.8, 9.6, 0, 2.7, 0.05, DOOR]],
  boxes: [
    ...hairLedges.flatMap((l) => l.boxes), ['W', -0.2, W3 + 1.7, 19.45, 19.75, 0, 1.7, CREAMY], ['S', 0, S3 + 0.2, 19.45, 19.75, 0, 1.7, CREAMY],
    // the pier of the fourth floor was painted white
    ['S', 7.35, 10.65, Y3(3), Y3(4), 0, 0.03, 0xebe8e0], ...up(5, (k) => [['S', 8.1, 10.1, Y3(k) + 0.78, Y3(k) + 0.9, 0, 0.16, CREAMY], ['W', 3.2, 4.9, Y3(k) + 0.78, Y3(k) + 0.9, 0, 0.16, CREAMY]]),
    ['W', 10.2, 10.6, -0.6, 4, 0, 0.14, 0x18191b], ['W', 14.25, 14.6, -0.6, 4, 0, 0.14, 0x18191b], ['W', W3 - 0.5, W3 + 0.02, -0.6, 4, 0, 0.14, 0x18191b], ['W', 10.6, W3 - 0.5, -0.6, 0.35, 0, 0.1, 0x2b2c30], ['W', 10.6, W3 - 0.5, 2.85, 3.9, 0, 0.1, 0x1b1c1e], ['S', -0.02, 0.45, -0.6, 4, 0, 0.14, 0x18191b], ['S', 3.6, 3.95, -0.6, 4, 0, 0.14, 0x18191b], ['S', 6.55, 6.95, -0.6, 4, 0, 0.14, 0x18191b],
    ['W', 7.2, 7.75, -0.6, 3.3, 0, 0.12, 0xb7a594], ['W', 9.65, 10.2, -0.6, 3.3, 0, 0.12, 0xb7a594], ['W', 7.75, 9.65, 2.75, 3.3, 0, 0.1, 0x3a2f2a], ['S', 12.55, 12.8, -0.6, 3.6, 0, 0.14, 0xb5383c],
    ['S', -0.5, 6.9, 2.88, 2.96, 1.76, 1.84, 0x5fae4a],
    ['W', 9.6, 10.3, Y3(0) + 1.9, Y3(0) + 2.45, 0, 0.4, 0xcfcfca], ['W', 14, 14.7, Y3(1) + 1.9, Y3(1) + 2.45, 0, 0.4, 0xcfcfca], ['S', 7.4, 8.05, Y3(0) + 1.75, Y3(0) + 2.3, 0, 0.4, 0xcfcfca], ['W', 9, 9.7, 3, 3.6, 0.1, 0.6, 0xcfcfca],
  ],
  cloths: [['S', -0.5, 6.9, 3.9, 1.8, 0.95, 0x3b3c3f], ['S', 7.1, S3 - 0.1, 3.85, 1.7, 1, 0xd9a99a], ['S', 0.2, 7, Y3(3) + 2.75, 1.2, 0.3, 0xd6cfc2, 0.06], ['W', 6, 12, Y3(4) + 2.75, 1.4, 0.4, 0xd9d2c4, 0.06], ['W', 12.2, 18, Y3(3) + 2.75, 1.4, 0.3, 0xd9d2c4, 0.06]],
  rails: [...hairLedges.flatMap((l) => l.rails), ['W', -0.2, W3 + 1.6, 19.75, 0.9, 1.6, 'bars', STEEL], ['S', -1.6, S3, 19.75, 0.9, 1.6, 'bars', STEEL]],
  boards: [
    ...up(5, (k) => [...[1.4, 5].map((u, n) => ['S', u, u + 1.5, Y3(k) + 0.03, Y3(k) + 2.3, 0.05, (n + 2 * k) % 5 === 3 ? 'open' : 'door', (n + k) % 5 === 3 ? 0.45 : 0]), ['S', 11.5, 13, Y3(k) + 0.03, Y3(k) + 2.3, 0.05, k % 3 === 2 ? 'open' : 'door'], ['S', 8.2, 10, Y3(k) + 0.9, Y3(k) + 2.35, 0.05, ['pane', 'red', 'pane', 'pane', 'pane'][k], k === 3 ? 0.4 : 0],
      ...[6.6, 11.6, 15.6].map((u, n) => ['W', u, u + 1.5, Y3(k) + 0.03, Y3(k) + 2.3, 0.05, (n + k) % 4 === 2 ? 'open' : 'door', (n + 2 * k) % 6 === 4 ? 0.45 : 0]), ['W', 3.3, 4.8, Y3(k) + 0.9, Y3(k) + 2.3, 0.05, k ? 'pane' : 'red'], ['W', 0.7, 2, Y3(k) + 0.03, Y3(k) + 2.3, 0.05, 'door']]),
    ['S', 0.1, 2.5, Y3(0) + 0.1, Y3(0) + 0.8, D + 0.05, 'doctor'], ['S', 7.7, 11.6, Y3(0) - 0.05, Y3(0) + 0.95, D + 0.05, 'estate', 0.12],
    ['S', 1.2, 5.6, 3.05, 3.85, 0, 'coiffures', 0.1, 'cloth'], ['S', 10.2, 12, 3, 3.7, 0, 'blob', 0, 'cloth'], ['S', 0.45, 3.6, 0.1, 2.9, 0.05, 'salon', 0.5], ['S', 3.95, 6.55, 0.1, 2.9, 0.05, 'lines', 0.2], ['S', 7.1, 12.5, 0, 2.7, 0.05, 'black'], ['S', 12.8, S3 - 0.05, 0, 2.9, 0.05, 'kiosk', 0.3],
    ['W', 10.6, 14.25, 0.36, 2.84, 0.05, 'milky', 0.25], ['W', 14.6, W3 - 0.5, 0.36, 2.84, 0.05, 'milky', 0.25], ['W', 0.3, 7, 0, 2, 0.04, 'ochre'], ['W', 1.2, 3.1, 2.2, 3.5, 0.05, 'red'], ['W', 4.2, 6.1, 2.2, 3.5, 0.05, 'red'],
  ],
  pictures: smaller(0.6, {
    door: [84, 124, sash(1, '#dfdbd0', '#66727a', [0.93], '#8a6152')], open: [84, 124, sash(2, '#dfdbd0', '#7c92a0', [0.1, 0.3], '#8a6152')], pane: [100, 78, sash(2, '#dfdbd0', '#8fa4b2', [0.1], '#8a6152')], red: [100, 78, sash(1, '#dfdbd0', '#66727a', [0.96], '#74503f')],
    doctor: [250, 72, (g, w, h) => { ground(g, w, h, '#ecebe6'), rect(g, w * 0.08, h * 0.44, 28, 6, '#c23a32'), rect(g, w * 0.08 + 11, h * 0.29, 6, 28, '#c23a32'), says(g, 'ΧΕΙΡΟΥΡΓΟΣ', w * 0.6, h * 0.33, w * 0.7, 'plain', 21, '#3a3c44', 600), says(g, 'ΟΦΘΑΛΜΙΑΤΡΟΣ', w * 0.6, h * 0.68, w * 0.7, 'plain', 21, '#3a3c44', 600); }],
    estate: [400, 102, (g, w, h) => { ground(g, w, h, '#f0efea'), rect(g, 0, h * 0.8, w, h * 0.2, '#c8282c'), scrawl(g, w * 0.06, h * 0.82, w * 0.86, h * 0.17, 1, '#f0efea', 6), (g.fillStyle = '#c8282c'), g.beginPath(), g.moveTo(24, 62), g.lineTo(24, 34), g.lineTo(44, 16), g.lineTo(44, 36), g.lineTo(70, 40), g.lineTo(58, 68), g.closePath(), g.fill(), (g.fillStyle = '#d98a35'), g.beginPath(), g.arc(50, 54, 10, 0, 7), g.fill(), says(g, 'ΚΤΗΜΑΤΟΜΕΣΙΤΙΚΟ', w * 0.59, h * 0.3, w * 0.74, 'plain', 32, '#26272b', 800), says(g, 'REAL ESTATE', w * 0.59, h * 0.62, w * 0.6, 'plain', 21, '#4a4b50', 500); }],
    coiffures: [360, 76, (g, w, h) => { ground(g, w, h, '#3b3c3f'), says(g, 'coiffures', w / 2, h * 0.5, w * 0.8, 'soft', 50, '#a3b05a'); }], blob: [150, 60, (g, w, h) => { ground(g, w, h, '#d9a99a'), (g.fillStyle = '#d9822f'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.4, h * 0.26, 0.05, 0, 7), g.fill(), scrawl(g, w * 0.22, h * 0.34, w * 0.56, h * 0.36, 1, '#5a3420', 3); }],
    salon: [300, 270, (g, w, h) => { shade(g, w, h, '#3b3d3c', '#8b8576', '#4a4742'); (g.fillStyle = '#ffeec8'); for (let k = 0; k < 6; k++) g.beginPath(), g.ellipse(w * (0.1 + 0.16 * k), h * 0.08, 8, 3, 0, 0, 7), g.fill(); for (let k = 0; k < 3; k++) rect(g, w * (0.08 + 0.32 * k), h * 0.24, w * 0.18, h * 0.34, '#c3cdd0'), rect(g, w * (0.1 + 0.32 * k), h * 0.62, w * 0.15, h * 0.2, '#1f1f22'), rect(g, w * (0.16 + 0.32 * k), h * 0.82, 6, h * 0.12, '#8d8f92'); rect(g, 0, h * 0.95, w, h * 0.05, '#6f6353'), (g.fillStyle = '#17181a'), g.fillRect(w * 0.64, 0, 7, h); }],
    lines: [250, 270, (g, w, h) => { ground(g, w, h, '#c9cac6'), (g.strokeStyle = '#26272b'), (g.lineWidth = 4), (g.lineCap = 'round'); for (let k = 0; k < 7; k++) g.beginPath(), g.moveTo(w * (0.24 + 0.05 * k), h * 0.12), g.bezierCurveTo(w * (0.05 + 0.1 * k), h * 0.35, w * (0.5 + 0.06 * k), h * 0.5, w * (0.2 + 0.09 * k), h * (0.72 + 0.03 * k)), g.stroke(); }],
    black: [420, 210, (g, w, h) => { slats(g, w, h, '#8f2c30'), piece(g, w * 0.03, h * 0.12, w * 0.92, h * 0.78, '#26262a', '#c9c5c2', 63); }], kiosk: [90, 220, (g, w, h) => { ground(g, w, h, '#7a2428'), rect(g, w * 0.1, h * 0.1, w * 0.8, h * 0.45, '#cfd0cc'), scrawl(g, w * 0.16, h * 0.14, w * 0.66, h * 0.36, 6, '#4a4b50', 5), rect(g, w * 0.1, h * 0.62, w * 0.8, h * 0.3, '#33211f'); }],
    milky: [330, 230, (g, w, h) => { shade(g, w, h, '#a9bdb4', '#c3d1c9', '#96aaa2'), (g.fillStyle = '#1b1c1e'); for (const x of [0, 0.325, 0.66, 0.985]) g.fillRect(w * x, 0, 6, h); }], ochre: [460, 138, (g, w, h) => { ground(g, w, h, '#6d6052'), piece(g, w * 0.04, h * 0.3, w * 0.4, h * 0.52, '#a8893a', '#33291f', 73), piece(g, w * 0.5, h * 0.26, w * 0.44, h * 0.58, '#b9a5a8', '#4a3a48', 85); }],
  }),
  street: [['clear', 'S', -0.7, 2.9, 1.5, 'tree'], ['orange', 'S', 8.9, 4.4, 1], ['orange', 'S', 13.2, 4.4, 1], ['bush', 'S', 5.9, 5, 0.5], ['mulberry', 'W', 3.7, 1.1, 0.6], ['mulberry', 'W', 10.6, 1.1, 0.45], ['mulberry', 'W', 14.5, 1.1, 0.5], ['mulberry', 'W', 18.4, 1.1, 0.45], ...up(6, (k) => [['bollard', 'W', 2.5 + 2.7 * k, 1.25]])],
  glows: [['S', 2, 1.4, 2.8, 2.4, 2.1, 1.6], ['W', 14.5, 1.3, 3, 1.4, 1.8, 1.7]],
};

/* South west: the dark flats behind their garden, with pierced concrete for railings */
const GLOOM = 0x9b9588, CONC = 0xb5ae9f, DEEP = 0x7f786c, UMBER = 0x94826f, Y4 = (k) => 4.3 + 3.15 * k;
const gardenRing = [[-35.9, -3.4, 1], [-18.5, 0.6, 1], [-22.1, 20.1, 0], [-34.1, 20, 2], [-34, 18, 2], [-37.4, 18, 2], [-37.2, 16.3, 2], [-40.3, 16.4, 0]], N4 = long(gardenRing, 0), E4 = long(gardenRing, 1);
const TERRACES = [['N', 4.2, 13.4], ['E', 0.2, 7.4], ['E', 13.4, E4 + 0.02]];
const garden = {
  name: 'mayromataion-kodrigktonos garden', at: AT, seed: 4947, levels: 6, gf: 4.3, fh: 3.15, back: 1, first: 9, paint: GLOOM, worn: 0.6, ring: gardenRing,
  frames: { N: { wall: 0 }, E: { wall: 1 } }, storeys: { 0: [[4.2, 'blind', { tint: UMBER }], [13.4, 'blind', { tint: 0x75695c }], [N4, 'blind', { tint: UMBER }]], 1: [[7.4, 'blind', { tint: DEEP }], [13.4, 'blind'], [E4, 'blind', { tint: DEEP }]] },
  plain: [['N', 0, null, -0.8, 4.3, 0, 0x8c8980], ['E', 0, null, -0.8, 4.3, 0, 0x7f796d]], panes: [['E', 8.9, 11.6, 0.5, 3.1, 0.05, DOOR]],
  boxes: [
    ...TERRACES.flatMap(([f, a, z]) => up(4, (k) => [[f, a, z, Y4(k) - 0.24, Y4(k), 0, 1.35, CONC], [f, a, z, Y4(k), Y4(k) + 0.85, 1.22, 1.35, CONC], [f, a, z, Y4(k) + 0.85, Y4(k) + 0.93, 1.16, 1.4, 0xc4bdae], [f, a, a + 0.12, Y4(k), Y4(k) + 0.85, 0, 1.22, CONC], [f, z - 0.12, z, Y4(k), Y4(k) + 0.85, 0, 1.22, CONC]])),
    ...up(4, (k) => [['N', 1.5, 3.6, Y4(k) + 0.78, Y4(k) + 0.9, 0, 0.16, CONC], ['N', 14.4, 16.4, Y4(k) + 0.78, Y4(k) + 0.9, 0, 0.16, CONC], ['E', 9.6, 11.8, Y4(k) + 0.78, Y4(k) + 0.9, 0, 0.16, CONC]]), ['N', 0, N4 + 1.2, 17, 17.95, 1.05, 1.2, CONC], ['E', -1.2, E4, 17, 17.95, 1.05, 1.2, CONC], ['N', 0, N4 + 1.25, 16.7, 17, 0, 1.25, CONC], ['E', 0, E4, 16.71, 16.99, 0, 1.25, CONC],
    ['N', 0.3, 17.6, 3.95, 4.2, 0, 0.12, 0x2f8fb0], ['N', 0.3, 4.2, 3.3, 3.95, 0, 0.3, 0x3a9cc0], ['N', 4.6, 8.2, 3.3, 3.95, 0, 0.3, 0x3a9cc0],
    ...[0, 4.2, 8.2, 12.4, 17.1].map((u) => ['N', u, u + 0.4, -0.6, 3.95, 0, 0.16, 0xa3a19a]), ['N', 8.6, 12.4, 2.75, 2.9, 0, 0.5, 0xc9c4b8],
    // the porch, and the low wall of the garden
    ['E', 8, 13, 3.4, 3.7, 0, 2, CONC], ['E', 8.4, 12.2, -0.6, 0.45, 0, 1.6, 0xbdb7aa], ['E', 0, 8.6, -0.6, 0.55, 2.3, 2.5, 0xbdb7aa], ['E', 12, E4 + 0.3, -0.6, 0.55, 2.3, 2.5, 0xbdb7aa], ['E', 8.4, 8.6, 0, 1.5, 2.25, 2.55, 0xbdb7aa], ['E', 12, 12.2, 0, 1.5, 2.25, 2.55, 0xbdb7aa],
  ],
  rounds: [['E', 12.6, 1.7, 0.14, -0.4, 3.4, 0xcfc9bc]],
  cloths: [['E', 13.5, E4 + 0.4, Y4(3) + 2.7, 1.7, 0.6, 0x1f8f74, 0.06], ['E', 0.4, 7.2, Y4(3) + 2.7, 1.7, 0.6, 0x1f8f74, 0.06], ['E', 13.6, 19.4, Y4(2) + 2.7, 1.3, 0.5, 0xa9a49a, 0.06], ['N', 4.4, 13.2, Y4(2) + 2.7, 1.2, 0.5, 0x35507f, 0.06]],
  rails: [['E', 0, 8.4, 0.55, 1, 2.4, 'bars', 0x8f8c82], ['E', 12.2, E4 + 0.3, 0.55, 1, 2.4, 'bars', 0x8f8c82]],
  hedges: [['E', 0.4, 8, 1.7, 1.2], ['E', 13, 19.4, 1.7, 1.2]], street: [['clear', 'E', 5, 7.2, 2, 'tree'], ['orange', 'E', 2.4, 1.3, 1.6], ['orange', 'E', 6, 1.3, 1.7], ['orange', 'E', 18.6, 1.3, 1.4], ['bush', 'E', 13.6, 1.4, 1.2], ['mulberry', 'E', 15.5, 3.2, 1.55], ['orange', 'N', 4.4, 2.2, 1], ['mulberry', 'N', 8.8, 2.2, 1], ['mulberry', 'N', 17.6, 2.2, 1.1], ...up(5, (k) => [['bollard', 'E', 9 + 2.4 * k, 6.9]])],
  boards: [
    ...TERRACES.flatMap(([f, a, z], n) => up(4, (k) => [...[0.27, 0.73].map((t) => [f, a + (z - a) * t - 0.95, a + (z - a) * t + 0.95, Y4(k) + 0.22, Y4(k) + 0.62, 1.37, 'pierced']), ...(k < 4 ? [0.25, 0.72] : []).map((t, q) => [f, a + (z - a) * t - 0.75, a + (z - a) * t + 0.75, Y4(k) + 0.03, Y4(k) + 2.35, 0.05, (n + q + k) % 3 ? 'door' : 'open', (2 * n + 3 * k + q) % 8 === 3 ? 0.45 : 0])])),
    ...up(6, (k) => [['N', 1 + 3 * k, 2.4 + 3 * k, 17.25, 17.72, 1.22, 'pierced'], ['E', 0.8 + 3.3 * k, 2.2 + 3.3 * k, 17.25, 17.72, 1.22, 'pierced']]),
    ...up(4, (k) => [['N', 14.5, 16.3, Y4(k) + 0.9, Y4(k) + 2.35, 0.05, k % 2 ? 'pane' : 'grey'], ['N', 1.6, 3.5, Y4(k) + 0.9, Y4(k) + 2.35, 0.05, ['grey', 'pane', 'pane', 'grey'][k], k === 2 ? 0.4 : 0], ['E', 9.7, 11.7, Y4(k) + 0.9, Y4(k) + 2.35, 0.05, k % 2 ? 'pane' : 'grey']]),
    ['N', 0.32, 4.18, 3.32, 3.93, 0.32, 'opapA', 0.35], ['N', 4.62, 8.18, 3.32, 3.93, 0.32, 'opapB', 0.35], ['N', 8.65, 12.35, 2.95, 3.9, 0.3, 'bakery', 0.2], ['N', 12.85, 17.05, 2.85, 3.92, 0.2, 'stores', 0.12],
    ['N', 0.42, 4.18, 0, 3.25, 0.05, 'shop', 0.35], ['N', 4.62, 8.18, 0, 3.25, 0.05, 'shop2', 0.35], ['N', 8.62, 12.38, 0, 2.75, 0.05, 'shut'], ['N', 12.82, 17.08, 0, 2.85, 0.05, 'shutGreen'],
  ],
  pictures: smaller(0.6, {
    pierced: [130, 28, (g, w, h) => { ground(g, w, h, '#b5ae9f'), (g.fillStyle = '#34312c'); for (let k = 0; k < 6; k++) g.beginPath(), g.ellipse(w * (0.09 + 0.165 * k), h / 2, 8.5, 9.5, 0, 0, 7), g.fill(), rect(g, w * (0.09 + 0.165 * k) - 1.5, 0, 3, h, '#b5ae9f'), (g.fillStyle = '#34312c'); }],
    door: [84, 126, sash(1, '#cdc7ba', '#5f6a72', [0.92], '#8d867a')], open: [84, 126, sash(2, '#cdc7ba', '#6f828f', [0.1, 0.3], '#8d867a')], pane: [100, 76, sash(2, '#d3cec2', '#8a9eac', [0.15], '#8d867a')], grey: [100, 76, sash(1, '#cdc7ba', '#66727a', [0.96], '#a39c8e')],
    opapA: [380, 60, (g, w, h) => { ground(g, w, h, '#3a9cc0'), says(g, 'οπαπ', w * 0.31, h * 0.48, w * 0.4, 'soft', 38, '#eef4f5', 700), (g.strokeStyle = '#c8402f'), (g.lineWidth = 5), g.beginPath(), g.moveTo(w * 0.06, h * 0.24), g.lineTo(w * 0.06 + 24, h * 0.76), g.moveTo(w * 0.06 + 24, h * 0.24), g.lineTo(w * 0.06, h * 0.76), g.stroke(); }], opapB: [350, 60, (g, w, h) => { ground(g, w, h, '#3a9cc0'), says(g, 'οπαπ', w * 0.6, h * 0.48, w * 0.4, 'soft', 38, '#eef4f5', 700), (g.strokeStyle = '#c8402f'), (g.lineWidth = 5), g.beginPath(), g.moveTo(w * 0.84, h * 0.24), g.lineTo(w * 0.84 + 24, h * 0.76), g.moveTo(w * 0.84 + 24, h * 0.24), g.lineTo(w * 0.84, h * 0.76), g.stroke(); }],
    bakery: [350, 90, (g, w, h) => { shade(g, w, h, '#6b2f1c', '#a8602a', '#5a2417'); const r = dice(8); for (let k = 0; k < 26; k++) (g.fillStyle = ['#d99a4a', '#c47c34', '#e8bd74'][k % 3]), g.beginPath(), g.ellipse(k % 2 ? w * 0.22 * r() : w * (0.78 + 0.22 * r()), h * (0.2 + 0.7 * r()), 13, 8, r(), 0, 7), g.fill(); (g.fillStyle = '#e9c36a'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.3, h * 0.38, 0, 0, 7), g.fill(), scrawl(g, w * 0.28, h * 0.24, w * 0.44, h * 0.52, 2, '#7a2418', 14); }],
    stores: [440, 112, (g, w, h) => { shade(g, w, h, '#7fb3dc', '#dfe9ee', '#8fbfe0'); scrawl(g, w * 0.16, h * 0.08, w * 0.68, h * 0.5, 1, '#c8322c', 21), says(g, 'STORES', w * 0.72, h * 0.52, w * 0.24, 'plain', 21, '#c8322c', 800), scrawl(g, w * 0.16, h * 0.64, w * 0.66, h * 0.32, 2, '#2f3f63', 9); (g.fillStyle = '#c98a68'); for (const x of [0.07, 0.93]) g.beginPath(), g.arc(w * x, h * 0.26, 9, 0, 7), g.fill(), g.fillRect(w * x - 11, h * 0.36, 22, h * 0.6); }],
    shop: [330, 285, (g, w, h) => { shade(g, w, h, '#2b3036', '#5d656a', '#24282c'), rect(g, w * 0.42, h * 0.14, w * 0.5, h * 0.4, '#5a4a8a'), rect(g, w * 0.46, h * 0.2, w * 0.2, h * 0.24, '#c9d4e0'), rect(g, w * 0.7, h * 0.2, w * 0.18, h * 0.24, '#b8453a'), rect(g, 0, h * 0.8, w, h * 0.2, '#3a4650'); (g.fillStyle = '#e6eef2'); for (let k = 0; k < 5; k++) g.fillRect(w * (0.06 + 0.19 * k), h * 0.07, 34, 4); (g.fillStyle = '#b9bcbb'); for (const x of [0, 0.32, 0.64, 0.98]) g.fillRect(w * x, 0, 6, h); }],
    shop2: [310, 285, (g, w, h) => { shade(g, w, h, '#3d4246', '#8b9290', '#34393c'); const r = dice(15); for (let k = 0; k < 16; k++) rect(g, w * (0.04 + 0.23 * (k % 4)), h * (0.24 + 0.16 * Math.floor(k / 4)), w * (0.1 + 0.08 * r()), h * 0.12, ['#8a2f2a', '#e3c44a', '#e6e6e0', '#3a9cc0', '#2f2f36'][Math.floor(5 * r())]); (g.fillStyle = '#b9bcbb'); for (const x of [0, 0.5, 0.98]) g.fillRect(w * x, 0, 6, h); }],
    shut: [300, 220, (g, w, h) => { slats(g, w, h, '#c6c1b3'), tags(g, 20, h * 0.3, w * 0.85, h * 0.25, ['#2a2a2c'], 25, 7, 3), tags(g, 20, h * 0.58, w * 0.7, h * 0.2, ['#2a2a2c'], 26, 5, 3); }], shutGreen: [340, 230, (g, w, h) => { slats(g, w, h, '#b9bba6'), rect(g, w * 0.03, h * 0.16, w * 0.8, h * 0.76, '#a9b85a'), piece(g, w * 0.04, h * 0.2, w * 0.78, h * 0.68, '#23251f', '#b5c468', 61), rect(g, w * 0.88, 0, w * 0.12, h, '#8fbfe0'), rect(g, w * 0.9, h * 0.1, w * 0.08, h * 0.3, '#c98a68'), rect(g, w * 0.9, h * 0.52, w * 0.08, h * 0.3, '#c98a68'); }],
  }),
  glows: [['N', 2.8, 1.3, 2.6, 1.8, 2, 2], ['N', 6.4, 1.3, 2.4, 2, 2, 2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_18': { 27496: hall, 14956: curve, 14958: school, 7968: hair, 4947: garden } };
