// Εγνατία between Αριστοτέλους and Μπακατσέλου, north side, measured on panoramas of Tuesday 11 August 2026 (mapillary 1017797494638913, 1978074219667553, 1584665103000383).
import { BIG, OFFICE, SMALL, entrance, ground, says } from './draw.js';

const up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();
/** The door of a house, lighter than `entrance`: jambs, lintel and one post before glass. */
const way = (f, a, z, h, wood, jamb = wood) => ({ panes: [[f, a, z, 0, h, 0.03, BIG, 0, 2]], boxes: [[f, a - 0.15, a + 0.05, -0.4, h + 0.15, 0, 0.25, jamb], [f, z - 0.05, z + 0.15, -0.4, h + 0.15, 0, 0.25, jamb], [f, a + 0.05, z - 0.05, h - 0.55, h - 0.4, 0.03, 0.14, wood], [f, (a + z) / 2 - 0.06, (a + z) / 2 + 0.06, 0, h - 0.5, 0.03, 0.14, wood]] });
/** A roller shutter, with scribbles nobody can read. */
const slats = (w, h, back, ink, seed = 1) => [w, h, (g) => { ground(g, w, h, back), (g.fillStyle = 'rgba(0,0,0,.22)'); for (let y = 4; y < h; y += 7) g.fillRect(0, y, w, 2); (g.strokeStyle = ink), (g.lineWidth = 5), (g.lineJoin = 'round'); for (let k = 0; k < 5; k++) { const x = w * (0.1 + 0.17 * k), q = (n) => Math.sin(seed * 3.7 + k * 5.1 + n * 2.3), y = (n) => h * (0.62 + 0.17 * q(n)); g.beginPath(), g.moveTo(x, y(1)), g.bezierCurveTo(x + w * 0.05, y(2) - h * 0.12, x + w * 0.2, y(3), x + w * 0.08, y(4) + h * 0.08), g.lineTo(x + w * (0.12 + 0.04 * q(5)), y(6)), g.lineTo(x + w * 0.17, y(7) + h * 0.05), g.stroke(); } }];

const GF = 4.7, STONE = 0xdcd7cb, hall = way('S', 8.05, 9.5, 2.6, 0x6d6a64, 0xe6e2d8);
const soutsos = {
  name: 'egnatia-aristotelous-bakatselou-n soutsos', at: [436, -296], seed: 2937, levels: 8, gf: GF, fh: 3, back: 1, first: 1, paint: 0xd3d0c8, slab: [0.22, 0xd8d3c6], worn: 0.3, flats: { rail: 'bars', iron: 0xb4b9b8, cloth: false },
  ring: [[5.7, -18.1, 2], [8.6, -16.5, 0], [18, -9.8, 1], [7.9, 4.5, 1], [-4.2, -3.9, 0]], frames: { S: { wall: 3 }, E: { wall: 2 } },
  storeys: { 3: [[0.8, 'blind'], [6.6, 'flats'], [8.4, 'blind'], [14.73, 'flats']], 2: [[1.2, 'blind'], [6, 'flats'], [11, 'blind'], [17.51, 'flats']] },
  plain: [['S', 0, null, -0.8, GF, 0, STONE], ['E', 0, null, -0.8, GF, 0, STONE]],
  panes: [
    ...hall.panes, ['S', 1.7, 4.2, 0.2, 2.9, 0.05, BIG, SMALL, 2], ['S', 4.75, 7.5, 0, 2.95, 0.05, BIG, SMALL, 2], ['S', 9.75, 10.65, 0.3, 2.85, 0.05, BIG, SMALL, 1], ['S', 10.95, 13.7, 0.1, 2.85, 0.05, BIG, SMALL, 2],
    ['E', 0.6, 3.4, 0.3, 2.85, 0.05, BIG, SMALL, 2], ['E', 4.2, 7.6, 0.3, 2.85, 0.05, BIG, SMALL, 2], ...up(6, (k) => [['E', 7.6, 9.4, GF + 3 * k + 0.9, GF + 3 * k + 2.3, 0.05, BIG, OFFICE, 2, k + 1]]),
  ],
  boxes: [...hall.boxes, ['S', 0, 14.73, GF - 0.32, GF - 0.05, 0, 1.5, 0xe2ddd0], ['E', 0, 17.51, GF - 0.32, GF - 0.05, 0, 0.9, 0xe2ddd0], ['S', 4.2, 4.65, -0.8, 3, 0, 0.14, 0xf0eee8], ['S', 10.65, 10.95, -0.8, 2.9, 0, 0.12, 0xc9c0ae], ['S', 11, 11.9, 0, 2.05, 0.05, 0.12, 0x596066]],
  cloths: [['S', 0.9, 4.2, 3.05, 0.9, 0.35, 0x181716]],
  boards: [['S', 0.9, 4.25, 3.1, 4.2, 0.12, 'soutsos', 0.35], ['S', 4.3, 7.55, 3.1, 4.2, 0.12, 'pure', 0.7], ['S', 7.6, 9.55, 2.85, 4.2, 0.06, 'brown'], ['S', 9.6, 14.45, 2.95, 3.95, 0.14, 'kyrgias', 0.4], ['E', 0.3, 3.8, 2.95, 3.95, 0.14, 'kyrgias', 0.4], ['S', 6.05, 7.4, 2.05, 2.75, 0.09, 'neon', 1], ['E', 8.2, 10.8, 0, 2.9, 0.06, 'shut'], ['E', 11.6, 14.2, 0, 2.9, 0.06, 'shut']],
  pictures: {
    soutsos: [330, 108, (g, w, h) => { ground(g, w, h, '#efede7'), says(g, 'SOUTSOS', w / 2, 42, w * 0.7, 'fat', 48, '#1c1c1e'), says(g, 'ART   GALLERY', w / 2, 84, w * 0.68, 'plain', 21, '#3a3a3c', 500), (g.fillStyle = '#c8553a'), g.beginPath(), g.arc(w * 0.44, 84, 5, 0, 7), g.fill(); }],
    pure: [320, 108, (g, w, h) => { ground(g, w, h, '#55575a'), says(g, 'PURE', w * 0.34, 50, w * 0.56, 'fat', 56, '#f1f1ef'), says(g, 'vape', w * 0.8, 52, w * 0.32, 'thin', 52, '#4fb3b0', 400), says(g, 'ΗΛΕΚΤΡΟΝΙΚΟ ΤΣΙΓΑΡΟ', w * 0.36, 92, w * 0.6, 'plain', 15, '#e4e4e2'), (g.fillStyle = '#4fb3b0'), g.beginPath(), g.ellipse(w * 0.27, 16, 7, 15, 0.3, 0, 7), g.fill(); }],
    brown: [120, 80, (g, w, h) => { ground(g, w, h, '#93897d'), (g.fillStyle = '#867c71'); for (let k = 0; k < 90; k++) g.fillRect((k * 37) % w, (k * 53) % h, 3, 3); }],
    kyrgias: [440, 92, (g, w, h) => { ground(g, w, h, '#ddd8cd'), says(g, 'κυργιας', w / 2, 32, w * 0.7, 'slab', 52, '#6e3a2c'), says(g, 'κυνηγι  ψαρεμα  σπορ', w / 2, 74, w * 0.86, 'slab', 25, '#4a403a'); }],
    neon: [130, 68, (g, w, h) => { ground(g, w, h, '#15161c'), (g.strokeStyle = '#4c58e8'), (g.lineWidth = 3), g.beginPath(), g.ellipse(w / 2, 28, 52, 24, 0, 0, 7), g.stroke(), says(g, 'VAPE', w / 2, 19, 60, 'plain', 14, '#7f8bff'), says(g, 'SHOP', w / 2, 35, 74, 'plain', 21, '#ff6a3c'), g.strokeRect(34, 56, 62, 9); }],
    shut: slats(180, 190, '#8c8e8d', '#4a4d52', 2),
  },
  glows: [['S', 3, 1.4, 3, 2.2, 2.1, 1.8], ['S', 6.1, 1.4, 3, 2, 2.3, 2.3], ['S', 12.2, 1.4, 3, 2.1, 2, 1.8]],
};
export const PORTRAITS = { '22_25': { 2937: soutsos } };
