// The offices over ZARA on Τσιμισκή, west of Καρόλου Ντηλ, measured on mapillary 1585760972961435, 1435699361832010 and 1730862251517408 (August 2026).
import { BIG, CLOTHES, OFFICE, ground, says } from './draw.js';

const up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat(), PALE = 0xe2e3e4, LIME = 0xddd8d0, G = 7, F = 3.6, H = (k) => G + F * k, L = 27.98, B = L / 6, E = 14.4;
const shops = [0, 1, 2, 3, 4, 5];
const offices = {
  name: 'tsimiski-aristotelous-ntil-n offices', at: [196, -42], seed: 10745, levels: 7, gf: G, fh: F, back: 0, first: 9, paint: PALE, worn: 0.15,
  ring: [[7.5, -26.6, 2], [12.3, -33, 2], [31.7, -17.9, 2], [22.3, -5.8, 2], [20.4, -3, 1], [11.6, 8.4, 1], [-10.8, -8.3, 2], [-1.3, -20.8, 2], [0.4, -19.5, 2], [6.5, -27.3, 2]], frames: { E: { wall: 4 }, S: { wall: 5 } }, storeys: { 4: [[E, 'blind']], 5: [[L, 'blind']] },
  plain: [['S', 0, null, -0.8, G, 0, LIME], ['E', 0, null, -0.8, G, 0, LIME]],
  panes: [
    ...shops.map((k) => ['S', k * B + 0.75, (k + 1) * B - 0.25, 0.15, 3.9, 0.05, BIG, CLOTHES, 2]), ['E', 0.7, 4.6, 0.15, 3.9, 0.05, BIG, CLOTHES, 2], ['E', 5.6, 9.4, 0.15, 3.9, 0.05, BIG, CLOTHES, 2],
    ...up(6, (k) => [...up(6, (b) => [['S', b * B + 0.35, (b + 1) * B - 0.05, H(k) + 1.15, H(k) + 3.15, 0.05, BIG, OFFICE, 2, k + 1]]), ['E', 0.4, 14, H(k) + 1.15, H(k) + 3.15, 0.05, BIG, OFFICE, 6, k + 1]]),
  ],
  boxes: [
    ...up(7, (b) => { const u = Math.min(L - 0.6, b * B); return [['S', u, u + 0.6, -0.8, 5.6, 0, 0.6, 0xe6e2da], ['S', b < 6 ? u + 0.02 : L - 0.32, b < 6 ? u + 0.32 : L, G, H(6), 0, 0.3, PALE]]; }), ['E', 0, 0.7, -0.8, 5.6, 0, 0.6, 0xe6e2da], ['E', 4.7, 5.5, -0.8, 5.6, 0, 0.6, 0xe6e2da],
    ['S', 0, L + 1.5, 6.3, 7.4, 0, 1.7, 0xd5d2cc], ['E', 0, E, 6.3, 7.4, 0, 1.5, 0xd5d2cc], ...up(5, (k) => [['S', 0, L, H(k + 1) + 0.95, H(k + 1) + 1.12, 0, 0.36, 0xc4c6c8]]), ['S', 0, L, H(6) - 0.3, H(6) + 0.7, 0, 0.45, PALE], ['E', 0, E, H(6) - 0.3, H(6) + 0.7, 0, 0.45, PALE],
  ],
  boards: [['S', 4 * B + 1.5, 5 * B - 1, 4.4, 5.2, 0.06, 'zara', 0.25], ['S', B + 1.5, 2 * B - 1, 4.4, 5.2, 0.06, 'zara', 0.25]],
  pictures: {
    zara: [210, 80, (g, w, h) => { ground(g, w, h, '#ccc6bd'), (g.letterSpacing = '-9px'), says(g, 'ZARA', w / 2, 42, w * 0.8, 'slab', 70, '#8f8a81', 400), (g.letterSpacing = '0px'); }],
  },
  street: [['clear', 'S', 7.9, 4.3, 1.5, 'tree']],
  glows: up(6, (k) => [['S', shops[k] * B + 2.5, 1.7, 3.4, 2.4, 2.1, 1.7]]),
};
export const PORTRAITS = { '21_26': { 10745: offices } };
