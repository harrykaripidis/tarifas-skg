// Πειραιώς (Π. Τσαλδάρη): the former Ministry of Labour and the Odeon hotel beside it. Measured on Mapillary 651032383503836 (January 2023), 2423608791126182 (August 2022) and 772212401099861 (March 2023).
// Both stand on one arcade, so the ground floors are frames of their own. The wall of the ministry is half a metre behind its line on the map, because its pilasters and its loggia need that depth.
import { BIG, CAFE, DOOR, OFFICE, SHOP, WINDOW, ground, says } from './draw.js';

const AT = [-1004, -736];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

const scrawl = (g, x, y, w, h, col, seed, n = 5) => {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = 2.5), (g.lineJoin = 'round');
  for (let k = 0; k < n; k++) { let a = x + (w * k) / n; g.beginPath(), g.moveTo(a, y + h * r()); for (let j = 0; j < 5; j++) (a += (w / n) * 0.24 * (r() * 1.6 - 0.2)), g.lineTo(a, y + h * r()); g.stroke(); }
};
const lattice = (g, x, y, w, h, col, step = 8) => {
  g.save(), g.beginPath(), g.rect(x, y, w, h), g.clip(), (g.strokeStyle = col), (g.lineWidth = 1.6), g.beginPath();
  for (let a = x - h; a < x + w + h; a += step) g.moveTo(a, y), g.lineTo(a + h, y + h), g.moveTo(a, y), g.lineTo(a - h, y + h);
  g.stroke(), g.restore();
};

const PINK = '#e4c6b4';
function odeon(g, w, h) {
  ground(g, w, h, PINK); (g.fillStyle = '#a5503c');
  for (const k of [-1, 0, 1]) { g.beginPath(); for (let j = 0; j < 10; j++) { const a = (j * Math.PI) / 5 - Math.PI / 2, r = j % 2 ? 3.5 : 8; g.lineTo(w / 2 + k * 21 + r * Math.cos(a), h * 0.16 + r * Math.sin(a)); } g.fill(); }
  says(g, 'ODEON', w / 2 + 2, h * 0.66 + 2, w * 0.94, 'slab', h * 0.62, '#8b5a48'), says(g, 'ODEON', w / 2, h * 0.66, w * 0.94, 'slab', h * 0.62, '#97402f');
}
const hotel = (joints) => (g, w, h) => {
  ground(g, w, h, '#dcdad3'); (g.fillStyle = '#b5b2aa'); for (const j of joints) g.fillRect(w * j, 0, 2, h);
  says(g, 'The Athens', w / 2, h * 0.32, w * 0.6, 'brush', h * 0.27, '#8d8576'), says(g, 'ODEON HOTEL', w / 2, h * 0.66, w * 0.8, 'slab', h * 0.27, '#77705f');
};
const blocks = (g, w, h) => { ground(g, w, h, '#e3e0d8'); (g.fillStyle = '#8f8b82'); for (let k = 1; k < 9; k++) g.fillRect(0, (h * k) / 9, w, 2); };
const balusters = (n, back) => (g, w, h) => {
  ground(g, w, h, back); (g.fillStyle = '#ece8df'), g.fillRect(0, 0, w, h * 0.16), g.fillRect(0, h * 0.86, w, h * 0.14); const b = w / n;
  for (let k = 0; k < n; k++) { const x = (k + 0.5) * b; g.fillRect(x - b * 0.16, h * 0.14, b * 0.32, h * 0.74), g.beginPath(), g.ellipse(x, h * 0.6, b * 0.34, h * 0.17, 0, 0, 7), g.fill(); }
  g.fillRect(0, 0, b * 0.8, h), g.fillRect(w - b * 0.8, 0, b * 0.8, h);
};

const PINKISH = 0xe4c6b4, WHITE = 0xe3e0d8, CORAL = 0xc4a090;
const six = [0, 1, 2, 3, 4, 5].map((k) => 7.1 + 3.3 * k), pair = [1.2, 7.2];
const odeonHotel = {
  name: 'tsaldari-h2 odeon', at: AT, seed: 25658, levels: 7, gf: 7.1, fh: 3.3, back: 0, first: 1, sun: true, paint: PINKISH, slab: [0.2, WHITE],
  ring: [[-20.6, -7.8, 2], [-10.1, -13.7, 0], [-1.6, 1.3, 1], [-12.1, 7.2, 0]],
  frames: { F: { wall: 2 }, A: { wall: 2, from: [0, -3.2], to: [12.04, -3.2] }, end: { wall: 2, from: [0, 0], to: [0, -3.2] } },
  storeys: { 2: [[12.04, 'blind']] },
  plain: [['F', 0, null, 5.9, 7.1, 0, PINKISH], ['A', 0, null, -0.8, 5.9, 0, 0xcfcbc0], ['end', 0, null, -0.8, 5.9, 0, WHITE]],
  panes: [
    ...six.flatMap((y, k) => pair.flatMap((u) => [['F', u + 0.3, u + 1.5, y + 0.02, y + 2.4, 0.04, WINDOW, 0, 1, k + 1], ['F', u + 1.9, u + 3.1, y + 0.02, y + 2.4, 0.04, WINDOW, 0, 1, k + 1]])),
    ['A', 1.25, 6.85, 4.3, 5.7, 0.05, BIG, OFFICE, 5], ['A', 7.7, 10.8, 4.3, 5.7, 0.05, BIG, OFFICE, 4],
    ['A', 2.4, 6.85, 0.1, 2.75, 0.05, BIG, CAFE, 3], ['A', 7.75, 9.15, 0, 2.75, 0.05, DOOR], ['A', 9.25, 10.8, 0.1, 2.75, 0.05, SHOP, CAFE],
  ],
  boxes: [
    ['F', 0, 1.2, -0.8, 5.9, -1, 0, WHITE], ['F', 10.84, 12.04, -0.8, 5.9, -1, 0, WHITE],
    ['F', 11.35, 12.04, 5.9, 26.9, 0, 0.05, WHITE], ['F', 0, 0.2, 5.9, 26.9, 0, 0.05, WHITE],
    ['F', 0, 12.04, 26.7, 28, -0.25, 0.06, PINKISH], ['F', 0, 12.04, 28, 28.15, -0.3, 0.14, WHITE],
    ['F', 11.9, 12.04, -0.8, 5.9, -3.2, -1, WHITE], // hides the bare party wall of the map in the arcade
    ['A', 1.3, 2.25, 0, 2.6, 0, 0.06, 0xe6e4dd],
    ...six.flatMap((y) => pair.flatMap((u) => [['F', u, u + 3.4, y - 0.24, y - 0.1, 0, 0.66, CORAL], ['F', u - 0.04, u + 3.44, y - 0.1, y + 0.04, 0, 0.74, WHITE],
      ['F', u, u + 0.12, y + 0.04, y + 0.95, 0, 0.7, WHITE], ['F', u + 3.28, u + 3.4, y + 0.04, y + 0.95, 0, 0.7, WHITE], ['F', u - 0.04, u + 3.44, y + 0.95, y + 1.04, 0.56, 0.76, WHITE]])),
  ],
  floors: [['F', [[0, 0], [12.04, 0], [12.04, -3.25], [0, -3.25]], 5.88, false, 0xd9d2c6]],
  rounds: [['F', 7.28, -2.75, 0.34, -0.4, 5.88, 0xa8927a], ['F', 3, -1.5, 0.6, 5.8, 5.87, 0xb09688], ['F', 6.2, -1.5, 0.95, 5.8, 5.87, 0xb09688], ['F', 9.2, -1.5, 0.6, 5.8, 5.87, 0xb09688]],
  rails: [['F', 0, 2.2, -0.1, 0.95, 4.7, 'bars', 0x3d4642]],
  boards: [
    ['F', 4.7, 7.2, 6.05, 6.95, 0.05, 'tsaldari-h2 odeon'], ['A', 1.2, 6.9, 2.8, 4.2, 0.1, 'tsaldari-h2 long'], ['A', 7.65, 10.84, 2.8, 4.2, 0.1, 'tsaldari-h2 short'],
    ['F', 0, 1.2, 0, 5.9, 0.02, 'tsaldari-h2 blocks'], ['F', 10.84, 12.04, 0, 5.9, 0.02, 'tsaldari-h2 blocks'],
    ...six.flatMap((y) => pair.map((u) => ['F', u, u + 3.4, y + 0.04, y + 0.96, 0.71, 'tsaldari-h2 balusters'])),
  ],
  pictures: { 'tsaldari-h2 odeon': [260, 94, odeon], 'tsaldari-h2 long': [560, 138, hotel([0.27, 0.72])], 'tsaldari-h2 short': [320, 140, hotel([0.2, 0.8])], 'tsaldari-h2 blocks': [60, 295, blocks], 'tsaldari-h2 balusters': [306, 84, balusters(17, '#a98b7c')] },
  glows: [['A', 4.6, 1.2, 3, 2.6, 2, 1.2], ['A', 9, 1.2, 2.6, 2.6, 2, 1.2]],
  street: [['clear', 'F', 4, 4.7, 1.5, 'tree'], ['clear', 'F', 13.5, 4.7, 1.5, 'tree'], ['bush', 'A', 2.8, 2.6], ['bush', 'A', 4.3, 2.6], ['bush', 'A', 5.8, 2.6], ['bush', 'A', 10.1, 1.7]],
};

const STONE = 0xc5c2b9, PALE = 0xdedacf, FOOT = 0xa7a298;
const PITCH = 4.13, seven = [0, 1, 2, 3, 4, 5, 6], posts = [...seven, 7].map((k) => 0.7 + PITCH * k), bays = seven.map((k) => 2.765 + PITCH * k);
const word = (text) => (g, w, h) => { // raised metal letters: the shadow is what makes them legible on the pale stone
  ground(g, w, h, '#dedacf'), says(g, text, w / 2 + 4, h / 2 + 6, w * 0.95, 'plain', h * 0.8, '#aaa394', 800), says(g, text, w / 2, h / 2 + 2, w * 0.95, 'plain', h * 0.8, '#6b5a4b', 800);
};
/** Holes in stone under each window; in one strip for the whole front, for the pilasters hide what lies between the bays. */
const pierced = (tall) => (g, w, h) => {
  ground(g, w, h, '#d8d3c7'); const m = w / 28.9;
  (g.fillStyle = '#6f675c'); for (const c of bays) for (const s of [-1.4, 0.18]) for (let k = 0; k < 6; k++) if (tall) g.fillRect((c - 0.68 + s + 0.07 + 0.2 * k) * m, h * 0.16, 0.09 * m, h * 0.68); else for (const y of [0.2, 0.55]) g.fillRect((c - 0.68 + s + 0.07 + 0.2 * k) * m, h * y, 0.1 * m, h * 0.25);
};
const slats = (g, w, h) => { ground(g, w, h, '#a89a83'); const r = dice(9); for (let y = 2; y < h; y += 5) (g.fillStyle = r() > 0.25 ? '#80745f' : '#6a604f'), g.fillRect(0, y, w, 2); (g.fillStyle = 'rgba(60,48,36,.25)'), g.fillRect(0, 0, w, h * 0.12); };
const DARK = '#262624';
function gate(g, w, h) {
  ground(g, w, h, DARK); (g.fillStyle = '#4a4a46'); for (let x = 4; x < w; x += 11) g.fillRect(x, 0, 3, h);
  for (const y of [0, 0.22, 0.6, 0.97]) g.fillRect(0, h * y, w, 6); (g.fillStyle = '#111110'), g.fillRect(w * 0.49, h * 0.22, 5, h * 0.78);
}
function office(g, w, h) {
  ground(g, w, h, DARK), lattice(g, 0, h * 0.46, w, h * 0.54, '#8d8674'); (g.fillStyle = '#3a3a37'), g.fillRect(0, h * 0.2, w, 4);
  (g.fillStyle = '#d9d7ce'), g.fillRect(0, h * 0.24, w, h * 0.2), (g.fillStyle = '#7e9a2e'), g.fillRect(0, h * 0.24, w * 0.36, h * 0.2);
  says(g, 'ΙΡΙΔΑ', w * 0.2, h * 0.345, w * 0.26, 'plain', h * 0.075, '#f2f1ea'), says(g, 'Ένα σημείο', w * 0.57, h * 0.32, w * 0.36, 'plain', h * 0.055, '#6d6f6c');
  (g.fillStyle = '#8b8d88'), g.fillRect(w * 0.4, h * 0.385, w * 0.33, 3), (g.strokeStyle = '#c0392f'), (g.lineWidth = 7), g.beginPath(), g.arc(w * 0.9, h * 0.34, h * 0.065, 0, 7), g.stroke();
}
function shut(g, w, h) { ground(g, w, h, DARK), lattice(g, 0, h * 0.5, w, h * 0.5, '#7f7968'); (g.fillStyle = '#34342f'), g.fillRect(0, h * 0.2, w, h * 0.27), scrawl(g, w * 0.06, h * 0.28, w * 0.86, h * 0.1, '#b9bbb6', 31, 7); }
function tags(g, w, h) { ground(g, w, h, DARK), scrawl(g, w * 0.1, h * 0.27, w * 0.8, h * 0.12, '#c9c9c4', 12, 6); (g.fillStyle = '#8f8b80'), g.fillRect(0, h * 0.46, w, h * 0.54), lattice(g, 0, h * 0.46, w, h * 0.54, '#d6d3c8', 7), scrawl(g, w * 0.08, h * 0.52, w * 0.84, h * 0.14, '#1d1d1f', 77, 5), scrawl(g, w * 0.08, h * 0.72, w * 0.84, h * 0.14, '#1d1d1f', 45, 5); }
const foot = (g, w, h) => { ground(g, w, h, '#a7a298'); for (let k = 0; k < 4; k++) scrawl(g, w * 0.1, h * (0.08 + 0.22 * k), w * 0.8, h * 0.15, ['#2a2a2c', '#3f6f58', '#2a2a2c', '#3b4a63'][k], 5 + 13 * k, 3); };

const L = 30.26, up = (s) => 5.6 + 3.5 * s;
const open = new Set(['0-0-1', '0-3-1', '0-6-0', '1-0-1', '1-2-0', '1-4-1', '1-5-0', '1-6-0', '2-0-0', '2-6-0', '3-0-0', '3-2-0', '3-3-1', '4-1-0', '4-3-0', '4-3-1', '4-6-0', '5-1-1', '5-3-1', '5-4-0', '5-4-1', '5-5-1']);
const sill = (s) => (s === 5 ? up(5) + 0.75 : up(s) + 0.2), head = (s) => (s === 5 ? up(5) + 2.7 : up(s) + (s === 0 ? 2.75 : s === 4 ? 2.25 : 3));
const ministry = {
  name: 'tsaldari-h2 ministry', at: AT, seed: 25657, levels: 7, gf: 5.6, fh: 3.5, back: 0, first: 9, sun: true, paint: 0xa69f94, slab: [0.2, PALE], worn: 0.4,
  ring: [[-11.7, -16.4, 2], [-7.1, -19, 2], [-14.5, -32.1, 2], [-10.7, -34.2, 2], [-12, -36.5, 2], [-6.4, -39.7, 2], [-2.9, -33.6, 2], [-0.8, -34.9, 2], [6.9, -21.4, 2], [16.6, -26.8, 0], [18.9, -22.7, 2], [17, -21.6, 2], [18, -19.7, 2], [20.4, -21.1, 0], [24.55, -13.94, 1], [-1.84, 0.86, 0]],
  frames: { M: { wall: 14 }, A: { wall: 14, from: [0, -2.7], to: [L, -2.7] }, end: { wall: 14, from: [L, -2.7], to: [L, 0] } },
  storeys: { 14: [[L, 'blind']] },
  plain: [['M', 0, null, 4.5, 5.6, 0, PALE], ['A', 0, null, -0.8, 4.5, 0, 0xb9ac95], ['end', 0, null, -0.8, 4.5, 0, 0xb39c8c]],
  panes: [
    ...[0, 1, 2, 3, 4, 5].flatMap((s) => bays.map((c) => ['M', c - 1.4, c + 1.4, sill(s), head(s), 0.04, WINDOW, 0, 2, s + 1])),
    ['A', 2, 5.2, 0.1, 2.9, 0.05, BIG, CAFE, 2], ['A', 5.9, 9.2, 0.1, 2.6, 0.05, BIG, CAFE, 2],
  ],
  boxes: [
    ...posts.map((c, k) => ['M', k === 0 ? 0 : c - 0.42, k === 7 ? L : c + 0.42, -0.8, 4.5, -0.35, 0.5, PALE]),
    ...posts.map((c, k) => ['M', k === 0 ? -0.02 : c - 0.42, k === 7 ? L : c + 0.42, -0.8, 1.9, -0.37, 0.52, FOOT]),
    ...posts.map((c, k) => ['M', k === 0 ? 0 : c - 0.42, k === 7 ? L : c + 0.42, 5.6, 22.9, 0, 0.5, STONE]),
    ...bays.map((c) => ['M', c - 0.2, c + 0.2, 5.6, 19.5, 0, 0.3, STONE]), ...bays.map((c) => ['M', c - 0.15, c + 0.15, 19.7, 22.9, 0, 0.1, STONE]),
    ['M', 0, 0.12, -0.8, 4.5, -2.7, -0.35, PALE],
    ['M', 0, L, 4.5, 5.6, -0.3, 0.62, PALE], ['M', 0, L, 5.6, 5.72, 0, 0.72, 0xb7b0a2],
    ...[1, 2, 3, 4].map((s) => ['M', 0.5, L - 0.5, up(s) - 0.45, up(s) + 0.2, 0, 0.26, STONE]),
    ['M', 0.5, L - 0.5, 21.87, 22.9, 0, 0.12, 0x6f675c], // the shade under the deep loggia, which is only half a metre deep here
    ['M', 0, L, 22.9, 23.55, 0, 0.6, PALE], ['M', 0, L, 23.55, 23.7, 0, 0.8, STONE],
    ...posts.map((c, k) => ['M', k === 0 ? 0 : c - 0.5, k === 7 ? L : c + 0.5, 23.7, 26.1, 0, 0.45, STONE]), ...bays.map((c) => ['M', c - 0.2, c + 0.2, 23.7, 26.1, 0, 0.35, STONE]),
    ['M', 0, L, 26.1, 26.3, 0, 1.5, 0xaaa294], ['M', -0.02, L, 26.3, 26.75, -0.3, 1.75, PALE],
  ],
  floors: [['M', [[0, 0.5], [L, 0.5], [L, -2.75], [0, -2.75]], 4.48, false, 0xcfc8ba]],
  rails: [['M', 0.1, L - 0.1, 26.75, 0.9, 1.6, 'bars', 0xd2cec4], ['M', 24.8, 30.2, -0.1, 0.95, 5.2, 'bars', 0x3d4642]],
  boards: [
    ['M', 4.9, 8.9, 4.68, 5.44, 0.64, 'tsaldari-h2 w1'], ['M', 10, 13.4, 4.68, 5.44, 0.64, 'tsaldari-h2 w2'], ['M', 13.95, 14.65, 4.68, 5.44, 0.64, 'tsaldari-h2 w3'], ['M', 15.4, 19.8, 4.68, 5.44, 0.64, 'tsaldari-h2 w4'], ['M', 20.9, 25.1, 4.68, 5.44, 0.64, 'tsaldari-h2 w5'],
    ...[1, 2, 3].map((s) => ['M', 0.68, 29.58, up(s) + 0.2, up(s) + 1.2, 0.32, 'tsaldari-h2 pierced']), ['M', 0.68, 29.58, up(4) + 0.1, up(4) + 1.15, 0.42, 'tsaldari-h2 pickets'],
    ...[0, 1, 2, 3, 4, 5].flatMap((s) => bays.flatMap((c, b) => [0, 1].filter((i) => !open.has(`${s}-${b}-${i}`)).map((i) => ['M', c + (i ? 0.2 : -1.38), c + (i ? 1.38 : -0.2), sill(s) + 0.04, head(s) - 0.02, 0.08, 'tsaldari-h2 slats']))),
    ['A', 2, 5.2, 3, 4.2, 0.08, 'tsaldari-h2 panel'], ['A', 5.9, 9.2, 2.7, 4.1, 0.08, 'tsaldari-h2 sign'],
    ['A', 10.1, 13.5, 0, 4.2, 0.08, 'tsaldari-h2 shut'], ['A', 14.2, 17.5, 0, 4.2, 0.08, 'tsaldari-h2 gate'], ['A', 18.1, 21.4, 0, 4.2, 0.08, 'tsaldari-h2 office'], ['A', 22.1, 25.3, 0, 4.2, 0.08, 'tsaldari-h2 shut'], ['A', 26, 29, 0, 4.2, 0.08, 'tsaldari-h2 tags'],
    ['M', posts[5] - 0.4, posts[5] + 0.4, 0, 1.88, 0.54, 'tsaldari-h2 foot'], ['M', posts[7] - 0.4, posts[7] + 0.5, 0, 1.88, 0.54, 'tsaldari-h2 foot'],
  ],
  pictures: {
    'tsaldari-h2 w1': [400, 76, word('ΥΠΟΥΡΓΕΙΟ')], 'tsaldari-h2 w2': [340, 76, word('ΕΡΓΑΣΙΑΣ')], 'tsaldari-h2 w3': [70, 76, word('&')], 'tsaldari-h2 w4': [440, 76, word('ΚΟΙΝΩΝΙΚΗΣ')], 'tsaldari-h2 w5': [420, 76, word('ΑΣΦΑΛΙΣΗΣ')],
    'tsaldari-h2 pierced': [700, 26, pierced(false)], 'tsaldari-h2 pickets': [700, 26, pierced(true)], 'tsaldari-h2 slats': [48, 110, slats], 'tsaldari-h2 panel': [40, 20, (g, w, h) => ground(g, w, h, '#d5d3cb')], 'tsaldari-h2 sign': [320, 140, hotel([0.2, 0.8])],
    'tsaldari-h2 shut': [230, 290, shut], 'tsaldari-h2 gate': [230, 290, gate], 'tsaldari-h2 office': [260, 330, office], 'tsaldari-h2 tags': [230, 320, tags], 'tsaldari-h2 foot': [80, 180, foot],
  },
  street: [['clear', 'M', 1.5, 5.2, 1.5, 'tree'], ['clear', 'M', 20.5, 5.2, 1.5, 'tree'], ['clear', 'M', 26.5, 5.2, 4.5, 'tree'], ['bush', 'A', 6.6, 1.3], ['bush', 'A', 7.7, 1.3]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '13_23': { 25657: ministry }, '13_24': { 25658: odeonHotel } };
