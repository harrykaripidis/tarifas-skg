// Αθηνάς with Ευριπίδου, beside the central market, measured on panoramas of 2023 and December 2025 (Mapillary 1408843264175608, 1210664737688086, 867687859768745, 1835635100648273,
// 1854109141875158, 1366432851462343, 2967038836814340, 2454869794691729, 3185722145054219, 665614618718836). See src/world/portrait.js for what the numbers are.
// The house on the side of the market stood behind scaffolding in the newest of them, and does so here.
import { BAKERY, SHOP, ground, plate, says } from './draw.js';

const AT = [-687, -489];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const oval = (g, col, x, y, a, b) => ((g.fillStyle = col), g.beginPath(), g.ellipse(x, y, a, b, 0, 0, 7), g.fill());
/** Scrawls of the spray can. */
function sprayed(g, w, h, s, n, cols) {
  const r = dice(s);
  for (let k = 0; k < n; k++) {
    g.strokeStyle = cols[k % cols.length], g.lineWidth = 2 + 2 * r(), g.lineCap = 'round';
    let x = w * (0.08 + 0.7 * r()), y = h * (0.25 + 0.6 * r()); g.beginPath(), g.moveTo(x, y);
    for (let q = 0; q < 7; q++) g.quadraticCurveTo(x + 24 * (r() - 0.3), y - 34 * r(), (x += 13 * r() + 3), (y += 30 * (r() - 0.5)));
    g.stroke();
  }
}
const slats = (g, x, y, w, h, col, dark) => { box(g, col, x, y, w, h); for (let k = y; k < y + h; k += 6) box(g, dark, x, k, w, 1.5); };
/** A canopy that goes round the corner in a bow: f0 ends where f1 begins. */
const bow = (f0, l0, f1, l1, cut, profile, col, a = 0) => ({ path: [[f0, a], [f0, l0 - cut], [f1, cut], [f1, l1]], col, profile });

// --- north-west: kitchenware, signs and stamps, groceries ---
const PLASTER = 0xc3b9ab;
function katou(g, x, y, k) { // the whole board, 14 m by 1.35 at 1 px = 1 cm, of which a picture shows a part
  g.save(), g.scale(k, k), g.translate(-x, -y);
  const f = g.createLinearGradient(0, 0, 1400, 0); f.addColorStop(0, '#d8606a'), f.addColorStop(0.5, '#c9252c'), f.addColorStop(1, '#d8636c');
  (g.fillStyle = f), g.fillRect(0, 0, 1400, 70), box(g, '#21356f', 0, 62, 1400, 42), box(g, '#e7e6e4', 0, 102, 1400, 33);
  oval(g, '#ecd9d6', 115, 54, 88, 50); g.strokeStyle = '#6d7484', g.lineWidth = 5;
  for (const [a, b, r] of [[80, 62, 20], [122, 52, 26], [158, 68, 17]]) g.strokeRect(a - r, b - r * 0.6, r * 2, r * 1.3), g.beginPath(), g.moveTo(a - r, b - r * 0.7), g.lineTo(a + r, b - r * 0.7), g.stroke();
  says(g, 'ΕΞΟΠΛΙΣΜΟΙ ΜΑΖΙΚΗΣ', 560, 22, 640, 'plain', 44, '#d6d2d0'), says(g, 'ΕΣΤΙΑΣΗΣ', 640, 55, 330, 'plain', 38, '#d6d2d0'), says(g, 'ΑΦΟΙ ΚΑΤΟΥ Ο.Ε', 680, 85, 560, 'plain', 42, '#f4f3f1');
  box(g, '#21356f', 6, 106, 150, 25), says(g, 'ΕΥΡΙΠΙΔΟΥ 34', 80, 119, 136, 'plain', 20, '#fff'), says(g, 'ΕΙΔΗ ΕΣΤΙΑΣΗΣ - ΞΕΝΟΔΟΧΕΙΩΝ', 460, 119, 540, 'plain', 27, '#25304f');
  oval(g, '#21356f', 1230, 66, 150, 62), oval(g, '#e9e7e6', 1230, 66, 142, 56);
  ['ΞΕΝΟΔΟΧΕΙΩΝ', 'ΕΣΤΙΑΤΟΡΙΩΝ', 'ΖΑΧΑΡΟΠΛΑΣΤΕΙΩΝ', 'ΝΟΣΟΚΟΜΕΙΩΝ', 'ΠΙΤΣΑΡΙΩΝ'].forEach((t, q) => says(g, t, 1230, 27 + q * 19, 230, 'plain', 17, '#21356f'));
  g.restore();
}
function katouShort(g, w, h) {
  box(g, '#c62b31', 0, 0, w, h * 0.56), box(g, '#21356f', 0, h * 0.54, w, h * 0.26), box(g, '#e4e3e1', 0, h * 0.8, w, h * 0.2);
  oval(g, '#e6d3cf', w * 0.13, h * 0.5, h * 0.3, h * 0.27); g.strokeStyle = '#6d7484', g.lineWidth = 3, g.strokeRect(w * 0.09, h * 0.42, 34, 20);
  says(g, 'ΕΞΟΠΛΙΣΜΟΙ ΜΑΖΙΚΗΣ', w * 0.54, h * 0.17, w * 0.84, 'plain', h * 0.21, '#dcd8d5'), says(g, 'ΕΣΤΙΑΣΗΣ', w * 0.56, h * 0.41, w * 0.5, 'plain', h * 0.21, '#dcd8d5'), says(g, 'ΑΦΟΙ ΚΑΤΟΥ Ο.Ε', w * 0.6, h * 0.67, w * 0.7, 'plain', h * 0.21, '#f4f3f1'), says(g, 'ΕΥΡΙΠΙΔΟΥ 34', w * 0.55, h * 0.9, w * 0.5, 'plain', h * 0.13, '#25304f');
}
/** Hundreds of small plates for doors, gates and cars, one against the other: what the shop at the corner makes. */
function plates(g, w, h) {
  ground(g, w, h, '#8f8b84'); const r = dice(29), words = ['P', 'ΣΦΡΑΓΙΔΕΣ', 'ΠΩΛΕΙΤΑΙ', 'ΑΘΗΝΑΣ', 'ΕΝΟΙΚΙΑΖΕΤΑΙ', '11', 'ΚΛΕΙΔΙΑ', 'ΕΙΣΟΔΟΣ', 'ΤΑΜΕΙΟ', '68-84', 'WC', 'ΓΡΑΦΕΙΟ', 'ΑΡΓΙΑ', '203'];
  const cols = [['#f1efe9', '#23376f'], ['#f1efe9', '#b8252b'], ['#1f3f93', '#fff'], ['#1f3f93', '#fff'], ['#f3c42e', '#20201f'], ['#c5282d', '#fff'], ['#e9e7e0', '#202326'], ['#e07a2a', '#fff']];
  for (let y = 3; y < h - 8;) {
    const hh = 15 + 9 * r();
    for (let x = 2; x < w - 6;) { const ww = 26 + 34 * r(), [back, ink] = cols[Math.floor(r() * cols.length)]; box(g, back, x, y, ww, hh - 2), says(g, words[Math.floor(r() * words.length)], x + ww / 2, y + hh / 2, ww - 4, 'plain', hh * 0.62, ink); x += ww + 2; }
    y += hh;
  }
}
function grocer(g, w, h) {
  ground(g, w, h, '#cfcdb4'), says(g, 'Παντοπωλείον', w * 0.5, h * 0.22, w * 0.86, 'didot', h * 0.33, '#22241f'), says(g, 'Τρόφιμα με άρωμα Ελλάδας', w * 0.5, h * 0.83, w * 0.8, 'lady', h * 0.19, '#22241f');
  g.strokeStyle = '#a92a24', g.lineWidth = 5, g.beginPath(), g.roundRect(w * 0.33, h * 0.4, w * 0.34, h * 0.28, h * 0.14), g.stroke();
  g.beginPath(), g.roundRect(w * 0.35, h * 0.44, w * 0.3, h * 0.2, h * 0.1), (g.fillStyle = '#a92a24'), g.fill(), says(g, 'ΚΟΛΙΟΣ', w * 0.5, h * 0.545, w * 0.24, 'plain', h * 0.16, '#efe9d6');
  g.strokeStyle = '#7f806c', g.lineWidth = 2; for (const s of [-1, 1]) for (let k = 0; k < 3; k++) g.beginPath(), g.arc(w * (0.5 + s * (0.24 + k * 0.05)), h * 0.55, h * (0.09 - k * 0.02), 0, 5), g.stroke();
}
function pitta(g, w, h) {
  ground(g, w, h, '#c9c6b0'), says(g, 'ΤΟ ΨΩΜΙ ΤΗΣ ΠΙΤΑΣ', w * 0.5, h * 0.13, w * 0.9, 'tight', h * 0.18, '#b03427');
  oval(g, '#4a4a45', w * 0.36, h * 0.6, w * 0.22, h * 0.27), oval(g, '#a7a596', w * 0.36, h * 0.52, w * 0.17, h * 0.14), box(g, '#6a6a62', w * 0.22, h * 0.58, w * 0.28, h * 0.12);
  ['ΠΙΤΕΣ', 'ΠΑΞΙΜΑΔΙΑ', 'ΖΥΜΑΡΙΚΑ', 'ΜΕΛΙ'].forEach((t, k) => says(g, t, w * 0.78, h * (0.36 + k * 0.14), w * 0.34, 'plain', h * 0.095, '#3a3b34'));
  g.strokeStyle = '#a92a24', g.lineWidth = 3, g.beginPath(), g.roundRect(w * 0.64, h * 0.85, w * 0.28, h * 0.11, 8), g.stroke();
}
/** Jars, bottles and rusks on lit shelves. */
function deli(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h), r = dice(17); f.addColorStop(0, '#f0d79c'), f.addColorStop(1, '#8a6a3c'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  for (let k = 0; k < 6; k++) {
    const y = h * (0.26 + k * 0.145);
    for (let x = 6; x < w - 10; x += 11 + 6 * r()) { const t = 12 + 15 * r(); box(g, ['#c98a35', '#7c3f1e', '#e4c777', '#5c6a35', '#b1482c', '#efe3c2', '#3c3524'][Math.floor(7 * r())], x, y - t, 9, t), box(g, '#ddd6c2', x + 1, y - t - 3, 7, 3); }
    box(g, 'rgba(230,240,230,.85)', 0, y, w, 3);
  }
  box(g, '#efece2', 0, 0, w, h * 0.13), says(g, 'ΜΕΛΙ ΛΑΚΩΝΙΑΣ', w / 2, h * 0.045, w * 0.86, 'plain', h * 0.062, '#b32c24'), says(g, 'ΠΑΞΙΜΑΔΙΑ ΣΠΑΡΤΗΣ', w / 2, h * 0.1, w * 0.8, 'plain', h * 0.045, '#23241f');
  for (const x of [0, 0.5, 1]) box(g, '#a9bdb0', w * x - 4, h * 0.13, 8, h);
}
/** Pots and pans in heaps, in a dark shop. */
function pans(g, w, h) {
  ground(g, w, h, '#15161a'); const r = dice(41);
  for (let k = 0; k < 90; k++) { const x = w * r(), y = h * (0.22 + 0.74 * r()), a = 8 + 12 * r(), c = ['#8d9196', '#c5c8ca', '#53575c', '#a43a35', '#3e5d7c', '#d9d4c8'][Math.floor(6 * r())]; r() < 0.5 ? box(g, c, x, y, a * 1.5, a) : oval(g, c, x, y, a, a * 0.45); }
  slats(g, 0, 0, w, h * 0.17, '#8b8f91', '#6b6f72');
}
/** White plates and trays behind glass. */
function crockery(g, w, h) {
  ground(g, w, h, '#55605f'); const r = dice(23);
  for (let k = 0; k < 6; k++) { const y = h * (0.17 + k * 0.155); box(g, 'rgba(215,230,228,.7)', 0, y, w, 2); for (let x = 14; x < w - 8; x += 20 + 12 * r()) { const c = r() < 0.12 ? '#b9443c' : r() < 0.2 ? '#33373a' : '#eceeec'; r() < 0.6 ? oval(g, c, x, y - 11, 11, 10) : box(g, c, x - 9, y - 12, 19, 11); } }
  for (const x of [0, 0.3, 0.68, 1]) box(g, '#dfe1df', w * x - 4, 0, 8, h); box(g, '#dfe1df', 0, 0, w, 6), box(g, '#dfe1df', 0, h - 10, w, 10);
}
/** A window high up in an old house: shutters closed, or fallen, or gone. */
const old = (kind, frame) => (g, w, h) => {
  ground(g, w, h, frame), box(g, '#23221f', w * 0.1, h * 0.05, w * 0.8, h * 0.95);
  if (kind === 'glass') box(g, '#4d5452', w * 0.14, h * 0.09, w * 0.33, h * 0.86), box(g, '#373d3c', w * 0.53, h * 0.09, w * 0.33, h * 0.86), box(g, '#8c877c', w * 0.47, h * 0.05, w * 0.06, h), box(g, '#8c877c', w * 0.1, h * 0.35, w * 0.8, 4);
  else for (const [x, ww] of kind === 'shut' ? [[0.12, 0.37], [0.51, 0.37]] : [[0.12, 0.2], [0.72, 0.17]]) slats(g, w * x, h * 0.07, w * ww, h * 0.92, '#76756d', '#4b4a45');
};
function scrawled(g, w, h) { ground(g, w, h, '#b9a9a8'), sprayed(g, w, h, 5, 14, ['#b03a5a', '#2c2b30', '#7a3f86', '#d2648a']); }

const S1 = [1.6, 4, 6.6, 9.7, 12.7], E1 = [2.6, 4.9, 7.1, 9.2, 11.3];
const kitchen = {
  name: 'athinas-evripidou-katou', at: AT, seed: 28744, style: 1, levels: 2, gf: 5.8, fh: 4.7, back: 0, first: 9, paint: PLASTER,
  ring: [[-20.1, -20.6, 0], [-6, -18.7, 1], [-8.9, -3.6, 1], [-23.5, -6.4, 0]],
  frames: { E: { wall: 1 }, S: { wall: 2 }, turn: { wall: 1, from: [0, -1.2], to: [1.2, 0] } },
  storeys: { 1: [[15.376, 'blind']], 2: [[14.866, 'blind']] },
  plain: [['E', 0, null, -0.8, 5.8, 0, 0xb9b3a8], ['S', 0, null, -0.8, 5.8, 0, 0xb9b3a8]],
  panes: [['E', 13.75, 15, 0, 2.9, 0.04, 14], ['S', 1.35, 2.7, 0, 2.75, 0.04, SHOP, BAKERY], ['S', 3.55, 4.7, 0, 2.75, 0.04, 14]],
  boxes: [
    ['E', 0, 1.3, -0.8, 5.6, 0, 0.12, 0xc9c6be], ['S', 14.2, 14.99, -0.8, 5.6, 0, 0.12, 0xc9c6be],
    ['E', 6.05, 6.35, -0.8, 3.1, 0, 0.12, 0xd9cdae], ['E', 8.25, 8.55, -0.8, 3.1, 0, 0.12, 0xd9cdae], ['E', 10.45, 10.75, -0.8, 3.1, 0, 0.12, 0xd9cdae], ['E', 13.2, 13.5, -0.8, 5, 0, 0.12, 0xd9cdae],
    ['E', 6.2, 10.5, 3.1, 4.9, 0, 0.22, 0xb9b7a0], ['E', 10.6, 13.3, 3.1, 4.8, 0, 0.18, 0xb9b7a0], ['E', 1.5, 6, 3, 4.4, 0, 0.2, 0xd5d3cf], ['S', 0.1, 14.15, 2.98, 4.4, 0, 0.3, 0xd5d3cf],
    // eaves on tiles, and the balconies' slabs
    ['E', -0.45, 15.38, 10.2, 10.5, 0, 0.45, 0xa79c8e], ['S', 0, 14.87, 10.2, 10.5, 0, 0.45, 0xa79c8e], ['E', -0.55, 15.38, 10.5, 10.6, 0, 0.55, 0x7a5342], ['S', 0, 14.87, 10.5, 10.6, 0, 0.55, 0x7a5342], ['E', 5.9, 8.4, 6.28, 6.4, 0, 0.7, 0x9d9488], ['S', 5.1, 8.2, 6.28, 6.4, 0, 0.7, 0x9d9488],
    ...S1.map((u) => ['S', u - 0.62, u + 0.62, 6.35, 6.45, 0, 0.1, 0xa89f92]), ...E1.map((u) => ['E', u - 0.62, u + 0.62, 6.35, 6.45, 0, 0.1, 0xa89f92]),
    ['E', 6.4, 7.2, 6.4, 7.2, 0.15, 0.5, 0xd6d4cd],
    // the board with pictures of sandwiches on the pavement
    ['E', 5.3, 6, 0, 1.15, 1, 1.06, 0x1a1a1c],
  ],
  rails: [['E', 5.9, 8.4, 6.4, 0.95, 0.68, 'ornate', 0x2b2927], ['S', 5.1, 8.2, 6.4, 0.95, 0.68, 'ornate', 0x2b2927]],
  sweeps: [bow('S', 14.866, 'E', 15.376, 1.2, [[0, 5.62], [3.1, 4.98], [3.1, 5.06], [0, 5.72]], 0x4b4946)],
  boards: [
    ['S', 0.12, 7.12, 3.02, 4.37, 0.32, 'left', 0.12], ['S', 7.12, 14.13, 3.02, 4.37, 0.32, 'right', 0.12], ['S', 7.6, 14.1, 2.62, 3.1, 0.35, 'stamps', 0.12], ['E', 1.52, 5.98, 3.02, 4.38, 0.22, 'short', 0.12],
    ['E', 6.22, 10.48, 3.12, 4.88, 0.24, 'grocer', 0.2], ['E', 10.62, 13.28, 3.12, 4.78, 0.2, 'pitta', 0.2],
    ['E', 1.6, 5.9, 0, 3, 0.05, 'pans', 0.35], ['E', 6.35, 8.25, 0.25, 3.1, 0.05, 'deli', 0.7], ['E', 8.55, 10.45, 0.25, 3.1, 0.05, 'deli', 0.7], ['E', 10.75, 13.2, 0.25, 3.1, 0.05, 'deli', 0.7],
    ['S', 5.05, 8.7, 0.25, 2.75, 0.05, 'crockery', 0.35], ['S', 9.1, 9.6, 0, 2.6, 0.05, 'plates'], ['S', 10.7, 14.18, 0, 2.62, 0.05, 'plates'], ['E', 0.05, 1.25, 0, 2.6, 0.14, 'plates'], ['S', 14.22, 14.95, 0, 2.6, 0.14, 'plates'],
    ['S', 9.65, 10.65, 0, 2.55, 0.05, 'pans', 0.2], ['S', 0.1, 1.3, 0, 2.7, 0.05, 'scrawled'], ['S', 2.75, 3.5, 0, 2.7, 0.05, 'scrawled'], ['S', 11.2, 12.4, 1.2, 2.5, 0.12, 'blue', 0.1], ['E', 5.33, 5.97, 0.1, 1.12, 1.08, 'menu'],
    ...S1.map((u, k) => ['S', u - 0.52, u + 0.52, 6.45, 8.7, 0.03, k === 4 ? 'glass' : 'shut']), ...E1.map((u, k) => ['E', u - 0.52, u + 0.52, 6.45, 8.7, 0.03, k % 2 ? 'glass' : 'shut']),
  ],
  pictures: {
    left: [630, 122, (g) => katou(g, 0, 0, 0.9)], right: [630, 122, (g) => katou(g, 700, 0, 0.9)], short: [440, 134, katouShort], stamps: plate(500, 38, '#c4242b', [['ΠΙΝΑΚΙΔΕΣ · ΣΦΡΑΓΙΔΕΣ · ΕΠΙΓΡΑΦΕΣ', 0.54, 'plain', 27, '#f3e9e6']]),
    grocer: [420, 172, grocer], pitta: [270, 168, pitta], deli: [200, 270, deli], pans: [230, 180, pans], crockery: [300, 210, crockery], plates: [260, 220, plates], scrawled: [110, 230, scrawled],
    blue: plate(110, 120, '#1f3f93', [['ΣΦΡΑΓΙΔΕΣ', 0.18, 'plain', 19, '#fff'], ['ΣΕ 5 ΛΕΠΤΑ', 0.42, 'plain', 15, '#fff'], ['ΠΑΡΑΓΓΕΛΙΕΣ', 0.62, 'plain', 14, '#fff'], ['ΕΥΡΙΠΙΔΟΥ 34', 0.84, 'plain', 14, '#fff']]),
    menu: plate(64, 100, '#17181a', [['Καφές', 0.2, 'lady', 20, '#f2c93b'], ['Σάντουιτς', 0.5, 'lady', 15, '#f2efe6'], ['Χυμοί', 0.8, 'lady', 18, '#e07a5a']]), shut: [84, 180, old('shut', '#a89f92')], glass: [84, 180, old('glass', '#a89f92')],
  },
  glows: [['E', 9.5, 1.4, 4, 3, 2.4, 1.4], ['E', 3.6, 1.4, 2.6, 1.6, 1.6, 1.4], ['S', 7, 1.4, 3, 1.8, 1.9, 1.7]],
};

// --- south-west: the ochre house that falls to pieces over the shop with the peinirli ---
const NEON = 0x2a35ff;
function cafe(g, w, h) {
  ground(g, w, h, '#141517'); const r = dice(9);
  box(g, '#25282a', 6, 6, w - 12, h * 0.3), box(g, '#bdbdb8', 0, h * 0.36, w, h * 0.075);
  for (let k = 0; k < 9; k++) oval(g, '#2f4327', w * (0.2 + 0.6 * r()), h * 0.36, 12, 8);
  box(g, '#3a2c1f', 6, h * 0.45, w - 12, h * 0.52);
  for (const y of [0.62, 0.74, 0.86]) { box(g, '#8f8a7c', 6, h * y, w - 12, 2); for (let x = 12; x < w - 16; x += 17) oval(g, ['#d79a45', '#b8712c', '#e8c67a'][Math.floor(3 * r())], x + 6, h * y - 5, 8, 5); }
  for (const x of [0.25, 0.6, 0.85]) oval(g, '#ffe3a0', w * x, h * 0.5, 5, 5);
}
function peinirli(g, w, h) { ground(g, w, h, '#0b0c18'); g.strokeStyle = '#3a46ff', g.lineWidth = 7, g.strokeRect(4, 4, w - 8, h - 8); [...'ΠΕΪΝΙΡΛΙ'].forEach((c, k) => says(g, c, w / 2, h * (0.1 + k * 0.115), w, 'plain', h * 0.1, '#ff5a4d')); }
function tagged(g, w, h) { slats(g, 0, 0, w, h, '#25272a', '#141517'), sprayed(g, w, h, 77, 15, ['#cfd3d2', '#9fa8a6']); }
const ACS = (g, w, h) => { ground(g, w, h, '#2a2a29'); [0.17, 0.5, 0.83].forEach((x, k) => { box(g, '#cfcfca', w * (x - 0.15), h * (k === 1 ? 0.05 : 0.25), w * 0.3, h * 0.6), oval(g, '#33363a', w * (x - 0.03), h * (k === 1 ? 0.35 : 0.55), h * 0.23, h * 0.23), oval(g, '#8b8f90', w * (x - 0.03), h * (k === 1 ? 0.35 : 0.55), h * 0.06, h * 0.06); }); };
const E2 = [1.35, 2.75, 4.6, 6.35, 8.1, 9.6], LINES = 0x8f8b80;
const ochre = {
  name: 'athinas-evripidou-ochre', at: AT, seed: 14315, style: 1, levels: 2, gf: 5.3, fh: 4.5, back: 0, first: 9, paint: 0xc4bfb3,
  ring: [[-21.7, 0.3, 1], [-10.3, 2.6, 1], [-12.5, 14, 0], [-23.8, 11.8, 0]],
  frames: { N: { wall: 0 }, E: { wall: 1 }, turn: { wall: 0, from: [0, -1.4], to: [1.4, 0] }, sun: { wall: 1, from: [2.2, 3.4], to: [4.8, 3.4] }, sunB: { wall: 1, from: [4.8, 3.3], to: [2.2, 3.3] }, sun2: { wall: 1, from: [5.4, 3.4], to: [8, 3.4] }, sun2B: { wall: 1, from: [8, 3.3], to: [5.4, 3.3] } },
  storeys: { 0: [[11.63, 'blind', { tint: 0xc69c4d }]], 1: [[11.61, 'blind']] },
  plain: [['N', 0, null, -0.8, 5.3, 0, 0x6d6a63], ['E', 0, null, -0.8, 5.3, 0, 0x3d3b38]],
  panes: [['N', 8.5, 10.1, 0, 2.6, 0.05, 14], ['E', 0.5, 3.3, 0.1, 2.9, 0.04, SHOP, BAKERY]],
  boxes: [
    // piers, and the plaster that is left round the ochre
    ...[[0, 0.75], [4.2, 4.75], [7.55, 8.2], [10.3, 11.63]].map(([a, z]) => ['N', a, z, -0.8, 5, 0, 0.14, 0xb5b1a6]), ['N', 0, 0.55, 5.3, 8.3, 0, 0.06, 0xa9a59a], ['N', 11.05, 11.63, 5.3, 8.3, 0, 0.06, 0xa9a59a], ['N', 5.2, 6.7, 5.4, 6.7, 0, 0.03, 0x9b978d], ['N', 7.6, 8.6, 6.9, 8, 0, 0.03, 0xb7b2a6], ['N', 0.6, 4.6, 7.95, 8.3, 0, 0.03, 0xb7b2a6],
    ...[[0, 0.35], [3.35, 3.85], [11.1, 11.61]].map(([a, z]) => ['E', a, z, -0.8, 5, 0, 0.14, 0x8d897f]),
    ['N', -0.1, 11.63, 8.35, 8.6, 0, 0.16, 0xb9b5aa], ['N', -0.35, 11.63, 9.35, 9.62, 0, 0.42, 0xaaa69b], ['N', -0.2, 11.63, 9.15, 9.35, 0, 0.26, 0xb9b5aa], ['E', 0, 11.71, 8.35, 8.6, 0, 0.16, 0xb9b5aa], ['E', 0, 11.96, 9.35, 9.62, 0, 0.42, 0xaaa69b], ['E', 0, 11.81, 9.15, 9.35, 0, 0.26, 0xb9b5aa],
    ['N', 8.35, 10.35, 7.78, 7.95, 0, 0.3, LINES], ['N', 1.5, 3.4, 5.45, 5.57, 0, 0.12, LINES],
    ...[0.55, 2.05, 3.55, 5.45, 7.25, 8.85, 10.45].map((u) => ['E', u - 0.12, u + 0.12, 5.4, 8.35, 0, 0.12, 0xb9b5aa]), ['E', 3.3, 7.6, 5.35, 5.47, 0, 0.75, LINES],
    // strips of blue light
    ...[3.95, 5.9, 7.95, 10].map((u) => ['E', u, u + 0.09, 0.1, 4.75, 0.06, 0.14, NEON]), ['E', 3.95, 10.09, 4.7, 4.79, 0.06, 0.14, NEON],
    ['N', 0.85, 1.5, 0, 0.75, 0, 0.35, 0x33402c], ['N', 0.1, 0.72, 1.2, 3.9, 0.14, 0.3, 0x0b0c18],
    ['E', 0.4, 3.3, 3, 3.75, 0, 0.35, 0xc4522a],
    // the feet of the umbrellas, tables
    ...[3.5, 6.7].flatMap((u) => [['E', u - 0.03, u + 0.03, 0, 3.1, 3.32, 3.38, 0xd8d4cb], ...[-0.9, 0.9].map((d) => ['E', u + d - 0.35, u + d + 0.35, 0.7, 0.74, 3, 3.7, 0x6b4a30]), ...[-0.9, 0.9].map((d) => ['E', u + d - 0.04, u + d + 0.04, 0, 0.7, 3.31, 3.39, 0x2a2a2a])]),
  ],
  rails: [['E', 3.3, 7.6, 5.47, 0.9, 0.72, 'ornate', 0x3a352f], ['E', -0.2, 9.0, 5.1, 0.4, 2.98, 'ornate', 0x22282a], ['turn', -1.2, 3.18, 5.1, 0.4, 2.98, 'ornate', 0x22282a], ['N', 2.65, 11.6, 5.1, 0.4, 2.98, 'ornate', 0x22282a]],
  sweeps: [bow('E', 11.61, 'N', 11.63, 1.4, [[0, 4.85], [3, 5.02], [3, 5.1], [0, 5.3]], 0x3a3f3d),
    ...[['sun', 'sunB'], ['sun2', 'sun2B']].map(([a, z]) => ({ path: [[a, 1.3], [a, 1.35], [z, 1.25], [z, 1.35], [a, 1.25], [a, 1.3]], col: 0xd6c9b4, profile: [[0, 3.1], [1.35, 2.6], [1.35, 2.42]] }))],
  boards: [
    ['N', 1.5, 4.15, 0, 4.7, 0.05, 'cafe', 0.3], ...[[4.05, 5.9], [6, 7.95], [8.05, 10]].map(([a, z]) => ['E', a, z, 0, 4.7, 0.05, 'cafe', 0.5]), ['N', 0.12, 0.7, 1.22, 3.88, 0.32, 'peinirli', 1.6], ['E', 10.35, 10.95, 1.22, 3.88, 0.1, 'peinirli', 1.6],
    ['N', 4.8, 7.5, 0, 3, 0.05, 'tagged'], ['N', 4.8, 7.5, 3.25, 4.3, 0.25, 'cooling'], ['N', 1.85, 3.05, 5.57, 7.8, 0.08, 'open'], ['N', 5.35, 6.4, 5.8, 7.8, 0.06, 'bricked'], ['N', 8.75, 9.95, 5.5, 7.75, 0.05, 'glass'],
    ...E2.map((u, k) => ['E', u - 0.5, u + 0.5, 5.5, 7.95, 0.05, k === 3 ? 'open' : 'shut']), ['E', 0.42, 3.28, 3.02, 3.73, 0.37, 'orange', 0.1],
  ],
  pictures: { cafe: [160, 300, cafe], peinirli: [60, 270, peinirli], tagged: [220, 240, tagged], cooling: [220, 86, ACS], open: [90, 180, old('open', '#a7a398')], shut: [90, 180, old('shut', '#a7a398')], glass: [90, 180, old('glass', '#a7a398')], bricked: plate(60, 110, '#aaa69c', []), orange: plate(200, 50, '#c4522a', []) },
  glows: [['E', 7, 1.4, 4, 2.4, 1.9, 2.4], ['N', 2.6, 1.4, 3, 1.5, 1.4, 2.2]],
};

// --- south-east: the National Bank, arches and marble under a canopy of milky glass ---
const PALE = 0xe2ddd4, IRON = 0x2b322f, STONE = 0x57585c, MARBLE = 0x97999a, CREAM = 0xcbc3b3;
/** One arch, 1.95 m wide and 5.5 high. */
const arch = (kind) => (g, w, h) => {
  const m = w / 1.95, y = (v) => h - v * m, x0 = 0.3 * m, x1 = 1.65 * m, r = 0.675 * m, top = 4.35;
  ground(g, w, h, '#56575b'); for (let k = 1; k < 6; k++) box(g, '#4b4c50', 0, y(k), w, 1);
  g.beginPath(), g.arc(w / 2, y(top), r + 0.24 * m, Math.PI, 0), (g.fillStyle = '#c4bba9'), g.fill(), box(g, '#cfc7b6', w / 2 - 6, y(top) - r - 0.36 * m, 12, 0.3 * m);
  g.beginPath(), g.arc(w / 2, y(top), r, Math.PI, 0), (g.fillStyle = '#1d2a28'), g.fill(); g.strokeStyle = '#3d4b47', g.lineWidth = 2, g.beginPath(), g.moveTo(w / 2, y(top) - r), g.lineTo(w / 2, y(top)), g.stroke(), g.beginPath(), g.arc(w / 2, y(top), r * 0.5, Math.PI, 0), g.stroke();
  box(g, '#c9c0ae', 0, y(top), w, 0.42 * m), box(g, '#17211f', x0, y(3.9), x1 - x0, 3.9 * m);
  if (kind === 'shut' || kind === 'atm') slats(g, x0 + 3, y(3.8), x1 - x0 - 6, 3.8 * m, '#2b3331', '#1a201f');
  else { const f = g.createLinearGradient(0, y(3.8), w, h); f.addColorStop(0, '#5d6d6b'), f.addColorStop(0.5, '#2c3836'), f.addColorStop(1, '#4c5a57'), (g.fillStyle = f), g.fillRect(x0 + 5, y(3.7), x1 - x0 - 10, 3.6 * m), box(g, '#17211f', x0, y(2.7), x1 - x0, 5); if (kind === 'door') box(g, '#17211f', w / 2 - 2, y(2.7), 4, 2.7 * m), box(g, '#b9c2be', w / 2 - 9, y(1.4), 3, 0.7 * m), box(g, '#b9c2be', w / 2 + 6, y(1.4), 3, 0.7 * m); }
  if (kind === 'atm') box(g, '#0f7381', x0 + 6, y(2.5), x1 - x0 - 12, 2.2 * m), says(g, 'ΕΘΝΙΚΗ', w / 2, y(2.3), w * 0.5, 'plain', 14, '#fff'), says(g, 'ΤΡΑΠΕΖΑ', w / 2, y(2.05), w * 0.5, 'plain', 14, '#fff'), box(g, '#c8d2d2', w * 0.3, y(1.7), w * 0.4, 0.75 * m), box(g, '#17303a', w * 0.35, y(1.62), w * 0.3, 0.35 * m);
  if (kind === 'screen') { const f = g.createLinearGradient(0, y(2.2), 0, y(0.6)); f.addColorStop(0, '#b978d8'), f.addColorStop(1, '#4a7fd6'), (g.fillStyle = f), g.fillRect(w * 0.32, y(2.2), w * 0.36, 1.6 * m), oval(g, '#f0dff5', w * 0.5, y(1.5), w * 0.1, w * 0.13); }
};
function sash(g, w, h) {
  ground(g, w, h, '#c9c4ba'), box(g, '#39444a', w * 0.1, h * 0.05, w * 0.8, h * 0.93); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#8ea2ad'), f.addColorStop(0.5, '#4f6069'), f.addColorStop(1, '#6d7f88'), (g.fillStyle = f);
  for (const [x, y, ww, hh] of [[0.17, 0.09, 0.66, 0.2], [0.17, 0.34, 0.3, 0.6], [0.53, 0.34, 0.3, 0.6]]) g.fillRect(w * x, h * y, w * ww, h * hh);
}
const NW = [2, 3.75, 5.5, 7.25, 11.1, 14.6, 16.5, 20.7], NM = [9.2, 12.75, 18.6], WW = [2, 5.85, 8.05, 12, 15.4], WM = [3.9, 10, 13.7], NA = Array.from({ length: 11 }, (_, k) => 1.25 + k * 1.966), WA = [2.2, 4.15, 6.1, 8.05, 10, 11.95, 15.05];
const upper = (f, us, ms) => [6.9, 11.95].flatMap((y) => [
  ...us.flatMap((u) => [[f, u - 0.82, u + 0.82, y + 2.72, y + 2.84, 0, 0.3, 0xcac5ba], [f, u - 0.72, u + 0.72, y + 2.5, y + 2.72, 0, 0.16, PALE], [f, u - 0.75, u - 0.53, y, y + 2.5, 0, 0.08, 0xcfcac0], [f, u + 0.53, u + 0.75, y, y + 2.5, 0, 0.08, 0xcfcac0]]),
  ...ms.flatMap((u) => [[f, u - 0.16, u + 0.16, y + 1.15, y + 1.75, 0, 0.06, 0xa39e95], [f, u - 0.28, u + 0.28, y + 1.35, y + 1.55, 0, 0.05, 0xb0aba1], [f, u - 0.08, u + 0.08, y + 0.7, y + 2.1, 0, 0.04, 0xaaa59b]]),
]);
const bankBays = (f, us) => us.flatMap((u) => [u - 0.99, u + 0.99].map((v) => [f, v - 0.27, v + 0.27])).filter(([, a], k, all) => a > 0.05 && !all.slice(0, k).some(([, b]) => Math.abs(b - a) < 0.3));
const bank = {
  name: 'athinas-evripidou-bank', at: AT, seed: 26808, style: 1, levels: 3, gf: 6.3, fh: 4.7, back: 0, first: 9, paint: PALE,
  ring: [[27.5, 26.7, 0], [6, 24, 1], [9.3, 7.4, 1], [31.1, 11.4, 0]],
  frames: { W: { wall: 1 }, N: { wall: 2 }, turn: { wall: 1, from: [0, -1.6], to: [1.6, 0] } },
  storeys: { 1: [[16.925, 'blind']], 2: [[22.164, 'blind']] },
  plain: [['W', 0, null, -0.8, 6.3, 0, STONE], ['N', 0, null, -0.8, 6.3, 0, STONE]], panes: [],
  boxes: [
    ...[...bankBays('N', NA), ...bankBays('W', WA)].flatMap(([f, a, z]) => [[f, a, z, -0.8, 0.45, 0, 0.2, CREAM], [f, a, z, 0.45, 3.85, 0, 0.14, MARBLE], [f, a - 0.05, z + 0.05, 3.85, 4.35, 0, 0.22, CREAM], ...[0.3, 0.7].map((t) => [f, a + (z - a) * t - 0.03, a + (z - a) * t + 0.03, 0.6, 3.7, 0.14, 0.17, 0x7f8183])]),
    ['W', 0, 1, -0.8, 5.4, 0, 0.12, 0x8a8c8e], ['W', 16.2, 16.925, -0.8, 5.4, 0, 0.12, 0x8a8c8e], ['N', 21.75, 22.28, -0.8, 5.4, 0, 0.12, 0x8a8c8e],
    ...upper('N', NW, NM), ...upper('W', WW, WM),
    ['N', 13.6, 17.5, 9.8, 9.92, 0, 0.42, 0xcac5ba], ['N', 13.6, 17.5, 14.85, 14.97, 0, 0.42, 0xcac5ba], ['W', 4.9, 9, 9.8, 9.92, 0, 0.42, 0xcac5ba], ['W', 4.9, 9, 14.85, 14.97, 0, 0.42, 0xcac5ba], ['N', 1, 8.2, 9.8, 9.92, 0, 0.42, 0xcac5ba], ['N', 1, 8.2, 14.85, 14.97, 0, 0.42, 0xcac5ba],
    // the band with the meander, a cornice over it, and the eaves
    ...[['W', -0.4, 16.925], ['N', 0, 22.56]].flatMap(([f, a, z]) => [[f, a + 0.3, z - (f === 'N' ? 0.3 : 0), 10.45, 10.85, 0, 0.07, 0xb9b5ab], [f, a, z, 11.1, 11.35, 0, 0.4, 0xc4bfb4], [f, a + 0.2, z - (f === 'N' ? 0.2 : 0), 10.92, 11.1, 0, 0.22, PALE], [f, a - 0.1, z + (f === 'N' ? 0.1 : 0), 15.35, 15.62, 0, 0.5, 0xc4bfb4], [f, a - 0.2, z + (f === 'N' ? 0.2 : 0), 15.62, 15.76, 0, 0.6, 0xa8694a], [f, a + 0.2, z - (f === 'N' ? 0.2 : 0), 15.12, 15.35, 0, 0.25, PALE]]),
    ['W', 4.9, 9, 6.72, 6.84, 0, 0.8, 0xb9b4a9], ['N', 13.6, 17.5, 6.72, 6.84, 0, 0.8, 0xb9b4a9], ['N', 1, 8.2, 6.72, 6.84, 0, 0.8, 0xb9b4a9],
    ['W', 0.55, 0.67, 5.6, 15.1, 0.02, 0.14, 0x4a4b4d], ['N', 21.3, 21.42, 5.6, 15.1, 0.02, 0.14, 0x4a4b4d],
    // ribs of the canopy
    ...[2.9, 5.2, 7.5, 9.8, 12.1, 14.4, 16.6].map((u) => ['W', u, u + 0.08, 5.62, 5.74, 0, 3.4, IRON]), ...[0.4, 2.8, 5.2, 7.6, 10, 12.4, 14.8, 17.2, 19.4].map((u) => ['N', u, u + 0.08, 5.62, 5.74, 0, 3.4, IRON]),
    ['W', 0.4, 16.925, 5.6, 5.72, 1.65, 1.72, IRON], ['N', 0, 21.7, 5.6, 5.72, 1.65, 1.72, IRON],
    // lanterns between the arches
    ...[3.2, 5.1, 7.1, 9, 11, 13.5].flatMap((u) => [['W', u - 0.13, u + 0.13, 3.95, 4.45, 0.85, 1.11, 0x2a302e], ['W', u - 0.01, u + 0.01, 4.45, 5.6, 0.97, 0.99, IRON]]), ...[2.2, 6.2, 10.1, 14, 18].flatMap((u) => [['N', u - 0.13, u + 0.13, 3.95, 4.45, 0.85, 1.11, 0x2a302e], ['N', u - 0.01, u + 0.01, 4.45, 5.6, 0.97, 0.99, IRON]]),
    // a tub with a bush at each end of the bank's front
    ['W', 0.2, 1, 0, 0.7, 0.35, 1.1, 0x4a4540], ['W', 16.1, 16.9, 0, 0.7, 0.35, 1.1, 0x4a4540],
  ],
  rails: [['W', 4.9, 9, 6.84, 0.95, 0.78, 'ornate', IRON], ['N', 13.6, 17.5, 6.84, 0.95, 0.78, 'ornate', IRON], ['N', 1, 8.2, 6.84, 0.95, 0.78, 'ornate', IRON],
    ['W', 0.2, 16.925, 5.72, 0.36, 3.43, 'ornate', IRON], ['N', 0, 21.98, 5.72, 0.36, 3.43, 'ornate', IRON], ['turn', -1.4, 3.66, 5.72, 0.36, 3.43, 'ornate', IRON]],
  hedges: [['W', 0.5, 0.9, 0.7, 1.6], ['W', 16.4, 16.8, 0.7, 1.6]],
  sweeps: [bow('N', 22.164, 'W', 16.925, 1.6, [[0, 5.78], [3.4, 5.7], [3.4, 5.78], [0, 6.35]], 0xd3d8d4)],
  boards: [
    ...NA.map((u, k) => ['N', u - 0.975, u + 0.975, 0, 5.5, 0.04, ['shut', 'shut', 'atm', 'shut', 'door', 'shut', 'shut', 'atm', 'shut', 'glass', 'shut'][k], k === 2 || k === 7 ? 0.5 : 0.1]),
    ...WA.map((u, k) => ['W', u - 0.975, u + 0.975, 0, 5.5, 0.04, ['atm', 'glass', 'door', 'door', 'screen', 'glass', 'shut'][k], [0.5, 0.35, 0.35, 0.35, 0.8, 0.3, 0.05][k]]),
    ['W', 5.45, 6.75, 3.9, 4.3, 0.07, 'national', 0.3], ['W', 7.4, 8.7, 3.9, 4.3, 0.07, 'of', 0.3],
    ...[6.92, 11.97].flatMap((y) => [...NW.map((u) => ['N', u - 0.53, u + 0.53, y, y + 2.48, 0.03, 'sash']), ...WW.map((u) => ['W', u - 0.53, u + 0.53, y, y + 2.48, 0.03, 'sash'])]),
  ],
  pictures: { shut: [116, 327, arch('shut')], atm: [116, 327, arch('atm')], door: [116, 327, arch('door')], glass: [116, 327, arch('glass')], screen: [116, 327, arch('screen')], sash: [80, 180, sash], national: plate(130, 40, '#c9c0ae', [['ΕΘΝΙΚΗ', 0.55, 'plain', 30, '#1d2423']]), of: plate(130, 40, '#c9c0ae', [['ΤΡΑΠΕΖΑ', 0.55, 'plain', 30, '#1d2423']]) },
  glows: [['W', 6, 1.4, 4, 2, 2, 1.9], ['W', 10, 1.4, 3, 2, 1.8, 2.2], ['N', 5.2, 1.4, 3, 1.4, 1.8, 1.8]],
};

// --- north-east: the old hotel over arches, wrapped up while it is mended ---
const POLE = 0x6e5a4a, TIN = 0x6c6f6e;
function boarded(g, w, h) { // an arch with a grey board in it
  const m = w / 2.4; ground(g, w, h, '#8f897d'), g.beginPath(), g.arc(w / 2, 1.35 * m, 1.05 * m, Math.PI, 0), (g.fillStyle = '#aaa395'), g.fill(), g.beginPath(), g.arc(w / 2, 1.35 * m, 0.82 * m, Math.PI, 0), (g.fillStyle = '#1c1b1a'), g.fill(), box(g, '#1c1b1a', w * 0.16, 1.35 * m, w * 0.68, h);
  for (let k = 0; k < 4; k++) box(g, '#35322e', w * (0.22 + k * 0.18), 0.7 * m, 3, h); box(g, '#9ba3a6', w * 0.16, 2 * m, w * 0.68, h), box(g, '#7f878a', w * 0.5, 2 * m, 2, h);
}
/** Tin of the hoarding, each length with scribbles of its own or none, so that nothing is seen to repeat along the street. */
const tin = (seed, n, ...cols) => (g, w, h) => { ground(g, w, h, '#7c8182'); for (let x = 0; x < w; x += 6) box(g, '#5f6465', x, 0, 2, h), box(g, '#959a99', x + 3, 0, 1, h); g.save(), g.scale(w / 380, h / 200), sprayed(g, 380, 200, seed, n, cols), g.restore(); };
const poles = (f, us, o) => us.map((u, k) => [f, u - 0.022, u + 0.022, 0, 16.1 + 0.3 * ((k * 5) % 4), o - 0.022, o + 0.022, POLE]);
/** The tin over the pavement was put up in lengths, no two of them quite level. */
const ROOFING = [[[['N', 14], ['N'], ['W', 6.2]], 0, TIN], [[['W', 6.26], ['W', 13.4]], 0.12, 0x7b7e7b], [[['W', 13.46], ['W', 19.9]], -0.05, 0x656967], [[['W', 19.96], ['W', 26]], 0.08, TIN], [[['W', 26.06], ['W'], ['S', 3.4]], 0.02, 0x747774], [[['S', 3.46], ['S', 9]], 0.14, 0x686b69], [[['S', 9.06], ['S', 14.06]], -0.03, 0x7b7e7b]];
/** One sheet of the wrapping: the scaffold and the windows behind it show through as shadows, and it hangs in creases. */
const sheet = (seed, col) => (g, w, h) => {
  const r = dice(seed), f = g.createLinearGradient(0, 0, w, h * 0.3); ground(g, w, h, col);
  box(g, 'rgba(60,52,36,.17)', w * (0.2 + 0.2 * r()), h * 0.16, w * 0.36, h * 0.62), box(g, 'rgba(60,52,36,.2)', w * (0.3 + 0.4 * r()), 0, 3, h);
  f.addColorStop(0, 'rgba(70,58,36,.24)'), f.addColorStop(0.25, 'rgba(255,248,226,.16)'), f.addColorStop(0.7, 'rgba(70,58,36,.05)'), f.addColorStop(1, 'rgba(70,58,36,.22)'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  for (let k = 1; k < 4; k++) box(g, 'rgba(84,70,44,.34)', 0, h * (k / 4 + 0.03 * (r() - 0.5)), w, 1.5);
  for (let k = 0; k < 9; k++) { g.strokeStyle = k % 3 ? 'rgba(80,66,42,.2)' : 'rgba(255,250,232,.25)', g.lineWidth = 1 + 2 * r(); const x = w * r(); g.beginPath(), g.moveTo(x, h * 0.4 * r()), g.quadraticCurveTo(x + 14 * (r() - 0.5), h * 0.5, x + 22 * (r() - 0.5), h * (0.6 + 0.4 * r())), g.stroke(); }
};
/** Rows of sheets between the poles. They do not hang evenly: here one is slack, there two do not meet. */
function sheets(f, from, to, seed) {
  const r = dice(seed), all = [];
  for (const [low, top] of [[7.05, 10.95], [11.52, 15.7]]) for (let u = from, k = Math.floor(3 * r()); u < to - 0.3; k++) { const e = Math.min(to, u + 2.6 + 0.8 * r()); all.push([f, u + 0.02, e - (r() < 0.3 ? 0.26 : 0.05), low + 0.35 * r(), top - (r() < 0.3 ? 0.35 : 0.05), 0.88 + 0.09 * r(), ['sheetA', 'sheetB', 'sheetC'][k % 3]]), (u = e); }
  return all;
}
const wrap = {
  name: 'athinas-evripidou-wrapped', at: AT, seed: 27207, levels: 3, gf: 6.4, fh: 4.3, back: 0, first: 9, paint: 0xb99d66, style: 1,
  ring: [[35, -27, 0], [32.8, -15.5, 2], [28.4, -16.4, 0], [24.7, 3, 1], [10.9, 0.3, 1], [16.6, -30.7, 1]],
  frames: { S: { wall: 3 }, W: { wall: 4 }, N: { wall: 5 }, fS: { wall: 3, from: [-0.75, 0.25], to: [14.06, 0.25] }, fW: { wall: 4, from: [0, 0.75], to: [31.75, 0.75] } },
  storeys: { 3: [[14.062, 'blind']], 4: [[31.52, 'blind']], 5: [[18.767, 'blind']] },
  plain: [['S', 0, null, -0.8, 6.4, 0, 0x8d8779], ['W', 0, null, -0.8, 6.4, 0, 0x6f6a60], ['N', 0, null, -0.8, 6.4, 0, 0x8d8779]],
  panes: [...[1.2, 4.5, 7.8, 11.1, 14.4].map((u) => ['W', u, u + 2.5, 0, 2.9, 0.04, 14])],
  boxes: [
    ...poles('W', [0.6, 3.6, 6.6, 9.6, 12.6, 15.6, 18.6, 21.6, 24.6, 27.6, 30.4], 0.85), ...poles('S', [-0.7, 2.1, 4.9, 7.7, 10.5, 13.8], 0.3),
    ...[2.4, 4.6].flatMap((y) => [['W', 0, 32.2, y, y + 0.05, 0.82, 0.88, POLE], ['S', -0.75, 14.06, y, y + 0.05, 0.27, 0.33, POLE]]),
    // the two rails where one row of sheets ends and the next begins
    ...[10.95, 11.5].flatMap((y) => [['W', 0, 32.4, y, y + 0.045, 0.98, 1.03, POLE], ['S', -0.95, 14.06, y, y + 0.045, 0.98, 1.03, POLE]]), ...Array.from({ length: 21 }, (_, k) => ['W', 0.6 + k * 1.5, 0.635 + k * 1.5, 10.95, 11.5, 0.98, 1.01, POLE]), ...Array.from({ length: 10 }, (_, k) => ['S', -0.6 + k * 1.5, -0.565 + k * 1.5, 10.95, 11.5, 0.98, 1.01, POLE]),
    // the old house, seen in the chinks
    ...[2, 5.4, 8.8, 12.2, 15.6, 19, 22.4, 25.8, 29.2].flatMap((u) => [7.4, 11.7].map((y) => ['W', u - 0.6, u + 0.6, y, y + 2.6, 0, 0.05, 0x3b3a34])), ...[2.2, 5.4, 8.6, 11.8].flatMap((u) => [7.4, 11.7].map((y) => ['S', u - 0.6, u + 0.6, y, y + 2.6, 0, 0.05, 0x3b3a34])), ['W', 0, 31.52, 10.9, 11.3, 0, 0.3, 0x8c7a58], ['S', 0, 14.06, 10.9, 11.3, 0, 0.3, 0x8c7a58],
    ...[3, 8, 13, 18, 23, 28].map((u) => ['W', u, u + 0.06, 6.5, 6.6, 0.9, 2.5, POLE]),
  ],
  sweeps: ROOFING.map(([path, lift, col]) => ({ path, col, profile: [[0.3, 6.1 + lift], [2.45 + lift, 6.85 + lift * 1.6], [2.45 + lift, 6.93 + lift * 1.6], [0.3, 6.22 + lift]] })),
  boards: [...sheets('W', 0, 32.42, 41), ...sheets('S', -0.94, 14.06, 97), ...sheets('N', 14, 19.7, 7), ...[2.5, 5.3, 8.1].map((u) => ['S', u - 1.2, u + 1.2, 0, 4.9, 0.04, 'arch']), ...[18.9, 21.9, 24.9, 29.4].map((u) => ['W', u - 1.2, u + 1.2, 0, 4.9, 0.04, 'arch']),
    ...['tinA', 'tin', 'tinB', 'tinC'].map((t, k) => ['fS', k * 3.7, k * 3.7 + 3.7, 0, 2.1, 0, t]), ...['tinC', 'tin', 'tinD', 'tinB', 'tin', 'tinA', 'tinD', 'tin'].map((t, k) => ['fW', k * 3.96, k * 3.96 + 3.96, 0, 2.1, 0, t])],
  pictures: { arch: [110, 224, boarded], sheetA: [100, 150, sheet(11, '#d3c39c')], sheetB: [100, 150, sheet(29, '#cbbb95')], sheetC: [100, 150, sheet(53, '#dacba6')], tin: [160, 85, tin(1, 0)], tinA: [160, 85, tin(63, 9, '#2d4a9a', '#26282b')], tinB: [160, 85, tin(1207, 4, '#26282b')], tinC: [160, 85, tin(88, 6, '#8a2f3a', '#2d4a9a')], tinD: [160, 85, tin(4519, 11, '#3a3d42', '#5d6468', '#2f6a4a')] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_24': { 28744: kitchen, 27207: wrap }, '15_25': { 14315: ochre, 26808: bank } };
