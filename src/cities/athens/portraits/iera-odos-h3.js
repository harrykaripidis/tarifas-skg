// Ιερά Οδός, the office cube in its white lattice and the club LOHAN across from it. Mapillary 848697446266005, 1612697519255889, 187573681006288, 675745597926733 and 964774124818248 (August 2023),
// and 965107638220787, 1706961422979054, 320450783507554, 351810937012499 (April 2022) and 415975600489724 (August 2022) for what is hidden or in shade in the later ones.
import { BIG, CAFE, DOOR, ground, says } from './draw.js';

const AT = [-1828, -492];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const row = (n, f) => Array.from({ length: n }, (_, k) => f(k));

/** Four fields by two, so that the diagonals meet again at every edge of the tile. */
function lattice(g, w, h) {
  const a = w / 4, b = h / 2, t = w * 0.03; ground(g, w, h, '#23282e');
  (g.fillStyle = '#39424b'); for (let i = 0; i < 4; i++) g.fillRect(i * a + a * 0.2, 0, a * 0.3, h);
  const bars = (dx, dy, col, wide) => {
    (g.strokeStyle = col), (g.lineWidth = wide), g.beginPath();
    for (let i = 0; i <= 4; i++) g.moveTo(i * a + dx, 0), g.lineTo(i * a + dx, h);
    for (let j = 0; j <= 2; j++) g.moveTo(0, j * b + dy), g.lineTo(w, j * b + dy);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) (i + j) % 2 ? (g.moveTo((i + 1) * a + dx, j * b + dy), g.lineTo(i * a + dx, (j + 1) * b + dy)) : (g.moveTo(i * a + dx, j * b + dy), g.lineTo((i + 1) * a + dx, (j + 1) * b + dy));
    g.stroke();
  };
  bars(t * 0.75, t * 0.75, '#85837f', t * 1.1), bars(0, 0, '#e9e6e0', t);
  (g.fillStyle = '#b9b6b0'); for (let i = 0; i <= 4; i++) for (let j = 0; j <= 2; j++) g.beginPath(), g.arc(i * a, j * b, t * 0.8, 0, 7), g.fill();
}
const band = (g, w, h) => { ground(g, w, h, '#dedcd7'); (g.fillStyle = '#b3b1ac'); for (let k = 0; k < 4; k++) g.fillRect((w * k) / 4, 0, 2, h); g.fillRect(0, h - 4, w, 4); };
/** Painted with the hedge behind it, for rails as thin as these are lost from the road. */
function fence(g, w, h) {
  ground(g, w, h, '#2c3d25'); const r = dice(37); for (let k = 0; k < 260; k++) (g.fillStyle = ['#3f5a30', '#55713c', '#1f2c1c'][k % 3]), g.fillRect(w * r(), h * r(), 7, 5);
  (g.strokeStyle = '#0e0f10'), (g.lineWidth = 4), g.beginPath();
  for (let k = 0; k < 10; k++) { const x = (w * k) / 10, z = x + w / 10; g.moveTo(x, h * 0.2), g.lineTo(z, h * 0.9), g.moveTo(z, h * 0.2), g.lineTo(x, h * 0.9), g.moveTo(x, 0), g.lineTo(x, h); }
  for (const y of [0.04, 0.2, 0.9]) g.moveTo(0, h * y), g.lineTo(w, h * y); g.stroke();
}
function kala(g, w, h) {
  ground(g, w, h, '#141922'); (g.fillStyle = '#1d2430'); for (let k = 1; k < 5; k++) g.fillRect((w * k) / 5, 0, 1.5, h);
  says(g, '#Sta kala kathoumena', w * 0.5, h * 0.36, w * 0.9, 'plain', h * 0.17, '#f1f1ee'), says(g, '#thessaloniki', w * 0.5, h * 0.58, w * 0.4, 'plain', h * 0.1, '#f1f1ee'), says(g, 'the genuine', w * 0.83, h * 0.91, w * 0.28, 'plain', h * 0.1, '#f1f1ee');
}

const NIGHT = 0x17191d, PALE = 0xdedcd7;
const clad = (f, cols, wide) => row(cols, (i) => row(5, (j) => [f, (wide * i) / cols, (wide * (i + 1)) / cols, 2.42 * j, 2.42 * (j + 1), 0.06, 'iera-h3 lattice'])).flat();
const crown = (f, wide) => row(5, (i) => [f, (wide * i) / 5, (wide * (i + 1)) / 5, 12.1, 14.4, 0.37, 'iera-h3 band']);
const cube = {
  name: 'iera-odos-h3 cube', at: AT, seed: 23359, levels: 4, gf: 3.6, fh: 3.6, back: 0, first: 9, paint: PALE, slab: [0.2, PALE],
  ring: [[-22.5, 10.1, 1], [-2, 18.4, 2], [-10.7, 39.8, 2], [-31.2, 31.5, 2]],
  frames: { N: { wall: 0 }, E: { wall: 1 }, S: { wall: 2 }, W: { wall: 3 }, P: { wall: 0, from: [6.95, 4.4], to: [14.42, 4.4] }, L: { wall: 0, from: [0, 0], to: [0, 5.65] } },
  storeys: { 0: [[22.12, 'blind']], 1: [[23.1, 'blind']], 2: [[22.12, 'blind']], 3: [[23.11, 'blind']] },
  plain: [['N', 0, null, -0.8, 3.6, 0, NIGHT], ['E', 0, null, -0.8, 3.6, 0, PALE], ['S', 0, null, -0.8, 3.6, 0, PALE], ['W', 0, null, -0.8, 3.6, 0, PALE]],
  panes: [['N', 9.2, 12.4, 0, 2.8, 0.09, DOOR], ['N', 7.1, 9, 0.2, 2.9, 0.09, BIG, CAFE], ['N', 12.6, 14.3, 0.2, 2.9, 0.09, BIG, CAFE]],
  boxes: [
    ['N', 6.95, 14.42, 3.4, 7.9, 0, 4.4, NIGHT], ['N', 6.95, 14.42, -0.8, 3.4, 0, 0.07, 0x211c1b], ['N', 9, 12.6, 2.85, 3.05, 0.07, 1.2, 0xcfcac2],
    ['N', -0.35, 22.45, 12.1, 14.4, 0, 0.35, PALE], ['E', 0, 23.1, 12.1, 14.4, 0, 0.35, PALE], ['W', 0, 23.1, 12.1, 14.4, 0, 0.35, PALE],
    ['N', -0.3, 0.2, -0.8, 12.1, -0.2, 0.3, PALE], ['N', 21.9, 22.4, -0.8, 12.1, -0.2, 0.3, PALE],
    ['N', 0, 9.4, -0.5, 0.35, 5.5, 5.75, 0x77736c], ['N', 12.2, 22, -0.5, 0.35, 5.5, 5.75, 0x77736c],
    ['N', 0.1, 6.9, 2.95, 3.2, 0.3, 4.3, 0x222224], ['N', 14.5, 22, 2.95, 3.2, 0.3, 4.3, 0x222224], ...[0.2, 3.5, 6.7, 14.6, 18.2, 21.8].map((u) => ['N', u, u + 0.12, -0.5, 2.95, 4.1, 4.22, 0xcfcac2]),
    ['N', 10, 10.08, 14.4, 18, -1.1, -1.02, 0xc9c9c6], ['N', 11, 11.08, 14.4, 18, -1.1, -1.02, 0xc9c9c6],
  ],
  rails: [['L', 0, 5.6, 0, 1.3, 0, 'ornate', 0x17181a]],
  hedges: [['N', 0.4, 9, 5.1, 1.1], ['N', 12.6, 21.7, 5.1, 1.1]],
  boards: [...clad('N', 5, 22.12), ...clad('E', 5, 23.1), ...clad('W', 5, 23.1), ...crown('N', 22.12), ...crown('E', 23.1), ...crown('W', 23.1), ...[0, 4.7, 12.2, 17.1].map((u, k) => ['N', u, u + (k < 2 ? 4.7 : 4.9), 0.3, 1.25, 5.78, 'iera-h3 fence']), ['P', 0, 7.47, 3.4, 7.9, 0.04, 'iera-h3 kala', 0.35]],
  pictures: { 'iera-h3 lattice': [460, 242, lattice], 'iera-h3 band': [220, 115, band], 'iera-h3 fence': [420, 85, fence], 'iera-h3 kala': [620, 374, kala] },
  glows: [['N', 10.8, 2, 3.4, 3, 2.4, 1.4]],
  street: [['clear', 'N', 0.4, 6.9, 1.5, 'tree'], ['clear', 'N', 8.87, 7.1, 1.6, 'tree'], ['clear', 'N', 17.4, 7.4, 1.5, 'tree'], ['clear', 'N', 7.05, 16, 1.5, 'tree'], ['clear', 'N', 10.4, 16, 1.5, 'tree'], ['clear', 'N', 13.8, 16.3, 1.5, 'tree'], ['clear', 'N', 15.6, 16.3, 1.5, 'tree'],
    ['clear', 'N', 6.3, 11.6, 2.5, 'tree'], ['clear', 'N', -2, 15, 1.8, 'tree'],
    ['orange', 'N', 5.4, 7.1, 1], ['orange', 'N', 8.8, 7.1, 1], ['bush', 'N', 7.3, 7, 0.8], ['kiosk', 'N', 24, 5.6, 2.8]],
};

/** The cage of black pipes before the upper floor, some of its fields closed with grey sheets. */
const cage = (seed, name) => (g, w, h) => {
  const r = dice(seed), n = 16, a = w / n, b = h / 4; ground(g, w, h, '#090a0b');
  (g.fillStyle = '#17191b'); for (let y = 2; y < h; y += 7) g.fillRect(0, y, w, 2);
  for (let i = 0; i < n; i++) for (let j = 0; j < 4; j++) {
    const p = r(); if (name && i > 7.2 && i < 15.8 && j > 0) continue;
    if (p < 0.27) (g.fillStyle = ['#4d5357', '#6a7073', '#383d41'][Math.floor(p * 11)]), g.fillRect(i * a + 2, j * b + 2, a - 4, b - 4);
    else if (p > 0.86) (g.fillStyle = '#08090a'), g.fillRect(i * a + a * 0.3, j * b, a * 0.35, b);
  }
  (g.fillStyle = '#26292c'); for (let i = 0; i <= n; i++) g.fillRect(i * a - 1, 0, 2, h); g.fillRect(0, 0, w, 3);
  if (name) says(g, 'LOHAN', w * 0.72, h * 0.62, w * 0.48, 'plain', h * 0.6, '#d9dbdb', 800);
};
function bay(g, w, h) {
  ground(g, w, h, '#0f1012'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#33373b'), f.addColorStop(1, '#1b1d20'), (g.fillStyle = f), g.fillRect(w * 0.04, h * 0.04, w * 0.92, h * 0.92);
  const r = dice(23); for (let k = 0; k < 60; k++) (g.fillStyle = `rgba(150,152,150,${0.03 + 0.08 * r()})`), g.fillRect(w * (0.05 + 0.85 * r()), h * (0.06 + 0.6 * r()), 3 + 12 * r(), h * 0.25 * r());
  (g.fillStyle = '#0f1012'), g.fillRect(w * 0.49, 0, w * 0.02, h);
}
const louvres = (g, w, h) => { ground(g, w, h, '#0e0f11'); (g.fillStyle = '#34373b'); for (let y = 4; y < h; y += 11) g.fillRect(0, y, w, 4); };
const glassbrick = (g, w, h) => { ground(g, w, h, '#1b1a1c'); for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) (g.fillStyle = (i * 3 + j) % 4 ? '#a9b5b2' : '#8b9895'), g.fillRect((w * i) / 6 + 2, (h * j) / 4 + 2, w / 6 - 4, h / 4 - 4); };
function scrawl(g, w, h) {
  ground(g, w, h, '#77757b'); const r = dice(91), cols = ['#6b4aa0', '#3aa39a', '#c2c23c', '#a5384a', '#3b56a8', '#d8d4cc'];
  for (let k = 0; k < 9; k++) {
    const x = (w * (k + 0.5)) / 9, y = h * (0.55 + 0.1 * r()), at = () => [x + (r() - 0.5) * w * 0.13, y + (r() - 0.5) * h * 0.65];
    g.lineJoin = 'round', g.beginPath(), g.moveTo(...at()); for (let i = 0; i < 7; i++) g.quadraticCurveTo(...at(), ...at());
    (g.strokeStyle = '#1c1a20'), (g.lineWidth = 15), g.stroke(), (g.strokeStyle = cols[k % 6]), (g.lineWidth = 9), g.stroke();
  }
}

const COAL = 0x1b1c1f, GREY = 0x77757b;
const lohan = {
  name: 'iera-odos-h3 lohan', at: AT, seed: 7024, levels: 2, gf: 4.7, fh: 3, back: 0, first: 9, paint: GREY, slab: [0.2, COAL],
  ring: [[33.6, -34.2, 2], [29.4, -24.6, 0], [22.2, -10.1, 1], [-12, -24.8, 1], [26.4, -46.2, 2]],
  frames: { N: { wall: 2 }, W: { wall: 3 } },
  storeys: { 0: [[10.48, 'blind']], 2: [[37.2, 'blind', { tint: COAL }]], 3: [[36.4, 'blind'], [43.95, 'blind', { tint: COAL }]], 4: [[14, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.7, 0, COAL], ['W', 0, 36.4, -0.8, 4.7, 0, GREY, 0.4], ['W', 36.4, null, -0.8, 4.7, 0, COAL]],
  boxes: [
    ['N', -2.4, 37.2, 3.9, 4.7, 0, 1.2, 0x202124], ['N', 0, 37.2, 7.6, 7.75, 0, 0.3, COAL], ['N', 0, 0.12, 4.7, 7.6, 0, 0.3, COAL], ['N', 37.08, 37.2, 4.7, 7.6, 0, 0.3, COAL],
    ...[7, 10.9, 14.8, 18.7, 22.6, 26.5].map((u) => ['N', u, u + 0.45, -0.8, 3.9, 0, 0.2, 0x131416]),
    ['N', 1, 7, -0.6, 0.45, 0, 1.4, 0x2b2b2d], ['N', 1, 7, -0.6, 0.3, 1.4, 1.75, 0x2b2b2d], ['N', 1, 7, -0.6, 0.15, 1.75, 2.1, 0x2b2b2d],
    ['N', 7.8, 25.5, -0.5, 0.16, 0.5, 2, 0x8d8a83], ['N', 7.95, 25.35, 0.16, 0.2, 0.65, 1.85, 0x55703a],
    ['W', 13, 13.4, -0.8, 7.6, 0, 0.25, GREY], ['W', 23.3, 23.7, -0.8, 7.6, 0, 0.25, GREY], ['W', 0, 36.4, 7.5, 7.75, 0, 0.25, 0x8a888d], ['W', 36.4, 43.95, 4.7, 5, 0, 0.6, COAL],
    ['N', 28.5, 33.6, -0.5, 0.18, 5.9, 7.5, 0x9c3535], ['N', 28.65, 33.45, 0.18, 0.21, 6.05, 7.35, 0x5d7a3d],
  ],
  rails: [['N', 1, 3, 0.45, 0.95, 1.3, 'bars', 0x17181a], ['N', 5.8, 7, 0.45, 0.95, 1.3, 'bars', 0x17181a]],
  boards: [
    ...[0, 1, 2].map((k) => ['N', 12.4 * k, 12.4 * (k + 1), 4.7, 7.6, 1.15, k === 1 ? 'iera-h3 lohan' : 'iera-h3 cage', k === 1 ? 0.04 : 0, 0.8]),
    ...[7.45, 11.35, 15.25, 19.15, 23.05].map((u) => ['N', u, u + 3.45, 0.2, 3.5, 0.05, 'iera-h3 bay']), ['N', 2.9, 6.3, 0.47, 3.3, 0.05, 'iera-h3 bay'], ['N', 28.7, 36.9, 0, 3.8, 0.05, 'iera-h3 louvres'],
    ['W', 37.7, 41.2, 2.1, 4.5, 0.05, 'iera-h3 glassbrick'], ['W', 13.5, 23.2, 0, 2.3, 0.05, 'iera-h3 scrawl'], ['W', 24, 36, 0, 2.5, 0.05, 'iera-h3 scrawl'],
  ],
  pictures: { 'iera-h3 cage': [700, 164, cage(5)], 'iera-h3 lohan': [700, 164, cage(8, true)], 'iera-h3 bay': [260, 249, bay], 'iera-h3 louvres': [200, 180, louvres], 'iera-h3 glassbrick': [240, 165, glassbrick], 'iera-h3 scrawl': [600, 140, scrawl] },
  street: [['clear', 'N', 10.4, 10.8, 1.5, 'tree'], ['clear', 'N', 18.9, 10.9, 1.5, 'tree'],
    ['orange', 'N', 31.1, 6.7, 0.9], ['bush', 'N', 8.8, 1.3, 1], ['bush', 'N', 12.3, 1.3, 1], ['bush', 'N', 15.8, 1.3, 1], ['bush', 'N', 20, 1.3, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '10_25': { 23359: cube }, '10_24': { 7024: lohan } };
