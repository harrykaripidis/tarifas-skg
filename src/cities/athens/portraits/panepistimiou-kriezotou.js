// Πανεπιστημίου with Κριεζώτου, measured on panoramas of 2021 and 2022 (Mapillary 1732825123748500, 317448713669793, 484556736411765, 121429393773832, 986461918974461, 495303968934352,
// 1242386769660086, 1256684945081740, 1109049489972515, 615559236915633, and for trees and kerbs 734461817797618, 539175777702751, 137782418600596, 403178028435326, 319523146796177, 679505419850772). The hotel on the third corner stands in vas-sofias-panepistimiou.js, the long white one across is a model of its own.
import { BIG, CLOTHES, DOOR, OFFICE, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [96, -154], FRENCH = 3, SHUTTER = 14;
const row = (n, f) => Array.from({ length: n }, (_, k) => f(k));
const long = (ring, i) => { const a = ring[i], b = ring[(i + 1) % ring.length]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
const blind = (ring, ...walls) => Object.fromEntries(walls.map((i) => [i, [[long(ring, i), 'blind']]]));

// --- the old mansion with the quoins, a portal in the middle of its front and a jeweller at either end
const SAND = 0xa99d88, STONE = 0x9c9180, TRIM = 0xc2bcae, IRON = 0x25272b, INK = 0x1d1c1e;
const ring1 = [[10.5, -54.4, 2], [19.4, -41, 2], [15.5, -38.5, 2], [18.5, -33.9, 2], [29.2, -40.9, 0], [37.5, -28.3, 1], [13, -12.3, 1], [-7.2, -42.8, 1]];
const LONG = { P: 36.58, K: 29.26, V: 21.16 };
// what stands along each front: ends with a pair of windows, middles with a row of three
const ENDS = { P: [[0, 6.4], [30.18, 36.58]], K: [[0, 6.6], [16.1, 23]], V: [[14.7, 21.16]] }, MIDDLES = { P: [[6.4, 14.5], [22.08, 30.18]], K: [[6.6, 16.1]], V: [[6.4, 14.7]] }, LAST = { P: [], K: [[23, 29.26]], V: [[0, 6.4]] };
const over = (of, f) => Object.entries(of).flatMap(([s, l]) => l.flatMap(([a, z]) => f(s, a, z, (a + z) / 2)));
const PAIRS = { P: ENDS.P, K: [...ENDS.K, ...LAST.K], V: [...ENDS.V, ...LAST.V] };
/** A window whose glass and frame fill the place; the picture of the shader has plaster round them. */
const glass = (f, u, w, y0, y1, storey) => { const W = w / 0.711, h = (y1 - y0) / 0.805; return [f, u - W / 2, u + W / 2, y0 - 0.016 * h, y0 + 0.984 * h, 0.03, FRENCH, 0, 1, storey]; };
const quoins = (f, a, w, left) => row(17, (k) => { const y = k < 9 ? 0.75 + k * 0.55 : 6.15 + (k - 9) * 0.55, l = k % 2 ? w * 0.68 : w; return [f, left ? a : a + w - l, left ? a + l : a + w, y, y + 0.44, 0, 0.13, STONE]; });
const pilaster = (f, u, w, y0, y1) => [[f, u - w / 2, u + w / 2, y0, y1, 0, 0.16, TRIM], [f, u - w / 2 - 0.08, u + w / 2 + 0.08, y1 - 0.32, y1, 0, 0.24, TRIM]];
const gables = over(PAIRS, (s, a, z, c) => [[s, c]]);
const bracket = (f, u, y, o) => [f, u, u + 0.28, y - 0.75, y, 0, o, 0x8c8272];
const stripes = (g, w, h) => { ground(g, w, h, '#232225'); for (let x = 0; x < w; x += 7) (g.fillStyle = '#3d3a3e'), g.fillRect(x, 0, 2.5, h); };
const sign = (w, h, text, face, size, col = '#f1efea') => [w, h, (g) => { stripes(g, w, h), says(g, text, w / 2, h * 0.53, w * 0.9, face, size, col); }];
const mansion = {
  name: 'panepistimiou-kriezotou mansion', at: AT, seed: 24070, levels: 4, gf: 5.6, fh: 4.3, back: 0, first: 9, style: 5, paint: SAND, ring: ring1,
  frames: { P: { wall: 6 }, K: { wall: 5 }, V: { wall: 7 }, ...Object.fromEntries(gables.map(([s, c], k) => [`g${k}`, { wall: { P: 6, K: 5, V: 7 }[s], from: [c, 0], to: [c, 0.42] }])) },
  storeys: blind(ring1, 5, 6, 7), plain: ['P', 'K', 'V'].map((f) => [f, 0, null, -0.8, 5.6, 0, SAND]),
  panes: [
    ...over(PAIRS, (s, a, z, c) => [-0.72, 0.72].flatMap((d) => [glass(s, c + d, 0.9, 6.5, 9.1, 1), glass(s, c + d, 0.9, 11.6, 13.9, 2)])),
    ...over(MIDDLES, (s, a, z, c) => [-2.7, 0, 2.7].flatMap((d) => [glass(s, c + d, 1.1, 6.2, 8.9, 1), glass(s, c + d, 1.1, 11.2, 13.9, 2)])),
    ['P', 1.35, 5.9, 0.15, 3, 0.05, BIG, SMALL], ['P', 7.3, 13.6, 0.15, 3.1, 0.05, BIG, OFFICE, 2], ['P', 22.9, 25.9, 0.15, 2.9, 0.05, BIG, CLOTHES], ['P', 26.6, 29.5, 0.05, 2.9, 0.05, SHUTTER], ['P', 31, 34.9, 0.4, 2.9, 0.05, BIG, SMALL],
    ['K', 1.7, 5, 0.4, 2.9, 0.05, BIG, SMALL], ['K', 7.2, 15.3, 0.25, 2.85, 0.05, BIG, CLOTHES, 3], ['K', 18.3, 20.9, 0.1, 2.9, 0.05, BIG, CLOTHES],
    ['V', 15.6, 20, 0.2, 3, 0.05, BIG, SMALL], ['V', 7, 13.8, 0.2, 3, 0.05, BIG, CLOTHES, 2], ['V', 1.5, 5, 0.2, 3, 0.05, SHOP, SMALL], ['P', 16.65, 19.95, 0.05, 2.9, 0.06, DOOR, 0, 1],
  ],
  boxes: [
    ...Object.entries(LONG).flatMap(([s, l]) => [[s, 0, l, 5.25, 5.45, 0, 0.22, TRIM], [s, 0, l, 5.45, 5.75, 0, 0.36, 0xaaa08e], [s, 0, l, 10.55, 10.75, 0, 0.2, TRIM], [s, 0, l, 10.75, 11, 0, 0.34, 0xaaa08e], [s, 0, l, 14.3, 15.1, 0, 0.18, TRIM], [s, 0, l, 15.1, 15.4, 0, 0.62, 0xa89f90], [s, 0, l, 15.4, 15.65, 0, 0.8, 0xb2aa9c], [s, 0, l, 15.65, 18.2, 0, 0.05, TRIM], [s, 0, l, 18, 18.5, 0, 0.5, 0xb2aa9c], [s, 0, l, -0.7, 0.35, 0, 0.1, 0x8f8a80]]),
    ...over(ENDS, (s, a, z) => [...quoins(s, a + 0.03, 1, true), ...quoins(s, z - 1.03, 1, false), ...pilaster(s, a + 0.45, 0.7, 11, 14.3), ...pilaster(s, z - 0.45, 0.7, 11, 14.3)]),
    ...over(PAIRS, (s, a, z, c) => [-1.44, 0, 1.44].flatMap((d) => [...pilaster(s, c + d, 0.42, 6.1, 9.3), ...pilaster(s, c + d, 0.42, 11.1, 14.2)]).concat([[s, c - 1.85, c + 1.85, 9.3, 9.6, 0, 0.4, TRIM], [s, c - 1, c + 1, 16.3, 17.5, 0.05, 0.08, 0x5a554e]])),
    ...over(MIDDLES, (s, a, z, c) => [-4.02, -1.35, 1.35, 4.02].flatMap((d) => pilaster(s, c + d, 0.5, 11, 14.2)).concat([-2.7, 0, 2.7].flatMap((d) => [[s, c + d - 0.85, c + d + 0.85, 9.05, 9.3, 0, 0.3, TRIM], [s, c + d - 0.75, c + d + 0.75, 16.3, 17.5, 0.05, 0.08, 0x5a554e]]))),
    // balconies: at the ends of Πανεπιστημίου on the first floor, in the middles on the second
    ...ENDS.P.flatMap(([a, z]) => { const c = (a + z) / 2; return [['P', c - 2.15, c + 2.15, 5.75, 5.95, 0, 1.05, 0xa39987], bracket('P', c - 1.8, 5.75, 0.8), bracket('P', c + 1.5, 5.75, 0.8)]; }),
    ...over(MIDDLES, (s, a, z, c) => [[s, c - 4, c + 4, 10.85, 11.1, 0, 1.15, 0xa39987], ...[-3.7, -1.5, 1.2, 3.4].map((d) => bracket(s, c + d, 10.85, 0.9))]),
    ...[[14.6, 15.5], [21.1, 22]].flatMap(([a, z]) => [['P', a, z, -0.7, 5.3, 0, 0.55, STONE]]), ...[15.9, 20.7].flatMap((u) => [['P', u - 0.34, u + 0.34, 0.9, 4.4, 0.5, 1, 0xb9b09f], ['P', u - 0.25, u + 0.25, 0.9, 4.4, 0.41, 1.09, 0xa99f8d], ['P', u - 0.5, u + 0.5, -0.7, 0.9, 0.2, 1.25, 0x9d9484], ['P', u - 0.46, u + 0.46, 4.4, 4.75, 0.29, 1.21, 0xb9b09f]]),
    ['P', 14.9, 21.7, 4.75, 5.6, 0, 1.4, 0xaba18f], ['P', 14.7, 21.9, 5.6, 5.9, 0, 1.75, 0x9c9281], ['P', 16.35, 16.65, -0.2, 4.3, 0, 0.3, 0xb3aea4], ['P', 19.95, 20.25, -0.2, 4.3, 0, 0.3, 0xb3aea4],
    ...[-1.35, 1.35].flatMap((d) => pilaster('P', 18.29 + d, 0.6, 11, 14.2)), ['P', 16.9, 19.7, 9.2, 9.5, 0, 0.35, TRIM],
    ['P', 0.95, 6.1, 3.25, 3.6, 0, 1.6, 0x3a3335], ['P', 0.95, 6.1, 3.6, 4.65, 0, 0.25, INK], ['P', 7, 13.9, 3.5, 4.75, 0, 0.3, 0x262527], ['P', 22.6, 29.8, 3.65, 4.75, 0, 0.3, INK], ['P', 30.9, 35, 3.6, 4.6, 0, 0.25, INK],
    ['K', 1.5, 5.2, 3.6, 4.5, 0, 0.25, INK], ['K', 6.95, 15.6, 3, 4.05, 0, 0.25, 0x151416], ['K', 18.2, 21, 3.1, 4.2, 0, 0.25, 0x151416], ['K', 23.5, 28.1, 3.2, 4.1, 0, 0.25, 0x7a1822], ['K', 17.9, 21.3, 4.3, 4.9, 0, 1.1, 0xb3a994], ['K', 23.3, 29.1, 4.3, 4.9, 0, 1.1, 0xb3a994], ['K', 28.75, 28.87, 2.1, 3.5, 0.15, 0.85, 0x8c1c28], ...[17.6, 21.6].map((u) => ['K', u, u + 0.5, 1.3, 2, 0, 0.06, 0x2c4a2a]), ['V', 15.3, 20.2, 3.4, 4.5, 0, 0.25, INK], ['V', 6.8, 14, 3.3, 4.3, 0, 0.25, INK],
    ...[9.85, 12.5].map((u) => ['K', u, u + 0.42, 0, 3, 0.05, 0.12, 0x2a2725]),
  ],
  cloths: [['P', 7, 13.9, 3.5, 1, 0.35, 0x8e8780], ['P', 22.6, 26.2, 3.65, 1.2, 0.5, 0xb9ab95], ['P', 26.2, 29.8, 3.65, 1.2, 0.5, 0xb02a2c], ['P', 30.8, 35.1, 3.6, 1.2, 0.45, 0xb3aa9b], ['K', 1.4, 5.3, 3.6, 1.1, 0.4, 0xb3aa9b]],
  rails: [['K', -2.4, -0.4, -0.1, 0.95, 3, 'bars', IRON], ['K', 0.6, 2.6, -0.1, 0.95, 3, 'bars', IRON], ...ENDS.P.map(([a, z]) => ['P', (a + z) / 2 - 2.1, (a + z) / 2 + 2.1, 5.95, 1, 1, 'ornate', IRON]), ...over(MIDDLES, (s, a, z, c) => [[s, c - 3.95, c + 3.95, 11.1, 1, 1.1, 'ornate', IRON]]), ['P', 14.8, 21.8, 5.9, 1, 1.65, 'ornate', IRON]],
  sweeps: gables.map((_, k) => ({ path: [[`g${k}`, 0], [`g${k}`, 0.42]], col: TRIM, profile: [[1.95, 9.6], [0, 10.4], [-1.95, 9.6]] })),
  boards: [
    ['P', 1, 6.05, 3.65, 4.6, 0.27, 'lalaounis', 0.35], ['P', 7.05, 13.85, 3.6, 4.65, 0.32, 'iqos', 0.35], ['P', 22.7, 26.1, 3.75, 4.65, 0.32, 'falconeri', 0.35], ['P', 26.3, 29.7, 3.75, 4.65, 0.32, 'tissot', 0.35], ['P', 30.95, 34.95, 3.65, 4.55, 0.27, 'mastiha', 0.35], ['K', 1.55, 5.15, 3.65, 4.45, 0.27, 'mastiha', 0.35],
    ['K', 7.1, 15.5, 3.05, 4, 0.27, 'strongylos', 0.35], ['K', 18.3, 20.9, 3.2, 4.1, 0.27, 'drizos', 0.35], ['K', 23.6, 28, 3.25, 4.05, 0.27, 'cellier', 0.35], ['K', 23.5, 28.1, 0, 3.2, 0.05, 'cellar', 0.3], ['P', 16.65, 19.95, 2.9, 4.55, 0.06, 'fan', 0.15],
  ],
  pictures: {
    lalaounis: [560, 104, (g, w, h) => { stripes(g, w, h), says(g, 'ilias', 62, 58, 84, 'round', 46, '#f1efea'), says(g, 'LALAoUNIS', 330, 53, 420, 'plain', 72, '#f1efea'); }],
    iqos: sign(560, 88, 'IQOS', 'round', 78), falconeri: sign(350, 92, 'FALCONERI', 'thin', 56), mastiha: sign(410, 92, 'mastihashop', 'round', 58),
    tissot: [350, 92, (g, w, h) => { stripes(g, w, h); (g.fillStyle = '#d3222a'), g.fillRect(88, 28, 36, 36), (g.fillStyle = '#fff'), g.fillRect(102, 33, 8, 26), g.fillRect(93, 42, 26, 8); says(g, 'T', 62, 48, 50, 'plain', 60, '#f4f3f0'), says(g, 'TISSOT', 228, 48, 196, 'plain', 60, '#f4f3f0'); }],
    strongylos: plate(690, 80, '#151416', [['ΣΤΡΟΓΓΥΛΟΣ', 0.54, 'didot', 66, '#f1efea']]), drizos: plate(330, 88, '#151416', [['DRIZOS', 0.54, 'plain', 58, '#f1efea']]),
    cellier: [480, 88, (g, w, h) => { ground(g, w, h, '#8c1c28'); g.strokeStyle = '#c9a552', g.lineWidth = 2, g.strokeRect(5, 5, w - 10, h - 10), says(g, 'Cellier', w * 0.48, h * 0.53, 220, 'brush', 66, '#e3bf62'); }],
    cellar: [368, 256, (g, w, h) => {
      ground(g, w, h, '#5d4a42'); g.strokeStyle = 'rgba(190,160,140,.3)', g.lineWidth = 1; for (let y = 0; y < h; y += 7) g.beginPath(), g.moveTo(0, y), g.lineTo(w, y), g.stroke();
      const hole = (e) => { g.beginPath(), g.moveTo(24 - e, h), g.lineTo(24 - e, 86), g.quadraticCurveTo(w / 2, 4 - 2 * e, w - 24 + e, 86), g.lineTo(w - 24 + e, h), g.closePath(); };
      hole(9), (g.fillStyle = '#7a4a38'), g.fill(), hole(0), (g.fillStyle = '#2b1d15'), g.fill(); g.save(), g.clip();
      (g.fillStyle = '#c98a3c'); for (const [x, y, l] of [[44, 128, 58], [58, 150, 40], [286, 134, 44], [292, 168, 40]]) g.fillRect(x, y, l, 9);
      (g.fillStyle = '#a8702c'); for (const x of [30, 118, 184, 250, 334]) g.fillRect(x, 40, 10, h); g.fillRect(24, 100, w - 48, 8), (g.fillStyle = '#d99a48'), g.fillRect(200, 190, 46, h);
      g.restore();
    }],
    fan: [200, 100, (g, w, h) => { ground(g, w, h, '#a89f90'); (g.fillStyle = '#2b3432'), g.beginPath(), g.ellipse(100, 100, 94, 90, 0, Math.PI, 0), g.fill(); g.strokeStyle = '#8f948f', g.lineWidth = 4; for (const x of [52, 100, 148]) g.beginPath(), g.moveTo(x, 100), g.lineTo(x, 14), g.stroke(); g.beginPath(), g.moveTo(6, 98), g.lineTo(194, 98), g.moveTo(16, 56), g.lineTo(184, 56), g.stroke(); }],
  },
  street: [
    ['clear', 'P', 19, 9.5, 2, 'tree'], ['clear', 'P', 28.7, 9.5, 2, 'tree'],
    ...[3.7, 14.7, 24.6, 29.5].map((u) => ['plane', 'P', u, 9.5, 1.1]), ['kiosk', 'P', 20, 8, 2.8], ['bollard', 'K', -3.2, 3],
  ],
  glows: [['P', 3.6, 1.4, 3.2, 2.4, 2, 1.4], ['P', 10.4, 1.4, 3.4, 2.2, 2, 1.6], ['P', 33, 1.4, 3, 2.4, 2, 1.4], ['K', 3.4, 1.4, 3, 2.4, 2, 1.4], ['K', 11.2, 1.4, 3.4, 2.5, 2, 1.3]],
};

// --- the white block of the theatres and the cinema, with Gucci at the corner: arches, tall windows with red shutters, a pergola of concrete on the roof
const WHITE = 0xd9d6cf, RED = '#94303a', ROCK = 0x99948b, BANDS = 0x87827a, SIGN = 0x1c1a19;
const ring2 = [[-34.4, -25.3, 1], [-14.9, 3.6, 1], [-16.2, 13, 0], [-39.5, 9.5, 0], [-53.6, -13.2, 1]], SPAN = { P: 34.86, E: 9.49, V: 22.69 };
const BAYS = { P: row(8, (k) => [0.55 + k * 4.28, 3.95 + k * 4.28]).map(([a, z]) => [a, Math.min(z, 34.3)]), E: [[0.7, 4.3], [5.15, 8.75]], V: row(5, (k) => [0.9 + k * 4.35, 4.3 + k * 4.35]) };
const inBays = (f) => Object.entries(BAYS).flatMap(([s, l]) => l.flatMap(([a, z], k) => f(s, a, z, k)));
const PIERS = { P: row(9, (k) => Math.max(0.28, Math.min(34.58, 0.11 + k * 4.28))), E: [0.35, 4.72, 9.12], V: row(6, (k) => Math.max(0.45, Math.min(22.2, 0.42 + k * 4.35))) };
const inPiers = (f) => Object.entries(PIERS).flatMap(([s, l]) => l.flatMap((u, k) => f(s, Math.max(0, u - 0.44), Math.min(SPAN[s], u + 0.44), k)));
const theatres = {
  name: 'panepistimiou-kriezotou theatres', at: AT, seed: 19629, levels: 4, gf: 5, fh: 4.1, back: 0, first: 9, style: 5, paint: WHITE, ring: ring2,
  frames: { P: { wall: 0 }, E: { wall: 1 }, V: { wall: 4 } }, storeys: blind(ring2, 0, 1, 4),
  plain: ['P', 'E', 'V'].map((f) => [f, 0, null, -0.8, 5, 0, ROCK]),
  panes: [
    ['P', 13.6, 16.9, -0.1, 3, 0.05, DOOR, 0, 2], ['P', 16.9, 20.7, -0.1, 3, 0.05, DOOR, 0, 2], ['P', 22.1, 25.3, 0.35, 3.1, 0.05, BIG, SMALL], ['P', 9.2, 12.4, 0.35, 3.1, 0.05, BIG, SMALL], ['P', 26.4, 29.6, 0.1, 3.3, 0.05, SHUTTER], ['P', 30.7, 33.9, 0.1, 3.3, 0.05, BIG, CLOTHES],
    ...BAYS.V.map(([a, z]) => ['V', a, z, 0.1, 3.3, 0.05, BIG, CLOTHES]),
    ...[['E', 0.7, 4.3], ['E', 5.15, 8.75], ['P', 0.55, 3.95], ['P', 4.83, 8.23]].map(([s, a, z]) => [s, a + 0.35, z - 0.35, 0.3, 3.3, 0.05, BIG, CLOTHES]),
  ],
  boxes: [
    ['P', 1.5, 12.5, -0.7, 0.55, 7.9, 8.15, 0xcfcac0], ['P', 22.5, 30, -0.7, 0.55, 7.9, 8.15, 0xcfcac0], ['E', 3.6, 8.2, -0.7, 0.55, 5.5, 5.75, 0xcfcac0],
    ...inPiers((s, a, z) => [[s, a, z, 5, 15.2, 0, 0.3, WHITE], [s, a - 0.02, z + 0.02, 14.75, 15.1, 0, 0.36, 0xc5c1b9], [s, a, z, 17.2, 19.2, -0.9, 0.1, WHITE], ...row(5, (k) => [s, a, z, 0.55 + k * 0.72, 0.8 + k * 0.72, 0, 0.1, BANDS])]),
    ...inBays((s, a, z) => [[s, a - 0.05, z + 0.05, 9, 9.3, 0, 0.2, WHITE], [s, a - 0.05, z + 0.05, 14.95, 15.15, 0, 0.2, WHITE], ...[1, 2].map((k) => [s, a + (k * (z - a)) / 3 - 0.14, a + (k * (z - a)) / 3 + 0.14, 9.3, 14.95, 0, 0.17, WHITE])]),
    ...Object.entries(SPAN).flatMap(([s, l]) => [[s, 0, l, 16.75, 17.05, 0, 0.32, 0xc9c5bd], [s, 0, l, 17.05, 17.3, 0, 0.12, WHITE]]),
    ...[['E', 0.7, 4.3], ['E', 5.15, 8.75], ['P', 0.55, 3.95], ['P', 4.83, 8.23]].flatMap(([s, a, z]) => [[s, a, z, 3.35, 4.15, 0, 0.16, SIGN]]), ['P', 9.11, 12.5, 3.35, 4, 0, 0.14, 0x4c4540], ['P', 21.95, 25.4, 3.35, 4, 0, 0.14, 0x3a2620], ['P', 26.23, 34.2, 3.45, 4, 0, 0.12, 0x5b5854],
    ['P', 13.3, 20.9, 3, 4.3, 0, 0.3, 0x131315], ['P', 13.3, 13.9, -0.7, 3, 0, 0.3, 0x131315], ['P', 20.3, 20.9, -0.7, 3, 0, 0.3, 0x131315],
  ],
  rails: [['P', 0, SPAN.P, 5, 0.95, 2.55, 'bars', 0xb9b8b2], ['E', 0, SPAN.E, 5, 0.95, 2.55, 'bars', 0xb9b8b2], ['V', 0, SPAN.V, 5, 0.95, 2.55, 'bars', 0xb9b8b2]],
  sweeps: [
    { path: [['E', 0], ['E'], ['P', null], ['V', null]], col: 0xa9a69f, profile: [[0, 4.35], [2.7, 4.6], [2.85, 4.72], [2.85, 4.98], [0, 5.02]] },
    { path: [['E', 0], ['E'], ['P', null], ['V', null]], col: WHITE, profile: [[-1.5, 19.2], [0.55, 19.2], [0.55, 19.55], [-1.5, 19.55]] },
  ],
  boards: [
    ...inBays((s, a, z) => [[s, a, z, 5.02, 8.95, 0.04, 'arch'], [s, a, z, 9.3, 14.95, 0.04, 'reds']]),
    ...[['E', 0.7, 4.3], ['E', 5.15, 8.75], ['P', 0.55, 3.95], ['P', 4.83, 8.23]].flatMap(([s, a, z]) => [[s, a + 0.05, z - 0.05, 3.38, 4.12, 0.18, 'gucci', 0.5]]),
    ['P', 22, 25.35, 3.38, 3.97, 0.16, 'kessaris', 0.4], ['P', 13.4, 20.8, 3.1, 4.2, 0.32, 'stage', 0.15], ['P', 13.8, 19.8, 6.05, 6.85, 2.5, 'cinema'],
  ],
  pictures: {
    arch: [170, 196, (g, w, h) => {
      ground(g, w, h, '#d9d6cf'); const top = 16; g.beginPath(), g.moveTo(4, h), g.lineTo(4, 62), g.quadraticCurveTo(w / 2, top - 22, w - 4, 62), g.lineTo(w - 4, h), (g.fillStyle = '#6d2730'), g.fill();
      g.save(), g.clip(), (g.fillStyle = 'rgba(20,12,12,.45)'), g.fillRect(0, 0, w, 58), (g.fillStyle = '#c9c8c3'), g.fillRect(36, 66, w - 72, h - 66), (g.fillStyle = '#7d8486'); for (const x of [44, 74, 104]) g.fillRect(x, 74, 23, h - 80); g.restore();
    }],
    reds: [170, 282, (g, w, h) => { ground(g, w, h, '#d9d6cf'); for (const x of [8, 64, 121]) { (g.fillStyle = RED), g.fillRect(x, 4, 42, 178), g.fillRect(x, 212, 42, 46); (g.fillStyle = 'rgba(40,8,14,.4)'); for (let y = 6; y < 182; y += 6) g.fillRect(x, y, 42, 2); for (let y = 214; y < 256; y += 6) g.fillRect(x, y, 42, 2); (g.fillStyle = 'rgba(20,10,10,.45)'), g.fillRect(x, 4, 42, 9); } }],
    gucci: plate(350, 76, '#1c1a19', [['G U C C I', 0.54, 'didot', 52, '#cdb98a']]),
    kessaris: plate(330, 58, '#3a2620', [['KESSARIS', 0.54, 'didot', 42, '#e3c06a']]),
    // where the poster of the play hangs: nothing of what is on
    stage: [560, 84, (g, w, h) => { ground(g, w, h, '#131315'); const f = g.createRadialGradient(w * 0.2, h, 4, w * 0.2, h, 120); f.addColorStop(0, '#6b7078'), f.addColorStop(1, '#131315'), (g.fillStyle = f), g.fillRect(0, 0, w * 0.5, h); says(g, 'ΘΕΑΤΡΟ', w * 0.66, h * 0.53, 260, 'didot', 52, '#ecebe6'); }],
    cinema: plate(500, 66, '#8c8984', [['ΒΡΕΤΑΝΙΑ', 0.54, 'slab', 58, '#26262a']]),
  },
  // The panoramas place the fronts about 4 m too near the road: the rows stand where two of them cross, less that.
  street: [
    ['clear', 'P', 5.9, 7.8, 2.5, 'tree'],
    ...[3.3, 7.8, 14.1, 26.7].map((u) => ['palm', 'P', u, 7.3, 0.95]), ['palm', 'E', 0.4, 5, 0.95], ['palm', 'E', 6.4, 5, 0.95],
    ['orange', 'P', 23.4, 6.6, 1.7], ['orange', 'P', 31, 6.6, 1.7], ['orange', 'E', 3.2, 4.6, 1.8],
  ],
  hedges: [['P', 1.5, 12.5, 7.4, 0.9], ['P', 22.5, 30, 7.4, 0.9], ['E', 3.6, 8.2, 5, 0.9]],
  glows: [['P', 2.2, 1.4, 3, 1.8, 1.7, 1.5], ['P', 17, 1.4, 3.2, 2, 1.8, 1.5], ['P', 23.7, 1.4, 3, 2.5, 1.9, 1.1], ['E', 4.7, 1.4, 3.2, 1.8, 1.7, 1.5]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_26': { 24070: mansion, 19629: theatres } };
