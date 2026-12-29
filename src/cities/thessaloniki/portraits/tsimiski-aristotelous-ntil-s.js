// Τσιμισκή between Αριστοτέλους and Καρόλου Ντηλ, south side, measured on mapillary 2081365259135157, 1585760972961435 and 1435699361832010 (August 2026).
import { BIG, CLOTHES, OFFICE, SMALL, ground, says } from './draw.js';

const up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat(), WHITE = 0xe8e8e8;
// ---- shelves of white concrete on posts, over OVS
const G1 = 4.4, F1 = 2.75, A = (k) => G1 + F1 * k, L1 = 13.53;
const shelves = {
  name: 'tsimiski-aristotelous-ntil-s shelves', at: [142, -51], seed: 10475, levels: 8, gf: G1, fh: F1, back: 0, first: 9, paint: 0xd9d8d4,
  ring: [[-3.4, -4.6, 1], [7.1, 4, 0], [-10, 24.7, 2], [-15.2, 20.4, 2], [-13.9, 18.8, 2], [-16.5, 16.7, 2], [-17.2, 14.5, 2], [-12.5, 8.8, 2], [-13.7, 7.8, 0]], frames: { N: { wall: 0 } }, storeys: { 0: [[13.57, 'blind']] },
  plain: [['N', 0, null, -0.8, G1, 0, 0xe2e0da]],
  panes: [['N', 0.45, 4.3, 0.2, 2.75, 0.05, BIG, CLOTHES, 2], ['N', 4.5, 6.3, 0.05, 2.75, 0.05, BIG, CLOTHES, 2], ['N', 6.5, 10.3, 0.2, 2.75, 0.05, BIG, CLOTHES, 2], ['N', 11.3, 13.3, 0.1, 2.7, 0.05, BIG, SMALL, 1], ...up(7, (k) => [['N', 0.4, 13.1, A(k) + 0.1, A(k) + 2.35, 0.05, BIG, OFFICE, 7, k + 1]])],
  boxes: [
    ['N', 10.4, 11.2, -0.8, 3.9, 0, 0.3, WHITE], ['N', 0, 0.35, -0.8, 3.9, 0, 0.3, 0xb7b6b2], ...[4.3, 6.3].map((u) => ['N', u, u + 0.2, 0, 2.8, 0, 0.18, 0x8a8d90]), ['N', 11.4, 13.3, 2.85, 3.5, 0, 0.35, 0xdadcdc],
    ...up(8, (k) => [['N', 0, L1, A(k) - 0.35, A(k) + 0.08, 0, 1.7, WHITE]]), ...[1.6, 7.2, 12.7].map((u) => ['N', u, u + 0.35, A(0), A(7), 1.25, 1.55, WHITE]),
  ],
  rails: up(7, (k) => [['N', 0, L1, A(k) + 0.45, 0.45, 1.62, 'bars', 0xdfe0e0]]),
  boards: [['N', 4.7, 7.5, 3, 3.95, 0.1, 'ovs', 0.8]], street: [['clear', 'N', 8.2, 6, 1.5, 'tree']],
  pictures: { ovs: [230, 80, (g, w, h) => { ground(g, w, h, '#26282c'), says(g, 'OVS', w / 2, 43, w * 0.7, 'plain', 66, '#d9a54a', 400); }] },
  glows: [['N', 3, 1.6, 3.4, 2.4, 2.1, 1.7], ['N', 8.5, 1.6, 3.4, 2.4, 2.1, 1.7]],
};
// ---- the old house behind its scaffold
const G2 = 5, F2 = 3.8, C = (k) => G2 + F2 * k;
const wrapped = {
  name: 'tsimiski-aristotelous-ntil-s wrapped', at: [154, -42], seed: 10476, levels: 5, gf: G2, fh: F2, back: 0, first: 9, paint: 0xddd2b4, worn: 0.3,
  ring: [[-4.9, -5, 1], [5.7, 3, 0], [-12.8, 24.7, 2], [-20.6, 18, 2], [-13.5, 9.7, 2], [-15.6, 7.9, 0]], frames: { N: { wall: 0 } }, storeys: { 0: [[13.28, 'blind']] },
  plain: [['N', 0, null, -0.8, G2, 0, 0xcfcac0]],
  panes: [['N', 0.8, 4.3, 0.1, 3, 0.05, BIG, SMALL, 2], ['N', 5.3, 8.4, 0.1, 3, 0.05, BIG, SMALL, 2], ['N', 9.4, 12.5, 0.1, 3, 0.05, BIG, SMALL, 2]],
  boxes: [
    ...[0, 4.4, 8.5, 12.6].map((u) => ['N', u, u + 0.65, -0.8, 4, 0, 0.3, 0xe6e4de]), ['N', 0, 13.28, 5.4, C(4) + 0.5, 0, 1.3, 0xcfc4b0],
    ...[0.1, 4.4, 8.8, 13.1].map((u) => ['N', u, u + 0.07, -0.3, 4.6, 1.75, 1.82, 0xb9bfc4]), ...[2.1, 3.3].map((y) => ['N', 0.1, 13.15, y, y + 0.06, 1.76, 1.81, 0xb9bfc4]), ['N', 0, 13.28, 4.4, 5.4, 1.2, 1.9, 0xe3dfd8],
  ],
  rails: [['N', 0.1, 13.15, 0.9, 1.1, 1.78, 'bars', 0xb9bfc4]],
  boards: [['N', 0, 13.28, 5.4, C(4) + 0.5, 1.33, 'cloth', 0]],
  pictures: {
    // the cloth before the scaffold is so thick that the house shows through only as a shadow
    cloth: [270, 300, (g, w, h) => {
      ground(g, w, h, '#cfc4b0'), (g.fillStyle = 'rgba(120,104,80,.2)'); for (let k = 0; k < 4; k++) for (const x of [26, 92, 152, 222]) g.fillRect(x, 26 + k * 74, 23, 42), g.fillRect(x - 8, 70 + k * 74, 39, 5);
      for (const [x, d] of [[62, 3], [66, -5], [131, 2], [200, 4], [206, -3], [252, 2]]) (g.strokeStyle = d > 0 ? 'rgba(255,250,240,.5)' : 'rgba(110,96,76,.35)'), (g.lineWidth = Math.abs(d)), g.beginPath(), g.moveTo(x, 0), g.bezierCurveTo(x + 9, h * 0.3, x - 9, h * 0.6, x + 4, h), g.stroke();
      (g.fillStyle = 'rgba(110,96,76,.18)'); for (const y of [74, 148, 222]) g.fillRect(0, y, w, 2);
    }],
  }, glows: [['N', 6.6, 1.4, 3.4, 2.2, 2, 1.7]],
};
// ---- the flats with balconies of two sizes, over Stradivarius
const G3 = 5.3, F3 = 2.9, D = (k) => G3 + F3 * k, L3 = 15.32;
const decks = [[null, [11.4, 15]], [[0, 6.8], [11.4, 15]], [[0, 6.8], [11.4, 15]], [[0, 6.8], [11.4, 15]], [[0, 3.2], [7.3, 15]], [[0, 6.8], [11.4, 15]], [[0, 6.8], [11.4, 15]]].map((l) => l.filter(Boolean));
const steps = {
  name: 'tsimiski-aristotelous-ntil-s steps', at: [166, -34], seed: 10477, levels: 8, gf: G3, fh: F3, back: 0, first: 9, paint: 0xe2e3e4,
  ring: [[-6.3, -5, 1], [5.7, 4.6, 0], [-0.9, 13.4, 2], [-1.9, 12.6, 2], [-4.1, 15.4, 2], [-5.6, 14.3, 2], [-15.5, 27.2, 2], [-23.3, 21.3, 2], [-14.8, 10.2, 2], [-15.9, 9.4, 2], [-14.1, 7.1, 2], [-15.6, 6, 0]], frames: { N: { wall: 0 } }, storeys: { 0: [[15.37, 'blind']] },
  plain: [['N', 0, 12.1, -0.8, G3, 0, 0xddd5c6], ['N', 12.1, null, -0.8, G3, 0, 0x3a342f]],
  panes: [['N', 1.2, 11, 0.1, 2.9, 0.05, BIG, CLOTHES, 5], ['N', 12.4, 14.2, 0.05, 2.6, 0.05, BIG, OFFICE, 2], ...up(7, (k) => [['N', 0.8, 6.4, D(k) + 0.1, D(k) + 2.3, 0.05, BIG, OFFICE, 4, k + 1], ['N', 7.6, 10.9, D(k) + 0.9, D(k) + 2.3, 0.05, BIG, OFFICE, 3, k + 1], ['N', 11.8, 14.6, D(k) + 0.1, D(k) + 2.3, 0.05, BIG, OFFICE, 2, k + 1]])],
  boxes: [['N', 0, 1.1, -0.8, 5, 0, 0.3, 0xe4dccd], ['N', 11.1, 12.1, -0.8, 5, 0, 0.3, 0xe4dccd], ['N', 1.1, 11.1, 3.5, 5, 0, 0.3, 0xe4dccd], ['N', 1.1, 11.1, 2.9, 3.5, 0, 0.12, 0x9fc4bd], ['N', 14.4, L3, -0.8, 5, 0, 0.3, 0xe0ddd5], ...decks.flatMap((l, k) => l.map(([a, z]) => ['N', a, z, D(k) - 0.2, D(k) + 0.6, 0, 1.5, 0xe9eaea])), ['N', 0, L3, D(7) - 0.1, D(7) + 0.4, 0, 0.3, 0xe9eaea]],
  rails: decks.flatMap((l, k) => l.map(([a, z]) => ['N', a, z, D(k) + 0.6, 0.35, 1.45, 'bars', 0x9b9ea0])),
  boards: [['N', 3.6, 8.6, 3.85, 4.6, 0.33, 'name', 0.6]],
  pictures: { name: [400, 60, (g, w, h) => { ground(g, w, h, '#e4dccd'), says(g, 'STRADIVARIUS', w * 0.54, 32, w * 0.86, 'slab', 42, '#8b8780', 400), (g.strokeStyle = '#8b8780'), (g.lineWidth = 4), g.beginPath(), g.arc(22, 30, 12, 0.6, 5.6), g.stroke(); }] },
  glows: [['N', 3.5, 1.6, 3.6, 2.4, 2.1, 1.7], ['N', 8.5, 1.6, 3.6, 2.4, 2.1, 1.7]],
};
// ---- the low house of the thirties with the row of discs
const G4 = 6.6, F4 = 3.3, M = (k) => G4 + F4 * k, STUCCO = 0xeceae4, OLIVE = 0x8d8b7e, L4 = 11.6;
const thirties = {
  name: 'tsimiski-aristotelous-ntil-s thirties', at: [176, -26], seed: 10478, levels: 4, gf: G4, fh: F4, back: 0, first: 9, paint: STUCCO, worn: 0.15,
  ring: [[-4.3, -3.4, 1], [4.8, 3.9, 0], [-2.1, 12.9, 2], [-2.6, 12.5, 2], [-5.3, 15.9, 2], [-6, 15.3, 2], [-16, 28.2, 2], [-22, 23.6, 2], [-13.3, 12.5, 2], [-15.2, 11, 0]], frames: { N: { wall: 0 } }, storeys: { 0: [[11.67, 'blind']] },
  plain: [['N', 0, null, -0.8, G4, 0, 0xd8d0be]],
  panes: [['N', 0.5, 3, 0.2, 2.5, 0.05, BIG, CLOTHES, 1], ['N', 6.9, 11.2, 0.2, 2.5, 0.05, BIG, CLOTHES, 2], ['N', 3.2, 4.1, 0, 2.5, 0.05, BIG, SMALL, 1], ['N', 4.9, 6, 0, 2.5, 0.05, BIG, SMALL, 1], ['N', 0.9, 4.6, 4.6, 5.8, 0.05, BIG, OFFICE, 4, 1], ['N', 7.1, 10.8, 4.6, 5.8, 0.05, BIG, OFFICE, 4, 1], ...up(3, (k) => [1, 3.1, 7.4, 9.5].map((u) => ['N', u, u + 1.05, M(k) + (k === 2 ? 0.9 : 0.3), M(k) + 2.5, 0.05, BIG, OFFICE, 1, k + 1])), ['N', 5.2, 6.5, M(2) + 0.9, M(2) + 2.6, 0.05, BIG, OFFICE, 1, 3]],
  boxes: [
    ...[0, 4.2, 6.1, 11.2].map((u) => ['N', u, u + 0.45, -0.8, 3, 0, 0.25, 0xe2dccd]), ['N', 0.45, 11.2, 2.5, 3, 0, 0.2, 0x8fb9b0], ['N', 0, L4, 6.1, 6.35, 0, 0.25, STUCCO],
    ...[[0.2, 4.9], [6.6, 11.4]].flatMap(([a, z]) => [...[0, 1].map((k) => ['N', a, z, M(k) - 0.15, M(k) + 0.45, 0, 1.2, OLIVE]), ['N', a, z, M(2) - 0.1, M(2) + 0.2, 0, 1.3, 0x5c5a50]]), ['N', 5.3, 6.4, M(0), M(2) + 0.6, 0, 0.18, 0xdfe3e6], ['N', 0, L4, M(3) - 0.1, M(3) + 1, 0, 0.12, STUCCO],
  ],
  rails: [[0.2, 4.9], [6.6, 11.4]].flatMap(([a, z]) => [0, 1].map((k) => ['N', a, z, M(k) + 0.45, 0.45, 1.17, 'bars', 0x3c3b36])),
  boards: [['N', 0.2, 11.4, M(3) + 0.05, M(3) + 0.85, 0.15, 'discs', 0], ['N', 3.9, 5.3, 3.3, 4.1, 0.05, 'letters', 0.5]], street: [['clear', 'N', 6.2, 5.9, 1.5, 'tree'], ['mulberry', 'N', 7.9, 5.8, 0.6]],
  pictures: { letters: [112, 64, (g, w, h) => { ground(g, w, h, '#d8d0be'), says(g, 'H&M', w / 2, 34, w * 0.8, 'fat', 52, '#c8202c'); }], discs: [560, 40, (g, w, h) => { ground(g, w, h, '#eceae4'); for (let k = 0; k < 24; k++) if (k < 9 || k > 14) (g.fillStyle = '#b7b3a8'), g.beginPath(), g.arc(12 + k * 23.3, 22, 9, 0, 7), g.fill(), (g.fillStyle = '#d6d3ca'), g.beginPath(), g.arc(12 + k * 23.3, 22, 5, 0, 7), g.fill(); (g.fillStyle = '#b7b3a8'); for (let k = 0; k < 6; k++) g.fillRect(228 + k * 19, 4, 8, 34); }] },
  glows: [['N', 1.8, 1.6, 2.8, 2.4, 2.1, 1.7], ['N', 9, 1.6, 3.2, 2.4, 2.1, 1.7]],
};
// ---- the flats with dark railings, over Massimo Dutti
const G5 = 6.6, F5 = 2.9, R = (k) => G5 + F5 * k, L5 = 15.55;
const dark = {
  name: 'tsimiski-aristotelous-ntil-s dark', at: [187, -17], seed: 10479, levels: 8, gf: G5, fh: F5, back: 0, first: 9, paint: 0xdcdad6,
  ring: [[-6.2, -5.1, 1], [6, 4.6, 0], [-10.6, 25.7, 2], [-22.7, 16.2, 2]], frames: { N: { wall: 0 } }, storeys: { 0: [[15.6, 'blind']] },
  plain: [['N', 0, null, -0.8, G5, 0, 0x2a2a2b]],
  panes: [['N', 0.4, 2, 0.35, 3.1, 0.05, BIG, CLOTHES, 1], ['N', 2.2, 3.7, 0.05, 2.35, 0.05, BIG, CLOTHES, 1], ['N', 3.9, 5.6, 0.35, 3.1, 0.05, BIG, CLOTHES, 1], ['N', 6.6, 8.3, 0, 2.6, 0.05, BIG, OFFICE, 2], ['N', 9.2, 14.4, 0.2, 3.3, 0.05, BIG, CLOTHES, 3], ['N', 0.5, 14.4, 4.7, 6, 0.05, BIG, OFFICE, 8, 1], ...up(7, (k) => [['N', 0.9, 14.6, R(k) + 0.1, R(k) + 2.35, 0.05, BIG, OFFICE, 8, k + 1]])],
  boxes: [
    ['N', 0, 14.6, 3.4, 4.2, 0, 0.35, 0x1f1f20], ['N', 0, L5, 4.2, 4.45, 0, 1.3, 0xe4e3df], ['N', 5.8, 6.4, -0.8, 3.4, 0, 0.3, 0x1f1f20], ['N', 8.4, 9, -0.8, 3.4, 0, 0.3, 0x1f1f20], ['N', 14.6, L5, -0.8, R(7), 0, 0.5, WHITE], ['N', 0, 0.35, G5, R(7), 0, 0.5, WHITE],
    ...up(8, (k) => [['N', 0, L5, R(k) - 0.3, R(k) + 0.05, 0, 1.6, WHITE]]),
  ],
  rails: up(7, (k) => [['N', 0, L5, R(k) + 0.05, 0.95, 1.55, 'bars', 0x34322f]]),
  boards: [['N', 1.9, 4.1, 2.45, 3, 0.12, 'massimo', 0.8]],
  pictures: { massimo: [230, 58, (g, w, h) => { ground(g, w, h, '#1b1b1c'), says(g, 'Massimo Dutti', w / 2, 30, w * 0.86, 'slab', 34, '#f1efe9', 400); }] },
  glows: [['N', 3, 1.6, 3.2, 2.4, 2, 1.6], ['N', 11.6, 1.6, 3.4, 2.4, 2.1, 1.7]],
};
export const PORTRAITS = { '21_26': { 10475: shelves, 10476: wrapped, 10477: steps, 10478: thirties, 10479: dark } };
