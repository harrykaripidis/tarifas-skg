// Λεωφόρος Συγγρού with Αμαλίας and Διονυσίου Αρεοπαγίτου. No panorama was ever taken here: measured on ordinary photographs, Mapillary 1444171007491118, 957592183670858, 496797435284255, 374107738420010, 4208880842715620, 681141406244975,
// 140583181767022, 9713387555413558, 307137144195146, 337125414411134, 934637547294050, 564620944524525, 1064625480611625, 477525390224833, 272072861312144, 255730899663016, 287463846422598, 928702727881271, 285606326559264 (2016 to 2026).
// See src/world/portrait.js for what the numbers are.
import { BIG, CAFE, CLOTHES, DOOR, MARKET, OFFICE, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [-271, 622];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const range = (n) => Array.from({ length: n }, (_, k) => k);
const long = ([a, b], [c, d]) => Math.hypot(a - c, b - d);
const fade = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x + w * 0.4, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
const sashes = (n, frame, a, b, edge = 4) => (g, w, h) => { ground(g, w, h, frame); for (const k of range(n)) fade(g, (w * k) / n + edge, edge, w / n - 2 * edge, h - 2 * edge, a, b); };
const slats = (col, gap = 6) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = 'rgba(0,0,0,.2)'); for (let y = 0; y < h; y += gap) g.fillRect(0, y, w, gap * 0.3); };
/** Letters that nobody can read, fat ones with an edge or thin strokes. */
const tag = (back, inks, seed, fat) => (g, w, h) => {
  const r = dice(seed); slats(back, 7)(g, w, h), (g.lineCap = g.lineJoin = 'round');
  for (const [k, col] of inks.entries()) {
    const n = fat ? 5 : 3 + Math.floor(3 * r()), y = h * (fat ? 0.55 : 0.3 + 0.22 * k), q = h * (fat ? 0.26 : 0.1 + 0.08 * r()), from = fat ? 0.1 : 0.05 + 0.3 * r();
    for (const j of range(n)) { const x = fat ? w * (0.1 + (0.8 * (j + 0.5)) / n) + 14 * r() : w * from + q * (1.1 + 0.5 * r()) * j + q; g.beginPath(), g.moveTo(x - q * 0.4, y + q * (0.7 + 0.3 * r())), g.bezierCurveTo(x - q, y - q * 1.3, x + q * r(), y - q * 1.5, x + q * 0.4, y - q * 0.2), g.quadraticCurveTo(x - q * 0.3, y + q * 0.2, x + q * 0.5, y + q * r()); if (fat) (g.strokeStyle = '#1f5a52'), (g.lineWidth = q * 0.75), g.stroke(); (g.strokeStyle = col), (g.lineWidth = fat ? q * 0.45 : 3), g.stroke(); }
  }
};
const casement = [64, 88, (g, w, h) => { ground(g, w, h, '#f1efe9'); for (const x of [0.07, 0.54]) fade(g, w * x, h * 0.05, w * 0.39, h * 0.9, '#8ba0b2', '#34424f'); }];
const roller = [48, 60, slats('#e9e6dc', 5)];

// The block of flats at the corner: the bay is round, so the ring goes round it in six steps.
const BEND = range(7).map((k) => { const t = k / 6, a = [-25.15, 36.22], m = [-21.2, 35.6], z = [-21.08, 39.6]; return a.map((v, i) => (1 - t) ** 2 * v + 2 * t * (1 - t) * m[i] + t * t * z[i]); });
const STEP = range(6).map((k) => long(BEND[k], BEND[k + 1]));
const PLASTER = 0xd3c6a8, STONE = 0xe9e2d2, FLOOR = (k) => 4.9 + 3.1 * k;
const AROUND = [['E', 0], ['E'], ...[5, 4, 3, 2, 1, 0].map((k) => ['c' + k]), ['N', 10.7]];
/** A name in a running hand: the photographs are too dark to read it. */
const script = [230, 60, (g, w, h) => { const r = dice(9); ground(g, w, h, '#eee6d6'); g.strokeStyle = '#4a463f', g.lineWidth = 3, g.lineCap = 'round', g.beginPath(), g.moveTo(20, h * 0.62); for (let x = 20; x < w - 40; x += 17) g.bezierCurveTo(x + 14, h * (0.05 + 0.3 * r()), x - 8, h * 0.2, x + 17, h * (0.55 + 0.15 * r())); g.stroke(); }];
const globe = [56, 56, (g, w, h) => { ground(g, w, h, '#eee6d6'); g.fillStyle = '#cfc4ae', g.beginPath(), g.arc(w / 2, h / 2, w * 0.45, 0, 7), g.fill(), (g.fillStyle = '#fffaf0'), g.beginPath(), g.arc(w / 2, h / 2, w * 0.41, 0, 7), g.fill(); }];
const flats = {
  name: 'syngrou-amalias flats', at: AT, seed: 5421, levels: 6, gf: 4.9, fh: 3.1, back: 0, first: 9, paint: PLASTER,
  ring: [[-35.8, 48.5, 1], [-35.8, 37.9, 1], ...BEND.map(([x, z]) => [x, z, 1]), [-20.8, 48.7, 0]],
  frames: { W: { wall: 0 }, N: { wall: 1 }, ...Object.fromEntries(range(6).map((k) => ['c' + k, { wall: 2 + k }])), E: { wall: 8 } },
  storeys: { 0: [[5.3, 'flats'], [10.6, 'flats']], 1: [[10.78, 'blind']], ...Object.fromEntries(range(6).map((k) => [2 + k, [[STEP[k], 'blind']]])), 8: [[9.1, 'blind']] },
  plain: ['W', 'N', 'c0', 'c1', 'c2', 'c3', 'c4', 'c5', 'E'].map((f) => [f, 0, null, -0.8, 4.9, 0, STONE]),
  panes: [['E', 0.6, 2.2, 0, 2.9, 0.04, DOOR], ['E', 5.6, 8.2, 0.7, 3.1, 0.04, BIG, CAFE], ['N', 5.8, 8, 0.6, 3.1, 0.04, SHOP, CAFE], ['N', 8.7, 10.3, 0.6, 3.1, 0.04, SHOP, CAFE], ['W', 1, 4, 0.7, 3, 0.04, BIG, SMALL], ['W', 6.6, 8, 0, 2.7, 0.04, DOOR]],
  boxes: [
    ...[0.15, 2.5, 5, 8.6].map((u) => ['E', u, u + 0.32, -0.8, 4.4, 0, 0.14, 0xe2dac8]), ...[0.3, 5.3, 8.2].map((u) => ['N', u, u + 0.32, -0.8, 4.4, 0, 0.14, 0xe2dac8]),
    // the two shafts beside the door in the round corner, with a small tree in front of each
    ['c4', 0.3, 0.75, -0.8, 4.4, 0, 0.35, 0xf0eadc], ['c1', 0.3, 0.75, -0.8, 4.4, 0, 0.35, 0xf0eadc], ['c4', 0.32, 0.73, 0, 0.55, 0.45, 0.85, 0x3b3c3c], ['c1', 0.32, 0.73, 0, 0.55, 0.45, 0.85, 0x3b3c3c],
    ...[1, 2, 3, 4].flatMap((k) => [['E', 0.3, 8.5, FLOOR(k) - 0.22, FLOOR(k) + 0.02, 0, 1.15, 0xe0d8c4], ['N', 0.5, 10.6, FLOOR(k) - 0.22, FLOOR(k) + 0.02, 0, 1.15, 0xe0d8c4]]),
    ['E', 0, 8.9, 20.4, 22, -9, -1.2, 0xd8ccb0], ['E', 0, 9.1, 22, 22.2, -9, -0.9, 0xe0d8c4],
  ],
  sweeps: [
    { path: AROUND, col: 0xf0ebdf, profile: [[0, 4.42], [1.5, 4.5], [1.5, 4.82], [0, 4.9]] },
    { path: AROUND, col: 0xe0d8c4, profile: [[0, 20.1], [0.45, 20.2], [0.45, 20.42], [0, 20.5]] },
    ...[0, 1, 2, 3, 4].map((k) => ({ path: AROUND.slice(1, 8), col: 0xe0d5ba, profile: [[0, FLOOR(k) + 0.62], [0.12, FLOOR(k) + 0.65], [0.12, FLOOR(k) + 0.77], [0, FLOOR(k) + 0.8]] })),
  ],
  rails: [...[1, 2, 3, 4].flatMap((k) => [['E', 0.3, 8.5, FLOOR(k) + 0.02, 0.92, 1.08, 'bars', 0xe6dfcd], ['N', 0.5, 10.6, FLOOR(k) + 0.02, 0.92, 1.08, 'bars', 0xe6dfcd]]), ...['E', 'N'].map((f) => [f, 0, null, 20.5, 0.8, -0.1, 'bars', 0xcfc6b2]), ...range(6).map((k) => ['c' + k, 0, null, 20.5, 0.8, -0.1, 'bars', 0xcfc6b2])],
  sun: true, hedges: [['c4', 0.3, 0.75, 0.65, 1.5], ['c1', 0.3, 0.75, 0.65, 1.5]],
  boards: [
    ...range(5).flatMap((k) => range(6).map((j) => ['c' + j, 0.09, STEP[j] - 0.09, FLOOR(k) + 0.82, FLOOR(k) + 2.4, 0.05, (k * 2 + Math.floor(j / 2)) % 5 === 1 ? 'roller' : 'bay', 0])),
    ...range(5).flatMap((k) => [['E', 1], ['E', 3.9], ['E', 6.7], ['N', 1.2], ['N', 4.6], ['N', 8]].map(([f, u], j) => [f, u, u + 1.35, FLOOR(k) + (k ? 0.1 : 0.85), FLOOR(k) + 2.3, 0.05, (k * 3 + j * 2) % 7 < 3 ? 'roller' : 'casement', 0])),
    ['N', 1, 5, 0.1, 3.4, 0.05, 'shutter', 0.1], ['c2', 0.05, STEP[2] - 0.05, 0, 3.3, 0.05, 'door', 0.15], ['c3', 0.05, STEP[3] - 0.05, 0, 3.3, 0.05, 'door', 0.15],
    ['c3', 0.02, STEP[3], 3.65, 4.1, 0.06, 'script', 0.3], ['N', 1.9, 4.2, 3.6, 4.2, 0.06, 'script', 0.3], ['E', 5.8, 8.1, 3.6, 4.2, 0.06, 'script', 0.3],
    ...[['E', 2.8], ['E', 5.05], ['N', 0.45], ['N', 5.35], ['N', 8.25], ['c5', 0.35]].map(([f, u]) => [f, u - 0.05, u + 0.45, 3, 3.5, 0.22, 'globe', 0.95]),
  ],
  pictures: { bay: [56, 76, sashes(1, '#eceae2', '#93a7b6', '#3d4d5a')], casement, roller, script, globe, shutter: [160, 130, slats('#ddd4c4', 5)], door: [60, 150, (g, w, h) => { ground(g, w, h, '#e6dccc'), fade(g, 5, 5, w - 10, h * 0.33, '#8f8b84', '#5d5a55'), (g.fillStyle = '#d9cabd'), g.fillRect(5, h * 0.37, w - 10, h * 0.63); }] },
  glows: [['c4', 0.5, 0.8, 4, 3, 2.3, 1.5], ['c1', 0.5, 0.8, 4, 3, 2.3, 1.5], ['N', 5.5, 1, 4, 2.8, 2.1, 1.4], ['E', 5, 1, 4, 2.8, 2.1, 1.4]],
};

// Behind white ribs, as it is since it was done up: until then it was an office front of pale panels.
const RIB = 0xece7dc, AXES = range(6).map((k) => 0.15 + 2.44 * k);
const ribs = {
  name: 'syngrou-amalias ribs', at: AT, seed: 5423, levels: 6, gf: 4.7, fh: 3.05, back: 0, first: 9, paint: 0xe3ddd0,
  ring: [[-35.8, 48.5, 0], [-20.8, 48.7, 1], [-21.1, 61.4, 0], [-35.5, 61.2, 1]],
  frames: { E: { wall: 1 }, W: { wall: 3 } },
  storeys: { 1: [[12.7, 'blind']], 3: [[6.3, 'flats'], [12.7, 'flats']] },
  plain: [['E', 0, null, -0.8, 4.7, 0, 0x3a3836], ['W', 0, null, -0.8, 4.7, 0, 0xcfc8b8]],
  panes: [['E', 0.6, 4.8, 0, 3.3, 0.04, BIG, OFFICE], ['E', 5.4, 7.4, 0, 3.3, 0.04, DOOR], ['E', 8, 12.2, 0, 3.3, 0.04, BIG, OFFICE], ['W', 1, 3.2, 0, 2.8, 0.04, SHOP, SMALL]],
  boxes: [...AXES.map((u) => ['E', u, u + 0.24, 4.7, 20, 0, 0.42, RIB]), ...[4.35, 10.6, 16.75, 19.75].map((y) => ['E', 0, 12.7, y, y + 0.32, 0, 0.46, RIB]), ...[7.75, 13.85].map((y) => ['E', 0, 12.7, y - 0.1, y + 0.12, 0, 0.1, 0x55524d]), ...[0, 4.95, 7.55, 12.35].map((u) => ['E', u, u + 0.35, -0.8, 4.35, 0, 0.3, RIB]), ['E', 0.2, 12.5, 19.95, 22, -8, -1.6, 0xd6d0c4], ['E', 0, 12.7, 22, 22.2, -8, -1, RIB]],
  rails: [['E', 0, 12.7, 20.07, 0.95, 0.2, 'bars', 0x4a4844]],
  boards: [...range(5).flatMap((k) => range(5).map((j) => ['E', AXES[j] + 0.27, AXES[j + 1] - 0.03, 4.95 + 3.05 * k, 7.55 + 3.05 * k, 0.05, 'glass', 0])), ...range(5).flatMap((j) => [[4.72, 10.55], [10.95, 16.7]].map(([y, z]) => ['E', AXES[j + 1] + 0.05, AXES[j + 1] + 0.19, y, z, 0.44, 'light', 0.55]))],
  pictures: { glass: [100, 112, sashes(2, '#33332f', '#93aabb', '#34444f')], light: [8, 160, (g, w, h) => { const f = g.createLinearGradient(0, h, 0, 0); f.addColorStop(0, '#fff0cc'), f.addColorStop(1, '#d9d2c2'), (g.fillStyle = f), g.fillRect(0, 0, w, h); }] },
  glows: [['E', 3, 1, 4, 2.6, 1.9, 1.1], ['E', 10, 1, 4, 2.6, 1.9, 1.1]],
};

const BROWN = 0x5e4a38, PILLAR = 0xd2cec4;
const brown = {
  name: 'syngrou-amalias brown', at: AT, seed: 5422, levels: 7, gf: 4.6, fh: 2.6, back: 0, first: 9, paint: 0x6a5644,
  ring: [[-35.5, 61.2, 0], [-21.1, 61.4, 1], [-21.4, 80.4, 1], [-25.7, 86.6, 1], [-33.3, 86.9, 1], [-36.5, 82.4, 1]],
  frames: { E: { wall: 1 }, S: { wall: 2 }, Q: { wall: 3 }, R: { wall: 4 }, W: { wall: 5 } },
  storeys: { 1: [[19, 'blind']], 2: [[7.54, 'blind']], 3: [[7.6, 'blind']], 4: [[5.52, 'blind']], 5: [[10.6, 'flats'], [21.2, 'flats']] },
  plain: [['E', 0, null, -0.8, 4.6, -2.6, 0x8b857a], ...['S', 'Q', 'R', 'W'].map((f) => [f, 0, null, -0.8, 4.6, 0, 0x9a9488])],
  floors: [['E', [[0, 0], [19, 0], [19, -2.6], [0, -2.6]], 4.58, false, 0xbdb8ad]],
  panes: [],
  boxes: [
    ...range(5).map((k) => ['E', 0.05 + 4.6 * k, 0.55 + 4.6 * k, -0.8, 4.58, -0.6, -0.05, PILLAR]), ['E', 0, 0.1, -0.8, 4.58, -2.6, -0.62, 0x8b857a], ['E', 18.9, 19, -0.8, 4.58, -2.6, -0.62, 0x8b857a],
    ...range(7).map((k) => ['E', 0, 19, 4.6 + 2.6 * k - (k ? 0.12 : 0), 4.72 + 2.6 * k + (k === 6 ? 0.4 : 0), 0, 0.62, BROWN]), ...range(13).map((k) => ['E', (18.9 * k) / 12, (18.9 * k) / 12 + 0.1, 4.7, 20.2, 0, 0.55, BROWN]),
    ...range(6).map((k) => ['E', 0.1, 18.9, 4.72 + 2.6 * k, 5.42 + 2.6 * k, 0, 0.4, 0x6f5a45]),
  ],
  boards: [...range(6).flatMap((k) => [0, 1, 2].map((j) => ['E', 0.12 + 6.3 * j, 6.28 + 6.3 * j, 5.45 + 2.6 * k, 7.05 + 2.6 * k, 0.05, (k + j) % 3 ? 'row' : 'blinds', 0])), ...range(4).map((k) => ['E', 0.9 + 4.6 * k, 4.4 + 4.6 * k, 0, 3.5, -2.55, k === 2 ? 'scrawl' : 'iron', 0]), ...range(6).flatMap((k) => [['S', 0.6, 6.9], ['Q', 0.6, 7]].map(([f, a, z]) => [f, a, z, 5.45 + 2.6 * k, 7.05 + 2.6 * k, 0.05, 'row', 0]))],
  pictures: { row: [250, 66, sashes(4, '#3e3226', '#8c98a0', '#39424a')], blinds: [250, 66, (g, w, h) => { sashes(4, '#3e3226', '#8c98a0', '#39424a')(g, w, h); (g.fillStyle = '#c9c8c2'); for (const k of [0, 1, 3]) g.fillRect((w * k) / 4 + 4, 4, w / 4 - 8, h * 0.45); }], iron: [170, 170, slats('#8d8a83', 7)], scrawl: [170, 170, tag('#8d8a83', ['#2c5f7c', '#a23b34'], 71)] },
};

// The church stands on a terrace behind a low wall.
const MARBLE = 0xece8dd, SHADE = 0xe2ddd0;
const hall = {
  name: 'syngrou-amalias church', at: AT, seed: 17408, levels: 3, gf: 4.2, fh: 3.1, back: 0, first: 9, paint: MARBLE,
  ring: [[-40.9, -38.9, 1], [-22.5, -56.1, 1], [-12.4, -50.9, 1], [-12.4, -47.9, 1], [-23.3, -31.5, 1], [-20.4, -29.6, 1], [-24.8, -22.8, 0]],
  frames: { B: { wall: 0 }, S: { wall: 1 }, P: { wall: 2 }, E: { wall: 3 }, R: { wall: 4 }, T: { wall: 5 } },
  storeys: { 0: [[25.19, 'blind']], 1: [[11.36, 'blind']], 2: [[3, 'blind']], 3: [[19.69, 'blind']], 4: [[3.47, 'blind']], 5: [[8.1, 'blind']] },
  plain: [['B', 0, null, -0.8, 4.2, 0, MARBLE], ...['S', 'P', 'E', 'R', 'T'].map((f) => [f, 0, null, -0.8, 4.2, 0, MARBLE])],
  panes: [],
  boxes: [
    ['S', 0, 11.36, -0.8, 2, 0, 0.14, SHADE], ['P', 0, 3, -0.8, 2, 0, 0.14, SHADE], ['E', 0, 19.69, -0.8, 2, 0, 0.14, SHADE], ['T', 0, 8.1, -0.8, 2, 0, 0.14, SHADE],
    ...range(7).map((k) => ['E', 0.35 + 3.02 * k, 1.2 + 3.02 * k, 2, 7.5, 0, 0.3, MARBLE]), ['E', 0, 19.69, 7.5, 8.7, 0, 0.36, MARBLE], ['E', 0.2, 19.6, 10.4, 11.3, -8, -1, SHADE], ['E', 0, 19.69, 11.3, 11.5, -8, -0.5, MARBLE],
    // the tower is higher than the hall
    ['T', 0, 8.08, 10.35, 13.2, -7.5, 0, MARBLE], ['T', -0.7, 8.8, 13.2, 13.5, -8.2, 0.75, 0xd9d3c5], ['T', 3.95, 4.1, 13.5, 14.9, -3.8, -3.65, 0x4a4844], ['T', 3.65, 4.4, 14.3, 14.45, -3.8, -3.65, 0x4a4844],
    ['E', 0.5, 19.69, -0.8, 0.75, 2.7, 3, 0xe4e0d6], ['S', 0, 11.36, -0.8, 0.6, 1.2, 1.45, 0xe4e0d6],
  ],
  sweeps: [{ path: [['E', 0], ['E'], ['P'], ['S', 11.3]], col: 0xe0dacb, profile: [[0, 9.6], [0.95, 9.85], [0.95, 10.15], [0, 10.4]] }],
  rails: [['E', 0.5, 19.69, 0.75, 0.9, 2.85, 'ornate', 0xf0eee8], ['S', 0, 11.36, 0.6, 0.9, 1.32, 'ornate', 0xf0eee8]],
  hedges: [['E', 1, 8.6, 1.7, 1.3], ['E', 11, 18.6, 1.7, 1.3]],
  boards: [...range(6).map((k) => ['E', 1.25 + 3.02 * k, 3.32 + 3.02 * k, 2.7, 7.4, 0.05, 'tall', 0.03]), ...[2.2, 5.6, 9].map((u) => ['S', u, u + 0.55, 0.7, 1.7, 0.16, 'small', 0]), ['T', 3, 5.1, 0, 3.4, 0.16, 'gate', 0], ['T', 1.2, 2, 9, 11.6, 0.05, 'small', 0], ['T', 6.1, 6.9, 9, 11.6, 0.05, 'small', 0]],
  pictures: { tall: [130, 300, (g, w, h) => { fade(g, 0, 0, w, h, '#7d6236', '#33291a'); (g.fillStyle = '#3a2f22'); for (const x of [0, 0.24, 0.49, 0.74, 0.97]) g.fillRect(w * x, 0, 4, h); for (const y of [0, 0.2, 0.4, 0.6, 0.8, 0.985]) g.fillRect(0, h * y, w, 4); }], small: [32, 64, sashes(1, '#6f6a60', '#3b4248', '#1c2024')], gate: [120, 190, (g, w, h) => { sashes(2, '#4a3524', '#6e5036', '#573d28', 6)(g, w, h); }] },
  glows: [['T', 4, 1.2, 3, 2, 1.6, 1]],
};

// Two parts of the same grey offices behind the plane trees of the square.
const CONCRETE = 0xb9b7ae;
const RIBBON = [260, 90, sashes(5, '#3b3e40', '#98abb8', '#38454f')];
const grey = {
  name: 'syngrou-amalias grey', at: AT, seed: 17397, levels: 4, gf: 4.4, fh: 3.2, back: 1, first: 9, paint: CONCRETE,
  ring: [[-44.6, -27.1, 0], [-31, -13.3, 1], [-36.7, -5.4, 0], [-51.5, -20, 1]],
  frames: { F: { wall: 1 }, B: { wall: 3 } },
  storeys: { 1: [[9.74, 'blind']], 3: [[9.92, 'flats']] },
  plain: [['F', 0, null, -0.8, 4.4, 0, 0x74746f], ['B', 0, null, -0.8, 4.4, 0, CONCRETE]],
  panes: [['F', 1.5, 5.4, 0.2, 2.8, 0.04, BIG, MARKET], ['F', 6.4, 8.9, 0, 2.9, 0.04, DOOR]],
  boxes: [['F', 0, 0.35, -0.8, 4.3, 0, 0.25, CONCRETE], ['F', 5.7, 6.1, -0.8, 4.3, 0, 0.25, 0x5e605e], ['F', 9.25, 9.6, -0.8, 4.3, 0, 0.25, 0x5e605e], ['F', 0, 9.74, 4.1, 4.75, 0, 1.3, 0xc6c4bb], ['F', 6.2, 9.2, 3.1, 3.35, 0, 1, 0x3d3f40], ...[1, 2].flatMap((k) => [['F', 0, 9.74, 4.4 + 3.2 * k - 0.35, 4.4 + 3.2 * k + 0.75, 0, 0.5, 0xc6c4bb]]), ['F', 0, 9.74, 10.5, 11.2, 0, 0.5, 0xc6c4bb]],
  boards: [...[5.2, 8.4].flatMap((y) => [['F', 0.4, 4.7, y, y + 1.7, 0.05, 'ribbon', 0], ['F', 5, 9.4, y, y + 1.7, 0.05, 'ribbon', 0]]), ['F', 0.45, 1.35, 0.1, 2.3, 0.3, 'atm', 0.5], ['F', 1.5, 5.4, 2.9, 3.7, 0.08, 'gifts', 0.3], ['F', 9.62, 9.72, 0.9, 1.6, 0.06, 'brass', 0]],
  pictures: { ribbon: RIBBON, atm: [90, 200, (g, w, h) => { ground(g, w, h, '#1e4a94'); (g.fillStyle = '#f2c62e'), g.fillRect(0, 0, w, h * 0.2), says(g, 'ATM', w / 2, h * 0.11, w * 0.8, 'plain', 28, '#1e4a94', 800); fade(g, w * 0.16, h * 0.3, w * 0.68, h * 0.2, '#cfe2ee', '#4f7fae'), (g.fillStyle = '#c9ccd0'), g.fillRect(w * 0.16, h * 0.56, w * 0.68, h * 0.12); }], gifts: plate(330, 66, '#2b2d2f', [['SOUVENIRS', 0.54, 'plain', 34, '#e6e2d6']]), brass: [12, 60, sashes(1, '#a98a4a', '#c9aa62', '#a98a4a', 1)] },
  glows: [['F', 3, 1.3, 3, 2.4, 1.9, 1.3]],
};
const shut = {
  name: 'syngrou-amalias shut', at: AT, seed: 17386, levels: 3, gf: 4.4, fh: 3.2, back: 0, first: 9, paint: CONCRETE,
  ring: [[-40.9, -38.9, 0], [-24.8, -22.8, 1], [-31, -13.3, 0], [-41.1, -23.5, 1], [-38.5, -26, 2], [-45.9, -33.9, 1]],
  frames: { F: { wall: 1 } },
  storeys: { 1: [[11.34, 'blind']] },
  plain: [['F', 0, null, -0.8, 4.4, 0, 0x9d9c95]],
  panes: [],
  boxes: [['F', 0, 0.3, -0.8, 4.3, 0, 0.25, 0x6b6d6b], ['F', 7.4, 7.8, -0.8, 4.3, 0, 0.25, 0xa9a79e], ['F', 0, 7.8, 4.1, 4.75, 0, 1.3, 0xc6c4bb], ['F', 0.3, 7.4, 3.05, 3.2, 0, 0.12, 0x55585a], ...[7.25, 10.4].map((y) => ['F', 0, 11.34, y, y + 0.9, 0, 0.5, 0xc6c4bb]), ['F', 7.8, 11.34, 4.2, 5, 0, 0.12, 0xb0aea5]],
  boards: [...[5.1, 8.25].map((y) => ['F', 0.4, 5.6, y, y + 1.85, 0.05, 'ribbon', 0]), ...[5.1, 8.25].map((y) => ['F', 6, 11, y, y + 1.85, 0.05, 'ribbon', 0]), ['F', 0.35, 3.8, 0, 3, 0.05, 'fat', 0], ['F', 3.85, 7.35, 0, 3, 0.05, 'thin', 0]],
  pictures: { ribbon: RIBBON, fat: [300, 250, tag('#8f9593', ['#dfe6e2'], 5, true)], thin: [300, 250, tag('#8f9593', ['#2a2c2d', '#8f2f3a', '#e4e4de'], 23)] },
};

// The white house with the tiled roof in the garden at the foot of Διονυσίου Αρεοπαγίτου.
const LIME = 0xf0e9da, TRIM = 0xf8f5ee;
const window = (f, u, wide, k) => { // tall ones below, framed and with a lintel, small ones on top
  const [y, z] = [[1.5, 4.2], [5.7, 8.5], [10.2, 11.9]][k];
  return [[f, u - 0.18, u + wide + 0.18, y - 0.22, y - 0.02, 0, 0.16, TRIM], ...(k < 2 ? [[f, u - 0.24, u - 0.04, y, z, 0, 0.12, TRIM], [f, u + wide + 0.04, u + wide + 0.24, y, z, 0, 0.12, TRIM], [f, u - 0.35, u + wide + 0.35, z + 0.18, z + 0.45, 0, 0.34, TRIM]] : [])];
};
const AXIS = { F: [1.3, 4.4, 7.55, 10.7, 13.8], S: [1.7, 4.9, 8.1] };
const old = {
  name: 'syngrou-amalias old', at: AT, seed: 19335, levels: 3, gf: 5, fh: 3.9, back: 0, first: 9, paint: LIME,
  ring: [[-52.2, -1.4, 2], [-54.1, -3.1, 2], [-55.4, -1.6, 2], [-59.3, -6.1, 1], [-57.2, -8.4, 2], [-58.5, -9.6, 1], [-54.4, -13.9, 2], [-56, -16.2, 1], [-51.5, -20, 0], [-36.7, -5.4, 1], [-46.1, 8.1, 1], [-54.1, 0.7, 2]],
  frames: { F: { wall: 9 }, S: { wall: 10 } },
  storeys: { 9: [[16.45, 'blind']], 10: [[10.9, 'blind']] },
  plain: [['F', 0, null, -0.8, 5, 0, LIME], ['S', 0, null, -0.8, 5, 0, LIME]],
  panes: [],
  boxes: [
    ...['F', 'S'].flatMap((f) => { const z = f === 'F' ? 16.45 : 10.9; return [[f, 0, z, -0.8, 0.35, 0, 0.16, 0xd9c9b8], [f, 0, z, 0.4, 0.95, 0, 0.12, 0xe0d2c2], [f, 0, z, 4.75, 5, 0, 0.18, TRIM], [f, 0, z, 9.35, 9.55, 0, 0.18, TRIM], ...[0, z - 0.5].flatMap((u) => [[f, u, u + 0.5, 0.95, 4.75, 0, 0.1, TRIM], [f, u, u + 0.5, 5, 9.35, 0, 0.1, TRIM]]), ...AXIS[f].flatMap((u) => [0, 1, 2].flatMap((k) => window(f, u, 1.3, k)))]; }),
    ...range(4).map((k) => ['F', 7.05 + 0.28 * k, 9.35 - 0.28 * k, 8.95 + 0.12 * k, 9.07 + 0.12 * k, 0, 0.32, TRIM]),
  ],
  sweeps: [{ path: [['S', 0], ['S'], ['F', 16.4]], col: TRIM, profile: [[0, 12.35], [0.35, 12.5], [0.75, 12.7], [0.75, 12.85], [0, 12.9]] }, { path: [['S', 0], ['S'], ['F', 16.4]], col: 0xb4583c, profile: [[0.85, 12.87], [0.85, 12.97], [-4.6, 16.6], [-4.6, 16.2]] }],
  boards: Object.entries(AXIS).flatMap(([f, at]) => at.flatMap((u, j) => [[f, u, u + 1.3, 1.5, 4.2, 0.05, 'high', 0], [f, u, u + 1.3, 5.7, 8.5, 0.05, j % 2 ? 'blue' : 'high', 0], [f, u, u + 1.3, 10.2, 11.9, 0.05, 'top', 0], [f, u + 0.25, u + 1.05, 0.42, 0.92, 0.14, 'cellar', 0]])),
  pictures: { high: [70, 144, (g, w, h) => { ground(g, w, h, '#f4f3ee'); for (const x of [0.08, 0.54]) fade(g, w * x, h * 0.26, w * 0.38, h * 0.7, '#6b7c8a', '#2a343c'), fade(g, w * x, h * 0.04, w * 0.38, h * 0.18, '#8a9caa', '#4a5a66'); }], blue: [70, 144, sashes(2, '#e9ecee', '#4a86bd', '#2f6296', 5)], top: [70, 92, (g, w, h) => { ground(g, w, h, '#f4f3ee'); fade(g, 5, 5, w - 10, h * 0.24, '#4f8fc6', '#3c78b0'); for (const x of [0.07, 0.54]) fade(g, w * x, h * 0.36, w * 0.39, h * 0.58, '#5b9bd0', '#3a5c7c'); }], cellar: [40, 26, sashes(3, '#1f4a38', '#2a3330', '#161c1a', 2)] },
};

const PALE = 0xe6e2d6;
const white = {
  name: 'syngrou-amalias white', at: AT, seed: 11098, levels: 4, gf: 4.2, fh: 3.2, back: 0, first: 1, paint: PALE, slab: [0.6, 0xeeeade],
  ring: [[-8, -68.7, 2], [-6.7, -68, 2], [0.6, -78.4, 0], [9, -72.7, 1], [-2.7, -55, 1], [-12.2, -59.9, 0]],
  frames: { E: { wall: 3 }, L: { wall: 4 } },
  storeys: { 3: [[4.8, 'blind'], [13, 'flats', { deep: 1.2 }], [21.2, 'flats', { deep: 1.2 }]], 4: [[3.7, 'flats', { deep: 1.1 }], [10.69, 'blind']] },
  plain: [['E', 0, null, -0.8, 4.2, 0, 0xa9adb0], ['L', 0, null, -0.8, 4.2, 0, 0xa9adb0]],
  panes: [['E', 4.4, 7.6, 0.2, 3, 0.04, BIG, MARKET], ['E', 8.3, 11.8, 0.2, 3, 0.04, BIG, CLOTHES], ['E', 12.6, 14, 0, 2.8, 0.04, DOOR], ['E', 14.8, 17.6, 0.2, 3, 0.04, BIG, CAFE], ['E', 18.2, 20.9, 0.2, 3, 0.04, BIG, CAFE], ['L', 5, 9.4, 0.3, 3, 0.04, BIG, MARKET], ['L', 0.6, 4, 0.3, 3, 0.04, BIG, SMALL]],
  boxes: [...range(3).map((k) => ['E', 0.4, 4.6, 4.75 + 3.2 * k, 5.2 + 3.2 * k, 0, 0.12, 0xdad6ca]), ['E', 4.55, 4.85, 4.2, 13.8, 0, 0.2, PALE], ['E', 0, 21.2, 13.8, 14.15, -0.3, 0.15, 0xf0ece2], ['L', 0, 10.69, 13.8, 14.15, -0.3, 0.15, 0xf0ece2], ['E', 3.2, 4, 8.5, 9.1, 0, 0.45, 0xd9d8d2], ['L', 9.5, 10.6, 2.7, 3.7, 0.1, 0.25, 0xf2c62e]],
  cloths: [['L', 0.4, 9.6, 3.9, 1.3, 1, 0xcfc4b0], ['E', 0.6, 8, 4, 2.4, 1.1, 0xb9a98e], ['E', 8.2, 14, 4, 2.4, 1.1, 0xc4b59b], ['E', 14.4, 21, 4, 2.4, 1.1, 0xb9a98e]], sun: true,
  rails: [['E', 0, 21.2, 14.15, 0.8, -0.1, 'bars', 0x5d5b56]],
  boards: [...range(3).map((k) => ['E', 0.6, 4.3, 5.3 + 3.2 * k, 7 + 3.2 * k, 0.05, 'wide', 0]), ['L', 5, 9.6, 5.4, 9.6, 0.08, 'poster', 0.1], ['L', 9.52, 10.58, 2.72, 3.68, 0.27, 'atm', 0.6], ['E', 0.5, 1.6, 2.7, 3.7, 0.12, 'atm', 0.6], ['E', 1.8, 4.1, 0, 3, 0.05, 'closed', 0]],
  pictures: {
    wide: [230, 106, sashes(3, '#efeee8', '#8ea7ba', '#37475a')], closed: [160, 200, tag('#6d6a66', ['#9c3a37', '#b9b6ae'], 51)],
    atm: [120, 112, (g, w, h) => { ground(g, w, h, '#f2c62e'); says(g, 'ATM', w / 2, h * 0.3, w * 0.8, 'plain', 42, '#1e3f8c', 800); (g.fillStyle = '#1e4aa0'), g.beginPath(), g.arc(w / 2, h * 0.86, w * 0.33, 0, 7), g.fill(); (g.fillStyle = '#e8eef6'), g.fillRect(w * 0.27, h * 0.72, w * 0.46, h * 0.13); }],
    poster: [330, 300, (g, w, h) => { fade(g, 0, 0, w, h, '#b0679a', '#6e3a6c'); (g.fillStyle = 'rgba(40,20,45,.75)'), g.fillRect(w * 0.14, h * 0.1, w * 0.72, h * 0.13), g.beginPath(), g.ellipse(w / 2, h * 0.75, w * 0.38, h * 0.36, 0, Math.PI, 0), g.fill(); says(g, 'ΘΕΑΤΡΟ', w / 2, h * 0.17, w * 0.6, 'didot', 30, '#efd9e6'); (g.fillStyle = '#f1e3ec'); for (const [x, y, q] of [[0.2, 0.82, 0.6], [0.26, 0.88, 0.48], [0.32, 0.94, 0.36]]) g.fillRect(w * x, h * y, w * q, 7); }],
  },
  glows: [['E', 6, 1.6, 3.4, 2.5, 1.9, 1.3], ['E', 16, 1.6, 3.4, 2.5, 1.9, 1.2], ['L', 7, 1.2, 3, 2.4, 1.9, 1.3]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_29': { 5421: flats, 5423: ribs, 5422: brown, 17408: hall, 17397: grey, 17386: shut, 19335: old, 11098: white } };

// All pictures of a street lie on one canvas: a line that runs over the edge of its own would show on somebody else's sign.
const inside = ([w, h, draw]) => [w, h, (g) => { g.save(), g.beginPath(), g.rect(0, 0, w, h), g.clip(), draw(g, w, h), g.restore(); }];
for (const p of Object.values(PORTRAITS).flatMap((houses) => Object.values(houses))) for (const k of Object.keys(p.pictures)) p.pictures[k] = inside(p.pictures[k]);
