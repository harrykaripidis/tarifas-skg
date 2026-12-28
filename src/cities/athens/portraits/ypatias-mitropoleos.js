// Υπατίας with Μητροπόλεως, beside the cathedral. Measured on Mapillary 1119200383443677, 834018902838282, 1362922175573934, 1367009107772928, 1594922784842779, 1750599412283660 and 1367729047815262 (December 2025),
// and on 408942517349937 and 513650547033001 (April 2022) for the storeys above, which the later ones see only from close under the canopy.
// The panoramas stand several metres off their true place, so widths are fitted to the walls of the map.
import { BIG, CAFE, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-348, 11];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const YELLOW = 0xf6da74, WHITE = 0xeeece4, CANOPY = 0xe6e1d4;

function shopWindow(g, w, h) {
  ground(g, w, h, '#4f6157'), (g.fillStyle = '#d9ddd5'), g.fillRect(w * 0.03, h * 0.06, w * 0.94, h * 0.76);
  (g.fillStyle = '#2b2826'), g.fillRect(w * 0.03, h * 0.06, w * 0.36, h * 0.76);
  const r = dice(11); g.strokeStyle = '#8e2a26'; g.lineWidth = 1.5;
  for (let k = 0; k < 11; k++) { const x = w * (0.06 + 0.029 * k), y = h * (0.25 + 0.42 * r()); g.beginPath(), g.moveTo(x, h * 0.06), g.lineTo(x, y), g.stroke(), (g.fillStyle = '#c4201f'), g.beginPath(), g.arc(x, y, w * 0.014, 0, 7), g.fill(); }
  for (let y = 0; y < 4; y++) { (g.fillStyle = '#b3b8b0'), g.fillRect(w * 0.42, h * (0.24 + 0.17 * y), w * 0.52, 4); for (let k = 0; k < 6; k++) (g.fillStyle = ['#23262a', '#f7f6f2', '#8a6b4c', '#3b93c4', '#c9b48a'][(k * 3 + y) % 5]), g.fillRect(w * (0.44 + 0.083 * k), h * (0.24 + 0.17 * y) - h * (0.05 + 0.02 * ((k * 5 + y) % 4)), w * (0.025 + 0.012 * ((k + y) % 3)), h * (0.05 + 0.02 * ((k * 5 + y) % 4))); }
  (g.fillStyle = '#4f6157'), g.fillRect(w * 0.39, 0, w * 0.025, h), g.fillRect(w * 0.74, 0, w * 0.02, h), g.fillRect(0, h * 0.82, w, h * 0.18);
  (g.strokeStyle = '#3e4d45'), (g.lineWidth = 2); for (const x of [0.04, 0.42, 0.77]) g.strokeRect(w * x, h * 0.86, w * 0.2, h * 0.1);
}
function museumDoor(g, w, h) {
  ground(g, w, h, '#6f8a7c'); for (const x of [0.07, 0.54]) for (const [y, a] of [[0.1, 0.56], [0.72, 0.22]]) (g.fillStyle = a > 0.3 ? '#2c3331' : '#5d776a'), g.fillRect(w * x, h * y, w * 0.39, h * a);
  (g.fillStyle = '#4b6156'), g.fillRect(w * 0.49, 0, 3, h);
}
function callas(g, w, h) { ground(g, w, h, '#d3aa3c'); says(g, 'MARIA', w * 0.24, h * 0.17, w * 0.4, 'plain', h * 0.21, '#191919', 500), says(g, 'CALLAS', w * 0.5, h * 0.5, w * 0.96, 'plain', h * 0.45, '#191919', 800), says(g, 'Museum', w * 0.72, h * 0.85, w * 0.5, 'plain', h * 0.21, '#191919'); }
function divina(g, w, h) { ground(g, w, h, '#4a423d'); says(g, 'café', w * 0.72, h * 0.3, w * 0.4, 'brush', h * 0.2, '#f1eeea'), says(g, 'LaDivina', w * 0.54, h * 0.56, w * 0.8, 'plain', h * 0.23, '#f1eeea'); }
function banner(g, w, h) { // the real one is a portrait photograph: only its darks and lights stand here
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#15181a'), f.addColorStop(0.5, '#5c6462'), f.addColorStop(1, '#22282a'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  g.save(), g.translate(w * 0.27, h * 0.58), g.rotate(-Math.PI / 2), says(g, 'WELCOME', 0, 0, h * 0.74, 'plain', w * 0.4, '#e6d43c', 800), g.restore();
}

const museumWindows = [[7.4, 8.7], [9.9, 11.2], [13.1, 14.4]];
const framed = (f, u0, u1, y0, y1, o = 0) => [[f, u0 - 0.2, u1 + 0.2, y0 - 0.2, y1 + 0.2, o, o + 0.06, WHITE]];
const museum = {
  name: 'ypatias-mitropoleos museum', at: AT, seed: 31826, levels: 3, gf: 6.8, fh: 4.8, back: 0, first: 3, sun: false, paint: YELLOW, slab: [0.2, WHITE],
  ring: [[-10.1, -20, 2], [6.3, -19.8, 1], [4.2, -6.5, 1], [-10.9, -8.9, 0]],
  frames: { R: { wall: 0 }, E: { wall: 1 }, M: { wall: 2 } },
  storeys: { 0: [[16.38, 'blind']], 1: [[13.41, 'blind']], 2: [[15.25, 'blind']] },
  plain: [['M', 0, null, -0.8, 6.8, 0, YELLOW], ['R', 0, null, -0.8, 6.8, 0, YELLOW], ['E', 0, null, -0.8, 6.8, 0, YELLOW]],
  panes: [
    ...museumWindows.flatMap(([a, b]) => [['M', a, b, 5.2, 6, 0.08, BIG, OFFICE, 2], ['M', a, b, 7.8, 10.1, 0.08, BIG, OFFICE, 2, 1], ['M', a, b, 12.5, 14.7, 0.08, BIG, OFFICE, 2, 2]]),
    ['M', 1.7, 3.2, 5.2, 6, 0.08, BIG, OFFICE, 2], ['M', 0.6, 2, 7.9, 10.5, 1.28, BIG, OFFICE, 2, 1], ['M', 2.8, 4.2, 7.9, 10.5, 1.28, BIG, OFFICE, 2, 1], ['M', 0.6, 1.9, 12.5, 14.9, 0.08, BIG, OFFICE, 2, 2], ['M', 3.4, 4.7, 12.5, 14.9, 0.08, BIG, OFFICE, 2, 2],
    ['R', 2, 14.6, 0, 2.9, 0.05, BIG, CAFE, 5], ...[1.6, 6, 9.4, 12.6].flatMap((u) => [['R', u, u + 1.9, 4.7, 5.8, 0.08, BIG, OFFICE, 2], ['R', u, u + 1.4, 7.9, 10, 0.08, BIG, OFFICE, 2, 1], ['R', u, u + 1.4, 12.6, 14.7, 0.08, BIG, OFFICE, 2, 2]]),
  ],
  boxes: [
    ['M', 0, 15.25, 4.2, 4.6, 0, 2.1, CANOPY],
    ...museumWindows.flatMap(([a, b]) => [...framed('M', a, b, 5.2, 6), ...framed('M', a, b, 7.8, 10.1), ...framed('M', a, b, 12.5, 14.7), ['M', a - 0.3, b + 0.3, 10.35, 10.5, 0, 0.22, WHITE]]),
    ...framed('M', 1.7, 3.2, 5.2, 6), ...framed('M', 0.6, 1.9, 12.5, 14.9), ...framed('M', 3.4, 4.7, 12.5, 14.9),
    ['M', 0, 4.9, 6.9, 11.8, 0, 1.2, YELLOW], ['M', 0, 4.9, 6.9, 7.25, 1.2, 1.32, WHITE], ['M', 0, 4.9, 11.5, 11.8, 1.2, 1.32, WHITE], ...framed('M', 0.6, 2, 7.9, 10.5, 1.2), ...framed('M', 2.8, 4.2, 7.9, 10.5, 1.2),
    ['M', 6.2, 15.25, 6.95, 7.15, 0, 0.15, WHITE], ['M', 0, 15.25, 15.8, 16.4, 0, 0.55, WHITE], ['R', 0, 16.38, 15.8, 16.4, 0, 0.4, WHITE], ['E', 0, 13.4, 15.85, 16.35, 0, 0.3, WHITE],
    ['M', 1.1, 5.7, -0.8, 3.65, 0, 0.08, WHITE], ['M', 7, 11.2, -0.8, 3.65, 0, 0.08, WHITE], ['M', 12.8, 14.75, -0.8, 3.35, 0, 0.08, WHITE],
    ...[1.6, 6, 9.4, 12.6].flatMap((u) => [...framed('R', u, u + 1.9, 4.7, 5.8), ...framed('R', u, u + 1.4, 7.9, 10), ...framed('R', u, u + 1.4, 12.6, 14.7)]),
    ...[0.85, 1.6, 2.35, 3.9].flatMap((y) => [[0, 1.1], [5.7, 7], [11.2, 12.8]].map(([a, b]) => ['M', a, b, y, y + 0.03, 0, 0.015, 0xb2943a])),
    ['M', 14.95, 15.1, -0.8, 4.2, 0, 0.14, 0xd9b845], ['E', 2.3, 3.3, -0.3, 1.95, 0, 0.75, 0x1d3f7c], ['E', 2.2, 3.4, 1.95, 2.45, 0, 0.85, 0xf0b21d],
  ],
  rounds: [['M', 4.9, 0, 1.2, 6.9, 11.8, YELLOW, 0, 90], ['M', 4.9, 0, 1.32, 6.9, 7.25, WHITE, 0, 90], ['M', 4.9, 0, 1.32, 11.5, 11.8, WHITE, 0, 90]],
  rails: [['M', 0.05, 5.3, 11.8, 0.95, 1.15, 'ornate', 0xe9e6dc]],
  cloths: [['R', 1.2, 8, 4.1, 3.2, 0.9, 0xb9b2a2], ['R', 8.4, 15.2, 4.1, 3.2, 0.9, 0xb9b2a2]],
  boards: [['M', 1.5, 5.3, 0.1, 3.1, 0.1, 'window', 0.15], ['M', 7.3, 10.9, 0.1, 3.1, 0.1, 'window', 0.15], ['M', 13.05, 14.5, 0, 2.9, 0.1, 'door', 0.05], ['M', 11.3, 12.7, 1.35, 2.15, 0.03, 'callas'], ['M', 5.85, 6.85, 1.2, 1.95, 0.04, 'divina'],
    ['E', 0.35, 1.9, 0.2, 4.1, 0.05, 'banner'], ['E', 2.3, 3.3, 2, 2.4, 0.87, 'atm', 0.6], ['E', 2.45, 3.15, 0.8, 1.7, 0.77, 'machine', 0.2]],
  pictures: { window: [456, 360, shopWindow], door: [145, 290, museumDoor], callas: [182, 104, callas], divina: [130, 98, divina], banner: [155, 390, banner], atm: plate(110, 44, '#f0b21d', [['ATM', 0.54, 'plain', 36, '#1a2f66']]), machine: [70, 90, (g, w, h) => { ground(g, w, h, '#8d949b'), (g.fillStyle = '#1b2a44'), g.fillRect(w * 0.15, h * 0.1, w * 0.7, h * 0.4), (g.fillStyle = '#33383d'), g.fillRect(w * 0.25, h * 0.62, w * 0.5, h * 0.2); }] },
  glows: [['M', 9, 1.2, 3, 2.2, 1.9, 0.9], ['M', 3.4, 1.2, 3, 2.2, 1.9, 0.9]],
};

const SILVER = 0xc9cdd0, SLATE = 0x9aa3ad, CONCRETE = 0xa9a6a1;
function eseeSign(g, w, h) {
  ground(g, w, h, '#dfe2e4'); for (const x of [0.105, 0.895]) says(g, 'ΕΣΕΕ', w * x, h * 0.52, w * 0.18, 'plain', h * 0.52, '#2f86d1', 800);
  says(g, 'ΕΛΛΗΝΙΚΗ ΣΥΝΟΜΟΣΠΟΝΔΙΑ', w * 0.5, h * 0.34, w * 0.54, 'plain', h * 0.27, '#2b3a4e'), says(g, 'ΕΜΠΟΡΙΟΥ & ΕΠΙΧΕΙΡΗΜΑΤΙΚΟΤΗΤΑΣ', w * 0.5, h * 0.69, w * 0.56, 'plain', h * 0.25, '#2b3a4e');
}
const grille = (g, w, h) => { ground(g, w, h, '#98a3b0'); for (let y = 0, k = 0; y < h; y += 7, k++) for (let x = (k % 2) * 5; x < w; x += 10) (g.fillStyle = '#7d8996'), g.fillRect(x, y, 7, 3); };
const five = [0, 1, 2, 3, 4].map((k) => 6 + 3.25 * k);
const esee = {
  name: 'ypatias-mitropoleos esee', at: AT, seed: 31812, levels: 6, gf: 6, fh: 3.25, back: 0, first: 9, sun: false, paint: 0xe3e1dc, slab: [0.2, WHITE],
  ring: [[6.3, -19.8, 2], [17.4, -19.4, 0], [16.5, -9.8, 1], [4.9, -11.3, 0]],
  frames: { B: { wall: 0 }, F: { wall: 2 } },
  storeys: { 0: [[11.1, 'blind', { tint: CONCRETE }]], 2: [[11.69, 'blind']] },
  plain: [['F', 0, null, -0.8, 6, 0, 0xd9d2c2], ['B', 0, null, -0.8, 6, 0, CONCRETE]],
  panes: [['F', 1.7, 9.9, 0, 3.9, 0.05, BIG, OFFICE, 3], ...five.flatMap((y, k) => [['F', 0.6, 5.7, y + 1, y + 2.75, 0.05, BIG, OFFICE, 5, k + 1], ['F', 6, 11.1, y + 1, y + 2.75, 0.05, BIG, OFFICE, 5, k + 1], ['B', 2, 3.5, y + 0.9, y + 2.9, 0.05, BIG, OFFICE, 2, k + 1], ['B', 7, 8.9, y + 0.9, y + 2.7, 0.05, BIG, OFFICE, 2, k + 1]]),
    ['B', 2, 3.5, 3.3, 5, 0.05, BIG, OFFICE, 2], ['B', 7, 8.9, 3.3, 5, 0.05, BIG, OFFICE, 2], ['B', 2.9, 3.6, 0, 2.3, 0.05, DOOR]],
  boxes: [
    ['F', 0.2, 11.5, 4.35, 5.8, 0, 0.45, 0xdfe2e4], ['F', 1.45, 1.7, -0.8, 4.35, 0, 0.12, SLATE], ['F', 9.9, 10.15, -0.8, 4.35, 0, 0.12, SLATE], ['F', 1.7, 9.9, 3.9, 4.35, 0, 0.12, SLATE],
    ...five.flatMap((y) => [['F', 0.3, 11.4, y - 0.12, y + 0.18, 0, 0.5, WHITE], ['F', 0.3, 11.4, y + 0.55, y + 0.8, 0.3, 0.42, WHITE], ['B', 0, 11.1, y - 0.45, y + 0.15, 0, 0.12, 0xb9b9b8]]),
    ['F', 5.72, 5.98, 6, 22.2, 0, 0.6, WHITE], ['F', 0.1, 0.5, 6, 22.2, 0, 0.55, WHITE], ['F', 11.2, 11.6, 6, 22.2, 0, 0.55, WHITE], ['F', 0, 11.69, 21.9, 22.5, 0, 0.6, WHITE],
    ['B', 0, 9.2, 2.6, 3.2, 0, 0.12, 0xb9b9b8], ['B', 9.6, 10.6, -0.8, 22.25, 0, 0.25, SILVER], ['B', 5.7, 6.5, 2.7, 3.3, 0.12, 0.5, 0xd9d9d4], ['F', 5.8, 5.9, 22.5, 25, -0.3, -0.2, 0xe6e6e6],
  ],
  rails: [['B', 1.95, 3.55, 3.3, 1.7, 0.12, 'bars', 0x2c2b2a], ['B', 6.95, 8.95, 3.3, 1.7, 0.12, 'bars', 0x2c2b2a]],
  boards: [['F', 0.25, 11.45, 4.4, 5.75, 0.48, 'sign', 0.25], ['F', 0.3, 1.42, 0, 4.3, 0.05, 'grille'], ['F', 10.2, 11.35, 0, 4.3, 0.05, 'grille']],
  pictures: { sign: [690, 84, eseeSign], grille: [110, 400, grille] },
  glows: [['F', 5.8, 1, 3.6, 4, 2.2, 0.8]],
};

const HOTEL = 0xe2e0da, GREY = 0x8e8d8b, GREEN = 0x1f5a3c;
const four = [0, 1, 2, 3].map((k) => 4.4 + 3.2 * k);
const upright = (g, w, h) => { ground(g, w, h, '#e9eef0'); [...'METROPOLIS'].forEach((c, k) => says(g, c, w / 2, h * (0.055 + 0.0988 * k), w * 0.8, 'plain', h * 0.085, '#5b9fc4', 800)); };
const hotel = {
  name: 'ypatias-mitropoleos hotel', at: AT, seed: 31808, levels: 5, gf: 4.4, fh: 3.2, back: 0, first: 1, sun: false, paint: HOTEL, slab: [0.2, GREY], flats: { rail: 'wall', iron: GREY, cloth: false },
  ring: [[-10.1, -20, 0], [-10.9, -8.9, 1], [-21, -10.2, 1], [-20.1, -18.2, 2]],
  frames: { H: { wall: 1 }, W: { wall: 2 }, G: { wall: 3 }, east: { wall: 1, from: [6.9, 2.1], to: [6.9, 1.4] }, west: { wall: 1, from: [6.8, 1.4], to: [6.8, 2.1] } },
  storeys: { 1: [[10.18, 'blind']], 2: [[4.6, 'flats'], [8.05, 'blind']], 3: [[10.16, 'flats', { rail: 'none' }]] },
  plain: [['H', 0, 6.6, -0.8, 4.4, 0, 0xd8d5cd], ['H', 6.6, null, -0.8, 4.4, 0, 0xdedcd6], ['W', 0, null, -0.8, 4.4, 0, 0xd8d5cd], ['G', 0, null, -0.8, 4.4, 0, 0xd8c6a4]],
  panes: [
    ['H', 1.6, 3.4, 0.1, 2.7, 0.07, BIG, CAFE, 2], ['H', 4.2, 6, 0.8, 2.7, 0.07, BIG, CAFE], ['H', 6.9, 7.9, 0.9, 2.7, 0.05, SHOP, SMALL], ['H', 8.6, 9.7, 0, 2.9, 0.09, DOOR],
    ['W', 0.8, 3, 0.3, 2.8, 0.07, BIG, CAFE, 2], ['W', 4.4, 6.8, 0.3, 2.8, 0.07, BIG, CAFE, 2], ['G', 1.8, 2.6, 0, 2.2, 0.05, DOOR], ['G', 4.3, 6, 0.9, 2.8, 0.07, BIG, CAFE], ['G', 7.2, 8.9, 0.9, 2.8, 0.07, BIG, CAFE],
    ...four.flatMap((y, k) => [['H', 7.2, 9.7, y + 1.05, y + 2.7, 1.04, BIG, OFFICE, 2, k + 1], ['H', 1, 2.4, y + 0.1, y + 2.4, 0.05, WINDOW, 0, 1, k + 1], ['H', 4.6, 5.8, y + 0.1, y + 2.4, 0.05, WINDOW, 0, 1, k + 1], ['W', 5, 6.6, y + 0.1, y + 2.4, 0.05, WINDOW, 0, 1, k + 1]]),
  ],
  boxes: [
    ['H', 0.1, 6.6, 3.4, 4.4, 0, 0.1, 0x55565a], ['H', 1.5, 3.5, -0.3, 2.85, 0, 0.05, GREEN], ['H', 4.1, 6.1, -0.3, 2.85, 0, 0.05, GREEN], ['H', 8.4, 9.9, -0.8, 3.1, 0, 0.07, WHITE], ['H', 7, 7.8, 3.2, 3.85, 0, 0.4, 0xe4e4e0],
    ['W', 0.7, 3.1, -0.3, 2.95, 0, 0.05, GREEN], ['W', 4.3, 6.9, -0.3, 2.95, 0, 0.05, GREEN], ['G', 4.2, 6.1, -0.3, 2.95, 0, 0.05, GREEN], ['G', 7.1, 9, -0.3, 2.95, 0, 0.05, GREEN], ['G', 0.5, 1.5, 2.6, 3.35, 0, 0.4, 0xe4e4e0], ['G', 2.1, 3.1, 2.6, 3.35, 0, 0.4, 0xe4e4e0], ['G', 3.3, 3.9, -0.8, 4.4, 0, 0.12, 0xcfbb96],
    ['H', 6.6, 10.18, 4.4, 17.2, 0, 1, HOTEL],
    ...[...four, 17.2].flatMap((y) => [['H', 0, 6.6, y - 0.1, y + 0.55, 0, 1.2, GREY], ['W', 4.6, 8.05, y - 0.1, y + 0.55, 0, 1.2, GREY]]), ...four.flatMap((y) => [['H', 6.6, 10.18, y - 0.1, y + 0.95, 1, 1.12, GREY], ['H', 2.9, 3.7, y + 1.75, y + 2.35, 0, 0.35, 0xe9e9e4], ['H', 3.8, 4.5, y + 1.75, y + 2.35, 0, 0.35, 0xe9e9e4]]),
    ['H', 6.6, 10.18, 17.1, 17.7, 0, 1.12, GREY], ...[0.3, 5, 9.9].flatMap((u) => [['H', u, u + 0.08, 17.2, 19.8, -0.1, 0, 0x4a4a4a]]), ['H', 0.3, 9.98, 19.72, 19.8, -0.1, 0, 0x4a4a4a],
    ['east', 0, 0.7, 6.2, 12.2, -0.1, 0, 0xe9eef0], ['H', 6.8, 6.9, 7, 7.1, 1.1, 1.45, 0x555555], ['H', 6.8, 6.9, 11.2, 11.3, 1.1, 1.45, 0x555555],
  ],
  rounds: [...four, 17.2].map((y) => ['H', 0, 0, 1.2, y - 0.1, y + 0.55, GREY, -90, 0]),
  rails: [...four, 17.2].flatMap((y) => [['H', 0, 6.6, y + 0.55, 0.45, 1.12, 'bars', 0x26262a]]),
  cloths: [['H', 0.7, 6.5, 3.9, 1.7, 1, 0xa9cf7c], ['W', 0.5, 7.4, 3.8, 1.8, 0.8, 0x2f6b4a]],
  boards: [['H', 8.2, 10, 3.35, 4.05, 0.12, 'name', 0.35], ['east', 0.03, 0.67, 6.25, 12.15, 0.03, 'upright', 0.4], ['west', 0.03, 0.67, 6.25, 12.15, 0.03, 'upright', 0.4]],
  pictures: { name: plate(220, 86, '#34363b', [['METROPOLIS', 0.32, 'plain', 32, '#eceae4'], ['HOTEL', 0.72, 'plain', 32, '#eceae4']]), upright: [60, 553, upright] },
  glows: [['H', 4, 1.2, 3, 2.4, 2, 1.1], ['H', 9.1, 1, 2, 1.5, 2.2, 0.8]],
  street: [['bush', 'H', 7.6, 1, 0.8], ['bush', 'H', 10.1, 1, 0.8]],
};

const NET = 0xcfc3ac;
/** The net carries a print of the front that it hides. */
const net = (n, seed) => (g, w, h) => {
  ground(g, w, h, '#cfc3ac'); const r = dice(seed), b = w / n;
  for (let y = 0; y < 4; y++) { const top = h * (0.05 + 0.245 * y); (g.fillStyle = '#b5a88f'), g.fillRect(0, top + h * 0.2, w, h * 0.012), (g.fillStyle = '#ddd2bc'), g.fillRect(0, top + h * 0.212, w, h * 0.008);
    for (let k = 0; k < n; k++) (g.fillStyle = '#ddd2bc'), g.fillRect(b * (k + 0.26), top - 4, b * 0.48, h * 0.165), (g.fillStyle = '#a79b85'), g.fillRect(b * (k + 0.33), top, b * 0.34, h * 0.155), (g.fillStyle = '#c3b69e'), g.fillRect(b * (k + 0.49), top, b * 0.02, h * 0.155); }
  for (let k = 0; k < 16; k++) (g.fillStyle = k % 2 ? 'rgba(255,250,235,.13)' : 'rgba(80,70,55,.09)'), g.fillRect(w * r(), 0, 3 + w * 0.05 * r(), h);
};
const scribbles = (seed) => (g, w, h) => {
  ground(g, w, h, '#83908a'); const r = dice(seed);
  for (let k = 0; k < 9; k++) (g.fillStyle = ['#6f8d7f', '#7f738f', '#9aa19b', '#5f6f78'][k % 4]), g.fillRect(w * r(), h * r() * 0.5, w * 0.15, h * 0.7);
  g.lineJoin = 'round'; for (let k = 0; k < Math.round(w / 85); k++) { const x = 20 + k * 85, c = ['#d9dedb', '#3f9fc0', '#6d3a63', '#2c2e33'][k % 4]; g.beginPath(), g.moveTo(x, h * 0.75); for (let j = 1; j < 8; j++) g.lineTo(x + j * 9, h * (j % 2 ? 0.15 + 0.45 * r() : 0.45 + 0.4 * r())); (g.strokeStyle = '#22252a'), (g.lineWidth = 17), g.stroke(), (g.strokeStyle = c), (g.lineWidth = 10), g.stroke(); }
  (g.strokeStyle = '#b03a3a'), (g.lineWidth = 2); for (let k = 0; k < 5; k++) g.beginPath(), g.moveTo(w * r(), h * 0.85), g.quadraticCurveTo(w * r(), h * 0.4, w * r(), h * 0.9), g.stroke();
};
function advert(g, w, h) { // its words are a campaign that will be gone soon: only lines of writing
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#2f4f80'), f.addColorStop(1, '#24406e'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = '#b04a5a'), g.fillRect(w * 0.58, 0, w * 0.42, h * 0.33);
  (g.fillStyle = '#b9c6d8'); for (const [y, a] of [[0.48, 0.52], [0.57, 0.44], [0.66, 0.3]]) for (let x = 0; x < a; x += 0.045) g.fillRect(w * (0.1 + x), h * y, w * 0.03, h * 0.05);
  (g.fillStyle = 'rgba(10,20,40,.25)'); for (const x of [0.2, 0.47, 0.8]) g.fillRect(w * x, 0, w * 0.025, h);
}
const wrapped = {
  name: 'ypatias-mitropoleos net', at: AT, seed: 17998, levels: 5, gf: 4.2, fh: 3.6, back: 0, first: 9, sun: false, paint: NET, slab: [0.2, NET],
  ring: [[1.6, 26.4, 1], [2.5, 6.4, 1], [4.8, 4.5, 1], [14.8, 5.6, 0], [14, 26.8, 0]],
  frames: { Y: { wall: 0 }, C: { wall: 1 }, P: { wall: 2 } },
  storeys: { 0: [[20.02, 'blind']], 1: [[2.98, 'blind']], 2: [[10.06, 'blind']] },
  plain: [['Y', 0, null, -0.8, 4.2, 0, NET], ['C', 0, null, -0.8, 4.2, 0, NET], ['P', 0, null, -0.8, 4.2, 0, NET]],
  panes: [], boxes: [], glows: [],
  rounds: [['C', 1.49, -1.6, 2.3, 2.5, 19, NET, -58, 58], ['C', 1.49, -1.6, 2.36, -0.8, 2.5, 0x83908a, -58, 58], ...[6.3, 9.9, 13.5, 17.6].map((y) => ['C', 1.49, -1.6, 2.4, y, y + 0.25, 0xbcaf96, -58, 58])],
  boards: [['Y', 0.3, 20, 2.5, 18.5, 0.06, 'long'], ['P', 0, 9.8, 2.5, 18.5, 0.06, 'short'], ['Y', 0.3, 20, -0.05, 2.5, 0.12, 'graffiti'], ['P', 0, 9.8, -0.05, 2.5, 0.12, 'tags'], ['Y', 5.5, 13, 9.5, 17.6, 0.14, 'advert']],
  pictures: { long: [560, 455, net(7, 5)], short: [280, 455, net(4, 9)], graffiti: [690, 90, scribbles(23)], tags: [490, 125, scribbles(41)], advert: [260, 281, advert] },
  // the mulberries stand across the road, before the museum and ΕΣΕΕ, but the ground there belongs to this house's piece of the map, and each piece plants its own
  street: [['mulberry', 'P', 12.4, 8.4, 1], ['mulberry', 'P', 19.85, 8.75, 0.6], ['mulberry', 'P', 1.2, 9.3, 1], ...[2, 3.8, 5.6, 7.4, 9.2].map((u) => ['bollard', 'Y', u, 2]), ['scooter', 'Y', 6.4, 1.1], ['scooter', 'Y', 8.2, 1.1], ['scooter', 'Y', 9.6, 1.1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_26': { 31826: museum, 31812: esee, 31808: hotel }, '16_27': { 17998: wrapped } };
