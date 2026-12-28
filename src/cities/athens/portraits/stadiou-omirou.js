// Σταδίου with Ομήρου, measured on panoramas of December 2025 and, for the arcade on Ομήρου, of April 2022 (Mapillary 1019265803731001, 825440960317064, 1967337030482918, 1221100916594166, 1850530179185382, 5186923868027493, 7389552674419468).
// The house on the corner stood wrapped up in 2022, so its ground floor on Ομήρου is known only from afar. The Bank of Greece across the street is one of the famous buildings.
import { BIG, DOOR, OFFICE, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [-138, -286];
const row = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();

/* Σταδίου 21: offices behind upright fins, between a wall and a pier of concrete */
const RAW = 0x968f86, LEDGE = 0xa89a88, FIN = 0x8b7460, SHADE = 0x6f5a4c, GRANITE = 0x3b3937, PANEL = 0xb9ad9b, PLANT = 0x8a9d72;
const LOW = 3.3, TOP = 27.3, OMIROU = 25.16, SIDE = 5.35, PIER = 10.7;
const fins = (f, a, z, y0, y1, col = FIN, o = 0.42) => row(Math.floor((z - a) / 0.5) + 1, (k) => [[f, a + k * 0.5, a + k * 0.5 + 0.13, y0, y1, 0, o, col]]);
/** What goes round the corner: the ledges [from, to, how far out]. */
const LEDGES = [[LOW, 4.4, 0.75], [9.4, 9.8, 0.5], [12.5, 12.9, 0.5], [15.4, 15.75, 0.85], [17.4, 18.4, 0.5], [20.9, 21.3, 0.5], [23.7, 24.1, 0.5]];
/** The storeys behind them: [from, to, storey]. */
const GLASS = [[9.8, 12.5, 2], [12.9, 15.4, 3], [15.75, 17.4, 4], [18.4, 20.9, 5], [21.3, 23.7, 6], [24.1, TOP, 7]];
const FLOORS = [7.2, 10.1, 13, 15.9, 18.8, 21.7];
const hive = {
  name: 'stadiou-omirou fins', at: AT, seed: 28261, levels: 8, gf: 4.4, fh: 2.8, back: 0, first: 9, style: 5, paint: RAW,
  ring: [[12.3, -0.7, 1], [16.8, -3.6, 1], [15, -6.3, 1], [36.1, -20, 0], [43.5, -8.7, 2], [34.9, -3.1, 2], [36, -1.4, 2], [33, 0.5, 2], [29.4, -4.8, 2], [21.6, 0.2, 2], [25, 5.3, 0], [18.9, 9.3, 1]],
  frames: { L: { wall: 0 }, C: { wall: 1 }, O: { wall: 2 }, S: { wall: 11 }, Si: { wall: 11, from: [0.3, -3.4], to: [11.98, -3.4] }, Oi: { wall: 2, from: [0, -3.52], to: [27.1, -3.52] }, right: { wall: 11, from: [11.93, -3.4], to: [11.93, 0] }, far: { wall: 2, from: [0.05, 0], to: [0.05, -3.52] } },
  storeys: { 0: [[SIDE, 'blind']], 1: [[3.24, 'blind']], 2: [[OMIROU, 'blind']], 11: [[11.98, 'blind']] },
  plain: [...['L', 'C', 'O', 'S'].map((f) => [f, 0, null, LOW, 4.4, 0, RAW]), ['Si', 0, null, -1.2, LOW, 0, 0x5a554e], ['Oi', 0, 22, -1.2, LOW, 0, 0x4b4844], ['Oi', 22, null, -1.2, LOW, 0, 0xbdb6a9], ['right', 0, null, -1.2, LOW, 0, 0x5a554e], ['far', 0, null, -1.2, LOW, 0, 0x5a554e]],
  panes: [
    ...GLASS.flatMap(([a, z, k]) => [['S', 0.05, PIER, a, z, 0.03, BIG, OFFICE, 4, k], ['L', 0.05, SIDE - 0.05, a, z, 0.03, BIG, OFFICE, 2, k]]), ['S', 0.05, PIER, 4.4, 9.4, 0.03, BIG, OFFICE, 4, 1], ['L', 0.05, SIDE - 0.05, 4.4, 9.4, 0.03, BIG, OFFICE, 2, 1],
    ...[4.4, ...FLOORS].map((y, k) => ['O', 0.1, 24.6, y, y + 2.75, 0.03, BIG, OFFICE, 9, k + 1]),
    ['Si', 0.5, 4, -0.8, 2.9, 0.04, BIG, OFFICE, 2], ['Si', 4.6, 7.2, -0.8, 2.9, 0.04, DOOR], ['Si', 7.8, 11.2, -0.8, 2.9, 0.04, BIG, OFFICE, 2], ...[0.6, 5.9, 11.2, 16.5].map((u) => ['Oi', u, u + 4.7, -0.5, 2.9, 0.04, BIG, OFFICE, 3]),
  ],
  boxes: [
    ...LEDGES.flatMap(([a, z, o]) => [['S', 0, PIER, a, z, 0, o, LEDGE], ['L', 0, SIDE + o, a, z, 0, o, LEDGE]]),
    // the box on Σταδίου is one storey higher than the rest
    ['S', 0, 11.98, 23.6, TOP, -SIDE, 0, 0x37424c], ['S', -0.5, 11.98, TOP, 27.8, -SIDE - 0.1, 0.55, LEDGE], ['S', PIER, 11.98, LOW, 27.8, 0, 0.62, RAW],
    ...fins('S', 3, 10.6, 4.4, 9.4), ...fins('S', 0.05, 10.6, 9.8, 12.9), ...fins('S', 7.55, 10.6, 12.9, 15.4), ...fins('S', 0.05, 10.6, 18.4, 20.9), ...fins('S', 0.05, 6.3, 21.3, TOP),
    ...fins('S', 3.55, 7.1, 12.9, 15.4, 0xe9e6df, 0.45), ['S', 0.05, 3.3, 12.9, 15.4, 0.1, 0.42, PANEL], ['S', 0, 2.9, 7.9, 9.4, 0.04, 0.4, PANEL], ['S', 2.75, 2.95, 4.4, 9.4, 0, 0.45, SHADE],
    ...fins('L', 0.2, 5.3, 7.9, 15.4), ...fins('L', 0.2, 5.3, 18.4, TOP),
    ...fins('O', 0.1, 24.5, 4.4, 24, SHADE, 0.3), ...FLOORS.map((y) => ['O', 0, 24.7, y - 0.35, y, 0, 0.4, 0x85776a]), ['O', 0, 24.7, LOW, 4.4, 0, 0.42, LEDGE], ['O', 24.65, OMIROU, LOW, 24.8, 0, 0.45, RAW], ['O', 0, OMIROU, 24, 24.8, 0, 0.44, LEDGE],
    ...[0, 4.7, 10.98].map((u) => ['S', u, u + 1, -1.2, LOW, -1, -0.02, GRANITE]), ...[0.1, 5, 10, 15, 20, 24.14].map((u) => ['O', u, u + 1, -1.2, LOW, -1, -0.02, GRANITE]),
  ],
  rails: [['S', 0.1, PIER, 15.6, 0.95, 0.7, 'plant', PLANT], ['S', 0.1, PIER, 15.6, 0.75, 0.5, 'plant', PLANT], ['L', 0.1, SIDE + 0.6, 15.6, 0.95, 0.7, 'plant', PLANT], ['S', 6.6, PIER, 21.2, 0.9, 0.4, 'plant', PLANT], ['S', 6.6, PIER, 24, 0.9, 0.4, 'plant', PLANT], ['S', 0.1, 2.7, 4.3, 0.7, 0.5, 'plant', PLANT], ['L', 0.1, SIDE + 0.5, 4.3, 0.7, 0.5, 'plant', PLANT]],
  floors: [['S', [[0, 0], [11.98, 0], [11.98, -3.45], [0, -3.45]], LOW - 0.02, false, 0xb7b0a5], ['S', [[0, -3.4], [0.4, -3.4], [0.4, -SIDE], [0, -SIDE]], LOW - 0.03, false, 0xb7b0a5], ['O', [[0, 0], [OMIROU, 0], [OMIROU, -3.55], [0, -3.55]], LOW - 0.02, false, 0xb7b0a5]],
  boards: [['S', 0.07, 3.28, 12.95, 15.35, 0.45, 'closed']],
  pictures: { closed: [160, 120, (g, w, h) => { for (let k = 0; k < 6; k++) { const f = g.createLinearGradient((k * w) / 6, 0, ((k + 1) * w) / 6, 0); f.addColorStop(0, '#75695a'), f.addColorStop(0.35, '#c2b6a3'), f.addColorStop(1, '#8d806f'), (g.fillStyle = f), g.fillRect((k * w) / 6, 0, w / 6 + 1, h); } }] },
  glows: [['S', 6, -1.6, 3.4, 2, 1.7, 1.2]],
};

/* Ομήρου 4, the other end of the arcade that begins on Σταδίου, with the perfumery */
const DUSTY = 0xa89b88, WORN = 0x8f7f6c, PALE = 0xcac2b3, BAY = 14.62 / 8, up = (k) => 4.4 + k * 2.95, POSTS = [0, 5.9, 11.6];
const script = (g, x, y, wide, size) => says(g, 'Hondos Center', x, y, wide, 'didot', size, '#ef5fa0');
const lemos = {
  name: 'stadiou-omirou arcade', at: AT, seed: 28264, levels: 8, gf: 4.4, fh: 2.95, back: 0, first: 9, style: 5, paint: DUSTY,
  ring: [[48.4, -27.9, 0], [57, -14.7, 2], [54.9, -13.4, 2], [57.6, -9.1, 2], [59.8, -10.5, 2], [69.5, 4.4, 0], [58, 11.9, 0], [48.2, -3.1, 2], [49.8, -4.1, 2], [47.4, -7.9, 2], [45.1, -6.4, 0], [36.1, -20, 1]],
  frames: { Q: { wall: 11 }, in: { wall: 11, from: [0, -3.2], to: [14.62, -3.2] }, left: { wall: 11, from: [0.05, 0], to: [0.05, -3.2] }, right: { wall: 11, from: [14.57, -3.2], to: [14.57, 0] } },
  storeys: { 11: [[14.62, 'blind', { tint: DUSTY }]] },
  plain: [['in', 0, null, -1.4, 3.6, 0, 0x1b1a1c], ['left', 0, null, -1.4, 3.6, 0, 0xb5ab99], ['right', 0, null, -1.4, 3.6, 0, 0x3a3836], ['Q', 0, null, 3.55, 4.4, 0, DUSTY], ...row(7, (k) => [['Q', 0, null, up(k) + 0.2, up(k) + 1.05, 0.03, 0x85735f]])],
  panes: [...row(7, (k) => [['Q', 0, 14.62, up(k) + 1.1, up(k) + 2.7, 0.04, WINDOW, 0, 8, k + 1]]), ['in', 0.4, 5.2, -0.8, 2.3, 0.05, BIG, SMALL, 3], ['in', 6.2, 9.4, -0.8, 2.3, 0.05, BIG, SMALL, 2], ['in', 11.8, 14.2, -0.7, 2.3, 0.05, BIG, SMALL, 1]],
  boxes: [
    ...row(9, (k) => { const u = Math.min(14.32, Math.max(0, k * BAY - 0.15)); return [['Q', u, u + 0.3, 4.4, 25, 0, 0.36, k % 3 ? WORN : 0x998a77]]; }), ...row(8, (k) => [['Q', 0, 14.62, up(k) - 0.18, up(k) + 0.18, 0, 0.46, PALE]]), ...row(7, (k) => [['Q', 0, 14.62, up(k) + 0.55, up(k) + 0.6, 0.03, 0.09, 0x5f5143], ['Q', 0, 14.62, up(k) + 0.85, up(k) + 0.9, 0.03, 0.09, 0x5f5143]]),
    ['Q', 0, 14.62, 3.55, 4.22, 0, 0.3, 0xb9ad99], ...POSTS.flatMap((u) => [['Q', u, u + 0.32, -1.4, 3.55, -1.3, 0.02, PALE], ['Q', u + 0.4, u + 0.72, -1.4, 3.55, -1.3, 0.02, 0xbdb4a4]]),
    ...[[0.7, 3], [4.4, 5], [9.8, 2], [13.2, 4], [2.6, 5]].map(([u, k]) => ['Q', u, u + 0.8, up(k) + 0.35, up(k) + 0.95, 0.1, 0.5, 0xdcdad4]),
    // the cross stands out over the pavement
    ['Q', 11.3, 11.46, 2.35, 3.45, 0.55, 0.85, 0x1f8a4c], ['Q', 11.31, 11.45, 2.75, 3.05, 0.2, 0.55, 0x1f8a4c], ['Q', 11.31, 11.45, 2.75, 3.05, 0.85, 1.2, 0x1f8a4c], ['Q', 9.75, 11.1, -1, 2.95, -3.2, -2.9, 0x141416],
  ],
  floors: [['Q', [[0, 0], [14.62, 0], [14.62, -3.25], [0, -3.25]], 3.54, false, 0xb0a48e]],
  boards: [['Q', 6.8, 11.1, 3.7, 4.1, 0.33, 'stoa'], ['in', 0.3, 4.9, 2.45, 3.25, 0.05, 'shop', 0.7], ['Q', 9.85, 11, -0.8, 2.85, -2.87, 'tall', 0.7]],
  pictures: {
    stoa: [430, 40, (g, w, h) => { ground(g, w, h, '#b9ad99'), says(g, 'ΣΤΟΑ  ΜΙΧΑΗΛ  Κ.  ΛΕΜΟΥ', w / 2, h * 0.54, w * 0.94, 'plain', 27, '#63584a'); }],
    shop: [460, 80, (g, w, h) => { ground(g, w, h, '#17161a'), script(g, w / 2, h * 0.52, w * 0.9, 58); }],
    tall: [120, 380, (g, w, h) => { ground(g, w, h, '#141317'); for (const x of [0.28, 0.74]) g.save(), g.translate(w * x, h * 0.5), g.rotate(-Math.PI / 2), script(g, 0, 0, h * 0.9, 46), g.restore(); }],
  },
  glows: [['Q', 3, -1.2, 3.2, 2.2, 1.7, 1.6], ['Q', 8, -1.2, 3.2, 2.2, 1.8, 1.5]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_25': { 28261: hive, 28264: lemos } };
