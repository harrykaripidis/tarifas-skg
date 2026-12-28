// Φιλελλήνων, Όθωνος and Μητροπόλεως at Σύνταγμα, measured on panoramas of 2022 to 2025 (Mapillary 653300742836945, 817560583322560, 215272711332823, 124043797102114, 1692876868354253, 25671291575828590,
// 744862881429939, 918002790727688, 2798845577173897, 1924244594852131, 873282148575696). In December 2025 the shop at the corner was empty, behind its shutters.
import { BIG, CAFE, DOOR, OFFICE, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [-71, 49];
/** More layers of the wall shader: doors to a balcony, a shutter that is down, a window deep in a concrete frame. */
const FRENCH = 3, SHUTTER = 14, DEEP = 18, PLAIN = 2;
const range = (n) => Array.from({ length: n }, (_, k) => k);

const MARBLE = 0xdcd7cb, PILLAR = 0xcac5ba, CREAM = 0xbfb6a6, GLASS = 0xb4bab6, SOFFIT = 0x8d9092;
const N = 19.27, C = 3.95, D = 3.34, E = 28.57, OUT = 1.28, TOP = 25.7;
const floorAt = (k) => 5.4 + k * 2.9;
/** The bakery's white boards are full of holes, with lamps behind them. */
const holes = (text, at, small) => (g, w, h) => {
  ground(g, w, h, '#e4e4df');
  for (let y = 5; y < h; y += 7) for (let x = 5; x < w; x += 7) { const k = Math.sin(x * 0.021 + 1) * Math.cos(y * 0.05 + x * 0.013); if (k > 0.35) (g.fillStyle = y < h * 0.35 ? '#e7a35c' : '#b9a08c'), g.beginPath(), g.arc(x, y, 1.4 + 1.6 * k, 0, 7), g.fill(); }
  g.save(), g.translate(w * at, h * 0.5), g.transform(1, -0.12, -0.2, 1, 0, 0), says(g, text, 3, 4, w * 0.6, 'brush', h * 0.66, '#1d7a2c'), says(g, text, 0, 0, w * 0.6, 'brush', h * 0.66, '#35e04a'), g.restore();
  if (small) says(g, 'COFFEE & GREEK BAKERY', w * 0.8, h * 0.5, w * 0.34, 'tight', h * 0.15, '#33363a');
};
const loggias = {
  name: 'filellinon-mitropoleos loggias', at: AT, seed: 17972, levels: 8, gf: 5.4, fh: 2.9, back: 0, first: 9, style: 5, paint: CREAM,
  // the walls behind the loggias: the map has the edge of the floors, 1.28 m further out
  ring: [[-26.4, 36.2, 2], [-24.4, 23.1, 2], [-26.2, 22.8, 0], [-23.2, 3.78, 1], [-4.15, 6.67, 1], [-4.75, 10.57, 1], [-1.45, 11.07, 1], [-5.86, 39.3, 0]],
  frames: { N: { wall: 3 }, C: { wall: 4 }, D: { wall: 5 }, E: { wall: 6 },
    shops: { wall: 3, from: [-0.84, -3], to: [N, -3] }, arcade: { wall: 6, from: [0, -2.5], to: [29.5, -2.5] }, right: { wall: 3, from: [N, -3], to: [N, 1.2] }, left: { wall: 6, from: [0, 1.2], to: [0, -2.5] }, bakery: { wall: 3, from: [10.9, -5], to: [10.9, -2.65] } },
  storeys: { 3: [[N, 'blind']], 4: [[C, 'blind']], 5: [[D, 'blind']], 6: [[E, 'blind']] },
  plain: [['shops', 0, 8.7, -0.8, 4.5, 0, 0x8d8b86], ['shops', 8.7, 11.8, -0.8, 4.5, 0, 0x2f2c29], ['shops', 11.8, null, -0.8, 4.5, 0, 0x5f6d5e], ['arcade', 0, 7, -0.8, 4.5, 0, 0x9a958b], ['arcade', 7, 13.4, -0.8, 4.5, 0, 0x2b2e2e], ['arcade', 13.4, null, -0.8, 4.5, 0, 0x99958d], ['right', 0, null, -0.8, 4.5, 0, 0xb5ab9a], ['left', 0, null, -0.8, 4.5, 0, 0xb5ab9a],
    ['N', 0, null, 4.4, 5.4, 0, SOFFIT], ['C', 0, null, 4.4, 5.4, 0, SOFFIT], ['D', 0, null, 4.4, 5.4, 0, SOFFIT], ['E', 0, null, 4.4, 5.4, 0, SOFFIT]],
  panes: [
    ...range(7).flatMap((k) => { const y = floorAt(k); return [
      ['N', 0.3, 17.7, y + 0.15, y + 2.45, 0.04, BIG, OFFICE, 6, k + 1], ['C', 0.3, 3.7, y + 0.15, y + 2.45, 0.04, BIG, OFFICE, 1, k + 1], ['D', 0.5, 2.6, y + 0.15, y + 2.45, 0.04, BIG, OFFICE, 1, k + 1],
      ['E', 1.6, k % 2 ? 19.4 : 21, y + 0.15, y + 2.45, 0.04, BIG, OFFICE, 7, k + 1], ['E', 25, 27.2, y + 0.15, y + 2.45, 0.04, BIG, OFFICE, 1, k + 1],
    ]; }),
    ['shops', 0.25, 3, 0.35, 4.1, 0.04, SHUTTER], ['shops', 3.3, 7.7, 0.35, 4.1, 0.04, SHUTTER, 0, 2], ['shops', 9.2, 11, 0, 2.6, 0.04, DOOR], ['shops', 17.5, 19.8, 0, 3.4, 0.04, BIG, CAFE],
    ['arcade', 25.4, 29.2, 0.35, 4.1, 0.04, SHUTTER, 0, 2], ['arcade', 7.4, 13, 0.2, 4, 0.04, BIG, SMALL, 2], ['arcade', 1.4, 5.8, 0.2, 2.9, 0.04, BIG, SMALL, 2],
    ['shops', 12.1, 14.5, 0.75, 2.75, 0.42, BIG, CAFE], ['shops', 14.9, 17.2, 0.75, 2.75, 0.42, BIG, CAFE],
  ],
  boxes: [
    // the edge of the arcade, all the way round the corner
    ['N', -OUT - 0.75, N + 0.6, 4.4, 5.4, 0, OUT + 0.75, MARBLE], ['C', 2.1, C, 4.4, 5.4, 0, OUT + 0.75, MARBLE], ['D', -OUT - 0.75, D, 4.4, 5.4, 0, OUT + 0.75, MARBLE], ['E', -0.3, E, 4.4, 5.4, 0, OUT + 0.75, MARBLE],
    ...range(7).flatMap((k) => { const y = floorAt(k + 1), top = k === 6 ? 0.32 : 0.2, o = OUT + (k === 6 ? 0.15 : 0); return [['N', -o, N - 1.3, y - 0.12, y + top, 0, o, MARBLE], ['C', 1.3, C, y - 0.12, y + top, 0, o, MARBLE], ['D', -o, D, y - 0.12, y + top, 0, o, MARBLE], ['E', 1.3, E, y - 0.12, y + top, 0, o, MARBLE]]; }),
    // glass in front of each floor
    ...range(7).flatMap((k) => { const y = floorAt(k) + (k ? 0.2 : 0.02), z = y + (k ? 0.62 : 0.2); return [['N', -OUT, N - 1.3, y, z, OUT - 0.1, OUT - 0.06, GLASS], ['C', OUT, C, y, z, OUT - 0.1, OUT - 0.06, GLASS], ['D', -OUT, D - OUT, y, z, OUT - 0.1, OUT - 0.06, GLASS], ['E', 1.3, E + OUT, y, z, OUT - 0.1, OUT - 0.06, GLASS]]; }),
    ...range(13).map((k) => ['N', -0.86 + k * 1.52, -0.72 + k * 1.52, 5.4, TOP, 0.35, OUT - 0.14, PILLAR]), ...range(17).map((k) => ['E', 2.6 + k * 1.6, 2.74 + k * 1.6, 5.4, TOP, 0.35, OUT - 0.14, PILLAR]),
    ['N', N - 1.3, N, 5.4, TOP + 0.3, 0, OUT + 0.02, MARBLE], ['E', 0, 1.3, 5.4, TOP + 0.3, 0, OUT + 0.02, MARBLE],
    ...[0.3, 6.2, 12.2, 18.2].map((u) => ['N', u - 0.33, u + 0.33, -0.8, 4.4, 0.35, 1.05, PILLAR]), ...[0.6, 7.2, 14, 20.8, 27.6].map((u) => ['E', u - 0.33, u + 0.33, -0.8, 4.4, 0.35, 1.05, PILLAR]),
    ['shops', 3, 3.3, -0.6, 4.3, 0, 0.12, 0xb8bab9], ['shops', 7.7, 8.6, -0.6, 2.6, 0, 0.3, 0xb8bab9], ['shops', 7.7, 8.6, 2.6, 4.3, 0, 0.26, 0x5d554b], ['shops', -0.1, 7.7, -0.7, 0.35, 0, 0.1, 0xa3a5a4], ['arcade', 25.2, 29.4, -0.7, 0.35, 0, 0.1, 0xa3a5a4],
    // the bakery comes out of the wall
    ['shops', 11.8, 17.35, -0.6, 0.75, 0, 0.4, 0x7f8f7c], ['shops', 11.8, 17.35, 2.75, 4.3, 0, 0.38, 0x6e7c6b], ['shops', 11.8, 12.1, 0.75, 2.75, 0, 0.4, 0x1d1f20], ['shops', 14.5, 14.9, 0.75, 2.75, 0, 0.4, 0x1d1f20], ['shops', 17.2, 17.35, 0.75, 2.75, 0, 0.4, 0x1d1f20], ['shops', 11.7, 17.4, 2.72, 3.78, 0.38, 0.5, 0xe4e4df],
    ['shops', 17.45, 17.7, -0.6, 4.3, 0, 0.5, 0xc98a1e], ['shops', 17.7, 20, 3.4, 4.3, 0, 0.5, 0xc98a1e],
    ...[0.2, 1.1].map((u) => ['arcade', 20.6 + u, 21.3 + u, 2.9, 3.5, 0, 0.05, 0x24262a]), ['arcade', 7, 13.4, 4, 4.3, 0, 0.12, 0x1d1f20],
    ['N', 11.84, 12.56, 0, 3.6, 0.3, 1.1, 0xeceeea],
  ],
  floors: [['N', [[-4, 2], [N, 2], [N, -3], [-4, -3]], 4.38, false, SOFFIT], ['E', [[0, 2], [E + 1, 2], [E + 1, -2.5], [0, -2.5]], 4.36, false, SOFFIT]],
  boards: [['shops', 11.72, 17.38, 2.74, 3.76, 0.52, 'gregoris', 0.8], ['N', 11.85, 12.55, 0.05, 3.55, 1.12, 'banner', 0.15], ['arcade', 22.6, 24, 0.5, 1.35, 0.05, 'spray']],
  pictures: {
    gregoris: [640, 115, holes('Γρηγόρης', 0.3, true)],
    banner: [90, 450, (g, w, h) => { ground(g, w, h, '#eef0ec'); (g.fillStyle = '#2f9a55'), g.fillRect(w * 0.45, 0, w * 0.55, h * 0.45), (g.fillStyle = '#b9b94a'), g.fillRect(w * 0.45, h * 0.45, w * 0.55, h * 0.55); says(g, 'Γρηγόρης', w * 0.72, h * 0.08, w * 0.5, 'brush', 22, '#fff'), says(g, 'Coffee', w * 0.72, h * 0.16, w * 0.5, 'comic', 17, '#fff'), says(g, 'on Ice', w * 0.72, h * 0.2, w * 0.5, 'comic', 17, '#fff'); for (const y of [0.36, 0.76]) (g.fillStyle = '#f4efe4'), g.fillRect(w * 0.6, h * y, w * 0.24, h * 0.05), (g.fillStyle = '#4a2a18'), g.fillRect(w * 0.6, h * (y + 0.04), w * 0.24, h * 0.09); for (let k = 0; k < 4; k++) (g.fillStyle = '#1f7a42'), g.fillRect(3, h * (0.14 + k * 0.22), w * 0.38, h * 0.05), (g.fillStyle = '#c98f4a'), g.beginPath(), g.ellipse(w * 0.22, h * (0.25 + k * 0.22), 14, 8, 0, 0, 7), g.fill(); }],
    spray: [180, 106, (g, w, h) => { ground(g, w, h, '#8b8780'); g.lineWidth = 11, g.lineJoin = 'round', g.strokeStyle = '#a8a47c', g.beginPath(), g.moveTo(24, 30), g.lineTo(60, 24), g.lineTo(34, 78), g.lineTo(76, 74), g.moveTo(98, 34), g.quadraticCurveTo(140, 8, 138, 44), g.lineTo(100, 80), g.lineTo(150, 78), g.stroke(); g.lineWidth = 5, g.strokeStyle = '#1c1c1a', g.stroke(); }],
  },
  glows: [['N', 13, -1.4, 3.4, 2.6, 2, 1.2], ['N', 17, -1.4, 2.8, 2.6, 1.8, 0.9]],
};

const STONE = 0xe9e5da, GROOVE = 0xb5afa3, RED = 0x9c2a28, IRON = 0x86898a;
const WN = 14.06, WW = 30.33, storey = (k) => 7.2 + k * 3.7;
// the windows of a front, and the balconies of the upper floors: a balcony from end to end, where neither of them says otherwise
const windowsOf = { N: [2.7, 6.6, 8.8, 12.4], W: [4.6, 6.4, 8.2, 12.5, 16, 19.6, 23.2, 25.9, 27.5, 29.1] };
const irons = { N: [[0.5, 4.1], [4.8, 10.3], [10.8, 13.8]], W: [[3.4, 9.5], [10.9, 14.2], [14.5, 17.7], [18, 21.3], [21.6, 24.8], [25.1, 30.1]] };
const balustrade = (f, a, z, y) => [[f, a, z, y - 0.22, y + 0.06, 0, 1.05, STONE], [f, a, z, y + 0.92, y + 1.06, 0.82, 1.05, STONE], ...range(Math.round((z - a) / 1.7) + 1).map((k, _, l) => { const u = a + (k * (z - a - 0.34)) / (l.length - 1); return [f, u, u + 0.34, y + 0.06, y + 0.92, 0.84, 1.03, STONE]; })];
const iron = (f, y, list) => list.map(([a, z]) => [f, a, z, y - 0.2, y + 0.05, 0, 1, STONE]);
const goodys = {
  name: 'filellinon-mitropoleos goodys', at: AT, seed: 17995, levels: 6, gf: 7.2, fh: 3.7, back: 0, first: 9, style: 5, paint: STONE,
  ring: [[15.4, 40.6, 1], [20.6, 10.7, 1], [34.5, 13.1, 0], [29.3, 42.9, 0]],
  frames: { W: { wall: 0 }, N: { wall: 1 } },
  storeys: { 0: [[WW, 'blind']], 1: [[WN, 'blind']] },
  plain: [['W', 0, null, -0.8, 7.2, 0, STONE], ['N', 0, null, -0.8, 7.2, 0, STONE]],
  panes: [
    ...Object.entries(windowsOf).flatMap(([f, l]) => range(5).flatMap((k) => l.map((u) => [f, u - 0.95, u + 0.95, storey(k) + 0.06, storey(k) + 3.1, 0.03, FRENCH, 0, 1, k + 1]))),
    ...[4.6, 6.4, 8.2, 12.1, 15.4, 19.2, 22.5, 26, 28.4].map((u) => ['W', u - 0.6, u + 0.6, 4.75, 6.45, 0.04, SHOP, OFFICE]), ...[2.7, 6.6, 8.8, 12.4].map((u) => ['N', u - 0.6, u + 0.6, 4.75, 6.45, 0.04, SHOP, OFFICE]),
    ['N', 0.9, 3.4, 0, 3, 0.04, SHOP, CAFE], ['N', 5.6, 9.5, 0, 3, 0.04, BIG, CAFE], ['N', 11, 13.3, 0.7, 3, 0.04, SHOP, CAFE],
    ['W', 3.2, 4.9, 0, 3, 0.04, SHOP, CAFE], ['W', 5.5, 7, 0, 3, 0.04, SHOP, CAFE], ['W', 7.6, 9.3, 0, 3, 0.04, SHOP, CAFE], ['W', 11, 13, 0, 2.3, 0.04, SHOP, CAFE], ['W', 14.2, 16.6, 0, 3, 0.04, SHUTTER], ['W', 17.6, 18.8, 0, 3, 0.04, DOOR], ['W', 20, 22.8, 0, 3, 0.04, BIG, SMALL], ['W', 23.6, 26.2, 0, 3, 0.04, SHUTTER], ['W', 27, 29.5, 0, 3, 0.04, BIG, SMALL],
  ],
  boxes: [
    ...[['W', WW], ['N', WN]].flatMap(([f, l]) => [
      ...range(12).map((k) => [f, 0, l, 0.35 + k * 0.56, 0.38 + k * 0.56, 0, 0.022, GROOVE]), [f, 0, l, 3.86, 4.02, 0, 0.16, 0xf3eee2], [f, -0.1, l, 7, 7.2, 0, 0.3, STONE], [f, -0.1, l, 21.75, 22, 0, 0.32, STONE], [f, -0.2, l, 25.3, 25.7, 0, 0.45, STONE], [f, -0.3, l, 25.7, 25.95, 0, 0.75, STONE], [f, 0, l, 25.95, 26.8, -0.25, 0.08, STONE],
    ]),
    ...[2.6, 10.1, 25, 29.9].map((u) => ['W', u, u + 0.42, 7.2, 21.75, 0, 0.18, STONE]), ...[0, 4.2, 10.3, 13.7].map((u) => ['N', u, u + 0.36, 7.2, 21.75, 0, 0.18, STONE]), ...[14.1, 17.75, 21.4].map((u) => ['W', u, u + 0.34, 7.2, 21.75, 0, 0.12, STONE]),
    ...balustrade('W', 3.2, 29.9, storey(0)), ...balustrade('N', 0.1, 13.9, storey(0)), ...balustrade('W', 10.9, 24.8, storey(2)),
    ...iron('W', storey(1), irons.W), ...iron('W', storey(2), [irons.W[0], irons.W[5]]), ...iron('W', storey(3), irons.W), ...iron('W', storey(4), [irons.W[0], [10.9, 24.8], irons.W[5]]), ...[1, 2, 3, 4].flatMap((k) => iron('N', storey(k), irons.N)),
    // what stands over the windows of the first and of the third floor
    ...windowsOf.N.flatMap((u) => [['N', u - 0.95, u + 0.95, storey(0) + 3, storey(0) + 3.14, 0, 0.28, STONE], ['N', u - 0.5, u + 0.5, storey(0) + 3.14, storey(0) + 3.3, 0, 0.22, STONE]]), ...[12.5, 16, 19.6, 23.2].flatMap((u) => [0, 2].flatMap((k) => [['W', u - 0.95, u + 0.95, storey(k) + 3, storey(k) + 3.14, 0, 0.28, STONE], ['W', u - 0.5, u + 0.5, storey(k) + 3.14, storey(k) + 3.3, 0, 0.22, STONE]])),
    ['W', 10.95, 13.05, 2.35, 3.15, 0, 0.14, 0x17181a], ['N', 0.8, 3.5, 4.1, 4.75, 0.1, 0.18, 0xd8cda8], ['N', 5.7, 8, 4.15, 4.8, 0.1, 0.2, 0x8c2422],
  ],
  cloths: [['W', 2.9, 5.15, 3.8, 0.85, 0.75, RED], ['W', 5.17, 7.3, 3.8, 0.85, 0.75, RED], ['W', 7.32, 9.6, 3.8, 0.85, 0.75, RED], ['W', 10.6, 13.4, 3.8, 0.85, 0.6, RED], ['N', 0.6, 3.6, 3.8, 0.85, 0.75, RED], ['N', 5.3, 9.8, 3.8, 0.85, 0.75, RED], ['N', 10.7, 13.5, 3.8, 0.85, 0.75, RED]],
  rails: [
    ['W', 3.3, 29.8, storey(0) + 0.06, 0.86, 0.93, 'bars', 0xf2ecdf], ['N', 0.2, 13.8, storey(0) + 0.06, 0.86, 0.93, 'bars', 0xf2ecdf], ['W', 11, 24.7, storey(2) + 0.06, 0.86, 0.93, 'bars', 0xf2ecdf],
    ...[1, 3].flatMap((k) => irons.W.map(([a, z]) => ['W', a, z, storey(k), 1, 0.96, 'ornate', IRON])), ...[0, 5].map((j) => ['W', ...irons.W[j], storey(2), 1, 0.96, 'ornate', IRON]), ...[irons.W[0], [10.9, 24.8], irons.W[5]].map(([a, z]) => ['W', a, z, storey(4), 1, 0.96, 'ornate', IRON]), ...[1, 2, 3, 4].flatMap((k) => irons.N.map(([a, z]) => ['N', a, z, storey(k), 1, 0.96, 'ornate', IRON])),
  ],
  boards: [['W', 11, 13, 2.4, 3.1, 0.16, 'name', 0.9], ['N', 5.75, 7.95, 4.18, 4.77, 0.22, 'red', 0.4], ['W', 5.5, 7, 2.45, 2.95, 0.07, 'burger', 0.4], ['N', 11.05, 13.25, 2.3, 2.9, 0.07, 'burger', 0.4]],
  pictures: { name: plate(260, 92, '#17181a', [["GOODY'S", 0.36, 'slab', 50, '#ff3240'], ['BURGER HOUSE', 0.78, 'thin', 22, '#efe9e4']]), red: plate(250, 66, '#8c2422', [["GOODY'S BURGER HOUSE", 0.52, 'slab', 24, '#f1e6da']]), burger: plate(200, 60, '#27424f', [['BURGER HOUSE', 0.52, 'thin', 25, '#e8eef0']]) },
  glows: [['N', 7, 1.2, 3.2, 2.6, 2, 1.3], ['W', 6.2, 1.2, 3.4, 2.6, 1.9, 1.2], ['W', 12, 1.2, 2.4, 3, 0.9, 0.8]],
};

const BAND = 0xb3aea4, BROWN = 0xa39786;
const ribbon = {
  name: 'filellinon-mitropoleos ribbon', at: AT, seed: 18012, levels: 8, gf: 5.2, fh: 2.9, back: 0, first: 9, style: 5, paint: BAND,
  ring: [[-44.1, -0.8, 1], [-23, 2.5, 0], [-24.9, 14.2, 2], [-27.2, 13.9, 2], [-30.8, 37.4, 2], [-49.6, 34.5, 0]],
  frames: { N: { wall: 0 } },
  storeys: { 0: [[16.6, 'blind'], [21.36, 'blind', { tint: BROWN }]] },
  plain: [['N', 0, 16.6, -0.8, 5.2, 0, 0x6d6a65], ['N', 16.6, null, -0.8, 5.2, 0, BROWN]],
  panes: [...range(7).flatMap((k) => { const y = 5.2 + k * 2.9; return [['N', 0.3, 15.9, y + 0.9, y + 2.65, 0.04, BIG, OFFICE, 6, k + 1], ['N', 17.4, 21.36, y, y + 2.9, 0.04, DEEP, 0, 2, k + 1]]; }),
    ...[0.5, 5.8, 11].map((u) => ['N', u, u + 4.6, 0.1, 3.3, 0.04, BIG, SMALL, 2]), ['N', 17.6, 21, 0.1, 3.3, 0.04, BIG, SMALL]],
  boxes: [
    ...range(8).map((k) => ['N', 0, 16, 5 + k * 2.9, 5.95 + k * 2.9, 0, 0.42, BAND]), ...range(7).map((k) => ['N', 0.3, 15.9, 6.55 + k * 2.9, 6.62 + k * 2.9, 0.04, 0.12, 0xe6e6e2]), ...range(13).map((k) => ['N', 0.3 + k * 1.29, 0.4 + k * 1.29, 5.2, 25.3, 0.02, 0.14, 0xe6e6e2]),
    ['N', 0, 0.3, 5.2, 25.5, 0, 0.42, BAND], ['N', 16, 17.2, -0.6, 25.9, 0, 0.6, BAND], ['N', 0.2, 16, 3.5, 4.5, 0, 0.3, 0x35373a], ...range(8).map((k) => ['N', 17.2, 21.36, 4.95 + k * 2.9, 5.3 + k * 2.9, 0, 0.55, BROWN]), ...range(5).map((k) => ['N', 17.3 + k * 0.97, 17.5 + k * 0.97, 5.2, 25.5, 0, 0.5, BROWN]),
  ],
  rails: [['N', 0, 16, 25.9, 0.8, 0.1, 'bars', 0x5b5d5e]],
  boards: [], pictures: {},
  glows: [['N', 8, 1.2, 3, 1.8, 1.8, 1.7]],
};
const CRATE = 17.5;
const crate = {
  // not an office for the wall shader (style 5): with this number it would face the walls round the windows with bricks
  name: 'filellinon-mitropoleos crate', at: AT, seed: 17997, levels: 8, gf: 5.2, fh: 2.9, back: 0, first: 9, style: 0, paint: BROWN,
  ring: [[-62.1, 0.9, 1], [-61.4, -3.4, 1], [-44.1, -0.8, 0], [-46.5, 15, 0], [-67.5, 11.7, 1], [-65.7, 0.3, 1]],
  frames: { N: { wall: 1 }, A: { wall: 0 }, B: { wall: 4 }, c: { wall: 5 } },
  storeys: { 1: [[CRATE, 'blind']], 0: [[4.36, 'blind']], 4: [[11.54, 'blind']], 5: [[3.65, 'blind']] },
  plain: [['N', 0, null, -0.8, 5.2, 0, 0x8f8576], ['A', 0, null, -0.8, 5.2, 0, 0x8f8576], ['B', 0, null, -0.8, 5.2, 0, 0x8f8576], ['c', 0, null, -0.8, 5.2, 0, 0x8f8576]],
  panes: [...range(7).flatMap((k) => { const y = 5.2 + k * 2.9; return [['N', 0, CRATE, y, y + 2.9, 0.04, DEEP, 0, 9, k + 1], ['B', 0.4, 11, y, y + 2.9, 0.04, PLAIN, 0, 4, k + 1]]; }), ...[0.6, 4.9, 9.2, 13.4].map((u) => ['N', u, u + 3.6, 0.1, 3.3, 0.04, BIG, SMALL])],
  boxes: [...range(8).map((k) => ['N', 0, CRATE, 4.95 + k * 2.9, 5.3 + k * 2.9, 0, 0.55, BROWN]), ...range(18).map((k) => ['N', 0.02 + k * 1.015, 0.2 + k * 1.015, 5.2, 25.5, 0, 0.5, BROWN]), ['N', 0, CRATE, 25.6, 26.6, -0.3, 0.1, 0x7f766a]],
  boards: [], pictures: {},
};

const SEA = 0x4b5856, dark = (k) => 4.2 + k * 2.75;
const curtain = {
  name: 'filellinon-mitropoleos curtain', at: AT, seed: 17999, levels: 9, gf: 4.2, fh: 2.75, back: 0, first: 9, style: 5, paint: 0xd9cfb8,
  ring: [[34.5, 13.1, 1], [49, 15.6, 0], [45.4, 36, 2], [38.1, 34.7, 2], [37.4, 38.7, 2], [30.2, 37.5, 0]],
  frames: { N: { wall: 0 } },
  // two houses that the map has as one: an old one, and next to it an office block of glass
  storeys: { 0: [[4.7, 'blind'], [14.71, 'blind', { tint: 0x33383a }]] },
  plain: [['N', 0, 4.7, -0.8, 4.2, 0, 0xc9bfa8], ['N', 4.7, null, -0.8, 4.2, 0, 0x4a4744]],
  panes: [...range(8).flatMap((k) => [['N', 5.1, 14.6, dark(k) + 1.15, dark(k) + 2.7, 0.04, BIG, OFFICE, 4, k + 1], ...(k < 7 ? [['N', 0.3, 4.4, dark(k) + 0.1, dark(k) + 2.7, 0.03, FRENCH, 0, 2, k + 1]] : [])]), ['N', 0.4, 4.3, 0.1, 2.9, 0.04, BIG, SMALL], ['N', 5.3, 9.6, 0.1, 2.9, 0.04, BIG, CAFE, 2], ['N', 10, 14.4, 0.1, 2.9, 0.04, BIG, CAFE, 2]],
  boxes: [...range(8).map((k) => ['N', 5.1, 14.6, dark(k) - 0.05, dark(k) + 1.15, 0, 0.12, SEA]), ...range(11).map((k) => ['N', 5.05 + k * 0.95, 5.12 + k * 0.95, 4.2, 26.2, 0, 0.2, 0xb4b9b7]), ['N', 4.7, 5.05, 3.4, 26.9, 0, 0.35, 0xc9c5ba], ['N', 5.05, 14.71, 26.2, 26.9, -0.2, 0.3, 0xc9c5ba], ['N', 0, 4.7, 23.4, 23.8, 0, 0.5, 0xd9cfb8], ['N', 5.2, 11.5, 3.1, 3.8, 0, 0.3, 0xc2562a]],
  cloths: [['N', 10, 14.6, 3.9, 1.6, 0.7, 0x8f2a28]],
  boards: [], pictures: {},
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_27': { 17972: loggias, 17995: goodys, 18012: ribbon, 17997: crate, 17999: curtain } };
