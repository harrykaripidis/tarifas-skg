// Ανδρέα Συγγρού with Ζαν Μωρεάς. Measured on Mapillary 504031514590946, 1382507855534841, 563622351567281, 157360653419561, 1994166637419945 (March 2022), 1405746669871731, 314657720614663, 701468394637374, 149923814185947 and 2702691006706348 (February 2022).
// The two office houses south of the crossing stand on pillars over one arcade: their ground floors are drawn 4.25 m behind the fronts, in the line of the narrow tower on the side street.
import { BIG, CAFE, DOOR, OFFICE, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-957, 1460];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const scrawl = (g, x, y, w, h, col, seed, thick = 3) => { const r = dice(seed), n = 6; (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = g.lineJoin = 'round'); for (let k = 0; k < n; k++) { const a = x + (w * k) / n, b = (w / n) * 1.3, at = () => [a + b * r(), y + h * r()]; g.beginPath(), g.moveTo(a, y + h * (0.1 + 0.2 * r())), g.bezierCurveTo(...at(), ...at(), a + b * 0.5, y + h * (0.8 + 0.2 * r())), g.bezierCurveTo(...at(), ...at(), a + b, y + h * r()), g.stroke(); } };
const slats = (back, line, step) => (g, w, h) => { ground(g, w, h, back); (g.fillStyle = line); for (let y = 2; y < h; y += step) g.fillRect(0, y, w, step * 0.45); };

const PINK = '#c4126b';
function popDoor(g, w, h) {
  ground(g, w, h, PINK); const m = h / 4.4;
  (g.fillStyle = '#f0e6ea'); for (const x of [0, 0.16, 0.82, 0.98]) g.fillRect(w * x, 0, 5, m * 1.75); for (const y of [0, 0.35, 1.4, 1.7]) g.fillRect(0, m * y, w, 5);
  (g.lineWidth = 9), (g.lineJoin = 'round'), (g.strokeStyle = '#1d2b3a'), (g.font = `800 ${m * 0.75}px sans-serif`), (g.textAlign = 'center'), (g.textBaseline = 'middle'), g.strokeText('pop', w / 2, m * 0.82), says(g, 'pop', w / 2, m * 0.82, w, 'plain', m * 0.75, '#d5efe9', 800);
  (g.fillStyle = '#17181b'), g.fillRect(0, m * 1.8, w, h), (g.fillStyle = PINK), g.fillRect(w * 0.1, m * 2.15, w * 0.8, h);
  (g.strokeStyle = '#2a1420'), (g.lineWidth = 7), g.beginPath(), g.moveTo(w * 0.24, h), g.lineTo(w * 0.24, m * 2.5), g.lineTo(w * 0.76, m * 2.5), g.lineTo(w * 0.76, h), g.stroke();
  (g.fillStyle = '#f2dfe8'), g.fillRect(w * 0.43, m * 2.85, w * 0.14, w * 0.14), says(g, 'P', w / 2, m * 2.85 + w * 0.075, w, 'plain', w * 0.13, PINK, 800);
}
function market(g, w, h) {
  ground(g, w, h, PINK); (g.fillStyle = '#e9d6df'); for (const x of [0.005, 0.2, 0.4, 0.61, 0.8, 0.985]) g.fillRect(w * x, 0, 4, h); g.fillRect(0, h * 0.1, w, 4);
  const r = dice(9); for (let k = 0; k < 40; k++) (g.fillStyle = ['#e9a32c', '#d9502c', '#f1dcc0', '#6b8f3a'][k % 4]), g.beginPath(), g.arc(w * (0.04 + 0.14 * r()), h * (0.4 + 0.16 * r()), 9, 0, 7), g.fill();
  (g.fillStyle = '#b5793f'), g.fillRect(w * 0.05, h * 0.55, w * 0.13, h * 0.24);
  g.save(), g.translate(w * 0.3, h * 0.42), g.rotate(-Math.PI / 2), says(g, 'Online Μάρκετ', 0, 0, h * 0.55, 'plain', h * 0.1, '#f6ecf1'), g.restore();
  (g.fillStyle = '#6f6259'), g.fillRect(w * 0.42, 0, w * 0.07, h), (g.fillStyle = '#d9d6d2'), g.fillRect(w * 0.64, h * 0.36, w * 0.09, h * 0.34), (g.fillStyle = '#e2b591'), g.beginPath(), g.ellipse(w * 0.9, h * 0.62, w * 0.05, h * 0.25, 0.5, 0, 7), g.fill();
  (g.fillStyle = '#26262a'), g.fillRect(0, h * 0.94, w, h * 0.06);
}
const LOUVRE = slats('#a5a29b', '#3c3b38', 9);
const CONCRETE = 0xbfbab1, FIN = 0xcac5bc, up = (n, gf, fh) => Array.from({ length: n }, (_, k) => gf + fh * k);
const popUp = up(6, 4.6, 3.1);
const pop = {
  name: 'syggrou-moreas pop', at: AT, seed: 14859, levels: 7, gf: 4.6, fh: 3.1, back: 0, first: 9, paint: CONCRETE, slab: [0.2, CONCRETE],
  ring: [[0, 17.8, 1], [4.7, 13.1, 1], [7.5, 16.3, 1], [10.5, 13.5, 1], [31.9, 36.7, 1], [24.5, 43.5, 0]],
  frames: { S: { wall: 0 }, F: { wall: 1 }, T: { wall: 2 }, M: { wall: 3 }, B: { wall: 4 }, A: { wall: 0, from: [0, -4.25], to: [6.65, -4.25] } },
  storeys: { 0: [[6.65, 'blind']], 1: [[4.25, 'blind']], 2: [[4.1, 'blind']], 3: [[31.56, 'blind']], 4: [[10.05, 'blind']] },
  plain: [['A', 0, null, -0.8, 4.6, 0, 0x8d857c], ['T', 0, null, -0.8, 4.6, 0, CONCRETE], ['M', 0, null, -0.8, 4.6, 0, 0xa9a49b], ['B', 0, null, -0.8, 4.6, 0, 0xa9a49b]],
  panes: [
    ...popUp.slice(0, 3).map((y, k) => ['S', 0.7, 5.95, y + 1.15, y + 2.75, 0.04, BIG, OFFICE, 4, k + 1]), ...popUp.map((y, k) => ['T', 0.8, 3.3, y + 1.15, y + 2.75, 0.04, BIG, OFFICE, 2, k + 1]),
    ...popUp.map((y, k) => ['M', 1, 30.5, y + 1, y + 2.6, 0.04, BIG, OFFICE, 12, k + 1]), ['M', 18, 29.8, 0.4, 3.2, 0.05, BIG, SMALL, 5], ['M', 13, 14.6, 0, 2.6, 0.05, DOOR],
  ],
  boxes: [
    ['S', 0, 0.62, -0.8, 23.9, -0.6, 0.5, FIN], ['S', 6.02, 6.64, -0.8, 23.9, -0.6, 0.5, FIN], ['T', 0, 0.7, -0.8, 23.3, 0, 0.3, FIN], ['T', 3.4, 4.05, -0.8, 23.3, 0, 0.3, FIN],
    ...popUp.flatMap((y) => [['S', 0.62, 6.02, y - 0.1, y + 1.12, 0, 0.42, 0x9b978f], ['T', 0.7, 3.4, y - 0.1, y + 1.12, 0, 0.42, 0x9b978f]]),
    ...popUp.slice(3).map((y) => ['S', 0.62, 6.02, y + 1.12, y + 2.8, 0, 0.3, 0x555a62]), ['S', 0.62, 6.02, 23.1, 24, 0, 0.45, 0x5f6e66],
  ],
  floors: [['S', [[0, 0], [6.65, 0], [6.65, -4.3], [0, -4.3]], 4.48, false, 0x9d978d]],
  boards: [...popUp.flatMap((y) => [['S', 0.64, 6, y - 0.05, y + 1.1, 0.45, 'louvre'], ['T', 0.72, 3.38, y - 0.05, y + 1.1, 0.45, 'louvre']]), ['T', 0.75, 3.35, 0, 4.4, 0.06, 'popDoor', 0.3], ['A', 0.1, 6.55, 0, 4.4, 0.06, 'market', 0.35], ['T', 0.08, 0.62, 2.7, 3, 0.33, 'street']],
  pictures: { louvre: [220, 54, LOUVRE], popDoor: [240, 406, popDoor], market: [560, 382, market], street: plate(110, 60, '#1d4f9b', [['ΟΔΟΣ', 0.28, 'plain', 16, '#fff'], ['ΖΑΝ ΜΩΡΕΑΣ', 0.68, 'plain', 18, '#fff']]) },
  street: [['clear', 'S', 5, 12.2, 8, 'tree'], ['clear', 'S', 1, 18.5, 5.5, 'tree'], ['clear', 'S', -7, 13.5, 7.5, 'tree']],
  glows: [['A', 3.3, 1.4, 3, 3, 2, 1], ['T', 2, 1.2, 3, 1.6, 2, 1]],
};

const NAVY = '#1f2c4a';
function chicks(g, w, h) {
  ground(g, w, h, '#e4e2dc'), (g.strokeStyle = '#8c8a86'), (g.lineWidth = 3), g.strokeRect(1, 1, w - 2, h - 2);
  for (const s of [-1, 1]) { (g.strokeStyle = NAVY), (g.lineWidth = 4); for (const r of [8, 15, 22]) g.beginPath(), g.arc(w / 2 + s * 17, h * 0.26, r, s < 0 ? Math.PI * 0.45 : 0, s < 0 ? Math.PI : Math.PI * 0.55), g.stroke(); (g.fillStyle = NAVY), g.beginPath(), g.arc(w / 2 + s * 10, h * 0.17, 6, 0, 7), g.fill(); (g.fillStyle = '#c0353a'), g.beginPath(), g.arc(w / 2 + s * 10, h * 0.09, 3.5, 0, 7), g.fill(); }
  says(g, 'Cool Chicks', w / 2, h * 0.62, w * 0.42, 'slab', h * 0.24, NAVY), says(g, 'TASTE LOVE', w / 2, h * 0.86, w * 0.3, 'slab', h * 0.09, '#b0383c');
  for (const [x, s, a, b] of [[0.05, 1, 'Crispy', 'Chicken'], [0.95, 1, 'Home', 'Delivery']]) g.save(), g.translate(w * x, h * 0.5), g.rotate((s * Math.PI) / 2), says(g, a, -h * 0.05, -h * 0.09, h * 0.7, 'slab', h * 0.15, '#b0383c'), says(g, b, 0, h * 0.09, h * 0.8, 'slab', h * 0.15, NAVY), g.restore();
}
function chickDoors(g, w, h) {
  ground(g, w, h, '#dcdad5'); (g.fillStyle = '#3b3e45'), g.fillRect(w * 0.6, h * 0.03, w * 0.38, h * 0.09), says(g, '69', w * 0.47, h * 0.09, w * 0.2, 'plain', h * 0.13, NAVY, 800);
  (g.fillStyle = NAVY), g.beginPath(), g.moveTo(w * 0.09, h * 0.36), g.quadraticCurveTo(w * 0.21, h * 0.7, w * 0.1, h * 0.94), g.quadraticCurveTo(w * -0.02, h * 0.75, w * 0.09, h * 0.36), g.fill(); (g.fillStyle = '#c0353a'); for (const [x, y] of [[0.05, 0.3], [0.13, 0.25]]) g.beginPath(), g.arc(w * x, h * y, 7, 0, 7), g.arc(w * x + 9, h * y, 7, 0, 7), g.fill();
  g.save(), g.beginPath(), g.rect(w * 0.4, h * 0.38, w * 0.59, h * 0.58), g.clip(), (g.strokeStyle = NAVY), (g.lineWidth = h * 0.13); for (const [x, r] of [[0.62, 0.52], [0.62, 0.24], [0.98, 0.52], [0.98, 0.24]]) g.beginPath(), g.arc(w * x, h * 0.4, h * r, 0.1, Math.PI * 0.95), g.stroke(); g.restore();
  (g.fillStyle = '#e3c53f'), g.fillRect(w * 0.27, h * 0.45, w * 0.05, h * 0.17), (g.strokeStyle = '#96948f'), (g.lineWidth = 2); for (const x of [0.2, 0.39, 0.58, 0.72, 0.86]) g.strokeRect(w * x, h * 0.14, 1, h * 0.86); (g.fillStyle = '#55565a'), g.fillRect(0, h * 0.96, w, h * 0.04);
}
const tags = (g, w, h) => { ground(g, w, h, '#c4beb4'); for (let k = 0; k < 5; k++) scrawl(g, w * 0.12, h * (0.05 + 0.18 * k), w * 0.76, h * 0.14, ['#26262a', '#26262a', '#4d5a66', '#3f8f8c'][k % 4], 31 + k * 7); };
const coolUp = up(5, 4.6, 3.1), PALE = 0xcdc7bf;
const cool = {
  name: 'syggrou-moreas chicks', at: AT, seed: 14854, levels: 6, gf: 4.6, fh: 3.1, back: 0, first: 9, paint: PALE, slab: [0.2, PALE],
  ring: [[24.5, 43.5, 1], [15.3, 52.2, 2], [-9.2, 26.6, 1], [0, 17.8, 0]],
  frames: { C: { wall: 2 }, R: { wall: 0 }, Y: { wall: 1 }, A: { wall: 2, from: [0, -4.25], to: [11.1, -4.25] }, end: { wall: 2, from: [11.1, -4.25], to: [12.73, -4.25] } },
  storeys: { 2: [[12.73, 'blind']] },
  plain: [['A', 0, null, -0.8, 4.6, 0, 0x8d857c], ['end', 0, null, -0.8, 4.6, 0, 0x77726b], ['R', 0, null, -0.8, 4.6, 0, 0xa9a49b], ['Y', 0, 31.1, -0.8, 4.6, 0, 0xaaa59c]],
  panes: [...coolUp.map((y, k) => ['C', 1.1, 11.6, y + 0.85, y + 2.75, 0.04, BIG, OFFICE, 9, k + 1]), ['A', 1.9, 3.9, 0, 2.5, 0.05, DOOR], ['A', 1.9, 3.9, 3, 4.2, 0.05, BIG, OFFICE, 2]],
  boxes: [
    ['C', 0, 1.1, -0.8, 20.3, -1, 0.35, PALE], ['C', 11.6, 12.7, -0.8, 20.3, -1.1, 0.35, PALE], ['C', 1.1, 11.6, 19.8, 20.35, 0, 0.6, PALE],
    ...coolUp.flatMap((y) => [['C', 1.1, 11.6, y - 0.2, y + 0.2, 0, 0.6, 0xb9b2a8], ['C', 1.1, 11.6, y + 0.2, y + 0.8, 0, 0.12, 0x8f7363]]),
    ...[4.55, 8.05].map((u) => ['C', u, u + 0.12, 4.8, 19.8, 0, 0.55, PALE]),
    ...[[1.4, 4], [5.4, 4], [9.4, 4], [1.3, 3], [2.4, 3], [5, 3], [10.4, 3], [6.9, 2], [8.5, 2], [3.4, 1], [5.6, 1], [7.1, 1]].map(([u, k]) => ['C', u, u + 0.8, coolUp[k] + 0.21, coolUp[k] + 0.8, 0.14, 0.5, 0xd8d6d0]),
  ],
  floors: [['C', [[0, 0], [12.73, 0], [12.73, -4.3], [0, -4.3]], 4.48, false, 0xa39c91]],
  boards: [['A', 4.3, 10.9, 2.95, 4.4, 0.08, 'chicks', 0.4], ['A', 4.3, 10.9, 0, 2.92, 0.06, 'chickDoors', 0.12], ['C', 0.05, 1.05, 0.1, 2.3, 0.38, 'tags'], ['C', 11.65, 12.65, 0.3, 2.2, 0.38, 'tags']],
  pictures: { chicks: [660, 145, chicks], chickDoors: [528, 234, chickDoors], tags: [90, 200, tags] },
  street: [['clear', 'C', 5, 12.2, 11, 'tree']],
  glows: [['A', 7.6, 1.4, 3.4, 3, 2.2, 1]],
};

function copySign(g, w, h) {
  ground(g, w, h, '#cfccc3'); const y = h * 0.54; says(g, 'COPYLAND', w * 0.51, y, w * 0.26, 'plain', h * 0.72, '#1f2350', 800), says(g, 'www.', w * 0.335, y + 5, w * 0.08, 'plain', h * 0.38, '#1f2350'), says(g, '.gr', w * 0.665, y + 5, w * 0.05, 'plain', h * 0.38, '#1f2350');
  for (const x of [0.13, 0.85]) says(g, 'Print', w * (x - 0.03), h * 0.3, w * 0.12, 'slab', h * 0.42, '#56635f'), says(g, '& copy', w * x, h * 0.72, w * 0.14, 'slab', h * 0.42, '#56635f');
  (g.fillStyle = '#99958b'), g.fillRect(w * 0.26, 0, 2, h), g.fillRect(w * 0.73, 0, 2, h);
}
function icons(g, w, h) {
  ground(g, w, h, '#1d1512'); const r = dice(5); for (let k = 0; k < 15; k++) { const x = w * (0.08 + 0.13 * (k % 3)), y = h * (0.12 + 0.16 * Math.floor(k / 3)); (g.fillStyle = '#c59a45'), g.fillRect(x, y, w * 0.1, h * 0.13), (g.fillStyle = ['#7c2d22', '#4b3a28', '#8a5a2c'][Math.floor(r() * 3)]), g.fillRect(x + 3, y + 4, w * 0.1 - 6, h * 0.13 - 7); }
  (g.fillStyle = '#6b1a14'), g.fillRect(w * 0.5, 0, 5, h), g.fillRect(w * 0.94, 0, 5, h), g.fillRect(0, 0, w, 5), (g.fillStyle = '#4a3527'), g.fillRect(w * 0.56, h * 0.25, w * 0.34, h * 0.75);
}
function blinds(g, w, h) {
  ground(g, w, h, '#23282c'); (g.fillStyle = '#2f6f9e'), g.fillRect(w * 0.01, 0, w * 0.47, h * 0.62), g.fillRect(w * 0.51, 0, w * 0.48, h * 0.78); (g.fillStyle = 'rgba(15,40,70,.25)'); for (let x = 0; x < w; x += 22) g.fillRect(x, 0, 6, h * 0.78);
  (g.fillStyle = '#23282c'), g.fillRect(w * 0.48, 0, w * 0.03, h), (g.fillStyle = '#b9bcb8'), g.fillRect(w * 0.05, h * 0.74, w * 0.38, h * 0.12), (g.fillStyle = '#8b9290'), g.fillRect(0, h * 0.86, w, h * 0.14), g.fillRect(w * 0.51, h * 0.78, w * 0.48, h * 0.1);
}
function copiers(g, w, h) {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#56615f'), f.addColorStop(0.5, '#2c3332'), f.addColorStop(1, '#3f4744'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#d3dad2'), g.fillRect(w * 0.15, h * 0.16, w * 0.22, 4), g.fillRect(w * 0.52, h * 0.2, w * 0.22, 4);
  for (const [x, y, a] of [[0.1, 0.62, 0.34], [0.52, 0.66, 0.3]]) (g.fillStyle = '#a9aca6'), g.fillRect(w * x, h * y, w * a, h * 0.24), (g.fillStyle = '#4a4f50'), g.fillRect(w * x, h * (y - 0.05), w * a, h * 0.05), (g.fillStyle = '#e8e8e2'), g.fillRect(w * (x + a * 0.7), h * (y + 0.05), w * 0.12, h * 0.025);
  (g.fillStyle = 'rgba(205,220,215,.12)'), g.beginPath(), g.moveTo(w * 0.3, h), g.lineTo(w * 0.62, 0), g.lineTo(w * 0.85, 0), g.lineTo(w * 0.53, h), g.fill();
  (g.strokeStyle = '#b9bab4'), (g.lineWidth = 7), g.strokeRect(3, 3, w - 6, h - 6), (g.fillStyle = '#8d8b84'), g.fillRect(0, h * 0.93, w, h * 0.07);
}
function copyDoor(g, w, h) {
  ground(g, w, h, '#2b3130'); for (const [x, y, c] of [[0.12, 0.2, '#e4e6e0'], [0.12, 0.42, '#8a6db0'], [0.15, 0.62, '#c9d6cf'], [0.62, 0.3, '#e4e6e0'], [0.76, 0.3, '#dfe3dc']]) (g.fillStyle = c), g.fillRect(w * x, h * y, w * 0.11, h * 0.14);
  (g.strokeStyle = '#a5a8a4'), (g.lineWidth = 6); for (const x of [0.02, 0.32, 0.5, 0.68]) g.strokeRect(w * x, 3, w * (x === 0.02 || x === 0.68 ? 0.3 : 0.18), h - 6);
}
const HONEY = 0xcfb688, IRON = 0x2f302f, copyUp = up(5, 3.75, 3);
const copy = {
  name: 'syggrou-moreas copyland', at: AT, seed: 11711, levels: 6, gf: 3.75, fh: 3, back: 0, first: 1, paint: HONEY, slab: [0.2, 0xc3b28e], flats: { rail: 'bars', iron: IRON, cloth: 0x3b4a46, stripes: false },
  ring: [[14.5, 3.3, 1], [22, -3.4, 0], [34.7, 10, 2], [32, 13.3, 0], [26.8, 17.8, 1]],
  frames: { S: { wall: 0 }, M: { wall: 4 } },
  storeys: { 0: [[2.7, 'flats'], [4.8, 'blind'], [10.06, 'flats']], 4: [[5.4, 'blind'], [12.2, 'flats'], [19.01, 'flats']] },
  plain: [['S', 0, null, -0.8, 3.75, 0, 0xb9b3a6], ['M', 0, 8.3, -0.8, 3.75, 0, 0xc2a878], ['M', 8.3, null, -0.8, 3.75, 0, 0x8f8a80]],
  panes: [
    ['M', 10.4, 12, 0, 2.5, 0.05, DOOR], ['M', 13.6, 17.6, 0.3, 2.7, 0.05, BIG, SMALL, 2],
    ...copyUp.flatMap((y, k) => [['S', 2.75, 4.75, y + 0.02, y + 2.96, 0.04, WINDOW, 0, 1, k + 1], ['M', 1.6, 4.3, y + 0.02, y + 2.96, 0.04, WINDOW, 0, 1, k + 1]]),
  ],
  boxes: [
    ['S', 0, 10.06, 3.5, 3.73, 0, 1.3, 0xc9b78f], ['M', 0, 19, 3.51, 3.72, 0, 1.3, 0xc9b78f], ['S', -0.02, 0.3, -0.8, 3.5, 0, 0.12, 0xd0cabd], ['S', 2.35, 2.7, -0.8, 3.2, 0, 0.12, 0xd0cabd], ['S', 9.6, 10.08, -0.8, 3.5, 0, 0.13, 0xd6d2c8],
    ['M', -0.02, 0.75, -0.8, 3.5, 0, 0.14, 0xd6d2c8], ['M', 5.15, 5.75, -0.8, 3, 0, 0.12, 0xa7a196], ['M', 8.2, 8.6, -0.8, 3.5, 0, 0.12, 0xa7a196], ['S', 5.2, 7.35, 2.15, 2.42, 0, 0.35, 0xc9cac6],
    ['M', 1.6, 2.5, 2.85, 3.4, 0, 0.35, 0xd2d0c8], ['M', 4.6, 5.5, 2.85, 3.4, 0, 0.35, 0xd2d0c8], ['S', 0, 10.06, 18.75, 19, 0, 1.2, 0xc9b78f], ['M', 0, 19, 18.76, 18.99, 0, 1.2, 0xc9b78f],
  ],
  rails: [['S', 0.1, 10, 19, 0.9, 1.1, 'bars', IRON], ['M', 0.1, 18.9, 19, 0.9, 1.1, 'bars', IRON], ['M', 0, 4.4, 0, 0.9, 2.6, 'bars', 0x26282a]],
  boards: [['S', 0.32, 2.33, 1.95, 3.2, 0.2, 'byzantine', 0.1], ['S', 0.32, 2.33, 0, 1.93, 0.06, 'icons', 0.2], ['S', 2.72, 9.58, 2.55, 3.2, 0.18, 'copySign', 0.25], ['S', 2.75, 5.1, 0.1, 2.53, 0.06, 'copiers', 0.15], ['S', 7.4, 9.55, 0.1, 2.53, 0.06, 'copiers', 0.15], ['S', 5.25, 7.3, 0, 2.14, 0.06, 'copyDoor', 0.15], ['M', 0.8, 5.1, 0, 2.8, 0.06, 'blinds', 0.05], ['M', 5.8, 8.15, 0, 2.8, 0.06, 'blinds', 0.05], ['M', 0.1, 0.65, 0.1, 1.5, 0.17, 'tag'], ['M', 0.1, 0.68, 1.9, 2.2, 0.17, 'street']],
  pictures: {
    byzantine: plate(210, 130, '#a02a20', [['ΕΡΓΑΣΤΗΡΙΟ', 0.62, 'plain', 19, '#d8b04a'], ['ΒΥΖΑΝΤΙΝΗΣ ΑΓΙΟΓΡΑΦΙΑΣ', 0.82, 'plain', 19, '#d8b04a']]), icons: [200, 190, icons], copySign: [690, 65, copySign], blinds: [344, 224, blinds], copiers: [220, 228, copiers], copyDoor: [170, 178, copyDoor],
    tag: [60, 150, tags], street: pop.pictures.street,
  },
  street: [['clear', 'S', 5, 12, 10, 'tree']],
  glows: [['S', 6.2, 1.2, 3, 3, 2, 1]],
};

const GREY = 0x74777a, BLACK = 0x17181a;
const dark = {
  name: 'syggrou-moreas dark corner', at: AT, seed: 3542, levels: 3, gf: 3.9, fh: 3, back: 0, first: 1, paint: GREY, slab: [0.24, 0xa3a4a3], flats: { rail: 'bars', iron: 0x55585a, cloth: false },
  ring: [[2.5, -26.6, 1], [-10.1, -14.5, 1], [-15.3, -19.9, 0], [-3.1, -32.7, 0]],
  frames: { S: { wall: 0 }, M: { wall: 1 } },
  storeys: { 0: [[6.4, 'flats'], [17.47, 'blind']], 1: [[7.5, 'flats']] },
  plain: [['S', 0, null, -0.8, 3.9, 0, 0x6d6f70], ['M', 0, null, -0.8, 3.9, 0, 0x5a5c5d]],
  panes: [['S', 0.5, 7.9, 0.1, 2.7, 0.05, BIG, CAFE, 5], ['M', 2.6, 7, 0.1, 2.7, 0.05, BIG, CAFE, 3], ['S', 9, 10.4, 0, 2.5, 0.05, DOOR], ['S', 11, 16.8, 0.3, 2.8, 0.05, BIG, SMALL, 3], ...[0, 1].flatMap((k) => [8, 11.2, 14.4].map((u) => ['S', u - 0.6, u + 2.3, 3.92 + 3 * k, 6.86 + 3 * k, 0.04, WINDOW, 0, 1, k + 1]))],
  boxes: [['S', 0, 6.4, 9.7, 9.95, 0, 1.1, 0xa3a4a3], ['M', 0, 7.5, 9.71, 9.94, 0, 1.1, 0xa3a4a3], ['M', 0.4, 2.2, -0.3, 2.3, 0, 0.1, 0x222425]],
  cloths: [['S', 0.1, 8.6, 3.5, 2.7, 0.9, BLACK], ['M', 0.8, 7.4, 3.5, 2.4, 0.9, BLACK]],
  boards: [], pictures: {},
  street: [['cypress', 'M', 3.4, 3, 1.3], ['cypress', 'M', 4.3, 2.8, 1.15], ['cypress', 'M', 2.6, 2.9, 1.05], ['clear', 'S', 9.5, 3.5, 3, 'tree'], ['mulberry', 'S', 1.6, 4, 0.5], ['planter', 'S', 4, 3.4], ['planter', 'S', 6.6, 3.4], ['bush', 'M', 0.8, 1.6, 0.6], ...[5.6, 6.7].map((u) => ['scooter', 'M', u, 2])],
  glows: [['S', 4.2, 1.4, 3, 3.4, 2, 1]],
};

function posters(g, w, h) {
  ground(g, w, h, '#4a4640'); (g.fillStyle = '#6a6f6c'), g.fillRect(6, 4, w - 12, h * 0.24), scrawl(g, w * 0.08, h * 0.05, w * 0.8, h * 0.18, '#2a2a2c', 8, 4); const r = dice(21);
  for (let k = 0; k < 10; k++) { const x = w * (0.02 + 0.195 * (k % 5)), y = h * (0.3 + 0.27 * Math.floor(k / 5)); (g.fillStyle = ['#a92a2c', '#b33a34', '#3d4f86', '#d6d2c8', '#8d2430'][Math.floor(r() * 5)]), g.fillRect(x, y, w * 0.185, h * 0.26), (g.fillStyle = 'rgba(240,235,225,.7)'); for (let j = 0; j < 4; j++) g.fillRect(x + 5, y + 7 + j * 13, w * 0.12 * (0.5 + r() * 0.5), 4); }
  (g.fillStyle = '#33302c'), g.fillRect(0, h * 0.85, w, h * 0.15), scrawl(g, w * 0.1, h * 0.87, w * 0.8, h * 0.1, '#8b98a0', 14, 2);
}
function painted(g, w, h) {
  ground(g, w, h, '#3b403f'); (g.strokeStyle = '#6d706c'), (g.lineWidth = 4); for (let k = 0; k <= 6; k++) g.strokeRect((w * k) / 6, 0, 1, h); g.strokeRect(0, h * 0.32, w, 1);
  scrawl(g, w * 0.2, h * 0.08, w * 0.35, h * 0.2, '#d6d8d4', 5, 3), scrawl(g, w * 0.7, h * 0.12, w * 0.26, h * 0.25, '#dfe1dd', 11, 5), scrawl(g, w * 0.62, h * 0.48, w * 0.34, h * 0.4, '#2f9d74', 17, 7);
  for (const [x, s] of [[0.06, 3], [0.24, 7], [0.43, 13]]) { const r = dice(s); g.beginPath(), g.moveTo(w * x, h * (0.45 + 0.1 * r())), g.lineTo(w * (x + 0.17), h * (0.4 + 0.1 * r())), g.lineTo(w * (x + 0.2), h * (0.6 + 0.2 * r())), g.lineTo(w * (x + 0.13), h * 0.95), g.lineTo(w * (x - 0.03), h * (0.85 + 0.1 * r())), g.closePath(), (g.strokeStyle = '#1b1614'), (g.lineWidth = 12), g.stroke(), (g.fillStyle = '#c2461f'), g.fill(), (g.fillStyle = '#231815'), g.fillRect(w * (x + 0.06), h * 0.62, w * 0.05, h * 0.13); }
}
const BROWN = 0xa08c71, brownUp = up(3, 4.3, 3.1);
const brown = {
  name: 'syggrou-moreas brown', at: AT, seed: 14858, levels: 5, gf: 4.3, fh: 3.1, back: 1, first: 1, paint: BROWN, slab: [0.22, 0x968a77], worn: 0.65, flats: { rail: 'bars', iron: 0x6d6a63, cloth: 0xb08a4a, stripes: false },
  ring: [[-35.7, -8.8, 2], [-34.2, -10, 2], [-36.9, -12.9, 0], [-27.8, -19.2, 1], [-17, -8.7, 1], [-27.4, 2.3, 0]],
  frames: { M: { wall: 3 }, S: { wall: 4 } },
  storeys: { 3: [[4.3, 'flats'], [12.4, 'blind'], [15.06, 'flats']], 4: [[3.2, 'flats'], [9.4, 'blind'], [15.14, 'flats']] },
  plain: [['S', 0, 3.2, -0.8, 4.3, 0, 0xd3bd88], ['S', 3.2, null, -0.8, 4.3, 0, 0x9c8466, 0.7], ['M', 0, null, -0.8, 4.3, 0, 0x9c8a6f, 0.6]],
  panes: [['S', 0.75, 2.6, 0.1, 2.7, 0.06, DOOR], ...brownUp.flatMap((y, k) => [...[4.2, 7.1].map((u) => ['S', u - 0.6, u + 2.1, y + 0.02, y + 3.06, 0.04, WINDOW, 0, 1, k + 1]), ['M', 6.6, 10.1, y + 0.02, y + 3.06, 0.04, WINDOW, 0, 1, k + 1]])],
  boxes: [
    ['S', 0, 15.14, 4.02, 4.27, 0, 1.25, 0x968a77], ['M', 0, 15.06, 4.03, 4.26, 0, 1.25, 0x968a77], ['S', 0.25, 0.7, -0.8, 3.1, 0, 0.12, 0xe0d8c4], ['S', 2.65, 3.1, -0.8, 3.1, 0, 0.12, 0xe0d8c4], ['S', 0.25, 3.1, 2.75, 3.15, 0, 0.14, 0xe0d8c4],
    ['M', 13, 15, 2.75, 3.15, 0, 0.35, 0x5e5a53], ['M', 8.8, 9.5, brownUp[1] + 0.3, brownUp[1] + 0.9, 0, 0.35, 0xd2d0c8], ['S', 0, 15.14, 13.5, 13.75, 0, 1, 0x968a77], ['M', 0, 15.06, 13.51, 13.74, 0, 1, 0x968a77],
  ],
  hedges: [['S', 0.4, 14.8, 13.7, 0.8], ['M', 0.4, 14.6, 13.7, 0.8]],
  boards: [['S', 3.8, 5.7, 0, 2.7, 0.06, 'posters'], ['S', 6.4, 9.1, 0, 2.7, 0.06, 'posters'], ['S', 9.8, 12.6, 0, 2.7, 0.06, 'posters'], ['S', 13.1, 14.9, 0, 2.6, 0.06, 'shut'], ['M', 1.6, 3.9, 0.6, 3.1, 0.06, 'tagged'], ['M', 5.6, 11.1, 0.6, 3.1, 0.06, 'painted'], ['M', 11.6, 12.7, 1.7, 3.1, 0.08, 'parking'], ['M', 13.1, 14.9, 0, 2.7, 0.06, 'tagged']],
  pictures: {
    posters: [250, 250, posters], painted: [520, 236, painted], shut: [160, 230, (g, w, h) => { slats('#8d8b86', '#5f5d59', 8)(g, w, h), scrawl(g, w * 0.1, h * 0.15, w * 0.8, h * 0.6, '#1f1f22', 23, 9); }],
    tagged: [200, 220, (g, w, h) => { ground(g, w, h, '#333836'), (g.strokeStyle = '#686b67'), (g.lineWidth = 4), g.strokeRect(2, 2, w - 4, h - 4), g.strokeRect(w / 2, 0, 1, h), scrawl(g, w * 0.1, h * 0.15, w * 0.8, h * 0.25, '#d5d7d2', 41, 3), scrawl(g, w * 0.15, h * 0.5, w * 0.7, h * 0.35, '#b9bdb8', 47, 6); }],
    parking: [110, 140, (g, w, h) => { ground(g, w, h, '#dedbd3'), (g.fillStyle = '#c02a2e'), g.fillRect(w * 0.2, h * 0.05, w * 0.6, h * 0.5), says(g, 'P', w / 2, h * 0.32, w, 'plain', h * 0.45, '#fff', 800), says(g, '→', w / 2, h * 0.66, w, 'plain', h * 0.2, '#c02a2e'), says(g, '24ΩΡΟ', w / 2, h * 0.8, w, 'plain', h * 0.1, '#222'), says(g, 'PARKING', w / 2, h * 0.91, w, 'plain', h * 0.1, '#222'); }],
  },
  street: [['clear', 'S', -0.4, 4, 1.8, 'tree'], ['clear', 'S', 9.1, 4.4, 1.8, 'tree'], ['mulberry', 'S', 3.6, 4.4, 1.1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '14_32': { 14859: pop, 14854: cool, 11711: copy, 3542: dark, 14858: brown } };
