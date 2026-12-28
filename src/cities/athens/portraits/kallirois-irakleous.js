// Καλλιρρόης with Ηρακλέους: the ochre flats over the motorcyclists' shop, the grey offices across Ηρακλέους and the flats with the ironmonger's next to them. Measured on Mapillary 360382132805886, 405095934495296,
// 486096026545610, 543531470728686 and 707201200416739 (March 2022), and on 502445944782179 (November 2021) for the trees between the tramway and the road. See src/world/portrait.js for what the numbers are. Telephone numbers on the signs are left out.
import { BIG, CAFE, DOOR, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [-666, 1226], FRENCH = 3, WINDOW = 2;
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647, range = (n) => Array.from({ length: n }, (_, k) => k);
const span = (r, i) => Math.hypot(r[i][0] - r[(i + 1) % r.length][0], r[i][1] - r[(i + 1) % r.length][1]);
const blank = (r, ...walls) => Object.fromEntries(walls.map((i) => [i, [[span(r, i), 'blind']]]));
/** The floor of a balcony that goes on round the corner, and what stands on its edge. The game's own balconies would stop at the end of each wall. */
const slab = (path, y, out, col, thick = 0.14) => ({ path, col, profile: [[0, y - thick], [out, y - thick], [out, y + 0.15], [0, y + 0.16]] });
const edge = (path, y0, y1, out, col, wide = 0.05) => ({ path, col, profile: [[out - wide, y0], [out, y0], [out, y1], [out - wide, y1], [out - wide, y0]] });
const pour = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x + w * 0.3, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };

// ---- the flats over the shop for motorcyclists
const OCHRE = 0xcfb283, EDGE = 0xb09c78, IRON = 0x59605b, METAL = '#4c5050', G1 = 5, F1 = 3.12, OUT = 1.35;
const flatsRing = [[36.5, 5.5, 2], [32.1, 10, 2], [34.6, 12.3, 0], [27.6, 19.1, 1], [19, 10.4, 1], [30.3, -1, 0]];
const LN = span(flatsRing, 4), LW = span(flatsRing, 3), up = (k) => G1 + F1 * (k - 1);
const ribs = (g, w, h) => { ground(g, w, h, METAL); (g.fillStyle = 'rgba(20,22,22,.35)'); for (let x = 0; x < w; x += 9) g.fillRect(x, 0, 3, h); };
/** The name of the shop: its first letter is a red flash. */
function name(g, x, y, w, h, small) {
  (g.fillStyle = '#eceeed'), g.fillRect(x, y, w, h); const s = h * 0.72, X = x + w * 0.04, Y = y + h * 0.14;
  (g.fillStyle = '#c9202c'), g.beginPath(), g.moveTo(X + s * 0.25, Y), g.lineTo(X + s * 1.9, Y), g.lineTo(X + s * 1.1, Y + s * 0.48), g.lineTo(X + s * 2.1, Y + s * 0.82), g.lineTo(X + s * 1.2, Y + s * 0.8), g.lineTo(X + s * 0.62, Y + s * 0.6), g.lineTo(X - s * 0.1, Y + s * 0.95), g.lineTo(X + s * 0.6, Y + s * 0.3), g.lineTo(X + s * 0.05, Y + s * 0.26), g.fill();
  (g.lineWidth = h * 0.05), (g.strokeStyle = '#34373a'), (g.font = `800 ${h * 0.4}px "Helvetica Neue", Arial, sans-serif`), says(g, 'ORTZOPOULOS', x + w * 0.6, y + h * 0.42, w * 0.7, 'tech', h * 0.44, '#34373a', 800);
  says(g, 'MOTO FASHION & ACCESSORIES', x + w * 0.62, y + h * (small ? 0.72 : 0.78), w * 0.6, 'plain', h * 0.13, '#5b5e60', 500);
  if (small) { const r = dice(9); for (let k = 0; k < 8; k++) (g.fillStyle = ['#3a3d40', '#2f5fa0', '#c04038', '#3a3d40'][k % 4]), g.fillRect(x + w * (0.05 + 0.115 * k), y + h * 0.84, w * (0.05 + 0.03 * r()), h * 0.08); }
}
function board(g, w, h) {
  ribs(g, w, h); const m = w / 13.9; name(g, 2.3 * m, h * 0.2, 7.6 * m, h * 0.62);
  const white = (a, z, y, b) => ((g.fillStyle = '#eceeed'), g.fillRect(a * m, h * y, (z - a) * m, h * b)); white(0, 1.6, 0.2, 0.26), white(0, 1.6, 0.54, 0.26), white(10.15, 11.75, 0.12, 0.42), white(12.05, 13.75, 0.12, 0.42), white(10.35, 13.45, 0.6, 0.18);
  (g.fillStyle = '#e8cf2e'), g.beginPath(), g.moveTo(0.2 * m, h * 0.42), g.lineTo(0.5 * m, h * 0.24), g.lineTo(1.4 * m, h * 0.26), g.lineTo(1.1 * m, h * 0.42), g.fill(), (g.fillStyle = '#3d79b8'), g.fillRect(0.3 * m, h * 0.6, m, h * 0.13);
  says(g, 'iXS', 10.95 * m, h * 0.34, 1.3 * m, 'fat', h * 0.36, '#1d1f22'), says(g, 'SHOEI', 12.9 * m, h * 0.34, 1.25 * m, 'plain', h * 0.24, '#2a4a8f', 800);
  (g.strokeStyle = '#2a4a8f'), (g.lineWidth = 3), g.beginPath(); for (const [k, [x, y]] of [[12.15, 0.34], [12.35, 0.18], [13.45, 0.18], [13.65, 0.34], [13.45, 0.5], [12.35, 0.5], [12.15, 0.34]].entries()) g[k ? 'lineTo' : 'moveTo'](x * m, h * y); g.stroke();
  (g.fillStyle = '#c9202c'), g.beginPath(), g.arc(11.35 * m, h * 0.69, h * 0.07, 0, 7), g.fill(), says(g, 'SIDI', 12.3 * m, h * 0.695, m, 'plain', h * 0.15, '#26282b', 800);
}
/** Helmets on shelves, jackets on a rail. */
function helmets(g, w, h) {
  pour(g, 0, 0, w, h, '#2b2d2f', '#141517'); const r = dice(23);
  for (const y of [0.34, 0.6, 0.86]) { (g.fillStyle = '#6a6d6e'), g.fillRect(0, h * y, w * 0.6, 3); for (let x = 14; x < w * 0.58; x += 27) (g.fillStyle = ['#c3312c', '#e6e5df', '#33363a', '#d8b02f', '#3b66a4', '#8c9194'][Math.floor(6 * r())]), g.beginPath(), g.arc(x, h * y - 9, 10, Math.PI * 0.95, 0.12), g.lineTo(x + 4, h * y - 2), g.lineTo(x - 9, h * y - 2), g.fill(), (g.fillStyle = '#101113'), g.fillRect(x - 1, h * y - 12, 11, 5); }
  for (let k = 0; k < 8; k++) (g.fillStyle = ['#7f2226', '#2c2f33', '#4a4d50', '#b9b8b2'][k % 4]), g.fillRect(w * (0.64 + 0.042 * k), h * 0.3, w * 0.036, h * (0.4 + 0.08 * r()));
  (g.fillStyle = '#56595a'); for (const x of [0, 0.33, 0.62, 0.985]) g.fillRect(w * x, 0, 6, h); (g.fillStyle = '#f3efe2'); for (let k = 0; k < 9; k++) g.fillRect(w * (0.05 + 0.11 * k), h * 0.07, 16, 3);
}
const round1 = [['N', 0.1], ['N'], ['W', LW - 0.1]], roundUp = [['N', 3.4], ['N'], ['W', 7.9]];
const railing = (path, y, from, to) => [slab(path, y, OUT, EDGE), edge(path, y + 1.02, y + 1.12, OUT, IRON, 0.08), edge(path, y + 0.78, y + 0.83, OUT - 0.02, IRON, 0.03)];
const biker = {
  name: 'kallirois-irakleous biker', at: AT, seed: 11921, levels: 5, gf: G1, fh: F1, back: 0, first: 9, sun: true, paint: OCHRE, ring: flatsRing,
  frames: { N: { wall: 4 }, W: { wall: 3 } }, storeys: blank(flatsRing, 3, 4),
  plain: [['N', 0, null, -0.8, G1, 0, 0x4c5050], ['W', 0, 5.8, -0.8, G1, 0, 0x4c5050], ['W', 5.8, null, -0.8, G1, 0, 0xb7a888]],
  panes: [
    ...[1, 2, 3, 4].flatMap((k) => [['N', 0.3, 3.3, up(k), up(k) + F1 - 0.02, 0.03, WINDOW, 0, 1, k], ['N', 3.7, 15.7, up(k), up(k) + F1 - 0.02, 0.03, FRENCH, 0, 4, k], ['W', 0.4, 7.4, up(k), up(k) + F1 - 0.02, 0.03, FRENCH, 0, 2, k], ['W', 8.2, 11, up(k), up(k) + F1 - 0.02, 0.03, k === 1 ? FRENCH : WINDOW, 0, 1, k]]),
    ['W', 6.1, 7.6, 0, 2.6, 0.05, DOOR], ['W', 8.3, 11.8, 0.1, 3, 0.05, BIG, CAFE, 2],
  ],
  boxes: [
    ['N', 1.7, 2.1, -0.7, 2.3, 0, 0.14, 0x404444], ['N', 9.3, 9.7, -0.7, 2.3, 0, 0.14, 0x404444], ['N', LN - 0.5, LN, -0.7, 2.3, 0, 0.14, 0x404444], ['N', 0, 1.7, -0.8, 4.6, 0, 0.1, 0x8a8072], ['W', 0, 0.45, -0.7, 2.3, 0, 0.14, 0x404444], ['W', 5.6, 5.95, -0.8, 4.8, 0, 0.12, 0xa59a86], ['W', 7.75, 8.15, -0.8, 4.8, 0, 0.12, 0xa59a86],
    // the terrace has a frame of white tubes round it
    ...[3.6, 6.6, 9.6, 12.6, LN - 0.2].map((u) => ['N', u, u + 0.06, 17.6, 19.6, 0.9, 0.96, 0xe2e2dd]), ...[2.4, 5, 7.6].map((u) => ['W', u, u + 0.06, 17.6, 19.6, 0.9, 0.96, 0xe2e2dd]),
    ...[1, 2, 3, 4].flatMap((k) => [...range(9).map((q) => ['N', 3.45 + q * 1.62, 3.5 + q * 1.62, up(k) + 0.15, up(k) + 1.05, OUT - 0.06, OUT - 0.01, IRON]), ...range(5).map((q) => ['W', 0.9 + q * 1.72, 0.95 + q * 1.72, up(k) + 0.15, up(k) + 1.05, OUT - 0.06, OUT - 0.01, IRON])]),
  ],
  sweeps: [...railing(round1, up(1)), ...[2, 3, 4].flatMap((k) => railing(roundUp, up(k))), slab([['N', 0], ['N'], ['W', LW]], 17.5, 1.2, 0xbfae8c, 0.16), edge([['N', 3.6], ['N'], ['W', 7.6]], 19.54, 19.6, 0.96, 0xe2e2dd, 0.06), edge([['N', 3.6], ['N'], ['W', 7.6]], 18.6, 18.65, 0.96, 0xe2e2dd, 0.05)],
  rails: [...[1, 2, 3, 4].flatMap((k) => [['N', k === 1 ? 0.1 : 3.4, LN + OUT - 0.05, up(k) + 0.15, 0.68, OUT - 0.05, 'bars', 0x6b6f68], ['W', 0.05 - OUT, k === 1 ? LW - 0.1 : 7.9, up(k) + 0.15, 0.68, OUT - 0.05, 'bars', 0x6b6f68]])],
  cloths: [['N', 0.2, 3.2, up(2) - 0.2, 1.4, 1, 0x9b988b], ['N', 3.6, 7.4, up(2) - 0.2, 1.4, 1.1, 0xb9b3a4], ['N', 7.6, 11.4, up(2) - 0.2, 0.9, 2, 0xbdb6a8], ['N', 11.7, 16.3, up(2) - 0.2, 1.4, 0.75, 0xc4beb0], ['N', 3.8, 11.2, up(4) - 0.2, 1.2, 0.45, 0xb8b4a6], ['W', 0.2, 7.6, up(3) - 0.2, 1.4, 0.9, 0xc7c1b2], ['W', 0.2, 7.6, up(2) - 0.2, 1.3, 0.35, 0xbab4a6], ['W', 8.3, 11.8, 4.2, 1.6, 0.6, 0xe3b51d], ['W', 8.1, 12, 3.1, 2.4, 0.5, 0x2b3568]],
  boards: [['N', 2.1, LN - 0.02, 2.3, 4.6, 0.06, 'board', 0.25], ['W', 0.5, 4.4, 2.3, 4.6, 0.06, 'little', 0.2], ['N', 2.15, 9.25, 0, 2.28, 0.06, 'helmets', 0.35], ['N', 9.75, LN - 0.55, 0, 2.28, 0.06, 'helmets', 0.35], ['W', 0.5, 3.2, 0, 2.28, 0.06, 'near', 0.35], ['W', 3.3, 5.5, 0, 2.6, 0.06, 'ribs'],
    ['N', 4, 7.1, up(3) + 0.1, up(3) + 1.25, OUT + 0.03, 'teeth'], ['N', 7.9, 11, up(3) + 0.1, up(3) + 1.25, OUT + 0.03, 'surgeon'], ['N', LN - 1.4, LN + 1.25, up(1) + 0.05, up(1) + 1.15, OUT + 0.03, 'broker', 0.1], ['W', -1.2, 0.8, up(1) + 0.05, up(1) + 1.15, OUT + 0.03, 'broker', 0.1]],
  pictures: {
    board: [700, 116, board], little: [320, 188, (g, w, h) => { ribs(g, w, h), name(g, w * 0.02, h * 0.12, w * 0.92, h * 0.6, true); }], helmets: [460, 150, helmets], near: [170, 150, helmets], ribs: [130, 150, ribs],
    teeth: plate(250, 92, '#e6e9e6', [['ΠΑΙΔΟΔΟΝΤΙΑ', 0.4, 'plain', 34, '#3c72ae']]), surgeon: plate(250, 92, '#e6e9e6', [['ΧΕΙΡΟΥΡΓΟΣ ΟΔΟΝΤΙΑΤΡΟΣ', 0.36, 'plain', 26, '#4c9a78']]),
    broker: [230, 104, (g, w, h) => { ground(g, w, h, '#b8283f'), says(g, 'ΜΕΣΙΤΙΚΟ', w / 2, h * 0.24, w * 0.8, 'plain', 32, '#f6efef'); (g.strokeStyle = '#f6efef'), (g.lineWidth = 5), g.beginPath(), g.moveTo(w * 0.22, h * 0.72), g.lineTo(w * 0.42, h * 0.5), g.lineTo(w * 0.6, h * 0.68), g.moveTo(w * 0.5, h * 0.58), g.lineTo(w * 0.6, h * 0.48), g.lineTo(w * 0.78, h * 0.7), g.stroke(); (g.fillStyle = '#f6efef'), g.fillRect(w * 0.2, h * 0.84, w * 0.6, 4); }],
  },
  // the bare trunk at the corner is seen past the end of the shop; the two others stand on the green by the tram
  street: [['clear', 'N', 13.4, 3.7, 1.5, 'tree'], ['mulberry', 'W', 3.4, 2.3, 0.9], ['clear', 'N', 9.1, 14.7, 2.5, 'tree'], ['mulberry', 'N', 8.3, 12.2, 1.5], ['mulberry', 'N', -0.8, 14.4, 1.5]],
  glows: [['N', 6, 1.4, 3.4, 2, 1.9, 1.5], ['N', 12.6, 1.4, 3, 2, 1.9, 1.5], ['W', 10, 1.4, 2.8, 2.4, 1.8, 1.1]],
};

// ---- the grey offices
const GREY = 0x5f6462, POST = 0x9a9486, CLAD = 0x979080, FOOT = 0x969998, G2 = 5.8, F2 = 2.85;
const greyRing = [[16, 30.2, 0], [10.4, 35.3, 2], [7, 32.2, 2], [4.4, 35, 0], [-1, 30.4, 1], [7.1, 21.9, 1]], GN = span(greyRing, 4), GE = span(greyRing, 5);
const COLUMNS = [['N', 4, 7.55, 'sash'], ['N', 8.15, 10.95, 'short'], ['E', 1.9, 5.15, 'sash'], ['E', 5.85, 8.5, 'short'], ['E', 9.2, 11.55, 'short']];
/** Three panes in white frames; behind one of them the blind is down. */
const sash = (blind) => (g, w, h) => { pour(g, 0, 0, w, h, '#8e98a4', '#5a626b'); (g.fillStyle = 'rgba(28,32,38,.55)'), g.fillRect(0, 0, w * 0.32, h), (g.fillStyle = 'rgba(214,214,206,.55)'), g.fillRect(w * blind, 0, w * 0.33, h * 0.8); (g.fillStyle = '#e4e4df'), g.fillRect(0, 0, w, 4), g.fillRect(0, h - 5, w, 5); for (const x of [0, 0.32, 0.65, 0.975]) g.fillRect(w * x, 0, 5, h); };
/** Big panes with pale curtains at their sides, and lamps in a dark room. */
const curtains = (sides, bars) => (g, w, h) => {
  pour(g, 0, 0, w, h, '#33373a', '#17181a'); const r = dice(w + h);
  for (const [a, z] of sides) for (let x = w * a; x < w * z; x += 5 + 3 * r()) (g.fillStyle = ['#a9aea8', '#c3c7c0', '#8f958f'][Math.floor(3 * r())]), g.fillRect(x, h * 0.03, 6, h);
  (g.fillStyle = '#ffe9bd'); for (let k = 0; k < 4; k++) g.fillRect(w * (0.32 + 0.12 * k), h * 0.14, 11, 3); (g.fillStyle = 'rgba(180,195,205,.12)'), g.beginPath(), g.moveTo(w * 0.3, h), g.lineTo(w * 0.6, 0), g.lineTo(w * 0.8, 0), g.lineTo(w * 0.5, h), g.fill();
  (g.fillStyle = '#1b1c1e'); for (const x of bars) g.fillRect(w * x - 3, 0, 6, h); g.fillRect(0, 0, w, 5), g.fillRect(0, 0, 4, h), g.fillRect(w - 4, 0, 4, h);
};
const roundGrey = [['E', 0.3], ['E'], ['N', GN + 0.02]];
const grey = {
  name: 'kallirois-irakleous grey', at: AT, seed: 11704, levels: 5, gf: G2, fh: F2, back: 0, first: 9, style: 5, paint: GREY, ring: greyRing,
  frames: { N: { wall: 4 }, E: { wall: 5 } }, storeys: blank(greyRing, 4, 5), plain: [['N', 0, null, -0.8, G2, 0, FOOT], ['E', 0, null, -0.8, G2, 0, FOOT]], panes: [],
  boxes: [
    ...[[3.45, 3.95], [7.6, 8.1], [11, GN]].map(([a, z]) => ['N', a, z, 5.7, 17.2, 0, 0.3, POST]), ...[[0, 1.1], [1.15, 1.8], [5.2, 5.8], [8.55, 9.15], [11.6, GE + 0.1]].map(([a, z]) => ['E', a, z, 5.7, 17.2, 0, 0.3, POST]),
    // the storey that stands back is not in the map's ring
    ['N', 1.6, 10.8, 17.1, 20.1, -9, -2.6, 0x8b8f8d], ['N', 1.4, 11, 20.1, 20.35, -9.2, -2.3, 0x6a6d6a],
    // slabs of concrete on the corner, with joints between them
    ...range(8).map((k) => ['N', 0.04, 3.4, 5.75 + k * 1.43, 7.14 + k * 1.43, 0, 0.12, CLAD]),
    ...COLUMNS.flatMap(([f, a, z]) => range(4).map((k) => [f, a, z, G2 + F2 * k + 0.72, G2 + F2 * k + 0.8, 0, 0.12, 0xd6d6d0])),
    ...[[0, 1.05], [3.9, 4.35], [8.1, 8.5]].map(([a, z]) => ['N', a, z, -0.8, 5.3, 0, 0.16, FOOT]), ['N', 10, GN, -0.8, 5.3, 0, 0.16, 0xa5a7a5], ...[[0, 1.9], [5.4, 6], [8.7, 9.2], [11.7, GE + 0.1]].map(([a, z]) => ['E', a, z, -0.8, 5.3, 0, 0.16, FOOT]), ['N', 1.05, 10, 2.62, 3.3, 0, 0.12, FOOT], ['E', 6, 11.7, 2.62, 3.3, 0, 0.12, FOOT],
    ['E', 0.4, 5.4, 2.7, 3.4, 0, 0.9, 0x3b3c3e], ['N', 2, 2.9, 5.95, 7.1, 0.12, 0.5, 0xc9cac4], ['E', 7.6, 8.4, 9.4, 10, 0.05, 0.4, 0xd2d2cc], ['E', 2, 2.8, 12.2, 12.8, 0.05, 0.4, 0xd2d2cc],
  ],
  sweeps: [{ path: roundGrey, col: 0x676b6b, profile: [[0, 5.25], [1.3, 5.25], [1.3, 5.72], [0, 5.8]] }, { path: [['E', 0], ['E'], ['N', GN]], col: 0x6a6d6a, profile: [[0, 17.2], [0.75, 17.3], [0.75, 17.75], [0, 17.8]] }, ...[18.05, 18.35, 18.65].map((y) => edge([['E', 0.3], ['E'], ['N', GN - 0.2]], y, y + 0.05, 0.5, 0xb9bcba, 0.04))],
  boards: [...COLUMNS.flatMap(([f, a, z, p]) => range(4).map((k) => [f, a, z, G2 + F2 * k + 0.8, G2 + F2 * k + 2.15, 0.05, k % 2 ? p : `${p}B`, 0.1])),
    ['N', 1.05, 3.9, 0.1, 2.6, 0.05, 'salon', 0.3], ['N', 4.35, 8.1, 0.1, 2.6, 0.05, 'salon', 0.3], ['N', 8.5, 10, 0.1, 2.6, 0.05, 'slit', 0.3], ['N', 1.05, 3.9, 3.3, 5.2, 0.05, 'above', 0.2], ['N', 4.35, 8.1, 3.3, 5.2, 0.05, 'above', 0.2], ['N', 8.5, 10, 3.3, 5.2, 0.05, 'slit', 0.2],
    ['E', 6, 8.7, 3.3, 5.2, 0.05, 'above', 0.2], ['E', 9.2, 11.7, 3.3, 5.2, 0.05, 'above', 0.2], ['E', 1.9, 5.4, 0, 5.2, 0.05, 'dark', 0.1], ['E', 6, 8.7, 0, 2.6, 0.05, 'barber', 0.3], ['E', 9.2, 11.7, 0, 2.6, 0.05, 'salon', 0.3], ['E', 6.1, 8.4, 2.68, 3.2, 0.14, 'sign', 0.4]],
  pictures: {
    sash: [180, 72, sash(0.33)], sashB: [180, 72, sash(0.66)], short: [140, 72, sash(0.66)], shortB: [140, 72, sash(0)], salon: [280, 200, curtains([[0.02, 0.24], [0.74, 0.9]], [0.5])], above: [280, 150, curtains([[0.02, 0.2], [0.7, 0.97]], [0.5])], slit: [110, 180, curtains([[0.72, 0.96]], [])],
    dark: [230, 340, (g, w, h) => { curtains([], [0.5])(g, w, h), (g.fillStyle = '#0f1011'), g.fillRect(0, h * 0.34, w, h * 0.14); }],
    barber: [230, 220, (g, w, h) => { curtains([], [0.18, 0.92])(g, w, h), (g.fillStyle = '#d5d6d2'), g.fillRect(0, 0, w * 0.17, h); const r = dice(4); for (const y of [0.3, 0.45, 0.6]) for (let k = 0; k < 9; k++) (g.fillStyle = ['#c7a56c', '#8a8d90', '#a85b40'][k % 3]), g.fillRect(w * (0.28 + 0.065 * k), h * y - 12 * r() - 5, 7, 16); }],
    // what stands on it cannot be read for certain
    sign: [230, 52, (g, w, h) => { ground(g, w, h, '#1d1e20'); (g.fillStyle = '#e8e8e4'); for (const x of [0.06, 0.12]) g.fillRect(w * x, h * 0.2, 7, h * 0.6); g.fillRect(w * 0.06, h * 0.45, 20, 6); (g.strokeStyle = '#e8e8e4'), (g.lineWidth = 3); g.beginPath(); const r = dice(12); for (let k = 0; k < 11; k++) g.moveTo(w * (0.27 + 0.06 * k), h * (0.28 + 0.1 * r())), g.lineTo(w * (0.27 + 0.06 * k + 0.02 * r()), h * 0.7), g.lineTo(w * (0.3 + 0.06 * k), h * (0.7 - 0.3 * r())); g.stroke(); }],
  },
  street: [['clear', 'N', 2.2, 11.7, 1, 'tree'], ['clear', 'N', -5.6, 16.8, 3, 'tree'], ['mulberry', 'N', 5.1, 12.5, 1.6], ['mulberry', 'N', 11.4, 12.5, 1.6], ['cypress', 'N', 5.3, 22.8, 1.4], ['cypress', 'N', 6.6, 25, 1.2], ['bush', 'N', 0.4, 12.6, 1], ['bush', 'N', 5.8, 12.6, 1], ['bush', 'N', 9, 12.4, 1]],
  glows: [['N', 5, 1.4, 3.4, 2.5, 2.2, 1.7], ['E', 10, 1.4, 3, 2.5, 2.2, 1.7]],
};

// ---- the flats with the ironmonger's
const PEACH = 0xc9ac8a, PALE = 0xc4c6c1, FROST = 0x9ba4a3, RED = '#c5202b', G3 = 5.1, F3 = 2.98;
const shopsRing = [[4.4, 35, 2], [7.4, 37.8, 0], [11.5, 42.5, 2], [5.1, 49, 2], [3.1, 55.3, 0], [-11.2, 50.2, 1], [-6.4, 35.6, 1], [-1, 30.4, 0]];
const roundShops = [['N', 0.95], ['N'], ['W', 13.8]], high = (k) => G3 + F3 * (k - 1);
/** What hangs in the window of an ironmonger. */
function tools(g, w, h) {
  pour(g, 0, 0, w, h, '#2e2f31', '#1b1c1e'); const r = dice(15), P = ['#c5312c', '#d9a62e', '#5a86ad', '#d6d5cd', '#4c8a58', '#7b4a32'];
  for (const y of [0.3, 0.5, 0.72]) { (g.fillStyle = '#77797a'), g.fillRect(0, h * y, w, 3); for (let x = 3; x < w - 9; x += 9 + 7 * r()) { const t = 8 + 20 * r(); (g.fillStyle = P[Math.floor(6 * r())]), g.fillRect(x, h * y - t, 5 + 5 * r(), t); } }
  (g.fillStyle = '#23337f'), g.fillRect(0, h * 0.8, w, h * 0.2), says(g, 'Vivechrom', w * 0.5, h * 0.905, w * 0.5, 'round', h * 0.11, '#f0f1f4'); (g.lineWidth = 4); for (const [k, c] of ['#d8412f', '#e2a72c', '#58a552'].entries()) (g.strokeStyle = c), g.beginPath(), g.arc(w * 0.5 + 6 * k, h * 1.02, h * 0.2 + 3 * k, 1.2 * Math.PI, 1.55 * Math.PI), g.stroke();
}
const cabinet = (g, w, h) => { ground(g, w, h, RED); const r = dice(6); for (let y = 8; y < h - 12; y += 15) for (let x = 6; x < w - 10; x += 12) (g.fillStyle = ['#e5e2da', '#3b3c40', '#d4cfc4'][Math.floor(3 * r())]), g.fillRect(x, y, 2 + 6 * r(), 3 + 9 * r()); };
/** The mezzanine over the shop, with tools as tall as a child on its wall. */
function mezzanine(g, w, h) {
  ground(g, w, h, '#b59c83'); for (const x of [0.06, 0.54]) { pour(g, w * x, h * 0.42, w * 0.38, h * 0.55, '#59626a', '#33383d'), (g.fillStyle = '#cfcfc9'); for (const k of [0, 0.33, 0.66, 1]) g.fillRect(w * (x + 0.38 * k) - 2, h * 0.42, 4, h * 0.55); }
  const lean = (x, y, a, draw) => (g.save(), g.translate(w * x, h * y), g.rotate(a), draw(), g.restore()), bar = (c, x, y, a, b) => ((g.fillStyle = c), g.fillRect(x, y, a, b));
  lean(0.09, 0.5, -0.25, () => { bar('#4a4c4f', -14, -36, 28, 16), bar('#6d7073', -8, -20, 16, 52); for (let k = 0; k < 6; k++) bar('#3a3c3f', -8, -8 + k * 7, 16, 3); });
  lean(0.31, 0.3, -0.35, () => { bar('#77797a', -24, -10, 48, 17), bar('#b52a2e', -4, 34, 9, 34); }), lean(0.64, 0.5, 0.45, () => { bar('#e0a51f', -7, 0, 14, 34), bar('#9fa3a6', -2, -44, 4, 44); }), lean(0.88, 0.55, -0.5, () => { bar('#a8abad', -30, -7, 52, 15), bar('#c0352f', 20, -8, 14, 18); });
}
function throttle(g, w, h) {
  ground(g, w, h, '#26282a'), (g.fillStyle = '#e4e5e1'), g.fillRect(w * 0.02, h * 0.06, w * 0.96, h * 0.9); (g.fillStyle = '#2f7a4a'), g.beginPath(), g.ellipse(w * 0.21, h * 0.25, w * 0.05, h * 0.09, 0, 0, 7), g.fill();
  says(g, 'SPYKE', w * 0.21, h * 0.44, w * 0.2, 'tech', h * 0.17, '#c42a2e'), says(g, 'KBC', w * 0.2, h * 0.73, w * 0.3, 'fat', h * 0.32, '#2c2e33'), says(g, 'Schuberth', w * 0.75, h * 0.28, w * 0.3, 'plain', h * 0.19, '#33363b', 500), says(g, 'KRAUSER', w * 0.79, h * 0.7, w * 0.33, 'plain', h * 0.25, '#c42a2e', 800);
  (g.fillStyle = '#b9242d'), g.beginPath(), g.arc(w * 0.5, h * 0.5, h * 0.4, 0, 7), g.fill(), (g.fillStyle = '#e8e6e0'), g.beginPath(), g.arc(w * 0.5, h * 0.5, h * 0.25, 0, 7), g.fill(), (g.fillStyle = '#1f2123'), g.beginPath(), g.ellipse(w * 0.5, h * 0.48, h * 0.16, h * 0.13, -0.3, 0, 7), g.fill();
}
function beetle(g, w, h) {
  ground(g, w, h, '#2b303c'), says(g, 'Beetle House', w * 0.36, h * 0.36, w * 0.6, 'thin', h * 0.36, '#c9ced4'), says(g, '.gr', w * 0.69, h * 0.42, w * 0.1, 'thin', h * 0.2, '#c9ced4'), (g.fillStyle = '#8d949e'), g.fillRect(w * 0.06, h * 0.68, w * 0.5, 4);
  const x = w * 0.87, y = h * 0.42, r = h * 0.27; (g.strokeStyle = '#cdd2d8'), (g.lineWidth = 4), g.beginPath(), g.arc(x, y, r, 0, 7), g.stroke(), g.beginPath(), g.moveTo(x - r * 0.42, y - r * 0.85), g.lineTo(x, y - r * 0.1), g.lineTo(x + r * 0.42, y - r * 0.85), g.moveTo(x - r * 0.88, y - r * 0.3), g.lineTo(x - r * 0.4, y + r * 0.8), g.lineTo(x, y + r * 0.1), g.lineTo(x + r * 0.4, y + r * 0.8), g.lineTo(x + r * 0.88, y - r * 0.3), g.stroke();
}
function cars(g, w, h) { ground(g, w, h, '#cfd1cc'); const C = ['#c43a2f', '#d9b12e', '#4a86b4', '#5b9a5c', '#d77b2c', '#7a4b8c', '#c43a2f', '#48505a', '#d9b12e']; C.forEach((c, k) => { const x = w * (0.03 + 0.108 * k), y = h * 0.78; (g.fillStyle = c), g.beginPath(), g.ellipse(x + 17, y - 4, 19, 9, 0, Math.PI, 0), g.fill(), g.beginPath(), g.ellipse(x + 17, y - 10, 11, 10, 0, Math.PI, 0), g.fill(), (g.fillStyle = '#26282b'); for (const d of [7, 27]) g.beginPath(), g.arc(x + d, y - 2, 4, 0, 7), g.fill(); }); }
const lattice = (g, w, h) => { ground(g, w, h, '#2a2b2c'); (g.strokeStyle = '#5b5c5a'), (g.lineWidth = 3); for (let x = 0; x < w; x += 16) for (let y = 0; y < h; y += 16) (x + y) % 32 ? g.strokeRect(x + 3, y + 3, 12, 6) : g.strokeRect(x + 5, y, 6, 14); };
const shops = {
  name: 'kallirois-irakleous shops', at: AT, seed: 11702, levels: 6, gf: G3, fh: F3, back: 1, first: 9, sun: true, paint: PEACH, ring: shopsRing,
  frames: { N: { wall: 6 }, W: { wall: 5 } }, storeys: blank(shopsRing, 5, 6), plain: [['N', 0, 6.7, -0.8, G3, 0, 0xb59c83], ['N', 6.7, null, -0.8, G3, 0, 0x37393a], ['W', 0, null, -0.8, G3, 0, 0x37393a]],
  panes: [...[1, 2, 3, 4].flatMap((k) => [['N', 1.2, 7.2, high(k), high(k) + F3 - 0.02, 0.03, FRENCH, 0, 2, k], ['W', 0.3, 13.2, high(k), high(k) + F3 - 0.02, 0.03, FRENCH, 0, 4, k]]), ['W', 0.7, 2.2, 0, 2.6, 0.05, DOOR], ['W', 12.8, 15, 0.1, 3, 0.05, SHOP, SMALL], ['W', 9, 10.1, 0, 2.7, 0.06, DOOR]],
  boxes: [
    ['N', 0.85, 6.55, 2.35, 2.55, 0, 0.45, 0x2c2e31], ['N', 3.65, 4.1, -0.7, 2.4, 0, 0.14, 0xb9bab5], ['N', 0.9, 6.5, -0.7, 0.1, 0, 0.1, 0x5b2a28], ['N', 0.15, 0.95, 0, 2.2, 0, 0.45, 0xb3242c], ['N', 6.5, 6.95, 0, 2.2, 0, 0.45, 0xb3242c],
    ['W', 2.35, 2.75, -0.8, G3, 0, 0.14, 0x4a4c4c], ['W', 7.2, 7.5, -0.8, 4.7, 0, 0.12, 0x4a4c4c], ['W', 11.95, 12.55, -0.8, G3, 0, 0.2, 0xa7a8a3], ['W', 10.15, 10.25, 0, 2.7, 0, 0.1, 0xdadad4], ['W', 8.88, 8.98, 0, 2.7, 0, 0.1, 0xdadad4],
    ...[1, 2, 3, 4].flatMap((k) => [...range(5).map((q) => ['N', 1 + q * 1.3, 1.06 + q * 1.3, high(k) + 0.15, high(k) + 1.05, 1.31, 1.38, PALE]), ...range(11).map((q) => ['W', 0.5 + q * 1.3, 0.56 + q * 1.3, high(k) + 0.15, high(k) + 1.05, 1.31, 1.38, PALE])]),
    ...[2, 3].map((k) => ['W', 0.4, 11.5, high(k) + 0.1, high(k) + 0.14, 1.2, 1.25, 0x8a8d8c]), ['N', 6, 7.2, high(1) + 0.3, high(1) + 1.2, 0, 0.5, 0xd8d4c8],
  ],
  sweeps: [...[1, 2, 3, 4].flatMap((k) => [slab(roundShops, high(k), 1.4, PALE), edge(roundShops, high(k) + 0.22, high(k) + 0.95, 1.34, FROST, 0.03), edge(roundShops, high(k) + 0.99, high(k) + 1.07, 1.4, k === 1 ? 0x8c5a4a : PALE, 0.08)]), slab([['N', 0], ['N'], ['W', 14.6]], high(5), 1.4, PALE), edge(roundShops, high(5) + 0.15, high(5) + 0.9, 1.34, FROST, 0.04)],
  cloths: [['W', 0.5, 6.4, high(3) - 0.2, 1.5, 1.15, 0x4f7f6b], ['W', 6.6, 12.6, high(3) - 0.2, 1.5, 1.05, 0x4a7966], ['W', 10.8, 13.6, high(2) - 0.2, 1.6, 1, 0x3f7c62], ['W', 0.5, 13, high(4) - 0.2, 1.1, 0.35, 0x3d5f55], ['N', 1.2, 7, high(2) - 0.2, 1.2, 0.35, 0x8d9088], ['N', 1.2, 7, high(4) - 0.2, 1.1, 0.35, 0x3a4c4a], ['W', 3.6, 9.4, G3 - 0.25, 0.9, 0.35, 0x9d8c78]],
  boards: [['N', 0.95, 6.5, 3.45, 4.95, 0.05, 'mezzanine', 0.05], ['N', 0.85, 6.55, 2.98, 3.45, 0.2, 'stathakis', 0.35], ['N', 0.95, 6.5, 2.55, 2.96, 0.16, 'paint', 0.3], ['N', 1, 3.6, 0.1, 2.35, 0.05, 'tools', 0.3], ['N', 4.15, 6.45, 0.1, 2.35, 0.05, 'tools', 0.3], ['N', 0.16, 0.94, 0.02, 2.18, 0.47, 'cabinet'], ['N', 6.51, 6.94, 0.02, 2.18, 0.47, 'cabinet'],
    ['W', 0.05, 2.3, 3.1, 4.4, 0.05, 'lattice'], ['W', 2.8, 7.2, 3.15, 4.2, 0.14, 'throttle', 0.2], ['W', 3.1, 7.6, 2.72, 3.12, 0.2, 'full', 0.3], ['W', 2.85, 7.1, 0.1, 2.7, 0.05, 'moto', 0.3], ['W', 7.5, 11.6, 3.35, 4.6, 0.14, 'beetle', 0.3], ['W', 7.9, 12.3, 2.85, 3.25, 0.24, 'cars', 0.2], ['W', 7.55, 8.85, 0.1, 2.7, 0.05, 'narrow', 0.3], ['W', 10.3, 11.9, 0.1, 2.7, 0.05, 'narrow', 0.3], ['W', 12.6, 15.2, 3.2, 4.1, 0.12, 'last', 0.1]],
  pictures: {
    mezzanine: [420, 114, mezzanine], tools: [230, 200, tools], cabinet: [60, 150, cabinet], lattice: [180, 104, lattice], throttle: [420, 100, throttle], beetle: [380, 116, beetle], cars: [380, 35, cars],
    stathakis: [520, 43, (g, w, h) => { ground(g, w, h, RED); [...'ΣΤΑΘΑΚΗΣ'].forEach((c, k) => says(g, c, w * (0.1 + 0.075 * k), h * 0.54, 40, 'plain', 34, '#e9bcb8', 500)), says(g, '45', w * 0.9, h * 0.54, 60, 'plain', 34, '#e9bcb8', 500); }],
    paint: [500, 37, (g, w, h) => { ground(g, w, h, '#23307c'), says(g, 'Vivechrom', w * 0.28, h * 0.56, 130, 'round', 24, '#e9ebf2'); (g.fillStyle = '#9fb0d8'); for (const [x, y, a] of [[0.55, 0.3, 0.1], [0.56, 0.6, 0.08], [0.84, 0.3, 0.12], [0.86, 0.6, 0.08]]) g.fillRect(w * x, h * y, w * a, 4); (g.fillStyle = '#8fc04a'), g.beginPath(), g.arc(w * 0.74, h * 0.5, 11, 0, 7), g.fill(); }],
    full: plate(450, 40, '#dcdcd6', [['Full Throttle', 0.52, 'didot', 33, '#c03038']]),
    moto: [400, 240, (g, w, h) => { helmets(g, w, h); (g.fillStyle = '#131416'); for (const x of [0.3, 0.44]) g.beginPath(), g.ellipse(w * x, h * 0.48, w * 0.07, h * 0.24, 0, 0, 7), g.fill(); (g.fillStyle = '#d5d6d3'), g.fillRect(w * 0.1, h * 0.12, w * 0.08, h * 0.88); }],
    narrow: [120, 220, (g, w, h) => { pour(g, 0, 0, w, h, '#4a5254', '#1e2122'); (g.fillStyle = '#c8b23a'), g.beginPath(), g.ellipse(w * 0.6, h * 0.55, w * 0.22, h * 0.24, 0, 0, 7), g.fill(), (g.fillStyle = '#2f8a6a'), g.beginPath(), g.arc(w * 0.3, h * 0.6, 13, 0, 7), g.fill(); (g.fillStyle = '#d3d4cf'), g.fillRect(0, 0, 5, h), g.fillRect(w - 5, 0, 5, h), g.fillRect(0, 0, w, 5); }],
    last: [250, 86, (g, w, h) => { ground(g, w, h, '#4a4e50'), (g.fillStyle = '#a52a30'), g.fillRect(w * 0.6, 0, w * 0.4, h), (g.fillStyle = '#c3c6c6'); for (let k = 0; k < 9; k++) g.fillRect(w * (0.06 + 0.055 * k), h * 0.42, 8, h * 0.14); }],
  },
  glows: [['N', 3.8, 1.3, 3.2, 2.6, 2.2, 1.6], ['W', 5, 1.4, 3, 2.2, 2, 1.7], ['W', 10, 1.4, 2.8, 2.2, 2, 1.7]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_31': { 11921: biker }, '15_32': { 11704: grey, 11702: shops } };
