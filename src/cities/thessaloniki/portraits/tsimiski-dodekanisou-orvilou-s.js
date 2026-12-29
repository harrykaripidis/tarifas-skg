// The low houses of Λαδάδικα on Τσιμισκή between Δωδεκανήσου and Ορβήλου, measured on mapillary 2062805774595765, 2509999169502299 and 1961292674559872 (August 2026), 755736758864726 (2022).
import { BIG, CAFE, OFFICE, entrance, ground, says } from './draw.js';

const up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();
// ---- the music hall in the old store of stone
const STONE = 0x4b4c4c, EAVE = 3.7, RIDGE = 6.3, W = 10.8;
const logo = (g, x, y, s) => { (g.strokeStyle = '#c9a868'), (g.lineWidth = s * 0.07), g.beginPath(), g.moveTo(x, y - s), g.lineTo(x + s, y), g.lineTo(x, y + s), g.lineTo(x - s, y), g.closePath(), g.stroke(), g.beginPath(), g.moveTo(x, y - s * 0.55), g.lineTo(x + s * 0.5, y + s * 0.35), g.lineTo(x - s * 0.5, y + s * 0.35), g.closePath(), g.stroke(); };
const act = {
  name: 'tsimiski-dodekanisou-orvilou-s act', at: [-326, -390], seed: 3768, levels: 1, gf: EAVE, fh: 3, back: 0, first: 9, paint: STONE, tiles: true,
  ring: [[-10.6, -11.6, 1], [0.6, 0.3, 1], [-12.4, 10.3, 0], [-20.4, -0.2, 0]], frames: { N: { wall: 0 }, E: { wall: 1 } }, storeys: { 0: [[16.34, 'blind']], 1: [[16.4, 'blind']] },
  plain: [['N', 0, W, -0.8, EAVE, 0, STONE], ['N', W, null, -0.8, EAVE, 0, 0x242424], ['E', 0, null, -0.8, EAVE, 0, STONE]],
  boxes: [
    ...up(18, (k) => { const a = (W / 2) * (k / 18), y = EAVE + ((RIDGE - EAVE) * k) / 18; return [['N', a, W - a, y, y + (RIDGE - EAVE) / 18, 0, 0.18, 0x2d2d2d]]; }), ['N', 0, W, EAVE - 0.12, EAVE + 0.04, 0, 0.26, 0x6a6864],
    ['N', W, 16.34, 2.75, 2.95, 0, 1.4, 0xb9b6ae], ['N', 14.9, 15.4, -0.8, 2.75, 0, 0.35, 0x3d5348], ['N', 11.4, 15.8, 2.95, 5.6, 0.3, 0.45, 0x1a1a1b],
    ['E', 14.6, 15.6, 1.3, 2.1, 0, 0.4, 0xd9d8d2],
  ],
  panes: [['N', 11, 14.8, 0.1, 2.7, 0.05, BIG, CAFE, 3], ['N', 15.45, 16.3, 0.1, 2.7, 0.05, BIG, CAFE, 1], ['E', 5, 6.6, 0.8, 2.6, 0.05, BIG, CAFE, 1], ['E', 10, 11.6, 0.8, 2.6, 0.05, BIG, CAFE, 1]],
  boards: [
    ['N', 0, 5.4, 0, 3.58, 0.03, 'stone', 0], ['N', 5.4, W, 0, 3.58, 0.03, 'stone', 0], ['E', 11.6, 16.4, 0, 3.58, 0.03, 'stone', 0],
    ...[[0.9, 2.7], [3.6, 5.4], [8, 9.8]].map(([a, z]) => ['N', a, z, 0.35, 2.55, 0.08, 'poster', 0.3]), ['N', 6.2, 7.2, 0.1, 2.5, 0.08, 'poster', 0.3], ['N', 4.9, 5.9, 4.1, 5.5, 0.22, 'badge', 0.5], ['N', 11.5, 15.7, 3.05, 5.5, 0.48, 'act', 0.6],
  ],
  pictures: {
    stone: [300, 200, (g, w, h) => { ground(g, w, h, '#3b3b3a'); for (let y = 0, r = 0; y < h; y += 11, r++) for (let x = -((r * 17) % 30), k = 0; x < w; k++) { const l = 18 + ((r * 7 + k * 13) % 23), q = 62 + ((r * 31 + k * 47) % 42); (g.fillStyle = `rgb(${q},${q},${q - 3})`), g.fillRect(x + 1, y + 1, l - 2, 9), (x += l); } }],
    poster: [120, 150, (g, w, h) => { ground(g, w, h, '#141416'), (g.strokeStyle = '#5a5a58'), (g.lineWidth = 5), g.strokeRect(0, 0, w, h), logo(g, w / 2, 48, 25), says(g, 'ACT ONE', w / 2, 96, w * 0.8, 'plain', 22, '#e9e4d8'), (g.fillStyle = '#8c8676'), g.fillRect(34, 116, 52, 3), g.fillRect(42, 126, 36, 3); }],
    badge: [70, 90, (g, w, h) => { ground(g, w, h, '#2d2d2d'), logo(g, w / 2, 32, 24), says(g, 'ACT ONE', w / 2, 74, w * 0.94, 'plain', 17, '#d9cba8'); }],
    act: [400, 230, (g, w, h) => { ground(g, w, h, '#131315'), logo(g, w / 2, 78, 52), says(g, 'ACT ONE', w / 2, 168, w * 0.6, 'plain', 52, '#ece6d8'), (g.fillStyle = '#8c8676'), g.fillRect(140, 204, 120, 4); }],
  },
  glows: [['N', 13, 1.6, 3.4, 2.4, 1.9, 1.3]],
};
// ---- the white house with the green shutters, at the lane
const WHITE = 0xe9ebec, GREEN = 0x5f9a80, G2 = 4;
const windows = (f, us) => ({ panes: us.map((u) => [f, u, u + 0.95, 5.1, 7, 0.05, BIG, OFFICE, 2, 1]), boxes: us.flatMap((u) => [[f, u - 0.45, u, 5.05, 7.05, 0, 0.09, GREEN], [f, u + 0.95, u + 1.4, 5.05, 7.05, 0, 0.09, GREEN], [f, u - 0.1, u + 1.05, 7.05, 7.2, 0, 0.12, WHITE]]) });
const front = windows('N', [1.1, 3.4, 6]), side = windows('W', [1.3, 4.6, 7.6]);
const white = {
  name: 'tsimiski-dodekanisou-orvilou-s white', at: [-326, -390], seed: 11482, levels: 2, gf: G2, fh: 3.7, back: 0, first: 9, paint: WHITE,
  ring: [[-2.4, 9.3, 1], [5.6, 3.2, 1], [9.8, 11.2, 0], [1.2, 15.2, 0]], frames: { W: { wall: 0 }, N: { wall: 1 } }, storeys: { 0: [[10.06, 'blind']], 1: [[9.04, 'blind']] },
  plain: [['N', 0, null, -0.8, G2, 0, 0xd5d7d6], ['W', 0, null, -0.8, G2, 0, 0xd5d7d6]],
  panes: [...front.panes, ...side.panes, ['N', 0.8, 4, 0.7, 2.7, 0.05, BIG, CAFE, 4], ['N', 4.6, 5.7, 0.05, 2.7, 0.05, BIG, CAFE, 1], ['N', 6.2, 8.5, 0.7, 2.7, 0.05, BIG, CAFE, 3], ['W', 0.8, 3.4, 0.7, 2.7, 0.05, BIG, CAFE, 3], ['W', 5, 8.6, 0.7, 2.7, 0.05, BIG, CAFE, 3]],
  boxes: [
    ...front.boxes, ...side.boxes, ['N', 0.8, 4, -0.1, 0.7, 0, 0.12, 0x55695f], ['N', 6.2, 8.5, -0.1, 0.7, 0, 0.12, 0x55695f],
    ...['N', 'W'].flatMap((f) => { const l = f === 'N' ? 9.04 : 10.06; return [[f, 0, l, 4, 4.25, 0, 0.2, WHITE], [f, 0, l, 7.3, 7.5, 0, 0.2, 0xd6d8d8], [f, 0, l, 7.7, 8.2, 0, 0.3, WHITE]]; }), ['N', 2.7, 5, 4.85, 5, 0, 0.8, WHITE], ['N', 2.7, 5, 5, 5.35, 0.45, 0.8, 0x4d6b47],
  ],
  cloths: [['N', 0, 9, 3.75, 2.6, 0.75, 0xd9d6cd]], rails: [['N', 2.7, 5, 5, 0.9, 0.82, 'bars', GREEN]],
  pictures: {}, street: [['planter', 'N', 1.2, 4, 0], ['planter', 'N', 4, 4.2, 0]], glows: [['N', 4.5, 1.8, 4, 2.4, 1.9, 1.3]],
};
// ---- the glazed pavilion under the trees
const DARK = 0x3a3836, G3 = 3.6, F3 = 3.4;
const pavilion = {
  name: 'tsimiski-dodekanisou-orvilou-s pavilion', at: [-310, -378], seed: 11480, levels: 2, gf: G3, fh: F3, back: 0, first: 9, paint: 0x70706c,
  ring: [[5.4, 11.8, 1], [1.8, 3, 1], [5.1, 0.7, 1], [10.8, 9, 0]], frames: { P: { wall: 0 }, W: { wall: 1 }, N: { wall: 2 } }, storeys: { 0: [[9.51, 'blind']], 1: [[4.02, 'blind']], 2: [[10.07, 'blind']] },
  plain: ['N', 'W', 'P'].map((f) => [f, 0, null, -0.8, G3, 0, DARK]),
  panes: [
    ['N', 1.1, 9.9, 0.1, 2.9, 0.05, BIG, CAFE, 6], ['W', 0.2, 3.8, 0.1, 2.9, 0.05, BIG, CAFE, 3], ['P', 0.3, 9.2, 0.1, 2.9, 0.05, BIG, CAFE, 6],
    ['N', 1.1, 9.9, G3 + 0.2, G3 + 3, 0.05, BIG, CAFE, 6, 1], ['W', 0.2, 3.8, G3 + 0.2, G3 + 3, 0.05, BIG, CAFE, 3, 1], ['P', 0.3, 9.2, G3 + 0.2, G3 + 3, 0.05, BIG, CAFE, 6, 1],
  ],
  boxes: [
    ['N', 0, 1, -0.8, G3 + F3 + 0.1, 0, 0.35, 0x9a5236], ['N', 9.7, 10.07, -0.8, G3 + F3, 0, 0.15, DARK], ...[3.2, 5.4, 7.6].map((u) => ['N', u, u + 0.12, 0, G3 + F3, 0.05, 0.14, DARK]),
    ...[['N', 1, 10.2], ['W', -0.1, 4.1], ['P', 0, 9.6]].flatMap(([f, a, z]) => [[f, a, z, G3 + F3 - 0.25, G3 + F3 + 0.25, 0, 0.4, 0xbfc4bf], [f, a, z, 3.2, 3.7, 0, 0.2, 0xc9c8c0]]),
  ],
  cloths: [['N', 0.8, 10, 3.35, 2.4, 0.5, 0x8f8a7e], ['W', 0, 4, 3.35, 1.6, 0.5, 0x8f8a7e]],
  pictures: {}, street: [['planter', 'N', 1.5, 3.2, 0]], glows: [['N', 5.5, 1.8, 4, 2.4, 1.9, 1.3]],
};
export const PORTRAITS = { '19_25': { 3768: act, 11482: white, 11480: pavilion } };
