// The offices over the pink shop on Τσιμισκή, south side, between Βενιζέλου and Κομνηνών, measured on mapillary 1412234084184648 and 3981616998811027 (August 2026).
import { BIG, CLOTHES, OFFICE, SMALL, entrance, ground, says } from './draw.js';

const up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat(), G = 6.6, F = 2.95, H = (k) => G + F * k, RAW = 0xbab2a6, PINK = 0xcf9f90;
const bays = [[0.5, 3.5], [5.1, 8], [8.6, 11.3], [12.7, 15.5]], hall = entrance('N', 8.9, 10.1, 2.7, { wood: 0x2f2b28, leaves: 1, glass: 0.05, light: 0.4, jamb: null });
const pink = {
  name: 'tsimiski-venizelou-komninon-s pink', at: [-56, -203], seed: 233, levels: 8, gf: G, fh: F, back: 0, first: 9, paint: RAW, worn: 0.2,
  ring: [[-3.7, 17.8, 2], [-5.9, 16.2, 2], [-14.6, 28.2, 2], [-22.5, 22.6, 2], [-13.1, 9.6, 2], [-15.9, 7.6, 2], [-7.1, -4.6, 1], [5.8, 4.7, 0]], frames: { N: { wall: 6 } }, storeys: { 6: [[15.9, 'blind']] },
  plain: [['N', 0, 8.6, -0.8, 5, 0, PINK], ['N', 8.6, null, -0.8, 5, 0, 0xb08a7c], ['N', 0, null, 5, G, 0, 0x6f6a63]],
  panes: [
    ...hall.panes, ['N', 0.95, 3.1, 0.45, 2.75, 0.05, BIG, CLOTHES, 1], ['N', 3.3, 5, 0.05, 2.75, 0.05, BIG, CLOTHES, 2], ['N', 5.9, 8, 0.45, 2.75, 0.05, BIG, CLOTHES, 1], ['N', 10.8, 15.3, 0.1, 2.9, 0.05, BIG, SMALL, 3], ['N', 0.4, 15.5, 5.2, 6.2, 0.05, BIG, OFFICE, 8, 1],
    ...up(7, (k) => bays.map(([a, z]) => ['N', a, z, H(k) + 0.6, H(k) + 2.5, 0.05, BIG, OFFICE, 2, k + 1])),
  ],
  boxes: [
    ...hall.boxes, ['N', -0.6, 8.6, 4.55, 5, 0, 1.6, 0xd8a596], ['N', 8.6, 15.9, 4.6, 5, 0, 0.9, 0xb9b3aa], ['N', 0, 8.6, 3.1, 3.4, 0, 0.2, 0xdab0a2], ...[0, 5.15, 8.15].map((u) => ['N', u, u + 0.6, -0.8, 3.1, 0, 0.18, 0xd8aa9b]), ['N', 0.6, 3.15, -0.3, 0.45, 0, 0.14, 0xd8aa9b], ['N', 5.75, 8.15, -0.3, 0.45, 0, 0.14, 0xd8aa9b],
    ...up(8, (k) => [['N', 0, 15.9, H(k) - 0.25, H(k) + (k < 7 ? 0.05 : 0.6), 0, k < 7 ? 0.35 : 0.5, 0xc9c2b6]]), ['N', 0, 0.35, G, H(7), 0, 0.3, 0xc9c2b6], ['N', 3.6, 5, G, H(7), 0, 0.08, 0xd0cac0], ['N', 11.4, 12.6, G, H(7), 0, 0.08, 0xd0cac0],
  ],
  rails: bays.slice(0, 3).map(([a, z]) => ['N', a, z, H(0) + 0.05, 1.1, 0.4, 'bars', 0xd5d5d2]),
  boards: [['N', 12.7, 15.5, H(0) + 0.5, H(0) + 2.6, 0.08, 'avenue', 0.3]],
  pictures: {
    avenue: [260, 190, (g, w, h) => { ground(g, w, h, '#17171a'), (g.strokeStyle = '#a8323a'), (g.lineWidth = 7), g.beginPath(), g.moveTo(w / 2 - 17, 56), g.lineTo(w / 2, 22), g.lineTo(w / 2 + 17, 56), g.stroke(), says(g, 'AVENUE', w / 2, 88, w * 0.62, 'plain', 38, '#c2474c', 400), says(g, 'FORWARD WITH TRUST', w / 2, 138, w * 0.56, 'plain', 14, '#d8d5d0'), (g.fillStyle = '#4a4a4e'), g.fillRect(64, 0, 4, h), g.fillRect(192, 0, 4, h); }],
  },
  glows: [['N', 2, 1.6, 3.4, 2.4, 2, 1.6], ['N', 7, 1.6, 3.4, 2.4, 2, 1.6]],
};
export const PORTRAITS = { '20_26': { 233: pink } };
