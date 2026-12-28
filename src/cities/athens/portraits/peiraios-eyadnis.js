// Πειραιώς with Ευάδνης: Φωταέριο and Voodoo, the great green eye, and Fantazy, measured on panoramas of 2022 and 2023 (Mapillary 294989052813283, 977278226810636, 188363297479465, 1047559052552837,
// 166400855825953, 775326267483668, 6606663829378274, 758945195104127, 169238968893744, 2761082024200614, 3141866682760473). See src/world/portrait.js for what the numbers are.
// The pictures by the doors of Fantazy and the owner's name over the garage are left out on purpose.
import { WINDOW, ground, plate, says } from './draw.js';

const AT = [-1952, -136];
const long = (ring, i) => Math.hypot(ring[i][0] - ring[(i + 1) % ring.length][0], ring[i][1] - ring[(i + 1) % ring.length][1]);
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const line = (g, col, wide, pts) => { g.strokeStyle = col, g.lineWidth = wide, g.lineCap = g.lineJoin = 'round', g.beginPath(); pts.forEach(([x, y], k) => g[k ? 'lineTo' : 'moveTo'](x, y)); g.stroke(); };
const oval = (g, col, x, y, a, b = a, turn = 0) => ((g.fillStyle = col), g.beginPath(), g.ellipse(x, y, a, b, turn, 0, 7), g.fill());
const soft = (g, x, y, r, col, flat = 1) => { g.save(), g.translate(x, y), g.scale(1, flat); const f = g.createRadialGradient(0, 0, 0, 0, 0, r); f.addColorStop(0, col), f.addColorStop(1, col.replace(/[\d.]+\)$/, '0)')), (g.fillStyle = f), g.fillRect(-r, -r, 2 * r, 2 * r), g.restore(); };
/** A tag that nobody can read. */
const tag = (g, x, y, w, h, s, col, wide = 2) => { const r = dice(s), pts = []; for (let k = 0; k < 13; k++) pts.push([x + (w * k) / 12 + w * 0.1 * (r() - 0.5), y + h * (k % 2 ? 0.5 * r() : 0.5 + 0.5 * r())]); line(g, col, wide, pts); };
/** Fat letters that are none, with an edge and a shine. */
const blobs = (g, x, y, w, h, s, fill, edge, n = 4) => { const r = dice(s), q = w / n; for (let k = 0; k < n; k++) { const c = x + q * (k + 0.5), m = y + h * (0.5 + 0.08 * (r() - 0.5)), t = r() - 0.5; oval(g, edge, c, m, q * 0.64, h * 0.52, t), oval(g, fill, c, m, q * 0.53, h * 0.44, t), oval(g, edge, c + q * 0.1 * t, m - h * 0.14, q * 0.1, h * 0.09), box(g, edge, c - q * 0.04, m + h * 0.12, q * 0.09, h * 0.24), line(g, 'rgba(255,255,255,.5)', 1.5, [[c - q * 0.3, m], [c - q * 0.2, m - h * 0.28]]); } };
const stains = (g, w, h, s, n = 14, col = '60,52,44') => { const r = dice(s); for (let k = 0; k < n; k++) { const x = w * r(), t = h * (0.2 + 0.5 * r()), f = g.createLinearGradient(0, 0, 0, t); f.addColorStop(0, `rgba(${col},.28)`), f.addColorStop(1, `rgba(${col},0)`), (g.fillStyle = f), g.fillRect(x, 0, 3 + 12 * r(), t); } };

// --- the hall with the eye on it ---
const LILAC = 0xb1aba1, CREAM = 0xddd6cb, ROSE = 0x9b5650;
/** The whole painting, 18.65 m by 5.35, in metres from its upper left corner. */
function eye(g) {
  box(g, '#b0aaa0', 0, 0, 18.7, 5.4);
  soft(g, 2, 2, 5, 'rgba(200,194,183,.7)');
  g.fillStyle = '#66646a', g.beginPath(), g.moveTo(2.3, 0), g.lineTo(3.9, 0), g.lineTo(8.3, 5.4), g.lineTo(6.3, 5.4), g.fill(), line(g, '#e2dee0', 0.09, [[2.1, 0], [3.6, 1.7]]), line(g, '#4c4854', 0.05, [[2.3, 0], [3.7, 1.7]]);
  // the shades round the eye
  soft(g, 10.6, 1.9, 3.1, 'rgba(56,56,58,.88)', 0.95), soft(g, 11.3, 0.5, 3, 'rgba(50,50,52,.75)', 0.55), soft(g, 11.7, 3.7, 1.9, 'rgba(74,73,75,.65)', 0.7), soft(g, 15.2, 0.9, 3, 'rgba(76,75,77,.65)', 0.35), soft(g, 17.3, 1.4, 1.5, 'rgba(88,87,88,.55)', 1), soft(g, 14.6, 4.4, 2.6, 'rgba(238,234,236,.5)', 0.4);
  const r = dice(31); for (let k = 0; k < 46; k++) { const x = 8.9 + 3.6 * r(), y = 0.55 * r() - 0.1; line(g, 'rgba(48,43,54,.6)', 0.05, [[x, y + 0.45 * (12.6 - x) * 0.3], [x + 0.35, y + 0.1], [x + 0.75, y - 0.1]]); }
  const lids = () => { g.beginPath(), g.moveTo(11.35, 4.05), g.bezierCurveTo(11.5, 2.6, 12.3, 1.45, 14, 1.45), g.bezierCurveTo(15.3, 1.45, 16, 1.7, 16.9, 1.75), g.bezierCurveTo(16.7, 2.9, 15.8, 3.75, 14.2, 3.95), g.bezierCurveTo(13, 4.1, 12, 3.95, 11.35, 4.05); };
  g.save(), lids(), g.clip(), box(g, '#c9c7c4', 11, 1, 6.5, 3.4), soft(g, 15.6, 2.6, 1.6, 'rgba(246,244,246,.9)'), soft(g, 11.7, 3, 1.1, 'rgba(90,84,96,.8)'), soft(g, 14, 1.4, 2.6, 'rgba(66,60,72,.75)', 0.28);
  oval(g, '#1c2a1e', 13.27, 2.72, 1.17), oval(g, '#29482a', 13.27, 2.72, 1.04), soft(g, 13.35, 3.1, 0.95, 'rgba(100,152,56,.95)');
  for (let k = 0; k < 40; k++) { const t = (k * Math.PI) / 20; line(g, k % 3 ? 'rgba(24,52,26,.55)' : 'rgba(132,178,84,.45)', 0.035, [[13.27 + 0.5 * Math.cos(t), 2.72 + 0.5 * Math.sin(t)], [13.27 + 0.98 * Math.cos(t), 2.72 + 0.98 * Math.sin(t)]]); }
  oval(g, '#0c100e', 13.27, 2.75, 0.5), (g.fillStyle = '#e8efe8'), g.beginPath(), g.moveTo(13.15, 1.95), g.lineTo(13.75, 1.75), g.lineTo(13.85, 2.2), g.lineTo(13.45, 2.35), g.fill(), g.restore();
  for (const [wide, a] of [[0.5, 0.16], [0.34, 0.2], [0.18, 0.25]]) { g.strokeStyle = `rgba(226,221,226,${a})`, g.lineWidth = wide, g.lineCap = 'round', g.beginPath(), g.moveTo(11.3, 3.3), g.bezierCurveTo(11.7, 1.9, 12.6, 1.15, 14.1, 1.12), g.bezierCurveTo(15.5, 1.12, 16.4, 1.5, 17.1, 1.45), g.stroke(); }
  g.strokeStyle = '#3f3946', g.lineWidth = 0.09, g.beginPath(), g.moveTo(11.35, 4.05), g.bezierCurveTo(11.5, 2.6, 12.3, 1.45, 14, 1.45), g.bezierCurveTo(15.3, 1.45, 16, 1.7, 16.9, 1.75), g.stroke(), g.strokeStyle = 'rgba(80,72,86,.7)', g.lineWidth = 0.05, g.beginPath(), g.moveTo(11.2, 2.7), g.bezierCurveTo(11.8, 1.3, 13, 0.75, 14.4, 0.8), g.bezierCurveTo(15.6, 0.85, 16.6, 1.1, 17.2, 1), g.stroke();
  for (let k = 0; k < 24; k++) { const t = k / 23, x = 11.45 + 5.2 * t, y = 1.75 + 2.1 * (1 - t) ** 3 - 0.35 * Math.sin(Math.PI * Math.min(1, 1.4 * t)); line(g, '#48414e', 0.035, [[x, y], [x - 0.22 + 0.3 * t, y + 0.12], [x - 0.36 + 0.5 * t, y - 0.12]]); }
  soft(g, 11.45, 4.05, 0.4, 'rgba(60,52,64,.8)');
  // the creature of joints and wires, and the ball of thorns
  const JOINT = '#857c3c', BONE = '#38333f', limb = (pts, wide) => { line(g, '#2c263a', wide + 0.07, pts), line(g, BONE, wide, pts); for (const [x, y] of pts) oval(g, '#2c263a', x, y, wide * 1.05), oval(g, JOINT, x, y, wide * 0.8); };
  for (const [x, y, a, b, t] of [[4, 1.9, 1, 0.55, -0.5], [3.7, 2.7, 0.75, 0.5, 0.3], [4.9, 1.2, 0.6, 0.3, -0.4]]) oval(g, '#2d2a34', x, y, a, b, t);
  for (let k = 0; k < 130; k++) { const x = 2.7 + 2.9 * r(), y = 0.9 + 2.4 * r(); line(g, ['#4d485c', '#29233a', '#7d753f', '#1f1b2c'][k % 4], 0.045, [[x, y], [x + 0.6 * (r() - 0.5), y + 0.5 * (r() - 0.5)], [x + 0.9 * (r() - 0.5), y + 0.7 * (r() - 0.5)]]); }
  for (const l of [[[3.3, 1.4], [4.3, 0.6], [5.5, 0.1]], [[4.8, 1.3], [6, 1.15], [6.9, 1.0], [7.1, 1.3]], [[4.9, 1.8], [6, 1.7], [6.7, 1.6]], [[2.5, 3.4], [3.6, 3.5], [4.8, 3.9], [5.6, 4.2], [4.4, 5.1], [4, 5.1]], [[3, 2.6], [2.6, 3.4], [3.2, 4.3], [4.2, 5]], [[5, 2.9], [6.6, 2.9], [7.9, 2.7]], [[5, 3.2], [6.8, 3.3], [8.5, 3.2]], [[5.1, 3.6], [7, 4.6], [8.2, 3.9], [10.2, 3.2]]]) limb(l, 0.1);
  for (const [x, y, d] of [[7.1, 1.3, 1], [6.7, 1.6, 1], [7.9, 2.7, 1], [8.5, 3.2, 1], [10.2, 3.2, 1], [2.5, 3.4, -1]]) for (const t of [-0.6, 0, 0.6]) line(g, '#2c263a', 0.05, [[x, y], [x + 0.45 * d * Math.cos(t), y + 0.45 * Math.sin(t) - 0.08]]);
  const thorns = (x, y, q) => { for (let k = 0; k < 44; k++) { const t = 6.3 * r(), z = q * (0.6 + 0.6 * r()); line(g, k % 3 ? '#3a3542' : '#77707c', 0.04, [[x, y], [x + z * Math.cos(t), y + z * Math.sin(t)]]); } oval(g, '#37323f', x, y, q * 0.42); };
  thorns(0.8, 3.4, 1.05);
  g.fillStyle = '#26231c', g.beginPath(), g.moveTo(-0.15, 1.25), g.lineTo(0.42, 0.25), g.lineTo(1.05, 1.25), g.fill(), g.fillStyle = '#e3bd2a', g.beginPath(), g.moveTo(-0.02, 1.18), g.lineTo(0.42, 0.38), g.lineTo(0.93, 1.18), g.fill(), line(g, '#26231c', 0.17, [[0.28, 0.95], [0.6, 0.78]]), line(g, '#26231c', 0.06, [[0.35, 0.95], [0.5, 1.05]]);
  g.fillStyle = '#6b5a1c', g.fillRect(17.55, 2.95, 0.68, 0.68), box(g, '#d8b233', 17.62, 2.85, 0.55, 0.52), box(g, '#ead06a', 17.68, 2.88, 0.43, 0.36);
  // the courses of the plinth go through the painting
  for (let k = 0; k < 4; k++) box(g, 'rgba(70,64,70,.45)', 0, 3.95 + 0.33 * k, 18.7, 0.045), box(g, 'rgba(240,236,236,.35)', 0, 4 + 0.33 * k, 18.7, 0.04);
  box(g, '#6d6868', 0, 5.18, 18.7, 0.3), tag(g, 12.9, 4.75, 1.9, 0.4, 5, '#1c1a1f', 0.06), tag(g, 15.2, 4.75, 1.6, 0.35, 9, '#1c1a1f', 0.06);
}
const half = (from) => (g, w, h) => { const k = w / 9.325; g.save(), g.scale(k, h / 5.35), g.translate(-from, 0), eye(g), g.restore(); };
/** Its narrow side: white fluted pilasters between two grey paintings. */
function flutes(g, w, h) {
  const m = w / 8.2, r = dice(77); ground(g, w, h, '#b5afa5'), soft(g, w * 0.13, h * 0.35, w * 0.2, 'rgba(70,64,74,.7)', 1.5), soft(g, w * 0.9, h * 0.3, w * 0.16, 'rgba(70,64,74,.6)', 1.6);
  for (let k = 0; k < 60; k++) { const a = k % 2, x = (a ? 6.9 : 1.2) * m, y = h * (a ? 0.72 : 0.45), t = 6.3 * r(), z = m * (0.5 + 0.7 * r()); line(g, k % 3 ? '#3a3542' : '#837b88', 1.6, [[x, y], [x + z * Math.cos(t), y + z * Math.sin(t)]]); }
  for (let k = 0; k < 5; k++) { const x = (2.45 + k * 0.72) * m; box(g, '#e6e1d8', x, 0, 0.5 * m, h), box(g, '#8d8580', x + 0.5 * m, 0, 0.1 * m, h), box(g, '#fbf8f1', x + 0.08 * m, 0, 0.1 * m, h); }
  box(g, '#6d6868', 0, h - 0.4 * m, w, 0.4 * m), tag(g, 0.3 * m, h * 0.78, 1.5 * m, 0.5 * m, 3, '#201e24', 2.5);
}
const frieze = (g, w, h) => { ground(g, w, h, '#a8a19a'); for (let k = 0; k < 9; k++) { const x = (w * k) / 8 - 9; for (let q = 0; q < 3; q++) box(g, '#e9e3d8', x + q * 7, 0, 5, h); } for (let k = 0; k < 8; k++) box(g, '#23252a', (w * (k + 0.5)) / 8 - 7, h * 0.3, 14, h * 0.55); box(g, '#ece6db', 0, h - 4, w, 4); };
/** The wall of the yard, of rough stone and brick under paint. */
const yard = (s, pieces) => (g, w, h) => {
  ground(g, w, h, '#a5907c'); const r = dice(s);
  for (let k = 0; k < 420; k++) box(g, ['#b79f88', '#94765f', '#a8826c', '#c2b19c', '#8a7768'][k % 5], w * r(), h * r(), 4 + 11 * r(), 3 + 4 * r());
  for (const [a, z, fill, edge, n] of pieces) blobs(g, w * a, h * 0.16, w * (z - a), h * 0.6, s + a * 100, fill, edge, n);
  box(g, '#6a6462', 0, h * 0.82, w, h * 0.18); for (let k = 0; k < 4; k++) tag(g, w * (0.04 + 0.24 * k + 0.05 * r()), h * 0.84, w * 0.1, h * 0.11, s + k * 7, k % 2 ? '#26232b' : '#4e3f63', 1.8);
};
const HALL = [[28.4, 1.9, 0], [26.7, 2.9, 0], [46.8, 29.7, 0], [42.2, 32.8, 1], [22.1, 6.3, 1], [13.8, 12.7, 1], [8.8, 6.2, 1], [24.6, -3.7, 0]], NL = long(HALL, 6), WL = long(HALL, 5), YL = long(HALL, 3), RL = long(HALL, 4);
const bands = (path) => [
  { path, col: ROSE, profile: [[0, 5.38], [0.04, 5.38], [0.04, 5.82], [0, 5.82]] }, { path, col: CREAM, profile: [[0, 5.82], [0.14, 5.82], [0.14, 5.95], [0.08, 5.95], [0.08, 6.03], [0.14, 6.05], [0.14, 6.2], [0, 6.22]] },
  { path, col: ROSE, profile: [[0, 6.22], [0.05, 6.22], [0.05, 6.66], [0, 6.66]] }, { path, col: CREAM, profile: [[0, 6.64], [0.2, 6.72], [0.2, 6.98], [-0.35, 7]] },
];
const hall = {
  name: 'peiraios-eyadnis hall', at: AT, seed: 3869, levels: 1, gf: 5.95, fh: 3, back: 0, first: 9, paint: LILAC, worn: 0.25, ring: HALL,
  frames: { N: { wall: 6 }, W: { wall: 5 }, R: { wall: 4 }, Y: { wall: 3 } },
  storeys: { 6: [[NL, 'blind']], 5: [[WL, 'blind']], 4: [[RL, 'blind']], 3: [[YL, 'blind']] },
  plain: [['N', 0, null, -0.8, 5.95, 0, LILAC], ['W', 0, null, -0.8, 5.95, 0, LILAC], ['R', 0, null, -0.8, 5.95, 0, LILAC], ['Y', 0, null, -0.8, 5.95, 0, LILAC]],
  panes: [['Y', 4, 5.6, 2.6, 4.3, 0.04, WINDOW], ['Y', 15, 16.6, 2.6, 4.3, 0.04, WINDOW], ['Y', 26, 27.6, 2.6, 4.3, 0.04, WINDOW]],
  boxes: [
    ['N', 4.6, 14.1, 6.98, 7.3, -0.4, 0.22, CREAM], ['N', 4.2, 14.2, 6.32, 6.46, 0, 1.1, 0x6f6864], ['N', 5.2, 13.1, 5.3, 5.4, 0, 0.3, CREAM], ['N', 0.05, 0.17, 0, 6.6, 0.02, 0.16, 0xa9827a],
    ['Y', 13, 20, 6.3, 6.44, 0, 0.8, 0x6f6864],
    // the wall of the yard and its gate
    ['W', WL, 15.6, -0.8, 2.6, -0.3, 0, 0x9d8b7b], ['W', 17.9, 40.8, -0.8, 2.6, -0.3, 0, 0x9d8b7b], ['W', WL, 15.7, 2.6, 2.75, -0.38, 0.1, 0x8a8380], ['W', 17.8, 40.8, 2.6, 2.75, -0.38, 0.1, 0x8a8380], ['W', 15.6, 17.9, 0, 2.3, -0.24, -0.16, 0x9a4a42],
    // the blue bins at the corner
    ...[WL - 1.5, WL - 3].flatMap((u) => [['W', u, u + 1.25, 0.12, 1.15, 0.7, 1.5, 0x1f4f8f], ['W', u - 0.04, u + 1.29, 1.15, 1.28, 0.64, 1.56, 0x2a62a8]]),
  ],
  rails: [['W', WL, 15.7, 2.75, 0.62, -0.14, 'bars', 0x9a4a42], ['W', 17.8, 40.8, 2.75, 0.62, -0.14, 'bars', 0x9a4a42]],
  // over the pilasters a low gable: a sweep out of the wall, whose end is the triangle
  sweeps: [...bands([['N', 0], ['N'], ['W', null]]), ...bands([['R', 0], ['R']]), ...bands([['Y', 0], ['Y']]), { path: [['N', NL - 1.6], ['N', NL + 0.5]], col: CREAM, profile: [[-0.8, 6.98], [-4.1, 7.75], [-7.4, 6.98]] }, { path: [['N', NL + 0.5], ['N', NL + 0.54]], col: ROSE, profile: [[-1.6, 7.06], [-4.1, 7.6], [-6.6, 7.06]] }],
  boards: [['N', 0, NL / 2, 0, 5.35, 0.03, 'left'], ['N', NL / 2, NL, 0, 5.35, 0.03, 'right'], ['N', 5.4, 12.9, 5.42, 6.3, 0.17, 'frieze'], ['W', 0.02, WL - 0.02, 0, 5.35, 0.03, 'flutes'],
    ['W', WL + 0.05, 15.6, -0.02, 2.58, 0.03, 'one'], ['W', 17.9, 25.5, -0.02, 2.58, 0.03, 'two'], ['W', 25.5, 33.1, -0.02, 2.58, 0.03, 'three'], ['W', 33.1, 40.75, -0.02, 2.58, 0.03, 'one']],
  pictures: { left: [450, 258, half(0)], right: [450, 258, half(9.325)], frieze: [300, 36, frieze], flutes: [328, 214, flutes],
    one: [280, 97, yard(11, [[0.02, 0.27, '#d7d3e4', '#5a54a0', 3], [0.3, 0.6, '#c9c8c4', '#232228', 4], [0.66, 0.97, '#79b487', '#2b3f8c', 3]])], two: [280, 97, yard(23, [[0.03, 0.42, '#7a2536', '#1b1a24', 5], [0.47, 0.96, '#b9bcc6', '#5f64a4', 5]])], three: [280, 97, yard(37, [[0.03, 0.42, '#3fae62', '#223f9a', 3], [0.47, 0.96, '#6b6664', '#d9d5cf', 3]])] },
  // the strip between the two ways is bare paving with poles on it: no bushes
  street: [...[3, 11, 18].map((u) => ['clear', 'N', u, 3, 5, 'tree']), ...[-26, -20, -14, -8, -2, 4, 10, 16, 22, 28, 34, 40].map((u) => ['clear', 'N', u, 11, 5, 'tree'])],
};

// --- Academy and LouLou, beige under a red parapet, with the bus stop before them ---
const BEIGE = 0xa68c7b, CLUBS = [[29.6, 6.7, 0], [28.2, 5, 2], [30.2, 3.7, 2], [28.4, 1.9, 0], [24.6, -3.7, 1], [37.8, -12, 1], [43.9, -3.1, 0]], CL = long(CLUBS, 4), CE = long(CLUBS, 5);
function academy(g, w, h) {
  ground(g, w, h, '#37363a'), oval(g, '#e9e8e4', w * 0.44, h * 0.27, 9, 8), oval(g, '#e9e8e4', w * 0.54, h * 0.22, 7, 9, 0.6), line(g, '#e9e8e4', 4, [[w * 0.36, h * 0.38], [w * 0.5, h * 0.3], [w * 0.64, h * 0.36]]);
  says(g, 'academy', w * 0.5, h * 0.5, w * 0.86, 'brush', h * 0.42, '#f1f0ec'), says(g, 'Piraeus club', w * 0.54, h * 0.78, w * 0.7, 'thin', h * 0.2, '#e4e2de', 400);
}
const grille = (g, w, h) => { ground(g, w, h, '#d9d8d4'), box(g, '#4b5560', 9, 9, w / 2 - 13, h - 18), box(g, '#4b5560', w / 2 + 4, 9, w / 2 - 13, h - 18); for (let x = 3; x < w; x += 9) box(g, '#2a2422', x, 0, 1.6, h); for (let y = 3; y < h; y += 9) box(g, '#2a2422', 0, y, w, 1.6); };
const gates = (g, w, h) => { ground(g, w, h, '#33393c'), box(g, '#9aa1a0', 6, 6, w - 12, h * 0.22); for (let x = 6; x < w - 6; x += 7) box(g, '#33393c', x, 6, 1.5, h * 0.22); for (const t of [1 / 3, 2 / 3]) box(g, '#1d2123', w * t - 2, 0, 4, h); oval(g, '#c8a23a', w / 2, h * 0.5, 7), oval(g, '#8d2b26', w / 2, h * 0.5, 5); };
const clubs = {
  name: 'peiraios-eyadnis clubs', at: AT, seed: 3854, levels: 1, gf: 5.7, fh: 3, back: 0, first: 9, paint: BEIGE, worn: 0.1, ring: CLUBS,
  frames: { N: { wall: 4 }, E: { wall: 5 } }, storeys: { 4: [[CL, 'blind']], 5: [[CE, 'blind']] },
  plain: [['N', 0, null, -0.8, 5.7, 0, BEIGE], ['E', 0, null, -0.8, 5.7, 0, BEIGE]], panes: [],
  boxes: [
    ['N', 0, CL, 5.75, 6.75, -0.2, 0.06, 0xa3302c], ['E', 0, CE, 5.75, 6.75, -0.2, 0.06, 0xa3302c], ['N', 0, CL, 5.62, 5.76, 0, 0.12, 0xcfc6ba], ['N', 0, CL, -0.6, 0.22, 0, 0.05, 0x8f7a6c],
    ['N', 0.7, 1.85, 0, 2.2, 0, 0.05, 0xb79a55], ['N', 0.62, 1.93, 2.95, 3.05, 0, 0.1, 0x4a3b33], ['N', 2.35, 5.65, 3.08, 3.18, 0, 0.12, 0x4a4542],
    ...[0.6, 2.6, 4.9].flatMap((u) => [['N', u, u + 0.06, 5.1, 5.16, 0, 0.7, 0x3a3533], ['N', u - 0.3, u + 0.4, 5.02, 5.12, 0.6, 0.85, 0x2f2c2b]]),
    // the shelter of the stop
    ['N', 8.9, 14.9, 2.55, 2.68, 0.6, 2, 0xb8b0a4], ...[10.6, 12.4, 14.4].map((u) => ['N', u, u + 0.09, 0, 2.55, 0.8, 0.89, 0x26282a]), ['N', 10.7, 12.4, 0.45, 0.52, 0.85, 1.25, 0x26282a], ['N', 10.7, 12.4, 0.52, 0.95, 0.82, 0.86, 0x26282a],
  ],
  boards: [['N', 2.55, 4.95, 3.4, 4.85, 0.1, 'academy', 0.35], ['N', 2.5, 5.5, 0, 3.08, 0.06, 'gates'], ['N', 10.2, 12, 3.1, 4.45, 0.14, 'grille'], ['N', 0.75, 1.8, 2.22, 2.95, 0.06, 'grille'], ['N', 0.1, 2.4, 3.55, 4.5, 0.03, 'loulou', 0.2]],
  pictures: { academy: [264, 160, academy], gates: [180, 185, gates], grille: [120, 92, grille], loulou: [230, 95, (g, w, h) => { ground(g, w, h, '#a68c7b'), says(g, 'LouLou', w / 2, h * 0.52, w * 0.9, 'brush', h * 0.7, '#b3322d'); }] },
  street: [['clear', 'N', 4, 3, 5, 'tree'], ['clear', 'N', 12, 3, 5, 'tree']],
};

// --- Fantazy, dark blue under two flat roofs that stick far out ---
const INK = 0x2a313a, NIGHT = 0x17191d, FAN = [[-7, 29.9, 0], [-10.6, 32.4, 0], [-15.7, 22.9, 1], [0.8, 11.7, 1], [6.7, 19.4, 0]], FN = long(FAN, 2), FE = long(FAN, 3);
const lips = (g, x, y, k, turn) => { g.save(), g.translate(x, y), g.rotate(turn), g.scale(k, k), (g.fillStyle = '#b3252b'), g.beginPath(), g.moveTo(-30, 0), g.quadraticCurveTo(-14, -19, 0, -10), g.quadraticCurveTo(14, -19, 30, 0), g.quadraticCurveTo(0, 26, -30, 0), g.fill(), (g.fillStyle = '#f0d9d2'), g.beginPath(), g.moveTo(-22, -1), g.quadraticCurveTo(0, -8, 22, -1), g.quadraticCurveTo(0, 7, -22, -1), g.fill(), g.restore(); };
const fantazy = (g, w, h) => { ground(g, w, h, '#141416'), lips(g, w * 0.07, h * 0.58, h / 70, -0.35), says(g, 'FANTAZY', w * 0.5, h * 0.53, w * 0.7, 'plain', h * 0.8, '#e9e6e2', 500), lips(g, w * 0.93, h * 0.42, h / 70, 0.3); };
const american = (g, w, h) => { ground(g, w, h, '#1b1c1f'); for (let x = 0; x < w; x += 8) box(g, '#101113', x, 0, 2, h); const f = g.createLinearGradient(0, 0, w * 0.34, h); f.addColorStop(0, '#5a2a22'), f.addColorStop(0.5, '#c08058'), f.addColorStop(1, '#2a1512'), (g.fillStyle = f), g.fillRect(w * 0.02, h * 0.1, w * 0.3, h * 0.8), says(g, 'AMERICAN', w * 0.76, h * 0.45, w * 0.42, 'slab', h * 0.5, '#a5604c'); };
/** Double doors of white and red that hang on the wall like a smile. */
function smile(g, w, h) {
  ground(g, w, h, '#2a313a'); const y = (x, o) => h * o + h * 0.36 * Math.sin((Math.PI * x) / w);
  const strip = (a, z, o1, o2, col) => { (g.fillStyle = col), g.beginPath(); for (let k = 0; k <= 8; k++) { const x = a + ((z - a) * k) / 8; g[k ? 'lineTo' : 'moveTo'](x, y(x, o1)); } for (let k = 8; k >= 0; k--) { const x = a + ((z - a) * k) / 8; g.lineTo(x, y(x, o2)); } g.fill(); };
  strip(0, w, 0, 0.62, '#b8232b'); for (const [a, z] of [[0.02, 0.16], [0.29, 0.46], [0.54, 0.71], [0.84, 0.98]]) strip(w * a, w * z, 0.05, 0.56, '#e6e2dd'); for (const t of [0.225, 0.5, 0.775]) box(g, '#e6e2dd', w * t - 2, y(w * t, 0.2), 4, h * 0.2);
}
const upstairs = (g, w, h) => { ground(g, w, h, '#39424c'); const r = dice(19), n = 8, q = w / n; for (let k = 0; k < n; k++) { const open = k === 1 || k === 5; box(g, open ? '#d5d6d3' : '#2b333c', k * q + 1, h * 0.1, q - 2, h * 0.66), box(g, open ? '#0c0d0f' : '#4c5a66', k * q + 4, h * 0.1 + 3, q - 8, h * 0.66 - 6); if (!open) for (let j = 0; j < 5; j++) oval(g, 'rgba(150,160,164,.5)', k * q + 6 + (q - 14) * r(), h * (0.15 + 0.5 * r()), 1 + 5 * r(), 1 + 3 * r()); } };
const mesh = (g, w, h) => { ground(g, w, h, '#26292c'); for (let y = 0; y < h; y += 5) box(g, y % 10 ? '#4a4a48' : '#3a3b3b', 0, y, w, 2); for (let x = 0; x < w; x += 6) box(g, '#303335', x, 0, 1.5, h); box(g, '#15171a', w / 2 - 3, 0, 6, h); };
const way = (g, w, h) => { ground(g, w, h, '#0c0c0e'); const f = g.createRadialGradient(w * 0.55, h * 0.4, 0, w * 0.55, h * 0.4, w * 0.6); f.addColorStop(0, '#5b2226'), f.addColorStop(1, 'rgba(12,12,14,0)'), (g.fillStyle = f), g.fillRect(0, 0, w, h), box(g, '#8b8f92', 0, h * 0.62, w, 2), box(g, '#8b8f92', w * 0.62, h * 0.1, 2, h * 0.9), box(g, '#24262a', 0, 0, w, h * 0.09); };
const strokes = (g, w, h) => { ground(g, w, h, '#101114'); const r = dice(7); for (let y = 8; y < h - 8; y += 11) line(g, '#c9c8c6', 2.2, [[w * 0.3, y], [w * (0.4 + 0.3 * r()), y + 6 * r()], [w * 0.7, y + 5]]); };
const fan = {
  name: 'peiraios-eyadnis fantazy', at: AT, seed: 14341, levels: 1, gf: 6.7, fh: 3, back: 0, first: 9, paint: INK, ring: FAN,
  frames: { N: { wall: 2 }, E: { wall: 3 } }, storeys: { 2: [[FN, 'blind']], 3: [[FE, 'blind']] },
  plain: [['N', 0, null, -0.8, 6.7, 0, INK], ['E', 0, null, -0.8, 6.7, 0, INK]],
  panes: [],
  boxes: [
    ['N', 0, FN, -0.6, 0.3, 0, 0.1, 0x5c2523], ['E', 0, FE, -0.6, 0.3, 0, 0.1, 0x3a2524], ['N', -0.02, 0.5, -0.4, 5, 0, 0.12, NIGHT], ['E', FE - 0.5, FE + 0.02, -0.4, 5, 0, 0.12, NIGHT], ['E', 4.35, 4.75, -0.4, 5, 0, 0.1, NIGHT],
    ['N', 0.6, 3.9, 3.15, 3.55, 0, 0.3, 0xa02a28], ['E', 0.4, 4.3, 3.15, 3.55, 0, 0.3, 0xa02a28], ['E', 4.8, FE - 0.5, 3.15, 3.55, 0, 0.3, 0xa02a28], ['N', 4, FN, 3.4, 4.75, 0, 0.1, 0x141416],
    ['N', 4.3, 4.5, 0, 3.4, 0, 0.2, 0x0d0e10], ['N', 7.3, 7.5, 0, 3.4, 0, 0.2, 0x0d0e10], ['N', 4.3, 7.5, 2.9, 3.4, 0, 0.18, 0x0d0e10],
    ['N', 13.7, 14.9, 0, 2.3, 0, 0.06, 0x14171b], ['N', 18.3, 19.5, 0, 1.75, 0, 0.06, 0x14171b], ['N', 9.2, 10, 1.4, 2.5, 0, 0.05, 0x111317], ['N', 12.4, 13.2, 1.5, 2.6, 0, 0.05, 0x111317],
    ...[3.95, 7.6, 11.6, 15.4].map((u) => ['N', u, u + 0.34, -0.4, 3.4, 0, 0.12, 0x101114]),
    ['N', -1.6, FN + 0.9, 7.55, 7.75, -1, 1.1, 0x3f4145], ['E', -0.2, FE + 1.1, 7.55, 7.75, -1, 1.1, 0x3f4145], ['N', 0.6, 5.1, 5.95, 7.3, 0, 0.05, 0x1b2026],
    // the bent pipe before the way in
    ['N', 4.3, 9.2, 0.92, 0.97, 1.75, 1.8, 0x6d5c4d], ...[4.3, 6.7, 9.15].map((u) => ['N', u, u + 0.05, -0.3, 0.92, 1.75, 1.8, 0x6d5c4d]),
  ],
  sweeps: [{ path: [['E', 0], ['E'], ['N', FN]], col: 0x8b8c8b, profile: [[0, 4.95], [1.5, 5.02], [1.6, 5.06], [1.6, 5.36], [0, 5.42]] }, { path: [['E', 0], ['E'], ['N', FN]], col: 0x24262a, profile: [[0, 4.9], [1.56, 4.98], [1.56, 5.04], [0, 5]] }],
  boards: [['N', 4.1, 10.9, 3.5, 4.6, 0.13, 'fantazy', 0.8], ['N', 11.4, 18.9, 3.5, 4.6, 0.13, 'american', 0.25], ['N', 15.85, 19.6, 1.8, 3.38, 0.05, 'smile', 0.1], ['N', 5.2, 19.7, 5.6, 7.5, 0.04, 'upstairs'], ...[3.97, 7.62, 11.62, 15.42].map((u) => ['N', u, u + 0.3, 1.2, 3.3, 0.14, 'strokes']),
    ['N', 0.6, 3.85, 0.3, 3.15, 0.04, 'mesh'], ['N', 4.5, 7.3, 0, 2.9, 0.05, 'way', 0.1], ['E', 0.45, 4.3, 0.3, 3.15, 0.04, 'mesh'], ['E', 4.8, FE - 0.55, 0.3, 3.15, 0.04, 'mesh'], ...[0.7, 1.8, 2.9, 4].map((u) => ['N', u, u + 1, 6.05, 7.2, 0.07, 'pane'])],
  pictures: { fantazy: [540, 87, fantazy], american: [525, 77, american], smile: [228, 96, smile], upstairs: [440, 57, upstairs], strokes: [22, 150, strokes], way: [100, 104, way], mesh: [180, 130, mesh], pane: [50, 58, (g, w, h) => { ground(g, w, h, '#c3c6c5'), box(g, '#5d6972', 4, 4, w - 8, h - 8), box(g, '#8d6a50', 8, h * 0.6, w * 0.4, h * 0.2); }] },
  glows: [['N', 7, 1.4, 3.4, 2.6, 1, 1]],
  street: [['clear', 'N', 2, 3, 5, 'tree'], ['clear', 'N', 10, 3, 5, 'tree'], ['clear', 'N', 18, 3, 5, 'tree']],
};

// --- the black porch beside it and the white wall ---
const LOW = [[-25.3, 29.4, 1], [-15.7, 22.9, 0], [-4.5, 43, 2], [-10.4, 45.4, 2], [-16.2, 35.9, 2], [-20.3, 37.6, 0]], LN = long(LOW, 0);
const rays = (g, x, y, r) => { oval(g, '#dcdad6', x, y, r); for (const a of [0, 2.094, 4.189]) (g.fillStyle = '#17181a'), g.beginPath(), g.moveTo(x, y), g.arc(x, y, r * 0.85, a, a + 1.05), g.fill(); oval(g, '#dcdad6', x, y, r * 0.24); };
const white = (s, w0) => (g, w, h) => { ground(g, w, h, '#b9b6b6'), stains(g, w, h, s); const m = w / w0; tag(g, 0.3 * m, h * 0.35, 1.9 * m, 0.5 * m, s, '#26262b', 2.6), tag(g, 2.6 * m, h * 0.45, 1.4 * m, 0.9 * m, s + 4, '#4fb0ae', 2.4), tag(g, 0.6 * m, h * 0.62, 1.8 * m, 0.7 * m, s + 9, '#4fb0ae', 2), blobs(g, 3.6 * m, h * 0.4, 2.2 * m, 1.5 * m, s, '#c9d6dc', '#3f6f9c', 3), tag(g, 1.2 * m, h * 0.82, 2.4 * m, 0.5 * m, s + 13, '#26262b', 3.4); };
const porch = {
  name: 'peiraios-eyadnis porch', at: AT, seed: 14340, levels: 1, gf: 3.3, fh: 3, back: 0, first: 9, paint: 0xb9b6b6, worn: 0.4, ring: LOW,
  frames: { N: { wall: 0 } }, storeys: { 0: [[LN, 'blind']] }, plain: [['N', 0, 5.4, -0.8, 3.3, 0, 0x18191c], ['N', 5.4, null, -0.8, 3.3, 0, 0xb9b6b6]],
  panes: [],
  boxes: [['N', 0.05, 5.4, 2.9, 3.75, 0, 1.3, 0x1c1e22], ['N', 0.05, 0.5, -0.4, 2.9, 0, 1.1, 0x1c1e22], ['N', 4.9, 5.4, -0.4, 2.9, 0, 1.1, 0x1c1e22], ['N', 5.4, LN, 4.2, 4.3, -0.3, 0.12, 0x9b6a4e]],
  cloths: [['N', 0.6, 4.4, 4.25, 0.9, 0.45, 0xa32a2a]],
  boards: [['N', 1.2, 4.2, 0, 2.6, 0.04, 'dark'], ['N', 0.1, 5.35, 2.95, 3.7, 1.32, 'rays'], ['N', 5.45, LN - 0.02, 0, 4.1, 0.03, 'white']],
  pictures: { dark: [60, 52, (g, w, h) => { ground(g, w, h, '#0b0b0d'), box(g, '#2c1618', w * 0.55, h * 0.1, w * 0.35, h * 0.9); }], rays: [320, 46, (g, w, h) => { ground(g, w, h, '#1c1e22'), rays(g, w * 0.12, h / 2, h * 0.36), rays(g, w * 0.88, h / 2, h * 0.36), line(g, '#8d8f92', 5, [[w * 0.36, h * 0.5], [w * 0.45, h * 0.46], [w * 0.54, h * 0.54], [w * 0.64, h * 0.5]]); }], white: [270, 180, white(29, 6.1)] },
};

// --- the garage round the corner ---
const SHED = [[-1.6, 41, 2], [-4.5, 43, 0], [-10.6, 32.4, 0], [-7, 29.9, 2], [-3.4, 35.1, 2], [2.8, 31.1, 2], [-1.5, 25.6, 0], [6.7, 19.4, 1], [14.1, 29, 0]], SE = long(SHED, 7);
function service(g, w, h) {
  const m = w / 12.1, r = dice(53); ground(g, w, h, '#d9d5cb'), stains(g, w, h, 41, 16, '150,110,70');
  box(g, '#e4e1da', 0, 0, w, 0.55 * m), box(g, '#c39a35', 0, 0.55 * m, w, 0.22 * m);
  for (let k = 0; k < 13; k++) line(g, '#4c5260', 0.075 * m, [[(0.5 + k * 0.42) * m, 0.42 * m], [(0.6 + k * 0.42) * m, 0.14 * m], [(0.7 + k * 0.42) * m, (0.2 + 0.2 * r()) * m]]);
  says(g, 'SERVICE', 9.3 * m, 0.29 * m, 3 * m, 'plain', 0.44 * m, '#a8402c');
  box(g, '#d9a71c', 4.4 * m, 0.77 * m, 4.2 * m, h), box(g, '#26262a', 4.65 * m, 1.95 * m, 3.8 * m, h), box(g, '#cdd8da', 4.7 * m, 2 * m, 3.7 * m, h);
  // two creatures of a comic
  for (let k = 0; k < 9; k++) oval(g, '#26262a', (5 + (k % 5) * 0.32) * m, (2.4 + 0.14 * (k % 2) + 0.7 * Math.floor(k / 5)) * m, 0.3 * m); for (let k = 0; k < 9; k++) oval(g, '#58a9bd', (5 + (k % 5) * 0.32) * m, (2.4 + 0.14 * (k % 2) + 0.7 * Math.floor(k / 5)) * m, 0.25 * m);
  oval(g, '#58a9bd', 5.6 * m, 2.9 * m, 0.72 * m, 0.55 * m); for (const x of [5.3, 5.65, 6]) oval(g, '#f0eee4', x * m, 2.65 * m, 0.17 * m, 0.24 * m), oval(g, '#1c1c20', x * m, 2.72 * m, 0.08 * m, 0.12 * m), oval(g, '#b3252b', (x - 0.4) * m, 3.35 * m, 0.13 * m);
  for (let k = 0; k < 8; k++) oval(g, '#7d83ad', (7.5 + 0.45 * Math.cos(k * 0.785)) * m, (2.85 + 0.5 * Math.sin(k * 0.785)) * m, 0.34 * m); oval(g, '#96574a', 7.5 * m, 3.05 * m, 0.4 * m, 0.55 * m), oval(g, '#c5262e', 7.34 * m, 2.9 * m, 0.16 * m), oval(g, '#c5262e', 7.7 * m, 2.9 * m, 0.16 * m), oval(g, '#e4cf3a', 7.55 * m, 3.3 * m, 0.2 * m, 0.13 * m), line(g, '#e4cf3a', 0.09 * m, [[6.2 * m, 3.2 * m], [6.5 * m, 3.4 * m], [6.75 * m, 3.15 * m], [7.4 * m, 3.35 * m]]);
  blobs(g, 0.6 * m, 2.15 * m, 2.9 * m, 1.5 * m, 13, '#a9a7a8', '#1f1e22', 4), tag(g, 3.3 * m, 1.3 * m, 0.9 * m, 0.4 * m, 3, '#26262b', 2), tag(g, 0.2 * m, 1.6 * m, 0.8 * m, 0.5 * m, 17, '#c23a5c', 2), tag(g, 8.8 * m, 1.6 * m, 2 * m, 0.45 * m, 21, '#26262b', 2.4), blobs(g, 8.8 * m, 2.4 * m, 2 * m, 1.2 * m, 27, '#232327', '#5fae96', 3), box(g, '#b5b1a8', 11 * m, 2.2 * m, 0.9 * m, 0.9 * m), box(g, '#7f7b72', 0, h - 0.2 * m, w, 0.2 * m);
}
const shed = {
  name: 'peiraios-eyadnis service', at: AT, seed: 14342, levels: 1, gf: 3.45, fh: 3, back: 0, first: 9, paint: 0xcfcabf, worn: 0.4, ring: SHED,
  frames: { E: { wall: 7 } }, storeys: { 7: [[SE, 'blind']] }, plain: [['E', 0, null, -0.8, 3.45, 0, 0xcfcabf]], panes: [],
  boxes: [['E', 0.05, SE - 0.05, 4.36, 4.46, -0.5, 0.45, 0x5a4038]],
  boards: [['E', 0.02, SE - 0.02, 0, 4.3, 0.03, 'service']], pictures: { service: [470, 167, service] },
};

// --- Voodoo, a store of rough stone under tiles, and the way into Φωταέριο beside it, both over steps ---
const STONE = 0xb9a88f, TILE = 0x9c4a36, UMBER = 0x685b59, OLD = [[-8.9, -18.6, 1], [-27.9, -46.7, 1], [-27.9, -49.7, 1], [-0.1, -52.2, 0], [7.93, -28.88, 1]], OW = long(OLD, 0), OS = long(OLD, 4), FLOOR = 1.3;
/** Rough stones, w by h pixels, the same ones wherever the picture is cut. */
const stones = (g, w, h, s) => { ground(g, w, h, '#83745f'); const r = dice(s); for (let y = 0, k = 0; y < h; y += 9, k++) for (let x = -12 * r(); x < w; ) { const q = 9 + 16 * r(); oval(g, ['#cdbb9e', '#bda88a', '#d9cbb2', '#a99477', '#c6b091', '#b59a78'][Math.floor(6 * r())], x + q / 2, y + 5 + 2 * r(), q / 2 - 0.6, 4.6 + r(), 0.3 * (r() - 0.5)), (x += q); } };
const voodoo = (g, x, y, size, wide, col) => { says(g, 'V', x - wide * 0.42, y, wide, 'thin', size, col, 300), says(g, 'd', x + wide * 0.17, y - size * 0.03, wide, 'thin', size * 0.9, col, 300); g.strokeStyle = col, g.lineWidth = Math.max(1.6, size * 0.06); for (const t of [-0.2, 0, 0.32, 0.46]) g.beginPath(), g.arc(x + wide * t, y + size * 0.12, size * 0.23, 0, 7), g.stroke(); };
/** The gable in rows, each as wide as the roof lets it be: a board has no slanting edges. */
const ROWS = Array.from({ length: 10 }, (_, k) => { const y = 5.2 + 0.23 * k; return { y, wide: 5.4 * (1 - (y + 0.17 - 5.2) / 2.5) }; });
const row = ({ y, wide }) => [Math.round(wide * 100), 12, (g) => { g.save(), g.translate(-(5.3 - wide) * 50, -(7.6 - y - 0.23) * 50), stones(g, 530, 125, 61), voodoo(g, 265, 74, 44, 128, '#2c2a2a'), g.restore(); }];
const module = (g, w, h) => { stones(g, w, h, 67); const x = w / 2 - 20, y = h * 0.24; box(g, '#a9877a', x - 5, y - 5, 50, 46), box(g, '#3b4654', x, y, 40, 36); for (let k = 1; k < 4; k++) box(g, '#b09086', x + 10 * k - 1, y, 2, 36); for (let k = 1; k < 3; k++) box(g, '#b09086', x, y + 12 * k - 1, 40, 2); };
const wood = (g, w, h) => { ground(g, w, h, '#6f3a20'); const a = w / 9, b = h / 7; for (let x = 0; x < 9; x++) for (let y = 0; y < 7; y++) box(g, '#8a4a2a', x * a + 2, y * b + 2, a - 4, b - 4), box(g, '#7b4024', x * a + 6, y * b + 6, a - 12, b - 12); box(g, '#43210f', 0, h * 0.62, w, 3); };
/** Dark panes in which the eye across the street is mirrored. */
const dusk = (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#3d4550'), f.addColorStop(0.45, '#23272c'), f.addColorStop(1, '#121315'), (g.fillStyle = f), g.fillRect(0, 0, w, h); for (const x of [0.17, 0.83]) oval(g, 'rgba(150,146,152,.3)', w * x, h * 0.45, w * 0.1, h * 0.12), oval(g, 'rgba(20,34,24,.7)', w * x, h * 0.45, h * 0.1); box(g, 'rgba(255,214,150,.25)', w * 0.36, h * 0.12, w * 0.28, 2); };
const leaves = (g, w, h) => { const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#b4743a'), f.addColorStop(0.5, '#c98b4c'), f.addColorStop(1, '#ad6e36'), (g.fillStyle = f), g.fillRect(0, 0, w, h); for (let k = 1; k < 8; k++) box(g, 'rgba(90,50,20,.35)', (w * k) / 8, 0, 1, h); box(g, '#5a3517', w / 2 - 1, 0, 2, h), box(g, '#2a2422', w / 2 - 9, h * 0.38, 3, h * 0.24), box(g, '#2a2422', w / 2 + 6, h * 0.38, 3, h * 0.24); };
const steps = (u0, u1, col, dark) => [0, 1, 2, 3, 4, 5].flatMap((k) => [['S', u0, u1, -0.5, FLOOR - 0.21 * (k + 1), 0, 2.3 + 0.38 * (k + 1), k % 2 ? dark : col]]);
const old = {
  name: 'peiraios-eyadnis voodoo', at: AT, seed: 25940, levels: 1, gf: 4.25, fh: 3, back: 0, first: 9, paint: STONE, ring: OLD,
  frames: { S: { wall: 4 }, W: { wall: 0 }, B: { wall: 1 }, K: { wall: 2 } }, storeys: { 4: [[10.6, 'blind'], [OS, 'blind', { tint: UMBER }]], 0: [[OW, 'blind']], 1: [[long(OLD, 1), 'blind']], 2: [[long(OLD, 2), 'blind']] },
  plain: [['S', 0, 10.6, -0.8, 4.25, 0, STONE], ['S', 10.6, null, -0.8, 5.36, 0.02, UMBER], ['W', 0, null, -0.8, 4.25, 0, STONE], ['B', 0, null, -0.8, 4.25, 0, STONE], ['K', 0, null, -0.8, 4.25, 0, STONE]],
  panes: [],
  boxes: [
    ['S', -0.1, 10.75, -0.5, FLOOR, 0, 2.3, 0xb7aa98], ['S', 10.75, OS, -0.5, FLOOR, 0, 2.3, 0x59585b], ...steps(1.5, 8.3, 0xc2b6a5, 0xb3a796), ...steps(10.9, OS - 0.1, 0x66656a, 0x59585c),
    ['S', -0.2, 1.5, -0.5, 1.45, 1.8, 4.9, 0xd8d3ca], ['S', 8.3, 10.9, -0.5, 1.45, 1.8, 4.9, 0xd8d3ca],
    ['S', 0.8, 9.4, 4.32, 4.5, 0, 1, 0x3b302c], ...[1.95, 6].flatMap((u) => [['S', u, u + 0.2, FLOOR, 4.32, 0, 0.16, 0x35302e], ['S', u + 2.5, u + 2.7, FLOOR, 4.32, 0, 0.16, 0x35302e], ['S', u, u + 2.7, 3.7, 4.32, 0, 0.14, 0x35302e]]),
    ['S', 10.6, 11.3, -0.5, 5.5, 0, 0.5, 0x8b817d], ['S', 10.8, OS, 5.3, 6.35, 0, 3, 0x5d5054], ['S', 14, 14.2, FLOOR, 4.05, 0, 0.12, 0x2a2829], ['S', 16.4, 16.6, FLOOR, 4.05, 0, 0.12, 0x2a2829], ['S', 15.25, 15.35, FLOOR, 4.05, 0, 0.12, 0x2a2829], ['S', 12, 18.6, 4, 4.1, 0, 0.12, 0x2a2829],
  ],
  rails: [['S', -0.15, 1.45, 1.45, 0.75, 4.8, 'glass', 0xb9cfc4]],
  sweeps: [{ path: [['W', 0], ['W', OW]], col: STONE, profile: [[-0.02, 5.1], [-5.3, 7.6], [-10.58, 5.1]] }, { path: [['W', -0.3], ['W', OW + 0.4]], col: TILE, profile: [[0.45, 5.02], [0.45, 5.18], [-5.3, 7.85], [-5.3, 7.66], [0.45, 5.02]] }, { path: [['W', -0.3], ['W', OW + 0.4]], col: TILE, profile: [[-5.3, 7.66], [-5.3, 7.85], [-11.05, 5.18], [-11.05, 5.02], [-5.3, 7.66]] }],
  boards: [['S', 0.02, 10.58, FLOOR, 5.2, 0.04, 'front'], ...ROWS.map(({ y, wide }, k) => ['S', 5.3 - wide, 5.3 + wide, y, y + 0.23, 0.04, `row${k}`, 0]), ['S', 2.15, 4.45, FLOOR, 3.7, 0.08, 'leaves'], ['S', 6.2, 8.5, FLOOR, 3.7, 0.08, 'leaves'],
    ['S', 12, 18.6, FLOOR, 4, 0.05, 'dusk', 0.12], ['S', 12.9, 17.7, 4.3, 5.1, 0.06, 'name', 0.5], ['W', 0.1, 6.4, 0, 4.9, 0.05, 'wood'], ...[0, 1, 2, 3, 4, 5].map((k) => ['W', 6.5 + k * 4.565, 6.5 + (k + 1) * 4.565, 0, 5.05, 0.03, 'module']), ['W', OW - 3.1, OW - 0.1, 3.75, 4.95, 0.12, 'sign', 0.4]],
  pictures: { front: [424, 156, (g) => { g.scale(0.8, 0.8), stones(g, 530, 195, 59); }], ...Object.fromEntries(ROWS.map((q, k) => [`row${k}`, row(q)])), leaves: [110, 116, leaves], name: plate(430, 72, '#423937', [['ΦΩΤΑΕΡΙΟ', 0.54, 'tech', 62, '#d8d6d3']]), dusk: [230, 94, dusk], wood: [200, 154, wood], module: [185, 204, (g) => { g.scale(0.9, 0.9), module(g, 205, 227); }], sign: [220, 88, (g, w, h) => { ground(g, w, h, '#19191b'), voodoo(g, w * 0.5, h * 0.5, 58, 150, '#d9d7d2'); }] },
  glows: [['S', 5.3, 3, 3.2, 2.4, 1.7, 1], ['S', 15.3, 2.4, 3.2, 2.3, 2, 1.6]],
  street: [...[3, 10, 17].map((u) => ['clear', 'S', u, 9, 6, 'tree']), ['clear', 'S', 3, 6, 6, 'stuff'], ['clear', 'S', 13, 6, 6, 'stuff'], ...[2, 9, 16, 23, 30].map((u) => ['clear', 'W', u, 6, 5, 'tree']), ['clear', 'W', 43.1, 10.5, 2.5, 'tree'],
    // olives: the game has no such kind, and this is the nearest in shape; they are rooted in the pavement, so any smaller and the crown sinks into the trough
    ['orange', 'S', 9.6, 3.4, 0.68], ['orange', 'S', 0.65, 3.6, 0.66]],
};

// --- the hall of Φωταέριο: white slabs hung between steel posts, and a flank of red slats ---
const PALE = 0xf1efea, STEEL = 0x6b6a6d, BRICK = 0x8f4537, BIGR = [[-0.1, -52.2, 1], [36.6, -55.9, 1], [42.66, -47, 1], [8.67, -26.7, 1]], GF = long(BIGR, 2), GB = long(BIGR, 3), BAY = GF / 5, OUT = 2.1;
const slats = (g, w, h) => { ground(g, w, h, '#9a4a3b'); for (let y = 0; y < h; y += 8) box(g, '#5f281f', 0, y, w, 2.6), box(g, '#ae5a48', 0, y + 3, w, 1.6); };
const under = (g, w, h) => { ground(g, w, h, '#8f8980'), box(g, '#7d756b', 0, 0, w, h * 0.45), box(g, '#a5a29d', 0, h * 0.45, w, h * 0.55), box(g, '#5f5a54', 0, h * 0.44, w, 3), box(g, '#6f6b66', w * 0.3, 0, 2, h), (g.strokeStyle = '#7f7b76'), (g.lineWidth = 2), g.strokeRect(w * 0.36, h * 0.5, w * 0.24, h * 0.48); };
const garage = (g, w, h) => { ground(g, w, h, '#1b1b1d'), box(g, '#29292c', w * 0.03, h * 0.05, w * 0.6, h * 0.95); for (let y = 4; y < h; y += 7) box(g, '#2b2b2d', w * 0.66, y, w * 0.32, 3); says(g, 'ΦΩΤΑΕΡΙΟ', w * 0.35, h * 0.45, w * 0.44, 'tech', h * 0.14, '#dcdad6'); };
const works = {
  name: 'peiraios-eyadnis fotaerio', at: AT, seed: 19141, levels: 4, gf: 4.4, fh: 3.05, back: 0, first: 9, paint: 0xa19b95, ring: BIGR,
  frames: { F: { wall: 2 }, B: { wall: 3 }, E: { wall: 1 }, K: { wall: 0 } }, storeys: { 0: [[long(BIGR, 0), 'blind']], 1: [[long(BIGR, 1), 'blind']], 2: [[GF, 'blind']], 3: [[GB, 'blind', { tint: BRICK }]] },
  plain: [['F', 0, null, -0.8, 4.4, 0, 0x8f8980], ['B', 0, null, -0.8, 5, 0.01, 0x87817d], ['E', 0, null, -0.8, 4.4, 0, 0xa19b95], ['K', 0, null, -0.8, 4.4, 0, 0xa19b95]], panes: [],
  boxes: [
    ...[0, 1, 2, 3, 4].flatMap((k) => [['F', k * BAY + (k ? 0.35 : 0), (k + 1) * BAY - 0.35, 4.3, 14.3, 0, OUT, PALE], ['F', (k + 1) * BAY - 0.3, (k + 1) * BAY - 0.05, -0.5, 15, OUT - 0.4, OUT + 0.35, STEEL], ['F', (k + 1) * BAY + 0.05, (k + 1) * BAY + 0.3, -0.5, 15, OUT - 0.4, OUT + 0.35, STEEL], ['F', (k + 1) * BAY - 0.05, (k + 1) * BAY + 0.05, -0.5, 15, OUT - 0.4, OUT + 0.12, 0x353537], ['F', (k + 1) * BAY - 0.45, (k + 1) * BAY + 0.45, -0.5, 4.3, OUT - 1.4, OUT - 0.4, 0x4a4643]]),
    // the wall beside the way in goes on to the street, under the first slab
    ['F', 0, 0.3, -0.5, 4.3, 0, OUT, 0x9a948f], ['B', 0, GB + OUT + 0.6, 14.15, 14.75, -0.6, 1, 0x57585c],
  ],
  rails: [['F', 0.5, GF - 0.5, 14.6, 1.4, 0.7, 'glass', 0x9fb2ba]],
  boards: [...[0, 1, 2].map((k) => ['B', (k * (GB + OUT)) / 3, ((k + 1) * (GB + OUT)) / 3, 5, 14.15, 0.03, 'slats']), ['B', GB + OUT - 3.7, GB + OUT - 0.2, 12.9, 13.9, 0.1, 'high', 0.5], ['F', 0.35, BAY - 0.5, 0, 4.2, 0.05, 'garage', 0.12], ...[1, 2, 3, 4].map((k) => ['F', k * BAY + 0.1, (k + 1) * BAY - 0.1, 0, 4.25, 0.05, 'under'])],
  pictures: { slats: [120, 216, slats], high: plate(280, 80, '#1d1d1f', [['ΦΩΤΑΕΡΙΟ', 0.54, 'tech', 58, '#efeeea']]), garage: [300, 172, garage], under: [190, 106, under] },
  street: [6, 15, 24, 33].map((u) => ['clear', 'F', u, 7, 6.5, 'tree']),
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '10_26': { 3869: hall, 3854: clubs, 14341: fan, 14340: porch, 14342: shed, 25940: old, 19141: works } };
