// Σύρου with Σποράδων. Measured on Mapillary 1254180172017038, 789565808712367, 376138851007906, 146794714649793, 1954698231393426, 535205881734391 (2022) and 3095500994088081, 679443917345933, 3701699276726755, 3373226663007664 (June 2023).
// The names on the butcher's yellow board, on the red board of the corner shop and on the pale one in Σποράδων are not legible in any photo: there are strokes in their place.
import { BIG, CLOTHES, DOOR, MARKET, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [255, -2774];
const slats = (g, w, h, col, dark, step = 7) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += step) g.fillRect(0, y, w, 2); };
const roller = (col, dark) => (g, w, h) => slats(g, w, h, col, dark);
/** Loops and hooks that look like tags and say nothing. */
const scribble = (g, x, y, w, h, col, thick, n) => { (g.strokeStyle = col), (g.lineWidth = thick), g.beginPath(), g.moveTo(x, y + h * 0.6); for (let k = 1; k <= n; k++) g.bezierCurveTo(x + (w * (k - 0.9)) / n, y - h * 0.1 * (k % 3), x + (w * (k - 0.1)) / n, y + h * (0.9 + 0.2 * (k % 2)), x + (w * k) / n, y + h * (0.25 + 0.4 * (k % 2))); g.stroke(); };

/** The balconies of both blocks run round the corner without a break, which the balconies the game makes do not: walls: [front, from, to, first and last metre of the windows]. */
const round = (floors, walls, deep, thick, slab, iron) => ({
  boxes: floors.flatMap((y) => walls.map(([f, a, z], k) => [f, a, z, y - thick + 0.012 * k, y - 0.012 * k, 0, deep, slab])),
  rails: floors.flatMap((y) => walls.map(([f, a, z]) => [f, a, z, y, 0.95, deep - 0.06, 'bars', iron])),
});
const doors = (floors, fh, list) => floors.flatMap((y, k) => list.map(([f, u, wide]) => [f, u, u + wide, y, y + fh - 0.03, 0.04, WINDOW, 0, 1, k + 1]));

const BLUE = 0x1a2659, GREEN = 0x17795a, CREAMY = 0xd9cba9;
const presentCloth = (g, w, h) => {
  ground(g, w, h, '#d9cba9'); (g.fillStyle = '#b5443c'), g.beginPath(), g.moveTo(w * 0.42, h * 0.42), g.lineTo(w * 0.5, h * 0.2), g.lineTo(w * 0.58, h * 0.42), g.lineTo(w * 0.5, h * 0.32), g.fill();
  says(g, 'PRESENT', w * 0.5, h * 0.62, w * 0.42, 'plain', h * 0.24, '#6d655c');
};
const gifts = (g, w, h) => {
  ground(g, w, h, '#1b2130'); (g.fillStyle = '#e8e6e4'), g.fillRect(0, 0, w, h * 0.13); says(g, 'PRESENT', w * 0.5, h * 0.07, w * 0.5, 'plain', h * 0.1, '#27357f');
  (g.fillStyle = 'rgba(160,180,190,.25)'), g.fillRect(w * 0.05, h * 0.15, w * 0.3, h * 0.8);
  for (let k = 0; k < 120; k++) (g.fillStyle = ['#8f8a82', '#5d4238', '#4d5f68', '#786840', '#a5a29c', '#343a48'][(k * 5 + (k >> 2)) % 6]), g.fillRect(w * (0.03 + 0.0315 * (k % 30)), h * (0.5 + 0.12 * Math.floor(k / 30) + 0.015 * (k % 3)), w * (0.012 + 0.004 * (k % 3)), h * (0.09 - 0.015 * (k % 3)));
  (g.fillStyle = '#4b5570'); for (let k = 1; k < 3; k++) g.fillRect((w * k) / 3 - 2, h * 0.13, 4, h);
};
const PF = [4.4, 7.5, 10.6], pr = round([...PF, 13.7], [['N', -1, 16.97], ['E', -0.25, 7.45], ['F', 0, 12.1]], 1.1, 0.24, 0xd9d4c8, 0xb9bcae);
const present = {
  name: 'syrou-sporadon present', at: AT, seed: 28632, levels: 5, gf: 4.4, fh: 3.1, back: 1, first: 1, sun: true, paint: 0xb79f8a, slab: [0.24, 0xd9d4c8],
  flats: { rail: 'bars', iron: 0xb9bcae, cloth: false },
  ring: [[-18.5, 7, 1], [-1.7, 4.6, 1], [0, 10.9, 1], [-2.2, 22.6, 2], [-3, 22.6, 0], [-11.3, 20.8, 2], [-12.9, 20.7, 2], [-12.5, 16.8, 2], [-14.6, 16.4, 2], [-14.7, 12.6, 2], [-17.4, 12.9, 0]],
  frames: { N: { wall: 0 }, E: { wall: 1 }, F: { wall: 2 } },
  storeys: { 0: [[16.97, 'blind']], 1: [[6.52, 'blind']], 2: [[11.9, 'blind']] },
  plain: [['N', 0, 6.3, -0.8, 4.4, 0, BLUE], ['N', 6.3, null, -0.8, 4.4, 0, 0x8d857a, 0.3], ['E', 0, null, -0.8, 4.4, 0, BLUE], ['F', 0, 7.4, -0.8, 4.4, 0, 0xa3998b, 0.3], ['F', 7.4, null, -0.8, 4.4, 0, BLUE]],
  panes: [['N', 6.9, 9.6, 0.1, 2.9, 0.05, SHOP, SMALL], ['N', 10, 11.6, 0, 2.6, 0.05, DOOR], ['F', 5.2, 6.8, 0, 2.6, 0.05, DOOR],
    ...doors(PF, 3.1, [['N', 1.2, 2.4], ['N', 5, 2], ['N', 9, 2.4], ['N', 13, 2.4], ['E', 0.7, 2], ['E', 3.6, 2.2], ['F', 1.2, 2.4], ['F', 5, 2], ['F', 8.6, 2.4]])],
  rails: pr.rails,
  boxes: [
    ['E', 6.05, 6.52, -0.8, 4.4, 0, 0.22, BLUE], ['E', 0, 0.4, -0.8, 4.4, 0, 0.22, BLUE], ['N', 0, 0.45, -0.8, 4.4, 0, 0.22, BLUE], ['N', 5.8, 6.3, -0.8, 4.4, 0, 0.22, BLUE], ['F', 11.5, 11.9, -0.8, 4.4, 0, 0.22, BLUE], ['F', 7.4, 7.8, -0.8, 4.4, 0, 0.22, BLUE],
    ['N', 11.9, 12.4, -0.8, 4.4, 0, 0.15, 0x77736c], ...pr.boxes,
  ],
  cloths: [
    ['E', 0.45, 6, 4.1, 1.2, 1.3, CREAMY], ['F', 7.9, 11.5, 4.1, 1.2, 1.3, CREAMY], ['N', 0.6, 3.2, 4.1, 0.9, 1.4, CREAMY], ['N', 6.6, 11.7, 3.6, 1, 1.1, 0x8f8878],
    ['E', 1.6, 4.9, 7.3, 1.3, 1.9, GREEN], ['E', 1.6, 4.9, 10.4, 1.3, 1.7, GREEN],
    ['F', 0.5, 5.6, 7.3, 1.3, 1.9, GREEN], ['F', 6.3, 11.4, 7.3, 1.3, 1.9, GREEN], ['F', 0.5, 5.6, 10.4, 1.3, 1.8, GREEN], ['F', 6.3, 11.4, 10.4, 1.3, 1.8, GREEN],
  ],
  boards: [
    ['E', 0.45, 6, 0, 3.1, 0.06, 'gifts', 0.25], ['F', 7.85, 11.45, 0, 3.1, 0.06, 'gifts', 0.25], ['N', 0.5, 5.75, 0, 3.1, 0.06, 'gifts', 0.25],
    ['E', 0.6, 5.85, 2.95, 4, 1.15, 'awning', 0, 0.97], ['F', 8, 11.4, 2.95, 4, 1.15, 'awning', 0, 0.97],
    ['N', 7, 11, 3.65, 4.25, 0.08, 'pale'], ['N', 12.6, 16.6, 0, 3.2, 0.06, 'shutter'], ['F', 0.5, 4.6, 0, 3.2, 0.06, 'shutter'],
  ],
  pictures: { gifts: [500, 280, gifts], awning: [440, 104, presentCloth], pale: plate(220, 36, '#c9c3b5', [['▬▬▬ ▬▬▬▬', 0.5, 'plain', 14, '#8a8378']]), shutter: [180, 144, roller('#8b867c', '#625e57')] },
  glows: [['E', 3.2, 1.2, 3, 2.8, 1.8, 1.2]],
};

const IRON = 0x8a6a5c;
const graffiti = (big) => (g, w, h) => {
  slats(g, w, h, '#d6d4ce', '#b4b1aa', 8);
  if (big) {
    for (const [x, y] of [[0.1, 0.3], [0.36, 0.26], [0.62, 0.3], [0.16, 0.54], [0.42, 0.52], [0.66, 0.55]]) (g.fillStyle = '#2b7f70'), g.beginPath(), g.ellipse(w * (x + 0.12), h * (y + 0.1), w * 0.14, h * 0.12, x, 0, 7), g.fill(), (g.strokeStyle = '#d9ebe5'), (g.lineWidth = 5), g.beginPath(), g.ellipse(w * (x + 0.12), h * (y + 0.1), w * 0.075, h * 0.06, y * 3, 0.4, 5), g.stroke();
    scribble(g, w * 0.3, h * 0.1, w * 0.55, h * 0.12, '#4d4a6e', 5, 7);
  }
  else scribble(g, w * 0.08, h * 0.16, w * 0.2, h * 0.5, '#c23a45', 7, 3), scribble(g, w * 0.25, h * 0.5, w * 0.6, h * 0.2, '#1c1c1e', 11, 6), scribble(g, w * 0.2, h * 0.76, w * 0.7, h * 0.1, '#1c1c1e', 7, 9);
};
const leather = (g, w, h) => {
  ground(g, w, h, '#1d2022'); (g.strokeStyle = '#d5d5d2'), (g.lineWidth = 3); for (const s of [-1, 1]) g.beginPath(), g.arc(w * 0.13 + s * 7, h * 0.38, h * 0.2, 0, 7), g.stroke();
  says(g, 'DANIEL', w * 0.13, h * 0.76, w * 0.2, 'slab', h * 0.16, '#d5d5d2'), says(g, 'ΔΕΡΜΑΤΙΝΑ ΕΙΔΗ', w * 0.62, h * 0.27, w * 0.68, 'plain', h * 0.28, '#e9e9e6'), says(g, 'LEATHER PRODUCTS', w * 0.62, h * 0.56, w * 0.6, 'plain', h * 0.18, '#e9e9e6'), says(g, 'ΧΟΝΔΡΙΚΗ - ΛΙΑΝΙΚΗ', w * 0.62, h * 0.8, w * 0.55, 'plain', h * 0.15, '#c9c9c6');
};
const hanging = (g, w, h) => {
  ground(g, w, h, '#23221f'); (g.fillStyle = '#c8502a'), g.fillRect(0, h * 0.04, w * 0.1, h * 0.92), (g.fillStyle = '#5d95bd'), g.fillRect(w * 0.12, h * 0.05, w * 0.16, h * 0.5), (g.fillStyle = '#c9c6bd'), g.fillRect(w * 0.3, h * 0.08, w * 0.13, h * 0.6);
  for (let k = 0; k < 170; k++) (g.fillStyle = ['#7d3a35', '#a8a296', '#8a6f42', '#4d6377', '#5b4034', '#35322e'][(k * 7 + (k >> 3)) % 6]), g.fillRect(w * (0.45 + 0.032 * (k % 17)), h * (0.07 + 0.09 * Math.floor(k / 17) + 0.012 * ((k * 5) % 4)), w * (0.016 + 0.004 * (k % 4)), h * 0.065);
};
const bar = (g, w, h) => {
  ground(g, w, h, '#120f0d'); (g.fillStyle = '#7d5a35'), g.fillRect(0, 0, w, h * 0.17); (g.fillStyle = '#513820'); for (let x = 0; x < w; x += 11) g.fillRect(x, 0, 2, h * 0.17);
  for (const x of [0.2, 0.36, 0.7]) (g.fillStyle = '#e8a040'), g.beginPath(), g.arc(w * x, h * 0.36, 6, 0, 7), g.fill();
  (g.fillStyle = '#6b655b'), g.fillRect(w * 0.48, h * 0.17, w * 0.05, h);
};
const BF = [4.5, 7.55, 10.6], CORNER = [[0, 0], [3.27, 0], [4.01, 0.943], [3.685, 1.2], [-0.649, 1.2], [-1, 0.657]];
const br = round([...BF, 13.65], [['S', 0, 11.16], ['E', 0, 21.92]], 1.2, 0.28, 0xdedad2, IRON);
const brown = {
  name: 'syrou-sporadon brown', at: AT, seed: 30733, levels: 5, gf: 4.5, fh: 3.05, back: 1, first: 1, sun: true, paint: 0xcdb09a, slab: [0.28, 0xdedad2],
  flats: { rail: 'bars', iron: IRON, cloth: false },
  ring: [[-18.7, -10.3, 2], [-20.3, -16.5, 2], [-18.6, -16.9, 2], [-20.8, -26, 0], [-10.3, -28.7, 1], [-4.7, -7.5, 1], [-6, -4.5, 1], [-17, -2.6, 0]],
  frames: { E: { wall: 4 }, K: { wall: 5 }, S: { wall: 6 } },
  storeys: { 4: [[21.92, 'blind']], 5: [[3.27, 'blind']], 6: [[11.16, 'blind']] },
  plain: [['E', 0, null, -0.8, 4.5, 0, 0xa9a59c, 0.2], ['K', 0, null, -0.8, 4.5, 0, 0xc4bfb4, 0.2], ['S', 0, null, -0.8, 4.5, 0, 0xa79f92, 0.2]],
  panes: [['E', 4.3, 8, 0.1, 2.6, 0.05, SHOP, CLOTHES, 2], ['E', 8.7, 12, 0.1, 2.7, 0.05, SHOP, SMALL], ['E', 12.5, 14.6, 0.1, 3.4, 0.05, BIG, SMALL], ['E', 15.7, 19, 0.1, 3.5, 0.05, SHOP, SMALL], ['E', 19.5, 21.2, 0, 2.6, 0.05, DOOR],
    ...doors(BF, 3.05, [['S', 1, 2.4], ['S', 5, 2], ['S', 8.2, 2], ['E', 1, 2], ['E', 4.4, 2], ['E', 8, 2.4], ['E', 12, 2], ['E', 15.6, 2.4], ['E', 19, 2]])],
  rails: [...br.rails, ...[...BF, 13.65].flatMap((y) => [['K', -0.62, 3.65, y, 0.95, 1.14, 'bars', IRON], ['S', 11.16, 11.76, y, 0.95, 1.14, 'bars', IRON], ['E', -0.39, 0, y, 0.95, 1.14, 'bars', IRON]])],
  floors: [...BF, 13.65].flatMap((y) => [['K', CORNER, y - 0.01, true, 0xdedad2], ['K', CORNER, y - 0.27, false, 0xdedad2]]),
  boxes: [
    ['E', 3.6, 4.1, -0.8, 4.4, 0, 0.12, 0xb9b6ae], ['E', 8.15, 8.6, -0.8, 4.4, 0, 0.12, 0xb9b6ae], ['E', 14.75, 15.55, -0.8, 4.4, 0, 0.1, 0x8e9294], ['S', 3.75, 4.4, -0.8, 4.4, 0, 0.12, 0xa39c90],
    ['S', 4.1, 5, 3.75, 4.35, 0.12, 0.45, 0xcfccc2], ['E', 4.1, 8.1, 2.65, 3.1, 0, 0.35, 0x4a5358], ['K', 0.2, 3.05, 3.05, 3.25, 0, 0.2, 0xd6d4ce], ['E', 0.2, 3.55, 3.05, 3.25, 0, 0.2, 0xd6d4ce],
    ...br.boxes, ...[...BF, 13.65].flatMap((y) => [['K', -0.649, 3.685, y - 0.27, y - 0.01, 1.1, 1.2, 0xdedad2], ['S', 11.16, 11.8, y - 0.27, y - 0.01, 1.1, 1.2, 0xdedad2], ['E', -0.41, 0, y - 0.27, y - 0.01, 1.1, 1.2, 0xdedad2]]),
  ],
  cloths: [['S', 0.1, 3.7, 3.7, 1.3, 1.2, 0xcfc2a6], ['S', 4.5, 11, 3.7, 1.4, 1.2, 0xcbbd9f], ['E', 8.7, 12.2, 3.6, 1, 1.2, 0xaaa496], ['E', 0.4, 3.6, 7.25, 1.45, 1.9, 0xe6e2d8], ['E', 3.8, 7.1, 7.25, 1.45, 1.9, 0xe6e2d8]],
  boards: [
    ['E', 0.3, 3.5, 0, 3.05, 0.06, 'big'], ['K', 0.4, 2.9, 0, 3.05, 0.06, 'small'], ['K', 0.5, 2.8, 3.4, 4.2, 0.08, 'red'], ['E', 0.4, 3.5, 3.6, 4.2, 0.08, 'white'],
    ['E', 4.1, 8.1, 3.2, 4.3, 0.1, 'leather', 0.3], ['S', 5, 10.5, 0.1, 2.9, 0.06, 'goods', 0.25], ['S', 5.6, 9.6, 3.75, 4.3, 0.08, 'white'], ['S', 0.2, 3.7, 0, 3.4, 0.06, 'bar', 0.3],
  ],
  pictures: {
    big: [320, 305, graffiti(true)], small: [250, 305, graffiti(false)], leather: [440, 121, leather], goods: [500, 254, hanging], bar: [300, 290, bar],
    red: plate(230, 80, '#b3272c', [['▬▬ ▬▬▬▬', 0.3, 'plain', 22, '#f1e4e0'], ['▬▬▬▬▬', 0.7, 'plain', 18, '#f1e4e0']]),
    white: [320, 56, (g, w, h) => { ground(g, w, h, '#dddcd8'); (g.fillStyle = '#b5383a'), g.fillRect(0, 0, w, h * 0.16), g.fillRect(0, h * 0.84, w, h * 0.16), (g.fillStyle = '#7b7a78'); for (let k = 0; k < 3; k++) g.fillRect(w * 0.66, h * (0.3 + 0.16 * k), w * (0.2 - 0.03 * k), 3); }],
  },
  glows: [['S', 7.5, 1.2, 3, 2.8, 1.8, 1.2], ['E', 6, 1.2, 3, 2.8, 1.8, 1.2]],
};

const cream = {
  name: 'syrou-sporadon cream', at: AT, seed: 30735, levels: 4, gf: 3.3, fh: 3.3, back: 1, first: 1, sun: true, paint: 0xe6dcc2, slab: [0.24, 0xe2dccd],
  flats: { rail: 'bars', iron: 0x3a3733, cloth: false },
  ring: [[-32.4, -8.1, 2], [-31, -7.9, 2], [-31.6, -12.5, 2], [-33.8, -12.4, 0], [-35.2, -17.2, 2], [-36.5, -19.8, 2], [-31.6, -20.7, 2], [-31.5, -19.3, 2], [-22.8, -20.4, 2], [-22.6, -18.1, 2], [-20.8, -18.4, 2], [-20, -15.1, 2], [-22.1, -14.7, 2], [-21.9, -12.1, 2], [-20.1, -12.4, 2], [-19.8, -10.1, 2], [-18.7, -10.3, 0], [-17, -2.6, 1], [-30.2, -0.7, 0]],
  frames: { S: { wall: 17 } },
  storeys: { 17: [[3.9, 'flats'], [9, 'blind'], [12.9, 'flats'], [13.34, 'blind']] },
  plain: [['S', 0, null, -0.8, 3.3, 0, 0xcfc3a8]],
  panes: [['S', 1.2, 3, 0, 2.4, 0.05, DOOR]],
  boxes: [['S', 0, 1, -0.8, 1.05, 0, 0.04, 0x7c8084], ['S', 3.2, 13.34, -0.8, 1.05, 0, 0.04, 0x7c8084], ['S', 6.1, 8.9, 6.4, 6.5, 0, 0.1, 0xe2dccd], ['S', 0, 13.34, 9.9, 10.6, 0, 0.15, 0xe2dccd], ['S', 0.6, 1.5, 5.3, 5.9, 0, 0.3, 0xcfccc2],
    ...[5.6, 8.6, 11].flatMap((u) => [['S', u, u + 1.6, 1.1, 2.6, 0, 0.05, 0x2f261e], ...[0.06, 0.58, 1.1].map((d) => ['S', u + d, u + d + 0.44, 1.18, 2.52, 0.05, 0.08, 0x4a3c30])])],
  cloths: [['S', 9.3, 12.8, 9.5, 1.1, 1.8, 0x1f8070]],
  boards: [['S', 6.2, 8.8, 4.1, 6.1, 0.05, 'blind'], ['S', 6.2, 8.8, 7.4, 9.4, 0.05, 'blind']],
  pictures: { blind: [130, 100, roller('#c6c8c6', '#a2a5a4')] },
  street: [['orange', 'S', 0.4, 1.7, 1.1], ['orange', 'S', 6.1, 1.7, 1], ['orange', 'S', 10.8, 1.5, 1.1]],
};

const YELLOW = 0xe6d8ae, TRIM = 0xe6e1d4;
const louvres = (g, w, h) => { ground(g, w, h, '#ece8dc'); const x = w * 0.12, y = h * 0.07; (g.fillStyle = '#8795a0'), g.fillRect(x, y, w - 2 * x, h - 2 * y); (g.fillStyle = '#66737e'); for (let k = y + 4; k < h - y; k += 6) g.fillRect(x, k, w - 2 * x, 2); (g.fillStyle = '#a9b4bb'); for (let k = 0; k <= 4; k++) g.fillRect(x + ((w - 2 * x) * k) / 4 - 2, y, 4, h - 2 * y); };
const panels = (g, w, h) => { ground(g, w, h, '#e4e1da'); (g.fillStyle = '#c4c0b7'); for (let x = 0; x < w; x += 22) g.fillRect(x, 0, 2, h); };
const frozen = (g, w, h) => {
  panels(g, w, h); says(g, 'ΚΑΤΕΨΥΓΜΕΝΑ', w * 0.38, h * 0.3, w * 0.62, 'slab', h * 0.36, '#2c3f86'), says(g, 'ΠΡΟΪΟΝΤΑ', w * 0.4, h * 0.72, w * 0.42, 'slab', h * 0.34, '#c33139');
  (g.fillStyle = '#c9c7c2'), g.fillRect(w * 0.77, h * 0.05, w * 0.21, h * 0.9); (g.strokeStyle = '#c8504a'), (g.lineWidth = 4), g.beginPath(), g.arc(w * 0.88, h * 0.32, h * 0.12, 0.4, 4.4), g.stroke();
  (g.strokeStyle = '#2f4d8e'), (g.lineWidth = 3), g.beginPath(), g.moveTo(w * 0.8, h * 0.72), g.lineTo(w * 0.93, h * 0.72); for (let k = 0; k < 5; k++) g.moveTo(w * (0.83 + 0.018 * k), h * 0.62), g.lineTo(w * (0.83 + 0.018 * k), h * 0.82); g.stroke(); (g.fillStyle = '#2f4d8e'), g.beginPath(), g.arc(w * 0.94, h * 0.72, h * 0.08, 0, 7), g.fill();
};
const offer = (g, w, h) => {
  ground(g, w, h, '#a9b4b0'); (g.fillStyle = '#c9cfca'), g.fillRect(0, 0, w, h * 0.28); says(g, 'ΠΡΟΣΦΟΡΑ', w / 2, h * 0.36, w * 0.85, 'plain', h * 0.12, '#b8323a');
  for (const x of [0.07, 0.53]) (g.fillStyle = '#c4262f'), g.fillRect(w * x, h * 0.5, w * 0.4, h * 0.2), (g.fillStyle = '#f3e9e6'), g.fillRect(w * (x + 0.05), h * 0.53, w * 0.3, 4), g.fillRect(w * (x + 0.08), h * 0.59, w * 0.24, h * 0.07);
  (g.fillStyle = '#8fb0a6'), g.fillRect(0, h * 0.75, w, h * 0.25);
};
const animals = (g, w, h) => {
  ground(g, w, h, '#6d5a58'); (g.fillStyle = '#4e3f40'), g.fillRect(0, 0, w, h * 0.18), g.fillRect(0, h * 0.42, w, 5);
  (g.fillStyle = '#7fa33c'), g.fillRect(0, h * 0.68, w * 0.49, h * 0.32), (g.fillStyle = '#8a5b50'), g.fillRect(w * 0.51, h * 0.68, w * 0.49, h * 0.32);
  (g.fillStyle = '#a14d22'); for (const [x, y, r] of [[0.16, 0.82, 0.09], [0.36, 0.77, 0.06]]) g.beginPath(), g.ellipse(w * x, h * y, w * r, h * 0.07, 0, 0, 7), g.fill(), g.fillRect(w * (x - r * 0.7), h * y, 5, h * 0.14), g.fillRect(w * (x + r * 0.6), h * y, 5, h * 0.14), g.beginPath(), g.arc(w * (x + r * 1.1), h * (y - 0.03), h * 0.035, 0, 7), g.fill();
  (g.fillStyle = '#c99a86'); for (let k = 0; k < 6; k++) g.beginPath(), g.ellipse(w * (0.58 + 0.075 * k), h * (0.84 + 0.05 * (k % 2)), w * 0.05, h * 0.06, 0, 0, 7), g.fill();
  (g.fillStyle = '#c4262f'), g.fillRect(w * 0.66, h * 0.47, w * 0.17, h * 0.15), (g.fillStyle = '#f3e9e6'), g.fillRect(w * 0.7, h * 0.54, w * 0.09, h * 0.06); (g.fillStyle = '#b9b5ae'), g.fillRect(w * 0.485, 0, w * 0.03, h);
};
const grille = (g, w, h) => { ground(g, w, h, '#5d6165'); (g.strokeStyle = '#a4a8aa'), (g.lineWidth = 1.5), g.beginPath(); for (let x = -h; x < w; x += 12) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(); (g.fillStyle = '#8d9092'); for (let k = 0; k <= 3; k++) g.fillRect((w * k) / 3 - 4, 0, 8, h); g.fillRect(0, 0, w, h * 0.14); };
const win = (front, us) => us.map((u) => [front, u, u + 1.4, 4.75, 7.05, 0.05, 'louvres']);
const butcher = {
  name: 'syrou-sporadon butcher', at: AT, seed: 28625, levels: 2, gf: 4.4, fh: 3.5, back: 0, first: 9, sun: false, paint: YELLOW, slab: [0.2, TRIM], worn: 0.2,
  ring: [[7.5, 17.7, 1], [9.2, 5.2, 1], [15.6, 2.3, 1], [25.5, 10.5, 0], [19, 18.1, 2], [18.1, 17.4, 2], [16.6, 18.6, 0]],
  frames: { W: { wall: 0 }, C: { wall: 1 }, B: { wall: 2 } },
  storeys: { 0: [[12.61, 'blind']], 1: [[7.02, 'blind']], 2: [[12.85, 'blind']] },
  plain: [['W', 0, null, -0.8, 4.4, 0, 0xd8cfb8], ['C', 0, null, -0.8, 4.4, 0, 0xdedad0], ['B', 0, 7.2, -0.8, 4.4, 0, 0x9da0a1, 0.2], ['B', 7.2, null, -0.8, 4.4, 0, 0xdedad0]],
  panes: [['C', 0.4, 2.6, 0.1, 2.6, 0.05, SHOP, MARKET], ['C', 3, 4.9, 0.1, 2.6, 0.05, SHOP, MARKET], ['C', 5.6, 6.8, 0.1, 2.6, 0.05, SHOP, MARKET], ['B', 8.6, 11.6, 0.1, 2.6, 0.05, SHOP, MARKET], ['W', 9.2, 11.2, 0.1, 2.6, 0.05, SHOP, SMALL]],
  boxes: [
    ...[['W', 12.61], ['C', 7.02], ['B', 12.85]].flatMap(([f, l]) => [[f, 0, l, 4.2, 4.4, 0, 1, 0xcfc6b0], [f, -0.1, l + 0.1, 7.75, 7.98, 0, 0.5, 0x8f5a42]]),
    ['W', 0.1, 8.6, 2.85, 3.5, 0, 0.2, 0xe4e1da], ['B', 6.4, 7.1, 5.2, 5.8, 0, 0.35, 0xcfccc2], ['W', 7.8, 8.6, 5.2, 5.8, 0, 0.35, 0xcfccc2],
  ],
  boards: [
    ...win('W', [1.6, 6, 10.2]), ...win('C', [1.1, 4.5]), ...win('B', [0.8, 3.7, 7.7, 10.9]),
    ['C', 0.1, 6.9, 2.75, 4.15, 0.1, 'frozen', 0.12], ['W', 0.25, 2.8, 0, 2.8, 0.06, 'offer', 0.12], ['W', 3.3, 8.4, 0, 2.8, 0.06, 'animals', 0.1], ['W', 0.12, 8.58, 2.87, 3.48, 0.22, 'panels'],
    ['B', 0.4, 3.5, 0, 3, 0.06, 'grille'], ['B', 3.8, 6.9, 0, 3, 0.06, 'grille'], ['B', 7.6, 11.2, 2.8, 4, 0.1, 'meat', 0.15], ['B', 11.3, 12.7, 2.7, 4.1, 0.14, 'yellow', 0.15],
  ],
  pictures: {
    louvres: [100, 165, louvres], frozen: [680, 140, frozen], offer: [260, 285, offer], animals: [500, 275, animals], panels: [420, 40, panels], grille: [260, 250, grille],
    meat: [380, 127, (g, w, h) => { panels(g, w, h); says(g, 'ΚΡΕΑΤΑ', w * 0.54, h * 0.32, w * 0.7, 'slab', h * 0.4, '#c33139'), says(g, 'ΝΤΟΠΙΑ', w * 0.56, h * 0.76, w * 0.55, 'slab', h * 0.32, '#2c3f86'); }],
    yellow: [150, 150, (g, w, h) => { ground(g, w, h, '#e9b526'); (g.fillStyle = '#bf3a2a'); for (let k = 0; k < 3; k++) g.fillRect(w * 0.12, h * (0.16 + 0.26 * k), w * (0.74 - 0.1 * (k % 2)), h * 0.13); }],
  },
  street: [['clear', 'B', 2.9, 7.4, 2, 'tree'], ['orange', 'B', 6.5, 5.5, 1.1], ['cypress', 'B', 8.3, 5.5, 0.4], ['thicket', 'B', 3.4, 5.8, 0.8], ['orange', 'W', 9.8, 1.6, 1.1]],
  glows: [['C', 3.5, 1.2, 3, 2.8, 1.8, 1.2]],
};

const CRIMSON = 0x8a1a3e;
const crimson = {
  name: 'syrou-sporadon crimson', at: AT, seed: 28624, levels: 5, gf: 3.1, fh: 3.05, back: 1, first: 1, sun: false, paint: 0xd9d8d4, slab: [0.3, 0xe2e1dd],
  flats: { rail: 'glass', iron: 0x8b8f8e, cloth: false },
  ring: [[15.3, 18.5, 2], [16.6, 20.1, 2], [18.1, 20.2, 2], [17.5, 26, 2], [12.2, 25.7, 2], [11.4, 28.5, 0], [5.5, 27.4, 1], [7.5, 17.7, 0]],
  frames: { W: { wall: 6 } },
  storeys: { 6: [[1.2, 'blind'], [9.9, 'flats']] },
  plain: [['W', 0, 1.2, -0.8, 3.1, 0, 0xd9d8d4], ['W', 1.2, null, -0.8, 3.1, 0, CRIMSON]],
  panes: [],
  boxes: [['W', 0.75, 1.25, -0.8, 3.1, 0, 0.35, 0xd9d8d4], ['W', 7, 8.5, 0, 2.6, 0, 0.06, 0x3a3d40], ['W', 7.45, 8, 0.4, 2.2, 0.06, 0.08, 0x17191b]],
  boards: [['W', 2.2, 4.8, 0.6, 2.6, 0.05, 'grey']],
  pictures: { grey: [130, 100, roller('#6d6f6b', '#575955')] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_15': { 28632: present, 30733: brown, 30735: cream }, '19_15': { 28625: butcher, 28624: crimson } };
