// Υμηττού, the aubergine office house with green balconies, near Μετεώρων. Measured on Mapillary 790883765407434, 793912288635193, 1336152703579925 and 157143856975740 (May 2022).
// In the photographs the house is 15.4 m wide and goes on to the left over the map's house 3829: this is only the part on 3830, from the left edge of the entrance to the right end.
// The two photographs disagree by 1.8 m in height; the floors are set so that the roof rail ends at the 13.4 m of the map.
import { ground, says } from './draw.js';

const AT = [280, 1656];
const DARK = 0x2b2734, GREEN = 0x2c6038, WHITE = 0xd9dadd, MAROON = '#7a1f33';
const L = 8.35, FLOORS = [5.7, 9.05, 12.4], ENDS = [L, 8, 7.75];

const sky = (g, x, y, w, h) => { const f = g.createLinearGradient(x, y, x, y + h); f.addColorStop(0, '#8d9bb0'), f.addColorStop(0.45, '#5b6675'), f.addColorStop(1, '#262d2f'), (g.fillStyle = f), g.fillRect(x, y, w, h); };
const trees = (g, x, y, w, h, n) => { (g.fillStyle = '#29332d'); for (let k = 0; k < n; k++) { const c = x + (w * (k + 0.5)) / n, t = h * (0.55 + 0.35 * ((k * 7) % 5) / 5); g.beginPath(), g.moveTo(c - w / n / 2, y + h), g.quadraticCurveTo(c - w / n / 3, y + h - t * 0.6, c, y + h - t), g.quadraticCurveTo(c + w / n / 3, y + h - t * 0.6, c + w / n / 2, y + h), g.fill(); } };
function barred(g, w, h) {
  sky(g, 0, 0, w, h), trees(g, 0, 0, w, h, 11), (g.fillStyle = '#dcdcda');
  for (const x of [0, 0.49, 0.985]) g.fillRect(w * x, 0, w * 0.015, h);
  for (let k = 1; k < 26; k++) g.fillRect((w * k) / 26, 0, 2, h);
  for (const y of [0, 0.22, 0.5, 0.78, 0.97]) g.fillRect(0, h * y, w, h * 0.03);
}
function entrance(g, w, h) {
  sky(g, 0, 0, w, h * 0.38), trees(g, 0, 0, w, h * 0.38, 7), sky(g, 0, h * 0.38, w, h * 0.62), trees(g, 0, h * 0.42, w, h * 0.58, 9);
  (g.fillStyle = '#8b8f99'); for (const x of [0, 0.235, 0.485, 0.74, 0.975]) g.fillRect(w * x, x === 0.235 || x === 0.74 ? 0 : h * 0.36, w * 0.025, h);
  g.fillRect(0, 0, w, 5), g.fillRect(0, h * 0.36, w, h * 0.025), g.fillRect(w * 0.25, h * 0.94, w * 0.5, h * 0.06);
  for (const [x, c] of [[0.12, '#b8323a'], [0.37, '#b8323a'], [0.62, '#3d6fb0'], [0.87, '#b8323a']]) (g.fillStyle = c), g.beginPath(), g.arc(w * x, h * 0.62, w * 0.017, 0, 7), g.fill();
}
const disc = (g, x, y, r) => { (g.fillStyle = '#e8e6e4'), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill(), (g.strokeStyle = MAROON), (g.lineWidth = r * 0.07), g.beginPath(), g.moveTo(x - r, y), g.lineTo(x + r, y), g.moveTo(x, y - r), g.lineTo(x, y + r), g.stroke(); };
const delta = (g, x, y, r, col) => { (g.strokeStyle = col), (g.lineWidth = r * 0.24); g.beginPath(), g.moveTo(x + r * 0.1, y - r * 0.85), g.lineTo(x - r * 0.85, y + r * 0.75), g.lineTo(x + r * 0.95, y + r * 0.75), g.stroke(), g.beginPath(), g.moveTo(x + r * 0.2, y - r * 0.5), g.lineTo(x - r * 0.1, y + r * 0.3), g.lineTo(x + r * 0.6, y + r * 0.3), g.stroke(); };
const edge = (g, w, h) => ((g.strokeStyle = '#dedede'), (g.lineWidth = 5), g.strokeRect(2, 2, w - 4, h - 4));
const city = (g, w, h) => { ground(g, w, h, '#4b2934'), (g.fillStyle = MAROON), g.fillRect(0, 0, w * 0.23, h), disc(g, w * 0.12, h * 0.5, h * 0.38), says(g, 'CITY ENGINEERING', w * 0.605, h * 0.52, w * 0.7, 'plain', h * 0.36, '#f0eeee', 800), edge(g, w, h); };
const diak = (g, w, h) => { ground(g, w, h, '#b9c8dd'), delta(g, w * 0.13, h * 0.5, h * 0.36, '#35558f'), says(g, 'ΔΙΑΚ ΑΘΗΝΑ', w * 0.61, h * 0.52, w * 0.72, 'slab', h * 0.42, '#40629c'), edge(g, w, h); };
const maryland = (g, w, h) => { ground(g, w, h, '#5d2438'), says(g, 'Maryland', w * 0.5, h * 0.42, w * 0.92, 'slab', h * 0.66, '#efe9ea'), (g.fillStyle = '#c9b4bb'); for (let k = 0; k < 9; k++) g.fillRect(w * (0.34 + 0.036 * k), h * 0.82, w * 0.025, h * 0.07); edge(g, w, h); };
function plates(g, w, h) {
  ground(g, w, h, '#2b2734'), (g.fillStyle = MAROON), g.fillRect(0, 0, w, h * 0.13), disc(g, w * 0.09, h * 0.065, h * 0.05), says(g, 'CITY ENGINEERING', w * 0.58, h * 0.07, w * 0.74, 'plain', h * 0.075, '#f0eeee');
  (g.fillStyle = '#dfe2e6'), g.fillRect(0, h * 0.18, w * 0.6, h * 0.5), delta(g, w * 0.3, h * 0.38, h * 0.13, '#35558f'), (g.fillStyle = '#7d8ba4'), g.fillRect(w * 0.12, h * 0.57, w * 0.36, h * 0.03);
  (g.fillStyle = '#5d2438'), g.fillRect(0, h * 0.72, w * 0.6, h * 0.28), says(g, 'Maryland', w * 0.3, h * 0.86, w * 0.54, 'slab', h * 0.13, '#efe9ea'), (g.fillStyle = '#b9bcc2'), g.fillRect(w * 0.72, h * 0.2, w * 0.17, h * 0.24);
}
const flag = (back, mark) => (g, w, h) => { ground(g, w, h, back); (g.fillStyle = 'rgba(0,0,0,.22)'), g.fillRect(w * 0.3, 0, w * 0.14, h), g.fillRect(w * 0.72, 0, w * 0.12, h); (g.strokeStyle = mark), (g.lineWidth = 3), g.beginPath(), g.arc(w * 0.5, h * 0.4, w * 0.27, 0, 7), g.moveTo(w * 0.5, h * 0.27), g.lineTo(w * 0.5, h * 0.53), g.stroke(); };
// the panes of the game are nearly black here; in the photographs pale sky and white curtains stand in them
const sliding = (open) => (g, w, h) => { const f = g.createLinearGradient(0, 0, w * 0.4, h); f.addColorStop(0, '#c3d3e2'), f.addColorStop(1, '#8497aa'), (g.fillStyle = f), g.fillRect(0, 0, w, h); if (open) (g.fillStyle = '#1b1c22'), g.fillRect(w * 0.54, 0, w * 0.46, h); (g.fillStyle = 'rgba(255,255,255,.3)'), g.fillRect(w * 0.12, 0, w * 0.14, h); };
// the last figures of the number cannot be read
const number = (g, w, h) => { ground(g, w, h, '#4f7fb5'), (g.fillStyle = '#e6edf4'); for (const x of [0.2, 0.42, 0.64]) g.fillRect(w * x, h * 0.25, w * 0.13, h * 0.5); };

// the game's railings have upright bars, these lie flat
const railing = (y, z) => [...[0.3, 0.6, 0.92].map((d) => ['F', 0, z, y + d, y + d + 0.06, 1.12, 1.17, WHITE]), ...Array.from({ length: 6 }, (_, k) => { const u = 0.02 + ((z - 0.1) * k) / 5; return ['F', u, u + 0.06, y, y + 0.92, 1.1, 1.16, WHITE]; }), ['F', z - 0.06, z, y + 0.92, y + 0.97, 0, 1.12, WHITE], ['F', z - 0.06, z, y + 0.45, y + 0.5, 0, 1.12, WHITE]];
const doors = [5.7, 9.05].flatMap((y) => [[1.35, 2.95], [5.3, 6.8]].map(([a, z]) => [a, z, y]));

const house = {
  name: 'imittou-h11 aubergine', at: AT, seed: 3830, levels: 3, gf: 5.7, fh: 3.35, back: 0, first: 9, sun: true, paint: DARK, slab: [0.2, GREEN], flats: { rail: 'none', cloth: false },
  ring: [[-3.2, 8.8, 2], [-6, 4.7, 1], [0.9, 0, 0], [6.8, 7.7, 2], [0, 13, 0]],
  frames: { F: { wall: 1 }, R: { wall: 0 } },
  storeys: { 0: [[4.96, 'blind']], 1: [[L, 'blind']] },
  plain: [['F', 0, null, -0.8, 5.7, 0, DARK], ['R', 0, null, -0.8, 5.7, 0, DARK]],
  boxes: [
    ...FLOORS.flatMap((y, k) => [['F', 0, ENDS[k], y - 0.5, y, 0, 1.2, GREEN], ...railing(y, ENDS[k])]),
    ...doors.flatMap(([a, z, y]) => [['F', a - 0.07, a, y, y + 2.37, 0, 0.09, WHITE], ['F', z, z + 0.07, y, y + 2.37, 0, 0.09, WHITE], ['F', a, z, y + 2.3, y + 2.37, 0, 0.09, WHITE], ['F', (a + z) / 2 - 0.04, (a + z) / 2 + 0.04, y, y + 2.3, 0, 0.08, WHITE]]),
    ['F', 0, 7.35, -0.8, 1, 0, 1.2, 0x3a383c], ['F', 0, 7.35, -0.8, 2, 1.2, 1.4, 0x25222b], ['F', 7.17, 7.35, -0.8, 2, 0, 1.2, 0x25222b], ['F', 7.35, L, -0.8, 1.8, 0.05, 0.25, 0x25222b],
    ['F', 7.9, 7.98, 5.7, 12.2, 0, 0.08, 0x3b3646], ['F', 0.1, 0.9, 9.05, 9.65, 0.1, 0.45, 0xcfd0cd],
    ['F', 2.2, 7.4, 12.4, 14.7, -6, -3, 0xdcdad4],
    ...[0.5, 2.25, 4.05].map((u) => ['F', u - 0.03, u + 0.03, 3.2, 5.2, 0.9, 0.95, 0x1f1e22]),
  ],
  boards: [
    ...doors.map(([a, z, y]) => ['F', a, z, y + 0.02, y + 2.3, 0.04, y > 6 ? 'shut' : 'ajar']),
    ['F', 0.53, 3.97, 1, 4.55, 0.05, 'entrance'], ['F', 4.26, 7.86, 3.1, 4.65, 0.06, 'barred'],
    ['F', 0.82, 4.09, 5.35, 6.1, 1.26, 'city'], ['F', 0.71, 3.93, 8.5, 9.32, 1.26, 'diak'], ['F', 0.7, 3.85, 11.85, 12.65, 1.26, 'maryland'],
    ['F', 4.3, 5.35, 1.85, 2.9, 0.06, 'plates'], ['F', 2, 2.5, 4.72, 5, 0.06, 'number'],
    ['F', 0.53, 0.87, 3.6, 5.1, 0.93, 'red'], ['F', 2.28, 2.62, 3.6, 5.1, 0.93, 'white'], ['F', 4.08, 4.42, 3.6, 5.1, 0.93, 'red'],
  ],
  pictures: { shut: [90, 138, sliding(false)], ajar: [90, 138, sliding(true)], entrance: [380, 392, entrance], barred: [432, 186, barred], city: [392, 90, city], diak: [372, 95, diak], maryland: [346, 88, maryland], plates: [136, 136, plates], number: [60, 34, number], red: [40, 176, flag(MAROON, '#d9b9c0')], white: [40, 176, flag('#d5d6de', '#4b5a86')] },
  // an olive: the mulberry of the game stands bare in winter, the orange tree keeps its leaves
  street: [['clear', 'F', -1.1, 9.8, 1.2, 'tree'], ['clear', 'F', 8.4, 9.6, 0.8, 'tree'], ['orange', 'F', 2.5, 10.4, 1.5]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '19_33': { 3830: house } };
