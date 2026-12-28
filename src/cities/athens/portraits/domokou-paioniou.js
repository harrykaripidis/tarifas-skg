// Δομοκού with Παιωνίου, by the station. Measured on Mapillary 391201232386086, 508250294230686, 416064866796098, 558785212427462, 738313200534088 (February 2022), 1319735945170518, 1185815908890783 and 664871634808464 (April 2022).
// The map makes the hotel four metres too long to the north and two too wide to the east: the photos give those strips to the publishers and to the old house, so the three rings meet elsewhere than on the map.
import { DOOR, WINDOW, ground, says } from './draw.js';

const AT = [-1190, -2016];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

const DARK = 0x24262c, PIER = 0x5b5655, BAND = 0x7d7674;
const FLOORS = [0, 1, 2, 3, 4].map((k) => 5.7 + 2.7 * k);
const BAY_W = 16.16 / 8, BAY_S = 7.8 / 4;
const bays = (front, bay, kinds) => ({
  boards: FLOORS.flatMap((y, s) => [...kinds].map((c, k) => [front, k * bay + 0.16, (k + 1) * bay - 0.16, y + 0.05, y + 2.27, 0.05, c === 'y' ? 'domokou brick' : 'domokou room', c === 'w' && (s * 3 + k) % 4 === 1 ? 0.4 : 0])),
  boxes: [...kinds].slice(1).map((_, k) => [front, (k + 1) * bay - 0.13, (k + 1) * bay + 0.13, 5.7, 18.8, 0, 0.32, PIER]),
});
const west = bays('W', BAY_W, 'ywwyywwy'), south = bays('S', BAY_S, 'wyyw');
const bandsAt = [...FLOORS, 19.2];

function brick(g, w, h) {
  ground(g, w, h, '#b99a55'); const r = dice(9);
  for (let y = 0, k = 0; y < h; y += 6, k++) for (let x = k % 2 ? -8 : 0; x < w; x += 16) (g.fillStyle = ['#e3c67c', '#dcbc6e', '#e8ce8a', '#d3b265'][Math.floor(r() * 4)]), g.fillRect(x, y, 15, 5);
}
function room(g, w, h) {
  ground(g, w, h, '#3c3a3b'), (g.fillStyle = '#1b1d21'), g.fillRect(w * 0.08, h * 0.08, w * 0.84, h * 0.84);
  for (const [x, a] of [[0.1, 0.3], [0.6, 0.3]]) for (let k = 0; k < 6; k++) (g.fillStyle = k % 2 ? '#c9b489' : '#a8946c'), g.fillRect(w * (x + (a * k) / 6), h * 0.1, (w * a) / 6 + 1, h * 0.52);
  (g.fillStyle = '#2b2c30'), g.fillRect(w * 0.48, h * 0.08, w * 0.04, h * 0.58), g.fillRect(0, h * 0.64, w, h * 0.05), (g.fillStyle = '#6d7168'), g.fillRect(w * 0.1, h * 0.7, w * 0.8, h * 0.2);
}
function strip(g, w, h) { ground(g, w, h, '#1c1e23'); for (let k = 0; k < 9; k++) (g.fillStyle = ['#8d98a5', '#b5ad98', '#4b525b'][k % 3]), g.fillRect((w * (k + 0.12)) / 9, h * 0.1, (w * 0.76) / 9, h * 0.8), (g.fillStyle = '#2b2d33'), g.fillRect((w * (k + 0.5)) / 9, 0, 3, h); }
function lobby(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#39423f'), f.addColorStop(0.45, '#4d5a45'), f.addColorStop(1, '#1b1e20'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 9) (g.fillStyle = x < w * 0.3 || x > w * 0.72 ? 'rgba(196,186,150,.4)' : 'rgba(20,24,24,.35)'), g.fillRect(x, 0, 5, h);
  (g.fillStyle = '#121317'); for (const x of [0, 0.64, 0.98]) g.fillRect(w * x, 0, w * 0.025, h); g.fillRect(0, h * 0.2, w, 6), g.fillRect(0, 0, w, 5), g.fillRect(0, h - 7, w, 7);
}
function iris(g, w, h) {
  ground(g, w, h, '#24262c'); (g.fillStyle = '#17191d'), g.fillRect(0, h * 0.66, w, 2);
  says(g, 'ATHENS IRIS', w / 2 + 2, h * 0.34 + 2, w * 0.96, 'slab', h * 0.46, '#77797c'), says(g, 'ATHENS IRIS', w / 2, h * 0.34, w * 0.96, 'slab', h * 0.46, '#eef0f1');
  says(g, 'HOTEL', w * 0.52, h * 0.8, w * 0.5, 'slab', h * 0.3, '#e4e6e8');
}
const lantern = (g, w, h) => { ground(g, w, h, '#b39a62'), (g.fillStyle = '#17181b'), g.fillRect(5, 5, w - 10, h - 10), (g.fillStyle = '#d8b66a'), g.fillRect(w * 0.36, h * 0.2, w * 0.28, h * 0.6); };

// Παιωνίου begins at the hotel with front S; the park of the station lies beyond Δομοκού, so everything of it is measured from W too.
const PARK = 15.2;
const dark = (u, k) => ['cypress', 'W', u, PARK + (k % 2) * 1.9, 1.55 + 0.14 * (k % 3)];
const hotel = {
  name: 'domokou-paioniou hotel', at: AT, seed: 15353, levels: 6, gf: 5.7, fh: 2.7, back: 0, first: 9, sun: true, paint: PIER, slab: [0.2, BAND],
  ring: [[15.23, -3.15, 1], [7.5, -4.2, 1], [9.65, -20.2, 0], [17.38, -19.15, 0]],
  frames: { S: { wall: 0 }, W: { wall: 1 }, E: { wall: 3 } },
  storeys: { 0: [[7.8, 'blind']], 1: [[16.14, 'blind']] },
  floors: [], cloths: [],
  plain: [['S', 0, null, -0.8, 5.7, 0, DARK], ['W', 0, null, -0.8, 5.7, 0, DARK], ['E', 0, null, 5.7, 19.2, 0.02, 0xeadfce]],
  panes: [],
  boxes: [
    ['W', 0, 17.24, 3.05, 4.4, 0, 1.1, DARK], ['S', 0, 7.8, 3.05, 4.4, 0, 1.08, DARK],
    ...bandsAt.flatMap((y) => [['W', 0, 16.74, y - 0.42, y + 0.04, 0, 0.6, BAND], ['S', 0, 7.8, y - 0.42, y + 0.04, 0, 0.58, BAND]]),
    ...west.boxes, ...south.boxes, ['W', 9.55, 9.62, 0, 3.05, 0.06, 0.14, 0x101114], ['W', 10.8, 10.87, 0, 3.05, 0.06, 0.14, 0x101114],
  ],
  boards: [['W', 8.3, 13.1, 3.1, 4.36, 1.13, 'domokou iris', 0.3], ['W', 7.78, 8.2, 1.35, 2.15, 0.08, 'domokou lantern', 0.4], ['W', 12.25, 12.67, 1.35, 2.15, 0.08, 'domokou lantern', 0.4],
    ['S', 0.06, 0.42, 1.35, 2.05, 0.08, 'domokou lantern', 0.4], ['S', 7.2, 7.56, 1.35, 2.05, 0.08, 'domokou lantern', 0.4], ...west.boards, ...south.boards,
    ...[['W', 0.9, 3.9], ['W', 4.6, 7.6], ['W', 8.4, 12], ['W', 12.9, 15.7], ['S', 0.5, 3.2], ['S', 4, 7]].map(([f, a, z]) => [f, a, z, 0.1, 3.05, 0.06, 'domokou lobby', 0.35]),
    ['W', 0.6, 7.9, 4.42, 5.25, 0.06, 'domokou strip'], ['W', 8.2, 15.6, 4.42, 5.25, 0.06, 'domokou strip', 0.2], ['S', 0.5, 7.2, 4.42, 5.25, 0.06, 'domokou strip']],
  pictures: { 'domokou brick': [128, 156, brick], 'domokou room': [128, 160, room], 'domokou strip': [560, 64, strip], 'domokou lobby': [260, 270, lobby], 'domokou iris': [600, 158, iris], 'domokou lantern': [44, 84, lantern] },
  rails: [['W', -13.4, 29.4, 0.2, 1.4, 12.8, 'bars', 0x26382e]],
  hedges: [['W', -13.4, 29.4, 13.6, 1.5]],
  street: [
    ['clear', 'W', -3.4, 2.1, 1.5, 'tree'], ['clear', 'W', 5.1, 10.7, 2, 'tree'], ['clear', 'S', 3.5, 9.2, 1.5, 'tree'], ['clear', 'S', -1.5, 10.9, 2.5, 'tree'], ['clear', 'W', 28.1, 2.1, 3, 'tree'], ...Array.from({ length: 10 }, (_, k) => ['clear', 'W', 9 + 4 * k, 11, 2.5, 'tree']),
    ...Array.from({ length: 39 }, (_, k) => dark(-38 + 2.5 * k, k)), ['palm', 'W', 9.5, 14.8, 0.7],
    ...Array.from({ length: 10 }, (_, k) => ['thicket', 'W', 30.6 + 2.6 * k, 13.6, 0.5]),
    ['mulberry', 'S', 1.4, 1.9, 0.5], ['planter', 'W', 8, 0.7], ['planter', 'W', 12.45, 0.7],
  ],
  glows: [['W', 10.2, 1.4, 3.4, 3, 2.3, 1.2], ['S', 3.6, 1.3, 3, 2.6, 1.9, 0.9]],
};

const shutter = (g, x, y, w, h, col, line) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = line); for (let k = y + 4; k < y + h; k += 8) g.fillRect(x, k, w, 2); };
/** Scribble that says nothing: the tags on the shutters are not to be read. */
const tags = (g, r, x, y, w, h, n, cols, size) => {
  for (let k = 0; k < n; k++) {
    let a = x + r() * w * 0.75, b = y + h * (0.12 + 0.8 * r()); (g.strokeStyle = cols[k % cols.length]), (g.lineWidth = 1.5 + size / 14), g.beginPath(), g.moveTo(a, b);
    for (let i = 0; i < 7; i++) g.quadraticCurveTo(a + size * (r() - 0.2), b - size * r(), (a += size * 0.35), b + size * (r() - 0.5)); g.stroke();
  }
};
function fat(g, w, h) {
  const r = dice(23); shutter(g, 0, 0, w, h, '#a3a5a3', '#808381'); tags(g, r, 0, 0, w, h * 0.35, 6, ['#d9cf3a', '#55585a', '#c65a50'], 26);
  for (let k = 0; k < 7; k++) {
    const x = w * (0.11 + 0.13 * k), y = h * (0.58 + 0.08 * (r() - 0.5)); g.beginPath();
    for (let i = 0; i <= 9; i++) { const a = (i / 9) * Math.PI * 2, q = i % 2 ? 0.62 + 0.3 * r() : 1 + 0.25 * r(); g[i ? 'lineTo' : 'moveTo'](x + Math.cos(a + k) * w * 0.085 * q, y + Math.sin(a + k) * h * 0.23 * q); }
    g.closePath(), (g.lineJoin = 'round'), (g.fillStyle = '#d5d7d6'), g.fill(), (g.strokeStyle = '#2c2e31'), (g.lineWidth = 7), g.stroke();
  }
}
function bluish(g, w, h) { const r = dice(31); shutter(g, 0, 0, w, h, '#8f95ad', '#6d7391'); tags(g, r, 0, h * 0.05, w, h * 0.25, 5, ['#d8d24a'], 30), tags(g, r, 0, h * 0.4, w, h * 0.55, 7, ['#4a4fa0', '#d4d6e0'], 60); }
function panel(g, w, h) { const r = dice(47); ground(g, w, h, '#c3c6c4'); (g.fillStyle = '#a7aba9'); for (let x = 0; x < w; x += 9) g.fillRect(x, h * 0.45, 2, h * 0.55); (g.fillStyle = '#e8e3cf'), g.fillRect(w * 0.12, h * 0.04, w * 0.36, h * 0.15), (g.fillStyle = '#e08a35'), g.fillRect(w * 0.14, h * 0.05, w * 0.32, h * 0.025), (g.fillStyle = '#d8cf58'), g.fillRect(w * 0.18, h * 0.11, w * 0.24, h * 0.03); tags(g, r, 0, h * 0.2, w, h * 0.7, 13, ['#33344a', '#4b3f8a', '#3aa79a', '#6a3f7d'], 24); }
const paper = (words) => (g, w, h) => { ground(g, w, h, '#e6e4dc'); for (const [t, x, wide, size, dx] of words) says(g, t, w * x, h * 0.52, w * wide, 'slab', h * size, '#a8353a'); };
function logo(g, w, h) { paper([['εκδόσεις', 0.63, 0.66, 0.6]])(g, w, h); (g.strokeStyle = '#4b5a86'), (g.lineWidth = 5), g.beginPath(), g.moveTo(w * 0.07, h * 0.3), g.lineTo(w * 0.11, h * 0.72), g.lineTo(w * 0.17, h * 0.3), g.stroke(); }
function entry(g, w, h) { ground(g, w, h, '#d9c9a2'), shutter(g, w * 0.12, 0, w * 0.84, h * 0.2, '#a58f72', '#7f6b52'), (g.fillStyle = '#8a5328'), g.fillRect(w * 0.4, h * 0.27, w * 0.5, h * 0.73), (g.fillStyle = '#3b2a1c'); for (const x of [0.47, 0.68]) for (const y of [0.33, 0.46, 0.59]) g.fillRect(w * x, h * y, w * 0.15, h * 0.1); }
const gate = (g, w, h) => { ground(g, w, h, '#77797a'), (g.fillStyle = '#4e5152'); for (let x = 3; x < w; x += 9) g.fillRect(x, 0, 3, h); };

const TEAL = 0x3f7f86, WHITE = 0xe4e1d8;
const press = {
  name: 'domokou-paioniou press', at: AT, seed: 15301, levels: 6, gf: 4.5, fh: 2.9, back: 1, first: 1, sun: true, paint: 0xe5d9b8, slab: [0.24, WHITE],
  ring: [[30.5, -41.5, 2], [30.5, -37.4, 2], [33.2, -36.9, 2], [33.1, -27.5, 2], [28.8, -27.7, 2], [28.3, -24.8, 2], [20, -24.9, 2], [19.7, -22.9, 0], [17.38, -19.15, 0], [9.65, -20.2, 1], [12.4, -39.7, 0]],
  frames: { P: { wall: 9 } },
  flats: { rail: 'bars', iron: 0xdedcd4, cloth: TEAL, stripes: false },
  storeys: { 9: [[1.9, 'blind'], [10.5, 'flats'], [19.2, 'flats'], [19.69, 'blind']] },
  panes: [], glows: [], floors: [],
  plain: [['P', 0, 2.3, -0.8, 4.5, 0, 0xe2e0da], ['P', 2.3, null, -0.8, 4.5, 0, 0xd3cdbd, 0.3]],
  boxes: [['P', 2.3, 19.4, 3.55, 4.4, 0, 0.18, 0xe6e4dc], ['P', 11.6, 19.2, 18.75, 18.9, -2, 1, 0x5a322b], ['P', 11.7, 11.8, 16.1, 18.75, 0.8, 0.9, 0x5a322b], ['P', 19, 19.1, 16.1, 18.75, 0.8, 0.9, 0x5a322b]],
  cloths: [['P', 4.5, 9.9, 3.5, 0.9, 0.35, 0x4d7186], ['P', 5.2, 8.2, 7.2, 1.4, 1.2, 0x5f9187], ['P', 2.2, 7.4, 10.1, 1.4, 0.5, TEAL], ['P', 7.8, 14.8, 10.1, 1.5, 0.7, 0x4b8f97], ['P', 15.2, 19, 10.1, 1.4, 0.4, TEAL], ['P', 7.6, 14.6, 13, 1.4, 0.5, 0x4a858c], ['P', 2.2, 7, 15.9, 1.4, 0.4, 0x3c5678]],
  boards: [
    ['P', 0.1, 2.2, 0, 1.9, 0.06, 'domokou gate'], ['P', 2.6, 4.4, 0, 3.4, 0.06, 'domokou entry'], ['P', 4.6, 9.9, 0, 3.4, 0.06, 'domokou fat'], ['P', 10, 12.5, 0, 3.5, 0.06, 'domokou panel'], ['P', 12.7, 16.1, 0, 3.5, 0.06, 'domokou bluish'], ['P', 16.2, 18.7, 0, 3.5, 0.06, 'domokou panel'],
    ['P', 5, 9.9, 3.6, 4.35, 0.21, 'domokou ekdoseis'], ['P', 9.9, 16.9, 3.6, 4.35, 0.21, 'domokou kleidarithmos'],
  ],
  pictures: {
    'domokou gate': [120, 108, gate], 'domokou entry': [162, 306, entry], 'domokou fat': [477, 306, fat], 'domokou panel': [225, 315, panel], 'domokou bluish': [306, 315, bluish],
    'domokou ekdoseis': [490, 75, logo], 'domokou kleidarithmos': [700, 75, paper([['ΚΛΕΙΔΑΡΙΘΜΟΣ', 0.5, 0.96, 0.74]])],
  },
  rails: [['P', -13.4, 6.2, 0.2, 1.4, 12.8, 'bars', 0x26382e]],
  hedges: [['P', -13.4, 6.2, 13.6, 1.5]],
  street: [['clear', 'P', -0.6, 2.1, 1.5, 'tree'], ['clear', 'P', 7.9, 2.1, 1.5, 'tree'], ['clear', 'P', 16.4, 2.1, 1.5, 'tree'], ['clear', 'P', -0.6, 10.7, 2, 'tree'], ['clear', 'P', 7.9, 10.7, 2, 'tree']],
};

const frame = (g, w, h, x, top) => { ground(g, w, h, '#e9e8e4'), (g.strokeStyle = '#bdbcb8'), (g.lineWidth = 3), g.strokeRect(5, 5, w - 10, h), (g.fillStyle = '#c9c8c3'), g.beginPath(), g.arc(w / 2, top * 0.55, 11, 0, 7), g.fill(), (g.fillStyle = '#23282b'), g.fillRect(x, top, w - 2 * x, h - top); };
const leaf = (g, x, y, w, h) => { (g.fillStyle = '#7d898c'), g.fillRect(x, y, w, h), (g.fillStyle = '#4f5a5e'); for (let k = y + 8; k < y + h * 0.72; k += 6) g.fillRect(x + 4, k, w - 8, 3); };
function open(g, w, h) { const x = w * 0.17, top = h * 0.09; frame(g, w, h, x, top), leaf(g, x, top, w * 0.15, h), leaf(g, w - x - w * 0.15, top, w * 0.15, h), (g.fillStyle = '#87949a'), g.fillRect(w * 0.49, h * 0.24, 6, h), g.fillRect(w * 0.32, h * 0.24, w * 0.36, 6), g.fillRect(w * 0.32, h * 0.56, w * 0.36, 4); }
function closed(g, w, h) { const x = w * 0.17, top = h * 0.09; frame(g, w, h, x, top); for (let k = 0; k < 3; k++) leaf(g, x + k * w * 0.22, top, w * 0.215, h * 0.62); (g.fillStyle = '#e9d9ae'), g.fillRect(x, h * 0.71, w - 2 * x, h); }
function portal(g, w, h) {
  ground(g, w, h, '#e9e8e4'); (g.fillStyle = '#c6c5c0'); for (const y of [0.03, 0.055, 0.1]) g.fillRect(0, h * y, w, 3); g.fillRect(w * 0.17, h * 0.13, 3, h);
  g.fillRect(w * 0.81, h * 0.13, 3, h), (g.fillStyle = '#2a3034'), g.fillRect(w * 0.2, h * 0.14, w * 0.6, h * 0.86), (g.strokeStyle = '#9aa7ab'), (g.lineWidth = 3);
  for (let k = 0; k < 9; k++) g.beginPath(), g.moveTo(w * (0.22 + 0.07 * k), h * 0.14), g.lineTo(w * (0.22 + 0.07 * k), h * 0.34), g.stroke();
  (g.fillStyle = '#7f8d92'), g.fillRect(w * 0.2, h * 0.34, w * 0.6, 12), g.fillRect(w * 0.2, h * 0.43, w * 0.6, 10), g.fillRect(w * 0.2, h * 0.43, 14, h), g.fillRect(w * 0.8 - 14, h * 0.43, 14, h), g.fillRect(w * 0.5 - 5, h * 0.43, 10, h);
  g.save(), g.beginPath(), g.rect(w * 0.2, h * 0.36, w * 0.6, h * 0.64), g.clip(), g.beginPath(); for (let k = -h; k < w + h; k += 19) g.moveTo(k, h * 0.36), g.lineTo(k + h * 0.4, h), g.moveTo(k, h * 0.36), g.lineTo(k - h * 0.4, h); (g.lineWidth = 2), g.stroke(), g.restore();
}
const tiles = (g, w, h) => { ground(g, w, h, '#6b2f24'); for (let x = 0; x < w; x += 16) (g.fillStyle = '#a9553f'), g.beginPath(), g.arc(x + 8, h * 0.45, 7, Math.PI, 0), g.fill(), g.fillRect(x + 1, h * 0.45, 14, h * 0.35); };

const LIME = 0xecdcae, STUCCO = 0xe9e8e4, IRON = 0x7f898c;
const old = {
  name: 'domokou-paioniou old', at: AT, seed: 15338, levels: 2, gf: 1.1, fh: 5, back: 0, first: 9, sun: true, paint: LIME, slab: [0.12, STUCCO],
  ring: [[17.38, -19.15, 2], [20.2, -21.8, 2], [29.2, -20.7, 0], [26.9, -1.2, 1], [15.23, -3.15, 0]],
  frames: { N: { wall: 3 } },
  storeys: { 3: [[11.83, 'blind']] },
  panes: [], glows: [], floors: [], cloths: [],
  plain: [['N', 0, null, -0.8, 1.1, 0, 0xd8c8b4]],
  boxes: [['N', 0, 11.83, 0.95, 1.1, 0, 0.08, STUCCO], ['N', 0, 11.83, 5.3, 5.45, 0, 0.1, STUCCO], ['N', 0, 11.83, 5.7, 5.9, 0, 0.25, STUCCO], ['N', 0, 11.83, 5.9, 6.1, 0, 0.42, STUCCO], ['N', 2.35, 4.25, 1, 1.1, 0, 0.42, IRON], ['N', 9.35, 11.25, 1, 1.1, 0, 0.42, IRON], ['N', 5.65, 8.15, 4.7, 4.95, 0, 0.25, STUCCO]],
  boards: [['N', 0.1, 1.95, 1.12, 4.7, 0.06, 'domokou closed'], ['N', 2.37, 4.23, 1.12, 4.7, 0.06, 'domokou open'], ['N', 9.37, 11.23, 1.12, 4.7, 0.06, 'domokou open'], ['N', 5.75, 8.05, 0, 4.7, 0.11, 'domokou portal'], ['N', 0, 11.83, 6.1, 6.4, 0.4, 'domokou tiles'], ['N', 2.75, 3.85, 0, 0.8, 0.04, 'domokou gate']],
  rails: [['N', 2.45, 4.15, 1.1, 0.95, 0.38, 'ornate', IRON], ['N', 9.45, 11.15, 1.1, 0.95, 0.38, 'ornate', IRON]],
  pictures: { 'domokou closed': [204, 394, closed], 'domokou open': [204, 394, open], 'domokou portal': [253, 517, portal], 'domokou tiles': [592, 15, tiles], 'domokou gate': [120, 108, gate] },
};

const marble = (g, w, h) => { ground(g, w, h, '#85878a'); const r = dice(5); for (let k = 0; k < 160; k++) (g.strokeStyle = ['#a9abad', '#66696d', '#bfc1c2'][k % 3]), (g.lineWidth = 1 + 2 * r()), g.beginPath(), g.moveTo(r() * w, r() * h), g.lineTo(r() * w * 0.2 + (k % 7) * w * 0.14, r() * h), g.globalAlpha = 0.35, g.stroke(); g.globalAlpha = 1; };
const mint = (g, w, h) => { ground(g, w, h, '#1f3a36'), (g.fillStyle = '#5fc7a5'); for (let x = 0; x < w; x += 12) g.fillRect(x, 0, 4, h); g.fillRect(0, 0, w, 6), g.fillRect(0, h - 6, w, 6); };
const GREEN = 0x1f5c4b, PEACH = 0xe8d2b8;
const flats = {
  name: 'domokou-paioniou flats', at: AT, seed: 15358, levels: 6, gf: 5, fh: 3, back: 0, first: 1, sun: true, paint: PEACH, slab: [0.24, 0xe3e2dd],
  ring: [[29.4, -22.3, 2], [38.3, -21.3, 1], [37.9, -18, 2], [40, -17.8, 0], [37.8, 0.3, 1], [26.9, -1.2, 0]],
  frames: { N: { wall: 4 } },
  flats: { rail: 'wall', iron: 0xc9cccb, cloth: GREEN, stripes: false },
  storeys: { 4: [[1, 'blind'], [10.98, 'flats']] },
  glows: [], floors: [],
  plain: [['N', 0, null, -0.8, 5, 0, PEACH]],
  panes: [['N', 6.4, 9.4, 0, 4.2, 0.05, DOOR], ['N', 2, 4, 1.7, 3.8, 0.04, WINDOW, 0, 1, 0]],
  boxes: [['N', 6.3, 9.5, 4.2, 5, 0, 0.05, 0xc9c7c4], ['N', 0.75, 1.5, 3.2, 3.75, 0, 0.4, 0xc9c6bb], ['N', 2, 4.1, 1.75, 1.8, 0, 0.35, 0xa9adab]],
  rails: [['N', 2, 4.1, 1.8, 0.8, 0.34, 'glass', 0xb9c2b4]],
  cloths: [['N', 1.6, 4.4, 4.7, 1.1, 1.3, GREEN]],
  boards: [['N', 5.3, 6.3, 0, 4.9, 0.07, 'domokou marble'], ['N', 9.5, 10.6, 0, 4.9, 0.07, 'domokou marble'], ['N', 1.4, 4.7, 0, 1, 0.05, 'domokou mint']],
  pictures: { 'domokou marble': [100, 440, marble], 'domokou mint': [264, 80, mint] },
  street: [['mulberry', 'N', 7.5, 1.9, 0.5]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '13_18': { 15353: hotel, 15301: press, 15338: old, 15358: flats } };
