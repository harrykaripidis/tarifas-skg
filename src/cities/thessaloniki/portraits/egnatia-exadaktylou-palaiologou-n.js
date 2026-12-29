// Εγνατία, north side from Εξαδακτύλου towards Παλαιολόγου, measured on panoramas of Monday 4 May and Tuesday 11 August 2026 (mapillary 1987665178579962, 2011980162857981, 1763814577964551, 1369711098056186, 1238158208517380, 4329033587413456).
import { BIG, CAFE, CLOTHES, OFFICE, SMALL, entrance, ground, plate, says } from './draw.js';

const AT = [745, -80];
const box = (u0, u1, y0, y1, o, col, o0 = 0) => ['S', u0, u1, y0, y1, o0, o, col];
const pane = (u0, u1, y0, y1, room, n = 1, storey = 0, o = 0.05) => ['S', u0, u1, y0, y1, o, BIG, room, n, storey];

// ---- the orthopaedic shop on the corner, under heavy balconies
const G1 = 4.9, H1 = 3, TAN = 0xd2bb99, EDGE = 0xdcc8a8, WHITE = 0xf3f4f4, hall = entrance('S', 4.65, 5.95, 2.9, { wood: 0x8c7c62, glass: 0.5, light: 0.5, jamb: null }), up = [0, 1, 2, 3, 4, 5, 6, 7];
const ortho = {
  name: 'egnatia-exadaktylou-palaiologou-n ortho', at: AT, seed: 14148, levels: 9, gf: G1, fh: H1, back: 0, first: 9, paint: TAN, worn: 0.25,
  ring: [[-12, -8.6, 1], [1.1, -27.9, 0], [8.5, -22.8, 0], [-4.5, -3.7, 1]], frames: { S: { wall: 3 }, W: { wall: 0 } }, storeys: { 3: [[8.95, 'blind']], 0: [[23.32, 'blind']] },
  plain: [['S', 0, null, -0.8, G1, 0, 0xcfc8b8], ['W', 0, null, -0.8, G1, 0, 0xb9b0a0]],
  panes: [
    ...hall.panes, pane(0.55, 1.95, 0.1, 3.15, SMALL, 1), pane(2.05, 3.3, 0.05, 3.15, SMALL, 1), pane(3.4, 3.9, 0.1, 3.15, SMALL), pane(6.8, 8.1, 0.05, 2.65, CLOTHES, 2), ['W', 15.6, 22.8, 0.1, 3.15, 0.05, BIG, SMALL, 5], ['W', 2, 13, 0.1, 3, 0.05, BIG, OFFICE, 6],
    ...up.flatMap((k) => [pane(0.8, 7.6, G1 + H1 * k + 0.1, G1 + H1 * k + 2.4, OFFICE, 4, k + 1), ['W', 13.2, 20.6, G1 + H1 * k + 1, G1 + H1 * k + 2.3, 0.05, BIG, OFFICE, 4, k + 1], ['W', 3, 10.4, G1 + H1 * k + 0.1, G1 + H1 * k + 2.3, 0.05, BIG, OFFICE, 4, k + 1]]),
  ],
  boxes: [
    ...hall.boxes, ...up.flatMap((k) => [box(-0.3, 8.1, G1 + H1 * k - 0.15, G1 + H1 * k + 0.55, 1.5, EDGE), ['W', 2.4, 11, G1 + H1 * k - 0.15, G1 + H1 * k + 0.55, 0, 1.2, EDGE]]), box(-0.5, 8.4, G1 + 8 * H1 - 0.1, G1 + 8 * H1 + 0.35, 1.5, EDGE),
    box(-0.9, 6.2, 3.3, 4.6, 0.95, WHITE), ['W', 14.8, 24.2, 3.3, 4.6, 0, 0.9, WHITE], box(0, 0.5, -0.8, 3.3, 0.12, 0xd9d3c5), box(3.95, 4.5, -0.8, 3.3, 0.25, 0xcdc4b2), box(1.95, 2.05, -0.8, 3.3, 0.1, 0x33363c), box(3.3, 3.4, -0.8, 3.3, 0.1, 0x33363c),
    box(4.5, 6.1, 2.95, 3.3, 0.1, 0x6f5337), box(6.15, 6.75, -0.8, 4, 0.2, 0x1e2020), box(8.15, 8.95, -0.8, 4, 0.2, 0x1e2020), box(6.75, 8.15, 2.7, 4, 0.18, 0x1a1a1a),
  ],
  cloths: [['S', 6.15, 8.95, 4.5, 0.9, 0.4, 0x181716]],
  boards: [['S', -0.8, 6.1, 3.35, 4.55, 0.97, 'sign', 0.8], ['W', 15.4, 22, 3.35, 4.55, 0.92, 'sign', 0.8], ['S', 0.55, 1.95, 2.55, 3.15, 0.08, 'greek', 0.4], ['S', 2.15, 3.2, 2.1, 2.8, 0.08, 'small', 0.3], ['S', 6.85, 8.1, 2.85, 3.7, 0.2, 'gold', 0.6]],
  pictures: {
    sign: [460, 80, (g, w, h) => { ground(g, w, h, '#f3f4f4'), (g.strokeStyle = '#4d6573'), (g.lineWidth = 9), (g.lineCap = 'round'); for (const [x, y, a, b] of [[40, 56, 56, 32], [58, 58, 74, 34], [79, 50, 86, 38]]) g.beginPath(), g.moveTo(x, y), g.lineTo(a, b), g.stroke(); (g.fillStyle = '#4d6573'); for (const [x, y] of [[34, 28], [80, 22]]) g.beginPath(), g.arc(x, y, 6, 0, 7), g.fill(); says(g, 'HLAMIDIS', 225, 32, 230, 'plain', 42, '#4d6573'), says(g, 'ORTHOPAEDIC CENTER', 225, 63, 230, 'plain', 18, '#4d6573', 500); }],
    greek: [150, 60, (g, w, h) => { ground(g, w, h, '#54606c'), (g.fillStyle = '#e4e9ec'), g.fillRect(0, 0, w, 33), says(g, 'ΧΛΑΜΙΔΗΣ', w / 2, 18, w * 0.92, 'plain', 27, '#2f46a0'), says(g, 'ΟΡΘΟΠΑΙΔΙΚΑ', w / 2, 47, w * 0.94, 'plain', 20, '#e9edf0'); }],
    small: plate(110, 70, '#23272b', [['ΕΓΝΑΤΙΑ', 0.25, 'plain', 14, '#d5d8da'], ['ΧΛΑΜΙΔΗΣ', 0.7, 'plain', 19, '#eceeef']]),
    gold: [130, 86, (g, w, h) => { ground(g, w, h, '#4f3b1d'), (g.fillStyle = '#d3a758'), g.fillRect(6, 6, w - 12, h - 12), (g.fillStyle = '#7a5a28'); for (let k = 0; k < 4; k++) g.fillRect(24 + k * 22, 30, 12, 24); g.fillRect(34, 66, 62, 4); }],
  },
  glows: [['S', 2, 1.4, 3.4, 2.2, 2.2, 2], ['S', 7.5, 1.4, 2.6, 2.1, 1.8, 1.4], ['W', 19, 1.4, 3.4, 2.1, 2.1, 2]],
};
// ---- the pale green one
const G2 = 4.6, H2 = 3, PIER = 0x6d6a66;
const green = {
  name: 'egnatia-exadaktylou-palaiologou-n green', at: AT, seed: 14151, levels: 8, gf: G2, fh: H2, back: 1, first: 1, paint: 0xc6d8cc, worn: 0.2, slab: [0.24, 0xdbe2da], flats: { rail: 'bars', iron: 0xd2d7d0, cloth: 0x7d9a86 },
  ring: [[-4.5, -3.7, 0], [8.5, -22.8, 0], [19.2, -15.5, 0], [6.1, 3.6, 1]], frames: { S: { wall: 3 } }, storeys: { 3: [[3.7, 'flats'], [8.9, 'blind'], [12.3, 'flats'], [12.9, 'blind', { tint: 0xd9dcd6 }]] },
  plain: [['S', 0, null, -0.8, G2, 0, 0x47433f]],
  panes: [pane(1.9, 3.9, 0.3, 2.9, CAFE, 2), pane(4.5, 8, 0.05, 2.9, CAFE, 4), pane(8.5, 11.3, 0.05, 2.9, CAFE, 3), ...[0, 1, 2, 3, 4, 5].map((k) => pane(5.4, 7.2, G2 + H2 * k + 0.8, G2 + H2 * k + 2.3, OFFICE, 2, k + 1))],
  boxes: [box(0, 12.9, G2 - 0.3, G2 - 0.05, 0.9, 0xc9c8c0), box(0, 1.6, -0.8, G2 - 0.3, 0.2, 0xa8a59d), box(1.6, 1.85, -0.8, 3, 0.12, 0xb9b6ad), box(4, 4.4, -0.8, 3, 0.16, PIER), box(8.05, 8.45, -0.8, 3, 0.16, 0x4d3a2e), box(11.4, 12.9, -0.8, G2 - 0.3, 0.2, 0x5b4b45), box(1.85, 11.4, 3, G2 - 0.3, 0.14, 0x6e665e), box(4.45, 11.35, 0, 0.12, 0.2, 0x2b2927)],
  cloths: [['S', 1.7, 4.3, 4.2, 1.2, 0.9, 0x33312e]],
  boards: [['S', 5.4, 9.6, 3.2, 4, 0.16, 'brown', 0.35]],
  pictures: { brown: [250, 48, (g, w, h) => { ground(g, w, h, '#3b2a20'), (g.fillStyle = '#b08a5e'); for (let k = 0; k < 7; k++) g.fillRect(28 + k * 29, 13, 5, 22), g.fillRect(38 + k * 29, 13, 5, 22), g.fillRect(28 + k * 29, k % 2 ? 13 : 22, 15, 4); }] },
  glows: [['S', 6.4, 1.4, 3.4, 2.3, 1.9, 1.4], ['S', 10, 1.4, 3, 2.3, 1.9, 1.4]],
};
// ---- the white one next to it
const G3 = 4.6, door = entrance('S', 4.05, 5.75, 3, { wood: 0xc8c9c5, leaves: 1, glass: 0.55, light: 0.5, jamb: 0x8f8a82 }), BOTTLE = 0x28503c;
const white = {
  name: 'egnatia-exadaktylou-palaiologou-n white', at: AT, seed: 14152, levels: 8, gf: G3, fh: 3.05, back: 1, first: 1, paint: 0xd9dade, worn: 0.2, slab: [0.28, 0xe2e3e6], flats: { rail: 'bars', iron: 0xc9ccd4, cloth: 0xb9bcc2 },
  ring: [[19.2, -15.5, 0], [26.3, -10.4, 0], [13.3, 8.9, 1], [6.1, 3.6, 0]], frames: { S: { wall: 2 } }, storeys: { 2: [[8, 'flats'], [8.94, 'blind']] },
  plain: [['S', 0, 3.7, -0.8, G3, 0, 0x2b2829], ['S', 3.7, 5.9, -0.8, G3, 0, 0xbdb7ab], ['S', 5.9, null, -0.8, G3, 0, BOTTLE]],
  panes: [...door.panes, pane(0.45, 3.1, 0.05, 2.75, CLOTHES, 3), pane(6.3, 8.4, 0.05, 2.7, SMALL, 2)],
  boxes: [...door.boxes, box(0, 8.94, G3 - 0.3, G3 - 0.05, 0.9, 0xd3d3d0), box(0, 3.6, 3.25, G3 - 0.3, 0.3, 0x3d3937), box(0, 0.4, -0.8, 3.25, 0.18, 0x3a3634), box(3.15, 3.6, -0.8, 3.25, 0.18, 0x3a3634), box(5.9, 6.25, -0.8, G3 - 0.3, 0.2, BOTTLE), box(8.45, 8.94, -0.8, G3 - 0.3, 0.2, BOTTLE), box(6.2, 8.5, 2.75, 3.25, 0.3, 0xc9a93c), box(6.25, 8.45, 3.25, G3 - 0.3, 0.18, 0x2f6b4c)],
  boards: [['S', 0.3, 3.1, 3.4, 4.2, 0.32, 'tri', 0.7], ['S', 0.9, 2.6, 2.75, 3.1, 0.2, 'led', 1], ['S', 6.2, 8.5, 2.78, 3.22, 0.32, 'yellow', 0.5], ['S', 3.72, 4, 1, 2.4, 0.06, 'bells']],
  pictures: {
    tri: plate(250, 72, '#3d3937', [['TRI TER', 0.54, 'plain', 50, '#e3dfd9']]),
    led: [120, 26, (g, w, h) => { ground(g, w, h, '#220a0b'), (g.fillStyle = '#f0343a'); for (let k = 0; k < 9; k++) g.fillRect(9 + k * 12, 7, 8, 4), g.fillRect(9 + k * 12, 15, k % 2 ? 8 : 4, 4); }],
    yellow: [200, 38, (g, w, h) => { ground(g, w, h, '#d9b945'), (g.fillStyle = '#3d3320'); for (let k = 0; k < 13; k++) g.fillRect(12 + k * 14, 13 + (k % 3), 9, 11); }],
    bells: [22, 110, (g, w, h) => { ground(g, w, h, '#8f8a82'), (g.fillStyle = '#d9d5cb'); for (let y = 6; y < h - 10; y += 13) g.fillRect(4, y, 14, 8); }],
  },
  glows: [['S', 1.8, 1.4, 3, 2.2, 2, 1.7], ['S', 7.3, 1.4, 3, 2, 2.1, 1.6]],
};
export const PORTRAITS = { '23_26': { 14148: ortho }, '24_26': { 14151: green, 14152: white } };
