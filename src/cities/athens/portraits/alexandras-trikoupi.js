// Λεωφόρος Αλεξάνδρας with Χαριλάου Τρικούπη, measured on panoramas of 2022 and 2023 (Mapillary 624575299251171, 6176177179097158, 1080263702859479, 152699437368545, 595360008920038, 1033221717578395,
// 161720132995372, 1323643334830907, 1086733615220899, 467348768519096, 619893706430648) that tools/fronts-flat.py straightened. See src/world/portrait.js for what the numbers are. What is sprayed on the walls is only like it: shapes without words.
import { BAKERY, BIG, CAFE, DOOR, OFFICE, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [959, -1543];
/** Layers of the wall shader: a bay with the door to a balcony, and the picture of an air conditioner for the front of a box. */
const BALCONY = 3, COOLER = 6;
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const storeys = (n, y0, fh, f) => Array.from({ length: n }, (_, k) => f(y0 + k * fh, k)).flat();
/** The game's own balconies throw dice for their railings, so these are built here: [front, from, to, how far out]. */
const sides = (wall, list) => Object.fromEntries(list.flatMap(([f, a, z, out]) => [[`${f}${a}l`, { wall, from: [a + 0.02, 0], to: [a + 0.02, out - 0.04] }], [`${f}${a}r`, { wall, from: [z - 0.02, out - 0.04], to: [z - 0.02, 0] }]]));
const slabs = (list, y, col, thick = 0.16) => list.map(([f, a, z, out]) => [f, a, z, y - thick, y + 0.14, 0, out, col]);
const railings = (list, y, col, from = 0.14, high = 0.95) => list.flatMap(([f, a, z, out]) => [[f, a, z, y + from, high, out - 0.04, 'bars', col], [`${f}${a}l`, 0, null, y + from, high, 0, 'bars', col], [`${f}${a}r`, 0, null, y + from, high, 0, 'bars', col]]);
const cooler = (f, u, y) => [f, u, u + 0.85, y, y + 0.6, 0.02, 0.36, 0xdedcd4, COOLER];
/** A window in its frame; how far the roller shutter is down, and how many panes. */
const sash = (frame, blind, shut, n = 2) => (g, w, h) => {
  ground(g, w, h, frame); const a = w * 0.08, b = h * 0.05, W = w - 2 * a, H = h - 2 * b, f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#5d6a74'), f.addColorStop(0.5, '#2b3239'), f.addColorStop(1, '#46525c');
  (g.fillStyle = f), g.fillRect(a, b, W, H), (g.fillStyle = '#e4e2dc'); for (let k = 0; k <= n; k++) g.fillRect(a + (W * k) / n - 2.5, b, 5, H); g.fillRect(a, b + H - 4, W, 4);
  (g.fillStyle = blind), g.fillRect(a, b, W, H * shut), (g.fillStyle = 'rgba(20,14,10,.28)'); for (let y = b + 3; y < b + H * shut; y += 5) g.fillRect(a, y, W, 1.6);
};
/** A balcony that goes round a corner: its slab, and the panel or band of its parapet, from p0 to p1 above the floor. */
const ribbon = (path, y, out, slab, panel, p0, p1) => [{ path, col: slab, profile: [[0, y - 0.2], [out, y - 0.2], [out, y + 0.14], [0, y + 0.14]] }, { path, col: panel, profile: [[out - 0.1, y + p0], [out - 0.06, y + p0], [out - 0.06, y + p1], [out - 0.1, y + p1]] }];
/** What spray leaves: fat letters of no alphabet, one outline over the other. */
const spray = (back, fills, edge, seed, n) => (g, w, h) => {
  ground(g, w, h, back); const r = dice(seed); (g.lineJoin = g.lineCap = 'round');
  for (let k = 0; k < 14; k++) (g.fillStyle = fills[2 + (k % (fills.length - 2))]), g.beginPath(), g.ellipse(w * r(), h * (0.15 + 0.7 * r()), w * 0.09, h * 0.16, r() * 3, 0, 7), g.fill();
  for (let k = 0; k < n; k++) {
    const x = w * (0.04 + (0.92 * k) / n), d = (w * 0.92) / n, p = new Path2D(), t = h * (0.12 + 0.1 * r()), b = h * (0.82 + 0.1 * r()), m = h * (0.4 + 0.2 * r()), c = x + d * (0.3 + 0.4 * r());
    if ((k + seed) % 3 === 0) p.moveTo(x, t), p.quadraticCurveTo(c, t - h * 0.08, x + d * 0.95, t + h * 0.05), p.lineTo(x + d * 0.8, m), p.quadraticCurveTo(x + d * 1.15, m + h * 0.1, x + d * 0.98, b), p.lineTo(x + d * 0.55, b - h * 0.05), p.lineTo(c, m + h * 0.12), p.lineTo(x + d * 0.3, b), p.lineTo(x - d * 0.04, b - h * 0.04);
    else if ((k + seed) % 3 === 1) p.moveTo(x + d * 0.1, t + h * 0.06), p.lineTo(x + d * 0.98, t - h * 0.05), p.lineTo(x + d * 0.9, t + h * 0.2), p.lineTo(x + d * 0.42, t + h * 0.24), p.lineTo(x + d * 0.95, m + h * 0.06), p.quadraticCurveTo(x + d * 1.1, b, x + d * 0.4, b + h * 0.04), p.lineTo(x - d * 0.02, b - h * 0.1), p.lineTo(x + d * 0.5, b - h * 0.2), p.lineTo(x, m);
    else p.moveTo(x + d * 0.5, t - h * 0.04), p.bezierCurveTo(x + d * 1.15, t, x + d * 1.1, b, x + d * 0.45, b + h * 0.04), p.bezierCurveTo(x - d * 0.15, b, x - d * 0.1, t, x + d * 0.5, t - h * 0.04);
    p.closePath();
    (g.strokeStyle = edge), (g.lineWidth = h * 0.09), g.stroke(p), (g.fillStyle = fills[k % 2]), g.fill(p), (g.strokeStyle = 'rgba(255,255,255,.55)'), (g.lineWidth = h * 0.018), g.stroke(p);
  }
};
const scribble = (back, ink, seed, n = 3) => (g, w, h) => { ground(g, w, h, back); const r = dice(seed); (g.strokeStyle = ink), (g.lineCap = g.lineJoin = 'round'); for (let q = 0; q < n; q++) { let x = w * (0.04 + (0.95 * q) / n), y = h * 0.5; (g.lineWidth = 3 + 2.5 * r()), g.beginPath(), g.moveTo(x, y); for (let k = 0; k < 8; k++) g.quadraticCurveTo(x + 14 * r(), h * r(), (x += (w / n) * 0.095), (y = h * (0.15 + 0.7 * r()))); g.stroke(); } };
const rolling = (col, line) => (g, w, h) => { ground(g, w, h, col), (g.fillStyle = line); for (let y = 0; y < h; y += 7) g.fillRect(0, y, w, 1.8); };

/* North-west: the yellow house with the hairdresser's under its first balcony */
const YELLOW = 0xeadbb6, PALE = 0xe8e4da, CREAM = 0xf0ebdf, GREENISH = 0x3f7a68;
const hair = (g, w, h) => { ground(g, w, h, '#e2dfd6'), says(g, 'AnnaLiz', w * 0.24, h * 0.55, w * 0.4, 'thin', h * 0.66, '#3a3c3e'), says(g, 'HAIR', w * 0.7, h * 0.55, w * 0.24, 'thin', h * 0.74, '#3a3c3e'), says(g, 'SALON', w * 0.9, h * 0.62, w * 0.16, 'thin', h * 0.42, '#3a3c3e'), (g.fillStyle = '#3a3c3e'), g.beginPath(), g.ellipse(w * 0.52, h * 0.5, h * 0.16, h * 0.34, 0.5, 0, 7), g.fill(), (g.fillStyle = '#e2dfd6'), g.beginPath(), g.ellipse(w * 0.532, h * 0.44, h * 0.1, h * 0.24, 0.5, 0, 7), g.fill(); };
const clinic = (g, w, h) => { ground(g, w, h, '#e9ede8'), (g.fillStyle = '#2f8f72'), g.fillRect(0, h * 0.46, w, h * 0.54), g.fillRect(w * 0.07, h * 0.1, w * 0.05, h * 0.32), g.fillRect(w * 0.035, h * 0.2, w * 0.12, h * 0.12), says(g, 'ΙΑΤΡΕΙΟ', w * 0.56, h * 0.25, w * 0.6, 'plain', h * 0.3, '#2a6d59'), says(g, 'ΓΑΣΤΡΕΝΤΕΡΟΛΟΓΙΚΟ', w * 0.5, h * 0.73, w * 0.88, 'plain', h * 0.28, '#f2f6f2'); };
const nS = [['S', 0.9, 6.9, 1.2]], nE = [['E', 10.6, 19.6, 1.1]], nLow = [['S', 0.9, 14.6, 1.2]];
const F0 = 3.7, FH = 3.1;
const annaliz = {
  name: 'alexandras-trikoupi annaliz', at: AT, seed: 18031, levels: 7, gf: F0, fh: FH, back: 0, first: 9, paint: YELLOW,
  ring: [[4.2, -41.1, 1], [-0.9, -21.3, 1], [-16.3, -25.8, 0], [-11.7, -42.3, 2], [-5.7, -40.9, 2], [-5.1, -44.2, 0]],
  frames: { E: { wall: 0 }, S: { wall: 1 }, ...sides(1, nS), ...sides(0, nE), S14r: { wall: 1, from: [14.58, 1.16], to: [14.58, 0] }, C: { wall: 1, from: [11.2, 0], to: [11.2, 1.2] }, D: { wall: 0, from: [4.6, 1.2], to: [4.6, 0] } },
  storeys: { 0: [[20.45, 'blind']], 1: [[16.04, 'blind']] },
  plain: [['S', 0, null, -1.2, F0, 0, YELLOW], ['E', 0, null, -1.2, F0, 0, 0xdccca6]],
  panes: [['S', 7, 8.5, 0, 2.5, 0.05, DOOR], ['S', 9.3, 11, 0.4, 2.45, 0.05, SHOP, SMALL], ['S', 12.4, 14.5, 0.4, 2.45, 0.05, SHOP, SMALL], ['E', 17.1, 18.6, 0, 2.5, 0.05, DOOR]],
  boxes: [
    ...slabs(nLow, F0, PALE), ...storeys(6, F0, FH, (y, k) => [...(k ? slabs(nS, y, PALE) : []), ...slabs(nE, y, PALE), cooler('S', k % 2 ? 0.1 : 7, y + 2.2), ...(k % 2 ? [cooler('E', 12.4, y + 2.2)] : [cooler('E', 16.2, y + 2.2)])]),
    ['S', 0, 16.04, 22.25, 22.45, 0, 0.35, PALE], ['E', 0, 20.45, 22.25, 22.45, 0, 0.35, PALE], ['S', 8.9, 14.7, 2.55, 3.15, 0, 0.25, 0xe2dfd6], ['E', 0, 20.45, 1.05, 1.12, 0, 0.08, 0xa8a69c],
    // the front garden and its wall
    ['S', 0, 5.6, -1.2, 0.5, 3.3, 3.5, 0xbdbab0], ['S', 8.6, 14.8, -1.2, 0.35, 3.3, 3.5, 0xbdbab0], ['S', 1, 14, 22.45, 24.9, -9, -4, YELLOW],
  ],
  cloths: [['S', 1, 6.8, F0 + 6 * FH - 0.15, 1.35, 0.8, GREENISH], ['S', 1, 6.8, F0 + 4 * FH - 0.15, 1.25, 0.45, GREENISH], ['S', 1, 6.8, F0 + 3 * FH - 0.12, 1.3, 1.5, 0xe6dcc4], ['S', 11.6, 15.6, F0 + 4 * FH - 0.15, 1.1, 0.3, 0xcfc4a8], ['S', 2, 12, 24.8, 2.4, 0.3, GREENISH, -4]], sun: true,
  rails: [...railings([['S', 0.9, 14.6, 1.2]], F0, CREAM).slice(0, 1), ['S0.9l', 0, null, F0 + 0.14, 0.95, 0, 'bars', CREAM], ['S14r', 0, null, F0 + 0.14, 0.95, 0, 'bars', CREAM],
    ...storeys(6, F0, FH, (y, k) => [...(k ? [...railings(nS, y, CREAM), ['S', 11.2, 17.2, y + 0.14, 0.95, 1.16, 'bars', CREAM], ['E', -1.2, 4.6, y + 0.14, 0.95, 1.16, 'bars', CREAM], ['C', 0, null, y + 0.14, 0.95, 0, 'bars', CREAM], ['D', 0, null, y + 0.14, 0.95, 0, 'bars', CREAM]] : []), ...railings(nE, y, CREAM)]),
    ['S', 0, 16, 22.45, 0.95, 0.3, 'bars', CREAM], ['E', 0, 20.4, 22.45, 0.95, 0.3, 'bars', CREAM], ['S', 0, 5.6, 0.5, 0.75, 3.4, 'bars', CREAM], ['S', 5.6, 14.8, 0.35, 0.95, 3.4, 'bars', CREAM]],
  hedges: [['S', 0.7, 5, 2.4, 1.5], ['S', 10.8, 12.2, 2.5, 0.8]],
  sweeps: storeys(5, F0 + FH, FH, (y) => [{ path: [['S', 11.2], ['S'], ['E', 4.6]], col: PALE, profile: [[0, y - 0.16], [1.2, y - 0.16], [1.2, y + 0.14], [0, y + 0.14]] }]),
  boards: [
    ...storeys(6, F0, FH, (y, k) => [...[2.4, 4.9, 13.1].map((u, n) => ['S', u - 0.7, u + 0.7, y + 0.14, y + 2.4, 0.04, (n + k) % 3 ? 'door' : 'closed']), ['S', 8.2, 9.7, y + 0.95, y + 2.4, 0.04, k % 3 === 1 ? 'win' : 'shut'], ...[2.7, 14.6, 18.2].map((u, n) => ['E', u - 0.7, u + 0.7, y + 0.14, y + 2.4, 0.04, (n + k) % 2 ? 'door' : 'closed']), ['E', 8.4, 9.9, y + 0.95, y + 2.4, 0.04, k % 2 ? 'win' : 'shut']]),
    ['S', 8.9, 14.7, 2.56, 3.14, 0.27, 'hair', 0.3], ['S', 14, 15.9, F0 + FH + 1.25, F0 + FH + 2.15, 1.2, 'clinic', 0.2], ['S', 3, 4.3, 0.2, 2.2, 0.04, 'closed'], ['S', 5, 6.2, 0.2, 2.2, 0.04, 'closed'],
    ['E', 8.4, 9.9, 1.4, 3, 0.04, 'shut'], ['E', 13.2, 14.7, 1.2, 2.8, 0.04, 'win'], ['E', 2.2, 3.6, 2.05, 3.45, 0.04, 'shut'], ['E', 1.2, 6.4, 0.15, 1.95, 0.1, 'spray'], ['S', 1, 5.4, -0.25, 0.45, 3.52, 'tags']],
  pictures: { door: [76, 122, sash('#efe9da', '#74513f', 0.25)], closed: [76, 122, sash('#efe9da', '#785644', 0.96)], win: [84, 82, sash('#efe9da', '#74513f', 0.12)], shut: [84, 82, sash('#efe9da', '#785644', 0.92)],
    hair: [520, 52, hair], clinic: [190, 90, clinic], spray: [460, 160, spray('#d9c9a2', ['#2a8f7e', '#1f7a6c', '#c9583a', '#d97a4a'], '#1b2426', 71, 5)], tags: [300, 48, scribble('#bdbab0', '#2f3234', 19)] },
  glows: [['S', 12, 1.4, 2.8, 2, 2, 1.9], ['E', 17.8, 1.2, 1.8, 1.6, 1.4, 1]],
};

/* Beside it: white, with smoked glass before the balconies, over the shop for animals */
const SMOKE = 0x444b52, BROWN = 0x9b8f83, CHALK = 0xefeeea;
const vetSign = (g, w, h) => { ground(g, w, h, '#1f6b46'), (g.strokeStyle = '#e9f0ea'), (g.lineWidth = 4), g.beginPath(), g.arc(w * 0.12, h * 0.5, h * 0.36, 0, 7), g.stroke(), says(g, 'V', w * 0.12, h * 0.53, 60, 'slab', h * 0.56, '#e9f0ea'), g.beginPath(), g.moveTo(w * 0.12, h * 0.2), g.bezierCurveTo(w * 0.15, h * 0.35, w * 0.09, h * 0.5, w * 0.12, h * 0.75), g.stroke(), says(g, 'ΚΤΗΝΙΑΤΡΙΚΑ ΦΑΡΜΑΚΑ', w * 0.6, h * 0.42, w * 0.72, 'round', h * 0.34, '#eef4ee'), says(g, 'Λ. Αλεξάνδρας 79', w * 0.68, h * 0.77, w * 0.5, 'plain', h * 0.16, '#cfe0d3', 500); };
const trainer = (g, w, h) => {
  ground(g, w, h, '#dfe5df'), (g.fillStyle = '#f0f1ec'), g.fillRect(0, 0, w, h * 0.38), says(g, 'Natural', w * 0.36, h * 0.12, w * 0.5, 'brush', h * 0.11, '#5d8f5f'), says(g, 'TRAINER', w * 0.5, h * 0.27, w * 0.8, 'plain', h * 0.13, '#2d7a4b', 900); (g.fillStyle = '#c2405a'); for (const [x, y] of [[0.68, 0.1], [0.76, 0.08], [0.84, 0.12], [0.76, 0.14]]) g.beginPath(), g.arc(w * x, h * y, h * 0.035, 0, 7), g.fill();
  const f = g.createLinearGradient(0, h * 0.4, 0, h); f.addColorStop(0, '#2f5a4c'), f.addColorStop(1, '#8db36a'), (g.fillStyle = f), g.fillRect(0, h * 0.4, w, h * 0.6), (g.fillStyle = '#d9cbb0'); for (const x of [0.28, 0.74]) g.beginPath(), g.ellipse(w * x, h * 0.86, w * 0.11, h * 0.14, 0, 0, 7), g.fill(), g.beginPath(), g.arc(w * x, h * 0.7, w * 0.08, 0, 7), g.fill(), g.beginPath(), g.moveTo(w * (x - 0.08), h * 0.69), g.lineTo(w * (x - 0.07), h * 0.58), g.lineTo(w * x, h * 0.66), g.lineTo(w * (x + 0.07), h * 0.58), g.lineTo(w * (x + 0.08), h * 0.69), g.fill();
};
const vS = [['S', 0.75, 8.35, 1.5]];
const vet = {
  name: 'alexandras-trikoupi vet', at: AT, seed: 18042, levels: 6, gf: 4.5, fh: 3.3, back: 0, first: 9, paint: BROWN,
  ring: [[-16.3, -25.8, 1], [-25.2, -28.2, 0], [-20.5, -45.5, 2], [-17.8, -44.8, 2], [-17.3, -46.8, 2], [-11, -45, 0]],
  frames: { S: { wall: 0 }, ...sides(0, vS) },
  storeys: { 0: [[0.7, 'blind', { tint: CHALK }], [8.4, 'blind'], [9.22, 'blind', { tint: CHALK }]] },
  plain: [['S', 0, null, -1.2, 4.5, 0, CHALK]],
  panes: [...storeys(5, 4.5, 3.3, (y, k) => [['S', 0.8, 8.3, y, y + 3.3, 0.03, BALCONY, 0, 3, k + 1]]), ['S', 6.2, 8.1, 0, 2.6, 0.05, DOOR], ['S', 3, 4.7, 0.05, 2.9, 0.05, SHOP, SMALL]],
  boxes: [...storeys(5, 4.5, 3.3, (y) => [...slabs(vS, y, CHALK, 0.28), ['S', 0.8, 8.3, y + 0.24, y + 0.95, 1.36, 1.4, SMOKE], ['S', 0.75, 8.35, y + 1, y + 1.05, 1.34, 1.42, 0xc9ccce], ['S', 0.75, 0.8, y + 0.24, y + 0.95, 0, 1.36, SMOKE], ['S', 8.3, 8.35, y + 0.24, y + 0.95, 0, 1.36, SMOKE]]),
    ['S', 0, 0.72, -1.2, 21, 0, 0.6, CHALK], ['S', 8.38, 9.22, -1.2, 21, 0, 0.6, CHALK], ['S', 0.72, 8.38, 20.75, 21.1, 0, 1.5, CHALK], ['S', 0.75, 5.75, 3, 4.15, 0, 0.12, 0x1f6b46], ['S', 5.75, 6.1, -1, 4.2, 0, 0.14, 0xdfe0dc], ['S', 6.1, 8.2, 2.7, 4.1, 0, 0.1, 0x45484a], ['S', 4.75, 5.75, -0.6, 3, 0, 0.1, 0x1f7a4c]],
  cloths: [['S', 0.9, 7.6, 4.5 + 3 * 3.3 - 0.3, 1.5, 0.85, 0xe3d8c2], ['S', 0.9, 7.6, 4.5 + 2 * 3.3 - 0.3, 1.5, 0.85, 0xe3d8c2]], sun: true,
  rails: [['S', 0.75, 8.35, 21.1, 0.9, 1.4, 'bars', 0xb9c0c4]],
  boards: [['S', 0.77, 5.73, 3.02, 4.13, 0.14, 'sign', 0.4], ['S', 0.8, 3, 0.05, 2.95, 0.06, 'trainer', 0.35]],
  pictures: { sign: [520, 116, vetSign], trainer: [190, 250, trainer] },
  glows: [['S', 3, 1.5, 3, 1.5, 2.4, 1.6]],
};

/* North-east: En Crème under its grey canvas, and the gardens along the avenue */
const IVORY = 0xefdfc4, FRAME = 0x232426, CANVAS = 0x6b7074;
const creme = (back, ink) => (g, w, h) => { ground(g, w, h, back), says(g, 'enCrème', w * 0.5, h * 0.44, w * 0.8, 'thin', h * 0.5, ink), (g.fillStyle = ink), g.fillRect(w * 0.3, h * 0.78, w * 0.4, 2); };
const cS = [['S', 10.2, 20.7, 1.25], ['S', 24.8, 29.8, 1.25]];
const K0 = 4.7, KH = 3.1;
const encreme = {
  name: 'alexandras-trikoupi encreme', at: AT, seed: 22865, levels: 6, gf: K0, fh: KH, back: 0, first: 9, paint: IVORY,
  ring: [[41.1, -29.6, 0], [37, -13.2, 1], [7.9, -20.4, 1], [11.2, -33.4, 0], [26.4, -29.6, 2], [27.3, -33, 0]],
  frames: { S: { wall: 1 }, W: { wall: 2 }, ...sides(1, cS), A: { wall: 1, from: [5.9, 1.21], to: [5.9, 0] }, B: { wall: 2, from: [8.4, 0], to: [8.4, 1.21] } },
  storeys: { 1: [[29.98, 'blind']], 2: [[13.41, 'blind']] },
  plain: [['S', 0, null, -1.2, K0, 0, IVORY], ['W', 0, null, -1.2, K0, 0, IVORY]],
  panes: [['S', 0.5, 5.9, 0.35, 3.1, 0.05, BIG, CAFE, 2], ['W', 10.4, 12.9, 0.6, 3.1, 0.05, BIG, CAFE], ['S', 17.4, 19.7, 0.3, 3.1, 0.05, DOOR]],
  boxes: [
    ...storeys(5, K0, KH, (y, k) => [...slabs(cS, y, PALE), cooler('S', k % 2 ? 10.5 : 13.6, y + 2.2), ...(k % 2 ? [cooler('W', 1, y + 2)] : [cooler('S', 28.4, y + 2.2)])]), ['S', 0, 29.98, 20.05, 20.3, 0, 0.45, CREAM], ['W', 0, 13.41, 20.05, 20.3, 0, 0.45, CREAM], ['S', 3, 26, 20.3, 22.7, -9, -3, 0xd9c8a8],
    cooler('S', 9.2, 2.6), cooler('S', 10.6, 2.6), cooler('W', 8.6, 3.3),
    // the floor, the posts and the frames of the terrace
    ['S', 0.3, 8.4, -1, 0.35, 0.05, 3.7, 0x4a4b4c], ...[[0.3, 3.6], [3, 3.6], [5.6, 3.6], [8.27, 3.6]].map(([u, o]) => ['S', u, u + 0.12, 0.35, 2.95, o - 0.06, o + 0.06, FRAME]), ['S', 0.3, 8.4, 1.55, 1.6, 3.55, 3.65, FRAME], ['S', 0.3, 8.4, 0.5, 0.55, 3.55, 3.65, FRAME], ['S', 0.3, 8.4, 2.9, 3.05, 3.5, 3.7, FRAME], ['S', 0.3, 0.36, 1.55, 1.6, 0.1, 3.6, FRAME], ['S', 8.34, 8.4, 1.55, 1.6, 0.1, 3.6, FRAME],
    ['S', 8.6, 16.8, -1.2, 0.35, 5, 5.2, 0xe6dfd0], ['S', 20.4, 29.5, -1.2, 0.35, 5, 5.2, 0xe6dfd0],
  ],
  cloths: [['S', 0.2, 8.5, 3.9, 3.6, 0.8, CANVAS, 0.05], ['S', 0.2, 5.7, K0 + 5 * KH - 0.15, 1.35, 0.9, 0xeae6da], ['S', 10.4, 20.5, K0 + 5 * KH - 0.15, 1.35, 0.9, 0xeae6da], ['S', 25, 29.6, K0 + 5 * KH - 0.15, 1.35, 0.9, 0xeae6da], ['S', 14.6, 20.5, K0 + 3 * KH - 0.15, 1.35, 0.7, 0xe6e0d2], ['S', 4, 15, 22.7, 2.2, 0.2, 0x4d5558, -3.05]], sun: true,
  rails: [...storeys(5, K0, KH, (y) => [...railings(cS, y, CREAM), ['S', -1.2, 5.9, y + 0.14, 0.95, 1.21, 'bars', CREAM], ['W', 8.4, 14.6, y + 0.14, 0.95, 1.21, 'bars', CREAM], ['A', 0, null, y + 0.14, 0.95, 0, 'bars', CREAM], ['B', 0, null, y + 0.14, 0.95, 0, 'bars', CREAM]]), ['S', 0, 29.9, 20.3, 0.95, 0.4, 'bars', CREAM], ['W', 0, 13.4, 20.3, 0.95, 0.4, 'bars', CREAM], ['S', 8.6, 16.8, 0.35, 0.85, 5.1, 'bars', 0xc9c8c2], ['S', 16.8, 20.4, -0.1, 1.2, 5.1, 'bars', 0xc9c8c2], ['S', 20.4, 29.5, 0.35, 0.85, 5.1, 'bars', 0xc9c8c2]],
  hedges: [['S', 9.2, 9.9, 3.8, 1.7], ['S', 10.4, 16, 3.9, 1.5], ['S', 21, 28.6, 3.8, 2.1]],
  sweeps: storeys(5, K0, KH, (y) => [{ path: [['W', 8.4], ['W'], ['S', 5.9]], col: PALE, profile: [[0, y - 0.16], [1.25, y - 0.16], [1.25, y + 0.14], [0, y + 0.14]] }]),
  boards: [
    ...storeys(5, K0, KH, (y, k) => [...[3, 12.3, 15.4, 18.8, 27].map((u, n) => ['S', u - 0.75, u + 0.75, y + 0.14, y + 2.4, 0.04, (n + 2 * k) % 3 ? 'closed' : 'door']), ...[8.3, 22.6].map((u, n) => ['S', u - 0.8, u + 0.8, y + 0.95, y + 2.4, 0.04, (n + k) % 2 ? 'win' : 'shut']), ['W', 10.6, 12, y + 0.14, y + 2.4, 0.04, k % 2 ? 'door' : 'closed'], ...[2.6, 6].map((u, n) => ['W', u - 0.75, u + 0.75, y + 0.95, y + 2.4, 0.04, (n + k) % 2 ? 'win' : 'shut'])]),
    ['S', 0.3, 3, 2.84, 3.3, 3.74, 'creme', 0.3], ['S', 5.4, 8.1, 2.84, 3.3, 3.74, 'creme', 0.3], ['W', 10.2, 13, 3.2, 3.65, 0.08, 'creme', 0.3], ['S', 7.4, 9.1, 1.3, 2.7, 0.04, 'shut'], ['S', 11.6, 13, 1.1, 2.6, 0.04, 'shut'], ['S', 15.2, 16.6, 1.1, 2.6, 0.04, 'shut'], ['S', 21.6, 23.1, 1.1, 2.6, 0.04, 'shut'], ['S', 26, 27.5, 1.1, 2.6, 0.04, 'shut'], ['W', 5, 6.5, 1.3, 2.7, 0.04, 'shut']],
  pictures: { door: [76, 122, sash('#f3ede0', '#785545', 0.2)], closed: [76, 122, sash('#f3ede0', '#785545', 0.96)], win: [84, 80, sash('#f3ede0', '#785545', 0.1)], shut: [84, 80, sash('#f3ede0', '#7c5a49', 0.94)], creme: [300, 48, creme('#8a8c8b', '#26282a')] },
  glows: [['S', 3, 3, 4.4, 2.6, 2, 1.2], ['S', 18.5, 1.2, 2, 1.6, 1.4, 1]],
};

/* South-west: long balconies that bend with the avenue, a white pier, and the houses behind it on the side road; the blank wall towards the ruin */
const PINK = 0xd8c6b8, STRIP = 0xdcd9d1, FROST = 0xb2b8b6, FLESH = 0xd8b69e, DUSK = 0x343436;
const green = (g, w, h) => { ground(g, w, h, '#666d6c'), says(g, 'φαρμακείο', w * 0.55, h * 0.42, w * 0.8, 'round', h * 0.56, '#5cb843'), (g.fillStyle = '#b7bcba'), g.fillRect(w * 0.55, h * 0.84, w * 0.32, 4); };
const festive = (g, w, h) => { ground(g, w, h, '#70787c'), (g.fillStyle = '#26302e'), g.fillRect(w * 0.05, h * 0.05, w * 0.55, h * 0.9); const r = dice(8); (g.fillStyle = '#c62f34'); for (let k = 0; k < 16; k++) g.beginPath(), g.arc(w * (k % 2 ? 0.08 + 0.1 * r() : 0.48 + 0.1 * r()), h * (0.1 + 0.8 * r()), w * 0.055, 0, 7), g.fill(); (g.fillStyle = '#a9b46a'), g.fillRect(w * 0.2, h * 0.42, w * 0.24, h * 0.42), (g.fillStyle = '#1d2122'), g.fillRect(w * 0.65, h * 0.08, w * 0.2, h * 0.88), (g.fillStyle = '#d98a3a'), g.fillRect(w * 0.9, h * 0.55, w * 0.07, h * 0.35); };
const leather = (g, w, h) => {
  ground(g, w, h, '#ecebe2'), (g.strokeStyle = '#57574f'), (g.lineWidth = 2), g.strokeRect(6, 6, w - 12, h - 12), says(g, 'ΕΠΙΣΚΕΥΑΣΤΙΚΟ ΚΕΝΤΡΟ ΔΕΡΜΑΤΟΣ', w / 2, h * 0.16, w * 0.9, 'plain', h * 0.16, '#3a3c3a');
  [['#5fa3b8', '#3a2c26', 'ΡΟΥΧΟ'], ['#e6c23c', '#a8323a', 'ΤΣΑΝΤΑ'], ['#7fb24e', '#cfae84', 'ΒΑΛΙΤΣΑ'], ['#e0704a', '#6f8fa6', 'ΣΧΟΛΙΚΗ']].forEach(([c, d, t], k) => { const x = w * (0.17 + 0.22 * k), y = h * 0.47; (g.fillStyle = c), g.beginPath(), g.arc(x, y, h * 0.19, 0, 7), g.fill(), (g.fillStyle = d), g.fillRect(x - h * 0.09, y - h * 0.08, h * 0.18, h * 0.19), (g.strokeStyle = d), (g.lineWidth = 3), g.beginPath(), g.arc(x, y - h * 0.08, h * 0.05, Math.PI, 0), g.stroke(), says(g, t, x, h * 0.72, w * 0.18, 'plain', h * 0.075, '#4a4c4a'); });
  (g.fillStyle = '#b8333c'), g.fillRect(w * 0.32, h * 0.79, w * 0.36, h * 0.15), says(g, '«το εργαστήρι»', w / 2, h * 0.865, w * 0.32, 'soft', h * 0.12, '#fff');
};
const transom = (g, w, h) => { ground(g, w, h, '#7a6248'), (g.fillStyle = '#4b4238'); for (let k = 0; k < 5; k++) g.fillRect((w * k) / 5 + 5, 6, w / 5 - 10, h - 12); };
/** On the blank wall: a painted window with bars. */
const painted = (g, w, h) => { ground(g, w, h, '#26282c'), (g.fillStyle = '#d8c0aa'), g.fillRect(6, 6, w - 12, h - 12), (g.fillStyle = '#26282c'), g.fillRect(14, 14, w - 28, h - 28), (g.fillStyle = '#d8c0aa'), g.fillRect(w * 0.3, h * 0.28, w * 0.08, h * 0.6), g.fillRect(w * 0.48, h * 0.28, w * 0.07, h * 0.6), g.fillRect(w * 0.64, h * 0.28, w * 0.07, h * 0.6), g.fillRect(w * 0.3, h * 0.28, w * 0.4, h * 0.07); };
const B0 = 4.5, BH = 3.2, bend = [['N', 0.15], ['N'], ['F', null]];
const vW = [['V', 0.5, 9.4, 1.1], ['V', 10.1, 18.9, 1.1]];
const curved = {
  name: 'alexandras-trikoupi curved', at: AT, seed: 31752, levels: 7, gf: B0, fh: BH, back: 0, first: 9, paint: PINK,
  ring: [[4.1, 31.3, 0], [8.6, 50.2, 2], [3.3, 53.9, 2], [-14.3, 51.6, 2], [-31.2, 62.4, 2], [-36.7, 56.8, 2], [-41.6, 60.9, 0], [-48.7, 50.8, 1], [-33.3, 39, 1], [-22.4, 32.1, 1], [-20.8, 33.4, 1], [-17.7, 29.6, 1]],
  frames: { M: { wall: 0 }, V: { wall: 7 }, W: { wall: 8 }, P: { wall: 9 }, F: { wall: 10 }, N: { wall: 11 }, ...sides(7, vW) },
  storeys: { 0: [[19.43, 'blind', { tint: FLESH }]], 7: [[19.4, 'blind', { tint: 0xd6c9b4 }]], 8: [[12.9, 'blind']], 9: [[2.06, 'blind', { tint: STRIP }]], 10: [[4.9, 'blind']], 11: [[21.87, 'blind']] },
  plain: [['N', 0, null, -1.2, B0, 0, DUSK], ['F', 0, null, -1.2, B0, 0, DUSK], ['P', 0, null, -1.2, B0, 0, STRIP], ['W', 0, null, -1.2, B0, 0, DUSK], ['V', 0, null, -1.2, B0, 0, 0xb9b0a2], ['M', 0, null, -1.2, B0, 0, 0xcdbda8]],
  panes: [
    ...storeys(6, B0, BH, (y, k) => [['N', 0.4, 21.6, y, y + BH, 0.03, BALCONY + (k % 2), 0, 7, k + 1], ['F', 0.6, 4.2, y, y + BH, 0.03, BALCONY, 0, 1, k + 1], ['W', 0.4, 12.6, y, y + BH, 0.03, BALCONY, 0, 4, k + 1]]),
    ['N', 4.3, 7.8, 0, 2.75, 0.05, BIG, SMALL], ['N', 11.9, 14.2, 0, 2.6, 0.05, SHOP, SMALL], ['N', 14.3, 15.2, 0, 2.5, 0.05, DOOR], ['F', 1, 3.8, 0, 2.8, 0.05, DOOR], ['W', 0.5, 4, 0, 3, 0.05, BIG, BAKERY], ['W', 5.6, 7.6, 0, 2.9, 0.05, DOOR], ['W', 7.8, 11.6, 0.2, 3, 0.05, BIG, SMALL],
    ['V', 1, 5.2, 0, 2.8, 0.05, BIG, SMALL], ['V', 6, 9.6, 0, 2.8, 0.05, BIG, OFFICE], ['V', 11, 14, 0, 2.8, 0.05, SHOP, OFFICE], ['V', 15, 18.4, 0, 2.8, 0.05, BIG, SMALL],
  ],
  boxes: [
    ...storeys(6, B0, BH, (y, k) => [['W', 0.15, 12.75, y - 0.2, y + 0.14, 0, 1.5, STRIP], ['W', 0.15, 12.75, y + 0.26, y + 0.95, 1.38, 1.42, FROST], ...[0.2, 2.7, 5.2, 7.7, 10.2, 12.65].map((u) => ['W', u, u + 0.06, y + 0.14, y + 1.02, 1.42, 1.47, 0xe6e5e0]), ...[0.3, 3.3, 6.3, 9.3, 12.3, 15.3, 18.3, 21.3].map((u) => ['N', u, u + 0.06, y + 0.14, y + 1.02, 1.45, 1.5, 0xe6e5e0]),
      ...slabs(vW, y, 0xd2c8b6), cooler('N', 3 + ((k * 5) % 14), y + 2.25), cooler('N', 8 + ((k * 3) % 11), y + 2.25), ['M', 0, 19.43, y - 0.03, y + 0.02, 0, 0.02, 0xa88a74]]),
    // the roof comes out as far as the balconies
    ['W', 0, 12.9, 23.45, 23.75, 0, 1.5, STRIP], ['P', -0.1, 2.16, -1.2, 24.5, 0, 0.12, 0xe3e0d9],
    ['N', 4, 7.95, 2.95, 4.1, 0, 0.2, 0x232325], ['N', 8.05, 11.55, 2.9, 4.1, 0, 0.2, 0x7d8584], ['N', 11.7, 15.3, 2.75, 4.15, 0, 0.22, 0xecebe2], ['N', 15.4, 21.2, -1, 2.9, 0, 0.1, 0xa43d30], ['N', 3.7, 4, -1.2, 4.2, 0, 0.3, 0x55565a], ['N', 21.2, 21.87, -1.2, 4.3, 0, 0.3, 0x6d6a66],
    ...[[0, 0.5], [4.2, 5.2], [11.8, 12.9]].map(([a, z]) => ['W', a, z, -1.2, 4.3, 0, 1.2, 0x8f9096]), ['W', 0, 12.9, 3.5, 4.3, 0, 1.3, STRIP], ['W', 8, 11.4, 0, 1.6, 0.1, 0.7, 0xc9c9c4],
    ['V', 1, 5.4, 2.85, 3.5, 0, 0.2, 0x55b04a], ['V', 5.4, 5.9, -1.2, 4.3, 0, 0.15, 0xc9c1b2], ['V', 9.8, 10.6, -1.2, 4.3, 0, 0.15, 0xc9c1b2], ['V', 14.8, 18.6, 2.85, 3.4, 0, 0.2, 0xb02a3a],
  ],
  cloths: [['N', 0.1, 3.8, 3.9, 4, 0.7, 0x1c1c1e, 0.05], ['V', 2, 9, 4.1, 1.5, 0.7, 0x4a4a86]], sun: true,
  rails: [...storeys(6, B0, BH, (y) => vW.flatMap(([f, a, z, out]) => [[f, a, z, y + 0.14, 0.95, out - 0.04, 'ornate', 0x2d2e30], [`${f}${a}l`, 0, null, y + 0.14, 0.95, 0, 'ornate', 0x2d2e30], [`${f}${a}r`, 0, null, y + 0.14, 0.95, 0, 'ornate', 0x2d2e30]])), ['N', 0.1, 21.8, 23.75, 0.9, 1.3, 'bars', 0xc9ccca]],
  sweeps: [...storeys(6, B0, BH, (y) => ribbon(bend, y, 1.5, STRIP, FROST, 0.26, 0.95)), { path: bend, col: STRIP, profile: [[0, 23.45], [1.5, 23.45], [1.5, 23.75], [0, 23.75]] }],
  boards: [
    ['N', 4.05, 7.9, 2.97, 4.08, 0.22, 'cuts', 0.2], ['N', 8.07, 11.53, 2.92, 4.08, 0.22, 'green', 0.4], ['N', 8.07, 11.53, -0.1, 2.88, 0.06, 'festive', 0.35], ['N', 11.72, 15.28, 2.77, 4.13, 0.24, 'leather', 0.35], ['N', 15.42, 21.18, 0, 2.88, 0.12, 'red'], ['N', 15.42, 21.18, 3, 4.1, 0.06, 'transom'], ['V', 1.02, 5.38, 2.87, 3.48, 0.22, 'barber', 0.3],
    ...storeys(6, B0, BH, (y, k) => [2.4, 6.8, 12, 16.6].map((u, n) => ['V', u - 0.8, u + 0.8, y + 0.14, y + 2.45, 0.04, (n + k) % 3 ? 'door' : 'closed'])),
    ...storeys(4, B0 + 1.7 * BH, BH, (y) => [['M', 8.9, 10.2, y, y + 2.3, 0.04, 'slit']]), ['M', 12.9, 15.6, 5.9, 8.7, 0.04, 'painted'], ['M', 1.4, 6.6, 9.4, 11.7, 0.04, 'throw'], ['M', 5, 11.5, 6.4, 7.5, 0.04, 'faint']],
  pictures: { cuts: plate(330, 95, '#232325', [['ΚΟΜΜΩΣΕΙΣ', 0.52, 'tight', 46, '#8f9290']]), green: [340, 114, green], festive: [250, 215, festive], leather: [430, 164, leather], red: [260, 130, rolling('#a8402f', 'rgba(60,14,8,.4)')], transom: [260, 50, transom], barber: plate(320, 45, '#5cb54c', [['ΚΟΥΡΕΙΟ', 0.54, 'plain', 30, '#f1f6ee']]),
    door: [70, 104, sash('#ddd3c2', '#8a7a66', 0.3)], closed: [70, 104, sash('#ddd3c2', '#8a7a66', 0.95)], slit: [50, 88, (g, w, h) => { ground(g, w, h, '#0f0d0c'), (g.fillStyle = '#2b2420'), g.fillRect(w * 0.6, 0, w * 0.3, h); }], painted: [130, 135, painted], throw: [260, 114, spray('#b8957e', ['#dfe2de', '#cfd4d2', '#c6cfca', '#a9bdb9'], '#3a3f40', 24, 4)], faint: [260, 46, scribble('#b8957e', '#6f6a78', 61, 2)] },
  glows: [['N', 6, 1.4, 2.8, 2, 1.9, 1.7], ['N', 9.8, 1.4, 3, 1.4, 2.6, 1.6], ['N', 13.4, 1.4, 3, 2.2, 2.1, 1.8], ['W', 2.5, 1.6, 3, 2.6, 1.6, 1.2]],
};

/* What is left of a low shop, painted all over, and the bar in black beside it */
const PLASTER = 0xc3b3a2;
const shell = (g, w, h) => {
  ground(g, w, h, '#c9b6a2'); spray('#c9b6a2', ['#2f9f98', '#c9ccca', '#d9a93a', '#7a5aa0', '#c24a44', '#3f8f6a'], '#24282a', 37, 4)(g, w, h);
  (g.fillStyle = '#54504a'), g.fillRect(w * 0.55, h * 0.36, w * 0.17, h * 0.64), (g.fillStyle = '#d6d5cf'); g.fillRect(0, 0, w, h * 0.09), g.fillRect(0, h * 0.3, w, 7); for (const x of [0, 0.24, 0.48, 0.73, 0.965]) g.fillRect(w * x, 0, w * 0.035, h); (g.fillStyle = '#b9b4aa'), g.fillRect(0, h * 0.8, w * 0.5, h * 0.2), g.fillRect(w * 0.75, h * 0.8, w * 0.25, h * 0.2);
};
const street = (g, w, h) => { ground(g, w, h, '#1f4a94'), (g.strokeStyle = '#e9ecf2'), (g.lineWidth = 3), g.strokeRect(4, 4, w - 8, h - 8), says(g, 'ΛΕΩΦΟΡΟΣ', w / 2, h * 0.32, w * 0.8, 'plain', h * 0.24, '#f2f4f8'), says(g, 'ΑΛΕΞΑΝΔΡΑΣ', w / 2, h * 0.66, w * 0.84, 'plain', h * 0.26, '#f2f4f8'); };
const ruin = {
  name: 'alexandras-trikoupi ruin', at: AT, seed: 14739, levels: 1, gf: 2.6, fh: 0, back: 0, first: 9, paint: PLASTER,
  ring: [[4.1, 31.3, 1], [10.8, 31.1, 1], [19, 44.8, 0], [8.6, 50.2, 0]],
  frames: { N: { wall: 0 }, E: { wall: 1 } },
  storeys: { 0: [[6.7, 'blind']], 1: [[15.97, 'blind']] },
  plain: [['N', 0, null, -1.2, 3.5, 0, PLASTER], ['E', 0, null, -1.2, 3.5, 0, PLASTER]],
  panes: [['N', 4, 6.4, 0, 2.6, 0.05, BIG, CAFE]],
  boxes: [['E', 15.05, 16.05, -1.2, 4.1, -0.5, 0.12, 0xd9d6cd], ['N', -0.1, 0.5, -1.2, 4.1, -0.5, 0.12, 0xd9d6cd], ['N', 0.5, 3.7, 3.5, 3.75, -0.3, 0.1, 0xd2d0c8], ['E', 6.6, 9, -1.2, 5.4, -0.6, 0.1, 0xb49a86], ['E', 9, 15, 3.5, 3.62, -0.2, 0.06, 0x7a4a34], ['N', 3.7, 6.7, 2.7, 3.4, 0, 0.3, 0x1c1c1e], ...[4, 6.4].map((u) => ['N', u, u + 0.08, -0.6, 2.6, 3.9, 3.98, 0x1c1c1e]),
    // the steel that was left for another storey
    ...[6.9, 7.3, 7.8, 8.2, 8.6].map((u) => ['E', u, u + 0.03, 5.4, 6.7, -0.25, -0.22, 0x5a3a2a])],
  cloths: [['N', 3.7, 6.75, 3.5, 4, 0.7, 0x1c1c1e, 0.05]],
  hedges: [['E', 0.8, 3.4, 0.7, 0.9]],
  boards: [['N', 0.5, 3.7, -0.3, 3.45, 0.05, 'shell'], ['E', 9.1, 15, -0.2, 3.1, 0.08, 'big'], ['E', 0.4, 6.5, 0.1, 2.3, 0.05, 'old'], ['E', 6.7, 8.9, 3.4, 5.1, 0.12, 'marks'], ['E', 15.12, 15.98, 2.9, 3.45, 0.14, 'street'], ['N', 3.75, 6.65, 2.72, 3.38, 0.32, 'bar', 0.4]],
  pictures: { shell: [270, 315, shell], big: [530, 296, spray('#d8b62c', ['#c3c7c8', '#aeb3b5', '#c5272c', '#e0c22e', '#c5272c'], '#17181a', 91, 4)], old: [400, 144, spray('#bda997', ['#c0ada2', '#b3a19a', '#b98a84', '#c7b6a6'], '#5a4e54', 53, 5)], marks: [140, 108, scribble('#9c8370', '#5d5668', 77, 2)], street: [150, 96, street], bar: plate(300, 68, '#1c1c1e', [['Caliente bar', 0.52, 'brush', 44, '#e9e6e0']]) },
  glows: [['N', 5.2, 2, 3, 2.2, 1.5, 0.9]],
};

/* South-east: the National Bank in the two lowest storeys of the corner, blue bands on the balconies above */
const SHELL = 0xddd0bd, BAND = 0x3c5180, MARBLE = 0xdedbd2, STEEL = 0xb4b6b8;
const mark = (g, x, y, r) => { (g.fillStyle = '#0f6f74'), g.fillRect(x - r, y - r, 2 * r, 2 * r), (g.fillStyle = '#d9c9a0'), g.beginPath(), g.ellipse(x, y, r * 0.72, r * 0.58, 0, 0, 7), g.fill(), (g.fillStyle = '#0f6f74'), g.beginPath(), g.ellipse(x, y, r * 0.58, r * 0.45, 0, 0, 7), g.fill(), (g.fillStyle = '#d9c9a0'), g.fillRect(x - r * 0.5, y - r * 0.02, r, r * 0.14); for (let k = -2; k < 3; k++) g.fillRect(x + r * (0.2 * k - 0.05), y - r * 0.18, r * 0.1, r * 0.2); };
const ethniki = (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#d3d5d7'), f.addColorStop(1, '#b5b8bb'), (g.fillStyle = f), g.fillRect(0, 0, w, h), mark(g, w * 0.17, h * 0.5, h * 0.4), says(g, 'ΕΘΝΙΚΗ ΤΡΑΠΕΖΑ', w * 0.54, h * 0.53, w * 0.56, 'plain', h * 0.44, '#1f5f66'), (g.fillStyle = '#d9a93a'), g.fillRect(w * 0.02, h * 0.47, w * 0.07, h * 0.07), g.fillRect(w * 0.86, h * 0.47, w * 0.12, h * 0.07); };
const national = (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#d3d5d7'), f.addColorStop(1, '#b5b8bb'), (g.fillStyle = f), g.fillRect(0, 0, w, h), mark(g, w * 0.5, h * 0.5, h * 0.42), says(g, 'ΕΘΝΙΚΗ ΤΡΑΠΕΖΑ', w * 0.31, h * 0.53, w * 0.3, 'plain', h * 0.52, '#1f5f66'), says(g, 'NATIONAL BANK', w * 0.69, h * 0.53, w * 0.3, 'plain', h * 0.52, '#1f5f66'); };
const teller = (g, w, h) => { ground(g, w, h, '#3a4446'), (g.fillStyle = '#1b5f5c'), g.fillRect(w * 0.47, h * 0.03, w * 0.48, h * 0.95), (g.fillStyle = 'rgba(190,225,215,.35)'), g.beginPath(), g.moveTo(w * 0.6, h * 0.03), g.lineTo(w * 0.78, h * 0.03), g.lineTo(w * 0.66, h * 0.98), g.lineTo(w * 0.5, h * 0.98), g.fill(), (g.fillStyle = '#0f7a80'), g.fillRect(w * 0.08, h * 0.03, w * 0.33, h * 0.95), (g.fillStyle = '#f0d02e'), g.fillRect(w * 0.18, h * 0.33, w * 0.13, h * 0.08), (g.fillStyle = '#8f979a'), g.fillRect(w * 0.13, h * 0.47, w * 0.23, h * 0.26), (g.fillStyle = '#1c2a30'), g.fillRect(w * 0.17, h * 0.5, w * 0.15, h * 0.1); };
const berry = (g, w, h) => { ground(g, w, h, '#e6e1d4'), (g.fillStyle = '#3a2620'); for (const [x, y] of [[0.5, 0.2], [0.46, 0.32], [0.54, 0.32], [0.5, 0.42]]) g.beginPath(), g.arc(w * x, h * y, h * 0.085, 0, 7), g.fill(); says(g, 'coffee berry', w * 0.5, h * 0.72, w * 0.5, 'slab', h * 0.28, '#3a2620'), g.fillRect(w * 0.06, h * 0.12, w * 0.16, h * 0.76), g.fillRect(w * 0.78, h * 0.12, w * 0.16, h * 0.76); };
const N0 = 6.2, NH = 3.1;
const eN = [['N', 0.2, 5.4, 1.2], ['N', 8.8, 22.6, 1.3]], eW = [['W', 12.4, 20.6, 1.2], ['W', 23, 32, 1.2]], round = [['N', 26.6], ['N'], ['C'], ['W', 9.2]];
const hood = (f, a, z, y) => [f, a - 0.1, z + 0.1, y, y + 0.3, 0, 0.45, 0x9a9c9e];
const bank = {
  name: 'alexandras-trikoupi ethniki', at: AT, seed: 29454, levels: 6, gf: N0, fh: NH, back: 0, first: 9, paint: SHELL,
  ring: [[29.1, 30.7, 1], [31.3, 28, 1], [66.7, 36.6, 1], [67, 43.6, 1], [45.3, 58.8, 1]],
  frames: { C: { wall: 0 }, N: { wall: 1 }, W: { wall: 4 }, ...sides(1, eN), ...sides(4, eW), J: { wall: 1, from: [26.6, 0], to: [26.6, 1.36] }, K: { wall: 4, from: [9.2, 1.36], to: [9.2, 0] } },
  storeys: { 0: [[3.48, 'blind']], 1: [[36.43, 'blind']], 4: [[32.43, 'blind']] },
  plain: [['N', 0, 18.4, -1.5, N0, 0, 0xcfc7b8], ['N', 18.4, null, -1.5, N0, 0, MARBLE], ['C', 0, null, -1.5, N0, 0, 0xcfd0ce], ['W', 0, null, -1.5, N0, 0, 0xddd3c0]],
  panes: [['N', 0.4, 5, 0, 3, 0.05, BIG, CAFE, 2], ['N', 6.2, 17.8, 0, 3, 0.05, BIG, CAFE, 4], ['W', 26, 28, 0, 2.8, 0.05, DOOR],
    ...storeys(5, N0, NH, (y, k) => [['N', 0.4, 5.2, y, y + NH, 0.03, BALCONY, 0, 1, k + 1], ['N', 9, 22.4, y, y + NH, 0.03, BALCONY + (k % 2), 0, 4, k + 1], ['N', 26.8, 36, y, y + NH, 0.03, BALCONY, 0, 3, k + 1], ['W', 0.6, 8.8, y, y + NH, 0.03, BALCONY + (k % 2), 0, 2, k + 1], ['W', 12.6, 20.4, y, y + NH, 0.03, BALCONY, 0, 2, k + 1], ['W', 23.2, 31.8, y, y + NH, 0.03, BALCONY, 0, 3, k + 1]])],
  boxes: [
    ...storeys(5, N0, NH, (y, k) => [...slabs([...eN, ...eW], y, 0xdfd8ca), ...[...eN, ...eW].map(([f, a, z, out]) => [f, a, z, y + 0.42, y + 0.8, out - 0.06, out - 0.02, BAND]), ...[...eN, ...eW].map(([f, a, z, out]) => [f, a, z, y + 1.02, y + 1.07, out - 0.08, out, 0xdcdad4]), cooler('N', k % 2 ? 10 : 27, y + 2.2), cooler('W', k % 2 ? 5 : 14, y + 2.2), ['N', 5.6, 8.6, y + 0.85, y + 2.55, 0, 0.03, 0xe4dfd4], ['N', 22.9, 26.4, y + 0.85, y + 2.55, 0, 0.03, 0xe4dfd4]]),
    // the sign of the bank goes round the corner
    ['N', 23.2, 36.8, 2.75, 3.5, 0, 0.35, STEEL], ['C', -0.15, 3.63, 2.75, 3.5, 0, 0.35, STEEL], ['W', -0.15, 6.4, 2.75, 3.5, 0, 0.35, STEEL], hood('N', 23.6, 26.4, 5.05), hood('N', 27.7, 31, 5.05), hood('N', 32.3, 35, 5.05), hood('C', 0.55, 2.95, 5.2), hood('W', 1.2, 4.2, 5.1),
    ['W', 9.3, 21.2, 5.55, 5.85, 0, 0.5, 0x9a9c9e], ...[9.3, 12.2, 15.1, 18, 20.95].map((u) => ['W', u, u + 0.25, 3.3, 5.55, 0, 0.16, 0x8f9193]), ['W', 9.3, 21.2, 3.15, 3.35, 0, 0.2, 0x8f9193], ['N', 19.4, 22.4, 0, 5.4, 0, 0.05, 0xe7e4dc], ['N', 5.8, 18.2, 3.15, 5, 0, 0.2, 0xe6e1d4], ['N', 0.2, 5.4, 3.2, 5, 0, 0.2, 0x26272a], ['N', 18.2, 18.6, -1.5, N0, 0, 0.15, 0xbdb6a8],
    ['N', 0, 36.43, 21.6, 21.85, 0, 0.5, 0xe4dfd4], ['W', 0, 32.43, 21.6, 21.85, 0, 0.5, 0xe4dfd4], ['C', -0.2, 3.7, 21.6, 21.85, 0, 0.5, 0xe4dfd4], ['N', 3, 34, 21.85, 24.4, -9, -2.5, SHELL],
  ],
  cloths: [['N', 5.9, 18.1, 3.2, 3.4, 0.7, 0x202123, 0.2], ['N', 0.3, 5.3, 3.2, 3, 0.6, 0x202123, 0.2]], sun: true,
  rails: [...storeys(5, N0, NH, (y) => [['J', 0, null, y + 0.14, 0.93, 0, 'bars', 0xdcdad4], ['K', 0, null, y + 0.14, 0.93, 0, 'bars', 0xdcdad4], ...[...eN, ...eW].flatMap(([f, a]) => ['l', 'r'].map((s) => [`${f}${a}${s}`, 0, null, y + 0.14, 0.93, 0, 'bars', 0xdcdad4]))]), ['C', 0.2, 2.6, 0, 0.95, 1.4, 'bars', 0x8f9294]],
  hedges: [['N', 6, 17.6, 4.2, 0.9], ['N', 21, 35.4, 3, 1]],
  sweeps: storeys(5, N0, NH, (y) => [...ribbon(round, y, 1.4, 0xdfd8ca, BAND, 0.42, 0.8), { path: round, col: 0xdcdad4, profile: [[1.3, y + 1.02], [1.38, y + 1.02], [1.38, y + 1.07], [1.3, y + 1.07]] }]),
  boards: [
    ['C', -0.13, 3.61, 2.77, 3.48, 0.37, 'ethniki', 0.35], ['W', 0.9, 6.35, 2.77, 3.48, 0.37, 'ethniki', 0.35], ['N', 23.3, 36.7, 2.77, 3.48, 0.37, 'national', 0.35], ['C', 0.55, 2.95, -0.9, 2.72, 0.05, 'shutter'], ['C', 0.55, 2.95, 3.6, 5.2, 0.05, 'shutter'], ['W', 1.2, 4.2, -0.5, 2.72, 0.05, 'teller', 0.5], ['W', 1.2, 4.2, 3.6, 5.1, 0.05, 'shutter'],
    ...[[23.6, 26.4], [27.7, 31], [32.3, 35]].flatMap(([a, z]) => [['N', a, z, 0.2, 2.72, 0.05, 'shutter'], ['N', a, z, 3.6, 5.05, 0.05, 'shutter']]), ...[9.55, 12.45, 15.35, 18.25].map((u) => ['W', u, u + 2.65, 3.35, 5.55, 0.05, 'shutter']), ['N', 5.85, 18.15, 3.2, 4.95, 0.22, 'berry', 0.3],
    ...[[5.2, 1.4], [6.1, 0.6], [7.3, 4.7], [7.3, 3.9], [7.6, 2], [8.7, 1], [9.9, 2.1], [11.2, 0.9], [12.6, 1.8], [14, 0.9], [15.6, 1.9], [17.3, 1], [19, 1.9], [20.8, 1]].map(([u, y]) => ['W', u, u + 0.5, y, y + 0.62, 0.04, 'hole']), ...storeys(5, N0, NH, (y, k) => [['N', 6.3, 7.9, y + 0.9, y + 2.5, 0.05, k % 2 ? 'win' : 'half'], ['N', 23.9, 25.5, y + 0.9, y + 2.5, 0.05, k % 2 ? 'half' : 'win'], ['W', 10.1, 11.6, y + 0.9, y + 2.5, 0.05, 'half'], ['W', 21, 22.6, y + 0.9, y + 2.5, 0.05, 'win']])],
  pictures: { ethniki: [430, 60, ethniki], national: [700, 37, national], shutter: [130, 110, rolling('#6d6b69', 'rgba(30,30,32,.45)')], teller: [280, 254, teller], berry: [560, 80, berry], hole: [40, 50, (g, w, h) => { ground(g, w, h, '#ebe6da'), (g.fillStyle = '#4d5052'), g.fillRect(8, 8, w - 16, h - 16); }], win: [84, 84, sash('#efece4', '#cfcbc0', 0.15)], half: [84, 84, sash('#efece4', '#cfcbc0', 0.6)] },
  glows: [['W', 2.7, 1.3, 2.8, 1.2, 2, 2], ['N', 12, 1.8, 3.4, 2.6, 1.9, 1.1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '21_20': { 18031: annaliz, 18042: vet, 22865: encreme, 14739: ruin }, '21_21': { 31752: curved }, '22_20': { 29454: bank } };
