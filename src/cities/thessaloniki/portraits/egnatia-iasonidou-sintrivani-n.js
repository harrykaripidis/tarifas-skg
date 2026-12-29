// Εγνατία, the house beside the Άγιος Γεώργιος gardens behind the arch of Γαλέριος, measured on panoramas of Monday 4 May 2026 (mapillary 999730186046511, 984964130671868, 1284668820539838).
import { BIG, CAFE, SMALL, entrance, ground, plate } from './draw.js';

const box = (u0, u1, y0, y1, o, col, o0 = 0) => ['S', u0, u1, y0, y1, o0, o, col];
const pane = (u0, u1, y0, y1, room, n = 1, storey = 0, o = 0.05) => ['S', u0, u1, y0, y1, o, BIG, room, n, storey];
const G = 4.3, STONE = 0xb9b0a0, way = entrance('S', 6.5, 8, 2.8, { wood: 0x3c3a38, glass: 0.7, light: 0.5, jamb: 0xc4bcae });
const gardens = {
  name: 'egnatia-iasonidou-sintrivani-n gardens', at: [968, 45], seed: 14111, levels: 8, gf: G, fh: 3, back: 1, first: 1, paint: 0xc9c3bc, worn: 0.25, slab: [0.24, 0xb9b8b6], flats: { rail: 'bars', iron: 0xc6c8c8, cloth: 0xd6c8a4 },
  ring: [[9.1, 4.2, 1], [-7.1, -6.6, 1], [7.1, -26.9, 2], [22.8, -16.5, 0]], frames: { S: { wall: 0 }, W: { wall: 1 } },
  storeys: { 0: [[5.4, 'flats'], [12.7, 'flats'], [13.9, 'blind', { tint: 0xe0dcd4 }], [19.47, 'flats']], 1: [[12.4, 'flats'], [24.77, 'flats']] },
  plain: [['S', 0, null, -0.8, G, 0, STONE], ['S', 0, 6, -0.8, G, 0.02, 0x4a3f37], ['S', 14.2, null, -0.8, G, 0.02, 0x463a34], ['W', 0, null, -0.8, G, 0, STONE]],
  panes: [...way.panes, pane(0.8, 3, 0.05, 2.8, CAFE, 2), pane(3.6, 5.8, 0.05, 2.8, CAFE, 2), pane(8.6, 9.5, 1, 2.8, SMALL), pane(9.6, 10.4, 0.05, 2.8, SMALL), pane(11.6, 13.7, 0.4, 2.7, SMALL, 2), pane(14.7, 16.6, 0.05, 2.8, CAFE, 2), pane(17.2, 19, 0.05, 2.8, CAFE, 2), ['W', 16.8, 23.8, 0.05, 2.8, 0.05, BIG, CAFE, 7]],
  boxes: [
    ...way.boxes, box(0, 0.6, -0.8, G - 0.3, 0.15, STONE), box(3.1, 3.5, -0.8, 3, 0.12, 0x8a6a55), box(8.3, 10.6, 2.85, 3.7, 0.3, 0xd79a2a), box(8.3, 8.55, -0.8, 2.85, 0.2, 0xd79a2a), box(10.45, 10.7, -0.8, 2.85, 0.2, 0xd79a2a), box(8.55, 9.5, -0.8, 1, 0.15, 0xc8bfae),
    box(10.9, 14, 2.75, 3.8, 0.25, 0x35413c), box(10.9, 11.4, -0.8, 2.75, 0.15, 0x35413c), box(13.75, 14.1, -0.8, 2.75, 0.15, 0x35413c), box(10.8, 11.5, 0, 1.9, 0.9, 0x8f302b, 0.3), box(14.2, 19.47, 2.95, 3.6, 0.2, 0x2b2725), box(16.7, 17.1, -0.8, 2.95, 0.15, 0x6d5747), box(6.05, 6.4, -0.8, 3.1, 0.15, STONE),
  ],
  cloths: [['S', 0.1, 6.3, 3.75, 2.4, 0.4, 0xe0a052], ['W', 16.2, 24.7, 3.75, 2.4, 0.4, 0xe0a052], ['S', 14.3, 19.3, 3.65, 1.7, 0.3, 0x4b4038]],
  boards: [['S', 8.4, 10.5, 2.95, 3.65, 0.32, 'colours', 0.7], ['S', 11, 13.95, 2.9, 3.7, 0.27, 'phones', 0.8], ['S', 11.6, 13.7, 0.5, 2.6, 0.09, 'cases', 0.4], ['S', 8.6, 9.5, 0.1, 0.95, 0.17, 'counter']],
  pictures: {
    colours: [170, 56, (g, w, h) => { ground(g, w, h, '#d79a2a'); for (let k = 0; k < 5; k++) { const x = 18 + k * 28; (g.fillStyle = ['#c8452f', '#3f8f56', '#2f6fa8', '#c8452f', '#6b3f86'][k]), g.beginPath(), g.moveTo(x, 10), g.lineTo(x + 22, 8 + (k % 2) * 6), g.lineTo(x + 17, 46), g.lineTo(x + 3, 44 - (k % 2) * 7), g.fill(); } }],
    phones: plate(260, 70, '#35413c', [['BrandPhones', 0.52, 'plain', 38, '#eef0ec']]),
    cases: [110, 110, (g, w, h) => { ground(g, w, h, '#22282a'); for (let k = 0; k < 24; k++) (g.fillStyle = ['#d8dcda', '#c0524a', '#5f8fae', '#d9b757', '#46505a'][(k * 3) % 5]), g.fillRect(6 + (k % 6) * 17, 8 + Math.floor(k / 6) * 26, 9, 18); }],
    counter: [70, 64, (g, w, h) => { ground(g, w, h, '#d3cbbb'), (g.fillStyle = '#c8763a'), g.fillRect(8, 12, 54, 6), (g.fillStyle = '#7b8f6a'), g.fillRect(12, 28, 20, 24), (g.fillStyle = '#b9574a'), g.fillRect(38, 28, 20, 24); }],
  },
  glows: [['S', 3.2, 1.5, 3, 2.7, 2, 1.4], ['S', 9.5, 1.5, 2.8, 2.6, 2.1, 1.4], ['S', 12.6, 1.5, 2.8, 2.2, 2.2, 2.1], ['S', 17, 1.5, 3, 2.5, 1.9, 1.3]],
};
export const PORTRAITS = { '24_27': { 14111: gardens } };
