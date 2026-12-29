// The house of glass at Τσιμισκή and Ορβήλου, measured on mapillary 2509999169502299 and 2062805774595765 (August 2026), 5517834354943782 (2022), 826749631579896 (2018).
import { BIG, CAFE, OFFICE, SMALL, entrance, ground, says } from './draw.js';

const up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat(), STEEL = 0xa4b8bd, SEA = 0x8ea6a2, BEIGE = 0xe3d6c8, G = 7.4, F = 3.45, H = (k) => G + F * k;
const door = entrance('S', 3.9, 5.5, 2.9, { wood: 0x56677d, leaves: 1, glass: 0.05, light: 0.5, jamb: null });
/** Panes of glass between posts of steel, n side by side: a high one over a low one on each storey. */
const glass = (f, a, z, n, from, to) => ({
  panes: up(to - from, (k) => [[f, a, z, H(from + k) + 0.12, H(from + k + 1) - 0.12, 0.05, BIG, OFFICE, n, from + k + 1]]),
  boxes: [...up(n + 1, (k) => [[f, a + ((z - a) * k) / n - (k ? 0.09 : 0), a + ((z - a) * k) / n + (k < n ? 0.09 : 0), H(from), H(to), 0, 0.28, STEEL]])],
});
const parts = [glass('S', 0, 7.1, 4, 0, 4), glass('S', 13, 20.2, 4, 0, 4), glass('S', 7.1, 13, 3, 2, 4), glass('E', 0, 4, 3, 0, 4)];
const wood = (g, w, h) => { ground(g, w, h, '#6e3a20'), (g.fillStyle = 'rgba(60,26,10,.28)'); for (let y = 0; y < h; y += 11) g.fillRect(0, y, w, 2); };
const tower = {
  name: 'tsimiski-dodekanisou-orvilou-n glass', at: [-299, -405], seed: 18023, levels: 6, gf: G, fh: F, back: 1, first: 9, paint: BEIGE,
  ring: [[-8.3, -5.5, 0], [-1.3, -14.2, 0], [-7, -18.7, 2], [-1.8, -25.1, 2], [18.3, -9.1, 1], [8.1, 6.3, 1]], frames: { E: { wall: 4 }, S: { wall: 5 } }, storeys: { 4: [[18.49, 'blind']], 5: [[20.24, 'blind']] },
  plain: [['S', 0, 7.1, -0.8, G, 0, 0x6d7173], ['S', 7.1, null, -0.8, G, 0, 0x4b5152], ['E', 0, null, -0.8, G, 0, BEIGE]],
  panes: [
    ...parts.flatMap((p) => p.panes), ...door.panes, ['S', 0.3, 1.7, 0.4, 2.7, 0.05, BIG, SMALL, 1], ['S', 0.4, 6.8, 4.4, 6.6, 0.05, BIG, OFFICE, 4, 1], ['S', 5.75, 6.95, 0.1, 2.85, 0.05, BIG, CAFE, 1], ['S', 8, 11.9, 0.1, 3.5, 0.05, BIG, CAFE, 3], ['S', 13.2, 19.3, 0.1, 3.5, 0.05, BIG, CAFE, 4],
    ['S', 8, 12.1, H(0) + 0.3, H(2) - 0.8, 0.05, BIG, OFFICE, 4, 1], ['E', 0.9, 3.1, 0.1, 3.5, 0.05, BIG, CAFE, 2], ['E', 11.5, 13.6, 0.1, 3.2, 0.05, BIG, SMALL, 1], ['E', 15, 17.6, 0.1, 3.2, 0.05, BIG, SMALL, 2],
    ...up(4, (k) => [5.3, 8.2, 11.6, 14.8].map((u) => ['E', u, u + 1.2, H(k) + 0.5, H(k) + 2.7, 0.05, BIG, OFFICE, 1, k + 1])),
  ],
  boxes: [
    ...parts.flatMap((p) => p.boxes), ...up(4, (k) => [['S', 0, 20.2, H(k) - 0.14, H(k) + 0.14, 0, 0.24, STEEL], ['E', 0, 4, H(k) - 0.14, H(k) + 0.14, 0, 0.24, STEEL]]), ...door.boxes, ['S', 7.1, 8, -0.8, H(2) - 0.1, 0, 0.5, SEA], ['S', 12.1, 13, -0.8, H(2) - 0.1, 0, 0.5, SEA], ['S', 8, 12.1, H(2) - 0.8, H(2) - 0.1, 0, 0.5, SEA], ['S', 8, 12.1, 4.5, 7.2, 0, 0.3, 0xa7a49f], ['S', 8, 12.1, 10.7, 10.85, 0.05, 0.12, STEEL],
    ['S', 13, 20.24, 4.2, G, 0, 0.2, 0xd9cfc8], ['E', 0, 4, 4.2, G, 0, 0.2, 0xe6ded2], ['S', 19.4, 20.24, -0.8, 4.2, 0, 0.3, 0xece5d8], ['E', 0, 0.9, -0.8, 4.2, 0, 0.3, 0xece5d8], ['S', 13, 13.6, -0.8, 4.2, 0, 0.3, 0xd8cfbf],
    ...[1.2, 2.6].flatMap((y) => [['S', 19.38, 20.24, y, y + 0.12, 0.3, 0.34, 0xa05a35], ['E', -0.32, 0.92, y, y + 0.12, 0.3, 0.34, 0xa05a35]]), ['E', 3.1, 4.1, -0.8, 4.2, 0, 0.25, 0x9a6c4e],
    ['S', 0, 20.24, H(4) - 0.1, H(4) + 0.45, 0, 1.2, 0xc9c5bb], ['E', -1.2, 18.49, H(4) - 0.1, H(4) + 0.45, 0, 1.2, 0xc9c5bb], ['E', 5.6, 18.49, 7.5, 7.85, 0, 1.5, 0xc2b7a8], ['E', 4.4, 17, 7.9, 8.45, 0.5, 1.05, 0x9c8a77],
  ],
  cloths: [['S', 7.3, 12.7, 4.4, 1.9, 0.9, 0x1b1a19], ['S', 13, 19.7, 4.15, 1.5, 0.7, 0x1f4a3a], ['E', 0.8, 4.2, 4.1, 0.9, 0.5, 0xd8d2c6], ['E', 11, 18, 3.9, 1.3, 0.8, 0x51453a]],
  rails: [['S', 13.2, 19.2, 0.1, 1.2, 2.35, 'glass', 0xb9d3c8]],
  boards: [
    ['S', 8.4, 11.6, 3.65, 4.3, 0, 'bougatsa', 0.6, 'cloth'], ['S', 5.7, 7, 2.95, 3.9, 0.1, 'red', 0.8], ['S', 13.7, 18.9, 4.55, 7, 0.24, 'wood', 0.3], ['E', 1, 3.8, 4.55, 7, 0.24, 'wood2', 0.3],
    ['S', 14.9, 18.3, H(0) + 0.3, H(0) + 1, 0.07, 'voria', 0], ['S', 2.2, 3.1, 1, 2.4, 0.05, 'notes', 0], ['E', 5.2, 7.2, 0, 2.8, 0.05, 'shut', 0], ['E', 8.4, 10.6, 0, 2.8, 0.05, 'shut', 0],
  ],
  pictures: {
    bougatsa: [300, 66, (g, w, h) => { ground(g, w, h, '#1b1a19'), says(g, 'ΜΠΟΥΓΑΤΣΑ', w / 2, 20, w * 0.8, 'fat', 30, '#f2efe8'), says(g, 'το Πρώτον', w / 2, 50, w * 0.6, 'brush', 25, '#f2efe8'); }],
    red: [130, 95, (g, w, h) => { ground(g, w, h, '#b3222c'), says(g, 'το Πρώτον', w / 2, 44, w * 0.88, 'brush', 34, '#f5e9e2'), (g.fillStyle = '#f0c9c4'), g.fillRect(22, 72, 86, 5); }],
    // what is written on the wood cannot be read for certain: letters of iron, as many as there are
    wood: [360, 170, (g, w, h) => { wood(g, w, h), (g.fillStyle = '#26201d'); for (const [y, n] of [[26, 5], [66, 7]]) for (let k = 0; k < n; k++) g.fillRect(100 + k * 23, y, 17, 28), g.clearRect(0, 0, 0, 0); (g.strokeStyle = '#26201d'), (g.lineWidth = 5), g.beginPath(), g.moveTo(80, 135); for (let x = 80; x < 290; x += 14) g.quadraticCurveTo(x + 4, 112 + (x % 3) * 9, x + 14, 136); g.stroke(); }],
    wood2: [170, 150, (g, w, h) => { wood(g, w, h), (g.fillStyle = '#26201d'); for (const [y, n] of [[24, 5], [58, 6]]) for (let k = 0; k < n; k++) g.fillRect(28 + k * 18, y, 13, 23); (g.strokeStyle = '#26201d'), (g.lineWidth = 4), g.beginPath(), g.moveTo(20, 118); for (let x = 20; x < 146; x += 11) g.quadraticCurveTo(x + 3, 98 + (x % 3) * 8, x + 11, 119); g.stroke(); }],
    voria: [260, 54, (g, w, h) => { ground(g, w, h, '#5d7f9b'), says(g, 'VORIA', w * 0.4, 29, w * 0.68, 'fat', 48, '#1d2c44'), says(g, 'GR', w * 0.86, 17, 40, 'plain', 20, '#1d2c44'); }],
    notes: [60, 90, (g, w, h) => { ground(g, w, h, '#54575a'), (g.fillStyle = '#c9c9c4'), g.fillRect(6, 34, 48, 14), g.fillRect(6, 54, 22, 14), g.fillRect(32, 54, 22, 14), (g.fillStyle = '#8f9294'); for (let y = 8; y < 28; y += 6) g.fillRect(8, y, 44, 2); }],
    shut: [130, 150, (g, w, h) => { ground(g, w, h, '#a8b1ad'), (g.fillStyle = '#7f8985'); for (let y = 0; y < h; y += 8) g.fillRect(0, y, w, 2); (g.strokeStyle = '#3fa99a'), (g.lineWidth = 8); for (let k = 0; k < 4; k++) g.beginPath(), g.ellipse(26 + k * 27, 92, 14, 34, 0.2, 0, 5), g.stroke(); }],
  },
  glows: [['S', 10, 1.6, 4, 2.4, 2, 1.5], ['S', 16.3, 1.6, 4, 2.4, 2, 1.5]],
};
export const PORTRAITS = { '19_25': { 18023: tower } };
