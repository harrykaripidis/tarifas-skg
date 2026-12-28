// Ριζάρη with Βασιλέως Γεωργίου Β΄. Measured on Mapillary 907465233748251, 845231156807704, 1196766407589867 (December 2022), 1700224393689172, 331261349196866, 764562571436506, 1125335311713625 (May 2022), 488890199696437 (February 2022), 104142642133470 and 482688046558724 (November 2021).
// The photographs put the front on Βασιλέως Γεωργίου some 2 m nearer the road than the map does; the map's line is kept, so that the pavement stays free, and the widths are corrected for it.
import { BIG, CAFE, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [1080, 333];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const blossom = (cols, seed) => (g, w, h) => {
  ground(g, w, h, '#2c3b22'); const r = dice(seed);
  for (let k = 0; k < 260; k++) (g.fillStyle = k % 4 ? cols[k % cols.length] : '#40552e'), g.beginPath(), g.arc(w * r(), h * r(), 2 + 3 * r(), 0, 7), g.fill();
};
const stripes = (g, w, h) => { ground(g, w, h, '#d9d6cc'); (g.fillStyle = '#4b4d4c'); for (let x = 0; x < w; x += 14) g.fillRect(x, 0, 6, h); };
const lattice = (g, w, h) => { ground(g, w, h, '#c9bfa6'); (g.fillStyle = '#3b3935'); for (let y = 0; y < 7; y++) for (let x = 0; x < 3; x++) g.fillRect(w * (0.08 + 0.31 * x), h * (0.03 + 0.14 * y), w * 0.22, h * 0.09); };
const shutter = (g, w, h) => { ground(g, w, h, '#8f897b'), (g.fillStyle = '#bdb7a8'), g.fillRect(w * 0.06, h * 0.05, w * 0.88, h * 0.9), (g.fillStyle = '#a19b8d'); for (let y = h * 0.08; y < h * 0.93; y += 7) g.fillRect(w * 0.06, y, w * 0.88, 2); };
const cooler = (g, w, h) => { ground(g, w, h, '#d6d3c8'), (g.fillStyle = '#4c4d4b'), g.beginPath(), g.arc(w * 0.64, h * 0.5, h * 0.4, 0, 7), g.fill(); };
const entrance = (g, w, h) => {
  ground(g, w, h, '#6b4520'), (g.fillStyle = '#1e201f'), g.fillRect(w * 0.05, h * 0.04, w * 0.9, h * 0.14), g.fillRect(w * 0.05, h * 0.21, w * 0.32, h * 0.77);
  (g.strokeStyle = '#6d6c62'), (g.lineWidth = 2), g.beginPath(); for (let k = 0; k < 5; k++) { const y = h * (0.21 + 0.154 * k); g.moveTo(w * 0.05, y), g.lineTo(w * 0.37, y + h * 0.154), g.moveTo(w * 0.37, y), g.lineTo(w * 0.05, y + h * 0.154); } g.stroke();
  (g.fillStyle = '#b97a35'), g.fillRect(w * 0.43, h * 0.21, w * 0.52, h * 0.77), (g.strokeStyle = '#8c5a25'); for (const y of [0.25, 0.5, 0.75]) g.strokeRect(w * 0.5, h * y, w * 0.38, h * 0.2);
};
// The letters on the terrace hang the wrong way round and cannot be read for certain: only their strokes are here.
const lights = (g, w, h) => {
  ground(g, w, h, '#14191a'); const r = dice(9); (g.strokeStyle = '#c9c7bb'), (g.lineWidth = 4);
  for (let k = 0; k < 8; k++) { const x = w * (0.2 + 0.075 * k), y = h * (0.32 + 0.05 * Math.sin(k)); g.beginPath(), g.moveTo(x, y), g.lineTo(x + 9 * r(), y + 24), g.moveTo(x, y + 12), g.lineTo(x + 14, y + 8 + 9 * r()), g.stroke(); }
  for (let k = 0; k < 16; k++) (g.fillStyle = '#f0a24c'), g.beginPath(), g.arc(w * r(), h * (0.1 + 0.5 * r()), 3, 0, 7), g.fill();
  (g.fillStyle = '#343b3a'); for (let k = 0; k <= 5; k++) g.fillRect((w * k) / 5 - 3, 0, 6, h);
};
const tag = (g, w, h) => { ground(g, w, h, '#8e887d'), (g.strokeStyle = '#4d4a78'), (g.lineWidth = 7), g.beginPath(), g.moveTo(w * 0.08, h * 0.7); for (let k = 1; k < 12; k++) g.lineTo(w * (0.08 + 0.075 * k), h * (k % 2 ? 0.2 : 0.8)); g.stroke(); };
const palais = (g, w, h) => { ground(g, w, h, '#8f897c'), says(g, 'Petit Palais', w * 0.5 + 3, h * 0.52 + 3, w * 0.9, 'brush', h * 0.72, '#55514a'), says(g, 'Petit Palais', w * 0.5, h * 0.52, w * 0.9, 'brush', h * 0.72, '#d3cfc4'); };
const faint = (g, w, h) => { ground(g, w, h, '#b9b09a'), (g.fillStyle = '#8b8474'); for (let k = 0; k < 12; k++) if (k !== 4) g.fillRect(w * (0.24 + 0.044 * k), h * 0.35, w * 0.028, h * 0.28); };
const street = (g, w, h) => { ground(g, w, h, '#1f3f86'), says(g, 'ΒΑΣΙΛΕΩΣ', w / 2, h * 0.3, w * 0.9, 'plain', h * 0.32, '#eef0f2'), says(g, 'ΓΕΩΡΓΙΟΥ Β΄', w / 2, h * 0.7, w * 0.9, 'plain', h * 0.32, '#eef0f2'); };

// One picture hung as a square looks like a flag: narrow strips of uneven length read as a plant.
const trail = (front, from, n, o, name) => Array.from({ length: n }, (_, k) => [front, from + 0.4 * k, from + 0.4 * k + 0.42, 2.75 - 0.28 * ((k * 3) % 4), 3.55 + 0.1 * ((k * 2) % 3), o + 0.03 * (k % 3), name]);

const SALMON = 0xdcb8a0, BAND = 0xd8d2c6, SLATE = 0x3c404b, F = 3.1, G = 4.2;
const up = (n, f) => Array.from({ length: n }, (_, k) => k).flatMap(f);
const gyros = {
  name: 'rizari-georgiou salmon', at: AT, seed: 2024, levels: 7, gf: G, fh: F, back: 0, first: 1, paint: SALMON, slab: [0.22, BAND], flats: { rail: 'wall', iron: BAND, cloth: 0xc9c4b6 },
  ring: [[-20.8, 2.2, 1], [-10.1, 3.6, 1], [-8, 11.2, 1], [-24.2, 24.7, 0], [-28.5, 19.5, 2], [-19.8, 12.9, 2], [-20.2, 10.2, 2], [-21.8, 9.9, 0]],
  frames: { A: { wall: 0 }, B: { wall: 1 }, W: { wall: 2 } },
  storeys: { 0: [[10.79, 'blind']], 1: [[7.88, 'blind']], 2: [[7.3, 'flats'], [21.09, 'blind']] },
  plain: [['A', 0, 7, -0.8, G, 0, 0x4a4743], ['A', 7, null, -0.8, G, 0, 0x8e887d], ['B', 0, null, -0.8, G, 0, 0x3a3835], ['W', 0, 5, -0.8, G, 0, 0x8e887d], ['W', 5, null, -0.8, G, 0, 0x3a3835]],
  panes: [
    ['A', 2.5, 6.4, 0.9, 3.3, 0.05, BIG, CAFE, 2], ['A', 8.3, 9.8, 0, 2.9, 0.05, DOOR], ['B', 0.5, 7.4, 0.5, 3.3, 0.05, BIG, CAFE, 3], ['W', 1.2, 3, 0, 2.8, 0.05, DOOR],
    ...up(6, (k) => { const y = G + F * k; return [['A', 0.3, 2.5, y, y + 3.07, 0.04, WINDOW, 0, 1, k + 1], ['A', 2.6, 6.8, y, y + 3.07, 0.04, WINDOW, 0, 2, k + 1], ['A', 7.6, 9.9, y, y + 3.07, 0.04, WINDOW, 0, 1, k + 1], ['B', 0.7, 3, y, y + 3.07, 0.04, WINDOW, 0, 1, k + 1], ['B', 4.4, 7, y, y + 3.07, 0.04, WINDOW, 0, 1, k + 1], ['W', 7.8, 12.4, y, y + 3.07, 0.04, WINDOW, 0, 2, k + 1], ['W', 13.4, 18.4, y, y + 3.07, 0.04, WINDOW, 0, 2, k + 1]]; }),
  ],
  boxes: [
    ...up(6, (k) => { const y = G + F * (k + 1) - 0.2, z = y + (k === 5 ? 0.7 : 1.15); return [['A', 0, 7, y, z, 0, 1.4, BAND], ['B', 0, 7.88, y, z, 0, 1.4, BAND], ['W', 7.4, 21.09, y, z, 0, 1.4, BAND], ...(k < 5 ? [['A', 3.4, 5.6, y + 0.45, z + 0.1, 1.4, 1.75, 0xcac3b5], ['W', 16.6, 18.8, y + 0.45, z + 0.1, 1.4, 1.75, 0xcac3b5]] : [])]; }),
    ['A', 2.3, 6.6, 3.6, 4.6, 0, 0.6, BAND], ['W', 3, 21.09, 3.75, 4.6, 0, 0.6, BAND], ['B', 0, 7.88, 3.75, 4.5, 0, 0.55, BAND],
    ['A', 7, 7.7, -0.8, G, 0, 0.35, 0x9a948a], ['A', 10, 10.75, -0.8, G, 0, 0.35, 0x9a948a], ['A', 2.3, 6.8, -0.8, 0.9, 0, 0.3, 0x8e887d],
    ['W', 6, 20.9, 3.42, 3.56, 0, 1.6, 0x3b3d3c], ['B', 0.1, 7.7, 3.3, 3.42, 0, 2, 0x35332f],
    ['W', 7, 21, -0.8, 0.55, 1.5, 1.75, 0x8d867a], ['B', 0.2, 5, -0.8, 0.55, 1.8, 2.05, 0x8d867a], ['B', 6.3, 7.8, -0.8, 0.55, 1.8, 2.05, 0x8d867a],
    ...[0.2, 2.6, 5.1, 7.6].map((u) => ['B', u, u + 0.1, 0.5, 3.3, 1.85, 1.95, 0x2b2c2b]),
  ],
  rounds: [
    ...up(6, (k) => { const y = G + F * (k + 1) - 0.2, z = y + (k === 5 ? 0.7 : 1.15); return [['B', 0, 0, 1.4, y, z, BAND, -65, 0], ['B', 7.88, 0, 1.4, y, z, BAND, 0, 67]]; }),
    ['A', 0.3, 0.95, 0.27, -0.8, 7.2, SLATE], ['A', 2, 0.95, 0.27, -0.8, 7.2, SLATE], ['B', 0.7, 0.95, 0.27, -0.8, 7.2, SLATE], ['W', 17.6, 0.95, 0.27, -0.8, 7.2, SLATE],
  ],
  hedges: [['W', 7.2, 16, 1.62, 1], ['B', 0.3, 4.9, 1.92, 1.1]],
  boards: [
    ['W', 7, 16.6, 0.5, 3.4, 0.08, 'lights', 0.15], ['W', 6, 17, 2.95, 3.42, 1.62, 'stripes'], ['W', 17.2, 18.8, 1, 3.42, 1.62, 'stripes'],
    ...trail('W', 18.9, 5, 1.66, 'pink'), ...trail('B', 0.05, 5, 2.06, 'pink'), ...trail('B', 2.05, 11, 2.06, 'white'), ['A', 2.7, 5.4, 0, 0.75, 0.33, 'tag'],
  ],
  pictures: { lights: [600, 181, lights], stripes: [420, 40, stripes], pink: [60, 150, blossom(['#9c2079', '#b5358f', '#7d1a62'], 5)], white: [60, 150, blossom(['#d9dcc8', '#c3cbb0', '#e6e6d8'], 8)], tag: [250, 70, tag] },
  street: [['bush', 'B', 5.6, 1.9, 1.1], ['bush', 'W', 17, 2.1, 0.8], ['bush', 'W', 19, 2.1, 0.8], ...[0.6, 2.2, 3.8, 5.4, 7].map((u) => ['bollard', 'B', u, 3.4]), ...[1, 2.6, 4.2, 5.8].map((u) => ['bollard', 'A', u, 2.6])],
  glows: [['W', 12, 1.4, 5, 2, 2, 1.1], ['B', 3.8, 1.4, 4, 2.4, 2, 1]],
};

const CREAM = 0xd6cab0, PALE = 0xc6c1b4;
const cream = {
  name: 'rizari-georgiou cream', at: AT, seed: 28084, levels: 5, gf: 3.8, fh: 3, back: 0, first: 1, paint: CREAM, slab: [0.2, 0xcfc6b2], flats: { rail: 'bars', iron: PALE, cloth: 0xc2b69f }, worn: 0.25,
  ring: [[16.6, -25.8, 0], [18.9, -25.4, 2], [19.7, -21.6, 2], [27, -20.7, 2], [27.4, -16.2, 2], [29.3, -15.3, 2], [28.7, -6, 1], [14.2, -7.7, 1], [8.9, -23.9, 0]],
  frames: { V: { wall: 6 }, R: { wall: 7 } },
  storeys: { 6: [[0.5, 'blind'], [13.8, 'flats'], [14.6, 'blind']], 7: [[1, 'blind'], [7.4, 'flats'], [13.6, 'flats'], [17.04, 'blind']] },
  plain: [['V', 0, null, -0.8, 3.8, 0, 0xd2c6ab, 0.35], ['R', 0, null, -0.8, 3.8, 0, 0xc6bba3, 0.4]],
  panes: [['R', 0.3, 2.4, 0, 2.7, 0.05, DOOR], ['R', 6.1, 8.3, 0, 3, 0.04, WINDOW, 0, 1, 0], ['R', 10.7, 12.9, 0, 3, 0.04, WINDOW, 0, 1, 0], ...up(4, (k) => [['R', 14.4, 16.7, 3.8 + 3 * k, 6.77 + 3 * k, 0.04, WINDOW, 0, 1, k + 1]]), ['V', 7.2, 13.4, 16.3, 17.7, -1.96, BIG, OFFICE, 3, 5]],
  boxes: [
    ['V', 5.1, 8.8, 3.05, 3.2, 0, 0.75, 0xcfc8b8], ['V', 5.25, 5.45, -0.8, 3.05, 0, 0.35, 0xc9c0ab], ['V', 8.5, 8.7, -0.8, 3.05, 0, 0.35, 0xc9c0ab], ['V', 0, 14.6, 3.62, 3.78, 0, 0.12, 0xc9bfa8], ['R', 0, 17.04, 3.62, 3.78, 0, 0.12, 0xc9bfa8],
    ['V', 7, 13.6, 15.8, 18, -5, -2, 0xd0cabc], ['V', 0, 14.6, 15.62, 15.85, 0, 1.2, 0xcfc6b2], ['R', 0, 17.04, 15.62, 15.85, 0, 0.9, 0xcfc6b2],
    ['R', 0, 16.8, -0.8, 0.3, 3, 3.2, 0xb8b0a0],
  ],
  rails: [['V', 0, 14.6, 15.85, 0.9, 1.1, 'bars', PALE], ['R', 0, 17, 15.85, 0.9, 0.8, 'bars', PALE], ['R', 2.6, 16.8, 0.3, 1, 3.1, 'bars', 0xc4c2ba]],
  cloths: [['V', 0.7, 7, 6.7, 1.4, 0.7, 0xc2b69f], ['V', 7.1, 13.6, 6.7, 1.4, 0.7, 0xc2b69f], ['R', 7.6, 13.4, 12.7, 1.3, 0.7, 0xb9b1a0]],
  boards: [['V', 1.6, 2.85, 1.8, 3.35, 0.05, 'shutter'], ['V', 10.9, 12.3, 1.8, 3.35, 0.05, 'shutter'], ['V', 4.6, 4.95, 2.1, 3, 0.05, 'lattice'], ['V', 8.85, 9.2, 2.1, 3, 0.05, 'lattice'], ['V', 6.4, 8.3, 0, 2.85, 0.06, 'entrance'], ['V', 12.7, 13.4, 2.8, 3.35, 0.3, 'cooler'], ['V', 0.3, 0.95, 2.65, 2.98, 0.06, 'street'], ['R', 14.9, 16.2, 1.6, 3.1, 0.05, 'shutter'], ['R', 13.7, 14.4, 1.4, 1.95, 0.3, 'cooler']],
  pictures: { shutter: [130, 155, shutter], lattice: [40, 100, lattice], entrance: [200, 300, entrance], cooler: [80, 62, cooler], street: [130, 66, street] },
  street: [['clear', 'V', -1.7, 5.8, 1.5, 'tree'], ['clear', 'V', 17.3, 6, 1.5, 'tree'], ['clear', 'R', -1.7, 7.8, 1.5, 'tree'], ['plane', 'R', 2.4, 2, 1.3], ['plane', 'R', 6, 1.9, 1.2], ['mulberry', 'R', 10.6, 1.9, 0.8], ['mulberry', 'R', 13, 2, 0.8], ['bush', 'R', 15.4, 1.9, 1.3]],
};

const SAND = 0xc9c4b4, up2 = [6.9, 9.9, 12.9];
const palace = {
  name: 'rizari-georgiou palais', at: AT, seed: 10216, levels: 5, gf: 3.9, fh: 3, back: 0, first: 1, paint: SAND, slab: [0.2, 0xbfb7a4], flats: { rail: 'bars', iron: 0xb9b7ae, cloth: 0x2f6b4a },
  ring: [[-8.9, 45.7, 2], [-9.8, 42.4, 2], [-13.9, 43, 2], [-20.5, 49, 0], [-27.5, 40.9, 1], [-7.1, 23.7, 1], [-0.7, 26.1, 1], [3.9, 42, 0]],
  frames: { S: { wall: 4 }, C: { wall: 5 }, R: { wall: 6 } },
  storeys: { 4: [[4, 'blind'], [6, 'blind'], [13, 'flats'], [20, 'flats'], [26.68, 'flats']], 5: [[6.84, 'blind']], 6: [[0.3, 'blind'], [3.8, 'flats'], [6.4, 'blind'], [9, 'flats'], [11.5, 'blind'], [16.55, 'blind']] },
  plain: [['S', 0, null, -0.8, 3.9, 0, 0xbab4a4], ['C', 0, null, -0.8, 3.9, 0, 0xc3bdad], ['R', 0, null, -0.8, 3.9, 0, 0xc5bfaf]],
  panes: [
    ['R', 1.2, 3.4, 0, 3, 0.04, WINDOW, 0, 1, 0], ['R', 3.6, 5.9, 0, 3, 0.04, WINDOW, 0, 1, 0], ['R', 6.6, 8.4, 0, 3, 0.05, DOOR], ['R', 8.9, 11.2, 1.2, 3.2, 0.05, SHOP, OFFICE], ['R', 13.8, 15.5, 0, 2.7, 0.05, DOOR], ['C', 0.7, 1.9, 0, 2.7, 0.05, DOOR], ['C', 2.4, 4.7, 0.5, 2.8, 0.05, BIG, SMALL], ['S', 1, 3.2, 0, 3, 0.04, WINDOW, 0, 1, 0], ['S', 6, 7.6, 0, 2.7, 0.05, DOOR], ['S', 10, 15, 0, 3, 0.04, WINDOW, 0, 2, 0],
    ...up(4, (k) => { const y = 3.9 + 3 * k; return [['R', 4, 6.2, y, y + 2.97, 0.04, WINDOW, 0, 1, k + 1], ['R', 9.1, 11.3, y, y + 2.97, 0.04, WINDOW, 0, 1, k + 1], ['R', 11.8, 16.3, y, y + 2.97, 0.04, WINDOW, 0, 2, k + 1], ['C', 0.6, 2.9, y, y + 2.97, 0.04, WINDOW, 0, 1, k + 1], ['C', 3.8, 6.2, y, y + 2.97, 0.04, WINDOW, 0, 1, k + 1], ['S', 0.8, 3.1, y, y + 2.97, 0.04, WINDOW, 0, 1, k + 1]]; }),
  ],
  boxes: [
    ['C', 0, 6.84, 3.7, 4.95, 0, 1.2, 0x8f897c], ['R', 11.5, 16.55, 3.7, 4.95, 0, 1.2, 0x8f897c], ['S', 0, 4, 3.7, 4.95, 0, 1.2, 0x8f897c],
    ...up2.flatMap((y) => [['C', 0, 6.84, y - 0.2, y, 0, 1.2, 0xbfb7a4], ['R', 11.5, 16.55, y - 0.2, y, 0, 1.2, 0xbfb7a4], ['S', 0, 4, y - 0.2, y, 0, 1.2, 0xbfb7a4]]),
    ['C', 0, 6.84, 15.75, 16, 0, 1.2, 0xbfb7a4], ['R', 0, 16.55, 15.75, 16, 0, 1.2, 0xbfb7a4], ['S', 0, 26.6, 15.75, 16, 0, 1.2, 0xbfb7a4],
    ['C', 1.95, 2.35, -0.8, 3.7, 0, 0.3, 0xaaa28f], ['R', 15.9, 16.5, -0.8, 3.7, 0, 0.2, 0xaaa28f],
  ],
  rounds: [[3.7, 4.95, 0x8f897c], ...up2.map((y) => [y - 0.2, y, 0xbfb7a4]), [15.75, 16, 0xbfb7a4]].flatMap(([a, z, col]) => [['C', 0, 0, 1.2, a, z, col, -53, 0], ['C', 6.84, 0, 1.2, a, z, col, 0, 60.5]]),
  rails: [...[...up2, 16].flatMap((y) => [['C', -0.5, 7.4, y, 0.95, 1.1, 'bars', 0xb9b7ae], ['R', 11.5, 17, y, 0.95, 1.1, 'bars', 0xb9b7ae], ['S', -0.55, 4, y, 0.95, 1.1, 'bars', 0xb9b7ae]]), ['R', 3.7, 5.7, 0.8, 1, 0.3, 'bars', 0xb9b7ae]],
  cloths: [['R', 11.7, 16.3, 6.65, 1.3, 0.7, 0x2f7350]],
  boards: [['C', 0.7, 6.1, 3.75, 4.9, 1.23, 'palais'], ['R', 11.9, 15.8, 2.95, 3.5, 0.08, 'faint'], ['R', 12, 13.4, 1.2, 2.3, 0.07, 'blue']],
  pictures: { palais: [600, 128, palais], faint: [390, 55, faint], blue: [100, 78, (g, w, h) => { ground(g, w, h, '#20252c'), (g.fillStyle = '#2c5b93'), g.fillRect(w * 0.08, h * 0.1, w * 0.84, h * 0.8), (g.fillStyle = '#d08a45'), g.fillRect(w * 0.55, h * 0.3, w * 0.25, h * 0.35); }] },
  street: [['plane', 'R', 7.6, 2.8, 1.3], ['plane', 'R', 12.5, 2.8, 1.3], ['plane', 'R', 16.6, 2.8, 1.2], ...[1, 2.8, 4.6].map((u) => ['bollard', 'C', u, 2.8])],
  glows: [['C', 3.5, 1.2, 3, 2, 2, 0.8]],
};

const CONCRETE = 0x77736d;
const concrete = {
  name: 'rizari-georgiou concrete', at: AT, seed: 2028, levels: 4, gf: 4.2, fh: 3.2, back: 0, first: 1, paint: CONCRETE, slab: [0.25, 0x807c75], flats: { rail: 'wall', iron: 0x7d7972, cloth: false },
  ring: [[-31.4, 0.8, 1], [-20.8, 2.2, 0], [-22.4, 14.1, 2], [-26.4, 13.5, 2], [-26.7, 16.2, 2], [-31.5, 15.5, 2], [-31.2, 13.1, 2], [-32.9, 12.8, 0]],
  frames: { A: { wall: 0 } },
  storeys: { 0: [[0.4, 'blind'], [10.3, 'flats'], [10.69, 'blind']] },
  plain: [['A', 0, null, -0.8, 4.2, 0, 0x3f3c39]],
  panes: [['A', 1.9, 3.3, 0, 2.8, 0.05, DOOR], ['A', 7, 9.4, 1.2, 3.2, 0.05, BIG, OFFICE]],
  boxes: [...[0.05, 3.5, 6, 9.7].map((u) => ['A', u, u + 0.75, -0.8, 4.2, 0, 0.5, 0x8b867f]), ['A', 0, 10.69, 3.6, 4.2, 0, 0.55, CONCRETE], ['A', 0, 10.69, 13.7, 14.6, 0, 1.2, 0x7d7972]],
  boards: [], pictures: {},
  street: [['plane', 'A', 0.4, 1.9, 1], ['plane', 'A', 7.6, 1.9, 1]],
};

export const PORTRAITS = { '22_28': { 2024: gyros, 28084: cream, 10216: palace, 2028: concrete } };
