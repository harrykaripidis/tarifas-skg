// Πειραιώς where Πέτρου Ράλλη begins, measured on panoramas of 2022 and 2023 (Mapillary 656236186338213, 959543491739530, 938902697407816, 789118402074450, 183160037583644, 715523916264339, 544210146966221).
// A night club in dark slabs, the Σεράφειο of the municipality, and an office block with blue cabinets under its windows. See src/world/portrait.js for what the numbers are.
import { type } from '../../../world/letters.js';
import { BIG, DOOR, OFFICE, SHOP, SMALL, ground, says } from './draw.js';

const AT = [-2386, 222];

/** Walls that nobody drives past: closed, in one colour. */
const closed = (walls, col, to) => ({ storeys: Object.fromEntries(walls.map(([i, long]) => [i, [[long, 'blind', { tint: col }]]])), frames: Object.fromEntries(walls.map(([i]) => [`w${i}`, { wall: i }])), plain: walls.map(([i]) => [`w${i}`, 0, null, -0.8, to, 0, col]) });
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

// ---- Κέντρο Αθηνών
const SLATE = 0x596066, DARK = '#596066';
/** Slabs in courses, the joints partly filled with bright strips. 50 to the metre. */
function slabs(g, w, h) {
  ground(g, w, h, DARK); const r = dice(23);
  for (let y = h, k = 0; y > 0; y -= 37.7, k++) {
    for (let x = -(k % 3) * 34; x < w; x += 98) (g.fillStyle = `rgba(${r() < 0.5 ? '20,24,28' : '150,160,166'},${0.1 * r()})`), g.fillRect(x, y - 37.7, 98, 37.7), (g.fillStyle = 'rgba(190,196,196,.6)'), g.fillRect(x, y - 37.7, 1.5, 37.7);
    (g.fillStyle = 'rgba(30,34,38,.7)'), g.fillRect(0, y - 1, w, 2);
    const a = w * r() * 0.5, l = w * (0.25 + 0.5 * r()); (g.fillStyle = 'rgba(190,194,192,.8)'), g.fillRect(a, y - 2, l, 2.2);
  }
}
function name(g, w, h) {
  ground(g, w, h, DARK), (g.textBaseline = 'alphabetic'), (g.textAlign = 'left');
  // small capitals after a tall one, twice, stretched to the length of the sign
  const parts = [['Κ', 0.98], ['ΕΝΤΡΟ', 0.72], ['Α', 0.98], ['ΘΗΝΩΝ', 0.72]].map(([t, k]) => { g.font = type('tech', h * k); return [t, g.font, g.measureText(t).width + 3]; }), k = (w * 0.96) / parts.reduce((s, q) => s + q[2], 0);
  for (const [d, col] of [[5, '#25292d'], [2.5, '#83888b'], [0, '#f0f2f1']]) { g.save(), g.translate(w * 0.015 + d, h * 0.88 + d * 0.6), g.scale(k, 1), (g.fillStyle = col); let x = 0; for (const [t, font, long] of parts) (g.font = font), g.fillText(t, x, 0), (x += long); g.restore(); }
}
function poster(g, w, h) {
  ground(g, w, h, '#e4e4e2'), (g.fillStyle = '#17181a'), g.fillRect(0, h * 0.18, w, h * 0.45);
  const f = g.createRadialGradient(w / 2, h * 0.405, 8, w / 2, h * 0.405, w * 0.46); f.addColorStop(0, '#f4f4f0'), f.addColorStop(0.72, '#dcdcd8'), f.addColorStop(1, 'rgba(23,24,26,0)'), (g.fillStyle = f), g.beginPath(), g.arc(w / 2, h * 0.405, w * 0.46, 0, 7), g.fill();
  for (const [t, y, s, col] of [['η', 0.27, 0.05, '#26272a'], ['ΑΘΗΝΑ', 0.35, 0.09, '#1a1b1d'], ['τη', 0.425, 0.05, '#26272a'], ['ΝΥΧΤΑ', 0.51, 0.09, '#1a1b1d'], ['Τα φώτα ανάψανε!', 0.76, 0.045, '#26272a']]) says(g, t, w / 2, h * y, w * 0.8, 'comic', h * s, col);
}
const flanks = closed([[0, 9.49], [1, 2.76], [2, 29.24], [3, 27.17]], SLATE, 5);
const club = {
  name: 'pireos-petrou-ralli club', at: AT, seed: 7275, levels: 2, gf: 5, fh: 4.95, back: 0, first: 9, paint: SLATE,
  ring: [[-9.6, -43.9, 0], [-2.7, -50.4, 0], [-4.6, -52.4, 0], [16.8, -72.3, 1], [35.4, -52.5, 1], [7, -26.1, 1]],
  frames: { P: { wall: 4 }, R: { wall: 5 }, B: { wall: 5, from: [0, 1.6], to: [6.5, 1.6] }, ...flanks.frames },
  storeys: { 4: [[19.39, 'blind'], [38.77, 'blind']], 5: [[12.2, 'blind'], [24.34, 'blind']], ...flanks.storeys },
  plain: [['P', 0, null, -0.8, 5, 0, SLATE], ['R', 0, null, -0.8, 5, 0, SLATE], ...flanks.plain],
  panes: [['R', 7.1, 12.6, 0.3, 3.7, 0.06, BIG, SMALL, 3]],
  boxes: [
    ['P', 16.8, 19, 0.58, 3.4, 0, 0.08, 0x8d9290], ['P', 17.88, 17.92, 0.6, 3.36, 0.08, 0.1, 0x55595a], ['R', 0, 6.5, -0.8, 11.2, 0, 1.57, SLATE], ['R', 6.44, 6.56, -0.4, 11, 0, 1.62, 0xc9cccb], ['P', 26.5, 36, 10.8, 11.7, -7, 0.05, 0x6d7478], ['P', 26.3, 36.2, 11.7, 11.95, -7.2, 0.3, 0xe6e6e2],
    ['P', 16.3, 19.5, -0.6, 0.58, 0, 1, 0xa29c92], ['P', 16, 19.8, -0.6, 0.28, 1, 1.5, 0xa29c92],
    // the porch of steel and glass at the entrance, and its steps
    ['R', 6.6, 13.9, 4, 4.18, 0, 3, 0x9aa09c], ...[0, 0.5, 1, 1.5, 2, 2.5, 2.9].map((o) => ['R', 13.5, 13.62, 0.3, 4, o, o + 0.08, 0xaeb2b2]), ['R', 6.7, 6.85, 0.3, 4, 2.8, 2.95, 0x5a5e60],
    ['R', 6.4, 14.2, -0.6, 0.3, 0, 3.4, 0x33363a], ['R', 6.4, 14.6, -0.6, 0.12, 3.4, 4, 0x33363a],
  ],
  boards: [
    ...[0, 1, 2, 3].flatMap((k) => [0, 1].map((j) => ['P', 9.69 * k + 0.01, 9.69 * (k + 1), 5.42 * j, 5.42 * (j + 1), 0.025, 'slabs'])), ...[0, 1].flatMap((k) => [0, 1].map((j) => ['R', 6.56 + 8.89 * k, 6.56 + 8.89 * (k + 1), 5.42 * j, 5.42 * (j + 1), 0.025, 'slabs'])), ...[0, 1].map((j) => ['B', 0, 6.45, 5.55 * j, 5.55 * (j + 1), 0.02, 'few']),
    ['P', 1.2, 11.2, 9.8, 10.82, 0.12, 'name', 0.6], ['R', 9, 21.6, 9.76, 10.82, 0.12, 'name', 0.6], ['P', 11.6, 15.6, 2.6, 9.4, 0.12, 'poster', 0.2], ['P', 0.5, 8.6, 8.2, 9.7, 0.06, 'sky', 0.1], ...[0, 1].map((k) => ['R', 6.7 + 8.6 * k, 15.3 + 8.6 * k, 8.2, 9.7, 0.06, 'sky', 0.1])],
  pictures: { slabs: [480, 268, slabs], few: [310, 268, slabs], name: [620, 60, name], sky: [420, 78, (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#6f9fc4'), f.addColorStop(0.5, '#a3c4da'), f.addColorStop(1, '#5d8db4'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = '#c3c8c8'); for (let k = 0; k <= 7; k++) g.fillRect((w * k) / 7 - 2, 0, 4, h); g.fillRect(0, 0, w, 3), g.fillRect(0, h - 3, w, 3); }], poster: [230, 392, poster] },
  glows: [['R', 9.8, 2.4, 4, 2.4, 2, 1.8]],
};

// ---- the wall of rough stones behind it
function stones(g, w, h) {
  ground(g, w, h, '#8d7a62'); const r = dice(5);
  for (let y = 0; y < h; y += 13) for (let x = -10 * r(); x < w;) { const a = 14 + 20 * r(); (g.fillStyle = ['#b99a74', '#a5825e', '#c4aa86', '#9b7a62', '#b38c66'][Math.floor(5 * r())]), g.beginPath(), g.ellipse(x + a / 2, y + 6, a / 2 - 1, 5.6 + 1.6 * r(), 0.3 * (r() - 0.5), 0, 7), g.fill(); x += a; }
}
const STONE = 0xa98d6c, yard = closed([[0, 9.77], [2, 9.83], [3, 31.85]], STONE, 4.2);
const court = {
  name: 'pireos-petrou-ralli court', at: AT, seed: 16431, levels: 1, gf: 4.2, fh: 0, back: 0, first: 9, paint: STONE,
  ring: [[-5.6, -47.6, 0], [-12.8, -41, 1], [-34.6, -64.2, 1], [-27.4, -70.9, 0]],
  frames: { R: { wall: 1 }, ...yard.frames }, storeys: { 1: [[15.9, 'blind'], [31.84, 'blind']], ...yard.storeys },
  plain: [['R', 0, null, -0.8, 4.2, 0, STONE], ...yard.plain], panes: [['R', 19.6, 20.8, 0, 2.3, 0.07, DOOR]],
  boxes: [['R', 25.3, 31.84, -0.8, 11.2, -9.6, 0.1, SLATE], ['R', 0, 25.3, 5.1, 6, -0.3, -0.2, 0x9aa0a0], ...[4, 12, 20].map((u) => ['R', u, u + 0.4, -0.6, 5.2, 0, 0.12, 0xb9ab92])],
  boards: [...[0, 1, 2].map((k) => ['R', 8.43 * k + 0.02, 8.43 * (k + 1), 0, 5.1, 0.03, 'stones']), ...[0, 1].map((j) => ['R', 25.32, 31.8, 5.55 * j, 5.55 * (j + 1), 0.13, 'few'])],
  pictures: { stones: [340, 206, stones], few: [310, 268, slabs] },
};

// ---- Σεράφειο. The map has one outline for the four storeys over the corner and for the low halls along Πειραιώς: here it is that of the storeys, and the halls are a block at their side.
const BONE = 0xefeae0, SHADE = 0x5b554d, ROW = (k) => 4.2 + 3.1 * k;
const loggia = (f, a, z, k, o = 0, seen = true) => ({
  plain: [[f, a, z, ROW(k) + 0.95, ROW(k) + 2.5, o + 0.03, SHADE]], panes: seen ? [[f, a + 0.5, (a + z) / 2, ROW(k) + 0.98, ROW(k) + 2.3, o + 0.06, SHOP, OFFICE, 2, k + 1]] : [],
  boxes: [[f, a - 0.1, z + 0.1, ROW(k) - 0.05, ROW(k) + 0.95, o, o + 0.35, BONE], [f, a - 0.1, z + 0.1, ROW(k) + 2.5, ROW(k) + 2.75, o, o + 0.35, BONE]],
});
const lit = (f, k, o, list) => list.map(([a, z]) => [f, a, z, ROW(k) + 1, ROW(k) + 2.3, o + 0.04, SHOP, OFFICE, z - a > 1.4 ? 2 : 1, k + 1]);
const deep = [loggia('V', 0.6, 7.4, 2), loggia('V', 7.8, 17.4, 2), loggia('V', 7.8, 17.3, 1), loggia('V', 7.8, 17.2, 0), loggia('V', 17.8, 25.2, 0), loggia('V', 25.6, 32.7, 0), loggia('F', 8.2, 14.2, 2), loggia('F', 1.4, 8.4, 0)];
const rest = closed([[0, 5.89], [1, 9.02], [2, 13.88], [3, 23.55], [6, 8.43]], BONE, 4.2);
const serafio = {
  name: 'pireos-petrou-ralli serafio', at: AT, seed: 21229, levels: 4, gf: 4.2, fh: 3.1, back: 0, first: 9, paint: BONE,
  ring: [[-69, -13.5, 2], [-72.8, -18, 2], [-79.8, -12.3, 2], [-88.8, -22.9, 2], [-70.5, -37.7, 1], [-36, 3.2, 1], [-46.9, 12.7, 2], [-52.4, 6.3, 1]],
  // The outline of the map has a part that stands out towards Πέτρου Ράλλη: on the photographs that front is one line. C looks over the halls, G along their front
  frames: { V: { wall: 4 }, F: { wall: 5 }, C: { wall: 7 }, G: { wall: 7, from: [25.84, 19.8], to: [25.84, 0] }, ...rest.frames },
  storeys: { 4: [[18, 'blind'], [36, 'blind'], [53.51, 'blind']], 5: [[14.46, 'blind']], 7: [[12.92, 'blind'], [25.84, 'blind']], ...rest.storeys },
  plain: [...['V', 'F', 'C'].map((f) => [f, 0, null, -0.8, 4.2, 0, 0xcfc6b4]), ...deep.flatMap((d) => d.plain), ['V', 15.9, 18.2, 0, 2.8, 0.03, SHADE], ['V', 19, 24.4, 0, 3.4, 0.03, SHADE], ['V', 28.2, 33, 0, 3.4, 0.03, SHADE], ['V', 34, 42, 0, 3.4, 0.03, SHADE], ['F', 8.6, 13.6, 0, 3.6, 0.03, SHADE]],
  panes: [
    ...deep.flatMap((d) => d.panes), ...lit('V', 0, 0, [[1.5, 2.6], [4, 6.6]]), ...lit('V', 1, 0, [[1.5, 2.6], [4, 6.6], [18.5, 21], [22.3, 24.8], [26.2, 28.7], [30, 32.4]]), ...lit('V', 2, 0, [[18.6, 21], [22.5, 25], [26.3, 28.8], [30.2, 31.5], [34.9, 37.9], [38.1, 41.2]]),
    ...[0, 1].flatMap((k) => lit('V', k, 0.93, [[35.6, 38.2], [40.5, 43.1]])), ...[0, 1, 2].flatMap((k) => lit('V', k, 0, [[44.8, 45.8], [47.4, 49.2], [50.4, 51.5]])), ...lit('F', 2, 0, [[4, 6.4]]), ...lit('F', 1, 0, [[4, 6.4], [7.8, 9]]),
    ['F', 1.6, 7.8, 0.2, 2.9, 0.05, BIG, OFFICE, 3, 1], ['V', 42.4, 50, 0.3, 2.9, 0.05, BIG, OFFICE, 4, 1],
    ...[0, 1, 2].map((k) => ['G', 0.6 + 6.4 * k, 6.4 + 6.4 * k, 0.5, 3, 0.09, BIG, OFFICE, 4, 1]),
  ],
  boxes: [
    ['V', 7.7, 18, 14.4, 15.4, -6, 0.05, BONE], ['V', 33.4, 43.9, 3.6, 10.9, 0, 0.93, 0xf3efe7], ...deep.flatMap((d) => d.boxes), ...[0, 1, 2].map((k) => ['V', 9.7, 10.1, ROW(k) + 0.9, ROW(k) + 2.55, 0.03, 0.38, BONE]), ['V', 3.4, 3.8, ROW(2) + 0.9, ROW(2) + 2.55, 0.03, 0.38, BONE],
    ...[0.2, 5.2, 9.8, 13.9].map((u) => ['F', u, u + 0.5, -0.6, 4.05, 0, 0.55, 0xe2dccf]), ['F', 0, 14.46, 4, 4.35, 0, 0.6, BONE], ['F', -13, 5.8, -0.8, 1.5, 9.4, 9.8, 0xd9d2c0], ['F', 8, 18.6, -0.8, 1.5, 9.4, 9.8, 0xd9d2c0],
    ['C', 0.1, 25.8, -0.8, 4.4, 0.02, 39.6, 0xe6dfd0], ['C', 25.6, 25.87, 0.5, 3, 0.3, 39.3, 0x4c5a60], ['C', 25.8, 27.3, 3.35, 4.4, 0, 19, 0xe6dfd0], ...[0, 6.4, 12.8, 19.2].map((o) => ['C', 25.8, 26.4, -0.6, 3.35, o, o + 0.45, 0xe6dfd0]),
  ],
  // the low wall of white stones along the pavement, and the green railing on it: the ground there is almost a metre above the foot of the house
  hedges: [['F', 0.5, 13.6, 4.6, 0.7], ['F', -12, 5.4, 8.9, 2.1], ['F', 8.4, 18, 8.9, 2.1]],
  rails: [['F', -13, 5.8, 1.5, 1.1, 9.6, 'bars', 0x3f6a58], ['F', 5.9, 7.9, 0.9, 1.7, 9.6, 'bars', 0x3f6a58], ['F', 8, 18.6, 1.5, 1.1, 9.6, 'bars', 0x3f6a58]],
  boards: [['F', 10.4, 13.9, 10.82, 11.28, 0.38, 'name'], ['V', 1, 4.5, 10.82, 11.28, 0.38, 'name']], pictures: { name: [230, 30, (g, w, h) => (ground(g, w, h, '#efeae0'), says(g, 'ΣΕΡΑΦΕΙΟ', w / 2, h * 0.54, w * 0.94, 'plain', h * 0.95, '#55524e'))] },
};

// ---- the offices with the blue cabinets: high in the middle, which is what stops a car, and low at both ends
const CONCRETE = 0xbdbdb6, CABINET = 0x33475a, UP = (k) => 6 + 3.4 * k;
const BAYS = [[0.3, 5], [5.5, 11.6], [12.1, 18.3], [18.8, 25], [25.5, 31.6], [32.3, 37.7]], TALL = [1, 2, 3, 4], ENDS = [[8.9, 16.5], [17, 24.4]];
/** One storey of a bay: windows, the ribbed parapet under them, and the cabinet in its middle. */
const office = (f, [a, z], k) => { const y = UP(k), m = (a + z) / 2; return [[f, a, z, y, y + 1.35, 0, 0.18, 0xcfcdc2], [f, a, z, y + 1.02, y + 1.2, 0.18, 0.42, 0xd6d4ca], [f, a, z, y + 0.35, y + 0.45, 0.18, 0.3, 0xd6d4ca], [f, m - 1.05, m + 1.05, y + 0.1, y + 1.65, 0.1, 0.6, CABINET], [f, m - 1.05, m + 1.05, y + 0.84, y + 0.88, 0.6, 0.62, 0x22384f]]; };
const glazed = (f, [a, z], k) => [f, a, z, UP(k) + 1.35, UP(k) + 3, 0.05, BIG, OFFICE, 4, k];
const screen = (col, line, step) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = line); for (let y = 0; y < h; y += step) g.fillRect(0, y, w, 2); for (let k = 0; k <= 5; k++) g.fillRect((w * k) / 5 - 1, 0, 2, h); };
const sides = closed([[0, 27], [1, 25.44]], CONCRETE, 6);
const offices = {
  name: 'pireos-petrou-ralli offices', at: AT, seed: 12541, levels: 6, gf: 6, fh: 3.4, back: 0, first: 9, paint: CONCRETE,
  ring: [[12.37, 56.33, 0], [-7.77, 74.31, 1], [-23.33, 54.19, 1], [-2.8, 36.65, 1]],
  frames: { P: { wall: 2, from: [-5, 0], to: [33, 0] }, E: { wall: 3, from: [0, 5], to: [24.85, 5] }, ...sides.frames }, storeys: { 2: [[27, 'blind']], 3: [[24.85, 'blind']], ...sides.storeys },
  plain: [['P', 0, null, -0.8, 6, 0, CONCRETE], ['E', 0, null, -0.8, 6, 0, CONCRETE], ...sides.plain],
  panes: [...BAYS.map((q) => glazed('P', q, 1)), ...TALL.flatMap((i) => [2, 3, 4].map((k) => { const q = glazed('P', BAYS[i], k); return (q[5] = 0.08), q; })), ...ENDS.map((q) => glazed('E', q, 1)), ['E', 3.6, 6.8, 0, 2.7, 0.05, DOOR, 0, 2]],
  boxes: [
    ['P', 0.06, 5, -0.8, 13.75, -24.6, -0.02, CONCRETE], ['P', 32, 37.95, -0.8, 13.75, -24.6, -0.02, CONCRETE], ['P', 3.9, 33.1, 23.4, 24.1, -12.8, 1.7, 0xc6c6be], ['P', 4.4, 32.6, 23.1, 23.4, -12.4, 1, 0xa7a69e], ['P', 7, 11, 24.1, 27, -12, -8, CONCRETE], ...[7.3, 8.4, 9.5, 10.6].map((u) => ['P', u, u + 0.08, 26.9, 28.6, -10, -9.9, 0x7c8084]),
    // the slabs that run out over the ground floor and over the low ends
    ['P', -1.2, 39, 5.55, 6.05, 0, 1.6, 0xc6c6be], ['E', 8.4, 24.74, 5.55, 6.05, 0, 1.6, 0xc6c6be], ['P', -1.4, 4.95, 13, 13.8, -3, 1.6, 0xc6c6be], ['P', 32.05, 39, 13, 13.8, -3, 1.6, 0xc6c6be], ['E', 8.4, 24.74, 13, 13.8, -3, 1.6, 0xc6c6be], ['P', 11.7, 25.4, 16.05, 16.35, 0, 1.4, 0xc6c6be],
    ...[0, 5.05, 11.65, 18.35, 25.05, 31.65, 37.7].map((u, i) => ['P', u, u + 0.4, -0.6, i > 0 && i < 6 ? 23.2 : 13, 0, 0.5, 0xd3d3cc]), ...[8.45, 16.55, 24.4].map((u) => ['E', u, u + 0.34, -0.6, 13, 0, 0.5, 0xd3d3cc]),
    ...BAYS.flatMap((q) => office('P', q, 1)), ...TALL.flatMap((i) => [2, 3, 4].flatMap((k) => office('P', BAYS[i], k))), ...ENDS.flatMap((q) => office('E', q, 1)),
    ...[2.4, 3.4].map((y) => ['E', 8.8, 24.4, y - 0.9, y - 0.87, 0, 0.03, 0x8f9089]), ['E', 3.3, 7.4, 3.2, 12.4, 0, 0.5, 0x2d3440], ['P', 25.6, 31.5, -0.4, 4.2, 0, 0.08, 0x263f63],
    ['P', 1, 37, -0.6, 0.8, 3.1, 3.3, 0xdedcd4], ['P', 1, 37, 0.8, 2.3, 3.15, 3.25, 0x233a33], ...[4.3, 13.6].map((y) => ['P', 34, 34.1, y - 0.3, y - 0.2, 0, 0.1, CONCRETE]),
  ],
  hedges: [['P', 1, 36.6, 4.2, 0.55]],
  rails: [['P', -1.3, 4.9, 13.8, 0.9, 1.5, 'bars', 0xb9bdc0], ['P', 32.1, 38.9, 13.8, 0.9, 1.5, 'bars', 0xb9bdc0], ['E', 8.5, 24.7, 13.8, 0.9, 1.5, 'bars', 0xb9bdc0]],
  boards: [...[2, 3, 4, 5].map((i) => ['P', ...BAYS[i], 6.3, 8.9, 0.04, 'blue']), ...[0, 1].map((i) => ['P', ...BAYS[i], 6.3, 8.9, 0.04, 'dark']), ...ENDS.map((q) => ['E', ...q, 6.3, 8.9, 0.04, 'dark']), ...[0, 1, 2, 3].map((i) => ['P', BAYS[i][0] + 0.2, BAYS[i][1] - 0.2, 3.5, 4.9, 0.04, 'grille']), ...ENDS.map(([a, z]) => ['E', a + 0.3, z - 0.3, 3.5, 4.9, 0.04, 'grille']), ['E', 3.32, 7.38, 3.22, 12.38, 0.53, 'louvre']],
  pictures: { blue: [220, 94, screen('#3f5a78', '#283c54', 23)], dark: [260, 94, screen('#2a3342', '#161b24', 8)], grille: [220, 52, screen('#6d7476', '#23272b', 9)], louvre: [130, 292, screen('#39414f', '#171b22', 9)] },
  glows: [['E', 5.2, 1.6, 3, 1.6, 1.8, 2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '8_27': { 7275: club, 16431: court, 21229: serafio }, '8_28': { 12541: offices } };
