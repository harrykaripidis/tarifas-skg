// Αριστοτέλους and Φερών, measured on panoramas of 2022 and 2023 (Mapillary 721526055700310, 810917959869112, 1103259777073052, 1191464594974455, 347019687448902, 405407484744746, 572184858328585, 1120488245189917, 1005747617086086, 1319192865474191, 433369671882793, 664770418152096, 3110066379295580, 1529932484067712).
// The number of the citizens' office and of the shops, and whose they are, is left out wherever it is not the shop's own name.
import { BIG, MARKET, OFFICE, SHOP, WINDOW, ground, plate, says } from './draw.js';

const AT = [-525, -1882];
/** A bay with a door to the balcony, in the wall shader. */
const BALCONY = 3;
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** The same pictures with fewer pixels. They all lie on one sheet, so none may paint over its edge. */
const less = (s, all) => Object.fromEntries(Object.entries(all).map(([k, [w, h, draw]]) => [k, [Math.round(w * s), Math.round(h * s), (g) => { g.save(), g.beginPath(), g.rect(0, 0, Math.round(w * s), Math.round(h * s)), g.clip(), g.scale(s, s), draw(g, w, h), g.restore(); }]]));
const sum = (house, ...parts) => { for (const p of parts) for (const [k, v] of Object.entries(p)) house[k] = Array.isArray(v) ? [...(house[k] ?? []), ...v] : { ...house[k], ...v }; return house; };
/** Balconies one over another: the bays behind them, the slabs, and the railings on three sides. */
function balconies(f, wall, u0, u1, deep, ys, fh, bays, slab, rail, high = 0.92) {
  const L = `${f}${Math.round(u0 * 10)}`, R = `${L}r`;
  return {
    frames: { [L]: { wall, from: [u0 + 0.04, 0], to: [u0 + 0.04, deep] }, [R]: { wall, from: [u1 - 0.04, deep], to: [u1 - 0.04, 0] } },
    panes: ys.map((y, k) => [f, u0, u1, y, y + fh, 0.03, BALCONY, 0, bays, k + 1]),
    sweeps: ys.map((y) => ({ path: [[f, u0], [f, u1]], col: slab, profile: [[0, y - 0.22], [deep, y - 0.22], [deep, y + 0.08], [0, y + 0.08]] })),
    rails: ys.flatMap((y) => [[f, u0, u1, y + 0.08, high, deep - 0.04, 'bars', rail], [L, 0, null, y + 0.08, high, 0, 'bars', rail], [R, 0, null, y + 0.08, high, 0, 'bars', rail]]),
  };
}
const windows = (f, places, ys, fh) => ({ panes: ys.flatMap((y, k) => places.map(([a, z, n = 1]) => [f, a, z, y, y + fh, 0.03, WINDOW, 0, n, k + 1])) });
const pillars = (f, places, y0, y1, out, col) => places.map(([a, z]) => [f, a, z, y0, y1, 0, out, col]);
/** Swollen shapes over one another, as they are sprayed: nobody can read them. */
function throwUp(g, x, y, w, h, fill, line, seed, n = 4) {
  const r = dice(seed), q = w / n;
  g.lineJoin = g.lineCap = 'round';
  for (let k = 0; k < n; k++) {
    const X = x + k * q, t = h * 0.1 * (r() - 0.5);
    g.beginPath(), g.moveTo(X + q * 0.1, y + h * 0.2 + t), g.bezierCurveTo(X + q * 0.2, y - h * 0.05 + t, X + q * 1.1, y - h * 0.02 + t, X + q * 1.08, y + h * 0.28 + t), g.bezierCurveTo(X + q * (0.8 + 0.3 * r()), y + h * 0.5, X + q * 1.25, y + h * 0.6, X + q * 1.05, y + h * 0.88 + t), g.bezierCurveTo(X + q * 0.8, y + h * 1.05 + t, X + q * 0.1, y + h * 1.02 + t, X, y + h * 0.8 + t), g.bezierCurveTo(X - q * 0.12, y + h * 0.6, X + q * 0.2 * r(), y + h * 0.4, X + q * 0.1, y + h * 0.2 + t);
    (g.fillStyle = fill), g.fill(), (g.strokeStyle = line), (g.lineWidth = Math.max(3, h * 0.05)), g.stroke();
    g.beginPath(), g.moveTo(X + q * 0.42, y + h * (0.24 + 0.1 * r())), g.lineTo(X + q * (0.5 + 0.2 * r()), y + h * 0.42), g.moveTo(X + q * (0.4 + 0.2 * r()), y + h * 0.62), g.lineTo(X + q * 0.6, y + h * 0.78), g.stroke();
  }
}
function scrawl(g, x0, y0, w, h, seed, cols, many) {
  const r = dice(seed);
  g.lineCap = g.lineJoin = 'round';
  for (let k = 0; k < many; k++) {
    let x = x0 + w * r(), y = y0 + h * (0.1 + 0.85 * r());
    (g.strokeStyle = cols[k % cols.length]), (g.lineWidth = 1.6 + 1.8 * r()), g.beginPath(), g.moveTo(x, y);
    for (let q = 0; q < 5; q++) g.quadraticCurveTo(x + 20 * (r() - 0.3), y + 30 * (r() - 0.5), (x += 10 * r()), (y += 15 * (r() - 0.5)));
    g.stroke();
  }
}
/** A shutter that is down, and what has been sprayed on it. */
const shut = (col, over) => (g, w, h) => {
  ground(g, w, h, col);
  for (let y = 0; y < h; y += 7) (g.fillStyle = 'rgba(0,0,0,.2)'), g.fillRect(0, y, w, 2), (g.fillStyle = 'rgba(255,255,255,.12)'), g.fillRect(0, y + 2, w, 1.5);
  over?.(g, w, h);
};
/** The wire that hangs before the panes of a closed shop. */
function mesh(g, w, h, col = 'rgba(190,192,190,.5)', step = 13) {
  (g.strokeStyle = col), (g.lineWidth = 1.2), g.beginPath();
  for (let k = -h; k < w; k += step) g.moveTo(k, 0), g.lineTo(k + h, h), g.moveTo(k + h, 0), g.lineTo(k, h);
  g.stroke();
}
/** What stands on shelves behind a pane. */
function shelves(g, w, h, back, cols, seed, rows = 5) {
  const r = dice(seed), f = g.createLinearGradient(0, 0, 0, h);
  f.addColorStop(0, back), f.addColorStop(1, '#17181a'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  for (let k = 1; k <= rows; k++) {
    const y = h * (0.12 + (0.84 * k) / rows);
    (g.fillStyle = '#b9bdbb'), g.fillRect(4, y, w - 8, 3);
    for (let x = 6; x < w - 14; x += 9 + 9 * r()) { const t = (h / rows) * (0.35 + 0.35 * r()); (g.fillStyle = cols[Math.floor(cols.length * r())]), g.fillRect(x, y - t, 8, t); }
  }
}
const panel = (g, x, y, w, h, col) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const FAN = [80, 56, (g, w, h) => { ground(g, w, h, '#d6d5cd'), (g.fillStyle = '#2c2d2d'), g.beginPath(), g.arc(w * 0.4, h * 0.5, 22, 0, 7), g.fill(), (g.strokeStyle = '#b9b8b1'), (g.lineWidth = 2); for (const q of [7, 14, 20]) g.beginPath(), g.arc(w * 0.4, h * 0.5, q, 0, 7), g.stroke(); panel(g, w * 0.76, 6, 2, h - 12, '#a9a8a0'); }];
/** Boxes of air conditioners hung on the wall. */
const coolers = (f, places) => ({ boxes: places.map(([u, y]) => [f, u, u + 0.85, y, y + 0.6, 0.02, 0.36, 0xd2d1c9]), boards: places.map(([u, y]) => [f, u, u + 0.85, y, y + 0.6, 0.38, 'fan']) });

// ---- the office of the citizens' service centre, in ochre, white and grey
const GREY = 0xb4b6b7, OCHRE = 0xc4914c, PALE = 0xe4dcd0;
const KY = [0, 1, 2, 3].map((k) => 6.1 + 3.1 * k);
function swirl(g, x, y, r, col, thick) {
  (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = 'round');
  g.beginPath(), g.ellipse(x, y, r * 0.72, r, 0.5, 0.2, 5.4), g.stroke(), g.beginPath(), g.moveTo(x + r * 0.62, y - r * 0.5), g.quadraticCurveTo(x - r * 0.4, y - r * 0.3, x - r * 0.15, y + r * 0.45), g.stroke();
}
function facets(g, w, h) {
  ground(g, w, h, '#b3b3af');
  const r = dice(9);
  for (let x = -20, k = 0; x < w; x += 34 + 26 * r(), k++) (g.fillStyle = ['#c4c4c0', '#a3a3a0', '#bcbcb7', '#acaca8'][k % 4]), g.beginPath(), g.moveTo(x, k % 2 ? 0 : h), g.lineTo(x + 58, k % 2 ? 0 : h), g.lineTo(x + 58 * r(), k % 2 ? h : 0), g.fill();
  panel(g, 0, 0, w, 3, '#d2d2ce'), panel(g, 0, h - 3, w, 3, '#8b8b88');
}
const filmed = (grey) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#aebda3'), f.addColorStop(1, '#8c9c88'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = grey), g.beginPath(), g.moveTo(0, h), g.lineTo(0, h * 0.75), g.lineTo(w * 0.3, h * 0.35), g.lineTo(w * 0.52, h * 0.8), g.lineTo(w, h * 0.55), g.lineTo(w, h), g.fill();
  (g.fillStyle = 'rgba(230,238,225,.25)'), g.beginPath(), g.moveTo(w * 0.3, 0), g.lineTo(w, 0), g.lineTo(w, h * 0.5), g.fill();
  panel(g, w / 2 - 2, 0, 4, h, '#4b5250');
};
const kep = {
  name: 'aristotelous-feron kep', at: AT, seed: 24145, levels: 6, gf: 6.1, fh: 3.1, back: 1, first: 9, paint: PALE,
  ring: [[19.3, -20.3, 2], [18, -13.9, 2], [26.9, -12.2, 0], [25.5, -5, 1], [19.8, -6.1, 2], [18.9, -1.6, 1], [7.6, -3.7, 1], [11.1, -21.9, 0]],
  frames: { W: { wall: 6 }, S: { wall: 5 }, G: { wall: 3 } },
  storeys: { 6: [[18.53, 'blind']], 5: [[11.49, 'blind']], 3: [[5.8, 'blind', { tint: 0xe0c3ae }]] },
  plain: [['W', 0, null, -0.8, 6.1, 0, GREY], ['S', 0, null, -0.8, 6.1, 0, GREY], ['G', 0, null, -0.8, 6.1, 0, 0xe0c3ae]],
  panes: [['W', 1.2, 5.95, 0.1, 2.5, 0.04, BIG, OFFICE, 1], ['W', 7.05, 12.05, 0, 2.5, 0.04, BIG, OFFICE, 1], ['W', 12.85, 17.6, 0.1, 2.5, 0.04, BIG, OFFICE, 1]],
  boxes: [
    ...pillars('W', [[0, 1.2], [5.95, 7.05], [12.05, 12.85], [17.6, 18.53]], -0.8, 5.65, 0.16, 0xc6c8c9), ...pillars('S', [[0, 0.85], [3.55, 4.4], [7, 7.9], [10.5, 11.49]], -0.8, 5.65, 0.16, 0xc6c8c9),
    ['W', 0, 18.53, 2.5, 3.2, 0, 0.26, GREY], ['S', 0, 11.49, 2.5, 3.2, 0, 0.26, GREY], ['W', -0.1, 0.75, 2.45, 3.3, 0.26, 0.42, 0x4fae3a], ['S', 10.7, 11.5, 2.45, 3.3, 0.26, 0.42, 0x4fae3a],
    // white panels under the windows of the outer bays
    ...KY.flatMap((y) => [[1.15, 5.85], [12.95, 17.5]].map(([a, z]) => ['W', a, z, y + 0.35, y + 1.1, 0, 0.08, 0xefebe4])), ...KY.flatMap((y) => [[0.95, 3.6], [7.9, 10.5]].map(([a, z]) => ['S', a, z, y + 0.35, y + 1.1, 0, 0.08, 0xefebe4])),
    // rain pipes
    ...[0.55, 6.5, 12.45, 18.1].map((u) => ['W', u - 0.05, u + 0.05, 6.1, 18.1, 0.16, 0.27, 0x3a3836]), ...[0.45, 3.98, 7.45, 11].map((u) => ['S', u - 0.05, u + 0.05, 6.1, 18.1, 0.16, 0.27, 0x3a3836]),
    // what lies between the parts of the parapet
    ...[0, 6.1, 12.2, 18.6].map((u) => ['W', u, u + 0.5, 19.2, 20, 1.2, 1.5, 0xefe9df]), ...[3.6, 7.4, 10.9].map((u) => ['S', u, u + 0.5, 19.2, 20, 1.2, 1.5, 0xefe9df]),
    ...[0, 1.35, 2.75, 4.15, 5.5].map((u) => ['G', u, u + 0.08, -0.3, 2.75, 4.42, 4.5, 0x5b2f28]), ['G', 0, 5.6, 2.68, 2.78, 4.42, 4.5, 0x5b2f28],
    ['G', 0, 0.35, -0.8, 21, 0, 0.12, OCHRE], ['G', 4.9, 5.25, -0.8, 21, 0, 0.12, OCHRE], ['G', 0.35, 4.9, 2.75, 2.95, 0, 0.1, 0xefe6da],
    // the poles of the flags
    ...[4.9, 11.9].flatMap((u) => [['W', u, u + 0.06, 3.3, 5.7, 0.98, 1.04, 0xd8d8d4], ['W', u, u + 0.06, 3.35, 3.42, 0.26, 1, 0xd8d8d4]]),
  ],
  sweeps: [
    { path: [['W', 0], ['W'], ['S', null]], col: 0xc9cbcc, profile: [[0, 5.65], [0.3, 5.65], [0.42, 5.95], [0.42, 6.1], [0, 6.14]] },
    { path: [['W', 0], ['W'], ['S', null]], col: 0xece4d8, profile: [[0, 18.35], [1.5, 18.5], [1.5, 19.2], [1.3, 19.2], [1.3, 18.75], [0, 18.75]] },
    { path: [['W', 0], ['W'], ['S', null]], col: 0xece4d8, profile: [[-2.6, 21.55], [-0.4, 21.6], [-0.4, 22.5], [-2.6, 22.5]] },
  ],
  rails: [
    // the yard beside the office is shut off from the pavement by a tall fence of wire
    ['G', 0, 5.6, 0, 2.7, 4.45, 'net', 0x6a4238],
    ['W', 0, 19.9, 19.2, 0.75, 1.4, 'ornate', 0x9a9793], ['S', -1.4, 11.4, 19.2, 0.75, 1.4, 'ornate', 0x9a9793]],
  street: [['clear', 'W', 8.7, 1.4, 1.5, 'tree'], ['mulberry', 'W', 13, 1.5, 0.8], ['mulberry', 'S', 18.5, 2.5, 0.8]],
  boards: [
    ['G', 0.5, 4.8, 3.95, 4.85, 0.05, 'strip'], ...KY.map((y) => ['G', 0.5, 4.8, y + 1.2, y + 2.3, 0.05, 'strip', 0.06]), ['G', 0.7, 3.4, 2.98, 3.92, 0.05, 'sprayed'], ['G', 1.25, 2.2, 0, 2.4, 0.05, 'yardDoor'], ['G', 3.1, 4.75, 1.3, 2.4, 0.05, 'yardWindow'],
    // hangs on the next house, whose wall stands 1.25 m before this one
    ['S', 17.45, 18.45, 2.3, 4.9, 1.34, 'copies'],
    ...[[0.05, 1.1], [5.95, 7.05], [12.05, 12.85], [17.55, 18.5]].map(([a, z]) => ['W', a, z, 6.16, 18.35, 0.15, 'blocks']), ...[[0, 0.85], [3.6, 4.35], [7.05, 7.85], [10.6, 11.45]].map(([a, z]) => ['S', a, z, 6.16, 18.35, 0.15, 'blocks']),
    ...KY.flatMap((y) => [['W', 1.15, 5.85, y + 1.2, y + 2.55, 0.05, 'strip', 0.06], ['W', 12.95, 17.5, y + 1.2, y + 2.55, 0.05, 'strip', 0.06], ['W', 7.1, 12, y + 0.1, y + 2.75, 0.07, 'grid', 0.06], ['S', 0.95, 3.5, y + 1.2, y + 2.55, 0.05, 'strip', 0.06], ['S', 7.95, 10.5, y + 1.2, y + 2.55, 0.05, 'strip', 0.06], ['S', 4.4, 7, y + 0.1, y + 2.75, 0.07, 'grid', 0.06]]),
    ['W', 1.2, 5.95, 0.1, 2.5, 0.06, 'film', 0.2], ['W', 12.85, 17.6, 0.1, 2.5, 0.06, 'film', 0.2], ['W', 7.05, 12.05, 0, 2.5, 0.06, 'entrance', 0.25],
    ['W', 1.2, 5.95, 3.3, 5.5, 0.05, 'halfUp'], ['W', 7.05, 12.05, 3.3, 5.5, 0.05, 'dark'], ['W', 12.85, 17.6, 3.3, 5.5, 0.05, 'halfUp'],
    ['S', 0.85, 3.55, 0, 2.5, 0.05, 'low'], ['S', 4.4, 7, 0, 2.5, 0.05, 'low'], ['S', 7.9, 10.5, 0, 2.5, 0.05, 'dark'], ['S', 0.85, 3.55, 3.3, 5.5, 0.05, 'roller'], ['S', 4.4, 7, 3.3, 5.5, 0.05, 'pale'], ['S', 7.9, 10.5, 3.3, 5.5, 0.05, 'pale'],
    ['W', 0, 7.05, 2.52, 3.18, 0.28, 'facets'], ['W', 7.05, 12.1, 2.52, 3.18, 0.28, 'name', 0.25], ['W', 12.1, 18.5, 2.52, 3.18, 0.28, 'facets'], ['S', 0, 5.7, 2.52, 3.18, 0.28, 'facets'], ['S', 5.7, 11.45, 2.52, 3.18, 0.28, 'facets'],
    ['W', -0.1, 0.75, 2.45, 3.3, 0.44, 'kep', 0.6], ['S', 10.7, 11.5, 2.45, 3.3, 0.44, 'kep', 0.6], ['W', 4.96, 5.7, 4.2, 5.6, 1.01, 'hellas'], ['W', 11.96, 12.7, 4.2, 5.6, 1.01, 'city'],
  ],
  pictures: less(0.72, {
    sprayed: [270, 94, (g, w, h) => { ground(g, w, h, '#ece0d3'), throwUp(g, 8, 8, w * 0.72, h * 0.8, '#ece6dd', '#1b1b1d', 52, 3), scrawl(g, w * 0.76, 6, w * 0.16, h * 0.85, 11, ['#1b1b1d'], 9); }],
    yardDoor: [96, 230, (g, w, h) => { ground(g, w, h, '#8a7a68'), panel(g, 6, 6, w - 12, h - 6, '#4a443d'), mesh(g, w, h, 'rgba(170,155,135,.6)', 11), panel(g, w * 0.36, h * 0.24, 24, 20, '#e4e2da'); }],
    yardWindow: [160, 106, (g, w, h) => { ground(g, w, h, '#efe6da'), panel(g, 7, 7, w - 14, h - 14, '#4c4a47'), (g.strokeStyle = '#cbb9a6'), (g.lineWidth = 3); for (let y = 0; y < 2; y++) for (let x = 0; x < 3; x++) { const X = 9 + x * 48, Y = 9 + y * 45; g.strokeRect(X, Y, 46, 43), g.beginPath(), g.moveTo(X, Y), g.lineTo(X + 46, Y + 43), g.moveTo(X + 46, Y), g.lineTo(X, Y + 43), g.stroke(); } }],
    copies: [100, 260, (g, w, h) => { ground(g, w, h, '#a3262b'), panel(g, w / 2 - 1, 0, 2, h, '#7b1a1f'); for (const [t, x] of [['ΦΩΤΟΤΥΠΙΕΣ', 0.27], ['PHOTOCOPIES', 0.75]]) [...t].forEach((c, k) => says(g, c, w * x, 14 + k * 23, 30, 'plain', 21, '#f3e6dc')); }],
    blocks: [64, 740, (g, w, h) => { ground(g, w, h, '#c4914c'); for (let y = 0; y < h; y += 27) panel(g, 0, y, w, 3, '#7d5a30'), panel(g, 0, y + 3, w, 2, '#dcae6d'); }],
    strip: [300, 90, (g, w, h) => { ground(g, w, h, '#e7e8e6'); const r = dice(4); for (let k = 0; k < 5; k++) { const x = 6 + k * 59; panel(g, x, 7, 53, h - 14, '#4b5a68'), panel(g, x, 7, 53, 20 + 45 * r(), r() < 0.6 ? '#8d9698' : '#5d6a74'); } }],
    grid: [310, 170, (g, w, h) => { ground(g, w, h, '#d9dbda'); for (let k = 0; k < 5; k++) { const x = 5 + k * 61; panel(g, x, 5, 56, 60, k % 2 ? '#6d7c86' : '#7f8b90'), panel(g, x, 70, 56, 46, '#252a36'), panel(g, x, 121, 56, 44, '#1d212b'); } }],
    facets: [440, 48, facets],
    name: [360, 48, (g, w, h) => { facets(g, w, h), panel(g, w * 0.16, 0, w * 0.62, h, 'rgba(190,190,186,.8)'), swirl(g, w * 0.25, h * 0.5, 17, '#23417c', 6); for (const [k, t] of ['ΚΕΝΤΡΟ', 'ΕΞΥΠΗΡΕΤΗΣΗΣ', 'ΠΟΛΙΤΩΝ'].entries()) (g.font = 'italic 700 13px sans-serif'), (g.fillStyle = '#2c3f66'), (g.textAlign = 'left'), (g.textBaseline = 'middle'), g.fillText(t, w * 0.34, 9 + 15 * k); }],
    film: [300, 150, (g, w, h) => { filmed('#5b6468')(g, w, h), (g.fillStyle = '#2b3130'), g.beginPath(), g.moveTo(0, 0), g.lineTo(w * 0.72, 0), g.lineTo(w * 0.95, h * 0.42), g.lineTo(w * 0.3, h * 0.42), g.fill(), swirl(g, w * 0.4, h * 0.2, 17, '#cdd3cf', 5), says(g, 'ΚΕΝΤΡΟ', w * 0.6, h * 0.12, 70, 'plain', 12, '#cdd3cf'), says(g, 'ΕΞΥΠΗΡΕΤΗΣΗΣ', w * 0.6, h * 0.21, 90, 'plain', 12, '#cdd3cf'), says(g, 'ΠΟΛΙΤΩΝ', w * 0.6, h * 0.3, 70, 'plain', 12, '#cdd3cf'); }],
    entrance: [310, 155, (g, w, h) => { ground(g, w, h, '#2b2f31'); for (const x of [0.02, 0.26, 0.5, 0.74]) panel(g, w * x, 6, w * 0.22, h - 6, '#3d4547'), panel(g, w * x + 5, 10, w * 0.22 - 10, h - 20, '#1c2021'); for (const [x, y, q] of [[0.3, 0.25, 15], [0.4, 0.28, 13], [0.56, 0.22, 18], [0.66, 0.24, 14]]) panel(g, w * x, h * y, q, q * 1.9, '#dcdcd6'); }],
    halfUp: [250, 116, (g, w, h) => { shut('#4d5452')(g, w, h), panel(g, 0, 0, w * 0.54, h * 0.82, '#a5b09b'), panel(g, w * 0.54, 0, w * 0.46, 8, '#a5b09b'); }],
    dark: [200, 100, shut('#474d4c')], roller: [130, 106, shut('#7f8a8e')], pale: [130, 106, (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#d5dcb9'), f.addColorStop(1, '#a9b69d'), (g.fillStyle = f), g.fillRect(0, 0, w, h), panel(g, 0, h - 14, w, 14, '#5d6563'); }],
    low: [180, 166, (g, w, h) => { filmed('#6b7276')(g, w, h), panel(g, 0, h * 0.5, w, h * 0.5, '#6b7276'), (g.strokeStyle = '#454b4e'), (g.lineWidth = 2), g.beginPath(), g.moveTo(w / 2, h / 2), g.lineTo(w * 0.12, h), g.moveTo(w / 2, h / 2), g.lineTo(w * 0.88, h), g.moveTo(w / 2, h / 2), g.lineTo(w / 2, h), g.stroke(); }],
    kep: [90, 90, (g, w, h) => { ground(g, w, h, '#4fae3a'), swirl(g, w / 2, 32, 21, '#eef6e8', 8), panel(g, 0, 62, w, 28, '#eef2ea'), says(g, 'ΚΕΠ', w / 2, 77, 70, 'plain', 25, '#26402a'); }],
    hellas: [56, 100, (g, w, h) => { ground(g, w, h, '#e9edf2'); (g.fillStyle = '#2c61ac'); for (let k = 0; k < 5; k++) g.fillRect(k * 12.5, 0, 6.2, h); panel(g, 0, 0, w * 0.55, h * 0.38, '#2c61ac'), panel(g, w * 0.22, 0, 7, h * 0.38, '#e9edf2'), panel(g, 0, h * 0.16, w * 0.55, 7, '#e9edf2'); }],
    city: [56, 100, (g, w, h) => { ground(g, w, h, '#c03a34'), panel(g, 7, 7, w - 14, h - 14, '#2b4f9e'), (g.strokeStyle = '#e6e2d2'), (g.lineWidth = 3), g.beginPath(), g.arc(w / 2, h * 0.45, 12, 0, 7), g.stroke(); }],
  }),
  glows: [['W', 9.5, 1.4, 3.6, 1.9, 2, 2]],
};

// ---- the mini market, and brown flats with white railings
const BROWN = 0xa89684, TILE = 0x7c98a0, WHITE = 0xd3d1ca;
const MY = [0, 1, 2, 3, 4].map((k) => 4.3 + 3.1 * k);
const FOOD = ['#c23a2c', '#e0b23f', '#4d8a45', '#e7e4d8', '#3d63a3', '#d4752e', '#8a3b2a'];
function market(g, w, h) {
  ground(g, w, h, '#e9ede4'), panel(g, 0, h * 0.82, w, h * 0.18, '#3b9a58');
  (g.fillStyle = '#2f9a56'), g.beginPath(), g.arc(w * 0.1, h * 0.36, h * 0.27, 0, 7), g.fill(), (g.strokeStyle = '#f2f6ee'), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * 0.08, h * 0.24), g.lineTo(w * 0.08, h * 0.48), g.moveTo(w * 0.12, h * 0.48), g.lineTo(w * 0.12, h * 0.24), g.stroke();
  says(g, 'ΠΑΝΤΟΠΩΛΕΙΟ - MINI MARKET', w * 0.6, h * 0.17, w * 0.72, 'plain', 21, '#3d7a52');
  for (let k = 0; k < 6; k++) { const x = w * (0.27 + 0.13 * k); (g.fillStyle = '#d9c46a'), g.beginPath(), g.arc(x, h * 0.55, h * 0.21, 0, 7), g.fill(), (g.fillStyle = FOOD[k]), g.beginPath(), g.arc(x, h * 0.55, h * 0.14, 0, 7), g.fill(); }
}
const corner = sum({
  name: 'aristotelous-feron market', at: AT, seed: 24168, levels: 6, gf: 4.3, fh: 3.1, back: 0, first: 9, paint: BROWN,
  ring: [[24.4, 9.3, 0], [21.6, 23.2, 0], [18, 22.4, 2], [18.5, 19.9, 2], [17.3, 19.7, 2], [17.8, 17.6, 2], [13.1, 16.6, 2], [12.2, 21.3, 0], [3.5, 19.6, 1], [6.3, 5.7, 1]],
  frames: { W: { wall: 8 }, N: { wall: 9 } },
  storeys: { 8: [[14.18, 'blind']], 9: [[18.45, 'blind']] },
  plain: [['W', 0, 8.05, -0.8, 4.3, 0, TILE], ['W', 8.05, null, -0.8, 4.3, 0, 0x8b7565], ['N', 0, 6.5, -0.8, 4.3, 0, 0x9a8878], ['N', 6.5, 10.45, -0.8, 4.3, 0, 0x9a6b3e], ['N', 10.45, null, -0.8, 4.3, 0, TILE]],
  panes: [['W', 0.9, 4, 0.25, 2.75, 0.04, BIG, MARKET, 1], ['W', 4.5, 7.55, 0, 2.75, 0.04, BIG, MARKET, 1], ['N', 11, 14.2, 0.25, 2.75, 0.04, BIG, MARKET, 1], ['N', 14.65, 17.7, 0.25, 2.75, 0.04, BIG, MARKET, 1]],
  boxes: [
    ...pillars('W', [[0, 0.65], [4.02, 4.45], [7.58, 8.05]], -0.8, 4, 0.14, TILE), ...pillars('N', [[10.45, 10.95], [14.22, 14.62], [17.75, 18.45]], -0.8, 4, 0.14, TILE), ...pillars('W', [[10.3, 10.7], [13.3, 14.18]], -0.8, 4, 0.12, 0x82644f),
    ...pillars('N', [[6.45, 7], [10, 10.42]], -0.8, 3.9, 0.16, 0xa5743f), ['N', 6.45, 10.42, 3.3, 3.6, 0, 0.5, 0x5d3a28], ['N', 14.4, 17.9, 3.5, 3.95, 0, 0.35, 0xd8d6cb], ['N', 11, 11.9, 3.35, 3.95, 0.05, 0.7, 0x6a6d6e],
    ['N', 0, 6.4, 3.85, 4, 0, 0.1, 0x6f6257], ['N', 4.7, 6.6, 3.1, 3.75, 0.14, 0.6, 0xd6dbe0],
    ['W', 0, 14.18, 19.75, 19.95, -0.3, 0.6, 0x6f665c], ['N', 0, 18.45, 19.75, 19.95, -0.3, 0.9, 0x6f665c],
  ],
  street: [['mulberry', 'W', 3.4, 1.8, 0.65], ['mulberry', 'N', 6.7, 1.5, 0.7]],
  cloths: [['W', -0.2, 4.1, 3.95, 1.7, 0.75, 0xe3ddcc], ['W', 4.2, 8.1, 3.95, 1.7, 0.75, 0xe3ddcc], ['W', 0, 4.4, 19.6, 1.5, 0.8, 0x2f5661], ['W', 7.8, 13.6, 19.6, 1.5, 0.8, 0x2f5661], ['W', 7.8, 13.6, 16.4, 1.3, 0.5, 0x7fa3b0], ['W', 7.8, 13.6, 10.2, 1.3, 0.4, 0x8d9a9b]], sun: true,
  boards: [
    ['W', 4.5, 7.55, 2.78, 3.5, 0.08, 'market', 0.45], ['N', 14.65, 17.7, 2.78, 3.45, 0.08, 'market', 0.45], ['W', 0.9, 4, 0.25, 2.75, 0.06, 'goods', 0.45], ['W', 4.5, 7.55, 0, 2.75, 0.06, 'racks', 0.45], ['N', 11, 14.2, 0.25, 2.75, 0.06, 'fridge', 0.35], ['N', 14.65, 17.7, 0.25, 2.75, 0.06, 'goods', 0.45],
    ['W', 0.05, 0.6, 1.9, 3.3, 0.16, 'red', 0.2], ['N', 17.85, 18.4, 1.9, 3.3, 0.16, 'red', 0.2], ['W', 7.6, 8.05, 2.5, 3.2, 0.3, 'red', 0.2],
    ['W', 8.1, 10.25, 0, 3.9, 0.05, 'oldDoor'], ['W', 10.72, 13.28, 0, 3.9, 0.05, 'oldShop'], ['N', 3.7, 6.35, 0, 2.7, 0.06, 'skull'], ['N', 0.3, 3.5, 0, 3.7, 0.05, 'boarded'], ['N', 4.7, 6.6, 3.1, 3.75, 0.62, 'accounts', 0.15], ['N', 3.6, 6, 2.72, 3, 0.2, 'led', 0.9], ['N', 7.05, 9.98, 0, 3.28, 0.06, 'wood', 0.1],
  ],
  pictures: less(0.72, {
    market: [330, 78, market], fan: FAN,
    goods: [290, 235, (g, w, h) => { shelves(g, w, h, '#59625e', FOOD, 5), panel(g, w * 0.05, 8, w * 0.9, 5, '#f4f6ea'), panel(g, w * 0.04, h * 0.6, w * 0.3, h * 0.35, '#c9c5b8'), panel(g, w * 0.66, h * 0.66, w * 0.3, h * 0.3, '#5fb6a4'); }],
    racks: [290, 260, (g, w, h) => { shelves(g, w, h, '#4f5654', FOOD, 8), panel(g, w * 0.03, h * 0.5, w * 0.5, h * 0.5, '#2c2d2e'); const r = dice(2); for (let y = 0; y < 4; y++) for (let x = 0; x < 6; x++) panel(g, w * 0.05 + x * 23, h * 0.53 + y * 29, 19, 24, ['#d9d6cb', '#b8433a', '#dfe3e6', '#4c6d8e'][Math.floor(4 * r())]); (g.fillStyle = '#e9ebe4'), g.beginPath(), g.moveTo(w * 0.56, h * 0.72), g.lineTo(w, h * 0.55), g.lineTo(w, h), g.lineTo(w * 0.56, h), g.fill(), (g.fillStyle = '#2f9a56'), g.beginPath(), g.arc(w * 0.78, h * 0.8, 24, 0, 7), g.fill(); }],
    fridge: [290, 235, (g, w, h) => { shelves(g, w, h, '#6b7a80', FOOD, 12, 4), panel(g, w * 0.36, h * 0.25, w * 0.26, h * 0.75, '#dfe2df'), panel(g, w * 0.4, h * 0.3, w * 0.18, h * 0.42, '#8ea4aa'), panel(g, 0, h * 0.55, w * 0.36, h * 0.22, '#d8d8d2'); }],
    red: [50, 128, (g, w, h) => { ground(g, w, h, '#b7262b'), says(g, 'MINI', w / 2, 12, 44, 'plain', 14, '#f3e7da'), says(g, 'MARKET', w / 2, 26, 44, 'plain', 12, '#f3e7da'); const r = dice(6); for (let k = 0; k < 16; k++) (g.fillStyle = FOOD[(k * 3) % 7]), g.beginPath(), g.arc(8 + 34 * r(), 40 + 80 * r(), 5, 0, 7), g.fill(); }],
    oldDoor: [170, 300, (g, w, h) => { ground(g, w, h, '#40332d'), panel(g, 6, 8, w - 12, h * 0.36, '#2c2523'); for (let x = 8; x < w - 8; x += 10) panel(g, x, h * 0.4, 4, h * 0.55, '#6a564a'); for (const y of [0.39, 0.62, 0.95]) panel(g, 4, h * y, w - 8, 6, '#6a564a'); for (let k = 0; k < 14; k++) panel(g, 14 + (k * 47) % 130, h * 0.42 + (k * 29) % 50, 16, 12, '#a39c90'); }],
    oldShop: [200, 300, (g, w, h) => { shut('#5a4c44')(g, w, h), panel(g, w * 0.04, h * 0.56, w * 0.56, h * 0.3, '#c5a62e'), (g.strokeStyle = '#8f8b86'), (g.lineWidth = 2); for (let x = w * 0.6; x < w; x += 9) g.beginPath(), g.moveTo(x, h * 0.5), g.lineTo(x, h), g.stroke(); scrawl(g, w * 0.1, h * 0.2, w * 0.6, h * 0.25, 3, ['#d3d0ca'], 9); }],
    skull: [240, 240, shut('#b9b8b3', (g, w, h) => { (g.fillStyle = '#25272a'), g.beginPath(), g.ellipse(w * 0.5, h * 0.5, w * 0.36, h * 0.3, 0, 0, 7), g.fill(), (g.fillStyle = '#b9b8b3'), g.beginPath(), g.ellipse(w * 0.36, h * 0.46, 26, 22, 0, 0, 7), g.fill(), g.beginPath(), g.ellipse(w * 0.64, h * 0.46, 26, 22, 0, 0, 7), g.fill(); for (let k = 0; k < 8; k++) panel(g, w * 0.24 + k * 16, h * 0.68, 11, 26, '#b9b8b3'); scrawl(g, w * 0.1, h * 0.02, w * 0.8, h * 0.18, 4, ['#25272a'], 9); })],
    boarded: [200, 230, (g, w, h) => { ground(g, w, h, '#8a7a6c'), panel(g, w * 0.08, h * 0.08, w * 0.3, h * 0.4, '#4c4641'), panel(g, w * 0.44, h * 0.06, w * 0.5, h * 0.36, '#c6bcaa'); for (let x = w * 0.42; x < w * 0.96; x += 9) panel(g, x, h * 0.5, 5, h * 0.5, '#9fa09a'); panel(g, w * 0.08, h * 0.56, w * 0.3, h * 0.44, '#5d5148'); }],
    accounts: plate(200, 68, '#d6dbe0', [['ΛΟΓΙΣΤΙΚΟ', 0.32, 'slab', 25, '#39517c'], ['ΓΡΑΦΕΙΟ', 0.7, 'slab', 25, '#39517c']]),
    led: [180, 22, (g, w, h) => { ground(g, w, h, '#2a1010'); for (let x = 4; x < w - 4; x += 5) if ((x * 7) % 11 > 3) panel(g, x, 5, 3, 12, '#ff3d2e'); }],
    wood: [260, 290, (g, w, h) => { ground(g, w, h, '#a16f3d'), panel(g, w * 0.1, 8, w * 0.8, h * 0.2, '#6e614f'), panel(g, w * 0.5, h * 0.3, w * 0.42, h * 0.7, '#7a4420'); for (const x of [0.53, 0.73]) panel(g, w * x, h * 0.34, w * 0.16, h * 0.4, '#3d4a48'), panel(g, w * x, h * 0.78, w * 0.16, h * 0.17, '#8f552b'); panel(g, w * 0.06, h * 0.34, 2, h * 0.6, '#7d5229'), panel(g, w * 0.27, h * 0.34, 2, h * 0.6, '#7d5229'); }],
  }),
  glows: [['W', 2.4, 1.3, 3.2, 2.5, 2.5, 2.1], ['W', 6, 1.3, 3.2, 2.5, 2.5, 2.1], ['N', 15.5, 1.3, 3.4, 2.5, 2.5, 2.1]],
}, balconies('W', 8, -0.02, 4.5, 1.3, MY, 3.1, 2, 0xbfb9ae, WHITE), balconies('W', 8, 7.8, 13.6, 1.2, MY, 3.1, 3, 0xbfb9ae, WHITE), balconies('N', 9, 0.1, 4.7, 1.2, MY, 3.1, 2, 0xbfb9ae, WHITE), balconies('N', 9, 7.7, 17.6, 1.4, MY, 3.1, 4, 0xbfb9ae, WHITE), windows('W', [[5.2, 7.2]], MY, 3.1), windows('N', [[5.1, 7.1]], MY, 3.1), coolers('N', [[12.1, 3.25], [13.2, 3.4]]));

// ---- brown flats with a painted wall, and the narrow white house beside them
const TAUPE = 0x9b8778, CREAM = 0xd9d1c2;
const TY = [0, 1, 2, 3, 4].map((k) => 4.75 + 3.05 * k);
function letters(g, w, h) {
  ground(g, w, h, '#8f7b6d');
  // whitewash gone to patches, and over it swollen letters in white and brown with a black edge
  const r = dice(17); for (let k = 0; k < 34; k++) (g.fillStyle = ['#a59b94', '#988b82', '#7f6d62'][k % 3]), g.beginPath(), g.ellipse(w * (k % 4 ? 0.62 * r() : r()), h * (0.3 + 0.5 * r()), 50 * r() + 14, 20 * r() + 6, 0, 0, 7), g.fill();
  throwUp(g, w * 0.02, h * 0.16, w * 0.4, h * 0.5, '#d9d4cb', '#17171a', 23, 7);
  for (let k = 0; k < 22; k++) (g.fillStyle = ['#a97b3c', '#c99c56', '#59657a'][k % 3]), g.beginPath(), g.ellipse(w * (0.04 + 0.36 * r()), h * (0.24 + 0.34 * r()), 13, 8, r() * 3, 0, 7), g.fill();
  g.strokeStyle = '#eef0f0', g.lineWidth = 3; for (const [x, y] of [[0.07, 0.18], [0.2, 0.62], [0.32, 0.16], [0.43, 0.3]]) for (let a = 0; a < 3.1; a += 0.63) g.beginPath(), g.moveTo(w * x - 22 * Math.cos(a), h * y - 22 * Math.sin(a)), g.lineTo(w * x + 22 * Math.cos(a), h * y + 22 * Math.sin(a)), g.stroke();
  // the head of a comic figure with glasses
  const X = w * 0.54, Y = h * 0.36, q = h * 0.34;
  (g.fillStyle = '#4b5a86'), g.beginPath(), g.ellipse(X - q * 1.15, Y + q * 0.3, q * 0.35, q * 0.6, 0, 0, 7), g.fill();
  (g.fillStyle = '#e8e4de'), (g.strokeStyle = '#141416'), (g.lineWidth = 6), g.beginPath(), g.ellipse(X, Y + q * 0.25, q * 0.95, q * 0.85, 0, 0, 7), g.fill(), g.stroke();
  (g.fillStyle = '#141416'), g.beginPath(), g.moveTo(X - q, Y + q * 0.1), g.bezierCurveTo(X - q * 1.4, Y - q * 1.35, X + q * 1.4, Y - q * 1.35, X + q * 1.02, Y + q * 0.15), g.bezierCurveTo(X + q * 0.7, Y - q * 0.15, X - q * 0.4, Y - q * 0.2, X - q, Y + q * 0.1), g.fill();
  (g.lineWidth = 4), g.beginPath(), g.arc(X - q * 0.15, Y + q * 0.15, q * 0.27, 0, 7), g.stroke(), g.beginPath(), g.arc(X + q * 0.45, Y + q * 0.15, q * 0.27, 0, 7), g.stroke(), g.beginPath(), g.moveTo(X - q * 0.3, Y + q * 0.72), g.quadraticCurveTo(X + q * 0.2, Y + q * 0.95, X + q * 0.5, Y + q * 0.65), g.stroke();
  scrawl(g, w * 0.62, h * 0.72, w * 0.22, h * 0.22, 8, ['#b0405a'], 12), scrawl(g, w * 0.88, h * 0.1, w * 0.1, h * 0.8, 12, ['#3f7d96', '#33383e', '#4a9a88'], 16);
}
const taupe = sum({
  name: 'aristotelous-feron painted', at: AT, seed: 31507, levels: 6, gf: 4.75, fh: 3.05, back: 0, first: 9, paint: TAUPE,
  ring: [[-22.2, 19.1, 0], [-18.4, -1.7, 1], [-7.5, 0.3, 1], [-11.3, 21.1, 0]],
  frames: { E: { wall: 2 }, N: { wall: 1 } },
  storeys: { 2: [[4.7, 'blind', { tint: CREAM }], [21.14, 'blind']], 1: [[11.08, 'blind']] },
  plain: [['E', 0, 4.7, -0.8, 4.75, 0, CREAM], ['E', 4.7, null, -0.8, 4.75, 0, 0x8f7b6d], ['N', 0, null, -0.8, 4.75, 0, 0x846f61]],
  boxes: [
    // the marble round the front doors, and their steps
    ['E', 7.7, 8.2, -0.8, 4.1, 0, 0.12, 0xb09c86], ['E', 10.4, 10.85, -0.8, 4.1, 0, 0.12, 0xb09c86], ['E', 7.7, 10.85, 4.1, 4.45, 0, 0.12, 0xb09c86], ['E', 7.7, 10.85, -0.6, 0.18, 0, 0.45, 0xbdb3a4], ['E', 2.1, 2.45, -0.8, 3.4, 0, 0.14, 0xdfdad0], ['E', 4.1, 4.45, -0.8, 3.4, 0, 0.14, 0xdfdad0], ['E', 2.1, 4.45, 3.4, 3.7, 0, 0.14, 0xdfdad0],
    ['E', 4.62, 4.76, -0.8, 20, 0, 0.1, 0xb9afa1], ['E', 4.7, 21.14, 4.6, 4.72, 0, 0.12, 0xb3a596], ['N', 0, 11.08, 4.6, 4.72, 0, 0.12, 0xb3a596],
    // where the stairs go up, the wall is higher than the roof beside it
    ['E', 11.2, 16.4, 20, 21, -3, 0.5, 0xa29181], ['N', 4.4, 7.7, 20, 21, -3, 0.5, 0xa29181], ['E', 4.7, 21.6, 19.85, 20.02, -0.3, 1.1, 0xb8aea0], ['N', -0.5, 11.08, 19.85, 20.02, -0.3, 1, 0xb8aea0], ['E', 0, 4.7, 19.85, 20.1, -0.3, 1, 0xd5cfc4],
  ],
  street: [['clear', 'E', 14.5, 2.6, 1.5, 'tree'], ['clear', 'E', -2.6, 2.4, 1.5, 'tree'], ['clear', 'E', 6.5, 1.5, 2, 'stuff'], ['clear', 'E', 6.5, 1.5, 2, 'tree'], ...[0.1, 6, 11.5].map((u) => ['mulberry', 'E', u, 2.7, 0.8])],
  rails: [['E', 2.6, 8.2, -0.1, 0.95, 3.1, 'bars', 0x2b2b2c], ['E', 10.4, 17.3, -0.1, 0.95, 3.1, 'bars', 0x2b2b2c], ...[[5.4, 7.3], [18, 19.6]].map(([a, z]) => ['E', a, z, 1.7, 0.95, 0.16, 'bars', 0xbab3a8])],
  cloths: [['E', 4.8, 11.2, 13.6, 1.3, 0.3, 0x3f63a0], ['E', 0.1, 4.2, 10.6, 1.4, 1.3, 0xd8d2c6]], sun: true,
  boards: [
    ['E', 10.95, 21.1, 0, 2.9, 0.05, 'letters'], ['E', 4.8, 7.65, 0, 1.65, 0.05, 'tagsE'], ['E', 0.05, 2.05, 0, 2.2, 0.05, 'poster'], ['N', 0.1, 11, 0, 2.3, 0.05, 'tagsN'],
    ...[[5.55, 7.1], [18, 19.55]].map(([a, z]) => ['E', a, z, 1.7, 4.05, 0.07, 'long']), ...[[12.2, 13.8], [14.3, 15.8]].map(([a, z]) => ['E', a, z, 2.5, 4.05, 0.07, 'brown']), ['E', 16.2, 16.9, 3.05, 3.85, 0.07, 'vent'], ['E', 0.75, 1.85, 2.35, 3.75, 0.07, 'cased'],
    ['N', 1.2, 2.7, 2.5, 4.05, 0.07, 'brown'], ['N', 4.95, 6.35, 2.5, 4.05, 0.07, 'cased'], ['N', 8.15, 9.6, 2.5, 4.05, 0.07, 'cased'], ['E', 8.2, 10.4, 0.18, 4.1, 0.06, 'glassDoor', 0.15], ['E', 2.45, 4.1, 0, 3.4, 0.06, 'plainDoor', 0.05],
    ...[[12.3, 13.7], [18.1, 19.4], [14.4, 15.4]].map(([a, z]) => ['E', a, z, 0.05, 0.95, 0.07, 'cellar']), ...[[1.4, 3], [4.9, 6.3], [8.3, 9.6]].map(([a, z]) => ['N', a, z, 0.05, 1, 0.07, 'cellar']), ...TY.map((y) => ['E', 0.9, 2.6, y + 0.1, y + 2.35, 0.05, 'long']),
  ],
  pictures: less(0.72, {
    fan: FAN, letters: [900, 257, letters], tagsE: [280, 160, (g, w, h) => { ground(g, w, h, '#8f7b6d'), panel(g, w * 0.28, h * 0.42, w * 0.5, h * 0.55, '#8d8274'), scrawl(g, 0, 0, w, h, 5, ['#4a86ad', '#3d3a3a', '#5a4a44'], 22); }],
    poster: [190, 210, (g, w, h) => { ground(g, w, h, '#d9d1c2'), panel(g, w * 0.05, h * 0.2, w * 0.9, h * 0.4, '#c3cdd6'), scrawl(g, w * 0.05, h * 0.2, w * 0.9, h * 0.4, 21, ['#c0463a', '#3c78a8', '#ddd'], 26), panel(g, w * 0.55, h * 0.24, 34, 46, '#26262a'), panel(g, w * 0.1, h * 0.22, 32, 22, '#d9c63d'), panel(g, w * 0.36, h * 0.74, w * 0.5, h * 0.24, '#a39a8c'); }],
    tagsN: [660, 140, (g, w, h) => { ground(g, w, h, '#846f61'); const r = dice(31); for (let k = 0; k < 24; k++) (g.fillStyle = ['#94806f', '#77645a'][k % 2]), g.beginPath(), g.ellipse(w * r(), h * r(), 46, 15, 0, 0, 7), g.fill(); throwUp(g, w * 0.03, h * 0.08, w * 0.17, h * 0.34, '#a9a7a0', '#2b2a2c', 6, 3), throwUp(g, w * 0.34, h * 0.05, w * 0.28, h * 0.4, '#c9813a', '#5a2f1c', 14, 6), throwUp(g, w * 0.55, h * 0.3, w * 0.17, h * 0.4, '#c78a9a', '#5a2f4a', 25, 4), throwUp(g, w * 0.86, 4, w * 0.13, h * 0.9, '#3f9a86', '#16302b', 41, 2); scrawl(g, 0, 0, w, h, 9, ['#3b3536', '#a8463e'], 20); }],
    long: [130, 200, (g, w, h) => { ground(g, w, h, '#d6d0c5'), panel(g, 9, 9, w - 18, h - 9, '#6a4a41'); for (let y = 12; y < h; y += 8) panel(g, 9, y, w - 18, 2, '#50362f'); }],
    brown: [130, 130, (g, w, h) => { ground(g, w, h, '#d6d0c5'), panel(g, 9, 9, w - 18, h - 18, '#5e423b'); for (let y = 12; y < h - 10; y += 7) panel(g, 9, y, w - 18, 2, '#452e29'); }],
    cased: [130, 130, (g, w, h) => { ground(g, w, h, '#cfc9be'), panel(g, 10, 10, w - 20, h - 20, '#8c867c'), panel(g, 17, 16, 44, h - 32, '#3b4142'), panel(g, 69, 16, 44, h - 32, '#474e4f'), panel(g, 17, 16, 44, 34, '#b9b5aa'); }],
    vent: [60, 66, (g, w, h) => { ground(g, w, h, '#c4bcb0'); for (let y = 6; y < h - 4; y += 8) panel(g, 5, y, w - 10, 3, '#766c62'); }],
    cellar: [120, 80, (g, w, h) => { ground(g, w, h, '#b7b0a5'); for (let y = 6; y < h - 4; y += 7) panel(g, 6, y, w - 12, 3, '#857d73'); panel(g, w / 2 - 2, 0, 4, h, '#cfc9be'); }],
    glassDoor: [190, 330, (g, w, h) => { ground(g, w, h, '#a78f74'), panel(g, 10, 10, w - 20, h * 0.24, '#3b3a38'), panel(g, 10, h * 0.29, w - 20, h * 0.7, '#9c7350'); for (const x of [0.1, 0.37, 0.66]) panel(g, w * x, h * 0.31, w * 0.24, h * 0.6, '#453733'); (g.fillStyle = '#efe6cf'), g.beginPath(), g.ellipse(w / 2, 26, 18, 8, 0, 0, 7), g.fill(); }],
    plainDoor: [140, 290, (g, w, h) => { ground(g, w, h, '#cfc8bb'), panel(g, w * 0.3, h * 0.12, w * 0.68, h * 0.88, '#2f3536'), panel(g, w * 0.36, h * 0.3, w * 0.56, h * 0.66, '#4d5a5a'); }],
  }),
}, balconies('E', 2, 4.85, 11.2, 1.3, TY, 3.05, 2, 0xb8aea0, 0xc3bdb3), balconies('E', 2, 16.4, 21.1, 1.2, TY, 3.05, 1, 0xb8aea0, 0xc3bdb3), balconies('N', 1, 0.05, 4.4, 1.2, TY, 3.05, 1, 0xb8aea0, 0xc3bdb3), balconies('N', 1, 7.7, 11, 1.1, TY, 3.05, 1, 0xb8aea0, 0xc3bdb3), windows('E', [[12.7, 15]], TY, 3.05), windows('N', [[5, 7.1]], TY, 3.05), { sweeps: TY.map((y) => ({ path: [['E', 0.05], ['E', 4.3]], col: y < 5 ? 0x4e545c : 0xd5cfc4, profile: [[0, y - 0.24], [1.2, y - 0.24], [1.2, y + 0.08], [0, y + 0.08]] })), rails: TY.map((y) => ['E', 0.05, 4.3, y + 0.08, 0.9, 1.16, 'bars', y < 5 ? 0x4e545c : 0xcfcac0]) }, coolers('E', [[15.4, 5], [17, 7.2]]), coolers('N', [[7, 5]]));
// the first balconies towards the crossing are red
for (const r of taupe.rails) if (r[3] < 5.2 && r[3] > 4 && !(r[0] === 'E' && r[1] < 16) && !['E48', 'E48r', 'E49', 'E49r'].includes(r[0])) r[7] = 0xbb4a30;

// ---- the shop for the makers of furniture, under a white block
const STONE = 0xcdc3b0, SLATE = 0x6d747c, TAN = 0xb39b88;
const SY = [1, 2, 3, 4, 5].map((k) => 3.8 + 3.05 * k);
const mark = (g, x, y, q) => { panel(g, x, y, q, q, '#e6e3d6'), panel(g, x + q * 0.1, y + q * 0.1, q * 0.8, q * 0.8, '#20242c'), (g.strokeStyle = '#4c86c6'), (g.lineWidth = q * 0.13), g.beginPath(), g.moveTo(x + q * 0.32, y + q * 0.2), g.lineTo(x + q * 0.32, y + q * 0.82), g.moveTo(x + q * 0.74, y + q * 0.2), g.lineTo(x + q * 0.36, y + q * 0.52), g.lineTo(x + q * 0.76, y + q * 0.8), g.stroke(), (g.fillStyle = '#c9a832'), g.fillRect(x + q * 0.7, y + q * 0.42, q * 0.12, q * 0.12); };
const maker = (g, w, h) => { ground(g, w, h, '#6d747c'), panel(g, 0, 0, w, 4, '#4d535a'), says(g, 'ΚΑΤΣΑΡΑΣ', w * 0.52 + 2, h * 0.52 + 2, w * 0.8, 'fat', h * 0.56, '#2c3743'), says(g, 'ΚΑΤΣΑΡΑΣ', w * 0.52, h * 0.52, w * 0.8, 'fat', h * 0.56, '#2f6cb4'); };
const bench = (seed) => (g, w, h) => { shelves(g, w, h, '#2b2f33', ['#8d9296', '#c9ccca', '#5b6066', '#3d6fa8', '#a98d62'], seed, 4), panel(g, w * 0.1, h * 0.55, w * 0.34, 8, '#b9bcba'), panel(g, w * 0.62, h * 0.12, w * 0.16, h * 0.7, '#d6d9d6'), panel(g, 0, 0, w, 5, '#3d6fb8'), mesh(g, w, h, 'rgba(170,172,172,.4)', 15); };
/** Four tall green shapes with black slits, white dots on them. */
function green(g, w, h) {
  ground(g, w, h, '#15181a');
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#4f9a3c'), f.addColorStop(0.55, '#7dbb3a'), f.addColorStop(1, '#a9cc3d');
  for (let k = 0; k < 4; k++) { const x = 5 + (k * (w - 6)) / 4, q = (w - 6) / 4 - 5; (g.fillStyle = f), g.beginPath(), g.roundRect(x, 8, q, h - 14, q * 0.4), g.fill(), panel(g, x + q * 0.42, h * 0.16, q * 0.18, h * (k === 1 ? 0.22 : 0.66), '#15181a'); if (k === 1) panel(g, x + q * 0.42, h * 0.6, q * 0.2, h * 0.4, '#15181a'); if (k > 1) panel(g, x + q * 0.4, h * 0.46, q * 0.24, h * 0.06, '#7dbb3a'); }
  const r = dice(3); for (let k = 0; k < 40; k++) (g.fillStyle = '#eef3e2'), g.beginPath(), g.arc(w * r(), h * r(), 2, 0, 7), g.fill();
}
const block = sum({
  name: 'aristotelous-feron katsaras', at: AT, seed: 1900, levels: 7, gf: 3.8, fh: 3.05, back: 0, first: 9, paint: STONE,
  ring: [[-2.1, -26.5, 1], [-6.5, -4.9, 1], [-38.3, -11.3, 0], [-35.1, -26.9, 2], [-19, -23.7, 2], [-17.8, -29.7, 0]],
  frames: { E: { wall: 0 }, S: { wall: 1 } },
  storeys: { 0: [[22.04, 'blind']], 1: [[32.44, 'blind']] },
  plain: [['E', 0, 9.5, -0.8, 3.8, 0, SLATE], ['E', 9.5, 16.7, -0.8, 3.8, 0, TAN], ['E', 16.7, null, -0.8, 3.8, 0, 0xb5ac9c], ['S', 0, null, -0.8, 3.8, 0, 0xc4baa6]],
  panes: [['E', 10.1, 13.6, 0, 2.75, 0.04, BIG, OFFICE, 2], ['E', 14.1, 16.1, 0.5, 2.75, 0.04, SHOP, OFFICE]],
  boxes: [
    ...pillars('E', [[0, 0.6], [2.05, 2.85], [4.9, 6.05], [8.25, 9.5]], -0.8, 2.75, 0.12, SLATE), ['E', 0, 9.5, 2.75, 3.65, 0, 0.18, SLATE], ['E', -0.1, 9.6, 3.65, 3.78, 0, 0.45, 0x545a61], ['E', 13.6, 14.1, -0.8, 2.75, 0, 0.2, 0xa9adb0], ['E', 9.5, 16.7, 2.75, 3.6, 0, 0.08, 0xb98f7c], ['E', 14.1, 16.1, -0.8, 0.5, 0, 0.1, 0xb98f7c],
    // the arm with the shop's mark over the pavement
    ['E', -0.25, 0.05, 2.6, 3.7, 0.18, 0.6, 0x7b8188],
    ...[[14.2, 17], [18.3, 21], [22.9, 25.5]].map(([a, z]) => ['S', a, z, 2.75, 2.9, 0, 0.5, 0x5c5f60]), ['S', 27, 29.6, 2.75, 2.95, 0, 0.35, 0x55504a], ['S', 32, 32.44, 2.8, 3.6, 0.02, 0.7, 0x7b8188],
    // the thin posts before the balconies
    ...[2.1, 5.8, 9.5, 13.2, 16.9, 20.4].map((u) => ['E', u, u + 0.07, 6.9, 22, 1.36, 1.43, 0xe4e1d9]), ...[13.2, 17, 20.8, 24.6, 28.3].map((u) => ['S', u, u + 0.07, 6.9, 22, 1.26, 1.33, 0xe4e1d9]),
    ['E', 2, 20.6, 22, 22.18, -0.3, 1.5, 0xd8d2c4], ['S', 13, 28.5, 22, 22.18, -0.3, 1.4, 0xd8d2c4],
  ],
  cloths: [['E', 2.2, 9.6, 12.7, 1.6, 0.8, 0x2f8a68], ['E', 2.2, 5.8, 15.75, 1.6, 0.9, 0x2f8a68], ['E', 6, 13, 18.8, 1.6, 0.8, 0xb9bf8c], ['E', 13.3, 20.3, 18.8, 1.6, 0.7, 0x37715a], ['E', 9.7, 20.4, 21.9, 1.6, 0.5, 0x33554c], ['S', 13.3, 20.8, 12.7, 1.5, 0.9, 0x2f8a68], ['S', 17, 24.6, 18.8, 1.5, 0.9, 0xc9c66a], ['S', 20.8, 28.3, 15.75, 1.5, 0.8, 0x2f8a68]], sun: true,
  rails: [['E', 14.6, 21.6, -0.1, 0.95, 3.1, 'bars', 0x2b2b2c], ['S', 5, 27, -0.1, 0.85, 1.4, 'bars', 0x4a4d4e]],
  street: [['clear', 'E', 19.8, 2.5, 1.5, 'tree'], ['orange', 'E', 8, 2.7, 0.6], ['bush', 'E', 12.2, 2.7, 1.2], ['mulberry', 'E', 17.2, 2.7, 1], ['orange', 'S', 24, 0.75, 1.6]],
  boards: [
    // a climber has grown over the first balconies on both sides of the corner
    ...[[2.1, 4.9, 6.1, 8.1], [4.9, 6.6, 6.5, 7.7], [6.6, 8.3, 6.3, 8], [8.3, 9.4, 6.7, 7.4]].map(([a, z, y, t]) => ['E', a, z, y, t, 1.47, 'ivy']), ...[[20.9, 22.3, 6.7, 7.5], [22.3, 25.4, 6.2, 8.1], [25.4, 26.9, 6.5, 7.7], [26.9, 28.3, 6.1, 8]].map(([a, z, y, t]) => ['S', a, z, y, t, 1.37, 'ivy']),
    ['E', 0.35, 2.75, 2.85, 3.5, 0.2, 'maker', 0.3], ['E', 6, 8.4, 2.85, 3.5, 0.2, 'maker', 0.3], ['E', 3.3, 4.4, 2.8, 3.62, 0.2, 'mark', 0.3], ['E', 4.6, 5.95, 2.4, 3.5, 0.2, 'kinds'], ['E', -0.2, 0.05, 2.7, 3.6, 0.62, 'mark', 0.3], ['S', 32.02, 32.44, 2.9, 3.5, 0.72, 'mark', 0.3],
    ['E', 0.62, 2.03, 0.2, 2.72, 0.06, 'bench', 0.12], ['E', 2.87, 4.88, 0, 2.72, 0.06, 'door', 0.12], ['E', 6.07, 8.23, 0, 2.72, 0.06, 'bench', 0.12], ['E', 8.3, 9.45, 0, 2.7, 0.14, 'redTags'], ['E', 16.75, 17.95, 0, 3.3, 0.05, 'darkTags'], ['E', 20, 21.6, 0, 3.4, 0.05, 'darkTags'], ['E', 18, 19.9, 2.5, 3.1, 0.12, 'stuff'], ['E', 18, 19.9, 0, 2.45, 0.06, 'door'],
    ['S', 29.9, 32.4, 0, 2.75, 0.06, 'green'], ['S', 4.9, 14, 0.1, 2.7, 0.06, 'teal'], ...[[14.3, 16.9], [18.4, 20.9], [23, 25.4]].map(([a, z]) => ['S', a, z, 0.75, 2.75, 0.06, 'wired']), ['S', 27.1, 29.5, 0, 2.75, 0.06, 'brownDoor'], ['S', 0.85, 2.7, 0.8, 2.3, 0.06, 'barred'], ['S', 3.6, 4.7, 0, 2.6, 0.06, 'greyDoor'], ['S', 21.1, 22.8, 0, 2.6, 0.05, 'darkTags'], ['S', 25.6, 27, 0, 2.6, 0.05, 'redTags'],
  ],
  pictures: less(0.76, {
    ivy: [260, 180, (g, w, h) => { ground(g, w, h, '#1b2414'); const r = dice(77); for (let k = 0; k < 900; k++) (g.fillStyle = ['#2f4120', '#3d5226', '#1d2715', '#4c6030', '#151c10'][k % 5]), g.beginPath(), g.ellipse(w * r(), h * r(), 3 + 4 * r(), 2 + 2 * r(), 3 * r(), 0, 7), g.fill(); }],
    fan: FAN, maker: [280, 76, maker], mark: [90, 90, (g, w, h) => (ground(g, w, h, '#6d747c'), mark(g, 5, 5, w - 10))], kinds: [140, 114, (g, w, h) => { ground(g, w, h, '#6d747c'); for (const [k, t] of ['εξοπλισμός', 'επίπλων', 'κουζίνας', 'γραφείου'].entries()) says(g, t, w / 2, 16 + k * 27, w * 0.86, 'plain', 19, '#5d95d4'); }],
    bench: [180, 240, bench(5)], door: [180, 240, (g, w, h) => { bench(9)(g, w, h), panel(g, w * 0.48, 0, 6, h, '#26282a'), panel(g, w * 0.54, h * 0.25, 40, 30, '#d3d6d4'), panel(g, w * 0.1, h * 0.34, 26, 36, '#dcdcd4'); }],
    redTags: [130, 260, (g, w, h) => { ground(g, w, h, '#8d8b87'), scrawl(g, 4, 4, w - 8, h * 0.22, 8, ['#26282b'], 9), scrawl(g, 4, h * 0.25, w - 8, h * 0.34, 14, ['#b03a3c'], 16), scrawl(g, 4, h * 0.6, w - 8, h * 0.35, 19, ['#26282b', '#b8773a'], 12); }],
    darkTags: [140, 280, (g, w, h) => { ground(g, w, h, '#b5ac9c'), scrawl(g, 6, 20, w - 20, h - 40, 27, ['#2d2e33', '#3d4c7c', '#7d7b78'], 34); }],
    stuff: plate(230, 64, '#9fb3bf', [['ΥΛΙΚΑ ΕΠΙΠΛΟΠΟΙΙΑΣ', 0.52, 'plain', 21, '#7c2f33']]), green: [250, 270, green],
    teal: [640, 186, (g, w, h) => { ground(g, w, h, '#c4baa6'), panel(g, 0, h * 0.18, w, h * 0.72, '#4cc09a'); const r = dice(12); for (let k = 0; k < 60; k++) (g.fillStyle = ['#7a5a9a', '#58c9c0', '#c9c2b4'][k % 3]), g.beginPath(), g.ellipse(w * r(), h * (r() < 0.5 ? 0.12 + 0.1 * r() : 0.82 + 0.12 * r()), 13, 7, 0, 0, 7), g.fill(); throwUp(g, w * 0.13, h * 0.2, w * 0.33, h * 0.56, '#aeb0ae', '#1f2422', 33, 4), throwUp(g, w * 0.52, h * 0.16, w * 0.4, h * 0.62, '#aeb0ae', '#1f2422', 47, 4); }],
    wired: [220, 170, (g, w, h) => { ground(g, w, h, '#4b5456'), panel(g, 8, 8, w / 2 - 12, h - 16, '#7f8d90'), panel(g, w / 2 + 4, 8, w / 2 - 12, h - 16, '#6d7b80'), panel(g, 14, 14, w / 2 - 24, 50, '#aeb9ba'), mesh(g, w, h, 'rgba(40,42,44,.8)', 14); }],
    brownDoor: [190, 220, (g, w, h) => { ground(g, w, h, '#4a3b35'); for (let x = 6; x < w; x += 24) panel(g, x, 4, 19, h - 4, '#5b473f'); mesh(g, w, h, 'rgba(150,142,134,.4)', 13); }],
    barred: [150, 122, (g, w, h) => { ground(g, w, h, '#d6cfc0'), panel(g, 8, 8, w - 16, h - 16, '#6b3f37'); for (let x = 14; x < w - 8; x += 13) panel(g, x, 8, 4, h - 16, '#a5806f'); }], greyDoor: [90, 210, (g, w, h) => { ground(g, w, h, '#8f9290'), panel(g, 10, 10, w - 20, h - 10, '#5e6464'), panel(g, 18, 20, w - 36, h * 0.4, '#7d8886'); }],
  }),
  glows: [['E', 11.8, 1.3, 3, 1.5, 1.4, 1.2]],
}, balconies('E', 0, 2, 20.6, 1.45, SY, 3.05, 6, 0xcfc8b9, 0xd9d6cd), balconies('S', 1, 13, 28.5, 1.35, SY, 3.05, 5, 0xcfc8b9, 0xd9d6cd), windows('E', [[10.4, 12.6], [14.2, 16.2], [17.6, 19.4], [3.4, 5.4], [7.2, 9]], [3.8], 3.05), windows('S', [[0.8, 2.8], [6.1, 8.1], [10.4, 12.4], [15, 17], [19.5, 21.5], [24.5, 26.5]], [3.8], 3.05), { panes: SY.flatMap((y, k) => [[0.8, 2.8], [6.1, 8.1], [10.4, 12.4]].map(([a, z]) => ['S', a, z, y, y + 3.05, 0.03, WINDOW, 0, 1, k + 2])) }, coolers('E', [[1.9, 3.95], [9.3, 4], [16.2, 4.1], [17.2, 4.1]]), coolers('S', [[28.6, 3.1], [17.1, 3.1]]));

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_19': { 24145: kep, 24168: corner, 31507: taupe, 1900: block } };
