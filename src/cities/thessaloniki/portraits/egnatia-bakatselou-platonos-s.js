// Εγνατία between Μπακατσέλου and Πλάτωνος, south side, measured on panoramas of Tuesday 11 August 2026 (mapillary 1480726247429404, 1038484852281720, 881792148066326, 1065333053153422, 2185878815477992, 1401333925308144, 1793501148730066) and of 23 May (989887796912953, 2000320590854479).
import { BIG, CAFE, CLOTHES, OFFICE, PHARMACY, SMALL, entrance, ground, says } from './draw.js';

const up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();
/** The door of a house, lighter than `entrance`: jambs, lintel and one post before glass. */
const way = (f, a, z, h, wood, jamb = wood) => ({ panes: [[f, a, z, 0, h, 0.03, BIG, 0, 2]], boxes: [[f, a - 0.15, a + 0.05, -0.4, h + 0.15, 0, 0.25, jamb], [f, z - 0.05, z + 0.15, -0.4, h + 0.15, 0, 0.25, jamb], [f, a + 0.05, z - 0.05, h - 0.55, h - 0.4, 0.03, 0.14, wood], [f, (a + z) / 2 - 0.06, (a + z) / 2 + 0.06, 0, h - 0.5, 0.03, 0.14, wood]] });
// The party walls on both sides of `shells` stand 2.9 m further east than on the map, as the shops on the panoramas have them.

// ---- balconies with a row of shells under each
const G1 = 5.5, F1 = 2.9, CONCRETE = 0xc9c2b4, y1 = (k) => G1 + F1 * k;
const lobby = way('S', 7.5, 9.8, 2.6, 0x4c382c, 0x2c2a29);
const shells = {
  name: 'egnatia-bakatselou-platonos-s shells', at: [428, -267], seed: 3771, levels: 8, gf: G1, fh: F1, back: 0, first: 9, paint: 0xb9b1a4,
  ring: [[8.88, 6.16, 1], [22.97, 15.88, 0], [10.4, 29.1, 2], [-3.8, 19.5, 0]], frames: { S: { wall: 0 } }, storeys: { 0: [[17.12, 'blind']] },
  plain: [['S', 0, 6.8, -0.8, G1, 0, 0xddcfb4], ['S', 6.8, 10.4, -0.8, G1, 0, 0x2f2d2c], ['S', 10.4, null, -0.8, G1, 0, 0xd8cbb4]],
  panes: [...lobby.panes, ['S', 0.3, 3, 0.05, 2.9, 0.05, BIG, CAFE, 2], ['S', 3.6, 6.4, 0.1, 2.85, 0.05, BIG, 0, 2], ['S', 7.4, 9.9, 4.1, 5.2, 0.05, BIG, OFFICE, 2], ['S', 10.6, 13.2, 0.15, 3.05, 0.05, BIG, CLOTHES, 2], ['S', 13.7, 16.2, 0.1, 2.95, 0.05, BIG, PHARMACY, 2], ...up(7, (k) => [['S', 0.9, 16.2, y1(k) + 0.1, y1(k) + 2.2, 0.05, BIG, OFFICE, 9, k + 1]])],
  boxes: [
    ...lobby.boxes, ['S', 3.4, 6.7, 2.95, 4.2, 0, 0.3, 0xe9e8e4], ['S', 6.8, 10.4, 3.25, 3.95, 0, 0.6, 0x3a3836], ['S', 3.05, 3.45, -0.8, 3, 0, 0.14, 0xe4dcc8], ['S', 13.3, 13.65, -0.8, 3, 0, 0.14, 0xe2d6c0],
    ['S', 0, 0.35, G1, y1(7) + 0.5, 0, 1.1, CONCRETE], ['S', 16.77, 17.12, G1, y1(7) + 0.5, 0, 1.1, CONCRETE], ...up(8, (k) => [['S', 0.35, 16.77, y1(k) - 0.6, y1(k), 0, 1.4, CONCRETE]]),
  ],
  cloths: [['S', 0, 3.2, 3.05, 0.9, 0.3, 0x181716]],
  rails: up(8, (k) => [['S', 0.35, 16.77, y1(k), 0.95, 1.38, 'glass', 0xbac2c4]]),
  boards: [...up(8, (k) => [['S', 0.35, 16.77, y1(k) - 0.62, y1(k) - 0.02, 1.42, 'arches']]), ['S', 0.3, 3, 3.3, 4.6, 0.06, 'berry', 0.4], ['S', 10.6, 13.3, 3.35, 3.85, 0.06, 'merci', 0.3], ['S', 13.4, 16.5, 3.05, 3.8, 0.12, 'farmakeio', 0.9], ['S', 13.7, 16.3, 3.95, 5, 0.06, 'marks', 0.3], ['S', 3.8, 4.9, 0.4, 1.7, 0.08, 'poster', 0.1], ['S', 7, 10.2, 2.65, 3.2, 0.06, 'arch']],
  pictures: {
    arches: [600, 22, (g, w, h) => { ground(g, w, h, '#c9c2b4'), (g.fillStyle = '#5d564c'); for (let k = 0; k < 13; k++) g.beginPath(), g.ellipse((k + 0.5) * (w / 13), h + 2, w / 28, h * 0.72, 0, Math.PI, 0), g.fill(); }],
    berry: [250, 120, (g, w, h) => { ground(g, w, h, '#ddcfb4'), (g.fillStyle = '#2a2623'); for (const [x, y, r] of [[125, 26, 17], [108, 34, 13], [142, 34, 13], [116, 20, 11], [134, 20, 11]]) g.beginPath(), g.arc(x, y, r, 0, 7), g.fill(); g.fillRect(121, 40, 8, 60), says(g, 'coffee', 68, 82, 96, 'round', 32, '#2a2623'), says(g, 'berry', 186, 82, 90, 'round', 32, '#2a2623'); }],
    merci: [270, 50, (g, w, h) => { ground(g, w, h, '#d8cbb4'), says(g, 'MERCI  BOUTIQUE', w / 2, h / 2, w * 0.9, 'didot', 25, '#3a3632', 400); }],
    farmakeio: [310, 75, (g, w, h) => { ground(g, w, h, '#58b0b4'), says(g, 'Φαρμακείο', w / 2, h / 2, w * 0.9, 'round', 56, '#ffffff'); }],
    marks: [230, 90, (g, w, h) => { ground(g, w, h, '#e4dccb'), (g.fillStyle = '#a98a68'), g.fillRect(14, 10, 66, 70), says(g, 'ξ', 47, 46, 50, 'round', 54, '#f2ede2'), (g.fillStyle = '#9ab8b8'), g.fillRect(170, 14, 18, 60), g.fillRect(149, 35, 60, 18); }],
    poster: [100, 112, (g, w, h) => { ground(g, w, h, '#dcd8b4'), (g.fillStyle = '#d8593a'), g.fillRect(10, 8, 80, 16), (g.fillStyle = '#e2b93a'), g.beginPath(), g.arc(50, 58, 22, 0, 7), g.fill(), (g.fillStyle = '#5b8f4a'), g.fillRect(12, 92, 76, 6); }],
    arch: [130, 24, (g, w, h) => { ground(g, w, h, '#3a3836'), (g.fillStyle = '#171615'), g.beginPath(), g.ellipse(w / 2, h, w * 0.44, h * 0.85, 0, Math.PI, 0), g.fill(); }],
  },
  street: [['clear', 'S', 10.5, 3.1, 1.5, 'tree'], ['clear', 'S', 3.7, 3, 1.5, 'tree']],
  glows: [['S', 1.7, 1.4, 2.8, 2.3, 1.8, 1.1], ['S', 12, 1.4, 2.8, 2.4, 2.1, 1.7], ['S', 15, 1.4, 3, 1.8, 2.4, 2.2]],
};
// ---- beige, with a pergola of concrete on the roof
const G2 = 4.4, F2 = 2.9, SAND = 0xdccca2, H2 = G2 + 6 * F2, door = way('S', 8.3, 9.9, 2.55, 0x523a30, 0xc9bda5);
const pergola = {
  name: 'egnatia-bakatselou-platonos-s pergola', at: [456, -247], seed: 3772, levels: 7, gf: G2, fh: F2, back: 0, first: 1, paint: SAND, slab: [0.28, 0xd4c5a2], flats: { rail: 'bars', iron: 0x857a68, cloth: false },
  ring: [[-5.03, -4.12, 1], [8.5, 4.9, 0], [-4.2, 23.1, 2], [-5.6, 25.5, 2], [-18.4, 16.8, 2], [-14.7, 11.3, 2], [-17.6, 9.1, 0]], frames: { S: { wall: 0 } }, storeys: { 0: [[0.6, 'blind'], [7.2, 'flats'], [8.5, 'blind'], [15.2, 'flats'], [16.26, 'blind']] },
  plain: [['S', 0, null, -0.8, G2, 0, 0xe2dccd]],
  panes: [...door.panes, ['S', 0.3, 2.7, 0, 2.5, 0.05, BIG, CLOTHES, 2], ['S', 3.05, 4.85, 0.15, 2.5, 0.05, BIG, CLOTHES, 1], ['S', 5.25, 7.7, 0.1, 2.95, 0.05, BIG, SMALL, 2], ['S', 10.6, 12.3, 0.1, 2.9, 0.05, BIG, CLOTHES, 1], ['S', 12.4, 13.1, 0, 2.7, 0.05, BIG, CLOTHES, 1], ['S', 13.3, 15.7, 0.1, 2.9, 0.05, BIG, CLOTHES, 2]],
  boxes: [
    ...door.boxes, ['S', 0, 16.26, 4.05, 4.3, 0, 1.5, 0xd3cab6], ['S', 4.9, 5.2, -0.8, 4, 0, 0.2, 0xa48468], ['S', 2.72, 3.03, -0.8, 2.6, 0, 0.1, 0xefebe0], ['S', 10.3, 16, 3, 4, 0, 0.35, 0x17161a], ['S', 10.3, 10.55, -0.8, 3, 0, 0.2, 0x17161a], ['S', 15.75, 16, -0.8, 3, 0, 0.2, 0x17161a],
    ['S', 0, 16.26, H2, H2 + 0.35, 0, 0.8, 0xcfc09a], ['S', 0.2, 16.1, H2 + 2.1, H2 + 2.4, -0.7, -0.4, 0xd9d0bc], ...[0.2, 4.1, 8, 11.9, 15.8].map((u) => ['S', u, u + 0.3, H2 + 0.3, H2 + 2.1, -0.7, -0.4, 0xd9d0bc]),
  ],
  boards: [['S', 1, 3.8, 2.68, 3.4, 0.08, 'lemon', 0.4], ['S', 5.25, 7.8, 3.15, 3.8, 0.06, 'rigas', 0.4], ['S', 10.4, 15.9, 3.05, 3.95, 0.37, 'lavande', 0.9], ['S', 9.98, 10.25, 1, 2.2, 0.07, 'plates']],
  pictures: {
    lemon: [280, 72, (g, w, h) => { ground(g, w, h, '#7b654d'), (g.fillStyle = '#6d5842'); for (let y = 10; y < h; y += 14) g.fillRect(0, y, w, 2); (g.fillStyle = '#4e443a'), (g.strokeStyle = '#cfc3a8'), (g.lineWidth = 2), g.beginPath(), g.roundRect(72, 14, 136, 46, 18), g.fill(), g.stroke(), says(g, 'LEMON', w / 2, 38, 110, 'plain', 28, '#e9e0c8'); }],
    rigas: [240, 60, (g, w, h) => { ground(g, w, h, '#cdbd9e'), says(g, 'ΡΗΓΑΣ', w * 0.46, h / 2, w * 0.8, 'slab', 46, '#6e4a34'); }],
    lavande: [500, 82, (g, w, h) => { ground(g, w, h, '#17161a'), says(g, 'L A V A N D E', w * 0.48, 32, w * 0.76, 'didot', 46, '#d9c6ee'), says(g, 'Lingerie', w * 0.52, 68, w * 0.3, 'brush', 26, '#efeaf4'); }],
    plates: [28, 110, (g, w, h) => { ground(g, w, h, '#cfc3ab'), (g.fillStyle = '#e2b437'), g.fillRect(2, 4, 24, 30), g.fillRect(2, 40, 24, 24), (g.fillStyle = '#f0eee6'), g.fillRect(2, 70, 24, 34); }],
  },
  glows: [['S', 2.4, 1.5, 3.6, 2.5, 2.2, 1.7], ['S', 6.4, 1.4, 2.6, 2.4, 2.1, 1.7], ['S', 13, 1.6, 4.2, 2.4, 2.1, 2.2]],
};
// ---- long white edges before brown walls
const G3 = 5.5, F3 = 2.85, BROWN = 0x5b463d, y3 = (k) => G3 + F3 * k, NAVY = 0x2f2f86;
const edges = {
  name: 'egnatia-bakatselou-platonos-s edges', at: [456, -247], seed: 3778, levels: 8, gf: G3, fh: F3, back: 0, first: 9, paint: 0x9a8f86,
  ring: [[8.5, 4.9, 1], [21.7, 14, 0], [9, 32.2, 2], [-4.2, 23.1, 0]], frames: { S: { wall: 0 } }, storeys: { 0: [[16.03, 'blind', { tint: BROWN }]] },
  plain: [['S', 0, null, -0.8, G3, 0, 0x6f6e6b]],
  panes: [
    ['S', 0.5, 4, 0.1, 2.95, 0.05, BIG, CLOTHES, 3], ['S', 4.5, 5.6, 0.2, 2.35, 0.05, BIG, SMALL, 1], ['S', 5.7, 6.9, 0, 2.3, 0.05, BIG, SMALL, 1], ['S', 7, 8, 0.2, 2.35, 0.05, BIG, SMALL, 1], ['S', 4.5, 8, 3.1, 5, 0.05, BIG, OFFICE, 3], ['S', 8.6, 12, 3.55, 5, 0.05, BIG, OFFICE, 2], ['S', 8.8, 11.9, 0, 2.6, 0.05, BIG, 0, 3], ['S', 12.7, 15.7, 0.15, 2.3, 0.05, BIG, PHARMACY, 2], ['S', 12.7, 15.7, 3.3, 4.6, 0.05, BIG, OFFICE, 2],
    ...up(7, (k) => [['S', 1.2 + (k % 3), 5.8 + (k % 3), y3(k) + 0.1, y3(k) + 2.1, 0.05, BIG, OFFICE, 3, k + 1], ['S', 9.4 - (k % 2), 13.8 - (k % 2), y3(k) + 0.1, y3(k) + 2.1, 0.05, BIG, OFFICE, 3, k + 1]]),
  ],
  boxes: [
    ['S', 0.1, 4.3, 3, 3.65, 0, 0.7, 0x2a2a2e], ['S', 0.1, 4.3, 3.65, 5.2, 0, 0.6, 0x45464e], ['S', 5.65, 6.95, 2.25, 3.7, 0, 0.3, 0x37302c], ['S', 8.1, 8.55, -0.8, 5.2, 0, 0.3, 0x8a8a86], ['S', 12, 12.35, -0.8, 5.2, 0, 0.3, 0x8a8a86], ['S', 8.55, 12, 2.6, 3.4, 0, 0.35, 0x8f8f8a], ['S', 9.1, 9.75, 0, 2.1, 0.05, 0.14, 0x7c5640],
    ['S', 12.35, 12.65, -0.8, 5.2, 0, 0.22, NAVY], ['S', 15.75, 16.03, -0.8, 5.2, 0, 0.22, NAVY], ['S', 12.65, 15.75, 4.6, 5.2, 0, 0.22, NAVY], ['S', 12.65, 15.75, 2.35, 3.25, 0, 0.22, NAVY],
    ['S', 0, 0.35, G3 - 0.3, y3(7) + 0.4, 0, 1.45, 0xe6e4df], ['S', 15.68, 16.03, G3 - 0.3, y3(7) + 0.4, 0, 1.45, 0xe6e4df], ...up(8, (k) => [['S', 0.35, 15.68, y3(k) - 0.3, y3(k) + 0.12, 0, 1.4, 0xe9e7e2]]),
  ],
  rails: up(7, (k) => [['S', 0.35, 15.68, y3(k) + 0.12, 0.85, 1.38, 'bars', 0x2f2a28]]),
  boards: [['S', 0.3, 4.1, 3.03, 3.62, 0.72, 'chrisper', 0.8], ['S', 5.7, 6.9, 2.6, 3.65, 0.32, 'shoes', 0.7], ['S', 4.5, 5.6, 2.45, 3.05, 0.07, 'white'], ['S', 7, 8, 2.45, 3.05, 0.07, 'white'], ['S', 8.7, 10.2, 2.7, 2.95, 0.37, 'number', 0.2], ['S', 12.7, 15.7, 2.45, 3.2, 0.24, 'ortho', 0.8], ['S', 0.4, 7.7, y3(0) + 0.15, y3(0) + 0.9, 1.42, 'velo', 0.2], ['S', 0.6, 6.4, y3(1) + 0.15, y3(1) + 0.95, 1.42, 'ipodomi', 0.2]],
  pictures: {
    chrisper: [340, 53, (g, w, h) => { ground(g, w, h, '#2a2a2e'), says(g, 'CHRISPER', w * 0.48, 22, w * 0.72, 'thin', 40, '#f1f0ec', 400), says(g, "women's fashion world", w * 0.52, 46, w * 0.44, 'plain', 11, '#c9c6c0', 400); }],
    shoes: [115, 100, (g, w, h) => { ground(g, w, h, '#37302c'), says(g, 'SHOES', w / 2, 42, 92, 'didot', 27, '#efe9dc'), says(g, 'NOW', w / 2, 68, 72, 'didot', 27, '#efe9dc'); }],
    white: [8, 8, (g, w, h) => ground(g, w, h, '#eeeeec')],
    number: [120, 22, (g, w, h) => { ground(g, w, h, '#8f8f8a'), says(g, 'ΕΓΝΑΤΙΑ 100', w / 2, h / 2, w * 0.92, 'plain', 17, '#f4f4f0'); }],
    ortho: [310, 78, (g, w, h) => { ground(g, w, h, '#33338e'), says(g, 'ΟΡΘΟΠΕΔΙΚΑ', w * 0.56, 34, w * 0.78, 'plain', 40, '#ffffff'), (g.strokeStyle = '#ffffff'), (g.lineWidth = 4), g.beginPath(), g.arc(26, 16, 5, 0, 7), g.moveTo(26, 24), g.quadraticCurveTo(14, 38, 26, 48), g.lineTo(18, 64), g.moveTo(26, 48), g.lineTo(36, 60), g.stroke(), (g.fillStyle = '#c23a4a'), g.fillRect(110, 58, 130, 8); }],
    velo: [470, 48, (g, w, h) => { ground(g, w, h, '#2c3450'), says(g, 'ΙΝΣΤΙΤΟΥΤΟ ΔΙΑΔΟΣΗΣ & ΕΡΕΥΝΑΣ ΒΕΛΟΝΙΣΜΟΥ', w / 2, h / 2, w * 0.95, 'plain', 21, '#eceef2'); }],
    ipodomi: [340, 47, (g, w, h) => { ground(g, w, h, '#a9a6ae'), says(g, 'Educational Organization', w * 0.56, 12, w * 0.6, 'didot', 16, '#f6f4f0'), says(g, 'Ipodomi', w * 0.56, 32, w * 0.5, 'didot', 30, '#f6f4f0'), (g.strokeStyle = '#f6f4f0'), (g.lineWidth = 2), g.beginPath(), g.arc(38, 24, 16, 0, 7), g.moveTo(46, 24), g.arc(38, 24, 8, 0, 7), g.stroke(); }],
  },
  glows: [['S', 2.2, 1.5, 3.2, 2.5, 2.2, 1.7], ['S', 6.3, 1.4, 2.8, 2.4, 2.1, 1.6], ['S', 14.2, 1.4, 3, 2.2, 2.2, 2.2]],
};
export const PORTRAITS = { '22_25': { 3771: shells }, '22_26': { 3772: pergola, 3778: edges } };
