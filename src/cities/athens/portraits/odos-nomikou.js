// Μιχαήλ Νομικού from Πατησίων to Πάτμου: its two ends and the crossing of Φιλαδελφέως, measured on panoramas of 2022 (Mapillary 818585232648070, 842538833394042, 414027563858716, 1285245351984846, 5246592558685815,
// 1011356153094443, 133346312534961, 476664237297922, 3286384181589834, 1030478107852041, 483253480208535, 660971491630420, 306573754963062, 699021147809033). The places of those of February are up to 3 m too far south: windows that two of them see settled the scale.
// Between Φιλαδελφέως and Πάτμου nobody has taken a panorama: what 8699, 28611 and 8706 have there is seen aslant from the corners.
import { BIG, CAFE, DOOR, OFFICE, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-45, -3604], TILE = 0x8b4c3c;

const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** All pictures of a corner share a budget of 1.2 million pixels: those without small letters are kept a sixth smaller than they are drawn. */
const less = (all) => Object.fromEntries(Object.entries(all).map(([name, [w, h, draw]]) => [name, [Math.round(w * 0.83), Math.round(h * 0.83), (g) => { g.scale(0.83, 0.83), draw(g, w, h); }]]));
/** A tag that nobody can read: strokes like letters, none of them one. */
const STROKES = [[[0, 1], [0.2, 0], [0.5, 0.9], [0.75, 0.1], [0.8, 1]], [[0.8, 0.15], [0.3, 0], [0, 0.5], [0.4, 1], [0.8, 0.7], [0.4, 0.55]], [[0.1, 0], [0.1, 1], [0.8, 0.8], [0.2, 0.5], [0.7, 0.1]], [[0, 0.1], [0.8, 0], [0.4, 0.4], [0.5, 1.15]], [[0.7, 0], [0, 0.35], [0.7, 0.6], [0.1, 1]], [[0.4, 0], [0, 0.6], [0.5, 1], [0.8, 0.4], [0.35, 0.1], [0.6, -0.15]]];
function tag(g, x, y, wide, high, col, seed, thick = 4) {
  const r = dice(seed), n = Math.max(3, Math.round(wide / high / 0.62)), s = wide / n;
  g.strokeStyle = col, g.lineWidth = thick, g.lineCap = g.lineJoin = 'round';
  for (let k = 0, last = -1; k < n; k++) {
    let q = Math.floor(r() * STROKES.length); if (q === last) q = (q + 1) % STROKES.length; last = q;
    const up = high * (0.85 + 0.35 * r()), l = STROKES[q].map(([a, b]) => [x + s * (k + a * 1.1) + high * 0.12 * (1 - b), y + high * 0.1 * r() + up * b]);
    g.beginPath(), g.moveTo(...l[0]); for (let m = 1; m < l.length - 1; m++) g.quadraticCurveTo(...l[m], (l[m][0] + l[m + 1][0]) / 2, (l[m][1] + l[m + 1][1]) / 2); g.lineTo(...l.at(-1)), g.stroke();
  }
}
const slats = (g, x, y, w, h, step, back, line) => { (g.fillStyle = back), g.fillRect(x, y, w, h), (g.fillStyle = line); for (let q = y + step; q < y + h; q += step) g.fillRect(x, q, w, Math.max(1, step * 0.22)); };
const bars = (g, x, y, w, h, step, col, thick = 3) => { g.fillStyle = col; for (let q = x; q <= x + w; q += step) g.fillRect(q, y, thick, h); g.fillRect(x, y, w, thick), g.fillRect(x, y + h - thick, w, thick); };

const roller = (back, line, scrawl, seed) => (g, w, h) => { slats(g, 0, 0, w, h, h / 26, back, line); if (scrawl) tag(g, w * 0.08, h * 0.16, w * 0.8, h * 0.2, scrawl, seed, 5); };
function germanos(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#eceae6'), f.addColorStop(0.5, '#e2e0e4'), f.addColorStop(1, '#4a4f9c'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#4a4f9c'), g.fillRect(0, 0, w * 0.018, h), g.fillRect(w * 0.982, 0, w * 0.018, h);
  const x = w * 0.24, y = h * 0.47, r = h * 0.26;
  g.strokeStyle = '#c4202f', g.lineWidth = h * 0.13, g.lineCap = 'butt', g.beginPath(), g.arc(x, y, r, 0.12 * Math.PI, 1.72 * Math.PI), g.stroke(), g.beginPath(), g.moveTo(x - r * 0.1, y), g.lineTo(x + r * 1.25, y), g.stroke();
  says(g, 'ΓΕΡΜΑΝΟΣ', w * 0.63, h * 0.5, w * 0.56, 'plain', h * 0.36, '#2c2f4a');
}
function posters(g, w, h) {
  ground(g, w, h, '#d6d4d1'), (g.fillStyle = '#c3c1bf'), g.fillRect(w * 0.49, 0, 2, h);
  (g.fillStyle = '#2f3d63'), g.beginPath(), g.moveTo(0, h * 0.8), g.lineTo(w * 0.42, h * 0.86), g.lineTo(w * 0.42, h * 0.96), g.lineTo(0, h * 0.94), g.fill();
  tag(g, w * 0.15, h * 0.18, w * 0.6, h * 0.05, '#a9a7a6', 5, 2), says(g, 'ΓΕΡΜΑΝΟΣ', w * 0.72, h * 0.93, w * 0.4, 'plain', 13, '#3b3b48');
}
/** The whole blank wall in one picture, or its tags would hang there on a card of another shade. */
const wallTags = (g, w, h) => {
  ground(g, w, h, '#c9c4b8'); const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, 'rgba(96,84,70,.3)'), f.addColorStop(0.16, 'rgba(96,84,70,0)'), f.addColorStop(0.88, 'rgba(96,84,70,0)'), f.addColorStop(1, 'rgba(80,70,60,.4)'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  tag(g, w * 0.06, h * 0.62, w * 0.36, h * 0.075, '#2d3f7d', 71), tag(g, w * 0.48, h * 0.61, w * 0.19, h * 0.08, '#23242a', 33, 6), tag(g, w * 0.05, h * 0.75, w * 0.58, h * 0.035, '#26262a', 19, 5), tag(g, w * 0.05, h * 0.83, w * 0.18, h * 0.08, '#2a2b30', 41), tag(g, w * 0.76, h * 0.66, w * 0.2, h * 0.11, '#3a4b86', 59, 3), tag(g, w * 0.62, h * 0.84, w * 0.16, h * 0.07, '#3f8a44', 77, 5), tag(g, w * 0.88, h * 0.58, w * 0.08, h * 0.05, '#b03038', 97, 5);
};
const flower = (g, x, y, r) => { for (let k = 0; k < 5; k++) { const a = (k * 2 * Math.PI) / 5 - 1.2; g.save(), g.translate(x + Math.cos(a) * r * 0.55, y + Math.sin(a) * r * 0.55), g.rotate(a), (g.fillStyle = '#f0a62c'), g.beginPath(), g.ellipse(0, 0, r * 0.5, r * 0.27, 0, 0, 7), g.fill(), g.restore(); } (g.fillStyle = '#b8701a'), g.beginPath(), g.arc(x, y, r * 0.14, 0, 7), g.fill(); };
const DARK = '#2b2426', coffee = (g, x, y, w, s) => (says(g, 'COFFEE', x, y, w, 'plain', s, '#ece7e0'), says(g, 'ISLAND', x + s * 0.35, y + s * 0.95, w, 'plain', s, '#ece7e0'));
function hatch(g, w, h) {
  ground(g, w, h, DARK), flower(g, w * 0.5, h * 0.16, w * 0.24);
  (g.fillStyle = '#17120f'), g.fillRect(w * 0.08, h * 0.44, w * 0.84, h * 0.3), (g.fillStyle = '#4d463d'), g.fillRect(w * 0.1, h * 0.46, w * 0.36, h * 0.26), (g.fillStyle = '#7d8a84'), g.fillRect(w * 0.54, h * 0.47, w * 0.34, h * 0.2), (g.fillStyle = '#e9c77c');
  for (const x of [0.2, 0.36, 0.62, 0.78]) g.beginPath(), g.ellipse(w * x, h * 0.49, 7, 3, 0, 0, 7), g.fill();
  coffee(g, w * 0.48, h * 0.82, w * 0.7, w * 0.19);
}
function backDoor(g, w, h) {
  ground(g, w, h, DARK), (g.fillStyle = '#4a2c30'), g.beginPath(), g.moveTo(w * 0.62, 0), g.lineTo(w, 0), g.lineTo(w, h * 0.3), g.lineTo(w * 0.86, h * 0.3), g.fill();
  g.strokeStyle = '#eba42a', g.lineWidth = 7, g.beginPath(), g.moveTo(w * 0.64, 0), g.quadraticCurveTo(w * 0.72, h * 0.18, w * 0.86, h * 0.3), g.stroke();
  (g.fillStyle = '#6d5f49'), g.fillRect(w * 0.1, h * 0.34, w * 0.8, h * 0.34), (g.fillStyle = '#4b5a55'), g.fillRect(w * 0.45, h * 0.36, w * 0.45, h * 0.2), (g.fillStyle = '#f0d9a0');
  for (let k = 0; k < 8; k++) g.beginPath(), g.ellipse(w * (0.2 + 0.085 * k), h * (0.4 + 0.04 * (k % 3)), 6, 2.5, 0, 0, 7), g.fill();
  (g.fillStyle = '#141113'), g.fillRect(w * 0.1, h * 0.71, w * 0.8, h * 0.29), bars(g, w * 0.12, h * 0.73, w * 0.75, h * 0.25, 9, '#3b3536', 3);
}
const inside = (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h), r = dice(23); f.addColorStop(0, '#1b1517'), f.addColorStop(1, '#3d3029'), (g.fillStyle = f), g.fillRect(0, 0, w, h); (g.fillStyle = '#f3d593'); for (let k = 0; k < 9; k++) g.beginPath(), g.ellipse(w * r(), h * (0.08 + 0.2 * r()), 8, 4, 0, 0, 7), g.fill(); (g.fillStyle = '#6a2b26'); for (const x of [0.12, 0.3, 0.52]) g.fillRect(w * x, h * 0.55, w * 0.1, h * 0.3); flower(g, w * 0.82, h * 0.72, w * 0.15), bars(g, 0, 0, w, h, w / 3, '#171314', 5); };

/** The storey of loggias over the garages, drawn: it lies two metres behind its parapet, and a house of the game has no hollows there. */
function loggia(g, w, h) {
  ground(g, w, h, '#4d4445'), (g.fillStyle = '#332d30'), g.fillRect(0, 0, w, h * 0.24);
  for (const [x, l, col] of [[0.04, 0.12, '#6d6464'], [0.22, 0.09, '#7f6c66'], [0.33, 0.1, '#988a82'], [0.52, 0.12, '#6b5d58'], [0.7, 0.1, '#6a5b56'], [0.86, 0.09, '#7f7674']]) slats(g, w * x, h * 0.26, w * l, h * 0.74, 5, col, '#4c4443');
  (g.fillStyle = '#858187'), g.fillRect(w * 0.18, 0, w * 0.016, h), g.fillRect(w * 0.79, 0, w * 0.016, h), (g.fillStyle = '#9d9b98'), g.fillRect(w * 0.235, h * 0.02, w * 0.055, h * 0.25), g.fillRect(w * 0.6, h * 0.12, w * 0.05, h * 0.22);
}
const garage = (leaves) => (g, w, h) => { slats(g, 0, 0, w, h, h / 17, '#312a2a', '#141112'); (g.fillStyle = '#221d1d'); for (let k = 0; k <= leaves; k++) g.fillRect((w * k) / leaves - 3, 0, 6, h); for (let k = 0; k < leaves; k++) (g.fillStyle = '#d8cfc8'), g.fillRect((w * (k + 0.5)) / leaves - 6, h * 0.4, 12, 16), g.strokeStyle = '#b3262b', g.lineWidth = 2, g.beginPath(), g.arc((w * (k + 0.5)) / leaves, h * 0.4 + 7, 4, 0, 7), g.stroke(); };
const gate = (g, w, h) => { ground(g, w, h, '#1f1d21'), bars(g, 0, 0, w, h, w / 17, '#55515a', 3), (g.fillStyle = '#18161a'), g.fillRect(w * 0.12, h * 0.28, w * 0.2, h * 0.16), g.fillRect(w * 0.74, h * 0.36, w * 0.08, h * 0.2); };

/** The corner shop behind its grille: bottles and boxes in rows, without a sign over it. */
function grille(g, w, h) {
  const r = dice(91); ground(g, w, h, '#15181a');
  for (let y = 0.1; y < 0.62; y += 0.16) for (let x = 6; x < w - 10; x += 13) (g.fillStyle = ['#6b3a36', '#b9b6ac', '#8d7748', '#44544c', '#c9c6bc', '#57434e', '#3d4a5c'][Math.floor(7 * r())]), g.fillRect(x, h * y, 10, h * (0.09 + 0.05 * r()));
  (g.fillStyle = '#7f8d90'), g.fillRect(0, h * 0.66, w * 0.76, h * 0.34), (g.fillStyle = '#161819'), g.fillRect(w * 0.76, h * 0.05, w * 0.03, h), bars(g, 0, 0, w * 0.76, h * 0.66, 11, '#15181a', 4);
}
/** Seen through the glass: the steps up to the lift, with plants. */
function hall(g, w, h) {
  ground(g, w, h, '#a88a5c'), (g.fillStyle = '#8f8d83'), g.fillRect(w * 0.05, h * 0.03, w * 0.9, h * 0.25), (g.fillStyle = '#d9d6cc'), g.fillRect(0, h * 0.3, w, h * 0.055);
  (g.fillStyle = '#4c4a44'), g.fillRect(w * 0.05, h * 0.38, w * 0.9, h * 0.58), (g.fillStyle = '#b9b6ac'); for (let k = 0; k < 7; k++) g.fillRect(w * (0.36 + 0.01 * k), h * (0.88 - 0.055 * k), w * (0.32 - 0.02 * k), h * 0.02);
  (g.fillStyle = '#c0984f'); for (const x of [0.05, 0.33, 0.66, 0.92]) g.fillRect(w * x, h * 0.36, w * 0.03, h * 0.62);
  (g.fillStyle = '#56704a'); for (const x of [0.17, 0.8]) g.beginPath(), g.arc(w * x, h * 0.85, w * 0.06, 0, 7), g.fill();
}
const empty = (door) => (g, w, h) => { ground(g, w, h, '#4a4540'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#6a655e'), f.addColorStop(1, '#312e2c'), (g.fillStyle = f), g.fillRect(6, 6, w - 12, h - 12); (g.fillStyle = '#2b2826'), g.fillRect(w * 0.58, 0, 5, h); if (door) bars(g, 0, h * 0.14, w, h * 0.36, 14, '#a79c8c', 4), tag(g, w * 0.14, h * 0.62, w * 0.36, h * 0.12, '#d8d5cf', 13, 3); else bars(g, 0, h * 0.5, w, h * 0.5, 12, '#8f887c', 4), tag(g, w * 0.08, h * 0.32, w * 0.4, h * 0.09, '#a43a36', 29, 4); };

const shutter = (g, w, h) => { ground(g, w, h, '#e6e3dc'), slats(g, w * 0.09, h * 0.08, w * 0.82, h * 0.84, 6, '#806652', '#5a4638'); };
const sash = (g, w, h) => { ground(g, w, h, '#e8e5de'), (g.fillStyle = '#4c5960'); for (const x of [0.08, 0.38, 0.69]) g.fillRect(w * x, h * 0.09, w * 0.24, h * 0.24), g.fillRect(w * x, h * 0.38, w * 0.24, h * 0.52); (g.fillStyle = 'rgba(214,222,226,.35)'), g.fillRect(w * 0.38, h * 0.38, w * 0.24, h * 0.52); };
const cellar = (g, w, h) => { ground(g, w, h, '#33353a'), bars(g, 0, 0, w, h, 9, '#77777a', 2); };
const vent = (g, w, h) => { ground(g, w, h, '#d9d6cf'), (g.fillStyle = '#3a3a3c'); for (let y = 0; y < 8; y++) for (let x = 0; x < 5; x++) g.beginPath(), g.ellipse(w * (0.14 + 0.18 * x + (y % 2) * 0.06), h * (0.08 + 0.12 * y), w * 0.06, h * 0.035, 0.6, 0, 7), g.fill(); };
/** The doorway of number 5, clad in dark marble, with its white steps. */
function portal(g, w, h) {
  ground(g, w, h, '#4b4a48'); const r = dice(47); g.lineWidth = 3; for (let k = 0; k < 26; k++) { g.strokeStyle = `rgba(${120 + 40 * r()},${116 + 40 * r()},108,.35)`; const x = w * r(), y = h * r(); g.beginPath(), g.moveTo(x, y), g.lineTo(x + 40 * r(), y + 12 * r()), g.stroke(); }
  (g.fillStyle = '#8d8c88'), g.fillRect(w * 0.18, h * 0.3, w * 0.62, h * 0.56), (g.fillStyle = '#121315'), g.fillRect(w * 0.38, h * 0.38, w * 0.24, h * 0.48), (g.fillStyle = '#2b2d30'), g.fillRect(w * 0.21, h * 0.38, w * 0.14, h * 0.48), g.fillRect(w * 0.65, h * 0.38, w * 0.12, h * 0.48);
  says(g, '5', w * 0.5, h * 0.345, w * 0.1, 'plain', 14, '#26282a'), (g.fillStyle = '#d3d8dc'), g.fillRect(0, h * 0.88, w, h * 0.12), (g.fillStyle = '#a7adb2'), g.fillRect(0, h * 0.94, w, 3);
}
/** The tall windows of the raised ground floor, with white boards across their lower third. */
const tall = (g, w, h) => { ground(g, w, h, '#e4dfd5'), slats(g, w * 0.13, h * 0.05, w * 0.74, h * 0.9, 6, '#8a6f59', '#5f4b3c'), (g.fillStyle = '#ece8df'); for (const y of [0.66, 0.77, 0.88]) g.fillRect(0, h * y, w, h * 0.075); };
function brownDoor(g, w, h) {
  ground(g, w, h, '#5f534b'), (g.fillStyle = '#3f4644'), g.fillRect(w * 0.06, h * 0.03, w * 0.88, h * 0.3), (g.fillStyle = '#a56a4c'), g.fillRect(0, h * 0.35, w, h * 0.04), (g.fillStyle = '#2b2b2b'), g.fillRect(w * 0.06, h * 0.42, w * 0.86, h * 0.56);
  (g.fillStyle = '#54433b'); for (const x of [0.02, 0.33, 0.63, 0.92]) g.fillRect(w * x, 0, w * 0.045, h); (g.fillStyle = '#b57a50'), g.fillRect(w * 0.34, h * 0.74, w * 0.3, h * 0.02), (g.fillStyle = '#cfd0cc'), g.fillRect(w * 0.44, h * 0.56, w * 0.09, h * 0.05);
}
const NOMIKOU = (g, w, h) => { ground(g, w, h, '#24407c'), g.strokeStyle = '#d5dcea', g.lineWidth = 2, g.strokeRect(3, 3, w - 6, h - 6), says(g, 'ΟΔΟΣ', w / 2, h * 0.2, w * 0.4, 'plain', 11, '#e6ebf4'), says(g, 'ΝΟΜΙΚΟΥ', w / 2, h * 0.47, w * 0.84, 'plain', 18, '#fff'), says(g, 'NOMIKOU', w / 2, h * 0.76, w * 0.8, 'plain', 14, '#fff'); };

/** The letters of a pastry shop that has closed: a few have gone pale, as when the light behind them went. */
function pastry(g, w, h) {
  ground(g, w, h, '#77797a'); const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#8d8e8d'), f.addColorStop(1, '#5e6062'), (g.fillStyle = f), g.fillRect(0, h * 0.06, w, h * 0.88);
  [...'ΖΑΧΑΡΟΠΛΑΣΤΙΚΗ'].forEach((c, k) => says(g, c, w * (0.075 + 0.069 * k), h * 0.52, w * 0.07, 'plain', h * 0.52, k > 2 && k < 6 ? '#c3c4c2' : '#1c1d1f'));
}
const milky = (scrawl) => (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#a9c2b4'), f.addColorStop(1, '#7f9c93'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = '#6f857d'), g.fillRect(w * 0.49, 0, 3, h), g.fillRect(0, 0, w, 4); if (scrawl) (g.fillStyle = '#d9c04a'), g.fillRect(w * 0.16, h * 0.14, w * 0.05, h * 0.05), tag(g, w * 0.07, h * 0.34, w * 0.24, h * 0.16, '#1e2322', 63, 5), tag(g, w * 0.57, h * 0.28, w * 0.2, h * 0.3, '#b9353a', 87, 5); };
const snacks = (g, w, h) => { ground(g, w, h, '#28418c'); const r = dice(7); for (let y = 0; y < 4; y++) for (let x = 0; x < 3; x++) (g.fillStyle = '#e8e4d8'), g.beginPath(), g.ellipse(w * (0.2 + 0.3 * x), h * (0.3 + 0.19 * y), w * 0.12, h * 0.055, 0, 0, 7), g.fill(), (g.fillStyle = ['#c0692c', '#8f3b22', '#d9a542'][Math.floor(3 * r())]), g.beginPath(), g.ellipse(w * (0.2 + 0.3 * x), h * (0.29 + 0.19 * y), w * 0.08, h * 0.03, 0, 0, 7), g.fill(); (g.fillStyle = '#e2b832'), g.fillRect(w * 0.1, h * 0.06, w * 0.8, h * 0.09); };

function shelves(g, w, h) {
  ground(g, w, h, '#3c3f3e'); const r = dice(37), cols = ['#8a4a42', '#a8976a', '#5a6f5e', '#c4c2b8', '#93735a', '#5a6a80', '#6d5c69', '#9aa69f'];
  for (let y = 0; y < 6; y++) { (g.fillStyle = '#c9ccc8'), g.fillRect(0, h * (0.15 + 0.16 * y), w, 3); for (let x = 3; x < w - 8; x += 9) (g.fillStyle = cols[Math.floor(8 * r())]), g.fillRect(x, h * (0.15 + 0.16 * y) - h * (0.07 + 0.05 * r()), 7, h * 0.12); }
  (g.fillStyle = '#dcdfdc'); for (let k = 0; k <= 5; k++) g.fillRect((w * k) / 5 - 3, 0, 6, h);
}
// where the shop has its telephone the board has strokes
const alhayat = (g, w, h) => { ground(g, w, h, '#d98a4e'), says(g, 'AL HAYAT FOODS', w * 0.53, h * 0.2, w * 0.86, 'plain', h * 0.2, '#9c1f1c'), (g.fillStyle = '#7a2a20'), g.fillRect(w * 0.2, h * 0.38, w * 0.64, h * 0.05); const r = dice(53); for (let k = 0; k < 14; k++) (g.fillStyle = ['#f0dfb4', '#7f8f4b', '#a8482c', '#5b6f86'][k % 4]), g.fillRect(w * (0.05 + 0.064 * k), h * (0.55 + 0.06 * r()), w * 0.055, h * 0.36); };
const mini = (w, size) => plate(w, 60, '#ecc65a', [['AL HAYAT FOODS', 0.28, 'plain', size, '#a8281f'], ['MINI MARKET', 0.72, 'plain', size, '#a8281f']]);
const cola = (g, w, h) => { ground(g, w, h, '#c4161c'), g.strokeStyle = '#fff', g.lineWidth = 5, g.beginPath(), g.moveTo(0, h * 0.42), g.bezierCurveTo(w * 0.35, h * 0.1, w * 0.6, h * 0.75, w, h * 0.34), g.stroke(), says(g, 'Coca-Cola', w * 0.64, h * 0.74, w * 0.6, 'brush', 21, '#fff'); };
const parking = (g, w, h) => { ground(g, w, h, '#b3262b'), (g.fillStyle = '#2b55a4'), g.fillRect(0, h * 0.82, w, h * 0.18), [...'PARKING'].forEach((c, k) => says(g, c, w / 2, h * (0.08 + 0.112 * k), w * 0.8, 'plain', 20, '#f2efe9')); };

const PINK = 0xf0d6c6, CREAM = 0xd5cebf, SAGE = 0x9fbab5;
const winding = [['S', 17.4], ['S'], ['D'], ['C'], ['E', 8.5]];
/** Two houses of different age that the map has as one: the shop with its round canopy, and the rose house over and behind it, whose door is in Νομικού. */
const round = {
  name: 'odos-nomikou round', at: AT, seed: 28578, levels: 3, gf: 5.6, fh: 2.95, back: 0, first: 9, paint: PINK, worn: { S: 0.35 },
  ring: [[62.1, -4.7, 1], [62, 3.8, 1], [61.1, 5.1, 1], [60, 5.2, 1], [40.6, 2.1, 0], [40.5, -3.9, 2], [44, -5, 0]],
  frames: { E: { wall: 0 }, C: { wall: 1 }, D: { wall: 2 }, S: { wall: 3 } },
  storeys: { 0: [[8.5, 'blind']], 1: [[1.58, 'blind']], 2: [[1.1, 'blind']], 3: [[19.6, 'blind']] },
  plain: [['S', 0, 12.4, -0.8, 5.6, 0, PINK, 0.5], ['S', 12.4, null, -0.8, 5.6, 0, CREAM, 0.1], ...['D', 'C', 'E'].map((f) => [f, 0, null, -0.8, 5.6, 0, 0xd9d6cc, 0.1])],
  // a pane of this layer is half wall, so it is twice as large as the window one means
  panes: [...[[4.1, 1.15, 4.02, 1], [6.2, 1.15, 4.02, 1], [4.2, 4.9, 8, 1], [6.25, 4.9, 8, 1], [4.2, 8, 11, 2], [6.25, 8, 11, 2], [10.65, 3.5, 6.6, 1], [10.4, 7.9, 11, 2], [14.9, 7.9, 11, 2], [17.6, 7.9, 11, 2]].map(([u, y0, y1, s]) => ['S', u - 1.02, u + 1.02, y0, y1, 0.04, WINDOW, 0, 1, s]), ['C', 0.02, 1.56, 7.9, 11, 0.04, WINDOW, 0, 1, 2], ['E', 1.1, 3.4, 7.9, 11, 0.04, WINDOW, 0, 1, 2], ['E', 4.4, 6.7, 7.9, 11, 0.04, WINDOW, 0, 1, 2],
    ['S', 8.55, 9, 1.1, 3.5, 0.04, BIG, OFFICE], ['S', 9.9, 11.1, 0.1, 2.75, 0.04, DOOR]],
  boxes: [
    ['S', 0, 9, -0.8, 1, 0, 0.07, 0xa9a69e], ['S', 1.7, 8.2, 4.05, 4.3, 0, 1, PINK], ['S', 1.7, 8.2, 4.3, 4.85, 0.9, 1, 0xf0dccd], ['S', 1.7, 1.8, 4.3, 4.85, 0, 1, 0xf0dccd], ['S', 8.1, 8.2, 4.3, 4.85, 0, 1, 0xf0dccd],
    ['S', 9.1, 9.8, -0.6, 2.9, 0, 0.35, 0xc9c4ba], ['S', 11.2, 12, -0.6, 2.9, 0, 0.35, 0xc9c4ba], ['S', 9.1, 12, 2.75, 2.95, 0, 0.4, 0xd9cfb4],
    ['S', 8.9, 12.3, 6.85, 7.05, 0, 1.1, 0xd9b8a2], ['S', 8.9, 12.3, 7.05, 7.8, 1, 1.1, PINK], ['S', 8.9, 9, 7.05, 7.8, 0, 1.1, PINK], ['S', 12.2, 12.3, 7.05, 7.8, 0, 1.1, PINK],
    ['S', 9.05, 9.18, 2.95, 11.2, 0, 0.12, 0xd8b49d], ['C', 0, 1.58, -0.5, 0.3, 0, 0.3, 0xc9c6bd], ['D', 0, 1.1, -0.5, 0.3, 0, 0.3, 0xc9c6bd],
  ],
  cloths: [['S', 8.95, 12.15, 3.3, 0.7, 0.3, TILE]],
  rails: [['S', 1.7, 8.2, 4.85, 0.5, 0.97, 'bars', 0xe8e2d8], ['S', 8.9, 12.3, 7.8, 0.45, 1.07, 'bars', 0xd8d2c8], ['S', 3.4, 4.75, 1.9, 1.8, 0.12, 'bars', 0xe6e2da], ['S', 5.5, 6.9, 1.9, 1.8, 0.12, 'bars', 0xe6e2da]],
  sweeps: [
    { path: winding, col: SAGE, profile: [[0, 5.55], [1.75, 6.05], [1.9, 6.35]] }, { path: winding, col: TILE, profile: [[1.9, 6.35], [1.98, 6.4], [1.9, 6.58], [0, 6.85]] },
    { path: [['S', 12.4], ['S', 17.4]], col: SAGE, profile: [[0, 5.65], [0.65, 6], [0.7, 6.3]] }, { path: [['S', 12.4], ['S', 17.4]], col: TILE, profile: [[0.7, 6.3], [0.76, 6.36], [0.7, 6.52], [0, 6.7]] },
    { path: [['S', 0], ['S'], ['D'], ['C'], ['E', 8.5]], col: TILE, profile: [[0, 11.2], [0.36, 11.3], [0.4, 11.48], [0, 11.7]] },
  ],
  boards: [['E', 0.5, 7.4, 3.35, 4.65, 0.22, 'germanos', 0], ['E', 0.8, 3.6, -0.1, 3, 0.05, 'roller', 0], ['E', 4.4, 7, -0.1, 3, 0.05, 'roller2', 0], ['C', 0.08, 1.5, 0.35, 3, 0.05, 'posters', 0], ['S', 12.42, 19.58, -0.1, 5.5, 0.03, 'tags', 0]],
  pictures: less({ germanos: [660, 124, germanos], roller: [230, 250, roller('#3d2528', '#2a181b', '#8d8485', 11)], roller2: [210, 250, roller('#3d2528', '#2a181b', '#6f6467', 83)], posters: [130, 240, posters], tags: [500, 391, wallTags] }),
};

const YELLOW = 0xf0e2b4, PEACH = 0xeccaa8, BLUE = 0xb2c6c4;
const facets = (n, u) => ({ [`${n}1`]: { wall: 5, from: [u, 0], to: [u + 1.1, 1.2] }, [`${n}2`]: { wall: 5, from: [u + 1.1, 1.2], to: [u + 3.1, 1.2] }, [`${n}3`]: { wall: 5, from: [u + 3.1, 1.2], to: [u + 4.2, 0] } }), FACETS = ['a1', 'a2', 'a3', 'b1', 'b2', 'b3'];
const cafe = {
  name: 'odos-nomikou cafe', at: AT, seed: 9135, levels: 3, gf: 4.9, fh: 3.6, back: 0, first: 9, paint: YELLOW,
  ring: [[48.9, 20.4, 2], [47.3, 20.1, 2], [47.5, 18.1, 2], [46.6, 18.1, 0], [47.3, 9.1, 1], [62.2, 11.2, 1], [62, 29.2, 0], [48.7, 29, 2]],
  frames: { N: { wall: 4 }, E: { wall: 5 }, ...facets('a', 0.3), ...facets('b', 12.3) },
  storeys: { 4: [[15.05, 'blind']], 5: [[18, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.9, 0, YELLOW, 0.15], ['E', 0, null, -0.8, 4.9, 0, YELLOW, 0.15], ...FACETS.map((f) => [f, 0, null, 4.9, 12.1, 0, YELLOW])],
  panes: [
    ...[[5.15, 1], [8.75, 2]].flatMap(([y, s]) => [...[3.05, 6.6, 9.55, 13.1].map((u) => ['N', u - 1.2, u + 1.2, y, y + 3.15, 0.04, WINDOW, 0, 1, s]), ...[6, 10.4].map((u) => ['E', u - 1.2, u + 1.2, y, y + 3.15, 0.04, WINDOW, 0, 1, s]),
      ...['a', 'b'].flatMap((n) => [[`${n}1`, 0.02, 1.6, y, y + 3.15, 0.04, WINDOW, 0, 1, s], [`${n}2`, 0.02, 1.98, y, y + 3.15, 0.04, WINDOW, 0, 1, s], [`${n}3`, 0.02, 1.6, y, y + 3.15, 0.04, WINDOW, 0, 1, s]])]),
    ['E', 14.2, 17, 0, 2.9, 0.04, BIG, CAFE], ['E', 9.4, 11.4, 0, 2.9, 0.04, BIG, CAFE], ['E', 1.5, 4, 0.1, 2.9, 0.04, BIG, SMALL],
  ],
  boxes: [
    ['N', 0, 15.05, -0.8, 0.75, 0, 0.06, 0xe9d7a6], ['N', 1.6, 4.3, -0.6, 0.2, 0, 0.4, 0xd8cbb0], ['E', 12.2, 13.3, -0.4, 4.2, 0, 0.05, 0x5b2723], ['N', 12, 13.8, -0.4, 3.9, 0, 0.05, 0xe3d3a0], ['N', 12, 13.8, 2.95, 3.35, 0.05, 0.07, 0x4c4a40], ['N', 12.85, 12.9, -0.2, 2.9, 0.05, 0.09, 0xb7a674], ['N', 12, 13.8, 1.35, 1.42, 0.05, 0.09, 0xb7a674],
    ['N', 14.7, 14.85, 0, 12, 0, 0.14, 0xe6d6a6], ['N', 7.7, 8.6, 3.95, 4.6, 0.05, 0.4, 0xdedcd4],
    ...[5.05, 8.65].flatMap((y) => [['N', 5.4, 7.8, y - 0.2, y, 0, 0.85, 0xe6d9bd], ['N', 5.6, 5.8, y - 0.65, y - 0.2, 0, 0.55, YELLOW], ['N', 7.4, 7.6, y - 0.65, y - 0.2, 0, 0.55, YELLOW]]),
    ['N', 0, 15.05, 8.35, 8.5, 0, 0.08, BLUE], ['E', 4.6, 12.2, 8.35, 8.5, 0, 0.08, BLUE],
  ],
  rails: [5.05, 8.65].flatMap((y) => [['N', 5.4, 7.8, y, 0.95, 0.82, 'ornate', 0x26282a]]),
  floors: [['E', [[0.3, 0], [1.4, 1.2], [3.4, 1.2], [4.5, 0]], 4.9, false, BLUE], ['E', [[12.3, 0], [13.4, 1.2], [15.4, 1.2], [16.5, 0]], 4.9, false, BLUE]],
  sweeps: [
    { path: [['E', 0.3], ['a1'], ['a2'], ['a3'], ['b1', 0], ['b1'], ['b2'], ['b3'], ['E'], ['N', 15.05]], col: BLUE, profile: [[0, 11.95], [0.3, 12.05], [0.34, 12.3], [0, 12.35]] },
    { path: [['E', 0.3], ['a1'], ['a2'], ['a3'], ['b1', 0], ['b1'], ['b2'], ['b3'], ['E'], ['N', 15.05]], col: PEACH, profile: [[0, 12.33], [0.02, 12.9], [-0.2, 12.9]] },
    { path: [['E', 0.3], ['a1'], ['a2'], ['a3'], ['b1', 0], ['b1'], ['b2'], ['b3'], ['E'], ['N', 1.2]], col: BLUE, profile: [[0, 4.7], [0.28, 4.88], [0.3, 5.05], [0, 5.12]] },
  ],
  cloths: [['E', 8.4, 17.2, 3.15, 1.9, 0.5, 0x272225], ['N', 1.75, 4.25, 3.1, 0.6, 0.18, 0x272225]],
  boards: [['N', 1.9, 4.1, 0.7, 4.4, 0.08, 'hatch', 0.15], ['N', 5.6, 7.5, -0.1, 4.45, 0.08, 'backdoor', 0.12], ['E', 14.2, 17, 0, 2.9, 0.06, 'inside', 0.2], ['E', 14.2, 17.05, 3.2, 4.5, 0.08, 'island', 0.25], ['N', 1.8, 4.2, 2.72, 2.9, 0.64, 'edge', 0.1]],
  pictures: less({ hatch: [180, 303, hatch], backdoor: [160, 380, backDoor], inside: [230, 238, inside], island: [240, 110, (g, w, h) => { ground(g, w, h, DARK), coffee(g, w * 0.42, h * 0.36, w * 0.6, h * 0.3), (g.fillStyle = '#e8792a'), g.fillRect(w * 0.12, h * 0.6, w * 0.12, 3); }], edge: plate(230, 18, '#272225', [['COFFEE ISLAND   COFFEE ISLAND', 0.52, 'plain', 14, '#e8e3dc']]) }),
  glows: [['E', 15.5, 1.4, 3.4, 2.6, 1.9, 1.1], ['N', 3, 1.2, 2.4, 2.4, 1.7, 1]],
};

const LILAC = 0xb1adb1, LILAC2 = 0x9d999e;
const garages = {
  name: 'odos-nomikou garages', at: AT, seed: 28577, levels: 4, gf: 3, fh: 2.95, back: 1, first: 2, paint: LILAC, slab: [0.25, LILAC2], flats: { rail: 'wall', iron: LILAC, cloth: false },
  ring: [[24.8, -15.8, 2], [40.6, -14.9, 2], [40.6, 2.1, 1], [22, -0.5, 0]],
  frames: { S: { wall: 2 } },
  // its balconies run zigzag: far out, less far, far out
  storeys: { 2: [[6.2, 'flats', { deep: 1.45 }], [13.2, 'flats', { deep: 1 }], [18.78, 'flats', { deep: 1.45 }]] },
  plain: [['S', 0, null, -0.8, 3, 0, LILAC2]],
  panes: [],
  boxes: [['S', 0, 18.75, 2.85, 3.9, 0, 0.2, LILAC], ['S', 0, 0.5, -0.8, 11.5, 0, 0.24, 0xbdb9bb], ['S', 18.25, 18.75, -0.8, 11.5, 0, 0.24, 0xbdb9bb], ...[0.1, 0.24, 0.38].map((u) => ['S', u, u + 0.06, 3.2, 11.5, 0.24, 0.3, 0xd6d3d2]),
    ['S', 5.8, 6.5, -0.6, 2.85, 0, 0.16, LILAC], ['S', 9.2, 9.7, -0.6, 2.85, 0, 0.16, LILAC], ['S', 12.4, 13.1, -0.6, 2.85, 0, 0.16, LILAC], ['S', 13.1, 16.2, 2.2, 2.6, 0, 0.35, 0xd2cfcb], ['S', 6.5, 9.2, -0.5, 0.12, 0, 0.6, 0xc9ccd2],
    ...[4.4, 5.8, 9, 10.6, 12.2, 14.4].map((u) => ['S', u, u + 0.2, 3.35, 3.55, 0.2, 0.23, 0x5a5557]), ...[1, 2.6, 4.4, 14.4, 16, 17.6].flatMap((u) => [6.2, 9.15].map((y) => ['S', u, u + 0.18, y, y + 0.18, 1.47, 1.5, 0x5a5557]))],
  rails: [['S', 3.6, 15.4, 3.9, 0.5, 0.16, 'bars', 0x4a4648], ...[6.9, 9.85].flatMap((y) => [['S', 0.2, 6.1, y, 0.4, 1.4, 'bars', 0x4a4648], ['S', 6.4, 13, y, 0.4, 0.95, 'bars', 0x4a4648], ['S', 13.4, 18.6, y, 0.4, 1.4, 'bars', 0x4a4648]])],
  boards: [['S', 3.6, 15.4, 3.9, 5.85, 0.06, 'loggia', 0], ['S', 1.2, 5.8, 0, 2.7, 0.05, 'garage4', 0], ['S', 6.6, 9.15, 0.12, 2.75, 0.05, 'gate', 0.05], ['S', 9.75, 12.35, 0, 2.6, 0.05, 'garage2', 0], ['S', 13.2, 16.1, -0.1, 2.25, 0.05, 'white', 0]],
  pictures: less({ loggia: [600, 98, loggia], garage4: [300, 176, garage(3)], garage2: [170, 170, garage(1)], gate: [160, 164, gate], white: [150, 120, roller('#cfcdca', '#a5a3a2')] }),
};

const LIMEWASH = 0xd9ceb9, BROWN = 0x7d6a58;
const kiosk = {
  name: 'odos-nomikou shop', at: AT, seed: 28590, levels: 5, gf: 4.1, fh: 3.05, back: 2, first: 1, paint: 0xcdbfa9, slab: [0.4, 0xddd3c0], worn: 0.3, flats: { rail: 'bars', iron: 0xcfc6b4, cloth: 0x15825c, stripes: false },
  ring: [[18.3, -19.7, 2], [18.8, -12.8, 2], [24.1, -12.2, 0], [22, -0.5, 1], [5.8, -3, 2], [5.7, -21.5, 2]],
  frames: { S: { wall: 3 }, W: { wall: 4 } },
  storeys: { 3: [[8.2, 'flats', { deep: 1.45 }], [15.4, 'flats', { deep: 1.45 }], [16.39, 'blind', { tint: 0x8c8a96 }]], 4: [[9.2, 'flats', { deep: 1.45 }], [18.5, 'flats', { deep: 1.45 }]] },
  plain: [['S', 0, null, -0.8, 4.1, 0, LIMEWASH, 0.35], ['W', 0, 14.2, -0.8, 4.1, 0, BROWN, 0.4], ['W', 14.2, null, -0.8, 4.1, 0, 0x8d7f6d, 0.3]],
  panes: [],
  boxes: [
    ['S', 0.3, 4.75, 2.5, 3.85, 0, 0.1, 0xefeae0], ['S', 0, 0.3, -0.6, 4.1, 0, 0.14, 0xd3c6b0], ['S', 4.75, 5.2, -0.6, 4.1, 0, 0.14, 0xe2d8c6], ['S', 8.4, 8.75, -0.6, 4.1, 0, 0.14, 0x9b8871], ['S', 11.9, 12.25, -0.6, 4.1, 0, 0.14, 0x9b8871], ['S', 15.3, 16.35, -0.6, 4.1, 0, 0.14, 0xb8ab99], ['S', 5.2, 8.4, -0.5, 0.1, 0, 0.4, 0xd9d6cd], ['S', 16.12, 16.24, 0, 10.2, 0.14, 0.24, 0xd9d2c4],
    // the garages stick out from under the windows at its side, with flower pots on them
    ['W', 3.2, 14.2, -0.8, 2.1, 0, 0.7, 0xe7e4dc], ['W', 3.1, 14.25, 2.1, 2.22, 0, 0.78, 0xd6d2c8], ['W', 16.1, 16.5, -0.6, 4.1, 0, 0.14, 0xb5a893], ['W', 18.1, 18.5, -0.6, 4.1, 0, 0.14, 0xb5a893], ['W', 14.2, 14.45, -0.6, 4.1, 0, 0.14, 0xb5a893], ['W', 15.9, 16.9, -0.1, 0.65, 0.3, 0.75, 0xd8d5cc],
  ],
  cloths: [['S', 0.2, 4.9, 2.95, 1.25, 0.5, 0xe0cdb0], ['W', 14.3, 18.4, 3, 1.2, 0.5, 0xc7b192]],
  hedges: [['W', 11, 13.6, 0.4, 2.55]],
  boards: [['S', 0.35, 4.7, -0.1, 2.5, 0.06, 'grille', 0.12], ['S', 5.2, 8.4, 0.1, 3.75, 0.05, 'hall', 0.12], ['S', 8.75, 11.9, 0, 3.75, 0.05, 'empty', 0], ['S', 12.25, 15.3, 0, 3.7, 0.05, 'empty2', 0], ['W', 14.45, 16.1, 0.3, 3.6, 0.05, 'blue', 0], ['W', 16.5, 18.1, 0.3, 3.6, 0.05, 'blue', 0],
    ['W', 4.7, 8.2, -0.1, 1.85, 0.73, 'sheet', 0], ['W', 8.6, 10.8, -0.1, 1.85, 0.73, 'lattice', 0], ['W', 6.9, 7.9, 2.3, 3.6, 0.05, 'shutter', 0], ['W', 9.8, 11.1, 2.3, 3.6, 0.05, 'shutter', 0], ['W', 12.7, 13.8, 2.3, 3.6, 0.05, 'shutter', 0]],
  pictures: less({ grille: [390, 230, grille], hall: [230, 262, hall], empty: [210, 250, empty(true)], empty2: [205, 248, empty(false)], shutter: [90, 100, shutter], blue: [110, 220, (g, w, h) => { ground(g, w, h, '#28282a'), (g.fillStyle = '#b8a877'), g.fillRect(6, 6, w - 12, h * 0.2), slats(g, 6, h * 0.28, w - 12, h * 0.7, 22, '#8fb0b4', '#6f9095'), bars(g, 4, h * 0.6, w - 8, h * 0.38, 10, '#17191a', 4); }],
    sheet: [200, 112, (g, w, h) => { ground(g, w, h, '#6d7a7a'), (g.fillStyle = '#4c5757'), g.fillRect(w * 0.55, 0, 3, h), g.fillRect(0, h * 0.24, w, 2), g.fillRect(w * 0.1, h * 0.1, w * 0.12, 6), g.fillRect(w * 0.7, h * 0.1, w * 0.12, 6); }], lattice: [130, 112, (g, w, h) => { slats(g, 0, 0, w, h, 8, '#8b857a', '#4a463f'), (g.fillStyle = '#5c574f'), g.fillRect(w * 0.49, 0, 4, h); }] }),
  glows: [['S', 2.5, 1.3, 2.8, 2.4, 2, 1.4], ['S', 6.8, 1.1, 2, 2.2, 1.7, 1]],
  // the green beside it, where a footpath begins instead of a street
  street: [['fan', 'W', 17.6, 6.6, 1], ['thicket', 'W', 15.6, 6.8, 1.1], ['orange', 'W', 13.4, 6.4, 1.1], ['plane', 'W', 10, 6.4, 1], ['thicket', 'W', 7, 6.6, 1], ['bush', 'W', 17.2, 5.2, 1]],
};

const GREY = 0xa3a3a3, FAWN = 0xb29a80;
const five = {
  name: 'odos-nomikou five', at: AT, seed: 9140, levels: 4, gf: 4.2, fh: 3.05, back: 0, first: 1, paint: 0xcfc0a4, slab: [0.28, 0xd3ccbb], worn: 0.25, flats: { rail: 'bars', iron: 0xd6cfbf, cloth: 0xddd6c6, stripes: false },
  ring: [[28.5, 15.1, 2], [20.9, 16.6, 0], [9.5, 15, 1], [11.3, 3.1, 1], [29.8, 6, 0]],
  frames: { W: { wall: 2 }, N: { wall: 3 } },
  storeys: { 2: [[3.6, 'flats', { deep: 1.1 }], [8.2, 'blind', { tint: FAWN, worn: 0.5 }], [12.04, 'flats', { deep: 1.1, cloth: 0xe6e0d2 }]], 3: [[9.4, 'flats', { deep: 1.1 }], [18.72, 'flats', { deep: 1.1 }]] },
  plain: [['N', 0, null, -0.8, 4.2, 0, GREY, 0.25], ['W', 0, null, -0.8, 4.2, 0, 0xb3b2af, 0.15]],
  panes: [],
  boxes: [['N', 0, 18.72, 0.88, 0.94, 0, 0.05, 0x8f8f90], ['W', 0, 12.04, 0.88, 0.94, 0, 0.05, 0x9a9998], ['N', 4.45, 4.62, -0.4, 4.15, 0, 0.12, 0xb9b3a6], ['N', 7.3, 7.47, -0.4, 4.15, 0, 0.12, 0xb9b3a6], ['N', 4.45, 7.47, 4.02, 4.18, 0, 0.12, 0xb9b3a6], ['N', 0.05, 0.2, 0, 4.2, 0, 0.14, 0x7c7d80], ['W', 11.7, 11.85, 0, 13, 0, 0.14, 0x8d8c8a], ['W', 7.6, 8.5, 6.6, 7.2, 0.02, 0.4, 0xdad8d0]],
  sweeps: [{ path: [['W', 0], ['W']], col: 0xc9c0ae, profile: [[0, 13.35], [0.55, 13.4], [0.55, 13.6], [0, 13.6]] }, { path: [['N', 0], ['N']], col: 0xc9c0ae, profile: [[0, 13.35], [0.55, 13.4], [0.55, 13.6], [0, 13.6]] }],
  boards: [...[5.1, 8.15, 11.2].map((y) => ['W', 5.2, 6.7, y, y + 1.5, 0.05, 'sash', 0]), ['N', 2.6, 4.1, 1.55, 3.1, 0.06, 'shutter', 0], ['N', 9.6, 11.1, 1.55, 3.1, 0.06, 'shutter', 0], ['N', 16, 17.6, 1.55, 3.2, 0.06, 'shutter', 0], ['W', 1.5, 3, 1.6, 3.2, 0.06, 'shutter', 0], ['W', 5.1, 6.7, 1.6, 3.2, 0.06, 'shutter', 0], ['W', 9, 10.3, 1.6, 3.2, 0.06, 'shutter', 0],
    ['N', 4.62, 7.3, 0, 4.02, 0.05, 'portal', 0.05], ['N', 13.2, 14, 2.6, 3.8, 0.05, 'vent', 0], ['N', 9.7, 11, 0.1, 0.8, 0.05, 'cellar', 0], ['N', 13.3, 14, 0.1, 0.8, 0.05, 'cellar', 0], ['N', 16.2, 17.5, 0.1, 0.8, 0.05, 'cellar', 0], ...[1.5, 5.1, 9].map((u) => ['W', u, u + 1.4, 0, 0.8, 0.05, 'cellar', 0]),
    ['N', 17.7, 18.5, 3.35, 3.9, 0.05, 'street', 0]],
  pictures: less({ shutter: [100, 105, shutter], sash: [130, 130, sash], cellar: [90, 52, cellar], portal: [200, 300, portal], vent: [60, 90, vent], street: [116, 80, NOMIKOU] }),
};

const TAUPE = 0x978671, IVORY = 0xe6e1d6;
/** Two rails and a low wall, white: the balconies of number 7. */
const white = (f, u0, u1, y) => [[0, 0.36], [0.5, 0.58], [0.76, 0.86]].flatMap(([a, z]) => [[f, u0, u1, y + a, y + z, 1.12, 1.2, IVORY], [f, u0, u0 + 0.08, y + a, y + z, 0.05, 1.12, IVORY], [f, u1 - 0.08, u1, y + a, y + z, 0.05, 1.12, IVORY]]);
const FLOORS = [4.8, 7.95, 11.1];
const taupe = {
  name: 'odos-nomikou taupe', at: AT, seed: 8699, levels: 4, gf: 4.8, fh: 3.15, back: 0, first: 1, paint: TAUPE, slab: [0.32, 0xcabfac], worn: 0.3, flats: { rail: 'none', cloth: 0x2d6b56, stripes: false },
  ring: [[-13.7, -1, 1], [3.7, 1.9, 1], [1, 22.2, 0], [-11.9, 20.5, 2], [-12.6, 12.6, 2], [-15.4, 12, 0]],
  frames: { N: { wall: 0 }, E: { wall: 1 } },
  storeys: { 0: [[4.9, 'blind'], [17.64, 'flats', { deep: 1.2, cloth: false }]], 1: [[8.1, 'flats', { deep: 1.2 }], [11.9, 'blind'], [19.2, 'flats', { deep: 1.2, cloth: 0x12905f }], [20.48, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.8, 0, TAUPE, 0.3], ['E', 0, null, -0.8, 4.8, 0, 0xab9a83, 0.1]],
  panes: [],
  boxes: [
    ...FLOORS.flatMap((y) => [...white('N', 4.9, 17.6, y), ...white('E', 0.1, 8.1, y), ...white('E', 11.9, 19.2, y), ['E', 9.2, 10.7, y - 0.1, y + 0.95, 0, 0.05, 0xaaa79f], ['N', 1.9, 3.5, y - 0.1, y + 0.95, 0, 0.05, 0xaaa79f]]),
    ['E', 8.35, 8.6, 4.8, 14.2, 0, 0.2, 0xb0a08a], ['E', 11.35, 11.6, 4.8, 14.2, 0, 0.2, 0xb0a08a], ['N', 0.9, 1.1, 4.8, 14.2, 0, 0.14, 0xb0a08a], ['N', 4.35, 4.55, 4.8, 14.2, 0, 0.14, 0xb0a08a], ['N', 0.05, 0.17, 0, 14.2, 0, 0.14, 0xd9d3c6],
    ['N', 0, 4.8, 4.62, 4.74, 0, 0.1, 0x7c705f], ...[[5.1, 'N', 5.7], [9.3, 'N', 5.75], [13, 'N', 8.9], [6.2, 'N', 8.9], [15.4, 'N', 5.7]].map(([u, f, y]) => [f, u, u + 0.85, y, y + 0.6, 0.02, 0.38, 0xdcdad2]), ['E', 4.2, 5.2, 2.9, 3.5, 0.02, 0.36, 0xdcdad2], ['N', 8, 8.8, 4, 4.55, 0.02, 0.36, 0xdcdad2], ['E', 15.4, 15.9, 1.5, 2.1, 0, 0.2, 0xc9c4b6],
  ],
  sweeps: [{ path: [['E', 0], ['E'], ['N', 17.6]], col: 0xc4b8a4, profile: [[0, 14.15], [0.9, 14.2], [0.9, 14.42], [0, 14.42]] }],
  boards: [...FLOORS.flatMap((y) => [['E', 9.2, 10.7, y + 0.95, y + 2.5, 0.05, 'upper', 0], ['N', 1.9, 3.5, y + 0.95, y + 2.5, 0.05, 'upper', 0]]), ...[1.9, 6, 9, 11.8, 14.7].map((u) => ['N', u, u + 1.4, 2.05, 4.3, 0.06, 'tall', 0]), ...[1.9, 6, 9, 11.8, 14.7].map((u) => ['N', u, u + 1.35, 0.35, 1.35, 0.05, 'cellar', 0]), ...[2.05, 5.9, 12.5, 16.5].flatMap((u) => [['E', u, u + 1.4, 2.05, 4.3, 0.06, 'tall', 0], ['E', u, u + 1.35, 0.35, 1.35, 0.05, 'cellar', 0]]),
    ['E', 8.35, 11.45, -0.1, 4.6, 0.06, 'door', 0.08], ['N', 0.35, 1.25, 3.3, 3.95, 0.05, 'street', 0]],
  pictures: less({ upper: [100, 100, shutter], tall: [100, 160, tall], cellar: [96, 72, cellar], door: [190, 288, brownDoor], street: [116, 80, NOMIKOU] }),
};

const SHELL = 0xdcd0b6, STONE = 0xe2ddd0;
const closed = {
  name: 'odos-nomikou arcade', at: AT, seed: 28611, levels: 5, gf: 4.6, fh: 3, back: 1, first: 1, paint: 0xd8cdb8, slab: [0.5, STONE], flats: { rail: 'glass', iron: 0x9fb5a9, cloth: 0xc9bfae, stripes: false },
  ring: [[-41.4, -30.3, 2], [-43.5, -23.2, 2], [-38.2, -19.4, 0], [-39.8, -10.5, 1], [-56.2, -13.8, 1], [-51, -32.2, 0]],
  frames: { S: { wall: 3 }, W: { wall: 4 }, in: { wall: 4, from: [4.5, -2.5], to: [19.12, -2.5] }, end: { wall: 4, from: [4.5, 0], to: [4.5, -2.5] } },
  storeys: { 3: [[8.4, 'flats', { deep: 1.4 }], [16.73, 'flats', { deep: 1.4 }]], 4: [[9.5, 'flats', { deep: 1.4 }], [19.12, 'flats', { deep: 1.4 }]] },
  plain: [['S', 2.5, 8.2, -0.8, 4.6, 0, SHELL, 0.2], ['S', 8.2, null, -0.8, 4.6, 0, 0xa39a89, 0.4], ['W', 0, 4.5, -0.8, 4.6, 0, SHELL, 0.2], ['in', 0, null, -0.8, 4.6, 0, SHELL, 0.2], ['end', 0, null, -0.8, 4.6, 0, SHELL]],
  panes: [['in', 0.8, 2.9, 0, 2.7, 0.04, DOOR]],
  boxes: [['W', 18.55, 19.1, -0.8, 4.6, -0.6, 0, 0xcfc3a8], ['W', 13.9, 14.35, -0.8, 4.6, -0.5, 0, STONE], ['W', 9.2, 9.65, -0.8, 4.6, -0.5, 0, STONE], ['S', 2.5, 2.95, -0.8, 4.6, 0, 0.08, STONE], ['S', 7.75, 8.15, -0.6, 4.6, 0, 0.16, 0x4a4743], ['in', 9.6, 14.6, 2.9, 3.85, 0, 0.3, 0x7d7f7f], ['in', 5.2, 9.3, 2.75, 3, 0, 0.35, 0xc97a2c],
    ['in', 5.2, 14.6, -0.8, 0.1, 0, 0.12, 0xb7b0a2], ['S', 3, 7.7, -0.8, 0.08, 0, 0.14, 0xb7b0a2], ['S', 12.6, 13, -0.6, 4.6, 0, 0.14, 0x8f8778]],
  floors: [['W', [[4.5, 0], [19.12, 0], [19.12, -2.5], [4.5, -2.5]], 4.58, false, 0xd8cdb6]],
  cloths: [['S', 3, 7.7, 4.5, 0.35, 0.18, 0x2c5b58]],
  boards: [['S', 2.6, 7.75, 2.98, 3.88, 0.3, 'pastry', 0], ['S', 3, 7.7, 0.08, 2.95, 0.05, 'milky', 0], ['S', 8.7, 11.9, 0.7, 2.7, 0.05, 'bars', 0], ['S', 13.3, 16.2, 0, 2.6, 0.05, 'garage', 0], ['in', 9.7, 12, 0.1, 2.85, 0.05, 'clear', 0], ['in', 12.2, 14.5, 0.1, 2.85, 0.05, 'clear', 0], ['in', 5.3, 6.9, 0.7, 2.7, 0.05, 'snacks', 0], ['in', 7.3, 9.2, 0.1, 2.7, 0.05, 'clear', 0]],
  pictures: less({ pastry: [515, 90, pastry], milky: [360, 220, milky(true)], clear: [100, 120, milky(false)], bars: [160, 100, (g, w, h) => { ground(g, w, h, '#3a3835'), bars(g, 0, 0, w, h, 8, '#b8b3a8', 3), (g.fillStyle = '#c9c4b9'), g.fillRect(w * 0.48, 0, 6, h); }], garage: [150, 134, garage(2)], snacks: [120, 150, snacks] }),
  street: [...[3.6, 8.2, 12.8, 17.4].map((u) => ['orange', 'W', u, 2, 1.3])],
};

const PALE = 0xd9d5c9, WHITEWASH = 0xd6d4ce;
const market = {
  name: 'odos-nomikou market', at: AT, seed: 8706, levels: 6, gf: 4.6, fh: 2.95, back: 1, first: 1, paint: 0xd6cbb8, slab: [0.36, PALE], worn: 0.2, flats: { rail: 'bars', iron: 0x7d9a98, cloth: 0xc3a78c, stripes: false },
  ring: [[-29.2, -3.6, 0], [-30.6, 11.8, 2], [-41, 10.5, 2], [-42.7, 14.5, 0], [-61.9, 9.7, 1], [-57.8, -8, 1]],
  frames: { W: { wall: 4 }, N: { wall: 5 }, in: { wall: 4, from: [0, -1.6], to: [16.5, -1.6] }, end: { wall: 4, from: [16.5, -1.6], to: [16.5, 0] } },
  storeys: { 4: [[6, 'flats', { deep: 1.4 }], [12, 'flats', { deep: 1.4 }], [18.17, 'flats', { deep: 1.4 }]], 5: [[9.6, 'flats', { deep: 1.2 }], [19.2, 'flats', { deep: 1.2 }], [28.94, 'flats', { deep: 1.2 }]] },
  plain: [['in', 0, 5.9, -0.8, 4.6, 0, 0x2f7f92], ['in', 5.9, null, -0.8, 4.6, 0, PALE, 0.2], ['end', 0, null, -0.8, 4.6, 0, PALE], ['W', 16.5, null, -0.8, 4.6, 0, PALE, 0.2], ['N', 0, 20.6, -0.8, 4.6, 0, 0x857b6c, 0.45], ['N', 20.6, 27.34, -0.8, 4.6, 0, WHITEWASH, 0.25]],
  panes: [['in', 6.3, 8.2, 0.15, 3, 0.04, DOOR]],
  boxes: [
    ['W', 0, 0.55, -0.8, 4.6, -0.55, 0, STONE], ['W', 4.4, 4.95, -0.8, 4.6, -0.55, 0, STONE], ['W', 10.9, 11.9, -0.8, 4.6, -0.55, 0, STONE], ['in', 11.9, 16.5, -0.8, 4.6, 0, 0.5, 0xc9c6bd], ['in', 0, 16.5, -0.8, 0.1, 0, 0.3, 0xbdb8ac],
    // olive slats at the end of the white wall, and the low marble further on
    ['N', 26.2, 27.34, -0.4, 4.3, 0, 0.1, 0x6e7050], ...[0.4, 1, 1.6, 2.2, 2.8, 3.4, 4].map((y) => ['N', 26.2, 27.34, y, y + 0.06, 0.1, 0.13, 0x54563c]), ['N', 23.4, 24.6, 2.3, 3.05, 0.03, 0.42, 0xdad7cd], ['N', 0, 17.4, -0.8, 1.3, 0, 0.1, 0x9a978f], ['N', 20.35, 20.65, -0.6, 4.6, 0, 0.16, 0xb9b1a2], ['N', 17.4, 17.8, -0.6, 4.6, 0, 0.16, 0x948a7a], ['N', 20.7, 20.8, 2.35, 4.05, 0.12, 0.72, 0x9b2226],
    ['W', 4.5, 4.85, 1.75, 2.45, 0.02, 0.06, 0xd9552c],
  ],
  floors: [['W', [[0, 0], [16.5, 0], [16.5, -1.6], [0, -1.6]], 4.58, false, 0xd8d3c6]],
  cloths: [['W', 0.6, 4.4, 4.5, 0.6, 0.85, 0xb08f74]],
  boards: [['in', 0.6, 5.8, 0.1, 2.25, 0.05, 'shelves', 0.3], ['in', 1.9, 4.1, 2.75, 3.75, 0.08, 'alhayat', 0.2], ['in', 0.6, 3.1, 2.27, 2.72, 0.12, 'mini', 0.2], ['in', 3.5, 5.8, 2.27, 2.72, 0.12, 'mini', 0.2], ['W', 1.3, 2.7, 2.5, 3.15, -0.35, 'cola', 0.2], ['N', 27.55, 28.85, 0.1, 2.25, -0.3, 'shelves2', 0.3], ['N', 27.4, 28.9, 2.3, 2.85, 0.05, 'mini2', 0.2],
    ['N', 17.8, 20.35, -0.1, 2.7, 0.05, 'garage', 0], ...[2, 6.4, 10.8, 14.6].map((u) => ['N', u, u + 1.5, 1.9, 3.3, 0.05, 'shutter', 0]), ['N', 8.6, 10, 0, 2.5, 0.12, 'gate', 0], ['N', 20.45, 21.0, 2.35, 4.05, 0.74, 'parking', 0.15], ['N', 25.2, 25.65, 3.4, 3.95, 0.04, 'cellar', 0]],
  pictures: less({ shelves: [380, 157, shelves], shelves2: [110, 180, shelves], alhayat: [280, 128, alhayat], mini: mini(300, 24), mini2: mini(164, 18), cola: [130, 60, cola], parking: [46, 176, parking], garage: [150, 164, garage(2)], shutter: [90, 84, shutter], gate: [110, 190, gate], cellar: [50, 60, cellar] }),
  glows: [['W', 2.8, 0.6, 3.4, 2.4, 2.3, 1.9]],
  street: [['bush', 'W', 1.4, 1.7, 0.7], ['plane', 'W', 9.4, 1.9, 1], ['scooter', 'W', 11.3, 1.3, 20], ['scooter', 'W', 12.6, 1.3, 15]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_12': { 28578: round, 9135: cafe }, '17_12': { 28577: garages, 28590: kiosk, 9140: five, 8699: taupe, 28611: closed, 8706: market } };
