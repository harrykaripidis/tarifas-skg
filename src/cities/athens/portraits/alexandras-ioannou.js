// Λεωφόρος Αλεξάνδρας with Κόνιαρη Ιωάννου, opposite the supreme court, measured on panoramas of 2022 (Mapillary 1106467243551500, 1463643144081927, 789143709108113, 1054450568590755,
// 296022756079741, 537420148159974, 573024127631107, 817923356250409). What is written on the hoardings and shutters is left out: only its colours and strokes are kept.
import { BIG, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [1585, -1391], FRENCH = 3, BAND = 6; // two more layers of the wall shader: balcony doors, a band of office windows
const range = (n) => Array.from({ length: n }, (_, k) => k);
/** Rails of tubes that lie along a balcony: the layers of the props have only upright bars. */
const tubes = (f, a, z, y, o, col, hs = [0.32, 0.55, 0.78, 1]) => [...hs.map((h) => [f, a, z, y + h, y + h + 0.045, o - 0.045, o, col]), ...range(Math.round((z - a) / 2.4) + 1).map((k, _, l) => { const u = a + (k * (z - a - 0.05)) / (l.length - 1); return [f, u, u + 0.05, y, y + 1, o - 0.045, o, col]; })];

/** Dark panes over the light rooms of the wall shader, three bays at a time; the bays left out are where somebody works. */
const dusk = (f, a, z, y0, y1, n, starts, o) => starts.map((s) => [f, a + ((z - a) * s) / n + 0.02, a + ((z - a) * (s + 3)) / n - 0.02, y0, y1, o, 'dusk']);

const GRANITE = 0x382e2b, SPANDREL = 0x493932, COPPER = 0x7d6354, SILVER = 0xc3c4c4;
const LOW = 6.4, HIGH = 2.85, FLOORS = range(5).map((k) => LOW + HIGH * k);
function alphaMark(g, x, y, r) {
  g.strokeStyle = g.fillStyle = '#ffffff', g.lineWidth = r * 0.16;
  g.beginPath(), g.arc(x, y, r, 0, 7), g.stroke();
  g.lineWidth = r * 0.3, g.beginPath(), g.moveTo(x - r * 0.55, y), g.lineTo(x + r * 0.5, y), g.moveTo(x + r * 0.45, y - r * 0.55), g.lineTo(x - r * 0.1, y), g.lineTo(x + r * 0.45, y + r * 0.6), g.stroke();
}
const MEZZ = [[2.1, 3.8], [4, 5.6], [5.85, 6.95], [7.2, 9.25], [9.45, 11.4], [11.55, 13.3], [13.6, 16.1]];
const office = {
  name: 'alexandras-ioannou office', at: AT, seed: 9801, levels: 6, gf: LOW, fh: HIGH, back: 0, first: 9, style: 5, paint: GRANITE,
  ring: [[-28.7, 7.6, 1], [-8.5, 12.3, 1], [-18.3, 58.3, 1], [-50.3, 51.4, 0], [-43.1, 35.8, 2], [-29.2, 39.6, 2], [-27.6, 32.8, 2], [-24.7, 33.5, 2], [-23.7, 26.9, 2], [-37.6, 24, 0]],
  frames: { N: { wall: 0 }, E: { wall: 1 }, S: { wall: 2 } },
  storeys: { 0: [[20.74, 'blind']], 1: [[47.03, 'blind']], 2: [[32.74, 'blind', { tint: 0xc9c0b2 }]] },
  plain: [['N', 0, null, -0.8, LOW, 0, GRANITE], ['E', 0, 15, -0.8, 20.6, 0.03, 0xcdc6ba], ['E', 15, null, -0.8, LOW, 0, GRANITE], ['S', 0, null, -0.8, LOW, 0, 0xb9b0a2]],
  panes: [
    ...FLOORS.flatMap((y, k) => [['N', 1.55, 19.3, y + 0.75, y + 2.45, 0.04, BAND, 0, 7, k + 1], ['E', 33.2, 45.9, y + 0.75, y + 2.45, 0.04, BAND, 0, 5, k + 1], ['E', 16, 31.4, y + 0.75, y + 2.45, 0.04, BAND, 0, 6, k + 1], ['E', 2, 13, y + 0.6, y + 2.2, 0.06, BAND, 0, 4, k + 1]]),
    ...MEZZ.map(([a, z]) => ['N', a, z, 4.15, 5.6, 0.04, SHOP, OFFICE]), ...[[4, 5.7], [7.2, 9.4], [9.55, 11.5]].map(([a, z]) => ['N', a, z, 0.1, 2.9, 0.04, BIG, OFFICE]), ['N', 17.4, 18.6, 0, 2.4, 0.04, DOOR],
    ...[[42.6, 45.3]].map(([a, z]) => ['E', a, z, 4.15, 5.6, 0.04, SHOP, OFFICE]), ...range(5).map((k) => ['E', 17 + k * 4.6, 20.8 + k * 4.6, 0.2, 3.7, 0.04, BIG, OFFICE]), ...range(3).map((k) => ['E', 1.5 + k * 4.4, 5 + k * 4.4, 0.2, 3, 0.06, BIG, SMALL]),
  ],
  boxes: [
    // the granite between the rows of windows stands out from them, and thin ribs run up over both
    ...[['N', 1.5, 19.35], ['E', 16, 31.4], ['E', 33.1, 46]].flatMap(([f, a, z]) => [...[0, 1, 2, 3, 4, 5].map((k) => [f, a, z, LOW - 0.4 + HIGH * k, LOW + 0.75 + HIGH * k - (k === 5 ? 0.35 : 0), 0, 0.13, SPANDREL]), ...range(Math.round((z - a) / 2.55) + 1).map((k, _, l) => { const u = a + (k * (z - a - 0.09)) / (l.length - 1); return [f, u, u + 0.09, LOW - 0.4, 20.8, 0, 0.24, 0x2c2321]; })]),
    ['E', 31.6, 32.9, LOW, 20.65, 0, 0.35, 0x6d5c56], ['N', 0.2, 20.5, 20.65, 20.85, -0.4, 0.05, 0xb9b2a8], ['N', 2, 19, 20.6, 22.9, -9, -2.4, 0xcdb193], ['N', 1.6, 19.4, 22.9, 23.15, -9.4, -1.9, 0xd9c3a6],
    // copper frames, and the round silver board of the bank
    ['N', 1.65, 16.3, 5.6, 5.75, 0, 0.12, COPPER], ...[[1.65, 2.1], [3.8, 4], [5.6, 5.85], [6.95, 7.2], [9.25, 9.45], [11.4, 11.55], [13.3, 13.6], [16.1, 16.3]].map(([a, z]) => ['N', a, z, -0.6, 5.6, 0, 0.1, COPPER]),
    ['N', 1.6, 16.35, 3, 3.95, 0, 0.5, SILVER], ['E', 41.8, 46, 3, 3.95, 0, 0.5, SILVER], ...[42.3, 45.3].map((u) => ['E', u, u + 0.25, -0.6, 5.7, 0, 0.1, COPPER]),
    ['N', 2.1, 3.8, -0.4, 2.98, 0, 0.06, 0x9a9c9c], ['N', 2.8, 3.4, 0.8, 1.7, 0.06, 0.16, 0x3c4654], ['N', 17.3, 20.35, 2.42, 2.62, 0, 0.16, 0x231d1b],
    ...range(6).map((k) => ['E', 16.4 + k * 4.6, 16.75 + k * 4.6, -0.7, 5.2, 0, 0.2, GRANITE]), ['E', 15.2, 40.6, 3.75, 4.1, 0, 0.3, 0x2c2321],
  ],
  boards: [
    ...FLOORS.flatMap((y, k) => [...dusk('N', 1.55, 19.3, y + 0.75, y + 2.45, 7, [[0, 3], [1, 4], [0, 4]][k % 3], 0.06), ...dusk('E', 33.2, 45.9, y + 0.75, y + 2.45, 5, [k % 3], 0.06), ...dusk('E', 16, 31.4, y + 0.75, y + 2.45, 6, k % 2 ? [0, 3] : [1 + (k % 4)], 0.06)]),
    ['N', 1.62, 16.33, 3.02, 3.93, 0.52, 'bank', 0.4], ['E', 41.82, 45.98, 3.02, 3.93, 0.52, 'bare', 0.2], ['N', 11.62, 13.25, 0.15, 2.95, 0.06, 'lilac', 0.2], ['N', 13.62, 16.08, 0.15, 2.95, 0.06, 'white', 0.2],
    ['N', 5.87, 7.05, 0.1, 2.95, 0.06, 'shutter'], ['E', 42.6, 45.25, 0.05, 2.95, 0.06, 'shutter'], ['N', 17.25, 20.4, 3.65, 4.35, 0.05, 'parking', 0.3], ['N', 17.3, 20.35, 3.02, 3.42, 0.05, 'wash', 0.2], ['N', 18.65, 20.3, 0, 2.4, 0.05, 'ramp'], ['N', 0.12, 0.82, 5.05, 5.85, 0.05, 'shop', 0.15],
  ],
  pictures: {
    dusk: [330, 74, (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#3a3f49'), f.addColorStop(1, '#1d1c20'), (g.fillStyle = f), g.fillRect(0, 0, w, h); for (const [x, c] of [[0, 'rgba(130,120,105,.35)'], [2, 'rgba(90,105,130,.3)'], [5, 'rgba(120,105,90,.3)']]) (g.fillStyle = c), g.fillRect(x * 55 + 4, 4, 47, h - 8); (g.fillStyle = '#191514'); for (let k = 0; k <= 6; k++) g.fillRect(k * 55 - 2, 0, 4, h); g.fillRect(0, 0, w, 3), g.fillRect(0, h - 3, w, 3); }],
    bank: [700, 44, (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#dcdddd'), f.addColorStop(0.6, '#c0c1c2'), f.addColorStop(1, '#8f9091'), (g.fillStyle = f), g.fillRect(0, 0, w, h); (g.fillStyle = '#1c2f5e'), g.fillRect(226, 0, 40, h), alphaMark(g, 246, h * 0.5, 14), says(g, 'ALPHA BANK', 365, h * 0.54, 176, 'plain', 31, '#1c2f5e'); }],
    bare: [64, 32, (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#dcdddd'), f.addColorStop(0.6, '#c0c1c2'), f.addColorStop(1, '#8f9091'), (g.fillStyle = f), g.fillRect(0, 0, w, h); }],
    lilac: [80, 140, (g, w, h) => { ground(g, w, h, '#b88bb4'); (g.fillStyle = '#2f3f8a'), g.fillRect(10, h * 0.42, 16, 16), g.fillRect(32, h * 0.46, 38, 6), (g.fillStyle = '#d9bfd6'), g.fillRect(10, h * 0.7, 56, 5), g.fillRect(10, h * 0.77, 40, 5); }],
    // a blot of ink on white: the bank's own poster, without its words
    white: [130, 148, (g, w, h) => { ground(g, w, h, '#dfe1df'); let s = 9; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; g.strokeStyle = '#3b46a0', g.lineWidth = 3; for (let k = 0; k < 40; k++) { const a = 6.283 * r(), l = 10 + 11 * r(); g.beginPath(), g.moveTo(w / 2, h * 0.4), g.lineTo(w / 2 + l * Math.cos(a), h * 0.4 + l * Math.sin(a)), g.stroke(); } }],
    shutter: [96, 128, (g, w, h) => { ground(g, w, h, '#a3a5a5'); for (let y = 0; y < h; y += 6) (g.fillStyle = '#7f8282'), g.fillRect(0, y, w, 2); }],
    parking: plate(330, 74, '#43342f', [['PARKING', 0.54, 'plain', 66, '#f0efec', 800]]),
    wash: [320, 42, (g, w, h) => { ground(g, w, h, '#43342f'), says(g, 'ΠΛΥΣΙΜΟ ΑΥΤΟΚΙΝΗΤΩΝ', w / 2, h * 0.54, w * 0.72, 'plain', 25, '#efeeea'); for (const x of [18, w - 18]) (g.fillStyle = '#efeeea'), g.beginPath(), g.arc(x, h / 2, 15, 0, 7), g.fill(), (g.strokeStyle = '#c22a2a'), (g.lineWidth = 4), g.stroke(); }],
    ramp: [130, 190, (g, w, h) => { ground(g, w, h, '#17130f'); g.strokeStyle = '#4a433c', g.lineWidth = 1.5; for (let y = 0; y < h * 0.55; y += 9) for (let x = 0; x < w; x += 12) g.beginPath(), g.moveTo(x, y), g.lineTo(x + 6, y + 9), g.lineTo(x + 12, y), g.stroke(); (g.fillStyle = '#3d3832'), g.beginPath(), g.moveTo(0, h), g.lineTo(w * 0.25, h * 0.72), g.lineTo(w, h * 0.72), g.lineTo(w, h), g.fill(); }],
    shop: plate(84, 96, '#1d5f96', [['E-SHOP', 0.66, 'plain', 22, '#eef3f6']]),
  },
  glows: [['N', 5, 1.5, 3, 1.8, 2, 2.2], ['N', 10, 1.5, 3, 1.8, 2, 2.2]],
};

const CREAM = 0xe6cd9d, IVORY = 0xe9dcc4, RED = 0x9d1f35, RAIL = 0x57564f;
const UP = range(6).map((k) => 4.4 + 3.05 * k);
/** A door to a balcony in one of the red strips: shutter down, or curtains. */
const red = (down) => [104, 138, (g, w, h) => {
  ground(g, w, h, '#9d1f35'), (g.fillStyle = '#d9cbb0'), g.fillRect(24, 28, 58, 110), (g.fillStyle = down ? '#5d4a40' : '#2a3036'), g.fillRect(29, 33, 48, 105);
  if (down) for (let y = 34; y < h; y += 5) (g.fillStyle = '#4a3a32'), g.fillRect(29, y, 48, 2);
  else (g.fillStyle = '#a9b0ae'), g.fillRect(31, 35, 14, 103), g.fillRect(61, 35, 14, 103), (g.fillStyle = '#efeee8'), g.fillRect(51, 33, 4, 105);
}];
const EMPTY = [['N', 0.9, 3.55], ['N', 4.55, 7.37], ['N', 7.39, 10.2], ['N', 11.1, 13.7], ['W', 0.75, 3.7]]; // a shop to let
const flats = {
  name: 'alexandras-ioannou flats', at: AT, seed: 13439, levels: 7, gf: 4.4, fh: 3.05, back: 0, first: 9, paint: IVORY,
  ring: [[-4.2, 31, 1], [0.6, 14.2, 1], [14.9, 17.3, 0], [11.1, 34.4, 0]],
  frames: { N: { wall: 1 }, W: { wall: 0 } },
  storeys: { 1: [[14.63, 'blind', { tint: CREAM }]], 0: [[17.47, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.4, 0, CREAM], ['W', 0, null, -0.8, 4.4, 0, CREAM]],
  panes: [
    ...UP.flatMap((y, k) => [['N', 3.9, 10.4, y, y + 3, 0.03, WINDOW, 0, 2, k + 1], ['W', 0.8, 3.9, y, y + 3, 0.03, WINDOW, 0, 1, k + 1], ['W', 12.5, 15.6, y, y + 3, 0.03, WINDOW, 0, 1, k + 1], ['W', 5.1, 8.2, y, y + 3, 0.03, k ? FRENCH : WINDOW, 0, 1, k + 1]]),
    ['W', 7.4, 9.7, 0, 2.9, 0.04, DOOR], ['W', 11, 13.3, 0.12, 2.9, 0.04, BIG, SMALL], ['W', 14.4, 16.7, 0.12, 2.9, 0.04, BIG, SMALL],
  ],
  boxes: [
    ['N', 0, 0.34, 4.4, 22.7, 0, 0.35, RED],
    ...UP.slice(1).flatMap((y) => [['N', 1.1, 13.5, y - 0.28, y + 0.02, 0, 1.15, CREAM], ...tubes('N', 1.1, 13.5, y, 1.13, RAIL), ['W', 4.9, 12.3, y - 0.28, y + 0.02, 0, 1.35, IVORY], ...tubes('W', 4.9, 12.3, y, 1.33, RAIL)]),
    ...tubes('N', 1.1, 13.5, 4.42, 1.1, RAIL), ...[[2.4, 5], [6.2, 3], [2.5, 2], [2.4, 4], [9.3, 3]].map(([u, k]) => ['N', u, u + 0.8, UP[k] + 2.3, UP[k] + 2.85, 0.05, 0.36, 0xe3e1da]),
    // the pillars
    ...[[0, 0.75], [3.7, 4.4], [10.35, 10.95]].map(([a, z]) => ['N', a, z, -0.8, 3.8, 0, 0.16, CREAM]), ...[[6.55, 7.1], [10.1, 10.7], [13.6, 14.15], [16.95, 17.45]].map(([a, z]) => ['W', a, z, -0.8, 3.8, 0, 0.16, CREAM]),
    ['W', 3.85, 6.4, -0.5, 3.15, 0, 0.05, 0x8b98a2], ['W', 4, 4.9, 0, 2.5, 0.05, 0.08, 0x7fa3a3], ['W', 5.15, 6.2, 0, 2.2, 0.05, 0.09, 0x6f7f90], ['N', 3, 11.7, 22.75, 24.6, -7, -2.2, IVORY], ...tubes('N', 0.4, 14.3, 22.8, 0.7, RAIL, [0.5, 0.95]),
  ],
  rounds: [['N', 14.42, 0.02, 0.42, -0.8, 3.95, CREAM]],
  cloths: [['N', 10.6, 13.3, UP[3] + 2.6, 1.1, 1, 0xc9a26a]],
  sweeps: [{ path: [['N', 0.1], ['N'], ['W', 17.4]], col: 0xdcc18f, profile: [[0, 3.72], [1.55, 4.08], [1.55, 4.3], [0, 4.42]] }, { path: [['N', 0.35], ['N'], ['W', 17.4]], col: CREAM, profile: [[0, 22.3], [0.95, 22.45], [0.95, 22.75], [0, 22.8]] }],
  boards: [
    ...UP.flatMap((y, k) => [['N', 1.6, 3.65, y + 0.02, y + 2.75, 0.05, k % 2 ? 'down' : 'curtains', 0.1], ['N', 10.75, 13.15, y + 0.02, y + 2.75, 0.05, k % 3 ? 'down' : 'curtains', 0.1], ['W', 9, 11.9, y + 0.02, y + 2.75, 0.05, (k + 1) % 3 ? 'down' : 'curtains', 0.1]]),
    ...EMPTY.map(([f, a, z]) => [f, a, z, 0.1, 3.62, 0.05, 'vacant']), ['N', 1.6, 2.9, 2.35, 2.85, 0.08, 'arrow', 0.1],
  ],
  street: [['orange', 'N', 3.5, 6.5, 0.95], ['bush', 'N', 9.5, 6.3, 1], ['bush', 'N', 11, 6.4, 0.9]],
  pictures: {
    vacant: [216, 282, (g, w, h) => {
      const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#7f9294'), f.addColorStop(0.5, '#5c6a69'), f.addColorStop(1, '#8b938c'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
      (g.fillStyle = '#a3a698'), g.beginPath(), g.moveTo(0, h), g.lineTo(0, h * 0.86), g.lineTo(w * 0.3, h * 0.72), g.lineTo(w, h * 0.72), g.lineTo(w, h), g.fill(), (g.fillStyle = 'rgba(60,72,58,.14)');
      for (const [x, y, r] of [[30, 118, 26], [66, 104, 32], [104, 122, 24], [170, 110, 30]]) g.beginPath(), g.ellipse(x, y, r, r * 0.8, 0, 0, 7), g.fill();
      (g.fillStyle = 'rgba(225,235,238,.22)'), g.beginPath(), g.moveTo(w * 0.55, 0), g.lineTo(w * 0.8, 0), g.lineTo(w * 0.4, h), g.lineTo(w * 0.15, h), g.fill();
      (g.fillStyle = '#c9c6ba'); for (const x of [0, 0.5, 0.975]) g.fillRect(w * x, 0, 6, h); for (const y of [0, 0.24, 0.98]) g.fillRect(0, h * y, w, 6);
    }],
    down: red(true), curtains: red(false), arrow: [120, 46, (g, w, h) => { ground(g, w, h, '#1c1d20'); for (const [x, s, c] of [[w * 0.3, -1, '#2f7fd0'], [w * 0.7, 1, '#e0d32c']]) (g.fillStyle = c), g.fillRect(x - 18, h * 0.36, 36, h * 0.28), g.beginPath(), g.moveTo(x + s * 32, h / 2), g.lineTo(x + s * 14, h * 0.18), g.lineTo(x + s * 14, h * 0.82), g.fill(); }] },
};

const GREY = 0xc9c5bc, PALE = 0xdedbd2, STONE = 0x5d5a56, FH = 2.95, G = range(5).map((k) => 4.3 + FH * k);
/** Scribbles of a spray can that nobody can read, each another than its neighbour. */
function rag(g, w, h, marks) {
  let s = 31; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; g.lineCap = 'round';
  for (const [x, col] of marks) {
    g.strokeStyle = col, g.lineWidth = 5 + 3 * r(), g.beginPath(), g.moveTo(x, h * (0.5 + 0.3 * r()));
    let at = x; const n = 3 + Math.floor(4 * r()); for (let k = 0; k < n; k++) { const to = at + 8 + 16 * r(); g.bezierCurveTo(at - 14 * r(), h * (0.05 + 0.3 * r()), to + 14 * r(), h * (0.1 + 0.3 * r()), to, h * (0.45 + 0.4 * r())), (at = to); }
    g.stroke(), g.beginPath(), g.moveTo(x - 4, h * (0.85 + 0.1 * r())), g.lineTo(at + 6, h * (0.78 + 0.14 * r())), g.stroke();
  }
}
const grey = {
  name: 'alexandras-ioannou grey', at: AT, seed: 13431, levels: 6, gf: 4.3, fh: FH, back: 0, first: 1, worn: { N: 0.35 }, paint: GREY, slab: [0.22, PALE],
  ring: [[14.9, 17.3, 1], [37.9, 23, 1], [39.7, 24.4, 1], [40.6, 26.4, 1], [40, 28, 1], [30.5, 45.3, 1], [27.6, 49.8, 1], [25.3, 55.5, 0], [14.5, 53.7, 2], [12.5, 52.9, 2], [14, 47.8, 2], [15.9, 47.8, 2], [19.4, 29.3, 2], [12.6, 27.4, 0]],
  frames: { N: { wall: 0 }, a: { wall: 1 }, b: { wall: 2 }, c: { wall: 3 }, E: { wall: 4 }, F: { wall: 5 }, H: { wall: 6 } },
  storeys: { 0: [[23.7, 'blind']], 1: [[2.28, 'blind']], 2: [[2.19, 'blind']], 3: [[1.71, 'blind']], 4: [[19.74, 'flats']], 5: [[5.35, 'blind']], 6: [[6.15, 'flats']] },
  plain: [['N', 0, null, -0.8, 4.3, 0, STONE], ...['a', 'b', 'c'].map((f) => [f, 0, null, -0.8, 4.3, 0, 0xaaa79e]), ...['E', 'F', 'H'].map((f) => [f, 0, null, -0.8, 4.3, 0, 0x96938b]), ['N', 4.6, 8.05, 4.3, 19, 0.42, GREY], ['N', 11.5, 14.4, 4.3, 19, 0.42, GREY]],
  panes: [
    ...G.flatMap((y, k) => [['N', 1.1, 4.1, y, y + 2.9, 0.03, FRENCH, 0, 1, k + 1], ['N', 4.75, 7.85, y, y + 2.9, 0.45, WINDOW, 0, 1, k + 1], ['N', 8.2, 11.2, y, y + 2.9, 0.03, FRENCH, 0, 1, k + 1], ['N', 11.45, 14.35, y, y + 2.9, 0.45, WINDOW, 0, 1, k + 1], ['N', 14.6, 22.3, y, y + 2.9, 0.03, FRENCH, 0, 2, k + 1]]),
    ['N', 12.4, 15.1, 0, 2, 0.04, DOOR, 0, 2], ['N', 12.4, 15.1, 2.05, 3.7, 0.04, SHOP, OFFICE, 2],
  ],
  boxes: [
    ...[[4.6, 8.05], [11.5, 14.4]].map(([a, z]) => ['N', a, z, 4.3, 19.05, 0, 0.4, GREY]), ...G.slice(1).flatMap((y) => [['N', 8.05, 11.5, y - 0.22, y, 0, 1, PALE], ['N', 14.4, 22.4, y - 0.22, y, 0, 1.1, PALE]]),
    ...[[4.6, 5.3], [11.9, 12.35], [15.15, 16.1], [23.1, 23.7]].map(([a, z]) => ['N', a, z, -0.8, 3.9, 0, 0.12, 0x6d6a66]), ['N', 16.1, 23.1, 2.95, 3.95, 0, 0.2, 0xb5ad9f], ['N', 6, 22, 18.95, 20.3, -7, -2.5, 0xb9b5ab],
  ],
  rails: [...G.slice(1).flatMap((y) => [['N', 0, 4.55, y, 0.95, 1.08, 'bars', 0xdedcd4], ['N', 8.05, 11.5, y, 0.95, 0.97, 'bars', 0xdedcd4], ['N', 14.4, 22.4, y, 0.95, 1.07, 'bars', 0xdedcd4]]), ['N', 0, 23.4, 4.4, 0.95, 1.3, 'bars', 0xdedcd4]],
  // the balconies go round the rounded corner, which rails of straight pieces cannot
  sweeps: [{ path: [['E', 0.1], ['E'], ['c'], ['b'], ['a'], ['N', 23.6]], col: 0xa9a59b, profile: [[0, 4], [1.4, 4.12], [1.4, 4.38], [0, 4.4]] }, { path: [['E', 0.1], ['E'], ['c'], ['b'], ['a'], ['N', 22.4]], col: PALE, profile: [[0, 18.75], [1.05, 18.85], [1.05, 19.1], [0, 19.12]] },
    ...G.slice(1).flatMap((y) => [[[0, y - 0.24], [1.1, y - 0.2], [1.1, y], [0, y + 0.01]], ...[0.1, 0.4, 0.7, 0.95].map((h) => [[1.05, y + h], [1.1, y + h], [1.1, y + h + 0.05], [1.05, y + h + 0.05]])].map((profile, k) => ({ path: k ? [['c', 0], ['c'], ['b'], ['a']] : [['c', 0], ['c'], ['b'], ['a'], ['N', 4.55]], col: PALE, profile })))],
  street: [['orange', 'N', 3, 6.6, 1.05], ['orange', 'N', 7, 6.6, 1], ['orange', 'N', 17.5, 6.4, 0.95], ['bush', 'N', 15, 5.6, 1.1], ['bush', 'N', 19.5, 5.8, 1]],
  boards: [['N', 0.05, 4.55, 0, 3.6, 0.05, 'hoarding'], ['N', 5.35, 11.85, 0, 3.6, 0.05, 'panels'], ['N', 16.12, 23.08, 2.97, 3.93, 0.22, 'scrawl'], ['N', 16.15, 23.05, 0, 2.9, 0.05, 'closed'], ...[1, 7, 13].map((u) => ['E', u, u + 4.5, 0, 3, 0.05, 'steel'])],
  pictures: {
    hoarding: [300, 240, (g, w, h) => { ground(g, w, h, '#c9c6be'); (g.fillStyle = '#98958d'), g.fillRect(0, h * 0.6, w, h * 0.4), g.fillRect(w * 0.49, 0, 5, h), rag(g, w, h * 0.5, [[20, '#b33a4a'], [165, '#b33a4a']]); }],
    panels: [430, 240, (g, w, h) => { ground(g, w, h, '#c6c2b9'); (g.fillStyle = '#a8512e'), g.fillRect(0, h * 0.62, w * 0.3, h * 0.38), (g.fillStyle = '#8f8b84'), g.fillRect(w * 0.3, h * 0.62, w * 0.7, h * 0.38), (g.fillStyle = '#6d6a66'); for (const x of [0.3, 0.62]) g.fillRect(w * x, 0, 6, h); rag(g, w, h * 0.55, [[14, '#a8303f'], [150, '#a8303f'], [300, '#a8303f']]); }],
    scrawl: [420, 60, (g, w, h) => { ground(g, w, h, '#b5ad9f'); g.strokeStyle = '#1b1b1d', g.lineWidth = 8, g.lineCap = 'round', g.lineJoin = 'round'; for (const x of [210, 262, 305, 352]) g.beginPath(), g.moveTo(x, h * 0.85), g.lineTo(x + 6, h * 0.2), g.quadraticCurveTo(x + 34, h * 0.15, x + 28, h * 0.6), g.stroke(); }],
    closed: [440, 184, (g, w, h) => { ground(g, w, h, '#2c2d2e'); (g.fillStyle = '#7f9a72'), g.fillRect(0, 0, w, h * 0.16); for (let k = 0; k < 9; k++) (g.fillStyle = k % 3 ? '#3d3f40' : '#55585a'), g.fillRect(8 + k * 48, h * 0.24, 42, h * 0.72); for (const [x, y] of [[70, 0.3], [150, 0.62], [205, 0.35], [275, 0.55], [330, 0.32], [385, 0.6]]) (g.fillStyle = '#cfcfc8'), g.fillRect(x, h * y, 24, 34), (g.fillStyle = '#55585a'), g.fillRect(x + 4, h * y + 6, 16, 3), g.fillRect(x + 4, h * y + 14, 12, 3); }],
    steel: [130, 90, (g, w, h) => { ground(g, w, h, '#8b8a85'); for (let y = 0; y < h; y += 6) (g.fillStyle = '#6a6965'), g.fillRect(0, y, w, 2); }],
  },
};

const PINK = 0xd2c4ba, ROSE = 0xb89d93, Y = range(5).map((k) => 4.2 + 2.95 * k);
const moto = {
  name: 'alexandras-ioannou moto', at: AT, seed: 9805, levels: 6, gf: 4.2, fh: 2.95, back: 0, first: 9, paint: PINK,
  ring: [[-37.6, 24, 2], [-46.1, 22.1, 0], [-42.2, 5.1, 1], [-28.7, 7.6, 0]],
  frames: { N: { wall: 2 } }, storeys: { 2: [[13.73, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.2, 0, 0x4b4440]],
  panes: [...Y.map((y, k) => ['N', 0.6, 12.6, y, y + 2.9, 0.03, k ? FRENCH : WINDOW, 0, 3, k + 1]), ['N', 1.4, 3, 0, 2.7, 0.04, SHOP, SMALL], ['N', 3.4, 5.2, 0, 2.7, 0.04, SHOP, SMALL]],
  boxes: [
    ...Y.slice(1).flatMap((y) => [['N', 0.25, 13.73, y - 0.42, y + 0.05, 0, 1.3, ROSE], ...tubes('N', 0.25, 13.7, y, 1.28, 0xa9a49c, [0.45, 0.75])]), ['N', 0.25, 13.73, 18.55, 19.1, 0, 1.3, ROSE], ...tubes('N', 0.25, 13.7, 19.1, 1.28, 0xa9a49c, [0.35, 0.7]), ['N', 1, 9.5, 18.95, 21.2, -7, -2.6, PINK],
    ['N', 0.05, 5, 3.05, 4.3, 0, 1.2, 0xb51d2e], ['N', 5, 13.6, 3.05, 4.3, 0, 1.2, 0x2a2b2b], ['N', 4.9, 5.15, -0.7, 3.05, 0.8, 1.05, 0x8f9090], ['N', 1.25, 1.4, -0.7, 2.9, 0, 0.1, 0x202122],
  ],
  cloths: [['N', 1, 7.9, Y[3] + 2.45, 1.45, 1.1, 0xe4dfd2], ['N', 8.1, 12.6, Y[3] + 2.45, 1.45, 1, 0xe4dfd2]],
  boards: [['N', 0.05, 13.55, 3.07, 4.28, 1.22, 'sign', 0.35], ['N', 0.1, 1.2, 0, 2.9, 0.06, 'brands', 0.15], ['N', 5.6, 12.8, 0, 2.9, 0.05, 'inside', 0.35]],
  pictures: {
    sign: [700, 63, (g, w, h) => {
      ground(g, w, h, '#2a2b2b'), (g.fillStyle = '#b51d2e'), g.beginPath(), g.moveTo(0, 0), g.lineTo(w * 0.4, 0), g.lineTo(w * 0.33, h), g.lineTo(0, h), g.fill();
      ['ΕΛΑΣΤΙΚΑ', 'ΑΞΕΣΟΥΑΡ', 'ΑΝΑΡΤΗΣΕΙΣ', 'ΤΑΚΑΚΙΑ'].forEach((t, k) => says(g, t, 62, 11 + k * 14, 66, 'plain', 13, '#f2efec'));
      says(g, 'RODAMOTO', 285, h * 0.54, 270, 'slab', 52, '#f4f3f0'), (g.strokeStyle = '#4d4f50'), (g.lineWidth = 2), g.strokeText('RODAMOTO', 285, h * 0.54, 270);
      for (let x = 0; x < 5; x++) for (let y = 0; y < 5; y++) (g.fillStyle = (x + y) % 2 ? '#e9e8e4' : '#2a2b2b'), g.beginPath(), g.moveTo(448 + x * 13 + y * 8, y * 13), g.lineTo(461 + x * 13 + y * 8, y * 13), g.lineTo(469 + x * 13 + y * 8, y * 13 + 13), g.lineTo(456 + x * 13 + y * 8, y * 13 + 13), g.fill();
    }],
    // tyres are known by the colours of their boards
    brands: [96, 250, (g, w, h) => {
      ground(g, w, h, '#1f2022'); [['PIRELLI', '#e8c21c', '#b51d2e'], ['METZELER', '#2c55a8', '#fff'], ['BRIDGESTONE', '#26272a', '#fff'], ['MICHELIN', '#2454a4', '#fff'], ['DUNLOP', '#ecd21a', '#1b1b1d'], ['Continental', '#e08a1e', '#1b1b1d']].forEach(([t, b, c], k) => { (g.fillStyle = b), g.fillRect(6, 20 + k * 25, w - 12, 20), says(g, t, w / 2, 31 + k * 25, w - 18, 'plain', 14, c); });
      for (let x = 0; x < 5; x++) for (let y = 0; y < 4; y++) (g.fillStyle = (x + y) % 2 ? '#dddcd8' : '#1f2022'), g.fillRect(8 + x * 16, 180 + y * 16, 16, 16);
    }],
    inside: [430, 174, (g, w, h) => {
      ground(g, w, h, '#1c1a19'); for (let k = 0; k < 6; k++) (g.fillStyle = '#e9e4d4'), g.fillRect(30 + k * 68, 14, 34, 4);
      (g.fillStyle = '#a42030'), g.fillRect(196, 26, 36, 74); let s = 5; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
      for (let k = 0; k < 8; k++) { const x = 26 + k * 50; g.strokeStyle = '#6d6f71', g.lineWidth = 5; for (const d of [0, 27]) g.beginPath(), g.arc(x + d, h - 20, 11, 0, 7), g.stroke(); (g.fillStyle = ['#a42030', '#b9bcbe', '#3a3c3e', '#d0a51c'][Math.floor(4 * r())]), g.beginPath(), g.moveTo(x - 6, h - 40), g.lineTo(x + 14, h - 52), g.lineTo(x + 36, h - 42), g.lineTo(x + 22, h - 28), g.lineTo(x + 4, h - 28), g.fill(); }
    }],
  },
  glows: [['N', 8.5, 1.6, 3.4, 2, 1.8, 1.4]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '24_21': { 9801: office, 13439: flats, 13431: grey, 9805: moto } };
