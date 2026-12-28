// Αμβροσίου Φραντζή with Θαρύπου in Νέος Κόσμος. Measured on Mapillary 762188025205314, 450033376833280 (July 2022), 668844657727504, 330378262411855, 3160783174190341, 500907584811180 (March 2022),
// 1054871552108017, 566522928139749, 286525020345282, 827122788680118 (February 2022) and 1693447484360280.
// The posters of the music club change every month and show singers: here they keep their colours and lose faces and names.
import { BIG, DOOR, OFFICE, WINDOW, ground, says } from './draw.js';

const AT = [-779, 1524];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const fade = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x + w * 0.4, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const strokes = (g, x, y, w, col, n, step, seed = 5) => { const r = dice(seed); for (let k = 0; k < n; k++) box(g, col, x + w * 0.1 * r(), y + k * step, w * (0.5 + 0.4 * r()), step * 0.35); };

const GREEN = 0x0b7a3e, G = '#0b7a3e';
const pizza = (g, x, y, r) => {
  (g.fillStyle = '#7a4a22'), g.beginPath(), g.ellipse(x, y + r * 0.12, r * 1.15, r * 0.62, 0, 0, 7), g.fill();
  (g.fillStyle = '#c98a3a'), g.beginPath(), g.ellipse(x, y, r, r * 0.5, 0, 0, 7), g.fill(), (g.fillStyle = '#e9c566'), g.beginPath(), g.ellipse(x, y, r * 0.86, r * 0.4, 0, 0, 7), g.fill();
  const d = dice(9); for (let k = 0; k < 26; k++) { const a = d() * 6.3, q = d() * 0.75; (g.fillStyle = ['#b03a26', '#5e7d33', '#8c3b52', '#f3e2a8'][k % 4]), g.beginPath(), g.ellipse(x + Math.cos(a) * r * q, y + Math.sin(a) * r * q * 0.46, r * 0.1, r * 0.05, a, 0, 7), g.fill(); }
};
const letters = (g, x, y, w, h, back, col) => { g.save(), g.beginPath(), g.rect(x, y, w, h), g.clip(); fade(g, x, y, w, h, back[0], back[1]); (g.strokeStyle = col), (g.lineWidth = 2); const r = dice(23); g.font = '800 ' + Math.round(h * 0.3) + 'px sans-serif'; for (let k = 0; k < 9; k++) g.strokeText('FaN'[k % 3], x + w * (0.02 + 0.3 * (k % 3)) + 8 * r(), y + h * (0.32 + 0.3 * Math.floor(k / 3))); g.restore(); };
function logo(g, w, h) {
  ground(g, w, h, G), g.save(), g.translate(w / 2, h / 2), g.rotate(-0.04);
  (g.fillStyle = '#e8cf3a'), g.beginPath(), g.roundRect(-w * 0.47, -h * 0.4, w * 0.94, h * 0.8, h * 0.14), g.fill(), (g.fillStyle = '#1c9a4c'), g.beginPath(), g.roundRect(-w * 0.455, -h * 0.35, w * 0.91, h * 0.7, h * 0.11), g.fill();
  says(g, 'Pizza', -w * 0.2, -h * 0.06, w * 0.5, 'plain', h * 0.54, '#f7f7ee', 800), says(g, 'FaN', w * 0.25, h * 0.08, w * 0.36, 'plain', h * 0.54, '#f7f7ee', 800), says(g, '1996', w * 0.01, h * 0.24, w * 0.14, 'plain', h * 0.17, '#f2dc3c'), g.restore();
}
function front(g, w, h) { // four bays towards Φραντζή, 10.7 m by 3
  const m = w / 10.7; ground(g, w, h, G);
  const bay = (a, b) => [a * m, h * 0.03, (b - a) * m, h * 0.93];
  let p = bay(0.1, 2.5); fade(g, ...p, '#3a3230', '#1c1a1a'), box(g, '#5c1f1f', p[0], p[1] + h * 0.1, p[2], h * 0.2), box(g, '#c9c5bd', p[0], h * 0.74, p[2], h * 0.22), pizza(g, p[0] + p[2] * 0.5, h * 0.62, p[2] * 0.46);
  p = bay(2.65, 5); fade(g, ...p, '#343836', '#1d2020'), letters(g, p[0], h * 0.42, p[2], h * 0.54, ['#6d7371', '#565c5a'], '#9ba19e');
  p = bay(5.15, 7.5); fade(g, ...p, '#383a38', '#202322'), letters(g, p[0], h * 0.55, p[2], h * 0.41, ['#6d7371', '#565c5a'], '#9ba19e'); for (const k of [0.2, 0.6]) box(g, '#e6e2d8', p[0] + p[2] * k, h * 0.3, p[2] * 0.24, h * 0.28), box(g, '#b4552c', p[0] + p[2] * (k + 0.03), h * 0.42, p[2] * 0.18, h * 0.09);
  p = bay(7.65, 10.4); fade(g, ...p, '#4a4034', '#1f1b18'), box(g, '#d9d3c4', p[0], h * 0.1, p[2], h * 0.07), box(g, '#e0aa1c', p[0] + p[2] * 0.05, h * 0.3, p[2] * 0.42, h * 0.36), box(g, '#2a2620', p[0] + p[2] * 0.1, h * 0.42, p[2] * 0.3, h * 0.05), box(g, '#ece8dc', p[0] + p[2] * 0.72, h * 0.38, p[2] * 0.12, h * 0.2), box(g, G, p[0] + p[2] * 0.52, h * 0.03, 6, h * 0.93);
}
function side(g, w, h) { // towards Θαρύπου, 9 m by 3
  const m = w / 9; ground(g, w, h, G);
  box(g, '#25282a', 0.15 * m, h * 0.05, 1.7 * m, h * 0.2), letters(g, 0.15 * m, h * 0.27, 1.7 * m, h * 0.68, ['#c5c9c7', '#aeb3b1'], '#eef0ef');
  const vent = (a, b) => { for (let y = h * 0.06; y < h * 0.24; y += 6) box(g, '#075228', a * m, y, (b - a) * m, 3); }; vent(2, 2.9), vent(7.1, 8.1), box(g, '#0c1410', 2.05 * m, h * 0.36, 0.75 * m, h * 0.2);
  fade(g, 3.6 * m, h * 0.03, 1.55 * m, h * 0.94, '#8a5a30', '#5a351b'), pizza(g, 4.35 * m, h * 0.42, 0.72 * m), box(g, '#5f5a55', 5.55 * m, h * 0.34, 1 * m, h * 0.62), box(g, '#494541', 6.03 * m, h * 0.36, 3, h * 0.58), letters(g, 6.6 * m, h * 0.24, 0.5 * m, h * 0.7, ['#c5c9c7', '#aeb3b1'], '#eef0ef');
}
const PINK = 0xe2cdc0, up = [4.5, 7.5, 10.5];
const fan = {
  name: 'frantzi-tharypou pizza', at: AT, seed: 10484, levels: 4, gf: 4.5, fh: 3, back: 1, first: 1, paint: PINK, slab: [0.2, 0xcfc9c2], flats: { rail: 'bars', iron: 0x3c4a44, cloth: false },
  ring: [[-19.7, -4.7, 1], [-11.9, 3.4, 1], [-19.7, 11.5, 0], [-24.4, 6.7, 2], [-20.5, 3.5, 2], [-24.2, -0.3, 0]],
  frames: { N: { wall: 0 }, P: { wall: 1 } },
  storeys: { 0: [[2.6, 'blind'], [11.24, 'flats']], 1: [[3.6, 'blind'], [11.22, 'flats']] },
  plain: [['N', 0, null, -0.8, 4.5, 0, GREEN], ['P', 0, 2.1, -0.8, 4.5, 0, PINK], ['P', 2.1, null, -0.8, 4.5, 0, GREEN]],
  panes: [['P', 0.35, 1.45, 0, 2.3, 0.06, DOOR], ...up.map((y, k) => ['P', 0.5, 1.5, y - 1.1, y + 0.1, 0.04, WINDOW, 0, 1, k + 1])],
  boxes: [['N', -0.12, 11.24, 3.05, 4.4, 0, 0.16, GREEN], ['P', 2.1, 11.34, 3.05, 4.4, 0, 0.16, GREEN], ['P', 0, 2.05, 2.6, 2.78, 0, 0.8, 0xd5cdc5], ['P', 0, 0.3, -0.8, 2.6, 0, 0.05, 0x77777a], ['P', 1.5, 2.05, -0.8, 2.6, 0, 0.05, 0x77777a],
    ...up.map((y) => ['P', 11.2, 12.3, y - 0.2, y, -0.6, 1.2, 0xcfc9c2])],
  rails: up.map((y) => ['P', 11.2, 12.3, y, 0.95, 1.15, 'bars', 0x3c4a44]),
  boards: [['N', 0.4, 11.1, 0.02, 3.03, 0.06, 'front', 0.35], ['P', 2.15, 11.15, 0.02, 3.03, 0.06, 'side', 0.06], ['N', 4.3, 7.2, 3.2, 4.3, 0.2, 'logo', 0.6], ['P', 5.6, 7.7, 3.3, 4.2, 0.2, 'logo', 0.5], ['N', 9.2, 11, 3.3, 3.6, 0.19, 'web', 0.3], ['N', 0.05, 0.38, 2.45, 2.85, 0.05, 'plaque'], ['P', 10.3, 11.1, 3.3, 4.2, 0.24, 'slice', 0.6]],
  pictures: { front: [690, 194, front], side: [560, 187, side], logo: [300, 114, logo], web: [200, 33, (g, w, h) => { ground(g, w, h, G), says(g, 'www.PizzaFan.gr', w / 2, h / 2, w * 0.95, 'plain', 24, '#e4efe4'); }],
    plaque: [44, 52, (g, w, h) => { ground(g, w, h, '#1d3f8e'), says(g, 'ΟΔΟΣ', w / 2, 10, w, 'plain', 9, '#fff'), says(g, 'ΦΡΑΝΤΖΗ', w / 2, 26, w * 0.9, 'plain', 10, '#fff'); }],
    slice: [80, 90, (g, w, h) => { ground(g, w, h, G), (g.fillStyle = '#e9c52f'), g.beginPath(), g.moveTo(6, 8), g.lineTo(w - 4, 20), g.lineTo(w * 0.42, h - 4), g.fill(), (g.strokeStyle = '#c23a22'), (g.lineWidth = 9), g.beginPath(), g.moveTo(5, 9), g.lineTo(w - 4, 21), g.stroke(); }] },
  glows: [['N', 5.8, 1.3, 4, 3, 2, 1.2], ['P', 6.4, 1.2, 3, 2, 2, 0.8]],
  street: [['clear', 'N', 7.5, 3.8, 2, 'tree'], ['clear', 'P', 11.2, 26, 13, 'tree'],
    ['mulberry', 'P', 13.4, 19, 1.4], ['mulberry', 'P', 13.2, 28, 1.4], ['thicket', 'P', 6, 19.5, 0.8], ['thicket', 'P', 5.5, 25, 0.9], ['pine', 'P', 7, 22.5, 1], ['plane', 'P', 6, 28.5, 1.1], ['pine', 'P', -3, 18.5, 1.2], ['pine', 'P', -3, 29, 1], ['cypress', 'P', 1, 24, 1.1],
    ...[17.5, 20.5, 23, 25.5].map((o) => ['thicket', 'P', 10.8, o, 0.3])],
};

const TAR = 0x3a3d42, DARK = 0x2c2e32;
const brick = (g, x, y, w, h, seed = 3) => { box(g, '#25242a', x, y, w, h); const r = dice(seed); for (let q = y, k = 0; q < y + h; q += 8, k++) for (let p = x - (k % 2) * 12; p < x + w; p += 26) { const c = 34 + Math.floor(26 * r()); g.fillStyle = `rgb(${c},${c - 2},${c + 6})`; const a = Math.max(p, x); g.fillRect(a, q, Math.min(p + 24, x + w) - a, 6); } };
const hole = (g, x, y, a, b) => { const f = g.createRadialGradient(x, y, 4, x, y, a); f.addColorStop(0, '#cfc6e2'), f.addColorStop(0.6, '#7d7596'), f.addColorStop(1, '#3a3646'), (g.fillStyle = f), g.beginPath(); const r = dice(31); for (let k = 0; k < 22; k++) { const t = (k / 22) * 6.283, q = 0.84 + 0.22 * r(); g.lineTo(x + Math.cos(t) * a * q, y + Math.sin(t) * b * q); } g.fill(); };
const bottle = (g, x, y, h) => { const w = h * 0.24; box(g, '#1a1c14', x - w * 0.18, y, w * 0.36, h * 0.3), box(g, '#c9a13a', x - w * 0.2, y, w * 0.4, h * 0.09), (g.fillStyle = '#b07a1c'), g.beginPath(), g.roundRect(x - w / 2, y + h * 0.26, w, h * 0.74, w * 0.25), g.fill(), box(g, '#15150f', x - w / 2, y + h * 0.44, w, h * 0.36), box(g, '#d9c27a', x - w * 0.3, y + h * 0.53, w * 0.6, h * 0.03), box(g, '#d9c27a', x - w * 0.36, y + h * 0.62, w * 0.72, h * 0.06); };
const cross = (g, x, y, w, s) => says(g, 'Σταυρός του Νότου', x, y, w, 'slab', s, '#e4e2e0');
function wallF(g, w, h) { // the club towards Φραντζή, 11.1 m by 3.1
  const m = w / 11.1; brick(g, 0, 0, w, h);
  hole(g, 2.2 * m, h * 0.52, 1.35 * m, h * 0.36), box(g, '#3b3548', 1.3 * m, h * 0.42, 1.8 * m, h * 0.1), box(g, '#ddd8e4', 1 * m, h * 0.67, 2.4 * m, h * 0.16), says(g, 'JAMESON', 2.2 * m, h * 0.59, 2 * m, 'slab', h * 0.11, '#efedf3'), says(g, 'BLACK BARREL', 2.2 * m, h * 0.75, 2.2 * m, 'slab', h * 0.1, '#2a2632');
  cross(g, 5.1 * m, h * 0.17, 2.1 * m, h * 0.13), box(g, '#4b4e4c', 4.7 * m, h * 0.36, 1.1 * m, h * 0.64), box(g, '#17181a', 4.7 * m, h * 0.36, 3, h * 0.64), box(g, '#d9d6cc', 4.95 * m, h * 0.42, 0.18 * m, h * 0.07);
  hole(g, 8.2 * m, h * 0.5, 1.6 * m, h * 0.42), bottle(g, 8.2 * m, h * 0.16, h * 0.74), box(g, '#d5cfdd', 7.2 * m, h * 0.88, 2 * m, h * 0.06);
}
function wallT(g, w, h) { // the same bricks round the corner, 9.8 m
  const m = w / 9.8; brick(g, 0, 0, w, h, 8); hole(g, 0.95 * m, h * 0.55, 0.75 * m, h * 0.4), bottle(g, 0.95 * m, h * 0.3, h * 0.52);
  cross(g, 3.1 * m, h * 0.14, 2.3 * m, h * 0.13), box(g, '#0e0f11', 2.5 * m, h * 0.3, 1.05 * m, h * 0.7), box(g, '#46494a', 2.6 * m, h * 0.33, 0.85 * m, h * 0.67), box(g, '#a33a30', 1.95 * m, h * 0.42, 0.4 * m, h * 0.4), box(g, '#cfcac0', 3.8 * m, h * 0.45, 0.35 * m, h * 0.3);
  says(g, 'JAMESON', 5.6 * m, h * 0.25, 2.6 * m, 'slab', h * 0.21, '#c9ccc9'), says(g, 'BLACK', 5.6 * m, h * 0.5, 1.9 * m, 'slab', h * 0.2, '#c9ccc9'), says(g, 'BARREL', 5.6 * m, h * 0.74, 2 * m, 'slab', h * 0.2, '#c9ccc9'), hole(g, 8.4 * m, h * 0.5, 0.75 * m, h * 0.46), bottle(g, 8.4 * m, h * 0.12, h * 0.76);
}
const poster = (a, b, guitar, seed) => (g, w, h) => {
  ground(g, w, h, '#17181a'), fade(g, 5, 5, w - 10, h - 10, a, b);
  if (guitar) (g.fillStyle = '#d08a2a'), g.beginPath(), g.ellipse(w * 0.24, h * 0.74, w * 0.15, h * 0.16, 0.2, 0, 7), g.fill(), g.beginPath(), g.ellipse(w * 0.38, h * 0.68, w * 0.1, h * 0.12, 0.2, 0, 7), g.fill(), (g.fillStyle = '#2a1a10'), g.beginPath(), g.arc(w * 0.33, h * 0.7, w * 0.035, 0, 7), g.fill(), (g.strokeStyle = '#3d2716'), (g.lineWidth = 6), g.beginPath(), g.moveTo(w * 0.36, h * 0.68), g.lineTo(w * 0.64, h * 0.5), g.stroke();
  strokes(g, w * 0.55, h * 0.12, w * 0.36, '#f0eee8', 3, h * 0.08, seed), strokes(g, w * 0.66, h * 0.55, w * 0.24, '#f0eee8', 5, h * 0.06, seed + 1);
};
const strip = (g, w, h) => { ground(g, w, h, '#141416'), cross(g, w / 2, h * 0.52, w * 0.56, h * 0.6); for (const x of [0.12, 0.88]) (g.fillStyle = '#b8322a'), g.beginPath(), g.arc(w * x, h / 2, h * 0.26, 0, 7), g.fill(); };
function maroon(g, w, h) { ground(g, w, h, '#4a1a20'), (g.strokeStyle = '#7d6a5c'), (g.lineWidth = 4), g.strokeRect(4, 4, w - 8, h - 8); for (const [t, y] of [['Ο ΣΤΑΥΡΟΣ', 0.22], ['ΤΟΥ', 0.5], ['ΝΟΤΟΥ', 0.78]]) says(g, t, w * 0.44, h * y, w * 0.7, 'slab', h * 0.24, '#b9a79c'); for (const [x, y] of [[0.88, 0.2], [0.8, 0.5], [0.93, 0.55], [0.86, 0.8]]) says(g, '✶', w * x, h * y, 40, 'plain', h * 0.2, '#d8cfc6'); }
const rail = (f, a, b) => [[f, a, b, 11.3, 11.43, -0.02, 0.22, 0x8d8f90], [f, a, b, 10.65, 10.77, 0, 0.3, 0x55585c]];
const posts = (f, a, b) => Array.from({ length: Math.round((b - a) / 0.42) }, (_, k) => [f, a + 0.1 + k * 0.42, a + 0.27 + k * 0.42, 10.77, 11.3, 0.02, 0.17, 0xa3a5a4]);
const club = {
  name: 'frantzi-tharypou club', at: AT, seed: 15926, levels: 4, gf: 3.2, fh: 2.6, back: 0, first: 9, paint: TAR, slab: [0.2, DARK],
  ring: [[9.4, -37.8, 0], [18.2, -28.6, 1], [2, -13.2, 1], [-5.8, -21, 0]],
  frames: { T: { wall: 1 }, F: { wall: 2 } }, storeys: { 1: [[22.35, 'blind']], 2: [[11.03, 'blind']] },
  plain: [['T', 0, null, -0.8, 3.2, 0, DARK], ['F', 0, null, -0.8, 3.2, 0, DARK]],
  panes: [['T', 14.2, 15.4, 5.5, 7.2, 0.04, WINDOW, 0, 1, 1], ['T', 16.1, 17.3, 5.5, 7.2, 0.04, WINDOW, 0, 1, 1], ['T', 18.4, 19.6, 5.5, 7.2, 0.04, WINDOW, 0, 1, 1], ['T', 20.3, 21.5, 5.5, 7.2, 0.04, WINDOW, 0, 1, 1], ['T', 18.4, 21, 0, 2.1, 0.05, DOOR]],
  boxes: [...rail('F', 0, 11), ...rail('T', 0.1, 22.3), ...posts('F', 0, 11), ...posts('T', 0.3, 22.2),
    ['F', 0, 11, 3.12, 3.28, 0, 0.14, 0x202226], ['T', 0.1, 9.8, 3.12, 3.28, 0, 0.14, 0x202226], ['F', 5.9, 6.2, 3.28, 10.2, 0, 0.14, 0x34373b], ['T', 5.2, 5.5, 3.28, 10.2, 0, 0.3, 0x34373b], ['T', 0.1, 0.5, 3.28, 10.2, 0, 0.2, 0x34373b], ['T', 5.5, 22.3, 7.5, 7.7, 0, 0.2, 0x2f3236],
    ['F', 2.5, 3.2, 3.8, 4.5, 0, 0.7, 0x4a4d50], ['F', 4, 5.4, 3.6, 4.7, 0, 0.9, 0x53565a], ['T', 4.6, 7, 4.2, 4.8, 0, 0.6, 0x2a2c30], ['T', 14, 22.3, 11, 13.1, -7, -1.5, 0x3a3d42], ['T', 13.7, 22.3, 13.1, 13.35, -7.3, -0.9, 0x2e3135],
    ['T', 17.2, 21.8, 2.3, 2.42, 0, 1.1, 0x6d7072], ['T', 10, 12.4, 1.95, 2.05, 0, 0.7, 0x6d7072]],
  boards: [['F', 0.02, 11, 0, 3.12, 0.05, 'wallF', 0.05], ['T', 0.02, 9.8, 0, 3.12, 0.05, 'wallT', 0.05], ['F', 6.6, 9.8, 4.95, 5.5, 0.16, 'strip', 0.3], ['F', 6.8, 9.6, 3.4, 4.85, 0.06, 'blank'], ['F', 7.4, 9.2, 7.4, 9.4, 0.04, 'blank'],
    ['F', 0.5, 5.6, 5.4, 10, 0.04, 'slabs'], ['T', 0.7, 4.3, 3.45, 4.9, 0.12, 'violet', 0.12], ['T', 9.9, 12, 2.9, 5.1, 0.3, 'grey', 0.12], ['T', 13, 16.8, 2, 4.4, 0.3, 'guitar', 0.2], ['T', 13, 16.8, 4.45, 5.1, 0.32, 'strip', 0.4], ['T', 17.6, 21.6, 2.75, 4.2, 0.2, 'maroon', 0.15]],
  pictures: { wallF: [690, 196, wallF], wallT: [620, 198, wallT], strip: [320, 56, strip], blank: [60, 50, (g, w, h) => { ground(g, w, h, '#43474c'), box(g, '#26282b', w * 0.25, h * 0.6, w * 0.45, h * 0.3); }],
    slabs: [204, 184, (g, w, h) => { ground(g, w, h, '#5b6265'); for (let y = 0; y < h; y += 23) box(g, '#454b4e', 0, y, w, 2); for (let x = 0; x < w; x += 51) box(g, '#454b4e', x, 0, 2, h); }],
    violet: [216, 87, poster('#7d3f8c', '#2e1838', false, 3)], grey: [170, 178, poster('#8c9296', '#2b2f33', false, 11)], guitar: [304, 192, poster('#8fc4d6', '#3a6f8a', true, 17)], maroon: [320, 116, maroon] },
  glows: [['F', 5.2, 1.3, 3, 2, 1.8, 0.7], ['T', 19.6, 1.3, 2.4, 2, 1.8, 0.8]],
  street: [['clear', 'T', 8, 27, 14, 'tree'], ['plane', 'T', 10, 12, 1.2], ['mulberry', 'T', 2.4, 16.4, 1.5], ['mulberry', 'T', 2.2, 23, 1.4], ['mulberry', 'T', 2, 29.5, 1.4], ['cypress', 'T', 15, 18, 1.4], ['thicket', 'T', 7, 18, 0.8], ['thicket', 'T', 6, 23.5, 0.9], ['thicket', 'T', 6.5, 29, 0.8], ['pine', 'T', 9, 21, 1.1], ['plane', 'T', 9, 27, 1.1], ['pine', 'T', 16, 25, 1.1],
    ...[18.4, 20.4, 25, 27].map((o) => ['thicket', 'T', 0.6, o, 0.3]), ['thicket', 'T', 5, 13.4, 0.3], ['bush', 'T', 17.7, 0.7, 0.4], ['bush', 'T', 21.8, 0.7, 0.4]],
};

const LIME = 0xd6cec2, floor = [0, 1, 2, 3].map((k) => 5.9 + 2.5 * k);
const inner = (g, w, h) => { // glass and the lettered beam behind the stairs, 12 m by 4.3
  const m = w / 12; ground(g, w, h, '#8f7668'); for (const [a, b] of [[0.1, 3], [3.8, 7.4], [8.2, 11.9]]) fade(g, a * m, h * 0.03, (b - a) * m, h * 0.94, '#3a3a3a', '#17181a'), box(g, '#5a5a58', ((a + b) / 2) * m, h * 0.03, 3, h * 0.94);
  box(g, '#b9a698', 4.5 * m, h * 0.46, 2.4 * m, h * 0.54), box(g, '#1a1b1d', 4.8 * m, h * 0.54, 1.8 * m, h * 0.46), box(g, '#4a4039', 0, h * 0.3, w, h * 0.13), says(g, 'ΟΙΚΟΝΟΜΙΚΗ & ΚΟΙΝΩΝΙΚΗ ΕΠΙΤΡΟΠΗ ΤΗΣ ΕΛΛΑΔΟΣ', w / 2, h * 0.367, w * 0.94, 'plain', h * 0.085, '#b3a69a');
};
const oke = {
  name: 'frantzi-tharypou council', at: AT, seed: 15927, levels: 5, gf: 5.9, fh: 2.5, back: 0, first: 9, paint: LIME, slab: [0.2, LIME],
  ring: [[-7.4, -40.1, 0], [1.8, -53.5, 2], [13.7, -41.5, 0], [9.4, -37.8, 0], [-5.8, -21, 1], [-16.3, -31.4, 0]],
  frames: { O: { wall: 4 }, A: { wall: 4, from: [1.4, -5], to: [13.6, -5] }, L: { wall: 4, from: [1.4, 0], to: [1.4, -5] }, R: { wall: 4, from: [13.6, -5], to: [13.6, 0] } },
  storeys: { 4: [[14.78, 'blind']] },
  plain: [['O', 0, 1.4, -0.8, 5.9, 0, LIME], ['O', 13.6, null, -0.8, 5.9, 0, LIME], ['A', 0, null, -0.8, 5.9, 0, 0x9a8a7c], ['L', 0, null, -0.8, 5.9, 0, 0xc6bcae], ['R', 0, null, -0.8, 5.9, 0, 0xc6bcae]],
  panes: floor.map((y, k) => ['O', 2.2, 13.4, y + 0.8, y + 2, 0.04, BIG, OFFICE, 8, k + 1]),
  boxes: [...floor.flatMap((y) => [['O', 2.1, 13.5, y + 0.66, y + 0.8, 0, 0.12, 0xb9b0a4], ...[3.6, 5, 6.4, 7.8, 9.2, 10.6, 12].map((u) => ['O', u - 0.02, u + 0.02, y + 0.05, y + 0.66, 0, 0.02, 0x7d766c])]), ['O', 0, 14.7, 15.9, 16.3, -0.3, 0.06, LIME],
    ...[0, 1, 2, 3, 4, 5, 6, 7].map((k) => ['O', 2.8, 9.6, -0.8, 0.2 * (k + 1), -5, -0.6 - 0.35 * k, k % 2 ? 0xc9beae : 0xbcb09f]), ['O', 9.6, 9.9, -0.8, 1.5, -5, -0.7, 0xd0c7ba], ['O', 1.45, 2.8, -0.8, 1, -4.6, -0.7, 0x9c8f7e], ['O', 5.2, 6.6, 1, 1.9, -3.2, -2.4, 0x9c8f7e],
    ['O', 6.9, 7.8, 13.7, 14.3, 0, 0.4, 0xe2e0da], ['O', 10, 10.9, 13.7, 14.3, 0, 0.4, 0xe2e0da]],
  floors: [['O', [[1.4, 0], [13.6, 0], [13.6, -5], [1.4, -5]], 5.7, false, 0x8d8175]],
  hedges: [['A', 0.2, 1.3, 2.6, 2.2]],
  boards: [['A', 0.1, 12.1, 1.6, 5.6, 0.06, 'inner', 0.12]], pictures: { inner: [690, 230, inner] },
  glows: [['A', 6, 2, 5, 3, 3.5, 0.9]],
};

const PANEL = 0xb4b6b4, SOOT = 0x25262a;
function hall(g, w, h) { // the dark entrance of number 16 with its bright stair rails, 8 m by 5.6
  ground(g, w, h, '#1c1d20'), fade(g, w * 0.16, h * 0.06, w * 0.42, h * 0.9, '#43484b', '#1a1b1e'), box(g, '#33363a', w * 0.36, 0, 4, h), fade(g, w * 0.62, 0, w * 0.38, h * 0.46, '#26334a', '#10151f'); for (let k = 0; k < 4; k++) box(g, '#0c0d10', w * (0.62 + 0.1 * k), 0, 3, h * 0.46);
  box(g, '#57564f', w * 0.3, h * 0.4, w * 0.28, h * 0.09), (g.strokeStyle = '#c9ccce'), (g.lineWidth = 3); for (let k = 0; k < 4; k++) g.beginPath(), g.moveTo(w * 0.3, h * (0.72 + 0.05 * k)), g.lineTo(w * 0.52, h * (0.47 + 0.05 * k)), g.lineTo(w * 0.72, h * (0.47 + 0.05 * k)), g.stroke();
  for (const x of [0.32, 0.42, 0.52, 0.62, 0.72]) g.beginPath(), g.moveTo(w * x, h * Math.max(0.47, 0.72 - (x - 0.3) * 1.13)), g.lineTo(w * x, h * 0.86), g.stroke(); g.beginPath(), g.moveTo(w * 0.12, h * 0.2), g.lineTo(w * 0.62, h * 0.2), g.moveTo(w * 0.34, h * 0.2), g.lineTo(w * 0.55, h * 0.4), g.stroke(); says(g, '16', w * 0.47, h * 0.29, 40, 'plain', 20, '#8f9496');
}
const office = {
  name: 'frantzi-tharypou sixteen', at: AT, seed: 10485, levels: 4, gf: 6, fh: 3.4, back: 0, first: 9, paint: 0x3b3e44, slab: [0.2, PANEL],
  ring: [[-25.3, -10.8, 1], [-19.7, -4.7, 0], [-24.2, -0.3, 2], [-25.5, 3.9, 2], [-33.3, -0.2, 0]],
  frames: { S: { wall: 0 } }, storeys: { 0: [[8.28, 'blind']] }, plain: [['S', 0, null, -0.8, 6, 0, SOOT]],
  panes: [0, 1, 2].map((k) => ['S', 0.3, 8.1, 7 + 3.4 * k, 9.2 + 3.4 * k, 0.04, BIG, OFFICE, 6, k + 1]),
  boxes: [...[0, 1, 2].flatMap((k) => [['S', 0.1, 8.25, 5.9 + 3.4 * k, 7.2 + 3.4 * k, 0.9, 1.2, PANEL], ['S', 0.1, 8.25, 5.9 + 3.4 * k, 6.1 + 3.4 * k, 0, 0.9, 0x55585c], ...[1.4, 2.8, 4.2, 5.6, 7].map((u) => ['S', u, u + 0.04, 5.95 + 3.4 * k, 7.15 + 3.4 * k, 1.2, 1.22, 0x6f7272])]), ['S', 0, 0.9, -0.8, 5.9, 0, 0.5, 0x2d2e33]],
  boards: [['S', 0.95, 8.2, 0, 5.8, 0.06, 'hall', 0.1]], pictures: { hall: [480, 384, hall] }, glows: [['S', 4, 1.2, 3, 2, 3, 0.7]],
  street: [['clear', 'S', 4.8, 3.9, 2, 'tree'], ['clear', 'S', -3.7, 3.9, 2, 'tree']],
};

const OLD = 0xcdbfa4;
const scribble = (g, x, y, w, col, seed) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = 2.5), g.beginPath(), g.moveTo(x, y); for (let k = 1; k < 14; k++) g.quadraticCurveTo(x + (w * (k - 0.5)) / 14, y - 16 + 34 * r(), x + (w * k) / 14, y - 7 + 14 * r()); g.stroke(); };
function garage(g, w, h) { ground(g, w, h, '#1d1d1f'), fade(g, 0, 0, w, h * 0.35, '#3a3836', '#1f1f20'), box(g, '#b8862a', 0, h * 0.42, w * 0.5, h * 0.05), box(g, '#a33a2c', w * 0.05, h * 0.52, w * 0.1, h * 0.16), box(g, '#9a9da0', w * 0.22, h * 0.66, w * 0.4, h * 0.16), box(g, '#2b3034', w * 0.29, h * 0.57, w * 0.26, h * 0.1), box(g, '#3f6a55', w * 0.76, 0, w * 0.24, h); box(g, '#2c4d3e', w * 0.875, 0, 3, h), scribble(g, w * 0.78, h * 0.45, w * 0.18, '#c9d2cc', 7); }
function plinth(g, w, h) { ground(g, w, h, '#85827d'); const r = dice(12); for (let k = 0; k < 40; k++) box(g, `rgba(60,56,52,${0.05 + 0.1 * r()})`, w * r(), h * r(), 30 * r() + 8, 20 * r() + 5); box(g, '#1d1c1b', w * 0.32, h * 0.66, w * 0.3, h * 0.24), scribble(g, w * 0.1, h * 0.34, w * 0.5, '#201f22', 5), scribble(g, w * 0.64, h * 0.2, w * 0.3, '#3d3f86', 8), scribble(g, w * 0.66, h * 0.48, w * 0.28, '#3d3f86', 14); }
const old = {
  name: 'frantzi-tharypou garage', at: AT, seed: 10479, levels: 2, gf: 3.7, fh: 3.2, back: 0, first: 1, paint: OLD, slab: [0.24, 0xc9bda6], worn: 0.55, flats: { rail: 'ornate', iron: 0x6d6a62, cloth: false },
  ring: [[-37.6, 10.8, 2], [-33.2, 6.5, 2], [-28.7, 11, 2], [-24.4, 6.7, 0], [-19.7, 11.5, 1], [-28.3, 20.1, 0]],
  frames: { B: { wall: 4 } }, storeys: { 4: [[4, 'flats'], [4.6, 'blind'], [10.2, 'flats'], [12.18, 'blind']] },
  plain: [['B', 0, 4.2, -0.8, 3.7, 0, 0xd2c8b4], ['B', 4.2, null, -0.8, 3.7, 0, 0xb9a88a, 0.6]],
  panes: [['B', 8.1, 9.2, 0.3, 2.6, 0.05, DOOR], ['B', 10.4, 11.4, 0, 1.6, 0.05, DOOR], ['B', 10.5, 11.2, 4.2, 6.4, 0.04, WINDOW, 0, 1, 1]],
  boxes: [['B', 4.2, 4.4, -0.8, 6.9, 0, 0.12, 0xd8cfbc], ['B', 7.7, 9.8, 2.75, 2.9, 0, 0.8, 0xbfb299], ['B', 10.1, 11.7, 1.7, 1.82, 0, 0.5, 0x8f8a80], ['B', 7.9, 9.4, -0.8, 0.14, 0, 0.6, 0xa7a095], ['B', 7.9, 9.4, 0.14, 0.28, 0, 0.3, 0xa7a095], ['B', 4.4, 10.4, 6.7, 6.95, 0, 1.3, 0xc4b89f]],
  boards: [['B', 0.2, 4, 0, 2.7, 0.05, 'garage', 0.06], ['B', 4.45, 7.7, 0, 1.4, 0.05, 'plinth'], ['B', 5, 6.4, 1.45, 2.7, 0.05, 'blind']],
  pictures: { garage: [380, 270, garage], plinth: [325, 140, plinth], blind: [112, 100, (g, w, h) => { ground(g, w, h, '#8a7a66'); for (let y = 0; y < h; y += 7) box(g, '#5f5142', 0, y, w, 2); }] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '14_33': { 10484: fan, 10485: office, 10479: old }, '14_32': { 15926: club, 15927: oke } };
