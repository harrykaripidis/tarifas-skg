// Νίκης from Βογατσικού to Αγίου Ιωσήφ, north side, measured on panoramas of Saturday 8 August 2026 (mapillary 2169584616963284, 1335180535444492, 1062251683124369, 932872249852335, 1438184564899401, 1387860199339498, 1064193459425215, 1775075133483599).
import { BIG, CAFE, DOOR, SMALL, entrance, ground, says } from './draw.js';

const AT = [330, 346], up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();

// ---- the pale green house of the thirties, with loggias on columns in a round bay
const MINT = 0xd9e0d3, LIME = 0xf0efea, A0 = 5.3, A1 = 3.4, IRON = 0x2a2a2c, M = 5.05, H = (k) => A0 + A1 * k;
const front = entrance('S', 4.1, 6, 4.1, { wood: 0x2f4347, light: 0, jamb: 0xe6e2d8, glass: 0.45 });
const arc = [-60, -20, 20, 60].map((a) => [M + 2.6 * Math.sin((a * Math.PI) / 180), -1.3 + 2.6 * Math.cos((a * Math.PI) / 180)]), chords = arc.slice(1).map((q, k) => [`b${k}`, { wall: 4, from: arc[k], to: q }]);
const round = (r, y0, y1, col) => ['S', M, -1.3, r, y0, y1, col, -62, 62, undefined, 4];
const greek = [90, 120, (g, w, h) => { ground(g, w, h, '#eceae4'), (g.fillStyle = '#59656b'); for (const x of [30, 48]) g.fillRect(x, 8, 13, h - 14); (g.fillStyle = '#b9bdb9'); for (const x of [3, 66]) { g.fillRect(x, 5, 21, h - 8), (g.fillStyle = '#9da39f'); for (let y = 10; y < h - 8; y += 7) g.fillRect(x + 3, y, 15, 2); g.fillStyle = '#b9bdb9'; } }];
const loggias = {
  name: 'nikis-vogatsikou-iosif-n loggias', at: AT, seed: 14806, levels: 6, gf: A0, fh: A1, back: 0, first: 9, paint: MINT, worn: 0.1,
  ring: [[-6.5, -46, 2], [-8.4, -43.8, 2], [-5.9, -41.6, 2], [-11.5, -35, 0], [-21.9, -24, 1], [-30, -31.4, 0], [-22.7, -39.1, 2], [-21.4, -38, 2], [-17.6, -42.2, 2], [-17.2, -41.8, 2], [-10.5, -49.7, 2]],
  frames: { S: { wall: 4 }, ...Object.fromEntries(chords) }, storeys: { 4: [[10.97, 'blind']] },
  plain: [['S', 0, null, -0.8, A0, 0, 0xe9e5da]],
  panes: [...front.panes, ['S', 0.95, 3.35, 0.1, 2.9, 0.05, BIG, CAFE, 3], ['S', 7.1, 10.1, 0.05, 2.75, 0.05, BIG, SMALL, 2], ...[1, 2, 3].map((k) => ['S', 3, 7.1, H(k) + 0.1, H(k) + 2.8, 0.05, BIG, 0, 3, k + 1]), ...[0, 1, 2].map((k) => [`b${k}`, 0.35, 1.4, H(0) + 0.9, H(0) + 2.5, 0.06, BIG, 0, 2, 1]), ['S', 0.8, 2.6, H(4) + 0.9, H(4) + 2.2, 0.05, BIG, 0, 2, 5], ['S', 8.1, 9.9, H(4) + 0.9, H(4) + 2.2, 0.05, BIG, 0, 2, 5]],
  boxes: [
    ...front.boxes, ...[0.85, 2.1, 3.35].map((u) => ['S', u, u + 0.12, 0, 2.95, 0.05, 0.14, 0xb57c3c]), ['S', 0.85, 3.47, 0, 0.75, 0.05, 0.12, 0xb57c3c], ['S', 6.9, 10.3, 2.75, 3.35, 0, 0.12, 0xd9d7d0],
    ...up(4, (k) => [['S', 0.55, 2.45, H(k) - 0.2, H(k) + 0.05, 0, 0.9, LIME], ['S', 7.9, 9.8, H(k) - 0.2, H(k) + 0.05, 0, 0.9, LIME]]),
    ...[['b0', -0.1, 0.12], ['b1', -0.11, 0.11], ['b2', -0.11, 0.11], ['b2', 1.66, 1.88]].map(([f, a, z]) => [f, a, z, H(1), H(4), -0.24, -0.02, LIME]),
    ['S', 0, 10.97, H(4) - 0.3, H(4) + 0.4, 0, 0.8, LIME], ['S', 0, 10.97, H(5) - 0.5, H(5) + 0.3, -0.3, 0.6, LIME],
  ],
  rounds: [round(2.6, H(0) - 0.35, H(1), MINT), ...[1, 2, 3].map((k) => round(2.72, H(k) - 0.35, H(k) + 0.05, LIME)), round(3.1, H(4) - 0.35, H(4) + 0.5, LIME), round(2.75, H(4) + 0.5, H(5) - 0.4, MINT), round(3.2, H(5) - 0.4, H(5) + 0.55, LIME)],
  rails: [...up(4, (k) => [['S', 0.55, 2.45, H(k) + 0.05, 0.9, 0.87, 'ornate', IRON], ['S', 7.9, 9.8, H(k) + 0.05, 0.9, 0.87, 'ornate', IRON]]), ...[1, 2, 3].flatMap((k) => [0, 1, 2].map((t) => [`b${t}`, 0, 1.78, H(k) + 0.05, 0.9, 0.06, 'ornate', IRON]))],
  cloths: [['S', 0, 3.9, 3.8, 1.3, 0.7, 0x9c4230], ['S', 6.7, 10.9, 4.1, 1.2, 0.5, 0x3a312f]],
  boards: [['S', 7.2, 10, 2.8, 3.3, 0.14, 'olive', 0.5], ...up(4, (k) => [['S', 0.8, 2.2, H(k) + 0.05, H(k) + 2.4, 0.04, 'greek', 0], ['S', 8.15, 9.55, H(k) + 0.05, H(k) + 2.4, 0.04, 'greek', 0]])],
  pictures: { greek, olive: [280, 50, (g, w, h) => { ground(g, w, h, '#d9d7d0'), says(g, 'OLIVE TREE WOOD', w * 0.58, h / 2, w * 0.72, 'thin', 27, '#3a3733', 500), (g.strokeStyle = '#3a3733'), (g.lineWidth = 2), g.strokeRect(12, 14, 36, 24); for (let k = 0; k < 4; k++) g.beginPath(), g.moveTo(14 + k * 8, 36), g.lineTo(24 + k * 7, 16), g.stroke(); }] },
  glows: [['S', 8.6, 1.5, 3, 2.3, 1.9, 1.3], ['S', 2.2, 1.5, 2.4, 2.3, 1.7, 1]],
};

// ---- the wide block over the great awning
const STONE = 0xe2ddd2, B0 = 6, B1 = 3.05, MARBLE = 0x2c3a33, TAN = 0xd6cfc4;
const scallops = [512, 40, (g, w, h) => { ground(g, w, h, '#d9d3c9'), (g.fillStyle = '#b9b1a5'); for (let x = 0; x < w; x += 16) g.beginPath(), g.moveTo(x, 0), g.lineTo(x + 8, 9), g.lineTo(x + 16, 0), g.fill(), g.beginPath(), g.moveTo(x, h), g.lineTo(x + 8, h - 12), g.lineTo(x + 16, h), g.fill(); }];
const tags = [420, 150, (g, w, h) => {
  ground(g, w, h, '#b4c08f'), (g.fillStyle = '#4c6a48'), g.beginPath(), g.moveTo(0, h), g.lineTo(0, 96), g.lineTo(150, 118), g.lineTo(260, 84), g.lineTo(w, 120), g.lineTo(w, h), g.fill(), (g.lineJoin = g.lineCap = 'round');
  const at = (k, n) => ((k * 7919 + n * 104729) % 97) / 97;
  for (const [c, l] of [['#22241f', 34], ['#e9ebe4', 23]]) for (let k = 0; k < 6; k++) (g.strokeStyle = c), (g.lineWidth = l), g.beginPath(), g.moveTo(34 + k * 68, 42 + at(k, 1) * 24), [2, 4, 6].forEach((n) => g.quadraticCurveTo(24 + k * 68 + at(k, n) * 62, 34 + at(k, n + 1) * 74, 30 + k * 68 + at(k, n + 2) * 50, 36 + at(k, n + 3) * 76)), g.stroke();
}];
const awning = {
  name: 'nikis-vogatsikou-iosif-n awning', at: AT, seed: 28348, levels: 8, gf: B0, fh: B1, back: 0, first: 2, paint: STONE, slab: [0.35, 0xe9e6de],
  ring: [[11.3, -28.1, 2], [5.3, -21.8, 2], [7.6, -19.7, 0], [-3.9, -7.4, 1], [-21.9, -24, 0], [-11.5, -35, 2], [-10.8, -34.4, 2], [-9.8, -35.4, 2], [-7.7, -33.4, 2], [-1.5, -40, 2]],
  frames: { S: { wall: 3 } }, storeys: { 3: [[0.5, 'blind'], [12.4, 'flats'], [24.2, 'flats'], [24.49, 'blind']] }, flats: { rail: 'glass', iron: 0x8b8f90, cloth: 0xcfc8bc },
  plain: [['S', 0, null, -0.8, B0, 0, 0x6d6b64]],
  panes: [['S', 1.6, 9.8, 0.05, 3.3, 0.05, BIG, CAFE, 4], ['S', 1.6, 9.8, 3.75, 4.9, 0.05, BIG, CAFE, 4], ['S', 10.7, 14, 0.05, 2.9, 0.05, BIG, 0, 2], ['S', 10.7, 14, 3.2, 5, 0.05, BIG, 0, 1], ['S', 14.7, 21.4, 2.75, 4.7, 0.05, BIG, 0, 5]],
  boxes: [
    ['S', 0, 1.4, -0.6, 5.6, 0, 0.5, MARBLE], ['S', 9.8, 10.5, -0.6, 5.6, 0, 0.5, MARBLE], ['S', 21.6, 24.45, -0.6, 5.6, 0, 0.35, MARBLE], ['S', 14.1, 14.55, -0.6, 5.3, 0, 0.3, 0x8f8a7e], ['S', 1.4, 9.8, 3.3, 3.75, 0, 0.25, 0xa9b0aa], ['S', 14.55, 21.6, 2.2, 2.7, 0, 0.2, 0xa7a294], ['S', 10.5, 14.1, 2.9, 3.2, 0, 0.2, 0x55524a], ['S', 12.6, 14.1, -0.6, 1.9, 0.06, 0.25, 0x8a7f68],
    ['S', 0, 24.45, 5.05, 5.6, 0, 0.6, 0xc9c2b4], ['S', 0.1, 24.4, 6.15, 6.3, 0, 3, TAN], ['S', 0.1, 24.4, 6.05, 6.95, 2.95, 3.15, TAN], ['S', 0.1, 12.6, 5.55, 6.05, 2.5, 3.1, 0xe4e0d8], ...[0.2, 12.3, 24.1].map((u) => ['S', u, u + 0.2, 5.95, 6.15, 0, 3, 0x8e8880]), ['S', 0, 24.49, B0 + 7 * B1, B0 + 7 * B1 + 0.5, -0.3, 1.2, 0xe9e6de],
  ],
  boards: [['S', 0.1, 12.25, 6.3, 6.95, 3.17, 'scallops', 0], ['S', 12.25, 24.4, 6.3, 6.95, 3.17, 'scallops', 0], ['S', 14.6, 21.5, 0, 2.2, 0.07, 'tags', 0], ['S', 9.95, 10.35, 1.5, 3, 0.52, 'lit', 1.2]],
  pictures: { scallops, tags, lit: [30, 100, (g, w, h) => { ground(g, w, h, '#5a4322'), (g.strokeStyle = '#ffd68a'), (g.lineWidth = 5), g.beginPath(), g.arc(15, 34, 10, 0, 7), g.arc(15, 62, 10, 0, 7), g.stroke(); }] },
  street: [['orange', 'S', 5.2, 3.6, 0.7], ['orange', 'S', 11.2, 3.6, 0.65]],
  glows: [['S', 3.8, 1.6, 4, 2.5, 1.9, 1.3], ['S', 7.6, 1.6, 4, 2.5, 1.9, 1.3]],
};

// ---- the white house with two rows of balconies and offices half under the ground
const WHITE = 0xf1efe9, C0 = 4.9, C1 = 3.3;
const iron = entrance('S', 7, 8.5, 3.55, { wood: 0x25231f, glass: 0.12, light: 0.8, jamb: 0xefece5, bars: false });
const green = 0x3f7d5c;
const offices = {
  name: 'nikis-vogatsikou-iosif-n white', at: AT, seed: 28345, levels: 7, gf: C0, fh: C1, back: 0, first: 1, paint: WHITE, slab: [0.3, 0xf4f2ed], worn: 0.08,
  ring: [[26.6, -15.5, 2], [23.7, -12.3, 2], [21.4, -14.4, 2], [18.2, -10.9, 2], [18.8, -10.4, 0], [7, 2.6, 1], [-3.9, -7.4, 0], [7.6, -19.7, 2], [8.3, -19.1, 2], [14.8, -26.2, 0]],
  frames: { S: { wall: 5 } }, storeys: { 5: [[1, 'blind'], [7.1, 'flats'], [8.4, 'blind'], [14.3, 'flats'], [14.79, 'blind']] }, flats: { rail: 'wall', iron: 0xf1efe9, cloth: green },
  plain: [['S', 0, null, -0.8, C0, 0, 0xf1efe9]],
  panes: [...iron.panes, ...[2.3, 4.6, 9.8, 12].flatMap((u) => [['S', u, u + 1.5, 2.35, 3.85, 0.05, BIG, 0, 2, 1], ['S', u, u + 1.6, 0.05, 1.15, 0.05, BIG, 0, 1]])],
  boxes: [...iron.boxes, ['S', 0.4, 6.4, -0.6, 2.05, 0, 0.04, 0xfaf8f3], ['S', 9.2, 14.3, -0.6, 2.05, 0, 0.04, 0xfaf8f3], ['S', 6.3, 7, -0.6, 3.6, 0, 0.35, 0xf1efe9], ['S', 8.5, 9.2, -0.6, 3.6, 0, 0.35, 0xf1efe9], ['S', 6.2, 9.3, 3.7, 4.05, 0, 0.45, 0xf4f2ed], ['S', 1.8, 6.3, 4, 4.15, 0, 0.12, 0xf4f2ed], ['S', 9.3, 14, 4, 4.15, 0, 0.12, 0xf4f2ed], ['S', 0, 14.79, C0 + 6 * C1 - 0.1, C0 + 6 * C1 + 0.9, -0.3, 0.5, 0xe7e4dc]],
  boards: [['S', 2.3, 6.3, 1.3, 1.75, 0.06, 'invite', 0], ['S', 9.6, 13.8, 1.3, 1.75, 0.06, 'strokes', 0], ['S', 4, 4.5, 3, 3.95, 0.14, 'swiss', 0], ...[2.3, 4.6, 9.8].map((u) => ['S', u, u + 1.5, 2.35, 3.85, 0.09, 'blind', 0])],
  pictures: {
    invite: [360, 42, (g, w, h) => { ground(g, w, h, '#faf8f3'), says(g, 'ΠΡΟΣΚΛΗΣΗ', w * 0.28, h / 2, w * 0.46, 'plain', 25, '#77736c', 400), says(g, 'tsaldaris', w * 0.76, h / 2, w * 0.42, 'plain', 30, '#262422'); }],
    strokes: [300, 32, (g, w, h) => { ground(g, w, h, '#faf8f3'), (g.strokeStyle = '#8d8982'), (g.lineWidth = 3), g.beginPath(); for (let k = 0; k < 15; k++) if (k !== 6) g.moveTo(10 + k * 19, 24), g.lineTo(13 + k * 19 + (k % 3) * 4, 8), g.lineTo(21 + k * 19, k % 2 ? 24 : 15); g.stroke(); }],
    swiss: [60, 110, (g, w, h) => { ground(g, w, h, '#f1efe9'), (g.fillStyle = '#c62a30'), g.beginPath(), g.moveTo(5, 5), g.lineTo(55, 5), g.lineTo(55, 70), g.quadraticCurveTo(50, 95, 30, 105), g.quadraticCurveTo(10, 95, 5, 70), g.fill(), (g.fillStyle = '#ffffff'), g.fillRect(24, 26, 12, 44), g.fillRect(12, 42, 36, 12); }],
    blind: [40, 40, (g, w, h) => { ground(g, w, h, '#8d8478'), (g.fillStyle = '#7d7569'); for (let y = 0; y < h; y += 4) g.fillRect(0, y, w, 1.5); }],
  },
  street: [['orange', 'S', 3.1, 3.6, 0.75], ['orange', 'S', 10.8, 3.6, 0.65]],
  glows: [['S', 4.4, 0.8, 2.6, 1.2, 1.2, 1]],
};

// ---- the house of Basilico: travertine pillars and glass balconies
const TRAV = 0xd6c6a8, D0 = 6.2, D1 = 3.06, GREY = 0x35312e;
const steel = entrance('S', 1.7, 5.2, 2.9, { wood: 0xb9bcbc, leaves: 3, glass: 0.06, light: 0, jamb: 0x4a4c48 });
const logo = (back, k) => (g, w, h) => { ground(g, w, h, back), (g.strokeStyle = '#6fa04a'), (g.lineWidth = 4 * k), g.beginPath(), g.moveTo(w * 0.2, h * 0.85), g.quadraticCurveTo(w * 0.42, h * 0.02, w * 0.8, h * 0.12), g.quadraticCurveTo(w * 0.78, h * 0.8, w * 0.28, h * 0.86), g.stroke(), says(g, 'BASILICO', w / 2, h * 0.52, w * 0.9, 'hand', h * 0.42, '#f1f0ea'); };
const basilico = {
  name: 'nikis-vogatsikou-iosif-n basilico', at: AT, seed: 28343, levels: 8, gf: D0, fh: D1, back: 0, first: 1, paint: 0xddd9d0, slab: [0.35, 0xe6e3dc],
  ring: [[18.6, 13.3, 1], [7, 2.6, 0], [18.8, -10.4, 2], [20.5, -8.9, 2], [23.7, -12.3, 2], [32.1, -4.4, 2], [28.8, -0.9, 2], [30.5, 0.6, 0]],
  frames: { S: { wall: 0 } }, storeys: { 0: [[1.3, 'blind'], [8.5, 'flats'], [15.78, 'flats']] }, flats: { rail: 'glass', iron: 0x7f8486, cloth: 0xc9c3b8 },
  plain: [['S', 0, null, -0.8, D0, 0, 0x4a4540], ['S', 0, 1.3, -0.8, D0, 0.02, 0xcfd3d6], ['S', 1.3, 6.3, 4.9, D0, 0.02, 0xd5cbb4]],
  panes: [...steel.panes, ['S', 1.7, 5.2, 3.15, 4.75, 0.05, BIG, 0, 1], ['S', 6.5, 8.8, 0.1, 3.1, 0.05, BIG, CAFE, 2], ['S', 9.8, 14.7, 0.1, 3.1, 0.05, BIG, CAFE, 4]],
  boxes: [...steel.boxes, ['S', 1.6, 5.3, 2.95, 3.15, 0, 0.25, 0x3c3e3b], ['S', 5.4, 6.4, -0.6, 4.9, 0, 0.45, TRAV], ['S', 8.85, 9.7, -0.6, 4.9, 0, 0.45, TRAV], ['S', 14.8, 15.78, -0.6, 4.9, 0, 0.45, TRAV], ['S', 6.4, 14.8, 3.1, 3.7, 0, 0.3, 0x2f2b28], ['S', 10.2, 12.9, 3.1, 4.05, 0.5, 0.65, GREY], ['S', 0, 15.78, D0 + 7 * D1, D0 + 7 * D1 + 0.5, -0.3, 1.2, 0xe6e3dc]],
  cloths: [['S', 5.6, 10.6, 5.6, 2.6, 1.3, GREY], ['S', 10.75, 15.75, 5.6, 2.6, 1.3, GREY]],
  boards: [['S', 10.25, 12.85, 3.13, 4.02, 0.67, 'sign', 0.9], ['S', 6.9, 9.3, 4.5, 5.35, 0, 'leaf', 0, 'cloth'], ['S', 12, 14.4, 4.5, 5.35, 0, 'leaf', 0, 'cloth']],
  pictures: { sign: [260, 90, logo('#35312e', 0.6)], leaf: [240, 96, logo('#35312e', 1)] },
  glows: [['S', 7.6, 1.6, 3, 2.4, 1.9, 1.2], ['S', 12, 1.6, 4, 2.4, 1.9, 1.2]],
};

// ---- the cream house of the café on the corner of Αγίου Ιωσήφ
const IVORY = 0xf6ead0, E0 = 6.5, E1 = 3.12;
const boca = {
  name: 'nikis-vogatsikou-iosif-n boca', at: AT, seed: 14807, levels: 7, gf: E0, fh: E1, back: 0, first: 1, paint: IVORY, slab: [0.3, 0xf4f0e6], worn: 0.05,
  ring: [[30.5, 0.6, 2], [33.5, -2.8, 0], [43.7, 6.5, 1], [29.5, 23.4, 1], [18.6, 13.3, 0]],
  frames: { S: { wall: 3 }, E: { wall: 2 } }, storeys: { 3: [[4.7, 'blind'], [14.2, 'flats'], [14.86, 'blind']] }, flats: { rail: 'bars', iron: 0xe4e2dc, cloth: 0xe6dfd0 },
  plain: [['S', 0, null, -0.8, E0, 0, 0xf6ead0], ['E', 0, null, -0.8, E0, 0, 0xf6ead0]],
  panes: [['S', 0.4, 14.4, 0.4, 2.7, 0.05, BIG, CAFE, 9], ['E', 0.4, 9, 0.4, 2.7, 0.05, BIG, CAFE, 5], ['E', 13.5, 15, 0, 2.6, 0.05, DOOR], ['E', 16.5, 20.5, 0.4, 2.6, 0.05, BIG, 0, 3], ...[1.8, 7.6, 11.4].map((u) => ['S', u, u + 1.6, 3.9, 5.5, 0.05, BIG, 0, 2, 1]), ...up(6, (k) => [['S', 1.9, 3.1, E0 + 0.9 + E1 * k, E0 + 2.3 + E1 * k, 0.05, BIG, 0, 1, k + 1]])],
  boxes: [['S', 0, 14.86, 3.1, 3.75, 0, 0.12, 0xf7f2e6], ['E', 0, 9.6, 3.1, 3.75, 0, 0.12, 0xf7f2e6], ...[0, 4.2, 8.6, 14.4].map((u) => ['S', u, u + 0.45, -0.6, 3.1, 0, 0.15, 0x3d3a30]), ['S', 0.4, 14.4, -0.6, 0.4, 0, 0.12, 0x4b4538], ['S', 0, 14.86, E0 + 6 * E1, E0 + 6 * E1 + 0.35, -0.3, 0.5, 0xf4f0e6]],
  cloths: [['S', 0, 14.8, 3.25, 2.3, 0.55, 0xddd2ba], ['E', 0.1, 9.6, 3.25, 1.6, 0.55, 0xddd2ba]],
  boards: [['S', 0.9, 1.9, 2.4, 2.7, 2.34, 'boca', 0.5]],
  pictures: { boca: [110, 34, (g, w, h) => { ground(g, w, h, '#1f1d1b'), says(g, 'BOCA', w / 2, h * 0.52, w * 0.7, 'plain', 22, '#f0ede4'); }] },
  street: [['orange', 'S', 0, 3.6, 0.65], ['orange', 'S', 5.2, 3.6, 0.95], ['orange', 'S', 11, 3.6, 0.8]],
  glows: [['S', 2.5, 1.5, 4, 2.4, 1.8, 1.2], ['S', 7.5, 1.5, 4, 2.4, 1.8, 1.2], ['S', 12.4, 1.5, 4, 2.4, 1.8, 1.2]],
};
export const PORTRAITS = { '22_28': { 14806: loggias, 28348: awning, 28345: offices, 28343: basilico, 14807: boca } };
