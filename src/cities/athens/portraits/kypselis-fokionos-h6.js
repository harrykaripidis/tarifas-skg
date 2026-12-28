// The rounded house with the tyre shop, Κυψέλη by Φωκίωνος Νέγρη. Mapillary 608325194104154, 3410203692638972 and 2335580433257296 (August 2022), 359263306230124 (April 2022) for the back.
// The map has six storeys here; the photographs show a shop, three storeys and one that stands back.
import { DOOR, WINDOW, ground, says } from './draw.js';

const AT = [-14, -2265];
const R = 2.6, LONG = 18.7 - R, SIDE = 8.1 - R, OUT = 1.1;
const DUSK = 0xaca195, STONE = 0xbab1a4, PALE = 0xc9c4ba, LOW = 0xc4c0b8, DARK = 0x8b8177;
const F1 = 4.6, FH = 3.1, TOP = F1 + 3 * FH;
const rad = (a) => (a * Math.PI) / 180;
// Both street walls meet at a right angle in the point P; the round corner is laid between them.
const P = [1.2, -0.86], e = [0.737, -0.676], n = [0.676, 0.737];
const arc = (a) => [0, 1].map((k) => +(P[k] - R * e[k] - R * n[k] + R * (n[k] * Math.cos(rad(a)) + e[k] * Math.sin(rad(a)))).toFixed(3));
const FACET = 2 * R * Math.sin(rad(9)), faces = ['c1', 'c2', 'c3', 'c4', 'c5'];
const edge = (r, a) => [LONG + r * Math.sin(rad(a)), -R + r * Math.cos(rad(a))];
const bends = [0, 1, 2, 3, 4, 5], rim = R + OUT - 0.08, BEND = 2 * rim * Math.sin(rad(7.5));

const NAVY = '#18336a';
const lattice = (g, x, y, w, h, step, col) => { g.save(), g.beginPath(), g.rect(x, y, w, h), g.clip(), (g.strokeStyle = col), (g.lineWidth = 1.6), g.beginPath(); for (let k = -h; k < w + h; k += step) g.moveTo(x + k, y), g.lineTo(x + k + h * 0.7, y + h), g.moveTo(x + k, y), g.lineTo(x + k - h * 0.7, y + h); g.stroke(), g.restore(); };
const wheel = (g, x, y, r) => { (g.fillStyle = '#c4c7c8'), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill(); (g.fillStyle = '#33373a'), g.beginPath(), g.arc(x, y, r * 0.8, 0, 7), g.fill(); (g.strokeStyle = '#c4c7c8'), (g.lineWidth = r * 0.16); for (let k = 0; k < 5; k++) g.beginPath(), g.moveTo(x, y), g.lineTo(x + r * 0.85 * Math.cos(k * 1.257), y + r * 0.85 * Math.sin(k * 1.257)), g.stroke(); };
const tyre = (g, x, y, r) => { (g.strokeStyle = '#0c0d0e'), (g.lineWidth = r * 0.45), g.beginPath(), g.arc(x, y, r * 0.75, 0, 7), g.stroke(); (g.strokeStyle = '#2b2d2f'), (g.lineWidth = 1.5), g.beginPath(), g.arc(x, y, r, 0, 7), g.stroke(); };
function michelin(g, w, h) {
  ground(g, w, h, '#e6e7e4');
  (g.strokeStyle = '#26292e'), (g.lineWidth = 2), (g.fillStyle = '#f6f6f2');
  for (const [x, y, a, b] of [[0.13, 0.84, 0.075, 0.13], [0.13, 0.68, 0.068, 0.12], [0.13, 0.53, 0.058, 0.11], [0.055, 0.42, 0.018, 0.13], [0.2, 0.6, 0.022, 0.14], [0.125, 0.3, 0.036, 0.17]]) g.beginPath(), g.ellipse(w * x, h * y, w * a, h * b, 0, 0, 7), g.fill(), g.stroke();
  (g.fillStyle = '#26292e'), g.fillRect(w * 0.112, h * 0.24, 4, 5), g.fillRect(w * 0.132, h * 0.24, 4, 5);
  g.save(), g.transform(1, 0, -0.2, 1, h * 0.1, 0), says(g, 'MICHELIN', w * 0.62, h * 0.47, w * 0.7, 'plain', h * 0.5, NAVY, 800), g.restore();
  (g.fillStyle = '#e4d62c'), g.fillRect(w * 0.26, h * 0.8, w * 0.7, h * 0.05);
}
function band(g, w, h) {
  ground(g, w, h, NAVY), says(g, 'ΕΛΑΣΤΙΚΑ', w * 0.17, h * 0.5, w * 0.24, 'plain', h * 0.46, '#e9ecef', 800), says(g, 'ΖΑΝΤΕΣ', w * 0.42, h * 0.5, w * 0.19, 'plain', h * 0.46, '#e9ecef', 800);
  (g.fillStyle = '#b7bfb9'), g.beginPath(), g.ellipse(w * 0.72, h * 1.02, w * 0.055, h * 0.82, 0, 0, 7), g.fill(), (g.fillStyle = '#27303a'), g.beginPath(), g.ellipse(w * 0.727, h * 1.04, w * 0.045, h * 0.72, 0, 0, 7), g.fill();
}
/** One board bent round the corner, a fifth of it on each face. The lower lines are a name and a number: strokes only. */
const bent = (k) => (g, w, h) => {
  const W = w * 5; g.save(), g.translate(-k * w, 0), ground(g, W, h, NAVY);
  says(g, 'ΕΛΑΣΤΙΚΑ ΖΑΝΤΕΣ', W / 2, h * 0.2, W * 0.88, 'plain', h * 0.3, '#eef0f2', 800), says(g, 'ΕΠΙΣΚΕΥΕΣ - AUTO MOTO', W / 2, h * 0.48, W * 0.86, 'plain', h * 0.2, '#eef0f2', 800);
  (g.fillStyle = '#ccd4de'); for (let x = W * 0.1, q = 0; x < W * 0.88; x += 13, q++) if (q % 9 !== 7) g.fillRect(x, h * 0.67, 8, h * 0.09), g.fillRect(x + (q % 3), h * 0.84, 9, h * 0.08);
  g.restore();
};
const garage = (stock) => (g, w, h) => {
  ground(g, w, h, '#17191b'); const f = g.createLinearGradient(0, h * 0.2, 0, h); f.addColorStop(0, '#1b1e20'), f.addColorStop(1, '#232423'), (g.fillStyle = f), g.fillRect(0, h * 0.2, w, h * 0.8);
  (g.fillStyle = '#3a1f1d'), g.fillRect(w * 0.66, h * 0.38, w * 0.14, h * 0.28), (g.fillStyle = '#8d9190'), g.fillRect(w * 0.42, h * 0.24, w * 0.26, 4);
  for (let y = 0; y < 3; y++) for (let x = 0; x < 5; x++) tyre(g, w * (0.3 + 0.13 * x), h * (0.6 + 0.13 * y), h * 0.065);
  if (stock) (g.fillStyle = '#c7c6c0'), g.fillRect(0, h * 0.15, w * 0.14, h * 0.85), (g.fillStyle = '#d2a21f'), g.fillRect(0, h * 0.78, w * 0.14, h * 0.05), wheel(g, w * 0.2, h * 0.62, h * 0.085), wheel(g, w * 0.22, h * 0.82, h * 0.085);
  else (g.fillStyle = '#b9bab5'), g.fillRect(w * 0.08, h * 0.74, w * 0.2, h * 0.24), (g.fillStyle = '#3f5670'), g.fillRect(w * 0.08, h * 0.74, w * 0.2, h * 0.05);
  (g.fillStyle = '#a9aaa6'), g.fillRect(0, 0, w, h * 0.13), (g.fillStyle = '#7d7e7b'); for (let y = 5; y < h * 0.13; y += 7) g.fillRect(0, y, w, 2);
};
function shut(g, w, h) {
  ground(g, w, h, '#a9aba7'), (g.fillStyle = '#4c5052'), g.fillRect(w * 0.76, h * 0.03, w * 0.22, h * 0.97), (g.fillStyle = '#8b8e8b');
  for (const x of [0.01, 0.37, 0.74]) g.fillRect(w * x, 0, 5, h); g.fillRect(0, h * 0.22, w * 0.75, 4), lattice(g, 0, 0, w, h, 14, '#d0d2cf');
}
function rims(g, w, h) {
  ground(g, w, h, '#25282b'), (g.fillStyle = '#c2322b'), g.fillRect(w * 0.24, h * 0.02, w * 0.22, h * 0.08), g.fillRect(w * 0.6, h * 0.02, w * 0.22, h * 0.08);
  for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) wheel(g, w * (0.3 + 0.17 * x), h * (0.22 + 0.21 * y), h * 0.08);
  lattice(g, 0, 0, w, h, 13, '#a4a7a7'), (g.fillStyle = '#b4b6b3'); for (const x of [0, 0.22, 0.62, 0.98]) g.fillRect(w * x, 0, 5, h); g.fillRect(0, 0, w, 4);
}
const net = (g, w, h) => { ground(g, w, h, '#33383b'), lattice(g, 0, 0, w, h, 13, '#b4b7b6'), (g.fillStyle = '#c0c1bd'), g.fillRect(0, 0, w, 4), g.fillRect(0, h - 5, w, 5); };
function pirelli(g, w, h) {
  ground(g, w, h, '#f0d11f'), says(g, 'IRELLI', w * 0.58, h * 0.6, w * 0.64, 'plain', h * 0.42, '#c3262a', 800);
  (g.fillStyle = '#c3262a'), g.fillRect(w * 0.06, h * 0.26, w * 0.86, h * 0.1), g.fillRect(w * 0.08, h * 0.26, w * 0.055, h * 0.54), (g.strokeStyle = '#c3262a'), (g.lineWidth = h * 0.09), g.beginPath(), g.arc(w * 0.16, h * 0.46, h * 0.15, -1.57, 1.57), g.stroke();
}
function momo(g, w, h) {
  ground(g, w, h, '#c93a2a'), (g.fillStyle = '#f0d11f'), g.beginPath();
  for (const [x, y] of [[0.36, 0.04], [0.58, 0.04], [0.94, 0.5], [0.58, 0.96], [0.36, 0.96], [0.62, 0.64], [0.06, 0.64], [0.06, 0.36], [0.62, 0.36]]) g.lineTo(w * x, h * y);
  g.fill(), says(g, 'momo', w * 0.44, h * 0.49, w * 0.68, 'plain', h * 0.23, '#c93a2a', 800);
}
function hall(g, w, h) { ground(g, w, h, '#2b2c2b'), (g.fillStyle = '#3b3d3b'); for (let x = 6; x < w; x += 16) g.fillRect(x, h * 0.06, 9, h * 0.94); }
function sheet(g, w, h) {
  ground(g, w, h, '#93989a'), (g.fillStyle = '#62676a'); for (let y = 20; y < h * 0.85; y += 24) g.fillRect(0, y, w, 1.5);
  (g.strokeStyle = '#25282a'), (g.lineWidth = 2.5), g.beginPath(); for (let k = 0; k < 6; k++) g.moveTo(w * (0.12 + 0.13 * k), h * 0.92), g.bezierCurveTo(w * (0.05 + 0.13 * k), h * 0.76, w * (0.27 + 0.13 * k), h * 0.78, w * (0.2 + 0.13 * k), h * 0.92); g.stroke();
}

const floors = [0, 1, 2].map((k) => F1 + FH * k);
/** A slab that follows the round corner, from u on the long wall to v on the side wall. */
const slab = (u, v, y0, y1, o, col) => [[['N', u, LONG, y0, y1, 0, o, col], ['E', 0, v, y0, y1, 0, o, col]], ['N', LONG, -R, R + o, y0, y1, col, 0, 90, null, 6]];
const slabs = [slab(0, 2.9, F1 - 0.3, F1, OUT, STONE), slab(0, 2.8, F1 - 0.42, F1 - 0.3, OUT - 0.2, STONE), slab(11, 2.9, F1 + FH - 0.22, F1 + FH, OUT, STONE), slab(11, 2.9, F1 + 2 * FH - 0.22, F1 + 2 * FH, OUT, STONE), slab(-0.1, SIDE + 0.1, TOP - 0.05, TOP + 0.2, 0.75, PALE)];
const stone = (f, a, z, o) => {
  const many = Math.max(1, Math.round((z - a) / 0.29)), step = (z - a) / many;
  return [[f, a, z, F1 + 0.68, F1 + 0.8, o - 0.16, o, STONE], ...Array.from({ length: many }, (_, k) => [f, a + step * (k + 0.24), a + step * (k + 0.76), F1, F1 + 0.68, o - 0.13, o - 0.03, STONE])];
};
const rail = (y, col) => [['N', 11, LONG, y, 0.9, OUT - 0.08, 'bars', col], ...bends.map((k) => [`b${k}`, 0, BEND, y, 0.9, 0, 'bars', col]), ['E', 0, 2.88, y, 0.9, OUT - 0.08, 'bars', col]];

const house = {
  name: 'kypselis-fokionos-h6 tyres', at: AT, seed: 21378, levels: 5, gf: F1, fh: FH, back: 1, first: 1, paint: DUSK, slab: [0.22, STONE], worn: 0.45,
  ring: [[-19.3, 4.7, 0], [-17.7, 3.3, 0], [-18.4, 2.4, 2], [-17, 0.7, 2], [-17.9, -0.3, 0], [-15.1, -3.8, 2], [-12.6, -7.5, 1], [-4.2, -6.8, 1], ...[90, 72, 54, 36, 18].map((a) => [...arc(a), 1]), [...arc(0), 1], [-12.6, 11.8, 0]],
  frames: {
    Y: { wall: 5 }, K: { wall: 6 }, E: { wall: 7 }, N: { wall: 13 }, ...Object.fromEntries(faces.map((f, k) => [f, { wall: 12 - k }])),
    ...Object.fromEntries(bends.map((k) => [`b${k}`, { wall: 13, from: edge(rim, 15 * k), to: edge(rim, 15 * k + 15) }])),
  },
  storeys: { 5: [[4.44, 'blind']], 6: [[8.43, 'blind']], 7: [[SIDE, 'blind']], ...Object.fromEntries([8, 9, 10, 11, 12].map((k) => [k, [[FACET, 'blind']]])), 13: [[LONG, 'blind']] },
  plain: [['N', 0, null, -0.8, F1, 0, LOW], ['E', 0, null, -0.8, F1, 0, LOW], ...faces.map((f) => [f, 0, null, -0.8, F1, 0, LOW]), ['K', 0, null, -0.8, F1, 0, 0xb5a47f], ['Y', 0, null, -0.8, F1, 0, DUSK]],
  panes: [
    ...floors.flatMap((y, k) => [
      ['N', 0.4, 2.2, y + 0.95, y + 2.45, 0.04, WINDOW, 0, 1, k + 1], ['N', 7.7, 9.5, y + 0.95, y + 2.45, 0.04, WINDOW, 0, 1, k + 1], ['N', 4, 5.6, y + 0.05, y + 2.4, 0.04, WINDOW, 0, 1, k + 1], ['N', 12.1, 13.2, y + 0.05, y + 2.4, 0.04, WINDOW, 0, 1, k + 1], ['N', 14.5, 15.5, y + 0.95, y + 2.4, 0.04, WINDOW, 0, 1, k + 1],
      ...['c2', 'c3', 'c4'].map((f) => [f, 0.05, FACET - 0.05, y + (f === 'c3' ? 0.05 : 0.8), y + 2.35, 0.04, WINDOW, 0, 1, k + 1]), ['E', 0.5, 1.4, y + 0.05, y + 2.35, 0.04, WINDOW, 0, 1, k + 1], ['E', 3.2, 4.9, y + 0.95, y + 2.45, 0.04, WINDOW, 0, 1, k + 1],
      ['K', 1.6, 3.4, y + 0.05, y + 2.4, 0.04, WINDOW, 0, 1, k + 1], ['K', 5.7, 7.2, y + 0.95, y + 2.4, 0.04, WINDOW, 0, 1, k + 1],
    ]),
    ['E', 4.35, 5.25, 0, 2.5, 0.05, DOOR],
  ],
  boxes: [
    ...slabs.flatMap((s) => s[0]), ...stone('N', 0, LONG, OUT), ...stone('E', 0, 2.9, OUT), ...bends.flatMap((k) => stone(`b${k}`, 0, BEND, 0.08)), ['N', 0, 0.12, F1, F1 + 0.8, 0, OUT, STONE], ['E', 2.78, 2.9, F1, F1 + 0.8, 0, OUT, STONE],
    ...floors.slice(1).flatMap((y) => [['N', 3, 6.9, y - 0.22, y, 0, 0.95, STONE], ['K', 0.6, 4.4, y - 0.22, y, 0, 1, STONE]]), ['K', 0.6, 4.4, F1 - 0.25, F1, 0, 1, STONE], ...stone('K', 0.6, 4.4, 1),
    ...[2.55, 7.05, 10.3].map((u) => ['N', u, u + 0.32, F1, TOP - 0.05, 0, 0.14, DUSK]), ['E', 2.92, 3.08, F1, TOP - 0.05, 0, 0.12, DUSK], ['E', SIDE - 0.25, SIDE, F1, TOP - 0.05, 0, 0.1, DUSK],
    ...floors.flatMap((y) => [['c2', 0, FACET, y + 2.35, y + 2.65, 0, 0.12, PALE], ['c3', 0, FACET, y + 2.35, y + 2.65, 0, 0.12, PALE], ['c4', 0, FACET, y + 2.35, y + 2.65, 0, 0.12, PALE], ['N', 0.3, 2.3, y + 0.83, y + 0.95, 0, 0.12, PALE], ['N', 7.6, 9.6, y + 0.83, y + 0.95, 0, 0.12, PALE], ['E', 3.12, 5, y + 0.83, y + 0.95, 0, 0.12, PALE]]),
    ['N', 13.4, 14.2, F1 + 1.5, F1 + 2.05, 0, 0.32, 0xd9d8d2], ['N', 3.2, 4, TOP - 0.85, TOP - 0.3, 0, 0.32, 0xd9d8d2], ['E', 1.7, 2.5, TOP - 1.05, TOP - 0.5, 0, 0.32, 0xd9d8d2],
    ['N', 3.02, 3.14, -0.5, F1 - 0.42, 0, 0.12, PALE], ['N', 10.38, 10.5, -0.5, F1 - 0.42, 0, 0.16, PALE], ['N', 0.1, 2.9, 3.2, 3.62, 0, 0.03, 0x35332f], ['K', 1.2, 4.2, -0.6, 2.7, 0, 0.05, 0x8d8468], ['K', 0, 8.43, TOP - 0.05, TOP + 0.2, 0, 0.6, PALE],
  ],
  rounds: slabs.map((s) => s[1]),
  rails: [...rail(F1 + FH, 0xb9b8b2), ...rail(F1 + 2 * FH, 0xb9b8b2), ...floors.slice(1).flatMap((y) => [['N', 3, 6.9, y, 0.9, 0.9, 'bars', 0xb9b8b2], ['K', 0.6, 4.4, y, 0.9, 0.95, 'bars', 0xb9b8b2]]),
    ['N', 0, LONG, TOP + 0.2, 0.85, 0.6, 'bars', 0xa9a0b4], ['E', 0, SIDE, TOP + 0.2, 0.85, 0.6, 'bars', 0xa9a0b4]],
  boards: [
    ['N', 0.1, 2.95, 0, 2.75, 0.06, 'shut'], ['N', 3.2, 7.6, 2.95, 4.08, 0.1, 'michelin', 0.12], ['N', 7.6, LONG, 2.95, 4.08, 0.1, 'band', 0.12],
    ['N', 3.3, 6.5, 0, 2.85, 0.06, 'bay', 0.06], ['N', 6.95, 10.2, 0, 2.85, 0.06, 'stock', 0.06], ['N', 10.8, 14.4, 0, 2.8, 0.06, 'rims', 0.04],
    ...faces.map((f, k) => [f, 0, FACET, 2.95, 4.08, 0.1, `bent${k}`, 0.12]), ...faces.map((f) => [f, 0.02, FACET - 0.02, 0.55, 2.8, 0.05, 'net']),
    ['E', 0.05, 2.2, 2.95, 4.08, 0.1, 'pirelli', 0.12], ['E', 0.2, 2.1, 0.75, 2.8, 0.06, 'momo', 0.05], ['E', 2.4, 4.2, 0, 3.7, 0.05, 'hall'], ['Y', 0.3, 4.4, 0, 5.3, 0.05, 'sheet'],
  ],
  pictures: { shut: [240, 230, shut], michelin: [480, 123, michelin], band: [700, 93, band], bay: [288, 256, garage(false)], stock: [292, 256, garage(true)], rims: [324, 252, rims], net: [80, 220, net], pirelli: [226, 118, pirelli], momo: [190, 205, momo], hall: [120, 240, hall], sheet: [164, 212, sheet], ...Object.fromEntries(faces.map((_, k) => [`bent${k}`, [96, 134, bent(k)]])) },
  glows: [['N', 6.7, 1.4, 5, 2.4, 1.8, 1]],
  street: [['clear', 'N', 0.7, 2.4, 1.5], ['clear', 'N', 11, 2.4, 1.5], ['orange', 'N', 0.7, 2.4, 0.55], ['orange', 'N', 11, 2.4, 0.55], ['bollard', 'N', 13.4, 2.6], ['bollard', 'N', 14.9, 2.6], ['bollard', 'N', 16.4, 2.6]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_17': { 21378: house } };
