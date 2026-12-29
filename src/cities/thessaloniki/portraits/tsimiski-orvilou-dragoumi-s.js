// The white palace under the red frieze on Τσιμισκή, west of the bank at Ίωνος Δραγούμη, measured on mapillary 2191768144946371 and 1088242697221880 (August 2026).
import { BIG, OFFICE, SMALL, ground } from './draw.js';

const up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat(), WHITE = 0xe9eaee, STONE = 0xf1f0ec, G = 5.1, F = 3.6, H = (k) => G + F * k;
const singles = (f, us, w = 0.85) => up(3, (k) => us.map((u) => [f, u, u + w, H(k) + 0.55, H(k) + 2.65, 0.05, BIG, OFFICE, 1, k + 1]));
/** Balconies on brackets, one over the other, before three narrow doors. */
const decks = (f, a, z) => ({
  panes: up(3, (k) => [0.24, 0.5, 0.76].map((t) => [f, a + (z - a) * t - 0.36, a + (z - a) * t + 0.36, H(k) + 0.1, H(k) + 2.65, 0.05, BIG, OFFICE, 1, k + 1])),
  boxes: up(3, (k) => [[f, a, z, H(k) - 0.15, H(k) + 0.05, 0, 1.15, STONE], ...(k ? [] : [[f, a + 0.35, a + 0.6, H(k) - 0.75, H(k) - 0.15, 0, 0.8, STONE], [f, z - 0.6, z - 0.35, H(k) - 0.75, H(k) - 0.15, 0, 0.8, STONE]])]),
  rails: up(3, (k) => [[f, a, z, H(k) + 0.05, 0.9, 1.12, 'ornate', 0xc9cacb]]),
});
const left = decks('N', 3.1, 7.9), right = decks('N', 19.4, 24.1), west = decks('W', 0.3, 5);
const piers = [[2.4, 3.4], [7.8, 8.8], [11.4, 12.3], [14.7, 15.6], [18.5, 19.5], [23, 24.1]], shops = [[3.5, 7.7, 4], [8.9, 11.3, 3], [12.4, 14.6, 3], [15.7, 18.4, 3], [19.6, 22.9, 4]];
const palace = {
  name: 'tsimiski-orvilou-dragoumi-s palace', at: [-227, -321], seed: 21866, levels: 4, gf: G, fh: F, back: 0, first: 9, paint: WHITE,
  ring: [[-12.9, 7.5, 1], [-6.9, -5.3, 1], [13, 8.3, 0], [8.3, 15.4, 2], [3, 12, 2], [0.9, 15.5, 0]], frames: { W: { wall: 0 }, N: { wall: 1 } }, storeys: { 0: [[14.14, 'blind']], 1: [[24.1, 'blind']] },
  plain: [['N', 0, null, -0.8, G, 0, WHITE], ['W', 0, null, -0.8, G, 0, WHITE]],
  panes: [
    ...left.panes, ...right.panes, ...west.panes, ...singles('N', [0.9, 9.05, 10.2, 12.4, 13.6, 15.75, 16.95]), ...singles('W', [6.4, 8.8, 11.3]),
    ...shops.flatMap(([a, z, n]) => [['N', a, z, 0.05, 2.75, 0.05, BIG, SMALL, n], ['N', a, z, 3.4, 4.5, 0.05, BIG, OFFICE, n]]), ['N', 0.8, 1.9, 0.05, 2.75, 0.05, BIG, OFFICE, 1], ['W', 1.2, 4.6, 0.05, 2.75, 0.05, BIG, SMALL, 4], ['W', 6.4, 9.6, 0.05, 2.75, 0.05, BIG, SMALL, 4], ['W', 10.8, 13.2, 0.05, 2.75, 0.05, BIG, SMALL, 3],
  ],
  boxes: [
    ...left.boxes, ...right.boxes, ...west.boxes, ...piers.map(([a, z]) => ['N', a, z, -0.8, H(2) + 2.7, 0, 0.22, STONE]), ['W', 0, 0.9, -0.8, H(2) + 2.7, 0, 0.22, STONE], ['W', 4.8, 5.6, -0.8, H(2) + 2.7, 0, 0.22, STONE],
    ...piers.map(([a, z]) => ['N', a - 0.06, z + 0.06, -0.8, 0.35, 0, 0.36, 0xc9a877]), ['N', 8.8, 18.5, H(1) - 0.12, H(1) + 0.12, 0, 0.18, 0xd2d5df], ['N', 8.8, 18.5, H(2) - 0.12, H(2) + 0.12, 0, 0.18, 0xd2d5df], ['N', 0, 24.1, 4.75, 5, 0, 0.26, STONE], ['W', 0, 14.14, 4.75, 5, 0, 0.26, STONE],
    ['N', 0, 24.1, H(3) - 0.9, H(3) - 0.15, 0, 0.12, 0xa8503f], ['W', 0, 14.14, H(3) - 0.9, H(3) - 0.15, 0, 0.12, 0xa8503f], ['N', 0, 24.1, H(3) - 0.15, H(3) + 0.05, 0, 0.2, 0xd2a94e], ['W', 0, 14.14, H(3) - 0.15, H(3) + 0.05, 0, 0.2, 0xd2a94e],
    ['N', -0.3, 25.1, H(3) + 0.05, H(3) + 0.35, 0, 1.2, 0xdfe0e4], ['W', -1.2, 14.14, H(3) + 0.05, H(3) + 0.35, 0, 1.2, 0xdfe0e4], ...[2.9, 8.3, 13.5, 19, 23.6].map((u) => ['N', u - 0.35, u + 0.35, H(3) - 1, H(3) + 0.05, 0.1, 0.75, STONE]),
    ['N', 3.4, 22.9, -0.1, 0.55, 0.04, 0.12, 0xc6cacc], ['N', 2.8, 24, 3.1, 3.25, 0.2, 1.2, 0x4f5558],
  ],
  rails: [...left.rails, ...right.rails, ...west.rails, ['N', 2.8, 24, 3.25, 0.3, 1.18, 'ornate', 0x43484a]],
  boards: [...piers.map(([a, z]) => ['N', a, z, 0.35, 4.7, 0.24, 'blocks', 0]), ['W', 0, 0.9, 0.35, 4.7, 0.24, 'blocks', 0]],
  pictures: { blocks: [64, 290, (g, w, h) => { ground(g, w, h, '#f1f0ec'), (g.fillStyle = '#b4b3b2'); for (let y = 0; y < h; y += 29) g.fillRect(0, y, w, 4); }] },
  glows: [['N', 5.6, 1.6, 3, 2.4, 2, 1.6], ['N', 13.5, 1.6, 3, 2.4, 2, 1.6], ['N', 21.2, 1.6, 3, 2.4, 2, 1.6]],
};
export const PORTRAITS = { '20_25': { 21866: palace } };
