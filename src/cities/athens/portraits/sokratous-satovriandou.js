// Σωκράτους with Σατωβριάνδου near Ομόνοια. Measured on Mapillary 1234166071907284, 749265567584048, 1399483638392747, 839631172038246, 1162934052624430, 2024868795030225 (December 2025),
// 242785888478842, 196637646673294, 193421353675398, 6648445788519580, 786249129881184 (June 2023) and 615158823651072, 619022716289253 (August 2022).
// The positions of the photos are out by up to ten metres here: widths are taken from the houses of the map, and only the order and the shares from the photos.
// The map gives the office house in the north-east two storeys; the photos show a tall one with an arcade, and the pink shop's tower is taller than the map has it.
import { BIG, CAFE, DOOR, PHARMACY, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-681, -1078];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const upTo = (n) => Array.from({ length: n }, (_, k) => k);

/** Scribble that no one can read, in a place of the picture. */
const tag = (g, x, y, w, h, col, seed, thick = 5) => {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), (g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y + h * r());
  for (let k = 1; k <= 9; k++) g.quadraticCurveTo(x + (w * (k - 0.8 * r())) / 9, y + h * r(), x + (w * k) / 9, y + h * (k % 2 ? 0.1 + 0.2 * r() : 0.7 + 0.3 * r()));
  g.stroke();
};
const slats = (g, x, y, w, h, col, dark) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let q = y + 3; q < y + h; q += 7) g.fillRect(x, q, w, 2); };
const roller = (col, dark, ...tags) => (g, w, h) => { slats(g, 0, 0, w, h, col, dark); for (const [c, s, thick, y = 0.35, a = 0.5] of tags) tag(g, w * 0.08, h * y, w * 0.84, h * a, c, s, thick); };
const shutters = (g, w, h) => { ground(g, w, h, '#4a3029'), slats(g, 5, 5, w / 2 - 7, h - 10, '#7d5748', '#5e4036'), slats(g, w / 2 + 2, 5, w / 2 - 7, h - 10, '#84604f', '#5e4036'); };

/** A row of windows with the sky in them: from the street one sees no room behind this glass. */
const ribbon = (n, low, high, seed) => (g, w, h) => {
  const r = dice(seed), b = w / n; ground(g, w, h, '#8b9195');
  for (let k = 0; k < n; k++) { const f = g.createLinearGradient(0, 0, b * 0.3, h); f.addColorStop(0, high), f.addColorStop(1, low), (g.fillStyle = f), g.fillRect(k * b + 2, 3, b - 4, h - 6), (g.fillStyle = r() < 0.3 ? 'rgba(20,32,42,.4)' : 'rgba(235,242,245,.14)'), g.fillRect(k * b + 2, 3, b - 4, (h - 6) * (0.25 + 0.6 * r())); }
};

// North-east: offices of bare concrete over an arcade
const wash = (g, w, h) => {
  ground(g, w, h, '#4b4c4a'); const o = '#e2752a';
  (g.fillStyle = '#5d5f5e'), g.fillRect(0, 0, w * 0.72, h * 0.4), (g.fillStyle = o), g.fillRect(w * 0.72, 0, w * 0.28, h * 0.4), (g.fillStyle = '#e9ecec'), g.beginPath(), g.arc(w * 0.8, h * 0.27, w * 0.08, 0, 7), g.fill();
  says(g, 'clever', w * 0.36, h * 0.11, w * 0.6, 'plain', h * 0.12, '#cfe6ee'), says(g, 'WASH', w * 0.36, h * 0.23, w * 0.62, 'plain', h * 0.13, '#eef1f0', 800), says(g, 'SELF SERVICE LAUNDRY', w * 0.36, h * 0.33, w * 0.6, 'plain', h * 0.035, '#dfe4e4');
  (g.fillStyle = '#1d4f86'), g.fillRect(0, h * 0.42, w, h * 0.07), (g.fillStyle = '#58b3e6'), g.fillRect(w * 0.06, h * 0.44, w * 0.3, h * 0.03), g.fillRect(w * 0.6, h * 0.44, w * 0.3, h * 0.03);
  (g.fillStyle = o), g.fillRect(0, h * 0.51, w, h * 0.49), (g.fillStyle = '#26343f'), g.fillRect(w * 0.05, h * 0.54, w * 0.9, h * 0.33);
  for (let k = 0; k < 4; k++) (g.fillStyle = '#aab3b7'), g.beginPath(), g.arc(w * (0.15 + 0.15 * k), h * 0.7, w * 0.055, 0, 7), g.fill();
  for (const [x, y, a] of [[0.8, 0.62, 0.09], [0.72, 0.76, 0.08], [0.88, 0.77, 0.07]]) (g.fillStyle = '#1f6fb5'), g.beginPath(), g.arc(w * x, h * y, w * a, 0, 7), g.fill();
  says(g, '5', w * 0.72, h * 0.765, w * 0.1, 'plain', h * 0.06, '#ffffff');
};
const gate = (g, w, h) => {
  ground(g, w, h, '#2b2a27'), (g.fillStyle = '#6f6857'), g.fillRect(0, 0, w, h * 0.1), (g.strokeStyle = '#a9a28f'), (g.lineWidth = 3), g.beginPath();
  for (let x = 4; x < w; x += 15) g.moveTo(x, h * 0.1), g.lineTo(x, h); for (let y = h * 0.12; y < h; y += 26) g.moveTo(0, y), g.lineTo(w, y); g.stroke(), (g.fillStyle = '#b5ad98'), g.fillRect(w / 2 - 4, h * 0.1, 8, h * 0.9);
};
const upper = (g, w, h) => { ground(g, w, h, '#7a705a'); for (let k = 0; k < 4; k++) (g.fillStyle = k === 1 ? '#a2967b' : '#22262a'), g.fillRect((w * k) / 4 + 5, h * 0.12, w / 4 - 10, h * 0.76), (g.fillStyle = '#8d846e'), g.fillRect((w * (k + 0.5)) / 4 - 2, h * 0.12, 4, h * 0.76); };
const gold = (g, w, h) => {
  ground(g, w, h, '#26282c'), (g.fillStyle = '#1b2b52'), g.fillRect(0, h * 0.26, w, h * 0.13), says(g, 'ΕΝΕΧΥΡΟΔΑΝΕΙΣΤΗΡΙΟ', w / 2, h * 0.327, w * 0.94, 'plain', h * 0.075, '#c8cfdc');
  (g.fillStyle = '#39434a'), g.fillRect(8, 8, w * 0.46, h * 0.23), g.fillRect(w * 0.52, 8, w * 0.45, h * 0.23), g.fillRect(8, h * 0.42, w * 0.44, h * 0.2);
  (g.fillStyle = '#c9cbcb'), g.fillRect(8, h * 0.6, w * 0.44, h * 0.36), (g.fillStyle = '#7e3f35'), g.fillRect(w * 0.49, h * 0.4, w * 0.5, h * 0.6), (g.fillStyle = '#d3d4d2'), g.fillRect(w * 0.52, h * 0.52, w * 0.45, h * 0.36);
  says(g, 'ΑΓΟΡΑ', w * 0.24, h * 0.7, w * 0.36, 'plain', h * 0.095, '#26304c'), says(g, 'ΧΡΥΣΟΥ', w * 0.24, h * 0.82, w * 0.4, 'plain', h * 0.095, '#26304c');
  says(g, 'ΑΓΟΡΑ ΧΡΥΣΟΥ', w * 0.745, h * 0.59, w * 0.4, 'plain', h * 0.065, '#26304c'), says(g, 'ΕΚΤΙΜΗΣΕΙΣ', w * 0.745, h * 0.69, w * 0.3, 'plain', h * 0.055, '#26304c'), says(g, 'ΠΟΛΥΤΙΜΩΝ ΛΙΘΩΝ', w * 0.745, h * 0.79, w * 0.4, 'plain', h * 0.055, '#26304c');
};
const blue = (g, w, h) => {
  ground(g, w, h, '#17264f'); for (const x of [0.12, 0.4]) (g.fillStyle = '#2b4380'), g.fillRect(w * x, h * 0.2, w * 0.24, h * 0.25), (g.fillStyle = '#c79a5b'), g.beginPath(), g.moveTo(w * (x + 0.06), h * 0.31), g.lineTo(w * (x + 0.18), h * 0.31), g.lineTo(w * (x + 0.12), h * 0.43), g.fill(), (g.fillStyle = '#e6dcc9'), g.beginPath(), g.arc(w * (x + 0.12), h * 0.3, w * 0.06, 0, 7), g.fill();
  (g.fillStyle = '#c9ccd2'), g.fillRect(0, h * 0.49, w * 0.68, h * 0.06), slats(g, w * 0.7, h * 0.3, w * 0.3, h * 0.7, '#6b5a48', '#40362c'), tag(g, w * 0.03, h * 0.6, w * 0.64, h * 0.3, '#0c1220', 31, 14), tag(g, w * 0.03, h * 0.6, w * 0.64, h * 0.3, '#5fb4e0', 31, 8), tag(g, w * 0.72, h * 0.5, w * 0.26, h * 0.4, '#c9773a', 12, 7);
};
const posters = (g, w, h) => { ground(g, w, h, '#cfcac0'); for (let k = 0; k < 5; k++) (g.fillStyle = k % 2 ? '#a8332c' : '#e6e2da'), g.fillRect(w * 0.12, h * (0.1 + 0.15 * k), w * 0.76, h * 0.135), (g.fillStyle = k % 2 ? '#eadfd8' : '#8f2b26'), g.fillRect(w * 0.2, h * (0.13 + 0.15 * k), w * 0.6, 5), g.fillRect(w * 0.2, h * (0.17 + 0.15 * k), w * 0.5, 5); tag(g, w * 0.1, h * 0.86, w * 0.8, h * 0.12, '#25252a', 5, 3); };
const scrawl = (g, w, h) => { ground(g, w, h, '#bcb6aa'), tag(g, w * 0.08, h * 0.2, w * 0.84, h * 0.55, '#17171a', 23, 8), tag(g, w * 0.2, h * 0.82, w * 0.5, h * 0.12, '#37373c', 9, 3); };

const RAW = 0xd3cfc6, RAWER = 0xbfbab0;
const offices = {
  name: 'sokratous-satovriandou offices', at: AT, seed: 3238, levels: 7, gf: 5.6, fh: 3.2, back: 0, first: 9, paint: RAW, slab: [0.2, RAWER], worn: 0.25,
  ring: [[27.1, -11.4, 2], [26.5, -8.4, 2], [31.4, -7.6, 0], [29.9, 0.9, 1], [9.6, -2.6, 1], [10.2, -5.9, 1], [6.7, -6.5, 1], [8.1, -14.7, 0]],
  frames: { S: { wall: 3 }, C: { wall: 4 }, B: { wall: 5 }, W: { wall: 6 }, A: { wall: 3, from: [0, -4], to: [20.6, -4] }, east: { wall: 3, from: [20.6, -4], to: [20.6, 0] }, G: { wall: 6, from: [0, -3.52], to: [7.7, -3.52] }, north: { wall: 6, from: [0, 0], to: [0, -3.52] } },
  storeys: { 3: [[20.6, 'blind']], 4: [[3.35, 'blind']], 5: [[3.55, 'blind']], 6: [[8.32, 'blind']] },
  plain: [['A', 0, null, -0.8, 5.6, 0, 0x7b705b], ['east', 0, null, -0.8, 5.6, 0, 0x99917f], ['G', 0, null, -0.8, 5.6, 0, 0x4a4740], ['north', 0, null, -0.8, 5.6, 0, 0xa39c8d]],
  panes: [['A', 17.2, 20.2, 0.3, 2.9, 0.05, SHOP, SMALL, 2]],
  boxes: [
    ...[[0, 0.75], [7.9, 8.6], [15.7, 16.4]].map(([a, z]) => ['S', a, z, -0.8, 5.6, -0.95, 0, 0xc4beb2]), ...[[0, 0.6], [7.65, 8.32]].map(([a, z]) => ['W', a, z, -0.8, 5.6, -0.8, 0, 0xc4beb2]),
    ['S', 0, 20.6, 5.05, 5.6, -0.4, 0, RAW], ['W', 0, 8.32, 5.05, 5.6, -0.4, 0, RAW],
    ...upTo(6).flatMap((k) => { const y = 5.6 + 3.2 * k; return [['S', 0, 20.6, y + 0.95, y + 1.12, 0, 0.14, RAWER], ['S', 0, 20.6, y + 2.88, y + 3.05, 0, 0.2, RAWER], ['W', 0, 8.32, y + 0.95, y + 1.12, 0, 0.14, RAWER], ['W', 0, 8.32, y + 2.88, y + 3.05, 0, 0.2, RAWER]]; }),
    ...[[3.2, 1], [9.4, 2], [12.2, 2], [15, 3], [6.6, 3], [17.8, 1], [10.8, 4]].map(([u, k]) => ['S', u, u + 0.8, 5.6 + 3.2 * k + 0.3, 5.6 + 3.2 * k + 0.85, 0, 0.38, 0xd3d1ca]), ['A', 11.6, 12.4, 4.2, 4.8, 0, 0.4, 0xc9c6bd],
  ],
  floors: [['S', [[0, 0], [20.6, 0], [20.6, -4], [0, -4]], 5.58, false, 0x8a8376], ['W', [[0, 0], [8.32, 0], [8.32, -3.55], [0, -3.55]], 5.56, false, 0x8a8376]],
  boards: [
    ...upTo(6).flatMap((k) => { const y = 5.6 + 3.2 * k; return [['S', 0.8, 20.2, y + 1.15, y + 2.85, 0.04, 'sokratous_sky'], ['W', 0.5, 7.7, y + 1.15, y + 2.85, 0.04, 'sokratous_glass']]; }),
    ['A', 2.6, 6.2, 0, 5.3, 0.06, 'sokratous_wash', 0.35], ['A', 6.5, 8.6, 0, 3.1, 0.06, 'sokratous_gate'], ['A', 8.9, 11.9, 0, 3, 0.06, 'sokratous_cream'], ['A', 12, 12.9, 0, 2.6, 0.06, 'sokratous_white'], ['A', 13.1, 16.6, 0, 2.9, 0.06, 'sokratous_cream'], ['A', 6.5, 11.4, 3.4, 5.1, 0.06, 'sokratous_upper'], ['A', 12.6, 17.5, 3.75, 5.1, 0.06, 'sokratous_upper'],
    ['A', 13, 16.8, 3, 3.68, 0.14, 'sokratous_souvlaki', 0.25], ['A', 17.8, 19.8, 3.1, 3.8, 0.14, 'sokratous_neon', 0.9],
    ['G', 0.3, 4.9, 0, 5.2, 0.06, 'sokratous_gold', 0.12], ['G', 5, 7.65, 0, 4.2, 0.06, 'sokratous_blue'],
    ['S', 0.04, 0.71, 0.3, 2.9, 0.03, 'sokratous_posters'], ['W', 7.69, 8.28, 0.3, 2.9, 0.03, 'sokratous_posters'], ['S', 7.94, 8.56, 0.4, 2.2, 0.03, 'sokratous_scrawl'], ['S', 15.74, 16.36, 0.4, 2.2, 0.03, 'sokratous_scrawl'],
  ],
  pictures: {
    sokratous_sky: [480, 46, ribbon(14, '#7fa6c2', '#b3cfdf', 5)], sokratous_glass: [180, 42, ribbon(5, '#7fa6c2', '#b3cfdf', 9)], sokratous_wash: [220, 323, wash], sokratous_gate: [130, 188, gate], sokratous_cream: [210, 203, roller('#a8935f', '#82714a', ['#2a2a2c', 77, 16], ['#9da1a3', 77, 8])], sokratous_upper: [220, 66, upper], sokratous_gold: [250, 278, gold], sokratous_blue: [180, 284, blue], sokratous_posters: [70, 270, posters], sokratous_scrawl: [70, 200, scrawl],
    sokratous_white: [80, 230, (g, w, h) => { ground(g, w, h, '#cfccc2'); (g.fillStyle = '#4a4f50'); for (const y of [0.08, 0.36, 0.64]) for (let k = 0; k < 4; k++) g.fillRect(w * (0.14 + 0.19 * k), h * y, w * 0.13, h * 0.24); }],
    sokratous_souvlaki: plate(340, 62, '#dfe5e2', [['ΣΟΥΒΛΑΚΙΑ ΣΠΕΣΙΑΛ', 0.38, 'slab', 31, '#23404a'], ['ΑΠΟ ΤΟ 1951', 0.8, 'plain', 14, '#8c2f2a']]), sokratous_neon: plate(210, 74, '#170c0e', [['GOLD', 0.32, 'plain', 34, '#ff5a4c'], ['ΕΝΕΧΥΡΟ', 0.74, 'plain', 27, '#ff3b30']]),
  },
  glows: [['A', 4.4, 1.4, 3.2, 2.6, 2.4, 1.2], ['A', 18.8, 1.3, 2.4, 1.6, 2.6, 1]],
  street: [...[0.8, 3, 5.2, 7.4].map((u) => ['bollard', 'W', u, 2.2]), ...[3.4, 6].map((u) => ['bollard', 'S', u, 1.5])],
};

// South-east: the pharmacy under the round balconies
const GREEN = '#5fc23c', INK = '#23282a';
const cross = (text) => (g, w, h) => { ground(g, w, h, '#0d1f17'); for (const [c, a] of [['#19c96a', 0.3], ['#0b3a22', 0.21], ['#39f08c', 0.13]]) (g.fillStyle = c), g.fillRect(w / 2 - w * a * 0.55, h * 0.4 - w * a * 1.45, w * a * 1.1, w * a * 2.9), g.fillRect(w / 2 - w * a * 1.45, h * 0.4 - w * a * 0.55, w * a * 2.9, w * a * 1.1); says(g, text, w / 2, h * 0.9, w * 0.94, 'plain', h * 0.12, '#5cffa6'); };
const suites = (g, w, h) => { ground(g, w, h, '#e3bd22'), (g.strokeStyle = '#2b2614'), (g.lineWidth = 3), g.strokeRect(4, 4, w - 8, h - 8), says(g, 'A', w / 2, h * 0.3, w * 0.3, 'slab', h * 0.32, '#2b2614'), g.fillRect(w * 0.18, h * 0.3, w * 0.2, 4), g.fillRect(w * 0.62, h * 0.3, w * 0.2, 4), says(g, 'AMBROSIA', w / 2, h * 0.62, w * 0.84, 'slab', h * 0.2, '#2b2614'), says(g, 'Suites & Aparts', w / 2, h * 0.82, w * 0.7, 'plain', h * 0.12, '#2b2614'); };
const service = (g, w, h) => { ground(g, w, h, '#15181a'), (g.fillStyle = '#d8dcdc'), g.fillRect(w * 0.04, h * 0.14, w * 0.09, h * 0.7), (g.fillStyle = '#c9a63a'), g.fillRect(w * 0.055, h * 0.2, w * 0.06, h * 0.56), (g.fillStyle = '#5f7f8c'), g.beginPath(), g.arc(w * 0.27, h * 0.52, h * 0.32, 0, 7), g.fill(), says(g, 'SERVICE', w * 0.68, h * 0.42, w * 0.54, 'plain', h * 0.38, '#b9d66a'), (g.fillStyle = '#8d9496'), g.fillRect(w * 0.46, h * 0.72, w * 0.44, h * 0.07); };
const optics = (g, w, h) => { slats(g, 0, 0, w, h, '#b9b6b0', '#8f8c86'), tag(g, w * 0.3, h * 0.2, w * 0.66, h * 0.55, '#8f1f33', 41, 31), tag(g, w * 0.3, h * 0.2, w * 0.66, h * 0.55, '#d8435a', 41, 20), tag(g, w * 0.04, h * 0.25, w * 0.3, h * 0.5, '#2f9a78', 8, 16), tag(g, w * 0.1, h * 0.72, w * 0.8, h * 0.2, '#f0ecea', 19, 6); };
const lowered = (g, w, h) => { slats(g, 0, 0, w, h * 0.74, '#75706b', '#5b5753'), (g.fillStyle = '#7a5f9c'), g.fillRect(0, h * 0.74, w, h * 0.26), (g.fillStyle = '#d9d3e2'), g.fillRect(w * 0.08, h * 0.79, w * 0.5, h * 0.15), tag(g, w * 0.3, h * 0.36, w * 0.4, h * 0.16, '#a9a5a0', 6, 3); };

const PEACH = 0xe6d6c2, ROSE = 0xdfc6b2, DARK = 0x262b2c;
const pharmacy = {
  name: 'sokratous-satovriandou pharmacy', at: AT, seed: 3237, levels: 7, gf: 3.9, fh: 3.1, back: 1, first: 1, paint: PEACH, slab: [0.24, ROSE], worn: 0.12, flats: { rail: 'wall', iron: 0xe0c9b5, cloth: false },
  ring: [[7.33, 5.75, 1], [28.4, 10, 1], [25.3, 25.4, 2], [0.9, 20.5, 1], [3.43, 8.33, 1]],
  frames: { N: { wall: 0 }, R: { wall: 1 }, W: { wall: 3 }, K: { wall: 4 }, flagN: { wall: 3, from: [6.6, 0.2], to: [6.6, 1.5] }, flagS: { wall: 3, from: [6.7, 1.5], to: [6.7, 0.2] }, crossN: { wall: 3, from: [0.1, 0.15], to: [0.1, 1.45] }, crossS: { wall: 3, from: [0.22, 1.45], to: [0.22, 0.15] }, crossE: { wall: 0, from: [20.9, 1.45], to: [20.9, 0.15] }, signE: { wall: 0, from: [0.7, 0.1], to: [0.7, 1.2] } },
  storeys: { 0: [[12, 'flats', { tint: 0xd3bf94, rail: 'bars', iron: 0x6d5142, cloth: false }], [21.49, 'flats']], 1: [[15.7, 'blind', { tint: 0x8d877c, worn: 0.9 }]], 3: [[4.2, 'blind'], [11.7, 'flats'], [12.43, 'blind']], 4: [[4.68, 'blind']] },
  plain: [['N', 0, 12, -0.8, 3.9, 0, 0x6d675c], ['N', 12, null, -0.8, 3.9, 0, DARK], ['R', 0, null, -0.8, 3.9, 0, 0x8d877c, 0.9], ['W', 0, 9.1, -0.8, 3.9, 0, DARK], ['W', 9.1, null, -0.8, 3.9, 0, 0x2b2a2b], ['K', 0, null, -0.8, 3.9, 0, DARK]],
  panes: [
    ['K', 0.6, 4.1, 0.1, 2.4, 0.05, BIG, PHARMACY, 3], ['W', 4.1, 6.6, 0.5, 2.4, 0.05, BIG, PHARMACY], ['W', 7.3, 8.8, 0, 2.5, 0.05, DOOR], ['N', 15.4, 20.9, 0.4, 2.4, 0.05, BIG, PHARMACY, 3],
    ['N', 0.8, 4.6, 0.2, 2.5, 0.05, SHOP, SMALL, 2], ['N', 5.2, 6.6, 0, 2.5, 0.05, DOOR], ['N', 7.2, 11.4, 0.3, 2.6, 0.05, SHOP, SMALL, 2], ['N', 12.6, 14.8, 0.2, 2.5, 0.05, SHOP, SMALL],
    ...upTo(5).flatMap((k) => [['K', 0.7, 4, 3.9 + 3.1 * k, 6.98 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1]]),
  ],
  boxes: [
    ['W', 0, 4.25, 3.5, 4.75, 0, 0.95, ROSE], ['W', 4.25, 12.43, 3.5, 3.85, 0, 0.95, ROSE], ['N', 12, 21.49, 3.5, 3.85, 0, 0.95, ROSE], ['W', 0, 0.5, -0.8, 3.4, 0, 0.12, 0x1c2021], ['K', 4.25, 4.66, -0.8, 3.4, 0, 0.1, 0x1c2021], ['W', 9, 9.2, -0.8, 3.4, 0, 0.15, 0x8f8a82],
    ['flagN', 0, 1.3, 4.9, 6.9, -0.09, 0, 0x4a4120], ['crossN', 0, 1.3, 2.3, 3.45, -0.11, 0, 0x14241c], ['W', 7.1, 9, 2.6, 3.45, 0, 0.7, 0xe3bd22], ['N', 0.6, 5, 2.7, 3.7, 0, 0.9, 0x15181a],
  ],
  rounds: [['K', 2.34, -1, 3.28, 3.5, 4.75, ROSE, -88, 88], ...upTo(5).map((k) => ['K', 2.34, -1, 2.33, 6.76 + 3.1 * k, 7.95 + 3.1 * k, ROSE, -64, 64])],
  boards: [
    ...upTo(5).map((k) => ['W', 0.7, 3.5, 4.8 + 3.1 * k, 6.6 + 3.1 * k, 0.05, 'sokratous_bay']),
    ['W', 0, 6.95, 2.55, 3.4, 0.14, 'sokratous_greek', 0.45], ['K', 0.05, 4.6, 2.55, 3.4, 0.12, 'sokratous_latin', 0.45], ['N', 15, 21.4, 2.55, 3.4, 0.08, 'sokratous_greek', 0.45],
    ['W', 0.75, 3.7, 0, 2.5, 0.06, 'sokratous_lowered'], ['W', 9.3, 12.3, 0, 2.5, 0.06, 'sokratous_optics'], ['W', 9.2, 12.4, 2.6, 3.45, 0.16, 'sokratous_glasses', 0.15], ['W', 7.12, 8.98, 2.62, 3.43, 0.73, 'sokratous_suites', 0.5],
    ['flagN', 0.03, 1.27, 4.93, 6.87, 0.03, 'sokratous_suites', 0.5], ['flagS', 0.03, 1.27, 4.93, 6.87, 0.03, 'sokratous_suites', 0.5], ['crossN', 0.03, 1.27, 2.32, 3.43, 0.03, 'sokratous_vet', 0.95], ['crossS', 0.03, 1.27, 2.32, 3.43, 0.03, 'sokratous_vet', 0.95],
    ['N', 0.65, 4.95, 2.72, 3.68, 0.93, 'sokratous_service', 0.4],
  ],
  pictures: {
    sokratous_bay: [160, 103, (g, w, h) => { ground(g, w, h, '#e9e6de'); for (let k = 0; k < 4; k++) (g.fillStyle = k % 2 ? '#59666c' : '#8d989a'), g.fillRect(5 + (k * (w - 5)) / 4, 6, (w - 5) / 4 - 5, h - 12); }], sokratous_greek: plate(440, 54, INK, [['ΦΑΡΜΑΚΕΙΟ', 0.52, 'plain', 35, GREEN]]), sokratous_latin: plate(340, 63, INK, [['PHARMACY', 0.52, 'plain', 39, GREEN]]), sokratous_lowered: [200, 171, lowered], sokratous_optics: [210, 175, optics], sokratous_glasses: plate(320, 84, '#1d1b1c', [['ΟΠΤΙΚΑ', 0.52, 'slab', 50, '#c3bfba']]),
    sokratous_suites: [150, 118, suites], sokratous_vet: [140, 124, cross('ΚΤΗΝΙΑΤΡΙΚΑ')], sokratous_service: [340, 76, service],
  },
  glows: [['K', 2.4, 1.2, 3.4, 2.4, 2.2, 1.5], ['W', 5.4, 1.2, 2.6, 1.8, 2.1, 1.1], ['N', 18, 1.2, 4, 2, 2.1, 1.1]],
  street: [['planter', 'W', 6.9, 0.7], ...[1.4, 3.9, 9.8].map((u) => ['bollard', 'W', u, 2.4])],
};

// South-west: the tower of glass and tin over the pink shop
const PINK = '#cf2f68';
const lines = (a, b) => (g, w, h) => { ground(g, w, h, '#e9dfe2'), says(g, a, w / 2, h * 0.29, w * 0.95, 'slab', h * 0.32, '#b5224f'), says(g, b, w / 2, h * 0.73, w * 0.95, 'slab', h * 0.32, '#b5224f'); };
const upright = (text) => (g, w, h) => { ground(g, w, h, '#e8e2e3'); g.save(), g.translate(w / 2, h / 2), g.rotate(-Math.PI / 2), says(g, text, 0, 2, h * 0.92, 'plain', w * 0.62, '#4b2333'), g.restore(); };
const offers = (g, w, h) => {
  ground(g, w, h, PINK); (g.fillStyle = '#2a2b30'), g.fillRect(0, 0, w, h * 0.42); const r = dice(15);
  for (let k = 0; k < 46; k++) (g.fillStyle = ['#c9a7b2', '#e4dcd6', '#8f4860', '#7b8a94'][k % 4]), g.fillRect(w * r(), h * (0.12 + 0.1 * (k % 3)), 9, 13); (g.fillStyle = '#fff3e0'); for (let k = 0; k < 9; k++) g.fillRect(w * (0.05 + 0.11 * k), h * 0.04, 12, 4);
  for (let k = 0; k <= 4; k++) (g.fillStyle = '#a81f4f'), g.fillRect((w * k) / 4 - 4, 0, 8, h);
  for (const [x, y, t] of [[0.05, 0.56, '-50%'], [0.13, 0.7, '-40%'], [0.2, 0.55, '-55%'], [0.06, 0.86, '1+1'], [0.2, 0.86, '-50%'], [0.8, 0.58, '-40%'], [0.92, 0.66, '-55%'], [0.82, 0.84, '1+1']]) (g.fillStyle = '#efd9df'), g.beginPath(), g.arc(w * x, h * y, h * 0.085, 0, 7), g.fill(), says(g, t, w * x, h * y, h * 0.14, 'plain', h * 0.06, '#b5224f');
  says(g, 'τιμή', w * 0.36, h * 0.53, w * 0.16, 'round', h * 0.12, '#ffffff'), (g.fillStyle = '#f3ecec'), g.fillRect(w * 0.4, h * 0.58, w * 0.2, h * 0.12), says(g, 'χάρμα', w * 0.5, h * 0.64, w * 0.18, 'round', h * 0.11, '#3a2a30'), says(g, 'ΚΑΘΕ ΗΜΕΡΑ', w * 0.5, h * 0.79, w * 0.22, 'plain', h * 0.075, '#ffffff'), says(g, 'ΟΛΟ ΤΟΝ ΧΡΟΝΟ!', w * 0.5, h * 0.9, w * 0.23, 'plain', h * 0.075, '#ffffff');
};

const TIN = 0xb7bdc1, ROSY = 0xcf2f68;
const tower = {
  name: 'sokratous-satovriandou tower', at: AT, seed: 9910, levels: 11, gf: 4.7, fh: 3.05, back: 0, first: 12, paint: TIN, slab: [0.2, 0xa9b0b5],
  ring: [[-22.6, 0.7, 1], [-7.7, 3.5, 1], [-10.8, 19.4, 1], [-22.3, 17.2, 2], [-21.8, 14.8, 2], [-25.2, 14.1, 0]],
  frames: { N: { wall: 0 }, E: { wall: 1 }, S: { wall: 2 }, A: { wall: 0, from: [0, -3.2], to: [15.16, -3.2] }, end: { wall: 0, from: [15.16, -3.2], to: [15.16, 0] } },
  storeys: { 0: [[15.16, 'blind']], 1: [[16.2, 'blind']], 2: [[11.7, 'blind']] },
  plain: [['E', 0, 13, -0.8, 4.7, 0, ROSY], ['S', 0, null, -0.8, 4.7, 0, 0x8f8a85], ['A', 0, 9.6, -0.8, 4.7, 0, ROSY], ['A', 9.6, null, -0.8, 4.7, 0, 0x55504b], ['end', 0, null, -0.8, 4.7, 0, 0x8f8a85]],
  panes: [['E', 0.9, 5, 0.1, 2.9, 0.05, BIG, CAFE, 3], ['E', 5.4, 9.4, 0.1, 2.9, 0.05, BIG, CAFE, 3]],
  boxes: [
    ['E', 0, 9.9, 3.05, 4.65, 0, 0.25, 0xe9dfe2], ['E', 9.9, 11, -0.8, 4.6, 0, 0.35, ROSY], ['E', 12, 12.98, -0.8, 4.6, 0, 0.12, ROSY], ['E', 0, 0.7, -0.8, 3.05, 0, 0.2, ROSY], ['A', 0.02, 1, -0.8, 4.6, 0, 0.3, ROSY], ['A', 1, 9.6, 3.1, 4.65, 0, 0.25, 0xe9dfe2], ['A', 1.4, 9.4, -0.2, 0.4, 0.9, 1.5, 0xc9c4bb], ['E', 11, 12, 3, 3.7, 0, 0.7, 0x8f1c3c],
    ...upTo(11).flatMap((k) => { const y = 4.7 + 3.05 * k; return [['N', 0, 15.16, y - 0.05, y + 0.04, 0, 0.06, 0x98a0a5], ['E', 0, 16.2, y - 0.05, y + 0.04, 0, 0.06, 0x98a0a5]]; }),
  ],
  floors: [['N', [[0, 0], [15.16, 0], [15.16, -3.25], [0, -3.25]], 4.67, false, 0xa9a29d]],
  cloths: [['E', 0.8, 9.6, 3.1, 0.9, 0.35, ROSY]],
  boards: [
    ...upTo(10).flatMap((k) => { const y = 4.7 + 3.05 * k; return [['N', 0.15, 15, y + 1.25, y + 2.7, 0.04, 'sokratous_sky'], ['E', 0.15, 16.05, y + 1.25, y + 2.7, 0.04, 'sokratous_sky'], ['S', 0.3, 11.5, y + 1.25, y + 2.7, 0.04, 'sokratous_sky']]; }),
    ['E', 0.1, 7.4, 3.2, 4.55, 0.28, 'sokratous_cosmetics', 0.3], ['E', 7.5, 9.8, 3.2, 4.55, 0.28, 'sokratous_charm', 0.4], ['E', 10.15, 10.75, 0.7, 3.9, 0.38, 'sokratous_nails', 0.1], ['E', 12.2, 12.8, 0.7, 3.9, 0.15, 'sokratous_beauty', 0.1],
    ['A', 0.2, 0.82, 0.7, 3.9, 0.33, 'sokratous_beauty', 0.1], ['A', 1.1, 9.5, 3.2, 4.55, 0.28, 'sokratous_gear', 0.3], ['A', 1.05, 9.55, 0.1, 3.05, 0.06, 'sokratous_offers', 0.3], ['A', 10, 14.8, 0, 3.4, 0.06, 'sokratous_grey'],
  ],
  pictures: {
    sokratous_sky: [480, 46, ribbon(14, '#7fa6c2', '#b3cfdf', 5)], sokratous_cosmetics: [480, 89, lines('ΚΑΛΛΥΝΤΙΚΑ - ΕΙΔΗ ΚΟΜΜΩΤΙΚΗΣ', 'ΕΞΟΠΛΙΣΜΟΣ & ΕΙΔΗ ΚΟΜΜΩΤΗΡΙΟΥ')], sokratous_gear: [430, 70, lines('ΕΞΟΠΛΙΣΜΟΣ &', 'ΕΙΔΗ ΚΟΜΜΩΤΗΡΙΟΥ')], sokratous_charm: plate(230, 135, PINK, [['χάρμα', 0.5, 'round', 54, '#ffffff']]), sokratous_nails: [48, 256, upright('ΜΑΝΙΚΙΟΥΡ - ΠΕΝΤΙΚΙΟΥΡ')], sokratous_beauty: [48, 256, upright('ΚΑΛΛΥΝΤΙΚΑ')],
    sokratous_offers: [440, 152, offers], sokratous_grey: [200, 141, roller('#6f6a66', '#524e4a', ['#cfcac6', 52, 9], ['#2a282b', 14, 5, 0.6, 0.35])],
  },
  glows: [['E', 5, 1.3, 4.5, 2.6, 2.2, 1.6], ['A', 5.2, 1.3, 4.5, 2.4, 2.2, 1.6]],
  street: [['mulberry', 'N', 7.4, 2.2, 0.9], ['bush', 'E', 5.4, 2.5, 1.5], ['bush', 'E', 1.2, 2.5, 1.2]],
};

// North-west: black shops under a scaffold with blue sheets
const bags = (g, w, h) => {
  ground(g, w, h, '#15161a'); const r = dice(71), m = w / 2;
  for (const x of [0, m]) { for (let y = 0; y < 7; y++) { (g.fillStyle = '#5b6470'), g.fillRect(x + 20, h * (0.24 + 0.085 * y), m - 32, 3); for (let k = 0; k < 9; k++) (g.fillStyle = ['#d8d6d2', '#8a5a3c', '#2f3c56', '#b9b4aa', '#70222a'][Math.floor(5 * r())]), g.fillRect(x + 24 + ((m - 44) * k) / 9, h * (0.2 + 0.085 * y), 17, 10); } for (let k = 0; k < 5; k++) (g.fillStyle = '#2b2d33'), g.beginPath(), g.arc(x + 40 + k * 38, h * 0.1, 15, 0, 7), g.fill(); }
  for (const x of [0, m]) (g.fillStyle = '#a3262a'), g.fillRect(x, 0, 11, h), g.fillRect(x + m - 12, 0, 12, h), (g.fillStyle = '#3f9cc4'), g.fillRect(x + 11, 0, 11, h), (g.fillStyle = '#254a4e'), g.fillRect(x + 22, h * 0.87, m - 34, h * 0.1);
};
const goods = (g, w, h) => { ground(g, w, h, '#ddd9d2'); const c = ['#b3272d', '#2c2d33', '#3e6ea0', '#a02a38', '#d08a2f', '#7b1f2a', '#3a3b42', '#c2343a']; for (let k = 0; k < 14; k++) (g.fillStyle = c[k % 8]), g.fillRect(w * (0.03 + 0.068 * k), h * (0.3 + 0.08 * (k % 3)), w * 0.05, h * (0.6 - 0.08 * (k % 3))), (g.strokeStyle = '#33343a'), (g.lineWidth = 2), g.strokeRect(w * (0.045 + 0.068 * k), h * 0.18, w * 0.02, h * 0.14); };
const german = (g, w, h) => { ground(g, w, h, '#d9dcdb'), (g.strokeStyle = '#3b4144'), (g.lineWidth = h * 0.09), g.beginPath(), g.arc(h * 0.55, h / 2, h * 0.32, 0.2, 5.6), g.stroke(), g.beginPath(), g.arc(h * 0.55, h / 2, h * 0.14, 0, 5), g.stroke(), says(g, 'ΓΕΡΜΑΝΟΣ', w * 0.63, h * 0.52, w * 0.62, 'plain', h * 0.42, '#3b4144'); };
const sheet = (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#3f413e'), f.addColorStop(0.45, '#2a4562'), f.addColorStop(1, '#1f4a7c'), (g.fillStyle = f), g.fillRect(0, 0, w, h); const r = dice(90); for (let k = 0; k < 46; k++) (g.strokeStyle = k % 3 ? 'rgba(190,210,225,.1)' : 'rgba(20,25,32,.35)'), (g.lineWidth = 1 + 3 * r()), g.beginPath(), g.moveTo(w * r(), 0), g.lineTo(w * r(), h), g.stroke(); (g.strokeStyle = 'rgba(40,44,48,.6)'), (g.lineWidth = 4), g.beginPath(); for (let k = 0; k <= 8; k++) g.moveTo((w * k) / 8, 0), g.lineTo((w * k) / 8, h); g.stroke(); };

const BUTTER = 0xe6dcbc, SOOT = 0x34373a, WOOD = 0x5c5146;
// The sheets hang more than a metre out, so one of the two sides has to go on round the corner.
const scaffold = (f, long, slab = 0, plank = 0) => [
  [f, slab, long, 3.95, 4.3, 0, 1.15, 0x3a3f45], [f, plank, long, 7.1, 7.18, 0, 1.75, WOOD], [f, plank, long, 7.5, 7.6, 1.6, 1.68, WOOD], [f, plank, long, 7.85, 7.95, 1.72, 1.8, WOOD],
  ...upTo(Math.floor(long / 1.4) + 1).map((k) => [f, Math.min(long - 0.1, 0.05 + 1.4 * k), Math.min(long, 0.15 + 1.4 * k), 6.9, 8.25 + 0.15 * (k % 3), 1.45, 1.57, 0x4b433b]),
];
const sheets = {
  name: 'sokratous-satovriandou sheets', at: AT, seed: 9030, levels: 7, gf: 4.1, fh: 3.1, back: 0, first: 2, paint: BUTTER, slab: [0.2, 0xc6b688], worn: 0.3, flats: { rail: 'bars', iron: 0x5a4a3c, cloth: false },
  ring: [[-17.9, -16.3, 2], [-16.5, -16.1, 2], [-16, -18.4, 2], [-14.3, -18.1, 2], [-13.6, -21.5, 0], [-2.6, -19.4, 1], [-5.2, -6.5, 1], [-19.3, -9.1, 0]],
  frames: { E: { wall: 5 }, S: { wall: 6 } },
  storeys: { 5: [[13.16, 'blind']], 6: [[5.4, 'flats'], [14.34, 'blind']] },
  plain: [['E', 0, 12.3, -0.8, 4.1, 0, SOOT], ['E', 12.3, null, -0.8, 4.1, 0, 0x8b867c, 0.8], ['S', 0, null, -0.8, 4.1, 0, SOOT]],
  panes: [['S', 9.3, 11.8, 4.1, 7.18, 0.04, WINDOW, 0, 1, 1]],
  boxes: [...scaffold('E', 13.16, -1.15, -1.75), ...scaffold('S', 14.34), ['E', 2.3, 3.1, 3, 3.6, 0, 0.45, 0xb9b8b2], ['E', 12.35, 13.05, 3, 3.6, 0, 0.45, 0xc4c1b8], ['E', 4.95, 10.45, -0.5, 0.02, 0, 0.12, 0x9c2529], ['S', 7.5, 8.2, -0.8, 3.9, 0, 0.12, 0x2b2e31], ['S', 10.9, 11.6, -0.8, 3.9, 0, 0.12, 0x2b2e31]],
  boards: [
    ['E', -1.12, 13.14, 4.3, 7.08, 1.12, 'sokratous_sheet'], ['S', 0.02, 15.46, 4.3, 7.08, 1.12, 'sokratous_sheet'],
    ...upTo(5).flatMap((k) => { const y = 8.05 + 3.1 * k; return [['E', 2.6, 4.9, y, y + 1.65, 0.05, 'sokratous_shutters'], ['E', 7.7, 10, y, y + 1.65, 0.05, 'sokratous_shutters'], ['S', 6.8, 9, y, y + 1.65, 0.05, 'sokratous_shutters']]; }),
    ['E', 0.2, 2.1, 0, 2.7, 0.06, 'sokratous_black'], ['E', 3.3, 4.8, 0, 2.7, 0.06, 'sokratous_door'], ['E', 5, 10.4, 0.02, 3.38, 0.06, 'sokratous_bags', 0.3], ['E', 6.2, 9, 3.4, 3.93, 0.3, 'sokratous_shop', 0.3], ['E', 10.7, 12.2, 0, 2.7, 0.06, 'sokratous_door'],
    ['E', 0.1, 2.2, 2.85, 3.5, 0.25, 'sokratous_german', 0.1], ['E', 3.2, 4.9, 2.85, 3.35, 0.15, 'sokratous_medical', 0.05],
    ['S', 1.2, 7.4, 0, 2.8, 0.06, 'sokratous_black'], ['S', 8.3, 10.8, 0, 2.8, 0.06, 'sokratous_black2'], ['S', 11.7, 14.2, 0, 2.8, 0.06, 'sokratous_black'], ['S', 1.4, 7.3, 2.95, 3.7, 0.2, 'sokratous_medical', 0.05], ['S', 8.3, 10.8, 2.95, 3.65, 0.2, 'sokratous_german', 0.1], ['S', 12, 14.25, 2.95, 3.65, 0.2, 'sokratous_german', 0.1],
  ],
  pictures: {
    sokratous_sheet: [420, 90, sheet], sokratous_shutters: [120, 86, shutters], sokratous_bags: [340, 212, (g, w, h) => { g.save(), g.translate(0, h * 0.19), bags(g, w, h * 0.81), g.restore(), goods(g, w, h * 0.18); }], sokratous_german: [240, 70, german], sokratous_black: [160, 154, roller('#4a4c4d', '#303234', ['#9a5a86', 61, 5], ['#8fa79a', 27, 4, 0.55, 0.35])],
    sokratous_black2: [160, 175, roller('#46484a', '#2e3032', ['#a9aaa6', 83, 4, 0.5, 0.25])], sokratous_door: [110, 196, (g, w, h) => { ground(g, w, h, '#1d1c1b'); (g.fillStyle = '#2f2c29'); for (const x of [0.06, 0.53]) for (const y of [0.05, 0.38, 0.7]) g.fillRect(w * x, h * y, w * 0.41, h * 0.27); tag(g, w * 0.1, h * 0.74, w * 0.8, h * 0.14, '#b9b9b6', 33, 3); }],
    sokratous_shop: plate(300, 57, '#e6e4e0', [['SHOP', 0.42, 'slab', 38, '#b3262b'], ['ΣΩΚΡΑΤΟΥΣ', 0.86, 'plain', 11, '#4a4a4c']]), sokratous_medical: plate(380, 49, '#4c5153', [['ΙΑΤΡΙΚΑ ΕΙΔΗ', 0.53, 'slab', 34, '#c3c8c6']]),
  },
  glows: [['E', 7.7, 1.2, 3.6, 2.4, 2, 1.3]],
  street: [0.7, 5, 9.6, 12.6].map((u) => ['bollard', 'E', u, 2.5]),
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_22': { 3238: offices, 3237: pharmacy, 9910: tower, 9030: sheets } };
