// Κυψέλης by Φωκίωνος Νέγρη, the open shed beside the grey corner block. Mapillary 439124961593766, 129052796516148 and 129803626226248 (July 2022).
// The notes gave this number to the grey block with the ribbon windows; the photographs show that block on the plot to the left, and on this one a low roof over an open yard.
import { ground, plate } from './draw.js';

const AT = [552, -2883], DEEP = -5.5, TOP = 4.7;
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const grime = (g, w, h, r) => {
  for (let k = 0; k < 26; k++) (g.fillStyle = `rgba(60,54,48,${0.03 + 0.06 * r()})`), g.fillRect(w * r(), h * r() * 0.5, 4 + 30 * r(), h * (0.1 + 0.4 * r()));
  const f = g.createLinearGradient(0, h * 0.8, 0, h); f.addColorStop(0, 'rgba(50,44,38,0)'), f.addColorStop(1, 'rgba(50,44,38,.5)'), (g.fillStyle = f), g.fillRect(0, h * 0.8, w, h * 0.2);
};
// The tags are partly political, so none of them may be readable.
const scrawl = (g, x, y, wide, high, col, r, thick = 3) => {
  (g.strokeStyle = col), (g.lineWidth = thick), (g.lineJoin = g.lineCap = 'round'), g.beginPath(), g.moveTo(x, y);
  for (let k = 1; k <= 9; k++) g.quadraticCurveTo(x + wide * ((k - r()) / 9), y - high * r(), x + (wide * k) / 9, y - high * r());
  g.stroke();
};
const blob = (g, x, y, a, b, tilt, fill, edge) => { g.beginPath(), g.ellipse(x, y, a, b, tilt, 0, 7), (g.fillStyle = fill), g.fill(), (g.strokeStyle = edge), (g.lineWidth = 6), g.stroke(); };

// Under the roof the photographs show everything in deep shade, which the light of the game does not give.
const shaded = (draw) => (g, w, h) => { draw(g, w, h); const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, 'rgba(34,30,28,.5)'), f.addColorStop(1, 'rgba(34,30,28,.2)'), (g.fillStyle = f), g.fillRect(0, 0, w, h); };

function back(g, w, h) {
  const m = w / 7.04, Y = (y) => h - y * m, r = dice(7); ground(g, w, h, '#a5a29b');
  (g.fillStyle = '#8e8b85'), g.fillRect(0, 0, w, Y(3.75)), g.fillRect(m * 1.05, 0, m * 0.12, h); grime(g, w, h, r);
  for (const [k, y] of [2.75, 2.4, 2.05, 1.7].entries()) scrawl(g, m * 0.15, Y(y), m * 0.8, m * 0.24, k ? '#a8323a' : '#2b2a2c', r);
  blob(g, m * 2.1, Y(1.6), m * 0.62, m * 1.05, 0.25, '#77746c', '#1d1c1c'), blob(g, m * 2.45, Y(1.5), m * 0.42, m * 0.8, 0.3, '#c9b13c', '#1d1c1c');
  blob(g, m * 3.5, Y(1.6), m * 0.36, m * 0.95, -0.12, '#d2b63a', '#1d1c1c'), blob(g, m * 4.2, Y(1.4), m * 0.34, m * 0.75, 0.1, '#b9bcb8', '#1d1c1c');
  (g.fillStyle = '#33211f'), g.fillRect(m * 2.7, Y(2.2), m * 0.62, m * 0.85);
  blob(g, m * 5.1, Y(1.75), m * 0.5, m * 0.95, 0.35, '#dcd9d2', '#1d1c1c'), blob(g, m * 5.75, Y(1.35), m * 0.4, m * 0.75, -0.3, '#d8a0ac', '#1d1c1c');
  for (const [x, y] of [[4.95, 2.3], [5.3, 2.05], [4.9, 1.75], [5.25, 1.45], [4.95, 1.15], [5.8, 1.6]]) blob(g, m * x, Y(y), m * 0.11, m * 0.11, 0, '#b5322c', '#7d1f1c');
  (g.fillStyle = '#6a2422'), g.fillRect(m * 5.5, Y(2.95), m * 0.9, m * 0.26), (g.fillStyle = '#c8c1b4'), g.fillRect(m * 5.56, Y(2.89), m * 0.78, m * 0.14);
  scrawl(g, m * 1.4, Y(0.35), m * 1.2, m * 0.2, '#2b2a2c', r), scrawl(g, m * 4.4, Y(0.35), m * 1.5, m * 0.24, '#37343a', r);
}
function posters(g, w, h) {
  const m = w / 5.5, Y = (y) => h - y * m, r = dice(23); ground(g, w, h, '#8d8a83');
  (g.fillStyle = '#b8964a'), g.fillRect(0, Y(4.5), w, m * 1.65);
  for (let k = 0; k < 4; k++) (g.fillStyle = '#25231f'), g.fillRect(m * (0.1 + 1.37 * k), Y(4.4), m * 1.25, m * 0.75), (g.fillStyle = k % 2 ? '#6d5a34' : '#39332a'), g.fillRect(m * (0.1 + 1.37 * k), Y(3.4), m * 1.25, m * 0.48);
  (g.fillStyle = '#5b2220'), g.fillRect(0, Y(2.85), w, m * 2.2);
  for (let k = 0; k < 44; k++) { const x = w * r(), y = Y(0.95 + 1.1 * r()); (g.fillStyle = ['#c9c2b5', '#a83a33', '#b9b2a6', '#8f4a3e', '#d6d0c4'][k % 5]), g.fillRect(x, y, m * 0.34, m * 0.46), (g.fillStyle = 'rgba(40,34,34,.55)'); for (let j = 0; j < 3; j++) g.fillRect(x + 4, y + 7 + 10 * j, m * (0.12 + 0.12 * r()), 3); }
  blob(g, m * 0.7, Y(1.15), m * 0.5, m * 0.45, 0, '#cdb93f', '#1f1d1d'), (g.fillStyle = '#b3afa6'), g.fillRect(0, Y(0.65), w, m * 0.65); grime(g, w, h, r);
  scrawl(g, m * 0.6, Y(0.3), m * 1.2, m * 0.2, '#4d8b86', r), scrawl(g, m * 2.4, Y(0.3), m * 2.2, m * 0.22, '#5d2430', r);
}
function orange(g, w, h) {
  const m = w / 5.5, Y = (y) => h - y * m, r = dice(41); ground(g, w, h, '#9b9891'); grime(g, w, h, r);
  scrawl(g, m * 0.8, Y(2.85), m * 1, m * 0.3, '#2b2a2c', r, 4);
  for (const pass of [['#2a211c', 0.52], ['#c98324', 0.34]]) {
    (g.strokeStyle = pass[0]), (g.lineWidth = m * pass[1]), (g.lineJoin = g.lineCap = 'round');
    for (const line of [[[0.7, 1.2], [1.2, 2.2], [1.5, 1.3], [1.9, 2.1]], [[2.3, 1.1], [2.2, 2], [2.8, 2.3], [3, 1.5], [2.5, 1.3]], [[3.4, 2], [3.9, 1.1], [4.3, 2.2], [4.6, 1.3], [4, 1.6]]]) { g.beginPath(), g.moveTo(m * line[0][0], Y(line[0][1])); for (let k = 1; k < line.length; k++) { const [a, b] = line[k - 1], [x, y] = line[k]; g.quadraticCurveTo(m * (a + 0.3), Y(b + 0.25), m * x, Y(y)); } g.stroke(); }
  }
  scrawl(g, m * 2, Y(0.45), m * 2.6, m * 0.35, '#2b2a2c', r, 4);
}
function bills(g, w, h) {
  ground(g, w, h, '#aaa7a0'); const r = dice(5);
  for (const [y, tall] of [[0.02, 0.4], [0.45, 0.33]]) { (g.fillStyle = '#d9d7d0'), g.fillRect(w * 0.12, h * y, w * 0.74, h * tall), (g.fillStyle = 'rgba(50,60,90,.6)'); for (let k = 0; k < 9; k++) g.fillRect(w * 0.2, h * (y + 0.04 + (tall - 0.08) * (k / 9)), w * (0.2 + 0.38 * r()), 3); }
  scrawl(g, w * 0.1, h * 0.95, w * 0.75, h * 0.1, '#26252a', r);
}
function red(g, w, h) { ground(g, w, h, '#b9b6af'); const r = dice(11); for (let k = 0; k < 6; k++) scrawl(g, w * 0.12, h * (0.17 + 0.155 * k), w * 0.72, h * 0.11, '#b23a34', r); }

const GREY = 0xa9a69f, PALE = 0xb9b6af, SLAB = 0xc0bdb5;
const shed = {
  name: 'kypselis-fokionos-h8 shed', at: AT, seed: 31925, levels: 1, gf: 4.72, fh: 3, back: 0, first: 9, sun: false, paint: GREY, slab: [0.2, SLAB],
  ring: [[13.9, 10.7, 2], [9, 16.4, 0], [2.8, 11.1, 2], [1.9, 10.5, 0], [-4.2, 5.2, 1], [0.7, -0.4, 0]],
  frames: { K: { wall: 4 }, B: { wall: 4, from: [0.2, DEEP], to: [7.24, DEEP] }, L: { wall: 4, from: [0.2, 0], to: [0.2, DEEP] }, R: { wall: 4, from: [7.24, DEEP], to: [7.24, 0] } },
  storeys: { 4: [[7.44, 'blind']] },
  plain: [['B', 0, null, -0.8, 4.72, 0, GREY], ['L', 0, null, -0.8, 4.72, 0, GREY], ['R', 0, null, -0.8, 4.72, 0, GREY]],
  boxes: [
    ['K', 0, 0.75, -0.8, TOP, -0.45, 0, GREY], ['K', 6.95, 7.44, -0.8, TOP, -0.45, 0, PALE],
    ['K', 0, 7.44, TOP, 5.3, -0.3, 0.3, SLAB], ['K', 0, 7.44, 5.3, 5.4, -0.6, 0.38, 0x46382f],
    ['K', 0.2, 7.24, -0.8, 0.03, DEEP, -0.02, 0x6b665f],
    ['K', 0.2, 7.24, 4.35, TOP, -3, -2.7, 0x8b8882],
  ],
  floors: [['K', [[0, 0], [7.44, 0], [7.44, DEEP], [0, DEEP]], TOP - 0.02, false, 0x77746e]],
  boards: [
    ['B', 0.02, 7.02, 0, 4.66, 0.04, 'kypselis-fokionos-h8 back'], ['L', 0.46, 5.48, 0, 4.66, 0.04, 'kypselis-fokionos-h8 posters'], ['R', 0.02, 5.04, 0, 4.66, 0.04, 'kypselis-fokionos-h8 orange'],
    ['K', 0.08, 0.68, 0.45, 2.45, 0.03, 'kypselis-fokionos-h8 bills'], ['K', 0.1, 0.65, 3.6, 3.95, 0.04, 'kypselis-fokionos-h8 name'], ['K', 6.98, 7.41, 0.5, 2.3, 0.03, 'kypselis-fokionos-h8 red'],
  ],
  pictures: {
    'kypselis-fokionos-h8 back': [634, 422, shaded(back)], 'kypselis-fokionos-h8 posters': [495, 422, shaded(posters)], 'kypselis-fokionos-h8 orange': [495, 422, shaded(orange)],
    'kypselis-fokionos-h8 bills': [78, 260, bills], 'kypselis-fokionos-h8 red': [56, 234, red],
    'kypselis-fokionos-h8 name': plate(110, 70, '#1f3a63', [['ΟΔΟΣ', 0.3, 'plain', 20, '#e8ebee'], ['ΚΥΨΕΛΗΣ', 0.68, 'plain', 24, '#e8ebee']]),
  },
  street: [['clear', 'K', 0.6, 1.6, 1.4, 'stuff'], ['orange', 'K', 3.2, 2.6], ['bollard', 'K', 0.1, 3], ['bollard', 'K', 2.1, 3], ['bollard', 'K', 4.3, 3], ['bollard', 'K', 6.4, 3]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '20_15': { 31925: shed } };
