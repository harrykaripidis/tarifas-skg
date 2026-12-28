// Ιωάννου Βαρβάκη with Ιωσήφ Μομφεράτου. Measured on Mapillary 700962281011256, 130549579367272, 987683238609974, 311456277856118, 1341290339728052, 937683476924160, 354525446599314,
// 528062905364872, 535244841453359, 1175902806499993 and 552134619601780 (all February 2022).
// On the fronts to Μομφεράτου that lie in shade, boards without any light come out far too pale by day: hence their 0.03.
// Βαρβάκη has no pavement here in the game, so the orange trees, the bins and the bus stop before the bakery and the market are left out: they would stand in the road.
// The walls of the market and the bakery stand about a metre behind the line of the map: what was measured in two photos has been carried forward on to that line.
import { BAKERY, BIG, DOOR, MARKET, OFFICE, SHOP, WINDOW, ground, plate, says } from './draw.js';

const AT = [1000, -1720];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const blob = (g, x, y, r, col) => ((g.fillStyle = col), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill());
const roller = (col, dark, step = 7) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += step) g.fillRect(0, y, w, step * 0.4); };
/** Strokes like writing that nobody can read. */
const scrawl = (g, x, y, w, h, col, seed) => {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = 3), g.beginPath();
  for (let k = 0; k < w / 11; k++) g.moveTo(x + k * 11, y + h * r()), g.lineTo(x + k * 11 + 9 * r(), y + h * r()), g.lineTo(x + k * 11 + 10, y + h * r());
  g.stroke();
};

const PINK = 0xcf8f80, PINKS = '#cc8878', GREY = 0x8d8a87, PALE = 0xc9c6bf;
const cross = (g, x, y, r) => { (g.fillStyle = '#e9e7e2'), g.fillRect(x - r, y - r * 0.36, r * 2, r * 0.72), g.fillRect(x - r * 0.36, y - r, r * 0.72, r * 2), blob(g, x, y - r * 0.15, r * 0.34, '#4f9a55'); };
function clinic(g, w, h) {
  ground(g, w, h, PINKS), cross(g, w * 0.5, h * 0.24, w * 0.19);
  says(g, 'ΙΠΠΟΚΡΑΤΗΣ', w / 2, h * 0.56, w * 0.88, 'plain', h * 0.115, '#f3efea');
  says(g, 'ΔΙΑΓΝΩΣΤΙΚΟ', w / 2, h * 0.73, w * 0.82, 'plain', h * 0.1, '#f3efea'), says(g, 'ΚΕΝΤΡΟ', w / 2, h * 0.86, w * 0.6, 'plain', h * 0.1, '#f3efea');
}
function posters(g, w, h) {
  ground(g, w, h, PINKS); const r = dice(23);
  for (let k = 0; k < 15; k++) { const x = w * 0.84 * r(), y = h * 0.8 * r(); (g.fillStyle = ['#d9b7c4', '#5b3f78', '#e3ddd2', '#8fc0b8', '#e2cf4a', '#c98fa6'][k % 6]), g.fillRect(x, y, w * 0.26, h * 0.24), (g.fillStyle = 'rgba(30,25,40,.55)'); for (let i = 1; i < 5; i++) g.fillRect(x + 4, y + i * h * 0.045, w * (0.08 + 0.12 * r()), 3); }
}
function painted(g, w, h) {
  ground(g, w, h, PINKS); (g.fillStyle = '#d9cfc8'), g.fillRect(w * 0.06, h * 0.36, w * 0.8, h * 0.24), g.fillRect(w * 0.12, h * 0.7, w * 0.74, h * 0.22);
  scrawl(g, w * 0.08, h * 0.08, w * 0.8, h * 0.2, '#7d4a78', 5), scrawl(g, w * 0.1, h * 0.38, w * 0.72, h * 0.2, '#9c2f35', 9), scrawl(g, w * 0.16, h * 0.72, w * 0.64, h * 0.18, '#9c2f35', 14);
}
function shutDoor(g, w, h) {
  ground(g, w, h, '#23292a'); (g.fillStyle = '#4b5554'); for (let y = 6; y < h; y += 13) g.fillRect(0, y, w, 5);
  (g.fillStyle = '#17191a'), g.fillRect(w / 2 - 3, 0, 6, h), (g.fillStyle = '#c6c9c6'), g.fillRect(w * 0.42, h * 0.42, 4, h * 0.2), g.fillRect(w * 0.55, h * 0.42, 4, h * 0.2);
}
/** A parapet with its floor: open above, so that the windows behind it stay in sight. */
const balcony = (f, a, b, y, o, high, col = GREY) => [[f, a, b, y - 0.2, y, 0, o, col], [f, a, b, y, y + high, o - 0.12, o, col]];
const hippocrates = {
  name: 'varvaki-momferatou clinic', at: AT, seed: 22464, levels: 5, gf: 3.2, fh: 3.05, back: 0, first: 9, paint: PALE, slab: [0.2, GREY],
  ring: [[-15.2, -0.5, 1], [-4.8, 1.9, 1], [-8.2, 16.3, 0], [-16.5, 14.4, 2], [-15.2, 8.9, 2], [-17.4, 8.4, 0]],
  frames: { V: { wall: 0 }, M: { wall: 1 } },
  storeys: { 0: [[10.67, 'blind']], 1: [[14.79, 'blind']] },
  plain: [['V', 0, 7.1, -0.8, 3.2, 0, PINK], ['V', 7.1, null, -0.8, 3.2, 0, PALE], ['M', 0, null, -0.8, 3.2, 0, PINK]],
  panes: [
    ['M', 0.9, 14.2, 3.7, 5.6, 0.04, BIG, OFFICE, 7, 1], ['V', 0.5, 7.1, 3.7, 5.6, 0.04, BIG, OFFICE, 4, 1], ['V', 7.4, 9.2, 2.6, 5.7, 0.04, BIG, OFFICE, 2, 1],
    ...[2, 3, 4].flatMap((k) => [['M', 1.5, 11.8, 3.6 + 3.05 * (k - 0.15), 5.7 + 3.05 * (k - 0.15), 0.04, WINDOW, OFFICE, 6, k], ['V', 1.2, 7.4, 3.6 + 3.05 * (k - 0.15), 5.7 + 3.05 * (k - 0.15), 0.04, WINDOW, OFFICE, 4, k]]),
  ],
  boxes: [
    ...[0.75, 1.5, 2.25].flatMap((y) => [['M', 0, 4.9, y, y + 0.025, 0, 0.012, 0xa56c5f], ['V', 1.5, 7.05, y, y + 0.025, 0, 0.012, 0xa56c5f]]),
    ['M', 0.4, 15.35, 3.08, 3.24, 0, 0.6, GREY], ['V', -0.58, 7.3, 3.07, 3.23, 0, 0.58, GREY],
    ...[0, 1, 2, 3, 4, 5, 6].flatMap((k) => [['M', 0.6, 15.34, 3.5 + 0.32 * k, 3.57 + 0.32 * k, 0.5, 0.56, 0x8a8781], ['V', -0.55, 7.2, 3.51 + 0.32 * k, 3.58 + 0.32 * k, 0.5, 0.55, 0x8a8781]]),
    ...[0.7, 4.2, 7.7, 11.2, 14.6].map((u) => ['M', u, u + 0.07, 3.24, 5.8, 0.42, 0.5, 0x6f6c68]), ...[0.6, 3.8, 7].map((u) => ['V', u, u + 0.07, 3.23, 5.8, 0.42, 0.5, 0x6f6c68]),
    ...balcony('M', 1, 12, 6.1, 1, 1), ...balcony('V', 1, 8, 6.1, 1, 1), ...balcony('M', 1, 12, 9.15, 1, 1), ...balcony('V', 1, 8, 9.15, 1, 1),
    ['M', 12, 15.6, 5.8, 11.9, 0, 0.8, PINK], ['V', -0.79, 1, 5.81, 11.89, 0, 1, PINK],
    ...balcony('M', 1.2, 16.4, 12.2, 1.6, 1.1), ...balcony('V', -1.58, 8, 12.19, 1.58, 1.1), ...balcony('M', 1.2, 16.4, 15.25, 1.6, 0.9), ...balcony('V', -1.58, 8, 15.24, 1.58, 0.9),
    ['V', 2.7, 3.5, -0.3, 1.1, 0.05, 0.5, 0x77787a], ['V', 3.6, 4.5, -0.3, 1.3, 0.05, 0.55, 0x2f6d4c], ['V', 9.5, 9.9, -0.8, 15.4, 0, 0.3, 0xd6d3cb], ['V', 9.95, 10.6, 2.3, 2.9, 0.02, 0.4, 0xd9d8d2],
  ],
  rails: [['M', 1.2, 16.3, 16.15, 0.4, 1.5, 'bars', 0x9fa9b8], ['V', -1.4, 8, 16.15, 0.4, 1.5, 'bars', 0x9fa9b8]],
  boards: [
    ...[1.05, 2.3, 3.5, 11.75, 13].map((u) => ['M', u, u + 0.55, 0.65, 2.45, 0.05, 'varvaki-momferatou slit', 0.03]), ['V', 0.95, 1.4, 0.75, 2.4, 0.05, 'varvaki-momferatou slit'],
    ['M', 4.95, 6.8, 0, 2.3, 0.05, 'varvaki-momferatou shut', 0.03], ['M', 9.3, 10.45, 0, 2.35, 0.05, 'varvaki-momferatou grey', 0.03], ['M', 5.1, 10.9, 2.6, 2.95, 0.05, 'varvaki-momferatou name', 0.03],
    ['M', 6.95, 9.15, 0.3, 2.1, 0.03, 'varvaki-momferatou painted', 0.03], ['M', 13.65, 14.75, 0.3, 1.9, 0.03, 'varvaki-momferatou posters', 0.03], ['V', 0.02, 0.92, 0.4, 2, 0.03, 'varvaki-momferatou posters'], ['V', 4.7, 6.95, 0.3, 2.1, 0.03, 'varvaki-momferatou painted'],
    ['V', 7.4, 9.2, 0, 2.4, 0.05, 'varvaki-momferatou iron'], ['M', 12.4, 15.1, 7.2, 10.4, 0.83, 'varvaki-momferatou clinic', 0.03], ['V', -0.7, 0.9, 7.6, 9.5, 1.03, 'varvaki-momferatou clinic'], ['M', 9.4, 12.2, 4.5, 5.5, 0.6, 'varvaki-momferatou let', 0.03],
  ],
  pictures: {
    'varvaki-momferatou slit': [56, 180, (g, w, h) => { ground(g, w, h, '#5d5f5e'), (g.fillStyle = '#1f2628'), g.fillRect(5, 5, w - 10, h - 10), (g.fillStyle = 'rgba(190,205,210,.2)'), g.fillRect(w * 0.55, 5, w * 0.2, h - 10); }],
    'varvaki-momferatou shut': [180, 224, shutDoor], 'varvaki-momferatou grey': [60, 120, roller('#77787a', '#747577')], 'varvaki-momferatou iron': [140, 187, (g, w, h) => { ground(g, w, h, '#85888c'); (g.fillStyle = '#4e5256'); g.fillRect(w / 2 - 1, 0, 3, h); for (const x of [0.12, 0.3, 0.6, 0.78]) g.fillRect(w * x, h * 0.2, w * 0.07, h * 0.34); }],
    'varvaki-momferatou name': plate(640, 39, PINKS, [['ΙΠΠΟΚΡΑΤΗΣ  ΔΙΑΓΝΩΣΤΙΚΟ  ΚΕΝΤΡΟ', 0.54, 'plain', 31, '#e4d9cf']]), 'varvaki-momferatou painted': [220, 180, painted], 'varvaki-momferatou posters': [130, 190, posters], 'varvaki-momferatou clinic': [270, 320, clinic],
    'varvaki-momferatou let': [252, 90, (g, w, h) => { ground(g, w, h, '#e6e4e0'), (g.fillStyle = '#39405e'), g.fillRect(0, h * 0.46, w, h * 0.54), says(g, 'ΔΙΑΤΙΘΕΤΑΙ', w / 2, h * 0.25, w * 0.85, 'plain', h * 0.34, '#b3393c'), scrawl(g, w * 0.08, h * 0.58, w * 0.84, h * 0.28, '#e6e4e0', 31); }],
  },
};

const SAND = 0xf0e4cb, WHITE = 0xfaf8f2, LOUVRE = 'varvaki-momferatou louvre';
const ab = (g, x, y, s) => {
  (g.fillStyle = '#eef4f7'), g.beginPath(), g.roundRect(x, y, s, s, s * 0.16), g.fill(), (g.fillStyle = '#2b86c4'), g.beginPath(), g.roundRect(x + s * 0.05, y + s * 0.05, s * 0.9, s * 0.9, s * 0.13), g.fill();
  says(g, 'A', x + s * 0.6, y + s * 0.3, s * 0.5, 'plain', s * 0.5, '#ffffff', 800), says(g, 'B', x + s * 0.36, y + s * 0.72, s * 0.5, 'plain', s * 0.5, '#ffffff', 800);
};
function city(g, w, h) {
  ground(g, w, h, '#2f9a47'); (g.fillStyle = '#28883d'); for (const y of [0.25, 0.5, 0.75]) g.fillRect(w * 0.7, h * y, w * 0.3, 2);
  ab(g, w * 0.23, h * 0.12, h * 0.74), says(g, 'city', w * 0.58, h * 0.46, w * 0.34, 'plain', h * 0.72, '#f7f8f4', 800);
}
/** The glued windows on Μομφεράτου: pale green film, a big photograph of greens or of red lettuce, round smiles at the foot. */
const glued = (bars, leaf, from, to, logo) => (g, w, h) => {
  ground(g, w, h, '#a9cfc0'); const r = dice(bars * 7 + 3);
  if (leaf) { (g.fillStyle = leaf[0]), g.fillRect(w * from, h * 0.42, w * (to - from), h * 0.58); g.save(), g.beginPath(), g.rect(w * from, h * 0.3, w * (to - from), h * 0.7), g.clip(); for (let k = 0; k < 150; k++) blob(g, w * (from + (to - from) * r()), h * (0.5 + 0.5 * r()), h * (0.02 + 0.05 * r()), leaf[k % leaf.length]); g.restore(); }
  for (let k = 0; k < bars; k++) { const x = (w * (k + 0.5)) / bars; if (leaf && x / w > from && x / w < to) continue; (g.strokeStyle = '#4f9a86'), (g.lineWidth = 3), g.beginPath(), g.arc(x, h * 0.86, h * 0.065, 0, 7), g.stroke(), g.beginPath(), g.arc(x, h * 0.86, h * 0.035, 0.3, 2.8), g.stroke(), (g.fillStyle = '#5da48f'); for (let i = 0; i < 4; i++) g.fillRect(x - w * 0.03, h * (0.5 + 0.035 * i), w * (0.03 + 0.03 * r()), 3); }
  if (logo) { const s = h * 0.24, x = (w * 1.5) / bars - s / 2; (g.fillStyle = '#2f9a47'), g.fillRect(x, h * 0.07, s, s * 1.2), ab(g, x + s * 0.25, h * 0.09, s * 0.5), says(g, 'city', x + s / 2, h * 0.07 + s * 0.92, s * 0.8, 'plain', s * 0.38, '#fff', 800); }
  (g.fillStyle = '#39423f'); for (let k = 0; k <= bars; k++) g.fillRect((w * k) / bars - 2, 0, 5, h); g.fillRect(0, 0, w, 4), g.fillRect(0, h - 4, w, 4);
};
function offers(g, w, h) {
  ground(g, w, h, '#1e2622'); for (let k = 0; k < 4; k++) { const x = w * (0.02 + 0.25 * k); (g.fillStyle = k ? '#f0eee6' : '#2f9a47'), g.fillRect(x, h * 0.06, w * 0.21, h * 0.88), (g.fillStyle = k ? '#cc2f33' : '#a8d8a8'), g.fillRect(x + w * 0.02, h * (k ? 0.55 : 0.3), w * 0.17, h * (k ? 0.26 : 0.05)), (g.fillStyle = '#8fae5a'), g.fillRect(x + w * 0.03, h * 0.16, w * 0.13, h * (k ? 0.3 : 0.05)); }
}
function peppers(g, w, h) { ground(g, w, h, '#2f7a35'); const r = dice(12); for (let k = 0; k < 60; k++) blob(g, w * r(), h * (0.3 + 0.7 * r()), h * (0.06 + 0.1 * r()), ['#5fae3f', '#8cc152', '#c4302b', '#3c8a35'][k % 4]); (g.fillStyle = '#26302a'), g.fillRect(w / 2 - 2, 0, 5, h), g.fillRect(0, 0, w, 4); }
function loaves(g, w, h) { ground(g, w, h, '#3a3c3d'); for (let k = 0; k < 6; k++) (g.fillStyle = k % 2 ? '#b9b7b2' : '#d8d6d0'), g.beginPath(), g.ellipse(w * (0.12 + 0.15 * k), h * 0.55, w * 0.06, h * 0.42, 0.45, 0, 7), g.fill(); (g.fillStyle = '#26282a'), g.fillRect(w / 2 - 2, 0, 5, h); }
const flat = { rail: 'wall', iron: WHITE, cloth: false };
const market = {
  name: 'varvaki-momferatou market', at: AT, seed: 22860, levels: 6, gf: 5.4, fh: 3.1, back: 1, first: 1, paint: SAND, slab: [0.26, WHITE], flats: flat,
  ring: [[20.8, 7.2, 0], [17.7, 19.6, 2], [16.2, 27.9, 2], [10, 26.6, 2], [7.5, 37.7, 0], [-2.9, 35.4, 1], [4, 3.4, 1]],
  frames: { M: { wall: 5 }, V: { wall: 6 } },
  storeys: { 5: [[0.3, 'blind'], [9.5, 'flats'], [19, 'flats'], [28.5, 'flats'], [32.73, 'blind']], 6: [[1.2, 'blind'], [9, 'flats'], [16.9, 'flats'], [17.22, 'blind']] },
  plain: [['M', 0, null, -0.8, 5.4, 0, SAND], ['V', 0, null, -0.8, 5.4, 0, SAND]],
  panes: [['V', 3.7, 9.3, 0, 2.7, 0.04, BIG, MARKET, 3], ['V', 2.35, 3.15, 0, 2.4, 0.04, DOOR], ['V', 14.55, 15.2, 3.4, 5, 0.04, WINDOW, 0, 1, 1]],
  boxes: [
    ['V', 3.35, 9.65, 2.7, 4.2, 0, 0.35, 0x2f9a47], ...[5.55, 12.45, 19.95].map((u) => ['M', u, u + 0.55, -0.8, 5.1, 0, 0.12, 0xeee3cb]), ['M', 1.6, 28, 0.42, 0.6, 0, 0.14, 0xcfc3aa],
  ],
  rails: [['M', 7.7, 8.7, -0.05, 0.75, 1.7, 'bars', 0xd8b84a], ['M', 17.4, 18.4, -0.05, 0.75, 1.7, 'bars', 0xd8b84a]],
  street: [['clear', 'M', 25.9, 1.4, 1.5, 'tree'], ['orange', 'M', 10.8, 1.4, 0.8], ['orange', 'M', 15, 1.4, 1], ['orange', 'M', 20.3, 1.4, 1.1]],
  boards: [
    ['V', 3.36, 9.64, 2.72, 4.18, 0.38, 'varvaki-momferatou city', 0.6], ['V', 0.1, 2.9, 3.6, 5, 0.05, LOUVRE], ['V', 9.85, 13, 3.6, 5, 0.05, LOUVRE], ['V', 3.6, 9.4, 4.35, 5, 0.05, LOUVRE],
    ['V', 0.35, 2.25, 0.8, 2.4, 0.05, 'varvaki-momferatou loaves', 0.1], ['V', 9.95, 12.95, 0.8, 2.6, 0.05, 'varvaki-momferatou peppers', 0.2], ['V', 6.9, 9.25, 1.2, 2.6, 0.08, 'varvaki-momferatou offers', 0.2], ['V', 14.55, 15.2, 0.5, 2.6, 0.05, 'varvaki-momferatou green', 0.1],
    ['M', 1.65, 5.5, 0.6, 5, 0.05, 'varvaki-momferatou veg', 0.15], ['M', 6.15, 12.4, 0.6, 5, 0.05, 'varvaki-momferatou lettuce', 0.15], ['M', 13.05, 19.9, 0.6, 5, 0.05, 'varvaki-momferatou film', 0.15], ['M', 20.55, 27.9, 0.6, 5, 0.05, 'varvaki-momferatou film', 0.15],
  ],
  pictures: {
    'varvaki-momferatou city': [640, 149, city], [LOUVRE]: [200, 90, roller('#6d665f', '#3b3835', 9)], 'varvaki-momferatou loaves': [160, 135, loaves], 'varvaki-momferatou peppers': [240, 144, peppers], 'varvaki-momferatou offers': [235, 140, offers],
    'varvaki-momferatou green': [65, 210, (g, w, h) => { ground(g, w, h, '#2f9a47'); (g.fillStyle = '#b8dfb6'); for (let k = 0; k < 7; k++) g.fillRect(w * 0.2, h * (0.12 + 0.07 * k), w * 0.6, 4); ab(g, w * 0.2, h * 0.7, w * 0.6); }],
    'varvaki-momferatou veg': [330, 377, glued(4, ['#2c3b2a', '#5c8a3a', '#7fae4c', '#7a3340', '#3e6a35', '#c7d6a0'], 0, 0.74, true)], 'varvaki-momferatou lettuce': [500, 352, glued(6, ['#40202a', '#6f2a35', '#8d3d44', '#5a2431', '#a45a58'], 0.18, 0.99, false)], 'varvaki-momferatou film': [440, 283, glued(6, ['#40502f', '#6f8a4a', '#8d3d44', '#8fae62'], 0.36, 0.64, true)],
  },
  glows: [['V', 6.5, 1.3, 3.4, 3, 2, 1.2]],
};

const WOOD = 0x54352c, WOODS = '#54352c', STONE = 0xa08b78, RIB = 'varvaki-momferatou wood';
const planks = (g, w, h) => { ground(g, w, h, WOODS); (g.fillStyle = '#3b241e'); for (let y = 0; y < h; y += h / 9) g.fillRect(0, y, w, 2); };
function andreas(g, w, h) {
  planks(g, w, h); (g.strokeStyle = '#dba53a'), (g.lineWidth = 7), g.beginPath(), g.moveTo(w * 0.2, h * 0.24), g.quadraticCurveTo(w * 0.42, h * 0.02, w * 0.62, h * 0.12), g.stroke();
  says(g, 'Ανδρέας', w * 0.52, h * 0.5, w * 0.94, 'brush', h * 0.62, '#f1eee6'), says(g, 'bakery', w * 0.27, h * 0.87, w * 0.4, 'brush', h * 0.26, '#e0ad3c');
}
const small = (a, b) => (g, w, h) => { ground(g, w, h, '#4a302a'), says(g, a, w * 0.28, h * 0.5, w * 0.46, 'plain', h * 0.62, '#e2ddd3'), says(g, b, w * 0.76, h * 0.5, w * 0.42, 'plain', h * 0.62, '#e2ddd3'), blob(g, w * 0.53, h * 0.54, h * 0.09, '#e0ad3c'); };
function harvest(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#e9a94a'), f.addColorStop(1, '#a4501c'), (g.fillStyle = f), g.fillRect(0, 0, w, h); const r = dice(8);
  for (let k = 0; k < 30; k++) (g.fillStyle = ['#c9772c', '#e2b163', '#8a451b', '#d79343'][k % 4]), g.beginPath(), g.ellipse(w * r(), h * (0.62 + 0.36 * r()), w * 0.08, h * 0.045, r() * 3, 0, 7), g.fill();
  says(g, 'Φρέσκο', w * 0.22, h * 0.13, w * 0.36, 'brush', h * 0.11, '#fff3da'), says(g, 'ζεστό ψωμί', w * 0.24, h * 0.25, w * 0.4, 'brush', h * 0.1, '#fff3da'); (g.fillStyle = '#5a2f22'), g.fillRect(w * 0.5, 0, 8, h), g.fillRect(0, 0, w, 5);
}
function oven(g, w, h) { ground(g, w, h, '#a08b78'); [...'φούρνος'].forEach((c, k) => says(g, c, w / 2, h * (0.12 + 0.127 * k), w * 0.8, 'slab', w * 0.72, '#4b3027')); }
function wheat(g, w, h) { ground(g, w, h, '#a08b78'); (g.strokeStyle = '#4b3027'), (g.lineWidth = 3), g.beginPath(), g.moveTo(w * 0.4, h * 0.95), g.quadraticCurveTo(w * 0.6, h * 0.6, w * 0.5, h * 0.2), g.stroke(); (g.fillStyle = '#4b3027'); for (let k = 0; k < 7; k++) for (const s of [-1, 1]) g.beginPath(), g.ellipse(w * (0.52 + 0.17 * s), h * (0.2 + 0.055 * k), w * 0.08, h * 0.035, 0.5 * s, 0, 7), g.fill(); }
const bakery = {
  name: 'varvaki-momferatou bakery', at: AT, seed: 22853, levels: 6, gf: 5, fh: 3.1, back: 1, first: 1, sun: true, paint: 0xd9d2c4, slab: [0.24, 0xd3d0c8], flats: { rail: 'bars', iron: 0xdedbd3, cloth: 0x2f7a66, stripes: false },
  ring: [[18.8, 31.5, 2], [21.5, 20.5, 2], [17.7, 19.6, 0], [20.8, 7.2, 1], [35.9, 10.9, 1], [30.1, 34.3, 0]],
  frames: { V: { wall: 3 }, S: { wall: 4 } },
  storeys: { 3: [[7.7, 'flats'], [15.2, 'flats'], [15.55, 'blind']], 4: [[0.4, 'blind'], [8, 'flats'], [16, 'flats'], [23.6, 'flats'], [24.07, 'blind']] },
  plain: [['V', 0, 14.5, -0.8, 5, 0, STONE], ['V', 14.5, null, -0.8, 5, 0, 0xddd5c6], ['S', 0, null, -0.8, 5, 0, 0xcfc7b8]],
  panes: [['V', 0.7, 4.2, 0, 3.35, 0.05, BIG, BAKERY, 3], ['V', 5, 8.45, 0.4, 3.35, 0.05, BIG, BAKERY, 2], ['V', 9.1, 10.6, 0.4, 3.35, 0.05, SHOP, BAKERY]],
  boxes: [['V', 0, 14.5, 3.4, 4.75, 0, 0.2, WOOD], ['V', 0.62, 4.28, 2.35, 2.45, 0, 0.1, WOOD], ['V', 4.95, 14, 0.25, 0.42, 0, 0.1, WOOD], ...[0.6, 4.2, 4.95, 8.45, 9.03, 10.6].map((u) => ['V', u, u + 0.08, 0, 3.4, 0, 0.1, WOOD]), ['V', 12, 12.7, 3.85, 4.45, 0.2, 0.3, 0xd8d6cf], ['V', 13.1, 13.8, 3.85, 4.45, 0.2, 0.3, 0xd8d6cf], ['V', 12.08, 12.62, 3.92, 4.38, 0.3, 0.32, 0x2c2b2a], ['V', 13.18, 13.72, 3.92, 4.38, 0.3, 0.32, 0x2c2b2a]],
  boards: [
    ['V', 0, 5, 3.42, 4.73, 0.22, RIB], ['V', 8.2, 11.9, 3.42, 4.73, 0.22, RIB], ['V', 5, 8.2, 3.42, 4.73, 0.23, 'varvaki-momferatou andreas', 0.5], ['V', 1.1, 4.4, 3.8, 4.35, 0.26, 'varvaki-momferatou sweets', 0.4], ['V', 8.7, 11.6, 3.8, 4.35, 0.26, 'varvaki-momferatou snack', 0.4],
    ['V', 10.8, 13.95, 0.42, 3.35, 0.05, 'varvaki-momferatou harvest', 0.25], ['V', 4.32, 4.92, 0.6, 3.2, 0.03, 'varvaki-momferatou oven'], ['V', 0.05, 0.55, 0.8, 2.8, 0.03, 'varvaki-momferatou wheat'], ['V', 8.55, 9, 0.8, 2.8, 0.03, 'varvaki-momferatou wheat'],
  ],
  pictures: {
    [RIB]: [128, 72, planks], 'varvaki-momferatou andreas': [360, 147, andreas], 'varvaki-momferatou sweets': [330, 55, small('bakery', 'sweets')], 'varvaki-momferatou snack': [290, 55, small('café', 'snack')], 'varvaki-momferatou harvest': [330, 307, harvest], 'varvaki-momferatou oven': [66, 286, oven], 'varvaki-momferatou wheat': [50, 200, wheat],
  },
  glows: [['V', 2.5, 1.3, 3, 2.8, 2, 1.2], ['V', 6.8, 1.3, 3, 2.8, 2, 1.2]],
};

const BUFF = 0xc8bda8;
function lattice(g, w, h) {
  ground(g, w, h, '#3a3c38'); for (const [a, b, c] of [[0.02, 0.2, '#8d8770'], [0.22, 0.4, '#8d8770'], [0.46, 0.7, '#46504a'], [0.73, 0.97, '#58625a']]) (g.fillStyle = c), g.fillRect(w * a, h * 0.08, w * (b - a), h * 0.88);
  (g.fillStyle = '#2f8a6a'), g.fillRect(w * 0.83, h * 0.36, w * 0.03, h * 0.24), g.fillRect(w * 0.8, h * 0.44, w * 0.09, h * 0.08), (g.fillStyle = '#d8d3c4'), g.fillRect(w * 0.41, 0, w * 0.035, h), g.fillRect(w * 0.705, 0, w * 0.02, h), g.fillRect(w * 0.205, 0, w * 0.012, h);
  (g.strokeStyle = 'rgba(205,200,188,.75)'), (g.lineWidth = 1.5), g.beginPath(); for (let x = -h; x < w; x += 15) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke();
}
function garage(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#262421'), f.addColorStop(1, '#5d574d'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#6c675c'), g.fillRect(w * 0.3, h * 0.25, w * 0.26, h * 0.4), (g.fillStyle = '#201f1d'), g.fillRect(w * 0.62, h * 0.25, w * 0.16, h * 0.42), (g.fillStyle = '#8b8576'), g.fillRect(w * 0.03, h * 0.4, w * 0.08, h * 0.22), g.fillRect(w * 0.13, h * 0.42, w * 0.07, h * 0.18);
}
const pharmacy = {
  name: 'varvaki-momferatou pharmacy', at: AT, seed: 22467, levels: 6, gf: 3.2, fh: 3, back: 1, first: 1, sun: true, paint: BUFF, slab: [0.28, 0xcdc3b0], flats: { rail: 'ornate', iron: 0x26262a, cloth: 0xd2cec4, stripes: false }, worn: 0.35,
  ring: [[-8.2, 16.3, 1], [-10.2, 25.7, 0], [-26.9, 21.9, 2], [-26.2, 15.3, 2], [-17.2, 17, 2], [-16.5, 14.4, 0]],
  frames: { M: { wall: 0 } },
  storeys: { 0: [[9.3, 'flats'], [9.61, 'blind']] },
  plain: [['M', 0, null, -0.8, 3.2, 0, BUFF, 0.5]],
  boxes: [['M', 4, 9.5, 2.5, 3.02, 0, 0.18, 0xcfcabc], ['M', 3.85, 4.15, -0.8, 2.5, 0, 0.1, 0xb9ae9b]],
  cloths: [['M', 4.6, 9.2, 5.95, 1.9, 0.8, 0xd2cec4]],
  boards: [['M', 0.25, 3.8, 0, 2.7, 0.04, 'varvaki-momferatou garage', 0.03], ['M', 4.2, 9.4, 0.05, 2.48, 0.05, 'varvaki-momferatou lattice', 0.03], ['M', 4.05, 9.45, 2.52, 3, 0.2, 'varvaki-momferatou chemist', 0.15]],
  pictures: { 'varvaki-momferatou garage': [230, 175, garage], 'varvaki-momferatou lattice': [440, 206, lattice], 'varvaki-momferatou chemist': plate(540, 48, '#cfcabc', [['ΦΑΡΜΑΚΕΙΟ', 0.54, 'plain', 42, '#22875f']]) },
};

const ASH = 0xbab4a8;
function shutters(g, w, h) { ground(g, w, h, '#8f938a'); (g.fillStyle = '#7a7e76'); for (let y = 3; y < h; y += 6) g.fillRect(0, y, w, 2); (g.fillStyle = '#e3e1da'); for (const x of [0, 0.245, 0.49, 0.74, 0.985]) g.fillRect(w * x, 0, 7, h); g.fillRect(0, 0, w, 6), g.fillRect(0, h - 6, w, 6); }
function porch(g, w, h) {
  ground(g, w, h, '#3d4140'), (g.fillStyle = '#5a5f5c'), g.fillRect(0, 0, w * 0.4, h); for (let k = 0; k < 7; k++) (g.fillStyle = k % 2 ? '#8d8272' : '#b0a48f'), g.fillRect(w * (0.45 + 0.05 * k), h * (0.9 - 0.07 * k), w * (0.55 - 0.05 * k), h * 0.07);
  (g.fillStyle = '#dcdad3'); for (let k = 0; k < 6; k++) g.fillRect(w * (0.08 + 0.08 * k), h * 0.72, 5, h * 0.24); g.fillRect(w * 0.06, h * 0.72, w * 0.46, 5);
}
function grille(g, w, h) { ground(g, w, h, '#26282a'); (g.fillStyle = '#80857f'); for (let x = 0; x < w; x += 9) g.fillRect(x, 0, 3, h); g.fillRect(0, 0, w, 4), g.fillRect(0, h - 4, w, 4); }
const block = {
  name: 'varvaki-momferatou block', at: AT, seed: 22435, levels: 5, gf: 4.7, fh: 3.05, back: 0, first: 1, sun: true, paint: 0xcfc8b9, slab: [0.28, 0xd2cec4], flats: { rail: 'ornate', iron: 0xe0ddd4, cloth: 0xd6d3ca, stripes: false }, worn: 0.3,
  ring: [[-24.7, -2.3, 1], [-15.2, -0.5, 0], [-17.4, 8.4, 2], [-17.9, 11.1, 2], [-19.1, 10.8, 2], [-19.7, 13.3, 2], [-22.6, 12.6, 2], [-22.9, 13.7, 2], [-27.9, 12.6, 0]],
  frames: { V: { wall: 0 } },
  storeys: { 0: [[9.5, 'flats'], [9.67, 'blind']] },
  plain: [['V', 0, null, -0.8, 4.7, 0, ASH, 0.3]],
  boxes: [['V', 1.95, 2.2, -0.8, 4.4, 0, 0.12, 0x6d706c], ['V', 4.2, 5, 4.42, 4.68, 0, 0.35, 0xd9d8d2]],
  street: [['orange', 'V', 4.4, 1.3, 0.9]],
  boards: [['V', 0.1, 1.95, 0, 4, 0.04, 'varvaki-momferatou porch'], ['V', 2.25, 9.6, 2.85, 4.35, 0.05, 'varvaki-momferatou shutters'], ['V', 2.25, 8, 0.5, 1.6, 0.05, 'varvaki-momferatou grille'], ['V', 8.4, 9.6, 0, 1.9, 0.05, 'varvaki-momferatou grille'], ['V', 2.4, 5.6, 1.85, 2.6, 0.03, 'varvaki-momferatou red'], ['V', 6.4, 9.3, 1.95, 2.75, 0.03, 'varvaki-momferatou black']],
  pictures: {
    'varvaki-momferatou porch': [130, 280, porch], 'varvaki-momferatou shutters': [480, 98, shutters], 'varvaki-momferatou grille': [330, 64, grille],
    'varvaki-momferatou red': [256, 60, (g, w, h) => { ground(g, w, h, '#bab4a8'), scrawl(g, w * 0.03, h * 0.1, w * 0.5, h * 0.34, '#a5353c', 3), scrawl(g, w * 0.1, h * 0.55, w * 0.8, h * 0.34, '#a5353c', 19); }], 'varvaki-momferatou black': [240, 66, (g, w, h) => { ground(g, w, h, '#bab4a8'), scrawl(g, w * 0.04, h * 0.06, w * 0.7, h * 0.4, '#2c2b2d', 41), scrawl(g, w * 0.1, h * 0.5, w * 0.85, h * 0.44, '#2c2b2d', 77); }],
  },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '21_20': { 22464: hippocrates, 22467: pharmacy, 22435: block }, '22_20': { 22860: market, 22853: bakery } };
