// Ιουλιανού with Αλκαμένους. Measured on Mapillary 581219356675467, 3369379536618113, 161491089649259, 142535854976472, 399803271676470, 1141131653329869, 674062447141701, 675099133704107, 3207716546114321 (April 2022)
// and 533903111505442, 727064331943390, 3214756438851988 (February 2022). See src/world/portrait.js for what the numbers are.
// The map draws three of the houses as far as the edge of their balconies or roof; the shop walls stand 0.5 to 1.6 m further in, as two photos from different places show.
import { BIG, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [-920, -1837];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const slats = (g, w, h, col, dark, step = 7) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += step) g.fillRect(0, y, w, 2); };
/** Letters nobody can read: thick loops with an outline. */
const tag = (g, x, y, w, h, n, fill, line, seed) => {
  const r = dice(seed), b = w / n; (g.lineJoin = g.lineCap = 'round');
  for (const [col, fat] of [[line, 0.44], [fill, 0.22]]) {
    const q = dice(seed); (g.strokeStyle = col), (g.lineWidth = b * fat);
    for (let k = 0; k < n; k++) {
      const X = x + b * (k + 0.2), a = q(), c = q(), X2 = X + b * (0.45 + 0.2 * a), T = y + h * (0.1 + 0.12 * c), M = y + h * (0.45 + 0.15 * a), F = y + h * (0.92 - 0.1 * c); g.beginPath();
      if ((k + seed) % 4 === 0) g.moveTo(X2, T), g.quadraticCurveTo(X - b * 0.3, T, X, M), g.quadraticCurveTo(X + b * 0.9, M, X2, F), g.quadraticCurveTo(X, F + h * 0.04, X, F - h * 0.12);
      else if ((k + seed) % 4 === 1) g.moveTo(X, F), g.lineTo(X + b * 0.3, T), g.lineTo(X2 + b * 0.05, F), g.moveTo(X, M), g.lineTo(X2, M - h * 0.06);
      else if ((k + seed) % 4 === 2) g.ellipse(X + b * 0.28, (T + F) / 2, b * 0.26, (F - T) / 2, 0.15 * a, 0, 7);
      else g.moveTo(X, T), g.lineTo(X + b * 0.05, F), g.moveTo(X2, T), g.lineTo(X, M), g.lineTo(X2 + b * 0.06, F);
      g.stroke();
    }
  }
  (g.lineWidth = 2), (g.strokeStyle = line); for (let k = 0; k < n * 2; k++) { const X = x + w * r(), Y = y + h * r(); g.beginPath(), g.moveTo(X, Y), g.lineTo(X + b * 0.3, Y - h * 0.2), g.stroke(); }
};
const scribble = (g, x, y, w, h, col, seed) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = Math.max(2, h * 0.07)), g.beginPath(), g.moveTo(x, y + h * 0.6); for (let k = 1; k <= 9; k++) g.quadraticCurveTo(x + (w * (k - 0.6)) / 9, y + h * r(), x + (w * k) / 9, y + h * (0.2 + 0.7 * r())); g.stroke(); };
const strokes = (g, x, y, w, h, n, col) => { (g.fillStyle = col); for (let k = 0; k < n; k++) g.fillRect(x + (w * k) / n, y, (w / n) * 0.28, h), g.fillRect(x + (w * k) / n, y + (k % 3) * h * 0.4, (w / n) * 0.68, h * 0.2); };

function money(g, w, h) {
  ground(g, w, h, '#eceae6'); (g.fillStyle = '#d3222f'); g.fillRect(0, 0, w * 0.1, h), g.beginPath(), g.moveTo(w, 0), g.lineTo(w * 0.86, 0), g.quadraticCurveTo(w * 0.93, h * 0.5, w * 0.86, h), g.lineTo(w, h), g.fill();
  g.beginPath(), g.arc(w * 0.23, h * 0.46, h * 0.15, 0, 7), g.fill(), (g.strokeStyle = '#fff'), (g.lineWidth = h * 0.035), g.beginPath(), g.arc(w * 0.23, h * 0.46, h * 0.07, 0.4, 4.6), g.stroke(), g.beginPath(), g.moveTo(w * 0.23, h * 0.46), g.lineTo(w * 0.262, h * 0.37), g.stroke();
  says(g, 'MoneyGram', w * 0.57, h * 0.45, w * 0.5, 'plain', h * 0.21, '#2b2b2d'), says(g, 'money transfer', w * 0.57, h * 0.66, w * 0.36, 'plain', h * 0.1, '#6a6a6c', 400);
}
function mian(g, w, h) {
  ground(g, w, h, '#1d2750'); const r = dice(9); for (let k = 0; k < 46; k++) (g.fillStyle = ['#e8d34a', '#d8465a', '#6fb7dd', '#e9e9ee'][k % 4]), g.fillRect(w * r(), h * r(), 4, 4);
  (g.fillStyle = '#1d2750'), g.fillRect(w * 0.05, h * 0.26, w * 0.9, h * 0.4), (g.fillStyle = '#d23a32'), g.beginPath(), g.arc(w * 0.5, h * 0.14, h * 0.08, 0, 7), g.fill();
  says(g, 'MIAN JI MOBILE CENTER', w / 2, h * 0.36, w * 0.88, 'plain', h * 0.15, '#f1f1f4'), says(g, '& SERVICE CENTER', w / 2, h * 0.55, w * 0.7, 'plain', h * 0.14, '#f1f1f4');
  (g.fillStyle = '#c1272d'), g.fillRect(0, h * 0.86, w, h * 0.14);
}
function phones(g, w, h) { // what hangs behind the glass: cases and cables on hooks, each a little different
  ground(g, w, h, '#17191d'); const r = dice(31);
  for (let y = 0; y < 9; y++) for (let x = 0; x < 30; x++) { if (r() < 0.16) continue; (g.fillStyle = ['#8d9096', '#3f5270', '#74404a', '#8a7c52', '#4a6257', '#a9aaa8', '#2c3038'][Math.floor(r() * 7)]), g.fillRect(w * (0.02 + x * 0.033), h * (0.05 + y * 0.1 + 0.012 * r()), w * 0.019, h * (0.05 + 0.03 * r())); }
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, 'rgba(180,195,205,.22)'), f.addColorStop(0.5, 'rgba(20,24,30,.25)'), f.addColorStop(1, 'rgba(120,135,145,.12)'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
}
const moneyglass = (g, w, h) => {
  phones(g, w, h); (g.fillStyle = 'rgba(40,46,52,.62)'), g.fillRect(0, 0, w, h * 0.74), g.save(), g.translate(w * 0.36, h * 0.2), money(g, w * 0.44, h * 0.3), g.restore();
  (g.fillStyle = '#1d3566'), g.fillRect(w * 0.03, h * 0.72, w * 0.94, h * 0.24); for (let k = 0; k < 11; k++) (g.fillStyle = ['#b9bfc6', '#5d86a8', '#23262c', '#a04a58'][(k * 3) % 4]), g.fillRect(w * (0.06 + k * 0.083), h * 0.77, w * 0.042, h * 0.15);
  (g.fillStyle = '#55575a'); for (const x of [0, 0.5, 0.985]) g.fillRect(w * x, 0, 5, h);
};
const redglass = (g, w, h) => { phones(g, w, h); (g.strokeStyle = '#c91f2e'), (g.lineWidth = w * 0.05), g.strokeRect(w * 0.025, h * 0.02, w * 0.95, h), g.fillStyle = '#c91f2e', g.fillRect(w * 0.6, 0, w * 0.05, h), g.fillRect(w * 0.6, h * 0.8, w * 0.4, h * 0.2); };
const redmob = (g, w, h) => { ground(g, w, h, '#b31d26'); says(g, 'MOBILE', w / 2, h * 0.24, w * 0.8, 'plain', h * 0.24, '#f0c43c'); strokes(g, w * 0.12, h * 0.48, w * 0.76, h * 0.12, 14, '#f3dfd9'), strokes(g, w * 0.2, h * 0.72, w * 0.6, h * 0.1, 12, '#f0c43c'); };
const strip = (g, w, h) => { ground(g, w, h, '#e6bd22'); [...'MOBILE SERVICE'].forEach((c, k) => says(g, c, w / 2, h * (0.05 + k * 0.069), w * 0.8, 'plain', h * 0.06, '#b01c22')); };
const electric = (g, w, h) => { ground(g, w, h, '#d5d2c6'), says(g, 'ΗΛΕΚΤΡΙΚΕΣ ΕΓΚΑΤΑΣΤΑΣΕΙΣ', w / 2, h * 0.3, w * 0.94, 'plain', h * 0.3, '#2f5a4d'), says(g, 'ΘΥΡΟΤΗΛΕΦΩΝΑ', w / 2, h * 0.68, w * 0.8, 'plain', h * 0.32, '#b03636'); };
const purple = (g, w, h) => { slats(g, w, h, '#6d5a7e', '#4e4060'); (g.globalAlpha = 0.85), tag(g, 0, h * 0.12, w * 0.95, h * 0.72, 3, '#cf8450', '#7b4a93', 5), (g.globalAlpha = 1), scribble(g, w * 0.4, h * 0.75, w * 0.5, h * 0.16, '#241d2c', 8); };
const lattice = (back) => (g, w, h) => { ground(g, w, h, back), (g.strokeStyle = '#a69f8d'), (g.lineWidth = 2), g.beginPath(); for (let x = -h; x < w; x += 13) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(), (g.fillStyle = '#77715f'), g.fillRect(w / 2 - 2, 0, 4, h), g.fillRect(0, h - 6, w, 6); };
const oldshop = (g, w, h) => { ground(g, w, h, '#4a4a40'), (g.fillStyle = '#8d9684'), g.fillRect(w * 0.03, h * 0.3, w * 0.42, h * 0.66), (g.fillStyle = '#a9ab99'), g.fillRect(w * 0.5, h * 0.3, w * 0.47, h * 0.66), (g.fillStyle = '#5c5a4c'); for (let x = 0; x < w; x += 9) g.fillRect(x, 0, 3, h * 0.25); };

function dreams(g, w, h) {
  ground(g, w, h, '#d98a4e'); const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#cf7a48'), f.addColorStop(0.5, '#e0a467'), f.addColorStop(1, '#d57c44'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  const r = dice(12); for (let k = 0; k < 44; k++) { const x = r(); if (x > 0.34 && x < 0.52) continue; (g.fillStyle = ['#efd3a6', '#b85c38', '#e8b47c', '#f3e4cb'][k % 4]), g.beginPath(), g.ellipse(w * x * 0.8, h * (0.28 + 0.36 * r()), 15, 8, r() * 3, 0, 7), g.fill(); }
  const cloud = (x, s) => { (g.fillStyle = '#f7ead9'); for (const [a, b, c] of [[-1, 0, 0.7], [0, -0.4, 0.9], [1, 0, 0.7], [0, 0.2, 0.7]]) g.beginPath(), g.arc(x + a * s, h * 0.33 + b * s, c * s, 0, 7), g.fill(); }; cloud(w * 0.42, h * 0.13), cloud(w * 0.9, h * 0.17);
  says(g, 'Ονείρων', w * 0.9, h * 0.65, w * 0.16, 'comic', h * 0.22, '#fbf0df'), says(g, 'Γεύσεις', w * 0.91, h * 0.85, w * 0.14, 'comic', h * 0.17, '#fbf0df'), (g.fillStyle = '#c4552f'), g.fillRect(0, h * 0.76, w * 0.78, h * 0.09);
}
const bigtag = (g, w, h) => { slats(g, w, h, '#6b6968', '#4a4848'); tag(g, w * 0.03, h * 0.2, w * 0.92, h * 0.66, 6, '#8f8f3a', '#1c1a1b', 21); scribble(g, w * 0.12, h * 0.42, w * 0.7, h * 0.4, '#c58c88', 4), scribble(g, w * 0.72, h * 0.06, w * 0.22, h * 0.16, '#2f4c78', 6); };
const yellowtag = (g, w, h) => { slats(g, w, h, '#cdb72c', '#a2901f'); for (let k = 0; k < 4; k++) tag(g, w * 0.05, h * (0.06 + 0.22 * k), w * 0.9, h * 0.19, 4, '#d9c534', '#3b371b', 40 + k); };
const orangetag = (g, w, h) => { ground(g, w, h, '#2d2950'); tag(g, w * 0.06, h * 0.12, w * 0.85, h * 0.74, 3, '#e2742c', '#5d1d16', 14); };
const greytag = (g, w, h) => { slats(g, w, h, '#a5a19c', '#827e79'); tag(g, w * 0.04, h * 0.14, w * 0.92, h * 0.78, 4, '#9a9594', '#2b2828', 33); };
const tealtag = (g, w, h) => { ground(g, w, h, '#c9c3ba'); tag(g, w * 0.02, h * 0.1, w * 0.36, h * 0.82, 1, '#2c7f92', '#8d2f5d', 6), tag(g, w * 0.34, h * 0.08, w * 0.34, h * 0.84, 1, '#7dbf3a', '#23302c', 5), tag(g, w * 0.62, h * 0.12, w * 0.36, h * 0.8, 1, '#2c7f92', '#8d2f5d', 4); };
const grill = (g, w, h) => { ground(g, w, h, '#d9d3c8'), says(g, 'ΨΗΤΟΠΩΛΕΙΟ', w / 2, h * 0.54, w * 0.9, 'plain', h * 0.72, '#6b6661', 400); };
const pinksign = (g, w, h) => { ground(g, w, h, '#b4606b'), strokes(g, w * 0.07, h * 0.2, w * 0.85, h * 0.2, 14, '#eedcd8'), strokes(g, w * 0.07, h * 0.58, w * 0.7, h * 0.2, 12, '#eedcd8'); };
const eatery = (g, w, h) => { ground(g, w, h, '#dfb52e'); const r = dice(8); (g.fillStyle = '#c4452b'), g.fillRect(0, h * 0.7, w, h * 0.3); for (let k = 0; k < 24; k++) (g.fillStyle = ['#a8542b', '#e9cf86', '#7d8f3a', '#d9763a'][k % 4]), g.beginPath(), g.ellipse(w * (0.42 + 0.54 * r()), h * (0.35 + 0.35 * r()), 17, 8, r(), 0, 7), g.fill(); strokes(g, w * 0.05, h * 0.26, w * 0.34, h * 0.24, 15, '#a3271f'); };
const dishes = (g, w, h) => { ground(g, w, h, '#e7cf8c'); for (let y = 0; y < 8; y++) for (let x = 0; x < 2; x++) (g.fillStyle = '#f1ece0'), g.fillRect(w * (0.07 + 0.47 * x), h * (0.015 + y * 0.123), w * 0.4, h * 0.105), (g.fillStyle = ['#b05a2c', '#8c7a34', '#c98a3c'][(x + y) % 3]), g.beginPath(), g.arc(w * (0.27 + 0.47 * x), h * (0.067 + y * 0.123), w * 0.14, 0, 7), g.fill(); };
const steel = (g, w, h) => { slats(g, w, h, '#a9a7a4', '#8b8987', 8); scribble(g, w * 0.2, h * 0.3, w * 0.55, h * 0.24, '#a5307c', 19); };
const gate = (g, w, h) => { ground(g, w, h, '#4d5452'); (g.fillStyle = '#87908e'); for (let x = 0; x < w; x += 8) g.fillRect(x, h * 0.14, 5, h * 0.86); (g.fillStyle = '#a5a79f'), g.fillRect(0, h * 0.12, w, 5), g.fillRect(w * 0.48, 0, 7, h); };
const blue = (g, w, h) => { ground(g, w, h, '#cbc5b8'); scribble(g, w * 0.1, h * 0.1, w * 0.7, h * 0.18, '#2b5f9e', 23), scribble(g, w * 0.1, h * 0.34, w * 0.8, h * 0.16, '#2f7fae', 25), scribble(g, w * 0.3, h * 0.6, w * 0.6, h * 0.2, '#39548a', 27); };

/** The sign goes round the house: on each side the same painted board, red letters with a shadow. */
function foto(g, w, h) {
  ground(g, w, h, '#dcd9d2'); (g.fillStyle = '#efede8'), g.fillRect(0, h * 0.68, w, h * 0.3); ['SERVICE', 'ΑΝΑΛΩΣΙΜΑ', 'ΑΝΤΑΛΛΑΚΤΙΚΑ'].forEach((t, k) => says(g, t, w * (0.18 - 0.012 * k), h * (0.17 + 0.18 * k), w * 0.14, 'plain', h * 0.15, '#55524f'));
  for (const [d, col] of [[4, '#7e1420'], [0, '#c3303c']]) says(g, 'FotoCopy', w * 0.44 + d, h * 0.36 + d, w * 0.36, 'slab', h * 0.84, col, 900);
  says(g, 'print • copy • scan • fax', w * 0.86, h * 0.56, w * 0.24, 'plain', h * 0.15, '#55524f', 400);
}
const greyband = (g, w, h) => { ground(g, w, h, '#a3a5a8'), scribble(g, w * 0.05, h * 0.1, w * 0.13, h * 0.8, '#1d1d20', 51), scribble(g, w * 0.16, h * 0.1, w * 0.13, h * 0.8, '#1d1d20', 53); };
const maze = (g, w, h) => { ground(g, w, h, '#3b3934'), (g.strokeStyle = '#a19a8a'), (g.lineWidth = 4); for (let x = 0; x < w; x += 20) for (let y = 0; y < h; y += 20) g.strokeRect(x + 3, y + 3, 14, 14), g.beginPath(), g.moveTo(x + 10, y), g.lineTo(x + 10, y + 12), g.stroke(); };
const marble = (g, w, h) => { ground(g, w, h, '#595a57'); const r = dice(77); for (let k = 0; k < 26; k++) (g.strokeStyle = k % 2 ? 'rgba(190,190,182,.35)' : 'rgba(25,28,28,.4)'), (g.lineWidth = 1 + 3 * r()), g.beginPath(), g.moveTo(w * r(), h * r()), g.lineTo(w * r(), h * r()), g.stroke(); };

const faded = (g, w, h) => { ground(g, w, h, '#b5a98f'), strokes(g, w * 0.2, h * 0.36, w * 0.6, h * 0.28, 19, '#8a7f6b'); };
const nails = (g, w, h) => { ground(g, w, h, '#e0a324'); (g.fillStyle = '#5b2a1c'), g.beginPath(), g.moveTo(0, h), g.quadraticCurveTo(w * 0.3, h * 0.3, w, 0), g.lineTo(w, h * 0.2), g.quadraticCurveTo(w * 0.4, h * 0.5, w * 0.1, h), g.fill(), says(g, 'SOLARIUM NAILS', w / 2, h * 0.56, w * 0.9, 'plain', h * 0.34, '#7a2c78'); };
const wall = (g, w, h) => { ground(g, w, h, '#8f7a5d'); (g.fillStyle = '#a79a83'), g.fillRect(0, h * 0.5, w, h * 0.5); tag(g, w * 0.36, h * 0.52, w * 0.24, h * 0.42, 3, '#8fa4b4', '#2d4c74', 61), tag(g, w * 0.68, h * 0.52, w * 0.3, h * 0.36, 6, '#c9c5be', '#26242a', 63), scribble(g, w * 0.02, h * 0.55, w * 0.28, h * 0.25, '#33557c', 65), scribble(g, w * 0.3, h * 0.08, w * 0.16, h * 0.32, '#a9b0b0', 67); };

const CREAM = 0xd8c8a0, DARK = 0x4a443f, RED = 0xb02a38, GREEN = 0x2a7a5c;
const mobile = {
  name: 'ioulianou-alkamenous mobile', at: AT, seed: 23392, levels: 5, gf: 4, fh: 3.1, back: 0, first: 1, sun: true, paint: CREAM, slab: [0.2, 0xcfc7b5], flats: { rail: 'bars', iron: 0xa5a59f, cloth: 0x2c6a62, stripes: false },
  ring: [[20.7, 11, 2], [12.5, 10.8, 2], [12.5, 15.3, 0], [4.4, 15.1, 1], [4.6, 4.8, 1], [20.9, 5.5, 0]],
  frames: { W: { wall: 3 }, N: { wall: 4 } },
  storeys: { 3: [[7.4, 'flats', { deep: 1.2 }], [10.3, 'blind']], 4: [[0.4, 'blind'], [9.9, 'flats', { deep: 1.3 }], [11.9, 'blind'], [16.31, 'flats', { deep: 1.3 }]] },
  plain: [['W', 0, null, -0.8, 4, 0, DARK], ['N', 0, null, -0.8, 4, 0, DARK]],
  panes: [['N', 6.9, 8.8, 0, 2.9, 0.05, DOOR], ...[1, 2, 3, 4].flatMap((k) => [['N', 10.3, 11.5, 0.94 + 3.1 * k, 3.98 + 3.1 * k, 0.04, WINDOW, 0, 1, k], ['W', 8.3, 9.8, 0.94 + 3.1 * k, 3.98 + 3.1 * k, 0.04, WINDOW, 0, 1, k]])],
  boxes: [['W', 7.4, 10.3, 3.8, 4, 0, 1.2, 0xcfc7b5], ['N', 9.9, 11.9, 3.8, 4, 0, 1.3, 0xcfc7b5], ['W', 0, 10.3, 16.35, 16.6, 0, 0.7, 0xcfc7b5], ['N', 0, 16.31, 16.36, 16.59, 0, 0.7, 0xcfc7b5],
    ['W', 3.52, 3.72, -0.8, 3.75, 0, 0.12, 0x8d8a84], ['W', 6.4, 6.75, -0.8, 3.75, 0, 0.12, 0x9a948a], ['W', 2.85, 3.65, 2.95, 3.55, 0.12, 0.45, 0xc9c8c2], ['W', 2.9, 3.65, 2, 2.55, 0.12, 0.42, 0xc9c8c2],
    ['N', 9.1, 9.35, -0.8, 3.75, 0, 0.1, RED], ['N', 12.3, 12.7, -0.8, 3.75, 0, 0.1, 0x5e5852], ['N', 3.65, 3.85, -0.8, 3.75, 0, 0.1, 0x8d8a84]],
  rails: [['W', 7.4, 10.25, 4, 0.95, 1.15, 'bars', 0xa5a59f], ['N', 9.9, 11.9, 4, 0.95, 1.25, 'bars', 0xa5a59f]],
  cloths: [['N', 5, 9.7, 6.9, 1.7, 1.5, 0x1f6d5d], ['N', 5, 9.7, 10, 1.7, 0.9, 0x22705f], ['N', 12.1, 16.2, 16.25, 1.6, 0.8, 0x3b7b86], ['W', 0.3, 7.3, 16.2, 1.7, 0.6, 0x3f8274], ['W', 3, 7.3, 10, 1.5, 0.4, 0x2f6f5d], ['W', 6.85, 10.1, 2.95, 0.8, 0.25, 0x77786c]],
  boards: [['W', 0.3, 3.5, 2.35, 3.65, 0.1, 'money', 0.35], ['W', 0.35, 3.45, 0.2, 2.3, 0.07, 'glass', 0.3], ['W', 3.75, 6.35, 2.4, 3.6, 0.1, 'mian', 0.25], ['W', 3.75, 6.35, 0, 2.38, 0.07, 'purple'], ['W', 6.8, 10.2, 0, 2.7, 0.06, 'old'],
    ['N', 12.75, 16, 2.35, 3.65, 0.12, 'money', 0.35], ['N', 12.75, 15.95, 0.2, 2.3, 0.07, 'glass', 0.35], ['N', 9.4, 12.25, 2.35, 3.65, 0.12, 'mian', 0.25], ['N', 9.4, 12.25, 0, 2.3, 0.07, 'redglass', 0.35],
    ['N', 4.1, 6.3, 2.4, 3.6, 0.12, 'redmob', 0.25], ['N', 4.2, 6.2, 0, 2.38, 0.07, 'redglass', 0.3], ['N', 3.88, 4.16, 0.1, 2.38, 0.14, 'strip', 0.2], ['N', 6.24, 6.52, 0.1, 2.38, 0.14, 'strip', 0.2], ['N', 1.5, 3.6, 2.15, 2.85, 0.1, 'electric'], ['N', 1.6, 3.5, 0, 2.1, 0.06, 'lattice']],
  pictures: { money: [320, 128, money], glass: [300, 200, moneyglass], mian: [270, 124, mian], purple: [240, 210, purple], old: [240, 190, oldshop], redglass: [230, 190, redglass], redmob: [200, 110, redmob], strip: [30, 240, strip], electric: [220, 72, electric], lattice: [190, 210, lattice('#6e6a5e')] },
  glows: [['N', 14.3, 1.2, 3, 2.6, 1.9, 1], ['N', 10.8, 1.2, 2.6, 2.4, 1.9, 1], ['W', 1.9, 1.2, 2.6, 2.4, 1.9, 1]],
  street: [['mulberry', 'N', 3.5, 2.6, 0.55], ['mulberry', 'N', 9.3, 2.6, 0.6], ['mulberry', 'N', 14.4, 2.6, 0.6], ...[1.4, 5.4, 7.4, 11.3, 13].map((u) => ['bollard', 'N', u, 2.7]), ...[1.6, 4, 6.4, 8.8].map((u) => ['bollard', 'W', u, 1.9])],
};

const SOOT = 0x77716a, YELLOW = 0xd8b96a;
const grillhouse = {
  name: 'ioulianou-alkamenous grill', at: AT, seed: 26504, levels: 2, gf: 3, fh: 2.1, back: 0, first: 1, sun: false, paint: SOOT, slab: [0.12, 0x9d978c], worn: 0.5,
  ring: [[-10, 19.7, 2], [-14.25, 6.86, 1], [-5.9, 4.1, 1], [-6, 18.35, 0]],
  frames: { I: { wall: 1 }, E: { wall: 2 } },
  storeys: { 0: [[13.53, 'blind']], 1: [[8.79, 'blind']], 2: [[14.25, 'blind']] },
  plain: [['I', 0, null, -0.8, 3, 0, SOOT, 0.6], ['E', 0, null, -0.8, 3, 0, SOOT, 0.5]],
  panes: [['I', 2.1, 4.5, 3.05, 4.7, 0.05, BIG, 0], ['I', 5.05, 7.6, 3.05, 4.7, 0.05, BIG, 0, 3], ['E', 0.2, 4.5, 3.05, 4.7, 0.05, BIG, 0, 3], ['E', 5, 7.7, 3.4, 4.7, 0.05, BIG, 0, 2], ['E', 8.3, 13.3, 3.65, 4.7, 0.05, BIG, 0, 3], ['E', 5.6, 6.8, 0, 2.3, 0.08, DOOR], ['I', 7.75, 8.5, 0, 2.6, 0.05, DOOR]],
  boxes: [
    ['I', -0.9, 9, 4.85, 5.2, -0.5, 0.95, 0xa8a297], ['E', 0, 14.25, 4.86, 5.19, -0.5, 0.95, 0xa8a297],
    ['I', 1.62, 2.02, -0.8, 4.85, 0, 0.12, 0x8a837a], ['I', 4.6, 5, -0.8, 4.85, 0, 0.12, 0x8a837a], ['I', 8.45, 8.78, -0.8, 4.85, 0, 0.12, 0xb8ae9d], ['I', 0, 0.35, -0.8, 4.85, 0, 0.1, 0x8a837a], ['E', 13.4, 14.24, -0.8, 4.85, 0, 0.1, 0x8a837a], ['E', 7.85, 8.15, -0.8, 4.85, 0, 0.12, 0x9a9389], ['E', 4.6, 4.9, -0.8, 4.85, 0, 0.12, 0x9a9389],
    ['E', 8.2, 13.4, 2.25, 2.5, 0, 0.2, 0xa7a49c], ['I', 0.1, 1.6, 2.15, 2.45, 0, 0.35, 0xc0bfba], ['I', 5.1, 7.6, 2.55, 2.9, 0, 0.08, 0xc3bcb0], ['I', 5.4, 7.2, 1.75, 2.45, 0, 0.04, 0x393430],
    ['I', 8.8, 13.38, -0.8, 4.1, -8, 0.02, YELLOW], ['I', 9.5, 13.38, 2.7, 2.95, 0.02, 0.3, 0xb9b4aa], ['I', 3, 4.6, 5.2, 6.1, -4.5, -3.2, 0x8f8b84],
  ],
  boards: [
    ['I', 0.38, 1.6, 0, 2.12, 0.06, 'yellow'], ['I', 0.38, 1.6, 3.05, 4.75, 0.06, 'orange'], ['I', 0.1, 1.75, 2.48, 2.95, 0.2, 'pink'], ['I', 2.05, 4.58, 2.4, 2.95, 0.2, 'grill'], ['I', 2.05, 4.58, 0, 2.38, 0.06, 'grey'], ['I', 5.02, 7.65, 0, 1.72, 0.06, 'teal'],
    ['E', 8.2, 13.38, 2.52, 3.58, 0.2, 'dreams', 0.05], ['E', 8.35, 13.3, 0, 2.24, 0.06, 'big'], ['E', 0.1, 4.55, 0, 2.95, 0.06, 'gate'], ['E', 6.85, 7.83, 0, 2.6, 0.05, 'blue'], ['E', 4.92, 5.55, 0, 2.6, 0.05, 'blue'],
    ['I', 9.3, 13.3, 2.96, 3.85, 0.32, 'eatery', 0.05], ['I', 10.1, 12.7, 0, 2.68, 0.07, 'steel'], ['I', 9.4, 10, 0.3, 2.6, 0.08, 'dishes'], ['I', 12.76, 13.34, 0.3, 2.6, 0.08, 'dishes'],
  ],
  pictures: { yellow: [120, 210, yellowtag], orange: [120, 166, orangetag], pink: [160, 46, pinksign], grill: [270, 58, grill], grey: [250, 236, greytag], teal: [270, 178, tealtag], dreams: [560, 114, dreams], big: [500, 226, bigtag], gate: [260, 170, gate], blue: [90, 230, blue], eatery: [360, 80, eatery], steel: [220, 226, steel], dishes: [60, 230, dishes] },
  street: [['mulberry', 'I', 2.2, 2.4, 0.55], ['mulberry', 'I', 6.2, 2.4, 0.55], ['mulberry', 'I', 11.1, 2.3, 1], ['mulberry', 'E', 4.2, 1.7, 0.85], ...[0.8, 3.9, 7.8].map((u) => ['bollard', 'I', u, 2.5]), ...[6.4, 8.5, 10.6, 12.7].map((u) => ['bollard', 'E', u, 1.8])],
};

const SAND = 0xdcc9a2, IRON = 0xb3aea5, OLD = 0xd9b765, WHITE = 0xe2dccd, COLUMN = 0xb5474d;
const bay = (f, a, z) => [f, a, z, 0.15, 1.95, 0.16, 'bars', 0xe6e2da];
const fotocopy = {
  name: 'ioulianou-alkamenous fotocopy', at: AT, seed: 17846, levels: 5, gf: 4.4, fh: 3.05, back: 0, first: 1, sun: true, paint: SAND, slab: [0.24, 0xd2c8b4], flats: { rail: 'bars', iron: IRON, cloth: GREEN, stripes: false },
  ring: [[15.7, -23.2, 2], [15.6, -20.3, 2], [18.2, -19.6, 0], [17.7, -7.7, 1], [4.7, -8.3, 1], [4.8, -23.2, 0]],
  frames: { S: { wall: 3 }, W: { wall: 4 } },
  storeys: { 3: [[6.5, 'flats', { deep: 1.2 }], [13.01, 'flats', { deep: 1.2 }]], 4: [[0.5, 'blind'], [7.6, 'flats', { deep: 1.2 }], [14.9, 'flats', { deep: 1.2 }]] },
  plain: [['S', 0, null, -0.8, 4.4, 0, 0xcfc0a0], ['W', 0, null, -0.8, 4.4, 0, 0xb9b2a4]],
  panes: [['S', 0.7, 3.6, 0.1, 2.1, 0.05, BIG, OFFICE, 2], ['S', 4.2, 6.9, 0.1, 2.1, 0.05, BIG, OFFICE, 2], ['S', 7.5, 9.9, 0.1, 2.1, 0.05, BIG, OFFICE, 2], ['S', 11.2, 12.5, 0, 2.3, 0.09, SHOP, SMALL], ['W', 3.7, 6.2, 0.1, 2.1, 0.05, BIG, OFFICE, 2], ['W', 6.7, 9.7, 0.1, 2.1, 0.05, BIG, OFFICE, 2], ['W', 10.2, 14.3, 0.1, 2.1, 0.05, BIG, OFFICE, 3],
    ['W', -3.5, -2.5, 0, 2.8, 0.45, DOOR], ['W', -1.9, -0.8, 0.9, 2.8, 0.44, WINDOW, 0, 1, 0], ['W', -3.5, -2.4, 4.4, 6.4, 0.44, WINDOW, 0, 1, 1], ['W', -1.7, -0.6, 4.4, 6.4, 0.44, WINDOW, 0, 1, 1]],
  boxes: [
    ['S', 12.92, 13.01, -0.8, 4.15, 0, 0.12, WHITE], ['S', 0, 13.01, 16.4, 16.65, 0, 1.25, 0xd2c8b4], ['W', 0.5, 14.9, 16.41, 16.64, 0, 1.25, 0xd2c8b4], ['W', 6.25, 6.6, -0.8, 2.6, 0, 0.12, 0x77726b], ['W', 9.75, 10.1, -0.8, 2.6, 0, 0.12, 0x77726b], ['W', 3.3, 3.6, -0.8, 2.6, 0, 0.12, 0x77726b],
    ['W', 0.2, 3.3, 2.6, 3.8, 0, 0.12, 0xc9c5bb], ['W', 0.3, 3.2, -0.1, 2.5, 0, 0.05, 0x9b9a95], ['W', 0.8, 2.2, 1.9, 2.4, 0.05, 0.5, 0xcac8c1],
    ['W', -4, -0.01, -0.8, 7.2, -10.5, 0.4, OLD], ['W', -4.05, 0, 7.2, 7.45, -10.5, 0.65, WHITE], ['W', -4, 0, 3.6, 3.85, 0.4, 0.52, WHITE], ...[-3.98, -2.25, -0.35].map((u) => ['W', u, u + 0.33, -0.8, 7.2, 0.4, 0.48, WHITE]),
  ],
  rounds: [['S', 0.35, 0, 0.38, -0.4, 2.6, COLUMN], ['S', 3.9, 0, 0.36, -0.4, 2.6, COLUMN], ['S', 7.2, 0, 0.36, -0.4, 2.6, COLUMN], ['S', 10.2, 0, 0.33, -0.4, 2.6, COLUMN]],
  rails: [bay('S', 0.75, 3.55), bay('S', 4.25, 6.85), bay('S', 7.55, 9.85), bay('W', 3.7, 6.2), bay('W', 6.7, 9.7), bay('W', 10.2, 14.45), ['S', 0, 13, 16.65, 0.9, 1.15, 'bars', 0xd8d4cb], ['W', 0.5, 14.9, 16.65, 0.9, 1.15, 'bars', 0xd8d4cb]],
  cloths: [['S', 0.3, 4.2, 7.3, 1.6, 0.7, GREEN], ['S', 4.4, 8.8, 7.3, 1.9, 1.4, 0x237a5a], ['S', 0.3, 8.4, 13.4, 1.6, 0.6, 0x2a8260], ['S', 8.6, 12.8, 13.4, 1.6, 0.5, 0x2a8260], ['S', 0.3, 7.8, 16.35, 1.6, 0.7, 0x2f7d60], ['W', 0.7, 4.2, 7.3, 1.7, 1, 0x2a7a68], ['W', 4.4, 9.3, 7.3, 1.9, 1.4, 0x22736a], ['W', 9.6, 14.6, 7.3, 1.7, 1.1, GREEN], ['W', 0.7, 9, 13.4, 1.6, 0.6, 0x2a7a5e], ['W', 0.7, 14.6, 16.35, 1.6, 0.6, 0x2a8260]],
  boards: [['S', 0.1, 10.45, 2.65, 3.95, 0.42, 'foto', 0.12], ['S', 0.7, 10.4, 2.12, 2.63, 0.12, 'band'], ['W', 3.4, 14.8, 2.65, 3.95, 0.42, 'foto', 0.12], ['W', 3.6, 14.4, 2.12, 2.63, 0.12, 'band'], ['S', 10.6, 12.9, 0, 2.5, 0.05, 'marble'], ['S', 10.75, 12.8, 2.6, 4.05, 0.06, 'maze']],
  pictures: { foto: [700, 90, foto], band: [420, 24, greyband], marble: [170, 180, marble], maze: [200, 140, maze] },
  street: [['mulberry', 'S', 7.3, 2.1, 0.5], ...[0.8, 2.4, 4.9, 8.9, 11.2].map((u) => ['bollard', 'S', u, 2.2])],
};

const CLAY = 0xc2ab8a, SHADE = 0x9b8b72, TERRA = 0xc65238, SHELL = 0xd9b9a0;
const levels = [0, 1, 2, 3].map((k) => 3.9 + 3.05 * k);
const plants = {
  name: 'ioulianou-alkamenous plants', at: AT, seed: 17833, levels: 6, gf: 3.9, fh: 3.05, back: 1, first: 1, sun: true, paint: CLAY, slab: [0.2, 0xc3b8a2], flats: { rail: 'ornate', iron: 0x4b443b, cloth: SHELL, stripes: false }, worn: 0.25,
  ring: [[-21.9, -19.6, 1], [-15.1, -20.2, 2], [-15.4, -23.6, 2], [-19.6, -31.9, 1], [-7.5, -35, 1], [-5, -33.7, 1], [-4, -31.5, 1], [-4.5, -8.5, 1], [-18.7, -9.2, 0]],
  frames: { Q: { wall: 0 }, R: { wall: 3 }, T: { wall: 4 }, U: { wall: 5 }, E: { wall: 6 }, S: { wall: 7 } },
  storeys: { 6: [[3.7, 'blind'], [14, 'flats', { deep: 1.2 }], [21, 'flats', { deep: 1.2 }], [23.01, 'blind']], 7: [[3.4, 'blind'], [9.5, 'flats', { deep: 1.2 }], [12.6, 'flats', { deep: 1.2 }], [14.22, 'blind']] },
  plain: [...['Q', 'R', 'T', 'U'].map((f) => [f, 0, null, -0.8, 3.9, 0, SHADE]), ['E', 0, null, -0.8, 3.9, 0, 0x8d7d66], ['S', 0, null, -0.8, 3.9, 0, 0xa79a83]],
  panes: [['E', 11.8, 14.1, 0, 3, 0.05, DOOR], ['E', 15.3, 16.7, 1.3, 2.9, 0.08, WINDOW, 0, 1, 0], ['E', 20.3, 21.8, 1.3, 2.9, 0.08, WINDOW, 0, 1, 0], ['S', 1.1, 3.1, 0.1, 2.4, 0.05, SHOP, SMALL], ...levels.flatMap((y, k) => [['E', 21.3, 22.5, y + 0.04, y + 3, 0.04, WINDOW, 0, 1, k + 1]])],
  boxes: [
    ['S', 13.75, 14.22, -0.8, 3.7, 0, 0.12, 0xb9b0a0], ['S', 9.95, 10.25, -0.8, 3.7, 0, 0.12, 0xc4bbab], ['S', 6.95, 7.2, -0.8, 3.7, 0, 0.12, 0xc4bbab], ['S', 4.1, 4.5, -0.8, 3.7, 0, 0.12, 0xc4bbab], ['S', 3.2, 4.05, 2.4, 3.6, 0.02, 0.45, 0xd0cdc4],
    ['E', 0, 0.45, -0.8, 3.7, 0, 0.12, 0xb9b0a0], ['E', 5, 5.3, -0.8, 3.7, 0, 0.12, 0xa39c8d], ['E', 7.95, 8.25, -0.8, 3.7, 0, 0.12, 0xa39c8d], ['E', 11, 11.3, -0.8, 3.7, 0, 0.12, 0xa39c8d],
    ['S', 12.65, 14.22, 3.9, 16.1, 0, 0.1, 0xcbb59b], ['E', 0, 1.9, 3.9, 16.1, 0, 0.1, 0xb7a78f],
  ],
  cloths: [['S', 9.7, 12.4, 6.85, 1.4, 1.9, 0xd2583a], ['S', 3.6, 9.4, 9.9, 1.6, 0.9, SHELL], ['S', 9.7, 12.4, 9.9, 1.5, 1, 0xd8bfa9], ['S', 9.7, 12.4, 12.95, 1.5, 0.6, 0xd6cfc4], ['S', 3.6, 9.4, 12.95, 1.5, 0.3, 0xc98264], ['S', 3.6, 9.4, 16, 1.6, 0.6, 0xe09a6c], ['S', 9.7, 12.4, 16, 1.5, 0.5, 0xd9d0c2],
    ['E', 3.9, 9, 6.85, 1.6, 1.2, TERRA], ['E', 9.1, 13.9, 6.85, 1.6, 1.2, 0xbd4a34], ['E', 14.2, 20.8, 6.85, 1.4, 0.3, 0xb0402f], ['E', 8.5, 13.9, 9.9, 1.5, 0.6, 0xd5cdbf], ['E', 3.9, 13.9, 12.95, 1.5, 0.4, 0xcfc8b9]],
  boards: [
    ...levels.flatMap((y) => [['E', 2.1, 3.5, y + 0.9, y + 2.5, 0.05, 'shutter'], ['S', 1.7, 3.1, y + 0.9, y + 2.5, 0.05, 'shutter']]),
    ['S', 1, 3.15, 2.6, 3.6, 0.1, 'nails', 0.2], ...[[4.55, 6.9], [7.25, 9.9], [10.3, 13.7]].flatMap(([a, z]) => [['S', a, z, 0, 2.35, 0.06, 'mesh'], ['S', a + 0.1, z - 0.1, 2.42, 2.95, 0.1, 'faded']]),
    ...[[2, 4.95], [5.35, 7.9], [8.3, 10.95]].flatMap(([a, z]) => [['E', a, z, 0, 2.35, 0.06, 'mesh'], ['E', a + 0.1, z - 0.1, 2.42, 2.95, 0.1, 'faded']]), ['E', 14.6, 22.9, 0, 3.3, 0.05, 'wall'], ['E', 18.5, 19.8, 1.7, 2.9, 0.08, 'maze'],
  ],
  pictures: { shutter: [80, 92, (g, w, h) => { slats(g, w, h, '#6b5642', '#4d3d2f', 5); (g.fillStyle = '#b8ab94'), g.fillRect(0, 0, w, 4), g.fillRect(0, h - 5, w, 5), g.fillRect(w / 2 - 2, 0, 4, h); }], nails: [220, 100, nails], mesh: [230, 200, lattice('#665f52')], faded: [220, 46, faded], wall: [560, 222, wall], maze: [120, 110, maze] },
  street: [['mulberry', 'S', 1, 2.5, 0.5], ['mulberry', 'S', 8.6, 2.5, 0.55], ['mulberry', 'S', 12.8, 2.5, 0.6], ...[2.4, 4.6, 6.7, 10.7].map((u) => ['bollard', 'S', u, 2.6])],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '14_19': { 23392: mobile, 26504: grillhouse, 17846: fotocopy, 17833: plants } };
