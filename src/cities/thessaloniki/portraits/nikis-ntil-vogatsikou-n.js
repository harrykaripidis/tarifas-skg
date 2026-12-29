// Νίκης between Κάρολου Ντηλ and Βογατσικού, measured on panoramas of Saturday 8 August 2026 (mapillary 1587459299551586, 4395880917340065, 1712731606605977, 1572083317743270, 3232629237126103, 1046508911527917, 987936460871677, 1986680982041426, 2277319566369524, 2902708556734343).
import { BIG, CAFE, CLOTHES, DOOR, OFFICE, SMALL, entrance, ground, says } from './draw.js';

const up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();

// ---- dark glass and long pale terraces over Tribeca; the upper three stand further out
const G1 = 4.5, F1 = 2.95, SAND = 0xd9d5cb, H1 = G1 + 7 * F1;
const tribeca = {
  name: 'nikis-ntil-vogatsikou-n tribeca', at: [116, 155], seed: 4817, levels: 8, gf: G1, fh: F1, back: 0, first: 1, paint: 0x55565a, slab: [0.55, SAND], flats: { rail: 'glass', iron: 0xa6bab8, cloth: 0xd6cfc4 },
  ring: [[8.2, 6.9, 1], [-8.4, -5.8, 1], [4, -21.7, 2], [20.7, -9.3, 0]], frames: { S: { wall: 0 }, W: { wall: 1 } },
  storeys: { 0: [[0.3, 'blind'], [12.4, 'flats', { deep: 1.7 }], [14.2, 'blind', { tint: 0xe4e4e2 }], [20.7, 'flats', { deep: 1.7 }], [20.87, 'blind']], 1: [[1, 'blind'], [9.5, 'flats'], [11, 'blind', { tint: 0xe4e4e2 }], [20, 'flats'], [20.2, 'blind']] },
  plain: [['S', 0, null, -0.8, G1, 0, 0xd8cda9], ['W', 0, null, -0.8, G1, 0, 0xd8cda9]],
  panes: [['S', 0.8, 6.8, 0.1, 2.8, 0.05, BIG, CAFE, 4], ['S', 7.6, 12.8, 0.1, 2.8, 0.05, BIG, CAFE, 4], ['S', 15.3, 20.2, 0.1, 2.8, 0.05, BIG, CAFE, 3], ['W', 1.5, 9, 0.2, 2.8, 0.05, BIG, SMALL, 5], ['W', 11.5, 19.4, 0.1, 2.8, 0.05, BIG, CAFE, 5]],
  boxes: [
    ['S', 0, 20.87, 3.95, 4.6, 0, 2, SAND], ['W', 0, 20.2, 3.95, 4.6, 0, 1.6, SAND], ['S', 12.5, 14.2, G1, H1 - 3, 0, 0.35, 0xe9e9e7],
    ...[4, 5, 6].map((k) => ['S', 0, 9.6, G1 + F1 * k - 0.35, G1 + F1 * k + 0.35, 1.6, 2.7, SAND]), ['S', 0, 9.6, H1 - 0.3, H1 + 0.35, 0, 2.7, SAND], ['S', 9.6, 20.87, H1 - 0.3, H1 + 0.35, 0, 1.8, SAND], ['S', 9.45, 9.65, G1 + 4 * F1, H1, 0, 2.6, 0x6d6e70],
    ['S', 7, 7.4, -0.4, 3.9, 0, 0.12, 0xc5b98f],
  ],
  rails: [...[4, 5, 6].map((k) => ['S', 0, 9.6, G1 + F1 * k + 0.35, 0.75, 2.66, 'glass', 0xa6bab8])],
  cloths: [[0, 6.6], [6.75, 13.7], [13.85, 20.8]].map(([a, z]) => ['S', a, z, 3.9, 2, 1.25, 0x35302a, 1.3]).concat([['W', 11.3, 20.1, 3.9, 1.6, 1.1, 0x35302a, 0.9]]),
  boards: [['S', 13.1, 14.9, 2.15, 2.55, 0.06, 'name', 0.4], ['S', 1.2, 6.4, 0.5, 1.15, 0.08, 'letters', 0.1], ['S', 15.5, 20, 0.5, 1.15, 0.08, 'letters', 0.1]],
  pictures: {
    name: [180, 40, (g, w, h) => { ground(g, w, h, '#d8cda9'), says(g, 'TRIBECA', w / 2, h / 2, w * 0.92, 'slab', 32, '#2b2824'); }],
    letters: [330, 42, (g, w, h) => { ground(g, w, h, '#2a2b2c'), (g.strokeStyle = '#8b8d8c'), (g.lineWidth = 4); for (let k = 0; k < 13; k++) g.beginPath(), k % 3 ? (g.moveTo(14 + k * 24, 36), g.lineTo(20 + k * 24, 6 + (k % 2) * 5), g.lineTo(28 + k * 24, 34)) : g.arc(22 + k * 24, 21, 11, 0.4 + k, 5 + k), g.stroke(); }],
  },
  street: [['clear', 'S', 10, 5, 10, 'tree'], ['orange', 'S', 2, 4.2, 0.85], ['orange', 'S', 11, 4.2, 0.5], ['orange', 'S', 18, 4.2, 0.5]],
  glows: [['S', 3.8, 1.5, 3.6, 2.4, 2, 1.4], ['S', 10.4, 1.5, 3.6, 2.4, 2, 1.4], ['S', 17.8, 1.5, 3.6, 2.4, 2, 1.4]],
};

// ---- white flats over the blue souvenir shop and the café Θερμαϊκός
const G2 = 4.4, F2 = 3.02, H2 = G2 + 7 * F2, NAVY = 0x22396e, WOOD = 0x4d2a22;
const hall = entrance('S', 6.95, 8.2, 2.9, { wood: 0x4a3a2c, glass: 0.3, jamb: 0x8a857b, leaves: 1 });
const cafe = {
  name: 'nikis-ntil-vogatsikou-n cafe', at: [130, 166], seed: 4814, levels: 8, gf: G2, fh: F2, back: 0, first: 1, paint: 0xefede7, slab: [0.35, 0xf1efea], flats: { rail: 'glass', iron: 0xc3cbc8, cloth: 0xddd5cb },
  ring: [[6.9, 5, 1], [-5.8, -4.1, 0], [3.1, -15.6, 2], [5.7, -13.6, 2], [12.2, -22.3, 0], [19.9, -15.9, 2], [13.9, -8.4, 2], [16.1, -6.8, 0]], frames: { S: { wall: 0 } }, storeys: { 0: [[0.3, 'blind'], [7.2, 'flats', { deep: 1.6 }], [14.1, 'flats', { deep: 1.6, rail: 'bars', iron: 0xe6e5e0 }], [15.58, 'blind']] },
  plain: [['S', 0, null, -0.8, G2, 0, 0xddd8cd]],
  panes: [...hall.panes, ['S', 1.9, 4.6, 0, 2.35, 0.09, BIG, SMALL, 2], ['S', 5.2, 6.4, 0, 2.35, 0.09, BIG, SMALL, 1], ['S', 8.5, 10.7, 0, 3, 0.05, BIG, CAFE, 2], ['S', 10.9, 13.3, 0, 3, 0.05, BIG, CAFE, 2], ['S', 13.5, 15.4, 0, 3, 0.05, BIG, CAFE, 1]],
  boxes: [
    ...hall.boxes, ['S', 1.3, 1.9, -0.4, 2.6, 0, 0.08, NAVY], ['S', 4.6, 5.2, -0.4, 2.6, 0, 0.08, NAVY], ['S', 6.4, 6.75, -0.4, 2.6, 0, 0.08, NAVY], ['S', 1.35, 6.7, 2.35, 2.75, 0, 0.08, NAVY], ['S', 1.6, 6.45, 2.75, 2.95, 0, 0.08, NAVY],
    ...[8.3, 10.7, 13.3, 15.3].map((u) => ['S', u, u + 0.22, -0.4, 3.2, 0.03, 0.2, WOOD]), ['S', 8.3, 15.5, 2.35, 2.5, 0.03, 0.18, WOOD], ['S', 8.5, 10.7, -0.4, 0.6, 0.03, 0.16, WOOD],
    ['S', 0, 15.58, 4.05, 4.45, 0, 1.9, 0xe4e0d8], ['S', 0, 14.1, H2 - 0.15, H2 + 0.3, 0, 1.7, 0xf1efea], ['S', 14.2, 14.5, G2, H2, 0, 0.3, 0xf1efea],
  ],
  rails: [['S', 0, 15.58, 4.45, 0.95, 1.85, 'glass', 0xb5cac0]],
  cloths: [['S', 0, 4.7, 4, 0.9, 0.35, 0xb9bdc8, 0.6], ['S', 4.8, 9.3, 4, 2.2, 1.15, 0x8f7763, 1], ['S', 9.4, 15.5, 4, 2.2, 1.2, 0x8f7763, 1]],
  boards: [['S', 0.05, 4.65, 3.66, 3.99, 0, 'stripes', 0, 'cloth'], ['S', 5.9, 8.2, 2.98, 3.96, 0, 'globe', 0.15, 'cloth'], ['S', 11.3, 13.6, 2.93, 3.96, 0, 'globe', 0.15, 'cloth'], ['S', 5, 6.5, 2.42, 2.8, 0.1, 'script', 0.3], ['S', 3.7, 5.3, 0.1, 1.5, 0.35, 'goods', 0.1]],
  pictures: {
    stripes: [260, 36, (g, w, h) => { ground(g, w, h, '#e6e4e0'), (g.fillStyle = '#33406c'); for (let x = 0; x < w; x += 13) g.fillRect(x, 0, 6, h); }],
    globe: [250, 226, (g, w, h) => { ground(g, w, h, '#8f7763'), g.scale(1, 1.4); const slab = (x, y, a, b, turn, col) => (g.save(), g.translate(x, y), g.rotate(turn), (g.fillStyle = col), g.fillRect(-a / 2, -b / 2, a, b), g.restore()); slab(118, 84, 196, 122, -0.16, '#2458a4'), slab(126, 82, 160, 132, 0.08, '#dc9430'); (g.fillStyle = '#2f6cb8'), g.beginPath(), g.arc(125, 90, 42, 0, 7), g.fill(); (g.fillStyle = '#f2f0ea'); for (const [x, y, a, b] of [[108, 74, 15, 11], [113, 104, 8, 15], [140, 76, 12, 8], [143, 98, 9, 17]]) g.beginPath(), g.ellipse(x, y, a, b, 0.5, 0, 7), g.fill(); (g.strokeStyle = '#f2f0ea'), (g.lineWidth = 4), g.beginPath(), g.ellipse(125, 102, 82, 17, 0.12, 0.1, 3.4), g.stroke(), [...'ΘΕΡΜΑΪΚΟΣ'].forEach((c, k) => { const a = -2.35 + k * 0.4; g.save(), g.translate(125 + 58 * Math.cos(a), 88 + 58 * Math.sin(a)), g.rotate(a + Math.PI / 2), says(g, c, 0, 0, 28, 'fat', 27, '#b52a1c'), g.restore(); }); }],
    script: [140, 36, (g, w, h) => { ground(g, w, h, '#22396e'), (g.strokeStyle = '#eef0f4'), (g.lineWidth = 2.5), g.beginPath(), g.moveTo(14, 12); for (let k = 0; k < 11; k++) g.quadraticCurveTo(18 + k * 10, k % 2 ? 4 : 34, 24 + k * 10, 18); g.stroke(); }],
    goods: [140, 122, (g, w, h) => { ground(g, w, h, '#cfc9bd'); for (let k = 0; k < 110; k++) (g.fillStyle = ['#2f4a7c', '#e8e4da', '#6f9f58', '#c8b48a', '#34363c', '#8fb4cc'][(k * 5 + (k >> 2)) % 6]), g.fillRect((k * 37) % 132, (k * 23 + (k % 7) * 5) % 116, 5 + ((k * 3) % 8), 6 + ((k * 7) % 11)); }],
  },
  street: [['clear', 'S', 8, 5, 8, 'tree']],
  glows: [['S', 4, 1.4, 3.2, 2.6, 2.3, 1.7], ['S', 10, 1.5, 3.2, 2.5, 1.7, 1], ['S', 13.6, 1.5, 3.2, 2.5, 1.7, 1]],
};

// ---- the tall one: closed balconies at both sides, open ones between them
const G3 = 4.5, F3 = 2.95, H3 = G3 + 9 * F3, CHALK = 0xf0ede5, FAWN = 0xb8aa97;
const tall = {
  name: 'nikis-ntil-vogatsikou-n tall', at: [143, 175], seed: 4813, levels: 10, gf: G3, fh: F3, back: 0, first: 1, paint: CHALK, slab: [0.35, CHALK], flats: { rail: 'wall', iron: CHALK, cloth: 0xd9cfc4 },
  ring: [[5.8, 4.9, 1], [-6.1, -4, 0], [3.1, -15.8, 2], [8.5, -23.1, 2], [20.7, -13.5, 0]], frames: { S: { wall: 0 } },
  storeys: { 0: [[3.8, 'flats', { deep: 1.7 }], [10, 'flats', { rail: 'bars', iron: 0xd3d2cc, deep: 1.2 }], [14.7, 'flats', { deep: 1.8 }], [14.86, 'blind']] },
  plain: [['S', 0, null, -0.8, G3, 0, 0x8e8776]],
  panes: [['S', 0.4, 5.9, 0, 3.1, 0.05, BIG, CAFE, 4], ['S', 6.9, 9.4, 0, 2.7, 0.05, DOOR], ['S', 10.3, 10.9, 0, 2.9, 0.05, BIG, OFFICE, 1], ['S', 12.7, 13.4, 0, 2.4, 0.07, BIG, OFFICE, 1]],
  boxes: [
    ['S', 3.7, 3.9, G3, H3, 0, 1.75, CHALK], ['S', 9.9, 10.1, G3, H3, 0, 1.85, CHALK], ['S', 0, 14.86, H3 - 0.2, H3 + 0.3, 0, 1.6, CHALK],
    ['S', 0, 5.9, 3.65, 4.3, 0, 1.7, 0xe3ddcf], ['S', 5.9, 9.5, 3.8, 4.45, 0, 2, 0xe3ddcf], ['S', 9.5, 14.86, 3.65, 4.3, 0, 1.7, 0xe3ddcf],
    ['S', 6, 6.7, -0.4, 3.7, 0, 0.3, 0x38352f], ['S', 9.5, 10.2, -0.4, 3.7, 0, 0.4, 0x8c7461], ['S', 12.5, 12.7, -0.4, 2.7, 0.03, 0.14, 0xc4a94e], ['S', 14.4, 14.86, -0.4, 3.7, 0, 0.3, 0xbdb5a4],
  ],
  cloths: [['S', 0, 5.5, 3.6, 2.2, 1.05, FAWN, 0.9], ['S', 9.5, 14.8, 3.6, 2, 1.15, FAWN, 0.9]],
  boards: [['S', 11, 12.5, 0.1, 2.4, 0.06, 'film', 0.1], ['S', 13.45, 14.4, 0.1, 2.4, 0.06, 'film', 0.1], ['S', 0.6, 5.8, 2.5, 3, 0.09, 'lamps', 0.9]],
  pictures: {
    film: [60, 90, (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#a9a48a'), f.addColorStop(0.4, '#c6c0a2'), f.addColorStop(1, '#a39e84'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = '#6d6a5e'), g.fillRect(0, 0, w, 3), g.fillRect(0, 0, 2, h); }],
    lamps: [260, 26, (g, w, h) => { ground(g, w, h, '#2b1c12'); for (let k = 0; k < 13; k++) (g.fillStyle = '#f59a3a'), g.beginPath(), g.ellipse(12 + k * 19.6, 9 + 9 * ((k * 7) % 3) * 0.4, 7, 4.5, 0, 0, 7), g.fill(); }],
  },
  street: [['clear', 'S', 7.4, 5, 7, 'tree'], ['planter', 'S', 8.8, 1.2], ['planter', 'S', 14.6, 2.4]],
  glows: [['S', 3, 1.5, 3.4, 2.6, 1.7, 1]],
};

// ---- white flats with cream railings over the pub and the souvenirs
const G4 = 3.8, F4 = 3.02, H4 = G4 + 6 * F4, OAK = 0x47271f;
const white = entrance('S', 9.7, 12.7, 3.1, { wood: 0xf0eee8, glass: 0.12, light: 0.7, jamb: 0xdedad0 });
const pub = {
  name: 'nikis-ntil-vogatsikou-n pub', at: [155, 185], seed: 4812, levels: 7, gf: G4, fh: F4, back: 0, first: 1, paint: 0xefede6, slab: [0.25, 0xefece3], flats: { rail: 'bars', iron: 0xe5dfd0, cloth: 0xcfc8b8, deep: 1.4 },
  ring: [[7, 5.7, 1], [-6.2, -5.1, 0], [2.7, -15.9, 2], [4.7, -14.3, 2], [10.4, -21.7, 2], [21.9, -12, 0]], frames: { S: { wall: 0 } }, storeys: { 0: [[0.5, 'blind'], [8.4, 'flats'], [16.5, 'flats'], [17.08, 'blind']] },
  plain: [['S', 0, null, -0.8, G4, 0, 0xe2ddd2], ['S', 0.4, 8.9, -0.8, 3.3, 0.02, 0xa8855c]],
  panes: [...white.panes, ['S', 14, 16.8, 0, 2.5, 0.05, BIG, SMALL, 2]],
  boxes: [
    ...white.boxes, ...[0.4, 3.9, 5, 8.5].map((u) => ['S', u, u + 0.22, -0.4, 3.2, 0.02, 0.16, OAK]), ['S', 0.4, 8.7, 3, 3.2, 0.02, 0.2, OAK], ['S', 0.6, 3.9, 0.85, 1, 0.02, 0.16, OAK], ['S', 6.5, 8.5, 0.85, 1, 0.02, 0.16, OAK],
    ['S', 8.9, 9.5, -0.4, 3.6, 0, 0.12, 0xf2f0ea], ['S', 0.3, 16.6, H4 - 0.12, H4 + 0.2, 0, 1.4, 0xefece3], ['S', 13.7, 17, 2.62, 3.5, 0, 0.5, 0xd9d6cf], ['S', 8, 15.2, H4 + 2.3, H4 + 2.4, -2.5, 1.3, 0xd8cfb4], ['S', 8, 8.1, H4, H4 + 2.3, 1.1, 1.2, 0xd8cfb4], ['S', 15.1, 15.2, H4, H4 + 2.3, 1.1, 1.2, 0xd8cfb4],
  ],
  rails: [['S', 0.5, 16.5, H4 + 0.2, 0.9, 1.35, 'bars', 0xe5dfd0]],
  cloths: [['S', 0.1, 8.7, 3.65, 1.9, 0.75, 0x756b5d], ['S', 13.7, 17, 3.78, 0.9, 0.3, 0xe4e4e2, 0.5]],
  boards: [
    ['S', 0.6, 3.9, 1, 3, 0.08, 'sash', 0.35], ['S', 6.5, 8.5, 1, 3, 0.08, 'sash', 0.35], ['S', 5.22, 6.5, 0.05, 3, 0.08, 'leaf', 0.3], ['S', 5.8, 8.4, 2.7, 2.89, 1.94, 'stout', 0.2], ['S', 0.6, 3.2, 2.7, 2.89, 1.94, 'stout', 0.2],
    ['S', 13.75, 16.95, 2.64, 3.48, 0.52, 'souvenirs', 0.9], ['S', 13.75, 16.95, 3.49, 3.76, 0, 'blue', 0, 'cloth'], ['S', 12.8, 14, 0, 2.1, 0.7, 'wares', 0.2], ['S', 16.2, 17.05, 0, 2.1, 0.7, 'wares', 0.2],
    ['S', 5.2, 8.1, G4 + 2.25, G4 + 2.72, 0.2, 'lipo', 0.3], ['S', 1.2, 4.1, G4 + 2.25, G4 + 2.72, 0.2, 'clinic', 0.3],
  ],
  pictures: {
    sash: [130, 80, (g, w, h) => { ground(g, w, h, '#4e2820'); for (let y = 0; y < 3; y++) for (let x = 0; x < 6; x++) (g.fillStyle = y ? '#54483a' : '#b79c68'), g.fillRect(3 + x * 21, 4 + y * 25.5, 18, 22); }],
    leaf: [60, 135, (g, w, h) => { ground(g, w, h, '#47271f'); for (let y = 0; y < 5; y++) for (let x = 0; x < 3; x++) (g.fillStyle = y < 2 ? '#b79c68' : '#54483a'), g.fillRect(8 + x * 15.5, 8 + y * 19, 13, 16); (g.fillStyle = '#4a221b'), g.fillRect(10, 106, 40, 20); }],
    stout: [190, 20, (g, w, h) => { ground(g, w, h, '#756b5d'), says(g, 'GUINNESS', w / 2, 11, 130, 'slab', 18, '#2a2521'); }],
    souvenirs: [330, 88, (g, w, h) => { ground(g, w, h, '#dcdad4'), (g.fillStyle = '#2a62b4'), g.fillRect(14, 14, 44, 36), (g.fillStyle = '#eef0f4'); for (const y of [19, 27, 35, 43]) g.fillRect(14, y, 44, 3.5); (g.fillStyle = '#2a62b4'), g.fillRect(14, 14, 19, 19), (g.fillStyle = '#eef0f4'), g.fillRect(21.5, 14, 4, 19), g.fillRect(14, 21.5, 19, 4), says(g, 'SOUVENIRS', 196, 33, 250, 'fat', 48, '#c8242c'), (g.fillStyle = '#c8242c'), g.fillRect(8, 60, w - 16, 22), says(g, 'HANDMADE GREEK ART · GIFTS · ACCESSORIES', w / 2, 72, w - 30, 'plain', 14, '#f4f2ee'); }],
    blue: [230, 24, (g, w, h) => { ground(g, w, h, '#dfe2e4'), (g.fillStyle = '#2f629c'); for (let x = 0; x < w; x += 23) g.fillRect(x, 0, 12, h); }],
    wares: [84, 140, (g, w, h) => { ground(g, w, h, '#4a4540'); for (let k = 0; k < 130; k++) (g.fillStyle = ['#d8b45a', '#5f9fc4', '#e9e4d8', '#c8503c', '#6fae84', '#e2dfe6', '#2f5a98'][(k * 5 + (k >> 3)) % 7]), g.fillRect(3 + (k % 10) * 8, 4 + Math.floor(k / 10) * 10.4, 4 + ((k * 3) % 4), 5 + ((k * 7) % 4)); }],
    lipo: [210, 34, (g, w, h) => { ground(g, w, h, '#33433f'), says(g, 'Smartlipo', w * 0.42, 18, 120, 'round', 25, '#e6eae6'), (g.fillStyle = '#e6eae6'), g.beginPath(), g.ellipse(168, 17, 5, 12, 0.35, 0, 7), g.fill(); }],
    clinic: [210, 34, (g, w, h) => { ground(g, w, h, '#2f3a33'), (g.fillStyle = '#c9cdc4'), g.fillRect(14, 14, 70, 7), says(g, 'LASER CLINIC', 146, 20, 104, 'plain', 14, '#cbb765'); }],
  },
  street: [['clear', 'S', 8.5, 5, 8.5, 'tree'], ['orange', 'S', 1.6, 4.2, 0.65], ['privet', 'S', 10.4, 4.2, 0.65]],
  glows: [['S', 15.4, 1.5, 3.8, 3, 2.7, 2.2], ['S', 5, 1.4, 3, 2.2, 1.5, 0.9]],
};

// ---- the big corner over Marina Rinaldi, its terraces white with smoked glass
const G5 = 6.7, F5 = 2.95, H5 = G5 + 7 * F5, MILK = 0xf4f3ef, BUFF = 0xe9debb, STONE = 0x7d6a52, IN = 1.9;
const corner = {
  name: 'nikis-ntil-vogatsikou-n corner', at: [173, 200], seed: 4811, levels: 8, gf: G5, fh: F5, back: 0, first: 1, paint: BUFF, slab: [0.5, MILK], flats: { rail: 'glass', iron: 0xa0958a, cloth: 0xd9d4c8, deep: IN },
  ring: [[9.3, -11.4, 2], [23.3, -28.3, 0], [27.5, -33, 1], [39.1, -23.5, 1], [11.2, 10.2, 1], [-11, -9.3, 0], [-1.7, -20.5, 2]], frames: { S: { wall: 4 }, E: { wall: 3 } },
  storeys: { 4: [[8.7, 'flats'], [12.4, 'flats', { rail: 'wall', iron: MILK, cloth: false }], [19.4, 'flats'], [28.8, 'flats', { deep: 2.3 }], [29.57, 'blind']], 3: [[1, 'blind'], [11, 'flats'], [13, 'blind'], [24, 'flats'], [26, 'blind'], [42, 'flats'], [43.67, 'blind']] },
  plain: [['S', 0, null, -0.8, G5, 0, 0xe6dab6], ['E', 0, null, -0.8, G5, 0, 0xe6dab6]],
  panes: [
    ['S', 1, 5.9, 0.2, 2.9, 0.05, BIG, CLOTHES, 3], ['S', 8.7, 9.6, 0, 2.5, 0.07, BIG, SMALL, 1], ['S', 12.8, 14.8, 0, 2.9, 0.05, DOOR], ['S', 16.3, 21.6, 0.3, 2.9, 0.05, BIG, CLOTHES, 3], ['S', 22.6, 25, 0.3, 2.9, 0.05, BIG, CLOTHES, 2],
    ['E', 1.4, 8, 0.3, 2.9, 0.05, BIG, CLOTHES, 4], ['E', 9.5, 17, 0.3, 2.9, 0.05, BIG, SMALL, 5], ['E', 19, 27, 0.3, 2.9, 0.05, BIG, OFFICE, 5], ['E', 29, 40, 0.3, 2.9, 0.05, BIG, OFFICE, 7],
    ['S', 20.5, 27.9, H5 + 0.3, H5 + 2.4, 1.56, BIG, OFFICE, 6, 8],
  ],
  boxes: [
    ['S', 0, 29.57, 3.9, 4.65, 0, 1.7, MILK], ['E', 0, 43.67, 3.9, 4.65, 0, 1.7, MILK], ['S', 0, 19.4, H5 - 0.25, H5 + 0.25, 0, 2, MILK], ['S', 19.4, 28.9, H5 - 0.25, H5 + 0.75, 0, 2.4, MILK], ['S', 19.6, 28.9, H5 + 0.25, H5 + 2.9, -8, 1.5, BUFF], ['S', 19.3, 29.2, H5 + 2.6, H5 + 3.1, -8.2, 2.3, MILK],
    ...[[0, 0.8], [6, 6.6], [11.6, 12.6], [15, 16.1], [21.7, 22.5], [28, 29.57]].map(([a, z]) => ['S', a, z, -0.4, 3.9, 0, 0.2, STONE]), ['E', 0, 1.3, -0.4, 3.9, 0, 0.2, STONE],
    ['S', 16.4, 17.4, 4.7, 5.5, 0.1, 0.5, 0xe2e0d8], ['S', 21.4, 22.4, 4.7, 5.5, 0.1, 0.5, 0xe2e0d8],
  ],
  cloths: [['S', 0.1, 4.9, 3.85, 1.9, 1.1, 0xd3cdbe, 0.8], ['S', 5, 11.3, 3.85, 1.9, 1.1, 0xd3cdbe, 0.8], ['S', 15.2, 29.4, 3.85, 1.9, 1.1, 0x8f948e, 0.8]],
  boards: [
    ['S', 24.6, 28.2, 2.85, 3.4, 0, 'marina', 0.2, 'cloth'], ['S', 25.1, 27.9, 0.3, 2.9, 0.07, 'poster', 0.5], ['S', 6.7, 8.65, 0.15, 2.9, 0.06, 'film', 0.15], ['S', 9.65, 11.5, 0.15, 2.9, 0.06, 'film', 0.15],
    ...up(7, (k) => [['S', 9, 12.1, G5 + F5 * k + 0.08, G5 + F5 * k + 0.78, IN + 0.09, 'holes']]), ...[[7.4, 9.8], [18.2, 20.8], [23.6, 26.2]].map(([a, z]) => ['S', a, z, 4.9, 5.75, 0.05, 'arch']),
  ],
  pictures: {
    marina: [360, 110, (g, w, h) => { ground(g, w, h, '#8f948e'), says(g, 'MARINA RINALDI', w / 2, 46, w * 0.94, 'thin', 58, '#2b2d2c', 500), (g.strokeStyle = '#2b2d2c'), (g.lineWidth = 2), g.beginPath(), g.moveTo(140, 80), g.quadraticCurveTo(200, 106, 262, 80), g.stroke(); }],
    poster: [180, 165, (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#6a5136'), f.addColorStop(0.5, '#c39a63'), f.addColorStop(1, '#55402c'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.strokeStyle = '#e2c08a'), (g.lineWidth = 6); for (let k = 0; k < 7; k++) g.beginPath(), g.arc(95, 150, 26 + k * 17, 3.5, 5.6), g.stroke(); says(g, 'MARINA', 90, 26, 110, 'thin', 23, '#f0e8da', 500), says(g, 'RINALDI', 90, 50, 110, 'thin', 23, '#f0e8da', 500); }],
    film: [80, 116, (g, w, h) => { ground(g, w, h, '#3b3833'); const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#b3ad95'), f.addColorStop(1, '#d6d0ba'), (g.fillStyle = f), g.fillRect(3, 3, w - 6, h - 6); }],
    holes: [140, 32, (g, w, h) => { ground(g, w, h, '#f0efea'); for (let k = 0; k < 4; k++) (g.fillStyle = '#8c857c'), g.fillRect(9 + k * 32, 6, 25, 20), (g.fillStyle = '#d9d5cc'), g.fillRect(20 + k * 32, 6, 3, 20), g.fillRect(9 + k * 32, 15, 25, 3); }],
    arch: [130, 46, (g, w, h) => { ground(g, w, h, '#e0d4b1'), (g.fillStyle = '#f1ece0'), g.beginPath(), g.ellipse(65, 46, 62, 42, 0, Math.PI, 0), g.fill(), (g.fillStyle = '#555b5c'), g.beginPath(), g.ellipse(65, 46, 54, 35, 0, Math.PI, 0), g.fill(), (g.fillStyle = '#e4dcc4'), g.fillRect(47, 12, 3, 34), g.fillRect(80, 12, 3, 34); }],
  },
  street: [['clear', 'S', 7, 5, 8, 'tree'], ['clear', 'S', 21, 5, 8, 'tree'], ['orange', 'S', 4.8, 4.3, 0.75], ['orange', 'S', 14.6, 4.3, 0.75], ['orange', 'S', 22, 4.3, 0.5], ['planter', 'S', 6.3, 1.2], ['planter', 'S', 12, 1.2]],
  glows: [['S', 3.5, 1.5, 3.2, 2.4, 2.2, 1.7], ['S', 19, 1.5, 3.6, 2.5, 2.3, 1.9], ['S', 25, 1.5, 3.6, 2.5, 2.3, 1.9]],
};
export const PORTRAITS = { '21_27': { 4817: tribeca, 4814: cafe, 4813: tall, 4812: pub, 4811: corner } };
