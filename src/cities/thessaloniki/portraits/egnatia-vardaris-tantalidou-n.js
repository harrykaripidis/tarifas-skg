// Εγνατία from Βαρδάρης to Ταντάλιδου, north side, measured on panoramas of Tuesday 11 August 2026 (mapillary 2270828463748631, 1518548079596630, 2100636633911292) and of 23 May 2026 (4364604490352996, 992324136751312).
import { BIG, CAFE, CLOTHES, DOOR, OFFICE, SMALL, entrance, ground, plate, says } from './draw.js';

const AT = [-335, -824], up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();
const turned = (g, word, x, y, wide, face, size, col) => { g.save(), g.translate(x, y), g.rotate(-Math.PI / 2), says(g, word, 0, 0, wide, face, size, col), g.restore(); };
/** The orange ball with an S that the money changer has on everything. */
const ball = (g, x, y, r) => { (g.fillStyle = '#e8743a'), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill(), says(g, 'S', x, y + r * 0.06, r * 1.5, 'fat', r * 1.7, '#ffffff'); };

// Tiles that lean back from the eave: `tiles` of a portrait is for the old quarters only.
const tiles = [250, 40, (g, w, h) => { ground(g, w, h, '#96472f'); for (let x = 0; x < w; x += 5) (g.fillStyle = 'rgba(60,22,14,.45)'), g.fillRect(x, 0, 2, h), (g.fillStyle = 'rgba(214,128,92,.35)'), g.fillRect(x + 3, 0, 1, h); }];

// ---- the low grey row with a roof of steel lattice: beauty shop, a changer that has shut, smartpay
const BROWN = 0xa06c40, YELLOW = 0xeadb1e, BLUE = 0x1b2fb0, LOW = 7;
const row = {
  name: 'egnatia-vardaris-tantalidou-n row', at: AT, seed: 19903, levels: 1, gf: LOW, fh: 3, back: 0, first: 9, paint: 0x6d6a68, worn: 0.3,
  // the furrier and the souvlaki belong to the tiled house next door, but the map has the party wall on their other side
  ring: [[-6.8, -5.4, 0], [-1.6, -13.1, 2], [12.8, -3.4, 0], [6.4, 5.2, 1]], frames: { S: { wall: 3 } }, storeys: { 3: [[16.93, 'blind']] },
  plain: [['S', 0, 3.65, -0.8, LOW, 0, 0xb9b7b6], ['S', 3.65, 7.2, -0.8, LOW, 0, 0x57565a], ['S', 7.2, 12.3, -0.8, LOW, 0, 0x6b6967, 0.3], ['S', 12.3, null, -0.8, LOW, 0, BROWN, 0.3]],
  panes: [['S', 0.95, 3.5, 0.3, 2.75, 0.05, BIG, SMALL, 2], ['S', 4.4, 6.9, 5, 6.3, 0.05, BIG, OFFICE, 3, 1], ['S', 11.15, 11.95, 5, 6.3, 0.05, BIG, OFFICE, 1, 1], ['S', 14.65, 16.75, 0.35, 2.85, 0.05, BIG, CLOTHES, 2]],
  boxes: [
    ['S', 0, 12.3, 6.75, 7.15, 0, 0.35, 0x3b3733], ['S', 0, 12.3, 7.15, 7.3, 0, 2.4, 0x5a554f], ['S', 3.65, 7.2, -0.8, 0.28, 0, 0.45, 0xd9d2c0], ['S', 7.55, 10.35, -0.8, 0.28, 0, 0.5, 0xd9d2c0],
    ['S', 3.65, 4.4, -0.4, 6.75, 0, 0.16, YELLOW], ['S', 6.85, 7.2, -0.4, 6.75, 0, 0.16, YELLOW], ['S', 4.4, 6.85, 6.35, 6.75, 0, 0.16, YELLOW], ['S', 4.4, 6.85, 3.75, 4.9, 0, 0.12, 0x46474b],
    ['S', 7.2, 7.57, -0.4, 6.75, 0, 0.18, BLUE], ['S', 10.35, 11.05, -0.4, 3.9, 0, 0.18, BLUE], ['S', 7.57, 10.6, 3.85, 6.7, 0, 0.9, 0x4c4270], ['S', 11.05, 12, 3.85, 4.9, 0, 0.14, 0x55565a], ['S', 12, 12.3, -0.4, 6.75, 0, 0.3, 0x74736f],
    ['S', 12.3, 16.93, 6.6, 6.9, 0, 0.6, 0x9c4231], ['S', 14.55, 16.93, -0.8, 0.33, 0, 0.35, 0xdcd8cc], ['S', 14.1, 16.9, 2.95, 5.05, 0, 0.45, 0xe9e8e6], ['S', 12.4, 12.55, -0.4, 3.2, 0, 0.75, 0x6b2a20], ['S', 14, 14.15, -0.4, 3.2, 0, 0.75, 0x6b2a20], ['S', 12.55, 14, 0.95, 1.05, 0.05, 0.8, 0x4a2a22],
  ],
  cloths: [['S', -0.1, 3.75, 3.65, 1.2, 0.95, 0x9d7f62], ['S', 12.2, 14.35, 3.75, 1.2, 0.65, 0x9c4231]],
  rails: [['S', 4.4, 6.85, 4.95, 0.75, 0.2, 'bars', 0x2c2c30], ['S', 11.05, 12, 4.95, 0.75, 0.2, 'bars', 0x2c2c30]],
  boards: [
    ['S', 0.35, 0.93, 0.3, 2.95, 0.07, 'gram', 0.35], ['S', 0.4, 3.5, 3.8, 5.1, 0.05, 'beauty', 0.1], ['S', 0.5, 3.4, 5.25, 6.2, 0.05, 'holes'], ['S', 0.6, 2.9, 2.72, 2.95, 0, 'word', 0.1, 0, 'cloth'],
    ['S', 4.4, 6.85, 0.28, 3.7, 0.05, 'shut'], ['S', 7.57, 10.35, 0.28, 3.8, 0.05, 'lobby', 0.8], ['S', 7.62, 10.55, 3.95, 6.6, 0.92, 'smart', 0.5], ['S', 10.4, 11, 0.3, 3.7, 0.2, 'flags', 0.4], ['S', 11.05, 12, 0.2, 3.8, 0.05, 'grille'],
    ['S', 12.45, 13.9, 4.1, 5.35, 0.08, 'pita', 0.5], ['S', 12.55, 14, 0, 2.9, 0.05, 'hatch', 0.5], ['S', 14.15, 16.85, 3, 5, 0.47, 'furs', 0.35], ['S', 14.95, 15.4, 0.45, 2.75, 0.08, 'down', 0.3], ['S', 12.3, 16.93, 6.9, 8.1, 0.6, 'tiles', 0, 3.6],
  ],
  pictures: {
    tiles, gram: [50, 220, (g, w, h) => { ground(g, w, h, '#d3222c'); [...'Money'].forEach((c, k) => says(g, c, w / 2, 24 + k * 23, 30, 'round', 27, '#ffffff')); [...'Gram'].forEach((c, k) => says(g, c, w / 2, 148 + k * 20, 30, 'round', 25, '#ffffff')); }],
    beauty: plate(190, 78, '#b3b1b1', [['BEAUTY LAND', 0.55, 'thin', 25, '#6b5147']]), word: plate(200, 22, '#b08a68', [['BEAUTY LAND', 0.54, 'plain', 20, '#f1e6d6']]),
    holes: [120, 40, (g, w, h) => { ground(g, w, h, '#d9d8d7'), (g.fillStyle = '#4c4a4a'); for (let y = 0; y < 4; y++) for (let x = 0; x < 15; x++) g.fillRect(4 + x * 7.7, 4 + y * 9, 5, 6); }],
    shut: [104, 136, (g) => { const w = 130, h = 170; g.scale(0.8, 0.8); ground(g, w, h, '#2f2a46'), (g.fillStyle = '#d8cb30'), g.fillRect(w * 0.88, 0, w * 0.12, h), g.fillRect(0, h * 0.8, w * 0.45, h * 0.08), g.fillRect(w * 0.55, h * 0.68, w * 0.25, h * 0.11), (g.fillStyle = '#e6e6e0'), g.fillRect(w * 0.27, h * 0.5, 17, 13), g.fillRect(w * 0.62, h * 0.5, 17, 13), (g.strokeStyle = 'rgba(205,198,190,.55)'), (g.lineWidth = 1); for (let k = -h; k < w; k += 7) g.beginPath(), g.moveTo(k, 0), g.lineTo(k + h, h), g.moveTo(k + h, 0), g.lineTo(k, h), g.stroke(); }],
    lobby: [152, 184, (g) => { const w = 190, h = 230; g.scale(0.8, 0.8); ground(g, w, h, '#6a6c70'), (g.fillStyle = '#e7d43a'), g.fillRect(0, 0, w, 12), (g.fillStyle = '#17859a'), g.fillRect(0, 12, w * 0.72, 34), says(g, 'MONEY TRANSFERS', w * 0.36, 30, w * 0.66, 'slab', 15, '#e9f3f3'), (g.fillStyle = '#e8e8e6'), g.fillRect(6, 52, 64, h - 58), (g.fillStyle = '#2c2f35'), g.fillRect(14, 60, 48, h - 74), (g.fillStyle = '#25a7a4'), g.beginPath(), g.arc(38, 118, 14, 0, 7), g.fill(), (g.fillStyle = '#3a3c42'), g.fillRect(80, 52, 52, h - 58), (g.fillStyle = '#efe6ee'), g.beginPath(), g.arc(106, 88, 13, 0, 7), g.fill(), g.fillRect(97, 124, 18, 18), g.fillRect(97, 170, 18, 18), (g.fillStyle = '#1b2fb0'), g.beginPath(), g.moveTo(140, 46), g.lineTo(w, 12), g.lineTo(w, h), g.lineTo(140, h - 6), g.fill(), turned(g, 'smartpay', 165, 122, 130, 'round', 27, '#ec7440'), (g.fillStyle = '#d8d3c6'), g.fillRect(0, h - 7, w, 7); }],
    smart: [170, 153, (g) => { const w = 200, h = 180; g.scale(0.85, 0.85); ground(g, w, h, '#4c4270'), ball(g, w * 0.5, h * 0.27, 33), says(g, 'smartpay', w * 0.5, h * 0.62, w * 0.86, 'round', 42, '#ec7440'), says(g, 'worldwide payment services', w * 0.5, h * 0.79, w * 0.84, 'plain', 14, '#e6e2ee', 400); }],
    flags: [48, 230, (g, w, h) => { ground(g, w, h, '#1b2fb0'), ball(g, w / 2, 24, 17), says(g, 'smartpay', w / 2, 52, w * 0.86, 'round', 11, '#ec7440'); const c = ['#d23a3a', '#e9e9ee', '#2f8a4a', '#e8c832', '#e9e9ee', '#d23a3a', '#4b86d8', '#e9e9ee', '#c9414a']; for (let k = 0; k < 18; k++) (g.fillStyle = c[(k * 5) % 9]), g.fillRect(5 + (k % 3) * 13, 66 + Math.floor(k / 3) * 12 + (k > 8 ? 40 : 0), 11, 8); (g.fillStyle = '#eeeef2'), g.fillRect(9, 106, 30, 26); }],
    grille: [44, 160, (g, w, h) => { ground(g, w, h, '#55524e'), (g.strokeStyle = 'rgba(205,202,196,.6)'), (g.lineWidth = 1); for (let k = -h; k < w; k += 6) g.beginPath(), g.moveTo(k, 0), g.lineTo(k + h, h), g.moveTo(k + h, 0), g.lineTo(k, h), g.stroke(); }],
    pita: [130, 112, (g, w, h) => { ground(g, w, h, '#b5381f'), (g.fillStyle = '#e2a07c'), g.beginPath(), g.ellipse(w / 2, h * 0.6, 27, 34, 0, 0, 7), g.fill(), (g.fillStyle = '#8f2517'), g.fillRect(w * 0.34, h * 0.24, 42, 13), says(g, 'Σουβλάκι', w / 2, h * 0.15, w * 0.9, 'brush', 28, '#f2c53a'); }],
    hatch: [90, 142, (g) => { const w = 120, h = 190; g.scale(0.75, 0.75); ground(g, w, h, '#8c3222'), (g.fillStyle = '#6f2619'); for (let y = 0; y < h; y += 11) g.fillRect(0, y, w, 2); (g.fillStyle = '#251c1a'), g.fillRect(10, 26, w - 20, 88), (g.fillStyle = '#e9b46a'), g.fillRect(18, 32, w - 36, 9), (g.fillStyle = '#b98a5e'), g.fillRect(26, 58, 20, 50), (g.fillStyle = '#c9c6c0'), g.fillRect(58, 78, 42, 30), (g.fillStyle = '#2f2c2b'), g.fillRect(20, 132, 56, 50); }],
    furs: [210, 147, (g) => { const w = 250, h = 175; g.scale(0.84, 0.84); ground(g, w, h, '#efeeec'), says(g, 'ΜΕΧΑ', w / 2, h * 0.31, w * 0.9, 'fat', 84, '#b3233a'), says(g, 'ARIS FURS', w / 2, h * 0.7, w * 0.88, 'fat', 38, '#b3233a'), says(g, 'ΕΓΝΑΤΙΑ 5', w * 0.72, h * 0.91, w * 0.4, 'plain', 18, '#b3233a'); }],
    down: [40, 180, (g, w, h) => { ground(g, w, h, '#8b8078'); [...'ΜΕΧΑ'].forEach((c, k) => says(g, c, w / 2, h * (0.14 + 0.24 * k), w * 0.8, 'fat', 38, '#c0392b')); }],
  },
  street: [['clear', 'S', 15.2, 4.4, 1.5, 'tree']],
  glows: [['S', 2.2, 1.4, 2.6, 2.2, 1.9, 1.5], ['S', 9, 1.5, 2.8, 2.2, 2.1, 1.6], ['S', 13.3, 1.5, 2.6, 1.4, 1.8, 1.2], ['S', 15.7, 1.4, 2.6, 2, 1.8, 1.6]],
};

// ---- the tiled house: electrical goods between pillars of grey slabs
const TILE = 0xb5b2aa, ORANGE = 0xc4602c, H2 = 6.6;
const goods = {
  name: 'egnatia-vardaris-tantalidou-n goods', at: AT, seed: 19902, levels: 1, gf: H2, fh: 3, back: 0, first: 9, paint: 0xa06c40,
  ring: [[6.4, 5.2, 0], [16.2, -8.2, 2], [22.4, -8, 2], [26.5, -5.1, 0], [15.7, 11.5, 1]], frames: { S: { wall: 4 } }, storeys: { 4: [[11.23, 'blind']] },
  plain: [['S', 0, null, -0.8, H2, 0, 0x4b4742]],
  panes: [...[[0.95, 3.2], [4.4, 6.75], [7.75, 10.15]].map(([a, z]) => ['S', a, z, 0.1, 3, 0.05, BIG, SMALL, 2]), ['S', 0.95, 3.2, 3.95, 5.3, 0.05, BIG, SMALL, 1, 1]],
  boxes: [
    ...[[0, 0.75], [3.4, 4.2], [7, 7.55], [10.4, 11.23]].map(([a, z]) => ['S', a, z, -0.8, 5.55, 0, 0.45, TILE]), ['S', 0, 11.23, 5.55, H2, 0, 0.5, TILE], ['S', 0.75, 10.4, 5.35, 5.55, 0, 0.42, ORANGE], ['S', 0.75, 10.4, 3, 3.25, 0, 0.3, 0xc6c4bd],
    ...[3.22, 6.82, 10.22].map((u) => ['S', u, u + 0.18, -0.4, 5.35, 0, 0.42, ORANGE]),
  ],
  boards: [['S', 0.78, 3.2, 3.27, 3.85, 0.32, 'pyramis', 0.3], ['S', 4.25, 6.8, 4, 5.3, 0.1, 'beko', 0.6], ['S', 7.6, 10.2, 3.9, 5.3, 0.1, 'ovens', 0.3], ['S', 3.2, 7.7, 3.25, 4, 0.52, 'name', 0.6], ['S', 7.8, 10.15, 2.45, 2.95, 0.08, 'what', 0.9], ['S', 4.75, 6.5, 2.65, 2.95, 0.3, 'stripes', 0.1], ['S', 0, 11.23, H2, 7.9, 0.75, 'tiles', 0, 3.8]],
  pictures: {
    tiles, pyramis: [170, 45, (g, w, h) => { ground(g, w, h, '#d3d4d6'), (g.fillStyle = '#c0392f'), g.beginPath(), g.moveTo(32, 5), g.lineTo(43, 17), g.lineTo(32, 29), g.lineTo(21, 17), g.fill(), says(g, 'PYRAMIS', w * 0.6, 17, w * 0.62, 'wide', 22, '#2b2c30'), says(g, 'Οικιακές Ηλεκτρικές Συσκευές', w / 2, 37, w * 0.84, 'plain', 10, '#4a4b50', 400); }],
    beko: [170, 100, (g, w, h) => { ground(g, w, h, '#1c74b4'), says(g, 'beko', w / 2, h * 0.42, w * 0.66, 'round', 56, '#f3f6f8'), (g.fillStyle = '#f3f6f8'), g.save(), g.translate(w / 2, h * 0.8), g.rotate(-0.05), g.fillRect(-34, -4, 68, 8), g.restore(); }],
    ovens: [150, 95, (g, w, h) => { ground(g, w, h, '#3b3230'), (g.strokeStyle = '#c4a88c'), (g.lineWidth = 3), g.beginPath(), g.arc(24, 24, 13, 0, 7), g.stroke(), (g.fillStyle = '#8c7058'), g.fillRect(50, 42, 34, 34), g.fillRect(90, 34, 40, 42), (g.fillStyle = '#1f1a19'), g.fillRect(55, 52, 24, 20), g.fillRect(95, 46, 30, 26); }],
    name: [380, 70, (g, w, h) => { ground(g, w, h, '#4a413c'), (g.lineJoin = 'round'), says(g, 'ΦΕΛΕΚΗΣ', w / 2, h * 0.54, w * 0.97, 'slab', 72, '#ef9a80'); }],
    what: [190, 46, (g, w, h) => { ground(g, w, h, '#24211f'), says(g, 'ΨΥΓΕΙΑ - ΠΛΥΝΤΗΡΙΑ', w / 2, 13, w * 0.94, 'plain', 18, '#f0584a'), says(g, 'ΚΟΥΖΙΝΕΣ', w / 2, 34, w * 0.6, 'plain', 21, '#f0584a'); }],
    stripes: [120, 24, (g, w, h) => { ground(g, w, h, '#e9e4dc'), (g.fillStyle = '#b5333a'); for (let x = 0; x < w; x += 24) g.fillRect(x, 0, 12, h); }],
  },
  glows: [['S', 5.5, 1.5, 4, 5, 2.2, 1.8]],
};

// ---- the flats, eight storeys, thin white posts between the balconies from the second to the roof
const G3 = 4.05, F3 = 3.1, NAVY = 0x1d2350;
const lobby = entrance('S', 6.35, 7.9, 2.5, { wood: 0x2f2622, light: 0.4, jamb: 0x5b544d });
const flats = {
  name: 'egnatia-vardaris-tantalidou-n flats', at: AT, seed: 19913, levels: 8, gf: G3, fh: F3, back: 1, first: 1, paint: 0xd3d3d2, worn: 0.25, slab: [0.2, 0xc9c8c4], flats: { rail: 'bars', iron: 0xa7a3a2, cloth: 0xa8967c, stripes: false },
  ring: [[33.7, 11.3, 0], [27.8, 19.9, 1], [15.7, 11.5, 0], [20.1, 4.8, 2], [24.2, -2.8, 2], [31.4, -5.9, 2], [36, -5.2, 2], [35, 7.2, 2]], frames: { S: { wall: 1 } }, storeys: { 1: [[14.73, 'flats']] },
  plain: [['S', 0, null, -0.8, G3, 0, 0xb9b1a2, 0.35]],
  panes: [...lobby.panes, ['S', 8.45, 10.6, 0.1, 2.75, 0.05, BIG, SMALL, 3]],
  boxes: [
    ...lobby.boxes, ['S', 0, 0.5, -0.8, 3.5, 0, 0.2, NAVY], ['S', 3.95, 4.7, -0.8, 3.5, 0, 0.2, NAVY], ['S', 0.5, 3.95, 2.95, 3.5, 0, 0.2, NAVY], ['S', 4.85, 6.2, -0.4, 2.5, 0, 0.12, 0x5f5850], ['S', 8, 8.35, -0.8, 2.75, 0, 0.12, 0xd6cfc0], ['S', 10.7, 11.15, -0.8, 2.75, 0, 0.12, 0xd6cfc0],
    ['S', 11.15, 14.35, 2.5, 3.65, 0, 0.3, 0xe2c81c], ...[0.05, 3.65, 7.3, 10.95, 14.6].map((u) => ['S', u, u + 0.08, G3 + F3, G3 + 7 * F3, 1.3, 1.38, 0xe6e6e4]),
  ],
  cloths: [['S', 7.9, 11.2, 3.75, 1.3, 1.1, 0x1b1b1e]],
  boards: [['S', 0.5, 3.95, 0.1, 2.95, 0.05, 'empty'], ['S', 5.05, 6, 0.3, 2.2, 0.14, 'fans'], ['S', 8.5, 10.6, 2.35, 2.72, 0.09, 'krini', 0.5], ['S', 11.2, 14.3, 2.55, 3.6, 0.32, 'pawn', 0.4], ['S', 11.2, 14.7, 0.05, 2.5, 0.06, 'yellow', 0.15]],
  pictures: {
    empty: [210, 170, (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#4d5450'), f.addColorStop(1, '#2f3433'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = '#d9d9d4'), g.fillRect(4, h * 0.55, w * 0.36, h * 0.38), (g.lineWidth = 9), (g.lineCap = 'round'); for (const [c, t] of [['#dfe3e6', 9], ['#3f6fa8', 3]]) { (g.strokeStyle = c), (g.lineWidth = t); for (let k = 0; k < 4; k++) g.beginPath(), g.arc(w * (0.5 + 0.12 * k), h * (0.6 + 0.07 * (k % 2)), 17 + 5 * (k % 3), k, k + 4.6), g.stroke(); } (g.strokeStyle = '#26272a'), (g.lineWidth = 4), g.beginPath(), g.moveTo(14, h * 0.8); for (let k = 0; k < 5; k++) g.quadraticCurveTo(22 + k * 13, h * (k % 2 ? 0.62 : 0.94), 28 + k * 13, h * 0.76); g.stroke(), (g.fillStyle = '#2a2b2e'), g.fillRect(w * 0.42, 0, 4, h); }],
    fans: [60, 120, (g, w, h) => { ground(g, w, h, '#857e74'), (g.fillStyle = '#26241f'); for (const y of [0.28, 0.74]) g.beginPath(), g.arc(w / 2, h * y, 21, 0, 7), g.fill(); (g.fillStyle = '#857e74'); for (let k = 0; k < 5; k++) g.fillRect(12 + k * 9, 0, 3, h); }],
    krini: plate(200, 36, '#2a2622', [['krini-kosmima.gr', 0.5, 'plain', 25, '#f4f2ee']]),
    pawn: [270, 92, (g, w, h) => { ground(g, w, h, '#e2c81c'), says(g, 'ΕΝΕΧΥΡΟΔΑΝΕΙΣΤΗΡΙΟ', w / 2, 18, w * 0.94, 'plain', 25, '#2b261a'), says(g, 'ΚΕΝΤΡΙΚΗΣ', w / 2, 47, w * 0.5, 'plain', 25, '#2b261a'), says(g, 'ΘΕΣΣΑΛΟΝΙΚΗΣ', w / 2, 75, w * 0.7, 'plain', 25, '#2b261a'); }],
    yellow: [230, 165, (g, w, h) => { ground(g, w, h, '#ddc820'), (g.fillStyle = '#4a3a12'), g.fillRect(0, 0, 5, h), g.fillRect(74, 0, 4, h), says(g, 'GOLD & SILVER', 40, 24, 62, 'didot', 13, '#5a4312'), (g.fillStyle = '#c9862a'); for (let k = 0; k < 6; k++) g.fillRect(13, 38 + k * 8, 54 - 8 * (k % 2), 4); (g.fillStyle = '#26221a'), g.fillRect(14, 92, 52, 26), says(g, 'ΑΝΟΙΧΤΑ', 40, 101, 44, 'plain', 10, '#e8d850'), (g.fillStyle = '#4a3a12'), g.fillRect(88, 6, 110, 11), (g.fillStyle = '#191a1c'), g.fillRect(100, 40, 74, 42), says(g, 'ΑΓΟΡΑ ΚΟΣΜΗΜΑΤΩΝ', 140, 95, 104, 'plain', 13, '#3b3014'); for (let k = 0; k < 26; k++) (g.fillStyle = ['#c98a3a', '#b9b9b6', '#d9a548'][k % 3]), g.beginPath(), g.arc(92 + ((k * 37) % 100), 122 + ((k * 13) % 34), 6, 0, 7), g.fill(); (g.fillStyle = '#7d6a1c'); for (let k = 0; k < 9; k++) g.fillRect(208, 14 + k * 16, 16, 4); }],
  },
  street: [['privet', 'S', 6.9, 4, 1.05], ['privet', 'S', 14.4, 4, 1]],
  glows: [['S', 9.5, 1.4, 2.7, 2, 2, 1.7], ['S', 12.8, 1.4, 2.6, 2.6, 2, 0.8]],
};
export const PORTRAITS = { '19_23': { 19903: row, 19902: goods, 19913: flats } };
