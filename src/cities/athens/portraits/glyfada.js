// Γρηγορίου Λαμπράκη at Τατάκη in Glyfada: measured on ordinary photos, there are no panoramas, of November 2023 (Mapillary 1068295760976209, 1034795717834375) and, for what those do not show, of October 2018 (1980331522104978,
// 581460386152310, 218669289719330, 505165420667842, 739650826712040). See src/world/portrait.js for what the numbers are.
import { ground } from './draw.js';

const AT = [1778, 12268];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647, many = (n, f) => Array.from({ length: n }, (_, k) => f(k));
const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const glass = (g, x, y, w, h, a = '#7d8c93', b = '#2f383c') => { const f = g.createLinearGradient(x, y, x + w * 0.6, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };

// --- the white showroom: glass below, slats above ---
const WHITE = 0xeeeeea, FLOOR = 0.45, SOFFIT = 5.3, SILL = 6.75, TOP = 12.5, OUT = 1.3;
/** The high room behind the glass: a gallery across it, spots in the ceiling. */
const room = (seed, panes) => (g, w, h) => {
  const r = dice(seed), f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#8a6a4a'), f.addColorStop(0.45, '#5d4634'), f.addColorStop(1, '#2f2925'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  box(g, '#b79a78', 0, h * 0.44, w, h * 0.05), box(g, '#3d2f26', 0, h * 0.49, w, h * 0.03); for (let k = 0; k < 46; k++) (g.fillStyle = '#ffe9bd'), g.beginPath(), g.arc(w * r(), h * (0.05 + 0.2 * r()), 1.7, 0, 7), g.fill();
  for (let k = 0; k < 9; k++) box(g, ['#8d867b', '#6d655b', '#7d463c', '#4b5359'][Math.floor(4 * r())], w * r(), h * (0.8 + 0.06 * r()), w * 0.045, h * 0.1);
  const s = g.createLinearGradient(0, 0, w, h); s.addColorStop(0, 'rgba(190,225,220,.34)'), s.addColorStop(0.5, 'rgba(120,150,150,.1)'), s.addColorStop(1, 'rgba(190,225,220,.26)'), (g.fillStyle = s), g.fillRect(0, 0, w, h);
  for (let k = 0; k <= panes; k++) box(g, 'rgba(205,225,220,.8)', (k * (w - 2)) / panes, 0, 2, h);
};
const offices = (g, w, h) => { const r = dice(12); ground(g, w, h, '#a4aaab'); for (const y of [0.06, 0.55]) for (let k = 0; k < 12; k++) glass(g, (k * w) / 12 + 2, h * y, w / 12 - 4, h * 0.38, r() < 0.35 ? '#b8c6c8' : '#69787d', '#2c3539'); };
/** The three letters, as tall as h, out of blocks: they stand free, with the glass behind them. */
const letters = (f, u, y, h, o0, o1, col) => {
  const t = h * 0.24, w = h * 0.86, B = (a, b, c, d) => [f, u + a, u + b, y + c, y + d, o0, o1, col], P = w * 1.18, D = w * 2.3;
  return [B(0, t, 0, h), B(w - t, w, 0, h), B(t, w - t, h * 0.4, h * 0.62), B(P, P + t, 0, h), B(P + t, P + w * 0.8, h * 0.8, h), B(P + t, P + w * 0.8, h * 0.36, h * 0.56), B(P + w * 0.8 - t * 0.6, P + w * 0.92, h * 0.44, h * 0.92),
    B(D, D + t, 0, h), B(D + t, D + w * 0.8, h * 0.8, h), B(D + t, D + w * 0.8, 0, h * 0.2), B(D + w * 0.8 - t * 0.6, D + w * 0.95, h * 0.09, h * 0.91)];
};
const S = 19.47, E = 17, mint = 0xb9d2ca;
const showroom = {
  name: 'glyfada-hpd', at: AT, seed: 31143, style: 2, levels: 3, gf: SILL, fh: 2.9, back: 0, first: 99, paint: WHITE,
  ring: [[-9.7, -51.9, 2], [5.5, -39.7, 1], [-5.2, -26.5, 1], [-20.4, -38.7, 2]],
  frames: { N: { wall: 0 }, E: { wall: 1 }, S: { wall: 2 }, W: { wall: 3 } },
  storeys: { 0: [[19.49, 'blind']], 1: [[16.99, 'blind']], 2: [[19.49, 'blind']], 3: [[16.99, 'blind']] },
  plain: [['E', 0, null, -0.8, SILL, 0, 0x6f7a78], ['S', 0, null, -0.8, SILL, 0, 0x6f7a78], ['N', 0, null, -0.8, SILL, 0, 0xd9dbd8], ['W', 0, null, -0.8, SILL, 0, 0xd9dbd8]], panes: [],
  boxes: [
    // the plinth, the steps to the door, and the broad white edge under the slats, which goes round the corner
    ['S', 0, S + 1.5, -0.8, FLOOR, 0, 1.5, 0xdedfdb], ['E', 0, E, -0.8, FLOOR, 0, 1.5, 0xdedfdb], ...many(3, (k) => ['S', 5, 9.6, -0.8, FLOOR - 0.13 * (k + 1), 1.5, 1.9 + 0.35 * k, 0xd3d3ce]),
    ['S', 0, S + OUT, SOFFIT, SILL, 0, OUT, WHITE], ['E', -OUT, E, SOFFIT, SILL, 0, OUT, WHITE], ['S', 0, S + 0.3, TOP, TOP + 0.25, -0.5, OUT, WHITE], ['E', -OUT, E, TOP, TOP + 0.25, -0.5, OUT, WHITE],
    ...[0, 5.9, 11.9, 18.9].map((u) => ['S', u, u + 0.55, FLOOR, SOFFIT, 0.02, 0.3, mint]), ...[0, 5.5, 11, 16.4].map((u) => ['E', u, u + 0.55, FLOOR, SOFFIT, 0.02, 0.3, mint]),
    ...many(23, (k) => SILL + 0.16 + k * 0.248).flatMap((y) => [['S', 0, S + OUT, y, y + 0.1, OUT - 0.12, OUT, 0xe4e4df], ['E', -OUT, E, y, y + 0.1, OUT - 0.12, OUT, 0xe4e4df]]),
    ...many(8, (k) => ['S', 0.1 + k * 2.75, 0.18 + k * 2.75, SILL, TOP, OUT - 0.24, OUT - 0.14, 0xaeb1ae]), ...many(7, (k) => ['E', 0.1 + k * 2.75, 0.18 + k * 2.75, SILL, TOP, OUT - 0.24, OUT - 0.14, 0xaeb1ae]),
    // the bare wall on the side of the neighbours comes out as far as the slats
    ['E', E - 0.3, E, FLOOR, TOP + 0.25, 0, OUT + 0.05, 0xd3d5d2], ['S', 0, 0.3, FLOOR, TOP + 0.25, 0, OUT + 0.05, 0xd3d5d2],
    ['S', 1, 6, TOP, TOP + 2, -9, -4, 0xe6e6e1],
    ['S', 3.6, 10.6, 3.1, 3.5, 0, 2.6, WHITE], ...letters('S', 5.6, 3.5, 0.9, 2.2, 2.4, 0xf4f4f1), ...letters('E', 1.1, FLOOR, 2.7, 0.75, 1.2, 0xf4f4f1),
  ],
  hedges: [['S', 11, 19.6, 3.2, 0.5], ['E', 0.4, 16.6, 3, 0.5]],
  boards: [['S', 0.55, 18.9, FLOOR, SOFFIT, 0.05, 'roomS', 0.3], ['E', 0.55, 16.4, FLOOR, SOFFIT, 0.05, 'roomE', 0.3], ['S', 0.3, S - 0.05, SILL, TOP, 0.05, 'offices'], ['E', 0.05, E - 0.35, SILL, TOP, 0.05, 'offices'], ['S', 6.5, 8.6, FLOOR, 3.05, 0.09, 'door', 0.3]],
  pictures: { roomS: [600, 160, room(3, 12)], roomE: [540, 160, room(9, 9)], offices: [420, 140, offices], door: [130, 160, (g, w, h) => { ground(g, w, h, '#cfdcd8'); for (const u of [0.05, 0.52]) glass(g, w * u, h * 0.03, w * 0.43, h * 0.95, '#a9beb9', '#3b3a36'), box(g, '#e9ecea', w * (u + (u < 0.3 ? 0.36 : 0.04)), h * 0.42, 4, h * 0.22); }] },
  glows: [['S', 4, 1.8, 5, 2.4, 2.1, 1.5], ['S', 14.5, 1.8, 5, 2.4, 2.1, 1.5], ['E', 8, 1.8, 5, 2.4, 2.1, 1.5]],
};

// --- west: the white blocks of flats in their garden, behind a hedge, a railing and a low wall of red stone ---
const FLAT = 0xf0ede4, BAND = 0x9da9b1, SOLID = 0xf4f2ec, GF = 3.3, FH = 3.1, UP = many(4, (k) => GF + k * FH);
const shutters = (n, down) => (g, w, h) => { ground(g, w, h, '#e9e4d6'); const b = w / n; for (let k = 0; k < n; k++) if (k < down) { box(g, '#d8cfb8', k * b + 2, 2, b - 4, h - 3); for (let y = 2; y < h; y += 4) box(g, '#bfb59c', k * b + 2, y, b - 4, 1.2); } else glass(g, k * b + 2.5, 2.5, b - 5, h - 4, '#8b989c', '#2b3235'); };
const PICTURES = { doors: [120, 92, shutters(4, 2)], open: [120, 92, shutters(4, 1)], small: [52, 52, shutters(1, 1)] };
/** A balcony of these houses: a white parapet with a slit in it over the slab. */
const parapet = (f, u0, u1, y, out) => [[f, u0, u1, y - 0.12, y + 0.14, 0, out, SOLID], [f, u0, u1, y + 0.24, y + 0.98, out - 0.14, out, SOLID], ...many(Math.floor((u1 - u0) / 3) + 1, (k) => [f, u0 + k * 3, u0 + k * 3 + 0.12, y + 0.14, y + 0.24, out - 0.14, out - 0.02, 0xb9bcb8])];
const side = (f, u, y, out) => [f, u, u + 0.14, y + 0.24, y + 0.98, 0, out, SOLID];
/** What closes the garden, along a front at so many metres from it. */
const fence = (f, u0, u1, o) => ({ boxes: [[f, u0, u1, -0.8, 0.75, o, o + 0.35, 0x84716a], [f, u0, u1, 0.75, 0.85, o - 0.05, o + 0.4, 0xb9a798]], rails: [[f, u0, u1, 0.85, 1.35, o + 0.17, 'bars', 0x6f7570]], hedges: [[f, u0 + 0.6, u1 - 0.4, o - 0.55, 2.35], [f, u0 + 0.9, u1 - 0.7, o - 1.3, 2.6]] });
const block = (n, name, ring, L0, L1, more) => ({
  name, at: AT, seed: n, style: 2, levels: 5, gf: GF, fh: FH, back: 0, first: 99, paint: FLAT, ring, frames: { N: { wall: 0 }, E: { wall: 1 } }, storeys: { 0: [[L0, 'blind']], 1: [[L1, 'blind']] },
  plain: [['N', 0, null, -0.8, GF, 0, 0xe2ddd0], ['E', 0, null, -0.8, GF, 0, 0xe2ddd0]], panes: [], pictures: PICTURES, ...more,
  boxes: [['E', -1.2, L1 + 1.2, 15.7, 15.95, -0.5, 1.7, SOLID], ...UP.map((y) => ['N', 0, L0 - 0.02, y + FH - 0.45, y + FH, 0, 0.05, BAND]), ...more.boxes],
  boards: [...[0.2, ...UP].flatMap((y, k) => [['E', 0.8, 4.2, y + 0.15, y + 2.45, 0.05, k % 2 ? 'open' : 'doors'], ['E', L1 - 4.4, L1 - 1, y + 0.15, y + 2.45, 0.05, k % 2 ? 'doors' : 'open']]), ...more.boards],
});

const G = [fence('E', -1.6, 14, 5), fence('N', -4, 17, 4)];
const near = block(362, 'glyfada-garden', [[-40.5, -20.8, 1], [-25.9, -8.7, 1], [-32.3, -1, 2], [-47, -13.1, 2]], 18.96, 10.01, {
  boxes: [
    // the balconies go round the corner, and stop before the back of the house
    ...UP.flatMap((y) => [...parapet('E', 0, 11.5, y, 1.7), ...parapet('N', -1.7, 11.4, y, 1.5), side('E', 0, y, 1.7), side('N', 11.3, y, 1.5)]), ['N', -1.5, 11.6, 15.7, 15.95, 0, 1.5, SOLID], ...G.flatMap((q) => q.boxes),
    // the two concrete poles with the transformer between them, and the rusty cupboard at their foot
    ['E', 11.5, 11.85, -0.8, 11.4, 6.6, 6.95, 0xb5ada0], ['E', 13.9, 14.25, -0.8, 11.4, 6.6, 6.95, 0xb5ada0], ...[5.2, 7.2, 9.6].map((y) => ['E', 11.1, 14.6, y, y + 0.16, 6.5, 6.62, 0x4d4b48]), ['E', 11.1, 14.7, 11, 11.15, 6.4, 7.1, 0x4d4b48], ['E', 12.1, 13.7, 7.4, 9, 6.2, 7.1, 0x6b6b66], ...many(6, (k) => ['E', 12.2 + k * 0.26, 12.28 + k * 0.26, 7.5, 8.8, 7.1, 7.28, 0x55534f]), ...many(3, (k) => ['E', 11.4 + k * 1.35, 11.55 + k * 1.35, 11.15, 11.5, 6.7, 6.85, 0x7a4a36]),
    ['E', 11.95, 13.8, -0.8, 1.75, 6.4, 7, 0x8f8c84],
  ],
  rails: G.flatMap((q) => q.rails), hedges: G.flatMap((q) => q.hedges),
  boards: [...[0.2, ...UP].flatMap((y, k) => [['N', 0.8, 4.2, y + 0.15, y + 2.45, 0.05, k % 2 ? 'doors' : 'open'], ['N', 6, 9.4, y + 0.15, y + 2.45, 0.05, k % 2 ? 'open' : 'doors'], ['N', 13, 14.3, y + 0.95, y + 2.3, 0.07, 'small'], ['N', 16, 17.3, y + 0.95, y + 2.3, 0.07, 'small']]), ['E', 11.98, 13.77, 0.02, 1.72, 7.03, 'rust']],
  pictures: { ...PICTURES, rust: [160, 152, (g, w, h) => {
    const r = dice(41); ground(g, w, h, '#b3aea2'); for (const x of [0.04, 0.52]) { box(g, '#a59d8e', w * x, h * 0.05, w * 0.44, h * 0.9); for (let k = 0; k < 90; k++) (g.fillStyle = ['rgba(140,72,38,.5)', 'rgba(110,52,28,.45)', 'rgba(170,100,60,.4)'][k % 3]), g.beginPath(), g.ellipse(w * (x + 0.44 * r()), h * (0.05 + 0.88 * r() * r()), 3 + 9 * r(), 2 + 5 * r(), 0, 0, 7), g.fill(); }
    box(g, '#5f584d', w * 0.495, h * 0.05, 3, h * 0.9); for (const [x, y] of [[0.24, 0.52], [0.68, 0.55]]) box(g, '#e6e2dc', w * x, h * y, w * 0.12, h * 0.13);
  }] },
});
const H = fence('E', -4, 13.2, 5);
const next = block(403, 'glyfada-second', [[-45.4, -6.1, 1], [-32, 5, 1], [-37.9, 12.1, 2], [-51.3, 1, 2]], 17.38, 9.24, {
  boxes: [...UP.flatMap((y) => [...parapet('E', -0.2, 9.2, y, 1.7), side('E', -0.2, y, 1.7), side('E', 9.06, y, 1.7)]), ...H.boxes], rails: H.rails, hedges: H.hedges,
  boards: UP.flatMap((y) => [['N', 2.4, 3.7, y + 0.95, y + 2.3, 0.07, 'small'], ['N', 7.4, 8.7, y + 0.95, y + 2.3, 0.07, 'small'], ['N', 12.4, 13.7, y + 0.95, y + 2.3, 0.07, 'small']]),
});
const K = fence('E', -2, 12.4, 5);
const third = block(396, 'glyfada-third', [[-53.2, 9.7, 1], [-41.9, 19, 1], [-48.1, 26.4, 2], [-59.3, 17.1, 2]], 14.63, 9.65, {
  boxes: [...UP.flatMap((y) => [...parapet('E', 0, 9.5, y, 1.6), side('E', 0, y, 1.6), side('E', 9.4, y, 1.6)]), ...K.boxes], rails: K.rails, hedges: K.hedges,
  boards: UP.flatMap((y) => [['N', 3, 4.3, y + 0.95, y + 2.3, 0.07, 'small'], ['N', 10, 11.3, y + 0.95, y + 2.3, 0.07, 'small']]),
});

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '25_75': { 31143: showroom }, '24_76': { 362: near, 403: next, 396: third } };
