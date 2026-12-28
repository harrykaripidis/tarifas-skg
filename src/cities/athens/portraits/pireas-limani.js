// The port of Piraeus, Ακτή Ποσειδώνος at Ακτή Τζελέπη and Αριστείδου, measured on panoramas of December 2022 (Mapillary 1522445731605653, 1520739008401248, 1863325760682987, 5612174638851581,
// 689865045972248, 712029563772667, 1168348707130207, 206509945172663) that tools/fronts-flat.py straightened. See src/world/portrait.js for what the numbers are.
import { BAKERY, BIG, CAFE, CLOTHES, OFFICE, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [-8136, 3220];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647, many = (n, f) => Array.from({ length: n }, (_, k) => f(k));
const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const shape = (g, col, ...pts) => ((g.fillStyle = col), g.beginPath(), pts.forEach(([x, y], k) => g[k ? 'lineTo' : 'moveTo'](x, y)), g.fill());
const glass = (g, x, y, w, h, a = '#7d8c93', b = '#2f383c') => { const f = g.createLinearGradient(x, y, x + w * 0.6, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
const star = (g, col, x, y, r) => { const p = many(10, (k) => { const a = -Math.PI / 2 + (k * Math.PI) / 5, q = k % 2 ? r * 0.42 : r; return [x + q * Math.cos(a), y + q * Math.sin(a)]; }); shape(g, col, ...p); };
/** Slats of a shutter, from y down to y + h. */
const slats = (g, x, y, w, h, a, b, step = 5) => { box(g, a, x, y, w, h); for (let q = y; q < y + h - 1; q += step) box(g, b, x, q, w, 1.6); };
const roller = (a, b) => (g, w, h) => slats(g, 0, 0, w, h, a, b, 6);

// --- south: the cream house with the shipping agencies ---
const CREAMY = 0xfaf4e0, TRIM = 0xd8d2be, BLIND = '#8d604c';
const shut = (g, w, h) => { ground(g, w, h, '#cfc8b4'), slats(g, 4, 4, w - 8, h - 8, BLIND, '#6b4636', 4); };
const half = (g, w, h) => { ground(g, w, h, '#cfc8b4'), glass(g, 4, 4, w - 8, h - 8, '#5d6a72', '#23292d'), slats(g, 4, 4, w - 8, h * 0.45, BLIND, '#6b4636', 4), box(g, '#ece9df', w / 2 - 2, h * 0.47, 4, h * 0.5), box(g, '#ece9df', 4, h - 9, w - 8, 5); };
const white = (g, w, h) => { ground(g, w, h, '#f0eee6'); for (const k of [0, 1, 2]) glass(g, 5 + (k * (w - 7)) / 3, 6, (w - 7) / 3 - 4, h - 12, '#b9c6cf', '#66757f'); };
/** The balconies that lie inside the wall. */
const loggia = (door) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#6f6c62'), f.addColorStop(0.4, '#b5af9e'), f.addColorStop(1, '#8f8a7c'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  shape(g, '#8a8578', [0, 0], [w * 0.14, h * 0.1], [w * 0.14, h * 0.92], [0, h]);
  if (door) slats(g, w * 0.3, h * 0.24, w * 0.42, h * 0.68, BLIND, '#6b4636', 4); else glass(g, w * 0.3, h * 0.24, w * 0.42, h * 0.68, '#a9c4d6', '#4d6472'), box(g, '#eeeae0', w * 0.5, h * 0.24, 3, h * 0.68);
  box(g, '#e6e4de', w * 0.78, h * 0.4, w * 0.17, h * 0.13);
  g.strokeStyle = '#33322f', g.lineWidth = 2; g.strokeRect(1, h * 0.68, w - 2, h * 0.3); for (let x = 6; x < w; x += 9) g.beginPath(), g.moveTo(x, h * 0.68), g.lineTo(x, h); g.stroke();
};
const seaStar = (g, w, h) => { ground(g, w, h, '#1d3c86'), box(g, '#ef8a2b', 0, 0, h, h), star(g, '#17306c', h / 2, h * 0.53, h * 0.4), says(g, 'Blue Star Ferries', (w + h) / 2, h * 0.53, w - h * 1.3, 'plain', h * 0.62, '#fff', 800); };
const superfast = (g, w, h) => { ground(g, w, h, '#d8382b'); shape(g, '#fff', [h * 0.3, h * 0.75], [h * 1.1, h * 0.25], [h * 1.7, h * 0.25], [h * 0.9, h * 0.75]), says(g, 'SUPERFAST FERRIES', w * 0.63, h * 0.54, w * 0.66, 'plain', h * 0.5, '#fff', 800); };
const hellenic = (g, w, h) => { ground(g, w, h, '#1a2a4a'), box(g, '#d8382b', 0, 0, w * 0.22, h), shape(g, '#fff', [w * 0.03, h * 0.75], [w * 0.12, h * 0.25], [w * 0.19, h * 0.25], [w * 0.1, h * 0.75]), says(g, 'HELLENIC SEAWAYS', w * 0.61, h * 0.54, w * 0.7, 'plain', h * 0.5, '#fff', 800); };
const travel = (g, w, h) => { ground(g, w, h, '#1b3a78'); g.fillStyle = '#e2c04c', g.beginPath(), g.arc(w * 0.2, h * 0.5, h * 0.36, Math.PI, 0), g.fill(), box(g, '#fff', w * 0.2 - h * 0.45, h * 0.58, h * 0.9, 4), box(g, '#fff', w * 0.2 - h * 0.35, h * 0.72, h * 0.7, 4), says(g, 'TRAVEL', w * 0.56, h * 0.36, w * 0.5, 'plain', h * 0.44, '#fff'), says(g, 'FERRY', w * 0.45, h * 0.76, w * 0.3, 'plain', h * 0.26, '#fff', 500); };
const attica = (g, w, h) => { ground(g, w, h, '#23409a'), says(g, 'Attica', w * 0.42, h * 0.22, w * 0.6, 'round', h * 0.18, '#fff'), star(g, '#5d7fd0', w * 0.82, h * 0.2, w * 0.13), says(g, 'GROUP', w * 0.42, h * 0.36, w * 0.4, 'thin', h * 0.08, '#fff'); [['#d8382b', 0.46], ['#2f59b8', 0.62], ['#1a2a4a', 0.78]].forEach(([c, y]) => (box(g, c, w * 0.04, h * y, w * 0.92, h * 0.12), box(g, '#fff', w * 0.2, h * (y + 0.045), w * 0.6, h * 0.03))); };
/** The shoe shop: two boots beside its name. */
function shoes(g, w, h) {
  ground(g, w, h, '#b7a08f');
  for (const [x, c] of [[0.24, '#2a2726'], [0.28, '#f2eee6']]) shape(g, c, [w * x, h * 0.24], [w * (x + 0.045), h * 0.24], [w * (x + 0.05), h * 0.56], [w * (x + 0.095), h * 0.7], [w * (x + 0.095), h * 0.78], [w * x, h * 0.78]);
  g.strokeStyle = '#2a2726', g.lineWidth = 2; for (let y = 0.3; y < 0.55; y += 0.07) g.beginPath(), g.moveTo(w * 0.285, h * y), g.lineTo(w * 0.323, h * (y + 0.02)), g.stroke();
  says(g, 'υποδήματα', w * 0.61, h * 0.37, w * 0.36, 'didot', h * 0.23, '#26211f'), says(g, 'ΓΚΑΤΖΕΛΗΣ', w * 0.61, h * 0.63, w * 0.37, 'didot', h * 0.27, '#26211f');
}
const shelves = (g, w, h) => {
  const r = dice(31), f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#6b5636'), f.addColorStop(1, '#2a241c'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  for (let x = 6; x < w; x += 15) box(g, '#ffe6a8', x, h * 0.05 + 4 * r(), 5, 5);
  for (let y = 0.26; y < 1; y += 0.145) { box(g, '#b09a70', 0, h * y, w, 3); for (let x = 5; x < w - 16; x += 18) { const c = ['#2b2523', '#7a4c2d', '#d9d2c5', '#4a2f22', '#8f2f2a', '#3b4657'][Math.floor(6 * r())]; box(g, c, x, h * y - 6, 13, 5), box(g, c, x, h * y - 12, 5, 7); } }
};
const qms = (g, w, h) => {
  ground(g, w, h, '#ded8c8'), says(g, 'Q', w * 0.2, h * 0.2, w * 0.2, 'round', h * 0.26, '#d3a72c'), says(g, 'MS', w * 0.43, h * 0.2, w * 0.3, 'round', h * 0.24, '#2a4f96'), says(g, 'MTC', w * 0.74, h * 0.22, w * 0.24, 'plain', h * 0.13, '#3c7bbb');
  box(g, '#8f8a7c', w * 0.12, h * 0.45, w * 0.22, h * 0.24), (g.fillStyle = '#3d5f9e'), g.beginPath(), g.ellipse(w * 0.58, h * 0.56, w * 0.15, h * 0.17, 0, 0, 7), g.fill(), says(g, 'CL', w * 0.58, h * 0.57, w * 0.2, 'didot', h * 0.2, '#fff'), says(g, 'K. C. LYRINTZIS GROUP', w * 0.5, h * 0.89, w * 0.94, 'plain', h * 0.12, '#33302b');
};
const berry = (g, w, h) => { ground(g, w, h, '#e6e0cf'), box(g, '#1d1c1b', w * 0.23, h * 0.05, w * 0.16, h * 0.32), box(g, '#1d1c1b', w * 0.6, h * 0.05, w * 0.16, h * 0.32); g.fillStyle = '#35302b'; for (const [x, y] of [[0.5, 0.5], [0.44, 0.55], [0.56, 0.55], [0.47, 0.6], [0.53, 0.6]]) g.beginPath(), g.arc(w * x, h * y, h * 0.065, 0, 7), g.fill(); box(g, '#35302b', w * 0.492, h * 0.6, w * 0.016, h * 0.24), says(g, 'coffee', w * 0.33, h * 0.81, w * 0.3, 'soft', h * 0.2, '#35302b'), says(g, 'berry', w * 0.66, h * 0.81, w * 0.28, 'soft', h * 0.2, '#35302b'); };
const opap = (g, w, h) => { ground(g, w, h, '#1f86d2'); g.fillStyle = '#d8382b', g.beginPath(), g.arc(w * 0.13, h * 0.5, h * 0.22, 0, 7), g.fill(), says(g, 'οπαπ', w * 0.36, h * 0.48, w * 0.34, 'round', h * 0.56, '#fff'); const r = dice(3); for (let k = 0; k < 26; k++) box(g, 'rgba(190,225,250,.75)', w * (0.62 + 0.35 * r()), h * (0.1 + 0.8 * r()), 5, 5); };

const NW = [[1.5, 0, 0, 0], [4.5, 0, 0, 2], [7.5, 2, 1, 0], [10.5, 2, 0, 0], [18.1, 2, 1, 0], [22, 2, 0, 0]], NN = [[3, 0, 0, 0], [6.8, 1, 2, 0], [10.6, 1, 1, 0], [13, 1, 0, 0], [15.4, 1, 1, 1], [17.6, 2, 0, 1]];
const ROWS = [14.4, 10.9, 7.6], SORT = ['shut', 'half', 'white'];
const windows = (f, list, w) => list.flatMap(([u, ...sorts]) => sorts.map((s, k) => [f, u - w / 2, u + w / 2, ROWS[k], ROWS[k] + 1.55, 0.05, SORT[s]]));
const sills = (f, list, w) => list.flatMap(([u]) => ROWS.map((y) => [f, u - w / 2 - 0.1, u + w / 2 + 0.1, y - 0.12, y, 0, 0.16, TRIM]));
const agencies = {
  name: 'pireas-limani-agencies', at: AT, seed: 15989, style: 2, levels: 5, gf: 5.9, fh: 3, back: 0, first: 99, paint: CREAMY,
  ring: [[42, 45.6, 2], [34.5, 45.6, 2], [34.5, 47, 0], [23.3, 47, 1], [23.1, 23, 1], [41.8, 22.8, 0]],
  frames: { W: { wall: 3 }, N: { wall: 4 } },
  storeys: { 3: [[24, 'blind']], 4: [[18.7, 'blind']] },
  plain: [['W', 0, 5.6, -0.8, 5.9, 0, 0x2b3036], ['W', 5.6, 11.9, -0.8, 5.9, 0, 0xb7a08f], ['W', 11.9, 19.7, -0.8, 5.9, 0, CREAMY], ['W', 19.7, null, -0.8, 5.9, 0, 0x93a7bd], ['N', 0, null, -0.8, 5.9, 0, TRIM]],
  panes: [
    ['W', 0.5, 3.4, 0, 2.6, 0.05, BIG, OFFICE, 2], ['W', 6.1, 11.6, 0.1, 2.5, 0.05, BIG, CLOTHES, 2], ['W', 12.9, 15.2, 0, 2.6, 0.04, SHOP, OFFICE], ['W', 16.4, 19.3, 0.1, 2.6, 0.05, BIG, CAFE], ['W', 20.1, 23.3, 0.1, 2.5, 0.05, BIG, SMALL],
    ['N', 8.8, 12.8, 0.1, 2.9, 0.05, BIG, OFFICE], ['N', 13.5, 18.2, 0.1, 2.9, 0.05, BIG, OFFICE, 2],
  ],
  boxes: [
    ...sills('W', NW, 1.5), ...sills('N', NN, 1.5),
    ['W', 0, 24, 17.55, 17.9, 0, 0.35, TRIM], ['N', 0, 18.7, 17.55, 17.9, 0, 0.35, TRIM], ['W', 0, 24, 5.85, 6.05, 0, 0.14, TRIM], ['N', 0, 18.7, 5.85, 6.05, 0, 0.14, TRIM], ['W', 0, 24, 13.35, 13.45, 0, 0.05, 0x55534c], ['N', 0.8, 18.7, 13.35, 13.45, 0, 0.05, 0x55534c],
    ['W', 12.72, 12.9, 6.2, 17.3, 0, 0.1, TRIM], ['W', 15.5, 15.68, 6.2, 17.3, 0, 0.1, TRIM], ...ROWS.map((y) => ['W', 12.7, 15.7, y - 0.75, y - 0.55, 0, 0.3, TRIM]),
    // what parts one shop from the next
    ['W', -0.02, 0.35, -0.8, 5.85, 0, 0.12, TRIM], ['W', 5.55, 5.85, -0.8, 5.85, 0, 0.12, TRIM], ['W', 11.75, 12.1, -0.8, 5.85, 0, 0.12, TRIM], ['W', 15.8, 16.1, -0.8, 5.85, 0, 0.1, TRIM], ['W', 23.6, 24, -0.8, 5.85, 0, 0.12, 0xb9c2c6],
    ['W', 6, 11.65, 2.55, 2.75, 0, 0.35, 0x2c2521], ['W', 16.2, 19.6, 2.6, 2.95, 0, 1, 0x232120], ['W', 19.9, 23.5, 2.55, 2.8, 0, 0.9, 0x1a68ae],
    ...[0, 3.9, 7.9, 13.05, 18.35].map((u) => ['N', u, u + 0.35, -0.8, 5.85, 0, 0.1, CREAMY]), ['N', 7.2, 8, 2.2, 3.1, 0, 0.4, 0xe4e3de], ['N', 7.2, 8, 3.2, 4.1, 0, 0.4, 0xe4e3de], ['N', 12.2, 13, 4.4, 5, 0.1, 0.45, 0xe4e3de], ['N', 2, 2.8, 10.2, 10.75, 0.1, 0.45, 0xe4e3de], ['N', 17.3, 18.1, 6.8, 7.4, 0.1, 0.45, 0xe4e3de], ['N', 6.5, 7.3, 6.9, 7.45, 0.1, 0.45, 0xe4e3de],
    // the shed on the roof in its green net
    ['W', 5.2, 9.9, 17.9, 20.4, -7, -2.5, 0x2d5a50], ['W', 1.8, 13.8, 17.9, 18.8, -7.2, -2.4, 0x3f6f64],
    ['W', 6.6, 7.8, -0.1, 0.45, 1.6, 2.1, 0x8a4a36], ['W', 10.8, 12, -0.1, 0.45, 1.6, 2.1, 0x8a4a36],
  ],
  hedges: [['W', 6.7, 7.8, 1.85, 0.9], ['W', 10.9, 12, 1.85, 0.8]],
  boards: [
    ...windows('W', NW, 1.5), ...windows('N', NN, 1.5), ['W', 12.9, 15.5, 13.85, 16.9, 0.04, 'loggiaA'], ['W', 12.9, 15.5, 10.35, 13.3, 0.04, 'loggiaB'], ['W', 12.9, 15.5, 7.05, 10, 0.04, 'loggiaA'],
    ['W', 0.35, 5.55, 4.95, 5.85, 0.1, 'travel', 0.3], ['W', 0.4, 5.5, 3.75, 4.9, 0.06, 'mezz', 0.15], ['W', 0.35, 5.55, 2.85, 3.7, 0.14, 'seaStar', 0.6], ['W', 3.45, 5.5, 0, 2.6, 0.07, 'attica', 0.35],
    ['W', 5.9, 11.7, 2.85, 5.8, 0.05, 'shoes', 0.15], ['W', 6.12, 11.58, 0.12, 2.48, 0.08, 'shelves', 0.8], ['W', 12.15, 15.75, 3, 5.75, 0.06, 'qms', 0.15], ['W', 16.12, 19.65, 3, 5.75, 0.05, 'berry', 0.15], ['W', 20, 23.4, 3.35, 4.35, 0.25, 'opap', 0.5], ['W', 21, 21.5, 4.6, 5.2, 0.05, 'vent'], ['W', 21.7, 22.2, 4.6, 5.2, 0.05, 'vent'],
    ['N', 0.35, 3.9, 3.05, 3.95, 0.13, 'superfast', 0.4], ['N', 4.2, 7.15, 3.05, 3.95, 0.13, 'seaStar', 0.5], ['N', 8.2, 13, 3.05, 3.95, 0.09, 'superfast', 0.4], ['N', 13.2, 18.6, 3.05, 3.95, 0.13, 'hellenic', 0.4],
    ['N', 0.4, 3.85, 4.2, 5.75, 0.05, 'mezz', 0.15], ['N', 4.3, 7.85, 4.2, 5.75, 0.05, 'mezz', 0.05], ['N', 8.3, 13, 4.2, 5.75, 0.05, 'mezz', 0.1], ['N', 13.45, 18.3, 4.2, 5.75, 0.05, 'mezz', 0.1], ['N', 4.3, 5.9, 0, 2.9, 0.05, 'steel'], ['N', 6, 7.1, 0, 2.9, 0.05, 'steel'], ['N', 0.5, 3.7, 0, 2.9, 0.05, 'steel'],
  ],
  pictures: {
    shut: [72, 76, shut], half: [72, 76, half], white: [72, 76, white], loggiaA: [88, 102, loggia(true)], loggiaB: [88, 102, loggia(false)], travel: [280, 49, travel], seaStar: [360, 59, seaStar], attica: [130, 165, attica], shoes: [340, 173, shoes], shelves: [320, 139, shelves], qms: [240, 183, qms], berry: [225, 176, berry], opap: [240, 70, opap], vent: [30, 36, roller('#8193a6', '#6a7c90')],
    superfast: [330, 58, superfast], hellenic: [390, 65, hellenic], steel: [90, 160, roller('#4a4d4e', '#34373a')], mezz: [160, 57, (g, w, h) => { ground(g, w, h, '#22292a'); glass(g, 3, 3, w / 2 - 5, h - 6, '#6f9089', '#33463f'), glass(g, w / 2 + 2, 3, w / 2 - 5, h - 6, '#7fa098', '#3a4e48'); }],
  },
  glows: [['W', 8.8, 1.3, 3.6, 2.6, 2.2, 1.4], ['W', 17.8, 1.4, 3, 2.6, 1.9, 1.1], ['W', 21.8, 1.4, 3, 1.5, 1.9, 2.8], ['W', 2.5, 1.3, 3, 1.9, 2.1, 2.3], ['N', 15.6, 1.3, 3, 2.1, 2, 1.8]],
};

// --- the tower of offices over the bakery ---
const CONCRETE = 0xb2b7aa, LEDGE = 0xa4a99c;
const strip = (s) => (g, w, h) => {
  const r = dice(s); ground(g, w, h, '#3c4240');
  for (let k = 0, x = 0; x < w - 4; k++) { const ww = 26 + 20 * (k % 2), pale = r(); glass(g, x + 2, h * 0.1, Math.min(ww, w - x) - 4, h * 0.8, pale < 0.4 ? '#cfdde2' : pale < 0.75 ? '#8fa9b5' : '#5e7480', pale < 0.4 ? '#8fa3ab' : '#3f515b'), (x += ww); }
  box(g, '#c4c8c4', 0, h * 0.06, w, 3), box(g, '#c4c8c4', 0, h * 0.9, w, 3);
};
/** The bakery's green name, written by hand. */
const grigoris = (g, w, h) => {
  ground(g, w, h, '#dcdfd8'); g.strokeStyle = '#c3c7bf', g.lineWidth = 1; for (let x = -h; x < w; x += 26) g.beginPath(), g.moveTo(x, h), g.lineTo(x + h, 0), g.stroke();
  g.save(), g.translate(w * 0.5, h * 0.54), g.transform(1, -0.05, -0.2, 1, 0, 0), says(g, 'Γρηγόρης', 0, 0, w * 0.42, 'brush', h * 0.78, '#3fc234'), (g.strokeStyle = '#3fc234'), (g.lineWidth = 3), g.strokeText('Γρηγόρης', 0, 0, w * 0.42), g.restore();
};
const bakery = (g, w, h) => {
  const r = dice(9), f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#f0d9a4'), f.addColorStop(0.5, '#a67b48'), f.addColorStop(1, '#4b3726'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  box(g, '#2a2622', 0, 0, w, h * 0.07); for (let x = 14; x < w; x += 46) (g.fillStyle = '#fff6d6'), g.beginPath(), g.arc(x, h * 0.13, 4, 0, 7), g.fill();
  box(g, '#3a2f27', w * 0.3, h * 0.2, w * 0.4, h * 0.2); for (const x of [0.32, 0.45, 0.58]) box(g, '#e8e2cd', w * x, h * 0.23, w * 0.1, h * 0.13);
  box(g, '#d8d4c6', w * 0.03, h * 0.28, w * 0.11, h * 0.68); for (let y = 0.34; y < 0.9; y += 0.13) for (let x = 0; x < 6; x++) box(g, ['#c33a2c', '#3f8a42', '#e2a92c'][Math.floor(3 * r())], w * (0.04 + 0.015 * x), h * y, 5, 11);
  for (const y of [0.56, 0.72, 0.88]) { box(g, '#e9e0c8', w * 0.2, h * y, w * 0.76, 3); for (let x = w * 0.22; x < w * 0.95; x += 15) (g.fillStyle = ['#d99a48', '#b86f2c', '#e6c27c', '#8a4d25'][Math.floor(4 * r())]), g.beginPath(), g.ellipse(x, h * y - 5, 7, 5, 0, 0, 7), g.fill(); }
  box(g, '#2d2f2e', w * 0.17, 0, 4, h), box(g, '#2d2f2e', w * 0.55, 0, 4, h), box(g, '#5cb858', w * 0.8, h * 0.5, w * 0.12, h * 0.2);
};
const capitol = (g, w, h) => { ground(g, w, h, '#1d2150'); g.strokeStyle = '#fff', g.lineWidth = h * 0.09, g.beginPath(), g.arc(h * 0.6, h * 0.5, h * 0.27, 0.6, 5.7), g.stroke(), says(g, 'CAPITOL', w * 0.61, h * 0.42, w * 0.62, 'round', h * 0.44, '#fff'), says(g, 'EXCHANGE', w * 0.66, h * 0.78, w * 0.4, 'plain', h * 0.2, '#e0b32c'); };
const wu = (g, w, h) => { ground(g, w, h, '#f0cd1b'), box(g, '#24262a', w * 0.14, h * 0.13, w * 0.72, h * 0.5), says(g, 'WU', w * 0.5, h * 0.39, w * 0.6, 'plain', h * 0.46, '#f0cd1b', 900), says(g, 'WESTERN UNION', w * 0.5, h * 0.81, w * 0.84, 'plain', h * 0.18, '#24262a', 900); };
const exchange = (g, w, h) => { ground(g, w, h, '#22305f'), box(g, '#f0cd1b', w * 0.1, 0, w * 0.34, h), box(g, '#1a1c22', w * 0.16, h * 0.2, w * 0.2, h * 0.35); for (let y = 0.23; y < 0.53; y += 0.045) box(g, '#67d3ff', w * 0.175, h * y, w * 0.17, 2.5); box(g, '#d9c98f', w * 0.5, h * 0.12, w * 0.46, h * 0.44), box(g, '#1c2a80', w * 0.5, h * 0.58, w * 0.46, h * 0.42), says(g, 'EXCHANGE', w * 0.73, h * 0.75, w * 0.4, 'plain', h * 0.08, '#f0cd1b'); };
const isles = (back, ink, names) => (g, w, h) => { ground(g, w, h, back); names.forEach((n, k) => says(g, n, w / 2, (h * (k + 0.7)) / (names.length + 0.3), w * 0.9, 'plain', (h / names.length) * 0.66, ink, 800)); };
const naus = (g, w, h) => { ground(g, w, h, '#e4bd2b'); ['ΗΡΑΚΛΕΙΟ - ΧΑΝΙΑ', 'ΠΑΡΟ - ΝΑΞΟ - ΘΗΡΑ', 'ΣΥΡΟ - ΤΗΝΟ - ΜΥΚΟΝΟ', 'ΚΩ - ΡΟΔΟ - ΠΑΤΜΟ', 'ΧΙΟ - ΜΥΤΙΛΗΝΗ', 'ΣΑΜΟ - ΙΚΑΡΙΑ'].forEach((n, k) => says(g, n, w / 2, h * (0.08 + k * 0.085), w * 0.86, 'plain', h * 0.07, '#27336b', 800)); g.fillStyle = '#27336b', g.beginPath(), g.ellipse(w / 2, h * 0.76, w * 0.4, h * 0.15, 0, 0, 7), g.fill(), says(g, 'ΝΑΥΣ', w * 0.5, h * 0.76, w * 0.6, 'didot', h * 0.2, '#e4bd2b'), says(g, 'ΕΙΣΙΤΗΡΙΑ', w * 0.5, h * 0.955, w * 0.6, 'plain', h * 0.07, '#a32a20', 800); };
const storeysUp = many(7, (k) => 6.2 + 3.5 * k), TW = 11.5, TS = 15.3;
const ledges = (f, a, z, step, out) => storeysUp.flatMap((y) => [
  [f, a, z, y + 0.05, y + 0.75, 0, out, LEDGE], [f, a, z, y + 0.75, y + 0.95, 0, out - 0.35, 0x4b504b], [f, a, z, y + 2.72, y + 2.95, 0, out + 0.1, CONCRETE],
  ...many(Math.round((z - a) / step) + 1, (k) => Math.min(z - 0.2, a + k * step)).map((u) => [f, u, u + 0.2, y - 0.55, y + 0.05, 0, out - 0.05, CONCRETE]),
]);
const tower = {
  name: 'pireas-limani-tower', at: AT, seed: 30814, style: 2, levels: 8, gf: 6.2, fh: 3.5, back: 0, first: 99, paint: CONCRETE,
  ring: [[38.7, 11.2, 0], [23.4, 11.2, 1], [23.4, -0.3, 0], [38.6, -0.3, 0]].map(([x, z], i) => [x, z, [1, 1, 0, 0][i]]),
  frames: { S: { wall: 0 }, W: { wall: 1 } },
  storeys: { 0: [[TS, 'blind']], 1: [[TW, 'blind']] },
  plain: [['W', 0, null, -0.8, 6.2, 0, 0x4a4e48], ['S', 0, null, -0.8, 6.2, 0, 0x4a4e48]],
  panes: [['W', 0.3, 2.9, 0, 3, 0.04, SHOP, OFFICE], ['W', 4.6, 10.6, 0, 3.2, 0.04, BIG, BAKERY, 3], ['S', 0.8, 3.5, 0, 3.2, 0.04, BIG, BAKERY], ['S', 8.2, 10.6, 0, 3, 0.04, SHOP, OFFICE], ['S', 11.4, 14.9, 0, 3, 0.04, BIG, OFFICE]],
  boxes: [
    ...ledges('W', 0, 10.1, 4, 0.9), ...ledges('S', 3.6, TS - 0.05, 3.9, 1.1),
    // the blind corner, in slabs
    ['W', 10.1, 11.5, 4.9, 31.2, 0, 1, CONCRETE], ['S', -0.02, 1, 4.9, 31.2, 0, 0.35, CONCRETE], ['S', 1.05, 3.6, 4.9, 31, 0, 0.12, CONCRETE], ...many(12, (k) => ['S', 1.05, 3.6, 6.8 + k * 2, 6.84 + k * 2, 0.12, 0.14, 0x8d9287]),
    ['W', 0, 10.1, 30.5, 31.2, -0.4, 0.9, LEDGE], ['S', 3.6, TS, 30.5, 31.2, -0.4, 1.1, LEDGE], ['W', 0, 0.25, 4.9, 31.2, 0, 0.92, CONCRETE], ['S', 15.05, TS, 4.9, 31.2, 0, 1.12, CONCRETE],
    ['W', 4.3, 11.5, 3.7, 4.8, 0, 1.7, 0xdcdfd8], ['S', -1.7, 3.6, 3.7, 4.8, 0, 1.5, 0xdcdfd8], ['W', 0, 2.8, 3.7, 4.7, 0, 1.1, 0x1d2150], ['W', 2.8, 4.28, 3.6, 5, 0, 1.2, 0xf0cd1b], ['S', 7.95, 15.2, 3.2, 4.1, 0, 1.6, 0x1d2a55],
    ['W', 4.2, 4.6, -0.8, 3.7, 0, 0.3, 0xa9ada3], ['W', 10.7, 11.5, -0.8, 3.7, 0, 0.25, 0xa9ada3], ['S', 0, 0.7, -0.8, 3.7, 0, 0.25, 0xa9ada3], ['S', 3.6, 4.1, -0.8, 6, 0, 0.3, 0xa9ada3], ['S', 10.7, 11.2, -0.8, 3.2, 0, 0.2, 0xa9ada3],
    ['W', 1.2, 2, 6.9, 7.5, 0.95, 1.3, 0xe4e3de], ['W', 7.4, 8.2, 17.3, 17.9, 0.95, 1.3, 0xe4e3de], ['W', 3.8, 4.6, 24.3, 24.9, 0.95, 1.3, 0xe4e3de], ['S', 9, 9.8, 10.3, 10.9, 1.1, 1.45, 0xe4e3de], ['S', 5, 5.8, 20.8, 21.4, 1.1, 1.45, 0xe4e3de],
  ],
  // the bakery's green cloths, over its canopy and under it
  cloths: [['W', 4.4, 10.7, 6.25, 1.55, 1.35, 0x1f5a48], ['S', 0.1, 3.6, 6.25, 1.4, 1.35, 0x1f5a48], ['W', 4.5, 11, 3.6, 2.4, 0.75, 0x1d5243], ['S', 0.2, 3.6, 3.6, 2.2, 0.75, 0x1d5243]],
  boards: [
    ...storeysUp.flatMap((y, k) => [['W', 0.25, 10.05, y + 0.95, y + 2.72, 0.05, k % 2 ? 'stripA' : 'stripB', 0.06], ['S', 3.65, 15, y + 0.95, y + 2.72, 0.05, k % 2 ? 'stripB' : 'stripA', 0.05]]),
    ['W', 4.3, 11.5, 3.72, 4.78, 1.73, 'grigoris', 0.8], ['W', 0.02, 2.78, 3.72, 4.68, 1.13, 'capitol', 0.6], ['W', 2.82, 4.26, 3.62, 4.98, 1.23, 'wu', 0.6], ['W', 0.3, 4.1, 0, 3, 0.07, 'exchange', 0.7], ['W', 4.62, 10.6, 0.05, 3.1, 0.07, 'bakery', 0.9], ['S', 0.8, 3.5, 0.05, 3.1, 0.07, 'bakery', 0.9],
    ['W', 2, 3.8, 9.75, 10.35, 0.93, 'scooter'],
    ['S', 3.7, 5.5, 3.3, 6, 1.55, 'islesA', 0.2], ['S', 5.5, 7.9, 2.6, 6.2, 1.58, 'naus', 0.2], ['S', 8, 15.15, 3.22, 4.08, 1.63, 'seaStar', 0.4], ['S', 7.3, 8.1, 0.2, 2.6, 0.1, 'islesB', 0.2], ['S', 4.3, 5.2, 0.2, 2.8, 0.1, 'islesA', 0.2], ['S', 5.4, 7.1, 0, 2.6, 0.06, 'exchange', 0.4], ['S', 10.72, 11.18, 0.4, 2.8, 0.23, 'islesB', 0.2],
  ],
  pictures: {
    stripA: [300, 53, strip(5)], stripB: [300, 53, strip(23)], grigoris: [560, 82, grigoris], capitol: [220, 77, capitol], wu: [110, 104, wu], exchange: [230, 181, exchange], bakery: [340, 174, bakery], scooter: plate(110, 38, '#d9c4b8', [['ΕΝΟΙΚΙΑΖΕΤΑΙ', 0.5, 'plain', 15, '#8a2c25']]), naus: [165, 248, naus], seaStar: [450, 55, seaStar],
    islesA: [100, 150, isles('#23326d', '#e4bd2b', ['ΣΥΡΟ', 'ΤΗΝΟ', 'ΜΥΚΟΝΟ', 'ΠΑΡΟ', 'ΝΑΞΟ', 'ΘΗΡΑ'])], islesB: [60, 180, isles('#2a3f97', '#fff', ['ΣΥΡΟ', 'ΤΗΝΟ', 'ΠΑΡΟ', 'ΘΗΡΑ', 'ΜΗΛΟ', 'ΧΑΝΙΑ', 'ΧΙΟ', 'ΡΟΔΟ'])],
  },
  glows: [['W', 7.6, 1.8, 4, 3.2, 2.5, 1.4], ['S', 2, 1.6, 3, 3.2, 2.5, 1.4], ['W', 1.6, 1.4, 2.6, 2.8, 2.6, 1.6], ['S', 13, 1.5, 3, 2, 2.2, 2.4]],
};

// --- the low houses north of it ---
const sail = (g, x, y, s) => (shape(g, '#e8c22f', [x, y - s], [x + s * 0.55, y + s * 0.15], [x, y + s * 0.15]), shape(g, '#fff', [x - s * 0.6, y + s * 0.3], [x + s * 0.75, y + s * 0.3], [x + s * 0.4, y + s * 0.75], [x - s * 0.25, y + s * 0.75]));
const argo = (g, w, h) => {
  ground(g, w, h, '#25357f'), box(g, '#151b48', 0, 0, w, h * 0.23), box(g, '#fff', w * 0.03, h * 0.03, h * 0.16, h * 0.17), star(g, '#151b48', w * 0.03 + h * 0.08, h * 0.12, h * 0.075), says(g, 'Blue Star Ferries', w * 0.58, h * 0.12, w * 0.74, 'plain', h * 0.13, '#fff', 800);
  sail(g, w * 0.19, h * 0.45, h * 0.15), box(g, '#fff', w * 0.38, h * 0.3, 3, h * 0.28), says(g, 'ARGO', w * 0.56, h * 0.36, w * 0.3, 'plain', h * 0.13, '#fff', 800), says(g, 'EXCHANGE', w * 0.68, h * 0.51, w * 0.56, 'plain', h * 0.13, '#fff', 800), box(g, '#6f7fc4', 0, h * 0.63, w, 2);
  for (const [x, c] of [[0.1, '#d98a8a'], [0.22, '#c84c3c'], [0.33, '#d98a8a']]) box(g, c, w * x, h * 0.74, w * 0.07, h * 0.17);
  says(g, 'VISA', w * 0.5, h * 0.72, w * 0.14, 'plain', h * 0.07, '#fff', 900); g.fillStyle = '#e2492f', g.beginPath(), g.arc(w * 0.48, h * 0.85, h * 0.06, 0, 7), g.fill(), (g.fillStyle = '#f0a32c'), g.beginPath(), g.arc(w * 0.535, h * 0.85, h * 0.06, 0, 7), g.fill(), says(g, 'MONEY TRANSFER', w * 0.79, h * 0.8, w * 0.32, 'plain', h * 0.055, '#fff');
};
const argoCloth = (g, w, h) => (ground(g, w, h, '#25357f'), sail(g, w * 0.19, h * 0.5, h * 0.3), box(g, '#fff', w * 0.35, h * 0.2, 3, h * 0.6), says(g, 'ARGO', w * 0.52, h * 0.33, w * 0.26, 'plain', h * 0.28, '#fff', 800), says(g, 'EXCHANGE', w * 0.66, h * 0.66, w * 0.52, 'plain', h * 0.28, '#fff', 800));
const gram = (g, w, h) => { ground(g, w, h, '#d5d2cb'); g.strokeStyle = '#d5321f', g.lineWidth = h * 0.16, g.beginPath(), g.arc(w * 0.3, h * 0.5, h * 0.24, 0.4, 5.6), g.stroke(), says(g, 'MoneyGram', w * 0.55, h * 0.52, w * 0.4, 'plain', h * 0.6, '#5a5753', 600); };
const counter = (g, w, h) => { ground(g, w, h, '#201f22'), box(g, '#e9c91f', 0, 0, w * 0.17, h), box(g, '#16212f', w * 0.05, h * 0.25, w * 0.08, h * 0.34); for (let y = 0.28; y < 0.57; y += 0.045) box(g, '#6fd0ff', w * 0.056, h * y, w * 0.068, 2); box(g, '#d8c48c', w * 0.24, h * 0.1, w * 0.52, h * 0.42), box(g, '#3a4653', w * 0.27, h * 0.14, w * 0.2, h * 0.24), box(g, '#1f3390', w * 0.22, h * 0.54, w * 0.56, h * 0.46), sail(g, w * 0.5, h * 0.75, h * 0.1), box(g, '#e9c91f', w * 0.82, 0, w * 0.18, h); };
const argoHouse = {
  name: 'pireas-limani-argo', at: AT, seed: 14950, style: 2, levels: 2, gf: 4, fh: 4.3, back: 0, first: 99, paint: 0xcfd0ca,
  ring: [[23.3, -7.2, 0], [36.1, -7.2, 2], [38.6, -7, 0], [38.6, -0.3, 0], [23.4, -0.3, 1]],
  frames: { W: { wall: 4 } }, storeys: { 4: [[6.9, 'blind']] },
  plain: [['W', 0, null, -0.8, 4, 0, 0x3a3f44]], panes: [['W', 0.4, 5.4, 0, 2.8, 0.04, BIG, OFFICE, 1]],
  boxes: [['W', 0.1, 5.7, 4, 7.95, 0, 0.3, 0x25357f], ['W', 5.8, 6.9, -0.8, 8.3, 0, 0.12, 0xb9bdb5], ['W', 0, 6.9, 8.15, 8.45, -0.3, 0.12, 0xb9bdb5]],
  boards: [['W', 0.12, 5.68, 4.05, 7.93, 0.33, 'argo', 0.3], ['W', 0.1, 5.7, 3.25, 4.02, 1.2, 'argoCloth', 0.2], ['W', 0.1, 5.7, 2.85, 3.25, 1.22, 'gram', 0.4], ['W', 0.4, 5.4, 0, 2.8, 0.07, 'counter', 0.8], ['W', 5.85, 6.85, 0.3, 2.9, 0.15, 'rates', 0.2]],
  floors: [['W', [[0.1, 0], [5.7, 0], [5.7, 1.2], [0.1, 1.2]], 4.03, true, 0x25357f], ['W', [[0.1, 0], [5.7, 0], [5.7, 1.2], [0.1, 1.2]], 2.86, false, 0x2b2c33]],
  pictures: { argo: [360, 250, argo], argoCloth: [400, 55, argoCloth], gram: [450, 32, gram], counter: [280, 157, counter], rates: [70, 180, (g, w, h) => { ground(g, w, h, '#28388a'), box(g, '#eceae4', 6, h * 0.42, w - 12, h * 0.5); ['USD', 'GBP', 'CHF', 'AUD', 'CAD'].forEach((c, k) => says(g, c, w / 2, h * (0.49 + k * 0.09), w * 0.7, 'plain', h * 0.06, '#28388a')); says(g, 'EXCHANGE', w / 2, h * 0.2, w * 0.86, 'plain', h * 0.08, '#fff', 800); }] },
  glows: [['W', 2.8, 1.3, 3, 2.7, 2.5, 1.6]],
};
const flame = (g, x, y, s) => { g.fillStyle = '#a3201e', g.beginPath(), g.moveTo(x, y - s), g.bezierCurveTo(x + s * 0.2, y - s * 0.3, x + s * 0.75, y - s * 0.1, x + s * 0.45, y + s * 0.6), g.quadraticCurveTo(x, y + s, x - s * 0.8, y + s * 0.75), g.quadraticCurveTo(x - s * 0.2, y + s * 0.6, x - s * 0.35, y + s * 0.2), g.quadraticCurveTo(x - s * 0.45, y - s * 0.3, x, y - s), g.fill(); };
const portoSign = (g, w, h) => { ground(g, w, h, '#ded8c8'), flame(g, w * 0.26, h * 0.5, h * 0.4), says(g, 'PORTO', w * 0.46, h * 0.5, w * 0.24, 'plain', h * 0.34, '#2b2826', 800), says(g, 'GRILL', w * 0.675, h * 0.5, w * 0.19, 'plain', h * 0.34, '#2b2826', 300), says(g, 'PIRAEUS', w * 0.72, h * 0.78, w * 0.1, 'plain', h * 0.12, '#a3201e'); };
const panels = (g, w, h) => { ground(g, w, h, '#4c5a61'); for (let i = 0; i < 9; i++) for (let j = 0; j < 4; j++) { const s = 0.5 + 0.5 * Math.sin(i * 1.7 + j * 2.3); glass(g, (i * w) / 9 + 2, (j * h) / 4 + 2, w / 9 - 4, h / 4 - 4, s > 0.5 ? '#c3d3da' : '#a5bcc7', s > 0.5 ? '#8ba6b3' : '#6f8d9b'); } };
const grillRoom = (g, w, h) => { const r = dice(41); ground(g, w, h, '#1c1815'); for (let k = 0; k < 14; k++) { const x = w * r(), y = h * (0.12 + 0.2 * r()), f = g.createRadialGradient(x, y, 1, x, y, 22); f.addColorStop(0, '#ffc870'), f.addColorStop(1, 'rgba(120,70,20,0)'), (g.fillStyle = f), g.fillRect(x - 22, y - 22, 44, 44); } for (const u of [0, 0.25, 0.5, 0.75]) box(g, '#cfc8b8', w * u, 0, w * 0.055, h); for (let x = 20; x < w; x += 58) box(g, '#3a2c20', x, h * 0.72, 34, 5), box(g, '#3a2c20', x + 15, h * 0.72, 4, h * 0.28); };
const grill = {
  name: 'pireas-limani-grill', at: AT, seed: 14949, style: 2, levels: 2, gf: 6.2, fh: 4.2, back: 0, first: 99, paint: 0xded8c8,
  ring: [[23.3, -15.6, 0], [37.1, -15.6, 2], [37.1, -13.1, 2], [36.1, -13.1, 2], [36.1, -7.2, 0], [23.3, -7.2, 1]],
  frames: { W: { wall: 5 } }, storeys: { 5: [[8.4, 'blind']] },
  plain: [['W', 0, null, -0.8, 6.2, 0, 0xded8c8]], panes: [['W', 0.3, 8.1, 0, 2.8, 0.04, BIG, CAFE, 4]],
  boxes: [
    ['W', 0.05, 8.35, 6.3, 10.45, 0, 0.45, 0x55636a], ['W', 0, 8.4, 5.95, 6.25, 0, 0.3, 0xe9e4d8], ['W', 0, 8.4, 10.4, 10.5, -0.3, 0.5, 0x6d777c],
    ...[0.9, 3.2, 5.5, 7.8].map((u) => ['W', u, u + 0.55, 3.2, 4.5, 0, 0.14, 0xefece4]),
    // the iron awning over the tables, along this house and the next
    ['W', -3.2, 8.4, 2.85, 3.1, 2.7, 2.8, 0x1f1f20], ...[-3.2, 0.6, 4.4, 8.25].map((u) => ['W', u, u + 0.12, 3, 3.12, 0, 2.7, 0x1f1f20]), ...[0.6, 4.4, 8.25].map((u) => ['W', u, u + 0.1, -0.2, 2.9, 2.7, 2.8, 0x1f1f20]),
    ...many(5, (k) => [0.6 + k * 1.6, 1.2 + (k % 2) * 0.5]).flatMap(([u, o]) => [['W', u, u + 0.7, 0.72, 0.77, o, o + 0.7, 0x4a3524], ['W', u + 0.32, u + 0.38, -0.1, 0.72, o + 0.32, o + 0.38, 0x232323]]),
  ],
  cloths: [['W', -3.1, 8.3, 3.55, 2.7, 0.42, 0xc9bda6]],
  boards: [['W', 0.1, 8.3, 4.55, 5.95, 0.05, 'portoSign', 0.5], ['W', 0.08, 8.32, 6.35, 10.38, 0.48, 'panels', 0.04], ['W', 0.3, 8.1, 0, 2.8, 0.07, 'grillRoom', 0.7], ...[1.5, 3.8, 6.1].map((u) => ['W', u, u + 1.65, 3.25, 4.4, 0.05, 'smallDark', 0.1]), ['W', -3, 8.2, 2.87, 3.08, 2.83, 'names', 0.2]],
  pictures: { portoSign: [500, 86, portoSign], panels: [300, 144, panels], grillRoom: [330, 118, grillRoom], smallDark: [80, 56, (g, w, h) => (ground(g, w, h, '#151515'), glass(g, 4, 4, w - 8, h - 8, '#3d4447', '#16191b'))], names: [640, 13, (g, w, h) => { ground(g, w, h, '#1f1f20'); for (let k = 0; k < 5; k++) says(g, ['PORTOGRILL', 'ΚΡΕΑΤΙΚΑ', 'ΣΑΛΑΤΕΣ', 'ΘΑΛΑΣΣΙΝΑ', 'ΠΙΤΣΕΣ'][k], w * (0.1 + 0.2 * k), h * 0.55, w * 0.16, 'plain', h * 0.8, '#e7e3da'); }] },
  glows: [['W', 2.2, 1.6, 3.6, 3, 2, 1], ['W', 6.4, 1.6, 3.6, 3, 2, 1]],
};
const boutiqueSign = (g, w, h) => (ground(g, w, h, '#ddd5a6'), says(g, 'Boutique', w * 0.26, h * 0.36, w * 0.36, 'didot', h * 0.32, '#a08f4e'), says(g, 'B', w * 0.5, h * 0.36, w * 0.1, 'didot', h * 0.44, '#8c7a38'), says(g, 'Vintage', w * 0.73, h * 0.36, w * 0.34, 'didot', h * 0.32, '#a08f4e'), says(g, 'Επώνυμα Ρούχα Ανδρικά-Γυναικεία', w * 0.5, h * 0.75, w * 0.86, 'slab', h * 0.17, '#a08f4e'));
const prices = (g, w, h) => { ground(g, w, h, '#e9e3bf'); g.strokeStyle = '#a08f4e', g.lineWidth = 3, g.strokeRect(3, 3, w - 6, h - 6), says(g, 'B', w / 2, h * 0.07, w, 'didot', h * 0.07, '#8c7a38'), says(g, 'Επώνυμα Ρούχα', w / 2, h * 0.16, w * 0.84, 'slab', h * 0.055, '#8c7a38'); [['Μπλουζάκια', '2.99€'], ['Πλεκτά', '4.99€'], ['Φούτερ', '4.99€'], ['Παντελόνια', '5.99€']].forEach(([a, b], k) => (says(g, a, w / 2, h * (0.27 + k * 0.18), w * 0.8, 'slab', h * 0.055, '#8c7a38'), says(g, b, w / 2, h * (0.35 + k * 0.18), w * 0.8, 'plain', h * 0.085, '#8c7a38', 800))); };
const chill = (g, w, h) => (ground(g, w, h, '#e9e6de'), says(g, 'PORTO', w * 0.56, h * 0.16, w * 0.3, 'plain', h * 0.13, '#2b2826'), says(g, 'Chill', w * 0.52, h * 0.52, w * 0.7, 'brush', h * 0.62, '#2b2826'), (g.strokeStyle = '#c23a2c'), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * 0.42, h * 0.86), g.quadraticCurveTo(w * 0.58, h * 0.72, w * 0.78, h * 0.88), g.stroke());
const WHITE = 0xe6e8ea;
const boutique = {
  name: 'pireas-limani-boutique', at: AT, seed: 30803, style: 2, levels: 1, gf: 6.2, fh: 3, back: 0, first: 99, paint: WHITE,
  ring: [[23.3, -24.6, 1], [37.7, -24.7, 0], [37.8, -15.6, 0], [23.3, -15.6, 1]],
  frames: { N: { wall: 0 }, W: { wall: 3 } }, storeys: { 0: [[14.4, 'blind']], 3: [[9, 'blind']] },
  plain: [['N', 0, null, -0.8, 6.2, 0, WHITE], ['W', 0, 5.8, -0.8, 6.2, 0, WHITE], ['W', 5.8, null, -0.8, 6.2, 0, 0x6f7369]],
  panes: [['W', 6.1, 8.7, 0, 2.7, 0.04, BIG, CAFE]],
  boxes: [
    // cornice and tiles along the eaves
    ['W', -0.3, 8.9, 5.75, 6, 0, 0.3, 0xd9d3c4], ['N', 0, 14.7, 5.75, 6, 0, 0.3, 0xd9d3c4], ['W', -0.4, 8.9, 6, 6.18, -0.6, 0.45, 0xb0694a], ['N', 0, 14.8, 6, 6.18, -0.6, 0.45, 0xb0694a], ...many(3, (k) => ['W', 0.6 + k, 8.6 - k * 0.8, 6.18 + k * 0.32, 6.5 + k * 0.32, -8 + k, -0.8 - k * 1.1, 0xa8603f]),
    ['W', 0, 5.8, 3.7, 3.82, 0, 0.1, 0xd4d7da], ['W', 1.6, 1.72, -0.3, 5.7, 0, 0.12, 0xdadde0], ['W', 5.65, 5.85, -0.8, 5.75, 0, 0.12, 0xd4d7da],
    ['W', 5.9, 8.95, 2.7, 3.5, 0, 0.2, 0x2a2a2b], ['W', 1.9, 2.4, 3.35, 3.55, 0.1, 0.5, 0x33363a], ['W', 4.6, 5.1, 3.35, 3.55, 0.1, 0.5, 0x33363a],
  ],
  boards: [['W', 0.5, 4.1, 4.4, 5.55, 0.05, 'boutiqueSign', 0.25], ['W', 2, 3.9, 2.75, 3.65, 0.05, 'boutiqueSign', 0.25], ['W', 1.75, 4, 0, 2.7, 0.05, 'steel'], ['W', 4.4, 5.6, 0.1, 2.7, 0.05, 'prices', 0.1], ['W', 0.2, 1.5, 0.1, 2.7, 0.05, 'prices', 0.1], ['N', 12.7, 13.9, 0.1, 2.7, 0.05, 'prices', 0.1], ['N', 9, 12, 0, 2.8, 0.05, 'steel'], ['N', 9, 12.4, 4.4, 5.5, 0.05, 'boutiqueSign', 0.2], ['N', 2, 5, 0, 2.8, 0.05, 'steel'], ['W', 5.95, 8.9, 3.75, 4.95, 0.12, 'chill', 0.4], ['W', 6.3, 8.4, 5.05, 5.65, 0.05, 'dark']],
  pictures: { boutiqueSign: [270, 87, boutiqueSign], prices: [105, 225, prices], chill: [230, 94, chill], dark: plate(80, 24, '#23292b', []), steel: [100, 120, roller('#a9b0b4', '#858d92')] },
  glows: [['W', 7.4, 1.4, 2.6, 2.6, 1.9, 1.1], ['W', 1.5, 1.2, 2.4, 1.6, 1.7, 1.8]],
};

// --- across the side street: the money changers under two storeys of flats ---
const SANDY = 0xf0e6c8;
const redPoster = (g, w, h) => { ground(g, w, h, '#cf4526'); shape(g, '#e9e1d6', [w * 0.18, h * 0.12], [w * 0.75, h * 0.2], [w * 0.7, h * 0.55], [w * 0.13, h * 0.46]), box(g, '#d5321f', w * 0.3, h * 0.24, w * 0.22, h * 0.12), says(g, 'MONEY TRANSFER', w * 0.5, h * 0.7, w * 0.8, 'plain', h * 0.12, '#fbeee6', 800), says(g, 'HERE', w * 0.6, h * 0.86, w * 0.5, 'plain', h * 0.17, '#fbeee6', 900); };
const ixchange = (g, w, h) => { ground(g, w, h, '#1b1a1b'), says(g, 'i', w * 0.27, h * 0.5, w * 0.1, 'soft', h * 0.7, '#fff'), says(g, 'X', w * 0.36, h * 0.52, w * 0.2, 'brush', h * 1.05, '#d5321f'), says(g, 'change', w * 0.62, h * 0.52, w * 0.42, 'soft', h * 0.7, '#fff'); };
const gramDark = (g, w, h) => { ground(g, w, h, '#1b1a1b'); (g.fillStyle = '#d5321f'), g.beginPath(), g.arc(w * 0.13, h * 0.5, h * 0.3, 0, 7), g.fill(), says(g, 'MoneyGram', w * 0.58, h * 0.42, w * 0.7, 'plain', h * 0.5, '#fff', 700), says(g, 'BUREAU DE CHANGE', w * 0.58, h * 0.82, w * 0.6, 'plain', h * 0.2, '#cfcac4'); };
const redShop = (g, w, h) => { ground(g, w, h, '#26211f'), box(g, '#cf4526', 0, 0, w * 0.2, h), box(g, '#cf4526', w * 0.74, 0, w * 0.26, h), glass(g, w * 0.23, h * 0.16, w * 0.23, h * 0.84, '#c79b66', '#3b2c22'), glass(g, w * 0.49, h * 0.16, w * 0.22, h * 0.84, '#a9835a', '#33271f'), box(g, '#3264c0', w * 0.22, 0, w * 0.5, h * 0.12), box(g, '#7ee04a', w * 0.27, h * 0.3, w * 0.1, h * 0.16), box(g, '#f2e6d8', w * 0.78, h * 0.35, w * 0.17, h * 0.22), box(g, '#f2e6d8', w * 0.04, h * 0.4, w * 0.12, h * 0.2); };
const paleWindow = (g, w, h) => { ground(g, w, h, '#efe9da'), slats(g, 5, 5, w - 10, h - 10, '#c3cad0', '#aab3ba', 5); };
const frenchDoor = (g, w, h) => { ground(g, w, h, '#efe9da'), glass(g, 5, 6, w / 2 - 7, h - 6, '#a9b4ba', '#4f5a60'), glass(g, w / 2 + 2, 6, w / 2 - 7, h - 6, '#a9b4ba', '#4f5a60'); };
const changers = {
  name: 'pireas-limani-changers', at: AT, seed: 12467, style: 2, levels: 4, gf: 6.9, fh: 3, back: 0, first: 99, paint: SANDY,
  ring: [[37.5, -39.7, 2], [37.6, -38.2, 2], [38.6, -38.2, 0], [38.7, -34.5, 1], [23, -34.5, 1], [23, -44.2, 0], [38.4, -44.2, 0]],
  frames: { S: { wall: 3 }, W: { wall: 4 } }, storeys: { 3: [[15.7, 'blind']], 4: [[9.7, 'blind']] },
  plain: [['S', 0, null, -0.8, 6.9, 0, 0x2a2828], ['W', 0, null, -0.8, 6.9, 0, 0x2a2828]],
  panes: [['W', 3.9, 9.2, 0, 2.9, 0.04, BIG, OFFICE, 2], ['S', 0.4, 6.8, 0, 2.9, 0.04, BIG, OFFICE, 2], ['S', 8.4, 14.8, 0, 2.9, 0.04, BIG, SMALL, 2]],
  boxes: [
    ['W', 2.9, 9.7, 7.1, 7.3, 0, 1, SANDY], ['S', -1, 3.9, 7.1, 7.3, 0, 1, SANDY], ['W', 2.9, 9.7, 10.55, 10.95, 0, 1, SANDY], ['S', -1, 3.9, 10.55, 10.95, 0, 1, SANDY], ['S', 8.6, 13.4, 7.1, 7.3, 0, 1, SANDY], ['S', 8.6, 13.4, 10.7, 10.9, 0, 1, SANDY],
    ['W', 0, 9.7, 15.7, 15.95, 0, 0.25, 0xd2c4a0], ['S', 0, 15.7, 15.7, 15.95, 0, 0.25, 0xd2c4a0], ['W', 0, 9.7, 6.1, 6.85, 0, 0.25, 0x1b1a1b], ['S', 0, 15.7, 6.1, 6.85, 0, 0.25, 0x1b1a1b], ['W', 3.5, 9.7, 3.05, 4.3, 0, 0.7, 0x1b1a1b], ['S', -0.7, 15.7, 3.05, 4.3, 0, 0.7, 0x1b1a1b], ['W', 0, 3.4, 3.05, 4.3, 0, 0.5, 0x2c2e2d],
    ...[0, 3.3, 9.3].map((u) => ['W', u, u + 0.4, -0.8, 6.1, 0, 0.12, 0xd8d3c6]), ...[0, 7.3, 15.3].map((u) => ['S', u, u + 0.4, -0.8, 6.1, 0, 0.12, 0xd8d3c6]),
  ],
  rails: [['W', 2.9, 10.7, 7.3, 0.85, 0.96, 'ornate', 0x2e2c29], ['S', -1, 3.9, 7.3, 0.85, 0.96, 'ornate', 0x2e2c29], ['W', 2.9, 10.7, 10.95, 0.85, 0.96, 'ornate', 0x2e2c29], ['S', -1, 3.9, 10.95, 0.85, 0.96, 'ornate', 0x2e2c29], ['S', 8.6, 13.4, 7.3, 0.85, 0.96, 'ornate', 0x2e2c29], ['S', 8.6, 13.4, 10.9, 0.85, 0.96, 'ornate', 0x2e2c29]],
  boards: [
    ['W', 0.7, 2.3, 8.2, 9.8, 0.05, 'white', 0], ['W', 0.6, 2.4, 11.9, 13.7, 0.05, 'pale'], ['W', 4.7, 6, 7.35, 9.8, 0.05, 'door'], ['W', 4.7, 6.1, 11, 13.6, 0.05, 'pale'], ['W', 7.6, 8.7, 7.35, 9.8, 0.05, 'door'],
    ['S', 1.5, 2.6, 7.35, 9.8, 0.05, 'door'], ['S', 1.5, 2.6, 11, 13.6, 0.05, 'pale'], ...[5.6, 14.2].flatMap((u) => [['S', u - 0.5, u + 0.5, 8.2, 9.8, 0.05, 'white'], ['S', u - 0.5, u + 0.5, 12, 13.6, 0.05, 'pale']]), ['S', 10.2, 11.5, 7.35, 9.8, 0.05, 'door'], ['S', 10.2, 11.5, 11, 13.6, 0.05, 'door'],
    ['W', 0.5, 3.2, 4.4, 6.05, 0.05, 'redPoster', 0.15], ['W', 3.8, 6.4, 4.4, 6.05, 0.05, 'redPoster', 0.15], ['W', 6.7, 9.2, 4.4, 6.05, 0.05, 'redPoster', 0.15], ...[0.5, 4, 7.8, 11.6].map((u) => ['S', u, u + 3.1, 4.4, 6.05, 0.05, 'redPoster', 0.15]),
    ['W', 0.4, 3.4, 6.15, 6.8, 0.28, 'ixchange', 0.2], ['W', 6, 9, 6.15, 6.8, 0.28, 'ixchange', 0.2], ['W', 3.9, 7.4, 3.1, 4.25, 0.73, 'ixchange', 0.6], ['W', 7.5, 10.3, 3.1, 4.25, 0.73, 'gramDark', 0.6], ['S', -0.6, 2.6, 3.1, 4.25, 0.73, 'gramDark', 0.6], ['S', 3.2, 6.6, 3.1, 4.25, 0.73, 'ixchange', 0.6], ['S', 7.4, 10.6, 3.1, 4.25, 0.73, 'gramDark', 0.6], ['S', 1, 4, 6.15, 6.8, 0.28, 'ixchange', 0.2], ['S', 7, 10, 6.15, 6.8, 0.28, 'ixchange', 0.2],
    ['W', 0.5, 3.2, 0, 2.95, 0.05, 'steel'], ['W', 0.15, 3.3, 3.3, 4, 0.53, 'dock', 0.2], ['W', 3.8, 9.2, 0, 2.95, 0.07, 'redShop', 0.6], ['S', 0.5, 7.2, 0, 2.95, 0.07, 'redShop', 0.6], ['S', 7.8, 15.2, 0, 2.95, 0.07, 'redShop', 0.5],
  ],
  pictures: { white: [72, 76, white], pale: [80, 90, paleWindow], door: [70, 130, frenchDoor], redPoster: [150, 92, redPoster], ixchange: [270, 59, ixchange], gramDark: [220, 76, gramDark], steel: [90, 97, roller('#3a3b3a', '#262726')], dock: [200, 45, (g, w, h) => { ground(g, w, h, '#2c2e2d'), box(g, '#b9c6c0', w * 0.06, h * 0.28, w * 0.84, h * 0.4); }], redShop: [320, 152, redShop] },
  glows: [['W', 6.5, 1.5, 3.4, 3, 1.9, 1.4], ['S', 3.8, 1.5, 3.4, 3, 1.9, 1.4], ['S', 11.6, 1.5, 3.4, 2.7, 1.9, 1.4]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '-15_39': { 30814: tower, 14950: argoHouse, 14949: grill, 30803: boutique, 12467: changers }, '-15_40': { 15989: agencies } };
