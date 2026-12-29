// Εγνατία, north side towards Ιασωνίδου, measured on panoramas of Monday 4 May and Tuesday 11 August 2026 (mapillary 1736301864160866, 1787037722716089, 1448946217047174, 1535898778286807, 1032959129397723, 1453259536126956).
import { BIG, CLOTHES, OFFICE, SMALL, entrance, ground, plate, says } from './draw.js';

const AT = [825, -20];
const box = (u0, u1, y0, y1, o, col, o0 = 0) => ['S', u0, u1, y0, y1, o0, o, col];
const pane = (u0, u1, y0, y1, room, n = 1, storey = 0, o = 0.05) => ['S', u0, u1, y0, y1, o, BIG, room, n, storey];

// ---- the empty house wrapped in sheets, with a roof over the pavement
const G1 = 4.5, H1 = 3, TOP = G1 + 6 * H1, RUST = 0x8c3a30, SHEET = 0xcbb996;
const wrapped = {
  name: 'egnatia-palaiologou-iasonidou-n wrapped', at: AT, seed: 3877, levels: 7, gf: G1, fh: H1, back: 0, first: 9, paint: 0xd3c39e, worn: 0.7,
  ring: [[-0.7, -24.7, 2], [8.4, -18.9, 0], [-0.2, -5.8, 1], [-9, -11.3, 2]], frames: { S: { wall: 2 } }, storeys: { 2: [[10.38, 'blind']] },
  plain: [['S', 0, null, -0.8, G1, 0, 0x4a4643, 0.7]],
  boxes: [box(-0.15, 10.38, G1 + 0.2, TOP + 0.15, 0.5, SHEET), box(-0.1, 10.3, 3.35, 3.8, 2.3, 0x85888a), ...[0.1, 3.4, 6.8, 10.1].map((u) => box(u, u + 0.13, -0.4, 3.35, 2.2, RUST, 2.07)), ...[3.4, 6.8].map((u) => box(u, u + 0.13, 0, 3.35, 0.2, RUST)), box(0, 10.3, 2.95, 3.05, 2.2, 0x6f7274, 2.12)],
  boards: [['S', -0.15, 10.38, G1 + 0.2, TOP + 0.15, 0.52, 'folds'], ['S', 0.1, 6.8, 0, 2.95, 0.06, 'mural'], ['S', 6.95, 10.2, 0.1, 2.9, 0.08, 'notices']],
  pictures: {
    folds: [190, 330, (g, w, h) => {
      ground(g, w, h, '#cdbb98'), (g.fillStyle = '#b7aa9b'), g.beginPath(), g.moveTo(w * 0.38, 0), g.lineTo(w, 0), g.lineTo(w, h), g.lineTo(w * 0.46, h), g.fill();
      for (let k = 0; k < 24; k++) { const x = (k * 0.618 * w) % w, d = 6 + (k % 5) * 3; (g.strokeStyle = k % 3 ? 'rgba(116,98,72,.32)' : 'rgba(255,246,224,.4)'), (g.lineWidth = 2 + (k % 4)), g.beginPath(), g.moveTo(x, 0), g.bezierCurveTo(x + d, h * 0.3, x - d, h * 0.6, x + d * 0.6, h), g.stroke(); }
      (g.fillStyle = '#4a4038'), g.beginPath(), g.ellipse(w * 0.62, 7, 30, 7, 0.05, 0, 7), g.fill(), (g.fillStyle = '#2d4a41'), g.beginPath(), g.moveTo(w * 0.6, h * 0.38), g.quadraticCurveTo(w * 0.8, h * 0.3, w, h * 0.4), g.lineTo(w, h * 0.58), g.quadraticCurveTo(w * 0.78, h * 0.6, w * 0.6, h * 0.46), g.fill(), (g.fillStyle = '#6d6156'), g.fillRect(w * 0.68, h * 0.35, 38, 20);
    }],
    mural: [230, 100, (g, w, h) => { ground(g, w, h, '#33302f'); for (let k = 0; k < 17; k++) { const x = 6 + k * 13.5; (g.fillStyle = ['#d8d5cd', '#4b6f96', '#d8d5cd', '#7c5a52'][k % 4]), g.beginPath(), g.moveTo(x, 6), g.bezierCurveTo(x + 14, 30, x - 9, 62, x + 6, 96), g.lineTo(x + 11, 96), g.bezierCurveTo(x, 62, x + 20, 30, x + 7, 6), g.fill(); } }],
    notices: [120, 100, (g, w, h) => { ground(g, w, h, '#a2473d'); for (let k = 0; k < 8; k++) (g.fillStyle = k % 3 ? '#e6e2d8' : '#5a7a5c'), g.fillRect(12 + (k % 4) * 25, 14 + (k >> 2) * 36, 22, 31), (g.fillStyle = '#8f8b84'), g.fillRect(16 + (k % 4) * 25, 22 + (k >> 2) * 36, 13, 14); (g.fillStyle = '#d8d1c5'), g.beginPath(), g.ellipse(18, 88, 15, 9, 0.3, 0, 7), g.fill(); }],
  },
};
// ---- the tall one: a hairdresser and a teal shop
const G2 = 4.4, H2 = 2.95, way = entrance('S', 0.35, 1.85, 2.9, { wood: 0x2f2d2c, glass: 0.1, light: 0.4, jamb: 0x5b5753 }), TEAL = 0x27a6a4, COAL = 0x33291f;
const tall = {
  name: 'egnatia-palaiologou-iasonidou-n tall', at: AT, seed: 8248, levels: 9, gf: G2, fh: H2, back: 0, first: 1, paint: 0xc3c8bd, worn: 0.35, slab: [0.38, 0x8b8f91], flats: { rail: 'bars', iron: 0xcfd2d0, cloth: 0xc9c7bd },
  ring: [[-0.2, -5.8, 0], [8.4, -18.9, 2], [18.9, -12, 0], [10.4, 1.1, 1]], frames: { S: { wall: 3 } }, storeys: { 3: [[11.8, 'flats'], [12.63, 'blind', { tint: 0xd3d3cc }]] },
  plain: [['S', 0, null, -0.8, G2, 0, 0x4d4843]],
  panes: [...way.panes, pane(2.1, 2.95, 0.2, 2.6, SMALL), pane(3.85, 7.5, 0.05, 2.65, SMALL, 3), pane(8.4, 11.9, 0.05, 2.7, SMALL, 3)],
  boxes: [...way.boxes, box(1.6, 8.15, 3, G2 - 0.1, 0.35, COAL), box(3, 3.75, -0.8, 3, 0.3, 0xc4bdae), box(7.6, 8.15, -0.8, 3, 0.3, 0xc4bdae), box(8.2, 12.3, 2.85, 4, 0.4, TEAL), box(11.95, 12.63, -0.8, G2 - 0.1, 0.2, 0x9a958b), box(8.2, 8.35, -0.8, 2.85, 0.15, 0x4b5152), box(3.85, 7.5, 0, 0.35, 0.1, 0x2c2a29)],
  cloths: [['S', 3.2, 8.1, 3.05, 0.8, 0.3, 0x2a2725]],
  boards: [['S', 1.65, 8.1, 3.3, 4.25, 0.37, 'lydia', 0.6], ['S', 8.25, 12.25, 2.9, 3.95, 0.42, 'teal', 0.7], ['S', 2.1, 2.95, 0.3, 2.5, 0.08, 'goods', 0.4]],
  pictures: {
    lydia: [470, 70, (g, w, h) => { ground(g, w, h, '#33291f'), says(g, 'Lydia Professional Hair Salon', w / 2, 38, w * 0.9, 'slab', 32, '#e5ddd0'), (g.strokeStyle = '#b9a88c'), (g.lineWidth = 2), g.beginPath(), g.arc(w / 2, 11, 7, 0, 7), g.stroke(), (g.fillStyle = '#b9b0a2'), g.fillRect(140, 60, 190, 3); }],
    teal: [300, 78, (g, w, h) => { ground(g, w, h, '#27a6a4'), says(g, 'APOSTOLIDIS', w / 2, 46, w * 0.72, 'plain', 32, '#f0f7f6'), (g.fillStyle = '#f0f7f6'), g.beginPath(), g.moveTo(w / 2, 6), g.lineTo(w / 2 + 11, 24), g.lineTo(w / 2 - 11, 24), g.fill(), g.fillRect(118, 65, 64, 3), (g.fillStyle = '#d9efee'), g.beginPath(), g.moveTo(w - 26, h), g.lineTo(w, 20), g.lineTo(w, h), g.fill(); }],
    goods: [50, 120, (g, w, h) => { ground(g, w, h, '#20272a'); for (let r = 0; r < 6; r++) { (g.fillStyle = '#c9d4d2'), g.fillRect(0, 16 + r * 19, w, 2); for (let c = 0; c < 7; c++) (g.fillStyle = ['#e7e2d2', '#7fa6a2', '#c7a24e', '#d8d8d8'][(r + c * 2) % 4]), g.fillRect(3 + c * 7, 5 + r * 19, 4, 11); } }],
  },
  glows: [['S', 5.7, 1.4, 3.2, 2.2, 2.1, 1.8], ['S', 10.2, 1.4, 3.2, 2, 2.2, 2.1]],
};
// ---- cream and brick red, to the corner with its kiosk
const G3 = 4.6, H3 = 3, house = entrance('S', 10.7, 12.6, 3, { wood: 0x3f2f26, glass: 0.4, light: 0.6, jamb: null }), BRICK = 0xad5a35, BUFF = 0xb49a74, RED = 0xb23530;
const cream = {
  name: 'egnatia-palaiologou-iasonidou-n cream', at: AT, seed: 8247, style: 0, levels: 8, gf: G3, fh: H3, back: 1, first: 1, paint: 0xe2d2ac, worn: 0.25, slab: [0.36, 0xb5745a], flats: { rail: 'bars', iron: 0xb3aca0, cloth: 0x7ba08d },
  ring: [[32.2, -6.7, 1], [34.9, 6.6, 1], [29.8, 14, 1], [10.4, 1.1, 0], [18.9, -12, 0], [27.2, -6.6, 0]], frames: { S: { wall: 2 }, C: { wall: 1 }, E: { wall: 0 } },
  storeys: { 2: [[0.6, 'blind', { tint: 0xc9c4b8 }], [7.4, 'flats'], [7.9, 'blind'], [11.7, 'flats'], [12.4, 'blind', { tint: 0xb9b0a2 }], [23.3, 'flats']], 1: [[8.99, 'flats']], 0: [[13.57, 'flats']] },
  plain: [['S', 0, 4.2, -0.8, G3, 0, BUFF], ['S', 4.2, 9, -0.8, G3, 0, 0x27231f], ['S', 9, 13.9, -0.8, G3, 0, 0x77726c], ['S', 13.9, null, -0.8, G3, 0, 0xb8ae9c], ['C', 0, null, -0.8, G3, 0, RED], ['E', 0, null, -0.8, G3, 0, 0xb8ae9c]],
  panes: [...house.panes, pane(1, 3.4, 0.05, 2.9, OFFICE, 2), pane(5.6, 7.9, 0.05, 2.1, SMALL, 2), pane(14.7, 17.6, 0.05, 2.9, SMALL, 2), pane(19, 22.2, 0.05, 2.9, CLOTHES, 3), ['C', 1.4, 5.2, 0.05, 2.7, 0.05, BIG, SMALL, 3], ['C', 5.9, 8.4, 0.4, 2.7, 0.05, BIG, SMALL, 2], ['E', 1, 12.4, 0.2, 2.9, 0.05, BIG, SMALL, 7]],
  boxes: [
    ...house.boxes, box(0, 23.3, G3 - 0.3, G3 - 0.05, 0.8, 0xc3b8a2), box(0, 0.9, -0.8, 3, 0.25, BUFF), box(3.5, 4.2, -0.8, 3, 0.25, BUFF), box(0, 4.2, 3, 4.1, 0.3, 0xc0a77e), box(9, 13.8, 3.2, G3 - 0.3, 0.15, 0xcbb994), box(13.9, 14.6, -0.8, 4.15, 0.3, BRICK), box(17.7, 18.4, -0.8, 4.15, 0.3, BRICK), box(14.6, 17.7, 3, 4.15, 0.3, BRICK), box(18.7, 19, -0.8, 3, 0.2, 0x8d877d), box(22.3, 23.3, -0.8, G3 - 0.3, 0.2, 0xcfc6b4), box(19, 22.3, 2.95, 3.5, 0.3, 0x8f9092),
    ['C', 0, 0.9, -0.8, 3.3, 0, 0.35, RED], ['C', 5.3, 5.8, -0.8, 3.3, 0, 0.2, 0xe5dfd6], ['C', 0, 8.99, 3.3, 4.3, 0, 0.3, 0x1f1c1d], ['C', 0.9, 5.3, 2.75, 3.3, 0, 0.25, 0x2a2627],
  ],
  boards: [['S', 0.05, 4.15, 3.05, 4.05, 0.32, 'derma', 0.4], ['S', 4.3, 8.9, 0, 4.2, 0.07, 'eye', 0.35], ['S', 14, 18.3, 3.05, 4.1, 0.32, 'gold', 0.7], ['S', 17.78, 18.32, 0.2, 3, 0.32, 'cash', 0.4], ['S', 14, 14.5, 0.2, 3, 0.32, 'cash', 0.4], ['S', 15.3, 17.2, 2.35, 2.8, 0.09, 'led', 1], ['S', 9.3, 10.5, 0.9, 2.6, 0.03, 'sheets'], ['C', 1, 3.6, 3.4, 4.2, 0.32, 'ring', 0.7], ['C', 1, 5.2, 2.8, 3.25, 0.27, 'strip', 0.6], ['C', 7.2, 8.4, 0.4, 2.6, 0.08, 'poster', 0.3]],
  pictures: {
    derma: [250, 60, (g, w, h) => { ground(g, w, h, '#c0a77e'), says(g, 'Derma', w * 0.4, 32, 92, 'slab', 32, '#5a3426'), (g.fillStyle = '#6d4a35'), g.fillRect(20, 26, 30, 5), g.fillRect(20, 37, 24, 4); for (let k = 0; k < 3; k++) g.fillRect(168, 17 + k * 12, 66 - k * 8, 4); }],
    eye: [300, 270, (g, w, h) => {
      ground(g, w, h, '#201c1a'), (g.fillStyle = '#e2a32c'), g.beginPath(), g.moveTo(26, 16), g.lineTo(272, 16), g.lineTo(262, 52);
      for (let k = 0; k < 9; k++) g.lineTo(250 - k * 24, k % 2 ? 58 : 74); g.closePath(), g.fill();
      g.beginPath(), g.moveTo(18, 128), g.quadraticCurveTo(150, 20, 284, 128), g.quadraticCurveTo(150, 74, 18, 128), g.fill(), (g.fillStyle = '#e9e2cf'), g.beginPath(), g.moveTo(52, 122), g.quadraticCurveTo(150, 66, 250, 122), g.quadraticCurveTo(150, 168, 52, 122), g.fill(), (g.fillStyle = '#2f7a55'), g.beginPath(), g.arc(150, 116, 25, 0, 7), g.fill(), (g.fillStyle = '#131110'), g.beginPath(), g.arc(150, 116, 11, 0, 7), g.fill();
      (g.fillStyle = '#c98e2a'), g.beginPath(), g.moveTo(20, 270), g.quadraticCurveTo(26, 176, 74, 152), g.quadraticCurveTo(50, 200, 58, 270), g.fill(), g.beginPath(), g.moveTo(282, 270), g.quadraticCurveTo(276, 176, 228, 152), g.quadraticCurveTo(252, 200, 244, 270), g.fill(), (g.fillStyle = '#4c4640'), g.fillRect(84, 160, 134, 110), (g.fillStyle = '#d9c9a0'), g.fillRect(92, 168, 54, 102), g.fillRect(156, 168, 54, 102), (g.fillStyle = '#7a6547'), g.fillRect(100, 200, 38, 40), g.fillRect(164, 190, 38, 50);
    }],
    gold: [270, 66, (g, w, h) => { ground(g, w, h, '#a5532f'), says(g, 'GOLD BAR', w / 2, 20, w * 0.62, 'plain', 27, '#f3e6c8'), says(g, 'ΑΓΟΡΑ ΧΡΥΣΟΥ', w / 2, 48, w * 0.84, 'plain', 27, '#f3e6c8'); }],
    cash: [30, 160, (g, w, h) => { ground(g, w, h, '#a5532f'); [...'ΑΜΕΣΑ ΜΕΤΡΗΤΑ'].forEach((c, k) => says(g, c, w / 2, 11 + k * 11.5, 20, 'plain', 12, '#f0c95a')); }],
    led: [110, 26, (g, w, h) => { ground(g, w, h, '#1d0c0c'), (g.fillStyle = '#f0463c'); for (let k = 0; k < 7; k++) g.fillRect(7 + k * 11, 8, 7, 10); (g.fillStyle = '#3be07a'), g.fillRect(93, 5, 5, 16), g.fillRect(88, 10, 15, 5); }],
    sheets: [60, 80, (g, w, h) => { ground(g, w, h, '#77726c'), (g.fillStyle = '#ddd6bf'), g.fillRect(5, 6, 24, 30), g.fillRect(33, 6, 22, 30), (g.fillStyle = '#e4cf6a'), g.fillRect(5, 42, 24, 32); }],
    ring: [170, 52, (g, w, h) => { ground(g, w, h, '#1f1c1d'), (g.strokeStyle = '#e0683a'), (g.lineWidth = 8), g.beginPath(), g.arc(28, 26, 16, 0.2, 5.4), g.stroke(), (g.fillStyle = '#d8d4ce'); for (let k = 0; k < 6; k++) g.fillRect(58 + k * 17, 19, 11, 15); }],
    strip: [220, 24, (g, w, h) => { ground(g, w, h, '#2a2627'), (g.fillStyle = '#e9e5de'); for (let k = 0; k < 8; k++) g.fillRect(92 + k * 14, 7, 9, 11); g.fillRect(10, 8, 60, 3), g.fillRect(10, 14, 46, 3); }],
    poster: [80, 146, (g, w, h) => { ground(g, w, h, '#c43a33'), (g.fillStyle = '#efe6d6'), g.fillRect(8, 14, 64, 26), (g.fillStyle = '#e8b13f'), g.beginPath(), g.arc(40, 84, 24, 0, 7), g.fill(), (g.fillStyle = '#efe6d6'), g.fillRect(14, 122, 52, 5); }],
  },
  street: [['privet', 'S', 9, 4.2, 1.1], ['privet', 'S', 18.5, 4.2, 1.1], ['kiosk', 'S', 26.5, 2, 2.6]],
  glows: [['S', 2.2, 1.4, 2.8, 2, 1.9, 1.7], ['S', 16.2, 1.4, 3, 2.3, 1.9, 1.4], ['S', 20.6, 1.4, 3.2, 2.2, 2.1, 1.8], ['C', 3.4, 1.4, 3.2, 2.2, 1.9, 1.7]],
};
export const PORTRAITS = { '24_26': { 3877: wrapped, 8248: tall, 8247: cream } };
