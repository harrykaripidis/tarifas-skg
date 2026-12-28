// Δηληγιάννη with Ελευσινίων at Μεταξουργείο. Measured on Mapillary 408164001132315, 282216840788789 and 545188687035774 (April 2022), 5619380554774696, 1035747947112473, 777836193272388, 585179853394569, 495912469053761, 636272384601666 and 185029894017232 (August 2022),
// 498839701837388, 563624662004259, 502842654619944, 1159686034829718, 1221142095325072 and 141105688502098 (February 2022). See src/world/portrait.js for what the numbers are.
// The places of the photos are out by up to 15 m along Δηληγιάννη: what stands where follows from the order of the shops and from the three views across the street, not from the straightened fronts.
import { BIG, CAFE, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-1258, -1290];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const PURPLE = '#38307e', YELLOW = '#efe35a', PALE = '#e9e6f0';
const slats = (col, dark, step = 7) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += step) g.fillRect(0, y, w, 2.5); };
/** Words that the photos do not let one read, or that are not ours to repeat. */
const strokes = (g, x, y, w, h, col, seed) => { const r = dice(seed); (g.fillStyle = col); for (let k = x; k < x + w; ) { const a = h * (0.4 + 1.6 * r()); g.fillRect(k, y, Math.min(a, x + w - k), h), (k += a + h * 0.6); } };
const komatas = (g, x, y, wide, size, col = YELLOW) => { says(g, 'K   MATAS TOURS', x, y, wide, 'plain', size, col, 800); const a = Math.min(wide, g.measureText('K   MATAS TOURS').width), k = a / g.measureText('K   MATAS TOURS').width; (g.fillStyle = '#d8737f'), g.beginPath(), g.arc(x - a / 2 + g.measureText('K ').width * k + size * 0.2, y - size * 0.03, size * 0.37, 0, 7), g.fill(); };

function agency(g, w, h) {
  ground(g, w, h, PURPLE), says(g, 'AGJENSIA KRYESORE E UDHETARËVE PËR NË SHQIPËRI', w * 0.5, h * 0.17, w * 0.96, 'plain', h * 0.25, YELLOW);
  says(g, 'K   MATAS', w * 0.09, h * 0.44, w * 0.15, 'plain', h * 0.23, PALE, 800), says(g, 'TOURS', w * 0.09, h * 0.67, w * 0.12, 'plain', h * 0.23, PALE, 800), says(g, 'INTERLINES', w * 0.09, h * 0.88, w * 0.13, 'plain', h * 0.14, PALE);
  (g.fillStyle = '#d8737f'), g.beginPath(), g.arc(w * 0.051, h * 0.44, h * 0.085, 0, 7), g.fill();
  ['• BILETA AUTOBUZI', '• BILETA AVJONI', '• BILETA TRAGETI'].forEach((t, k) => says(g, t, w * 0.29, h * (0.46 + 0.2 * k), w * 0.2, 'plain', h * 0.16, YELLOW));
  [['GJIROKASTËR', 'PËRMET', 'ELBASAN', 'FIER', 'VLORË'], ['BERAT', 'LUSHNJE', 'DURRËS', 'TIRANË', 'SHKODËR']].forEach((c, n) => c.forEach((t, k) => says(g, t, w * (0.47 + 0.11 * n), h * (0.38 + 0.135 * k), w * 0.1, 'plain', h * 0.115, PALE)));
  for (let k = 0; k < 5; k++) strokes(g, w * 0.66, h * (0.35 + 0.135 * k), w * 0.14, 6, '#c9c5dd', 5 + k), strokes(g, w * 0.84, h * (0.35 + 0.135 * k), w * 0.12, 6, YELLOW, 15 + k);
}
function address(g, w, h) { ground(g, w, h, PURPLE), komatas(g, w / 2, h * 0.23, w * 0.93, h * 0.3), (g.fillStyle = PALE), g.fillRect(0, h * 0.46, w, 4), says(g, 'METAKSURGJIO', w / 2, h * 0.63, w * 0.8, 'plain', h * 0.21, PALE), says(g, 'DHILIJANI 19', w / 2, h * 0.86, w * 0.7, 'plain', h * 0.21, PALE); }
function cities(g, w, h) {
  ground(g, w, h, PURPLE), komatas(g, w / 2, h * 0.2, w * 0.92, h * 0.32);
  [['KAKAVIJË', 'FIER', 'TIRANË'], ['BERAT', 'KUÇOVË', 'POLIÇAN'], ['RRËSHEN', 'LEZHË', 'SHKODËR'], ['PËRMET', 'GJIROKASTËR', ''], ['SARANDË', 'LUKOVË', 'HIMARË'], ['KORÇË', 'ELBASAN', '']].forEach((c, n) => { c.forEach((t, k) => says(g, t, w * (0.09 + 0.165 * n), h * (0.5 + 0.18 * k), w * 0.145, 'plain', h * 0.13, PALE)); if (n) (g.fillStyle = YELLOW), g.fillRect(w * (0.007 + 0.165 * n), h * 0.44, 2, h * 0.5); });
}
function interlines(g, w, h) {
  ground(g, w, h, '#232c66'), komatas(g, w / 2, h * 0.12, w * 0.92, h * 0.13, PALE), says(g, 'INTERLINES', w / 2, h * 0.26, w * 0.7, 'plain', h * 0.09, YELLOW), strokes(g, w * 0.08, h * 0.35, w * 0.84, 5, YELLOW, 3);
  [['GJIROKASTËR', 'PËRMET', 'ELBASAN', 'FIER', 'VLORË'], ['BERAT', 'LUSHNJE', 'DURRËS', 'TIRANË', 'SHKODËR']].forEach((c, n) => c.forEach((t, k) => says(g, t, w * (0.27 + 0.47 * n), h * (0.48 + 0.105 * k), w * 0.42, 'plain', h * 0.085, PALE)));
}
function hall(g, w, h) {
  ground(g, w, h, '#17171b'); (g.fillStyle = '#26262b'); for (let k = 0; k < 9; k++) g.fillRect(w * 0.12 * k, 0, 4, h * 0.3); (g.fillStyle = '#2c2c30'), g.fillRect(0, h * 0.9, w, h * 0.1);
  (g.fillStyle = '#29306a'), g.fillRect(w * 0.02, h * 0.06, w * 0.2, h * 0.3), komatas(g, w * 0.12, h * 0.15, w * 0.17, h * 0.1, PALE), says(g, 'INTERLINES', w * 0.12, h * 0.27, w * 0.13, 'plain', h * 0.08, YELLOW);
  (g.fillStyle = '#9a8468'), g.fillRect(w * 0.28, h * 0.22, w * 0.3, h * 0.66), (g.fillStyle = '#20262b'), g.fillRect(w * 0.29, h * 0.27, w * 0.27, h * 0.27), (g.fillStyle = '#0e0e10'), g.beginPath(), g.arc(w * 0.36, h * 0.86, h * 0.09, 0, 7), g.arc(w * 0.5, h * 0.86, h * 0.09, 0, 7), g.fill();
}
function coach(g, w, h) {
  ground(g, w, h, '#8397a6'), (g.fillStyle = '#1c2328'), g.fillRect(w * 0.05, h * 0.05, w * 0.9, h * 0.52), (g.fillStyle = 'rgba(190,210,220,.25)'), g.fillRect(w * 0.15, h * 0.1, w * 0.18, h * 0.44), (g.fillStyle = '#2a3036'), g.fillRect(0, h * 0.86, w, h * 0.14);
  for (const x of [0.06, 0.74]) (g.fillStyle = '#e9eef0'), g.fillRect(w * x, h * 0.7, w * 0.2, h * 0.08); (g.fillStyle = '#5d6f7c'), g.fillRect(w * 0.3, h * 0.66, w * 0.4, h * 0.12);
}
const SIGN = 0x322b70, LIME = 0xd3d4d2;
const garage = {
  name: 'diligianni-eleysinion komatas', at: AT, seed: 10923, levels: 1, gf: 6.35, fh: 3, back: 0, first: 1, paint: 0xc9c8c4, slab: [0.2, 0xb0aca4],
  ring: [[-18, 5, 1], [-8.5, 5.1, 1], [1.1, 17.8, 0], [-16.6, 19.6, 2], [-17.4, 13.4, 0]],
  frames: { E: { wall: 0 }, D: { wall: 1 } },
  storeys: { 0: [[9.5, 'blind']], 1: [[15.92, 'blind']] },
  plain: [['D', 0, 11.9, -0.8, 6.35, 0, 0x2a2930], ['D', 11.9, null, -0.8, 6.35, 0, LIME], ['E', 0, null, -0.8, 6.35, 0, LIME]],
  panes: [['D', 12.5, 13.6, 0, 2.5, 0.05, DOOR], ['D', 14, 14.9, 0.8, 2.5, 0.05, SHOP, OFFICE], ['E', 2, 6, 0.1, 3.2, 0.05, BIG, OFFICE, 4]],
  boxes: [
    ['D', -0.02, 11.9, 4.2, 6.3, 0, 0.55, SIGN], ['D', 11.92, 16.14, 4.1, 6.34, 0, 0.6, SIGN], ['E', -0.28, 7.7, 4.4, 6.32, 0, 0.58, SIGN],
    ['D', 0, 0.45, -0.8, 4.2, 0, 0.5, 0x23274a], ['D', 11.45, 11.95, -0.8, 4.1, 0, 0.3, LIME], ['D', 11.9, 16.3, 3.55, 3.72, 0, 1.1, 0x8a8782], ['E', -0.5, 8.6, 3.54, 3.71, 0, 1.1, 0x8a8782],
    ['D', 7.2, 9.7, 0.35, 3.5, 0, 0.5, 0x8397a6], ['D', 7.4, 7.8, -0.2, 0.5, 0.05, 0.4, 0x16171a], ['D', 9.1, 9.5, -0.2, 0.5, 0.05, 0.4, 0x16171a], ['E', 7.85, 8.75, 4.5, 5.2, 0, 0.35, 0xd6d6d2], ['E', 7.4, 8.7, -0.1, 2.5, 0, 0.04, 0xb4b7bb],
    // The low concrete boxes over the shafts in the middle of the avenue: nothing else marks this crossing as much from the driver's seat.
    ['D', 5.5, 15.5, -0.3, 1.5, 14, 15.8, 0xb1aca3], ['D', 5.75, 15.25, 1.5, 1.54, 14.2, 15.6, 0x4b4b4a], ['D', -1.8, 2, -0.3, 1.6, 14, 15.4, 0xb1aca3],
  ],
  boards: [['D', 0.05, 11.85, 4.25, 6.25, 0.58, 'agency', 0.12], ['D', 11.97, 16.08, 4.15, 6.29, 0.63, 'address', 0.12], ['E', -0.2, 7.62, 4.45, 6.27, 0.61, 'cities', 0.12], ['D', 0.5, 11.4, 0, 4.15, 0.06, 'hall'], ['D', 7.22, 9.68, 0.36, 3.48, 0.53, 'coach'], ['E', 0.1, 1.75, 1.2, 3, 0.06, 'interlines', 0.05], ['D', 15, 15.8, 1, 2.7, 0.06, 'interlines', 0.05]],
  pictures: { agency: [660, 112, agency], address: [320, 166, address], cities: [470, 110, cities], hall: [436, 166, hall], coach: [150, 190, coach], interlines: [170, 180, interlines] },
  glows: [['E', 4, 1.2, 3, 2.4, 2, 1]],
  street: [...[-3.2, -0.7, 2, 5, 8, 11, 14, 17].map((u) => ['clear', 'D', u, 12, 2.2, 'tree']), ['clear', 'D', 7.5, 4.4, 2, 'tree'], ...[14, 19, 24, 29, 34].map((u) => ['clear', 'D', u, 16, 4.5, 'tree'])],
};

function taxi(g, w, h) {
  ground(g, w, h, '#d9a41c'), (g.fillStyle = '#f0c02c'), g.fillRect(w * 0.02, h * 0.02, w * 0.96, h * 0.34), strokes(g, w * 0.2, h * 0.06, w * 0.6, h * 0.07, '#3a2c14', 8), says(g, 'TAXI', w * 0.5, h * 0.255, w * 0.45, 'plain', h * 0.17, '#2c2314', 800);
  for (const x of [0.13, 0.55]) (g.fillStyle = '#20262a'), g.fillRect(w * x, h * 0.4, w * 0.3, h * 0.57), (g.fillStyle = 'rgba(190,205,205,.3)'), g.fillRect(w * (x + 0.03), h * 0.44, w * 0.09, h * 0.4), (g.fillStyle = '#c9b98e'), g.fillRect(w * (x + 0.03), h * 0.72, w * 0.24, h * 0.05);
  [['ΑΓΟΡΕΣ', 0.065], ['ΠΩΛΗΣΕΙΣ', 0.49], ['ΕΝΟΙΚΙΑΣΕΙΣ', 0.925]].forEach(([t, x]) => [...t].forEach((c, k) => says(g, c, w * x, h * (0.43 + (0.52 * k) / t.length), w * 0.08, 'plain', h * 0.05, '#3a2c14')));
}
const travel = (g, w, h) => { ground(g, w, h, '#d9d4cb'), says(g, 'TRAVEL', w * 0.24, h * 0.52, w * 0.25, 'plain', h * 0.6, '#b3262c'), says(g, 'GEORGE', w * 0.62, h * 0.52, w * 0.25, 'plain', h * 0.6, '#2f7c78'), says(g, 'TRAVEL', w * 0.86, h * 0.52, w * 0.24, 'plain', h * 0.6, '#b3262c'); };
const WHITE = 0xd9d5cd;
const block = {
  name: 'diligianni-eleysinion block', at: AT, seed: 10921, levels: 7, gf: 4.2, fh: 3, back: 0, first: 1, sun: true, paint: WHITE, slab: [0.24, 0xe0dcd3],
  flats: { rail: 'ornate', iron: 0xbdb9b0, cloth: 0x99463f, stripes: false },
  ring: [[1.1, 17.8, 1], [15.9, 45.4, 1], [-23.3, 45, 2], [-23, 30.6, 2], [-11.7, 30, 2], [-11.4, 19.1, 0]],
  frames: { D: { wall: 0 }, S: { wall: 1 }, P: { wall: 5 } },
  storeys: { 0: [[7.8, 'flats'], [15.6, 'flats'], [23.4, 'flats'], [31.32, 'flats']], 1: [[7.8, 'flats'], [15.6, 'flats'], [23.4, 'flats'], [31.3, 'flats'], [39.2, 'flats']] },
  plain: [['D', 0, null, -0.8, 4.2, 0, 0x6f6458], ['S', 0, null, -0.8, 4.2, 0, 0x8d877c]],
  panes: [['D', 19.6, 21.1, 0.1, 2.7, 0.05, SHOP, SMALL], ['D', 27.6, 29, 0, 2.6, 0.05, DOOR], ['D', 29.1, 30.8, 0.5, 3, 0.05, BIG, OFFICE], ['D', 1, 4.4, 0.1, 3, 0.05, BIG, SMALL], ['S', 30, 33, 0.1, 2.9, 0.05, BIG, SMALL]],
  // The game paints advertisements and bare brick on blind side walls; this one is known for being white and empty.
  boxes: [['P', 0, 12.54, 6.3, 22.2, 0, 0.3, 0xdedad2], ['D', 25.35, 27.4, -0.8, 3.3, 0, 0.05, 0x4a2c20], ['D', 27.4, 31, 3.2, 3.7, 0, 0.5, 0xd2cdc4], ['D', 19.5, 21.2, 2.8, 3.7, 0, 0.12, 0xdedbd4], ['D', 12.8, 13.05, -0.8, 3.6, 0, 0.12, 0x7a2028], ['D', 17.3, 17.55, -0.8, 3.6, 0, 0.12, 0x7a2028], ['D', 27.4, 27.6, -0.8, 3.2, 0, 0.1, 0xb98a3a], ['D', 29.1, 30.8, -0.3, 0.5, 0, 0.1, 0x8fbfa8]],
  boards: [['D', 21.3, 25.25, 0, 3.75, 0.07, 'taxi', 0.1], ['D', 27.45, 30.95, 3.24, 3.67, 0.53, 'travel', 0.05], ...[[4.8, 8.4], [8.8, 12.4], [13.2, 17.2], [17.7, 19.4]].map(([a, z]) => ['D', a, z, 0, 3.2, 0.06, 'shutter']), ...[2, 8, 14, 20, 35].map((u) => ['S', u, u + 3.2, 0, 3, 0.06, 'shutter']),
    ...[0, 1, 2, 3, 4].map((k) => ['P', 8, 8.6, 7.6 + 3 * k, 9.6 + 3 * k, 0.33, 'slot'])],
  pictures: { taxi: [312, 296, taxi], travel: [350, 43, travel], shutter: [130, 130, slats('#77736d', '#504d49')], slot: [30, 100, slats('#6d757b', '#4c5358', 11)] },
  street: [['clear', 'D', 10.9, 3.4, 1.5, 'tree'], ...[2, 5, 8, 11, 14, 17, 20, 23, 26, 29, 32].map((u) => ['clear', 'D', u, 12.2, 2.2, 'tree'])],
};

function ruin(g, w, h) {
  const m = w / 11.5, Y = (y) => h - (y + 0.2) * m, r = dice(31), box = (u0, u1, y0, y1, c) => ((g.fillStyle = c), g.fillRect(u0 * m, Y(y1), (u1 - u0) * m, (y1 - y0) * m));
  ground(g, w, h, '#8a7460');
  for (let y = 0, n = 0; y < h; y += 9, n++) for (let x = -(n % 2) * 9; x < w; ) { const a = 12 + 14 * r(); (g.fillStyle = ['#8f6a50', '#9d7b5e', '#7c5d49', '#a58a6c', '#8b5a45'][Math.floor(5 * r())]), g.fillRect(x, y, a - 1.5, 7.5), (x += a); }
  for (let k = 0; k < 46; k++) (g.fillStyle = ['rgba(164,146,117,.55)', 'rgba(150,132,106,.6)', 'rgba(120,100,82,.4)'][k % 3]), g.beginPath(), g.ellipse(w * (0.22 + 0.78 * r()), h * r(), 12 + 34 * r(), 12 + 30 * r(), r(), 0, 7), g.fill();
  for (let y = 0; y < 10; y += 0.42) box(0, 0.45 + 0.3 * r(), y, y + 0.36, '#b0977a');
  box(1.9, 3.3, 1.7, 5, '#aebcbd'), box(0.6, 3.3, 1.1, 2.2, '#c0a79b'), box(0, 11.5, 5.55, 5.75, '#a8947a');
  const hole = (u0, u1, y0, y1, dark) => { box(u0 - 0.2, u1 + 0.2, y0 - 0.1, y1 + 0.25, '#a08c72'), box(u0, u1, y0, y1, dark); };
  hole(0.7, 1.85, 2.4, 4.5, '#2b2623'), hole(3.55, 4.95, 0.3, 4.7, '#33261f'), hole(6.4, 7.6, 2.7, 4.8, '#2d2724'), hole(9.7, 11, 0.6, 4.8, '#382a22');
  hole(0.9, 1.8, 6.9, 9, '#5d5248'), hole(3.3, 4.6, 6.4, 9.1, '#3b3029'), hole(6.2, 7.3, 6.9, 9, '#6a5f54'), hole(9.5, 10.6, 6.9, 9, '#5a4f45');
  (g.fillStyle = 'rgba(30,25,22,.45)'); for (const u of [0.9, 6.2, 9.5]) for (let y = 7; y < 9; y += 0.18) g.fillRect(u * m, Y(y), m, 2);
  for (const u of [3.55, 9.7]) box(u + 0.62, u + 0.7, 0.3, 3.4, '#1c1512'), box(u, u + 1.35, 3.4, 3.5, '#1c1512'); for (const u of [0.9, 6.4, 8.4]) box(u, u + 1.1, 0.3, 0.95, '#27211e');
  (g.strokeStyle = '#3d3028'), (g.lineWidth = 5), g.beginPath(), g.moveTo(1.6 * m, Y(2.7)), g.lineTo(3.4 * m, Y(3.7)), g.moveTo(3.5 * m, Y(2.8)), g.lineTo(5.4 * m, Y(4.1)), g.stroke();
  const scrawl = (u, y, c, n) => { (g.strokeStyle = c), (g.lineWidth = 2.5), g.beginPath(), g.moveTo(u * m, Y(y)); for (let k = 1; k < n; k++) g.lineTo((u + 0.17 * k) * m, Y(y + 0.45 * r())); g.stroke(); }; scrawl(2, 1.9, '#2a2a2e', 9), scrawl(2.1, 2.3, '#b5414a', 7), scrawl(8.2, 1.7, '#3f7a4c', 8);
}
const BRICK = 0x8a6a52;
const old = {
  name: 'diligianni-eleysinion ruin', at: AT, seed: 10922, levels: 2, gf: 5.6, fh: 4.7, back: 0, first: 5, paint: BRICK, slab: [0.2, 0x8c7a64], worn: 0.85,
  ring: [[-29.5, 5.9, 1], [-18, 5, 0], [-17.4, 13.4, 2], [-19.8, 13.5, 2], [-19.3, 19.9, 1], [-28.4, 20.6, 0]],
  frames: { E: { wall: 0 }, B: { wall: 4 } },
  storeys: { 0: [[11.53, 'blind']], 4: [[9.12, 'blind']] },
  plain: [['E', 0, null, -0.8, 5.6, 0, BRICK], ['B', 0, null, -0.8, 5.6, 0, BRICK]],
  panes: [],
  boxes: [['E', 2, 5.3, 6.1, 6.35, 0, 1, 0x7d6c5a], ['E', 2.3, 2.5, 5.6, 6.1, 0, 0.7, 0x5e5044], ['E', 4.8, 5, 5.6, 6.1, 0, 0.7, 0x5e5044], ['E', -0.1, 11.6, 10.02, 10.35, 0, 0.45, 0x8f7a62]],
  rails: [['E', 2.05, 5.25, 6.35, 0.95, 0.95, 'ornate', 0x2b2624]],
  boards: [['E', 0.02, 11.5, -0.2, 10, 0.05, 'ruin']],
  pictures: { ruin: [460, 409, ruin] },
};

const TEAL = '#1fa3b4';
const logo = (g, x, y, wide, size) => { (g.font = 'italic ' + size + 'px sans-serif'), says(g, 'top-lines', x, y, wide, 'brush', size, '#f4efe8', 800), (g.lineWidth = size * 0.16), (g.strokeStyle = '#24202a'), g.strokeText('top-lines', x, y, wide), (g.fillStyle = '#d23a32'), g.fillText('top-lines', x, y, wide); };
const little = (g, x, y, a, b) => { (g.fillStyle = '#eceae6'), g.fillRect(x, y, a, b), (g.fillStyle = '#30353b'), g.fillRect(x + a * 0.04, y + b * 0.12, a * 0.92, b * 0.38), (g.fillStyle = '#1b1b1d'), g.beginPath(), g.arc(x + a * 0.22, y + b, b * 0.17, 0, 7), g.arc(x + a * 0.78, y + b, b * 0.17, 0, 7), g.fill(); };
const fascia = (g, w, h) => { ground(g, w, h, '#cbb7a8'), little(g, w * 0.04, h * 0.22, w * 0.15, h * 0.55), logo(g, w * 0.45, h * 0.5, w * 0.38, h * 0.72), little(g, w * 0.7, h * 0.22, w * 0.15, h * 0.55), (g.fillStyle = '#6e6660'), g.fillRect(w * 0.88, 0, w * 0.12, h); };
const relief = (g, w, h) => { ground(g, w, h, '#7a6f68'), ['ΔΙΕΘΝΕΙΣ ΛΕΩΦΟΡΕΙΑΚΕΣ ΓΡΑΜΜΕΣ', 'ΚΑΘΗΜΕΡΙΝΕΣ ΑΝΑΧΩΡΗΣΕΙΣ', 'ΕΝΟΙΚΙΑΣΕΙΣ ΤΟΥΡΙΣΤΙΚΩΝ ΛΕΩΦΟΡΕΙΩΝ'].forEach((t, k) => says(g, t, w * 0.5, h * (0.2 + 0.3 * k), w * 0.8, 'plain', h * 0.24, '#b9aaa0')); };
const stone = (g, w, h, s) => { ground(g, w, h, '#8f806b'); const r = dice(s); for (let k = 0; k < 90; k++) (g.fillStyle = ['#9d8d75', '#84745f', '#a8977c', '#776a59'][k % 4]), g.beginPath(), g.ellipse(w * r(), h * r(), 9 + 9 * r(), 6 + 8 * r(), 3 * r(), 0, 7), g.fill(); };
const arch = (g, x, y, a, b, col) => { (g.fillStyle = col), g.beginPath(), g.moveTo(x, y + b), g.lineTo(x, y + b * 0.62), g.ellipse(x + a / 2, y + b * 0.62, a / 2, b * 0.62, 0, Math.PI, 2 * Math.PI), g.lineTo(x + a, y + b), g.fill(); };
function entrance(g, w, h) {
  stone(g, w, h, 9), arch(g, 0, 0, w, h, '#1b2023'), g.save(), g.beginPath(), g.rect(0, 0, w, h * 0.24), g.clip(), arch(g, 0, 0, w, h, TEAL), g.restore(), logo(g, w * 0.5, h * 0.14, w * 0.5, h * 0.16);
  (g.fillStyle = '#c9ccca'), g.fillRect(w * 0.24, h * 0.25, 5, h), g.fillRect(w * 0.74, h * 0.25, 5, h), g.fillRect(w * 0.24, h * 0.25, w * 0.5, 4), g.fillRect(w * 0.49, h * 0.25, 3, h), (g.fillStyle = '#7c2028'), g.fillRect(w * 0.27, h * 0.68, w * 0.45, h * 0.26);
  ['Permet', 'Gjirokaster', 'Sarande', 'Tepelene', 'Ballesh', 'Vlore'].forEach((t, k) => says(g, t, w * 0.12, h * (0.47 + 0.075 * k), w * 0.2, 'plain', h * 0.06, '#e8e6e2')), ['Rrogozhine', 'Elbasan', 'Tirana', 'Lac', 'Lezhe', 'Shkoder'].forEach((t, k) => says(g, t, w * 0.88, h * (0.5 + 0.075 * k), w * 0.2, 'plain', h * 0.06, '#e8e6e2'));
}
const archway = (col, ink, face, lines) => (g, w, h) => { stone(g, w, h, 12), arch(g, 0, 0, w, h, col); lines.forEach((t, k) => says(g, t, w / 2, h * (0.32 + 0.14 * k), w * 0.66, face, h * 0.13, ink)); };
const STONE = 0x8f806b;
const top = {
  name: 'diligianni-eleysinion lines', at: AT, seed: 12126, levels: 1, gf: 4.9, fh: 3, back: 0, first: 1, paint: 0x9a8d7b, slab: [0.2, 0x8a8178],
  ring: [[-34.1, -14.7, 2], [-33.7, -16.2, 0], [-23.6, -16.9, 1], [-21.2, -11.6, 1], [-25.2, -3.2, 1], [-33.1, -2.5, 0]],
  frames: { N: { wall: 2 }, D: { wall: 3 }, E: { wall: 4 } },
  storeys: { 2: [[5.82, 'blind']], 3: [[9.3, 'blind']], 4: [[7.93, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.9, 0, STONE], ['D', 0, null, -0.8, 4.9, 0, STONE], ['E', 0, null, -0.8, 4.9, 0, STONE]],
  panes: [['N', 1.4, 4.4, 0.1, 2.8, 0.05, BIG, OFFICE, 2]],
  boxes: [['D', -0.7, 9.7, 3.8, 4.9, 0, 1.3, 0xcbb7a8], ['E', 0, 7.93, 3.81, 4.88, 0, 1.28, 0x7a6f68], ['N', -0.2, 5.78, 3.82, 4.87, 0, 1.26, 0x6e6660], ['D', 0.1, 4.3, 5.35, 7.6, 0, 0.15, 0x1b8d9c], ['D', 0.6, 0.72, 4.9, 5.4, 0, 0.12, 0x3a3a3a], ['D', 3.7, 3.82, 4.9, 5.4, 0, 0.12, 0x3a3a3a], ['D', 4.9, 6.4, 2.9, 3.25, 0, 0.12, 0x26221f]],
  boards: [['D', -0.65, 9.65, 3.83, 4.87, 1.33, 'fascia', 0.15], ['E', 0.05, 7.88, 3.84, 4.85, 1.31, 'relief'], ['D', 0.14, 4.26, 5.4, 7.56, 0.18, 'bill', 0.2], ['D', 1.25, 4.4, 0, 2.75, 0.06, 'entrance', 0.15], ['D', 5.7, 8.5, 0.2, 2.75, 0.06, 'dark', 0.06], ['E', 4.6, 7.4, 0.2, 2.75, 0.06, 'islands'], ['D', 0.1, 1.15, 1.1, 2.8, 0.06, 'times'], ['D', 1.25, 4.7, 2.9, 3.3, 0.07, 'permeti', 0.06], ['D', 4.6, 5.55, 1.45, 2, 0.06, 'number'], ['D', 5, 6.3, 2.95, 3.2, 0.15, 'led', 0.5]],
  pictures: {
    fascia: [660, 68, fascia], relief: [500, 60, relief], bill: [300, 157, (g, w, h) => { ground(g, w, h, TEAL), logo(g, w / 2, h * 0.52, w * 0.86, h * 0.48); }], entrance: [250, 218, entrance],
    dark: [200, 182, archway('#1d2224', '#eceae6', 'plain', ['ATHINE', 'TIRANE', 'ELBASAN', 'FIER', 'SHKODER'])], islands: [190, 173, archway('#b9b2a6', '#8a5a4c', 'slab', ['', 'ΣΚΙΑΘΟ', 'ΣΚΟΠΕΛΟ', 'ΑΛΟΝΝΗΣΟ'])],
    times: [100, 150, (g, w, h) => { ground(g, w, h, '#474a9c'), (g.fillStyle = '#8f806b'), g.fillRect(w * 0.48, 0, w * 0.04, h); for (let k = 0; k < 9; k++) strokes(g, w * 0.06, h * (0.08 + 0.1 * k), w * 0.36, 5, k % 3 ? '#e2dff0' : '#d8606a', 40 + k), strokes(g, w * 0.58, h * (0.08 + 0.1 * k), w * 0.36, 5, k % 3 ? '#e2dff0' : '#d8606a', 60 + k); }],
    permeti: plate(330, 38, '#4a4f9e', [['PERMETI LINE - ATHINE - KAKAVIJE - PERMET', 0.54, 'plain', 20, '#e6d9e0']]), number: plate(100, 58, '#2f9fb8', [['ΔΗΛΙΓΙΑΝΝΗ', 0.28, 'plain', 17, '#f0f4f4'], ['21', 0.7, 'plain', 28, '#f0f4f4']]), led: [90, 18, (g, w, h) => { ground(g, w, h, '#1a1512'), strokes(g, 6, 6, w - 12, 6, '#e08a2c', 71); }],
  },
  glows: [['D', 2.8, 1.2, 3, 2.4, 2, 1]],
  street: [['clear', 'N', -3.3, 9, 2, 'tree'], ['clear', 'N', 6.1, 8.2, 2, 'tree']],
};

const CREAM = 0xcfc6b4, NEW = 0xdfe2e4, NIGHT = 0x2a2524;
function bills(g, w, h) {
  ground(g, w, h, '#2478ad'), says(g, 'οπαπ', w * 0.74, h * 0.2, w * 0.36, 'plain', h * 0.24, '#e8f0f4', 800), (g.fillStyle = '#dfe8ec'), g.beginPath(), g.moveTo(w * 0.06, h * 0.22), g.lineTo(w * 0.16, h * 0.1), g.lineTo(w * 0.16, h * 0.34), g.fill();
  says(g, 'ΕΞΟΦΛΗΣΗ ΛΟΓΑΡΙΑΣΜΩΝ', w / 2, h * 0.52, w * 0.86, 'plain', h * 0.14, '#cfd94a'), says(g, 'εδώ και tora!', w / 2, h * 0.69, w * 0.5, 'plain', h * 0.12, '#e8f0f4'), says(g, 'PAY YOUR BILLS HERE', w / 2, h * 0.87, w * 0.8, 'plain', h * 0.14, '#cfd94a');
}
function notices(g, w, h) { ground(g, w, h, '#2f86b4'); const r = dice(23); for (let k = 0; k < 6; k++) (g.fillStyle = '#e6eaea'), g.fillRect(w * (0.05 + 0.31 * (k % 3)), h * (0.05 + 0.47 * (k >> 1 > 1 ? 1 : k > 2 ? 1 : 0)), w * 0.27, h * 0.42); for (let k = 0; k < 24; k++) (g.fillStyle = ['#3c78a8', '#c9563e', '#4a4f55'][k % 3]), g.fillRect(w * (0.08 + 0.8 * r()), h * (0.1 + 0.8 * r()), 14, 5); }
function buses(g, w, h) {
  ground(g, w, h, '#1d1b1c'), (g.fillStyle = '#d9c27c'), g.fillRect(0, 0, w, h * 0.24), strokes(g, w * 0.08, h * 0.03, w * 0.8, 6, '#5a3a22', 90), strokes(g, w * 0.08, h * 0.1, w * 0.8, 4, '#5a3a22', 91), says(g, 'BILETA', w * 0.4, h * 0.2, w * 0.6, 'plain', h * 0.045, '#5a3a22');
  (g.fillStyle = '#8c2430'), g.fillRect(0, h * 0.25, w, h * 0.2), says(g, 'Fani', w * 0.35, h * 0.32, w * 0.5, 'slab', h * 0.07, '#efe6e2'), says(g, 'tours', w * 0.38, h * 0.39, w * 0.4, 'slab', h * 0.05, '#efe6e2');
  ['GJIROKASTËR', 'TEPELENË', 'PËRMET', 'FIER', 'BERAT', 'KUÇOVË', 'LUSHNJË', 'DURRËS'].forEach((t, k) => says(g, t, w * 0.4, h * (0.5 + 0.06 * k), w * 0.6, 'plain', h * 0.035, k % 2 ? '#e8e4dc' : '#dfc070'));
}
const awning = (g, w, h) => { ground(g, w, h, '#b7aa9a'), says(g, 'GRAND', w * 0.22, h * 0.42, w * 0.34, 'slab', h * 0.5, '#6f625a'), says(g, 'Fani', w * 0.82, h * 0.6, w * 0.24, 'slab', h * 0.38, '#5e534d'); };
function coffee(g, w, h) {
  ground(g, w, h, '#2c2827'); const x = w * 0.11, y = h * 0.47, a = h * 0.42;
  for (let k = 0; k < 5; k++) g.save(), g.translate(x, y), g.rotate(-0.55 + (k * 2 * Math.PI) / 5), (g.fillStyle = '#e8a417'), g.beginPath(), g.ellipse(0, -a * 0.6, a * 0.25, a * 0.45, 0, 0, 7), g.fill(), g.restore();
  says(g, 'COFFEE', w * 0.45, h * 0.3, w * 0.24, 'plain', h * 0.32, '#e9e7e3', 800), says(g, 'ISLAND', w * 0.45, h * 0.66, w * 0.24, 'plain', h * 0.32, '#e9e7e3', 800);
}
const rows = [0, 1, 2, 3, 4, 5].map((k) => 5.2 + 3 * k);
const low = {
  name: 'diligianni-eleysinion shops', at: AT, seed: 31755, levels: 7, gf: 5.2, fh: 3, back: 0, first: 9, paint: NEW, slab: [0.2, 0xe9ecee],
  // On the map the tall house over the café and the low row up to the corner are one: the ring is the tall one, and the row is put before its side with fronts of its own.
  ring: [[35, 23.1, 1], [26.38, 8.33, 0], [30, 2, 0], [42.9, 15.2, 0], [35.6, 16.1, 0]],
  frames: { D: { wall: 0, from: [-16.6, 0], to: [17.1, 0] }, a: { wall: 0, from: [-19.08, -1.1], to: [-16.6, 0] }, b: { wall: 0, from: [-20.24, -3.28], to: [-19.08, -1.1] }, c: { wall: 0, from: [-19.6, -5.57], to: [-20.24, -3.28] }, F: { wall: 0, from: [-7.64, -19.89], to: [-19.6, -5.57] }, T: { wall: 1 }, R: { wall: 2 }, k: { wall: 0, from: [1.76, -14.17], to: [-7.64, -19.89] } },
  storeys: { 0: [[17.1, 'blind']] },
  floors: [['D', [[0, 0], [16.6, 0], [12.96, -6.32], [18.36, -14.17], [8.96, -19.89], [-3, -5.57], [-3.64, -3.28], [-2.48, -1.1]], 4.88, true, 0xa9a398]],
  plain: [['T', 0, null, 4.8, 23.2, 0.04, NEW], ['R', 0, null, 4.8, 23.2, 0.04, NEW], ['D', 0, 16.6, -0.8, 4.9, 0, CREAM], ['D', 16.6, 27, -0.8, 5.2, 0, NIGHT], ['D', 27, null, -0.8, 5.2, 0, 0x8e8a83], ...['a', 'b', 'c', 'F', 'k'].map((f) => [f, 0, null, -0.8, 4.9, 0, CREAM, 0.3])],
  panes: [
    ['D', 0.3, 1.9, 0.1, 3, 0.05, BIG, SMALL], ['D', 2.3, 4.8, 0.1, 2.9, 0.05, BIG, SMALL], ['D', 5.2, 7.7, 0.1, 2.9, 0.05, BIG, SMALL], ['D', 12.3, 16.2, 0.1, 2.8, 0.05, BIG, OFFICE, 2], ['D', 17.4, 26.4, 0.1, 2.7, 0.05, BIG, CAFE, 4],
    ['a', 0.3, 2.42, 0.1, 3.1, 0.05, BIG, SMALL], ['b', 0.25, 2.22, 0.1, 3.1, 0.05, BIG, SMALL], ['c', 0.25, 2.17, 0.1, 3.1, 0.05, BIG, SMALL], ['F', 14.9, 17.5, 0.1, 3.1, 0.05, BIG, SMALL], ['F', 1.9, 4.5, 0.1, 2.9, 0.05, BIG, SMALL], ['F', 5, 7.7, 0.1, 2.9, 0.05, BIG, SMALL],
    ...rows.map((y, k) => ['D', 18, 31, y + 0.1, y + 2.4, 0.1, WINDOW, 0, 6, k + 1]),
  ],
  boxes: [
    ...rows.map((y) => ['D', 18, 30.2, y - 0.2, y + 0.85, 0.06, 1.4, 0xe9ecee]),
    ['D', -0.2, 16.6, 3.75, 3.97, 0, 1, 0xbdb4a4], ['a', -0.2, 2.9, 3.76, 3.96, 0, 0.98, 0xbdb4a4], ['b', -0.2, 2.6, 3.75, 3.95, 0, 0.97, 0xbdb4a4], ['c', -0.2, 2.6, 3.74, 3.96, 0, 0.99, 0xbdb4a4], ['F', 0, 18.8, 3.75, 3.97, 0, 1, 0xbdb4a4],
    ['a', 0, 2.72, 3.2, 3.7, 0, 0.1, 0xd9ae2c], ['b', 0, 2.47, 3.2, 3.7, 0, 0.1, 0xd9ae2c], ['a', 0, 0.28, -0.8, 3.2, 0, 0.1, 0xd9ae2c], ['b', 0, 0.23, -0.8, 3.2, 0, 0.1, 0xd9ae2c],
    ['F', 8.15, 10.9, -0.5, 2.95, 0, 0.04, 0x4b4742], ['F', 11.45, 14.4, -0.5, 2.9, 0, 0.05, 0xb3a68f], ['F', 0.2, 1.4, -0.5, 2.9, 0, 0.04, 0x2a2826], ['F', 12, 13, 3, 3.65, 0, 0.4, 0xd0cfc9], ['D', 27.6, 33, -0.5, 3, 0, 0.05, 0x9c9a94], ['D', 5.2, 6.1, 4, 4.6, 0.05, 0.4, 0xd6d6d2],
  ],
  rounds: rows.flatMap((y) => [['D', 30.2, 0.06, 1.34, y - 0.2, y + 0.85, 0xe9ecee, 0, 90], ['D', 18, 0.06, 1.34, y - 0.2, y + 0.85, 0xe9ecee, -90, 0]]),
  cloths: [['D', 2.1, 4.95, 3.7, 1.5, 1.2, 0x2f9fc0], ['D', 5.05, 7.8, 3.7, 1.5, 1.1, 0xa39c92], ['D', 12.1, 16.4, 3.7, 1.7, 1.2, 0xb7aa9a], ['D', 17.2, 26.6, 2.95, 1.8, 0.5, 0x2b2726]],
  boards: [
    ['D', 7.95, 10.25, 2.35, 3.72, 0.08, 'bills', 0.15], ['D', 7.95, 10.25, 0.2, 2.3, 0.06, 'notices', 0.04], ['D', 10.6, 12, 0.1, 3.7, 0.06, 'buses', 0.04], ['D', 10.28, 10.57, 0.1, 2.6, 0.08, 'venture'], ['D', 12.2, 16.3, 2.6, 3.6, 0, 'awning', 0, 'cloth'], ['D', 16.7, 26.8, 3, 4.95, 0.08, 'coffee', 0.15],
    ['F', 0.05, 7.8, 3.02, 3.6, 0.1, 'husq', 0.05], ['F', 7.9, 11.3, 3, 3.7, 0.12, 'motor'], ['F', 17.6, 18.05, 0.1, 3.1, 0.1, 'imports'], ['a', 0.3, 2.6, 3.24, 3.66, 0.13, 'name', 0.05],
  ],
  pictures: {
    bills: [270, 160, bills], notices: [170, 155, notices], buses: [120, 300, buses], venture: [30, 220, (g, w, h) => { ground(g, w, h, '#24508c'), [...'iVENTURE'].forEach((c, k) => says(g, c, w / 2, h * (0.08 + 0.12 * k), w, 'plain', 19, '#eef2f4')); }], awning: [330, 110, awning], coffee: [470, 91, coffee],
    husq: [560, 42, (g, w, h) => { ground(g, w, h, '#27305f'), says(g, 'Husqvarna', w * 0.18, h * 0.52, w * 0.24, 'plain', h * 0.7, '#e8e8ee'), says(g, 'Δάσος & Κήπος', w * 0.7, h * 0.52, w * 0.24, 'plain', h * 0.42, '#e8e8ee'), (g.fillStyle = '#c96a3a'), g.fillRect(w * 0.44, h * 0.35, w * 0.05, h * 0.3), g.fillRect(w * 0.9, h * 0.35, w * 0.05, h * 0.3); }],
    motor: [330, 68, (g, w, h) => { ground(g, w, h, '#cdc3ae'), says(g, 'INTERMOTOR - LOMBARDINI', w / 2, h * 0.19, w * 0.95, 'plain', h * 0.27, '#a83a32'), says(g, 'ΜΗΧΑΝΕΣ-ΑΝΤΑΛΛΑΚΤΙΚΑ-SERVICE', w / 2, h * 0.45, w * 0.85, 'plain', h * 0.18, '#3a4468'), strokes(g, w * 0.05, h * 0.6, w * 0.9, 5, '#5a5f78', 80), strokes(g, w * 0.05, h * 0.8, w * 0.45, 7, '#a83a32', 81); }],
    imports: [44, 290, (g, w, h) => { ground(g, w, h, '#d9ae2c'), [...'ΕΙΣΑΓΩΓΕΣ'].forEach((c, k) => says(g, c, w / 2, h * (0.08 + 0.105 * k), w, 'plain', 25, '#2f2a1c')); }], name: [180, 33, (g, w, h) => { ground(g, w, h, '#d9ae2c'), strokes(g, 12, 9, w - 24, 14, '#4a3d1c', 77); }],
  },
  glows: [['D', 21, 1.3, 3, 4, 2, 1.2]],
  street: [...[-3.3, 0, 3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36.5].map((u) => ['clear', 'D', u, 12, 2.2, 'tree']), ['clear', 'D', 18.1, 2.5, 1.5, 'tree'], ['mulberry', 'D', 14.6, 2.4, 0.85], ['plane', 'D', 25.6, 2.5, 0.95], ['clear', 'F', 12.2, 2.5, 1.5, 'tree'], ['mulberry', 'F', 8.1, 2.4, 0.75], ['mulberry', 'F', 14.4, 2.4, 0.75]],
};

const GREEN = 0x72cc34, BROWN = 0x6e5b4e, BOTTLE = 0x14513f;
const gregory = (g, w, h) => { ground(g, w, h, '#6e5b4e'), says(g, 'Γρηγόρης', w / 2, h * 0.52, w * 0.94, 'brush', h * 0.78, '#8fd84a'); };
function snack(g, w, h) { ground(g, w, h, '#4fa83c'), (g.fillStyle = '#d99a4a'), g.beginPath(), g.arc(w * 0.62, h * 0.14, w * 0.24, 0, 7), g.fill(), (g.fillStyle = '#b8432f'); for (let k = 0; k < 6; k++) g.beginPath(), g.arc(w * (0.62 + 0.13 * Math.cos(k)), h * 0.14 + w * 0.13 * Math.sin(k), 5, 0, 7), g.fill(); (g.fillStyle = '#eef4ea'), g.beginPath(), g.ellipse(w * 0.45, h * 0.34, w * 0.26, h * 0.045, 0, 0, 7), g.fill(), says(g, 'Gregorys', w / 2, h * 0.62, w * 0.75, 'brush', h * 0.1, '#eef4ea'); }
const floors = [3.5, 6.7];
const greens = {
  name: 'diligianni-eleysinion green', at: AT, seed: 27026, levels: 3, gf: 3.5, fh: 3.2, back: 0, first: 9, paint: GREEN, slab: [0.2, GREEN],
  ring: [[5.7, -43.3, 0], [10.3, -38.5, 0], [14.5, -38.3, 1], [12.4, -25.5, 1], [4.6, -27.1, 1], [-0.7, -39.7, 2]],
  frames: { F: { wall: 2 }, S: { wall: 3 }, D: { wall: 4 } },
  storeys: { 2: [[12.98, 'blind']], 3: [[7.95, 'blind']], 4: [[13.62, 'blind']] },
  plain: [['F', 0, null, -0.8, 3.5, 0, BROWN], ['S', 0, null, -0.8, 3.5, 0, BROWN], ['D', 0, null, -0.8, 3.5, 0, BROWN]],
  panes: [['F', 0.6, 4.6, 0.8, 2.6, 0.05, BIG, CAFE, 2], ['F', 5.1, 6.2, 0, 2.6, 0.05, DOOR], ['S', 0.5, 1.7, 0, 2.6, 0.05, DOOR], ['S', 2.4, 7.4, 0.5, 2.7, 0.05, BIG, CAFE, 3], ['D', 1, 12.9, 0.4, 2.7, 0.05, BIG, CAFE, 6]],
  boxes: [
    ...floors.flatMap((y, k) => [['F', 3.8, 11, y - 0.1 + 0.01 * k, y + 0.5, 0, 1.1, GREEN], ['S', 0, 7.95, y - 0.09, y + 0.49, 0, 1.2, GREEN], ['D', 7.6, 13.62, y - 0.08, y + 0.48, 0, 1.2, GREEN], ['D', 0.8, 5.6, y - 0.08, y + 0.48, 0, 1.2, GREEN]]),
    ['F', 3.8, 11, 9.9, 10.5, 0, 1.1, GREEN], ['S', 0, 7.95, 9.91, 10.49, 0, 1.2, GREEN], ['D', 7.6, 13.62, 9.92, 10.48, 0, 1.2, GREEN], ['F', 11, 11.9, -0.5, 2.6, 0, 0.05, 0x2c2826], ['F', 3, 3.8, 3.05, 3.6, 0.02, 0.4, 0xcfcac0],
  ],
  rounds: [...floors, 10].map((y) => ['S', 0, 0, 1.2, y - 0.085, y + 0.485, GREEN, -90, 0]),
  rails: floors.flatMap((y) => [['F', 3.85, 10.95, y + 0.5, 0.42, 1.05, 'bars', 0x2c3230], ['S', 0.1, 7.9, y + 0.49, 0.42, 1.15, 'bars', 0x2c3230], ['D', 7.65, 13.6, y + 0.48, 0.42, 1.15, 'bars', 0x2c3230]]),
  cloths: [['S', 2.3, 7.8, 3.35, 2, 0.95, BOTTLE], ['D', 0.8, 13, 3.35, 2, 0.95, BOTTLE]],
  boards: [
    ['F', 5.8, 7.95, 2.72, 3.36, 0.1, 'gregory', 0.3], ['S', 0.1, 2.2, 2.72, 3.36, 0.1, 'gregory', 0.3], ['F', 6.5, 7.5, 0.2, 2.65, 0.07, 'snack', 0.08], ['F', 7.9, 10.5, 0.4, 2.6, 0.06, 'vents'],
    ...floors.flatMap((y) => [['F', 1.4, 3.3, y + 0.75, y + 2.2, 0.05, 'blind'], ['F', 8.1, 9, y + 0.5, y + 2.2, 0.05, 'blind'], ['F', 11.4, 12.2, y + 0.9, y + 2.1, 0.05, 'blind'], ...[[2.6, 3.4], [4.3, 5.6], [6.3, 7.1]].map(([a, z]) => ['S', a, z, y + 0.5, y + 2.4, 0.05, 'blind']), ...[[1.6, 2.9], [4, 5], [8.2, 9.4], [11, 12.4]].map(([a, z]) => ['D', a, z, y + 0.5, y + 2.4, 0.05, 'blind'])]),
  ],
  pictures: { gregory: [215, 64, gregory], snack: [90, 220, snack], vents: [120, 100, slats('#5d4c42', '#3b2f29')], blind: [70, 90, slats('#4a525c', '#2f363e', 6)] },
  glows: [['S', 4, 1.3, 3, 3, 2, 1.2]],
  street: [['clear', 'S', -3.3, 11.6, 2.5, 'tree'], ['planter', 'S', 2, 0.9]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '12_21': { 10923: garage, 10921: block, 10922: old, 12126: top, 27026: greens }, '13_21': { 31755: low } };
