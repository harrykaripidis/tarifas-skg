// Πατησίων with Σερίφου. Measured on Mapillary 1106381686656487, 125026383602324, 753598689232481, 612052533810396 and 1401329547055744 (July 2022),
// and on 514629973564661, 539339920868159, 716230289414398, 951823062359977, 659825222008544, 662377905183230 and 680870030006422 (February 2022), when the trees were bare.
// The upper storey of the white house stands back behind its ledge: its ring is drawn in by 0.9 m, and the shops are boxes that fill up to the line of the map.
import { BIG, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [28, -3759];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const box = (g, x, y, w, h, col) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const slats = (g, x, y, w, h, col, dark) => { box(g, x, y, w, h, col); for (let k = y + 3; k < y + h; k += 8) box(g, x, k, w, 2.5, dark); };
const roller = (col, dark) => (g, w, h) => slats(g, 0, 0, w, h, col, dark);
const scribble = (g, x, y, w, h, col, seed) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = Math.max(2, h * 0.07)), g.beginPath(), g.moveTo(x, y + h / 2); for (let k = 1; k <= 9; k++) g.quadraticCurveTo(x + (w * (k - 0.5)) / 9, y + h * r() * 1.4 - h * 0.2, x + (w * k) / 9, y + h * r()); g.stroke(); };

const RED = '#c4141f', BLACK = '#17171b';
const swirl = (g, x, y, r) => {
  (g.fillStyle = '#d8202c'), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill();
  (g.strokeStyle = '#fff'), (g.lineWidth = r * 0.26), g.beginPath(), g.arc(x, y, r * 0.52, -0.2, Math.PI * 1.35), g.stroke();
  (g.fillStyle = '#fff'), g.beginPath(), g.moveTo(x + r * 0.05, y - r * 0.05), g.lineTo(x + r * 0.95, y - r * 0.1), g.lineTo(x + r * 0.5, y - r * 0.68), g.fill();
};
function tzante(g, w, h) {
  const m = w / 4.55, Y = (y) => h - y * m; ground(g, w, h, '#141418');
  box(g, 0, Y(4.45), w, 0.12 * m, '#2b2b31');
  says(g, 'TOP TZANTE', w * 0.5, Y(3.72), w * 0.62, 'plain', m * 0.42, '#d9d8d4', 800), says(g, 'BAKE HOUSE CAFE', w * 0.5, Y(3.3), w * 0.56, 'plain', m * 0.24, '#d9d8d4');
  for (let k = 0; k < 6; k++) box(g, w * (0.2 + 0.1 * k), Y(3.02), w * 0.085, 0.3 * m, '#25272c');
  box(g, 1.15 * m, Y(2.2), 2.55 * m, 1.35 * m, '#2a2019'), box(g, 1.2 * m, Y(1.35), 2.45 * m, 0.5 * m, '#7b7469'), box(g, 1.25 * m, Y(1.3), 2.35 * m, 0.16 * m, '#b98b4a');
  for (const x of [1.6, 2.1, 2.6, 3.1]) (g.fillStyle = '#ffd98a'), g.beginPath(), g.arc(x * m, Y(2.02), 0.055 * m, 0, 7), g.fill();
  for (const x of [0.38, 3.9]) { box(g, x * m, Y(2.05), 0.42 * m, 1.15 * m, '#e6e3dc'), box(g, (x + 0.05) * m, Y(2), 0.32 * m, 1.05 * m, '#1c1c20'); for (let k = 0; k < 7; k++) box(g, (x + 0.09) * m, Y(1.92 - k * 0.13), (0.14 + 0.03 * (k % 3)) * m, 0.05 * m, '#bdbab2'); }
  for (const x of [0.2, 3.78]) box(g, x * m, Y(2.42), 0.68 * m, 0.09 * m, '#dedbd3'), box(g, x * m, Y(0.55), 0.68 * m, 0.09 * m, '#dedbd3');
  box(g, 1.15 * m, Y(0.85), 2.6 * m, 0.72 * m, '#24242a'), says(g, 'Puff Pastries', 2.5 * m, Y(0.52), 2.2 * m, 'brush', m * 0.32, '#cfcdc6'), scribble(g, 1.6 * m, Y(0.3), 1.7 * m, 0.13 * m, '#8b8983', 5);
}
const strip = (g, w, h) => { ground(g, w, h, '#1b1a1c'); for (const x of [0.02, 0.1]) box(g, w * x, 0, w * 0.05, h, '#c99a35'); says(g, 'ΟΛΑ ΠΑΡΑΓΩΓΗΣ ΜΑΣ ΜΕ ΑΓΝΑ ΥΛΙΚΑ', w * 0.58, h * 0.54, w * 0.78, 'plain', h * 0.6, '#c99a35'); };
const gate = (g, w, h) => { ground(g, w, h, '#131317'); for (let y = 0; y < 5; y++) for (let x = 0; x < 3; x++) box(g, w * (0.14 + 0.26 * x), h * (0.08 + 0.15 * y), w * 0.19, h * 0.115, '#b9bab6'); };
const tallSign = (g, w, h) => { ground(g, w, h, BLACK), swirl(g, w / 2, h * 0.32, h * 0.23), says(g, 'MoneyGram.', w / 2, h * 0.78, w * 0.84, 'plain', h * 0.27, '#f3f2f0', 800); };
const wideSign = (g, w, h) => { ground(g, w, h, BLACK), box(g, 0, 0, w * 0.2, h, '#1d1f2a'), swirl(g, w * 0.39, h * 0.45, h * 0.24), says(g, 'MoneyGram.', w * 0.63, h * 0.4, w * 0.36, 'plain', h * 0.36, '#f3f2f0', 800), says(g, 'money transfer', w * 0.58, h * 0.7, w * 0.26, 'plain', h * 0.19, '#e4e3e0'); };
function vape(g, w, h) {
  ground(g, w, h, '#1c1b1f'); says(g, 'VAPE', w * 0.52, h * 0.07, w * 0.4, 'plain', h * 0.075, '#f0eeec'), says(g, 'Ηλεκτρονικό Τσιγάρο', w / 2, h * 0.15, w * 0.9, 'plain', h * 0.062, '#f0eeec'), scribble(g, w * 0.1, h * 0.195, w * 0.8, h * 0.025, '#d32a33', 3);
  box(g, 0, h * 0.02, w * 0.17, h * 0.08, '#d9d8d3'), box(g, w * 0.83, h * 0.02, w * 0.17, h * 0.08, '#d9d8d3');
  box(g, w * 0.06, h * 0.25, w * 0.55, h * 0.72, '#33363a'), box(g, w * 0.64, h * 0.25, w * 0.3, h * 0.72, '#3b3f43'); const r = dice(11);
  for (let k = 0; k < 26; k++) box(g, w * (0.1 + 0.44 * r()), h * (0.36 + 0.09 * (k % 5)), 10, 9, ['#a33', '#c9c4b8', '#4d7288', '#8a8f5a'][k % 4]);
  for (let k = 0; k < 7; k++) box(g, w * (0.63 + 0.13 * (k % 2)), h * (0.32 + 0.09 * k), w * 0.11, h * 0.065, '#e9e8e4');
}
/** The exchange window: red film at the foot, the round green and white sticker. */
function change(g, w, h) {
  ground(g, w, h, '#3d3b3a'); const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#8b8478'), f.addColorStop(1, '#4b4845'), (g.fillStyle = f), g.fillRect(w * 0.02, h * 0.03, w * 0.96, h * 0.95);
  box(g, w * 0.7, h * 0.12, w * 0.27, h * 0.86, '#a9a294'), box(g, w * 0.8, h * 0.2, w * 0.1, h * 0.78, '#5b574f');
  box(g, w * 0.02, h * 0.03, w * 0.17, h * 0.95, RED), box(g, w * 0.02, h * 0.74, w * 0.68, h * 0.24, RED), swirl(g, w * 0.1, h * 0.14, h * 0.06);
  (g.strokeStyle = '#eceae6'), (g.lineWidth = 5), g.beginPath(), g.arc(w * 0.35, h * 0.47, h * 0.3, 1.2, 5.4), g.stroke();
  (g.fillStyle = '#1f8a4b'), g.beginPath(), g.moveTo(w * 0.24, h * 0.42), g.lineTo(w * 0.5, h * 0.36), g.lineTo(w * 0.47, h * 0.6), g.lineTo(w * 0.21, h * 0.64), g.fill();
  scribble(g, w * 0.25, h * 0.45, w * 0.2, h * 0.05, '#fff', 8), scribble(g, w * 0.24, h * 0.54, w * 0.2, h * 0.05, '#fff', 9);
  says(g, 'iXchange', w * 0.57, h * 0.33, w * 0.2, 'plain', h * 0.08, '#f4f2ef', 800), says(g, 'money transfer', w * 0.42, h * 0.82, w * 0.4, 'plain', h * 0.075, '#f4d9d6'), says(g, 'reliable  fast', w * 0.42, h * 0.91, w * 0.4, 'plain', h * 0.07, '#f4d9d6');
  box(g, w * 0.69, 0, 5, h, '#202124');
}
function money(g, w, h) {
  ground(g, w, h, '#131316'), box(g, w * 0.07, h * 0.12, w * 0.86, h * 0.2, '#f1f0ed'), swirl(g, w * 0.2, h * 0.22, h * 0.05), says(g, 'MoneyGram', w * 0.61, h * 0.22, w * 0.56, 'plain', h * 0.075, '#1b1b1e', 800);
  says(g, 'Money Transfer', w / 2, h * 0.4, w * 0.88, 'plain', h * 0.08, '#f1f0ed', 800);
  for (const [t, x, y, s] of [['$', 0.17, 0.57, 0.2], ['€', 0.5, 0.52, 0.12], ['$', 0.66, 0.62, 0.17], ['£', 0.86, 0.68, 0.17], ['€', 0.18, 0.79, 0.18], ['€', 0.5, 0.66, 0.12], ['£', 0.35, 0.52, 0.08], ['¥', 0.35, 0.68, 0.08], ['$', 0.35, 0.76, 0.08], ['€', 0.5, 0.8, 0.12], ['$', 0.7, 0.82, 0.1]]) says(g, t, w * x, h * y, w * 0.2, 'plain', h * s, '#f1f0ed', 800);
  says(g, 'money transfer', w / 2, h * 0.94, w * 0.8, 'plain', h * 0.05, '#f1f0ed');
}

const sash = (g, w, h) => { ground(g, w, h, '#f0eee8'); for (const x of [0.06, 0.53]) { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#5f7180'), f.addColorStop(1, '#2b333b'), (g.fillStyle = f), g.fillRect(w * x, h * 0.05, w * 0.41, h * 0.88); } };
const louvre = (g, w, h) => { ground(g, w, h, '#d9d5ca'), slats(g, w * 0.09, h * 0.07, w * 0.82, h * 0.86, '#5e463a', '#3f2e27'); };
const LEDGE = 0xcfc9bd, INK = 0x17171b, BLOOD = 0xc4141f, PALE = 0xfffdf8;
const cool = (f, u, y) => [f, u, u + 0.8, y, y + 0.6, 0, 0.36, 0xd9d8d2];
const white = {
  name: 'patision-serifou white', at: AT, seed: 3493, levels: 2, gf: 4.95, fh: 4.35, back: 0, first: 9, paint: PALE, slab: [0.12, 0xdedbd3],
  ring: [[12.7, -12.2, 2], [12.7, -11.1, 2], [15.2, -11.4, 0], [17.94, 3.21, 1], [8.9, 4.85, 1], [7.45, 3.6, 1], [7.8, -11.4, 2]],
  frames: { S: { wall: 3 }, C: { wall: 4 }, W: { wall: 5 }, N: { wall: 6 } },
  storeys: { 3: [[9.19, 'blind']], 4: [[1.91, 'blind']], 5: [[15, 'blind']], 6: [[4.96, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.95, 0, INK], ['C', 0, null, -0.8, 4.95, 0, INK], ['W', 0, null, -0.8, 4.95, 0, INK], ['N', 0, null, -0.8, 4.95, 0, 0xd8d5cd]],
  boxes: [
    ['W', 0, 17.4, -0.8, 4.6, 0, 0.9, INK], ['S', -2.4, 9.19, -0.8, 4.59, 0, 0.9, INK],
    ['W', -0.05, 17.8, 4.6, 4.95, 0, 1.25, LEDGE], ['S', -2.75, 9.19, 4.61, 4.94, 0, 1.23, LEDGE],
    ['W', 4.55, 8.05, 2.95, 4.55, 0.9, 1.25, INK], ['W', 4.55, 4.85, -0.8, 2.95, 0.9, 1, BLOOD], ['W', 7.6, 8.05, -0.8, 2.95, 0.9, 1, BLOOD], ['W', 8.1, 10.5, 3.3, 4.6, 0.9, 0.98, BLOOD],
    ['W', 11, 17.55, 3.2, 4.55, 0.9, 1.1, INK], ['S', -2.6, 6.2, 3.2, 4.54, 0.9, 1.09, INK], ['W', 15.6, 16.1, -0.8, 3.2, 0.9, 1, BLOOD], ['W', 16.9, 17.5, -0.8, 3.2, 0.9, 0.97, BLOOD],
    ['S', -2.5, -2.2, -0.8, 3.2, 0.9, 0.98, BLOOD], ['S', 0.1, 0.6, -0.8, 3.2, 0.9, 1, BLOOD], ['S', 4.9, 5.4, -0.8, 3.2, 0.9, 1, BLOOD], ['S', 7.2, 9.1, -0.8, 4.59, 0.9, 0.95, 0xcfc4ae],
    ['W', 4.3, 11.1, 9.2, 10.05, -0.3, 0.05, PALE],
    cool('W', 5.05, 5.7), cool('W', 6.1, 5.7), cool('W', 8.8, 5.7), cool('S', 2.4, 6.3), ['W', 9.6, 10.3, 3.5, 4.05, 0.9, 1.3, 0xc9c7bf],
    ['W', -1.1, 0, -0.8, 2.75, 0.5, 0.85, INK],
  ],
  rounds: [['W', 17.36, 0.68, 0.21, -0.8, 4.58, BLOOD]],
  rails: [['W', 0.05, 4.2, 4.95, 0.6, 1.15, 'bars', 0xd6d4cc], ['W', 11, 17.6, 4.95, 0.6, 1.15, 'bars', 0xd6d4cc], ['S', -2.6, 3.4, 4.95, 0.6, 1.13, 'bars', 0xd6d4cc]],
  boards: [
    ['W', 2.3, 3.4, 5.1, 8.2, 0.05, 'french'], ...[5.05, 8.6, 12.55].map((u) => ['W', u, u + 1.8, 6.4, 8.2, 0.05, 'sash']), ['S', 0.6, 1.7, 5.1, 8.2, 0.05, 'french'], ['S', 4.1, 5.2, 6.4, 8.2, 0.05, 'sash'], ['S', 6.9, 8, 6.4, 8.2, 0.05, 'sash'],
    ['W', 0.02, 4.53, 0, 4.55, 0.95, 'tzante', 0.12], ['W', 0.6, 4.5, 2.4, 2.75, 1.25, 'strip', 0.1, 0.28], ['W', -1.08, -0.02, 0, 2.7, 0.9, 'gate'],
    ['W', 4.57, 8.03, 2.97, 4.53, 1.29, 'tallsign', 0.45], ['W', 4.87, 7.58, 0, 2.93, 0.95, 'shutter'], ['W', 8.12, 10.48, 0, 3.28, 0.95, 'vape', 0.3],
    ['W', 11.05, 15.55, 0.1, 3.18, 0.95, 'change', 0.35], ['W', 11.1, 17.5, 3.25, 4.5, 1.14, 'widesign', 0.45], ['S', -2.5, 3.9, 3.25, 4.5, 1.13, 'widesign', 0.45],
    ['S', -2.15, 0.05, 0.1, 3.15, 0.95, 'money', 0.3], ['S', 0.65, 4.85, 0.1, 3.18, 0.95, 'change', 0.35], ['S', 5.45, 7.15, 0.1, 3.15, 0.95, 'money', 0.3],
  ],
  pictures: { sash: [130, 130, sash], french: [80, 220, sash], tzante: [455, 455, tzante], strip: [390, 36, strip], gate: [90, 230, gate], tallsign: [346, 156, tallSign], shutter: [180, 195, roller('#26262a', '#111114')], vape: [240, 330, vape], change: [440, 300, change], widesign: [576, 112, wideSign], money: [220, 305, money] },
  glows: [['W', 2.4, 2, 2.4, 2.4, 1.8, 1], ['W', 13.3, 2.1, 3, 3, 2, 1.2], ['S', 2.7, 2.1, 3, 3, 2, 1]],
  street: [['clear', 'S', -4.1, 13.1, 2, 'tree'], ['orange', 'W', -1.8, 1.7, 0.7], ...[0, 1.9, 3.8, 5.7, 7.6, 9.5, 11.4, 13.3, 15.2].map((u) => ['bollard', 'W', u, 3.4])],
};

const vodafone = (g, w, h) => {
  ground(g, w, h, '#b3121c'); (g.fillStyle = '#f3efec'), g.beginPath(), g.arc(w * 0.13, h * 0.1, h * 0.05, 0, 7), g.fill(), says(g, 'vodafone', w * 0.58, h * 0.1, w * 0.7, 'plain', h * 0.12, '#f3efec', 700);
  box(g, w * 0.08, h * 0.22, w * 0.84, h * 0.74, '#4b1a1e'); for (let k = 0; k <= 3; k++) box(g, w * (0.08 + 0.28 * k) - 2, h * 0.22, 4, h * 0.74, '#8f1a21');
  for (let k = 0; k < 4; k++) scribble(g, w * (0.1 + 0.2 * k), h * 0.76, w * 0.2, h * 0.14, '#d5d2cc', 21 + k);
};
const gifts = (g, w, h) => { ground(g, w, h, '#241d18'), slats(g, 0, 0, w, h * 0.12, '#b5b1a6', '#8b877c'); const r = dice(31); for (let k = 0; k < 60; k++) box(g, w * (0.04 + 0.86 * r()), h * (0.2 + 0.7 * r()), 8 + 14 * r(), 8 + 14 * r(), ['#a4532f', '#d0c4ae', '#7d8d92', '#b98f3f', '#8b3a38'][k % 5]); };
const posters = (g, w, h) => { ground(g, w, h, '#8a8377'); const r = dice(41); for (let k = 0; k < 16; k++) box(g, w * r() * 0.85, h * (0.3 + 0.5 * r()), w * 0.13, h * 0.15, ['#d8d6cf', '#d9cf52', '#b9a9b8', '#cfd4d2'][k % 4]); scribble(g, w * 0.1, h * 0.35, w * 0.6, h * 0.12, '#33333a', 43); };

const GREY = 0xa1978a, PILLAR = 0xb5ab99;
const up = [0, 1, 2, 3, 4].map((k) => 4.6 + 3.1 * k);
const arcade = {
  name: 'patision-serifou arcade', at: AT, seed: 2596, levels: 6, gf: 4.6, fh: 3.1, back: 0, first: 1, paint: GREY, slab: [0.24, 0x9d9486], worn: 0.4,
  flats: { rail: 'ornate', iron: 0xc2c5bd, cloth: false },
  ring: [[13, 11.7, 1], [13, 8.5, 1], [24.4, 6.5, 0], [26.2, 17.7, 2], [21.1, 18.8, 2], [21.2, 20.1, 2], [23.6, 19.8, 2], [24.6, 27.7, 0], [8.4, 29.5, 1], [8.5, 12, 1]],
  frames: { R: { wall: 0 }, N: { wall: 1 }, W: { wall: 8 }, G: { wall: 9 }, A: { wall: 8, from: [0, -3], to: [17.4, -3] }, end: { wall: 8, from: [17.4, -3], to: [17.4, 0] } },
  storeys: { 0: [[3.2, 'blind']], 1: [[1, 'blind'], [6.2, 'flats'], [11.57, 'flats']], 8: [[0.9, 'blind'], [7, 'flats'], [11.3, 'blind'], [17.5, 'flats']], 9: [[4.5, 'blind']] },
  plain: [['R', 0, null, -0.8, 4.6, 0, 0x8f8678], ['N', 0, null, -0.8, 4.6, 0, 0x8f8678], ['G', 0, 1.5, -0.8, 4.6, 0, 0x8f8678], ['A', 0, 7.3, -0.8, 4.6, 0, 0x8b8172], ['A', 7.3, null, -0.8, 4.6, 0, 0xcfa65e], ['end', 0, null, -0.8, 4.6, 0, 0xb09a72]],
  panes: [['A', 4.4, 7.1, 0.1, 3.1, 0.05, BIG, OFFICE], ['A', 7.9, 9.7, 0, 2.9, 0.05, DOOR], ['A', 14.6, 17, 0.1, 3, 0.05, SHOP, SMALL], ['N', 5.2, 8.2, 0.1, 2.8, 0.05, BIG, SMALL], ['N', 9, 10.6, 0, 2.6, 0.05, DOOR]],
  boxes: [
    ...[0.05, 4, 7.4, 10.6, 14.1, 16.9].map((u) => ['W', u, u + 0.5, -0.8, 4.6, -0.55, 0, PILLAR]), ['W', 0, 17.45, 4.25, 4.6, -0.3, 0, GREY], ['G', 1.5, 4.45, 4.26, 4.59, -0.3, 0, GREY],
    ['W', 7, 11.3, 4.5, 4.72, 0, 1.2, 0x9d9486], ['W', 0, 17.5, 20.1, 20.35, 0, 0.5, 0xaaa193], ['G', 0, 4.5, 20.11, 20.34, 0, 0.4, 0xaaa193], ['N', 0, 11.57, 20.1, 20.35, 0, 0.5, 0xaaa193],
  ],
  floors: [['W', [[0, 0], [17.4, 0], [17.4, -3.05], [0, -3.05]], 4.58, false, 0x9b9080]],
  rails: [['W', 7, 11.3, 4.72, 0.95, 1.16, 'ornate', 0x7fa58c]],
  cloths: [['W', 7, 11.2, 7.4, 1.5, 1, 0xd8d0b8], ['W', 11.6, 17.2, 10.6, 1.5, 0.9, 0x3f7a62], ['W', 11.6, 17.2, 7.5, 1.4, 0.8, 0x2e6655], ['W', 11.6, 17.2, 13.7, 1.5, 0.8, 0xd3d2cb], ['W', 1.2, 6.8, 16.8, 1.1, 1, 0x4c5356], ['W', 1.2, 6.8, 19.9, 1.1, 0.8, 0x33383c]],
  boards: [...up.flatMap((y) => [['W', 8.3, 9.6, y + 0.95, y + 2.4, 0.05, 'louvre'], ['G', 1.6, 2.7, y + 0.95, y + 2.4, 0.05, 'louvre']]), ['A', 0.9, 3.9, 0, 3.6, 0.06, 'vodafone', 0.12], ['A', 10.9, 14.1, 0, 3.2, 0.06, 'gifts', 0.2], ['N', 0.6, 4.4, 0, 3.2, 0.06, 'posters'], ['R', 0.1, 3, 0, 3.2, 0.06, 'posters']],
  pictures: { louvre: [90, 100, louvre], vodafone: [270, 324, vodafone], gifts: [224, 224, gifts], posters: [230, 194, posters] },
  glows: [['A', 12.5, 1.4, 2.8, 2.4, 1.8, 1]],
};

const LEAVES = ['#2f9a52', '#7a3b8f', '#e58a2a', '#cf2f3f', '#f3f1ea', '#8cc152', '#3a3f7d'];
const leaves = (g, x, y, w, h, seed) => { box(g, x, y, w, h, '#f1efe8'), g.save(), g.beginPath(), g.rect(x, y, w, h), g.clip(); const r = dice(seed), s = 20; for (let a = 0; a < w; a += s) for (let b = 0; b < h; b += s) { (g.fillStyle = LEAVES[Math.floor(r() * 7)]), g.beginPath(); const f = r() > 0.5; g.moveTo(x + a + (f ? 0 : s), y + b), g.quadraticCurveTo(x + a + (f ? s * 1.2 : -s * 0.2), y + b, x + a + (f ? s : 0), y + b + s), g.quadraticCurveTo(x + a + (f ? -s * 0.2 : s * 1.2), y + b + s, x + a + (f ? 0 : s), y + b), g.fill(); } g.restore(); };
const birdName = (g, x, y, w, h) => { box(g, x, y, w, h, '#f4f2ec'), says(g, 'Ο ΚΟΣΜΟΣ', x + w * 0.45, y + h * 0.32, w * 0.6, 'plain', h * 0.32, '#3f9a55', 700), says(g, 'ΤΩΝ ΠΟΥΛΙΩΝ', x + w * 0.45, y + h * 0.7, w * 0.72, 'plain', h * 0.32, '#c22f4c', 700), (g.fillStyle = '#5a3a86'), g.beginPath(), g.ellipse(x + w * 0.9, y + h * 0.4, w * 0.035, h * 0.24, 0.6, 0, 7), g.fill(); };
function birds(g, w, h) {
  leaves(g, 0, 0, w, h, 51); const m = w / 6.4;
  birdName(g, 0.4 * m, 0.35 * m, 2.6 * m, 0.85 * m), birdName(g, 3.8 * m, 0.35 * m, 2.2 * m, 0.85 * m);
  for (const [x, a] of [[0.4, 2.6], [3.8, 1.3]]) { box(g, x * m, 1.25 * m, a * m, 1.55 * m, '#2d2a22'); for (let k = 0; k < 24; k++) box(g, (x + 0.1 + ((k * 0.37) % (a - 0.3))) * m, (1.65 + 0.35 * (k % 3)) * m, 9, 14, ['#d9a23a', '#cfc8b5', '#6f8f57', '#b4583a'][k % 4]); box(g, x * m, 1.3 * m, a * m, 0.09 * m, '#f0c766'); }
}
const awning = (g, w, h) => birdName(g, 0, 0, w, h);
const pet = (g, w, h) => { leaves(g, 0, 0, w, h, 57), box(g, w * 0.16, h * 0.08, w * 0.68, h * 0.9, '#2b2a26'); for (let k = 0; k < 20; k++) box(g, w * (0.2 + 0.03 * ((k * 7) % 19)), h * (0.3 + 0.15 * (k % 4)), 9, 13, ['#d9a23a', '#cfc8b5', '#6f8f57', '#b4583a'][k % 4]); };
const teal = (g, w, h) => { ground(g, w, h, '#2f6f6a'); for (let k = 0; k < 3; k++) scribble(g, w * (0.05 + 0.32 * k), h * 0.3, w * 0.25, h * 0.4, '#a9cfc6', 61 + k); };
const redshop = (g, w, h) => { ground(g, w, h, '#8d1720'), scribble(g, w * 0.15, h * 0.08, w * 0.7, h * 0.09, '#e9d8c0', 71), box(g, w * 0.04, h * 0.25, w * 0.92, h * 0.72, '#2c1c1c'); const r = dice(73); for (let k = 0; k < 40; k++) box(g, w * (0.07 + 0.82 * r()), h * (0.32 + 0.56 * r()), 9, 11, ['#b93a35', '#d5cbb8', '#a98035', '#77807c'][k % 4]); for (let k = 0; k <= 3; k++) box(g, w * (0.04 + 0.307 * k) - 2, h * 0.25, 4, h * 0.72, '#a31c26'); };

const DUST = 0xa79f92, upB = [0, 1, 2, 3, 4].map((k) => 4 + 2.95 * k), BALCONIES = [['E', 0.3, 8.3], ['K', 0.15, 3.25], ['M', 0.4, 10.9]];
const birdsHouse = {
  name: 'patision-serifou birds', at: AT, seed: 20765, style: 2, levels: 6, gf: 4, fh: 2.95, back: 0, first: 1, paint: DUST, slab: [0.2, 0xb3aa9c], worn: 0.35,
  // not the style of flats, though it is that: the number of this house makes the game put a scaffold before those, so its balconies are made by hand
  ring: [[-27, 16, 2], [-26.9, 14.2, 2], [-33.3, 14, 2], [-33.3, 12.7, 2], [-34.2, 12.7, 0], [-33.4, 1.1, 1], [-32.1, 1.5, 2], [-31.9, 0.2, 1], [-20.6, 0.8, 2], [-20.7, 2.3, 1], [-14.2, 2.5, 1], [-14.2, 5.9, 1], [-9.5, 6.1, 1], [-9.5, 14.7, 2], [-10.5, 14.3, 1], [-10.5, 15.4, 2], [-11.3, 15.9, 0]],
  frames: { L: { wall: 5 }, M: { wall: 7 }, B: { wall: 9 }, K: { wall: 10 }, G: { wall: 11 }, E: { wall: 12 }, J: { wall: 14 }, A: { wall: 12, from: [0, -3], to: [8.6, -3] }, end: { wall: 12, from: [0, 0], to: [0, -3] } },
  storeys: { 7: [[11.3, 'blind']], 9: [[6.5, 'blind']], 10: [[3.4, 'blind']], 11: [[4.7, 'blind']], 12: [[8.62, 'blind']], 14: [[1.06, 'blind']] },
  plain: [['L', 0, null, -0.8, 4, 0, 0x8d857a], ['M', 0, null, -0.8, 4, 0, 0x8d857a], ['B', 0, null, -0.8, 4, 0, 0x8d857a], ['K', 0, null, -0.8, 4, 0, 0x8d857a], ['G', 0, 1.7, -0.8, 4, 0, 0x8d857a], ['J', 0, null, -0.8, 4, 0, 0x8d857a], ['A', 0, null, -0.8, 4, 0, 0x5d564e], ['end', 0, null, -0.8, 4, 0, 0x8d857a]],
  panes: [['M', 0.6, 3.6, 0.1, 2.8, 0.05, BIG, SMALL], ['M', 4.6, 6.2, 0, 2.6, 0.05, DOOR], ['M', 7.2, 10.6, 0.1, 2.8, 0.05, BIG, SMALL], ['A', 0.4, 2.2, 0, 2.7, 0.05, DOOR]],
  rails: BALCONIES.flatMap(([f, a, b]) => upB.map((y) => [f, a, b, y + 0.12, 0.92, 1.12, 'bars', 0xc9c8c1])),
  boxes: [...BALCONIES.flatMap(([f, a, b]) => upB.map((y) => [f, a, b, y - 0.1, y + 0.12, 0, 1.18, 0xb3aa9c])), ['E', 0.05, 0.55, -0.8, 4, -0.5, 0, PILLAR], ['E', 3.9, 4.4, -0.8, 4, -0.5, 0, PILLAR], ['E', 8, 8.55, -0.8, 4, -0.55, 0, PILLAR], ['E', 0, 8.6, 3.6, 4, -0.3, 0, DUST], ['G', 1.75, 4.7, 3.61, 3.99, -0.3, 0, DUST], ['E', 0, 8.6, 18.75, 19, 0, 0.7, 0xb3aa9c], ['G', 0, 4.7, 18.76, 18.99, 0, 0.3, 0xb3aa9c]],
  floors: [['E', [[0, 0], [8.6, 0], [8.6, -3.05], [0, -3.05]], 3.98, false, 0x8f877b]],
  boards: [...upB.flatMap((y) => [['E', 1.2], ['E', 5.2], ['K', 0.75], ['M', 1.3], ['M', 6.6]].map(([f, u]) => [f, u, u + 1.9, y + 0.12, y + 2.4, 0.05, 'leaf'])), ['B', 0.05, 6.45, 0, 3.2, 0.06, 'birds', 0.25], ['K', 0.05, 3.35, 0, 2.8, 0.06, 'pet', 0.2], ['K', 0.15, 3.25, 2.75, 3.7, 1.2, 'awning', 0, 1.1], ['E', 0.6, 8, 3.1, 3.58, 0.05, 'teal', 0.06], ['A', 2.5, 5.3, 0, 3, 0.06, 'redshop', 0.2], ['A', 5.5, 8.3, 0, 3, 0.06, 'redshop', 0.2]],
  pictures: { leaf: [120, 144, louvre], birds: [576, 288, birds], pet: [230, 195, pet], awning: [310, 100, awning], teal: [444, 29, teal], redshop: [224, 240, redshop] },
  glows: [['B', 1.9, 1.3, 2.6, 2.4, 1.8, 0.9], ['A', 5.4, 1.4, 2.6, 2.4, 1.8, 0.9]],
  street: [['mulberry', 'E', 3, 2.6, 1.15], ['mulberry', 'B', 1.3, 1.6, 0.95], ['mulberry', 'B', 4.4, 1.6, 0.95], ['bollard', 'E', 7.4, 3], ['bollard', 'E', 8.6, 3]],
};

const sport = (g, w, h) => { ground(g, w, h, '#2a2c33'), says(g, 'justsport', w * 0.5, h * 0.5, w * 0.7, 'plain', h * 0.85, '#d6d7da', 800); };
const goods = (g, w, h) => { ground(g, w, h, '#24272c'); const r = dice(81); for (let k = 0; k < 4; k++) { box(g, w * (0.02 + 0.245 * k), h * 0.04, w * 0.225, h * 0.9, '#41474d'); for (let j = 0; j < 9; j++) box(g, w * (0.04 + 0.245 * k + 0.16 * r()), h * (0.25 + 0.2 * (j % 4)), 12, 9, ['#c9cbcb', '#a33238', '#4c6d8c', '#23262a'][j % 4]); } };
const sale = (g, w, h) => { ground(g, w, h, '#d9d8d2'), box(g, 0, 0, w, h * 0.09, '#b7232c'), (g.fillStyle = '#2f8a50'), g.beginPath(), g.ellipse(w * 0.4, h * 0.45, w * 0.2, h * 0.17, 0.2, 0, 7), g.fill(), (g.fillStyle = '#e0b52f'), g.beginPath(), g.ellipse(w * 0.66, h * 0.43, w * 0.17, h * 0.16, -0.2, 0, 7), g.fill(), (g.fillStyle = '#b7232c'), g.beginPath(), g.ellipse(w * 0.45, h * 0.74, w * 0.18, h * 0.15, 0, 0, 7), g.fill(); };
const pasted = (g, w, h) => { ground(g, w, h, '#77736c'); const r = dice(91); for (let k = 0; k < 14; k++) box(g, w * (0.05 + 0.5 * r()), h * (0.25 + 0.5 * r()), w * 0.38, h * 0.09, ['#d6d4cc', '#5b4a93', '#c9c7be', '#b8353a'][k % 4]); };
const corner = (g, w, h) => { ground(g, w, h, '#3a3d40'), box(g, 0, 0, w, h * 0.16, '#d8d5cb'), scribble(g, w * 0.1, h * 0.04, w * 0.8, h * 0.08, '#a3342c', 95), box(g, w * 0.05, h * 0.24, w * 0.55, h * 0.7, '#8fa0a5'), box(g, w * 0.66, h * 0.2, w * 0.28, h * 0.76, '#54606a'); for (let k = 0; k < 6; k++) box(g, w * (0.08 + 0.17 * (k % 3)), h * (0.3 + 0.3 * (k >> 2)), w * 0.13, h * 0.2, ['#e5e3db', '#d7b53f', '#9cb7c4'][k % 3]); };

const SLATE = 0x4b5a7c, CHALK = 0xd2cdc2, SOOT = 0x45474c, upJ = [0, 1, 2, 3, 4].map((k) => 4.6 + 3 * k);
const just = {
  name: 'patision-serifou sport', at: AT, seed: 6707, levels: 6, gf: 4.6, fh: 3, back: 0, first: 1, paint: 0xaea596, slab: [0.24, CHALK], worn: 0.3,
  flats: { rail: 'wall', iron: CHALK, cloth: false },
  ring: [[-41.3, -25.9, 2], [-41.4, -27, 2], [-27.9, -26.2, 2], [-27.9, -28.2, 2], [-27, -28.2, 2], [-27, -29.8, 0], [-10, -29.1, 1], [-9.9, -10.7, 1], [-15.2, -10.7, 1], [-15.2, -7.5, 1], [-41.6, -8.6, 2], [-41.6, -9.5, 1], [-43.3, -9.5, 0], [-42.3, -26.1, 2]],
  frames: { E: { wall: 6 }, G: { wall: 7 }, K: { wall: 8 }, B: { wall: 9 }, J: { wall: 11 }, A: { wall: 6, from: [0, -3], to: [15.5, -3] }, end: { wall: 6, from: [15.5, -3], to: [15.5, 0] } },
  storeys: { 6: [[0.3, 'blind'], [8, 'flats', { rail: 'wall', iron: SLATE }], [15.4, 'flats', { rail: 'wall', iron: SLATE }], [18.42, 'flats', { rail: 'bars', iron: 0xb9b8b0 }]], 7: [[5.3, 'flats']], 8: [[3.2, 'blind']], 9: [[0.4, 'blind'], [12.6, 'flats'], [26, 'flats'], [26.42, 'blind']], 11: [[1.7, 'blind']] },
  plain: [['E', 15.5, null, -0.8, 4.6, 0, 0x8c1a22], ['G', 0, 2.3, -0.8, 4.6, 0, SOOT], ['K', 0, null, -0.8, 4.6, 0, SOOT], ['B', 0, 13.2, -0.8, 4.6, 0, 0x7d776c], ['B', 13.2, null, -0.8, 4.6, 0, SOOT], ['J', 0, null, -0.8, 4.6, 0, 0x7d776c], ['A', 0, null, -0.8, 4.6, 0, 0x4b4742], ['end', 0, null, -0.8, 4.6, 0, 0x8a8375]],
  panes: [['B', 10.1, 13, 0, 3.7, 0.05, DOOR, 0, 2], ['E', 16, 18.1, 0.1, 2.9, 0.05, SHOP, SMALL], ['A', 12.8, 15.2, 0.1, 3, 0.05, SHOP, SMALL], ['B', 15.6, 17, 3, 4, 0.05, WINDOW, 0, 1, 1]],
  boxes: [
    ...[0.05, 7, 12.4, 14.95].map((u) => ['E', u, u + 0.5, -0.8, 4.6, -0.5, 0, 0x8f8a80]), ['E', 0, 15.5, 4.2, 4.6, -0.3, 0, 0xaea596], ['G', 2.3, 5.25, 4.21, 4.59, -0.3, 0, 0xaea596],
    ['E', 0, 15.4, 19.6, 19.85, 0, 1.3, CHALK], ['G', 0, 5.3, 19.61, 19.84, 0, 0.9, CHALK], ['B', 0, 26.4, 19.6, 19.85, 0, 1.2, CHALK], ['B', 24.2, 24.8, -0.8, 4.6, 0, 0.12, 0x6f6b64],
  ],
  floors: [['E', [[0, 0], [15.5, 0], [15.5, -3.05], [0, -3.05]], 4.58, false, 0x8d867a]],
  cloths: [['E', 7.3, 12.2, 4.15, 1.6, 0.8, 0xddd5c0], ['E', 3.6, 8, upJ[1] + 2.7, 1.5, 1, 0xcfc7b4], ['E', 8.3, 13.4, upJ[1] + 2.7, 1.5, 1, 0xc4bcaa], ['E', 3.4, 7.8, upJ[2] + 2.7, 1.4, 0.8, 0xc58a45], ['E', 0.6, 7.8, upJ[4] + 2.7, 1.4, 0.5, 0xcfc7b4], ['B', 13, 25.6, upJ[3] + 2.7, 1.3, 0.8, 0xc99a3f]],
  boards: [['A', 0.3, 6.3, 3.2, 4.2, 0.1, 'sport', 0.3], ['A', 0.3, 6.3, 0, 3.15, 0.06, 'goods', 0.15], ['A', 6.6, 9.4, 0, 3.4, 0.06, 'redshop', 0.2], ['A', 9.6, 12.4, 0, 3.4, 0.06, 'redshop', 0.2],
    ['E', 0.08, 0.52, 0.2, 2.8, 0.04, 'pasted'], ['E', 7.03, 7.47, 0.2, 2.8, 0.04, 'pasted'], ['K', 0.1, 3.1, 0.2, 3.4, 0.06, 'goods', 0.15],
    ['B', 0.3, 3.1, 0, 3.3, 0.06, 'corner', 0.06], ['B', 3.4, 6.3, 0, 3, 0.06, 'grey'], ['B', 6.6, 9.7, 0, 3.2, 0.06, 'maroon'], ['B', 17.6, 19.9, 0.3, 3.6, 0.06, 'sale'], ['B', 20, 24.1, 0.2, 4, 0.06, 'goods', 0.15]],
  pictures: { sport: [540, 90, sport], goods: [400, 210, goods], redshop: [224, 240, redshop], pasted: [40, 220, pasted], corner: [224, 264, corner], grey: [140, 150, roller('#6d7074', '#4f5256')], maroon: [140, 150, roller('#4d2024', '#321316')], sale: [160, 230, sale] },
  glows: [['A', 3.3, 1.4, 2.8, 3, 2, 1], ['A', 9.6, 1.4, 2.8, 3, 2, 1]],
  street: [['mulberry', 'G', 5, 1.4, 1.1], ['mulberry', 'B', 3.7, 1.9, 0.9], ['mulberry', 'B', 9.7, 1.9, 0.95], ['mulberry', 'B', 19.6, 1.9, 1], ['mulberry', 'E', 11.5, 2.8, 0.55]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_11': { 3493: white, 20765: birdsHouse }, '18_12': { 2596: arcade }, '17_11': { 6707: just } };
