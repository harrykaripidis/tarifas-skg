// The office slab on Πατησίων at the one-way side street. Measured on Mapillary 800805614701778, 930788754887173 and 280624191147640 (June 2023), and on 707539466918490 and 7342266212515235 (April 2022) for the arcade and the lettering.
// The upper storeys stand on pillars over an arcade along both streets, and the shops' inner corner lies exactly under the re-entrant corner of the walls above: hence the inner frames.
import { BIG, OFFICE, ground, says } from './draw.js';

const AT = [-401, -1209];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const STONE = 0xd9d7d1, SKIN = '#d9d7d1', FIN = 0xd3d3d0, BAND = 0xa9a8a4, BRONZE = 0x4a443d, BLUE = '#2b5f80';
const GF = 6.5, FH = 3, TOP = 33.5, LN = 33.72, LP = 23.39;
const floors = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => GF + FH * k);

function oga(g, w, h) {
  ground(g, w, h, SKIN); const r = dice(9), m = h / 5.3;
  // the relief is too fine to copy: a seated figure with a round shield over leaves is what one makes out from the street
  g.lineWidth = 3;
  g.fillStyle = '#7fa58c'; for (let k = 0; k < 46; k++) g.beginPath(), g.ellipse(w * (0.14 + 0.3 * r()), m * (1.3 + 1.1 * r()), 9, 4, 3 * r(), 0, 7), g.fill();
  g.fillStyle = '#dfe3da', g.strokeStyle = '#4f8468';
  g.beginPath(), g.moveTo(w * 0.36, m * 0.75), g.quadraticCurveTo(w * 0.6, m * 0.5, w * 0.64, m * 1.3), g.lineTo(w * 0.8, m * 2.2), g.lineTo(w * 0.52, m * 2.25), g.quadraticCurveTo(w * 0.42, m * 1.6, w * 0.36, m * 0.75), g.fill(), g.stroke();
  g.beginPath(), g.arc(w * 0.49, m * 0.45, m * 0.24, 0, 7), g.fill(), g.stroke();
  for (const a of [0.5, 0.36, 0.12]) g.beginPath(), g.arc(w * 0.72, m * 1.3, m * a, 0, 7), g.fill(), g.stroke();
  g.fillStyle = '#6d9a80', g.fillRect(w * 0.12, m * 2.38, w * 0.74, m * 0.1);
  ['Οργανισμοσ', 'Γεωργικων', 'Ασφαλισεων'].forEach((t, k) => {
    const y = m * (3.12 + 0.82 * k); says(g, t[0], w * 0.1, y - 3, w * 0.2, 'slab', m * 0.72, BLUE); says(g, t.slice(1).toUpperCase(), w * 0.58, y + 3, w * 0.76, 'slab', m * 0.44, BLUE);
  });
}
function opeka(g, w, h) {
  ground(g, w, h, SKIN); const x = w * 0.5, y = h * 0.5, col = ['#9db35a', '#d8b45c', '#e08a4c', '#cf5f4a', '#c9685f', '#5d4a63', '#3f7f86', '#5aa79a', '#7dbb7c', '#a9c46a', '#c4c86e'];
  col.forEach((c, k) => { const a = Math.PI * (1.02 + 0.096 * k); for (const d of [0.4, 0.27]) g.save(), g.translate(x + Math.cos(a) * h * d, y + Math.sin(a) * h * d), g.rotate(a), (g.fillStyle = c), (g.strokeStyle = '#f1efe9'), (g.lineWidth = 2), g.beginPath(), g.ellipse(0, 0, h * 0.075, h * 0.036, 0, 0, 7), g.fill(), g.stroke(), g.restore(); });
  g.fillStyle = '#eeece5', g.strokeStyle = '#3f7f86', g.lineWidth = 3, g.beginPath(), g.ellipse(x, y + h * 0.02, h * 0.085, h * 0.17, 0.2, 0, 7), g.fill(), g.stroke();
  g.beginPath(), g.moveTo(x - 5, y + h * 0.18), g.lineTo(x - 9, y + h * 0.26), g.moveTo(x + 5, y + h * 0.18), g.lineTo(x + 5, y + h * 0.26), g.stroke();
  says(g, 'ΟΠΕΚΑ', x, h * 0.88, w * 0.96, 'plain', h * 0.17, '#46627a', 800);
}
const slats = (g, x, y, w, h) => { g.fillStyle = 'rgba(20,20,20,.22)'; for (let k = y + 3; k < y + h; k += 6) g.fillRect(x, k, w, 2); };
function sunset(g, w, h) { // the painted shutters towards the avenue
  ground(g, w, h, '#8f7a63'); const n = 5, b = w / n, r = dice(21);
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#7f8a84'), f.addColorStop(0.35, '#a3714a'), f.addColorStop(1, '#a8541f'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  g.fillStyle = '#6b3f2a', g.beginPath(), g.moveTo(0, h * 0.6); for (let k = 0; k <= 16; k++) g.lineTo((w * k) / 16, h * (0.3 + 0.3 * r())); g.lineTo(w, h * 0.8), g.lineTo(0, h * 0.8), g.fill();
  g.fillStyle = '#5a2f22', g.beginPath(), g.ellipse(b * 0.75, h * 0.3, b * 0.2, h * 0.24, 0, Math.PI, 0), g.fill(), g.fillRect(b * 0.52, h * 0.3, b * 0.46, h * 0.25);
  slats(g, 0, 0, w, h);
  for (let k = 0; k <= n; k++) { const x = Math.min(w - 12, k * b); (g.fillStyle = '#5fb3cb'), g.fillRect(x, 0, 12, h * 0.42), (g.fillStyle = '#d5532a'), g.fillRect(x, h * 0.42, 12, h * 0.12), (g.fillStyle = '#e0a52f'), g.fillRect(x, h * 0.54, 12, h * 0.46); }
}
function sea(g, w, h) { // the blue murals towards the side street; the figures in them are left as shapes
  const r = dice(5), f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#93a8a4'), f.addColorStop(0.45, '#7fa3a8'), f.addColorStop(1, '#2f6d92'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  for (let k = 0; k < 150; k++) (g.fillStyle = ['#2c5f8c', '#4f97b0', '#6f6558', '#87b7bd', '#39556a', '#a7603f'][k % 6]), g.beginPath(), g.ellipse(w * 0.8 * r(), h * (0.5 + 0.46 * r()), 3 + 9 * r(), 2 + 6 * r(), 3 * r(), 0, 7), g.fill();
  g.fillStyle = '#9c5a34', g.beginPath(), g.moveTo(w * 0.05, h * 0.5), g.lineTo(w * 0.085, h * 0.26), g.lineTo(w * 0.12, h * 0.5), g.fill(), g.fillRect(w * 0.06, h * 0.5, 3, h * 0.35), g.fillRect(w * 0.11, h * 0.5, 3, h * 0.35);
  g.fillStyle = '#b8492c'; for (let k = 0; k < 14; k++) g.beginPath(), g.ellipse(w * (0.66 + 0.1 * r()), h * (0.5 + 0.35 * r()), 12, 6, -0.6, 0, 7), g.fill();
  slats(g, 0, 0, w * 0.8, h);
  g.fillStyle = '#86b3c4', g.fillRect(w * 0.8, 0, w * 0.2, h), (g.fillStyle = '#2d568c');
  g.beginPath(), g.moveTo(w * 0.85, h), g.quadraticCurveTo(w * 0.86, h * 0.35, w * 0.885, h * 0.34), g.quadraticCurveTo(w * 0.92, h * 0.4, w * 0.935, h), g.fill(), (g.fillStyle = '#b98a3a'), g.fillRect(w * 0.882, h * 0.5, w * 0.018, h * 0.5);
  g.fillStyle = '#8a5a40', g.beginPath(), g.ellipse(w * 0.887, h * 0.27, 8, 11, 0, 0, 7), g.fill(), (g.fillStyle = '#7a2f28'), g.fillRect(w * 0.875, h * 0.12, 18, 8);
  g.strokeStyle = '#c04a4a', g.lineWidth = 2, g.beginPath(); for (let k = 0; k < 16; k++) g.lineTo(w * (0.945 + 0.003 * k), h * (k % 2 ? 0.3 : 0.44)); g.stroke();
  g.fillStyle = '#4b4e50'; for (const x of [0, 0.2, 0.4, 0.6, 0.795]) g.fillRect(w * x, 0, 7, h);
}
const garage = (g, w, h) => {
  ground(g, w, h, '#1d1a19'), (g.fillStyle = '#4c1518'), g.fillRect(0, 0, w, h * 0.2);
  g.fillStyle = '#b9b4aa', g.fillRect(w * 0.3, h * 0.3, w * 0.66, h * 0.09), says(g, 'ΕΝΔΥΜΑΤΩΝ', w * 0.63, h * 0.35, w * 0.6, 'plain', h * 0.07, '#4a4744');
  g.fillStyle = '#a3242a', g.fillRect(w * 0.3, h * 0.4, w * 0.66, h * 0.1), says(g, 'PARKING  ΠΛΥΝΤΗΡΙΟ', w * 0.63, h * 0.455, w * 0.62, 'plain', h * 0.075, '#f0ebe4');
  g.strokeStyle = '#4b4744', g.lineWidth = 4, g.strokeRect(w * 0.62, h * 0.53, w * 0.3, h * 0.47), g.beginPath(), g.moveTo(w * 0.77, h * 0.53), g.lineTo(w * 0.77, h), g.stroke();
  g.fillStyle = '#d9d5cc', g.fillRect(w * 0.67, h * 0.68, 16, 12), g.fillRect(w * 0.82, h * 0.68, 16, 12);
};
const parking = (g, w, h) => { ground(g, w, h, '#b0252b'); [...'PARKING'].forEach((c, k) => says(g, c, w / 2, h * (0.09 + 0.137 * k), w * 0.8, 'plain', h * 0.125, '#f2eee8', 800)); };
const scrawl = (g, w, h) => { ground(g, w, h, SKIN); g.strokeStyle = '#c3302c', g.lineWidth = 4, g.beginPath(); for (let k = 0; k < 130; k++) g.lineTo(w * (0.5 + 0.38 * Math.sin(k * 0.9)), h * (0.04 + 0.92 * (k / 130)) + 7 * Math.cos(k * 1.7)); g.stroke(); };
const street = (g, w, h) => { ground(g, w, h, '#2450a0'), (g.fillStyle = '#dfe6f2'); for (const [y, a] of [[0.2, 0.4], [0.42, 0.8], [0.68, 0.6]]) g.fillRect(w * (0.5 - a / 2), h * y, w * a, h * 0.1); };
// No photograph shows this sign sharply: blue strokes only.
const scribble = (g, x, y, n, a, r) => { g.lineWidth = a * 0.22, g.beginPath(); for (let k = 0; k < n; k++) { const u = x + k * a * 1.15, q = r(); q < 0.35 ? (g.moveTo(u + a * 0.76, y), g.arc(u + a * 0.38, y, a * 0.38, 0, 6.3)) : q < 0.7 ? (g.moveTo(u, y - a * 0.4), g.lineTo(u, y + a * 0.4), g.moveTo(u, y - a * 0.3), g.lineTo(u + a * 0.65, y - a * 0.3), g.lineTo(u + a * 0.65, y + a * 0.4)) : (g.moveTo(u, y + a * 0.4), g.lineTo(u + a * 0.35, y - a * 0.4), g.lineTo(u + a * 0.7, y + a * 0.4)); } g.stroke(); };
const fascia = (g, w, h) => { ground(g, w, h, '#d3d3d0'); g.fillStyle = '#5b9a86', g.beginPath(), g.ellipse(h * 0.5, h * 0.5, h * 0.26, h * 0.4, 0, 0, 7), g.fill(); g.strokeStyle = '#2f6fae', scribble(g, h * 1.1, h * 0.52, 14, h * 0.4, dice(3)); };
const banner = (g, w, h) => { ground(g, w, h, '#b4bccb'); const r = dice(8); g.strokeStyle = '#4d6293', scribble(g, w * 0.08, h * 0.13, 14, w * 0.05, r), (g.strokeStyle = '#a2564f'), scribble(g, w * 0.14, h * 0.34, 9, w * 0.07, r), scribble(g, w * 0.08, h * 0.54, 11, w * 0.066, r); g.strokeStyle = '#5c6a88', scribble(g, w * 0.1, h * 0.73, 18, w * 0.038, r), scribble(g, w * 0.2, h * 0.87, 13, w * 0.038, r); };
// Behind the mezzanine glass all is dark by day, which a pane with a lit room would not be.
const smoked = (n) => (g, w, h) => { const f = g.createLinearGradient(0, 0, w * 0.3, h); f.addColorStop(0, '#2b2a27'), f.addColorStop(1, '#4b4841'), (g.fillStyle = f), g.fillRect(0, 0, w, h); (g.fillStyle = '#6d675d'); for (let k = 0; k <= n; k++) g.fillRect((w * k) / n - 2, 0, 5, h); g.fillRect(0, 0, w, 3); };

const grid = (f, long, n) => [
  ...Array.from({ length: n + 1 }, (_, k) => { const u = 0.05 + ((long - 0.1) * k) / n; return [f, u - 0.05, u + 0.05, GF + 0.02, TOP, 0, 0.6, FIN]; }),
  ...floors.flatMap((y) => [[f, 0, long, y, y + 0.42, 0, 0.5, FIN], [f, 0, long, y + 0.42, y + 1.05, 0, 0.12, BAND], [f, 0, long, y + 2.62, y + 2.7, 0, 0.5, FIN]]),
  [f, 0, long, TOP - 0.05, TOP + 0.5, 0, 0.62, FIN],
];
const rows = (f, long, n) => floors.map((y, k) => [f, 0.05, long - 0.05, y + 1.05, y + 2.98, 0.04, BIG, OFFICE, n, k + 1]);

const slab = {
  name: 'patision-h18 slab', at: AT, seed: 18510, levels: 10, gf: GF, fh: FH, back: 0, first: 99, paint: STONE, slab: [0.2, FIN], worn: { C: 0.2 },
  ring: [[-8.9, -1.5, 1], [24.1, 5.2, 0], [18.8, 31.3, 0], [-19.3, 23.6, 1], [-14.6, 0.7, 1], [-9.5, 1.7, 1]],
  frames: {
    N: { wall: 0 }, P: { wall: 3 }, E: { wall: 4 }, C: { wall: 5 },
    NI: { wall: 0, from: [0, -3.25], to: [LN, -3.25] }, NE: { wall: 0, from: [0, 0], to: [0, -3.25] },
    PI: { wall: 3, from: [0, -5.2], to: [LP, -5.2] }, PE: { wall: 3, from: [LP, -5.2], to: [LP, 0] },
  },
  storeys: { 0: [[LN, 'blind']], 3: [[LP, 'blind']], 4: [[5.2, 'blind']], 5: [[3.2, 'blind']] },
  plain: [['NI', 0, null, -0.8, GF, 0, 0x57524b], ['NE', 0, null, -0.8, GF, 0, 0x8d877c], ['PI', 0, null, -0.8, GF, 0, 0x5a564f], ['PE', 0, null, -0.8, GF, 0, 0x8d877c]],
  panes: [
    ...rows('N', LN, 18), ...rows('P', LP, 17), ...floors.map((y, k) => ['E', 0.15, 1.2, y + 0.45, y + 2.85, 0.04, BIG, OFFICE, 1, k + 1]),
    
  ],
  boxes: [
    ...grid('N', LN, 18), ...grid('P', LP, 17),
    ...[[0, 0.5], [4.4, 5.3], [11.2, 12.1], [18.2, 19.1], [25, 25.9]].map(([a, z]) => ['N', a, z, -0.8, GF, -1, -0.02, 0xb8b0a2]), ['N', 32.85, LN, -0.8, GF, -1.3, 0, STONE],
    ['P', 0, 0.95, -0.8, GF, -0.9, 0, STONE], ...[5.8, 12, 17.8].map((u) => ['P', u, u + 0.8, -0.8, GF, -0.9, -0.02, 0xc4beb2]), ['P', 22.6, LP, -0.8, GF, -0.9, -0.02, 0xc4beb2],
    ['PI', 0, LP, 3.05, 3.6, 0, 0.3, 0x5d6063], ['NI', 11.4, LN, 3.05, 3.6, 0, 0.3, 0x5d6063], ['NI', 18, 25, 4.05, 4.15, 0, 1.1, BRONZE],
    ['NI', 19.4, 20.6, 4.15, 5.5, 0.3, 0.9, 0xd0cec6], ['NI', 23, 24, 4.15, 5.3, 0.3, 0.9, 0xd0cec6],
    ['C', 1.35, 1.95, 0.7, 2.2, -0.5, 0.05, 0xd8c022],
  ],
  floors: [['N', [[0, 0], [LN, 0], [LN, -3.3], [0, -3.3]], GF - 0.02, false, 0xdedcd6], ['P', [[0, 0], [LP, 0], [LP, -5.25], [0, -5.25]], GF - 0.02, false, 0xdedcd6]],
  rails: [['P', 9.4, 22.5, 0, 0.9, 4.3, 'bars', 0x33312f]],
  boards: [
    ['PI', 0.1, 23.3, 3.6, 6.4, 0.05, 'smoked'], ['NI', 11.4, 33.6, 3.6, 6.4, 0.05, 'smoked'], ['PI', 12.1, 23.2, 0, 3.05, 0.05, 'smoked'],
    ['E', 1.4, 4.6, 11.2, 16.5, 0.03, 'oga'], ['E', 1.75, 4.25, 7.6, 10.6, 0.03, 'opeka'],
    ['PI', 0.05, 12, 0, 3.05, 0.06, 'sunset'], ['NI', 12, 33.6, 0, 3.05, 0.06, 'sea'], ['NI', 0.6, 10.8, 0, 5, 0.06, 'garage'],
    ['N', 4.45, 5.25, 0.9, 6, 0.03, 'parking', 0.1], ['P', 0.08, 0.87, 0.5, 2.7, 0.03, 'scrawl'], ['P', 0.2, 0.75, 3.35, 3.75, 0.03, 'street'], ['C', 0.3, 0.85, 3.35, 3.75, 0.03, 'street'],
    ['P', 4.6, 9.6, 6.55, 7.35, 0.64, 'fascia', 0.1], ['P', 15.8, 20.2, 9.7, 12.6, 0.66, 'banner'],
  ],
  pictures: { oga: [272, 450, oga], opeka: [220, 264, opeka], sunset: [690, 176, sunset], sea: [700, 100, sea], garage: [460, 226, garage], parking: [60, 380, parking], scrawl: [80, 220, scrawl], street: [66, 48, street], fascia: [350, 56, fascia], banner: [220, 145, banner], smoked: [460, 60, smoked(9)] },
  street: [['clear', 'P', 1.5, 3.9, 1.5, 'tree'], ['clear', 'P', 1.6, 12.5, 1.5, 'tree'], ['clear', 'P', 10.9, 3.7, 1.5, 'tree'], ['clear', 'P', 11.1, 12.3, 1.5, 'tree'], ['clear', 'P', 20.6, 12.1, 1.5, 'tree'],
    ['mulberry', 'P', 8.7, 3.7], ['mulberry', 'P', 13.5, 3.7], ['bollard', 'P', -1.2, 4.3]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_22': { 18510: slab } };
