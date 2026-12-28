// Πατησίων, two houses side by side: the long one behind the hoarding with the orange-red canopy, and the yellow arcaded one on the corner south of it.
// Measured on Mapillary 9611788038892351, 1892351541147330 and 6433172533397098 (July 2023), 800805614701778, 806449084022885 and 930788754887173 (June 2023), and 106492728648179 (April 2022) for what leaves hid later.
// Heights are the map's: photographs taken from so near stretch whatever is high up.
import { BIG, OFFICE, WINDOW, ground, says } from './draw.js';

const AT = [-441, -1246];
const RED = 0xb23a26, DARKRED = 0xa03322, GREY = 0x57544e, WALL = 0xcdc7b9, YELLOW = 0xe2cd92, WHITE = 0xddd8ca, IRON = 0x3a3a38;
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const grad = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x + w, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
/** The college's mark: strokes like a wing, beside its name. */
const wing = (g, x, y, s, col) => { (g.strokeStyle = col), (g.lineWidth = s * 0.13); for (let k = 0; k < 4; k++) g.beginPath(), g.moveTo(x + s * 0.12 * k, y + s * (0.05 + 0.22 * k)), g.quadraticCurveTo(x + s * 0.55, y + s * (0.3 + 0.2 * k), x + s * 1.1, y + s * (0.02 + 0.2 * k)), g.stroke(); };
const college = (g, x, y, s, mark, col) => { wing(g, x - s * 1.25, y - s * 0.45, s, mark), says(g, 'ΙΕΚ', x + s * 0.75, y - s * 0.27, s * 1.6, 'plain', s * 0.58, col, 800), says(g, 'ΑΛΦΑ', x + s * 0.75, y + s * 0.3, s * 1.7, 'plain', s * 0.58, col, 800); };
const believe = (g, x, y, s) => says(g, 'Believe.', x, y, s * 4.4, 'plain', s, '#f4f2f6', 800);
const arch = (g, x, w, spring, h) => { g.beginPath(), g.moveTo(x, h), g.lineTo(x, spring), g.ellipse(x + w / 2, spring, w / 2, w * 0.42, 0, Math.PI, 0), g.lineTo(x + w, h), g.closePath(); };

/** One arch of the yellow house, 3.4 m by 5.2 m. */
const bay = (what, wall) => (g, w, h) => {
  const m = w / 3.4, Y = (y) => h - y * m, x = 0.25 * m, b = 2.9 * m; ground(g, w, h, wall);
  arch(g, x - m * 0.13, b + m * 0.26, Y(3.85), h), (g.fillStyle = '#ece7da'), g.fill(), arch(g, x, b, Y(3.85), h), (g.fillStyle = '#23282a'), g.fill();
  g.save(), arch(g, x, b, Y(3.85), h), g.clip(), (g.strokeStyle = '#8d8a80'), (g.lineWidth = m * 0.05), g.beginPath();
  for (let k = 1; k < 7; k++) g.moveTo(x + (b * k) / 7, Y(5.2)), g.lineTo(x + (b * k) / 7, Y(3.5)); g.moveTo(x, Y(4.35)), g.lineTo(x + b, Y(4.35)); g.stroke();
  g.beginPath(), g.ellipse(w / 2, Y(4.3), m * 0.5, m * 0.33, 0, 0, 7), (g.fillStyle = '#3a4243'), g.fill(), g.stroke();
  if (what === 'gate' || what === 'rent') {
    const top = what === 'gate' ? 3.7 : 2.75; (g.fillStyle = what === 'gate' ? '#4b4a47' : '#857d71'), g.fillRect(x, Y(top), b, h); (g.fillStyle = 'rgba(20,18,16,.4)'); for (let y = Y(top); y < h; y += m * 0.11) g.fillRect(x, y, b, 2);
    const r = dice(what === 'gate' ? 5 : 9); (g.strokeStyle = 'rgba(25,25,28,.75)'), (g.lineWidth = m * 0.04); for (let k = 0; k < 9; k++) g.beginPath(), g.moveTo(x + b * (0.08 + 0.09 * k), Y(0.7 + r())), g.bezierCurveTo(x + b * r(), Y(2 * r()), x + b * (0.1 + 0.09 * k), Y(1.9), x + b * (0.14 + 0.09 * k), Y(0.6 + r())), g.stroke();
  } else if (what === 'door') {
    (g.fillStyle = '#e3e0d8'), g.fillRect(x, Y(2.8), b, h), (g.fillStyle = '#131517'), g.fillRect(x + b * 0.2, Y(2.4), b * 0.6, h), (g.fillStyle = '#c1372c'), g.fillRect(x + b * 0.05, Y(1.8), b * 0.08, m * 0.8), g.fillRect(x + b * 0.86, Y(1.8), b * 0.08, m * 0.8);
    (g.fillStyle = '#4a4f51'), g.fillRect(w / 2 - 2, Y(2.4), 4, h);
  } else {
    grad(g, x, Y(2.75), b, m * 2.75, '#7f8b8e', '#4a5456'); (g.fillStyle = '#2c2f30'); for (const k of [0, 0.5, 0.985]) g.fillRect(x + b * k, Y(2.75), m * 0.06, h);
    (g.fillStyle = 'rgba(225,232,232,.35)'), g.fillRect(x + b * 0.06, Y(2.3), b * 0.4, m * 1.5), g.fillRect(x + b * 0.55, Y(2.3), b * 0.4, m * 1.5);
    if (what[0] === 's') (g.fillStyle = '#d6d1c4'), g.fillRect(x, Y(0.95), b, h), (g.fillStyle = '#3b403f'), g.fillRect(x + b * 0.15, Y(0.35), b * 0.7, m * 0.22); else (g.fillStyle = '#d6d1c4'), g.fillRect(x, Y(0.25), b, h);
  }
  g.restore();
  if (what === 'gate') return;
  const [sx, sw, sy, sh] = [m * 0.12, w - m * 0.24, Y(3.7), m * 0.95];
  if (what === 'rent') (g.fillStyle = '#e8dc1e'), g.fillRect(sx, sy, sw, sh), says(g, 'ΕΝΟΙΚΙΑΖΕΤΑΙ', w / 2, sy + sh * 0.3, sw * 0.9, 'plain', m * 0.32, '#1d1d18', 800), says(g, 'ΤΟ ΠΑΡΟΝ ΚΑΤΑΣΤΗΜΑ', w / 2, sy + sh * 0.7, sw * 0.9, 'plain', m * 0.22, '#1d1d18', 800);
  else {
    grad(g, sx, sy, sw, sh, '#3f86bd', '#7d3d92'), (g.fillStyle = 'rgba(20,20,30,.5)'), g.fillRect(sx, sy + sh - 3, sw, 3);
    if (what === 'door' || what === 'siek') college(g, w * 0.54, sy + sh * 0.5, m * 0.6, '#d8443c', '#f4f2f6'); else believe(g, w / 2, sy + sh * 0.45, m * 0.56);
  }
};
/** The white portal of the flats, 3.7 m by 5 m, with its notice cases on the left. */
function portal(g, w, h) {
  const m = w / 3.7; ground(g, w, h, '#d9d3c6'), (g.fillStyle = '#e8e3d8'), g.beginPath(), g.moveTo(0, h * 0.14), g.lineTo(w / 2, 2), g.lineTo(w, h * 0.14), g.lineTo(w, h * 0.19), g.lineTo(0, h * 0.19), g.fill();
  arch(g, w * 0.17, w * 0.66, h * 0.48, h), (g.fillStyle = '#b9b2a4'), g.fill(), arch(g, w * 0.26, w * 0.48, h * 0.5, h), (g.fillStyle = '#2b2a27'), g.fill();
  (g.strokeStyle = '#8f8a7c'), (g.lineWidth = m * 0.04); for (let k = 1; k < 6; k++) g.beginPath(), g.moveTo(w * (0.26 + 0.08 * k), h * 0.42), g.lineTo(w * (0.26 + 0.08 * k), h), g.stroke(); for (const y of [0.52, 0.72, 0.86]) g.beginPath(), g.moveTo(w * 0.26, h * y), g.lineTo(w * 0.74, h * y), g.stroke();
  (g.strokeStyle = '#a4483f'), (g.lineWidth = 2), g.beginPath(), g.moveTo(w * 0.89, h * 0.55), g.lineTo(w * 0.94, h * 0.6), g.lineTo(w * 0.88, h * 0.63), g.lineTo(w * 0.95, h * 0.67), g.stroke();
}
function banner(g, w, h) { ground(g, w, h, '#b8302c'), college(g, w * 0.13, h * 0.48, h * 0.62, '#f2e9e6', '#f6f1ee'), says(g, 'education-festival', w * 0.6, h * 0.34, w * 0.66, 'plain', h * 0.44, '#f6f1ee', 800), says(g, 'Το μεγαλύτερο Εκπαιδευτικό Φεστιβάλ', w * 0.6, h * 0.76, w * 0.66, 'plain', h * 0.25, '#f6f1ee'); }
function blue(g, w, h) { grad(g, 0, 0, w, h, '#2f7fc0', '#4a94cf'), college(g, w * 0.3, h * 0.5, h * 0.55, '#d8443c', '#f4f2f6'), believe(g, w * 0.78, h * 0.62, h * 0.32); }

/** The hoarding over six storeys: cream cloth, a grey town, a pink fringe under it, yellow at the foot. */
function hoarding(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#c3b7a0'), f.addColorStop(0.72, '#cbbd9f'), f.addColorStop(0.8, '#cdbf72'), f.addColorStop(1, '#c9b968'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  const r = dice(23), base = h * 0.76; (g.fillStyle = '#5f5c5a');
  g.beginPath(), g.moveTo(0, 0), g.lineTo(w * 0.13, 0), g.lineTo(w * 0.09, h * 0.12), g.lineTo(w * 0.05, h * 0.2), g.lineTo(w * 0.03, h * 0.5), g.lineTo(0, h * 0.6), g.fill();
  for (let k = 0; k < 26; k++) { const x = w * (0.02 + 0.0175 * k), t = h * (k < 14 ? 0.18 + 0.16 * r() : 0.05 + 0.08 * r()); g.fillRect(x, base - t, w * 0.019, t); }
  (g.fillStyle = '#d3cab6'), g.fillRect(w * 0.12, h * 0.36, w * 0.075, h * 0.3), g.fillRect(w * 0.14, h * 0.27, w * 0.035, h * 0.1), (g.fillStyle = '#77726c'); for (let y = 0; y < 7; y++) for (let x = 0; x < 6; x++) g.fillRect(w * (0.124 + 0.012 * x), h * (0.38 + 0.04 * y), w * 0.006, h * 0.02);
  (g.strokeStyle = '#a8748c'), (g.lineWidth = 2); for (let k = 0; k < 60; k++) { const x = w * (0.05 + 0.32 * (k / 60)); g.beginPath(), g.moveTo(x, base + 4), g.lineTo(x + 4 * r() - 2, base - h * (0.05 + 0.09 * r())), g.stroke(); }
  (g.fillStyle = 'rgba(178,120,142,.3)'), g.fillRect(w * 0.62, h * 0.62, w * 0.12, h * 0.1), (g.fillStyle = 'rgba(150,140,130,.3)'), g.fillRect(w * 0.76, h * 0.56, w * 0.13, h * 0.13);
  says(g, 'Εκπαίδευση', w * 0.35, h * 0.87, w * 0.2, 'plain', h * 0.08, '#a88a78', 400);
  (g.fillStyle = 'rgba(90,80,65,.16)'); for (let k = 1; k < 9; k++) g.fillRect((w * k) / 9, 0, 1, h);
}
const sign = (g, w, h) => { ground(g, w, h, '#b03a27'), wing(g, w * 0.05, h * 0.14, h * 0.7, '#e9e4dc'), says(g, 'ΙΕΚ', w * 0.4, h * 0.52, w * 0.27, 'plain', h * 0.74, '#e9e4dc', 800), says(g, 'ΑΛΦΑ', w * 0.76, h * 0.55, w * 0.42, 'plain', h * 0.6, '#e9e4dc', 800); };
const small = (g, w, h) => { ground(g, w, h, '#b03a27'), says(g, 'ΚΕΝΤΡΟ ΕΓΓΡΑΦΩΝ & ΕΞΥΠΗΡΕΤΗΣΗΣ', w / 2, h * 0.3, w * 0.94, 'plain', h * 0.32, '#efe6dd'), says(g, 'ΕΚΠΑΙΔΕΥΤΙΚΟΥ ΟΜΙΛΟΥ', w * 0.6, h * 0.72, w * 0.7, 'plain', h * 0.3, '#efe6dd'); };
/** One arch of the long house, 3.4 m by 4.3 m: the clothes shop, the college, or the college's door under a shutter. */
const vault = (what) => (g, w, h) => {
  const m = w / 3.4, Y = (y) => h - y * m, x = 0.3 * m, b = 2.8 * m; ground(g, w, h, what === 'shop' ? '#a8301f' : '#57544e');
  if (what !== 'shop') (g.fillStyle = '#a3957d'), g.fillRect(0, Y(1.2), w, h);
  if (what === 'door') g.beginPath(), g.rect(x, Y(4.1), b, h); else arch(g, x, b, Y(2.95), h);
  (g.fillStyle = '#171a1b'), g.fill(), g.save(), g.clip(), grad(g, x, Y(2.6), b, m * 2.6, '#3c4444', '#15181a');
  (g.strokeStyle = '#0d0e0f'), (g.lineWidth = m * 0.08), g.beginPath(), g.moveTo(x, Y(2.75)), g.lineTo(x + b, Y(2.75)); for (const k of [0.3, 0.5, 0.7]) g.moveTo(x + b * 0.5, Y(2.75)), g.lineTo(x + b * (k * 2 - 0.5), Y(4.3)); g.stroke();
  if (what === 'shop') {
    (g.fillStyle = '#26282a'), g.fillRect(x, Y(3.4), b, m * 0.75), says(g, 'ΣΠΑΝΟΣ', w / 2, Y(3.05), b * 0.75, 'slab', m * 0.46, '#c9c6bd');
    const r = dice(31); for (let k = 0; k < 12; k++) (g.fillStyle = ['#6d7f8c', '#c9c2b2', '#3f5a4c', '#8a5a44'][k % 4]), g.fillRect(x + b * (0.05 + 0.075 * k), Y(1.3 + 0.6 * r()), m * 0.17, m * 0.7);
  } else if (what === 'door') {
    (g.fillStyle = '#3f4a47'), g.fillRect(x, Y(4.1), b, m * 1); (g.fillStyle = 'rgba(10,14,14,.5)'); for (let k = 0; k < 9; k++) g.fillRect(x, Y(4.1 - 0.11 * k), b, 2);
    (g.fillStyle = '#111214'), g.fillRect(x + b * 0.5, Y(2.5), b * 0.46, h), college(g, x + b * 0.72, Y(2), m * 0.45, '#e9e6e0', '#e9e6e0'), says(g, 'ΑΛΦΑ', x + b * 0.73, Y(1.1), b * 0.38, 'plain', m * 0.32, '#e9e6e0', 800); (g.fillStyle = '#5b605f'), g.fillRect(x + b * 0.24, Y(2.5), 3, h);
  } else {
    (g.fillStyle = '#a4492f'), g.fillRect(x + b * 0.33, Y(2.45), b * 0.34, m * 1.15), (g.fillStyle = '#d9cfc0'), g.fillRect(x + b * 0.33, Y(2.45), b * 0.34, m * 0.5), says(g, 'Believe', w / 2, Y(1.7), b * 0.3, 'plain', m * 0.2, '#e8a04a', 800);
    says(g, 'ΙΕΚ ΑΛΦΑ', x + b * 0.27, Y(0.95), b * 0.42, 'plain', m * 0.24, '#eceae4', 800), says(g, 'ΙΕΚ ΑΛΦΑ', x + b * 0.75, Y(0.95), b * 0.42, 'plain', m * 0.24, '#eceae4', 800);
  }
  g.restore();
};
const windowsign = (g, w, h) => { grad(g, 0, 0, w, h, '#4b5554', '#1c2122'), college(g, w * 0.5, h * 0.33, w * 0.24, '#eceae4', '#eceae4'), (g.fillStyle = '#c9c6bd'), g.fillRect(w * 0.1, h * 0.78, w * 0.8, h * 0.05), (g.strokeStyle = '#141516'), (g.lineWidth = 6), g.strokeRect(0, 0, w, h); };

const entry = (g, w, h) => { grad(g, 0, 0, w, h, '#2c3131', '#121415'), (g.fillStyle = 'rgba(190,205,205,.12)'), g.fillRect(w * 0.27, h * 0.1, w * 0.2, h * 0.9), (g.fillStyle = '#0b0c0d'); for (const x of [0, 0.24, 0.5, 0.75, 0.98]) g.fillRect(w * x, 0, 4, h); g.fillRect(0, h * 0.1, w, 4), (g.fillStyle = '#8f8f8a'), g.fillRect(w * 0.02, h * 0.72, w * 0.07, h * 0.28), g.fillRect(w * 0.91, h * 0.72, w * 0.07, h * 0.28); };
const hall = (g, w, h) => { grad(g, 0, 0, w, h, '#2f3535', '#141617'), (g.fillStyle = '#77787a'), g.fillRect(w * 0.08, h * 0.55, w * 0.26, h * 0.4), (g.strokeStyle = '#e59a5c'), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * 0.68, h * 0.35), g.lineTo(w * 0.76, h * 0.72), g.stroke(), (g.strokeStyle = '#141516'), (g.lineWidth = 6), g.strokeRect(0, 0, w, h); };

/** A projecting piece of the canopy, or a balcony: cut corners, so three faces of their own and a floor. */
const facets = (id, wall, a, z, cut, o0, o1) => ({ [id + 'l']: { wall, from: [a, o0], to: [a + cut, o1] }, [id + 'm']: { wall, from: [a + cut, o1], to: [z - cut, o1] }, [id + 'r']: { wall, from: [z - cut, o1], to: [z, o0] } });
const trapeze = (a, z, cut, o0, o1) => [[a, o0], [a + cut, o1], [z - cut, o1], [z, o0]];
const faces = (id, y0, y1, col) => ['l', 'm', 'r'].map((k) => [id + k, 0, null, y0, y1, 0, col]);

const ROWS = [1, 2, 3, 4].map((k) => 6.7 + 2.67 * k);
const long = {
  name: 'patision-h5 long', at: AT, seed: 19156, levels: 7, gf: 6.7, fh: 2.67, back: 1, first: 9, sun: true, paint: WALL, slab: [0.2, 0xb9b3a5], worn: 0.45, // not 0.5: the tests know their own walls by that value
  ring: [[-1.9, -36, 1], [19.6, -31.7, 1], [12.7, 2.9, 0], [2.1, 0.8, 2], [2.4, -0.6, 2], [-4.8, -2, 2], [-5, -0.6, 2], [-8.8, -1.4, 0]],
  frames: { N: { wall: 0 }, P: { wall: 1 }, b3: { wall: 3 }, b4: { wall: 4 }, b5: { wall: 5 }, b6: { wall: 6 }, ...facets('s', 1, 11.8, 18.6, 1.2, 0.5, 1.5), ...facets('t', 1, 24.4, 31.2, 1.2, 0.5, 1.5) },
  storeys: { 0: [[21.87, 'blind']], 1: [[35.28, 'blind']], 3: [[1.37, 'blind']], 4: [[7.32, 'blind']], 5: [[1.37, 'blind']], 6: [[3.79, 'blind']] },
  plain: [
    ['P', 0, null, -0.8, 6.7, 0, GREY], ['N', 0, null, -0.8, 6.7, 0, GREY, 0.4], ...['b3', 'b4', 'b5', 'b6'].map((f) => [f, 0, null, -0.8, 6.7, 0, WALL]),
    ...faces('s', 5.15, 6.5, RED), ...faces('t', 5.15, 6.5, RED),
  ],
  floors: ['s', 't'].flatMap((id, k) => { const p = trapeze(...(k ? [24.4, 31.2] : [11.8, 18.6]), 1.2, 0.5, 1.5); return [['P', p, 5.15, false, 0x3b332d], ['P', p, 6.5, true, DARKRED]]; }),
  panes: [
    ['P', 2.7, 31.4, 6.75, 8.25, 0.04, BIG, OFFICE, 14],
    ...ROWS.flatMap((y, k) => [['P', 0.8, 1.7, y + 0.75, y + 2.15, 0.04, WINDOW, 0, 1, k + 2], ['P', 32.9, 34.1, y + 0.75, y + 2.15, 0.04, WINDOW, 0, 1, k + 2], ...[2, 6, 10, 14, 18].map((u) => ['N', u, u + 1.3, y + 0.75, y + 2.15, 0.04, WINDOW, 0, 1, k + 2])]),
    ['N', 1.2, 4.2, 0.1, 3.2, 0.05, BIG, OFFICE], ['N', 5.4, 8.4, 0.1, 3.2, 0.05, BIG, OFFICE],
  ],
  boxes: [
    ['P', 0, 11.75, 3.75, 5.3, 0, 0.8, RED], ['P', 11.75, 35.28, 4.35, 6.3, 0, 0.5, RED], ['N', -0.5, 2.4, 4.36, 6.29, 0, 0.5, RED],
    ['P', 11.45, 11.85, -0.8, 4.35, 0, 0.3, 0xa8301f], ['P', 17.95, 18.25, -0.8, 4.35, 0, 0.3, 0xa8301f],
    ['P', 0, 35.28, -0.8, 0.12, 0, 0.1, 0x7a3a2c], ['P', 2.6, 31.5, 19.75, 19.95, 0, 0.35, 0x6f6a62],
    ['P', 0, 35.28, 19.98, 20.2, 0, 0.6, 0xb9b3a5], ['N', 0, 21.87, 19.97, 20.19, 0, 0.6, 0xb9b3a5],
  ],
  cloths: [['P', 11.9, 17.9, 4.9, 1.8, 0.9, 0x39423c]],
  rails: [['P', 0, 28, -0.1, 0.95, 3.9, 'bars', 0x2f3431]],
  // planes, small ones, since the mulberries of the game stand bare where the photographs show leaves
  street: [['clear', 'P', 20.2, 5.8, 1.5, 'tree'], ['clear', 'P', 29.7, 5.6, 1.5, 'tree'], ['plane', 'P', 6.8, 3.4, 0.5], ['plane', 'P', 16.2, 3.4, 0.45]],
  boards: [
    ['P', 2.6, 31.5, 8.3, 19.8, 0.3, 'hoarding'], ['P', 0.7, 3.5, 0.3, 2.7, 0.06, 'glass', 0.15], ['P', 4.2, 7.1, 0.12, 2.75, 0.06, 'entry', 0.2], ['P', 8, 10.8, 0.3, 2.7, 0.06, 'hall', 0.15],
    ['P', 11.85, 14.9, 0.12, 4.35, 0.07, 'shop', 0.2], ['P', 14.9, 17.95, 0.12, 4.35, 0.07, 'shop', 0.2],
    ['P', 18.3, 21.6, 0.12, 4.35, 0.07, 'vault', 0.12], ['P', 21.8, 25.1, 0.12, 4.35, 0.07, 'vault', 0.12], ['P', 25.5, 28.9, 0.12, 4.35, 0.07, 'vaultdoor', 0.12], ['P', 29.6, 33, 0.12, 4.35, 0.07, 'vault', 0.12],
    ['P', 3, 9.2, 3.95, 5.1, 0.84, 'sign', 0.25], ['P', 18.8, 24.2, 4.7, 5.8, 0.54, 'sign', 0.25], ['P', 30.6, 35.1, 4.4, 5.1, 0.54, 'small', 0.2],
  ],
  pictures: { hoarding: [462, 184, hoarding], glass: [196, 168, windowsign], entry: [203, 184, entry], hall: [196, 168, hall], shop: [214, 296, vault('shop')], vault: [264, 338, vault('college')], vaultdoor: [264, 326, vault('door')], sign: [460, 90, sign], small: [420, 66, small] },
  glows: [['P', 5.6, 1.2, 3, 2.4, 1.8, 1.2], ['P', 14.9, 1.2, 3.2, 2.8, 1.9, 1.2]],
};

const ARCH = [[1.4, 'east1'], [4.9, 'east2'], [9.05, 'rent']], SOUTH = [[1.8, 'gate'], [5.9, 'siek'], [9.9, 'siek'], [13.8, 'sbel'], [17.7, 'siek']];
const BALC = [...ARCH.map(([u], k) => ['e' + k, 3, u + 0.2]), ...SOUTH.slice(1).map(([u], k) => ['f' + k, 4, u + 0.2])];
const front = (f) => (f === 3 ? 'E' : 'S');
const yellow = {
  name: 'patision-h5 yellow', at: AT, seed: 19154, levels: 4, gf: 5.7, fh: 4.1, back: 0, first: 9, sun: true, paint: YELLOW, slab: [0.2, WHITE], worn: 0.15,
  ring: [[-9, -0.1, 2], [-5.3, 0.7, 2], [-5, -0.6, 0], [12.7, 2.9, 1], [9, 21.4, 1], [-12.2, 16.9, 2]],
  frames: { c0: { wall: 0 }, c1: { wall: 1 }, E: { wall: 3 }, S: { wall: 4 }, W: { wall: 5 }, ...Object.assign({}, ...BALC.map(([id, wall, u]) => facets(id, wall, u, u + 3, 0.8, 0, 1.1))) },
  storeys: { 0: [[3.81, 'blind']], 1: [[1.34, 'blind']], 3: [[18.86, 'blind']], 4: [[21.71, 'blind']], 5: [[17.24, 'blind']] },
  plain: [['E', 0, 13.5, -0.8, 5.7, 0, YELLOW], ['E', 13.5, null, -0.8, 5.7, 0, WHITE, 0.3], ['S', 0, null, -0.8, 5.7, 0, 0xd8cba4, 0.3], ['W', 0, null, -0.8, 5.7, 0, 0xcfc5a8, 0.4], ['c0', 0, null, -0.8, 5.7, 0, 0xcfc5a8], ['c1', 0, null, -0.8, 5.7, 0, 0xcfc5a8],
    ...BALC.flatMap(([id]) => faces(id, 9.75, 9.95, WHITE))],
  floors: [...BALC.flatMap(([, f, u]) => { const p = trapeze(u, u + 3, 0.8, 0, 1.1); return [[front(f), p, 9.75, false, WHITE], [front(f), p, 9.95, true, 0xb9b3a5]]; })],
  panes: [
    ...ARCH.flatMap(([u]) => [['E', u + 0.6, u + 2.8, 7.7, 9.4, 0.04, BIG, OFFICE, 2, 1], ['E', u + 0.7, u + 2.7, 9.95, 12.7, 0.04, BIG, OFFICE, 2, 2], ['E', u + 0.7, u + 2.7, 14.1, 16.8, 0.04, BIG, OFFICE, 2, 3]]),
    ...SOUTH.flatMap(([u]) => [['S', u + 0.6, u + 2.8, 7.1, 9.2, 0.04, BIG, OFFICE, 2, 1], ['S', u + 0.7, u + 2.7, 9.95, 12.7, 0.04, BIG, OFFICE, 2, 2], ['S', u + 0.7, u + 2.7, 14.1, 16.8, 0.04, BIG, OFFICE, 2, 3]]),
    ...[6.3, 10.3, 14.4].flatMap((y, k) => [['E', 14.7, 15.7, y, y + 2.6, 0.64, BIG, OFFICE, 1, k + 1], ['E', 16.5, 17.5, y, y + 2.6, 0.64, BIG, OFFICE, 1, k + 1], ...[2, 6.5, 11, 15].map((u) => ['W', u, u + 1.2, y + 0.4, y + 2.2, 0.04, WINDOW, 0, 1, k + 1])]),
  ],
  boxes: [
    ...[[0, 1.2], [4.5, 4.95], [8.3, 8.95], [12.6, 13.5]].map(([a, z]) => ['E', a, z, 5.95, 17.9, 0, 0.32, WHITE]), ...[[0, 1.6], [5.25, 5.85], [9.3, 9.9], [13.25, 13.8], [17.15, 17.7], [21, 21.7]].map(([a, z]) => ['S', a, z, 5.95, 17.9, 0, 0.32, WHITE]),
    ['E', 0, 13.5, 13.3, 14, 0, 0.3, WHITE], ['S', 0, 21.71, 13.31, 13.99, 0, 0.3, WHITE],
    ['E', 14.2, 18.1, 5.4, 18.5, 0, 0.6, 0xd6d1c6], ['E', 13.5, 14.2, 5.95, 17.9, 0, 0.1, WHITE], ['E', 18.1, 18.86, 5.95, 17.9, 0, 0.1, WHITE],
    ['E', 0, 18.86, 17.9, 17.98, 0, 1.05, 0x3f6f69], ['S', 0, 22.75, 17.91, 17.99, 0, 1.05, 0x3f6f69], ['E', 0, 18.86, 17.98, 18.2, 0, 1.1, WHITE], ['S', 0, 22.8, 17.99, 18.21, 0, 1.1, WHITE],
    ['E', -1.4, 13.5, 5.65, 5.95, 0, 1.4, WHITE], ['S', 3.8, 21.7, 5.66, 5.94, 0, 1.4, 0x9fae9f],
    ...[1.1, 4.7, 8.6, 12.9].map((u) => ['E', u - 0.15, u + 0.15, 5.1, 5.65, 0, 1, WHITE]), ...[5.6, 9.6, 13.5, 17.4, 21.3].map((u) => ['S', u - 0.15, u + 0.15, 5.1, 5.66, 0, 1, WHITE]),
  ],
  rails: [
    ['E', -1.35, 13.45, 5.95, 0.95, 1.33, 'ornate', IRON], ['S', 3.85, 21.7, 5.95, 0.95, 1.33, 'ornate', IRON],
    ...BALC.flatMap(([id]) => [[id + 'l', 0, 1.36, 9.95, 0.9, -0.05, 'ornate', 0x6d6c68], [id + 'm', 0, 1.4, 9.95, 0.9, -0.05, 'ornate', 0x6d6c68], [id + 'r', 0, 1.36, 9.95, 0.9, -0.05, 'ornate', 0x6d6c68]]),
    ['E', 4.2, 18.8, -0.1, 0.95, 3.9, 'bars', 0x2f3431],
  ],
  street: [['clear', 'S', 14.9, 1.3, 1.5, 'tree'], ['plane', 'E', 4.9, 2.9, 0.45], ['plane', 'E', 15.4, 2.9, 0.5], ...[3, 6, 9, 12, 15, 18].map((u) => ['bollard', 'S', u, 1.9]), ['bollard', 'E', 0.6, 3.3]],
  boards: [
    ...ARCH.map(([u, name]) => ['E', u - 0.3, u + 3.1, 0, 5.2, 0.05, name, name === 'rent' ? 0 : 0.15]), ...SOUTH.map(([u, name]) => ['S', u, u + 3.4, 0, 5.2, 0.05, name, name === 'gate' ? 0 : 0.12]),
    ['E', 14.3, 18, 0, 5, 0.3, 'portal'], ['E', 0.2, 13.2, 5.9, 7.55, 1.42, 'banner', 0.2], ['S', 15.6, 21.6, 5.95, 7.55, 1.42, 'banner2', 0.2], ['E', 1, 5.6, 8, 9.6, 0.4, 'blue', 0.2],
  ],
  pictures: { east1: [272, 416, bay('believe', '#e2cd92')], east2: [272, 416, bay('door', '#e2cd92')], rent: [272, 416, bay('rent', '#e2cd92')], gate: [204, 312, bay('gate', '#d8cba4')], siek: [238, 364, bay('siek', '#d8cba4')], sbel: [238, 364, bay('sbel', '#d8cba4')], portal: [259, 350, portal], banner: [585, 74, banner],
    banner2: [300, 80, (g, w, h) => { ground(g, w, h, '#b8302c'), college(g, w * 0.45, h * 0.5, h * 0.7, '#f2e9e6', '#f6f1ee'); }], blue: [240, 84, blue] },
  glows: [['E', 6.3, 1.2, 3, 2.6, 1.9, 1.1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_21': { 19156: long }, '16_22': { 19154: yellow } };
