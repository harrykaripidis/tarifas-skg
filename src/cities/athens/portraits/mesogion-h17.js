// Μεσογείων, the gypsum and cement workshop on the corner of a side street. Mapillary 478804767416458, 1232389694217448, 599649991806096, 1233241310766458, 764240728249915 and 794800778619550 (July 2022).
// The photographs stand about 3 m off the map, so widths were scaled until the shop filled the wall of the map.
import { BIG, DOOR, OFFICE, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [3654, -2036];
const WHITE = 0xe9e6df, GREY = 0x8e8b8a, BAND = 0xe4dfd2, OCHRE = 0xc08a4c, DARK = 0x3a3b3f, FILM = 0xa7b5ae, LOUVRE = 0x55534f, PALE = 0xb9b7b6;

function flute(g, w, h) {
  ground(g, w, h, '#eceae4'); for (let k = 0; k < 6; k++) (g.fillStyle = '#b9b7b2'), g.fillRect(w * (0.1 + 0.14 * k), h * 0.12, w * 0.05, h * 0.76);
  (g.fillStyle = '#cfccc4'), g.fillRect(0, h * 0.89, w, 4), g.fillRect(0, h * 0.1, w, 4);
  (g.strokeStyle = '#a5a29b'), (g.lineWidth = 3); for (const x of [0.2, 0.8]) g.beginPath(), g.arc(w * x, h * 0.045, w * 0.13, 0, 7), g.stroke();
  (g.fillStyle = '#b4b1a9'); for (let k = 0; k < 5; k++) g.fillRect(w * (0.3 + 0.09 * k), h * 0.03, 3, h * 0.05);
}
/** The entrance, 2.9 m by 5.4 m: pink marble round a shell. */
function arch(g, w, h) {
  const m = w / 2.9, Y = (y) => h - y * m, x = w / 2; ground(g, w, h, '#a5a3a6');
  (g.fillStyle = '#6f5450'), g.beginPath(), g.arc(x, Y(3.3), m * 1.4, Math.PI, 0), g.fill(); g.fillRect(x - m * 1.4, Y(3.3), m * 2.8, m * 3.3);
  let s = 9; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let k = 0; k < 420; k++) (g.fillStyle = k % 3 ? 'rgba(200,160,155,.5)' : 'rgba(70,30,34,.5)'), g.fillRect(x + (r() - 0.5) * 2.7 * m, Y(r() * 4.6), 2 + 4 * r(), 2 + 3 * r()), 0;
  (g.fillStyle = '#a5a3a6'); g.beginPath(), g.moveTo(0, 0), g.lineTo(w, 0), g.lineTo(w, Y(3.3)), g.lineTo(x + m * 1.4, Y(3.3)), g.arc(x, Y(3.3), m * 1.4, 0, Math.PI, true), g.lineTo(0, Y(3.3)), g.closePath(), g.fill();
  (g.fillStyle = '#8b8a8a'), g.beginPath(), g.arc(x, Y(3.3), m * 1.04, Math.PI, 0), g.fill(), (g.fillStyle = '#e4e0d8'), g.beginPath(), g.arc(x, Y(3.3), m * 0.98, Math.PI, 0), g.fill();
  (g.strokeStyle = '#9c988f'), (g.lineWidth = 4); for (let k = 1; k < 13; k++) { const a = Math.PI + (k * Math.PI) / 13; g.beginPath(), g.moveTo(x, Y(3.3)), g.lineTo(x + Math.cos(a) * m * 0.96, Y(3.3) + Math.sin(a) * m * 0.96), g.stroke(); }
  (g.fillStyle = '#e8e4da'), g.fillRect(x - m, Y(3.3), m * 2, m * 0.62); (g.strokeStyle = '#4a4748'), (g.lineWidth = 5);
  for (let k = 0; k < 7; k++) g.beginPath(), g.moveTo(x + m * (-0.75 + 0.22 * k), Y(2.82)), g.lineTo(x + m * (-0.67 + 0.22 * k), Y(3.12)), g.lineTo(x + m * (-0.6 + 0.22 * k), Y(k % 2 ? 2.82 : 3)), g.stroke();
  (g.fillStyle = '#a9a6a4'), g.fillRect(x - m, Y(2.68), m * 2, m * 2.68), (g.fillStyle = '#23262a'), g.fillRect(x - m * 0.45, Y(2.6), m * 1.4, m * 2.6);
  (g.strokeStyle = 'rgba(190,190,190,.45)'), (g.lineWidth = 1), g.beginPath(); for (let k = 0; k < 40; k++) g.moveTo(x - m * 0.45, Y(0.065 * k)), g.lineTo(x + m * 0.95, Y(0.065 * k)); g.stroke();
  (g.fillStyle = '#8b8d8f'), g.fillRect(x - m * 0.45, Y(1), m * 1.4, 5), g.fillRect(x + m * 0.22, Y(2.6), 5, m * 2.6);
}
/** Lower showroom window: a fireplace, a winged statue and a short column, all of white plaster. */
function show(g, w, h) {
  ground(g, w, h, '#2c3534'), (g.fillStyle = '#54332e'), g.fillRect(0, 0, w * 0.13, h), (g.fillStyle = '#78968c'), g.fillRect(w * 0.13, h * 0.06, w * 0.87, h * 0.05), g.fillRect(0, h * 0.93, w, h * 0.07);
  (g.fillStyle = '#a9bfb5'), g.fillRect(w * 0.48, h * 0.24, w * 0.4, h * 0.1), g.fillRect(w * 0.5, h * 0.3, w * 0.36, h * 0.63), (g.fillStyle = '#1b2322'), g.fillRect(w * 0.59, h * 0.46, w * 0.18, h * 0.47);
  (g.fillStyle = '#e6ebe4'), g.fillRect(w * 0.16, h * 0.84, w * 0.17, h * 0.1), g.beginPath(), g.moveTo(w * 0.2, h * 0.84), g.lineTo(w * 0.21, h * 0.5), g.lineTo(w * 0.26, h * 0.46), g.lineTo(w * 0.37, h * 0.42), g.lineTo(w * 0.28, h * 0.58), g.lineTo(w * 0.3, h * 0.84), g.fill();
  g.fillRect(w * 0.91, h * 0.5, w * 0.05, h * 0.44), g.fillRect(w * 0.89, h * 0.46, w * 0.09, h * 0.05);
}
/** The grey wall of the side street, 6.7 m by 5.4 m, with the way up to the flats. */
function stairs(g, w, h) {
  const m = w / 6.7, Y = (y) => h - y * m, x = m * 3, a = m * 1.12; ground(g, w, h, '#8e8b8a');
  (g.fillStyle = '#5f5d5e'); for (let y = 0.55; y < 5.2; y += 0.55) g.fillRect(0, Y(y), w, 3);
  const hole = (r, col) => { (g.fillStyle = col), g.beginPath(), g.moveTo(x - r, h), g.lineTo(x - r, Y(3.4)), g.arc(x, Y(3.4), r, Math.PI, 0), g.lineTo(x + r, h), g.fill(); };
  hole(a * 1.32, '#dcd9d3'), hole(a * 1.16, '#aaa7a2'), hole(a * 1.1, '#e6e3dd'), hole(a, '#6f5f50');
  (g.fillStyle = '#2a2522'), g.fillRect(x - a * 0.7, Y(4), a * 1.4, m * 1.7), (g.strokeStyle = '#a58a68'), (g.lineWidth = 4), g.strokeRect(x - a * 0.45, Y(3.9), a * 0.45, m * 1.55), g.strokeRect(x, Y(3.9), a * 0.45, m * 1.55);
  for (let k = 0; k < 12; k++) { const y = 2.35 * (1 - k / 12), half = a * (0.7 + 0.3 * (k / 11)); (g.fillStyle = '#c9b195'), g.fillRect(x - half, Y(y), half * 2, m * 0.2), (g.fillStyle = '#8c7760'), g.fillRect(x - half, Y(y) + m * 0.13, half * 2, 3); }
}
const back = '#e4dfd2', ink = '#45464a';
const strokes = (g, x, y, n, step, high, thick) => { (g.strokeStyle = ink), (g.lineWidth = thick), g.beginPath(); for (let k = 0; k < n; k++) g.moveTo(x + k * step, y + high), g.lineTo(x + (k + 0.38) * step, y), g.lineTo(x + (k + (k % 2 ? 0.5 : 0.75)) * step, y + high); g.stroke(); };
function works(g, w, h) { ground(g, w, h, back), says(g, 'ΔΟΜΗΣΗ', w / 2, h * 0.24, w * 0.5, 'slab', h * 0.23, ink), says(g, 'ΣΥΓΧΡΟΝΩΝ ΚΤΙΡΙΩΝ', w / 2, h * 0.53, w * 0.94, 'slab', h * 0.25, ink), says(g, 'ΜΕΛΕΤΗ • ΚΑΤΑΣΚΕΥΗ • ΕΠΙΒΛΕΨΗ', w / 2, h * 0.8, w * 0.84, 'slab', h * 0.13, ink); }
function spiral(g, w, h) { ground(g, w, h, '#b79a9b'); (g.strokeStyle = '#e2cfcd'), (g.lineWidth = w * 0.06), g.beginPath(); for (let t = 0; t < 13; t += 0.2) g.lineTo(w / 2 + Math.cos(t) * w * 0.025 * t, h / 2 + Math.sin(t) * h * 0.025 * t); g.stroke(); }
// The big line is somebody's surname: unreadable strokes in its place.
function plaster(g, w, h) { ground(g, w, h, back), strokes(g, w * 0.05, h * 0.12, 8, w * 0.115, h * 0.46, h * 0.075), says(g, 'ΚΑΤΑΣΚΕΥΕΣ ΑΠΟ ΓΥΨΟ ΚΑΙ ΤΣΙΜΕΝΤΟ', w / 2, h * 0.8, w * 0.92, 'slab', h * 0.17, ink); }
// The slanted logo reads as either NAMA or ΛΑΜΑ, so only its shape is drawn.
function slant(g, w, h) {
  ground(g, w, h, back), (g.strokeStyle = ink), (g.lineWidth = h * 0.085), (g.lineJoin = 'bevel'); const P = (x, y) => [w * x, h * y];
  for (const l of [[[0.03, 0.7], [0.2, 0.16], [0.27, 0.68], [0.42, 0.16], [0.5, 0.68]], [[0.33, 0.7], [0.42, 0.42]], [[0.53, 0.7], [0.61, 0.16], [0.68, 0.6], [0.76, 0.16], [0.95, 0.7]], [[0.74, 0.7], [0.79, 0.45]]]) { g.beginPath(); for (const [x, y] of l) g.lineTo(...P(x, y)); g.stroke(); }
  (g.fillStyle = ink); for (let k = 0; k < 22; k++) g.fillRect(w * (0.05 + 0.041 * k), h * 0.82, w * 0.022, h * 0.08);
}
function craft(g, w, h) {
  ground(g, w, h, back), says(g, 'Scagliolacraft', w * 0.36, h * 0.38, w * 0.68, 'plain', h * 0.42, ink); (g.fillStyle = ink); for (let k = 0; k < 16; k++) if (k % 5 !== 3) g.fillRect(w * (0.05 + 0.04 * k), h * 0.72, w * 0.022, h * 0.1);
  g.beginPath(), g.arc(w * 0.87, h * 0.5, h * 0.36, 0, 7), g.fill(), (g.fillStyle = '#f2efe7'), g.beginPath(), g.arc(w * 0.87, h * 0.5, h * 0.36, -0.8, 2.3), g.fill();
}
const slats = (g, w, h) => { ground(g, w, h, '#2f2e2d'); (g.fillStyle = '#85827c'); for (let y = 2; y < h; y += 9) g.fillRect(0, y, w, 4.5); (g.fillStyle = '#3b3a38'), g.fillRect(w / 2 - 2, 0, 4, h); };

const pillar = (f, a, z) => [[f, a, z, -0.8, 0.45, 0, 0.36, PALE], [f, a + 0.06, z - 0.06, 0.45, 4.95, 0, 0.26, WHITE], [f, a - 0.03, z + 0.03, 4.95, 5.4, 0, 0.36, WHITE]];
const L = 10.79, D = 18.64;
// Slab and parapet are one ring round both streets; the avenue's part takes the corner.
const ring = (y0, y1, o0, o1, col) => [['A', 0, L + o1, y0, y1, o0, o1, col], ['S', 0, D, y0 + 0.01, y1 - 0.01, o0, o1, col]];
const house = {
  name: 'mesogion-h17 plaster', at: AT, seed: 11590, levels: 4, gf: 7, fh: 3.2, back: 0, first: 1, sun: false, paint: 0xc9c7c6, slab: [0.2, OCHRE],
  ring: [[-11.6, -8.2, 2], [-7.8, -11.1, 2], [-9.1, -12.7, 2], [-10.4, -11.7, 2], [-12.8, -15, 0], [-6.6, -19.5, 1], [4.7, -4.6, 1], [-3.4, 2.6, 0]],
  frames: { S: { wall: 5 }, A: { wall: 6 } },
  storeys: { 5: [[D, 'blind']], 6: [[L, 'blind']] },
  plain: [['A', 0, null, -0.8, 7, 0, 0xa5a3a6], ['S', 0, null, -0.8, 7, 0, GREY]],
  panes: [
    ['A', 4.55, 5.2, 3.15, 5.1, 0.05, BIG, SMALL], ['A', 6.1, 9.8, 3.15, 5.1, 0.05, BIG, OFFICE],
    ['S', 0.75, 3.9, 3.15, 5.1, 0.05, BIG, OFFICE], ['S', 0.75, 3.9, 0.45, 2.35, 0.05, BIG, SMALL], ['S', 4.85, 6.15, 3.15, 5.1, 0.05, BIG, OFFICE], ['S', 4.85, 6.15, 0.45, 2.35, 0.05, BIG, SMALL],
    ['S', 13.05, 16.5, 3.15, 5.1, 0.05, BIG, OFFICE, 2], ['S', 13.05, 16.5, 0.6, 2.35, 0.05, BIG, SMALL], ['S', 17.3, 18.2, 0, 2.5, 0.05, DOOR],
    ...[1, 2, 3].flatMap((k) => { const y = 3.8 + 3.2 * k; return [...[1, 4.6, 8].map((u) => ['A', u, u + 1.8, y, y + 2.3, 0.04, WINDOW, 0, 1, k]), ...[1.6, 5.6, 9.8, 14.4].map((u) => ['S', u, u + 1.7, y, y + 2.3, 0.04, WINDOW, 0, 1, k])]; }),
  ],
  boxes: [
    ...pillar('A', 0.05, 0.8), ...pillar('A', 3.75, 4.45), ...pillar('A', 5.27, 6), ...pillar('A', 9.95, L + 0.34), ...pillar('S', 3.98, 4.75), ['S', -0.02, 0.6, 0.45, 4.95, 0, 0.27, WHITE], ['S', -0.02, 0.63, 4.95, 5.39, 0, 0.35, WHITE], ['S', -0.02, 0.66, -0.8, 0.44, 0, 0.35, PALE],
    ['A', 4.5, 5.22, 2.35, 3.15, 0, 0.09, FILM], ['A', 6.05, 9.9, 2.35, 3.15, 0, 0.09, FILM], ['S', 0.7, 3.95, 2.35, 3.15, 0, 0.09, FILM], ['S', 4.8, 6.2, 2.35, 3.15, 0, 0.09, FILM], ['S', 13, 16.55, 2.35, 3.15, 0, 0.09, FILM],
    ['A', 4.5, 9.9, 5.1, 5.38, 0, 0.12, DARK], ['S', 0.7, 6.2, 5.1, 5.38, 0, 0.12, DARK], ['S', 13, 16.55, 5.1, 5.38, 0, 0.12, DARK],
    ['S', 16.9, 18.6, 2.75, 3.1, 0, 0.7, WHITE], ['S', 16.9, 17.2, -0.8, 2.75, 0, 0.15, WHITE], ['S', 18.3, 18.6, -0.8, 2.75, 0, 0.15, WHITE],
    ['A', 4.4, 5.25, 0.02, 0.6, 0.38, 0.72, 0xe2e1dc],
    ...ring(5.4, 5.62, 0, 1.2, DARK), ...ring(5.62, 7, 0, 1.3, BAND), ...ring(7, 7.14, 0, 1.38, GREY),
    ...ring(10, 10.22, 0, 1.3, OCHRE), ...ring(10.22, 11.2, 1.18, 1.3, OCHRE), ...ring(13.2, 13.42, 0, 1.3, OCHRE), ...ring(13.42, 14.4, 1.18, 1.3, OCHRE), ...ring(16.45, 16.85, 0, 1.5, 0xb99a7c),
  ],
  rounds: [['A', 1.05, 0.2, 0.19, 0, 2.7, 0x6f5450], ['A', 3.5, 0.2, 0.19, 0, 2.7, 0x6f5450], ['A', 1.05, 0.2, 0.25, 2.7, 3.2, 0xbfa58a], ['A', 3.5, 0.2, 0.25, 2.7, 3.2, 0xbfa58a]],
  rails: [['A', 0, L, 16.85, 0.9, 0.3, 'bars', 0x74527a], ['S', 0, D, 16.85, 0.9, 0.3, 'bars', 0x74527a], ['S', 0.9, 2, 0, 0.9, 1.4, 'bars', 0x55565a]],
  cloths: [['A', 0.3, 5.4, 13.15, 1.5, 1.05, 0xc99c4a], ['A', 5.6, 11.4, 13.15, 1.5, 1.05, 0xc99c4a], ['S', 0.1, 4.2, 13.15, 1.5, 1.05, 0xc99c4a], ['S', 4.4, 8.6, 13.15, 1.5, 1.05, 0xc99c4a]],
  boards: [
    ...[['A', 0.11, 0.74], ['A', 3.81, 4.39], ['A', 5.33, 5.94], ['A', 10.01, 11.02], ['S', 4.04, 4.69], ['S', -0.2, 0.54]].map(([f, a, z]) => [f, a, z, 0.45, 5.38, 0.385, 'flute']),
    ['A', 0.83, 3.72, 0, 5.39, 0.04, 'arch', 0.08], ['A', 6.1, 9.8, 0.45, 2.35, 0.05, 'show', 0.25], ['A', 4.55, 5.2, 0.45, 2.35, 0.05, 'shelf', 0.2], ['S', 6.25, 12.95, 0, 5.39, 0.04, 'stairs'],
    ['A', 0.3, 4.3, 5.72, 6.94, 1.32, 'works', 0.05], ['A', 5, 6, 5.8, 6.85, 1.33, 'spiral'], ['A', 6.6, 11.6, 5.72, 6.94, 1.32, 'plaster', 0.05], ['S', -0.6, 3, 5.72, 6.94, 1.32, 'slant', 0.05], ['S', 5, 9.6, 5.72, 6.94, 1.32, 'craft', 0.05],
    ...[[0.2, 3.6], [3.8, 7.2], [7.4, 10.8]].map(([a, z]) => ['A', a, z, 7.15, 9.98, 1.2, 'slats']), ...[[1.6, 5], [7.6, 11.4], [14, 16.4]].map(([a, z]) => ['S', a, z, 7.15, 9.98, 1.2, 'slats']),
  ],
  pictures: {
    flute: [64, 480, flute], arch: [319, 593, arch], show: [407, 209, show], stairs: [570, 459, stairs], works: [440, 134, works], spiral: [90, 95, spiral], plaster: [550, 134, plaster], slant: [396, 134, slant], craft: [506, 134, craft], slats: [200, 170, slats],
    shelf: [72, 209, (g, w, h) => { ground(g, w, h, '#6f8f86'); (g.fillStyle = '#d5e9de'); for (const y of [0.3, 0.62, 0.95]) g.fillRect(0, h * y, w, 5), g.fillRect(w * 0.4, h * (y - 0.17), w * 0.25, h * 0.17); }],
  },
  street: [2, 4.3, 6.7, 9.1].map((u) => ['bollard', 'A', u, 2.2]),
  glows: [['A', 8, 1.4, 3, 2.4, 2.2, 1.2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '32_18': { 11590: house } };
