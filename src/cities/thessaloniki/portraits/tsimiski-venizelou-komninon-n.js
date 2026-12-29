// Τσιμισκή between Βενιζέλου and Κομνηνών, north side, measured on mapillary 1698756061383501, 1412234084184648 and 3981616998811027 (August 2026), 958542771630732 (June 2018).
import { BIG, CLOTHES, OFFICE, SMALL, entrance, ground, says } from './draw.js';

const AT = [-49, -225], up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();
// ---- the dark offices with the shells of concrete, over the sports shop
const G1 = 6.4, F1 = 3.2, SHELL = 0xb79c7b, hall = entrance('S', 13.2, 14.9, 2.7, { wood: 0x4c4a48, glass: 0.05, light: 0, jamb: null });
const shells = {
  name: 'tsimiski-venizelou-komninon-n shells', at: AT, seed: 28082, levels: 8, gf: G1, fh: F1, back: 0, first: 9, paint: 0x54504b,
  ring: [[-12.2, -9.4, 0], [1.9, -28, 2], [14.5, -18.5, 2], [10.8, -13.6, 0], [0.3, -0.4, 1]], frames: { S: { wall: 4 } }, storeys: { 4: [[15.4, 'blind']] },
  plain: [['S', 0, 12.7, -0.8, G1, 0, 0x151516], ['S', 12.7, null, -0.8, G1, 0, 0xa39b8f]],
  panes: [...hall.panes, ['S', 1.1, 5.4, 0.1, 2.9, 0.05, BIG, CLOTHES, 3], ['S', 5.6, 9.4, 0.1, 2.9, 0.05, BIG, CLOTHES, 2], ['S', 9.9, 12.4, 0.1, 2.9, 0.05, BIG, CLOTHES, 1], ['S', 0.4, 15, 4.5, 5.9, 0.05, BIG, OFFICE, 10, 1], ...up(7, (k) => [['S', 0.1, 15.3, G1 + F1 * k + 0.85, G1 + F1 * (k + 1) - 0.25, 0.05, BIG, OFFICE, 12, k + 1]])],
  boxes: [
    ...hall.boxes, ['S', 0, 12.7, 2.95, 4.1, 0, 0.3, 0x111112], ['S', 12.8, 15.4, 2.9, 3.6, 0, 0.7, 0x8b9196], ['S', 12.5, 12.8, -0.8, 4.1, 0, 0.3, 0x111112], ['S', 0, 0.35, -0.8, G1, 0, 0.35, 0xa39b8f],
    ...up(8, (k) => [['S', 0, 15.4, G1 + F1 * k - 0.25, G1 + F1 * k + (k < 7 ? 0.1 : 0.5), 0, 0.65, k < 7 ? 0x4a443d : SHELL]]),
  ],
  boards: [
    ['S', 4.6, 6.2, 3.05, 4, 0.33, 'jd', 0.9], ['S', 9.8, 12, 3.3, 3.75, 0.33, 'net', 0.9], ['S', 1.4, 2, 0.4, 2.8, 0.08, 'stripes', 0.9], ['S', 9.5, 9.85, 0.4, 2.8, 0.08, 'stripes', 0.9],
    ...up(7, (k) => [['S', 0, 15.4, G1 + F1 * k - 0.35, G1 + F1 * k + 0.95, 0.75, 'shells', 0, 0.12]]),
  ],
  pictures: {
    jd: [150, 90, (g, w, h) => { ground(g, w, h, '#111112'), (g.strokeStyle = '#f4f4f2'), (g.lineWidth = 13), (g.lineCap = 'butt'), g.beginPath(), g.moveTo(66, 12), g.lineTo(58, 54), g.quadraticCurveTo(52, 78, 26, 70), g.stroke(), g.beginPath(), g.moveTo(88, 14), g.lineTo(76, 74), g.quadraticCurveTo(122, 80, 126, 42), g.quadraticCurveTo(126, 16, 84, 19), g.stroke(); }],
    net: [230, 46, (g, w, h) => { ground(g, w, h, '#111112'), says(g, 'JDSPORTS.GR', 104, 24, 190, 'fat', 30, '#f4f4f2'), (g.fillStyle = '#e4e23a'), g.fillRect(212, 4, 12, 38); }],
    stripes: [40, 130, (g, w, h) => { ground(g, w, h, '#1a1a14'), (g.fillStyle = '#e4e23a'); for (let x = 3; x < w; x += 10) g.fillRect(x, 0, 6, h); }],
    // each shell hangs over the window below and lets the light in between two of them
    shells: [600, 52, (g, w, h) => { ground(g, w, h, '#4a443d'); for (let k = 0; k < 12; k++) { const x = k * 50; (g.fillStyle = '#c3a886'), g.beginPath(), g.moveTo(x, 6), g.lineTo(x + 10, 6), g.quadraticCurveTo(x + 13, 30, x + 25, 30), g.quadraticCurveTo(x + 37, 30, x + 40, 6), g.lineTo(x + 50, 6), g.lineTo(x + 50, h), g.lineTo(x, h), g.fill(), (g.fillStyle = '#8d7557'), g.fillRect(x, 42, 50, 10), g.fillRect(x + 48, 6, 3, 40); } }],
  },
  glows: [['S', 3.4, 1.6, 3.6, 2.2, 2.2, 2.1], ['S', 9, 1.6, 3.6, 2.2, 2.2, 2.1]],
};
// ---- the white bands of the insurance offices
const G2 = 5.3, F2 = 3.4, WHITE = 0xdfe4e8, ribs = [360, 40, (g, w, h) => { ground(g, w, h, '#dde2e6'), (g.fillStyle = '#aab1b7'); for (let x = 0; x < w; x += 9) g.fillRect(x, 0, 2, h); g.fillRect(0, h - 4, w, 4); }];
const pass = entrance('S', 13.2, 15.3, 2.7, { wood: 0x3b3a39, leaves: 1, glass: 0.05, light: 0, jamb: null });
const ergo = {
  name: 'tsimiski-venizelou-komninon-n ergo', at: AT, seed: 28083, levels: 8, gf: G2, fh: F2, back: 0, first: 9, paint: 0x7b7f82,
  ring: [[10.8, -13.6, 2], [13.8, -11.2, 2], [21.2, -20.8, 2], [30.4, -13.8, 0], [13.5, 9.1, 1], [0.3, -0.4, 0]], frames: { S: { wall: 4 } }, storeys: { 4: [[16.26, 'blind']] },
  plain: [['S', 0, 13, -0.8, G2, 0, 0xb9bcbd], ['S', 13, null, -0.8, G2, 0, 0x5b5c5d]],
  panes: [...pass.panes, ...[[0.6, 4.4], [4.7, 8.5], [8.8, 12.6]].map(([a, z]) => ['S', a, z, 0.1, 4.1, 0.05, BIG, SMALL, 2]), ...up(7, (k) => [['S', 0.1, 16.1, G2 + F2 * k + 1.1, G2 + F2 * (k + 1) - 0.4, 0.05, BIG, OFFICE, 14, k + 1]])],
  boxes: [
    ...pass.boxes, ['S', 0.2, 13, 4.2, 4.8, 0, 0.4, 0xe9ebec], ...[0.2, 4.4, 8.5, 12.65].map((u) => ['S', u, u + 0.35, -0.8, 4.2, 0, 0.25, 0xe3e5e6]), ['S', 15.7, 16.26, -0.8, 4.9, 0, 0.3, 0xe9ebec], ['S', 13, 15.7, 2.9, 3.3, 0, 0.35, 0x8d9195], ['S', 13.3, 13.5, 3.6, 4.4, 0.1, 1.5, 0xb3262e],
    ...up(8, (k) => [['S', 0, 16.26, G2 + F2 * k - 0.4, G2 + F2 * k + (k < 7 ? 1.1 : 0.7), 0, 0.7, WHITE]]),
  ],
  boards: [...up(8, (k) => [['S', 0, 16.26, G2 + F2 * k - 0.38, G2 + F2 * k + (k < 7 ? 1.08 : 0.68), 0.73, 'ribs', 0]]), ['S', 6.8, 10, G2 + F2 * 4 - 0.2, G2 + F2 * 4 + 0.95, 0.76, 'ergo', 0.7], ['S', 13.9, 15, 2.95, 3.25, 0.38, 'small', 0.6], ['S', 5.2, 8, 3.5, 4, 0.08, 'pop', 0.8]],
  pictures: {
    ribs, ergo: [220, 80, (g, w, h) => { ground(g, w, h, '#dde2e6'), says(g, 'ERGO', w / 2, 43, w * 0.92, 'fat', 72, '#c4202c'); }], small: [90, 26, (g, w, h) => { ground(g, w, h, '#8d9195'), says(g, 'ERGO', w / 2, 14, w * 0.8, 'fat', 24, '#c4202c'); }],
    pop: [230, 42, (g, w, h) => { ground(g, w, h, '#2b2a29'), says(g, 'POP-AIR', w / 2, 22, w * 0.9, 'plain', 36, '#f3f1ea', 400); }],
  },
  glows: [['S', 3, 1.6, 3.2, 2.3, 2.1, 1.7], ['S', 10, 1.6, 3.2, 2.3, 2.1, 1.7]],
};
export const PORTRAITS = { '20_26': { 28082: shells, 28083: ergo } };
