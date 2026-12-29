// Εγνατία, north side from Αντιγονιδών to Συγγρού, measured on panoramas of 11 August 2026 (mapillary 4201667860077734, 1144193954691138, 1618227099730526, 1903149664404374, 1367948561518545, 1069266098954190) and 23 May 2026 (3168510420003257).
import { BIG, CAFE, CLOTHES, MARKET, OFFICE, SMALL, ground, plate, says } from './draw.js';

const AT = [-114, -660], up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();
/** The door of a house in few pieces: `entrance` of draw.js alone would take half of what a house may cost here. */
const gate = (f, a, z, h, wood, jamb, room = OFFICE) => ({
  boxes: [[f, a, a + 0.18, -0.4, h, 0, 0.28, jamb], [f, z - 0.18, z, -0.4, h, 0, 0.28, jamb], [f, a, z, h, h + 0.2, 0, 0.32, jamb], [f, a + 0.18, z - 0.18, -0.4, 0.5, 0.03, 0.12, wood], [f, (a + z) / 2 - 0.09, (a + z) / 2 + 0.09, 0.5, h, 0.03, 0.13, wood], [f, a + 0.18, z - 0.18, h * 0.76, h * 0.76 + 0.12, 0.03, 0.13, wood]],
  panes: [[f, a + 0.18, z - 0.18, 0.4, h, 0.04, BIG, room, 2]],
});
/** Bills one over the other, too torn to read. */
const bills = (back, seed) => [220, 150, (g, w, h) => { ground(g, w, h, back); const c = ['#d9d4c8', '#c9c2b2', '#b9473a', '#d8b13e', '#e4e0d6', '#7f8f98', '#cfa27c']; for (let k = 0; k < 70; k++) { const a = Math.sin(k * 12.9 + seed) * 0.5 + 0.5, b = Math.sin(k * 7.3 + seed * 3) * 0.5 + 0.5; (g.fillStyle = c[(k * 5 + seed) % 7]), g.fillRect(a * (w - 34), b * (h - 30), 26 + 16 * b, 24 + 18 * a), (g.fillStyle = 'rgba(50,45,42,.55)'); for (let j = 0; j < 3; j++) g.fillRect(a * (w - 34) + 4, b * (h - 30) + 5 + j * 7, 15 + 8 * a, 2.5); } }];
/** Closed shutters of wood in two leaves, a dark gap between them. */
const louvres = (frame, wood, gap) => [44, 84, (g, w, h) => { ground(g, w, h, frame), (g.fillStyle = wood), g.fillRect(4, 4, w - 8, h - 4), (g.fillStyle = gap), g.fillRect(w / 2 - 2, 4, 4, h); (g.fillStyle = 'rgba(0,0,0,.25)'); for (let y = 8; y < h; y += 5) g.fillRect(6, y, w - 12, 2); }];

// ---- the arcade of Κόλομβος: four old storeys with pilasters, two passages to its market
const STUCCO = 0xd6c69c, PALE = 0xe0d4b2, G1 = 5.2, F1 = 3.95, Y = (k) => G1 + F1 * k, oak = gate('S', 9.8, 11.6, 3.5, 0x3a211a, 0xc4b99f);
const wins = [1.5, 4.1, 7.9, 10.9, 12.75, 14.6, 17.3, 21.1, 23.7];
const kolomvos = {
  name: 'egnatia-antigonidon-syngrou-n kolomvos', at: AT, seed: 31834, levels: 5, gf: G1, fh: F1, back: 0, first: 9, paint: STUCCO, worn: 0.35,
  ring: [[-4.3, -31.4, 2], [-3, -30.5, 2], [16.3, -57.6, 2], [14.8, -58.7, 0], [20.1, -66.1, 1], [41.9, -50.8, 0], [36.2, -42.8, 2], [34.5, -44, 2], [15.3, -16.9, 2], [16.9, -15.8, 0], [10.9, -7.4, 1], [-10.8, -22.2, 0]], frames: { S: { wall: 10 } }, storeys: { 10: [[26.27, 'blind']] },
  plain: [['S', 0, null, -0.8, G1, 0, 0xc9bfa9, 0.6]],
  panes: [...oak.panes, ['S', 0.2, 2.9, 0.3, 2.9, 0.05, BIG, SMALL, 2], ['S', 19.1, 21.7, 0.5, 2.85, 0.05, BIG, CLOTHES, 1], ['S', 22.5, 25.7, 0.5, 2.85, 0.05, BIG, CLOTHES, 1], ...up(4, (k) => wins.filter((_, n) => (n * 3 + k * 5) % 4 === 0).map((u) => ['S', u, u + 1.15, Y(k) + 0.45, Y(k) + 2.75, u === 7.9 || u === 17.3 ? 0.5 : 0.05, BIG, OFFICE, 1, k + 1]))],
  boxes: [
    ...oak.boxes,
    // the piers beside the two passages, which stand out so that these lie deep
    ['S', 3, 3.35, -0.8, 5, 0, 0.45, 0xb9ae98], ['S', 6.1, 6.6, -0.8, 5, 0, 0.45, 0xb9ae98], ['S', 14.7, 15.2, -0.8, 5, 0, 0.45, 0xb9ae98], ['S', 18.4, 18.8, -0.8, 5, 0, 0.45, 0x8d8371],
    ['S', 6.6, 14.7, 4.5, 4.75, 0, 1.5, 0xd5ccb8], ['S', 18.8, 26.2, 4.5, 4.75, 0, 1.5, 0xd5ccb8], ['S', 0, 3, 4.5, 4.75, 0, 1.3, 0xd5ccb8], ['S', 18.9, 25.9, 2.9, 3.05, 0, 0.35, 0xdad3c3],
    ['S', 7.35, 9.65, G1, Y(4), 0, 0.45, STUCCO], ['S', 16.75, 19.05, G1, Y(4), 0, 0.45, STUCCO],
    ...[0.6, 3, 10.45, 16.1, 20.3, 25.2].map((u) => ['S', u, u + 0.42, Y(2) + 0.1, Y(4), 0, 0.2, PALE]),
    ...[1, 3].map((k) => [['S', 1.1, 5.7, Y(k) - 0.1, Y(k) + 0.8, 0, 0.7, PALE], ['S', 10.6, 16, Y(k) - 0.1, Y(k) + 0.8, 0, 0.7, PALE], ['S', 20.7, 25.3, Y(k) - 0.1, Y(k) + 0.8, 0, 0.7, PALE]]).flat(),
    ['S', 0, 26.27, G1 - 0.2, G1 + 0.2, 0, 0.35, PALE], ['S', 0, 26.27, Y(4) - 0.35, Y(4) + 0.1, 0, 0.8, PALE], ['S', 0, 26.27, Y(4) + 0.1, Y(4) + 1.2, 0, 0.3, STUCCO], ['S', 7.2, 9.8, Y(4) + 0.1, Y(4) + 1.5, 0, 0.9, PALE], ['S', 16.6, 19.2, Y(4) + 0.1, Y(4) + 1.5, 0, 0.9, PALE],
  ],
  rails: up(3, (k) => [['S', 7.6, 9.4, Y(k + 1) + 0.05, 0.85, 0.85, 'bars', 0x3a3734], ['S', 17, 18.8, Y(k + 1) + 0.05, 0.85, 0.85, 'bars', 0x3a3734]]),
  boards: [
    ...up(4, (k) => wins.filter((_, n) => (n * 3 + k * 5) % 4).map((u) => ['S', u, u + 1.15, Y(k) + 0.45, Y(k) + 2.75, u === 7.9 || u === 17.3 ? 0.49 : 0.04, 'shut'])),
    ...[1, 3].flatMap((k) => [[1.1, 5.7], [10.6, 16], [20.7, 25.3]].map(([a, z]) => ['S', a + 0.1, z - 0.1, Y(k) + 0.02, Y(k) + 0.72, 0.72, 'lattice'])),
    ['S', 3.35, 6.1, 0, 4.2, 0.06, 'gateway', 0.05], ['S', 15.2, 18.4, 0, 4.3, 0.06, 'hall', 0.35], ['S', 3.3, 6.2, 4.45, 5, 0.47, 'agora', 0.1], ['S', 15.2, 18.4, 4.45, 5, 0.47, 'agora', 0.1],
    ['S', 7, 9.25, 2.55, 3.35, 0.12, 'gram', 0.5], ['S', 7, 9.25, 0.2, 2.5, 0.06, 'bills'], ['S', 12.05, 14.5, 0.1, 2.5, 0.06, 'more'], ['S', 20.7, 24.2, 3.25, 4.1, 0.2, 'zarina', 0.5], ['S', 18.95, 19.08, 0.5, 2.8, 0.1, 'side'], ['S', 21.75, 22.45, 0.5, 2.8, 0.1, 'side'],
  ],
  pictures: {
    shut: louvres('#b9ae96', '#6f675a', '#38342e'),
    lattice: [230, 34, (g, w, h) => { ground(g, w, h, '#cfc5ad'), (g.fillStyle = '#8f8570'), g.fillRect(6, 5, w - 12, h - 10), (g.strokeStyle = '#d9d0ba'), (g.lineWidth = 4); for (let x = 6; x < w - 20; x += 24) g.beginPath(), g.moveTo(x, 5), g.lineTo(x + 24, h - 5), g.moveTo(x + 24, 5), g.lineTo(x, h - 5), g.stroke(); }],
    agora: plate(330, 60, '#b3a892', [['ΑΓΟΡΑ ΚΟΛΟΜΒΟΥ', 0.55, 'plain', 38, '#8a3a2c']]),
    gram: [210, 76, (g, w, h) => { ground(g, w, h, '#c9271e'), says(g, 'MoneyGram', w * 0.58, 30, w * 0.68, 'round', 30, '#ffffff', 600), says(g, 'money transfer', w * 0.55, 60, w * 0.56, 'round', 15, '#ffffff', 500), (g.strokeStyle = '#ffffff'), (g.lineWidth = 4), g.beginPath(), g.arc(27, 32, 12, 0.5, 5.4), g.stroke(); }],
    bills: bills('#a49d8f', 2), more: bills('#b0a898', 5), side: [20, 70, (g, w, h) => { ground(g, w, h, '#17181a'), (g.fillStyle = '#d8d8d4'); for (let k = 0; k < 5; k++) g.fillRect(4, 8 + k * 9, 12, 3); g.fillRect(4, 54, 12, 9); }],
    zarina: plate(330, 80, '#161616', [['ZARINA', 0.54, 'slab', 56, '#f1efea']]),
    gateway: [180, 240, (g, w, h) => { ground(g, w, h, '#25221d'), (g.fillStyle = '#8f8a72'), g.fillRect(0, 0, w * 0.34, 46), g.fillRect(w * 0.37, 0, w * 0.3, 46), says(g, 'ΟΠΤΙΚΑ', w * 0.17, 14, w * 0.3, 'plain', 15, '#2a2620'), says(g, 'ΦΑΚΟΙ', w * 0.17, 32, w * 0.28, 'plain', 13, '#2a2620'), (g.fillStyle = '#2f5a36'), g.fillRect(0, 50, w, 70), (g.strokeStyle = '#1c241c'), (g.lineWidth = 9); for (const x of [16, 62, 112]) g.beginPath(), g.moveTo(x, 62), g.lineTo(x + 34, 84), g.lineTo(x + 6, 110), g.lineTo(x, 66), g.stroke(), (g.fillStyle = '#3d3528'), g.fillRect(6, 126, 80, h), g.fillRect(94, 126, 80, h), (g.strokeStyle = '#6e6757'), (g.lineWidth = 1.5); for (let x = -40; x < 80; x += 14) g.beginPath(), g.moveTo(94 + Math.max(0, x), 150), g.lineTo(134 + Math.min(40, x), 214), g.stroke(); }],
    hall: [200, 260, (g, w, h) => { ground(g, w, h, '#15130f'), (g.fillStyle = '#c9c5b8'), g.fillRect(10, 34, w - 20, 54), (g.fillStyle = '#4a463c'); for (let k = 0; k < 4; k++) g.fillRect(22, 42 + k * 11, 84 - (k % 2) * 20, 5); g.fillRect(124, 42, 54, 38), (g.fillStyle = '#dcd8cc'), g.fillRect(0, 96, w, 13), (g.fillStyle = '#2c2820'), g.beginPath(), g.moveTo(0, h), g.lineTo(w * 0.36, 176), g.lineTo(w * 0.64, 176), g.lineTo(w, h), g.fill(), (g.fillStyle = '#6d6650'), g.fillRect(w * 0.42, 140, w * 0.16, 36), (g.fillStyle = '#efe7c4'); for (const [x, y, l] of [[84, 116, 32], [88, 124, 24], [92, 130, 16]]) g.fillRect(x, y, l, 3); }],
  },
  glows: [['S', 16.8, 1.6, 2.4, 2.2, 2, 0.9], ['S', 1.5, 1.4, 2.4, 2, 2, 1.2]],
};

// ---- the white house of the bus stop
const SNOW = 0xe6e8ea, G2 = 5.3, F2 = 4, Z = (k) => G2 + F2 * k, iron = gate('S', 5.75, 7.75, 3, 0x7c7462, 0x8b8069);
const kronos = {
  name: 'egnatia-antigonidon-syngrou-n kronos', at: AT, seed: 31837, levels: 4, gf: G2, fh: F2, back: 0, first: 9, paint: SNOW, worn: 0.08,
  ring: [[10.9, -7.4, 0], [16.9, -15.8, 2], [19.2, -19.4, 2], [21.3, -17.9, 2], [25.2, -23.3, 2], [33.7, -17.4, 2], [27, -7.9, 2], [28.2, -7.1, 0], [22.7, 0.7, 1]], frames: { S: { wall: 8 } }, storeys: { 8: [[14.28, 'blind']] },
  plain: [['S', 0, null, -0.8, G2, 0, 0x5a3322]],
  panes: [...iron.panes, ['S', 3.15, 5.4, 0.5, 2.9, 0.05, BIG, SMALL, 2], ['S', 8.2, 11, 0.1, 2.9, 0.05, BIG, SMALL, 2], ['S', 11.3, 14, 0.1, 2.9, 0.05, BIG, SMALL, 2], ...up(3, (k) => [1.4, 3.7, 9.1, 11.5].map((u) => ['S', u, u + 1.3, Z(k) + 0.1, Z(k) + 2.5, 0.05, BIG, OFFICE, 1, k + 1]))],
  boxes: [
    ...iron.boxes, ['S', 0, 6.3, 4.55, 5.3, 0, 1.6, SNOW], ['S', 6.3, 14.28, 4.25, 5.3, 0, 0.8, 0x6e2119], ['S', 8.15, 14.2, 2.9, 3.1, 0, 0.3, 0x2c2a28], ['S', 11, 11.3, -0.8, 2.9, 0, 0.2, 0x2c2a28],
    ...up(3, (k) => [['S', 0.5, 6, Z(k) - 0.2, Z(k) + 0.05, 0, 1.2, SNOW], ['S', 8.2, 13.8, Z(k) - 0.2, Z(k) + 0.05, 0, 1.2, SNOW]]),
    ['S', 6.4, 7.8, G2, Z(3), 0, 0.3, 0xdadddf], ['S', 0, 14.28, Z(3) - 0.35, Z(3) + 0.25, 0, 1, SNOW],
    ...up(3, (k) => [[2.75, 0.9], [10.45, 1]].map(([u, w]) => ['S', u, u + w, Z(k) + 0.05, Z(k) + 2.7, 0, 0.12, SNOW])),
  ],
  rails: up(3, (k) => [['S', 0.5, 6, Z(k) + 0.05, 0.9, 1.15, 'bars', 0x34363a], ['S', 8.2, 13.8, Z(k) + 0.05, 0.9, 1.15, 'bars', 0x34363a]]),
  boards: [
    ...up(3, (k) => [1.05, 5, 8.75, 12.8].map((u) => ['S', u, u + 0.35, Z(k) + 0.1, Z(k) + 2.5, 0.08, 'leaf'])),
    ['S', 0.1, 2.75, 0, 4.4, 0.08, 'roller'], ['S', 5.8, 7.95, 3.25, 4.2, 0.36, 'kronos', 0.15], ['S', 8.8, 14.1, 3.2, 4.15, 0.32, 'lm', 0.15], ['S', 8.4, 10, 1.6, 2.2, 0.09, 'moved', 0.1], ['S', 12.6, 13.9, 0.5, 2.5, 0.08, 'sheets'], ['S', 11.2, 13.1, 2.45, 2.95, 0.34, 'cases', 0.2], ['S', 3.25, 4.3, 0.6, 1.8, 0.09, 'sheets'],
  ],
  pictures: {
    leaf: [14, 80, (g, w, h) => { ground(g, w, h, '#77716a'), (g.fillStyle = '#5c5751'); for (let y = 4; y < h; y += 5) g.fillRect(2, y, w - 4, 2); }],
    roller: [190, 300, (g, w, h) => { ground(g, w, h, '#77787a'), (g.fillStyle = '#5f6062'); for (let y = 0; y < h; y += 8) g.fillRect(0, y, w, 2); (g.strokeStyle = '#2d5d8c'), (g.lineWidth = 15), g.beginPath(), g.moveTo(30, 150), g.lineTo(30, 118), g.lineTo(74, 118), g.lineTo(74, 150), g.moveTo(100, 118), g.lineTo(100, 150), g.lineTo(150, 150), g.lineTo(150, 118), g.stroke(), (g.fillStyle = '#e2e2df'), g.beginPath(), g.ellipse(95, 215, 84, 50, 0, 0, 7), g.fill(), (g.fillStyle = '#a83229'), g.beginPath(), g.ellipse(62, 214, 34, 40, 0.2, 0, 7), g.ellipse(128, 214, 32, 40, -0.2, 0, 7), g.fill(), (g.strokeStyle = '#1f1f20'), (g.lineWidth = 4), g.beginPath(), g.ellipse(62, 214, 34, 40, 0.2, 0, 7), g.moveTo(160, 214), g.ellipse(128, 214, 32, 40, -0.2, 0, 7), g.stroke(); }],
    kronos: plate(230, 100, '#b8aa8c', [['ΦΡΟΝΤΙΣΤΗΡΙΑ', 0.2, 'plain', 24, '#7a2a20'], ['ΚΡΟΝΟΣ', 0.52, 'plain', 38, '#1f2f52'], ['ΟΔΗΓΟΣ ΓΙΑ ΤΗΝ ΕΠΙΤΥΧΙΑ!!', 0.85, 'plain', 16, '#7a2a20']]),
    lm: [440, 80, (g, w, h) => { ground(g, w, h, '#c4b69c'), says(g, 'LM', w * 0.24, 40, 90, 'slab', 58, '#a8392a'), says(g, 'COMPANY', w * 0.62, 43, w * 0.52, 'slab', 42, '#a8392a'), (g.fillStyle = '#a8392a'), g.fillRect(18, 38, 32, 3), g.fillRect(w - 52, 38, 34, 3); }],
    moved: plate(150, 56, '#e6e3dc', [['ΜΕΤΑΦΕΡΘΗΚΑΜΕ', 0.32, 'plain', 17, '#a3231d'], ['ΑΠΕΝΑΝΤΙ', 0.7, 'plain', 19, '#a3231d']]), sheets: bills('#c9c6be', 3),
    cases: plate(170, 48, '#e2c22e', [['ΘΗΚΕΣ', 0.28, 'plain', 20, '#8e1f1a'], ['& ΑΞΕΣΟΥΑΡ ΚΙΝΗΤΩΝ', 0.72, 'plain', 17, '#8e1f1a']]),
  },
  glows: [['S', 4.2, 1.4, 2.4, 2, 1.8, 1]],
};

// ---- number 35: offices in a grid of bare concrete
const RAW = 0xc9c5bb, G3 = 6, F3 = 3.15, C = (k) => G3 + F3 * k, B3 = [0.12, 2.92, 5.72, 8.52, 11.3, 14.02], office = gate('S', 5.95, 8.35, 2.3, 0x9aa0a4, 0xaeaaa0);
const bella = {
  name: 'egnatia-antigonidon-syngrou-n bella', at: [-90, -652], seed: 31836, levels: 8, gf: G3, fh: F3, back: 0, first: 9, paint: 0x8f9294, worn: 0.25,
  ring: [[-1.3, -7.3, 2], [10, -23.5, 2], [21.6, -15.5, 0], [10.3, 0.6, 1]], frames: { S: { wall: 3 } }, storeys: { 0: [[19.79, 'blind', { tint: 0xe4e3df }]], 3: [[14.02, 'blind']] },
  plain: [['S', 0, null, -0.8, G3, 0, 0xa7a39a]],
  panes: [...office.panes, ['S', 0.3, 2.75, 0, 2.25, 0.05, BIG, SMALL, 2], ['S', 3.1, 5.6, 0, 2.3, 0.05, BIG, CLOTHES, 2], ['S', 6, 8.4, 3.3, 5.2, 0.05, BIG, OFFICE, 3, 1], ['S', 8.9, 11, 0.1, 2.5, 0.05, BIG, SMALL, 1], ['S', 11.5, 13.9, 0, 2.45, 0.05, BIG, MARKET, 2], ['S', 9.5, 10.6, 4.5, 5.6, 0.05, BIG, OFFICE, 1, 1], ...up(7, (k) => [['S', 0.15, 13.95, C(k) + 0.95, C(k + 1), 0.05, BIG, OFFICE, 10, k + 2]])],
  boxes: [
    ...office.boxes, ...up(7, (k) => [['S', 0.1, 13.95, C(k) - 0.1, C(k) + 0.95, 0, 0.45, RAW]]), ['S', 0, 14.02, C(7) - 0.05, C(7) + 0.5, 0, 0.5, RAW], ...B3.map((u) => ['S', u - 0.12, Math.min(14.02, u + 0.12), G3 - 0.1, C(7), 0, 0.52, 0x85888b]),
    ['S', 0, 2.85, 2.3, 5.2, 0, 0.35, 0x0c7a3a], ['S', 0, 0.28, -0.8, 2.3, 0, 0.35, 0x0c7a3a], ['S', 2.95, 5.8, 2.6, 5.2, 0, 0.3, 0x1b1b1e], 
    ['S', 5.95, 8.5, 2.5, 3.25, 0, 0.4, 0xd9d6cc], ['S', 5.8, 8.7, 5.4, 5.6, 0, 1.2, 0xbdb9af], ['S', 11.15, 11.4, -0.8, 5.8, 0, 0.3, 0x8e8b84],
  ],
  cloths: [['S', 8.8, 11.2, 4.4, 1.3, 1.2, 0x9b8f7d], ['S', 11.4, 14, 2.75, 1.1, 0.5, 0xd8d5cc]],
  boards: [['S', 3.1, 5.7, 2.75, 4.6, 0.33, 'bella', 0.6], ['S', 0.4, 2.7, 0.05, 2.2, 0.08, 'grille'], ['S', 6.5, 7.9, 2.6, 3.15, 0.42, 'number', 0.2], ['S', 7.5, 8.3, 4.2, 5.1, 0.08, 'badge'], ['S', 9.1, 11, 2.55, 2.95, 1.28, 'optika', 0.25], ['S', 9.9, 10.9, 1.7, 2.4, 0.08, 'sun', 0.3], ['S', 11.45, 13.95, 2.8, 3.6, 0.3, 'kiosk', 0.6]],
  pictures: {
    bella: [300, 210, (g, w, h) => { ground(g, w, h, '#1c1b20'), (g.fillStyle = '#6d4fae'), g.beginPath(), g.moveTo(42, 60), g.lineTo(200, 22), g.lineTo(258, 40), g.lineTo(272, 98), g.lineTo(150, 118), g.lineTo(36, 124), g.fill(), says(g, 'Bella', w * 0.47, 76, 170, 'brush', 74, '#ffffff'), says(g, 'COSMETICS.GR', w / 2, 166, 220, 'round', 28, '#ffffff'); }],
    grille: [150, 140, (g, w, h) => { ground(g, w, h, '#272a2a'), (g.strokeStyle = '#7d8284'), (g.lineWidth = 1.6); for (let x = -h; x < w; x += 13) g.beginPath(), g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h), g.stroke(); }],
    number: plate(100, 40, '#d9d6cc', [['35', 0.52, 'plain', 32, '#8a8367']]), badge: [70, 78, (g, w, h) => { ground(g, w, h, '#cfd2d2'), (g.strokeStyle = '#2b2c2e'), (g.lineWidth = 4), g.beginPath(), g.arc(w / 2, 32, 23, 0, 7), g.stroke(), ground(g, w, 0, '#2b2c2e'), g.fillRect(6, 25, w - 12, 13), g.fillRect(0, 66, w, 12); }],
    optika: plate(190, 40, '#8b806f', [['ΟΠΤΙΚΑ', 0.55, 'slab', 30, '#efece4']]), sun: plate(90, 62, '#c4892e', [['ΗΛΙΟΥ', 0.26, 'plain', 19, '#f6f0e2'], ['-20€', 0.68, 'plain', 34, '#f6f0e2']]),
    kiosk: [290, 92, (g, w, h) => { ground(g, w, h, '#e4e5e1'), says(g, 'Hellenic', w * 0.23, 36, w * 0.4, 'round', 32, '#4fa9a5'), says(g, 'Kiosk', w * 0.8, 36, w * 0.3, 'round', 32, '#4fa9a5'), (g.strokeStyle = '#4fa9a5'), (g.lineWidth = 5), g.beginPath(), g.arc(w * 0.53, 35, 14, 0, 7), g.stroke(), says(g, 'MINI MARKET', w * 0.72, 74, w * 0.36, 'round', 17, '#4fa9a5'); }],
  },
  glows: [['S', 4.4, 1.4, 2.6, 2.2, 2.1, 1.8], ['S', 9.9, 1.4, 2.4, 2.2, 2.1, 1.7], ['S', 12.7, 1.4, 2.6, 2.2, 2.1, 1.8]],
};

// ---- the brown office tower over the furniture shop
const UMBER = 0x4d4743, G4 = 6.7, F4 = 3.05, D = (k) => G4 + F4 * k, SHELL = 0xd0cab6;
const neo = {
  name: 'egnatia-antigonidon-syngrou-n neoklasiko', at: [-90, -652], seed: 31841, levels: 8, gf: G4, fh: F4, back: 0, first: 9, paint: UMBER, worn: 0.3,
  ring: [[23.3, 9.5, 1], [10.3, 0.6, 0], [22.4, -16.7, 2], [35.5, -7.6, 0]], frames: { S: { wall: 0 } }, storeys: { 0: [[15.75, 'blind']] },
  plain: [['S', 0, null, -0.8, G4, 0, 0x9a907e]],
  panes: [['S', 1.4, 4.4, 0.1, 2.5, 0.05, BIG, SMALL, 3], ['S', 7.15, 10.8, 0.1, 3, 0.05, BIG, CAFE, 1], ['S', 11.35, 14.6, 0.1, 3, 0.05, BIG, CAFE, 1], ['S', 7.15, 10.8, 3.6, 5.7, 0.05, BIG, CAFE, 1, 1], ['S', 11.35, 14.6, 3.6, 5.7, 0.05, BIG, CAFE, 1, 1], ['S', 1.4, 6.4, 3.9, 5.8, 0.05, BIG, OFFICE, 4, 1], ...up(7, (k) => [['S', 0.3, 15.5, D(k) + 1.1, D(k + 1) - 0.15, 0.05, BIG, OFFICE, 12, k + 2]])],
  boxes: [
    ...up(7, (k) => [['S', 0.1, 15.75, D(k) - 0.15, D(k) + 1.1, 0, 0.3, k % 3 ? UMBER : 0x585049]]), ['S', 0, 15.75, D(7) - 0.2, D(7) + 1, 0, 0.35, 0x57504b], ...[0, 3.85, 7.75, 11.65, 15.45].map((u) => ['S', u, u + 0.28, G4, D(7) + 0.6, 0, 0.55, 0x8b8987]),
    ['S', 0, 6.9, 6.35, 6.7, 0, 1.7, 0xb5ae9f], ['S', 0.4, 1.2, -0.8, 6.3, 0, 0.35, 0xa9a08e], ['S', 4.5, 4.95, -0.8, 6.3, 0, 0.35, 0x7d6b57],
    ['S', 6.6, 7.15, -0.8, 6.7, 0, 0.35, SHELL], ['S', 10.8, 11.35, -0.8, 6.7, 0, 0.35, SHELL], ['S', 14.6, 15.8, -0.8, 6.7, 0, 0.35, SHELL], ['S', 7.15, 14.6, 3, 3.55, 0, 0.3, SHELL], ['S', 7.15, 14.6, 5.75, 6.7, 0, 0.3, 0x4a4540],
    // the porch of the offices: panels of wood that lie deep, a stone beam over them
    ['S', 4.95, 6.6, 3.05, 3.8, 0, 0.75, 0x7c6e5b], ['S', 4.95, 5.3, -0.4, 3.05, 0, 0.12, 0x7a4722], ['S', 5.3, 6.45, 2.25, 2.4, 0, 0.12, 0x5e3518], ['S', 5.85, 5.92, 0, 2.25, 0, 0.12, 0x5e3518],
  ],
  cloths: [['S', 0.9, 4.7, 3.4, 1, 0.6, 0xc9c0ae]],
  boards: [['S', 5.3, 6.6, 0, 2.3, 0.07, 'wood', 0.2], ['S', 5.3, 6.6, 2.4, 3.05, 0.07, 'lamp', 0.8], ['S', 5, 6.55, 3.15, 3.7, 0.77, 'megaron'], ['S', 9.6, 12.3, 3.08, 3.48, 0.37, 'neo', 0.35], ['S', 1.5, 2.4, 0.3, 2.2, 0.08, 'rent'], ['S', 2.45, 3.35, 0.15, 2.45, 0.08, 'ply']],
  pictures: {
    wood: [90, 150, (g, w, h) => { ground(g, w, h, '#8a5226'), (g.strokeStyle = '#5e3518'), (g.lineWidth = 2), g.strokeRect(6, 6, 40, h - 8), (g.fillStyle = '#26211d'), g.fillRect(56, 20, 14, 100), (g.fillStyle = '#d8c79a'), g.fillRect(40, 84, 4, 12); }],
    lamp: [80, 40, (g, w, h) => { ground(g, w, h, '#4a2f1a'), (g.fillStyle = '#f2ead0'), g.fillRect(20, 10, 40, 4), g.fillRect(48, 24, 22, 3); }],
    megaron: plate(130, 46, '#85765f', [['ΜΕΓΑΡΟΝ', 0.52, 'slab', 22, '#3c3226']]), neo: plate(270, 40, '#d0cab6', [['neoklasiko.gr', 0.5, 'round', 34, '#5c4a30']]),
    rent: plate(80, 170, '#7f8079', [['ΕΝΟΙΚΙΑΖΕΤΑΙ', 0.1, 'plain', 14, '#efece4']]), ply: [70, 170, (g, w, h) => { ground(g, w, h, '#c49a5a'), (g.strokeStyle = '#3a2f22'), (g.lineWidth = 2); for (let k = 0; k < 4; k++) g.beginPath(), g.moveTo(12, 40 + k * 18), g.bezierCurveTo(24, 20 + k * 18, 36, 62 + k * 16, 58, 34 + k * 18), g.stroke(); }],
  },
  glows: [['S', 9, 1.6, 3.4, 2.5, 2.1, 1.7], ['S', 13, 1.6, 3.2, 2.5, 2.1, 1.7]],
};
export const PORTRAITS = { '20_24': { 31834: kolomvos, 31837: kronos, 31836: bella, 31841: neo } };
