// Βασιλίσσης Σοφίας with Δορυλαίου and Ξενίας, measured on panoramas of 2021 and 2022 (Mapillary 441051510780766, 1198927224014035, 5310178022328369, 719594582526767, 690262588874927, 275215348157884, 862703555115915,
// 395151536080454, 190168906740281).
import { BIG, DOOR, OFFICE, SHOP, WINDOW, ground, says } from './draw.js';

const AT = [1978, -814];
/** More layers of the wall shader: doors to a balcony, a band of office windows. */
const FRENCH = 3, BAND = 6;
const range = (n) => Array.from({ length: n }, (_, k) => k);
const smudge = (g, w, h, base, seed, cols, n) => { ground(g, w, h, base); let s = seed; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let k = 0; k < n; k++) (g.fillStyle = cols[k % cols.length]), g.fillRect(w * r(), h * r(), 2 + 4 * r(), 2 + 3 * r()); };

/** Dark glass that mirrors the street: the shader would fit such a front out like a shop. */
const lobby = (bars, blind) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w * 0.3, h); f.addColorStop(0, '#4d5a62'), f.addColorStop(0.45, '#2b3338'), f.addColorStop(1, '#171b1e'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = 'rgba(190,205,210,.16)'); for (const [x, y, a, b] of [[0.08, 0.3, 0.13, 0.45], [0.36, 0.42, 0.2, 0.34], [0.7, 0.24, 0.1, 0.5]]) g.fillRect(w * x, h * y, w * a, h * b);
  if (blind) (g.fillStyle = blind), g.fillRect(0, 0, w / bars, h);
  (g.fillStyle = '#6d7478'); for (let k = 0; k <= bars; k++) g.fillRect((w * k) / bars - 2.5, 0, 5, h); g.fillRect(0, 0, w, 4), g.fillRect(0, h - 5, w, 5);
};
const GRANITE = 0x55585d, METAL = 0x85898d, SHADE = 0x3a3c40, SILVER = 0xa9adb1;
const affidea = (g, x, y, s) => { (g.fillStyle = '#ffffff'), g.beginPath(), g.arc(x, y, s, 0, 7), g.fill(), g.beginPath(), g.moveTo(x, y - s), g.lineTo(x + s * 0.8, y - s), g.lineTo(x + s * 1.5, y + s), g.lineTo(x, y + s), g.fill(), (g.fillStyle = '#2d9bd6'), g.beginPath(), g.arc(x + s * 0.1, y + s * 0.62, s * 0.36, 0, 7), g.fill(); };
const banner = (g, w, h) => { ground(g, w, h, '#2d9bd6'); affidea(g, h * 0.75, h * 0.5, h * 0.3), says(g, 'affidea', w * 0.6, h * 0.52, w * 0.62, 'round', h * 0.62, '#ffffff'); };
const RIBS = [[7.7, 13.6], [14.9, 20.8], [22, 27.9]];
const D_LONG = 32.24, F_LONG = 12.74;
const ergo = {
  name: 'sofias-dorylaiou ergo', at: AT, seed: 26968, levels: 3, gf: 3.6, fh: 3.77, back: 0, first: 9, style: 5, paint: METAL,
  // the map gives the glass tower beside it to the house next door
  ring: [[-37.1, -53.4, 1], [-10.7, -34.9, 1], [-20.7, -27, 1], [-24.1, -25.04, 0], [-34.5, -34.3, 2], [-45.6, -39.3, 2], [-42.3, -48.1, 0]],
  frames: { D: { wall: 0 }, F: { wall: 1 }, T: { wall: 2 }, U: { wall: 0, from: [2.15, -1.6], to: [13, -1.6] }, end: { wall: 0, from: [13, -1.6], to: [13, 0] }, V: { wall: 1, from: [3.4, -1.6], to: [10.58, -1.6] }, start: { wall: 1, from: [3.4, 0], to: [3.4, -1.6] } },
  storeys: { 0: [[6.2, 'blind', { tint: GRANITE }], [7.7, 'blind', { tint: SHADE }], [13.6, 'blind'], [14.9, 'blind', { tint: SHADE }], [20.8, 'blind'], [22, 'blind', { tint: SHADE }], [27.9, 'blind'], [D_LONG, 'blind', { tint: SHADE }]], 1: [[3.4, 'blind', { tint: SHADE }], [F_LONG, 'blind', { tint: GRANITE }]], 2: [[3.92, 'blind', { tint: SHADE }]] },
  plain: [['T', 0, null, -0.8, 3.6, 0, SHADE], ['F', 0, 3.4, -0.8, 3.6, 0, SHADE], ['D', 13, null, -0.8, 3.6, 0, 0x4a4c50], ['U', 0, null, -0.8, 3.6, 0, 0x8d9195], ['V', 0, null, -0.8, 3.6, 0, 0x9da1a5], ['end', 0, null, -0.8, 3.6, 0, METAL], ['start', 0, null, -0.8, 3.6, 0, METAL]],
  panes: [
    ...[4.7, 7.8].flatMap((y) => [['F', 9.2, 12.7, y, y + 1.95, 0.03, BAND, 0, 1, 2], ['D', 0.05, 6, y, y + 1.95, 0.03, BAND, 0, 2, 2]]), ...[11, 13.95].flatMap((y) => [['F', 3.45, 12.7, y, y + 1.75, 0.09, BAND, 0, 3, 3], ['D', 0.05, 6.15, y, y + 1.75, 0.09, BAND, 0, 2, 3]]),
    ['V', 0.2, 3.2, 0.2, 2.4, 0.04, BIG, OFFICE], ['U', 1.35, 2.8, 0.1, 2.7, 0.04, SHOP, OFFICE], ['U', 6.5, 8.5, 0.5, 2.7, 0.04, BIG, OFFICE], ['U', 8.7, 10.7, 0.5, 2.7, 0.04, BIG, OFFICE], ['D', 15, 20.4, 0.5, 2.9, 0.04, BIG, OFFICE, 2],
  ],
  boxes: [
    // white panels that lean out at the corner, and the dark ones after them
    ...[[3.6, 4.95], [6.55, 7.95], [9.55, 11]].flatMap(([y, t]) => [['D', -0.05, 1.5, y, t, 0, 0.45, 0xd9dcdd], ['D', 1.5, 6.2, y, t, 0, 0.3, GRANITE], ['F', 9.2, 12.7, y, t, 0, 0.14, GRANITE]]),
    ...RIBS.flatMap(([a]) => range(6).map((k) => ['D', a + 0.2 + k * 1.1, a + 0.3 + k * 1.1, 3.6, 12, 0, 0.1, 0x9a9ea1])), ...[7.1, 14.4, 21.5].map((u) => ['D', u, u + 0.35, -0.8, 12.6, 0.1, 0.5, 0x9ea2a4]),
    // the round pillars
    ...[6, 7.6].map((u) => ['D', u, u + 0.95, -0.8, 3.58, -1.2, -0.2, 0xa4a8ab]), ...[6.9, 8.6].map((u) => ['F', u, u + 0.95, -0.8, 3.58, -1.2, -0.2, 0xa4a8ab]), ['D', 12.7, 13.8, -0.8, 3.6, -0.5, 0.1, 0xa4a8ab],
    ['U', 6.4, 10.8, 2.75, 3.15, 0, 0.12, 0x8e857d], ['V', 0.1, 3.4, 2.45, 2.55, 0, 0.9, 0xb9bdbf],
  ],
  floors: [['F', [[3.4, 0], [F_LONG, 0], [10.58, -1.6], [3.4, -1.6]], 3.59, false, 0x6f7276], ['D', [[0, 0], [13, 0], [13, -1.6], [2.15, -1.6]], 3.59, false, 0x6f7276]],
  sweeps: [{ path: [['F', 3.4], ['F'], ['D', 6.2]], col: SILVER, profile: [[0.05, 11.2], [0.05, 15.5], [-4, 15.5]] }, { path: [['F', 3.4], ['F'], ['D', 6.2]], col: SILVER, profile: [[0.05, 12.5], [0.75, 12.6], [0.75, 14.2], [0.05, 14.3]] }],
  street: [['thicket', 'F', 3, 8, 0.5], ['thicket', 'F', 9.5, 8.6, 0.55]],
  hedges: [['F', 0, 12, 10.5, 1], ['F', 0.5, 6, 5.5, 1], ['F', 6.5, 10.5, 6.2, 0.6], ['T', 0.3, 3.8, 5, 1]],
  boards: [
    ['F', 9.2, 12.9, 12.75, 14.05, 0.78, 'ergo', 0.1], ['D', 1.4, 5, 12.75, 14.05, 0.78, 'ergo', 0.1], ['F', 4.1, 5.5, 8.1, 9.5, 0.05, 'eye'], ['F', 4.1, 5.5, 4.9, 6.3, 0.05, 'eye'],
    ...RIBS.flatMap(([a]) => [5.3, 8.6].flatMap((y) => [a + 0.95, a + 3.7].map((u) => ['D', u, u + 1.6, y, y + 1.6, 0.12, 'hole']))),
    ['U', 0, 4.45, 2.78, 3.58, 0.12, 'affidea', 0.45], ['V', 5.7, 7.18, 2.78, 3.58, 0.12, 'short', 0.45], ['U', 0.08, 1.25, 0.25, 2.65, 0.05, 'poster', 0.3], ['V', 5.8, 7.05, 0.25, 2.65, 0.05, 'poster', 0.3], ['U', 2.9, 4.4, 0.25, 2.65, 0.05, 'list', 0.35], ['V', 0.1, 3.4, 2.6, 3.5, 0.05, 'hemmers', 0.3],
  ],
  pictures: {
    ergo: [300, 106, (g, w, h) => { ground(g, w, h, '#a9adb1'); says(g, 'ERGO', w / 2 + 3, h * 0.55 + 3, w * 0.8, 'plain', 78, '#6d7175', 900), says(g, 'ERGO', w / 2, h * 0.55, w * 0.8, 'plain', 78, '#4b535b', 900); }],
    eye: [110, 110, (g, w, h) => { smudge(g, w, h, '#55585d', 7, ['#5c5f64', '#4f5257'], 90); (g.fillStyle = '#25272a'), g.beginPath(), g.arc(55, 55, 47, 0, 7), g.fill(), (g.fillStyle = '#8fa9b6'), g.beginPath(), g.arc(51, 58, 40, 0, 7), g.fill(); }],
    hole: [90, 90, (g, w, h) => { ground(g, w, h, '#23272a'); (g.fillStyle = '#d3d6d6'), g.beginPath(), g.moveTo(w, 0), g.lineTo(w, h), g.lineTo(8, h), g.fill(), (g.fillStyle = '#394148'), g.beginPath(), g.moveTo(4, 4), g.lineTo(w * 0.62, 4), g.lineTo(4, h * 0.75), g.fill(); }],
    affidea: [440, 80, banner], short: [148, 80, (g, w, h) => { ground(g, w, h, '#2d9bd6'), affidea(g, w * 0.42, h / 2, 25); }],
    poster: [110, 220, (g, w, h) => { ground(g, w, h, '#eef1f2'); (g.fillStyle = '#c9b6ae'), g.fillRect(6, 8, w - 12, 60), (g.fillStyle = '#e6d3c6'), g.beginPath(), g.arc(40, 38, 17, 0, 7), g.arc(72, 40, 17, 0, 7), g.fill(), (g.fillStyle = '#4f86ab'); for (let y = 84; y < 170; y += 12) g.fillRect(12, y, 60 + ((y * 7) % 27), 4); (g.fillStyle = '#2d9bd6'), g.fillRect(12, 182, 70, 14); }],
    list: [140, 220, (g, w, h) => { ground(g, w, h, '#2b8fd0'); affidea(g, 38, 24, 9), says(g, 'affidea', 85, 25, 60, 'round', 18, '#fff'); (g.fillStyle = '#d8ecf7'); for (let y = 52; y < h - 14; y += 11) g.fillRect(14, y, 60 + ((y * 13) % 52), 3.5); }],
    hemmers: [330, 90, (g, w, h) => { ground(g, w, h, '#b4bcc1'), says(g, 'hemmersbach', w / 2, h * 0.55, w * 0.72, 'slab', 40, '#c8252c'); }],
  },
  glows: [['D', 4.5, 0.4, 3, 2, 2.2, 2.4], ['F', 5, 0.4, 2.8, 1.8, 1.9, 1.9], ['D', 10.5, 0.4, 2.8, 1.5, 1.7, 1.7]],
};

const PINK = 0xe2b7a0, IVORY = 0xe4d6b8, P_LONG = 12.08;
const pink = {
  name: 'sofias-dorylaiou pink', at: AT, seed: 26963, levels: 7, gf: 4, fh: 3.07, back: 1, first: 9, paint: IVORY,
  ring: [[-24.1, -25.04, 1], [-34.56, -19, 1], [-37.36, -18.78, 1], [-50.3, -21.6, 0], [-46.3, -35.1, 2], [-39.2, -32.3, 2], [-34.5, -34.3, 0]],
  // The tower and the pointed wall belong to the offices next door. They hang here because nothing may rise more than a storey or two above its own house, and those offices are low.
  frames: { P: { wall: 0 }, K: { wall: 1 }, Q: { wall: 2 }, tower: { wall: 0, from: [P_LONG, 0], to: [16, 0] }, W: { wall: 0, from: [16, 0], to: [28.6, -1.84] }, depth: { wall: 0, from: [19.38, -0.37], to: [18.36, -7.41] } },
  storeys: { 0: [[4.3, 'blind', { tint: PINK }], [11.2, 'blind'], [P_LONG, 'blind', { tint: PINK }]], 1: [[2.81, 'blind', { tint: IVORY }]], 2: [[2.2, 'blind', { tint: IVORY }], [11.4, 'blind', { tint: IVORY }], [13.24, 'blind', { tint: IVORY }]] },
  plain: [['P', 0, 4.3, -0.8, 4, 0, PINK], ['P', 4.3, null, -0.8, 4, 0, IVORY], ['K', 0, null, -0.8, 4, 0, IVORY], ['Q', 0, null, -0.8, 4, 0, IVORY]],
  panes: [...range(5).flatMap((k) => [['P', 4.5, 11.1, 4.05 + k * 3.07, 6.9 + k * 3.07, 0.03, FRENCH, 0, 2, k + 1], ['Q', 2.3, 11.3, 4.05 + k * 3.07, 6.9 + k * 3.07, 0.03, FRENCH, 0, 3, k + 1]]), ['P', 1.1, 3.8, 0, 2.5, 0.04, DOOR]],
  boxes: [
    ...range(5).flatMap((k) => [['P', 4.4, 11.25, 3.82 + k * 3.07, 4.04 + k * 3.07, 0, 1.3, 0xe6dfcf], ['Q', 2.2, 11.4, 3.82 + k * 3.07, 4.04 + k * 3.07, 0, 1.2, 0xe6dfcf]]),
    ['P', 0.05, 0.6, -0.8, 19.4, 0, 0.22, 0xeae4d5], ['P', 4.1, 4.4, -0.8, 19.4, 0, 0.3, 0xeae4d5], ['P', 0.6, 4.1, 2.6, 2.85, 0, 0.5, 0xeae4d5], ...range(5).map((k) => ['P', 0.6, 4.1, 3.95 + k * 3.07, 4.07 + k * 3.07, 0, 0.08, 0xeccab6]), ['P', 0, P_LONG, 19.2, 19.45, 0, 0.6, 0xeae4d5], ['K', 0, 2.81, 19.2, 19.45, 0, 0.6, 0xeae4d5], ['Q', 0, 13.24, 19.2, 19.45, 0, 0.6, 0xeae4d5],
    // glass tower, lift shaft, the cap over it, and the pier
    ['tower', 0, 3.93, -0.8, 24.2, -6, 0.3, 0x4b5a60], ['W', -0.05, 2.7, 11.4, 25, -6, 0.06, 0x35373b], ['W', -0.05, 0.3, -0.8, 25.2, 0, 0.55, 0x5d6165], ['W', 2.7, 3.4, -0.8, 26, -6, 0.6, 0x74787c], ['W', -0.1, 2.9, 24.9, 26.3, -3, 0.7, 0x83878b], ...range(7).map((k) => ['W', 0.3, 2.7, 4.6 + k * 2.9, 5 + k * 2.9, 0.06, 0.5, 0x25272a]),
    ['W', 0.7, 2.2, 19.6, 22.1, 0.1, 1, 0xa9c0c6], ...range(7).map((k) => ['tower', 3.4, 4, 5.4 + k * 2.7, 5.75 + k * 2.7, 0.3, 0.95, 0x2c2f32]),
  ],
  sweeps: [{ path: [['depth', 0], ['depth', 7.1]], col: SILVER, profile: [[0, 15.52], [9.25, 15.52], [0, 26]] }],
  rails: [['P', 4.4, 11.2, 0.6, 1, 1.2, 'bars', 0xeae6da], ...range(5).flatMap((k) => [['P', 4.4, 11.25, 4.04 + k * 3.07, 0.95, 1.25, 'bars', 0xa9a59b], ['Q', 2.2, 11.4, 4.04 + k * 3.07, 0.95, 1.15, 'bars', 0xa9a59b]]), ['P', 4.6, 11, 10.18, 1.05, 1.2, 'plant', 0x4f6b3f], ['P', 8.8, 11.2, 7.11, 1.3, 1.2, 'plant', 0x5f7a4a]],
  cloths: [['P', 4.6, 11.1, 12.9, 1.5, 1.1, 0xc9b7a6]],
  street: [['thicket', 'P', 8, 4.6, 0.55]],
  hedges: [['P', 5, 11.8, 3.4, 1.1], ['tower', 0.4, 3.6, 3.6, 1]],
  boards: [['tower', 0.02, 3.4, -0.4, 24.1, 0.33, 'mirrors'], ['W', 0.75, 2.15, 19.7, 22, 1.03, 'lift', 0.5], ['W', 4.1, 5.5, 20.2, 21.6, 0.17, 'eye'], ['W', 4.1, 5.5, 17, 18.4, 0.17, 'eye'], ...range(6).map((k) => ['K', 0.75, 2.2, 1.3 + k * 3.07 + (k ? 0.75 : 0), 2.65 + k * 3.07 + (k ? 0.75 : 0), 0.04, 'window']), ['Q', 0.4, 1.8, 1.3, 2.65, 0.04, 'window'], ['Q', 3.4, 5, 1.2, 2.65, 0.04, 'window'], ['Q', 8, 9.6, 1.2, 2.65, 0.04, 'window'], ...range(5).map((k) => ['P', 1.6, 3.3, 4.85 + k * 3.07, 6.4 + k * 3.07, 0.05, 'window']), ...range(3).map((k) => ['P', 5.1 + k * 2.1, 6.5 + k * 2.1, 1.7, 3.1, 0.04, 'window'])],
  pictures: {
    mirrors: [110, 740, (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#a4c0c4'), f.addColorStop(0.45, '#7f9da3'), f.addColorStop(0.8, '#4e676b'), f.addColorStop(1, '#2d3b36'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = 'rgba(230,242,244,.25)'), g.beginPath(), g.moveTo(0, h * 0.25), g.lineTo(w, h * 0.12), g.lineTo(w, h * 0.3), g.lineTo(0, h * 0.42), g.fill(); (g.fillStyle = '#33474c'); for (let k = 0; k <= 3; k++) g.fillRect((w * k) / 3 - 1, 0, 2.5, h); for (let y = 0; y < h; y += 28) g.fillRect(0, y, w, 2.5); }],
    lift: [60, 100, (g, w, h) => { ground(g, w, h, '#dfeef0'); (g.fillStyle = '#5d7f8c'), g.fillRect(6, 10, w - 12, h - 26), (g.fillStyle = '#c8e2ea'), g.fillRect(12, 16, 16, h - 42), (g.fillStyle = '#4f9db4'), g.fillRect(32, 16, 15, h - 42); }],
    eye: [110, 110, (g, w, h) => { ground(g, w, h, '#a9adb1'); (g.fillStyle = '#8e9296'), g.fillRect(0, 53, w, 2), (g.fillStyle = '#4a4e52'), g.beginPath(), g.arc(55, 55, 47, 0, 7), g.fill(), (g.fillStyle = '#7ea9c4'), g.beginPath(), g.arc(51, 58, 40, 0, 7), g.fill(); }],
    window: [100, 94, (g, w, h) => { ground(g, w, h, '#efece3'); (g.fillStyle = '#4b565c'), g.fillRect(8, 8, w - 16, h - 18), (g.fillStyle = '#d6d2c6'), g.fillRect(8, 8, w - 16, 34), (g.fillStyle = '#efece3'), g.fillRect(w / 2 - 3, 8, 6, h - 18); }],
  },
  glows: [['P', 2.5, 1, 2.6, 2.2, 1.9, 1.3]],
};

const OLIVE = 0x98a180, LINEN = 0xe2d5a8, SLAT = 0x7f7261, H_LONG = 21.58, S_LONG = 7.84, ROWS = range(6).map((k) => 5.6 + k * 2.8);
/** The green cage of terraces: bands and posts before an orange wall. */
const cage = (f, a, z, bays, o = 1.25) => [...range(7).map((k) => [f, a, z, 5.6 + k * 2.8 - (k ? 0.32 : 0.1), 5.6 + k * 2.8 + (k < 6 ? 1.12 : 0.5), k < 6 ? o - 0.12 : 0, o, OLIVE]), ...range(6).map((k) => [f, a, z, 5.5 + k * 2.8, 5.62 + k * 2.8, 0, o - 0.12, 0xbf9676]), ...range(bays + 1).map((k) => { const u = a + ((z - a - 0.22) * k) / bays; return [f, u, u + 0.22, 5.5, 22.9, 0, o - 0.03, k % bays ? 0xbb8a69 : OLIVE]; })];
const hotel = {
  name: 'sofias-dorylaiou hotel', at: AT, seed: 26332, levels: 7, gf: 5.6, fh: 2.8, back: 0, first: 1, style: 0, paint: LINEN, slab: [0.12, 0xf0ede4],
  ring: [[15.4, -48.6, 1], [-3.4, -38, 1], [-9.8, -42.6, 2], [-2.4, -52.1, 2], [-8.6, -56.7, 2], [-6.7, -58.8, 0], [8.2, -80.7, 2], [16, -74.4, 2], [7.2, -63.2, 2], [10.4, -60.3, 2], [6.5, -57, 2], [8.6, -56, 0]],
  frames: { H: { wall: 0 }, S: { wall: 1 } },
  storeys: { 0: [[5.5, 'blind', { tint: 0xf1ead6 }], [17.8, 'blind', { tint: 0xbb8a69 }], [H_LONG, 'flats', { tint: 0xe6d49a, deep: 1.5 }]], 1: [[S_LONG, 'blind', { tint: 0xbb8a69 }]] },
  plain: [['H', 0, 17.8, -0.8, 5.6, 0, LINEN], ['H', 17.8, null, -0.8, 5.6, 0, 0xe6d49a], ['S', 0, null, -0.8, 5.6, 0, LINEN]],
  panes: [['H', 11.4, 14, 0, 2.45, 0.04, DOOR], ['H', 18.6, 20.8, 0.3, 2.7, 0.04, FRENCH, 0, 1]],
  boxes: [
    ...cage('H', 5.5, 17.8, 4), ...cage('S', 1.2, 7.2, 2), ['S', 0, 1.2, 5.6, 22.9, 0, 0.1, 0xf1ead6],
    ['H', 0, 17.6, 3.15, 5.15, 0, 0.05, 0x24221f], ['S', 0, S_LONG, 3.15, 5.15, 0, 0.05, 0x24221f], ...range(8).flatMap((k) => [['H', -0.4, 17.7, 3.12 + k * 0.27, 3.27 + k * 0.27, 0.45, 0.66, SLAT], ['S', 0.2, 8.1, 3.12 + k * 0.27, 3.27 + k * 0.27, 0.45, 0.66, SLAT]]),
    ...[0.2, 3, 6, 9.4, 12.4, 15, 17.5].map((u) => ['H', u, u + 0.08, 2.95, 5.3, 0.05, 0.5, 0x5d5348]), ['H', 11.1, 14.4, 2.4, 3.08, 0.2, 0.95, 0xe6e5e1], ['H', 10.72, 11.08, 1.4, 2.4, 0, 0.12, 0x5dbb46],
    ['H', 17.75, H_LONG, 5.2, 5.6, 0, 0.2, 0xf0ede4],
  ],
  rails: [['H', 18, H_LONG, 0.1, 1, 1.6, 'bars', 0xeeebe2]],
  hedges: [['H', 1, 10.4, 3.2, 1], ['H', 1.5, 10, 3.9, 0.7], ['H', 15, 17.6, 3, 0.9], ['H', 15.2, 21, 3.7, 0.6]],
  street: [['bush', 'H', 1.2, 4.6, 1], ['bush', 'H', 5, 4.6, 0.8], ['cypress', 'H', 9.6, 3.6, 0.35], ['cypress', 'H', 10.9, 3.8, 0.3]],
  boards: [...[['H', 2.9, 6.2], ['H', 7, 10.6], ['H', 14.7, 17.3], ['S', 0.5, 3.4], ['S', 4, 7.2]].map(([f, a, z]) => [f, a, z, 0.3, 2.8, 0.04, 'lobby', 0.2]), ...ROWS.flatMap((y) => [...range(4).map((k) => ['H', 5.7 + k * 3.02, 8.55 + k * 3.02, y + 0.1, y + 2.45, 0.03, 'room']), ...range(2).map((k) => ['S', 1.4 + k * 2.9, 4.1 + k * 2.9, y + 0.1, y + 2.45, 0.03, 'room'])]), ['H', 11.15, 14.35, 2.44, 3.04, 0.97, 'name', 0.4], ['H', 10.72, 11.08, 1.4, 2.4, 0.14, 'leaf', 0.35]],
  pictures: {
    lobby: [260, 190, lobby(3)], room: [140, 116, (g, w, h) => { ground(g, w, h, '#b98a6b'); (g.fillStyle = '#94694d'), g.fillRect(0, 0, w, 20), (g.fillStyle = '#e8e4da'), g.fillRect(30, 26, 76, h - 26), (g.fillStyle = '#2b3236'), g.fillRect(35, 31, 31, h - 31), (g.fillStyle = '#8d8a80'), g.fillRect(70, 31, 31, h - 31); }],
    name: [380, 72, (g, w, h) => { ground(g, w, h, '#e9e8e4'), says(g, 'ATHINAIS', w * 0.33, h * 0.55, 180, 'thin', 41, '#4a4c4f'), says(g, 'H   TEL', w * 0.76, h * 0.55, 140, 'plain', 37, '#4a4c4f'); g.strokeStyle = '#6cbb3c', g.lineWidth = 7, g.beginPath(), g.arc(w * 0.727, h * 0.54, 13, 0, 7), g.stroke(); }],
    leaf: [40, 110, (g, w, h) => { ground(g, w, h, '#5dbb46'); (g.fillStyle = '#eaf6e6'), g.beginPath(), g.arc(w / 2, 30, 9, 0, 7), g.fill(), g.fillRect(9, 56, 22, 3), g.fillRect(9, 64, 22, 3), g.fillRect(9, 72, 16, 3); }],
  },
  glows: [['H', 12.8, 1.4, 3.2, 2.7, 2.2, 1.4], ['H', 8.8, 1.2, 3, 2.2, 1.8, 1.2], ['H', 4.5, 1.2, 3, 2.2, 1.8, 1.2]],
};

const PEARL = 0xe0dfda, MILK = 0xf0efea, W_LONG = 16.11, X_LONG = 25.33, BAYS = [5.4, 8.97, 12.54, W_LONG];
const pearl = {
  name: 'sofias-dorylaiou pearl', at: AT, seed: 18325, levels: 6, gf: 4.2, fh: 3.4, back: 0, first: 9, sun: true, paint: PEARL,
  ring: [[-6, 22.5, 1], [8.1, 14.7, 1], [20.3, 36.9, 0], [11.7, 41.8, 2], [9.1, 37.3, 2], [5.6, 39.2, 2], [2.6, 33.8, 2], [0.9, 34.8, 0]],
  frames: { W: { wall: 0 }, X: { wall: 1 } },
  storeys: { 0: [[W_LONG, 'blind']], 1: [[X_LONG, 'blind']] },
  plain: [['W', 0, null, -0.8, 4.2, 0, PEARL], ['X', 0, null, -0.8, 4.2, 0, PEARL]],
  panes: [
    ...range(5).flatMap((k) => { const y = 4.25 + k * 3.4; return [['W', 5.5, W_LONG - 0.1, y, y + 3, 0.03, FRENCH, 0, 3, k + 1], ['X', 0.2, 7, y, y + 3, 0.03, FRENCH, 0, 2, k + 1], ['X', 10.4, 13.6, y + 0.1, y + 3.1, 0.03, WINDOW, 0, 1, k + 1], ['X', 13.6, 16.8, y + 0.1, y + 3.1, 0.03, WINDOW, 0, 1, k + 1]]; }),
  ],
  boxes: [
    ...BAYS.map((u) => ['W', u - 0.1, u + 0.12, 3.9, 21.2, 0, 1.2, MILK]), ...range(6).map((k) => ['W', 5.3, W_LONG + 0.1, 4 + k * 3.4, 4.25 + k * 3.4, 0, 1.15, MILK]), ...range(5).map((k) => ['W', 5.4, W_LONG, 5.1 + k * 3.4, 5.22 + k * 3.4, 1.02, 1.16, MILK]),
    ...[-0.02, 3.6, 7.15].map((u) => ['X', u, u + 0.2, 3.9, 21.2, 0, 1.1, MILK]), ...range(6).map((k) => ['X', 0, 7.3, 4 + k * 3.4, 4.25 + k * 3.4, 0, 1.05, MILK]), ...range(5).map((k) => ['X', 0, 7.2, 4.25 + k * 3.4, 5.2 + k * 3.4, 0.95, 1.05, PEARL]),
    ['W', 5.3, W_LONG, -0.8, 0.35, 0, 0.12, 0xdcdcd8], ['W', 0, 5.3, 3.9, 4.05, 0, 0.12, MILK], ['X', 7.3, X_LONG, 3.9, 4.05, 0, 0.12, MILK], ['W', 7.5, 12.2, -0.5, 0.18, 0, 1.6, 0xe2e1dc],
    // the leaf of rusty iron that stands before it
    ...[[0.5, 0.35, 0.5], [0.9, 0.3, 1.2], [1.5, 0.42, 2.6], [2.6, 0.55, 3.5], [3.5, 0.4, 4.2], [4.2, 0.22, 4.9], [4.9, 0.08, 5.5]].map(([y, r, t]) => ['W', 4.6 - r, 4.6 + r, y === 0.5 ? -0.4 : y, t, 3.3, 3.42, 0x3f2320]),
  ],
  rails: [...range(5).map((k) => ['W', 5.4, W_LONG, 4.25 + k * 3.4, 0.9, 1.08, 'bars', 0xeceae6]), ['W', 1, W_LONG, 22.1, 0.8, -0.6, 'bars', 0xd9dad8], ['X', 0, 24, 22.1, 0.8, -0.6, 'bars', 0xd9dad8], ['W', 9, 11.4, 18, 1.7, 0.7, 'plant', 0x6d8560], ['W', 5.8, 7.4, 18, 1.4, 0.7, 'plant', 0x7d936c]],
  sweeps: [{ path: [['X', 0], ['X'], ['W', null]], col: MILK, profile: [[0, 20.9], [0.25, 20.95], [0.35, 21.3], [0.75, 21.4], [0.75, 21.75], [0, 21.95]] }],
  street: [['thicket', 'X', 11, 2.4, 0.4], ['thicket', 'X', 20, 2.4, 0.4], ['bush', 'W', 1.4, 2.6, 0.8], ['bush', 'W', 14, 2.8, 0.8]],
  hedges: [['W', 0.5, 6, 2.6, 0.45], ['W', 12.6, 15.8, 2.6, 0.5]],
  boards: [...range(5).flatMap((k) => [['W', 1.15, 3.75, 5.2 + k * 3.4, 6.9 + k * 3.4, 0.04, 'wide'], ['X', 18.5, 19.2, 5.2 + k * 3.4, 6.7 + k * 3.4, 0.04, 'slim'], ['X', 23.4, 24.3, 4.7 + k * 3.4, 6.7 + k * 3.4, 0.04, 'slim']]), ['W', 1.15, 3.75, 1.2, 2.9, 0.04, 'closed'], ['W', 6, 7.4, 1.2, 2.9, 0.04, 'closed'], ['W', 13, 15.3, 1.2, 2.9, 0.04, 'closed'], ['W', 8.1, 11.6, 0.2, 3.1, 0.04, 'lobby', 0.12], ...[3.4, 10, 17, 23.3].map((u) => ['X', u, u + 1.2, 1.2, 2.9, 0.04, 'closed'])],
  pictures: {
    lobby: [280, 232, lobby(3)],
    wide: [200, 130, (g, w, h) => { ground(g, w, h, '#e9e9e5'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#8fb0cf'), f.addColorStop(1, '#4d6f93'), (g.fillStyle = f), g.fillRect(7, 7, w - 14, h - 14), (g.fillStyle = '#e9e9e5'); for (const x of [0.33, 0.66]) g.fillRect(w * x - 3, 7, 6, h - 14); }],
    slim: [60, 110, (g, w, h) => { ground(g, w, h, '#e9e9e5'); (g.fillStyle = '#4f6478'), g.fillRect(6, 6, w - 12, h - 12), (g.fillStyle = '#a9c0d2'), g.fillRect(6, 6, 14, h - 12); }],
    closed: [130, 86, (g, w, h) => { ground(g, w, h, '#e2e2de'); for (let y = 6; y < h - 5; y += 5) (g.fillStyle = '#bcbcb7'), g.fillRect(6, y, w - 12, 1.6); }],
  },
  glows: [['W', 9.8, 1.5, 3, 2.3, 2, 1.5]],
};

const EARTH = 0x5d5349, LEAVES = [0x47603a, 0x567046, 0x3c5533], I_LONG = 14.29, J_LONG = 29.68;
/** Ivy: leaves in patches over wall and balconies, thickest where the photographs have it. Each patch is laid twice, since one alone shows its round bushes in a row. */
const ivy = (f, list) => list.flatMap(([a, z, y, h, o], k) => [[f, a, z, y, h, o, 'plant', LEAVES[k % 3]], [f, a + 0.55, z - 0.35, y - 0.3, h * 0.9, o + 0.07, 'plant', LEAVES[(k + 1) % 3]]]);
const overgrown = {
  name: 'sofias-dorylaiou ivy', at: AT, seed: 18317, levels: 7, gf: 4, fh: 3.05, back: 1, first: 9, sun: true, paint: EARTH, worn: 0.5,
  ring: [[28.6, 34.2, 1], [17.2, 6.8, 1], [29.6, -0.3, 0], [38.7, 15.6, 2], [43.2, 13, 0], [48.8, 22.9, 0], [44.3, 25.5, 2], [42.2, 21.8, 2], [38, 24.2, 2], [40, 27.8, 0]],
  frames: { I: { wall: 1 }, J: { wall: 0 } },
  storeys: { 1: [[I_LONG, 'blind']], 0: [[J_LONG, 'blind']] },
  plain: [['I', 0, null, -0.8, 4, 0, EARTH], ['J', 0, null, -0.8, 4, 0, EARTH]],
  panes: [...range(5).flatMap((k) => [['I', 1, 13.8, 4.05 + k * 3.05, 6.9 + k * 3.05, 0.03, FRENCH, 0, 4, k + 1], ['J', 0.5, 28, 4.05 + k * 3.05, 6.9 + k * 3.05, 0.03, FRENCH, 0, 9, k + 1]]), ['I', 9.2, 10.8, 0.1, 2.7, 0.04, DOOR], ['J', 12.5, 14.2, 0.1, 2.6, 0.04, DOOR]],
  boxes: [...range(5).flatMap((k) => [['I', 0.8, 13.9, 3.85 + k * 3.05, 4.03 + k * 3.05, 0, 1.25, 0x8b8377], ['J', 0.4, 28.1, 3.85 + k * 3.05, 4.03 + k * 3.05, 0, 1.25, 0x8b8377]]), ['I', 0, I_LONG, -0.8, 0.6, 0, 0.1, 0x8b8377], ['J', 0, J_LONG, -0.8, 0.6, 0, 0.1, 0x8b8377], ['I', -0.2, I_LONG, 19.2, 19.5, 0, 0.7, 0xb9b3a5], ['J', 0, J_LONG, 19.2, 19.5, 0, 0.7, 0xb9b3a5], ['I', 0, I_LONG, -0.6, 0.3, 4.2, 4.4, 0x8f8a80]],
  rails: [
    ...range(5).flatMap((k) => [['I', 0.8, 13.9, 4.03 + k * 3.05, 0.95, 1.2, 'ornate', 0xb5ad9e], ['J', 0.4, 28.1, 4.03 + k * 3.05, 0.95, 1.2, 'ornate', 0xb5ad9e]]),
    ...ivy('I', [...range(6).flatMap((k) => [[0.1, 6.6, 4 + k * 2.55, 2.9, 1.34], [2, 8.2, 5.2 + k * 2.55, 2.4, 1.42], [0.4, 5.4, 5.4 + k * 2.55, 2.6, 1.52], [1.4, 7, 4.2 + k * 2.55, 2.5, 1.6]]), ...range(5).map((k) => [7.6, I_LONG, 3.5 + k * 3.05, 1.25, 1.36]), ...range(5).map((k) => [12.6, 14.6, 4 + k * 3.05, 2.8, 1.3]), [0, 6, 0.4, 3.4, 0.3], [0, 8, 18.2, 2, 0.9], [5, 12, 19, 1.6, 0.85]]),
    ...ivy('J', [...range(5).map((k) => [0, 9.4, 3.4 + k * 3.05, 1.35, 1.36]), ...range(5).map((k) => [-0.2, 1.8, 4 + k * 3.05, 2.8, 1.3]), [10, 15.5, 6.2, 3.2, 1.36], [13, 18, 11.5, 3, 1.4], [17, 22, 3.2, 3.4, 1.36], [11, 16, 15, 2.8, 1.36], [14, 26, 1.6, 2.4, 0.3], [2, 26, 18.6, 1.8, 0.9]]),
    ['I', 0, I_LONG, 0.3, 0.95, 4.3, 'bars', 0x6a6e70], ['J', 0.5, 12, 0, 1, 1.5, 'bars', 0x6a6e70],
  ],
  hedges: [['I', 0.4, 8.4, 3.2, 0.7]],
  // the old palm taller than any other here, and what grows wild round it
  street: [['clear', 'I', 0.7, 3, 1.5, 'tree'], ['fan', 'I', 3.6, 3.3, 0.95], ['thicket', 'I', 0.6, 2.8, 1.1], ['thicket', 'I', 6.6, 2.8, 0.6], ['thicket', 'I', 13, 5.6, 0.45]],
  boards: [['I', 11.6, 13.4, 0.7, 3.4, 0.05, 'old'], ['I', 6.6, 8.4, 0.7, 3.4, 0.05, 'old'], ...[4.4, 9.4, 16.5, 21.5].map((u) => ['J', u, u + 2.1, 0.7, 3.4, 0.05, 'old'])],
  // a tall window in a pale frame, with a small balustrade before its foot
  pictures: { old: [120, 160, (g, w, h) => { ground(g, w, h, '#cfc9ba'); (g.fillStyle = '#6f675c'), g.fillRect(12, 12, w - 24, h - 20); for (let y = 14; y < h * 0.66; y += 5) (g.fillStyle = '#7d7467'), g.fillRect(14, y, w - 28, 3); (g.fillStyle = '#37342f'), g.fillRect(12, h * 0.68, w - 24, h * 0.26), (g.fillStyle = '#d6d0c2'), g.fillRect(8, h * 0.67, w - 16, 6); for (let x = 15; x < w - 14; x += 11) g.fillRect(x, h * 0.7, 6, h * 0.23); }] },
};

const BLUSH = 0xdcc2b2, CHALK = 0xdfd8ca, N_LONG = 20.52, O_LONG = 15.8;
const blush = {
  name: 'sofias-dorylaiou blush', at: AT, seed: 18326, levels: 6, gf: 4, fh: 3.25, back: 1, first: 1, sun: true, paint: BLUSH, slab: [0.2, 0xe5e0d5], flats: { rail: 'bars', iron: 0x8d8b86, cloth: false },
  ring: [[-16.1, 46.5, 1], [-23.8, 32.7, 1], [-6, 22.5, 0], [1.8, 36.4, 0]],
  frames: { N: { wall: 1 }, O: { wall: 0 } },
  storeys: { 1: [[1.6, 'blind', { tint: CHALK }], [9, 'flats', { tint: CHALK, deep: 1.2 }], [15, 'blind'], [15.6, 'blind', { tint: CHALK }], [18.9, 'flats', { tint: CHALK, deep: 1.1 }], [N_LONG, 'blind', { tint: CHALK }]], 0: [[2, 'blind', { tint: CHALK }], [13.4, 'flats', { tint: CHALK }], [O_LONG, 'blind', { tint: CHALK }]] },
  plain: [['N', 0, 9.6, -0.8, 4, 0, CHALK], ['N', 9.6, 15, -0.8, 4, 0, BLUSH], ['N', 15, null, -0.8, 4, 0, CHALK], ['O', 0, null, -0.8, 4, 0, CHALK]],
  panes: [...range(4).map((k) => ['N', 10.7, 13.9, 4.05 + k * 3.25, 7.25 + k * 3.25, 0.1, WINDOW, 0, 1, k + 1]), ['N', 9.9, 13.2, 0.1, 2.7, 0.04, DOOR]],
  boxes: [...range(4).flatMap((k) => [['N', 9.6, 10.7, 4 + k * 3.25, 7.25 + k * 3.25, 0, 0.1, BLUSH], ['N', 13.9, 14.9, 4 + k * 3.25, 7.25 + k * 3.25, 0, 0.1, BLUSH]]), ['N', 9.3, N_LONG, 17, 17.3, 0, 1.25, 0xe5e0d5], ['N', 0, 9.3, 17, 17.25, 0, 0.7, 0xe5e0d5], ['O', 0, O_LONG, 17, 17.25, 0, 0.7, 0xe5e0d5], ['N', 9.6, 14.6, 2.75, 2.95, 0, 0.6, 0xe5e0d5]],
  cloths: [['N', 1.7, 9, 16.9, 0.9, 0.5, 0x3c5f8c], ['N', 15.7, 18.9, 13.5, 1.4, 0.7, 0x35507c], ['N', 1.5, 9.3, 20.2, 0.5, 0.3, 0x3f8fc9, -1.4]],
  rails: [['N', 9.4, N_LONG, 17.3, 0.9, 1.15, 'bars', 0xd6d8d6], ['N', 0, 14, 0, 1.25, 4.2, 'bars', 0xe8e6e0], ['N', 1.8, 8.8, 7.3, 1.3, 1.25, 'plant', 0x55704c]],
  hedges: [['N', 0.6, 8.8, 3.2, 0.9], ['N', 15, 20, 3, 0.7]],
  boards: [['N', 2.6, 4.4, 1.2, 2.9, 0.04, 'blind'], ['N', 5.8, 7.6, 1.2, 2.9, 0.04, 'blind'], ['N', 16.6, 18.2, 0.9, 2.9, 0.04, 'blind'], ['O', 3.5, 5.3, 1.2, 2.9, 0.04, 'blind'], ['O', 9, 10.8, 1.2, 2.9, 0.04, 'blind']],
  pictures: { blind: [110, 104, (g, w, h) => { ground(g, w, h, '#ece8de'); for (let y = 8; y < h - 8; y += 5) (g.fillStyle = '#b5afa2'), g.fillRect(8, y, w - 16, 3.4); }] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '25_23': { 26968: ergo, 26963: pink, 26332: hotel, 18325: pearl, 18326: blush }, '26_23': { 18317: overgrown } };
