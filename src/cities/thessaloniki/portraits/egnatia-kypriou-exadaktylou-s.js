// Εγνατία, south side from Χαραλάμπους Κυπρίου to the hotel Colombo, measured on panoramas of Monday 4 May and Tuesday 11 August 2026 (mapillary 1732165794758775, 1571809141151242, 1617167826643675, 976397815453732, 1109880185035690, 2512843849238448, 4580203635598294, 2372347239919331).
import { BIG, CLOTHES, OFFICE, SMALL, entrance, ground, plate, says } from './draw.js';

const AT = [705, -90];
const box = (u0, u1, y0, y1, o, col, o0 = 0) => ['N', u0, u1, y0, y1, o0, o, col];
const pane = (u0, u1, y0, y1, room, n = 1, storey = 0, o = 0.05) => ['N', u0, u1, y0, y1, o, BIG, room, n, storey];
/** Paper on the glass of an empty shop, torn and pasted over: patches of colour, for what it announced is over. */
const pasted = (seed) => [170, 110, (g, w, h) => {
  ground(g, w, h, '#b9b2a4');
  for (let k = 0; k < 46; k++) { const r = (n) => { const v = Math.sin(seed * 91 + k * 12.9 + n * 78.2) * 43758.5; return v - Math.floor(v); }; (g.fillStyle = ['#e9e4d8', '#ddd6c6', '#c9553f', '#e2c14c', '#8f8b84', '#efe9df', '#6f8a5c', '#d9a08e'][Math.floor(r(1) * 8)]), g.fillRect(r(2) * w - 8, r(3) * h * 0.95, 12 + r(4) * 22, 9 + r(5) * 20), (g.fillStyle = 'rgba(50,46,44,.5)'), g.fillRect(r(2) * w - 4, r(3) * h * 0.95 + 5, 9, 2); }
}];

// ---- the hotel Colombo
const G1 = 5, H1 = 3.8, SAND = 0xe9e0c6, SLATE = 0xaab0b6, black = entrance('N', 13.7, 15.9, 3.6, { wood: 0x242424, glass: 0.4, light: 0.9, jamb: 0x9c9890 }), T = G1 + 3 * H1;
const hotel = {
  name: 'egnatia-kypriou-exadaktylou-s hotel', at: AT, seed: 31583, levels: 4, gf: G1, fh: H1, back: 0, first: 9, paint: SAND, worn: 0.25,
  ring: [[9.3, 15.9, 1], [23.4, 25.4, 1], [17.4, 34.2, 1], [0.3, 36.6, 0], [-0.1, 28.3, 0]], frames: { N: { wall: 0 }, E: { wall: 1 }, S: { wall: 2 } }, storeys: { 0: [[17.01, 'blind']], 1: [[10.65, 'blind']], 2: [[17.27, 'blind']] },
  plain: [['N', 0, null, -0.8, G1, 0, 0xcfc7b2], ['E', 0, null, -0.8, G1, 0, 0xbfc1c1], ['S', 0, null, -0.8, G1, 0, 0xcfc7b2]],
  panes: [
    ...black.panes, pane(1.4, 3.7, 0.4, 2.3, CLOTHES, 2), pane(4.75, 8.1, 0.1, 3.3, CLOTHES, 3), pane(9.4, 12.1, 0.8, 2.9, SMALL, 2), pane(12.2, 13.1, 0.1, 2.9, SMALL), ['E', 1, 9.4, 0.4, 2.9, 0.05, BIG, CLOTHES, 5],
    ...[0, 1, 2].flatMap((k) => [...[2.1, 4, 5.9].map((u) => pane(u, u + 1.1, G1 + H1 * k + 0.15, G1 + H1 * k + 2.7, OFFICE, 2, k + 1)), pane(10, 11.7, G1 + H1 * k + 0.9, G1 + H1 * k + 2.6, OFFICE, 2, k + 1, 0.4), pane(14.5, 15.7, G1 + H1 * k + 0.15, G1 + H1 * k + 2.6, OFFICE, 2, k + 1), ...[1.5, 4.7, 7.7].map((u) => ['E', u, u + 1.3, G1 + H1 * k + 0.7, G1 + H1 * k + 2.6, 0.05, BIG, OFFICE, 2, k + 1]), ...[2, 6, 10, 14].map((u) => ['S', u, u + 1.3, G1 + H1 * k + 0.7, G1 + H1 * k + 2.6, 0.05, BIG, OFFICE, 2, k + 1])]),
  ],
  boxes: [
    ...black.boxes, box(-1.1, 17.01, G1 - 0.35, G1, 1.1, 0xdcd8cc), ['E', 0, 11.7, G1 - 0.35, G1, 0, 1.1, 0xdcd8cc], box(8.9, 13, G1, T + 2.4, 0.35, SAND), ...[9, 12.5].map((u) => box(u, u + 0.35, G1, T + 2.4, 0.45, SLATE)), ...[0.15, 0.65, 8.2].map((u) => box(u, u + 0.28, G1, T, 0.12, SLATE)), box(16.6, 16.85, G1, T, 0.12, SLATE), ['E', 10.1, 10.4, G1, T, 0, 0.12, SLATE],
    box(-1.5, 17.01, T - 0.05, T + 0.25, 1.5, 0xd6cfbd), ['E', 0, 12.1, T - 0.05, T + 0.25, 0, 1.5, 0xd6cfbd], ['N', 8.9, 13, T, T + 2.4, -7, 0, SAND], ['N', 7.7, 14.2, T + 2.4, T + 2.65, -8, 1.6, 0xd6cfbd],
    ...[1, 2].map((k) => box(1.6, 7.6, G1 + H1 * k - 0.2, G1 + H1 * k + 0.1, 1.25, 0xece6d6)), ...[1, 2].map((k) => box(14.1, 16.1, G1 + H1 * k - 0.2, G1 + H1 * k + 0.1, 0.8, 0xece6d6)),
    box(0, 4.2, 2.75, G1 - 0.35, 0.12, 0xc3c5c5), box(0, 1.3, -0.8, 2.75, 0.12, 0xc3c5c5), box(3.8, 4.2, -0.8, 2.75, 0.12, 0xb3b6b6), box(4.3, 4.7, -0.8, G1 - 0.35, 0.15, 0xb9b6ab), box(8.2, 8.75, -0.8, G1 - 0.35, 0.2, 0xd9d0b8), box(4.7, 8.15, 3.35, 4.25, 0.12, 0x232326),
    box(8.8, 9.35, -0.8, 3.1, 0.25, 0xe2d9c0), box(13.1, 13.6, -0.8, 3.1, 0.25, 0xe2d9c0), box(8.75, 13.65, 3.1, 4.65, 0.3, 0xdfd5ba), box(8.75, 13.65, 3.05, 3.6, 0.5, 0xe6dcc3), box(9.35, 12.1, 0, 0.75, 0.1, 0x5b2f22), box(12.05, 12.2, 0, 2.95, 0.12, 0x5b2f22), box(16.1, 17.01, -0.8, G1 - 0.35, 0.2, 0x8f8c86),
  ],
  rails: [['N', -1, 8.3, G1, 1, 1.05, 'ornate', 0x2f2f2f], ['E', 5, 11.6, G1, 1, 1.05, 'ornate', 0x2f2f2f], ...[1, 2].flatMap((k) => [['N', 1.6, 7.6, G1 + H1 * k + 0.1, 0.95, 1.2, 'ornate', 0x2f2f2f], ['N', 14.1, 16.1, G1 + H1 * k + 0.1, 0.95, 0.76, 'ornate', 0x2f2f2f]])],
  boards: [['N', 1, 7, G1 + 0.1, G1 + 1.05, 1.1, 'colombo', 0.6], ['N', 0.8, 3.7, 3.1, 3.75, 0.2, 'kostas', 0.5], ['N', 4.75, 8.1, 3.38, 4.22, 0.14, 'aramac', 0.9], ['N', 9.4, 13, 3.62, 4.62, 0.32, 'oval', 0.3], ['N', 8.8, 13.6, 3.1, 3.55, 0.52, 'optics', 0.4], ['N', 9.4, 12, 2.45, 2.95, 0.08, 'red', 0.4], ['N', 13.8, 15.8, 3.85, 4.4, 0.22, 'door', 0.3], ['N', 0, 4.2, 2.75, 4.65, 0.13, 'ribs'], ['N', 1.4, 3.7, 2.3, 2.75, 0.14, 'lattice']],
  pictures: {
    colombo: [330, 52, (g, w, h) => { ground(g, w, h, '#4a4a46'), (g.fillStyle = '#c9c3b2'); for (let x = 3; x < w; x += 8) g.fillRect(x, 0, 5, h); says(g, 'COLOMBO', w / 2, h / 2 + 2, w * 0.96, 'slab', 48, '#1f7a4c', 900); }],
    kostas: plate(200, 44, '#d9dcdc', [['kostas Aslanidis', 0.54, 'plain', 25, '#3a3d42']]), aramac: plate(230, 58, '#232326', [['Aramac', 0.52, 'brush', 50, '#f2f2ef']]),
    oval: [210, 58, (g, w, h) => { ground(g, w, h, '#dfd5ba'), (g.fillStyle = '#4e2a22'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.42, h * 0.46, 0, 0, 7), g.fill(), says(g, 'ΟΠΤΙΚΑ', w / 2, h * 0.52, w * 0.56, 'slab', 27, '#d9b36a'); }],
    optics: plate(330, 32, '#e6dcc3', [['ΟΠΤΙΚΑ Β. ΑΣΠΡΟΓΕΝΗΣ', 0.55, 'plain', 23, '#4e2a22']]), red: plate(150, 30, '#c9302f', [['FURLA', 0.55, 'plain', 20, '#f6efec']]), door: plate(130, 36, '#c9c6bf', [['COLOMBO', 0.55, 'slab', 25, '#4c4a47']]),
    ribs: [84, 38, (g, w, h) => { ground(g, w, h, '#c6c8c8'), (g.fillStyle = '#989c9d'); for (let x = 2; x < w; x += 5) g.fillRect(x, 0, 2, h); }], lattice: [70, 14, (g, w, h) => { ground(g, w, h, '#b9b9b4'), (g.fillStyle = '#5d5f60'); for (let x = 1; x < w; x += 5) for (let y = 1; y < h; y += 5) g.fillRect(x, y, 3, 3); }],
  },
  glows: [['N', 2.6, 1.4, 2.6, 2.1, 2.1, 1.9], ['N', 6.4, 1.4, 3.2, 2.2, 2.1, 1.9], ['N', 10.8, 1.4, 2.8, 2.3, 1.9, 1.4]],
};
// ---- the empty shops, papered over
const portal = entrance('N', 6.6, 8.4, 3.2, { wood: 0x3b352f, glass: 0.35, light: 0.1, jamb: 0xbdb6a7 }), BROWN = 0x3d2a24;
const empty = {
  name: 'egnatia-kypriou-exadaktylou-s empty', at: AT, seed: 31582, levels: 8, gf: 4.7, fh: 3, back: 0, first: 1, paint: 0xded9cc, worn: 0.45, slab: [0.24, 0xe2ddd0], flats: { rail: 'bars', iron: 0x34332f, cloth: false },
  ring: [[-2.9, 7.7, 1], [9.3, 15.9, 0], [1.5, 26.3, 0], [-11.5, 18.6, 0]], frames: { N: { wall: 0 } }, storeys: { 0: [[0.6, 'blind'], [3.9, 'flats'], [6, 'blind'], [9.2, 'flats'], [10.6, 'blind'], [14.1, 'flats'], [14.7, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.7, 0, 0x55524d, 0.6], ['N', 6, 9, -0.8, 4.7, 0.01, 0xc3bcad, 0.6]],
  panes: [...portal.panes, pane(0.5, 3.8, 2.3, 3.6, 0, 3), pane(4.5, 5.8, 2.3, 3.6, 0), pane(9.1, 11.4, 2.3, 4, 0, 2), pane(12.1, 14.2, 2.3, 4, 0, 2)],
  boxes: [...portal.boxes, box(0, 14.73, 4.45, 4.7, 0.6, 0xcfcabd), box(0, 0.4, -0.8, 4.4, 0.2, 0x7c7972), box(3.85, 4.4, -0.8, 4.4, 0.22, 0x8b8780), box(5.9, 6.5, -0.8, 4.4, 0.25, 0xc9c2b3), box(8.45, 9, -0.8, 4.4, 0.25, 0xc9c2b3), box(6.5, 8.45, 3.4, 4.4, 0.25, 0xc9c2b3), box(0.4, 5.9, 3.65, 4.4, 0.25, 0x2b2c2f), box(11.45, 12.05, -0.8, 4.4, 0.18, BROWN), box(14.25, 14.73, -0.8, 4.4, 0.18, BROWN), box(9, 14.73, 4.1, 4.4, 0.18, BROWN), box(9, 9.12, -0.8, 4.1, 0.14, BROWN)],
  boards: [['N', 0.42, 3.83, 0, 2.3, 0.07, 'one'], ['N', 4.42, 5.88, 0, 2.2, 0.07, 'two'], ['N', 9.12, 11.44, 0, 2.3, 0.07, 'two'], ['N', 12.06, 14.24, 0, 3.2, 0.09, 'one'], ['N', 2.2, 4.8, 3.72, 4.32, 0.27, 'old', 0], ['N', 6.85, 8.15, 3.5, 4, 0.27, 'lights', 0]],
  pictures: { one: pasted(1), two: pasted(4), old: [150, 36, (g, w, h) => { ground(g, w, h, '#24262b'), (g.fillStyle = '#4c6480'); for (let k = 0; k < 7; k++) g.fillRect(16 + k * 17, 11 + (k % 2) * 3, 11, 13); }], lights: [60, 24, (g, w, h) => { ground(g, w, h, '#c9c2b3'), (g.fillStyle = '#26282a'); for (let k = 0; k < 3; k++) g.fillRect(4 + k * 19, 3, 14, 18); }] },
};
// ---- shoes, spectacles and red edges
const G3 = 4.4, TERRA = 0xa9574a, scrawled = entrance('N', 5.35, 7.05, 3, { wood: 0x3a3a39, glass: 0.5, light: 0.6, jamb: 0x4a4846 });
const shoes = {
  name: 'egnatia-kypriou-exadaktylou-s shoes', at: AT, seed: 31581, levels: 8, gf: G3, fh: 3, back: 0, first: 1, paint: 0xe4d6ae, worn: 0.25, slab: [0.36, TERRA], flats: { rail: 'bars', iron: 0x4c4742, cloth: false },
  ring: [[-15.1, -0.5, 1], [-2.9, 7.7, 0], [-11.5, 18.6, 2], [-22.2, 14, 0]], frames: { N: { wall: 0 } }, storeys: { 0: [[1.2, 'blind', { tint: 0xe6e0cf }], [13.6, 'flats'], [14.6, 'blind']] },
  plain: [['N', 0, 7.2, -0.8, G3, 0, 0x262525], ['N', 7.2, null, -0.8, G3, 0, 0xd8d0ba]],
  panes: [...scrawled.panes, pane(0.45, 3.35, 0.1, 2.95, CLOTHES, 2), pane(4.15, 5.05, 0.05, 2.95, SMALL), pane(7.6, 10.1, 0.1, 2.9, SMALL, 2), pane(11, 13.6, 0.1, 2.95, SMALL, 2)],
  boxes: [...scrawled.boxes, box(0, 14.6, G3 - 0.3, G3 - 0.05, 0.8, 0xc9c4b7), box(0.1, 5.2, 3, 3.45, 0.3, 0xb7b4ac), box(0.1, 5.2, 3.45, 4.05, 0.2, 0x151515), box(0.1, 0.42, -0.8, 3, 0.15, 0x1a1a1a), box(3.4, 4.1, -0.8, 3, 0.16, 0x1a1a1a), box(7.2, 7.55, -0.8, 3, 0.2, 0xe1dac6), box(10.15, 10.95, -0.8, 4, 0.25, 0xd6cdb4), box(13.65, 14.6, -0.8, 4, 0.25, 0xd6cdb4), box(7.25, 10.4, 3.05, 4.05, 0.25, 0xf0efec), box(10.7, 14.4, 3.05, 4.05, 0.28, 0xb9beb8)],
  boards: [['N', 0.9, 2.8, 2.4, 2.8, 0.07, 'web', 0.7], ['N', 3.42, 4.08, 0.1, 2.95, 0.18, 'artistic', 0.5], ['N', 7.3, 10.35, 3.1, 4, 0.27, 'garyfallou', 0.9], ['N', 10.75, 14.35, 3.1, 4, 0.3, 'mousa', 0.7], ['N', 9.95, 10.12, 0.8, 2.7, 0.12, 'tube', 1], ['N', 5.4, 7, 3.2, 4.05, 0.05, 'tag']],
  pictures: {
    web: plate(150, 32, '#f1f0ec', [['artistic.com.gr', 0.52, 'plain', 19, '#3b3b3b']]),
    artistic: [48, 200, (g, w, h) => { ground(g, w, h, '#161616'); [...'Artistic'].forEach((c, k) => says(g, c, w / 2, 22 + k * 21, 30, 'plain', 24, '#e9e6df', 400)); says(g, 'shoes', w / 2, h - 8, 34, 'plain', 11, '#cfccc4', 400); }],
    garyfallou: [270, 80, (g, w, h) => { ground(g, w, h, '#f1f0ed'), says(g, 'ΓΑΡΥΦΑΛΛΟΥ', w * 0.54, 30, w * 0.84, 'plain', 34, '#2d2d30', 600), says(g, 'ΟΠΤΙΚΑ', w * 0.79, 62, 82, 'plain', 19, '#2d2d30', 600), (g.fillStyle = '#d88aa0'), g.fillRect(24, 51, 160, 3); }],
    mousa: [300, 74, (g, w, h) => { ground(g, w, h, '#c6cbc4'), says(g, 'Μουσαφειρόπουλος', w / 2 + 1.5, h / 2 + 2, w * 0.92, 'plain', 34, '#7d857d', 500), says(g, 'Μουσαφειρόπουλος', w / 2, h / 2, w * 0.92, 'plain', 34, '#f4f5f1', 500); }],
    tube: [14, 100, (g, w, h) => { ground(g, w, h, '#8a7ce0'), (g.fillStyle = '#efeaff'), g.fillRect(4, 3, 6, h - 6); }],
    tag: [110, 58, (g, w, h) => { ground(g, w, h, '#3a3938'), (g.strokeStyle = '#8d8a86'), (g.lineWidth = 5); for (let k = 0; k < 5; k++) g.beginPath(), g.moveTo(10 + k * 19, 50), g.lineTo(18 + k * 19, 10), g.lineTo(26 + k * 19, 46), g.stroke(); }],
  },
  glows: [['N', 2, 1.4, 3.2, 2.2, 2.1, 1.9], ['N', 8.8, 1.4, 3.2, 2.2, 2.1, 2], ['N', 12.3, 1.4, 3.2, 2.2, 2, 1.7]],
};
// ---- the yellow one, its marble ground floor shut behind bars
const G4 = 5.6, YOLK = 0xe6d59c, SLAB = 0x5d6163, FRAME = 0xd3cdbd, open = [[0.7, 3.8], [4.2, 7], [8.3, 9.95]];
const yellow = {
  name: 'egnatia-kypriou-exadaktylou-s yellow', at: AT, seed: 30675, style: 0, levels: 8, gf: G4, fh: 3, back: 0, first: 1, paint: YOLK, worn: 0.4, slab: [0.24, 0xe9e2cf], flats: { rail: 'bars', iron: 0x3a3833, cloth: false },
  ring: [[-23.9, -6.4, 1], [-15.1, -0.5, 0], [-22.2, 14, 0], [-33.1, 8.1, 0]], frames: { N: { wall: 0 } }, storeys: { 0: [[3.6, 'flats'], [7.2, 'blind'], [10.6, 'flats']] },
  plain: [['N', 0, null, -0.8, G4, 0, YOLK, 0.5]],
  panes: [pane(1.2, 2.4, 4.65, 5.3, 0), pane(7.6, 9, 4.65, 5.3, 0), ...[0, 1, 2, 3, 4, 5, 6].map((k) => pane(4.5, 6.3, G4 + 3 * k + 0.8, G4 + 3 * k + 2.4, OFFICE, 2, k + 1, 0.65))],
  boxes: [box(3.6, 7.2, G4, G4 + 21, 0.6, 0xece4cd), box(0, 10.62, 3.3, 4.4, 0.12, SLAB), ...[[0, 0.55], [3.95, 4.05], [7.15, 8.15], [10.1, 10.62]].map(([a, z]) => box(a, z, -0.8, 3.3, 0.12, SLAB)), ...open.flatMap(([a, z]) => [box(a - 0.15, z + 0.15, 3.05, 3.25, 0.2, FRAME), box(a - 0.15, a, -0.8, 3.05, 0.2, FRAME), box(z, z + 0.15, -0.8, 3.05, 0.2, FRAME)]), box(7.3, 8, 0, 1, 0.3, 0x6f6c64)],
  boards: [...open.map(([a, z], k) => ['N', a, z, 0, 3.05, 0.06, k < 2 ? 'grate' : 'narrow']), ['N', 7.3, 8, 1.3, 2.5, 0.14, 'sheets']],
  pictures: {
    grate: [150, 150, (g, w, h) => { ground(g, w, h, '#1d2124'), (g.fillStyle = '#6a7274'); for (let y = 3; y < h; y += 8) g.fillRect(0, y, w, 4); (g.fillStyle = '#4c5456'); for (const x of [0, 0.25, 0.49, 0.74, 0.97]) g.fillRect(x * w, 0, 5, h); }],
    narrow: [80, 150, (g, w, h) => { ground(g, w, h, '#1d2124'), (g.fillStyle = '#6a7274'); for (let y = 3; y < h; y += 8) g.fillRect(0, y, w, 4); (g.fillStyle = '#4c5456'), g.fillRect(w / 2 - 3, 0, 6, h); }],
    sheets: [50, 84, (g, w, h) => { ground(g, w, h, '#6b6d6d'), (g.fillStyle = '#d9d5cb'), g.fillRect(3, 3, 44, 24), g.fillRect(3, 32, 20, 46), g.fillRect(27, 32, 20, 46), (g.fillStyle = '#56545c'), g.fillRect(8, 9, 34, 12), g.fillRect(6, 38, 14, 20), g.fillRect(30, 38, 14, 20); }],
  },
};
// ---- Flying Tiger on the corner of Χαραλάμπους Κυπρίου
const G5 = 4.2, DARK = 0x222222, hall = entrance('N', 1.2, 2.95, 2.8, { wood: 0x2d2b2a, glass: 0.3, light: 0.5, jamb: null });
const decks = [2, 3, 4, 5, 6, 7, 8].map((k) => [k, G5 + 3 * (k - 1)]);
const tiger = {
  name: 'egnatia-kypriou-exadaktylou-s tiger', at: [678, -99], seed: 31580, levels: 9, gf: G5, fh: 3, back: 0, first: 9, paint: 0xd9d8d2, worn: 0.3,
  ring: [[-6.1, 17.1, 0], [-14.8, 12.3, 1], [-4.3, -2.4, 1], [3.1, 2.6, 0]], frames: { N: { wall: 2 }, W: { wall: 1 } }, storeys: { 2: [[8.92, 'blind']], 1: [[18.06, 'blind']] },
  plain: [['N', 0, null, -0.8, G5, 0, 0x54575a], ['W', 0, null, -0.8, G5, 0, DARK], ['N', 0, null, G5, G5 + 3, 0.03, 0x4a4d50], ['W', 0, null, G5, G5 + 3, 0.03, 0x4a4d50]],
  panes: [...hall.panes, pane(3.6, 5.6, 0.7, 2.75, SMALL, 2), pane(6.3, 8.4, 0.05, 2.6, SMALL, 2), ['W', 0.8, 5.4, 0.7, 2.75, 0.05, BIG, SMALL, 3], ['W', 6.4, 11, 0.7, 2.75, 0.05, BIG, SMALL, 3], pane(0.4, 2.6, G5 + 0.6, G5 + 2.6, OFFICE, 2, 1, 0.08), ['W', 0.5, 17.4, G5 + 0.6, G5 + 2.6, 0.08, BIG, OFFICE, 8, 1], ...decks.flatMap(([k, y]) => [pane(0.7, 7.6, y + 0.1, y + 2.4, OFFICE, 4, k), ['W', 1.4, 16.6, y + 0.1, y + 2.4, 0.05, BIG, OFFICE, 8, k]])],
  rails: decks.flatMap(([, y]) => [['N', 0.2, 10.1, y + 0.2, 0.9, 1.2, 'bars', 0x3b3d3e], ['W', -1.2, 16.8, y + 0.2, 0.9, 1.15, 'bars', 0x3b3d3e]]),
  boxes: [...decks.flatMap(([, y]) => [box(0.2, 10.12, y - 0.2, y + 0.2, 1.25, 0xdddcd6), ['W', 0, 16.8, y - 0.2, y + 0.2, 0, 1.2, 0xdddcd6]]), ...hall.boxes, box(-1.3, 8.92 + 1.2, 3.3, G5, 1.3, 0x6d7073), ['W', -1.3, 18.06, 3.3, G5, 0, 1.2, 0x6d7073], box(0.1, 0.6, -0.8, 3.3, 0.15, 0x8c857a), box(3, 3.4, -0.8, 3.3, 0.15, 0xb6a98f), box(3.4, 8.92, 2.75, 3.3, 0.12, DARK), box(3.4, 3.55, -0.8, 2.75, 0.12, DARK), box(5.65, 6.25, -0.8, 2.75, 0.14, DARK), box(8.45, 8.92, -0.8, 2.75, 0.14, DARK), box(3.55, 5.65, 0, 0.65, 0.1, 0x9fae9f)],
  boards: [['N', 5.9, 8.8, 2.6, 3.28, 0.2, 'tiger', 0.9], ['N', 3.6, 5.6, 0.1, 0.6, 0.12, 'low', 0.2], ['N', 2.9, 5.5, G5 + 0.5, G5 + 2.7, 0.08, 'flower', 0.15], ['N', 6, 8.6, G5 + 0.5, G5 + 2.7, 0.08, 'fruit', 0.15]],
  pictures: {
    tiger: [260, 62, (g, w, h) => { ground(g, w, h, '#222222'), says(g, 'flying tiger', w / 2, 23, w * 0.92, 'round', 40, '#f6f5f1', 900), says(g, 'copenhagen', w / 2, 51, w * 0.5, 'round', 17, '#f6f5f1'); }],
    low: plate(120, 28, '#9fae9f', [['flying tiger', 0.5, 'round', 17, '#26332c']]),
    flower: [120, 100, (g, w, h) => { ground(g, w, h, '#efece4'); for (let k = 0; k < 11; k++) (g.fillStyle = ['#d8452f', '#e98a2c', '#7d2f4c', '#f0b63c'][k % 4]), g.beginPath(), g.ellipse(60 + 27 * Math.cos(k * 0.57), 62 + 24 * Math.sin(k * 0.57), 21, 9, k * 0.57, 0, 7), g.fill(); (g.fillStyle = '#5a2430'), g.beginPath(), g.arc(60, 60, 14, 0, 7), g.fill(); }],
    fruit: [120, 100, (g, w, h) => { ground(g, w, h, '#efece4'), (g.fillStyle = '#d93a26'), g.beginPath(), g.arc(60, 60, 31, 0, 7), g.fill(), (g.fillStyle = '#e8644a'), g.beginPath(), g.arc(50, 48, 11, 0, 7), g.fill(), (g.fillStyle = '#4f7a3c'), g.fillRect(56, 18, 7, 16); }],
  },
  glows: [['N', 4.6, 1.4, 2.8, 2.2, 2.1, 1.8], ['N', 7.4, 1.4, 3.2, 2.3, 2.1, 1.8]],
};
export const PORTRAITS = { '23_26': { 31583: hotel, 31582: empty, 31581: shoes, 30675: yellow, 31580: tiger } };
