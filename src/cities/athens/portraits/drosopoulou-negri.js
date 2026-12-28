// Ιωάννου Δροσοπούλου with Φωκίωνος Νέγρη. Measured on Mapillary 1015520463164007, 773753471112889, 1766811720425252, 1641804186295118, 3178289059146937, 977965970221850, 627504129363168 (June 2023),
// 828008968609462, 1169912713570577 (July 2022), and on 342696477789114, 459114965895552, 146976051120719, 106883828542819 (March 2022) for the houses that later pictures miss.
// The map gives the locksmith's bay to the brown house; the photos show it under the cream one, so the party wall stands 3.8 m further west here. The map has two storeys on the promenade where seven stand.
import { BAKERY, BIG, CAFE, DOOR, MARKET, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [4, -2814];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const scrawl = (g, x, y, w, h, col, seed, wide = 3) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = wide), g.beginPath(), g.moveTo(x, y + h * r()); for (let k = 1; k < 12; k++) g.quadraticCurveTo(x + (w * (k - r())) / 12, y + h * r(), x + (w * k) / 12, y + h * r()); g.stroke(); };
const pin = (g, x, y, r) => { (g.fillStyle = '#c3142d'), g.beginPath(), g.arc(x, y, r, Math.PI * 0.85, Math.PI * 2.15), g.lineTo(x, y + r * 2), g.closePath(), g.fill(), (g.fillStyle = '#fff'), g.beginPath(), g.arc(x, y, r * 0.66, 0, 7), g.fill(), says(g, 'K', x, y + 1, r, 'plain', r * 1.05, '#c3142d', 800); };
function kiosky(g, w, h) {
  ground(g, w, h, '#eef0f2'), pin(g, w * 0.1, h * 0.27, h * 0.19);
  says(g, "KIOSKY'S", w * 0.59, h * 0.38, w * 0.74, 'plain', h * 0.4, '#c3142d', 900), says(g, 'καθημερινές αγορές, υπηρεσίες...', w * 0.56, h * 0.69, w * 0.7, 'plain', h * 0.13, '#8f2436', 600);
}
function kioskyEnd(g, w, h) {
  ground(g, w, h, '#eef0f2'); for (let k = 0; k < 2; k++) (g.fillStyle = '#c3142d'), g.fillRect(w * 0.08, h * (0.24 + 0.2 * k), w * 0.5, h * 0.12), scrawl(g, w * 0.1, h * (0.26 + 0.2 * k), w * 0.46, h * 0.07, '#eef0f2', 5 + k, 2);
  says(g, '...ένα βήμα μπροστά', w * 0.34, h * 0.72, w * 0.5, 'plain', h * 0.08, '#8f2436', 500), (g.fillStyle = '#c3142d'), g.beginPath(), g.arc(w * 0.8, h * 0.42, h * 0.2, 0, 7), g.fill(), (g.fillStyle = '#fff'), g.beginPath(), g.arc(w * 0.8, h * 0.42, h * 0.13, 0, 7), g.fill(), says(g, 'K', w * 0.8, h * 0.43, 60, 'plain', h * 0.2, '#c3142d', 800);
}
function tattoo(g, w, h) {
  ground(g, w, h, '#17181a'); for (let k = 0; k < 9; k++) (g.fillStyle = '#b9b8b2'), g.fillRect(w * (0.05 + 0.1 * k), h * 0.09, w * 0.035, h * 0.2);
  says(g, 'TATTOO Studio', w * 0.62, h * 0.045, w * 0.7, 'slab', h * 0.05, '#cfcdc6');
  (g.fillStyle = '#0c0d0e'), g.fillRect(0, h * 0.31, w, h * 0.36), says(g, 'TATTOO', w * 0.2, h * 0.39, w * 0.32, 'slab', h * 0.05, '#e4e2da'), says(g, 'STUDIO', w * 0.8, h * 0.39, w * 0.32, 'slab', h * 0.05, '#e4e2da');
  (g.fillStyle = '#b9b7ae'), g.beginPath(), g.arc(w * 0.5, h * 0.39, w * 0.1, 0, 7), g.fill(), says(g, 'BW', w * 0.5, h * 0.392, w * 0.16, 'slab', h * 0.05, '#17181a');
  says(g, 'PIERCING', w * 0.5, h * 0.615, w * 0.92, 'plain', h * 0.085, '#e9e8e4', 800);
  const f = g.createLinearGradient(0, h * 0.6, w, h); f.addColorStop(0, '#3e4648'), f.addColorStop(1, '#1b1f21'), (g.fillStyle = f), g.fillRect(6, h * 0.68, w - 12, h * 0.29); (g.fillStyle = '#6d7270'), g.fillRect(w * 0.35, h * 0.78, w * 0.4, 4), g.fillRect(w * 0.35, h * 0.87, w * 0.4, 4), g.fillRect(w * 0.27, h * 0.68, 4, h * 0.29);
}
const ink = (g, w, h) => { ground(g, w, h, '#26272a'); for (let k = 0; k < 9; k++) scrawl(g, 3, (h * k) / 9, w - 6, h / 9, ['#a9a7a2', '#77757a', '#8c4a50'][k % 3], 31 + k, 2); };
const roller = (tags) => (g, w, h) => { ground(g, w, h, '#8f8b85'); (g.fillStyle = '#6a6762'); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2); if (tags) scrawl(g, 8, h * 0.18, w - 16, h * 0.2, '#3b3a40', 7, 4), scrawl(g, 12, h * 0.42, w - 30, h * 0.18, '#d6d6d4', 11, 4), scrawl(g, 14, h * 0.68, w - 40, h * 0.18, '#23242a', 19, 5); };
const stripes = (g, w, h) => { ground(g, w, h, '#d9d8d3'); (g.fillStyle = '#3a3b3f'); for (let x = 0; x < w; x += 30) g.fillRect(x, 0, 15, h); };
function sofas(g, w, h) { ground(g, w, h, '#b3262c'); (g.fillStyle = '#1d2c56'), g.beginPath(), g.moveTo(0, 0), g.lineTo(w * 0.36, 0), g.lineTo(w * 0.26, h), g.lineTo(0, h), g.fill(); (g.strokeStyle = '#eef0f2'), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * 0.03, h * 0.6), g.lineTo(w * 0.12, h * 0.2), g.lineTo(w * 0.21, h * 0.6), g.moveTo(w * 0.07, h * 0.5), g.lineTo(w * 0.07, h * 0.85), g.lineTo(w * 0.17, h * 0.85), g.lineTo(w * 0.17, h * 0.5), g.stroke(), says(g, 'sofos', w * 0.68, h * 0.48, w * 0.4, 'round', h * 0.55, '#f3eeee'); }

const CREAM = 0xd9c7a2, DARK = 0x2a2b2c, IRON = 0x4a4640, FIR = 0x2c5648;
const cream = {
  name: 'drosopoulou-negri cream', at: AT, seed: 19397, levels: 7, gf: 5.6, fh: 3, back: 0, first: 1, sun: true, paint: CREAM, slab: [0.24, 0xd5cbb4], flats: { rail: 'bars', iron: IRON, cloth: FIR, stripes: false },
  ring: [[-0.8, -18.3, 1], [-2.1, -10.9, 1], [-6.04, -4.49, 1], [-15.63, 2.9, 0], [-22.2, -4.7, 2], [-21.3, -22.1, 0]],
  frames: { E: { wall: 0 }, C: { wall: 1 }, S: { wall: 2 } },
  storeys: { 0: [[7.51, 'flats']], 1: [[2.3, 'flats'], [4.3, 'blind'], [7.52, 'flats']], 2: [[6.2, 'flats', { cloth: false }], [9.2, 'blind'], [12.11, 'flats']] },
  plain: [['S', 0, 3.8, -0.8, 5.6, 0, 0x4a4643], ['S', 3.8, 7.1, -0.8, 5.6, 0, DARK], ['S', 7.1, null, -0.8, 5.6, 0, 0xe2e0da], ['C', 0, 3.3, -0.8, 5.6, 0, 0xe2e0da], ['C', 3.3, null, -0.8, 5.6, 0, 0x55575a], ['E', 0, null, -0.8, 5.6, 0, 0x3a3a3b]],
  panes: [['S', 7.45, 9.9, 0, 2.95, 0.05, BIG, MARKET], ['S', 10.45, 11.95, 0, 2.95, 0.05, BIG, MARKET], ['C', 0.3, 3.1, 0, 2.95, 0.05, BIG, MARKET], ['C', 3.6, 6.6, 0, 2.7, 0.05, BIG, SMALL], ['C', 3.6, 6.6, 3.5, 5.3, 0.05, SHOP, SMALL, 2], ['E', 0.3, 3, 0, 2.7, 0.05, BIG, SMALL], ['E', 0.3, 3, 3.6, 5.3, 0.05, SHOP, SMALL, 2], ['E', 4.4, 6.9, 0, 2.9, 0.05, DOOR]],
  boxes: [['S', 0.12, 0.82, 0, 2.7, 0, 0.06, 0xb3202c], ['S', 3.05, 3.75, -0.8, 4.2, 0, 0.12, 0x35363a], ['C', 3.6, 6.6, 2.75, 3.45, 0, 0.1, 0x5f7370], ['C', 6.8, 7.4, -0.8, 5.5, 0, 0.12, 0x1f1f20], ['E', 3.2, 3.45, -0.8, 5.5, 0, 0.1, 0x1f1f20], ['S', 2.8, 3.6, 4.7, 5.3, 0, 0.4, 0xd6d6d0],
    ['S', 0, 12.1, 23.45, 23.7, 0, 0.9, 0xd5cbb4], ['C', 0, 7.5, 23.46, 23.69, 0, 0.9, 0xd5cbb4], ['E', 0, 7.5, 23.45, 23.7, 0, 0.9, 0xd5cbb4]],
  cloths: [['S', 3.85, 7.05, 3.25, 1.5, 0.5, 0x6a6b6d], ['S', 7.15, 12.05, 3.2, 1.6, 0.5, 0x8a8a88], ['C', 0.1, 3.2, 3.2, 1.2, 0.5, 0x8a8a88], ['C', 0.1, 2.2, 8.4, 1.5, 1.2, FIR], ['C', 4.4, 7.4, 8.4, 1.5, 1.2, FIR], ['S', 9.3, 12, 8.4, 1.5, 1.1, 0x5f7d70], ['S', 9.3, 12, 17.4, 1.5, 0.9, 0x3f7f63], ['E', 0.3, 7.2, 8.4, 1.5, 1.2, FIR]],
  boards: [['S', 7.12, 12.08, 3.25, 5.4, 0.12, 'dn kiosky', 0.35], ['C', 0.03, 3.25, 3.25, 5.4, 0.12, 'dn kiosky end', 0.3], ['S', 3.82, 6.6, 0, 5.5, 0.06, 'dn tattoo', 0.08], ['S', 6.6, 7.1, 0, 5.5, 0.08, 'dn ink'], ['S', 0.95, 2.95, 0, 2.85, 0.06, 'dn roller'], ['S', 0.1, 2.75, 3.1, 4, 0.14, 'dn keys', 0.1], ['S', 0.6, 2.6, 4.2, 5.4, 0.08, 'dn screen'],
    ['S', 7.15, 12.05, 2.75, 3.15, 0, 'dn stripes', 0, 'cloth'], ['S', 3.85, 7.05, 2.8, 3.2, 0, 'dn stripes', 0, 'cloth'], ['E', 0.2, 3.1, 2.8, 3.45, 0.12, 'dn sofas', 0.25], ['E', 3.55, 4.1, 2, 3.4, 0.1, 'dn js', 0.1]],
  pictures: { 'dn kiosky': [560, 243, kiosky], 'dn kiosky end': [322, 215, kioskyEnd], 'dn tattoo': [278, 550, tattoo], 'dn ink': [50, 400, ink], 'dn roller': [200, 285, roller(true)], 'dn keys': plate(265, 90, '#27418c', [['ΚΛΕΙΔΑΡΑΣ', 0.36, 'slab', 40, '#f2efe6'], ['▬▬▬ ▬▬▬▬ ▬▬▬', 0.76, 'plain', 19, '#e98a4a']]), 'dn screen': plate(120, 72, '#b08a3a', [['▬▬▬▬', 0.4, 'plain', 12, '#8f6d28']]), 'dn stripes': [480, 40, stripes], 'dn sofas': [320, 72, sofas], 'dn js': plate(56, 140, '#c9c9c4', [['JS', 0.45, 'plain', 30, '#3d3d3f']]) },
  street: [['clear', 'S', 6.6, 2.1, 1.8, 'tree'], ['scooter', 'S', 5.2, 1.9, 60], ['scooter', 'S', 9, 1.9, 60]],
  rails: [['S', 4.4, 6.4, -0.1, 0.75, 2.5, 'bars', 0x77766f], ['S', 7.8, 9.6, -0.1, 0.75, 2.5, 'bars', 0x77766f]],
  glows: [['S', 9.6, 1.3, 2.8, 3, 2, 1.4], ['C', 1.6, 1.2, 2.8, 1.8, 2, 1.2]],
};

const oven = (g, x, y, s) => { (g.fillStyle = '#1d1a19'), g.beginPath(), g.moveTo(x - s, y), g.lineTo(x, y - s * 0.7), g.lineTo(x + s, y), g.lineTo(x + s * 0.78, y), g.lineTo(x + s * 0.78, y + s * 0.9), g.lineTo(x - s * 0.78, y + s * 0.9), g.lineTo(x - s * 0.78, y), g.fill(), g.fillRect(x + s * 0.4, y - s * 0.75, s * 0.2, s * 0.5), says(g, 'σπιτική', x, y + s * 0.18, s * 1.4, 'brush', s * 0.42, '#f0602c'), says(g, 'κουζίνα', x, y + s * 0.55, s * 1.4, 'brush', s * 0.42, '#f0602c'); };
function kitchen(g, w, h) {
  ground(g, w, h, '#e9501c'), (g.fillStyle = '#1d1a19'), g.fillRect(0, h * 0.72, w, h * 0.28), says(g, 'Κάθε μέρα στο πιάτο σας...', w * 0.16, h * 0.86, w * 0.28, 'plain', h * 0.15, '#f3ece4', 600), says(g, 'φρεσκομαγειρεμένα', w * 0.7, h * 0.86, w * 0.2, 'plain', h * 0.15, '#f3ece4', 600);
  says(g, 'σπιτική', w * 0.24, h * 0.36, w * 0.2, 'brush', h * 0.36, '#c23c10'), says(g, 'κουζίνα', w * 0.66, h * 0.36, w * 0.2, 'brush', h * 0.36, '#c23c10'), oven(g, w * 0.44, h * 0.42, h * 0.52), oven(g, w * 0.92, h * 0.42, h * 0.52);
}
function wild(g, w, h) { ground(g, w, h, '#b9b5ac'), (g.fillStyle = '#cbc8c0'), g.fillRect(5, 5, w - 10, h - 10); for (let k = 0; k < 5; k++) (g.strokeStyle = '#5a5955'), (g.lineWidth = 1.5), g.beginPath(), g.arc(24 + 15 * (k % 3), h * (0.32 + 0.16 * (k % 3)), 9, 0, 7), g.stroke(); scrawl(g, 74, h * 0.2, 50, h * 0.55, '#6d6b66', 3, 1.5), says(g, 'WILDFLOWER', w * 0.68, h * 0.54, w * 0.52, 'plain', h * 0.38, '#2c2b2a', 600); }
function golden(g, w, h) { ground(g, w, h, '#b08a26'); const r = dice(23); (g.strokeStyle = '#8b6a16'), (g.lineWidth = 3); for (let y = 0; y < 5; y++) for (let x = 0; x < 6; x++) g.beginPath(), g.arc(w * (0.08 + 0.17 * x), h * (0.14 + 0.19 * y), 8, 0, 5), g.stroke(); for (let k = 0; k < 6; k++) (g.fillStyle = k % 2 ? '#d8d6cc' : '#e3bd58'), g.beginPath(), g.ellipse(w * (0.12 + 0.76 * r()), h * (0.3 + 0.55 * r()), 20, 9, r() * 3, 0, 7), g.fill(); (g.fillStyle = '#57430f'), g.fillRect(w / 2 - 2, 0, 4, h), g.fillRect(0, 0, w, 6); }
const lessons = (g, w, h) => { ground(g, w, h, '#d9cf9f'); ['ΜΑΘΗΜΑΤΙΚΑ', 'ΦΥΣΙΚΗ', 'ΑΡΧΑΙΑ', 'ΕΚΘΕΣΗ', 'ΒΙΟΛΟΓΙΑ', 'ΧΗΜΕΙΑ'].forEach((t, k) => says(g, t, w / 2, h * (0.09 + 0.165 * k), w * 0.88, 'plain', h * 0.095, '#33302a', 800)); };
const upright = (g, w, h) => { ground(g, w, h, '#d9a92c'); [...'ΑΞΟΝΑΣ'].forEach((c, k) => says(g, c, w / 2, h * (0.1 + 0.16 * k), w * 0.8, 'plain', h * 0.14, '#2b2622', 800)); };

const BROWN = 0xa08a74, STONE = 0xb3aca0, CYAN = 0x35b7bd;
const F4 = [0, 1, 2, 3];
const brown = {
  name: 'drosopoulou-negri brown', at: AT, seed: 19396, levels: 6, gf: 3.9, fh: 3.05, back: 1, first: 1, sun: true, paint: BROWN, slab: [0.24, 0x9b8672], flats: { rail: 'ornate', iron: 0x33453c, cloth: false },
  ring: [[-15.63, 2.9, 1], [-22.34, 7.98, 1], [-24.49, 8.51, 1], [-34.6, 6.9, 0], [-32.6, -4.8, 2], [-22.2, -4.7, 0]],
  frames: { N: { wall: 0 }, C: { wall: 1 }, W: { wall: 2 } },
  storeys: { 0: [[2.9, 'flats'], [4.1, 'blind'], [7.7, 'flats'], [8.42, 'blind']], 1: [[2.21, 'flats']], 2: [[3.4, 'flats'], [6.9, 'blind'], [10.24, 'flats']] },
  worn: 0.35,
  plain: [['N', 0, null, -0.8, 3.9, 0, 0x9d9284], ['C', 0, null, -0.8, 3.9, 0, STONE], ['W', 0, null, -0.8, 3.9, 0, STONE, 0.4]],
  panes: [['N', 0.4, 3.6, 0, 2.35, 0.05, BIG, CAFE, 2], ['N', 4.9, 7.2, 1.1, 2.3, 0.05, SHOP, CAFE, 2], ['C', 0.3, 1.9, 0, 2.6, 0.05, BIG, SMALL], ['W', 7.5, 10, 0, 2.6, 0.05, BIG, SMALL], ['W', 3.55, 6.75, 0.5, 2.6, 0.05, BIG, SMALL], ...F4.map((k) => ['W', 4.2, 6, 3.9 + 3.05 * k, 6.93 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1])],
  boxes: [['N', 4.7, 7.4, 0.95, 1.05, 0, 0.3, 0x4b3a2c], ['N', 0, 0.3, -0.8, 2.4, 0, 0.1, STONE], ['W', 3.3, 6.95, 2.75, 3.2, 0, 0.4, CYAN], ['W', 3.3, 3.55, 0, 2.75, 0, 0.12, CYAN], ['W', 6.75, 6.98, 0, 2.75, 0, 0.12, CYAN], ['W', 3.55, 6.75, 0, 0.5, 0, 0.1, CYAN], ['W', 0.1, 3, 2.7, 3, 0, 0.3, 0x74777a], ['W', 3.5, 4.3, 4, 4.6, 0, 0.35, 0xd6d6d0]],
  cloths: [['W', 7.3, 10.2, 2.95, 1.3, 0.6, 0xbdb0a0], ['C', 0.05, 2.15, 2.95, 1.3, 0.6, 0xbdb0a0]],
  boards: [['N', 0.05, 7.3, 2.45, 3.65, 0.2, 'dn kitchen', 0.3], ['W', 7.2, 10.2, 2.98, 3.8, 0.12, 'dn wild', 0.1], ['W', 3.3, 6.95, 3.24, 3.86, 0.12, 'dn vape', 0.15], ['W', 0.15, 3, 0, 2.65, 0.06, 'dn golden'], ['W', 0.1, 3, 3.05, 3.5, 0.14, 'dn mobile', 0.05],
    ['N', 7, 7.95, 4, 5.9, 1.3, 'dn lessons'], ['N', 3.2, 3.8, 4.1, 6.3, 0.1, 'dn axon'], ['N', 0.4, 1.9, 4.2, 5.6, 1.35, 'dn banner'], ['W', 7.8, 9.9, 4.2, 4.95, 1.35, 'dn doctor']],
  pictures: { 'dn kitchen': [690, 114, kitchen], 'dn wild': [330, 90, wild], 'dn vape': plate(400, 68, '#d3d1cf', [['ΗΛΕΚΤΡΟΝΙΚΟ ΤΣΙΓΑΡΟ', 0.56, 'slab', 34, '#9c2733'], ['Vape Cargo', 0.16, 'slab', 15, '#9c2733'], ['Αναλώσιμα - Υγρά Αναπλήρωσης', 0.88, 'plain', 12, '#9c2733']]), 'dn golden': [285, 265, golden], 'dn mobile': plate(290, 45, '#56707a', [['mobile', 0.52, 'slab', 26, '#a9d3dc']]), 'dn lessons': [95, 190, lessons], 'dn axon': [60, 210, upright], 'dn banner': plate(150, 140, '#e3e2de', [['ΓΥΜΝΑΣΙΟΥ', 0.55, 'plain', 20, '#6a6a6c'], ['ΕΠΑ.Λ.', 0.76, 'plain', 20, '#6a6a6c']]), 'dn doctor': plate(200, 72, '#e4e6e6', [['ΚΑΡΔΙΟΛΟΓΟΣ', 0.4, 'plain', 24, '#2f5f8f'], ['▬▬▬ ▬▬▬▬ ▬▬', 0.75, 'plain', 9, '#a04848']]) },
  street: [['clear', 'N', 6.6, 1.6, 1.6, 'tree']],
  glows: [['N', 2, 1.2, 2.2, 2.2, 1.6, 1.1], ['W', 5.1, 1.2, 2.4, 1.8, 1.6, 0.9]],
};

function comic(g, w, h) { ground(g, w, h, '#a5201f'); (g.fillStyle = '#e2b52c'), g.beginPath(), g.ellipse(w * 0.45, h * 0.42, w * 0.32, h * 0.36, 0, 0, 7), g.fill(), (g.fillStyle = '#d9a47c'), g.beginPath(), g.ellipse(w * 0.47, h * 0.48, w * 0.17, h * 0.22, 0, 0, 7), g.fill(), (g.fillStyle = '#2a1613'), g.fillRect(w * 0.37, h * 0.4, w * 0.07, 4), g.fillRect(w * 0.5, h * 0.4, w * 0.07, 4), (g.fillStyle = '#b3262c'), g.fillRect(w * 0.42, h * 0.58, w * 0.1, 5), scrawl(g, w * 0.6, h * 0.84, w * 0.34, h * 0.08, '#e9d8c8', 41, 2); }
const burger = (g, w, h) => { ground(g, w, h, '#3b3c3e'), says(g, 'BURGER HOUSE', w / 2, h * 0.52, w * 0.6, 'plain', h * 0.5, '#d9d8d4', 800); for (const x of [0.12, 0.88]) says(g, '★', w * x, h * 0.52, 40, 'plain', h * 0.5, '#d0463c'); };
const brass = (g, w, h) => { ground(g, w, h, '#2f5c34'), (g.fillStyle = '#a08434'), g.fillRect(6, 6, w - 12, h - 12), scrawl(g, w * 0.15, h * 0.2, w * 0.7, h * 0.24, '#e8d58a', 13, 3), scrawl(g, w * 0.25, h * 0.5, w * 0.5, h * 0.22, '#e8d58a', 17, 3), scrawl(g, 12, h * 0.8, w - 24, h * 0.1, '#4a4a1e', 29, 4); };
const gate = (g, w, h) => { ground(g, w, h, '#8f8673'), (g.fillStyle = '#23272a'); for (let k = 0; k < 4; k++) for (let y = 0; y < 3; y++) g.fillRect(w * (0.04 + 0.24 * k), h * (0.03 + [0, 0.27, 0.62][y]), w * 0.2, h * [0.23, 0.31, 0.34][y]); };

const ASH = 0xbdb5a6, BLACK = 0x201f1e, PALE = 0xe2ded4, PINE = 0x174a2a;
const promenade = {
  name: 'drosopoulou-negri promenade', at: AT, seed: 19389, levels: 7, gf: 4.4, fh: 3.05, back: 0, first: 1, sun: true, paint: ASH, slab: [0.26, 0xd3cdc0], flats: { rail: 'bars', iron: PALE, cloth: 0xcfc9ba, stripes: false },
  ring: [[19.9, -24.5, 2], [29.5, -26.2, 0], [31.4, -14.6, 1], [12.4, -10.8, 1], [9.5, -10.5, 1], [7.6, -11.2, 1], [6.4, -12.5, 1], [6.1, -14.5, 1], [8.7, -27.2, 0]],
  frames: { F: { wall: 2 }, A: { wall: 3 }, B: { wall: 4 }, C: { wall: 5 }, D: { wall: 6 }, G: { wall: 7 } },
  storeys: { 2: [[17.2, 'flats'], [19.37, 'blind']], 3: [[2.91, 'blind']], 4: [[2.02, 'blind']], 5: [[1.76, 'blind']], 6: [[2.02, 'blind']], 7: [[12.96, 'flats']] },
  plain: [['F', 0, 4.8, -0.8, 4.4, 0, BLACK], ['F', 4.8, 8.6, -0.8, 4.4, 0, 0xb5aa96], ['F', 8.6, 16.8, -0.8, 4.4, 0, 0x4a463f], ['F', 16.8, null, -0.8, 4.4, 0, ASH], ...['A', 'B', 'C', 'D', 'G'].map((f) => [f, 0, null, -0.8, 4.4, 0, BLACK])],
  panes: [['F', 0.4, 4.5, 0, 3, 0.05, BIG, CAFE, 2], ['A', 0.2, 2.7, 0, 3, 0.05, BIG, CAFE], ['B', 0.2, 1.8, 0, 3, 0.05, BIG, CAFE], ['G', 8.8, 12.6, 0, 3, 0.05, BIG, CAFE, 2], ['F', 8.9, 12.4, 0, 3, 0.05, BIG, CAFE, 2], ['F', 12.8, 16.5, 0, 3, 0.05, BIG, CAFE, 2]],
  boxes: [['F', 4.85, 5.5, -0.8, 4.3, 0, 0.2, 0xcabfa8], ['G', 1, 1.5, -0.8, 4.3, 0, 0.2, 0xa9a296], ...[9, 12.9, 16.6].map((u) => ['F', u, u + 0.18, -0.4, 3.1, 3.4, 3.58, PINE]), ['F', 8.9, 16.9, 3.1, 3.3, 3.36, 3.62, PINE],
    ['F', 0, 19.3, 22.65, 22.95, 0, 1, 0xd3cdc0], ['G', 0, 12.9, 22.65, 22.95, 0, 1, 0xd3cdc0], ...['A', 'B', 'C', 'D'].map((f) => [f, 0, 1.75, 22.66, 22.94, 0, 0.3, 0xd3cdc0])],
  cloths: [['F', 0.1, 4.7, 3.7, 2.4, 0.8, 0x58585a], ['A', 0.1, 2.8, 3.7, 2.4, 0.8, 0x58585a], ['G', 8.6, 12.8, 3.7, 1.2, 0.5, 0x58585a], ['F', 8.9, 16.9, 3.95, 3.4, 0.7, 0xd2cbbb], ['F', 0.4, 5.6, 13.4, 1.5, 0.7, 0xd6d0c2], ['F', 6, 11, 13.4, 1.5, 0.9, 0xcfc8b8], ['F', 11.4, 17, 13.4, 1.5, 0.6, 0xd6d0c2], ['F', 9, 17, 16.45, 1.4, 0.4, 0xb9b2a4], ['G', 5, 9.5, 10.35, 1.4, 1.5, 0xe0dcd2]],
  boards: [['F', 0.1, 4.7, 2.4, 2.9, 2.42, 'dn burger', 0.15], ['A', 0.1, 2.8, 2.4, 2.9, 2.42, 'dn burger', 0.15], ['G', 5.6, 7.6, 0.5, 2.6, 0.06, 'dn comic', 0.05], ['F', 5.65, 8.4, 0, 3.4, 0.06, 'dn gate', 0.05], ['F', 11, 12.8, 3.32, 4.3, 3.6, 'dn brass', 0.1]],
  pictures: { 'dn burger': [420, 48, burger], 'dn comic': [200, 210, comic], 'dn gate': [220, 272, gate], 'dn brass': [180, 98, brass] },
  // The last five stand across the street, before the cream house and the next: they lie in this piece of the map, and a piece plants only its own.
  street: [['mulberry', 'F', -3, 4.6, 0.95], ['plane', 'F', 2, 4.8, 1.1], ['mulberry', 'F', 7, 4.6, 1], ['mulberry', 'F', 15, 4.8, 1], ['mulberry', 'G', 11, 1.5, 0.9], ['mulberry', 'G', 3, 1.5, 0.9], ['mulberry', 'G', 12.9, 6, 0.8], ['mulberry', 'G', 8.4, 6.1, 1], ['mulberry', 'G', 4.1, 6.2, 1.05], ['mulberry', 'G', -0.2, 6.3, 1], ['mulberry', 'G', -3.9, 6.4, 1]],
  glows: [['F', 2.4, 1.4, 2.6, 2.6, 1.8, 1.2], ['F', 12.6, 1.5, 2.6, 4, 1.8, 1.2]],
};

const GREEN = '#12302a';
const band = (words) => (g, w, h) => { ground(g, w, h, GREEN); for (const [t, x] of words) says(g, t, w * x, h * 0.54, w * 0.42, 'slab', h * 0.5, '#e8e6dc', 600); };
function beneth(g, w, h) { ground(g, w, h, GREEN), (g.fillStyle = '#1f6a37'), g.beginPath(), g.arc(w / 2, h * 0.34, h * 0.25, 0, 7), g.fill(), (g.fillStyle = '#c9a53a'); for (let k = -1; k < 2; k++) g.beginPath(), g.ellipse(w / 2 + k * h * 0.09, h * 0.36, h * 0.05, h * 0.13, k * 0.5, 0, 7), g.fill(); says(g, 'BENETH', w / 2, h * 0.74, w * 0.8, 'slab', h * 0.2, '#eceae0'); }

const MILK = 0xd9dadb, SAND = 0xcfc6b4;
const bakery = {
  name: 'drosopoulou-negri bakery', at: AT, seed: 4210, levels: 6, gf: 4.2, fh: 3.1, back: 0, first: 1, sun: true, paint: MILK, slab: [0.26, 0xcfcdc8], flats: { rail: 'bars', iron: 0xb9b6ae, cloth: false },
  ring: [[-2.6, 32.5, 1], [-1.5, 30.6, 1], [-0.1, 29.2, 1], [1.8, 28.2, 1], [17.1, 25.6, 0], [20, 42, 2], [12.5, 43.2, 2], [10.4, 42.3, 2], [9.9, 48.6, 1], [-5.8, 48.7, 1]],
  frames: { P: { wall: 0 }, Q: { wall: 1 }, R: { wall: 2 }, B: { wall: 3 }, K: { wall: 8 }, L: { wall: 9 } },
  storeys: { 3: [[6, 'flats'], [10, 'blind'], [15.52, 'flats', { cloth: 0x2f5fa0 }]] },
  plain: ['P', 'Q', 'R', 'B', 'K', 'L'].map((f) => [f, 0, null, -0.8, 4.2, 0, SAND]),
  panes: [['B', 1.2, 3.4, 0.1, 3.2, 0.05, BIG, BAKERY], ['B', 3.8, 6.1, 0, 2.2, 0.05, DOOR], ['B', 6.7, 9.3, 0.1, 3.2, 0.05, BIG, BAKERY], ['B', 9.8, 12, 0.1, 3.2, 0.05, BIG, BAKERY], ['L', 13, 15.6, 0.1, 3, 0.05, BIG, BAKERY], ...[0, 1, 2, 3, 4].map((k) => ['B', 7.2, 8.8, 4.2 + 3.1 * k, 7.28 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1])],
  boxes: [['B', 0, 15.5, 19.55, 19.8, 0, 0.9, 0xcfcdc8]],
  cloths: [['B', 0.6, 6.4, 3.95, 1.3, 0.3, 0x14604f], ['B', 6.5, 12.3, 3.95, 1.3, 0.3, 0x14604f], ['B', 10.3, 15.2, 13.1, 1.4, 0.6, 0x2f5fa0]],
  boards: [['B', 1.1, 3.5, 2.25, 2.6, 0.12, 'dn bread', 0.2], ['B', 3.7, 6.2, 2.2, 3.4, 0.12, 'dn beneth', 0.3], ['B', 6.6, 9.4, 2.25, 2.6, 0.12, 'dn meals', 0.2], ['B', 9.7, 12.1, 2.25, 2.6, 0.12, 'dn coffee', 0.2], ['B', 12.9, 15.4, 2.7, 3.9, 0.3, 'dn beneth', 0.3], ['R', 0.1, 2, 2.7, 3.7, 0.12, 'dn beneth', 0.3]],
  pictures: { 'dn bread': [264, 38, band([['BAKERY', 0.5]])], 'dn meals': [308, 38, band([['CHRISTIANO', 0.27], ['MEALS', 0.78]])], 'dn coffee': [264, 38, band([['Café VENETI', 0.5]])], 'dn beneth': [260, 124, beneth] },
  rails: [['B', 0, 15.5, 4.2, 1, 1.3, 'bars', 0xc6c2b8], ['B', 2.6, 5.2, -0.1, 1, 8, 'bars', 0x1f3a2c], ['B', 7.4, 9.4, -0.1, 1, 8, 'bars', 0x1f3a2c]],
  street: [['mulberry', 'B', 1, 6, 1.05], ['mulberry', 'B', 9.6, 6, 1]],
  glows: [['B', 6.5, 1.4, 2.8, 5, 1.9, 1.4]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_15': { 19397: cream, 19396: brown }, '18_15': { 19389: promenade, 4210: bakery } };
