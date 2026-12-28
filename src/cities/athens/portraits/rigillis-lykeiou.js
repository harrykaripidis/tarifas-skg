// Ρηγίλλης with Λυκείου, measured on panoramas of May 2022 (Mapillary 280280900941852, 737002240703745, 584630923154749, 467042531944443, 582780133242164, 138981152081884, 5811235912222307, 685268019237843, 116652647737476)
// that tools/fronts-flat.py straightened. There is no shop here: it is known by its houses of the fifties, by the garages in the brown one and by the flag of the embassy.
import { DOOR, ground, says } from './draw.js';

const AT = [701, 163];
/** The unit of an air conditioner, among the pictures of the props. */
const AC = 6;
const each = (list, f) => list.flatMap(f);

/** A window in its frame; how far the roller shutter is down. */
const sash = (frame, slats, shut, bars = 1) => (g, w, h) => {
  ground(g, w, h, frame); const a = w * 0.08, b = h * 0.07, W = w - 2 * a, H = h - 2 * b, f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#5a6872'), f.addColorStop(0.5, '#2a3138'), f.addColorStop(1, '#434e57');
  (g.fillStyle = f), g.fillRect(a, b, W, H), (g.fillStyle = 'rgba(225,220,205,.5)'), g.fillRect(a, b, W * 0.16, H), g.fillRect(a + W * 0.84, b, W * 0.16, H);
  (g.fillStyle = '#ecebe5'); for (let k = 0; k <= bars + 1; k++) g.fillRect(a + (W * k) / (bars + 1) - 2.5, b, 5, H); g.fillRect(a, b, W, 4), g.fillRect(a, b + H - 5, W, 5);
  if (shut) { (g.fillStyle = slats), g.fillRect(a, b, W, H * shut), (g.fillStyle = 'rgba(50,44,36,.34)'); for (let y = b; y < b + H * shut; y += 5) g.fillRect(a, y, W, 1.6); }
};
const balusters = (n, light, gap) => (g, w, h) => {
  ground(g, w, h, gap); const d = w / n; (g.fillStyle = light);
  for (let k = 0; k < n; k++) g.fillRect((k + 0.33) * d, 0, d * 0.34, h), g.beginPath(), g.ellipse((k + 0.5) * d, h * 0.6, d * 0.33, h * 0.22, 0, 0, 7), g.fill();
  g.fillRect(0, 0, w, h * 0.17), g.fillRect(0, h * 0.87, w, h * 0.13), g.fillRect(0, 0, d * 0.7, h), g.fillRect(w - d * 0.7, 0, d * 0.7, h);
};
/** A door of glass behind ironwork, in a surround of marble. */
const portal = (marble, two) => (g, w, h) => {
  ground(g, w, h, marble), (g.fillStyle = 'rgba(70,60,50,.35)'), g.fillRect(w * 0.1, h * 0.1, w * 0.8, h * 0.9);
  for (const [x, W] of two ? [[0.16, 0.3], [0.58, 0.28]] : [[0.24, 0.52]]) {
    (g.fillStyle = '#17181a'), g.fillRect(w * x, h * 0.18, w * W, h * 0.82), (g.strokeStyle = '#6e6a60'), (g.lineWidth = 2);
    const n = Math.round((w * W) / 13); for (let k = 1; k < n; k++) g.beginPath(), g.moveTo(w * (x + (W * k) / n), h * 0.2), g.lineTo(w * (x + (W * k) / n), h), g.stroke();
    for (const y of [0.3, 0.6, 0.9]) g.strokeRect(w * x + 3, h * y - 5, w * W - 6, 8);
  }
};
const leaves = (g, w, h) => { ground(g, w, h, '#d3cab6'); for (const [k, x] of [0.02, 0.26, 0.5, 0.74].entries()) (g.fillStyle = k % 2 ? '#dedfdc' : '#e4e4e0'), g.fillRect(w * x, 0, w * 0.235, h); g.strokeStyle = '#c0281f', g.lineWidth = 4, g.beginPath(), g.arc(w * 0.31, h * 0.26, 11, 0, 7), g.stroke(), g.beginPath(), g.moveTo(w * 0.31 - 8, h * 0.26 - 8), g.lineTo(w * 0.31 + 8, h * 0.26 + 8), g.stroke(); g.strokeStyle = '#4a4d50', g.lineWidth = 2, g.beginPath(), g.moveTo(w * 0.5, h * 0.36), g.lineTo(w * 0.54, h * 0.28), g.lineTo(w * 0.56, h * 0.4), g.lineTo(w * 0.61, h * 0.3), g.stroke(); };
const roller = (col) => (g, w, h) => { ground(g, w, h, col), (g.fillStyle = 'rgba(80,80,78,.3)'); for (let y = 6; y < h; y += 9) g.fillRect(0, y, w, 1.6); };
const grate = (g, w, h) => { ground(g, w, h, '#2b3032'), (g.fillStyle = '#4c5557'); for (let x = 4; x < w; x += 9) g.fillRect(x, 0, 3, h * 0.32); g.fillRect(0, h * 0.32, w, 6), (g.fillStyle = '#3b4244'), g.fillRect(4, h * 0.38, w * 0.46, h), g.fillRect(w * 0.52, h * 0.38, w * 0.46, h); };
const wooden = (g, w, h) => { ground(g, w, h, '#e6ddc4'); for (const x of [0.07, 0.38, 0.69]) { (g.fillStyle = '#7d5644'), g.fillRect(w * x, h * 0.07, w * 0.25, h * 0.86), (g.fillStyle = '#5a3b2d'); for (let y = h * 0.1; y < h * 0.92; y += 5) g.fillRect(w * x + 2, y, w * 0.25 - 4, 1.6); } };
const chile = (g, w, h) => {
  ground(g, w, h, '#d22f27'), (g.fillStyle = '#f3f2ee'), g.fillRect(0, 0, w, h / 2), (g.fillStyle = '#1f3f94'), g.fillRect(0, 0, w * 0.36, h / 2), (g.fillStyle = '#f3f2ee'), g.beginPath();
  for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + (k * Math.PI) / 5, r = h * (k % 2 ? 0.065 : 0.165); g.lineTo(w * 0.18 + r * Math.cos(a), h * 0.25 + r * Math.sin(a)); } g.fill();
  const f = g.createLinearGradient(0, 0, w, 0); for (const [x, a] of [[0, 0.02], [0.3, 0.2], [0.5, 0], [0.75, 0.22], [1, 0.03]]) f.addColorStop(x, `rgba(0,0,0,${a})`); (g.fillStyle = f), g.fillRect(0, 0, w, h);
};
const iron = (g, w, h) => { ground(g, w, h, '#efece0'), (g.fillStyle = '#121315'), g.fillRect(w * 0.05, h * 0.03, w * 0.9, h * 0.97), (g.fillStyle = '#3c3b38'); for (let k = 1; k < 14; k++) g.fillRect(w * (0.05 + 0.0643 * k) - 1, h * 0.05, 2, h * 0.95); g.fillRect(w * 0.49, h * 0.03, w * 0.02, h), (g.fillStyle = '#b99a4a'); for (const x of [0.42, 0.55]) g.fillRect(w * x, h * 0.6, w * 0.03, h * 0.05); };
/** A row of windows: their middles, the sill, how high and wide; which picture each has. */
const row = (f, mids, y, high, wide, pic, o = 0.05) => mids.map((u, k) => { const p = pic(k); return [f, u - wide / 2, u + wide / 2, y, y + high, o, p, p.startsWith('shut') || k % 4 ? 0 : 0.35]; });
const sills = (f, mids, y, wide, col) => mids.map((u) => [f, u - wide / 2 - 0.12, u + wide / 2 + 0.12, y - 0.12, y, 0, 0.16, col]);
const unit = (f, u, y, o = 0.05) => [f, u, u + 0.85, y, y + 0.62, o, o + 0.34, 0xd9d8d2, AC];
/** A slab with a parapet of stone balusters; their picture goes before it. */
const stone = (f, a, z, y, out, col) => [[f, a, z, y - 0.2, y + 0.08, 0, out, col], [f, a, a + 0.16, y + 0.08, y + 1, 0, out, col], [f, z - 0.16, z, y + 0.08, y + 1, 0, out, col], [f, a + 0.16, z - 0.16, y + 0.08, y + 1, out - 0.14, out, col]];

/** The map has orange trees along Ρηγίλλης, where tall old ones stand; the mulberry comes nearest to their forked trunks and thin crowns, a plane is far too dense. */
const gone = (...at) => at.map(([u, o]) => ['clear', 'R', u, o, 1, 'tree']);
const tall = (...at) => at.map(([u, o, size]) => ['mulberry', 'R', u, o, size * 1.3]);
const sign = (name) => [130, 78, (g, w, h) => { ground(g, w, h, '#2b4c94'), (g.strokeStyle = '#dfe5ee'), (g.lineWidth = 2), g.strokeRect(4, 4, w - 8, h - 8), says(g, 'ΟΔΟΣ', w / 2, h * 0.3, w * 0.8, 'plain', 19, '#eef1f5'), says(g, name, w / 2, h * 0.66, w * 0.84, 'plain', 23, '#eef1f5'); }];
const CREAM = 0xe9e2d0, TRIM = 0xd9d1be, SEAM = 0xc3baa6, LACE = 0xb9bab6;
const S = [3.5, 6.5, 9.5, 12.5], RW = [2.5, 6.1, 9.3, 12.6, 17], LW = [1.7, 4.2, 9, 12.9, 16.6, 20.9, 23.6, 29.2];
const creamBalconies = [['R', 3.7, 14.7], ['L', 0.3, 5.7], ['L', 6.3, 18.2], ['L', 18.8, 25.3]];
const cream = {
  name: 'rigillis-lykeiou cream', street: [...gone([3, 3.7], [10.5, 3.6], [3.1, 10.9], [10.6, 10.8]), ...tall([1.5, 3.5, 1.1], [3.1, 10.9, 1], [10.6, 10.8, 0.95]), ['orange', 'R', 8.5, 2.6, 0.55], ['cabinet', 'R', 4.8, 2.8]], at: AT, seed: 29796, levels: 5, gf: 3.5, fh: 3, back: 0, first: 9, paint: CREAM,
  ring: [[-36.6, -29.5, 0], [-3.6, -25.1, 1], [-6.3, -5.4, 1], [-39.2, -9.7, 0]],
  frames: { R: { wall: 1 }, L: { wall: 2 } }, storeys: { 1: [[19.88, 'blind']], 2: [[33.18, 'blind']] },
  plain: [['R', 0, null, -0.8, 3.5, 0, CREAM], ['L', 0, null, -0.8, 3.5, 0, CREAM]], panes: [],
  boxes: [
    ...each([['R', 19.88], ['L', 33.18]], ([f, l]) => [[f, 0, l, -0.8, 0.55, 0, 0.06, 0xdcd6c8], [f, -0.3, l, 15.45, 15.75, 0, 0.35, TRIM], ...each([3.42, 6.42, 9.42, 12.42], (y) => [[f, 0, l, y, y + 0.05, 0, 0.025, SEAM]])]),
    ['R', 3.55, 3.67, 0, 15.4, 0, 0.12, TRIM], ['R', 19.5, 19.62, 0, 15.4, 0, 0.12, TRIM], ['L', 25.75, 25.87, 0, 15.4, 0, 0.12, TRIM], ['L', 6, 6.12, 0, 15.4, 0, 0.12, TRIM],
    ...each(creamBalconies, ([f, a, z]) => [...stone(f, a, z, 3.5, 1, TRIM), ...S.slice(1).map((y) => [f, a - 0.1, z + 0.1, y - 0.2, y + 0.05, 0, 1.3, 0xddd5c3])]),
    ...sills('R', RW, 0.95, 1.6, TRIM), ...sills('L', LW.slice(0, 7).filter((u) => u !== 12.9), 0.95, 1.6, TRIM), ...sills('L', [29.5], 0.95, 2.2, TRIM), ...each(S, (y) => [...sills('R', [RW[0], RW[4]], y + 0.85, 1.65, TRIM), ...sills('L', [29.2], y + 0.85, 1.75, TRIM)]),
    ...[[5, 2.7], [6, 2.7], [7.4, 2.7], [8.3, 2.7], [10.7, 2.7], [18.3, 2.7], [0.8, 8.4], [8, 11.2]].map(([u, y]) => unit('R', u, y)), ...[[17.4, 2.7], [26.5, 2.9], [28.8, 6.7], [22.2, 5.4], [4.9, 2.7], [6.2, 2.2]].map(([u, y]) => unit('L', u, y)),
    // the entrance with its two steps
    ['L', 11, 11.35, -0.6, 2.95, 0, 0.3, 0xeae6dc], ['L', 14.45, 14.8, -0.6, 2.95, 0, 0.3, 0xeae6dc], ['L', 11, 14.8, 2.75, 3.1, 0, 0.36, 0xeae6dc], ['L', 11.2, 14.6, -0.6, 0.14, 0, 0.9, 0xb9ab95], ['L', 11.4, 11.6, 1.9, 2.4, 0.3, 0.5, 0x1d1d1d],
  ],
  cloths: [['R', 4.2, 7.3, 15.2, 1.5, 0.55, 0x968f86], ['R', 7.4, 10.8, 15.2, 1.5, 0.55, 0x9a938a], ['R', 10.9, 14.2, 15.2, 1.5, 0.55, 0x928b82], ...[[2.5, 6.5], [17, 6.5], [17, 9.5]].map(([u, s]) => ['R', u - 0.95, u + 0.95, s + 2.4, 0.7, 0.75, 0xe4e2db]),
    ...[9, 12.9, 16.6].map((u) => ['L', u - 1.2, u + 1.2, 6.05, 0.9, 0.35, 0xded7c8]), ['L', 19.6, 22.2, 6.05, 0.7, 0.35, 0xcfc4b0], ['L', 28.2, 30.2, 11.9, 0.7, 0.6, 0xe4e2db]],
  rails: [...each(creamBalconies, ([f, a, z]) => S.slice(1).map((y) => [f, a - 0.05, z + 0.05, y + 0.05, 1, 1.24, 'ornate', LACE])), ['R', 3, 17, 15.75, 0.85, -0.6, 'ornate', LACE], ['L', 1, 31, 15.75, 0.85, -0.6, 'ornate', LACE]],
  hedges: [['L', 15.6, 17.6, 0.55, 1.1], ['L', 19.6, 21.8, 0.55, 0.7], ['L', 23.4, 24.8, 0.55, 0.45]],
  boards: [
    ...row('R', RW, 0.95, 1.4, 1.6, () => 'win'), ...row('L', LW.slice(0, 7).filter((u) => u !== 12.9), 0.95, 1.4, 1.6, (k) => (k === 0 || k === 5 ? 'shut' : 'win')), ...row('L', [29.5], 0.95, 1.7, 2.2, () => 'win'), ['L', 11.35, 14.45, 0.14, 2.75, 0.05, 'portal', 0.35],
    ...each(S, (y, n) => [...row('R', [RW[0], RW[4]], y + 0.85, 1.45, 1.65, (k) => (n + k === 2 ? 'win' : k ? 'half' : 'shut')), ...row('R', RW.slice(1, 4), y + 0.1, 2.3, 1.5, (k) => (k === n % 2 ? 'shutDoor' : 'door')), ...row('L', LW.slice(0, 7), y + 0.1, 2.3, 1.55, (k) => ((k + n) % 3 ? 'door' : 'shutDoor')), ...row('L', [29.2], y + 0.85, 1.45, 1.75, () => (n % 2 ? 'half' : 'shut'))]),
    ...creamBalconies.map(([f, a, z], k) => [f, a, z, 3.58, 4.5, 1.02, `bal${k}`]), ['R', 0.35, 1, 3.55, 3.94, 0.05, 'rigillis'], ['L', 31.6, 32.25, 3.75, 4.14, 0.05, 'lykeiou'],
  ],
  pictures: {
    win: [104, 90, sash('#e7e2d6', '#c9c2b2', 0)], half: [104, 90, sash('#e7e2d6', '#c4b9a5', 0.62)], shut: [104, 90, sash('#e7e2d6', '#c9bda8', 1)], door: [90, 138, sash('#e2dccd', '#c9bda8', 0.16)], shutDoor: [90, 138, sash('#e2dccd', '#c4b8a4', 1)],
    rigillis: sign('ΡΗΓΙΛΛΗΣ'), lykeiou: sign('ΛΥΚΕΙΟΥ'), portal: [230, 194, portal('#ece8de')], bal0: [506, 44, balusters(46, '#e0d8c6', '#857d6f')], bal1: [248, 44, balusters(23, '#e0d8c6', '#857d6f')], bal2: [547, 44, balusters(50, '#e0d8c6', '#857d6f')], bal3: [299, 44, balusters(27, '#e0d8c6', '#857d6f')],
  },
  glows: [['L', 12.9, 1, 2.6, 2.2, 1.7, 1.1]],
};

const BROWN = 0x9f8a74, SAND = 0xb6a68f, EDGE = 0xd2c4aa, FRAME = 0xdcd3c1;
const T = [5.4, 8.6, 11.8], FOUR = [12.8, 15.3, 17.9, 20.4], BIGS = [[4, 10], [23.2, 29.3]], BAYS = [[0.75, 4.2], [4.6, 7.8], [8.2, 11.4]];
const brown = {
  name: 'rigillis-lykeiou brown', street: tall([3.3, 3.9, 1], [11.9, 3.7, 1.15]), at: AT, seed: 9073, levels: 5, gf: 5.4, fh: 3.2, back: 1, first: 9, paint: SAND,
  ring: [[-41.3, -1, 1], [-8.3, 3.1, 1], [-10.4, 20.2, 0], [-39.6, 16.6, 2], [-39.1, 13.2, 2], [-43, 12.7, 2]],
  frames: { L: { wall: 0 }, R: { wall: 1 } }, storeys: { 0: [[33.25, 'blind', { tint: BROWN }]], 1: [[17.23, 'blind', { tint: SAND }]] },
  plain: [['L', 0, null, -0.8, 5.4, 0, BROWN], ['R', 0, 11.8, -0.8, 5.4, 0, FRAME], ['R', 11.8, null, -0.8, 5.4, 0, SAND]], panes: [],
  boxes: [
    // the frame of the garages and of the windows over them, up to the roof
    ...[0.35, 4.2, 7.8, 11.4].map((u) => ['R', u, u + 0.4, -0.6, 14.7, 0, 0.28, FRAME]), ['R', 0.35, 11.8, 2.45, 2.75, 0, 0.32, FRAME], ['R', 0.35, 11.8, 4.75, 5.1, 0, 0.3, FRAME],
    ...each(T, (y) => stone('R', 0.2, 12, y, 1.25, EDGE)), ...each(BIGS, ([a, z]) => each(T, (y) => stone('L', a, z, y, 1.2, EDGE))),
    ['R', 11.85, 17.23, -0.8, 1.7, 0, 0.05, 0xd9cfbd], ['L', 0, 33.25, -0.8, 0.8, 0, 0.05, 0xc7b69b], ...each([['R', 11.85, 17.23], ['L', 0, 33.25]], ([f, a, z]) => [5.05, 8.2, 11.4].map((y) => [f, a, z, y, y + 0.06, 0, 0.03, 0x84694e])),
    ...[13.4, 15.9].map((u) => ['R', u, u + 0.05, 1.8, 14.6, 0, 0.02, 0x9c876c]), ...sills('R', [14.8], 2.75, 2, EDGE), ...each(T, (y) => [...sills('R', [14.8], y + 0.85, 2, EDGE), ...sills('L', [2.1, 31.1], y + 0.85, 2, EDGE), ['L', 11.4, 21.8, y + 0.72, y + 0.85, 0, 0.22, EDGE], ['L', 11.4, 21.8, y + 2.35, y + 2.47, 0, 0.12, EDGE]]),
    ['L', 13.3, 18.9, -0.6, 4.35, 0, 0.12, 0xe3dccd], ['L', 13, 19.2, 4.35, 4.8, 0, 0.5, EDGE], ['L', 13.4, 18.8, -0.6, 0.12, 0.1, 0.9, 0xbfb29c],
    ...each([['L', 33.25], ['R', 17.23]], ([f, l]) => [[f, 0, l, 14.35, 14.62, 0, 0.12, 0x9c8468], [f, 0, l, 14.75, 15, 0, 0.5, EDGE], [f, 0, l, 15, 15.55, 0, 0.38, SAND], [f, 0, l, 15.55, 15.7, 0, 0.46, EDGE], ...Array.from({ length: Math.floor(l / 0.55) }, (_, k) => [f, k * 0.55 + 0.1, k * 0.55 + 0.38, 14.62, 14.75, 0, 0.34, EDGE])]),
    unit('L', 3.1, 4.7), unit('L', 3.1, 3.9), unit('L', 10.1, 4.5), unit('L', 24, 4.4), unit('L', 21.4, 6.1, 0.12),
  ],
  cloths: [...[[1.3, 4.3], [4.6, 7.9], [8.2, 11.5]].map(([a, z]) => ['R', a, z, 8.2, 1.5, 0.75, 0xc79a86]), ['L', 23.4, 29, 8.2, 1.6, 1, 0xd8cfba], ['L', 23.4, 29, 14.5, 1.7, 0.7, 0x6f6a62], ['L', 23.4, 29, 11.4, 1.1, 0.4, 0x8d8579], ['L', 4.3, 9.7, 8.2, 0.5, 0.25, 0xcac2b0], ...FOUR.slice(0, 2).map((u) => ['L', u - 1, u + 1, 7.7, 0.85, 0.75, 0xcfc8ba]), ['L', 16.9, 18.9, 10.9, 0.6, 0.6, 0xe2ddd0], ...BAYS.map(([a, z]) => ['R', a + 0.35, z - 0.3, 4.72, 0.42, 0.18, 0x7b6455, 0.06])],
  rails: [['R', 0.4, 16.8, 15.7, 0.8, -0.3, 'bars', 0xb9a894]],
  hedges: [['L', 4.7, 8.2, 0.6, 1.1], ['L', 9.8, 12.5, 0.6, 0.9], ['L', 19.6, 23, 0.6, 1], ['L', 24, 29, 0.6, 0.6]],
  boards: [
    ['R', 0.78, 1.45, 0, 2.42, 0.05, 'grate'], ['R', 1.85, 4.15, 0, 2.42, 0.05, 'grate'], ['R', 4.62, 7.78, 0, 2.42, 0.05, 'leaves'], ['R', 8.22, 11.38, 0, 2.42, 0.05, 'roller'],
    ...BAYS.map(([a, z]) => ['R', (a + z) / 2 - 0.95, (a + z) / 2 + 0.95, 3, 4.55, 0.05, 'triple', 0.3]), ...BAYS.map(([a, z]) => ['R', a + 0.1, z - 0.1, 2.75, 2.98, 0.34, 'weeds']), ['R', 13.85, 15.75, 2.75, 4.3, 0.05, 'shut'], ['R', 16.2, 16.85, 3.6, 3.99, 0.05, 'rigillis'], ['L', 32.35, 33, 3.6, 3.99, 0.05, 'lykeiou'],
    ...each(T, (y, n) => [...row('R', BAYS.map(([a, z]) => (a + z) / 2), y + 0.1, 2.35, 2.2, (k) => ((k + n) % 3 ? 'door' : 'shutDoor')), ...row('R', [14.8], y + 0.85, 1.5, 1.9, () => (n ? 'triple' : 'shut')), ...row('L', [2.1, 31.1], y + 0.85, 1.5, 1.9, (k) => (n === 1 || k ? 'triple' : 'shut')), ...row('L', FOUR, y + 0.85, 1.5, 2, (k) => (k === 2 ? 'shut' : 'triple')), ...row('L', [5.6, 8.4, 24.8, 27.7], y + 0.1, 2.35, 2.4, (k) => ((k + n) % 3 ? 'door' : 'shutDoor'))]),
    ...[2.1, 11.5, 21, 31.1].map((u) => ['L', u - 0.95, u + 0.95, 1.9, 3.7, 0.05, 'shut']), ...[6.7, 26].map((u) => ['L', u - 1.9, u + 1.9, 1.9, 3.8, 0.05, 'wide']), ['L', 13.6, 18.6, 0.12, 4.2, 0.14, 'portal', 0.3],
    ...each(T, (y) => [['R', 0.2, 12, y + 0.08, y + 1, 1.27, 'long'], ...BIGS.map(([a, z]) => ['L', a, z, y + 0.08, y + 1, 1.22, 'bal'])]),
  ],
  pictures: {
    rigillis: sign('ΡΗΓΙΛΛΗΣ'), lykeiou: sign('ΛΥΚΕΙΟΥ'), grate: [120, 130, grate], leaves: [290, 222, leaves], roller: [260, 200, roller('#e4e4e0')], triple: [130, 104, sash('#ddd3be', '#c9bfab', 0, 2)], shut: [130, 104, sash('#d8ccb4', '#cfc6b2', 1)], wide: [240, 120, sash('#d8ccb4', '#cbc1ac', 1)], door: [120, 130, sash('#ddd3be', '#c9bfab', 0.2, 2)], shutDoor: [120, 130, sash('#ddd3be', '#c4b8a2', 1)],
    weeds: [180, 14, (g, w, h) => { ground(g, w, h, '#a39a80'); for (let x = 0; x < w; x += 4) (g.fillStyle = ['#66704c', '#7f8362', '#8f8468'][x % 3]), g.fillRect(x, (x * 7) % 6, 5, h); }],
    portal: [300, 245, portal('#e3dccd', true)], long: [520, 40, balusters(52, '#d5c8b0', '#776552')], bal: [264, 40, balusters(27, '#d5c8b0', '#776552')],
  },
  glows: [['L', 16, 1, 2.6, 2.2, 1.6, 1]],
};

const YELLOW = 0xddcda3, DEEP = 0xe3d6b4;
const Y = [3.4, 6.6, 9.8, 13, 16.2];
// The map cuts this house in two where nobody sees a joint; balconies: [from, to, how far out]
const yellow = (name, seed, ring, back, long, side, jut, plain, boards, street = []) => ({
  name: `rigillis-lykeiou ${name}`, street, at: AT, seed, levels: 6, gf: 3.4, fh: 3.2, back: 0, first: 9, paint: YELLOW, ring,
  frames: { R: { wall: 0 } }, storeys: { 0: [[long, 'blind']], ...back }, plain: [['R', 0, null, -0.8, 3.4, 0, YELLOW]], panes: plain,
  boxes: [['R', jut[0], jut[1], 3.2, 20.4, 0, 0.55, DEEP], ['R', 0, long, 3.1, 3.2, 0, 0.14, 0xc9b98f], ['R', 0, long, 19.35, 19.6, 0, 0.4, 0xd3c6a4], ['R', 0, long, -0.8, 0.3, 0, 0.05, 0xc4b795],
    ...each(Y, (y, n) => [['R', side[0], side[1], y - 0.2, y + (n > 3 ? 0.1 : 0.8), 0, 1.1, DEEP], ...(n ? [] : [['R', jut[0], jut[1], y - 0.15, y + 0.85, 0.5, 1.25, DEEP]])])],
  cloths: [['R', side[0], side[1], 9.2, 1, 0.3, 0xe5e2d8]],
  rails: each(Y, (y, n) => [['R', side[0] + 0.05, side[1] - 0.05, y + (n > 3 ? 0.1 : 0.8), n > 3 ? 0.9 : 0.35, 1.04, 'bars', 0x2c2b28]]),
  boards: [...boards, ...each(Y, (y, n) => [['R', (side[0] + side[1]) / 2 - 0.95, (side[0] + side[1]) / 2 + 0.95, y + 0.1, y + 2.4, 0.05, n % 2 ? 'dark' : 'door', n % 3 ? 0 : 0.35]]), ['R', side[0] + 0.1, side[1] - 0.1, 3.95, 4.5, 1.12, 'green']],
  pictures: { dark: [100, 122, sash('#cfc09a', '#8b5a40', 0.25, 2)], door: [100, 122, sash('#e9e2ce', '#d8d0bc', 0, 2)], green: [220, 48, (g, w, h) => { ground(g, w, h, '#3d5130'); for (let k = 0; k < 170; k++) (g.fillStyle = ['#577542', '#2b3b22', '#7d8f55', '#46603a'][k % 4]), g.beginPath(), g.ellipse((k * 53) % w, (k * 17) % h, 6, 4, k, 0, 7), g.fill(); }], three: [130, 98, sash('#e9e2ce', '#d8d0bc', 0, 2)], wood: [150, 118, wooden] },
});
const right = yellow('yellow', 9075, [[-10.4, 20.2, 1], [-11.5, 29.5, 0], [-33.5, 26.8, 2], [-33, 23.2, 2], [-40.3, 22.3, 2], [-39.6, 16.6, 0]], {}, 9.36, [5.3, 7.9], [0, 3.85], [['R', 4.3, 5, 0, 2.4, 0.04, DOOR]],
  [['R', 0.5, 2.5, 1, 2.65, 0.05, 'wood'], ['R', 5.5, 7, 1, 2.65, 0.05, 'wood'], ['R', 7.6, 8.3, 1, 2.65, 0.05, 'wood'], ['R', 0.1, 3.75, 3.7, 4.4, 1.27, 'green'], ...each(Y, (y) => [['R', 0.9, 2.9, y + 0.9, y + 2.4, 0.58, 'three', y > 9 ? 0 : 0.35]])], [...gone([4, 4.6]), ...tall([2.5, 4.2, 1.1], [8.1, 4.1, 1.1])]);
const left = yellow('yellower', 9074, [[-11.5, 29.5, 1], [-12.2, 35.1, 0], [-41, 31.6, 2], [-40.5, 27.9, 2], [-32.3, 28.9, 2], [-32, 27, 0]], {}, 5.64, [0.9, 3.5], [4.2, 5.64], [['R', 1.2, 2.4, 0, 2.5, 0.04, DOOR], ['R', 3.3, 4.2, 0, 2.5, 0.04, DOOR]],
  [['R', 4.3, 5.5, 3.7, 4.4, 1.27, 'green'], ['R', 4.5, 5.4, 1, 2.65, 0.05, 'wood'], ...each(Y, (y) => [['R', 4.5, 5.4, y + 0.9, y + 2.4, 0.58, 'three']])]);

const BUTTER = 0xe9e2bd, IVORY = 0xefece0;
const E = [3.4, 6.6, 9.8, 13], DOORS = [2.6, 6.2, 10.3, 14];
const embassy = {
  name: 'rigillis-lykeiou embassy', street: [...gone([13.1, 3.4], [5.7, 10.6]), ...tall([5.4, 3.5, 1.05], [10.4, 3.5, 1], [5.7, 10.6, 1])], at: AT, seed: 29776, levels: 6, gf: 3.4, fh: 3.2, back: 1, first: 9, paint: BUTTER,
  ring: [[-31.4, -28.8, 2], [-30.4, -36.7, 2], [-33, -37, 2], [-31.7, -46.8, 2], [-22.3, -45.5, 2], [-22.5, -43.8, 2], [-13.4, -42.6, 2], [-13.2, -43.9, 0], [-1.3, -42.3, 1], [-3.6, -25.1, 0]],
  frames: { R: { wall: 8 } }, storeys: { 8: [[17.35, 'blind']] }, plain: [['R', 0, null, -0.8, 3.4, 0, BUTTER]], panes: [],
  boxes: [...each([...E, 16.2], (y) => [['R', 0.5, 15.9, y - 0.22, y + 0.06, 0, 1.4, IVORY]]), ...[3.4, 6.6, 9.8, 12.9, 15.5].map((u) => ['R', u, u + 0.3, -0.6, 3.2, 1.05, 1.35, IVORY]), ['R', 0, 17.35, -0.8, 0.35, 0, 0.08, 0xd9d5c6], ['R', 6.9, 9.5, -0.6, 0.12, 0, 1.6, 0xbdb7a8], ['R', 0.1, 0.24, 0, 16, 0, 0.12, IVORY], ['R', 16.6, 16.74, 0, 16, 0, 0.12, IVORY],
    ['R', 8.05, 8.15, 3.5, 15.9, 0, 1.3, 0xe5dfc6], ['R', 3.05, 3.1, 4.4, 6.35, 1.44, 1.49, 0xd9d9d6], ...[6.9, 9.35].map((u) => ['R', u, u + 0.16, 1.7, 2.1, 0.02, 0.2, 0x23211e])],
  cloths: [['R', 0.6, 8, 9.45, 1.3, 0.35, 0x2b4a86], ['R', 8.3, 15.8, 12.65, 1.3, 0.35, 0x2b4a86], ['R', 0.6, 8, 15.85, 1.3, 0.35, 0x34508a], ['R', 8.3, 15.8, 15.85, 1.3, 0.35, 0x8c8c8a], ['R', 0.8, 15.6, 18.9, 0.4, 0.2, 0x7e7f7d, -1]],
  rails: [...[...E, 16.2].map((y) => ['R', 0.5, 15.9, y + 0.06, 0.95, 1.34, 'bars', 0xf3f1e9]), ['R', 0.4, 6.8, 0.1, 0.9, 1.2, 'bars', 0xf3f1e9], ['R', 9.9, 15.8, 0.1, 0.9, 1.2, 'bars', 0xf3f1e9]],
  hedges: [['R', 16.2, 17.1, 0.9, 0.7], ['R', 0.3, 1.1, 1.7, 0.7]],
  boards: [...row('R', [1.9, 5.1, 11, 14.3], 0.75, 1.75, 1.7, () => 'shut'), ...each(E, (y, n) => row('R', DOORS, y + 0.1, 2.4, 2.1, (k) => ((k + n) % 4 ? 'door' : 'shutDoor'))), ['R', 3.12, 4.95, 5.1, 6.32, 1.47, 'chile', 0.1], ['R', 7.2, 9.1, 0.12, 2.6, 0.06, 'iron', 0.12]],
  pictures: { shut: [110, 114, sash('#efeadb', '#c9cac4', 1)], door: [126, 144, sash('#ece8d6', '#c9cac4', 0.08, 2)], shutDoor: [126, 144, sash('#ece8d6', '#c3c3ba', 1)], chile: [180, 120, chile], iron: [190, 248, iron] },
  glows: [['R', 8.1, 1.5, 2.8, 2.2, 1.8, 1.2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '20_27': { 29796: cream, 9073: brown, 9075: right, 9074: left, 29776: embassy } };
