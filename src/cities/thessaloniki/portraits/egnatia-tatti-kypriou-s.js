// Εγνατία between Τάττη and Χαραλάμπους Κυπρίου, south side, measured on panoramas of 11 August and 4 May 2026 (mapillary 2745634942490049, 2282710275864222, 2013063169245263, 1079019788110510, 1086927327104839, 1395896899243358, 1047893824865823).
import { BIG, CAFE, OFFICE, PHARMACY, SMALL, entrance, ground, says } from './draw.js';

/** The door of a house, lighter than `entrance`: jambs, lintel and one post before glass. */
const way = (f, a, z, h, wood, jamb = wood) => ({ panes: [[f, a, z, 0, h, 0.03, BIG, 0, 2]], boxes: [[f, a - 0.15, a + 0.05, -0.4, h + 0.15, 0, 0.25, jamb], [f, z - 0.05, z + 0.15, -0.4, h + 0.15, 0, 0.25, jamb], [f, a + 0.05, z - 0.05, h - 0.55, h - 0.4, 0.03, 0.14, wood], [f, (a + z) / 2 - 0.06, (a + z) / 2 + 0.06, 0, h - 0.5, 0.03, 0.14, wood]] });
/** A roller shutter, with scribbles nobody can read. */
const slats = (w, h, back, ink, seed = 1) => [w, h, (g) => { ground(g, w, h, back), (g.fillStyle = 'rgba(0,0,0,.22)'); for (let y = 4; y < h; y += 7) g.fillRect(0, y, w, 2); (g.strokeStyle = ink), (g.lineWidth = 5), (g.lineJoin = 'round'); for (let k = 0; k < 5; k++) { const x = w * (0.1 + 0.17 * k), q = (n) => Math.sin(seed * 3.7 + k * 5.1 + n * 2.3), y = (n) => h * (0.62 + 0.17 * q(n)); g.beginPath(), g.moveTo(x, y(1)), g.bezierCurveTo(x + w * 0.05, y(2) - h * 0.12, x + w * 0.2, y(3), x + w * 0.08, y(4) + h * 0.08), g.lineTo(x + w * (0.12 + 0.04 * q(5)), y(6)), g.lineTo(x + w * 0.17, y(7) + h * 0.05), g.stroke(); } }];
/** A sign of which only the colours are certain. */
const strokes = (w, h, back, ink) => [w, h, (g) => { ground(g, w, h, back), (g.fillStyle = ink); for (let k = 0; k < 3; k++) g.fillRect(w * (0.12 + 0.05 * k), h * (0.25 + 0.2 * k), w * (0.72 - 0.13 * k), h * 0.09); }];

// ---- cream, with iron balconies. Its party wall towards Τάττη stands 2.2 m further west than on the map, as its canopy does on the panoramas
const G1 = 4.4, F1 = 3, CREAM = 0xddd2b4, hall = way('S', 8.7, 10, 2.4, 0x80573c, 0xc9a994);
const pharmacy = {
  name: 'egnatia-tatti-kypriou-s pharmacy', at: [650, -117], seed: 31573, levels: 8, gf: G1, fh: F1, back: 1, first: 1, paint: 0xd9ceb2, slab: [0.24, 0xcdc4b0], flats: { rail: 'ornate', iron: 0x6b665e, cloth: false },
  ring: [[-25.3, 4.4, 0], [-16.93, -11.83, 1], [-1.3, -1.2, 0], [-6.9, 7.3, 2], [-11.7, 14, 2]], frames: { S: { wall: 1 } }, storeys: { 1: [[0.5, 'blind'], [8.6, 'flats'], [10, 'blind'], [18.4, 'flats'], [18.9, 'blind']] },
  plain: [['S', 0, null, -0.8, G1, 0, CREAM]],
  panes: [...hall.panes, ['S', 0.8, 2.75, 0.1, 2.9, 0.05, BIG, PHARMACY, 2], ['S', 3.5, 5.1, 0.1, 2.9, 0.05, BIG, PHARMACY, 1], ['S', 5.95, 7.9, 0, 2.85, 0.05, BIG, SMALL, 2], ['S', 11.2, 12.8, 0, 2.5, 0.05, BIG, OFFICE, 2], ['S', 16.2, 18.5, 0.1, 2.9, 0.05, BIG, SMALL, 2]],
  boxes: [...hall.boxes, ['S', 0, 18.9, 3.95, 4.25, 0, 1.6, 0xb9b3a4], ['S', 0, 5.65, 3, 3.85, 0, 0.45, 0x232326], ['S', 0.25, 0.65, -0.8, 3, 0, 0.35, 0xe2c22c], ['S', 2.8, 3.45, -0.8, 3, 0, 0.2, 0xe6e3dc], ['S', 5.25, 5.65, -0.8, 1.7, 0, 0.35, 0xe2c22c], ['S', 5.25, 5.65, 1.7, 3, 0, 0.35, 0x4faa38], ['S', 8.15, 8.4, -0.8, 3.9, 0, 0.15, 0xc9bfa2], ['S', 10.7, 10.95, -0.8, 3.9, 0, 0.15, 0xc9bfa2], ['S', 15.7, 16.1, -0.8, 3.9, 0, 0.2, 0xd6ccb4], ['S', 18.55, 18.9, -0.8, 3.9, 0, 0.2, 0xd6ccb4], ['S', 16.1, 18.55, 3, 3.55, 0, 0.4, 0x2a2828], ['S', 16.7, 17.5, 3.35, 3.8, 0.4, 0.95, 0xd8a92a]],
  boards: [['S', 0.1, 3.35, 3.05, 3.8, 0.47, 'farmakeio', 0.9], ['S', 3.4, 5.6, 3.05, 3.8, 0.47, 'green', 0.9], ['S', 3.6, 5, 2.6, 2.88, 0.09, 'led', 1], ['S', 11, 13, 2.65, 3.65, 0.12, 'wine', 0.3], ['S', 13.1, 15.65, 0, 3.8, 0.06, 'shut'], ['S', 10.05, 10.6, 1, 2, 0.06, 'plates'], ['S', 2.85, 3.4, 1.3, 2.3, 0.22, 'sun', 0.2]],
  pictures: {
    farmakeio: [310, 72, (g, w, h) => { ground(g, w, h, '#232326'), says(g, 'ΦΑΡΜΑΚΕΙΟ', w * 0.52, h / 2, w * 0.88, 'fat', 42, '#f1f1ee'); }],
    green: [210, 72, (g, w, h) => { ground(g, w, h, '#232326'), (g.fillStyle = '#5fc93a'), g.fillRect(6, 30, 48, 12), g.fillRect(24, 12, 12, 48), g.beginPath(), g.moveTo(74, 8), g.lineTo(w, 8), g.lineTo(w, 64), g.lineTo(60, 64), g.fill(), (g.fillStyle = '#d5f0c6'), g.fillRect(90, 32, 90, 4); }],
    led: [140, 28, (g, w, h) => { ground(g, w, h, '#101412'), says(g, 'ΦΑΡΜΑΚΕΙΟ', w / 2, h / 2, w * 0.9, 'plain', 21, '#3df07a'); }],
    wine: [190, 95, (g, w, h) => { ground(g, w, h, '#6a2437'), (g.fillStyle = '#dcd8d2'), g.beginPath(), g.moveTo(0, 0), g.lineTo(44, h), g.lineTo(0, h), g.fill(), (g.fillStyle = '#c98a4a'), g.fillRect(142, 6, 44, 83), (g.fillStyle = '#4b88b0'), g.fillRect(142, 6, 44, 26); }],
    shut: slats(180, 260, '#5a4038', '#a9a49a', 6),
    plates: [56, 100, (g, w, h) => { ground(g, w, h, '#c9a994'); for (let k = 0; k < 4; k++) (g.fillStyle = k % 2 ? '#e9e6de' : '#a98a4a'), g.fillRect(6, 4 + k * 24, 44, 18); }],
    sun: [56, 100, (g, w, h) => { ground(g, w, h, '#e6e3dc'), (g.fillStyle = '#e6c22c'), g.beginPath(), g.arc(28, 34, 13, 0, 7), g.fill(), (g.fillStyle = '#7b7f82'), g.fillRect(10, 60, 36, 4), g.fillRect(14, 69, 28, 4); }],
  },
  glows: [['S', 1.9, 1.5, 3, 2, 2.4, 1.9], ['S', 4.4, 1.5, 3, 1.6, 2.6, 1.6], ['S', 7, 1.4, 2.6, 2.3, 2.2, 2], ['S', 17.3, 1.4, 2.6, 2.3, 2, 1.6]],
};
// ---- the white corner with the yellow dots
const G2 = 4.5, SUN = 0xe6be24, door = way('S', 9.6, 11.9, 3, 0x70503a, 0x9c968a);
const dots = {
  name: 'egnatia-tatti-kypriou-s dots', at: [650, -117], seed: 31575, levels: 8, gf: G2, fh: F1, back: 1, first: 1, paint: 0xddd9cf, slab: [0.26, 0xd5d0c4], flats: { rail: 'bars', iron: 0x9b9992, cloth: false },
  ring: [[-1.3, -1.2, 1], [17.1, 11.2, 1], [11.4, 19.1, 0], [-6.9, 7.3, 0]], frames: { S: { wall: 0 }, E: { wall: 1 } }, storeys: { 0: [[9, 'flats'], [10.6, 'blind'], [22.2, 'flats']], 1: [[9.74, 'flats']] },
  plain: [['S', 0, 9.3, -0.8, G2, 0, 0xeeebe2], ['S', 9.3, null, -0.8, G2, 0, 0xa39d92], ['E', 0, null, -0.8, G2, 0, 0xeeebe2]],
  panes: [...door.panes, ['S', 1.1, 4.8, 0.7, 2.6, 0.09, BIG, CAFE, 3], ['S', 5.6, 8.7, 0, 2.6, 0.09, BIG, CAFE, 2], ['E', 4.6, 8.6, 0.4, 2.6, 0.09, BIG, CAFE, 3], ['S', 14.1, 16, 0.1, 2.85, 0.05, BIG, CAFE, 2], ['S', 16.9, 19.2, 0.1, 2.85, 0.05, BIG, CAFE, 2], ['S', 19.6, 21.8, 0.1, 2.85, 0.05, BIG, CAFE, 2]],
  boxes: [...door.boxes, ['S', -0.1, 9.7, 4, 4.3, 0, 1.7, SUN], ['E', 0, 11.44, 4, 4.3, 0, 1.7, SUN], ['S', 9.3, 9.55, -0.8, 4.3, 0, 0.2, 0xb8b2a6], ['S', 11.95, 14, 3.15, 3.35, 0, 0.6, 0x8f897e], ['S', 13.65, 14, -0.8, 3.15, 0, 0.15, 0x8b8074], ['S', 16.1, 16.8, -0.8, 3.15, 0, 0.15, 0x8b8074], ['S', 14, 22.2, 2.95, 3.6, 0, 0.25, 0x35322f], ['S', 21.85, 22.2, -0.8, 2.95, 0, 0.15, 0x8b8074]],
  boards: [['S', 0.03, 9.25, 0, 3.95, 0.06, 'spots'], ['E', 0.05, 9.7, 0, 3.95, 0.06, 'spots'], ['S', 6.6, 8.1, 2.75, 3.75, 0.1, 'kool', 0.6], ['S', 12.3, 13.4, 0, 2.3, 0.06, 'tagged'], ['S', 14.6, 21.4, 3, 3.55, 0.27, 'dark', 0.2]],
  pictures: {
    spots: [370, 158, (g, w, h) => { ground(g, w, h, '#efece4'), (g.fillStyle = '#e8be22'); for (const [x, y] of [[12, 62], [118, 40], [205, 14], [214, 122], [300, 64], [362, 20], [360, 120], [30, 8], [40, 142]]) g.beginPath(), g.arc(x, y, 17, 0, 7), g.fill(); }],
    kool: [150, 100, (g, w, h) => { ground(g, w, h, '#efece4'), (g.fillStyle = '#e8be22'), g.beginPath(), g.arc(98, 54, 42, 0, 7), g.fill(), says(g, 'MON', 48, 20, 74, 'fat', 34, '#2a2724'), says(g, 'KOOL', 66, 50, 94, 'fat', 34, '#2a2724'), says(g, 'OOR', 92, 80, 74, 'fat', 34, '#2a2724'); }],
    tagged: slats(90, 180, '#9a958c', '#4b4038', 4),
    dark: strokes(300, 26, '#35322f', '#8d857a'),
  },
  glows: [['S', 3, 1.5, 3.2, 2.6, 2.3, 1.4], ['S', 7.2, 1.5, 3.2, 2.6, 2.3, 1.4], ['S', 15, 1.4, 2.8, 2.4, 1.7, 1.1], ['S', 19.4, 1.4, 3.4, 2.4, 1.9, 1.4]],
};
export const PORTRAITS = { '23_26': { 31573: pharmacy, 31575: dots } };
