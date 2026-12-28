// Σμολένσκυ from Ιπποκράτους to Ζωοδόχου Πηγής, measured on panoramas of April 2022 (Mapillary 681994613076907, 3113681508889783, 1347549389054131, 1188771668599297, 242568744714141, 174363131581098,
// 559018922454354, 1164670347626748, 3231197657095787, 127212273234935, 373836497988472). See src/world/portrait.js for what the numbers are.
// The photos were taken a few metres from where they say; the fronts were scaled to the walls of the map. The scaffold that stood at the corner of Μαυρομιχάλη was there for the painters and is left out.
import { BIG, OFFICE, SHOP, SMALL, ground, says } from './draw.js';

const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const long = (ring, i) => { const A = ring[i], B = ring[(i + 1) % ring.length]; return Math.hypot(A[0] - B[0], A[1] - B[1]); };
/** The same picture on a smaller canvas: what is not to be read needs no more. */
const less = (k, w, h, draw) => [Math.round(w * k), Math.round(h * k), (g) => (g.scale(k, k), draw(g, w, h))];
const each = (list, make) => list.flatMap(make);

/** Two leaves of slats in a frame; ajar: one of them stands open before a dark pane. */
const leaves = (col, slit, frame, ajar) => (g, w, h) => {
  ground(g, w, h, frame), box(g, '#24282b', w * 0.1, h * 0.05, w * 0.8, h * 0.95);
  for (const [k, x] of [0.11, 0.51].entries()) {
    if (ajar && k) { box(g, '#59666b', w * 0.53, h * 0.09, w * 0.32, h * 0.85), box(g, '#d8d4c8', w * 0.53, h * 0.38, w * 0.32, 3), box(g, '#d8d4c8', w * 0.68, h * 0.09, 3, h * 0.85); continue; }
    box(g, col, w * x, h * 0.06, w * 0.38, h * 0.93);
    for (const y of [0.1, 0.55]) for (let q = h * y; q < h * (y + 0.38); q += 5) box(g, slit, w * (x + 0.05), q, w * 0.28, 2);
  }
};
const sash = (frame, glass = '#4f5c60', blind = 0) => (g, w, h) => {
  ground(g, w, h, frame); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#7f8c90'), f.addColorStop(0.5, glass), f.addColorStop(1, '#2c3336'), (g.fillStyle = f), g.fillRect(w * 0.09, h * 0.08, w * 0.82, h * 0.84);
  if (blind) { box(g, '#8b5a43', w * 0.09, h * 0.08, w * 0.82, h * 0.84 * blind); for (let y = h * 0.1; y < h * (0.08 + 0.84 * blind) - 2; y += 5) box(g, '#6d4433', w * 0.09, y, w * 0.82, 1.5); }
  box(g, frame, w * 0.47, 0, w * 0.06, h);
};
const grille = (frame, bar, step = 12) => (g, w, h) => { sash(frame)(g, w, h); for (let x = w * 0.1; x < w * 0.92; x += step) box(g, bar, x, h * 0.06, 2.5, h * 0.9); for (const y of [0.1, 0.5, 0.9]) box(g, bar, w * 0.08, h * y, w * 0.84, 2.5); };
const door = (wood, dark, glass) => (g, w, h) => {
  ground(g, w, h, dark), box(g, '#2a2d2c', w * 0.06, h * 0.03, w * 0.88, h * 0.13);
  for (const x of [0.06, 0.515]) { box(g, wood, w * x, h * 0.18, w * 0.425, h * 0.82), box(g, glass, w * (x + 0.09), h * 0.23, w * 0.24, h * 0.38), box(g, dark, w * (x + 0.06), h * 0.68, w * 0.3, h * 0.26), box(g, wood, w * (x + 0.09), h * 0.71, w * 0.24, h * 0.2); }
};
/** Scribbles that say nothing, on a wall or a shutter. */
function scribble(g, w, h, seed, many, inks, big = 1) {
  const r = dice(seed); g.lineCap = g.lineJoin = 'round';
  for (let k = 0; k < many; k++) {
    let x = w * r() * 0.85, y = h * (0.15 + 0.7 * r()); g.strokeStyle = inks[k % inks.length], g.lineWidth = (1.5 + 2 * r()) * big, g.beginPath(), g.moveTo(x, y);
    for (let j = 0, n = 5 + 6 * r(); j < n; j++) g.quadraticCurveTo(x + 14 * big * (r() - 0.4), y + 34 * big * (r() - 0.5), (x += 9 * big * (0.3 + r())), y + 20 * big * (r() - 0.5));
    g.stroke();
  }
}
/** A piece in fat round shapes, with an outline. */
function bubbles(g, x0, y0, w, h, seed, fill, line, n) {
  const r = dice(seed); g.lineJoin = 'round';
  for (let k = 0; k < n; k++) {
    // letters that nobody can read, leaning on each other
    const b = w / n, x = x0 + k * b, p = (c, y) => [x + b * (c + 0.42 * (r() - 0.5)), y0 + h * (y + 0.3 * (r() - 0.5))];
    g.beginPath(), g.moveTo(...p(0, 0.1)); for (const [c, d] of [[[0.6, -0.08], [1.1, 0.1]], [[0.8, 0.3], [1.1, 0.5]], [[0.95, 0.7], [1.2, 0.95]], [[0.8, 1.1], [0.55, 0.72]], [[0.4, 1.12], [-0.08, 0.95]], [[0.25, 0.6], [0, 0.4]]]) g.quadraticCurveTo(...p(...c), ...p(...d));
    g.closePath(), (g.fillStyle = fill), g.fill(), (g.strokeStyle = line), (g.lineWidth = h * 0.05), g.stroke(), g.beginPath(), g.moveTo(...p(0.35, 0.3)), g.quadraticCurveTo(...p(0.7, 0.3), ...p(0.55, 0.5)), g.stroke();
  }
}
const roller = (col, slit, more) => (g, w, h) => { ground(g, w, h, col); for (let y = 3; y < h; y += 6) box(g, slit, 0, y, w, 1.6); more?.(g, w, h); };
const wallWith = (col, more) => (g, w, h) => { ground(g, w, h, col), more(g, w, h); };
/** The frame of a window in an old house: jambs, lintel and sill. */
const trim = (f, u, half, y0, y1, col, sill = true) => [[f, u - half - 0.24, u - half, y0, y1, 0, 0.1, col], [f, u + half, u + half + 0.24, y0, y1, 0, 0.1, col], [f, u - half - 0.34, u + half + 0.34, y1, y1 + 0.26, 0, 0.18, col], ...(sill ? [[f, u - half - 0.3, u + half + 0.3, y0 - 0.14, y0, 0, 0.16, col]] : [])];
const corbels = (f, us, y, col) => us.map((u) => [f, u - 0.09, u + 0.09, y - 0.42, y - 0.12, 0, 0.36, col]);

// ---- Ιπποκράτους: the butcher and the delicatessen under the arcade of an olive-green block of flats
const OLIVE = 0x85833f, CREAM = 0xd9d5c9, MARBLE = 0xd6d5d0;
function trikala(g, w, h) {
  ground(g, w, h, '#8a5f4d'); for (let x = 0, k = 0; x < w; x += w / 16, k++) box(g, ['#8d6250', '#7c5344', '#9b7060'][k % 3], x, 0, w / 16 - 2, h);
  const p = (d, col) => { g.beginPath(), g.moveTo(w * 0.05 + d, h * 0.22), g.quadraticCurveTo(w * 0.1, h * 0.2, w * 0.13, h * 0.07 + d), g.lineTo(w * 0.87, h * 0.07 + d), g.quadraticCurveTo(w * 0.9, h * 0.2, w * 0.95 - d, h * 0.22), g.lineTo(w * 0.95 - d, h * 0.78), g.quadraticCurveTo(w * 0.9, h * 0.8, w * 0.87, h * 0.93 - d), g.lineTo(w * 0.13, h * 0.93 - d), g.quadraticCurveTo(w * 0.1, h * 0.8, w * 0.05 + d, h * 0.78), g.closePath(), (g.fillStyle = col), g.fill(); };
  p(0, '#efece4'), p(5, '#3c3a38'), p(8, '#efece4');
  says(g, 'ΚΡΕΟΠΩΛΕΙΟ', w / 2, h * 0.24, w * 0.4, 'slab', h * 0.15, '#33302e'), says(g, 'ΤΑ', w / 2, h * 0.4, w * 0.1, 'slab', h * 0.1, '#33302e');
  box(g, '#33302e', w * 0.2, h * 0.4, w * 0.24, 2), box(g, '#33302e', w * 0.56, h * 0.4, w * 0.24, 2), says(g, 'ΤΡΙΚΑΛΑ', w / 2, h * 0.65, w * 0.74, 'slab', h * 0.36, '#2b2826');
}
function deli(g, w, h) {
  ground(g, w, h, '#1b1a1b'); const r = dice(9);
  for (const x of [0.03, 0.36, 0.69]) {
    box(g, '#262322', w * x, h * 0.42, w * 0.28, h * 0.54); for (const y of [0.56, 0.7, 0.84]) { box(g, '#6a5236', w * x, h * y, w * 0.28, 3); for (let q = 0; q < w * 0.26; q += 9) box(g, ['#b9813a', '#7a2f22', '#c9b98d', '#4f6238', '#dcd5c4'][Math.floor(5 * r())], w * x + 3 + q, h * y - 14 - 8 * r(), 6, 13); }
    box(g, 'rgba(255,240,205,.5)', w * (x + 0.04), h * 0.45, w * 0.2, 3);
  }
  for (const x of [0.17, 0.72]) says(g, 'Βερίκοκο', w * x, h * 0.26, w * 0.26, 'brush', h * 0.16, '#d2502f'), says(g, 'DELICATESSEN', w * x, h * 0.36, w * 0.18, 'plain', h * 0.04, '#d8d2c8');
}
const RT = [[-13.6, 10.5, 1], [-2.6, 3.6, 1], [-0.2, 7.4, 1], [2.4, 5.7, 1], [10.2, 18.2, 0], [-0.7, 25, 2], [-4.2, 19.5, 2], [-6.8, 21.2, 0]];
const deep = long(RT, 1), ti = long(RT, 0), ts = long(RT, 3);
const trik = {
  name: 'odos-smolensky trikala', at: [512, -1086], seed: 21497, levels: 7, gf: 4.2, fh: 3, back: 1, first: 1, paint: 0xc9c5b4, slab: [0.38, CREAM], ring: RT,
  flats: { rail: 'bars', iron: 0x4c7a63, cloth: false },
  frames: { I: { wall: 0 }, D: { wall: 1 }, C: { wall: 2 }, S: { wall: 3 }, A: { wall: 0, from: [-long(RT, 2), -deep], to: [ti, -deep] }, end: { wall: 0, from: [ti, -deep], to: [ti, 0] } },
  storeys: { 0: [[9.2, 'flats', { tint: OLIVE }], [ti, 'blind', { tint: 0xd8cfae }]], 1: [[deep, 'blind', { tint: OLIVE }]], 2: [[long(RT, 2), 'blind', { tint: OLIVE }]], 3: [[0.9, 'blind', { tint: OLIVE }], [ts - 0.5, 'flats', { tint: OLIVE }], [ts, 'blind', { tint: OLIVE }]] },
  plain: [['A', 0, null, -0.8, 4.2, 0, MARBLE], ['end', 0, null, -0.8, 4.2, 0, 0xb9b5a8], ['S', 0, null, -0.8, 4.2, 0, OLIVE, 0.35], ['I', 0, null, 3.75, 4.2, 0, CREAM]],
  panes: [['A', 12.2, 15.6, 0.1, 2.8, 0.05, BIG, SMALL, 1], ...[1, 2, 3, 4, 5].map((k) => ['I', 10.3, 12, 4.2 + 3 * k - 2.1, 4.2 + 3 * k - 0.7, 0.04, SHOP, OFFICE, 1, k])],
  boxes: [
    ...[0, 2.9, 5.9, 9, 12.3].map((u) => ['I', u, u + 0.55, -0.8, 4.2, -0.6, 0, 0xe2ded4]), ['A', 6.1, 6.35, -0.8, 3.9, 0, 0.12, 0x1f1e1f], ['A', 11.7, 11.95, -0.8, 3.9, 0, 0.12, 0x1f1e1f],
    // the slope makes the foot of the side wall high towards the corner
    ['S', 0, ts, -0.8, 0.75, 0, 0.06, 0xcfcbbf], ['S', 4.55, 4.95, -0.8, 3.6, 0, 0.1, 0xb9ab9a], ['S', 7.55, 7.9, -0.8, 3.6, 0, 0.1, 0xb9ab9a], ['S', 14.35, ts, -0.8, 4.2, 0, 0.08, 0xddd9cf],
    ['S', 8.5, 9.35, 2.05, 2.65, 0, 0.35, 0xd9d8d2], ['S', 10.6, 11.6, 1.85, 2.55, 0, 0.38, 0xdedcd6], ['S', 10.6, 11.4, 2.85, 3.5, 0, 0.35, 0xb4b1a8],
  ],
  floors: [['I', [[0, 0], [ti, 0], [ti, -deep], [0, -deep]], 4.17, false, 0xbdb9ac]],
  boards: [
    ['A', 0.5, 5.9, 2.75, 4.05, 0.14, 'trikala', 0.15], ['A', 0.6, 3, 0.05, 2.6, 0.05, 'shut'], ['A', 3.4, 5.9, 0.05, 2.6, 0.05, 'shut'], ['A', 6.35, 11.7, 0, 3.9, 0.06, 'deli', 0.45],
    ['S', 2, 3.9, 1.35, 2.95, 0.05, 'grille'], ['S', 4.95, 7.55, 0, 3.5, 0.04, 'hall', 0.05], ['S', 11.9, 14.3, 1.75, 3.65, 0.05, 'panel'], ['S', 11.9, 14.3, 0.75, 1.75, 0.09, 'bars'], ['S', 7.95, 10.5, 0.8, 2, 0.03, 'tags'],
  ],
  pictures: {
    trikala: [560, 135, trikala], shut: [...less(0.6, 140, 150, roller('#c3c2bd', '#a3a29d'))], deli: [...less(0.6, 560, 400, deli)], grille: [...less(0.7, 150, 126, grille('#d9d6cb', '#efece4', 14))], tags: [...less(0.75, 230, 108, wallWith('#6c6b30', (g, w, h) => scribble(g, w, h, 21, 6, ['#d8d9c4', '#3a2b4a', '#2b2b26'])))],
    hall: [...less(0.6, 180, 240, (g, w, h) => { ground(g, w, h, '#5c5048'); for (let y = 0; y < h; y += 7) box(g, '#4d433c', 0, y, w * 0.42, 2); box(g, '#241f1e', w * 0.42, h * 0.12, w * 0.58, h * 0.88); for (const x of [0.42, 0.68, 0.96]) box(g, '#6e2f22', w * x, h * 0.12, 7, h); for (const y of [0.12, 0.3, 0.52, 0.76]) box(g, '#6e2f22', w * 0.42, h * y, w * 0.58, 6); })],
    panel: [...less(0.6, 180, 140, (g, w, h) => { ground(g, w, h, '#d6cfba'); (g.strokeStyle = '#a9a28e'), (g.lineWidth = 2); for (const [x, y, a, b] of [[4, 4, 0.47, 0.6], [0.5 * w, 4, 0.48, 0.6], [4, 0.66 * h, 0.7, 0.3]]) g.strokeRect(x, y, w * a, h * b); })],
    bars: [...less(0.7, 180, 75, (g, w, h) => { ground(g, w, h, '#3d3a36'); for (let x = 2; x < w; x += 11) box(g, '#e0dccf', x, 0, 5, h); box(g, '#e0dccf', 0, 0, w, 6), box(g, '#e0dccf', 0, h - 6, w, 6); })],
  },
  glows: [['A', 9, 1.6, 3.6, 2.4, 1.8, 1.2]],
};

// ---- Μαυρομιχάλη: the yellow house with the blue shutters on its red foot, and the low one beside it
// the game gives old houses bare patches that these do not have: a second coat of plaster lies over them, here and at the corner of Τρικούπη
const YELLOW = 0xf4dea4, WHITE = 0xe9e5da, FOOT = 0xb0705f, TILES = 0x9b4a35;
const RN = [[6.5, -18.9, 2], [11.2, -11.4, 1], [2, -5.2, 1], [-2.4, -12.2, 0]], nm = long(RN, 1), ns = long(RN, 2);
const NS = [2.2, 5.9], NM = [1.6, 4.3, 7.1, 9.6];
const mansion = {
  name: 'odos-smolensky mansion', at: [476, -1143], seed: 20988, style: 1, levels: 2, gf: 5.3, fh: 4.6, back: 0, first: 9, paint: YELLOW, ring: RN,
  frames: { M: { wall: 1 }, S: { wall: 2 } }, storeys: { 1: [[nm, 'blind']], 2: [[ns, 'blind']] },
  plain: [['M', 0, null, -0.8, 5.3, 0, YELLOW], ['S', 0, null, -0.8, 5.3, 0, YELLOW], ['M', 0, null, 5.3, 9.7, 0.03, YELLOW], ['S', 0, null, 5.3, 9.7, 0.03, YELLOW]], panes: [],
  boxes: [
    ...[['S', ns], ['M', nm]].flatMap(([f, w]) => [...[-0.8, -0.3, 0.2, 0.7, 1.2].map((y) => [f, 0, w, y, y + 0.44, 0, 0.1, FOOT]), [f, 0, w, -0.8, 1.64, 0, 0.05, 0x8d5145], [f, 0, w, 1.64, 1.8, 0, 0.16, WHITE], [f, 0, w, 5.0, 5.35, 0, 0.2, WHITE], [f, 0, w, 5.75, 5.9, 0, 0.14, WHITE], [f, 0, w, 9.6, 10, 0, 0.3, WHITE], [f, 0, 0.45, 5.9, 9.6, 0, 0.08, WHITE], [f, w - 0.45, w, 5.9, 9.6, 0, 0.08, WHITE]]),
    ...each(NS, (u) => [...trim('S', u, 0.62, 2.05, 4.35, WHITE), ...trim('S', u, 0.55, 6.3, 8.9, WHITE)]), ...each(NM, (u) => trim('M', u, 0.55, u === 4.3 ? 5.95 : 6.3, 8.9, WHITE)), ...each([NM[0], NM[2]], (u) => trim('M', u, 0.72, 0, 3.9, WHITE, false)), ...each([NM[1], NM[3]], (u) => trim('M', u, 0.55, 2.05, 4.1, WHITE)),
    ['M', 3.1, 5.5, 5.75, 5.95, 0, 0.85, WHITE], ...corbels('M', [3.5, 5.1], 5.85, WHITE),
  ],
  rails: [['M', 3.1, 5.5, 5.95, 0.95, 0.82, 'ornate', 0x2b2b2b]],
  sweeps: [{ path: [['S', 0], ['S'], ['M', null]], col: TILES, profile: [[0, 10], [0.6, 10.02], [0.6, 10.16], [0, 10.9]] }],
  boards: [
    ...NS.flatMap((u, k) => [['S', u - 0.62, u + 0.62, 2.05, 4.35, 0.05, 'iron'], ['S', u - 0.55, u + 0.55, 6.3, 8.9, 0.05, k ? 'ajar' : 'blue']]), ...NM.map((u, k) => ['M', u - 0.55, u + 0.55, k === 1 ? 5.95 : 6.3, 8.9, 0.05, k % 2 ? 'ajar' : 'blue']),
    ...[NM[1], NM[3]].map((u) => ['M', u - 0.55, u + 0.55, 2.05, 4.1, 0.05, 'iron']), ...[NM[0], NM[2]].map((u) => ['M', u - 0.72, u + 0.72, 0, 3.9, 0.06, 'door', 0.05]), ['S', 1.7, 2.7, 0.75, 1.35, 0.12, 'cellar'],
  ],
  pictures: { iron: [112, 200, grille('#e4e0d4', '#1f1f20', 11)], blue: [96, 220, leaves('#4465a3', '#34507f', '#e9e5da')], ajar: [96, 220, leaves('#4465a3', '#34507f', '#e9e5da', true)], door: [...less(0.75, 130, 340, door('#45291b', '#2c1910', '#2a2e30'))], cellar: [80, 48, grille('#4a2a24', '#231f1e', 9)] },
};
const RL = [[2.1, -25, 2], [6.5, -18.9, 0], [-2.4, -12.2, 1], [-6.6, -18.4, 0]], ls = long(RL, 2);
const MUSTARD = 0xe4bd6c;
const low = {
  name: 'odos-smolensky low', at: [476, -1143], seed: 20987, style: 1, levels: 2, gf: 3.9, fh: 3.3, back: 0, first: 9, paint: 0xefd59c, ring: RL,
  frames: { S: { wall: 2 } }, storeys: { 2: [[ls, 'blind']] }, plain: [['S', 0, null, -0.8, 3.9, 0, MUSTARD, 0.2], ['S', 0, null, 3.9, 6.9, 0.03, 0xefd59c]], panes: [],
  boxes: [
    ['S', 5.75, ls, -0.8, 7.2, 0, 0.07, WHITE], ['S', 0, ls, 3.72, 3.92, 0, 0.16, 0xe2d6ba], ['S', 0, ls, 6.85, 7.2, 0, 0.26, WHITE], ['S', 0, 0.35, 3.92, 6.85, 0, 0.06, WHITE],
    ...each([2.05, 6.6], (u) => trim('S', u, 0.46, 4.4, 6.4, WHITE)), ...trim('S', 4.25, 0.5, 4.05, 6.5, WHITE, false), ['S', 1.5, 2.6, 4.05, 4.25, 0, 0.05, MUSTARD],
    ['S', 3.15, 5.35, 3.85, 4.03, 0, 0.75, 0xd2c6ae], ...corbels('S', [3.5, 5], 3.95, 0xd2c6ae), ['S', 3.35, 5.15, 4.03, 4.28, 0.42, 0.64, 0x9c4f3a],
  ],
  rails: [['S', 3.15, 5.35, 4.03, 0.95, 0.72, 'ornate', 0x2a2826]],
  sweeps: [{ path: [['S', 0], ['S', null]], col: TILES, profile: [[0, 7.2], [0.5, 7.22], [0.5, 7.36], [0, 8.1]] }],
  boards: [['S', 1.6, 2.55, 1.4, 3.15, 0.04, 'green'], ['S', 3.75, 4.7, 1.4, 3.15, 0.04, 'mauve'], ['S', 6.1, 7.1, 0.05, 3.1, 0.09, 'door'], ['S', 1.59, 2.51, 4.4, 6.4, 0.05, 'open'], ['S', 6.14, 7.06, 4.4, 6.4, 0.09, 'open'], ['S', 3.75, 4.75, 4.05, 6.5, 0.05, 'open'], ['S', 0.1, 1.5, 0.5, 2.6, 0.03, 'tags'], ['S', 4.8, 5.7, 0.5, 2.6, 0.03, 'more']],
  pictures: { green: [90, 166, leaves('#5b7a68', '#456252', '#a98440')], mauve: [90, 166, leaves('#5f5053', '#4a3e41', '#a98440')], door: [...less(0.75, 100, 300, door('#2b463d', '#1b2f29', '#3f2c2b'))], open: [...less(0.72, 90, 200, leaves('#3d5c50', '#2e483e', '#e6e1d4', true))], tags: [...less(0.75, 130, 195, wallWith('#a5864d', (g, w, h) => scribble(g, w, h, 5, 7, ['#2a2622', '#4a3f38'])))], more: [84, 195, wallWith('#a5864d', (g, w, h) => scribble(g, w, h, 77, 6, ['#6d2f77', '#2f2a26', '#3f8f96']))] },
};

// ---- across from them: the round-cornered yellow house of the thirties with its closed shops, and the older one that goes on with it
const LEMON = 0xf2dda4, APRICOT = 0xf0cf9a, GREEN = 0x3f6350;
const sprayed = (g, w, h) => { bubbles(g, w * 0.04, h * 0.3, w * 0.9, h * 0.58, 31, '#4d2a29', '#a89f35', 5), scribble(g, w, h * 0.45, 14, 4, ['#7f8885', '#a89f35']); };
const RY = [[-15.5, -16.3, 1], [-6.3, -3, 1], [-14.1, 2, 0], [-25, -9.7, 0]], ys = long(RY, 0), ym = long(RY, 1), OLD = 6.9;
const thirties = {
  name: 'odos-smolensky thirties', at: [476, -1143], seed: 6068, style: 1, levels: 2, gf: 5.2, fh: 4.6, back: 0, first: 9, paint: LEMON, ring: RY,
  frames: { S: { wall: 0 }, M: { wall: 1 } }, storeys: { 0: [[OLD, 'blind'], [ys, 'blind', { tint: APRICOT }]], 1: [[ym, 'blind']] },
  plain: [['S', 0, OLD, -0.8, 5.2, 0, 0xefd592], ['S', OLD, null, -0.8, 5.2, 0, APRICOT, 0.15], ['M', 0, null, -0.8, 5.2, 0, 0xefd592], ['S', 0, OLD, 5.2, 10.2, 0.03, LEMON], ['S', OLD, null, 5.2, 10, 0.03, APRICOT], ['M', 0, null, 5.2, 10.2, 0.03, LEMON]], panes: [],
  boxes: [
    ['S', 0, 0.75, -0.8, 1.3, 0, 0.07, 0xf2dfaa], ['S', 4.2, OLD, -0.8, 1.3, 0, 0.05, 0xf2dfaa], ['M', ym - 0.35, ym, -0.8, 1.3, 0, 0.07, 0xf2dfaa],
    // the room over the street next to the neighbour, up to the roof
    ['M', 0, 2.8, 5.6, 10.4, 0, 1, LEMON], ['M', 0.25, 1.75, 2.75, 2.85, 0, 0.7, 0xd9d4c4],
    ['S', OLD, ys, 5.25, 5.42, 0, 0.14, 0xe9cc97], ['S', OLD, ys, 9.95, 10.25, 0, 0.32, 0xd8b98a], ['S', OLD, ys, 10.25, 10.4, 0, 0.42, 0xa8644a],
    ['S', 6.8, 6.9, 0, 10, 0, 0.1, 0xdcc493], ['S', 10.35, 10.45, 0, 9.95, 0, 0.1, 0xdcc493],
    ['S', 10.8, 14.2, 5.95, 6.12, 0, 0.85, 0xc9b594], ...corbels('S', [11.3, 13.7], 6.05, 0xc9b594),
  ],
  sweeps: [{ path: [['M', 0], ['M'], ['S', 6.6]], col: LEMON, profile: [[0, 4.75], [1, 4.75], [1, 5.6], [0, 5.62]] }, { path: [['M', 2.8], ['M'], ['S', OLD]], col: 0xd9bf80, profile: [[0, 10.1], [0.12, 10.12], [0.12, 10.35], [0, 10.4]] }],
  rails: [['M', 2.8, ym + 0.95, 5.62, 0.75, 0.94, 'bars', GREEN], ['S', -0.95, 6.5, 5.62, 0.75, 0.94, 'bars', GREEN], ['S', 10.8, 14.2, 6.12, 1, 0.82, 'ornate', 0xb9b3a4]],
  boards: [
    ['M', 0.5, 1.45, 0, 2.6, 0.05, 'metal'], ['M', 0.45, 1.5, 3.2, 3.7, 0.04, 'slit'], ['M', 2.6, 3.5, 0.45, 3.1, 0.05, 'narrow'], ['M', 4, 4.9, 0.45, 3.1, 0.05, 'thin'], ['M', 5.3, 8.85, 0.45, 3.1, 0.05, 'large'], ['M', 2.6, 8.85, 3.65, 4.35, 0.05, 'slit'],
    ['S', 0.8, 4.1, 0.45, 3.1, 0.05, 'round'], ['S', 0.9, 3.95, 3.65, 4.35, 0.05, 'slit'], ['S', 5.1, 6.45, 0, 4.3, 0.05, 'entry'], ['S', 4.4, 4.9, 1.9, 2.5, 0.04, 'bills'],
    ['M', 0.85, 2, 6.7, 8.4, 1.04, 'sash'], ['M', 4.6, 6.6, 5.7, 8.3, 0.05, 'sash'], ['M', 7.6, 8.9, 5.7, 8.5, 0.05, 'shutters'], ['S', 1, 2.3, 6.5, 8.4, 0.05, 'sash'], ['S', 4, 5.4, 5.7, 8.3, 0.05, 'shutters'],
    ...[9.35, 11.6, 13.85].map((u) => ['S', u - 0.45, u + 0.45, 1.8, 4.15, 0.05, 'brown']), ['S', 8.9, 9.8, 6.6, 8.8, 0.05, 'dark'], ['S', 11.2, 12.1, 6.12, 8.8, 0.05, 'dark'], ['S', 13, 13.9, 6.12, 8.8, 0.05, 'dark'],
  ],
  pictures: {
    metal: [...less(0.6, 90, 220, door('#46584d', '#2c3a33', '#202624'))], slit: [300, 34, (g, w, h) => { ground(g, w, h, '#3c2f2c'); for (let k = 1; k < 5; k++) box(g, '#5b4640', (w * k) / 5, 0, 5, h); }],
    narrow: [...less(0.75, 90, 240, roller('#453b38', '#372f2d', (g, w, h) => scribble(g, w, h, 41, 7, ['#c9ccc6', '#aab0ab'], 1.4)))], thin: [...less(0.75, 90, 240, roller('#453b38', '#372f2d', (g, w, h) => scribble(g, w, h, 58, 5, ['#a9a552', '#c2c5bf'], 1.2)))], large: [...less(0.62, 330, 240, roller('#3f2b29', '#322120', sprayed))],
    round: [...less(0.62, 300, 240, roller('#6d5f58', '#594e48', (g, w, h) => { bubbles(g, w * 0.05, h * 0.25, w * 0.4, h * 0.6, 3, '#86b8a4', '#2f4a42', 3), bubbles(g, w * 0.47, h * 0.22, w * 0.42, h * 0.6, 8, '#c7aca8', '#54383a', 3), scribble(g, w, h, 19, 3, ['#7d2f3a']); }))],
    entry: [...less(0.6, 120, 390, (g, w, h) => { ground(g, w, h, '#d8bb7c'); roller('#4b3a33', '#382b26')(g, w, h * 0.55); g.translate(0, h * 0.55), door('#2f4239', '#1f2d27', '#59493f')(g, w, h * 0.45); })], bills: [48, 58, (g, w, h) => { ground(g, w, h, '#7d3338'), box(g, '#4d1f24', 8, 8, 14, 18), box(g, '#a55a58', 26, 30, 14, 20); }],
    sash: [120, 170, sash('#ded7bd')], shutters: [120, 230, leaves('#3f6350', '#2f4c3e', '#d9c48a')], brown: [80, 200, leaves('#3e332f', '#2c2421', '#d2ae78')], dark: [80, 220, leaves('#4a4640', '#36332e', '#efe3c6', true)],
  },
};

// ---- Χαριλάου Τρικούπη: grey flats with balconies in turquoise, red, teal and orange over a clinic
const MINT = 0x5fb99b, RED = 0xa3344a, TEAL = 0x2c8a88, ORANGE = 0xe3a03c, ROSE = 0xc3a18c, STEEL = 0xbfbcb8;
const RC = [[-0.2, 3.5, 1], [5.2, 17.5, 0], [-3.2, 22.6, 0], [-9.2, 13.1, 2], [-10.2, 9.9, 1]], cs = long(RC, 0), ct = long(RC, 4), CG = 3.95, CF = 3;
const balcony = (f, u0, u1) => [MINT, RED, TEAL, ORANGE].flatMap((col, k) => { const y = CG + CF * k; return [[f, u0, u1, y - 0.18, y + 0.98, 0, 1.15, col], [f, u0, u1, y + 0.1, y + 0.17, 1.15, 1.17, 0xe9e6df]]; });
const glazed = (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#51615f'), f.addColorStop(1, '#1f2829'), (g.fillStyle = f), g.fillRect(0, 0, w, h), box(g, '#7a5c3a', w * 0.5, h * 0.12, w * 0.05, h * 0.5), box(g, '#9c3340', w * 0.05, h * 0.72, w * 0.5, h * 0.2), box(g, '#4b8f79', w * 0.9, 0, w * 0.1, h); for (let y = 0.6; y < 0.78; y += 0.035) box(g, 'rgba(225,235,232,.55)', 0, h * y, w, 2.5); g.strokeStyle = '#d9cfc0', g.lineWidth = 8, g.strokeRect(0, 0, w, h); };
const clinic = {
  name: 'odos-smolensky clinic', at: [443, -1197], seed: 3190, levels: 5, gf: CG, fh: CF, back: 0, first: 9, paint: STEEL, ring: RC,
  frames: { S: { wall: 0 }, T: { wall: 4 }, up: { wall: 4, from: [0.17, 0.95], to: [0.17, 0.1] }, down: { wall: 4, from: [0.12, 0.1], to: [0.12, 0.95] } }, storeys: { 0: [[cs, 'blind']], 4: [[ct, 'blind']] },
  plain: [['S', 0, null, -0.8, CG, 0, ROSE], ['T', 0, null, -0.8, CG, 0, ROSE]], panes: [],
  boxes: [
    ...balcony('S', 0.05, 1.6), ...balcony('S', cs - 2.7, cs - 0.05), ...balcony('T', 0.45, 4.7), ...balcony('T', 7.4, ct - 0.1), ['S', 1.6, cs - 2.7, CG - 0.2, CG + 0.15, 0, 0.22, MINT], ['T', 4.7, 7.4, CG - 0.2, CG + 0.1, 0, 0.12, MINT],
    ['S', 0, cs, 15.4, 15.8, 0, 0.3, RED], ['T', 0, ct, 15.4, 15.8, 0, 0.3, RED],
    ['T', 4.1, 7.5, 3.15, 3.45, 0, 0.25, 0xcfccc6], ...[0.3, 3.95, 7.4, 10.4].map((u) => ['T', u, u + 0.28, -0.8, 3.6, 0, 0.07, 0xd5c6b2]), ...[9.3, 10.5, 12.35, cs - 0.35].map((u) => ['S', u, u + 0.22, -0.8, 3.1, 0, 0.07, 0xd9cdbc]),
    // the pennant of the clinic hangs across the pavement at the corner
    ['T', 0.12, 0.17, 2.55, 3.65, 0.1, 0.95, MINT],
  ],
  boards: [
    ['S', 0.5, 1.45, 1.4, 2.95, 0.05, 'barred'], ['S', 5, 7.3, 1.4, 3.05, 0.05, 'barred'], ['S', 2.4, 3.8, 1.55, 2.3, 0.04, 'parking'], ['S', 9.52, 10.5, 0.1, 2.75, 0.05, 'side'], ['S', 10.72, 12.35, 0.35, 2.95, 0.05, 'glazed', 0.25], ['S', 12.57, cs - 0.35, 0.35, 2.95, 0.05, 'glazed', 0.25],
    ['T', 0.7, 3.85, 0.3, 3.1, 0.05, 'glazed', 0.25], ['T', 4.3, 7.3, 0.05, 3.2, 0.05, 'shut'], ['T', 7.7, 10.3, 0.3, 3.1, 0.05, 'blank'],
    ...[0, 1, 2, 3].flatMap((k) => { const y = CG + CF * k; return [['S', 3.95, 5.85, y + 0.95, y + 2.45, 0.05, 'wide'], ['S', 9.9, 11.1, y + 1, y + 2.35, 0.05, 'win'], ['S', 0.4, 1.4, y + 0.1, y + 2.35, 0.05, 'win'], ['S', cs - 2.2, cs - 0.7, y + 0.1, y + 2.35, 0.05, 'win'], ['T', 5.45, 6.7, y + 0.95, y + 2.4, 0.05, 'win'], ['T', 1.6, 3.4, y + 0.1, y + 2.4, 0.05, 'wide'], ['T', 8.6, 10.5, y + 0.1, y + 2.4, 0.05, 'wide']]; }),
    ['up', 0.02, 0.83, 2.6, 3.6, 0.02, 'name', 0.1], ['down', 0.02, 0.83, 2.6, 3.6, 0.02, 'name', 0.1],
  ],
  pictures: {
    barred: [190, 140, grille('#e6e1d4', '#f2efe6', 15)], glazed: [...less(0.7, 170, 270, glazed)], side: [90, 240, sash('#cfc5b6', '#3b4442')], shut: [...less(0.6, 200, 210, roller('#b9b6ae', '#98958d'))], blank: [130, 140, (g, w, h) => { ground(g, w, h, '#5f7369'), box(g, '#6f8479', 0, 0, w, h * 0.45); }],
    wide: [130, 140, sash('#ece9e2', '#7a7f80')], win: [90, 120, sash('#ece9e2', '#5d6568')], name: [90, 110, (g, w, h) => { ground(g, w, h, '#5fb99b'), box(g, '#fff', 10, 6, 20, 8), box(g, '#c23b47', 16, 0, 8, 20); for (const [k, t] of ['ATHENS', 'MEMORIAL', 'CLINIC'].entries()) says(g, t, w * 0.5, 50 + k * 18, w * 0.88, 'plain', 14, '#b32f3c'); }],
    parking: [150, 80, (g, w, h) => { ground(g, w, h, '#f1efea'), (g.strokeStyle = '#c23b47'), (g.lineWidth = 6), g.beginPath(), g.arc(w / 2, 24, 17, 0, 7), g.stroke(), says(g, 'P', w / 2, 25, 20, 'plain', 22, '#22242a'), says(g, 'ΣΤΑΣΗ ΑΣΘΕΝΟΦΟΡΩΝ', w / 2, 53, w * 0.92, 'plain', 13, '#22242a'), box(g, '#22242a', w * 0.32, 62, w * 0.36, 12); }],
  },
  glows: [['S', 12.4, 1.2, 3, 1.7, 2, 1.9], ['T', 2.3, 1.2, 3, 1.7, 2, 1.9]],
};

const PLASTER = 0xeac88a, PALE = 0xf2e3bd, STONE = 0xb3a99b, FRAME = 0xd8cfbd;
const RO = [[2.5, -26.4, 0], [10.4, -14.9, 1], [-1.6, -6.8, 1], [-9.4, -18.3, 0]], os = long(RO, 2), ot = long(RO, 1), OG = 4.6, OF = 3.8;
const OS = [3.3, 7, 10.7], OT = [3.9, 9.6, 11.4];
/** The foot of the walls, where one piece lies over the other. */
const foot = (seed) => wallWith('#7d694a', (g, w, h) => { bubbles(g, w * 0.02, h * 0.2, w * 0.55, h * 0.68, seed, '#8b9296', '#22262b', 6), bubbles(g, w * 0.62, h * 0.12, w * 0.32, h * 0.72, seed + 5, '#26333f', '#86b3c4', 4), scribble(g, w, h, seed + 9, 12, ['#26262a', '#a8433e', '#3c9a8a', '#d9d6cf'], 1.3); });
const corner = {
  name: 'odos-smolensky corner', at: [443, -1197], seed: 16584, style: 1, levels: 4, gf: OG, fh: OF, back: 1, first: 9, paint: PALE, ring: RO,
  frames: { T: { wall: 1 }, S: { wall: 2 } }, storeys: { 1: [[ot, 'blind']], 2: [[os, 'blind']] },
  plain: [['S', 0, null, -0.8, OG, 0, PLASTER, 0.2], ['T', 0, null, -0.8, OG, 0, PLASTER, 0.2], ['S', 0, null, OG, 12, 0.03, PALE], ['T', 0, null, OG, 12, 0.03, PALE]], panes: [],
  boxes: [
    ...[['S', os], ['T', ot]].flatMap(([f, w]) => [[f, 0, w, -0.8, 0.5, 0, 0.12, STONE], ...[1.75, 2.4, 3.05, 3.7].map((y) => [f, 0, w, y, y + 0.05, 0, 0.025, 0xa8834b]), [f, 0, w, OG - 0.28, OG + 0.08, 0, 0.22, 0xe2cd9c], [f, 0, w, OG + 0.55, OG + 0.68, 0, 0.1, 0xe2cd9c], [f, 0, w, 11.75, 12.2, 0, 0.35, 0xe6d8b4]]),
    ...each([OS[0], OS[2]], (u) => trim('S', u, 0.6, 1.4, 3.6, FRAME)), ...trim('S', OS[1], 0.72, 0.1, 3.5, FRAME, false), ...each(OT, (u) => trim('T', u, 0.6, 1.4, 3.6, FRAME)),
    ...each([1, 2], (k) => { const y = OG + OF * (k - 1); return [...each(OS, (u) => trim('S', u, 0.52, y + 0.9, y + 3.05, FRAME)), ...each([OT[0], 10.5], (u) => trim('T', u, 0.52, y + 0.9, y + 3.05, FRAME))]; }),
    // the balconies of the second floor, and the terrace that reaches out over the street
    ['S', 1.9, 4.7, 8.3, 8.48, 0, 0.95, 0xc9bda2], ['S', 9.3, 12.1, 8.3, 8.48, 0, 0.95, 0xc9bda2], ...corbels('S', [2.4, 4.2, 9.8, 11.6], 8.42, 0xc9bda2), ['S', 2, 12, 11.98, 12.24, 0.35, 1.05, 0xd9cba9],
    ['T', 8.4, 12.6, 4.6, 4.8, 0, 0.95, 0xc9bda2], ['T', 8.4, 12.6, 8.3, 8.48, 0, 0.95, 0xc9bda2], ...corbels('T', [9, 12], 4.72, 0xc9bda2), ...corbels('T', [9, 12], 8.42, 0xc9bda2), ['T', 7.6, 13.4, 11.98, 12.24, 0.35, 1.1, 0xd9cba9],
    ['T', 0.95, 1.05, 0.5, 11.7, 0, 0.11, 0xcdbb90],
  ],
  rounds: [['S', OS[1], 0, 1.15, 4.58, 4.8, 0xc9bda2, -90, 90], ['S', OS[1], 0, 1.1, 4.8, 5.7, 0x57564f, -90, 90]],
  rails: [['S', 1.9, 4.7, 8.48, 0.95, 0.92, 'ornate', 0x55544e], ['S', 9.3, 12.1, 8.48, 0.95, 0.92, 'ornate', 0x55544e], ['S', 2, 12, 12.24, 0.95, 1.02, 'ornate', 0x55544e], ['T', 8.4, 12.6, 4.8, 0.95, 0.92, 'ornate', 0x55544e], ['T', 8.4, 12.6, 8.48, 0.95, 0.92, 'ornate', 0xd4cfc2], ['T', 7.6, 13.4, 12.24, 0.95, 1.07, 'ornate', 0xd4cfc2]],
  boards: [
    ['S', 0.1, 2.35, 0.5, 1.72, 0.05, 'footB'], ['S', 11.65, os, 0.5, 1.72, 0.05, 'footB'], ['S', 4.25, 5.9, 0.5, 1.72, 0.05, 'footC'], ['T', 0, 2.95, 0.5, 1.72, 0.05, 'footA'], ['T', 4.85, 8.6, 0.5, 1.72, 0.05, 'footB'], ['T', 12.45, ot, 0.5, 1.72, 0.05, 'footC'],
    ...[OS[0], OS[2]].map((u) => ['S', u - 0.6, u + 0.6, 1.4, 3.6, 0.05, 'slats']), ...OT.map((u) => ['T', u - 0.6, u + 0.6, 1.4, 3.6, 0.05, 'slats']), ['S', OS[1] - 0.72, OS[1] + 0.72, 0.1, 3.5, 0.06, 'door'],
    ...[1, 2].flatMap((k) => { const y = OG + OF * (k - 1); return [...OS.map((u, j) => ['S', u - 0.52, u + 0.52, y + 0.9, y + 3.05, 0.05, (j + k) % 2 ? 'slats' : 'half']), ...[OT[0], 10.5].map((u, j) => ['T', u - 0.52, u + 0.52, y + 0.9, y + 3.05, 0.05, j + k > 2 ? 'half' : 'slats'])]; }),
  ],
  pictures: { slats: [110, 200, leaves('#4c5763', '#39424c', '#b9b1a0')], half: [100, 200, leaves('#4c5763', '#39424c', '#b9b1a0', true)], door: [...less(0.75, 130, 310, door('#5e3c3a', '#432a29', '#39302f'))], footA: [...less(0.8, 300, 124, foot(12))], footB: [...less(0.8, 230, 124, foot(27))], footC: [160, 124, foot(44)] },
};

// ---- towards Ζωοδόχου Πηγής: the ochre house with four bays, and the car workshop on the corner
const OCHRE = 0xecd09a, WOOD = '#7d6036';
const RH = [[-1.4, 30.2, 2], [-2.9, 30.9, 2], [-8, 22.8, 0], [4.6, 15.5, 1], [9.2, 22.5, 0]], hs = long(RH, 3);
const bays = {
  name: 'odos-smolensky bays', at: [415, -1240], seed: 6085, style: 1, levels: 2, gf: 3.75, fh: 3.1, back: 0, first: 9, paint: OCHRE, worn: 0.35, ring: RH,
  frames: { S: { wall: 3 } }, storeys: { 3: [[hs, 'blind']] }, plain: [['S', 0, null, -0.8, 3.75, 0, OCHRE, 0.45]], panes: [],
  boxes: [
    ['S', 0, hs, 6.35, 6.55, 0, 0.2, 0xb59a72], ['S', 0, hs, 6.55, 6.85, 0, 0.42, 0xa88c66], ['S', 0, hs, 6.85, 7.7, 0, 0.06, 0xcdb084], ['S', 3.95, 5.5, 3.45, 3.65, 0, 0.3, 0xd2b27c],
    ...[0.42, 1.5, 4, 5.25].map((u) => ['S', u - 0.14, u + 0.14, -0.8, 3.2, 0, 0.14, 0xd9c9a6]), ...[0.42, 1.5, 4, 5.25].map((u) => ['S', u - 0.2, u + 0.2, 3.2, 3.38, 0, 0.2, 0xd9c9a6]),
    ...[[1.95, 3.85], [5.75, 7.8]].flatMap(([a, z]) => [['S', a, z, 3.68, 3.85, 0, 0.8, 0xcdb58c], ...corbels('S', [a + 0.3, z - 0.3], 3.78, 0xcdb58c)]), ...[1.7, 4.05, 5.6, 8.05].map((u) => ['S', u - 0.13, u + 0.13, 3.85, 6.35, 0, 0.07, 0xe0c794]),
  ],
  rails: [['S', 1.95, 3.85, 3.85, 0.95, 0.77, 'ornate', 0x3a3b3a], ['S', 5.75, 7.8, 3.85, 0.95, 0.77, 'ornate', 0x3a3b3a]],
  boards: [
    ['S', 0.6, 1.35, 0.05, 3.15, 0.05, 'door'], ['S', 4.2, 5.05, 0.05, 3.15, 0.05, 'door'], ['S', 2.45, 3.35, 1.25, 3.2, 0.05, 'grey'], ['S', 6.2, 7.1, 1.25, 3.2, 0.05, 'grey'],
    ['S', 1.7, 3.8, 0.1, 1.05, 0.04, 'piece'], ['S', 5.5, hs, 0.1, 1.05, 0.04, 'pink'], ['S', 3.42, 3.84, 1.1, 2.8, 0.03, 'tags'], ['S', 7.3, hs, 1.1, 3, 0.03, 'tags'],
    ['S', 0.6, 1.4, 4.35, 6, 0.05, 'pane'], ['S', 2.45, 3.35, 3.9, 6.1, 0.05, 'open'], ['S', 4.4, 5.3, 4.35, 6, 0.05, 'open'], ['S', 6.3, 7.2, 3.9, 6.1, 0.05, 'open'],
  ],
  pictures: {
    door: [...less(0.75, 90, 310, door(WOOD, '#6d5128', '#2e2a28'))], grey: [90, 195, leaves('#7d7983', '#64606b', '#a8906a')], open: [...less(0.72, 90, 200, leaves('#8b8885', '#716e6b', '#a8906a', true))], pane: [80, 165, sash('#8d8a80', '#5c676b')],
    piece: [210, 95, wallWith('#a08a62', (g, w, h) => { box(g, '#8d3763', 0, h * 0.1, w, h * 0.9), bubbles(g, w * 0.08, h * 0.2, w * 0.82, h * 0.7, 6, '#2fa98a', '#e9f0ea', 5); })], pink: [280, 95, wallWith('#a89a80', (g, w, h) => bubbles(g, w * 0.04, h * 0.15, w * 0.8, h * 0.75, 17, '#d9568f', '#2c2330', 5))], tags: [...less(0.75, 90, 170, wallWith('#8a7350', (g, w, h) => scribble(g, w, h, 63, 9, ['#2c2a2a', '#5a4a9a', '#3c5a46'])))],
  },
};

const VANILLA = 0xe3cda0, IRON = 0x5b4038;
function rabbit(g, x, y, s) { // a hare in overalls with a spanner, as the sign has one
  const oval = (col, a, b, rx, ry, turn = 0) => ((g.fillStyle = col), g.beginPath(), g.ellipse(x + a * s, y + b * s, rx * s, ry * s, turn, 0, 7), g.fill());
  oval('#8f979d', -5, -46, 4, 15, -0.2), oval('#8f979d', 5, -46, 4, 15, 0.25), oval('#8f979d', 0, -27, 10, 11), oval('#f0eee8', 2, -23, 6, 6), oval('#24408f', 0, 4, 11, 21), oval('#24408f', -7, 28, 5, 14, 0.15), oval('#24408f', 7, 28, 5, 14, -0.15), oval('#f0eee8', -9, 42, 8, 4), oval('#f0eee8', 10, 42, 8, 4), oval('#8f979d', 14, -4, 12, 3.5, -0.4), oval('#22242a', -3, -30, 1.5, 2.5), oval('#22242a', 4, -30, 1.5, 2.5);
  (g.strokeStyle = '#5a5f66'), (g.lineWidth = 3.5 * s), g.beginPath(), g.moveTo(x + 4 * s, y - 14 * s), g.lineTo(x + 38 * s, y - 2 * s), g.stroke();
}
function service(g, w, h) {
  ground(g, w, h, '#23367f'), box(g, '#f0cf1f', 8, 8, w - 16, h - 16);
  says(g, 'ΣΥΝΕΡΓΕΙΟ ΑΥΤΟΚΙΝΗΤΩΝ', w * 0.42, h * 0.27, w * 0.75, 'plain', h * 0.25, '#23367f'), says(g, 'RABBIT SERVICE', w * 0.42, h * 0.54, w * 0.56, 'brush', h * 0.25, '#c22c25'), says(g, 'ΕΠΙΣΚΕΥΕΣ-ΒΕΛΤΙΩΣΕΙΣ-SERVICE', w * 0.42, h * 0.8, w * 0.72, 'plain', h * 0.15, '#1c2247');
  rabbit(g, w * 0.89, h * 0.54, h / 118);
}
/** A bay of the workshop: iron panes over white sheets, and a railing before it. */
const bay = (metal, sheet, rail, seed, inside) => (g, w, h) => {
  ground(g, w, h, metal); const r = dice(seed);
  for (let k = 0; k < 3; k++) for (const [y, a] of [[0.02, 0.29], [0.33, 0.13]]) { const f = g.createLinearGradient(0, 0, w, h * 0.5); f.addColorStop(0, '#6e6f66'), f.addColorStop(1, '#33342f'), (g.fillStyle = f), g.fillRect(w * (0.015 + k * 0.33), h * y, w * 0.31, h * a); }
  box(g, sheet, w * 0.015, h * 0.49, w * 0.97, h * 0.51), inside?.(g, w, h), scribble(g, w, h * 0.55, seed, 5, ['#d9d9d2', '#b7bdb6'], 1.3);
  box(g, rail, 0, h * 0.62, w, 6); for (let x = 3; x < w; x += 12 + r()) box(g, rail, x, h * 0.62, 5, h * 0.38);
};
const RB = [[-33, 24.9, 1], [-2.4, 5.3, 1], [4.6, 15.5, 0], [-8, 22.8, 0], [-5.6, 26.7, 2], [-24.1, 38, 0]], bs = long(RB, 1), bz = long(RB, 0);
const workshop = {
  name: 'odos-smolensky workshop', at: [415, -1240], seed: 6077, levels: 5, gf: 4.4, fh: 3.05, back: 1, first: 1, paint: VANILLA, slab: [0.5, 0xe8d9b8], sun: true, ring: RB,
  flats: { rail: 'bars', iron: IRON, cloth: 0xc94f34 },
  frames: { Z: { wall: 0 }, S: { wall: 1 } }, storeys: { 1: [[bs, 'flats']], 0: [[7.6, 'flats'], [11.4, 'blind', { tint: 0xdcc093 }], [bz, 'flats']] },
  plain: [['S', 0, null, -0.8, 4.4, 0, 0xe0d3b6, 0.35], ['Z', 0, 11.4, -0.8, 4.4, 0, 0xd9c19a, 0.5], ['Z', 11.4, null, -0.8, 4.4, 0, 0x8a7f6e, 0.5]],
  panes: [1, 2, 3].map((k) => ['Z', 8.7, 10.2, 4.4 + 3.05 * k - 2.1, 4.4 + 3.05 * k - 0.6, 0.04, SHOP, OFFICE, 1, k]),
  boxes: [
    ...[0, 3.4, 7.35, bs - 0.35].map((u) => ['S', u, u + 0.35, -0.8, 4.3, 0, 0.14, 0xe9e1cd]), ['Z', 0, 0.6, -0.8, 4.3, 0, 0.14, 0xe9e1cd], ['Z', 7.4, 8.2, -0.8, 4.3, 0, 0.14, 0xe9e1cd], ['Z', 11.1, 11.7, -0.8, 4.3, 0, 0.14, 0xe9e1cd],
    ['S', 7.7, 12.4, 2.72, 4.12, 0.14, 0.24, 0x23367f], ['Z', 11.7, bz, 2.15, 3.1, 0, 0.3, 0xcbb994], ...[17, 23, 29, 35].map((u) => ['Z', u, u + 0.45, -0.8, 2.15, 0, 0.12, 0xcbb994]),
  ],
  boards: [
    ['S', 0.36, 3.38, 0, 4.05, 0.05, 'maroon'], ['S', 3.76, 7.34, 0, 4.05, 0.05, 'white'], ['S', 7.71, bs - 0.36, 0, 2.7, 0.05, 'open', 0.12], ['S', 7.7, 12.4, 2.72, 4.12, 0.26, 'service', 0.12],
    ['Z', 0.62, 7.38, 0, 4.05, 0.05, 'white'], ['Z', 8.22, 11.08, 0, 2.6, 0.04, 'tags'], ...[12, 18, 24, 30].map((u) => ['Z', u, u + 4.9, 0, 2.12, 0.05, 'garage']),
  ],
  pictures: {
    maroon: [...less(0.62, 240, 320, bay('#6b4540', '#8c9288', '#8a746c', 11))], white: [...less(0.62, 300, 320, bay('#dcd6c6', '#d9d7cc', '#ece8dc', 29, (g, w, h) => { box(g, '#c08a3f', w * 0.02, h * 0.49, w * 0.22, h * 0.5), box(g, '#24458f', w * 0.66, h * 0.52, w * 0.32, h * 0.08); }))],
    open: [...less(0.6, 330, 190, (g, w, h) => { ground(g, w, h, '#2d2a28'); for (const x of [0, 0.34, 0.67, 0.985]) box(g, '#dcd6c6', w * x, 0, 6, h); box(g, '#dcd6c6', 0, h * 0.2, w, 5), box(g, '#a33a30', w * 0.36, h * 0.55, w * 0.25, h * 0.2), box(g, '#c9ced0', w * 0.7, h * 0.3, w * 0.2, h * 0.25), box(g, '#e4e3dc', w * 0.06, h * 0.3, w * 0.12, h * 0.09), box(g, '#d0a92e', w * 0.2, h * 0.36, w * 0.06, h * 0.12); box(g, '#ece8dc', 0, h * 0.42, w, 6); for (let x = 3; x < w; x += 12) box(g, '#ece8dc', x, h * 0.42, 5, h); })],
    service: [500, 149, service], tags: [...less(0.75, 230, 208, wallWith('#a68a62', (g, w, h) => scribble(g, w, h, 90, 14, ['#2b2a2c', '#5a4090', '#a63c35', '#3a7f82'], 1.3)))], garage: [...less(0.7, 220, 100, roller('#5a4a44', '#463934', (g, w, h) => scribble(g, w, h, 71, 4, ['#a8a59c'], 1.3)))],
  },
  glows: [['S', 10, 1.2, 2.6, 1.8, 1.7, 1.3]],
};

export const PORTRAITS = { '20_22': { 21497: trik }, '19_22': { 20988: mansion, 20987: low, 6068: thirties, 3190: clinic, 16584: corner, 6085: bays, 6077: workshop } };
