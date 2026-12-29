// Εγνατία, north side from Χαραλάμπους Κυπρίου to Εξαδακτύλου, measured on panoramas of Monday 4 May and Tuesday 11 August 2026 (mapillary 1030676169813538, 1732165794758775, 1326779629223072, 2967240960290561, 1974075450168174, 1781900806120110, 1846302239380712).
import { BIG, CLOTHES, DOOR, MARKET, OFFICE, PHARMACY, SMALL, entrance, ground, plate, says } from './draw.js';

const AT = [704, -110];
const box = (u0, u1, y0, y1, o, col, o0 = 0) => ['S', u0, u1, y0, y1, o0, o, col];
const pane = (u0, u1, y0, y1, room, n = 1, storey = 0, o = 0.05) => ['S', u0, u1, y0, y1, o, BIG, room, n, storey];
/** Sheets of paper stuck one over the other: nothing on them can be read from a cab. */
const papers = (back) => [60, 170, (g, w, h) => { ground(g, w, h, back); for (let k = 0; k < 11; k++) (g.fillStyle = ['#f1efe8', '#e7e2d0', '#d9e0e4', '#e8c9b4'][k % 4]), g.fillRect(5 + (k % 2) * 27, 6 + (k >> 1) * 27, 23, 21), (g.fillStyle = '#8a8680'), g.fillRect(8 + (k % 2) * 27, 12 + (k >> 1) * 27, 16, 2), g.fillRect(8 + (k % 2) * 27, 18 + (k >> 1) * 27, 12, 2); }];

// ---- the house over the betting shop
const G1 = 4.9, H1 = 2.75;
const betting = {
  name: 'egnatia-kypriou-exadaktylou-n betting', at: [672, -131], seed: 14142, levels: 9, gf: G1, fh: H1, back: 0, first: 1, paint: 0xd6d1c6, worn: 0.25, slab: [0.3, 0xdad6cb], flats: { rail: 'bars', iron: 0xc4c0b6, cloth: false },
  ring: [[13, 8.6, 1], [5.7, 3.9, 0], [15, -10.9, 2], [22.4, -5.8, 0]], frames: { S: { wall: 0 } }, storeys: { 0: [[7.4, 'flats'], [8.68, 'blind']] },
  plain: [['S', 0, 4.25, -0.8, G1, 0, 0xc9c4b8], ['S', 4.25, null, -0.8, G1, 0, 0xd9c9a3]],
  panes: [pane(0.8, 4.05, 0.05, 2.75, SMALL, 2), pane(5, 6.4, 0.85, 2.65, OFFICE)],
  boxes: [box(0, 0.65, -0.8, 3.45, 0.25, 0x9b9891), box(0.65, 4.2, 2.8, 3.5, 0.3, 0x1b75ad), box(4.25, 4.55, -0.8, G1, 0.18, 0xdccca7), box(4.25, 8.68, 2.95, 3.05, 0.08, 0xcbbb96), box(4.9, 6.5, 2.35, 2.65, 0.1, 0xe9e7e0), box(7.05, 7.2, -0.8, 2.75, 0.16, 0x6d5538), box(7.78, 7.9, -0.8, 2.75, 0.14, 0x6d5538), box(8.5, 8.68, -0.8, G1, 0.12, 0x5c5a57), box(7.2, 8.5, -0.8, 0.75, 0.1, 0x6d5538)],
  cloths: [['S', 0.1, 4.25, 4.6, 1.5, 1, 0x2d86ad]],
  boards: [['S', 0.7, 4.15, 2.85, 3.45, 0.32, 'opap', 0.8], ['S', 1.2, 3.2, 3.8, 4.35, 0, 'pale', 0, 'cloth'], ['S', 6.4, 8.45, 3.1, 3.55, 0.06, 'office'], ['S', 7.2, 8.5, 0.75, 2.75, 0.07, 'leaves']],
  pictures: {
    opap: [280, 50, (g, w, h) => { ground(g, w, h, '#1b7ab4'), (g.lineWidth = 5), (g.lineCap = 'round'); for (const [x, y, a, b, col] of [[22, 12, 8, 30, '#e0343c'], [22, 12, 44, 34, '#e0343c'], [27, 30, 27, 42, '#17375e']]) (g.strokeStyle = col), g.beginPath(), g.moveTo(x, y), g.lineTo(a, b), g.stroke(); says(g, 'οπαπ', 98, 25, 90, 'round', 38, '#ffffff'); }],
    pale: [100, 28, (g, w, h) => { ground(g, w, h, '#2d86ad'), says(g, 'οπαπ', w / 2, h / 2, w * 0.8, 'round', 24, '#8ec0d4'); }],
    office: [200, 44, (g, w, h) => { ground(g, w, h, '#e9dcc0'), (g.strokeStyle = '#8c3a2c'), (g.lineWidth = 4), g.strokeRect(2, 2, w - 4, h - 4); }],
    leaves: [60, 92, (g, w, h) => { ground(g, w, h, '#7a6040'), (g.fillStyle = '#2f2a24'), g.fillRect(4, 4, 22, h - 8), g.fillRect(34, 4, 22, h - 8), (g.fillStyle = '#4d463c'); for (let y = 10; y < h - 8; y += 8) g.fillRect(34, y, 22, 3); }],
  },
  glows: [['S', 2.4, 1.4, 3, 2.1, 2.1, 1.9]],
};
// ---- the pale blue one
const G2 = 4.6, H2 = 3, iron = entrance('S', 1, 2.55, 3.3, { wood: 0xc9ccca, glass: 0.05, light: 0.9, jamb: null });
const blue = {
  name: 'egnatia-kypriou-exadaktylou-n blue', at: AT, seed: 14141, levels: 8, gf: G2, fh: H2, back: 1, first: 1, paint: 0xaac5cd, worn: 0.2, slab: [0.2, 0x86453d], flats: { rail: 'bars', iron: 0xdedbd2, cloth: 0xcfcabb },
  ring: [[-11.4, -7.4, 1], [-19, -12.4, 0], [-7.8, -29.7, 2], [0.4, -25, 0]], frames: { S: { wall: 0 } }, storeys: { 0: [[7.9, 'flats'], [9.1, 'blind', { tint: 0xc9d3d4 }]] },
  plain: [['S', 0, null, -0.8, G2, 0, 0x6f665c]],
  panes: [...iron.panes, pane(2.75, 5.9, 0.1, 3.35, SMALL, 2), pane(6.2, 8, 0.1, 3.1, OFFICE)],
  boxes: [...iron.boxes, box(0, 0.95, -0.8, 3.4, 0.2, 0x9c8f7e), box(0, 2.6, 3.5, G2, 0.35, 0x5b3026), box(2.6, 5.95, 4.15, G2, 0.4, 0x5b3026), box(2.6, 5.95, 3.4, 4.15, 0.3, 0x8c6b1d), box(6, 9.1, 3.3, 4.25, 0.25, 0xdfe0dc), box(5.9, 6.18, -0.8, 3.3, 0.2, 0xb9b7b0), box(8.05, 9.1, -0.8, 3.3, 0.2, 0xc4bfb3)],
  boards: [['S', 0.12, 0.85, 0.5, 2.6, 0.22, 'papers'], ['S', 2.65, 5.9, 3.45, 4.12, 0.32, 'church', 0.7], ['S', 6.05, 9.05, 3.35, 4.2, 0.27, 'money', 0.9], ['S', 8.1, 8.6, 0.6, 2.5, 0.22, 'papers'], ['S', 6.3, 7.05, 1.1, 3, 0.08, 'screens', 0.8], ['S', 7.1, 7.9, 0.15, 1.1, 0.08, 'poster', 0.3]],
  pictures: {
    papers: papers('#a99f8d'), church: plate(300, 62, '#e3b52a', [['ΕΚΚΛΗΣΙΑΣΤΙΚΑ ΕΙΔΗ', 0.54, 'slab', 38, '#4c2c18']]),
    money: [270, 90, (g, w, h) => { ground(g, w, h, '#eef0ee'), (g.fillStyle = '#f2cf2b'), g.fillRect(w * 0.46, 0, w, h), (g.strokeStyle = '#3c4b57'), (g.lineWidth = 4), g.beginPath(), g.moveTo(14, 40), g.lineTo(36, 20), g.lineTo(58, 40), g.lineTo(58, 74), g.lineTo(14, 74), g.closePath(), g.stroke(), (g.fillStyle = '#8c979f'); for (let k = 0; k < 4; k++) g.fillRect(68, 26 + k * 13, 44 - 7 * (k % 2), 5); says(g, 'W', 150, 32, 34, 'plain', 36, '#1c1c1c'), says(g, 'WESTERN UNION', 215, 32, 88, 'plain', 15, '#1c1c1c'), says(g, 'PayLink', 196, 68, 90, 'round', 24, '#2a2a2a'); }],
    screens: [60, 150, (g, w, h) => { ground(g, w, h, '#23262b'); for (let k = 0; k < 10; k++) (g.fillStyle = k < 4 ? '#e8743a' : '#7f97f0'), g.fillRect(5 + (k % 2) * 27, 5 + (k >> 1) * 29, 23, 24), (g.fillStyle = '#f3f3f3'), g.fillRect(8 + (k % 2) * 27, 11 + (k >> 1) * 29, 17, 9); }],
    poster: [60, 70, (g, w, h) => { ground(g, w, h, '#efd43a'), (g.fillStyle = '#2d2a20'), g.fillRect(8, 10, 44, 10), g.fillRect(8, 28, 30, 6), g.fillRect(8, 42, 38, 6); }],
  },
  glows: [['S', 4.3, 1.4, 3, 2.1, 1.9, 1.5], ['S', 7.2, 1.4, 3, 2.2, 2.1, 1.6]],
};
// ---- the supermarket with its old red letters
const G3 = 4.5, market = {
  name: 'egnatia-kypriou-exadaktylou-n market', at: AT, seed: 14140, levels: 8, gf: G3, fh: 3, back: 0, first: 1, paint: 0xd8c9ab, worn: 0.25, slab: [0.3, 0xddd2ba], flats: { rail: 'bars', iron: 0x8e8778, cloth: false },
  ring: [[-4.2, -2.6, 1], [-11.4, -7.4, 0], [0.4, -25, 2], [3.8, -30.3, 2], [10.4, -27.7, 2], [6.9, -21.9, 2], [10, -20, 2], [7, -15.1, 2], [4.4, -16.7, 0]], frames: { S: { wall: 0 } }, storeys: { 0: [[7.4, 'flats'], [8.64, 'blind', { tint: 0xd3d0c6 }]] },
  plain: [['S', 0, null, -0.8, G3, 0, 0x8d8071]],
  panes: [pane(0.8, 4.2, 0.05, 2.9, MARKET, 3), pane(5, 7.4, 0.05, 2.95, OFFICE, 2)],
  boxes: [box(0, 8.3, 3, 4.25, 0.45, 0x75695c), box(8.3, 8.64, -0.8, G3, 0.25, 0x1f3a2e), box(0, 0.7, -0.8, 3, 0.2, 0x57504a), box(4.25, 4.9, -0.8, 3, 0.22, 0xb3a48c), box(7.5, 8.3, -0.8, 3, 0.22, 0xb3a48c), box(0.7, 4.25, 2.55, 3, 0.3, 0x4b4d4f), box(6.13, 6.25, 0, 2.9, 0.12, 0x33363a), box(5, 7.4, 2.2, 2.32, 0.12, 0x33363a), ...Array.from({ length: 6 }, (_, k) => box(0.6 + k * 0.85, 0.95 + k * 0.85, 3, 3.25, 0.62, 0xd9d2c4))],
  boards: [['S', 0.05, 5.9, 3.25, 4.1, 0.64, 'red', 1], ['S', 4.3, 4.85, 1.1, 2.9, 0.24, 'plates'], ['S', 7.6, 8.2, 1, 2.7, 0.24, 'plates']],
  pictures: {
    red: [390, 60, (g, w, h) => { ground(g, w, h, '#75695c'); for (const [d, col] of [[2, '#f0e9e0'], [0, '#d3282c']]) says(g, 'μασούτης', w / 2 + d, h * 0.5 + d, w * 0.96, 'round', 58, col, 900); }],
    plates: [40, 120, (g, w, h) => { ground(g, w, h, '#b3a48c'); for (let k = 0; k < 5; k++) (g.fillStyle = k % 2 ? '#d8b64a' : '#e9e5da'), g.fillRect(5, 6 + k * 23, 30, 17), (g.fillStyle = '#77705f'), g.fillRect(9, 12 + k * 23, 22, 2); }],
  },
  glows: [['S', 2.6, 1.4, 3.2, 2.2, 2, 1.7]],
};
// ---- the wide one with the garage under it
const G4 = 4.7, H4 = 3, door = entrance('S', 7.1, 8.8, 3.2, { wood: 0x8a4f26, glass: 0.55, light: 0.7, jamb: 0xb4a890 }), STONE = 0xaeaaa2, RED = 0x96392f;
const garage = {
  name: 'egnatia-kypriou-exadaktylou-n garage', at: AT, seed: 14139, levels: 8, gf: G4, fh: H4, back: 1, first: 1, paint: 0xc5bcab, worn: 0.45, slab: [0.34, 0xcdc5b4], flats: { rail: 'ornate', iron: 0xb7b2a6, cloth: 0x8d8a80 },
  ring: [[8.6, 5.7, 1], [-4.2, -2.6, 0], [3.5, -15.2, 2], [9.5, -11.8, 2], [12.5, -16.5, 0], [19.9, -11.9, 0]], frames: { S: { wall: 0 } },
  storeys: { 0: [[0.5, 'blind', { tint: STONE }], [3.9, 'flats'], [4.4, 'blind', { tint: STONE }], [10.1, 'flats'], [10.8, 'blind', { tint: STONE }], [14, 'flats'], [15.28, 'blind', { tint: STONE }]] },
  plain: [['S', 0, 6.9, -0.8, G4, 0, 0x24282a], ['S', 6.9, null, -0.8, G4, 0, 0xc4b59b]],
  panes: [...door.panes, pane(0.45, 2.45, 0.05, 3, PHARMACY, 2), pane(2.85, 5.1, 0.05, 3, SMALL, 2), pane(11.9, 12.7, 1, 2.6, OFFICE)],
  boxes: [
    ...door.boxes, box(0, 15.28, G4 - 0.35, G4 - 0.1, 0.9, 0xd5cfc2), box(0.1, 0.4, -0.8, 3.1, 0.2, 0x1f4a37), box(2.5, 2.8, -0.8, 3.6, 0.2, 0x1f4a37), box(5.15, 5.4, -0.8, 3.9, 0.2, 0x1d1d1d), box(5.45, 6.75, 0, 2.65, 0.12, 0xb9bbba), box(6.8, 7.05, -0.8, 3.9, 0.15, 0x2a2526),
    box(8.9, 15.28, 3, 4.3, 0.6, 0xe5dcc9), box(9, 11.85, -0.8, 3, 0.35, RED), box(11.85, 12.75, -0.8, 1, 0.2, RED), box(12.75, 13, -0.8, 3, 0.35, RED), box(14.75, 15.28, -0.8, 3, 0.4, RED), box(12.26, 12.33, 1, 2.6, 0.12, 0xd9d4c8), box(11.85, 12.75, 2.6, 3, 0.2, 0x3b2b28),
  ],
  boards: [['S', 0.15, 2.45, 3.1, 3.75, 0.2, 'pharmacy', 0.6], ['S', 2.85, 5.1, 3.15, 3.8, 0.2, 'lime', 0.8], ['S', 5.45, 6.8, 2.75, 3.55, 0.2, 'insta', 0.8], ['S', 5.5, 6.7, 0.05, 2.55, 0.14, 'scrawl'], ['S', 8.9, 15.28, 3, 4.3, 0.62, 'parking', 0.35], ['S', 9, 11.85, 0, 2.95, 0.37, 'bricks'], ['S', 13, 14.75, 0, 3, 0.06, 'ramp'], ['S', 6.7, 10.1, G4 + 2.05, G4 + 2.9, 1.62, 'manager', 0.2], ['S', 6.85, 7.08, 1, 2.6, 0.17, 'slips']],
  pictures: {
    pharmacy: [200, 56, (g, w, h) => { ground(g, w, h, '#1f3a2e'), (g.fillStyle = '#ece5cd'), g.beginPath(), g.moveTo(4, h), g.lineTo(4, 26), g.quadraticCurveTo(w / 2, -14, w - 4, 26), g.lineTo(w - 4, h), g.fill(), says(g, 'ΦΑΡΜΑΚΕΙΟ', w / 2, 34, w * 0.84, 'slab', 32, '#2a2b26'); }],
    lime: [200, 56, (g, w, h) => { ground(g, w, h, '#b9c43c'), says(g, 'M&T accessories', w / 2, 30, w * 0.92, 'plain', 28, '#33382a', 500); }],
    insta: [110, 66, (g, w, h) => { ground(g, w, h, '#d5262e'), says(g, 'InstaFood', w / 2, 24, w * 0.88, 'round', 24, '#ffffff'), says(g, '& Coffee', w * 0.6, 49, w * 0.6, 'round', 19, '#ffffff'); }],
    scrawl: [80, 160, (g, w, h) => { ground(g, w, h, '#c9cbc9'), (g.strokeStyle = '#2b2b2b'), (g.lineWidth = 6), (g.lineJoin = 'round'); for (let k = 0; k < 3; k++) g.beginPath(), g.moveTo(14, 48 + k * 38), g.bezierCurveTo(30, 12 + k * 38, 50, 66 + k * 38, 66, 24 + k * 38), g.bezierCurveTo(74, 60 + k * 38, 28, 74 + k * 38, 14, 48 + k * 38), g.stroke(); }],
    parking: [340, 70, (g, w, h) => { ground(g, w, h, '#e5dcc9'), says(g, 'Parking', w * 0.52, h * 0.55, w * 0.56, 'plain', 54, '#2a2350', 900), (g.fillStyle = 'rgba(110,95,75,.3)'), g.fillRect(0, h - 4, w, 4); }],
    bricks: [170, 175, (g, w, h) => { ground(g, w, h, '#a63a30'), (g.fillStyle = '#8f3028'); for (let y = 0; y < h; y += 9) g.fillRect(0, y, w, 1.5); (g.fillStyle = '#c9d2cf'), g.fillRect(28, 26, 78, 52), (g.fillStyle = '#7f8f8c'); for (let x = 0; x < 9; x++) g.fillRect(28 + x * 9.6, 26, 2, 52); for (let y = 0; y < 6; y++) g.fillRect(28, 26 + y * 10, 78, 2); (g.fillStyle = '#e9e6df'), g.fillRect(122, 60, 18, 28), (g.strokeStyle = '#e6ddd6'), (g.lineWidth = 3); for (let k = 0; k < 7; k++) g.beginPath(), g.moveTo(8 + k * 23, 160), g.bezierCurveTo(2 + k * 23, 96, 40 + k * 21, 104, 20 + k * 23, 148), g.stroke(); }],
    ramp: [60, 100, (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#1a1614'), f.addColorStop(0.7, '#0d0c0c'), f.addColorStop(1, '#4b443d'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = '#57352c'), g.fillRect(0, 60, 5, 40), g.fillRect(w - 5, 60, 5, 40); }],
    manager: [270, 68, (g, w, h) => { ground(g, w, h, '#23264a'), says(g, 'ΟΡΓΑΝΩΣΗ', w * 0.55, 22, w * 0.7, 'plain', 32, '#e0493c'), (g.fillStyle = '#c3c5d6'), g.fillRect(16, 42, w - 32, 4), g.fillRect(40, 53, w - 80, 4); }], slips: papers('#5a2a2a'),
  },
  glows: [['S', 1.5, 1.4, 3, 1.9, 2.3, 1.9], ['S', 4, 1.4, 3, 2.1, 2, 1.8]],
};
// ---- gold, photographs and a shop of machines
const G5 = 4.6, H5 = 3, white = entrance('S', 7.75, 9.15, 3.1, { wood: 0xd4d5d0, leaves: 1, glass: 0.05, light: 0.9, jamb: null }), GOLD = 0xe7c51d;
const gold = {
  name: 'egnatia-kypriou-exadaktylou-n gold', at: AT, seed: 14137, levels: 8, gf: G5, fh: H5, back: 1, first: 1, paint: 0xcdccc8, worn: 0.25, slab: [0.26, 0xd9d8d3], flats: { rail: 'bars', iron: 0xe2e2de, cloth: 0xd6cdb4 },
  ring: [[19.5, 12.9, 1], [8.6, 5.7, 0], [17.6, -8.3, 2], [27.3, -2, 2], [24.6, 2.2, 2], [25.8, 3, 0]], frames: { S: { wall: 0 } },
  storeys: { 0: [[5.9, 'flats', { tint: 0xd9b9ad }], [11.9, 'flats', { rail: 'glass', iron: 0xc9d3d3 }], [13.01, 'blind']] },
  plain: [['S', 0, 7.05, -0.8, G5, 0, 0x1c1c1e], ['S', 7.05, 9.85, -0.8, G5, 0, 0xb1a690], ['S', 9.85, null, -0.8, G5, 0, 0x2a2223]],
  panes: [...white.panes, pane(0.75, 2.7, 0.05, 2.9, OFFICE, 2), pane(4, 6.9, 0.05, 2.75, SMALL, 3)],
  boxes: [
    ...white.boxes, box(0, 13.01, G5 - 0.3, G5 - 0.05, 0.9, 0xd3cfc5), box(0.05, 0.75, -0.8, 3, 0.4, GOLD), box(2.75, 3.5, -0.8, 3, 0.4, GOLD), box(0.05, 3.5, 3, 4.25, 0.42, 0x6b4a1c), box(3.6, 3.95, -0.8, 2.8, 0.15, 0x26262a), box(3.6, 7, 2.8, 4.25, 0.2, 0x18181a),
    box(9.3, 9.8, -0.8, G5 - 0.3, 0.12, 0xbfb49d), box(9.9, 10.3, -0.8, 3.1, 0.4, 0xb02c27), box(12.45, 12.95, -0.8, 3.1, 0.4, 0xa02925), box(9.9, 12.95, 3.1, 4.25, 0.4, 0xb02c27), box(10.3, 12.45, 2.75, 3.1, 0.12, 0x232325),
  ],
  boards: [['S', 0.05, 3.5, 3, 4.25, 0.44, 'gold', 0.6], ['S', 0.9, 2.6, 1.2, 1.55, 0.08, 'strip', 0.4], ['S', 3.65, 6.95, 3.15, 4.2, 0.22, 'photo', 0.5], ['S', 4, 6.95, 2.72, 3.12, 0.3, 'cards', 1], ['S', 10.3, 12.45, 0, 2.75, 0.05, 'machines', 0.5], ['S', 10.55, 12.35, 2.95, 3.9, 0.43, 'shop', 0.9], ['S', 11.6, 12.5, 0, 2.2, 0.42, 'atm', 0.6]],
  pictures: {
    gold: [290, 104, (g, w, h) => { ground(g, w, h, '#2d2115'), says(g, 'ΑΓΟΡΑ ΧΡΥΣΟΥ', w / 2, 20, w * 0.66, 'plain', 25, '#e8c53a'), (g.fillStyle = '#c79a3a'), g.fillRect(6, 38, w - 12, h - 42), says(g, 'GOLD BASE', w / 2, 72, w * 0.9, 'slab', 52, '#2d2115', 900); }],
    strip: plate(130, 28, '#e7c51d', [['ΑΓΟΡΑ ΧΡΥΣΟΥ', 0.55, 'plain', 17, '#2d2115']]),
    photo: [270, 86, (g, w, h) => { ground(g, w, h, '#19191b'), says(g, 'ΦΩ', 48, 25, 64, 'plain', 42, '#f1f1ef'), says(g, 'ΤΟ', 48, 62, 64, 'plain', 42, '#f1f1ef'), (g.fillStyle = '#b9b9bd'), g.fillRect(118, 24, 120, 5), g.fillRect(118, 40, 92, 4), g.fillRect(118, 60, 132, 4); }],
    cards: plate(240, 34, '#1d2f9a', [['ΤΑΥΤΟΤΗΤΕΣ', 0.55, 'plain', 28, '#dfe9ff']]),
    machines: [150, 190, (g, w, h) => { ground(g, w, h, '#1d1c1d'); for (let k = 0; k < 2; k++) { (g.fillStyle = '#3b3a3d'), g.fillRect(8 + k * 42, 38, 38, h - 38); for (let r = 0; r < 6; r++) for (let c = 0; c < 4; c++) (g.fillStyle = ['#d9a03a', '#c33d36', '#e8e3d5', '#4f8f5a', '#3c6fb0'][(r * 3 + c * 2 + k) % 5]), g.fillRect(11 + k * 42 + c * 8, 48 + r * 17, 6, 11); } (g.fillStyle = '#f4efe0'), g.fillRect(20, 10, 60, 5); }],
    shop: [180, 95, (g, w, h) => { ground(g, w, h, '#c4302a'), (g.fillStyle = '#1b1a1c'), g.fillRect(0, 30, 100, 38), says(g, 'Shop', 48, 50, 80, 'round', 32, '#ffffff'), (g.fillStyle = '#d8433c'), g.beginPath(), g.arc(134, 47, 43, 0, 7), g.fill(), (g.strokeStyle = '#ffffff'), (g.lineWidth = 6), g.beginPath(), g.arc(134, 47, 33, 0.6, 5.6), g.stroke(), says(g, '24', 134, 50, 46, 'round', 36, '#ffffff'); }],
    atm: [80, 190, (g, w, h) => { ground(g, w, h, '#1f3358'), (g.fillStyle = '#f0b429'), g.beginPath(), g.moveTo(0, 0), g.lineTo(w, 0), g.lineTo(w, 60), g.lineTo(0, 92), g.fill(), says(g, 'ATM', w / 2, 22, w * 0.7, 'plain', 24, '#1f3358'), says(g, 'ATM', w / 2, 122, w * 0.7, 'plain', 28, '#ffffff'); }],
  },
  glows: [['S', 1.7, 1.4, 3, 2.4, 2, 1.1], ['S', 5.4, 1.4, 3, 2, 2, 2], ['S', 11.3, 1.4, 3, 2.4, 1.8, 1.6]],
};
// ---- the cream one of between the wars, with round balconies on the corner of Εξαδακτύλου
const G6 = 4.4, H6 = 3, CREAM = 0xe2d5bb, ROSE = 0xdcbfa8, INK = 0x211f20, floors = [0, 1, 2, 3, 4, 5];
const round = {
  name: 'egnatia-kypriou-exadaktylou-n round', at: [733, -89], seed: 14136, levels: 7, gf: G6, fh: H6, back: 0, first: 1, paint: CREAM, worn: 0.25, slab: [0.24, ROSE], flats: { rail: 'wall', iron: ROSE, cloth: false },
  ring: [[-9.5, -8.1, 0], [-0.7, -22.1, 2], [-1.7, -23, 2], [0, -26.2, 0], [8.9, -20.7, 1], [-2.1, -3.2, 1]], frames: { S: { wall: 5 }, E: { wall: 4 } },
  storeys: { 5: [[8.93, 'blind']], 4: [[1.6, 'blind'], [20.67, 'flats']] },
  plain: [['S', 0, null, -0.8, G6, 0, INK], ['E', 0, null, -0.8, G6, 0, INK]],
  panes: [
    pane(0.6, 2.7, 0.05, 2.75, OFFICE, 3), pane(3.3, 5.7, 0.3, 2.95, CLOTHES, 2), pane(6.1, 7.5, 0.05, 2.95, SMALL, 2), pane(7.7, 8.6, 0.3, 2.95, CLOTHES), ['E', 0.4, 4.4, 0.3, 2.95, 0.05, BIG, CLOTHES, 3], ['E', 11.5, 12.7, 0, 2.6, 0.05, DOOR],
    ...floors.flatMap((k) => [pane(0.85, 2.2, G6 + H6 * k + 0.9, G6 + H6 * k + 2.4, OFFICE, 1, k + 1), pane(3.7, 4.8, G6 + H6 * k + 0.9, G6 + H6 * k + 2.4, OFFICE, 1, k + 1, 0.4), pane(5.7, 8.2, G6 + H6 * k + 0.1, G6 + H6 * k + 2.4, OFFICE, 2, k + 1)]),
  ],
  boxes: [
    box(3.1, 5.4, G6, G6 + 6 * H6, 0.35, CREAM), box(0, 3, G6 + 6 * H6, G6 + 6 * H6 + 0.9, 0.12, CREAM), box(0.8, 2.2, G6 + 6 * H6 + 0.9, G6 + 6 * H6 + 1.3, 0.12, CREAM), box(3, 8.93, G6 + 6 * H6 - 0.05, G6 + 6 * H6 + 0.35, 1.2, 0xe9dcc2),
    ...floors.flatMap((k) => [box(5.4, 7.7, G6 + H6 * k - 0.15, G6 + H6 * k + 0.85, 1.2, ROSE)]), box(2.2, 2.75, G6 + 4 * H6 + 0.1, G6 + 4 * H6 + 2.5, 0.06, 0xe0a92c),
    box(0, 0.55, -0.8, 3.8, 0.12, 0x2f2d2f), box(0.5, 2.8, 2.75, 3.2, 0.4, 0xc7c8c6), box(0, 3.1, 3.75, 3.95, 0.9, 0x6d6f70), box(3.1, 8.93, 3.05, 4.1, 0.15, INK), box(5.75, 6.05, -0.8, 3.05, 0.15, 0x3a3839), ['E', 4.6, 5.2, -0.8, G6, 0, 0.12, 0xcbbd9f],
  ],
  rounds: [...floors.map((k) => ['S', 7.7, 0, 1.2, G6 + H6 * k - 0.15, G6 + H6 * k + 0.85, ROSE, 0, 90]), ['S', 1.95, 0, 0.95, G6 + 4 * H6 - 0.15, G6 + 4 * H6 + 0.85, ROSE, -90, 90]],
  boards: [['S', 4.3, 8.1, 3.3, 3.9, 0.17, 'sew', 0.7], ['S', 7.55, 7.75, 0.6, 2.7, 0.07, 'strip', 0.2], ['S', 3.9, 4.5, 1.9, 2.4, 0.08, 'heart', 0.4]],
  pictures: {
    sew: [340, 54, (g, w, h) => { ground(g, w, h, '#211f20'), says(g, 'ΡΑΒΕ', 82, 24, 120, 'round', 36, '#ecebe8'), says(g, 'ΞΗΛΩΝΕ', 246, 24, 170, 'round', 36, '#ecebe8'), (g.fillStyle = '#ecebe8'), g.beginPath(), g.arc(150, 24, 11, 0, 7), g.fill(), (g.fillStyle = '#8f8d8b'), g.fillRect(100, 46, 140, 3); }],
    strip: [20, 200, (g, w, h) => { ground(g, w, h, '#efeeea'), (g.fillStyle = '#4c4a4a'); for (let y = 24; y < h - 10; y += 11) g.fillRect(4, y, 12, 4); }], heart: [60, 50, (g, w, h) => { ground(g, w, h, '#2a2829'), (g.fillStyle = '#d8323a'), g.beginPath(), g.moveTo(10, 12), g.lineTo(50, 12), g.lineTo(30, 42), g.fill(); }],
  },
  glows: [['S', 1.6, 1.4, 2.8, 1.8, 1.8, 1.7], ['S', 6, 1.4, 3.2, 2.1, 1.9, 1.6]],
};
export const PORTRAITS = { '23_26': { 14142: betting, 14141: blue, 14140: market, 14139: garage, 14137: gold, 14136: round } };
