// Αμβροσίου Φραντζή with Κλεοβούλου in Νέος Κόσμος. Mapillary 699482311395636, 565919998087321, 145853047944815, 520226286257427, 5048739328536789, 512809513563365, 391550849456155, 1068650894034515 (28 February 2022), 1228519677683081 and 383089227006258 (26 February 2022).
// The cameras of these photos are up to 9 m out of place along Φραντζή: the houses follow the map, and what is on them follows the order and proportions in the photos.
import { BAKERY, BIG, DOOR, MARKET, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-567, 1728];
const mesh = (back, bar = '#a9aca9') => (g, w, h) => {
  ground(g, w, h, back), (g.strokeStyle = bar), (g.lineWidth = 1.6), g.beginPath();
  for (let x = -h; x < w; x += 15) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h);
  g.stroke(), (g.fillStyle = bar), g.fillRect(0, 0, w, 5), g.fillRect(w / 2 - 3, 0, 6, h), g.fillRect(0, h - 6, w, 6), g.fillRect(0, 0, 4, h), g.fillRect(w - 4, 0, 4, h);
};
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col), (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2); };
const scrawl = (g, x, y, a, col) => { (g.strokeStyle = col), (g.lineWidth = 2.5), g.beginPath(), g.moveTo(x, y); for (let k = 1; k < 9; k++) g.lineTo(x + (a * k) / 9, y + (k % 2 ? -1 : 1) * a * 0.09 * (1 + (k % 3))); g.stroke(); };

function sarantatria(g, w, h) {
  ground(g, w, h, '#c98a35'), (g.strokeStyle = '#8d2a1e'), (g.lineWidth = 8), g.beginPath(), g.arc(w * 0.2, h * 0.5, h * 0.34, 1, 5.4), g.stroke();
  says(g, '43', w * 0.22, h * 0.52, w * 0.26, 'plain', h * 0.44, '#3a1c14'), says(g, 'σαραντατρίο', w * 0.66, h * 0.44, w * 0.6, 'brush', h * 0.3, '#3a1c14'), says(g, 'φαγητό - ποτό', w * 0.7, h * 0.82, w * 0.46, 'plain', h * 0.14, '#6b2418');
}
function restore(g, w, h) {
  ground(g, w, h, '#2b2a2c'), (g.strokeStyle = '#77787a'), (g.lineWidth = 3);
  for (const [x, y] of [[0.14, 0.34], [0.52, 0.28], [0.63, 0.16], [0.63, 0.4], [0.85, 0.2]]) { g.beginPath(); for (let k = 0; k < 7; k++) g.lineTo(w * x + 14 * Math.cos((k * Math.PI) / 3), h * y + 14 * Math.sin((k * Math.PI) / 3)); g.stroke(); }
  says(g, 'RESTORE', w * 0.5, h * 0.76, w * 0.9, 'plain', h * 0.25, '#e9e9e6', 900);
}
function kiouras(g, w, h) {
  ground(g, w, h, '#3d2723'), says(g, 'AUTOPARTS KIOURAS', w / 2, h * 0.24, w * 0.88, 'plain', h * 0.13, '#e2ddd6');
  says(g, 'ΑΝΤΑΛΛΑΚΤΙΚΑ ΑΥΤΟΚΙΝΗΤΩΝ', w / 2, h * 0.41, w * 0.6, 'plain', h * 0.065, '#d8cfc4'), says(g, 'ΙΑΠΩΝΙΚΑ • ΚΟΡΕΑΤΙΚΑ • ΜΕΤΑΧΕΙΡΙΣΜΕΝΑ • ΚΑΙΝΟΥΡΓΙΑ', w / 2, h * 0.49, w * 0.94, 'plain', h * 0.055, '#d8cfc4');
  (g.strokeStyle = '#d08a4e'), (g.lineWidth = 2.5); for (let k = 0; k < 11; k++) g.beginPath(), g.ellipse(w * (k < 6 ? 0.13 + 0.148 * k : 0.2 + 0.148 * (k - 6)), h * (k < 6 ? 0.62 : 0.76), 12, 7, 0, 0, 7), g.stroke();
  (g.fillStyle = '#d8d3cb'); for (let k = 0; k < 3; k++) g.fillRect(w * (0.07 + 0.3 * k), h * 0.88, w * 0.25, h * 0.045);
}
const CONCRETE = 0xa7a5a0, PIER = 0xb1aaa0;
const at = (px) => 5 + (px - 343) * 0.02154;
const low = {
  name: 'frantzi low', at: AT, seed: 1346, levels: 1, gf: 5.6, fh: 3, back: 0, first: 1, paint: 0xaca79e, slab: [0.2, CONCRETE], worn: 0.3,
  ring: [[-3.4, -30.4, 2], [0.6, -26.3, 2], [18.3, -41, 2], [20.7, -38.6, 2], [23.6, -41.1, 0], [31.5, -33.5, 1], [2.5, -6.9, 1], [-13, -21.4, 0]],
  frames: { K: { wall: 5 }, F: { wall: 6 } },
  storeys: { 5: [[39.35, 'blind']], 6: [[21.22, 'blind']] },
  plain: [['F', 0, 1.8, -0.8, 5.6, 0, 0x8f9192], ['F', 1.8, 5, -0.8, 5.6, 0, 0xd3cbb0, 0.4], ['F', 5, null, -0.8, 5.6, 0, 0x36332f], ['K', 0, null, -0.8, 5.6, 0, 0x6f6c67]],
  panes: [['F', 0.2, 1.6, 0, 2.6, 0.05, SHOP, MARKET], ['F', 5.5, 7.5, 0.6, 3.6, 0.05, BIG, 0, 2], ['F', 8.05, 10.3, 0.1, 3, 0.05, BIG, SMALL, 2], ['F', 10.7, 12.8, 0.1, 2.6, 0.05, BIG, SMALL], ['F', 13.2, 15.6, 0.1, 2.5, 0.05, BIG, SMALL], ['F', 16, 18.4, 0.1, 2.4, 0.05, BIG, OFFICE], ['F', 18.75, 21, 0.1, 1.95, 0.05, BIG, SMALL]],
  boxes: [
    ['F', 4.6, 22.7, 3.8, 4.35, 0, 1.5, CONCRETE], ['F', 4.8, 22.3, 4.95, 5.6, 0, 1.1, 0xb3b1ac], ['K', 0, 39.2, 3.8, 4.35, 0, 1.5, CONCRETE], ['K', 0, 39.2, 4.95, 5.6, 0, 1.1, 0xb3b1ac],
    ...[[343, 362], [462, 482], [590, 602], [708, 721], [838, 850], [965, 976]].map(([a, z]) => ['F', at(a), at(z), -0.8, 3.8, 0, 0.14, PIER]), ['F', 20.98, 21.2, -0.8, 3.8, 0, 0.14, PIER],
    ...[0, 6.4, 11.4, 16.4, 21.4, 26.4, 31.4, 36.4].map((u) => ['K', u, u + 0.45, -0.8, 3.8, 0, 0.14, PIER]),
    ['F', 13.15, 15.62, 3.3, 3.45, 0.02, 0.5, 0xb5ada0],
  ],
  cloths: [['F', 0, 1.8, 3.1, 1, 0.5, 0xb8434a], ['F', 2.1, 4.6, 2.9, 1, 0.5, 0xd6d0bd]],
  boards: [
    ['F', 0.25, 1.6, 3.6, 4.2, 0.06, 'conv', 0.15], ['F', 2.3, 4.4, 0, 2.3, 0.05, 'blue'], ['F', 8, 10.3, 3.1, 3.7, 0.08, 'stoa'], ['F', 10.62, 12.85, 2.65, 3.75, 0.1, 'sar', 0.12], ['F', 13.18, 15.6, 2.55, 3.2, 0.1, 'engrave'], ['F', 15.95, 18.38, 2.4, 3.78, 0.1, 'restore', 0.06],
    ['F', 18.68, 20.95, 1.98, 3.78, 0.1, 'kiouras', 0.1], ['F', 19.75, 20.9, 1.4, 1.85, 0.09, 'jk', 0.25], ['K', 0.5, 3.3, 1.98, 3.78, 0.1, 'kiouras', 0.1], ['K', 3.35, 6.35, 1.98, 3.78, 0.1, 'kiouras', 0.1], ['K', 0.5, 6.35, 0, 1.95, 0.06, 'wares', 0.05],
    ...[6.9, 11.9, 16.9, 21.9, 26.9, 31.9].map((u) => ['K', u, u + 4.4, 0, 3.4, 0.05, 'roll']),
  ],
  pictures: {
    sar: [255, 124, sarantatria], restore: [264, 150, restore], kiouras: [290, 206, kiouras], stoa: plate(230, 60, '#a39b90', [['ΣΤΟΑ Ι ΤΡΟΥ', 0.52, 'plain', 25, '#7c5a50']]),
    engrave: plate(270, 72, '#cfcbc1', [['ΕΡΓΑΣΤΗΡΙΟ ΧΑΡΑΚΤΙΚΗΣ', 0.36, 'slab', 25, '#26292b'], ['από το 1935', 0.78, 'plain', 15, '#5b5b58']]), jk: plate(130, 52, '#1c1717', [['ΙΑΠΩΝΙΚΑ 43', 0.32, 'plain', 20, '#e0662c'], ['ΚΟΡΕΑΤΙΚΑ', 0.74, 'plain', 18, '#e0662c']]),
    conv: plate(140, 62, '#e8e6e2', [['CONVENIENCE', 0.34, 'plain', 18, '#6b6c70'], ['STORE', 0.7, 'plain', 18, '#6b6c70']]),
    blue: [126, 138, (g, w, h) => { ground(g, w, h, '#2f6170'), (g.fillStyle = '#1b2a30'), g.fillRect(12, 24, 44, h), g.fillRect(68, 24, 46, 66), scrawl(g, 66, 112, 50, '#dfe3e0'); }],
    wares: [300, 100, (g, w, h) => { ground(g, w, h, '#c4c8c6'); for (let k = 0; k < 40; k++) (g.fillStyle = ['#5a6d74', '#8a9496', '#39474c', '#a94b3c'][k % 4]), g.fillRect((k * 53) % w, 10 + ((k * 29) % 76), 9 + (k % 4) * 3, 7); (g.fillStyle = '#2f2d2b'); for (let k = 0; k < 5; k++) g.fillRect((w / 4) * k - 3, 0, 6, h); }],
    roll: [150, 116, roller('#8b8a86', '#6b6a67')],
  },
  street: [...[-2, 3, 8, 13, 18, 23].map((u) => ['clear', 'F', u, 6.6, 3.4, 'tree'])],
};

const croissant = (g, x, y, r) => { (g.fillStyle = '#c9772b'), g.beginPath(), g.ellipse(x, y, r, r * 0.55, -0.2, 0, 7), g.fill(), (g.strokeStyle = '#f0b566'), (g.lineWidth = r * 0.13); for (let k = -2; k < 3; k++) g.beginPath(), g.moveTo(x + k * r * 0.33, y - r * 0.42), g.lineTo(x + k * r * 0.4 + r * 0.1, y + r * 0.42), g.stroke(); };
function bakery(g, w, h) {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#e9a33c'), f.addColorStop(1, '#b8651f'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.strokeStyle = 'rgba(255,225,160,.55)'), (g.lineWidth = 5); for (let k = 0; k < 6; k++) g.beginPath(), g.moveTo(w * 0.1 * k, h), g.quadraticCurveTo(w * (0.3 + 0.1 * k), h * 0.6, w * (0.2 + 0.16 * k), h * 0.25), g.stroke();
  says(g, 'Ξυλογιάννης', w / 2, h * 0.17, w * 0.84, 'brush', h * 0.16, '#a3202a'), says(g, 'BAKERY', w / 2, h * 0.49, w * 0.74, 'slab', h * 0.2, '#f6ead6'), says(g, 'COFFEE', w / 2, h * 0.75, w * 0.74, 'slab', h * 0.2, '#f6ead6');
}
function cup(g, w, h) {
  ground(g, w, h, '#ece7de'), (g.fillStyle = '#3b3a38'), g.beginPath(), g.moveTo(0, 0), g.lineTo(w * 0.3, 0), g.lineTo(0, h * 0.5), g.fill(), croissant(g, w * 0.62, h * 0.2, w * 0.27), croissant(g, w * 0.7, h * 0.4, w * 0.25);
  (g.fillStyle = '#fbfaf7'), g.beginPath(), g.ellipse(w * 0.36, h * 0.72, w * 0.28, h * 0.19, 0, 0, 7), g.fill(), (g.fillStyle = '#3a2116'), g.beginPath(), g.ellipse(w * 0.36, h * 0.6, w * 0.24, h * 0.065, 0, 0, 7), g.fill();
}
function sack(g, w, h) {
  ground(g, w, h, '#3e2413'), (g.fillStyle = '#a98a62'), g.beginPath(), g.ellipse(w * 0.66, h * 0.5, w * 0.27, h * 0.32, 0.2, 0, 7), g.fill(), (g.fillStyle = '#c4a67c'), g.beginPath(), g.ellipse(w * 0.72, h * 0.17, w * 0.17, h * 0.11, 0, 0, 7), g.fill();
  (g.fillStyle = '#d6a25c'), g.beginPath(), g.ellipse(w * 0.24, h * 0.78, w * 0.26, h * 0.09, -0.4, 0, 7), g.fill(), (g.fillStyle = '#7a4a22'); for (let k = 0; k < 14; k++) g.fillRect((k * 31) % w, h * 0.9 + (k % 3) * 5, 7, 5);
}
const BROWN = '#5f3a2a', BRICK = 0x9a6638, PLASTER = 0xc6bdb8, IRON = 0x2f2c2b, CREAM = 0xd9d4a8;
const floor = (k) => 4.4 + 3.1 * k;
const bake = {
  name: 'frantzi bakery', at: AT, seed: 22007, levels: 5, gf: 4.4, fh: 3.1, back: 0, first: 1, sun: true, paint: PLASTER, slab: [0.2, 0xb9b5ad], flats: { rail: 'bars', iron: IRON, cloth: 0xcfc9bc, stripes: false },
  ring: [[-25.1, 5.5, 2], [-23.3, 3.7, 2], [-28, -1.1, 0], [-20, -8.9, 1], [-8.2, 3.3, 1], [-18, 12.8, 0]],
  frames: { W: { wall: 3 }, S: { wall: 4 } },
  storeys: { 3: [[0.3, 'blind'], [7.6, 'flats'], [11.9, 'blind'], [16.8, 'flats'], [16.97, 'blind']], 4: [[0.2, 'blind'], [3.4, 'flats'], [5.6, 'blind'], [8.2, 'flats'], [10.3, 'blind'], [13.35, 'flats'], [13.64, 'blind']] },
  plain: [['W', 0, null, -0.8, 4.4, 0, 0x4a3227], ['S', 0, 5.4, -0.8, 4.4, 0, 0xb5a79f], ['S', 5.4, 7.95, -0.8, 4.4, 0, 0x5f6062], ['S', 7.95, null, -0.8, 4.4, 0, BRICK]],
  panes: [
    ...[0, 1, 2, 3].map((k) => ['W', 8.3, 11.4, floor(k), floor(k) + 3, 0.04, WINDOW, 0, 2, k + 1]), ...[0, 1, 2, 3].map((k) => ['S', 3.6, 5.4, floor(k), floor(k) + 3, 0.04, WINDOW, 0, 1, k + 1]),
    ['W', 0.8, 7, 0.4, 2.7, 0.05, BIG, BAKERY, 3], ['W', 8.2, 10.6, 0.9, 2.6, 0.05, BIG, BAKERY, 2], ['W', 12.95, 13.9, 0, 2.4, 0.05, DOOR],
  ],
  boxes: [
    ['W', -1.2, 17, 4.12, 4.4, 0, 1.2, CREAM], ['S', 10.1, 13.65, 4.12, 4.4, 0, 1.2, CREAM],
    ['W', 0, 0.7, -0.8, 2.75, 0, 0.1, BRICK], ['W', 0.7, 12.4, -0.8, 0.35, 0, 0.1, BRICK], ['W', 12.45, 12.93, -0.8, 2.75, 0, 0.1, BRICK], ['W', 16.38, 16.97, -0.8, 3.95, 0, 0.1, BRICK], ['W', 13.94, 16.38, -0.8, 0.1, 0, 0.08, BRICK],
    ['S', 5.4, 5.75, -0.8, 2.9, 0, 0.12, 0x47494b], ['S', 7.55, 7.95, -0.8, 2.9, 0, 0.12, 0x47494b], ['S', 5.2, 8.2, 2.9, 3.05, 0, 0.7, 0x77726c],
    ['S', 5.5, 6.4, 3.1, 3.8, 0, 0.45, 0xc9c5bb], ['S', 6.6, 7.8, 3.08, 4, 0, 0.6, 0xa99c8c], ['S', 8.2, 9.6, 3.08, 4.3, 0, 0.6, 0xa5988a], ['S', 3.1, 3.7, 0.4, 1.5, 0, 0.2, 0xb9b3a4],
    ['W', -0.9, 17, 16.8, 17.05, 0, 0.9, 0xc4beb6], ['S', 0, 13.65, 16.8, 17.05, 0, 0.9, 0xc4beb6],
  ],
  cloths: [['W', 0.7, 10.7, 2.85, 1.3, 0.55, 0xd8d3c8]],
  boards: [
    ['W', 0.2, 9.6, 2.85, 3.95, 0.09, 'xylo', 0.15], ['W', 9.6, 16.36, 2.85, 3.95, 0.09, 'artos', 0.12], ['W', 13.96, 16.36, 0.12, 2.4, 0.09, 'bakery', 0.08], ['W', 10.75, 12.43, 0.38, 2.6, 0.12, 'cup', 0.05],
    ['S', 1.4, 2.45, 2.05, 3.4, 0.05, 'pane'], ['S', 4.15, 5.2, 2.05, 3.4, 0.05, 'pane'], ['S', 1.45, 2.4, 0.3, 1.1, 0.05, 'vent'], ['S', 4.2, 5.2, 0.3, 1.1, 0.05, 'vent'],
    ['S', 5.8, 7.5, 0.05, 2.6, 0.06, 'door'], ['S', 8, 9.7, 0.5, 2.85, 0.06, 'sack', 0.05], ['S', 10.15, 12.95, 0.5, 2.85, 0.06, 'blind', 0.06], ['S', 10.3, 13.6, 3.1, 3.95, 0.09, 'side', 0.12],
  ],
  pictures: {
    xylo: [640, 75, (g, w, h) => { ground(g, w, h, BROWN), says(g, 'Ξυλογιάννης', w * 0.5, h * 0.42, w * 0.6, 'brush', h * 0.72, '#b3242e'), says(g, '“ανεμώνα”  από το 1991', w * 0.62, h * 0.86, w * 0.4, 'plain', h * 0.19, '#cbb9a4'); }],
    artos: plate(500, 81, BROWN, [['άρτος · γλυκό · καφές · κουλουροποιία', 0.52, 'brush', 36, '#1f1512']]), side: plate(260, 67, '#74402f', [['Ξυλογιάννης', 0.36, 'brush', 38, '#d8343c'], ['άρτος · γλυκό · καφές', 0.8, 'brush', 15, '#e0cdb8']]),
    bakery: [250, 238, bakery], cup: [150, 198, cup], sack: [140, 194, sack], blind: [80, 68, (g, w, h) => { ground(g, w, h, '#a9b8b0'), (g.strokeStyle = '#ddd9cf'), (g.lineWidth = 4), g.strokeRect(1, 1, w - 2, h - 2); }],
    pane: [80, 104, (g, w, h) => { ground(g, w, h, '#d9d7d0'), (g.fillStyle = '#4a4d4e'), g.fillRect(9, 9, 27, h - 18), g.fillRect(44, 9, 27, h - 18); }], vent: [60, 50, roller('#77787a', '#4c4e50')],
    door: [150, 225, (g, w, h) => { ground(g, w, h, '#3c3f40'), (g.fillStyle = '#6f8580'), g.fillRect(8, 36, 42, h - 40), g.fillRect(8, 6, w - 16, 24), (g.fillStyle = '#8e3318'), g.fillRect(56, 36, 86, h - 36), (g.strokeStyle = '#b0532f'), (g.lineWidth = 3), g.beginPath(), g.ellipse(99, 130, 24, 50, 0, 0, 7), g.stroke(); }],
  },
  street: [['mulberry', 'W', 18, 2.3, 0.9], ['bush', 'W', 7.6, 0.6, 0.7], ['bush', 'W', 11.2, 0.6, 0.7]],
  glows: [['W', 5, 1.3, 3.4, 3, 2, 1.2]],
};

const RED = 0xb5151f, GREY = 0x6d7472, SLABS = 0xb3a798, up = (k) => 4.5 + 3.1 * k;
const text = (back, col, rows) => (g, w, h) => { mesh(back)(g, w, h), rows.forEach((t, k) => says(g, t, w / 2, h * (0.14 + 0.22 * k), w * 0.84, 'slab', h * 0.13, k % 2 ? '#2d2c66' : col)); };
const ford = (g, w, h) => {
  ground(g, w, h, '#8f9897'), (g.fillStyle = '#c9cdca'), g.fillRect(w * 0.05, h * 0.35, w * 0.9, h * 0.6), (g.fillStyle = '#4a5254'), g.fillRect(w * 0.52, h * 0.05, w * 0.43, h * 0.62);
  (g.fillStyle = '#20386f'), g.beginPath(), g.ellipse(w * 0.27, h * 0.16, w * 0.17, h * 0.085, 0, 0, 7), g.fill(), says(g, 'Ford', w * 0.27, h * 0.165, w * 0.26, 'brush', h * 0.11, '#eef0f2'), says(g, 'ΓΝΗΣΙΑ ΑΝΤΑΛΛΑΚΤΙΚΑ', w * 0.27, h * 0.29, w * 0.42, 'plain', h * 0.05, '#f1f1ee');
  says(g, 'ΦΡΕΝΑ', w * 0.28, h * 0.44, w * 0.4, 'plain', h * 0.09, '#b51c24'), (g.fillStyle = '#b51c24'), g.fillRect(w * 0.56, h * 0.1, w * 0.2, h * 0.07), g.fillRect(w * 0.1, h * 0.72, w * 0.32, h * 0.06), (g.fillStyle = '#f0f0ec'), g.fillRect(w * 0.6, h * 0.45, w * 0.26, h * 0.18), (g.fillStyle = '#6a706f'), g.fillRect(w / 2 - 3, 0, 6, h);
};
const parts = {
  name: 'frantzi ford', at: AT, seed: 23575, levels: 5, gf: 4.5, fh: 3.1, back: 0, first: 1, sun: true, paint: 0xa8957c, slab: [0.28, SLABS], flats: { rail: 'bars', iron: 0x37383b, cloth: false },
  ring: [[5.3, 35.1, 0], [-11.9, 17.7, 1], [-2.9, 9, 1], [14.2, 26.3, 0]],
  frames: { A: { wall: 1 }, B: { wall: 2 } },
  storeys: { 1: [[0.3, 'blind'], [6.2, 'flats'], [12.2, 'flats'], [12.51, 'blind']], 2: [[2.2, 'blind'], [9.2, 'flats'], [16.4, 'flats'], [24.1, 'flats'], [24.32, 'blind']] },
  plain: [['A', 0, null, -0.8, 4.5, 0, GREY], ['B', 0, null, -0.8, 4.5, 0, GREY]],
  panes: [
    ['A', 4.75, 8.85, 0.6, 2.75, 0.05, BIG, 0, 2], ['A', 0.6, 8.8, 3.5, 4.1, 0.05, BIG, 0, 4],
    ['B', 0.6, 6.7, 0, 2.2, 0.05, BIG, MARKET, 3], ['B', 7.5, 10.2, 0, 2.7, 0.05, BIG, OFFICE, 2], ['B', 10.5, 13.4, 0.5, 2.2, 0.05, BIG, SMALL, 2], ['B', 13.9, 16.5, 0, 2.2, 0.05, SHOP, SMALL], ['B', 7.5, 19.4, 3.5, 4.1, 0.05, BIG, 0, 6],
  ],
  boxes: [
    ['B', 0, 26.2, 2.8, 3.2, 0, 1.8, 0xc9c8c2], ['A', 0, 12.54, 2.8, 3.2, 0, 1.76, 0xc9c8c2],
    ['B', 23.85, 24.6, -0.8, 4.5, 0, 0.16, RED], ['A', 0, 0.5, -0.8, 4.5, 0, 0.16, RED], ['B', 19.5, 20.15, -0.8, 4.5, 0, 0.16, RED], ['A', 4.15, 4.7, -0.8, 4.5, 0, 0.16, RED], ['B', 16.62, 16.8, -0.8, 2.8, 0, 0.12, RED],
    ['A', 8.9, 9.5, -0.8, 4.5, 0, 0.14, 0x34312f], ['A', 11.95, 12.54, -0.8, 4.5, 0, 0.14, 0x34312f], ['A', 9.5, 11.95, -0.8, 2.8, 0, 0.02, 0x1d1b1b],
    ['B', 2.4, 6.3, 3.32, 4.35, 1.6, 1.73, 0xc4c6c0], ['B', 7, 7.35, -0.8, 2.8, 0, 0.12, 0x8d8b85], ['B', 13.45, 13.85, -0.8, 2.8, 0, 0.12, 0x6d6a66], ['B', 10.25, 10.45, -0.8, 2.8, 0, 0.12, 0x8d8b85],
    ...[7, 11.2, 17.4].map((u) => ['B', u, u + 0.85, 3.45, 4, 0.06, 0.4, 0xcfcdc6]),
    ...[4.9, 9, 12.2, 16, 19.2, 23].map((u) => ['B', u, u + 0.09, 4.5, 17.1, 1.42, 1.5, 0x2f3032]), ...[4.2, 7.8, 12.2].map((u) => ['A', u, u + 0.09, 4.5, 17.1, 1.42, 1.5, 0x2f3032]),
    ['B', 2.2, 25.9, 16.9, 17.15, 0, 1.5, SLABS], ['A', 0, 12.54, 16.9, 17.15, 0, 1.46, SLABS],
  ],
  rails: [['A', 0.5, 4.15, 0.6, 0.8, 0.12, 'bars', 0x9fa3a1], ['A', 4.7, 8.9, 0.6, 0.8, 0.12, 'bars', 0x9fa3a1]],
  cloths: [['B', 9.4, 16.2, up(3) - 0.35, 1.3, 1.9, 0x2a55a0], ['B', 16.6, 21.4, up(3) - 0.35, 1.3, 1.9, 0x2a55a0], ['B', 2.6, 6.6, up(2) - 0.35, 1.3, 0.6, 0x4b566e], ['B', 2.6, 6.6, up(3) - 0.35, 1.3, 0.5, 0x33415f], ['B', 2.6, 6.8, up(4) - 0.35, 1.3, 0.5, 0x2c4b78]],
  boards: [
    ['B', 0.05, 6.5, 2.72, 3.3, 1.86, 'kreata', 0.15], ['B', 6.7, 10.2, 2.72, 3.4, 1.87, 'geo', 0.12], ['B', 2.4, 6.3, 3.32, 4.35, 1.76, 'kreo', 0.12], ['B', 0.5, 6.8, 2.25, 2.72, 0.1, 'afoi', 0.05], ['B', 8.6, 10.1, 0.2, 1.3, 0.09, 'geo'],
    ['B', 10.5, 16.55, 2.22, 2.76, 0.09, 'gas', 0.06], ['B', 16.85, 19.45, 0.1, 2.75, 0.07, 'ford', 0.08], ['B', 20.2, 23.8, 0.1, 2.75, 0.07, 'ford', 0.08], ['A', 0.55, 4.1, 0.6, 2.75, 0.06, 'ford', 0.08], ['A', 9.9, 11.6, 0, 2.6, 0.05, 'entry'], ['A', 1.2, 1.95, 2.84, 3.16, 1.8, 'street'],
  ],
  pictures: {
    kreata: plate(640, 58, '#e9e6e0', [['ΕΛΛΗΝΙΚΑ ΚΡΕΑΤΑ ΕΚΛΕΚΤΗΣ ΠΟΙΟΤΗΤΑΣ', 0.54, 'plain', 40, '#a81e2a']]), afoi: plate(420, 32, '#686765', [['ΑΦΟΙ ΘΕΟΔΩΡΟΠΟΥΛΟΙ', 0.54, 'plain', 25, '#a5202a']]),
    kreo: [300, 80, (g, w, h) => { ground(g, w, h, '#dfe1da'), says(g, 'ΑΦΟΙ ΘΕΟΔΩΡΟΠΟΥΛΟΙ', w * 0.6, h * 0.15, w * 0.7, 'plain', 16, '#9c2430'), says(g, 'κρεοπωλείο', w * 0.66, h * 0.8, w * 0.5, 'brush', 25, '#2f8a57'), (g.strokeStyle = '#d3542f'), (g.lineWidth = 3), g.beginPath(), g.arc(w * 0.66, h * 0.42, 9, 0, 7), g.moveTo(w * 0.52, h * 0.58), g.lineTo(w * 0.8, h * 0.58), g.stroke(), says(g, 'ΕΛΛΗΝΙΚΟ ΚΡΕΑΣ', w * 0.15, h * 0.5, w * 0.24, 'comic', 15, '#2d4a86'); }],
    geo: [300, 60, (g, w, h) => { ground(g, w, h, '#eceee8'), (g.fillStyle = '#5fa52f'), g.fillRect(0, 0, w, h * 0.5), says(g, 'ΓεωΣυν', w / 2, h * 0.26, w * 0.5, 'brush', 25, '#f4f6ef'), says(g, 'ΥΠΗΡΕΣΙΕΣ ΚΤΗΜΑΤΟΛΟΓΙΟΥ', w / 2, h * 0.76, w * 0.9, 'plain', 19, '#23272a'); }],
    gas: [420, 38, (g, w, h) => { ground(g, w, h, '#2b2b2c'), (g.fillStyle = '#8e9190'); for (const x of [0.05, 0.27, 0.56, 0.78]) g.beginPath(), g.ellipse(w * (x + 0.08), h, w * 0.085, h * 0.8, 0, Math.PI, 0), g.fill(); says(g, 'GAS', w * 0.64, h * 0.62, 60, 'plain', 20, '#26282a'); }],
    entry: [120, 184, (g, w, h) => { ground(g, w, h, '#171616'), (g.strokeStyle = '#5b4a3a'), (g.lineWidth = 6), g.strokeRect(8, 20, 50, h), g.strokeRect(62, 20, 50, h), (g.fillStyle = 'rgba(150,140,120,.16)'), g.fillRect(14, 26, 40, h); }],
    ford: [240, 196, ford], street: plate(90, 38, '#2b5a96', [['ΟΔΟΣ', 0.26, 'plain', 10, '#e8edf2'], ['ΚΛΕΟΒΟΥΛΟΥ', 0.66, 'plain', 14, '#e8edf2']]),
  },
};

const MOUSE = 0xa3a8ab;
const grey = {
  name: 'frantzi grey', at: AT, seed: 2396, levels: 3, gf: 5.3, fh: 3.2, back: 0, first: 1, paint: 0xb9ad96, slab: [0.28, 0x9c9c98], flats: { rail: 'bars', iron: 0xb9b19c, cloth: false },
  ring: [[27.7, -5.8, 0], [15.9, 5.6, 1], [9.6, -0.8, 1], [21.4, -12.2, 0]],
  frames: { C: { wall: 1 }, G: { wall: 2 } },
  storeys: { 1: [[0.3, 'blind'], [5.3, 'flats'], [8.98, 'blind']], 2: [[8, 'flats'], [16.1, 'flats'], [16.4, 'blind']] },
  plain: [['C', 0, null, -0.8, 5.3, 0, 0xb2b3b2], ['G', 0, null, -0.8, 5.3, 0, MOUSE, 0.2]],
  panes: [['G', 0.3, 2, 0, 2.7, 0.05, DOOR], ['C', 5.6, 8.6, 5.3, 8.4, 0.04, WINDOW, 0, 1, 1], ['C', 5.6, 8.6, 8.5, 11.6, 0.04, WINDOW, 0, 1, 2]],
  boxes: [
    ['C', 0, 0.42, 3.05, 5.3, 0, 0.08, RED], ['C', 4.1, 4.55, 3.05, 5.3, 0, 0.08, RED], ['G', 14.5, 16.46, 3.05, 5.3, 0, 0.08, RED], ['G', 2.6, 14.5, 3, 5.02, 0, 0.05, 0x969da2],
    ...Array.from({ length: 16 }, (_, k) => ['G', 2.9 + 0.72 * k, 2.95 + 0.72 * k, 3.02, 5, 0.05, 0.07, 0x858c92]), ['G', 4, 7.7, -0.8, 2.95, 0, 0.06, 0xb9bfc6], ['G', 5.83, 5.87, -0.4, 2.95, 0.06, 0.07, 0x565a5e],
    ['C', 5.3, 8.4, 5.02, 5.3, 0, 1.1, 0x9c9c98], ['C', 0, 5.4, 11.6, 11.85, 0, 1.5, 0x9c9c98], ['G', 0, 17.9, 11.6, 11.85, 0, 1.5, 0x9c9c98], ['C', 5.4, 9.01, 11.6, 11.85, 0, 0.15, 0x9c9c98],
  ],
  rails: [['C', 5.3, 8.35, 5.3, 0.95, 1.05, 'bars', 0xb9b19c]],
  boards: [
    ['C', 0.44, 4.08, 3.1, 5, 0.09, 'moto', 0.1], ['C', 0.7, 4, 0, 2.95, 0.05, 'mesh'], ['C', 4.8, 8.8, 4, 4.95, 0.09, 'fish', 0.06], ['C', 5, 8.6, 3.05, 3.9, 0.12, 'fresh', 0.06], ['C', 5, 8.6, 0, 3, 0.05, 'mesh'],
    ['G', 8, 10.1, 0, 2.95, 0.05, 'mesh'], ['G', 10.15, 12.3, 0, 2.95, 0.05, 'discs'], ['G', 12.35, 14.45, 0, 2.95, 0.05, 'lamps'], ['G', 15.1, 16, 3.2, 3.65, 0.1, 'plaque'],
  ],
  pictures: {
    moto: [300, 156, (g, w, h) => { ground(g, w, h, '#c9c4bf'), (g.fillStyle = '#241b1c'), g.beginPath(), g.ellipse(w * 0.5, h * 0.38, w * 0.42, h * 0.34, -0.1, 0, 7), g.fill(), (g.strokeStyle = '#a81a24'), (g.lineWidth = 9), g.beginPath(), g.moveTo(w * 0.2, h * 0.42), g.quadraticCurveTo(w * 0.5, h * 0.05, w * 0.82, h * 0.36), g.moveTo(w * 0.3, h * 0.55), g.lineTo(w * 0.72, h * 0.5), g.stroke(), says(g, 'ΑΝΤΑΛΛΑΚΤΙΚΑ', w * 0.52, h * 0.72, w * 0.6, 'plain', 20, '#a81a24'), says(g, 'ΠΑΝΤΟΣ ΤΥΠΟΥ ΑΥΤΟΚΙΝΗΤΩΝ', w * 0.5, h * 0.89, w * 0.88, 'plain', 20, '#a81a24'); }],
    fish: plate(420, 100, '#27394f', [['ΙΧΘΥΑΓΟΡΑ', 0.36, 'slab', 50, '#aebac2'], ['Ν. ΚΟΣΜΟΥ', 0.78, 'slab', 30, '#aebac2']]), fresh: plate(300, 72, '#2a527f', [['ΦΡΕΣΚΑ', 0.3, 'slab', 27, '#b5c6d4'], ['ΨΑΡΙΑ', 0.72, 'slab', 27, '#b5c6d4']]),
    mesh: [170, 160, mesh('#3b3f41')], discs: [200, 250, text('#c3c4cc', '#94333c', ['ΔΙΣΚΟΠΛΑΚΕΣ', 'ΤΑΚΑΚΙΑ', 'ΑΜΟΡΤΙΣΕΡ', 'ΣΕΤ ΑΜΠΡΑΓΙΑΖ'])], lamps: [200, 250, text('#c3c4cc', '#94333c', ['ΦΑΝΑΡΙΑ', 'ΠΡΟΦΥΛΑΚΤΗΡΕΣ', 'ΤΡΑΒΕΡΣΕΣ', 'ΚΑΠΟ'])],
    plaque: plate(110, 55, '#a8202c', [['ΟΔΟΣ', 0.27, 'plain', 13, '#f0e4e2'], ['ΚΛΕΟΒΟΥΛΟΥ', 0.66, 'plain', 17, '#f0e4e2']]),
  },
  street: [['mulberry', 'C', 8.3, 2.5, 1.2], ...[0, 5].map((u) => ['clear', 'C', u, 7, 3.6, 'tree'])],
};

const YELLOW = 0xd0a83a;
const yellow = {
  name: 'frantzi yellow', at: AT, seed: 2394, levels: 3, gf: 4.3, fh: 3.1, back: 0, first: 1, paint: YELLOW, slab: [0.24, 0xb5923a], flats: { rail: 'bars', iron: 0x2a2826, cloth: false },
  ring: [[25.3, -3.5, 2], [31, 2.4, 0], [21.6, 11.5, 1], [15.9, 5.6, 0]],
  frames: { Y: { wall: 2 } },
  storeys: { 2: [[0.4, 'blind'], [6.9, 'flats'], [8.2, 'blind']] },
  plain: [['Y', 0, null, -0.8, 4.3, 0, YELLOW]],
  panes: [['Y', 1.9, 4.05, 0.1, 2.4, 0.05, SHOP, SMALL], ['Y', 4.4, 7.3, 0.1, 2.75, 0.05, BIG, SMALL, 2]],
  boxes: [['Y', 0.7, 0.8, 0, 2.3, 0, 0.07, 0x7c5b1f], ['Y', 0.3, 1.8, 2.6, 2.75, 0, 0.5, 0xb5923a], ['Y', 0, 8.15, 10.5, 10.8, 0, 0.5, 0xc09a38], ['Y', 7.75, 8, -0.8, 10.5, 0, 0.1, 0xc09a38]],
  cloths: [['Y', 4.35, 7.4, 2.85, 0.8, 0.3, 0xa39b8e]],
  boards: [['Y', 0.8, 1.7, 0, 2.3, 0.05, 'door'], ['Y', 0.6, 1.75, 3, 3.5, 0.05, 'slot'], ['Y', 1.8, 4.1, 2.45, 3.95, 0.1, 'auto', 0.1], ['Y', 4.35, 7.4, 2.95, 3.75, 0.1, 'dark', 0.1], ['Y', 5.9, 6.4, 1.6, 2, 0.1, 'no', 0.1]],
  pictures: {
    door: [70, 170, (g, w, h) => { ground(g, w, h, '#5c2c18'), (g.strokeStyle = '#3d1c0f'), (g.lineWidth = 4), g.strokeRect(10, 12, w - 20, 66), g.strokeRect(10, 90, w - 20, 66); }], slot: [40, 18, (g, w, h) => ground(g, w, h, '#33302a')],
    auto: [240, 156, (g, w, h) => { ground(g, w, h, '#b7a98f'), says(g, 'ΑΝΤΑΛΛΑΚΤΙΚΑ', w / 2, h * 0.12, w * 0.8, 'plain', 22, '#8c3b34'), says(g, 'ΑΥΤΟΚΙΝΗΤΩΝ', w / 2, h * 0.27, w * 0.7, 'plain', 20, '#8c3b34'), (g.fillStyle = '#d9d5ca'), g.fillRect(8, h * 0.37, w - 16, h * 0.24), says(g, 'AUTOPARTS', w / 2, h * 0.5, w * 0.8, 'plain', 28, '#23262e'); for (const x of [0.16, 0.82]) (g.fillStyle = '#28427e'), g.beginPath(), g.ellipse(w * x, h * 0.76, 27, 13, 0, 0, 7), g.fill(); says(g, 'Ford', w * 0.82, h * 0.765, 40, 'brush', 17, '#eef'), (g.fillStyle = '#6c6456'), g.fillRect(w * 0.1, h * 0.92, w * 0.8, 4); }],
    dark: [310, 82, (g, w, h) => { ground(g, w, h, '#3c2a26'), says(g, 'AUTOPARTS', w * 0.58, h * 0.3, w * 0.7, 'plain', 33, '#a8483a'), (g.fillStyle = '#a37b5c'), g.fillRect(w * 0.24, h * 0.58, w * 0.68, 5), g.fillRect(w * 0.24, h * 0.76, w * 0.68, 5), (g.strokeStyle = '#c4b8a4'), (g.lineWidth = 4), g.beginPath(), g.arc(w * 0.11, h * 0.5, 22, 0, 7), g.stroke(); }], no: plate(55, 44, '#a81c26', [['47', 0.54, 'plain', 28, '#f4efe9']]),
  },
  street: [['mulberry', 'Y', 8.1, 2.4, 0.8], ...[1, 6, 11, 16].map((u) => ['clear', 'Y', u, 7, 3.6, 'tree'])],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_33': { 1346: low, 22007: bake, 2396: grey, 2394: yellow }, '15_34': { 23575: parts } };
