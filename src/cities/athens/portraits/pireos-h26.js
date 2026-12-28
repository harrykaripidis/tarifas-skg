// Πειραιώς, the long painted wall of the depot opposite the gasworks. Mapillary 1624187208083443 and 1162068154460188 (January 2023), 789312792351125 and 807308630468098 (August 2022),
// 974173974006837 and 611124681083392 (June 2023, yellow side), 1229051297624362 and 984778312161805 (March 2022, concrete end).
// The map cuts the south-western corner off: two photographs put it some 5 m further west. The mural shows people at a table; they are kept as loose masses of paint, without faces or bodies.
import { ground } from './draw.js';

const AT = [-1700, -276];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const TOP = 7.3, ROOF = 6.9, FOOT = 1.4, LONG = 83.32, SIDE = 63.21, END = 14.67;

/** A slice of a wall that is painted as a whole, so that strokes go on over the joints. Metres, y upwards. */
const slice = (u0, u1, y0, y1, w, paint) => {
  const h = Math.round((w * (y1 - y0)) / (u1 - u0));
  return [w, h, (g) => { const m = w / (u1 - u0); g.save(), g.scale(m, -m), g.translate(-u0, -y1), paint(g), g.restore(); }];
};
const box = (g, col, u0, u1, y0, y1) => ((g.fillStyle = col), g.fillRect(u0, y0, u1 - u0, y1 - y0));
const shape = (g, col, pts) => { (g.fillStyle = col), g.beginPath(); pts.forEach(([x, y], k) => (k ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(), g.fill(); };
const blob = (g, col, x, y, a, b, turn = 0) => ((g.fillStyle = col), g.beginPath(), g.ellipse(x, y, a, b, turn, 0, 7), g.fill());
/** Paint that was thrown: an uneven edge, and drops round it. */
function splash(g, r, col, x, y, a, b, turn = 0) {
  g.save(), g.translate(x, y), g.rotate(turn), (g.fillStyle = col), g.beginPath();
  for (let k = 0; k < 26; k++) { const t = (k / 26) * 6.283, q = 0.72 + 0.5 * r() * r() + (k % 5 ? 0 : 0.18); g.lineTo(Math.cos(t) * a * q, Math.sin(t) * b * q); } g.closePath(), g.fill();
  for (let k = 0; k < 7; k++) blob(g, col, (r() - 0.5) * 3 * a, (r() - 0.5) * 2.6 * b, 0.05 + 0.12 * r(), 0.04 + 0.07 * r()); g.restore();
}
const line = (g, col, wide, pts) => { (g.strokeStyle = col), (g.lineWidth = wide), (g.lineCap = g.lineJoin = 'round'), g.beginPath(); pts.forEach(([x, y], k) => (k ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); };
const scribble = (g, r, col, wide, x, y, w, h, n = 9) => line(g, col, wide, Array.from({ length: n }, (_, k) => [x + (w * k) / (n - 1), y + h * r()]));
/** A hand of paint: at the wrist x, y; long: metres from there to the finger tips; turn 0 points up. fingers: how far each is stretched. */
function hand(g, x, y, long, turn, col, dark, fingers = [0.8, 1, 0.95, 0.75], ring = false) {
  g.save(), g.translate(x, y), g.rotate(turn), g.scale(long, long);
  const all = (c, more) => {
    line(g, c, 0.2 + more, [[0, 0], [0, 0.2]]), blob(g, c, 0, 0.38, 0.17 + more / 2, 0.2 + more / 2);
    fingers.forEach((f, k) => line(g, c, 0.075 + more, [[-0.12 + 0.08 * k, 0.46], [-0.19 + 0.127 * k, 0.5 + 0.48 * f]]));
    if (ring) (g.strokeStyle = c), (g.lineWidth = 0.08 + more), g.beginPath(), g.arc(-0.26, 0.56, 0.13, 0, 7), g.stroke();
    else line(g, c, 0.085 + more, [[0.12, 0.3], [0.3, 0.52]]);
  };
  all(dark, 0.035), all(col, 0);
  for (let k = 0; k < 4; k++) line(g, dark, 0.012, [[-0.13 + 0.08 * k, 0.24], [-0.15 + 0.1 * k, 0.6]]);
  g.restore();
}

const BLUE = '#3f9fc6';
function mural(g) {
  const r = dice(26); box(g, '#2b2b2c', 0, LONG, 0, TOP);
  for (let k = 0; k < 420; k++) { const u = 24 + 42 * r(), y = 2.8 + 4 * r(); box(g, ['#1c1c1e', '#3a3938', '#55524e', '#75716b', '#47443f'][k % 5], u, u + 0.12 + 0.4 * r(), y, y + 0.7 + 2.4 * r()); }
  // the big eye at the far end; blurred, since from the road it is seen as shades, not as outlines
  box(g, '#8f8f8f', 0, 12, 0, TOP); for (let k = 0; k < 130; k++) { const u = 13 * r(), y = 1 + 6 * r(); g.globalAlpha = 0.4, blob(g, ['#c6c6c5', '#6f7072', '#a5a6a6', '#515254'][k % 4], u, y, 0.5 + r(), 0.25 + 0.4 * r(), -0.2), (g.globalAlpha = 1); }
  shape(g, '#1f1f21', [[5, 7.3], [21, 7.3], [21, 4.6], [16, 3.6], [12.5, 3.5], [10, 4.3], [7, 5.9]]);
  (g.shadowColor = '#3a3b3d'), (g.shadowBlur = 14), shape(g, '#b9b9b7', [[7.3, 5], [8.3, 5.6], [10.2, 5.65], [11.8, 4.6], [10.3, 4.2], [8.4, 4.3]]), blob(g, '#232426', 9.4, 4.95, 0.85, 0.7), blob(g, '#6c6e70', 9.4, 4.95, 0.6, 0.52), blob(g, '#0d0d0f', 9.4, 4.95, 0.42, 0.42), blob(g, '#f1f1ef', 9.75, 5.3, 0.2, 0.17);
  line(g, '#19191b', 0.24, [[6.8, 5], [8.2, 5.8], [10.4, 5.85], [12.3, 4.6]]), line(g, '#3b3c3e', 0.12, [[7.2, 4.8], [8.4, 4.1], [10.5, 4], [11.9, 4.5]]), (g.shadowBlur = 0);
  for (let k = 0; k < 9; k++) (g.globalAlpha = 0.55), line(g, '#5f9ba3', 0.12 + 0.2 * r(), [[4 + 0.4 * k, 7.2 - 0.4 * k], [5 + 0.4 * k, 1.8 + 1.5 * r()]]), (g.globalAlpha = 1);
  for (let k = 0; k < 60; k++) { const u = 12 + 11 * r(), y = 1.3 + 2.6 * r(); (g.globalAlpha = 0.45), blob(g, ['#aaa9a7', '#77767a', '#c5c4c1'][k % 3], u, y, 0.7 * r() + 0.3, 0.4), (g.globalAlpha = 1); }
  line(g, '#d9d8d4', 0.26, [[19.6, 7.3], [20.2, 4.5], [20.9, 1.4]]);
  // what sits at the table: masses of light and dark only
  for (const [u, light] of [[29.5, 1], [32, 0], [35.4, 1], [37.6, 1], [39.4, 1], [43, 0], [46.6, 0], [51.6, 1], [56.4, 1], [60.2, 0], [62.4, 0]]) for (let k = 0; k < 75; k++) {
    const a = r() - 0.5, y = 2.9 + 2.1 * r(), wide = 1.7 * (1 - (y - 2.9) / 3.2);
    box(g, (light ? ['#d6d4cf', '#b4b1ab', '#8b8883', '#e6e4df'] : ['#151517', '#8d8a85', '#2a2a2c', '#bdbab4'])[k % 4], u + a * wide, u + a * wide + 0.05 + 0.16 * r(), y, y + 0.2 + 0.6 * r());
  }
  box(g, '#6d6b67', 45.2, 47.4, 3.9, 5.2), box(g, '#a3a09a', 45.4, 47.2, 4.5, 4.62); for (let k = 0; k < 6; k++) box(g, '#a3a09a', 45.5 + 0.3 * k, 45.62 + 0.3 * k, 4.05, 4.5);
  // the table, the dark under it and the hands that reach up
  box(g, '#131315', 26, 66, 0, 2.5), shape(g, '#cfcdc8', [[27.5, 2.5], [28.4, 2.98], [62.6, 2.98], [64, 2.5]]), box(g, '#8e8c88', 27.5, 64, 2.36, 2.5);
  for (const [u, l, t] of [[31.2, 1, 0.5], [33, 0.9, -0.4], [40.2, 1.2, 0.2], [41.4, 1.1, -0.2], [42.4, 1.2, 0.3], [44.3, 1.1, -0.3], [51.4, 1.2, 0.5], [54.6, 1.2, 0.2], [58.8, 1.4, -0.4], [60, 1, -0.9], [63, 0.8, 0.6]]) hand(g, u, 1.35, l, t, '#c9c7c2', '#4b4a49', [0.8, 1, 0.9, 0.7]);
  line(g, '#5aa6c9', 0.07, [[44, 1.75], [47, 2.05], [50, 1.95], [54, 2.1], [58, 2.05], [62, 2.2], [66, 2.35], [68, 2.1]]);
  // drips of blue from the top
  shape(g, BLUE, [[43.9, 4.4], [45.2, 6.4], [46, 7.2], [49.4, 7.3], [49.2, 6.5], [47.2, 6.4], [45.6, 5.9], [44.2, 4.3]]); for (const [u, y] of [[45.9, 5.2], [46.6, 5.4], [47.3, 2.6], [47.9, 4.8], [48.5, 5.5], [49, 5.8]]) line(g, BLUE, 0.2, [[u, 6.7], [u, y]]);
  // the white end, into which the dark breaks up in upright strokes
  box(g, '#d3d3cf', 66.5, LONG, 0, TOP); for (let k = 0; k < 90; k++) { const f = r(), u = 63.5 + 6 * f, y = 1.4 + 5 * r(); box(g, f < 0.45 ? ['#d3d3cf', '#8d8981', '#6a665f'][k % 3] : ['#8d8981', '#d3d3cf', '#aaa69e', '#5c5852'][k % 4], u, u + 0.25 + 0.3 * r(), y, y + 0.6 + 1.3 * r()); }
  for (const [x, y, a, b, t] of [[68, 2.3, 1.4, 0.3, 0], [70.4, 2.6, 1.7, 0.55, 0.2], [72.6, 3.3, 1.7, 0.6, 0.35], [74.4, 4.6, 0.75, 0.5, 0], [72, 4, 1.1, 0.16, 0.6], [76, 3.2, 2, 0.2, 0.1], [78.6, 3.5, 1.5, 0.28, -0.15], [76.4, 6.1, 0.45, 0.5, 0], [80.6, 5.6, 0.45, 0.35, 0], [82.3, 5.3, 0.3, 0.3, 0], [74, 2, 0.6, 0.18, 0], [76.4, 2.3, 0.35, 0.2, 0], [67, 2.9, 0.4, 0.14, 0.3], [69.2, 3.6, 0.35, 0.14, 0], [81.8, 3.2, 0.5, 0.16, 0]]) splash(g, r, BLUE, x, y, a, b, t);
  for (let k = 0; k < 14; k++) line(g, '#d3d3cf', 0.05, [[69.6 + 0.3 * k, 2.3 + 0.08 * k], [70 + 0.3 * k, 2.8 + 0.08 * k]]);
  for (const u of [70.2, 71.4, 73.7]) line(g, BLUE, 0.12, [[u, 3.2], [u + 0.1, 5]]);
  scribble(g, r, '#26282a', 0.07, 81, 1.7, 1.6, 0.5), scribble(g, r, '#5b8f4a', 0.05, 81.2, 4, 1, 0.4);
  // windows under the roof
  for (const [a, z] of [[34.3, 36.4], [53.5, 55.6]]) { box(g, '#4a4338', a - 0.08, z + 0.08, 4.95, 5.95), box(g, '#b9b48f', a, z, 5.03, 5.87); for (let k = 1; k < 6; k++) box(g, '#5b5648', a + ((z - a) * k) / 6 - 0.03, a + ((z - a) * k) / 6 + 0.03, 5.03, 5.87); box(g, '#5b5648', a, z, 5.42, 5.48); }
  box(g, '#2a2522', 68.6, 70.5, 5.1, 6), box(g, '#3a2a25', 77.8, 78.8, 3.95, 4.5), box(g, '#3a2a25', 80.4, 81.6, 3.95, 4.5);
  for (let u = 6; u < LONG; u += 6.5) (g.globalAlpha = 0.5), box(g, '#141416', u, u + 0.05, 0, TOP), (g.globalAlpha = 1);
}
function stones(g, w, h) {
  ground(g, w, h, '#5f564b'); const r = dice(9);
  for (let row = 0; row < 8; row++) for (let x = -14 * r(); x < w; ) {
    const a = 10 + 19 * r(), y = (h * (row + 0.5)) / 8, b = h / 16 - 0.6; (g.fillStyle = ['#7d705f', '#6c635a', '#857661', '#645e59', '#8b7a65', '#554d46'][Math.floor(6 * r())]), g.beginPath();
    for (let k = 0; k < 7; k++) { const t = (k / 7) * 6.283, q = 0.85 + 0.35 * r(); g.lineTo(x + a / 2 + (Math.cos(t) * a * q) / 2, y + Math.sin(t) * b * q); } g.closePath(), g.fill(), (x += a);
  }
  (g.fillStyle = '#7a6d5c'), g.fillRect(0, 0, w, 4); for (let k = 0; k < 40; k++) (g.globalAlpha = 0.5), (g.fillStyle = k % 3 ? '#3a352f' : '#4d5a35'), g.fillRect(w * r(), h * r() * r(), 3 + 9 * r(), 2 + 5 * r()); g.globalAlpha = 1;
}

const YELLOW = '#dfca68', NAVY = '#2e4a86', OCHRE = '#d99a2b';
function hands(g) {
  const r = dice(41); box(g, '#8d9090', 0, SIDE, 0, TOP); for (let u = 0; u < SIDE; u += 0.45) box(g, '#7b7f80', u, u + 0.12, 4, TOP);
  // the gables lie before the sheet metal of the roofs: what stands above their line is that metal
  shape(g, YELLOW, [[0, 0], [0, 6.3], [3.8, 6.3], [3.8, 7.4], [15, 7.4], [20, 6.4], [28, 7.3], [31, 7.3], [38.9, 5.3], [52, 4.8], [52, 0]]);
  line(g, '#5c5648', 0.14, [[3.8, 6.35], [0, 6.35]]), line(g, '#5c5648', 0.14, [[15, 7.4], [20, 6.45], [28, 7.32], [31, 7.32], [38.9, 5.35], [52, 4.85]]);
  box(g, '#8a7f70', 52, 58, 0, 6.2); for (let k = 0; k < 70; k++) box(g, ['#9b8f7e', '#776d60'][k % 2], 52 + 5.7 * r(), 52.3 + 5.7 * r() * 0.98, 6 * r(), 6 * r() + 0.1);
  box(g, '#26282c', 58, SIDE, 0, TOP), box(g, '#3d4147', 58.6, 62.8, 4.4, 6.3), box(g, '#15171a', 58.4, 63, 3.6, 3.8), box(g, YELLOW, 52, 58, 0, 3.6);
  box(g, NAVY, 0, 58, 0, 1.75);
  for (let k = 0; k < 26; k++) { const u = 23 + 34 * r(); box(g, k % 3 ? OCHRE : '#efe3a8', u, u + 0.5 + 0.7 * r(), 2 + 2.4 * r(), 2.5 + 2.4 * r()); }
  // the wide gateway with the low walls in it
  box(g, '#0f1011', 12.3, 22.2, 0, 6.2), box(g, '#1d2021', 13, 21.4, 0, 1.5), box(g, '#6f7040', 22.2, 23.6, 4.8, 6);
  for (const [a, z] of [[11.6, 14.8], [19.5, 21.9]]) box(g, YELLOW, a, z, 1.5, 2.9), box(g, NAVY, a, z, 0, 1.5), box(g, '#b9a95c', a, z, 2.85, 2.95);
  box(g, '#c9b75d', 1.1, 3.4, 3.4, 5.1), box(g, '#2f2b22', 1.1, 3.4, 3.33, 3.42), hand(g, 3.1, 1, 3.4, 0.05, '#3aa3cf', '#17527e', [0.1, 0.8, 1, 0.9], true), blob(g, '#7fa3c4', 12.8, 6.7, 0.7, 0.4);
  hand(g, 6.9, 1, 3.4, 0.15, '#c0619a', '#6a2c5c'), hand(g, 8.7, 0.9, 6, -0.08, '#7d62ad', '#3b2c66'), hand(g, 10.2, 1.2, 3.2, -0.1, '#a5694f', '#55301f');
  hand(g, 25.3, 6.8, 4.8, Math.PI, '#b0529c', '#5f2659', [0.7, 0.9, 1, 0.6]), hand(g, 27.6, 0.8, 4.7, -0.05, '#2f6fc0', '#132f66', [0.1, 0.8, 1, 0.95], true), hand(g, 33, 0.5, 5.2, 0, '#c0508a', '#64244c', [0, 1, 0.95, 0]), hand(g, 35.4, 0.8, 5, 0, '#4f9a5a', '#1f4a2b', [0, 0.1, 0.1, 0], true), hand(g, 42, 5.1, 4.4, Math.PI + 0.45, '#8066b8', '#3b2c6a');
  box(g, '#8f9a94', 46.5, 48.8, 1.3, 2.5); for (let k = 0; k < 8; k++) box(g, '#4d5653', 46.5 + 0.31 * k, 46.56 + 0.31 * k, 1.3, 2.5);
  for (const [u, col] of [[13, '#26292c'], [23, '#26292c'], [30.4, '#e6e6e0'], [38, '#26292c'], [44.6, '#37b3b5'], [47, '#37b3b5'], [50.4, '#26292c'], [54, '#37b3b5']]) scribble(g, r, col, 0.1, u, 0.5, 2, 0.8, 12);
  for (let k = 0; k < 26; k++) blob(g, '#c4bba4', 23 + 30 * r(), 0.4 + 1.2 * r() * r(), 0.3 * r() + 0.1, 0.15);
}
function concrete(g) {
  const r = dice(77); box(g, '#77756f', 0, END, 0, TOP); for (let k = 0; k < 90; k++) (g.globalAlpha = 0.35), blob(g, ['#8f8c85', '#5a5853', '#6a6862'][k % 3], END * r(), TOP * r(), 0.3 + r(), 0.3 + 0.8 * r()), (g.globalAlpha = 1);
  for (let k = 0; k < 16; k++) (g.globalAlpha = 0.75), line(g, ['#3d87a8', '#5aa3bd', '#2f6d8d'][k % 3], 0.35 + 0.4 * r(), [[2.4 + 0.42 * k, 7.3], [2.6 + 0.42 * k + r(), 3.2 + 2 * r()]]), (g.globalAlpha = 1);
  for (let k = 0; k < 6; k++) blob(g, '#1d1a1f', 4.3 + 0.42 * k, 2, 0.42, 0.95), blob(g, '#a8384f', 4.3 + 0.42 * k, 2, 0.33, 0.85);
  scribble(g, r, '#1d1a1f', 0.34, 7, 1.3, 2, 1.2), scribble(g, dice(77), '#3f9aa0', 0.2, 7, 1.3, 2, 1.2), blob(g, '#d0b23a', 10.4, 1.7, 1.15, 1.6), blob(g, '#2b5fa8', 10.4, 1.5, 0.95, 1.4), line(g, '#d0b23a', 0.12, [[10, 0.4], [10, 2.6], [10.8, 2.6], [10.8, 0.4]]);
  for (const [x, y] of [[1.6, 1.4], [2.6, 1.7], [11.8, 1.2], [12.6, 2.2], [12.4, 3]]) scribble(g, r, '#26262a', 0.08, x, y, 1.4, 0.7, 11);
}

const parts = [[0, 14, 340], [14, 28, 340], [28, 41.8, 560], [41.8, 55.6, 560], [55.6, 69.5, 560], [69.5, LONG, 560]], yellow = [[0, 21, 560], [21, 42, 560], [42, SIDE, 480]];
// Both long walls are cut in three in one line: what hangs on a wall has to be within 20 m of a corner of the ring.
const P = [0, 28, 55.6, LONG], Y = [0, 21, 42, SIDE];
const cut = (name, ends) => (u, z = u) => { const k = (u + z) / 2 < ends[1] ? 0 : (u + z) / 2 < ends[2] ? 1 : 2; return [`${name}${k + 1}`, u - ends[k], z - ends[k]]; };
const onP = cut('P', P), onY = cut('Y', Y), p = (u, ...more) => [...onP(u).slice(0, 2), ...more], y = (u, ...more) => [...onY(u).slice(0, 2), ...more];
const part = ([a, b], [c, d], t) => [a + (c - a) * t, b + (d - b) * t, 1];
const NE = [46.5, -41.1], NW = [-15.4, 14.7], SE = [53.7, 21.7], SW = [-9.2, 28];
const blind = (n) => [[n, 'blind']];
const depot = {
  name: 'pireos-h26 depot', at: AT, seed: 20859, levels: 2, gf: 3.6, fh: 3.3, back: 0, first: 1, paint: 0x807d76, slab: [0.2, 0x807d76],
  ring: [[...NE, 2], [71.5, -15.5, 2], [51.2, 4.2, 0], [...SE, 1], part(SW, SE, Y[2] / SIDE), part(SW, SE, Y[1] / SIDE), [...SW, 1], [...NW, 1], part(NE, NW, P[2] / LONG), part(NE, NW, P[1] / LONG)],
  frames: { B: { wall: 0 }, R: { wall: 1 }, Y3: { wall: 3 }, Y2: { wall: 4 }, Y1: { wall: 5 }, C: { wall: 6 }, P3: { wall: 7 }, P2: { wall: 8 }, P1: { wall: 9 } },
  storeys: { 0: blind(35.78), 1: blind(28.24), 2: blind(17.7), 3: blind(SIDE - 42), 4: blind(21), 5: blind(21), 6: blind(END), 7: blind(LONG - 55.6), 8: blind(27.6), 9: blind(28) },
  plain: [...['P1', 'P2', 'P3'].map((f) => [f, 0, null, -0.8, 3.6, 0, 0x5f564b]), ...['Y1', 'Y2', 'Y3'].map((f) => [f, 0, null, -0.8, 3.6, 0, 0x2e4a86]), ['C', 0, null, -0.8, 3.6, 0, 0x77756f], ['B', 0, null, -0.8, 3.6, 0, 0x807d76], ['R', 0, null, -0.8, 3.6, 0, 0x807d76]],
  boxes: [...[1, 2, 3].map((k) => [`P${k}`, 0, P[k] - P[k - 1], ROOF - 0.06, ROOF + 0.1, 0, 0.14, 0x5d5044]), ['C', 0, END, ROOF - 0.05, ROOF + 0.09, 0, 0.1, 0x5d5a54], ...Array.from({ length: 13 }, (_, k) => [...onP(1.3 + 6.5 * k, 1.8 + 6.5 * k), -0.8, 1.46, 0, 0.16, 0x85786a])],
  boards: [
    ...parts.map(([a, z], k) => [...onP(a, z), FOOT, ROOF - 0.06, 0.05, `mural${k}`]), // the pavement falls towards the south-west, so the stones go on below 0
    ...[1, 2, 3].flatMap((k) => [0, 1, 2].map((n) => { const a = (P[k] - P[k - 1]) / 3; return [`P${k}`, a * n, a * (n + 1), -0.8, FOOT, 0.08, 'stones']; })),
    ...yellow.map(([a, z], k) => [...onY(a, z), 0, ROOF, 0.05, `hands${k}`]), ['C', 0, END, 0, ROOF - 0.05, 0.05, 'concrete'],
  ],
  pictures: {
    ...Object.fromEntries(parts.map(([a, z, w], k) => [`mural${k}`, slice(a, z, FOOT, 7.24, w, mural)])), stones: [440, 104, stones],
    ...Object.fromEntries(yellow.map(([a, z, w], k) => [`hands${k}`, slice(a, z, 0, TOP, w, hands)])), concrete: slice(0, END, 0, 7.25, 420, concrete),
  },
  rounds: [[...p(63.8, 2), 0.11, -0.95, 8.6, 0x17332b], [...y(27.9, 0.8), 0.12, -0.6, 8.4, 0x17332b], [...y(10, 0.7), 0.12, -0.6, 8.4, 0x17332b]],
  street: [
    ...[10.3, 18.8, 35.8, 44.3, 52.8, 75.4].map((u) => ['clear', ...p(u), 2, 1.8, 'tree']), ...Array.from({ length: 21 }, (_, k) => ['clear', ...p(2 + 4 * k), 1.6, 2.4, 'stuff']),
    ...[10.5, 18, 26.5, 35, 43.5, 53, 57.4, 59.3, 61.1, 69.1, 71.9, 74.3].map((u) => ['clear', ...p(u), 10.9, 1.6, 'tree']),
    ...[32.6, 38, 51, 58.2, 64.9].map((u) => ['clear', ...y(u), 2.8, 1.8, 'tree']),
    ['mulberry', ...p(67.8), 2.3, 1], ['mulberry', ...p(72.9), 2.4, 0.9], ['mulberry', ...p(79.8), 1.9, 1],
    ['mulberry', ...y(29.2), 1, 0.55], ['mulberry', ...y(36.5), 1, 0.65], ['mulberry', ...y(50.5), 1.4, 0.8], ['mulberry', ...y(56.5), 1.5, 0.8],
    ['mulberry', 'C', 2.3, 2.5, 0.8], ['mulberry', 'C', 4.6, 2.5, 0.7], ['mulberry', 'C', 8.6, 2.4, 0.75], ['mulberry', 'C', 12.2, 2.5, 0.75], ['bush', 'C', 3.4, 1.4, 0.6], ['bush', 'C', 6.6, 1.5, 0.6], ['bush', 'C', 10.4, 1.4, 0.6],
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '11_25': { 20859: depot } };
