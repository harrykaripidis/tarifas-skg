// Βασιλίσσης Σοφίας with Νεοφύτου Δούκα, measured on panoramas of 2021 and 2022 (Mapillary 402767665372591, 324750736266337, 671771887305672, 412127867741028, 784659059414471, 158661299936465, 380421567138524, 691441678765342, 495079305512909, 623768785823301).
// What the houses of the south side look like from the street behind them is not measured.
import { BIG, DOOR, OFFICE, WINDOW, ground } from './draw.js';

const AT = [636, 6], FRENCH = 3;
const range = (n) => Array.from({ length: n }, (_, k) => k);

/** The windows of the wall shader sit small in the middle of a bay; here each pane is a window to its very edges, so it is drawn. */
const leaves = (n, state, frame, shade) => (g, w, h) => {
  ground(g, w, h, frame); const a = 5, b = 5, f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#55626c'), f.addColorStop(0.5, '#2b3239'), f.addColorStop(1, '#414b54'), (g.fillStyle = f), g.fillRect(a, b, w - 2 * a, h - 2 * b);
  if (state === 'c') { (g.fillStyle = '#c9bda4'), g.fillRect(a, b, (w - 2 * a) * 0.36, h - 2 * b), g.fillRect(w * 0.66, b, w * 0.34 - a, h - 2 * b), (g.fillStyle = 'rgba(80,66,48,.3)'); for (let x = a + 3; x < w - a; x += 7) if (x < w * 0.38 || x > w * 0.66) g.fillRect(x, b, 2, h - 2 * b); }
  (g.fillStyle = frame); for (let k = 1; k < n; k++) g.fillRect((w * k) / n - 3, 0, 6, h);
  const shut = { h: 0.45, s: 0.93 }[state] ?? 0.12; (g.fillStyle = shade), g.fillRect(a, b, w - 2 * a, (h - 2 * b) * shut), (g.fillStyle = 'rgba(60,58,52,.35)'); for (let y = b; y < b + (h - 2 * b) * shut; y += 5) g.fillRect(a, y, w - 2 * a, 1.5);
};
const glazed = (p, frame = '#e6e3da', shade = '#c4c0b4') => {
  const drawn = p.panes.filter((q) => q[6] === WINDOW || q[6] === FRENCH), boards = [], pictures = {};
  drawn.forEach(([f, a, z, y0, y1, o, , , n = 1, k = 0], i) => range(n).forEach((j) => {
    const w = (z - a) / n, edge = n > 1 ? 0.25 : 0, m = Math.min(4, Math.max(2, Math.round((w - 2 * edge) / 0.7))), state = 'dchdsdchsd'[(i * 3 + j * 7 + k * 5) % 10], name = `w${m}${state}${y1 - y0 > 2.2 ? 't' : ''}`;
    pictures[name] ??= [m * 38, y1 - y0 > 2.2 ? 116 : 84, leaves(m, state, frame, shade)], boards.push([f, a + j * w + edge, a + (j + 1) * w - edge, y0, y1, o, name, state === 'c' && (i + k) % 2 ? 0.35 : 0]);
  }));
  return { ...p, panes: p.panes.filter((q) => !drawn.includes(q)), boards: [...p.boards, ...boards], pictures: { ...p.pictures, ...pictures } };
};
/** The avenue climbs: the pavement before some fronts lies well above or below the middle height of the house, from which y counts. Everything on them moves with it, and what stands in the ground goes on doing so. */
const rise = (p, by, fronts = Object.keys(p.frames)) => {
  const on = (q) => fronts.includes(q[0]), wall = (l = []) => l.map((q) => (on(q) ? [...q.slice(0, 3), q[3] < -0.35 ? q[3] : q[3] + by, q[4] + by, ...q.slice(5)] : q)), foot = (l = []) => l.map((q) => (on(q) ? [...q.slice(0, 3), q[3] + by, ...q.slice(4)] : q));
  return { ...p, gf: p.gf + by, plain: p.plain.map((q) => [...q.slice(0, 4), p.gf + by, ...q.slice(5)]), panes: wall(p.panes), boxes: wall(p.boxes), boards: wall(p.boards), rails: foot(p.rails), cloths: foot(p.cloths), glows: foot(p.glows) };
};
const pane = (f, u, wide, y, high, storey, layer = WINDOW, o = 0.07) => [f, u - wide / 2, u + wide / 2, y, y + high, o, layer, 0, 1, storey];
const around = (f, u, wide, y, high, col, o = 0) => [f, u - wide / 2 - 0.13, u + wide / 2 + 0.13, y - 0.12, y + high + 0.13, o, o + 0.05, col];
/** Evenly from a to z, both ends too. */
const spread = (a, z, step, f) => { const n = Math.max(1, Math.round((z - a) / step)); return range(n + 1).map((k) => f(a + ((z - a) * k) / n)); };

const CHALK = 0xfaf6ee, TRIM = 0xfffdf7, FOOT = 0xe9e0d2, BLUE = 0x2c4f94, STEEL = 0xcfccc4;
const up = (k) => 3.2 + 3.4 * k, STOREYS = range(4);
const loggiaEnds = [0.22, 4.67, 9.33, 13.78], bays = [2.45, 7, 11.55];
const plainS = STOREYS.flatMap((k) => [[2.2, 1.2], [6.2, 3], [26.2, 3], [30.2, 1.2]].map(([u, w]) => ['S', u, w, up(k) + (w > 2 ? 1 : 0.5), w > 2 ? 1.5 : 2, k + 1]));
const plainE = STOREYS.flatMap((k) => [[2, 1.4], [6, 1.9], [15.7, 1.6]].map(([u, w]) => ['E', u, w, up(k) + (u < 3 ? 0.5 : 1), u < 3 ? 2 : 1.5, k + 1]));
const LOGGIAS = [[8.6, 13.9], [18, 22]];
const loggia = {
  name: 'sofias-douka loggia', at: AT, seed: 30426, levels: 5, gf: 3.2, fh: 3.4, back: 0, first: 9, paint: CHALK,
  // three bays of the front on the avenue lie 1.7 m deep in the house
  ring: [[-30.7, -50.6, 2], [1.3, -45.3, 1], [-2.3, -23.1, 1], [-11.4, -24.58, 1], [-11.13, -26.26, 1], [-24.95, -28.5, 1], [-25.22, -26.82, 1], [-34.3, -28.3, 0]],
  frames: { E: { wall: 1 }, S: { wall: 6, from: [0, 0], to: [32.42, 0] }, L: { wall: 4 } },
  storeys: { 1: [[22.49, 'blind']], 2: [[9.22, 'blind']], 3: [[1.7, 'blind']], 4: [[14, 'blind']], 5: [[1.7, 'blind']], 6: [[9.2, 'blind']] },
  plain: [['E', 0, null, -0.8, 3.2, 0, FOOT], ['S', 0, 9.2, -0.8, 3.2, 0, FOOT], ['S', 23.2, null, -0.8, 3.2, 0, FOOT], ['L', 0, null, -0.8, 3.2, 0, 0xcfc4b4]],
  panes: [
    ...[...plainS, ...plainE].map((q) => pane(...q)), ...STOREYS.flatMap((k) => bays.map((u) => ['L', u - 1.8, u + 1.8, up(k) + 0.05, up(k) + 2.5, 0.04, FRENCH, 0, 2, k + 1])), ...STOREYS.flatMap((k) => LOGGIAS.map(([a, z]) => ['E', a + 0.5, z - 0.5, up(k) + 0.05, up(k) + 2.45, 0.04, FRENCH, 0, 2, k + 1])),
    ['L', 5.2, 8.8, 0, 2.7, 0.05, BIG, OFFICE, 2], ...[[2.2, 1.2], [6.2, 2.4], [26.2, 2.4], [30.2, 1.2]].map(([u, w]) => pane('S', u, w, 1, 1.6, 0)), ...[2, 6].map((u) => pane('E', u, 1.6, 1.1, 1.5, 0)), ['E', 10.4, 12.1, 0, 2.6, 0.06, DOOR], pane('E', 15.7, 1.6, 1.1, 1.5, 0), ['S', 3.4, 29, 17.1, 19.5, -2.45, BIG, OFFICE, 8, 5],
  ],
  boxes: [
    ...[...plainS, ...plainE].map(([f, u, w, y, h]) => around(f, u, w, y, h, TRIM)), ...STOREYS.flatMap((k) => [['S', 6.2], ['S', 26.2], ['E', 6], ['E', 15.7]].map(([f, u]) => [f, u - 1.75, u + 1.75, up(k) + 0.62, up(k) + 0.86, 0, 0.34, TRIM]).map((b) => (b[0] === 'E' ? ['E', b[1] + 0.6, b[2] - 0.6, ...b.slice(3)] : b))),
    // the narrow windows have a few balusters before them
    ...STOREYS.flatMap((k) => [['S', 2.2], ['S', 30.2], ['E', 2]].flatMap(([f, u]) => [[f, u - 0.85, u + 0.85, up(k) + 0.02, up(k) + 0.2, 0, 0.3, TRIM], [f, u - 0.8, u + 0.8, up(k) + 0.85, up(k) + 0.97, 0.08, 0.28, TRIM], ...range(5).map((q) => [f, u - 0.75 + q * 0.34, u - 0.61 + q * 0.34, up(k) + 0.2, up(k) + 0.86, 0.1, 0.24, TRIM])])),
    ...loggiaEnds.map((u) => ['L', u - 0.22, u + 0.22, -0.7, 16.5, 1.1, 1.78, TRIM]), ...range(4).map((k) => ['L', 0, 14, up(k) - 0.35, up(k), 0, 1.72, CHALK]), ['L', 0, 14, 16.2, 16.82, 0, 1.72, CHALK],
    ['S', 3, 29.4, 16.8, 19.9, -14, -2.5, CHALK], ['S', 2.8, 29.6, 19.9, 20.15, -14.2, -1.6, TRIM],
    ['S', 0, 32.42, 2.95, 3.2, 0, 0.16, TRIM], ['E', 0, 22.4, 2.95, 3.2, 0, 0.16, TRIM], ...[0.5, 1.05, 1.6, 2.15, 2.7].map((y) => ['E', 0, 22.4, y, y + 0.03, 0, 0.015, 0xa89885]),
    ...STOREYS.flatMap((k) => LOGGIAS.flatMap(([a, z]) => [['E', a, z, up(k) - 0.3, up(k), 0, 1.1, CHALK]])), ...LOGGIAS.flatMap(([a, z]) => [['E', a - 0.35, a, 2.9, 17, 0, 1.12, CHALK], ['E', z, z + 0.35, 2.9, 17, 0, 1.12, CHALK], ['E', a - 0.35, z + 0.35, 16.4, 17.5, 0, 1.14, CHALK]]),
    // balusters on the edge of the roof
    ['S', 0, 32.42, 17.55, 17.72, 0.1, 0.42, TRIM], ...spread(0.1, 32.1, 0.5, (u) => ['S', u, u + 0.2, 17, 17.55, 0.18, 0.36, TRIM]), ['E', 0, 22.4, 17.55, 17.72, 0.1, 0.42, TRIM], ...spread(0.1, 22, 0.5, (u) => ['E', u, u + 0.2, 17, 17.55, 0.18, 0.36, TRIM]),
    // the white fence of the garden
    ['S', 0, 32.4, -1.2, -0.3, 4.2, 4.42, STEEL], ...range(6).map((k) => ['S', k * 6.44, 0.2 + k * 6.44, -1.2, 1.2, 4.2, 4.42, 0xdcdad3]),
  ],
  rails: [...STOREYS.flatMap((k) => range(3).map((q) => ['L', loggiaEnds[q] + 0.22, loggiaEnds[q + 1] - 0.22, up(k), 0.95, 1.6, 'bars', STEEL])), ...STOREYS.flatMap((k) => LOGGIAS.map(([a, z]) => ['E', a, z, up(k), 0.95, 1.05, 'bars', STEEL])), ['S', 2.8, 29.6, 20.15, 0.8, -1.7, 'bars', STEEL], ['S', 0, 32.4, -0.35, 1.5, 4.3, 'bars', 0xdfe0dc], ['S', 1, 13, 17.2, 1.3, -0.5, 'plant', 0x8fa57c], ['S', 14.5, 29, 17.2, 0.9, -0.6, 'plant', 0x9ab088], ['L', 9.6, 13.4, up(2) + 0.1, 1.5, 1.45, 'plant', 0x7d936c]],
  cloths: [...[[3, 0], [3, 1], [1, 0], [1, 1]].map(([k, q]) => ['L', loggiaEnds[q] + 0.24, loggiaEnds[q + 1] - 0.24, up(k) + 3, 0.3, 0.75, BLUE, 1.35]), ...[[3, 6.2], [2, 26.2], [3, 26.2], [1, 6.2]].map(([k, u]) => ['S', u - 1.6, u + 1.6, up(k) + 2.65, 0.75, 0.45, BLUE, 0.06]), ['E', 8.7, 13.8, up(3) + 3, 0.2, 0.7, BLUE, 0.9], ['S', 14, 27, 19.7, 1.7, 0.6, BLUE, -2.4]],
  floors: [['S', [[0, 0], [32.42, 0], [32.42, -2.6], [0, -2.6]], 16.85, true, 0xb9b2a6]],
  sweeps: [{ path: [['S', 0], ['S'], ['E', 22.49]], col: TRIM, profile: [[0, 16.5], [0.25, 16.55], [0.3, 16.75], [0.6, 16.8], [0.6, 17], [0, 17.02]] }],
  hedges: [['S', 0.5, 9, 3.3, 1.7], ['S', 9.8, 12.6, 3.4, 1.1], ['S', 19.5, 22.5, 3.4, 1.2], ['S', 23.5, 31.8, 3.2, 1.7]],
  boards: [], pictures: {},
  street: [['thicket', 'S', 26.4, 2.6, 0.5], ['thicket', 'S', 5, 2.6, 0.65], ['thicket', 'E', 5.4, 1.4, 0.45], ...[3, 9, 15, 21].map((u) => ['clear', 'E', u, 2, 3.5, 'tree']), ...[7.5, 14, 20.5].map((u) => ['mulberry', 'E', u, 2, 1.2]),
    // The kerb has yellowish mulberries, but chunk.worker.js turns the mulberries of this square into orange trees: small planes come nearest.
    // The olive in the corner of the garden has no kind of its own.
    ...[2, 8, 14, 20, 26, 31].map((u) => ['clear', 'S', u, 7.5, 3.5, 'tree']), ...[-0.8, 5.4, 12.2, 18].map((u) => ['plane', 'S', u, 7.6, 0.62]), ['thicket', 'S', 30.2, 2.5, 1.25]],
  glows: [['L', 7, 1.2, 3, 2, 1.7, 1.2]],
};

const IVORY = 0xf6eddc, LIGHT = 0xfff8ea, IRON = 0x34322f, row = (k) => 3.6 + 3.3 * k;
const pairs = STOREYS.flatMap((k) => [['S', 3, 1.35], ['S', 5.1, 1.35], ['S', 22.6, 1.35], ['S', 24.6, 1.35], ['W', 2.7, 1.45], ['W', 4.7, 1.45], ['W', 18.6, 1.45], ['W', 20.6, 1.45]].map(([f, u, w]) => [f, u, w, row(k) + 1, 1.55, k + 1]));
const tall = STOREYS.flatMap((k) => [['S', 9.6], ['S', 11.6], ['S', 13.8], ['S', 15.9], ['S', 18.2], ['W', 8.6], ['W', 10.8], ['W', 13], ['W', 15.2]].map(([f, u]) => [f, u, 1.4, row(k) + (k ? 0.1 : 0.8), k ? 2.35 : 1.75, k + 1]));
const ionic = {
  name: 'sofias-douka ionic', at: AT, seed: 31671, levels: 6, gf: 3.6, fh: 3.3, back: 1, first: 9, paint: IVORY,
  ring: [[24.6, -41.9, 2], [24.2, -39.2, 2], [26.6, -38.8, 2], [26.3, -36.6, 2], [38, -34.8, 0], [35.1, -16.6, 1], [9.1, -21, 1], [12.7, -43.8, 0]],
  frames: { S: { wall: 5 }, W: { wall: 6 } },
  storeys: { 5: [[26.37, 'blind']], 6: [[23.08, 'blind']] },
  plain: [['S', 0, null, -1.9, 3.6, 0, 0xeee3cf], ['W', 0, null, -1.4, 3.6, 0, 0xeee3cf]],
  panes: [...[...pairs, ...tall].map((q) => pane(...q)), ...[3, 5.1, 22.6, 24.6].map((u) => pane('S', u, 1.3, 0.9, 1.8, 0)), ...[4.7, 8.6, 10.8, 13, 15.2, 18.6, 20.6].map((u) => pane('W', u, 1.5, 0.6, 1.6, 0)), ['W', 1.9, 3, 0.65, 3.05, 0.07, DOOR], ['S', 12.7, 15, 0.1, 2.8, 0.07, DOOR]],
  boxes: [
    ...[...pairs, ...tall].map(([f, u, w, y, h]) => around(f, u, w, y, h, LIGHT)), ...STOREYS.flatMap((k) => [['S', 1.9, 6.3], ['S', 21.3, 25.9], ['W', 1.3, 6], ['W', 17.4, 21.7]].map(([f, a, z]) => [f, a, z, row(k) + 0.55, row(k) + 0.82, 0, 0.4, LIGHT])),
    ...[1, 2, 3].flatMap((k) => [['S', 8.2, 20, row(k) - 0.3, row(k), 0, 1.7, LIGHT], ['S', 8.5, 19.7, row(k) - 0.5, row(k) - 0.3, 0, 1.35, LIGHT], ['W', 7.4, 16.4, row(k) - 0.3, row(k), 0, 1.4, LIGHT], ['W', 7.7, 16.1, row(k) - 0.5, row(k) - 0.3, 0, 1.05, LIGHT]]),
    // shutters that are down
    ...[[1, 'S', 13.8], [1, 'S', 15.9], [2, 'S', 18.2], [3, 'S', 11.6], [1, 'W', 10.8], [2, 'W', 8.6], [2, 'W', 13], [3, 'W', 15.2]].map(([k, f, u]) => [f, u - 0.7, u + 0.7, row(k) + 0.3, row(k) + 2.45, 0.08, 0.12, 0xddd5c6]), ...[[0, 'S', 22.6], [0, 'S', 24.6], [2, 'S', 24.6], [3, 'S', 5.1], [0, 'W', 18.6], [3, 'W', 20.6], [2, 'W', 4.7], [0, 'W', 8.6], [0, 'W', 10.8]].map(([k, f, u]) => [f, u - 0.68, u + 0.68, row(k) + 1, row(k) + 2.55, 0.08, 0.12, 0xcfc8bb]),
    // the porch on the avenue, with Ionic columns
    ['S', 8, 20.2, 3.05, 3.6, 0, 1.75, LIGHT], ['S', 7.9, 20.3, 3.6, 3.75, 0, 1.9, LIGHT], ['S', 8, 20.2, -1.9, 0.1, 0, 1.8, 0xdcd1bd], ...[8.6, 12, 16.1, 19.6].flatMap((u) => [['S', u - 0.38, u + 0.38, 2.75, 2.92, 1.15, 1.74, LIGHT], ['S', u - 0.28, u + 0.28, 2.92, 3.05, 1.15, 1.7, LIGHT]]),
    ...[['S', 7.2], ['S', 20.6], ['W', 6.7], ['W', 17]].map(([f, u]) => [f, u, u + 0.13, -0.5, 16.8, 0, 0.13, 0xf0ebe0]), ['W', 0, 23.08, 3.3, 3.6, 0, 0.16, LIGHT], ...[[0, 8.2], [0, 13.9], [0, 21.7], [1, 3.2]].map(([k, u]) => ['W', u, u + 0.85, row(k) - 0.75, row(k) - 0.15, 0.05, 0.4, 0xe3e1db]),
    ['S', 0, 26.2, -1.9, -0.95, 4.2, 4.42, 0xd8cebb], ...[[0.4, 12.5], [14.4, 26.1]].map(([a, z]) => ['S', a, z, -1, 0.75, 4.26, 4.33, 0x1d2123]), ['S', 0, 0.4, -1.9, 0.95, 4.15, 4.5, 0xeee6d6], ...[12.5, 14.1].map((u) => ['S', u, u + 0.3, -1.9, 0.9, 4.15, 4.5, 0xeee6d6]), ['S', 12.8, 14.1, -1.5, 0.6, 4.28, 4.32, 0x23282a],
  ],
  rails: [...[1, 2, 3].flatMap((k) => [['S', 8.2, 20, row(k), 0.9, 1.65, 'ornate', IRON], ['W', 7.4, 16.4, row(k), 0.9, 1.35, 'ornate', IRON]]), ['S', 0.1, 26.2, 17.2, 0.8, 0.1, 'ornate', IRON], ['W', 0.1, 23, 17.2, 0.8, 0.1, 'ornate', IRON]],
  sweeps: [{ path: [['W', 0], ['W'], ['S', 26.37]], col: LIGHT, profile: [[0, 16.3], [0.2, 16.35], [0.25, 16.6], [0.8, 16.68], [0.85, 17.05], [0, 17.1]] }],
  cloths: [['S', 8.4, 14, row(2) - 0.55, 1.5, 0.75, 0xeee9dc], ['S', 14.2, 19.8, row(2) - 0.55, 1.5, 0.45, 0xeee9dc], ['S', 11.5, 19.8, row(3) - 0.55, 1.5, 0.6, 0xe4ddcd]],
  rounds: [8.6, 12, 16.1, 19.6].map((u) => ['S', u, 1.45, 0.24, 0.1, 2.75, 0xfffaf0]),
  hedges: [['S', 0.6, 8, 3.6, 1.1], ['S', 20, 25.8, 3.5, 1.4], ['S', 21, 25.6, 2.3, 2.2], ['S', 9, 12, 3.6, 0.8], ['S', 16.5, 19.5, 3.6, 0.8]],
  boards: [], pictures: {},
  street: [['thicket', 'S', 2.2, 2.6, 0.75], ['thicket', 'S', 23.3, 2.6, 0.7]],
  glows: [['S', 13.9, 1.2, 2.8, 2, 1.7, 1.2]],
};

const GREY = 0xa19a8f, GREYER = 0xb3ada2, SAND = 0xb9a386, SANDY = 0xc6b295, OCHRE = 0xb39a76, deck = (k) => 4 + 3.2 * k;
/** A parapet of concrete with a row of holes in it. */
const holes = (col) => [240, 44, (g, w, h) => { ground(g, w, h, col); (g.fillStyle = '#5a5349'), g.fillRect(6, h * 0.26, 228, h * 0.5), (g.fillStyle = '#ece6d9'), range(17).forEach((k) => g.fillRect(8 + k * 13.6, h * 0.26, 7.4, h * 0.5)); }];
const parapet = (f, a, z, y, o, col, name) => [[f, a, z, y - 0.2, y + 0.9, o - 0.12, o, col], name];
const BALC = [...[1, 2, 3].map((k) => parapet('N', 4.4, 10, deck(k), 1.2, GREYER, 'grey')), ...[1, 2, 3].map((k) => parapet('N', 15.4, 23.8, deck(k), 1.25, SANDY, 'sand')), ...[12, 24.8].map((u) => parapet('N', u, u + 2.6, deck(0) + 0.1, 0.7, SANDY, 'sand')), parapet('N', 1.6, 4.4, deck(0) + 0.1, 0.7, GREYER, 'grey')];
const ORIELS = [[1.2, 4.4, GREYER], [11.7, 15.3, SAND], [24, 27.6, SAND]];
const greyAndSand = {
  name: 'sofias-douka oriels', at: AT, seed: 29815, levels: 5, gf: 4, fh: 3.2, back: 0, first: 9, paint: SAND,
  ring: [[-11.3, 33, 2], [-9.3, 32.8, 2], [-9.1, 25.6, 2], [-11, 24.8, 0], [-9.6, 14.2, 1], [18.1, 18.9, 0], [15.6, 38, 1], [-11.4, 40.9, 0]],
  frames: { N: { wall: 4 }, B: { wall: 6 } },
  storeys: { 4: [[10.9, 'blind', { tint: GREY }], [15.3, 'blind', { tint: SAND }], [24, 'blind', { tint: OCHRE }], [28.1, 'blind', { tint: SAND }]], 6: [[17, 'blind', { tint: 0xc3ae8c }], [27.16, 'blind', { tint: 0xc6ad8e }]] },
  plain: [['N', 0, 10.9, -0.8, 4, 0, GREY], ['N', 10.9, null, -0.8, 4, 0, SAND], ['B', 0, 17, -0.9, 4, 0, 0xc3ae8c], ['B', 17, null, -0.9, 4, 0, 0xc6ad8e]],
  panes: [
    ...[1, 2, 3].flatMap((k) => ORIELS.map(([a, z]) => pane('N', (a + z) / 2, z - a - 0.8, deck(k) + 0.85, 1.65, k + 1, WINDOW, 0.66))), ...[1, 2, 3].flatMap((k) => [[8.4, 1.8], [17.6, 2], [21.8, 2]].map(([u, w]) => pane('N', u, w, deck(k) + 0.1, 2.35, k + 1, FRENCH))),
    ...[[3, 2.2], [8.4, 2.4], [13.3, 2], [17.4, 1.9], [21.6, 1.9], [26, 2]].map(([u, w]) => pane('N', u, w, deck(0) + 0.95, 1.6, 1)), ...[[2.4, 2], [6, 2], [13.6, 2.6], [25.8, 2.6]].map(([u, w]) => pane('N', u, w, 1.5, 1.4, 0)), ['N', 8.8, 10.1, 0, 2.7, 0.06, DOOR], ['N', 18.4, 20.8, 0, 2.7, 0.06, DOOR],
    ['B', 18, 19.5, -0.5, 2.2, 0.05, DOOR], pane('B', 14.6, 1.9, 1.5, 1.5, 0), pane('B', 22.6, 1.8, 1.4, 1.5, 0), ...range(4).flatMap((k) => [...[3.4, 6.6, 10.2].map((u) => pane('B', u, 1.9, deck(k) + 0.05, 2.3, k + 1, FRENCH)), pane('B', 15, 2.2, deck(k) + 0.95, 1.5, k + 1, WINDOW, 0.97), pane('B', 19.4, 1.7, deck(k) + 0.95, 1.5, k + 1), pane('B', 24.2, 1.7, deck(k) + 0.95, 1.5, k + 1)]),
  ],
  boxes: [
    ...ORIELS.map(([a, z, col]) => ['N', a, z, deck(1) - 0.35, 16.85, 0, 0.6, col]), ...ORIELS.slice(1).map(([a, z]) => ['N', a - 0.35, z + 0.25, 16.2, 16.5, 0, 1, SANDY]), ['N', 1, 4.7, 16.2, 16.5, 0, 0.85, GREYER], ...[1, 2, 3].flatMap((k) => ORIELS.map(([a, z, col]) => around('N', (a + z) / 2, z - a - 0.8, deck(k) + 0.85, 1.65, col, 0.6))),
    ...BALC.map(([box]) => box), ...BALC.map(([[f, a, z, y, , o]]) => [f, a, z, y - 0.05, y + 0.2, 0, o + 0.02, 0xa89c8a]), ...BALC.flatMap(([[f, a, z, y, y1, o, , col]]) => [[f, a, a + 0.12, y, y1, 0, o, col], [f, z - 0.12, z, y, y1, 0, o, col]]),
    // the back: deep balconies full of plants, a bay beside them, brown blinds on the ground floor
    ...range(4).flatMap((k) => [['B', 1.2, 12.9, deck(k) - 0.22, deck(k), 0, 1.25, 0xcdb99a], ['B', 1.2, 12.9, deck(k), deck(k) + 0.75, 1.13, 1.25, 0xcdb99a], ['B', 1.2, 1.32, deck(k), deck(k) + 0.75, 0, 1.13, 0xcdb99a]]), ['B', 12.9, 17, 3.75, 16.9, 0, 0.9, 0xd2c49c], ...range(4).map((k) => around('B', 15, 2.2, deck(k) + 0.95, 1.5, 0xb9a988, 0.9)), around('B', 14.6, 1.9, 1.5, 1.5, 0xb9a988), around('B', 22.6, 1.8, 1.4, 1.5, 0xb89a86),
    ['B', 2.2, 5.2, 1.2, 3.1, 0, 0.06, 0x3f2c22], ['B', 7.9, 10, 1.3, 3, 0, 0.05, 0x9a8a6c], ['B', 8, 9.9, 1.4, 2.9, 0.05, 0.09, 0x4b382b], ['B', 8, 9.9, 1.75, 2.9, 0.09, 0.3, 0x4b382b], ['B', 0, 17, -0.9, 0.75, 0, 0.07, 0xb59d80], ...[5.4, 11, 14.2].map((u) => ['B', u, u + 1.3, -0.7, 0.55, 0.07, 0.1, 0x33271f]), ...[[6.1, 1.3], [12.3, 2.1]].map(([u, y]) => ['B', u, u + 0.95, y, y + 0.7, 0.05, 0.42, 0xe8e6e0]), ...[[0, 19.4], [2, 24.2], [3, 19.4], [1, 24.2]].map(([k, u]) => ['B', u - 0.85, u + 0.85, deck(k) + 1, deck(k) + 2.4, 0.08, 0.12, 0x6b4c3a]),
    // the edge of both roofs
    ['N', 0, 10.9, 16.7, 17.75, -0.15, 0.1, GREY], ['N', 10.9, 28.1, 16.7, 17.75, -0.15, 0.1, SAND], ['N', 15.5, 23.8, 16.4, 17.7, 0.1, 0.75, SANDY], ['N', 1.2, 4.4, 16.8, 18, 0.1, 0.62, GREYER],
    ['N', 10.85, 11, -0.6, 17, 0, 0.12, 0x8d8272], ['N', 0, 10.9, -0.7, 0.9, 0, 0.07, 0x8f887d], ['N', 10.9, 28.1, -0.7, 1.2, 0, 0.07, 0xc4b8a3],
    ['N', 18.45, 20.75, -0.1, 2.68, 0, 0.09, 0x2b2725], ['N', 8.85, 10.05, -0.1, 2.68, 0, 0.09, 0x2b2725], ['N', 16.6, 22.6, 2.95, 3.2, 0, 1, SANDY], ['N', 17.7, 18.3, -0.5, 2.95, 0, 0.25, 0xcfc4b0], ['N', 20.9, 21.5, -0.5, 2.95, 0, 0.25, 0xcfc4b0], ['N', 8.4, 10.5, 2.9, 3.1, 0, 0.6, GREYER], ['N', 8.5, 8.8, -0.5, 2.9, 0, 0.12, 0xd8d3c8],
    ...[[1, 13.5], [2, 13.5], [0, 13.3], [2, 25.8]].map(([k, u]) => ['N', u - (k ? 1.25 : 0.95), u + (k ? 1.25 : 0.95), deck(k) + 1, deck(k) + 2.5, k ? 0.68 : 0.08, k ? 0.72 : 0.12, 0x6e6353]), ['N', 16.7, 18.5, deck(1) + 0.4, deck(1) + 2.4, 0.08, 0.12, 0x6e5a40], ['N', 16.7, 18.5, deck(2) + 0.4, deck(2) + 2.4, 0.08, 0.12, 0x6e5a40],
  ],
  boards: [...BALC.map(([[f, a, z, y, y1, , o], name]) => [f, a + 0.05, z - 0.05, y + 0.32, y1 - 0.06, o + 0.03, name]), ['N', 15.7, 23.6, 16.95, 17.6, 0.78, 'sand'], ['N', 5, 10.6, 16.95, 17.6, 0.13, 'grey']],
  // the low iron fence along the kerb of the avenue
  rails: [['N', 0.2, 27.9, -0.1, 0.95, 4, 'bars', 0x3d3a36], ...range(4).flatMap((k) => [['B', 1.3, 12.8, deck(k) + 0.75, 0.35, 1.2, 'bars', 0x8f8a80], ['B', 1.4 + k, 11 + (k % 2), deck(k) + 0.45, 1.1, 1.05, 'plant', [0x8fa57c, 0x7d936c, 0x9ab088, 0x8fa57c][k]]])],
  street: [...range(5).map((k) => ['clear', 'N', 2 + 6 * k, 3, 4, 'tree']), ...[2.5, 8, 13.6, 24.6].map((u) => ['mulberry', 'N', u, 3.3, 0.85])],
  pictures: { grey: holes('#b3ada2'), sand: holes('#c6b295') },
  glows: [['N', 19.6, 1.3, 2.6, 2, 1.6, 1.1], ['N', 9.4, 1.2, 2, 2, 1.7, 1.2]],
};

const CEMENT = 0xb9b4aa, level = (k) => 3.6 + 3 * k;
const scribble = (pts, ink) => [220, 90, (g, w, h) => { ground(g, w, h, '#c4bfb5'); g.strokeStyle = ink, g.lineWidth = 3.5, g.lineCap = 'round'; for (const row of pts) g.beginPath(), row.forEach(([x, y], k) => (k ? g.quadraticCurveTo((row[k - 1][0] + 0.04) * w, (y - 0.25) * h, x * w, y * h) : g.moveTo(x * w, y * h))), g.stroke(); }];
const decks = {
  name: 'sofias-douka decks', at: AT, seed: 29778, levels: 6, gf: 3.6, fh: 3, back: 0, first: 9, paint: 0x77706a,
  ring: [[-23.3, 33.7, 2], [-21.4, 33.3, 2], [-20.7, 24.7, 2], [-18.6, 25.3, 2], [-18.6, 23.2, 2], [-23.8, 23, 0], [-24.7, 11.6, 1], [-9.6, 14.2, 0], [-11.2, 27, 2], [-13.8, 26.7, 2], [-14.8, 33.3, 2], [-11.3, 33, 0], [-11.4, 40.9, 1], [-22.7, 42.2, 0]],
  frames: { N: { wall: 6 }, B: { wall: 12 } },
  storeys: { 6: [[1.6, 'blind', { tint: CEMENT }], [13.7, 'blind', { tint: 0x6d665f }], [15.32, 'blind', { tint: CEMENT }]], 12: [[0.6, 'blind', { tint: CEMENT }], [10.8, 'flats'], [11.37, 'blind', { tint: CEMENT }]] },
  plain: [['N', 0, null, -0.8, 3.6, 0, 0xc4bfb5], ['B', 0, null, -0.8, 3.6, 0, CEMENT]],
  panes: [...range(5).flatMap((k) => [2.9, 7.6, 12.2].map((u) => pane('N', u, 1.9, level(k) + 0.05, 2.3, k + 1, FRENCH))), ['N', 0.9, 2.7, 1.5, 2.9, 0.06, WINDOW], ['N', 8.6, 10.4, 1.5, 2.9, 0.06, WINDOW], ['N', 11.6, 13.7, 1.5, 2.9, 0.06, WINDOW], ['N', 5, 7.4, 0, 2.8, 0.06, DOOR], ['B', 4.6, 6.2, 0, 2.5, 0.05, DOOR]],
  boxes: [
    ['N', 0, 0.35, 3.3, 18.6, 0, 0.5, CEMENT], ['N', 14.9, 15.32, 3.3, 18.6, 0, 0.5, CEMENT], ...range(5).flatMap((k) => [['N', 1.4, 13.9, level(k) - 0.3, level(k), 0, 1.45, 0xd6d2c9], ['N', 1.4, 13.9, level(k) + 0.9, level(k) + 1, 1.33, 1.47, 0xe6e3db], ['N', 1.4, 1.5, level(k), level(k) + 1, 0, 1.4, 0xd6d2c9], ['N', 13.8, 13.9, level(k), level(k) + 1, 0, 1.4, 0xd6d2c9], ...spread(1.5, 13.7, 0.26, (u) => ['N', u, u + 0.13, level(k), level(k) + 0.9, 1.36, 1.44, 0xe6e3db])]),
    ['N', 1.2, 14.1, 18.35, 18.65, 0, 1.5, 0xd6d2c9], ['N', 0.4, 14, 19.75, 19.95, 0.3, 0.5, 0xc8c3b9], ['N', 0.4, 14, 19.75, 19.95, -2.6, -2.4, 0xc8c3b9], ...spread(0.5, 13.8, 0.75, (u) => ['N', u, u + 0.12, 19.78, 19.93, -2.4, 0.3, 0xc8c3b9]), ...[0.5, 7, 13.7].map((u) => ['N', u, u + 0.2, 18.6, 19.75, 0.3, 0.5, 0xc8c3b9]),
    ['N', 0, 15.32, 2.98, 3.3, 0, 0.14, 0xd6d2c9], ['N', 5, 7.4, 0, 2.6, 0.07, 0.12, 0x2c2422], ['N', 4.7, 5, -0.4, 3, 0, 0.12, 0xdad6cd], ['N', 7.4, 7.7, -0.4, 3, 0, 0.12, 0xdad6cd], ['N', 11.6, 13.7, 1.5, 2.9, 0.07, 0.11, 0x5a5148], ...[2, 9.1, 12.4].map((u) => ['N', u - 0.7, u + 0.7, -0.1, 0.35, 0, 0.03, 0x3a3633]), ...[0.6, 7.9].map((u) => ['N', u, u + 2.4, 1.36, 1.46, 0, 0.12, 0xdad6cd]),
    ...[[1, 7.6], [3, 2.9], [4, 12.2], [2, 12.2]].map(([k, u]) => ['N', u - 0.95, u + 0.95, level(k) + 1, level(k) + 2.35, 0.08, 0.12, 0xb8b2a6]),
  ],
  rails: [['N', 0.2, 15.1, -0.1, 0.95, 4, 'bars', 0x3d3a36]],
  street: [...[2, 8, 14].map((u) => ['clear', 'N', u, 3, 4, 'tree']), ['mulberry', 'N', 4, 3.3, 0.8], ['mulberry', 'N', 8.2, 3.3, 0.8], ['mulberry', 'N', 11.8, 3.3, 0.85]],
  boards: [['N', 2.4, 4.5, 0.45, 1.3, 0.03, 'tag'], ['N', 8.2, 10.6, 0.4, 1.3, 0.03, 'tags']],
  pictures: { tag: scribble([[[0.05, 0.7], [0.18, 0.3], [0.24, 0.8], [0.36, 0.35], [0.45, 0.75], [0.6, 0.4], [0.72, 0.8], [0.9, 0.3]]], '#3c3f48'), tags: scribble([[[0.04, 0.4], [0.15, 0.2], [0.2, 0.5], [0.32, 0.25], [0.44, 0.45]], [[0.4, 0.85], [0.5, 0.55], [0.6, 0.85], [0.75, 0.6], [0.93, 0.85]]], '#4a4a55') },
  glows: [['N', 6.2, 1.2, 2.4, 2, 1.7, 1.2]],
};

const BUTTER = 0xe6dcc0, PLASTER = 0xeee7d6, ASH = 0x77777a;
const uppers = [2.6, 15.3], middle = [7, 8.95, 10.9];
const manor = {
  name: 'sofias-douka manor', at: AT, seed: 29786, levels: 2, gf: 5.4, fh: 4.7, back: 0, first: 9, style: 5, paint: BUTTER,
  ring: [[25.9, 20.3, 1], [43.5, 23.5, 1], [42.1, 35.3, 1], [23.7, 37.1, 0]],
  frames: { N: { wall: 0 }, E: { wall: 1 }, B: { wall: 2 } },
  storeys: { 0: [[17.89, 'blind']], 1: [[11.88, 'blind']], 2: [[18.49, 'blind']] },
  plain: ['N', 'E', 'B'].map((f) => [f, 0, null, -0.8, 5.4, 0, 0xddd3be]),
  panes: [
    ...uppers.flatMap((u) => [pane('N', u, 1.2, 6, 2.6, 1), pane('N', u, 1.2, 2.2, 2.4, 0)]), ...middle.map((u, k) => pane('N', u, k === 1 ? 1.45 : 1.15, 5.7, 2.9, 1, FRENCH, 0.32)), pane('N', 7, 1.1, 2.2, 2.4, 0, WINDOW, 0.32), pane('N', 10.9, 1.1, 2.2, 2.4, 0, WINDOW, 0.32), ...middle.map((u) => pane('N', u, 1, 11.2, 1.7, 2, WINDOW, 0.32)),
    ...['E', 'B'].flatMap((f) => (f === 'E' ? [2.4, 5.9, 9.5] : [2.5, 7, 11.5, 16]).flatMap((u) => [pane(f, u, 1.2, 6, 2.6, 1), pane(f, u, 1.2, 2.2, 2.4, 0)])),
  ],
  boxes: [
    // the middle comes forward a little and goes a storey higher
    ['N', 5.3, 12.6, 1.55, 10.1, 0, 0.25, BUTTER], ['N', 5.3, 12.6, 10.1, 14.1, -5.5, 0.25, BUTTER], ['N', 4.9, 13, 13.6, 14.05, -5.8, 0.75, PLASTER], ['N', 5.3, 12.6, 14.05, 14.2, -5.5, 0.3, PLASTER], ...[5.3, 7.5, 9.8, 11.7].map((u, k) => ['N', u, u + (k % 3 ? 0.6 : 0.9), 14.1, 14.95, -0.1, 0.35, PLASTER]),
    ...['N', 'E', 'B'].flatMap((f) => { const l = { N: 17.89, E: 11.88, B: 18.49 }[f]; return [[f, 0, l, -0.7, 1.55, 0, f === 'N' ? 0.3 : 0.12, ASH], [f, 0, l, 5.05, 5.5, 0, 0.2, PLASTER], [f, -0.05, l, 9.6, 10.1, 0, 0.7, PLASTER], [f, 0, l, 10.1, 10.35, 0, 0.3, PLASTER], [f, 0, l, 11.1, 11.25, 0, 0.32, PLASTER], [f, 0.05, 0.75, 1.55, 9.6, 0, 0.14, PLASTER], [f, l - 0.75, l - 0.05, 1.55, 9.6, 0, 0.14, PLASTER]]; }),
    ...[[0, 1.4], [3.6, 5.1], [12.8, 14.2], [16.5, 17.89]].map(([a, z]) => ['N', a, z, 10.3, 11.15, 0, 0.26, PLASTER]), ...[[1.5, 3.5], [14.3, 16.4]].flatMap(([a, z]) => spread(a, z, 0.35, (u) => ['N', u, u + 0.14, 10.35, 11.12, 0.05, 0.2, PLASTER])), ['E', 0, 11.88, 10.3, 11.15, 0, 0.2, PLASTER], ['B', 0, 18.49, 10.3, 11.15, 0, 0.2, PLASTER],
    ...uppers.flatMap((u) => [[6, 2.6], [2.2, 2.4]].flatMap(([y, h]) => [around('N', u, 1.2, y, h, PLASTER), ['N', u - 1.05, u + 1.05, y + h + 0.15, y + h + 0.4, 0, 0.3, PLASTER]])), ...uppers.flatMap((u) => [['N', u - 1.1, u + 1.1, 5.45, 5.65, 0, 0.6, PLASTER], ['N', u - 1, u - 0.75, 5, 5.45, 0, 0.45, PLASTER], ['N', u + 0.75, u + 1, 5, 5.45, 0, 0.45, PLASTER]]),
    ...middle.flatMap((u, k) => [around('N', u, k === 1 ? 1.45 : 1.15, 5.7, 2.9, 0x7a3324, 0.25), around('N', u, 1, 11.2, 1.7, 0x7a3324, 0.25)]),
    // pilasters, columns beside the great window, and the gable over it
    ...[5.35, 6, 11.75, 12.2].flatMap((u) => [['N', u, u + 0.32, 1.55, 5.05, 0.25, 0.42, PLASTER], ['N', u, u + 0.32, 5.5, 9.1, 0.25, 0.42, PLASTER], ['N', u - 0.05, u + 0.37, 8.9, 9.15, 0.25, 0.48, PLASTER]]), ...[7.85, 9.75].flatMap((u) => [['N', u, u + 0.3, 5.6, 8.7, 0.3, 0.62, PLASTER], ['N', u - 0.07, u + 0.37, 8.7, 8.95, 0.28, 0.7, PLASTER]]), ...[5.4, 7.7, 9.85, 12.1].map((u) => ['N', u, u + 0.4, 10.6, 13.6, 0.25, 0.4, PLASTER]),
    ['N', 5.2, 12.7, 9.15, 9.6, 0.2, 0.75, PLASTER], ...range(6).map((k) => ['N', 7.5 + k * 0.24, 10.4 - k * 0.24, 10.1 + k * 0.09, 10.19 + k * 0.09, 0.25, 0.85, PLASTER]), ['N', 5.5, 12.4, 5.3, 5.62, 0.2, 1.15, PLASTER], ...[6.1, 7.7, 9.9, 11.6].map((u) => ['N', u, u + 0.3, 4.75, 5.3, 0.25, 0.95, PLASTER]),
    // the red wooden door between two half columns
    ['N', 8.25, 9.65, 0.5, 3.6, 0.25, 0.36, 0x8a3a24], ['N', 8.92, 8.98, 0.5, 2.9, 0.36, 0.39, 0x5a2216], ['N', 8.4, 9.5, 3, 3.45, 0.36, 0.38, 0x31302f], ...[7.85, 9.7].flatMap((u) => [['N', u, u + 0.35, 0.5, 4.3, 0.25, 0.62, PLASTER], ['N', u - 0.08, u + 0.43, 4.3, 4.6, 0.25, 0.75, PLASTER]]), ['N', 7.7, 10.2, 4.55, 4.8, 0.25, 0.85, PLASTER], ['N', 7.6, 10.3, -0.6, 0.2, 0.25, 1.3, 0xd9d3c6], ['N', 7.8, 10.1, 0.2, 0.5, 0.25, 0.95, 0xd9d3c6],
    // joints of the stone below, and the windows of the basement
    ...range(6).flatMap((k) => [['N', 0.8, 5.2], ['N', 12.7, 17.1]].map(([f, a, z]) => [f, a, z, 2 + k * 0.5, 2.03 + k * 0.5, 0, 0.012, 0xb09d78])), ...[2.6, 6.6, 11.3, 15.3].map((u) => ['N', u - 0.6, u + 0.6, 0.5, 1.1, 0.28, 0.33, 0x2d2d30]),
  ],
  street: [...[1, 6, 11, 17].map((u) => ['clear', 'N', u, 3, 4, 'tree']), ['mulberry', 'N', 11.2, 3.3, 0.8]],
  rails: [['N', 0.2, 17.7, -0.1, 0.95, 4, 'bars', 0x3d3a36], ...uppers.map((u) => ['N', u - 1.05, u + 1.05, 5.65, 0.8, 0.55, 'ornate', 0x2c3138]), ['N', 5.6, 12.3, 5.62, 0.8, 1.08, 'ornate', 0x2c3138]],
  boards: [], pictures: {},
  glows: [['N', 9, 1.6, 2.4, 2, 1.6, 1]],
};

const LINEN = 0xd3c7b6;
const cottage = {
  name: 'sofias-douka cottage', at: AT, seed: 29783, levels: 2, gf: 3.8, fh: 3.7, back: 0, first: 9, style: 5, paint: LINEN,
  ring: [[18.1, 18.9, 1], [25.9, 20.3, 0], [23.7, 37.1, 1], [15.6, 38, 0]],
  frames: { N: { wall: 0 }, B: { wall: 2 } }, storeys: { 0: [[7.92, 'blind']], 2: [[8.15, 'blind']] },
  plain: [['N', 0, null, -0.8, 3.8, 0, LINEN], ['B', 0, null, -0.8, 3.8, 0, LINEN]],
  panes: [pane('N', 1.7, 1.05, 3.9, 2.4, 1, FRENCH), pane('N', 6.1, 1.05, 3.9, 2.4, 1, FRENCH), pane('N', 1.4, 1, 0.7, 2, 0), pane('N', 6.4, 1, 0.7, 2, 0), ['N', 3.35, 4.45, 0.15, 2.7, 0.07, DOOR], pane('B', 2.2, 1.1, 1, 1.7, 0), pane('B', 5.8, 1.1, 1, 1.7, 0), pane('B', 2.2, 1.1, 4.6, 1.7, 1), pane('B', 5.8, 1.1, 4.6, 1.7, 1)],
  boxes: [
    ...[[1.7, 1.05, 3.9, 2.4], [6.1, 1.05, 3.9, 2.4], [1.4, 1, 0.7, 2], [6.4, 1, 0.7, 2], [3.9, 1.1, 0.15, 2.55]].flatMap(([u, w, y, h]) => [around('N', u, w, y, h, PLASTER), ['N', u - w / 2 - 0.25, u + w / 2 + 0.25, y + h + 0.13, y + h + 0.3, 0, 0.2, PLASTER]]),
    ...[1.7, 6.1].flatMap((u) => [['N', u - 1.25, u + 1.25, 3.66, 3.84, 0, 0.85, PLASTER], ['N', u - 0.9, u - 0.65, 3.25, 3.66, 0, 0.55, PLASTER], ['N', u + 0.65, u + 0.9, 3.25, 3.66, 0, 0.55, PLASTER]]), ['N', 0, 7.92, 3.45, 3.62, 0, 0.1, PLASTER], ['N', 0, 7.92, -0.7, 0.45, 0, 0.1, 0xbdb3a3], ['N', 3.2, 4.6, -0.6, 0.15, 0, 0.5, 0xd9d3c6],
    ['N', 0, 7.92, 7.2, 7.55, 0, 0.5, PLASTER], ...spread(0.15, 7.6, 0.35, (u) => ['N', u, u + 0.16, 7, 7.2, 0, 0.35, PLASTER]), ...[[0, 1], [2.3, 3], [4.8, 5.5], [6.9, 7.92]].map(([a, z]) => ['N', a, z, 7.5, 8.35, 0, 0.25, PLASTER]), ...[[1, 2.3], [3, 4.8], [5.5, 6.9]].flatMap(([a, z]) => spread(a + 0.12, z - 0.26, 0.32, (u) => ['N', u, u + 0.14, 7.55, 8.25, 0.05, 0.2, PLASTER])), ['N', 0, 7.92, 8.25, 8.4, 0, 0.3, PLASTER],
  ],
  street: [...[1, 6].map((u) => ['clear', 'N', u, 3, 4, 'tree']), ['mulberry', 'N', 5.2, 3.3, 0.8]],
  rails: [['N', 0.1, 7.8, -0.1, 0.95, 4, 'bars', 0x3d3a36], ...[1.7, 6.1].map((u) => ['N', u - 1.25, u + 1.25, 3.84, 0.95, 0.8, 'ornate', 0x23262b])],
  boards: [], pictures: {},
};

const SALMON = 0xc6a496, SHADOW = 0xae8d80, MARBLE = 0xddd8ce, BLACK = 0x26262a, floorAt = (k) => 4 + 2.95 * k;
const ORIEL = [10, 18.6, 28], PAIRS = [2.7, 5.7, 33.7, 37.5], SINGLE = [14.1, 23], DECKS = [[1.4, 7], [12.5, 15.7], [21.4, 24.6], [31.9, 39.3]];
const salmon = {
  name: 'sofias-douka salmon', at: AT, seed: 29779, levels: 6, gf: 4, fh: 2.95, back: 0, first: 9, paint: SALMON,
  ring: [[-65.2, 4.7, 1], [-24.7, 11.6, 0], [-23.8, 23, 2], [-27, 22.5, 2], [-27, 28.6, 2], [-23.4, 28.6, 2], [-23.3, 33.7, 0], [-33.4, 34.2, 2], [-33.5, 26.9, 2], [-34.7, 26.9, 2], [-34.8, 22.5, 2], [-44.6, 21, 2], [-45.2, 23.3, 2], [-56.1, 21.8, 2], [-57.5, 28.4, 0], [-68.9, 27.3, 2]],
  frames: { N: { wall: 0 } }, storeys: { 0: [[41.08, 'blind']] },
  plain: [['N', 0, null, -1.6, 4, 0, SALMON]],
  panes: [
    ...range(5).flatMap((k) => [...PAIRS, ...SINGLE].map((u) => (k > 0 && k < 4 ? pane('N', u, 1.3, floorAt(k) + 0.05, 2.3, k + 1, FRENCH) : pane('N', u, 1.3, floorAt(k) + 0.65, 1.55, k + 1)))),
    ...range(4).flatMap((k) => ORIEL.map((u) => pane('N', u, 1.7, floorAt(k) + 0.75, 1.7, k + 1, WINDOW, 0.97))), ...ORIEL.map((u) => pane('N', u, 1.3, floorAt(4) + 1.3, 0.85, 5)),
    ...[2.7, 5.4, 14.1, 18.6, 23, 28, 33.7, 37.5].map((u) => pane('N', u, 1.3, 1.75, 1.6, 0)),
  ],
  boxes: [
    ...ORIEL.flatMap((u) => [['N', u - 1.7, u + 1.7, 3.75, floorAt(4) + 0.95, 0, 0.9, SALMON], ...range(5).map((k) => ['N', u - 1.78, u + 1.78, floorAt(k) + 0.35, floorAt(k) + 0.5, 0, 0.98, SHADOW]), ['N', u - 1.8, u + 1.8, 3.6, 3.78, 0, 1, SHADOW]]),
    ...[1, 2, 3].flatMap((k) => DECKS.flatMap(([a, z]) => [['N', a, z, floorAt(k) - 0.22, floorAt(k) + 0.3, 0, 1.1, SALMON], ['N', a + 0.25, z - 0.25, floorAt(k) - 0.5, floorAt(k) - 0.22, 0, 0.8, SHADOW], ['N', a - 0.04, z + 0.04, floorAt(k) + 0.3, floorAt(k) + 0.37, 0.95, 1.14, SHADOW]])),
    ['N', 0, 41, 3.6, 3.75, 0, 0.12, SHADOW], ['N', 0, 41, floorAt(4) + 0.3, floorAt(4) + 0.42, 0, 0.12, SHADOW],
    ['N', -0.05, 41.08, 18.45, 18.85, 0, 0.95, 0xe2d6c8], ['N', 0, 41, 18.2, 18.45, 0, 0.45, SHADOW],
    // the marble foot with the barred windows of the basement, and the door in its marble frame between two pots
    ['N', 0, 7.2, -1.5, 1.25, 0, 0.08, MARBLE], ['N', 9.4, 41, -1.5, 1.25, 0, 0.08, MARBLE], ...[1.6, 3.7, 5.6, 13.2, 15, 18, 20, 23, 27, 29, 33, 35.5, 38].map((u) => ['N', u - 0.55, u + 0.55, 0.25, 0.9, 0.08, 0.1, 0x4a3330]),
    ['N', 7.2, 7.75, -1.5, 3.1, 0, 0.3, MARBLE], ['N', 8.85, 9.4, -1.5, 3.1, 0, 0.3, MARBLE], ['N', 7.1, 9.5, 2.8, 3.25, 0, 0.42, MARBLE], ['N', 7.75, 8.85, -0.3, 2.8, 0, 0.06, 0x2a211d], ['N', 7.1, 9.5, -1.4, 0.02, 0, 0.6, 0xc9c3b7],
  ],
  rails: [['N', 0.2, 5.4, -0.1, 0.95, 4, 'bars', 0x3d3a36], ['N', 24, 40.5, -0.1, 0.95, 4, 'bars', 0x3d3a36], ...[1, 2, 3].flatMap((k) => DECKS.map(([a, z]) => ['N', a + 0.03, z - 0.03, floorAt(k) + 0.37, 0.6, 1.05, 'ornate', BLACK])), ['N', 6.5, 40.6, 18.85, 0.9, 0.75, 'bars', BLACK], ['N', 8, 19, 18.85, 1.7, 0.5, 'plant', 0x7f9a62], ['N', 19.5, 31, 18.85, 2.1, 0.5, 'plant', 0x9aa562], ['N', 31.5, 40.4, 18.85, 1.7, 0.5, 'plant', 0x7f9a62]],
  boards: [], pictures: {},
  street: [...range(7).map((k) => ['clear', 'N', 3 + 6 * k, 3, 4, 'tree']), ...[0.7, 4.5, 11.4, 16, 20.5, 25, 29.5, 34, 38.5].map((u, i) => ['mulberry', 'N', u, 3.4, [1, 0.85, 0.9][i % 3]]), ['bush', 'N', 6.7, 0.7, 0.6], ['bush', 'N', 9.95, 0.7, 0.6]],
  glows: [['N', 8.3, 1.2, 2.2, 2, 1.7, 1.2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '20_26': { 30426: glazed(loggia), 31671: glazed(ionic) }, '20_27': { 29815: rise(glazed(greyAndSand, '#cdc5b4', '#6a5948'), 0.5, ['N']), 29778: rise(glazed(decks), 0.75, ['N']), 29786: rise(glazed(manor, '#7a3a2a'), 0.35), 29779: rise(glazed(salmon, '#e4dfd6', '#7d5f57'), 0.9), 29783: rise(glazed(cottage), 0.4, ['N']) } };
