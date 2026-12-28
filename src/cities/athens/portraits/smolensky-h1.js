// Σμολένσκη, the bookshop on the corner. Mapillary 1616816305363046, 322810266585629, 114086264469215, 5244372945614818 and 118077384034987 (April 2022).
// The photographs taken close by lie some 4 m off the map; the one from across the crossing fits it, and the measures go by that one.
// The map has 19.6 m, but the photographs show three storeys with windows over the arcade and one more standing back.
import { BIG, DOOR, OFFICE, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [473, -1136];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const OCHRE = '#c08f3e', INK = '#33200f';

function marble(g, w, h) {
  ground(g, w, h, '#5b5453'); const r = dice(9);
  for (let k = 0; k < 16; k++) { (g.strokeStyle = k % 3 ? 'rgba(30,26,28,.4)' : 'rgba(190,180,176,.2)'), (g.lineWidth = 1 + 2 * r()), g.beginPath(); let x = w * r(), y = h * r(); g.moveTo(x, y); for (let j = 0; j < 4; j++) g.lineTo((x += w * 0.3 * (r() - 0.4)), (y += h * 0.07 * r())); g.stroke(); }
}
function posters(g, w, h) {
  marble(g, w, h); const r = dice(23);
  for (let k = 0; k < 11; k++) { const x = w * (0.05 + 0.4 * r()), y = h * (0.52 + 0.36 * r()), a = w * (0.25 + 0.25 * r()), b = h * (0.03 + 0.07 * r()); (g.fillStyle = ['#c9c4bc', '#b8a9ab', '#d6d2ca'][k % 3]), g.fillRect(x, y, a, b), (g.fillStyle = 'rgba(50,45,50,.6)'); for (let j = 1; j < 4; j++) g.fillRect(x + a * 0.12, y + (b * j) / 4, a * 0.7 * r(), 2); }
}
const wood = (g, x, y, w, h) => { (g.fillStyle = '#3d241b'), g.fillRect(x, y, w, h), (g.fillStyle = '#241410'); for (let k = x; k < x + w; k += 8) g.fillRect(k, y, 2, h); };
/** Shop window of the arcade, 5 m high: wooden slats, the sign, a pale blind half down, and the books. */
const books = (lines, seed) => (g, w, h) => {
  const Y = (y) => h * (1 - y / 5), r = dice(seed); ground(g, w, h, '#2a2322'), wood(g, 0, 0, w, Y(3.5));
  (g.fillStyle = OCHRE), g.fillRect(0, Y(3.55), w, Y(2.8) - Y(3.55)), (g.strokeStyle = '#7c5520'), (g.lineWidth = 3), g.strokeRect(2, Y(3.55) + 2, w - 4, Y(2.8) - Y(3.55) - 4);
  for (const [text, y, size] of lines) says(g, text, w / 2, Y(y), w * 0.92, 'slab', (size * h) / 5, INK);
  (g.fillStyle = '#928a7f'), g.fillRect(w * 0.03, Y(2.76), w * 0.94, Y(1.45) - Y(2.76)), (g.fillStyle = '#171313'), g.fillRect(w * 0.03, Y(1.45), w * 0.94, Y(0.65) - Y(1.45));
  for (let row = 0; row < 2; row++) for (let x = w * 0.05; x < w * 0.92;) { const a = 8 + 12 * r(); (g.fillStyle = ['#8e3029', '#c9bda5', '#41586b', '#a98341', '#d8d2c6', '#5b3a34'][Math.floor(6 * r())]), g.fillRect(x, Y(1.22 - 0.3 * row), a, h * 0.045), (x += a + 3); }
  (g.fillStyle = '#4a2a1f'), g.fillRect(0, Y(0.62), w, h), (g.fillStyle = '#5b5453'), g.fillRect(0, Y(0.25), w, h);
};
function entrance(g, w, h) {
  const Y = (y) => h * (1 - y / 5); ground(g, w, h, '#6d5a4c');
  (g.fillStyle = '#2a1815'), g.fillRect(w * 0.03, Y(4.8), w * 0.94, Y(2.75) - Y(4.8)), (g.fillStyle = '#8d8172'), g.fillRect(w * 0.08, Y(4.68), w * 0.6, Y(2.87) - Y(4.68)), (g.fillStyle = '#756a5e'), g.fillRect(w * 0.72, Y(4.68), w * 0.21, Y(2.87) - Y(4.68));
  (g.fillStyle = 'rgba(50,40,34,.3)'); for (let x = w * 0.1; x < w * 0.92; x += 11) g.fillRect(x, Y(4.68), 4, Y(2.87) - Y(4.68));
  for (const [x, a] of [[0.04, 0.5], [0.64, 0.32]]) (g.fillStyle = '#3f1a1c'), g.fillRect(w * x, Y(2.3), w * a, Y(0.05) - Y(2.3)), (g.fillStyle = '#231012'), g.fillRect(w * (x + a / 2), Y(2.3), 3, Y(0.05) - Y(2.3));
}
function awning(g, w, h) { ground(g, w, h, '#33363c'), says(g, 'ΠΝΕΥΜΑΤΙΚΗ ΕΣΤΙΑ', w / 2, h * 0.4, w * 0.86, 'slab', h * 0.3, '#e4e2dc'), says(g, 'ΒΙΒΛΙΟΠΩΛΕΙΟ - ΕΚΔΟΣΕΙΣ «ΥΠΑΚΟΗ»', w / 2, h * 0.75, w * 0.9, 'plain', h * 0.17, '#e4e2dc'); }
function fringe(g, w, h) { wood(g, 0, 0, w, h); for (let k = 0; k < 14; k++) (g.fillStyle = k % 2 ? '#d5cdbf' : '#6b3a2c'), g.fillRect((w * k) / 14, h * 0.1, w / 14, h * 0.4), g.beginPath(), g.arc((w * (k + 0.5)) / 14, h * 0.5, w / 28, 0, Math.PI), g.fill(); }
function shutter(g, w, h) {
  ground(g, w, h, '#b9b2a5'), (g.fillStyle = '#958e82'); for (let y = h * 0.24; y < h; y += 8) g.fillRect(0, y, w, 2);
  (g.fillStyle = OCHRE), g.fillRect(0, 0, w, h * 0.23); says(g, 'ΒΙΒΛΙΟΠΩΛΕΙΟΝ - ΕΚΔΟΣΕΙΣ', w / 2, h * 0.06, w * 0.9, 'slab', h * 0.05, INK), says(g, 'Ορθόδοξα Βιβλία - Εκθέματα', w / 2, h * 0.155, w * 0.86, 'slab', h * 0.05, INK);
}
/** What is written there is politics and names: only strokes. */
const scrawl = (back, cols, seed) => (g, w, h) => {
  ground(g, w, h, back); const r = dice(seed); g.lineCap = 'round';
  for (let k = 0; k < 15; k++) { (g.strokeStyle = cols[k % cols.length]), (g.lineWidth = 2 + 4 * r()), g.beginPath(); let x = w * (0.06 + 0.8 * r()), y = h * (0.2 + 0.6 * r()); g.moveTo(x, y); for (let j = 0; j < 4; j++) g.quadraticCurveTo(x + 24 * (r() - 0.5), y + h * 0.4 * (r() - 0.5), (x += 14 * r()), (y += h * 0.3 * (r() - 0.5))); g.stroke(); }
};
function fan(g, w, h) { ground(g, w, h, '#d3cec2'), (g.fillStyle = '#35363a'), g.beginPath(), g.arc(w * 0.4, h / 2, h * 0.38, 0, 7), g.fill(), (g.strokeStyle = '#8d8c88'), (g.lineWidth = 2); for (const k of [0.14, 0.24, 0.33]) g.beginPath(), g.arc(w * 0.4, h / 2, h * k, 0, 7), g.stroke(); }

const SAND = 0xa8957b, WARM = 0xc6ae83, MARBLE = 0x5b5453, EDGE = 0xcbbfa6, TEAL = 0x27443d, IRON = 0xcfc8b8;
const floor = [5, 8.1, 11.2];
const house = {
  name: 'smolensky-h1 bookshop', at: AT, seed: 2944, levels: 5, gf: 5, fh: 3.1, back: 1, first: 1, paint: SAND, slab: [0.2, EDGE],
  flats: { rail: 'bars', iron: IRON, cloth: false },
  worn: 0.6,
  ring: [[-3.9, 14.4, 0], [-9.6, 5.1, 1], [-0.5, -1, 1], [0.7, 1.5, 1], [3.9, 0.1, 1], [10.7, 11.1, 0], [2.1, 15.8, 2], [-0.1, 11.7, 2]],
  frames: { N: { wall: 1 }, C: { wall: 2 }, K: { wall: 3 }, E: { wall: 4 }, A: { wall: 1, from: [0, -2.8], to: [10.95, -2.8] }, end: { wall: 1, from: [10.95, -2.8], to: [10.95, 0] } },
  storeys: { 1: [[7.2, 'flats', { tint: WARM }], [10.95, 'blind']], 2: [[2.81, 'blind']], 3: [[3.49, 'blind']], 4: [[5.2, 'blind'], [12.9, 'flats', { tint: WARM }]] },
  plain: [['A', 0, null, -0.8, 5, 0, MARBLE], ['end', 0, null, -0.8, 5, 0, 0xa99a80], ['K', 0, null, -0.8, 5, 0, MARBLE], ['E', 0, null, -0.8, 5, 0, MARBLE]],
  panes: [
    ...floor.flatMap((y, k) => [['K', 1.1, 2.9, y + 0.8, y + 2.5, 0.04, WINDOW, 0, 1, k + 1], ['N', 8.15, 10.2, y + 0.75, y + 2.55, 0.04, WINDOW, 0, 1, k + 1], ['E', 1.5, 3.7, y + 0.75, y + 2.55, 0.04, WINDOW, 0, 1, k + 1]]),
    ['E', 1.5, 5, 1.6, 3.9, 0.04, BIG, OFFICE, 2], ['E', 5.8, 9.1, 1.6, 3.9, 0.04, BIG, OFFICE, 2], ['E', 9.8, 12.2, 0.3, 3.7, 0.04, BIG, SMALL, 2],
  ],
  boxes: [
    ...[[0, 0.6], [5.2, 5.95], [10.2, 10.93]].map(([a, z]) => ['N', a, z, -0.8, 4.98, -0.65, -0.02, MARBLE]),
    ['N', 0, 10.95, 4.55, 5, -0.3, 0, EDGE], ['C', 0, 2.81, 4.55, 4.99, -0.3, 0, EDGE],
    ['K', 3.25, 3.38, 0, 14.3, 0, 0.12, EDGE], ['E', 0.05, 0.18, 0, 14.3, 0, 0.12, EDGE],
    ['N', 7.2, 10.95, 14.1, 14.35, 0, 0.25, EDGE], ['K', 0, 3.49, 14.1, 14.35, 0, 0.25, EDGE], ['E', 0, 5.2, 14.1, 14.35, 0, 0.25, EDGE],
    ['E', 0.3, 1.25, 3.1, 3.8, 0, 0.4, 0xcdc8bc], ['E', 4.9, 5.85, 3.2, 3.9, 0, 0.4, 0xcdc8bc], ['A', 7.2, 7.95, 4, 4.6, 0, 0.35, 0x8b867c],
  ],
  floors: [
    ['N', [[0, 0], [10.95, 0], [10.95, -2.8], [0, -2.8]], 4.96, false, TEAL],
    ...floor.flatMap((y) => [['N', [[0.05, 0.02], [7.15, 0.02], [7.15, 1.05], [0.05, 1.05]], y - 0.23, false, TEAL], ['E', [[5.25, 0.02], [12.85, 0.02], [12.85, 1.05], [5.25, 1.05]], y - 0.23, false, TEAL]]),
  ],
  rails: [['E', 1.5, 5, 1.6, 2.3, 0.14, 'bars', 0x3a2422], ['E', 5.8, 9.1, 1.6, 2.3, 0.14, 'bars', 0x3a2422]],
  cloths: [['K', 0.05, 3.45, 4.15, 0.9, 0.8, 0x33363c], ['E', 5.4, 12.7, 13.9, 1.5, 0.7, 0xcfc6b2], ['N', 0.4, 6.8, 13.9, 1.4, 0.7, 0xc9bfa9]],
  boards: [
    ['A', 0.5, 4.3, 0, 4.95, 0.05, 'hearth', 0.1], ['A', 4.95, 7.15, 0, 4.95, 0.05, 'obey', 0.1], ['A', 7.85, 10.1, 0, 4.95, 0.05, 'entrance'],
    ['N', 0, 0.6, 0, 4.55, 0.01, 'marble'], ['N', 5.2, 5.95, 0, 4.55, 0.01, 'posters'], ['N', 10.2, 10.93, 0, 4.55, 0.01, 'posters'],
    ['K', 0.05, 3.45, 3.37, 4.12, 0.9, 'awning', 0, 'cloth'], ['K', 0.2, 3.2, 4.25, 4.85, 0.05, 'fringe'], ['K', 0.25, 3.2, 0, 3.3, 0.05, 'shutter'],
    ['end', 0.2, 2.1, 0.7, 3, 0.04, 'black'], ['E', 1.5, 5, 0, 1.55, 0.05, 'colours'], ['E', 5.8, 9.1, 0, 1.55, 0.05, 'silver'],
    ['E', 0.32, 1.23, 3.12, 3.78, 0.42, 'fan'], ['E', 4.92, 5.83, 3.22, 3.88, 0.42, 'fan'],
  ],
  pictures: {
    hearth: [418, 545, books([['ΠΝΕΥΜΑΤΙΚΗ ΕΣΤΙΑ', 3.17, 0.42]], 5)], obey: [242, 545, books([['ΒΙΒΛΙΟΠΩΛΕΙΟΝ - ΕΚΔΟΣΕΙΣ', 3.4, 0.2], ['«ΥΠΑΚΟΗ»', 3.18, 0.23], ['Ορθόδοξα Βιβλία - Εκθέματα', 2.95, 0.19]], 31)], entrance: [200, 440, entrance],
    marble: [48, 364, marble], posters: [75, 455, posters], awning: [442, 156, awning], fringe: [240, 48, fringe], shutter: [325, 363, shutter],
    black: [152, 184, scrawl('#a99a80', ['#242326'], 12)], colours: [315, 140, scrawl('#a39d92', ['#2b2b2e', '#8f2f2f', '#2c6c62'], 41)], silver: [297, 140, scrawl('#8f8a84', ['#d2d0cc', '#1f1f22', '#d2d0cc'], 77)], fan: [91, 66, fan],
  },
  glows: [['A', 2.4, 1.2, 3, 2, 1.8, 0.8]],
  street: [
    // the pavement of the map is narrower here than the real one: what stands on it keeps close to the pillars
    ['mulberry', 'N', 7.1, 0.5, 0.6], ['palm', 'N', 1.3, 0.4, 0.4], ['palm', 'N', 2.7, 0.25, 0.4], ['planter', 'N', 4.3, 0.3], ['planter', 'A', 8, 2.4],
    ['bush', 'K', 0.9, 1.9, 0.9], ['orange', 'E', 11.9, 0.8, 0.5],
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '19_22': { 2944: house } };
