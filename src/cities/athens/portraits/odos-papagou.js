// Ten houses along Στρατάρχου Αλέξανδρου Παπάγου in Ζωγράφου, from Αγίας Λαύρας to Παναγούλη, measured on panoramas of 2022-12-12 and (the petrol station) 2023-03-06: Mapillary 146025761553977,
// 489033403296058, 206891505325916, 175656028439824, 909048840256537, 1694191057645407, 433492508993854, 543161624337033, 453343453674594, 905789167508545, 113693758252004, 557918776156060,
// 1207985419789372, 512499157328166, 3240227679623226, 152764434175036, 603184041716599, 920544265807849. Those of 2022 lie 4 to 9 m too far east on the map; the ends of the houses showed by how much.
import { BAKERY, BIG, CAFE, CLOTHES, DOOR, MARKET, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [0, 0]; // the rings are in metres of the game
/** How long a front is: its last part has to end there. */
const long = (ring, k) => { const a = ring[k], b = ring[(k + 1) % ring.length]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const left = (g, text, x, y, wide, face, size, col) => { says(g, text, -9999, 0, wide, face, size, col); g.textAlign = 'left'; g.fillText(text, x, y, wide); };
/** Words of which the photographs show the place and the colour only. */
const strokes = (g, x, y, w, h, rows, col) => { const r = dice(rows * 31 + 7); g.fillStyle = col; for (let k = 0; k < rows; k++) for (let a = x; a < x + w * (0.7 + 0.3 * r()); ) { const l = 4 + 12 * r(); g.fillRect(a, y + (h * k) / rows, l, (h / rows) * 0.5), (a += l + 4); } };

// ---- Pet City
const TEAL = 0x0f8f9e;
function pet(g, w, h) {
  ground(g, w, h, '#118fa0');
  g.strokeStyle = 'rgba(0,60,75,.45)', g.lineWidth = 2;
  for (let k = 1; k < 9; k++) g.beginPath(), g.moveTo((w * k) / 9, 0), g.lineTo((w * k) / 9, h), g.stroke();
  g.beginPath(), g.moveTo(0, h * 0.6), g.lineTo(w, h * 0.6), g.stroke();
  for (let k = 0; k < 4; k++) (g.fillStyle = '#5fc4cb'), g.fillRect(w * 0.17 + (k % 2) * 25, h * 0.1 + (k >> 1) * 25, 21, 21);
  for (const [d, col] of [[4, '#7a4d08'], [0, '#f6b319']]) says(g, 'Pet City', w * 0.51 + d, h * 0.3 + d, w * 0.5, 'slab', h * 0.5, col), says(g, 'Pet City', w * 0.43 + d / 2, h * 0.84 + d / 2, w * 0.3, 'slab', h * 0.25, col);
  says(g, 'Τα πάντα για τους πιστούς μας φίλους!', w * 0.52, h * 0.62, w * 0.6, 'slab', h * 0.13, '#f6b319');
}
/** The banner of the language school down the middle of the glass, without its offers. */
function school(g, w, h) {
  ground(g, w, h, '#f1efea');
  (g.fillStyle = '#e0762c'), g.fillRect(0, h * 0.97, w, h * 0.03), says(g, 'smart', w * 0.42, h * 0.05, w * 0.6, 'round', 30, '#5b5f66'), says(g, 'school', w * 0.52, h * 0.1, w * 0.7, 'round', 34, '#3b3f48');
  (g.fillStyle = '#e59a2c'), g.beginPath(), g.moveTo(w * 0.12, h * 0.5), g.lineTo(w * 0.26, h * 0.29), g.lineTo(w * 0.5, h * 0.29), g.lineTo(w * 0.62, h * 0.5), g.fill();
  (g.fillStyle = '#51607c'), g.fillRect(w * 0.6, h * 0.3, w * 0.4, h * 0.13), (g.fillStyle = '#ffffff'), g.beginPath(), g.arc(w * 0.72, h * 0.22, w * 0.21, 0, 7), g.fill(), g.strokeStyle = '#8d9099', g.lineWidth = 3, g.stroke();
  strokes(g, w * 0.58, h * 0.2, w * 0.26, h * 0.06, 2, '#d3662c');
  (g.fillStyle = '#e0762c'), g.fillRect(w * 0.08, h * 0.54, w * 0.62, h * 0.18), strokes(g, w * 0.14, h * 0.56, w * 0.5, h * 0.15, 4, '#ffffff');
  (g.fillStyle = '#a9c43d'), g.fillRect(0, h * 0.75, w * 0.33, 12), (g.fillStyle = '#e59a2c'), g.fillRect(w * 0.33, h * 0.75, w * 0.33, 12), (g.fillStyle = '#d3662c'), g.fillRect(w * 0.66, h * 0.75, w * 0.34, 12);
  ['#33508f', '#b8322d', '#c33c31', '#dba32c', '#2c2c30', '#b8322d', '#2f7a47', '#c33c31', '#33508f', '#b8322d'].forEach((c, k) => { (g.fillStyle = c), g.beginPath(), g.arc(w * (0.16 + (k % 5) * 0.17), h * (0.83 + (k > 4 ? 0.06 : 0)), w * 0.06, 0, 7), g.fill(); });
}
const curtain = (cols, rows) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w * 0.3, h); f.addColorStop(0, '#a9c3d3'), f.addColorStop(0.5, '#7d9db2'), f.addColorStop(1, '#5d7b8f'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  const r = dice(17); for (let k = 0; k < cols * rows; k++) (g.fillStyle = `rgba(${r() < 0.5 ? '255,255,255' : '20,40,55'},${0.12 * r()})`), g.fillRect(((k % cols) * w) / cols, (Math.floor(k / cols) * h) / rows, w / cols, h / rows);
  g.fillStyle = '#2b353c'; for (let k = 0; k <= cols; k++) g.fillRect((w * k) / cols - 2, 0, 4, h); for (let k = 0; k <= rows; k++) g.fillRect(0, (h * k) / rows - 2, w, 4);
};
function animals(g, w, h) {
  ground(g, w, h, '#dfe1de'); g.strokeStyle = '#4b4f52', g.lineWidth = 2;
  for (const [x, y, a, b] of [[0.1, 0.12, 0.3, 0.42], [0.5, 0.18, 0.4, 0.5], [0.12, 0.62, 0.26, 0.3], [0.55, 0.76, 0.3, 0.18]]) { g.strokeRect(w * x, h * y, w * a, h * b); for (let k = 1; k < 4; k++) g.strokeRect(w * (x + (a * k) / 4) - 6, h * (y + 0.05), 8, h * 0.07); }
}
const petRing = [[2570.1, -462.9, 2], [2577.5, -466.6, 2], [2579.5, -460.8, 2], [2581.6, -459.9, 0], [2576.3, -446.7, 1], [2565.4, -450.7, 0]], MARBLE = 0xe3e0d9;
const petCity = {
  name: 'papagou pet', at: AT, seed: 29593, levels: 5, gf: 4.6, fh: 2.7, back: 0, first: 9, paint: 0xdedbd4, ring: petRing,
  frames: { S: { wall: 4 } }, storeys: { 4: [[long(petRing, 4), 'blind']] },
  plain: [['S', 0, null, -0.8, 4.6, 0, 0xd9d6cf]],
  panes: [['S', 0.55, 3.2, 0.25, 2.4, 0.04, BIG, SMALL], ['S', 4, 6.5, 0, 2.4, 0.04, BIG, SMALL], ['S', 8.1, 10.3, 0, 2.05, 0.04, DOOR], ['S', 0.8, 4, 4.75, 6.6, 0.04, BIG, OFFICE], ['S', 7.1, 10.4, 4.75, 6.6, 0.04, BIG, OFFICE]],
  boxes: [
    ['S', 0, 0.8, 4.6, 15.4, 0, 0.35, MARBLE], ['S', 10.4, 11.55, -0.8, 15.4, 0, 0.35, MARBLE], ['S', 4, 7.1, 4.6, 15.4, 0, 0.3, MARBLE],
    ['S', 0.8, 4, 6.6, 7.75, 0, 0.55, MARBLE], ['S', 7.1, 10.4, 6.6, 7.75, 0, 0.55, MARBLE], ['S', 4.2, 6.9, 6.9, 7.15, 0.3, 0.45, 0xcfccc4],
    ['S', 0, 0.5, -0.8, 2.45, 0, 0.15, MARBLE], ['S', 3.25, 3.9, -0.8, 2.45, 0, 0.3, MARBLE], ['S', 6.55, 7.1, -0.8, 2.45, 0, 0.25, MARBLE], ['S', 7.15, 8, -0.8, 2.45, 0, 0.2, TEAL], ['S', 3.9, 6.55, 2.2, 2.45, 0, 0.2, TEAL],
    ['S', 0, 10.4, 2.45, 4.55, 0, 0.55, TEAL],
  ],
  boards: [['S', 0, 10.4, 2.45, 4.55, 0.57, 'pet', 0.4], ['S', 8.1, 10.3, 2.08, 2.44, 0.1, 'entrance', 0.1], ['S', 0.6, 3.15, 0.3, 2.35, 0.07, 'animals'], ['S', 0.8, 4, 8.3, 15.2, 0.06, 'curtain'], ['S', 7.1, 10.4, 8.3, 15.2, 0.06, 'curtain'], ['S', 0.8, 4, 7.75, 8.3, 0.05, 'gap'], ['S', 7.1, 10.4, 7.75, 8.3, 0.05, 'gap'],
    ['S', 4.35, 6.75, 7.5, 14.7, 0.36, 'school'], ['S', 4.4, 6.7, 5, 6.7, 0.33, 'gable']],
  pictures: { pet: [660, 134, pet], entrance: plate(220, 36, '#8f9296', [['Smart School', 0.54, 'plain', 24, '#2f3338']]), animals: [160, 128, animals], curtain: [160, 340, curtain(4, 6)], gap: plate(16, 8, '#26292b', []), school: [170, 500, school],
    gable: [115, 85, (g, w, h) => { ground(g, w, h, '#dcd9d2'); g.strokeStyle = '#a9a69f', g.lineWidth = 5, g.beginPath(), g.moveTo(4, h * 0.75), g.lineTo(w * 0.25, h * 0.75), g.lineTo(w * 0.5, h * 0.4), g.lineTo(w * 0.75, h * 0.75), g.lineTo(w - 4, h * 0.75), g.stroke(); }] },
  glows: [['S', 5, 1.4, 3.4, 1.8, 2, 1.9]],
};

// ---- KEM and Per lui, with the town's gymnasium above
const STRAW = 0xe6d3a0, STEEL = 0x74797f;
const kemRing = [[2590.4, -421, 1], [2619.6, -411.6, 1], [2613.6, -393.1, 0], [2604.8, -395.6, 2], [2605.8, -398.8, 2], [2585, -404.2, 0]], KEM = long(kemRing, 0), KEMS = long(kemRing, 1);
const kem = {
  name: 'papagou kem', at: AT, seed: 18054, levels: 4, gf: 5, fh: 3, back: 0, first: 9, paint: STRAW, ring: kemRing, worn: 0.35,
  frames: { N: { wall: 0 }, E: { wall: 1 } }, storeys: { 0: [[KEM, 'blind']], 1: [[KEMS, 'blind']] },
  plain: [['N', 0, 7.6, -0.8, 5, 0, 0xc9b58c], ['N', 7.6, 24.2, -0.8, 5, 0, STEEL], ['N', 24.2, null, -0.8, 5, 0, 0xc7ad93], ['E', 0, null, -0.8, 5, 0, 0xc9b58c]],
  panes: [
    ['N', 0.8, 5.4, 0.55, 2.95, 0.04, BIG, CLOTHES, 2], ['N', 5.5, 7.2, 0.15, 2.95, 0.04, SHOP, CLOTHES], ['N', 7.9, 8.9, 0.05, 3, 0.04, DOOR], ['N', 9, 12, 0.2, 3.1, 0.04, BIG, CLOTHES], ['N', 13, 19.2, 0.25, 3.25, 0.04, BIG, CLOTHES, 2], ['N', 20.2, 23.4, 0.3, 3.3, 0.04, BIG, CLOTHES],
    ...[5.3, 8.3, 11.2].flatMap((y, k) => [['N', 0.5, 30.2, y, y + (k > 1 ? 2.1 : 1.3), 0.04, BIG, OFFICE, 20, 1], ['E', 0.5, 19, y, y + (k > 1 ? 2.1 : 1.3), 0.04, BIG, OFFICE, 12, 1]]),
  ],
  boxes: [
    ['N', 0, 7.55, 4.3, 4.85, 0, 1.3, 0xd2c09a], ['N', 7.6, 19.55, 4.3, 4.75, 0, 1.35, 0x9a9da0], ['N', 19.6, 24.2, 4.35, 4.85, 0, 1.3, 0xb5a183], ['N', 24.2, 30.2, 3.95, 4.75, 0, 0.2, 0xd7d1c6],
    ...[12.7, 19.5, 26.4].map((u) => ['N', u, u + 0.55, 4.85, 14, 0, 0.28, 0x8b9296]), ['N', 0, 0.45, 4.85, 14, 0, 0.28, 0x8b9296],
    ['N', 0, KEM, 5.02, 5.2, 0, 0.16, 0x6d5b45], ['N', 0, KEM, 7.95, 8.15, 0, 0.3, 0x5d5042], ['N', 0, KEM, 10.95, 11.15, 0, 0.2, 0x4e6f88], ['N', 0, KEM, 13.35, 13.55, 0, 0.2, 0x4e6f88], ['E', 0, KEMS, 7.95, 8.15, 0, 0.2, 0x5d5042],
    ['N', 7.55, 7.85, -0.8, 4.3, 0, 0.1, 0x6a6e73], ['N', 12.1, 12.95, -0.8, 4.3, 0, 0.14, 0x5e6670], ['N', 19.3, 20.1, -0.8, 4.3, 0, 0.2, 0x7f8387], ['N', 23.5, 24.2, -0.8, 4.3, 0, 0.12, 0x5d6065], ['N', 13.2, 19.3, 9.55, 11.05, 0.28, 0.36, 0xd8d3c4],
  ],
  boards: [['N', 1.7, 2.65, 3.05, 4.15, 0.05, 'kem', 0.1], ['N', 12.1, 15.3, 3.35, 4.25, 0.16, 'lui', 0.12], ['N', 12.17, 12.88, 0.75, 2.9, 0.17, 'makes', 0.1], ['N', 24.4, 29.7, 0, 3.95, 0.05, 'garage'], ['N', 29.8, 30.25, 0.9, 3.4, 0.05, 'parking', 0.05],
    ['N', 13.2, 19.3, 9.55, 11.05, 0.38, 'gym', 0], ['N', 21, 24, 7.6, 7.93, 0.05, 'dance'], ['N', 7, 9.6, 7.6, 7.93, 0.05, 'ballroom']],
  pictures: {
    kem: [96, 112, (g, w, h) => { ground(g, w, h, '#8b8778'); g.strokeStyle = '#1e1d1b', g.lineWidth = 4, g.beginPath(), g.arc(w / 2, h * 0.38, 24, 0, 7), g.stroke(), (g.fillStyle = '#1e1d1b'), g.beginPath(), g.moveTo(w * 0.32, h * 0.3), g.lineTo(w * 0.68, h * 0.3), g.lineTo(w * 0.6, h * 0.52), g.lineTo(w * 0.4, h * 0.52), g.fill(), says(g, 'κem', w / 2, h * 0.84, 60, 'fat', 24, '#1e1d1b'); }],
    lui: [340, 96, (g, w, h) => { ground(g, w, h, '#5d6166'); for (const [d, c] of [[3, '#34373b'], [0, '#0f1012']]) says(g, 'per', w * 0.24 + d, h * 0.6 + d, w * 0.4, 'slab', 66, c), says(g, 'lui', w * 0.78 + d, h * 0.6 + d, w * 0.36, 'slab', 66, c); (g.fillStyle = '#0f1012'), g.beginPath(), g.arc(w * 0.52, h * 0.36, 17, 0, 7), g.fill(); (g.fillStyle = '#e4e4e2'), g.beginPath(), g.moveTo(w * 0.48, h * 0.6), g.lineTo(w * 0.57, h * 0.46), g.lineTo(w * 0.52, h * 0.82), g.fill(); }],
    makes: [80, 240, (g, w, h) => { ground(g, w, h, '#5e6670'); [['BOSS', '#1d1f22'], ['HUGO', '#c3262b'], ['', ''], ['NAUTICA', '#8b8f95'], ['Timberland', '#1d1f22']].forEach(([t, c], k) => { (g.fillStyle = '#e9e9e6'), g.fillRect(4, 8 + k * 47, w - 8, 34), t ? says(g, t, w / 2, 26 + k * 47, w - 16, 'plain', 18, c) : strokes(g, 14, 20 + k * 47, 40, 16, 1, '#8b8f95'); }); }],
    garage: [200, 150, (g, w, h) => { ground(g, w, h, '#1b1a19'); const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#0d0d0d'), f.addColorStop(1, '#3a3834'), (g.fillStyle = f), g.fillRect(w * 0.1, h * 0.12, w * 0.86, h * 0.7), (g.fillStyle = '#4a4038'), g.beginPath(), g.moveTo(0, h), g.lineTo(w * 0.12, h * 0.8), g.lineTo(w * 0.92, h * 0.8), g.lineTo(w, h), g.fill(); }],
    parking: [50, 270, (g, w, h) => { ground(g, w, h, '#d9cdbb'); [...'PARKING'].forEach((c, k) => says(g, c, w / 2, 22 + k * 32, w, 'slab', 32, '#a3262c')), (g.fillStyle = '#2d5fa8'), g.beginPath(), g.moveTo(8, 252), g.lineTo(26, 240), g.lineTo(26, 264), g.fill(); }],
    gym: plate(540, 134, '#d8d3c4', [['ΔΗΜΟΤΙΚΟ ΓΥΜΝΑΣΤΗΡΙΟ', 0.25, 'plain', 38, '#3a3a38'], ['ΖΩΓΡΑΦΟΥ', 0.55, 'plain', 38, '#3a3a38'], ['Ν.Π. ΠΟΛΙΤΙΣΜΟΥ & ΑΘΛΗΤΙΣΜΟΥ', 0.83, 'plain', 22, '#4a4a47']]),
    dance: plate(210, 24, '#8a6a34', [['DANCE ACADEMY', 0.54, 'plain', 19, '#1f1a12']]), ballroom: plate(190, 24, '#8a6a34', [['THE BALLROOM', 0.54, 'plain', 19, '#1f1a12']]),
  },
  street: [['clear', 'N', 3, 2.5, 3.5, 'tree']],
  glows: [['N', 4, 1.6, 3, 2.6, 2.2, 1.5], ['N', 15.5, 1.6, 3.4, 2.3, 2.2, 2]],
};

// ---- Kridera, at the corner of Παιανίας
const kriRing = [[2666.6, -430.7, 2], [2670.5, -429.2, 2], [2675.6, -441.4, 0], [2686.4, -436.9, 1], [2677.9, -412.3, 1], [2661.9, -418.2, 0]], KRI = long(kriRing, 4), KRE = long(kriRing, 3), OFFWHITE = 0xe9e5da, YOLK = 0xf3e2b8;
const kridera = {
  name: 'papagou kridera', at: AT, seed: 29572, levels: 5, gf: 4.3, fh: 2.85, back: 0, first: 1, paint: YOLK, slab: [0.25, 0xe0d8c8], ring: kriRing, worn: 0.2, flats: { rail: 'bars', iron: 0x86958f, cloth: false },
  frames: { S: { wall: 4 }, E: { wall: 3 } },
  storeys: { 4: [[3.2, 'blind', { tint: OFFWHITE }], [KRI, 'flats', { deep: 1.35 }]], 3: [[9, 'flats', { deep: 1.35 }], [12.5, 'blind'], [22, 'flats', { deep: 1.2 }], [KRE, 'blind']] },
  plain: [['S', 0, 9.2, -0.8, 4.3, 0, 0x4a4c4e], ['S', 9.2, null, -0.8, 4.3, 0, 0xdedbd5], ['E', 0, 6, -0.8, 4.3, 0, 0xdedbd5], ['E', 6, null, -0.8, 4.3, 0, 0xcbbd9b]],
  panes: [['S', 1.1, 3.1, 0, 2.55, 0.04, SHOP, SMALL], ['S', 3.5, 6.9, 0.2, 3, 0.04, BIG, SMALL], ['S', 7.2, 8.9, 0, 2.35, 0.04, SHOP, CLOTHES], ['S', 9.8, 11.9, 0.15, 2.9, 0.04, BIG, CLOTHES], ['S', 13.2, 15.4, 0.15, 2.9, 0.04, BIG, CLOTHES], ['E', 1, 4.4, 0.15, 2.9, 0.04, BIG, CLOTHES], ['E', 8, 9.4, 0, 2.5, 0.04, DOOR],
    ...[4.3, 7.15, 10, 12.85].map((y) => ['S', 1.75, 2.75, y + 0.95, y + 2.25, 0.09, BIG, OFFICE, 1, 1]), ...[4.3, 7.15, 10, 12.85].flatMap((y) => [['E', 9.3, 12.2, y, y + 2.85, 0.03, WINDOW, 0, 1, 1], ['E', 22.6, 25.5, y, y + 2.85, 0.03, WINDOW, 0, 1, 1]])],
  boxes: [['S', 0, 3.2, 4.3, 15.7, 0, 0.06, 0xf4f1e8], ['S', 0.1, 0.95, -0.8, 3.7, 0, 0.12, 0xbfc1bf], ['S', 3.12, 3.42, -0.8, 4.2, 0, 0.1, 0xd9d7d2], ['S', 9, 9.65, -0.8, 4.25, 0, 0.12, 0xe9e7e2], ['S', 1.1, 3.1, 2.6, 3.3, 0, 0.15, 0x151517],
    // the painted band along the top of every railing
    ...[4.3, 7.15, 10, 12.85].map((y) => ['S', 3.3, KRI, y + 0.86, y + 1.06, 1.37, 1.4, 0x6f8781]), ['S', 3.35, 6.4, 4.4, 5.1, 1.36, 1.39, 0x6b4f38], ['S', 9, 10, 4.7, 5.45, 1.42, 1.5, 0xe9e9e6]],
  cloths: [['S', 0.3, 3.2, 4.25, 0.9, 0.45, 0xd8cdb6], ['S', 3.2, 9, 4.2, 1.5, 0.95, 0x34383c], ['S', 3.4, 6, 9.9, 1.3, 0.8, 0xd9d2c4]],
  sweeps: [{ path: [['S', 0], ['S'], ['E', KRE]], col: 0xd9cfbe, profile: [[0, 15.7], [1.5, 15.75], [1.5, 16], [0, 16.1]] }],
  boards: [['S', 3.6, 8.6, 3.28, 4.12, 0, 'kridera', 0.12, 'cloth'], ['S', 1.12, 3.08, 2.62, 3.28, 0.17, 'vape', 0.35], ['S', 0.2, 0.85, 0.7, 3.5, 0.14, 'plates'], ['S', 7.2, 8.9, 2.38, 2.8, 0.06, 'chimi', 0.1], ['S', 13.5, 15.4, 3.15, 3.65, 0.05, 'letters', 0.05]],
  pictures: {
    kridera: [500, 116, (g, w, h) => { ground(g, w, h, '#34383c'); says(g, 'K R I D E R A', w * 0.42, h * 0.25, w * 0.5, 'didot', 40, '#e4e4e1'), says(g, 'o p t i c s', w * 0.42, h * 0.58, w * 0.42, 'didot', 36, '#e4e4e1'), says(g, 'URBAN OPTICAL STORES', w * 0.42, h * 0.87, w * 0.46, 'didot', 20, '#d4d4d1'), (g.fillStyle = '#d4d4d1'), g.fillRect(w * 0.2, h * 0.75, w * 0.44, 2); }],
    vape: [200, 68, (g, w, h) => { ground(g, w, h, '#101012'), says(g, 'V', 30, 28, 40, 'plain', 42, '#cf2430'), left(g, 'apeGear', 46, 32, 130, 'plain', 32, '#e8e8e8'), (g.fillStyle = '#cf2430'), g.fillRect(8, 52, w - 16, 9); }],
    plates: [60, 250, (g, w, h) => { ground(g, w, h, '#cfd1cf'); for (let k = 0; k < 7; k++) strokes(g, 10, 14 + k * 34, 30, 12, 1, ['#6a6e70', '#b5522d', '#4e5559'][k % 3]); }],
    chimi: plate(170, 42, '#e4e2dd', [['CHIMI', 0.54, 'plain', 24, '#4b4b4d']]), letters: [190, 50, (g, w, h) => { ground(g, w, h, '#dedbd5'), strokes(g, 14, 12, 150, 44, 1, '#a9a7a2'); }],
  },
  glows: [['S', 2, 1.3, 2.4, 2, 2, 2.1], ['S', 12, 1.5, 3.6, 2.4, 2.2, 1.8]],
};

// ---- Βενέτη, the photographer, Marilou and the optician, at the other corner of Παιανίας
const benRing = [[2654.1, -402.3, 1], [2673, -395.3, 1], [2668.3, -378.8, 0], [2656.8, -382.9, 2], [2659.7, -390.2, 2], [2654, -391.9, 0]], BEN = long(benRing, 0), BENE = long(benRing, 1), GREEN = 0x0c4a38, BRICK = 0xa08469, CYAN = 0x1597a8;
const beneti = {
  name: 'papagou beneti', at: AT, seed: 18042, levels: 6, gf: 6.1, fh: 2.95, back: 0, first: 1, paint: 0xc6b69c, slab: [0.35, 0xd3ccbf], ring: benRing, worn: 0.3, flats: { rail: 'bars', iron: 0xd4cec2, cloth: false },
  frames: { N: { wall: 0 }, E: { wall: 1 }, flag: { wall: 0, from: [0.9, 0.2], to: [0.9, 1.7] } },
  storeys: { 0: [[BEN - 1, 'flats', { deep: 1.5 }], [BEN, 'blind']], 1: [[3, 'blind'], [9.5, 'flats'], [BENE, 'flats', { deep: 1.5 }]] },
  plain: [['N', 0, 7.75, -0.8, 6.1, 0, 0xd2cfc8], ['N', 7.75, null, -0.8, 6.1, 0, 0xd8d4cc], ['E', 0, 8, -0.8, 6.1, 0, 0xc6b69c], ['E', 8, null, -0.8, 6.1, 0, 0xd2cfc8]],
  panes: [['N', 0.6, 3.15, 0, 2.7, 0.04, BIG, BAKERY], ['N', 4, 6.6, 0.3, 2.7, 0.04, BIG, CAFE], ['E', BENE - 4, BENE - 0.7, 0.3, 2.7, 0.04, BIG, BAKERY], ['E', BENE - 7.9, BENE - 4.6, 0.3, 2.7, 0.04, BIG, CAFE], ['N', 8.3, 10.9, 0.35, 2.65, 0.05, BIG, SMALL], ['N', 11.95, 14, 0.15, 2.15, 0.05, BIG, CLOTHES], ['N', 11.95, 14, 2.85, 4, 0.05, BIG, OFFICE], ['N', 14.9, 18.3, 0.1, 2.35, 0.04, BIG, SMALL], ['E', 2, 3.6, 0, 2.6, 0.04, DOOR]],
  boxes: [
    ['N', 3.2, 3.9, -0.8, 3, 0, 0.18, BRICK], ['N', 6.75, 7.5, -0.8, 4.9, 0, 0.18, BRICK], ['E', BENE - 4.55, BENE - 4.05, -0.8, 3, 0, 0.18, BRICK], ['N', 0.3, 6.75, 2.72, 3, 0, 0.22, GREEN], ['E', BENE - 8, BENE - 0.3, 2.72, 3, 0, 0.22, GREEN],
    ['N', 7.9, 11.1, 2.7, 3.15, 0, 0.25, 0x9a9c9d], ['N', 11.55, 11.9, -0.8, 5.8, 0, 0.2, 0xe2d9c8], ['N', 14.05, 14.45, -0.8, 5.8, 0, 0.2, 0xe2d9c8], ['N', 11.55, 14.45, 4.1, 5.8, 0, 0.5, 0xe2d9c8], ['N', 14.5, BEN, 2.4, 5.95, 0, 0.6, CYAN], ['N', 18.5, 19.7, -0.8, 2.4, 0, 0.1, 0xe4e4e0],
  ],
  rounds: [['N', 0, 0, 0.42, -0.6, 5.3, GREEN]],
  boards: [['N', 1.9, 6.7, 3.05, 4.7, 0.06, 'beneti', 0.3], ['E', BENE - 6.6, BENE - 1.8, 3.05, 4.7, 0.06, 'beneti', 0.3], ['flag', 0, 1.5, 3, 4.3, 0, 'flag', 0.3], ['N', 7.9, 11.1, 3.2, 3.85, 0.1, 'photo', 0.25], ['N', 11.9, 14.05, 2.2, 2.8, 0.1, 'marilou', 0.2], ['N', 14.5, BEN, 2.4, 5.95, 0.62, 'optika', 0.15], ['N', 18.55, 19.65, 0.2, 2.35, 0.12, 'list'], ['N', 8.6, 10.6, 0.5, 1.9, 0.08, 'frames', 0.2]],
  pictures: {
    beneti: [500, 172, (g, w, h) => { ground(g, w, h, '#d6d4ce'); for (const [d, c] of [[4, '#0a2f24'], [0, '#12714b']]) says(g, 'ΒΕΝΕΤΗ', w * 0.4 + d, h * 0.66 + d, w * 0.66, 'slab', 88, c); g.strokeStyle = '#12714b', g.lineWidth = 9, g.lineCap = 'round', g.beginPath(), g.moveTo(w * 0.12, h * 0.26), g.quadraticCurveTo(w * 0.28, h * 0.02, w * 0.4, h * 0.2), g.quadraticCurveTo(w * 0.55, h * 0.34, w * 0.68, h * 0.12), g.stroke(); (g.fillStyle = '#15241f'), g.beginPath(), g.arc(w * 0.87, h * 0.5, h * 0.38, 0, 7), g.fill(), g.strokeStyle = '#3d6b56', g.lineWidth = 6, g.beginPath(), g.arc(w * 0.87, h * 0.5, h * 0.27, 0, 7), g.stroke(); }],
    flag: plate(150, 130, '#33393a', [['ΒΕΝΕΤΗ', 0.3, 'slab', 30, '#e9e9e4'], ['Café VENETI', 0.74, 'slab', 22, '#e9e9e4']]), photo: plate(330, 68, '#b3202a', [['ΦΩΤΟΓΡΑΦΕΙΟ', 0.54, 'slab', 42, '#f3f0ea']]), marilou: plate(220, 62, '#d8cdba', [['Marilou', 0.54, 'brush', 48, '#8a2f2a']]),
    optika: [560, 355, (g, w, h) => { ground(g, w, h, '#1597a8'); (g.fillStyle = 'rgba(0,50,60,.5)'), g.fillRect(w * 0.18, 0, 3, h), g.fillRect(w * 0.8, 0, 3, h); for (const [t, y, s] of [['ΟΠΤΙΚΑ', 0.42, 54], ['ΓΙΑΤΡΑΣ', 0.61, 66], ['ΦΑΚΟΙ ΕΠΑΦΗΣ', 0.79, 36]]) for (const [d, c] of [[4, '#0b4a54'], [0, '#ddd3c2']]) says(g, t, w * 0.49 + d, h * y + d, w * 0.56, s === 66 ? 'slab' : 'plain', s, c); }],
    list: [80, 150, (g, w, h) => { ground(g, w, h, '#eceeed'), strokes(g, 10, 14, 56, 124, 7, '#2d6db0'); }], frames: [180, 126, (g, w, h) => { ground(g, w, h, '#6d675c'); for (const [x, y, a, b, c] of [[0.08, 0.2, 0.34, 0.46, '#8ba0a8'], [0.5, 0.36, 0.4, 0.5, '#98a07c']]) (g.fillStyle = '#c7a24e'), g.fillRect(w * x, h * y, w * a, h * b), (g.fillStyle = '#eceae2'), g.fillRect(w * x + 6, h * y + 6, w * a - 12, h * b - 12), (g.fillStyle = c), g.fillRect(w * x + 16, h * y + 15, w * a - 32, h * b - 30); }],
  },
  glows: [['N', 3.5, 1.5, 3.4, 2.5, 2.1, 1.3], ['N', 10.5, 1.4, 3, 2.4, 2.1, 1.6], ['N', 16.5, 1.5, 3, 2, 2.2, 2.2]],
};

// ---- The supermarket under the grid of concrete, at the corner of Πολυφήμου
const abRing = [[2636, -408.4, 1], [2654.1, -402.3, 0], [2654, -384.7, 2], [2640.3, -389.1, 2], [2630, -392.3, 1]], ABN = long(abRing, 0), ABW = long(abRing, 4), CEMENT = 0xb7bba6, METAL = 0x55575b, BAYS = [[0.3, 2.7, 2], [3.05, 7.65, 4], [8, 12.7, 4], [13.05, 15.7, 2]], END = 23.05;
const market = {
  name: 'papagou market', at: AT, seed: 18043, levels: 5, gf: 5.2, fh: 2.6, back: 0, first: 9, paint: CEMENT, ring: abRing, worn: 0.35,
  frames: { N: { wall: 0 }, W: { wall: 4 } }, storeys: { 0: [[ABN, 'blind']], 4: [[ABW, 'blind']] },
  plain: [['N', 0, null, -0.8, 5.2, 0, 0x4b4d50], ['W', 0, null, -0.8, 5.2, 0, 0x6d6f70]],
  panes: [['N', 0.6, 11.4, 0.7, 2.55, 0.04, BIG, MARKET, 4], ['N', 11.9, 16.2, 0, 2.55, 0.04, BIG, MARKET, 2], ['N', 16.7, 19, 0.5, 2.55, 0.04, BIG, MARKET], ['N', 19.2, 22.7, 0.5, 2.55, 0.04, BIG, MARKET],
    ...BAYS.flatMap(([a, z, n]) => [['N', a, z, 5.35, 6.4, 0.04, BIG, OFFICE, n, 1], ...[6.75, 9.5, 12.25].map((y) => ['N', a, z, y + 0.95, y + 2.5, 0.04, BIG, OFFICE, n, 1])]), ...[5.35, 8, 10.7].map((y) => ['W', 1.5, ABW - 1, y + 0.7, y + 2.1, 0.04, BIG, OFFICE, 8, 1])],
  boxes: [
    // the shop goes on under the open sky as far as the corner
    ['N', ABN, END, -0.8, 5.2, -13, 0, METAL], ['N', 0, END, 2.6, 5.2, 0, 0.35, METAL],
    ...BAYS.flatMap(([a, z, n]) => Array.from({ length: n - 1 }, (_, k) => { const u = a + ((z - a) * (k + 1)) / n; return ['N', u - 0.05, u + 0.05, 6.7, 14.9, 0, 0.7, CEMENT]; })), ...[0, 2.7, 7.65, 12.7, 15.7].map((u) => ['N', u, u + 0.35, 5.2, 14.9, 0, 0.8, 0xc3c6b3]),
    ...[6.45, 9.25, 12, 14.75].map((y) => ['N', 0.35, 15.7, y, y + 0.28, 0, 0.72, 0xc3c6b3]), ...[6.73, 9.53, 12.28].map((y) => ['N', 0.35, 15.7, y, y + 0.85, 0, 0.12, 0xd9dccd]), ['N', 0.35, 15.7, 5.2, 5.33, 0, 0.12, 0xe7e8e2], ['N', -0.1, ABN + 0.3, 14.95, 15.65, 0, 1.1, 0xc3c6b3],
    ...[8, 10.7, 13.4].map((y) => ['N', 16.1, ABN, y, y + 0.04, 0, 0.02, 0x7f8374]), ['N', 11.8, 16.4, 2.5, 2.6, 0.3, 1.6, 0x5f9aa0], ['N', 3.4, 10.6, 0, 1.05, 1.15, 1.2, 0xa62a25], ['N', 11.4, 11.8, -0.8, 2.6, 0, 0.3, METAL], ['N', 16.25, 16.65, -0.8, 2.6, 0, 0.3, METAL],
  ],
  boards: [['N', 7.35, 9.35, 2.95, 5.15, 0.48, 'ab', 0.9], ['N', 9.6, 16.9, 3, 5.1, 0.38, 'name', 0.4]],
  pictures: {
    ab: [200, 220, (g, w, h) => { ground(g, w, h, '#1d62b0'); g.strokeStyle = '#e8edf2', g.lineWidth = 6, g.strokeRect(9, 9, w - 18, h - 18); says(g, 'A', w / 2, h * 0.29, w * 0.6, 'plain', 104, '#e8edf2'), (g.fillStyle = '#e8edf2'), g.fillRect(w * 0.14, h * 0.5, w * 0.72, h * 0.4), says(g, 'B', w / 2, h * 0.71, w * 0.5, 'plain', 88, '#1d62b0'); }],
    name: [660, 190, (g, w, h) => { ground(g, w, h, '#55575b'); for (const [d, c] of [[5, '#5b1511'], [0, '#e2342a']]) says(g, 'Βασιλόπουλος', w * 0.47 + d, h * 0.35 + d, w * 0.92, 'fat', 104, c); for (const [d, c] of [[3, '#0d2f58'], [0, '#2f86d8']]) says(g, '…και του πουλιού το γάλα!', w * 0.52 + d, h * 0.79 + d, w * 0.86, 'round', 48, c); }],
  },
  glows: [['N', 6, 1.6, 4, 2.4, 2.4, 2.3], ['N', 14, 1.6, 3.6, 2.4, 2.4, 2.3], ['N', 21, 1.6, 3, 2.2, 2.2, 2.1]],
};

// ---- The café with the doughnuts, round the corner of Αμφιτρίτης
const cafRing = [[2796.5, -338.8, 1], [2795.4, -347.4, 1], [2798.3, -350.7, 1], [2811.2, -347.1, 0], [2810.1, -336.7, 2], [2800.9, -339.7, 1]], CAN = long(cafRing, 2), CAC = long(cafRing, 1), CAW = long(cafRing, 0), BROWN = 0x432c23, ORANGE = 0xd8611d, CLOVER = 0x0e7355, SANDY = 0xd9c496;
const bend = (from) => [['N', from], ['N'], ['C'], ['W', 5]];
function granny(g, w, h) {
  ground(g, w, h, '#432c23'), (g.fillStyle = '#e06a22'), g.fillRect(w * 0.06, h * 0.17, w * 0.88, h * 0.83), says(g, 'CAFÉ', w / 2, h * 0.1, w * 0.86, 'fat', 38, '#e06a22');
  (g.fillStyle = '#17120f'), g.beginPath(), g.arc(w / 2, h * 0.58, w * 0.37, 0, 7), g.fill(); g.strokeStyle = '#efe7da', g.lineWidth = 4, g.stroke();
  // a cook with a round cap and a dish before her
  (g.fillStyle = '#efe7da'); for (const [x, y, a, b] of [[0.5, 0.4, 0.13, 0.07], [0.5, 0.5, 0.09, 0.075], [0.5, 0.68, 0.2, 0.12]]) g.beginPath(), g.ellipse(w * x, h * y, w * a, h * b, 0, 0, 7), g.fill();
  (g.fillStyle = '#17120f'), g.fillRect(w * 0.45, h * 0.49, 5, 5), g.fillRect(w * 0.53, h * 0.49, 5, 5), g.beginPath(), g.ellipse(w / 2, h * 0.76, w * 0.2, h * 0.035, 0, 0, 7), g.fill();
  (g.fillStyle = '#efe7da'); for (let k = 0; k < 5; k++) g.beginPath(), g.arc(w * (0.37 + k * 0.065), h * 0.74, 7, 0, 7), g.fill();
}
const cafe = {
  name: 'papagou cafe', at: AT, seed: 22603, levels: 4, gf: 4.1, fh: 2.9, back: 0, first: 9, paint: CLOVER, ring: cafRing, worn: 0.3,
  frames: { N: { wall: 2 }, C: { wall: 1 }, W: { wall: 0 } }, storeys: { 2: [[CAN, 'blind']], 1: [[CAC, 'blind']], 0: [[CAW, 'blind']] },
  plain: [['N', 0, 8.2, -0.8, 4.1, 0, 0x8c7a5c], ['N', 8.2, null, -0.8, 4.1, 0, BROWN], ['C', 0, null, -0.8, 4.1, 0, BROWN], ['W', 0, 5, -0.8, 4.1, 0, BROWN], ['W', 5, null, -0.8, 4.1, 0, SANDY], ...['N', 'C', 'W'].map((f) => [f, 0, null, 4.1, 7, 0.03, SANDY])],
  panes: [['N', 0.5, 3.4, 0.2, 2.6, 0.04, BIG, SMALL], ['N', 4, 7.7, 0.2, 2.6, 0.04, BIG, CAFE], ['N', 8.6, 12.75, 0.05, 2.5, 0.04, BIG, CAFE, 2], ['C', 0.45, CAC - 0.45, 0.05, 2.5, 0.04, BIG, CAFE, 2], ['W', 0.5, 4.6, 0.05, 2.5, 0.04, BIG, CAFE],
    ['N', 10.6, 12.1, 4.5, 6, 0.07, BIG, OFFICE], ['N', 6.6, 8, 4.5, 6, 0.07, BIG, OFFICE], ['N', 1.6, 3, 4.5, 6, 0.07, BIG, OFFICE], ['C', 0.35, CAC - 0.35, 4.2, 5.85, 0.07, BIG, OFFICE, 2], ['W', 1.6, 3.4, 4.5, 6, 0.07, BIG, OFFICE], ['W', 5.6, 7.2, 4.5, 6, 0.07, BIG, OFFICE],
    ...[7, 9.9].flatMap((y) => [['N', 0.8, 3.7, y, y + 2.9, 0.03, WINDOW, 0, 1, 1], ['N', 4.6, 7.5, y, y + 2.9, 0.03, WINDOW, 0, 1, 1], ['N', 9.6, 12.5, y, y + 2.9, 0.03, WINDOW, 0, 1, 1], ['C', 0.7, 3.6, y, y + 2.9, 0.03, WINDOW, 0, 1, 1], ['W', 1, 3.9, y, y + 2.9, 0.03, WINDOW, 0, 1, 1], ['W', 5.2, 8.1, y, y + 2.9, 0.03, WINDOW, 0, 1, 1]])],
  boxes: [['N', 12.85, CAN, -0.8, 2.55, 0, 0.14, ORANGE], ['C', 0, 0.4, -0.8, 2.55, 0, 0.14, ORANGE], ['C', CAC - 0.4, CAC, -0.8, 2.55, 0, 0.14, ORANGE], ['W', 0, 0.4, -0.8, 2.55, 0, 0.14, ORANGE], ['N', 8.1, 8.5, -0.8, 2.55, 0, 0.16, BROWN], ['N', 3.5, 3.9, -0.8, 4.1, 0, 0.14, 0x9a7350], ['N', 0.3, 5.4, 6.9, 7.1, 0, 1.1, 0x2b3a35]],
  rails: [['N', 0.3, 5.4, 7.1, 0.95, 1.08, 'bars', 0x2f8a6a]],
  cloths: [['C', 0.15, CAC - 0.15, 2.62, 1.2, 0.5, 0xd9cbb0, 0.3]],
  sweeps: [
    { path: bend(8.1), col: BROWN, profile: [[0, 2.55], [0.3, 2.55], [0.3, 4.12], [0, 4.2]] },
    { path: bend(6.4), col: 0x26282b, profile: [[0, 6.75], [1.25, 6.95], [1.3, 7.45], [1.1, 7.45], [1.1, 7.2], [0, 7.2]] },
    { path: bend(6.4), col: 0x14604a, profile: [[1.12, 7.45], [1.28, 7.45], [1.22, 8.5], [1.06, 8.5]] },
    { path: bend(0), col: 0x24272a, profile: [[0, 12.7], [1, 12.8], [1, 13.2], [0, 13.5]] },
  ],
  boards: [['C', CAC / 2 - 1.05, CAC / 2 + 1.05, 2.35, 4.45, 0.46, 'granny', 0.3], ['N', 10.2, 13.1, 2.7, 3.3, 0.33, 'sweets', 0.15], ['C', CAC / 2 + 1.1, CAC, 2.75, 3.25, 0.33, 'hers', 0.15], ['C', 0, CAC, 5.9, 6.72, 0.3, 'travel', 0.25], ['N', 9.9, 12.4, 6.05, 6.75, 0.1, 'tickets'], ['N', 7.4, 13.6, 7.5, 8.45, 1.32, 'zografou'], ['C', -0.3, CAC + 0.3, 7.5, 8.45, 1.32, 'club'],
    ['N', 8.9, 10, 0.6, 2.3, 0.07, 'menu', 0.1], ['N', 4.2, 5.9, 0.5, 2.4, 0.07, 'menu', 0.1], ['N', 4.3, 6, 3, 3.6, 0.05, 'red', 0.2], ['C', 1.2, 2.5, 4.3, 5.6, 0.1, 'film']],
  pictures: {
    granny: [200, 200, granny], sweets: plate(280, 58, '#432c23', [['Λουκουμάδες', 0.52, 'comic', 38, '#e06a22']]), hers: plate(110, 50, '#432c23', [['της Γιαγιάς', 0.52, 'comic', 28, '#e06a22']]),
    travel: [430, 80, (g, w, h) => { ground(g, w, h, '#2566b4'); for (const [d, c] of [[3, '#123a6d'], [0, '#e8602c']]) says(g, 'Troodos', w * 0.44 + d, h * 0.46 + d, w * 0.66, 'slab', 66, c); says(g, 'travel', w * 0.85, h * 0.74, 90, 'brush', 30, '#e9eef4'); }],
    tickets: plate(250, 70, '#e6e4dc', [['ΕΙΣΙΤΗΡΙΑ', 0.27, 'plain', 27, '#2a4f96'], ['ΑΕΡΟΠΟΡΙΚΑ - ΠΛΟΙΩΝ - ΟΣΕ', 0.68, 'plain', 19, '#b8352c']]), zografou: plate(560, 86, '#14604a', [['ZOGRAFOU', 0.54, 'slab', 76, '#e9e9e2']]),
    club: [450, 86, (g, w, h) => { ground(g, w, h, '#14604a'); g.fillStyle = '#e9e9e2'; for (const [x, y] of [[-13, 4], [13, 4], [0, -14]]) g.beginPath(), g.arc(62 + x, h * 0.46 + y, 14, 0, 7), g.fill(); g.fillRect(59, h * 0.5, 6, 30), says(g, 'FAN CLUB', w * 0.6, h * 0.54, w * 0.68, 'slab', 68, '#e9e9e2'); }],
    menu: [100, 130, (g, w, h) => { ground(g, w, h, '#d9d2c4'); for (let k = 0; k < 4; k++) (g.fillStyle = ['#8a4a24', '#b98842', '#6f3a22', '#c9a15c'][k]), g.beginPath(), g.ellipse(w * 0.5, h * (0.16 + 0.23 * k), w * 0.33, h * 0.08, 0, 0, 7), g.fill(); }],
    red: [170, 60, (g, w, h) => { ground(g, w, h, '#a62424'), strokes(g, 16, 14, 130, 40, 2, '#eadfce'); }], film: [130, 130, (g, w, h) => { ground(g, w, h, '#a9b4b6'), strokes(g, 12, 14, 100, 100, 7, '#eef1f1'); }],
  },
  glows: [['N', 11, 1.4, 3, 2.6, 2, 1.1], ['C', 2.2, 1.6, 3, 2.6, 2, 1.1]],
};

// ---- Σιμιτζής and Φλέιβορ under the pink frame
const pinkRing = [[2821.2, -344.8, 1], [2831.7, -340.9, 0], [2828.6, -332.2, 2], [2826.1, -330.7, 2], [2820.9, -330.6, 2], [2816.5, -332.2, 0]], PIL = long(pinkRing, 0), PINK = 0xb4527c, EBONY = 0x1d1c1c, CREAM = 0xd6cbb8;
const pink = {
  name: 'papagou pink', at: AT, seed: 22601, levels: 3, gf: 10.4, fh: 3.1, back: 0, first: 1, paint: 0xb8616b, slab: [0.45, 0xd6d2ca], ring: pinkRing, flats: { rail: 'bars', iron: 0xe3dfd6, cloth: false },
  frames: { N: { wall: 0 }, flag: { wall: 0, from: [0.6, 0.3], to: [0.6, 2.1] } }, storeys: { 0: [[PIL, 'flats', { deep: 1.4 }]] },
  plain: [['N', 0, 6.95, -0.8, 6.3, 0, 0x2b2726], ['N', 6.95, null, -0.8, 6.3, 0, 0x54453a], ['N', 0, null, 6.3, 10.4, 0, PINK]],
  panes: [['N', 0.6, 2.1, 0, 2.6, 0.05, DOOR], ['N', 2.7, 6.2, 0.6, 2.55, 0.05, BIG, SMALL], ['N', 0.6, 3.7, 4.1, 5.6, 0.05, BIG, OFFICE, 2], ['N', 4.6, 6.2, 4.1, 5.6, 0.05, BIG, OFFICE], ['N', 7.7, 10.7, 0.35, 2.7, 0.05, BIG, BAKERY], ['N', 0.8, 10.5, 6.95, 9.9, 0.05, BIG, OFFICE, 5]],
  boxes: [
    ['N', 0.1, 0.35, -0.8, 6, 0, 0.3, CREAM], ['N', 6.5, 6.75, -0.8, 6, 0, 0.3, CREAM], ['N', 0.35, 6.5, 5.78, 6, 0, 0.3, CREAM], ['N', 0.35, 0.55, -0.8, 5.78, 0, 0.25, EBONY], ['N', 6.3, 6.5, -0.8, 5.78, 0, 0.25, EBONY], ['N', 2.15, 2.6, -0.8, 2.75, 0, 0.2, EBONY],
    ['N', 3.75, 4.5, 4.05, 6.15, 0, 0.6, 0xcfcac2], ['N', 0.35, 6.5, 2.8, 4, 0, 0.45, EBONY], ['N', 2.7, 6.2, 2.5, 2.8, 0, 0.3, 0xcac6bd],
    ['N', 7.15, 7.5, -0.8, 5.7, 0, 0.25, CREAM], ['N', 10.85, 11.2, -0.8, 5.7, 0, 0.25, CREAM], ['N', 7.5, 10.85, 5.4, 5.7, 0, 0.25, CREAM], ['N', 7.5, 7.7, -0.8, 5.4, 0, 0.18, 0x3f2a20], ['N', 10.65, 10.85, -0.8, 5.4, 0, 0.18, 0x3f2a20],
    ['N', 0, PIL, 6.3, 6.9, 0, 0.85, PINK], ['N', 0, PIL, 9.95, 10.38, 0, 0.85, PINK], ['N', 0, 0.75, 6.9, 9.95, 0, 0.85, PINK], ['N', PIL - 0.75, PIL, 6.9, 9.95, 0, 0.85, PINK],
    ['flag', 0, 1.8, 6.1, 7.1, -0.22, -0.03, EBONY],
  ],
  boards: [['N', 0.35, 6.5, 2.8, 4, 0.47, 'simitzis', 0.3], ['N', 7.05, 11.25, 2.85, 3.75, 0.32, 'flavor', 0.3], ['N', 7.7, 10.65, 3.95, 5.35, 0.06, 'swirl', 0.12], ['N', 0.8, 7.2, 6.95, 9.9, 0.08, 'curves', 0.1], ['N', 7.25, 10.5, 6.95, 9.9, 0.08, 'training', 0.1], ['N', 0.6, PIL - 0.3, 10.55, 11.45, 1.46, 'dance'], ['N', 3.9, 4.35, 4.1, 6, 0.62, 'girl'], ['flag', 0, 1.8, 6.1, 7.1, 0, 'flag', 0.2], ['N', 7.75, 10.65, 0.4, 2.65, 0.08, 'cakes', 0.4]],
  pictures: {
    simitzis: [560, 110, (g, w, h) => { ground(g, w, h, '#1d1c1c'); for (const [d, c] of [[3, '#4a3d2c'], [0, '#c9b48c']]) says(g, 'ΣΙΜΙΤΖΗΣ', w * 0.6 + d, h * 0.4 + d, w * 0.52, 'didot', 58, c); says(g, 'ΚΟΣΜΗΜΑ', w * 0.6, h * 0.82, w * 0.3, 'didot', 24, '#c9b48c'), (g.fillStyle = '#f3efe6'), g.beginPath(), g.moveTo(w * 0.72, 3), g.lineTo(w * 0.74, 11), g.lineTo(w * 0.72, 19), g.lineTo(w * 0.7, 11), g.fill(); }],
    flavor: [440, 94, (g, w, h) => { ground(g, w, h, '#d9d0bf'); (g.fillStyle = '#3a2a24'), g.beginPath(), g.moveTo(26, 8), g.lineTo(w - 26, 8), g.quadraticCurveTo(w - 26, 26, w - 8, 30), g.lineTo(w - 8, h - 30), g.quadraticCurveTo(w - 26, h - 26, w - 26, h - 8), g.lineTo(26, h - 8), g.quadraticCurveTo(26, h - 26, 8, h - 30), g.lineTo(8, 30), g.quadraticCurveTo(26, 26, 26, 8), g.fill(), says(g, 'ΦΛΕΪΒΟΡ', w / 2, h * 0.53, w * 0.76, 'slab', 58, '#f1ebdf'); }],
    swirl: [300, 142, (g, w, h) => { ground(g, w, h, '#5a2c1c'); g.lineWidth = 9; for (let k = 0; k < 6; k++) (g.strokeStyle = k % 2 ? '#8a4c30' : '#3b1a10'), g.beginPath(), g.arc(w * 0.76, h * 0.52, 8 + k * 11, 0.4 * k, 4.6 + 0.4 * k), g.stroke(); g.strokeStyle = g.fillStyle = '#d3a23c', g.lineWidth = 4; for (const x of [50, 92]) g.beginPath(), g.arc(x, h * 0.68, 13, 0, 7), g.stroke(); g.fillRect(42, h * 0.34, 54, 24), g.beginPath(), g.ellipse(136, h * 0.5, 20, 9, 0, 0, 7), g.fill(), g.fillRect(122, h * 0.52, 4, 26), g.fillRect(146, h * 0.52, 4, 26), g.beginPath(), g.moveTo(148, h * 0.5), g.lineTo(160, h * 0.24), g.lineTo(166, h * 0.34), g.fill(); (g.fillStyle = '#2a140c'), g.fillRect(w / 2 - 3, 0, 6, h); }],
    curves: [400, 184, (g, w, h) => { ground(g, w, h, '#cfd0cb'), says(g, 'Curves', w * 0.46, h * 0.5, w * 0.66, 'brush', 118, '#42527c'), strokes(g, w * 0.14, h * 0.82, w * 0.62, 18, 1, '#6a7490'), (g.fillStyle = '#2b2628'); for (const x of [0, 0.32, 0.6, 1]) g.fillRect(w * x - 3, 0, 6, h); g.fillRect(w * 0.6, 0, 34, h); }],
    training: [200, 184, (g, w, h) => { ground(g, w, h, '#8aa3b8'); const r = dice(5); for (let k = 0; k < 26; k++) (g.fillStyle = ['#5c7790', '#b9c9d6', '#41586f', '#d9e0e6'][k % 4]), g.beginPath(), g.ellipse(w * r(), h * (0.3 + 0.6 * r()), 8 + 22 * r(), 5 + 12 * r(), 3 * r(), 0, 7), g.fill(); (g.fillStyle = '#2b2628'), g.fillRect(w / 2 - 3, 0, 6, h); }],
    dance: [640, 54, (g, w, h) => { ground(g, w, h, '#1d1e22'), (g.fillStyle = '#b9803e'), g.beginPath(), g.arc(34, h / 2, 19, 0, 7), g.fill(), says(g, 'DANCE WORLD', w * 0.29, h * 0.54, 260, 'plain', 38, '#e6e6e6'), says(g, 'LATIN · ΕΥΡΩΠΑΪΚΟΙ', w * 0.66, h * 0.3, 170, 'plain', 16, '#d6d6d6'), says(g, 'ΣΥΓΧΡΟΝΟ · ORIENTAL', w * 0.66, h * 0.7, 170, 'plain', 16, '#d6d6d6'), says(g, 'ΣΧΟΛΗ ΧΟΡΟΥ', w * 0.89, h * 0.52, 120, 'plain', 19, '#c98d45'); }],
    girl: [46, 190, (g, w, h) => { ground(g, w, h, '#cdc6c0'), (g.fillStyle = '#8b5a68'), g.beginPath(), g.ellipse(w / 2, h * 0.4, 13, 60, 0.1, 0, 7), g.fill(), strokes(g, 12, h * 0.82, 20, 20, 2, '#4a3d44'); }],
    flag: plate(180, 100, '#1d1c1c', [['ΣΙΜΙΤΖΗΣ', 0.4, 'didot', 36, '#cfc3ab'], ['ΚΟΣΜΗΜΑ', 0.74, 'didot', 18, '#cfc3ab']]),
    cakes: [260, 200, (g, w, h) => { ground(g, w, h, '#2a1710'); const r = dice(9); for (let y = 0.3; y < 1; y += 0.2) { (g.fillStyle = '#8f7a5a'), g.fillRect(w * 0.06, h * y, w * 0.88, 4); for (let x = w * 0.08; x < w * 0.88; x += 22 + 10 * r()) (g.fillStyle = ['#f0e4cc', '#b8763a', '#6b3420', '#d9b45e', '#a8383a'][Math.floor(5 * r())]), g.fillRect(x, h * y - 14 - 8 * r(), 16, 14 + 8 * r()); } }],
  },
  street: [['clear', 'N', 5, 2.5, 3.5, 'tree'], ['clear', 'N', 9, 2.5, 3.5, 'tree']],
  glows: [['N', 4.4, 1.4, 2.8, 2.6, 2.3, 1.6], ['N', 9.2, 1.4, 2.8, 2.6, 2.1, 1.3]],
};

// ---- Vodafone and iCrack under the stepped concrete, at the corner of Παναγούλη
const vodRing = [[2908.3, -350, 2], [2910.2, -351.7, 2], [2909.3, -352.8, 2], [2916.8, -358.4, 0], [2924.3, -349.2, 1], [2908.3, -335.6, 1], [2892.9, -341.3, 2], [2897, -354.4, 2]], VOS = long(vodRing, 5), VOE = long(vodRing, 4), RAW = 0xcfca9f, SOOT = 0x4d5154, RED = 0xd8281f;
const drop = (g, x, y, r, back, col) => { (g.fillStyle = col), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill(), (g.fillStyle = back), g.beginPath(), g.arc(x + r * 0.06, y + r * 0.12, r * 0.52, 0, 7), g.fill(), g.beginPath(), g.moveTo(x - r * 0.42, y), g.quadraticCurveTo(x - r * 0.3, y - r * 0.7, x + r * 0.42, y - r * 0.84), g.quadraticCurveTo(x + r * 0.05, y - r * 0.55, x + r * 0.2, y - r * 0.2), g.fill(); };
const shirt = (back, small, w) => [w, 100, (g, W, h) => {
  ground(g, W, h, '#e6e4df'), (g.fillStyle = back), g.fillRect(4, 4, W - 8, h - 8), g.strokeStyle = g.fillStyle = '#ecd9c9', g.lineWidth = 5, g.lineJoin = 'round', g.strokeRect(26, 24, 84, 54);
  g.beginPath(), g.arc(56, 44, 4, 0, 7), g.fill(), g.beginPath(), g.arc(82, 44, 4, 0, 7), g.fill(), g.beginPath(), g.arc(69, 50, 15, 0.3, 2.84), g.stroke(), says(g, small, W * 0.66, 27, W * 0.52, 'round', 22, '#ecd9c9'), says(g, 'πουκαμισάς', W * 0.66, 63, W * 0.58, 'round', 46, '#ecd9c9');
}];
const phone = (g, x, y, s) => { (g.fillStyle = '#e9edf2'), g.fillRect(x - s * 0.32, y - s * 0.5, s * 0.64, s), (g.fillStyle = '#2b78d0'), g.fillRect(x - s * 0.26, y - s * 0.42, s * 0.52, s * 0.84), g.strokeStyle = '#ffffff', g.lineWidth = s * 0.07, g.beginPath(), g.moveTo(x + s * 0.12, y - s * 0.34), g.lineTo(x - s * 0.1, y - s * 0.04), g.lineTo(x + s * 0.1, y + s * 0.04), g.lineTo(x - s * 0.1, y + s * 0.34), g.stroke(); };
const icrack = [340, 110, (g, w, h) => { ground(g, w, h, '#17191d'), phone(g, 40, h * 0.42, 56), says(g, 'iCrack', w * 0.6, h * 0.4, w * 0.66, 'round', 70, '#eef0f2'), says(g, 'repair · accessories · gadgets', w * 0.55, h * 0.83, w * 0.8, 'round', 19, '#c9cdd1'); }];
const STEPS = [5.2, 8.1, 11, 13.9, 16.8];
const vodafone = {
  name: 'papagou vodafone', at: AT, seed: 4259, levels: 6, gf: 5.2, fh: 2.9, back: 0, first: 1, paint: 0xc4bb9a, slab: [0.4, RAW], ring: vodRing, worn: 0.35, flats: { rail: 'wall', iron: RAW, cloth: false },
  frames: { S: { wall: 5 }, E: { wall: 4 } }, storeys: { 5: [[VOS, 'flats', { deep: 1.7 }]], 4: [[VOE, 'flats', { deep: 1.7 }]] },
  plain: [['S', 0, 13.4, -0.8, 5.2, 0, SOOT], ['S', 13.4, null, -0.8, 5.2, 0, 0x17191d], ['E', 0, 9, -0.8, 5.2, 0, 0x17191d], ['E', 9, null, -0.8, 5.2, 0, 0x2b2926]],
  panes: [['S', 0.5, 3, 0.1, 2.9, 0.04, BIG, SMALL], ['S', 3.6, 6.3, 0.1, 2.9, 0.04, BIG, SMALL], ['S', 6.8, 9.3, 0.1, 2.9, 0.04, BIG, SMALL], ['S', 10.3, 12.8, 0.1, 2.9, 0.04, BIG, CLOTHES], ['S', 13.7, 16.1, 0.1, 2.8, 0.04, BIG, SMALL], ['E', 11.6, 13.4, 0, 2.6, 0.04, DOOR]],
  boxes: [
    ['S', 0, 9.8, 3.3, 4.6, 0, 0.35, RED], ['S', 9.75, 10.2, -0.8, 5.1, 0, 0.3, 0x6d7174], ['S', 12.95, 13.4, -0.8, 5.1, 0, 0.3, 0x6d7174], ['S', 13.4, VOS, 2.9, 4.6, 0, 0.25, 0x17191d], ['E', 0, 4.9, 2.9, 4.6, 0, 0.25, 0x17191d],
    // the beams that carry the balconies and stand up through their parapets
    ...STEPS.flatMap((y) => [...[0.4, 4.4, 8.4, 12.4].map((u) => ['S', u, u + 0.4, y - 0.4, y + 1.02, 0.02, 1.84, 0xd8d3ab]), ...[4.2, 8.4, 12.6, 16.8].map((u) => ['E', u, u + 0.4, y - 0.4, y + 1.02, 0.02, 1.84, 0xd8d3ab])]),
    ...[9, 13.8, 17.4, 20.4].map((u) => ['E', u, u + 0.5, -0.8, 5, 0, 0.35, 0x8a8674]),
    ...[['S', 5.6, 9.4], ['S', 11.8, 16.3], ['E', 0.2, 4]].map(([f, a, z]) => [f, a, z, 5.15, 6.4, 1.86, 1.98, 0xe6e4df]), ['E', 1, 4.1, 8.05, 9.1, 1.86, 1.98, 0xe6e4df], ['S', 13.6, 16.3, 8.05, 9.1, 1.86, 1.98, 0xe6e4df],
  ],
  cloths: [['S', 0, 9.8, 3.35, 1.5, 1.05, 0xd9583c, 0.36], ['S', 10.2, 13, 3.15, 0.7, 0.35, 0x8f8d86], ['E', 10.5, 20.6, 13.5, 1.5, 0.95, 0xd89a26], ['E', 14, 20.6, 16.4, 1.5, 0.95, 0xd9a748], ['E', 14, 20.6, 10.7, 1.5, 0.95, 0xc9964a], ['S', 0.4, 9.8, 13.6, 1.5, 0.7, 0xa88a63]],
  boards: [['S', 0, 9.8, 3.35, 4.58, 0.37, 'long', 0.6], ...[0.5, 3.75, 7].map((u) => ['S', u, u + 2.3, 2.35, 3.3, 0, 'cloth', 0.15, 'cloth']), ['S', 13.4, 16.4, 3.35, 4.4, 0.27, 'icrack', 0.6], ['E', 0.15, 4.75, 3.05, 4.55, 0.27, 'icrack', 0.6], ['S', 10.5, 12.8, 3.6, 4.1, 0.05, 'green', 0.2],
    ['S', 5.6, 9.4, 5.15, 6.4, 2, 'primary', 0.2], ['S', 11.8, 16.3, 5.15, 6.4, 2, 'lessons', 0.2], ['E', 0.2, 4, 5.15, 6.4, 2, 'lessons', 0.2], ['E', 1, 4.1, 8.05, 9.1, 2, 'primary', 0.2], ['S', 13.6, 16.3, 8.05, 9.1, 2, 'teal', 0.2], ['E', 0.3, 4.3, 0.3, 2.85, 0.05, 'repair', 0.4], ['E', 4.8, 8.6, 0.6, 2.8, 0.05, 'hands', 0.2]],
  pictures: {
    long: [660, 84, (g, w, h) => { ground(g, w, h, '#d8281f'), drop(g, w * 0.35, h * 0.5, 31, '#d8281f', '#f1ece8'), says(g, 'vodafone', w * 0.55, h * 0.53, w * 0.3, 'round', 52, '#f1ece8'); }],
    cloth: [230, 128, (g, w, h) => { ground(g, w, h, '#d9583c'), drop(g, w / 2, h * 0.34, 34, '#d9583c', '#ecd8c6'), says(g, 'vodafone', w / 2, h * 0.82, w * 0.8, 'round', 34, '#ecd8c6'); }],
    icrack, green: plate(220, 48, '#11573a', [['BENETTON', 0.54, 'plain', 24, '#c9d6cc']]), primary: shirt('#7a2334', 'μαθήματα δημοτικού', 360), lessons: shirt('#d23a2f', 'φροντιστήρια', 380), teal: shirt('#1d7f86', 'πρότυπο', 300),
    repair: [360, 230, (g, w, h) => { ground(g, w, h, '#e6eaee'), (g.fillStyle = '#17191d'), g.fillRect(0, 0, w, 22), strokes(g, 24, 44, 180, 26, 1, '#24272b'), strokes(g, 24, 96, 150, 110, 5, '#2b78d0'); for (const x of [235, 285, 330]) phone(g, x, 140, 80); }],
    hands: [300, 174, (g, w, h) => { ground(g, w, h, '#4a5560'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#8fa3b2'), f.addColorStop(1, '#2b3138'), (g.fillStyle = f), g.fillRect(0, 0, w, h); (g.fillStyle = '#14161a'), g.save(), g.translate(w * 0.55, h * 0.55), g.rotate(-0.4), g.fillRect(-70, -28, 140, 56), (g.fillStyle = '#5f86a8'), g.fillRect(-60, -21, 120, 42), g.restore(); }],
  },
  glows: [['S', 5, 1.6, 4, 2.8, 1.6, 1.4], ['S', 11.6, 1.5, 2.6, 2.2, 2.2, 2], ['E', 2, 1.6, 3.4, 2, 2.2, 2.5]],
};

// ---- The coffee shop, Joy and Pink Woman across Παναγούλη
const joyRing = [[2943.3, -340.8, 2], [2939.9, -337.8, 2], [2951.5, -334, 0], [2947.1, -321.9, 1], [2925.2, -329.2, 1], [2922.7, -336.4, 1], [2936.4, -347.9, 2]], JOS = long(joyRing, 3), JOW = long(joyRing, 4), JOB = long(joyRing, 5);
const joy = {
  name: 'papagou joy', at: AT, seed: 4253, levels: 5, gf: 4.2, fh: 3, back: 0, first: 1, paint: 0xf0e2bd, slab: [0.35, 0xdad5cb], ring: joyRing, worn: 0.15, flats: { rail: 'glass', iron: 0xc3cfc9, cloth: false },
  frames: { S: { wall: 3 }, W: { wall: 4 }, B: { wall: 5 } }, storeys: { 3: [[JOS, 'flats', { deep: 1.5 }]], 4: [[JOW, 'flats', { deep: 1.5 }]], 5: [[JOB, 'flats', { deep: 1.5 }]] },
  plain: [['S', 0, 6.3, -0.8, 4.2, 0, 0xcfc6b8], ['S', 6.3, 9.7, -0.8, 4.2, 0, 0x18191b], ['S', 9.7, 16.4, -0.8, 4.2, 0, 0xc9bfae], ['S', 16.4, null, -0.8, 4.2, 0, 0xe6e4e0], ['W', 0, null, -0.8, 4.2, 0, 0xcfc6b8], ['B', 0, null, -0.8, 4.2, 0, 0xc9bfae]],
  panes: [['S', 1, 5.8, 0.1, 2.75, 0.04, BIG, CAFE, 2], ['S', 6.6, 9.5, 0.05, 2.7, 0.04, BIG, CLOTHES], ['S', 10.1, 13, 0.15, 2.85, 0.04, BIG, SMALL], ['S', 14.1, 15.8, 0, 2.5, 0.04, DOOR], ['S', 17, 19.4, 0.3, 2.35, 0.04, BIG, CLOTHES], ['S', 20.2, 22.7, 0.3, 2.35, 0.04, BIG, CLOTHES], ['W', 1, JOW - 0.7, 0.1, 2.75, 0.04, BIG, CAFE, 2], ['B', JOB - 6, JOB - 1, 0.3, 2.75, 0.04, BIG, CAFE, 2]],
  boxes: [['S', 0, 0.75, -0.8, 4.1, 0, 0.1, 0xe2dfd8], ['W', JOW - 0.55, JOW, -0.8, 4.1, 0, 0.1, 0xe2dfd8], ['S', 13.4, 14, -0.8, 4.1, 0, 0.1, 0xdcd4c6], ['S', 15.9, 16.4, -0.8, 4.1, 0, 0.1, 0xdcd4c6], ['S', 1.2, 2.5, 3.45, 4.5, 1.52, 1.62, 0xb9b3aa]],
  cloths: [['S', 0.2, 5.4, 4.05, 1.3, 0.4, 0xb98a4e], ['W', 0.6, JOW - 0.3, 4.05, 1.3, 0.4, 0xb98a4e], ['S', 5.5, 9.4, 4.05, 1.4, 0.75, 0xcdb99c], ['S', 9.5, 13.4, 4.1, 1.5, 1.1, 0xe9e7e2],
    ['S', 0.3, 6.5, 15.9, 1.5, 0.7, 0x2d8f83], ['S', 6.6, 13, 15.9, 1.5, 0.7, 0xcfc08d], ['S', 13.1, 22, 15.9, 1.5, 0.7, 0x86b795], ['W', 0.3, JOW - 0.2, 15.9, 1.5, 0.9, 0x3f5f5e]],
  sweeps: [{ path: [['B', 0], ['B'], ['W'], ['S', JOS]], col: 0xdad5cb, profile: [[0, 16.2], [1.5, 16.25], [1.5, 16.55], [0, 16.6]] }],
  rails: [['S', 0, JOS, 16.55, 0.95, 1.35, 'ornate', 0xe2e2dc], ['W', 0, JOW, 16.55, 0.95, 1.35, 'ornate', 0xe2e2dc]],
  boards: [['S', 1.1, 2.6, 3.1, 4.6, 1.64, 'mikel', 0.4], ['W', 2.4, 3.9, 3.1, 4.6, 1.64, 'mikel', 0.4], ['S', 6.4, 9.6, 2.75, 3.25, 0.05, 'market', 0.15], ['S', 9.6, 13.3, 3.1, 4.05, 0, 'joy', 0.1, 'cloth'], ['S', 17.9, 22, 2.55, 3.35, 0.05, 'woman', 0.3], ['S', 19.8, 21.6, 4.35, 5.05, 1.56, 'surgeon']],
  pictures: {
    mikel: [170, 170, (g, w, h) => { ground(g, w, h, '#4a4038'); (g.fillStyle = '#c4202e'), g.beginPath(), g.arc(w / 2, h * 0.44, w * 0.43, 0, 7), g.fill(), (g.fillStyle = '#eeeae4'), g.beginPath(), g.arc(w / 2, h * 0.44, w * 0.28, 0, 7), g.fill(); g.strokeStyle = '#eeeae4', g.lineWidth = 6, g.setLineDash([4, 6]), g.beginPath(), g.arc(w / 2, h * 0.44, w * 0.355, 0, 7), g.stroke(), g.setLineDash([]); (g.fillStyle = '#3a3533'), g.beginPath(), g.ellipse(w / 2, h * 0.36, 24, 9, 0, Math.PI, 0), g.fill(), g.beginPath(), g.ellipse(w / 2, h * 0.53, 19, 13, 0, 0, Math.PI), g.fill(), g.fillRect(w * 0.41, h * 0.41, 8, 5), g.fillRect(w * 0.54, h * 0.41, 8, 5); for (const [d, c] of [[3, '#6a4a22'], [0, '#efd9a4']]) says(g, 'mikel', w / 2 + d, h * 0.85 + d, w * 0.9, 'brush', 50, c); }],
    market: plate(320, 50, '#18191b', [['MARKET', 0.54, 'tech', 34, '#cfd0d0']]), joy: [370, 146, (g, w, h) => { ground(g, w, h, '#e9e7e2'), says(g, 'JOY', w / 2, h * 0.38, 200, 'plain', 66, '#2a2a2c'), says(g, 'Accessories', w * 0.56, h * 0.78, 150, 'thin', 24, '#5a5a5c'); }], woman: plate(410, 80, '#e6e4e0', [['pink woman', 0.52, 'slab', 58, '#c02c4c']]), surgeon: [180, 70, (g, w, h) => { ground(g, w, h, '#e9ebea'), (g.fillStyle = '#2ba39a'), g.fillRect(0, h * 0.52, w, h * 0.3), says(g, 'ΟΡΘΟΠΑΙΔΙΚΟΣ', w / 2, h * 0.28, w * 0.9, 'plain', 19, '#33383a'), says(g, 'ΧΕΙΡΟΥΡΓΟΣ', w / 2, h * 0.68, w * 0.8, 'plain', 16, '#e9ebea'); }],
  },
  // the orange tree stands by the entrance, not before Joy
  street: [['clear', 'S', 9, 2.5, 3.5, 'tree'], ['clear', 'S', 13, 2.5, 3.5, 'tree'], ['orange', 'S', 16.6, 2.6, 0.8]],
  glows: [['S', 3.4, 1.6, 3.2, 2.6, 2.1, 1.3], ['S', 10, 1.6, 3.2, 2.2, 2.2, 2], ['S', 19.8, 1.5, 3, 2.7, 2, 2.1]],
};

// ---- The petrol station at Αγίας Λαύρας: the map draws the edge of its canopy, the walls stand a metre and a half behind it
const bpRing = [[2457.6, -504.8, 2], [2453, -503.1, 2], [2457.9, -501.1, 0], [2454.7, -493.5, 1], [2438.2, -501, 1], [2437.6, -506.5, 1], [2446.4, -512.3, 1], [2455, -513.9, 2]], BPS = long(bpRing, 3), BPW = long(bpRing, 4), BPB = long(bpRing, 5), LEAF = 0x0a6b43, SUN = 0xf4d793, MILK = 0xe9e6de, IN = -3.5;
function helios(g, x, y, r) {
  for (const [q, n, col, turn] of [[1, 18, '#0d7a3e', 0], [0.82, 18, '#6fb32c', 0.17], [0.62, 18, '#f3dc2a', 0], [0.4, 18, '#fdfbe6', 0.17]]) { (g.fillStyle = col), g.beginPath(); for (let k = 0; k <= n * 2; k++) { const a = turn + (Math.PI * k) / n, t = r * q * (k % 2 ? 1 : 0.8); g[k ? 'lineTo' : 'moveTo'](x + t * Math.cos(a), y + t * Math.sin(a)); } g.fill(); }
}
const ultimate = [160, 200, (g, w, h) => { ground(g, w, h, '#0e6b41'), (g.fillStyle = '#d9d12c'), g.beginPath(), g.arc(w * 0.62, h * 0.95, w * 0.66, 0, 7), g.fill(), says(g, 'ultimate', w * 0.58, h * 0.62, w * 0.7, 'round', 26, '#14643f'); }];
const petrol = {
  name: 'papagou petrol', at: AT, seed: 12981, levels: 5, gf: 5, fh: 2.85, back: 0, first: 1, paint: SUN, slab: [0.25, MILK], ring: bpRing, worn: 0.15, flats: { rail: 'bars', iron: 0xe4e1da, cloth: false },
  frames: { S: { wall: 3 }, W: { wall: 4 }, B: { wall: 5 }, shop: { wall: 3, from: [IN * -0.7, IN], to: [BPS, IN] }, side: { wall: 3, from: [BPS, IN], to: [BPS, 0] }, flag: { wall: 3, from: [BPS - 0.15, 0.2], to: [BPS - 0.15, 1.4] } },
  storeys: { 3: [[5.4, 'flats', { deep: 1.4, tint: 0xece3cf }], [7.7, 'blind'], [13.9, 'flats', { deep: 1.4 }], [BPS, 'blind']], 4: [[BPW, 'flats', { deep: 1.3, tint: 0xece3cf }]], 5: [[4, 'blind'], [BPB, 'flats']] },
  plain: [['W', 0, 2, -0.8, 5, 0, MILK], ['B', 0, null, -0.8, 5, 0, MILK], ['shop', 0, null, -0.8, 5, 0, 0xdcdad2], ['side', 0, null, -0.8, 5, 0, 0xcfc8ba]],
  panes: [['shop', 1, 3.6, 0.1, 3, 0.05, BIG, SMALL], ['shop', 5.4, 7.6, 0.1, 3, 0.05, BIG, SMALL], ['S', 5.5, 7.6, 7.85, 10.7, 0.03, WINDOW, 0, 1, 1], ...[7.85, 10.7, 13.55].map((y) => ['S', 14.6, 17.4, y, y + 2.85, 0.03, WINDOW, 0, 1, 1]), ...[10.7, 13.55].map((y) => ['S', 5.5, 7.6, y, y + 2.85, 0.03, WINDOW, 0, 1, 1])],
  boxes: [
    ...[[0, 0.35], [2.1, 2.75], [12.1, 12.75], [BPS - 0.4, BPS]].map(([a, z]) => ['S', a, z, -0.8, 5, -0.5, 0.02, 0xefece5]), ['S', 0.3, BPS, 4.05, 4.4, -0.1, 0.12, LEAF], ['W', 0.2, BPW, 4.05, 4.4, -0.1, 0.12, LEAF], ['shop', 0, 10.2, 3.05, 3.9, 0, 0.3, LEAF],
    // the pumps on their island
    ['S', 0.9, 4.4, -0.3, 0.14, 0.1, 1.2, 0xbdb9b0], ...[1.2, 3.3].flatMap((u) => [['S', u, u + 0.65, 0.14, 0.7, 0.35, 0.9, LEAF], ['S', u, u + 0.65, 0.7, 1.55, 0.35, 0.9, 0xe9ece9], ['S', u, u + 0.65, 1.55, 1.85, 0.35, 0.9, LEAF], ['S', u + 0.12, u + 0.53, 1.05, 1.4, 0.9, 0.92, 0x20262a]]),
    ['S', 10.8, 11.9, -0.2, 1.75, 0.35, 0.5, LEAF], ['S', -1.4, -0.3, 3.35, 4.45, 1.3, 1.44, 0xefece5], ['W', 0.25, 1.85, 0, 2.2, 0, 0.35, 0x77b82e],
  ],
  floors: [['S', [[0, 0], [BPS, 0], [BPS, IN], [2, IN]], 4.98, false, 0xdedad0]],
  sweeps: [{ path: [['W', 0], ['W'], ['S', BPS]], col: MILK, profile: [[0, 4.5], [1.45, 4.5], [1.5, 5.02], [0, 5.02]] }],
  cloths: [['S', 0.1, 5.2, 7.75, 1.4, 1.5, 0xdccbad], ['S', 5.4, 9.6, 7.75, 1.4, 1.5, 0x1d6a4e], ['S', 9.7, BPS - 0.1, 7.75, 1.4, 1.5, 0x15725a], ['S', 10.6, 13.8, 13.4, 1.4, 0.9, 0x1a7358]],
  boards: [['S', -0.6, 7.6, 4.53, 5, 1.54, 'oil', 0.05], ['W', 0.3, BPW, 4.53, 5, 1.54, 'fuel', 0.05], ['S', -1.4, -0.3, 3.35, 4.45, 1.46, 'helios', 0.8], ['shop', 0, 10.2, 3.05, 3.9, 0.32, 'shop', 0.5], ['shop', 3.7, 5.3, 0.1, 2.9, 0.05, 'sun'], ['shop', 7.8, 9.8, 0.1, 2.9, 0.05, 'ultimate', 0.1], ['shop', 10.6, 15.3, -0.2, 3.9, 0.05, 'dark'],
    ['S', 0.8, 2, 2.6, 3.8, 0.14, 'ultimate', 0.2], ['S', 3, 4.3, 2.6, 3.8, 0.14, 'ultimate', 0.2], ['S', 10.8, 11.9, 0, 1.75, 0.52, 'prices', 0.3], ['flag', 0, 1.2, 2.7, 4.3, 0, 'night', 0.5], ['W', 0.25, 1.85, 0, 2.2, 0.37, 'lockers', 0.1]],
  pictures: {
    oil: [660, 40, (g, w, h) => { ground(g, w, h, '#e9e6de'), left(g, 'ΔΙΑΝΟΜΗ ΠΕΤΡΕΛΑΙΟΥ', 14, h * 0.55, w * 0.58, 'slab', 33, '#2d9a86'), left(g, 'ΘΕΡΜΑΝΣΗΣ', w * 0.67, h * 0.55, w * 0.31, 'slab', 33, '#c63a35'); }], fuel: plate(420, 40, '#e9e6de', [['ΔΙΑΝΟΜΗ ΠΕΤΡΕΛΑΙΟΥ', 0.55, 'slab', 33, '#2d9a86']]),
    helios: [130, 130, (g, w, h) => { ground(g, w, h, '#efece5'), helios(g, w / 2, h / 2, w * 0.47); }], shop: [640, 54, (g, w, h) => { ground(g, w, h, '#0a6b43'), says(g, 'shop', w * 0.22, h * 0.52, 120, 'soft', 44, '#eef2ec'), (g.fillStyle = '#eef2ec'), g.fillRect(w * 0.76, 0, 2, h); }], sun: [130, 220, (g, w, h) => { ground(g, w, h, '#cfccc3'), helios(g, w / 2, h * 0.36, 50), says(g, 'bp', w * 0.8, h * 0.08, 40, 'round', 24, '#0d7a3e'); }],
    ultimate, dark: [120, 80, (g, w, h) => { ground(g, w, h, '#26221e'); const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#0b0a0a'), f.addColorStop(1, '#2a2622'), (g.fillStyle = f), g.fillRect(6, 0, w - 12, h * 0.9); }],
    prices: [100, 160, (g, w, h) => { ground(g, w, h, '#0c7a49'); for (let k = 0; k < 6; k++) (g.fillStyle = '#dfe7e1'), g.fillRect(6, 24 + k * 22, w - 12, 15), strokes(g, 12, 28 + k * 22, 26, 14, 1, '#0c7a49'), strokes(g, 60, 28 + k * 22, 22, 14, 1, '#1b2320'); }],
    night: [130, 170, (g, w, h) => { ground(g, w, h, '#0c6a43'), (g.fillStyle = '#a3262c'), g.fillRect(0, 0, w, 40), says(g, '24h OPEN', w / 2, 21, w * 0.9, 'plain', 25, '#f1ece4'), helios(g, w / 2, h * 0.6, 48); }],
    lockers: [150, 206, (g, w, h) => { ground(g, w, h, '#7cbd33'), (g.fillStyle = '#5a9a20'); for (let k = 1; k < 7; k++) g.fillRect(0, 40 + k * 24, w, 2); g.fillRect(w / 2, 62, 2, h), says(g, 'BOX NOW', w / 2, 24, w * 0.8, 'fat', 24, '#f4f8ee'); }],
  },
  glows: [['S', 3, -0.8, 4, 2.2, 2.5, 2], ['S', 9, -0.8, 4, 2.2, 2.4, 2]],
};

/** The houses of a street are many: what one reads from the car is drawn finely, all else coarsely. */
const FINE = ['pet', 'kem', 'lui', 'kridera', 'vape', 'beneti', 'photo', 'marilou', 'name', 'granny', 'zografou', 'club', 'simitzis', 'flavor', 'long', 'icrack', 'mikel', 'joy', 'woman', 'oil', 'shop'];
for (const p of [petCity, kem, kridera, beneti, market, cafe, pink, vodafone, joy, petrol]) for (const [name, [w, h, draw]] of Object.entries(p.pictures)) { const k = FINE.includes(name) ? 0.85 : 0.55; p.pictures[name] = [Math.round(w * k), Math.round(h * k), (g) => (g.scale(k, k), draw(g, w, h))]; }

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '28_25': { 29593: petCity, 18054: kem, 29572: kridera, 18042: beneti, 18043: market }, '29_25': { 22603: cafe, 22601: pink, 4259: vodafone, 4253: joy }, '27_24': { 12981: petrol } };
