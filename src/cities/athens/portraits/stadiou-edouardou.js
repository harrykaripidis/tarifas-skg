// Σταδίου with Εδουάρδου Λω and Χρήστου Λαδά, measured on panoramas of 2022 and 2025 (Mapillary 748157694358090, 1403517391329137, 3337627493061670, 1373961674528475, 840362272225641, 1147186830543808, 1201118481952394,
// 426216876287682, 657637372248856, 794200988399640, 454008063198560, 444063984461041).
// The Bank of Greece across the street is one of the famous buildings.
import { BIG, CAFE, OFFICE, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [-183, -355];
/** The sky in broad panes. The bays of the wall shader have small brown windows there, so most windows are boards, and one in three stays a bay that has light at night. */
const lit = (i, k) => (i * 5 + k * 7) % 3 === 0;
const sky = (panes) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#9dbbd6'), f.addColorStop(0.5, '#5f82a3'), f.addColorStop(1, '#2f4356'), ground(g, w, h, '#6d8ba6'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  g.strokeStyle = '#2a3036', g.lineWidth = 5, g.strokeRect(0, 0, w, h), (g.fillStyle = '#2a3036'); for (let k = 1; k < panes; k++) g.fillRect((w * k) / panes - 2, 0, 4, h);
};
/** One more layer of the wall shader: a band of office windows. */
const BAND = 6;
const row = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

/* Σταδίου 24, with the bookshop Ιανός under it */
const WHITE = 0xe4e4e1, CELL = 20.11 / 6, floor = (k) => 5.1 + k * 3.1;
const ianos = {
  name: 'stadiou-edouardou ianos', at: AT, seed: 3760, levels: 9, gf: 5.1, fh: 3.1, back: 0, first: 9, style: 5, paint: WHITE,
  ring: [[-7.6, -62.2, 2], [-4.5, -57.7, 2], [-0.9, -60.2, 2], [-3.9, -64.7, 0], [14.6, -77, 2], [25.8, -60.3, 2], [7.1, -47.8, 2], [4.5, -51.6, 2], [1.3, -49.5, 2], [3.9, -45.7, 0], [-11.5, -35.4, 1], [-22.7, -52.1, 0]],
  frames: { S: { wall: 10 }, in: { wall: 10, from: [0, -2.6], to: [20.11, -2.6] }, left: { wall: 10, from: [0.05, 0], to: [0.05, -2.6] }, right: { wall: 10, from: [20.06, -2.6], to: [20.06, 0] } },
  storeys: { 10: [[20.11, 'blind']] },
  plain: [['in', 0, null, -1.7, 5.1, 0, 0x171615], ['left', 0, null, -1.7, 5.1, 0, 0xcfcdc8], ['right', 0, null, -1.7, 5.1, 0, 0xcfcdc8], ...row(8, (k) => [['S', 0, 20.11, floor(k) + 0.85, floor(k) + 1.5, 0.02, 0x8f9b99]])],
  panes: [...row(8, (k) => row(6, (i) => (lit(i, k) ? [['S', i * CELL + 0.2, (i + 1) * CELL - 0.2, floor(k) + 1.6, floor(k) + 2.95, 0.04, BIG, OFFICE, 2, k + 1]] : []))), ['in', 0.4, 7.9, -0.8, 3.5, 0.04, BIG, CAFE, 4], ['in', 9.6, 13, -0.7, 3.5, 0.04, BIG, SMALL, 2], ['in', 13.1, 15.8, -0.7, 3.5, 0.04, BIG, CAFE, 2], ['in', 16, 19.8, -0.6, 3.5, 0.04, BIG, SMALL, 1]],
  boxes: [...row(7, (k) => { const u = Math.min(19.71, Math.max(0, k * CELL - 0.2)); return [['S', u, u + 0.4, 5.1, 29.7, 0, 0.34, 0xf0f0ed]]; }), ...row(8, (k) => [['S', 0, 20.11, floor(k) - 0.1, floor(k) + 0.8, 0, 0.2, 0xe9e9e6], ['S', 0, 20.11, floor(k) + 1.48, floor(k) + 1.6, 0, 0.26, 0xf0f0ed]]), ['S', 0, 20.11, 29.7, 30.1, 0, 0.45, 0xf0f0ed],
    ...[[0, 0.8], [8, 9.25], [19.2, 20.11]].map(([a, z]) => ['S', a, z, -1.7, 5.02, -0.95, 0, 0xd8d6d1])],
  floors: [['S', [[0, 0], [20.11, 0], [20.11, -2.6], [0, -2.6]], 4.99, false, 0xb8aea0]],
  boards: [...row(8, (k) => row(6, (i) => (lit(i, k) ? [] : [['S', i * CELL + 0.2, (i + 1) * CELL - 0.2, floor(k) + 1.6, floor(k) + 2.95, 0.05, 'glass']]))), ['in', 9.7, 11, 1.5, 3, 0.07, 'medal', 0.3], ['in', 12.05, 12.95, -0.5, 3.4, 0.07, 'letters', 0.6], ['in', 16.2, 19.6, 0.9, 1.4, 0.07, 'plate', 0.4], ['in', 0.5, 2.7, -0.4, 2, 0.07, 'board', 0.2]],
  pictures: {
    glass: [120, 54, sky(2)],
    // the head on the window of the bookshop
    medal: [120, 138, (g, w, h) => { ground(g, w, h, '#22211f'); (g.fillStyle = '#d9d6cd'), g.beginPath(), g.arc(w / 2, h / 2, w * 0.44, 0, 7), g.fill(), (g.fillStyle = '#4b4843'), g.beginPath(), g.ellipse(w / 2, h * 0.47, w * 0.18, h * 0.21, 0, 0, 7), g.fill(), g.beginPath(), g.arc(w / 2, h * 0.92, w * 0.28, Math.PI, 0), g.fill(), (g.fillStyle = '#b9b5aa'), g.beginPath(), g.ellipse(w * 0.53, h * 0.5, w * 0.11, h * 0.15, 0, 0, 7), g.fill(); }],
    letters: [104, 450, (g, w, h) => { ground(g, w, h, '#1b1b1a'), g.save(), g.translate(w / 2, h / 2), g.rotate(-Math.PI / 2), says(g, 'IANOS', 0, 4, h * 0.94, 'plain', 118, '#f2f1ec', 500), g.restore(); }],
    plate: plate(306, 45, '#1b1b1a', [['ΒΙΒΛΙΟΠΩΛΕΙΟ', 0.54, 'plain', 27, '#e9e7e0']]),
    board: [180, 196, (g, w, h) => { ground(g, w, h, '#141413'); (g.fillStyle = '#d8d5cc'); const r = dice(9); for (const [y, s] of [[0.12, 11], [0.24, 17], [0.46, 7], [0.55, 7], [0.64, 7], [0.8, 15]]) for (let x = 0.12; x < 0.86; x += 0.06 + 0.05 * r()) g.fillRect(w * x, h * y, w * 0.045, s); }],
  },
  glows: [['S', 4, -1, 3.2, 1.8, 1.7, 1.4], ['S', 11.5, -1, 3.2, 2.2, 2.1, 1.9], ['S', 17.8, -1, 3.2, 2.2, 2.1, 1.9]],
};

/* Σταδίου 22, the hotel ΝΥΧ */
const SNOW = 0xe9e8e5, VEIN = 0x83817f, level = (k) => 5.9 + k * 3, BAYS = row(6, (k) => [3.6 + k * 3.55]), SIDE = row(9, (k) => [3.6 + k * 4.05]);
/** Grey marble with fine veins that lie almost flat, in slabs. */
const marble = (g, w, h) => { const r = dice(31); ground(g, w, h, '#83817f'); for (let k = 0; k < h / 5; k++) { g.strokeStyle = ['rgba(168,166,162,.3)', 'rgba(92,91,92,.28)', 'rgba(150,147,143,.35)'][k % 3], g.lineWidth = 0.8 + 2 * r(); const y = h * r(), d = 6 * (r() - 0.3); g.beginPath(), g.moveTo(0, y), g.bezierCurveTo(w * 0.3, y - d, w * 0.6, y + d * 0.4, w, y - d * 1.5), g.stroke(); } for (const y of [0.2, 0.4, 0.6, 0.8]) (g.fillStyle = 'rgba(60,59,60,.35)'), g.fillRect(0, h * y, w, 1.5); };
const nyx = {
  name: 'stadiou-edouardou nyx', at: AT, seed: 3757, levels: 9, gf: 5.9, fh: 3, back: 0, first: 9, style: 5, paint: SNOW,
  ring: [[7.8, -48.3, 2], [12.5, -41.3, 2], [21.2, -47.1, 2], [17.8, -52.2, 2], [26.1, -57.7, 2], [41, -35.6, 1], [7.8, -13.4, 1], [6.4, -15.4, 1], [3.4, -13.4, 1], [-11.5, -35.4, 0]],
  frames: { L: { wall: 5 }, K: { wall: 6 }, J: { wall: 7 }, S: { wall: 8 }, in: { wall: 8, from: [0, -2.5], to: [26.57, -2.5] }, left: { wall: 8, from: [0.05, 0], to: [0.05, -2.5] }, right: { wall: 8, from: [26.52, -2.5], to: [26.52, 0] } },
  storeys: { 5: [[39.94, 'blind']], 6: [[2.44, 'blind']], 7: [[3.61, 'blind']], 8: [[26.57, 'blind']] },
  plain: [['in', 0, null, -1.8, 5, 0, VEIN], ['left', 0, null, -1.8, 5, 0, VEIN], ['right', 0, null, -1.8, 5, 0, VEIN], ['S', 0, null, 4.9, 5.9, 0, VEIN], ['J', 0, null, -1.5, 5.9, 0, VEIN], ['K', 0, null, -1.5, 5.9, 0, VEIN], ['L', 0, null, -1.5, 5.9, 0, VEIN],
    ...row(8, (k) => [['S', 1.85, 23.1, level(k) + 0.35, level(k) + 2.9, 0.02, 0xc4c5c5]])],
  panes: [
    ...row(8, (k) => [...BAYS.filter((u, i) => lit(i, k)).map((u) => ['S', u - 0.85, u + 0.85, level(k) + 0.55, level(k) + 2.6, 0.05, BIG, OFFICE, 1, k + 1]), ['S', 24.1, 25.2, level(k) + 0.6, level(k) + 2.3, 0.05, BIG, OFFICE, 1, k + 1], ['K', 0.6, 1.8, level(k) + 0.6, level(k) + 2.3, 0.05, BIG, OFFICE, 1, k + 1], ...SIDE.map((u) => ['L', u - 0.6, u + 0.6, level(k) + 0.6, level(k) + 2.3, 0.05, BIG, OFFICE, 1, k + 1])]),
    ['in', 3.2, 5.4, -0.9, 3.8, 0.05, BIG, OFFICE], ['in', 7, 9.2, -0.8, 3.8, 0.05, BIG, CAFE], ['in', 14.4, 16.8, -0.6, 3.8, 0.05, BIG, CAFE], ['in', 18.4, 19.6, -0.6, 3.8, 0.05, SHOP, OFFICE], ['in', 21.6, 22.7, -0.5, 3.8, 0.05, SHOP, OFFICE], ['in', 23.6, 25.2, -0.4, 3.8, 0.05, BIG, OFFICE],
    ...[4, 11, 18, 25, 32].map((u) => ['L', u, u + 3, 0.2, 3.9, 0.05, BIG, OFFICE, 2]),
  ],
  boxes: [
    // three fins between two windows, on floors that stand out as far
    ...BAYS.flatMap((u, i) => [-1.72, -1.42, 1.18, 1.48].filter((d) => i || d > -2).map((d) => ['S', u + d, u + d + 0.13, 5.9, 29.9, 0, 0.75, 0xf4f3f0])), ...row(9, (k) => [['S', 1.75, 23.2, level(k) - 0.14, level(k) + 0.16, 0, 0.82, 0xf4f3f0]]),
    ['S', 0, 0.3, 5.9, 29.9, 0, 0.3, 0xf4f3f0], ...SIDE.flatMap((u) => [-1.15, -0.85, 0.72, 1.02].map((d) => ['L', u + d, u + d + 0.13, 5.9, 29.9, 0, 0.3, 0xf4f3f0])), ...row(9, (k) => [['L', 0, 39.94, level(k) - 0.08, level(k) + 0.08, 0, 0.36, 0xf4f3f0]]),
    ['S', 0, 26.57, 5.65, 5.95, 0, 0.9, 0xf4f3f0], ['S', 0, 26.57, 4.75, 4.95, -0.4, 0.55, 0xefeeea], ['L', 0, 39.94, 5.4, 5.8, 0, 0.35, 0xf4f3f0], ['L', 0, 39.94, 29.6, 30, 0, 0.8, 0xf4f3f0],
    ...[0, 2.1, 5.75, 9.45, 13.1, 16.8, 20.45, 24.1, 25.57].map((u) => ['S', u, u + 1, -1.8, 4.75, -1, 0, VEIN]), ['S', 0.45, 1.5, 14, 26.2, 0, 0.35, 0x17181c], ['S', 9.6, 16.6, 4.98, 5.62, 0, 0.7, 0x1a1a1b],
  ],
  floors: [['S', [[0, 0], [26.57, 0], [26.57, -2.5], [0, -2.5]], 4.7, false, 0xc9c6c0]],
  boards: [
    ...row(8, (k) => BAYS.flatMap((u, i) => (lit(i, k) ? [] : [['S', u - 0.85, u + 0.85, level(k) + 0.55, level(k) + 2.6, 0.06, 'glass']]))),
    ['S', 0.47, 1.48, 14.05, 26.15, 0.37, 'tall', 0.6], ['S', 9.65, 16.55, 5, 5.6, 0.73, 'name', 0.6], ['in', 10.6, 13.2, -0.8, 3.8, 0.05, 'gold', 0.8],
    ...[2.1, 5.75, 9.45, 13.1, 16.8, 20.45, 24.1].map((u) => ['S', u + 0.02, u + 0.98, -1.2, 4.7, 0.03, 'marble']), ['J', 0.02, 3.59, -0.9, 5.2, 0.03, 'veins'], ['K', 0.02, 2.42, -0.9, 5.2, 0.03, 'veins'], ['J', 1.15, 2.45, -1, 4.5, 0.06, 'open'], ['K', 0.08, 1.4, -1, 4.7, 0.06, 'dark'],
  ],
  pictures: {
    glass: [80, 96, sky(2)], marble: [70, 410, marble], veins: [240, 330, marble],
    tall: [66, 780, (g, w, h) => { ground(g, w, h, '#17181c'); ['N', 'Y', 'X'].forEach((c, k) => says(g, c, w / 2, h * (0.09 + 0.2 * k), w, 'plain', 62, '#f2f1ee', 500)); [...'HOTEL'].forEach((c, k) => says(g, c, w / 2, h * (0.68 + 0.058 * k), w, 'plain', 32, '#f2f1ee', 600)); }],
    name: [690, 60, (g, w, h) => { ground(g, w, h, '#1a1a1b'), says(g, 'NYX', w * 0.09, h * 0.54, w * 0.14, 'plain', 48, '#f2f1ee', 600), says(g, 'ESPERIA PALACE', w * 0.4, h * 0.54, w * 0.42, 'plain', 32, '#f2f1ee', 600); }],
    // the passage behind the pillar at the corner, and the pane next to it
    open: [80, 200, (g, w, h) => { ground(g, w, h, '#1d1a18'); (g.fillStyle = '#4a4643'), g.fillRect(w * 0.7, h * 0.3, w * 0.3, h * 0.7), (g.fillStyle = '#7a5c36'), g.beginPath(), g.arc(w * 0.4, h * 0.08, 4, 0, 7), g.fill(); }],
    dark: [90, 300, (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#2c2b2a'), f.addColorStop(0.5, '#5d5a57'), f.addColorStop(1, '#262423'), ground(g, w, h, '#33312f'), (g.fillStyle = f), g.fillRect(3, 3, w - 6, h - 6), (g.fillStyle = '#5a3a2a'), g.fillRect(0, h * 0.78, w, h * 0.22), (g.fillStyle = '#2a1d17'), g.fillRect(0, h * 0.88, w, 5); }],
    // doors behind a golden screen
    gold: [156, 276, (g, w, h) => { ground(g, w, h, '#2a1c0e'); const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#f0b04a'), f.addColorStop(1, '#a8661f'), (g.fillStyle = f), g.fillRect(w * 0.06, h * 0.05, w * 0.88, h * 0.93); g.strokeStyle = '#4a2c10', g.lineWidth = 3; for (let y = 0.1; y < 0.95; y += 0.07) for (let x = 0.14; x < 0.9; x += 0.12) g.strokeRect(w * x, h * y, w * 0.08, h * 0.045); (g.fillStyle = '#1e140b'), g.fillRect(w * 0.48, 0, w * 0.04, h), g.fillRect(w * 0.24, h * 0.3, w * 0.52, h * 0.7), (g.fillStyle = '#e4a64a'), g.fillRect(w * 0.28, h * 0.33, w * 0.2, h * 0.67), g.fillRect(w * 0.52, h * 0.33, w * 0.2, h * 0.67); }],
  },
  glows: [['S', 11.9, -0.6, 3.6, 2.6, 1.8, 0.8], ['S', 8, -0.6, 3, 2.2, 1.9, 1.4], ['S', 15.6, -0.6, 3, 2.4, 1.8, 1]],
};

/* Σταδίου 17, a tall block of grey marble on pillars, empty on the ground floor */
const ASH = 0xb1aeaa, STRIP = 0x9f9c99, up = (k) => 5.9 + k * 2.95, HALLS = { S: [13.42, 3], L: [22.56, 5] };
const spray = (seed, inks) => (g, w, h) => {
  const r = dice(seed); ground(g, w, h, '#75756f'); (g.fillStyle = '#5b5b57'); for (let y = 0; y < h; y += 8) g.fillRect(0, y, w, 3);
  g.lineCap = g.lineJoin = 'round'; for (let k = 0; k < 6; k++) { g.strokeStyle = inks[k % inks.length], g.lineWidth = 3 + 4 * r(); let x = w * (0.05 + 0.15 * k), y = h * (0.45 + 0.3 * r()); g.beginPath(), g.moveTo(x, y); for (let q = 0; q < 5; q++) { const X = x + w * (0.1 * r() - 0.02), Y = h * (0.35 + 0.5 * r()); g.quadraticCurveTo(x + 12, Y, X, Y), (x = X); } g.stroke(); }
};
const block = {
  name: 'stadiou-edouardou block', at: AT, seed: 8434, levels: 9, gf: 5.9, fh: 2.95, back: 0, first: 9, style: 5, paint: ASH,
  ring: [[2.2, 25.5, 0], [-15.6, 38.4, 2], [-17.9, 35.3, 2], [-21.9, 38.1, 0], [-29.5, 27.5, 1], [-11.2, 14.3, 1], [-9.2, 17, 1], [-5.2, 14.3, 1]],
  frames: { L: { wall: 4 }, M: { wall: 5 }, N: { wall: 6 }, S: { wall: 7 }, Si: { wall: 7, from: [0, -2.8], to: [12, -2.8] }, Ni: { wall: 7, from: [12, -2.8], to: [12, -6.4] }, Mi: { wall: 7, from: [12, -6.4], to: [14.2, -6.4] }, Li: { wall: 4, from: [1.6, -2.6], to: [22.56, -2.6] }, left: { wall: 7, from: [0.05, 0], to: [0.05, -2.8] }, right: { wall: 4, from: [22.5, -2.6], to: [22.5, 0] } },
  storeys: { 4: [[22.56, 'blind']], 5: [[3.36, 'blind']], 6: [[4.83, 'blind']], 7: [[13.42, 'blind']] },
  plain: [...['Si', 'Ni', 'Mi', 'Li', 'left', 'right'].map((f) => [f, 0, null, -1.3, 5.9, 0, 0x3f3e3c]), ...Object.entries(HALLS).flatMap(([f, [l]]) => row(8, (k) => [[f, 0, l, up(k) + 0.32, up(k) + 1.05, 0.03, 0x7f8c8c]]))],
  panes: [...Object.entries(HALLS).flatMap(([f, [l, n]]) => row(8, (k) => [[f, 0, l, up(k) + 1.15, up(k) + 2.75, 0.04, BAND, 0, n, k + 1]])), ...row(8, (k) => [['N', 0.25, 1.35, up(k) + 1, up(k) + 2.7, 0.04, BIG, OFFICE, 1, k + 1]]), ['Si', 0.4, 11.8, 3, 5.4, 0.05, BIG, OFFICE, 4], ['Ni', 0.2, 3.4, 3, 5.4, 0.05, BIG, OFFICE, 1], ['Mi', 0.1, 2.1, 3, 5.4, 0.05, BIG, OFFICE, 1], ['Li', 0.3, 20.6, 3, 5.4, 0.05, BIG, OFFICE, 6]],
  boxes: [
    // two strips of marble at every pillar, from the ground to the roof
    ...Object.entries(HALLS).flatMap(([f, [l, n]]) => row(n + 1, (k) => { const u = Math.min(l - 1.05, Math.max(0, (k * l) / n - 0.52)); return [[f, u, u + 0.46, -1.3, 29.9, -0.4, 0.42, STRIP], [f, u + 0.58, u + 1.04, -1.3, 29.9, -0.4, 0.42, STRIP]]; })),
    ...Object.entries(HALLS).flatMap(([f, [l]]) => row(8, (k) => [[f, 0, l, up(k) - 0.15, up(k) + 0.3, 0, 0.2, 0xbdbab6], [f, 0, l, up(k) + 1.05, up(k) + 1.15, 0, 0.16, 0xc7c5c1]])), ...Object.entries(HALLS).map(([f, [l]]) => [f, 0, l, 29.3, 29.7, 0, 0.25, 0xbdbab6]),
    ['Mi', -0.4, 2.7, 2.75, 2.95, 0, 0.9, 0xa8522e], ['Ni', 0, 3.7, 2.75, 2.95, 0, 0.7, 0x77736d], ['Si', 0, 12, 2.7, 2.95, 0, 0.5, 0x77736d], ['Li', 0, 20.9, 2.7, 2.95, 0, 0.4, 0x77736d],
  ],
  floors: [['S', [[0, 0], [13.42, 0], [13.42, -2.85], [0, -2.85]], 5.86, false, 0x1f3947], ['S', [[11.9, -2.85], [13.42, -2.85], [13.42, -6.5], [11.9, -6.5]], 5.86, false, 0x1f3947], ['S', [[13.42, -4.83], [16.7, -4.83], [16.7, -6.5], [13.42, -6.5]], 5.86, false, 0x1f3947], ['L', [[0, 0], [22.56, 0], [22.56, -2.65], [0, -2.65]], 5.85, false, 0x1f3947]],
  boards: [['Si', 0.5, 4, -1, 2.65, 0.05, 'one'], ['Si', 4.3, 7.8, -1, 2.65, 0.05, 'plain'], ['Si', 8.1, 11.6, -1, 2.65, 0.05, 'two'], ['Ni', 0.1, 3.5, -1, 2.7, 0.05, 'three'], ['Mi', 0.05, 2.15, -1, 2.7, 0.05, 'plain'], ['Li', 0.4, 3.9, -1, 2.65, 0.05, 'two'], ['Li', 4.6, 8.1, -1, 2.65, 0.05, 'plain'], ['Li', 9, 12.5, -1, 2.65, 0.05, 'three'], ['Li', 13.3, 16.8, -1, 2.65, 0.05, 'plain'], ['Li', 17.2, 20.7, -1, 2.65, 0.05, 'one']],
  pictures: { one: [210, 200, spray(5, ['#1c1d20', '#3b6fa8'])], two: [210, 200, spray(23, ['#e8e6e0', '#1c1d20'])], three: [210, 200, spray(71, ['#7a2f45', '#24262a', '#e0ddd5'])], plain: [120, 120, (g, w, h) => { ground(g, w, h, '#6a6965'); (g.fillStyle = '#4f4e4b'); for (let y = 0; y < h; y += 5) g.fillRect(0, y, w, 2); }] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_25': { 3760: ianos, 3757: nyx, 8434: block } };
