// 3ης Σεπτεμβρίου with Κεφαλληνίας. Measured on Mapillary 640144297696821, 1208936236471637, 808995757318965, 753864623163728 and 793407012243429 (June 2023), and on 617278233465611 and 602993478187327 (July 2022) for the shop.
// The 2022 photographs were taken nearer to the shop than the map says: what they show was scaled by 0.64, and by 0.41 for the bay, until storeys came out at 3.1 m.
import { BIG, OFFICE, ground, says } from './draw.js';

const AT = [-263, -2656];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const STEPS = 4;
/** Both houses turn the corner in a curve, which a ring only has as short chords. a, c, b: far end of wall 0, the corner, far end of wall 1. */
const curved = (a, c, b, r) => {
  const l0 = Math.hypot(a[0] - c[0], a[1] - c[1]), l1 = Math.hypot(b[0] - c[0], b[1] - c[1]);
  const along = [(a[0] - c[0]) / l0, (a[1] - c[1]) / l0], out = [(c[0] - b[0]) / l1, (c[1] - b[1]) / l1], pts = [];
  for (let k = 0; k <= STEPS; k++) { const t = (-Math.PI / 2) * (k / STEPS), u = r + r * Math.sin(t), o = -r + r * Math.cos(t); pts.push([c[0] + along[0] * u + out[0] * o, c[1] + along[1] * u + out[1] * o, 1]); }
  return { l0, l1, pts };
};
/** Frames on the chords of a balcony round the corner, since a rail only runs straight. */
const arc = (r, R, name) => Object.fromEntries([...Array(STEPS)].map((_, k) => {
  const p = (j) => { const t = (-Math.PI / 2) * (1 - j / STEPS); return [R * Math.sin(t), -r + R * Math.cos(t)]; };
  return [name + k, { wall: 0, from: p(k), to: p(k + 1) }];
}));
const chords = [0, 1, 2, 3];
let turn = 0;
/** Painted, because the WINDOW layer brings wall of its own round a small window. Every fourth has somebody at home at night. */
const window = (f, u0, u1, y0, y1, white, o = 0) => { const k = turn++ % 4; return { box: [f, u0 - 0.1, u1 + 0.1, y0 - 0.1, y1 + 0.1, o, o + 0.03, white], board: [f, u0, u1, y0, y1, o + 0.05, ['down', 'half', 'down', 'glass'][k], k === 3 ? 0.2 : 0] }; };
const sash = (share, slats, glass) => (g, w, h) => { ground(g, w, h, glass); (g.fillStyle = 'rgba(190,200,205,.18)'), g.fillRect(w * 0.12, 0, w * 0.22, h); (g.fillStyle = slats), g.fillRect(0, 0, w, h * share); (g.fillStyle = 'rgba(0,0,0,.28)'); for (let y = 3; y < h * share; y += 6) g.fillRect(0, y, w, 2); (g.fillStyle = '#a8a49b'), g.fillRect(w / 2 - 2, h * share, 4, h), g.fillRect(0, h * share - 3, w, 4); };
const SASHES = { down: [90, 100, sash(1, '#5b5148', '#22252a')], half: [90, 100, sash(0.45, '#96918a', '#22252a')], glass: [90, 100, sash(0.12, '#96918a', '#4a4842')] };
const scrawl = (g, x, y, w, h, col, thick, r) => { (g.strokeStyle = col), (g.lineWidth = thick), (g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y + h * r()); for (let k = 1; k < 9; k++) g.quadraticCurveTo(x + (w * (k - r())) / 8, y + h * r(), x + (w * k) / 8, y + h * r()); g.stroke(); };

// ---- the grey house
const GREY = 0x7d746c, BAND = 0x7f776e, FRAME = 0xd3cfc6, IRON = 0x8d8980;
const ra = 2, A = curved([-5.3, -20.3], [-10.3, 4.9], [-29.3, 1.2], ra), RA = ra + 1.1, floorA = [1, 2, 3, 4].map((k) => 4 + 3.05 * (k - 1)), topA = 16.2;
const winA = [
  ...[[1.6, 3.2], [5, 6.5]].map(([a, z]) => window('E', a, z, 1.9, 3.4, FRAME)), ...[[0.1, 1.5], [3, 4.6], [6.4, 7.9], [9.9, 11.7], [14, 15.6]].map(([a, z]) => window('S', a, z, 1.75, 3.3, FRAME)),
  ...floorA.flatMap((y, i) => [...[[1.5, 2.9], [4.5, 5.9]].map(([a, z]) => window('E', a, z, y + 0.3, y + 2.4, 0x9d9388)), ...[[8.4, 9.9], [12.2, 13.7], [16, 17.5], [20.4, 21.9]].map(([a, z]) => window('E', a, z, y + 0.9, y + 2.35, FRAME)),
    ...[[0.7, 2], [3.3, 4.7], [14, 15.5]].map(([a, z]) => window('S', a, z, y + 0.3, y + 2.4, 0x9d9388)), ...[[7.2, 8.7], [10.5, 12]].map(([a, z]) => window('S', a, z, y + 0.9, y + 2.35, FRAME))]),
];
const BACK = '#665e57';
function wild(g, w, h) {
  ground(g, w, h, BACK); const r = dice(23); (g.fillStyle = '#7d776d'), g.fillRect(0, h * 0.62, w, h * 0.38);
  for (const [x, a, back, line] of [[0, 0.17, '#4a4648', '#d8d4ce'], [0.19, 0.17, '#8d2f52', '#7fc0a0'], [0.39, 0.27, '#35321f', '#b3a13c'], [0.4, 0.58, '#2c6f9e', '#16283f']]) {
    const low = x === 0.4, y = low ? h * 0.62 : h * 0.06; (g.fillStyle = back), g.fillRect(w * x, y, w * a, low ? h * 0.3 : h * 0.56);
    for (let k = 0; k < 6; k++) scrawl(g, w * (x + (a * k) / 6) + 3, y + 5, w * (a / 7), low ? h * 0.2 : h * 0.44, line, low ? 5 : 8, r);
  }
}
const tags = (seed, foot) => (g, w, h) => { ground(g, w, h, BACK); const r = dice(seed); (g.fillStyle = '#98938a'), g.fillRect(0, h * foot, w, h); for (let k = 0; k < 6; k++) scrawl(g, w * (0.04 + 0.62 * r()), h * (0.05 + 0.6 * r()), w * 0.28, h * 0.24, ['#26242a', '#4a3a86', '#26242a', '#4d8ea6'][k % 4], 3, r); };
const bars = (g, w, h) => { ground(g, w, h, '#4b4a48'); (g.fillStyle = '#dedbd4'); for (let k = 0; k <= 11; k++) g.fillRect((w * k) / 11 - 4, 0, 8, h); g.fillRect(0, 0, w, 7), g.fillRect(0, h - 7, w, 7); };
const cellar = (g, w, h) => { ground(g, w, h, '#24221f'); (g.fillStyle = '#4b463e'); for (let x = 4; x < w; x += 10) g.fillRect(x, 0, 3, h); };
const portal = (g, w, h) => { ground(g, w, h, '#d6d0c2'); (g.fillStyle = '#7b7166'), g.fillRect(w * 0.13, h * 0.12, w * 0.74, h * 0.88), (g.fillStyle = '#1d1a18'), g.fillRect(w * 0.15, h * 0.14, w * 0.42, h * 0.86), (g.fillStyle = '#33291f'), g.fillRect(w * 0.64, h * 0.42, w * 0.15, h * 0.16); };
const dim = (g, w, h) => { ground(g, w, h, '#2b2a29'); const r = dice(8); for (let k = 0; k < 26; k++) (g.fillStyle = ['#5d564b', '#77705f', '#454b4c'][k % 3]), g.fillRect(w * r(), h * (0.3 + 0.55 * r()), 16, 12); (g.fillStyle = '#6d6961'), g.fillRect(0, 0, w, h * 0.13), g.fillRect(w * 0.62, 0, 6, h); };

const grey = {
  name: 'septemvriou-h3 grey', at: AT, seed: 20782, levels: 6, gf: 4, fh: 3.05, back: 1, first: 1, paint: GREY, slab: [0.25, BAND], worn: 0.45,
  ring: [[-5.3, -20.3, 1], ...A.pts, [-29.3, 1.2, 0], [-26.6, -12.5, 2], [-21.9, -11.5, 2], [-21.3, -14.6, 2], [-25, -15.3, 2], [-23.3, -23.9, 0]],
  frames: { E: { wall: 0, from: [-ra, 0], to: [A.l0 - ra, 0] }, S: { wall: STEPS + 1 }, ...Object.fromEntries(chords.map((k) => ['c' + k, { wall: k + 1 }])), ...arc(ra, RA, 'b') },
  storeys: { 0: [[A.l0 - ra, 'blind']], ...Object.fromEntries(chords.map((k) => [k + 1, [[2 * ra * Math.sin(Math.PI / 16), 'blind']]])), [STEPS + 1]: [[A.l1 - ra, 'blind']] },
  plain: [['E', ra, A.l0, -0.8, 4, 0, GREY, 0.45], ['S', 0, A.l1 - ra, -0.8, 4, 0, GREY, 0.5], ...chords.map((k) => ['c' + k, 0, null, -0.8, 4, 0, GREY, 0.4])],
  boxes: [
    ...winA.map((x) => x.box),
    ...floorA.flatMap((y) => [['E', ra, 6.8, y - 0.25, y + 0.28, 0, 1.1, BAND], ['S', 12.6, A.l1 - ra, y - 0.25, y + 0.28, 0, 1.1, BAND], ['S', 0, 5.3, y - 0.25, y + 0.28, 0, 1.1, BAND]]),
    ['E', ra, A.l0, topA - 0.2, topA + 0.15, 0, 1.15, BAND], ['S', 0, A.l1 - ra, topA - 0.2, topA + 0.15, 0, 1.15, BAND],
    ['E', 2, A.l0, -0.8, 0.8, 0, 0.04, 0xa19a8e], ['S', 15.9, 16.7, 2.7, 3.3, 0, 0.35, 0xd0cec6], ['S', 2.1, 2.8, 2.3, 2.85, 0, 0.35, 0xd0cec6], ['E', 18, 21.4, 2.75, 2.9, 0, 0.9, 0x5e5a55],
  ],
  rounds: [...floorA.map((y) => ['E', ra, -ra, RA, y - 0.25, y + 0.28, BAND, -90, 0]), ['E', ra, -ra, ra + 1.15, topA - 0.2, topA + 0.15, BAND, -90, 0]],
  rails: [...[...floorA.map((y) => y + 0.28), topA + 0.15].flatMap((y) => [['E', ra, 6.8, y, 0.68, 1.04, 'ornate', IRON], ['S', 12.6, A.l1 - ra, y, 0.68, 1.04, 'ornate', IRON], ['S', 0, 5.3, y, 0.68, 1.04, 'ornate', IRON], ...chords.map((k) => ['b' + k, 0, null, y, 0.68, -0.06, 'ornate', IRON])])],
  cloths: [['E', 2, 4.3, 12.85, 1.5, 1.1, 0xb9b5aa], ['E', 4.4, 6.7, 12.85, 1.5, 1.1, 0xc4c0b5]],
  boards: [
    ...winA.map((x) => x.board),
    ['E', 1.6, 3.2, 1.9, 3.4, 0.08, 'bars'], ['E', 5, 6.5, 1.9, 3.4, 0.08, 'bars'], ['S', 9.9, 11.7, 1.75, 3.3, 0.08, 'bars'],
    ['E', 9.3, 12.1, 0, 3.1, 0.07, 'portal'], ['E', 14.8, 16.2, 0, 2.6, 0.07, 'dim'], ['E', 18, 21.3, 0, 2.75, 0.07, 'dim'],
    ['S', 0, 12.6, 0.75, 1.6, 0.06, 'wild'], ['S', 12.6, A.l1 - ra, 0, 1.7, 0.06, 'tags'], ['c0', 0, null, 0, 2.4, 0.05, 'turn'], ['c2', 0, null, 0, 2.4, 0.05, 'turn'],
    ...[0.2, 3, 6.4, 9.9].map((u) => ['S', u, u + 1.4, 0.02, 0.72, 0.05, 'cellar']),
  ],
  pictures: { ...SASHES, wild: [700, 90, wild], tags: [400, 150, tags(31, 0.62)], turn: [80, 240, tags(77, 0.68)], bars: [170, 150, bars], cellar: [120, 60, cellar], portal: [250, 270, portal], dim: [240, 200, dim] },
  street: [
    ['clear', 'E', 3.1, 6, 1.5, 'tree'], ['clear', 'E', 12.6, 6, 1.5, 'tree'], ['plane', 'E', 4, 2.5, 0.7], ['plane', 'E', 12.6, 2.5, 0.9], ['plane', 'E', 17.6, 2.5, 1.1],
    ['plane', 'S', 2.1, 2.6, 0.6], ['plane', 'S', 9, 2.6, 1.2], ['bollard', 'E', 0.6, 2.9], ['bollard', 'E', 2.2, 2.9],
  ],
};

// ---- the motorcycle shop
const RENDER = 0x8f867b, SLAB = 0xb8b3a9, BLACK = 0x36373a, MARBLE = 0xd5d1c8;
const rb = 1.2, B = curved([24.6, 8.3], [8.6, 5.2], [11.3, -8.6], rb), RB = rb + 1.3, gfB = 4.75, floorB = [1, 2, 3, 4].map((k) => gfB + 3.1 * (k - 1)), topB = gfB + 12.4, OUT = 1.3;
const winB = floorB.flatMap((y, i) => [
  ...[[7.4, 9.15], [10.35, 12.1]].map(([a, z]) => window('N', a, z, y + 0.85, y + 2.4, FRAME, OUT)), ...[[2.1, 3.7], [4.5, 6], [13.6, 15.3]].map(([a, z]) => window('N', a, z, y + 0.14, y + 2.4, 0xb9b1a4)),
  ...[[1, 2.6], [5, 6.8]].map(([a, z]) => window('W', a, z, y + 0.85, y + 2.4, FRAME)), window('W', 9.8, 11.7, y + 0.14, y + 2.4, 0xb9b1a4),
]);
const logo = (g, x, y, size) => { g.save(), g.translate(x, y), g.rotate(-0.06), says(g, 'enduro', 0, 0, size * 4, 'plain', size, '#e9e7e3', 800), says(g, '-MX', size * 0.95, size * 0.72, size * 2, 'plain', size * 0.8, '#c22a24', 800), says(g, '.gr', size * 2.05, size * 0.72, size, 'plain', size * 0.55, '#e9e7e3'), g.restore(); };
const patches = (g, x, y, w, h, rows, r) => { for (let k = 0; k < rows; k++) (g.fillStyle = ['#b7c33a', '#d8d6d0', '#b5322c', '#e8e6e0', '#2f55a0'][k % 5]), g.fillRect(x, y + (h * k) / rows, w, (h / rows) * 0.72), scrawl(g, x + 3, y + (h * k) / rows + 2, w - 6, (h / rows) * 0.5, '#26272a', 1.5, r); };
const sign = (left) => (g, w, h) => { ground(g, w, h, '#17181a'); const r = dice(left ? 5 : 9); if (left) patches(g, w * 0.03, h * 0.12, w * 0.12, h * 0.76, 5, r); logo(g, w * (left ? 0.42 : 0.5), h * 0.36, h * 0.36); patches(g, w * 0.8, h * 0.15, w * 0.16, h * 0.6, 3, r); (g.fillStyle = '#c9c7c2'); for (let x = 0.26; x < 0.7; x += 0.03) g.fillRect(w * x, h * 0.86, w * 0.02, 3); };
const bend = (g, w, h) => { ground(g, w, h, '#17181a'); patches(g, w * 0.15, h * 0.14, w * 0.7, h * 0.7, 4, dice(12)); };
function arch(g, w, h) { // the real poster has a rider: here only the machine in its dust
  ground(g, w, h, '#2d2e31'); const m = w / 2, a = w * 0.44, spring = a + h * 0.02;
  const shape = (d, col) => { (g.fillStyle = col), g.beginPath(), g.moveTo(m - a + d, h), g.lineTo(m - a + d, spring), g.arc(m, spring, a - d, Math.PI, 0), g.lineTo(m + a - d, h), g.fill(); };
  shape(0, '#d8d4c9'), shape(w * 0.05, '#bfb9ac'), shape(w * 0.08, '#d8d4c9'), shape(w * 0.13, '#1b1c1e'); (g.strokeStyle = '#7a5a2a'), (g.lineWidth = w * 0.09), g.beginPath(), g.arc(m, spring, w * 0.16, Math.PI, 0), g.stroke();
  (g.fillStyle = '#d8d4c9'), g.fillRect(m - a, spring, 2 * a, h * 0.022); const x0 = m - a + w * 0.13, b = 2 * (a - w * 0.13); logo(g, m - w * 0.05, h * 0.36, w * 0.15);
  const dust = g.createLinearGradient(0, h * 0.45, 0, h * 0.93); dust.addColorStop(0, '#1b1c1e'), dust.addColorStop(0.45, '#8d7750'), dust.addColorStop(1, '#a8946c'), (g.fillStyle = dust), g.fillRect(x0, h * 0.45, b, h * 0.47);
  (g.strokeStyle = '#17181a'), (g.lineWidth = 5); for (const x of [0.42, 0.68]) g.beginPath(), g.arc(w * x, h * 0.78, w * 0.085, 0, 7), g.stroke(); (g.lineWidth = 9), g.beginPath(), g.moveTo(w * 0.42, h * 0.74), g.lineTo(w * 0.56, h * 0.71), g.lineTo(w * 0.68, h * 0.78), g.moveTo(w * 0.58, h * 0.71), g.lineTo(w * 0.62, h * 0.65), g.stroke();
  (g.fillStyle = '#c9b52c'), g.fillRect(w * 0.48, h * 0.7, w * 0.14, h * 0.02), (g.fillStyle = '#3a4668'), g.fillRect(x0, h * 0.92, b, h * 0.08);
}
const shutter = (g, w, h) => { ground(g, w, h, '#d8d4c9'); (g.fillStyle = '#87918c'), g.fillRect(w * 0.1, 0, w * 0.8, h); (g.fillStyle = '#69736f'); for (let y = 4; y < h; y += 8) g.fillRect(w * 0.1, y, w * 0.8, 2.5); };
const entry = (g, w, h) => { ground(g, w, h, '#d8d4c9'); (g.fillStyle = '#1b1c1d'), g.fillRect(w * 0.12, h * 0.02, w * 0.76, h * 0.98); (g.fillStyle = '#3a4144'), g.fillRect(w * 0.18, h * 0.06, w * 0.64, h * 0.86), (g.fillStyle = '#d9d6cf'), g.fillRect(w * 0.55, h * 0.42, w * 0.16, h * 0.08), (g.fillStyle = '#17181a'), g.fillRect(w * 0.48, 0, w * 0.04, h); };
const iron = (g, w, h) => { ground(g, w, h, '#ddd8cc'); (g.fillStyle = '#3f474a'), g.fillRect(w * 0.1, h * 0.05, w * 0.8, h * 0.95); (g.fillStyle = '#c9c5bb'), g.fillRect(w * 0.1, h * 0.36, w * 0.8, 7), g.fillRect(w * 0.48, h * 0.05, 6, h); (g.strokeStyle = '#d5d2ca'), (g.lineWidth = 3); for (let x = 0; x < 4; x++) for (let y = 0; y < 5; y++) g.beginPath(), g.arc(w * (0.2 + 0.2 * x), h * (0.45 + 0.115 * y), w * 0.075, (x + y) % 2 ? 0 : 2, (x + y) % 2 ? 4.6 : 6.6), g.stroke(); };
const scrawled = (g, w, h) => { ground(g, w, h, '#c9c3b5'); scrawl(g, w * 0.1, h * 0.2, w * 0.8, h * 0.6, '#2d2b2b', 4, dice(3)); };
const notice = (g, w, h) => { ground(g, w, h, '#dcd9d2'); (g.fillStyle = '#26282b'), g.fillRect(0, 0, w, h * 0.45); (g.fillStyle = '#8b4a44'); for (let y = 0.53; y < 0.95; y += 0.09) g.fillRect(w * 0.1, h * y, w * 0.78, 5); };
const doorway = (g, w, h) => { ground(g, w, h, '#8d867b'); (g.fillStyle = '#1c1b1b'), g.fillRect(w * 0.1, h * 0.05, w * 0.8, h * 0.95); (g.fillStyle = '#3b3a38'), g.fillRect(w * 0.48, h * 0.05, 5, h); };

const shop = {
  name: 'septemvriou-h3 enduro', at: AT, seed: 18508, levels: 6, gf: gfB, fh: 3.1, back: 1, first: 1, paint: RENDER, slab: [0.2, SLAB], worn: 0.2,
  ring: [[24.6, 8.3, 1], ...B.pts, [11.3, -8.6, 0], [21.5, -6.6, 2], [21.2, -4.7, 2], [27, -3.6, 0]],
  frames: { N: { wall: 0, from: [-rb, 0], to: [B.l0 - rb, 0] }, W: { wall: STEPS + 1 }, ...Object.fromEntries(chords.map((k) => ['c' + k, { wall: k + 1 }])), ...arc(rb, RB, 'b') },
  storeys: { 0: [[B.l0 - rb, 'blind']], ...Object.fromEntries(chords.map((k) => [k + 1, [[2 * rb * Math.sin(Math.PI / 16), 'blind']]])), [STEPS + 1]: [[B.l1 - rb, 'blind']] },
  plain: [['N', rb, 12.1, -0.8, gfB, 0, BLACK, 0.3], ['N', 12.1, B.l0, -0.8, gfB, 0, 0xd2ccbe, 0], ['W', 0, 6.2, -0.8, gfB, 0, 0x8f887d], ['W', 6.2, 10.3, -0.8, gfB, 0, 0xc9b48c], ['W', 10.3, B.l1 - rb, -0.8, gfB, 0, BLACK, 0.3], ...chords.map((k) => ['c' + k, 0, null, -0.8, gfB, 0, BLACK, 0.3])],
  panes: [['W', 7.9, 9.8, 0.9, 2.5, 0.05, BIG, OFFICE]],
  boxes: [
    ['N', 6.6, 12.8, gfB, topB, 0, OUT, RENDER], ...winB.map((x) => x.box),
    ...floorB.flatMap((y) => [['N', rb, 6.6, y - 0.2, y + 0.1, 0, 1.3, SLAB], ['N', 12.8, B.l0, y - 0.2, y + 0.1, 0, 1.2, SLAB], ['W', 9, B.l1 - rb, y - 0.2, y + 0.1, 0, 1.3, SLAB]]),
    ['N', rb, B.l0, topB - 0.15, topB + 0.15, 0, 1.4, SLAB], ['W', 0, B.l1 - rb, topB - 0.15, topB + 0.15, 0, 1.4, SLAB],
    ['N', rb, 12.1, -0.8, 1.15, 0, 0.04, MARBLE], ['W', 10.3, B.l1 - rb, -0.8, 1.15, 0, 0.04, MARBLE], ...chords.map((k) => ['c' + k, 0, 2 * rb * Math.sin(Math.PI / 16), -0.8, 1.15, 0, 0.04, MARBLE]),
    ['W', 9.6, 10.4, floorB[0] + 2.45, floorB[0] + 2.85, 0, 0.35, 0xd0cec6],
  ],
  rounds: [...floorB.map((y) => ['N', rb, -rb, RB, y - 0.2, y + 0.1, SLAB, -90, 0]), ['N', rb, -rb, rb + 1.4, topB - 0.15, topB + 0.15, SLAB, -90, 0]],
  rails: [...floorB.map((y) => y + 0.1), topB + 0.15].flatMap((y) => [['N', rb, 6.6, y, 0.85, 1.24, 'ornate', 0xbab6ad], ['N', 12.8, B.l0, y, 0.85, 1.14, 'ornate', 0xbab6ad], ['W', 9, B.l1 - rb, y, 0.85, 1.24, 'ornate', 0xbab6ad], ...chords.map((k) => ['b' + k, 0, null, y, 0.85, -0.06, 'ornate', 0xbab6ad])]),
  cloths: [['W', 9.2, 12, floorB[2] - 0.25, 1.6, 1.1, 0x2b56a8], ['N', 1.4, 4, floorB[2] - 0.25, 1.6, 1.2, 0xc9c4b6], ['N', 4.3, 6.4, floorB[2] - 0.25, 1.5, 0.9, 0xc9c4b6], ['W', 7.4, 10, 3.5, 1.3, 0.9, 0x2557ad]],
  boards: [
    ...winB.map((x) => x.board),
    ['N', rb, 5.1, 3.3, 4.5, 0.1, 'sign', 0.15], ['W', 10.35, B.l1 - rb, 3.3, 4.5, 0.1, 'side', 0.15], ...chords.map((k) => ['c' + k, 0, null, 3.3, 4.5, 0.1, 'bend', 0.1]),
    ['N', 2.6, 4.6, 0, 3.28, 0.07, 'shutter'], ['N', 6.2, 8.2, 0.02, 4.15, 0.07, 'arch'], ['N', 9.8, 11.8, 0.02, 4.15, 0.07, 'arch'], ['N', 12.3, 13.6, 1, 2.3, 0.05, 'scrawled'], ['N', 13.8, 15.6, 0, 3.7, 0.07, 'iron'],
    ['W', 11.1, 12.5, 0, 3.28, 0.07, 'entry', 0.05], ['W', 2, 3.4, 0, 2.9, 0.06, 'doorway'], ['W', 4.6, 5.8, 0, 2.9, 0.06, 'doorway'], ['W', 6.4, 7.35, 1.7, 3.5, 0.08, 'notice'],
  ],
  pictures: { ...SASHES, sign: [480, 148, sign(true)], side: [310, 144, sign(false)], bend: [56, 140, bend], shutter: [180, 290, shutter], arch: [200, 413, arch], scrawled: [130, 130, scrawled], iron: [180, 370, iron], entry: [140, 320, entry], notice: [100, 180, notice], doorway: [110, 230, doorway] },
  glows: [['W', 11.8, 1.2, 2.4, 1.8, 1.9, 0.8]],
  street: [['clear', 'W', 4.9, 3.9, 1.5, 'tree'], ['clear', 'W', 14.4, 4, 1.5, 'tree'], ['plane', 'W', 4.8, 3, 1.1], ['orange', 'W', 9.3, 3, 1.1], ['bollard', 'W', 12.8, 3.2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_16': { 20782: grey }, '17_16': { 18508: shop } };
