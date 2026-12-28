// Βασιλίσσης Σοφίας with Πανεπιστημίου, across from the Parliament, measured on panoramas of 2021 to 2025 (Mapillary 1488983109896173, 755127925455290, 284527757070323, 516054690229291, 3480937718720833, 1052223582389097,
// 172575112029548, 1150865178872384, 538768021304970, 1126589811461202, 713295463240124, 461242419111496). The Parliament and the Μεγάλη Βρεταννία are models of their own.
import { BIG, DOOR, ground } from './draw.js';

const AT = [90, -61];
/** More layers of the wall shader: a plain window, a band of office windows. */
const PLAIN = 2, BAND = 6;
const range = (n) => Array.from({ length: n }, (_, k) => k);

const MARBLE = 0xe9e6df, BRONZE = 0x4a3a31, IRONWORK = 0xd4d7d6, FOOT = 7.1, ROW = 2.98, TOP = FOOT + 7 * ROW;
// each front is so many glass prisms between pairs of marble fins, each prism with a flat face and two slanting ones
const SIDES = [['V', 3, 31.86, 8], ['P', 0, 20.34, 5]];
const prisms = SIDES.flatMap(([s, wall, l, n]) => range(n).map((k) => ({ s, wall, name: s + k, a: (k * l) / n + 0.36, z: ((k + 1) * l) / n - 0.36 })));
const ends = (f) => SIDES.flatMap(([s, , l, n]) => range(n + 1).flatMap((k) => f(s, (k * l) / n, k, n, l)));
const wide = (name) => (name[0] === 'V' ? 31.86 / 8 : 20.34 / 5) - 1.96;
const TINTS = [0x5d7484, 0x74838a, 0x4c5f6b, 0x85827a, 0x67767f, 0x3f4a52, 0x8a969b];
// behind most of the glass nothing is seen by day but the sky it mirrors; a few offices show, and have their lights on at night
const cells = prisms.flatMap(({ name }, i) => range(7).flatMap((k) => ['l', 'm', 'r'].map((e) => [name + e, e === 'm' ? wide(name) : 0.973, FOOT + 0.05 + k * ROW, FOOT - 0.05 + (k + 1) * ROW, k, (i * 5 + k * 7) % 9 < 2, e === 'm' ? TINTS[(i * 3 + k * 5 + ((i * k) % 4)) % 7] : [0x3d4246, 0x4b4f50, 0x34383b][(i + k * 2) % 3]])));
const ministry = {
  name: 'vas-sofias-panepistimiou ministry', at: AT, seed: 27286, levels: 8, gf: FOOT, fh: ROW, back: 0, first: 9, style: 5, paint: 0x5b5650,
  ring: [[14.7, -47.6, 1], [17.8, -67.7, 0], [49.3, -62.9, 2], [46.2, -42.8, 1]],
  frames: { V: { wall: 3 }, P: { wall: 0 }, gate: { wall: 3, from: [0.9, 1.5], to: [8.4, 6] }, low: { wall: 3, from: [8.4, 6], to: [31.6, 9] }, link: { wall: 3, from: [31.6, 9], to: [49.9, 6.24] },
    ...Object.fromEntries(prisms.flatMap(({ name, wall, a, z }) => [[`${name}l`, { wall, from: [a, 0.1], to: [a + 0.62, 0.85] }], [`${name}m`, { wall, from: [a + 0.62, 0.85], to: [z - 0.62, 0.85] }], [`${name}r`, { wall, from: [z - 0.62, 0.85], to: [z, 0.1] }]])) },
  storeys: { 0: [[20.34, 'blind']], 3: [[31.86, 'blind']] },
  plain: [...cells.filter(([, , , , , dark]) => !dark).map(([f, w, y0, y1, , , tint]) => [f, 0, w, y0, y1, 0.02, tint]), ['V', 0, null, -0.8, FOOT, 0, 0x2b2927], ['P', 0, null, -0.8, FOOT, 0, 0x2b2927]],
  panes: [
...cells.filter(([, , , , , dark]) => dark).map(([f, w, y0, y1, k]) => [f, 0, w, y0, y1, 0.02, BIG, 0, 1, k + 1]),
    ...prisms.map(({ s, a, z }) => [s, a, z, 5.3, 6.9, 0.04, BAND, 0, 1, 1]), ['V', 4.4, 7.6, 0, 3.4, 0.04, DOOR], ['P', 8.6, 11.7, 0, 3.7, 0.04, DOOR],
  ],
  boxes: [
    ...ends((s, u, k, n, l) => [[-0.3, -0.07], [0.07, 0.3]].filter(([a, z]) => u + a > -0.05 && u + z < l + 0.05).map(([a, z]) => [s, u + a, u + z, -0.7, TOP + 0.35, 0, 1.2, MARBLE])), ...ends((s, u, k, n) => (k % n ? [[s, u - 0.07, u + 0.07, FOOT, TOP + 0.2, 0, 0.7, BRONZE]] : [])),
    // the wide corner pier
    ['V', -1.2, 0.08, -0.7, TOP + 0.35, 0, 1.2, MARBLE],
    ...prisms.flatMap(({ name }) => range(8).flatMap((k) => ['l', 'm', 'r'].map((e) => [name + e, 0, e === 'm' ? wide(name) : 0.973, FOOT - 0.05 + k * ROW, FOOT + 0.05 + k * ROW, -0.02, 0.07, BRONZE]))),
    ...prisms.flatMap(({ name }) => [0, 1].map((e) => { const w = wide(name); return [`${name}m`, e * w - 0.04, e * w + 0.04, FOOT, TOP, -0.02, 0.07, BRONZE]; })),
    ['V', 0, 31.8, 3.9, 5.2, 0, 1.75, MARBLE], ['P', 0, 20.3, 3.9, 5.2, 0, 1.3, MARBLE], ...[[0.5, 3.6], [4.5, 7.7], [12.6, 15.8]].flatMap(([a, z]) => range(12).map((k) => ['P', a, z, k * 0.3, 0.24 + k * 0.3, 0.01, 0.06, 0x5d5e5f])), ['V', 1.5, 30.4, TOP + 0.05, TOP + 1.7, -1.9, -1.5, 0xa9aaa8], ['P', 1.5, 18.9, TOP + 0.05, TOP + 1.7, -1.9, -1.5, 0xa9aaa8],
    // the white gates, and the low wall with a rail along the garden
    ...range(5).map((k) => ['gate', k * 2.18 - 0.09, k * 2.18 + 0.09, -0.3, 3.3, -0.09, 0.09, IRONWORK]), ...[0.15, 1.7, 3.05].map((y) => ['gate', 0, 8.74, y, y + 0.12, -0.05, 0.05, IRONWORK]), ...range(50).map((k) => ['gate', 0.12 + k * 0.174, 0.2 + k * 0.174, 0.2, 3.1, -0.025, 0.025, IRONWORK]),
    ['low', 0, 23.4, -0.5, 0.95, -0.15, 0.1, 0xc3c1ba], ['low', 0, 23.4, 1.2, 1.27, -0.07, 0, IRONWORK], ...range(12).map((k) => ['low', 0.3 + k * 2.07, 0.36 + k * 2.07, 0.95, 1.2, -0.06, -0.01, IRONWORK]),
    // the white wall and the green gate next to it, between the garden and the mansion
    ['link', 0, 8.6, -0.6, 2.9, -0.2, 0.15, 0xf0efec], ...[[8.6, 9.5], [13.2, 14.1]].flatMap(([a, z]) => [['link', a, z, -0.6, 3.7, -0.45, 0.45, 0xcfccc4], ['link', a - 0.1, z + 0.1, 3.7, 3.95, -0.55, 0.55, 0xdedbd3], ['link', a + 0.28, z - 0.28, 3.95, 4.6, -0.16, 0.16, 0x26332c]]),
    ['link', 9.5, 13.2, 0, 2.3, -0.05, 0.05, 0x1f4537], ['link', 11.32, 11.38, 0, 2.9, 0.05, 0.08, 0x163529], ...range(16).map((k) => ['link', 9.6 + k * 0.235, 9.64 + k * 0.235, 2.3, 3, -0.02, 0.02, 0x163529]),
    ['link', 14.1, 18.4, -0.6, 0.75, -0.2, 0.2, 0xc9c6bd], ['link', 14.1, 18.4, 0.8, 2.9, -0.06, -0.02, 0x1f4537], ...range(14).map((k) => ['link', 14.2 + k * 0.3, 14.235 + k * 0.3, 0.75, 3.1, 0.02, 0.055, 0x163529]),
    ...[2.6, 4.4].map((u) => ['V', u, u + 0.08, 5.2, 13, 1.55, 1.63, 0xd9dcdc]),
  ],
  floors: prisms.flatMap(({ s, a, z }) => [[FOOT - 0.05, false], [TOP + 0.05, true]].map(([y, up]) => [s, [[a, 0], [z, 0], [z - 0.62, 0.9], [a + 0.62, 0.9]], y, up, 0x3a322c])),
  hedges: [['low', 0.4, 23, -0.9, 1.9], ['low', 1, 22.5, -2.2, 2.7], ['V', 9, 31, 3.1, 3.3], ['V', 9.5, 31, 1.9, 3.8], ['link', 14.3, 18.2, -0.75, 4.1], ['link', 1, 8, -1.2, 3.4]],
  boards: [['V', 2.7, 4.2, 11.6, 12.7, 1.59, 'greek'], ['V', 4.5, 6, 11.6, 12.7, 1.59, 'europe']],
  pictures: {
    greek: [150, 110, (g, w, h) => { ground(g, w, h, '#f4f5f6'); (g.fillStyle = '#1b5fae'), range(5).forEach((k) => g.fillRect(0, (k * 2 * h) / 9, w, h / 9)), g.fillRect(0, 0, h * 0.556, h * 0.556), (g.fillStyle = '#f4f5f6'), g.fillRect(h * 0.222, 0, h / 9, h * 0.556), g.fillRect(0, h * 0.222, h * 0.556, h / 9); }],
    europe: [150, 110, (g, w, h) => { ground(g, w, h, '#1f3f94'); (g.fillStyle = '#f5cf2e'), range(12).forEach((k) => { const a = (k * Math.PI) / 6; g.beginPath(), g.arc(w / 2 + 33 * Math.cos(a), h / 2 + 33 * Math.sin(a), 4.5, 0, 7), g.fill(); }); }],
  },
  glows: [['P', 10, 2, 3.2, 1.6, 1.4, 1.1], ['V', 6, 2, 3, 1.6, 1.4, 1.1]],
};

const PALE = 0xd9d4c8;
const slits = {
  name: 'vas-sofias-panepistimiou slits', at: AT, seed: 27281, levels: 8, gf: 8.4, fh: 2.6, back: 0, first: 9, style: 5, paint: PALE,
  ring: [[47, -92.3, 0], [50.9, -94.7, 2], [52.8, -92.3, 2], [59.7, -91.2, 0], [58.5, -83.9, 2], [55.1, -84.4, 2], [52.3, -66.4, 2], [48.7, -66.9, 2], [48.1, -63.1, 0], [17.8, -67.7, 1], [22.3, -96.9, 1], [22.9, -97.9, 1], [37.5, -107.1, 0]],
  frames: { P: { wall: 9 } }, storeys: { 9: [[29.54, 'blind']] },
  plain: [['P', 0, null, -0.8, 4.6, 0, 0x8f8a80]],
  panes: [...range(5).flatMap((k) => [...range(6).map((j) => ['P', 0.9 + k * 4.55, 2.7 + k * 4.55, 8.7 + j * 2.6, 11.2 + j * 2.6, 0.03, PLAIN, 0, 1, j + 1]), ['P', 0.9 + k * 4.55, 2.7 + k * 4.55, 5.4, 7.3, 0.03, PLAIN, 0, 1, 1], ['P', 0.6 + k * 4.55, 3.9 + k * 4.55, 0, 3.7, 0.04, k === 2 ? DOOR : BIG, 0, 1]]), ...range(6).map((j) => ['P', 24.2, 25.2, 9 + j * 2.6, 10.6 + j * 2.6, 0.03, PLAIN, 0, 1, j + 1])],
  boxes: [...range(6).map((k) => ['P', Math.max(0, 2.75 + (k - 1) * 4.55), Math.min(23.55, 0.85 + k * 4.55), 8.5, 25.2, 0, 0.45, PALE]), ['P', 0, 29.5, 7.9, 8.4, 0, 0.75, 0xc4beb1], ['P', 0, 29.5, 4.5, 4.75, 0, 0.9, 0x6b675f], ['P', 0, 29.5, 26.2, 26.7, 0, 0.6, PALE]],
  boards: [], pictures: {},
};

const CREAM = 0xf1ecd6, TRIM = 0xf8f7f1, GREEN = 0x1f4537, CORNICE = 13;
const facade = (f, l, us) => us.flatMap((u) => [[f, u - 1.05, u - 0.72, 8.1, 11.6, 0, 0.14, TRIM], [f, u + 0.72, u + 1.05, 8.1, 11.6, 0, 0.14, TRIM], [f, u - 1.1, u + 1.1, 11, 11.6, 0, 0.18, TRIM], [f, u - 1.3, u + 1.3, 11.6, 11.75, 0, 0.42, TRIM], [f, u - 0.95, u + 0.95, 11.75, 11.95, 0, 0.36, TRIM], [f, u - 0.5, u + 0.5, 11.95, 12.13, 0, 0.32, TRIM], [f, u - 1.3, u + 1.3, 7.9, 8.1, 0, 0.35, TRIM]]);
const mansion = {
  name: 'vas-sofias-panepistimiou mansion', at: AT, seed: 27293, levels: 2, gf: 7, fh: 7, back: 0, first: 9, style: 5, paint: CREAM,
  ring: [[55.5, -63.5, 0], [89.6, -58.3, 2], [86.3, -36.5, 1], [65.1, -39.7, 2], [67.2, -53.4, 2], [54.2, -55.4, 2]],
  frames: { F: { wall: 2 }, W: { wall: 3 }, fence: { wall: 2, from: [-1, 6], to: [21.4, 6] } }, storeys: { 2: [[21.44, 'blind']], 3: [[13.86, 'blind']] },
  plain: [['F', 0, null, -0.8, 7, 0, 0xe6e1cd], ['W', 0, null, -0.8, 7, 0, 0xe6e1cd]],
  panes: [...[3, 10.1, 17].map((u) => ['F', u - 0.72, u + 0.72, 8.1, 11, u === 10.1 ? 0.65 : 0.04, PLAIN, 0, 1, 1]), ...[2.5, 6.9, 11.3].map((u) => ['W', u - 0.72, u + 0.72, 8.1, 11, 0.04, PLAIN, 0, 1, 1]), ...[2.5, 6, 14.2, 17.7].map((u) => ['F', u - 0.6, u + 0.6, 1.6, 4.4, 0.04, PLAIN]), ['F', 9.2, 11, 0, 4.4, 0.65, DOOR], ...[2.5, 6.9, 11.3].map((u) => ['W', u - 0.6, u + 0.6, 1.6, 4.4, 0.04, PLAIN])],
  boxes: [
    ['F', 6.4, 13.8, -0.7, CORNICE, 0, 0.6, CREAM], ...facade('F', 21.44, [3, 17]), ...facade('W', 13.86, [2.5, 6.9, 11.3]),
    ...[6.7, 8.45, 11.3, 13.05].map((u) => ['F', u, u + 0.5, 7.9, 12.5, 0.6, 0.78, TRIM]), ['F', 6.4, 13.8, 7.55, 7.9, 0.6, 1.5, TRIM], ['F', 9, 11.2, 11.3, 11.6, 0.6, 0.85, TRIM],
    ...[7.95, 12.3].map((u) => ['F', u - 0.36, u + 0.36, 8.7, 10.9, 0.6, 0.63, 0xb9b6a8]),
    ...[['F', 21.44, 0], ['W', 13.86, 0]].flatMap(([f, l]) => [[f, 0, l, 6.9, 7.2, 0, 0.16, TRIM], [f, 0, l, 12.5, CORNICE, 0, 0.25, TRIM], [f, -0.4, l + 0.2, CORNICE, 13.4, 0, 0.75, TRIM], [f, 0, l, 14, 14.12, 0, 0.3, TRIM], [f, 0, l, 14.75, 14.95, -0.05, 0.32, TRIM], ...range(Math.round(l / 0.42)).map((k) => [f, 0.1 + k * 0.42, 0.28 + k * 0.42, 14.12, 14.75, 0.05, 0.22, TRIM])]),
    ...[0, 6.4, 13.2, 20.8].map((u) => ['F', u, u + 0.6, 14, 15, -0.05, 0.35, TRIM]), ['F', 6.4, 13.8, CORNICE, 13.4, 0.75, 1.3, TRIM],
    ['fence', 0, 22.4, -0.5, 0.75, -0.2, 0.2, 0xc9c6bd], ['fence', 0, 22.4, 0.8, 2.9, -0.06, -0.02, GREEN], ...range(5).map((k) => ['fence', k * 5.5 - 0.02, k * 5.5 + 0.42, 0.75, 3.25, -0.1, 0.1, 0x163529]), ...range(75).map((k) => ['fence', k * 0.3, 0.035 + k * 0.3, 0.75, 3.1, 0.02, 0.055, 0x163529]), ['fence', 0, 22.4, 2.8, 2.86, 0, 0.07, 0x163529],
  ],
  rails: [['F', 6.4, 13.8, 7.9, 0.85, 1.45, 'bars', 0xf3f1ea], ['F', 1.9, 4.1, 8.1, 0.8, 0.33, 'bars', 0xf3f1ea], ['F', 15.9, 18.1, 8.1, 0.8, 0.33, 'bars', 0xf3f1ea]],
  hedges: [['fence', 0.2, 22.2, -0.75, 4.1]],
  boards: [], pictures: {},
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_26': { 27286: ministry, 27281: slits, 27293: mansion } };
