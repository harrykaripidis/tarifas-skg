// Πατησίων 47, the arched house facing the Polytechnic. Mapillary 1839448666448963 and 3520652471503468 (July 2023), 746401680570583 and 1318738132329479 (June 2023).
// The two photographs of the front agree only if its wall stands 0.8 m nearer than the map has it: widths and heights are those read off the sheet, divided by 1.09.
import { ground } from './draw.js';

const AT = [-424, -1438];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const GREY = '#c3c2c0', DARK = '#93908e', PALE = '#dad7d1', JOINT = 'rgba(70,68,70,.5)', PINK = '#dccfc3', SHUT = '#a5a199';

/** Draws in metres, y upwards, so that courses of neighbouring pictures meet. */
const metres = (u0, wide, y0, high, paint) => (g, w, h) => {
  const m = w / wide;
  paint(g, { m, X: (u) => (u - u0) * m, Y: (y) => h - (y - y0) * m, box: (a, b, c, d, col) => ((g.fillStyle = col), g.fillRect((a - u0) * m, h - (d - y0) * m, (b - a) * m, (d - c) * m)) }, w, h);
};
const COURSE = 0.51;
function stones(g, t, w, h, u0, wide, y0, y1) {
  ground(g, w, h, GREY); const r = dice(23);
  for (let k = 2; k * COURSE < y1; k++) {
    const y = k * COURSE; if (y + COURSE < y0) continue;
    for (let u = Math.floor(u0) - (k % 2) * 0.65; u < u0 + wide; u += 1.3) t.box(u, u + 1.3, y, y + COURSE, `rgba(${r() > 0.5 ? '255,255,255' : '80,78,84'},${0.09 * r()})`), t.box(u, u + 0.03, y, y + COURSE, JOINT);
    t.box(u0, u0 + wide, y, y + 0.045, JOINT), t.box(u0, u0 + wide, y + 0.045, y + 0.075, 'rgba(255,255,255,.35)');
  }
  const soot = g.createLinearGradient(0, t.Y(1), 0, t.Y(0)); soot.addColorStop(0, 'rgba(90,86,84,0)'), soot.addColorStop(1, 'rgba(90,86,84,.35)'), t.box(u0, u0 + wide, 0, 1, soot);
}
const arch = (g, t, u, half, foot, spring) => { g.beginPath(), g.moveTo(t.X(u - half), t.Y(foot)), g.lineTo(t.X(u - half), t.Y(spring)), g.arc(t.X(u), t.Y(spring), half * t.m, Math.PI, 0), g.lineTo(t.X(u + half), t.Y(foot)), g.closePath(); };
const filled = (g, t, u, half, foot, spring, col) => (arch(g, t, u, half, foot, spring), (g.fillStyle = col), g.fill());

const door = metres(-2.33, 4.66, 0, 8.2, (g, t, w, h) => {
  stones(g, t, w, h, -2.33, 4.66, 0, 8.2);
  for (const y of [5, 7]) for (const s of [-1, 1]) t.box(Math.min(s * 1.25, s * 2.3), Math.max(s * 1.25, s * 2.3), y * COURSE + 0.07, (y + 1) * COURSE, DARK);
  const n = 13;
  for (let k = 0; k < n; k++) { // the wedges are long and short by turns
    const a = Math.PI * (1 + (k + 0.05) / n), b = Math.PI * (1 + (k + 0.95) / n), far = (k % 2 ? 2.05 : 2.32) * t.m;
    g.beginPath(), g.arc(t.X(0), t.Y(4.1), far, a, b), g.arc(t.X(0), t.Y(4.1), 1.3 * t.m, b, a, true), g.closePath(), (g.fillStyle = k % 2 ? '#8b8886' : DARK), g.fill();
  }
  filled(g, t, 0, 1.3, 0.25, 4.1, '#a9a59f'), filled(g, t, 0, 1.25, 0.25, 4.1, PALE), filled(g, t, 0, 1.06, 0.25, 4.1, '#aaa69f'), filled(g, t, 0, 1, 0.25, 4.1, '#1d1d1c');
  (g.strokeStyle = '#56605a'), (g.lineWidth = 0.035 * t.m);
  for (const r of [0.3, 0.6, 0.88]) g.beginPath(), g.arc(t.X(0), t.Y(4.15), r * t.m, Math.PI, 0), g.stroke();
  for (let k = 1; k < 8; k++) { const a = Math.PI * (1 + k / 8); g.beginPath(), g.arc(t.X(0) + Math.cos(a) * 0.74 * t.m, t.Y(4.15) + Math.sin(a) * 0.74 * t.m, 0.1 * t.m, 0, 7), g.stroke(), g.beginPath(), g.moveTo(t.X(0), t.Y(4.15)), g.lineTo(t.X(0) + Math.cos(a) * 0.6 * t.m, t.Y(4.15) + Math.sin(a) * 0.6 * t.m), g.stroke(); }
  t.box(-1, 1, 3.95, 4.13, '#3a3b38'), t.box(-0.02, 0.02, 0.28, 3.95, '#0b0b0b');
  for (const u of [-0.88, 0.12]) for (const [a, b] of [[0.45, 1.2], [1.35, 3], [3.15, 3.8]]) t.box(u, u + 0.76, a, b, '#373633'), t.box(u + 0.05, u + 0.71, a + 0.05, b - 0.05, '#242422');
});
const quoin = metres(0, 0.59, 0, 8.2, (g, t, w, h) => { stones(g, t, w, h, 0, 0.59, 0, 8.2); });

const low = metres(5.25, 7, 0, 3, (g, t, w, h) => {
  stones(g, t, w, h, 5.25, 7, 0, 3), t.box(5.25, 12.25, 0.92, 1.0, 'rgba(255,255,255,.35)'), t.box(5.25, 12.25, 2.8, 3, PALE), t.box(5.25, 12.25, 2.76, 2.8, JOINT);
  const disc = (u, y, r, col) => (g.beginPath(), g.arc(t.X(u), t.Y(y), r * t.m, 0, 7), (g.fillStyle = col), g.fill());
  t.box(6.23, 7.22, 1.08, 2.08, '#2f9a5c'), filled(g, t, 6.73, 0.38, 1.1, 1.62, '#cfe6cf');
  t.box(6.4, 7.06, 1.1, 1.42, '#c8492e'); for (const [u, y] of [[6.55, 1.62], [6.76, 1.72], [6.93, 1.6]]) disc(u, y, 0.09, '#d98a3a');
  t.box(8.25, 9.23, 1.08, 2.08, '#dfeae0'); for (let k = 0; k < 9; k++) t.box(8.33 + 0.3 * (k % 3), 8.55 + 0.3 * (k % 3), 1.18 + 0.3 * Math.floor(k / 3), 1.36 + 0.3 * Math.floor(k / 3), k === 4 ? '#2f9a5c' : k === 8 ? '#c8492e' : '#b9cfbf');
  t.box(10.28, 11.28, 1.08, 2.08, '#a9d8b4'), disc(10.76, 1.66, 0.26, '#e2632c'), disc(10.76, 1.66, 0.15, '#f0a04a'), t.box(10.5, 11.05, 1.08, 1.36, '#d9512c');
  (g.strokeStyle = '#5a5f9c'), (g.lineWidth = 0.03 * t.m), g.beginPath(), g.moveTo(t.X(5.4), t.Y(0.4)); for (let k = 1; k < 9; k++) g.lineTo(t.X(5.4 + 0.08 * k), t.Y(k % 2 ? 0.72 : 0.42)); g.stroke();
});

/** One round-headed opening with its shutter down, between half columns. */
function opening(g, t, u, foot, spring, half, out) {
  filled(g, t, u, half + out, foot, spring, '#857e77'), filled(g, t, u, half + out - 0.04, foot, spring, PALE), filled(g, t, u, half + out * 0.55, foot, spring, '#978f87'), filled(g, t, u, half + out * 0.45, foot, spring, PALE);
  filled(g, t, u, half, foot, spring, '#5f5a55'); // the reveal is in shade above and on one side
  g.save(), arch(g, t, u, half, foot, spring), g.clip(), t.box(u - half + 0.14, u + half, foot, spring + half * 0.5, SHUT);
  for (let y = foot + 0.1; y < spring + half * 0.48; y += 0.1) t.box(u - half + 0.12, u + half, y, y + 0.018, 'rgba(90,84,78,.35)');
  g.restore();
}
const triple = metres(5.25, 7, 3, 5.2, (g, t, w, h) => {
  stones(g, t, w, h, 5.25, 7, 3, 8.2), t.box(5.6, 11.9, 3, 3.18, PALE);
  for (const u of [6.75, 8.75, 10.75]) opening(g, t, u, 3.18, 5.55, 0.62, 0.36);
});
const bay = metres(-1, 2, 0, 3.8, (g, t, w, h) => { ground(g, w, h, PINK), opening(g, t, 0, 0, 2.4, 0.6, 0.39); });
const frieze = metres(0, 8.75, 0, 1.3, (g, t, w, h) => {
  ground(g, w, h, '#cdbfb2'), t.box(0, 8.75, 0, 0.1, PALE), t.box(0, 8.75, 1.2, 1.3, PALE); (g.lineWidth = 0.07 * t.m);
  for (let u = 0.35; u < 8.7; u += 0.7) (g.strokeStyle = '#9c8f84'), g.beginPath(), g.arc(t.X(u), t.Y(0.62), 0.25 * t.m, 0.6, 5.6), g.stroke(), (g.strokeStyle = '#e6dbd0'), g.beginPath(), g.arc(t.X(u + 0.05), t.Y(0.65), 0.13 * t.m, 3, 8), g.stroke();
});

const CREAM = 0xdccfc3, TRIM = 0xdad7d1, STONE = 0xc3c2c0, IRON = 0x232725;
const DOORS = [2.92, 14.58], BAYS = [1.92, 3.92, 6.75, 8.75, 10.75, 13.58, 15.58], COLUMNS = [0.92, 2.92, 4.92, 5.75, 7.75, 9.75, 11.75, 12.58, 14.58, 16.58];
const LAMPS = [4.95, 12.55];
const ROWS = [8.9, 14.7];
const arches = {
  name: 'patision-h24 arches', at: AT, seed: 18913, levels: 3, gf: 8.7, fh: 6, back: 0, first: 9, paint: CREAM, slab: [0.2, TRIM],
  ring: [[-19.5, 14.5, 2], [-17.5, 2.6, 2], [-10.5, 3.8, 2], [-9.6, -1.6, 2], [27.1, 4.6, 1], [24.2, 21.8, 2]],
  frames: { N: { wall: 4 } },
  storeys: { 4: [[17.5, 'blind']] },
  plain: [['N', 0, null, -0.8, 8.7, 0, STONE]],
  boxes: [
    ['N', 0, 17.44, 8.2, 8.7, 0, 0.3, TRIM], ['N', 0, 17.44, 14.1, 14.3, 0, 0.14, TRIM], ['N', 0, 17.44, 20.2, 20.34, 0, 0.25, TRIM], ['N', -0.1, 17.54, 20.95, 21.35, 0, 1.15, 0xcfc6bb],
    ...Array.from({ length: 25 }, (_, k) => ['N', 0.2 + 0.7 * k, 0.44 + 0.7 * k, 20.34, 20.95, 0, 0.9, 0xbcae9f]),
    ...ROWS.flatMap((y) => [[0.7, 5.14], [5.5, 12], [12.36, 16.8]].map(([a, z]) => ['N', a, z, y - 0.2, y, 0, 0.32, TRIM])),
    ...DOORS.flatMap((u) => [['N', u - 1.1, u + 1.1, -0.8, 0.14, 0, 0.75, 0xbab6ae], ['N', u - 1.1, u + 1.1, 0.14, 0.27, 0, 0.4, 0xc4c0b8], ...[-1.62, 1.62].flatMap((s) => [['N', u + s - 0.5, u + s + 0.5, -0.8, 0.75, 0, 0.6, 0xc9c6c0], ['N', u + s - 0.38, u + s + 0.38, 0.75, 1.4, 0, 0.45, TRIM]])]),
    ...LAMPS.flatMap((u) => [['N', u - 0.03, u + 0.03, 3.75, 3.84, 0.05, 0.4, IRON], ['N', u - 0.03, u + 0.03, 3.84, 4, 0.34, 0.4, IRON]]),
  ],
  rounds: [
    ...LAMPS.flatMap((u) => [[0.09, 3.98, 4.08, IRON], [0.13, 4.08, 4.62, 0x6d7672], [0.2, 4.62, 4.7, IRON], [0.11, 4.7, 4.86, IRON], [0.04, 4.86, 5.02, IRON]].map(([wide, a, z, col]) => ['N', u, 0.37, wide, a, z, col])),
    ...ROWS.flatMap((y) => COLUMNS.map((u) => ['N', u, 0.14, 0.1, y, y + 2.4, TRIM])),
    ...[5.75, 7.75, 9.75, 11.75].map((u) => ['N', u, 0.15, 0.13, 3.18, 5.5, TRIM]),
  ],
  boards: [
    ['N', 0, 0.59, 0, 8.2, 0.05, 'patision-h24 quoin'], ['N', 16.91, 17.44, 0, 8.2, 0.05, 'patision-h24 quoin'],
    ...DOORS.map((u) => ['N', u - 2.33, u + 2.33, 0, 8.2, 0.05, 'patision-h24 door']),
    ['N', 5.25, 12.25, 0, 3, 0.05, 'patision-h24 low'], ['N', 5.25, 12.25, 3, 8.2, 0.05, 'patision-h24 triple'],
    ...ROWS.flatMap((y) => BAYS.map((u) => ['N', u - 1, u + 1, y, y + 3.8, 0.04, 'patision-h24 bay'])),
    ['N', 0, 8.72, 18.9, 20.2, 0.05, 'patision-h24 frieze'], ['N', 8.72, 17.44, 18.9, 20.2, 0.05, 'patision-h24 frieze'],
  ],
  pictures: {
    'patision-h24 quoin': [44, 612, quoin], 'patision-h24 door': [396, 697, door], 'patision-h24 low': [665, 285, low], 'patision-h24 triple': [525, 390, triple],
    'patision-h24 bay': [160, 304, bay], 'patision-h24 frieze': [438, 65, frieze],
  },
  rails: [['N', 0, 11.5, -0.1, 0.95, 3.4, 'bars', 0x2c3a33]],
  street: [['clear', 'N', 7.1, 3.5, 1.5, 'tree'], ['mulberry', 'N', 3.6, 2.8, 0.55], ['mulberry', 'N', 13.2, 2.8, 0.8], ['bollard', 'N', 12.6, 3.4], ['bollard', 'N', 14.1, 3.4], ['bollard', 'N', 15.6, 3.4]],
};

export const PORTRAITS = { '16_21': { 18913: arches } };
