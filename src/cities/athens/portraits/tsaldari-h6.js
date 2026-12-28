// Παναγή Τσαλδάρη 47, the small neoclassical front between two tall blocks. Measured on Mapillary 227934623263559 (January 2023) and 109864845218425 (August 2022), with 766562831099202 and 1106222736613571 for the street.
// The two upper storeys were added later and stand behind the old cornice, further back than a set-back storey of the game: the ring is that of the added storeys, and the old front stands before it as a box.
import { ground, says } from './draw.js';

const AT = [-1114, -652];
const CREAM = 0xe2d2b2, WHITE = 0xe6e1d5, GREY = 0x9b9da0, PINK = 0xd9aba0, IRON = 0x2b2927;
const LONG = 11.24, BACK = -1.9, ROOF = 10.5, EAVES = 18;

const roller = (g, w, h) => { ground(g, w, h, '#5d4e44'); (g.fillStyle = '#3f342d'); for (let y = 3; y < h; y += 8) g.fillRect(0, y, w, 2.5); (g.fillStyle = '#8b8178'), g.fillRect(0, h - 7, w, 7); };
const strokes = (g, x, y, wide, tall, col) => { (g.fillStyle = col); for (let k = 0; k * tall * 0.8 < wide; k++) if (k % 5 !== 4) g.fillRect(x + k * tall * 0.8, y, tall * 0.5, tall); };

/** The Chinese characters as strokes in a square of ten: the fonts of the game have none, and not every machine has one to fall back on. */
const HAN = {
  金: '5 0 0 4;5 0 10 4;3 4 7 4;1.5 6 8.5 6;5 4 5 9.5;2.7 7 3.5 8.6;7.3 7 6.5 8.6;.5 9.6 9.5 9.6',
  利: '4.5 .5 1 1.5;0 3.3 5.5 3.3;3 1 3 10;3 3.5 0 7.5;3 4.5 5.3 6.5;7 1.5 7 7;9.3 .3 9.3 9.8 8 9.2',
  龙: '.5 3.3 9.5 3.3;4.3 .3 4 4 .8 9.8;5.8 3.3 5.8 9 9.5 9 9.5 7.4;8.5 4.8 3.5 8.6;6.3 .6 7.6 1.9',
  旗: '2 0 2.7 1.3;0 2 4.6 2;1.7 2 1.5 6 0 9.8;1.6 4.5 4 4.5 3.7 9.3 2.8 9;6 0 5 2.2;5.6 1.3 10 1.3;5.2 3.3 9.8 3.3;6.2 2.3 6.2 7.3;8.8 2.3 8.8 7.3;6.2 4.6 8.8 4.6;6.2 5.9 8.8 5.9;5 7.3 10 7.3;6.5 8 5.2 9.8;8.5 8 9.8 9.8',
  科: '4.3 .5 1 1.4;0 3.3 4.8 3.3;2.6 1 2.6 10;2.6 3.5 0 7;2.6 4.5 4.6 6;6 1.5 7 2.5;5.6 4 6.7 5;5 7.3 10 6.3;8.5 0 8.5 10',
  技: '0 2.3 4 2.3;2.2 0 2.2 9.7 1 9;0 6 4 4.8;4.8 2 10 2;7.3 0 7.3 4;5 4.2 9.2 4.2 7.5 7.3 4.6 9.8;5.6 5 7.3 7.7 10 9.8',
  瀚: '.5 1 1.7 2;0 3.8 1.2 4.8;.2 9.5 1.8 6.5;2.5 1.4 5.7 1.4;4.1 0 4.1 2.8;2.8 2.9 5.4 2.9 5.4 6 2.8 6 2.8 2.9;2.8 4.4 5.4 4.4;2.3 7.6 5.9 7.6;4.1 6 4.1 10;8 0 6 2.8;8 0 10 2.8;6.2 4 7.8 4 7.8 9.6 7.2 9.3;6.3 5.5 7 6.3;6.2 8.3 7.4 7.2;8.3 4 9.9 4 9.9 9.6 9.3 9.3;8.4 5.5 9.1 6.3;8.3 8.3 9.5 7.2',
  海: '.5 1 1.7 2;0 3.8 1.2 4.8;.2 9.5 1.8 6.5;4.5 0 3 2.5;4 1.3 9.5 1.3;4.3 3 8.7 3 8.3 9.5 7 9.2;4.3 3 3.7 7.7 9.6 7.7;2.7 5.3 10 5.3;6 3.6 6.7 4.6;5.7 5.9 6.4 7',
  集: '3 0 .8 3.3;2 2 2 6.2;5.5 0 6 1.2;2 1.4 9 1.4;2 2.9 8.5 2.9;2 4.4 8.5 4.4;2 5.9 9.2 5.9;5.3 1.4 5.3 5.9;.3 7.3 9.7 7.3;5 6.2 5 10;4.7 7.4 .8 9.8;5.3 7.4 9.2 9.8',
  團: '.5 .5 9.5 .5 9.5 9.7 .5 9.7 .5 .5;2.5 1.9 7.5 1.9;5 1 5 5.4;3 2.7 7 2.7 7 4.5 3 4.5 3 2.7;3 3.6 7 3.6;2.2 5.5 7.8 5.5;2 6.7 8 6.7;6.2 5.7 6.2 8.7 5.2 8.5;3.6 7.3 4.3 8.1',
};
const han = (g, text, x, y, size, thick, col) => {
  (g.strokeStyle = col), (g.lineWidth = size * thick), g.beginPath();
  [...text].forEach((c, k) => { for (const line of HAN[c].split(';')) { const n = line.split(' ').map(Number); for (let i = 0; i < n.length; i += 2) g[i ? 'lineTo' : 'moveTo'](x + k * size * 1.18 + (n[i] * size) / 10, y + (n[i + 1] * size) / 10); } });
  g.stroke();
};
/** Leaves of grey-blue wood with dark glass; light: how much of the top is a fanlight. */
const leaves = (light, bars) => (g, w, h) => {
  ground(g, w, h, '#a9b1b8'); const top = h * light, b = w * 0.07, half = (w - 3 * b) / 2;
  const glass = (x, y, a, c) => { const f = g.createLinearGradient(x, y, x + a, y + c); f.addColorStop(0, '#6f8caa'), f.addColorStop(1, '#2c3b50'), (g.fillStyle = f), g.fillRect(x, y, a, c); };
  if (light) glass(b, b, w - 2 * b, top - b);
  const y0 = top + b, tall = (h - y0 - b * bars) / bars; for (let k = 0; k < bars; k++) for (const x of [b, 2 * b + half]) glass(x, y0 + k * (tall + b), half, tall);
};

function ocean(g, w, h) {
  ground(g, w, h, '#e9edf0'), (g.strokeStyle = '#b4bac0'), (g.lineWidth = 4), g.strokeRect(2, 2, w - 4, h - 4);
  for (const [k, col] of ['#1d6fa8', '#2f9cc9', '#1b4f86'].entries()) (g.strokeStyle = col), (g.lineWidth = h * 0.1), g.beginPath(), g.moveTo(w * 0.035, h * (0.26 + 0.13 * k)), g.bezierCurveTo(w * 0.08, h * (0.08 + 0.13 * k), w * 0.1, h * (0.46 + 0.13 * k), w * 0.155, h * (0.3 + 0.13 * k)), g.stroke();
  says(g, 'HAN', w * 0.225, h * 0.28, w * 0.11, 'plain', h * 0.22, '#1f5f93'), han(g, '瀚海', w * 0.29, h * 0.19, h * 0.17, 0.09, '#1f5f93'), says(g, 'OCEAN', w * 0.27, h * 0.5, w * 0.2, 'plain', h * 0.22, '#1f5f93');
  han(g, '瀚海集團', w * 0.44, h * 0.14, h * 0.46, 0.1, '#1a6ba6');
  says(g, '4th floor, PANAGI TSALDARI 47, ATHENS', w * 0.33, h * 0.82, w * 0.58, 'plain', h * 0.12, '#33383d'), strokes(g, w * 0.66, h * 0.77, w * 0.28, h * 0.09, '#5b6066');
}
function jinli(g, w, h) {
  ground(g, w, h, '#1f1e1e'); (g.fillStyle = '#4a4645'); for (let y = 2; y < h; y += 9) g.fillRect(0, y, w, 4);
  const seam = w * 0.45; (g.fillStyle = '#121111'), g.fillRect(seam - 2, 0, 4, h);
  says(g, 'JIN LI', seam * 0.52, h * 0.33, seam * 0.6, 'plain', h * 0.34, '#f4f2ee', 800), han(g, '金利', seam * 0.52 - h * 0.28, h * 0.6, h * 0.26, 0.11, '#f4f2ee');
  says(g, 'TECHNOLOGY & GADGETS', w * 0.725, h * 0.24, w * 0.5, 'plain', h * 0.17, '#e4e2de');
  (g.fillStyle = '#c3262c'), g.fillRect(w * 0.475, h * 0.45, w * 0.075, h * 0.42), han(g, '龙旗', w * 0.5125 - h * 0.174, h * 0.48, h * 0.16, 0.1, '#fff'), han(g, '科技', w * 0.5125 - h * 0.174, h * 0.68, h * 0.16, 0.1, '#fff');
  strokes(g, w * 0.57, h * 0.5, w * 0.15, h * 0.1, '#c9c6c1'), strokes(g, w * 0.57, h * 0.7, w * 0.15, h * 0.1, '#c9c6c1'), says(g, 'PIREOS 47', w * 0.86, h * 0.66, w * 0.24, 'plain', h * 0.22, '#f4f2ee');
}
function phones(g, w, h) {
  ground(g, w, h, '#3aa3cf'), (g.fillStyle = '#c9d92f'), g.fillRect(0, 0, w, h * 0.3);
  says(g, 'BOROFONE', w / 2, h * 0.06, w * 0.8, 'plain', h * 0.05, '#2b3a3a'); for (const [k, t] of ['MOBILE &', 'LIFESTYLE', 'ACCESSORIES'].entries()) says(g, t, w * 0.5, h * (0.14 + 0.055 * k), w * 0.86, 'plain', h * 0.052, '#c22b7d', 800);
  (g.strokeStyle = '#16212b'), (g.lineWidth = w * 0.06), g.beginPath(), g.arc(w * 0.34, h * 0.52, w * 0.17, Math.PI, 0), g.stroke(), (g.fillStyle = '#16212b'), g.fillRect(w * 0.12, h * 0.51, w * 0.12, h * 0.09), g.fillRect(w * 0.44, h * 0.51, w * 0.12, h * 0.09);
  (g.fillStyle = '#e8f2f6'), g.fillRect(w * 0.66, h * 0.46, w * 0.22, h * 0.2), g.fillRect(w * 0.14, h * 0.76, w * 0.3, h * 0.1), (g.fillStyle = '#1d6d9c'), g.fillRect(w * 0.55, h * 0.74, w * 0.3, h * 0.16);
}
function range(g, w, h) { // the photograph on it is a face: here only its colours
  const f = g.createLinearGradient(0, 0, w, h * 0.6); f.addColorStop(0, '#7fc4dc'), f.addColorStop(1, '#4c9fc4'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  for (const [x, y, r, col] of [[0.4, 0.33, 0.3, '#d9576a'], [0.58, 0.3, 0.27, '#2b8fa3'], [0.74, 0.36, 0.2, '#26324a']]) (g.fillStyle = col), g.beginPath(), g.ellipse(w * x, h * y, w * r, h * r * 0.62, 0.3, 0, 7), g.fill();
  (g.fillStyle = '#d8dc2c'), g.beginPath(), g.moveTo(0, h * 0.62), g.lineTo(w, h * 0.52), g.lineTo(w, h), g.lineTo(0, h), g.fill();
  (g.strokeStyle = '#7a3a9a'), (g.lineWidth = h * 0.03), g.beginPath(), g.moveTo(0, h * 0.6), g.lineTo(w, h * 0.5), g.stroke();
  says(g, 'ACCESSORIES', w * 0.55, h * 0.71, w * 0.76, 'plain', h * 0.07, '#c22b7d', 800); for (let k = 0; k < 4; k++) strokes(g, w * 0.12, h * (0.8 + 0.04 * k), w * 0.5, h * 0.015, '#5c5f2a');
}
function strip(g, w, h) { ground(g, w, h, '#3aa3cf'), (g.fillStyle = '#d3d92c'), g.fillRect(0, 0, w, h * 0.42); for (let k = 0; k < 5; k++) strokes(g, w * 0.2, h * (0.08 + 0.06 * k), w * 0.6, h * 0.022, '#6a5a2a'); (g.fillStyle = '#e8f2f6'), g.fillRect(w * 0.25, h * 0.52, w * 0.3, h * 0.16), (g.fillStyle = '#1d6d9c'), g.fillRect(w * 0.4, h * 0.72, w * 0.4, h * 0.18); }

const UP = [2.9, 4.85, 6.8, 9.8], ROWS = [12.2, 15.3];
/** The added storeys: white strips up the first, third and last window, yellow render with joints between, pink at the right bay. */
function added(g, w, h) {
  const m = w / LONG, Y = (y) => h - (y - ROOF) * m, bar = (a, z, y0, y1, col) => ((g.fillStyle = col), g.fillRect(a * m, Y(y1), (z - a) * m, (y1 - y0) * m));
  ground(g, w, h, '#ecdcb4'); for (let y = 11; y < EAVES; y += 0.8) bar(0, LONG, y, y + 0.04, '#cdbd98');
  for (const u of [UP[0], UP[2]]) bar(u - 0.95, u + 0.95, ROOF, EAVES, '#eeeae0');
  bar(8.35, LONG, ROOF, EAVES, '#eeeae0'), bar(8.35, 8.55, ROOF, EAVES, '#d9aba0'), bar(11, LONG, ROOF, EAVES, '#d9aba0');
  for (const y of ROWS) bar(UP[3] - 0.6, UP[3] + 0.6, y - 0.95, y, '#d9aba0');
  bar(0, LONG, 17.45, EAVES, '#eeeae0');
}

const STEPS = 12, RISE = 1.5, LEFT = 0.2, RIGHT = 8.4;
const gable = Array.from({ length: STEPS }, (_, k) => {
  const run = (RIGHT - LEFT) / 2 / STEPS, a = LEFT + run * k, z = RIGHT - run * k, y = EAVES + 0.2 + (RISE / STEPS) * k, top = y + RISE / STEPS, edge = Math.min(1.2, (z - a) / 2);
  return [['N', a, a + edge, y, top, BACK - 0.6, BACK + 0.3, WHITE], ['N', z - edge, z, y, top, BACK - 0.6, BACK + 0.3, WHITE], ...(z - a > 2.4 ? [['N', a + edge, z - edge, y, top, BACK - 0.6, BACK, 0xd8ccae]] : [])];
}).flat();
const DOORS = [2.8, 6.8], BALCONY = DOORS.map((u) => [u - 1.7, u + 1.7]);
const surround = (u) => [['N', u - 0.95, u - 0.6, 5.3, 8.4, 0, 0.12, WHITE], ['N', u + 0.6, u + 0.95, 5.3, 8.4, 0, 0.12, WHITE], ['N', u - 1, u + 1, 8.4, 8.75, 0, 0.15, WHITE], ['N', u - 1.1, u + 1.1, 8.75, 8.92, 0, 0.3, WHITE]];

const house = {
  name: 'tsaldari-h6 jinli', at: AT, seed: 30373, levels: 4, gf: 4.9, fh: (EAVES - 4.9) / 3, back: 0, first: 9, paint: CREAM, slab: [0.2, WHITE],
  ring: [[-4.37, 5.16, 1], [5.43, -0.34, 0], [11.4, 10.2, 2], [9.4, 11.3, 2], [11.8, 15.5, 2], [3.9, 19.9, 0]],
  frames: { U: { wall: 0 }, N: { wall: 0, from: [0, -BACK], to: [LONG, -BACK] }, ...Object.fromEntries(BALCONY.flatMap(([a, z], k) => [[`L${k}`, { wall: 0, from: [a, -BACK], to: [a, 0.85 - BACK] }], [`R${k}`, { wall: 0, from: [z, 0.85 - BACK], to: [z, -BACK] }]])) },
  storeys: { 0: [[LONG, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.9, 0, 0xdedace], ['N', 0, null, 4.9, 9.7, 0, CREAM]],
  boxes: [
    ['N', 0, LONG, -0.8, ROOF, BACK - 0.05, -0.02, CREAM], ['N', 0, LONG, EAVES, EAVES + 0.2, BACK - 0.6, BACK + 0.35, WHITE], ...gable,
    ['N', 0, LONG, 9.55, 9.85, 0, 0.2, WHITE], ['N', 0, LONG, 9.85, 10.2, 0, 0.38, WHITE], ['N', 0, LONG, 10.2, 10.55, 0, 0.6, WHITE], ['N', 8.4, LONG, 9.57, 10.53, 0, 0.7, WHITE],
    ['N', 0, LONG, 4.45, 5.08, 0, 0.03, GREY], ['N', 0, LONG, 5.08, 5.22, 0, 0.1, WHITE],
    ...DOORS.flatMap(surround), ...surround(9.8), ['N', 9.2, 10.4, 5.3, 5.98, 0, 0.05, PINK], ['N', 9.1, 10.5, 5.98, 6.1, 0, 0.2, WHITE], ['N', 8.4, 8.6, 5.22, 9.55, 0, 0.06, PINK], ['N', 11, LONG, 5.22, 9.55, 0, 0.06, PINK],
    ...BALCONY.flatMap(([a, z]) => [['N', a - 0.05, z + 0.05, 5.12, 5.3, 0, 0.95, WHITE], ['N', a + 0.25, a + 0.5, 4.65, 5.12, 0, 0.6, WHITE], ['N', z - 0.5, z - 0.25, 4.65, 5.12, 0, 0.6, WHITE]]),
    ['N', 0.75, 1.6, -0.8, 3.95, 0, 0.08, WHITE], ['N', 3.55, 4.4, -0.8, 3.95, 0, 0.08, WHITE], ['N', 0.65, 4.42, 3.97, 4.2, 0, 0.22, WHITE], ['N', 1.4, 3.75, -0.8, 0.16, 0, 0.4, 0xc9c5bb], ['N', 5.75, 7.5, -0.8, 0.12, 0, 0.3, 0xc9c5bb],
    ...[[0.15, 1.35], [8.3, 9.6], [10.2, 11.2]].map(([a, z]) => ['N', a, z, -0.3, 0.42, 0.45, 0.85, 0xe9e7e0]),
  ],
  rails: [
    ...BALCONY.flatMap(([a, z], k) => [['N', a, z, 5.3, 0.95, 0.85, 'ornate', IRON], [`L${k}`, 0, 0.85, 5.3, 0.95, 0, 'ornate', IRON], [`R${k}`, 0, 0.85, 5.3, 0.95, 0, 'ornate', IRON]]),
    ['N', 0, 4.9, -0.1, 0.95, 2.9, 'bars', 0x3a2c29], ['N', 9.7, LONG, -0.1, 0.95, 2.9, 'bars', 0x3a2c29],
  ],
  street: [['bush', 'N', 0.75, 0.65, 0.5], ['bush', 'N', 8.95, 0.65, 0.45], ['bush', 'N', 10.7, 0.65, 0.4]],
  boards: [
    ...DOORS.map((u) => ['N', u - 0.58, u + 0.58, 5.32, 8.38, 0.04, 'tsaldari-h6 door']), ['N', 9.25, 10.35, 6.1, 8.38, 0.04, 'tsaldari-h6 window'],
    ...ROWS.flatMap((y) => UP.map((u) => ['U', u - 0.56, u + 0.56, y, y + 1.45, 0.06, 'tsaldari-h6 window'])),
    ['N', 1.62, 3.53, 0.17, 2.95, 0.05, 'tsaldari-h6 roller'], ['N', 5.8, 7.45, 0.13, 3.05, 0.05, 'tsaldari-h6 roller'], ['N', 9.2, 10.15, 0.1, 3.05, 0.05, 'tsaldari-h6 roller'],
    ['N', 0.8, 4.4, 2.98, 3.93, 0.16, 'tsaldari-h6 ocean', 0.15], ['N', 4.45, 11.05, 3.05, 4.5, 0.2, 'tsaldari-h6 jinli', 0.2],
    ['N', 4.65, 5.73, 0.6, 3, 0.08, 'tsaldari-h6 phones'], ['N', 7.65, 9.05, 0.5, 2.98, 0.08, 'tsaldari-h6 range'], ['N', 10.35, 11.05, 0.7, 2.95, 0.08, 'tsaldari-h6 strip'],
    ['U', 0, LONG, ROOF, EAVES, 0.03, 'tsaldari-h6 added'],
  ],
  pictures: { 'tsaldari-h6 door': [90, 236, leaves(0.24, 2)], 'tsaldari-h6 window': [84, 110, leaves(0, 2)], 'tsaldari-h6 roller': [170, 260, roller], 'tsaldari-h6 ocean': [432, 114, ocean], 'tsaldari-h6 jinli': [690, 152, jinli], 'tsaldari-h6 phones': [120, 266, phones], 'tsaldari-h6 range': [154, 272, range], 'tsaldari-h6 strip': [77, 247, strip], 'tsaldari-h6 added': [506, 338, added] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '13_24': { 30373: house } };
