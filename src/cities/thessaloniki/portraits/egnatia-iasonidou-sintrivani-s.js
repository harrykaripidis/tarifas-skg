// Εγνατία, south side between the Καμάρα and Συντριβάνι, measured on panoramas of Monday 4 May and Tuesday 11 August 2026 (mapillary 992762886651025, 1564307071937798, 2033226797269338, 2067219457227952, 840647828509294).
import { BIG, CAFE, PHARMACY, SMALL, ground, plate } from './draw.js';

const box = (u0, u1, y0, y1, o, col, o0 = 0) => ['N', u0, u1, y0, y1, o0, o, col];
const pane = (u0, u1, y0, y1, room, n = 1, storey = 0, o = 0.05) => ['N', u0, u1, y0, y1, o, BIG, room, n, storey];

// ---- the bookshop in its green frame, across the lane from the old baths
const G1 = 4.4, GREEN = 0x31503f, BAND = 0x842a24;
const books = {
  name: 'egnatia-iasonidou-sintrivani-s books', at: [935, 76], seed: 1117, levels: 8, gf: G1, fh: 3, back: 0, first: 1, paint: 0xd9cfae, worn: 0.35, slab: [0.24, 0xcfc8b0], flats: { rail: 'ornate', iron: 0x3d423f, cloth: 0xb7a888 },
  ring: [[-3, -2.1, 1], [4.3, 2.8, 2], [-8.8, 21.2, 0], [-20.8, 12.3, 2], [-11.6, -0.5, 1]], frames: { N: { wall: 0 }, E: { wall: 1 }, W: { wall: 4 } }, storeys: { 0: [[8.79, 'flats']], 1: [[22.6, 'flats']], 4: [[8.75, 'flats']] },
  plain: [['N', 0, null, -0.8, G1, 0, GREEN], ['E', 0, null, -0.8, G1, 0, GREEN], ['W', 0, null, -0.8, G1, 0, 0x3a3431]],
  panes: [pane(1.7, 3, 0.05, 2.85, SMALL), pane(3.2, 6.4, 0.35, 2.85, SMALL, 2), ['E', 13.2, 15.2, 0.05, 2.7, 0.05, BIG, SMALL, 2], ['E', 16.4, 18.4, 0.05, 2.7, 0.05, BIG, SMALL, 2], ['E', 19.6, 21.6, 0.05, 2.7, 0.05, BIG, SMALL, 2], ['W', 0.8, 3.8, 0.05, 2.7, 0.05, BIG, SMALL, 2], ['W', 4.6, 7.9, 0.05, 2.7, 0.05, BIG, CAFE, 3]],
  boxes: [
    box(-0.1, 8.79, 3.75, 4.15, 1.25, BAND), box(-0.1, 8.79, 4.15, 4.6, 1.3, 0x3f5f50), ['E', 11, 22.65, 3.75, 4.15, 0, 1.1, BAND], ['E', 11, 22.65, 4.15, 4.6, 0, 1.15, 0x3f5f50], box(0, 1.55, -0.8, 3.75, 0.15, GREEN), box(6.6, 7.1, -0.8, 3.75, 0.15, GREEN), box(7.1, 8.79, -0.8, 3.75, 0.1, 0x3d3a36), box(7.3, 8.5, 2.6, 3.45, 0.55, 0xc8c8c2),
    ['E', 15.4, 16.2, -0.8, 2.8, 0, 0.1, BAND], ['E', 18.6, 19.4, -0.8, 2.8, 0, 0.1, BAND],
  ],
  cloths: [['W', 0.3, 8.4, 3.6, 1.6, 0.35, 0xb1433a], ['E', 13, 21.8, 3.5, 0.9, 0.25, 0x2c4a3d]],
  boards: [['N', 2.6, 6.3, 2.95, 3.72, 0.22, 'books', 0.7], ['N', 3.25, 6.35, 0.4, 2.8, 0.09, 'covers', 0.45], ['N', 0.5, 1.3, 1.5, 2.6, 0.17, 'notice'], ['N', 1.75, 2.95, 0.2, 1.3, 0.08, 'papers', 0.3], ['N', 7.2, 7.9, 0.3, 2, 0.12, 'papers']],
  pictures: {
    books: plate(300, 68, '#dcd6cb', [['ΑΝΙΚΟΥΛΑ', 0.36, 'round', 36, '#a52d33'], ['ΒΙΒΛΙΟΠΩΛΕΙΟ', 0.79, 'thin', 19, '#5b5552']]),
    covers: [170, 132, (g, w, h) => { ground(g, w, h, '#3a322a'); for (let k = 0; k < 40; k++) (g.fillStyle = ['#d9d3c4', '#b5483c', '#4e7c98', '#d8b458', '#5f7f5a', '#e6e2da', '#8a5573'][(k * 5) % 7]), g.fillRect(5 + (k % 10) * 16.4, 6 + (k % 3) + Math.floor(k / 10) * 32, 12, 20 + (k % 4) * 2); (g.fillStyle = '#c9a77a'); for (let r = 1; r < 4; r++) g.fillRect(0, r * 32 - 2, w, 2); }],
    notice: [44, 60, (g, w, h) => { ground(g, w, h, '#cdb98a'), (g.fillStyle = '#6d5f45'); for (let k = 0; k < 7; k++) g.fillRect(6, 8 + k * 7, 30 - (k % 3) * 6, 2); }],
    papers: [60, 70, (g, w, h) => { ground(g, w, h, '#4b4a45'), (g.fillStyle = '#e2dfd6'), g.fillRect(4, 5, 24, 28), g.fillRect(32, 5, 24, 28), g.fillRect(4, 37, 24, 28), (g.fillStyle = '#c2574a'), g.fillRect(32, 37, 24, 28); }],
  },
  street: [['privet', 'N', 1.2, 4, 1.25], ['privet', 'N', 7.8, 4, 1.25]],
  glows: [['N', 4.4, 1.5, 3.2, 3, 2.7, 2.1]],
};
// ---- behind the little garden: a café, a shut shop and the pharmacy
const G2 = 4.2, WALL = 0xd6cba9;
const garden = {
  name: 'egnatia-iasonidou-sintrivani-s garden', at: [1013, 158], seed: 29473, levels: 9, gf: G2, fh: 3, back: 1, first: 1, paint: 0xe0d5b0, worn: 0.25, slab: [0.26, 0xb9c3c9], flats: { rail: 'bars', iron: 0xb9bcbb, cloth: 0xcfc9bd },
  ring: [[-1.9, 24.3, 0], [-16.8, 26.9, 1], [-20.1, 5.2, 1], [-6, -6.6, 1], [5.3, 6.4, 0], [-4.7, 15, 0]], frames: { N: { wall: 3 }, W: { wall: 2 } }, storeys: { 3: [[4.7, 'flats'], [15.3, 'flats'], [17.22, 'blind']], 2: [[18.39, 'flats']] },
  plain: [['N', 0, null, -0.8, G2, 0, WALL], ['N', 5.7, 7.9, -0.8, G2, 0.02, 0x3f3b37], ['W', 0, null, -0.8, G2, 0, WALL]],
  panes: [pane(0.6, 5.2, 0.05, 2.8, CAFE, 4), pane(6, 7.6, 0.05, 2.7, SMALL), pane(11.4, 13.6, 0.05, 2.75, PHARMACY, 2), pane(13.7, 16.5, 0.05, 2.75, PHARMACY, 2), ...[1, 2, 3, 4, 5, 6, 7].map((k) => pane(15.8, 16.7, G2 + 3 * (k - 1) + 0.9, G2 + 3 * (k - 1) + 2.3, SMALL, 1, k)), ['W', 1.2, 5.8, 0.05, 2.75, 0.05, BIG, PHARMACY, 4], ['W', 7.5, 12, 0.05, 2.75, 0.05, BIG, SMALL, 3]],
  boxes: [box(0, 17.22, G2 - 0.3, G2 - 0.05, 0.9, 0xc3bca8), box(5.3, 5.8, -0.8, 3.4, 0.2, 0xcfc8b8), box(7.9, 8.2, -0.8, 3.6, 0.12, 0xc9c0a6), box(8.2, 11, 2.85, 3.7, 0.12, 0x352f2c), box(11, 11.3, -0.8, 3.7, 0.15, WALL), box(16.6, 17.22, -0.8, 3.7, 0.15, WALL), box(12.8, 14.6, 2.7, 3, 0.25, 0xc9ad62)],
  cloths: [['N', 0.2, 5.4, 3.6, 1.9, 0.3, 0xd2d0c8]],
  boards: [['N', 8.2, 11, -0.4, 2.85, 0.06, 'shut'], ['N', 11.4, 16.6, 3.02, 3.72, 0.1, 'chemist', 0.6], ['N', 13.8, 16.4, 0.6, 2.4, 0.09, 'shelves', 0.4]],
  pictures: {
    shut: [140, 150, (g, w, h) => { ground(g, w, h, '#56514d'), (g.fillStyle = 'rgba(0,0,0,.25)'); for (let y = 4; y < h; y += 6) g.fillRect(0, y, w, 1.5); (g.fillStyle = '#8fb0a8'); for (let k = 0; k < 4; k++) g.beginPath(), g.ellipse(22 + k * 32, 32, 13, 11, 0, 0, 7), g.fill(); (g.fillStyle = '#a8382f'), (g.strokeStyle = '#e9e4da'), (g.lineWidth = 3); for (let k = 0; k < 4; k++) g.beginPath(), g.roundRect(6 + k * 33, 54, 30, 72, 10), g.fill(), g.stroke(), g.beginPath(), g.moveTo(14 + k * 33, 100 - (k % 2) * 20), g.lineTo(28 + k * 33, 84 + (k % 2) * 16), g.stroke(); }],
    chemist: plate(330, 46, '#d3c69d', [['ΦΑΡΜΑΚΕΙΟ', 0.54, 'slab', 36, '#5a4a35']]),
    shelves: [140, 96, (g, w, h) => { ground(g, w, h, '#57504a'), (g.fillStyle = '#e8e4da'), g.fillRect(8, 40, 56, 50), g.fillRect(80, 8, 50, 40), (g.fillStyle = '#c3532f'), g.fillRect(12, 8, 44, 24), (g.fillStyle = '#7fa08a'); for (let k = 0; k < 6; k++) g.fillRect(82 + k * 8, 60, 5, 26); }],
  },
  street: [['privet', 'N', 3, 6, 1.4], ['privet', 'N', 9.2, 6, 1.15]],
  glows: [['N', 3, 1.5, 3, 2.5, 2, 1.4], ['N', 13.9, 1.5, 3, 2.4, 2.2, 1.9]],
};
export const PORTRAITS = { '24_27': { 1117: books }, '25_27': { 29473: garden } };
