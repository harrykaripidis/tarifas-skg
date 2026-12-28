// Πατησίων with Λεωφόρος Αλεξάνδρας and Πλατεία Αιγύπτου, measured on panoramas of 2022 and 2023 (Mapillary 2995508760581698, 814810100237548, 1284937302212955, 796153355194216, 652012580285573, 1432677514157243,
// 819623392367002, 3285793661739986, 510701243828405) that tools/fronts-flat.py straightened. See src/world/portrait.js for what the numbers are. The places that come with these photos are 2 to 4 m off: they were found again from the corners of the houses.
import { BIG, CAFE, CLOTHES, DOOR, MARKET, OFFICE, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [-302, -1821];
const up = (n, y, f) => Array.from({ length: n }, (_, k) => f(y + k, k)).flat();
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

/** A sash window in its frame; how far the roller shutter is down. */
const sash = (frame, shut, bars = 1) => (g, w, h) => {
  ground(g, w, h, frame); const a = w * 0.07, b = h * 0.06, f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#4d5963'), f.addColorStop(0.5, '#2a3138'), f.addColorStop(1, '#3d4750');
  (g.fillStyle = f), g.fillRect(a, b, w - 2 * a, h - 2 * b), (g.fillStyle = '#dcdcd6'); for (let k = 1; k <= bars; k++) g.fillRect(a + ((w - 2 * a) * k) / (bars + 1) - 2, b, 4, h - 2 * b);
  if (shut) { (g.fillStyle = '#a5a49c'), g.fillRect(a, b, w - 2 * a, (h - 2 * b) * shut), (g.fillStyle = 'rgba(60,58,52,.35)'); for (let y = b; y < b + (h - 2 * b) * shut; y += 5) g.fillRect(a, y, w - 2 * a, 1.5); }
};
const balusters = (n, light, gap) => (g, w, h) => {
  ground(g, w, h, gap); const d = w / n;
  (g.fillStyle = light); for (let k = 0; k < n; k++) g.beginPath(), g.ellipse((k + 0.5) * d, h * 0.62, d * 0.32, h * 0.24, 0, 0, 7), g.fill(), g.fillRect((k + 0.34) * d, 0, d * 0.32, h);
  g.fillRect(0, 0, w, h * 0.2), g.fillRect(0, h * 0.86, w, h * 0.14); for (let k = 0; k <= n; k += 12) g.fillRect(k * d - d * 0.5, 0, d, h);
};
const scrawl = (back, inks, seed, slats = 0) => (g, w, h) => {
  ground(g, w, h, back); const r = dice(seed);
  g.lineJoin = g.lineCap = 'round';
  for (let k = 0; k < 7; k++) { g.strokeStyle = inks[k % inks.length], g.lineWidth = 3 + 5 * r(); let x = w * (0.02 + 0.13 * k), y = h * (0.35 + 0.4 * r()); g.beginPath(), g.moveTo(x, y); for (let q = 0; q < 5; q++) { const X = x + w * (0.12 * r() - 0.02), Y = h * (0.25 + 0.65 * r()); g.quadraticCurveTo(x + 12, Y, X, Y), (x = X); } g.stroke(); }
  if (slats) { (g.fillStyle = 'rgba(0,0,0,.28)'); for (let y = 0; y < h; y += slats) g.fillRect(0, y, w, 2); }
};

/* The union's house, number 69 */
const SALMON = 0xd6ad98, STUCCO = 0xe2dccf, IRON = 0x1b1c1e;
/** The stone base with the window of its cellar, and what sprays have left on it. */
const base = (seed) => (g, w, h) => {
  ground(g, w, h, '#8b897e'); const r = dice(seed);
  for (let k = 0; k < 5; k++) { (g.fillStyle = k % 2 ? '#93917f' : '#858479'), g.fillRect(0, (k * h) / 5, w, h / 5 - 3), (g.fillStyle = '#5c5b53'), g.fillRect(0, ((k + 1) * h) / 5 - 3, w, 3); for (let x = 30 + 50 * r(); x < w; x += 70 + 30 * r()) g.fillRect(x, (k * h) / 5, 2, h / 5); }
  (g.fillStyle = '#b9b5a8'), g.beginPath(), g.moveTo(w * 0.33, h), g.lineTo(w * 0.33, h * 0.42), g.quadraticCurveTo(w * 0.5, h * 0.2, w * 0.67, h * 0.42), g.lineTo(w * 0.67, h), g.fill(), g.fillRect(w * 0.46, h * 0.12, w * 0.08, h * 0.2);
  (g.fillStyle = '#17181a'), g.beginPath(), g.moveTo(w * 0.37, h * 0.95), g.lineTo(w * 0.37, h * 0.47), g.quadraticCurveTo(w * 0.5, h * 0.3, w * 0.63, h * 0.47), g.lineTo(w * 0.63, h * 0.95), g.fill();
  (g.fillStyle = '#3c3e40'); for (let x = 0.39; x < 0.63; x += 0.03) g.fillRect(w * x, h * 0.42, 2, h * 0.53);
  g.lineCap = 'round', (g.strokeStyle = 'rgba(232,230,224,.75)'), (g.lineWidth = 5); for (const x of [0.03, 0.72]) { let X = w * x, y = h * (0.45 + 0.2 * r()); g.lineWidth = 2 + 3 * r(), g.beginPath(), g.moveTo(X, y); for (let k = 0; k < 5; k++) g.bezierCurveTo(X + 14 * r(), y - h * 0.3 * r(), X - 4, y + h * 0.3 * r(), (X += w * (0.02 + 0.05 * r())), (y += h * 0.1 * (r() - 0.5))); g.stroke(); }
};
/** A tall window with its white surround and dark green shutters or panes. */
const tall = (shutters) => (g, w, h) => {
  ground(g, w, h, '#e2dccf'), (g.fillStyle = '#c4bdae'), g.fillRect(w * 0.06, h * 0.07, 3, h), g.fillRect(w * 0.94 - 3, h * 0.07, 3, h), g.fillRect(0, h * 0.05, w, 3);
  const a = w * 0.2, b = w * 0.6, t = h * 0.1; (g.fillStyle = '#23292a'), g.fillRect(a, t, b, h - t);
  if (shutters) { for (const s of [0, 1]) { (g.fillStyle = '#354741'), g.fillRect(a + s * b * 0.51, t + 3, b * 0.49, h - t), (g.fillStyle = '#22302c'); for (let y = t + 10; y < h - 6; y += 5) g.fillRect(a + s * b * 0.51 + 5, y, b * 0.49 - 10, 2); } } else { (g.fillStyle = '#aab4b3'); for (const x of [0.1, 0.46, 0.84]) g.fillRect(a + b * x, h * 0.32, b * 0.06, h * 0.68); g.fillRect(a, h * 0.32, b, 4), (g.fillStyle = 'rgba(215,215,205,.5)'), g.fillRect(a + b * 0.16, h * 0.34, b * 0.3, h * 0.66); }
  (g.fillStyle = '#efe9dc'), g.beginPath(), g.moveTo(w * 0.42, 0), g.lineTo(w * 0.58, 0), g.lineTo(w * 0.55, h * 0.12), g.lineTo(w * 0.45, h * 0.12), g.fill();
};
const pierced = (g, w, h) => { ground(g, w, h, '#ddd7ca'), (g.strokeStyle = '#8d867a'), (g.lineWidth = 3); for (let x = h * 0.4; x < w - h * 0.2; x += h * 0.62) g.beginPath(), g.arc(x, h * 0.5, h * 0.25, 0, 7), g.stroke(), g.beginPath(), g.moveTo(x - h * 0.2, h * 0.3), g.lineTo(x + h * 0.2, h * 0.7), g.moveTo(x + h * 0.2, h * 0.3), g.lineTo(x - h * 0.2, h * 0.7), g.stroke(); };
const AXES = [2.8, 6.5, 10.2];
const union = {
  name: 'patision-alexandras union', at: AT, seed: 11863, levels: 3, gf: 7.3, fh: 4.9, back: 0, first: 9, paint: SALMON,
  ring: [[-58.9, 14.8, 0], [-55, -5.3, 2], [-33.1, -0.7, 0], [-18.2, 1.9, 1], [-20.9, 14.1, 1], [-31.1, 12.3, 1], [-32.3, 18.7, 2]],
  frames: { E: { wall: 3 }, S: { wall: 4 }, P: { wall: 5 }, L: { wall: 6 } },
  storeys: { 3: [[12.49, 'blind']], 4: [[10.36, 'blind']], 5: [[6.51, 'blind']], 6: [[26.88, 'blind']] },
  plain: [...['E', 'S', 'P', 'L'].map((f) => [f, 0, null, 2.3, 7.3, 0, SALMON]), ...['E', 'S', 'P', 'L'].map((f) => [f, 0, null, -0.8, 2.3, 0, 0x8b897e])],
  panes: [['P', 0.9, 2.3, 2.4, 5.2, 0.04, DOOR]],
  boxes: [
    ...[[0.1, 1.15], [4.05, 5.25], [7.75, 8.95], [11.35, 12.4]].flatMap(([a, z]) => [['E', a, z, 12.45, 15.9, 0, 0.12, 0xcfa48e], ['E', a - 0.05, z + 0.05, 15.9, 16.35, 0, 0.2, STUCCO]]),
    ...[[0.2, 1.2], [4.6, 5.6], [9.2, 10.2]].flatMap(([a, z]) => [['S', a, z, 12.45, 15.9, 0, 0.12, 0xcfa48e], ['S', a - 0.05, z + 0.05, 15.9, 16.35, 0, 0.2, STUCCO]]),
    // the parapet, higher at its piers
    ['E', 0, 12.49, 17.1, 18.4, -0.4, -0.05, SALMON], ['S', 0, 10.36, 17.1, 18.4, -0.4, -0.05, SALMON], ...[[0, 1.2], [4.5, 8.5], [11.4, 12.49]].map(([a, z]) => ['E', a, z, 18.4, 18.8, -0.42, 0, SALMON]),
    // balconies of the first floor
    ['E', 4.4, 8.6, 7.15, 7.42, 0, 0.95, STUCCO], ...[4.6, 5.9, 6.9, 8.2].map((u) => ['E', u, u + 0.22, 6.55, 7.15, 0, 0.6, STUCCO]), ['E', 4.4, 4.9, 7.42, 8.4, 0.6, 0.95, STUCCO], ['E', 8.1, 8.6, 7.42, 8.4, 0.6, 0.95, STUCCO],
    ...[2.8, 10.2].map((u) => ['E', u - 1.05, u + 1.05, 7.35, 8.2, 0, 0.18, STUCCO]), ...AXES.map((u) => ['E', u - 1.1, u + 1.1, 11.2, 11.45, 0, 0.3, STUCCO]), ['E', 5.7, 7.3, 11.45, 11.75, 0, 0.26, STUCCO],
    // the porch with its columns, at the back of the garden
    ['P', 0.1, 6.4, 6.6, 7.5, 0, 2.2, SALMON], ['P', 0, 6.5, 6.3, 6.6, 0, 2.3, STUCCO], ['P', 0, 6.5, 7.5, 7.72, 0, 2.35, STUCCO], ...[0.25, 3, 5.75].flatMap((u) => [['P', u, u + 0.45, 2.3, 5.95, 1.7, 2.15, STUCCO], ['P', u - 0.1, u + 0.55, 5.95, 6.3, 1.6, 2.25, STUCCO]]),
    ...[0, 1, 2, 3, 4].map((k) => ['P', 0.1, 6.4, k ? 0.46 * k : -0.6, 0.46 * (k + 1), 0, 3.9 - 0.4 * k, k % 2 ? 0xd2cdc0 : 0xdcd7ca]), ['P', 3.1, 3.5, 0, 2.4, 3.4, 3.9, 0x8b897e],
    ['E', -6.6, 0, -0.6, 0.35, -0.25, 0, 0xcfcabd], ['E', -5.1, -4.55, 0.35, 3.1, -0.4, 0.05, IRON], ['E', -2.1, -1.8, 0.35, 2.7, -0.3, 0, IRON],
  ],
  rails: [...AXES.flatMap((u) => [['E', u - 0.95, u + 0.95, 2.5, 1.05, 0.22, 'ornate', IRON], ['E', u - 0.95, u + 0.95, 12.45, 1.05, 0.55, 'ornate', IRON]]), ['E', 4.9, 8.1, 7.42, 0.95, 0.9, 'ornate', IRON],
    ['P', 0.1, 6.4, 7.72, 0.95, 2.2, 'ornate', IRON], ['E', -4.55, -2.1, 0.35, 2.7, -0.12, 'ornate', IRON], ['E', -1.8, 0, 0.35, 1.9, -0.12, 'bars', IRON], ['E', -6.6, -5.1, 0.35, 1.9, -0.12, 'bars', IRON]],
  sweeps: [[2.3, 0.14, 0.24], [12.05, 0.5, 0.36], [16.4, 0.75, 0.7]].map(([y, out, h]) => ({ path: [['P', 0], ['P'], ['S'], ['E', null]], col: STUCCO, profile: [[0, y - 0.1], [out * 0.7, y], [out, y + h * 0.4], [out, y + h], [0, y + h + 0.06]] })),
  boards: [...[[0.02, 4.6], [4.6, 8.4], [8.4, 12.47]].map(([a, z], k) => ['E', a, z, 0, 2.28, 0.03, `base${k}`]), ['S', 5.4, 10.3, 0, 2.28, 0.03, 'base1'],
    ...AXES.map((u, k) => ['E', u - 1, u + 1, 2.52, 6.35, 0.05, k === 1 ? 'shutters' : 'shutters']), ...AXES.map((u, k) => ['E', u - 1, u + 1, 7.42, 11.15, 0.05, k === 2 ? 'shutters' : 'panes', 0.12]), ...AXES.map((u) => ['E', u - 1, u + 1, 12.45, 16.05, 0.05, 'panes', 0.12]),
    ...[2.9, 7.4].flatMap((u) => [['S', u - 1, u + 1, 2.52, 6.35, 0.05, 'shutters'], ['S', u - 1, u + 1, 7.42, 11.15, 0.05, 'shutters'], ['S', u - 1, u + 1, 12.45, 16.05, 0.05, 'panes', 0.12]]), ...[1.7, 4.7].flatMap((u) => [['P', u - 0.9, u + 0.9, 7.75, 11.2, 0.05, 'panes', 0.12], ['P', u - 0.9, u + 0.9, 12.45, 16.05, 0.05, 'panes']]),
    ...[2.8, 10.2].map((u) => ['E', u - 1, u + 1, 7.42, 8.15, 0.2, 'pierced']), ['E', 5.1, 7.9, 17.3, 18.75, 0.03, 'letters'], ...[2.8, 10].map((u) => ['E', u - 0.95, u + 0.95, 17.5, 18.2, -0.02, 'top'])],
  pictures: { base0: [190, 100, base(23)], base1: [190, 100, base(58)], base2: [190, 100, base(97)], shutters: [110, 210, tall(true)], panes: [110, 210, tall(false)], pierced: [170, 62, pierced], letters: plate(180, 93, '#d6ad98', [['ΓΣΕΕ', 0.5, 'slab', 58, '#2b2320']]), top: [150, 55, balusters(9, '#e2dccf', '#8d7466')] },
  hedges: [['E', -6.2, -2.2, -1.2, 1.1]],
  glows: [['P', 3, 3, 4, 2, 1.6, 1]],
};

/* The white block of flats at the corner of Φερών: ΟΠΑΠ and the exchange office */
const PALE = 0xe9e6dc, OPAP = 0x1d62c4, SLABS = 0xdfdbd0;
function star(g, x, y, s) {
  g.lineCap = 'round', (g.lineWidth = s * 0.3); [['#1f9a9a', -0.62, -0.75], ['#e58a2a', 0.62, -0.75], ['#d23a2c', -0.6, 0.75], ['#d23a2c', 0.6, 0.75], ['#24356e', 0, -0.8]].forEach(([c, dx, dy]) => { g.strokeStyle = c, g.beginPath(), g.moveTo(x, y), g.lineTo(x + dx * s, y + dy * s), g.stroke(); });
  (g.fillStyle = '#f0c53c'); for (const d of [-1, 1]) g.beginPath(), g.arc(x + d * s * 0.68, y + s * 0.86, s * 0.16, 0, 7), g.fill();
}
function opapSign(g, w, h) {
  const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#1b62c0'), f.addColorStop(0.55, '#2274d2'), f.addColorStop(1, '#3795e6'), (g.fillStyle = f), g.fillRect(0, 0, w, h); const r = dice(9);
  for (let k = 0; k < 70; k++) (g.fillStyle = `rgba(120,200,250,${0.1 + 0.18 * r()})`), g.fillRect(w * (0.62 + 0.38 * r()), h * r(), 12 + 14 * r(), 7 + 8 * r());
  (g.fillStyle = '#eef3f6'); for (const [x, y] of [[0.07, 0.24], [0.1, 0.5], [0.81, 0.62]]) g.fillRect(w * x, h * y, 11, 11);
  star(g, w * 0.4, h * 0.48, h * 0.34), says(g, 'οπαπ', w * 0.53, h * 0.46, w * 0.2, 'round', h * 0.58, '#ffffff');
}
function gram(g, x, y, r) { (g.fillStyle = '#d8352c'), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill(), (g.strokeStyle = '#fff'), (g.lineWidth = r * 0.24), g.beginPath(), g.arc(x, y, r * 0.55, -0.3, 4.6), g.stroke(), g.beginPath(), g.moveTo(x, y), g.lineTo(x + r * 0.62, y - r * 0.1), g.lineTo(x + r * 0.62, y - r * 0.62), g.stroke(); }
const moneygram = (g, w, h) => { ground(g, w, h, '#1d1c1e'), gram(g, h * 0.62, h * 0.4, h * 0.27), says(g, 'MoneyGram', w * 0.6, h * 0.38, w * 0.66, 'soft', h * 0.42, '#f4f2ee'), says(g, 'money transfer', w * 0.62, h * 0.76, w * 0.5, 'soft', h * 0.24, '#d9d6d0'); };
const agency = (g, w, h) => {
  ground(g, w, h, '#241516'), (g.fillStyle = '#3a2f2f'), g.fillRect(0, 0, w, h * 0.4), (g.fillStyle = '#c3281f'), g.fillRect(w * 0.03, h * 0.62, w * 0.94, h * 0.38), g.beginPath(), g.moveTo(w * 0.6, h * 0.1), g.lineTo(w * 0.97, h * 0.1), g.lineTo(w * 0.97, h * 0.7), g.fill();
  (g.fillStyle = '#f0eeea'), g.beginPath(), g.moveTo(w * 0.6, h * 0.08), g.lineTo(w * 0.97, h * 0.08), g.lineTo(w * 0.86, h * 0.36), g.fill(), gram(g, w * 0.83, h * 0.17, h * 0.05), (g.strokeStyle = '#cfcac4'), (g.lineWidth = 6), g.beginPath(), g.arc(w * 0.45, h * 0.62, h * 0.42, -1.2, 0.8), g.stroke();
  for (const [x, y, c] of [[0.12, 0.2, '#d8d4cc'], [0.33, 0.18, '#d8d4cc'], [0.5, 0.25, '#7fa6c0'], [0.2, 0.5, '#e8e6e0'], [0.36, 0.54, '#25395c']]) (g.fillStyle = c), g.fillRect(w * x, h * y, w * 0.12, h * 0.13);
  (g.fillStyle = '#101012'), g.fillRect(0, 0, 6, h), g.fillRect(w - 6, 0, 6, h), g.fillRect(w * 0.55, 0, 4, h);
};
const change = (g, w, h) => { ground(g, w, h, '#0f0e10'), says(g, 'i', w * 0.09, h * 0.44, 30, 'plain', h * 0.5, '#e9e2de'), says(g, 'X', w * 0.22, h * 0.42, 60, 'slab', h * 0.72, '#ff4c33'), says(g, 'change', w * 0.62, h * 0.46, w * 0.6, 'plain', h * 0.44, '#e6dcf6'), (g.fillStyle = '#c8406a'); for (let x = 0.1; x < 0.92; x += 0.05) g.fillRect(w * x, h * 0.82, w * 0.025, 4); };
const LOW = 4.9, STEP = 3.17, inBalcony = (f, a, z, out, y) => [[f, a, z, y - 0.12, y + 0.2, 0, out, SLABS], [f, a, a + 0.14, y + 0.2, y + 1.12, 0, out, PALE], [f, z - 0.14, z, y + 0.2, y + 1.12, 0, out, PALE], [f, a + 0.14, z - 0.14, y + 0.2, y + 1.12, out - 0.14, out, PALE]];
const flat6 = (f) => up(6, 0, (_, k) => f(LOW + k * STEP, k));
const white = {
  name: 'patision-alexandras opap', at: AT, seed: 2604, levels: 7, gf: LOW, fh: STEP, back: 0, first: 9, paint: PALE,
  ring: [[-32.7, -21.1, 1], [-19.6, -18.8, 1], [-20.2, -15.1, 1], [-15.2, -14.2, 1], [-18.2, 1.9, 0], [-33.1, -0.7, 2], [-31.5, -9.9, 2], [-34.6, -10.4, 0]],
  frames: { N2: { wall: 0 }, St: { wall: 1 }, N: { wall: 2 }, E: { wall: 3 }, back: { wall: 3, from: [7.9, -4], to: [16.3, -4] }, side: { wall: 3, from: [7.9, 0], to: [7.9, -4] } },
  storeys: { 0: [[13.3, 'blind']], 1: [[3.75, 'blind']], 2: [[5.08, 'blind']], 3: [[16.38, 'blind']] },
  plain: [['E', 0, 7.9, -0.8, LOW, 0, 0xc9c6bc], ['E', 7.9, null, 4.35, LOW, 0, PALE], ['N', 0, 4, 4.35, LOW, 0, PALE], ['N', 4, null, -0.8, LOW, 0, 0xa8906c], ['St', 0, null, -0.8, LOW, 0, 0xa8906c], ['N2', 0, null, -0.8, LOW, 0, 0xa8906c], ['back', 0, null, -0.6, 4.35, 0, 0x4a4744], ['side', 0, null, -0.6, 4.35, 0, 0xa19d92]],
  panes: [['E', 0.4, 3.4, 0.35, 3.1, 0.04, BIG, CAFE], ['E', 3.95, 7.4, 0.1, 3.1, 0.04, BIG, CAFE], ['back', 1.2, 3.1, 0, 2.9, 0.05, DOOR], ['back', 4, 8.2, 0.1, 3, 0.05, BIG, OFFICE, 2]],
  boxes: [
    ...[[-0.02, 0.35], [3.45, 3.9], [7.45, 7.95], [11.35, 11.85]].map(([a, z]) => ['E', a, z, -0.6, 4.35, -0.45, 0.06, 0xc4c1b7]), ['E', 15.75, 16.42, -0.6, 4.35, -0.65, 0.04, 0xc4c1b7],
    ['E', 0.3, 7.7, 3.2, 4.42, 0.05, 0.3, OPAP], ['E', 11.9, 16.45, 3.2, 4.33, -0.2, 0.1, 0x1a191b], ['N', -0.08, 5, 3.2, 4.33, -0.2, 0.1, 0x1a191b], ['N2', 0.75, 4.95, 2.95, 4.05, 0, 0.12, 0x1a191b], ['N2', 5.6, 8.6, 2.95, 4.05, 0, 0.12, 0x1a191b],
    ['N2', 0, 13.3, 4.25, 4.4, 0, 0.9, 0x8f8776], ...[[9, 2.6], [9, 1.7], [12.2, 2.9], [12.2, 2]].map(([u, y]) => ['N2', u, u + 0.85, y, y + 0.7, 0, 0.35, 0xd9d8d2]),
    ...flat6((y) => [...inBalcony('E', 3.9, 12.6, 1.3, y), ...inBalcony('N2', 0.7, 4.9, 1.1, y), ...inBalcony('N2', 8.4, 12.6, 1.1, y)]),
    ...flat6((y) => [['E', 1.75, 'E'], ['E', 14.5, 'E'], ['N', 2.3], ['St', 1.9], ['N2', 6.5]].map(([f, u]) => [f, u - 1, u + 1, y + 0.84, y + 0.95, 0, 0.12, SLABS])),
  ],
  floors: [['E', [[7.9, 0], [16.38, 0], [16.38, -4], [7.9, -4]], 4.36, false, 0xb9b5aa]],
  cloths: [['E', 0.35, 3.5, 3.3, 1.15, 0.9, OPAP, 0.3], ['E', 3.85, 7.65, 3.3, 1.15, 0.9, OPAP, 0.3], ['E', 8.4, 12.4, LOW + 5 * STEP + 2.75, 1.25, 0.5, 0x2d5fa0]],
  rails: [['E', 0.2, 16.3, 24.2, 0.7, 0.6, 'bars', 0xc9c8c2], ['N', 0, 5, 24.2, 0.7, 0.6, 'bars', 0xc9c8c2]],
  hedges: [['E', 0.8, 3.1, 0.35, 0.8], ['E', 4.4, 7.2, 0.35, 0.8], ['E', 12.4, 15.2, 0.5, 1.3]],
  sweeps: [{ path: [['E', 0], ['E'], ['N'], ['St'], ['N2', null]], col: 0xd6d2c6, profile: [[0, 23.72], [0.85, 23.8], [0.9, 24.12], [0, 24.2]] }],
  boards: [['E', 0.32, 7.68, 3.22, 4.4, 0.32, 'opap', 0.5], ['E', 2.2, 3.4, 2.2, 2.4, 1.48, 'small', 0.2], ['E', 6.3, 7.55, 2.2, 2.4, 1.48, 'small', 0.2],
    ['E', 11.92, 14.9, 3.25, 4.28, 0.12, 'gram', 0.45], ['E', 14.95, 16.4, 3.25, 4.28, 0.13, 'change', 0.9], ['N', 0, 1.45, 3.25, 4.28, 0.13, 'change', 0.9], ['N', 1.6, 4.9, 3.25, 4.28, 0.12, 'gram', 0.45], ['N2', 0.8, 4.9, 3, 4, 0.14, 'gram', 0.45], ['N2', 5.65, 8.55, 3, 4, 0.14, 'gram', 0.45],
    ['N2', 0.8, 4.9, 0.05, 2.95, 0.05, 'agency', 0.3], ['N2', 5.65, 8.55, 0.05, 2.95, 0.05, 'agency', 0.3], ['N2', 10.2, 13.2, 0, 2.6, 0.05, 'sprayed'],
    ...flat6((y, k) => [['E', 1.75, 'a'], ['E', 14.5, 'b'], ['N', 2.3, 'b'], ['St', 1.9, 'a'], ['N2', 6.5, 'b']].map(([f, u], n) => [f, u - 0.95, u + 0.95, y + 0.95, y + 2.5, 0.04, (n + k) % 3 ? 'win' : 'shut', (n + 2 * k) % 5 ? 0 : 0.5])),
    ...flat6((y, k) => [['E', 5.9], ['E', 10.4], ['N2', 2.6], ['N2', 10.3]].map(([f, u], n) => [f, u - 1, u + 1, y + 0.2, y + 2.45, 0.04, (n + k) % 3 ? 'door' : 'half', (n + k) % 4 ? 0 : 0.5])),
    ...flat6((y, k) => [...(k === 1 ? [] : [['E', 4.05, 12.45, y + 0.24, y + 1.08, 1.32, 'long']]), ['N2', 0.85, 4.75, y + 0.24, y + 1.08, 1.12, 'short'], ['N2', 8.55, 12.45, y + 0.24, y + 1.08, 1.12, 'short']]), ['E', 4, 12.5, LOW + STEP + 0.24, LOW + STEP + 1.1, 1.33, 'glp']],
  pictures: { opap: [590, 94, opapSign], small: plate(120, 20, '#1d62c4', [['οπαπ', 0.45, 'round', 19, '#fff']]), gram: [300, 94, moneygram], change: [160, 112, change], agency: [270, 192, agency], sprayed: [150, 125, scrawl('#8f8b80', ['#2f8fa8', '#e07a2e', '#1f2a30'], 5, 9)], win: [96, 78, sash('#d8d5ca', 0)], shut: [96, 78, sash('#d8d5ca', 0.72)], door: [100, 112, sash('#d8d5ca', 0.18, 3)], half: [100, 112, sash('#d8d5ca', 0.6, 3)],
    long: [420, 42, balusters(48, '#e9e6dc', '#8d897f')], short: [195, 42, balusters(20, '#e9e6dc', '#8d897f')], glp: [425, 43, (g, w, h) => { ground(g, w, h, '#eceae6'); for (const x of [0.08, 0.55, 0.92]) says(g, 'GLP', w * x, h * 0.5, 60, 'plain', 24, '#54779a', 500); for (const x of [0.3, 0.74]) says(g, 'ΕΝΟΙΚΙΑΖΕΤΑΙ', w * x, h * 0.5, 90, 'plain', 14, '#6d7f92'); }] },
  glows: [['E', 4, 1.3, 2.8, 1.1, 1.5, 2.2], ['N', 2.5, 1.3, 3, 2.4, 1.4, 1.4], ['N2', 3, 1.3, 3, 2.6, 1.3, 1.2]],
};

/* The offices over the supermarket and the outlet, number 73 */
const CHALK = 0xe6e4de, SEAM = 0x2c2c2c, FLOOR = 6.2, RISE = 3.4;
const figura = (note) => (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#c6cfca'), f.addColorStop(1, '#a9b5b1'), (g.fillStyle = f), g.fillRect(0, 0, w, h); (g.fillStyle = '#e4e4df'); for (let k = 0; k <= Math.round(w / 60); k++) g.fillRect(k * 60 - 2, 0, 4, h); if (note) says(g, 'DR.', w * 0.06, h * 0.72, 30, 'plain', h * 0.16, '#3c4245'), says(g, 'Figura', w * 0.51, h * 0.5, w * 0.76, 'soft', h * 0.66, '#2d3336'), says(g, 'MD', w * 0.95, h * 0.72, 30, 'plain', h * 0.16, '#3c4245'); };
const little = (g, w, h) => { ground(g, w, h, '#d6d9d5'); for (let k = 0; k < 8; k++) { const x = (w * (k + 0.5)) / 8; (g.fillStyle = '#b9393a'), g.beginPath(), g.arc(x - 26, h * 0.5, 8, 0, 7), g.fill(), says(g, 'Figura', x + 8, h * 0.5, 56, 'didot', 21, '#5d6264'), (g.fillStyle = '#eceae5'), g.fillRect((w * k) / 8 - 2, 0, 4, h); } };
const market = (g, w, h) => {
  ground(g, w, h, '#d8cdbd'); const r = dice(31); for (let k = 0; k < 40; k++) (g.fillStyle = ['#b9a48a', '#c8b79c', '#a9b59a', '#d3ab94'][k % 4]), g.fillRect(w * 0.94 * r(), h * 0.62 * r(), 18, 13);
  says(g, 'ΑΘΗΝΑ', w * 0.45, h * 0.16, w * 0.5, 'plain', h * 0.26, '#c5281f'), says(g, 'SUPER MARKET', w * 0.5, h * 0.42, w * 0.86, 'plain', h * 0.3, '#c5281f'), says(g, 'ΠΑΝΤΟΠΩΛΕΙΟ', w * 0.62, h * 0.65, w * 0.5, 'plain', h * 0.15, '#4a2a22'), (g.fillStyle = '#c5281f'), g.fillRect(0, h * 0.79, w, h * 0.21), says(g, 'ΠΑΤΗΣΙΩΝ 73 & ΦΕΡΩΝ', w * 0.5, h * 0.9, w * 0.7, 'plain', h * 0.14, '#fff');
};
const mystik = (g, w, h) => {
  ground(g, w, h, '#d6d5d2'), (g.fillStyle = '#b63a4c'), g.fillRect(0, 0, w * 0.28, h), (g.fillStyle = '#8fc0b4'), g.fillRect(w * 0.28, 0, w * 0.28, h), (g.fillStyle = '#e8b9a4'), g.beginPath(), g.ellipse(w * 0.15, h * 0.62, w * 0.05, h * 0.32, 0, 0, 7), g.fill(), (g.fillStyle = '#f0ebe4'), g.beginPath(), g.ellipse(w * 0.43, h * 0.62, w * 0.05, h * 0.34, 0.2, 0, 7), g.fill();
  (g.fillStyle = '#22305c'), g.beginPath(), g.arc(w * 0.78, h * 0.36, h * 0.23, 0, 7), g.fill(), (g.strokeStyle = '#e8e8ea'), (g.lineWidth = 4), g.beginPath(), g.arc(w * 0.79, h * 0.36, h * 0.13, 1.2, 5), g.stroke(), says(g, 'MYSTIK', w * 0.78, h * 0.78, w * 0.36, 'tech', h * 0.24, '#5b5e66');
};
const outlet = (g, w, h) => { ground(g, w, h, '#e6e5e2'); [...'OUTLET'].forEach((c, k) => says(g, c, w / 2, h * (0.06 + 0.09 * k), w * 0.8, 'slab', 25, '#262a35')), (g.fillStyle = '#22305c'), g.beginPath(), g.arc(w / 2, h * 0.59, w * 0.3, 0, 7), g.fill(), [...'OUTL'].forEach((c, k) => says(g, c, w / 2, h * (0.69 + 0.09 * k), w * 0.8, 'slab', 25, '#262a35')); };
const offices = {
  name: 'patision-alexandras figura', at: AT, seed: 2963, levels: 6, gf: FLOOR, fh: RISE, back: 0, first: 9, paint: CHALK,
  ring: [[-31.9, -46.9, 2], [-22.7, -45.2, 2], [-22.1, -48.6, 0], [-9.6, -46.3, 1], [-12.94, -28.3, 1], [-34.66, -32.2, 0]],
  frames: { E: { wall: 3 }, S: { wall: 4 } },
  storeys: { 3: [[18.31, 'blind']], 4: [[22.07, 'blind']] },
  plain: [['E', 0, null, -0.8, FLOOR, 0, 0x3a3836], ['S', 0, null, -0.8, FLOOR, 0, 0x4d4a47]],
  panes: [
    ['E', 0.95, 6.3, 0.1, 2.75, 0.05, BIG, MARKET, 3], ['E', 6.95, 10.15, 0.1, 3.1, 0.05, BIG, CLOTHES, 2], ['E', 10.65, 13.55, 0.1, 3.1, 0.05, BIG, CLOTHES, 2], ['S', 12.4, 21.6, 0.1, 2.75, 0.05, BIG, MARKET, 4], ['S', 6.5, 8, 0, 2.6, 0.05, DOOR],
    ['E', 0.5, 10.6, 9.95, 11.75, 0.04, BIG, OFFICE, 5, 2], ['E', 11.2, 13.8, 10.1, 11.65, 0.04, BIG, OFFICE, 2, 2], ['E', 15.2, 17.7, 10.1, 11.65, 0.04, BIG, OFFICE, 2, 2], ['E', 14.6, 17.8, 16.6, 18.5, 0.04, BIG, OFFICE, 2, 4], ['E', 0.6, 17.6, 20.5, 22.4, 0.04, BIG, OFFICE, 7, 5],
    ...[6.95, 9.95, 13.25, 16.6].flatMap((y, k) => [['S', 1.2, 17.6, y, y + (k ? 1.85 : 1.2), 0.04, BIG, OFFICE, 8, k + 1], ['S', 19.9, 21.95, y, y + (k ? 1.85 : 1.2), 0.04, BIG, OFFICE, 1, k + 1]]),
  ],
  boxes: [
    ...['E', 'S'].flatMap((f) => [9.3, 12.7, 16.05].map((y) => [f, 0.02, f === 'E' ? 18.3 : 22.05, y, y + 0.1, 0, 0.03, SEAM])), ...[[3, 9.35], [9, 9.4], [2, 12.75], [7.5, 12.75], [14, 12.75], [4, 16.12], [9, 16.12], [14, 16.12]].map(([u, y]) => ['E', u, u + 0.8, y - 0.5, y - 0.1, 0, 0.08, 0xb3aea2]),
    ...[[3, 12.4], [6, 16], [9, 12.3], [12, 15.9], [15.5, 9.2]].map(([u, y]) => ['S', u, u + 0.9, y - 0.2, y + 0.45, 0, 0.55, 0xd2d1cb]),
    ['E', 0.3, 0.9, -0.6, 4.7, 0, 0.12, 0xc8302a], ['S', 21.65, 22.05, -0.6, 4.7, 0, 0.12, 0xc8302a], ['E', 13.95, 18.2, 3.3, 4.7, 0, 0.12, 0x17161a],
  ],
  cloths: [['S', 12.3, 21.8, 4.95, 0.12, 2.6, 0xcfc9bb, 1.35]],
  sweeps: [
    { path: [['S', 3], ['S'], ['E', 17.9]], col: 0xdad7cf, profile: [[0, 4.95], [1.6, 5], [1.6, 5.9], [0, 5.95]] }, { path: [['S', 9], ['S'], ['E', 17.9]], col: 0xcfd3d2, profile: [[1.4, 5.93], [1.62, 6.08], [1.62, 6.8], [1.4, 6.8], [1.4, 5.93]] },
    { path: [['S', 0], ['S'], ['E', null]], col: 0xd3d0c7, profile: [[0, 19.35], [1.8, 19.5], [1.8, 20.05], [1.7, 20.05], [0, 20.08]] }, { path: [['S', 0], ['S'], ['E', null]], col: CHALK, profile: [[0, 22.6], [0.8, 22.65], [0.8, 23.6], [0, 23.62]] },
  ],
  rails: [['E', 0, 18.2, 20.05, 0.8, 1.72, 'bars', 0xd9dcda], ['E', 0.5, 17.8, 23.6, 0.8, 0.3, 'bars', 0x55524c], ['S', 0, 21.8, 20.05, 0.8, 1.72, 'bars', 0xd9dcda]],
  boards: [['E', 0.95, 6.35, 2.85, 4.6, 0.1, 'market', 0.35], ['E', 0.2, 6.6, 4.45, 4.95, 1.66, 'valance', 0.05], ['S', 12.3, 21.9, 2.02, 2.32, 1.5, 'valance', 0.05], ['E', 6.95, 10.15, 3.15, 4.65, 0.06, 'mystik', 0.35], ['E', 10.65, 13.55, 3.15, 4.65, 0.06, 'mystik', 0.35],
    ...[6.55, 10.18, 13.58].map((u) => ['E', u, u + 0.42, 0.1, 4.65, 0.1, 'outlet', 0.15]), ['E', 14.3, 17.9, 0, 3.25, 0.06, 'shutter'], ['E', 14.6, 17.6, 3.6, 4.4, 0.14, 'premier', 0.2],
    ['E', 0.6, 17.7, 7, 8, 0.05, 'little', 0.1], ['E', 0.5, 17.8, 13.25, 15.1, 0.04, 'blank', 0.12], ['E', 0.9, 6.4, 13.27, 15.08, 0.07, 'figura', 0.15], ['E', 7.9, 12.1, 13.45, 14.85, 0.07, 'figura', 0.15], ['E', 13.9, 17.75, 13.5, 14.8, 0.07, 'figura', 0.15], ['E', 0.5, 4.6, 16.6, 18.5, 0.07, 'dance', 0.1], ['E', 4.7, 14.5, 16.6, 18.5, 0.05, 'euro', 0.05], ['S', 19.95, 21.9, 16.6, 18.45, 0.07, 'dance', 0.1]],
  pictures: { market: [370, 126, market], valance: plate(500, 40, '#dcd6cb', [['SUPER MARKET   ΑΘΗΝΑ   ΠΑΤΗΣΙΩΝ 73', 0.52, 'plain', 25, '#26262a']]), mystik: [240, 112, mystik], outlet: [38, 410, outlet], shutter: [230, 200, scrawl('#7a3b2c', ['#2a1512', '#c98a3a', '#d8c9a6'], 13, 9)], premier: plate(270, 72, '#17161a', [['Premier', 0.52, 'soft', 48, '#d2382e']]), little: [680, 40, little], figura: [300, 99, figura(true)], blank: [420, 45, figura(false)],
    dance: plate(240, 110, '#3b3558', [['Σχολή Χορού', 0.5, 'didot', 38, '#d9d6e2']]), euro: [340, 60, (g, w, h) => { figura(false)(g, w, h), says(g, 'EURODANCE', w / 2, h * 0.52, w * 0.92, 'didot', 45, '#8f8d86'); }] },
  glows: [['E', 3.5, 1.5, 3.4, 2.6, 2.4, 1.9], ['E', 10.2, 1.5, 3.4, 2.2, 2.2, 2.2], ['S', 17, 1.6, 3.2, 2, 1.9, 1.5]],
};

/* The ochre house of between the wars, with the round corner */
const OCHRE = 0xcdb285, BRICK = 0xab7768, MARBLE = 0xd9d6cd, CORNICE = 0xbb9f74, TOP = 20.3;
const shuttered = (g, w, h) => {
  ground(g, w, h, '#ccb081'), (g.fillStyle = '#a57f48'), g.fillRect(w * 0.08, h * 0.05, 3, h), g.fillRect(w * 0.92, h * 0.05, 3, h); const a = w * 0.17, b = w * 0.66; (g.fillStyle = '#28323b'), g.fillRect(a, h * 0.06, b, h * 0.9);
  (g.fillStyle = '#7e8f9b'); for (const x of [0.32, 0.5, 0.68]) g.fillRect(a + b * x - 1.5, h * 0.06, 3, h * 0.9); for (const y of [0.3, 0.5, 0.7]) g.fillRect(a, h * y, b, 2.5);
  for (const s of [0, 1]) { (g.fillStyle = '#5b7080'), g.fillRect(a + s * b * 0.8, h * 0.06, b * 0.2, h * 0.9), (g.fillStyle = '#3d4e5b'); for (let y = h * 0.09; y < h * 0.94; y += 5) g.fillRect(a + s * b * 0.8 + 2, y, b * 0.2 - 4, 2); }
};
const flutes = (g, w, h) => { ground(g, w, h, '#d0b687'), (g.fillStyle = '#b0966a'); for (let k = 1; k < 7; k++) g.fillRect((w * k) / 7 - 1, h * 0.05, 2.5, h * 0.92); (g.fillStyle = '#dcc498'), g.fillRect(0, 0, w, h * 0.035), g.fillRect(0, h * 0.975, w, h * 0.025), (g.fillStyle = '#8d6d40'), g.fillRect(0, h * 0.5, w, 2); };
const greatDoor = (g, w, h) => {
  ground(g, w, h, '#8a5f2e'); for (const s of [0, 1]) { const x = w * (0.06 + 0.47 * s), b = w * 0.41; (g.fillStyle = '#a4753b'), g.fillRect(x, h * 0.02, b, h * 0.96); for (const [y, t] of [[0.07, 0.15], [0.27, 0.42], [0.77, 0.17]]) (g.fillStyle = y > 0.7 ? '#8f632f' : '#1d1a17'), g.beginPath(), g.roundRect(x + b * 0.2, h * y, b * 0.6, h * t, 9), g.fill(); }
  (g.fillStyle = '#5a3c1a'), g.fillRect(w * 0.49, 0, 4, h);
};
const arch = (g, w, h) => { ground(g, w, h, '#cdb285'), (g.fillStyle = '#28323a'), g.beginPath(), g.moveTo(w * 0.05, h), g.lineTo(w * 0.05, h * 0.5), g.ellipse(w / 2, h * 0.5, w * 0.45, h * 0.44, 0, Math.PI, 0), g.lineTo(w * 0.95, h), g.fill(), (g.fillStyle = '#5d6a70'); for (const x of [0.24, 0.72]) g.fillRect(w * x, h * 0.12, w * 0.035, h); g.fillRect(w * 0.06, h * 0.45, w * 0.88, 5); };
const pierce = (g, w, h) => { ground(g, w, h, '#d9d6cd'), (g.fillStyle = '#5a574f'); for (let x = w * 0.05; x < w * 0.93; x += 13) for (let y = h * 0.2; y < h * 0.8; y += 13) g.fillRect(x, y, 7, 7); (g.fillStyle = '#d9d6cd'); for (const x of [0, 0.23, 0.74, 0.97]) g.fillRect(w * x, 0, w * 0.035, h); };
const marble = (f, long, from = 0) => [[f, from, long, -0.8, 0.9, 0, 0.12, MARBLE], [f, from, long, 2.62, 3.12, 0, 0.18, MARBLE]];
const ochre = {
  name: 'patision-alexandras ochre', at: AT, seed: 2964, levels: 4, gf: 7.7, fh: 4.2, back: 0, first: 9, paint: OCHRE,
  ring: [[-24, -48.4, 2], [-31.3, -49.8, 2], [-28.3, -66.3, 1], [-9, -62.75, 1], [-7.65, -62.1, 1], [-6.93, -60.6, 1], [-9.6, -46.3, 0], [-18.9, -48, 2]],
  frames: { N: { wall: 2 }, C2: { wall: 3 }, C1: { wall: 4 }, E: { wall: 5 } },
  storeys: { 2: [[19.62, 'blind']], 3: [[1.5, 'blind']], 4: [[1.66, 'blind']], 5: [[14.55, 'blind']] },
  plain: [['E', 'N'], ['C1', 'C2']].flat().map((f) => [f, 0, null, -0.8, 7.7, 0, OCHRE]),
  panes: [],
  boxes: [
    ...['E', 'N'].flatMap((f) => up(9, 0, (_, k) => [[f, 0.02, f === 'E' ? 14.5 : 19.6, 3.55 + 0.46 * k, 3.59 + 0.46 * k, 0, 0.02, 0x8c7650]])), ...marble('E', 1.3), ...marble('E', 14.55, 4.15), ...marble('N', 19.62), ...marble('C1', 1.66), ...marble('C2', 1.5),
    ['E', 0, 0.32, 0.9, 2.62, 0, 0.12, MARBLE], ['E', 4.1, 4.45, 0.9, 2.62, 0, 0.12, MARBLE], ['E', 5.25, 5.95, 0.9, 2.62, 0, 0.12, MARBLE], ['E', 8.95, 10.4, 0.9, 2.62, 0, 0.12, 0xbfc3c6], ['E', 13.95, 14.55, 0.9, 2.62, 0, 0.12, MARBLE], ['E', 4.45, 5.25, 0.9, 2.62, 0, 0.08, 0xe4e3de], ['E', 5.95, 8.95, 0.9, 2.62, 0, 0.06, 0xab875a], ['E', 10.4, 13.95, 0.9, 2.62, 0, 0.06, 0xab875a],
    // the marble round the great door
    ['E', 1.3, 1.95, -0.6, 4.1, 0, 0.32, MARBLE], ['E', 3.55, 4.15, -0.6, 4.1, 0, 0.32, MARBLE], ['E', 1.3, 4.15, 3.7, 4.5, 0, 0.32, MARBLE], ['E', 1.15, 4.3, 4.5, 4.75, 0, 0.5, MARBLE], ['E', 1.2, 4.3, -0.6, 0.18, 0, 0.6, MARBLE],
    ['E', 5.5, 9.1, 3.12, 3.35, 0, 0.75, MARBLE],
    // strips of brick red between the pilasters
    ...[[0, 0.35], [4.75, 5.1], [9.2, 9.5], [13.95, 14.55]].map(([a, z]) => ['E', a, z, 7.8, TOP, 0, 0.03, BRICK]), ...[8.3, 12.5, 16.7].slice(1).flatMap((y) => [2.55, 11.6].map((u) => ['E', u - 0.5, u + 0.5, y - 1.5, y - 0.45, 0, 0.05, BRICK])),
    ...[[2.6, 0.7]].flatMap(() => [4.6, 9.4, 14.2].map((u) => ['N', u - 0.25, u + 0.25, 7.8, TOP, 0, 0.03, BRICK])),
    ...[7.95, 12.15, 16.35].flatMap((y) => [['E', 5.1, 9.2, y, y + 0.24, 0, 1.15, CORNICE], ...[5.5, 6.7, 7.4, 8.6].map((u) => ['E', u, u + 0.25, y - 0.4, y, 0, 0.8, CORNICE])]),
    ...up(12, 0, (_, k) => [['E', 0.3 + 1.18 * k, 0.6 + 1.18 * k, 20, 20.3, 0, 0.85, CORNICE]]), ...up(15, 0, (_, k) => [['N', 0.4 + 1.3 * k, 0.7 + 1.3 * k, 20, 20.3, 0, 0.85, CORNICE]]), ...[0.4, 3.7, 8.8, 12.3].map((u) => ['E', u, u + 1.5, 21.3, 21.9, -0.8, -0.1, OCHRE]),
  ],
  sweeps: [{ path: [['E', 0], ['E'], ['C1'], ['C2'], ['N', null]], col: CORNICE, profile: [[0, 20.28], [1.05, 20.36], [1.2, 20.7], [1.3, 21.25], [0, 21.35]] }, { path: [['E', 0], ['E'], ['C1'], ['C2'], ['N', null]], col: CORNICE, profile: [[0, 7.5], [0.25, 7.6], [0.28, 7.8], [0, 7.85]] }],
  rails: [8.19, 12.39, 16.59].map((y) => ['E', 5.1, 9.2, y, 0.95, 1.1, 'ornate', 0x35454f]),
  boards: [['E', 0.36, 1.15, 0, 2.5, 0.14, 'small'], ['E', 1.95, 3.55, 0.18, 3.7, 0.1, 'door'], ['E', 9.05, 14.4, 2.72, 3.05, 0.2, 'clinic', 0.1], ['E', 5.5, 9.1, 3.35, 4.2, 0.78, 'pierce'], ['E', 5.7, 8.9, 4.2, 6.9, 0.05, 'arch', 0.1], ['E', 11, 12.3, 4.3, 6.7, 0.05, 'pane', 0.1], ['E', 2, 3.2, 5.3, 6.1, 0.05, 'pane'],
    ['C1', 0.25, 1.4, 3.6, 6.9, 0.05, 'pane'], ['C1', 0.25, 1.4, 0.2, 2.6, 0.14, 'pane'],
    ...[8.3, 12.5, 16.7].flatMap((y) => [...[2.55, 11.6].map((u) => ['E', u - 0.75, u + 0.75, y, y + 2.65, 0.06, 'window', 0.05]), ['E', 6.4, 7.9, y - 0.05, y + 2.65, 0.06, 'window', 0.12], ['E', 5.3, 6.1, y - 0.05, y + 2.6, 0.06, 'window'], ['E', 8.2, 9, y - 0.05, y + 2.6, 0.06, 'window'], ['C1', 0.2, 1.45, y, y + 2.65, 0.06, 'window'], ...[2.3, 7, 11.8, 16.8].map((u) => ['N', u - 0.75, u + 0.75, y, y + 2.65, 0.06, 'window', 0.05])]),
    ...[0.4, 3.45, 9.55, 12.65].map((u) => ['E', u, u + 1.2, 7.9, 20, 0.08, 'flutes']), ...[2.3, 7, 11.8, 16.8].map((u) => ['N', u - 0.65, u + 0.65, 4.3, 6.7, 0.05, 'pane', 0.1])],
  pictures: { small: [66, 200, (g, w, h) => { ground(g, w, h, '#8a5f2e'), (g.fillStyle = '#a4753b'), g.fillRect(6, 6, w - 12, h - 8), (g.fillStyle = '#1d1a17'), g.beginPath(), g.arc(w / 2, h * 0.2, w * 0.28, 0, 7), g.fill(); }], door: [120, 262, greatDoor], clinic: plate(470, 30, '#d5d6d6', [['ΠΛΑΣΤΙΚΗ ΧΕΙΡΟΥΡΓΙΚΗ      PLASTIC SURGERY CLINIC', 0.52, 'didot', 20, '#2f3b5c']]), pierce: [250, 60, pierce], arch: [220, 186, arch], pane: [90, 166, (g, w, h) => { ground(g, w, h, '#3b444b'), (g.fillStyle = '#6d6459'), g.fillRect(8, h * 0.35, w - 16, h * 0.65), (g.fillStyle = '#20262b'), g.fillRect(8, 8, w - 16, h * 0.24), g.fillRect(w / 2 - 2, h * 0.32, 4, h); }], window: [96, 170, shuttered], flutes: [64, 420, flutes] },
  glows: [['E', 2.8, 1.3, 2.4, 1.6, 1.3, 0.8]],
};

/* The Big Bad Wolf under the flats of the north-east corner */
const COAL = 0x1e1d1f, GLASS = 0x4c5563, SNOW = 0xeceae5, FIRST = 4.7, H = 3.25, LOUVRE = 0x74777a;
/** A wolf that dances with a checked scarf. */
function wolf(g, x, y, s) {
  (g.fillStyle = '#1a191b'), g.beginPath(), g.ellipse(x, y + 0.1 * s, 0.3 * s, 0.42 * s, 0.3, 0, 7), g.fill(), g.beginPath(), g.ellipse(x + 0.1 * s, y - 0.42 * s, 0.34 * s, 0.24 * s, 0.25, 0, 7), g.fill();
  g.beginPath(), g.moveTo(x - 0.05 * s, y - 0.5 * s), g.lineTo(x - 0.78 * s, y - 0.72 * s), g.lineTo(x - 0.72 * s, y - 0.5 * s), g.lineTo(x, y - 0.26 * s), g.fill(); for (const d of [0.2, 0.42]) g.beginPath(), g.moveTo(x + (d - 0.1) * s, y - 0.55 * s), g.lineTo(x + (d + 0.03) * s, y - 0.92 * s), g.lineTo(x + (d + 0.12) * s, y - 0.5 * s), g.fill();
  g.strokeStyle = '#1a191b', (g.lineWidth = 0.13 * s), g.lineCap = 'round'; for (const [a, b, c, d] of [[-0.2, 0, -0.62, 0.12], [0.2, 0.05, 0.72, 0.2], [-0.12, 0.42, -0.42, 0.78], [0.16, 0.42, 0.42, 0.8]]) g.beginPath(), g.moveTo(x + a * s, y + b * s), g.lineTo(x + c * s, y + d * s), g.stroke();
  (g.fillStyle = '#e08a52'), g.beginPath(), g.moveTo(x - 0.3 * s, y - 0.14 * s), g.lineTo(x + 0.34 * s, y - 0.1 * s), g.lineTo(x - 0.02 * s, y + 0.42 * s), g.fill(), (g.fillStyle = '#f4dcc6'); for (const [a, b] of [[-0.16, -0.08], [0.08, -0.06], [-0.05, 0.1]]) g.fillRect(x + a * s, y + b * s, 0.11 * s, 0.11 * s);
  (g.fillStyle = '#fff'); for (const d of [0.02, 0.2]) g.beginPath(), g.arc(x + d * s, y - 0.5 * s, 0.085 * s, 0, 7), g.fill(); (g.fillStyle = '#111'); for (const d of [0, 0.18]) g.beginPath(), g.arc(x + d * s, y - 0.49 * s, 0.035 * s, 0, 7), g.fill();
}
const wolfSign = (g, w, h) => { ground(g, w, h, '#8a4a2f'), (g.fillStyle = 'rgba(50,20,10,.16)'); for (let y = 4; y < h; y += 13) g.fillRect(0, y, w, 3); says(g, 'the', w * 0.2, h * 0.1, 60, 'slab', h * 0.12, '#f1ece4'), says(g, 'Big', w * 0.3, h * 0.25, w * 0.4, 'slab', h * 0.27, '#f1ece4'), says(g, 'Bad', w * 0.29, h * 0.48, w * 0.42, 'slab', h * 0.27, '#f0672e'), says(g, 'Wolf', w * 0.31, h * 0.71, w * 0.5, 'slab', h * 0.27, '#f0672e'), wolf(g, w * 0.75, h * 0.46, h * 0.4), says(g, 'SOUVLAKI & BURGER BAR', w / 2, h * 0.92, w * 0.9, 'plain', h * 0.095, '#e9ded2'); };
const bricks = (more) => (g, w, h) => { ground(g, w, h, '#6a3d31'); const r = dice(3); for (let y = 0, k = 0; y < h; y += 8, k++) for (let x = k % 2 ? -10 : 0; x < w; x += 20) (g.fillStyle = ['#714436', '#5f362b', '#7a4c3c'][Math.floor(3 * r())]), g.fillRect(x + 1, y + 1, 18, 6); more?.(g, w, h); };
const mural = (g, w, h) => {
  ground(g, w, h, '#c9b422'); for (const [c, x, y, r] of [['#b3202a', 0.18, 0.5, 0.34], ['#2f7f9c', 0.55, 0.35, 0.3], ['#b3202a', 0.86, 0.95, 0.5], ['#2f7f9c', 0.02, 0.1, 0.22]]) (g.fillStyle = c), g.beginPath(), g.arc(w * x, h * y, h * r * 1.5, 0, 7), g.fill();
  (g.strokeStyle = '#1b1518'), (g.lineWidth = 6), g.beginPath(), g.ellipse(w * 0.42, h * 0.5, w * 0.16, h * 0.42, 0.5, 0, 7), (g.fillStyle = '#8f3146'), g.fill(), g.stroke(); for (let k = 0; k < 9; k++) (g.fillStyle = ['#5c98a6', '#c14a55', '#6b4a7c'][k % 3]), g.beginPath(), g.arc(w * (0.34 + 0.02 * k), h * (0.25 + 0.06 * k), 13, 0, 7), g.fill(), (g.lineWidth = 3), g.stroke();
  g.lineWidth = 5, g.beginPath(), g.moveTo(w * 0.66, h * 0.5), g.bezierCurveTo(w * 0.7, h * 0.1, w * 0.72, h * 0.8, w * 0.76, h * 0.35), g.bezierCurveTo(w * 0.8, h * 0.2, w * 0.74, h * 0.65, w * 0.84, h * 0.42), g.stroke(), (g.fillStyle = 'rgba(0,0,0,.2)'); for (let y = 0; y < h; y += 9) g.fillRect(0, y, w, 2.5);
};
const five = (f) => up(5, 0, (_, k) => f(FIRST + k * H, k));
const wolfHouse = {
  name: 'patision-alexandras wolf', at: AT, seed: 2178, levels: 7, gf: FIRST, fh: H, back: 1, first: 9, paint: SNOW,
  ring: [[33.4, -57.6, 2], [32.2, -50.7, 2], [34.8, -50.3, 2], [33.9, -45.1, 2], [38.1, -44.4, 0], [35.2, -28.8, 1], [18.5, -31.7, 1], [23.4, -59.3, 0]],
  frames: { S: { wall: 5 }, W: { wall: 6 } },
  storeys: { 5: [[16.95, 'blind']], 6: [[28.03, 'blind']] },
  plain: [['S', 0, 12.2, -0.8, FIRST, 0, 0x2a2624], ['S', 12.2, null, -0.8, FIRST, 0, 0xd8cda8], ['W', 0, null, -0.8, FIRST, 0, 0x2f2c2b]],
  panes: [['S', 0.75, 2.9, 1.1, 2.6, 0.05, BIG, CAFE], ['S', 3.45, 6.2, 1.1, 2.6, 0.05, BIG, CAFE], ['S', 6.6, 7.6, 0, 2.5, 0.05, DOOR], ['S', 10.5, 12.1, 0, 2.5, 0.05, DOOR], ['W', 0.6, 4.6, 0.1, 2.8, 0.05, SHOP, SMALL, 2], ['W', 5, 8.4, 0.1, 2.8, 0.05, SHOP, SMALL, 2], ['W', 17.6, 19, 0, 2.5, 0.05, DOOR],
    ...five((y, k) => [['S', 0.5, 11.8, y + 0.2, y + 2.55, 0.04, BIG, OFFICE, 5, k + 1], ['W', 0.5, 15.8, y + 0.2, y + 2.55, 0.04, BIG, OFFICE, 7, k + 1], ['W', 16.8, 20.6, y + 0.2, y + 2.55, 0.04, BIG, OFFICE, 2, k + 1], ['S', 13, 16.1, y + 0.85, y + 2.55, 0.04, BIG, OFFICE, 2, k + 1]])],
  boxes: [
    ...five((y) => [['S', 0, 12.2, y - 0.2, y + 0.16, 0, 1.5, SNOW], ['W', 0.1, 21, y - 0.2, y + 0.16, 0, 1.35, SNOW], ['S', 0.02, 12.2, y + 0.2, y + 1.02, 1.4, 1.44, GLASS], ['S', 0.02, 12.2, y + 1.06, y + 1.11, 1.38, 1.46, 0xd4d7d9], ['W', 0.12, 21, y + 0.2, y + 1.02, 1.25, 1.29, GLASS], ['W', 0.12, 21, y + 1.06, y + 1.11, 1.23, 1.31, 0xd4d7d9], ['S', 13, 16.1, y + 0.2, y + 0.8, 0.02, 0.1, GLASS]]),
    ['S', 0, 12.2, FIRST + 5 * H - 0.2, FIRST + 5 * H + 0.12, 0, 1.5, SNOW], ['W', 0.1, 21, FIRST + 5 * H - 0.2, FIRST + 5 * H + 0.12, 0, 1.35, SNOW], ['S', 0.02, 16.9, FIRST + 5 * H + 0.15, FIRST + 5 * H + 1, -0.12, -0.08, GLASS], ['W', 0.1, 28, FIRST + 5 * H + 0.15, FIRST + 5 * H + 1, -0.12, -0.08, GLASS],
    ['S', 0, 12.2, 2.65, 3.2, 0, 0.1, 0x2b2523], ['S', 0.7, 6.3, 1, 1.09, 0, 0.45, 0xb98149], ['S', 0.7, 2.95, -0.5, 1, 0, 0.06, 0x3a3634], ['S', 3.4, 6.25, -0.5, 1, 0, 0.06, 0x3a3634],
    ['W', 0.2, 9, 3.05, 4.45, 0, 0.35, 0xe3e1db], ['W', 9.4, 17.2, 3, 3.45, 0, 0.5, 0xc9a24b], ['W', 9.2, 9.45, -0.5, 3, 0, 0.12, 0x8d8a84], ['W', 17.2, 17.5, -0.5, 3, 0, 0.12, 0x8d8a84], ...[1, 2, 4.5, 5.5].map((u) => ['S', u, u + 0.34, 0.62, 0.7, 0.9, 1.24, 0x191919]), ...[1, 2, 4.5, 5.5].map((u) => ['S', u + 0.14, u + 0.2, 0, 0.62, 1.04, 1.1, 0x191919]),
  ],
  cloths: [['W', 18.6, 28.1, 3.28, 1.1, 0.95, COAL, 1.9], ['W', 0.4, 4.5, 3.3, 1.7, 0.9, 0xd9d8d2], ['W', 4.7, 8.8, 3.3, 1.7, 0.9, 0xd9d8d2],
    ['S', 0.2, 12, FIRST + 2 * H - 0.2, 1.42, 1.55, 0x2b5597, 0.05], ['S', 0.2, 12, FIRST + 3 * H - 0.2, 1.42, 1.55, 0x2d93a6, 0.05], ['W', 0.5, 16, FIRST + H - 0.2, 1.3, 0.7, 0x3a86c8], ['W', 0.5, 20.9, FIRST + 3 * H - 0.2, 1.28, 1.5, 0x3a86c8], ['W', 16.6, 20.9, FIRST + 2 * H - 0.2, 1.28, 0.5, 0x24355c], ['W', 16.6, 20.9, FIRST + 4 * H - 0.2, 1.28, 1.5, 0xdfe2e1], ['W', 16.6, 20.9, FIRST + 5 * H - 0.2, 1.28, 0.6, 0xd9cfb4]],
  sweeps: [{ path: [['W', 9.2], ['W'], ['S', 12.2]], col: COAL, profile: [[0, 3.22], [2.05, 3.26], [2.05, 3.72], [0, 3.76]] }, ...[0, 1, 2, 3, 4].map((k) => ({ path: [['W', 9.2], ['W'], ['S', 12.2]], col: LOUVRE, profile: [[1.75, 3.8 + 0.15 * k], [1.86, 3.8 + 0.15 * k], [1.86, 3.9 + 0.15 * k], [1.75, 3.9 + 0.15 * k], [1.75, 3.8 + 0.15 * k]] }))],
  boards: [['S', -0.55, 1.05, 3.24, 4.3, 2.1, 'wolf', 0.5], ['W', 24.6, 26.4, 3.24, 4.4, 2.1, 'wolf', 0.5], ['S', 3.4, 6.4, 2.72, 3.1, 0.12, 'bar', 0.3], ['S', 0.8, 2.4, 2.72, 3.1, 0.12, 'short', 0.3],
    ['S', 0.02, 0.7, -0.4, 2.62, 0.1, 'pet'], ['W', 27.3, 28, -0.4, 2.62, 0.1, 'pet'], ['S', 2.92, 3.42, -0.4, 2.62, 0.1, 'brick'], ['S', 6.22, 6.58, -0.4, 2.62, 0.1, 'brick'], ['S', 7.65, 10.4, -0.4, 2.62, 0.08, 'wall'], ['W', 21.2, 27.25, -0.4, 2.75, 0.06, 'mural'], ['W', 9.6, 17.1, -0.4, 2.95, 0.06, 'closed'],
    ['S', 0.2, 3.2, FIRST + 0.2, FIRST + 1.08, 1.48, 'club', 0.05], ['S', 0.5, 4, FIRST + 5 * H + 0.15, FIRST + 5 * H + 1.2, 0.05, 'ring', 0.5]],
  pictures: { wolf: [226, 150, wolfSign], bar: plate(270, 36, '#2b2523', [['SOUVLAKI & BURGER BAR', 0.52, 'plain', 21, '#b9b0a6']]), short: plate(140, 36, '#2b2523', [['T B B W', 0.52, 'plain', 22, '#b9b0a6']]), pet: [70, 262, bricks((g, w, h) => wolf(g, w * 0.55, h * 0.45, 34))], brick: [50, 262, bricks()], wall: [165, 157, bricks((g, w, h) => { g.strokeStyle = 'rgba(225,220,212,.6)', (g.lineWidth = 3); g.beginPath(), g.moveTo(w * 0.18, h * 0.5), g.bezierCurveTo(w * 0.3, h * 0.2, w * 0.28, h * 0.75, w * 0.42, h * 0.45), g.bezierCurveTo(w * 0.5, h * 0.25, w * 0.4, h * 0.7, w * 0.6, h * 0.5), g.bezierCurveTo(w * 0.75, h * 0.3, w * 0.55, h * 0.72, w * 0.84, h * 0.42), g.stroke(); })],
    mural: [360, 164, mural], closed: [204, 80, scrawl('#565049', ['#d9d3c4', '#2a2623', '#b9b2a2'], 41, 8)], club: [300, 88, (g, w, h) => { ground(g, w, h, '#ecebe4'); for (let k = 0; k < 5; k++) (g.fillStyle = k % 2 ? '#fff' : '#2a5aa6'), g.fillRect(10, 14 + k * 7, 44, 7); (g.fillStyle = '#fff'), g.fillRect(w - 52, 14, 42, 12), (g.fillStyle = '#2f8f5a'), g.fillRect(w - 52, 26, 42, 12), (g.fillStyle = '#c93a33'), g.fillRect(w - 52, 38, 42, 12); says(g, 'ΕΛΛΗΝΟ-ΒΟΥΛΓΑΡΙΚΟΣ', w * 0.5, h * 0.24, w * 0.6, 'plain', 21, '#3a4230'), says(g, 'ΠΟΛΙΤΙΣΤΙΚΟΣ ΣΥΛΛΟΓΟΣ', w * 0.5, h * 0.52, w * 0.6, 'plain', 16, '#3a4230'), says(g, '«ΕΥΕΡΓΕΤΗΣ»', w * 0.5, h * 0.78, w * 0.5, 'plain', 15, '#3f7a6a'); }],
    ring: [264, 80, (g, w, h) => { ground(g, w, h, '#2f3136'), (g.strokeStyle = '#d9a878'), (g.lineWidth = 15), g.beginPath(), g.arc(43, h / 2, 23, 0, 7), g.stroke(), (g.strokeStyle = '#f0e3d2'), (g.lineWidth = 4), g.beginPath(), g.arc(43, h / 2, 16, 0, 7), g.stroke(), says(g, 'Krystallidis', w * 0.63, h * 0.52, w * 0.66, 'slab', 34, '#ecebe8'); }] },
  hedges: [['S', 0.1, 0.8, 0.5, 0.6], ['S', 7.8, 9.8, 0.6, 0.7]],
  glows: [['S', 2, 1.4, 3, 2.8, 1.9, 1], ['S', 5, 1.4, 3, 2.8, 1.9, 1], ['W', 4.5, 1.5, 3, 2, 1.8, 1.4]],
};

/* The flats over the arcade, with the shop of carpets at the corner of the lane */
const GREY = 0xcfcabd, GF = 4.4, UP = 3.3, POST = 0xbdb9ae, RAIL = 0x8c8a83;
const six = (f) => up(6, 0, (_, k) => f(GF + k * UP, k)), DOORS = [5.8, 9.3, 12.8, 16.3, 19.8], POSTS = [0.05, 3.6, 7.2, 10.75, 14.3, 17.85, 21.4];
const arcade = {
  name: 'patision-alexandras arcade', at: AT, seed: 10879, levels: 7, gf: GF, fh: UP, back: 0, first: 9, paint: GREY,
  ring: [[-67, 38.4, 2], [-64.6, 25.8, 2], [-57.9, 27.1, 2], [-57, 22.5, 1], [-23.8, 29.1, 1], [-29, 54.7, 1], [-34.1, 53.7, 1], [-35.1, 58.8, 1], [-62.7, 53.4, 2], [-60, 39.8, 0]],
  frames: { N: { wall: 3 }, E: { wall: 4 }, S: { wall: 5 }, back: { wall: 4, from: [0, -3.3], to: [26.12, -3.3] } },
  storeys: { 3: [[33.85, 'blind']], 4: [[26.12, 'blind']], 5: [[5.2, 'blind']] },
  plain: [['back', 0, null, -0.6, GF, 0, 0x8a857a], ['N', 3.3, null, -0.8, GF, 0, 0x45454a], ['S', 0, 1.9, -0.8, GF, 0, GREY], ['E', 0, null, 4, GF, 0, GREY], ['N', 0, 3.3, 4, GF, 0, GREY], ['S', 1.9, null, 4, GF, 0, GREY]],
  panes: [['back', 0.6, 4.2, 0.1, 3, 0.05, SHOP, SMALL, 2], ['back', 5, 8.4, 0.1, 3, 0.05, SHOP, SMALL, 2], ['back', 9, 11.6, 0.1, 3, 0.05, SHOP, OFFICE, 2], ['back', 13.2, 15.2, 0, 3, 0.05, DOOR], ['back', 17.6, 21.4, 0.1, 3, 0.05, SHOP, SMALL, 2], ['back', 22, 25.8, 0.1, 3, 0.05, SHOP, SMALL, 2], ['N', 5.6, 8.6, 0.1, 2.9, 0.05, SHOP, SMALL, 2], ['N', 9.1, 12.9, 0.1, 2.9, 0.05, SHOP, SMALL, 2], ['N', 14, 20, 0.1, 2.9, 0.05, SHOP, SMALL, 3], ['N', 26, 27.4, 0, 2.6, 0.05, DOOR]],
  boxes: [
    ...POSTS.map((u) => ['E', u, u + 0.6, -0.6, 4, -0.6, 0.02, POST]), ['E', 25.45, 26.14, -0.6, 4, -0.7, 0.02, POST], ['N', 3.4, 5, -0.6, 4.35, 0, 0.12, POST], ['back', 16.9, 26, 3.05, 4, 0, 0.1, 0x3b3b40], ['N', 5.05, 13.2, 3, 4.1, 0, 0.12, 0x3b3b40], ['back', 12.3, 12.9, -0.4, 4, 0, 0.12, POST], ['back', 15.6, 16.4, -0.4, 4, 0, 0.12, POST],
    ...six((y) => [['E', 3.5, 22, y - 0.12, y + 0.16, 0, 1.25, GREY], ['N', 13.7, 24, y - 0.12, y + 0.16, 0, 1.15, GREY], ['N', 28.6, 33.5, y - 0.12, y + 0.16, 0, 1.15, GREY], ...[['E', 2.05], ['E', 23.9], ['N', 2.3], ['N', 7], ['N', 11.6], ['N', 26.4]].map(([f, u]) => [f, u - 0.95, u + 0.95, y + 0.74, y + 0.85, 0, 0.12, SLABS]), ...DOORS.slice(1).map((u) => ['E', u - 1.9, u - 1.6, y + 0.16, y + UP - 0.12, 0, 0.35, GREY])]),
    ['E', 3.5, 22, GF + 0.16, GF + 1.05, 1.1, 1.25, GREY], ['E', 3.5, 3.65, GF + 0.16, GF + 1.05, 0, 1.25, GREY], ['E', 21.85, 22, GF + 0.16, GF + 1.05, 0, 1.25, GREY],
  ],
  floors: [['E', [[0, 0], [26.12, 0], [26.12, -3.3], [0, -3.3]], 4.02, false, 0x9f9b91]],
  rails: six((y, k) => [...(k ? [['E', 3.55, 21.95, y + 0.16, 0.9, 1.2, 'bars', RAIL]] : []), ['N', 13.75, 23.95, y + 0.16, 0.9, 1.1, 'bars', RAIL], ['N', 28.65, 33.45, y + 0.16, 0.9, 1.1, 'bars', RAIL]]),
  cloths: [['E', 3.8, 10.9, GF + 6 * UP - 0.2, 1.4, 0.75, 0x2c4c9c], ['E', 11.3, 21.7, GF + 6 * UP - 0.2, 1.4, 0.4, 0xc8b98c], ['E', 11.2, 21.6, GF + 5 * UP - 0.2, 1.4, 1.2, 0x2c62a8], ['E', 11.2, 21.6, GF + 4 * UP - 0.2, 1.4, 0.9, 0x2a489a], ['E', 3.8, 10.7, GF + 3 * UP - 0.2, 1.4, 1.3, 0x2c549c]],
  sweeps: [{ path: [['E', 0], ['E'], ['N', null]], col: 0xc4bfb2, profile: [[0, 24], [0.85, 24.05], [0.9, 24.4], [0, 24.48]] }, { path: [['E', 0], ['E'], ['N', null]], col: 0xbab5a8, profile: [[0, GF - 0.12], [0.16, GF - 0.1], [0.16, GF + 0.12], [0, GF + 0.14]] }],
  boards: [...six((y, k) => [['E', 2.05], ['E', 23.9], ['N', 2.3], ['N', 7], ['N', 11.6], ['N', 26.4]].map(([f, u], n) => [f, u - 0.85, u + 0.85, y + 0.85, y + 2.4, 0.04, (n + k) % 3 === 1 ? 'win' : 'shut', (n + 2 * k) % 5 ? 0 : 0.5])),
    ...six((y, k) => [...DOORS.map((u) => ['E', u]), ['N', 16.2], ['N', 21.4], ['N', 31]].map(([f, u], n) => [f, u - 0.95, u + 0.95, y + 0.16, y + 2.4, 0.04, (n * 2 + k) % 3 ? 'door' : 'half', (n + 3 * k) % 5 ? 0 : 0.5])), ['E', 3.68, 21.82, GF + 0.2, GF + 1.02, 1.27, 'rail'],
    ['back', 21, 25.4, 3.08, 3.98, 0.12, 'rug', 0.35], ['back', 17.6, 19.3, 3.12, 3.92, 0.12, 'white', 0.2], ['N', 9.3, 12.9, 3.05, 4.05, 0.14, 'rug', 0.35], ['N', 6.2, 7.9, 3.1, 4, 0.14, 'white', 0.2]],
  pictures: { win: [86, 78, sash('#dedbd0', 0)], shut: [86, 78, sash('#dedbd0', 0.85)], door: [96, 112, sash('#dedbd0', 0.25, 3)], half: [96, 112, sash('#dedbd0', 0.6, 3)], rail: [640, 32, balusters(84, '#cfcabd', '#6f6b62')], white: plate(150, 74, '#e4e2dc', [['CHILL', 0.62, 'thin', 28, '#77777a']]),
    rug: [400, 90, (g, w, h) => { ground(g, w, h, '#e6e3da'), says(g, 'THE', w * 0.18, h * 0.36, w * 0.24, 'plain', 44, '#2b2b2e'), says(g, 'RUG', w * 0.44, h * 0.36, w * 0.24, 'plain', 44, '#d9482f'), says(g, 'STORE', w * 0.76, h * 0.36, w * 0.38, 'plain', 44, '#2b2b2e'), (g.fillStyle = '#2b2b2e'), g.fillRect(w * 0.06, h * 0.66, w * 0.88, 3); }] },
  glows: [['back', 20, 1.4, 3, 2.2, 2, 1.7], ['back', 24, 1.4, 3, 2.2, 2, 1.7], ['N', 9, 1.3, 3, 2, 1.9, 1.6]],
};

// all pictures share one canvas, so a brush that goes over the edge would paint on somebody else's wall
for (const { pictures } of [union, white, offices, ochre, wolfHouse, arcade]) for (const p of Object.values(pictures)) { const draw = p[2]; p[2] = (g, w, h) => { g.save(), g.beginPath(), g.rect(0, 0, w, h), g.clip(), draw(g, w, h), g.restore(); }; }
/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_19': { 11863: union, 2604: white, 2963: offices, 2964: ochre, 2178: wolfHouse, 10879: arcade } };
