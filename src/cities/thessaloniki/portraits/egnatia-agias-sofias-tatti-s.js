// Εγνατία between Αγίας Σοφίας and Τάττη, south side, measured on panoramas of 11 August and 4 May 2026 (mapillary 2476123942871505, 1466834804923493, 2199242787306536, 1435235531988731, 1932244957314965, 1418385693511565, 1047893824865823, 2055251872096963).
import { BIG, CAFE, MARKET, OFFICE, SMALL, entrance, ground, says } from './draw.js';

const up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();
/** The door of a house, lighter than `entrance`: jambs, lintel and one post before glass. */
const way = (f, a, z, h, wood, jamb = wood) => ({ panes: [[f, a, z, 0, h, 0.03, BIG, 0, 2]], boxes: [[f, a - 0.15, a + 0.05, -0.4, h + 0.15, 0, 0.25, jamb], [f, z - 0.05, z + 0.15, -0.4, h + 0.15, 0, 0.25, jamb], [f, a + 0.05, z - 0.05, h - 0.55, h - 0.4, 0.03, 0.14, wood], [f, (a + z) / 2 - 0.06, (a + z) / 2 + 0.06, 0, h - 0.5, 0.03, 0.14, wood]] });

// ---- blue walls behind long balconies
const G1 = 4.2, CREAM = 0xd3ccbc, hall = way('S', 5.5, 7.2, 2.7, 0x2b2b2d, 0xc4beb0);
const popular = {
  name: 'egnatia-agias-sofias-tatti-s popular', at: [551, -184], seed: 6861, levels: 9, gf: G1, fh: 3, back: 1, first: 1, paint: 0xb9bcc1, slab: [0.3, 0xcfd0d2], flats: { rail: 'ornate', iron: 0x3c3f44, cloth: false },
  ring: [[-6.1, 19.9, 2], [-16.9, 12.5, 2], [-14.4, 8.9, 2], [-15.8, 7.9, 2], [-12.5, 3.1, 2], [-10.8, 4.3, 0], [-5.3, -3.6, 1], [5.1, 3.5, 0]], frames: { S: { wall: 6 } }, storeys: { 6: [[0.4, 'blind'], [12.2, 'flats'], [12.59, 'blind']] },
  plain: [['S', 0, null, -0.8, G1, 0, CREAM]],
  panes: [...hall.panes, ['S', 0.95, 3.35, 0.05, 2.4, 0.05, BIG, SMALL, 2], ['S', 3.95, 4.75, 0.1, 2.3, 0.05, BIG, SMALL, 1], ['S', 7.85, 8.6, 0.05, 2.75, 0.05, BIG, MARKET, 1], ['S', 9.1, 11.8, 0.05, 2.75, 0.05, BIG, MARKET, 2], ...up(8, (k) => [['S', 1, 11.8, G1 + 3 * k + 0.1, G1 + 3 * k + 2.2, 0.06, BIG, OFFICE, 7, k + 1]])],
  boxes: [
    ...hall.boxes, ['S', 0, 12.59, 3.72, 3.98, 0, 1.6, 0xa9a8a4], ['S', 0.1, 4.85, 2.45, 3.35, 0, 0.35, 0x1d1c1d], ['S', 0.1, 0.4, -0.8, 2.45, 0, 0.12, 0x1d1c1d], ['S', 4.9, 5.3, -0.8, 3.7, 0, 0.14, 0xd9d3c4], ['S', 7.4, 7.75, -0.8, 3.7, 0, 0.14, 0xd9d3c4], ['S', 8.65, 9.05, -0.8, 2.8, 0, 0.12, 0x8a7a66], ['S', 11.9, 12.55, -0.8, 2.8, 0, 0.12, 0xb9b1a0],
    ['S', 5.9, 8.3, G1 + 0.05, G1 + 1.9, 1.35, 1.45, 0x3a4c6c],
  ],
  boards: [['S', 1.4, 3.9, 2.5, 3.3, 0.37, 'popular', 0.9], ['S', 3.4, 3.9, 0, 2.4, 0.08, 'wares', 0.3], ['S', 0.42, 0.9, 0, 2.4, 0.08, 'wares', 0.2], ['S', 7.8, 9.2, 3, 3.55, 0.1, 'healthy', 0.4], ['S', 10.85, 12.3, 3, 3.55, 0.1, 'grams', 0.4], ['S', 9.35, 10.7, 2.7, 3.6, 0.13, 'dome', 0.5], ['S', 6, 8.2, G1 + 0.9, G1 + 1.7, 1.47, 'lab']],
  pictures: {
    popular: [250, 80, (g, w, h) => { ground(g, w, h, '#1d1c1d'), (g.lineWidth = 3), [...'popular'].forEach((c, k) => says(g, c, 32 + k * 31, 40, 40, 'round', 54, k % 2 ? '#e0585a' : '#e9e6e2')); }],
    wares: [50, 230, (g, w, h) => { ground(g, w, h, '#201f22'); for (let k = 0; k < 11; k++) (g.fillStyle = ['#d8d4cc', '#7fae4a', '#d8d4cc', '#c8506a', '#4f9ac0'][k % 5]), g.fillRect(7, 8 + k * 20, 36 - (k % 3) * 8, 10); }],
    healthy: [140, 54, (g, w, h) => { ground(g, w, h, '#39443a'), says(g, 'ORGANIC', w / 2, 17, 80, 'plain', 14, '#c9d2c0'), says(g, 'HEALTHY FOOD', w / 2, 37, 120, 'plain', 17, '#eef0e6'); }],
    grams: [140, 54, (g, w, h) => { ground(g, w, h, '#39443a'), says(g, 'ΒΙΟΛΟΓΙΚΑ', w / 2, 17, 90, 'plain', 14, '#c9d2c0'), says(g, 'ΟΛΑ & ΓΙΑ ΠΑΝΤΑ', w / 2, 37, 124, 'plain', 16, '#eef0e6'); }],
    dome: [140, 94, (g, w, h) => { ground(g, w, h, '#d3ccbc'), (g.fillStyle = '#7f9a62'), g.beginPath(), g.ellipse(w / 2, h, w / 2 - 1, h - 3, 0, Math.PI, 0), g.fill(), (g.strokeStyle = '#f0f3e6'), (g.lineWidth = 3), g.beginPath(); for (const a of [-0.9, 0, 0.9]) g.ellipse(70 + a * 15, 40, 6, 15, a, 0, 7), g.moveTo(70, 56); g.stroke(), says(g, 'βιοτροπία', w / 2, 74, 116, 'round', 27, '#f0f3e6'); }],
    lab: [160, 58, (g, w, h) => { ground(g, w, h, '#3a4c6c'), (g.fillStyle = '#c3ccd8'), g.fillRect(16, 8, 128, 9), g.fillRect(30, 26, 100, 5), g.fillRect(46, 38, 68, 5); }],
  },
  street: [['clear', 'S', 9.1, 1.8, 1.5, 'tree'], ['clear', 'S', 2.4, 2, 1.5, 'tree']],
  glows: [['S', 2.3, 1.4, 2.8, 2.4, 2.1, 1.8], ['S', 10.2, 1.4, 3.2, 2.4, 1.9, 1.3]],
};
// ---- the corner of Τάττη with the sandwiches
const G2 = 4.6, TAUPE = 0xb3a08c, F2 = 2.95;
const handwich = {
  name: 'egnatia-agias-sofias-tatti-s handwich', at: [620, -138], seed: 4409, levels: 8, gf: G2, fh: F2, back: 1, first: 1, paint: 0xc9bca8, slab: [0.24, 0xcfc4b2], flats: { rail: 'bars', iron: 0x6e675e, cloth: false },
  ring: [[-11.5, -7.3, 1], [-3, -1.6, 1], [-11.4, 10.5, 0], [-19.9, 4.5, 0]], frames: { S: { wall: 0 }, E: { wall: 1 } }, storeys: { 0: [[10.23, 'flats']], 1: [[14.72, 'flats']] },
  plain: [['S', 0, null, -0.8, G2, 0, TAUPE], ['E', 0, null, -0.8, G2, 0, TAUPE]],
  panes: [['S', 0.75, 3.2, 0.1, 3, 0.05, BIG, CAFE, 2], ['S', 3.85, 6.6, 0.95, 3, 0.05, BIG, CAFE, 2], ['S', 8.1, 9.8, 0.4, 3.2, 0.03, BIG, 0, 2], ['E', 9.8, 13.8, 0.8, 3, 0.05, BIG, CAFE, 3], ['E', 5.4, 8.6, 0.1, 2.8, 0.05, BIG, OFFICE, 2], ['E', 0.8, 4.4, 0.1, 2.8, 0.05, BIG, OFFICE, 2]],
  boxes: [
    ['S', 0, 10.23, 3.95, 4.4, 0, 0.5, 0xd2c8b8], ['E', 0, 14.72, 3.95, 4.4, 0, 0.5, 0xd2c8b8], ['S', 0.1, 1.7, -0.4, 0.35, 0.05, 0.55, 0xc8922e], ['S', 7, 7.35, -0.8, 3.95, 0, 0.18, 0xa8957f], ['S', 7.75, 8.1, -0.4, 3.4, 0, 0.25, 0xa8957f], ['S', 9.8, 10.23, -0.8, 3.4, 0, 0.25, 0xa8957f], ['S', 7.4, 10.23, -0.4, 0.2, 0, 0.75, 0xb6aa98], ['S', 7.75, 10.2, 0.2, 0.4, 0, 0.45, 0xb6aa98],
    ['S', 8.1, 9.8, 3.05, 3.2, 0.03, 0.14, 0x211d1b], ['S', 8.9, 9, 0.4, 3.1, 0.03, 0.14, 0x211d1b], ...[1, 1.7, 2.4].flatMap((y) => [['S', 8.1, 9.8, y, y + 0.14, 0.03, 0.12, 0x211d1b]]),
  ],
  boards: [['S', 1, 3, 3.1, 3.75, 0.1, 'handwich', 0.8], ['S', 4.25, 6.25, 3.1, 3.75, 0.1, 'handwich', 0.8], ['E', 10.8, 12.8, 3.1, 3.75, 0.1, 'handwich', 0.8], ['S', 3.8, 6.65, 0.15, 0.92, 0.07, 'food', 0.3], ['S', 5.6, 6.5, 2, 2.95, 0.08, 'mark', 0.5]],
  pictures: {
    handwich: [230, 75, (g, w, h) => { ground(g, w, h, '#40342e'), (g.fillStyle = '#b23a38'), g.fillRect(4, 4, 62, 66), (g.strokeStyle = '#f1ece4'), (g.lineWidth = 3), g.strokeRect(9, 9, 52, 56), says(g, 'H', 35, 38, 40, 'comic', 38, '#f1ece4'), says(g, 'HANDWICH', 148, 30, 148, 'comic', 34, '#f1ece4'), (g.fillStyle = '#c9c0b4'), g.fillRect(82, 56, 128, 5); }],
    food: [290, 78, (g, w, h) => { ground(g, w, h, '#efe8dc'); for (const x of [30, 262]) for (const [dx, dy, r, c] of [[0, 34, 24, '#d59a4c'], [-14, 22, 11, '#5f9a3a'], [12, 26, 10, '#cf4436'], [6, 50, 12, '#8a4a2c']]) (g.fillStyle = c), g.beginPath(), g.arc(x + dx, dy + 6, r, 0, 7), g.fill(); (g.fillStyle = '#40342e'), g.fillRect(72, 14, 152, 46), says(g, 'HANDWICH', 156, 37, 124, 'comic', 28, '#f1ece4'), (g.fillStyle = '#b23a38'), g.fillRect(76, 20, 16, 34); }],
    mark: [90, 95, (g, w, h) => { ground(g, w, h, '#2a2422'), (g.fillStyle = '#b23a38'), g.fillRect(24, 10, 42, 42), (g.strokeStyle = '#f1ece4'), (g.lineWidth = 3), g.strokeRect(28, 14, 34, 34), says(g, 'HANDWICH', 45, 74, 80, 'comic', 18, '#f1ece4'); }],
  },
  glows: [['S', 2, 1.4, 3, 2.4, 2.1, 1.7], ['S', 5.2, 1.4, 3, 2.4, 2.1, 1.7], ['E', 11.8, 1.4, 3, 2.4, 2.1, 1.7]],
};
// ---- across Τάττη. Its party wall stands 2.2 m further west than on the map: the canopy of the next house reaches that far on the panoramas
const G3 = 5.2, ORANGE = 0xc85f34;
const optiqo = {
  name: 'egnatia-agias-sofias-tatti-s optiqo', at: [620, -138], seed: 31574, levels: 8, gf: G3, fh: F2, back: 1, first: 1, paint: 0xcdbfa9, slab: [0.24, 0xd9d2c4], flats: { rail: 'bars', iron: 0x8c877d, cloth: false },
  ring: [[-4.5, 21.7, 1], [6.9, 5, 1], [13.07, 9.17, 0], [3.4, 27.1, 0]], frames: { W: { wall: 0 }, S: { wall: 1 } }, storeys: { 0: [[20.22, 'flats']], 1: [[7.45, 'flats']] },
  plain: [['S', 0, 3.7, -0.8, G3, 0, ORANGE], ['S', 3.7, null, -0.8, G3, 0, 0x55534f], ['W', 0, 9, -0.8, G3, 0, 0x4d4b48], ['W', 9, null, -0.8, G3, 0, 0xa79b88]],
  panes: [['S', 3.95, 6.85, 0.1, 2.75, 0.05, BIG, SMALL, 2], ['W', 0.8, 3.6, 0.3, 2.7, 0.05, BIG, SMALL, 2], ['W', 4.4, 7.8, 0.3, 2.7, 0.05, BIG, SMALL, 2], ['W', 10, 13.4, 0.2, 2.7, 0.05, BIG, OFFICE, 2], ['W', 14.6, 18.4, 0.2, 2.7, 0.05, BIG, OFFICE, 2]],
  boxes: [['S', 0, 3.75, 3.35, 4.1, 0, 0.4, ORANGE], ['S', 0, 0.35, -0.8, 3.35, 0, 0.25, ORANGE], ['S', 3.4, 3.75, -0.8, 3.35, 0, 0.25, ORANGE], ['S', 6.95, 7.45, -0.8, 2.85, 0, 0.15, 0xb8b2a6], ['W', 0, 0.5, -0.8, 2.85, 0, 0.15, 0xb8b2a6], ['S', 3.75, 7.75, 2.85, 5, 0, 0.3, 0x383634], ['W', -0.3, 8.8, 2.85, 5, 0, 0.3, 0x383634]],
  boards: [['S', 0.35, 3.4, 0, 3.3, 0.06, 'open'], ['S', 0.3, 1.8, 3.45, 4, 0.42, 'solea', 0.5], ['S', 3.8, 7.7, 2.9, 4.95, 0.32, 'dots'], ['W', 0, 8.6, 2.9, 4.95, 0.32, 'dots'], ['S', 4.1, 5.15, 3.35, 3.95, 0.35, 'optiqo', 0.9], ['S', 5.2, 6.8, 1.2, 2.6, 0.09, 'rounds', 0.4]],
  pictures: {
    open: [230, 235, (g, w, h) => { ground(g, w, h, '#6d6660'), (g.fillStyle = '#5fa98a'), g.fillRect(0, 74, w, 30), (g.fillStyle = '#a7a49c'), g.fillRect(8, 92, w - 16, 100), [...'OPEN'].forEach((c, k) => { const x = 34 + k * 54; says(g, c, x, 146, 54, 'fat', 96, '#141416'), says(g, c, x, 146, 40, 'fat', 66, '#b9b6ae'); }), (g.fillStyle = '#19191b'), g.fillRect(0, 196, w, 39), (g.strokeStyle = '#d9d7d0'), (g.lineWidth = 3); for (let k = 0; k < 9; k++) g.beginPath(), g.moveTo(14 + k * 24, 226), g.lineTo(22 + k * 24, 204), g.lineTo(32 + k * 24, 224), g.stroke(); (g.fillStyle = 'rgba(0,0,0,.2)'); for (let y = 4; y < h; y += 8) g.fillRect(0, y, w, 2); }],
    solea: [160, 58, (g, w, h) => { ground(g, w, h, '#c85f34'), says(g, 'SOLEA', w / 2, h / 2, w * 0.92, 'comic', 46, '#f6e4d2'); }],
    dots: [150, 60, (g, w, h) => { ground(g, w, h, '#3a3836'), (g.fillStyle = '#1f1e1d'); for (let y = 4; y < 44; y += 7) for (let x = 4; x < w; x += 7) g.fillRect(x, y, 4, 4); }],
    optiqo: [120, 68, (g, w, h) => { ground(g, w, h, '#eeeeec'), says(g, 'optiqo', w / 2, h / 2, w * 0.76, 'round', 29, '#2a2a2c'); }],
    rounds: [120, 105, (g, w, h) => { ground(g, w, h, '#3c3f3e'), (g.fillStyle = '#d6d6cc'); for (const [x, y] of [[26, 26], [66, 28], [100, 44], [44, 66], [84, 78]]) g.beginPath(), g.arc(x, y, 18, 0, 7), g.fill(); }],
  },
  glows: [['S', 5.4, 1.4, 3, 2.3, 2.2, 1.9], ['W', 3, 1.4, 2.8, 2.3, 2.2, 1.9]],
};
export const PORTRAITS = { '23_26': { 6861: popular, 4409: handwich, 31574: optiqo } };
