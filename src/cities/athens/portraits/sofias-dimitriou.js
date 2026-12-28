// Βασιλίσσης Σοφίας with Καραολή & Δημητρίου, across from the Byzantine museum, measured on panoramas of 2021 and 2022 (Mapillary 157843710203158, 670483357705440, 529722445424042, 1639659139744730, 835792741147409),
// the side street and the trees on 145586517968219, 496675618859996, 532465768448183, 797847084589747 and 211395774492148.
// The garden across the side street has no house on the map: a front carries nothing so far out,
// so only its hedge and its cypresses are there, not its white posts and dark panels.
import { BIG, DOOR, OFFICE, WINDOW, ground } from './draw.js';

const AT = [839, -16], FRENCH = 3;
const range = (n) => Array.from({ length: n }, (_, k) => k);

/** The windows of the wall shader sit small in the middle of a bay; here each pane is a window to its very edges, so it is drawn. */
const leaves = (n, state, frame) => (g, w, h) => {
  ground(g, w, h, frame); const a = 5, b = 5, f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#55626c'), f.addColorStop(0.5, '#2b3239'), f.addColorStop(1, '#414b54'), (g.fillStyle = f), g.fillRect(a, b, w - 2 * a, h - 2 * b);
  if (state === 'c') { (g.fillStyle = '#c9bda4'), g.fillRect(a, b, (w - 2 * a) * 0.36, h - 2 * b), g.fillRect(w * 0.66, b, w * 0.34 - a, h - 2 * b), (g.fillStyle = 'rgba(80,66,48,.3)'); for (let x = a + 3; x < w - a; x += 7) if (x < w * 0.38 || x > w * 0.66) g.fillRect(x, b, 2, h - 2 * b); }
  (g.fillStyle = frame); for (let k = 1; k < n; k++) g.fillRect((w * k) / n - 3, 0, 6, h);
  const shut = { h: 0.45, s: 0.93 }[state] ?? 0.12; (g.fillStyle = '#c4c0b4'), g.fillRect(a, b, w - 2 * a, (h - 2 * b) * shut), (g.fillStyle = 'rgba(60,58,52,.35)'); for (let y = b; y < b + (h - 2 * b) * shut; y += 5) g.fillRect(a, y, w - 2 * a, 1.5);
};
const glazed = (p, frame = '#e6e3da') => {
  const drawn = p.panes.filter((q) => q[6] === WINDOW || q[6] === FRENCH), boards = [], pictures = {};
  drawn.forEach(([f, a, z, y0, y1, o, , , n = 1, k = 0], i) => range(n).forEach((j) => {
    const w = (z - a) / n, edge = n > 1 ? 0.25 : 0, m = Math.min(4, Math.max(2, Math.round((w - 2 * edge) / 0.7))), state = 'dchdsdchsd'[(i * 3 + j * 7 + k * 5) % 10], name = `w${m}${state}${y1 - y0 > 2.2 ? 't' : ''}`;
    pictures[name] ??= [m * 38, y1 - y0 > 2.2 ? 116 : 84, leaves(m, state, frame)], boards.push([f, a + j * w + edge, a + (j + 1) * w - edge, y0, y1, o, name, state === 'c' && (i + k) % 2 ? 0.35 : 0]);
  }));
  return { ...p, panes: p.panes.filter((q) => !drawn.includes(q)), boards: [...p.boards, ...boards], pictures: { ...p.pictures, ...pictures } };
};
const pane = (f, u, wide, y, high, storey, layer = WINDOW) => [f, u - wide / 2, u + wide / 2, y, y + high, 0.07, layer, 0, 1, storey];
const around = (f, u, wide, y, high, col) => [f, u - wide / 2 - 0.12, u + wide / 2 + 0.12, y - 0.12, y + high + 0.12, 0, 0.05, col];

const YELLOW = 0xfcf6e6, WHITE = 0xfffcf4, STONE = 0xe6dccb, up = (k) => 4 + 3.1 * k;
const small = range(4).flatMap((k) => [['E', 2.6, 1.7], ['E', 16, 1.1], ['E', 28.3, 1], ['S', 1.5, 1.4], ['S', 13.4, 1.7]].map(([f, u, w]) => [f, u, w, up(k) + 0.95, 1.4, k + 1])), wide = range(4).flatMap((k) => [['E', 7.2], ['E', 11.6], ['E', 19.6], ['E', 24.6], ['S', 4.9], ['S', 8.6]].map(([f, u]) => [f, u, 2, up(k) + 0.05, 2.35, k + 1, FRENCH]));
const TAN = 0xd9a878;
const BALCONIES = [['E', 5.3, 13.7, 1.5], ['E', 17.4, 26.8, 1.5], ['S', 3, 10.6, 1.5]];
const flats = {
  name: 'sofias-dimitriou flats', at: AT, seed: 6755, levels: 6, gf: 4, fh: 3.1, back: 1, first: 9, paint: YELLOW,
  ring: [[-34.6, -37.9, 0], [-18.5, -42.6, 1], [-10.2, -14.4, 1], [-26.3, -9.7, 0]],
  frames: { E: { wall: 1 }, S: { wall: 2 } },
  storeys: { 1: [[29.4, 'blind']], 2: [[16.77, 'blind']] },
  plain: [['E', 0, null, -1.95, 4, 0, YELLOW], ['S', 0, null, -1.95, 4, 0, YELLOW]],
  panes: [
    ...[...small, ...wide].map((q) => pane(...q)), ['E', 1.7, 3.5, 1.7, 3.1, 0.07, WINDOW], ['E', 14.5, 16.6, 0, 2.7, 0.07, DOOR], ['E', 11, 12.5, 1, 2.8, 0.07, WINDOW], ['E', 7, 9.4, 1.2, 3, 0.07, WINDOW], ['S', 0.8, 2.2, 1.7, 3.1, 0.07, WINDOW], ['S', 3.8, 5.8, 0.6, 3, 0.07, BIG, OFFICE], ['S', 7.4, 9.6, 0.6, 3, 0.07, BIG, OFFICE], ['S', 12.5, 14.3, 1.7, 3.1, 0.07, WINDOW],
  ],
  boxes: [
    ...small.map(([f, u, w, y, h]) => around(f, u, w, y, h, WHITE)), ...[['E', 2.6, 1.8, 1.7, 1.4], ['S', 13.4, 1.8, 1.7, 1.4]].map((q) => around(...q, WHITE)),
    ['E', 0, 29.4, -1.95, 0.95, 0, 0.1, STONE], ['S', 0, 16.77, -1.95, 0.95, 0, 0.1, STONE],
    // the cabinet of the power company stands against the wall
    ['E', 0.9, 1.9, -1.4, 0.2, 0.1, 0.55, 0x1f5a41], ['E', 0.8, 2, -1.6, -1.35, 0.1, 0.6, 0x9a5544],
    ...BALCONIES.flatMap(([f, a, z, o]) => range(4).map((k) => [f, a, z, up(k) - 0.3, up(k), 0, k ? o : 1, WHITE])),
    // under the balconies the wall is tan, with a terrace before it
    ['E', 5.3, 13.7, 0, 3.65, 0, 0.04, TAN], ['E', 17.4, 26.8, 0, 3.65, 0, 0.04, TAN], ['E', 5.3, 13.7, -1.95, 0, 0.1, 1.5, STONE], ['E', 17.4, 26.8, -1.95, 0, 0.1, 1.5, STONE],
    ...[18.6, 21.8].map((u) => ['E', u, u + 1.7, 0.4, 2.7, 0.04, 0.1, 0xefece4]), ...[5.4, 13.35, 17.5, 26.4].map((u) => ['E', u, u + 0.3, 0, 3.7, 1.1, 1.4, WHITE]),
    ['E', 14.2, 14.45, 0, 3, 0, 0.16, WHITE], ['E', 16.65, 16.9, 0, 3, 0, 0.16, WHITE], ['E', 14.2, 16.9, 2.8, 3.05, 0, 0.5, WHITE], ...[27.3, 27.95, 28.6].map((u) => ['E', u, u + 0.4, 1.3, 1.8, 0, 0.05, 0xc9c5bb]),
    ...[[1, 3.9], [3, 3.9], [0, 4.7]].map(([k, u]) => ['E', u, u + 0.8, up(k) + 0.2, up(k) + 0.75, 0.05, 0.36, 0xe8e6e0]),
    // white shutters
    ...[[0, 7.2], [1, 11.6], [2, 7.2], [2, 19.6], [3, 24.6], [1, 24.6]].map(([k, u]) => ['E', u - 1, u + 1, up(k) + 0.7, up(k) + 2.4, 0.08, 0.12, 0xe9e6dc]), ...[[1, 4.9], [3, 8.6]].map(([k, u]) => ['S', u - 1, u + 1, up(k) + 0.4, up(k) + 2.4, 0.08, 0.12, 0xe9e6dc]),
    // balusters along the edge of the roof on the avenue
    ['S', 0, 16.77, 16.4, 16.62, 0, 0.35, WHITE], ['S', 0, 16.77, 17.15, 17.35, 0, 0.3, WHITE], ...range(42).map((k) => ['S', 0.15 + k * 0.395, 0.33 + k * 0.395, 16.6, 17.16, 0.06, 0.22, WHITE]),
    // the garden on the avenue: hedge, wall and white gate posts
    ['S', 0, 16.6, -1.98, -1.55, 4.6, 4.85, 0xd8d0c2], ['S', 13.9, 15.4, -1.8, 0, 4.92, 5.4, 0xdcd6ca], ['S', 13.85, 15.45, 0, 0.08, 4.86, 5.45, 0x8a4436], ['S', 13.85, 15.45, -1.98, -1.72, 4.86, 5.5, 0x8a4436], ...[4.6, 7.4].map((u) => ['S', u, u + 0.6, -1.98, 0.55, 4.45, 5, 0xf0ebe0]), ['S', 16.45, 16.7, -1.98, -1.55, 0.2, 4.85, 0xd8d0c2],
    // what one sees through the leaves of the hedge is dark
    ...[[0.1, 4.6], [8, 16.3]].map(([a, z]) => ['S', a, z, -1.6, -0.1, 4.2, 4.5, 0x35452c]), ['S', 15.9, 16.3, -1.6, -0.1, 0.4, 4.4, 0x35452c],
  ],
  rails: [['E', 5.4, 13.6, 0, 0.95, 1.46, 'ornate', 0xf6f4ee], ['E', 17.5, 26.7, 0, 0.95, 1.46, 'ornate', 0xf6f4ee], ['S', 9, 16.8, -1.9, 0.95, 6.8, 'bars', 0x2c3a33], ['E', -2, 5, -1.6, 1.7, 18.6, 'bars', 0xd9dad6], ['S', 0.2, 4.5, -1.55, 1.35, 4.62, 'bars', 0xe9e5da], ['S', 8.1, 16.6, -1.55, 1.35, 4.62, 'bars', 0xe9e5da], ['E', -4.8, -0.3, -1.55, 1.35, 0, 'bars', 0xf4f1e8], ...[4.56, 4.7, 4.82].flatMap((o, k) => [['S', 0.1 + k * 0.1, 4.5, -1.7, 1.75 + k * 0.06, o, 'plant', 0x8fa57c], ['S', 8 + k * 0.2, 16.4 + k * 0.1, -1.7, 1.85 - k * 0.06, o, 'plant', [0x7d936c, 0x9ab088, 0x8fa57c][k]]]), ['E', -4.75, -0.5, -1.6, 1.7, -0.2, 'plant', 0x8fa57c], ['E', -4.6, -0.4, -1.6, 1.6, 0.06, 'plant', 0x7d936c], ...BALCONIES.flatMap(([f, a, z, o]) => range(4).map((k) => [f, a, z, up(k), 0.95, (k ? o : 1) - 0.04, 'ornate', 0xf6f4ee])), ['S', 5.2, 7.4, -1.85, 2.1, 4.72, 'ornate', 0xf6f4ee], ['S', 3.2, 10.4, up(3) + 0.3, 1.1, 1.5, 'plant', 0x8fa57c], ['E', 5.6, 13.4, up(3) + 0.3, 1.2, 1.5, 'plant', 0x8fa57c], ['E', 5.8, 12, up(2) + 0.4, 0.9, 1.5, 'plant', 0x9ab088], ['E', 0.3, 29.2, 16.8, 0.8, 0.2, 'ornate', 0xf6f4ee]],
  sweeps: [{ path: [['S', 0], ['S'], ['E', 29.4]], col: WHITE, profile: [[0, 16], [0.4, 16.1], [0.65, 16.25], [0.65, 16.42], [0, 16.45]] }],
  cloths: [['E', 17.6, 26.6, up(2) - 0.35, 1.4, 0.35, 0xe3dcc9], ['S', 3.2, 10.4, up(3) + 2.75, 1.4, 0.7, 0xb98f6a]],
  hedges: [['S', 0.4, 4.2, 3, 2.2], ['S', 9, 14.5, 2.6, 2.6], ['E', 10.5, 13.8, 3.9, 0.7], ['E', 17.5, 22, 3.9, 0.7]],
  boards: [['S', 13.95, 15.35, -1.65, -0.03, 5.42, 'cabinet']],
  pictures: { cabinet: [150, 174, (g, w, h) => {
    ground(g, w, h, '#d9d4ca'), (g.fillStyle = 'rgba(120,112,100,.35)'), g.fillRect(0, h * 0.86, w, h * 0.14), g.fillRect(w * 0.49, 0, 2, h), (g.fillStyle = '#6d6961');
    for (const y of [0.32, 0.74]) for (const x of [0.12, 0.6]) range(9).forEach((k) => g.fillRect(w * x + k * 5, h * y, 2.5, h * 0.13));
    (g.lineCap = 'round'), (g.lineWidth = 5), (g.strokeStyle = '#3f74a8'), g.beginPath(), g.moveTo(w * 0.17, h * 0.66), g.bezierCurveTo(w * 0.2, h * 0.4, w * 0.36, h * 0.52, w * 0.24, h * 0.6), g.bezierCurveTo(w * 0.42, h * 0.72, w * 0.36, h * 0.42, w * 0.46, h * 0.56), g.bezierCurveTo(w * 0.5, h * 0.72, w * 0.56, h * 0.44, w * 0.62, h * 0.62), g.stroke(), (g.lineWidth = 2.5), (g.strokeStyle = '#8a4a6c'), g.beginPath(), g.moveTo(w * 0.15, h * 0.2), g.bezierCurveTo(w * 0.3, h * 0.05, w * 0.4, h * 0.3, w * 0.55, h * 0.14), g.stroke();
  }] },
  street: [['thicket', 'S', 3, 2.6, 0.7], ['thicket', 'S', 11.5, 2.6, 1], ['clear', 'S', -1.4, 6.3, 1.5, 'tree'], ['clear', 'S', 8.1, 6.2, 1.5, 'tree'], ['clear', 'E', 12.4, 2, 1.5, 'tree'], ['clear', 'E', 27.4, 1.9, 1.5, 'tree'],
    ['mulberry', 'S', 12.6, 6.1, 0.9], ['mulberry', 'S', 2, 6.1, 0.7], ['orange', 'E', -3.4, 2.4, 1.2], ['mulberry', 'E', 7.6, 3, 0.9], ['bollard', 'E', 23.2, 4], ['bollard', 'E', 25, 4],
    // the cypresses in the garden across the side street; the row goes on along the avenue, but nothing may stand over 30 m from its front
    ...[[6.3, 22.8, 1.7], [18.9, 23, 1.6], [1.2, 29.4, 1.5], [4.4, 29.2, 1.8], [8, 29.4, 1.6]].map(([u, o, big]) => ['cypress', 'E', u, o, big]), ['mulberry', 'E', 2.5, 25.5, 1], ...[22, 25.5, 29].map((o) => ['thicket', 'E', -2, o, 0.6]), ...[2, 6, 10].map((u) => ['thicket', 'E', u, 21.6, 0.6])],
  glows: [['E', 15.5, 1.4, 2.6, 2, 1.7, 1.2]],
};

const CHALK = 0xfffdf8, DARK = 0x6a4a35, FLOOR = (k) => 2 + 3 * k, SIDES = [[0.9, 16.2], [17.2, 31.9]];
const doors = range(5).flatMap((k) => [3.4, 8.6, 13.7, 20.2, 24.9, 29.6].map((u) => ['S', u, 2.1, FLOOR(k) + 0.05, 2.3, k + 1, FRENCH]));
const white = {
  name: 'sofias-dimitriou white', at: AT, seed: 6720, levels: 7, gf: 2, fh: 3, back: 1, first: 9, paint: CHALK,
  ring: [[-65.4, -25.6, 2], [-33.7, -34.8, 0], [-26.3, -9.7, 1], [-58, -0.4, 0]],
  frames: { S: { wall: 2 } }, storeys: { 2: [[33.04, 'blind']] },
  plain: [['S', 0, null, -1.95, 2, 0, 0xd2cfc7]],
  panes: [...doors.map((q) => pane(...q)), ['S', 16.4, 20.6, -1.2, 1.4, 0.06, BIG, OFFICE, 2], ['S', 2, 7, -0.4, 1.3, 0.06, BIG, OFFICE, 2], ['S', 9, 14, -0.4, 1.3, 0.06, BIG, OFFICE, 2], ['S', 22, 26, -0.4, 1.3, 0.06, BIG, OFFICE, 2], ['S', 28.2, 31.6, 0, 1.3, 0.06, WINDOW, 0, 2]],
  boxes: [
    ['S', 28, 31.8, -1.95, -0.4, 0, 0.08, 0x3b434f], ['S', 14.9, 15.6, -1.95, 1.65, 0, 0.2, 0xdedbd3], ['S', 20.9, 21.5, -1.95, 1.65, 0, 0.2, 0xdedbd3],
    // the first floor has a parapet of slabs, the others rails between posts
    ['S', 0.6, 32.2, 1.65, 2, 0, 1.75, CHALK], ['S', 0.6, 32.2, 2.2, 2.75, 1.63, 1.75, CHALK], ...range(9).map((k) => ['S', 0.6 + k * 3.93, 0.75 + k * 3.93, 2, 2.2, 1.63, 1.75, CHALK]),
    ...[1, 2, 3, 4].flatMap((k) => SIDES.map(([a, z]) => ['S', a, z, FLOOR(k) - 0.32, FLOOR(k), 0, 1.65, CHALK])), ['S', 0.3, 32.7, FLOOR(5) - 0.42, FLOOR(5), 0, 1.9, CHALK],
    ...[1, 2, 3, 4, 5].flatMap((k) => (k < 5 ? SIDES : [[0.3, 32.7]]).flatMap(([a, z]) => range(Math.round((z - a) / 1.27) + 1).map((q, _, all) => { const u = a + (q * (z - a - 0.14)) / (all.length - 1); return ['S', u, u + 0.14, FLOOR(k), FLOOR(k) + 0.9, k < 5 ? 1.5 : 1.75, k < 5 ? 1.64 : 1.89, 0xf6f4ef]; }))),
    ['S', 16.35, 17.05, 2, 16.6, 0, 0.5, CHALK],
    ...[[0, 3.4, 1.2], [0, 13.7, 2.3], [1, 8.6, 1], [1, 24.9, 2.3], [2, 3.4, 1.4], [2, 20.2, 1.6], [3, 13.7, 1.3], [3, 29.6, 2.3], [4, 3.4, 1.5], [4, 8.6, 0.8], [4, 24.9, 1.1], [2, 29.6, 2.3]].map(([k, u, drop]) => ['S', u - 1.05, u + 1.05, FLOOR(k) + 2.35 - drop, FLOOR(k) + 2.35, 0.08, 0.13, DARK]),
    // a frame of concrete along the terrace
    ['S', 0.3, 32.7, 19.35, 19.55, 1.65, 1.9, 0xf6f4ef], ...range(8).flatMap((k) => [['S', 0.35 + k * 4.58, 0.57 + k * 4.58, FLOOR(5), 19.35, 1.67, 1.89, 0xf6f4ef], ['S', 0.37 + k * 4.58, 0.55 + k * 4.58, 19.37, 19.53, -1.7, 1.65, 0xf6f4ef]]),
    // the green fence of the garden
    ['S', 0.2, 27.6, -1.98, -1.3, 4.6, 4.85, 0x8f8b82], ['S', 0.3, 27.5, -1.35, 0, 4.1, 4.4, 0x35452c],
  ],
  rails: [...[1, 2, 3, 4].flatMap((k) => SIDES.map(([a, z]) => ['S', a, z, FLOOR(k), 0.85, 1.57, 'bars', 0xdedbd4])), ['S', 0.3, 32.7, FLOOR(5), 0.85, 1.82, 'bars', 0xdedbd4], ['S', 0.2, 27.6, -1.35, 1.4, 4.72, 'bars', 0x1d3a2c], ['S', 0.3, 27.3, -1.4, 1.6, 4.46, 'plant', 0x8fa57c], ['S', 0.6, 27.5, -1.4, 1.5, 4.56, 'plant', 0x7d936c]],
  // the cloth over the terrace
  floors: [['S', [[0.4, -1.7], [32.6, -1.7], [32.6, 1.65], [0.4, 1.65]], 19.36, false, 0xa9a49b], ['S', [[0.4, -1.7], [32.6, -1.7], [32.6, 1.65], [0.4, 1.65]], 19.54, true, 0xc9c5bc]],
  hedges: [['S', 1, 7, 2.8, 1.1], ['S', 21.5, 26.5, 2.8, 2.2]],
  boards: [['S', 12.4, 13.6, 6.1, 6.9, 1.74, 'greek']],
  pictures: { greek: [120, 80, (g, w, h) => { (g.fillStyle = '#f4f5f6'), g.fillRect(0, 0, w, h), (g.fillStyle = '#1b5fae'), range(5).forEach((k) => g.fillRect(0, (k * 2 * h) / 9, w, h / 9)), g.fillRect(0, 0, h * 0.556, h * 0.556), (g.fillStyle = '#f4f5f6'), g.fillRect(h * 0.222, 0, h / 9, h * 0.556), g.fillRect(0, h * 0.222, h * 0.556, h / 9); }] },
  // the two tall pines of the garden, by which one knows the row from afar
  street: [['pine', 'S', 1.6, 2.9, 1.5], ['pine', 'S', 30.6, 3, 1.75]],
  glows: [['S', 18.5, 1.6, 3.2, 2, 1.8, 1.4]],
};

/** The low wing of the museum behind the trees of the avenue, which the map takes for flats of six storeys. */
const SAND = 0xe2d3ae, SHED = [[-6.2, 10.5], [3, 10.5]];
const wing = {
  name: 'sofias-dimitriou wing', at: AT, seed: 16243, levels: 2, gf: 4, fh: 3.8, back: 0, first: 9, paint: SAND,
  ring: [[3.6, 28.5, 2], [5.5, 37.8, 2], [1.6, 38.6, 2], [3.7, 48.5, 2], [-11.2, 51.7, 2], [-13.3, 42, 2], [-16.6, 42.7, 2], [-18.7, 33.2, 1]],
  frames: { E: { wall: 0 }, W: { wall: 6 }, N: { wall: 7 } },
  storeys: Object.fromEntries(range(8).map((k) => [k, [[[9.49, 3.98, 10.12, 15.24, 9.92, 3.37, 9.73, 22.79][k], 'blind']]])),
  plain: ['E', 'W', 'N'].map((f) => [f, 0, null, -1.5, 4, 0, SAND]),
  panes: [], boards: [...[2.4, 6.2, 10, 13.8, 17.6, 21].flatMap((u) => [['N', u - 0.5, u + 0.5, 0.2, 1.2, 0.05, 'dark'], ['N', u - 0.6, u + 0.6, 4.6, 6.5, 0.05, 'dark']])],
  pictures: { dark: [40, 60, (g, w, h) => { ground(g, w, h, '#23282a'), (g.fillStyle = '#59605e'), g.fillRect(w / 2 - 1, 0, 2, h), g.fillRect(0, h * 0.4, w, 2); }] },
  sweeps: [{ path: [['E', 0], ['E'], ['N'], ['W', 9.69]], col: 0xa9573a, profile: [[0, 8.5], [0.7, 8.55], [0.7, 8.75], [-4.4, 10.9]] }],
  boxes: [
    ['N', -1, 24, -1.5, 0.7, 2.5, 2.8, 0xd9d5ca],
    // the two shelters of the bus stop by the kerb, where the pavement lies some 1.9 m higher than at the wall
    ...SHED.flatMap(([u, o]) => [['N', u, u + 4.4, 4.3, 4.45, o - 0.7, o + 0.8, 0xe4e6e4], ['N', u, u + 0.1, 0, 4.3, o - 0.6, o - 0.5, 0x6b7274], ['N', u + 4.3, u + 4.4, 0, 4.3, o - 0.6, o - 0.5, 0x6b7274], ['N', u + 0.4, u + 3.4, 2.2, 2.3, o - 0.5, o - 0.1, 0x7d8486]]),
  ],
  rails: [['N', -1, 24, 0.7, 1.9, 2.65, 'bars', 0x24302b], ...SHED.map(([u, o]) => ['N', u, u + 4.4, 2, 2.1, o - 0.55, 'glass', 0xb9c6c4])],
  street: [['clear', 'N', 16.6, 7.7, 1.5, 'tree'], ['clear', 'N', -3.8, 8.8, 1.5, 'tree'],
    // evergreen trees with a bare trunk: a mulberry would stand there lopped and without leaves
    ['pine', 'N', 6.9, 6.6, 1.1], ['pine', 'N', 11, 6.6, 1.2], ['pine', 'N', 15.7, 6.7, 1.1], ['mulberry', 'N', 20.5, 6.6, 0.6], ['pine', 'N', 23.3, 6.6, 1.1], ['mulberry', 'N', 16.5, 10.6, 0.7], ['mulberry', 'N', 10.6, 10.6, 0.5], ['orange', 'N', 17.2, 1.4, 1], ['orange', 'N', 10.8, 1.4, 0.9],
    ['cypress', 'N', -6.8, 1.8, 1.7], ['cypress', 'N', -8.4, 1.8, 1.8]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '21_26': { 6755: glazed(flats), 6720: glazed(white) }, '21_27': { 16243: wing } };
