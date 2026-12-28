// Πατησίων with Δεριγνύ, measured on panoramas of 2022 and 2023 (Mapillary 781960502925287, 106908619103469, 232492339558360, 257596813532920, 797970432046973, 688708026350998, 501737365432162) that tools/fronts-flat.py
// straightened. See src/world/portrait.js for what the numbers are. The places that come with these photos are up to 6 m off: they were found again from the corners of the houses.
import { BIG, CAFE, CLOTHES, DOOR, OFFICE, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [-244, -2126];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const blind = (ring, ...walls) => Object.fromEntries(walls.map((i) => { const [a, b] = [ring[i], ring[(i + 1) % ring.length]]; return [i, [[Math.hypot(a[0] - b[0], a[1] - b[1]), 'blind']]]; }));
const storeys = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();

/** Windows side by side in one frame; how far the roller shutter is down, and its colour. */
const sash = (frame, shut, bars = 1, slat = '#c9c5ba') => (g, w, h) => {
  ground(g, w, h, frame); const a = w * 0.07, b = h * 0.05, f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#525e68'), f.addColorStop(0.5, '#272d33'), f.addColorStop(1, '#414b53');
  (g.fillStyle = f), g.fillRect(a, b, w - 2 * a, h - 2 * b), (g.fillStyle = frame); for (let k = 1; k <= bars; k++) g.fillRect(a + ((w - 2 * a) * k) / (bars + 1) - 2, b, 4, h - 2 * b);
  if (shut) { (g.fillStyle = slat), g.fillRect(a, b, w - 2 * a, (h - 2 * b) * shut), (g.fillStyle = 'rgba(50,46,40,.3)'); for (let y = b; y < b + (h - 2 * b) * shut; y += 5) g.fillRect(a, y, w - 2 * a, 1.5); }
};
const slats = (g, w, h, step = 8) => { (g.fillStyle = 'rgba(0,0,0,.3)'); for (let y = 0; y < h; y += step) g.fillRect(0, y, w, 2); };
/** A sprayed piece of fat letters that say nothing. */
function piece(g, x, y, wide, high, fill, line, seed) {
  const r = dice(seed), n = Math.max(3, Math.round(wide / high / 0.62)), d = wide / n, forms = [[[0.1, 1], [0.35, 0], [0.55, 0.55], [0.95, 0.05]], [[0.85, 0.1], [0.2, 0.05], [0.12, 0.95], [0.9, 0.9], [0.8, 0.5]], [[0.15, 0], [0.2, 1], [0.85, 0.6], [0.35, 0.42]], [[0.05, 0.12], [0.95, 0], [0.5, 0.1], [0.45, 1]], [[0.9, 0.05], [0.25, 0.3], [0.85, 0.68], [0.1, 1]], [[0.1, 0.05], [0.15, 0.95], [0.12, 0.5], [0.85, 0.5], [0.8, 0.02], [0.92, 1]]];
  const cut = Array.from({ length: n }, () => [forms[Math.floor(r() * 6)], 0.2 * r() - 0.1, 0.24 * r() - 0.05, 0.9 + 0.35 * r()]); g.lineJoin = 'round', g.lineCap = 'square';
  const all = (dx, dy) => cut.forEach(([f, a, s, m], k) => { g.beginPath(); f.forEach(([u, v], q) => g[q ? 'lineTo' : 'moveTo'](x + d * (k + 0.1 + (u * 0.8 + s * (1 - v)) * m) + dx, y + high * (0.12 + a + v * 0.74) + dy)); g.stroke(); });
  (g.strokeStyle = line), (g.lineWidth = high * 0.36), all(0, 0), all(high * 0.07, high * 0.07), (g.strokeStyle = fill), (g.lineWidth = high * 0.21), all(0, 0), (g.strokeStyle = 'rgba(255,255,255,.35)'), (g.lineWidth = high * 0.03), all(-high * 0.05, -high * 0.05);
}
/** Thin tags. */
function tags(g, w, h, inks, seed, n, thick = 3) {
  const r = dice(seed); g.lineCap = g.lineJoin = 'round';
  for (let k = 0; k < n; k++) { let x = (w * (k + 0.2 * r())) / n, y = h * (0.35 + 0.35 * r()); g.strokeStyle = inks[k % inks.length], g.lineWidth = thick * (0.7 + 0.6 * r()), g.beginPath(), g.moveTo(x, y); for (let q = 0; q < 6; q++) { const X = x + (w / n) * 0.2 * r(), Y = h * (0.2 + 0.6 * r()); g.quadraticCurveTo(x + 9, Y, X, (y + Y) / 2), (x = X), (y = Y); } g.stroke(); }
}

/* North west: «Το σπιτικό» and Modelo under the round balconies */
const TAUPE = 0xb3a08b, RIM = 0xc9bba7, CREAM = 0xd9ccb2, IRON = 0x4a4540, GF = 4.9, FH = 3.5;
const roundRing = [[-25.2, -32.4, 0], [-10.8, -29.8, 1], [-14.16, -11.96, 1], [-15.16, -10.42, 1], [-16.96, -10.05, 1], [-28.9, -12.3, 0]];
const homely = (g, x, y, k, a = '#4a4038', b = a) => { says(g, 'το', x - 92 * k, y - 4 * k, 40 * k, 'comic', 30 * k, a), says(g, 'σπιτικό', x + 22 * k, y, 190 * k, 'comic', 56 * k, b); };
const Y1 = (k) => GF + FH * k, round = [['S', 8.6], ['S'], ['C2'], ['C1'], ['E', 8]];
const along = (y, high, o, layer, col) => [['S', 8.6, 12.13 + 0.2 * o, y, high, o, layer, col], ['C2', -0.2 * o, 1.84 + 0.41 * o, y, high, o, layer, col], ['C1', -0.41 * o, 1.84 + 0.2 * o, y, high, o, layer, col], ['E', -0.2 * o, 8, y, high, o, layer, col]];
const cafe = {
  name: 'patision-derigny spitiko', at: AT, seed: 9825, levels: 6, gf: GF, fh: FH, back: 1, first: 9, paint: TAUPE, ring: roundRing,
  frames: { E: { wall: 1 }, C1: { wall: 2 }, C2: { wall: 3 }, S: { wall: 4 } }, storeys: blind(roundRing, 1, 2, 3, 4),
  plain: [['E', 0, 8.2, -0.8, GF, 0, CREAM], ['E', 8.2, null, -0.8, GF, 0, 0xb9b5ab], ['C1', 0, null, -0.8, GF, 0, CREAM], ['C2', 0, null, -0.8, GF, 0, CREAM], ['S', 0, 5.6, -0.8, GF, 0, 0xb3a793], ['S', 5.6, null, -0.8, GF, 0, CREAM]],
  panes: [['E', 0.5, 4.3, 0, 3.1, 0.04, BIG, CAFE, 2], ['E', 4.8, 7.8, 0, 3.1, 0.04, BIG, CAFE, 1], ['E', 8.7, 11.4, 0, 3.2, 0.04, BIG, CLOTHES, 1], ['E', 12.7, 16.1, 0, 3.2, 0.04, BIG, CLOTHES, 1], ['S', 8.4, 11.3, 0.1, 3, 0.04, BIG, CAFE, 1], ['S', 3.6, 4.9, 0, 2.7, 0.04, DOOR]],
  boxes: [
    // the bar on the pavement side of the café, and the grey stone round the clothes shop
    ['E', 5.9, 7.7, 0, 1.12, 0.06, 0.5, 0x8d4a22], ['E', 5.85, 7.75, 1.12, 1.18, 0.05, 0.56, 0xd9d4c8], ['E', 8.25, 8.65, -0.6, 4.4, 0, 0.12, 0xcac7bd], ['E', 11.45, 12.65, -0.6, 4.4, 0, 0.12, 0xcac7bd], ['E', 16.15, 18.1, -0.6, 4.4, 0, 0.12, 0xcac7bd], ['E', 8.25, 18.1, 3.25, 4.4, 0, 0.14, 0xb1ada2],
    ['E', 4.35, 4.75, -0.6, 3.2, 0, 0.12, 0xc9b592], ['E', 7.85, 8.2, -0.6, 3.2, 0, 0.12, 0xe4dfd2], ['S', 11.35, 12.1, -0.6, 3.1, 0, 0.1, 0xcbbd9f],
    ['S', 7.2, 8.3, 0.1, 3, 0, 0.1, 0x2f7d63], ['S', 6, 7.05, 1.4, 2.7, 0, 0.05, 0x59655f], ['S', 0.8, 2.5, 1.2, 3.1, 0, 0.05, 0x5b4a2c], ['S', 1, 1.6, 1.25, 3.05, 0.05, 0.08, 0xc59a34], ['S', 1.7, 2.3, 1.25, 3.05, 0.05, 0.08, 0xc59a34],
    ...[4.9, 6].map((u) => ['S', u, u + 0.95, 3.1, 4.25, 0.1, 0.5, 0xd3cfc4]),
    // the small balconies at both ends and the ledge of the first floor
    ...storeys(4, (k) => [['E', 14.2, 17.7, Y1(k) - 0.15, Y1(k) + 0.12, 0, k ? 1.05 : 0.7, RIM], ['S', 2.4, 6.2, Y1(k) - 0.15, Y1(k) + 0.12, 0, k ? 1.05 : 0.6, RIM]]),
    // the beams of the pergola on the roof
    ...storeys(11, (k) => [['E', 0.6 + k * 1.45, 0.8 + k * 1.45, 21.3, 21.5, -2.2, -0.25, 0xc6906f]]), ['E', 0.4, 15.5, 21.5, 21.62, -0.5, -0.35, 0xe8ddc9], ...storeys(6, (k) => [['E', 0.5 + k * 2.9, 0.68 + k * 2.9, 18.9, 21.4, -0.5, -0.32, 0xe0d5c0]]),
  ],
  cloths: [['E', -0.6, 4.7, 4.5, 1.55, 1.05, 0xe0d2b4], ['E', 4.9, 7.9, 4.4, 0.5, 0.25, 0xd8caac], ['S', 7.2, 12, 4.45, 0.7, 0.4, 0xe0d2b4], ['E', 8.4, 13.6, Y1(1) - 0.35, 1.2, 1.3, 0xcfc4b0], ['E', 14, 17.8, Y1(1) - 0.35, 1.1, 0.9, 0xcfc4b0]],
  rails: storeys(4, (k) => [...along(Y1(k) + 0.12, 0.85, k ? 1.16 : 0.42, 'ornate', IRON), ['E', 14.25, 17.65, Y1(k) + 0.12, 0.85, k ? 1 : 0.65, 'ornate', IRON], ['S', 2.45, 6.15, Y1(k) + 0.12, 0.85, k ? 1 : 0.55, 'ornate', IRON]]),
  sweeps: [...storeys(4, (k) => { const o = k ? 1.25 : 0.5; return [{ path: round, col: RIM, profile: [[0, Y1(k) - 0.22], [o - 0.1, Y1(k) - 0.18], [o, Y1(k) - 0.05], [o, Y1(k) + 0.12], [0, Y1(k) + 0.14]] }]; }),
    { path: [['S', 0], ['S'], ['C2'], ['C1'], ['E', null]], col: RIM, profile: [[0, 18.45], [0.6, 18.6], [0.75, 18.75], [0.75, 18.95], [0.1, 18.98], [0.1, 19.75], [-0.1, 19.75]] }],
  boards: [...storeys(4, (k) => [['E', 1.3], ['E', 5.4], ['C1', 0.92, 0.65], ['S', 9.9]].map(([f, u, half = 0.95], n) => [f, u - half, u + half, Y1(k) + 0.14, Y1(k) + 2.6, 0.04, (n + k) % 3 ? 'shut' : 'door', (n + k) % 3 ? 0 : 0.4])),
    ...storeys(4, (k) => [['E', 9, 12, Y1(k) + 1, Y1(k) + 2.6, 0.04, k === 3 ? 'wide' : 'white'], ['E', 15.1, 16.8, Y1(k) + 0.14, Y1(k) + 2.6, 0.04, 'door', k === 1 ? 0.4 : 0], ['S', 6.8, 8.1, Y1(k) + 1, Y1(k) + 2.6, 0.04, 'white'], ['S', 3.4, 5.2, Y1(k) + 0.14, Y1(k) + 2.6, 0.04, k % 2 ? 'door' : 'shut'], ['S', 0.5, 1.8, Y1(k) + 1, Y1(k) + 2.6, 0.04, 'white']]),
    ['E', -0.58, 4.68, 2.95, 3.55, 1.6, 'awning', 0.2], ['E', 4.9, 7.9, 3.3, 4, 0.07, 'fascia', 0.6], ['C1', 0.15, 1.7, 3.4, 4.05, 0.12, 'neon', 0.9], ['C2', 0.15, 1.7, 3.4, 4.05, 0.12, 'neon', 0.9], ['S', 8.9, 11.2, 3.1, 3.72, 0.06, 'neon', 0.8], ['E', 11.6, 14.6, 3.45, 4.2, 0.17, 'modelo', 0.3], ['S', 5, 5.95, 0, 3, 0.03, 'tags'], ['S', 2.6, 3.5, 0, 3, 0.03, 'tags2']],
  pictures: { shut: [80, 104, sash('#e6e2d8', 0.92, 1, '#dddad0')], door: [80, 104, sash('#e6e2d8', 0.15, 1)], white: [84, 80, sash('#e6e2d8', 0.6, 1, '#d6d3c8')], wide: [120, 64, sash('#6b5342', 0.7, 2, '#8d7660')],
    awning: [560, 64, (g, w, h) => { ground(g, w, h, '#e0d2b4'), (g.strokeStyle = '#5a4d40'), (g.lineWidth = 2.5), g.beginPath(), g.roundRect(w * 0.26, 4, w * 0.48, h - 8, 9), g.stroke(), homely(g, w * 0.5, h * 0.48, 0.92); }],
    fascia: [330, 77, (g, w, h) => { ground(g, w, h, '#75654f'), homely(g, w * 0.52, h * 0.48, 1, '#efe6d2'); }],
    neon: [230, 92, (g, w, h) => { ground(g, w, h, '#3a3433'), (g.fillStyle = '#1d1a1b'), g.fillRect(0, h * 0.6, w, h * 0.4), homely(g, w * 0.5, h * 0.3, 0.72, '#e23b32'), says(g, 'π', w * 0.42, h * 0.3, 30, 'comic', 42, '#3fbf6a'), says(g, 'ΖΥΜΑΡΙΚΑ', w * 0.5, h * 0.81, w * 0.8, 'tight', 27, '#ff3a2c'); }],
    modelo: plate(300, 75, '#b1ada2', [['modelo', 0.5, 'round', 56, '#5d5a55']]), tags: [96, 300, (g, w, h) => { ground(g, w, h, '#cfc8b8'), tags(g, w, h * 0.6, ['#2a2829', '#4c4a49'], 13, 2, 4), g.save(), g.translate(0, h * 0.35), tags(g, w, h * 0.6, ['#2a2829'], 29, 2, 4), g.restore(); }],
    tags2: [96, 300, (g, w, h) => { ground(g, w, h, '#a99c86'), g.save(), g.translate(0, h * 0.4), tags(g, w, h * 0.5, ['#24344f', '#2a2829'], 57, 2, 4), g.restore(); }] },
  glows: [['E', 2.4, 1.6, 3.2, 2.5, 1.8, 1], ['E', 6.4, 1.4, 3, 2.5, 1.8, 1], ['E', 14, 1.3, 3, 1.9, 1.9, 1.9], ['S', 10, 1.4, 2.8, 2.5, 1.8, 1]],
};

/* South west: the pale block of flats over shut shops */
const PALE = 0xd3d5d4, SLAB = 0xe2e2de, BAND = 0xb7b5ac, LOW = 4.5, STEP = 2.95, Y2 = (k) => LOW + STEP * k;
const greyRing = [[-30.4, -1.7, 1], [-16.6, 0.7, 1], [-22, 25.9, 2], [-31.8, 24.3, 2], [-30.4, 16.7, 2], [-31.7, 16.4, 2], [-30.2, 8, 2], [-32.1, 7.7, 0]];
const grey = {
  name: 'patision-derigny flats', at: AT, seed: 6734, levels: 6, gf: LOW, fh: STEP, back: 0, first: 9, paint: PALE, ring: greyRing,
  frames: { N: { wall: 0 }, E: { wall: 1 }, S: { wall: 2 } }, storeys: blind(greyRing, 0, 1, 2),
  plain: [['N', 0, null, -0.8, LOW, 0, 0x8d8a83], ['E', 0, null, -0.8, LOW, 0, 0x8d8a83], ['S', 0, null, -0.8, LOW, 0, PALE]],
  panes: [['E', 11.6, 13.3, 0, 2.7, 0.04, DOOR], ['E', 1.2, 4.4, 0.1, 2.8, 0.04, SHOP, SMALL, 2], ['E', 5, 8.6, 0.1, 2.8, 0.04, SHOP, SMALL, 2]],
  boxes: [
    ['E', 14.2, 25.79, 2.8, 4.3, 0, 0.3, BAND], ['N', 0, 14, 2.8, 4.3, 0, 0.3, BAND], ['E', 14.2, 25.79, 2.75, 2.95, 0.3, 0.42, 0xd5d3cb], ['N', 0, 14, 2.75, 2.95, 0.3, 0.42, 0xd5d3cb],
    ...[[0, 0.9], [8.9, 11.2], [13.6, 14.6], [25.1, 25.79]].map(([a, z]) => ['E', a, z, -0.6, 4.3, 0, 0.2, 0xaaa79f]), ...[[0, 0.9], [6.1, 6.7], [13.2, 14]].map(([a, z]) => ['N', a, z, -0.6, 2.8, 0, 0.2, 0xaaa79f]),
    ...storeys(5, (k) => [
      ['E', 1.2, 5.2, Y2(k) - 0.1, Y2(k) + 0.12, 0, k ? 1.05 : 0.5, SLAB], ['E', 9.2, 17, Y2(k) - 0.1, Y2(k) + 0.12, 0, k ? 1.05 : 0.5, SLAB], ['E', 20.9, 24.8, Y2(k) - 0.1, Y2(k) + 0.12, 0, k ? 1.05 : 0.5, SLAB], ['N', 1.7, 10.4, Y2(k) - 0.1, Y2(k) + 0.12, 0, k ? 1.05 : 0.5, SLAB],
      // the vents beside the corner
      ...[0, 1, 2, 3, 4].map((n) => ['N', 0.45, 1.2, Y2(k) + 1.2 + 0.24 * n, Y2(k) + 1.31 + 0.24 * n, 0, 0.02, 0x1f2021]),
      ...[7, 18.9].map((u) => ['E', u - 1.05, u + 1.05, Y2(k) + 0.82, Y2(k) + 0.9, 0, 0.12, SLAB]),
    ]),
    ['E', 2, 9, 19.95, 20.05, -4, -0.3, 0x2c3440], ['E', 9.6, 15, 19.3, 21, -3, -2.8, 0xd8d8d2],
  ],
  // the roof edge and the slab over the pavement
  sweeps: [{ path: [['S', 0], ['S'], ['E'], ['N', null]], col: SLAB, profile: [[0, 4.24], [1.15, 4.3], [1.15, 4.56], [0, 4.6]] }, { path: [['S', 0], ['S'], ['E'], ['N', null]], col: SLAB, profile: [[0, 19], [0.9, 19.06], [0.9, 19.3], [0, 19.34]] }],
  rails: [...storeys(5, (k) => { const o = k ? 1 : 0.46, y = Y2(k) + 0.12; return [['E', 1.2, 5.2, y, 0.95, o, 'bars', 0x35373a], ['E', 9.2, 17, y, 0.95, o, 'bars', 0x35373a], ['E', 20.9, 24.8, y, 0.95, o, 'bars', 0x35373a], ['N', 1.7, 10.4, y, 0.95, o, 'bars', 0x35373a]]; }), ['E', 0, 25.7, 19.32, 0.95, 0.7, 'bars', 0x4a4c50], ['N', 0, 14, 19.32, 0.95, 0.7, 'bars', 0x4a4c50]],
  cloths: [['E', 0.4, 9, 3.95, 0.7, 0.75, 0xa89c8c], ['E', 1.3, 5.1, Y2(1) - 0.15, 0.5, 1.6, 0xc9bca9, 0.7], ['E', 9.3, 13, Y2(1) - 0.15, 0.5, 1.6, 0xcfc3b2, 0.7], ['E', 9.3, 13, Y2(2) - 0.15, 1.1, 0.5, 0x3f7396], ['E', 9.3, 16.9, Y2(4) - 0.15, 0.3, 1.4, 0xc7c3bb, 0.95], ['E', 1.3, 5.1, Y2(4) - 0.15, 0.6, 1.3, 0x2f86a8, 0.8], ['E', 13.2, 16.9, Y2(1) - 0.15, 0.7, 0.35, 0xd6cfc2], ['E', 21, 24.7, Y2(1) - 0.15, 0.7, 0.35, 0xd6cfc2]],
  boards: [...storeys(5, (k) => [...[2.4, 4.2, 10.9, 14.9, 22.6].map((u, n) => ['E', u - 0.75, u + 0.75, Y2(k) + 0.13, Y2(k) + 2.3, 0.04, (n * 2 + k) % 3 ? 'door' : 'closed', (n + 2 * k) % 4 ? 0 : 0.45]), ...[3.7, 8.2].map((u, n) => ['N', u - 0.75, u + 0.75, Y2(k) + 0.13, Y2(k) + 2.3, 0.04, (n + k) % 2 ? 'door' : 'closed', (n + k) % 3 ? 0 : 0.45]),
      ...[['E', 7], ['E', 18.9], ['N', 11.9]].map(([f, u], n) => [f, u - 0.95, u + 0.95, Y2(k) + 0.9, Y2(k) + 2.25, 0.04, (n + k) % 2 ? 'brown' : 'window'])]),
    ['E', 14.5, 25.7, 2.97, 4.22, 0.33, 'sprayed'], ['N', 0.3, 6.5, 2.97, 4.22, 0.33, 'faint'], ['E', 14.65, 19.6, -0.3, 2.72, 0.05, 'shutters'], ['E', 20.1, 25.05, -0.3, 2.72, 0.05, 'shutters2'], ['N', 0.95, 6.05, -0.3, 2.72, 0.05, 'shutters2'], ['N', 6.75, 13.15, -0.3, 2.72, 0.05, 'shutters'], ['N', 0.02, 0.88, 0, 2.6, 0.22, 'posters'], ['E', 24.96, 25.77, 0, 2.6, 0.22, 'posters']],
  pictures: { door: [74, 108, sash('#e8e8e4', 0)], closed: [74, 108, sash('#e8e8e4', 0.85, 1, '#8a6a55')], brown: [92, 66, sash('#e8e8e4', 0.95, 1, '#97705c')], window: [92, 66, sash('#e8e8e4', 0.2, 1)],
    sprayed: [690, 78, (g, w, h) => { ground(g, w, h, '#a9a79c'), piece(g, 16, 22, 165, 40, '#e6e6e2', '#5b5c5a', 5), piece(g, 214, 12, 200, 54, '#b27a3c', '#2f2519', 17), piece(g, 440, 10, 226, 56, '#a9b45e', '#2e3a1c', 31); }],
    faint: [310, 62, (g, w, h) => { ground(g, w, h, '#a5a399'), tags(g, w, h, ['#77766e', '#6d7a5a'], 71, 5, 3); }],
    shutters: [330, 200, (g, w, h) => { ground(g, w, h, '#565452'), piece(g, 24, 74, 270, 92, '#85847f', '#38383a', 91), slats(g, w, h), (g.fillStyle = '#3a3937'), g.fillRect(w / 2 - 6, 0, 12, h); }],
    shutters2: [330, 200, (g, w, h) => { ground(g, w, h, '#57504a'), piece(g, 174, 60, 143, 113, '#94793f', '#332b28', 43), tags(g, w * 0.5, h, ['#8272a0', '#c9c4ba', '#4f7a97'], 23, 3, 6), slats(g, w, h), (g.fillStyle = '#3a3937'), g.fillRect(w / 2 - 6, 0, 12, h); }],
    posters: [80, 240, (g, w, h) => { ground(g, w, h, '#a19d94'); const r = dice(37), ink = ['#e9e7e1', '#c74b43', '#6e8fb0', '#e2c55a', '#d9d5cb', '#4d4a49']; for (let k = 0; k < 26; k++) (g.fillStyle = ink[k % 6]), g.fillRect(w * r() - 8, h * r(), 14 + 18 * r(), 12 + 26 * r()); tags(g, w, h, ['#26262a'], 8, 2, 3); }] },
};

/* South east: Italy Outlet and Francy's */
const DUN = 0xa99c8c, EDGE = 0xcbc0af, MEZZ = 8.2, FLAT = 3.4, Y3 = (k) => MEZZ + FLAT * k;
const italyRing = [[8.3, 21.1, 1], [11.1, 4.9, 1], [28, 9.2, 0], [26.5, 17.3, 2], [22.9, 16.7, 2], [21.7, 23.5, 0]];
const flag = (g, x, y, w, h) => ['#1f8a4c', '#ffffff', '#cc2f2f'].forEach((c, k) => { (g.fillStyle = c), g.fillRect(x + (k * w) / 3, y, w / 3 + 0.5, h); });
const italy = (n) => (g, w, h) => {
  ground(g, w, h, '#f3f2ee'); const d = w / n;
  for (let k = 0; k < n; k++) { flag(g, d * k + 10, h * 0.22, 20, h * 0.34), says(g, 'ITALY', d * (k + 0.3), h * 0.4, d * 0.32, 'plain', h * 0.5, '#23804a', 900), says(g, 'OUTLET', d * (k + 0.68), h * 0.4, d * 0.4, 'plain', h * 0.5, '#c22f30', 900), says(g, k % 2 ? 'ΕΠΩΝΥΜΑ ΡΟΥΧΑ - ΑΝΔΡΙΚΑ - ΓΥΝΑΙΚΕΙΑ' : 'BRAND CLOTHES - MEN & WOMEN', d * (k + 0.5), h * 0.79, d * 0.72, 'plain', h * 0.15, '#3a3a3c'); (g.fillStyle = k % 2 ? '#c22f30' : '#23804a'), g.fillRect(d * k, k % 2 ? h - 5 : 0, d, 5), (g.fillStyle = k % 2 ? '#23804a' : '#c22f30'), g.fillRect(d * k, k % 2 ? 0 : h - 5, d, 5); }
};
const price = (g, x, y, size) => { says(g, '2', x - size * 0.6, y, size, 'plain', size * 1.25, '#f6f6f4', 900), says(g, '.99', x + size * 0.36, y + size * 0.14, size * 1.4, 'plain', size * 0.86, '#f6f6f4', 900), says(g, '€', x + size * 1.18, y + size * 0.28, size * 0.5, 'plain', size * 0.5, '#f6f6f4', 900); };
const upper = (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#59646a'), f.addColorStop(0.6, '#2c3236'), f.addColorStop(1, '#454e52'), (g.fillStyle = f), g.fillRect(0, 0, w, h); says(g, 'ΑΝΔΡΙΚΑ - ΓΥΝΑΙΚΕΙΑ', w / 2, h * 0.14, w * 0.7, 'plain', h * 0.11, '#e8e8e6'), says(g, 'ΕΠΩΝΥΜΑ ΡΟΥΧΑ', w / 2, h * 0.28, w * 0.7, 'plain', h * 0.12, '#e8e8e6'), price(g, w * 0.46, h * 0.64, h * 0.42), (g.fillStyle = '#b9b6ae'), g.fillRect(0, 0, 4, h), g.fillRect(w - 4, 0, 4, h), g.fillRect(0, 0, w, 4); };
const sale = (g, x, y, w, h) => { (g.fillStyle = '#f1e02c'), g.fillRect(x, y, w, h), says(g, 'ΕΚΠΤΩΣΕΙΣ', x + w / 2, y + h * 0.08, w * 0.9, 'tight', h * 0.12, '#1a1a1a'), says(g, '2', x + w * 0.24, y + h * 0.4, w * 0.4, 'plain', h * 0.42, '#1a1a1a', 900), says(g, 'ΟΛΑ', x + w * 0.68, y + h * 0.3, w * 0.5, 'tight', h * 0.2, '#1a1a1a'), says(g, '.99€', x + w * 0.68, y + h * 0.5, w * 0.5, 'plain', h * 0.17, '#1a1a1a', 900), says(g, '1ος ΟΡΟΦΟΣ', x + w / 2, y + h * 0.86, w * 0.9, 'tight', h * 0.13, '#1a1a1a'); };
const shopfront = (g, w, h) => {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#4b5655'), f.addColorStop(0.24, '#2a2f30'), f.addColorStop(1, '#141516'), (g.fillStyle = f), g.fillRect(0, 0, w, h); const r = dice(77);
  (g.fillStyle = '#0c0d0e'), g.fillRect(0, h * 0.22, w, h * 0.26); price(g, w * 0.17, h * 0.34, h * 0.17), says(g, 'ΑΝΔΡΙΚΑ - ΓΥΝΑΙΚΕΙΑ', w * 0.7, h * 0.3, w * 0.42, 'plain', h * 0.045, '#f0f0ee'), says(g, 'ΕΠΩΝΥΜΑ ΡΟΥΧΑ', w * 0.7, h * 0.37, w * 0.42, 'plain', h * 0.055, '#f0f0ee');
  for (let k = 0; k < 24; k++) (g.fillStyle = ['#b9a58e', '#7c3a36', '#3a4a66', '#c9c7c0', '#51604d'][k % 5]), g.fillRect(w * (0.28 + 0.42 * r()), h * (0.56 + 0.1 * r()), 8, h * (0.12 + 0.1 * r()));
  sale(g, w * 0.02, h * 0.54, w * 0.25, h * 0.4), sale(g, w * 0.72, h * 0.54, w * 0.25, h * 0.33), (g.fillStyle = '#2d3031'), g.fillRect(0, 0, 5, h), g.fillRect(w - 5, 0, 5, h), g.fillRect(w * 0.48, h * 0.48, 4, h);
};
const down = (g, w, h) => { ground(g, w, h, '#f0efeb'), flag(g, w * 0.22, 8, w * 0.56, 24), flag(g, w * 0.22, h - 30, w * 0.56, 24); [...'ITALY OUTLET'].forEach((c, k) => says(g, c, w / 2, h * (0.13 + k * 0.069), w, 'plain', 22, k < 5 ? '#23804a' : '#b52e30', 900)); };
const francys = (g, w, h) => {
  ground(g, w, h, '#c9a673'), (g.fillStyle = '#f0ece2'), g.beginPath(), g.arc(w * 0.17, h * 0.5, h * 0.42, 0, 7), g.fill(), (g.strokeStyle = '#2b2622'), (g.lineWidth = 3), g.beginPath(), g.arc(w * 0.17, h * 0.5, h * 0.38, 0, 7), g.stroke();
  g.lineWidth = 2; for (const s of [-1, 1]) g.beginPath(), g.moveTo(w * 0.17 + s * h * 0.05, h * 0.16), g.bezierCurveTo(w * 0.17 + s * h * 0.34, h * 0.3, w * 0.17 + s * h * 0.02, h * 0.55, w * 0.17 + s * h * 0.26, h * 0.82), g.stroke();
  says(g, 'Francy’s', w * 0.63, h * 0.46, w * 0.6, 'lady', h * 0.62, '#2a2320');
};
const outlet = {
  name: 'patision-derigny outlet', at: AT, seed: 3741, levels: 5, gf: MEZZ, fh: FLAT, back: 0, first: 9, paint: DUN, ring: italyRing,
  frames: { W: { wall: 0 }, N: { wall: 1 } }, storeys: { 0: [[1, 'blind', { tint: 0xc4b49e }], [13.6, 'blind', { tint: 0x968b7e }], [16.44, 'blind']], 1: [[12.4, 'blind', { tint: 0xa3978a }], [17.44, 'blind', { tint: 0xc4b49e }]] },
  plain: [['W', 0, null, -0.8, MEZZ, 0, 0x8b8780], ['N', 0, null, -0.8, MEZZ, 0, 0x8b8780]],
  panes: [['W', 6.6, 9.5, 0, 3.4, 0.04, DOOR], ['W', 10.7, 16.1, 0.1, 2.9, 0.04, BIG, SMALL, 2], ['N', 4, 7.6, 0.1, 4.2, 0.04, BIG, CLOTHES, 1], ['N', 8.8, 12.6, 0.1, 4.2, 0.04, BIG, CLOTHES, 1]],
  boxes: [
    ['W', 0, 10.1, 4.35, 5.6, 0, 0.55, 0xf0efeb], ['W', 10.15, 16.44, 4.3, 5.35, 0, 0.5, 0xf0efeb], ['N', 3.7, 17.44, 4.35, 5.6, 0, 0.5, 0xf0efeb],
    ...[[0.02, 0.95], [5.35, 6.25]].map(([a, z]) => ['W', a, z, -0.6, 4.35, 0, 0.2, 0xf0efeb]), ['W', 9.75, 10.3, -0.6, 4.35, 0, 0.18, 0xc3c0b8], ['W', 16.1, 16.44, -0.6, 4.35, 0, 0.18, 0xc3c0b8], ['W', 10.3, 16.1, 3.05, 4.3, 0, 0.16, 0xc9a673], ...[[3.6, 4], [7.65, 8.75], [12.65, 13.5], [16.6, 17.42]].map(([a, z]) => ['N', a, z, -0.6, 4.35, 0, 0.2, 0xf0efeb]),
    ...[4.1, 5.3, 6.5].flatMap((u) => [5.75, 6.75].map((y) => ['N', u, u + 1, y, y + 0.85, 0.05, 0.45, 0xdcdad2])),
    ['W', 0, 16.44, 7.65, MEZZ, 0, 0.35, EDGE], ['N', 0, 17.44, 7.65, MEZZ, 0, 0.35, EDGE],
    ...storeys(4, (k) => [['W', 1, 13.6, Y3(k) + 0.1, Y3(k) + 0.42, 0, 1.35, EDGE], ['W', 1, 13.6, Y3(k) + 0.42, Y3(k) + 1.3, 1.27, 1.33, 0x7f878b], ['W', 1, 1.12, Y3(k) + 0.42, Y3(k) + 1.3, 0, 1.3, 0x7f878b], ['W', 13.48, 13.6, Y3(k) + 0.42, Y3(k) + 1.3, 0, 1.3, 0x7f878b], ['N', 0.6, 12.4, Y3(k) + 0.1, Y3(k) + 0.42, 0, 1.3, EDGE], ['N', 0.6, 12.4, Y3(k) + 0.42, Y3(k) + 1.3, 1.22, 1.28, 0x7f878b], ['N', 12.28, 12.4, Y3(k) + 0.42, Y3(k) + 1.3, 0, 1.25, 0x7f878b]]),
    ['W', 0.6, 13.8, 21.75, 22.05, -0.2, 1.4, EDGE], ['N', 0.4, 12.6, 21.75, 22.05, -0.2, 1.35, EDGE], ['W', 0, 16.44, 21.7, 22.5, -0.3, 0.05, EDGE], ['N', 0, 17.44, 21.7, 22.5, -0.3, 0.05, EDGE],
  ],
  cloths: [['W', 10.4, 16, 3.05, 0.9, 0.35, 0x2c2a2b], ['W', 1.1, 5.2, Y3(3) - 0.02, 0.45, 1.6, 0xdca748, 1.1], ['W', 5.35, 9.4, Y3(3) - 0.02, 0.45, 1.6, 0xdca748, 1.1], ['W', 9.7, 13.5, Y3(3) - 0.02, 0.3, 0.5, 0xc68f3c, 1.1], ['W', 1.1, 9.2, Y3(2) - 0.02, 0.3, 0.3, 0xd3a049, 1.1], ['W', 9.6, 13.5, Y3(2) - 0.02, 0.8, 1.4, 0xd8973f, 1.1], ['W', 13.75, 16.4, Y3(2) - 0.1, 0.9, 0.7, 0xd8a03f]],
  rails: [['W', 1, 13.5, 22.05, 0.8, 1.2, 'bars', 0x8a8a86]],
  boards: [['W', 0.02, 10.08, 4.37, 5.58, 0.57, 'italy', 0.6], ['W', 10.17, 16.42, 4.32, 5.33, 0.52, 'italy', 0.6], ['N', 3.72, 17.42, 4.37, 5.58, 0.52, 'italy3', 0.6], ['W', 0.1, 0.88, -0.05, 4.3, 0.22, 'down', 0.2], ['W', 5.42, 6.18, -0.05, 4.3, 0.22, 'down', 0.2], ['N', 7.8, 8.6, -0.05, 4.3, 0.22, 'down', 0.2], ['N', 12.7, 13.45, -0.05, 4.3, 0.22, 'down', 0.2], ['N', 16.65, 17.38, -0.05, 4.3, 0.22, 'down', 0.2],
    ['W', 0.97, 5.33, 0, 4.33, 0.06, 'shopfront', 0.55], ['N', 13.55, 16.55, 0, 4.33, 0.06, 'shopfront', 0.55], ['W', 10.32, 16.08, 3.07, 4.28, 0.18, 'francys', 0.5], ['W', 1, 4.7, 5.7, 7.6, 0.05, 'upper', 0.3], ['W', 5.6, 9.2, 5.7, 7.6, 0.05, 'upper', 0.3], ['W', 10.3, 14.6, 5.7, 7.6, 0.05, 'upper', 0.3], ['N', 8, 11.9, 5.7, 7.6, 0.05, 'upper', 0.3], ['N', 12.6, 16.8, 5.7, 7.6, 0.05, 'upper', 0.3], ['N', 0.8, 3.4, -0.2, 3.3, 0.05, 'roller'],
    ...storeys(4, (k) => [...[2.3, 5.2, 8.2, 11.4].map((u, n) => ['W', u - 0.85, u + 0.85, Y3(k) + 0.42, Y3(k) + 2.7, 0.04, (n + k) % 3 ? 'brown' : 'glass', (n + k) % 3 ? 0 : 0.45]), ['W', 14, 16.1, Y3(k) + 1, Y3(k) + 2.8, 0.04, 'white', k % 2 ? 0.4 : 0], ...[2.2, 5.4, 9].map((u, n) => ['N', u - 0.85, u + 0.85, Y3(k) + 0.42, Y3(k) + 2.7, 0.04, (n + k) % 2 ? 'brown' : 'glass', (n + k) % 4 ? 0 : 0.45])])],
  pictures: { italy: [680, 82, italy(2)], italy3: [690, 62, italy(3)], down: [62, 344, down], shopfront: [320, 320, shopfront], francys: [500, 105, francys], upper: [320, 164, upper], roller: [200, 270, (g, w, h) => { ground(g, w, h, '#6d6f74'), piece(g, 22, 60, 156, 88, '#b45a68', '#39508a', 61), piece(g, 30, 160, 140, 80, '#7a8fbf', '#8c3044', 67), slats(g, w, h, 9); }],
    brown: [82, 110, sash('#6e5a4a', 0.9, 1, '#7b6656')], glass: [82, 110, sash('#8c8377', 0.1)], white: [100, 86, sash('#e3e2dc', 0.35, 2)] },
  glows: [['W', 3.2, 1.6, 3.4, 2.2, 2.2, 2.1], ['W', 13, 1.4, 3, 2.4, 1.9, 1.2], ['N', 15, 1.6, 3.2, 2.2, 2.2, 2.1], ['N', 7, 1.6, 3.2, 2.2, 2.2, 2.1]],
};

/* North east: the post office under white offices */
const WHITE = 0xe3e3df, POST = 0x1a4590, NAVY = 0x16233f, DECK = 6.8, OFF = 3.2, Y4 = (k) => DECK + OFF * k;
const postRing = [[26.4, -18.8, 2], [25.8, -16.1, 2], [33.2, -14.6, 0], [30.6, -1.8, 1], [13.3, -5.4, 1], [16.5, -20.9, 0]];
const elta = (at) => (g, w, h) => {
  ground(g, w, h, '#1c4e9c'), (g.fillStyle = '#153f82'), g.fillRect(0, h * 0.86, w, h * 0.14);
  const horn = at < 0.5 ? 0.02 : 0.93; (g.fillStyle = '#f0c63a'), g.fillRect(w * horn, h * 0.12, h * 0.7, h * 0.7), (g.strokeStyle = '#1f5bb5'), (g.lineWidth = 3), g.beginPath(), g.arc(w * horn + h * 0.35, h * 0.4, h * 0.13, 0, 7), g.moveTo(w * horn + h * 0.35, h * 0.5), g.lineTo(w * horn + h * 0.35, h * 0.74), g.stroke();
  // the head of Hermes, blown by the wind
  (g.strokeStyle = '#cfe0f4'), (g.lineWidth = 2.5), g.lineCap = 'round'; for (let k = 0; k < 4; k++) g.beginPath(), g.moveTo(w * at - h * 4.5 - k * 3, h * (0.24 + 0.1 * k)), g.quadraticCurveTo(w * at - h * 4 , h * (0.2 + 0.13 * k), w * at - h * 3.65, h * (0.42 + 0.09 * k)), g.stroke();
  says(g, 'Ελληνικά Ταχυδρομεία', w * at - h * 0.6, h * 0.46, h * 5.8, 'soft', h * 0.54, '#f2f5f9'), says(g, 'Hellenic Post', w * at + h * 3.85, h * 0.52, h * 2.6, 'soft', h * 0.33, '#e0a94b');
};
const rolled = (seed, fill, line, fill2) => (g, w, h) => { ground(g, w, h, '#26345c'), (g.fillStyle = '#4c5057'), g.fillRect(w * 0.03, h * 0.1, w * 0.94, h * 0.86), piece(g, w * 0.08, h * 0.2, w * 0.84, h * 0.24, fill2, '#2c2d2e', seed + 5), piece(g, w * 0.06, h * 0.52, w * 0.88, h * 0.36, fill, line, seed), (g.fillStyle = '#d1b43c'), g.fillRect(w * 0.2, h * 0.11, w * 0.3, h * 0.05), slats(g, w, h, 9); };
/** Office windows in white metal, blinds half down behind some, with the sky in them. */
const ribbon = (n, cols) => (g, w, h) => {
  ground(g, w, h, '#dfe0dc'); const d = w / n;
  for (let k = 0; k < n; k++) { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, cols[k % cols.length]), f.addColorStop(1, '#3f4a50'), (g.fillStyle = f), g.fillRect(d * k + 3, h * 0.06, d - 6, h * 0.86), (g.fillStyle = 'rgba(225,228,224,.55)'), g.fillRect(d * k + 3, h * 0.06, d - 6, h * (0.08 + 0.13 * ((k * 5 + n) % 3))); }
};
const post = {
  name: 'patision-derigny post', at: AT, seed: 29286, levels: 7, gf: DECK, fh: OFF, back: 0, first: 9, paint: WHITE, ring: postRing,
  frames: { S: { wall: 3 }, W: { wall: 4 }, E: { wall: 2 } }, storeys: blind(postRing, 3, 4),
  plain: [['W', 0, null, -0.8, 3.2, 0, NAVY], ['W', 0, null, 3.2, DECK, 0, 0xb5ab99], ['S', 0, 13.6, -0.8, 3.2, 0, NAVY], ['S', 13.6, null, -0.8, 3.2, 0, 0xc2bcaf], ['S', 0, null, 3.2, DECK, 0, 0xb5ab99]],
  panes: [['W', 6.3, 10.7, 0, 2.95, 0.04, BIG, OFFICE, 3], ['S', 14.7, 16.4, 0, 2.6, 0.04, DOOR], ['W', 1.2, 2.6, 4, 5.8, 0.04, BIG, OFFICE], ['S', 9.6, 12.4, 4.1, 5.8, 0.04, BIG, OFFICE, 2],
  ],
  boxes: [
    ['W', 0, 15.78, 3.1, 3.9, 0, 0.7, POST], ['S', 0, 13.6, 3.1, 3.9, 0, 0.7, POST], ['S', 13.5, 17.6, 3, 3.3, 0, 0.75, 0xcac5b9], ['W', 0.05, 0.5, -0.6, 3.1, 0, 0.15, 0x182c58], ['W', 15.2, 15.78, -0.6, 3.1, 0, 0.12, 0x182c58], ['S', 0, 0.5, -0.6, 3.1, 0, 0.12, 0x182c58], ['S', 13.3, 13.8, -0.6, 3.1, 0, 0.18, 0xd6d1c6], ['S', 16.8, 17.6, -0.6, DECK, 0, 0.18, 0xd6d1c6],
    ...[[4.3, 4.1], [9, 4.2]].flatMap(([u, y]) => [['W', u, u + 0.95, y, y + 0.8, 0.02, 0.4, 0xdad8cf], ['W', u, u + 0.95, y + 0.85, y + 1.65, 0.02, 0.4, 0xdad8cf]]), ...[3.4, 4.7, 6].map((u) => ['S', u, u + 1, 4.05, 4.85, 0.02, 0.4, 0x6e6b64]), ['S', 13.9, 14.9, 4, 4.9, 0.02, 0.4, 0xdad8cf],
    // letter boxes: three on the wall and the tall yellow one
    ...[3.7, 4.6].map((u) => ['W', u, u + 0.55, 0.85, 1.75, 0.1, 0.5, 0xe6b72c]), ['W', 7.1, 7.95, -0.2, 1.75, 1, 1.6, 0xe2b124],
    ...storeys(6, (k) => [
      ['W', 3.35, 4.05, Y4(k) + 0.3, Y4(k) + 2.85, 0, 0.3, WHITE], ['S', 12.4, 13.3, Y4(k) + 0.3, Y4(k) + 2.85, 0, 0.3, WHITE],
      // thin beams that carry the sun blinds
      ...storeys(k > 3 ? 8 : 0, (n) => [['W', 4.4 + n * 1.45, 4.52 + n * 1.45, Y4(k + 1) - 0.35, Y4(k + 1) - 0.1, 0.05, 0.75, 0xcfcfca], ['S', 0.7 + n * 1.5, 0.82 + n * 1.5, Y4(k + 1) - 0.35, Y4(k + 1) - 0.1, 0.05, 0.75, 0xcfcfca]]),
      ...(k ? [['W', 5 + ((k * 3.7) % 8), 5.9 + ((k * 3.7) % 8), Y4(k) + 0.3, Y4(k) + 0.95, 0.3, 0.75, 0xe6e5df]] : []),
    ]),
  ],
  sweeps: [{ path: [['W', 0], ['W'], ['S', null]], col: WHITE, profile: [[0, 5.95], [1.45, 6], [1.45, 6.95], [0, 7]] }, ...storeys(6, (k) => [{ path: [['W', 0], ['W'], ['S', null]], col: WHITE, profile: [[0, Y4(k + 1) - 0.12], [0.85, Y4(k + 1) - 0.1], [0.85, Y4(k + 1) + 0.32], [0, Y4(k + 1) + 0.34]] }])],
  rails: storeys(3, (k) => [['W', 4.1, 15.3, Y4(k) + 0.3, 0.45, 0.8, 'ornate', 0xc9c8c2]]),
  boards: [['W', 0, 15.76, 3.12, 3.88, 0.72, 'eltaW', 0.5], ['S', 0.02, 13.58, 3.12, 3.88, 0.72, 'eltaS', 0.5], ['W', 0.6, 3.5, 0, 3, 0.05, 'roll1'], ['W', 11.2, 15.1, 0, 3, 0.05, 'roll2'], ['S', 0.6, 4.6, 0, 3, 0.05, 'roll3'], ['S', 4.75, 8.8, 0, 3, 0.05, 'roll4'], ['S', 8.95, 13.2, 0, 3, 0.05, 'roll1'], ['W', 4.2, 15.4, 4.35, 5.85, 0.03, 'scribble'], ['S', 0.3, 9.4, 4.35, 5.85, 0.03, 'scribble2'],
    ...storeys(6, (k) => [['W', 0.6, 3.3, 'one'], ['W', 4.1, 9.7, 'two'], ['W', 9.7, 15.3, k < 2 ? 'teal' : 'two'], ['S', 0.5, 6.4, k === 1 ? 'teal' : 'two'], ['S', 6.4, 12.3, 'two'], ['S', 13.4, 17.1, 'one']].map(([f, a, z, pic], n) => [f, a, z, Y4(k) + 0.75, Y4(k) + 2.6, 0.04, pic, (n * 2 + k * 3) % 7 < 2 ? 0.45 : 0]))],
  pictures: { eltaW: [690, 34, elta(0.3)], eltaS: [690, 39, elta(0.62)], one: [120, 82, ribbon(2, ['#8fa6b5', '#66737b'])], two: [220, 73, ribbon(4, ['#9db3c1', '#7d8c95', '#8b9aa2', '#a9bcc7'])], teal: [220, 73, ribbon(4, ['#7f9198', '#5fb3b0', '#4fa9a8', '#8fb7bb'])], roll1: [200, 200, rolled(5, '#6fc2a0', '#1f4a41', '#5b5f64')], roll2: [240, 185, rolled(19, '#6a4f86', '#c3b7d2', '#565a60')], roll3: [250, 188, rolled(33, '#cfcfca', '#8c2f3a', '#6b6d6e')], roll4: [250, 188, rolled(47, '#b9bab6', '#3a5a3c', '#6b6d6e')],
    scribble: [440, 60, (g, w, h) => (ground(g, w, h, '#b5ab99'), tags(g, w, h, ['#33302f', '#4a4643', '#3b3a52'], 15, 7, 3))], scribble2: [360, 60, (g, w, h) => (ground(g, w, h, '#b5ab99'), tags(g, w, h, ['#29315a', '#33302f'], 87, 6, 4))] },
  glows: [['W', 8.5, 1.8, 3.2, 1.8, 2, 2.2]],
};

/* Next to it: the hairdresser's over the spa */
const IVORY = 0xe0d6c1, TOP = 5.2, TALL = 3.8, Y5 = (k) => TOP + TALL * k;
const hairRing = [[16.5, -20.9, 1], [19.5, -35.3, 0], [35.3, -32, 2], [32.8, -20, 2], [34.3, -19.7, 0], [33.8, -17.3, 0]];
const hair = {
  name: 'patision-derigny hair', at: AT, seed: 4944, levels: 5, gf: TOP, fh: TALL, back: 0, first: 9, paint: IVORY, ring: hairRing,
  frames: { W: { wall: 0 } }, storeys: blind(hairRing, 0), plain: [['W', 0, null, -0.8, TOP, 0, 0xcbc2ae]],
  panes: [['W', 2.2, 5.5, 1.75, 4.4, 0.06, BIG, SMALL, 1], ['W', 6.7, 8.4, 0.3, 3.6, 0.04, DOOR], ['W', 9.5, 13.3, 1.9, 4.6, 0.06, BIG, OFFICE, 2], ['W', 13.75, 14.6, 0, 2.7, 0.04, DOOR], ['W', 2.3, 5.4, -0.3, 1.1, 0.06, SHOP, CLOTHES, 2], ['W', 9.6, 13.2, -0.3, 1.1, 0.06, SHOP, SMALL, 2]],
  boxes: [
    ['W', 6.3, 6.65, -0.6, 4.4, 0, 0.12, 0xd9d1be], ['W', 8.45, 9.2, -0.6, 4.4, 0, 0.12, 0xd9d1be], ['W', 6.2, 9.3, 4.4, 4.7, 0, 0.7, IVORY],
    // bays at both ends, and the balconies between them
    ...storeys(4, (k) => [['W', 0.7, 2.7, Y5(k) + 0.2, Y5(k) + 3.1, 0, 0.45, IVORY], ['W', 0.6, 2.8, Y5(k) + 3.1, Y5(k) + 3.25, 0, 0.55, IVORY], ['W', 11.4, 13.6, Y5(k) + 0.2, Y5(k) + 3.1, 0, 0.45, IVORY], ['W', 11.3, 13.7, Y5(k) + 3.1, Y5(k) + 3.25, 0, 0.55, IVORY], ['W', 2.9, 11.2, Y5(k) - 0.15, Y5(k) + 0.42, 0, 1.25, IVORY]]),
    ['W', 2.9, 11.2, 19.7, 20, 0, 1.2, IVORY], ['W', 0, 14.71, 20.3, 21, -0.3, 0.1, IVORY], ['W', 5.9, 12, 5.45, 6.3, 1.27, 1.45, 0xb22d47],
  ],
  rails: storeys(4, (k) => [['W', 2.95, 11.15, Y5(k) + 0.42, 0.6, 1.2, 'bars', 0x5c5850]]),
  cloths: [['W', 0.4, 2.8, Y5(1) - 0.2, 1.1, 1.5, 0xe0a93c, 0.6], ['W', 3, 6.2, Y5(1) - 0.2, 0.9, 1.5, 0xe0a93c, 0.9], ['W', 3, 7, Y5(2) - 0.2, 0.7, 1.9, 0xd6cbb2, 1]],
  boards: [['W', 5.92, 11.98, 5.47, 6.28, 1.47, 'sign', 0.4], ['W', 0.5, 1.95, 0.1, 4.4, 0.05, 'spa', 0.3], ['W', 2.2, 5.5, 1.75, 2.05, 0.08, 'strip', 0.3], ['W', 2, 6.2, 1.12, 1.7, 0.05, 'papers'], ['W', 9.4, 13.4, 1.12, 1.85, 0.05, 'papers'],
    ...storeys(4, (k) => [['W', 0.95, 2.45, Y5(k) + 1, Y5(k) + 2.7, 0.47, k % 2 ? 'red' : 'white'], ['W', 11.75, 13.25, Y5(k) + 1, Y5(k) + 2.7, 0.47, k === 1 ? 'red' : 'white', k === 3 ? 0.4 : 0], ['W', 3.7, 5.6, Y5(k) + 0.42, Y5(k) + 2.9, 0.04, 'door', k === 1 ? 0.4 : 0], ['W', 8, 9.7, Y5(k) + 0.42, Y5(k) + 2.9, 0.04, k % 2 ? 'door' : 'red']])],
  pictures: { sign: plate(560, 75, '#b22d47', [['ΚΟΜΜΩΤΗΡΙΟ  ΝΤΕΠΥ', 0.52, 'plain', 46, '#f6eef0']]), strip: plate(300, 28, '#1d1c1b', [['sea of spa     sea of spa     sea of spa', 0.5, 'soft', 19, '#d9c79a']]),
    spa: [112, 332, (g, w, h) => { ground(g, w, h, '#1b1a1b'), says(g, 'sea of spa', w * 0.55, h * 0.08, w * 0.8, 'soft', 20, '#d9b65e'); ['Face treatments', 'Body treatments', 'Massage therapies', 'Nail care', 'Brows & Lashes', 'Waxing'].forEach((t, k) => says(g, t, w * 0.5, h * (0.2 + 0.05 * k), w * 0.8, 'plain', 11, '#d8d5cf', 500)); (g.fillStyle = '#8d6a35'), g.beginPath(), g.ellipse(w * 0.5, h * 0.7, w * 0.2, h * 0.07, 0, 0, 7), g.fill(), (g.fillStyle = '#d7b061'), g.fillRect(w * 0.36, h * 0.8, w * 0.28, h * 0.1); }],
    papers: [330, 50, (g, w, h) => { ground(g, w, h, '#d5d0c6'); const r = dice(53); for (let k = 0; k < 16; k++) (g.fillStyle = ['#c23f3a', '#f1efe9', '#3f6ea0', '#8e7aa8', '#2d6b4a', '#e8e4da'][k % 6]), g.fillRect(k * 21 + 3, h * (0.12 + 0.12 * r()), 17, h * 0.62); tags(g, w, h, ['#2c2a2c'], 9, 5, 2.5); }],
    white: [80, 90, sash('#e9e6dc', 0.45)], red: [80, 90, sash('#e9e6dc', 0.95, 1, '#8a4a40')], door: [90, 118, sash('#8b6a4c', 0.1)] },
  glows: [['W', 3.8, 1.4, 3, 2.2, 1.9, 1.4]],
};

// all pictures share one canvas, so a brush that goes over the edge would paint on somebody else's wall; FIT keeps them within the room that one corner may take there
const FIT = 0.95;
for (const { pictures } of [cafe, grey, outlet, post, hair]) for (const p of Object.values(pictures)) { const [w, h, draw] = p, [W, H] = [Math.round(w * FIT), Math.round(h * FIT)]; p.splice(0, 3, W, H, (g) => { g.save(), g.beginPath(), g.rect(0, 0, W, H), g.clip(), g.scale(W / w, H / h), draw(g, w, h), g.restore(); }); }
/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_18': { 9825: cafe, 6734: grey }, '17_18': { 3741: outlet, 29286: post, 4944: hair } };
