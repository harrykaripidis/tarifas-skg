// Στουρνάρη with Κάνιγγος. From Mapillary 976769027074112 and 1467635214062024 (June 2023), and from 927349261139352, 333101185245559, 932479430768929, 1618864105121978, 1292144754611332,
// 1838018389921304, 696443795052742 and 468858351586686 (28 November 2021, a Sunday: shutters down that the later photos show open are drawn open).
import { BIG, CAFE, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [-320, -1322];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const long = (ring, k) => { const a = ring[k], b = ring[(k + 1) % ring.length]; return Math.hypot(b[0] - a[0], b[1] - a[1]); };
const floorsOf = (n, gf, fh) => Array.from({ length: n }, (_, k) => gf + fh * k);
const dot = (g, x, y, r, col) => ((g.fillStyle = col), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill());
const limb = (g, col, thick, ...p) => { (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = g.lineJoin = 'round'), g.beginPath(), g.moveTo(p[0], p[1]); for (let k = 2; k < p.length; k += 2) g.lineTo(p[k], p[k + 1]); g.stroke(); };

const BAND = '#dcdad3', SKIN = '#e2b497', NAVY = '#262c4c', RED = '#b8292f';
/** The band over the creeper: one tumbles with his hat in the air, one leans back on a chair. */
function tumblers(g, w, h) {
  ground(g, w, h, BAND);
  limb(g, '#23304a', 13, 34, 24, 58, 18), limb(g, '#c9b04a', 7, 18, 44, 40, 40);
  limb(g, '#2c4038', 22, 84, 118, 58, 104), limb(g, SKIN, 9, 58, 104, 30, 88), limb(g, '#16181c', 13, 28, 84, 16, 94), limb(g, SKIN, 9, 74, 124, 40, 146), limb(g, RED, 13, 38, 150, 14, 158);
  limb(g, '#e9ecef', 26, 92, 104, 112, 74), limb(g, '#aeb9c6', 3, 106, 112, 126, 80), limb(g, SKIN, 8, 116, 78, 150, 92), dot(g, 118, 48, 15, SKIN), limb(g, '#9c2f24', 11, 106, 38, 118, 32, 131, 40);
  limb(g, '#6d4a2c', 6, 196, 88, 168, 188), limb(g, '#6d4a2c', 6, 214, 134, 208, 190), limb(g, '#6d4a2c', 6, 186, 134, 216, 134), limb(g, '#6d4a2c', 4, 192, 104, 206, 104);
  limb(g, '#5a6a94', 30, 216, 124, 236, 84), limb(g, NAVY, 20, 220, 134, 258, 130, 274, 168), limb(g, '#16181c', 11, 274, 172, 292, 168), limb(g, SKIN, 8, 244, 92, 286, 116, 304, 110), dot(g, 246, 52, 15, SKIN), limb(g, '#3a3532', 10, 232, 44, 246, 36, 259, 44);
}
/** The band over the little tiled roof: guitar, a singer in red, and a drum. */
function players(g, w, h) {
  ground(g, w, h, BAND);
  limb(g, '#6f7fa0', 21, 78, 130, 116, 136, 122, 196), limb(g, '#6f7fa0', 21, 74, 130, 92, 200), limb(g, '#23262c', 40, 80, 78, 78, 116), limb(g, '#23262c', 14, 60, 76, 40, 108, 66, 118);
  dot(g, 84, 38, 17, SKIN), limb(g, '#2d2622', 9, 68, 28, 84, 20, 100, 30), limb(g, '#2d2622', 7, 74, 48, 86, 55, 96, 47);
  dot(g, 84, 116, 21, '#c07a34'), dot(g, 106, 108, 16, '#c07a34'), dot(g, 93, 112, 7, '#3a2415'), limb(g, '#4e2f1c', 7, 62, 108, 14, 74), limb(g, SKIN, 9, 104, 82, 118, 100, 96, 116);
  limb(g, '#d8342f', 34, 194, 86, 192, 120), limb(g, '#a8262b', 38, 190, 132, 188, 146), limb(g, SKIN, 8, 180, 156, 178, 198), limb(g, SKIN, 8, 200, 156, 202, 198), limb(g, SKIN, 8, 210, 82, 232, 100, 216, 120), limb(g, SKIN, 8, 176, 84, 160, 110);
  limb(g, '#b52a20', 32, 192, 40, 194, 46), dot(g, 193, 47, 13, SKIN), limb(g, '#16181c', 7, 172, 202, 182, 202), limb(g, '#16181c', 7, 198, 202, 208, 202);
  limb(g, '#8f9fba', 40, 302, 84, 302, 122), limb(g, NAVY, 20, 292, 142, 276, 200), limb(g, NAVY, 20, 312, 142, 330, 200), dot(g, 300, 44, 17, SKIN), limb(g, '#c9c8c2', 9, 284, 36, 300, 27, 316, 36);
  (g.fillStyle = '#39415f'), g.fillRect(300, 104, 58, 46), (g.fillStyle = '#e9e6dc'), g.fillRect(296, 98, 66, 9), limb(g, SKIN, 8, 280, 80, 270, 106, 304, 100), limb(g, SKIN, 8, 322, 80, 346, 94);
}
function lamplighter(g, w, h) {
  ground(g, w, h, BAND), limb(g, '#2a2a2c', 4, 30, 36, 30, 238), limb(g, '#e6b91f', 14, 30, 16, 30, 30), limb(g, '#2a2a2c', 4, 21, 36, 39, 36), limb(g, '#2a2a2c', 4, 23, 8, 37, 8);
  limb(g, '#5c6785', 17, 62, 146, 54, 216), limb(g, '#5c6785', 17, 78, 146, 80, 216), limb(g, '#16181c', 12, 46, 228, 58, 228), limb(g, '#16181c', 12, 78, 228, 94, 228);
  limb(g, NAVY, 42, 70, 92, 70, 142), limb(g, NAVY, 14, 54, 84, 40, 112, 32, 96), limb(g, NAVY, 14, 86, 86, 104, 116), limb(g, SKIN, 9, 106, 120, 114, 112), dot(g, 74, 58, 14, SKIN), limb(g, '#1d2442', 7, 50, 46, 98, 46), limb(g, '#1d2442', 24, 73, 24, 73, 36);
}
function shutters(g, w, h) {
  ground(g, w, h, '#d9d7cf'); for (const x of [0.09, 0.51]) { (g.fillStyle = '#1f4a3c'), g.fillRect(w * x, h * 0.04, w * 0.4, h * 0.93), (g.fillStyle = '#12332a'); for (let y = h * 0.09; y < h * 0.92; y += 6) if (Math.abs(y - h * 0.5) > 5) g.fillRect(w * (x + 0.05), y, w * 0.3, 2.5); }
}
function relief(g, w, h) {
  ground(g, w, h, '#d3cab8'); const b = (x, y, a, c) => { (g.fillStyle = '#a39c8c'), g.fillRect(x + 2, y + 2, a, c), (g.fillStyle = '#e6e2d8'), g.fillRect(x, y, a, c); };
  for (let k = 0; k < 4; k++) b(3, h * (0.05 + 0.1 * k), w - 8, 6); for (let k = 0; k < 9; k++) b(w * (0.03 + 0.107 * k), h * 0.47, 6, h * (0.2 + 0.075 * (4 - Math.abs(k - 4))));
}
function creeper(g, w, h) { ground(g, w, h, '#1f2a19'); const r = dice(23); for (let k = 0; k < 900; k++) dot(g, w * r(), h * r(), 2 + 3 * r(), ['#2c3d20', '#3b5229', '#141c11', '#4a6231', '#263519'][k % 5]); }
function greenDoor(g, w, h) {
  ground(g, w, h, '#157a4c'), (g.fillStyle = '#26352f'), g.fillRect(w * 0.1, h * 0.03, w * 0.8, h * 0.13);
  for (const x of [0.08, 0.54]) (g.fillStyle = '#0e5a38'), g.fillRect(w * x, h * 0.2, w * 0.38, h * 0.76), (g.fillStyle = '#b9c4bd'), g.fillRect(w * (x + 0.09), h * 0.25, w * 0.2, h * 0.4), (g.fillStyle = '#1a8a56'), g.fillRect(w * (x + 0.07), h * 0.72, w * 0.24, h * 0.18);
}
const street = (name) => (g, w, h) => { ground(g, w, h, '#1f4f9e'), (g.strokeStyle = '#dfe6ee'), (g.lineWidth = 2), g.strokeRect(3, 3, w - 6, h - 6), says(g, name, w / 2, h * 0.54, w * 0.86, 'plain', h * 0.42, '#f1f4f6'); };

const STROKES = [[[1, 0.1], [0.3, 0], [0, 0.5], [0.3, 1], [1, 0.9]], [[0.9, 0], [0.1, 0.15], [0.8, 0.55], [0.7, 1], [0, 0.95]], [[0, 1], [0.1, 0], [0.9, 0.2], [0.3, 0.55], [1, 1]], [[0.5, 0], [0, 0.4], [0.4, 1], [1, 0.6], [0.5, 0]], [[0, 0], [0.2, 0.9], [0.8, 0.9], [1, 0]]];
/** A roller shutter with bubble letters that say nothing. */
const sprayed = (seed, back, fat, edge, n, base) => (g, w, h) => {
  ground(g, w, h, back); const r = dice(seed);
  for (let k = 0; k < 16; k++) (g.globalAlpha = 0.5), dot(g, w * r(), h * (base ? 0.55 + 0.45 * r() : r()), h * (0.05 + 0.1 * r()), (base || fat)[k % (base || fat).length]); g.globalAlpha = 1;
  const b = (w * 0.86) / n, y0 = h * 0.24, tall = h * 0.52;
  // each is drawn thrice, so that the edge of one never cuts into the filling of its neighbour
  const forms = Array.from({ length: n }, (_, k) => ({ x: w * 0.07 + b * k, y: y0 + h * 0.07 * (r() - 0.5), s: STROKES[Math.floor(r() * STROKES.length)], t: 0.2 * (r() - 0.5) }));
  const draw = (col, thick, dx, dy) => { for (const [k, f] of forms.entries()) limb(g, typeof col === 'string' ? col : col[k % col.length], thick, ...f.s.flatMap(([x, y]) => [f.x + b * (0.18 + 0.64 * x + f.t * (0.5 - y)) + dx, f.y + tall * y + dy])); };
  draw(edge, b * 0.62, 5, 5), draw(edge, b * 0.62, 0, 0), draw(fat, b * 0.44, 0, 0), draw('rgba(255,255,255,.4)', 2.5, -b * 0.13, -b * 0.12);
  (g.fillStyle = 'rgba(10,12,16,.26)'); for (let y = 3; y < h; y += 8) g.fillRect(0, y, w, 2);
};
function owl(g, w, h) {
  ground(g, w, h, '#b8473a'), limb(g, '#d8776a', 26, w * 0.1, h * 0.1, w * 0.9, h * 0.08);
  for (const y of [0.24, 0.5, 0.76]) limb(g, '#4a1c4c', 30, w * 0.1, h * y, w * 0.24, h * (y + 0.04), w * 0.12, h * (y + 0.12)), limb(g, '#b05aa8', 19, w * 0.1, h * y, w * 0.24, h * (y + 0.04), w * 0.12, h * (y + 0.12));
  (g.fillStyle = '#173b3c'), g.beginPath(), g.ellipse(w * 0.68, h * 0.66, w * 0.29, h * 0.48, 0, 0, 7), g.fill(), (g.fillStyle = '#3d9a94'), g.beginPath(), g.ellipse(w * 0.68, h * 0.66, w * 0.26, h * 0.44, 0, 0, 7), g.fill();
  limb(g, '#173b3c', 9, w * 0.44, h * 0.16, w * 0.67, h * 0.38, w * 0.92, h * 0.16);
  for (const x of [0.56, 0.8]) (g.fillStyle = '#1d2a22'), g.beginPath(), g.ellipse(w * x, h * 0.42, w * 0.115, h * 0.1, 0, 0, 7), g.fill(), (g.fillStyle = '#b9bd3a'), g.beginPath(), g.ellipse(w * x, h * 0.42, w * 0.095, h * 0.075, 0, 0, 7), g.fill(), limb(g, '#1d2a22', 5, w * (x - 0.09), h * 0.4, w * (x + 0.09), h * 0.4);
  limb(g, '#d9a53a', 13, w * 0.68, h * 0.5, w * 0.68, h * 0.56); for (let k = 0; k < 9; k++) limb(g, '#22625f', 4, w * (0.52 + 0.15 * (k % 3)), h * (0.7 + 0.1 * Math.floor(k / 3)), w * (0.56 + 0.15 * (k % 3)), h * (0.74 + 0.1 * Math.floor(k / 3)), w * (0.6 + 0.15 * (k % 3)), h * (0.7 + 0.1 * Math.floor(k / 3)));
  (g.fillStyle = 'rgba(10,12,16,.2)'); for (let y = 3; y < h; y += 8) g.fillRect(0, y, w, 2);
}
const scribble = (back, col, seed, posters) => (g, w, h) => {
  ground(g, w, h, back); const r = dice(seed);
  if (posters) for (let k = 0; k < 7; k++) (g.fillStyle = ['#23262b', '#c9c6bd', '#3b4f8c', '#a83434', '#d9cf62'][k % 5]), g.fillRect(w * (0.08 + 0.4 * r()), h * (0.12 + 0.12 * k), w * 0.42, h * 0.1);
  for (let k = 0; k < 6; k++) { const y = h * (0.12 + 0.15 * k), p = []; for (let j = 0; j < 7; j++) p.push(w * (0.1 + 0.12 * j), y + h * 0.05 * (r() - 0.5) * 2); limb(g, col, 3, ...p); }
};
/** Doors of blocks, dark as the photos have them; DOOR would put a pale frame round them. */
const gate = (back, metal, glass, leaves) => (g, w, h) => {
  ground(g, w, h, back); const b = (w * 0.92) / leaves;
  for (let k = 0; k < leaves; k++) for (const [y, a] of [[0.03, 0.18], [0.23, 0.36], [0.61, 0.35]]) (g.fillStyle = glass), g.fillRect(w * 0.04 + b * k, h * y, b, h * a), (g.strokeStyle = metal), (g.lineWidth = 5), g.strokeRect(w * 0.04 + b * k, h * y, b, h * a), (g.fillStyle = 'rgba(190,205,210,.12)'), g.fillRect(w * 0.04 + b * (k + 0.2), h * y, b * 0.25, h * a);
};
function plaisio(g, w, h) { ground(g, w, h, '#e2e0da'), says(g, 'πλαισιο', w * 0.5, h * 0.48, w * 0.96, 'plain', h * 0.82, '#1f2023', 800); }
function books(first, line) {
  return (g, w, h) => {
    ground(g, w, h, '#4b4249'); const x = line ? w * 0.5 : w * 0.64, a = line ? w * 0.66 : w * 0.6;
    if (!line) (g.fillStyle = '#dedbd6'), g.fillRect(w * 0.08, h * 0.24, w * 0.19, h * 0.5), limb(g, '#4b4249', 4, w * 0.14, h * 0.6, w * 0.18, h * 0.42, w * 0.21, h * 0.6);
    says(g, first, x, h * (line ? 0.25 : 0.34), a, 'plain', h * 0.25, '#cf7440'), says(g, 'ΚΑΛΟΚΑΘΗ', x, h * (line ? 0.53 : 0.66), a, 'plain', h * 0.25, '#cf7440');
    if (line) says(g, line, w * 0.5, h * 0.83, w * 0.8, 'brush', h * 0.15, '#cfc8cc', 400);
  };
}

const CREAM = 0xe6dfcf, WHITEBAND = 0xf2f0ea, TILE = 0x8d553f;
const A = [[2.1, 8.2, 1], [12.5, 10.1, 0], [9.7, 25.5, 2], [-0.7, 23.6, 1]];
const mural = {
  name: 'stournari-kaniggos mural', at: AT, seed: 19139, levels: 3, gf: 4.3, fh: 3.8, back: 0, first: 9, paint: CREAM, slab: [0.2, 0xd6cebd], ring: A,
  frames: { N: { wall: 0 }, W: { wall: 3 } },
  storeys: { 0: [[long(A, 0), 'blind']], 3: [[long(A, 3), 'blind']] },
  plain: [['N', 0, null, -0.8, 4.3, 0, WHITEBAND], ['W', 0, null, -0.8, 4.3, 0, WHITEBAND]],
  panes: [],
  boxes: [
    ['N', -0.3, 10.87, 11.75, 12, 0, 0.35, 0xe2ded4], ['W', -0.35, 15.6, 11.75, 12, 0, 0.35, 0xe2ded4], ['N', -0.4, 11, 12, 12.2, -1.2, 0.48, TILE], ['W', -0.48, 15.6, 12.01, 12.21, -1.2, 0.48, TILE], ['N', 0, 10.3, 12.2, 12.65, -3.4, -0.7, 0x7d4b39],
    ['N', 3, 3.8, 12.2, 13.5, -2, -1.2, 0xb9b0a0], ['N', 6.6, 7.3, 12.2, 13.3, -2, -1.2, 0xb9b0a0], ['N', 9, 9.7, 12.2, 13.3, -2, -1.2, 0xb9b0a0],
    ['N', 4.5, 7, 4.36, 4.52, 0, 1.1, 0x8c877a], ['N', 4.45, 7.05, 3.85, 4.75, 1.04, 1.2, 0x2a3620],
    ['N', 6.85, 10.2, 1.8, 1.95, 0, 0.75, TILE], ['N', 7, 7.12, 1.5, 1.8, 0, 0.6, 0x4a3223], ['N', 9.85, 9.97, 1.5, 1.8, 0, 0.6, 0x4a3223], ['N', 6.15, 6.75, 0.85, 1.85, 0, 0.06, 0x1d2029], ['W', 0.08, 0.5, 1.4, 2.4, 0, 0.05, 0x1d2029],
    ['N', 4.75, 6.2, -0.3, 0.14, 0, 0.6, 0xb5b1a7], ['N', 0.5, 1.7, -0.3, 0.35, 0.2, 0.6, 0x8c2f2c], ['N', 2, 3.2, -0.3, 0.4, 0.2, 0.6, 0x8c2f2c], ['N', 7.8, 8.8, -0.3, 1.15, 0, 0.04, 0x8a6248], ['N', 2.1, 3.3, 0.1, 0.75, 0, 0.04, 0x20221f],
    ['W', 3.7, 4.7, 2.95, 3.6, 0, 0.35, 0xd8d8d2], ['W', 9, 9.9, 2.6, 3.2, 0, 0.35, 0xd8d8d2],
  ],
  rounds: [['N', 7.45, 0.5, 0.28, -0.3, 0.95, 0x4a3024], ['N', 9.25, 0.5, 0.28, -0.3, 0.95, 0x4a3024], ['N', 6.5, 0.6, 0.25, -0.3, 0.55, 0xa3694a]],
  hedges: [['W', 0.25, 10.2, 0.45, 2]],
  boards: [
    ['N', 0.2, 3.4, 2.2, 4.2, 0.05, 'tumblers'], ['N', 6.7, 10.3, 2.2, 4.2, 0.05, 'players'], ['W', 0.85, 2.05, 2.1, 4.3, 0.05, 'lamplighter'], ['N', 0.4, 4.6, 0.85, 2.15, 0.14, 'creeper'], ['N', 4.45, 7.05, 3.85, 4.75, 1.22, 'creeper'], ['N', 4.9, 6, 0.14, 3, 0.05, 'door'],
    ['W', 0.1, 0.45, 2.85, 3.1, 0.05, 'stournari'], ['W', 0.5, 0.85, 2.85, 3.1, 0.07, 'kaniggos'],
    ...[2.1, 4.9, 7.6].flatMap((u) => [5.2, 9.1].map((y) => ['N', u, u + 1.15, y, y + 2.05, 0.05, 'shutters'])),
    ...[2.2, 5.6, 9, 11.2, 13.4].flatMap((u) => [5.2, 9.1].map((y) => ['W', u, u + 1.1, y, y + 2, 0.05, 'shutters'])), ['W', 2.3, 3.3, 2.05, 4.15, 0.05, 'shutters'], ['W', 5.6, 6.6, 2.05, 4.15, 0.05, 'shutters'],
    ...[0.5, 3.4, 6.2, 8.9].map((u) => ['N', u, u + 1.35, 9.4, 11.6, 0.04, 'relief']), ...[0.5, 3.8].map((u) => ['W', u, u + 1.5, 9.4, 11.6, 0.04, 'relief']),
  ],
  pictures: { tumblers: [352, 220, tumblers], players: [396, 220, players], lamplighter: [132, 242, lamplighter], creeper: [300, 100, creeper], door: [120, 300, greenDoor], shutters: [90, 160, shutters], relief: [110, 170, relief], stournari: [120, 60, street('ΣΤΟΥΡΝΑΡΗ')], kaniggos: [120, 60, street('ΚΑΝΙΓΓΟΣ')] },
  street: [['mulberry', 'N', 0.8, 2.4, 1.3], ['bush', 'N', 4.1, 2.6, 1], ['thicket', 'N', 8.7, 2.6, 0.55], ['mulberry', 'N', 10.3, 14.4, 1.1]],
};

const GREY = 0xa79d8e, WARM = 0xb3a896;
const B = [[-16.6, 4, 1], [-9.2, 5.5, 1], [-9.9, 8.8, 1], [-5.7, 9.6, 1], [-9.6, 29.5, 0], [-20.3, 27.4, 2], [-20.2, 22, 0]];
const E = long(B, 3), C = long(B, 2);
const arcade = {
  name: 'stournari-kaniggos arcade', at: AT, seed: 16083, levels: 8, gf: 5.6, fh: 2.85, back: 0, first: 1, paint: WARM, slab: [0.18, 0x9b9184], worn: 0.45, ring: B, flats: { rail: 'bars', iron: 0x6d6a63, cloth: false },
  frames: { N: { wall: 0 }, B: { wall: 1 }, C: { wall: 2 }, E: { wall: 3 }, I: { wall: 3, from: [0, -C], to: [E, -C] }, end: { wall: 3, from: [0, 0], to: [0, -C] } },
  storeys: { 0: [[0.9, 'blind'], [6.1, 'flats'], [long(B, 0), 'blind']], 1: [[long(B, 1), 'blind']], 2: [[C, 'blind']], 3: [[6.4, 'flats'], [12.8, 'flats'], [18.9, 'flats'], [E, 'blind']] },
  plain: [['N', 0, null, -0.8, 3.4, 0, 0xd2cec6], ['N', 0, null, 3.4, 5.6, 0, GREY, 0.45], ['B', 0, null, -0.8, 3.4, 0, 0xd2cec6], ['B', 0, null, 3.4, 5.6, 0, GREY, 0.45], ['C', 0, null, 3.45, 5.6, 0, GREY, 0.45], ['E', 0, null, 3.45, 5.6, 0, GREY, 0.6], ['I', 0, null, -0.8, 5.6, 0, 0x6f675d], ['end', 0, null, -0.8, 5.6, 0, 0x7a7267]],
  panes: [
    ['N', 0.9, 3.2, 0.15, 3, 0.05, SHOP, CAFE], ['N', 3.6, 5.9, 0.15, 3, 0.05, BIG, CAFE], ['B', 0.3, 2.75, 0.1, 3, 0.05, SHOP, CAFE], ['I', E - 4, E - 0.6, 0.1, 2.9, 0.05, BIG, CAFE],
    ['N', 0.6, 3, 3.95, 5.2, 0.04, WINDOW, 0, 2, 0], ['N', 3.6, 5.9, 3.95, 5.2, 0.04, WINDOW, 0, 2, 0], ['B', 0.4, 2.9, 3.95, 5.2, 0.04, WINDOW, 0, 2, 0], ...floorsOf(7, 5.6, 2.85).map((y, k) => ['C', 2.3, 3.5, y + 0.9, y + 2.3, 0.04, WINDOW, 0, 1, k + 1]), ...floorsOf(7, 5.6, 2.85).map((y, k) => ['B', 1.8, 2.8, y + 0.9, y + 2.3, 0.04, WINDOW, 0, 1, k + 1]),
    ['E', 1, 5, 3.95, 5.2, 0.04, WINDOW, 0, 3, 0], ['E', 6, 10, 3.95, 5.2, 0.04, WINDOW, 0, 3, 0], ['E', 11, 15, 3.95, 5.2, 0.04, WINDOW, 0, 3, 0],
  ],
  boxes: [
    ...[0, 4.9, 9.8, 14.7, E - 0.6].map((u) => ['E', u, u + 0.6, -0.8, 3.45, -0.6, 0, GREY]), ['E', 0, E, 3.4, 3.7, -0.3, 0.02, 0x8f8578], ['C', 0.75, 4.15, 3.6, 5.1, 0, 0.06, 0x9db1a5], ['B', 0.1, 3.3, 2.42, 2.64, 1.76, 1.8, 0xe0d8c6], ['C', 0.3, 0.42, 0, 25.4, 0, 0.12, 0xbab3a6],
    ['N', 0, long(B, 0), 25.5, 25.8, 0, 0.3, 0x9b9184], ['E', 0, E, 25.51, 25.79, 0, 0.3, 0x9b9184],
  ],
  floors: [['E', [[0, 0], [E, 0], [E, -C], [0, -C]], 3.48, false, 0x6b645a]],
  rails: [['N', 0.6, 3, 3.9, 1.35, 0.12, 'bars', 0xb9b8b0], ['N', 3.6, 5.9, 3.9, 1.35, 0.12, 'bars', 0xb9b8b0], ['B', 0.4, 2.9, 3.9, 1.35, 0.12, 'bars', 0xb9b8b0]],
  boards: [['B', 0.1, 3.3, 2.62, 3.5, 1.8, 'awning', 0, 1.75], ['E', E - 0.58, E - 0.02, 0, 2.5, 0.03, 'pasted'], ['C', 0.02, 0.58, 0, 2.5, 0.03, 'pasted'], ['E', 14.72, 15.28, 0, 2.5, 0.03, 'pasted'], ['E', 9.82, 10.38, 0, 2.5, 0.03, 'pasted'], ['I', 9.4, 14.4, 0, 2.8, 0.05, 'closed'], ['I', 3.4, 8.4, 0, 2.8, 0.05, 'closed'], ['C', 0.75, 1.35, 3.15, 3.4, 0.05, 'plateK']],
  pictures: { awning: [64, 32, (g, w, h) => ground(g, w, h, '#ddd5c3')], pasted: [70, 300, scribble('#a8a096', '#2c2b30', 7, true)], closed: [260, 150, sprayed(41, '#55514c', ['#7d8a86', '#8a5a66'], '#1c1d20', 5)], plateK: [120, 50, street('ΚΑΝΙΓΓΟΣ')] },
  glows: [['B', 1.6, 1.2, 2.8, 2.4, 1.9, 1.2]],
  street: [['clear', 'B', 4.2, 5.3, 3], ['planter', 'B', 3.1, 1.9, 0], ['planter', 'C', 1.6, 0.4, 0], ['bollard', 'B', 1.2, 3.6], ['bollard', 'B', 3, 3.1]],
};

const PALE = 0xd6cdb9;
const D = [[12.5, 10.1, 1], [35.2, 14.2, 0], [32, 32, 2], [9.3, 27.6, 0]];
const shopD = {
  name: 'stournari-kaniggos plaisio', at: AT, seed: 19134, levels: 8, gf: 4.4, fh: 3.05, back: 0, first: 1, sun: false, paint: PALE, slab: [0.28, 0xd9d4c7], ring: D, flats: { rail: 'bars', iron: 0xd9d6cb, cloth: false },
  frames: { S: { wall: 0 }, P: { wall: 3 } },
  storeys: { 0: [[7.6, 'flats'], [15.2, 'flats'], [22.6, 'flats'], [long(D, 0), 'blind']] },
  plain: [['S', 0, 7.75, -0.8, 4.4, 0, 0xa9a8a1], ['S', 7.75, 12.3, -0.8, 4.4, 0, 0x1f1e22], ['S', 12.3, null, -0.8, 4.4, 0, 0xdedcd6]],
  panes: [['S', 12.6, 16.7, 0.2, 2.65, 0.05, SHOP, SMALL], ['S', 17, 18.2, 0.1, 2.65, 0.05, SHOP, SMALL]],
  boxes: [['S', 0.1, 7.7, 3.05, 4.05, 0, 0.12, 0xb9b8b0], ['S', 17.15, 18.05, 0.6, 2.2, 0.06, 0.1, 0x20242c], ['S', 17.3, 17.9, 1.1, 1.8, 0.1, 0.12, 0x3a78b8], ['P', 0.1, 17.7, 12.7, 25.6, 0, 0.04, 0xd6b3a0]],
  boards: [['S', 8.9, 11.5, 0.2, 3.65, 0.05, 'hall'], ['S', 1.4, 5, 0, 3, 0.05, 'wide'], ['S', 5.2, 7.5, 0, 3, 0.05, 'narrow'], ['S', 0.05, 1.3, 0, 3, 0.05, 'post'], ['S', 15.95, 19.15, 2.95, 3.8, 0.05, 'plaisio', 0.05], ['S', 19.1, 21.95, 0.25, 2.75, 0.05, 'owl'], ['S', 22.1, 23, 0.3, 2.8, 0.04, 'tags'], ['S', 18.3, 19, 1, 2.4, 0.04, 'tags'], ['S', 19.85, 21.25, 2.95, 4.35, 0.05, 'disc', 0.05]],
  pictures: { hall: [180, 240, gate('#17161a', '#9a8a68', '#22282b', 3)], wide: [360, 300, sprayed(5, '#8d8f8c', ['#9c3247', '#b85a68'], '#2a1c2c', 5, ['#3f7f9f', '#5a8fb0'])], narrow: [220, 290, sprayed(9, '#98938a', ['#b32c33'], '#1d1a1c', 3)], post: [90, 210, scribble('#9b9a94', '#4a3350', 13, true)], plaisio: [330, 88, plaisio], disc: [120, 120, (g, w, h) => { ground(g, w, h, '#e2e0da'), dot(g, w / 2, h / 2, w * 0.47, '#c8322f'); }], owl: [285, 250, owl], tags: [90, 220, scribble('#e2e0da', '#2b2b2e', 31)] },
  street: [['mulberry', 'S', 4.5, 2.6, 1.2], ['mulberry', 'S', 9.1, 2.6, 1.1], ['mulberry', 'S', 13.9, 2.6, 1.4]],
};
const F = [[-27.4, 1.9, 1], [-16.6, 4, 0], [-20.9, 25.8, 2], [-31.8, 23.7, 0]];
const beige = {
  name: 'stournari-kaniggos beige', at: AT, seed: 16074, levels: 6, gf: 4.1, fh: 3.1, back: 0, first: 1, paint: 0xcfc3ab, slab: [0.2, 0xc4bbaa], worn: 0.2, ring: F, flats: { rail: 'bars', iron: 0xcfcdc5, cloth: false },
  frames: { T: { wall: 0 } }, storeys: { 0: [[0.6, 'blind'], [10, 'flats'], [long(F, 0), 'blind']] },
  plain: [['T', 0, null, -0.8, 4.1, 0, 0x9b9d9f]],
  panes: [],
  boxes: [['T', 0.1, 3.25, 2.7, 3.35, 0, 0.08, 0x4d4152], ['T', 10.25, 10.7, -0.5, 4.05, 0, 0.06, 0xa82a32], ['T', 6.95, 10.25, 2.65, 3, 0, 0.05, 0xa03a3c], ['T', 4.1, 6.3, -0.3, 0.1, 0, 0.4, 0xb0ada5], ['T', 10.85, 10.97, 0, 19.4, 0, 0.12, 0xdad7cf]],
  boards: [['T', 4.25, 6.15, 0.1, 3.05, 0.05, 'iron'], ['T', 0.1, 3.25, 0, 2.6, 0.05, 'purple'], ['T', 7.05, 10.2, 0, 2.62, 0.06, 'silver'], ['T', 3.35, 4.2, 0, 2.6, 0.04, 'notes'], ['T', 6.2, 6.95, 0, 2.6, 0.04, 'notes']],
  pictures: { iron: [130, 210, gate('#50565e', '#79818b', '#333a42', 3)], purple: [315, 260, sprayed(17, '#b5572a', ['#7c4a94', '#8f58a4', '#6fb091'], '#251733', 5)], silver: [315, 262, sprayed(29, '#a5343a', ['#a7a6ac'], '#17171a', 5)], notes: [90, 260, scribble('#97999c', '#5b3c6a', 19, true)] },
  street: [['mulberry', 'T', 4.5, 2.4, 1.4]],
};

const G = [[-38.6, -0.3, 1], [-27.4, 1.9, 0], [-31.8, 23.7, 2], [-42.6, 21.5, 2], [-40.6, 9.7, 0]];
const bookshop = {
  name: 'stournari-kaniggos books', at: AT, seed: 16081, levels: 8, gf: 5.5, fh: 2.95, back: 0, first: 1, paint: 0xd8cbad, slab: [0.32, 0xe2e0d9], ring: G, flats: { rail: 'wall', iron: 0x8f9299, cloth: false },
  frames: { K: { wall: 0 } }, storeys: { 0: [[long(G, 0) / 2, 'flats'], [long(G, 0), 'flats']] },
  plain: [['K', 0, null, -0.8, 5.5, 0, 0x77767c]],
  panes: [['K', 4.6, 6.4, 4.15, 5, 0.05, WINDOW, 0, 2, 0]],
  boxes: [['K', 4.05, 7, 3.1, 4.05, 0, 0.06, 0x27307c], ['K', 4.1, 4.35, -0.5, 3.1, 0, 0.1, 0xb0ada8], ['K', 6.55, 6.8, -0.5, 3.1, 0, 0.1, 0xb0ada8], ['K', 4.3, 6.6, -0.3, 0.14, 0, 0.4, 0xb5b1a8], ['K', 0.05, 0.17, 0, 25.8, 0, 0.12, 0xdad7cf]],
  boards: [['K', 4.36, 6.54, 0.14, 3, 0.05, 'wood'], ['K', 0.2, 3.6, 2.98, 4.32, 0.1, 'press'], ['K', 7.05, 10.5, 2.98, 4.32, 0.1, 'shop'], ['K', 0.65, 3.2, 0, 2.92, 0.05, 'ring'], ['K', 7.85, 10.2, 0, 2.92, 0.05, 'crimson'], ['K', 3.35, 4, 0.3, 2.5, 0.04, 'marks'], ['K', 10.4, 11.2, 0.3, 2.5, 0.04, 'marks']],
  pictures: { wood: [150, 200, gate('#1c1716', '#4a2622', '#1d2022', 3)], press: [374, 147, books('ΕΚΔΟΣΕΙΣ')], shop: [380, 147, books('ΒΙΒΛΙΟΠΩΛΕΙΑ', 'Το καλό βιβλίο στη σωστή τιμή')], ring: [230, 263, sprayed(37, '#2c2f4e', ['#96949c'], '#141419', 3)], crimson: [212, 263, sprayed(43, '#262845', ['#7d2444'], '#19162a', 4)], marks: [80, 220, scribble('#77767c', '#34333a', 47)] },
  street: [['mulberry', 'K', 2.2, 2.7, 1.1], ['mulberry', 'K', 7.1, 2.7, 1.1]],
};

// The map has the school right at the kerb; in the photos a strip with trees lies between, so its street wall stands 3 m further back here.
// The corners halfway along the two long walls are there because everything on a house must lie within 20 m of a corner of its ring.
const H = [[55.9, 1.1, 1], [55.07, 5.35, 1], [31.32, 0.6, 1], [7.57, -4.15, 1], [8.4, -8.4, 2], [32.15, -3.65, 2]], YELLOW = 0xe6cf8c, HALF = long(H, 1);
const sash = (g, w, h) => { ground(g, w, h, '#cdbb86'), (g.fillStyle = '#2a2c2b'), g.fillRect(w * 0.1, h * 0.04, w * 0.8, h * 0.9), (g.fillStyle = '#6d6a5c'), g.fillRect(w * 0.47, h * 0.04, w * 0.06, h * 0.9), g.fillRect(w * 0.1, h * 0.3, w * 0.8, h * 0.03); };
const school = {
  name: 'stournari-kaniggos school', at: AT, seed: 25790, levels: 1, gf: 5.2, fh: 3, back: 0, first: 9, paint: YELLOW, slab: [0.2, 0xd9cfae], ring: H,
  frames: { X: { wall: 0 }, O: { wall: 1 }, V: { wall: 2 }, Y: { wall: 3 }, Q: { wall: 4 }, R: { wall: 5 } }, storeys: {},
  plain: ['X', 'O', 'V', 'Y', 'Q', 'R'].map((f) => [f, 0, null, -0.8, 5.2, 0, YELLOW]), panes: [],
  boxes: [
    ...['O', 'V', 'Q', 'R'].flatMap((f) => [[f, 0, HALF, -0.8, 0.6, 0, 0.06, 0xb9a878], [f, 0, HALF, 5.2, 5.42, -1.2, 0.4, TILE]]), ...['X', 'Y'].map((f) => [f, -0.38, 4.7, 5.21, 5.41, -1.2, 0.38, TILE]), ...['O', 'V'].map((f) => [f, f === 'V' ? 0.8 : 0, f === 'O' ? HALF - 0.8 : HALF, 5.42, 5.95, -3.4, -0.9, 0x7d4b39]),
  ],
  boards: [...['O', 'V', 'Q', 'R'].flatMap((f) => [0, 1, 2, 3, 4, 5, 6].map((k) => [f, 1 + 3.5 * k, 2.2 + 3.5 * k, 1.5, 4, 0.04, 'sash'])), ['Y', 0.5, 1.7, 0.9, 2.4, 0.04, 'paint']],
  pictures: { sash: [90, 190, sash], paint: [110, 140, scribble('#e6cf8c', '#8d4a86', 53)] },
  street: [...[['V', 5], ['V', 12], ['V', 19], ['O', 2], ['O', 9], ['O', 16]].map(([f, u], k) => ['mulberry', f, u, 3.2, 1.1 + 0.1 * (k % 3)]), ['bush', 'V', 8.5, 1.8, 1.2], ['bush', 'V', 15.5, 1.6, 0.9]],
};

export const PORTRAITS = { '16_21': { 25790: school, 19139: mural, 16083: arcade, 19134: shopD, 16074: beige, 16081: bookshop } };
