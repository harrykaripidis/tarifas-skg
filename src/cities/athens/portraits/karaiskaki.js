// The north side of Πλατεία Καραϊσκάκη, where Καρόλου and Ψαρών come out, measured on panoramas of 2022 (Mapillary 622529716091873, 1435617263615380, 342866974670572, 1171281813627412, 1039127353619570,
// 384343793567506, 532807108554240, 533185321651644, 691867922058556, 670988814118885, 323593673289752). Of the revue on the theatre's front only the feathers and the title are kept, nobody's face or name.
import { BIG, CAFE, DOOR, MARKET, OFFICE, PHARMACY, SHOP, ground, plate, says } from './draw.js';

const AT = [-1137, -1151], STRIP = 6, BALCONY = 3; // two more layers of the wall shader: a ribbon of office windows with a band of wall over it, and balcony doors with curtains
/** Ribbons of windows one over the other. y: the sill of the lowest; high: of the glass alone, which is the lower 77 hundredths of the layer. */
const ribbons = (f, u0, u1, y, high, step, rows, n) => Array.from({ length: rows }, (_, k) => [f, u0, u1, y + k * step, y + k * step + high / 0.77, 0.03, STRIP, 0, n, k + 1]);
/** All signs of a street share one sheet, so whatever is drawn over the edge of a picture would come out on somebody else's. */
const within = (pictures) => Object.fromEntries(Object.entries(pictures).map(([k, [w, h, draw]]) => [k, [w, h, (g) => { g.save(), g.beginPath(), g.rect(0, 0, w, h), g.clip(), draw(g, w, h), g.restore(); }]]));
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const slant = (g, text, x, y, wide, size, col, lean = -0.22, face = 'plain') => { g.save(), g.translate(x, y), g.transform(1, 0, lean, 1, 0, 0), says(g, text, 0, 0, wide, face, size, col, 900), g.restore(); };
/** Handwriting that nobody can read, as on the walls there. */
const scribble = (g, x, y, wide, high, col, thick, seed) => {
  const r = dice(seed), n = Math.max(3, Math.round(wide / high / 0.45)), step = wide / n;
  (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y + high * (0.3 + 0.5 * r()));
  for (let k = 0, X = x; k < n; k++) {
    const go = step * (0.5 + r()), up = y - high * 0.3 * r(), low = y + high * (0.7 + 0.5 * r());
    if (r() < 0.45) g.lineTo(X + go * 0.4, up), g.lineTo(X + go * (0.1 + 0.6 * r()), low), g.lineTo(X + go, y + high * r());
    else g.bezierCurveTo(X + go * 1.8, up, X - go * 0.6, up, X + go * 0.2, y + high * 0.6), g.quadraticCurveTo(X + go * 0.4, low + high * 0.3, X + go, y + high * (0.2 + 0.5 * r()));
    X += go;
  }
  g.stroke();
};
function coach(g, x, y, w, col) {
  (g.fillStyle = col), g.beginPath(), g.roundRect(x, y, w, w * 0.34, w * 0.06), g.fill();
  (g.fillStyle = '#20262c'), g.fillRect(x + w * 0.05, y + w * 0.06, w * 0.9, w * 0.11);
  for (const u of [0.2, 0.78]) g.beginPath(), g.arc(x + w * u, y + w * 0.34, w * 0.055, 0, 7), g.fill();
}

// ---- the offices round the corner, on pillars
const STONE = 0xd6bf9c, PILLAR = 0xcbc3b8, SOFFIT = 0x9d9184;
const wCols = [0.35, 6.25, 11.9, 17.6, 23.3, 29.3, 37.25], nCols = [0.35, 5.9, 11.5, 17.1, 22.8, 28.4];
const topLines = (g, x, y, size, col) => { slant(g, 't  p-lines', x, y, 400, size, col); (g.fillStyle = '#2f9d7a'), g.beginPath(), g.arc(x - size * 1.45, y + size * 0.04, size * 0.29, 0, 7), g.fill(), (g.fillStyle = '#f3f3ef'), g.beginPath(), g.arc(x - size * 1.38, y - size * 0.03, size * 0.16, 0, 7), g.fill(); };
function excelsiorSign(g, w, h) { ground(g, w, h, '#efece6'), says(g, 'EXCELSIOR', w / 2, h * 0.32, w * 0.8, 'plain', h * 0.5, '#c8331f', 900), says(g, 'TRAVEL', w / 2, h * 0.76, w * 0.5, 'plain', h * 0.42, '#c8331f', 900); }
function agency(g, w, h) {
  const r = dice(9); ground(g, w, h, '#2b302f');
  (g.fillStyle = 'rgba(190,205,200,.25)'), g.fillRect(w * 0.1, 0, w * 0.2, h);
  for (let k = 0; k < 26; k++) (g.fillStyle = ['#2c8f9d', '#d8d6cf', '#b23a2b', '#e4c04e', '#4a7f52', '#efefea'][k % 6]), g.fillRect(w * (0.03 + 0.88 * r()), h * (0.35 + 0.5 * r()), 16 + 16 * r(), 14 + 18 * r());
  (g.fillStyle = '#e9e6de'); for (const u of [0, 0.33, 0.66, 0.985]) g.fillRect(w * u, 0, w * 0.018, h);
}
function coaches(g, w, h) {
  ground(g, w, h, '#26255a');
  for (let k = 0; k < 4; k++) { const x = w * (0.01 + k * 0.247), q = w * 0.235; (g.fillStyle = '#aeb6b6'), g.fillRect(x, h * 0.04, q, h * 0.92), coach(g, x + q * 0.12, h * 0.6, q * 0.78, '#f0f0ec'); }
  const c = (k) => w * (0.127 + k * 0.247);
  slant(g, 'union ivkoni', c(0), h * 0.3, w * 0.2, h * 0.14, '#26255a'), says(g, 'Винаги', c(1), h * 0.18, w * 0.2, 'lady', h * 0.18, '#3a3f45'), says(g, 'в твоята посока!', c(1), h * 0.38, w * 0.2, 'lady', h * 0.15, '#3a3f45');
  says(g, 'Grup', c(2), h * 0.3, w * 0.2, 'plain', h * 0.22, '#c0392b'), says(g, 'etap', c(3), h * 0.3, w * 0.2, 'soft', h * 0.24, '#2c5f8a');
}
function navy(g, w, h) {
  ground(g, w, h, '#2a2963'), (g.fillStyle = '#c9ccd0'), g.beginPath(), g.moveTo(0, h * 0.02), g.lineTo(w * 0.72, h * 0.02), g.lineTo(w * 0.78, h * 0.09), g.lineTo(w * 0.72, h * 0.16), g.lineTo(0, h * 0.16), g.fill();
  says(g, 'UNI express', w * 0.1, h * 0.09, w * 0.16, 'plain', h * 0.07, '#2a2963'), says(g, 'etap', w * 0.27, h * 0.09, w * 0.14, 'soft', h * 0.09, '#2c6f9a'), slant(g, 'union ivkoni', w * 0.45, h * 0.09, w * 0.16, h * 0.06, '#2a2963'), says(g, 'Grup', w * 0.63, h * 0.09, w * 0.1, 'plain', h * 0.08, '#c0392b');
  says(g, 'АВТОБУСНИ И', w * 0.89, h * 0.05, w * 0.2, 'plain', h * 0.05, '#fff'), says(g, 'САМОЛЕТНИ БИЛЕТИ', w * 0.89, h * 0.12, w * 0.2, 'plain', h * 0.05, '#fff');
  (g.fillStyle = '#8fa0ab'), g.fillRect(w * 0.01, h * 0.22, w * 0.3, h * 0.16), g.fillRect(w * 0.34, h * 0.22, w * 0.31, h * 0.16), g.fillRect(w * 0.68, h * 0.22, w * 0.31, h * 0.16);
  says(g, 'КУРИЕРСКИ ПРАТКИ', w * 0.5, h * 0.3, w * 0.28, 'plain', h * 0.055, '#2a2963'), says(g, 'ВИНАГИ В ТВОЯТА ПОСОКА!', w * 0.835, h * 0.3, w * 0.29, 'plain', h * 0.055, '#2a2963');
  (g.fillStyle = '#0f1016'), g.fillRect(w * 0.49, h * 0.42, w * 0.16, h * 0.58);
  (g.fillStyle = '#5a8fb8'); for (let k = 0; k < 8; k++) g.beginPath(), g.arc(w * (0.12 + 0.06 * (k % 4)), h * (0.6 + 0.16 * (k >> 2)), h * 0.025, 0, 7), g.fill();
  (g.fillStyle = '#63c7d8'), g.fillRect(w * 0.77, h * 0.5, w * 0.12, h * 0.16);
  (g.strokeStyle = '#4d5a94'), (g.lineWidth = 3); for (const u of [0.32, 0.66]) g.beginPath(), g.moveTo(w * u, h * 0.19), g.lineTo(w * u, h), g.stroke();
}
function ribs(g, w, h) {
  ground(g, w, h, '#7d8184'), (g.fillStyle = '#5f6366'); for (let y = 2; y < h; y += 5) g.fillRect(0, y, w, 2);
  says(g, 'ЄPFC', w * 0.5, h * 0.5, w * 0.2, 'round', h * 0.42, '#2b4a9b', 900), says(g, 'SE', w * 0.645, h * 0.5, w * 0.1, 'round', h * 0.42, '#e0662b', 900);
}
function sprayed(g, w, h) {
  ground(g, w, h, '#a3a099'), (g.fillStyle = '#87847d'); for (let y = 0; y < h; y += 8) g.fillRect(0, y, w, 2);
  g.lineJoin = 'round';
  const piece = (pts, col) => { g.beginPath(), pts.forEach(([x, y], k) => (k ? g.lineTo(w * x, h * y) : g.moveTo(w * x, h * y))), g.closePath(), (g.strokeStyle = '#c8574a'), (g.lineWidth = 16), g.stroke(), (g.strokeStyle = '#16181a'), (g.lineWidth = 7), g.stroke(), (g.fillStyle = col), g.fill(); };
  piece([[0.05, 0.42], [0.2, 0.28], [0.33, 0.4], [0.24, 0.55], [0.34, 0.9], [0.17, 0.94], [0.08, 0.7]], '#5e9fa6'), piece([[0.38, 0.3], [0.5, 0.38], [0.6, 0.28], [0.63, 0.6], [0.54, 0.93], [0.47, 0.66], [0.38, 0.92], [0.36, 0.55]], '#3c7f86'), piece([[0.68, 0.32], [0.9, 0.3], [0.97, 0.52], [0.84, 0.6], [0.95, 0.92], [0.7, 0.94], [0.75, 0.62]], '#4e7f9e');
  scribble(g, w * 0.48, h * 0.08, w * 0.42, h * 0.1, '#45393a', 3, 41);
}
function wrap(g, w, h) {
  ground(g, w, h, '#e9ebea'); ['MARRIM', 'DHE', 'DËRGOJMË', 'POROSI', 'PËR NË', 'SHQIPËRI'].forEach((t, k) => says(g, t, w / 2, h * (0.05 + k * 0.05), w * 0.9, 'plain', 12, '#2f5fae'));
  g.save(), g.translate(w * 0.4, h * 0.64), g.rotate(-Math.PI / 2), slant(g, 'Top-Post', 0, 0, h * 0.5, w * 0.36, '#24407f'), g.restore();
  (g.strokeStyle = '#e0642a'), (g.lineWidth = 6), g.beginPath(), g.moveTo(w * 0.66, h * 0.42), g.quadraticCurveTo(w * 0.95, h * 0.62, w * 0.6, h * 0.86), g.stroke(), coach(g, w * 0.3, h * 0.92, w * 0.5, '#fff');
}
function uni(g, w, h) {
  ground(g, w, h, '#2c2a68'), says(g, 'UNI', w / 2, h * 0.2, w * 0.7, 'plain', 20, '#fff'), (g.strokeStyle = '#fff'), (g.lineWidth = 2), g.beginPath(), g.ellipse(w / 2, h * 0.2, w * 0.38, h * 0.06, 0, 0, 7), g.stroke();
  (g.fillStyle = '#e8e8f0'), g.fillRect(w * 0.25, h * 0.37, w * 0.2, h * 0.07), g.fillRect(w * 0.5, h * 0.4, w * 0.25, h * 0.09), (g.fillStyle = '#5fc3d4'); for (const y of [0.56, 0.68, 0.8]) g.fillRect(w * 0.12, h * y, w * 0.76, h * 0.08);
}
function posters(g, w, h) {
  ground(g, w, h, '#26292a'), topLines(g, w * 0.3, h * 0.08, 26, '#c8332b'); (g.fillStyle = '#b9bab4'), g.fillRect(w * 0.03, h * 0.17, w * 0.42, h * 0.8), (g.fillStyle = '#4b4d4c'), g.fillRect(w * 0.05, h * 0.36, w * 0.38, h * 0.3);
  ['TIRANË   SHKODËR', 'DURRËS   LAÇ-LEZHË', 'LUSHNJË   BERAT', 'ELBASAN   KUÇOVË', 'FIER   VLORË'].forEach((t, k) => says(g, t, w * 0.24, h * (0.39 + k * 0.055), w * 0.36, 'plain', 12, '#efeee8'));
  slant(g, 'Top-Post', w * 0.24, h * 0.26, w * 0.34, 22, '#c8332b'), coach(g, w * 0.09, h * 0.75, w * 0.3, '#f2f2ee');
  (g.fillStyle = '#c79a4e'), g.fillRect(w * 0.5, h * 0.18, w * 0.3, h * 0.24), (g.fillStyle = '#5a3a24'), g.fillRect(w * 0.6, h * 0.22, w * 0.09, h * 0.2), (g.fillStyle = '#69706f'), g.fillRect(w * 0.5, h * 0.45, w * 0.2, h * 0.55), g.fillRect(w * 0.74, h * 0.45, w * 0.2, h * 0.55);
}
function palace(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#c08a5c'), f.addColorStop(0.5, '#8f5743'), f.addColorStop(1, '#45221f'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.strokeStyle = 'rgba(255,225,190,.16)'), (g.lineWidth = 2); for (let y = 0; y < h; y += 8) { g.beginPath(); for (let x = 0; x <= w; x += 8) g.lineTo(x, y + 3 * Math.sin(x / 9)); g.stroke(); }
  g.save(), g.translate(w * 0.5, h * 0.36), g.rotate(-0.05), says(g, 'Χαλκιάς', 4, 5, w * 0.88, 'brush', h * 0.5, '#4a2520'), says(g, 'Χαλκιάς', 0, 0, w * 0.88, 'brush', h * 0.5, '#fbf6ef'), (g.strokeStyle = '#fbf6ef'), (g.lineWidth = 3), g.strokeText('Χαλκιάς', 0, 0, w * 0.88), g.restore();
  says(g, 'P A L A C E', w * 0.6, h * 0.66, w * 0.6, 'plain', h * 0.14, '#f4ebe0'), says(g, 'ΑΙΘΟΥΣΑ ΕΚΔΗΛΩΣΕΩΝ', w * 0.55, h * 0.79, w * 0.66, 'plain', h * 0.075, '#eaddcf');
}
function parking(g, w, h) {
  ground(g, w, h, '#2b2c2e'); [...'PARKING '].forEach((c, k) => { const x = w * (0.008 + k * 0.125); (g.fillStyle = k > 6 ? '#dcdcd8' : '#e9ebe9'), g.fillRect(x, 2, w * 0.109, h - 4), says(g, c, x + w * 0.0545, h * 0.53, w * 0.1, 'plain', h * 0.86, '#5f93b4', 900); });
}
const upright = (word, back, col, face = 'plain') => (g, w, h) => { ground(g, w, h, back); [...word].forEach((c, k) => says(g, c, w / 2, (h * (k + 0.55)) / word.length, w * 0.9, face, Math.min(w * 0.95, (h / word.length) * 0.95), col, 900)); };
function grill(g, w, h) {
  const r = dice(21); ground(g, w, h, '#5b1f14'); for (let k = 0; k < 40; k++) (g.fillStyle = ['#d98a2f', '#e8b54a', '#8c3a1c', '#5f7a34', '#c9472c'][k % 5]), g.beginPath(), g.ellipse(w * r(), h * r(), 9 + 10 * r(), 6 + 5 * r(), r(), 0, 7), g.fill();
}
function ac(g, w, h) { ground(g, w, h, '#dedcd4'), (g.fillStyle = '#4a4d4e'), g.beginPath(), g.arc(w * 0.38, h * 0.5, h * 0.38, 0, 7), g.fill(), (g.fillStyle = '#8d9090'), g.beginPath(), g.arc(w * 0.38, h * 0.5, h * 0.12, 0, 7), g.fill(); }
const wAc = [[4.6, 4], [5.5, 4], [8.8, 4], [13.4, 4], [19.2, 4], [20.3, 4], [26.6, 4], [32.2, 4], [1.2, 3], [10.4, 3], [14.6, 3], [20.6, 3], [22, 3], [24.4, 3], [27.3, 3], [1.4, 2], [2.6, 2], [9.2, 2], [11, 2], [14.9, 2], [20.9, 2], [31, 2], [3.6, 1], [8.2, 1], [18, 1], [25.2, 1], [31, 1], [12.8, 0], [24.9, 0], [33, 0]], nAc = [[7.4, 4], [18.8, 4], [9.2, 3], [18.2, 3], [21, 3], [24.4, 3], [20.6, 2], [26, 2], [13.4, 1], [25, 0], [19.6, 0]];
const acAt = ([u, k]) => [u, 7.22 + 2.95 * k];

const offices = {
  name: 'karaiskaki-offices', at: AT, seed: 25105, style: 2, levels: 6, gf: 7.2, fh: 2.95, back: 0, first: 9, paint: STONE,
  ring: [[17.2, 41.1, 1], [24.4, 4.2, 1], [27.8, 5, 1], [28.9, 0.3, 1], [57.1, 5.9, 2], [54.1, 19.9, 2], [43, 18.6, 2], [42.4, 20.9, 2], [46.6, 28, 2], [42.7, 54.7, 0], [28.1, 54.6, 0], [29.7, 44.3, 0]],
  frames: { W: { wall: 0 }, C: { wall: 1 }, P: { wall: 2 }, N: { wall: 3 },
    // the shops stand back behind the pillars, over 3 m on the square and over 6 on Καρόλου
    shopW: { wall: 0, from: [1.5, -3.2], to: [37.6, -3.2] }, shopN: { wall: 3, from: [0, -6.19], to: [29.2, -6.19] }, endW: { wall: 0, from: [37.55, -3.2], to: [37.55, 0] }, endN: { wall: 3, from: [0.05, 0], to: [0.05, -6.19] } },
  storeys: { 0: [[37.6, 'blind']], 1: [[3.49, 'blind', { tint: 0xc9b79a }]], 2: [[4.83, 'blind', { tint: 0xc9b79a }]], 3: [[28.75, 'blind']], 4: [[14.32, 'blind']] },
  plain: [['W', 0, null, 6.45, 7.2, 0, 0xb3a28a], ['C', 0, null, 6.45, 7.2, 0, 0xc9b79a], ['P', 0, null, 6.45, 7.2, 0, 0xc9b79a], ['N', 0, null, 6.45, 7.2, 0, 0xb3a28a],
    ['shopW', 0, null, -0.8, 6.5, 0, 0x8b8379], ['shopN', 0, null, -0.8, 6.5, 0, 0x978b7c], ['endW', 0, null, -0.8, 6.5, 0, 0xb09a7e], ['endN', 0, null, -0.8, 6.5, 0, 0xd4bf9c]],
  panes: [...ribbons('W', 0.6, 37, 7.6, 1.45, 2.95, 5, 12), ...ribbons('N', 0.6, 28.1, 7.6, 1.45, 2.95, 5, 10),
    ['shopW', 0.1, 4.9, 3.6, 5.3, 0.04, BIG, OFFICE, 2], ['shopW', 10.9, 15.7, 4.9, 5.9, 0.04, BIG, OFFICE, 2], ['shopN', 22.7, 25.6, 3.6, 5.6, 0.04, BIG, OFFICE], ['shopN', 18.9, 21.7, 3.6, 5.6, 0.04, BIG, OFFICE], ['shopN', 26.5, 29, 3.6, 5.6, 0.04, BIG, OFFICE],
    ['shopN', 19, 21.7, 0.1, 2.75, 0.04, BIG, PHARMACY], ['shopN', 22.8, 25.7, 0.1, 2.75, 0.04, BIG, PHARMACY], ['shopN', 14.2, 17.2, 0, 3, 0.04, DOOR], ['shopN', 8.4, 12.6, 0.1, 2.7, 0.04, BIG, CAFE, 2], ['shopN', 2.6, 7.4, 0.1, 2.7, 0.04, BIG, CAFE, 2]],
  boxes: [
    // the ledge that the windows stand on, broken at every pillar
    ...wCols.slice(1).map((z, k) => ['W', wCols[k] + 0.4, z - 0.4, 6.42, 7.35, -0.3, 0.55, 0xc2ad8f]), ...nCols.slice(1).map((z, k) => ['N', nCols[k] + 0.4, z - 0.4, 6.42, 7.35, -0.3, 0.55, 0xc2ad8f]),
    ...wCols.map((u) => ['W', u - 0.34, u + 0.34, -0.8, 23, -0.35, 0.34, PILLAR]), ...nCols.map((u) => ['N', u - 0.34, u + 0.34, -0.8, 23, -0.35, 0.34, PILLAR]),
    ...nCols.map((u) => ['N', u - 0.37, u + 0.37, -0.8, 1.7, -0.38, 0.37, 0x77787a]), ['W', 0, 0.72, -0.8, 1.7, -0.38, 0.37, 0x77787a], ['W', 28.93, 29.67, -0.8, 2.6, -0.38, 0.37, 0x55575b], ['W', 36.88, 37.6, -0.8, 1.9, -0.38, 0.37, 0x55575b],
    ...[5.9, 11.55].map((u) => ['W', u, u + 0.72, -0.8, 2.95, -0.4, 0.38, 0x2c2a68]), ...[17.2, 22.9].map((u) => ['W', u, u + 0.84, 0.35, 3.4, -0.45, 0.44, 0xdfe2e2]),
    // joints of the blind walls in the angle
    ...[9.2, 11.7, 14.2, 16.7, 19.2, 21.4].flatMap((y) => [['C', 0, 3.49, y, y + 0.05, 0, 0.02, 0xa89a82], ['P', 0, 4.83, y, y + 0.05, 0, 0.02, 0xa89a82]]),
    // white front of the first agency, and what hangs over the pavement further on
    ['shopW', 0, 0.35, -0.8, 6.4, 0, 0.2, 0xddd8ce], ['shopN', 28.7, 29.2, -0.8, 6.4, 0, 0.2, 0x8f3f2c], ['shopN', 25.75, 26.2, -0.8, 6.4, 0, 0.12, 0xb8a88f],
    ['W', 18, 23, 4.8, 6.42, -0.3, -0.1, 0xe4e4df], ['W', 18, 23, 3.95, 4.75, -0.35, -0.15, 0x26282a], ['W', 18.7, 22, 3.45, 3.85, -0.3, -0.1, 0x3b4643], ['W', 23.65, 28.95, 4.2, 6.42, -0.3, 0.05, 0x54302a],
    ['shopW', 21.9, 27.8, -0.8, 4.4, 0, 1.6, 0x3b3d40], ['shopW', 28.1, 35.9, 3.1, 6.4, 0, 0.1, 0x2d2e30], ['shopW', 28.1, 35.9, 2.45, 3.1, 0, 0.35, 0xb9b4aa], ['shopW', 34, 35.9, -0.8, 2.45, 0, 0.2, 0xb49a78], ['W', 29.7, 36.8, 4.15, 5.35, -0.3, -0.12, 0x2b2c2e], ['W', 37, 37.5, 3, 6.1, 0.34, 0.5, 0xd9a92c],
    ['shopN', 18.6, 21.9, 2.8, 3.55, 0, 0.3, 0xc9ccc4], ['shopN', 22.6, 25.8, 2.8, 3.55, 0, 0.3, 0xc9ccc4], ['N', 17.25, 17.75, 3.1, 3.3, 0.35, 0.6, 0x2fae62], ['N', 17.4, 17.6, 2.95, 3.45, 0.35, 0.62, 0x2fae62],
    // awnings of the terrace on the roof
    ['W', 2.5, 35, 24, 24.12, -3, 0.1, 0xb9aa92], ...[3, 11, 19, 27, 34.6].map((u) => ['W', u, u + 0.1, 22.9, 24, -0.4, -0.3, 0x8f8a80]),
    ...wAc.map(acAt).map(([u, y]) => ['W', u, u + 0.85, y, y + 0.56, 0.05, 0.42, 0xdedcd4]), ...nAc.map(acAt).map(([u, y]) => ['N', u, u + 0.85, y, y + 0.56, 0.05, 0.42, 0xdedcd4]),
  ],
  floors: [['W', [[0, 0.3], [37.6, 0.3], [37.6, -3.2], [0, -3.2]], 6.44, false, SOFFIT], ['N', [[0, 0.3], [29.2, 0.3], [29.2, -6.19], [0, -6.19]], 6.46, false, SOFFIT], ['N', [[28.9, -4.7], [32.4, -4.7], [32.4, -8], [28.9, -8]], 6.47, false, SOFFIT]],
  boards: [['shopW', 0.4, 5, 2.72, 3.5, 0.24, 'sign', 0.4], ['shopN', 26.3, 28.65, 2.72, 3.5, 0.24, 'sign', 0.4], ['shopW', 0.4, 5, 0.1, 2.7, 0.05, 'agency', 0.35], ['shopN', 26.3, 28.65, 0.1, 2.7, 0.05, 'agency', 0.35],
    ['shopW', 5.2, 10.3, 0, 3.5, 0.05, 'navy', 0.3], ['shopW', 5.2, 10.3, 3.55, 5.5, 0.05, 'coaches', 0.15], ['shopW', 10.8, 15.8, 3.3, 4.85, 0.06, 'ribs', 0.15], ['shopW', 10.8, 15.8, 0, 3.28, 0.05, 'sprayed'], ['shopW', 16, 21.8, 0, 3.6, 0.05, 'posters', 0.35],
    ['W', 18.02, 22.98, 4.82, 6.4, -0.08, 'banner', 0.1], ['W', 18.02, 22.98, 3.97, 4.73, -0.12, 'red', 0.6], ['W', 18.72, 21.98, 3.47, 3.83, -0.08, 'led', 1.2], ['W', 23.67, 28.93, 4.22, 6.4, 0.07, 'palace', 0.35], ['W', 29.72, 36.78, 4.17, 5.33, -0.1, 'parking', 0.4], ['W', 37.02, 37.48, 3.02, 6.08, 0.52, 'upright', 0.4], ['shopW', 28.6, 33.6, 2.5, 3.05, 0.37, 'cars', 0.1], ['shopW', 28.3, 33.9, 0, 2.42, 0.05, 'grille'],
    ...[5.94, 11.59].map((u) => ['W', u, u + 0.64, 0.1, 2.9, 0.4, 'uni', 0.1]), ...[17.24, 22.94].map((u) => ['W', u, u + 0.76, 0.4, 3.36, 0.46, 'wrap', 0.15]),
    ['shopN', 18.65, 21.85, 2.83, 3.52, 0.32, 'farmakeio', 0.5], ['shopN', 22.65, 25.75, 2.83, 3.52, 0.32, 'pharmacy', 0.5], ['shopN', 8.4, 12.6, 2.75, 3.6, 0.06, 'grill', 0.4], ['shopN', 2.6, 7.4, 2.75, 3.6, 0.06, 'grill', 0.4], ['shopN', 13.8, 17.6, 3.1, 4.4, 0.06, 'ribs', 0.15],
    ...wAc.map(acAt).map(([u, y]) => ['W', u + 0.02, u + 0.83, y + 0.02, y + 0.54, 0.44, 'ac']), ...nAc.map(acAt).map(([u, y]) => ['N', u + 0.02, u + 0.83, y + 0.02, y + 0.54, 0.44, 'ac'])],
  pictures: within({ sign: [260, 46, excelsiorSign], agency: [190, 106, agency], navy: [281, 187, (g) => (g.scale(0.85, 0.85), navy(g, 330, 220))], coaches: [330, 124, coaches], ribs: [260, 82, ribs], sprayed: [270, 172, sprayed], posters: [310, 196, posters],
    banner: [360, 115, (g, w, h) => { ground(g, w, h, '#deded8'), topLines(g, w * 0.55, h * 0.24, 46, '#c8332b'), says(g, 'Udhetoni Me Ne', w * 0.5, h * 0.62, w * 0.6, 'plain', 25, '#4a5560'), says(g, 'Psaron 4', w * 0.8, h * 0.87, w * 0.3, 'plain', 21, '#4a5560'); }],
    red: [400, 64, (g, w, h) => (ground(g, w, h, '#26282a'), topLines(g, w * 0.52, h * 0.5, 66, '#d0342c'))], led: plate(260, 28, '#1f2a27', [['FERRY TICKETS - INTERNATIONAL', 0.55, 'plain', 17, '#4fe08a']]), palace: [340, 140, (g) => (g.scale(0.85, 0.85), palace(g, 400, 165))], parking: [460, 76, parking], upright: [40, 264, upright('PARKING', '#e2b233', '#26282a')], cars: plate(260, 30, '#b9b4aa', [['PARKING ΚΑΡΑ', 0.55, 'plain', 24, '#5c2a22']]),
    grille: [128, 64, (g, w, h) => { ground(g, w, h, '#17181a'), (g.strokeStyle = '#77797a'), (g.lineWidth = 1); for (let x = -h; x < w; x += 6) g.beginPath(), g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h), g.stroke(); (g.fillStyle = '#8b8d8d'), g.fillRect(w / 2 - 2, 0, 4, h); }],
    uni: [72, 250, uni], wrap: [76, 270, wrap], farmakeio: plate(270, 58, '#c3c8be', [['ΦΑΡΜΑΚΕΙΟ', 0.54, 'plain', 38, '#2f4a3d']]), pharmacy: plate(270, 58, '#c3c8be', [['PHARMACY', 0.54, 'plain', 38, '#2f4a3d']]), grill: [260, 50, grill], ac: [44, 30, ac] }),
  glows: [['shopW', 3, 1, 3.4, 2.6, 2.4, 1.9], ['shopW', 8, 1, 3.4, 1.8, 2, 2.6], ['shopW', 19, 1, 3.4, 2.6, 2.2, 1.7], ['shopN', 20.5, 1, 3.4, 1.8, 2.6, 2], ['shopN', 24, 1, 3.4, 1.8, 2.6, 2], ['shopN', 9, 1, 3.4, 2.8, 1.9, 1.1]],
};

// ---- the hotel with the great dark awning
const FRAME = 0x9c959a, BRICK = 0x39363b, MINT = 0xa9cfc3, sFrame = [0.95, 4.5, 8.1, 11.75], eFrame = [0.35, 5.2, 10.1, 15.2, 20.7], mFloors = [6.2, 9.1, 12, 14.9];
function crest(g, x, y, s, col) { says(g, 'M', x, y, s * 1.3, 'didot', s, col, 900); (g.fillStyle = col), g.beginPath(), g.ellipse(x, y + s * 0.2, s * 0.07, s * 0.2, 0, 0, 7), g.fill(), g.fillRect(x - s * 0.18, y + s * 0.22, s * 0.36, s * 0.05); }
/** The words on the slope of the awning, cut across into boards one before the other, because a board can only stand upright. */
const awning = (k, n) => (g, w, h) => { ground(g, w, h, '#54525b'), g.save(), g.translate(0, -k * h); const H = h * n; crest(g, w * 0.1, H * 0.48, H * 0.95, '#f3f2f0'), says(g, 'MENI', w * 0.4, H * 0.58, w * 0.3, 'didot', H * 0.6, '#f3f2f0'), says(g, 'Café', w * 0.82, H * 0.48, w * 0.3, 'lady', H * 0.8, '#f3f2f0'), g.restore(); };
function roofSign(g, w, h) { ground(g, w, h, '#e6e4e1'), crest(g, w * 0.09, h * 0.4, h * 0.7, '#77797c'), says(g, 'MENI', w * 0.09, h * 0.88, w * 0.15, 'didot', h * 0.2, '#77797c'), says(g, 'HOTEL + APARTMENTS', w * 0.58, h * 0.42, w * 0.76, 'didot', h * 0.4, '#6d6f73'), says(g, '★★★            ⚷⚷⚷⚷', w * 0.56, h * 0.76, w * 0.6, 'plain', h * 0.18, '#77797c'); }
const veins = (g, w, h) => { const r = dice(5); ground(g, w, h, '#cdcccb'); for (let k = 0; k < 34; k++) { (g.strokeStyle = `rgba(110,114,122,${0.12 + 0.3 * r()})`), (g.lineWidth = 1 + 5 * r()), g.beginPath(); const x = w * r(), y = h * r(); g.moveTo(x, y), g.quadraticCurveTo(x + 22 * r(), y + 40, x - 20 + 50 * r(), y + 70 + 40 * r()), g.stroke(); } };
const meni = {
  name: 'karaiskaki-meni', at: AT, seed: 31567, style: 2, levels: 5, gf: 6.05, fh: 2.9, back: 0, first: 9, paint: 0xd9d4cb,
  ring: [[4.4, -30.8, 2], [6.7, -30.4, 2], [8.6, -41.2, 0], [18.9, -38.9, 1], [15.6, -18, 1], [2.6, -20.2, 0]],
  frames: { E: { wall: 3 }, S: { wall: 4 } },
  storeys: { 3: [[21.16, 'blind']], 4: [[0.9, 'blind', { tint: BRICK }], [11.7, 'blind'], [13.18, 'blind', { tint: BRICK }]] },
  plain: [['E', 0, null, -0.8, 6.05, 0, 0xcdcccb], ['S', 0, null, -0.8, 6.05, 0, 0xcdcccb]],
  panes: [...mFloors.flatMap((y, k) => [['S', 0.95, 11.7, y, y + 2.45, 0.03, BALCONY, 0, 3, k + 1], ['E', 0.4, 20.7, y, y + 2.45, 0.03, BALCONY, 0, 4, k + 1]]),
    ['S', 0.4, 2.9, 1.8, 3.4, 0.05, BIG, OFFICE], ['S', 3.5, 5.7, 0.1, 3.4, 0.05, BIG, CAFE], ['S', 6.3, 9, 0.6, 3.4, 0.05, BIG, CAFE], ['S', 9.6, 12.3, 0.6, 3.4, 0.05, BIG, CAFE], ...[[0.4, 2.9], [3.5, 5.7], [6.3, 9], [9.6, 12.3]].map(([a, z]) => ['S', a, z, 3.95, 4.9, 0.05, BIG, OFFICE]),
    ['E', 1.9, 5.05, 0.6, 3.3, 0.05, BIG, CAFE, 1], ['E', 7.2, 9.6, 0.05, 3.25, 0.05, BIG, OFFICE], ['E', 11.9, 15.2, 0.3, 3.1, 0.05, BIG, CAFE, 2], ['E', 16.1, 19.2, 0.3, 3.1, 0.05, BIG, CAFE, 2], ...[[1.9, 5.05], [7.2, 9.6], [11.9, 15.2], [16.1, 19.2]].map(([a, z]) => ['E', a, z, 3.85, 4.95, 0.05, BIG, OFFICE])],
  boxes: [
    // the grid that the balconies hang in
    ...sFrame.map((u) => ['S', u - 0.13, u + 0.13, 6, 18.5, 0, 1.2, FRAME]), ...eFrame.map((u) => ['E', u - 0.13, u + 0.13, 6, 18.5, 0, 1.2, FRAME]),
    ...[...mFloors.map((y) => y - 0.2), 17.75].flatMap((y, k) => [['S', 0.82, 11.88, y, y + 0.22, 0, 1.2, FRAME], ['E', 0.22, 20.83, y, y + 0.22, 0, 1.2, FRAME], ...(k ? [['S', 0.82, 11.88, y - 0.62, y - 0.5, 0.9, 1.18, FRAME], ['E', 0.22, 20.83, y - 0.62, y - 0.5, 0.9, 1.18, FRAME], ['S', 1.08, 11.6, y - 0.5, y, 0.85, 1.0, BRICK], ['E', 0.48, 20.57, y - 0.5, y, 0.85, 1.0, BRICK]] : [])]),
    ['S', 0.82, 11.88, 18.3, 18.55, 0, 1.2, FRAME], ['E', 0.22, 20.83, 18.3, 18.55, 0, 1.2, FRAME],
    ...mFloors.flatMap((y) => [['S', 1.08, 11.6, y + 0.12, y + 1.05, 1.05, 1.09, MINT], ['E', 0.48, 20.57, y + 0.12, y + 1.05, 1.05, 1.09, MINT]]),
    ['S', 1.5, 9.8, 18.6, 20.2, -0.4, -0.2, 0xd6d4d1], ['E', 7.1, 9.7, 3.28, 3.82, 0, 0.12, 0xe2e0db], ['E', 5.7, 6.55, 2.9, 3.85, 0, 0.1, 0xdedbd2], ['E', 10.2, 11.05, 2.9, 3.85, 0, 0.1, 0xdedbd2],
    // the counters on the pavement, and the tubs at the door
    ['S', 0.6, 4.2, 0.98, 1.06, 3, 3.5, 0xb9b0a4], ['S', 5.8, 9.4, 0.98, 1.06, 3, 3.5, 0xb9b0a4], ...[0.7, 3.9, 5.9, 9.1].map((u) => ['S', u, u + 0.2, -0.3, 0.98, 3.1, 3.4, 0x6d6a6c]), ['E', 6.5, 7, -0.4, 0.8, 0.3, 0.8, 0xc9c8c6], ['E', 9.9, 10.4, -0.4, 0.8, 0.3, 0.8, 0xc9c8c6],
  ],
  sweeps: [{ path: [['S', -0.2], ['S'], ['E', 20.9]], col: 0x968e90, profile: [[0, 5.5], [2, 5.72], [2.25, 5.78], [2.25, 6], [0, 6.05]] }],
  cloths: [['S', 1, 10.7, 5.55, 3.5, 2.7, 0x48464e]], sun: true,
  boards: [['S', 1.52, 9.78, 18.62, 20.18, -0.18, 'roof', 0.7], ...[0, 1, 2, 3, 4].map((k) => ['S', 3, 9.2, 3.57 - 0.13 * k, 3.7 - 0.13 * k, 2.61 + 0.1685 * k, `cloth${k}`, 0.1]), ['E', 7.12, 9.68, 3.3, 3.8, 0.14, 'hotel', 0.5], ['E', 5.73, 6.52, 2.92, 3.83, 0.12, 'crest', 0.3], ['E', 10.23, 11.02, 2.92, 3.83, 0.12, 'crest', 0.3],
    ...[[5.2, 7.1, -0.5, 2.88], [9.75, 11.8, -0.5, 2.88], [5.2, 7.1, 3.9, 5.5], [9.75, 11.8, 3.9, 5.5], [15.3, 16, -0.5, 5.5], [19.3, 21.1, -0.5, 5.5], [0.1, 1.8, -0.5, 5.5]].map(([a, z, y, t]) => ['E', a, z, y, t, 0.03, 'veins']), ['S', 0.1, 3, -0.5, 1.75, 0.03, 'veins']],
  pictures: within({ roof: [420, 80, roofSign], ...Object.fromEntries([0, 1, 2, 3, 4].map((k) => [`cloth${k}`, [520, 11, awning(k, 5)]])), hotel: plate(180, 36, '#e2e0db', [['HOTEL + APARTMENTS', 0.36, 'didot', 16, '#55575a'], ['★★★      ⚷⚷⚷⚷', 0.76, 'plain', 11, '#55575a']]), crest: [64, 76, (g, w, h) => (ground(g, w, h, '#dedbd2'), crest(g, w / 2, h * 0.4, 48, '#4f4a45'), says(g, 'MENI', w / 2, h * 0.86, w * 0.8, 'didot', 16, '#4f4a45'))], veins: [96, 160, veins] }),
  glows: [['S', 4.5, 1.6, 3.6, 2.6, 2.1, 1.4], ['S', 9.5, 1.6, 3.6, 2.6, 2.1, 1.4], ['E', 8.4, 1.3, 3.2, 2.6, 2.1, 1.4], ['E', 15, 1.3, 3.4, 2.4, 2, 1.4]],
};

// ---- the white house of the union, with the coach office under it and its yard next door
function union(g, w, h) {
  ground(g, w, h, '#e0662a'), g.save(), g.translate(w * 0.115, h * 0.46), g.rotate(Math.PI / 4), (g.fillStyle = '#f2eee6'), g.fillRect(-h * 0.27, -h * 0.27, h * 0.54, h * 0.54), g.restore();
  // the bearded head of their badge
  (g.fillStyle = '#6a5a4c'), g.beginPath(), g.ellipse(w * 0.115, h * 0.42, h * 0.11, h * 0.15, 0, 0, 7), g.fill(), g.beginPath(), g.ellipse(w * 0.115, h * 0.56, h * 0.16, h * 0.1, 0, 0, 7), g.fill(), says(g, 'Π.Ο.Ε.-Ο.Τ.Α.', w * 0.115, h * 0.84, w * 0.18, 'plain', h * 0.12, '#f6f2ea');
  says(g, 'Π.Ο.Ε. - Ο.Τ.Α.', w * 0.61, h * 0.25, w * 0.72, 'plain', h * 0.4, '#fbf8f2', 900), (g.fillStyle = '#fbf8f2'), g.fillRect(w * 0.25, h * 0.47, w * 0.72, h * 0.035), says(g, 'ΠΑΝΕΛΛΗΝΙΑ ΟΜΟΣΠΟΝΔΙΑ ΕΡΓΑΖΟΜΕΝΩΝ', w * 0.61, h * 0.64, w * 0.72, 'plain', h * 0.17, '#fbf8f2'), says(g, 'ΟΡΓΑΝΙΣΜΩΝ ΤΟΠΙΚΗΣ ΑΥΤΟΔΙΟΙΚΗΣΗΣ', w * 0.61, h * 0.86, w * 0.72, 'plain', h * 0.17, '#fbf8f2');
}
const tourist = (g, w, h) => { ground(g, w, h, '#26282f'), slant(g, 'TOURiST SERViCE', w * 0.52, h * 0.53, w * 0.72, h * 0.78, '#f4f3f0', -0.16), (g.fillStyle = '#e0662a'); for (const x of [0.42, 0.8]) g.fillRect(w * x, h * 0.14, h * 0.12, h * 0.12); };
function bulgaria(g, w, h) {
  ground(g, w, h, '#1c1f22'); (g.fillStyle = '#3a3e40'), g.fillRect(w * 0.27, h * 0.02, w * 0.46, h * 0.24), says(g, 'АВТОБУСИ', w / 2, h * 0.09, w * 0.4, 'plain', h * 0.09, '#fff'), says(g, 'ЗА БЪЛГАРИЯ', w / 2, h * 0.19, w * 0.42, 'plain', h * 0.09, '#fff');
  for (const x of [0.13, 0.87]) says(g, 'TOURiST', w * x, h * 0.07, w * 0.2, 'plain', h * 0.06, '#fff'), says(g, 'SERViCE', w * x, h * 0.13, w * 0.2, 'plain', h * 0.06, '#fff'), says(g, 'BULGARIA', w * x, h * 0.2, w * 0.2, 'plain', h * 0.05, '#e0662a');
  (g.fillStyle = '#b8391f'), g.fillRect(0, h * 0.32, w * 0.37, h * 0.68), says(g, 'АВТОБУСИ ЗА БЪЛГАРИЯ', w * 0.185, h * 0.38, w * 0.33, 'plain', h * 0.05, '#fff'), coach(g, w * 0.05, h * 0.76, w * 0.27, '#d8dce2');
  (g.fillStyle = '#efece6'); for (const [x, y, a, b] of [[0.42, 0.45, 0.07, 0.1], [0.42, 0.62, 0.06, 0.12], [0.55, 0.42, 0.2, 0.025], [0.72, 0.52, 0.2, 0.025], [0.7, 0.58, 0.22, 0.025], [0.55, 0.7, 0.14, 0.09], [0.75, 0.72, 0.18, 0.08]]) g.fillRect(w * x, h * y, w * a, h * b);
}
const poe = {
  name: 'karaiskaki-poe', at: AT, seed: 31568, style: 2, levels: 6, gf: 4.9, fh: 2.78, back: 0, first: 9, paint: 0xe6e3dd,
  ring: [[-2.9, -43.6, 2], [6.1, -41.8, 2], [2.6, -20.2, 1], [-6.4, -21.8, 2]],
  frames: { S: { wall: 2 }, W: { wall: 3 } }, storeys: { 2: [[9.14, 'blind']], 3: [[22.08, 'blind', { tint: 0xd3b094 }]] },
  plain: [['S', 0, null, -0.8, 4.9, 0, 0xdedad2], ['W', 0, null, -0.8, 4.9, 0, 0x8f7d6c]],
  panes: [...ribbons('S', 0.85, 8.35, 5.15, 1.42, 2.78, 5, 3), ['S', 4.75, 6.3, 0, 2.55, 0.05, SHOP, OFFICE], ['S', 0.9, 4.6, 0.05, 2.55, 0.03, BIG, OFFICE]],
  boxes: [['S', 0.1, 0.85, -0.8, 19.75, 0, 0.16, 0xe6e3dd], ['S', 8.35, 9.1, -0.8, 19.75, 0, 0.16, 0xe6e3dd], ...[1, 2, 3, 4].flatMap((k) => [['S', 0.85, 8.35, 5 + 2.78 * k, 5.1 + 2.78 * k, 0, 0.1, 0xd2cec6], ['S', 0.85, 8.35, 4.42 + 2.78 * k, 4.48 + 2.78 * k, 0, 0.05, 0xb8b4ac]]),
    ['S', 0.3, 8.5, 3.4, 4.95, 0.1, 0.3, 0xc95a24], ['S', -0.1, 8.5, 2.6, 3.4, 0.1, 0.5, 0x26282f], ['S', -0.35, 0.6, -0.8, 2.6, 0, 0.45, 0x26282f], ['S', 6.4, 7.6, -0.4, 2.6, 0, 0.12, 0xd5551d],
    // the portal of the yard
    ['S', -10.3, 0.1, 4.05, 5.25, -0.1, 0.35, 0x26282f], ['S', -10.3, -9.6, -0.8, 4.05, -0.1, 0.35, 0x26282f], ['S', -0.9, 0.1, -0.8, 4.05, -0.1, 0.35, 0x26282f], ['S', -10.3, 0, 3.2, 3.3, -9, -0.1, 0x5b5d60], ['S', -9.5, -3.4, 2.4, 2.75, -5, -4.7, 0xc9491f], ['S', -9.5, -3.4, -0.4, 2.4, -5.2, -4.9, 0x3a2620]],
  rails: [['S', 1, 5, 19.75, 0.85, -0.1, 'bars', 0xcfd4d2], ['S', 5, 8.3, 19.75, 0.85, -0.1, 'bars', 0x8a6446], ['S', -3.4, -0.9, 0, 2, -4, 'bars', 0x8b8d8f]],
  boards: [['S', 0.32, 8.48, 3.42, 4.93, 0.32, 'union', 0.2], ['S', 0.02, 8.48, 2.62, 3.38, 0.52, 'tourist', 0.6], ['S', -10.1, -0.1, 4.2, 5.1, 0.37, 'tourist', 0.6], ['S', 0.9, 4.6, 0.05, 2.55, 0.05, 'bulgaria', 0.35], ['S', 0.02, 0.55, 0.2, 2.55, 0.47, 'side', 0.3]],
  pictures: within({ union: [520, 96, union], tourist: [440, 40, tourist], bulgaria: [300, 200, bulgaria], side: [46, 200, (g, w, h) => { g.save(), g.translate(w / 2, h / 2), g.rotate(-Math.PI / 2), g.translate(-h / 2, -w / 2), tourist(g, h, w), g.restore(); }] }),
  glows: [['S', 3, 1.4, 3.2, 2.4, 2.1, 1.7]],
};

// ---- the offices over the two cafés
const kFloor = [0, 1, 2, 3, 4, 5].map((k) => 5.1 + 2.75 * k);
const cafes = {
  name: 'karaiskaki-cafes', at: AT, seed: 31575, style: 2, levels: 7, gf: 5.1, fh: 2.75, back: 0, first: 9, paint: 0xdcd8d0,
  ring: [[-36, -53.9, 2], [-32.8, -56.5, 2], [-28.4, -57, 2], [-21.5, -45.8, 2], [-17.4, -45.1, 2], [-17.1, -23.3, 1], [-33.3, -25.8, 1], [-36.4, -26.8, 1], [-51.7, -53.9, 0], [-37.9, -56, 2]],
  frames: { E: { wall: 4 }, S: { wall: 5 }, C: { wall: 6 }, W: { wall: 7 }, back: { wall: 5, from: [6.4, -4.5], to: [8.7, -4.5] }, left: { wall: 5, from: [6.4, 0], to: [6.4, -4.5] }, right: { wall: 5, from: [8.7, -4.5], to: [8.7, 0] } },
  storeys: { 4: [[21.8, 'blind', { tint: 0xcfb296 }]], 5: [[16.39, 'blind']], 6: [[3.26, 'blind']], 7: [[31.12, 'blind']] },
  plain: [['E', 0, null, -0.8, 5.1, 0, 0xa8927c], ['S', 0, 6.4, -0.8, 5.1, 0, 0x4b494a], ['S', 8.7, null, -0.8, 5.1, 0, 0xcdc6b6], ['S', 6.4, 8.7, 4.6, 5.1, 0, 0xc9c5bd], ['C', 0, null, -0.8, 5.1, 0, 0x4b494a], ['W', 0, null, -0.8, 5.1, 0, 0xb5b0a7],
    ['back', 0, null, -0.8, 4.65, 0, 0x3a3836], ['left', 0, null, -0.8, 4.65, 0, 0x2f2e2f], ['right', 0, null, -0.8, 4.65, 0, 0x5a5650]],
  panes: [...ribbons('S', 0.15, 15.9, 5.95, 1.38, 2.75, 6, 5), ...ribbons('C', 0.1, 3.1, 5.95, 1.38, 2.75, 6, 1), ...ribbons('W', 0.3, 30.8, 5.95, 1.38, 2.75, 6, 10),
    ['S', 0.4, 2.9, 0.1, 2.9, 0.04, BIG, CAFE], ['S', 3.3, 5.9, 0.1, 2.9, 0.04, BIG, CAFE], ['S', 9.3, 12, 0.1, 2.75, 0.04, BIG, CAFE], ['S', 12.75, 15.6, 0.1, 2.75, 0.04, BIG, CAFE], ['C', 0.3, 2.9, 0.1, 2.9, 0.04, BIG, CAFE], ['back', 0.3, 2, 0, 2.6, 0.04, DOOR], ...[2, 8, 14, 20, 26].map((u) => ['W', u, u + 4.4, 0.1, 3, 0.04, BIG, MARKET])],
  boxes: [
    ...kFloor.flatMap((y) => [['S', 0, 16.1, y - 0.14, y + 0.08, 0, 0.14, 0xeae7e0], ['C', 0, 3.26, y - 0.14, y + 0.08, 0, 0.14, 0xeae7e0], ['W', 0, 31.12, y - 0.14, y + 0.08, 0, 0.14, 0xeae7e0], ['S', 0, 16.1, y + 0.8, y + 0.86, 0, 0.09, 0x9d978d], ...[3.1, 6.2, 9.4, 12.5].map((u) => ['S', u, u + 0.1, y + 0.08, y + 0.8, 0, 0.06, 0xb5b0a6])]),
    ['S', 15.95, 16.39, -0.8, 22.5, 0, 0.2, 0xe4e1da], ['S', 0, 16.39, 22.1, 22.6, 0, 0.18, 0xeae7e0], ['W', 0, 31.12, 22.1, 22.6, 0, 0.18, 0xeae7e0], ['C', 0, 3.26, 22.1, 22.6, 0, 0.18, 0xeae7e0],
    ['S', 0.1, 6.2, 15.55, 16.6, 0.1, 0.25, 0xd4562c], ['S', 10.5, 14.8, 15.7, 16.55, 0.1, 0.22, 0x6fbf98], ['S', 4.8, 11.2, 18.2, 19.4, 0.1, 0.35, 0x8fb5a8],
    ...[[10, 9.6], [10.6, 16.9], [6.4, 16.9], [15.2, 16.9], [12.6, 5.35], [14.3, 5.35], [15.3, 8]].map(([u, y]) => ['S', u, u + 0.85, y, y + 0.56, 0.1, 0.45, 0xdedcd4]),
    // black sheets of the café, green ones of the eating house
    ['S', 0, 6.3, 2.95, 4.65, 0, 0.35, 0x2b2a2b], ['C', 0, 3.26, 2.95, 4.65, 0, 0.35, 0x2b2a2b], ['S', 9.25, 12.1, 2.9, 4.75, 0, 0.12, 0x1f7f5c], ['S', 12.65, 15.65, 2.9, 4.75, 0, 0.12, 0x1f7f5c], ['S', 8.7, 16.1, 2.72, 2.88, 0, 0.3, 0xdcd8cf], ['S', 8.7, 9.2, -0.8, 4.75, 0, 0.1, 0xd9d3c4], ['S', 12.1, 12.65, -0.8, 4.75, 0, 0.1, 0xd9d3c4], ['S', 15.7, 16.1, -0.8, 4.75, 0, 0.22, 0xd9d3c4],
    ['S', 0, 0.3, -0.8, 2.95, 0, 0.1, 0xb9b5ae], ['S', 2.95, 3.25, -0.8, 2.95, 0, 0.1, 0x3a393a],
  ],
  floors: [['S', [[6.4, 0], [8.7, 0], [8.7, -4.5], [6.4, -4.5]], 4.62, false, 0xb5b0a7]],
  boards: [['S', 0.12, 6.18, 15.57, 16.58, 0.27, 'kentroon'], ['S', 10.52, 14.78, 15.72, 16.53, 0.24, 'green'], ['S', 4.82, 11.18, 18.22, 19.38, 0.37, 'kespy', 0.2], ['S', 3.4, 6.1, 3.3, 4.5, 0.37, 'hardy', 0.3], ['S', 0.3, 2.9, 3.1, 4.6, 0.37, 'coffee', 0.3], ['S', 11.9, 12.86, 3.3, 4.26, 0.16, 'ps', 0.4], ['S', 6.4, 9.5, 5.98, 7.3, 0.06, 'foil'], ['S', 11.7, 12.7, 6.1, 7, 0.06, 'let'], ['S', 13.6, 14.6, 6.1, 7, 0.06, 'let']],
  pictures: within({ kentroon: plate(320, 54, '#cf532b', [['ΕΝΩΣΗ ΚΕΝΤΡΩΩΝ', 0.53, 'plain', 32, '#3d3a4a']]), green: plate(300, 58, '#5fb68d', [['ΟΙΚΟΛΟΓΙΚΗ ΟΜΟΣΠΟΝΔΙΑ ΕΡΓΑΖΟΜΕΝΩΝ', 0.3, 'plain', 14, '#2b5747'], ['ΤΟΠΙΚΗΣ ΑΥΤΟΔΙΟΙΚΗΣΗΣ', 0.66, 'plain', 14, '#2b5747']]), kespy: plate(320, 58, '#a3c0b5', [['Κ Ε Σ Π Υ', 0.54, 'plain', 44, '#2f8f74']]),
    hardy: plate(200, 88, '#2b2a2b', [['HARDY', 0.42, 'didot', 42, '#dedbd4'], ['caffè italiano', 0.76, 'didot', 17, '#b9b5ad']]), coffee: [160, 92, (g, w, h) => (ground(g, w, h, '#2b2a2b'), (g.fillStyle = '#dedbd4'), g.beginPath(), g.arc(w * 0.5, h * 0.34, 17, 0, Math.PI), g.fill(), (g.strokeStyle = '#9a6b4a'), (g.lineWidth = 5), g.beginPath(), g.arc(w * 0.5, h * 0.24, 20, Math.PI, 0), g.stroke(), says(g, 'Coffee', w * 0.5, h * 0.8, w * 0.7, 'didot', 24, '#dedbd4'))],
    ps: [92, 92, (g, w, h) => { ground(g, w, h, '#1f7f5c'), (g.fillStyle = '#efece2'), g.beginPath(), g.arc(w / 2, h / 2, 44, 0, 7), g.fill(), (g.fillStyle = '#2b5a48'), g.beginPath(), g.arc(w / 2, h / 2, 39, 0, 7), g.fill(), says(g, '·PS·', w / 2, h / 2, 60, 'didot', 30, '#efece2'); }],
    foil: [220, 92, (g, w, h) => { ground(g, w, h, '#1f9a62'), (g.fillStyle = 'rgba(210,235,225,.8)'), g.beginPath(), g.moveTo(0, 0), g.lineTo(w, 0), g.lineTo(w, h * 0.2), g.lineTo(w * 0.7, h * 0.45), g.lineTo(w * 0.5, h * 0.25), g.lineTo(w * 0.2, h * 0.38), g.lineTo(0, h * 0.4), g.fill(), (g.fillStyle = '#c9cccb'), g.fillRect(w * 0.49, 0, 5, h); }], let: plate(70, 62, '#8fc4dc', [['ΕΝΟΙΚΙΑΖΕΤΑΙ', 0.18, 'plain', 10, '#b03a2c'], ['friends', 0.55, 'soft', 18, '#fff']]) }),
  glows: [['S', 3, 1.3, 3.4, 2.6, 2, 1.2], ['S', 10.6, 1.3, 3.4, 2.6, 2, 1.2], ['S', 14.2, 1.3, 3.4, 2.6, 2, 1.2]],
};

// ---- the hotel in yellow, with its green balconies
const YELLOW = 0xe6d196, TEAL = 0x2b9a8b, SALMON = 0xd9b69c, WHITE = 0xe9e6df, kRows = [0, 1, 2, 3, 4, 5].map((k) => 5 + 2.9 * k);
function courses(g, w, h) { ground(g, w, h, '#cda47f'); const r = dice(3); for (let y = 0; y < h; y += 12) { (g.fillStyle = ['#d6af8a', '#c79a74', '#d9b896'][Math.floor(3 * r())]), g.fillRect(0, y, w, 9), (g.fillStyle = '#6e4a37'), g.fillRect(0, y + 9, w, 3); } }
/** Greek-looking letters cut out of straight strokes, as they stand on the wall. */
const facade = (g, w, h) => {
  ground(g, w, h, '#e6d196'), (g.strokeStyle = 'rgba(120,100,60,.5)'), (g.lineWidth = 1); for (const y of [0.36, 0.52, 0.68, 0.84]) g.beginPath(), g.moveTo(0, h * y), g.lineTo(w, h * y), g.stroke();
  (g.strokeStyle = '#7d8f86'), (g.lineWidth = 3), g.beginPath(), g.arc(w / 2, h * 0.115, w * 0.27, 0, 7), g.stroke(), says(g, 'HC', w / 2, h * 0.118, w * 0.36, 'thin', w * 0.3, '#7d8f86');
  slant(g, 'KATERINA', w / 2, h * 0.45, w * 0.74, w * 0.145, '#6f948f', 0, 'slab'), slant(g, 'HOTEL', w / 2, h * 0.6, w * 0.7, w * 0.25, '#5b918d', 0, 'slab');
};
const pillars = (f, list) => list.map(([a, z]) => [f, a, z, -0.8, 4.55, -0.1, 0.3, 0xcda47f]);
const katerina = {
  name: 'karaiskaki-katerina', at: AT, seed: 31586, style: 2, levels: 7, gf: 5, fh: 2.9, back: 0, first: 9, paint: SALMON,
  ring: [[44.1, -33.7, 0], [40.3, -13.5, 1], [31.2, -15.2, 1], [32.7, -22.8, 1], [28.5, -23.6, 1], [30.8, -36.3, 0]],
  frames: { S: { wall: 1 }, Y: { wall: 2 }, M: { wall: 3 }, P: { wall: 4 }, sign: { wall: 1, from: [8.3, 1.2], to: [8.3, 0.2] }, signP: { wall: 4, from: [2.6, 0.2], to: [2.6, 1.2] }, turn: { wall: 1, from: [8.32, 0.2], to: [8.32, 1.2] }, turnP: { wall: 4, from: [2.58, 1.2], to: [2.58, 0.2] } },
  storeys: { 1: [[9.26, 'blind']], 2: [[7.75, 'blind', { tint: YELLOW }]], 3: [[4.28, 'blind', { tint: YELLOW }]], 4: [[12.91, 'blind']] },
  plain: [['S', 0, null, -0.8, 5, 0, 0x7a4a33], ['Y', 0, null, -0.8, 5, 0, 0x7a4a33], ['M', 0, null, -0.8, 5, 0, 0x7a4a33], ['P', 0, null, -0.8, 5, 0, 0x6b3524]],
  panes: [...kRows.flatMap((y, k) => [['S', 0.8, 7.2, y + 0.1, y + 2.6, 0.03, BALCONY, 0, 2, k + 1], ['P', 3.1, 12.6, y + 0.1, y + 2.6, 0.03, BALCONY, 0, 3, k + 1], ['P', 0.4, 2.4, y + 0.1, y + 2.7, 0.03, 2, 0, 1, k + 1]]),
    ...[[1.2, 4.2], [4.9, 8.2]].flatMap(([a, z]) => [['S', a, z, 0.5, 2.1, 0.04, BIG, CAFE], ['S', a, z, 2.8, 4.4, 0.04, BIG, CAFE]]), ['Y', 1, 6.7, 0.5, 2.1, 0.04, BIG, CAFE, 2], ['Y', 1, 6.7, 2.8, 4.4, 0.04, BIG, CAFE, 2], ['M', 0.9, 3.9, 0.5, 2.1, 0.04, BIG, CAFE], ['M', 0.9, 3.9, 2.8, 4.4, 0.04, BIG, CAFE],
    ['P', 1.1, 3, 0.4, 2.6, 0.04, BIG, CAFE], ['P', 3.7, 7.8, 0, 2.6, 0.04, BIG, CAFE, 2], ['P', 8.9, 11.4, 0.4, 2.6, 0.04, BIG, CAFE], ['P', 3.7, 7.8, 2.9, 4.4, 0.04, BIG, CAFE, 2], ['P', 1.1, 3, 2.9, 4.4, 0.04, BIG, CAFE], ['P', 8.9, 11.4, 2.9, 4.4, 0.04, BIG, CAFE]],
  boxes: [
    ...kRows.flatMap((y) => [['S', 0.55, 7.4, y - 0.16, y + 0.18, 0, 1.25, WHITE], ['P', 2.9, 12.75, y - 0.16, y + 0.18, 0, 1.25, WHITE], ['S', 0.55, 0.75, y + 0.18, y + 1.05, 0, 1.25, WHITE], ['P', 12.55, 12.75, y + 0.18, y + 1.05, 0, 1.25, WHITE], ['S', 7.32, 7.4, y + 0.18, y + 1.15, 0, 1.25, TEAL], ['P', 2.9, 2.98, y + 0.18, y + 1.15, 0, 1.25, TEAL],
      ['S', 0.75, 7.4, y + 1.05, y + 1.13, 1.16, 1.24, TEAL], ['P', 2.9, 12.55, y + 1.05, y + 1.13, 1.16, 1.24, TEAL], ['S', 3.97, 4.01, y + 0.18, y + 1.7, 0, 0.9, 0x86c9bb], ...[6.1, 9.3].map((u) => ['P', u, u + 0.04, y + 0.18, y + 1.7, 0, 0.9, 0x86c9bb])]),
    ['S', 0.55, 7.4, 22.3, 22.5, 0, 1.1, WHITE], ['P', 2.9, 12.75, 22.3, 22.5, 0, 1.1, WHITE], ['Y', 0, 0.35, 5, 22.9, 0, 0.12, 0xf0ede6], ['Y', 7.4, 7.75, 5, 22.9, 0, 0.12, 0xf0ede6], ['M', 0, 0.35, 5, 22.9, 0, 0.12, 0xf0ede6], ['M', 3.95, 4.28, 5, 22.9, 0, 0.12, 0xf0ede6],
    // brown canopy in the angle of the two wings
    ['Y', 0, 7.75, 4.55, 5, 0, 0.7, 0x6d2f25], ['M', 0, 4.28, 4.55, 5, 0, 0.7, 0x6d2f25], ['S', 0, 9.26, 4.55, 5, 0, 0.3, 0xd9c2a2], ['P', 0, 12.91, 4.55, 5, 0, 0.3, 0xd9c2a2],
    ...pillars('S', [[0, 1.05], [4.25, 4.85], [8.3, 9.26]]), ...pillars('P', [[0, 1], [3.05, 3.6], [7.9, 8.8], [11.5, 12.91]]), ...pillars('Y', [[6.9, 7.75], [0, 0.8]]), ...pillars('M', [[0, 0.75], [4, 4.28]]),
    ...[['S', 1.15, 4.2], ['S', 4.9, 8.25], ['Y', 0.85, 6.85], ['M', 0.8, 3.95]].map(([f, a, z]) => [f, a, z, 2.1, 2.75, 0, 0.32, 0xd8b98c]),
    ['P', 4, 7, 2.6, 2.95, 0, 0.12, 0x5a2a1d],
  ],
  rails: kRows.flatMap((y) => [['S', 0.75, 7.4, y + 0.18, 0.95, 1.2, 'bars', TEAL], ['P', 2.9, 12.55, y + 0.18, 0.95, 1.2, 'bars', TEAL]]),
  hedges: [['S', 1.2, 8.2, 0.9, 0.7], ['P', 1.2, 3, 0.8, 0.9], ['P', 8.9, 11.4, 0.8, 0.9], ['Y', 0.9, 6.8, 1, 0.8], ['M', 0.9, 3.8, 1, 0.8]],
  boards: [['Y', 0.35, 7.4, 5.05, 22.6, 0.05, 'facadeWide', 0.05], ['M', 0.35, 3.95, 5.05, 22.6, 0.05, 'facade', 0.05], ['S', 1.17, 4.18, 2.12, 2.73, 0.34, 'name', 0.6], ['S', 4.92, 8.23, 2.12, 2.73, 0.34, 'lobby', 0.6], ['Y', 0.9, 3.8, 2.12, 2.73, 0.34, 'name', 0.6], ['Y', 3.9, 6.8, 2.12, 2.73, 0.34, 'name', 0.6], ['M', 0.82, 3.93, 2.12, 2.73, 0.34, 'name', 0.6], ['P', 4.02, 6.98, 2.62, 2.93, 0.14, 'brown', 0.6],
    ...[['S', 0, 1.05], ['S', 4.25, 4.85], ['S', 8.3, 9.26], ['P', 0, 1], ['P', 3.05, 3.6], ['P', 7.9, 8.8], ['P', 11.5, 12.91], ['Y', 6.9, 7.75], ['Y', 0, 0.8], ['M', 0, 0.75]].map(([f, a, z]) => [f, a, z, -0.4, 4.5, 0.32, 'courses']),
    ['sign', 0, 1, 6.2, 18.5, 0.02, 'down', 0.9], ['turn', 0, 1, 6.2, 18.5, 0.02, 'down', 0.9], ['signP', 0, 1, 6.2, 18.5, 0.02, 'down', 0.9], ['turnP', 0, 1, 6.2, 18.5, 0.02, 'down', 0.9]],
  pictures: within({ facade: [130, 480, facade], facadeWide: [180, 440, facade], name: plate(220, 44, '#d8b98c', [['Hotel Katerina', 0.54, 'didot', 27, '#5a2417']]), lobby: plate(220, 44, '#d8b98c', [['Café - Lobby', 0.54, 'didot', 29, '#5a2417']]), brown: plate(200, 24, '#5a2a1d', [['HOTEL KATERINA', 0.55, 'didot', 17, '#e2c9a4']]), courses: [40, 192, courses],
    down: [34, 420, (g, w, h) => { ground(g, w, h, '#e8efec'), [...'HOTEL KATERINA'].forEach((c, k) => (says(g, c, w / 2, (h * (k + 0.52)) / 14, w * 0.8, 'slab', 25, '#2b8f82'), (g.fillStyle = '#8aa39e'), g.fillRect(0, (h * k) / 14 - 1, w, 2))); }] }),
  glows: [['S', 4.6, 1.3, 3.6, 2.8, 2, 1.1], ['Y', 3.8, 1.3, 3.6, 2.8, 2, 1.1], ['P', 6, 1.3, 3.4, 2.6, 1.8, 1]],
};

// ---- the theatre
const SLATE = 0x4d4f54;
function revue(g, w, h) {
  const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#3d1216'), f.addColorStop(0.25, '#7a1a1e'), f.addColorStop(1, '#8c1f22'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  const r = dice(17); for (let x = 3; x < w; x += 9) for (let y = 3 * r(); y < h; y += 6) (g.fillStyle = `rgba(232,150,60,${0.55 * r()})`), g.fillRect(x, y, 2, 3);
  const plume = (x, y, a, l, wide, col) => {
    const dx = Math.cos(a), dy = -Math.sin(a), side = dx < 0 ? -1 : 1, X = x + dx * l * 1.2, Y = y + dy * l, tip = [X + side * l * 0.16, Y + l * 0.2], half = (k) => [x + dx * l * 0.75 - dy * wide * k, y + dy * l * 0.85 + dx * wide * k];
    (g.fillStyle = col), g.beginPath(), g.moveTo(x, y), g.quadraticCurveTo(...half(1), X, Y), g.quadraticCurveTo(X + side * wide, Y, ...tip), g.quadraticCurveTo(...half(-1), x, y), g.fill();
    (g.strokeStyle = 'rgba(150,96,10,.35)'), (g.lineWidth = 0.8), g.beginPath(), g.moveTo(x, y), g.quadraticCurveTo(x + dx * l * 0.7, y + dy * l * 0.85, X, Y), g.stroke();
  };
  const fan = (x, y, s, from, to, cols) => { for (let ringed = 0; ringed < 3; ringed++) for (let k = 0; k < 15; k++) plume(x, y, from + ((to - from) * (k + 0.6 * r())) / 15, s * (1 - 0.24 * ringed) * (0.85 + 0.25 * r()), s * 0.13, cols[Math.floor(r() * cols.length)]); };
  const gold = ['#f2cf28', '#f8df58', '#e6b41c', '#fae98c', '#eec321'];
  // where the players stand there is only the gold of their costumes
  const sequins = (x, wide) => { for (let k = 0; k < 420; k++) (g.fillStyle = ['#c79a35', '#e8cf7a', '#a87a22', '#f3e3a4'][k % 4]), g.fillRect(x + wide * r(), h * (0.72 + 0.28 * r()), 3, 2.4); };
  sequins(w * 0.21, w * 0.56), fan(w * 0.72, h * 0.85, h * 0.66, 0.5, 2.7, gold), fan(w * 0.5, h * 1.02, h * 0.55, 0.4, 2.8, ['#d98a2a', ...gold]), fan(w * 0.61, h * 1.1, h * 0.55, 0.4, 2.8, gold), fan(w * 0.29, h * 0.78, h * 0.74, 0.05, 3.1, gold), fan(w * 0.29, h * 0.5, h * 0.42, 0.9, 2.2, ['#f3f1ea', '#dcd8cc', '#fbfaf5']);
  g.save(), g.translate(w * 0.56, h * 0.2), g.rotate(-0.03), (g.lineWidth = 6), (g.strokeStyle = '#4a1014'), (g.lineJoin = 'round'), says(g, 'η Κυρία Επιθεώρηση', 0, 0, w * 0.46, 'brush', h * 0.3, '#fbf8ee'), g.strokeText('η Κυρία Επιθεώρηση', 0, 0, w * 0.46), g.fillText('η Κυρία Επιθεώρηση', 0, 0, w * 0.46), g.restore();
}
function playbill(g, w, h) { ground(g, w, h, '#4a2a1a'); const r = dice(8); for (let k = 0; k < 40; k++) (g.fillStyle = ['#e3b84a', '#c98a2c', '#f0dc9a'][k % 3]), g.fillRect(w * r(), h * r() * 0.6, 5 + 10 * r(), 3 + 7 * r()); says(g, 'η Κυρία', w / 2, h * 0.72, w * 0.8, 'brush', h * 0.12, '#f6efdc'), says(g, 'Επιθεώρηση', w / 2, h * 0.86, w * 0.86, 'brush', h * 0.12, '#f6efdc'); }
const mesh = (g, w, h) => { ground(g, w, h, '#1b1c1f'), (g.strokeStyle = '#55585c'), (g.lineWidth = 1); for (let x = 0; x < w; x += 5) g.beginPath(), g.moveTo(x, 0), g.lineTo(x, h), g.stroke(); for (let y = 0; y < h; y += 5) g.beginPath(), g.moveTo(0, y), g.lineTo(w, y), g.stroke(); };
const vempo = {
  name: 'karaiskaki-vempo', at: AT, seed: 31585, style: 2, levels: 2, gf: 4.6, fh: 4.1, back: 0, first: 9, paint: 0x8c8a86,
  ring: [[44.1, -33.7, 2], [46.1, -33.6, 2], [46.6, -39.1, 2], [50.3, -38.9, 2], [51.1, -42.4, 1], [65.4, -43.5, 2], [63.9, -35.4, 2], [67.9, -34.8, 0], [63.9, -8, 1], [40.3, -13.5, 0]],
  frames: { S: { wall: 8 }, N: { wall: 4 } }, storeys: { 4: [[14.34, 'blind']], 8: [[24.23, 'blind', { tint: SLATE }]] },
  plain: [['S', 0, null, -0.8, 4.6, 0, SLATE], ['N', 0, null, -0.8, 4.6, 0, 0x8c8a86]],
  panes: [['S', 5.3, 7.3, 0.35, 2.7, 0.03, SHOP, CAFE], ['S', 10.8, 14.2, 0.35, 3, 0.03, BIG, CAFE, 2], ['S', 14.6, 16.2, 1.5, 3, 0.03, BIG, OFFICE]],
  boxes: [['S', 0.2, 23.9, 4.72, 9.62, 0, 0.3, 0x3a1416], ['S', 0.1, 24, 9.62, 9.78, 0, 0.36, 0xb9bcbe], ['S', 4.4, 18.8, 4.05, 4.72, 0, 1.3, 0x77787b], ['S', 5.6, 16.8, 9.78, 11.85, -0.9, -0.7, 0x34363a], ['S', 6.6, 15.8, 11.85, 12.3, -0.9, -0.7, 0x34363a], ...[6.6, 8.6, 11, 13.4, 15.6].map((u) => ['S', u, u + 0.06, 12.3, 13.4, -0.85, -0.79, 0xb9bcbe]),
    ['S', 5.1, 7.6, -0.8, 0.3, 0, 0.7, 0xb9b4ab], ['S', 10.5, 14.5, -0.8, 0.3, 0, 0.7, 0xb9b4ab], ['S', 0.05, 0.3, -0.8, 4.7, 0, 0.2, 0x8a8c8e], ['S', 0.55, 1.2, -0.4, 4.4, 0, 0.12, 0x3a3c40]],
  boards: [['S', 0.22, 23.88, 4.74, 9.6, 0.32, 'revue', 0.35], ['S', 6.3, 16.2, 10.6, 11.7, -0.68, 'roof', 0.9], ['S', 4.45, 18.75, 4.08, 4.7, 1.32, 'canopy', 0.1], ['S', 1.7, 3.7, 0, 2.7, 0.03, 'mesh'], ['S', 3.95, 5, 1.1, 2.75, 0.05, 'playbill', 0.3], ['S', 7.7, 8.5, 1.3, 2.9, 0.05, 'children', 0.3], ['S', 16.5, 17.4, 1.8, 2.9, 0.05, 'playbill', 0.3], ['S', 17.8, 20, 0, 2.9, 0.03, 'mesh'], ['S', 20.8, 22.2, 0, 2.8, 0.03, 'mesh'], ['S', 0.6, 1.15, 0.3, 4.2, 0.14, 'down', 0.3], ['S', 22.7, 23.2, 1.2, 3.6, 0.05, 'down', 0.3]],
  pictures: within({ revue: [560, 115, (g) => (g.scale(0.8, 0.8), revue(g, 700, 144))], roof: plate(440, 49, '#34363a', [['ΘΕΑΤΡΟ   ΒΕΜΠΟ', 0.55, 'plain', 48, '#f1f0ec']]), canopy: plate(420, 18, '#77787b', [['ΘΕΑΤΡΟ   ΒΕΜΠΟ', 0.56, 'plain', 18, '#8f9093']]), mesh: [100, 110, mesh], playbill: [80, 126, playbill], children: plate(64, 128, '#4aa3b8', [['ΘΕΑΤΡΟ', 0.78, 'plain', 13, '#fff'], ['ΒΕΜΠΟ', 0.89, 'plain', 13, '#fff'], ['✿', 0.4, 'plain', 34, '#e8643c']]), down: [34, 240, upright('ΘΕΑΤΡΟ ΒΕΜΠΟ', '#3a3c40', '#e9e8e4')] }),
  glows: [['S', 6.3, 1.4, 3, 2.6, 2, 1.3], ['S', 12.5, 1.4, 3.6, 2.8, 2.1, 1.3]],
};

export const PORTRAITS = { '13_22': { 25105: offices, 31567: meni, 31568: poe, 31575: cafes, 31586: katerina, 31585: vempo } };
