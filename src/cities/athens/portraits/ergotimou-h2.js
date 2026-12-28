// Εργοτίμου, the corner house no. 16. Mapillary 1417571845372396 and 320731786934210 (May 2022), 1982316858630345, 698145904576210 and 578142680279839 (February 2022).
// The note for this number spoke of red shutters and a red entrance: that is the next house to the west. The photographs show this one at the crossing, with roller shutters.
import { WINDOW, ground, says } from './draw.js';

const AT = [1250, 413];
const WALL = 0xc6bbab, WHITE = 0xd9d5cb, HOOD = 0x5c5751, PIPE = 0x6d5c50, CREAM = 0xcdbfa8, PALE = 0xe2ded4;
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

function shutter(g, w, h) {
  ground(g, w, h, '#87817a'); (g.fillStyle = '#69645e'); for (let y = 3; y < h; y += 9) g.fillRect(0, y, w, 3);
  (g.fillStyle = '#e9e7e3'), g.fillRect(w * 0.17, h * 0.42, w * 0.66, h * 0.36), g.fillRect(w * 0.44, h * 0.2, w * 0.11, h * 0.16);
  (g.fillStyle = '#b8323a'), g.fillRect(w * 0.46, h * 0.23, w * 0.07, h * 0.08), g.fillRect(w * 0.24, h * 0.73, w * 0.52, 4);
  says(g, 'ΑΠΑΓΟΡΕΥΕΤΑΙ ΤΟ ΠΑΡΚΑΡΙΣΜΑ', w / 2, h * 0.47, w * 0.62, 'plain', h * 0.06, '#b8323a');
  says(g, 'P', w / 2, h * 0.62, w * 0.2, 'plain', h * 0.14, '#222222'), (g.strokeStyle = '#b8323a'), (g.lineWidth = 5), g.beginPath(), g.arc(w / 2, h * 0.615, h * 0.085, 0, 7), g.moveTo(w / 2 - h * 0.06, h * 0.555), g.lineTo(w / 2 + h * 0.06, h * 0.675), g.stroke();
}
function salon(g, w, h) { // the photographs show customers: here only the room
  ground(g, w, h, '#d5cfbd'); const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#7f8074'), f.addColorStop(0.7, '#aaa48e'), f.addColorStop(1, '#8b8169'), (g.fillStyle = f), g.fillRect(8, 8, w - 16, h - 16);
  (g.fillStyle = '#7d8587'), g.fillRect(w * 0.62, h * 0.3, w * 0.35, h * 0.4), (g.fillStyle = '#5f686b'); for (let x = 0; x < 9; x++) for (let y = 0; y < 6; y++) if ((x + y) % 2) g.fillRect(w * (0.62 + 0.039 * x), h * (0.3 + 0.066 * y), w * 0.03, h * 0.05);
  (g.strokeStyle = '#d8b45c'), (g.lineWidth = 7), g.beginPath(), g.arc(w * 0.26, h * 0.4, h * 0.2, 0, 7), g.stroke(), (g.fillStyle = '#e6e8e2'), g.fill();
  for (const x of [0.2, 0.42, 0.74]) (g.fillStyle = '#1d1d1f'), g.fillRect(w * x, h * 0.62, w * 0.1, h * 0.13), g.fillRect(w * (x + 0.045), h * 0.75, w * 0.012, h * 0.13), g.fillRect(w * (x + 0.015), h * 0.87, w * 0.07, h * 0.02);
  (g.fillStyle = '#e8eee6'), g.fillRect(w * 0.52, h * 0.34, w * 0.05, h * 0.16), (g.fillStyle = '#4b9a78'), g.fillRect(w * 0.525, h * 0.36, w * 0.04, h * 0.07);
  (g.fillStyle = '#e4e1d8'), g.fillRect(0, 0, w, 8), g.fillRect(0, h - 9, w, 9), g.fillRect(0, 0, 9, h), g.fillRect(w - 9, 0, 9, h), g.fillRect(w * 0.58, 0, 6, h);
}
function marble(g, w, h) {
  ground(g, w, h, '#a3a6a7'); const r = dice(23);
  for (let k = 0; k < 60; k++) { const x = w * r() * 1.2 - w * 0.1, y = h * r(), l = 20 + 50 * r(); (g.strokeStyle = ['rgba(98,106,112,.45)', 'rgba(205,207,205,.5)', 'rgba(120,126,132,.4)'][k % 3]), (g.lineWidth = 1 + 5 * r()), g.beginPath(), g.moveTo(x, y), g.quadraticCurveTo(x + l * 0.3, y - l * 0.7, x + l * 0.7, y - l), g.stroke(); }
  (g.fillStyle = 'rgba(70,74,78,.5)'); for (let k = 1; k < 5; k++) g.fillRect((w * k) / 5, 0, 1.5, h); g.fillRect(0, h * 0.5, w, 1.5);
}
const grille = (g, w, h) => { ground(g, w, h, '#23282a'); (g.fillStyle = '#7f8987'); for (let x = 4; x < w; x += 11) g.fillRect(x, 0, 3.5, h); for (const y of [0, 0.33, 0.66, 0.97]) g.fillRect(0, h * y, w, 5); };
const louvres = (g, w, h) => { ground(g, w, h, '#8b908f'); for (let k = 0; k < 4; k++) { (g.fillStyle = '#5c6262'); for (let y = 10; y < h - 8; y += 9) g.fillRect((w * k) / 4 + 7, y, w / 4 - 14, 3.5); g.fillRect((w * k) / 4, 0, 2, h); } };
const door = (g, w, h) => { ground(g, w, h, '#8d9494'); (g.strokeStyle = '#6a7071'), (g.lineWidth = 3), g.strokeRect(5, 5, w - 10, h - 5); (g.fillStyle = '#2b3336'), g.beginPath(), g.ellipse(w / 2, h * 0.34, w * 0.17, h * 0.15, 0, 0, 7), g.fill(), g.stroke(); (g.fillStyle = '#d0d0cc'), g.fillRect(w * 0.12, h * 0.55, 12, 4); };
const blind = (g, w, h) => { ground(g, w, h, '#d6cfbf'); (g.fillStyle = '#b5ad9d'); for (let y = 4; y < h; y += 7) g.fillRect(0, y, w, 2); (g.fillStyle = '#8f887b'), g.fillRect(0, 0, 3, h), g.fillRect(w - 3, 0, 3, h), g.fillRect(0, 0, w, 3); };
const plaque = (g, w, h) => { ground(g, w, h, '#2f558f'); (g.fillStyle = '#c9d4e4'); for (const [x, y, a] of [[0.12, 0.25, 0.7], [0.2, 0.6, 0.5]]) g.fillRect(w * x, h * y, w * a, h * 0.12); };
const number = (g, w, h) => { ground(g, w, h, '#27477c'), says(g, '16', w / 2, h * 0.54, w * 0.8, 'plain', h * 0.7, '#eef0f2'); };

const fan = (g, w, h) => { ground(g, w, h, '#dad7ce'); (g.fillStyle = '#4c4f50'), g.beginPath(), g.arc(w * 0.38, h * 0.5, h * 0.38, 0, 7), g.fill(), (g.strokeStyle = '#b9b8b2'), (g.lineWidth = 1.5); for (const k of [0.12, 0.22, 0.31]) g.beginPath(), g.arc(w * 0.38, h * 0.5, h * k, 0, 7), g.stroke(); };

const F = [6.3, 9.3, 12.3];
/** A small balcony of the raised flats: slab, railing in front and at both ends. */
const small = (f, a, z, o = 0.5) => [[f, a, z, 2.95, 3.1, 0, o, WHITE], [f, a, a + 0.04, 3.1, 3.95, 0, o - 0.03, WHITE], [f, z - 0.04, z, 3.1, 3.95, 0, o - 0.03, WHITE]];
const cooler = (f, u, y) => [f, u, u + 0.8, y, y + 0.55, 0.05, 0.38, 0xd6d3ca];
/** The strip of windows by the corner, with white panels between them. */
const strip = (f, a) => [[f, a, a + 1.2, 7.05, 15.0, 0, 0.03, PALE]];
const stripPanes = (f, a) => F.map((y, k) => [f, a + 0.04, a + 1.16, y + 0.95, y + 2.3, 0.05, WINDOW, 0, 1, k + 1]);
const doors = (f, list) => F.flatMap((y, k) => list.map((u) => [f, u, u + 1.9, y + 0.05, y + 2.35, 0.04, WINDOW, 0, 1, k + 1]));

const corner = {
  name: 'ergotimou-h2 corner', at: AT, seed: 28333, levels: 4, gf: 6.3, fh: 3, back: 0, first: 1, sun: true, paint: WALL, slab: [0.25, WHITE],
  ring: [[-7, -0.5, 1], [7.8, 1.1, 1], [6.1, 17.5, 0], [-6.4, 16.2, 2], [-5.6, 9, 2], [-8, 8.7, 0]],
  frames: { N: { wall: 0 }, E: { wall: 1 }, west: { wall: 0, from: [14.5, 1.2], to: [14.5, 0] }, south: { wall: 1, from: [0.05, 0], to: [0.05, 1.2] } },
  storeys: { 0: [[14.93, 'blind']], 1: [[16.49, 'blind']] }, worn: { N: 0.15 },
  plain: [['N', 0, null, -0.8, 6.3, 0, WALL], ['E', 0, null, -0.8, 6.3, 0, WALL]],
  panes: [
    ...stripPanes('N', 1.7), ...stripPanes('E', 13.6), ...doors('N', [4.6, 8.2, 11.8]), ...doors('E', [1.2, 5.2, 9.4]),
    ['E', 8.7, 10.1, 3.6, 5.4, 0.04, WINDOW, 0, 1, 1], ['N', 9.2, 10.4, 3.7, 5.4, 0.04, WINDOW, 0, 1, 1],
  ],
  boxes: [
    ['N', 0.15, 3.85, 2.35, 2.85, 0, 0.42, HOOD], ['N', 3.87, 7.05, 2.37, 2.83, 0, 0.4, 0x625d57], ['N', 7.07, 11.15, 2.35, 2.85, 0, 0.42, HOOD],
    ['N', 0, 0.45, -0.8, 2.35, 0, 0.12, 0x6f6f6e], ['N', 3.65, 3.98, -0.8, 2.35, 0, 0.1, 0x8a837a], ['N', 7.02, 7.2, -0.8, 2.35, 0, 0.1, 0x8a837a], ['N', 11, 11.3, -0.8, 2.35, 0, 0.1, 0x8a837a],
    ['N', 11.2, 14.75, 2.4, 2.88, 0, 0.3, 0xd6cdba], ['N', 11.3, 14.75, 2.9, 3.1, 0, 0.04, 0x6b625c],
    ...small('N', 0.9, 2.7), ...small('N', 7.2, 9.1), ...small('N', 11.8, 13.9),
    cooler('N', 2.75, 4.5), cooler('N', 10.9, 2.92), cooler('E', 5.8, 3.15), cooler('E', 10.2, 4.3), ['N', 3.5, 3.6, 2.85, 6.1, 0, 0.1, PIPE], ['N', 14.72, 14.84, -0.6, 15, 0, 0.12, 0xbdb6aa], ['E', 11.2, 11.3, -0.4, 6.1, 0, 0.13, PIPE],
    ['E', 0, 16.4, 2.86, 2.95, 0, 0.09, 0xc4c4c0], ['E', 3.8, 5.4, 3.02, 3.12, 0, 0.16, WHITE], ['E', 13.3, 14.7, 3.02, 3.12, 0, 0.16, WHITE], ['E', 0.2, 1.5, 3.02, 3.12, 0, 0.16, WHITE],
    ['N', -1.2, 14.5, 6.08, 6.42, 0, 1.2, WHITE], ['E', 0.05, 16.47, 6.08, 6.42, 0, 1.2, WHITE],
    ...F.slice(1).flatMap((y) => [['N', 3.9, 14.5, y - 0.2, y + 0.08, 0, 1.15, WHITE], ['E', 0.05, 12.6, y - 0.2, y + 0.08, 0, 1.15, WHITE]]),
    ...strip('N', 1.7), ...strip('E', 13.6),
    ['N', -0.35, 14.9, 15.1, 15.35, 0, 0.35, WHITE], ['E', 0, 16.47, 15.1, 15.35, 0, 0.35, WHITE],
  ],
  rails: [
    ['N', -1.18, 14.5, 6.42, 0.95, 1.17, 'bars', PALE], ['E', 0.05, 17.66, 6.42, 0.95, 1.17, 'bars', PALE], ['west', 0, 1.2, 6.42, 0.95, 0, 'bars', PALE], ['south', 0, 1.2, 6.42, 0.95, 0, 'bars', PALE],
    ['N', 3.9, 14.5, 9.38, 0.95, 1.12, 'bars', 0x6f4038], ['E', 0.05, 12.6, 9.38, 0.95, 1.12, 'bars', 0x75665c], ['N', 3.9, 14.5, 12.38, 0.95, 1.12, 'bars', PALE], ['E', 0.05, 12.6, 12.38, 0.95, 1.12, 'bars', PALE],
    ['N', 0.9, 2.7, 3.1, 0.85, 0.47, 'bars', PALE], ['N', 7.2, 9.1, 3.1, 0.85, 0.47, 'bars', PALE], ['N', 11.8, 13.9, 3.1, 0.85, 0.47, 'bars', PALE],
    ['E', 3.85, 5.35, 3.12, 0.9, 0.12, 'bars', PALE], ['E', 13.35, 14.65, 3.12, 0.9, 0.12, 'bars', PALE],
  ],
  cloths: [['N', 4.2, 7.3, 9.05, 1.7, 1.1, CREAM], ['N', 7.5, 10.8, 9.05, 1.9, 1.2, CREAM], ['N', 11, 14.3, 9.05, 1.9, 1.2, CREAM], ['E', 7.4, 12.3, 9.05, 1.5, 1, CREAM], ['E', 0.8, 5.6, 12.05, 1.4, 0.7, CREAM]],
  boards: [
    ['N', 0.45, 3.65, 0, 2.35, 0.06, 'shutter'], ['N', 3.98, 7.02, 0, 2.35, 0.06, 'shutter'], ['N', 7.2, 11, 0, 2.35, 0.06, 'shutter'], ['N', 11.32, 14.68, 0, 2.4, 0.06, 'salon', 0.45],
    ['E', 0, 5.5, -0.4, 2.86, 0.03, 'marble'], ['E', 5.5, 11, -0.4, 2.86, 0.03, 'marble'], ['E', 11, 16.47, -0.4, 2.86, 0.03, 'marble'],
    ['E', 3.4, 5.6, 0.1, 1.95, 0.06, 'louvres'], ['E', 6.9, 7.8, 0, 2.3, 0.06, 'door'], ['E', 8.9, 11.1, 0.9, 2.5, 0.06, 'grille'], ['E', 12.2, 14.6, 0.9, 2.5, 0.06, 'grille'],
    ['N', 1.1, 2.2, 3.1, 5.25, 0.04, 'blind'], ['N', 4.35, 5.3, 3.8, 5.25, 0.04, 'blind'], ['N', 7.4, 8.5, 3.1, 5.3, 0.04, 'blind'], ['N', 12.1, 13.5, 3.1, 5.3, 0.04, 'blind'],
    ['E', 0.3, 1.4, 3.12, 5.25, 0.04, 'blind'], ['E', 3.9, 5.3, 3.12, 5.3, 0.04, 'blind'], ['E', 13.4, 14.6, 3.12, 5.3, 0.04, 'blind'],
    ...[['N', 2.75, 4.5], ['N', 10.9, 2.92], ['E', 5.8, 3.15], ['E', 10.2, 4.3]].map(([f, u, y]) => [f, u + 0.02, u + 0.78, y + 0.02, y + 0.53, 0.4, 'fan']),
    ['N', 0.2, 0.7, 3.5, 3.85, 0.05, 'plaque'], ['E', 15.7, 16.25, 3.5, 3.85, 0.05, 'plaque'], ['E', 16.1, 16.35, 2.96, 3.16, 0.12, 'number'],
  ],
  pictures: { shutter: [340, 252, shutter], salon: [364, 260, salon], marble: [330, 196, marble], grille: [200, 134, grille], louvres: [200, 168, louvres], door: [90, 230, door], blind: [100, 180, blind], plaque: [60, 42, plaque], number: [36, 28, number], fan: [76, 52, fan] },
  // Red and white posts keep the kerb before the shutters free.
  rounds: [1.4, 6.5, 10.8].flatMap((u) => [['N', u, 1.85, 0.12, -0.3, 0.06, 0x3a3532], ['N', u, 1.85, 0.05, 0.06, 0.4, 0xc42f2c], ['N', u, 1.85, 0.052, 0.4, 0.52, 0xeae6e0], ['N', u, 1.85, 0.05, 0.52, 0.66, 0xc42f2c], ['N', u, 1.85, 0.052, 0.66, 0.78, 0xeae6e0]]),
  glows: [['N', 13, 1.2, 2.8, 2.4, 1.9, 0.8]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '22_28': { 28333: corner } };
