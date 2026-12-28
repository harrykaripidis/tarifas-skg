// The rounded interwar house beside the school in Κυψέλη, near Φωκίωνος Νέγρη. Measured on Mapillary 479239644039171, 443075614504089, 511573230734170 and 751589366051016 (July 2022).
// The map cuts the corner with two short walls where the house has a quarter circle: the ring is rounded here, and the balconies are discs about the same centre.
import { ground, says } from './draw.js';

const AT = [300, -2580];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const RAD = Math.PI / 180, R = 2.5, TURN = 83.4;
// T is where the street front ends and the curve begins; along and out are the directions of that front.
const T = [-2.055, 4.21], along = [0.447, -0.894], out = [0.894, 0.447];
const spot = (deg, r) => [r * Math.sin(deg * RAD), -R + r * Math.cos(deg * RAD)];
const onMap = ([u, o]) => [T[0] + along[0] * u + out[0] * o, T[1] + along[1] * u + out[1] * o];
const STEPS = 6;
const curve = Array.from({ length: STEPS + 1 }, (_, k) => [...onMap(spot((-TURN * k) / STEPS, R)), 1]);

const GF = 3.6, FH = 3.3, TOP = GF + 3 * FH, HEAD = 14.35;
const WHITE = 0xfbf7ec, CREAM = 0xe9dcc0, YELLOW = 0xe5d8ab, IRON = 0x4a4d4a, TILE = 0x8f5440, LINE = 0x8d8678;

const slats = (g, x, y, w, h, light, dark) => { (g.fillStyle = light), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let k = y + 4; k < y + h; k += 6) g.fillRect(x, k, w, 1.6); };
function blind(g, w, h) { ground(g, w, h, '#33403a'), slats(g, 5, 6, w - 10, h - 10, '#a9a9a2', '#7f807a'); }
function bare(g, w, h) { // the paint has come off these shutters
  ground(g, w, h, '#38423a'), slats(g, 6, 7, w - 12, h - 12, '#d5cdbd', '#a79d8b'); const r = dice(9);
  for (let k = 0; k < 60; k++) (g.fillStyle = k % 3 ? 'rgba(150,130,105,.45)' : 'rgba(240,235,225,.6)'), g.fillRect(8 + (w - 40) * r(), 8 + (h - 18) * r(), 8 + 20 * r(), 2 + 3 * r());
}
function half(g, w, h) {
  ground(g, w, h, '#2f4438'), slats(g, 7, 8, w - 14, h * 0.62, '#d9d9d4', '#adada8'), (g.fillStyle = '#f1f0ea'), g.fillRect(7, h * 0.68, w - 14, h * 0.29);
  for (let k = 0; k < 4; k++) (g.fillStyle = '#2f3f50'), g.fillRect(14 + ((w - 20) * k) / 4, h * 0.71, (w - 20) / 4 - 9, h * 0.23);
}
function door(g, w, h) {
  ground(g, w, h, '#2c5a41'), (g.fillStyle = '#1d2a26'), g.fillRect(w * 0.1, h * 0.05, w * 0.8, h * 0.13), g.fillRect(w * 0.16, h * 0.23, w * 0.68, h * 0.5);
  (g.fillStyle = '#4b7d62'); for (let k = 1; k < 5; k++) g.fillRect(w * (0.16 + 0.136 * k) - 1, h * 0.23, 2, h * 0.5); (g.fillStyle = '#c9c5b4'), g.fillRect(w * 0.88, h * 0.5, 4, h * 0.09);
}
function notice(g, w, h) {
  ground(g, w, h, '#2f5a43'), (g.fillStyle = '#d8d9d6'), g.fillRect(w * 0.2, h * 0.05, w * 0.75, h * 0.9), (g.fillStyle = '#c8414a'), g.fillRect(w * 0.3, h * 0.13, w * 0.3, h * 0.2);
  (g.fillStyle = '#8d9296'); for (let k = 0; k < 6; k++) g.fillRect(w * 0.3, h * (0.42 + 0.08 * k), w * (k % 2 ? 0.4 : 0.55), 3);
}
function brand(g, w, h) {
  const m = w / 3.3; ground(g, w, h, '#fbf7ec');
  (g.fillStyle = '#d3203f'), g.beginPath(), g.moveTo(m * 0.02, h * 0.05), g.lineTo(m * 0.98, 0), g.lineTo(m * 1.04, h * 0.76), g.lineTo(m * 0.06, h * 0.76), g.fill();
  (g.fillStyle = '#8cc63f'), g.beginPath(), g.moveTo(m * 0.34, h * 0.13), g.lineTo(m * 0.9, h * 0.4), g.lineTo(m * 0.36, h * 0.66), g.fill();
  says(g, 'ΒΕΡΓΙΟΠΟΥΛΟΣ', m * 2.17, h * 0.38, m * 2, 'plain', m * 0.27, '#4a4a4c'), (g.fillStyle = '#dfe08a'), g.fillRect(0, h * 0.83, w, h * 0.17);
  says(g, 'ΕΚΠΑΙΔΕΥΤΙΚΟΣ ΟΡΓΑΝΙΣΜΟΣ', w * 0.5, h * 0.92, w * 0.94, 'plain', h * 0.13, '#3d5a35');
}
/** Tags that nobody can read. */
const scrawl = (g, r, x, y, wide, size, col, thick) => {
  (g.strokeStyle = col), (g.lineWidth = thick), (g.lineJoin = 'round'), g.beginPath();
  for (let a = x; a < x + wide; a += size * 0.8) { g.moveTo(a, y + size * r()); for (let k = 0; k < 4; k++) g.lineTo(a + size * 0.75 * r(), y + size * r()); } g.stroke();
};
const tags = (back, list) => (g, w, h) => { ground(g, w, h, back); const r = dice(23); for (const [x, y, wide, size, col, thick] of list) scrawl(g, r, x * w, y * h, wide * w, size * h, col, thick); };
function lot(g, w, h) { // the wall of the house that was pulled down: plaster in patches, tags, creeper
  ground(g, w, h, '#cdbba6'); const r = dice(31);
  for (let k = 0; k < 90; k++) (g.fillStyle = ['rgba(222,208,190,.5)', 'rgba(170,148,126,.35)', 'rgba(205,170,150,.4)'][k % 3]), g.beginPath(), g.ellipse(w * r(), h * r(), 10 + 34 * r(), 6 + 18 * r(), r() * 3, 0, 7), g.fill();
  (g.fillStyle = '#8d7460'), g.fillRect(0, h * 0.47, w * 0.7, 5), g.fillRect(0, h * 0.93, w, h * 0.07);
  scrawl(g, r, w * 0.08, h * 0.2, w * 0.45, h * 0.13, '#3c3a40', 7), scrawl(g, r, w * 0.03, h * 0.5, w * 0.2, h * 0.06, '#6d5590', 4), scrawl(g, r, w * 0.05, h * 0.72, w * 0.4, h * 0.13, '#9c3b3c', 5), scrawl(g, r, w * 0.42, h * 0.66, w * 0.2, h * 0.16, '#8d8791', 8);
  for (let k = 0; k < 1500; k++) {
    const y = r(), edge = 0.5 + 0.22 * y + 0.07 * Math.sin(y * 19) + 0.04 * Math.sin(y * 47), x = edge + (1.02 - edge) * Math.sqrt(r());
    (g.fillStyle = ['#3f5a28', '#57752f', '#2f4722', '#6c8a3e'][k % 4]), g.beginPath(), g.ellipse(w * x, h * y * 0.95, 4 + 5 * r(), 3 + 3 * r(), r() * 3, 0, 7), g.fill();
  }
}
function meters(g, w, h) { ground(g, w, h, '#3b3d3e'); scrawl(g, dice(5), w * 0.08, h * 0.2, w * 0.8, h * 0.5, '#a9aaa8', 2); }

// Left end of the balconies on the side of the trees, and how far they stand out.
const SIDE = 15.7, LEFT = 12.4, BIG_R = 3.35, OUT = BIG_R - R;
const upper = [GF + FH, GF + 2 * FH], END = Math.acos(R / BIG_R) / RAD;
const CHORDS = 8, turn = (k) => -TURN + ((TURN + END) * k) / CHORDS;
const chords = Object.fromEntries(Array.from({ length: CHORDS }, (_, k) => [`r${k}`, { wall: 7, from: spot(turn(k), BIG_R - 0.05), to: spot(turn(k + 1), BIG_R - 0.05) }]));
const long = (k) => Math.hypot(...[0, 1].map((i) => chords[`r${k}`].to[i] - chords[`r${k}`].from[i]));
const LOW_R = R + 0.75, LOW = 4, low = (k) => -TURN + (TURN * k) / LOW;
const lows = Object.fromEntries(Array.from({ length: LOW }, (_, k) => [`l${k}`, { wall: 7, from: spot(low(k), LOW_R - 0.05), to: spot(low(k + 1), LOW_R - 0.05) }]));
const lowLong = 2 * (LOW_R - 0.05) * Math.sin((TURN / LOW / 2) * RAD);
const bends = ['c0', 'c1', 'c2', 'c3', 'c4', 'c5'], CHORD = 2 * R * Math.sin((TURN / STEPS / 2) * RAD);

const house = {
  name: 'kypselis-fokionos-h7 round', at: AT, seed: 25259, levels: 4, gf: GF, fh: FH, back: 0, first: 1, sun: false, paint: WHITE, slab: [0.2, CREAM],
  ring: [[-19.6, -4.5, 2], [-16.6, -4, 2], [-15.6, -7.2, 2], [-10.3, -7, 2], [-10.8, -5.4, 2], [-6.8, -4.5, 2], [-5.8, -6.6, 1], [1.7, -3.3, 1], ...curve, [-19.9, 0.1, 0]],
  frames: { L: { wall: 6 }, F: { wall: 7 }, ...Object.fromEntries(bends.map((n, k) => [n, { wall: 8 + k }])), S: { wall: 14 }, ...chords, ...lows },
  storeys: { 6: [[8.19, 'blind', { tint: 0xc4b6a4, worn: 0.6 }]], 7: [[8.4, 'blind']], ...Object.fromEntries(bends.map((_, k) => [8 + k, [[CHORD, 'blind', { tint: CREAM }]]])), 14: [[SIDE, 'blind', { tint: CREAM }]] },
  plain: [['L', 0, null, -0.8, GF, 0, 0xc4b6a4], ['F', 0, null, -0.8, GF, 0, WHITE], ...bends.map((n) => [n, 0, null, -0.8, GF, 0, YELLOW]), ['S', 0, null, -0.8, GF, 0, YELLOW]],
  panes: [],
  boxes: [
    ['F', 0, 8.4, TOP, HEAD, -0.25, 0, WHITE], ['S', 0, SIDE, TOP, HEAD - 0.01, -0.25, 0, CREAM], ['L', 0.26, 8.1, TOP, HEAD - 0.02, -0.25, 0, 0xc4b6a4], ['F', 0, 8.45, HEAD, HEAD + 0.08, -0.3, 0.1, TILE],
    ...[4.35, 7.65, 10.95].map((y) => ['F', 3.55, 6.65, y - 0.09, y, 0, 0.1, 0xb9ab8e]),
    ['F', 4.3, 7.5, 2.68, 2.84, 0, 0.5, TILE], ['F', 5.6, 6.85, -0.4, 0.08, 0, 0.3, 0xcfcabd], ['F', 0.6, 1.4, 2.25, 2.85, 0, 0.32, 0xd9d8d2], ['F', 2.3, 3.15, 0, 0.95, 0, 0.28, 0x3b3d3e], ['F', 7.72, 7.78, 0, 13.4, 0, 0.06, 0xd9c0aa],
    ...upper.flatMap((y) => [['S', LEFT, SIDE, y - 0.2, y + 0.62, 0, OUT, CREAM], ['S', LEFT, SIDE, y + 0.02, y + 0.07, 0, OUT + 0.02, LINE]]),
    ['S', LEFT, SIDE, GF - 0.2, GF + 0.75, 0, 0.75, CREAM], ['F', 0, 1.35, GF - 0.2, GF + 0.75, 0, 0.75, CREAM], ['S', LEFT, SIDE, GF + 0.02, GF + 0.07, 0, 0.77, LINE], ['F', 0, 1.37, GF + 0.02, GF + 0.07, 0, 0.77, LINE],
    ['S', 12.9, SIDE, 12.8, 12.92, 0, 0.3, TILE],
  ],
  rounds: [
    ...upper.flatMap((y) => [['F', 0, -R, BIG_R, y - 0.2, y + 0.62, CREAM, -TURN, END], ['F', 0, -R, BIG_R + 0.02, y + 0.02, y + 0.07, LINE, -TURN, END], ['S', LEFT, 0, OUT, y - 0.2, y + 0.62, CREAM, -90, 0]]),
    ['F', 0, -R, LOW_R, GF - 0.2, GF + 0.75, CREAM, -TURN, 0], ['F', 0, -R, LOW_R + 0.02, GF + 0.02, GF + 0.07, LINE, -TURN, 0],
    ['F', 0, -R, R, TOP, HEAD - 0.01, CREAM, -TURN, 0], ['F', 0, -R, R + 0.3, 12.8, 12.92, TILE, -TURN, -30],
  ],
  rails: [
    ...upper.flatMap((y) => [['S', LEFT, SIDE, y + 0.62, 0.32, OUT - 0.05, 'bars', IRON], ...Array.from({ length: CHORDS }, (_, k) => [`r${k}`, 0, long(k), y + 0.62, 0.32, 0, 'bars', IRON])]),
    ['S', LEFT, SIDE, GF + 0.75, 0.32, 0.7, 'ornate', IRON], ['F', 0, 1.35, GF + 0.75, 0.32, 0.7, 'ornate', IRON], ...Array.from({ length: LOW }, (_, k) => [`l${k}`, 0, lowLong, GF + 0.75, 0.32, 0, 'ornate', IRON]),
  ],
  boards: [
    ['F', 3.65, 6.55, 4.35, 5.6, 0.05, 'half'], ['F', 3.65, 6.55, 7.65, 8.9, 0.05, 'bare'], ['F', 3.65, 6.55, 10.95, 12.2, 0.05, 'bare'],
    ['F', 3.65, 6.95, 2.88, 4.12, 0.06, 'brand', 0.08], ['F', 5.7, 6.75, 0.08, 2.4, 0.05, 'door'], ['F', 4.55, 5.55, 0.95, 2.4, 0.05, 'notice'], ['F', 2.32, 3.13, 0.02, 0.93, 0.3, 'meters'],
    ['F', 0.05, 2.25, 0.1, 2.2, 0.04, 'black'], ['S', 11.6, 15.6, 0.1, 1.25, 0.04, 'purple'], ['S', 13.3, 15.6, 1.3, 2.95, 0.05, 'blind'], ['c2', 0, CHORD, 1.3, 2.95, 0.05, 'blind'], ['c1', 0, CHORD, 1.3, 2.95, 0.05, 'blind'],
    ...[GF, ...upper].flatMap((y) => [['S', 13.4, SIDE, y + 0.1, y + 2.35, 0.05, 'blind'], ['c5', 0, CHORD, y + 0.1, y + 2.35, 0.05, 'blind'], ['c4', 0, CHORD, y + 0.1, y + 2.35, 0.05, 'blind']]),
    ...[2.2, 7].flatMap((u) => [1.3, ...[GF, ...upper].map((y) => y + 0.9)].map((y) => ['S', u, u + 2, y, y + 1.45, 0.05, 'blind'])),
    ['L', 0.02, 8.1, 0, 7.2, 0.04, 'lot'],
  ],
  pictures: {
    half: [290, 125, half], bare: [290, 125, bare], blind: [170, 190, blind], brand: [429, 161, brand], door: [126, 278, door], notice: [100, 145, notice], meters: [81, 91, meters], lot: [486, 432, lot],
    black: [220, 210, tags('#fbf7ec', [[0.03, 0.08, 0.35, 0.2, '#2b2b2d', 3], [0.48, 0.05, 0.45, 0.22, '#2b2b2d', 4], [0.45, 0.4, 0.45, 0.42, '#2b2b2d', 4], [0.05, 0.42, 0.33, 0.13, '#7d62a8', 2]])],
    purple: [400, 115, tags('#e5d8ab', [[0.02, 0.1, 0.2, 0.35, '#2b2b2d', 3], [0.28, 0.08, 0.68, 0.32, '#6a4a86', 5], [0.32, 0.55, 0.25, 0.32, '#a3434a', 4]])],
  },
  street: [
    ['clear', 'F', 6, 2, 3.5, 'stuff'], ['clear', 'F', 9.5, 2, 2, 'stuff'], ['orange', 'F', 4.4, 2.4, 0.68], ['orange', 'F', 9.6, 2.5, 0.68], ...[1.8, 3.2, 5.4, 7.5, 9.3].map((u) => ['bollard', 'F', u, 3]),
    ...[5.6, 9.1, 12.2, 14.5].map((u) => ['mulberry', 'S', u, 4.5, 1.2]), ['mulberry', 'S', 7.2, 2.2, 0.7], ['mulberry', 'S', 10.8, 2.2, 0.7],
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '19_16': { 25259: house } };
