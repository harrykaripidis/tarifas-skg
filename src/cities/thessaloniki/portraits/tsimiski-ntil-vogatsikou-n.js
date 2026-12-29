// The north side of Τσιμισκή between Καρόλου Ντηλ and Βογατσικού, measured on panoramas of 2026 (mapillary 1421390129839559, 2608948616205445, 1397295792343773, 1577282344074759, 1036589185824728, 2827121674339858, 1983410072540444, 784703451245920).
// August is of a Sunday, so the shops are open as on the Tuesday in May; the net of a scaffold that hung before the flats in August is left out, since it goes again.
import { BIG, CLOTHES, DOOR, OFFICE, SMALL, ground, plate, says } from './draw.js';

const AT = [275, 20], up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();
const INK = 0x26282a;

// ---- MAC and the arch, under loggias with curved balconies
const CREAM = 0xe6ddcc, y1 = (k) => 5.8 + 3 * k, SEA = 0x8fb3ad;
const mac = {
  name: 'tsimiski-ntil-vogatsikou-n mac', at: AT, seed: 26264, levels: 6, gf: 5.8, fh: 3, back: 0, first: 9, paint: CREAM, worn: 0.3,
  ring: [[-19.7, -16.3, 0], [-11.4, -26.8, 2], [-9.6, -25.3, 2], [-8.3, -26.9, 2], [-7.3, -26.1, 2], [-4.4, -29.6, 2], [0.2, -25.8, 2], [-2.4, -22.6, 2], [-1.7, -22, 2], [-3.1, -20.3, 2], [-1.9, -19.3, 0], [-10.5, -8.8, 1]], frames: { T: { wall: 11 } }, storeys: { 11: [[11.87, 'blind']] },
  plain: [['T', 0, null, -0.8, 5.8, 0, 0xcfc5b6]],
  panes: [
    ['T', 0.2, 1.9, 0.1, 3.3, 0.05, BIG, SMALL, 1], ['T', 2.1, 3.1, 0.6, 2.9, 0.05, BIG, SMALL, 1], ['T', 4.1, 6.1, 0.2, 3.5, 0.05, DOOR], ['T', 6.9, 7.8, 0.3, 3.1, 0.05, BIG, SMALL, 1], ['T', 8.5, 11.2, 0.3, 3.1, 0.05, BIG, SMALL, 2],
    ...up(5, (k) => [['T', 1.2, 2.2, y1(k) + 0.1, y1(k) + 2.4, 0.05, BIG, OFFICE, 2, k + 1], ['T', 3.7, 7.6, y1(k) + 0.1, y1(k) + 2.75, 0.05, BIG, OFFICE, 3, k + 1], ['T', 9.2, 10.2, y1(k) + 0.1, y1(k) + 2.4, 0.05, BIG, OFFICE, 2, k + 1]]),
  ],
  boxes: [
    ['T', 3.2, 4.1, -0.4, 5.2, 0, 0.4, 0x707c86], ['T', 6.15, 6.8, -0.4, 5.2, 0, 0.45, CREAM], ['T', 7.9, 8.4, -0.4, 5, 0, 0.25, CREAM], 
    ['T', 0, 11.87, 4.75, 5.05, 0, 1.4, 0x9aa1a3], ['T', 3.1, 6.9, 5.05, 5.5, 0, 1.6, 0xb9b2a4],
    ['T', 3.2, 8, 5.5, 6.7, 0, 1.15, 0xefe9dc], ...up(3, (k) => [['T', 3.2, 8, y1(k + 1) - 0.2, y1(k + 1) + 0.05, 0, 1.15, 0xefe9dc]]), ['T', 3, 8.2, y1(4) - 0.25, y1(4), 0, 1.4, SEA],
    ...up(4, (k) => [0.7, 8.7].map((u) => ['T', u, u + 2, y1(k) - 0.2, y1(k) + 0.02, 0, 0.9, k === 3 ? SEA : 0xefe9dc])),
    ...[4.85, 6.25].map((u) => ['T', u, u + 0.26, y1(0), y1(4) - 0.2, 0.55, 0.85, 0xf1ece1]), ['T', 0, 11.87, 20.5, 20.95, 0, 0.7, 0xefe9dc],
  ],
  rails: [...up(4, (k) => [['T', 3.25, 7.95, y1(k + 1), 0.9, 1.1, 'bars', 0x4c4e4e], ...[0.7, 8.7].map((u) => ['T', u, u + 2, y1(k), 0.9, 0.87, 'bars', 0x4c4e4e])])],
  boards: [['T', 0.2, 3.1, 3.35, 4.1, 0.08, 'red', 0.8], ['T', 4.1, 6.15, 3.5, 4.75, 0.06, 'arch'], ['T', 8.5, 11.2, 3.15, 3.75, 0.08, 'mac', 0.9], ['T', 6.9, 7.8, 0.9, 2.5, 0.08, 'screen', 0.8], ['T', 9.4, 10.6, 0.7, 2.1, 0.08, 'brush', 0.4]],
  pictures: {
    // the shop's name as the red letters show it; the small line below it cannot be read
    red: [260, 68, (g, w, h) => { ground(g, w, h, '#17181a'), says(g, 'R', w * 0.12, h * 0.42, 40, 'fat', 38, '#e2402f'), says(g, 'M', w * 0.35, h * 0.42, 44, 'fat', 38, '#e2402f'), (g.fillStyle = '#e2402f'); for (const y of [16, 26, 36]) g.fillRect(w * 0.18, y, 22, 5); (g.fillStyle = '#9b958c'); for (let x = 118; x < 246; x += 11) g.fillRect(x, 18, 7, 12); g.fillRect(24, 54, 80, 3); }],
    arch: [100, 84, (g, w, h) => { ground(g, w, h, '#cfc5b6'), (g.fillStyle = '#1d2022'), g.beginPath(), g.ellipse(w / 2, h, w * 0.49, h * 0.93, 0, Math.PI, 0), g.fill(), (g.strokeStyle = '#3f4448'), (g.lineWidth = 2); for (let a = 1; a < 8; a++) g.beginPath(), g.moveTo(w / 2, h), g.lineTo(w / 2 - Math.cos((a * Math.PI) / 8) * w * 0.47, h - Math.sin((a * Math.PI) / 8) * h * 0.9), g.stroke(); }],
    mac: plate(230, 52, '#141415', [['M·A·C', 0.55, 'thin', 42, '#f1f1ef']]),
    screen: [70, 124, (g, w, h) => { ground(g, w, h, '#8fc6d8'), (g.fillStyle = '#d9a57c'), g.beginPath(), g.ellipse(w * 0.6, h * 0.72, w * 0.34, h * 0.4, 0.4, 0, 7), g.fill(), (g.fillStyle = '#b5432f'), g.fillRect(0, h * 0.86, w, h); }],
    brush: [80, 94, (g, w, h) => { ground(g, w, h, '#1b1a1c'), g.translate(w * 0.5, h * 0.5), g.rotate(-0.6), (g.fillStyle = '#b32f35'), g.fillRect(-9, -40, 18, 32), (g.fillStyle = '#9ab9d2'), g.fillRect(-8, -4, 16, 40); }],
  },
  glows: [['T', 1.6, 1.4, 3, 2.2, 2, 1.7], ['T', 9.8, 1.4, 3, 2.2, 2, 1.4]],
};

// ---- Marks & Spencer: grey granite round a white bay with an arch of glass
const STONE = 0x7b7b7c, SNOW = 0xeceef0, y2 = (k) => 6.5 + 3 * k;
const marks = {
  name: 'tsimiski-ntil-vogatsikou-n marks', at: AT, seed: 26265, levels: 7, gf: 6.2, fh: 3, back: 0, first: 9, paint: STONE,
  ring: [[-10.5, -8.8, 0], [3, -25.4, 2], [12.8, -17.5, 2], [-0.6, -0.7, 1]], frames: { T: { wall: 3 } }, storeys: { 3: [[12.75, 'blind']] },
  plain: [['T', 0, null, -0.8, 6.2, 0, SNOW]],
  panes: [
    ['T', 2.1, 11.7, 0.1, 3.05, 0.05, BIG, CLOTHES, 5],
    ...up(5, (k) => [1.3, 10.4].map((u) => ['T', u, u + 1.05, y2(k) + 0.7, y2(k) + 2.3, 0.05, BIG, OFFICE, 1, k + 1])), ['T', 4.4, 8.4, 6.9, 18.6, 0.35, BIG, OFFICE, 3, 2],
  ],
  boxes: [
    ['T', 0, 0.7, -0.8, 4.4, 0, 0.12, SNOW], ['T', 11.95, 12.75, -0.8, 4.4, 0, 0.12, SNOW], ['T', 0, 12.75, 3.15, 4.35, 0, 0.16, SNOW], ['T', 0, 12.75, 6.2, 6.6, 0, 0.7, SNOW], ['T', 3, 9.8, 6.6, 6.8, 0, 1, SNOW],
    ['T', 3.5, 4.35, 6.6, 19.2, 0, 0.7, SNOW], ['T', 8.45, 9.3, 6.6, 19.2, 0, 0.7, SNOW], ['T', 4.35, 8.45, 10.2, 10.6, 0, 0.5, SNOW], ['T', 4.35, 8.45, 15.6, 16.1, 0, 0.5, SNOW],
    ['T', 0, 3, 21.6, 22, 0, 0.8, SNOW], ['T', 9.8, 12.75, 21.6, 22, 0, 0.8, SNOW], ['T', 3.3, 9.5, 20.2, 24.9, 0, 0.8, STONE], ['T', 4, 8.8, 24.9, 25.9, 0, 0.8, SNOW], ['T', 4.9, 7.9, 25.9, 26.4, 0, 0.8, SNOW],
  ],
  rounds: [['T', 6.4, 0, 3.4, 19.2, 20.2, SNOW, -62, 62, undefined, 6]],
  boards: [['T', 0.8, 11.9, 4.4, 6.15, 0.06, 'slats', 0.15], ['T', 0.8, 1.95, 0.3, 3, 0.08, 'light', 0.9], ['T', 3.3, 9.5, 20.25, 24.9, 0.83, 'glass', 0.08], ['T', 4, 8.8, 24.9, 25.9, 0.83, 'crown', 0]],
  pictures: {
    slats: [560, 88, (g, w, h) => { ground(g, w, h, '#7d7f82'), (g.fillStyle = '#eceef0'); for (let x = 0; x < w; x += 10) g.fillRect(x, 0, 6, h); says(g, 'MARKS & SPENCER', w / 2, h * 0.55, w * 0.8, 'plain', 54, '#1b1c1e', 400); }],
    light: [90, 210, (g, w, h) => { ground(g, w, h, '#16171a'), (g.fillStyle = '#eff1f3'), g.fillRect(6, 6, w - 12, h - 12), says(g, 'M&S', w / 2, 40, 62, 'plain', 27, '#1b1c1e', 400), (g.fillStyle = '#3a3b3d'); for (const [x, y] of [[28, 92], [50, 92], [28, 114]]) g.fillRect(x, y, 14, 14); }],
    glass: [190, 142, (g, w, h) => {
      ground(g, w, h, '#eceef0'); const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#4d6b74'), f.addColorStop(1, '#27414b'), (g.fillStyle = f), g.fillRect(20, 0, w - 40, h), (g.strokeStyle = '#a9b8ba'), (g.lineWidth = 2);
      for (let k = 1; k < 6; k++) g.beginPath(), g.moveTo(20 + (k * (w - 40)) / 6, 0), g.lineTo(20 + (k * (w - 40)) / 6, h), g.stroke(); for (const y of [30, 66, 102]) g.beginPath(), g.moveTo(20, y), g.lineTo(w - 20, y), g.stroke();
      says(g, 'M&S', w / 2, h - 18, 90, 'plain', 38, '#0f1112', 700);
    }],
    crown: [150, 32, (g, w, h) => { ground(g, w, h, '#eceef0'), (g.fillStyle = '#4d6b74'), g.beginPath(), g.ellipse(w / 2, h, w * 0.44, h * 0.8, 0, Math.PI, 0), g.fill(); }],
  },
  glows: [['T', 4, 1.4, 3, 3, 2, 1.7], ['T', 9.5, 1.4, 3, 3, 2, 1.7]],
};

// ---- the flats over GrandOptical and Guess
const SAND = 0xd8cbb2;
const flats = {
  name: 'tsimiski-ntil-vogatsikou-n flats', at: AT, seed: 26245, levels: 7, gf: 5.6, fh: 3.17, back: 1, first: 1, paint: 0xeae3d2, worn: 0.2, flats: { rail: 'wall', iron: 0xe9e4d8, cloth: false },
  ring: [[-0.6, -0.7, 0], [5.7, -8.7, 2], [6.9, -7.7, 2], [9.6, -11, 2], [10.3, -10.4, 2], [17.8, -19.6, 2], [27, -12.1, 2], [16.7, 0.5, 2], [17.2, 0.9, 0], [10.8, 8.8, 1]], frames: { T: { wall: 9 } },
  storeys: { 9: [[0.9, 'blind'], [6.9, 'flats'], [8, 'blind'], [14.1, 'flats', { iron: 0x9fb9cc }], [14.84, 'blind']] },
  plain: [['T', 0, 5.6, -0.8, 5.6, 0, 0x1c1d1f], ['T', 5.6, null, -0.8, 5.6, 0, SAND]],
  panes: [['T', 0.5, 3.4, 0.1, 2.9, 0.05, BIG, SMALL, 2], ['T', 6.5, 8.2, 0.15, 3.1, 0.05, DOOR], ['T', 9.6, 10.9, 0.2, 3.3, 0.05, BIG, CLOTHES, 1], ['T', 11.6, 14.1, 0.2, 3.3, 0.05, BIG, CLOTHES, 2]],
  boxes: [
    ['T', 0, 14.84, 5, 5.3, 0, 1.6, 0xeee9dd], ['T', 0, 5.6, 3.2, 4.6, 0, 0.25, 0x1c1d1f], ['T', 6.1, 6.45, -0.4, 3.4, 0, 0.12, 0x5a3b26], ['T', 8.25, 8.6, -0.4, 3.4, 0, 0.12, 0x5a3b26], ['T', 6.1, 8.6, 3.15, 3.4, 0, 0.12, 0x5a3b26],
    ...[[8.9, 9.5], [10.95, 11.5], [14.2, 14.84]].map(([a, z]) => ['T', a, z, -0.4, 4.9, 0, 0.2, 0xded3bd]),
  ],
  boards: [['T', 0.3, 5.3, 3.4, 4.25, 0.28, 'grand', 0.9], ['T', 3.8, 5.1, 0.3, 2.9, 0.08, 'poster', 0.7], ['T', 9.6, 14, 3.75, 4.6, 0.08, 'guess', 0.9]],
  pictures: {
    grand: [440, 75, (g, w, h) => { ground(g, w, h, '#1c1d1f'), says(g, 'Grand', w * 0.24, h * 0.52, 170, 'round', 60, '#f3f4f3'), says(g, 'ptical', w * 0.72, h * 0.52, 170, 'round', 60, '#f3f4f3'), (g.strokeStyle = '#4fae3c'), (g.lineWidth = 10), g.beginPath(), g.arc(w * 0.49, h * 0.5, 24, 0, 7), g.stroke(); }],
    poster: [100, 200, (g, w, h) => { ground(g, w, h, '#d9d2c8'), (g.fillStyle = '#d8372b'), g.beginPath(), g.ellipse(w / 2, h * 0.3, w * 0.4, h * 0.2, 0, 0, 7), g.fill(), (g.fillStyle = '#1f2023'), g.fillRect(w * 0.2, h * 0.27, w * 0.6, 12), g.fillRect(0, h * 0.6, w, h); }],
    guess: plate(330, 64, '#bfae8f', [['G U E S S', 0.54, 'didot', 50, '#ffffff']]),
  },
  glows: [['T', 2, 1.4, 3, 2.4, 2, 1.6], ['T', 12, 1.4, 3, 2.6, 2, 1.8]],
};

// ---- BUZZ and Bill Cost, on both sides of a door between lanterns
const YELLOW = 0xeed9b0, WHITE = 0xf3f1ec, y4 = (k) => 5 + 3.5 * k, WOOD = 0x43281b;
const lamps = {
  name: 'tsimiski-ntil-vogatsikou-n buzz', at: AT, seed: 26266, levels: 6, gf: 5, fh: 3.5, back: 0, first: 9, paint: YELLOW,
  ring: [[10.8, 8.8, 0], [17.2, 0.9, 2], [20.8, -3.3, 2], [22.4, -1.9, 2], [28.6, -9.4, 2], [35.5, -3.8, 2], [29.5, 3.6, 2], [30.5, 4.4, 0], [20.3, 16.8, 1]], frames: { T: { wall: 8 } }, storeys: { 8: [[12.48, 'blind']] },
  plain: [['T', 0, 4.6, -0.8, 5, 0, 0x222326], ['T', 4.6, null, -0.8, 5, 0, 0xe4e0d6]],
  panes: [
    ['T', 0.6, 3.9, 0.2, 3.2, 0.05, BIG, SMALL, 3], ['T', 5.4, 7, 0.2, 3.3, 0.05, DOOR], ['T', 8.5, 11.8, 0.2, 3.1, 0.05, BIG, CLOTHES, 2], ['T', 5, 7.4, y4(0) + 0.7, y4(0) + 2.4, 0.05, BIG, OFFICE, 2, 1],
    ...[1.2, 10].map((u) => ['T', u, u + 1.3, y4(0) + 0.8, y4(0) + 2.4, 0.05, BIG, OFFICE, 2, 1]),
    ...up(3, (k) => [['T', 5.4, 7, y4(k + 1) + 0.15, y4(k + 1) + 2.6, 0.74, BIG, OFFICE, 2, k + 2], ...[1.2, 10].map((u) => ['T', u, u + 1.3, y4(k + 1) + 0.15, y4(k + 1) + 2.5, 0.05, BIG, OFFICE, 2, k + 2])]), ['T', 4.3, 8.2, y4(4) + 0.7, y4(4) + 2.6, 0.74, BIG, OFFICE, 3, 5], ...[0.8, 9.6].map((u) => ['T', u, u + 2, y4(4) + 0.6, y4(4) + 2.4, 0.05, BIG, OFFICE, 2, 5]),
  ],
  boxes: [
    ['T', 0, 12.48, 4.6, 4.95, 0, 1.7, WHITE], ['T', 4.6, 5.3, -0.4, 4, 0, 0.35, 0xd3cbbb], ['T', 7.1, 7.8, -0.4, 4, 0, 0.35, 0xd3cbbb], ['T', 4.6, 7.8, 3.4, 4, 0, 0.35, 0xd3cbbb], ['T', 4.5, 7.9, -0.4, 0.12, 0, 0.9, 0xc9c6bd],
    ...[4.75, 7.3].flatMap((u) => [['T', u, u + 0.35, 2.2, 2.75, 0.35, 0.65, 0xc98a3c], ['T', u - 0.15, u + 0.55, 0.1, 0.85, 0.95, 1.6, WHITE]]),
    // the white bay: a wall that stands forward from the second floor on, with a strip on each side
    ['T', 3.9, 8.6, y4(1) - 0.3, y4(4) + 3.4, 0, 0.7, WHITE], ['T', 4.6, 7.8, 5.05, 5.5, 0, 0.5, WHITE], ...up(3, (k) => [['T', 4.9, 7.5, y4(k + 1) - 0.1, y4(k + 1) + 0.08, 0.7, 1.35, WHITE], ...[0.9, 9.7].map((u) => ['T', u, u + 1.9, y4(k + 1) - 0.15, y4(k + 1) + 0.05, 0, 0.8, WHITE])]),
    ...[[0, 3.8], [8.7, 12.48]].map(([a, z]) => ['T', a, z, y4(4) - 0.3, y4(4) + 0.2, 0, 1.1, WHITE]), ['T', 0, 12.48, 22.4, 22.7, 0, 0.75, WHITE],
  ],
  rails: [...up(3, (k) => [['T', 4.92, 7.48, y4(k + 1) + 0.08, 0.9, 1.33, 'ornate', INK], ...[0.9, 9.7].map((u) => ['T', u, u + 1.9, y4(k + 1) + 0.05, 0.9, 0.78, 'ornate', INK])]), ['T', 0, 3.8, y4(4) + 0.2, 0.85, 1.05, 'ornate', INK], ['T', 8.7, 12.48, y4(4) + 0.2, 0.85, 1.05, 'ornate', INK]],
  boards: [['T', 0.6, 3.9, 3.35, 4.2, 0.08, 'buzz', 0.15], ['T', 7.9, 12.4, 3.25, 3.95, 0.08, 'bill', 0.7]],
  pictures: {
    buzz: [330, 85, (g, w, h) => { ground(g, w, h, '#222326'), (g.font = '900 54px Arial'), (g.textAlign = 'center'), (g.textBaseline = 'middle'), (g.lineWidth = 9), (g.strokeStyle = '#6c6f73'), g.strokeText('BUZZ', w / 2, h / 2), (g.lineWidth = 4), (g.strokeStyle = '#222326'), g.strokeText('BUZZ', w / 2, h / 2), (g.fillStyle = '#8d9094'), g.fillText('BUZZ', w / 2, h / 2); }],
    bill: plate(400, 62, '#2b2c2f', [['Bill Cost', 0.54, 'didot', 46, '#efede8']]),
  },
  street: [['bush', 'T', 4.78, 1.28, 0.35], ['bush', 'T', 7.33, 1.28, 0.35]],
  glows: [['T', 2.2, 1.4, 3, 2.4, 2, 1.8], ['T', 10, 1.4, 3, 2.4, 2, 1.8]],
};
export const PORTRAITS = { '22_26': { 26264: mac }, '22_27': { 26265: marks, 26245: flats, 26266: lamps } };
