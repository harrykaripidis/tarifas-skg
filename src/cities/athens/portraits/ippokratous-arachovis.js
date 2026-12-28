// Ιπποκράτους with Αραχώβης in Νεάπολη. Measured on Mapillary 3116961065287120, 939756006716183, 1648417695512090, 142966401591918, 645348906633253, 1095289751329152, 292364853079555, 1185093742235215 (April 2022)
// and on 4768088843244659, 479995010206205, 1364723870658438 (November 2021) for what stands behind the trees. See src/world/portrait.js for what the numbers are.
// The map cuts a notch out of three of the four corners, where the arcades are; upstairs the photos show whole corners, so the rings here are closed and the shops stand on frames of their own further in.
import { BIG, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [265, -930];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const fade = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x + w * 0.4, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
const lattice = (g, x, y, w, h, step, col) => { g.save(), g.beginPath(), g.rect(x, y, w, h), g.clip(), (g.strokeStyle = col), (g.lineWidth = 1.6), g.beginPath(); for (let k = -h; k < w + h; k += step) g.moveTo(x + k, y), g.lineTo(x + k + h * 0.6, y + h), g.moveTo(x + k + h * 0.6, y), g.lineTo(x + k, y + h); g.stroke(), g.restore(); };
const scrawl = (g, r, x, y, w, h, col, thick) => { (g.strokeStyle = col), (g.lineWidth = thick), (g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y + h * r()); for (let k = 1; k <= 9; k++) g.quadraticCurveTo(x + (w * (k - r())) / 9, y + h * r() * 1.2, x + (w * k) / 9, y + h * r()); g.stroke(); };
const strokes = (g, r, x, y, w, h, col) => { (g.fillStyle = col); for (let k = x; k < x + w; k += h * 0.9) g.fillRect(k, y, h * (0.3 + 0.4 * r()), h * (0.7 + 0.3 * r())); };

const caged = (g, w, h) => { // the empty shop on the corner: brown frames behind a white lattice
  ground(g, w, h, '#4a3a30'), fade(g, 6, 6, w - 12, h - 12, '#6d716c', '#23211f'), (g.fillStyle = '#4a3428');
  for (const k of [0.33, 0.66]) g.fillRect(w * k - 3, 0, 7, h); g.fillRect(0, h * 0.3, w, 5), lattice(g, 5, 5, w - 10, h - 10, 17, 'rgba(226,218,204,.75)');
};
const door = (g, w, h) => { ground(g, w, h, '#d2c6ae'), (g.fillStyle = '#2b2420'), g.fillRect(w * 0.12, h * 0.07, w * 0.76, h); for (const k of [0.15, 0.52]) lattice(g, w * k, h * 0.2, w * 0.33, h * 0.62, 15, '#ddd6c8'), (g.strokeStyle = '#5b4636'), (g.lineWidth = 4), g.strokeRect(w * k, h * 0.1, w * 0.33, h * 0.88); };
const tobacco = (g, w, h) => { // dark red frame, dim inside, notices on the glass
  ground(g, w, h, '#5a1420'), fade(g, w * 0.05, h * 0.06, w * 0.44, h * 0.9, '#3a1c22', '#120d10'), fade(g, w * 0.53, h * 0.06, w * 0.42, h * 0.9, '#43222a', '#150e11'); const r = dice(8);
  for (let k = 0; k < 26; k++) (g.fillStyle = ['#a33a34', '#c9bda4', '#486a86', '#b58a3a'][k % 4]), g.fillRect(w * (0.56 + 0.34 * r()), h * (0.42 + 0.11 * (k % 4)), 11, 8);
  (g.fillStyle = '#e4e2da'), g.fillRect(w * 0.37, h * 0.33, w * 0.08, h * 0.1), g.fillRect(w * 0.38, h * 0.55, w * 0.07, h * 0.12), (g.fillStyle = '#c33830'), g.fillRect(w * 0.37, h * 0.4, w * 0.08, 5);
};
const goods = (g, w, h) => { ground(g, w, h, '#e9e5da'); for (const [t, y] of [['ΤΣΙΓΑΡΑ', 0.16], ['ΨΙΛΙΚΑ', 0.39], ['ΧΑΡΤΟΣΗΜΑ', 0.85]]) says(g, t, w / 2, h * y, w * 0.88, 'plain', h * 0.17, '#35322e'); strokes(g, dice(3), w * 0.09, h * 0.56, w * 0.8, h * 0.13, '#35322e'); };
const papers = (g, w, h) => { ground(g, w, h, '#a89c86'); const r = dice(23); for (let y = 0; y < 5; y++) for (let x = 0; x < 3; x++) (g.fillStyle = ['#e0dccf', '#cfc9ba', '#d9d2bd'][(x + y) % 3]), g.fillRect((x * w) / 3 + 2, (y * h) / 5 + 2, w / 3 - 4, h / 5 - 4), (g.fillStyle = r() > 0.5 ? '#b43a30' : '#4b5866'), g.fillRect((x * w) / 3 + 4, (y * h) / 5 + 4, w / 3 - 9, 4), (g.fillStyle = '#8b8880'), g.fillRect((x * w) / 3 + 4, (y * h) / 5 + 12, w / 4, h / 14); };
const tags = (g, w, h) => { const r = dice(41); ground(g, w, h, '#a59680'), (g.fillStyle = 'rgba(50,42,34,.22)'), g.fillRect(0, h * 0.7, w, h * 0.3);
  for (let k = 0; k < 5; k++) (g.fillStyle = k % 2 ? '#8d83c4' : '#6fa7cc'), g.beginPath(), g.moveTo(w * (0.04 + 0.065 * k), h * (0.12 + 0.1 * (k % 2))), g.lineTo(w * (0.11 + 0.065 * k), h * 0.2), g.lineTo(w * (0.095 + 0.065 * k), h * 0.5), g.lineTo(w * (0.12 + 0.065 * k), h * 0.9), g.lineTo(w * (0.03 + 0.065 * k), h * (0.82 - 0.1 * (k % 2))), g.closePath(), g.fill(), (g.strokeStyle = '#2f2b4a'), (g.lineWidth = 3), g.stroke(), scrawl(g, r, w * (0.045 + 0.065 * k), h * 0.3, w * 0.05, h * 0.4, '#2f2b4a', 2);
  scrawl(g, r, w * 0.52, h * 0.15, w * 0.44, h * 0.6, '#ddd8d0', 11), scrawl(g, r, w * 0.52, h * 0.15, w * 0.44, h * 0.6, '#1f1d1d', 5); };
const scribbles = (g, w, h) => { const r = dice(77); ground(g, w, h, '#7c6750'); for (let k = 0; k < 5; k++) scrawl(g, r, w * (0.03 + 0.19 * k), h * (0.1 + 0.3 * r()), w * 0.17, h * 0.45, k === 1 ? '#a3242c' : '#2a2422', k === 1 ? 5 : 2.5); };
const redTag = (g, w, h) => { ground(g, w, h, '#b09a7a'), scrawl(g, dice(12), w * 0.1, h * 0.05, w * 0.8, h * 0.45, '#a02440', 6), (g.fillStyle = '#e8d936'), g.fillRect(w * 0.12, h * 0.5, w * 0.6, h * 0.36), strokes(g, dice(6), w * 0.2, h * 0.6, w * 0.4, h * 0.08, '#4a4520'); };
const slats = (col, dark) => (g, w, h) => { ground(g, w, h, col), (g.fillStyle = dark); for (let y = 2; y < h; y += 7) g.fillRect(0, y, w, 2.5); };

const BROWN = 0xa2866a, SOOTY = 0x7a6954, STONE = 0xb8a88c;
const TOPS = [0, 1, 2, 3].map((k) => 4.2 + 3.05 * k);
/** A window with a frame of plaster round it. */
const framed = (f, u0, u1, y0, y1) => [[f, u0 - 0.14, u1 + 0.14, y0 - 0.16, y0 - 0.02, 0, 0.16, 0x86705a], [f, u0 - 0.14, u1 + 0.14, y1 + 0.02, y1 + 0.14, 0, 0.08, 0x86705a]];
const brown = {
  name: 'ippokratous-arachovis brown', at: AT, seed: 4917, levels: 6, gf: 4.2, fh: 3.05, back: 1, first: 1, paint: BROWN, slab: [0.22, 0x8f7a62], worn: 0.5, flats: { rail: 'bars', iron: 0xbdb5a6, cloth: false },
  ring: [[1.9, -6.5, 1], [-5.7, -17.8, 2], [4.3, -24.8, 0], [12, -13, 1]],
  // S is the low old house next door, which the map has in one with this one
  frames: { W: { wall: 0 }, N: { wall: 3 }, S: { wall: 0, from: [-4.62, 0], to: [0, 0] } },
  storeys: { 0: [[1.4, 'blind'], [5, 'flats'], [9.3, 'blind'], [13.3, 'flats'], [13.62, 'blind']], 3: [[4, 'blind'], [7.4, 'flats'], [12.02, 'blind']] },
  plain: [['W', 0, 4.3, -0.8, 4.2, 0, SOOTY, 0.85], ['W', 4.3, null, -0.8, 4.2, 0, 0xab9470, 0.5], ['N', 0, null, -0.8, 4.2, 0, 0xb39c78, 0.4]],
  panes: [
    ...TOPS.flatMap((y, k) => [['N', 1.25, 3.95, y, y + 3.03, 0.04, WINDOW, 0, 1, k + 1], ['N', 8.1, 10.9, y, y + 3.03, 0.04, WINDOW, 0, 1, k + 1], ['W', 5.1, 9.2, y, y + 3.03, 0.04, WINDOW, 0, 2, k + 1]]),
    ['W', 1.8, 3.4, 2.75, 3.95, 0.04, BIG, OFFICE, 2], ['W', 0.25, 1.35, 0, 2.05, 0.05, DOOR], ['S', 0.1, 0.9, 0, 1.9, 0.04, DOOR], ['S', 1.2, 3.2, 5.8, 7.3, 0.04, BIG, OFFICE, 2],
  ],
  boxes: [
    ['S', 0, 4.6, -0.8, 8.9, -11, 0, 0x74695b], ['S', 0, 4.6, 8.9, 9.1, -11, 0.2, 0x8a7d6b], ['S', 0.5, 4, 9.1, 11, -5, -1.8, 0x4c4a48], ['S', 4.5, 4.6, -0.6, 8.9, 0, 0.12, 0x5e564c],
    ...TOPS.flatMap((y) => [...framed('N', 2.05, 3.2, y + 0.95, y + 2.35), ...framed('N', 8.9, 10.1, y + 0.95, y + 2.35), ...framed('W', 5.7, 8.1, y + 0.95, y + 2.35)]),
    ...framed('W', 1.8, 3.4, 2.75, 3.95), ...framed('S', 0.5, 2.7, 2.55, 4), ...framed('S', 1.2, 3.2, 5.8, 7.3),
    ['W', 0.05, 3.3, 2.08, 2.25, 0, 0.12, 0xc9c2b2], ['W', 1.42, 1.56, -0.4, 2.08, 0, 0.12, 0xc9c2b2], ['W', 3.15, 3.3, -0.4, 2.08, 0, 0.12, 0xc9c2b2],
    ['N', 0, 7, 3.98, 4.18, 0, 0.18, 0x8f7a62], ['N', 5.1, 5.6, -0.8, 3.3, 0, 0.16, STONE], ['N', 7.55, 7.75, -0.8, 3.3, 0, 0.16, STONE], ['N', 5, 7.8, 3.3, 3.48, 0, 0.26, STONE], ['N', 1.1, 1.3, -0.4, 3.2, 0, 0.1, 0xcfc4ac],
    ['N', 1.25, 3.9, 3.52, 3.94, 0, 0.3, 0xdfe1e2], ['W', 9.6, 12.6, 3.66, 4.1, 0, 0.3, 0xdfe1e2], ['W', 9.15, 9.58, 3.66, 4.1, 0, 0.3, 0x2b3d86],
    ['N', 11, 11.85, 2.72, 3.22, 0.02, 0.4, 0xd5d3cb], ['W', 0.5, 1.35, 2.85, 3.4, 0.02, 0.4, 0xd5d3cb], ['S', -0.6, 0.2, 3, 3.55, 0.02, 0.4, 0xd5d3cb], ['N', 10.3, 11, 8.3, 8.8, 0.02, 0.38, 0xd5d3cb], ['W', 6.3, 7.1, 14.1, 14.6, 0.02, 0.38, 0xd5d3cb],
    ['N', 11.86, 11.98, -0.6, 16.4, 0, 0.12, 0x9b958a],
  ],
  cloths: [['N', 7.25, 11.95, 3.92, 1.35, 1.15, 0xa9d0e4], ['N', 1.3, 3.95, 3.45, 1.05, 0.95, 0xcfc6b4], ['W', 8.6, 12.2, 3.6, 0.8, 0.55, 0xc4b9a4]],
  boards: [
    ['N', 1.32, 3.75, 0.45, 3.15, 0.06, 'caged'], ['W', 4.8, 8.1, 1.25, 3.6, 0.06, 'caged'], ['W', 9.1, 12.6, 1.25, 3.5, 0.06, 'caged'], ['N', 5.62, 7.53, 0, 3.28, 0.06, 'door'],
    ['N', 8.35, 10.75, 0.1, 3.15, 0.06, 'tobacco', 0.16], ['N', 7.82, 8.3, 2.05, 2.85, 0.06, 'goods'], ['N', 10.95, 11.5, 1.85, 2.65, 0.06, 'goods'], ['N', 7.8, 8.33, 0.6, 1.95, 0.06, 'papers'], ['N', 11, 11.4, 1.2, 1.75, 0.06, 'papers'],
    ['N', 0.12, 1.05, 0.7, 2.5, 0.05, 'redTag'], ['W', 4.4, 12.9, 0, 1.2, 0.06, 'tags'], ['W', 1.6, 4.3, 2.28, 2.58, 0.05, 'scribbles'], ['S', 0.95, 4.4, 1.95, 2.35, 0.05, 'scribbles'],
    ['S', 0.5, 2.7, 2.55, 4, 0.05, 'blind'], ['S', 1.1, 2.9, 0, 1.85, 0.05, 'red'], ['W', 1.6, 3.12, 0.2, 2.05, 0.05, 'dark'],
    ['N', 0.1, 0.85, 3.05, 3.4, 0.06, 'street', 0], ['W', 3.65, 4.25, 3, 3.35, 0.06, 'street', 0],
  ],
  pictures: {
    caged: [300, 290, caged], door: [180, 300, door], tobacco: [290, 366, tobacco], goods: [110, 160, goods], papers: [90, 200, papers], tags: [690, 98, tags], scribbles: [330, 40, scribbles], redTag: [100, 190, redTag],
    blind: [130, 90, slats('#6d5b4a', '#443a30')], red: [110, 110, slats('#7c2f2a', '#4d1f1c')], dark: [90, 110, slats('#3a3532', '#1e1c1b')],
    street: [90, 46, (g, w, h) => { ground(g, w, h, '#2f5d94'), says(g, 'ΟΔΟΣ', w / 2, h * 0.28, w * 0.5, 'plain', 11, '#e6ecf2'), strokes(g, dice(5), w * 0.12, h * 0.52, w * 0.74, h * 0.26, '#e6ecf2'); }],
  },
  glows: [['N', 9.5, 1.2, 2.6, 2, 1.8, 0.8]],
  street: [['bollard', 'N', 4.4, 1.6], ['bollard', 'N', 0.6, 1.6]],
};

const MARBLE = 0x4a4a4c, PALE = 0xb7a992;
const locks = (g, w, h) => { // keys on boards behind glass, with the box of the lattice above
  ground(g, w, h, '#272524'), fade(g, 5, h * 0.24, w - 10, h * 0.72, '#3d3731', '#141212'); const r = dice(31);
  for (let k = 0; k < 70; k++) (g.fillStyle = ['#c8b27a', '#a8372f', '#b9bcbd', '#3f5f74', '#d9d3c4'][k % 5]), g.fillRect(w * (0.05 + 0.88 * r()), h * (0.32 + 0.1 * (k % 6)), 7, 11);
  lattice(g, 0, 0, w, h * 0.2, 12, '#8d8a84'), (g.fillStyle = '#8f9294'); for (const k of [0, 0.32, 0.64, 0.985]) g.fillRect(w * k, h * 0.2, 6, h * 0.8);
};
const keySign = (g, w, h) => { ground(g, w, h, '#ece8df'), says(g, 'KEY Service', w * 0.25, h * 0.38, w * 0.42, 'slab', h * 0.56, '#b3262b'), (g.fillStyle = '#b3262b'), g.fillRect(w * 0.52, 0, w * 0.48, h), strokes(g, dice(9), w * 0.05, h * 0.74, w * 0.4, h * 0.13, '#3b3a3a'), strokes(g, dice(15), w * 0.57, h * 0.3, w * 0.38, h * 0.32, '#f1dfd8'); };
const lockSign = (g, w, h) => { ground(g, w, h, '#ece8df'), says(g, 'ΚΛΕΙΔΑΡΑΣ', w * 0.5, h * 0.36, w * 0.8, 'slab', h * 0.56, '#b3262b'), says(g, 'Professional Locksmith', w * 0.5, h * 0.8, w * 0.75, 'plain', h * 0.24, '#33302f'); };
const veined = (g, w, h) => { ground(g, w, h, '#4a4a4c'); const r = dice(19); for (let k = 0; k < 9; k++) scrawl(g, r, 0, h * r(), w, h * 0.12, k % 2 ? 'rgba(150,152,165,.35)' : 'rgba(25,25,32,.4)', 2); scrawl(g, r, w * 0.15, h * 0.5, w * 0.6, h * 0.12, '#c9c9c9', 2), (g.fillStyle = '#d8d3c6'), g.fillRect(w * 0.25, h * 0.3, w * 0.4, h * 0.1); };
const keys = {
  name: 'ippokratous-arachovis keys', at: AT, seed: 21094, levels: 6, gf: 4.9, fh: 3.05, back: 0, first: 1, paint: 0xa99b86, slab: [0.36, 0xbcae98], flats: { rail: 'wall', iron: 0x7b7f8c, cloth: false },
  ring: [[7.2, 0.4, 1], [23.2, -9.8, 0], [28.4, -1.6, 2], [19.6, 3.4, 2], [22.5, 7.9, 0], [14.9, 12.7, 1]],
  frames: { I: { wall: 0 }, R: { wall: 5 }, A: { wall: 0, from: [0, -3.5], to: [15.97, -3.5] }, B: { wall: 5, from: [3.5, -3], to: [14.5, -3] }, end: { wall: 0, from: [0, 0], to: [0, -3.5] }, far: { wall: 5, from: [14.5, -3], to: [14.5, 0] } },
  storeys: { 0: [[9.4, 'flats'], [18.97, 'flats']], 5: [[14.5, 'flats']] },
  plain: [['A', 0, null, -0.8, 4.9, 0, 0x57524c], ['B', 0, null, -0.8, 4.9, 0, 0x5a5650], ['end', 0, null, -0.8, 4.9, 0, 0x8d8474], ['far', 0, null, -0.8, 4.9, 0, 0x8d8474]],
  panes: [['A', 0.5, 2.6, 0, 2.7, 0.05, DOOR], ['A', 3.2, 5.6, 0.1, 2.9, 0.05, SHOP, SMALL], ['A', 5.9, 8.4, 0.1, 2.9, 0.05, SHOP, OFFICE], ['B', 4.1, 5.8, 0, 2.8, 0.05, DOOR]],
  boxes: [
    ...[[0.7, 1.7], [8.3, 9.1], [16.2, 17]].map(([a, z]) => ['I', a, z, -0.8, 4.9, -0.7, -0.02, MARBLE]), ...[[0.1, 1], [4.9, 5.4], [9, 9.9], [13.4, 14.3]].map(([a, z]) => ['R', a, z, -0.8, 4.9, -0.9, -0.02, MARBLE]),
    ['I', 0, 18.97, 4.5, 4.9, -0.35, 0, PALE], ['R', 0, 14.5, 4.5, 4.9, -0.35, 0, PALE], ['R', 9.9, 13.4, -0.8, 3.6, -0.5, -0.3, 0xa79c8c], ['B', 6.2, 7.6, -0.6, 1.1, 0, 0.9, 0x6b665f],
    ['A', 3, 8.5, 2.95, 3.35, 0, 0.12, 0x8c4a40], ['B', 3, 3.75, 2.75, 3.3, 0.02, 0.4, 0xd5d3cb],
    ['I', 17.4, 17.95, 0.4, 1.45, 0.9, 1.35, 0xc9a21c], ['I', 17.6, 17.75, -0.5, 0.4, 1.05, 1.2, 0x55534c],
    ['I', 0, 18.97, 20.15, 20.5, 0, 1.1, PALE], ['R', 0, 14.5, 20.16, 20.49, 0, 1.1, PALE],
  ],
  floors: [['I', [[0, 0], [18.97, 0], [18.97, -3.6], [0, -3.6]], 4.88, false, 0x9c9384], ['R', [[3.4, 0], [14.5, 0], [14.5, -3.1], [3.4, -3.1]], 4.87, false, 0x9c9384]],
  boards: [
    ['A', 8.7, 12.2, 0.05, 4.4, 0.06, 'locks', 0.15], ['A', 12.3, 15.92, 0.05, 4.4, 0.06, 'locks', 0.15], ['B', 0.05, 3, 0.05, 4.4, 0.06, 'locks', 0.15], ['A', 8.7, 12.2, 2.95, 3.45, 0.14, 'keySign', 0.35], ['A', 12.3, 15.92, 2.95, 3.45, 0.14, 'lockSign', 0.35], ['B', 0.05, 3, 2.95, 3.45, 0.14, 'keySign', 0.35],
    ['R', 0.1, 1, 0, 3.6, 0.01, 'veined'], ['R', 9, 9.9, 0, 3.6, 0.01, 'veined'], ['I', 16.2, 17, 0, 3.6, 0.01, 'veined'], ['I', 8.3, 9.1, 0, 3.6, 0.01, 'veined'],
  ],
  pictures: { locks: [330, 400, locks], keySign: [400, 57, keySign], lockSign: [400, 57, lockSign], veined: [90, 360, veined] },
  glows: [['A', 12, 1.3, 3, 4, 2, 1.1], ['B', 1.6, 1.2, 3, 2.6, 1.8, 1]],
  street: [['orange', 'I', 1, 1.9, 1.2], ['mulberry', 'I', 5, 1.9, 0.8], ['mulberry', 'I', 9.8, 1.9, 0.8], ['mulberry', 'I', 14, 1.9, 0.8], ['cabinet', 'R', 2, 0.7], ['cabinet', 'R', 3.4, 0.7], ['bollard', 'R', 0.4, 1.5]],
};

const CONCRETE = 0x94806a, SLATE = 0x424844;
const FLOORS = [0, 1, 2, 3].map((k) => 5.6 + 3.3 * k);
/** A storey of the office house: strip of windows deep between two shelves, with fins across. */
const finned = (f, u0, u1, n) => FLOORS.flatMap((y) => [[f, u0, u1, y - 0.08, y + 0.7, 0, 0.85, CONCRETE], [f, u0, u1, y + 2.75, y + 2.98, 0, 0.6, 0x85776a], ...Array.from({ length: n + 1 }, (_, k) => { const u = u0 + ((u1 - u0 - 0.16) * k) / n; return [f, u, u + 0.16, y + 0.7, y + 2.75, 0, 0.55, 0xa39483]; })]);
const shell = (g, w, h) => { ground(g, w, h, '#1b1d1d'), (g.strokeStyle = '#8f8266'), (g.lineWidth = 7), g.strokeRect(4, 4, w - 8, h), g.beginPath(), g.moveTo(w / 2, 0), g.lineTo(w / 2, h), g.stroke(), (g.strokeStyle = '#a98244'), (g.lineWidth = 4); for (let k = 0; k <= 10; k++) g.beginPath(), g.moveTo(w / 2, h * 0.7), g.lineTo(w / 2 + Math.cos((Math.PI * k) / 10) * w * 0.33, h * 0.7 - Math.sin((Math.PI * k) / 10) * w * 0.4), g.stroke(); g.beginPath(), g.ellipse(w / 2, h * 0.7, w * 0.34, w * 0.41, 0, Math.PI, 0), g.stroke(); };
const led = (g, w, h) => { ground(g, w, h, '#d9d3dc'); const r = dice(29); for (let k = 0; k < 26; k++) (g.fillStyle = ['#e0202c', '#f1eef2', '#8c1530', '#2b1c38'][k % 4]), g.beginPath(), g.ellipse(w * r(), h * r(), w * 0.17 * r() + 6, h * 0.08, 3 * r(), 0, 7), g.fill(); (g.fillStyle = 'rgba(20,10,20,.25)'); for (let y = 0; y < h; y += 4) g.fillRect(0, y, w, 1); };
const office = {
  name: 'ippokratous-arachovis office', at: AT, seed: 6897, levels: 5, gf: 5.6, fh: 3.3, back: 0, first: 9, paint: 0x8c7c6b, slab: [0.2, CONCRETE], worn: 0.3,
  ring: [[-18.7, -20.3, 1], [-8.2, -3.9, 1], [-18.7, 3.1, 0], [-29.1, -13.3, 0]],
  frames: { C: { wall: 0 }, O: { wall: 1 }, A: { wall: 1, from: [0, -3.4], to: [9.2, -3.4] }, B: { wall: 0, from: [3.4, -3.4], to: [19.47, -3.4] }, end: { wall: 1, from: [0, 0], to: [0, -3.4] }, far: { wall: 0, from: [19.47, -3.4], to: [19.47, 0] } },
  storeys: { 0: [[19.47, 'blind']], 1: [[12.62, 'blind']] },
  plain: [['A', 0, null, -0.8, 5.6, 0, 0x2f3331], ['B', 0, null, -0.8, 5.6, 0, 0x2f3331], ['end', 0, null, -0.8, 5.6, 0, 0x6b665d], ['far', 0, null, -0.8, 5.6, 0, 0x6b665d]],
  panes: [...FLOORS.flatMap((y, k) => [['O', 1.1, 12.5, y + 0.7, y + 2.75, 0.04, BIG, OFFICE, 9, k + 1], ['C', 7, 9, y + 0.7, y + 2.75, 0.04, BIG, OFFICE, 2, k + 1], ['C', 11, 19.3, y + 0.7, y + 2.75, 0.04, BIG, OFFICE, 7, k + 1]]), ['A', 1, 4.2, 0.1, 3, 0.05, BIG, OFFICE, 2], ['B', 5, 9, 0.1, 3, 0.05, BIG, OFFICE, 3]],
  boxes: [
    ...finned('O', 1.05, 12.6, 9), ...finned('C', 6.9, 9.1, 2), ...finned('C', 10.9, 19.4, 7),
    ['O', 0, 1, 5.6, 19.4, 0, 0.35, 0xb1a694], ['O', 1.05, 12.6, 18.8, 19.5, 0, 0.85, CONCRETE], ['O', 1.05, 12.6, 19.9, 20.9, -0.6, -0.3, 0x86735f], ['C', 0, 19.4, 18.81, 19.49, -0.1, 0.3, CONCRETE],
    ['O', 0, 0.8, -0.8, 5.6, -0.8, 0, 0xaaa294], ...[1.1, 4.5, 8.3, 11.8].map((u) => ['O', u, u + 0.75, -0.8, 5.6, -0.75, 0, SLATE]), ...[4.6, 8.8, 13, 18.5].map((u) => ['C', u, u + 0.75, -0.8, 5.6, -0.75, 0, SLATE]),
    ['O', 0, 12.62, 5, 5.55, -0.4, 0.02, CONCRETE], ['C', 0, 19.47, 5, 5.54, -0.4, 0.02, CONCRETE],
    ...[[3.9, 15.8], [5.1, 15.8], [4.4, 12.4], [8.8, 12.2], [7.6, 9.2], [11.6, 9.2], [11.3, 15.9]].map(([u, y]) => ['O', u, u + 0.85, y + 0.6, y + 1.35, 0.6, 1.1, 0xd2cfc6]),
  ],
  floors: [['O', [[0, 0], [12.62, 0], [12.62, -3.5], [0, -3.5]], 5.58, false, 0x4c4f4a], ['C', [[3.4, 0], [19.47, 0], [19.47, -3.5], [3.4, -3.5]], 5.57, false, 0x4c4f4a]],
  boards: [['A', 5, 7, 0, 2.8, 0.06, 'shell', 0.12], ['A', 5.5, 6.7, 3.2, 3.75, 0.08, 'logo', 0.3], ['A', 7.5, 8.6, 1.4, 2.9, 0.08, 'led', 0.9], ['B', 1.2, 2.3, 1.4, 2.9, 0.08, 'led', 0.9], ['B', 2.6, 4.7, 3.2, 3.7, 0.08, 'ticker', 0.8]],
  pictures: {
    shell: [180, 250, shell], led: [130, 176, led], logo: [130, 60, (g, w, h) => { ground(g, w, h, '#8d7a55'), (g.strokeStyle = '#2b36c0'), (g.lineWidth = 5), g.beginPath(), g.arc(w / 2, h * 0.3, h * 0.17, 0, 7), g.stroke(), strokes(g, dice(7), w * 0.14, h * 0.62, w * 0.7, h * 0.2, '#2b36c0'); }],
    ticker: [230, 55, (g, w, h) => { ground(g, w, h, '#1a0c10'), (g.fillStyle = '#c9525e'), g.fillRect(0, 0, w, h * 0.55), strokes(g, dice(13), w * 0.06, h * 0.12, w * 0.85, h * 0.3, '#f6e4e6'), strokes(g, dice(14), w * 0.04, h * 0.68, w * 0.9, h * 0.22, '#e8803a'); }],
  },
  glows: [['A', 8, 1.2, 2.4, 1.6, 1.8, 0.9]],
  street: [['orange', 'O', 3.7, 2.2, 1.2], ['mulberry', 'O', 10, 2.2, 0.6], ['bollard', 'O', 12.4, 1.8]],
};

const SAND = 0xb7a386;
const view = (g, x, y, w, h, a, b, seed) => { const r = dice(seed); fade(g, x, y, w, h, a, b); for (let k = 0; k < 12; k++) (g.fillStyle = ['#e7c65a', '#d8683a', '#f0eadb', '#2d4f77'][k % 4]), g.fillRect(x + w * 0.85 * r(), y + h * (0.45 + 0.4 * r()), w * 0.12, h * 0.09); (g.strokeStyle = '#cdbb93'), (g.lineWidth = 3), g.strokeRect(x, y, w, h); };
const pictures = (g, w, h) => { // the shop of paintings hangs its goods out on the panes
  ground(g, w, h, '#1f1d1b'), fade(g, w * 0.02, h * 0.05, w * 0.96, h * 0.9, '#3a3631', '#171514'), (g.fillStyle = '#4c4741'); for (const k of [0.25, 0.5, 0.75]) g.fillRect(w * k, 0, 6, h);
  view(g, w * 0.03, h * 0.35, w * 0.18, h * 0.26, '#4aa3d0', '#c9d9d2', 3), view(g, w * 0.04, h * 0.66, w * 0.15, h * 0.28, '#7a4a32', '#2a2030', 5), view(g, w * 0.31, h * 0.12, w * 0.16, h * 0.42, '#8a8172', '#3a3430', 7), view(g, w * 0.55, h * 0.1, w * 0.15, h * 0.5, '#e09022', '#5a2417', 11), view(g, w * 0.79, h * 0.5, w * 0.14, h * 0.44, '#cfcac0', '#8a4a44', 17);
};
const frameSign = (g, w, h) => { ground(g, w, h, '#a89d8c'), strokes(g, dice(21), w * 0.3, h * 0.12, w * 0.42, h * 0.38, '#34465e'), says(g, 'ΠΙΝΑΚΩΝ', w * 0.38, h * 0.76, w * 0.3, 'plain', h * 0.36, '#a8322c'), strokes(g, dice(22), w * 0.58, h * 0.62, w * 0.26, h * 0.28, '#a8322c'); };
const RISE = [0, 1, 2, 3, 4].map((k) => 5.9 + 3 * k);
const sand = {
  name: 'ippokratous-arachovis sand', at: AT, seed: 21114, levels: 6, gf: 5.9, fh: 3, back: 0, first: 1, paint: SAND, slab: [0.2, 0xc4b69c], flats: { rail: 'glass', iron: 0xa3c0b4, cloth: false },
  ring: [[0.5, 4.2, 1], [9.9, 18.9, 0], [2.3, 23.8, 2], [-1.9, 17.2, 2], [-3.5, 18.2, 0], [-8.7, 10, 1]],
  frames: { Y: { wall: 0 }, P: { wall: 5 }, A: { wall: 5, from: [3, -3], to: [10.88, -3] }, B: { wall: 0, from: [0, -3], to: [14.45, -3] }, end: { wall: 5, from: [10.88, -3], to: [10.88, 0] }, far: { wall: 0, from: [0, 0], to: [0, -3] } },
  storeys: { 0: [[4.8, 'flats'], [9.6, 'flats'], [17.45, 'blind']], 5: [[4.7, 'blind'], [9.4, 'flats'], [10.88, 'blind']] },
  plain: [['A', 0, null, -0.8, 5.9, 0, 0x4a453f], ['B', 0, null, -0.8, 5.9, 0, 0x57524a], ['end', 0, null, -0.8, 5.9, 0, SAND], ['far', 0, null, -0.8, 5.9, 0, SAND]],
  panes: [...RISE.map((y, k) => ['P', 1.4, 4.2, y, y + 2.98, 0.04, WINDOW, 0, 1, k + 1]), ['B', 1, 4.4, 0.1, 2.8, 0.05, BIG, OFFICE, 2], ['B', 6, 8, 0, 2.6, 0.05, DOOR], ['B', 9.5, 13.6, 0.1, 2.8, 0.05, BIG, SMALL, 3]],
  boxes: [
    ['P', 0.7, 1.35, 5.95, 20.8, 0, 0.05, 0x7f8a98], ['P', 0, 0.8, -0.8, 5.9, -0.7, 0, SAND], ['P', 4.1, 4.9, -0.8, 5.9, -0.7, 0, SAND], ['P', 9.5, 10.88, -0.8, 5.9, -0.7, 0, 0x9d9079], ['P', 0, 10.88, 5.35, 5.9, -0.35, 0, SAND],
    ...[0.2, 5.4, 10.8].map((u) => ['Y', u, u + 0.75, -0.8, 5.9, -0.7, 0, SAND]), ['Y', 0, 17.45, 5.35, 5.9, -0.35, 0, SAND], ['P', 0, 10.88, 20.7, 21.05, 0, 0.7, 0xc4b69c], ['Y', 0, 17.45, 20.71, 21.04, 0, 0.5, 0xc4b69c],
    ['A', 0, 7.88, 3.55, 3.7, 0, 0.6, 0x8b8172], ['B', 0, 14.4, 3.55, 3.7, 0, 0.6, 0x8b8172],
  ],
  rails: [['A', 0, 7.88, 3.7, 0.85, 0.55, 'bars', 0x4b4a47], ['B', 0, 14.4, 3.7, 0.85, 0.55, 'bars', 0x4b4a47], ...RISE.map((y) => ['P', 1.75, 3.75, y + 0.15, 0.85, 0.14, 'bars', 0x55565a])],
  floors: [['P', [[0, 0], [10.88, 0], [10.88, -3.1], [0, -3.1]], 5.88, false, 0x8f826d], ['Y', [[0, 0], [14.5, 0], [14.5, -3.1], [0, -3.1]], 5.87, false, 0x8f826d]],
  boards: [['A', 0.1, 6.6, 0, 2.75, 0.06, 'pictures', 0.12], ['A', 0.1, 6.6, 2.78, 3.5, 0.63, 'frameSign'], ['P', 4.15, 4.85, 1.4, 2.7, 0.03, 'hung'], ['P', 9.7, 10.7, 0.3, 1.7, 0.03, 'sheet']],
  pictures: { pictures: [600, 254, pictures], frameSign: [560, 62, frameSign], hung: [70, 130, (g, w, h) => view(g, 2, 2, w - 4, h - 4, '#e09022', '#5a2417', 11)], sheet: [90, 126, (g, w, h) => view(g, 2, 2, w - 4, h - 4, '#d6d2c8', '#8a5a52', 17)] },
  glows: [['A', 3.3, 1.2, 2.8, 3, 1.9, 1]],
  street: [['orange', 'P', 10, 2, 1.3], ['orange', 'P', 13.5, 2, 1.3], ['bush', 'P', 11.8, 2, 0.9]],
};

const GREY = 0x8d8072;
const arcade = (g, w, h) => { ground(g, w, h, '#3a3734'); (g.fillStyle = '#b9cfc4'), g.fillRect(0, h * 0.62, w * 0.36, h * 0.38), (g.fillStyle = '#7a2a28'), g.fillRect(0, h * 0.42, w * 0.36, h * 0.07), fade(g, w * 0.02, h * 0.5, w * 0.32, h * 0.12, '#55504a', '#262322'); fade(g, w * 0.42, h * 0.25, w * 0.13, h * 0.7, '#2f3a48', '#15181c'), (g.strokeStyle = '#d5d2ca'), (g.lineWidth = 5), g.strokeRect(w * 0.6, h * 0.22, w * 0.15, h * 0.8), lattice(g, w * 0.61, h * 0.25, w * 0.13, h * 0.7, 14, '#a9a59c'), (g.fillStyle = '#8d8a84'), g.fillRect(w * 0.8, h * 0.3, w * 0.2, h * 0.7), scrawl(g, dice(33), w * 0.81, h * 0.4, w * 0.17, h * 0.35, '#5a2c30', 5); };
const belly = {
  name: 'ippokratous-arachovis belly', at: AT, seed: 4916, levels: 6, gf: 4.4, fh: 3.05, back: 1, first: 1, paint: GREY, slab: [0.24, 0xa09484], flats: { rail: 'ornate', iron: 0xd2cec4, cloth: false },
  ring: [[12, -13, 0], [2.8, -27.1, 2], [8.9, -31, 0], [18, -17.1, 1]],
  frames: { V: { wall: 3 }, A: { wall: 3, from: [0, -2.6], to: [7.27, -2.6] }, end: { wall: 3, from: [0, 0], to: [0, -2.6] }, far: { wall: 3, from: [7.27, -2.6], to: [7.27, 0] }, near: { wall: 3, from: [0.1, 0.1], to: [0.1, 1.1] }, back: { wall: 3, from: [0.26, 1.1], to: [0.26, 0.1] } },
  storeys: { 3: [[7.27, 'flats']] },
  plain: [['A', 0, null, -0.8, 4.4, 0, 0x5b554d], ['end', 0, null, -0.8, 4.4, 0, 0x8d8474], ['far', 0, null, -0.8, 4.4, 0, 0x8d8474]],
  panes: [],
  boxes: [...[0, 3.3, 6.8].map((u) => ['V', u, u + 0.42, -0.8, 4.4, -0.45, 0, 0xb3ada2]), ['V', 0, 7.27, 3.95, 4.4, -0.3, 0, 0x9c9080], ['V', 0.12, 0.24, 3.3, 3.95, 0.1, 1.1, 0x9e2430]],
  floors: [['V', [[0, 0], [7.27, 0], [7.27, -2.7], [0, -2.7]], 4.38, false, 0x8b8175]],
  cloths: [['V', 0.3, 2.6, 10.1, 1.4, 1, 0x3f7a66]],
  boards: [['A', 0.05, 7.2, 0, 3.4, 0.06, 'arcade', 0.08], ['A', 5.2, 6.7, 2.7, 3.6, 0.1, 'books'], ['near', 0, 1, 3.32, 3.93, 0.03, 'craft', 0.4], ['back', 0, 1, 3.32, 3.93, 0.03, 'craft', 0.4]],
  pictures: { arcade: [600, 285, arcade], craft: plate(110, 66, '#a3232f', [['Craft', 0.52, 'brush', 40, '#f4e9e4']]), books: plate(170, 100, '#dedad0', [['ΛΟΓΙΣΤΙΚΕΣ', 0.28, 'plain', 22, '#3a4660'], ['ΥΠΗΡΕΣΙΕΣ', 0.68, 'plain', 22, '#3a4660']]) },
  glows: [['A', 1.6, 1.1, 2.6, 2, 1.7, 0.8]],
  street: [['orange', 'V', 2.4, 1.8, 0.75], ['mulberry', 'V', 6.9, 1.8, 0.7]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '19_23': { 4917: brown, 21094: keys, 21114: sand, 4916: belly }, '18_23': { 6897: office } };
