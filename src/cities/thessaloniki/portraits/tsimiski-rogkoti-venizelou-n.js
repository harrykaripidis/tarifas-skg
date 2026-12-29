// Τσιμισκή between the arcade at Βενιζέλου and the corner of Ίωνος Δραγούμη, north side, measured on mapillary 1074689711762893 and 1741313253679432 (August 2026); open on 163896025737940 and 1232857940463434 (June 2018).
import { BIG, OFFICE, entrance, ground, says } from './draw.js';

const AT = [-129, -282], up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();
// ---- the offices with rows of windows. The wall between the two houses stands further west than on the map: the hotel is the wider one
const BUTTER = 0xe6d6b4, G1 = 7, F1 = 3.2;
const wood = entrance('S', 2, 4.1, 3, { wood: 0x5a3a26, glass: 0.4, light: 0.5, jamb: 0xe4e1d8 });
const rows = {
  name: 'tsimiski-rogkoti-venizelou-n rows', at: AT, seed: 27729, levels: 8, gf: G1, fh: F1, back: 0, first: 9, paint: BUTTER,
  ring: [[-12.5, -9.5, 0], [1.3, -28.7, 1], [14.3, -16.1, 0], [-0.95, -1.29, 1]], frames: { S: { wall: 3 } }, storeys: { 3: [[14.17, 'blind']] },
  plain: [['S', 0, 8.4, -0.8, G1, 0, 0xdedbd2], ['S', 8.4, null, -0.8, G1, 0, 0x35312e]],
  panes: [...wood.panes, ['S', 0.6, 8.2, 4.4, 6.2, 0.05, BIG, OFFICE, 6, 1], ['S', 9.3, 13.8, 0.1, 3.4, 0.05, BIG, OFFICE, 4], ['S', 9.3, 13.8, 3.7, 6.4, 0.05, BIG, OFFICE, 4, 1], ...up(7, (k) => [['S', 0.4, 13.8, G1 + F1 * k + 1, G1 + F1 * k + 2.65, 0.05, BIG, OFFICE, 11, k + 1]])],
  boxes: [...wood.boxes, ['S', 5, 8.3, 0, 2.6, 0, 0.12, 0xe9ecea], ['S', 5, 8.3, 2.6, 2.8, 0, 0.16, 0x3f8f8c], ['S', 8.4, 9.2, -0.8, G1, 0, 0.4, 0x1b1a1a], ['S', 0, 14.17, G1 - 0.25, G1 + 0.15, 0, 0.35, 0xd8c7a3], ...up(6, (k) => [['S', 0, 14.17, G1 + F1 * (k + 1) - 0.1, G1 + F1 * (k + 1) + 0.12, 0, 0.14, 0xd8c7a3]]), ['S', 0, 14.17, G1 + 7 * F1 - 0.1, G1 + 7 * F1 + 0.5, 0, 0.35, 0xd8c7a3], ['S', 9.3, 9.6, G1, G1 + 7 * F1, 0, 0.12, BUTTER]],
  pictures: {}, glows: [['S', 11.5, 1.6, 3.4, 2, 2, 1.8]],
};
// ---- the hotel over the long canopy, with its loggia of arches
const CREAM = 0xe2dccd, STONE = 0xcfc7b6, G2 = 7, F2 = 3.85, H = (k) => G2 + F2 * k, BLACK = 0x191919, E = 11.1, W = 15.08 / E;
// measured on a front of 11.1 m; it is as wide as the wall between its neighbours
const wide = (l) => l.map(([f, a, z, ...more]) => [f, a * W, z * W, ...more]);
const hotel = entrance('S', 1.2, 3.25, 2.55, { wood: 0x6b4128, leaves: 1, glass: 0.35, light: 0, jamb: null, bars: false });
const bays = [[0.5, 3, 2], [3.6, 7.6, 4], [8.2, 10.7, 2]];
const colors = {
  name: 'tsimiski-rogkoti-venizelou-n colors', at: AT, seed: 27728, levels: 5, gf: G2, fh: F2, back: 0, first: 9, paint: CREAM, worn: 0.15,
  ring: [[11.3, 7.5, 1], [-0.95, -1.29, 0], [14.3, -16.1, 1], [22.9, -8, 0]], frames: { S: { wall: 0 } }, storeys: { 0: [[15.08, 'blind']] },
  plain: [['S', 0, null, -0.8, G2, 0, CREAM]],
  panes: wide([
    ...hotel.panes, ['S', 3.95, 5.55, 0.2, 3.1, 0.05, BIG, 0, 1], ['S', 7.95, 9.85, 0.2, 3.1, 0.05, BIG, 0, 2],
    ...up(3, (k) => bays.map(([a, z, n]) => ['S', a, z, H(k) + 0.3, H(k) + 2.9, 0.05, BIG, OFFICE, n, k + 1])), ['S', 0.4, 10.7, H(3) + 0.2, H(3) + 2.9, 0.05, BIG, OFFICE, 7, 4],
  ]),
  boxes: wide([
    ...hotel.boxes, ['S', 0, 1.1, -0.8, 4, 0, 0.3, STONE], ['S', 3.3, 3.8, -0.8, 4, 0, 0.3, STONE], ['S', 10.6, E, -0.8, 4, 0, 0.3, STONE], ['S', 7.1, 7.85, -0.8, 3.7, 0, 0.25, BLACK], ['S', 9.95, 10.6, -0.8, 3.7, 0, 0.25, BLACK], ['S', 3.8, 10.6, 3.15, 3.7, 0, 0.25, BLACK],
    ['S', 0, E, 4, 4.25, 0, 1.5, 0xe7e4dc], ['S', 0, E, G2 - 0.3, G2 + 0.1, 0, 0.3, CREAM], ['S', 0, E, H(2) - 0.2, H(2) + 0.05, 0, 1, CREAM], ['S', 0, E, H(3) - 0.25, H(3) + 0.05, 0, 1.2, CREAM], ...[0.2, 3.3, 7.9, 10.9].map((u) => ['S', u - 0.2, u + 0.2, G2, H(3) - 0.2, 0, 0.25, STONE]),
    ['S', 0, E, H(4) - 0.15, H(4) + 0.2, 0, 0.8, STONE], ['S', 0, E, H(4) + 0.2, H(4) + 0.9, 0, 0.2, CREAM],
  ]),
  rails: wide([['S', 0, E, H(2) + 0.05, 0.95, 0.97, 'ornate', 0x39434a], ['S', 0, E, H(3) + 0.05, 0.95, 1.17, 'ornate', 0x39434a], ...bays.flatMap(([a, z]) => [0, 1].map((k) => ['S', a, z, H(k) + 0.3, 0.8, 0.3, 'ornate', 0x39434a]))]),
  boards: wide([
    ['S', 1.15, 3.28, 2.9, 3.75, 0.2, 'colors', 0.6], ['S', 1.15, 3.28, 2.55, 2.9, 0.2, 'urban', 0.4], ['S', 5.6, 7.05, 0.2, 3.1, 0.06, 'covered', 0], ['S', 4.1, 5.4, 1.9, 2.5, 0.08, 'let', 0], ['S', 8.2, 9.3, 2, 2.5, 0.08, 'let', 0],
    ...[[0.4, 3.1], [3.6, 7.6], [8.1, 10.8]].map(([a, z]) => ['S', a, z, 4.3, 6.6, 0.06, 'arch', 0]), ['S', 0.4, 10.7, H(3) + 1.75, H(3) + 3.2, 0.09, 'loggia', 0],
  ]),
  pictures: {
    colors: [230, 90, (g, w, h) => { ground(g, w, h, '#1a1d1f'), says(g, 'COLORS', w / 2, 50, w * 0.9, 'plain', 54, '#eceeed', 400); }],
    urban: [230, 38, (g, w, h) => { ground(g, w, h, '#3f9692'), says(g, 'URBAN HOTEL', w / 2, 20, w * 0.86, 'plain', 27, '#e3efec', 400); }],
    covered: [70, 140, (g, w, h) => { ground(g, w, h, '#cdd0cb'), (g.fillStyle = '#93a299'), g.fillRect(6, 10, 24, 120), g.fillRect(42, 10, 24, 48), g.fillRect(42, 74, 24, 56); }],
    let: [120, 50, (g, w, h) => { ground(g, w, h, '#efede6'), says(g, 'ΕΝΟΙΚΙΑΖΕΤΑΙ', w / 2, 18, w * 0.92, 'plain', 17, '#2a4aa0'), (g.fillStyle = '#777'), g.fillRect(20, 34, 80, 4); }],
    arch: [200, 120, (g, w, h) => {
      ground(g, w, h, '#ddd6c6'), (g.fillStyle = '#c8bfac'), g.beginPath(), g.ellipse(w / 2, h, w * 0.5, h * 0.98, 0, Math.PI, 0), g.fill(), (g.fillStyle = '#3c4247'), g.beginPath(), g.ellipse(w / 2, h, w * 0.45, h * 0.9, 0, Math.PI, 0), g.fill();
      (g.strokeStyle = '#d5cfc0'), (g.lineWidth = 4); for (const x of [0.28, 0.5, 0.72]) g.beginPath(), g.moveTo(w * x, h), g.lineTo(w * x, h * (x === 0.5 ? 0.1 : 0.22)), g.stroke(); (g.strokeStyle = '#1c1f22'), (g.lineWidth = 2); for (let k = 1; k < 6; k++) g.beginPath(), g.ellipse(w / 2, h, w * 0.075 * k, h * 0.09 * k, 0, Math.PI, 0), g.stroke();
    }],
    loggia: [420, 60, (g, w, h) => { ground(g, w, h, '#e2dccd'); for (let k = 0; k < 7; k++) { const x = (k + 0.5) * (w / 7); (g.fillStyle = '#b9ae98'), g.beginPath(), g.ellipse(x, h, 27, 48, 0, Math.PI, 0), g.fill(), (g.fillStyle = '#4b5258'), g.beginPath(), g.ellipse(x, h, 22, 40, 0, Math.PI, 0), g.fill(); } }],
  },
  glows: [['S', 3, 1.4, 2.6, 2.3, 2, 1.6]],
};
export const PORTRAITS = { '20_25': { 27729: rows, 27728: colors } };
