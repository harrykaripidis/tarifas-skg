// Δημητρίου Σούτσου with Ιωάννου Αθανασιάδου, measured on panoramas of 2022 (Mapillary 1230995564334387, 553539569890689, 628605395144838, 384072023848816, 144975198042766, 351355250293546,
// 1046280382764454, 367641735301177, 112622634885364). The banners of a house to let are left out.
import { BAKERY, BIG, CAFE, CLOTHES, DOOR, MARKET, OFFICE, PHARMACY, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [1988, -1202], FRENCH = 3, BAND = 6, CURTAIN = 12, SHUTTER = 14; // four more layers of the wall shader: balcony doors, a band of office windows, a front of glass, a shutter that is down
const range = (n) => Array.from({ length: n }, (_, k) => k);
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const ribs = (g, w, h, back, line, step) => { ground(g, w, h, back); for (let x = step / 2; x < w; x += step) (g.fillStyle = line), g.fillRect(x, 0, 2, h); };

const CONCRETE = 0xb5a695, WORN = 0xa39483, IRONGREY = 0x484d52, GF = 5.9, FH = 3.05, UP = range(4).map((k) => GF + FH * k);
/** A band of windows, and the frames round and in it. */
const strip = (f, a, z, y, n) => [[f, a, z, y + 0.95, y + 1.03, 0, 0.1, 0x25282b], [f, a, z, y + 2.42, y + 2.5, 0, 0.1, 0x25282b], ...range(n + 1).map((k) => { const u = a + (k * (z - a - 0.09)) / n; return [f, u, u + 0.09, y + 0.95, y + 2.5, 0, 0.1, 0x25282b]; })];
const STRIPS = [['E2', 1, 7.9, 5], ['E1', 7, 9.8, 3], ['C', 0.3, 5, 4], ['S', 0.7, 5.4, 4], ['W', 0.6, 5.3, 4], ['W', 6, 11.2, 4], ['W', 16.1, 21.4, 4]];
function trois(g, w, h, x, mid, fans) {
  ribs(g, w, h, '#1f2427', '#111416', 20);
  for (const y of fans ? [0.24, 0.62] : []) { (g.fillStyle = '#2c2f32'), g.beginPath(), g.arc(x - 165, h * y, 25, 0, 7), g.fill(); g.strokeStyle = '#7b8186', g.lineWidth = 2; for (let k = 0; k < 6; k++) g.beginPath(), g.moveTo(x - 165, h * y), g.lineTo(x - 165 + 24 * Math.cos(k * 1.047), h * y + 24 * Math.sin(k * 1.047)), g.stroke(); }
  says(g, 'TROIS*ELS', x + 2, h * mid + 3, 215, 'slab', 50, '#23292c'), says(g, 'TROIS*ELS', x, h * mid, 215, 'slab', 50, '#04664f');
  for (const s of [-1, 1]) (g.fillStyle = '#04664f'), g.beginPath(), g.ellipse(x + s * 122, h * mid, 5, 10, 0, 0, 7), g.fill();
}
/** The large pictures at four fifths, or those of this corner together would take more of the canvas than one corner may. */
const less = ([w, h, draw]) => [Math.round(w * 0.8), Math.round(h * 0.8), (g) => { g.save(), g.scale(0.8, 0.8), draw(g, w, h), g.restore(); }];
/** The long glass counters of the pastry shop, and its fridge at the back. */
function counters(g, w, h) {
  const r = dice(17); ground(g, w, h, '#1c1815'), (g.fillStyle = '#4c3525'), g.fillRect(w * 0.4, h * 0.16, w * 0.14, h * 0.74), (g.fillStyle = '#c9ced0'), g.fillRect(w * 0.3, h * 0.14, w * 0.09, h * 0.5);
  for (let y = 0; y < 5; y++) for (let k = 0; k < 7; k++) (g.fillStyle = ['#a8432f', '#4f7d4a', '#d8b04a', '#5f86a8'][Math.floor(4 * r())]), g.fillRect(w * 0.305 + k * w * 0.012, h * (0.17 + y * 0.09), w * 0.009, h * 0.06);
  for (const [a, z] of [[0, 0.28], [0.56, 1]]) {
    (g.fillStyle = '#5c3a22'), g.fillRect(w * a, h * 0.74, w * (z - a), h * 0.26), (g.fillStyle = '#5d6663'), g.fillRect(w * a, h * 0.4, w * (z - a), h * 0.34);
    for (const y of [0.5, 0.61, 0.72]) { (g.fillStyle = '#8f9c98'), g.fillRect(w * a, h * y, w * (z - a), 2); for (let x = w * a + 6; x < w * z - 8; x += 13) (g.fillStyle = ['#d9a24e', '#7a4526', '#ead8ae', '#b8412e', '#f3ead4'][Math.floor(5 * r())]), g.beginPath(), g.ellipse(x, h * y - 3, 5.5, 4 + 3 * r(), 0, Math.PI, 0), g.fill(); }
    (g.fillStyle = '#ffe9b8'), g.fillRect(w * a, h * 0.38, w * (z - a), 4);
  }
  (g.fillStyle = '#101112'); for (const x of [0, 0.27, 0.56, 0.78, 0.99]) g.fillRect(w * x, 0, 5, h);
}
const cross = (g, x, y, r) => { (g.fillStyle = '#2fd05a'), g.fillRect(x - r * 0.36, y - r, r * 0.72, r * 2), g.fillRect(x - r, y - r * 0.36, r * 2, r * 0.72); (g.strokeStyle = '#eafbe9'), (g.lineWidth = 3), g.beginPath(), g.moveTo(x, y + r * 0.7), g.lineTo(x, y - r * 0.1), g.stroke(), g.beginPath(), g.moveTo(x - 10, y - r * 0.15), g.quadraticCurveTo(x, y + r * 0.25, x + 10, y - r * 0.15), g.stroke(), g.beginPath(), g.moveTo(x + 6, y + r * 0.55), g.bezierCurveTo(x - 20, y + r * 0.3, x + 20, y, x - 4, y - r * 0.55), g.stroke(); };
const block = {
  name: 'soutsou-athanasiadou block', at: AT, seed: 7095, levels: 5, gf: GF, fh: FH, back: 0, first: 9, style: 5, paint: CONCRETE,
  ring: [[-17.8, -9.7, 0], [-5.7, -2.2, 1], [-8.2, 7.6, 1], [-11.6, 17, 1], [-17.1, 16.8, 1], [-29.9, 9, 1]],
  frames: { E1: { wall: 1 }, E2: { wall: 2 }, C: { wall: 3 }, S: { wall: 4 }, W: { wall: 5 } },
  storeys: { 1: [[6.5, 'blind', { tint: WORN }], [10.11, 'blind']], 2: [[10, 'blind']], 3: [[5.5, 'blind']], 4: [[5.8, 'blind'], [13.2, 'blind', { tint: WORN }], [14.99, 'blind']], 5: [[22.27, 'blind', { tint: 0xc7b6a2 }]] },
  plain: [['E1', 0, null, -0.8, GF, 0, 0x5d6362], ['E2', 0, null, -0.8, GF, 0, 0x4e5458], ['C', 0, null, -0.8, GF, 0, 0x4e5458], ['S', 0, null, -0.8, GF, 0, WORN], ['W', 0, null, -0.8, GF, 0, 0xb9a793]],
  panes: [
    ...UP.flatMap((y, i) => [...STRIPS.map(([f, a, z, n]) => [f, a, z, y + 0.98, y + 2.46, 0.04, BAND, 0, n, i + 1]), ['E1', 0.4, 6.1, y, y + 2.7, 0.04, FRENCH, 0, 2, i + 1], ['S', 6.6, 12.8, y, y + 2.7, 0.04, FRENCH, 0, 2, i + 1]]),
    ['E1', 0.85, 5.6, 0, 2.75, 0.05, BIG, PHARMACY, 2], ['S', 0.4, 6.2, 0.1, 2.9, 0.04, BIG, CAFE, 2], ['S', 0.4, 6, 3.85, 5.6, 0.04, BIG, OFFICE, 3], ['S', 6.8, 13, 3.85, 5.6, 0.04, BIG, OFFICE, 2],
    ['C', 0.4, 5.1, 0, 2.6, 0.04, BIG, CAFE, 2], ['W', 6.1, 11, 0, 3, 0.04, BIG, CLOTHES, 2], ['W', 16.2, 21.4, 0.5, 2.9, 0.04, BIG, CAFE, 2], ['W', 0.7, 5.3, 0.4, 3, 0.04, BIG, CAFE, 2], ['W', 13, 13.5, 6.6, 17.2, 0.05, SHOP, 0, 1, 2],
  ],
  boxes: [
    ...UP.flatMap((y) => STRIPS.flatMap(([f, a, z, n]) => strip(f, a, z, y, n))),
    // parapets of raw concrete, as high as a man's chest
    ...range(5).flatMap((k) => [['E1', 0.05, 6.4, GF - 0.35 + FH * k, GF + 0.95 + FH * k, 0, 1.5, k % 2 ? 0xa89988 : 0xb1a291], ['S', 6, 13.2, GF - 0.35 + FH * k, GF + 0.95 + FH * k, 0, 1.5, k % 2 ? 0xb1a291 : 0xa79887]]),
    ['E2', 8.7, 8.95, GF, 18.1, 0, 0.2, WORN], ...[5.5, 11.35, 15.7].map((u) => ['W', u, u + 0.2, GF, 18.1, 0, 0.18, 0xb3a28e]), ['W', 11.9, 13, GF, 17.6, 0, 0.3, 0xc7b6a2], ['W', 13.5, 14.9, GF, 17.6, 0, 0.3, 0xc7b6a2],
    // the grey cases over the pastry shop, the pharmacy and the bar next door
    ['E2', 0, 9.6, 3, 5.85, 0, 0.62, IRONGREY], ['C', 0, 5.5, 3, 5.85, 0, 0.62, IRONGREY], ['E1', 0, 6.5, 2.95, 5.75, 0, 0.42, 0x6a706e], ['E1', 6.6, 10.1, 3, 5.2, 0, 0.35, 0xd9dad6],
    ['E2', 0.05, 0.85, -0.7, 3, 0, 0.12, 0xb9aa8c], ['E2', 8.6, 9.9, -0.7, 3, 0, 0.12, 0x4a4240], ['E1', 0, 0.75, -0.7, 2.95, 0, 0.16, 0x656b69], ['E1', 5.7, 6.5, -0.7, 2.95, 0, 0.16, 0x656b69], ['E1', 9.75, 10.1, -0.7, 3, 0, 0.12, 0xb0b1ad],
    ['E1', 6.35, 6.5, 4.2, 5.6, 0.45, 1.35, 0x3d5a50],
    // white edge along the front on Αθανασιάδου, the hairdresser's board on it
    ['S', 0, 13.3, 3.05, 3.6, 0, 0.55, 0xe2dfd8], ['S', 8.2, 12, 3.2, 4.15, 0.55, 0.75, 0x3c3e42], ['S', 6.25, 6.7, -0.7, 3.05, 0, 0.3, 0x8d8272], ['S', 12.8, 13.4, -0.7, 5.6, 0, 0.3, 0xa89a86], ...[[1.2, 4.2], [6.9, 4], [12.1, 3.75], [4.6, 4.2]].map(([u, y]) => ['S', u, u + 0.8, y, y + 0.6, 0.05, 0.4, 0xdedcd4]),
    // the terrace under the awning, closed with panes
    ...[0.1, 1.9, 3.7, 5.4].flatMap((u) => [['C', u, u + 0.08, -0.7, 2.5, 3.6, 3.68, 0x2b2d30]]), ['C', 0.1, 5.48, 0.75, 0.82, 3.6, 3.68, 0x2b2d30], ['C', 0.1, 5.48, 2.42, 2.5, 3.6, 3.68, 0x2b2d30],
    ['W', 11.6, 15.7, 2.7, 3.3, 0, 0.6, 0xe5e1d8], ['W', 16, 22.2, 3, 3.35, 0, 0.6, 0xe5e1d8], ['W', 12.4, 14.7, 0, 2.6, 0, 0.1, 0x8a5a30], ['W', 13.5, 13.56, 0, 2.6, 0.1, 0.13, 0x4e321c], ...range(5).map((k) => ['W', 16.2 + k * 1.05, 17.15 + k * 1.05, 3.9, 5.5, 0, 0.06, 0xa79883]),
    ['W', 5.95, 11.2, 3.15, 4.2, 0, 0.3, 0x4e5458], ['W', 0.4, 5.6, 3.05, 3.3, 0, 2.2, 0x2c2e31], ['W', 0.4, 5.6, -0.7, 0.8, 1.9, 2, 0x55595c], ['W', 0.4, 0.55, 0, 3.05, 2, 2.15, 0x2c2e31], ['W', 5.45, 5.6, 0, 3.05, 2, 2.15, 0x2c2e31],
  ],
  cloths: [['E2', 0, 9.6, 3.05, 1.2, 0.35, 0x3e3e43, 0.62], ['C', -0.1, 5.6, 3.05, 3.7, 0.5, 0x3e3e43, 0.02], ['S', 0, 6.4, 3.05, 2.8, 0.5, 0x55555c, 0.55], ['W', 6, 11.2, 4.5, 0.7, 0.3, 0xc4502c], ['W', 16, 22.2, 3, 2.2, 0.4, 0x4a4a50, 0.05]],
  hedges: [['C', 0.2, 5.3, 4.3, 0.9], ['S', 6.6, 12.6, 3.4, 1.1], ['S', 0.4, 2.4, 3.8, 1], ['W', 10.8, 12, 1.2, 1.3], ['W', 14.9, 16, 1.2, 1.3]],
  boards: [
    ['E2', 0.02, 9.58, 3.45, 5.83, 0.64, 'trois', 0.1], ['C', 0.02, 5.48, 3.45, 5.83, 0.64, 'short', 0.1], ['E2', 0.95, 8.55, 0, 2.95, 0.06, 'counters', 0.7],
    ['E1', 0.02, 6.48, 2.97, 5.73, 0.44, 'pharmacy', 0.4], ['E1', 6.62, 10.08, 3.02, 5.18, 0.37, 'dos', 0.2], ['E1', 6.6, 9.7, 0, 2.95, 0.05, 'mesh'], ['E1', 0.9, 1.7, 0.2, 2.1, 0.08, 'poster', 0.2],
    ['S', 6.9, 12.6, 0, 2.95, 0.05, 'salon', 0.12], ['S', 8.22, 11.98, 3.22, 4.13, 0.77, 'hair', 0.3], ...range(8).map((k) => ['S', 0.2 + k * 0.8, 0.6 + k * 0.8, 2.36, 2.53, 3.37, 'stripe']), ['W', 6.2, 11, 3.2, 4.15, 0.32, 'shirts', 0.3], ['W', 19.7, 21.9, 3.42, 4.15, 0.62, 'coffee', 0.3], ['W', 2.4, 4.6, -0.1, 0.72, 2.02, 'oval', 0.1],
  ],
  pictures: {
    trois: less([700, 174, (g, w, h) => trois(g, w, h, 395, 0.42, true)]), short: less([400, 174, (g, w, h) => trois(g, w, h, 215, 0.42, false)]), counters: less([560, 218, counters]),
    pharmacy: less([560, 240, (g, w, h) => { ground(g, w, h, '#4a5050'), (g.fillStyle = '#2b2e2f'), g.fillRect(24, 26, 112, 96); for (let x = 30; x < 134; x += 7) (g.fillStyle = '#54585a'), g.fillRect(x, 28, 2, 92); cross(g, 292, 76, 52), says(g, 'ΦΑΡΜΑΚΕΙΟ', 293, 186, 440, 'plain', 72, '#2b3230'), says(g, 'ΦΑΡΜΑΚΕΙΟ', 290, 183, 440, 'plain', 72, '#3fd23a'); }]),
    dos: [340, 212, (g, w, h) => { ground(g, w, h, '#dcddd9'); for (let y = 8; y < h; y += 17) (g.fillStyle = '#74787a'), g.fillRect(0, y, w, 5); says(g, 'dos puertas', w * 0.62, h * 0.74, 220, 'brush', 46, '#2a2523'); }],
    mesh: [200, 190, (g, w, h) => { ground(g, w, h, '#2a2b2b'); g.strokeStyle = '#686a68', g.lineWidth = 1.2; for (let k = -h; k < w; k += 9) g.beginPath(), g.moveTo(k, 0), g.lineTo(k + h, h), g.moveTo(k + h, 0), g.lineTo(k, h), g.stroke(); }],
    poster: [64, 150, (g, w, h) => { ground(g, w, h, '#eceae4'), (g.fillStyle = '#e08a3a'), g.fillRect(8, 50, 14, 60), (g.fillStyle = '#7a63a8'), g.fillRect(26, 40, 14, 70), (g.fillStyle = '#d0506a'), g.fillRect(44, 56, 12, 54); }],
    hair: [400, 97, (g, w, h) => { const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#54565b'), f.addColorStop(1, '#2d2f33'), (g.fillStyle = f), g.fillRect(0, 0, w, h); says(g, 'ALEXANDRA', w / 2, h * 0.42, 260, 'didot', 44, '#ddd6cb'), says(g, 'COIFFURES', w / 2, h * 0.78, 140, 'plain', 20, '#ddd6cb'); }],
    // dark glass by day: chairs and mirrors are only guessed behind it
    salon: less([400, 207, (g, w, h) => { ground(g, w, h, '#0c0d0e'); for (const x of [0.06, 0.2, 0.57, 0.71, 0.85]) (g.fillStyle = '#1d2224'), g.fillRect(w * x, h * 0.24, 34, 62), (g.fillStyle = '#2b3336'), g.fillRect(w * x + 4, h * 0.26, 9, 54), (g.fillStyle = '#0c0d0e'), g.fillRect(w * x + 4, h * 0.62, 26, 34), g.fillRect(w * x + 14, h * 0.78, 5, 26); (g.fillStyle = '#6f7f86'), g.fillRect(w * 0.36, h * 0.04, 60, 8); (g.fillStyle = '#3b3d40'); for (const x of [0, 0.34, 0.49, 0.985]) g.fillRect(w * x, 0, 6, h); g.fillRect(0, 0, w, 6), g.fillRect(0, h * 0.94, w, 13); }]),
    stripe: [16, 16, (g, w, h) => ground(g, w, h, '#8f8c92')],
    shirts: [470, 93, (g, w, h) => { ground(g, w, h, '#4e5458'), (g.fillStyle = '#c4421f'), g.beginPath(), g.ellipse(w * 0.42, h / 2, w * 0.38, h * 0.42, 0, 0, 7), g.fill(); g.strokeStyle = '#e4b9a6', g.lineWidth = 2, g.stroke(), says(g, 'eclipse', w * 0.42, h * 0.44, 250, 'thin', 58, '#4a1a12'), says(g, 'clothing', w * 0.52, h * 0.78, 90, 'thin', 17, '#f0cdbd'); (g.fillStyle = '#d8541f'), g.beginPath(), g.moveTo(400, 14), g.lineTo(444, 14), g.lineTo(464, 34), g.lineTo(450, 44), g.lineTo(444, 40), g.lineTo(444, 82), g.lineTo(400, 82), g.lineTo(400, 40), g.lineTo(394, 44), g.lineTo(380, 34), g.fill(); }],
    coffee: [230, 76, (g, w, h) => { ground(g, w, h, '#1c1c1e'), says(g, 'Coff', 58, 48, 80, 'round', 34, '#e9e7e2'), says(g, 'part', 176, 48, 80, 'round', 34, '#e9e7e2'); (g.fillStyle = '#e9e7e2'), g.beginPath(), g.arc(115, 40, 20, 0, Math.PI), g.fill(); g.strokeStyle = '#e9e7e2', g.lineWidth = 4, g.beginPath(), g.arc(134, 47, 8, -1.4, 1.6), g.stroke(), g.beginPath(), g.moveTo(108, 32), g.quadraticCurveTo(104, 20, 116, 20), g.quadraticCurveTo(126, 18, 120, 8), g.stroke(); }],
    oval: [200, 74, (g, w, h) => { ground(g, w, h, '#55595c'), (g.fillStyle = '#b3282a'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.42, h * 0.4, 0, 0, 7), g.fill(); says(g, 'eclipse', w / 2, h * 0.47, 140, 'thin', 36, '#d9c9c2'); }],
  },
  glows: [['E2', 4.5, 1.5, 3.6, 2.6, 2, 1.3], ['E1', 3.2, 1.5, 3.2, 1.8, 2.6, 1.8], ['C', 2.7, 2, 3, 2.2, 1.7, 1.1], ['S', 3.4, 1.8, 3, 2.4, 1.8, 1.1], ['W', 8.6, 1.4, 2.8, 1.8, 1.8, 1.7]],
};

const FIN = 0xcac8c2, SPANDREL = 0x756e67, PIER = 0xc3bdb1, NAVY = 0x222a4e, FLOOR = 3.05, L = range(4).map((k) => 4.2 + FLOOR * k);
const GRIDS = [['E', 0.7, 6.9, 5], ['E', 11.8, 17.9, 4], ['W', 1.2, 8.2, 5], ['W', 10, 17.4, 5]];
function helmet(g, x, y, r) {
  g.strokeStyle = '#e4e3e0', g.lineWidth = r * 0.055, g.lineJoin = 'round', g.beginPath(), g.arc(x, y, r, 0, 7), g.stroke();
  g.beginPath(), g.moveTo(x + r * 0.42, y + r * 0.1), g.quadraticCurveTo(x + r * 0.3, y - r * 0.55, x - r * 0.15, y - r * 0.5), g.quadraticCurveTo(x - r * 0.6, y - r * 0.35, x - r * 0.5, y + r * 0.55), g.lineTo(x - r * 0.1, y + r * 0.6), g.lineTo(x, y + r * 0.15), g.lineTo(x + r * 0.42, y + r * 0.1), g.lineTo(x + r * 0.5, y + r * 0.3), g.lineTo(x + r * 0.34, y + r * 0.62), g.stroke();
  for (let k = 0; k < 9; k++) { const a = Math.PI * (1.02 + k * 0.095); g.beginPath(), g.moveTo(x - r * 0.05 + r * 0.58 * Math.cos(a), y + r * 0.62 * Math.sin(a)), g.lineTo(x - r * 0.05 + r * 0.82 * Math.cos(a), y + r * 0.86 * Math.sin(a)), g.stroke(); }
}
const drops = (g, x, y, r) => ['#d8332a', '#2f7fd0', '#e8b21c', '#3aa04a', '#d8332a', '#2f7fd0', '#e8b21c'].forEach((c, k) => ((g.fillStyle = c), g.beginPath(), g.arc(x + r * [0, -0.7, 0.7, -0.4, 0.4, -0.9, 0.9][k], y + r * [-0.9, -0.3, -0.3, 0.3, 0.3, 0.9, 0.9][k], r * 0.2, 0, 7), g.fill()));
const games = {
  name: 'soutsou-athanasiadou games', at: AT, seed: 7081, levels: 5, gf: 4.2, fh: FLOOR, back: 0, first: 9, style: 5, paint: PIER,
  ring: [[-17.8, -9.7, 1], [-6.8, -24.5, 1], [-1.8, -21.9, 1], [-5.7, -2.2, 0]],
  frames: { E: { wall: 2 }, N: { wall: 1 }, W: { wall: 0 } },
  storeys: { 2: [[20.08, 'blind']], 1: [[5.64, 'blind']], 0: [[18.44, 'blind']] },
  plain: [['E', 0, 10.9, -0.8, 4.2, 0, 0x73777e], ['E', 10.9, null, -0.8, 4.2, 0, 0x94866f], ['N', 0, null, -0.8, 4.2, 0, 0xa8987f], ['W', 0, null, -0.8, 4.2, 0, 0x8d8a85]],
  panes: [
    ...L.flatMap((y, i) => GRIDS.map(([f, a, z, n]) => [f, a, z, y + 0.1, y + 1.75, 0.04, BAND, 0, n, i + 1])), ...L.map((y, i) => ['N', 3.8, 5.2, y + 0.5, y + 2.1, 0.04, SHOP, 0, 1, i + 1]),
    ['E', 7.6, 9.1, 0, 2.6, 0.04, DOOR], ['E', 14.5, 16.8, 0.7, 2.6, 0.04, SHOP, SMALL], ['W', 1.5, 8, 0.9, 2.9, 0.04, BIG, OFFICE, 2], ['W', 11, 16, 0.3, 2.9, 0.04, BIG, SMALL, 2],
  ],
  boxes: [
    ...L.flatMap((y) => GRIDS.map(([f, a, z]) => [f, a, z, y + 1.78, y + 3.05, 0, 0.1, SPANDREL])), ...GRIDS.flatMap(([f, a, z, n]) => range(n + 1).map((k) => { const u = a + (k * (z - a - 0.1)) / n; return [f, u, u + 0.1, 4.2, 16.35, 0, 0.42, FIN]; })),
    ...[[0, 0.7], [6.95, 7.55], [10.85, 11.75], [18, 20.05]].map(([a, z]) => ['E', a, z, 4.2, 16.4, 0, 0.45, PIER]), ['E', 7.55, 10.85, 4.2, 16.3, 0, 0.08, 0x4b4744], ...range(30).map((k) => ['E', 7.6 + 0.02 * (k % 2), 10.8, 4.35 + k * 0.4, 4.55 + k * 0.4, 0.08, 0.3, 0x9d9084]), ['E', 9.15, 9.25, 4.2, 16.3, 0.3, 0.36, 0x8a7e73],
    ...[[1.2, 4.35], [3.4, 7.4], [4.7, 7.4], [6.1, 7.4], [1, 10.4], [3.2, 10.4], [5.9, 10.4], [13, 10.4], [15.6, 10.4], [2.4, 4.3], [6, 4.3]].map(([u, y]) => ['E', u, u + 0.8, y, y + 0.55, 0.45, 0.85, 0xdad8d0]),
    ['E', 0, 20.05, 3.85, 4.2, 0, 1.25, 0xb5b1a6], ['N', 0, 5.6, 3.85, 4.2, 0, 1.25, 0xb5b1a6],
    ['E', 0.55, 9.6, 3.05, 3.75, 0, 0.4, 0x2f2a78], ['E', 0.85, 6.7, -0.7, 0.85, 0, 0.12, 0x8a8f98], ['E', 6.7, 7.5, -0.7, 3.05, 0, 0.12, 0x969ba3], ['E', 9.15, 9.6, -0.7, 3.05, 0, 0.12, 0x969ba3], ['E', 9.6, 10.9, -0.7, 3.85, 0, 0.14, 0xb9ad94],
    ['E', 9.3, 9.42, 3, 4.1, 0.4, 1.5, 0x17857f], ['E', 11.4, 19.5, -0.7, 0.6, 0, 0.16, 0x5e4f40], ['E', 13.75, 14.35, -0.7, 3.2, 0, 0.2, 0xa8987f], ['E', 16.95, 17.6, -0.7, 3.2, 0, 0.2, 0xa8987f], ['E', 18, 19.2, -0.7, 1.5, 0.05, 0.6, 0x9a978f],
    ['N', 0.4, 5.3, 3, 3.7, 0, 0.3, NAVY], ['N', 1, 4.9, 0.3, 2.9, 0, 0.05, 0xd9d5a8], ['W', 1.2, 8.3, 2.95, 3.4, 0, 1.6, 0x17756f], ['W', 1.2, 8.3, -0.7, 0.85, 0, 0.12, 0x55585c],
  ],
  cloths: [['E', 11.4, 19.4, 3.75, 1.5, 1.05, NAVY]],
  boards: [
    ['E', 0.57, 9.58, 3.07, 3.73, 0.42, 'opap', 0.6], ['E', 0.9, 6.65, 0.87, 3, 0.06, 'draws', 0.35], ['E', 9.75, 10.75, 1.1, 2.7, 0.16, 'drops', 0.1], ['E', 11.55, 13.7, 0.65, 2.55, 0.05, 'toys', 0.3], ['E', 14.5, 16.8, 0.7, 2.55, 0.06, 'blind', 0.1],
    ['N', 0.42, 5.28, 3.02, 3.68, 0.32, 'leonidas', 0.4], ['W', 1.6, 7.9, 0, 0.8, 0.14, 'lotto', 0.25], ['W', 12, 16, 3, 3.75, 0.05, 'games', 0.2],
  ],
  pictures: {
    opap: [680, 50, (g, w, h) => { const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#1c6f9a'), f.addColorStop(0.12, '#2f2a78'), f.addColorStop(0.75, '#3a2f8a'), f.addColorStop(1, '#4c5fb0'), (g.fillStyle = f), g.fillRect(0, 0, w, h); const r = dice(4); for (let k = 0; k < 60; k++) { const x = w * (k % 2 ? 0.12 * r() : 0.78 + 0.22 * r()); (g.fillStyle = ['rgba(110,190,220,.7)', 'rgba(150,150,220,.6)', 'rgba(60,120,200,.7)'][k % 3]), g.fillRect(x, h * r(), 9, 8); } drops(g, 296, 25, 13), says(g, 'οπαπ', 362, 23, 90, 'round', 38, '#f1f1f5'); }],
    games: [320, 60, (g, w, h) => { ground(g, w, h, '#2f2a78'), drops(g, 90, 30, 15), says(g, 'οπαπ', 180, 28, 110, 'round', 44, '#f1f1f5'); }],
    draws: less([520, 192, (g, w, h) => {
      ground(g, w, h, '#26302f'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, 'rgba(140,175,170,.55)'), f.addColorStop(1, 'rgba(40,50,60,.2)'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
      (g.fillStyle = '#131a35'), g.fillRect(140, 40, 96, 118); ['#e0332c', '#e8b21c', '#3aa04a', '#2f7fd0', '#7a4fb0'].forEach((c, k) => ((g.strokeStyle = c), (g.lineWidth = 7), g.beginPath(), g.arc(188, 88, 34 - k * 6, k * 1.1, k * 1.1 + 4), g.stroke()));
      for (const [x, c] of [[306, '#2c4f9a'], [368, '#1f7f96']]) (g.fillStyle = c), g.fillRect(x, 32, 52, 76), (g.fillStyle = 'rgba(255,255,255,.65)'), g.fillRect(x + 7, 42, 38, 6), g.fillRect(x + 7, 54, 26, 4);
      for (const [t, x, b, c] of [['ΠΡΟ-ΠΟ', 268, '#d22b2b', '#fff'], ['ΛΟΤΤΟ', 348, '#f0d21c', '#1f3f9a'], ['KINO', 428, '#f0d21c', '#c8242a']]) (g.fillStyle = b), g.fillRect(x, 134, 76, 46), says(g, t, x + 38, 158, 68, 'fat', 26, c);
      (g.fillStyle = '#2e7f86'), g.fillRect(14, 134, 110, 46); (g.fillStyle = '#80858c'); for (const x of [0, 0.25, 0.5, 0.98]) g.fillRect(w * x, 0, 9, h);
    }]),
    drops: [100, 160, (g, w, h) => { ground(g, w, h, '#b9ad94'), drops(g, w / 2, h * 0.42, 36), says(g, 'οπαπ', w / 2, h * 0.88, 60, 'round', 22, '#4b5aa0'); }],
    toys: [200, 176, (g, w, h) => { ground(g, w, h, '#2b2320'); const r = dice(8); for (let y = 0; y < 5; y++) for (let k = 0; k < 14; k++) (g.fillStyle = ['#d8332a', '#e8c21c', '#3f8fd0', '#e67fae', '#f0ece0', '#4fa050'][Math.floor(6 * r())]), g.beginPath(), g.arc(8 + k * 14, h * (0.18 + y * 0.18), 5 + 3 * r(), 0, 7), g.fill(); g.fillStyle = '#cfc7b6'; for (const x of [0, 0.5, 0.97]) g.fillRect(w * x, 0, 5, h); }],
    blind: [120, 96, (g, w, h) => { ground(g, w, h, '#b7bb8c'); for (let x = 0; x < w; x += 12) (g.fillStyle = 'rgba(90,95,60,.25)'), g.fillRect(x, 0, 4, h); }],
    leonidas: plate(420, 57, '#222a4e', [['Leonidas', 0.52, 'didot', 44, '#d9b98a']]),
    lotto: [540, 68, (g, w, h) => { [['ΤΖΟΚΕΡ', '#2c4f9a', '#f0d21c'], ['ΛΟΤΤΟ', '#f0d21c', '#1f3f9a'], ['KINO', '#f0d21c', '#c8242a'], ['ΠΡΟ-ΠΟ', '#d22b2b', '#fff'], ['ΣΤΟΙΧΗΜΑ', '#c8242a', '#fff']].forEach(([t, b, c], k) => ((g.fillStyle = b), g.fillRect(k * 108, 0, 106, h), says(g, t, k * 108 + 53, h / 2, 94, 'fat', 30, c))); }],
  },
  glows: [['E', 4, 1.4, 3.4, 1.9, 1.9, 2.4], ['E', 13, 1.4, 2.8, 2.4, 1.9, 1.3]],
};
games.boards.push(['E', 14, 16.8, 2.74, 3.72, 0, 'head', 0, 'cloth'], ['E', 11.45, 19.35, 2.48, 2.7, 1.54, 'valance']);
Object.assign(games.pictures, { head: [250, 152, (g, w, h) => { ground(g, w, h, '#222a4e'), helmet(g, w / 2, h / 2, h * 0.44); }], valance: plate(560, 16, '#222a4e', [['The Preferred Belgian Chocolates', 0.5, 'didot', 13, '#c9c6bf']]) });

const WHITE = 0xddd7c9, GREEN = 0x3f6b57, SOOT = 0x2b2523, R = range(3).map((k) => 3.3 + 3.1 * k);
const blinds = [96, 84, (g, w, h) => { ground(g, w, h, '#ece8dd'), (g.fillStyle = '#6f4636'), g.fillRect(7, 7, w - 14, h - 14); for (let y = 10; y < h - 8; y += 5) (g.fillStyle = '#55342a'), g.fillRect(7, y, w - 14, 1.5); }];
const everest = {
  name: 'soutsou-athanasiadou everest', at: AT, seed: 23190, levels: 4, gf: 3.3, fh: 3.1, back: 0, first: 9, paint: WHITE,
  ring: [[18.3, -6.7, 1], [6.3, -10, 1], [9.3, -21.2, 1], [21.4, -17.9, 0]],
  frames: { W: { wall: 1 }, S: { wall: 0 }, N: { wall: 2 } },
  storeys: { 1: [[11.59, 'blind']], 0: [[12.45, 'blind']], 2: [[12.54, 'blind', { tint: 0xcfc8b9 }]] },
  plain: [['W', 0, null, -0.8, 3.3, 0, WHITE], ['S', 0, null, -0.8, 3.3, 0, WHITE], ['N', 0, null, -0.8, 3.3, 0, 0xcfc8b9]],
  panes: [
    ['W', 0.6, 3.5, R[1], R[1] + 3, 0.03, FRENCH, 0, 1, 2], ['W', 3.8, 6.9, R[1], R[1] + 3, 0.03, FRENCH, 0, 1, 2], ['W', 7.2, 10.3, R[1], R[1] + 3, 0.03, FRENCH, 0, 1, 2], ['W', 1, 4.1, R[2], R[2] + 3, 0.03, FRENCH, 0, 1, 3], ['W', 7, 10.1, R[2], R[2] + 3, 0.03, FRENCH, 0, 1, 3],
    ...[1, 2].flatMap((k) => [['S', 1.3, 4.3, R[k], R[k] + 3, 0.03, WINDOW, 0, 1, k + 1], ['S', 5.3, 11.4, R[k], R[k] + 3, 0.03, FRENCH, 0, 2, k + 1]]),
    ['W', 0.9, 3, 0, 2.5, 0.04, DOOR], ['W', 4.5, 6.7, 0.5, 2.25, 0.04, SHOP, BAKERY], ['W', 7.8, 9.7, 0.5, 2.25, 0.04, SHOP, BAKERY], ['S', 1.2, 4.4, 0.1, 2.3, 0.04, BIG, CAFE], ['S', 5, 8.6, 0.1, 2.3, 0.04, BIG, CAFE],
  ],
  boxes: [
    ...[[R[1], 1.25], [R[2], 1.25]].flatMap(([y, o]) => [['W', 0.5, 11.2, y - 0.2, y, 0, o, 0xd3ccbe], ['S', 4.8, 11.8, y - 0.2, y, 0, o, 0xd3ccbe]]), ['W', 0.2, 11, 12.5, 12.75, -0.5, 1.6, 0xd3ccbe], ['S', 4.8, 11.8, 12.5, 12.7, -0.5, 1.3, 0xd3ccbe], ['S', 0, 12.4, 12.55, 12.75, 0, 0.2, 0xd3ccbe],
    ['W', 4.2, 11.62, 2.35, 3.15, 0, 0.3, SOOT], ['S', -0.02, 1.4, 2.35, 3.15, 0, 0.3, SOOT], ['W', 4.2, 11.62, 2.3, 2.36, 0, 0.32, 0xa8232b], ['W', 0, 11.55, -0.8, 0.3, 0, 0.08, 0xb9b2a4], ['S', 5.2, 9.6, 12.6, 14.6, -7, -3, 0xcfc8ba],
    // the closed terrace at the side
    ...[1.1, 3.6, 6.1, 8.6].map((u) => ['S', u, u + 0.08, -0.6, 2.35, 3.1, 3.18, 0x35363a]), ['S', 1.1, 8.68, 1, 1.06, 3.1, 3.18, 0x35363a], ['S', 0.9, 12.3, -0.8, 0.5, 3.5, 3.75, 0xcdbf9d],
  ],
  cloths: [['S', 1, 8.8, 2.95, 3.3, 0.45, 0x5d5c61, 0.05]],
  rails: [...[R[1], R[2]].flatMap((y) => [['W', 0.5, 11.2, y, 0.95, 1.22, 'ornate', GREEN], ['S', 4.8, 11.8, y, 0.95, 1.22, 'ornate', GREEN]]), ['S', 0, 12.4, 12.75, 0.9, 0.05, 'bars', 0x5f7f72], ['W', 0, 11.5, 12.75, 0.9, -0.1, 'bars', 0x5f7f72]],
  hedges: [['S', 1.6, 12, 3.3, 1.2]],
  boards: [['W', 4.22, 11.6, 2.37, 3.13, 0.32, 'name', 0.5], ['S', 3.6, 6.4, 2.28, 2.5, 3.38, 'edge', 0.2], ...[[0.9, 3.2], [4.3, 6.7], [7.7, 9.9]].map(([a, z]) => ['W', a, z, 3.75, 5.75, 0.05, 'blinds']), ['S', 1.9, 3.8, 3.75, 5.75, 0.05, 'blinds'], ['S', 5.6, 7.7, 3.75, 5.75, 0.05, 'blinds'], ['S', 8.9, 11, 3.75, 5.75, 0.05, 'blinds']],
  pictures: { name: [640, 66, (g, w, h) => { ground(g, w, h, '#2b2523'), says(g, 'everest', w * 0.4, h * 0.46, 260, 'round', 60, '#c22a33'); }], edge: plate(300, 24, '#5d5c61', [['everest', 0.46, 'round', 22, '#c22a33']]), blinds },
  glows: [['W', 7, 1.4, 3, 2.4, 1.8, 1.2], ['S', 5, 2, 3.4, 2.4, 1.8, 1.2]],
};

const SMOKE = 0x4a4f58, BRONZE = 0x6a5f56, SOFFIT = 4.7, D = -1.2, FLIGHT = range(4).map((k) => SOFFIT + 3.15 * k);
const market = (g, w, h) => {
  ground(g, w, h, '#5b616b'); for (let x = 0; x < w; x += 62) (g.fillStyle = '#4b5059'), g.fillRect(x, 0, 2, h);
  (g.fillStyle = '#434851'), g.fillRect(0, h * 0.5, w, 2), g.save(), g.transform(1, 0, -0.12, 1, 10, 0);
  for (const [d, a, c] of [[3, '#23252c', '#23252c'], [0, '#d2262f', '#2a3f9c']]) says(g, 'My', 92 + d, h * 0.46 + d, 120, 'fat', 84, a), says(g, 'market', 272 + d, h * 0.47 + d, 218, 'fat', 72, c);
  (g.fillStyle = '#2a3f9c'), g.fillRect(34, h * 0.75, 58, 9), g.fillRect(124, h * 0.75, 196, 9), g.fillRect(396, h * 0.75, 70, 9), says(g, 'easy', 356, h * 0.79, 72, 'fat', 30, '#d2262f'), g.restore();
  g.strokeStyle = '#2a3f9c', g.lineWidth = 9, g.strokeRect(400, h * 0.24, 56, 74), (g.strokeStyle = '#d2262f'), (g.lineWidth = 10), g.beginPath(), g.moveTo(412, h * 0.42), g.lineTo(430, h * 0.58), g.lineTo(474, h * 0.24), g.stroke();
};
const glass = {
  name: 'soutsou-athanasiadou glass', at: AT, seed: 23194, levels: 5, gf: SOFFIT, fh: 3.15, back: 0, first: 1, style: 5, paint: SMOKE,
  ring: [[28.3, 13.2, 0], [25.5, 24.7, 2], [21.5, 23.7, 2], [15.8, 47.4, 0], [-5.6, 42.2, 1], [3, 6.8, 1]],
  frames: { W: { wall: 4 }, N: { wall: 5 }, shops: { wall: 4, from: [1.2, D], to: [26.6, D] }, end: { wall: 4, from: [26.6, D], to: [26.6, 0] }, under: { wall: 5, from: [0, D], to: [24.9, D] }, first: { wall: 5, from: [0, 0], to: [0, D] } },
  storeys: { 4: [[13.3, 'blind'], [26.6, 'blind'], [36.43, 'blind', { tint: 0xd8d2c6 }]], 5: [[13, 'blind'], [26.1, 'blind']] },
  plain: [['shops', 0, null, -0.8, SOFFIT, 0, 0xb9b4a9], ['end', 0, null, -0.8, SOFFIT, 0, 0xcfcac0], ['under', 0, null, -0.8, SOFFIT, 0, 0x9ba1a6], ['first', 0, null, -0.8, SOFFIT, 0, 0x9ba1a6], ['W', 26.6, null, -0.8, SOFFIT, 0, 0xcfcac0]],
  panes: [
    ...FLIGHT.flatMap((y, i) => [['W', 0.1, 26.5, y + 0.05, y + 3.15, 0.04, CURTAIN, 0, 16, i + 1], ['N', 0.1, 26, y + 0.05, y + 3.15, 0.04, CURTAIN, 0, 16, i + 1], ['W', 27, 30, y, y + 3, 0.04, WINDOW, 0, 1, i + 1], ['W', 30.4, 36.2, y, y + 3, 0.04, FRENCH, 0, 2, i + 1]]),
    ['shops', 0.4, 4.9, 0, 2.7, 0.04, BIG, MARKET, 2], ['shops', 11.6, 13.4, 0, 2.9, 0.04, SHOP, SMALL], ['shops', 13.7, 15.2, 0, 2.7, 0.04, SHOP, SMALL], ['shops', 17.3, 20.7, 0.1, 2.7, 0.04, BIG, CAFE, 2], ['shops', 5.4, 8.1, 0, 2.6, 0.04, SHUTTER], ['shops', 8.3, 11, 0, 2.6, 0.04, SHUTTER], ['W', 28, 31, 0, 2.7, 0.04, SHUTTER], ['W', 32, 35.6, 0, 2.7, 0.04, BIG, SMALL], ['under', 3, 6, 0, 2.4, 0.04, SHUTTER],
  ],
  boxes: [
    ['shops', 0, 5.1, 2.75, 4.65, 0, 0.35, 0x5b616b], ['shops', 0, 0.35, -0.7, 2.75, 0, 0.2, 0x5b616b], ['shops', 4.95, 5.2, -0.7, 4.65, 0, 0.35, 0x5b616b],
    ['shops', 5.25, 11.3, 2.7, 3.15, 0, 0.9, 0xe6e4dd], ...[7, 8.3, 9.4].map((u) => ['shops', u, u + 0.85, 3.2, 3.8, 0.1, 0.6, 0xdcdad2]), ['shops', 11.5, 13.5, 3, 3.95, 0, 0.3, 0x9a6238], ['shops', 13.6, 15.3, 2.8, 3.3, 0, 0.4, 0xe9bb1f], ['shops', 15.4, 17.05, -0.6, 2.9, 0, 0.08, 0xb62a27], ['shops', 15.4, 21, 2.9, 3.15, 0, 0.5, 0xb62a27], ['shops', 20.8, 21, -0.6, 2.9, 0, 0.2, 0xb62a27],
    ...[0, 13.05].map((u) => ['W', u, u + 0.12, SOFFIT, 17.3, 0, 0.16, BRONZE]), ['N', 25.98, 26.1, SOFFIT, 17.3, 0, 0.16, BRONZE], ['W', 0, 26.6, SOFFIT - 0.12, SOFFIT + 0.1, 0, 0.12, BRONZE], ['N', 0, 26.1, SOFFIT - 0.12, SOFFIT + 0.1, 0, 0.12, BRONZE], ['W', 0, 26.6, 17.1, 17.4, 0, 0.12, BRONZE], ['N', 0, 26.1, 17.1, 17.4, 0, 0.12, BRONZE],
    ['W', 26.6, 26.9, -0.7, 17.4, 0, 0.3, 0xd8d2c6], ...FLIGHT.map((y) => ['W', 30.2, 36.4, y - 0.2, y + 0.75, 0, 1.4, 0xc4beb3]),
    // what cools the supermarket, behind its fence
    ...[9, 11, 15.5, 17.5].flatMap((u) => [['under', u, u + 1.4, 0, 1.3, 0.1, 0.8, 0xd5d6d2], ['under', u, u + 1.4, 1.4, 2.7, 0.1, 0.8, 0xcfd0cc]]), ['under', 0.5, 24.8, 3.2, 3.5, 0, 0.3, 0xb7bcbf],
  ],
  floors: [['W', [[0, 0], [26.6, 0], [26.6, D], [0, D]], SOFFIT - 0.02, false, 0xaaa69c], ['N', [[0, 0], [26.1, 0], [26.1, D], [0, D]], SOFFIT - 0.03, false, 0xaaa69c]],
  rails: [['N', 7, 24.6, -0.1, 2, 0.9, 'bars', 0x5c6468]],
  hedges: [['N', 0.6, 6.4, 0.7, 2.2]],
  // the panes are dark bronze by day, a panel under each; the bays left out keep the rooms and lamps of the wall shader
  boards: [...FLIGHT.flatMap((y, i) => range(4).filter((k) => (k + i * 3) % 4 !== 1).flatMap((k) => [['W', 0.1 + k * 6.6, 6.7 + k * 6.6, y + 0.12, y + 3.13, 0.06, 'bronze'], ['N', 0.1 + k * 6.475, 6.575 + k * 6.475, y + 0.12, y + 3.13, 0.06, 'bronze']])), ['shops', 0.1, 4.95, 2.95, 4.5, 0.37, 'market', 0.6], ['shops', 3.7, 4.3, 0.2, 1.9, 0.06, 'green', 0.2], ['shops', 4.35, 4.95, 0.2, 1.9, 0.06, 'purple', 0.2], ['shops', 11.52, 13.48, 3.02, 3.93, 0.32, 'toys', 0.3], ['shops', 13.62, 15.28, 2.82, 3.28, 0.42, 'balance', 0.3], ['shops', 15.42, 17.03, -0.3, 2.88, 0.1, 'red'], ['shops', 21.6, 24.4, 0.8, 1.9, 0.05, 'tag']],
  pictures: {
    bronze: less([400, 180, (g, w, h) => { const r = dice(23); ground(g, w, h, '#362f2a'); for (let k = 0; k < 8; k++) { const x = k * 50; (g.fillStyle = ['#1f2227', '#252931', '#1a1b20'][Math.floor(3 * r())]), g.fillRect(x + 3, 4, 44, h * 0.6), (g.fillStyle = `rgba(130,145,170,${0.03 + 0.17 * r()})`), g.fillRect(x + 3, 4, 44, h * (0.2 + 0.4 * r())), (g.fillStyle = k % 2 ? '#202126' : '#1b1c21'), g.fillRect(x + 3, h * 0.66, 44, h * 0.32); } }]),
    market: [500, 160, market], green: plate(64, 170, '#6fae3a', [['My', 0.4, 'fat', 34, '#f2f2ee']]), purple: plate(64, 170, '#6b2f86', [['My', 0.4, 'fat', 34, '#f2f2ee']]),
    toys: plate(230, 106, '#9a6238', [['Παιχνίδια  Χαρτοπωλείο', 0.3, 'round', 21, '#f1e3cd'], ['σκέψη', 0.68, 'round', 32, '#f1e3cd']]), balance: plate(200, 55, '#e9bb1f', [['ισορροπία', 0.5, 'round', 36, '#4a2a5e']]),
    red: [120, 236, (g, w, h) => { ground(g, w, h, '#b62a27'); for (let y = 0; y < h; y += 9) (g.fillStyle = '#8d1c1b'), g.fillRect(0, y, w, 3); }],
    tag: [280, 110, (g, w, h) => { ground(g, w, h, '#b9b4a9'); g.strokeStyle = '#4e4c4a', g.lineWidth = 5, g.lineCap = 'round', g.beginPath(), g.moveTo(20, 60); for (let k = 1; k < 9; k++) g.quadraticCurveTo(10 + k * 28, k % 2 ? 10 : 100, 20 + k * 28, k % 2 ? 40 : 72); g.stroke(); }],
  },
  glows: [['W', 3.6, 0.6, 3.4, 2, 2, 2], ['W', 14, 0.6, 3, 2.3, 1.9, 1.4], ['W', 20, 0.6, 3, 2.6, 1.7, 1.2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '25_22': { 7095: block, 7081: games }, '26_22': { 23190: everest, 23194: glass } };
