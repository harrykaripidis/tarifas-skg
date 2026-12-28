// Αχαρνών, the round department store of glass brick. Measured on Mapillary 1454790785040733, 3415756821980393, 837800420896437, 410772374461103, 462578855823801 and 1087484895466123 (August 2022).
// The storeys draw back in a fan towards the north, which a ring cannot do: the ring is that of the top storey, and what stands out below it is built on frames.
import { ground, says } from './draw.js';

const AT = [-522, -4877];
const WHITE = 0xdad6cb, BAND = 0xe6e3da, STAIN = 0xcbc6b9;
const Y = [4.2, 8.6, 13, 17.4], TOP = 21.8;
/** The map sets the house as low as the lowest ground under it, and Αχαρνών lies this much higher: all heights here are from the pavement of the avenue. */
const G = 1.7, lift = (list, ...at) => list.map((one) => one.map((v, k) => (at.includes(k) ? v + G : v)));

const F0 = [-1.2, 7.1], F1 = [5.1, -18.9], N1 = [-26, -30], LONG = Math.hypot(F1[0] - F0[0], F1[1] - F0[1]);
const e = [(F1[0] - F0[0]) / LONG, (F1[1] - F0[1]) / LONG], n = [-e[1], e[0]];
const uo = ([x, z]) => [(x - F0[0]) * e[0] + (z - F0[1]) * e[1], (x - F0[0]) * n[0] + (z - F0[1]) * n[1]];
const north = (m) => { const l = Math.hypot(N1[0] - F1[0], N1[1] - F1[1]); return uo([F1[0] + ((N1[0] - F1[0]) * m) / l, F1[1] + ((N1[1] - F1[1]) * m) / l]); };
const third = [[0, 0], [14, 0], [21, -1.2], north(4.2)], fourth = [[0, 0], [10, -1.5], [19, -4.5], north(9.5)];
const far = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
const inXZ = ([u, o]) => [F0[0] + e[0] * u + n[0] * o, F0[1] + e[1] * u + n[1] * o], P = fourth.map(inXZ);
const R = far(P[3], N1), e3 = [(N1[0] - P[3][0]) / R, (N1[1] - P[3][1]) / R], byN = ([x, z]) => [(x - P[3][0]) * e3[0] + (z - P[3][1]) * e3[1], -(x - P[3][0]) * e3[1] + (z - P[3][1]) * e3[0]];
const on = (from, to) => ({ wall: 3, from: byN(inXZ(from)), to: byN(inXZ(to)) });

const lattice = (wide) => (g, w, h) => {
  ground(g, w, h, '#4a5150'); const m = w / wide, c = 0.36 * m;
  for (let x = 0, k = 0; x < w; x += c, k++) for (let y = 0, j = 0; y < h; y += c, j++) (g.fillStyle = ['#59615f', '#424948', '#6a716d', '#4c5452'][(k * 7 + j * 5 + ((k * j) % 3)) % 4]), g.fillRect(x, y, c, c * 0.6);
  g.fillStyle = '#c3bfb3'; for (let x = 0; x < w; x += c) g.fillRect(x, 0, c * 0.24, h); for (let y = 0; y < h; y += c) g.fillRect(0, y, w, c * 0.24);
  g.fillRect(0, h - 3, w, 3), g.fillRect(w - 3, 0, 3, h);
};

const HUES = ['#2f8fc4', '#5cb531', '#c04aa6', '#e8622c', '#a53fa8'];
function banner(g, w, h) {
  ground(g, w, h, '#eeeeea'); const m = w / 3.8;
  for (let j = 0; j < 9; j++) for (let k = 0; k < 4; k++) {
    g.save(), g.translate(w * (0.14 + 0.24 * k), h * (0.06 + 0.11 * j) + (k % 2) * m * 0.35), g.rotate(((k * 5 + j * 3) % 7) * 0.22 - 0.66);
    says(g, 'JUMBO'[(k * 2 + j * 3) % 5], 0, 0, m, 'plain', m * 0.72, HUES[(k + j * 2) % 5], 900), (g.strokeStyle = g.fillStyle), (g.lineWidth = m * 0.13), (g.lineJoin = 'round'), g.strokeText('JUMBO'[(k * 2 + j * 3) % 5], 0, 0), g.restore();
  }
}
/** Fat letters like balloons. They are drawn as strokes with round ends: no type of the game is so swollen. */
const balloon = (hue, dark, strokes, holes = [], strip) => (g, w, h) => {
  lattice((w / h) * 6.3)(g, w, h), (g.fillStyle = '#dcd8cd'), g.fillRect(0, h * 0.47, w, h * 0.09); // a board hides the wall behind it, so the wall is on it
  if (strip) (g.fillStyle = '#eeeeea'), g.fillRect(w * strip[0], 0, w * (strip[1] - strip[0]), h);
  g.lineCap = g.lineJoin = 'round';
  for (const [col, fat] of [[dark, 0.42], [hue, 0.37]]) { (g.strokeStyle = col), (g.lineWidth = w * fat); g.beginPath(); for (const s of strokes) s.forEach(([x, y], k) => (k ? g.lineTo(w * x, h * y) : g.moveTo(w * x, h * y))); g.stroke(); }
  g.fillStyle = dark; for (const [x, y, a, b] of holes) g.beginPath(), g.ellipse(w * x, h * y, w * a, h * b, 0, 0, 7), g.fill();
};
const ring = Array.from({ length: 17 }, (_, k) => [0.5 + 0.29 * Math.cos((k * Math.PI) / 8), 0.5 + 0.32 * Math.sin((k * Math.PI) / 8)]);

/** Show windows with film on them: [metres to, colour, figure or hand] and the white bars between. */
const show = (wide, parts) => (g, w, h) => {
  const m = w / wide; ground(g, w, h, '#23282a'); let a = 0;
  for (const [to, col, what] of parts) {
    const x = a * m, b = (to - a) * m, y = h * 0.17; (g.fillStyle = col), g.fillRect(x, y, b, h - y);
    (g.fillStyle = 'rgba(255,255,255,.10)'), g.beginPath(), g.moveTo(x + b * 0.2, h), g.lineTo(x + b * 0.5, y), g.lineTo(x + b * 0.7, y), g.lineTo(x + b * 0.4, h), g.fill();
    const cx = x + b / 2, s = h * 0.9;
    if (what === 'figure') {
      (g.strokeStyle = '#8f9894'), (g.lineWidth = s * 0.05), (g.lineCap = 'round'), g.beginPath(), g.moveTo(cx - s * 0.2, h * 0.7), g.quadraticCurveTo(cx - s * 0.42, h * 0.72, cx - s * 0.4, h * 0.42), g.moveTo(cx + s * 0.2, h * 0.6), g.quadraticCurveTo(cx + s * 0.4, h * 0.7, cx + s * 0.34, h), g.stroke();
      (g.fillStyle = '#a3aaa5'), g.beginPath(), g.moveTo(cx - s * 0.2, h * 0.4), g.lineTo(cx + s * 0.2, h * 0.4), g.lineTo(cx + s * 0.28, h), g.lineTo(cx - s * 0.28, h), g.fill();
      for (const d of [-0.13, 0.13]) (g.fillStyle = '#a3aaa5'), g.beginPath(), g.arc(cx + d * s, h * 0.33, s * 0.09, 0, 7), g.fill(), (g.fillStyle = '#e9ebe6'), g.beginPath(), g.arc(cx + d * s, h * 0.32, s * 0.06, 0, 7), g.fill(), (g.fillStyle = '#2a2d2d'), g.beginPath(), g.arc(cx + d * s, h * 0.33, s * 0.028, 0, 7), g.fill();
      (g.fillStyle = '#4a2f33'), g.beginPath(), g.arc(cx, h * 0.47, s * 0.13, 0, Math.PI), g.fill();
      for (let k = 0; k < 14; k++) (g.fillStyle = HUES[k % 5]), g.fillRect(cx - s * 0.2 + ((k * 37) % 40) * s * 0.0095, h * (0.68 + 0.075 * (k % 4)), s * 0.045, s * 0.045);
      (g.fillStyle = '#e4e6e1'), g.fillRect(cx - s * 0.17, h * 0.745, s * 0.34, s * 0.12), [...'JUMBO'].forEach((c, k) => says(g, c, cx + (k - 2) * s * 0.062, h * 0.8, s, 'plain', s * 0.11, HUES[k], 900));
    } else if (what === 'hand') (g.strokeStyle = '#9aa29d'), (g.lineWidth = s * 0.055), (g.lineCap = 'round'), g.beginPath(), g.moveTo(x, h * 0.5), g.quadraticCurveTo(x + b * 0.4, h * 0.5, x + b * 0.6, h * 0.68), g.moveTo(x + b * 0.6, h * 0.68), g.lineTo(x + b * 0.8, h * 0.72), g.stroke();
    else if (what === 'cash') { (g.fillStyle = '#b3202c'), g.fillRect(x + b * 0.08, h * 0.15, b * 0.84, h * 0.8), (g.fillStyle = '#1d2030'), g.fillRect(x + b * 0.13, h * 0.19, b * 0.74, h * 0.73), (g.fillStyle = '#8d9499'), g.fillRect(x + b * 0.27, h * 0.33, b * 0.46, h * 0.36), (g.fillStyle = '#2f5575'), g.fillRect(x + b * 0.34, h * 0.37, b * 0.32, h * 0.12); }
    (g.fillStyle = '#dfdfd9'), g.fillRect(x + b - 3, 0, 6, h); a = to;
  }
  (g.fillStyle = '#dfdfd9'), g.fillRect(0, 0, 5, h), g.fillRect(0, h * 0.15, w, 5), g.fillRect(0, h - 6, w, 6);
};
const RED = '#bd3a20', GREEN = '#3a981f', PURPLE = '#8f2a72', BLUE = '#1f78b4';
function entrance(g, w, h) {
  ground(g, w, h, '#8e8c86'); const m = w / 4.1;
  g.fillStyle = '#77756f'; for (let y = 0; y < h; y += 6) g.fillRect(0, y, w, 1.5);
  (g.fillStyle = '#b9b7ae'), g.fillRect(m * 0.4, 0, w - m * 0.5, h * 0.24); says(g, 'Είσοδος', w * 0.53, h * 0.125, w * 0.62, 'round', h * 0.2, '#22488f', 900);
  for (let k = 0; k < 4; k++) { const x = m * (0.45 + 0.88 * k), f = g.createLinearGradient(x, h * 0.26, x + m, h); f.addColorStop(0, '#4b4f50'), f.addColorStop(1, '#1d2022'), (g.fillStyle = '#c9c9c3'), g.fillRect(x, h * 0.25, m * 0.88, h * 0.75), (g.fillStyle = f), g.fillRect(x + 4, h * 0.27, m * 0.88 - 8, h * 0.71); }
  (g.fillStyle = '#c33a36'), g.fillRect(m * 0.6, h * 0.36, m * 0.55, m * 0.24), (g.fillStyle = '#d9d6cc'), g.fillRect(m * 3.25, h * 0.42, m * 0.55, m * 0.45);
}
const louvre = (g, w, h) => { ground(g, w, h, '#a9a698'); g.fillStyle = '#5b5a52'; for (let y = 2; y < h; y += 6) g.fillRect(3, y, w - 6, 3.4); };
const street = (g, w, h) => { ground(g, w, h, '#1d56a0'), says(g, 'ΟΔΟΣ', w / 2, h * 0.28, w * 0.8, 'plain', h * 0.28, '#f0f2f4'), says(g, 'ΑΧΑΡΝΩΝ', w / 2, h * 0.68, w * 0.88, 'plain', h * 0.36, '#f0f2f4'); };

const bend = ['S1', 'S2', 'S3', 'S4'], long = { S1: 3.53, S2: 4.32, S3: 3.77, S4: 3.6 };
const upper = [['T1', third[0], third[1], 'lat14'], ['T2', third[1], third[2], 'lat7'], ['T3', third[2], third[3], 'lat7']], high = [['U1', fourth[0], fourth[1], 'lat14'], ['U2', fourth[1], fourth[2], 'lat7'], ['U3', fourth[2], fourth[3], 'lat7']];
const store = {
  name: 'acharnon-h2 store', at: AT, seed: 27454, levels: 5, gf: Y[0] + G, fh: 4.4, back: 0, first: 1, paint: WHITE, slab: [0.2, BAND], worn: 0.35,
  ring: [[-48.3, -26.3, 0], [-49.3, -21.2, 2], [-30.6, -16.2, 0], [-26, -30, 1], [...P[3], 1], [...P[2], 1], [...P[1], 1], [...F0, 1], [-2.7, 10.3, 1], [-5.9, 13.2, 1], [-9.4, 14.6, 1], [-13, 14.4, 2], [-17.7, 12.7, 2], [-28.3, 8.4, 2], [-38.8, 5.2, 2], [-50.3, 2.6, 2], [-53, 10.7, 2], [-65.5, 7.5, 1], [-64.8, 1.2, 2], [-67.5, 0.9, 1], [-67.3, -5.4, 2], [-62.7, -5.4, 1], [-61.5, -21.8, 1], [-59, -28.5, 0]],
  frames: {
    R: { wall: 3 }, U3: { wall: 4 }, U2: { wall: 5 }, U1: { wall: 6 }, S1: { wall: 7 }, S2: { wall: 8 }, S3: { wall: 9 }, S4: { wall: 10 }, S5: { wall: 11 }, S6: { wall: 12 },
    F: on([0, 0], [LONG, 0]), N: on([LONG, 0], uo(N1)), N3: on(third[3], fourth[3]), L: on([-3, 0.75], [24, 0.45]), ...Object.fromEntries(upper.map(([k, a, b]) => [k, on(a, b)])),
  },
  storeys: Object.fromEntries([[3, R], [4, far(P[2], P[3])], [5, far(P[1], P[2])], [6, far(P[0], P[1])], [7, far([-2.7, 10.3], F0)], [8, far([-5.9, 13.2], [-2.7, 10.3])], [9, far([-9.4, 14.6], [-5.9, 13.2])], [10, far([-13, 14.4], [-9.4, 14.6])], [11, far([-17.7, 12.7], [-13, 14.4])], [12, far([-28.3, 8.4], [-17.7, 12.7])]].map(([k, l]) => [k, [[l, 'blind']]])),
  plain: [
    ...[...bend, 'S5', 'S6'].map((k) => [k, 0, null, -0.8, Y[0] + G, 0, STAIN]), ['R', 0, null, -0.8, Y[0] + G, 0, WHITE],
    ['F', 0, null, -0.8, Y[2] + G, 0, WHITE], ['N', 0, 9.5, -0.8, Y[2] + G, 0, WHITE], ...upper.map(([k]) => [k, 0, null, Y[2] + G, Y[3] + G, 0, WHITE]), ['N3', 0, null, Y[2] + G, Y[3] + G, 0, WHITE],
  ],
  floors: [
    [[14, 0], [LONG, 0], third[3], third[2]], [[14, 0], third[2], fourth[3], fourth[2]], [third[2], third[3], fourth[3], fourth[3]], [[0, 0], [14, 0], fourth[2], fourth[1]],
  ].map((four, k) => ['F', four, (k ? Y[3] : Y[2]) + G, true, 0xa9a599]),
  boxes: lift([
    ['F', 0, 7, 2.75, 3.25, 0, 0.4, BAND], ['F', 11.3, 25.4, 2.75, 3.25, 0, 0.4, BAND], ['F', 25.1, LONG, -0.8, 3.9, 0, 0.3, BAND], ['F', 0, LONG, 3.5, 4.5, 0, 0.18, BAND],
    ...bend.flatMap((k) => [[k, 0, long[k], 2.75, 3.25, 0, 0.36, BAND], [k, 0, long[k], 3.5, 4.5, 0, 0.17, BAND], ...[Y[1], Y[2], Y[3]].map((y) => [k, 0, long[k], y - 0.35, y + 0.15, 0, 0.2, BAND]), [k, 0, long[k], TOP - 0.4, TOP + 0.5, 0, 0.2, BAND]]),
    ['F', 0, LONG, Y[1] - 0.35, Y[1] + 0.15, 0, 0.22, BAND], ['F', 0, LONG, Y[2] - 0.35, Y[2] + 0.15, 0, 0.22, BAND],
    ...upper.map(([k, a, b]) => [k, 0, far(a, b), Y[3] - 0.35, Y[3] + 0.15, 0, 0.2, BAND]), ...high.map(([k, a, b]) => [k, 0, far(a, b), TOP - 0.4, TOP + 0.5, 0, 0.2, BAND]),
    // the scroll over the door: the core that closes its ends
    ['F', 6.9, 11.2, 3.35, 4.95, 0.1, 1.6, 0x9a8f86],
    ['F', 11.6, 24.6, -0.2, 0.22, 1, 2.9, 0xbab6ab], ['F', 0.2, 6.3, -0.2, 0.22, 1, 2.9, 0xbab6ab],
    ...[4.3, 8.3, 11.6].map((u) => ['N', u, u + 0.22, 0, 12.8, 0, 0.2, 0xcfcabd]), ['N', 17.4, 17.8, 0, 17, 0, 0.35, 0xcfcabd], ...[4, 7, 10, 16].map((y) => ['N', 16.6, 18.7, y, y + 0.35, 0, 0.7, 0xc4c0b4]),
    ...Array.from({ length: 9 }, (_, k) => ['N', 21.6 + 0.4 * k, 24 + 0.32 * k, 3 + 1.4 * k, 4.4 + 1.4 * k, 0, 0.9 - 0.02 * (k % 2), k % 2 ? 0xc9c8c0 : 0xd3d2ca]), ['N', 23, 25, 0, 3, 0, 0.8, 0xd3d2ca],
  ], 3, 4),
  rails: [['N', 0.6, 16, G, 2.4, 0.5, 'net', 0xb9b8b0]],
  hedges: [['F', 11.8, 24.4, 1.9, 0.95 + G], ['F', 0.4, 6.1, 1.9, 0.95 + G]],
  boards: lift([
    ...[0, 1].flatMap((k) => [['F', 0.1, 7.1, Y[k] + 0.5, Y[k + 1] - 0.45, 0.05, 'lat7'], ['F', 11.2, 25.6, Y[k] + 0.5, Y[k + 1] - 0.45, 0.05, 'lat14']]),
    ...bend.flatMap((k) => [0, 1, 2, 3].map((j) => [k, 0.05, long[k] - 0.05, Y[j] + 0.5, (Y[j + 1] ?? TOP) - 0.5, 0.05, 'lat4'])),
    ...upper.map(([k, a, b, p]) => [k, 0.05, far(a, b) - 0.05, Y[2] + 0.5, Y[3] - 0.45, 0.05, p]), ...high.map(([k, a, b, p]) => [k, 0.05, far(a, b) - 0.05, Y[3] + 0.5, TOP - 0.5, 0.05, p]),
    ['F', 7.2, 11, 4.9, 13.1, 0.95, 'banner', 0, 0.55], ['F', 7.2, 11, 13.1, 21.6, 0.4, 'banner', 0, 1.5],
    ['F', 6.9, 11.2, 3.3, 3.75, 1.65, 'pink', 0, -0.3], ['F', 6.9, 11.2, 3.75, 4.5, 1.95, 'pink'], ['F', 6.9, 11.2, 4.5, 4.95, 1.95, 'pink', 0, 0.4], ['F', 6.9, 11.2, 4.95, 5.15, 1.55, 'pink', 0, 0.7],
    ['L', 0.4, 4.4, 14.7, 20.5, 0, 'J', 0.12], ['L', 3.9, 9.2, 14.4, 20.3, 0.04, 'U', 0.12], ['L', 9, 16.2, 14, 20.3, 0.08, 'M', 0.12], ['L', 16.1, 21, 14, 20.2, 0.04, 'B', 0.12], ['L', 20.7, 25, 14.3, 20.2, 0, 'O', 0.12],
    ['F', 0.05, 7, -0.2, 2.75, 0.06, 'left', 0.15], ['F', 7.05, 11.15, 0, 3.3, 0.06, 'entrance', 0.3], ['F', 11.3, 17.5, 0.1, 2.75, 0.06, 'mid', 0.15], ['F', 17.5, 25.1, 0.1, 2.75, 0.06, 'right', 0.15],
    ...['S1', 'S2', 'S3'].map((k) => [k, 0.05, long[k] - 0.05, -0.4, 2.75, 0.06, 'green', 0.15]),
    ['N', 5.6, 8.1, 0.4, 2.6, 0.06, 'louvre'], ['N', 12.1, 13.9, 0.4, 2.6, 0.06, 'louvre'], ['F', 25.4, 26.3, 2.5, 2.95, 0.33, 'street'],
  ], 3, 4),
  pictures: {
    lat4: [133, 122, lattice(3.7)], lat7: [252, 122, lattice(7)], lat14: [518, 122, lattice(14.4)], banner: [240, 520, banner], pink: [16, 16, (g, w, h) => ground(g, w, h, '#a91f60')],
    J: [130, 190, balloon('#2f86c6', '#1f5f98', [[[0.42, 0.2], [0.72, 0.2], [0.72, 0.68], [0.5, 0.81], [0.24, 0.7]]])], U: [160, 190, balloon('#58b32c', '#3c8520', [[[0.24, 0.2], [0.24, 0.65], [0.5, 0.8], [0.76, 0.65], [0.76, 0.2]]])],
    M: [216, 190, balloon('#c04aa6', '#8d2f7c', [[[0.2, 0.8], [0.26, 0.24], [0.5, 0.62], [0.74, 0.24], [0.8, 0.8]]], [], [0.17, 0.69])], B: [150, 190, balloon('#ea6a30', '#b4481c', [[[0.26, 0.2], [0.26, 0.8], [0.62, 0.78], [0.74, 0.64], [0.5, 0.5], [0.68, 0.36], [0.58, 0.22], [0.26, 0.2]]], [[0.42, 0.35, 0.06, 0.04], [0.45, 0.65, 0.07, 0.05]])],
    O: [130, 190, balloon('#a53fa8', '#762a7a', [ring], [[0.5, 0.5, 0.12, 0.13]])],
    left: [630, 240, show(6.95, [[2, GREEN, 'figure'], [4.3, PURPLE, 'figure'], [6.4, PURPLE, 'hand'], [6.95, BLUE]])], mid: [600, 256, show(6.2, [[0.6, BLUE], [2.3, RED, 'hand'], [4.3, RED, 'figure'], [5.1, RED], [6.2, '#2a2d33', 'cash']])],
    right: [690, 240, show(7.6, [[0.6, GREEN], [3, GREEN, 'figure'], [5.2, PURPLE, 'figure'], [6.6, PURPLE], [7.6, GREEN]])], green: [340, 230, show(3.9, [[2.6, GREEN, 'figure'], [3.9, GREEN]])],
    entrance: [410, 330, entrance], louvre: [120, 106, louvre], street: [110, 55, street],
  },
  glows: [['F', 9.1, 1.4, 3, 2.4, 2, 1.3]],
  street: [['clear', 'F', 9.2, 7.9, 2, 'tree'], ['clear', 'F', 28.1, 9.1, 2, 'tree'], ['clear', 'F', 6, 7.1, 2, 'tree'], ['clear', 'F', 15.5, 8, 2, 'tree'], ['plane', 'F', 7.9, 5.4, 0.7], ['plane', 'F', -7, 5.5, 0.8], ['basket', 'F', 11.4, 1.6]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_7': { 27454: store } };
