// Εγνατία from Σβορώνου to Λέοντος Σοφού, south side, three houses of the twenties, measured on panoramas of 23 May 2026 (mapillary 1686464025707951, 988425150464873, 1167952985462871) and of Tuesday 11 August 2026 (1373227064996326, 1592316232298177, 1742597443532337).
import { BIG, CLOTHES, DOOR, OFFICE, SMALL, ground, plate, says } from './draw.js';

const AT = [-232, -715], up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat(), BLACK = 0x1f1f21, L = 0x2c2d30;
const lamps = (word, w = 240, h = 32, col = '#ff3b30') => [w, h, (g) => { ground(g, w, h, '#1a0909'), says(g, word, w / 2, h * 0.54, w * 0.92, 'tech', h * 0.82, col); }];
const doors = (wall, glass) => [84, 104, (g, w, h) => { ground(g, w, h, wall), (g.strokeStyle = '#efe9da'), (g.lineWidth = 7), g.strokeRect(6, 5, w - 12, h), (g.strokeStyle = glass), (g.lineWidth = 2), g.strokeRect(11, 10, w - 22, h); }];
const upright = (word, ink, col, w = 34, h = 220) => [w, h, (g) => { ground(g, w, h, ink), [...word].forEach((c, k) => c !== ' ' && says(g, c, w / 2, (h * (k + 0.7)) / (word.length + 0.4), w * 0.8, 'plain', Math.min(w * 0.75, (h / word.length) * 0.92), col)); }];

// ---- the grey-brown house whose top storey stands back behind the cornice
const G1 = 5.8, F1 = 3.5, C1 = G1 + 3 * F1, L1 = 11.73, STONE = 0xd0c4b4, MAUVE = 0xb29c8d, SIDE = [[2, 0], [9.6, 0]], MID = [[5.85, 0.7]];
const stone = {
  name: 'egnatia-svoronou-sofou-b-s stone', at: AT, seed: 32016, levels: 5, gf: G1, fh: F1, back: 1, first: 9, paint: STONE, worn: 0.3,
  ring: [[-8.9, 6.1, 0], [-8.3, 6.5, 0], [-10.4, 9.5, 2], [-13, 7.7, 2], [-15.9, 11.9, 2], [-20.7, 8.7, 2], [-17.7, 4.3, 2], [-20.5, 2.4, 0], [-12.1, -9.9, 1], [-2.4, -3.3, 0]], frames: { N: { wall: 8 } }, storeys: { 8: [[L1, 'blind']] },
  plain: [['N', 0, null, -0.8, G1, 0, L]],
  panes: [
    ...up(3, (k) => [...SIDE, ...MID].map(([u, o]) => ['N', u - 0.5, u + 0.5, G1 + F1 * k + 0.12, G1 + F1 * k + 2.5, o + 0.07, BIG, OFFICE, 2, k + 1])), ...[[1.2, 2.8], [4.4, 7.2], [8.8, 10.4]].map(([a, z]) => ['N', a, z, 4.5, 5.5, 0.05, BIG, OFFICE, 2, 1]),
    ['N', 0.65, 2.1, 0, 2.6, 0.05, DOOR], ['N', 5.5, 7.75, 0.05, 3, 0.05, BIG, SMALL, 2], ['N', 7.95, 9, 0.05, 3, 0.05, BIG, SMALL, 1], ['N', 9.4, 11.5, 0.3, 2.7, 0.05, BIG, SMALL, 2],
  ],
  boxes: [
    ['N', 4.1, 7.6, G1, C1 - 0.4, 0, 0.7, STONE], ['N', 3.6, 8.1, C1 - 0.4, C1, 0, 1.6, 0xbcae9c], ['N', -0.1, L1 + 0.05, C1 - 0.3, C1 + 0.1, -0.1, 0.9, 0xbcae9c], ...[0, 11.35].map((u) => ['N', u, u + 0.38, G1, C1, 0, 0.15, 0xddd2c2]),
    ...up(3, (k) => SIDE.map(([u]) => ['N', u - 1.05, u + 1.05, G1 + F1 * k - 0.08, G1 + F1 * k + 0.1, 0, 0.9, 0xc9bcab])), ['N', 0, L1, 3.7, 4.1, 0, 1.9, 0x252426],
    ['N', 0, 0.6, -0.8, 3.7, 0, 0.25, 0xa39a8c], ['N', 2.1, 2.35, -0.8, 3.7, 0, 0.25, BLACK], ['N', 3.65, 5.4, -0.8, 3.7, 0, 0.2, BLACK], ['N', 9.05, 9.35, -0.8, 3.7, 0, 0.25, BLACK], ['N', 9.3, 11.7, 2.75, 3.7, 0, 0.3, 0x45413c],
  ],
  rails: up(3, (k) => SIDE.map(([u]) => ['N', u - 1.05, u + 1.05, G1 + F1 * k + 0.1, 0.95, 0.85, 'ornate', 0x35373a])),
  boards: [
    ...up(3, (k) => [...SIDE, ...MID].map(([u, o]) => ['N', u - 0.85, u + 0.85, G1 + F1 * k + 0.1, G1 + F1 * k + 2.85, o + 0.03, 'door'])), ...SIDE.map(([u]) => ['N', u - 1.55, u + 1.55, G1 + 2 * F1 + 2.4, C1 - 0.35, 0.02, 'stripes']),
    ['N', 2.35, 3.65, 0, 2.1, 0.06, 'green', 0.9], ['N', 2.35, 3.65, 2.15, 3.1, 0.06, 'leafs', 1.1], ['N', 5.42, 5.5, 0.05, 3, 0.1, 'tube', 1.6], ['N', 7.8, 7.88, 0.05, 3, 0.1, 'tube', 1.6], ['N', 9.1, 9.18, 0.05, 3, 0.27, 'tube', 1.6], ['N', 6.2, 7.2, 2.3, 2.9, 0.08, 'shoes', 0.3], ['N', 9.6, 11.4, 2.9, 3.5, 0.33, 'slas', 0.1], ['N', 9.5, 10.4, 0.5, 1.9, 0.07, 'paper'], ['N', 10.6, 11.4, 0.4, 2.1, 0.07, 'paper'],
  ],
  pictures: {
    door: doors('#c3b19f', '#7f8b92'), stripes: [124, 30, (g, w, h) => { ground(g, w, h, '#b29c8d'), (g.fillStyle = '#c9b8a8'); for (let x = 3; x < w; x += 8) g.fillRect(x, 3, 3, h - 6); }],
    green: [16, 26, (g, w, h) => ground(g, w, h, '#5cc425')], tube: [4, 40, (g, w, h) => ground(g, w, h, '#f0edff')],
    leafs: [120, 88, (g, w, h) => { ground(g, w, h, '#16210f'), (g.strokeStyle = '#a8f04a'), (g.lineWidth = 4), g.beginPath(), g.arc(60, 42, 27, 0, 7), g.stroke(), (g.fillStyle = '#a8f04a'); for (const a of [-0.9, -0.3, 0.3, 0.9]) g.save(), g.translate(60, 58), g.rotate(a), g.beginPath(), g.ellipse(0, -18, 4, 16, 0, 0, 7), g.fill(), g.restore(); g.fillRect(6, 22, 16, 34), g.fillRect(98, 22, 16, 34); }],
    shoes: plate(100, 60, '#2a1416', [['SHOES', 0.5, 'plain', 27, '#d8b9b4']]), slas: [90, 30, (g, w, h) => { ground(g, w, h, '#6b6558'), (g.fillStyle = '#e3dcc6'); for (const [x, q] of [[18, 9], [31, 5], [40, 12], [56, 10]]) g.fillRect(x, 9, q, 12); }],
    paper: [70, 110, (g, w, h) => { ground(g, w, h, '#6d6a63'), (g.fillStyle = '#c9c4b2'); for (const [x, y, q, r] of [[4, 6, 28, 36], [38, 12, 26, 30], [8, 50, 50, 24], [14, 82, 40, 20]]) g.fillRect(x, y, q, r); }],
  },
  glows: [['N', 3, 1.6, 2.4, 1.2, 1.9, 1.6], ['N', 7, 1.6, 3, 3, 2.1, 2]],
};

// ---- the pale yellow hotel, narrow shops under it
const G2 = 6, F2 = 3.6, C2 = G2 + 3 * F2, L2 = 12.73, LEMON = 0xdfd49a, IVORY = 0xe6dcc6, EAVES = [[1.75, 1.2], [6.4, 2.3], [11, 1.2]];
const hotel = {
  name: 'egnatia-svoronou-sofou-b-s hotel', at: AT, seed: 32024, levels: 4, gf: G2, fh: F2, back: 0, first: 9, paint: LEMON, worn: 0.25,
  ring: [[-0.2, 16.3, 2], [-10.4, 9.5, 0], [-8.3, 6.5, 0], [-8.9, 6.1, 0], [-2.4, -3.3, 1], [8.1, 3.9, 0]], frames: { N: { wall: 4 } }, storeys: { 4: [[L2, 'blind']] },
  plain: [['N', 0, null, -0.8, 3.9, 0, L], ['N', 0, null, 3.9, G2, 0, 0xc6bca3, 0.4], ['N', 3.6, 9.2, G2, C2, 0.03, IVORY, 0.2]],
  panes: [
    ...up(3, (k) => [[1.75, 0.55, 2], [5.55, 0.5, 2], [7.25, 0.5, 2], [11, 0.55, 2]].map(([u, q, n]) => ['N', u - q, u + q, G2 + F2 * k + 0.12, G2 + F2 * k + 2.55, 0.08, BIG, OFFICE, n, k + 1])), ...[[1, 2.6], [4.2, 5.7], [8, 9.5], [10.2, 11.8]].map(([a, z]) => ['N', a, z, 4.65, 5.6, 0.05, BIG, OFFICE, 2, 1]),
    ['N', 0.45, 3, 0.05, 2.9, 0.05, BIG, CLOTHES, 2], ['N', 3.35, 5.4, 0.05, 2.75, 0.05, BIG, SMALL, 2], ['N', 5.75, 7, 0, 2.6, 0.05, DOOR, OFFICE],
  ],
  boxes: [
    ...up(3, (k) => EAVES.map(([u, q]) => ['N', u - q, u + q, G2 + F2 * k - 0.08, G2 + F2 * k + 0.1, 0, 0.95, IVORY])), ['N', -0.05, L2, C2 - 0.35, C2, 0, 0.65, IVORY], 
    ['N', 0, 5.5, 3.7, 4.1, 0, 1.5, 0x3a3632], ['N', 5.5, 7.3, 3.8, 4.2, 0, 1.2, 0x5a3230], ['N', 7.3, 9.3, 3.9, 4.6, 0, 0.9, 0xc9962c], ['N', 0, 0.4, -0.8, 3.7, 0, 0.3, BLACK], ['N', 3.02, 3.32, -0.8, 3.7, 0, 0.3, BLACK], ['N', 5.42, 5.72, -0.8, 3.8, 0, 0.3, 0x6b2f2c], ['N', 7.05, 7.35, -0.8, 3.8, 0, 0.3, 0x6b2f2c], ['N', 9.45, L2, 2.95, 4.3, 0, 0.15, 0x8d6a5c], ['N', 12.4, L2, -0.8, 3, 0, 0.3, 0xb9ae9c],
  ],
  rails: up(3, (k) => EAVES.map(([u, q]) => ['N', u - q, u + q, G2 + F2 * k + 0.1, 0.95, 0.9, 'ornate', 0x2f3032])),
  boards: [
    ...up(3, (k) => [1.75, 5.55, 7.25, 11].map((u) => ['N', u - 0.8, u + 0.8, G2 + F2 * k + 0.1, G2 + F2 * k + 2.85, 0.05, 'door'])),
    ['N', 0.9, 2.6, 2.3, 2.8, 0.09, 'loco', 0.3], ['N', 3.3, 5.45, 2.85, 3.65, 0.3, 'phone', 0.6], ['N', 5.7, 7.1, 2.75, 3.6, 0.3, 'neon', 1], ['N', 5.7, 7.1, 4.3, 5.8, 1, 'rhomb', 0.25], ['N', 7.35, 9.2, 2.8, 3.85, 0.3, 'pawn', 0.7], ['N', 7.35, 9.05, 0, 2.8, 0.06, 'yellow', 0.3], ['N', 9.08, 9.42, 0, 2.8, 0.1, 'tall', 0.4], ['N', 9.2, 10.4, 3, 3.6, 0.6, 'led', 1.4], ['N', 9.6, 12.4, 0, 2.95, 0.05, 'together', 0.25],
  ],
  pictures: {
    door: doors('#dccfa9', '#7f8b92'), loco: plate(170, 50, '#262523', [['Localoco', 0.52, 'soft', 33, '#ece6d6']]),
    phone: [240, 90, (g, w, h) => { ground(g, w, h, '#dfe7ec'), says(g, 'PHONEHOUSE', w / 2, h * 0.3, w * 0.9, 'plain', 34, '#1f6fa8'), (g.fillStyle = '#4fa06a'), g.fillRect(24, 46, w - 48, 6), (g.fillStyle = '#1f6fa8'), g.fillRect(0, 60, w, 30), says(g, 'SERVICE ΚΙΝΗΤΩΝ', w / 2, 76, w * 0.7, 'plain', 19, '#eaf3f8'); }],
    neon: [150, 91, (g, w, h) => { ground(g, w, h, '#2a1a30'), says(g, 'HOTEL', w / 2, h * 0.5, w * 0.86, 'tech', 44, '#c83c5a'); }],
    rhomb: [130, 139, (g, w, h) => { ground(g, w, h, '#c6bca3'), (g.fillStyle = '#c95a76'), g.beginPath(), g.moveTo(w / 2, 0), g.lineTo(w, h / 2), g.lineTo(w / 2, h), g.lineTo(0, h / 2), g.fill(), (g.strokeStyle = '#e8c6cc'), (g.lineWidth = 3), g.beginPath(), g.moveTo(w / 2, 9), g.lineTo(w - 9, h / 2), g.lineTo(w / 2, h - 9), g.lineTo(9, h / 2), g.closePath(), g.stroke(), says(g, 'HOTEL', w / 2, h * 0.5, w * 0.72, 'plain', 30, '#f2dfe0'); }],
    pawn: [200, 113, (g, w, h) => { ground(g, w, h, '#e6c832'), says(g, 'ΕΝΕΧΥΡΟΔΑΝΕΙΣΤΗΡΙΟ', w / 2, 24, w * 0.94, 'plain', 20, '#2b261a'), says(g, 'ΚΕΝΤΡΙΚΗΣ', w / 2, 56, w * 0.6, 'plain', 22, '#2b261a'), says(g, 'ΘΕΣΣΑΛΟΝΙΚΗΣ', w / 2, 88, w * 0.84, 'plain', 22, '#2b261a'); }],
    yellow: [100, 165, (g, w, h) => { ground(g, w, h, '#d9bd2e'), (g.fillStyle = '#4a3a12'), g.fillRect(8, 8, 84, 10), (g.fillStyle = '#26221a'), g.fillRect(12, 48, 34, 20), g.fillRect(12, 76, 38, 18), g.fillRect(60, 118, 32, 20), (g.fillStyle = '#b3862a'); for (let y = 26; y < 160; y += 9) g.fillRect(56, y, 34 - ((y * 3) % 13), 3); }],
    tall: upright('ΑΓΟΡΑ ΧΡΥΣΟΥ', '#e6c832', '#3a2a12'), led: lamps('ΧΡΥΣΟΥ', 130, 62),
    together: [170, 180, (g) => { const w = 250, h = 264; g.scale(0.68, 0.682), ground(g, w, h, '#6b2a20'), (g.fillStyle = '#5a2119'); for (let y = 0; y < h; y += 9) g.fillRect(0, y, w, 2); (g.fillStyle = '#23201f'), g.fillRect(0, 0, w, 88), (g.fillStyle = '#c9c2b6'), g.beginPath(), g.arc(w / 2, 46, 36, 0, 7), g.fill(), (g.fillStyle = '#7a2f28'), g.fillRect(w / 2 - 44, 34, 88, 25), says(g, '2GETHER', w / 2, 47, 80, 'plain', 21, '#efe9dd'); for (const [x, y, q] of [[46, 128, 30], [128, 122, 34], [204, 136, 28], [84, 190, 34], [176, 196, 36]]) (g.fillStyle = '#b8563a'), g.beginPath(), g.ellipse(x, y, q, q * 0.55, 0, 0, 7), g.fill(), (g.fillStyle = '#d9a04a'), g.fillRect(x - q * 0.7, y - 3, q * 1.4, 6); (g.fillStyle = '#5f7a3a'); for (let k = 0; k < 8; k++) g.fillRect(8 + k * 31, 234 + (k % 2) * 6, 22, 14); }],
  },
  glows: [['N', 1.7, 1.6, 2.8, 2.2, 2, 2], ['N', 4.4, 1.6, 2.8, 1.8, 2, 2], ['N', 8.2, 1.6, 2.4, 1.6, 2, 1]],
};

// ---- Hotel Kastoria: yellow and white with blue bands, and a row of black shops round the corner
const G3 = 5, F3 = 3.6, C3 = G3 + 3 * F3, YELLOW = 0xe3bd72, WHITE = 0xe4dfd3, BLUE = 0x5b93b5;
const FACES = [['N', 23.5, [[2.1, 5.6, 2], [7.9, 16, 3], [18.3, 21.8, 2]], [0.4, 6.3, 16.6, 22.5]], ['E', 20.03, [[2, 5.5, 2], [8, 12, 2], [14.5, 18, 2]], [0.3, 6.4, 13, 19]]];
const SHOPS = [[0.7, 3.2], [3.6, 6.4], [6.8, 10.3], [10.6, 13.3], [13.8, 16.8], [17.4, 20.2], [20.7, 23.2]];
const kastoria = {
  name: 'egnatia-svoronou-sofou-b-s kastoria', at: AT, seed: 32018, levels: 4, gf: G3, fh: F3, back: 0, first: 9, paint: YELLOW, worn: 0.1,
  ring: [[8.1, 3.9, 1], [28, 16.4, 1], [17.1, 33.2, 0], [9, 28, 2], [10.7, 25.4, 2], [2.2, 19.9, 2], [4.8, 15.9, 2], [1.5, 13.7, 0]], frames: { N: { wall: 0 }, E: { wall: 1 } }, storeys: { 0: [[23.5, 'blind']], 1: [[20.03, 'blind']] },
  plain: FACES.flatMap(([f]) => [[f, 0, null, -0.8, 3.9, 0, BLACK], [f, 0, null, 3.9, G3, 0, BLUE, 0.2]]),
  panes: [
    ...FACES.flatMap(([f, , bays]) => up(3, (k) => bays.map(([a, z, n]) => [f, a + 0.25, z - 0.25, G3 + F3 * k + 0.12, G3 + F3 * k + 2.6, 0.06, BIG, OFFICE, n * 2, k + 1]))),
    ...SHOPS.map(([a, z], n) => ['N', a, z, 0.05, 2.65, 0.05, BIG, n === 0 || n === 1 || n === 6 ? SMALL : CLOTHES, 2]), ...[[1, 5], [6, 10], [11, 15], [16, 19.4]].map(([a, z]) => ['E', a, z, 0.1, 2.7, 0.05, BIG, SMALL, 3]),
  ],
  boxes: [
    ...FACES.flatMap(([f, len, bays, piers]) => [
      ...piers.map((u) => [f, u, u + 0.95, G3, C3 - 0.1, 0, 0.2, WHITE]), ...up(3, (k) => bays.map(([a, z, n]) => [f, a - 0.25, z + 0.25, G3 + F3 * k - 0.1, G3 + F3 * k + 0.1, 0, n > 2 ? 1.3 : 0.95, WHITE])),
      [f, -0.3, len + 0.3, C3 - 0.1, C3 + 0.25, 0, 0.8, WHITE], [f, 0, len, C3 + 0.25, C3 + 0.75, -0.3, 0.1, WHITE], [f, -0.9, len, 3.55, 3.95, 0, 1.9, 0x2a2624], [f, 0, len, G3 - 0.12, G3 + 0.02, 0, 0.25, WHITE],
    ]),
    ...[0.8, 6.9, 17].map((u) => ['N', u, u + 0.6, C3 + 0.75, C3 + 1.35, -0.3, 0.2, WHITE]),
  ],
  rails: FACES.flatMap(([f, , bays]) => up(3, (k) => bays.map(([a, z, n]) => [f, a - 0.25, z + 0.25, G3 + F3 * k + 0.1, 0.95, n > 2 ? 1.25 : 0.9, 'ornate', 0x5d4a40]))),
  boards: [
    ...FACES.flatMap(([f, , bays]) => [...up(3, (k) => bays.map(([a, z]) => [f, a, z, G3 + F3 * k + 2.68, G3 + F3 * k + 3.3, 0.04, 'blue'])), ...bays.flatMap(([a, z, n]) => up(n - 1, (q) => [[f, a + ((z - a) * (q + 1)) / n - 0.22, a + ((z - a) * (q + 1)) / n + 0.22, G3, C3 - 0.3, 0.08, 'white']]))]),
    ['N', 0.8, 3.1, 2.75, 3.15, 0.1, 'open', 1.4], ['N', 3.6, 6.4, 3.05, 3.4, 0.12, 'led', 1.4], ['N', 3.6, 6.4, 2.35, 3.02, 0.12, 'gold', 0.6], ['N', 6.8, 10.3, 2.7, 3.45, 0.12, 'misso', 0.35], ['N', 10.5, 13.4, 2.7, 3.5, 0.12, 'aroma', 0.9], ['N', 14, 16.6, 2.72, 3.15, 0.1, 'victoria', 0.3], ['N', 17.5, 20.1, 2.72, 3.15, 0.1, 'fashion', 0.3],
  ],
  pictures: {
    blue: [48, 10, (g, w, h) => { ground(g, w, h, '#5b93b5'), (g.fillStyle = '#e4dfd3'), g.fillRect(0, 0, w, 2), g.fillRect(0, h - 2, w, 2); }], white: [8, 8, (g, w, h) => ground(g, w, h, '#e4dfd3')],
    open: [130, 24, (g, w, h) => { ground(g, w, h, '#1a0909'), (g.fillStyle = '#ff3b30'); for (const [x, q] of [[22, 14], [42, 18], [66, 12], [84, 20]]) g.fillRect(x, 6, q, 12); }], led: lamps('ΑΓΟΡΑ ΧΡΥΣΟΥ', 240, 30), gold: [240, 58, (g, w, h) => { ground(g, w, h, '#b98a28'), says(g, 'ΑΓΟΡΑ ΧΡΥΣΟΥ', w / 2, 20, w * 0.84, 'plain', 27, '#f3e6c0'), says(g, 'ΕΝΕΧΥΡΟΔΑΝΕΙΣΤΗΡΙΟ', w / 2, 45, w * 0.84, 'plain', 16, '#f3e6c0'); }],
    misso: [280, 60, (g, w, h) => { ground(g, w, h, '#1d1c1e'), (g.strokeStyle = '#8f8676'), (g.lineWidth = 2), g.strokeRect(4, 4, w - 8, h - 8), says(g, 'MissO', w / 2, h * 0.54, w * 0.4, 'lady', 36, '#d8d0be'); }],
    aroma: [240, 66, (g, w, h) => { ground(g, w, h, '#2a2430'), says(g, 'αρωμα', w * 0.32, 21, w * 0.56, 'round', 33, '#b45ae0'), says(g, 'ΟΝΕΙΡΟΥ', w * 0.62, 49, w * 0.66, 'slab', 29, '#f4f0f4'); }],
    victoria: plate(200, 33, '#1f1f21', [['VICTORIA', 0.54, 'plain', 29, '#c9c4b8']]), fashion: plate(200, 33, '#1f1f21', [['FASHION', 0.54, 'plain', 29, '#c9c4b8']]),
  },
  glows: [['N', 3.5, 1.6, 3, 4.6, 2.1, 1.8], ['N', 10, 1.6, 3, 5.4, 2.1, 2], ['N', 18.5, 1.6, 3, 7, 2.1, 2], ['E', 10, 1.6, 3, 7, 2, 1.5]],
};
export const PORTRAITS = { '20_24': { 32016: stone, 32024: hotel, 32018: kastoria } };
