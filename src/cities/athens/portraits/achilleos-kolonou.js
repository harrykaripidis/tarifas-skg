// Αχιλλέως with Κολωνού. Measured on Mapillary 504809591052449, 207797941591739, 1448822998875665, 1111896589713273, 161895936512265 (August 2022)
// and 7378023238939347, 1088964868389465, 568304244455213, 1266854220511740, 364456109072005, 568383647796952, 313486010857642, 781749879879165, 777444566566869, 1161030461386273 (April 2022).
// The map draws the bank and the Wyndham about 2.4 m too far into Αχιλλέως: two photographs each put their fronts further back, and the rings follow the photographs.
import { BIG, CAFE, OFFICE, WINDOW, ground, says } from './draw.js';

const AT = [-1252, -1072];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const upTo = (n) => [...Array(n).keys()];
const blind = (...lengths) => Object.fromEntries(lengths.map(([wall, long]) => [wall, [[long, 'blind']]]));

const WHITE = 0xd3d6d6, BEAM = 0xc3c8ca, MARBLE = 0xcfc8ba;
const roomsY = (k) => 7.82 + 2.92 * k;
const lobby = (g, w, h) => { ground(g, w, h, '#a8a396'), (g.fillStyle = '#6f6a5f'); for (let x = 0; x < w; x += 9) g.fillRect(x, 0, 2, h); (g.fillStyle = '#5a3a28'), g.fillRect(w * 0.5, h * 0.35, w * 0.16, h * 0.5), says(g, 'Crystal City', w * 0.58, h * 0.61, w * 0.14, 'slab', h * 0.36, '#c9a27a'); };
const gate = (g, w, h) => { ground(g, w, h, '#a3aaa0'); (g.fillStyle = '#7d857c'); for (let x = 0; x < w; x += 8) g.fillRect(x, 0, 2, h); };
const curtains = (g, w, h) => { ground(g, w, h, '#40586a'); for (const a of [0, 0.84]) for (let k = 0; k < 6; k++) (g.fillStyle = k % 2 ? '#8fa5a4' : '#7b9293'), g.fillRect(w * (a + 0.027 * k), 0, w * 0.027 + 1, h); (g.fillStyle = '#8b999c'), g.fillRect(0, h * 0.86, w, h * 0.14), (g.fillStyle = '#c5c9c8'), g.fillRect(w * 0.49, 0, 5, h), g.fillRect(0, 0, w, 4), g.fillRect(0, h - 5, w, 5); };
const crystal = (g, w, h) => { ground(g, w, h, '#c9cbc9'), says(g, 'CRYSTAL CITY HOTEL', w / 2 + 1, h * 0.56, w * 0.97, 'slab', h * 0.84, '#5a6468', 800), says(g, 'CRYSTAL CITY HOTEL', w / 2, h * 0.52, w * 0.97, 'slab', h * 0.84, '#23728a', 800); };
const high = (g, w, h) => { ground(g, w, h, '#d3d6d6'); for (const [t, y] of [['CRYSTAL CITY', 0.28], ['HOTEL', 0.76]]) says(g, t, w / 2 + 2, h * y + 2, w * 0.94, 'slab', h * 0.4, '#8b9296', 800), says(g, t, w / 2, h * y, w * 0.94, 'slab', h * 0.4, '#5f7f8c', 800); };
const plants = [0x3f6b2e, 0x8f2f2c, 0x6d8a35, 0x35582b, 0x4d7a33, 0xa23c35, 0x3b6430, 0x7b9440, 0x3f6b2e, 0x44682f];
const crystalCity = {
  name: 'achilleos-kolonou crystal', at: AT, seed: 15235, levels: 8, gf: 4.9, fh: 2.92, back: 0, first: 9, paint: WHITE, slab: [0.2, BEAM],
  ring: [[4, -35.2, 2], [4.1, -32.8, 2], [13.7, -35.9, 0], [17.2, -18.1, 1], [-0.45, -13.5, 1], [-1.15, -19, 1], [-7.1, -17.4, 1], [-10.7, -25.9, 0]],
  frames: { S: { wall: 3 }, W: { wall: 4 }, G: { wall: 5 }, K: { wall: 6 }, A: { wall: 3, from: [0, -3.5], to: [18.24, -3.5] }, end: { wall: 3, from: [18.24, -3.5], to: [18.24, 0] } },
  storeys: blind([3, 18.24], [4, 5.54], [5, 6.16], [6, 9.23]),
  // The arcade is open towards Κολωνού as well: only the first two metres of that side are wall.
  plain: [['A', 0, null, -0.8, 4.9, 0, 0xb9b4a6], ['end', 0, null, -0.8, 4.9, 0, WHITE], ['W', 0, 2.05, -0.8, 4.9, 0, WHITE], ['G', 0, null, -0.8, 4.9, 0, WHITE], ['K', 0, null, -0.8, 4.9, 0, WHITE]],
  panes: [
    ['A', 0.4, 17.8, 0.1, 3, 0.05, BIG, CAFE, 6], ['S', 0.4, 18, 5, 7.3, 0.04, BIG, OFFICE, 6, 1], 
    ...upTo(6).map((k) => ['S', 0.3, 18, roomsY(k) + 0.85, roomsY(k) + 2.6, 0.04, BIG, OFFICE, 6, k + 2]),
    ...upTo(6).map((k) => ['K', 0.4, 8.9, roomsY(k) + 0.85, roomsY(k) + 2.6, 0.04, BIG, OFFICE, 3, k + 2]),
  ],
  boxes: [
    ...[0, 6.1, 12.3, 17.5].map((u) => ['S', u, u + 0.7, -0.8, 4, -0.75, 0, MARBLE]),
    ['S', -0.9, 18.24, 3.92, 4.9, 0, 1.2, 0xc9cbc9], ['S', 0, 18.24, 4, 4.88, -0.3, 0, 0xc9cbc9], ['W', 2, 5.5, 4, 4.88, -0.3, 0, WHITE], ['K', 0.3, 9, 3.92, 4.9, 0, 1.3, 0xc9cbc9],
    ...plants.map((c, k) => ['S', 0.5 + 1.7 * k, 1.8 + 1.7 * k, 4.9, 5.3 + 0.1 * (k % 3), 0.55, 1.05, c]),
    ...upTo(6).flatMap((k) => [['S', -0.1, 18.24, roomsY(k), roomsY(k) + 0.32, 0, 1, BEAM], ['S', -0.1, 18.24, roomsY(k) + 0.5, roomsY(k) + 0.85, 0.8, 1.05, WHITE], ['K', 0, 9.2, roomsY(k), roomsY(k) + 0.32, 0, 0.9, BEAM], ['K', 0, 9.2, roomsY(k) + 0.5, roomsY(k) + 0.85, 0.7, 0.95, WHITE]]),
    ...upTo(7).map((k) => ['S', 0.02 + 2.98 * k, 0.24 + 2.98 * k, 7.6, 25.3, 0, 0.88, WHITE]),
    ['S', -0.05, 18.24, 25.1, 25.7, 0, 1.1, 0xb4bcc0],
  ],
  floors: [['S', [[0, 0], [18.24, 0], [18.24, -3.5], [0, -3.5]], 4, false, 0xd8d6cf]],
  rails: [['S', -0.8, 18.2, 4.9, 0.55, 1.15, 'bars', 0xb9bdbd]],
  boards: [['A', 0.3, 17.9, 3.05, 4, 0.06, 'lobby', 0.1], ['S', 4, 14.6, 3.98, 4.84, 1.23, 'crystal', 0.25], ['W', 1.9, 5.3, 10.8, 12.9, 0.05, 'high'], ['W', 2.2, 5.3, 5.05, 7.3, 0.05, 'curtains', 0.1], ['G', 4.5, 6.1, 0, 3.3, 0.06, 'gate'], ['K', 0.5, 5, 0, 3.3, 0.06, 'gate']],
  pictures: { lobby: [690, 38, lobby], crystal: [700, 57, crystal], high: [238, 147, high], gate: [120, 200, gate], curtains: [217, 158, curtains] },
  street: [['planter', 'S', 4, 0.5], ['planter', 'S', 7.6, 0.5], ['planter', 'S', 11, 0.5], ['bush', 'S', 5.2, 0.5, 0.6], ['bush', 'S', 14, 0.4, 0.6], ['bush', 'S', 15.6, 0.4, 0.6]],
  glows: [['S', 9, -1.4, 5, 2.5, 2.6, 1.2]],
};

const STONE = 0xb9b1a3, PANEL = 0x7d7a76, TEAL = '#0f8088';
const mark = (g, x, y, a) => { (g.fillStyle = TEAL), g.fillRect(x - a / 2, y - a / 2, a, a), (g.strokeStyle = '#eef2f0'), (g.lineWidth = a * 0.06), g.beginPath(), g.ellipse(x, y, a * 0.38, a * 0.24, 0, 0, 7), g.stroke(), (g.fillStyle = '#eef2f0'); for (let k = -2; k < 3; k++) g.fillRect(x + k * a * 0.12 - a * 0.03, y - a * 0.1, a * 0.06, a * 0.2); };
function bank(g, w, h) {
  ground(g, w, h, '#c4beb2'), says(g, 'ΕΘΝΙΚΗ ΤΡΑΠΕΖΑ', w * 0.24, h * 0.53, w * 0.36, 'plain', h * 0.5, '#24605f', 800), mark(g, w * 0.48, h / 2, h * 0.94);
  says(g, 'NATIONAL BANK', w * 0.68, h * 0.53, w * 0.3, 'plain', h * 0.5, '#24605f', 800), says(g, 'NBG GROUP', w * 0.94, h * 0.56, w * 0.1, 'plain', h * 0.28, '#24605f'), (g.fillStyle = '#c99a3a'), g.fillRect(w * 0.84, h * 0.52, w * 0.045, 4), g.fillRect(0, h * 0.52, w * 0.045, 4);
}
function teal(g, w, h) { ground(g, w, h, TEAL); const r = dice(9); for (let k = 0; k < 46; k++) (g.fillStyle = ['#e4d53a', '#7fb9a4', '#0b636c'][k % 3]), g.fillRect(8 * Math.floor((w / 8) * (k % 2 ? r() * 0.3 : 0.7 + r() * 0.3)), 8 * Math.floor((h / 8) * r()), 8, 8); }
const poster = (words) => (g, w, h) => { const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#aeb9ba'), f.addColorStop(1, '#8d999c'), (g.fillStyle = f), g.fillRect(0, 0, w, h); words.forEach((t, k) => says(g, t, w * 0.6, h * (0.2 + 0.2 * k), w * 0.75, 'plain', h * 0.17, '#e9f2f0')); if (!words.length) (g.fillStyle = '#d8dad5'), g.fillRect(w * 0.55, h * 0.2, w * 0.3, h * 0.8); (g.fillStyle = '#34383a'), g.fillRect(w / 2 - 3, 0, 6, h), g.fillRect(0, 0, w, 4); };
function shutters(g, w, h) {
  ground(g, w, h, '#2b2724'); const m = w / 10.88; for (const [a, z] of [[0.2, 2.4], [2.6, 4.2], [5, 6.7]]) { (g.fillStyle = '#211916'), g.fillRect(a * m, h * 0.1, (z - a) * m, h * 0.9), (g.fillStyle = '#130e0c'); for (let y = h * 0.1; y < h; y += 6) g.fillRect(a * m, y, (z - a) * m, 2); }
  (g.fillStyle = '#123c3c'), g.fillRect(4.25 * m, h * 0.3, 0.7 * m, h * 0.62), (g.fillStyle = '#9fd0c8'), g.fillRect(4.38 * m, h * 0.44, 0.44 * m, h * 0.13);
  (g.fillStyle = '#2a2927'), g.fillRect(6.8 * m, 0, 4.08 * m, h); const r = dice(5); (g.strokeStyle = 'rgba(200,195,180,.25)'), (g.lineWidth = 1.5); for (let k = 0; k < 24; k++) { const x = (6.9 + 3.8 * r()) * m, y = h * r(); g.beginPath(), g.moveTo(x, y), g.lineTo(x + 24 * r(), y + 26 * r()), g.stroke(); }
  mark(g, 7.4 * m, h * 0.34, 0.45 * m), says(g, 'ΕΘΝΙΚΗ', 8.5 * m, h * 0.3, 1.5 * m, 'plain', h * 0.09, '#d08f35'), says(g, 'ΤΡΑΠΕΖΑ', 8.5 * m, h * 0.4, 1.5 * m, 'plain', h * 0.09, '#d08f35');
}
// The sun reaches into the arcades and makes dark pictures pale, so shutters and marble are painted darker than they look in the photographs.
const roller = (g, w, h) => { ground(g, w, h, '#211916'); (g.fillStyle = '#130e0c'); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); g.fillRect(w * 0.49, 0, 5, h); };
const zeus = (g, w, h) => { ground(g, w, h, '#142040'), says(g, 'ZEUS', w / 2, h * 0.16, w * 0.8, 'plain', h * 0.13, '#c9d6e6'); (g.fillStyle = '#7d9cc4'); for (let k = 0; k < 6; k++) g.save(), g.translate(w * (0.3 + 0.4 * (k % 2)), h * (0.38 + 0.2 * (k >> 1))), g.rotate(-0.4), g.fillRect(-w * 0.15, -h * 0.05, w * 0.3, h * 0.1), g.restore(); };
function hoarding(g, w, h) {
  ground(g, w, h, '#6d6a66'); (g.fillStyle = '#4e4b48'); for (let k = 1; k < 4; k++) g.fillRect((w * k) / 4, 0, 5, h);
  (g.fillStyle = '#241f33'), g.fillRect(w * 0.03, h * 0.22, w * 0.27, h * 0.5), says(g, 'EXPRESS', w * 0.19, h * 0.42, w * 0.2, 'plain', h * 0.12, '#e8e4ee', 800), says(g, 'TRAVEL', w * 0.19, h * 0.56, w * 0.2, 'plain', h * 0.12, '#e8e4ee', 800), (g.fillStyle = '#d9632d'), g.fillRect(w * 0.045, h * 0.34, w * 0.03, h * 0.28);
  (g.fillStyle = '#f0f0ea'), g.fillRect(w * 0.34, h * 0.3, w * 0.36, h * 0.3), (g.fillStyle = '#e8dc3c'), g.fillRect(w * 0.34, h * 0.6, w * 0.36, h * 0.14), says(g, 'GRECIA - MOLDOVA', w * 0.52, h * 0.47, w * 0.34, 'plain', h * 0.13, '#2d8a3c', 800);
  (g.fillStyle = '#f0f0ea'), g.fillRect(w * 0.74, h * 0.04, w * 0.23, h * 0.2), says(g, 'ATHINE TIRANE', w * 0.855, h * 0.14, w * 0.21, 'plain', h * 0.11, '#b5262a', 800), (g.fillStyle = '#231c1a'), g.fillRect(w * 0.74, h * 0.24, w * 0.23, h * 0.7);
  ['ATHINA', 'LAMIA', 'LARISA', 'KORCE', 'POGRADEC', 'ELBASAN', 'DURRES', 'TIRANE'].forEach((t, k) => says(g, t, w * 0.855, h * (0.3 + 0.082 * k), w * 0.2, 'plain', h * 0.07, '#e0b23c'));
}
const parking = (g, w, h) => { ground(g, w, h, '#e3e3df'); [...'PARKIN'].forEach((t, k) => says(g, t, w / 2, h * (0.08 + 0.125 * k), w * 0.8, 'plain', h * 0.115, '#707b8c', 800)); (g.fillStyle = '#26458f'), g.fillRect(w * 0.08, h * 0.82, w * 0.84, h * 0.16), says(g, '21', w / 2, h * 0.905, w * 0.7, 'plain', h * 0.14, '#f2f2f2', 800); };
/** One front of the bank: ribs from the sign up, and between them deep loggias with grey parapets. */
const loggias = (f, long, ribs, last) => [
  ...ribs.map((u) => [f, u, u + 0.4, 3.9, 19.4, 0, 0.5, STONE]), ...upTo(last).flatMap((k) => [[f, 0, long, 6.75 + 3.1 * k, 7.1 + 3.1 * k, 0, 0.42, STONE], [f, 0.3, long - 0.3, 7.1 + 3.1 * k, 7.85 + 3.1 * k, 0.3, 0.38, PANEL]]), [f, 0, long, 19.1, 19.75, 0, 0.55, STONE],
];
const national = {
  name: 'achilleos-kolonou bank', at: AT, seed: 28892, levels: 6, gf: 3.9, fh: 3.1, back: 0, first: 9, paint: 0xaaa397, slab: [0.2, STONE],
  ring: [[-7.6, 14.9, 1], [4.6, 17.4, 1], [9.4, 25.6, 0], [-1.2, 31.3, 2], [-5, 24.8, 2], [-8.8, 26.4, 2], [-10.7, 22, 1], [-11.5, 15.9, 1]],
  frames: {
    N: { wall: 0 }, K: { wall: 1 }, W: { wall: 6 }, C: { wall: 7 }, A: { wall: 0, from: [1.57, -3.5], to: [12.45, -3.5] }, endN: { wall: 0, from: [12.45, -3.5], to: [12.45, 0] },
    B: { wall: 1, from: [0, -3.5], to: [7.93, -3.5] }, endK: { wall: 1, from: [0, 0], to: [0, -3.5] }, blade: { wall: 6, from: [0.4, 0.1], to: [0.4, 0.85] }, blade2: { wall: 6, from: [0.46, 0.85], to: [0.46, 0.1] },
  },
  storeys: blind([0, 12.45], [1, 9.5], [6, 6.15], [7, 4.03]),
  worn: { W: 0.7 },
  plain: [['A', 0, null, -0.8, 3.9, 0, 0x3b3632], ['B', 0, null, -0.8, 3.9, 0, 0x3b3632], ['endN', 0, null, -0.8, 3.9, 0, STONE], ['endK', 0, null, -0.8, 3.9, 0, STONE], ['C', 0, null, -0.8, 3.9, 0, STONE], ['W', 0, null, -0.8, 3.9, 0, 0x7a5a50]],
  panes: [
    ...[0.45, 4.15, 7.8].map((u) => ['K', u * 0.77, u * 0.77 + 2.45, 4.75, 6.65, 0.04, BIG, OFFICE, 2, 1]), ['C', 0.5, 3.5, 4.75, 6.65, 0.04, BIG, OFFICE, 2, 1],
    ...upTo(4).flatMap((k) => [['N', 0.4, 11.2, 7.9 + 3.1 * k, 9.75 + 3.1 * k, 0.04, BIG, OFFICE, 3, k + 2], ['K', 0.4, 9.1, 7.9 + 3.1 * k, 9.75 + 3.1 * k, 0.04, BIG, OFFICE, 3, k + 2], ['C', 0.5, 3.5, 7.9 + 3.1 * k, 9.75 + 3.1 * k, 0.04, BIG, OFFICE, 1, k + 2]]),
  ],
  boxes: [
    ['N', 0, 1.1, -0.8, 3, -1, 0, 0xb8a78f], ['N', 10.9, 11.8, -0.8, 3, -1, 0, 0xb8a78f], ['K', 0, 1.1, -0.8, 3, -0.9, 0, 0xb8a78f],
    ['N', -0.1, 12.45, 2.95, 3.88, -0.2, 0.3, 0xc4beb2], ['K', 0, 9.6, 2.96, 3.87, -0.2, 0.3, 0xc4beb2], ['C', 0, 4, 2.96, 3.87, 0, 0.3, 0xc4beb2],
    ...loggias('N', 12.45, [0, 3.65, 7.3, 10.95], 5), ...loggias('K', 9.5, [0.02, 3, 6.05, 9.08], 5), ...loggias('C', 4.03, [0.04, 3.6], 5), ['K', 0.4, 9.1, 3.95, 4.7, 0.05, 0.3, PANEL],
    // Where the neighbour was torn down, its brown plaster stayed on the lower wall and the rest was whitewashed.
    ['W', 0, 6.1, 3.9, 8.6, 0, 0.03, 0x75584e], ['W', 0, 6.1, 8.6, 19.4, 0, 0.03, 0xd6d4ce],
  ],
  floors: [['N', [[0, 0], [12.45, 0], [12.45, -3.5], [1.57, -3.5]], 3.02, false, 0xa9a296], ['K', [[0, 0], [9.5, 0], [7.93, -3.5], [0, -3.5]], 3.03, false, 0xa9a296]],
  boards: [
    ['N', 1.6, 10, 3, 3.84, 0.33, 'bank', 0.3], ['K', 0.7, 9.1, 3, 3.84, 0.33, 'bank', 0.3], ['C', 0.3, 3.8, 3.24, 3.6, 0.33, 'bank', 0.2],
    ...[0.45, 4.1, 7.75].flatMap((u, k) => [['N', u, u + 3.1, 3.92, 4.7, 0.2, 'teal'], ['N', u, u + 3.1, 4.72, 6.7, 0.06, k === 1 ? 'words' : 'pale', 0.05]]),
    ['A', 0, 10.88, 0, 3, 0.06, 'shutters', 0.06], ['B', 2.4, 7.9, 0, 2.9, 0.06, 'roller'], ['C', 0.5, 2.6, 0.2, 2.8, 0.06, 'zeus'], ['W', 0.6, 6.1, 0, 3, 0.12, 'hoarding'], ['blade', 0, 0.75, 3.3, 6.3, 0.01, 'parking', 0.1], ['blade2', 0, 0.75, 3.3, 6.3, 0.01, 'parking', 0.1],
  ],
  pictures: {
    bank: [690, 69, bank], teal: [248, 64, teal], words: [248, 158, poster(['Στηρίζουμε', 'τις επιχειρήσεις', 'για να πάνε', 'μπροστά'])], pale: [248, 158, poster([])],
    shutters: [690, 190, shutters], roller: [200, 105, roller], zeus: [190, 235, zeus], hoarding: [600, 327, hoarding], parking: [75, 300, parking],
  },
  street: [['clear', 'K', 2, 7.9, 2.5, 'tree'], ['clear', 'K', 2, 7.9, 2.5, 'stuff'], ['clear', 'N', 18.2, 10, 3, 'stuff'], ['clear', 'N', 30, 10, 6, 'tree'], ['clear', 'N', 42, 10, 6, 'tree'], ['cabinet', 'N', 2.3, 4], ['basket', 'N', 3.1, 4], ...[5.2, 6.7, 8.2].map((u) => ['bollard', 'N', u, 3.6]), ['clear', 'N', 18.2, 10, 2.5, 'tree'], ['clear', 'N', 22.4, 6.6, 5, 'tree'], ...[2.6, 4.1, 5.6, 7.1, 8.6].map((u) => ['bollard', 'K', u, 1.5])],
};

const CREAM = 0xe2d6bf, PALE = 0xebe3d3, PEACH = 0xcf9c78;
const FOOT = 10.1, PITCH = 2.85;
const wyndham = (g, w, h) => { ground(g, w, h, '#e3cba8'); (g.fillStyle = '#f0ece2'), g.fillRect(w * 0.33, 0, w * 0.34, h * 0.68), says(g, 'WYNDHAM GRAND', w / 2, h * 0.86, w * 0.98, 'plain', h * 0.17, '#3f4246', 800); };
/** Windows in pale frames two storeys high, peach between them, as on every side of the hotel; the top two storeys are one long loggia. */
const tower = (f, long, from, step, n) => ({
  panes: [...upTo(5).map((k) => upTo(n).map((i) => [f, from + step * i, from + step * i + 1.95, FOOT + 0.75 + PITCH * k, FOOT + 2.4 + PITCH * k, 0.05, BIG, OFFICE, 1, k + 1])).flat(), ...[5, 6].map((k) => [f, from + step, from + step * (n - 1) - 1.4, FOOT + 0.8 + PITCH * k, FOOT + 2.5 + PITCH * k, 0.05, BIG, OFFICE, 2 * (n - 2), k + 1])],
  boxes: [
    ...upTo(n).flatMap((i) => [[f, from - 0.2 + step * i, from + step * i, FOOT + 0.4, FOOT + 14, 0, 0.18, PALE], [f, from + 1.95 + step * i, from + 2.15 + step * i, FOOT + 0.4, FOOT + 14, 0, 0.18, PALE]]),
    ...upTo(5).map((k) => upTo(n).map((i) => [f, from + step * i, from + step * i + 1.95, FOOT + 0.05 + PITCH * k, FOOT + 0.7 + PITCH * k, 0, 0.07, PEACH])).flat(),
    [f, from + step - 0.5, from + step * (n - 1) - 0.9, FOOT + 14.2, FOOT + 14.6, 0, 0.7, PALE], [f, 0, long, FOOT + 19.6, FOOT + 20.4, 0, 0.9, PALE],
    [f, 0, long, 9.2, 9.55, 0, 0.25, PALE], [f, 0, long, 9.55, 10.1, 0, 0.55, PALE],
  ],
});
const north = tower('N', 27.24, 2.3, 3.87, 6), west = tower('W', 48.3, 3.4, 3.8, 11);
const posts = [4.7, 8.8, 12.7, 16.7], side = upTo(11).map((k) => 6.6 + 3.6 * k);
const grand = {
  name: 'achilleos-kolonou wyndham', at: AT, seed: 2743, levels: 8, gf: FOOT, fh: PITCH, back: 0, first: 9, paint: CREAM, slab: [0.2, PALE],
  // Cut in two on Κολωνού only because nothing may stand more than 20 m from a corner of its ring.
  ring: [[14.4, 7.6, 1], [40.9, 1.3, 1], [65.7, 2.7, 1], [72, 6.8, 1], [73.4, 13.9, 1], [68.4, 38, 1], [40.5, 53.6, 1], [35.4, 52.8, 1], [23.4, 31.85, 1], [11.4, 10.9, 1]],
  frames: {
    N: { wall: 0 }, W: { wall: 8, from: [0, 0], to: [48.29, 0] }, C: { wall: 9 }, ...Object.fromEntries([1, 2, 3, 4, 5, 6].map((k) => ['R' + k, { wall: k }])),
    A: { wall: 0, from: [1.7, -3.2], to: [24.7, -3.2] }, a1: { wall: 0, from: [1.7, 0], to: [1.7, -3.2] }, a2: { wall: 0, from: [24.7, -3.2], to: [24.7, 0] },
    B: { wall: 8, from: [3, -3.2], to: [43, -3.2] }, b1: { wall: 8, from: [3, 0], to: [3, -3.2] }, b2: { wall: 8, from: [43, -3.2], to: [43, 0] },
  },
  storeys: { ...blind([0, 27.24], [1, 24.84], [2, 7.52], [3, 7.24], [4, 24.61], [5, 31.96], [6, 5.16], [7, 24.14], [8, 24.14]), 9: [[4.46, 'blind', { tint: 0xe3cba8 }]] },
  plain: [
    ['N', 0, 1.7, -0.8, FOOT, 0, PALE], ['N', 1.7, 24.7, 5.2, FOOT, 0, PALE], ['N', 24.7, null, -0.8, FOOT, 0, PALE], ['W', 0, 3, -0.8, FOOT, 0, PALE], ['W', 3, 43, 5.2, FOOT, 0, PALE], ['W', 43, null, -0.8, FOOT, 0, PALE],
    ...['C', 'R1', 'R2', 'R3', 'R4', 'R5', 'R6'].map((f) => [f, 0, null, -0.8, FOOT, 0, PALE]), ...['A', 'a1', 'a2', 'B', 'b1', 'b2'].map((f) => [f, 0, null, -0.8, 5.2, 0, 0x5f574e]),
  ],
  panes: [
    ...north.panes, ...west.panes,
    ...upTo(5).map((k) => ['A', 0.9 + 4 * k, 3.3 + 4 * k, 1.7, 4.4, 0.05, BIG, OFFICE]), ...upTo(10).map((k) => ['B', 0.8 + 3.6 * k, 3 + 3.6 * k, 0.9, 4.4, 0.05, BIG, OFFICE]),
    ...upTo(6).map((k) => ['N', 2.4 + 3.95 * k, 4.3 + 3.95 * k, 6.7, 8.2, 0.05, BIG, OFFICE]), ...upTo(11).map((k) => ['W', 3.9 + 3.6 * k, 6 + 3.6 * k, 6.7, 8.2, 0.05, BIG, OFFICE]),
    ...[['R1', 24.84], ['R4', 24.61], ['R5', 31.96]].flatMap(([f, long]) => upTo(7).map((k) => [f, 1.5, long - 1.5, FOOT + 0.75 + PITCH * k, FOOT + 2.4 + PITCH * k, 0.05, BIG, OFFICE, 7, k + 1])),
  ],
  boxes: [
    ...north.boxes, ...west.boxes, ['C', 0, 4.46, 9.2, 9.55, 0, 0.25, PALE], ['C', 0, 4.46, 9.55, 10.1, 0, 0.55, PALE], ['C', 0, 4.46, FOOT + 19.6, FOOT + 20.4, 0, 0.9, PALE],
    ...posts.map((u) => ['N', u, u + 1.15, -0.8, 9.2, -0.9, 0.18, PALE]), ...side.map((u) => ['W', u - 0.35, u + 0.75, -0.8, 9.2, -0.9, 0.18, PALE]),
  ],
  rounds: [['N', 21.1, -0.45, 0.45, -0.8, 5.2, PALE]],
  hedges: [[5.95, 8.7], [10.05, 12.6], [13.95, 16.6]].map(([a, z]) => ['N', a, z, -1.5, 0.6]),
  rails: [[5.9, 8.75], [10, 12.65], [13.9, 16.65]].map(([a, z]) => ['N', a, z, 0, 1.4, -0.4, 'glass', 0x9aa39c]),
  floors: [['N', [[1.7, 0], [24.7, 0], [24.7, -3.2], [1.7, -3.2]], 5.2, false, 0xa39a8b], ['W', [[3, 0], [43, 0], [43, -3.2], [3, -3.2]], 5.2, false, 0xa39a8b]],
  boards: [['C', 0.7, 3.8, 11, 13.2, 0.05, 'wyndham', 0.1]],
  pictures: { wyndham: [310, 220, wyndham] },
  street: [['clear', 'N', -2.9, 3.4, 2, 'tree'], ['clear', 'N', 2.6, 12, 2.5, 'tree']],
};

const CLAY = 0xa58f7b, TRIM = 0xc9b9a0;
function door(g, w, h) { ground(g, w, h, '#c0b19a'); (g.fillStyle = '#1f2222'), g.beginPath(), g.moveTo(w * 0.17, h), g.lineTo(w * 0.17, h * 0.14), g.quadraticCurveTo(w / 2, h * 0.06, w * 0.83, h * 0.14), g.lineTo(w * 0.83, h), g.fill(); (g.strokeStyle = '#4d5452'), (g.lineWidth = 3); for (let k = 0; k < 9; k++) g.beginPath(), g.arc(w * (k % 2 ? 0.34 : 0.66), h * (0.2 + 0.085 * k), w * 0.12, 0, 7), g.stroke(); (g.fillStyle = '#3a4040'), g.fillRect(w * 0.49, h * 0.1, 4, h * 0.9); }
const blinds = (g, w, h) => { ground(g, w, h, '#a89a86'); (g.fillStyle = '#7d6f5f'); for (let y = 0; y < h * 0.76; y += 5) g.fillRect(0, y, w, 2); (g.fillStyle = '#c9b9a0'), g.fillRect(0, h * 0.76, w, h * 0.24), (g.strokeStyle = '#96836a'), (g.lineWidth = 3), g.strokeRect(w * 0.1, h * 0.8, w * 0.8, h * 0.17), g.beginPath(), g.moveTo(w * 0.3, h * 0.8), g.lineTo(w * 0.7, h * 0.97), g.moveTo(w * 0.7, h * 0.8), g.lineTo(w * 0.3, h * 0.97), g.stroke(); };
const brown = (g, w, h) => { ground(g, w, h, '#6e4a40'); (g.fillStyle = '#543630'); for (let y = 0; y < h; y += 5) g.fillRect(0, y, w, 2); };
const sale = (g, w, h) => { ground(g, w, h, '#b3262b'), says(g, 'ΠΩΛΕΙΤΑΙ', w / 2, h * 0.5, w * 0.9, 'plain', h * 0.5, '#f3eeee', 800); };
/** The great grey face with a beard on the wall over the car park. */
function mural(g, w, h) {
  ground(g, w, h, '#8f8b84'); const r = dice(23), line = (col, wide, pts) => { (g.strokeStyle = col), (g.lineWidth = wide), g.beginPath(), g.moveTo(w * pts[0], h * pts[1]), g.bezierCurveTo(...pts.slice(2).map((v, k) => v * (k % 2 ? h : w))), g.stroke(); };
  for (let k = 0; k < 26; k++) line(k % 2 ? '#c9c5ba' : '#7d7a73', 7, [0.02 + 0.96 * (k / 26), 0, r(), 0.06, 0.1 + 0.8 * r(), 0.14, k / 26, 0.22]);
  (g.fillStyle = '#aaa59b'), g.beginPath(), g.ellipse(w * 0.45, h * 0.38, w * 0.4, h * 0.22, 0, 0, 7), g.fill();
  for (const x of [0.27, 0.66]) (g.fillStyle = '#35322f'), g.beginPath(), g.ellipse(w * x, h * 0.33, w * 0.13, h * 0.028, 0, 0, 7), g.fill(), (g.fillStyle = '#8a857c'), g.beginPath(), g.ellipse(w * x, h * 0.335, w * 0.08, h * 0.013, 0, 0, 7), g.fill(), line('#2f2c2a', 13, [x - 0.15, 0.3, x - 0.05, 0.27, x + 0.05, 0.27, x + 0.15, 0.3]);
  line('#4a4641', 12, [0.5, 0.32, 0.56, 0.4, 0.62, 0.46, 0.42, 0.47]), line('#33302d', 11, [0.3, 0.535, 0.42, 0.52, 0.52, 0.52, 0.64, 0.535]);
  for (let k = 0; k < 60; k++) { const x = 0.06 + 0.84 * r(); line(['#c2beb3', '#4b4843', '#7f7b73', '#2f2b29'][k % 4], 7, [x, 0.5 + 0.1 * r(), x + 0.2 * (r() - 0.5), 0.66, x + 0.3 * (r() - 0.5), 0.74, 0.3 + 0.4 * r(), 0.78 + 0.12 * r()]); }
  (g.fillStyle = '#5b4540'), g.fillRect(0, h * 0.9, w, h * 0.1);
  // Full sun bleaches this wall in the game, so the whole face is toned down.
  (g.fillStyle = 'rgba(48,42,38,.36)'), g.fillRect(0, 0, w, h);
}
function scrawl(g, w, h) { ground(g, w, h, '#75665b'); const r = dice(31); for (let k = 0; k < 44; k++) { const x = w * r(), y = h * (0.25 + 0.6 * r()); (g.strokeStyle = ['#2b2627', '#3a3233', '#57343a', '#8f867c'][k % 4]), (g.lineWidth = 3 + 7 * r()), g.beginPath(), g.moveTo(x, y), g.bezierCurveTo(x + 40 * r(), y - 50, x - 30, y + 50 * r(), x + 50 * r(), y + 30), g.stroke(); } }
function stairs(g, w, h) { ground(g, w, h, '#5d4a40'); (g.strokeStyle = '#2d2623'), (g.lineWidth = 5); for (let k = 0; k < 5; k++) { const y = h * (0.12 + 0.17 * k); g.beginPath(), g.moveTo(0, y), g.lineTo(w, y), g.moveTo(w * (k % 2), y), g.lineTo(w * (1 - (k % 2)), y + h * 0.17), g.stroke(); } }
const FLOORS = [6.3, 10.9];
const deco = {
  name: 'achilleos-kolonou deco', at: AT, seed: 15233, levels: 3, gf: 6.2, fh: 4.6, back: 0, first: 9, paint: CLAY, slab: [0.2, TRIM],
  ring: [[-21.2, -26.4, 1], [-13.9, -12.5, 1], [-26.3, -4.5, 2], [-28.1, -6.6, 1], [-33.4, -5, 0], [-34.7, -18.9, 2], [-29.8, -21.3, 0]],
  frames: { E: { wall: 0 }, S: { wall: 1 }, L: { wall: 3 } },
  storeys: { ...blind([0, 15.7], [3, 5.54]), 1: [[14.76, 'blind', { tint: 0x958a80 }]] },
  worn: { E: 0.35, S: 0.5 },
  plain: [['E', 0, null, -0.8, 6.2, 0, CLAY], ['S', 0, null, -0.8, 6.2, 0, 0x958a80], ['L', 0, null, -0.8, 6.2, 0, 0x958a80]],
  panes: FLOORS.flatMap((y, k) => [['E', 1.2, 2.5, y + 0.1, y + 2.9, 0.05, WINDOW, 0, 1, k + 1], ['E', 12.6, 13.9, y + 0.1, y + 2.9, 0.05, WINDOW, 0, 1, k + 1], ['E', 7.75, 8.75, y + 1.3, y + 3.7, 1.05, WINDOW, 0, 1, k + 1], ['E', 9.25, 10.25, y + 1.3, y + 3.7, 1.05, WINDOW, 0, 1, k + 1]]),
  boxes: [
    ['E', 0, 6.1, 2.25, 2.45, 0, 0.12, TRIM], ['E', 7.9, 15.7, 2.25, 2.45, 0, 0.12, TRIM],
    ...[3.5, 7.4].flatMap((u) => [['E', u, u + 3.2, 6.3, 16.4, 0, 1, CLAY], ['E', u + 0.3, u + 2.9, 5.9, 6.3, 0, 0.8, TRIM], ['E', u + 0.7, u + 2.5, 5.55, 5.9, 0, 0.5, TRIM], ['E', u - 0.2, u + 3.4, 16.4, 16.75, 0, 1.4, TRIM], ['E', u + 0.2, u + 3, 16.75, 17.6, 0, 0.9, CLAY]]),
    ...FLOORS.flatMap((y) => [[0.3, 3.4], [11.6, 15.2]].flatMap(([a, z]) => [['E', a, z, y - 0.2, y, 0, 1.05, TRIM], ['E', a + 0.3, a + 0.55, y - 0.9, y - 0.2, 0, 0.7, TRIM], ['E', z - 0.55, z - 0.3, y - 0.9, y - 0.2, 0, 0.7, TRIM]])),
    ['E', 0, 15.7, 15.1, 15.45, 0, 0.8, TRIM],
  ],
  rails: FLOORS.flatMap((y) => [['E', 0.35, 3.35, y, 0.95, 1, 'ornate', 0x24221f], ['E', 11.65, 15.15, y, 0.95, 1, 'ornate', 0x24221f]]),
  boards: [
    ['E', 6.1, 7.9, 0.3, 5.2, 0.07, 'door'], ...[1, 4.2, 8.1, 12].map((u) => ['E', u, u + 1.3, 2.5, 5.4, 0.06, 'blinds']), ...[1, 4.2, 8.1, 12].map((u) => ['E', u, u + 1.2, 0.5, 2, 0.06, 'brown']),
    ...FLOORS.flatMap((y) => [3.85, 5.35].map((u) => ['E', u, u + 1, y + 1.3, y + 3.7, 1.05, 'brown'])), ['E', 1.4, 2.8, 6.6, 7.2, 1.06, 'sale'],
    ['S', 0.05, 4.2, 0, 15.2, 0.05, 'mural'], ['S', 4.2, 6.7, 2.6, 13.5, 0.05, 'stairs'], ['S', 4.2, 14.7, 0, 2.6, 0.06, 'scrawl'],
  ],
  pictures: { door: [150, 408, door], blinds: [100, 223, blinds], brown: [70, 120, brown], sale: [140, 60, sale], mural: [200, 733, mural], stairs: [90, 392, stairs], scrawl: [600, 149, scrawl] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '13_22': { 15235: crystalCity, 2743: grand }, '12_22': { 28892: national, 15233: deco } };
