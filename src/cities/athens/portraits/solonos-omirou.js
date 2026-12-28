// Σόλωνος with Ομήρου. Measured on Mapillary 1342516839579530, 1199649340863439, 1000099394008087, 359570886139341, 2319927128159510, 665742334712763, 4863339087128728 and 1134557420719608 (April 2022),
// 200640578972456, 110606475148253 and 506345007988195 (August 2022), 687603085731257 and 4811008985674429 (November 2021).
// The map draws the south and the east house up to the building line; crossed sight lines put their pillars 5 to 6 m behind it, hence the smaller rings.
import { BIG, CLOTHES, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [196, -510];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const scrawl = (g, x, y, w, h, col, n, s) => { const r = dice(s); (g.strokeStyle = col), (g.lineWidth = 3), g.beginPath(), g.moveTo(x, y + h / 2); for (let k = 1; k <= n; k++) g.quadraticCurveTo(x + (w * (k - r())) / n, y + h * r(), x + (w * k) / n, y + h * r()); g.stroke(); };
const lines = (g, x, y, w, n, step, col, s) => { const r = dice(s); (g.fillStyle = col); for (let k = 0; k < n; k++) g.fillRect(x, y + k * step, w * (0.55 + 0.45 * r()), step * 0.4); };
const roller = (col, dark, spray) => (g, w, h) => { ground(g, w, h, col), (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); if (spray) scrawl(g, w * 0.15, h * 0.35, w * 0.7, h * 0.35, spray, 7, 9); };
const grille = (g, w, h) => { ground(g, w, h, '#17181a'), (g.strokeStyle = '#3b3d3f'), (g.lineWidth = 1.5), g.beginPath(); for (let x = 0; x < w; x += 12) g.moveTo(x, 0), g.lineTo(x, h); for (let y = 0; y < h; y += 24) g.moveTo(0, y), g.lineTo(w, y); g.stroke(); };

/** The optician's panes: dark, spots in the ceiling, and the tall pale boards with spectacles on them. */
const glasses = (boards, name) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#4a4640'), f.addColorStop(0.5, '#2b2826'), f.addColorStop(1, '#3a332c'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#77736c'), g.fillRect(w * 0.04, h * 0.1, w * 0.3, h * 0.84), (g.fillStyle = '#ffe9bd'); for (let k = 0; k < 6; k++) g.fillRect(w * (0.42 + 0.09 * k), h * (0.07 + 0.05 * (k % 2)), 9, 4);
  (g.fillStyle = '#6b563c'), g.fillRect(w * 0.4, h * 0.62, w * 0.55, h * 0.05), g.fillRect(w * 0.4, h * 0.78, w * 0.55, h * 0.05);
  for (const x of boards) {
    const a = h * 0.085, X = w * x, top = h * 0.4, low = h * 0.88; (g.fillStyle = '#e9d6a8'), g.beginPath(), g.arc(X, top, a, Math.PI, 0), g.arc(X, low, a, 0, Math.PI), g.fill(), (g.fillStyle = '#f6eedb'), g.beginPath(), g.arc(X, top, a * 0.75, Math.PI, 0), g.arc(X, low, a * 0.75, 0, Math.PI), g.fill();
    (g.fillStyle = '#2a2420'); for (let y = top; y < low; y += h * 0.055) g.fillRect(X - a * 0.6, y, a * 0.5, 5), g.fillRect(X + a * 0.1, y, a * 0.5, 5), g.fillRect(X - a * 0.6, y, a * 1.2, 1.5);
  }
  if (name) says(g, 'Καρακάσης', w * 0.62, h * 0.24, w * 0.4, 'brush', h * 0.09, '#f3f0ea');
  (g.strokeStyle = '#1b1c1e'), (g.lineWidth = 12), g.strokeRect(0, 0, w, h);
};
const karakasis = (g, w, h) => { ground(g, w, h, '#1c1d20'), says(g, 'Καρακάσης', w * 0.56, h * 0.44, w * 0.72, 'brush', h * 0.5, '#f4f2ee'), lines(g, w * 0.3, h * 0.78, w * 0.52, 1, 12, '#a9a9aa', 3); };
const advert = (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#c9a184'), f.addColorStop(0.55, '#8e604a'), f.addColorStop(1, '#4b3a34'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.strokeStyle = '#e8e6e0'), (g.lineWidth = 7), g.strokeRect(3, 3, w - 6, h - 6); };
const stripes = (g, w, h) => { ground(g, w, h, '#4f9c82'); for (let x = 0; x < w; x += 24) (g.fillStyle = '#d9d2ac'), g.fillRect(x, 0, 5, h), (g.fillStyle = '#2f7a62'), g.fillRect(x + 11, 0, 4, h); };
function green(g, w, h) {
  ground(g, w, h, '#1f9a6a'); const pane = (x, y, a, b) => ((g.fillStyle = '#0f6b48'), g.fillRect(x - 5, y - 5, a + 10, b + 10), (g.fillStyle = '#1a2322'), g.fillRect(x, y, a, b), (g.fillStyle = 'rgba(190,215,205,.16)'), g.fillRect(x + a * 0.2, y, a * 0.2, b));
  pane(w * 0.05, h * 0.08, w * 0.46, h * 0.26), pane(w * 0.05, h * 0.38, w * 0.46, h * 0.26), pane(w * 0.68, h * 0.1, w * 0.2, h * 0.52);
  (g.strokeStyle = '#0f6b48'), (g.lineWidth = 4), g.strokeRect(w * 0.05, h * 0.71, w * 0.46, h * 0.22), g.strokeRect(w * 0.68, h * 0.7, w * 0.2, h * 0.22), g.strokeRect(w * 0.61, h * 0.04, w * 0.34, h * 0.95);
}
function posters(g, w, h) { ground(g, w, h, '#77736d'); const r = dice(21); for (let k = 0; k < 26; k++) (g.fillStyle = ['#b5402f', '#22252a', '#d8d2c4', '#c98a35', '#3d6f86'][k % 5]), g.fillRect(w * 0.8 * r(), h * 0.92 * r(), 20 + 12 * r(), 28 + 14 * r()); }
const ochre = (g, w, h) => { ground(g, w, h, '#8d8a84'), (g.fillStyle = '#c98a1f'), g.fillRect(w * 0.12, h * 0.24, w * 0.76, h * 0.76), (g.fillStyle = '#4c3a1c'), g.fillRect(w * 0.24, h * 0.3, w * 0.52, h * 0.26), (g.fillStyle = '#dddad2'), g.fillRect(0, h * 0.03, w, h * 0.13), lines(g, w * 0.15, h * 0.07, w * 0.7, 1, 12, '#33302e', 5); };
/** Marble frame with the dark door of the flats in it. */
const portal = (stone, dark) => (g, w, h) => { ground(g, w, h, stone), (g.fillStyle = dark), g.fillRect(w * 0.17, h * 0.13, w * 0.66, h * 0.87), (g.strokeStyle = '#6d5a42'), (g.lineWidth = 5), g.strokeRect(w * 0.2, h * 0.17, w * 0.6, h * 0.83), g.strokeRect(w * 0.32, h * 0.3, w * 0.36, h * 0.7), (g.fillStyle = 'rgba(220,225,220,.14)'), g.fillRect(w * 0.36, h * 0.34, w * 0.12, h * 0.6); };

const GREY = 0x77736f, DARK = 0x5f5d5b;
const karak = {
  name: 'solonos-omirou karakasis', at: AT, seed: 8171, levels: 4, gf: 4.3, fh: 3.2, back: 0, first: 2, paint: 0x8b8680, slab: [0.2, 0x9b9791], worn: 0.3,
  flats: { rail: 'bars', iron: 0xb9bab6, cloth: false },
  ring: [[8.8, -22.3, 0], [13.4, -15.2, 1], [1.6, -7.5, 1], [-3, -14.6, 0]],
  frames: { O: { wall: 1 }, S: { wall: 2 } },
  storeys: { 1: [[8.2, 'flats'], [14.09, 'blind']], 2: [[5.9, 'blind'], [8.51, 'flats']] },
  plain: [['O', 0, null, -0.8, 4.3, 0, DARK], ['S', 0, null, -0.8, 4.3, 0, DARK]],
  panes: [0, 1, 2].flatMap((k) => [['O', 9.7, 12.5, 4.3 + 3.2 * k, 7.45 + 3.2 * k, 0.04, WINDOW, 0, 1, k + 1], ...(k ? [['S', 2.7, 5.3, 4.3 + 3.2 * k, 7.45 + 3.2 * k, 0.04, WINDOW, 0, 1, k + 1]] : [])]),
  boxes: [
    ['O', -1, 7.5, 4.3, 5.9, 0, 1, 0x26272b], ['S', 5.7, 8.5, 4.3, 5.9, 0, 1, 0x26272b],
    ['O', 0, 0.45, -0.8, 4.28, 0, 0.12, GREY], ['O', 2.15, 2.75, -0.8, 4.28, 0, 0.12, GREY], ['O', 5.75, 6.05, -0.8, 4.28, 0, 0.12, GREY], ['S', 5.05, 5.55, -0.8, 4.28, 0, 0.12, GREY], ['S', 8.05, 8.51, -0.8, 4.28, 0, 0.12, GREY], ['S', 2.05, 2.5, -0.8, 4.28, 0, 0.12, GREY],
    ['S', 1.85, 1.97, -0.8, 13.6, 0, 0.12, 0x8d8a85], ['O', 8.25, 14.05, 4.2, 4.4, 0, 0.18, 0x96928c], ['O', 8.25, 14.05, 7.5, 7.62, 0, 0.07, 0x716d68], ['O', 8.25, 14.05, 10.7, 10.82, 0, 0.07, 0x716d68],
    ['O', -0.8, 14.09, 13.75, 13.98, 0, 0.8, 0x98948e], ['S', 0, 8.5, 13.75, 13.98, 0, 0.8, 0x98948e],
  ],
  cloths: [['O', 6, 11, 3.55, 1.4, 0.85, 0x4f9c82]],
  boards: [
    ['S', 2.52, 5.03, 0.15, 3.75, 0.06, 'panes', 0.18], ['S', 5.57, 8.03, 0.15, 3.75, 0.06, 'panes2', 0.18], ['O', 0.47, 2.13, 0.15, 3.75, 0.06, 'narrow', 0.18], ['O', 2.77, 5.73, 0.15, 3.75, 0.06, 'panes', 0.18],
    ['S', 5.75, 9.45, 4.35, 5.85, 1.03, 'karakasis', 0.08], ['O', -0.95, 2.75, 4.35, 5.85, 1.03, 'karakasis', 0.08], ['S', 2.8, 5.2, 4.9, 6.9, 0.07, 'advert'], ['O', 0.5, 2.5, 6, 7.35, 0.07, 'advert'], ['O', 3.7, 5.7, 6, 7.35, 0.07, 'advert'],
    ['S', 0.05, 1.8, 0, 3.15, 0.06, 'portal'], ['O', 6.1, 10.3, 0, 3.1, 0.06, 'green'], ['O', 6.05, 10.95, 2.75, 3.5, 0, 'stripes', 0, 'cloth'], ['O', 10.45, 12.4, 0, 3.3, 0.06, 'grille'], ['O', 12.5, 13.3, 0.3, 3, 0.06, 'posters'], ['O', 13.35, 14.05, 0, 3.5, 0.06, 'ochre'],
  ],
  pictures: { panes: [270, 380, glasses([0.18, 0.36], true)], panes2: [260, 380, glasses([0.55, 0.78])], narrow: [170, 370, glasses([0.5])], karakasis: [400, 162, karakasis], advert: [140, 110, advert], portal: [160, 288, portal('#b9b2a6', '#1d1b1a')], green: [380, 280, green], stripes: [360, 60, stripes], grille: [160, 270, grille], posters: [80, 260, posters], ochre: [70, 340, ochre] },
  glows: [['S', 3.8, 1.2, 2.6, 2.4, 1.8, 1.2], ['S', 6.8, 1.2, 2.6, 2.4, 1.8, 1.2], ['O', 4.2, 1.2, 2.8, 2.4, 1.8, 1.2]],
  street: [['clear', 'O', 14.9, 1.9, 1.2, 'tree'], ['mulberry', 'O', 13.6, 1.8, 0.8], ['planter', 'O', 6.7, 0.7], ['planter', 'O', 10, 0.7], ...[2.6, 5, 7.4].map((u) => ['bollard', 'S', u, 1.4])],
};

const TEAL = 0x2c8088;
const ginger = (g, w, h) => {
  ground(g, w, h, '#8d8b86'); const r = dice(5); (g.fillStyle = '#5b5650'), g.fillRect(0, h * 0.86, w, h * 0.14);
  for (let k = 0; k < 6; k++) (g.fillStyle = ['#6e4038', '#d8d3c8', '#43505a'][k % 3]), g.fillRect(w * (0.08 + 0.15 * k), h * (0.14 + 0.1 * r()), 34, 26);
  for (const [x, col] of [[0.3, '#4d5a78'], [0.52, '#24262b'], [0.7, '#d5d0c6'], [0.86, '#c1502f']]) (g.fillStyle = col), g.beginPath(), g.moveTo(w * x - 12, h * 0.38), g.lineTo(w * x + 12, h * 0.38), g.lineTo(w * x + 25, h * 0.84), g.lineTo(w * x - 25, h * 0.84), g.fill();
  (g.fillStyle = '#2d8a4c'), g.fillRect(w * 0.05, h * 0.66, w * 0.13, h * 0.2), says(g, 'GINGER', w * 0.14, h * 0.88, w * 0.26, 'plain', h * 0.075, '#e6e06a', 800), says(g, 'BREAD', w * 0.14, h * 0.95, w * 0.24, 'plain', h * 0.075, '#e6e06a', 800);
};
const books = (g, w, h) => { ground(g, w, h, '#33291f'); const r = dice(8); (g.fillStyle = '#d8c9a8'), g.fillRect(0, 0, w, h * 0.18), says(g, 'ΕΚΔΟΣΕΙΣ ΚΟΥΛΤΟΥΡΑ', w * 0.52, h * 0.09, w * 0.9, 'slab', h * 0.06, '#6f3a2a'); for (let k = 0; k < 60; k++) (g.fillStyle = ['#8c3a2c', '#c9b98f', '#41605a', '#d9d5ca'][k % 4]), g.fillRect(w * (0.06 + 0.86 * r()), h * (0.36 + 0.14 * (k % 4)), 8, 24); };
const shop = {
  name: 'solonos-omirou gingerbread', at: AT, seed: 8173, levels: 4, gf: 4.3, fh: 3.2, back: 0, first: 1, paint: 0x6f6a66, slab: [0.2, 0x8a857f], worn: 0.5,
  ring: [[3.4, -30.5, 0], [8.8, -22.3, 0], [-3, -14.6, 1], [-8.4, -22.8, 0]],
  frames: { S: { wall: 2 } },
  storeys: { 2: [[9.76, 'blind']] },
  plain: [['S', 0, 2.7, -0.8, 4.3, 0, 0xc4b795], ['S', 2.7, null, -0.8, 4.3, 0, 0x716c68]],
  panes: [0, 1, 2].flatMap((k) => [['S', 0.2, 2.4, 4.3 + 3.2 * k, 7.45 + 3.2 * k, 0.2, WINDOW, 0, 1, k + 1], ['S', 4.1, 6.7, 4.3 + 3.2 * k, 7.45 + 3.2 * k, 0.04, WINDOW, 0, 1, k + 1], ['S', 7.6, 9.6, 4.3 + 3.2 * k, 7.45 + 3.2 * k, 0.04, WINDOW, 0, 1, k + 1]]),
  boxes: [
    ['S', 0, 2.7, 4.3, 13.9, 0, 0.16, 0xc4b795], ['S', 0, 0.3, -0.8, 4.3, 0, 0.2, 0x6d6e6e], ['S', 2.2, 2.7, -0.8, 4.3, 0, 0.2, 0x6d6e6e], ['S', 2.8, 2.92, -0.8, 13.6, 0, 0.12, 0x9a968f],
    ['S', 3.1, 6.6, 0.45, 3.85, 0, 0.1, TEAL], ['S', 6.9, 8.7, 0.45, 3.85, 0, 0.1, TEAL], ['S', 3.05, 8.75, -0.8, 0.44, 0, 0.08, 0xaca69c], ['S', 6.61, 6.89, 0.45, 3.85, 0, 0.06, 0xb9b6ae],
    ...[0, 1, 2].flatMap((k) => [['S', 4, 6.8, 4.75 + 3.2 * k, 4.87 + 3.2 * k, 0, 0.5, 0x99938b], ['S', 6.9, 7.6, 5.1 + 3.2 * k, 5.65 + 3.2 * k, 0, 0.35, 0xd6d6d0]]),
    ['S', 0, 9.76, 13.75, 13.98, 0, 0.7, 0x86817a],
  ],
  boards: [['S', 3.3, 6.4, 0.65, 3.65, 0.13, 'ginger', 0.25], ['S', 7.1, 8.5, 0.65, 3.65, 0.13, 'slim', 0.25], ['S', 0.32, 2.18, 0, 3.6, 0.06, 'books', 0.2], ['S', 9, 9.7, 3.1, 3.9, 0.5, 'tag']],
  hedges: [['S', 3, 9.6, 13.95, 0.5]],
  pictures: { ginger: [340, 330, ginger], slim: [160, 330, (g, w, h) => ginger(g, w * 1.6, h)], books: [190, 366, books], tag: plate(70, 80, '#d9cfa8', [['✿', 0.5, 'plain', 50, '#b8503a']]) },
  glows: [['S', 4.9, 1.2, 2.8, 2.6, 1.8, 1.2]],
  street: [1, 3.4, 5.8, 8.2].map((u) => ['bollard', 'S', u, 1.4]),
};

const ROSE = 0x988682, FRAME = 0x6f6660;
function typo(g, w, h) {
  ground(g, w, h, '#b3946c'), (g.fillStyle = '#6b2f22'), g.fillRect(0, h * 0.88, w, h * 0.12), (g.fillStyle = '#e3c89a'); for (let x = 6; x < w; x += 14) g.fillRect(x, h * 0.92, 5, 4);
  (g.fillStyle = '#2f6da8'), g.beginPath(), g.arc(w * 0.1, h * 0.32, h * 0.18, 0, 7), g.fill(), says(g, 'KONICA MINOLTA', w * 0.1, h * 0.66, w * 0.16, 'plain', h * 0.13, '#2b2b33'), says(g, 'océ', w * 0.25, h * 0.42, w * 0.11, 'plain', h * 0.36, '#b8252d');
  says(g, 'ΤΥΠΟΓΡΑΦΕΙΟ', w * 0.54, h * 0.2, w * 0.38, 'slab', h * 0.28, '#54251d'), says(g, 'ΦΩΤΟΤΥΠΙΕΣ', w * 0.54, h * 0.42, w * 0.3, 'slab', h * 0.14, '#54251d'), says(g, 'ΣΦΡΑΓΙΔΕΣ', w * 0.54, h * 0.58, w * 0.3, 'slab', h * 0.17, '#b8332a'), says(g, 'ΨΗΦΙΑΚΕΣ ΕΚΤΥΠΩΣΕΙΣ', w * 0.54, h * 0.75, w * 0.34, 'slab', h * 0.14, '#54251d');
  says(g, 'Original', w * 0.87, h * 0.26, w * 0.2, 'slab', h * 0.26, '#4a241d'), says(g, 'print', w * 0.89, h * 0.5, w * 0.14, 'slab', h * 0.26, '#4a241d'), (g.fillStyle = '#4a241d'), g.fillRect(w * 0.76, h * 0.68, w * 0.23, h * 0.16);
}
function leds(g, w, h) {
  ground(g, w, h, '#1d1c1d'); const r = dice(12); for (let k = 0; k < 40; k++) (g.fillStyle = ['#7c7a74', '#c9c4b6', '#4b5a63', '#8a4a35'][k % 4]), g.fillRect(w * (0.08 + 0.78 * r()), h * (0.5 + 0.1 * (k % 5)), 16, 14);
  (g.shadowColor = '#ff2a20'), (g.shadowBlur = 8), says(g, 'ΤΥΠΟΓΡΑΦΕΙΟ', w * 0.5, h * 0.12, w * 0.8, 'plain', h * 0.085, '#ff3b30', 800), says(g, 'ΠΡΟΣΦΟΡΑ ΚΑΡΤΕΣ', w * 0.5, h * 0.22, w * 0.8, 'plain', h * 0.07, '#ff3b30', 800), (g.shadowColor = '#1fe07a'), says(g, 'ΨΗΦ. ΕΚΤΥΠΩΣΕΙΣ', w * 0.64, h * 0.38, w * 0.6, 'plain', h * 0.06, '#35e58c', 800), (g.shadowBlur = 0);
  (g.strokeStyle = '#8c8a86'), (g.lineWidth = 8), g.strokeRect(0, 0, w, h);
}
const list = (g, w, h) => { ground(g, w, h, '#dedbd4'); ['ΤΥΠΟΓΡΑΦΕΙΟ', 'ΨΗΦΙΑΚΕΣ ΕΚΤΥΠΩΣΕΙΣ', 'ΣΦΡΑΓΙΔΕΣ', 'ΕΠΙΓΡΑΦΕΣ'].forEach((t, k) => { (g.fillStyle = '#b02a2a'), g.beginPath(), g.arc(w * 0.07, h * (0.17 + 0.22 * k), 4, 0, 7), g.fill(), (g.textAlign = 'left'); says(g, t, w * 0.53, h * (0.17 + 0.22 * k), w * 0.82, 'plain', h * 0.15, '#2d2b2a'); }); };
const print = (words) => (g, w, h) => { ground(g, w, h, '#4a4c4a'), (g.fillStyle = '#2a2f2f'), g.fillRect(8, h * 0.24, w - 16, h * 0.72), (g.fillStyle = 'rgba(205,220,215,.18)'), g.fillRect(w * 0.2, h * 0.24, w * 0.18, h * 0.72); const r = dice(31); for (let k = 0; k < 14; k++) (g.fillStyle = ['#d9d4c6', '#b98b3c', '#5d8a5e'][k % 3]), g.fillRect(w * (0.1 + 0.72 * r()), h * (0.6 + 0.11 * (k % 3)), 22, 26); if (words) says(g, 'Original', w * 0.48, h * 0.08, w * 0.8, 'slab', h * 0.1, '#e8e0d2'), says(g, 'print', w * 0.56, h * 0.17, w * 0.6, 'slab', h * 0.1, '#e8e0d2'); };
const sprayed = (g, w, h) => { ground(g, w, h, '#a9aaa4'), (g.lineWidth = 3); const r = dice(77); for (let k = 0; k < 14; k++) (g.fillStyle = k % 2 ? '#4a4f52' : '#dfe0dc'), g.beginPath(), g.ellipse(w * (0.05 + 0.07 * k), h * (0.4 + 0.1 * r()), w * 0.045, h * (0.1 + 0.08 * r()), r() - 0.5, 0, 7), g.fill(); scrawl(g, 0, h * 0.55, w, h * 0.16, '#3fa58c', 12, 6), scrawl(g, 0, h * 0.18, w, h * 0.14, '#3fa58c', 12, 61); };
const yellow = (g, w, h) => { ground(g, w, h, '#a3976f'), scrawl(g, w * 0.1, h * 0.16, w * 0.8, h * 0.2, '#8d7c48', 6, 14), (g.fillStyle = '#e6e4de'), g.fillRect(0, h * 0.56, w, h * 0.16), says(g, 'ΤΥΠΟΓΡΑΦΕΙΟ', w * 0.5, h * 0.64, w * 0.92, 'plain', h * 0.09, '#b03a34', 800); };
const banner = (g, w, h) => { ground(g, w, h, '#d98a52'), (g.fillStyle = '#efe0c8'), g.fillRect(w * 0.2, h * 0.24, w * 0.6, h * 0.16), g.fillRect(w * 0.2, h * 0.5, w * 0.6, h * 0.12), lines(g, w * 0.2, h * 0.7, w * 0.6, 5, 12, '#7a2f22', 4); };
const osmin = (g, w, h) => { grille(g, w, h), (g.fillStyle = '#1f1e1e'), g.fillRect(0, 0, w, h * 0.27), says(g, 'Osmin', w * 0.5, h * 0.1, w * 0.72, 'slab', h * 0.16, '#cbb793'), says(g, 'Perfume Bar', w * 0.58, h * 0.215, w * 0.56, 'slab', h * 0.065, '#cbb793'); };
const typographer = {
  name: 'solonos-omirou printer', at: AT, seed: 12463, levels: 5, gf: 4.3, fh: 3.1, back: 1, first: 1, paint: ROSE, slab: [0.2, 0xa3968a], worn: 0.45,
  flats: { rail: 'ornate', iron: 0x3a3532, cloth: false },
  ring: [[-30.1, -11.1, 0], [-17.8, -18.75, 1], [-6.9, -1.05, 1], [-18.7, 6.5, 0]],
  frames: { S: { wall: 1 }, O: { wall: 2 } },
  storeys: { 1: [[2.7, 'blind'], [13.2, 'flats'], [16, 'blind'], [20.79, 'flats', { rail: 'wall', iron: 0xa9a7a1 }]], 2: [[8.8, 'flats'], [14, 'blind']] },
  plain: [['S', 0, 16, -0.8, 4.3, 0, FRAME], ['S', 16, null, -0.8, 4.3, 0, 0x2f2b29], ['O', 0, null, -0.8, 4.3, 0, FRAME]],
  panes: [...[0, 1, 2].flatMap((k) => [['S', 0.2, 2.5, 4.3 + 3.1 * k, 7.35 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1], ['S', 13.4, 15.8, 4.3 + 3.1 * k, 7.35 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1], ['O', 10, 12.6, 4.3 + 3.1 * k, 7.35 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1]]), ['S', 16.6, 18, 0.1, 2.9, 0.05, SHOP, SMALL]],
  boxes: [
    ['O', 7.4, 13.8, 3.15, 4.25, 0, 0.3, 0xa87f4c], ['O', 9.75, 10.15, -0.8, 3.15, 0, 0.12, 0x8b8782], ['O', 13.45, 14, -0.8, 3.14, 0, 0.12, 0x8b8782],
    ['S', 0, 0.5, -0.8, 3.1, 0, 0.12, 0x8b8782], ['S', 4.35, 4.85, -0.8, 4.2, 0, 0.12, 0x8b8782], ['S', 0, 2.1, 3.1, 4.1, 0, 0.35, 0xcfccc4], ['S', 4.9, 7.1, 3.1, 4.1, 0, 0.35, 0xcfccc4],
    ['S', 16.05, 16.2, -0.8, 13.6, 0, 0.14, 0x8d8780], ['S', 16.3, 16.6, -0.8, 4.3, 0, 0.35, 0x77726c], ['S', 18.3, 18.85, -0.8, 4.3, 0, 0.35, 0x77726c], ['S', 20.2, 20.75, -0.8, 4.3, 0, 0.35, 0x77726c], ['S', 16.25, 20.79, 3.4, 3.7, 0, 0.1, 0x8c2a28],
    ['S', -0.6, 16, 13.45, 13.62, 0, 0.6, 0xa3968a], ['O', 8.8, 14, 13.45, 13.62, 0, 0.6, 0xa3968a], ['O', 8.8, 8.95, 4.3, 13.4, 0, 0.12, 0x8a766a],
  ],
  cloths: [['S', 9.8, 13.3, 3.95, 1.3, 0.75, 0x3c3836]],
  boards: [
    ['O', 7.45, 13.75, 3.2, 4.2, 0.33, 'typo', 0.05], ['O', 10.2, 13.4, 0.1, 3.1, 0.06, 'leds', 0.6], ['O', 7.3, 9.7, 0.2, 3.1, 0.06, 'yellow'], ['O', 0.3, 7.2, 0, 3.2, 0.06, 'sprayed'], ['O', 13.5, 13.95, 0.6, 2.6, 0.15, 'banner'],
    ['S', 0.05, 2.05, 3.15, 4.05, 0.38, 'list', 0.1], ['S', 4.95, 7.05, 3.15, 4.05, 0.38, 'list', 0.1], ['S', 2.15, 4.3, 0.1, 4.1, 0.06, 'print', 0.2], ['S', 0.55, 2.1, 0.1, 3.05, 0.06, 'pane', 0.2], ['S', 4.9, 7.05, 0.1, 3.05, 0.06, 'pane', 0.2],
    ['S', 7.4, 9.6, 0, 3.4, 0.06, 'portal'], ['S', 9.9, 13.2, 0, 3.3, 0.06, 'grille'], ['S', 13.3, 15.95, 0, 4.1, 0.06, 'osmin', 0.1],
  ],
  pictures: { typo: [700, 111, typo], leds: [330, 310, leds], yellow: [190, 230, yellow], sprayed: [480, 222, sprayed], banner: [50, 220, banner], list: [220, 100, list], print: [200, 372, print(true)], pane: [170, 324, print(false)], portal: [180, 278, portal('#b79c7c', '#231d19')], grille: [240, 240, grille], osmin: [240, 371, osmin] },
  glows: [['O', 11.8, 1.2, 2.8, 2.6, 1.8, 1.2], ['S', 3.2, 1.2, 2.6, 2.2, 1.6, 1]],
  street: [['mulberry', 'O', 4.6, 1.7, 1.1], ['planter', 'S', 9.6, 0.6], ['planter', 'S', 13.3, 0.6], ...[1.6, 4, 6.4, 11.2, 13.6, 16, 18.4].map((u) => ['bollard', 'S', u, 2.5])],
};

const CREAM = 0xcfc4ac, CLAY = 0x8d8078;
const comfi = (g, w, h) => { ground(g, w, h, '#b0672c'), (g.fillStyle = '#3a4038'), g.fillRect(w * 0.06, h * 0.05, w * 0.88, h * 0.92), (g.fillStyle = '#dfe0bd'), g.fillRect(w * 0.06, h * 0.05, w * 0.88, h * 0.16), says(g, 'Comfi', w * 0.4, h * 0.135, w * 0.55, 'brush', h * 0.12, '#2c3a2c'); const cols = ['#b5402f', '#dcd6c8', '#2f7a55', '#26282c', '#c98a35', '#dcd6c8']; cols.forEach((c, k) => ((g.fillStyle = c), g.fillRect(w * (0.12 + 0.13 * k), h * (0.38 + 0.04 * (k % 2)), w * 0.1, h * 0.42))); };
const electric = (g, w, h) => {
  ground(g, w, h, '#a98d5c'), (g.fillStyle = '#c9c8c2'), g.fillRect(0, 0, w, h * 0.2), says(g, 'ΗΛΕΚΤΡΙΣΜΟΣ', w * 0.33, h * 0.09, w * 0.6, 'plain', h * 0.09, '#26262a', 800), says(g, 'ΣΥΣΤΗΜΑΤΑ', w * 0.8, h * 0.055, w * 0.34, 'plain', h * 0.055, '#a03030'), says(g, 'ΣΥΝΑΓΕΡΜΟΥ', w * 0.8, h * 0.135, w * 0.34, 'plain', h * 0.055, '#a03030');
  (g.fillStyle = '#2a2320'), g.fillRect(w * 0.06, h * 0.45, w * 0.88, h * 0.52); const r = dice(3); for (let k = 0; k < 90; k++) (g.fillStyle = ['#b9a27a', '#8e2f28', '#d8d3c5', '#5c6470'][k % 4]), g.fillRect(w * (0.08 + 0.82 * r()), h * (0.5 + 0.075 * (k % 6)), 8, 9);
  (g.fillStyle = '#fff3dc'), g.fillRect(w * 0.14, h * 0.455, w * 0.66, 5), (g.fillStyle = '#a98d5c'), g.fillRect(w * 0.36, h * 0.44, 7, h * 0.56), g.fillRect(w * 0.7, h * 0.24, 9, h * 0.76);
};
const roundel = (g, w, h) => { ground(g, w, h, '#cfc4ac'), (g.fillStyle = '#1d1b1c'), g.beginPath(), g.arc(w / 2, h / 2, w * 0.48, 0, 7), g.fill(), (g.fillStyle = '#a3202c'), g.beginPath(), g.arc(w / 2, h / 2, w * 0.36, 0, 7), g.fill(), (g.fillStyle = '#e6e2da'), g.fillRect(w * 0.36, h * 0.36, w * 0.28, h * 0.28); };
const redsign = (g, w, h) => { ground(g, w, h, '#8e1d28'), lines(g, w * 0.08, h * 0.18, w * 0.84, 2, h * 0.36, '#d9a5a0', 7); };
const arcade = {
  name: 'solonos-omirou arcade', at: AT, seed: 9433, levels: 5, gf: 4.7, fh: 3.1, back: 0, first: 1, paint: CLAY, slab: [0.24, 0x6f6762], worn: 0.3,
  flats: { rail: 'bars', iron: 0x4a4744, cloth: false },
  ring: [[11.57, 10.87, 1], [8.12, 5.52, 1], [25, -10.9, 0], [30.3, -2.6, 2], [17.2, 5.7, 2], [18, 6.8, 0]],
  frames: { S: { wall: 0 }, O: { wall: 1 }, A: { wall: 0, from: [2.46, -3], to: [6.37, -3] }, B: { wall: 1, from: [0, -3], to: [21.09, -3] }, endS: { wall: 0, from: [6.37, -3], to: [6.37, 0] }, endO: { wall: 1, from: [0, 0], to: [0, -3] } },
  storeys: { 0: [[0.9, 'blind'], [6.37, 'flats']], 1: [[8.4, 'flats'], [13.6, 'blind'], [20.4, 'flats'], [23.55, 'blind']] },
  plain: [['A', 0, null, -0.8, 4.7, 0, 0x8a7f72], ['B', 0, null, -0.8, 4.7, 0, 0xb3a78f], ['endS', 0, null, -0.8, 4.7, 0, CREAM], ['endO', 0, null, -0.8, 4.7, 0, CREAM]],
  panes: [...[0, 1, 2, 3].flatMap((k) => [['O', 9.8, 12.4, 4.7 + 3.1 * k, 7.75 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1], ['O', 20.8, 23.2, 4.7 + 3.1 * k, 7.75 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1]]), ['B', 1, 4.4, 0.1, 3, 0.05, BIG, OFFICE], ['B', 5, 8.6, 0.1, 3, 0.05, BIG, SMALL], ['B', 9.4, 11, 0, 2.9, 0.05, DOOR], ['B', 15.2, 17.6, 0.1, 3, 0.05, BIG, SMALL], ['B', 18, 20.8, 0.1, 3, 0.05, BIG, CLOTHES]],
  boxes: [
    ...[[0, 0.6], [2.95, 3.55], [5.77, 6.37]].map(([a, z]) => ['S', a, z, -0.8, 4.7, -0.6, 0, CREAM]), ...[0.05, 4.6, 9.2, 14.2, 18.7].map((u) => ['O', u, u + 0.6, -0.8, 4.7, -0.6, 0, CREAM]),
    ['S', 0, 6.37, 4.35, 4.7, -0.3, 0, CREAM], ['O', 0, 23.55, 4.35, 4.7, -0.3, 0, CREAM],
    ['S', 0, 6.37, 16.9, 17.12, 0, 0.9, 0x8e867e], ['O', 0, 23.55, 16.9, 17.12, 0, 0.9, 0x8e867e],
  ],
  floors: [['O', [[0, 0], [23.55, 0], [21.09, -3], [0, -3]], 4.68, false, 0xc9bea6], ['S', [[0, 0], [6.37, 0], [6.37, -3], [2.46, -3]], 4.68, false, 0xc9bea6]],
  cloths: [['O', 15, 18.6, 3.6, 1.6, 0.6, 0xb5aa98], ['O', 19.4, 23.2, 3.6, 1.6, 0.6, 0xb5aa98]],
  boards: [['A', 0.1, 1.75, 0, 3.2, 0.06, 'comfi', 0.35], ['A', 2, 3.8, 0, 2.7, 0.06, 'shut'], ['A', 2.2, 3.6, 2.95, 3.4, 0.08, 'redsign', 0.1], ['B', 11.4, 14.6, 0, 3.9, 0.06, 'electric', 0.35], ['S', 5.8, 6.34, 2.4, 2.94, 0.04, 'roundel']],
  pictures: { comfi: [190, 368, comfi], shut: [180, 270, roller('#232425', '#101112', '#b9c0b9')], redsign: [150, 48, redsign], electric: [350, 427, electric], roundel: [64, 64, roundel] },
  glows: [['A', 0.9, 1.2, 2.4, 2, 1.8, 1.2], ['B', 13, 1.2, 2.8, 2.6, 2, 1.2]],
  street: [['orange', 'O', 16.3, 3.6, 1], ['mulberry', 'O', 11.8, 1.8, 0.7], ['cabinet', 'O', 22.5, 0.7], ['cabinet', 'S', 0.9, 0.5], ...[0.6, 2.9, 5.2].map((u) => ['bollard', 'S', u, 2.1])],
};

const PALE = 0xbfb9ab;
const lime = (g, w, h) => { ground(g, w, h, '#23282a'), (g.fillStyle = 'rgba(200,215,210,.16)'), g.fillRect(w * 0.12, 0, w * 0.12, h), g.fillRect(w * 0.6, 0, w * 0.1, h), (g.fillStyle = '#ffe7b8'); for (let k = 0; k < 6; k++) g.fillRect(w * (0.1 + 0.15 * k), h * 0.2, 26, 4); (g.fillStyle = '#8fb52f'), g.fillRect(0, h * 0.72, w, h * 0.16), g.beginPath(), g.arc(w * 0.3, h * 0.72, h * 0.09, 0, 7), g.arc(w * 0.72, h * 0.73, h * 0.1, 0, 7), g.fill(), g.fillRect(w * 0.42, h * 0.45, w * 0.1, h * 0.2), (g.fillStyle = '#2b2d5c'), g.fillRect(w * 0.44, h * 0.77, w * 0.1, h * 0.06), (g.fillStyle = '#6a6c6a'); for (let k = 0; k <= 3; k++) g.fillRect((w * k) / 3 - 4, 0, 8, h); g.fillRect(0, h * 0.4, w, 6); };
const pasted = (back) => (g, w, h) => { ground(g, w, h, back); const r = dice(41); for (let k = 0; k < 22; k++) (g.fillStyle = ['#1f2b22', '#7fae3a', '#d5d8c8', '#33502d'][k % 4]), g.fillRect(w * 0.85 * r(), h * 0.95 * r(), 10 + 10 * r(), 12 + 10 * r()); };
const block = {
  name: 'solonos-omirou balconies', at: AT, seed: 1509, levels: 6, gf: 5, fh: 3.2, back: 1, first: 1, paint: 0xa08c78, slab: [0.3, PALE], worn: 0.2,
  flats: { rail: 'wall', iron: 0xb4b6b2, cloth: false },
  ring: [[-9.15, 18.4, 1], [-3, 14.5, 1], [2.3, 22.7, 0], [-3.9, 26.6, 0]],
  frames: { O: { wall: 0 }, S: { wall: 1 }, A: { wall: 0, from: [3, -3], to: [7.28, -3] }, B: { wall: 1, from: [0, -3], to: [6.76, -3] }, endO: { wall: 0, from: [7.28, -3], to: [7.28, 0] }, endS: { wall: 1, from: [0, 0], to: [0, -3] } },
  storeys: { 0: [[7.28, 'flats', { deep: 1.7 }]], 1: [[9.76, 'flats', { deep: 1.7 }]] },
  plain: [['A', 0, null, -0.8, 5, 0, 0x5b5852], ['B', 0, null, -0.8, 5, 0, 0x5b5852], ['endO', 0, null, -0.8, 5, 0, PALE], ['endS', 0, null, -0.8, 5, 0, 0x8c2430]],
  boxes: [
    ...[[0, 0.6], [6.68, 7.28]].map(([a, z]) => ['O', a, z, -0.8, 5, -0.6, 0, PALE]), ...[[0, 0.6], [4.6, 5.2]].map(([a, z]) => ['S', a, z, -0.8, 5, -0.6, 0, PALE]),
    ['O', 0, 7.28, 4.65, 5, -0.3, 0, PALE], ['S', 0, 9.76, 4.65, 5, -0.3, 0, PALE],
  ],
  panes: [],
  floors: [['O', [[0, 0], [7.28, 0], [7.28, -3], [0, -3]], 4.98, false, 0x7d766b], ['S', [[0, 0], [6.76, 0], [6.76, -3], [0, -3]], 4.98, false, 0x7d766b]],
  boards: [['A', 0.1, 4.2, 0, 4.4, 0.06, 'lime', 0.25], ['B', 2.6, 6.7, 0, 4.4, 0.06, 'lime', 0.25], ['B', 0.2, 2.4, 0, 3, 0.06, 'shut'], ['O', 0.02, 0.58, 0, 2.3, 0.03, 'pasted'], ['O', 6.7, 7.26, 0, 2.3, 0.03, 'pasted'], ['S', 9.18, 9.74, 0, 2.3, 0.03, 'pasted'], ['S', 4.62, 5.18, 0, 2.3, 0.03, 'pasted'], ['S', 0.02, 0.58, 0, 2.3, 0.03, 'red']],
  pictures: { lime: [420, 450, lime], pasted: [60, 246, pasted('#4e7a35')], red: [60, 246, pasted('#a02430')], shut: [180, 245, roller('#3a3836', '#1f1e1d')] },
  glows: [['A', 2.2, 1.2, 3, 3, 2.2, 1.2], ['B', 4.6, 1.2, 3, 3, 2.2, 1.2]],
  street: [['scooter', 'O', 4.8, 1.2], ['mulberry', 'O', 6.4, 4.2, 0.6], ...[0.8, 3.1, 5.4, 7.7, 10, 12.3].map((u) => ['bollard', 'S', u, 6.8])],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_24': { 8171: karak, 8173: shop, 12463: typographer, 9433: arcade }, '18_25': { 1509: block } };
