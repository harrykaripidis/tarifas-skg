// Πατησίων with Μετσόβου, measured on panoramas of 2021 to 2023 (Mapillary 107509455742314, 662500042009383, 1310884843115640, 987622635755398, 226727410274356, 1759157957855223, 5073012012793825,
// 1061128961517516, 1096069181797515, 1108134319962182, 252670503703016) that tools/fronts-flat.py straightened. See src/world/portrait.js for what the numbers are.
import { BIG, DOOR, ground, plate, says } from './draw.js';

const AT = [-320, -1700];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const times = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();
const long = (ring, i) => { const a = ring[i], b = ring[(i + 1) % ring.length]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };

const sash = (frame, shut, bars = 1, slat = '#c9c5ba') => (g, w, h) => {
  ground(g, w, h, frame); const a = w * 0.07, b = h * 0.06, f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#5a6a78'), f.addColorStop(0.5, '#29313a'), f.addColorStop(1, '#46535f');
  (g.fillStyle = f), g.fillRect(a, b, w - 2 * a, h - 2 * b), (g.fillStyle = frame); for (let k = 1; k <= bars; k++) g.fillRect(a + ((w - 2 * a) * k) / (bars + 1) - 2, b, 4, h - 2 * b);
  if (shut) { (g.fillStyle = slat), g.fillRect(a, b, w - 2 * a, (h - 2 * b) * shut), (g.fillStyle = 'rgba(50,46,40,.3)'); for (let y = b; y < b + (h - 2 * b) * shut; y += 5) g.fillRect(a, y, w - 2 * a, 1.5); }
};
/** A sprayed piece of fat letters that say nothing. */
function piece(g, x, y, wide, high, fill, line, seed, fat = 1) {
  const r = dice(seed), n = Math.max(3, Math.round(wide / high / 0.62)), d = wide / n, forms = [[[0.1, 1], [0.35, 0], [0.55, 0.55], [0.95, 0.05]], [[0.85, 0.1], [0.2, 0.05], [0.12, 0.95], [0.9, 0.9], [0.8, 0.5]], [[0.15, 0], [0.2, 1], [0.85, 0.6], [0.35, 0.42]], [[0.05, 0.12], [0.95, 0], [0.5, 0.1], [0.45, 1]], [[0.9, 0.05], [0.25, 0.3], [0.85, 0.68], [0.1, 1]]];
  const cut = Array.from({ length: n }, () => [forms[Math.floor(r() * 5)], 0.2 * r() - 0.1, 0.24 * r() - 0.05, 0.9 + 0.35 * r()]); g.lineJoin = g.lineCap = 'round';
  const all = (dx, dy) => cut.forEach(([f, a, s, m], k) => { g.beginPath(); f.forEach(([u, v], q) => g[q ? 'lineTo' : 'moveTo'](x + d * (k + 0.1 + (u * 0.8 + s * (1 - v)) * m) + dx, y + high * (0.12 + a + v * 0.74) + dy)); g.stroke(); });
  (g.strokeStyle = line), (g.lineWidth = high * 0.38 * fat), all(0, 0), (g.strokeStyle = fill), (g.lineWidth = high * 0.27 * fat), all(0, 0), (g.strokeStyle = line), (g.lineWidth = high * 0.03), all(high * 0.03, high * 0.02);
}
/** Thin tags. */
function tags(g, w, h, inks, seed, n, thick = 3) {
  const r = dice(seed); g.lineCap = g.lineJoin = 'round';
  for (let k = 0; k < n; k++) { let x = (w * (k + 0.2 * r())) / n, y = h * (0.35 + 0.35 * r()); g.strokeStyle = inks[k % inks.length], g.lineWidth = thick * (0.7 + 0.6 * r()), g.beginPath(), g.moveTo(x, y); for (let q = 0; q < 6; q++) { const X = x + (w / n) * 0.2 * r(), Y = h * (0.2 + 0.6 * r()); g.quadraticCurveTo(x + 9, Y, X, (y + Y) / 2), (x = X), (y = Y); } g.stroke(); }
}
/** A roller shutter, sprayed or not. */
const roller = (back, fill, line, seed) => (g, w, h) => {
  ground(g, w, h, back); if (fill) piece(g, w * 0.04, h * 0.3, w * 0.92, h * 0.52, fill, line, seed), tags(g, w, h * 0.3, ['#4b3f78', '#2c2b2d'], seed + 5, 3, 2);
  (g.fillStyle = 'rgba(0,0,0,.28)'); for (let y = 0; y < h; y += 8) g.fillRect(0, y, w, 2);
};
/** The pictures of a corner may only be so large together: what is no sign is drawn as before and kept smaller. */
const small = (q, pictures) => Object.fromEntries(Object.entries(pictures).map(([k, [w, h, draw]]) => [k, [Math.round(w * q), Math.round(h * q), (g) => (g.scale(q, q), draw(g, w, h))]]));
/** Rain and soot, darker towards the top and under the sills. */
const soot = (g, w, h, seed, much = 0.16) => { const r = dice(seed); for (let k = 0; k < w / 9; k++) (g.fillStyle = `rgba(60,48,36,${much * r()})`), g.fillRect(w * r(), h * 0.3 * r(), 3 + 12 * r(), h * (0.2 + 0.7 * r())); };
const lattice = (ink, scrawl, seed) => (g, w, h) => { ground(g, w, h, ink); (g.strokeStyle = 'rgba(190,186,178,.4)'), (g.lineWidth = 1.2), g.beginPath(); for (let k = -h; k < w; k += 11) g.moveTo(k, 0), g.lineTo(k + h, h), g.moveTo(k + h, 0), g.lineTo(k, h); g.stroke(); (g.fillStyle = '#5d6a66'), g.fillRect(0, 0, w, h * 0.17); if (scrawl) piece(g, w * 0.12, h * 0.36, w * 0.7, h * 0.34, scrawl[0], scrawl[0], seed, 0.24), tags(g, w, h * 1.5, scrawl.slice(1), seed, 9, 2); };
const cooler = (g, w, h) => { ground(g, w, h, '#d5d3cb'); (g.fillStyle = '#3a3b3a'), g.beginPath(), g.arc(w * 0.42, h * 0.5, h * 0.36, 0, 7), g.fill(); (g.strokeStyle = '#9d9c96'), (g.lineWidth = 1.5); for (const q of [0.12, 0.2, 0.28]) g.beginPath(), g.arc(w * 0.42, h * 0.5, h * q, 0, 7), g.stroke(); };
/** Shuttered window of the flats, brown wooden rollers half down. */
const rollers = (down, slat) => sash('#e4dccb', down, 2, slat);

/* South east: the flats over Polo Center */
const WALL = 0xcfc2aa, SHADE = 0xb09d85, RED = 0xb0202e, GF = 5.9, FH = 3.25, Y = (k) => GF + FH * k;
const poloRing = [[27, 24.8, 2], [20.6, 23.5, 2], [19.2, 30.1, 0], [0.4, 26.6, 1], [4.1, 7.5, 1], [29.5, 12.6, 0]], PL = long(poloRing, 3), PM = long(poloRing, 4);
function target(g, x, y, r) { (g.strokeStyle = '#33459a'), (g.lineWidth = r * 0.11), g.beginPath(), g.arc(x, y, r * 0.72, 0, 7), g.stroke(), g.beginPath(), g.arc(x, y, r * 0.3, 0, 7), g.stroke(), g.beginPath(), g.moveTo(x - r * 1.15, y), g.lineTo(x + r * 1.15, y), g.moveTo(x, y - r * 1.1), g.lineTo(x, y + r * 1.1), g.stroke(); }
function polo(g, x, y, s) {
  g.save(), g.translate(x, y), g.textAlign = 'center', g.lineJoin = 'round';
  for (const [c, wide] of [['#33459a', 0.3], ['#d8d4d6', 0.13]]) says(g, '', 0, 0, 1, 'fat', s, c), (g.strokeStyle = c), (g.lineWidth = s * wide), g.strokeText('POLO', 0, 0, s * 3);
  says(g, 'POLO', 0, 0, s * 3, 'fat', s, '#b8303a'), says(g, 'Center', s * 1.55 + 2, s * 0.72 + 2, s * 2, 'brush', s * 0.62, '#33459a'), says(g, 'Center', s * 1.55, s * 0.72, s * 2, 'brush', s * 0.62, '#dcd8da'), g.restore();
}
const action = (g, x, y, s) => { target(g, x, y, s), g.save(), g.translate(x, y), g.rotate(-0.12), says(g, 'ΕΞΟΠΛΙΣΜΟΣ ΔΡΑΣΗΣ', 0, 0, s * 2.7, 'slab', s * 0.36, '#eceae6'), g.restore(); };
const poloSign = (first) => (g, w, h) => {
  ground(g, w, h, '#ad202d'); const p = h * 1.35, x = first ? 0 : w - p; (g.fillStyle = '#8f1b2c'), g.fillRect(x, 0, p, h), (g.strokeStyle = '#33459a'), (g.lineWidth = 5), g.strokeRect(2, 2, w - 4, h - 4), g.beginPath(), g.moveTo(first ? p : w - p, 0), g.lineTo(first ? p : w - p, h), g.stroke();
  action(g, x + p / 2, h / 2, h * 0.44), polo(g, (first ? p : 0) + (w - p) * 0.4, h * 0.42, h * 0.5);
};
/** Dummies in the clothes of hikers before a dark room. */
const outdoors = (words, seed) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, 0, h), r = dice(seed); f.addColorStop(0, '#20242a'), f.addColorStop(1, '#3a3632'), (g.fillStyle = f), g.fillRect(0, 0, w, h); (g.fillStyle = '#efe6cf'); for (let k = 0; k < 9; k++) g.fillRect(w * r(), h * (0.05 + 0.14 * r()), 14, 3);
  (g.fillStyle = '#15181c'), g.fillRect(w * 0.3, h * 0.12, w * 0.46, h * 0.44); if (words) (g.strokeStyle = '#e9ecee'), (g.lineWidth = 3), g.beginPath(), g.moveTo(w * 0.5, h * 0.25), g.lineTo(w * 0.53, h * 0.17), g.lineTo(w * 0.56, h * 0.25), g.stroke(), says(g, 'PURE', w * 0.53, h * 0.34, w * 0.3, 'plain', h * 0.1, '#eceef0'), says(g, 'MOUNTAIN', w * 0.53, h * 0.44, w * 0.42, 'plain', h * 0.1, '#eceef0');
  for (const [x, c, d] of [[0.13, '#d8632a', '#2c3440'], [0.24, '#3d5878', '#53483a'], [0.68, '#4f7a3c', '#2a2c30'], [0.86, '#b83a34', '#3b3f4a']]) { const X = w * x, q = h * 0.055; (g.fillStyle = '#b9b4ab'), g.fillRect(X - q * 0.2, h * 0.485, q * 0.4, h * 0.04), (g.fillStyle = c), g.beginPath(), g.moveTo(X - q * 0.45, h * 0.51), g.lineTo(X + q * 0.45, h * 0.51), g.lineTo(X + q * 1.25, h * 0.55), g.lineTo(X + q * 1.45, h * 0.69), g.lineTo(X + q * 1.05, h * 0.69), g.lineTo(X + q * 0.85, h * 0.6), g.lineTo(X + q * 0.8, h * 0.73), g.lineTo(X - q * 0.8, h * 0.73), g.lineTo(X - q * 0.85, h * 0.6), g.lineTo(X - q * 1.05, h * 0.69), g.lineTo(X - q * 1.45, h * 0.69), g.lineTo(X - q * 1.25, h * 0.55), g.fill(), (g.fillStyle = d), g.fillRect(X - q * 0.9, h * 0.72, q * 0.8, h * 0.22), g.fillRect(X + q * 0.1, h * 0.72, q * 0.8, h * 0.22); }
  (g.fillStyle = '#4a86b0'), g.fillRect(w * 0.03, h * 0.7, w * 0.07, h * 0.12), (g.fillStyle = '#d9d055'), g.fillRect(w * 0.42, h * 0.7, w * 0.1, h * 0.13), (g.fillStyle = '#d3d3cd'), g.fillRect(0, h - 7, w, 7), g.fillRect(0, 0, w, 4), g.fillRect(0, 0, 4, h), g.fillRect(w - 4, 0, 4, h);
};
const banner = (g, w, h) => { ground(g, w, h, '#a3232f'); g.save(), g.translate(w / 2, h * 0.6), g.rotate(-Math.PI / 2), g.lineJoin = 'round', says(g, 'POLO', 0, 0, h * 0.7, 'fat', w * 0.8, '#d9d6d4'), says(g, 'POLO', 0, 0, h * 0.6, 'fat', w * 0.5, '#a3232f'), g.restore(), says(g, 'outdoor', w / 2, h * 0.12, w * 0.8, 'brush', w * 0.24, '#e8e3e0'); };
const marble = (g, w, h) => { ground(g, w, h, '#6d6f73'); const r = dice(31); g.lineWidth = 1.5; for (let k = 0; k < 70; k++) { let x = w * r(), y = h * r(); g.strokeStyle = r() < 0.5 ? 'rgba(210,212,214,.35)' : 'rgba(35,37,42,.4)', g.beginPath(), g.moveTo(x, y); for (let q = 0; q < 4; q++) g.lineTo((x += 20 * r() - 6), (y += 22 * r())); g.stroke(); } };
/** The long roller shutter with a chrome piece on blue and green. */
const chrome = (g, w, h) => {
  ground(g, w, h, '#6b6156'); const r = dice(12); for (let k = 0; k < 26; k++) (g.fillStyle = ['#3f78b4', '#5a8f3f', '#4a86bf'][k % 3]), g.beginPath(), g.ellipse(w * (0.03 + 0.36 * r()), h * (0.7 + 0.28 * r()), 22, 13, r(), 0, 7), g.fill();
  piece(g, w * 0.05, h * 0.32, w * 0.62, h * 0.56, '#4a4038', '#dedcd8', 12), piece(g, w * 0.72, h * 0.36, w * 0.25, h * 0.4, '#6b6156', '#c9c6c0', 5), tags(g, w, h * 0.5, ['#3a332c', '#433b33'], 9, 5, 4); (g.fillStyle = 'rgba(0,0,0,.24)'); for (let y = 0; y < h; y += 7) g.fillRect(0, y, w, 2);
};
/** Two painted shutters: a mask between red and blue, and a dancer among flowers. */
const mask = (g, w, h) => {
  ground(g, w, h, '#26324f'); (g.fillStyle = '#9c2b28'), g.beginPath(), g.ellipse(w * 0.62, h * 0.55, w * 0.4, h * 0.36, 0.2, 0, 7), g.fill(), (g.fillStyle = '#2a2728'), g.beginPath(), g.ellipse(w * 0.42, h * 0.55, w * 0.2, h * 0.42, 0, 0, 7), g.fill(), (g.fillStyle = '#a79c90'), g.beginPath(), g.ellipse(w * 0.42, h * 0.6, w * 0.15, h * 0.32, 0, 0, 7), g.fill();
  (g.fillStyle = '#e6e1d8'); for (const s of [-1, 1]) g.beginPath(), g.ellipse(w * (0.42 + s * 0.065), h * 0.5, w * 0.045, h * 0.035, 0, 0, 7), g.fill(); (g.fillStyle = '#2a2728'); for (const s of [-1, 1]) g.fillRect(w * (0.42 + s * 0.065) - 4, h * 0.48, 8, 9); g.beginPath(), g.moveTo(w * 0.42, h * 0.5), g.lineTo(w * 0.46, h * 0.68), g.lineTo(w * 0.38, h * 0.68), g.fill(), g.fillRect(w * 0.36, h * 0.76, w * 0.12, h * 0.05);
  tags(g, w, h * 0.3, ['#d8d3ca', '#6fb7bd'], 7, 11, 2.5), tags(g, w, h * 1.6, ['#26324f', '#e0dcd3'], 71, 12, 2.5); (g.fillStyle = 'rgba(0,0,0,.22)'); for (let y = 0; y < h; y += 7) g.fillRect(0, y, w, 2);
};
const flowers = (g, w, h) => {
  ground(g, w, h, '#2f3a33'); (g.fillStyle = '#c9c39a'), g.beginPath(), g.ellipse(w * 0.27, h * 0.55, w * 0.19, h * 0.36, 0, 0, 7), g.fill(), (g.strokeStyle = '#2a2b26'), (g.lineWidth = 9), g.lineCap = 'round', g.beginPath(), g.moveTo(w * 0.3, h * 0.35), g.quadraticCurveTo(w * 0.2, h * 0.55, w * 0.34, h * 0.62), g.moveTo(w * 0.28, h * 0.55), g.lineTo(w * 0.16, h * 0.84), g.moveTo(w * 0.3, h * 0.58), g.lineTo(w * 0.4, h * 0.82), g.stroke();
  for (let k = 0; k < 12; k++) { const a = (k / 12) * 6.28, x = w * (0.27 + 0.2 * Math.cos(a)), y = h * (0.52 + 0.38 * Math.sin(a)); (g.fillStyle = k % 3 ? '#c23a34' : '#d8a23a'), g.beginPath(), g.arc(x, y, 8, 0, 7), g.fill(), (g.fillStyle = '#efe6b8'), g.beginPath(), g.arc(x, y, 3, 0, 7), g.fill(); }
  (g.fillStyle = '#3f9a4c'), g.beginPath(), g.ellipse(w * 0.73, h * 0.55, w * 0.22, h * 0.42, 0, 0, 7), g.fill(), (g.fillStyle = '#d9d6c4'), g.beginPath(), g.ellipse(w * 0.73, h * 0.28, w * 0.05, h * 0.1, 0, 0, 7), g.fill(), g.fillRect(w * 0.69, h * 0.38, w * 0.08, h * 0.3), (g.fillStyle = '#3fb2b0'), g.fillRect(w * 0.7, h * 0.68, w * 0.06, h * 0.28); (g.fillStyle = 'rgba(0,0,0,.24)'); for (let y = 0; y < h; y += 7) g.fillRect(0, y, w, 2);
};
const electric = (g, w, h) => { ground(g, w, h, '#ddd8cb'), says(g, 'ΗΛΕΚΤΡΙΚΑ', w / 2, h * 0.54, w * 0.9, 'plain', h * 0.72, '#b0302c'), soot(g, w, h, 3); };
const copies = (g, w, h) => { ground(g, w, h, '#ddd9b4'), says(g, 'ΦΩΤΟΤΥΠΙΕΣ - ΔΗΛΩΣΕΙΣ', w / 2, h * 0.36, w * 0.94, 'plain', h * 0.42, '#3c4a3c'); (g.fillStyle = '#7d8a72'), g.fillRect(w * 0.2, h * 0.66, w * 0.6, h * 0.07), g.fillRect(w * 0.12, h * 0.8, w * 0.76, h * 0.1); };
const downward = (g, w, h) => { ground(g, w, h, '#e6e5df'); ['ΦΩΤΟΤΥΠΙΕΣ', 'ΔΗΛΩΣΕΙΣ', 'INTERNET'].forEach((s, k) => { [...s].forEach((c, q) => says(g, c, w * (0.18 + k * 0.32), h * (0.07 + q * 0.095), w * 0.3, 'plain', h * 0.085, ['#2e3a5a', '#2e3a5a', '#b0302c'][k])); }); };
const grille = (g, w, h) => { ground(g, w, h, '#4b5560'); (g.fillStyle = 'rgba(205,214,220,.35)'), g.fillRect(w * 0.05, h * 0.1, w * 0.5, h * 0.7), (g.strokeStyle = '#3c55a8'), (g.lineWidth = 1.6), g.beginPath(); for (let k = -h; k < w; k += 10) g.moveTo(k, 0), g.lineTo(k + h, h), g.moveTo(k + h, 0), g.lineTo(k, h); g.stroke(); (g.fillStyle = '#2f46a6'); for (const x of [0, 0.64, 0.955]) g.fillRect(w * x, 0, w * 0.045, h); g.fillRect(0, 0, w, 7), g.fillRect(0, h * 0.27, w, 5), g.fillRect(0, h - 7, w, 7); };
const polosHouse = {
  name: 'patision-metsovou polo', at: AT, seed: 3022, levels: 6, gf: GF, fh: FH, back: 0, first: 1, paint: WALL, slab: [0.24, 0xc9bca5], worn: { P: 0.3, M: 0.55 }, flats: { rail: 'bars', iron: 0xc4beb0, cloth: 0x2f7a5c, stripes: false },
  ring: poloRing, frames: { P: { wall: 3 }, M: { wall: 4 } },
  storeys: { 3: [[7.2, 'flats'], [11.4, 'blind'], [19, 'flats', { cloth: false }], [PL, 'blind']], 4: [[0.6, 'blind', { tint: SHADE }], [12.1, 'flats', { cloth: false, tint: SHADE }], [21, 'blind', { tint: SHADE }], [25.4, 'flats', { tint: SHADE }], [PM, 'blind']] },
  plain: [['P', 0, 7.1, -1, GF, 0, 0xb9ad9b], ['P', 7.1, null, -1, GF, 0, 0xd8d3c6], ['M', 0, null, -1, GF, 0, 0xc3baa9]],
  panes: [['P', 8.1, 10.4, 0.05, 2.75, 0.04, DOOR], ['P', 8.3, 10.6, 3.95, 5.35, 0.04, BIG, 15], ['P', 12, 18, 4.45, 5.35, 0.04, BIG, 15, 2], ...[[2.1, 4.8], [5.3, 8.2], [9.1, 11.9]].map(([a, z]) => ['M', a, z, 4.5, 5.45, 0.04, BIG, 15])],
  boxes: [
    ['P', 0, 7.05, 3.25, 5.7, 0, 0.22, RED], ['M', 21.1, PM + 0.22, 3.25, 5.7, 0, 0.22, RED],
    ...[[0, 0.3], [3.15, 3.75], [6.8, 7.1]].map(([a, z]) => ['P', a, z, -0.8, 3.25, 0, 0.12, 0xa79f94]), ['P', 0, 7.1, -0.8, 0.35, 0, 0.14, 0xb8b2a6],
    // grey marble round the door of the flats, and the ledge over the closed shop
    ['P', 7.25, 7.85, -0.8, 3.6, 0, 0.2, 0x717377], ['P', 10.65, 11.25, -0.8, 3.6, 0, 0.2, 0x717377], ['P', 7.25, 11.25, 3.02, 3.6, 0, 0.2, 0x717377], ['P', 11.6, 16.6, 4.2, 4.32, 0, 0.75, 0xd9d4c7], ['P', 11.35, 11.75, -0.8, 5.7, 0, 0.12, 0xddd8cc], ['P', 18.35, 18.8, -0.8, 5.7, 0, 0.12, 0xddd8cc], ['P', 9.1, 9.9, 3.62, 3.98, 0, 0.35, 0x4c4a48],
    ...[1.6, 4.75, 7.45, 8.5, 12.1, 16.7, 20.75].map((u) => ['M', u, u + 0.42, -0.8, GF - 0.1, 0, 0.12, 0xc9c1b1]), ['M', 7.45, 8.9, -0.8, 0.1, 0, 0.12, 0xb8b0a1], ['M', 12.5, 20.8, -0.8, 0.3, 0, 0.08, 0xaaa191],
    ...[5.9, 7.1, 12.3, 14.9, 17.7, 19.5].map((u) => ['M', u, u + 0.85, 3.0, 3.6, 0.12, 0.45, 0xd5d3cb]), ['M', 13.6, 14.4, 2.95, 4.15, 0.12, 0.45, 0xd5d3cb], ['M', 5.1, 7.25, 3.75, 4.35, 0, 0.3, 0xddd8cb], ['M', 9, 12, 3.75, 4.35, 0, 0.3, 0xddd9b4],
  ],
  rails: [['P', 0, PL, Y(5), 0.95, 0.1, 'bars', 0xcfcabd], ['M', 0, PM, Y(5), 0.95, 0.1, 'bars', 0xcfcabd]],
  boards: [['P', 0.03, 7.02, 3.28, 5.67, 0.24, 'signP', 0.12], ['M', 21.13, PM + 0.2, 3.28, 5.67, 0.24, 'signM', 0.12], ['P', 0.32, 3.13, 0.37, 3.22, 0.06, 'windowA', 0.3], ['P', 3.77, 6.78, 0.37, 3.22, 0.06, 'windowB', 0.3], ['P', 0.15, 0.95, 0.15, 3.1, 1.5, 'banner'],
    ['P', 7.27, 7.83, 0, 3, 0.22, 'marble'], ['P', 10.67, 11.23, 0, 3, 0.22, 'marble'], ['P', 11.78, 18.32, 0, 4.15, 0.05, 'chrome'],
    ['M', 21.4, 25.7, 0, 3.2, 0.05, 'closed'], ['M', 12.65, 16.6, 0.3, 2.9, 0.05, 'mask'], ['M', 17.25, 20.7, 0.3, 2.9, 0.05, 'flowers'], ['M', 9.05, 12, 0.15, 3.1, 0.05, 'grille', 0.08], ['M', 2.15, 4.65, 0, 3.2, 0.05, 'shutA'], ['M', 5.25, 7.4, 0, 3.2, 0.05, 'shutB'], ['M', 7.9, 8.5, 0.1, 2.3, 0.05, 'brown'],
    ['M', 5.13, 7.22, 3.77, 4.33, 0.32, 'electric'], ['M', 9.03, 11.97, 3.77, 4.33, 0.32, 'copies'], ['M', 8.05, 8.95, 2.2, 3.7, 0.55, 'downward'], ...[5.9, 7.1, 12.3, 14.9, 17.7, 19.5].map((u) => ['M', u, u + 0.85, 3.0, 3.6, 0.47, 'cooler']), ['M', 13.6, 14.4, 2.97, 3.55, 0.47, 'cooler'], ['M', 13.6, 14.4, 3.56, 4.13, 0.47, 'cooler'],
    ...times(5, (k) => [['P', 8.4, 10.5, Y(k) + 0.9, Y(k) + 2.45, 0.04, k % 2 ? 'pale' : 'half'], ['M', 13.7, 15.3, Y(k) + 0.9, Y(k) + 2.4, 0.04, k % 2 ? 'half' : 'pale'], ['M', 17.4, 19.2, Y(k) + 0.9, Y(k) + 2.4, 0.04, k % 3 ? 'pale' : 'half']])],
  pictures: { signP: [700, 240, poloSign(false)], signM: [500, 240, poloSign(true)], ...small(0.62, { windowA: [230, 232, outdoors(false, 4)], windowB: [245, 232, outdoors(true, 15)], banner: [80, 290, banner], marble: [56, 300, marble], chrome: [640, 406, chrome], closed: [380, 283, roller('#4d4a47', '#4d4a47', '#8b8882', 44)], mask: [320, 210, mask], flowers: [280, 210, flowers],
    grille: [240, 240, grille], shutA: [150, 192, lattice('#2b2f2d', ['#73756e', '#9a9a92'], 3)], shutB: [130, 193, lattice('#3a3330', null, 1)], brown: plate(40, 146, '#5e3a28', []), electric: [250, 67, electric], copies: [350, 67, copies], downward: [100, 167, downward], cooler: [90, 64, cooler], pale: [120, 90, rollers(0.97, '#cfc9bc')], half: [120, 90, rollers(0.5, '#cfc9bc')] }) },
  glows: [['P', 3.4, 1.5, 3.8, 2.4, 2.2, 1.9]],
  street: [['clear', 'P', 9, 1.6, 2.2], ['clear', 'M', 14, 1.2, 2, 'stuff'], ['palm', 'P', 12.6, 1.5, 0.35]],
};

/* North east: the block of the thirties with its round balconies */
const OCHRE = 0xcab48e, G2 = 4.7, H2 = 3.35, Z = (k) => G2 + H2 * k, TOP = Z(5);
const roundRing = [[21.2, -0.1, 1], [6.5, -3, 1], [11, -25.7, 0], [19.6, -24, 2], [19.1, -21.6, 2], [23, -20.9, 0], [24.9, -20.4, 0], [24.6, -17.4, 0]], RM = long(roundRing, 0), RP = long(roundRing, 1), NOSE = RP - 0.55, R = 1.35;
const turn = (k) => { const a = (k * Math.PI) / 4, b = ((k + 1) * Math.PI) / 4, q = R - 0.05; return { wall: 1, from: [NOSE + q * Math.sin(a), q * Math.cos(a)], to: [NOSE + q * Math.sin(b), q * Math.cos(b)] }; };
const shutLetters = (seed) => (g, w, h) => { roller('#2b2a2a')(g, w, h), piece(g, w * 0.03, h * 0.22, w * 0.94, h * 0.62, '#232222', '#dfe5e8', seed); (g.fillStyle = 'rgba(0,0,0,.25)'); for (let y = 0; y < h; y += 7) g.fillRect(0, y, w, 2); };
/** Pillar between the shops: tags, and posters that rain has washed out. */
const pillar = (seed, inks) => (g, w, h) => { ground(g, w, h, '#b9a78f'), soot(g, w, h, seed), tags(g, w, h * 0.7, inks, seed, 2, 4), g.save(), g.translate(0, h * 0.45), tags(g, w, h * 0.6, [...inks].reverse(), seed + 9, 2, 4), g.restore(); (g.fillStyle = '#6d6470'), g.fillRect(w * 0.15, h * 0.42, w * 0.45, h * 0.13), (g.fillStyle = '#a7929a'), g.fillRect(w * 0.25, h * 0.6, w * 0.45, h * 0.12); };
const cartoon = (g, w, h) => { ground(g, w, h, '#1e1d1d'); (g.fillStyle = '#e9e7e2'), g.beginPath(), g.ellipse(w * 0.55, h * 0.45, w * 0.36, h * 0.3, 0, 0, 7), g.fill(), (g.fillStyle = '#1e1d1d'); for (const x of [0.42, 0.66]) g.beginPath(), g.ellipse(w * x, h * 0.4, w * 0.055, h * 0.07, 0, 0, 7), g.fill(); g.beginPath(), g.ellipse(w * 0.55, h * 0.58, w * 0.2, h * 0.05, 0, 0, Math.PI), g.fill(), g.beginPath(), g.arc(w * 0.35, h * 0.16, w * 0.2, 0, 7), g.fill(); };
const hall = (g, w, h) => { ground(g, w, h, '#2a2623'); (g.fillStyle = '#40342b'); for (const x of [0.08, 0.38, 0.68]) g.fillRect(w * x, h * 0.2, w * 0.24, h * 0.78); (g.fillStyle = '#8d96989a'); for (const x of [0.12, 0.42, 0.72]) g.fillRect(w * x, h * 0.24, w * 0.16, h * 0.55); (g.fillStyle = '#d9d6ce'), g.fillRect(w * 0.45, h * 0.34, w * 0.09, h * 0.1), g.fillRect(w * 0.46, h * 0.5, w * 0.08, h * 0.08), (g.fillStyle = '#1b3a2e'), g.fillRect(0, 0, w, h * 0.14); };
const rounded = {
  name: 'patision-metsovou round', at: AT, seed: 22594, levels: 6, gf: G2, fh: H2, back: 0, first: 1, paint: OCHRE, slab: [0.26, 0xc7b18d], worn: { P: 0.45, M: 0.7 }, flats: { rail: 'wall', iron: 0xc7b18d, cloth: false },
  ring: roundRing, frames: { M: { wall: 0 }, P: { wall: 1 }, t0: turn(0), t1: turn(1), t2: turn(2), t3: turn(3) },
  storeys: { 1: [[4.6, 'blind'], [12.8, 'flats', { deep: 1.2 }], [RP, 'blind']], 0: [[3.2, 'blind', { tint: 0xb09c80 }], [9.4, 'flats', { tint: 0xb09c80, deep: 1.1 }], [RM, 'blind', { tint: 0xb09c80 }]] },
  plain: [['P', 0, null, -1, G2, 0, 0xb5a48c], ['M', 0, null, -1, G2, 0, 0xa8968a]],
  panes: [],
  boxes: [
    ...times(5, (k) => [['P', 17.2, NOSE, Z(k) - 0.24, Z(k), 0, R, 0xc3ad89], ['P', 17.2, NOSE, Z(k), Z(k) + 0.45, R - 0.12, R, OCHRE], ['P', 17.2, 17.32, Z(k), Z(k) + 0.45, 0, R - 0.12, OCHRE]]),
    ['P', 17.2, NOSE, TOP - 0.24, TOP + 0.45, 0, R, OCHRE], ['P', 0, 17.2, TOP - 0.05, TOP + 0.5, -0.3, 0.12, OCHRE], ['M', 0.8, RM, TOP - 0.05, TOP + 0.5, -0.3, 0.12, OCHRE],
    // the pergola on the roof
    ['P', 0.4, RP - 0.8, TOP + 2.55, TOP + 2.72, -2.6, -0.5, 0xb59a72], ...times(7, (k) => [['P', 0.5 + k * 3.55, 0.75 + k * 3.55, TOP + 0.4, TOP + 2.55, -0.85, -0.6, 0xc7b18d]]),
    // the edge under the first storey, the door of the flats and its canopy
    ['P', 0.3, 13, G2 - 0.65, G2 - 0.02, 0, 0.55, 0xbba783], ['P', 3, 6.9, 3.05, 3.7, 0, 0.75, 0xbfb6a4], ...[[2.5, 3], [6.9, 7.4], [12, 13.2], [17.2, 18.2], [22, RP]].map(([a, z]) => ['P', a, z, -0.8, G2 - 0.65, 0, 0.1, 0xb9a78f]), ['P', 7.4, RP, -0.8, 0.35, 0, 0.1, 0xb0a08a],
    ...[[0, 0.9], [4.4, 5.2], [8.6, 9.8], [13.1, 14.2]].map(([a, z]) => ['M', a, z, -0.8, 4, 0, 0.08, 0xad998b]), ['P', 5.6, 6.4, Z(2) + 0.3, Z(2) + 0.95, 0.15, 0.5, 0xd5d3cb], ['P', 11.6, 12.3, Z(3) + 1.6, Z(3) + 2.2, 0.05, 0.4, 0xd5d3cb],
  ],
  rounds: times(5, (k) => [['P', NOSE, 0, R, Z(k) - 0.24, Z(k) + 0.45, OCHRE, 0, 180]]).concat([['P', NOSE, 0, R, TOP - 0.24, TOP + 0.45, OCHRE, 0, 180]]),
  rails: [...times(6, (k) => [['P', 17.25, NOSE, Z(k) + 0.45, 0.42, R - 0.05, 'bars', 0x3b3f3c], ...['t0', 't1', 't2', 't3'].map((t) => [t, 0, null, Z(k) + 0.45, 0.42, 0, 'bars', 0x3b3f3c])]), ['P', 0, 17.2, TOP + 0.5, 0.5, 0, 'bars', 0x3b3f3c]],
  boards: [['P', 0.2, 2.45, 0, 3.6, 0.05, 'white'], ['P', 3.02, 6.88, 0, 3.02, 0.05, 'hall', 0.1], ['P', 7.45, 11.95, 0.35, 3.75, 0.05, 'yellow'], ['P', 13.25, 17.15, 0.35, 3.75, 0.05, 'white2'], ['P', 18.25, 21.95, 0.35, 3.75, 0.05, 'yellow2'],
    ['P', 12, 13.2, 0.4, 3.6, 0.12, 'pillarA'], ['P', 17.2, 18.2, 0.4, 3.6, 0.12, 'pillarB'], ['M', 0.95, 4.35, 0.3, 3.4, 0.05, 'wire'], ['M', 5.25, 8.55, 0.3, 3.4, 0.05, 'wire2'], ['M', 9.85, 13.05, 0.3, 3.4, 0.05, 'wire'], ['M', 0.02, 0.88, 0.5, 2.1, 0.1, 'cartoon'], ['M', 4.4, 5.2, 0.4, 3.4, 0.1, 'pillarC'], ['M', 8.6, 9.8, 0.4, 3.4, 0.1, 'pillarB'],
    ...times(5, (k) => [['P', 0.8, 3.6, Z(k) + 0.95, Z(k) + 2.5, 0.04, k % 2 ? 'wood' : 'woodUp'], ['P', 14.1, 16.8, Z(k) + 0.95, Z(k) + 2.5, 0.04, k % 2 ? 'woodUp' : 'wood'], ['P', 20.9, 22.3, Z(k) + 0.02, Z(k) + 2.35, 0.04, 'leaf'], ['M', 0.75, 2.6, Z(k) + 0.95, Z(k) + 2.5, 0.04, k % 2 ? 'wood' : 'woodUp'], ['M', 10.2, 13, Z(k) + 0.95, Z(k) + 2.5, 0.04, 'woodUp']])],
  pictures: small(0.7, { white: [190, 304, shutLetters(23)], white2: [300, 262, shutLetters(61)], hall: [280, 219, hall], yellow: [330, 250, lattice('#343a3a', ['#c8c23c', '#8f948c'], 6)], yellow2: [280, 257, lattice('#3d4342', ['#c8c23c', '#5b8f98'], 21)], wire: [230, 210, lattice('#3b3735', ['#8d8880', '#b5b0a8'], 33)], wire2: [230, 216, lattice('#2f2d2c', ['#a39e97', '#8f8a84'], 52)],
    pillarA: [80, 213, pillar(8, ['#26242a', '#8a3a7a', '#a33a32'])], pillarB: [70, 224, pillar(17, ['#a33a32', '#2c3a5e', '#26242a'])], pillarC: [60, 225, pillar(29, ['#b03a34', '#2f8f80'])], cartoon: [80, 149, cartoon], wood: [170, 98, rollers(0.8, '#94714f')], woodUp: [170, 98, rollers(0.35, '#94714f')], leaf: [80, 133, sash('#5b4a3a', 0.45, 1, '#94714f')] }),
  street: [['clear', 'M', 6.5, 1.5, 2.5, 'stuff']],
};

/* North west across the avenue: the flats with brown fronts, and closed shops under them */
const BROWN = 0xb29c86, G3 = 4.6, H3 = 2.85, X = (k) => G3 + H3 * k;
const flatsRing = [[-35.3, -5, 2], [-34.7, -6.7, 2], [-37.9, -7.5, 0], [-35.4, -18.5, 2], [-21.3, -16.2, 1], [-23.7, -2.3, 0]], FE = long(flatsRing, 4), FN = long(flatsRing, 3), FS = long(flatsRing, 5);
const brownFlats = {
  name: 'patision-metsovou flats', at: AT, seed: 25901, levels: 6, gf: G3, fh: H3, back: 0, first: 1, paint: BROWN, slab: [0.3, 0xb8a794], worn: 0.35, flats: { rail: 'bars', iron: 0xaaa79e, cloth: false },
  ring: flatsRing, frames: { E: { wall: 4 }, N: { wall: 3 }, S: { wall: 5 } },
  storeys: { 4: [[10.1, 'flats', { tint: 0x8d6d58, deep: 1.4 }], [FE, 'blind']], 3: [[4, 'blind'], [11, 'flats'], [FN, 'blind']], 5: [[FS, 'blind', { worn: 0.8 }]] },
  plain: [['E', 0, null, -1, G3, 0, 0xb7ab9b], ['N', 0, null, -1, G3, 0, 0xb7ab9b], ['S', 0, null, -1, G3, 0, 0xa89a86]],
  panes: [], boxes: [['E', 0, FE, 3.4, G3 - 0.05, 0, 0.25, 0xbfb2a0], ['N', 0, FN, 3.4, G3 - 0.05, 0, 0.25, 0xbfb2a0], ['E', 0, 10.1, X(5) - 0.1, X(5) + 0.35, 0, 1.4, 0xc4b8a6], ['E', 10.1, FE, X(5) - 0.1, X(5) + 0.35, -0.3, 0.05, BROWN], ...[0, 4.2, 8.6, 13.6].map((u) => ['E', u, u + 0.4, -0.8, 3.4, 0, 0.1, 0xa89c8d]),
    ...[[2.5, 1], [7.6, 4], [5.6, 3], [2.2, 0]].map(([u, k]) => ['E', u, u + 0.85, X(k) + 1.9, X(k) + 2.5, 0.05, 0.4, 0xd5d3cb]), ['E', 0.2, 9.8, X(5) + 2.3, X(5) + 2.38, -2.2, -0.6, 0x8d8b85], ...[0.3, 5, 9.6].map((u) => ['E', u, u + 0.08, X(5) + 0.35, X(5) + 2.3, -0.7, -0.62, 0x8d8b85])],
  cloths: [['E', 0.3, 6.3, X(1) + H3 - 0.3, 1.45, 0.3, 0x33506e], ['E', 6.4, 9.9, X(0) + H3 - 0.3, 1.45, 1.5, 0xc9c4b8]],
  rails: [['E', 0, 10.1, X(5) + 0.35, 0.6, 1.3, 'bars', 0xaaa79e], ['N', 0, FN, X(5), 0.95, 0, 'bars', 0xaaa79e]],
  boards: [['E', 0.42, 4.18, 0, 3.35, 0.05, 'left'], ['E', 4.62, 8.58, 0, 3.35, 0.05, 'middle'], ['E', 9.02, 13.58, 0, 3.35, 0.05, 'right'], ['N', 0.6, 4.6, 0, 3.35, 0.05, 'left'],
    ...times(5, (k) => [['E', 11, 13.1, X(k) + 0.5, X(k) + 2.4, 0.04, ['open', 'open', 'brown', 'pale', 'pale'][k]], ['N', 1.6, 3.2, X(k) + 0.9, X(k) + 2.3, 0.04, 'pale'], ['N', 12, 13.4, X(k) + 0.9, X(k) + 2.3, 0.04, 'brown']])],
  pictures: small(0.7, { left: [260, 232, roller('#8b8a84', '#b9654e', '#3f7f66', 14)], middle: [270, 228, roller('#96958f', '#8fb0a0', '#4b5f7a', 92)], right: [300, 220, roller('#7f7e7a', '#c9c6bf', '#3a3840', 35)], open: [130, 118, sash('#d9d5cb', 0, 2)], brown: [130, 118, sash('#d9d5cb', 0.6, 2, '#7a5444')], pale: [130, 118, sash('#d9d5cb', 0.75, 1, '#cdc9bf')] }),
};

/* The old mansion of four storeys beyond the side street */
const SUN = 0xdcc99f, STONE = 0xc9bb9b, IRON = 0x4a4a4e, G4 = 6.8, H4 = 4.4, V = (k) => G4 + H4 * k, END = V(3);
const oldRing = [[-40.5, -56.4, 1], [-14.1, -51.3, 1], [-20.1, -20.8, 1], [-30.3, -22.8, 2], [-29.5, -26.5, 2], [-45.7, -29.6, 0]], OE = long(oldRing, 1), ON = long(oldRing, 0), OS = long(oldRing, 2);
const BAYS = [3.75, 7.7, 11.65, 15.6, 19.55, 23.4, 27.3], NORTH = [3.4, 7.4, 11.4, 15.5, 19.5, 23.5], SOUTH = [2.8, 7.2];
/** A window as they all are there: a frame with ears, a hood on two consoles, blue panes between white bars. */
const tall = (arch) => (g, w, h) => {
  ground(g, w, h, '#dcc99f'); (g.fillStyle = '#efe5cb'), g.fillRect(w * 0.12, h * 0.1, w * 0.76, h), (g.fillStyle = '#a89878'), g.fillRect(w * 0.04, h * 0.02, w * 0.92, h * 0.035), (g.fillStyle = '#efe5cb'), g.fillRect(w * 0.02, 0, w * 0.96, h * 0.03), (g.fillStyle = '#c0b08d'), g.fillRect(w * 0.12, h * 0.1, 3, h), g.fillRect(w * 0.88 - 3, h * 0.1, 3, h);
  g.save(), g.beginPath(); if (arch) g.moveTo(w * 0.24, h), g.lineTo(w * 0.24, h * 0.24), g.quadraticCurveTo(w * 0.5, h * 0.1, w * 0.76, h * 0.24), g.lineTo(w * 0.76, h); else g.rect(w * 0.24, h * 0.16, w * 0.52, h); g.clip();
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#4b648c'), f.addColorStop(1, '#2a3852'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = '#d9dbd8'); for (const x of [0.24, 0.48, 0.725]) g.fillRect(w * x, 0, w * 0.04, h); g.fillRect(0, h * 0.38, w, 4), g.fillRect(0, h * 0.68, w, 2), g.restore();
};
const louvred = (g, w, h) => { tall(false)(g, w, h); (g.fillStyle = '#6b6157'), g.fillRect(w * 0.24, h * 0.16, w * 0.52, h); (g.fillStyle = '#3f3933'); for (let y = h * 0.18; y < h; y += 6) for (const x of [0.27, 0.4, 0.53, 0.66]) g.fillRect(w * x, y, w * 0.085, 2.5); (g.fillStyle = '#4b443d'), g.fillRect(w * 0.49, h * 0.16, 3, h); };
const portal = (g, w, h) => {
  ground(g, w, h, '#d3c29c'); (g.fillStyle = '#ebe0c5'), g.fillRect(w * 0.06, h * 0.08, w * 0.2, h), g.fillRect(w * 0.74, h * 0.08, w * 0.2, h), g.fillRect(0, 0, w, h * 0.09), (g.fillStyle = '#a89878'), g.fillRect(0, h * 0.09, w, 4); for (const x of [0.13, 0.19, 0.81, 0.87]) g.fillRect(w * x, h * 0.14, 2, h);
  (g.fillStyle = '#251b16'), g.beginPath(), g.moveTo(w * 0.29, h), g.lineTo(w * 0.29, h * 0.26), g.quadraticCurveTo(w * 0.5, h * 0.12, w * 0.71, h * 0.26), g.lineTo(w * 0.71, h), g.fill(), (g.fillStyle = '#4a3024'); for (const x of [0.32, 0.51]) g.fillRect(w * x, h * 0.36, w * 0.17, h * 0.62); (g.fillStyle = '#e3dfd2'); for (const x of [0.44, 0.53]) g.fillRect(w * x, h * 0.62, w * 0.035, h * 0.08);
};
/** The lowest courses, with black letters all along. */
const stones = (seed, sprayed) => (g, w, h) => {
  ground(g, w, h, '#c6b793'); (g.fillStyle = '#a2947a'); for (const y of [0.02, 0.27, 0.52, 0.77]) g.fillRect(0, h * y, w, 3); for (let y = 0; y < 4; y++) for (let x = (y % 2) * 26; x < w; x += 52) g.fillRect(x, h * (0.02 + 0.25 * y), 2, h * 0.25);
  if (sprayed) for (const [x, wide, fill, line] of sprayed) piece(g, w * x, h * 0.25, w * wide, h * 0.62, fill, line, (seed += 7)); soot(g, w, h, seed, 0.22);
};
const teeth = (g, w, h) => { ground(g, w, h, '#cbbb97'); for (let x = 6; x < w; x += 43) (g.fillStyle = '#efe5cb'), g.beginPath(), g.moveTo(x, 0), g.lineTo(x + 22, 0), g.quadraticCurveTo(x + 20, h * 0.8, x + 5, h * 0.95), g.lineTo(x, h * 0.9), g.fill(), (g.fillStyle = '#8c7d60'), g.fillRect(x + 23, 0, 5, h * 0.8); };
const balcony = (f, a, z, y, stone) => [['b', f, a, z, y - 0.24, y, 0, 1.05, STONE], ...[a + 0.12, z - 0.4].map((u) => ['b', f, u, u + 0.28, y - 0.85, y - 0.24, 0, 0.75, STONE]), ...(stone ? [a, ...(z - a > 4 ? [(a + z) / 2 - 0.2] : []), z - 0.4].map((u) => ['b', f, u, u + 0.4, y, y + 0.98, 0.72, 1.05, 0xe2d6b8]) : []), ['r', f, a, z, y, 0.92, 0.98, 'ornate', IRON]];
const all = [...[1, 0].flatMap((k) => [[BAYS[0] - 1, BAYS[1] + 1], [BAYS[3] - 1.2, BAYS[3] + 1.2], [BAYS[5] - 1, BAYS[6] + 1]].flatMap(([a, z]) => balcony('E', a, z, V(k), true))), ...[0, 1, 3, 5, 6].flatMap((b) => balcony('E', BAYS[b] - 1, BAYS[b] + 1, V(2), false)), ...[1, 0].flatMap((k) => [[NORTH[0] - 1, NORTH[1] + 1], [NORTH[4] - 1, NORTH[5] + 1]].flatMap(([a, z]) => balcony('N', a, z, V(k), true)))];
const mansion = {
  name: 'patision-metsovou mansion', at: AT, seed: 21165, levels: 4, gf: G4, fh: H4, back: 0, first: 9, paint: SUN, worn: 0.3,
  ring: oldRing, frames: { N: { wall: 0 }, E: { wall: 1 }, S: { wall: 2 } }, storeys: { 0: [[ON, 'blind']], 1: [[OE, 'blind']], 2: [[OS, 'blind']] },
  plain: ['N', 'E', 'S'].flatMap((f) => [[f, 0, null, 1.85, G4, 0, SUN], [f, 0, null, -1, 1.85, 0, STONE]]),
  panes: [],
  boxes: [...all.filter(([t]) => t === 'b').map(([, ...b]) => b), ...[['E', OE], ['N', ON], ['S', OS]].flatMap(([f, l]) => [[f, 0, l, END + 0.55, END + 1.25, -0.5, 0, SUN], ...times(Math.round(l / 4), (k) => [[f, (k * (l - 1.3)) / (Math.round(l / 4) - 1), (k * (l - 1.3)) / (Math.round(l / 4) - 1) + 1.3, END + 1.25, END + 1.75, -0.55, 0.05, 0xe2d6b8]])]), ['E', 13.6, 17.6, -0.4, 0.4, 0, 0.7, 0xd0c7b2]],
  rails: all.filter(([t]) => t === 'r').map(([, ...r]) => r),
  sweeps: [[[0, 1.8], [0.12, 1.84], [0.12, 2.02], [0, 2.08]], [[0, G4 - 0.5], [0.14, G4 - 0.45], [0.18, G4 - 0.2], [0, G4 - 0.14]], [[0, V(1) - 0.35], [0.12, V(1) - 0.3], [0.14, V(1) - 0.12], [0, V(1) - 0.06]], [[0, V(2) - 0.35], [0.12, V(2) - 0.3], [0.14, V(2) - 0.12], [0, V(2) - 0.06]], [[0, END - 0.1], [0.75, END], [0.9, END + 0.25], [0.95, END + 0.5], [-0.1, END + 0.6]]].map((profile) => ({ path: [['S', 0], ['S'], ['E'], ['N']], col: 0xe2d6b8, profile })),
  boards: [...[['E', BAYS], ['N', NORTH], ['S', SOUTH]].flatMap(([f, us]) => us.flatMap((u, b) => [...(f === 'E' && b === 3 ? [] : [[f, u - 1, u + 1, 2.2, 6.2, 0.03, 'louvred']]), [f, u - 1, u + 1, V(0), V(0) + 3.7, 0.03, 'tall'], [f, u - 1, u + 1, V(1), V(1) + 3.7, 0.03, 'tall'], [f, u - 0.95, u + 0.95, V(2), V(2) + 3.3, 0.03, 'arch']])),
    ['E', 13.7, 17.5, 0.4, 6.25, 0.05, 'portal'], ['E', 0, 13.6, 0, 1.78, 0.03, 'black'], ['E', 17.6, OE, 0, 1.78, 0.03, 'blue'], ['N', 0, ON, 0, 1.78, 0.03, 'bare'], ['S', 0, OS, 0, 1.78, 0.03, 'bareS'], ...[['E', OE], ['N', ON], ['S', OS]].map(([f, l]) => [f, 0, l, END - 0.85, END - 0.12, 0.05, f === 'S' ? 'teethS' : 'teeth']),
    ['E', 0.5, 1.6, 3.4, 5, 0.06, 'plateA'], ['E', 0.45, 1.75, 2.35, 3.05, 0.06, 'neon', 0.7], ['E', 22.5, 24.3, 2.3, 2.95, 0.08, 'notice']],
  pictures: small(0.85, { tall: [100, 185, tall(false)], arch: [95, 165, tall(true)], louvred: [100, 200, louvred], portal: [190, 292, portal], black: [680, 89, stones(5, [[0.16, 0.36, '#1d1c1c', '#e4ded0'], [0.55, 0.32, '#1d1c1c', '#e4ded0']])], blue: [670, 89, stones(9, [[0.08, 0.2, '#6fa3c4', '#b2453e'], [0.36, 0.2, '#e8e6e0', '#2b2b2e'], [0.66, 0.24, '#d9d4c6', '#34506e']])], bare: [440, 30, stones(3)], bareS: [300, 52, stones(4)], teeth: [700, 18, teeth], teethS: [260, 18, teeth],
    plateA: [88, 128, (g, w, h) => { ground(g, w, h, '#e9e7e0'); (g.fillStyle = '#c23a30'), g.beginPath(), g.arc(w / 2, h * 0.24, w * 0.16, 0, 7), g.fill(), (g.fillStyle = '#26262a'), g.fillRect(w * 0.44, h * 0.16, w * 0.12, h * 0.16), g.fillRect(w * 0.2, h * 0.5, w * 0.6, 7), (g.fillStyle = '#4c4c50'), g.fillRect(w * 0.12, h * 0.66, w * 0.76, h * 0.2); }], neon: [120, 65, (g, w, h) => { ground(g, w, h, '#1b2350'); tags(g, w, h * 0.9, ['#7db6ff'], 4, 5, 3.5), (g.fillStyle = '#e0567a'), g.fillRect(w * 0.2, h * 0.76, w * 0.6, h * 0.1); }], notice: plate(150, 54, '#e4e1d6', []) }),
  glows: [['E', 15.6, 1.5, 2.6, 1.5, 1.3, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_20': { 3022: polosHouse, 22594: rounded, 25901: brownFlats, 21165: mansion } };
