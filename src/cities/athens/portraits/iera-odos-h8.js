// Ιερά Οδός 41, the club TOKYO. Measured on Mapillary 247683131497170, 281251064625973 and 617828230492192 (August 2023) and 1072495236701154 (February 2022); its back on 1614937218859821 (April 2022).
// The real front is some 28 m long and the map leaves it 22: the block with the portal keeps nearly its width, and the wall set back beside it is the shorter for it.
import { ground, says } from './draw.js';

const AT = [-1952, -529];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

/** Cast slabs with furrows and rows of carved signs, which are ornament and spell nothing in the photos either. */
function carve(g, w, h, m, seed) {
  const r = dice(seed); ground(g, w, h, '#49372a');
  for (let k = 0; k < 26; k++) { const x = w * r(), y = h * r(), q = m * (0.7 + 1.3 * r()), f = g.createRadialGradient(x, y, 0, x, y, q); f.addColorStop(0, k % 2 ? 'rgba(128,88,52,.5)' : 'rgba(22,15,11,.5)'), f.addColorStop(1, 'rgba(60,44,32,0)'), (g.fillStyle = f), g.fillRect(x - q, y - q, 2 * q, 2 * q); }
  for (let k = 0; k < w * h / 60; k++) (g.fillStyle = ['rgba(150,108,66,.22)', 'rgba(24,16,12,.3)', 'rgba(110,78,50,.25)', 'rgba(40,28,20,.3)'][k % 4]), g.fillRect(w * r(), h * r(), 2 + 9 * r(), 1 + 3 * r());
  for (let k = 0; k < w / m * 4; k++) {
    const x = w * r(), y = h * r(), a = m * (0.6 + 1.3 * r()), b = m * (r() - 0.5);
    for (const [d, col] of [[0, 'rgba(18,12,9,.75)'], [2, 'rgba(160,118,76,.4)']]) (g.strokeStyle = col), (g.lineWidth = 2.6), g.beginPath(), g.moveTo(x, y + d), g.quadraticCurveTo(x + a / 2, y + b + d, x + a, y + b * 0.6 + d), g.stroke();
  }
  (g.strokeStyle = '#17100c'), (g.lineWidth = 1.6);
  for (let x = m * 0.4; x < w; x += m * (0.6 + 1.1 * r())) for (let y = m * 0.3 + m * 2.5 * r(), z = h * (0.4 + 0.55 * r()); y < z; y += m * (0.24 + 0.12 * r())) {
    const s = m * 0.13; g.beginPath(); for (let k = 0; k < 3; k++) { const p = s * Math.round(2 * r()) / 2, q = s * Math.round(2 * r()) / 2; r() < 0.5 ? (g.moveTo(x + p, y), g.lineTo(x + p, y + s)) : (g.moveTo(x, y + q), g.lineTo(x + s, y + q)); } g.stroke();
  }
  (g.fillStyle = 'rgba(12,8,6,.6)'); for (let x = m * 2.3; x < w - m; x += m * 2.4) g.fillRect(x, 0, 1.5, h); g.fillRect(0, h * 0.5, w, 1.5);
}
const stone = (wide, seed) => (g, w, h) => carve(g, w, h, w / wide, seed);
function front(g, w, h) {
  const m = w / 11.6; carve(g, w, h, m, 41);
  (g.fillStyle = 'rgba(96,70,48,.6)'), g.fillRect(w - m * 2.75, m * 0.5, m * 2, h - m);
  ['T', 'O', 'K', 'Y', 'O'].forEach((c, k) => { const y = m * (0.95 + 1.2 * k); says(g, c, w - m * 1.15 + 1.5, y + 1.5, m, 'plain', m * 0.62, '#7d5c3e', 400), says(g, c, w - m * 1.15, y, m, 'plain', m * 0.66, '#080504', 600); });
  g.save(), g.translate(w - m * 2.2, h * 0.43), g.rotate(Math.PI / 2), says(g, 'Theater club', 1.5, -1.5, m * 3.9, 'plain', m * 0.62, '#7d5c3e', 400), says(g, 'Theater club', 0, 0, m * 3.9, 'plain', m * 0.66, '#080504', 600), g.restore();
}
/** The doors stand deep in the opening: its dark cheek and ceiling are painted, for the wall itself has no hole. */
function door(g, w, h) {
  ground(g, w, h, '#0f0b0a'); const x = w * 0.1, y = h * 0.13, b = w * 0.74, t = h - y;
  (g.fillStyle = '#a90f1a'), g.fillRect(x, y, b, t);
  for (let l = 0; l < 2; l++) for (let k = 0; k < 7; k++) { const d = k * b * 0.032; (g.strokeStyle = k % 2 ? '#d5202c' : '#650910'), (g.lineWidth = 3), g.strokeRect(x + l * b / 2 + d + 2, y + d * 1.6 + 2, b / 2 - 2 * d - 4, t - 3.2 * d - 4); }
  (g.fillStyle = '#2a0609'), g.fillRect(x + b / 2 - 2, y, 4, t);
  (g.fillStyle = '#e6b9a8'); for (const k of [0.4, 0.46, 0.54, 0.6]) g.fillRect(x + b * k - 1.5, y + t * 0.5, 3, t * 0.15);
}
const gate = (g, x, y, s) => { g.lineWidth = s * 0.09; g.beginPath(), g.moveTo(x - s, y - s * 0.62), g.quadraticCurveTo(x, y - s * 0.4, x + s, y - s * 0.62), g.moveTo(x - s * 0.8, y - s * 0.2), g.lineTo(x + s * 0.8, y - s * 0.2); for (const k of [-0.5, 0.5]) g.moveTo(x + s * k, y - s * 0.48), g.lineTo(x + s * k * 1.15, y + s * 0.8); g.moveTo(x, y - s * 0.48), g.lineTo(x, y - s * 0.2), g.stroke(); };
/** Its corners show what hangs behind the round sign: a board is always square. */
function disc(g, w, h) {
  ground(g, w, h, '#2b1f18'), (g.fillStyle = '#171313'), g.fillRect(0, 0, w, h * 0.13), (g.fillStyle = '#bd1020'), g.fillRect(0, h * 0.27, w, h * 0.29);
  (g.fillStyle = '#29262a'), g.beginPath(), g.arc(w / 2, h / 2, w * 0.495, 0, 7), g.fill(), (g.fillStyle = '#c21c32'), g.beginPath(), g.arc(w / 2, h / 2, w * 0.4, 0, 7), g.fill();
  (g.strokeStyle = '#1d1417'), gate(g, w / 2, h / 2, w * 0.29);
}
/** The poster of the season shows a singer: here only its curtain and the mark of the house. */
function poster(g, w, h) {
  ground(g, w, h, '#5a5e60'); const r = dice(9);
  for (let x = 0; x < w; x += 22) (g.fillStyle = `rgba(${r() < 0.5 ? '188,190,188' : '14,18,24'},${0.12 + 0.3 * r()})`), g.fillRect(x, 0, 8 + 22 * r(), h);
  const f = g.createLinearGradient(0, h * 0.3, 0, h); f.addColorStop(0, 'rgba(12,14,20,0)'), f.addColorStop(0.7, 'rgba(12,14,20,.92)'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#e9e2da'), g.beginPath(), g.arc(w * 0.24, h * 0.12, w * 0.085, 0, 7), g.fill(), (g.strokeStyle = '#3a3338'), gate(g, w * 0.24, h * 0.12, w * 0.055);
  says(g, 'TOKYO', w * 0.24, h * 0.23, w * 0.34, 'plain', h * 0.06, '#f1ece6', 400), says(g, 'IERA ODOS 41 ATHENS', w * 0.36, h * 0.965, w * 0.6, 'plain', h * 0.026, '#d9d4cd');
  (g.fillStyle = '#e8e6e2'), g.fillRect(w * 0.82, h * 0.86, w * 0.12, w * 0.12), (g.fillStyle = '#1a1a1c'); for (let k = 0; k < 40; k++) g.fillRect(w * (0.83 + 0.095 * r()), h * 0.865 + w * 0.1 * r(), 3, 3);
}

const RED = 0xbd1020, BLACK = 0x242427, STONE = 0x49372a, WHITE = 0xdedcd5, STEEL = 0x3a2a28, MID = 5.9;
/** The roof of the portal hangs in the middle and rises to its ends. */
const roof = Array.from({ length: 28 }, (_, k) => { const u = MID - 4.2 + 0.3 * k, t = ((k - 13.5) / 13.5) ** 2; return ['F', u, u + 0.3, 6.25 + 0.3 * t, 7.05 + 0.95 * t, 0.02, 1.5, RED]; });
const tokyo = {
  name: 'iera-odos-h8 tokyo', at: AT, seed: 19651, levels: 2, gf: 4.1, fh: 3.9, back: 0, first: 9, paint: WHITE, slab: [0.1, STONE],
  ring: [[16, 8, 2], [4.6, 29.4, 1], [-15.4, 22.5, 0], [-3.6, -1.9, 1], [5.64, 2.77, 1], [7.13, -0.18, 1], [17.49, 5.05, 1]],
  frames: { L: { wall: 0 }, B: { wall: 1 }, R: { wall: 3 }, S: { wall: 4 }, F: { wall: 5 }, E: { wall: 6 }, W: { wall: 3, from: [-11.6, 0], to: [10.35, 0] } },
  storeys: { 0: [[24.25, 'blind']], 1: [[21.16, 'blind']], 3: [[10.35, 'blind', { tint: STONE }]], 4: [[3.3, 'blind', { tint: STONE }]], 5: [[11.6, 'blind', { tint: STONE }]], 6: [[3.3, 'blind', { tint: STONE }]] },
  plain: [['L', 0, null, -0.8, 4.1, 0, WHITE], ['B', 0, null, -0.8, 4.1, 0, WHITE], ...['R', 'S', 'F', 'E'].map((f) => [f, 0, null, -0.8, 4.1, 0, STONE])],
  boxes: [
    ['F', -0.05, 3.7, -0.8, 1.2, 0, 0.12, BLACK], ['F', 8.1, 11.65, -0.8, 1.2, 0, 0.12, BLACK], ['S', 0, 3.3, -0.8, 1.2, 0, 0.1, BLACK], ['E', 0, 3.3, -0.8, 1.2, 0, 0.1, BLACK], ['R', 0, 10.3, -0.8, 1.2, 0, 0.1, BLACK],
    ...[1, 2, 3, 4, 5].map((k) => ['F', 3.85, 7.95, -0.5, 0.19 * k, 0, 2.55 - 0.35 * k, k % 2 ? 0xb9b1a3 : 0xaea698]),
    ['F', MID - 3.5, MID + 3.5, 5.72, 6.27, 0.03, 1.05, 0x171313], ['F', MID - 3.1, MID + 3.1, 5, 5.48, 0.42, 0.78, RED], ...roof,
    ...[2.6, 6.2, 10.6].map((u) => ['F', u, u + 0.14, 7.8, 9.7, -0.7, -0.56, STEEL]),
    ...[4.7, 6.2, 7.7, 9.1].flatMap((u) => [['R', u, u + 0.07, 7.8, 8.9, -0.4, -0.33, STEEL], ['R', u, u + 0.07, 8.83, 8.9, -0.33, 1, STEEL]]), ['R', 4.5, 9.4, 8.9, 8.97, 0.93, 1, STEEL], ['R', 4.5, 9.4, 8.9, 8.97, -0.4, -0.33, STEEL],
  ],
  rounds: [MID - 2.5, MID + 2.5].flatMap((u) => [['F', u, 0.6, 0.37, -0.5, 1.15, BLACK], ['F', u, 0.6, 0.29, 1.15, 5.75, RED]]),
  boards: [
    ['F', 0, 11.6, 1.2, 8, 0.03, 'front'], ['R', 0, 10.35, 1.2, 8, 0.03, 'wall'], ['S', 0, 3.3, 1.2, 8, 0.03, 'side'], ['E', 0, 3.3, 1.2, 8, 0.03, 'side'],
    ['F', 4.05, 7.75, 0.95, 4.15, 0.06, 'door', 0.08], ['F', MID - 0.85, MID + 0.85, 4.35, 6.05, 1.1, 'disc', 0.3], ['R', 4.6, 9.2, 1.35, 7.4, 0.08, 'poster', 0.15],
  ],
  pictures: { front: [696, 408, front], wall: [518, 340, stone(10.35, 77)], side: [165, 340, stone(3.3, 23)], door: [370, 320, door], disc: [190, 190, disc], poster: [414, 544, poster] },
  glows: [['F', MID, 1.6, 3.4, 3, 2.4, 1.1]],
  street: [['clear', 'W', 14.5, 10.5, 1.5, 'tree'], ['clear', 'W', -2.5, 10.4, 1.5, 'tree'], ['clear', 'W', 0.5, 10, 3, 'pole']],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '10_24': { 19651: tokyo } };
