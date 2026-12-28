// Ερατοσθένους with Αρριανού, by the little park. Measured on Mapillary 734047391223014, 587788806136274, 617394176396922, 1131025584431924, 155959063686502, 763035521481026 and 772202017449142 (July 2022),
// 7599083293497597 (May 2022), 1844745479066076 and 1143376446429311 (March 2022), 3320970198173315 and 1210211916398831 (February 2022).
// Two photos each put the corner of the hairdresser's house some two metres further in than the map has it: its ring is drawn back there.
import { BIG, CAFE, DOOR, SHOP, WINDOW, ground, plate, says } from './draw.js';

const AT = [659, 612];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const net = (g, x, y, w, h, step, col) => { g.save(), g.beginPath(), g.rect(x, y, w, h), g.clip(), (g.strokeStyle = col), (g.lineWidth = 1.5), g.beginPath(); for (let k = -h; k < w; k += step) g.moveTo(x + k, y), g.lineTo(x + k + h, y + h), g.moveTo(x + k + h, y), g.lineTo(x + k, y + h); g.stroke(), g.restore(); };
const leaves = (g, n, seed, box, cols, r0) => { const r = dice(seed); for (let k = 0; k < n; k++) (g.fillStyle = cols[k % cols.length]), g.beginPath(), g.ellipse(box[0] + box[2] * r(), box[1] + box[3] * r(), r0 * (0.6 + r()), r0 * 0.6, 3 * r(), 0, 7), g.fill(); };

function vivi(g, w, h) {
  ground(g, w, h, '#1b1d1f'); const s = h * 0.33;
  (g.fillStyle = '#2c2a2b'), g.fillRect(0, 0, w, s), (g.fillStyle = '#12a5a4'), g.fillRect(0, s * 0.68, w, s * 0.32);
  (g.strokeStyle = '#d8dcda'), (g.lineWidth = 8), g.beginPath(), g.arc(w * 0.2, s * 0.4, s * 0.25, 0, 7), g.stroke(), (g.fillStyle = '#12a5a4'), g.fill(), says(g, 'V', w * 0.2, s * 0.42, 60, 'plain', s * 0.36, '#fff');
  says(g, 'Vivi', w * 0.82, s * 0.36, w * 0.3, 'plain', s * 0.36, '#e8e8e4', 400), says(g, 'coiffure + manicure', w * 0.5, s * 0.84, w * 0.94, 'plain', s * 0.22, '#f2fbfa');
  const f = g.createLinearGradient(0, s, w * 0.5, h * 0.62); f.addColorStop(0, '#e3b49b'), f.addColorStop(0.5, '#a5584a'), f.addColorStop(1, '#ddc0b0'), (g.fillStyle = f), g.fillRect(4, s + 4, w * 0.52, h * 0.27);
  (g.fillStyle = '#d9d5cb'), g.fillRect(4, h * 0.61, w * 0.52, h * 0.03), (g.fillStyle = '#2d3335'), g.fillRect(4, h * 0.65, w * 0.52, h * 0.32);
  (g.strokeStyle = '#c9ccca'), (g.lineWidth = 7), g.strokeRect(w * 0.6, h * 0.42, w * 0.37, h * 0.57), (g.fillStyle = 'rgba(190,210,212,.25)'), g.fillRect(w * 0.64, h * 0.46, w * 0.12, h * 0.5), (g.fillStyle = '#e4e4e0'), g.beginPath(), g.arc(w * 0.84, h * 0.72, 11, 0, 7), g.fill();
}
function shut(g, w, h) { // sheets of paper and scribble behind the grille
  ground(g, w, h, '#23282a'); const r = dice(9);
  for (let k = 0; k < 60; k++) (g.fillStyle = ['#a8512f', '#3f7f78', '#8d8f88', '#54616a', '#c7703a'][k % 5]), g.fillRect(w * r(), h * (0.38 + 0.6 * r()), 12 + 28 * r(), 7 + 16 * r());
  (g.fillStyle = 'rgba(30,36,38,.35)'), g.fillRect(0, 0, w, h), net(g, 0, h * 0.2, w, h * 0.8, 12, 'rgba(205,208,204,.6)');
  (g.fillStyle = '#c4c4bd'), g.fillRect(w * 0.6, 0, 7, h), g.fillRect(0, h * 0.18, w, 7), g.fillRect(0, 0, w, 5), g.fillRect(0, 0, 5, h), g.fillRect(w - 5, 0, 5, h);
}
function sheets(g, w, h) {
  ground(g, w, h, '#1d2325'), (g.fillStyle = '#6c7a78'), g.fillRect(w * 0.48, 0, 6, h);
  for (let x = 0; x < w * 0.84; x += 9) (g.fillStyle = '#b9bfc0'), g.fillRect(x, h * 0.27, 5, h), (g.fillStyle = '#868e91'), g.fillRect(x + 5, h * 0.27, 4, h);
  (g.strokeStyle = '#75877f'), (g.lineWidth = 9), g.strokeRect(4, 4, w - 8, h);
}
function entrance(g, w, h) {
  ground(g, w, h, '#d5cfc3'), (g.strokeStyle = '#aaa294'), (g.lineWidth = 3), g.strokeRect(6, 6, w - 12, h), (g.fillStyle = '#4b4c46'), g.fillRect(w * 0.16, h * 0.13, w * 0.68, h * 0.87);
  (g.fillStyle = '#20262a'); for (const x of [0.2, 0.52]) g.fillRect(w * x, h * 0.36, w * 0.28, h * 0.6); g.fillRect(w * 0.2, h * 0.16, w * 0.6, h * 0.17);
  (g.fillStyle = '#c7a65b'), g.fillRect(w * 0.47, h * 0.58, 4, h * 0.2), g.fillRect(w * 0.53, h * 0.58, 4, h * 0.2);
}
const grille = (g, w, h) => { ground(g, w, h, '#4a4d4c'); (g.fillStyle = '#2d3133'); for (let y = 0; y < h; y += 8) g.fillRect(0, y, w, 4); net(g, 0, 0, w, h, 13, 'rgba(190,190,182,.4)'); (g.fillStyle = '#9b988e'), g.fillRect(w * 0.49, 0, 7, h); };
function belly(g, w, h) { // window bars that swell out at the foot
  ground(g, w, h, '#23282b'), (g.fillStyle = '#5a5f5e'), g.fillRect(w * 0.49, 0, 4, h), (g.strokeStyle = '#e4e1d8'), (g.lineWidth = 4);
  for (let k = 0; k < 9; k++) { const x = w * (0.05 + 0.1125 * k); g.beginPath(), g.moveTo(x, 0), g.bezierCurveTo(x + 9, h * 0.35, x - 13, h * 0.6, x, h), g.stroke(); }
  g.beginPath(), g.moveTo(0, 5), g.lineTo(w, 5), g.moveTo(0, h - 5), g.lineTo(w, h - 5), g.stroke();
}
const fan = (g, w, h) => { ground(g, w, h, '#d9d8d1'); (g.fillStyle = '#6d706e'), g.beginPath(), g.arc(w * 0.4, h / 2, h * 0.4, 0, 7), g.fill(), (g.fillStyle = '#b9bab4'), g.beginPath(), g.arc(w * 0.4, h / 2, h * 0.12, 0, 7), g.fill(); };
const slats = (g, w, h) => { ground(g, w, h, '#5d3b35'); (g.fillStyle = '#47291f'); for (let y = 2; y < h; y += 6) g.fillRect(0, y, w, 2); (g.strokeStyle = '#d8d2c5'), (g.lineWidth = 5), g.strokeRect(0, 0, w, h); };
const sign = (a) => plate(110, 74, '#1f4a94', [[a, 0.42, 'plain', 17, '#f1f3f5']]);

const PALE = 0xd8d1c3, WINE = 0x2f6b55;
const units = (front, list) => list.map(([u, y]) => [front, u, u + 0.9, y, y + 0.65, 0, 0.32, 0xd2d1ca]);
const faces = (front, list) => list.map(([u, y]) => [front, u + 0.02, u + 0.88, y + 0.02, y + 0.63, 0.35, 'fan']);
const E_AC = [[4.6, 3.75]], R_AC = [[5.1, 3.3], [7.2, 3.3], [6.9, 5.1], [8.9, 5.1], [11.4, 5.9]];
const hair = {
  name: 'eratosthenous-arrianou vivi', at: AT, seed: 2098, levels: 6, gf: 4.6, fh: 3.1, back: 1, first: 1, sun: true, paint: PALE, slab: [0.2, 0xd9d4c8],
  ring: [[18.8, -17.9, 1], [2.6, -8.5, 1], [-4.6, -18.9, 0], [4.3, -25.2, 2], [7.1, -21.1, 2], [9.2, -22.5, 2], [8.2, -24, 2], [12.5, -27, 0]],
  frames: { R: { wall: 0 }, E: { wall: 1 } }, flats: { rail: 'ornate', iron: 0xd3cfc4, cloth: WINE, stripes: false }, worn: 0.25,
  storeys: { 0: [[4.3, 'flats'], [11.2, 'blind'], [18.73, 'flats']], 1: [[6.3, 'flats'], [9.3, 'blind'], [12.65, 'flats']] },
  plain: [['E', 0, null, -0.8, 4.6, 0, 0xcfc7b8], ['R', 0, null, -0.8, 4.6, 0, 0xd3ccbe]],
  panes: [0, 1, 2, 3].flatMap((k) => [['E', 7.1, 8.5, 4.6 + 3.1 * k, 7.6 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1], ['R', 5.5, 6.9, 4.6 + 3.1 * k, 7.6 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1], ['R', 8.8, 10.2, 4.6 + 3.1 * k, 7.6 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1]]),
  boxes: [['E', 2.95, 3.33, -0.8, 4.3, 0, 0.12, 0x2b7f8e], ['E', 6.2, 8.6, 3.35, 3.55, 0, 0.18, 0xddd8cc], ['R', 10.5, 10.62, 0, 16.9, 0, 0.12, 0xb9b3a6], ['E', 0.02, 0.14, 0, 16.9, 0, 0.12, 0xb9b3a6],
    ['R', 11.05, 11.5, 1.1, 1.7, 0, 0.16, 0xb5b0a4], ['R', 11.05, 11.45, 2, 2.5, 0, 0.16, 0xa9a498], ...units('E', E_AC), ...units('R', R_AC)],
  boards: [['E', 0.18, 2.93, 0, 3.6, 0.06, 'shut', 0], ['E', 3.36, 5.95, 0, 3.6, 0.06, 'vivi', 0.25], ['E', 6.3, 8.5, 0, 3.33, 0.06, 'entrance', 0.05], ['E', 9.4, 12.1, 0, 3.25, 0.06, 'sheets'], ['E', 12.17, 12.62, 2.2, 2.52, 0.05, 'sign'],
    ['R', 0.8, 4.7, 0, 3.1, 0.06, 'grille'], ['R', 5.2, 6.3, 0, 2.65, 0.06, 'grey'], ['R', 8.9, 10.4, 1.1, 2.5, 0.08, 'belly'], ['R', 12.5, 14.1, 1.1, 2.5, 0.08, 'belly'], ['R', 15.3, 16.1, 1.7, 2.5, 0.08, 'belly'], ['R', 16.6, 17.4, 1.7, 2.5, 0.08, 'belly'], ...faces('E', E_AC), ...faces('R', R_AC)],
  // the green island across Αρριανού has a hedge behind a low railing at the kerb
  rails: [['R', 7, 17.5, 0, 0.8, 9.5, 'bars', 0x4c5a4c]],
  street: [7.4, 8.9, 10.4, 11.9, 13.4, 14.9, 16.4].map((u, k) => ['bush', 'R', u, 11.2, 0.9 + 0.1 * (k % 3)]),
  cloths: [['E', 0.4, 6, 10.55, 1.5, 0.8, WINE], ['E', 0.4, 6, 16.75, 1.4, 0.5, WINE], ['E', 9.6, 12.4, 13.65, 1.5, 0.9, 0x3a7a62], ['R', 11.6, 18.3, 10.55, 1.5, 0.9, WINE], ['R', 0.4, 4, 13.65, 1.5, 1, 0x3a7a62], ['R', 0.4, 4, 16.75, 1.5, 0.8, WINE]],
  pictures: { vivi: [286, 396, vivi], shut: [280, 366, shut], sheets: [250, 300, sheets], entrance: [200, 300, entrance], grille: [300, 240, grille], belly: [150, 140, belly], grey: plate(40, 90, '#8f8c84', []), fan: [70, 50, fan], sign: sign('ΕΡΑΤΟΣΘΕΝΟΥΣ') },
  glows: [['E', 4.7, 1.2, 2.4, 1.8, 1.9, 0.9]],
};

const CREAM = 0xd6d0c1, BAYS = [[1.95, 5.8], [9.3, 13.25]], UP = [0, 1, 2].map((k) => 4.1 + 3.3 * k);
function posters(g, w, h) {
  ground(g, w, h, '#15191b'); (g.fillStyle = 'rgba(150,170,165,.16)'), g.fillRect(w * 0.3, 0, w * 0.2, h); const cols = ['#b9a04a', '#5e8c74', '#c9cdc8', '#b8573c', '#e0c332', '#d8d5ca'];
  cols.forEach((c, k) => ((g.fillStyle = c), g.fillRect(w * (0.07 + 0.15 * k), h * 0.62, w * 0.1, h * 0.17), (g.fillStyle = 'rgba(20,20,20,.55)'), g.fillRect(w * (0.085 + 0.15 * k), h * 0.66, w * 0.07, 3), g.fillRect(w * (0.085 + 0.15 * k), h * 0.71, w * 0.05, 3)));
  (g.strokeStyle = '#26443c'), (g.lineWidth = 9), g.strokeRect(0, 0, w, h);
}
function brass(g, w, h) {
  ground(g, w, h, '#6b6252'); for (const x of [0.05, 0.53]) (g.fillStyle = '#2b2c2a'), g.fillRect(w * x, h * 0.05, w * 0.42, h * 0.9);
  (g.fillStyle = '#c07d3a'), g.fillRect(w * 0.57, h * 0.12, w * 0.32, h * 0.6), (g.fillStyle = '#7e4a1e'); for (let y = 0.16; y < 0.68; y += 0.06) g.fillRect(w * 0.6, h * y, w * (0.16 + (y * 7 % 1) * 0.1), 4);
}
const bay = {
  name: 'eratosthenous-arrianou bays', at: AT, seed: 17263, levels: 5, gf: 4.1, fh: 3.3, back: 1, first: 1, sun: true, paint: CREAM, slab: [0.22, 0xd2ccbd],
  ring: [[-17.7, -15.1, 1], [-7.9, -2.3, 1], [-14.1, 2.9, 0], [-20.4, -4.2, 0], [-26.2, -7.8, 0]],
  frames: { E: { wall: 0 }, P: { wall: 1 } }, flats: { rail: 'wall', iron: 0xcfc9ba, cloth: false }, worn: 0.3,
  storeys: { 0: [[1.95, 'flats'], [5.8, 'blind'], [9.3, 'flats'], [13.25, 'blind'], [16.12, 'flats']], 1: [[8.09, 'flats']] },
  plain: [['E', 0, null, -0.8, 4.1, 0, 0xb7b0a2], ['P', 0, null, -0.8, 4.1, 0, 0xbdb5a5]],
  panes: [['E', 0.15, 1.2, 0.1, 2.7, 0.05, DOOR], ['E', 0.15, 1.2, 2.95, 3.55, 0.05, SHOP, CAFE], ['E', 1.7, 3.5, 2.95, 3.55, 0.05, SHOP, CAFE], ['E', 3.9, 7, 2.95, 3.55, 0.05, SHOP, CAFE], ['E', 1.7, 3.5, 0.2, 2.75, 0.05, BIG, CAFE], ['E', 11.3, 12.75, 0, 3.05, 0.09, DOOR], ['P', 3.8, 7.4, 0.2, 3.2, 0.05, BIG, CAFE, 2]],
  boxes: [...BAYS.map(([a, z]) => ['E', a, z, 3.95, 14.1, 0, 1.15, CREAM]), ['E', 10.95, 13.1, -0.6, 3.4, 0, 0.05, 0xc4bdae], ['E', 0, 16.12, 3.62, 3.72, 0, 0.1, 0x8d877b], ['E', 1.25, 1.6, -0.8, 3.62, 0, 0.1, 0xc9c2b3], ['E', 3.55, 3.85, -0.8, 3.62, 0, 0.1, 0xc9c2b3], ['E', 10, 10.8, -0.5, 1.95, 0, 0.04, 0x25282a], ['E', 15, 15.9, 3, 3.6, 0, 0.32, 0xd2d1ca],
    ['E', 3.4, 16.12, 17.3, 17.5, -1.6, 0.3, 0x7d3f33]],
  rails: [...BAYS.map(([a, z]) => ['E', a, z, 14.1, 0.8, 1.05, 'bars', 0x4a403a])],
  boards: [['E', 3.9, 7, 0.2, 2.75, 0.06, 'posters', 0.15], ['E', 7.4, 9.55, 0, 2.85, 0.06, 'brass'], ['E', 14.2, 15.6, 1.5, 2.9, 0.06, 'slats'], ['E', 15.02, 15.88, 3.02, 3.58, 0.35, 'fan'], ...UP.flatMap((y) => BAYS.map(([a]) => ['E', a + 1.05, a + 2.85, y + 0.95, y + 2.6, 1.18, 'slats']))],
  // the park beside it: a wood of evergreen trees (the mulberry of the game stands bare in winter) with bushes under them, down to the kerb
  street: [['clear', 'P', 4, 7, 9, 'tree'], ['thicket', 'P', 3.4, 5.6, 0.9], ['orange', 'P', 8.4, 3, 1.7], ['orange', 'P', 0.8, 7.6, 1.6], ['orange', 'P', 6.2, 9, 1.8], ['orange', 'P', 9, 6.8, 1.8], ['orange', 'P', 9, 10.8, 1.8], ['orange', 'P', 2.4, 11.5, 1.6], ['orange', 'P', 8.8, 15, 1.7], ['orange', 'P', 5.6, 16, 1.5],
    ['bush', 'P', 9.6, 4.9, 1.1], ['bush', 'P', 9.6, 8.8, 1.1], ['bush', 'P', 9.6, 12.9, 1.1], ['bush', 'P', 7, 5.6, 1.2], ['bush', 'P', 4.6, 12.4, 1.1]],
  pictures: { posters: [310, 255, posters], brass: [190, 252, brass], slats: [140, 130, slats], fan: [70, 50, fan] },
  glows: [['E', 3.5, 1.2, 2.6, 3, 1.8, 1], ['P', 5.6, 1.2, 2.6, 2.4, 1.8, 1]],
};

const LIME = 0xd9d8d2, BRICK = 0xa8503f;
function panes(g, w, h) { ground(g, w, h, '#2f2b28'), (g.fillStyle = '#14181b'), g.fillRect(12, 12, w - 24, h - 24), (g.fillStyle = 'rgba(190,190,180,.3)'), g.beginPath(), g.moveTo(w * 0.12, 12), g.quadraticCurveTo(w * 0.32, h * 0.5, w * 0.12, h - 12), g.lineTo(12, h - 12), g.lineTo(12, 12), g.moveTo(w * 0.86, 12), g.quadraticCurveTo(w * 0.66, h * 0.5, w * 0.86, h - 12), g.lineTo(w - 12, h - 12), g.lineTo(w - 12, 12), g.fill(), (g.fillStyle = '#2f2b28'), g.fillRect(w * 0.49, 0, 8, h); }
const iron = (g, w, h) => { ground(g, w, h, '#1c2022'), (g.strokeStyle = '#7c8482'), (g.lineWidth = 2.5); for (let y = 0; y < 9; y++) for (let x = 0; x < 4; x++) g.beginPath(), g.arc(w * (0.125 + 0.25 * x), h * (0.06 + 0.1 * y), w * 0.12, 0, 7), g.stroke(); (g.fillStyle = '#26282a'), g.fillRect(0, h * 0.88, w, h * 0.12); };
const tavern = {
  name: 'eratosthenous-arrianou tavern', at: AT, seed: 17260, levels: 2, gf: 4.6, fh: 3.4, back: 0, first: 1, sun: true, paint: 0xddd8c3, slab: [0.24, BRICK],
  ring: [[-28.8, 2.7, 0], [-26.2, -7.8, 0], [-20.4, -4.2, 0], [-14.1, 2.9, 1], [-20.3, 6.6, 1]],
  frames: { C: { wall: 3 }, T: { wall: 4 } }, flats: { rail: 'bars', iron: 0x6a6b62, cloth: false }, worn: 0.2, storeys: { 3: [[7.22, 'flats']], 4: [[9.35, 'flats']] },
  plain: [['C', 0, null, -0.8, 4.6, 0, 0xcdb98f], ['T', 0, null, -0.8, 4.6, 0, LIME]],
  panes: [['C', 0.6, 3.2, 0, 2.8, 0.05, BIG, CAFE], ['C', 4, 6.6, 0, 2.8, 0.05, BIG, CAFE]],
  boxes: [['T', 6.3, 7.4, 3.4, 4.1, 0, 0.34, 0xd6d6d0], ['T', 0, 9.35, 2.98, 3.04, 0, 0.05, 0xc3c2bc], ...[[1, 2.2], [4.4, 2.4], [2.7, 4.6]].map(([u, o]) => ['C', u, u + 1.2, 0.68, 0.76, o, o + 0.9, 0xc9ced2]), ...[[1.5, 2.6], [4.9, 2.8], [3.2, 5]].map(([u, o]) => ['C', u, u + 0.12, -0.2, 0.68, o, o + 0.12, 0x8a7f68])],
  boards: [['T', 0.1, 1.1, 0, 2.8, 0.06, 'iron'], ['T', 2.3, 4.8, 0.65, 2.5, 0.06, 'panes', 0.06], ['T', 5.8, 8.4, 0.65, 2.5, 0.06, 'panes', 0.06], ['T', 6.32, 7.38, 3.42, 4.08, 0.37, 'fan'], ['T', 8.5, 9.1, 2.95, 3.35, 0.07, 'sign']],
  street: [['clear', 'T', 4, 4, 4, 'tree'], ['mulberry', 'T', 1.6, 4.4, 1], ['fan', 'T', -0.7, 1.2, 0.7]],
  pictures: { panes: [240, 178, panes], iron: [90, 250, iron], fan: [70, 50, fan], sign: plate(70, 46, '#27539c', [['▬▬▬', 0.35, 'plain', 14, '#dfe6ee'], ['▬▬', 0.68, 'plain', 14, '#dfe6ee']]) },
  glows: [['C', 3.6, 1.6, 2.8, 3, 2, 1.2]],
};

const RAW = 0xd3d1ca, DECK = [0, 1, 2, 3, 4, 5].map((k) => 3.2 + 3.1 * k);
function empty(g, w, h) { const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#8d8a83'), f.addColorStop(0.27, '#6f6c66'), f.addColorStop(0.28, '#2a2523'), f.addColorStop(1, '#161413'), (g.fillStyle = f), g.fillRect(0, 0, w, h); const d = g.createLinearGradient(0, 0, 0, h); d.addColorStop(0, 'rgba(0,0,0,.45)'), d.addColorStop(0.6, 'rgba(0,0,0,0)'), d.addColorStop(1, 'rgba(150,145,135,.35)'), (g.fillStyle = d), g.fillRect(0, 0, w, h); }
const decks = {
  name: 'eratosthenous-arrianou decks', at: AT, seed: 23342, levels: 7, gf: 3.2, fh: 3.1, back: 0, first: 1, sun: false, paint: RAW, slab: [0.24, RAW],
  ring: [[3.2, -24.5, 0], [-4.6, -18.9, 1], [-9.1, -25.3, 0], [-1.4, -30.9, 0], [1.6, -33.8, 2], [4.4, -31.3, 2], [1.2, -27.2, 2]],
  frames: { G: { wall: 1 } }, worn: 0.15, storeys: { 1: [[7.82, 'blind']] },
  plain: [['G', 0, null, -0.8, 3.2, 0, 0xc6c4bd]],
  // a shell without windows: each floor is a deck that juts out over the pavement
  boxes: [...DECK.flatMap((y) => [['G', 0, 7.1, y - 0.14, y + 0.1, 0, 1.3, RAW], ['G', 0, 7.1, y + 0.1, y + 0.24, 1.12, 1.3, 0xe2e0d9]]), ['G', 0, 7.1, 21.7, 21.95, 0, 1.3, RAW], ['G', 0, 0.9, -0.8, 21.7, 0, 0.35, 0xcbc9c2], ['G', 6.1, 7.1, -0.8, 21.7, 0, 0.35, 0xcbc9c2]],
  boards: [['G', 1.1, 6, 0, 2.95, 0.06, 'empty'], ...DECK.map((y) => ['G', 1.1, 6, y + 0.12, y + 2.8, 0.06, 'empty'])],
  pictures: { empty: [180, 110, empty] },
};

const SAND = 0xdcd3b8, STRAW = 0xb09a6b;
function arbour(g, w, h) {
  ground(g, w, h, '#dcd3b8'); const m = w / 10.6;
  for (const [x, a] of [[0, 5.05], [5.5, 5.1]]) (g.fillStyle = '#171614'), g.fillRect(x * m, h * 0.06, a * m, h), net(g, x * m, h * 0.06, a * m, h * 0.16, 10, '#5a3a32');
  (g.fillStyle = '#93a096'), g.fillRect(m * 1.5, h * 0.42, m * 1.3, h * 0.58), (g.fillStyle = '#2b3230'); for (const x of [1.62, 2.2]) for (const y of [0.47, 0.64]) g.fillRect(m * x, h * y, m * 0.45, h * 0.14);
  const green = ['#2f4a2b', '#41603a', '#56733f', '#243a22']; leaves(g, 260, 5, [0, h * 0.02, m * 1.3, h * 0.65], green, 9), leaves(g, 200, 8, [m * 9.2, h * 0.02, m * 1.5, h * 0.7], green, 9), leaves(g, 160, 3, [m * 1.2, h * 0.02, m * 8, h * 0.15], green, 8), leaves(g, 210, 12, [m * 3.4, h * 0.04, m * 3.8, h * 0.26], ['#b3223f', '#cf3a5a', '#8e1a35'], 7);
}
const crest = (g, w, h) => { ground(g, w, h, '#dcd3b8'); (g.fillStyle = '#5a5238'), g.beginPath(), g.arc(w / 2, h * 0.4, h * 0.22, 0, 7), g.fill(), (g.fillStyle = '#a88b3c'), g.fillRect(w * 0.42, h * 0.08, w * 0.16, h * 0.2), g.fillRect(w * 0.4, h * 0.4, w * 0.2, h * 0.1), says(g, 'SEBASTIAN', w / 2, h * 0.8, w * 0.94, 'slab', h * 0.24, '#2e2a22'); };
const straw = {
  name: 'eratosthenous-arrianou sebastian', at: AT, seed: 17240, levels: 5, gf: 4.7, fh: 3.1, back: 0, first: 1, sun: true, paint: 0xe0dccf, slab: [0.24, 0xdedad0],
  ring: [[-12.6, 18.6, 1], [-1.4, 23.7, 0], [-9.3, 38.7, 2], [-19.5, 32.2, 2]],
  frames: { S: { wall: 0 } }, flats: { rail: 'glass', iron: 0xb4bec4, cloth: 0xe2dfd6, stripes: false }, storeys: { 0: [[12.31, 'flats']] },
  plain: [['S', 0, null, -0.8, 4.7, 0, SAND]],
  boards: [['S', 0.8, 11.4, 0, 3.75, 0.06, 'arbour', 0.08], ['S', 2.75, 3.95, 3.85, 4.4, 0.05, 'crest']],
  rounds: [['S', 8.6, 2.4, 0.07, -0.3, 2.3, 0x6b4f35], ['S', 8.6, 2.4, 1.75, 2.1, 2.4, STRAW], ['S', 8.6, 2.4, 1.3, 2.4, 2.68, 0xb9a475], ['S', 8.6, 2.4, 0.8, 2.68, 2.94, STRAW], ['S', 8.6, 2.4, 0.3, 2.94, 3.2, 0xb9a475]],
  street: [['clear', 'S', 6, 3, 5, 'tree'], ...[0.8, 2.2, 3.7, 5.2, 6.7].map((u) => ['bush', 'S', u, 4.2, 1.1]), ['bush', 'S', 3.4, 2.2, 1.1], ['bush', 'S', 5.4, 2.6, 1], ['fan', 'S', 6.4, 2, 0.6], ['lamp', 'S', 11.2, 3.4]],
  pictures: { arbour: [700, 248, arbour], crest: [150, 70, crest] },
  glows: [['S', 6, 1.4, 2.6, 4, 2, 0.9]],
};

const NET = 0x1f7f8c;
const works = {
  name: 'eratosthenous-arrianou scaffold', at: AT, seed: 17264, levels: 7, gf: 4.2, fh: 3.1, back: 0, first: 1, sun: false, paint: 0xb9b4a8, slab: [0.22, 0xb5b0a4],
  ring: [[-25.6, -25, 1], [-17.7, -15.1, 0], [-26.2, -7.8, 0], [-30.5, -12.5, 0], [-31.6, -11.6, 0], [-36.8, -16.7, 2]],
  frames: { N: { wall: 0 } }, flats: { rail: 'wall', cloth: false }, storeys: { 0: [[12.67, 'flats', { deep: 0.9 }]] },
  plain: [['N', 0, null, -0.8, 4.2, 0, 0x8f8b82]],
  panes: [['N', 2, 3, 0, 2.6, 0.05, DOOR]],
  boards: [], pictures: {},
  boxes: [0.1, 3.1, 7, 10.1, 12.5].map((u) => ['N', u, u + 0.07, -0.2, 23.4, 1.42, 1.49, 0x7a3b30]),
  rails: [['N', 0, 3.1, 1.9, 21.4, 1.4, 'net', NET], ['N', 3.1, 12.6, 0.1, 23.2, 1.4, 'net', NET]],
};

export const PORTRAITS = { '20_29': { 2098: hair, 17263: bay, 17260: tavern, 23342: decks, 17240: straw, 17264: works } };
