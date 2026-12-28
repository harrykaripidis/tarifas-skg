// Ιπποκράτους with Λασκάρεως: the neoclassical corner house and the pink nursery school beside it, which the map has as one house. Mapillary 677444193604014, 710275597048333, 358995309380123 (November 2021), 283043517343607, 3057101677888258, 242687454709630 and 659974931810821 (April 2022).
// The places of the cameras on Ιπποκράτους are some metres out, so widths there are fitted to the length the map gives.
import { ground, says } from './draw.js';

const AT = [854, -1305];
const CREAM = 0xf5ecda, WHITE = 0xf4f1ea, SOCLE = 0xc6c3bd, PINK = 0xf6d3d6, GREY = 0xbfc1c8, SAGE = 0x9dbcac, GREEN = 0x2fa47c, IRON = 0x24221f;
const R = 2.9;

function sash(g, w, h) {
  ground(g, w, h, '#b9bfb5'); (g.fillStyle = '#8d948b'), g.fillRect(0, 0, 5, h), g.fillRect(0, 0, w, 5);
  const glass = (x, y, a, b) => { const f = g.createLinearGradient(x, y, x + a, y + b); f.addColorStop(0, '#5d6d74'), f.addColorStop(1, '#2b3236'), (g.fillStyle = f), g.fillRect(x, y, a, b); };
  for (let k = 0; k < 3; k++) glass(w * (0.1 + 0.28 * k), h * 0.05, w * 0.23, h * 0.1), glass(w * (0.1 + 0.28 * k), h * 0.18, w * 0.23, h * 0.13);
  for (const x of [0.1, 0.53]) glass(w * x, h * 0.36, w * 0.36, h * 0.45), glass(w * x, h * 0.84, w * 0.36, h * 0.12), (g.fillStyle = 'rgba(226,224,214,.35)'), g.fillRect(w * (x + 0.03), h * 0.38, w * 0.2, h * 0.42);
}
function shutters(g, w, h) {
  ground(g, w, h, '#125a41');
  for (const x of [0.04, 0.52]) for (const [y, b] of [[0.03, 0.28], [0.35, 0.28], [0.67, 0.29]]) { (g.fillStyle = '#0b3b2a'), g.fillRect(w * (x + 0.07), h * y, w * 0.31, h * b); (g.fillStyle = '#1a6f51'); for (let k = 0; k < 9; k++) g.fillRect(w * (x + 0.07), h * (y + (b * k) / 9), w * 0.31, 3); }
  (g.fillStyle = '#0e3e2d'), g.fillRect(w * 0.49, 0, 3, h);
}
function grating(g, w, h) { ground(g, w, h, '#23262a'); (g.strokeStyle = '#77756e'), (g.lineWidth = 3); g.beginPath(); for (let k = 1; k < 7; k++) g.moveTo((w * k) / 7, 0), g.lineTo((w * k) / 7, h); for (const y of [0.25, 0.75]) g.moveTo(0, h * y), g.lineTo(w, h * y); g.stroke(); }
/** Double door under a round light, in a stone arch. wide and high in metres; foot: how high the socle goes. */
const portal = (wide, high, wall, socle, foot, stone, leaf, dark) => (g, w, h) => {
  const m = w / wide, Y = (y) => h - y * m, mid = w / 2; ground(g, w, h, wall), (g.fillStyle = socle), g.fillRect(0, Y(foot), w, h);
  const arch = (r, low, col) => { (g.fillStyle = col), g.beginPath(), g.moveTo(mid - r, Y(low)), g.lineTo(mid - r, Y(high - wide / 2)), g.arc(mid, Y(high - wide / 2), r, Math.PI, 0), g.lineTo(mid + r, Y(low)), g.fill(); };
  arch(mid - 1, 0, '#8f8a80'), arch(mid - 5, 0, stone), arch(m * wide * 0.36, 0, '#7d7a72'), arch(m * wide * 0.33, 0.35, dark);
  const top = high - wide / 2, a = m * wide * 0.33;
  (g.fillStyle = stone), g.fillRect(mid - a, Y(top), a * 2, m * 0.3); (g.strokeStyle = leaf), (g.lineWidth = 5); for (const t of [0.33, 0.67]) g.beginPath(), g.moveTo(mid, Y(top)), g.lineTo(mid - Math.cos(t * Math.PI) * a, Y(top) - Math.sin(t * Math.PI) * a), g.stroke();
  (g.fillStyle = leaf), g.fillRect(mid - a, Y(top - 0.3), a * 2, m * (top - 0.65)); (g.fillStyle = dark), g.fillRect(mid - 1.5, Y(top - 0.3), 3, m * (top - 0.65));
  for (const s of [-1, 1]) {
    const x = mid + (s * a) / 2; (g.strokeStyle = dark), (g.lineWidth = 2); for (const r of [0.34, 0.2]) g.beginPath(), g.arc(x, Y(top - 0.75), a * r, 0, 7), g.stroke();
    g.strokeRect(x - a * 0.33, Y(top - 1.2), a * 0.66, m * (top - 2.7)), g.strokeRect(x - a * 0.33, Y(1.3), a * 0.66, m * 0.75), (g.fillStyle = '#b79a4a'), g.fillRect(mid + s * 8 - 3, Y(1.5), 6, 6);
  }
};
function school(g, w, h) {
  ground(g, w, h, '#cfe5ea'); (g.fillStyle = '#c23a3a'), g.fillRect(0, h * 0.84, w, h * 0.16), (g.fillStyle = '#4c7fa6'), g.fillRect(w * 0.47, h * 0.45, w * 0.06, h * 0.28);
  ['#d9493f', '#e6a52e', '#4f9a56', '#3a7fb5', '#c65a93'].forEach((c, k) => { (g.fillStyle = c), g.beginPath(), g.arc(w * (0.5 + 0.17 * Math.cos(Math.PI * (1 + k / 4))), h * (0.5 + 0.17 * Math.sin(Math.PI * (1 + k / 4))), w * 0.05, 0, 7), g.fill(); });
  says(g, 'ΝΗΠΙΑΓΩΓΕΙΟ', w / 2, h * 0.14, w * 0.9, 'plain', h * 0.12, '#5b6f86');
}
const weme = (g, w, h) => { ground(g, w, h, '#eef3f1'), says(g, 'WeMe', w / 2, h * 0.4, w * 0.8, 'plain', h * 0.36, '#2f9aa0'), says(g, 'kindergarten', w / 2, h * 0.74, w * 0.8, 'plain', h * 0.17, '#5aa9ad'); };
const street = (g, w, h) => { ground(g, w, h, '#2f6fa8'); (g.fillStyle = '#dfe9f0'); for (const [y, a] of [[0.2, 0.4], [0.45, 0.7], [0.7, 0.6]]) g.fillRect(w * (0.5 - a / 2), h * y, w * a, h * 0.11); };
function scrawl(g, w, h) { ground(g, w, h, '#a19d95'); (g.strokeStyle = '#4a4648'), (g.lineWidth = 4), g.beginPath(); for (let k = 0; k < 5; k++) g.moveTo(w * (0.1 + 0.17 * k), h * 0.8), g.lineTo(w * (0.16 + 0.17 * k), h * 0.2), g.lineTo(w * (0.22 + 0.17 * k), h * 0.7); g.stroke(); }

const turns = [-72, -46, -20];
const facet = (deg) => { const a = (deg * Math.PI) / 180, u = R * Math.sin(a), o = R * Math.cos(a) - R, c = Math.cos(a) / 2, s = -Math.sin(a) / 2; return { wall: 5, from: [u - c, o - s], to: [u + c, o + s] }; };
const round = (r, y0, y1, col, a = -90, z = 0) => ['L', R, -R, r, y0, y1, col, a, z];
const window2 = (f, u, y, name = 'sash', w = 1) => [f, u - w / 2, u + w / 2, y, y + 2.3, 0.05, name];
const cellar = (f, u) => [f, u - 0.5, u + 0.5, 0.4, 1.8, 0.05, 'grating'];
/** White fields under a window of the corner house, and its sills. */
const fields = (f, u, low = true, high = true) => [...(low ? [[f, u - 0.6, u + 0.6, 2.5, 3.2, 0, 0.06, WHITE], [f, u - 0.65, u + 0.65, 3.25, 3.38, 0, 0.14, WHITE]] : []), ...(high ? [[f, u - 0.6, u + 0.6, 6.1, 6.8, 0, 0.06, WHITE], [f, u - 0.6, u + 0.6, 7.05, 7.7, 0, 0.06, WHITE], [f, u - 0.65, u + 0.65, 7.82, 7.95, 0, 0.14, WHITE]] : [])];
const pillar = (f, u, y = 2.35) => [[f, u - 0.32, u + 0.32, y, 10.4, 0, 0.16, WHITE], [f, u - 0.42, u + 0.42, 10.4, 10.85, 0, 0.26, WHITE]];
const balcony = (f, a, z, col) => [[f, a, z, 7.08, 7.3, 0, 1.05, col], [f, a + 0.35, a + 0.65, 6.5, 7.08, 0, 0.7, col], [f, z - 0.65, z - 0.35, 6.5, 7.08, 0, 0.7, col]];
const ends = (wall, u, shift = 0) => ({ wall, from: [u - shift, 0], to: [u - shift, 1] });
const joints = (f, a, z) => [0.5, 1, 1.5].map((y) => [f, a, z, y, y + 0.03, 0, 0.015, 0x89847b]);

const house = {
  name: 'ippokratous-h3 corner', at: AT, seed: 26687, levels: 2, gf: 6.9, fh: 5.1, back: 0, first: 9, paint: CREAM, slab: [0.2, WHITE], worn: 0.15,
  // the round corner stands before the short wall between the two fronts
  ring: [[-23.4, 1.8, 2], [-21, 0.4, 2], [-24.4, -5.2, 2], [-16.1, -10.2, 2], [-18.1, -13.9, 2], [-10.7, -17.7, 1], [-1.56, -2.1, 1], [-2.54, 1.96, 1], [-17.9, 11.8, 0]],
  frames: {
    L: { wall: 5, from: [-R, 0], to: [18.05, 0] }, I: { wall: 7 }, K: { wall: 6 }, T0: facet(turns[0]), T1: facet(turns[1]), T2: facet(turns[2]),
    La: ends(5, 6.2, R), Lz: ends(5, 10.6, R), Ia: ends(7, 5.5), Iz: ends(7, 8.2), Ja: ends(7, 13.8), Jz: ends(7, 18.1),
    B0: { wall: 0 }, B1: { wall: 1 }, B2: { wall: 2 }, B3: { wall: 3 }, B4: { wall: 4 },
  },
  storeys: { 0: [[2.78, 'blind']], 1: [[6.55, 'blind']], 2: [[9.69, 'blind']], 3: [[4.21, 'blind']], 4: [[8.32, 'blind']], 5: [[18.08, 'blind']], 6: [[4.18, 'blind']], 7: [[11.3, 'blind', { tint: PINK }], [18.24, 'blind']] },
  plain: [
    ...['B0', 'B1', 'B2', 'B3', 'B4', 'K'].map((f) => [f, 0, null, -0.8, 6.9, 0, CREAM]),
    ['L', R, null, -0.8, 2.1, 0, SOCLE], ['L', R, null, 2.1, 6.9, 0, CREAM], ['I', 0, 11.3, -0.8, 2, 0, GREY], ['I', 0, 11.3, 2, 6.9, 0, PINK], ['I', 11.3, null, -0.8, 2.1, 0, SOCLE], ['I', 11.3, null, 2.1, 6.9, 0, CREAM],
  ],
  rounds: [
    round(2.9, -0.8, 2.1, SOCLE), round(2.89, 2.1, 11.4, CREAM), round(3.05, 2.1, 2.35, WHITE), round(2.98, 10.85, 11.3, WHITE),
    round(3.3, 11.3, 11.55, SAGE), round(3.65, 11.55, 12.1, SAGE), round(3.72, 12.1, 12.2, WHITE), round(2.95, 12.2, 13.3, WHITE), round(3.05, 13.3, 13.42, WHITE),
    ...[-85, -59, -33, -7].map((a) => round(3.03, 2.35, 10.85, WHITE, a - 4, a + 4)),
  ],
  boxes: [
    ['L', R, 20.9, 2.1, 2.35, 0, 0.14, WHITE], ['I', 11.3, 18.2, 2.1, 2.35, 0, 0.14, WHITE], ['I', 0, 11.3, 2, 2.16, 0, 0.08, WHITE],
    ['L', R, 11.6, 10.85, 11.3, 0, 0.1, WHITE], ['I', 13.5, 18.2, 10.85, 11.3, 0, 0.1, WHITE],
    ['L', R, 20.95, 11.3, 11.55, 0, 0.4, SAGE], ['L', R, 20.95, 11.55, 12.1, 0, 0.75, SAGE], ['L', R, 20.95, 12.1, 12.2, 0, 0.82, WHITE], ['L', R, 20.95, 12.2, 13.1, -0.25, 0.05, WHITE],
    ['I', 11.3, 18.24, 11.3, 11.55, 0, 0.4, SAGE], ['I', 11.3, 18.24, 11.55, 12.1, 0, 0.75, SAGE], ['I', 11.3, 18.24, 12.1, 12.2, 0, 0.82, WHITE], ['I', 11.3, 18.24, 12.2, 13.1, -0.25, 0.05, WHITE],
    ['I', 0, 11.28, 11.2, 11.5, 0, 0.4, GREEN], ['I', 0, 11.28, 11.5, 12.05, 0, 0.75, GREEN], ['I', 0, 11.28, 12.05, 12.15, 0, 0.8, WHITE], ['I', 0, 11.28, 12.15, 12.85, -0.25, 0.03, WHITE],
    ['I', 0, 11.25, 6.95, 7.07, 0, 0.08, GREEN], ['I', 11.22, 11.34, 2.4, 11.2, 0, 0.1, 0xb9ab92],
    ...[3.8, 11.3].flatMap((u) => pillar('L', u)), ...[6.1, 8.55].flatMap((u) => pillar('L', u, 7.3)), ...[14, 16.1, 18].flatMap((u) => pillar('I', u)),
    ...joints('L', R, 6.7), ...joints('L', 9.1, 20.9), ...joints('I', 13.5, 18.2),
    ...fields('L', 4.95), ...fields('L', 10, true, false), ...fields('L', 15.2), ...fields('L', 19.3), ...fields('I', 15.05, true, false), ...fields('I', 17.05, true, false), ...fields('I', 12.45, false, true),
    ...[0, 1, 2].flatMap((k) => fields('T' + k, 0.5).map(([f, a, z, ...rest]) => [f, a + 0.18, z - 0.18, ...rest])),
    ...balcony('L', 6.2, 10.6, WHITE), ...balcony('I', 13.8, 18.1, 0xd8d0c0), ...balcony('I', 5.5, 8.2, WHITE),
    ...[3.4, 6.7, 9.8].map((u) => ['I', u - 0.72, u + 0.72, 3.05, 5.95, 0, 0.035, WHITE]), ...[1.5, 3.8, 6.85, 10].map((u) => ['I', u - 0.68, u + 0.68, 7.75, 10.5, 0, 0.035, WHITE]),
    ['L', 1.2, 5.2, 14.7, 14.82, -4.2, -0.6, 0x9b7b58], ...[1.2, 5.1].flatMap((u) => [[ 'L', u, u + 0.1, 12, 14.7, -0.7, -0.6, 0x7dc2a4], ['L', u, u + 0.1, 12, 14.7, -4.2, -4.1, 0x7dc2a4]]), ['L', 1.2, 5.2, 14.58, 14.7, -0.6, -0.52, 0x7dc2a4],
  ],
  rails: [
    ['L', 6.2, 10.6, 7.3, 1, 1, 'ornate', IRON], ['La', 0, 1, 7.3, 1, 0, 'ornate', IRON], ['Lz', 0, 1, 7.3, 1, 0, 'ornate', IRON],
    ['I', 5.5, 8.2, 7.3, 1, 1, 'ornate', IRON], ['Ia', 0, 1, 7.3, 1, 0, 'ornate', IRON], ['Iz', 0, 1, 7.3, 1, 0, 'ornate', IRON],
    ['I', 13.8, 18.1, 7.3, 1, 1, 'ornate', IRON], ['Ja', 0, 1, 7.3, 1, 0, 'ornate', IRON], ['Jz', 0, 1, 7.3, 1, 0, 'ornate', IRON],
  ],
  boards: [
    ['L', 6.75, 9.05, 0, 6, 0.09, 'portal'], ['I', 11.35, 13.5, 0, 5.8, 0.09, 'portal'], ['I', 0.3, 1.95, 0, 4.3, 0.09, 'green'],
    window2('L', 4.95, 3.4), window2('L', 10, 3.4), window2('L', 15.2, 3.4), window2('L', 19.3, 3.4), window2('L', 4.95, 8), window2('L', 7.35, 7.9), window2('L', 9.75, 7.9), window2('L', 15.2, 8), window2('L', 19.3, 8),
    window2('I', 15.05, 3.4), window2('I', 17.05, 3.4), window2('I', 12.45, 8), window2('I', 15.05, 7.9), window2('I', 17.05, 7.9),
    ...[0, 1, 2].flatMap((k) => [window2('T' + k, 0.5, 3.4, 'sash', 0.78), window2('T' + k, 0.5, 8, 'sash', 0.78), ['T' + k, 0.1, 0.9, 0.5, 1.7, 0.05, 'grating']]),
    ...[3.4, 6.7, 9.8].map((u) => window2('I', u, 3.35, 'shutters', 1.05)), ...[1.5, 3.8].map((u) => window2('I', u, 7.95, 'shutters')), window2('I', 6.85, 7.95), window2('I', 10, 7.95),
    ...[5, 15.8, 19.8].map((u) => cellar('L', u)), ...[3.4, 9.8, 15.05, 17.05].map((u) => cellar('I', u)), ['L', 9.6, 10.6, 0, 1.95, 0.05, 'grating'],
    ['I', 4.4, 5.6, 2.8, 4, 0.05, 'school'], ['I', 13.72, 14.4, 2.45, 3.2, 0.2, 'weme'], ['L', 2.95, 3.4, 4.1, 4.4, 0.05, 'street'], ['L', 2.95, 4.3, 0.5, 1.3, 0.04, 'scrawl'],
  ],
  pictures: {
    sash: [100, 230, sash], shutters: [100, 230, shutters], grating: [90, 120, grating], school: [140, 140, school], weme: [90, 100, weme], street: [60, 40, street], scrawl: [130, 77, scrawl],
    portal: [230, 600, portal(2.3, 6, '#d2c6b0', '#a19d95', 2.1, '#c9c2b4', '#93a59c', '#5d6d68')], green: [165, 430, portal(1.65, 4.3, '#cfa3a8', '#94969d', 2, '#cfcbc3', '#1f3a30', '#10221b')],
  },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '21_21': { 26687: house } };
