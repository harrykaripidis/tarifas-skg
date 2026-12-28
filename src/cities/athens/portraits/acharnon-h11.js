// Αχαρνών 218, the glass corner of ΑΝΕΛΙΞΗ, with the Hotel Roy behind it. Seen on Mapillary 5496159610396387, 1071368850393886, 1068441953740980, 316999227234297 and 702674630932155 (April 2022).
// The map has the shop and the hotel as one house with one ring: that is why both are in this portrait. The photographs lie some 4 m off the map, so the map's walls count and the photographs give the proportions.
import { BIG, CLOTHES, DOOR, OFFICE, ground, says } from './draw.js';

const AT = [-563, -3081];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const LONG = 15.29, SIDE = 8.69, BASE = 7.1, RED = 10.6, EAVE = 16, TOP = 24.1, ROW = 1.35, COL = LONG / 13, RISE = ROW / COL;
const NAVY = 0x2b2f3c, FRAME = 0x2f4650, TEAL = 0x23544f, BEIGE = 0xddd2b8, CONCRETE = 0xbdb8ac;

const scribble = (g, x, y, w, h, n, seed, col) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = 3), g.beginPath(); for (let k = 0; k < n; k++) g.moveTo(x + w * r(), y + h * r()), g.bezierCurveTo(x + w * r(), y + h * r(), x + w * r(), y + h * r(), x + w * r(), y + h * r()); g.stroke(); };
const dashes = (g, x, y, w, h, seed, col) => { const r = dice(seed); g.fillStyle = col; for (let a = x; a < x + w; ) { const b = h * (0.4 + 0.7 * r()); g.fillRect(a, y, b, h), (a += b + h * 0.3); } };

/** cx: middle of the words, rx: middle of the rings, both in parts of the width */
const banner = (rx, cx, wide, address) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#a8344a'), f.addColorStop(1, '#b8475a'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#7c3040'), g.fillRect(0, h * 0.78, w, h * 0.22), (g.fillStyle = '#c98a90'), g.fillRect(0, h * 0.775, w, 2);
  g.strokeStyle = '#d3c6b4'; for (const [a, b, t] of [[0.27, 0.15, 5], [0.17, 0.09, 4], [0.08, 0.04, 3]]) (g.lineWidth = t), g.beginPath(), g.ellipse(w * rx, h * 0.36, h * a * 1.25, h * b * 1.2, 0.25, 0.5, 6), g.stroke();
  (g.fillStyle = '#d3c6b4'), g.beginPath(), g.arc(w * rx - h * 0.3, h * 0.22, h * 0.065, 0, 7), g.fill();
  says(g, 'ΑΝΕΛΙΞΗ', w * cx, h * 0.38, w * wide, 'plain', h * 0.34, '#ddd2c2', 800), says(g, 'φροντιστηριακός οργανισμός', w * cx, h * 0.64, w * wide, 'plain', h * 0.13, '#d8c4b8');
  if (address) says(g, 'www.anelixi.fro.gr', w * 0.14, h * 0.89, w * 0.2, 'plain', h * 0.12, '#d9c9c4'), says(g, 'ΑΝΕΛΙΞΗ Φροντιστηριακός Οργανισμός', w * 0.45, h * 0.89, w * 0.32, 'plain', h * 0.085, '#c9b0b0', 400); else dashes(g, w * 0.2, h * 0.84, w * 0.5, h * 0.09, 5, '#d0b4b4');
};
function sky(g, w, h) {
  const f = g.createLinearGradient(0, h, 0, 0); f.addColorStop(0, '#7f9fba'), f.addColorStop(1, '#9dbdd8'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  const r = dice(9); for (let k = 0; k < 13; k++) for (let j = 0; j < 4; j++) (g.fillStyle = r() > 0.5 ? `rgba(225,238,248,${0.16 * r()})` : `rgba(50,85,115,${0.2 * r()})`), g.fillRect((w * k) / 13, (h * j) / 4, w / 13 + 1, h / 4 + 1);
}
function shelf(g, w, h) {
  ground(g, w, h, '#b4c6bf'); const r = dice(6);
  for (let j = 0; j < 7; j++) for (let k = 0; k < 3; k++) { const a = 4 + (k * (w - 4)) / 3, b = 4 + (j * (h - 4)) / 7, c = (w - 4) / 3 - 4, d = (h - 4) / 7 - 4; (g.fillStyle = '#3f4c4d'), g.fillRect(a, b, c, d), (g.fillStyle = ['#d8d8d2', '#23262e', '#7c4a44', '#7f98a6'][Math.floor(r() * 4)]), g.beginPath(), g.ellipse(a + c * 0.5, b + d * 0.78, c * 0.34, d * 0.18, 0, 0, 7), g.fill(); }
}
function sign(g, w, h) { ground(g, w, h, '#dfe6e2'), says(g, 'Delikaris', w * 0.5, h * 0.42, w * 0.86, 'plain', h * 0.46, '#3a2f9c', 800), (g.fillStyle = '#c4654a'), g.fillRect(w * 0.12, h * 0.74, w * 0.38, h * 0.09), (g.fillStyle = '#c9b7a4'), g.fillRect(w * 0.5, h * 0.74, w * 0.34, h * 0.13); }
// The photographs in this window show runners: here there are only their panels.
const panels = (g, w, h) => { ground(g, w, h, '#15161b'), (g.fillStyle = '#a9adb4'), g.fillRect(w * 0.62, 0, w * 0.38, h), (g.fillStyle = '#7d2a2e'), g.fillRect(w * 0.2, h * 0.35, w * 0.2, h * 0.3); };
const gate = (g, w, h) => { ground(g, w, h, '#6d6a62'); for (let x = 0; x < w; x += 7) (g.fillStyle = '#d9d5c9'), g.fillRect(x, 0, 5, h); (g.fillStyle = '#c6c1b4'), g.fillRect(0, 2, w, 5), g.fillRect(0, h * 0.5, w, 4), g.fillRect(0, h - 7, w, 7); };
const grid = (cols, rows) => (g, w, h) => {
  const f = g.createLinearGradient(0, h, 0, h - 46 * 6); f.addColorStop(0, '#9dbdd8'), f.addColorStop(1, '#bdd6e8'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  g.fillStyle = '#2f4650'; for (let k = 0; k <= cols; k++) g.fillRect((w * k) / cols - 1.5, 0, 3, h); for (let k = 0; k <= rows; k++) g.fillRect(0, (h * k) / rows - 1.5, w, 3);
};
function brick(g, w, h) { ground(g, w, h, '#23232c'); const r = dice(3), b = h / 70; for (let j = 0; j < 70; j++) for (let k = -1; k < 3; k++) (g.fillStyle = ['#4a4a5a', '#565464', '#3d3d4c'][Math.floor(r() * 3)]), g.fillRect(((k + (j % 2) / 2) * w) / 2.5 + 1, j * b + 1, w / 2.5 - 2, b - 2); }
function pier(g, w, h) {
  ground(g, w, h, '#2b2f3c'), (g.fillStyle = '#2f6db0'), g.fillRect(w * 0.06, 6, w * 0.6, h * 0.085), g.fillRect(w * 0.06, h * 0.115, w * 0.6, h * 0.08);
  says(g, 'HOTEL', w * 0.36, h * 0.035, w * 0.4, 'plain', 11, '#f0f4f8'), says(g, 'ROY', w * 0.36, h * 0.07, w * 0.4, 'slab', 18, '#f0f4f8'), says(g, 'ΟΔΟΣ', w * 0.36, h * 0.137, w * 0.4, 'plain', 10, '#e6eef6'), says(g, 'ΑΧΑΡΝΩΝ', w * 0.36, h * 0.17, w * 0.52, 'plain', 12, '#e6eef6');
  says(g, '218', w * 0.45, h * 0.235, w * 0.3, 'plain', 13, '#e8e8f0'), scribble(g, w * 0.05, h * 0.3, w * 0.85, h * 0.28, 9, 71, '#a9acb4'), scribble(g, w * 0.05, h * 0.68, w * 0.9, h * 0.2, 7, 15, '#f0f0f0');
}
const street = (g, w, h) => { ground(g, w, h, '#2f6db0'), dashes(g, w * 0.12, h * 0.2, w * 0.7, h * 0.2, 8, '#e6eef6'), dashes(g, w * 0.12, h * 0.58, w * 0.7, h * 0.2, 13, '#e6eef6'); };
const roy = (g, w, h) => { ground(g, w, h, '#a9c3cc'); [...'HOTEL ROY'].forEach((c, k) => says(g, c, w / 2, (h * (k + 0.5)) / 9, w, 'plain', h / 9.5, '#1f6f78', 800)); };

const mix = (a, b, t) => [16, 8, 0].reduce((s, k) => s | (Math.round(((a >> k) & 255) * (1 - t) + ((b >> k) & 255) * t) << k), 0);
// The roof climbs from the side street up along the avenue: upright slices standing on the roof, since a house has only one height.
const SLICES = 24, thin = (6 * COL) / SLICES;
const slope = [...Array.from({ length: SLICES }, (_, k) => ['N', k * thin, (k + 1) * thin, EAVE, EAVE + (k + 0.5) * thin * RISE, -8.5, 0.04, mix(0x9dbdd8, 0xbdd6e8, k / SLICES)]), ['N', 6 * COL, LONG, EAVE, TOP, -8.5, 0.04, 0xbdd6e8]];
const steps = [1, 2, 3, 4, 5];
const bars = (f, wide, n, y0, y1, step, o, col) => [
  ...Array.from({ length: n + 1 }, (_, k) => { const u = (wide * k) / n; return [f, Math.max(0, u - 0.035), Math.min(wide, u + 0.035), y0, y1, 0, o, col]; }),
  ...Array.from({ length: Math.round((y1 - y0) / step) + 1 }, (_, k) => { const y = y0 + k * step; return [f, 0, wide, y - 0.03, y + 0.03, 0, o - 0.01, col]; }),
];
const lamps = (f, us) => us.flatMap((u) => [[f, u, u + 0.45, 6.75, 6.85, 0, 0.6, 0x17181c], [f, u, u + 0.4, 5.42, 5.5, 0, 0.45, 0x17181c]]);

const anelixi = {
  name: 'acharnon-h11 anelixi', at: AT, seed: 1488, levels: 4, gf: BASE, fh: (EAVE - BASE) / 3, back: 0, first: 9, paint: BEIGE, slab: [0.2, CONCRETE],
  ring: [[9.9, -2.7, 2], [8.8, 3, 1], [14.2, 3.9, 2], [15.6, -2.2, 1], [26.5, -0.6, 0], [24.6, 8.8, 2], [22.9, 8.5, 2], [22.5, 11.1, 2], [24.1, 11.5, 0], [23.2, 16.4, 2], [12.5, 14.3, 2], [13.7, 8.2, 2], [7.9, 7.3, 2], [6.9, 12.1, 0], [-3, 10.1, 1], [1.4, -4.6, 1]],
  frames: { G: { wall: 0 }, B: { wall: 1 }, P: { wall: 2 }, H: { wall: 3 }, N: { wall: 14 }, S: { wall: 15 }, C: { wall: 3, from: [9.9, 1], to: [10.98, 0] }, V: { wall: 3, from: [5.5, 1.95], to: [5.5, 1.1] }, U: { wall: 3, from: [5.46, 1.1], to: [5.46, 1.95] }, T: { wall: 3, from: [10.98, 0], to: [16.69, -0.33] } },
  storeys: { 0: [[5.8, 'blind']], 1: [[5.49, 'blind']], 2: [[6.25, 'blind']], 3: [[10.98, 'blind']], 14: [[LONG, 'blind']], 15: [[SIDE, 'blind']] },
  worn: { P: 0.5, G: 0.4 },
  plain: [['N', 0, null, -0.8, BASE, 0, NAVY], ['S', 0, null, -0.8, BASE, 0, NAVY], ['G', 0, null, -0.8, BASE, 0, BEIGE], ['B', 0, null, -0.8, BASE, 0, BEIGE], ['P', 0, null, -0.8, BASE, 0, BEIGE], ['H', 0, null, -0.8, BASE, 0, 0x17181a], ['C', 0, null, 4.9, 16.2, 0, 0x7f9fb0]],
  panes: [['N', 1.1, 3.8, 0.1, 5.2, 0.04, BIG, CLOTHES], ['N', 4.6, 7.3, 2.7, 5.2, 0.04, BIG, CLOTHES], ['N', 4.9, 7, 0, 2.65, 0.04, DOOR], ['N', 8.1, 11, 0.1, 5.2, 0.04, BIG, CLOTHES], ['N', 11.7, 14.5, 0.1, 5.2, 0.04, BIG, CLOTHES], ['S', 0.4, 3.3, 0.1, 5.2, 0.04, BIG, CLOTHES], ['S', 3.8, 7.4, 0.1, 5.2, 0.04, BIG, CLOTHES],
    ['H', 7.2, 9.3, 2.3, 4.1, 0.05, BIG, OFFICE, 2], ['H', 3.2, 5.3, 2.3, 4.1, 0.05, BIG, OFFICE, 2]],
  boxes: [
    ...slope, ...bars('N', LONG, 13, RED, EAVE, ROW, 0.09, FRAME), ...bars('S', SIDE, 7, RED, EAVE, ROW, 0.09, FRAME),
    ['N', 5 * COL, 7 * COL, RED + 2 * ROW, RED + 5 * ROW, 0, 0.1, 0x1b2126],
    ...lamps('N', [0.9, 4.4, 8, 11.6]), ...lamps('S', [1.2, 4.2, 6.9]),
    ['H', 0, 9.9, 4.9, 16.2, 0, 1, 0x7f9fb0], ...bars('H', 9.9, 8, 4.95, 16.15, 1.4, 1.06, TEAL), ...bars('C', 1.47, 2, 4.95, 16.15, 1.4, 0.06, TEAL),
    ...[7.2, 3.2].flatMap((u) => [['H', u - 0.1, u + 2.2, 2.15, 2.3, 0, 0.3, 0xb9b6ae], ...[0.1, 0.8, 1.5].map((a) => ['H', u + a, u + a + 0.5, 2.3, 2.5, 0.08, 0.28, 0x7a4a86])]),
    ['T', 0, 5.71, -0.4, 0.35, -0.12, 0, 0xd6d2c6], ['T', 0.05, 0.85, -0.2, 1.75, 0.03, 0.4, 0x6f726c],
    ['B', 1, 1.8, 8.4, 9.4, 0, 0.03, 0x3b4146], ['B', 3.6, 4.4, 8.4, 9.4, 0, 0.03, 0x3b4146], ['B', 1, 1.8, 12, 13, 0, 0.03, 0x3b4146], ['B', 3.6, 4.4, 12, 13, 0, 0.03, 0x3b4146],
  ],
  rounds: [['N', 6 * COL, 0.05, COL * 0.98, RED + 2.9 * ROW, RED + 3.9 * ROW, CONCRETE, -90, 90], ['N', 6 * COL, 0.45, 0.2, RED + 2 * ROW, RED + 2.9 * ROW, CONCRETE], ['N', 6 * COL, 0.45, 0.2, RED + 3.9 * ROW, RED + 5 * ROW, CONCRETE]],
  floors: [['H', [[0, 0], [10.98, 0], [9.9, 1], [0, 1]], 4.88, false, 0x26292a]],
  rails: [['N', 4.5, 8.5, -0.1, 0.95, 4.6, 'bars', 0x2c3230]],
  boards: [
    ['N', 0, LONG, BASE, RED, 0.06, 'long'], ['S', 0, SIDE, BASE, RED, 0.06, 'short'], ['N', 0, LONG, RED, EAVE, 0.05, 'sky'], ['S', 0, SIDE, RED, EAVE, 0.05, 'sky'],
    ['N', 6 * COL, LONG, EAVE, TOP, 0.06, 'high'], ...steps.map((c) => ['N', c * COL, (c + 1) * COL, EAVE, EAVE + c * ROW, 0.06, `step${c}`]),
    ...[1.2, 8.3, 12.6].map((u) => ['N', u, u + 1.3, 0.2, 2.5, 0.07, 'shelf', 0.2]), ['S', 5.95, 7.25, 0.2, 2.5, 0.07, 'shelf', 0.2], ['S', 0.6, 2.4, 0.2, 2.9, 0.07, 'panels'], ['S', 3.3, 3.8, 0, 5.2, 0.07, 'brick'],
    ['N', 4.65, 7.25, 3.5, 4.75, 0.09, 'sign', 0.5], ['T', 0.85, 5.71, 0.35, 2.4, 0.02, 'gate'],
    ...[3.8, 7.3, 11].map((u) => ['N', u, u + (u > 10 ? 0.7 : 0.8), 0, 5.2, 0.07, 'brick']), ['N', 0.02, 1.08, 0, 4, 0.03, 'pier'], ['S', 7.95, 8.6, 3.25, 3.6, 0.04, 'street'],
    ['V', 0, 0.85, 6.4, 15, 0, 'roy'], ['U', 0, 0.85, 6.4, 15, 0, 'roy'],
  ],
  pictures: { long: [700, 160, banner(0.22, 0.53, 0.42, true)], short: [440, 177, banner(0.5, 0.5, 0.62, false)], sky: [260, 92, sky], shelf: [130, 230, shelf], sign: [260, 125, sign], panels: [90, 135, panels], gate: [340, 144, gate], high: [280, 276, grid(7, 6)], ...Object.fromEntries(steps.map((c) => [`step${c}`, [40, 46 * c, grid(1, c)]])), brick: [70, 420, brick], pier: [110, 400, pier], street: [66, 36, street], roy: [48, 480, roy] },
  glows: [['N', 7, 1.3, 6, 3, 2, 1], ['S', 4, 1.2, 4, 2.6, 2, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_14': { 1488: anelixi } };
