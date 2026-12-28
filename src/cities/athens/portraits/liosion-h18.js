// Λιοσίων 61, the tyre fitter with the cars for sale. Measured on Mapillary 382333850514705, 435630925002835 and 479176204010376 (February 2022).
// The ground floor lies some 3.5 m behind three clad pillars: hence its own frames. Phone numbers of the signs are left out on purpose.
import { BIG, DOOR, SMALL, ground, plate, says } from './draw.js';

const AT = [-1000, -1782];
const wheel = (g, x, y, r) => { for (const [k, c] of [[1, '#222427'], [0.68, '#b9bcbf'], [0.22, '#3a3c40']]) (g.fillStyle = c), g.beginPath(), g.arc(x, y, r * k, 0, 7), g.fill(); (g.strokeStyle = '#4a4d52'), (g.lineWidth = r * 0.1), g.beginPath(); for (let a = 0; a < 6; a++) g.moveTo(x, y), g.lineTo(x + Math.cos(a * 1.047) * r * 0.62, y + Math.sin(a * 1.047) * r * 0.62); g.stroke(); };
const car = (g, x, y, w, col) => {
  const h = w * 0.42; (g.fillStyle = col), g.beginPath(), g.moveTo(x, y - h * 0.15), g.lineTo(x + w * 0.02, y - h * 0.55), g.lineTo(x + w * 0.24, y - h * 0.62), g.lineTo(x + w * 0.36, y - h), g.lineTo(x + w * 0.74, y - h), g.lineTo(x + w * 0.9, y - h * 0.6), g.lineTo(x + w, y - h * 0.5), g.lineTo(x + w, y - h * 0.15), g.fill();
  (g.fillStyle = '#1d2733'), g.beginPath(), g.moveTo(x + w * 0.3, y - h * 0.62), g.lineTo(x + w * 0.39, y - h * 0.92), g.lineTo(x + w * 0.71, y - h * 0.92), g.lineTo(x + w * 0.83, y - h * 0.62), g.fill(); wheel(g, x + w * 0.21, y - h * 0.14, w * 0.1), wheel(g, x + w * 0.79, y - h * 0.14, w * 0.1);
};
const bike = (g, x, y, w, col) => { wheel(g, x + w * 0.18, y - w * 0.17, w * 0.17), wheel(g, x + w * 0.82, y - w * 0.17, w * 0.17); (g.fillStyle = '#26282b'), g.fillRect(x + w * 0.3, y - w * 0.36, w * 0.36, w * 0.24); (g.fillStyle = col), g.beginPath(), g.moveTo(x + w * 0.12, y - w * 0.6), g.lineTo(x + w * 0.4, y - w * 0.52), g.lineTo(x + w * 0.76, y - w * 0.62), g.lineTo(x + w * 0.62, y - w * 0.32), g.lineTo(x + w * 0.3, y - w * 0.3), g.fill(); };

const RED = '#c8372f';
const band = (g, w, h) => { ground(g, w, h, '#dedcd6'); (g.fillStyle = '#e0a08c'), g.fillRect(0, h * 0.8, w, h * 0.06), (g.fillStyle = RED), g.fillRect(0, h * 0.86, w, h * 0.14); };
const fasciaLeft = (g, w, h) => { band(g, w, h); says(g, 'Cars Moto', w * 0.07, h * 0.45, w * 0.11, 'brush', h * 0.32, '#3b3f36'), wheel(g, w * 0.165, h * 0.44, h * 0.33), car(g, w * 0.27, h * 0.8, w * 0.17, '#2f4483'), car(g, w * 0.49, h * 0.8, w * 0.16, '#777c86'), bike(g, w * 0.7, h * 0.8, w * 0.12, '#33363b'), wheel(g, w * 0.93, h * 0.44, h * 0.36); };
function fasciaRight(g, w, h) {
  band(g, w, h), (g.fillStyle = RED), g.beginPath(), g.moveTo(w * 0.1, h), g.lineTo(w, h * 0.62), g.lineTo(w, h), g.fill();
  says(g, 'Moto', w * 0.03, h * 0.45, w * 0.07, 'brush', h * 0.3, '#3b3f36'), bike(g, w * 0.07, h * 0.82, w * 0.12, '#2f50a8'), says(g, 'ΒΟΥΛΚΑΝΙΖΑΤΕΡ', w * 0.42, h * 0.36, w * 0.39, 'plain', h * 0.44, '#b52a2a', 800), says(g, 'Liosion 61', w * 0.5, h * 0.72, w * 0.18, 'plain', h * 0.2, '#2b2b2b');
  for (const [x, r] of [[0.69, 0.36], [0.79, 0.36], [0.88, 0.32], [0.935, 0.32], [0.985, 0.32]]) wheel(g, w * x, h * 0.46, h * r);
}
/** What hangs on the pillars: tyres in front, cars on the inner side. */
const stack = (cars) => (g, w, h) => { ground(g, w, h, '#dddbd5'), (g.fillStyle = RED), g.fillRect(0, 0, w, h * 0.035), says(g, '61', w * 0.5, h * 0.085, w * 0.8, 'plain', w * 0.5, '#222'); for (let k = 0; k < 7; k++) cars ? car(g, w * 0.08, h * (0.23 + 0.115 * k), w * 0.84, ['#6d3030', '#34508c', '#8b8f94', '#3b4652'][k % 4]) : wheel(g, w * 0.5, h * (0.19 + 0.12 * k), w * 0.4); };
function upright(g, w, h) { ground(g, w, h, RED), (g.fillStyle = '#29407c'), g.fillRect(0, 0, w, h * 0.09), says(g, 'Cars', w * 0.5, h * 0.05, w * 0.9, 'brush', w * 0.42, '#fff'); [...'ΒΟΥΛΚΑΝΙΖΑΤΕΡ'].forEach((c, k) => says(g, c, w * 0.5, h * (0.135 + 0.068 * k), w * 0.8, 'plain', h * 0.066, '#f4f0ea', 800)); }
const hoarding = (text, right) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#1d3f78'), f.addColorStop(0.45, '#1e7f9f'), f.addColorStop(1, '#2fa3ab'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  says(g, text, w * 0.5, h * 0.15, w * 0.86, 'plain', h * 0.17, '#eef2f2'), says(g, 'Cars', w * 0.45, h * 0.43, w * 0.3, 'brush', h * 0.32, '#f2f4f2');
  car(g, w * 0.03, h * 0.86, w * 0.24, right ? '#d9dbdc' : '#b3252b'), car(g, w * 0.24, h * 0.76, w * 0.19, right ? '#b3252b' : '#d9dbdc'), right ? bike(g, w * 0.74, h * 0.84, w * 0.2, '#25282c') : car(g, w * 0.68, h * 0.84, w * 0.28, '#3a3f43');
};
const strip = (g, w, h) => { ground(g, w, h, '#c4322f'), (g.fillStyle = '#e8e4de'), g.fillRect(0, 0, w * 0.62, h), (g.fillStyle = RED), g.fillRect(0, h * 0.82, w * 0.62, h * 0.18), g.save(), g.transform(1.75, 0, -0.35, 1, w * 0.32, h * 0.46), says(g, 'FM CARS', 0, 0, w * 0.33, 'plain', h * 0.92, '#26356f', 900), g.restore(); (g.fillStyle = '#eed9d2'); for (let k = 0; k < 7; k++) g.fillRect(w * (0.67 + 0.042 * k), h * 0.36, w * 0.028, h * 0.28); };
const poster = (g, w, h) => { ground(g, w, h, '#e6e2dc'), (g.fillStyle = '#c42a2c'), g.fillRect(w * 0.06, h * 0.04, w * 0.88, h * 0.92), says(g, 'FM', w * 0.52, h * 0.3, w * 0.7, 'brush', h * 0.3, '#f3e6df'); (g.fillStyle = '#f0d9d0'); for (let k = 0; k < 3; k++) g.fillRect(w * 0.24, h * (0.55 + 0.11 * k), w * 0.52, h * 0.05); };

const floor = [5.5, 8.45, 11.4, 14.35, 17.3], PALE = 0xcdc7ba, BLUE = 0x5f6b80, WHITE = 0xd9d8d2, STONE = 0x9c968b, FRAME = 0xcbc7be;
// The panels of the first two storeys are pale on the left half, and blue everywhere else.
const balcony = floor.flatMap((y, k) => [
  ['N', 0.5, 11.8, y - 0.28, y + 0.05, 1.4, 1.45, 0xd2cec4],
  ['N', 0.5, 6.1, y + 0.36, y + 0.66, 1.36, 1.4, k < 2 ? 0xc9ced2 : BLUE], ['N', 6.1, 11.8, y + 0.36, y + 0.66, 1.36, 1.4, BLUE],
  ...[0.16, 0.8, 0.98].map((a) => ['N', 0.5, 11.8, y + a, y + a + 0.045, 1.35, 1.41, WHITE]),
  ...[0.5, 11.75].flatMap((u) => [['N', u, u + 0.05, y + 0.36, y + 0.66, 0, 1.36, BLUE], ['N', u, u + 0.05, y + 0.98, y + 1.025, 0, 1.35, WHITE]]),
  ...[0.5, 2.4, 4.25, 6.1, 8, 9.9, 11.75].map((u) => ['N', u, u + 0.045, y + 0.05, y + 1, 1.32, 1.36, WHITE]),
]);
const tyres = {
  name: 'liosion-h18 tyres', at: AT, seed: 27110, style: 0, levels: 6, gf: 5.5, fh: 2.95, back: 1, first: 1, sun: false, paint: 0xcfc1aa, slab: [0.24, PALE],
  flats: { rail: 'none', cloth: false },
  ring: [[-12.1, -8.1, 0], [-2.4, -10.2, 1], [0.2, 1.8, 0], [-9.5, 3.5, 2]],
  frames: {
    N: { wall: 1 }, A: { wall: 1, from: [0, -3.5], to: [12.28, -3.5] }, L: { wall: 1, from: [0, 0], to: [0, -3.5] }, R: { wall: 1, from: [12.28, -3.5], to: [12.28, 0] },
    PL: { wall: 1, from: [0.5, 0], to: [0.5, -0.5] }, PC: { wall: 1, from: [6.65, 0], to: [6.65, -0.5] }, PR: { wall: 1, from: [11.78, -0.5], to: [11.78, 0] },
  },
  storeys: { 1: [[0.5, 'blind'], [6.1, 'flats', { deep: 1.4 }], [11.8, 'flats', { deep: 1.4 }], [12.28, 'blind']] },
  worn: { N: 0.4 },
  plain: [['A', 0, null, -0.8, 5.5, 0, STONE], ['L', 0, null, -0.8, 5.5, 0, 0xb4aea2], ['R', 0, null, -0.8, 5.5, 0, 0xb4aea2]],
  panes: [['A', 1.8, 5.6, 0, 2.95, 0.05, BIG, SMALL, 2], ['A', 6, 7.7, 0, 2.9, 0.05, DOOR], ['A', 8.95, 11.75, 0, 2.95, 0.05, BIG, SMALL, 2]],
  boxes: [
    ['N', 0, 0.5, -0.8, 4.55, -0.5, 0, FRAME], ['N', 6.2, 6.65, -0.8, 4.55, -0.5, 0, 0xb5352e], ['N', 11.78, 12.28, -0.8, 4.55, -0.5, 0, FRAME],
    ['N', 0, 12.28, 4.55, 5.5, -0.3, 0, FRAME],
    ...[[1.55, 1.8], [5.6, 5.85], [8.7, 8.95], [11.75, 12]].map(([a, z]) => ['A', a, z, -0.8, 2.95, 0, 0.12, FRAME]), ['A', 7.75, 8.68, -0.8, 2.75, 0, 0.1, FRAME],
    ['N', 0, 0.42, 5.5, 20.2, 0, 0.3, PALE], ['N', 11.86, 12.28, 5.5, 20.2, 0, 0.3, PALE],
    ...balcony,
    // The top flat stands back, and its terrace has a roof of slats in three parts.
    ['N', 0.5, 11.8, 17.05, 17.29, 0, 1.4, PALE], ...[0.6, 4.4, 8.2].map((u) => ['N', u, u + 3.55, 19.55, 19.67, -1.5, 1.2, 0x6f8794]), ...[0.6, 4.3, 8.1, 11.65].map((u) => ['N', u, u + 0.07, 17.3, 19.55, 1.1, 1.17, WHITE]),
  ],
  floors: [['N', [[0, 0], [12.28, 0], [12.28, -3.55], [0, -3.55]], 5.46, false, 0x9aa0a6]],
  cloths: [['N', 6.15, 11.75, 8.17, 1.6, 1.8, 0xb98f45], ['N', 5.9, 8.7, 14.07, 1.5, 1.4, 0x3aa87c], ['N', 0.6, 6, 17, 1.6, 0.6, 0xd9d6cc], ['N', 6.2, 11.7, 17, 1.6, 0.35, 0xd3cfc4]],
  boards: [
    ['N', 0, 6.14, 4.5, 5.2, 0.05, 'liosion-h18 band left', 0.12], ['N', 6.14, 12.28, 4.5, 5.2, 0.05, 'liosion-h18 band right', 0.12],
    ['N', 0, 0.5, 0, 4.5, 0.03, 'liosion-h18 tyres'], ['N', 11.78, 12.28, 0, 4.5, 0.03, 'liosion-h18 tyres'], ['PL', 0, 0.5, 0, 4.5, 0.03, 'liosion-h18 cars'], ['PR', 0, 0.5, 0, 4.5, 0.03, 'liosion-h18 cars'], ['PC', 0, 0.5, 0, 4.5, 0.03, 'liosion-h18 cars'],
    ['N', 6.2, 6.65, 0, 4.5, 0.03, 'liosion-h18 upright', 0.1],
    ['A', 1.6, 5.75, 3.38, 5, 0.15, 'liosion-h18 sales', 0.3], ['A', 8.7, 12, 3.38, 5, 0.15, 'liosion-h18 parts', 0.3],
    ['A', 1.6, 5.75, 2.95, 3.36, 0.18, 'liosion-h18 strip', 0.3], ['A', 8.7, 12, 2.95, 3.36, 0.18, 'liosion-h18 strip', 0.3],
    ['A', 7.85, 8.58, 0.75, 2.2, 0.13, 'liosion-h18 poster', 0.1],
    ['N', 4.95, 5.7, 3, 3.56, 3.4, 'liosion-h18 lamp sign', 0.1],
  ],
  pictures: {
    'liosion-h18 band left': [690, 79, fasciaLeft], 'liosion-h18 band right': [690, 79, fasciaRight], 'liosion-h18 tyres': [60, 540, stack(false)], 'liosion-h18 cars': [60, 540, stack(true)], 'liosion-h18 upright': [54, 540, upright],
    'liosion-h18 sales': [456, 178, hoarding('ΠΩΛΗΣΕΙΣ ΑΥΤΟΚΙΝΗΤΩΝ', false)], 'liosion-h18 parts': [363, 178, hoarding('ΠΩΛΗΣΕΙΣ-ΑΝΤΑΛΛΑΓΕΣ', true)], 'liosion-h18 strip': [420, 42, strip], 'liosion-h18 poster': [80, 160, poster],
    'liosion-h18 lamp sign': plate(100, 75, '#d8d6d2', [['FM CARS', 0.5, 'plain', 24, '#b3282c']]),
  },
  // The white and red mast before the middle pillar.
  rounds: [['N', 5.8, 3.4, 0.08, -0.4, 1.6, 0xa8252b], ['N', 5.8, 3.4, 0.07, 1.6, 8.2, 0xc4c8ca]],
  glows: [['A', 3.7, 1.4, 3.4, 2.8, 2.4, 1.4], ['A', 10.3, 1.4, 3, 2.8, 2.4, 1.4]],
  street: [['clear', 'N', 1.2, 5.1, 1.8], ['clear', 'N', 5, 4.6, 2], ['clear', 'N', 9.6, 4, 2.2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '13_19': { 27110: tyres } };
