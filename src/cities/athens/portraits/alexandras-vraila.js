// Λεωφόρος Αλεξάνδρας with Αρμάνδου Βραΐλα and Θεσπρωτέως, measured on panoramas of 2022 and 2025 (Mapillary 196176026094161, 667458814977012, 3253915104937382, 5007538082700642, 948537675843967, 702885347825787, 1147724246019571, 24147821031492011)
// that tools/fronts-flat.py straightened. See src/world/portrait.js for what the numbers are. The places that come with these photos are some metres off: widths were scaled to the houses of the map.
import { BIG, CAFE, CLOTHES, DOOR, OFFICE, SMALL, ground, plate, says } from './draw.js';

const AT = [438, -1655];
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

/* The block over the car shop, with balconies round its corner */
const SALMON = 0xc7a18c, LILAC = 0x8e8f9b, A1 = 4.9, AF = 2.85;
/** The shop's own O and E: two rounds with a bar through them. */
function one(g, x, y, s, col, mid) {
  (g.strokeStyle = col), (g.lineWidth = s * 0.16);
  for (const [d, a, z] of [[-1.35, 0, 7], [1.35, 0.35, 5.9]]) g.beginPath(), g.arc(x + d * s, y, s * 0.5, a, z), g.stroke(), box(g, col, x + d * s - s * (d < 0 ? 0.75 : 0.5), y - s * 0.07, s * (d < 0 ? 1.5 : 1.05), s * 0.14);
  says(g, 'N', x, y + s * 0.06, s * 1.4, 'didot', s * 1.35, mid);
}
const hung = (what) => (g, w, h) => {
  ground(g, w, h, '#d5cfc6'), box(g, '#c2202c', w * 0.34, 0, w * 0.32, h);
  what === 'ONE' ? one(g, w / 2, h * 0.42, h * 0.27, '#3a3a3e', '#f4f1ea') : says(g, what, w / 2, h * 0.32, w * 0.44, 'plain', h * 0.34, '#f4f1ea');
  print(g, w * 0.12, h * 0.72, w * 0.8, 1, 1, '#77716a', 4, h * 0.1);
};
const film = (g, w, h) => { ground(g, w, h, '#8d8f94'), box(g, '#4b4f55', 0, h * 0.08, w, h * 0.07), one(g, w / 2, h * 0.46, h * 0.13, '#26272b', '#26272b'), box(g, '#2c3034', 0, h * 0.72, w, h * 0.28); };
const cars = (g, w, h) => { glass(g, 0, 0, w, h), box(g, '#d4502c', 0, h * 0.62, w, h * 0.38), (g.fillStyle = '#f2efe8'), g.beginPath(), g.ellipse(w / 2, h * 0.72, w * 0.26, h * 0.06, 0, 0, 7), g.fill(), one(g, w / 2, h * 0.72, h * 0.05, '#26272b', '#26272b'), print(g, w * 0.1, h * 0.84, w * 0.8, 2, h * 0.06, '#f6e9dc', 8, 5); };
const gold = (g, w, h) => {
  ground(g, w, h, '#17171a'); for (const x of [0.3, 0.72]) glass(g, w * x, h * 0.36, w * 0.2, h * 0.62), box(g, '#e8e6e0', w * x - 4, h * 0.34, 4, h * 0.66), box(g, '#e8e6e0', w * (x + 0.2), h * 0.34, 4, h * 0.66);
  says(g, 'ΑΓΟΡΑ ΧΡΥΣΟΥ', w * 0.5, h * 0.12, w * 0.9, 'plain', h * 0.13, '#e3bd45'); (g.strokeStyle = '#e3bd45'), (g.lineWidth = 3), g.beginPath(), g.arc(w * 0.13, h * 0.52, w * 0.09, 0, 7), g.stroke();
  says(g, 'GOLD', w * 0.13, h * 0.5, w * 0.14, 'plain', h * 0.07, '#e3bd45'); for (const [x, s] of [[0.03, 3], [0.53, 5], [0.31, 9], [0.73, 12]]) print(g, w * x, h * 0.72, w * 0.17, 4, h * 0.06, '#dcc27a', s, 4);
};
const ticket = (g, w, h) => { ground(g, w, h, '#e9e8e4'), box(g, '#8b3a44', h * 0.35, h * 0.2, h * 0.32, h * 0.55), box(g, '#5a5f66', h * 0.75, h * 0.28, h * 0.3, h * 0.5), says(g, 'ticketpad', w * 0.42, h * 0.55, w * 0.42, 'round', h * 0.5, '#5d8f8a'), print(g, w * 0.7, h * 0.25, w * 0.26, 3, h * 0.2, '#8f9296', 6, 4); };
const cor = {
  name: 'alexandras-vraila autotaxi', at: AT, seed: 29199, levels: 6, gf: A1, fh: AF, back: 0, first: 1, paint: SALMON, slab: [0.2, 0xcfc3b4], worn: 0.35, flats: { rail: 'bars', iron: 0x8b7f74, cloth: 0xdcd6c4 },
  ring: [[-16.4, -43, 2], [-10.6, -41.7, 2], [-9.6, -47.4, 2], [-15.1, -48.9, 0], [-12.9, -60.4, 1], [2.1, -51, 1], [-3.5, -23.5, 1], [-19.4, -27.1, 0]],
  frames: { E: { wall: 5 }, S: { wall: 6 } },
  storeys: { 6: [[3.8, 'blind'], [16.3, 'flats', { deep: 1.3 }]], 5: [[8.5, 'flats', { deep: 1.2 }], [11.5, 'blind'], [21, 'flats', { deep: 1.2 }], [28.06, 'blind']] },
  plain: [['S', 0, null, -0.8, A1, 0, LILAC], ['E', 0, 10.4, -0.8, A1, 0, LILAC], ['E', 10.4, null, -0.8, A1, 0, 0xb9aa98]],
  panes: [['S', 1.75, 5.3, 0.25, 3.3, 0.04, BIG, OFFICE, 1], ['S', 6.1, 10.2, 0.25, 3.3, 0.04, BIG, OFFICE, 1], ['E', 11.2, 13.4, 0, 2.9, 0.04, DOOR], ['E', 14.6, 18, 0.2, 2.9, 0.04, BIG, SMALL], ['E', 19.2, 23, 0.2, 2.9, 0.04, BIG, SMALL]],
  boxes: [
    ...[[0, 1.65], [5.35, 6], [10.3, 12.1], [15.05, 16.35]].map(([a, z]) => ['S', a, z, -0.6, 4.7, 0, 0.16, 0x9697a4]), ...[[-0.05, 1.1], [4.05, 4.35], [8.05, 8.4], [10.1, 10.5]].map(([a, z]) => ['E', a, z, -0.6, 4.7, 0, 0.16, 0x9697a4]),
    ...[[1.7, 5.3], [6.05, 10.25], [12.15, 15]].map(([a, z]) => ['S', a, z, 3.3, 3.42, 0, 0.12, 0xe6e4de]),
    ['S', 0, 3.8, A1 - 0.2, A1, 0, 1.32, 0xcfc3b4], ['S', 10.7, 11.7, 3.3, 4.1, 0.16, 0.5, 0xdddbd3], ['E', 8.7, 9.8, 2.6, 3.3, 0.04, 0.4, 0xdddbd3],
    ['E', 10.7, 13.9, -0.3, 0.16, 0, 1, 0xd3ccbe], ['S', 0, 16.4, 19.15, 19.4, -0.3, 1.32, 0xcfc3b4], ...[2, 5.8, 9.7, 13.5].map((u) => ['S', u, u + 0.08, 19.2, 21.25, 0.9, 0.98, 0xb9b4aa]),
  ],
  rails: [['S', 0, 3.8, A1, 1, 1.3, 'bars', 0x8b7f74], ['S', 0, 16.4, 19.4, 0.95, 1.28, 'bars', 0x8b7f74], ['E', 0, 24, 19.15, 0.95, 0.05, 'bars', 0x8b7f74]],
  cloths: [['S', -0.2, 8.4, A1 + 2.75, 1.7, 0.95, 0xe3d8c3], ['S', 7.8, 15, A1 + AF + 2.7, 1.5, 0.75, 0xe8e6dd], ['S', 4, 7.4, A1 + 2 * AF + 2.7, 1.5, 1.15, 0x2f7a5a], ['S', 4.1, 7.3, A1 + 3 * AF + 2.7, 1.3, 1.6, 0xe3ddcf], ['S', 8, 15.5, A1 + 4 * AF + 2.7, 1.4, 0.5, 0x2d6b55], ['S', 1.2, 3.4, A1 + 3 * AF + 2.6, 0.6, 0.5, 0xd8d2c6], ['S', 2, 13.6, 21.5, 2.4, 0.25, 0x3d6a58, -1.4], ['E', 14.2, 18.4, 3.6, 1.1, 0.6, 0x3a4152]], sun: true,
  boards: [['S', 1.95, 3.85, 3.35, 4.65, 0.95, 'auto', 0.12, 0.5], ['S', 6.7, 8.7, 3.35, 4.65, 0.95, 'one', 0.12, 0.5], ['S', 12.6, 14.5, 3.35, 4.65, 0.95, 'taxi', 0.12, 0.5], ['E', 1.5, 3.4, 3.35, 4.65, 0.95, 'one', 0.12, 0.5],
    ['S', 12.2, 14.95, 0.2, 3.28, 0.06, 'film', 0.05], ['E', 1.15, 4, 0.3, 3.9, 0.06, 'cars', 0.15], ['E', 4.4, 8, 0.05, 3.9, 0.06, 'gold', 0.3], ['E', 8.45, 10.05, 0.1, 2.5, 0.06, 'steel'], ['S', 0.05, 4, 5.12, 5.95, 1.36, 'ticket', 0.05],
    ...each(5, A1, AF, (y, k) => [['S', 1.5, 3.1, y + 1, y + 2.3, 0.05, k % 3 === 0 ? 'open' : 'down'], ['E', 9.3, 10.7, y + 1, y + 2.3, 0.05, k % 2 ? 'open' : 'down']])],
  pictures: { auto: [200, 137, hung('AUTO')], one: [210, 137, hung('ONE')], taxi: [200, 137, hung('TAXI')], film: [220, 246, film], cars: [230, 290, cars], gold: [380, 400, gold], ticket: [400, 84, ticket],
    steel: [130, 195, (g, w, h) => { ground(g, w, h, '#8a8c90'), box(g, '#3a3d42', 10, 10, w - 20, h * 0.36), (g.strokeStyle = '#c9c9c6'), (g.lineWidth = 2.5); for (let k = 0; k <= 10; k++) g.beginPath(), g.moveTo(10, h * 0.4), g.lineTo(10 + ((w - 20) * k) / 10, 10), g.stroke(); box(g, '#6f7176', w / 2 - 2, h * 0.4, 4, h * 0.6); }],
    open: [90, 74, sash('#d9d2c6', '#8d5a4c', 0.12)], down: [90, 74, sash('#d9d2c6', '#9a6a58', 0.95)] },
  glows: [['S', 3.5, 1.3, 3, 2.2, 2.1, 1.8], ['S', 8, 1.3, 3.2, 2.2, 2.1, 1.8], ['E', 6.2, 1.2, 3, 2.6, 2.1, 1.1]],
};

/* The mansion with three arches and a storey of glass on its roof */
const PLASTER = 0xf2e8dc, STONE = 0xefe7da, B1 = 3.2, BF = 3.6;
const lights = (g, x, y, w, h) => { box(g, '#8f8c93', x, y, w, h), glass(g, x + 5, y + 5, w - 10, h - 10); for (const k of [1, 2]) box(g, '#a7a4a8', x + (w * k) / 3 - 2, y, 4, h); box(g, '#a7a4a8', x, y + h * 0.26, w, 4), box(g, '#a7a4a8', x, y + h * 0.13, w, 2); };
const pane = (g, w, h) => lights(g, 0, 0, w, h);
/** An arched window; what is round the arch is as pale as the stone frame before it. */
const arch = (g, w, h) => { ground(g, w, h, '#efe7da'); const r = w * 0.42; (g.fillStyle = '#8f8c93'), g.beginPath(), g.arc(w / 2, r + 8, r, Math.PI, 0), g.lineTo(w / 2 + r, h), g.lineTo(w / 2 - r, h), g.fill(), (g.fillStyle = '#39434b'), g.beginPath(), g.arc(w / 2, r + 8, r - 7, Math.PI, 0), g.lineTo(w / 2 + r - 7, h - 5), g.lineTo(w / 2 - r + 7, h - 5), g.fill(), box(g, '#a7a4a8', w / 2 - 2, 10, 4, h), box(g, '#a7a4a8', w / 2 - r, r + 8, 2 * r, 4); };
const attic = (g, w, h) => {
  ground(g, w, h, '#b7c1c8'); const n = 6, s = w / n;
  for (let k = 0; k < n; k++) { const x = k * s + 8; k && k < n - 1 ? (glass(g, x, h * 0.06, s - 16, h * 0.18), glass(g, x, h * 0.3, s - 16, h * 0.68), box(g, '#dfe5e8', x + s / 2 - 10, 0, 4, h)) : (glass(g, x + s * 0.12, h * 0.36, s * 0.26, h * 0.6), glass(g, x + s * 0.55, h * 0.36, s * 0.26, h * 0.6)); }
};
const mansion = {
  name: 'alexandras-vraila mansion', at: AT, seed: 22193, levels: 3, gf: B1, fh: BF, back: 0, first: 9, paint: PLASTER, worn: 0.1,
  ring: [[22.6, -19.1, 1], [5.9, -23.5, 1], [9, -39.3, 1], [23.6, -28.7, 0]],
  frames: { S: { wall: 0 }, W: { wall: 1 } },
  storeys: { 0: [[17.27, 'blind']], 1: [[16.1, 'blind']] },
  plain: [['S', 0, null, -0.8, B1, 0, PLASTER], ['W', 0, null, -0.8, B1, 0, PLASTER]],
  panes: [],
  boxes: [
    // the glass storey, and the white fins that hold it
    ['S', 0.9, 16.2, 10.7, 13.4, -9, -1.2, 0xb7c1c8], ['S', 0.8, 16.3, 13.35, 13.5, -9.1, -1.1, 0xe3e6e6], ...[0.9, 4.2, 6.6, 9.1, 11.6, 14, 16.2].map((u) => ['S', u - 0.05, u + 0.05, 10.8, 13.2, -1.2, -0.35, 0xe9eced]),
    ['S', 0, 17.27, 9.75, 10.3, 0, 0.06, 0x85808b], ['W', 0, 16.1, 9.75, 10.3, 0, 0.06, 0x85808b],
    ['S', 1.5, 4.2, 6.45, 6.75, 0, 1.05, 0xa8a29e], ['S', 13.1, 15.9, 6.45, 6.75, 0, 1.05, 0xa8a29e], ['S', 5.2, 12.2, 2.95, 3.2, 0, 1.3, 0xb3aca5],
    // the pillars between the three windows, and their dark ground
    ['S', 5.85, 11.75, 7.3, 9.45, 0, 0.05, 0x8d8a92], ...[7.75, 9.95].map((u) => ['S', u - 0.15, u + 0.15, 7.1, 9.6, 0.05, 0.3, STONE]), ['S', 5.7, 11.9, 7.05, 7.2, 0, 0.3, 0xc9c0b4],
    ...[7.72, 9.92].map((u) => ['S', u - 0.13, u + 0.13, 3.2, 5.3, 0.06, 0.32, STONE]),
    ['W', 10.2, 15.2, 3.9, 4.15, 0, 1.1, 0xa8a29e], ...[10.6, 14.6].map((u) => ['W', u, u + 0.25, 3.45, 3.9, 0, 0.85, 0x8c857e]), ['S', 0, 17.27, -0.6, 0.5, 0, 0.08, 0xcdbfb0], ['W', 0, 16.1, -0.6, 0.5, 0, 0.08, 0xcdbfb0],
  ],
  sweeps: [{ path: [['W', 0], ['W'], ['S', null]], col: 0x9a979a, profile: [[0, 10.3], [1.05, 10.42], [1.1, 10.68], [0, 10.8]] }],
  rails: [['S', 1.5, 4.2, 6.75, 0.9, 1, 'ornate', 0xa9a6a6], ['S', 13.1, 15.9, 6.75, 0.9, 1, 'ornate', 0xa9a6a6], ['S', 5.2, 12.2, 3.2, 0.9, 1.25, 'ornate', 0xa9a6a6], ['W', 10.2, 15.2, 4.15, 0.9, 1.05, 'ornate', 0xa9a6a6], ['S', 0, 17.3, 0, 1, 3.6, 'ornate', 0xdcded8]],
  hedges: [['S', 0.4, 7, 3, 1.5], ['S', 9.6, 16.8, 3, 1.5]],
  street: [['cypress', 'S', 5.7, 2.2, 0.85], ['cypress', 'S', 11.4, 2.2, 0.8], ['mulberry', 'S', 3, 2.2, 0.75], ['mulberry', 'S', 14.6, 2.2, 0.8], ['bush', 'S', 9.9, 2.2, 1.2]],
  boards: [['S', 0.9, 16.2, 10.85, 13.3, -1.17, 'attic', 0.08],
    ...[2.1, 13.85].flatMap((u) => [['S', u, u + 1.6, 6.8, 9.2, 0.05, 'tall', 0.1], ['S', u, u + 1.6, 3.95, 5.85, 0.05, 'wide', 0.1], ['S', u, u + 1.6, 0.6, 2.5, 0.05, 'wide']]), ...[6.15, 8.17, 10.38].map((u) => ['S', u, u + 1.3, 7.4, 9.3, 0.07, 'wide', 0.1]),
    ...[6.15, 8.17, 10.38].map((u) => ['S', u, u + 1.35, 3.2, 6.05, 0.06, 'arch', 0.1]), ['S', 8, 9.6, 0, 2.85, 0.06, 'arch', 0.2],
    ['W', 11.8, 13.5, 7.7, 9.1, 0.05, 'wide', 0.1], ['W', 11.9, 13.4, 4.2, 6.5, 0.05, 'tall', 0.1], ['W', 11.7, 13.7, 0.7, 3, 0.05, 'wide', 0.1], ...[4.2, 5.35, 6.5].flatMap((u) => [['W', u, u + 0.95, 8, 9.1, 0.05, 'wide'], ['W', u, u + 0.95, 4.9, 6.6, 0.05, 'arch'], ['W', u, u + 0.95, 1, 2.9, 0.05, 'arch']])],
  pictures: { attic: [660, 106, attic], tall: [100, 150, pane], wide: [110, 124, pane], arch: [100, 200, arch] },
};

/* The low yellow house of the nail bar */
const YOLK = 0xecdba6, C1 = 3.5;
const touch = (g, w, h) => { ground(g, w, h, '#d3486c'), says(g, 'One Touch', w * 0.36, h * 0.52, w * 0.62, 'brush', h * 0.78, '#fbf3f1'), says(g, 'NAIL BAR', w * 0.83, h * 0.7, w * 0.29, 'thin', h * 0.34, '#2d1a20'); };
const nails = (g, w, h) => {
  ground(g, w, h, '#f1e9e3'); const f = g.createLinearGradient(0, h * 0.3, 0, h); f.addColorStop(0, '#e9c4ad'), f.addColorStop(1, '#d79f86'), (g.strokeStyle = f), (g.lineCap = 'round'), (g.lineWidth = w * 0.13);
  for (let k = 0; k < 4; k++) { const x = w * (0.2 + 0.2 * k); g.beginPath(), g.moveTo(w * 0.5, h * 0.95), g.quadraticCurveTo(x, h * 0.75, x, h * (0.42 + 0.05 * Math.abs(k - 1.5))), g.stroke(), (g.fillStyle = '#b8294d'), g.beginPath(), g.ellipse(x, h * (0.39 + 0.05 * Math.abs(k - 1.5)), w * 0.045, h * 0.05, 0, 0, 7), g.fill(); }
  (g.fillStyle = '#1d1a1c'), g.beginPath(), g.arc(w * 0.74, h * 0.14, w * 0.12, 0, 7), g.fill();
};
const prices = (g, w, h) => { ground(g, w, h, '#2a2325'), (g.fillStyle = '#e8b9b0'), g.beginPath(), g.arc(w / 2, h * 0.2, w * 0.22, 0, 7), g.fill(), box(g, '#1d1a1c', w * 0.3, h * 0.17, w * 0.4, h * 0.05), box(g, '#eee6df', w * 0.24, h * 0.44, w * 0.52, h * 0.46), print(g, w * 0.3, h * 0.49, w * 0.4, 7, h * 0.055, '#5a4c4c', 7, 3); };
const nailbar = {
  name: 'alexandras-vraila one touch', at: AT, seed: 22192, levels: 2, gf: C1, fh: 3.9, back: 0, first: 9, paint: YOLK, worn: 0.35,
  ring: [[30.5, -17.4, 1], [22.6, -19.1, 0], [23.6, -28.7, 1], [31.6, -24.1, 0]],
  frames: { S: { wall: 0 } },
  storeys: { 0: [[8.08, 'blind']] },
  plain: [['S', 0, null, -0.8, C1, 0, 0x6d5a50]],
  panes: [['S', 0.5, 3.4, 0.1, 2.5, 0.04, BIG, CLOTHES], ['S', 4.2, 7.4, 0.4, 2.5, 0.04, BIG, SMALL]],
  boxes: [['S', 0.9, 3.7, 3.6, 3.82, 0, 0.75, 0xc9a88e], ['S', 0, 8.08, 7.25, 7.5, 0, 0.14, 0xe0cf9c], ['S', 7, 7.3, 3.3, 7.2, 0.02, 0.24, 0x9d9f9c], ['S', 1.1, 1.18, 0, 1.55, 3.2, 3.28, 0x3b3335], ['S', 3.5, 3.58, 0, 1.55, 3.2, 3.28, 0x3b3335]],
  rails: [['S', 0.9, 3.7, 3.82, 0.9, 0.72, 'bars', 0x8d8a80], ['S', 3.8, 7.9, 0, 0.95, 3.2, 'glass', 0xd9d6cc]],
  hedges: [['S', 5.6, 7.8, 3, 0.7]],
  cloths: [['S', -0.1, 8.1, 3.15, 2.3, 0.75, 0xd7bb98], ['S', 1, 3.1, 6.35, 0.6, 0.35, 0x2f7a55]], sun: true,
  boards: [['S', -0.1, 8.1, 2.02, 2.42, 2.36, 'pink', 0.05], ['S', 1.1, 3.6, 1.4, 1.95, 3.3, 'touch', 0.3], ['S', -0.1, 1.1, -0.05, 1.5, 3.2, 'nails', 0.05], ['S', 1.9, 2.8, -0.05, 1.35, 3.2, 'prices', 0.05], ['S', 1.25, 2.75, 3.85, 6, 0.05, 'green'], ['S', 4.8, 6.4, 4.4, 5.9, 0.06, 'barred']],
  pictures: { pink: plate(420, 22, '#dd8f9b', []), touch: [270, 60, touch], nails: [130, 170, nails], prices: [100, 156, prices], green: [120, 172, (g, w, h) => { ground(g, w, h, '#efe6cf'), box(g, '#2f7350', 8, 8, w - 16, h - 8); for (let y = 12; y < h; y += 6) box(g, 'rgba(0,0,0,.22)', 10, y, w - 20, 1.5); box(g, '#24583d', w / 2 - 2, 8, 4, h); }],
    barred: [120, 112, (g, w, h) => { sash('#8f8878', '#c9bb98', 0.3)(g, w, h); for (let x = 6; x < w; x += 13) box(g, '#4d473f', x, 0, 3, h); for (const y of [0.05, 0.5, 0.93]) box(g, '#4d473f', 0, h * y, w, 3); }] },
  glows: [['S', 4, 1.6, 3.4, 2.6, 1.7, 1.6]],
};

/* The white tower next to it, over a café */
const D1 = 4.2, DF = 2.85, CHALK = 0xefece4;
const flatsign = (g, w, h) => { ground(g, w, h, '#ded3bf'), box(g, '#3f8f6d', w * 0.02, h * 0.1, w * 0.96, h * 0.07), print(g, w * 0.2, h * 0.26, w * 0.6, 1, 1, '#3f7f68', 5, h * 0.2), says(g, 'ΠΟΛΥΤΕΛΗ ΔΙΑΜΕΡΙΣΜΑΤΑ', w / 2, h * 0.64, w * 0.9, 'plain', h * 0.17, '#a5473c'), print(g, w * 0.08, h * 0.82, w * 0.85, 1, 1, '#a5473c', 11, h * 0.08); };
const tower = {
  name: 'alexandras-vraila tower', at: AT, seed: 30882, levels: 6, gf: D1, fh: DF, back: 0, first: 1, paint: CHALK, slab: [0.24, 0xf4f2ec], worn: 0.3, flats: { rail: 'wall', iron: 0xf6f4ee, cloth: 0xdccfb2 },
  ring: [[32.5, -29.2, 1], [36.3, -27.7, 2], [37.4, -29.1, 1], [43.6, -24.8, 1], [41.9, -14.7, 1], [30.5, -17.4, 0]],
  frames: { E: { wall: 3 }, S: { wall: 4 } },
  storeys: { 4: [[1.2, 'blind'], [11.72, 'flats', { deep: 1.4 }]], 3: [[10.24, 'blind']] },
  plain: [['S', 0, null, -0.8, D1, 0, 0x9ea2a4], ['E', 0, null, -0.8, D1, 0, 0xcfccc4]],
  panes: [['S', 0.4, 2, 0.1, 3.7, 0.04, BIG, CAFE], ['S', 2.9, 6.8, 0.1, 3.7, 0.04, BIG, CAFE, 1], ['S', 7.2, 11, 0.1, 3.7, 0.04, BIG, CAFE, 1], ['E', 6, 9.6, 0.1, 3.4, 0.04, BIG, CAFE, 1]],
  boxes: [['S', 0, 11.72, D1 - 0.35, D1, 0, 1.4, 0x8d9092], ['S', 1.2, 11.72, 18.4, 18.65, 0, 1.4, 0xf4f2ec], ...[1.2, 6.2, 11.3].flatMap((u) => [['S', u, u + 0.12, 0, 2.9, 5, 5.12, 0x85888a]])],
  rails: [['S', 0, 11.7, 18.65, 0.9, 1.3, 'bars', 0xb9b6ae], ['S', 1.2, 11.4, 0, 0.9, 5.1, 'glass', 0xb8c0c0]],
  cloths: [['S', 0, 6, 3.6, 5, 0.8, 0xa3917a], ['S', 6.1, 11.7, 3.6, 5, 0.8, 0x6e6a66], ['S', 1.6, 6.5, D1 + 2 * DF + 2.6, 1.6, 0.95, 0xe2d5bb], ['S', 6.6, 11.6, D1 + 2 * DF + 2.6, 1.6, 0.95, 0xe2d5bb]], sun: true,
  hedges: [['S', 0.4, 10.8, 5.6, 0.7]],
  boards: [['S', 5.2, 11.6, D1 + 3 * DF + 0.05, D1 + 3 * DF + 1.65, 1.55, 'doors'], ...each(5, D1, DF, (y, k) => [['S', 0.15, 1.1, y + 0.95, y + 2.35, 0.05, 'narrow', k % 2 ? 0.12 : 0]])],
  pictures: { doors: [512, 128, flatsign], narrow: [60, 88, sash('#c9ccc9', '#c9ccc9', 0)] },
  glows: [['S', 4, 2, 3.8, 2.3, 1.9, 1.3], ['S', 9, 2, 3.8, 2.3, 1.9, 1.3]],
};

/* The block behind the ivy, red walls between lilac railings */
const IRON = 0x7f88a8, FRAME = 0xcac3b5, E1 = 6.4, EF = 3.1;
const ivy = (g, w, h) => {
  ground(g, w, h, '#0f160c'); const r = dice(Math.round(h));
  for (let k = 0; k < (w * h) / 16; k++) { const x = w * r(), y = h * r(), s = 1.5 + 2.6 * r(); (g.fillStyle = ['#18230f', '#1f2d14', '#141d0d', '#2a3b1b', '#0f170a', '#223216'][Math.floor(6 * r())]), g.beginPath(), g.ellipse(x, y, s, s * 0.65, 3 * r(), 0, 7), g.fill(); }
  for (let k = 0; k < 16; k++) { const x = w * r(), y = h * r(), s = 14 + 22 * r(), f = g.createRadialGradient(x, y, 2, x, y, s); f.addColorStop(0, k % 3 ? 'rgba(4,7,3,.6)' : 'rgba(84,108,50,.3)'), f.addColorStop(1, 'rgba(8,12,6,0)'), box(g, f, x - s, y - s, 2 * s, 2 * s); }
};
const stones = (g, w, h) => { ground(g, w, h, '#8f8370'); const r = dice(31); for (let y = 0, q = 0; y < h; y += h / 3, q++) for (let x = -20 * r(); x < w; ) { const l = 22 + 30 * r(); (g.fillStyle = ['#a59579', '#94826a', '#b3a48a', '#857460'][Math.floor(4 * r())]), g.beginPath(), g.roundRect(x + 1.5, y + 1.5, l - 3, h / 3 - 3, 4), g.fill(), (x += l); } };
const gate = (g, w, h) => { ground(g, w, h, '#6e6a70'), box(g, '#4e2622', w * 0.05, 0, w * 0.9, h * 0.22), glass(g, w * 0.07, h * 0.26, w * 0.86, h * 0.72); for (let x = w * 0.07; x < w * 0.93; x += 9) box(g, '#8f94ad', x, h * 0.26, 3, h * 0.72); box(g, '#7f88a8', w / 2 - 4, h * 0.24, 8, h * 0.76), box(g, '#7f88a8', 0, h * 0.22, w, h * 0.04); };
const opening = (g, w, h) => { ground(g, w, h, '#7f88a8'), box(g, '#6d2e28', w * 0.05, h * 0.05, w * 0.9, h * 0.95), box(g, 'rgba(0,0,0,.25)', w * 0.05, h * 0.05, w * 0.9, h * 0.14); };
const pierced = (g, w, h) => { ground(g, w, h, '#d3ccbf'); for (let y = h * 0.1; y < h * 0.85; y += h * 0.27) for (let x = 5; x < w - 6; x += 13) box(g, '#5b3a36', x, y, 7, h * 0.2); };
// it climbs in steps, no two of them as thick or as high, or it would look like a painted wall
const green = [['N', -1.5, 0.9, 13.1, 1.7], ['N', 0.9, 2.6, 14.6, 1.95], ['N', 2.6, 4.2, 13.7, 1.75], ['N', 4.2, 5.7, 12.2, 2], ['N', 5.7, 6.9, 10.3, 1.75], ['N', 6.9, 7.7, 7.6, 1.9], ['E', 20.6, 22.7, 14, 1.85], ['E', 18.4, 20.6, 12.4, 1.7], ['E', 16.4, 18.4, 10.2, 1.95], ['E', 14.6, 16.4, 7.4, 1.7]];
const veiled = {
  name: 'alexandras-vraila ivy', at: AT, seed: 30734, levels: 6, gf: E1, fh: EF, back: 0, first: 1, paint: 0xa35a4d, slab: [0.24, 0xd2cbbd], worn: { N: 0.4, E: 0.45 }, flats: { rail: 'bars', iron: IRON, cloth: false },
  ring: [[-10.3, 19.5, 1], [7.8, 23.8, 1], [2.5, 45.8, 0], [-4.9, 44, 2], [-4.6, 42.7, 2], [-7.5, 42, 2], [-7.8, 43.4, 0], [-15.5, 41.6, 2], [-13.9, 34.6, 2], [-11, 35.3, 2], [-11, 32.3, 2], [-13.2, 31.8, 2]],
  frames: { N: { wall: 0 }, E: { wall: 1 } },
  storeys: { 0: [[18.6, 'flats', { deep: 1.45 }]], 1: [[19.4, 'flats', { deep: 1.45, tint: 0xc9b9a6 }], [22.63, 'blind', { tint: FRAME }]] },
  plain: [['N', 0, null, -0.8, E1, 0, 0xc3bbb0], ['E', 0, null, -0.8, E1, 0, 0xa79d90]],
  panes: [],
  boxes: [
    ...green.map(([f, a, z, y, o]) => [f, a, z, -0.4, y, 0, o, 0x1b2612]),
    ...[7.75, 11.6, 15.1].map((u) => ['N', u - 0.05, u + 0.05, E1, 21.9, 1.46, 1.55, IRON]), ...[0, 3.8, 7.7, 11.5].map((u) => ['E', u, u + 0.12, E1, 21.9, 1.46, 1.58, 0xd2cbbd]), ['N', 18.35, 18.62, E1 - 0.2, 22.2, 0, 1.6, FRAME],
    ['N', 7.6, 11.9, 5.15, 5.4, 0, 2.5, 0xd6cfc2], ['N', 7.7, 8, 0.9, 5.15, 0, 2.1, FRAME], ['N', 7.7, 12, -0.4, 0.55, 0, 2.6, 0xcbc4b8], ['N', 7.9, 12, 0.55, 0.95, 0, 2, 0xd6cfc2],
    ['N', 12.4, 18.4, 3.05, 4, 0, 0.75, 0xbdb5a8], ['N', 12.1, 18.6, -0.5, 0.8, 3.1, 3.4, 0xb5a58c], ['N', -0.1, 5, -0.5, 0.8, 3.1, 3.4, 0xb5a58c],
    ['E', 2, 5.4, -0.4, 0.2, 0, 0.5, 0xb9b0a2],
  ],
  rails: [['N', 0, 18.6, 21.95, 0.95, 1.4, 'bars', IRON], ['E', 0, 19.4, 21.95, 0.95, 1.4, 'bars', IRON], ['N', 12.1, 18.6, 0.8, 0.65, 3.25, 'bars', IRON], ['N', 5, 7.7, 0, 1.5, 3.25, 'bars', IRON], ['N', 10.6, 12.1, 0, 1.5, 3.25, 'bars', IRON]],
  street: [['thicket', 'N', 2.4, 2.3, 1.1], ['bush', 'N', 6.2, 2.3, 1.3]],
  hedges: [['N', 0.3, 4.8, 2.6, 1.7], ['N', 12.6, 18.2, 2.5, 1.1], ['E', 15, 22.4, 2, 1.2]],
  cloths: [['N', 11.8, 15, E1 + EF + 2.7, 1.2, 0.5, 0x9c4a3c]],
  boards: [...green.map(([f, a, z, y, o], k) => [f, a, z, -0.1, y, o + 0.03, k % 2 ? 'ivy2' : 'ivy']),
    ['N', 12.1, 18.6, -0.1, 0.8, 3.42, 'stones'], ['N', -0.1, 5, -0.1, 0.8, 3.42, 'stones'], ['N', 9, 11.4, 0.95, 5, 0.05, 'gate', 0.15], ['N', 12.7, 15.3, 4, 6, 0.05, 'opening'], ['N', 15.5, 18.1, 4, 6, 0.05, 'opening'], ['N', 12.4, 18.4, 3.07, 3.98, 0.77, 'pierced'], ['N', 13, 15.6, 1.1, 2.6, 0.05, 'low', 0.1],
    ['E', 7, 9, 0, 2.7, 0.05, 'steel'], ['E', 9.8, 12.4, 0, 2.7, 0.05, 'steel'], ['E', 2.6, 4.6, 0.2, 3, 0.05, 'gate', 0.15], ...[1, 6.6, 9.8, 12.6].map((u) => ['E', u, u + 1.4, 4, 5.3, 0.05, 'low'])],
  pictures: { ivy: [84, 480, ivy], ivy2: [80, 440, ivy], stones: [480, 66, stones], gate: [190, 300, gate], opening: [110, 90, opening], pierced: [480, 72, pierced], low: [110, 80, sash('#cfcac0', '#cfcac0', 0.3)], steel: [130, 150, (g, w, h) => { ground(g, w, h, '#6f6a66'); for (let y = 0; y < h; y += 7) box(g, 'rgba(0,0,0,.25)', 0, y, w, 2); scrawl(g, w * 0.1, h * 0.35, w * 0.8, h * 0.4, '#a3497e', 41); }] },
  glows: [['N', 10.2, 1.6, 2.4, 1.6, 1.4, 1]],
};

/* The dark block across Θεσπρωτέως, with its pale corner */
const SOOT = 0x857a6f, PIER = 0xc2b8a8, F1 = 4, FF = 3.15;
const tags = (g, w, h) => { ground(g, w, h, '#a49a8c'); const r = dice(12); for (let k = 0; k < 40; k++) box(g, `rgba(60,54,48,${0.06 + 0.12 * r()})`, w * r(), h * r(), 40 * r(), h * r()); for (let k = 0, x = 6; x < w - 70; k++) { const l = 40 + 46 * r(); scrawl(g, x, h * 0.25, l, h * 0.5, ['#2b2b2e', '#33302d', '#4a4e63'][k % 3], 50 + k, 0.2), (x += l + 16 + 30 * r()); } };
const sooty = {
  name: 'alexandras-vraila dark', at: AT, seed: 14821, levels: 7, gf: F1, fh: FF, back: 0, first: 1, paint: SOOT, slab: [0.24, 0xb3aa9c], worn: { N: 0.7, W: 0.7 }, flats: { rail: 'bars', iron: 0xaaa39a, cloth: 0x2b7a66 },
  ring: [[14.5, 42, 1], [18.8, 25, 1], [42.4, 30, 1], [45.3, 34.9, 0], [37.3, 38.8, 0], [36.1, 42.9, 2], [25.4, 40.5, 2], [24.2, 43.9, 0]],
  frames: { W: { wall: 0 }, N: { wall: 1 } },
  storeys: { 0: [[3, 'blind', { tint: PIER, worn: 0.4 }], [17.54, 'flats', { deep: 1.2 }]], 1: [[21.6, 'flats', { deep: 1.2 }], [24.12, 'blind', { tint: PIER, worn: 0.4 }]] },
  plain: [['N', 0, 21.6, -0.8, F1, 0, 0x777067], ['N', 21.6, null, -0.8, F1, 0, PIER], ['W', 0, 3, -0.8, F1, 0, PIER], ['W', 3, null, -0.8, F1, 0, 0x777067]],
  panes: [['W', 13.4, 15.2, 0, 2.7, 0.04, DOOR]],
  boxes: [['N', 22.6, 22.7, 0, 22.8, 0, 0.05, 0xa2988a], ['N', 23.4, 23.5, 0, 22.8, 0, 0.05, 0xa2988a], ['W', 1.4, 1.5, 0, 22.8, 0, 0.05, 0xa2988a],
    ['N', 0, 22.5, -0.5, 0.6, 2.7, 2.95, 0xa49a8c], ['W', 13, 15.6, 2.8, 3, 0, 0.9, 0xb3aa9c]],
  rails: [['N', 0, 22.5, 0.6, 0.75, 2.82, 'bars', 0x8d9187], ['N', 0, 21.6, 22.9, 0.95, 0.9, 'bars', 0xaaa39a], ['W', 3, 17.5, 22.9, 0.95, 0.9, 'bars', 0xaaa39a]],
  hedges: [['N', 1, 21.5, 2, 1.7]],
  cloths: [['N', 16.4, 21.5, F1 + 4 * FF + 2.7, 1.5, 1, 0x1f7f6c], ['N', 17, 21.5, F1 + 5 * FF + 2.7, 1.3, 0.3, 0x2b7a66], ['W', 4, 11, F1 + 5 * FF + 2.7, 1.3, 0.3, 0x2b7a66], ['W', 4.6, 11, F1 + 3 * FF + 2.7, 1.3, 0.35, 0x2b7a66]], sun: true,
  boards: [['N', 0, 22.5, -0.1, 0.6, 2.97, 'tags'], ...[2, 6.4, 11, 15.4, 19.4].map((u, k) => ['N', u, u + 1.5, 1.5, 3, 0.05, k % 2 ? 'down' : 'open']), ...[4.6, 7.6, 10.4].map((u, k) => ['W', u, u + 1.5, 1.4, 2.9, 0.05, k % 2 ? 'open' : 'down']), ['W', 3.2, 10.4, 0.05, 1.1, 0.05, 'paint']],
  pictures: { tags: [900, 28, tags], open: [110, 110, sash('#e6e2d8', '#e6e2d8', 0.2)], down: [110, 110, sash('#e6e2d8', '#8d8478', 0.9)], paint: [400, 58, (g, w, h) => { ground(g, w, h, '#777067'), scrawl(g, w * 0.03, h * 0.15, w * 0.5, h * 0.6, '#a8686a', 77), scrawl(g, w * 0.6, h * 0.2, w * 0.3, h * 0.5, '#54606e', 78); }] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '19_20': { 29199: cor, 22193: mansion, 22192: nailbar, 30882: tower, 30734: veiled, 14821: sooty } };
