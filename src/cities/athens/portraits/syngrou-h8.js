// The MBC business centre on Συγγρού, between the vespa shop and Citroën. Measured on Mapillary 673481230375181, 389322499476929, 532624145132967 and 1654450214888987 (March 2022),
// its back on 141358008414760 and 689173795690784 (February 2022).
// The map sets the front about a metre too far to the left of the photographs: all widths are fitted between the ends the map gives.
import { BIG, OFFICE, SMALL, ground, says } from './draw.js';

const AT = [-945, 1425];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const MARBLE = 0x8f9293, SLAB = 0x9ea1a1, BROWN = 0x6c6056, RIB = 0x8d7f70;
const GF = 5.6, FH = 3.3, WIDE = 21.35, DEEP = 4.5;

const logo = (g, x, y, r) => {
  (g.strokeStyle = '#c0262e'), (g.lineWidth = r * 0.42), g.beginPath(), g.arc(x, y, r * 0.8, 0.75, Math.PI * 2 - 0.75), g.stroke();
  says(g, 'M', x + r * 0.12, y + r * 0.05, r, 'plain', r * 0.95, '#4a4d52', 800);
};
function mbc(g, w, h) {
  ground(g, w, h, '#8d8f8f'); const b = w / 4;
  for (let k = 0; k < 4; k++) (g.fillStyle = '#e4e5e4'), g.fillRect(k * b + 3, 3, b - 6, h - 6);
  logo(g, b * 0.5, h * 0.5, h * 0.36);
  ['M', 'B', 'C'].forEach((c, k) => says(g, c, b * (k + 1.5), h * 0.54, b, 'plain', h * 0.8, '#45484d', 800));
}
function flag(g, w, h) {
  ground(g, w, h, '#e6e6e4'), logo(g, w / 2, h * 0.3, w * 0.27), says(g, 'MBC', w / 2, h * 0.62, w * 0.7, 'plain', h * 0.13, '#45484d', 800);
  (g.fillStyle = '#c0262e'), g.fillRect(0, h * 0.82, w, h * 0.18);
}
const letters = (text) => (g, w, h) => { ground(g, w, h, '#8b8e8e'), says(g, text, w / 2 + 2, h * 0.56, w * 0.96, 'plain', h * 0.72, '#6a6d6d'), says(g, text, w / 2, h * 0.53, w * 0.96, 'plain', h * 0.72, '#e3e5e4'); };
function slabs(g, w, h) {
  ground(g, w, h, '#a5a7a6'); const r = dice(31);
  for (let x = 0; x < w; x += 32) for (let y = 0; y < 2; y++) (g.fillStyle = ['#9da09f', '#aeb0ae', '#a4a6a6', '#b4b5b2'][Math.floor(r() * 4)]), g.fillRect(x, (y * h) / 2, 31, h / 2 - 1);
  for (let k = 0; k < 40; k++) (g.fillStyle = 'rgba(70,72,70,.13)'), g.fillRect(w * r(), h * 0.3 * r(), 3 + 9 * r(), h);
}
function blinds(g, w, h) { const f = g.createLinearGradient(0, 0, w * 0.5, h); f.addColorStop(0, '#b9c6cd'), f.addColorStop(1, '#7f8d94'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = 'rgba(235,240,242,.3)'), g.fillRect(0, 0, w, h * 0.3); }
function micro(g, w, h) { ground(g, w, h, '#b3b1a9'), (g.strokeStyle = '#6f6d68'), (g.lineWidth = 5), g.strokeRect(0, 0, w, h), says(g, 'MIKROKOSMOS', w / 2, h * 0.56, w * 0.86, 'plain', h * 0.56, '#77756f', 500); }
function shop(g, w, h) {
  ground(g, w, h, '#261416'); (g.fillStyle = '#15171a'), g.fillRect(0, h * 0.3, w * 0.36, h * 0.7), g.fillRect(w * 0.42, h * 0.52, w * 0.55, h * 0.4);
  (g.strokeStyle = '#4a4442'), (g.lineWidth = 4); for (const x of [0.02, 0.18, 0.34]) g.strokeRect(w * x, h * 0.3, w * 0.16, h * 0.7);
  (g.fillStyle = '#6e7274'); for (const x of [0.46, 0.58, 0.74, 0.88]) g.fillRect(w * x, h * 0.6, w * 0.06, h * 0.12);
}
function wallArt(g, w, h) { // the slogans along its foot are left out
  ground(g, w, h, '#6c6056'); const r = dice(8), m = w / 20.15;
  for (let k = 0; k < 900; k++) (g.fillStyle = k % 2 ? 'rgba(40,30,24,.16)' : 'rgba(190,165,140,.13)'), g.fillRect(w * r(), h * r(), 6, 2);
  const blob = (x, y, a, b, fill, line) => { g.beginPath(), g.moveTo(x, y); for (let k = 1; k <= 5; k++) g.quadraticCurveTo(x + (a * (k - 0.5)) / 5, y - b * (0.9 + 0.5 * r()), x + (a * k) / 5, y - b * 0.7 * r()); g.lineTo(x + a, y + b * 0.2), g.quadraticCurveTo(x + a / 2, y + b * 0.35, x, y), (g.fillStyle = fill), g.fill(), (g.strokeStyle = line), (g.lineWidth = m * 0.12), g.stroke(); };
  for (let k = 0; k < 6; k++) blob(m * (0.9 + 1.25 * k), h * 0.86, m * 1.3, h * 0.36, '#3b3a3a', k % 2 ? '#5fa38c' : '#1c1b1c');
  for (let k = 0; k < 4; k++) blob(m * (9.6 + 1.7 * k), h * 0.88, m * 1.6, h * 0.5, k % 2 ? '#29282a' : '#a9a7a4', '#1b1a1b');
  (g.lineWidth = m * 0.16), (g.strokeStyle = '#242021');
  for (let k = 0; k < 11; k++) { const x = m * (8.6 + 1.02 * k), y = h * 0.2; g.beginPath(), g.moveTo(x - m * 0.4, y + h * 0.12 * (r() - 0.2)); for (let j = 0; j < 4; j++) g.lineTo(x + m * (r() - 0.5) * 0.9, y + h * (r() - 0.5) * 0.26); g.closePath(), g.stroke(); }
}
function mural(g, w, h) {
  ground(g, w, h, '#dcb81f'); (g.fillStyle = '#2d7a3c'), g.beginPath(), g.ellipse(w / 2, h * 0.32, w * 0.33, h * 0.17, 0, 0, 7), g.fill();
  (g.fillStyle = '#b8322a'), g.fillRect(w * 0.2, h * 0.62, w * 0.6, h * 0.1), g.fillRect(w * 0.28, h * 0.8, w * 0.44, h * 0.07), (g.strokeStyle = '#3a2c18'), (g.lineWidth = 5), g.strokeRect(0, 0, w, h);
}

const floors = [0, 1, 2, 3, 4], at = (k) => GF + FH * k;
const bays = [[0.6, 7], [7.75, 13.95], [14.6, 20.8]];
const signs = [[0, 0], [0, 2], [2, 1]];
const front = floors.flatMap((k) => bays.flatMap(([a, z], b) => signs.some(([f, s]) => f === k && s === b) ? [] : [[a, (a + z) / 2 - 0.15], [(a + z) / 2 + 0.15, z]].map(([u, v]) => ['D', u, v, at(k) + 0.95, at(k) + 2.45, 0.04, BIG, OFFICE, 2, k + 1])));
// The photographs show most panes pale, with sky and drawn blinds in them.
const pale = front.flatMap(([f, u, v, y, top], n) => [0, 1].filter((j) => (n * 5 + j * 3) % 7 < 5).map((j) => { const half = (v - u) / 2, a = u + j * half; return [f, a + 0.07, a + half - 0.07, y + ((n + j) % 3 ? 0.08 : 0.6), top - 0.07, 0.07, 'blinds']; }));
const back = [[0.4, 3.1], [3.6, 7.4], [8.6, 12.3], [13, 17.1], [17.6, 19.9]];
const coolers = [[0, 0.3], [2, 19.6], [3, 4.6], [3, 6.2], [3, 9.7], [3, 11.2], [3, 15.3], [3, 18.6]];
const niches = [[0, 8.7], [0, 12], [1, 2.2], [1, 9.2], [2, 2], [2, 5.3], [2, 9.3], [2, 12.4], [2, 16], [4, 9.3], [4, 12.2]];
const blind = (long) => [[long, 'blind']];

const house = {
  name: 'syngrou-h8 mbc', at: AT, seed: 3534, levels: 7, gf: GF, fh: FH, back: 1, first: 9, sun: false, paint: MARBLE, slab: [0.2, SLAB], worn: { D: 0.35, R: 0.4 },
  ring: [[6.3, -6, 1], [-9.5, 8.4, 0], [-15.1, 2.3, 2], [-30.5, -16.4, 1], [-15.1, -29.4, 0], [-12.8, -26.6, 2], [-16.6, -23.4, 2], [-13.6, -19.8, 2], [-9.4, -23.4, 0], [-3.7, -16.7, 2], [-7, -13.9, 2], [-1.3, -7.2, 2], [2.5, -10.4, 0]],
  frames: { D: { wall: 0 }, S: { wall: 2 }, R: { wall: 3 }, C5: { wall: 5 }, C6: { wall: 6 }, C7: { wall: 7 }, C9: { wall: 9 }, C10: { wall: 10 }, C11: { wall: 11 }, A: { wall: 0, from: [0, -DEEP], to: [WIDE, -DEEP] }, left: { wall: 0, from: [0, 0], to: [0, -DEEP] }, right: { wall: 0, from: [WIDE, -DEEP], to: [WIDE, 0] } },
  storeys: { 0: blind(WIDE), 2: blind(24.2), 3: [[20.15, 'blind', { tint: BROWN }]], 5: blind(5.05), 6: blind(4.67), 7: blind(5.51), 9: blind(4.34), 10: blind(8.84), 11: blind(4.95) },
  plain: [['A', 0, 14.2, -0.8, GF, 0, 0x3a2022], ['A', 14.2, null, -0.8, GF, 0, 0x55585a], ['left', 0, null, -0.8, GF, 0, 0x3a2022], ['right', 0, null, -0.8, GF, 0, 0xc9cac6], ['R', 0, null, -0.8, GF, 0, BROWN], ...['S', 'C5', 'C6', 'C7', 'C9', 'C10', 'C11'].map((f) => [f, 0, null, -0.8, GF, 0, 0x8f8d88])],
  panes: [...front, ...[1, 2, 3, 4].flatMap((k) => back.map(([a, z]) => ['R', a, z, at(k) + 1, at(k) + 2.6, 0.04, BIG, OFFICE, 2, k + 1])),
    ['A', 8.6, 13.2, 0.1, 2.9, 0.05, BIG, SMALL, 3], ['A', 16.2, 18.9, 0, 2.8, 0.05, BIG, OFFICE, 2]],
  boxes: [
    ...[[0, 0.97], [7.1, 7.85], [13.9, 14.7], [20.3, WIDE]].map(([a, z]) => ['D', a, z, -0.8, 4.7, -0.7, 0, MARBLE]),
    ['D', 7.35, 7.6, -0.8, GF, -DEEP, -0.7, 0x43282a], ['D', 14.15, 14.4, -0.8, GF, -DEEP, -0.7, 0x8d8f8e], ['D', 0, WIDE, 4.7, GF, -0.4, 0, MARBLE],
    ...[7.1, 14].map((u) => ['D', u, u + 0.5, GF, 22.1, 0, 0.16, SLAB]), ['D', 0, 0.45, GF, 22.1, 0, 0.16, SLAB], ['D', 20.95, WIDE, GF, 22.1, 0, 0.16, SLAB],
    ['D', -0.2, WIDE + 0.2, 22.1, 22.4, -0.3, 0.75, 0x8b8d8d],
    ...coolers.flatMap(([k, u]) => [['D', u, u + 0.85, at(k) + 0.2, at(k) + 0.85, 0.12, 0.5, 0xd6d6d0], ['D', u + 0.12, u + 0.6, at(k) + 0.28, at(k) + 0.77, 0.5, 0.52, 0x55585a]]),
    ...niches.map(([k, u]) => ['D', u, u + 0.7, at(k) + 0.3, at(k) + 0.65, 0.1, 0.14, 0x3c3d3d]),
    ...[...floors, 5].map((k) => ['R', 0, 20.15, at(k) - 0.7, at(k) + 0.05, 0, 0.12, 0x76695d]),
    ...[0, 3.2, 7.6, 8.35, 12.45, 17.2, 19.97].map((u) => ['R', u, u + 0.16, 0.6, 21.4, 0, 0.16, RIB]),
  ],
  floors: [['D', [[0, 0], [WIDE, 0], [WIDE, -DEEP - 0.05], [0, -DEEP - 0.05]], GF - 0.02, false, 0x77787a]],
  rails: [['D', 0, WIDE, 22.4, 0.8, 0.3, 'bars', 0x8e9192]],
  boards: [
    ...pale,
    ['D', 0.6, 7, at(0) + 0.9, at(0) + 2.5, 0.2, 'mbc', 0.12], ['D', 14.6, 20.8, at(0) + 0.9, at(0) + 2.5, 0.2, 'mbc', 0.12], ['D', 7.75, 13.95, at(2) + 0.9, at(2) + 2.5, 0.2, 'mbc', 0.12],
    ...[1, 2, 3, 4].map((k) => ['D', 0.45, 20.95, at(k) - 0.75, at(k) + 0.88, 0.09, 'slabs']), ['D', 0.45, 20.95, GF, GF + 0.88, 0.09, 'slabs'],
    ['D', 0.9, 6.5, 4.95, 5.5, 0.03, 'one'], ['D', 7.5, 13.1, 4.95, 5.5, 0.03, 'two'], ['D', 14.9, 20.5, 4.95, 5.5, 0.03, 'three'],
    ['D', 1, 7.07, 3.72, 4.68, -0.1, 'micro', 0.08], ['A', 0.2, 7.2, 0, 3.7, 0.06, 'shop'],
    ['D', 14, 14.6, 2.1, 3.3, 0.04, 'flag', 0.1], ['D', 20.5, 21.1, 2.1, 3.3, 0.04, 'flag', 0.1], ['A', 16.6, 18.5, 3.1, 4.5, 0.3, 'flag', 0.1],
    ['R', 0, 20.15, 0.6, 4.85, 0.05, 'art'], ['R', 0.18, 1, 0, 2.3, 0.18, 'mural'], ['R', 18.6, 19.9, 0, 2.3, 0.18, 'mural'],
  ],
  pictures: { blinds: [64, 64, blinds], mbc: [640, 160, mbc], flag: [100, 200, flag], slabs: [640, 52, slabs], one: [600, 58, letters('mbc.gr - Business Center')], two: [600, 58, letters('Πολυχώρος Συγγρού 106')], three: [600, 58, letters('Business Center - mbc.gr')], micro: [607, 96, micro], shop: [420, 222, shop], art: [700, 148, wallArt], mural: [90, 200, mural] },
  glows: [['A', 17.5, 1.4, 3.2, 3, 2.4, 1]],
  street: [['clear', 'D', 0, 3.6, 1.5, 'tree'], ['clear', 'D', 9.5, 3.3, 1.5, 'tree'], ['clear', 'D', 19, 2.9, 1.5, 'tree'], ['mulberry', 'D', 15.4, 4.4, 0.8], ['orange', 'D', 8.7, 4, 0.4], ['mulberry', 'R', 8.2, 4.1, 0.45]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '14_32': { 3534: house } };
