// Ελευθερίου Βενιζέλου with Ομήρου, Νέα Σμύρνη. No panorama was ever taken here: measured on ordinary photographs, Mapillary 1008984619851397, 286887563103911, 165705518812013, 1824496701063727, 204352621333335, 150356233727301,
// 900693190713143, 738681773470450, 840887136778037, 2929613557263617, 297637318501194, 222704502956590, 817989282432610 (October 2018) and 1393045601063871 (2016). See src/world/portrait.js for what the numbers are. Of the doctors' plates only the trade is kept.
import { BAKERY, BIG, CAFE, CLOTHES, DOOR, MARKET, OFFICE, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [-1760, 3314];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const fade = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x + w * 0.4, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
/** Letters that nobody can read, over the slats of a shutter. */
const tag = (back, inks, seed) => (g, w, h) => {
  const r = dice(seed); ground(g, w, h, back);
  for (let y = 0; y < h; y += 7) (g.fillStyle = 'rgba(0,0,0,.22)'), g.fillRect(0, y, w, 2);
  g.lineCap = g.lineJoin = 'round';
  inks.forEach((col, k) => { let x = w * (0.08 + 0.12 * r()); const y = h * (0.45 + 0.3 * r()), q = h * 0.2; g.strokeStyle = col, g.lineWidth = k ? 4 : 9, g.beginPath(), g.moveTo(x, y); while (x < w * 0.86) { const d = q * (0.6 + r()); g.bezierCurveTo(x, y - q * 1.6 * r(), x + d, y - q * 1.8, x + d * 0.7, y + q * r()), (x += d); } g.stroke(); });
};
/** The same picture on a smaller canvas: all pictures of a corner share one budget. */
const less = (k, [w, h, draw]) => [Math.round(w * k), Math.round(h * k), (g) => (g.scale(k, k), draw(g, w, h))];
const slats = (col, gap = 6) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = 'rgba(0,0,0,.26)'); for (let y = 0; y < h; y += gap) g.fillRect(0, y, w, gap * 0.35); };
const french = [48, 88, (g, w, h) => { ground(g, w, h, '#eeede8'); for (const x of [0.08, 0.53]) fade(g, w * x, h * 0.05, w * 0.39, h * 0.9, '#8ea6bb', '#3a4c5e'); }];

const WHITE = 0xf3f1ea, CREAM = 0xe9e4d8, RED = 0xb3202c;

// The block of flats of the bakery goes round the corner, and its balconies with it: walls in the order of the ring, how long each is, and how far a balcony of one metre gains where two of them meet.
const ROUND = [['N', 14.42], ['A', 5.13], ['B', 1.62], ['C', 2.67], ['E', 15.34]], BEND = [0.075, 0.44, 0.08, 0.22];
const railsRound = (y, high, o, col) => ROUND.map(([f, len], k) => [f, k < 4 ? -BEND[k] * o : 0.1, len + (k ? BEND[k - 1] * o : -0.1), y, high, o, 'bars', col]);
const STONE = 0x5a4a40;
function attika(g, w, h) {
  const r = dice(5); ground(g, w, h, '#574639');
  for (let k = 0; k < 90; k++) (g.fillStyle = `rgba(${k % 2 ? '130,112,92' : '40,25,20'},.12)`), g.fillRect(w * r(), h * r(), 40 * r(), 3 + 9 * r());
  (g.fillStyle = '#a8182a'), g.fillRect(0, 0, w, h * 0.06), (g.fillStyle = '#3a1c40'), g.fillRect(0, h * 0.84, w, h * 0.16);
  const n = Math.max(1, Math.round(w / 260));
  for (let k = 0; k < n; k++) {
    const x = (w * (k + 0.5)) / n; g.strokeStyle = '#d9b36a', g.lineWidth = 4, g.beginPath(), g.arc(x - 7, h * 0.21, h * 0.075, 0.6, 5.6), g.moveTo(x + 5, h * 0.13), g.lineTo(x + 5, h * 0.29), g.moveTo(x + 13, h * 0.13), g.lineTo(x + 13, h * 0.29), g.stroke();
    says(g, 'ATTIKA', x, h * 0.47, 190, 'didot', h * 0.28, '#2c1712', 800), says(g, 'ΑΡΤΟΠΟΙΕΙΑ', x, h * 0.71, 170, 'didot', h * 0.18, '#f0d28c');
    says(g, 'bread · sandwich · coffee · pastry', x, h * 0.92, w / n - 16, 'slab', h * 0.11, '#e9dfe6', 500);
    if (k) { const u = (w * k) / n; (g.fillStyle = '#4a2b4e'), g.fillRect(u - 21, h * 0.2, 42, 44); g.strokeStyle = '#c9a0b8', g.lineWidth = 2, g.strokeRect(u - 18, h * 0.2 + 3, 36, 38); says(g, 'ATTIKA', u, h * 0.2 + 32, 32, 'didot', 10, '#e9d9e0'), g.beginPath(), g.arc(u, h * 0.2 + 15, 8, 0, 5), g.stroke(); }
  }
}
function mac(g, x, y, s, col) { // the letters of the shop: legs that spread out, and the dots between them
  g.strokeStyle = g.fillStyle = col, g.lineWidth = s * 0.13, g.lineJoin = 'miter';
  g.beginPath(), g.moveTo(x - s * 2.5, y + s * 0.5), g.lineTo(x - s * 1.95, y - s * 0.42), g.lineTo(x - s * 1.45, y + s * 0.42), g.lineTo(x - s * 0.95, y - s * 0.42), g.lineTo(x - s * 0.55, y + s * 0.5), g.stroke();
  g.beginPath(), g.moveTo(x - s * 0.35, y + s * 0.5), g.lineTo(x + s * 0.3, y - s * 0.42), g.lineTo(x + s * 0.72, y + s * 0.5), g.moveTo(x - s * 0.05, y + s * 0.18), g.lineTo(x + s * 0.58, y + s * 0.18), g.stroke();
  g.beginPath(), g.moveTo(x + s * 2.5, y - s * 0.4), g.lineTo(x + s * 1.35, y - s * 0.4), g.quadraticCurveTo(x + s * 0.95, y - s * 0.4, x + s * 0.95, y), g.quadraticCurveTo(x + s * 0.95, y + s * 0.44, x + s * 1.35, y + s * 0.44), g.lineTo(x + s * 2.4, y + s * 0.44), g.stroke();
  for (const u of [-0.42, 0.84]) g.fillRect(x + s * u - 2, y - s * 0.02, 5, 5);
}
function macDoor(g, w, h) {
  slats('#1c1c1d', 8)(g, w, h); says(g, 'ΣΥΝΕΧΙΣΤΕ', w / 2, h * 0.34, w * 0.6, 'plain', 19, '#e6e6e4'), says(g, 'ΤΙΣ ΑΓΟΡΕΣ ΣΑΣ', w / 2, h * 0.43, w * 0.7, 'plain', 19, '#e6e6e4'), says(g, 'ONLINE', w / 2, h * 0.52, w * 0.4, 'plain', 19, '#e6e6e4');
  g.strokeStyle = '#c3423c', g.lineWidth = 4, g.beginPath(), g.moveTo(w * 0.86, h * 0.56), g.bezierCurveTo(w * 0.72, h * 0.46, w * 0.8, h * 0.38, w * 0.86, h * 0.46), g.bezierCurveTo(w * 0.92, h * 0.36, w * 1, h * 0.46, w * 0.86, h * 0.56), g.stroke();
}
const cakes = (g, w, h) => {
  const r = dice(11); fade(g, 0, 0, w, h, '#4a3522', '#1b120c'); for (let k = 0; k < 14; k++) (g.fillStyle = '#ffe9bd'), g.beginPath(), g.ellipse(w * r(), h * (0.04 + 0.08 * r()), 8, 3, 0, 0, 7), g.fill();
  for (const y of [0.4, 0.55, 0.7]) { (g.fillStyle = 'rgba(210,225,220,.6)'), g.fillRect(0, h * y, w, 3); for (let x = 5; x < w - 12; x += 17 + 7 * r()) (g.fillStyle = ['#d9a24e', '#8a4a24', '#e9d3a4', '#b8412e', '#c88b45'][Math.floor(5 * r())]), g.beginPath(), g.ellipse(x + 8, h * y - 4, 8, 6 + 4 * r(), 0, Math.PI, 0), g.fill(); }
  (g.fillStyle = '#b58b3c'), g.fillRect(0, h * 0.78, w, h * 0.22); g.strokeStyle = '#efe0b0', g.lineWidth = 1.5; for (let x = -40; x < w; x += 13) g.beginPath(), g.moveTo(x, h), g.lineTo(x + h * 0.22, h * 0.78), g.moveTo(x, h * 0.78), g.lineTo(x + h * 0.22, h), g.stroke();
};
const bakery = {
  name: 'nea-smyrni bakery', at: AT, seed: 28496, levels: 6, gf: 4.9, fh: 3.1, back: 1, first: 9, paint: CREAM,
  ring: [[-38.4, 2.9, 1], [-24.3, 5.9, 1], [-19.5, 7.7, 1], [-18.9, 9.2, 1], [-18.3, 11.8, 1], [-21.5, 26.8, 1], [-35.1, 22.8, 2], [-34.6, 19.6, 2], [-42.2, 18.1, 1]],
  frames: { N: { wall: 0 }, A: { wall: 1 }, B: { wall: 2 }, C: { wall: 3 }, E: { wall: 4 } },
  storeys: { 0: [[7.2, 'flats'], [14.42, 'flats']], 1: [[5.13, 'flats']], 2: [[1.62, 'blind']], 3: [[2.67, 'blind']], 4: [[5.2, 'flats'], [10.4, 'flats'], [15.34, 'flats']] },
  plain: [['N', 0, 3.2, -0.8, 4.9, 0, 0xb7a68c], ['N', 3.2, null, -0.8, 4.9, 0, 0x121213], ['A', 0, null, -0.8, 4.9, 0, 0xb7a68c], ['B', 0, null, -0.8, 4.9, 0, 0xb7a68c], ['C', 0, null, -0.8, 4.9, 0, 0xb7a68c], ['E', 0, 6.4, -0.8, 4.9, 0, 0x9db892], ['E', 6.4, null, -0.8, 4.9, 0, 0xb7a68c]],
  panes: [['A', 0.5, 2.4, 0, 2.7, 0.04, DOOR], ['C', 0.3, 2.4, 0.1, 2.7, 0.04, SHOP, BAKERY], ['N', 0.4, 2.9, 1, 3, 0.04, BIG, BAKERY], ['E', 0.5, 1.9, 0.2, 2.6, 0.04, SHOP, CLOTHES], ['E', 2.2, 5.9, 0.2, 2.6, 0.04, BIG, CLOTHES, 2], ['E', 6.6, 8.2, 0, 2.7, 0.04, DOOR]],
  boxes: [
    ['N', 3.25, 14.3, 3.9, 4.95, 0, 1.15, 0x23262c], ['N', 3.2, 3.6, -0.8, 3.9, 0, 0.08, 0x0e0e0f], ['N', 14.05, 14.42, -0.8, 4.9, 0, 0.06, 0xd9d0c0], ['N', 10.75, 13.6, 2.35, 2.95, 0, 0.12, RED],
    ['E', 0.2, 6.3, 3.6, 5, 0, 1.15, 0xb2cba4], ['E', 0.9, 5.9, 3.1, 3.5, 0, 0.9, 0xe7e6e2], ['E', 6.3, 8.4, 3.75, 4.9, 0, 0.6, 0x8a8579], ['E', 8.25, 8.5, -0.8, 3.6, 0, 0.1, 0x5d3f33], ['E', 11.7, 12.1, -0.8, 3.6, 0, 0.1, 0x9f8b70],
    // the kiosk on the pavement before it
    ['A', 1.4, 3.4, -0.2, 2.3, 2.4, 4.2, 0x6d4f38], ['A', 0.7, 4.1, 2.3, 2.5, 1.6, 4.9, 0xe6e4df], ['A', 1.2, 3.6, 2.5, 2.9, 2.2, 4.4, 0x24409c],
  ],
  sweeps: [
    { path: [['E', 8.4], ['E'], ['C'], ['B'], ['A'], ['N', 3.2]], col: STONE, profile: [[0, 3.45], [1.25, 3.5], [1.25, 5], [1.1, 5.08], [0, 5.08]] },
    ...[1, 2, 3, 4].map((k) => ({ path: [['E', k > 1 ? 0.1 : 0.1], ['E'], ['C'], ['B'], ['A'], ['N', 14.3]], col: 0xe3ded2, profile: [[0, 4.72 + 3.1 * k - 3.1 + (k > 1 ? 0 : 0.36)], [1.2, 4.74 + 3.1 * k - 3.1 + (k > 1 ? 0 : 0.36)], [1.2, 5.02 + 3.1 * k - 3.1 + (k > 1 ? 0 : 0.1)], [0, 5.02 + 3.1 * k - 3.1 + (k > 1 ? 0 : 0.1)]] })),
  ],
  rails: [0, 1, 2, 3].flatMap((k) => railsRound(5.05 + 3.1 * k, 0.95, 1.14, 0x3c3a38)),
  cloths: [['E', 0.3, 5.1, 10.9, 1.3, 1.9, 0xc98a34], ['E', 0.3, 5.1, 14, 1.3, 1.9, 0xc07a38], ['E', 0.2, 2.2, 7.8, 1.3, 1.6, 0xd19a40]], sun: true,
  hedges: [],
  boards: [['E', 8.45, 15.5, 3.52, 5, 1.29, 'attika', 0.35], ['A', 0.1, 5, 3.52, 5, 1.29, 'attika2', 0.35], ['N', 0.2, 3.1, 3.52, 5, 1.27, 'attika3', 0.35], ['C', 0.05, 2.6, 3.52, 5, 1.29, 'attika3', 0.35], ['E', 8.55, 11.65, 0.15, 3.1, 0.06, 'cakes', 0.45], ['E', 12.15, 15.1, 0.15, 3.1, 0.06, 'cakes', 0.45],
    ['N', 7, 11.2, 4, 4.85, 1.18, 'mac', 0.7], ['N', 4.6, 7.8, 3.05, 3.65, 0.06, 'mac', 0.7], ['N', 4.4, 8.3, 0, 2.85, 0.06, 'macDoor', 0.1], ['N', 8.9, 10.4, 0.3, 2.8, 0.06, 'faces', 0.4], ['N', 10.75, 13.6, 2.37, 2.93, 0.14, 'eyephone', 0.6], ['N', 10.9, 12.9, 0, 2.3, 0.06, 'shut', 0], ['N', 13.05, 13.6, 0.1, 2.3, 0.06, 'cases', 0.4],
    ['E', 6.45, 8.35, 3.9, 4.8, 0.63, 'pathology', 0.1], ['E', 4.3, 6.25, 3.85, 4.75, 1.18, 'neuro', 0.1], ['E', 8.2, 11.2, 5.15, 6.05, 1.22, 'child', 0.1], ['A', 1.6, 4.4, 5.2, 6.2, 1.22, 'dental', 0.2], ['E', 12.6, 15.4, 8.3, 9.15, 1.22, 'eyes', 0.1], ['E', 9.4, 11.4, 11.35, 12.2, 1.22, 'neuro', 0.1], ['A', 1.6, 3.2, 2.54, 2.86, 4.44, 'kiosk', 0.4], ['A', 1.45, 3.35, 0.1, 2.25, 4.24, 'papers', 0.4]],
  pictures: { attika: [620, 130, attika], attika2: [430, 130, attika], attika3: [220, 130, attika], cakes: [200, 200, cakes], mac: [270, 56, (g, w, h) => (ground(g, w, h, '#23262c'), mac(g, w / 2, h / 2, h * 0.66, '#eef0f2'))], macDoor: less(0.75, [250, 180, macDoor]),
    faces: [96, 160, (g, w, h) => { ground(g, w, h, '#0f0f10'); [['#c9c3b6', '#6a675f'], ['#d9b98a', '#a4754a'], ['#8fb0a8', '#d3b36c'], ['#e0cda4', '#77603f']].forEach(([a, b], k) => { fade(g, (k % 2) * w * 0.5 + 2, Math.floor(k / 2) * h * 0.5 + 2, w * 0.5 - 4, h * 0.5 - 4, a, b); }); says(g, 'STUDIO', w * 0.5, h * 0.5, w * 0.7, 'plain', 14, '#1a1a1a'); }],
    eyephone: plate(230, 46, '#b3202c', [['eyephone', 0.5, 'round', 36, '#ffffff']]), shut: less(0.6, [140, 160, slats('#5b5d5f')]), cases: [44, 170, (g, w, h) => { const r = dice(7); ground(g, w, h, '#d9dadb'); for (let k = 0; k < 40; k++) (g.fillStyle = ['#c2394b', '#2a2c30', '#5f8fb5', '#e0b23c'][Math.floor(4 * r())]), g.fillRect(3 + (k % 4) * 10, 5 + Math.floor(k / 4) * 16, 8, 13); }],
    pathology: plate(160, 76, '#eef0f0', [['ΠΑΘΟΛΟΓΟΣ', 0.52, 'plain', 25, '#22303c']]), neuro: plate(160, 76, '#e3ebee', [['ΝΕΥΡΟΛΟΓΟΣ', 0.52, 'plain', 24, '#2c4a78']]), child: plate(250, 76, '#f1f0ea', [['ΠΑΙΔΟΧΕΙΡΟΥΡΓΟΣ', 0.52, 'plain', 27, '#2b2b2c']]), eyes: plate(250, 76, '#eef3f3', [['ΧΕΙΡΟΥΡΓΟΣ', 0.32, 'plain', 23, '#2d6f8e'], ['ΟΦΘΑΛΜΙΑΤΡΟΣ', 0.7, 'plain', 23, '#2d6f8e']]),
    dental: [240, 86, (g, w, h) => { ground(g, w, h, '#17181a'); says(g, 'Dental Clinic', w * 0.3, h * 0.52, w * 0.5, 'brush', 25, '#f0f0ee', 500); (g.fillStyle = '#f4f4f2'), g.beginPath(), g.moveTo(w * 0.66, h * 0.3), g.quadraticCurveTo(w * 0.72, h * 0.18, w * 0.75, h * 0.3), g.quadraticCurveTo(w * 0.8, h * 0.18, w * 0.84, h * 0.34), g.quadraticCurveTo(w * 0.84, h * 0.6, w * 0.8, h * 0.82), g.quadraticCurveTo(w * 0.75, h * 0.4, w * 0.71, h * 0.82), g.quadraticCurveTo(w * 0.64, h * 0.6, w * 0.66, h * 0.3), g.fill(); }],
    kiosk: plate(160, 30, '#24409c', [['ΠΕΡΙΠΤΕΡΟ', 0.55, 'plain', 20, '#f1f2f4']]), papers: less(0.7, [180, 170, (g, w, h) => { const r = dice(21); ground(g, w, h, '#33261d'); for (let k = 0; k < 77; k++) (g.fillStyle = ['#d8322e', '#f0d24a', '#3a78b8', '#e8e6df', '#3f9a57', '#e5782a'][Math.floor(6 * r())]), g.fillRect(4 + (k % 11) * 16, 5 + Math.floor(k / 11) * 24, 13, 19); }]) },
  glows: [['E', 10.5, 1.4, 3.4, 2.6, 1.9, 1], ['A', 2.4, 1.5, 3.4, 2.6, 1.9, 1], ['N', 12, 1.4, 2.4, 2, 1.7, 1.7], ['E', 3.6, 1.4, 3, 1.9, 1.9, 1.7]],
};

const SKY = 0x2f86b4;
function wind(g, x, y, s, col, red) { says(g, 'WIND', x, y, s * 3, 'round', s, col, 800); g.strokeStyle = red, g.lineWidth = s * 0.13, g.lineCap = 'round'; g.beginPath(), g.moveTo(x - s * 0.2, y - s * 0.86), g.quadraticCurveTo(x + s * 0.12, y - s * 0.55, x + s * 0.4, y - s * 0.78), g.quadraticCurveTo(x + s * 0.8, y - s * 1.05, x + s * 1.3, y - s * 0.92), g.stroke(); g.beginPath(), (g.fillStyle = red), g.arc(x + s * 0.12, y - s * 0.98, s * 0.11, 0, 7), g.fill(); }
/** Lamps and vases on shelves, gold and green, in the shop that fills the whole corner. */
const lamps = (g, w, h) => {
  const r = dice(33); fade(g, 0, 0, w, h, '#4b3f30', '#17130f');
  for (let k = 0; k < w / 42; k++) { const x = 20 + 42 * k; g.strokeStyle = '#d9b866', g.lineWidth = 2, g.beginPath(), g.moveTo(x, 0), g.lineTo(x, h * 0.16), g.arc(x, h * 0.2, 11, -1.57, 4.7), g.stroke(); for (let q = 0; q < 5; q++) (g.fillStyle = '#ffeec2'), g.beginPath(), g.arc(x - 12 + 6 * q, h * 0.2, 2.6, 0, 7), g.fill(); }
  for (const y of [0.5, 0.72, 0.95]) { (g.fillStyle = 'rgba(225,230,225,.65)'), g.fillRect(0, h * y, w, 3); for (let x = 4; x < w - 10; x += 12 + 7 * r()) { const q = h * (0.08 + 0.08 * r()); (g.fillStyle = ['#c9a24a', '#5e7f6b', '#d8d2c4', '#8a4a3a', '#6a5a8c', '#e3c98c'][Math.floor(6 * r())]), g.beginPath(), g.ellipse(x + 5, h * y - q * 0.45, 4 + 2 * r(), q * 0.45, 0, 0, 7), g.fill(), g.fillRect(x + 3, h * y - q, 4, q); } }
};
const lampShop = {
  name: 'nea-smyrni lamps', at: AT, seed: 16012, levels: 2, gf: 4.9, fh: 3.8, back: 0, first: 9, paint: WHITE,
  ring: [[-10.3, -36.7, 1], [-15.3, -18.2, 1], [-17.3, -17.3, 1], [-36.7, -22.2, 1], [-32.9, -37.1, 2], [-29.6, -36, 2], [-28.3, -41.7, 1]],
  frames: { E: { wall: 0 }, C: { wall: 1 }, S: { wall: 2 }, tower: { wall: 2, from: [6.6, 0], to: [6.6, -9] } },
  storeys: { 0: [[19.16, 'blind']], 1: [[2.19, 'blind']], 2: [[20.01, 'blind']] },
  plain: [['S', 0, 6.4, -0.8, 4.9, 0, 0x4d5156], ['S', 6.4, null, -0.8, 4.9, 0, 0xc9c2ae], ['C', 0, null, -0.8, 4.9, 0, 0xc9c2ae], ['E', 0, null, -0.8, 4.9, 0, 0xc9c2ae]],
  panes: [['S', 9.7, 12.6, 0.1, 2.9, 0.04, BIG, MARKET], ['E', 13.6, 15.8, 0.1, 2.9, 0.04, BIG, SMALL], ['E', 16.3, 18.6, 0.1, 2.9, 0.04, BIG, CLOTHES]],
  boxes: [
    // the house of the telephones is higher: its storeys stand on the roof of the other, as far up as a portrait may go beyond its own
    ['S', 0, 6.6, 8.7, 13.2, -9, 0, WHITE], ...[4.95, 8.55, 11.7].map((y) => ['S', 0.05, 6.5, y, y + 0.32, 0, 1.5, 0xf6f4ee]), ['S', 0, 8.6, 13, 13.5, -9, 1.7, 0xf6f4ee], ['S', 6.4, 8.3, 11.7, 12.02, -8, 1.5, 0xf6f4ee],
    ['S', 5.75, 6.4, -0.8, 5, 0, 0.3, 0x3b3e42], ['S', 0, 0.45, -0.8, 5, 0, 0.3, 0x3b3e42], ['S', 0.45, 5.75, 2.75, 3.15, 0, 0.32, SKY],
    ['S', 6.5, 6.75, -0.8, 3.35, 0, 0.12, 0x5cb224], ['S', 9.2, 9.5, -0.8, 3.35, 0, 0.12, 0x5cb224], ['S', 6.5, 9.5, 2.75, 3.4, 0, 0.16, 0x86c52b],
    ...[12.7, 17.3].map((u) => ['S', u, u + 0.4, -0.8, 4.6, 0, 0.1, 0xa8a49b]), ['S', 19.6, 20.01, -0.8, 4.6, 0, 0.1, 0xa8a49b], ...[0.2, 4.4, 8.7, 13].map((u) => ['E', u, u + 0.45, -0.8, 4.6, 0, 0.1, 0xa8a49b]), ['S', 13.1, 19.6, -0.8, 0.5, 0, 0.08, 0xc99a92], ['E', 0.65, 13, -0.8, 0.5, 0, 0.08, 0xb9b0a4],
    ...[[7.6, 1.2], [12, 1.25], [17, 1.4]].map(([u, w]) => ['S', u, u + w, 6.2, 8, 0, 0.06, 0xe9e8e3]), ...[2.4, 7.2, 12].map((u) => ['E', u, u + 1.4, 6.2, 8, 0, 0.06, 0xe9e8e3]), ['S', 13.9, 14.7, 7.5, 8.05, 0, 0.35, 0xe2e1dc], ['S', 10.4, 11.2, 7.3, 7.9, 0, 0.35, 0xe2e1dc],
  ],
  sweeps: [{ path: [['S', 6.7], ['S'], ['C'], ['E', 19.1]], col: 0xd9d3c4, profile: [[0, 4.55], [1.6, 4.62], [1.65, 4.95], [0, 5.02]] }, { path: [['S', 6.65], ['S'], ['C'], ['E', 19.1]], col: 0xf3f1ea, profile: [[0, 8.6], [0.12, 8.6], [0.12, 8.95], [-0.3, 8.95]] }],
  cloths: [['S', 10, 20.2, 4.6, 2, 0.75, 0xcdbd9c], ['E', 0.1, 19, 4.6, 2, 0.75, 0xcdbd9c], ['C', 0, 2.19, 4.6, 2, 0.75, 0xcdbd9c], ['S', 7, 10.4, 8.3, 1.5, 1, 0xd6c9a4]],
  rails: [...[5.27, 8.87, 12.02].map((y, k) => ['S', 0.1, k > 1 ? 8.2 : 6.4, y, 0.9, 1.44, 'ornate', 0xb9bab8]), ['S', 6.8, 21, 4.95, 0.55, 1.55, 'bars', 0xd6d8d8], ['E', -0.6, 19, 4.95, 0.55, 1.55, 'bars', 0xd6d8d8]],
  boards: [['S', 0.3, 6.1, 4.85, 6.3, 1.56, 'windBig', 0.3], ['S', 0.5, 5.7, 3.2, 4.8, 0.33, 'family', 0.4], ['S', 0.6, 5.6, 0, 2.7, 0.33, 'arc', 0.05], ['S', 6.55, 9.45, 2.78, 3.38, 0.19, 'easy', 0.6], ['S', 6.8, 9.15, 0, 2.7, 0.06, 'grille', 0.05], ['S', 7, 9, 3.45, 4.5, 0.05, 'slats', 0],
    ['S', 13.2, 17.2, 0.5, 3.1, 0.06, 'lamps', 0.45], ['S', 17.8, 19.5, 0.5, 3.1, 0.06, 'lamps2', 0.45], ['E', 0.7, 4.35, 0.5, 3.1, 0.06, 'lamps', 0.45], ['E', 4.9, 8.65, 0.5, 3.1, 0.06, 'lamps', 0.45], ['E', 9.2, 12.95, 0.5, 3.1, 0.06, 'lamps', 0.45], ['C', 0.3, 1.9, 0, 3, 0.05, 'lamps2', 0.45], ['S', 13.4, 19.3, 3.15, 4.4, 0.06, 'import', 0.15],
    ...[7.7, 12.05, 17.1].map((u) => ['S', u, u + 1.1, 6.25, 7.95, 0.08, u > 12.5 ? 'blind' : 'french', 0]), ...[2.5, 7.3, 12.1].map((u) => ['E', u, u + 1.2, 6.25, 7.95, 0.08, 'blind', 0]), ...[1, 3.8].flatMap((u) => [['S', u, u + 1.3, 5.3, 7.5, 0.05, 'french', 0], ['S', u, u + 1.3, 8.9, 11.1, 0.05, 'french', 0], ['S', u, u + 1.3, 12, 12.95, 0.05, 'blind', 0]])],
  pictures: { french, blind: [48, 66, slats('#e4e2dc', 5)], slats: [120, 60, slats('#4a4f55')], windBig: [330, 86, (g, w, h) => (ground(g, w, h, '#d9d3c0'), wind(g, w * 0.3, h * 0.64, h * 0.52, '#2f86c4', '#cf2f38'))],
    family: less(0.8, [330, 100, (g, w, h) => { fade(g, 0, 0, w, h, '#1f86b8', '#0f5f8e'); wind(g, w * 0.24, h * 0.56, h * 0.26, '#eef4f8', '#eef4f8'); fade(g, w * 0.5, 0, w * 0.5, h, '#c9a58c', '#7a5648'); (g.fillStyle = '#e8e4de'), g.beginPath(), g.ellipse(w * 0.78, h * 0.85, w * 0.12, h * 0.2, -0.2, 0, 7), g.fill(), (g.fillStyle = '#3a2a24'); for (const x of [0.6, 0.74, 0.9]) g.beginPath(), g.arc(w * x, h * 0.26, h * 0.15, 0, 7), g.fill(); }]),
    arc: less(0.7, [300, 162, (g, w, h) => { ground(g, w, h, '#8c9096'); (g.fillStyle = 'rgba(40,42,46,.55)'); for (let y = 0; y < h; y += 5) for (let x = w * 0.6; x < w; x += 5) g.fillRect(x, y, 2.4, 2.4); g.save(), g.beginPath(), g.moveTo(0, h), g.lineTo(0, 0), g.lineTo(w * 0.62, 0), g.quadraticCurveTo(w * 0.94, h * 0.5, w * 0.7, h), g.fill(), g.clip(), slats('#87908c')(g, w, h), g.restore(); wind(g, w * 0.86, h * 0.2, 17, '#d7e4ee', '#cf2f38'); }]),
    easy: [280, 58, (g, w, h) => { ground(g, w, h, '#86c52b'); says(g, 'easy to see', w * 0.36, h * 0.36, w * 0.5, 'round', 24, '#fff'), says(g, 'οικονομικά οπτικά', w * 0.36, h * 0.74, w * 0.5, 'plain', 13, '#f3f8e6'); (g.fillStyle = '#1b1b1c'), g.beginPath(), g.arc(w * 0.82, h * 0.5, h * 0.47, 0, 7), g.fill(), says(g, 'ez', w * 0.82, h * 0.34, 40, 'round', 22, '#e0407a'), says(g, '2c', w * 0.82, h * 0.68, 40, 'round', 22, '#e0407a'); }],
    grille: [170, 190, (g, w, h) => { ground(g, w, h, '#1f3a26'); (g.fillStyle = '#e9ece6'), g.fillRect(w * 0.14, h * 0.16, w * 0.34, h * 0.5), (g.fillStyle = '#55605a'); for (let k = 0; k < 6; k++) g.fillRect(w * 0.18, h * (0.21 + 0.07 * k), w * 0.25, 5); g.strokeStyle = '#53a566', g.lineWidth = 1.6; for (let x = -h; x < w; x += 12) g.beginPath(), g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h), g.stroke(); }],
    lamps: less(0.8, [330, 200, lamps]), lamps2: less(0.8, [130, 200, lamps]), import: less(0.8, plate(420, 96, '#bdb59f', [['ΕΜΠΟΡΙΚΟΣ', 0.2, 'slab', 29, '#4a3e34'], ['ΕΙΣΑΓΩΓΙΚΟΣ', 0.52, 'slab', 29, '#4a3e34'], ['ΟΙΚΟΣ', 0.83, 'slab', 29, '#4a3e34']])) },
  glows: [['S', 15, 1.6, 3.6, 2.8, 2.2, 1.2], ['E', 6.5, 1.6, 4, 2.8, 2.2, 1.2], ['S', 8, 1.4, 2.4, 1.4, 2.4, 1]],
};

const BROWN = 0x7a5440, BEIGE = 0xcdc3b2;
function joya(g, w, h) {
  ground(g, w, h, '#e6bcd8'); fade(g, 0, 0, w, h, '#ecc6e0', '#d59cc4'); g.strokeStyle = '#1b1718', g.lineWidth = 11, g.lineCap = 'butt'; const y = h * 0.4, q = h * 0.24;
  const S = [[[0.24, -1], [0.24, 0.9], [0.18, 1.05]], [[0.34, -0.8], [0.45, -0.8], [0.45, 0.8], [0.34, 0.8], [0.34, -0.8]], [[0.54, -0.9], [0.59, 0], [0.65, -0.95]], [[0.59, 0], [0.58, 1]], [[0.72, 1], [0.78, -1], [0.85, 1]], [[0.71, -0.4], [0.87, -0.4]], [[0.73, 0.3], [0.84, 0.3]]];
  for (const l of S) { g.beginPath(); l.forEach(([x, d], k) => g[k ? 'lineTo' : 'moveTo'](w * x, y + q * d)); g.stroke(); }
  says(g, 'NAIL . SPA', w * 0.52, h * 0.83, w * 0.5, 'didot', h * 0.17, '#4a1f3a');
}
function bio(g, w, h) {
  ground(g, w, h, '#2f4a33'); (g.fillStyle = '#c9a63a'), g.fillRect(w * 0.2, h * 0.06, w * 0.6, h * 0.88); (g.fillStyle = '#d98a2c'), g.beginPath(), g.ellipse(w * 0.5, h * 0.34, w * 0.13, h * 0.24, 0, 0, 7), g.fill();
  g.strokeStyle = '#3a2a16', g.lineWidth = 5, g.beginPath(), g.moveTo(w * 0.5, h * 0.62), g.quadraticCurveTo(w * 0.47, h * 0.42, w * 0.52, h * 0.24), g.stroke(); (g.fillStyle = '#3f3a18'); for (const [x, y] of [[0.44, 0.2], [0.5, 0.14], [0.56, 0.2], [0.48, 0.27], [0.55, 0.3]]) g.beginPath(), g.ellipse(w * x, h * y, w * 0.035, h * 0.06, 0, 0, 7), g.fill();
  says(g, 'nature et bio', w * 0.5, h * 0.78, w * 0.54, 'didot', h * 0.24, '#33280f', 500); ['φυσική', 'υγιεινή', 'διατροφή'].forEach((t, k) => says(g, t, w * 0.1, h * (0.28 + 0.24 * k), w * 0.16, 'round', h * 0.13, '#dfe6d2', 500)), ['αγνά', 'βιολογικά', 'προϊόντα'].forEach((t, k) => says(g, t, w * 0.9, h * (0.28 + 0.24 * k), w * 0.16, 'round', h * 0.13, '#dfe6d2', 500));
}
const zoe = {
  name: 'nea-smyrni zoe', at: AT, seed: 24250, levels: 4, gf: 4.6, fh: 3.1, back: 0, first: 1, paint: BEIGE, slab: [0.3, 0x8c5c4e],
  ring: [[10.2, 18.7, 1], [28.8, 23.3, 1], [25, 38.6, 2], [22.5, 38, 2], [21.8, 41, 1], [11.8, 38.5, 1], [12.6, 35.1, 1], [6.5, 33.6, 1]],
  frames: { N: { wall: 0 }, W: { wall: 7 } },
  storeys: { 0: [[5.6, 'flats', { deep: 1.2 }], [11.2, 'flats', { deep: 1.2 }], [19.16, 'blind']], 7: [[4.6, 'blind'], [9.9, 'flats', { deep: 1.35 }], [15.35, 'flats', { deep: 1.35 }]] },
  plain: [['W', 0, 2.6, -0.8, 4.6, 0, 0x55585c], ['W', 2.6, 6.6, -0.8, 4.6, 0, 0xc4c7c8], ['W', 6.6, 10.6, -0.8, 4.6, 0, 0x8c3a66], ['W', 10.6, 14.8, -0.8, 4.6, 0, 0x2b3a2c], ['W', 14.8, null, -0.8, 4.6, 0, 0xc59a4a], ['N', 0, null, -0.8, 4.6, 0, 0x8b8478]],
  panes: [['W', 0.35, 2.3, 0.1, 2.5, 0.04, SHOP, SMALL], ['W', 2.9, 4.2, 0.1, 2.8, 0.04, SHOP, CLOTHES], ['W', 4.6, 6.3, 0.1, 2.8, 0.04, SHOP, CLOTHES], ['W', 11, 14.5, 0.3, 2.6, 0.04, BIG, MARKET], ['N', 16.4, 18.6, 0.1, 2.5, 0.04, BIG, SMALL], ['N', 1, 4, 0.1, 2.6, 0.04, BIG, OFFICE], ['N', 8.6, 10, 0, 2.6, 0.04, DOOR]],
  boxes: [
    ['W', 0, 2.55, 3, 4.3, 0, 0.12, 0x6a6e73], ['W', 2.6, 6.55, 3, 4.4, 0, 0.14, 0xd3d6d7], ['W', 2.6, 2.85, -0.8, 3, 0, 0.12, 0xb5b9bb], ['W', 4.25, 4.55, -0.8, 3, 0, 0.12, 0xb5b9bb], ['W', 6.35, 6.6, -0.8, 3, 0, 0.12, 0xb5b9bb], ['W', 6.85, 10.35, 2.95, 4.45, 0.05, 0.75, 0xd9a6c8],
    // bands of brown go round the corner and up between its windows
    ['W', 0, 4.6, 4.45, 4.75, 0, 0.06, BROWN], ['N', 11.2, 19.16, 4.45, 4.75, 0, 0.06, BROWN], ...[7.62, 10.72].flatMap((y) => [['W', 0, 4.6, y, y + 0.22, 0, 0.05, BROWN], ['N', 11.2, 19.16, y, y + 0.22, 0, 0.05, BROWN]]), ...[0, 1, 2].flatMap((k) => [['W', 1.2, 2.6, 5.4 + 3.1 * k, 7.6 + 3.1 * k, 0, 0.04, BROWN], ['N', 12.6, 14, 5.4 + 3.1 * k, 7.6 + 3.1 * k, 0, 0.04, BROWN], ['N', 16.4, 17.8, 5.4 + 3.1 * k, 7.6 + 3.1 * k, 0, 0.04, BROWN]]),
    ['N', 11.4, 16, 2.9, 4, 0, 0.12, 0xc79a34], ['N', 16.2, 19, 2.9, 4, 0, 0.14, 0x33363a], ['N', 0.4, 7.4, 2.9, 3.9, 0, 0.12, 0x8f7c5c],
  ],
  cloths: [['W', 0.1, 2.6, 3, 1.2, 0.8, 0xd9d6cc], ['W', 6.7, 10.5, 2.95, 1.5, 1, 0xd8cdb4], ['W', 10.7, 14.8, 2.95, 1.7, 1, 0x2f6b48], ['W', 10.2, 15.2, 10.5, 1.35, 1.7, 0x2c6d50], ['N', 0.2, 5.4, 10.6, 1.25, 1.7, 0xc9c4b8], ['N', 5.8, 11, 7.5, 1.25, 1.6, 0xc9c4b8]], sun: true,
  boards: [['W', 0.1, 2.5, 3.1, 4.2, 0.15, 'zero', 0.4], ['W', 2.7, 6.5, 3.05, 4.35, 0.17, 'zoe', 0.4], ['W', 6.9, 10.3, 2.98, 4.42, 0.78, 'joya', 0.35], ['W', 6.9, 10.3, 0, 2.6, 0.05, 'shutter', 0], ['W', 10.7, 14.75, 2.98, 4.4, 0.06, 'bio', 0.4], ...[0, 1, 2].flatMap((k) => [['W', 1.35, 2.45, 5.5 + 3.1 * k, 7.5 + 3.1 * k, 0.06, 'french', 0], ['N', 12.75, 13.85, 5.5 + 3.1 * k, 7.5 + 3.1 * k, 0.06, 'french', 0], ['N', 16.55, 17.65, 5.5 + 3.1 * k, 7.5 + 3.1 * k, 0.06, 'french', 0]]),
    ['N', 11.6, 15.8, 0, 2.8, 0.05, 'tin', 0]],
  pictures: { french, zero: [230, 104, (g, w, h) => { ground(g, w, h, '#75797d'); (g.fillStyle = '#17181a'), g.fillRect(w * 0.14, h * 0.4, w * 0.72, h * 0.42); says(g, 'zerobacco', w * 0.5, h * 0.21, w * 0.8, 'round', 27, '#1b1c1e'), says(g, 'ΗΛΕΚΤΡΟΝΙΚΟ ΤΣΙΓΑΡΟ', w * 0.5, h * 0.61, w * 0.66, 'plain', 15, '#e6e6e4'); }],
    zoe: [350, 120, (g, w, h) => { ground(g, w, h, '#cfd2d3'); says(g, 'ΖΩΗ', w * 0.6, h * 0.42, w * 0.6, 'comic', h * 0.66, '#c5271f', 800), says(g, 'accessories', w * 0.72, h * 0.84, w * 0.4, 'plain', h * 0.17, '#3a3c3e', 500); }], joya: less(0.85, [330, 140, joya]), shutter: less(0.65, [270, 200, tag('#a9aaa6', ['#1b1b1c', '#3a3a3c'], 13)]), bio: less(0.85, [380, 132, bio]), tin: less(0.6, [180, 130, slats('#9d9a92')]) },
  glows: [['W', 4.5, 1.4, 3, 2.2, 2, 1.7], ['W', 12.7, 1.4, 3, 2, 2.1, 1.4]],
};

const BUTTER = 0xefe3b4, CLAY = 0xb96f48;
const plane = {
  name: 'nea-smyrni plane', at: AT, seed: 2664, levels: 3, gf: 4.3, fh: 3.3, back: 0, first: 9, paint: BUTTER,
  ring: [[29.3, -7.5, 2], [28.1, -2.2, 2], [35.4, -0.6, 2], [34, 5.4, 1], [32.4, 5.1, 2], [31.6, 9.3, 1], [17.3, 5.4, 1], [20.6, -9.4, 1]],
  frames: { S: { wall: 5 }, W: { wall: 6 } },
  storeys: { 5: [[14.82, 'blind']], 6: [[15.16, 'blind']] },
  plain: [['W', 0, null, -0.8, 4.3, 0, 0xcfc39c], ['S', 0, null, -0.8, 4.3, 0, 0xcfc39c]],
  panes: [['W', 0.8, 2.3, 0, 2.7, 0.04, DOOR], ['W', 3.7, 7, 0.1, 2.8, 0.04, BIG, OFFICE], ['W', 8.4, 10.6, 0.1, 2.8, 0.04, BIG, CAFE], ['W', 11, 14.4, 0.1, 2.8, 0.04, BIG, CAFE], ['S', 0.7, 4.4, 0.1, 2.8, 0.04, BIG, CAFE], ['S', 5.2, 8.4, 0.1, 2.8, 0.04, BIG, CAFE]],
  boxes: [
    ...[0, 1].flatMap((k) => [['W', 10.4, 15.1, 4.3 + 3.3 * k, 4.95 + 3.3 * k, 0, 1.2, CLAY], ['S', -1.2, 3.8, 4.3 + 3.3 * k, 4.95 + 3.3 * k, 0, 1.2, CLAY], ['W', 0.9, 3.6, 4.3 + 3.3 * k, 4.95 + 3.3 * k, 0, 1.1, CLAY], ['S', 9, 12.4, 4.3 + 3.3 * k, 4.95 + 3.3 * k, 0, 1.1, CLAY]]),
    ['W', 0, 15.16, 10.9, 11.7, -0.3, 0.05, BUTTER], ['S', 0, 14.82, 10.9, 11.7, -0.3, 0.05, BUTTER], ['W', 3.2, 3.6, -0.8, 4.2, 0, 0.12, 0x3f7fb0], ['W', 7.1, 7.5, -0.8, 4.2, 0, 0.12, 0x3f7fb0], ['W', 3.6, 7.1, 2.9, 3.5, 0, 0.14, 0xe6e0cc],
    // the closed kiosk before it, purple under a roof like a tent
    ['W', 9.6, 12, 0.3, 2.9, 3.4, 5.4, 0x43305e], ['W', 9.3, 12.3, -0.3, 0.3, 3.1, 5.7, 0xe6e3da], ['W', 8.4, 13.2, 2.85, 3.1, 2.3, 6.4, 0xb7ab90], ['W', 9.3, 12.3, 3.1, 3.6, 3.2, 5.6, 0xc8bda2], ['W', 9.8, 11.8, 3.6, 4.05, 3.6, 5.2, 0xa92a2a], ['W', 9.9, 11.7, 3.7, 4.15, 3.7, 5.15, 0xdfe2e4],
    ['W', 0.5, 9, -0.3, 0.55, 3.2, 3.45, 0xe9e7df],
  ],
  cloths: [['W', 11.8, 15.1, 4.1, 1.9, 1.2, 0x5a524c], ['S', 0.2, 5, 4.1, 1.9, 1.2, 0x5a524c], ['S', 1.4, 4, 2.75, 1.3, 0.5, 0xe9e8e3, 3.8], ['W', 3.4, 7.3, 4.2, 1, 0.6, 0xd9d6cc]],
  rails: [0, 1].flatMap((k) => [['W', 10.4, 16.3, 4.95 + 3.3 * k, 0.55, 1.12, 'bars', 0x2f3032], ['S', -1.15, 3.8, 4.95 + 3.3 * k, 0.55, 1.12, 'bars', 0x2f3032], ['W', 0.9, 3.6, 4.95 + 3.3 * k, 0.55, 1.05, 'bars', 0x2f3032], ['S', 9, 12.4, 4.95 + 3.3 * k, 0.55, 1.05, 'bars', 0x2f3032]]),
  hedges: [['W', 0.6, 8.8, 2.8, 0.9]],
  boards: [['W', 3.2, 13.6, 11.75, 12.9, -0.1, 'roof', 0.5], ['W', 0.6, 3, 2.9, 3.6, 0.08, 'name', 0.2], ['W', 4.1, 4.9, 4.8, 9.6, 0.7, 'down', 0.3], ['W', 9.65, 11.95, 0.4, 2.8, 5.44, 'purple', 0], ...[0, 1].flatMap((k) => [...[1.6, 5.7, 8, 12].map((u) => ['W', u, u + 1.3, 5 + 3.3 * k, 7 + 3.3 * k, 0.05, 'french', 0]), ...[1.2, 6, 10, 13].map((u) => ['S', u, u + 1.3, 5 + 3.3 * k, 7 + 3.3 * k, 0.05, 'french', 0])]), ['S', 0.8, 4.3, 2.9, 3.6, 0.08, 'cafe', 0.4]],
  pictures: { french, roof: [560, 62, (g, w, h) => { ground(g, w, h, '#e9e2c4'); says(g, 'ΠΛΑΤΑΝΙΩΤΗΣ', w / 2, h * 0.54, w * 0.94, 'plain', h * 0.94, '#b3281f', 800); }], name: plate(230, 66, '#c9c6bb', [['ΠΛΑΤΑΝΙΩΤΗΣ', 0.52, 'plain', 31, '#2c4b73']]),
    down: [58, 340, (g, w, h) => { ground(g, w, h, '#efeee8'); [...'ΠΛΑΤΑΝΙΩΤΗΣ'].forEach((c, k) => says(g, c, w / 2, h * (0.055 + 0.089 * k), w, 'plain', 29, '#b3281f')); }], purple: less(0.7, [220, 220, tag('#3d2f4e', ['#d7a6c4', '#8f8a94', '#e8e4ea'], 37)]), cafe: plate(300, 60, '#3c332c', [['CAFE', 0.52, 'slab', 38, '#ecdcb4']]) },
  glows: [['W', 12.6, 1.4, 3, 2.4, 1.8, 1], ['S', 3, 1.4, 3.2, 2.4, 1.8, 1]],
};

const BRICK = 0x9c5238, GLASS = 0x27423c, HOT = 0xe2571c;
const ouzo = {
  name: 'nea-smyrni ouzo', at: AT, seed: 2669, levels: 6, gf: 4.5, fh: 3, back: 0, first: 1, paint: 0xe4dccb, slab: [0.55, 0xddd8cc],
  ring: [[20.6, -9.4, 1], [24.2, -23.8, 2], [30.6, -22.4, 1], [43.2, -19, 2], [42.8, -17.4, 2], [50.3, -15.5, 2], [47.4, -4.4, 2], [40, -6.3, 2], [39.6, -4.7, 2], [29.3, -7.5, 1]],
  frames: { W: { wall: 0 } },
  storeys: { 0: [[5, 'flats', { deep: 1.45 }], [10, 'flats', { deep: 1.45 }], [14.84, 'flats', { deep: 1.45 }]] },
  plain: [['W', 0, null, -0.8, 4.5, 0, 0x6d5a48]],
  panes: [['W', 0.7, 3.9, 0.7, 3.4, 0.04, BIG, CAFE], ['W', 4.7, 6.2, 0.6, 3.3, 0.04, DOOR], ['W', 6.9, 9.9, 0.7, 3.4, 0.04, BIG, CAFE], ['W', 10.7, 14.2, 0.7, 3.4, 0.04, BIG, CAFE]],
  boxes: [
    ...[[0, 0.5], [4.1, 4.55], [6.35, 6.7], [10.1, 10.5], [14.4, 14.84]].map(([a, z]) => ['W', a, z, -0.8, 4.4, 0, 0.14, 0xbfb29c]),
    // tables stand higher than the street, on steps
    ['W', 0.2, 14.84, -0.5, 0.6, 0, 3.6, 0xb0a898], ['W', 0.2, 14.84, -0.5, 0.4, 3.6, 3.95, 0xa8a090], ['W', 0.2, 14.84, -0.5, 0.2, 3.95, 4.3, 0xa09888],
    ...[2.2, 7.4, 12.4].map((u) => ['W', u, u + 0.08, 0.6, 3, 2.2, 2.28, 0x3a3430]), ...[1, 4, 7, 10, 13].map((u) => ['W', u, u + 1.1, 0.6, 0.95, 3, 3.4, 0xb0633f]),
  ],
  cloths: [[0.3, 4.7], [5.1, 9.7], [10.2, 14.7]].flatMap(([a, z]) => [['W', a, z, 3.35, 1.7, 0.6, 0xa01f34, 2.2], ['W', a, z, 3.45, 2, 0.35, 0x98302c]]),
  hedges: [1.3, 4.3, 7.3, 10.3, 13.3].map((u) => ['W', u, u + 0.9, 3.2, 1.7]),
  boards: [['W', 5.2, 14.4, 3.5, 4.3, 0.17, 'ouzo', 0.4], ['W', 0.6, 3.9, 3.5, 4.35, 0.17, 'cafe', 0.4], ['W', 7.4, 10.2, 4.7, 5.5, 1.5, 'doctor', 0.1], ['W', 1, 2.7, 4.7, 5.4, 1.5, 'cross', 0.1], ['W', 1, 4.4, 13.7, 14.4, 1.5, 'blue', 0.1]],
  pictures: { ouzo: plate(600, 58, '#8f2c26', [['ΟΥΖΟ - ΤΣΙΠΟΥΡΟ - ΜΕΖΕΣ', 0.54, 'slab', 38, '#ecd6ae']]), cafe: plate(230, 62, '#17181a', [['CAFÉ · BAR', 0.54, 'slab', 36, '#efece4']]), doctor: plate(250, 74, '#f2f1ec', [['ΔΙΑΙΤΟΛΟΓΟΣ', 0.4, 'plain', 28, '#3a4a5e'], ['ΔΙΑΤΡΟΦΟΛΟΓΟΣ', 0.76, 'plain', 19, '#cf5a2c']]), cross: [120, 52, (g, w, h) => { ground(g, w, h, '#f1f0ea'); (g.fillStyle = '#c8282c'), g.fillRect(16, 21, 26, 9), g.fillRect(24, 12, 9, 27); says(g, 'ΙΑΤΡΕΙΟ', 80, 27, 66, 'plain', 16, '#3a3c40'); }], blue: plate(260, 56, '#2c5a9c', [['ΦΡΟΝΤΙΣΤΗΡΙΟ', 0.54, 'plain', 28, '#eef2f6']]) },
  glows: [['W', 3, 2.4, 4, 2.6, 1.8, 1], ['W', 8, 2.4, 4, 2.6, 1.8, 1], ['W', 12.6, 2.4, 4, 2.6, 1.8, 1]],
};

const office = (n, back) => (g, w, h) => { ground(g, w, h, back); for (let k = 0; k < n; k++) fade(g, (w * k) / n + 3, 3, w / n - 6, h - 6, k % 2 ? '#8fb0c8' : '#a9c3d4', '#3c5468'); };
const books = (g, w, h) => { const r = dice(41); fade(g, 0, 0, w, h, '#3a2f2a', '#14110f'); for (const y of [0.34, 0.64, 0.94]) for (let x = 3; x < w - 6; x += 7) (g.fillStyle = ['#c9402c', '#e6dcc4', '#3a6fa8', '#d8a02c', '#5a8f5c', '#8a4a80'][Math.floor(6 * r())]), g.fillRect(x, h * y - 16 - 9 * r(), 5.5, 24); };
const band = (text, back, col) => (g, w, h) => { ground(g, w, h, back); says(g, text, w / 2, h * 0.54, w * 0.86, 'round', h * 0.72, col, 800); };
const shop = {
  name: 'nea-smyrni public', at: AT, seed: 2661, levels: 6, gf: 3.8, fh: 3.35, back: 0, first: 9, paint: BRICK,
  ring: [[30.6, -22.4, 1], [31.8, -26.8, 1], [26.2, -28.3, 1], [28.9, -38.4, 1], [45.3, -34, 2], [44.5, -31.2, 2], [52, -29.2, 2], [48.9, -17.5, 1]],
  frames: { S: { wall: 1 }, W: { wall: 2 } },
  storeys: { 1: [[5.8, 'blind', { tint: GLASS }]], 2: [[10.45, 'blind']] },
  plain: [['W', 0, null, -0.8, 3.8, 0, BRICK], ['S', 0, null, -0.8, 3.8, 0, 0x1d2624]],
  panes: [],
  boxes: [
    ...[[0, 0.75], [4.7, 5.5], [9.85, 10.45]].map(([a, z]) => ['W', a, z, -0.8, 21.2, 0, 0.22, BRICK]), ['W', 0, 10.45, 19.8, 21.4, -0.3, 0.24, 0xa85c40], ['S', 0, 5.8, 19.8, 21.4, -0.3, 0.1, 0xa85c40],
    ['W', 0, 10.5, 2.9, 3.95, 0, 0.42, HOT], ['S', -0.42, 5.8, 2.9, 3.95, 0, 0.42, HOT], ['W', 0, 10.5, 6.55, 7.35, 0, 0.42, HOT], ['S', -0.42, 5.8, 6.55, 7.35, 0, 0.42, HOT],
    ['W', 0.2, 10.45, 9.8, 10.9, 0.05, 0.4, 0xb01f34], ['S', -0.3, 1.6, 9.8, 10.9, 0, 0.4, 0xb01f34], ...[10.2, 13.5, 16.9].flatMap((y) => [['W', 0.75, 9.85, y, y + 0.7, 0, 0.1, 0x7d4430], ['S', 0, 5.8, y, y + 0.12, 0, 0.05, 0x14211e]]), ...[1.9, 3.8].map((u) => ['S', u, u + 0.08, 7.4, 19.8, 0, 0.05, 0x14211e]),
  ],
  boards: [...[8, 10.95, 14.3, 17.7].flatMap((y) => [['W', 0.8, 4.65, y, y + 1.9, 0.06, 'office', 0.02], ['W', 5.55, 9.8, y, y + 1.9, 0.06, 'office', 0.02]]), ['S', 0.1, 1.8, 11.2, 13.3, 0.04, 'dark', 0], ['S', 0.1, 1.8, 17.2, 19.4, 0.04, 'dark', 0],
    ['W', 0.8, 4.65, 4, 6.5, 0.06, 'books', 0.45], ['W', 5.55, 9.8, 4, 6.5, 0.06, 'books', 0.45], ['S', 0.1, 5.7, 4, 6.5, 0.06, 'books', 0.45], ['W', 0.8, 4.65, 0, 2.85, 0.06, 'books', 0.5], ['W', 5.55, 9.8, 0, 2.85, 0.06, 'entry', 0.6], ['S', 0.2, 5.6, 0, 2.85, 0.06, 'entry', 0.6],
    ['W', 0.5, 4, 2.95, 3.9, 0.45, 'public', 0.9], ['W', 5.8, 9.3, 2.95, 3.9, 0.45, 'public', 0.9], ['S', 1.6, 5.1, 2.95, 3.9, 0.45, 'public', 0.9], ['W', 0.6, 9.8, 6.62, 7.28, 0.45, 'line', 0.6], ['W', 0.5, 10.2, 9.85, 10.85, 0.43, 'method', 0.7], ['W', 0.4, 4.6, 13.2, 14.2, 0.26, 'pink', 0.3], ['W', 5.6, 10.2, 13.2, 14.2, 0.26, 'blue', 0.3], ['W', 3.7, 6.5, 12.9, 14.5, 0.32, 'oval', 0.4], ['W', 5.6, 10.2, 16.5, 17.4, 0.26, 'navy', 0.3]],
  pictures: { office: [190, 92, office(3, '#23282b')], dark: [80, 100, office(1, '#1a2624')], books: less(0.8, [270, 170, books]), entry: less(0.8, [270, 170, (g, w, h) => { books(g, w, h * 0.6); fade(g, 0, h * 0.36, w, h * 0.64, '#ead9b0', '#8a7a5c'); (g.fillStyle = '#e2571c'), g.fillRect(w * 0.1, h * 0.5, w * 0.2, h * 0.36), (g.fillStyle = '#2a2624'); for (const x of [0, 0.36, 0.67, 0.97]) g.fillRect(w * x, 0, 7, h); g.fillRect(0, h * 0.32, w, 6); }]), public: [260, 70, band('Public', '#e2571c', '#fff')], line: plate(520, 36, '#e2571c', [['εκπαίδευση · βιβλία · χαρτικά · τεχνολογία · gaming', 0.54, 'round', 21, '#fff']]), method: less(0.75, [560, 60, band('ΜΕΘΟΔΙΚΟ', '#b01f34', '#fff')]),
    pink: plate(250, 60, '#c23a58', [['Αγγλικά · Γερμανικά', 0.34, 'plain', 20, '#fff'], ['Γαλλικά · Ισπανικά', 0.72, 'plain', 20, '#fff']]), blue: plate(270, 58, '#2f4a9c', [['ΠΛΗΡΟΦΟΡΙΚΗ', 0.52, 'plain', 28, '#fff']]), navy: plate(270, 52, '#1c2433', [['ΦΡΟΝΤΙΣΤΗΡΙΟ', 0.52, 'plain', 26, '#dfe4ea']]), oval: [160, 92, (g, w, h) => { ground(g, w, h, '#6a3f6e'); (g.fillStyle = '#f2f1ee'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.49, h * 0.48, 0, 0, 7), g.fill(), says(g, 'ΞΕΝΕΣ', w / 2, h * 0.37, w * 0.7, 'plain', 26, '#3a4a9c'), says(g, 'ΓΛΩΣΣΕΣ', w / 2, h * 0.68, w * 0.8, 'plain', 24, '#3a4a9c'); }] },
  glows: [['W', 3, 1.4, 3.4, 2.7, 1.9, 1.2], ['W', 7.8, 1.4, 3.4, 2.7, 1.9, 1.2], ['S', 3, 1.4, 3, 2.7, 1.9, 1.2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '10_40': { 28496: bakery, 16012: lampShop }, '11_40': { 24250: zoe, 2664: plane, 2669: ouzo, 2661: shop } };

// All pictures of a street lie on one canvas: a line that runs over the edge of its own would show on somebody else's sign.
const inside = ([w, h, draw]) => [w, h, (g) => { g.save(), g.beginPath(), g.rect(0, 0, w, h), g.clip(), draw(g, w, h), g.restore(); }];
for (const p of Object.values(PORTRAITS).flatMap((houses) => Object.values(houses))) for (const k of Object.keys(p.pictures)) p.pictures[k] = inside(p.pictures[k]);
