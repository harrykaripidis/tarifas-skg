// Πλατεία Γκύζη at Νικολάου Γύζη and Βεργοβίτσης, measured on panoramas of February 2022 (Mapillary 279568874212302, 527084091951739, 1026105731677699, 1118163735394906, 1056812718521798,
// 993860457985364, 412004690790121, 681866753167478) that tools/fronts-flat.py straightened.
import { BAKERY, BIG, CAFE, DOOR, MARKET, OFFICE, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [1239, -1921], FRENCH = 3, SHUTTER = 14;
const upTo = (n) => Array.from({ length: n }, (_, k) => k);
/** The two short sides of balconies, each a front of its own: [front, from, to, how deep]. */
const sides = (wall, at) => Object.fromEntries(at.flatMap(([f, a, z, deep]) => [[`${f}${a}l`, { wall: wall[f], from: [a, 0.05], to: [a, deep - 0.03] }], [`${f}${a}r`, { wall: wall[f], from: [z, deep - 0.03], to: [z, 0.05] }]]));
const rail = (at, n, y, high, layer, col, off = 0) => at.flatMap(([f, a, z, deep]) => upTo(n).flatMap((k) => [[f, a, z, deep], [`${f}${a}l`, 0, null, 0.03], [`${f}${a}r`, 0, null, 0.03]].map(([q, u, v, o]) => [q, u, v, y(k), high, o - 0.03 + off, layer, col])));
const slabs = (at, n, y, col, thick = 0.26) => at.flatMap(([f, a, z, deep]) => upTo(n).map((k) => [f, a, z, y(k) - thick, y(k) + 0.02, 0, deep, col]));
const doors = (at, n, y, high) => at.flatMap(([f, a, z]) => upTo(n).map((k) => [f, a, z, y(k) + 0.02, y(k) + high, 0.04, FRENCH, 0, Math.max(1, Math.round((z - a) / 3)), k + 1]));
/** A parasol, as fronts one after the other. */
const rounded = (name, wall, u, o, r) => Object.fromEntries(upTo(4).map((k) => { const [from, to] = [2 * k, 2 * k + 1].map((q) => [u + r * Math.sin((q * Math.PI) / 4), o + r * Math.cos((q * Math.PI) / 4)]); return [name + k, { wall, from, to }]; }));
const about = (name) => [...upTo(4).flatMap((k) => [[name + k, 0], [name + k, null]]), [`${name}0`, 0]];
const casement = (frame, slat, down) => (g, w, h) => {
  ground(g, w, h, frame), (g.fillStyle = '#56636d'), g.fillRect(w * 0.08, h * 0.07, w * 0.84, h * 0.86), (g.fillStyle = '#e9e7e1'), g.fillRect(w * 0.47, h * 0.07, w * 0.06, h * 0.86), g.fillRect(w * 0.08, h * 0.07, w * 0.05, h * 0.86), g.fillRect(w * 0.87, h * 0.07, w * 0.05, h * 0.86);
  (g.fillStyle = slat), g.fillRect(w * 0.08, h * 0.07, w * 0.84, h * 0.86 * down), (g.fillStyle = 'rgba(0,0,0,.2)'); for (let y = h * 0.1; y < h * (0.07 + 0.86 * down); y += 6) g.fillRect(w * 0.08, y, w * 0.84, 2);
};

const PEACH = 0xeccaa5, PINK = 0xc4717d, GREEN = 0x23775c, ORANGE = 0xe07a1f, SLATE = 0x8f8e8d;
const market = (g, w, h) => { ground(g, w, h, '#f1f0ec'), says(g, 'Gyzi’s Market', w / 2, h * 0.48, w * 0.72, 'plain', h * 0.36, '#3a3d40', 600), (g.fillStyle = '#c9c8c2'), g.fillRect(0, h * 0.9, w, 2); };
const stripes = (a, b, mark) => (g, w, h) => {
  ground(g, w, h, a), (g.fillStyle = b); for (let x = 0; x < w; x += 22) g.fillRect(x, 0, 11, h);
  if (mark) { g.strokeStyle = '#efeeea', g.lineWidth = 3, (g.fillStyle = '#77736f'), g.beginPath(), g.arc(w * 0.72, h * 0.48, h * 0.42, 0, 7), g.fill(), g.stroke(), g.beginPath(), g.arc(w * 0.72, h * 0.48, h * 0.35, 0, 7), g.stroke(), says(g, 'Café', w * 0.72, h * 0.5, h * 0.6, 'lady', h * 0.3, '#efeeea'); }
};
/** Fruit heaped in blue and black crates. */
const crates = (n, seed) => (g, w, h) => {
  let s = seed; const r = () => (s = (s * 16807) % 2147483647) / 2147483647, c = w / n; ground(g, w, h, '#4a3a2c');
  for (let k = 0; k < n; k++) { const col = [['#d9641c', '#e67e2a'], ['#a8231f', '#c23a2c'], ['#6f9b34', '#89b04a'], ['#dba628', '#ecc04a'], ['#7c2436', '#96364a'], ['#c8c24e', '#d8d46c']][Math.floor(6 * r())]; for (let y = 0.12; y < 0.7; y += 0.2) for (let x = 3; x < c; x += 8) (g.fillStyle = col[r() < 0.5 ? 0 : 1]), g.beginPath(), g.arc(k * c + x + 2 * r(), h * y, 5.4, 0, 7), g.fill(); (g.fillStyle = k % 2 ? '#1f4f8f' : '#22272b'), g.fillRect(k * c + 1, h * 0.62, c - 2, h * 0.38), (g.fillStyle = 'rgba(255,255,255,.18)'), g.fillRect(k * c + 1, h * 0.62, c - 2, 2); }
};
const start = (g, w, h) => {
  ground(g, w, h, '#3b1f1c'); const f = g.createRadialGradient(w * 0.6, h * 0.45, 5, w * 0.6, h * 0.45, h * 0.5); f.addColorStop(0, '#a5261f'), f.addColorStop(1, '#3b1f1c'), (g.fillStyle = f), g.fillRect(0, 0, w, h * 0.8);
  ['START', 'ΗΛΕΚΤΡΟΝΙΚΑ', 'MICRO - HI-FI', 'AUDIO - VIDEO', 'CD - DVD - MP3', 'COMPUTERS', 'ΑΝΑΛΩΣΙΜΑ'].forEach((t, k) => says(g, t, w * 0.45, h * (0.07 + k * 0.068), w * 0.8, 'plain', k ? h * 0.055 : h * 0.075, '#e2b64a'));
  let s = 3; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let k = 0; k < 90; k++) (g.fillStyle = ['#c9ced2', '#3d6fa8', '#d8d2b8', '#8f2f2c', '#6b7a80'][k % 5]), g.fillRect(w * (0.04 + 0.86 * r()), h * (0.6 + 0.36 * r()), 9 + 9 * r(), 7 + 9 * r());
};
const grill = (g, w, h) => {
  ground(g, w, h, '#4d5257'); g.save(), g.translate(w / 2, h * 1.55), [...'ΨΗΣΤΑΡΙΑ'].forEach((c, k) => { g.save(), g.rotate((k - 3.5) * 0.17), says(g, c, 0, -h * 1.2, h, 'fat', h * 0.38, '#c5262b'), g.restore(); }), g.restore();
  (g.fillStyle = '#eceae4'), g.beginPath(), g.ellipse(w / 2, h * 0.79, w * 0.24, h * 0.15, 0, 0, 7), g.fill(), says(g, 'ΣΚΑΝΤΖΟΓΥΡΟΣ', w / 2, h * 0.8, w * 0.42, 'plain', h * 0.14, '#a8282a');
};
const DECKS = [['Q', 10.2, 21.6, 1.2], ['C', 0.3, 7.4, 1.2], ['A', 1.6, 8, 1.2], ['A', 9.4, 15, 1.2]], G0 = (k) => 4.2 + k * 3.1;
const grocer = {
  name: 'gyzi market', at: AT, seed: 29965, levels: 5, gf: 4.2, fh: 3.1, back: 0, first: 1, paint: PEACH, slab: [0.28, 0xbfb8ab],
  ring: [[30.2, -10.1, 0], [36.2, -1.1, 2], [27.8, 3.3, 2], [27.2, 4.9, 2], [29.1, 5.3, 0], [27.1, 17.7, 1], [11.64, 14.93, 1], [9.15, 6.57, 1]],
  frames: { A: { wall: 5 }, C: { wall: 6 }, Q: { wall: 7 }, ...sides({ Q: 7, C: 6, A: 5 }, DECKS), ...rounded('p', 7, 11.4, 4.2, 2) },
  storeys: { 5: [[15.71, 'blind']], 6: [[8.72, 'blind']], 7: [[7.3, 'flats', { deep: 1.2, tint: 0xc9c0b2 }], [7.6, 'blind', { tint: 0xb9b1a6 }], [26.85, 'blind']] },
  plain: [['Q', 0, 3.8, -1.6, 4.2, 0, 0xe8b81f], ['Q', 3.8, 8.5, -1.6, 4.2, 0, 0x5a5f64], ['Q', 8.5, 18.2, -1.6, 4.2, 0, 0xc9c2b6], ['Q', 18.2, null, -1.6, 4.2, 0, 0x4c3d36], ['C', 0, 3.8, -1.6, 4.2, 0, 0x4c3d36], ['C', 3.8, 5.2, -1.6, 4.2, 0, SLATE], ['C', 5.2, null, -1.6, 4.2, 0, ORANGE], ['A', 0, 4.4, -1.6, 4.2, 0, ORANGE], ['A', 4.4, null, -1.6, 4.2, 0, 0xb9a48a]],
  panes: [...doors(DECKS, 4, G0, 3),
    ['Q', 0.5, 3.4, 0.1, 2.5, 0.05, BIG, CAFE], ['Q', 4.6, 7.6, 0.2, 2.5, 0.05, BIG, CAFE], ['Q', 9.1, 10.9, 0, 2.8, 0.05, DOOR], ['Q', 12.4, 15, 0.1, 2.6, 0.05, SHOP, BAKERY], ['Q', 18.9, 22.2, 0.25, 2.7, 0.05, BIG, CAFE], ['Q', 23.2, 26.2, 0.25, 2.7, 0.05, BIG, CAFE],
    ['C', 0.4, 3.5, -0.35, 2.3, 0.05, BIG, CAFE], ['C', 4.1, 5.05, -0.7, 2.2, 0.05, SHUTTER], ['C', 5.62, 7.55, -0.75, 2.2, 0.05, SHOP, MARKET], ['A', 0.6, 2, -0.3, 2.2, 0.05, BIG, MARKET], ['A', 2.4, 4, -0.3, 2.2, 0.05, BIG, MARKET]],
  boxes: [
    ...slabs(DECKS, 4, G0, PINK), ['Q', 21.6, 28, 3.94, 4.22, 0, 1.2, PINK], ['A', -1.2, 1.6, 3.94, 4.22, 0, 1.2, PINK], ['C', 7.4, 8.8, 3.94, 4.22, 0, 1.2, PINK],
    ['Q', 7.6, 26.85, 17.35, 17.6, 0, 1.2, PINK], ['C', -1.1, 8.72, 17.35, 17.6, 0, 1.2, PINK], ['A', 0, 15.6, 17.35, 17.6, 0, 1.2, PINK],
    ['Q', 3.8, 4.5, -1.6, 2.6, 0, 0.12, 0x9c5a3c], ['Q', 7.7, 8.45, -1.6, 2.6, 0, 0.12, 0x9c5a3c], ['Q', 11.6, 12.3, 0, 3, 0, 0.1, 0xe9e6e0], ['Q', 18.2, 18.7, -1.6, 4, 0, 0.12, 0x8d929a], ['Q', 22.3, 23.1, -1.6, 4, 0, 0.12, 0x676c74], ['Q', 26.3, 26.95, -1.6, 4, 0, 0.12, 0x676c74],
    ['C', 0, 0.3, -1.6, 4, 0, 0.12, 0x8d929a], ['C', 3.6, 4, -1.6, 4, 0, 0.12, 0x8d929a], ['C', 5.5, 5.62, -0.9, 2.2, 0, 0.1, 0x5f9a3c], ['C', 7.55, 7.67, -0.9, 2.2, 0, 0.1, 0x5f9a3c], ['C', 5.5, 7.67, 2.2, 2.35, 0, 0.1, 0x5f9a3c], ['A', 0.5, 4.1, 2.2, 2.35, 0, 0.1, 0x5f9a3c], ['A', 2.1, 2.3, -0.4, 2.2, 0, 0.1, 0x5f9a3c],
    // crates of fruit on the pavement, higher towards the wall. The square falls away to this side: the pavement here is 0.9 m under the level that the house has
    ...upTo(3).flatMap((row) => [[4.2, 5.35], [6.5, 8.7]].map(([a, z]) => ['C', a, z, -1.3, -0.5 + row * 0.24, 1.4 - row * 0.42, 1.82 - row * 0.42, 0x6b4a2c])),
    // beds of the lane that climbs from here
    ['A', 5.2, 9.6, -1.6, 0.55, 1, 2.8, 0xa9583c], ['A', 10.4, 15, -1.6, 0.6, 1, 2.8, 0xa9583c], ['Q', 11.37, 11.43, 0, 3.4, 4.17, 4.23, 0xd9d9d6],
  ],
  rails: [...rail(DECKS, 4, G0, 0.98, 'bars', 0x3d3634), ['Q', 21.6, 27.9, 4.22, 0.98, 1.17, 'bars', 0x3d3634], ['C', 7.4, 9.8, 4.22, 0.98, 1.17, 'bars', 0x3d3634], ['A', -1.1, 1.6, 4.22, 0.98, 1.17, 'bars', 0x3d3634]],
  sweeps: [{ path: about('p'), col: 0x8a1f42, profile: [[0, 2.35], [0, 2.6], [-1.95, 3.35]] }],
  cloths: [['Q', 18.2, 27.9, 3.9, 1.5, 0.45, 0x8f8a88], ['C', -0.2, 3.9, 3.7, 1.5, 0.6, 0xd9c3b3], ['C', 4.2, 8.9, 3.7, 1.4, 0.6, 0xf1f0ec], ['A', 0, 4.2, 3.7, 1.3, 0.6, 0xf1f0ec], ['Q', 0.1, 3.7, 3, 1, 0.4, 0x22305c], ['Q', 3.9, 8.4, 2.95, 1.4, 0.45, 0x6b6660],
    ...[[0, 0.4], [1, 0.9], [2, 0.5], [3, 1.1]].flatMap(([k, d]) => [['Q', 10.4, 16, G0(k) + 2.95, 1.25, d, GREEN], ['Q', 16.2, 21.4, G0(k) + 2.95, 1.25, 1.35 - d, GREEN], ['C', 0.5, 7.2, G0(k) + 2.95, 1.25, 0.3 + d * 0.6, GREEN], ['A', 1.8, 7.8, G0(k) + 2.95, 1.2, 1.3 - d * 0.5, 0x2a9373]]),
    ['Q', 0.4, 7, 7, 1.4, 1, 0xb9b3a8], ['Q', 0.4, 7, 13.2, 1.4, 1, 0xa9a398]], sun: true,
  hedges: [['A', 5.4, 9.4, 1.9, 1.7], ['A', 10.6, 14.8, 1.9, 2.1], ['A', 5.6, 14.6, 1.5, 1.4]],
  boards: [...upTo(4).flatMap((k) => [['Q', 23.1, 24.5, G0(k) + 1, G0(k) + 2.4, 0.05, 'pane', 0.1], ['Q', 8.1, 9.5, G0(k) + 1, G0(k) + 2.4, 0.05, k % 2 ? 'shut' : 'pane', 0.1]]),
    ['C', 4.2, 8.9, 2, 3.1, 1.43, 'market', 0.1], ['A', 0, 4.2, 2.18, 3.1, 1.33, 'market', 0.1], ['Q', 18.2, 27.9, 2.55, 3.42, 1.53, 'grey', 0.05], ['C', -0.2, 3.9, 2.2, 3.1, 1.53, 'rosy', 0.05],
    ...upTo(3).flatMap((row) => [['C', 4.2, 5.35, -0.76 + row * 0.24, -0.38 + row * 0.24, 1.85 - row * 0.42, 'few'], ['C', 6.5, 8.7, -0.76 + row * 0.24, -0.38 + row * 0.24, 1.85 - row * 0.42, 'fruit']]),
    ['Q', 15.3, 18.1, 0.1, 3.6, 0.06, 'start', 0.3], ['Q', 4, 8.3, 2.96, 4.1, 0.08, 'grill', 0.4], ['Q', 11.7, 15.2, 2.75, 3.75, 0.12, 'sweet', 0.4], ['Q', 0.2, 3.7, 3.05, 3.95, 0.06, 'lunch', 0.3]],
  pictures: { pane: [90, 90, casement('#efe9dd', '#d9d4c8', 0.2)], shut: [90, 90, casement('#efe9dd', '#7a5146', 0.75)], market: [420, 98, market], grey: [600, 54, stripes('#a19c9a', '#7d7876', true)], rosy: [260, 55, stripes('#efe6dc', '#c79c8a')], start: [250, 312, start], few: [115, 38, crates(2, 5)], fruit: [220, 38, crates(4, 11)], grill: [360, 96, grill],
    sweet: plate(290, 83, '#f3f1ee', [['αλμυρό', 0.3, 'comic', 36, '#b01f63'], ['γλυκό', 0.72, 'comic', 36, '#b01f63']]), lunch: plate(260, 67, '#f0c226', [['breakfast · lunch · burger', 0.5, 'brush', 27, '#23336b']]) },
  glows: [['C', 6.6, 1.4, 3, 2.5, 2.2, 1.4], ['Q', 22, 1.4, 3.4, 2.4, 1.7, 1], ['Q', 6, 1.4, 3, 2.6, 1.8, 1], ['Q', 13.6, 1.4, 2.6, 2.4, 1.9, 1.5]],
};

const BUTTER = 0xecdcb0;
const donuts = (g, w, h) => {
  ground(g, w, h, '#4a2c22'); for (const [y, k] of [[0, 0.09], [0.78, 0.22]]) for (let x = 0; x < w; x += 12) (g.fillStyle = ['#e8b63a', '#c9402f', '#efe0b8'][(x / 12) % 3]), g.fillRect(x, h * y, 12, h * k);
  (g.fillStyle = 'rgba(190,205,210,.2)'), g.fillRect(w * 0.05, h * 0.1, w * 0.9, h * 0.58), (g.fillStyle = '#7a1f22'), g.beginPath(), g.roundRect(w * 0.1, h * 0.3, w * 0.8, h * 0.13, 12), g.fill(), g.strokeStyle = '#efe3c6', g.lineWidth = 3, g.stroke(), says(g, 'NANOU', w / 2, h * 0.355, w * 0.66, 'slab', h * 0.075, '#f6efdc'), says(g, 'DONUTS', w / 2, h * 0.405, w * 0.4, 'plain', h * 0.028, '#efc75a');
  (g.fillStyle = '#dfe6ea'), g.fillRect(w * 0.08, h * 0.47, w * 0.34, h * 0.17), (g.fillStyle = '#b8794f'), g.beginPath(), g.ellipse(w * 0.25, h * 0.57, w * 0.12, h * 0.035, 0, 0, 7), g.fill(), (g.fillStyle = '#2f1a15'), g.fillRect(0, h * 0.68, w, h * 0.1);
  says(g, 'ΦΡΕΣΚΑ ΧΕΙΡΟΠΟΙΗΤΑ', w / 2, h * 0.71, w * 0.7, 'plain', h * 0.028, '#f1ead8'), says(g, 'DONUTS', w / 2, h * 0.75, w * 0.5, 'plain', h * 0.028, '#f1ead8'); for (const x of [0.1, 0.9]) g.strokeStyle = '#d98d9c', g.lineWidth = 5, g.beginPath(), g.arc(w * x, h * 0.73, 6, 0, 7), g.stroke();
};
const office = (a, b) => (g, w, h) => { ground(g, w, h, '#7d6a5c'), (g.fillStyle = '#5f6a68'); for (const x of [0.06, 0.37, 0.68]) g.fillRect(w * x, h * 0.03, w * 0.26, h * 0.13); says(g, a, w / 2, h * 0.215, w * 0.9, 'plain', h * 0.045, '#f1efe9'), b && says(g, b, w / 2, h * 0.265, w * 0.9, 'plain', h * 0.04, '#f1efe9'); (g.fillStyle = '#7f908c'), g.fillRect(w * 0.05, h * 0.31, w * 0.9, h * 0.69), (g.fillStyle = '#b9c6c1'), g.fillRect(w * 0.05, h * 0.56, w * 0.9, h * 0.44); for (const y of [0.5, 0.525, 0.55]) g.fillRect(w * 0.05, h * y, w * 0.9, h * 0.012); (g.fillStyle = FRAMED), g.fillRect(w * 0.49, h * 0.3, w * 0.03, h * 0.7); };
const FRAMED = '#6a594d';
const tall = (g, w, h) => { ground(g, w, h, '#e4d3a8'), (g.fillStyle = '#5f8296'), g.fillRect(0, 0, w * 0.17, h), g.fillRect(w * 0.83, 0, w * 0.17, h), (g.fillStyle = '#4d6b7c'); for (let y = 4; y < h; y += 7) g.fillRect(2, y, w * 0.13, 2), g.fillRect(w * 0.85, y, w * 0.13, 2); (g.fillStyle = '#efeee9'), g.fillRect(w * 0.22, h * 0.03, w * 0.56, h * 0.97), (g.fillStyle = '#6d7c88'); for (const x of [0.27, 0.53]) g.fillRect(w * x, h * 0.07, w * 0.2, h * 0.17), g.fillRect(w * x, h * 0.29, w * 0.2, h * 0.68); };
const DONUT_DECKS = [['N', 3.2, 7, 0.95], ['G', 0.7, 7.4, 0.95]];
const corner = {
  name: 'gyzi nanou', at: AT, seed: 29956, levels: 2, gf: 4.9, fh: 3.75, back: 0, first: 9, style: 1, paint: BUTTER,
  ring: [[6.1, 42.1, 0], [-4, 39.8, 1], [0.9, 18.5, 1], [11, 20.7, 0]],
  frames: { G: { wall: 1 }, N: { wall: 2 }, ...sides({ N: 2, G: 1 }, DONUT_DECKS) },
  storeys: { 1: [[21.86, 'blind']], 2: [[10.34, 'blind']] },
  plain: [['G', 0, null, -1.6, 4.9, 0, BUTTER], ['N', 0, null, -1.6, 4.9, 0, BUTTER]],
  panes: [['G', 4.6, 6.3, 0.1, 3.4, 0.05, SHOP, BAKERY], ['G', 8.8, 10.5, 0, 2.9, 0.05, DOOR], ['G', 12.2, 14.6, 0.1, 2.8, 0.05, SHUTTER], ['G', 15.6, 18, 0.1, 2.8, 0.05, SHOP, SMALL], ['G', 18.6, 21.2, 0.1, 2.8, 0.05, SHUTTER]],
  boxes: [
    ...slabs(DONUT_DECKS, 1, () => 5.4, 0xe9e3d4, 0.22), ...[3.5, 6.3].map((u) => ['N', u, u + 0.3, 4.8, 5.2, 0, 0.7, 0xe9e3d4]), ...[1.1, 3.9, 6.7].map((u) => ['G', u, u + 0.3, 4.8, 5.2, 0, 0.7, 0xe9e3d4]),
    ['N', 0.35, 1.15, 2.6, 3.3, 0, 0.4, 0xdedbd2], ['G', 3.3, 4.2, 2.6, 3.2, 0, 0.4, 0xdedbd2], ['N', 0, 0.3, -1.6, 8.6, 0, 0.06, 0xe4d3a6], ['N', 9.6, 10.34, -1.6, 8.6, 0, 0.06, 0xe4d3a6], ['G', 0, 0.7, -1.6, 8.6, 0, 0.06, 0xe4d3a6],
    ['G', 8.45, 8.8, -0.4, 3.3, 0, 0.12, 0xb9b8b4], ['G', 10.5, 10.85, -0.4, 3.3, 0, 0.12, 0xb9b8b4], ['G', 8.45, 10.85, 2.9, 3.35, 0, 0.16, 0xb9b8b4], ['G', 6.35, 6.6, 0, 3.4, 0, 0.1, ORANGE], ['G', 4.35, 4.6, 0, 3.4, 0, 0.1, ORANGE], ['G', 12, 14.8, 2.9, 3.5, 0, 0.1, 0xe6e2da],
  ],
  sweeps: [{ path: [['N', 0], ['G', 0], ['G', null]], col: 0xe9e3d4, profile: [[0, 4.72], [0.14, 4.78], [0.16, 4.98], [0, 5.02]] }, { path: [['N', 0], ['G', 0], ['G', null]], col: 0x9c8d77, profile: [[0, 8.55], [0.6, 8.72], [0.6, 8.86], [0, 8.92]] }],
  rails: rail(DONUT_DECKS, 1, () => 5.42, 1, 'ornate', 0x34383a), cloths: [['G', 0.5, 7.2, 4.5, 1.2, 0.35, 0xe3dccb]], sun: true,
  boards: [['N', 7.5, 9.1, 0.15, 4, 0.06, 'donuts', 0.35], ['G', 1.2, 2.8, 0.15, 3.7, 0.06, 'donuts', 0.35], ['N', 1.3, 3, 0.05, 4, 0.06, 'flats', 0.12], ['N', 4, 6.1, 0.05, 4, 0.06, 'books', 0.12], ['G', 0.5, 7.2, 3.35, 4.12, 1.24, 'photo'],
    ['N', 1.4, 2.7, 5.9, 8.2, 0.06, 'tall', 0.08], ['N', 4.4, 5.7, 5.45, 8.2, 0.06, 'tall', 0.08], ['N', 7.6, 8.9, 5.9, 8.2, 0.06, 'tall', 0.08], ['G', 1.7, 3, 5.45, 8.2, 0.06, 'tall', 0.08], ['G', 5, 6.3, 5.45, 8.2, 0.06, 'tall', 0.08], ['G', 10, 11.4, 5.9, 8.2, 0.06, 'tall', 0.08], ['G', 14.2, 15.6, 5.9, 8.2, 0.06, 'tall', 0.08], ['G', 18.4, 19.8, 5.9, 8.2, 0.06, 'tall', 0.08]],
  pictures: { donuts: [160, 385, donuts], flats: [150, 349, office('ΔΙΑΧΕΙΡΙΣΕΙΣ ΚΤΙΡΙΩΝ', 'ΕΚΔΟΣΕΙΣ ΚΟΙΝΟΧΡΗΣΤΩΝ')], books: [186, 349, office('ΛΟΓΙΣΤΙΚΟ ΓΡΑΦΕΙΟ')], tall: [90, 180, tall], photo: plate(560, 64, '#e6dfcf', [['ΦΩΤΟΓΡΑΦΕΙΟΝ', 0.5, 'didot', 42, '#4a4540']]) },
  glows: [['N', 8.3, 1.2, 2.4, 2.6, 1.8, 1], ['G', 5, 1.3, 3, 2.6, 1.8, 1]],
};

const CLAY = 0xc2a48f, INDIGO = 0x737d8e;
const school = (g, w, h) => { ground(g, w, h, '#eef0f1'); says(g, 'ΚΕΝΤΡΟ ΞΕΝΩΝ ΓΛΩΣΣΩΝ', w / 2, h * 0.19, w * 0.8, 'plain', h * 0.17, '#bf2a30'), says(g, 'ΕΡΓΑΣΤΗΡΙΟ ΠΛΗΡΟΦΟΡΙΚΗΣ', w / 2, h * 0.41, w * 0.74, 'plain', h * 0.14, '#bf2a30'), says(g, 'ΚΑΒΑΛΛΙΕΡΑΤΟΣ', w / 2, h * 0.7, w * 0.76, 'didot', h * 0.28, '#23356b'); };
const pencil = (g, w, h) => { ground(g, w, h, '#e9ebeb'); g.save(), g.translate(w * 0.3, h * 0.12), g.rotate(-0.42), (g.fillStyle = '#e9b92c'), g.fillRect(0, 0, w * 0.11, h * 0.42), (g.fillStyle = '#d2603a'), g.fillRect(0, 0, w * 0.11, h * 0.05), (g.fillStyle = '#e8d2ae'), g.beginPath(), g.moveTo(0, h * 0.42), g.lineTo(w * 0.055, h * 0.52), g.lineTo(w * 0.11, h * 0.42), g.fill(), g.restore(); (g.fillStyle = '#b9bdc0'); for (const y of [0.3, 0.36, 0.42]) g.fillRect(w * 0.6, h * y, w * 0.26, 4); };
const G1 = (k) => 4.4 + k * 2.9;
const classes = {
  name: 'gyzi languages', at: AT, seed: 30326, levels: 4, gf: 4.4, fh: 2.9, back: 0, first: 1, paint: CLAY, slab: [0.3, 0xc6a78f],
  ring: [[-33.5, -30.4, 2], [-28.9, -33.6, 2], [-25.8, -38.4, 2], [-21.4, -34.7, 2], [-19.4, -36.2, 0], [-13.7, -25.9, 1], [-24.1, -18.5, 1], [-31, -18.2, 1], [-38.6, -21.8, 0]],
  frames: { S: { wall: 5 }, T: { wall: 6 }, U: { wall: 7 } },
  storeys: { 5: [[6.7, 'blind'], [12.1, 'flats', { deep: 1.1 }], [12.76, 'blind']], 6: [[6.91, 'blind']], 7: [[8.41, 'flats', { deep: 1 }]] },
  plain: [['S', 0, null, -1.6, 4.4, 0, INDIGO], ['T', 0, null, -1.6, 4.4, 0, INDIGO], ['U', 0, null, -1.6, 4.4, 0, INDIGO]],
  panes: [['S', 3.2, 6.1, 0.1, 2.9, 0.05, BIG, SMALL], ['S', 6.7, 8.8, 0.1, 2.7, 0.05, SHUTTER], ['T', 0.8, 3, 0.1, 2.9, 0.05, SHOP, SMALL], ['U', 0.6, 3.8, 0.1, 2.9, 0.05, SHUTTER], ['U', 4.6, 7.8, 0.1, 2.9, 0.05, BIG, SMALL], ...upTo(3).map((k) => ['T', 4.1, 6.7, G1(k) + 0.03, G1(k) + 2.7, 0.04, FRENCH, 0, 1, k + 1])],
  boxes: [...upTo(3).map((k) => ['S', 0.5, 0.85, G1(k), G1(k) + 2.7, 0.55, 0.9, 0xd9c2ad]), ['S', 6.6, 12.2, 13.1, 13.4, 0, 1.2, 0xb99680], ['S', 0, 12.76, 4.1, 4.4, 0, 0.12, 0xb99680]],
  // the round balcony of the corner, and the roof over it
  sweeps: [...upTo(3).map((k) => ({ path: [['T', 3.6], ['T', null], ['S', 3]], col: 0xcfae96, profile: [[0, G1(k) - 0.25], [1.15, G1(k) - 0.25], [1.15, G1(k) + 0.5], [1.03, G1(k) + 0.5], [1.03, G1(k)], [0, G1(k)]] })), { path: [['T', 3.6], ['T', null], ['S', 3]], col: 0xcfae96, profile: [[0, 12.85], [1.25, 12.9], [1.25, 13.2], [0, 13.25]] }],
  rails: upTo(3).flatMap((k) => [['T', 3.6, 7.3, G1(k) + 0.5, 0.45, 1.1, 'bars', 0x8e8c88], ['S', -0.4, 3, G1(k) + 0.5, 0.45, 1.1, 'bars', 0x8e8c88]]),
  cloths: [['S', 0.1, 6.4, 3.95, 1.3, 0.95, 0xa29b93], ['S', 6.5, 11.9, 3.9, 1.3, 0.95, 0x9c958d], ['T', 0.3, 6.8, 3.95, 1.2, 0.95, 0xa29b93], ['S', 6.9, 11.9, G1(2) + 2.7, 1.15, 1.35, 0x3a8f78], ['S', 6.9, 11.9, G1(1) + 2.7, 1.15, 1.5, 0xbcb8b1], ['S', 6.9, 11.9, G1(0) + 2.7, 1.15, 0.8, 0xb3a392]], sun: true,
  boards: [...upTo(3).flatMap((k) => [['S', 3.5, 4.75, G1(k) + 0.8, G1(k) + 2.25, 0.05, k ? 'pane' : 'open', 0.1], ['S', 5.25, 6.5, G1(k) + 0.8, G1(k) + 2.25, 0.05, k === 1 ? 'open' : 'pane', 0.1]]), ['S', 6.5, 11.9, 4, 5.3, 1.2, 'school', 0.1], ['S', 0.6, 2.7, 0.2, 2.8, 0.06, 'pencil', 0.1], ['S', 9.1, 11.4, 0.2, 2.8, 0.06, 'notice', 0.1]],
  pictures: { pane: [80, 92, casement('#ece8df', '#7b4f45', 0.35)], open: [80, 92, casement('#ece8df', '#7b4f45', 0.05)], school: [540, 130, school], pencil: [150, 185, pencil], notice: [150, 185, (g, w, h) => { ground(g, w, h, '#e9ebeb'); (g.fillStyle = '#9aa0a6'); for (const [x, y] of [[0.14, 0.2], [0.55, 0.2], [0.14, 0.52], [0.55, 0.52]]) (g.fillStyle = '#c9562f'), g.fillRect(w * x, h * y, 7, 7), (g.fillStyle = '#a3a8ad'), g.fillRect(w * x + 12, h * y, w * 0.2, 4), g.fillRect(w * x + 12, h * y + 9, w * 0.26, 3); }] },
  glows: [['S', 4.7, 1.4, 2.8, 2, 1.9, 1.7]],
};

const LIME = 0xdad5ca, G2 = (k) => 3.8 + k * 2.95, LONG = [['S', 0.8, 19.6, 1.35]];
const sacks = (g, w, h) => { ground(g, w, h, '#2b2622'); let s = 9; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let y = 0.24; y < 1; y += 0.19) for (let x = 0; x < w; x += 30) (g.fillStyle = ['#c9582a', '#d8722c', '#b84a26'][Math.floor(3 * r())]), g.beginPath(), g.ellipse(x + 15, h * y, 14, h * 0.085, 0, 0, 7), g.fill(); };
const baker = {
  name: 'gyzi baker', at: AT, seed: 30325, levels: 6, gf: 3.8, fh: 2.95, back: 0, first: 9, paint: LIME,
  ring: [[-19.4, -36.2, 2], [-19.3, -38.1, 2], [-11.1, -43.5, 2], [-13.7, -45.9, 0], [-9, -53.4, 1], [2.1, -46.9, 1], [2.6, -39.1, 1], [-13.7, -25.9, 0]],
  frames: { S: { wall: 6 }, E: { wall: 5 }, ...sides({ S: 6 }, LONG) },
  storeys: { 6: [[20.97, 'blind']], 5: [[7.82, 'blind']] },
  plain: [['S', 0, null, -1.6, 3.8, 0, 0xcfc9bd], ['E', 0, null, -1.6, 3.8, 0, 0xcfc9bd]],
  panes: [...doors(LONG, 5, G2, 2.7), ['S', 0.7, 2, 0.1, 2.6, 0.05, SHOP, BAKERY], ['S', 2.6, 5, 0.1, 2.6, 0.05, SHOP, BAKERY], ['S', 5.6, 8.4, 0.1, 2.6, 0.05, SHOP, BAKERY], ['S', 9.2, 10.4, 0, 2.7, 0.05, DOOR], ['S', 11.2, 12.9, 0.5, 2.7, 0.05, BIG, OFFICE], ['S', 16.6, 20.4, 0.1, 2.6, 0.05, BIG, MARKET], ['E', 1, 4, 0.1, 2.6, 0.05, SHOP, MARKET], ['E', 4.8, 7.2, 0.1, 2.6, 0.05, SHUTTER]],
  boxes: [...slabs(LONG, 5, G2, 0xe6e3da, 0.3), ['S', 0.4, 20.2, 18.55, 18.8, 0, 1.4, 0xe6e3da], ...[2.05, 5.05, 8.5, 10.5, 13].map((u) => ['S', u, u + 0.5, -1.6, 3.5, 0, 0.12, 0xe4dfd3])],
  rails: rail(LONG, 5, G2, 0.95, 'bars', 0xc7c8c4),
  cloths: [['S', 0.4, 9, 3.45, 1.4, 0.3, 0xefece4], ['S', 14.4, 20.8, 3.3, 2.6, 0.9, 0x3f8f68], ...[[0, [[1, 6, 1.1], [6.2, 11, 0.8], [11.4, 17, 0.6]]], [1, [[6, 9.4, 1], [9.6, 17.6, 1.1]]], [2, [[1, 5.8, 0.3], [6, 14, 0.35], [15.4, 19, 1.6]]], [3, [[1, 4.4, 0.3], [4.6, 9.2, 0.7], [9.4, 19.2, 1.2]]], [4, [[1, 9.4, 0.2], [9.8, 16.6, 0.9]]]].flatMap(([k, l]) => l.map(([a, z, d]) => ['S', a, z, G2(k) + 2.65, 1.45, d, d > 1.5 ? 0x1c5c4c : GREEN]))], sun: true,
  boards: [['S', 0.4, 9, 2.45, 3.12, 1.44, 'baker', 0.1], ['S', 13.6, 16.3, 0.1, 2.7, 0.06, 'sacks', 0.15]],
  pictures: { baker: [640, 50, (g, w, h) => { ground(g, w, h, '#ece8de'), says(g, 'Φούρνος', w * 0.2, h * 0.5, w * 0.2, 'brush', h * 0.6, '#6a5a50'), says(g, 'ΚΑΛΟΓΗΡΟΥ', w * 0.52, h * 0.52, w * 0.4, 'didot', h * 0.8, '#8a5c50'); }], sacks: [200, 190, sacks] },
  glows: [['S', 3.6, 1.3, 3, 2.7, 1.9, 1.1], ['S', 7, 1.3, 3, 2.7, 1.9, 1.1], ['S', 18, 1.6, 3, 2.3, 2, 1.4]],
};

const TAUPE = 0xb3a596, ASH = 0x918e89, G3 = (k) => 4.8 + k * 3, WRAP = [['N', 0.35, 11.1, 1.3], ['G', 0.6, 9.4, 1.3], ['G', 9.8, 18.8, 1.3], ['G', 21.7, 23.5, 1.3]];
const drug = (g, w, h) => { ground(g, w, h, '#43a53c'), says(g, 'stegno', w / 2, h * 0.5, w * 0.8, 'round', h * 0.52, '#fff'); };
const clinic = {
  name: 'gyzi clinic', at: AT, seed: 31903, levels: 6, gf: 4.8, fh: 3, back: 0, first: 1, paint: TAUPE, slab: [0.3, 0xcfc9be],
  ring: [[-20.3, 25.4, 1], [-9, 23.4, 1], [-13.9, 46.8, 0], [-23.2, 45.9, 2], [-20.8, 36.8, 0]],
  frames: { N: { wall: 0 }, G: { wall: 1 }, ...sides({ N: 0, G: 1 }, WRAP) },
  storeys: { 0: [[0.25, 'blind'], [11.2, 'flats', { deep: 1.25 }], [11.48, 'blind']], 1: [[0.5, 'blind'], [9.5, 'flats', { deep: 1.25 }], [9.7, 'blind'], [18.9, 'flats', { deep: 1.25 }], [21.6, 'blind'], [23.6, 'flats', { deep: 1.25 }], [23.91, 'blind']] },
  plain: [['N', 0, null, -1.6, 4.8, 0, ASH], ['G', 0, null, -1.6, 4.8, 0, 0xbdb5aa]],
  panes: [['N', 0.7, 3.8, 0.3, 2.9, 0.05, BIG, MARKET], ['N', 6.4, 8.7, 2.5, 4.2, 0.05, BIG, OFFICE], ['G', 18.7, 21.2, 0.1, 2.9, 0.05, SHOP, MARKET], ['G', 21.9, 23.4, 0.1, 2.9, 0.05, BIG, MARKET], ['G', 11, 17, 0.1, 3.6, 0.05, BIG, OFFICE, 2], ['G', 6, 10, 0.1, 2.9, 0.05, SHUTTER, 0, 2], ['G', 1, 5, 0.1, 2.9, 0.05, BIG, SMALL]],
  boxes: [['N', 0, 0.45, -1.6, 4.8, 0, 0.14, 0xc9c1b4], ['G', 23.5, 23.91, -1.6, 4.8, 0, 0.14, 0xc9c1b4], ['G', 17.6, 18.5, -1.6, 4.8, 0, 0.14, 0xc9c1b4], ['G', 21.3, 21.8, -1.6, 4.8, 0, 0.14, 0xc9c1b4], ['N', 4.2, 11.3, -1.6, 1.5, 0, 0.3, 0x717277], ['N', 5.7, 6.2, 3.5, 3.95, 0, 0.35, 0xdedbd2], ['N', -0.6, 11.4, 19.7, 19.95, 0, 1.3, 0xb9ada0], ['G', 0.4, 24.4, 19.7, 19.95, 0, 1.3, 0xb9ada0]],
  rails: [...rail(WRAP, 5, (k) => G3(k) + 0.22, 0.72, 'plain', 0xa3b4c2, 0.04), ...rail(WRAP, 5, (k) => G3(k) + 0.96, 0.06, 'plain', 0xdedfdd, 0.05)],
  cloths: [['N', 0.4, 5.4, 4.45, 0.7, 0.35, 0xb7a68c]], sun: true,
  boards: [['N', 1.5, 2.6, 3.1, 4.1, 0.3, 'drug', 0.6], ['G', 18.6, 21.3, 3, 3.75, 0.3, 'drug', 0.6], ['N', 1.2, 4.6, 5.05, 5.85, 1.4, 'lab', 0.2], ['G', 21.8, 23.4, 5.05, 5.85, 1.4, 'cross', 0.2], ['N', 0.9, 2.2, 8.05, 8.75, 1.4, 'sale']],
  pictures: { drug: [200, 80, drug], lab: plate(340, 80, '#f1efe8', [['Medi LAB', 0.34, 'soft', 34, '#e08a1e'], ['ΔΙΑΓΝΩΣΤΙΚΟ ΕΡΓΑΣΤΗΡΙΟ', 0.76, 'plain', 21, '#3a4a78']]), cross: [150, 76, (g, w, h) => { ground(g, w, h, '#f3f2ee'), (g.fillStyle = '#c8232c'), g.fillRect(w * 0.45, h * 0.1, w * 0.1, h * 0.44), g.fillRect(w * 0.39, h * 0.24, w * 0.22, h * 0.16), says(g, 'ΜΙΚΡΟΒΙΟΛΟΓΙΚΟ', w / 2, h * 0.76, w * 0.9, 'plain', 14, '#c8232c'); }], sale: plate(130, 70, '#c42a35', [['ΕΝΟΙΚΙΑΖΕΤΑΙ', 0.5, 'plain', 17, '#fff']]) },
  glows: [['N', 2.2, 1.3, 2.8, 2, 2.4, 1.9], ['G', 20, 1.3, 2.8, 2, 2.4, 1.9]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '23_19': { 29965: grocer }, '22_19': { 29956: corner, 30326: classes, 30325: baker, 31903: clinic } };
