// Πατησίων with Κοδριγκτώνος, measured on panoramas of 2022 and 2023 (Mapillary 1214639149200192, 1513794779150468, 227391316733501, 209501965346541, 486417670339205, 1806663059669187; of the trees and the glass tower 1430959357415061, 171776125381743, 595507895358623, 689049095770124, 958588271471206, 774775317523015, 732850241402647) that
// tools/fronts-flat.py straightened. See src/world/portrait.js for what the numbers are. The hoarding that stood before the shop of the south east corner in June 2023 is left out, as it will not stay.
import { BIG, CAFE, DOOR, ground, says } from './draw.js';

const SIGNS = ['dhl', 'berto', 'bear', 'college2', 'name', 'fashion', 'over', 'optic', 'derby', 'college', 'let'];
/** Pictures at k of the size that they are drawn at: all of a corner have to go on one small canvas. The signs, which one reads, stay as they are. */
const smaller = (k, all) => Object.fromEntries(Object.entries(all).map(([name, [w, h, draw]]) => [name, SIGNS.includes(name) ? [w, h, draw] : [Math.round(w * k), Math.round(h * k), (g) => (g.scale(k, k), draw(g, w, h))]]));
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
function piece(g, x, y, w, h, fill, line, seed) {
  const r = dice(seed), n = Math.max(3, Math.round(w / h / 0.7)), d = w / n, cut = up(n, (k) => [{ x: x + d * (k + 0.5), a: r(), b: r(), c: r() }]);
  const all = () => cut.forEach((q) => { g.beginPath(), g.moveTo(q.x - d * 0.28, y + h * (0.2 + 0.2 * q.a)), g.quadraticCurveTo(q.x + d * (0.5 * q.b - 0.1), y - h * 0.05, q.x + d * 0.2, y + h * 0.5), g.quadraticCurveTo(q.x - d * 0.4 * q.c, y + h * 0.65, q.x + d * (0.3 - 0.3 * q.a), y + h * 0.86), g.stroke(); });
  g.lineCap = g.lineJoin = 'round', (g.strokeStyle = line), (g.lineWidth = h * 0.38), all(), (g.strokeStyle = fill), (g.lineWidth = h * 0.26), all(), (g.strokeStyle = 'rgba(255,255,255,.3)'), (g.lineWidth = h * 0.03), all();
}
const rolled = (col, seed, fill, line, inks = ['#22262b', '#7a2f58']) => (g, w, h) => { ground(g, w, h, col), (g.fillStyle = 'rgba(0,0,0,.22)'); for (let y = 0; y < h; y += 7) g.fillRect(0, y, w, 2); if (fill) piece(g, w * 0.05, h * 0.42, w * 0.9, h * 0.46, fill, line, seed); if (inks) tags(g, 0, h * 0.1, w, h * 0.8, inks, seed + 5, 3); };
/** A shop window with n figures in clothes before a pale screen; long: dresses, else jackets and trousers. */
const dummies = (n, back, robes, seed, long) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, 0, h), r = dice(seed); f.addColorStop(0, '#16191b'), f.addColorStop(0.4, '#2b2e2e'), f.addColorStop(1, '#1d1f1f'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  rect(g, w * 0.3, h * 0.32, w * 0.42, h * 0.56, back), rect(g, w * 0.03, h * 0.45, w * 0.2, h * 0.02, '#8a8578');
  for (let k = 0; k < 9; k++) rect(g, w * (0.03 + 0.021 * k), h * 0.47, w * 0.018, h * (0.2 + 0.06 * r()), robes[(k + 1) % robes.length]);
  (g.fillStyle = '#ffedc4'); for (let k = 0; k < n + 2; k++) g.beginPath(), g.ellipse(w * r(), h * (0.05 + 0.12 * r()), 4, 2, 0, 0, 7), g.fill();
  for (let k = 0; k < n; k++) {
    const x = (w * (k + 0.5)) / n + 10 * (r() - 0.5), s = h * (0.62 + 0.05 * r()), y = h * 0.93 - s, p = (pts, col) => ((g.fillStyle = col), g.beginPath(), pts.forEach(([a, b], q) => g[q ? 'lineTo' : 'moveTo'](x + s * a, y + s * b)), g.fill()), m = robes[k % robes.length];
    (g.fillStyle = '#a89f92'), g.beginPath(), g.ellipse(x, y + s * 0.05, s * 0.035, s * 0.05, 0, 0, 7), g.fill(), g.fillRect(x - s * 0.015, y + s * 0.08, s * 0.03, s * 0.06);
    if (long) p([[-0.045, 0.6], [-0.02, 0.6], [-0.025, 1], [-0.045, 1]], '#a89f92'), p([[0.02, 0.6], [0.045, 0.6], [0.045, 1], [0.02, 1]], '#a89f92'), p([[-0.07, 0.14], [0.07, 0.14], [0.065, 0.38], [0.1, 0.76], [-0.1, 0.76], [-0.065, 0.38]], m);
    else p([[-0.07, 0.48], [0.07, 0.48], [0.065, 0.98], [0.012, 0.98], [0, 0.56], [-0.012, 0.98], [-0.065, 0.98]], '#23252a'), p([[-0.09, 0.14], [0.09, 0.14], [0.125, 0.48], [0.09, 0.5], [0.08, 0.54], [-0.08, 0.54], [-0.09, 0.5], [-0.125, 0.48]], m), p([[-0.02, 0.13], [0.02, 0.13], [0, 0.3]], '#cfcabf');
  }
  rect(g, 0, h * 0.93, w, h * 0.07, '#6b665d'), (g.fillStyle = 'rgba(255,255,255,.08)'), g.beginPath(), g.moveTo(w * 0.1, h), g.lineTo(w * 0.35, 0), g.lineTo(w * 0.55, 0), g.lineTo(w * 0.3, h), g.fill(), (g.strokeStyle = '#17181a'), (g.lineWidth = 7), g.strokeRect(0, 0, w, h);
};
/** Shelves of small things: food, bags, bottles. */
const shelves = (cols, seed, band) => (g, w, h) => {
  const r = dice(seed); ground(g, w, h, '#1d1814'); (g.fillStyle = '#ffe3ab'); for (let k = 0; k < w / 45; k++) g.beginPath(), g.ellipse(w * r(), h * (0.04 + 0.1 * r()), 7, 3, 0, 0, 7), g.fill();
  for (const y of [0.38, 0.52, 0.66, 0.8]) { rect(g, w * 0.03, h * y, w * 0.94, 3, '#b7a27c'); for (let x = w * 0.04; x < w * 0.95; x += 14 + 8 * r()) (g.fillStyle = cols[Math.floor(r() * cols.length)]), g.beginPath(), g.ellipse(x + 6, h * y - 3, 8, 6 + 7 * r(), 0, Math.PI, 0), g.fill(); }
  if (band) rect(g, 0, h * 0.84, w, h * 0.16, band); (g.fillStyle = '#17181a'); for (let k = 0; k <= Math.round(w / 110); k++) g.fillRect((w * k) / Math.round(w / 110) - 3, 0, 6, h);
};
/** Lines of writing too small or too worn to read. */
const scrawl = (g, x, y, w, h, n, col, seed) => { const r = dice(seed); (g.fillStyle = col); for (let k = 0; k < n; k++) for (let u = 0; u < 0.96; ) { const l = 0.05 + 0.12 * r(); g.fillRect(x + w * u, y + (h * (k + 0.2)) / n, w * Math.min(l, 1 - u), (h * 0.5) / n), (u += l + 0.03); } };
/** A balcony: parts [to, true for a rail or false for concrete] from a on; lone: it has ends of its own. */
const ledge = (f, a, parts, y, d, slab, wall, bar, iron, high = 0.95) => {
  const z = parts.at(-1)[0], out = { boxes: [[f, a, z, y - 0.2, y, 0, d, slab]], rails: [] };
  parts.forEach(([to, open], k) => { const from = k ? parts[k - 1][0] : a; open ? (out.rails.push([f, from, to, y, high, d - 0.05, bar, iron]), out.boxes.push([f, from, to, y + high - 0.03, y + high + 0.03, d - 0.08, d - 0.02, iron])) : out.boxes.push([f, from, to, y, y + high, d - 0.12, d + 0.01, wall]); });
  for (const u of [a, z - 0.05]) out.boxes.push([f, u, u + 0.05, y + high - 0.04, y + high + 0.02, 0, d - 0.05, iron], [f, u, u + 0.05, y + high / 2, y + high / 2 + 0.03, 0, d - 0.05, iron]);
  return out;
};
const AT = [-223, -2230];

/* North west: La Stef and DHL under the blue-grey flats */
const PALE = 0xa8a7aa, TRIM = 0xd4d3d0, SOOT = 0x18181b, Y1 = (k) => 4.4 + 3.2 * k;
const stefRing = [[-32.1, -31.6, 0], [-11.6, -27.8, 1], [-15.2, -8.6, 1], [-35.8, -12.6, 0]];
const stefLedges = [
  ledge('E', 3.9, [[14.6, true]], Y1(0), 1.1, 0xc3c4c8, 0, 'bars', 0xb9bac0), ledge('S', 3.3, [[15.7, true]], Y1(0), 1.1, 0xc3c4c8, 0, 'bars', 0xb9bac0),
  ...up(3, (k) => [ledge('E', 3.9, [[14.6, true]], Y1(k + 1), 1.1, 0xc3c4c8, 0, 'ornate', 0xc9cacf), ledge('S', 3.3, [[15.7, true]], Y1(k + 1), 1.1, 0xc3c4c8, 0, 'ornate', 0xc9cacf)]),
  ledge('E', 0, [[19.5, true]], Y1(4), 1.45, 0xc9cace, 0, 'ornate', 0xd2d3d6), ledge('S', 0, [[20.95, true]], Y1(4), 1.45, 0xc9cace, 0, 'ornate', 0xd2d3d6),
];
const script = (g, x, y, size, col) => { g.save(), g.translate(x, y), g.transform(1, -0.08, -0.2, 1, 0, 0), says(g, 'La Stef', 0, 0, size * 3.4, 'didot', size, col), g.restore(); };
const stacked = (g, word, x, y, step, size, col) => [...word].forEach((c, k) => says(g, c, x, y + step * k, size * 1.4, 'plain', size, col));
const stef = {
  name: 'patision-kodrigktonos stef', at: AT, seed: 22488, levels: 7, gf: 4.4, fh: 3.2, back: 1, first: 9, paint: PALE, ring: stefRing,
  frames: { E: { wall: 1 }, S: { wall: 2 } }, storeys: blind(stefRing, 1, 2),
  plain: [['E', 0, null, -0.8, 4.4, 0, 0x9a9ba0], ['S', 0, 4.1, -0.8, 4.4, 0, 0x5d5b58], ['S', 4.1, 8.4, -0.8, 4.4, 0, 0xb0aa9c], ['S', 8.4, null, -0.8, 4.4, 0, 0x8f9096]],
  panes: [['S', 5.9, 8, 0, 2.8, 0.05, DOOR]],
  boxes: [
    ...stefLedges.flatMap((l) => l.boxes),
    ['E', 0, 19.5, 3.98, 4.38, 0, 0.35, 0xc8c4b8], ['S', 0, 20.95, 3.98, 4.2, 0, 0.35, 0xbfbdb6],
    ...[0, 1, 2, 3].flatMap((k) => [['E', 1.35, 3.35], ['E', 15.2, 17.2], ['S', 1.2, 2.9], ['S', 16.4, 18.2]].map(([f, a, z]) => [f, a - 0.08, z + 0.08, Y1(k) + 0.78, Y1(k) + 0.9, 0, 0.16, TRIM])),
    ['E', 0.1, 0.42, 4.4, 17, 0, 0.1, 0xb3b2b5], ['E', 19, 19.4, 4.4, 17, 0, 0.1, 0xb3b2b5], ['S', 20.5, 20.85, 4.4, 17, 0, 0.1, 0xb3b2b5],
    // black boards of La Stef
    ['E', 0, 0.66, -0.6, 3.95, 0, 0.18, SOOT], ['E', 3.55, 4.25, -0.6, 3.95, 0, 0.18, SOOT], ['E', 8.3, 8.72, -0.6, 3.95, 0, 0.18, SOOT], ['E', 0.66, 8.3, 3.4, 3.95, 0, 0.16, SOOT], ['E', 0.66, 8.3, -0.6, 0.25, 0, 0.1, 0x8c8a86],
    ['S', 20.3, 20.97, -0.6, 3.95, 0, 0.18, SOOT], ['S', 16.2, 16.65, -0.6, 3.95, 0, 0.14, 0xb9b9ba], ['S', 16.65, 20.3, -0.6, 0.5, 0, 0.1, 0x8c8a86],
    ['E', 8.75, 15.1, 3.3, 4.25, 0, 0.42, 0xf0b400], ['E', 8.75, 9, -0.6, 3.3, 0, 0.12, 0xcfd0cf], ['E', 14.4, 15.65, -0.6, 3.3, 0, 0.14, 0xb5b5b7], ['E', 9, 14.4, -0.6, 0.12, 0, 0.1, 0x9b9a96],
    ['E', 15.65, 16.35, 0, 3.05, 0, 0.12, 0xe4e3df], ['E', 18.75, 19.4, 0, 3.05, 0, 0.12, 0xe4e3df], ['E', 15.65, 19.45, 3.1, 3.95, 0, 0.2, 0xe4e3df],
    ['S', 0, 4.1, 3, 3.75, 0, 0.4, 0x8f8a82], ['S', 4.1, 4.75, -0.6, 3.98, 0, 0.12, 0xc1bbac], ['S', 4.75, 8.4, -0.6, 0.06, 0, 0.5, 0xc9c4b8], ['S', 8.1, 8.45, -0.6, 3.98, 0, 0.12, 0xc1bbac], ['S', 7.6, 8.7, 3, 3.7, 0.12, 0.5, 0xdedfdd],
    ['S', 12.4, 16.2, 2.95, 3.95, 0, 0.3, 0xd6d7d5],
    ['E', 4.4, 5.1, Y1(1) + 2, Y1(1) + 2.55, 0, 0.35, 0xc9c9c4], ['E', 15.7, 16.7, Y1(1) + 0.15, Y1(1) + 0.75, 0, 0.4, 0xc9c9c4],
  ],
  cloths: [...up(4, (k) => [['E', 1.2 + 4.2 * k, 5.3 + 4.2 * k, Y1(4) + 2.75, 1.5, 0.75, 0x2f55c4, 0.06]]), ['S', 3.5, 9.4, Y1(4) + 2.75, 1.4, 0.55, 0x34436d, 0.06], ['S', 9.6, 15.6, Y1(4) + 2.75, 1.4, 0.55, 0x34436d, 0.06], ['S', 11, 15.2, Y1(2) + 2.6, 1, 0.55, 0x7788ad, 0.06], ['S', 0, 4, 2.95, 1, 0.4, 0x4c4944, 0.06]],
  rails: [...stefLedges.flatMap((l) => l.rails), ['E', 10.1, 18, -0.1, 0.95, 2.95, 'bars', 0x2c2b2b], ['E', 0, 19.5, Y1(5), 0.95, 0, 'bars', 0xc9cacf], ['S', 0, 20.9, Y1(5), 0.95, 0, 'bars', 0xc9cacf]],
  boards: [
    ...up(4, (k) => [['E', 1.35, 3.35, Y1(k) + 0.9, Y1(k) + 2.4, 0.05, k === 1 ? 'win' : 'shut'], ['E', 15.2, 17.2, Y1(k) + 0.9, Y1(k) + 2.4, 0.05, k % 3 ? 'win' : 'shut', k === 2 ? 0.4 : 0], ['S', 1.2, 2.9, Y1(k) + 0.9, Y1(k) + 2.4, 0.05, k % 2 ? 'win' : 'shut'], ['S', 16.4, 18.2, Y1(k) + 0.9, Y1(k) + 2.4, 0.05, k === 2 ? 'win' : 'shut'],
      ...[['E', 6], ['E', 9.8], ['S', 4.6], ['S', 8.4], ['S', 12.2]].map(([f, u], n) => [f, u, u + 1.9, Y1(k) + 0.03, Y1(k) + 2.5, 0.05, (n + k) % 3 === 1 ? 'open' : 'door', (n + 2 * k) % 7 === 1 ? 0.45 : 0])]),
    ...[['E', 1.4], ['E', 6], ['E', 10.4], ['E', 15.2], ['S', 3.6], ['S', 9], ['S', 14.4]].map(([f, u], n) => [f, u, u + 2.4, Y1(4) + 0.03, Y1(4) + 2.4, 0.05, 'open', n % 3 ? 0 : 0.4]),
    ['E', 0.68, 3.53, 0.27, 3.38, 0.06, 'robes', 0.6], ['E', 4.27, 8.28, 0.27, 3.38, 0.06, 'greens', 0.6], ['S', 16.7, 20.28, 0.52, 3.9, 0.06, 'robes', 0.5], ['S', 12.5, 16.15, 0.3, 2.92, 0.06, 'greens', 0.5],
    ['E', 0.05, 0.62, 0.7, 3.2, 0.2, 'name', 0.2], ['E', 8.33, 8.7, 0.9, 2.9, 0.2, 'name', 0.2], ['S', 20.35, 20.92, 0.7, 3.2, 0.2, 'name', 0.2], ['E', 3.57, 4.23, 0.2, 3.3, 0.2, 'fashion', 0.2], ['E', 1.2, 3, 3.45, 3.9, 0.18, 'over', 0.3], ['E', 5.3, 7.1, 3.45, 3.9, 0.18, 'over', 0.3],
    ['E', 8.78, 15.07, 3.33, 4.22, 0.44, 'dhl', 0.7], ['E', 9.02, 14.38, 0.14, 3.28, 0.06, 'parcels', 0.55], ['E', 14.55, 15.5, 0.5, 2.7, 0.16, 'marks'],
    ['E', 16.4, 18.7, 0.1, 3.05, 0.06, 'bargains', 0.45], ['E', 15.68, 16.32, 0.1, 3, 0.14, 'outlet', 0.15], ['E', 18.78, 19.37, 0.1, 3, 0.14, 'outlet', 0.15], ['E', 15.7, 19.4, 3.15, 3.9, 0.22, 'shopband', 0.3],
    ['S', 0.02, 4.08, 3.03, 3.72, 0.42, 'optic', 0.2], ['S', 0.2, 3.9, 0.3, 2.8, 0.06, 'frames', 0.35], ['S', 8.5, 12.35, 0, 3.7, 0.06, 'greenpiece'],
  ],
  pictures: smaller(0.65, {
    win: [96, 74, sash(2, '#dcdad4', '#7e8f9b', [0.15, 0.5], '#b9b5a9')], shut: [96, 74, sash(1, '#d6d3cc', '#77858f', [0.97], '#a19b92')], door: [90, 118, sash(1, '#dddbd5', '#77858f', [0.92], '#b7b3a8')], open: [90, 118, sash(2, '#e4e2dc', '#6e7f8a', [0.1, 0.45], '#c2beb3')],
    robes: [280, 300, (g, w, h) => { dummies(4, '#4a413d', ['#34507f', '#93453a', '#3f5f90', '#a0804f'], 7, true)(g, w, h); g.strokeStyle = '#e2705c', (g.lineWidth = 4), g.beginPath(), g.arc(w * 0.45, h * 0.16, 16, 0.8 * Math.PI, 2.2 * Math.PI), g.arc(w * 0.56, h * 0.17, 14, 1.1 * Math.PI, 2.4 * Math.PI), g.stroke(); }],
    greens: [330, 260, dummies(5, '#525c54', ['#4f9a3c', '#2f5f47', '#6b8f4e', '#b9b3a2', '#3c6f5a'], 13, true)],
    name: [48, 200, (g, w, h) => { ground(g, w, h, '#18181b'), g.translate(w / 2, h / 2), g.rotate(Math.PI / 2), g.rotate(0), script(g, 0, 0, 44, '#eeeeea'); }],
    fashion: [68, 300, (g, w, h) => { ground(g, w, h, '#18181b'), script(g, w * 0.5, 18, 17, '#eeeeea'), stacked(g, 'FASHION', w * 0.3, 62, 25, 20, '#eeeeea'), stacked(g, 'ATHENS', w * 0.72, 120, 27, 20, '#eeeeea'); }],
    over: [160, 40, (g, w, h) => (ground(g, w, h, '#18181b'), script(g, w / 2, h * 0.54, 27, '#eeeeea'))],
    dhl: [640, 90, (g, w, h) => {
      ground(g, w, h, '#fbbf08'), g.save(), g.translate(w * 0.5, h * 0.52), g.transform(1.35, 0, -0.32, 1, 0, 0), says(g, 'DHL', 0, 0, 210, 'fat', h * 0.72, '#c8102e'), g.restore();
      for (const y of [0.55, 0.65, 0.75]) rect(g, w * (0.27 + (0.75 - y) * 0.08), h * y, w * 0.1, h * 0.05, '#c8102e'), rect(g, w * 0.665, h * y, w * (0.1 - (y - 0.55) * 0.08), h * 0.05, '#c8102e');
    }],
    parcels: [380, 220, (g, w, h) => { shade(g, w, h, '#3b4245', '#59605f', '#2a2d2e'), rect(g, w * 0.06, h * 0.26, w * 0.17, h * 0.42, '#e8c224'), rect(g, w * 0.08, h * 0.3, w * 0.13, h * 0.34, '#4a4636'), rect(g, w * 0.32, h * 0.6, w * 0.3, h * 0.3, '#c9a227'), rect(g, w * 0.32, h * 0.6, w * 0.3, h * 0.06, '#b8222e'), rect(g, w * 0.72, h * 0.12, w * 0.2, h * 0.2, '#d9dbd8'); (g.fillStyle = '#c5c8c6'); for (const x of [0, 0.29, 0.5, 0.68, 0.985]) g.fillRect(w * x, 0, 6, h); g.fillRect(0, 0, w, 7); }],
    marks: [70, 150, (g, w, h) => { ground(g, w, h, '#b5b5b7'), tags(g, w * 0.15, h * 0.1, w * 0.6, h * 0.8, ['#26282c'], 31, 1, 4); }],
    bargains: [200, 250, (g, w, h) => { shelves(['#8d8f9b', '#cfcfc8', '#5b6a86', '#b35b52', '#3e4148'], 5)(g, w, h), rect(g, w * 0.14, h * 0.1, w * 0.62, h * 0.2, '#ecd83a'), scrawl(g, w * 0.2, h * 0.12, w * 0.5, h * 0.16, 2, '#2c2a22', 3); }],
    outlet: [52, 240, (g, w, h) => { ground(g, w, h, '#ecebe7'), rect(g, w * 0.22, 6, w * 0.2, 22, '#8c2f33'), rect(g, w * 0.58, 6, w * 0.2, 22, '#2d3d72'), stacked(g, 'OUTLET', w / 2, 52, 34, 34, '#a02f2f'); }],
    shopband: [330, 66, (g, w, h) => { ground(g, w, h, '#ecebe7'), scrawl(g, w * 0.05, h * 0.05, w * 0.42, h * 0.7, 1, '#25397d', 8), scrawl(g, w * 0.55, h * 0.05, w * 0.4, h * 0.7, 1, '#25397d', 9), rect(g, w * 0.05, h * 0.78, w * 0.9, h * 0.06, '#a02f2f'); }],
    optic: [380, 62, (g, w, h) => { ground(g, w, h, '#b5ada0'), (g.fillStyle = '#6f4a40'), g.beginPath(), g.ellipse(w * 0.13, h / 2, 34, 18, 0, 0, 7), g.fill(), (g.fillStyle = '#e8e4da'), g.beginPath(), g.arc(w * 0.13, h / 2, 13, 0, 7), g.fill(), (g.fillStyle = '#2a2624'), g.beginPath(), g.arc(w * 0.13, h / 2, 7, 0, 7), g.fill(), says(g, 'ΟΠΤΙΚΑ · ΦΑΚΟΙ ΕΠΑΦΗΣ', w * 0.6, h * 0.52, w * 0.7, 'plain', 27, '#5a4a48', 500); }],
    frames: [260, 170, (g, w, h) => { shade(g, w, h, '#454b4d', '#6d706c', '#2b2c2c'); for (let y = 0.3; y < 0.9; y += 0.18) { rect(g, w * 0.04, h * y, w * 0.92, 3, '#cfd2cd'); for (let x = w * 0.07; x < w * 0.9; x += 24) { g.strokeStyle = ['#1e2023', '#6b3d22', '#3b4f78'][Math.floor(x + y * 40) % 3], (g.lineWidth = 2); for (const d of [0, 9]) g.beginPath(), g.arc(x + d, h * y - 6, 4, 0, 7), g.stroke(); } } }],
    greenpiece: [330, 310, (g, w, h) => { ground(g, w, h, '#33353b'), piece(g, w * 0.06, h * 0.5, w * 0.84, h * 0.32, '#93b52f', '#16181a', 19), tags(g, w * 0.7, h * 0.4, w * 0.28, h * 0.5, ['#4aa9a5', '#d8d6cd'], 3, 2); }],
  }),
  // set where the lines from two cameras cross
  street: [
    ['clear', 'S', 1.8, 2, 1.5, 'tree'], ['clear', 'S', 11.3, 1.9, 1.5, 'tree'], ['clear', 'S', 20.8, 1.9, 1.5, 'tree'],
    ['mulberry', 'S', 3.8, 1.8, 0.8], ['mulberry', 'S', 12.6, 1.9, 0.8], ['mulberry', 'S', 17, 1.9, 1.1], ['mulberry', 'E', 18.5, 2.5, 1],
    ...[1.5, 2.8, 4.1, 5.5, 7.3, 8.9].map((u) => ['bollard', 'E', u, 2.95]), ['basket', 'E', 5.6, 2.1],
  ],
  glows: [['E', 2.1, 1.3, 2.8, 2.3, 1.9, 1.5], ['E', 6.3, 1.3, 3.2, 2.3, 2.1, 1.6], ['E', 11.8, 1.3, 3.2, 2.5, 2.2, 1.4], ['S', 18.4, 1.3, 2.8, 2.2, 1.8, 1.4]],
};

/* North east: Berto Lucci in the brown flats, whose long balconies are half concrete and half rail */
const DUST = 0x96877a, SLATE = 0x2e2f32, Y2 = (k) => 4 + 3.1 * k;
const bertoRing = [[26.6, -22, 2], [26.3, -19.6, 2], [34.6, -18.3, 2], [34.2, -15.8, 2], [37, -15.4, 0], [35.5, -6.8, 1], [15, -10, 1], [17.1, -23.5, 0]];
const W2 = long(bertoRing, 6), S2 = long(bertoRing, 5);
const bertoLedges = up(5, (k) => [ledge('W', 3.1, [[8, true], [11.9, false], [W2 - 0.05, true]], Y2(k), 1.3, 0x9a8f84, 0x988c80, 'bars', 0x6f6964), ledge('S', 5.4, [[6.5, true], [10.8, false], [15.6, true], [S2 - 0.05, false]], Y2(k), 1.3, 0x9a8f84, k % 2 ? 0xa89f95 : 0x988c80, 'bars', 0x6f6964)]);
const ring3 = (g, x, y, r, col) => { g.strokeStyle = col, (g.lineWidth = r * 0.34), g.beginPath(), g.arc(x, y, r * 0.8, 0, 7), g.stroke(), (g.fillStyle = col), g.beginPath(), g.arc(x, y, r * 0.34, 0, 7), g.fill(); };
const berto = {
  name: 'patision-kodrigktonos berto', at: AT, seed: 14964, levels: 6, gf: 4, fh: 3.1, back: 0, first: 9, paint: DUST, worn: 0.4, ring: bertoRing,
  frames: { S: { wall: 5 }, W: { wall: 6 } },
  storeys: { 5: [[5.4, 'blind', { tint: DUST }], [S2, 'blind', { tint: 0x86827f, worn: 0.45 }]], 6: [[3.1, 'blind', { tint: DUST }], [W2, 'blind', { tint: 0x757270, worn: 0.45 }]] },
  plain: [['W', 0, null, -0.8, 4, 0, SLATE], ['S', 0, 9.3, -0.8, 4, 0, SLATE], ['S', 9.3, null, -0.8, 4, 0, 0x2a2826]],
  panes: [['S', 9.7, 12.6, 0, 2.75, 0.05, DOOR], ['S', 14.6, 20.3, 0.1, 2.85, 0.04, BIG, CAFE, 2]],
  boxes: [
    ...bertoLedges.flatMap((l) => l.boxes),
    ...up(5, (k) => [['S', 0, 5.4, Y2(k) - 0.06, Y2(k), 0, 0.03, 0x7d6f63], ['S', 1.12, 2.68, Y2(k) + 0.05, Y2(k) + 0.12, 0, 0.3, 0x8d8078], ['W', 0.1, 1.55, Y2(k) + 0.05, Y2(k) + 0.12, 0, 0.3, 0x8d8078]]),
    ...up(5, (k) => [['W', 7.95, 8.05, Y2(k), Y2(k) + 1.9, 0, 1.15, 0xb5b3b4], ['S', 8.7, 8.8, Y2(k), Y2(k) + 1.9, 0, 1.15, 0xb5b3b4], ['S', 11.4, 12.2, Y2(k) + 1.9, Y2(k) + 2.45, 0, 0.35, 0xc9c9c4], ['S', 14.8, 15.6, Y2(k) + 1.9, Y2(k) + 2.45, 0, 0.35, 0xc9c9c4]]),
    ['S', -0.1, S2, 19.35, 20.1, 0, 0.18, 0xa89a8d], ['W', 0, W2, 19.35, 20.1, 0, 0.16, 0xa89a8d],
    ['S', -0.02, 0.85, -0.6, 3.6, 0, 0.16, 0x3c3f45], ['S', 4.7, 5.35, -0.6, 3.6, 0, 0.12, SLATE], ['S', 8.9, 9.6, -0.6, 3.6, 0, 0.14, SLATE], ['S', 12.75, 13.5, -0.6, 3.6, 0, 0.14, 0x33302e], ['S', 9.6, 12.75, 2.8, 3.85, 0, 0.1, 0xb0a593], ['S', 0.85, 8.9, -0.6, 0.35, 0, 0.1, 0x4b4f57], ['S', 14, 14.4, -0.6, 2.9, 0, 0.12, 0x7a4038],
    ['W', 12.75, W2, -0.6, 3.6, 0, 0.14, 0x3c3f45], ['W', 9.9, 10.15, -0.6, 3.6, 0, 0.12, SLATE], ['W', 6.6, 7, -0.6, 3.6, 0, 0.12, SLATE], ['W', 3.15, 3.35, -0.6, 3.6, 0, 0.16, 0xc9c7bf], ['W', 0, 0.12, -0.6, 3.6, 0, 0.14, 0xd0cec7], ['W', 0.12, 3.1, 3.1, 3.5, 0, 0.35, 0x36383a], ['W', 2, 2.85, 3.55, 3.95, 0, 0.4, 0xd5d6d2],
    // the yellow telephone
    ['S', 2.2, 2.5, 0, 0.6, 2.2, 2.5, 0xd6ab12], ['S', 1.95, 2.75, 0.6, 2, 2.1, 2.65, 0xf0c21a], ['S', 2.05, 2.65, 0.75, 1.8, 2.64, 2.68, 0x3f5a78],
  ],
  cloths: [['S', -0.9, 8.7, 3.75, 1.35, 0.95, 0x232427, 0.17], ['W', 7.6, 14.5, 3.75, 1.35, 0.95, 0x232427, 0.17], ['S', 13.4, 20.6, 3.75, 1.5, 0.95, 0x26251f, 0.17], ['W', 0, 3.1, 3.05, 1, 0.35, 0xb9b7b0, 0.17], ['W', 3.2, 8, Y2(3) + 2.7, 1.3, 1, 0xd8d3c4, 0.06], ['W', 8.1, 13.4, Y2(3) + 2.7, 1.3, 1, 0xd8d3c4, 0.06], ['W', 3.2, 13.4, Y2(4) + 2.85, 1.3, 0.4, 0xb9a78f, 0.06], ['S', 5.6, 8.6, Y2(4) + 2.8, 1.2, 0.5, 0xd8d3c4, 0.06]],
  rails: [...bertoLedges.flatMap((l) => l.rails), ...up(5, (k) => [['S', 1.12, 2.68, Y2(k) + 0.12, 0.85, 0.28, 'bars', 0x6f6761], ['W', 0.1, 1.55, Y2(k) + 0.12, 0.85, 0.28, 'bars', 0x6f6761]]), ['W', 0, W2, 20.1, 0.9, 0, 'bars', 0xb9b9b6], ['S', 0, S2, 20.1, 0.9, 0, 'bars', 0xb9b9b6]],
  boards: [
    ...up(5, (k) => [['S', 1.15, 2.65, Y2(k) + 0.12, Y2(k) + 2.75, 0.05, ['louvre', 'half', 'pane', 'louvre', 'half'][k], k === 2 ? 0.35 : 0], ['W', 0.13, 1.52, Y2(k) + 0.12, Y2(k) + 2.75, 0.05, ['louvre', 'pane', 'half', 'louvre', 'louvre'][k], k === 1 ? 0.35 : 0],
      ...[['W', 3.6, 4], ['W', 8.7, 3], ['S', 6, 2.4], ['S', 9.3, 1.9], ['S', 12.7, 1.9], ['S', 17, 2.8]].map(([f, u, w], n) => [f, u, u + w, Y2(k) + 0.03, Y2(k) + 2.4, 0.05, w > 2.5 ? 'slide' : 'leaf', (3 * n + k) % 5 === 1 ? 0.45 : 0])]),
    ['S', 0.88, 4.68, 0.37, 3.1, 0.06, 'suits', 0.55], ['S', 5.38, 8.88, 0.37, 3.1, 0.06, 'suits', 0.55], ['W', 7.05, 9.88, 0.2, 3.1, 0.06, 'shirts', 0.55], ['W', 10.18, 12.72, 0.2, 3.1, 0.06, 'shirts', 0.55],
    ['W', 3.38, 6.58, 0.1, 3.5, 0.06, 'maroon', 0.1], ['W', 0.15, 3.12, 0, 3.05, 0.06, 'black'], ['W', 12.85, 13.55, 0.5, 2.9, 0.16, 'dirty'], ['S', 0.05, 0.8, 0.4, 2.7, 0.18, 'dirty'],
    ['S', -0.4, 2.9, 2.9, 3.5, 0, 'berto', 0.2, 'cloth'], ['W', 10.9, 14.2, 2.9, 3.5, 0, 'berto', 0.2, 'cloth'], ['S', 15.4, 18.6, 2.9, 3.5, 0, 'coffee', 0.2, 'cloth'], ['S', 18, 19.3, 1.1, 2.7, 0.1, 'neon', 1.3],
  ],
  pictures: smaller(0.65, {
    louvre: [76, 130, sash(1, '#4b423c', '#6a7780', [0.95], '#87796d')], half: [76, 130, sash(1, '#4b423c', '#7fa0b4', [0.42], '#87796d')], pane: [76, 130, sash(2, '#4b423c', '#8fb0c2', [0.12], '#87796d')], slide: [180, 106, sash(3, '#d5d2ca', '#5f6d78', [0.15, 0.6, 0.35], '#a59c92')], leaf: [100, 116, sash(2, '#d5d2ca', '#56636d', [0.75, 0.2], '#a59c92')],
    suits: [320, 240, dummies(5, '#77705f', ['#6d5b48', '#2b2f38', '#8a3b34', '#3c4654', '#b6a58c'], 23)], shirts: [240, 240, dummies(3, '#5d676c', ['#2f4d78', '#cfd2d3', '#36393f'], 31)],
    maroon: [240, 230, (g, w, h) => { shade(g, w, h, '#2c1219', '#3a1a20', '#1b1416'), rect(g, w * 0.08, h * 0.46, w * 0.62, h * 0.3, '#4d1f22'), rect(g, w * 0.72, h * 0.42, w * 0.1, h * 0.14, '#d8d5cc'); (g.fillStyle = '#0f0d0e'), g.fillRect(0, h * 0.36, w, 5), g.fillRect(w * 0.52, h * 0.36, 5, h); }],
    black: [230, 220, (g, w, h) => { ground(g, w, h, '#25211f'), piece(g, w * 0.12, h * 0.16, w * 0.34, h * 0.24, '#25211f', '#87857f', 41), tags(g, w * 0.4, h * 0.42, w * 0.5, h * 0.35, ['#d6d5d0', '#8f2b2b'], 17, 3, 4); }],
    dirty: [70, 220, (g, w, h) => { ground(g, w, h, '#475263'), tags(g, 6, h * 0.05, w - 16, h * 0.45, ['#8c959f'], 3, 1, 3), tags(g, 6, h * 0.45, w - 16, h * 0.4, ['#a5acb4', '#7c4a55'], 9, 2, 3); }],
    berto: [300, 56, (g, w, h) => { ground(g, w, h, '#232427'), ring3(g, 30, h / 2, 19, '#d9d3bf'), says(g, 'BERTO LUCCI', w * 0.58, h * 0.4, w * 0.74, 'didot', 31, '#e3e1d8'), says(g, 'MILANO', w * 0.58, h * 0.83, w * 0.4, 'plain', 11, '#c9c6bb', 500); }],
    coffee: [300, 48, (g, w, h) => { ground(g, w, h, '#26251f'), ring3(g, 26, h / 2, 17, '#a99a72'), scrawl(g, w * 0.2, h * 0.2, w * 0.66, h * 0.62, 1, '#8d8466', 5); }],
    neon: [120, 150, (g, w, h) => { ground(g, w, h, '#191516'), (g.fillStyle = '#5b1d24'), g.beginPath(), g.arc(w * 0.55, h * 0.68, 38, 0, 7), g.fill(); [0.12, 0.27, 0.42].forEach((y, k) => scrawl(g, w * 0.14, h * y, w * [0.7, 0.62, 0.4][k], h * 0.13, 1, '#ff5fd0', 11 + k)); }],
  }),
  street: [['mulberry', 'S', 8.7, 2, 1.2], ['mulberry', 'S', 14.8, 2, 0.8], ['orange', 'W', 7.6, 2.3, 0.8], ['mulberry', 'W', 12, 2.3, 0.7]],
  glows: [['S', 2.8, 1.3, 3, 2.2, 1.9, 1.4], ['S', 7, 1.3, 3, 2.2, 1.9, 1.4], ['W', 10, 1.3, 3.4, 2.2, 1.9, 1.5], ['S', 17.4, 1.3, 3.4, 2.4, 1.6, 1.2]],
};

/* South east: Pull and Bear and Mediterranean College behind stone piers and blue glass */
const STONE = 0xcfb08e, LEAD = 0x5f6168, COAL = 0x1c1d21, Y3 = (k) => 8.6 + 3.7 * k;
const bearRing = [[7.1, 27.7, 1], [11.3, 6.9, 1], [32.5, 11.3, 0], [28.5, 28.9, 2], [28.2, 32.5, 0], [27, 38, 2], [26.5, 41.5, 2], [23.4, 41, 0], [23.9, 38.2, 0], [17.4, 36.8, 0], [18.8, 30.1, 0]];
const W3 = long(bearRing, 0), N3 = long(bearRing, 1), BAYS = [['W', 1.1, 6.6], ['W', 7.7, 13.2], ['W', 14.3, 19.5], ['N', 0.5, 6.3], ['N', 7.9, 13.4], ['N', 15, 20.6]];
const PIERS = [['W', -0.45, 1.1], ['W', 6.6, 7.7], ['W', 13.2, 14.3], ['W', 19.5, W3], ['N', 0, 0.5], ['N', 6.3, 7.9], ['N', 13.4, 15], ['N', 20.6, N3 + 0.43]];
const bearWord = (g, x, y, wide, size, col) => { says(g, 'PULL and BEAR'.replace('PULL', 'Pull').replace('BEAR', 'Bear'), x, y, wide, 'tech', size, col); };
function lion(g, x, y, s) {
  (g.fillStyle = '#2f6fb0'), g.beginPath(), g.moveTo(x - s * 0.5, y - s * 0.5), g.lineTo(x + s * 0.5, y - s * 0.5), g.lineTo(x + s * 0.5, y + s * 0.15), g.quadraticCurveTo(x + s * 0.4, y + s * 0.6, x, y + s * 0.75), g.quadraticCurveTo(x - s * 0.4, y + s * 0.6, x - s * 0.5, y + s * 0.15), g.fill();
  (g.fillStyle = '#c4452f'); for (const d of [-0.36, 0, 0.36]) g.beginPath(), g.arc(x + s * d, y - s * 0.62, s * 0.17, 0, 7), g.fill();
  (g.fillStyle = '#f1efe9'), g.beginPath(), g.arc(x, y - s * 0.05, s * 0.33, 0, 7), g.fill(), (g.fillStyle = '#c4452f'), g.beginPath(), g.arc(x, y - s * 0.02, s * 0.22, 0, 7), g.fill(), (g.fillStyle = '#e8c79a'), g.beginPath(), g.ellipse(x, y + s * 0.02, s * 0.12, s * 0.16, 0, 0, 7), g.fill(), (g.fillStyle = '#1f2a3a'); for (const d of [-0.05, 0.05]) g.beginPath(), g.arc(x + s * d, y - s * 0.02, s * 0.02, 0, 7), g.fill();
}
const mullions = (g, w, h, col, rows) => { (g.fillStyle = col); for (let k = 0; k <= 5; k++) g.fillRect((w * k) / 5 - 1.5, 0, 3, h); for (let k = 0; k <= rows; k++) g.fillRect(0, (h * k) / rows - 1.5, w, 3); };
const film3 = (draw) => (g, w, h) => { ground(g, w, h, '#d5dade'), draw(g, w, h), mullions(g, w, h, 'rgba(120,130,140,.45)', 3); };
const bear = {
  name: 'patision-kodrigktonos bear', at: AT, seed: 4929, levels: 5, gf: 8.6, fh: 3.7, back: 0, first: 9, paint: STONE, ring: bearRing,
  frames: { W: { wall: 0 }, N: { wall: 1 } }, storeys: blind(bearRing, 0, 1),
  plain: [['W', 0, null, -0.8, 8.6, 0, COAL], ['N', 0, null, -0.8, 8.6, 0, COAL]],
  panes: [['N', 3.8, 6.1, 0, 3.1, 0.05, DOOR]],
  boxes: [
    ...PIERS.map(([f, a, z]) => [f, a, z, -0.7, 24.5, 0, 0.45, STONE]),
    ...BAYS.flatMap(([f, a, z]) => [[f, a, z, 8.45, 9.9, 0, 0.44, STONE], [f, a, z, 23.1, 24.5, 0, 0.44, STONE], ...[1, 2, 3].map((k) => [f, a, z, Y3(k) - 0.45, Y3(k) + 0.35, 0, 0.2, LEAD])]),
    // joints of the stone
    ...PIERS.slice(1).flatMap(([f, a, z]) => up(5, (k) => [[f, a - 0.01, z - 0.02, 1.6 * k + 1.5, 1.6 * k + 1.53, 0.4, 0.465, 0xa98d6f]])),
    // slats against the sun, on the front to the avenue alone
    ...BAYS.slice(0, 3).flatMap(([f, a, z]) => [Y3(1) - 0.35, Y3(2) - 0.35, Y3(3) - 0.35, 23.2].flatMap((y) => [[f, a - 0.15, z + 0.15, y, y + 0.09, 0.95, 1.45, 0x4d5056], [f, a - 0.15, z + 0.15, y, y + 0.09, 0.3, 0.8, 0x4d5056], ...[a, (a + z) / 2, z].map((u) => [f, u - 0.04, u + 0.04, y - 0.05, y + 0.12, 0.1, 1.45, 0x3c3f44])])),
    ['W', 14.3, 19.5, 5.2, 6.15, 0, 0.12, 0x121316], ['W', 7.7, 13.2, 5.2, 6.15, 0, 0.12, 0x2b2c31], ['W', 1.1, 6.6, 3.6, 6.15, 0, 0.1, 0x2b2c31], ['W', 1.1, 6.6, 4.8, 4.86, 0.1, 0.13, 0x111215],
    ['W', 14.3, 14.55, 0, 5.2, 0, 0.2, 0x111215], ['W', 19.25, 19.5, 0, 5.2, 0, 0.2, 0x111215], ['W', 10.75, 11, 0, 5.2, 0, 0.2, 0x111215],
    ['W', 13.72, 13.8, 6.4, 8.6, 0.45, 1.05, 0x121316], ['W', 20.2, 20.28, 6.4, 8.6, 0.45, 1.05, 0x121316],
    ['N', 0.5, 6.3, 4.6, 6.2, 0, 0.14, 0x18191d], ['N', 0.5, 1.7, -0.6, 4.6, 0, 0.12, 0x18191d], ['N', 3.55, 3.75, -0.6, 4.6, 0, 0.14, 0x18191d],
    ...[['N', 7.9, 13.4], ['N', 15, 20.6]].flatMap(([f, a, z]) => [2.35, 4.7, 6.2].map((y) => [f, a, z, y, y + 0.05, 0, 0.05, 0x3a3c42])),
  ],
  boards: [
    ...BAYS.flatMap(([f, a, z], n) => [[f, a, z, 9.9, Y3(1) - 0.45, 0.05, ['derby', 'college', 'derby', 'sky', 'sky', 'college'][n], n < 3 ? 0.2 : 0], [f, a, z, Y3(1) + 0.35, Y3(2) - 0.45, 0.05, ['trades', 'crest', 'arts', 'sky', 'blue', 'crest'][n], n < 3 ? 0.2 : 0], [f, a, z, Y3(2) + 0.35, Y3(3) - 0.45, 0.05, n % 2 ? 'sky' : 'blue', n === 1 ? 0.35 : 0], [f, a, z, Y3(3) + 0.35, 23.1, 0.05, n % 2 ? 'blue' : 'sky', n === 4 ? 0.35 : 0]]),
    ['W', 14.55, 19.25, 0.1, 5.2, 0.05, 'inside', 0.75], ['W', 14.4, 19.4, 5.35, 6.05, 0.14, 'bear', 0.7], ['W', 14.4, 19.4, 6.2, 8.4, 0.05, 'above', 0.35], ['W', 7.8, 13.1, 6.2, 8.4, 0.05, 'above', 0.35], ['W', 11, 13.15, 0.2, 5, 0.05, 'white', 0.8], ['W', 1.2, 6.5, 6.2, 8.4, 0.05, 'dark'], ['W', 7.8, 10.7, 1.8, 3.6, 0.05, 'vent'], ['W', 1.2, 6.5, 1.8, 3.6, 0.05, 'vent'],
    ['N', 15.6, 20, 6.7, 7.35, 0.05, 'bear', 0.4], ['N', 8.4, 12.9, 6.7, 7.35, 0.05, 'bear', 0.4], ['N', 15.2, 20.4, 0.4, 2.3, 0.05, 'geco'], ['N', 8.1, 13.2, 0.4, 2.3, 0.05, 'teal'],
    ['N', 0.7, 6.1, 4.72, 6.1, 0.16, 'college2', 0.5], ['N', 0.6, 6.2, 6.25, 8.4, 0.05, 'dark'], ['N', 1.75, 3.5, 0.1, 4.5, 0.05, 'pane', 0.3],
  ],
  pictures: smaller(0.65, {
    sky: [250, 130, (g, w, h) => { shade(g, w, h, '#4c80b8', '#a9c6dc', '#5b8cba', '#2f5f93'), mullions(g, w, h, '#3c5268', 3); }], blue: [250, 130, (g, w, h) => { shade(g, w, h, '#345f92', '#5e8dbb', '#cbdbe6', '#46719f'), mullions(g, w, h, '#3c5268', 3); }],
    derby: [260, 112, film3((g, w, h) => { (g.fillStyle = '#26333d'), g.beginPath(), g.moveTo(w * 0.1, h * 0.72), g.lineTo(w * 0.2, h * 0.4), g.lineTo(w * 0.27, h * 0.58), g.lineTo(w * 0.33, h * 0.4), g.lineTo(w * 0.42, h * 0.72), g.fill(), says(g, 'UNIVERSITY of', w * 0.67, h * 0.36, w * 0.4, 'didot', 17, '#26333d', 500), says(g, 'DERBY', w * 0.67, h * 0.62, w * 0.42, 'didot', 34, '#26333d'); })],
    college: [260, 112, film3((g, w, h) => { says(g, 'MEDITERRANEAN', w / 2, h * 0.38, w * 0.86, 'didot', 27, '#4b545b'), says(g, 'COLLEGE', w / 2, h * 0.68, w * 0.6, 'didot', 27, '#4b545b'); })],
    crest: [250, 134, film3((g, w, h) => lion(g, w / 2, h * 0.5, h * 0.52))],
    trades: [260, 140, film3((g, w, h) => { ['BUSINESS | SHIPPING', 'TOURISM & HOSPITALITY', 'COMPUTING'].forEach((t, k) => says(g, t, w / 2, h * (0.16 + 0.19 * k), w * 0.86, 'plain', 19, '#39434b')); ['#3b6fb0', '#b04a8a', '#d0532f', '#3b6fb0'].forEach((c, k) => { (g.fillStyle = c), g.beginPath(), g.arc(w * (0.2 + 0.2 * k), h * 0.8, 12, 0, 7), g.fill(); }); })],
    arts: [260, 140, film3((g, w, h) => { ['PSYCHOLOGY | EDUCATION', 'HEALTH & SPORTS', 'ENGINEERING'].forEach((t, k) => says(g, t, w / 2, h * (0.16 + 0.19 * k), w * 0.86, 'plain', 19, '#39434b')); ['#4fa06a', '#d0532f', '#3b6fb0', '#3f5f7a'].forEach((c, k) => { (g.fillStyle = c), g.beginPath(), g.arc(w * (0.2 + 0.2 * k), h * 0.8, 12, 0, 7), g.fill(); }); })],
    bear: [520, 72, (g, w, h) => { ground(g, w, h, '#141518'), bearWord(g, w / 2, h * 0.54, w * 0.9, 50, '#e9eaea'); }],
    above: [330, 146, (g, w, h) => { shade(g, w, h, '#4d5a66', '#2c343b', '#5b6a76', '#23282c'), bearWord(g, w / 2, h * 0.14, w * 0.72, 24, '#dfe3e4'), rect(g, w * 0.62, h * 0.32, w * 0.16, h * 0.6, '#8b9aa8'), rect(g, w * 0.64, h * 0.36, w * 0.12, h * 0.4, '#b9917a'); (g.fillStyle = '#101114'), g.fillRect(w * 0.5 - 2, 0, 4, h), g.fillRect(0, h * 0.26, w, 3); }],
    dark: [250, 110, (g, w, h) => { shade(g, w, h, '#33383e', '#1d2024', '#2a2e33'), (g.fillStyle = '#0f1013'), g.fillRect(w / 2 - 2, 0, 4, h); }],
    vent: [260, 90, (g, w, h) => { shade(g, w, h, '#3a413f', '#23272a'), rect(g, w * 0.5, 0, w * 0.5, h, '#2f3135'), (g.fillStyle = '#63666a'); for (let y = 5; y < h; y += 9) g.fillRect(w * 0.52, y, w * 0.46, 3); rect(g, 0, h * 0.9, w * 0.5, h * 0.1, '#9fb0b0'); }],
    inside: [380, 380, (g, w, h) => { const r = dice(9); shade(g, w, h, '#26282b', '#57595a', '#3a3a3a'); (g.fillStyle = '#fff3d8'); for (let k = 0; k < 16; k++) g.fillRect(w * r(), h * (0.08 + 0.16 * r()), 16, 4); rect(g, w * 0.24, h * 0.3, w * 0.48, h * 0.7, '#8d8a84'); for (let k = 0; k < 26; k++) rect(g, w * (0.27 + 0.42 * r()), h * (0.5 + 0.25 * r()), 13, 48, ['#c9c4b8', '#4a5665', '#8a7f6c', '#2c2f33', '#d9d6cd'][k % 5]); rect(g, 0, h * 0.94, w, h * 0.06, '#8c6f55'); (g.fillStyle = '#101114'); for (const x of [0.2, 0.36, 0.6, 0.76]) g.fillRect(w * x, h * 0.22, 6, h); g.fillRect(0, h * 0.2, w, 8); rect(g, 0, 0, w, 8, '#101114'); }],
    white: [170, 370, (g, w, h) => { shade(g, w, h, '#dfe3e4', '#c3ccd0', '#e8e9e7'); (g.fillStyle = '#22252a'); for (let k = 0; k < 5; k++) g.fillRect(w * (0.12 + 0.17 * k), h * 0.03, 12, 9); rect(g, w * 0.2, h * 0.62, w * 0.24, h * 0.2, '#b9c7d2'), rect(g, w * 0.54, h * 0.66, w * 0.26, h * 0.18, '#b05a3c'), (g.fillStyle = '#c9b095'); for (const x of [0.32, 0.67]) g.beginPath(), g.arc(w * x, h * 0.6, 9, 0, 7), g.fill(); for (let k = 0; k < 6; k++) (g.fillStyle = ['#22252a', '#b0362d', '#3c5f9a'][k % 3]), g.beginPath(), g.arc(w * 0.9, h * (0.44 + 0.035 * k), 5, 0, 7), g.fill(); (g.strokeStyle = '#111215'), (g.lineWidth = 8), g.strokeRect(0, 0, w, h); }],
    geco: [300, 108, (g, w, h) => { ground(g, w, h, '#1c1d21'), tags(g, w * 0.02, h * 0.2, w * 0.34, h * 0.7, ['#3f9c92', '#c9a52e'], 5, 3, 6), tags(g, w * 0.4, h * 0.25, w * 0.56, h * 0.55, ['#c9cbd2'], 27, 5, 5); }], teal: [300, 108, (g, w, h) => { ground(g, w, h, '#1c1d21'), piece(g, w * 0.04, h * 0.3, w * 0.66, h * 0.55, '#1f5f5c', '#58b5aa', 61), tags(g, w * 0.7, h * 0.3, w * 0.28, h * 0.5, ['#6fc1b8'], 7, 2, 4); }],
    college2: [480, 122, (g, w, h) => { ground(g, w, h, '#18191d'), lion(g, w * 0.13, h * 0.5, h * 0.5), says(g, 'MEDITERRANEAN', w * 0.61, h * 0.24, w * 0.68, 'didot', 36, '#eeeeea'), says(g, 'COLLEGE', w * 0.61, h * 0.53, w * 0.5, 'didot', 36, '#eeeeea'), says(g, 'Excellence in Education', w * 0.61, h * 0.79, w * 0.5, 'plain', 14, '#c9cac8', 500); }],
    pane: [120, 300, (g, w, h) => { shade(g, w, h, '#2f3538', '#59625f', '#8b938e'), rect(g, 0, h * 0.52, w, h * 0.48, '#7f8a87'), (g.strokeStyle = '#111215'), (g.lineWidth = 8), g.strokeRect(0, 0, w, h); }],
  }),
  rails: [[3.3, 4.4], [6.1, 8.1], [11.6, 18]].map(([a, z]) => ['W', a, z, -0.1, 0.95, 3.1, 'bars', 0x2c2b2b]),
  // the real pavement is twice as wide as the one of the map, whose kerb these follow
  street: [['mulberry', 'W', 8.7, 2.6, 1.2], ['mulberry', 'W', 14.8, 2.6, 0.7], ['mulberry', 'N', 11, 2, 1.2]],
  glows: [['W', 16.9, 1.6, 4, 2.6, 2.5, 2.2], ['W', 12, 1.4, 2.8, 2.4, 2.4, 2.3], ['N', 5, 1.3, 2.4, 1.6, 1.7, 1.7]],
};

/* South west: the closed hall in corrugated iron with its two red stripes */
const IRON = 0x8f9298, ASH = 0xa2a5a8, PANEL = 0xa8a69d, RED = 0xa82a22;
const tinRing = [[-33.8, 16, 0], [-31.1, 0.5, 1], [-18.5, 2.7, 1], [-21.5, 18.7, 0]], N4 = long(tinRing, 1), E4 = long(tinRing, 2);
const round4 = [['E', 0], ['E', E4], ['N', N4]];
const ribs = (seed) => (g, w, h) => { const r = dice(seed); ground(g, w, h, '#92959b'), rect(g, 0, h * 0.68, w, h * 0.32, '#777a80'); for (let x = 0; x < w; x += 5) rect(g, x, 0, 2, h, `rgba(40,42,48,${0.16 + 0.3 * r()})`), rect(g, x + 2, 0, 1, h, 'rgba(225,228,232,.25)'); for (let k = 0; k < 14; k++) rect(g, w * r(), 0, 3 + 8 * r(), h * (0.1 + 0.35 * r()), 'rgba(60,56,52,.16)'); };
const bill = (back, ink, seed, reel) => (g, w, h) => { ground(g, w, h, back), rect(g, w * 0.08, h * 0.05, w * 0.45, h * 0.09, ink), scrawl(g, w * 0.08, h * 0.2, w * 0.7, h * 0.36, 6, ink, seed); if (reel) { (g.fillStyle = '#efe9e2'), g.beginPath(), g.arc(w * 0.66, h * 0.7, w * 0.22, 0, 7), g.fill(), (g.fillStyle = back); for (let k = 0; k < 6; k++) g.beginPath(), g.arc(w * (0.66 + 0.13 * Math.cos(k * 1.047)), h * 0.7 + w * 0.13 * Math.sin(k * 1.047), w * 0.045, 0, 7), g.fill(); rect(g, 0, h * 0.8, w * 0.62, h * 0.05, '#efe9e2'); } };
const tin = {
  name: 'patision-kodrigktonos hall', at: AT, seed: 20876, levels: 3, gf: 4.4, fh: 4.15, back: 0, first: 9, paint: IRON, ring: tinRing,
  frames: { N: { wall: 1 }, E: { wall: 2 } }, storeys: blind(tinRing, 1, 2),
  plain: [['N', 0, null, -0.8, 4.4, 0, PANEL], ['E', 0, null, -0.8, 4.4, 0, PANEL]], panes: [],
  boxes: [
    ...[['E', 4.1, 11.3], ['N', 6.5, 12]].flatMap(([f, a, z]) => [[f, a, z, 8.85, 8.97, 0, 0.35, 0x5d5a58], [f, a, z, 6.7, 6.82, 0, 0.35, 0x6d3b34], [f, a, a + 0.1, 6.8, 8.9, 0, 0.35, 0x5d5a58], [f, z - 0.1, z, 6.8, 8.9, 0, 0.35, 0x5d5a58]]),
    ...up(16, (k) => [['E', k + 0.3, k + 0.33, -0.4, 3.4, 0, 0.015, 0x86847c]]), ...up(12, (k) => [['N', k + 0.5, k + 0.53, -0.4, 3.4, 0, 0.015, 0x86847c]]),
    ['E', 4.75, 5.2, -0.6, 3.4, 0, 0.1, 0x96948b], ['E', 8.85, 9.2, -0.6, 3.4, 0, 0.1, 0x96948b], ['E', 11.7, 12.8, 0, 2.05, 0, 0.06, 0xb7b5ac], ['E', 11.6, 12.9, 2.05, 2.15, 0, 0.09, 0x807e76],
    ...[[2.9, 4.2], [6.6, 8.4]].flatMap(([a, z]) => [['N', a, z, 0, 2.05, 0, 0.05, 0x9d9b93], ['N', a - 0.1, z + 0.1, 2.05, 2.14, 0, 0.1, 0x7d7b74]]), ['N', 4.75, 5.4, 0, 1.4, 0, 0.35, 0x8f8d86], ['N', 10.2, 12.4, 0.5, 2.3, 0, 0.05, 0x716f69],
    ...up(5, (k) => [['E', 1 + 3.4 * k, 1.3 + 3.4 * k, 3.38, 3.5, 0.5, 0.8, 0xd9d6c6]]),
  ],
  sweeps: [
    { path: round4, col: ASH, profile: [[0, 3.5], [1.3, 3.5], [1.32, 4.45], [0, 4.6]] }, { path: round4, col: RED, profile: [[1.32, 3.92], [1.36, 3.92], [1.36, 4.16], [1.32, 4.16]] },
    { path: round4, col: 0x55565b, profile: [[0, 11.35], [1.15, 11.5], [1.15, 11.72], [0, 11.72]] }, { path: round4, col: ASH, profile: [[0, 11.72], [1.3, 11.72], [1.3, 12.95], [0, 13]] }, { path: round4, col: RED, profile: [[1.3, 12.35], [1.34, 12.35], [1.34, 12.62], [1.3, 12.62]] },
  ],
  rails: [['E', 1, 8.1, -0.1, 0.95, 4, 'bars', 0x2c2b2b]],
  street: [['clear', 'E', 3.4, 4.7, 1.5, 'tree'], ['clear', 'N', -1, 2.6, 1.5, 'tree'], ['orange', 'E', 2.5, 3.6, 0.8], ['orange', 'E', 8.5, 3.6, 0.9]],
  boards: [
    ['E', 0, E4, 4.55, 11.5, 0.03, 'ribsE'], ['N', 0, N4, 4.55, 11.5, 0.03, 'ribsN'], ['E', 4.2, 11.2, 6.82, 8.85, 0.09, 'grille'], ['N', 6.6, 11.9, 6.82, 8.85, 0.09, 'grille'],
    ['E', 0.5, 4.6, 1.9, 3.3, 0.05, 'grille'], ['E', 5.2, 8.8, 0, 3.35, 0.05, 'shutter'], ['E', 9.5, 11, 0.3, 2.3, 0.07, 'tealbill'], ['E', 13.6, 15.2, 0.2, 2.4, 0.07, 'pinkbill'], ['N', 0.6, 2.4, 0.2, 2.4, 0.07, 'redbill'], ['N', 4.78, 5.37, 0.1, 1.3, 0.37, 'box'],
  ],
  pictures: smaller(0.65, {
    ribsE: [560, 240, ribs(5)], ribsN: [440, 240, ribs(11)], grille: [300, 86, (g, w, h) => { ground(g, w, h, '#47474a'); const r = dice(3); for (let y = 3; y < h; y += 13) rect(g, 0, y, w, 6, ['#a3a4a4', '#8d8e90', '#b0b0ae'][Math.floor(3 * r())]); (g.fillStyle = '#5b5654'); for (let k = 0; k <= 6; k++) g.fillRect((w * k) / 6 - 2, 0, 4, h); }],
    shutter: [260, 240, rolled('#4b4a48', 13, null, null, ['#77756f'])], tealbill: [110, 146, bill('#28685c', '#a9c9bd', 3)], pinkbill: [118, 162, bill('#d98bb4', '#9a2f6b', 5)], redbill: [130, 160, bill('#b8442c', '#e8a9a0', 8, true)], box: [50, 100, (g, w, h) => { ground(g, w, h, '#8f8d86'), tags(g, 4, h * 0.1, w - 12, h * 0.8, ['#b0452f', '#2a2c30'], 21, 2, 4); }],
  }),
};

/* North east, behind Berto Lucci: the empty tower in blue glass */
const MARBLE = 0xd9d6cf, Y5 = (k) => 6.3 + 3.45 * k;
const towerRing = [[31, -33.7, 2], [32.8, -33.6, 2], [33.5, -38.4, 2], [38.1, -37.5, 2], [34.9, -20.9, 0], [17.1, -23.5, 1], [19.5, -35.8, 0]], W5 = long(towerRing, 5);
const curtain = (...cols) => (g, w, h) => {
  shade(g, w, h, ...cols), (g.fillStyle = '#c3d0da'); for (let k = 0; k <= 6; k++) g.fillRect((w * k) / 6 - 1.5, 0, 3, h);
  g.fillRect(0, 0, w, 2), g.fillRect(0, h * 0.5 - 1, w, 2), (g.strokeStyle = '#34495f'), (g.lineWidth = 2), g.strokeRect(4, h * 0.5 + 3, w / 6 - 8, h * 0.5 - 6);
};
const tower = {
  name: 'patision-kodrigktonos tower', at: AT, seed: 26949, levels: 7, gf: 6.3, fh: 3.45, back: 0, first: 9, paint: 0xc4c0b6, ring: towerRing,
  frames: { W: { wall: 5 } }, storeys: blind(towerRing, 5), plain: [['W', 0, null, -0.8, 6.3, 0, 0x34373b]], panes: [],
  boxes: [
    ['W', 0, 1.3, -0.8, 27, 0, 0.45, MARBLE], ['W', W5 - 1, W5, -0.8, 27, 0, 0.45, MARBLE], ['W', 1.3, W5 - 1, 6.3, 27, 0, 0.3, 0x55718e],
    ['W', 1.3, W5 - 1, 3.1, 4.7, 0, 0.7, 0xe2e0da], ['W', 1.3, W5 - 1, -0.8, 0.25, 0, 0.6, 0xcfc9bd], ['W', 5, 6.8, 0.25, 3.1, 0, 0.5, 0xcac5ba],
  ],
  boards: [
    ...up(6, (k) => [['W', 1.32, W5 - 1.02, Y5(k), Y5(k + 1), 0.33, k % 2 ? 'cloud' : 'glass']]), ['W', 1.32, W5 - 1.02, 4.75, 6.25, 0.05, 'ribbon'],
    ['W', 1.4, 4.95, 0.27, 3.08, 0.06, 'wine'], ['W', 6.85, W5 - 1.05, 0.27, 3.08, 0.06, 'silver'], ['W', 5.05, 6.75, 0.5, 2.7, 0.53, 'bills'], ['W', 0.1, 1.2, 0.4, 2.9, 0.48, 'scribble'],
    ['W', 3.6, 6.6, 3.2, 4.6, 0.73, 'let'], ['W', 7.4, 11.4, 3.5, 4.3, 0.73, 'words'],
  ],
  street: [['clear', 'W', 1.5, 1.8, 1.5, 'tree'], ['clear', 'W', 11, 1.7, 1.5, 'tree']],
  pictures: {
    glass: [300, 100, curtain('#3f6690', '#6f97bd', '#9dbbd3', '#5b84ab')], cloud: [300, 100, curtain('#527ba4', '#a9c3d6', '#6c93b8', '#476e98')],
    ribbon: [260, 38, (g, w, h) => { shade(g, w, h, '#24282d', '#3a4149', '#1d2024'), (g.fillStyle = '#101215'); for (let k = 0; k <= 6; k++) g.fillRect((w * k) / 6 - 2, 0, 4, h); }],
    wine: [220, 174, rolled('#777a7c', 71, '#7a2f45', '#8d3a52')], silver: [290, 174, rolled('#8f9294', 83, '#c3c5c6', '#232528', ['#d2622c', '#1f2124'])],
    bills: [110, 142, (g, w, h) => { ground(g, w, h, '#b9b3a6'); const r = dice(29); for (let y = 0; y < 4; y++) for (let x = 0; x < 3; x++) rect(g, 3 + (x * w) / 3, 3 + (y * h) / 4, w / 3 - 5, h / 4 - 5, ['#e3cf35', '#8c2434', '#c6478e', '#7a68b5', '#4c86b8', '#d9d5ca'][Math.floor(6 * r())]), scrawl(g, 7 + (x * w) / 3, 8 + (y * h) / 4, w / 3 - 14, h / 6, 3, '#2a2628', 90 + 3 * y + x); }],
    scribble: [70, 160, (g, w, h) => { ground(g, w, h, '#d9d6cf'), tags(g, 5, h * 0.05, w - 14, h * 0.4, ['#22242a'], 45, 2, 3), rect(g, 8, h * 0.52, w - 16, h * 0.2, '#a5392c'), tags(g, 5, h * 0.74, w - 14, h * 0.25, ['#b0452f'], 47, 2, 3); }],
    let: [330, 154, (g, w, h) => { ground(g, w, h, '#ecebe6'), rect(g, w * 0.08, h * 0.1, w * 0.56, h * 0.46, '#e0745a'), rect(g, w * 0.66, h * 0.3, w * 0.28, h * 0.32, '#2f9a78'), says(g, 'ΔΙΑΤΙΘΕΤΑΙ', w * 0.36, h * 0.34, w * 0.5, 'plain', 30, '#ffffff'), scrawl(g, w * 0.69, h * 0.34, w * 0.22, h * 0.24, 2, '#e6f2ec', 6), says(g, 'PRODEA', w * 0.5, h * 0.8, w * 0.4, 'plain', 22, '#3f8a78'); }],
    words: [240, 48, (g, w, h) => { ground(g, w, h, '#e2e0da'), tags(g, 6, 2, w - 20, h - 6, ['#24262a'], 52, 7, 2.5); }],
  },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_17': { 22488: stef, 26949: tower }, '17_18': { 14964: berto, 4929: bear, 20876: tin } };
