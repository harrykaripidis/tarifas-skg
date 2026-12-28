// Βασιλέως Κωνσταντίνου with Άγρας, by the Stadium, measured on panoramas of 2021 and 2022 (Mapillary 1528965670894588, 2397502317215914, 745151126599482, 388783170048903, 2257181357780445, 767953571015797,
// 371421301086895, 151149040620525, 1919430414931105, 3272942619620827, 723338541985490, 432812158624392, 734758984155816, 232848055707533, 2741667456139458).
import { BIG, DOOR, OFFICE, WINDOW, ground, says } from './draw.js';

const AT = [512, 577], BAND = 6, range = (n) => Array.from({ length: n }, (_, k) => k); // BAND: one more layer of the wall shader, a strip of office windows
const long = (ring, i) => { const a = ring[i], b = ring[(i + 1) % ring.length]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
/** The same picture along a parapet, as often as it takes. */
const along = (f, len, step, y, high, o, pic) => { const n = Math.round(len / step); return range(n).map((k) => [f, (k * len) / n, ((k + 1) * len) / n, y, y + high, o, pic]); };

/** A bus shelter with its back to the house; ad: the end where the lit panel stands. */
const shelter = (f, a, z, o, ad) => [[f, a, z, 2.5, 2.62, o, o + 1.6, 0x8b938f], ...[a + 0.05, (a + z) / 2, z - 0.13].map((u) => [f, u, u + 0.08, -0.1, 2.5, o + 0.05, o + 0.13, 0x2e3133]), [f, a + 0.3, z - 0.3, 0.42, 0.5, o + 0.2, o + 0.6, 0x4a4d4e], [f, ad, ad + 0.14, 0.2, 2.3, o + 0.15, o + 1.45, 0x2b2226]];

const CONCRETE = 0xd9d4ca, BROWN = 0x4a3a38, G = 2.9, H = 2.95, C = [[9.4, 16.3, 1], [30.7, 36.8, 2], [13.1, 52.8, 1], [0.3, 23.7, 1]], LN = long(C, 0), LW = long(C, 3), LK = long(C, 2), SIDES = [['N', LN], ['W', LW], ['K', LK]];
const PARAPETS = [2.7, 5.65, 8.6, 11.55], OUT = 1.3;
/** The mark on the panes of the first floor: a gate in a ring. */
function capitol(g, w, h) {
  ground(g, w, h, '#24262c'); const x = w / 2, y = h / 2, r = w * 0.44;
  (g.fillStyle = '#c3c8d2'), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill(), (g.fillStyle = '#33426b'), g.beginPath(), g.arc(x, y, r * 0.9, 0, 7), g.fill(), (g.fillStyle = '#c3c8d2'), g.beginPath(), g.arc(x, y, r * 0.6, 0, 7), g.fill();
  (g.fillStyle = '#33426b'), g.beginPath(), g.moveTo(x - r * 0.42, y + r * 0.36), g.lineTo(x - r * 0.2, y - r * 0.4), g.lineTo(x + r * 0.2, y - r * 0.4), g.lineTo(x + r * 0.42, y + r * 0.36), g.lineTo(x + r * 0.16, y + r * 0.36), g.lineTo(x, y - r * 0.12), g.lineTo(x - r * 0.16, y + r * 0.36), g.fill();
  [...'CAPITOL'].forEach((c, k) => { g.save(), g.translate(x, y), g.rotate((k - 3) * 0.42), says(g, c, 0, -r * 0.75, 20, 'plain', r * 0.3, '#ffffff'), g.restore(); });
}
const frosted = (rent) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#b4c4ba'), f.addColorStop(1, '#8b9c93'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = 'rgba(235,240,232,.35)'), g.fillRect(w * 0.08, h * 0.45, w * 0.2, h * 0.5), g.fillRect(w * 0.55, h * 0.3, w * 0.16, h * 0.6);
  if (rent) { (g.fillStyle = '#eeece6'), g.fillRect(6, 6, w - 12, h * 0.24), says(g, 'ΕΝΟΙΚΙΑΖΕΤΑΙ', w / 2, h * 0.105, w * 0.86, 'plain', h * 0.14, '#c0262c', 900); (g.fillStyle = '#3a3a3c'); for (let x = 22; x < w - 40; x += 34) g.fillRect(x, h * 0.2, 24, 4); }
  (g.fillStyle = '#211e1e'), g.fillRect(0, 0, w, 6), g.fillRect(0, h - 8, w, 8), g.fillRect(0, 0, 7, h), g.fillRect(w - 7, 0, 7, h);
};
const capitolHouse = {
  name: 'konstantinou-agras capitol', at: AT, seed: 15838, levels: 4, gf: G, fh: H, back: 0, first: 9, paint: BROWN,
  // the map lets it reach over the forecourt, as far as the kiosk
  ring: C, frames: { N: { wall: 0 }, W: { wall: 3 }, K: { wall: 2 } },
  storeys: { 0: [[LN, 'blind']], 2: [[LK, 'blind']], 3: [[LW, 'blind']] },
  plain: SIDES.map(([f]) => [f, 0, null, -0.8, G, 0, BROWN]),
  panes: [...SIDES.flatMap(([f, l]) => range(3).map((k) => [f, 0.1, l - 0.1, PARAPETS[k] + 1.3, PARAPETS[k + 1] + 0.02, 0.04, BAND, 0, Math.round(l / 3.6), k + 1])), ['W', 3.9, 7.7, 0, 2.65, 0.05, BIG, OFFICE, 2], ['K', 10, 13.5, 0, 2.65, 0.05, BIG, OFFICE], ['N', 9.4, 11.8, 0.85, 2.6, 0.05, BIG, OFFICE], ['N', 12.5, 17.9, 0.85, 2.6, 0.05, BIG, OFFICE, 2], ['N', 0.8, 2.2, 0, 2.4, 0.05, DOOR]],
  boxes: [['N', 12, 12.35, -0.7, 2.7, 0, 0.12, 0x5d5250], ['N', 18, 18.5, -0.7, 2.7, 0, 0.12, 0x5d5250], ['N', 24.15, 24.6, -0.7, 2.7, 0, 0.12, 0x5d5250], ['W', 3.6, 3.9, -0.7, 2.7, 0, 0.14, 0xd3cfc6], ['W', 7.7, 8, -0.7, 2.7, 0, 0.14, 0xd3cfc6], ['W', 0, 0.25, -0.7, 2.7, 0, 0.14, 0xd3cfc6], ['W', LW - 0.3, LW, -0.7, 2.7, 0, 0.14, 0xd3cfc6], ...shelter('W', 6.3, 10.6, 3.9, 6.3)],
  // the pipe of a kitchen goes up before the balconies
  rounds: [['N', 19.3, 1.85, 0.42, 2.9, 12.4, 0x9298a2]],
  sweeps: PARAPETS.map((y) => ({ path: [['N', 0], ['N'], ['W'], ['K']], col: CONCRETE, profile: [[0, y], [OUT, y], [OUT, y + 1.3], [0, y + 1.3]] })),
  rails: [['W', 0.2, 5.4, -0.1, 0.95, 5.6, 'bars', 0x3d3a36], ['K', 1.8, 7.9, -0.1, 0.95, 6.9, 'bars', 0x3d3a36], ['K', 12.2, 18.6, -0.1, 0.95, 5.7, 'bars', 0x3d3a36]],
  street: [
    ['clear', 'W', 8, 6.3, 2.5, 'tree'], ['clear', 'K', 18.7, 5.9, 3, 'tree'], ['kiosk', 'W', 15.3, 3.5, 3],
    ['orange', 'K', 3.9, 5.9, 1], ['orange', 'K', 12.7, 4.5, 1.3], ['orange', 'K', 16.4, 4.1, 1.35],
    ['bush', 'W', 3.6, 2, 0.6], ['bush', 'W', 7.2, 2, 0.6], ['bush', 'K', 5, 2.4, 0.6], ['bush', 'K', 8, 2.4, 0.6],
  ],
  boards: [
    ...PARAPETS.flatMap((y) => SIDES.flatMap(([f, l]) => along(f, l, 4.2, y + 0.01, 1.28, OUT + 0.03, 'slabs'))), ...[1.8, 5.8, 9.8].map((u) => ['W', u - 0.65, u + 0.65, 4.2, 5.5, 0.09, 'mark', 0.12]),
    ['W', 0.3, 3.6, 0.05, 2.65, 0.05, 'rent', 0.1], ['W', 8, 11.4, 0.05, 2.65, 0.05, 'rent', 0.1], ['K', 0.6, 4.4, 0.05, 2.65, 0.05, 'rent', 0.1], ['K', 5, 8.8, 0.05, 2.65, 0.05, 'glass', 0.1], ['N', 12.8, 17.6, 0.12, 0.7, 0.05, 'scrawl'], ['N', 18.6, 24.05, 0.05, 2.65, 0.05, 'glass', 0.1], ['N', 24.7, 29.3, 0.05, 2.65, 0.05, 'glass', 0.1], ['N', 2.6, 4.6, 0, 2.5, 0.05, 'sprayed'],
  ],
  pictures: {
    slabs: [420, 128, (g, w, h) => { ground(g, w, h, '#d9d4ca'); let s = 9; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let k = 0; k < 26; k++) { const x = w * r(), f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, 'rgba(120,110,98,.34)'), f.addColorStop(1, 'rgba(120,110,98,0)'), (g.fillStyle = f), g.fillRect(x, 0, 5 + 22 * r(), h * (0.4 + 0.6 * r())); } (g.fillStyle = '#77706a'); for (let k = 0; k < 4; k++) g.fillRect((k * w) / 4, 0, 4, h); }],
    mark: [130, 130, capitol], rent: [330, 260, frosted(true)], glass: [330, 200, frosted(false)],
    scrawl: [480, 58, (g, w, h) => { ground(g, w, h, '#4a3a38'), (g.strokeStyle = '#a9a3a0'), (g.lineWidth = 4), g.beginPath(); for (let k = 0; k < 13; k++) g.moveTo(14 + k * 36, 46), g.lineTo(18 + k * 36, 12), g.quadraticCurveTo(44 + k * 36, 14 + 9 * (k % 3), 22 + k * 36, 30), g.lineTo(38 + k * 36, 46 - 7 * (k % 2)); g.stroke(); }],
    sprayed: [200, 230, (g, w, h) => { ground(g, w, h, '#a59a8a'); (g.fillStyle = '#8f8576'); for (let y = 0; y < h; y += 8) g.fillRect(0, y, w, 2.5); g.lineWidth = 9, g.lineCap = 'round', g.strokeStyle = '#7fb0a4'; g.beginPath(); for (let k = 0; k < 6; k++) g.moveTo(16 + k * 29, h * 0.8), g.bezierCurveTo(10 + k * 29, h * 0.45, 48 + k * 29, h * 0.45, 34 + k * 29, h * 0.8); g.stroke(), g.strokeStyle = '#38414a', g.lineWidth = 2.5, g.stroke(); }],
  },
  glows: [['W', 5.8, 1.2, 3, 1.5, 1.7, 1.5]],
};

const WHITE = 0xece9e0, DUSK = 0x92938f, SLATE = 0x70757a, BG = 3.9, BF = 3.6, B = [[15.9, 13.7, 1], [29.5, -0.1, 2], [30.6, 1, 1], [31.5, 0.2, 0], [39, 7.8, 2], [23.9, 21.7, 1]], WIDE = long(B, 0);
/** Four white leaves, some of them behind shutters the colour of wine. */
const wine = (shut) => (g, w, h) => {
  ground(g, w, h, '#322725'); const n = 4, step = (w - 12) / n;
  for (let k = 0; k < n; k++) { const x = 6 + k * step; if (shut || k === 0 || k === n - 1) { (g.fillStyle = '#4d3c39'), g.fillRect(x + 1, 6, step - 3, h - 12), (g.fillStyle = '#322725'); for (let y = 10; y < h - 8; y += 5) g.fillRect(x + 4, y, step - 9, 1.6); } else (g.fillStyle = '#ece8de'), g.fillRect(x, 6, step - 1, h - 12), (g.fillStyle = '#56636c'), g.fillRect(x + 6, 12, step - 13, h - 24), (g.fillStyle = 'rgba(236,230,216,.5)'), g.fillRect(x + 6, 12, step * 0.3, h - 24); }
};
const flats = {
  name: 'konstantinou-agras flats', at: AT, seed: 15837, levels: 4, gf: BG, fh: BF, back: 0, first: 1, paint: WHITE, slab: [0.38, 0xa7a7a3], flats: { rail: 'bars', iron: 0x2b2b2c, cloth: false }, worn: { W: 0.3, S: 0.35 },
  ring: B, frames: { W: { wall: 0 }, S: { wall: 5 } },
  storeys: { 0: [[6.2, 'flats', { deep: 1.5, tint: DUSK }], [12.3, 'flats', { deep: 1.5, tint: DUSK }], [WIDE, 'blind']], 5: [[9.6, 'flats', { deep: 1.3, tint: 0xb9b7b0 }], [long(B, 5), 'blind']] },
  plain: [['W', 0, null, -0.8, BG, 0, SLATE], ['S', 0, null, 1.8, BG, 0, 0x5c3835], ['S', 0, null, -0.8, 1.8, 0, 0xaaa193]],
  panes: [['W', 5.2, 8.6, 0, 2.9, 0.04, DOOR, 0, 2]],
  boxes: [['W', 0, 12.5, 14.45, 14.8, 0, 2, 0x8f8f8c], ['S', 0, 9.8, 14.45, 14.8, 0, 1.7, 0xe2dfd6], ['W', 12.2, 12.4, BG, 14.7, 0, 0.2, WHITE], ['W', 12.3, WIDE, 3.7, 3.95, 0, 0.14, 0xb5b3ac], ['W', 12.3, WIDE, 14.6, 15.2, -0.2, 0.05, WHITE], ['W', 4.7, 5.1, -0.7, 3.1, 0, 0.2, 0x55595c], ['W', 8.7, 9.1, -0.7, 3.1, 0, 0.2, 0x55595c], ['S', 8, 8.9, 2.1, 2.75, 0, 0.4, 0xdedcd6], ['S', 9.1, 10, 2.1, 2.75, 0, 0.4, 0xdedcd6]],
  cloths: [['W', 3.4, 12, 14.3, 1.7, 0.8, 0xd3cbb9], ['S', 0.3, 9.3, 14.3, 1.7, 0.6, 0xe0dbcf], ['S', 0.3, 9.3, 10.7, 1.7, 0.5, 0xe0dbcf]], sun: true,
  rails: [['W', 12.5, 19.2, 15.2, 0.7, -0.2, 'bars', 0xc9c7c0], ['W', 7, 9.4, BG + BF + 0.2, 1.9, 1.62, 'plant', 0x5a7344], ['W', 0.4, 2.6, BG + 0.2, 1.5, 1.62, 'plant', 0x64804c], ['W', 0, 4.9, -0.1, 1.1, 4.4, 'bars', 0x26282a], ['W', 8.9, 16, -0.1, 1.1, 4.4, 'bars', 0x26282a]],
  street: [['clear', 'W', 12.6, 7.8, 3, 'tree'], ['mulberry', 'W', 4.1, 3.4, 1], ['plane', 'W', 11.5, 3.3, 0.42], ['pine', 'W', 14.2, 3, 0.6], ['thicket', 'W', 17.4, 3.2, 0.65]],
  hedges: [['W', 0.4, 4.4, 3.6, 1], ['W', 9.4, 19, 3.6, 1.1], ['W', 9.6, 19, 2.4, 1.5]],
  boards: [...range(3).map((k) => ['W', 13.5, 15.9, BG + k * BF + 1.1, BG + k * BF + 2.75, 0.05, k === 1 ? 'shut' : 'leaves', k === 1 ? 0 : 0.12]), ['W', 14.4, 17, 1.4, 2.9, 0.05, 'shut'], ['W', 1, 3.8, 1.4, 2.9, 0.05, 'shut'], ['W', 9.6, 11.8, 1.4, 2.9, 0.05, 'shut'], ['S', 0.6, 2.3, 2.1, 3.4, 0.05, 'leaves', 0.12], ['S', 4.3, 5, 2.3, 3.3, 0.05, 'shut'], ['S', 6, 7.3, 2.1, 3.4, 0.05, 'leaves', 0.12], ['S', 1, 8.6, 0.3, 1.7, 0.04, 'plinth'], ['W', 11.2, 12.2, 11.9, 13.4, 1.75, 'flag']],
  pictures: {
    leaves: [240, 160, wine(false)], shut: [240, 150, wine(true)],
    flag: [100, 150, (g, w, h) => { ground(g, w, h, '#f4f4f2'); (g.fillStyle = '#2d5fa8'); for (let k = 0; k < 9; k += 2) g.fillRect((k * w) / 9, 0, w / 9, h); g.fillRect(0, 0, (w * 5) / 9, h * 0.36), (g.fillStyle = '#f4f4f2'), g.fillRect(w * 0.23, 0, w * 0.1, h * 0.36), g.fillRect(0, h * 0.14, (w * 5) / 9, h * 0.08); }],
    plinth: [600, 110, (g, w, h) => {
      ground(g, w, h, '#8a8276'); let s = 3; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
      for (let k = 0; k < 230; k++) (g.fillStyle = ['#b3aa9b', '#a1988a', '#c2b9a9', '#968d80'][k % 4]), g.beginPath(), g.ellipse(w * r(), h * r(), 12 + 9 * r(), 8 + 6 * r(), r() * 3, 0, 7), g.fill();
      g.strokeStyle = '#4b4f7a', g.lineWidth = 4, g.lineCap = 'round', g.beginPath(); for (let k = 0; k < 7; k++) g.moveTo(90 + k * 26, 70), g.quadraticCurveTo(96 + k * 26, 20 + 14 * (k % 3), 110 + k * 26, 62); g.stroke(), g.strokeStyle = '#9b3d48', g.beginPath(); for (let k = 0; k < 4; k++) g.moveTo(420 + k * 30, 40), g.bezierCurveTo(400 + k * 30, 90, 450 + k * 30, 90, 440 + k * 30, 36); g.stroke();
    }],
  },
  glows: [['W', 6.9, 1.2, 2.8, 1.8, 1.7, 1.3]],
};

const MARBLE = 0xe3e2de, SMOKE = 0x3b2f2e, MG = 5.2, MF = 2.85, Q = [[-36.9, -41.9, 2], [-30.6, -46.4, 2], [-15.6, -47.1, 2], [-0.5, -52.4, 2], [7.5, -43.2, 1], [-19.9, -20.5, 2], [-36.6, -40.2, 2]], LE = long(Q, 4), LL = long(Q, 5), LR = long(Q, 3), FACES = [['L', LL], ['E', LE], ['R', LR]], FLOORS = range(5).map((k) => MG + k * MF);
const marble = {
  name: 'konstantinou-agras marble', at: AT, seed: 7842, levels: 5, gf: MG, fh: MF, back: 0, first: 9, paint: SMOKE,
  ring: Q, frames: { E: { wall: 4 }, L: { wall: 5 }, R: { wall: 3 } },
  storeys: { 3: [[LR, 'blind']], 4: [[LE, 'blind']], 5: [[LL, 'blind']] },
  plain: FACES.map(([f]) => [f, 0, null, -0.8, MG, 0, SMOKE]),
  panes: [...FACES.flatMap(([f, l]) => range(4).map((k) => [f, 0.1, l - 0.1, FLOORS[k] + 1.25, FLOORS[k + 1] + 0.02, 0.04, BAND, 0, Math.round(l / 3.4), k + 1])), ...range(8).map((k) => ['E', 1 + k * 4.25, 4.9 + k * 4.25, 0.3, 4.7, 0.05, BIG, OFFICE, 1]), ...range(4).map((k) => ['L', 3 + k * 5.6, 7.4 + k * 5.6, 0.6, 4.6, 0.05, BIG, OFFICE, 1])],
  boxes: [...range(9).map((k) => ['E', 0.5 + k * 4.25, 0.95 + k * 4.25, -0.7, MG, 0, 0.35, 0x3a2d2b]), ['E', 0.3, 5.6, 2.75, 3.05, 0.35, 2.6, 0xd9d2bd], ['E', 5.7, 35.4, 1.75, 1.83, 0.07, 0.12, 0xb8743a], ...shelter('E', 3.5, 7.7, 7.2, 3.5)],
  sweeps: FLOORS.map((y) => ({ path: [['L', 0], ['L'], ['E'], ['R']], col: MARBLE, profile: [[0, y], [1.2, y], [1.2, y + 1.28], [0, y + 1.28]] })),
  street: [
    ['kiosk', 'E', 14.2, 7.6, 3.4], ['palm', 'E', 16.3, 4.6, 0.45], ['mulberry', 'E', 20.1, 6.9, 0.8], ['mulberry', 'E', 27.8, 5.9, 0.8],
    // the island in the avenue has no front of its own: it is measured from this one
    ['clear', 'E', -7, 26.5, 7, 'tree'], ['clear', 'E', 9, 26, 7, 'tree'],
    ['orange', 'E', -8, 27.8, 1.2], ['bush', 'E', -6.2, 28, 0.8], ['bush', 'E', -9.8, 28, 0.8], ['cypress', 'E', -25.8, 27.6, 1.8], ['plane', 'E', 10.9, 27.4, 1.3], ['palm', 'E', 33, 27.2, 0.8],
  ],
  rails: [['E', 15.8, 19.3, -0.1, 0.95, 8.8, 'bars', 0x3d3a36], ['E', 29, 32.5, -0.1, 0.95, 8.8, 'bars', 0x3d3a36]],
  hedges: [['E', 6.5, 34.5, 3, 0.9]],
  boards: [...FLOORS.flatMap((y) => FACES.flatMap(([f, l]) => along(f, l, 5.1, y + 0.01, 1.26, 1.23, 'relief'))), ['E', 3.2, 4.1, 6.9, 8.6, 1.9, 'green', 0, 0.5], ['E', 5, 5.9, 6.9, 8.6, 1.9, 'stars', 0, 0.5]],
  pictures: {
    // marble with squares cut into it
    relief: [420, 104, (g, w, h) => { ground(g, w, h, '#e3e2de'); const n = 6, s = w / n; for (let k = 0; k < n; k++) { g.strokeStyle = '#b3b2ae', g.lineWidth = 1.6; g.strokeRect(k * s + 1, 2, s - 2, h - 4); if (k % 3 !== 1) g.strokeRect(k * s + 13, 22, s - 34, h - 50), g.strokeRect(k * s + 23, 34, s - 50, h - 74), (g.strokeStyle = '#ffffff'), g.strokeRect(k * s + 14.5, 23.5, s - 34, h - 50); } }],
    green: [90, 160, (g, w, h) => { ['#2a8a55', '#f1f0ea', '#e0853a'].forEach((c, k) => ((g.fillStyle = c), g.fillRect((k * w) / 3, 0, w / 3 + 1, h))); }],
    stars: [90, 160, (g, w, h) => { ground(g, w, h, '#24408e'); (g.fillStyle = '#f0cb3a'); for (let k = 0; k < 12; k++) g.beginPath(), g.arc(w / 2 + 26 * Math.cos((k * Math.PI) / 6), h / 2 + 26 * Math.sin((k * Math.PI) / 6), 4, 0, 7), g.fill(); }],
  },
  glows: [['E', 3, 2, 3.4, 1.9, 1.7, 1.2]],
};

const SALMON = 0xc2aa98, SG = 4.2, SF = 3.3, D = [[-39.2, -33.9, 2], [-24.9, -17.1, 1], [-35.4, -8.3, 2], [-45.1, -19.7, 2]];
const salmon = {
  name: 'konstantinou-agras salmon', at: AT, seed: 7834, levels: 5, gf: SG, fh: SF, back: 0, first: 1, paint: SALMON, slab: [0.25, 0xd9cdbd], flats: { rail: 'bars', iron: 0xe0ddd4, cloth: false },
  ring: D, frames: { E: { wall: 1 }, L: { wall: 0 } },
  storeys: { 1: [[4.9, 'flats', { deep: 1 }], [long(D, 1), 'blind']], 0: [[long(D, 0), 'blind']] },
  plain: ['E', 'L'].map((f) => [f, 0, null, -0.8, SG, 0, 0xa8917f]),
  panes: [...[4, 11, 18].flatMap((u) => range(4).map((k) => ['L', u - 1.4, u + 1.4, SG + k * SF + 0.05, SG + (k + 1) * SF - 0.1, 0.03, WINDOW, 0, 1, k + 1])), ['E', 1.4, 3.2, 0, 2.5, 0.04, DOOR]],
  boxes: [['E', 0, 13.6, 17.3, 17.85, -0.2, 0.06, SALMON], ['L', 0, 22, 17.3, 17.85, -0.2, 0.06, SALMON], ...range(4).map((k) => ['E', 6.8, 11.5, SG + k * SF + 0.78, SG + k * SF + 0.9, 0, 0.14, 0xa58c7b])],
  hedges: [['E', 4, 13.6, 3, 1.9], ['E', 0, 1, 3, 1.9]],
  street: [['palm', 'E', 1.2, 4, 0.6]],
  boards: [...range(4).map((k) => ['E', 6.9, 11.4, SG + k * SF + 0.92, SG + k * SF + 2.55, 0.05, 'triple', 0.1]), ['E', 6.9, 11.4, 1.4, 2.9, 0.05, 'triple', 0.1]],
  pictures: { triple: [420, 150, (g, w, h) => { ground(g, w, h, '#5a3a30'); (g.fillStyle = '#5c4038'), g.fillRect(6, 6, w * 0.2, h - 12), g.fillRect(w * 0.8 - 6, 6, w * 0.2, h - 12); (g.fillStyle = '#48302a'); for (let y = 12; y < h - 8; y += 6) g.fillRect(6, y, w * 0.2, 2), g.fillRect(w * 0.8 - 6, y, w * 0.2, 2); for (const k of [0, 1]) (g.fillStyle = '#e2ddd2'), g.fillRect(w * (0.22 + k * 0.29), 6, w * 0.27, h - 12), (g.fillStyle = k ? '#a7a9a8' : '#4f5a63'), g.fillRect(w * (0.22 + k * 0.29) + 7, 13, w * 0.27 - 14, h - 26); }] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '20_29': { 15838: capitolHouse, 15837: flats }, '19_29': { 7842: marble, 7834: salmon } };
