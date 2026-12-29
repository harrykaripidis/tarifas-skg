// Νίκης east of Πλατεία Μοργκεντάου as far as the corner of Βογατσικού, measured on panoramas of Saturday 8 August 2026 (mapillary 1449924666960106, 1530494864953741, 1418136903709182, 2026476947997012, 1358136273160010, 1371956975116693, 2284860742264261).
import { BIG, CAFE, DOOR, OFFICE, entrance, ground } from './draw.js';

const up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();

// ---- the old mansion with its loggia, a restaurant under it and behind glass on its terrace
const IVORY = 0xf0e8d2, TRIM = 0xf6f0de, G1 = 4.5, F1 = 3.9, H1 = G1 + 4 * F1, LOG = [4.7, 8.25, 11.8, 15.35], DARK = 0x4b4640, SLATE = 0x2e3335;
const rows = [G1 + F1, G1 + 2 * F1, G1 + 3 * F1];
const mansion = {
  name: 'nikis-ntil-vogatsikou-b-n mansion', at: [212, 234], seed: 4879, levels: 5, gf: G1, fh: F1, back: 0, first: 9, paint: IVORY,
  ring: [[7.1, 7.4, 1], [-7.8, -6, 1], [6, -21.2, 0], [21.1, -7.9, 0]], frames: { S: { wall: 0 }, W: { wall: 1 } }, storeys: { 0: [[20, 'blind']], 1: [[20.52, 'blind']] },
  plain: [['S', 0, null, -0.8, G1, 0, 0xd9d2c2], ['S', 0, null, -0.8, 1.35, 0.02, DARK], ['W', 0, null, -0.8, G1, 0, 0xd9d2c2], ['S', LOG[0], LOG[3], rows[1] + 0.3, H1 - 1, 0.03, 0xb9ae98]],
  panes: [
    ['S', 0.7, 3.7, 1.35, 2.9, 0.06, BIG, CAFE, 4], ['S', 5, 7.4, 0.1, 2.9, 0.06, BIG, CAFE, 2], ['S', 8.4, 10.6, 0.1, 2.9, 0.06, BIG, CAFE, 2], ['S', 12, 15, 0.5, 2.9, 0.06, BIG, CAFE, 2], ['S', 16.4, 19.4, 1.35, 2.9, 0.06, BIG, CAFE, 4],
    ['S', 0.1, 19.9, 5.5, 8, 2.2, BIG, CAFE, 7, 1], ['W', 11, 20, 5.5, 8, 0.05, BIG, CAFE, 4, 1],
    ...rows.flatMap((y, k) => [...[1.7, 17.2].map((u) => ['S', u, u + 1.1, y + 0.25, y + 2.7, 0.05, BIG, OFFICE, 2, k + 2]), ...[0, 1, 2].map((n) => ['S', LOG[n] + 0.75, LOG[n + 1] - 0.75, y + 0.25, y + 2.6, 0.06, BIG, OFFICE, 2, k + 2]), ...[2, 7, 12, 17].map((u) => ['W', u, u + 1.2, y + 0.4, y + 2.6, 0.05, BIG, OFFICE, 2, k + 2])]),
    ['W', 2, 9, 0.9, 2.9, 0.05, BIG, CAFE, 5], ['W', 11, 19, 0.9, 2.9, 0.05, BIG, CAFE, 5],
  ],
  boxes: [
    ['S', -0.1, 20.1, 4.15, 4.6, 0, 2.4, 0xe9e2cf], ['S', -0.1, 20.1, 8, 8.3, 0, 2.45, SLATE], ...[0, 6.6, 13.3, 19.85].map((u) => ['S', u, u + 0.15, 4.6, 8, 2.15, 2.3, SLATE]),
    ...rows.slice(0, 2).map((y) => ['S', LOG[0] - 0.3, LOG[3] + 0.3, y - 0.25, y + 0.1, 0, 1.3, TRIM]), ...[0, 1, 2].map((n) => ['S', LOG[n] + 0.5, LOG[n + 1] - 0.5, rows[2] - 0.25, rows[2] + 0.1, 0, 1.1, TRIM]), ...rows.flatMap((y) => [0.9, 16.4].map((u) => ['S', u, u + 2.7, y - 0.25, y + 0.1, 0, 0.95, TRIM])),
    ...LOG.map((u) => ['S', u - 0.22, u + 0.22, rows[1] + 0.1, H1 - 0.9, 0.03, 0.5, TRIM]), ...LOG.map((u) => ['S', u - 0.15, u + 0.15, rows[0] - 1.1, rows[0] - 0.25, 0, 0.9, TRIM]),
    ['S', -0.6, 20.3, H1 - 0.35, H1 + 0.1, 0, 1.5, TRIM], ['S', 0, 20, H1 - 1, H1 - 0.35, 0, 0.6, TRIM], ['W', 0, 21.6, H1 - 0.35, H1 + 0.1, 0, 1.1, TRIM], ...[[-0.4, 4.4], [15.6, 20.2]].flatMap(([a, z]) => [['S', a, z, H1 + 0.1, H1 + 0.55, 0, 1.4, TRIM], ['S', a + 1.2, z - 1.2, H1 + 0.55, H1 + 0.95, 0, 1.4, TRIM]]),
    ['S', 4, 4.7, 1.35, 3, 0, 0.1, 0xeae4d6], ['S', 11, 11.7, 1.35, 3, 0, 0.1, 0xeae4d6], ['S', 15.3, 16.1, 1.35, 3, 0, 0.1, 0xeae4d6],
  ],
  rails: [
    ['S', 0, 20, 4.6, 0.95, 2.36, 'ornate', 0x8f908c], ['W', 11, 20.5, 4.6, 0.95, 0.12, 'ornate', 0xb9b8b2], ...rows.slice(0, 2).map((y) => ['S', LOG[0] - 0.3, LOG[3] + 0.3, y + 0.1, 0.95, 1.26, 'ornate', TRIM]),
    ...[0, 1, 2].map((n) => ['S', LOG[n] + 0.5, LOG[n + 1] - 0.5, rows[2] + 0.1, 0.9, 1.06, 'ornate', TRIM]), ...rows.flatMap((y) => [0.9, 16.4].map((u) => ['S', u, u + 2.7, y + 0.1, 0.9, 0.91, 'ornate', TRIM])),
  ],
  cloths: [['S', -0.1, 6.6, 4.1, 2.2, 1.2, 0xd8cfc3, 1], ['S', 6.7, 13.3, 4.1, 2.2, 1.2, 0xd8cfc3, 1], ['S', 13.4, 20.2, 4.1, 2.2, 1.2, 0xd8cfc3, 1], ...[0, 1, 2].map((n) => ['S', LOG[n] + 0.4, LOG[n + 1] - 0.4, rows[1] - 0.3, 1.1, 0.7, 0xcdbfa2])],
  pictures: {},
  street: [['clear', 'S', 5, 5, 7, 'tree'], ['clear', 'S', 15, 5, 7, 'tree'], ['privet', 'S', 5, 4.6, 0.85], ['orange', 'S', 14, 4.4, 0.45], ...[7.6, 9.8, 13.2, 15.6, 17.8, 19.4].map((u) => ['planter', 'S', u, 3.5])],
  glows: [['S', 4, 1.6, 3.6, 2.3, 1.7, 1], ['S', 10, 1.6, 3.6, 2.3, 1.7, 1], ['S', 16, 1.6, 3.6, 2.3, 1.7, 1]],
};

// ---- the waves: on every storey other round tongues of balcony
const FOAM = 0xf3eddc, G2 = 5.4, F2 = 2.95, OUT = 1.9, BRICK = 0x5c5b5f;
const TONGUES = [[[0, 2.4], [3, 9.7], [11, 13.7]], [[0, 2.4], [3, 5.9], [7.3, 10], [11, 13.7]], [[0, 2.4], [3, 9.6], [11, 13.7]], [[0, 5.8], [7.1, 13.3]], [[0, 2.4], [3, 9.4], [11, 13.7]], [[0, 2.4], [3, 5.7], [7.3, 10], [11, 13.7]], [[0, 2.4], [3, 8.9], [11, 13.7]], [[0, 5.6], [7, 13.2]]];
const waves = TONGUES.flatMap((l, k) => l.map(([a, z]) => { const y = G2 + F2 * k, r = (z - a) / 2, n = k < 2 ? 8 : 4; return z - a < 3 ? { boxes: [], rounds: [['S', a + r, OUT - r, r, y - 0.3, y + 0.8, FOAM, -90, 90, undefined, n]] } : { boxes: [['S', a + 1.7, z - 1.7, y - 0.3, y + 0.8, 0, OUT, FOAM]], rounds: [['S', a + 1.7, OUT - 1.7, 1.7, y - 0.3, y + 0.8, FOAM, -90, 0, undefined, n / 2], ['S', z - 1.7, OUT - 1.7, 1.7, y - 0.3, y + 0.8, FOAM, 0, 90, undefined, n / 2]] }; }));
const wavy = {
  name: 'nikis-ntil-vogatsikou-b-n waves', at: [224, 246], seed: 4877, levels: 9, gf: G2, fh: F2, back: 0, first: 9, paint: 0xdfd8c6,
  ring: [[5.5, 4.7, 1], [-4.9, -4.6, 0], [10.4, -21.3, 2], [11.5, -20.3, 2], [12.6, -21.6, 1], [22.4, -13, 2], [19, -9.3, 0]], frames: { S: { wall: 0 } }, storeys: { 0: [[13.97, 'blind']] },
  plain: [['S', 0, 4.1, -0.8, G2, 0, 0xe4dfd2], ['S', 4.1, null, -0.8, G2, 0, BRICK]],
  panes: [...up(8, (k) => [['S', 0.4, 13.6, G2 + F2 * k + 0.1, G2 + F2 * k + 2.35, 0.05, BIG, OFFICE, 8, k + 1]]), ['S', 0.9, 3.6, 3.9, 4.9, 0.05, BIG, OFFICE, 2], ['S', 2.7, 3.6, 0, 2.7, 0.05, DOOR]],
  boxes: [
    ...waves.flatMap((w) => w.boxes), ...up(8, (k) => [['S', 0, 13.97, G2 + F2 * k - 0.25, G2 + F2 * k + 0.05, 0, 0.75, FOAM]]), ['S', 0, 13.97, G2 + 8 * F2 - 0.2, G2 + 8 * F2 + 0.5, 0, 1, FOAM],
    ['S', 3.8, 4.1, -0.4, 5, 0, 0.25, 0xece7da], ['S', 0.1, 3.8, 3.15, 3.7, 0, 1.2, 0xefebe0], ['S', 3.1, 13.97, 4.95, 5.15, 0, 1.7, 0x1d1c1c], ['S', 4.5, 13.9, 3, 3.12, 0.05, 0.16, 0xd0d1cf], ['S', 4.5, 13.9, 0, 0.14, 0.05, 0.16, 0xb5b6b4], ['S', 0.5, 2.5, -0.4, 2.9, 0, 0.12, 0xf3f0e8],
  ],
  rounds: waves.flatMap((w) => w.rounds),
  rails: [['S', 0, 13.97, G2, 0.9, 0.73, 'glass', 0x9fb4b4]],
  boards: [['S', 4.55, 6.75, 0.1, 3.05, 0.05, 'empty'], ['S', 7.45, 10.7, 0.1, 3.05, 0.05, 'empty'], ['S', 10.7, 13.9, 0.1, 3.05, 0.05, 'empty'], ['S', 4.3, 6.6, 4.05, 4.85, 0.35, 'drum'], ['S', 7.4, 10.4, 4.05, 4.85, 0.35, 'drum'], ['S', 10.6, 13.8, 4.05, 4.85, 0.35, 'drum'], ['S', 10, 10.8, 1.5, 2, 0.08, 'let'], ['S', 4.15, 13.95, 3.15, 4, 0.04, 'brick'], ['S', 6.75, 7.45, 0, 3.15, 0.06, 'pier']],
  pictures: {
    // nobody rents it: glass that shows the sea and no light behind it
    empty: [200, 160, (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#8f8872'), f.addColorStop(0.4, '#a59a7c'), f.addColorStop(0.43, '#4c5558'), f.addColorStop(0.66, '#3b4346'), f.addColorStop(1, '#24272a'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = 'rgba(20,24,26,.55)'), g.fillRect(24, 74, 40, 50), g.fillRect(118, 86, 52, 34), (g.fillStyle = '#b9bab6'); for (const x of [0, 66, 132, 198]) g.fillRect(x, 0, 2, h); }],
    drum: [230, 62, (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#4d4842'), f.addColorStop(0.4, '#b3a994'), f.addColorStop(0.55, '#6f675a'), f.addColorStop(1, '#37332e'), (g.fillStyle = f), g.fillRect(0, 0, w, h); const l = g.createLinearGradient(0, 0, 0, h); l.addColorStop(0, '#77736b'), l.addColorStop(0.4, '#f1ecdf'), l.addColorStop(1, '#6a665e'), (g.fillStyle = l); for (const x of [0, 55, 111, 167, 222]) g.fillRect(x, 0, 8, h); }],
    let: [90, 56, (g, w, h) => { ground(g, w, h, '#eceae4'), (g.fillStyle = '#c23a34'), g.fillRect(16, 7, 58, 9), g.fillRect(8, 20, 74, 9), (g.fillStyle = '#8d8a86'), g.fillRect(12, 35, 66, 3), g.fillRect(12, 43, 58, 3); }],
    brick: [420, 36, (g, w, h) => { ground(g, w, h, '#55545a'); for (let y = 0; y < 6; y++) for (let x = 0; x < 30; x++) (g.fillStyle = ['#69686d', '#5e5d63', '#737177', '#616065'][(x * 7 + y * 3 + ((x * y) % 5)) % 4]), g.fillRect(x * 15 - (y % 2) * 7, y * 6, 13.5, 4.8); }],
    pier: [32, 138, (g, w, h) => { ground(g, w, h, '#55545a'); for (let y = 0; y < 23; y++) for (let x = 0; x < 4; x++) (g.fillStyle = ['#69686d', '#5e5d63', '#737177', '#616065'][(x * 7 + y * 3) % 4]), g.fillRect(x * 15 - (y % 2) * 7, y * 6, 13.5, 4.8); }],
  },
  street: [['clear', 'S', 7, 5, 7.5, 'tree'], ['mulberry', 'S', 10.6, 4.4, 0.55], ['planter', 'S', 1.4, 1.8], ['planter', 'S', 3, 1.8]],
};

// ---- the white house of the thirties with round balconies over blue awnings
const LIGHT = 0xf5f3ee, G3 = 4.7, F3 = 3.3, BLUE = 0x8fa8b1, TOP = G3 + 6 * F3;
const iron = entrance('S', 6.7, 8.7, 3, { wood: 0x2c2f30, glass: 0.3, light: 0, jamb: null, leaves: 1 });
const thirties = {
  name: 'nikis-ntil-vogatsikou-b-n thirties', at: [235, 255], seed: 4875, levels: 7, gf: G3, fh: F3, back: 0, first: 9, paint: LIGHT,
  ring: [[4.9, 5, 1], [-5.5, -4.3, 0], [8, -18.3, 2], [10, -16, 2], [12.4, -18, 2], [19.2, -11.7, 2], [17.5, -7.6, 2], [15.5, -5.3, 0]], frames: { S: { wall: 0 } }, storeys: { 0: [[13.97, 'blind']] },
  plain: [['S', 0, null, -0.8, G3, 0, 0xe3dccb], ['S', 5.9, 9.7, -0.8, 3.6, 0.02, 0xc9b38c]],
  panes: [
    ...iron.panes, ['S', 10, 13.8, 0.1, 2.9, 0.05, BIG, CAFE, 4],
    ...up(4, (k) => [['S', 0.5, 3.9, G3 + F3 * k + 0.9, G3 + F3 * k + 2.5, 0.05, BIG, OFFICE, 3, k + 1], ['S', 4.7, 5.6, G3 + F3 * k + 0.9, G3 + F3 * k + 2.4, 0.05, BIG, OFFICE, 1, k + 1], ['S', 9.7, 13.5, G3 + F3 * k + 0.1, G3 + F3 * k + 2.4, 0.05, BIG, OFFICE, 4, k + 1]]), ...[4, 5].map((k) => ['S', 0.6, 13.4, G3 + F3 * k + 0.1, G3 + F3 * k + 2.4, 0.05, BIG, OFFICE, 8, k + 1]),
  ],
  rounds: up(4, (k) => { const y = G3 + F3 * k, n = 2; return [['S', 4.7, 0, 1.6, y - 0.2, y + 0.95, LIGHT, 0, 90, undefined, n], ['S', 10.5, 0, 1.6, y - 0.2, y + 0.35, LIGHT, -90, 0, undefined, n]]; }),
  boxes: [
    ...iron.boxes, ...up(4, (k) => { const y = G3 + F3 * k; return [['S', 0.1, 4.7, y - 0.2, y + 0.95, 0, 1.6, LIGHT], ['S', 10.5, 13.9, y - 0.2, y + 0.35, 0, 1.6, LIGHT]]; }),
    ...[6.8, 7.9].map((u) => ['S', u, u + 0.4, G3 - 0.2, G3 + 4 * F3 - 0.3, 0, 0.22, LIGHT]), ...[4, 5].map((k) => ['S', 0, 13.97, G3 + F3 * k - 0.25, G3 + F3 * k + 0.15, 0, 1.6, LIGHT]), ['S', 0, 13.97, TOP - 0.25, TOP + 0.2, 0, 1.5, LIGHT],
  ],
  rails: [...up(4, (k) => [['S', 10.3, 13.9, G3 + F3 * k + 0.35, 0.6, 1.55, 'bars', 0xe9e8e4]]), ...[4, 5].map((k) => ['S', 0, 13.97, G3 + F3 * k + 0.15, 0.9, 1.55, 'glass', 0xc2c2bd]), ['S', 0.4, 5.7, 0, 0.9, 0.9, 'bars', 0x2b2a29]],
  cloths: [['S', 0, 5.4, 3.9, 2, 1, BLUE, 0.6], ['S', 5.2, 9.6, 4.15, 1.8, 0.75, BLUE, 0.6], ['S', 9.4, 13.95, 3.9, 2, 1, BLUE, 0.6], ['S', 0.8, 5, TOP - F3 - 0.3, 1.5, 0.5, 0xd8cfbc], ['S', 9, 13.4, TOP - 2 * F3 + 2.9, 1.5, 0.5, 0xd8cfbc]],
  boards: [['S', 2, 4.5, 1.55, 2.75, 0.06, 'blind'], ['S', 8.95, 9.6, 1.5, 1.85, 0.06, 'plaque', 0.3]],
  pictures: {
    blind: [110, 54, (g, w, h) => { ground(g, w, h, '#8d8a68'), (g.fillStyle = '#6f6c50'); for (let k = 0; k < 4; k++) for (let y = 5; y < h - 4; y += 5) g.fillRect(4 + k * 27, y, 21, 2.5); }],
    plaque: [66, 36, (g, w, h) => { ground(g, w, h, '#e6dcc4'), (g.strokeStyle = '#5a5144'), (g.lineWidth = 2), g.beginPath(), g.moveTo(14, 20); for (let k = 0; k < 5; k++) g.quadraticCurveTo(18 + k * 8, k % 2 ? 26 : 10, 21 + k * 8, 19); g.stroke(); }],
  },
  street: [['clear', 'S', 7, 5, 7, 'tree'], ['mulberry', 'S', 3.6, 3.8, 0.4], ['mulberry', 'S', 11.9, 3.8, 0.4]],
  glows: [['S', 11.9, 1.5, 3.6, 2.5, 1.9, 1.2], ['S', 7.7, 1.5, 2.4, 1.8, 1.4, 0.9]],
};
export const PORTRAITS = { '21_27': { 4879: mansion, 4877: wavy, 4875: thirties } };
