// Λιοσίων with Εξηκίου. Measured on Mapillary 385869496924622, 933703987295840, 853949252662904, 381699036855049, 1004158826910713, 305187185047734, 1211977266231967, 953943448657300, 1154010925355434, 720714622634101 and 468281561731080
// (February 2022). The map has tall blocks where old low houses stand, and two storeys where the block of flats is: all five are built after the photos. See src/world/portrait.js for what the numbers are.
import { DOOR, ground, says } from './draw.js';

const AT = [-1026, -1916];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** Letters like balloons that say nothing. */
function balloons(g, w, h, fill, line, seed, n = 5) {
  const r = dice(seed), step = w / (n + 0.6);
  g.lineJoin = 'round';
  for (let k = 0; k < n; k++) {
    const x = step * (k + 0.75), y = h * (0.5 + 0.08 * (r() - 0.5)), a = step * (0.62 + 0.14 * r()), b = h * (0.36 + 0.08 * r());
    g.beginPath(), g.moveTo(x - a, y + b * (r() - 0.5));
    for (let q = 1; q <= 7; q++) { const t = Math.PI + (q * 2 * Math.PI) / 7, u = t - Math.PI / 7, s = 0.85 + 0.35 * r(); g.quadraticCurveTo(x + a * 1.25 * Math.cos(u), y + b * 1.25 * Math.sin(u), x + a * s * Math.cos(t), y + b * s * Math.sin(t)); }
    g.closePath(), (g.fillStyle = fill), g.fill(), (g.strokeStyle = line), (g.lineWidth = Math.max(3, h * 0.035)), g.stroke();
    g.beginPath(), g.moveTo(x - a * 0.3, y - b * 0.4 * r()), g.quadraticCurveTo(x + a * 0.4, y, x - a * 0.1 * r(), y + b * 0.5), g.stroke();
  }
}
const scrawl = (g, x, y, w, h, col, seed) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = Math.max(2, h * 0.09)), g.beginPath(), g.moveTo(x, y + h * r()); for (let k = 1; k < 9; k++) g.quadraticCurveTo(x + (w * (k - 0.5)) / 8, y + h * (1.5 * r() - 0.25), x + (w * k) / 8, y + h * r()); g.stroke(); };
/** Words nobody could read on the photo, and numbers of telephones. */
const strokes = (g, x, y, w, h, col, seed) => { const r = dice(seed); g.fillStyle = col; for (let q = x; q < x + w - 4; ) { const a = Math.min(x + w - q, h * (1 + 3 * r())); g.fillRect(q, y, a, h * 0.7), (q += a + h * 0.5); } };
const slats = (col, dark, step = 7) => (g, w, h) => { ground(g, w, h, col), (g.fillStyle = dark); for (let y = 2; y < h; y += step) g.fillRect(0, y, w, 1.6); };
const mesh = (g, x, y, w, h, col = 'rgba(190,190,186,.55)') => { g.save(), g.beginPath(), g.rect(x, y, w, h), g.clip(), (g.strokeStyle = col), (g.lineWidth = 1.3), g.beginPath(); for (let k = -h; k < w; k += 10) g.moveTo(x + k, y), g.lineTo(x + k + h, y + h), g.moveTo(x + k + h, y), g.lineTo(x + k, y + h); g.stroke(), g.restore(); };
/** Soot, peeled plaster and what shows under it. */
const blotches = (g, w, h, cols, seed, n, big = 0.1) => { const r = dice(seed); for (let k = 0; k < n; k++) (g.fillStyle = cols[k % cols.length]), g.beginPath(), g.ellipse(w * r(), h * r(), w * big * (0.2 + r()), h * big * (0.3 + 1.6 * r()), r() * 0.6, 0, 7), g.fill(); };

/* South-west: a single storey under tiles, full of car batteries and radiators */
const OCHRE = 0xb39a5c, BLUE = 0x1f5377;
const battery = (g, x, y, a, dark) => { const b = a * 0.62; (g.fillStyle = dark ? '#26262a' : '#e3b91c'), g.fillRect(x - a / 2, y - b / 2, a, b), (g.fillStyle = dark ? '#3b3b40' : '#f0cb3a'), g.beginPath(), g.moveTo(x - a / 2, y - b / 2), g.lineTo(x - a * 0.38, y - b * 0.72), g.lineTo(x + a * 0.62, y - b * 0.72), g.lineTo(x + a / 2, y - b / 2), g.fill(), (g.fillStyle = dark ? '#8c8c90' : '#b03a22'), g.beginPath(), g.ellipse(x, y, a * 0.2, b * 0.18, 0, 0, 7), g.fill(); };
function batteries(g, w, h) {
  ground(g, w, h, '#b8232c'), (g.fillStyle = '#4a1c22'), g.beginPath(), g.moveTo(0, h * 0.82), g.quadraticCurveTo(w * 0.5, h * 0.68, w, h * 0.82), g.lineTo(w, h), g.lineTo(0, h), g.fill();
  battery(g, w * 0.21, h * 0.42, h * 0.62, true), battery(g, w * 0.5, h * 0.4, h * 0.78, false), battery(g, w * 0.8, h * 0.42, h * 0.62, true);
  says(g, 'ΜΠΑΤΑΡΙΕΣ', w * 0.5, h * 0.87, w * 0.5, 'plain', h * 0.24, '#f3f1ec'), says(g, 'ΠΩΛΗΣΗ', w * 0.1, h * 0.86, w * 0.15, 'plain', h * 0.07, '#f3f1ec'), says(g, 'ΧΟΝΔΡΙΚΗ ΛΙΑΝΙΚΗ', w * 0.11, h * 0.94, w * 0.2, 'plain', h * 0.07, '#f3f1ec'), says(g, 'ΛΙΟΣΙΩΝ 77', w * 0.89, h * 0.86, w * 0.16, 'plain', h * 0.07, '#f3f1ec'), strokes(g, w * 0.82, h * 0.92, w * 0.14, h * 0.06, '#f3f1ec', 5);
}
const yuasa = (g, x, y, w, h) => { (g.fillStyle = '#17171a'), g.fillRect(x, y, w, h), (g.fillStyle = '#c8252d'); for (let k = -3; k <= 3; k++) g.beginPath(), g.moveTo(x + w / 2 + k * w * 0.03, y + h * 0.5), g.lineTo(x + w / 2 + k * w * 0.09, y + h * 0.12), g.lineTo(x + w / 2 + k * w * 0.09 + w * 0.05, y + h * 0.12), g.lineTo(x + w / 2 + k * w * 0.03 + w * 0.02, y + h * 0.5), g.fill(); says(g, 'YUASA', x + w / 2, y + h * 0.66, w * 0.7, 'plain', h * 0.2, '#f1efea'), says(g, 'BATTERY', x + w / 2, y + h * 0.84, w * 0.6, 'plain', h * 0.12, '#f1efea'); };
const ps = (g, x, y, w, h) => { (g.fillStyle = '#1b1b1f'), g.fillRect(x, y, w, h), (g.strokeStyle = '#c8252d'), (g.lineWidth = 3), g.strokeRect(x + w * 0.16, y + h * 0.36, w * 0.68, h * 0.4), says(g, 'PS', x + w / 2, y + h * 0.57, w * 0.5, 'plain', h * 0.36, '#e6e4df'), strokes(g, x + w * 0.1, y + h * 0.16, w * 0.8, h * 0.07, '#9c9a96', 8); };
const pilaster = (up) => (g, w, h) => { ground(g, w, h, '#b8232c'), (up ? yuasa : ps)(g, 0, 0, w, h * 0.3), battery(g, w / 2, h * 0.49, w * 0.74, false), (g.fillStyle = '#d8d5cf'), g.fillRect(0, h * 0.3, w, 4), g.fillRect(0, h * 0.67, w, 4), (up ? ps : yuasa)(g, 0, h * 0.7, w, h * 0.3); };
const VIOLET = '#2b2574', SUN = '#e6cf62';
const radiators = (g, w, h) => { ground(g, w, h, VIOLET); [['ΨΥΓΕΙΑ ΑΥΤΟΚΙΝΗΤΩΝ', 0.36, 0.13], ['ΚΑΛΟΡΙΦΕΡ', 0.5, 0.12], ['air condition', 0.63, 0.12], ['ΓΙΑ ΟΛΕΣ ΤΙΣ ΜΑΡΚΕΣ', 0.77, 0.14], ['ΚΑΙ ΟΛΑ ΤΑ ΜΟΝΤΕΛΑ', 0.92, 0.13]].forEach(([t, y, s]) => says(g, t, w * 0.44, h * y, w * 0.78, 'comic', h * s, y > 0.7 ? SUN : '#ece9e2')), strokes(g, w * 0.06, h * 0.1, w * 0.8, h * 0.14, SUN, 13), (g.fillStyle = '#c9ced6'), g.fillRect(w * 0.86, h * 0.3, w * 0.11, h * 0.56), (g.fillStyle = '#7d8590'); for (let k = 0; k < 6; k++) g.fillRect(w * 0.87, h * (0.33 + 0.085 * k), w * 0.09, 3); };
function service(g, w, h) {
  ground(g, w, h, VIOLET), (g.fillStyle = '#6fa6cf'), g.fillRect(w * 0.42, 0, w * 0.58, h * 0.23), (g.fillStyle = '#d9c23a'), g.beginPath(), g.ellipse(w * 0.72, h * 0.15, w * 0.24, h * 0.05, 0.1, 0, 7), g.fill(), (g.fillStyle = '#c8352d'), g.beginPath(), g.ellipse(w * 0.88, h * 0.17, w * 0.07, h * 0.035, 0, 0, 7), g.fill(), (g.fillStyle = '#e9e7e2'), g.fillRect(w * 0.52, h * 0.09, w * 0.3, h * 0.035);
  says(g, 'ΨΥΓΕΙΑ', w * 0.25, h * 0.17, w * 0.4, 'comic', h * 0.075, SUN), says(g, 'ΑΥΤΟΚΙΝΗΤΩΝ', w * 0.36, h * 0.27, w * 0.6, 'comic', h * 0.06, SUN), says(g, 'SERVICE', w * 0.24, h * 0.36, w * 0.4, 'plain', h * 0.085, SUN), says(g, 'ΚΑΛΟΡΙΦΕΡ', w * 0.75, h * 0.34, w * 0.42, 'comic', h * 0.05, '#ece9e2'), says(g, 'air-condition', w * 0.75, h * 0.4, w * 0.44, 'comic', h * 0.05, '#ece9e2');
  (g.fillStyle = SUN), g.fillRect(0, h * 0.45, w, 3), g.fillRect(0, h * 0.62, w, 3), says(g, 'ΟΛΕΣ ΤΙΣ ΜΑΡΚΕΣ ΚΑΙ ΤΑ ΜΟΝΤΕΛΑ', w / 2, h * 0.52, w * 0.9, 'comic', h * 0.045, '#ece9e2');
  g.fillStyle = '#6a78b8'; for (const [x, y] of [[0.08, 0.67], [0.36, 0.7], [0.66, 0.66], [0.12, 0.8], [0.42, 0.83], [0.7, 0.79]]) g.fillRect(w * x, h * y, w * 0.2, h * 0.08); strokes(g, w * 0.1, h * 0.95, w * 0.8, h * 0.04, SUN, 6);
}
const parts = (g, w, h) => { ground(g, w, h, '#33287c'); [[0.1, 0.06], [0.52, 0.12], [0.16, 0.3], [0.5, 0.38], [0.1, 0.56], [0.5, 0.64], [0.2, 0.8]].forEach(([x, y], k) => { (g.fillStyle = ['#d8dade', '#9aa4b4', '#c4c9d2'][k % 3]), g.fillRect(w * x, h * y, w * 0.38, h * 0.13), (g.fillStyle = '#3b4152'), g.fillRect(w * (x + 0.06), h * (y + 0.03), w * 0.2, h * 0.07); }); };
const creamDoor = (g, w, h) => { ground(g, w, h, '#b8a878'), (g.fillStyle = '#23211d'), g.fillRect(w * 0.04, h * 0.05, w * 0.92, h * 0.58), (g.strokeStyle = '#cfc193'), (g.lineWidth = 4); for (let k = 0; k <= 12; k++) g.beginPath(), g.moveTo(w * (0.04 + 0.0767 * k), h * 0.05), g.lineTo(w * (0.04 + 0.0767 * k), h * 0.63), g.stroke(); (g.fillStyle = '#e8e6e0'), g.fillRect(w * 0.18, h * 0.3, w * 0.12, h * 0.07), g.fillRect(w * 0.42, h * 0.33, w * 0.09, h * 0.07), (g.fillStyle = '#9c8d62'), g.fillRect(w * 0.49, h * 0.65, 4, h * 0.35); };
const closed = (g, w, h) => { ground(g, w, h, '#2c2925'), (g.fillStyle = '#45413a'); for (const x of [0, 0.3, 0.68, 0.96]) g.fillRect(w * x, 0, w * 0.05, h); g.fillRect(0, h * 0.27, w, h * 0.04), (g.fillStyle = '#4c5456'), g.fillRect(w * 0.06, h * 0.33, w * 0.22, h * 0.64), (g.fillStyle = '#17181a'), g.fillRect(w * 0.08, h * 0.38, w * 0.18, h * 0.25), g.fillRect(w * 0.37, h * 0.34, w * 0.29, h * 0.6), (g.fillStyle = '#d3d5d6'), g.fillRect(w * 0.13, h * 0.72, w * 0.08, h * 0.05), scrawl(g, w * 0.74, h * 0.36, w * 0.18, h * 0.1, '#8d8c86', 61); };
const pier = (g, w, h) => { ground(g, w, h, '#8f897d'), blotches(g, w, h, ['#a9a498', '#6d5f4c', '#b5b1a6', '#7d6e58'], 23, 40, 0.16), (g.strokeStyle = 'rgba(50,42,34,.4)'), (g.lineWidth = 2); for (let k = 0; k < 9; k++) g.beginPath(), g.moveTo(0, h * (0.5 + k * 0.06)), g.lineTo(w, h * (0.5 + k * 0.06) + 3), g.stroke(); scrawl(g, w * 0.1, h * 0.6, w * 0.7, h * 0.1, '#25211d', 29), scrawl(g, w * 0.3, h * 0.74, w * 0.6, h * 0.1, '#25211d', 37); };
const zinc = (g, w, h) => { ground(g, w, h, '#8b9299'), (g.fillStyle = 'rgba(60,66,74,.4)'); for (let x = 0; x < w; x += 9) g.fillRect(x, 0, 3, h); g.save(), g.translate(0, h * 0.46), balloons(g, w, h * 0.46, '#a5abb1', '#26262c', 43, 3), g.restore(), scrawl(g, w * 0.1, h * 0.36, w * 0.4, h * 0.08, '#a4382f', 47), scrawl(g, w * 0.45, h * 0.42, w * 0.45, h * 0.08, '#2a2a30', 53); };
function shedWall(g, w, h) {
  ground(g, w, h, '#b0965a'), blotches(g, w, h, ['rgba(120,96,52,.35)', 'rgba(205,184,130,.3)', 'rgba(140,138,130,.4)'], 67, 60, 0.07);
  (g.fillStyle = '#2a2a28'), g.fillRect(w * 0.02, h * 0.22, w * 0.22, h * 0.36), (g.fillStyle = '#3b5560'); for (let k = 0; k < 5; k++) g.fillRect(w * 0.02, h * (0.25 + 0.065 * k), w * 0.22, 3); g.save(), g.translate(w * 0.3, h * 0.42), balloons(g, w * 0.68, h * 0.55, '#5f9cb8', '#1d2230', 71, 3), g.restore();
}
function doorWall(g, w, h) {
  ground(g, w, h, '#b39a5c'), blotches(g, w, h, ['rgba(120,96,52,.3)', 'rgba(210,190,136,.3)', 'rgba(150,146,136,.5)'], 73, 60, 0.07);
  (g.fillStyle = '#39342b'), g.fillRect(w * 0.4, h * 0.1, w * 0.12, h * 0.1), (g.fillStyle = '#215c7d'), g.fillRect(w * 0.22, h * 0.52, w * 0.44, h * 0.48), (g.fillStyle = '#16232b'), g.fillRect(w * 0.27, h * 0.55, w * 0.34, h * 0.18), (g.strokeStyle = '#2f7196'), (g.lineWidth = 3); for (let k = 0; k < 8; k++) g.beginPath(), g.moveTo(w * (0.28 + 0.045 * k), h * 0.55), g.lineTo(w * (0.28 + 0.045 * k), h * 0.73), g.stroke();
  scrawl(g, w * 0.14, h * 0.28, w * 0.6, h * 0.16, '#a6352c', 79), scrawl(g, w * 0.36, h * 0.44, w * 0.3, h * 0.06, '#26241f', 83), scrawl(g, w * 0.02, h * 0.45, w * 0.13, h * 0.3, '#4b3f74', 89), scrawl(g, w * 0.72, h * 0.46, w * 0.22, h * 0.12, '#26241f', 97), scrawl(g, w * 0.3, h * 0.8, w * 0.28, h * 0.12, '#c4d0d5', 101);
}
const gate = (g, w, h) => { ground(g, w, h, '#1e4c69'), (g.strokeStyle = '#163b53'), (g.lineWidth = 4), g.strokeRect(3, 3, w - 6, h - 6); [['ΨΥΓΕΙΑ', 0.26, 0.2], ['ΚΑΛΟΡΙΦΕΡ', 0.28, 0.42], ['ΑΥΤΟΚΙΝΗΤΩΝ', 0.73, 0.17]].forEach(([t, x, y]) => { g.save(), g.translate(w * x, h * y), g.rotate(-0.26), (g.fillStyle = '#c9ced2'), g.fillRect(-w * 0.21, -h * 0.055, w * 0.42, h * 0.11), says(g, t, 0, 2, w * 0.38, 'plain', h * 0.075, '#26316e'), g.restore(); }); scrawl(g, w * 0.12, h * 0.6, w * 0.3, h * 0.1, '#7c2f35', 103), scrawl(g, w * 0.5, h * 0.72, w * 0.42, h * 0.16, '#4d7c9a', 107); };
const low = {
  name: 'liosion-exikiou batteries', at: AT, seed: 32398, style: 1, levels: 1, gf: 4.1, fh: 3, back: 0, first: 9, paint: 0xbdb9ae,
  street: [['clear', 'E', -0.8, 3.7, 1, 'tree'], ['clear', 'E', 7.7, 3.7, 1, 'tree'], ['clear', 'yard', 2, 3.8, 1.5, 'tree'], ['clear', 'E', 3, 3, 4, 'stuff'], ['mulberry', 'rear', 1.7, 5.8, 1.8], ['mulberry', 'N', 17.6, 0.8, 0.8], ['mulberry', 'N', 22, 0.8, 0.8]],
  // the dent in the wall behind keeps the game from putting a high tiled roof on it: the real one is low and has its own slope below
  ring: [[-14.5, 6.5, 1], [-6.6, 6.5, 1], [-4.26, 17.45, 2], [-12.2, 17.45, 2], [-13.1, 12, 2]],
  sweeps: [{ path: [['E', 0], ['E'], ['N']], col: 0x8c5f4b, profile: [[0.42, 4.2], [0.42, 4.3], [-2.6, 5.15], [-5.2, 4.4]] }],
  frames: { N: { wall: 0 }, E: { wall: 1 }, yard: { wall: 1, from: [-11.3, 0], to: [0, 0] }, rear: { wall: 1, from: [-11.3, -7.8], to: [0, -7.8] } },
  storeys: { 0: [[7.9, 'blind']], 1: [[11.197, 'blind']] },
  plain: [['E', 0, null, -0.8, 4.1, 0, 0x5d564b], ['N', 0, null, -0.8, 4.1, 0, OCHRE]], panes: [],
  boxes: [
    ['N', -0.45, 7.95, 3.85, 4.2, 0, 0.3, 0xc9c8c2], ['E', 0, 11.6, 3.85, 4.2, 0, 0.3, 0xc9c8c2], ['E', 7.2, 7.5, -0.8, 3.8, 0, 0.06, BLUE], ['E', 10.15, 11.2, -0.8, 3.8, 0, 0.06, BLUE],
    ['E', 3.75, 4.75, -0.8, 2.6, 0, 0.22, 0x1a1a1d], ['E', 7.15, 8.15, -0.8, 2.6, 0, 0.22, 0x1a1a1d], ['E', 5.9, 7.1, 2.32, 2.62, 0.02, 0.34, 0x101116], ['E', 1.35, 3.7, 3.5, 3.6, 0, 1, 0x3b3833],
    // the lower half behind, under its own roof, and the gate after it
    ['N', 7.95, 13.2, -0.8, 3.1, -7, 0, OCHRE], ['N', 7.9, 13.3, 3.1, 3.22, -7, 0.25, 0x4c4138], ['N', 13.2, 16.7, -0.8, 3.1, -0.25, 0, 0x1e4c69],
    // the yard, with a tin roof over half of it
    ['yard', 6.2, 11.2, 3.35, 3.45, -7, 0.1, 0x57534d], ['yard', 8.7, 10.9, -0.6, 2.9, -0.12, -0.05, 0x8b9299], ['yard', 0, 11.3, -0.8, 0.05, -0.2, 0, 0x8d877b], ['yard', 5.4, 8.7, 2.3, 2.38, -0.12, -0.04, 0x8a4a34], ['yard', 6.2, 6.28, 0, 3.35, -0.2, -0.12, 0x5a4a40], ['yard', 0, 3.4, 0.05, 0.85, -0.2, -0.02, 0xa39d90], ['yard', 0, 11.3, -0.8, 3.4, -8, -7.8, 0x7b7264],
  ],
  rails: [['yard', 0, 8.7, 0.05, 1.5, -0.1, 'bars', 0x3d3a36]],
  boards: [
    ['E', 3.8, 8.1, 2.62, 3.82, 0.24, 'batteries', 0.15], ['E', 3.77, 4.73, 0, 2.6, 0.24, 'left'], ['E', 7.17, 8.13, 0, 2.6, 0.24, 'right'], ['E', 4.78, 7.12, 0, 2.6, 0.05, 'yellow'], ['E', 5.95, 7.05, 2.35, 2.59, 0.36, 'running', 1.2], ['E', 8.2, 11.1, 2.72, 3.82, 0.1, 'radiators', 0.1], ['E', 8.25, 10.1, 0, 2.6, 0.06, 'cream'], ['E', 10.2, 11.15, 0.5, 2.55, 0.08, 'parts'],
    ['E', 1.35, 3.7, 0, 3.5, 0.05, 'closed'], ['E', 0, 1.3, 0, 3.8, 0.05, 'pier'], ['yard', 8.72, 10.88, 0, 2.88, -0.02, 'zinc'],
    ['N', 0.1, 3.1, 0.5, 3.75, 0.08, 'service', 0.05], ['N', 3.15, 7.9, 0, 3.8, 0.04, 'doors'], ['N', 7.98, 13.18, 0, 3.05, 0.04, 'shed'], ['N', 13.25, 16.65, 0, 3.05, 0.04, 'gate'],
  ],
  pictures: {
    batteries: [433, 122, batteries], left: [89, 240, pilaster(true)], right: [89, 240, pilaster(false)], yellow: [138, 151, slats('#cdbf2e', '#a3971f', 7)], running: [138, 31, (g, w, h) => { ground(g, w, h, '#0c0d1c'), says(g, 'ΨΥΓΕΙΑ ΑΥΤΟΚΙΝΗΤΩΝ', w / 2, h * 0.32, w * 0.94, 'plain', h * 0.4, '#5f86ff'), says(g, 'ΚΑΛΟΡΙΦΕΡ · A/C', w / 2, h * 0.76, w * 0.9, 'plain', h * 0.4, '#5f86ff'); }],
    radiators: [304, 116, radiators], cream: [124, 165, creamDoor], parts: [62, 131, parts], closed: [138, 200, closed], pier: [69, 200, pier], zinc: [124, 158, zinc], service: [258, 277, service], doors: [262, 207, doorWall], shed: [275, 162, shedWall], gate: [193, 172, gate],
  },
  glows: [['E', 6, 1.4, 2.8, 1.8, 1.7, 1.2]],
};

/* North-west: what is left of two shops under one row of tiles */
const PINKISH = 0xb79a82;
const old = (g, w, h) => { ground(g, w, h, '#b3a084'), blotches(g, w, h, ['#c4b496', '#8d6a3a', '#a68f6c', '#7c6a52', '#bdb09a'], 109, 60, 0.08); };
const posters = (g, w, h) => { ground(g, w, h, '#a5a29b'), blotches(g, w, h, ['#b9b7b1', '#8b8881', '#c6c4bf'], 113, 30, 0.2), (g.fillStyle = '#c9c7c1'), g.fillRect(w * 0.06, h * 0.04, w * 0.86, h * 0.3), g.fillRect(w * 0.08, h * 0.38, w * 0.84, h * 0.34); for (let k = 0; k < 7; k++) strokes(g, w * 0.14, h * (0.42 + 0.04 * k), w * 0.68, h * 0.02, '#77756f', 120 + k); (g.fillStyle = '#55534e'), g.fillRect(w * 0.2, h * 0.1, w * 0.5, h * 0.14), scrawl(g, w * 0.1, h * 0.78, w * 0.76, h * 0.16, '#3f3560', 127); };
const hole = (fill, line, seed) => (g, w, h) => { ground(g, w, h, '#34302b'), (g.fillStyle = '#4b433a'), g.fillRect(0, 0, w * 0.08, h), g.fillRect(w * 0.92, 0, w * 0.08, h), g.fillRect(0, 0, w, h * 0.07), scrawl(g, w * 0.4, h * 0.26, w * 0.45, h * 0.07, '#b06a35', seed + 1), g.save(), g.translate(w * 0.06, h * 0.4), balloons(g, w * 0.88, h * 0.56, fill, line, seed, 2), g.restore(); };
const cage = (g, w, h) => { ground(g, w, h, '#2b2f29'), (g.fillStyle = '#3f3a34'), g.fillRect(0, 0, w, h * 0.09), (g.fillStyle = '#9c9a90'), g.fillRect(w * 0.12, h * 0.62, w * 0.34, h * 0.16), g.fillRect(w * 0.2, h * 0.8, w * 0.3, h * 0.1), mesh(g, 0, h * 0.1, w, h * 0.9, 'rgba(196,192,176,.5)'); };
const pane = (g, w, h) => { ground(g, w, h, '#4d5a50'), (g.fillStyle = '#27241f'), g.fillRect(w * 0.06, h * 0.1, w * 0.88, h * 0.36), (g.fillStyle = '#8f7466'), g.fillRect(w * 0.06, h * 0.5, w * 0.62, h * 0.5), (g.fillStyle = '#6f8a83'), g.fillRect(w * 0.68, h * 0.5, w * 0.26, h * 0.5), scrawl(g, w * 0.2, h * 0.4, w * 0.6, h * 0.07, '#3aa173', 131), mesh(g, 0, h * 0.48, w, h * 0.5, 'rgba(190,176,160,.5)'); };
function broken(g, w, h) {
  ground(g, w, h, '#a19c93'), blotches(g, w, h, ['#b3aea6', '#8c857a', '#96908a', '#c1bdb6'], 137, 70, 0.08), (g.fillStyle = 'rgba(92,80,66,.5)'); const r = dice(7); for (let k = 0; k < 60; k++) g.fillRect(w * r(), h * 0.28 * r(), 14 + 20 * r(), 6);
  (g.fillStyle = '#c8c4bc'), g.fillRect(w * 0.5, h * 0.3, w * 0.32, h * 0.2), (g.strokeStyle = '#26241f'), (g.lineWidth = 3), g.strokeRect(w * 0.12, h * 0.12, w * 0.86, h * 0.2);
  (g.fillStyle = '#d3d1cb'), g.fillRect(w * 0.29, h * 0.34, w * 0.17, h * 0.66), (g.fillStyle = '#1f1e1c'), g.fillRect(w * 0.305, h * 0.42, w * 0.14, h * 0.13), (g.strokeStyle = '#d3d1cb'), (g.lineWidth = 3), g.beginPath(); for (const k of [0, 1]) g.moveTo(w * (0.31 + 0.07 * k), h * 0.43), g.lineTo(w * (0.375 + 0.07 * k), h * 0.54), g.moveTo(w * (0.375 + 0.07 * k), h * 0.43), g.lineTo(w * (0.31 + 0.07 * k), h * 0.54); g.stroke();
  (g.fillStyle = '#26241f'), g.fillRect(w * 0.6, h * 0.48, w * 0.21, h * 0.5), (g.fillStyle = '#9fb0b4'), g.fillRect(w * 0.88, h * 0.34, w * 0.12, h * 0.66);
  g.globalAlpha = 0.75, g.save(), g.translate(0, h * 0.55), balloons(g, w * 0.62, h * 0.3, '#a8404a', '#8d3640', 139, 4), g.restore(), (g.globalAlpha = 1), g.save(), g.translate(w * 0.6, h * 0.55), balloons(g, w * 0.21, h * 0.3, '#3a3a40', '#c9c9c6', 149, 3), g.restore(), scrawl(g, w * 0.88, h * 0.6, w * 0.1, h * 0.2, '#26262a', 151), scrawl(g, w * 0.6, h * 0.4, w * 0.2, h * 0.06, '#4a4540', 157);
}
const agency = (g, w, h) => { ground(g, w, h, '#e0902c'), (g.fillStyle = '#2f7fb5'), g.beginPath(), g.ellipse(w / 2, h * 0.52, w * 0.3, h * 0.2, 0, 0, 7), g.fill(), strokes(g, w * 0.3, h * 0.49, w * 0.4, h * 0.08, '#e8eef0', 241), strokes(g, w * 0.14, h * 0.14, w * 0.72, h * 0.08, '#8a4a1c', 243), strokes(g, w * 0.14, h * 0.82, w * 0.72, h * 0.08, '#8a4a1c', 247); };
const ruin = {
  name: 'liosion-exikiou ruin', at: AT, seed: 32385, levels: 1, gf: 4.4, fh: 3, back: 0, first: 9, paint: 0xa9a39a,
  street: [['clear', 'E', 4.1, 3.8, 1, 'tree'], ['clear', 'E', 12.7, 3.9, 1, 'tree']],
  ring: [[-15.4, -12.3, 2], [-11, -12.5, 1], [-8.6, -2.1, 1], [-15, -2.1, 2]],
  frames: { E: { wall: 1 }, S: { wall: 2 }, signN: { wall: 1, from: [0.16, 1.3], to: [0.16, 0.2] }, signS: { wall: 1, from: [0.02, 0.2], to: [0.02, 1.3] } },
  storeys: { 1: [[10.674, 'blind']], 2: [[6.4, 'blind']] },
  plain: [['E', 0, null, -0.8, 4.4, 0, 0xa99c8a], ['S', 0, null, -0.8, 4.4, 0, 0xa19c93]], panes: [],
  boxes: [
    ['E', 0, 6.35, 3, 4.35, 0, 0.09, PINKISH], ['E', 0, 6.35, 4.35, 4.5, 0, 0.2, 0xb39878], ['E', -0.1, 10.7, 4.5, 4.62, 0, 0.34, 0x6b3f33], ['E', 6.4, 10.67, 4.35, 4.5, 0, 0.2, 0x8f8778], ['S', 0, 6.4, 4.5, 4.66, 0, 0.16, 0x7d766b],
    ['E', 6.35, 6.5, 0.9, 4.3, 0.1, 0.22, 0x8d9396], ['E', 8.55, 8.85, -0.6, 3.3, 0, 0.1, 0xb9aa8c], ['E', 0.02, 0.16, 3.25, 4.25, 0.2, 1.3, 0xd98a2b], ['E', 0.06, 0.12, 3.7, 3.78, 0, 0.2, 0x2a2826],
    // the red hut in the gap beside it
    ['S', -4.2, 0, -0.8, 2.7, -4, -2.6, 0x5c2a28], ['S', -4.3, 0, 2.7, 2.85, -4, -1.6, 0x7a463a], ['S', -3.2, -2.1, 0.9, 2.1, -2.6, -2.56, 0x23211f], ['S', -1.5, -0.7, -0.4, 2.1, -2.6, -2.56, 0x7d6a48],
  ],
  boards: [['E', 0.15, 1.35, 0, 2.95, 0.07, 'posters'], ['E', 1.45, 2.95, 0, 2.95, 0.05, 'purple'], ['E', 3.05, 3.8, 0, 2.95, 0.07, 'posters'], ['E', 3.9, 5.5, 0, 2.95, 0.05, 'green'], ['E', 5.6, 6.3, 0.9, 2.95, 0.07, 'posters'], ['E', 6.5, 10.65, 3.1, 4.33, 0.05, 'old'], ['E', 6.85, 8.5, 0, 3, 0.05, 'cage'], ['E', 8.95, 10.45, 0, 3, 0.05, 'pane'], ['S', 0, 6.4, 0, 4.36, 0.03, 'broken'], ['signN', 0, 1.1, 3.25, 4.25, 0.03, 'agency', 0.2], ['signS', 0, 1.1, 3.25, 4.25, 0.03, 'agency', 0.2]],
  pictures: { agency: [132, 120, agency], posters: [76, 179, posters], purple: [110, 200, hole('#7a62a6', '#3f3068', 163)], green: [117, 200, hole('#3fae83', '#1d4a3a', 167)], old: [220, 66, old], cage: [117, 193, cage], pane: [110, 193, pane], broken: [427, 289, broken] },
};
/* Behind it on Εξηκίου: two storeys with iron balconies and a room on the roof, a low wing beside them */
const GOLD = 0xa9986c;
const leaf = (col, dark) => (g, w, h) => { ground(g, w, h, dark), (g.fillStyle = col); for (const x of [0.05, 0.53]) g.fillRect(w * x, 4, w * 0.42, h - 8); (g.fillStyle = dark); for (const x of [0.11, 0.59]) for (let y = 12; y < h - 12; y += 7) g.fillRect(w * x, y, w * 0.3, 2.4); };
const shop = (g, w, h) => { ground(g, w, h, '#a9986c'), blotches(g, w, h, ['rgba(120,104,66,.35)', 'rgba(150,146,136,.5)', 'rgba(196,182,138,.3)'], 173, 50, 0.08), (g.fillStyle = '#6a4048'), g.fillRect(w * 0.13, 0, w * 0.1, h), g.fillRect(w * 0.42, 0, w * 0.1, h), (g.fillStyle = '#1d1b1a'), g.fillRect(0, h * 0.14, w * 0.12, h * 0.86), g.fillRect(w * 0.25, h * 0.04, w * 0.15, h * 0.96), g.fillRect(w * 0.8, h * 0.14, w * 0.1, h * 0.86), (g.fillStyle = '#c9c9c4'), g.fillRect(w * 0.25, h * 0.04, w * 0.15, h * 0.14), (g.fillStyle = '#b9bbb8'), g.fillRect(w * 0.64, h * 0.16, w * 0.12, h * 0.13); };
const gold = {
  name: 'liosion-exikiou gold', at: AT, seed: 32390, style: 2, levels: 2, gf: 3.5, fh: 2.9, back: 0, first: 9, paint: GOLD,
  ring: [[-26.6, -12, 2], [-20.9, -12.1, 0], [-20.6, -2.1, 1], [-26.6, -2.05, 0]],
  frames: { S: { wall: 2 } },
  storeys: { 2: [[6, 'blind']] },
  plain: [['S', 0, null, -0.8, 3.5, 0, GOLD]], panes: [],
  boxes: [
    ['S', 0, 6.1, 6.2, 6.45, 0, 0.35, 0x8f8568], ['S', 3.4, 6, 7.3, 9, -5, -0.5, 0x8d826e], ['S', 3.2, 6.2, 9, 9.12, -5.1, -0.3, 0x4c463f], ['S', 0.1, 0.4, -0.8, 6.2, 0, 0.08, 0x9d8d63], ['S', 5.7, 6, -0.8, 6.2, 0, 0.08, 0x9d8d63], ['S', 1.2, 2.8, 3.4, 3.56, 0, 0.75, 0x7d745c], ['S', 3.6, 5.3, 3.4, 3.56, 0, 0.75, 0x7d745c],
    ['S', -3.6, -0.02, -0.8, 3.6, -8, -0.05, 0xa29a86], ['S', -3.6, 0, 3.6, 3.85, -8, 0.12, 0x6f86a0], ['S', -7.5, -3.6, -0.8, 3.3, -8, -0.1, 0x9c8a99], ['S', -7.5, -3.6, 3.3, 3.42, -8, 0.1, 0x4c463f],
  ],
  rails: [['S', 1.2, 2.8, 3.56, 0.95, 0.72, 'ornate', 0x2f2a28], ['S', 3.6, 5.3, 3.56, 0.95, 0.72, 'ornate', 0x2f2a28]],
  boards: [['S', 0.42, 5.68, 0, 3.4, 0.03, 'shop', 0.05], ...[1.5, 2.65, 3.95].map((u) => ['S', u, u + 0.85, 3.6, 5.7, 0.04, 'dark']), ['S', 4.6, 5.3, 7.7, 8.6, -0.46, 'dark'], ['S', -2.9, -2.1, 1.7, 3.1, 0, 'blue'], ['S', -1.6, -0.8, 1.7, 3.1, 0, 'blue'], ['S', -5.9, -5, 1.2, 2.8, -0.05, 'dark']],
  pictures: { shop: [330, 213, shop], dark: [55, 117, leaf('#40372f', '#211c18')], blue: [55, 96, leaf('#5b7393', '#37485f')] },
  glows: [['S', 2, 1, 2, 2.2, 1.5, 0.7]],
};

/* North-east: the pale yellow house of about 1900, shut, with green nets hung over its boarded shops */
const BUTTER = 0xe6d8ab, TRIM = 0xe6e3da;
const shutters = (g, w, h) => { ground(g, w, h, '#69767b'); (g.fillStyle = '#87959a'); for (const x of [0.05, 0.53]) g.fillRect(w * x, 5, w * 0.42, h - 10); (g.fillStyle = '#4c585d'); for (const x of [0.09, 0.27, 0.57, 0.75]) for (const [y0, y1] of [[0.05, 0.3], [0.35, 0.6], [0.65, 0.94]]) for (let y = h * y0; y < h * y1; y += 6) g.fillRect(w * x, y, w * 0.14, 2.5); };
const boarded = (notice, seed, net = 0.72) => (g, w, h) => {
  const r = dice(seed); ground(g, w, h, '#2a2b27'), (g.fillStyle = '#6f5640'), g.beginPath(), g.moveTo(0, h * 0.32), g.lineTo(w * 0.46, h * 0.27), g.lineTo(w * 0.46, h), g.lineTo(0, h), g.fill(), (g.fillStyle = notice ? '#7d7466' : '#745a43'), g.beginPath(), g.moveTo(w * 0.52, h * 0.3), g.lineTo(w * 0.97, h * 0.44), g.lineTo(w * 0.97, h), g.lineTo(w * 0.52, h), g.fill();
  (g.fillStyle = '#3d332a'), g.fillRect(0, h * 0.55, w, 3), g.fillRect(w * 0.47, h * 0.26, w * 0.05, h * 0.74), (g.fillStyle = 'rgba(27,46,40,.9)'), g.beginPath(), g.moveTo(0, 0), g.lineTo(w, 0), g.lineTo(w, h * 0.3), g.quadraticCurveTo(w * 0.7, h * 0.2, w * 0.45, h * 0.27), g.quadraticCurveTo(w * 0.2, h * 0.34, 0, h * 0.3), g.fill();
  (g.fillStyle = 'rgba(26,62,53,.93)'), g.fillRect(0, h * net, w, h * (1 - net)), (g.strokeStyle = 'rgba(62,104,90,.45)'), (g.lineWidth = 2); for (let k = 0; k < 12; k++) g.beginPath(), g.moveTo(w * r(), h * net), g.quadraticCurveTo(w * r(), h * 0.85, w * r(), h), g.stroke();
  if (notice) (g.fillStyle = '#dfe3e2'), g.fillRect(w * 0.54, h * 0.15, w * 0.4, h * 0.13), [0, 1, 2, 3].forEach((k) => strokes(g, w * 0.57, h * (0.17 + 0.026 * k), w * 0.34, h * 0.013, '#7b8386', seed + k));
};
const barred = (g, w, h) => { ground(g, w, h, '#23282b'), (g.fillStyle = '#dcd4d6'), g.fillRect(w * 0.12, h * 0.16, w * 0.62, h * 0.14); [0, 1, 2].forEach((k) => strokes(g, w * 0.18, h * (0.185 + 0.035 * k), w * 0.5, h * 0.02, '#b0525a', 180 + k)); (g.strokeStyle = '#8697a5'), (g.lineWidth = 4), g.strokeRect(w * 0.04, h * 0.42, w * 0.92, h * 0.57), g.beginPath(); for (let k = 1; k < 9; k++) g.moveTo(w * (0.04 + 0.102 * k), h * 0.42), g.lineTo(w * (0.04 + 0.102 * k), h * 0.99); for (const y of [0.52, 0.7, 0.86]) g.moveTo(w * 0.04, h * y), g.lineTo(w * 0.96, h * y); g.stroke(); };
const portal = (g, w, h) => { ground(g, w, h, '#4c4f4d'), (g.fillStyle = '#262a2b'), g.fillRect(w * 0.08, h * 0.03, w * 0.84, h * 0.24), g.fillRect(w * 0.12, h * 0.34, w * 0.3, h * 0.36), g.fillRect(w * 0.58, h * 0.34, w * 0.3, h * 0.36), (g.strokeStyle = '#8b908d'), (g.lineWidth = 3), g.beginPath(); for (let k = 1; k < 5; k++) g.moveTo(w * (0.08 + 0.168 * k), h * 0.03), g.lineTo(w * (0.08 + 0.168 * k), h * 0.27); g.moveTo(w * 0.08, h * 0.15), g.lineTo(w * 0.92, h * 0.15), g.stroke(), (g.fillStyle = 'rgba(28,88,70,.9)'), g.beginPath(), g.moveTo(0, h * 0.62), g.lineTo(w * 0.5, h * 0.72), g.lineTo(w, h * 0.92), g.lineTo(w, h), g.lineTo(0, h * 0.9), g.fill(); };
// the south side lies in the shade, where a picture stays brighter than the wall round it
const dim = (what, by) => (g, w, h) => { what(g, w, h), (g.fillStyle = `rgba(22,27,30,${by})`), g.fillRect(0, 0, w, h); };
const netting = (g, w, h) => { ground(g, w, h, '#2a5a4c'), (g.strokeStyle = 'rgba(96,146,126,.4)'), (g.lineWidth = 2); const r = dice(191); for (let k = 0; k < 26; k++) g.beginPath(), g.moveTo(w * r(), 0), g.quadraticCurveTo(w * r(), h * r(), w * r(), h), g.stroke(); };
const tag = (seed) => (g, w, h) => { ground(g, w, h, '#d8c58f'), scrawl(g, w * 0.06, h * 0.08, w * 0.86, h * 0.3, '#2f3f7a', seed), scrawl(g, w * 0.2, h * 0.46, w * 0.7, h * 0.2, '#2f5a50', seed + 3), scrawl(g, w * 0.1, h * 0.74, w * 0.6, h * 0.18, '#46424a', seed + 5); };
// the sign carries the owner's name and telephones: only the trade is written out
const cab = (g, x, y, a) => { (g.fillStyle = '#e0a92c'), g.beginPath(), g.ellipse(x, y, a, a * 0.26, 0, 0, 7), g.fill(), g.beginPath(), g.ellipse(x, y - a * 0.24, a * 0.55, a * 0.26, 0, 0, 7), g.fill(), (g.fillStyle = '#2a2c33'), g.fillRect(x - a * 0.4, y - a * 0.34, a * 0.8, a * 0.16); for (const k of [-0.55, 0.55]) g.beginPath(), g.arc(x + a * k, y + a * 0.2, a * 0.16, 0, 7), g.fill(); };
const taxi = (g, w, h) => {
  ground(g, w, h, '#3a3f74'), (g.fillStyle = '#dfe04a'), g.fillRect(0, h * 0.34, w, h * 0.46), says(g, 'T A X I', w * 0.5, h * 0.18, w * 0.3, 'plain', h * 0.3, '#e9e8e4'), cab(g, w * 0.13, h * 0.2, w * 0.045), cab(g, w * 0.87, h * 0.2, w * 0.045);
  strokes(g, w * 0.29, h * 0.41, w * 0.42, h * 0.13, '#4a4f58', 251), says(g, 'ΑΓΟΡΕΣ - ΠΩΛΗΣΕΙΣ - ΕΝΟΙΚΙΑΣΕΙΣ', w * 0.5, h * 0.68, w * 0.82, 'plain', h * 0.17, '#33373f'), strokes(g, w * 0.02, h * 0.87, w * 0.95, h * 0.07, '#d5d6e2', 257);
};
const UP = 6.5, posts = (f, list) => list.flatMap((u) => [[f, u, u + 0.34, UP + 0.35, 9.75, 0, 0.1, TRIM], [f, u - 0.05, u + 0.39, 9.75, 10, 0, 0.16, TRIM]]);
const butter = {
  name: 'liosion-exikiou butter', at: AT, seed: 25089, style: 2, levels: 2, gf: UP, fh: 4.6, back: 0, first: 9, paint: BUTTER,
  street: [['clear', 'W', 3.5, 1.5, 1, 'tree'], ['clear', 'W', -5, 1.2, 2.5, 'tree']],
  ring: [[20.9, -14.8, 0], [20.5, -3.2, 1], [5.5, -2.4, 1], [3.3, -12.6, 2]],
  frames: { S: { wall: 1 }, W: { wall: 2 } },
  storeys: { 1: [[15.021, 'blind', { tint: 0xfff0c6 }]], 2: [[10.434, 'blind']] },
  plain: [['S', 0, null, -0.8, UP, 0, 0xfff0c6], ['W', 0, null, -0.8, UP, 0, BUTTER]],
  panes: [['S', 9.3, 10.8, 0, 2.7, 0.05, DOOR]],
  boxes: [
    ...['W', 'S'].flatMap((f) => { const e = f === 'W' ? 10.434 : 15.021; return [[f, 0, e, UP, UP + 0.32, 0, 0.16, TRIM], [f, 0, e, 10, 10.55, 0, 0.12, TRIM], [f, -0.15, e + 0.15, 10.55, 10.75, 0, 0.3, TRIM], [f, -0.3, e + 0.3, 10.75, 11.05, 0, 0.55, TRIM], [f, 0, e, 11.85, 12.05, 0, 0.12, TRIM]]; }),
    ...posts('W', [0, 1.75, 3.65, 4.6, 6.2, 6.95, 8.75, 10.09]), ...posts('S', [0, 1.2, 2.95, 5.3, 7.2, 9, 10.75, 14.68]),
    ['W', 0, 0.36, 0, UP, 0, 0.1, TRIM], ['W', 10.07, 10.43, 0, UP, 0, 0.1, TRIM], ['S', 0, 0.36, 0, UP, 0, 0.1, TRIM], ['S', 14.66, 15.02, 0, UP, 0, 0.1, TRIM],
    ...[[0, 1.6], [4.35, 5.6], [8.95, 10.43]].map(([a, z]) => ['W', a, z, -0.8, 1.15, 0, 0.12, 0xb9b5aa]), ...[[0, 1.3], [3.5, 5.4], [7.95, 9.1], [10.95, 11.6], [13.8, 15.02]].map(([a, z]) => ['S', a, z, -0.8, 1.15, 0, 0.12, 0xb9b5aa]),
    // the map has nothing in the gap between this house and the next one, where the taxi office is
    ['W', -8.8, -0.02, -0.8, 4.55, -8, 0, 0xd2cfc8], ['W', -8.45, -0.15, 3.2, 4.65, 0, 0.22, 0x3a3f74], ...[-8.45, -4.4, -0.35].map((u) => ['W', u, u + 0.2, -0.8, 3.2, 0, 0.12, 0x4c5470]),
    // marble balconies on their brackets
    ['W', 3.95, 6.95, UP + 0.05, UP + 0.32, 0.16, 1.25, TRIM], ['W', 4.35, 4.65, UP - 0.75, UP + 0.05, 0, 0.8, TRIM], ['W', 6.2, 6.5, UP - 0.75, UP + 0.05, 0, 0.8, TRIM], ['S', 0.7, 3.7, UP + 0.05, UP + 0.32, 0.16, 1.25, TRIM], ['S', 1.1, 1.4, UP - 0.75, UP + 0.05, 0, 0.8, TRIM], ['S', 2.95, 3.25, UP - 0.75, UP + 0.05, 0, 0.8, TRIM], ['S', 8.5, 11.6, UP + 0.05, UP + 0.32, 0.16, 1.25, TRIM], ['S', 8.9, 9.2, UP - 0.75, UP + 0.05, 0, 0.8, TRIM], ['S', 10.9, 11.2, UP - 0.75, UP + 0.05, 0, 0.8, TRIM],
    ['S', 11.6, 12, -0.4, 4.3, 0, 0.2, TRIM], ['S', 13.4, 13.8, -0.4, 4.3, 0, 0.2, TRIM], ['S', 11.45, 13.95, 4.3, 4.75, 0, 0.32, TRIM], ['S', 4.05, 4.17, -0.4, 10.4, 0, 0.12, 0xa98d5c],
  ],
  rails: [['W', 3.95, 6.95, UP + 0.32, 1, 1.2, 'ornate', 0x24282a], ['S', 0.7, 3.7, UP + 0.32, 1, 1.2, 'ornate', 0x24282a], ['S', 8.5, 11.6, UP + 0.32, 1, 1.2, 'ornate', 0x24282a]],
  boards: [
    ...[2.35, 5.02, 7.55].map((u) => ['W', u, u + 1.05, 7.35, 9.7, 0.04, 'shutters']), ...[1.75, 6, 9.55].map((u) => ['S', u, u + 1.05, 7.35, 9.7, 0.04, 'shaded']), ['S', 12.2, 13.2, 5.5, 9.3, 0.04, 'shaded'],
    ['W', -8.45, -0.15, 3.2, 4.65, 0.25, 'taxi', 0.15], ['W', -8.25, -4.4, 0, 3.2, 0.04, 'steel'], ['W', -4.2, -0.35, 0, 3.2, 0.04, 'steel'],
    ['W', 1.7, 4.25, 0, 5.05, 0.05, 'plain'], ['W', 5.7, 8.85, 0, 5.05, 0.05, 'notice'], ['W', 4.3, 5.65, 0.5, 1.1, 0.15, 'net'], ['W', 0.45, 1.6, 1.25, 2.6, 0.03, 'tagA'], ['W', 9, 9.95, 1.25, 2.6, 0.03, 'tagB'],
    ['S', 1.4, 3.4, 0, 4.9, 0.05, 'barred'], ['S', 5.5, 7.85, 0, 4.9, 0.05, 'plainDim'], ['S', 3.4, 5.5, 0.45, 1.25, 0.15, 'netDim'], ['S', 7.85, 9.1, 0.4, 1.2, 0.15, 'netDim'], ['S', 9.5, 10.35, 3.5, 5.3, 0.04, 'shaded'], ['S', 12, 13.4, 0, 4.3, 0.05, 'portal'], ['S', 8.05, 9.05, 1.6, 2.6, 0.03, 'tagB'],
  ],
  pictures: { taxi: [700, 122, taxi], steel: [170, 142, slats('#5a5d68', '#3f424c', 6)], shutters: [69, 151, shutters], shaded: [69, 151, dim(shutters, 0.76)], netDim: [110, 69, dim(netting, 0.62)], plainDim: [165, 303, dim(boarded(false, 193), 0.55)], plain: [165, 303, boarded(false, 193)], notice: [193, 303, boarded(true, 197)], net: [110, 69, netting], tagA: [76, 88, tag(199)], tagB: [76, 88, tag(211)], barred: [138, 303, barred], portal: [103, 275, dim(portal, 0.4)] },
};

/* South-east: flats of about 1970 on pillars, slate parapets with white edges, red and orange cloth */
const SLATE = 0x3a3c46, EDGE = 0xd6d2c8, BROWN = 0x94816c, RUST = 0x7a3a26;
const FLOORS = [0, 1, 2, 3, 4].map((k) => 4.9 + 3.05 * k);
const decks = (f, a, z, D) => FLOORS.flatMap((y) => [[f, a, z, y - 0.28, y + 0.05, 0.02, D, EDGE], [f, a, z, y + 0.05, y + 0.92, D - 0.1, D - 0.03, SLATE], [f, a, a + 0.07, y + 0.05, y + 0.92, 0.02, D - 0.1, SLATE], [f, z - 0.07, z, y + 0.05, y + 0.92, 0.02, D - 0.1, SLATE]]);
const cages = (g, w, h) => { ground(g, w, h, '#a39c82'), (g.fillStyle = '#868069'); for (let x = 0; x < w; x += 9) g.fillRect(x, 0, 2, h); (g.fillStyle = '#4a3a2c'); for (const x of [0, 0.485, 0.97]) g.fillRect(w * x, 0, w * 0.03, h); g.fillRect(0, h * 0.45, w, 4), (g.fillStyle = '#d6d3cc'), g.fillRect(w * 0.6, h * 0.24, w * 0.1, h * 0.09); };
const dusty = (g, w, h) => { ground(g, w, h, '#4b4138'); const n = Math.round(w / 90); for (let k = 0; k < n; k++) { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#7d7263'), f.addColorStop(1, '#5d5348'), (g.fillStyle = f), g.fillRect((w * k) / n + 4, 5, w / n - 8, h - 10); } };
const murals = (seed, cols) => (g, w, h) => { slats('#77726c', '#5d5954', 7)(g, w, h); g.save(), g.translate(w * 0.03, h * 0.2), balloons(g, w * 0.94, h * 0.72, cols[0], cols[1], seed, 4), g.restore(); };
const course = (g, w, h) => { ground(g, w, h, '#e4e2dc'), (g.fillStyle = '#d9b63a'), g.fillRect(0, h * 0.45, w, h * 0.36), says(g, 'ΚΕΝΤΡΟ', w * 0.62, h * 0.24, w * 0.4, 'plain', h * 0.34, '#b3344a'), says(g, 'ΘΕΩΡΗΤΙΚΗΣ ΕΚΠΑΙΔΕΥΣΗΣ', w * 0.52, h * 0.64, w * 0.9, 'plain', h * 0.28, '#7c3c5c'), strokes(g, w * 0.2, h * 0.86, w * 0.6, h * 0.09, '#5c6070', 223); };
const lattice = (g, w, h) => { ground(g, w, h, '#4a4a45'), mesh(g, 0, 0, w, h, '#d8d2c0'), mesh(g, 1, 1, w, h, '#d8d2c0'); };
const daubed = (g, w, h) => { ground(g, w, h, '#b9b5ac'), blotches(g, w, h, ['rgba(150,144,134,.5)', 'rgba(205,202,194,.6)'], 269, 20, 0.2), scrawl(g, w * 0.1, h * 0.32, w * 0.8, h * 0.05, '#a83a34', 271), scrawl(g, w * 0.1, h * 0.41, w * 0.8, h * 0.05, '#3f8fb0', 273); for (const y of [0.52, 0.62, 0.72, 0.84]) scrawl(g, w * 0.12, h * y, w * 0.76, h * 0.08, '#26262a', 400 + y * 100); };
const list = (g, w, h) => { daubed(g, w, h), (g.fillStyle = '#4a4488'), g.fillRect(w * 0.06, h * 0.03, w * 0.88, h * 0.46); for (let k = 0; k < 6; k++) strokes(g, w * 0.16, h * (0.06 + 0.07 * k), w * 0.68, h * 0.03, '#cfcfe0', 281 + k); };
const flats = {
  name: 'liosion-exikiou flats', at: AT, seed: 21118, levels: 6, gf: 4.9, fh: 3.05, back: 0, first: 9, sun: true, paint: BROWN,
  street: [['clear', 'K', 5.8, 2.7, 1, 'tree'], ['clear', 'P', -0.1, 5.6, 1, 'tree']],
  ring: [[7.4, 9.8, 1], [12.4, 8.8, 1], [11.6, 5.9, 1], [26.7, 5.8, 1], [29.5, 15.9, 2], [23.1, 17.3, 2], [24.1, 21.5, 2], [10.9, 24.2, 1]],
  frames: { K: { wall: 0 }, P: { wall: 1 }, N: { wall: 2 }, W: { wall: 7 }, back: { wall: 7, from: [0.21, -5.1], to: [12.9, -5.1] }, side: { wall: 7, from: [12.9, -5.1], to: [12.9, 0] }, post: { wall: 7, from: [0.05, -0.7], to: [0.05, -0.05] }, next: { wall: 7, from: [6, -0.6], to: [6, -0.05] } },
  storeys: { 0: [[5.099, 'blind', { tint: 0x8f8579 }]], 1: [[3.008, 'blind', { tint: 0x8f8579 }]], 2: [[7.5, 'flats'], [14.8, 'flats'], [15.1, 'blind']], 7: [[0.3, 'blind'], [6.8, 'flats'], [13, 'flats'], [14.819, 'blind', { tint: 0xc9c5bb }]] },
  plain: [['P', 0, null, -0.8, 4.9, 0, BROWN], ['N', 0, null, -0.8, 4.9, 0, 0x6e5f50], ['back', 0, null, -0.8, 4.9, 0, 0x77706a], ['side', 0, null, -0.8, 4.9, 0, 0x8d877d], ['W', 12.9, null, -0.8, 4.9, 0, 0x97928a]],
  panes: [['N', 0.25, 1.15, 0, 2.6, 0.05, DOOR]],
  boxes: [
    ...decks('N', 0.1, 15, 1.4), ...decks('W', 0.1, 13.2, 1.35),
    ['W', 0.05, 0.6, -0.8, 4.9, -0.7, -0.05, 0xa09a8e], ['W', 6, 6.7, -0.8, 4.9, -0.6, -0.05, 0xa09a8e], ['K', 0, 5.1, 4.45, 4.9, -0.45, -0.03, 0x9b958a], ['W', 0, 12.9, 4.45, 4.9, -0.45, -0.03, 0x9b958a],
    ['back', 0.2, 12.6, 2.75, 3.15, 0, 0.12, 0xb4482a], ['N', 1.4, 14.5, 2.45, 3.05, 0, 0.35, RUST], ...[1.3, 6.3, 9.9, 14.1].map((u) => ['N', u, u + 0.5, -0.8, 4.65, 0, 0.12, BROWN]),
    ['W', 0.2, 13.1, 19.9, 20.15, 0.02, 1.5, EDGE], ['N', 0.1, 15, 19.9, 20.15, 0.02, 1.5, EDGE], ['W', 6.6, 6.68, FLOORS[0], 20, 1.1, 1.2, 0x4a4a4c],
  ],
  floors: [['W', [[0, 0], [12.9, 0], [12.9, -5.1], [0.21, -5.1]], 4.88, false, 0x7f7a71]],
  cloths: [['W', 0.2, 6.4, 10.6, 1.6, 1, 0xa3383a], ['W', 6.9, 13, 10.6, 1.4, 0.4, 0xb9b3a4], ['W', 0.2, 3.4, 7.55, 1.4, 0.7, 0x1f6b52], ['W', 3.6, 13, 13.65, 1.6, 0.6, 0xc58a55], ['W', 0.4, 6.4, 16.7, 1.6, 0.6, 0xcf8a35], ['W', 6.8, 12.9, 16.7, 1.6, 0.6, 0xcf8a35], ['W', 0.4, 6.4, 19.7, 1.6, 0.6, 0xd6a63a],
    ['N', 7.4, 14.7, 10.6, 1.8, 0.8, 0xb8432e], ['N', 3, 7.2, 13.65, 1.5, 0.6, 0xc2bca8], ['N', 0.3, 7, 16.7, 1.6, 1, 0xb2392f], ['N', 7.4, 14.7, 16.7, 1.6, 0.7, 0x8f3a30], ['N', 7.4, 14.7, 19.7, 1.6, 0.6, 0xb8432e]],
  boards: [
    ['N', 1.85, 6.25, 0, 2.42, 0.05, 'cages'], ['N', 6.85, 9.85, 0, 2.42, 0.05, 'cages'], ['N', 10.45, 14.05, 0, 2.42, 0.05, 'cages'], ['N', 1.85, 6.25, 3.08, 4.6, 0.05, 'dusty'], ['N', 6.85, 9.85, 3.08, 4.6, 0.05, 'dusty'], ['N', 10.45, 14.05, 3.08, 4.6, 0.05, 'dusty'],
    ['back', 0.4, 5.9, 0, 2.7, 0.05, 'one'], ['back', 6.5, 12.3, 0, 2.7, 0.05, 'two'], ['back', 0.4, 5.9, 3.2, 4.4, 0.05, 'dusty'], ['back', 6.5, 12.3, 3.2, 4.4, 0.05, 'dusty'], ['side', 0.4, 4.6, 0.3, 2.4, 0.05, 'three'], ['P', 0.3, 2.7, 0, 2.5, 0.05, 'three'],
    ['back', 0.6, 5.8, 2.78, 3.12, 0.15, 'band'], ['post', 0.02, 0.63, 0, 3, 0.03, 'daubed'], ['W', 0.07, 0.58, 0, 3, -0.02, 'daubed'], ['next', 0.02, 0.53, 0, 3.4, 0.03, 'list'], ['W', 6.05, 6.65, 0, 3.4, -0.02, 'list'],
    ['W', 6.6, 11.4, 4.98, 5.9, 1.35, 'course'], ['W', 3.7, 6.5, 11.95, 13.3, 1.22, 'lattice'], ['W', 6.7, 13, 11.95, 12.9, 1.22, 'cover'],
  ],
  rails: [['back', 0.4, 12.3, 0, 1.9, 0.5, 'bars', 0xaaa79f], ...[[1.85, 6.25], [6.85, 9.85], [10.45, 14.05]].map(([a, z]) => ['N', a, z, 0, 2, 0.16, 'bars', 0x3a332d])],
  pictures: { band: [312, 20, (g, w, h) => { ground(g, w, h, '#c24f2c'), strokes(g, w * 0.04, h * 0.25, w * 0.9, h * 0.6, '#6d2a1a', 263); }], daubed: [60, 270, daubed], list: [60, 330, list], cages: [207, 138, cages], dusty: [207, 69, dusty], one: [275, 135, murals(227, ['#c9c7c1', '#2c2c33'])], two: [275, 135, murals(229, ['#8f4a44', '#d9d5cc'])], three: [179, 117, murals(233, ['#5a6a72', '#c4c7c6'])], course: [387, 77, course], lattice: [124, 62, lattice], cover: [110, 28, (g, w, h) => { ground(g, w, h, '#1f8a55'), blotches(g, w, h, ['rgba(20,90,56,.5)', 'rgba(70,170,110,.4)'], 239, 18, 0.2); }] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '13_19': { 32398: low, 32385: ruin, 32390: gold, 25089: butter, 21118: flats } };
