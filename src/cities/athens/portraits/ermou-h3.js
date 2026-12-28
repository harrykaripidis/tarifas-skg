// Ερμού in Γκάζι: the low orange cava and the tower with the painted caryatids behind it. Measured on Mapillary 698122513157593, 835942145993463, 674960772237047 and 1200096761449349 (December 2025), and on 642035487836336 and 626696326189180 (June 2023) for the café under the tower.
// The map has the tower's side wall as a party wall, but the cava is so low that all of the painting shows above it.
import { BIG, CAFE, ground, says } from './draw.js';

const AT = [-1075, -180];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

/** Tools of a painter for one panel of the wall; places run from 0 to 1 over the panel. */
const brush = (g, x0, y0, w, h) => {
  const X = (x) => x0 + x * w, Y = (y) => y0 + y * h;
  const path = (p, shut) => {
    const n = p.length, mid = (a, b) => [X((a[0] + b[0]) / 2), Y((a[1] + b[1]) / 2)]; g.beginPath();
    if (shut) { g.moveTo(...mid(p[n - 1], p[0])); for (let k = 0; k < n; k++) g.quadraticCurveTo(X(p[k][0]), Y(p[k][1]), ...mid(p[k], p[(k + 1) % n])); g.closePath(); } else { g.moveTo(X(p[0][0]), Y(p[0][1])); for (let k = 1; k < n - 1; k++) g.quadraticCurveTo(X(p[k][0]), Y(p[k][1]), ...mid(p[k], p[k + 1])); g.lineTo(X(p[n - 1][0]), Y(p[n - 1][1])); }
  };
  return {
    blot: (p, a, b = a) => { path(p, true); const xs = p.map((q) => q[0]), f = g.createLinearGradient(X(Math.min(...xs)), 0, X(Math.max(...xs)), 0); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fill(); },
    line: (p, col, wide) => { path(p, false), (g.strokeStyle = col), (g.lineWidth = wide), (g.lineCap = 'round'), g.stroke(); },
  };
};
/** One of the standing figures: seen only as a long fall of folds. */
function figure(g, x, w, h, seed) {
  const r = dice(seed); g.save(), g.beginPath(), g.rect(x, 0, w, h), g.clip(); const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#6d6d6e'), f.addColorStop(0.3, '#a9a9a8'), f.addColorStop(1, '#dad9d5'), (g.fillStyle = f), g.fillRect(x, 0, w, h);
  const b = brush(g, x, 0, w, h);
  b.blot([[0.05, 0.03], [0.95, 0.0], [0.85, 0.1], [0.2, 0.12]], '#48484a', '#8b8b8b'), b.blot([[0.35, 0.1], [0.7, 0.1], [0.74, 0.2], [0.52, 0.25], [0.32, 0.2]], '#c9c8c5', '#5b5b5d');
  b.blot([[0.3, 0.22], [0.75, 0.22], [0.95, 0.36], [0.86, 0.62], [0.9, 0.9], [0.5, 0.96], [0.14, 0.88], [0.2, 0.6], [0.08, 0.36]], '#bdbcb9', '#58585b');
  for (let k = 0; k < 13; k++) { const u = 0.16 + 0.056 * k, s = 0.05 * (r() - 0.5); b.line([[u + s, 0.27 + 0.1 * r()], [u - s, 0.5], [u + 0.04 * s, 0.7], [u + s, 0.84 + 0.1 * r()]], k % 3 === 1 ? '#e4e3df' : ['#3b3b3e', '#6c6c6e', '#4b4b4d'][k % 3], 2 + 4 * r()); }
  b.line([[0.16, 0.42], [0.5, 0.48], [0.86, 0.41]], '#38383a', 5), b.line([[0.18, 0.4], [0.5, 0.455], [0.84, 0.39]], '#d8d7d3', 4); g.restore();
}
/** The big head with the capital on it, looking left, a blue tear under the eye. */
function head(g, x, w, h) {
  g.save(), g.beginPath(), g.rect(x, 0, w, h), g.clip(); const f = g.createLinearGradient(x, h * 0.75, x + w, 0); f.addColorStop(0, '#dddcd8'), f.addColorStop(0.5, '#b4b3b1'), f.addColorStop(0.8, '#4c4b4e'), f.addColorStop(1, '#2b2a2d'), (g.fillStyle = f), g.fillRect(x, 0, w, h);
  const b = brush(g, x, 0, w, h);
  b.blot([[-0.1, -0.05], [1.1, -0.1], [1.1, 0.06], [0.7, 0.1], [0.1, 0.13], [-0.1, 0.12]], '#77767a', '#29282b');
  b.blot([[0.02, 0.15], [0.45, 0.1], [0.86, 0.12], [0.84, 0.2], [0.66, 0.27], [0.3, 0.29], [0.1, 0.24]], '#a9a8a6', '#343336');
  for (let k = 0; k < 4; k++) b.line([[0.06 + 0.04 * k, 0.17 + 0.03 * k], [0.4, 0.165 + 0.033 * k], [0.82 - 0.04 * k, 0.14 + 0.034 * k]], k % 2 ? '#d5d4d0' : '#39383b', 5);
  for (let k = 0; k < 9; k++) b.line([[0.12 + 0.075 * k, 0.18], [0.15 + 0.068 * k, 0.25]], '#4a494c', 3);
  b.blot([[0.36, 0.5], [0.62, 0.44], [0.7, 0.6], [0.76, 0.68], [0.4, 0.72], [0.38, 0.62]], '#8d8c8b', '#3b3a3d');
  b.blot([[0.23, 0.31], [0.4, 0.27], [0.6, 0.32], [0.64, 0.46], [0.54, 0.56], [0.36, 0.595], [0.26, 0.57], [0.25, 0.53], [0.22, 0.51], [0.24, 0.485], [0.18, 0.465], [0.22, 0.4]], '#d0cfcb', '#67666a');
  b.blot([[0.18, 0.32], [0.3, 0.26], [0.55, 0.26], [0.72, 0.33], [0.74, 0.47], [0.66, 0.57], [0.57, 0.5], [0.56, 0.4], [0.42, 0.345], [0.24, 0.365]], '#6d6c6e', '#2b2a2d');
  const r = dice(29); for (let k = 0; k < 90; k++) { const t = (k % 45) / 44, u = 0.2 + 0.5 * Math.min(1, t * 1.5) + 0.04 * (r() - 0.5), v = 0.33 - 0.04 * Math.sin(t * 4) + Math.max(0, t - 0.55) * 0.5 + 0.05 * (r() - 0.5); b.line([[u, v], [u + 0.045, v - 0.018], [u + 0.05, v + 0.02], [u + 0.015, v + 0.024]], ['#b9b8b5', '#232225', '#77767a', '#39383b'][k % 4], 3); }
  b.blot([[0.23, 0.39], [0.32, 0.385], [0.41, 0.405], [0.38, 0.445], [0.29, 0.45], [0.245, 0.43]], '#7b7a7c', '#98979a'), b.blot([[0.4, 0.42], [0.54, 0.41], [0.56, 0.52], [0.44, 0.58], [0.38, 0.55], [0.44, 0.49]], '#a3a2a1', '#4d4c4f'), b.line([[0.24, 0.4], [0.3, 0.385], [0.39, 0.4]], '#4a494c', 5), b.blot([[0.265, 0.422], [0.315, 0.412], [0.36, 0.428], [0.315, 0.437]], '#c9c8c5', '#a3a2a1'), b.line([[0.26, 0.422], [0.31, 0.41], [0.365, 0.427]], '#2f2e31', 3), b.blot([[0.245, 0.565], [0.34, 0.575], [0.4, 0.6], [0.34, 0.61]], '#77767a', '#4d4c4f'), b.line([[0.225, 0.41], [0.2, 0.455], [0.24, 0.478]], '#77767a', 4), b.line([[0.235, 0.52], [0.28, 0.515], [0.325, 0.525]], '#3b3a3d', 5), b.line([[0.27, 0.56], [0.34, 0.575], [0.46, 0.55], [0.53, 0.49]], '#737275', 6);
  b.line([[0.31, 0.43], [0.305, 0.47], [0.315, 0.5]], '#3f9ed6', 6), b.line([[0.335, 0.43], [0.34, 0.46]], '#58b2e2', 5);
  b.blot([[0.02, 0.8], [0.12, 0.69], [0.36, 0.64], [0.55, 0.68], [0.78, 0.58], [1.02, 0.62], [1.06, 0.84], [0.86, 0.93], [0.7, 0.87], [0.5, 0.92], [0.3, 0.83], [0.12, 0.86]], '#c3c2bf', '#59585b');
  for (let k = 0; k < 17; k++) { const u = 0.1 + 0.055 * k; b.line([[u + 0.05, 0.67 + 0.03 * Math.sin(k)], [u + 0.015, 0.75], [u + 0.05 * Math.sin(k * 2), 0.82 + 0.05 * r()]], ['#38373a', '#e2e1dd', '#6b6a6d'][k % 3], 4 + 4 * r()); }
  b.line([[0.36, 0.66], [0.46, 0.75], [0.62, 0.73], [0.76, 0.6]], '#302f32', 7), b.line([[0.34, 0.68], [0.46, 0.775], [0.64, 0.75], [0.79, 0.61]], '#dcdbd7', 5);
  for (let k = 0; k < 8; k++) b.line([[0.5 + 0.06 * k, 0.86], [0.5 + 0.06 * k, 0.89 + 0.05 * r()]], '#77767a', 4);
  g.restore();
}
function mural(g, w, h) {
  ground(g, w, h, '#cdbb8e'); figure(g, 0, w * 0.235, h, 5), figure(g, w * 0.335, w * 0.13, h, 11), head(g, w * 0.535, w * 0.465, h);
  // the two light wells between the painted panels
  for (const [a, z] of [[0.235, 0.335], [0.465, 0.535]]) { (g.fillStyle = '#8f8160'), g.fillRect(w * a, 0, w * 0.014, h), (g.fillStyle = '#b9a77b'), g.fillRect(w * (z - 0.02), 0, w * 0.02, h); (g.fillStyle = '#8d9498'), g.fillRect(w * (a + 0.02), h * 0.06, 6, h * 0.94); }
  for (let k = 0; k < 4; k++) (g.fillStyle = '#efeadd'), g.fillRect(w * 0.272, h * (0.08 + 0.27 * k), w * 0.042, h * 0.13), (g.fillStyle = '#3f474a'), g.fillRect(w * 0.278, h * (0.09 + 0.27 * k), w * 0.03, h * 0.11);
  (g.fillStyle = '#4f9fd0'), g.fillRect(w * 0.44, 0, w * 0.045, h * 0.05);
}

const SALMON = '#d8835f';
/** A window of the cava: green bars round dark glass, bottles behind. */
function bottles(g, w, h) {
  ground(g, w, h, '#1c211c'); const r = dice(7), f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#46524f'), f.addColorStop(0.5, '#20211f'), f.addColorStop(1, '#3a2620'), (g.fillStyle = f), g.fillRect(12, 12, w - 24, h - 20);
  for (let y = 0; y < 4; y++) { const v = h * (0.44 + 0.14 * y); (g.fillStyle = '#76603f'), g.fillRect(16, v, w - 32, 4); for (let x = 20; x < w - 24; x += 11) (g.fillStyle = ['#2a3a28', '#4b2226', '#6f6040', '#20281c', '#5a5850'][Math.floor(r() * 5)]), g.fillRect(x, v - 22, 7, 22), g.fillRect(x + 2, v - 29, 3, 8); }
  (g.strokeStyle = '#3f5638'), (g.lineWidth = 8), g.strokeRect(10, 10, w - 20, h - 16), g.beginPath(), g.moveTo(10, h * 0.23), g.lineTo(w - 10, h * 0.23), g.stroke(), (g.lineWidth = 4), g.beginPath(); for (const t of [0.33, 0.66]) g.moveTo(w * t, 10), g.lineTo(w * t, h * 0.23); g.stroke();
  (g.fillStyle = 'rgba(215,228,230,.13)'), g.beginPath(), g.moveTo(w * 0.15, h), g.lineTo(w * 0.5, h * 0.24), g.lineTo(w * 0.72, h * 0.24), g.lineTo(w * 0.4, h), g.fill();
}
/** Doors of the cava; the wide one at the west end is bright green, the other stands open. */
const door = (col, open) => (g, w, h) => {
  ground(g, w, h, '#191c18'); (g.fillStyle = col), g.fillRect(8, 8, w - 16, h - 8); const n = open ? 2 : 4, b = (w - 28) / n;
  for (let k = 0; k < n; k++) { const x = 14 + b * k; (g.fillStyle = '#28352c'), g.fillRect(x + 4, 16, b - 8, h * 0.15), g.fillRect(x + 6, h * 0.27, b - 12, h * (open ? 0.7 : 0.44)); if (!open) (g.fillStyle = 'rgba(190,225,170,.35)'), g.fillRect(x + 10, h * 0.3, b * 0.25, h * 0.36), (g.strokeStyle = '#1f4a1c'), (g.lineWidth = 3), g.strokeRect(x + 8, h * 0.76, b - 16, h * 0.18); }
  (g.fillStyle = '#1a2a18'), g.fillRect(w / 2 - 1.5, h * 0.24, 3, h);
};
function nektar(g, w, h) { ground(g, w, h, SALMON); says(g, 'cava', w * 0.5, h * 0.18, w * 0.4, 'plain', h * 0.25, '#30231f', 800), says(g, 'NEKTAR', w * 0.5, h * 0.55, w * 0.94, 'plain', h * 0.47, '#30231f', 900), (g.fillStyle = '#5c3a2d'); for (let k = 0; k < 6; k++) g.fillRect(w * (0.37 + 0.045 * k), h * (0.85 + 0.02 * (k % 2)), w * 0.03, h * 0.05); }
function badge(g, w, h) { ground(g, w, h, SALMON); (g.fillStyle = '#26262a'), g.beginPath(), g.arc(w / 2, h / 2, w * 0.47, 0, 7), g.fill(), (g.strokeStyle = '#e8e2d6'), (g.lineWidth = 2), g.beginPath(), g.arc(w / 2, h / 2, w * 0.41, 0, 7), g.stroke(), says(g, 'NEKTAR', w / 2, h / 2, w * 0.72, 'plain', h * 0.24, '#e8e2d6', 800); }
/** One bay of the glazed upper floor, with the plants behind it. */
function glass(g, w, h) {
  const f = g.createLinearGradient(0, 0, w, h), r = dice(13); f.addColorStop(0, '#30383a'), f.addColorStop(0.55, '#5f615c'), f.addColorStop(1, '#2f3535'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  for (let k = 0; k < 9; k++) { const x = w * (0.05 + 0.105 * k + 0.05 * r()), top = h * (0.25 + 0.35 * r()); (g.lineWidth = 3); for (let j = 0; j < 16; j++) (g.strokeStyle = ['#34472e', '#4f6640', '#283624'][j % 3]), g.beginPath(), g.moveTo(x, h * 0.95 - (h * 0.95 - top) * (j / 18)), g.lineTo(x + 34 * (r() - 0.5), top + (h * 0.75 - top) * r()), g.stroke(); }
  (g.fillStyle = '#24282a'), g.fillRect(w / 2 - 3, 0, 6, h), g.fillRect(0, h - 6, w, 6);
}
function flag(g, w, h) { ground(g, w, h, '#eef0f2'); (g.fillStyle = '#2c5da8'); const s = h / 9; for (let k = 0; k < 9; k += 2) g.fillRect(0, k * s, w, s); g.fillRect(0, 0, 5 * s, 5 * s), (g.fillStyle = '#eef0f2'), g.fillRect(2 * s, 0, s, 5 * s), g.fillRect(0, 2 * s, 5 * s, s); }

const ORANGE = 0xd8835f, BLACK = 0x2a2d2f;
const windows = [[3.9, 6.3], [7.5, 9.9], [11.2, 13.6], [14.9, 17.3]], bays = [0, 1, 2, 3, 4];
const cava = {
  name: 'ermou-h3 cava', at: AT, seed: 6815, levels: 2, gf: 4.4, fh: 2, back: 0, first: 9, paint: 0x55585a, slab: [0.12, 0x3a3d3f], flats: { rail: 'none', cloth: false },
  ring: [[-4.6, 0.2, 1], [17.4, 2.9, 0], [16.1, 12.2, 2], [4.1, 11.2, 0], [-0.6, 10.2, 0], [-0.5, 6.7, 0]],
  frames: { N: { wall: 0 }, S: { wall: 2 } },
  storeys: { 0: [[22.21, 'blind']], 2: [[11.98, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.4, 0, ORANGE], ['S', 0, null, -0.8, 4.4, 0, 0xd8c08c]],
  boxes: [
    ['N', 0, 22.16, 4.2, 4.42, 0, 0.12, 0xc97654], ['N', 0, 22.16, 3.05, 3.13, 0, 0.05, 0xcf7b58],
    ['N', -0.1, 22.25, 6.05, 6.45, 0, 0.3, BLACK], ...[0, 4.42, 8.84, 13.26, 17.68, 22].map((u) => ['N', u, u + 0.2, 4.42, 6.05, 0, 0.14, BLACK]),
    // downpipes with their hoppers
    ...[3.3, 17.75].flatMap((u) => [['N', u, u + 0.1, -0.2, 3.5, 0, 0.12, BLACK], ['N', u - 0.1, u + 0.2, 3.5, 3.75, 0, 0.22, BLACK]]),
    ...[6.9, 10.5, 14.2, 21.2].map((u) => ['N', u - 0.1, u + 0.1, 2.5, 2.72, 0, 0.25, 0x24211f]),
  ],
  boards: [
    ['N', 0.9, 2.8, 0, 3, 0.06, 'way', 0.1], ...windows.map(([a, z]) => ['N', a, z, 0.15, 3, 0.06, 'bottles', 0.12]), ['N', 18.3, 20.9, 0, 3.05, 0.06, 'green', 0.08],
    ['N', 9.3, 11.9, 3.2, 4.1, 0.07, 'nektar'], ['N', 0.15, 0.75, 1.9, 2.5, 0.07, 'badge'], ['N', 21.4, 22, 1.7, 2.3, 0.07, 'badge'],
    ...bays.map((k) => ['N', 4.42 * k + 0.2, 4.42 * k + 4.42, 4.42, 6.05, 0.05, 'glass', 0.06]), ['N', 20.6, 21.9, 4.45, 5.4, 0.36, 'flag'],
  ],
  pictures: { way: [170, 270, door('#3a5230', true)], green: [286, 335, door('#2f6b24', false)], bottles: [240, 285, bottles], nektar: [286, 99, nektar], badge: [70, 70, badge], glass: [360, 139, glass], flag: [104, 76, flag] },
  street: [2, 5, 8, 11, 14, 17, 20].map((u) => ['clear', 'N', u, 2, 1.6]), // the photographs show no posts and no scooters here
  glows: [['N', 1.8, 1.2, 2.6, 2, 1.7, 1.1], ['N', 10.5, 1.2, 4, 2, 1.8, 1.2]],
};

const CREAM = 0xe6d6a8, PALE = 0xece4cd, floors = [0, 1, 2, 3].map((k) => 4.5 + 3.05 * k);
const sash = (g, w, h) => { ground(g, w, h, '#e4dcc4'); (g.fillStyle = '#f4f3ee'), g.fillRect(11, 11, w - 22, h - 18); for (const x of [17, w / 2 + 3]) { const f = g.createLinearGradient(0, 17, 0, h - 14); f.addColorStop(0, '#59656c'), f.addColorStop(1, '#2c3439'), (g.fillStyle = f), g.fillRect(x, 17, w / 2 - 20, h - 31); } };
/** Every upper floor has the same window: those the game makes sit too small in their surrounds. */
const lights = (side, u, wide) => ({ boards: floors.map((y) => [side, u - 0.15, u + wide + 0.15, y + 0.75, y + 2.5, 0.05, 'sash']) });
const all = [lights('C', 0.35, 1.2), lights('W', 0.8, 1.3), lights('W', 4, 1.3), lights('B', 1.2, 1.3), lights('B', 4.4, 1.3)];
const tower = {
  name: 'ermou-h3 tower', at: AT, seed: 6819, levels: 5, gf: 4.5, fh: 3.05, back: 0, first: 9, paint: CREAM, slab: [0.15, 0xd3c08f], flats: { rail: 'none', cloth: false },
  ring: [[-6.4, -2.6, 0], [-0.5, 6.7, 0], [-0.6, 10.2, 0], [-5.9, 13.9, 2], [-7.7, 14.5, 2], [-12.6, 2.2, 1], [-8.2, -2.8, 1]],
  frames: { M: { wall: 0 }, B: { wall: 4 }, E: { wall: 3 }, W: { wall: 5 }, C: { wall: 6 } },
  storeys: { 3: [[1.87, 'blind']], 4: [[13.27, 'blind']], 5: [[6.66, 'blind']], 6: [[1.89, 'blind']] },
  plain: [['W', 0, null, -0.8, 4.5, 0, 0xd9c9a0], ['C', 0, null, -0.8, 4.5, 0, 0xd9c9a0], ['B', 0, null, -0.8, 4.5, 0, 0xd9c48f], ['E', 0, null, -0.8, 4.5, 0, 0xd9c48f]],
  panes: [['W', 0.5, 3, 0, 2.9, 0.05, BIG, CAFE], ['W', 3.5, 6.2, 0, 2.9, 0.05, BIG, CAFE], ['B', 0.6, 4.6, 0, 2.9, 0.05, BIG, CAFE, 2]],
  boxes: [
    // the side wall below the painting shows wherever the cava does not cover it
    ['M', 7.6, 11, -0.8, 6.25, 0, 0.05, 0xd2cfc6],
    // the bay goes round the corner and ends in the middle of the front
    ...floors.flatMap((y) => [['C', 0, 2, y - 0.12, y + 0.16, 0, 0.28, 0xe2d1a2], ['W', -0.1, 3.5, y - 0.12, y + 0.16, 0, 0.28, 0xe2d1a2], ['W', 3.5, 6.66, y - 0.06, y + 0.08, 0, 0.1, 0xe2d1a2]]),
    ['C', 0, 2, 16.45, 16.75, 0, 0.35, PALE], ['W', -0.12, 6.75, 16.45, 16.75, 0, 0.35, PALE], ['B', 0, 13.27, 16.46, 16.74, 0, 0.2, PALE],
  ],
  rails: [['C', 0, 1.89, 16.75, 1, 0.1, 'bars', BLACK], ['W', 0, 6.66, 16.75, 1, 0.1, 'bars', BLACK]],
  cloths: [['W', 0.2, 6.5, 3.9, 2.4, 0.9, 0xe4dfd2], ['B', 0.2, 5.2, 3.9, 2.4, 0.9, 0xe4dfd2]],
  boards: [...all.flatMap((a) => a.boards), ['M', 0.02, 10.98, 6.2, 16.7, 0.06, 'mural']],
  pictures: { mural: [690, 660, mural], sash: [120, 131, sash] },
  glows: [['W', 3.3, 1.4, 3, 2.4, 2, 1.1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '13_26': { 6815: cava, 6819: tower } };
