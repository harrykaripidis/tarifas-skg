// Εγνατία, south side towards Ιασωνίδου, measured on panoramas of Monday 4 May 2026 (mapillary 1645788373208193, 1858243871503118, 1289131259381347, 1270038498176975) and, where trees and buses hide the shops, on older photos (1387724928271581, 1095098877643756, 1902152863282559, 230527692174730).
import { BAKERY, BIG, CAFE, OFFICE, PHARMACY, SMALL, WINDOW, entrance, ground, plate, says } from './draw.js';

const AT = [815, 0];
const box = (u0, u1, y0, y1, o, col, o0 = 0) => ['N', u0, u1, y0, y1, o0, o, col];
const pane = (u0, u1, y0, y1, room, n = 1, storey = 0, o = 0.05) => ['N', u0, u1, y0, y1, o, BIG, room, n, storey];
const OXIDE = 0x75322d, CREAM = 0xd9cfb8;

// ---- a pharmacy and a baker under a dark mezzanine, flats with red panels above
const G1 = 4.3, H1 = 3, hall = entrance('N', 7, 8.9, 2.75, { wood: 0x5e2622, glass: 0.6, light: 0.5, jamb: 0x5e2622 });
const upper = [2, 3, 4, 5, 6, 7].map((k) => [k, G1 + H1 * (k - 1)]);
const chemist = {
  name: 'egnatia-palaiologou-iasonidou-s chemist', at: AT, seed: 8240, levels: 8, gf: G1, fh: H1, back: 0, first: 9, paint: 0xd6cdb9, worn: 0.45,
  ring: [[10, 14.6, 2], [-5.3, 4.6, 0], [1.3, -5.6, 1], [16.4, 4.6, 0]], frames: { N: { wall: 2 } }, storeys: { 2: [[18.23, 'blind']] },
  plain: [['N', 0, null, -0.8, G1, 0, CREAM], ['N', 0, null, G1, G1 + 2.6, 0.02, 0x4b4a48], ...upper.flatMap(([, y]) => [3.1, 11.4].map((u) => ['N', u, u + 3.2, y + 0.05, y + 0.95, 0.2, 0xe4dcc8])), ...[2.45, 6.3, 10.75, 14.6].map((u) => ['N', u, u + 0.65, G1 + 3.05, G1 + 21, 0.08, 0x70302b])],
  panes: [
    ...hall.panes, pane(0.8, 2.9, 0.05, 2.7, PHARMACY, 2), pane(3.6, 6, 0.5, 2.7, PHARMACY, 2), pane(9.9, 12.5, 0.05, 2.9, BAKERY, 2), pane(0.8, 17.4, G1 + 0.7, G1 + 2.4, OFFICE, 8, 1, 0.06),
    ...upper.flatMap(([k, y]) => [[0.7, 2, 0.9], [7.6, 10.1, 0.9], [16, 17.3, 0.9], [3.1, 6.3, 0.3], [11.4, 14.6, 0.3]].map(([a, z, foot]) => pane(a, z, y + foot, y + (foot < 0.5 ? 2.8 : 2.4), WINDOW, z - a > 2 ? 3 : 1, k))),
  ],
  boxes: [
    ...hall.boxes, box(0, 18.23, G1 + 2.6, G1 + 3.05, 0.75, OXIDE), box(0, 6.3, G1 - 0.4, G1 - 0.15, 1.1, CREAM), box(9.5, 15.7, G1 - 0.4, G1 - 0.15, 1.1, CREAM), box(6.9, 9, 3.15, 3.4, 1, 0xe2dccb),
    
    box(9.4, 9.85, -0.8, 3.1, 0.12, OXIDE), box(12.55, 13, -0.8, 3.1, 0.12, OXIDE), box(13.3, 15.6, -0.8, 2.9, 0.06, 0x7e5a55), box(15.7, 18.23, 2.95, 3.7, 0.15, 0x3c3d3d), box(16.3, 18, -0.8, 2.95, 0.05, 0x46474a), box(15.7, 16.3, -0.8, 2.95, 0.1, 0xa09c92),
  ],
  cloths: [['N', 13.1, 15.7, 3.3, 1.2, 0.5, 0xa9483f]],
  boards: [['N', 1.3, 6.2, 3, 3.95, 0.25, 'chemist', 1], ['N', 0.15, 1.05, 3, 3.95, 0.3, 'cross', 1], ['N', 9.8, 12.6, 3, 3.85, 0.2, 'baker', 0.5], ['N', 3.05, 3.5, 0.2, 2.6, 0.08, 'leaflets', 0.2], ['N', 6.15, 6.75, 0.3, 2.6, 0.08, 'cares', 0.3], ['N', 15.8, 16.25, 0, 2.8, 0.12, 'crazy']],
  pictures: {
    chemist: plate(330, 64, '#cfc6b1', [['Φαρμακείο', 0.52, 'brush', 50, '#1f9a4c']]),
    cross: [60, 64, (g, w, h) => { ground(g, w, h, '#cfc6b1'), (g.fillStyle = '#1e8f49'), g.fillRect(20, 4, 20, 56), g.fillRect(3, 22, 54, 20), (g.fillStyle = '#b9f5c9'), g.fillRect(26, 11, 8, 42), g.fillRect(10, 28, 40, 8); }],
    baker: plate(230, 70, '#c8b892', [['ΑΡΤΟΠΟΙΙΑ', 0.52, 'plain', 34, '#a83a2e']]),
    leaflets: [36, 180, (g, w, h) => { ground(g, w, h, '#dfe3dc'), (g.fillStyle = '#58a39a'), g.fillRect(3, 6, 30, 58), (g.fillStyle = '#8fb9d0'), g.fillRect(3, 72, 30, 46), (g.fillStyle = '#c98b6b'), g.fillRect(3, 126, 30, 46); }],
    cares: [48, 180, (g, w, h) => { ground(g, w, h, '#4b9fc4'), (g.fillStyle = '#eef3f2'), g.fillRect(6, 10, 36, 14); for (let k = 0; k < 6; k++) (g.fillStyle = ['#d5604e', '#f0ece0', '#7a4e84'][k % 3]), g.fillRect(8 + (k % 2) * 18, 38 + (k >> 1) * 40, 13, 28); }],
    crazy: [36, 200, (g, w, h) => { ground(g, w, h, '#4f4c48'); for (let k = 0; k < 26; k++) { const x = (k * 17) % 34, y = k * 8; (g.fillStyle = k % 3 ? '#b8b2a4' : '#97928a'), g.beginPath(), g.moveTo(x - 6, y), g.lineTo(x + 7, y - 4), g.lineTo(x + 10, y + 7), g.lineTo(x - 3, y + 10), g.fill(); } }],
  },
  street: [['privet', 'N', 2.2, 4, 1.2], ['privet', 'N', 10, 4, 1.2], ['privet', 'N', 16.6, 4, 1.15]],
  glows: [['N', 3.4, 1.5, 3, 2.6, 2.1, 2.1], ['N', 11.2, 1.5, 3, 2.4, 2, 1.5]],
};
// ---- a red shop and the corner café with its awnings
const G2 = 4.4, H2 = 3, BLACK = 0x292524, STONE = 0xb9b2a2, door = entrance('N', 5.4, 6.7, 2.9, { wood: 0x3a3532, glass: 0.5, light: 0.4, jamb: null });
// The storeys are of its own boxes: the game would face this number in brick, and the house is rendered.
const floors = [1, 2, 3, 4, 5, 6, 7].map((k) => [k, G2 + H2 * (k - 1)]);
const corner = {
  name: 'egnatia-palaiologou-iasonidou-s corner', at: AT, seed: 8241, levels: 8, gf: G2, fh: H2, back: 0, first: 9, paint: 0xdcc894, worn: 0.35,
  ring: [[-5.3, 4.6, 2], [-20.6, -5.3, 2], [-13.8, -15.7, 1], [1.3, -5.6, 0]], frames: { N: { wall: 2 }, W: { wall: 1 } }, storeys: { 2: [[8.4, 'blind', { tint: 0xd8d2c0 }], [18.17, 'blind']], 1: [[12.43, 'blind']] },
  plain: [['N', 0, null, -0.8, G2, 0, BLACK], ['W', 0, null, -0.8, G2, 0, BLACK], ['W', 5.8, 6.4, -0.8, 3.4, 0.1, STONE], ['W', 6.4, 12.43, -0.8, 3.4, 0.05, 0xc9bd9c], ['N', 0, 5.2, 2.75, 3.7, 0.15, 0x64211f], ['N', 0, 0.55, -0.8, 2.75, 0.15, 0x64211f], ['N', 2.25, 2.85, -0.8, 2.75, 0.15, 0x64211f], ['N', 4.85, 5.2, -0.8, 2.75, 0.15, 0x64211f], ['N', 0.6, 2.2, -0.8, 0.38, 0.1, 0x64211f], ['N', 13.8, 14.5, -0.8, 3.4, 0.25, STONE], ['N', 17.5, 18.17, -0.8, 3.4, 0.25, STONE], ['N', 10.4, 10.9, -0.8, 3.4, 0.12, 0x3a3430], ['N', 11, 13.7, 0, 1.1, 0.18, 0xb0793a]],
  panes: [...door.panes, pane(0.6, 2.2, 0.4, 2.7, SMALL), pane(2.9, 4.8, 0.05, 2.7, SMALL, 2), pane(7.3, 10.3, 0.05, 2.9, CAFE, 3), pane(11, 13.7, 1.15, 2.9, CAFE, 3), pane(14.6, 17.4, 0.05, 2.9, CAFE, 3), ['W', 0.8, 5.6, 0.05, 2.9, 0.05, BIG, CAFE, 5], ...floors.flatMap(([k, y]) => [pane(5, 6.4, y + 0.9, y + 2.4, WINDOW, 1, k), pane(9.4, 17.2, y + 0.2, y + 2.4, OFFICE, 5, k), pane(0.8, 2.6, y + 0.2, y + 2.4, WINDOW, 2, k), ['W', 1.4, 10.8, y + 0.9, y + 2.4, 0.05, BIG, WINDOW, 6, k]])],
  rails: floors.flatMap(([k, y]) => [['N', 8.7, 18.1, y + 0.1, 0.95, 1.1, 'bars', 0x4b4d4c]].concat(k > 5 ? [['N', 0.3, 3.1, y + 0.1, 0.95, 1, 'bars', 0x4b4d4c]] : [])),
  boxes: [
    ...floors.slice(1).map(([k, y]) => box(8.6, 18.17, y - 0.15, y + 0.1, 1.15, k > 5 ? 0x8d9ca4 : 0xcac5b8)), ...floors.slice(5).map(([, y]) => box(0.2, 3.2, y - 0.15, y + 0.1, 1.05, 0x8d9ca4)),
    ...door.boxes, box(-0.1, 18.27, G2 - 0.1, G2 + 0.75, 1.32, OXIDE), 
    
  ],
  cloths: [['N', 0.3, 7, 3.55, 1.9, 0.35, 0x5a4a44], ['N', 9.3, 17.8, 3.6, 2.2, 0.35, 0x4c3f3a], ['W', 0.2, 6.4, 3.6, 2.4, 0.5, 0x6b3a30]],
  boards: [['N', 16.7, 18.15, 3.3, 4.3, 1.36, 'mikel', 0.8], ['N', 7.2, 9.2, 3.2, 3.95, 0.2, 'letters', 0.3], ['N', 5.25, 7.2, 1, 2.1, 0.22, 'notices'], ['N', 2.95, 4.75, 1.2, 2, 0.08, 'cards'], ['N', 10.45, 10.85, 0.8, 3.2, 0.14, 'menu', 0.4]],
  pictures: {
    mikel: [130, 90, (g, w, h) => {
      ground(g, w, h, '#a3312b'), (g.fillStyle = '#efe6d2'), g.beginPath(), g.arc(w / 2, 32, 28, 0, 7), g.fill(), (g.fillStyle = '#2a1d18'), g.beginPath(), g.arc(w / 2, 32, 23, 0, 7), g.fill(), (g.fillStyle = '#efe6d2'), g.fillRect(w / 2 - 9, 24, 18, 16), g.fillRect(w / 2 + 9, 27, 5, 8), g.fillRect(w / 2 - 12, 43, 24, 3), says(g, 'mikel', w / 2, 74, 110, 'brush', 30, '#f0b83c');
    }],
    letters: [170, 62, (g, w, h) => { ground(g, w, h, '#8f897d'), (g.fillStyle = '#2f2c2a'); for (let k = 0; k < 6; k++) g.fillRect(22 + k * 22, 22, 15, 18); }],
    notices: [150, 84, (g, w, h) => { ground(g, w, h, '#4a4541'); for (let k = 0; k < 6; k++) (g.fillStyle = ['#e8e2cf', '#e3cf62', '#7fa9c4'][k % 3]), g.fillRect(6 + (k % 3) * 47, 5 + (k > 2 ? 40 : 0), 43, 35), (g.fillStyle = '#77726a'), g.fillRect(12 + (k % 3) * 47, 14 + (k > 2 ? 40 : 0), 28, 3), g.fillRect(12 + (k % 3) * 47, 22 + (k > 2 ? 40 : 0), 20, 3); }],
    cards: [130, 58, (g, w, h) => { ground(g, w, h, '#241f1f'), (g.fillStyle = '#dcd8ce'), g.fillRect(8, 8, 34, 22), g.fillRect(74, 14, 42, 26), (g.fillStyle = '#8d5550'), g.fillRect(12, 38, 26, 14); }],
    menu: [34, 180, (g, w, h) => { ground(g, w, h, '#2c2521'), (g.fillStyle = '#d9cdb4'); for (let k = 0; k < 15; k++) g.fillRect(7, 14 + k * 10, 12 + (k % 3) * 4, 3); }],
  },
  street: [['privet', 'N', 3.6, 4, 1.15], ['privet', 'N', 10.2, 4, 1.2], ['privet', 'N', 16.4, 4, 1.15]],
  glows: [['N', 2.4, 1.4, 3, 2, 1.7, 1.4], ['N', 13.5, 1.5, 3.4, 2.7, 2.1, 1.5], ['W', 3.4, 1.5, 3.2, 2.5, 1.9, 1.3]],
};
export const PORTRAITS = { '24_26': { 8241: corner }, '24_27': { 8240: chemist } };
