// 3ης Σεπτεμβρίου with Στουρνάρη, measured on panoramas of June and July 2023 (Mapillary 835892674155546, 9586565028085493, 670739388244067, 6052489388188394, 1519262758604420, 273692168382035, 579880910967695, 998678548081067, 627118746058825, 768466348354497)
// that tools/fronts-flat.py straightened. See src/world/portrait.js for what the numbers are. The bicycle shop's house stands 4.5 m further back from Στουρνάρη than the map has it: four of the photos agree on that.
import { BAKERY, BIG, CAFE, OFFICE, SMALL, ground, says } from './draw.js';

const AT = [-517, -1359];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const oval = (g, col, x, y, a, b, turn = 0) => ((g.fillStyle = col), g.beginPath(), g.ellipse(x, y, a, b, turn, 0, 7), g.fill());
const long = (ring, i) => { const a = ring[i], b = ring[(i + 1) % ring.length]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
const whole = (ring, list, tint) => Object.fromEntries(list.map((i) => [i, [[long(ring, i), 'blind', { tint }]]]));
const times = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();

/** Panes in a frame; how far its roller shutter is down. */
const win = (frame, shut, leaves = 2, slats = '#8a7a6c') => (g, w, h) => {
  ground(g, w, h, frame); const a = w * 0.06, b = h * 0.05, W = w - 2 * a, H = h - 2 * b, f = g.createLinearGradient(0, 0, w, h);
  f.addColorStop(0, '#5a6670'), f.addColorStop(0.5, '#272d33'), f.addColorStop(1, '#434d55'), (g.fillStyle = f), g.fillRect(a, b, W, H);
  for (let k = 0; k <= leaves; k++) box(g, '#dedcd4', a + (W * k) / leaves - 2, b, 4, H);
  if (shut) { box(g, slats, a, b, W, H * shut); for (let y = b; y < b + H * shut; y += 4) box(g, 'rgba(40,30,24,.35)', a, y, W, 1.5); }
};
const balusters = (n, light, gap) => (g, w, h) => { ground(g, w, h, gap); const d = w / n; for (let k = 0; k < n; k++) box(g, light, (k + 0.22) * d, 0, d * 0.5, h); box(g, light, 0, 0, w, h * 0.17), box(g, 'rgba(60,50,40,.4)', 0, h * 0.17, w, 2), box(g, light, 0, h * 0.86, w, h * 0.14); };
/** Fat letters that nobody can read, over a shutter or a sheet of tin. */
const sprayed = (back, fill, edge, seed, slats) => (g, w, h) => {
  ground(g, w, h, back); if (slats) for (let y = 0; y < h; y += 7) box(g, 'rgba(0,0,0,.25)', 0, y, w, 2); else for (let x = 0; x < w; x += 9) box(g, 'rgba(0,0,0,.14)', x, 0, 3, h);
  const r = dice(seed), n = 4; g.lineJoin = g.lineCap = 'round';
  for (let k = 0; k < n; k++) { const x = w * (0.08 + (0.84 * k) / n), q = (w * 0.84) / n, y = h * (0.24 + 0.1 * r()); g.beginPath(), g.moveTo(x + q * 0.2, y), g.bezierCurveTo(x + q * (1 + 0.3 * r()), y - h * 0.1, x + q * 0.9, h * 0.45, x + q * 0.5, h * 0.5), g.bezierCurveTo(x + q * 1.35, h * 0.55, x + q * (0.9 + 0.3 * r()), h * 0.92, x + q * 0.1, h * 0.88), g.bezierCurveTo(x - q * 0.15, h * 0.7, x - q * 0.1, h * 0.35, x + q * 0.2, y); g.lineWidth = 9, (g.strokeStyle = edge), g.stroke(), (g.fillStyle = fill), g.fill(), (g.lineWidth = 3), (g.strokeStyle = 'rgba(255,255,255,.6)'), g.beginPath(), g.moveTo(x + q * 0.35, h * 0.4), g.lineTo(x + q * (0.5 + 0.2 * r()), h * 0.7), g.stroke(); }
};
const roller = (col) => (g, w, h) => { ground(g, w, h, col); for (let y = 0; y < h; y += 6) box(g, 'rgba(0,0,0,.28)', 0, y, w, 2); };

/* South-west: the bakery of the Κριτσαντώνη family, under red loggias */
const CREAM = 0xd6c6a8, RUST = 0xa0543c, MAROON = 0x7c1a2c, KF = 4.5, KR = 3.2, floorK = (k) => KF + KR * k;
function kikos(g, x, y, r) {
  oval(g, '#f1ece6', x, y, r, r), (g.strokeStyle = '#7c1a2c'), (g.lineWidth = r * 0.04), g.beginPath(), g.arc(x, y, r * 0.93, 0, 7), g.stroke();
  says(g, "Kiko's", x, y + r * 0.08, r * 1.6, 'lady', r * 0.62, '#5a1a22'), (g.lineWidth = r * 0.05), g.beginPath(), g.arc(x, y - r * 0.38, r * 0.2, Math.PI, 0), g.stroke(), box(g, '#7c1a2c', x - r * 0.45, y + r * 0.5, r * 0.9, r * 0.05);
  for (let a = -2.6; a < -0.5; a += 0.23) oval(g, '#8f4a50', x + Math.cos(a) * r * 0.76, y + Math.sin(a) * r * 0.76, r * 0.05, r * 0.05);
}
const swash = (g, x, y, s) => { g.strokeStyle = '#b08a4a', g.lineCap = 'round'; for (const [a, b, c] of [[0, 0, 5], [0.2, -0.12, 4], [0.36, -0.2, 3]]) (g.lineWidth = c), g.beginPath(), g.moveTo(x - s, y + s * 0.5), g.quadraticCurveTo(x + s * a, y + s * (0.5 + b), x + s * (0.8 + b), y - s * (0.6 + a)), g.stroke(); };
const breadEast = (g, w, h) => { ground(g, w, h, '#7c1a2c'), kikos(g, w * 0.07, h * 0.5, h * 0.4), says(g, 'bread · pastry · coffee', w * 0.47, h * 0.54, w * 0.6, 'soft', h * 0.4, '#a87a3e'), kikos(g, w * 0.93, h * 0.5, h * 0.4); };
const breadNorth = (g, w, h) => {
  ground(g, w, h, '#7c1a2c'), swash(g, w * 0.09, h * 0.5, h * 0.42), (g.strokeStyle = '#f0e8e2'), (g.lineWidth = 3), g.strokeRect(w * 0.18, h * 0.14, w * 0.35, h * 0.62), box(g, '#7c1a2c', w * 0.2, h * 0.68, w * 0.29, h * 0.14);
  says(g, 'ΟΙΚΟΓΕΝΕΙΑ', w * 0.275, h * 0.29, w * 0.17, 'plain', h * 0.2, '#f0e8e2', 500), says(g, 'ΚΡΙΤΣΑΝΤΩΝΗ', w * 0.34, h * 0.62, w * 0.28, 'plain', h * 0.31, '#f6f0ea');
  says(g, 'bread · pastry · coffee', w * 0.715, h * 0.56, w * 0.31, 'soft', h * 0.32, '#a87a3e'), kikos(g, w * 0.92, h * 0.5, h * 0.36);
};
function counter(g, w, h) {
  const r = dice(17); ground(g, w, h, '#211a17'); for (let k = 0; k < 9; k++) oval(g, '#ffe9bd', w * (0.06 + 0.11 * k), h * 0.07, 9, 3);
  box(g, '#3b2c24', w * 0.04, h * 0.16, w * 0.4, h * 0.36), box(g, '#cfd2cf', w * 0.08, h * 0.3, w * 0.12, h * 0.2), box(g, '#6a4a34', w * 0.52, h * 0.16, w * 0.46, h * 0.32); for (let k = 0; k < 26; k++) oval(g, ['#d49a4a', '#b8712e', '#e8cf9a'][k % 3], w * (0.54 + 0.42 * r()), h * (0.22 + 0.12 * (k % 3)), 9, 5);
  box(g, '#7c1a2c', w * 0.02, h * 0.55, w * 0.47, h * 0.45), kikos(g, w * 0.25, h * 0.77, h * 0.17);
  box(g, '#efe6da', w * 0.51, h * 0.6, w * 0.47, h * 0.4); for (const [x, y, a, b, c, t] of [[0.6, 0.86, 0.085, 0.09, '#b5642a', -0.3], [0.7, 0.78, 0.07, 0.08, '#d08a3c', 0.4], [0.83, 0.82, 0.06, 0.11, '#a8521f', 0.2], [0.93, 0.74, 0.05, 0.09, '#c97b35', -0.4]]) oval(g, c, w * x, h * y, w * a, h * b, t), oval(g, 'rgba(255,225,160,.5)', w * (x - 0.012), h * (y - 0.03), w * a * 0.5, h * b * 0.35, t);
  for (const x of [0, 0.49, 0.985]) box(g, '#e4e0da', w * x, 0, w * 0.015, h);
}
function kaizer(g, w, h) { ground(g, w, h, '#cfc6b4'), says(g, 'Kaïzer', w * 0.5, h * 0.36, w * 0.5, 'brush', h * 0.6, '#a8241f'); for (let y = 0.7; y < 0.94; y += 0.1) box(g, '#8f8575', w * 0.34, h * y, w * (0.36 - 0.3 * (y - 0.7)), 2); (g.strokeStyle = '#8c4a3a'), (g.lineWidth = 2), g.beginPath(), g.arc(w * 0.9, h * 0.72, h * 0.17, 0, 7), g.stroke(); }
function solar(g, w, h) {
  ground(g, w, h, '#1f2a26'), oval(g, '#e6c85a', w * 0.47, h * 0.2, w * 0.055, h * 0.17), box(g, '#ece4da', w * 0.22, h * 0.26, w * 0.5, h * 0.38), box(g, '#ece4da', w * 0.3, h * 0.6, w * 0.34, h * 0.12);
  says(g, 'ΗΛΙΟ', w * 0.47, h * 0.42, w * 0.44, 'round', h * 0.32, '#c4352b'), says(g, 'ΘΕΡΜΙΚΗ', w * 0.47, h * 0.64, w * 0.3, 'round', h * 0.13, '#c4352b'), says(g, 'ΣΥΣΤΗΜΑΤΑ ΘΕΡΜΑΝΣΗΣ & ΗΛΙΑΚΗΣ ΕΝΕΡΓΕΙΑΣ', w * 0.5, h * 0.82, w * 0.92, 'plain', h * 0.07, '#dcd8cc'), box(g, '#c26a5c', 0, h * 0.9, w, h * 0.1);
}
const lattice = (g, w, h) => { ground(g, w, h, '#2b2724'), (g.strokeStyle = '#8a8178'), (g.lineWidth = 1.5); for (let x = -h; x < w; x += 9) g.beginPath(), g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h), g.stroke(); box(g, '#ddd6c6', w * 0.3, h * 0.55, w * 0.45, h * 0.18); };
const kr = [[-37.6, 17, 0], [-34.2, 1.28, 1], [-13.56, 5.31, 1], [-16.7, 21.02, 0]];
// The houses here have their balconies half inside: the wall of the ring is the back of the loggias, and what lies before it is made of boxes.
const pierK = [['E', 0, 0.15], ['E', 3.4, 6.4], ['E', 9.9, 13.3], ['E', 15.7, 16.92], ['N', 0, 0.9], ['N', 3.3, 6.4], ['N', 9.4, 12.5], ['N', 15.5, 18.1], ['N', 20.5, 20.9]], bayK = [['E', 0.15, 3.4], ['E', 6.4, 9.9], ['E', 13.3, 15.7], ['N', 0.9, 3.3], ['N', 6.4, 9.4], ['N', 12.5, 15.5], ['N', 18.1, 20.5]];
const winK = [['E', 4.1, 5.6], ['E', 10.9, 12.5], ['N', 4, 5.6], ['N', 10.1, 11.7], ['N', 16.1, 17.5]];
const bakery = {
  name: 'septemvriou-stournari-kritsantoni', at: AT, seed: 16326, levels: 7, gf: KF, fh: KR, back: 0, first: 9, paint: CREAM, ring: kr, frames: { N: { wall: 1 }, E: { wall: 2 } }, storeys: whole(kr, [1, 2], RUST),
  plain: [['E', 0, 9.65, -0.8, KF, 0.9, 0xb8ad98], ['E', 9.65, 16.92, -0.8, KF, 0.9, MAROON], ['N', -0.9, 12, -0.8, KF, 0.9, MAROON], ['N', 12, 21.03, -0.8, KF, 0.9, 0x8f877a]],
  panes: [['E', 2.2, 5.5, 0.35, 2.7, 0.94, BIG, SMALL], ['E', 0.2, 1.3, 0, 2.5, 0.94, 22], ['E', 6.2, 7.2, 0, 2.7, 0.94, 22], ['E', 15.2, 16.5, 0.05, 2.75, 0.94, BIG, BAKERY], ['N', -0.2, 2.9, 0.1, 2.75, 0.94, BIG, BAKERY, 2], ['N', 3.7, 8, 0.1, 2.75, 0.94, BIG, BAKERY, 2], ['N', 8.8, 11.2, 0.1, 2.75, 0.94, BIG, BAKERY], ['N', 12.6, 15.8, 0.1, 2.8, 0.94, BIG, CAFE], ['N', 16.4, 20.4, 0.1, 2.8, 0.94, BIG, CAFE, 2]],
  boxes: [
    ...pierK.map(([f, a, z]) => [f, a, z, KF, floorK(6) + 2.9, 0, 0.9, CREAM]), ...[['E', 0, 16.92], ['N', 0, 20.9]].map(([f, a, z]) => [f, a, z, floorK(6) + 2.9, floorK(6) + 3.35, 0, 0.95, CREAM]),
    ...[['E', 0, 16.92], ['N', -0.9, 21]].map(([f, a, z]) => [f, a, z, KF - 0.12, KF + 0.12, 0.85, 1.02, 0xc4b496]),
    ...bayK.flatMap(([f, a, z]) => [[f, a, z, KF - 0.1, KF + 0.1, 0, 0.95, 0xc4b496], ...times(5, (k) => [[f, a - 0.12, z + 0.12, floorK(k + 1) - 0.2, floorK(k + 1), 0, 1.75, 0xb9ab90]])]), ...bayK.map(([f, a, z]) => [f, a - 0.12, z + 0.12, floorK(6) - 0.2, floorK(6), 0, 1.75, 0xb9ab90]),
    ...winK.flatMap(([f, a, z]) => times(7, (k) => (k < 6 ? [[f, a - 0.1, z + 0.1, floorK(k) + 0.85, floorK(k) + 0.95, 0.9, 1.02, 0xc4b496]] : []))),
    ['E', 9.7, 16.98, 2.85, 4.3, 0.9, 1.2, MAROON], ['N', -1.2, 10.9, 2.85, 4.3, 0.9, 1.2, MAROON], ['E', 1.95, 5, 2.8, 4.25, 0.9, 0.98, 0xcfc6b4], ['N', 11.1, 12.1, 2.9, 4.2, 0.95, 1.4, 0xd8d6ce], ['E', 5.05, 5.85, 3.3, 4.15, 0.9, 1.3, 0xd8d6ce],
    ['E', 5.6, 6.1, -0.8, 2.8, 0.9, 1, 0xcfc8ba], ['N', 12, 12.45, -0.8, 2.8, 0.9, 1, 0xb5ab99], ['N', 15.95, 16.3, -0.8, 2.8, 0.9, 1, 0xb5ab99], ['N', 20.55, 21, -0.8, 2.8, 0.9, 1, 0xb5ab99],
  ],
  cloths: [['E', 5.95, 9.65, 4.3, 0.75, 1.25, 0x1f2a26, 0.95], ['N', 13.3, 20.9, 4.1, 2.2, 1.1, 0x2a3036, 0.95], ...times(3, (k) => [['E', [0.2, 6.5, 13.4][k], [3.35, 9.8, 15.6][k], floorK(6) + 2.75, 1.6, 0.9, 0x8d7a68, 0.05]]), ['N', 0.9, 3.2, floorK(4) + 2.8, 1.5, 0.9, 0x9a8f80, 0.05], ['N', 6.5, 9.3, floorK(4) + 2.8, 1.5, 0.9, 0x9a8f80, 0.05]],
  rails: bayK.flatMap(([f, a, z]) => times(6, (k) => [[f, a - 0.1, z + 0.1, floorK(k + 1), 0.95, 1.7, 'bars', 0x3a3733]])),
  boards: [
    ['E', 9.72, 16.96, 2.87, 4.28, 1.22, 'east', 0.45], ['N', -1.18, 10.88, 2.87, 4.28, 1.22, 'north', 0.45], ['E', 10.2, 14.4, 0.1, 2.78, 0.95, 'counter', 0.45], ['E', 1.97, 4.98, 2.85, 4.22, 1, 'kaizer', 0.25], ['E', 7.4, 9.5, 0.1, 2.75, 0.95, 'lattice'],
    ...bayK.flatMap(([f, a, z], n) => [[f, a, z, KF + 0.1, KF + 0.98, 0.93, 'stone'], ...times(7, (k) => (k < 7 ? [[f, z - a > 3 ? a + 1.4 : a + 0.75, z - a > 3 ? z - 1 : z - 0.2, floorK(k) + 0.02, floorK(k) + 2.35, 0.04, (n + k) % 3 ? 'door' : 'doorDown', (n + 2 * k) % 5 ? 0 : 0.5]] : []))]),
    ...winK.flatMap(([f, a, z], n) => times(7, (k) => (k < 6 ? [[f, a, z, floorK(k) + 0.95, floorK(k) + 2.35, 0.93, (n * 2 + k) % 3 ? 'winDown' : 'win', (n + k) % 4 ? 0 : 0.45]] : [[f, a, z, floorK(k) + 0.95, floorK(k) + 2.35, 0.93, 'winDown']]))),
  ],
  pictures: { east: [620, 121, breadEast], north: [700, 78, breadNorth], counter: [340, 217, counter], kaizer: [264, 120, kaizer], lattice: [130, 220, lattice], stone: [220, 60, balusters(17, '#cbbb9e', '#7d6a55')], door: [80, 112, win('#d9d2c2', 0.25)], doorDown: [80, 112, win('#d9d2c2', 1, 1, '#7f7168')], win: [100, 84, win('#d9d2c2', 0.12, 3)], winDown: [100, 84, win('#d9d2c2', 1, 1, '#87786c')], solar: [300, 110, solar] },
  glows: [['E', 11, 2.3, 3.4, 2.6, 1.9, 1.2], ['N', 1.5, 2.3, 3.2, 2.6, 1.9, 1.2], ['N', 6, 2.3, 3.4, 2.6, 1.9, 1.2], ['N', 17, 2.6, 3, 2, 1.5, 1]],
  street: [
    ['clear', 'E', 3.3, 6.2, 3, 'tree'], ['clear', 'E', 18.5, 2.5, 3, 'tree'], ['clear', 'N', -2.3, 3.6, 2.5, 'tree'], ['clear', 'N', 14.7, 3.6, 2.5, 'tree'], ['clear', 'N', 23.2, 3.6, 2.5, 'tree'],
    ['mulberry', 'E', 0.1, 5, 0.9], ['bush', 'E', 1.4, 4.8, 0.7], ['mulberry', 'N', 11.8, 3.6, 0.8], ['mulberry', 'N', 20.6, 3.6, 1],
    ...[3.1, 5.4, 7.6, 9.9, 12.2].map((u) => ['bollard', 'E', u, 5.3]), ['cabinet', 'N', 3.4, 3.7], ['cabinet', 'N', 5, 3.7],
  ],
};
// the sign of the solar heaters hangs on the slope of its awning; a board can only stand upright, right before it
bakery.boards.push(['E', 6, 9.6, 2.95, 4.35, 1.75, 'solar', 0.2]);

/* South-east: Coffee Island, under balconies that go round the corner in one sweep */
const SAND = 0xb3a08e, BAND = 0xaa9785, COCOA = 0x2d2622, CF = 4.2, CR = 3.2, floorC = (k) => CF + CR * k;
const bend = (p, a, b, r, n) => { const c = [p[0] + r * (a[0] + b[0]), p[1] + r * (a[1] + b[1])]; return Array.from({ length: n + 1 }, (_, k) => { const t = (k / n) * (Math.PI / 2), s = Math.cos(t), q = Math.sin(t); return [c[0] - r * (s * a[0] + q * b[0]), c[1] - r * (s * a[1] + q * b[1]), 1]; }); };
const turn = bend([8.53, 7.74], [0.981, 0.193], [-0.2, 0.98], 1, 3), cr = [turn[3], [28.54, 11.68, 0], [25.3, 27.8, 0], [5.28, 23.85, 1], turn[0], turn[1], turn[2]], NL = long(cr, 0), WL = long(cr, 3), CL = long(cr, 4), FACETS = ['c', 'b', 'a'];
const flower = (g, x, y, r, col = '#e8a030') => { for (let k = 0; k < 6; k++) { const a = (k * Math.PI) / 3 + 0.3; oval(g, col, x + Math.cos(a) * r * 0.55, y + Math.sin(a) * r * 0.55, r * 0.46, r * 0.2, a); } oval(g, '#2d2622', x, y, r * 0.13, r * 0.13); };
const island = (at, bloom, stripe) => (g, w, h) => {
  ground(g, w, h, '#2d2622'); if (stripe > 0) { (g.fillStyle = '#5b4637'), g.beginPath(), g.moveTo(0, 0), g.lineTo(w * stripe, 0), g.quadraticCurveTo(w * (stripe + 0.01), h * 0.6, w * (stripe + 0.05), h), g.lineTo(0, h), g.fill(), (g.strokeStyle = '#e8a030'), (g.lineWidth = 5), g.beginPath(), g.moveTo(w * stripe, 0), g.quadraticCurveTo(w * (stripe + 0.01), h * 0.6, w * (stripe + 0.05), h), g.stroke(); }
  says(g, 'COFFEE ISLAND', w * at, h * 0.47, h * 3.1, 'tight', h * 0.36, '#f3efe8'), box(g, '#e8a030', w * at + h * 0.7, h * 0.7, h * 0.75, 3); if (bloom) flower(g, w * bloom, h * 0.5, h * 0.36);
};
function cafe(g, w, h) { // the window with the counter: «life begins after coffee» on a yellow stain
  ground(g, w, h, '#1c1613'); for (let k = 0; k < 7; k++) oval(g, '#ffdf9e', w * (0.1 + 0.13 * k), h * 0.09, 7, 4); box(g, '#4a372a', 0, h * 0.2, w, h * 0.16); const r = dice(8); for (let x = 6; x < w - 8; x += 13) box(g, ['#d8cfc2', '#a5472d', '#e8a030', '#6d7c74'][Math.floor(4 * r())], x, h * 0.24, 9, h * 0.11);
  box(g, '#8f9696', w * 0.1, h * 0.38, w * 0.3, h * 0.12), box(g, '#2d2622', 0, h * 0.5, w, h * 0.5), oval(g, '#e8a030', w * 0.42, h * 0.75, w * 0.3, h * 0.2), says(g, 'LIFE', w * 0.4, h * 0.63, w * 0.3, 'tight', h * 0.08, '#2d2622'), says(g, 'BEGINS', w * 0.42, h * 0.71, w * 0.4, 'tight', h * 0.08, '#2d2622'), says(g, 'AFTER', w * 0.42, h * 0.79, w * 0.4, 'tight', h * 0.08, '#2d2622'), says(g, 'COFFEE', w * 0.42, h * 0.87, w * 0.4, 'tight', h * 0.08, '#2d2622');
}
// a dealer in motorcycle oil: whose name it is stays out
const oil = (g, w, h) => { ground(g, w, h, '#d8c02c'), box(g, '#3f9cc0', 0, 0, w, h * 0.22), box(g, '#b8322c', 0, 0, w * 0.06, h), box(g, '#b8322c', w * 0.87, 0, w * 0.13, h); for (const [x, c] of [[0.2, '#4a3a20'], [0.72, '#a8382c']]) bike(g, w * x, h * 0.7, h * 0.2, c); for (let k = 0; k < 9; k++) box(g, '#e8f0ee', w * (0.1 + 0.08 * k), h * 0.07, w * 0.05, h * 0.09); box(g, '#2c3d6e', w * 0.36, h * 0.4, w * 0.2, h * 0.14), box(g, '#a8382c', w * 0.38, h * 0.64, w * 0.2, h * 0.12); };
const round = (f) => FACETS.map((k) => f(k, -0.215, CL + 0.215));
const island1 = {
  name: 'septemvriou-stournari-island', at: AT, seed: 16073, levels: 6, gf: CF, fh: CR, back: 1, first: 9, paint: SAND, ring: cr, frames: { N: { wall: 0 }, W: { wall: 3 }, a: { wall: 4 }, b: { wall: 5 }, c: { wall: 6 } }, storeys: whole(cr, [0, 3, 4, 5, 6], SAND),
  plain: [['N', 0, 12.2, -0.8, CF, 0.8, 0x8a8175], ['N', 12.2, 16.1, -0.8, CF, 0.8, 0xc3b8a4], ['N', 16.1, NL, -0.8, CF, 0.8, 0xe8e6e2], ['W', 0, 9.6, -0.8, CF, 0.8, 0xe8e6e2], ['W', 9.6, WL, -0.8, CF, 0.8, 0x85807a], ...round((f, a, z) => [f, a, z, -0.8, CF, 0.8, 0xe8e6e2])],
  panes: [['N', 16.4, 17.9, 0.05, 2.75, 0.84, BIG, CAFE], ['N', 18, 19.5, 0.3, 2.75, 0.84, BIG, CAFE], ['W', 3.15, 5.7, 0.2, 2.8, 0.84, BIG, CAFE, 2], ['W', 6.45, 8.95, 0.2, 2.8, 0.84, BIG, CAFE], ['N', 13.2, 15.3, 0, 2.9, 0.84, 22], ['N', 0.6, 3.6, 0.2, 2.8, 0.84, BIG, OFFICE], ['N', 4.2, 7.4, 0.2, 2.8, 0.84, BIG, SMALL], ['N', 8, 11.6, 0.2, 2.8, 0.84, BIG, SMALL]],
  boxes: [
    ['N', 16.05, NL, 2.88, 4.12, 0.8, 0.95, COCOA], ['W', 0, 12.5, 2.88, 4.12, 0.8, 0.95, COCOA], ...FACETS.map((f) => [f, -0.255, CL + 0.255, 2.88, 4.12, 0.8, 0.95, 0x5b4637]),
    // the round corner and the piers with the windows
    ...FACETS.map((f) => [f, -0.215, CL + 0.215, CF, floorC(4), 0, 0.8, SAND]), ...[['W', 0, 2.2], ['W', 10.4, 12.9], ['N', 14.7, NL], ['N', 7.4, 10], ['N', 0, 2.2]].map(([f, a, z]) => [f, a, z, CF, floorC(4), 0, 0.8, SAND]),
    // three steps of a cornice over the entrance
    ...[0, 1, 2].map((k) => ['N', 12.3 - 0.12 * k, 16, 3.15 + 0.3 * k, 3.4 + 0.3 * k, 0.8, 1 + 0.12 * k, 0xa89a86]), ['N', 12.3, 13, -0.8, 3.1, 0.8, 0.92, 0xcfc5b2], ['N', 15.5, 16, -0.8, 3.1, 0.8, 0.92, 0xcfc5b2], ['W', 11.95, 12.55, -0.8, 2.85, 0.8, 0.95, 0x6f6b66], ['W', 15.05, WL, -0.8, 4.1, 0.8, 0.95, 0x8f8a82],
    ['W', 10.7, 11.9, 3.45, 4.15, 0.96, 1.4, 0xd9d6cf], ...[['W', 4.6, 1], ['W', 7.8, 1], ['N', 12, 1], ['W', 4.8, 2], ['N', 5, 2], ['W', 7.2, 3]].map(([f, u, k]) => [f, u, u + 0.85, floorC(k) + 1.75, floorC(k) + 2.4, 0.05, 0.42, 0xd6d2c8]),
  ],
  sweeps: times(5, (k) => [{ path: [['N', 0], ['N'], ['c'], ['b'], ['a'], ['W', null]], col: k ? BAND : 0xa3907e, profile: [[0, floorC(k) - 0.12], [1.75, floorC(k) - 0.1], [1.85, floorC(k)], [1.85, floorC(k) + 0.68], [1.9, floorC(k) + 0.72], [1.9, floorC(k) + 0.8], [1.68, floorC(k) + 0.8], [1.68, floorC(k) + 0.06], [0, floorC(k) + 0.06]] }]),
  rails: times(4, (k) => [['N', 9.5, 15.5, floorC(k) + 0.78, 0.28, 1.8, 'ornate', 0x5f7a70], ['N', 1.5, 7.5, floorC(k) + 0.78, 0.28, 1.8, 'ornate', 0x5f7a70], ['W', 1.8, 10.8, floorC(k) + 0.78, 0.28, 1.8, 'ornate', 0x5f7a70]]),
  cloths: [['N', 0.8, 11.6, 3.6, 2.6, 0.9, 0x5f6264, 0.85]],
  boards: [
    ['N', 16.07, NL, 2.9, 4.1, 0.97, 'signN', 0.5], ['W', 0, 12.48, 2.9, 4.1, 0.97, 'signW', 0.5], ['W', 0.3, 2.6, 0.12, 2.78, 0.85, 'cafe', 0.45], ['W', 12.6, 15, 2.95, 4.05, 0.97, 'oil', 0.2], ['W', 9.65, 11.9, 0, 2.78, 0.85, 'shutter'], ['W', 12.7, 15, 0, 2.7, 0.85, 'shutter'],
    ...times(4, (k) => [['W', 0.2, 1.9, 'wide'], ['W', 10.7, 12.6, 'wide'], ['N', 15.1, 17, 'wide'], ['N', 8, 9.5, 'wide']].map(([f, a, z], n) => [f, a, z, floorC(k) + 0.82, floorC(k) + 2.5, 0.83, (n + k) % 3 ? 'wideDown' : 'wide', (n + 2 * k) % 5 ? 0 : 0.45])),
    ...times(4, (k) => [['W', 3.5, 4.7], ['W', 6.6, 7.6], ['W', 13.5, 14.8], ['N', 12.8, 14.1], ['N', 10.6, 11.8], ['N', 3.2, 4.5], ['N', 5.6, 6.8]].map(([f, a, z], n) => [f, a, z, floorC(k) + 0.08, floorC(k) + 2.35, 0.04, (n + k) % 2 ? 'leaf' : 'leafDown', (n + k) % 4 ? 0 : 0.45])),
    ...times(4, (k) => [['b', 0.02, CL - 0.02, floorC(k) + 0.82, floorC(k) + 2.5, 0.83, 'leafDown']]),
  ],
  pictures: { signN: [420, 150, island(0.42, 0, 0)], signW: [700, 67, island(0.436, 0.63, 0.2)], cafe: [230, 265, cafe], oil: [260, 102, oil], shutter: [120, 140, roller('#4a413c')], wide: [110, 96, win('#d6cec0', 0.15, 3)], wideDown: [110, 96, win('#d6cec0', 1, 1, '#70564c')], leaf: [70, 126, win('#cfc5b5', 0.45)], leafDown: [70, 126, win('#cfc5b5', 1, 1, '#6d544a')] },
  glows: [['W', 1, 2.2, 3, 2.6, 1.9, 1.1], ['W', 4.5, 2.2, 3.4, 2.6, 1.9, 1.1], ['N', 17.8, 2.2, 3.2, 2.6, 1.9, 1.1]],
  street: [['clear', 'N', 15.3, 2, 2.5, 'tree'], ['mulberry', 'W', 14.2, 3.9, 0.9], ...[0.3, 3, 4.3].map((u) => ['bollard', 'W', u, 4.4]), ['basket', 'W', 6.2, 1.6]],
};

/* North-west: the bicycles of Gatsoulis */
const STONE = 0xc9b699, PLASTER = 0xc2ad90, HF = 4.6, HR = 3.35, floorH = (k) => HF + HR * k;
const hr = [[-37.4, -24.9, 2], [-36.7, -26.9, 2], [-25, -35.4, 2], [-22, -32.3, 2], [-15.7, -32, 2], [-15.6, -33.6, 0], [-4.9, -31.3, 1], [-8.4, -14.1, 1], [-38.65, -20.2, 0]], SL = long(hr, 7), EL = long(hr, 6);
const bike = (g, x, y, s, col) => { g.lineWidth = s * 0.07, (g.strokeStyle = '#9aa0a4'); for (const d of [-0.62, 0.62]) g.beginPath(), g.arc(x + d * s, y, s * 0.42, 0, 7), g.stroke(); (g.strokeStyle = col), (g.lineWidth = s * 0.1), g.beginPath(), g.moveTo(x - 0.62 * s, y), g.lineTo(x - 0.25 * s, y - 0.55 * s), g.lineTo(x + 0.42 * s, y - 0.55 * s), g.lineTo(x, y), g.closePath(), g.moveTo(x, y), g.lineTo(x - 0.3 * s, y - 0.72 * s), g.moveTo(x + 0.62 * s, y), g.lineTo(x + 0.36 * s, y - 0.8 * s), g.lineTo(x + 0.55 * s, y - 0.82 * s), g.stroke(); };
function bikes(g, w, h) {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#2b3234'), f.addColorStop(0.5, '#15181b'), f.addColorStop(1, '#23292b'), (g.fillStyle = f), g.fillRect(0, 0, w, h); const r = dice(31);
  for (let k = 0; k < 7; k++) box(g, '#c9cfc8', w * (0.06 + 0.13 * k), h * (0.1 + 0.04 * (k % 2)), w * 0.06, 3); (g.fillStyle = 'rgba(190,205,205,.10)'), g.beginPath(), g.moveTo(w * 0.2, h), g.lineTo(w * 0.42, 0), g.lineTo(w * 0.6, 0), g.lineTo(w * 0.38, h), g.fill();
  bike(g, w * 0.7, h * 0.4, h * 0.11, '#c9ccca'); for (let k = 0; k < 5; k++) bike(g, w * (0.12 + 0.19 * k), h * (0.75 + 0.03 * r()), h * 0.16, ['#7d2f28', '#8f9496', '#35557f', '#5d6062', '#8a7430'][k]);
  box(g, '#1f3f86', 0, h * 0.94, w, h * 0.06), box(g, '#1f3f86', 0, 0, 5, h), box(g, '#1f3f86', w - 5, 0, 5, h);
}
const gatsoulis = (g, w, h) => {
  ground(g, w, h, '#c9b699'), g.save(), g.translate(w * 0.5, h * 0.5), g.transform(1, 0, -0.18, 1, 0, 0), says(g, 'GATSOULIS', 3, h * 0.2 + 3, w * 0.94, 'round', h * 0.56, '#5c1b16'), says(g, 'GATSOULIS', 0, h * 0.2, w * 0.94, 'round', h * 0.56, '#c22b22'), g.restore();
  g.strokeStyle = '#23479c', g.lineCap = 'round', (g.lineWidth = h * 0.06); g.beginPath(), g.moveTo(w * 0.36, h * 0.4), g.quadraticCurveTo(w * 0.5, h * 0.12, w * 0.66, h * 0.4), g.moveTo(w * 0.43, h * 0.38), g.lineTo(w * 0.5, h * 0.12), g.lineTo(w * 0.58, h * 0.06), g.moveTo(w * 0.5, h * 0.12), g.lineTo(w * 0.57, h * 0.3), g.stroke();
};
const church = (g, w, h) => { ground(g, w, h, '#7c1f1b'), box(g, '#5f1614', 0, 0, w, 5), says(g, 'ΕΚΚΛΗΣΙΑΣΤΙΚΑ ΕΙΔΗ & ΒΙΒΛΙΑ', w * 0.5, h * 0.32, w * 0.9, 'didot', h * 0.26, '#ecdcc0'), says(g, '«ΑΙΝΟΣ & ΥΜΝΟΣ»', w * 0.5, h * 0.6, w * 0.6, 'didot', h * 0.24, '#ecdcc0'), box(g, '#c9a98a', w * 0.33, h * 0.82, w * 0.34, 3); };
const eastRow = [['E', 4.8, 7], ['E', 7.4, 10.4], ['E', 10.9, 13]], southWin = [1.6, 10.8, 14.2, 17.3, 28.9], southBal = [[3.2, 9], [20, 26.6]], eastBal = [[0.35, 3.8], [13.9, EL - 0.1]];
const parapet = (f, a, z, y, out) => [[f, a, z, y - 0.16, y + 0.06, 0, out, STONE], [f, a, z, y + 0.84, y + 0.96, out - 0.16, out + 0.02, STONE], [f, a, a + 0.12, y + 0.06, y + 0.84, 0, out - 0.02, 0xa8977d], [f, z - 0.12, z, y + 0.06, y + 0.84, 0, out - 0.02, 0xa8977d]];
const bicycles = {
  name: 'septemvriou-stournari-gatsoulis', at: AT, seed: 18933, levels: 6, gf: HF, fh: HR, back: 0, first: 9, paint: PLASTER, ring: hr, frames: { E: { wall: 6 }, S: { wall: 7 } }, storeys: whole(hr, [6, 7], PLASTER),
  plain: [['E', 0, null, -0.8, HF, 0, STONE], ['S', 0, null, -0.8, HF, 0, STONE]],
  panes: [['E', 12.6, 16.8, 0.05, 2.75, 0.04, BIG, SMALL, 2], ['S', 15.4, 16.8, 0, 2.7, 0.04, 22], ['S', 0.8, 4.4, 0.2, 2.8, 0.04, BIG, CAFE], ['S', 5.2, 9.2, 0.2, 2.8, 0.04, BIG, CAFE]],
  boxes: [
    ['E', 3.9, 13.8, HF + HR - 0.1, floorH(5) - 0.1, 0, 0.5, STONE], ...[2, 3, 4].flatMap((k) => [['E', 3.9, 13.8, floorH(k) - 0.25, floorH(k) - 0.1, 0.5, 0.56, 0xa8957a], ['E', 4.6, 13.2, floorH(k) + 0.72, floorH(k) + 0.86, 0.5, 0.64, STONE]]),
    ['E', 0, EL, HF - 0.3, HF - 0.1, 0, 0.2, STONE], ['S', 0, SL, HF - 0.3, HF - 0.1, 0, 0.2, STONE], ...[1, 2, 3, 4, 5].flatMap((k) => [['S', 0, SL, floorH(k) - 0.06, floorH(k), 0, 0.04, 0x9a886e]]),
    ...parapet('E', 0.35, EL - 0.1, floorH(0) + 0.05, 1.15), ...[1, 2, 3, 4].flatMap((k) => [...eastBal.flatMap(([a, z]) => parapet('E', a, z, floorH(k), 1.1)), ...southBal.flatMap(([a, z]) => parapet('S', a, z, floorH(k), 1.1))]), ...southBal.flatMap(([a, z]) => parapet('S', a, z, floorH(0) + 0.05, 1.1)),
    // the top floor is a row of small windows between short pillars
    ...times(8, (k) => [['E', 0.1 + 2.47 * k - (k > 6 ? 0.25 : 0), 0.35 + 2.47 * k - (k > 6 ? 0.25 : 0), floorH(5) - 0.6, floorH(5) + 2.4, 0, 0.14, STONE]]).slice(0, 8),
    ['E', 12.4, 17.1, 2.85, 4, 0, 0.25, 0x7c1f1b], ['S', 0.4, 9.6, 2.95, 4, 0, 0.12, 0x5a5248],
    ...[['E', 0.35, 0.8, 0.95], ['S', 30, 30.45, 0.95]].map(([f, a, z]) => [f, a, z, 1.6, 2.15, 0, 0.04, 0x4c5054]), ['E', 9.7, 10.55, floorH(1) + 1, floorH(1) + 1.6, 0.5, 0.9, 0xd9d6cf], ['E', 8, 8.85, floorH(1) + 1.5, floorH(1) + 2.1, 0.5, 0.9, 0xd9d6cf],
  ],
  sweeps: [{ path: [['S', 0], ['S'], ['E', null]], col: 0xb9a78c, profile: [[0, floorH(5) + 2.75], [1.25, floorH(5) + 2.95], [1.3, floorH(5) + 3.45], [0, floorH(5) + 3.55]] }],
  rails: [['E', 0, EL, floorH(5) + 3.5, 0.8, 0.6, 'bars', 0xd9d6cc], ['S', 0, SL, floorH(5) + 3.5, 0.8, 0.6, 'bars', 0xd9d6cc]],
  cloths: [['S', 0.4, 9.6, 2.9, 2, 0.6, 0x7d5a4c, 0.14]],
  boards: [
    ['E', 0.9, 5.4, 0.1, 2.85, 0.04, 'bikes', 0.35], ['E', 6, 11.5, 0.1, 2.85, 0.04, 'bikes', 0.35], ['S', 26.9, 30, 0.1, 2.85, 0.04, 'bikes', 0.35], ['S', 22, 26.2, 0.1, 2.85, 0.04, 'bikes', 0.35], ['S', 17.4, 21.4, 0.1, 2.85, 0.04, 'bikes', 0.35], ['E', 2.6, 8.4, 2.95, 4.22, 0.05, 'gatsoulis', 0.2], ['S', 20.5, 26.3, 2.95, 4.22, 0.05, 'gatsoulis', 0.2], ['E', 12.42, 17.08, 2.9, 3.95, 0.27, 'church', 0.2], ['S', 10.2, 14.6, 0, 2.7, 0.04, 'shutter'],
    ['E', 0.37, EL - 0.12, HF + 0.1, HF + 0.9, 1.13, 'longStone'], ...[1, 2, 3, 4].flatMap((k) => [...eastBal.map(([a, z]) => ['E', a + 0.02, z - 0.02, floorH(k) + 0.06, floorH(k) + 0.86, 1.09, 'stone']), ...southBal.map(([a, z]) => ['S', a + 0.02, z - 0.02, floorH(k) + 0.06, floorH(k) + 0.86, 1.09, 'midStone'])]), ...southBal.map(([a, z]) => ['S', a + 0.02, z - 0.02, HF + 0.1, HF + 0.9, 1.09, 'midStone']),
    ...[1, 2, 3].flatMap((k) => eastRow.map(([f, a, z], n) => [f, a, z, floorH(k) + 0.88, floorH(k) + 2.5, 0.53, n === 1 ? 'loggia' : (n + k) % 3 ? 'wide' : 'wideDown', (n + k) % 4 ? 0 : 0.45])), ...[4].flatMap((k) => eastRow.map(([f, a, z]) => [f, a, z, floorH(k) + 0.88, floorH(k) + 2.4, 0.53, 'wideDown'])),
    ...[5.2, 7.7, 10.2].map((u, n) => ['E', u, u + 1.6, HF + 0.12, HF + 2.6, 0.04, n % 2 ? 'leaf' : 'leafDown']), ...times(5, (k) => eastBal.map(([a, z], n) => ['E', (a + z) / 2 - 0.8, (a + z) / 2 + 0.8, floorH(k) + 0.1, floorH(k) + 2.5, 0.04, (n + k) % 2 ? 'leaf' : 'leafDown', (n + k) % 3 ? 0 : 0.45])),
    ...times(7, (k) => [['E', 0.7 + 2.47 * k, 2.2 + 2.47 * k, floorH(5) + 0.9, floorH(5) + 2, 0.04, 'wideDown']]), ...times(5, (k) => southWin.map((u, n) => ['S', u - 0.8, u + 0.8, floorH(k) + 0.9, floorH(k) + 2.45, 0.04, (n + k) % 3 ? 'wideDown' : 'wide', (n * 2 + k) % 5 ? 0 : 0.45])),
    ...times(5, (k) => southBal.flatMap(([a, z], n) => [a + 0.9, z - 2.5].map((u, m) => ['S', u, u + 1.6, floorH(k) + 0.1, floorH(k) + 2.5, 0.04, (n + m + k) % 2 ? 'leaf' : 'leafDown', (n + m + 2 * k) % 5 ? 0 : 0.45]))), ...times(9, (k) => [['S', 1 + 3.35 * k, 2.6 + 3.35 * k, floorH(5) + 0.9, floorH(5) + 2, 0.04, 'wideDown']]),
  ],
  pictures: { bikes: [340, 214, bikes], gatsoulis: [520, 114, gatsoulis], church: [420, 95, church], shutter: [150, 100, roller('#7c766b')], longStone: [600, 28, balusters(72, '#c9b699', '#6f5f4b')], stone: [150, 32, balusters(17, '#c9b699', '#6f5f4b')], midStone: [230, 32, balusters(28, '#c9b699', '#6f5f4b')], wide: [120, 88, win('#d8ccb6', 0.3, 3)], wideDown: [120, 88, win('#d8ccb6', 1, 1, '#7c6a5d')], loggia: [150, 80, (g, w, h) => { ground(g, w, h, '#4b4138'), box(g, '#8d7c67', 0, h * 0.14, w, h * 0.7), win('#c6b89f', 0.4)(g, w * 0.36, h); }], leaf: [80, 122, win('#d8ccb6', 0.35)], leafDown: [80, 122, win('#d8ccb6', 1, 1, '#7c6a5d')] },
  glows: [['E', 3.5, 1.3, 3.2, 1.7, 1.8, 1.8], ['E', 9, 1.3, 3.2, 1.7, 1.8, 1.8], ['S', 28, 1.3, 3, 1.7, 1.8, 1.8], ['E', 14.7, 1.3, 2.6, 2, 1.6, 1.1]],
  street: [
    ...[-2.1, 7.4, 16.9].map((u) => ['clear', 'E', u, 4.9, 2.5, 'tree']), ['clear', 'E', -7.6, 1, 2.5, 'tree'], ...[-1.5, 7, 24, 32.6].map((u) => ['clear', 'S', u, 7.7, 2.5, 'tree']),
    ['mulberry', 'E', 2.4, 4.3, 1], ['mulberry', 'E', 13.9, 4.3, 1], ...[5.5, 11, 16.5, 22, 27].map((u, k) => ['mulberry', 'S', u, 7.4, 1 + 0.1 * (k % 2)]), ['clear', 'E', 16.9, 16.4, 2.5, 'tree'], ['mulberry', 'E', 18.1, 16.6, 0.9], ['mulberry', 'E', 13.1, 16.8, 1], ['mulberry', 'E', 8.2, 16.9, 1.1], ...[16.8, 15, 11.6, 10].map((u) => ['bollard', 'E', u, 16.7]), ['scooter', 'E', 0.3, 3.8, 20], ['scooter', 'E', 5.2, 3.8, 20],
  ],
};

/* North-east: the empty pink offices */
const PINK = 0xcf9f90, WHITE = 0xe6e0d8, CEMENT = 0xa7a097, PF = 5.2, TOP = 23.2, STEP = 20.5;
const pr = [[23.9, -27.4, 0], [20.3, -8.1, 1], [12.1, -9.9, 1], [15.3, -29, 0]], PW = long(pr, 2), PS = long(pr, 1);
const ROWS = [[6.75, 8.6], [10.4, 12.1], [13.85, 15.55], [17.3, 19], [20.75, 22.3]], COLS = [[1.2, 2.7], [4.6, 6.2], [8, 9.1], [9.9, 11], [12.9, 14.6], [16.9, 18.6]];
const wanted = [...ROWS.flatMap(([a, z], k) => COLS.slice(0, k === 4 ? 5 : 6).map(([l, r]) => ['W', l, r, a, z])), ...ROWS.flatMap(([a, z], k) => (k === 4 ? [[5.45, 7.35]] : [[1, 2.9], [5.45, 7.35]]).map(([l, r]) => ['S', l, r, a, z]))];
const boarded = (g, w, h) => { ground(g, w, h, '#66655f'); const r = dice(3); for (let x = 0; x < w; x += w / 3) box(g, '#4d4c47', x, 0, 3, h); for (let k = 0; k < 60; k++) box(g, 'rgba(40,38,34,.12)', w * r(), h * r(), 30 * r(), 14 * r()); box(g, '#3f3e3a', 0, h * 0.45, w, 3); };
const tags = (seed) => (g, w, h) => { ground(g, w, h, '#a7a097'); const r = dice(seed); g.lineCap = 'round'; for (let k = 0; k < 12; k++) { (g.strokeStyle = ['#2b2b2e', '#a3343c', '#2b2b2e', '#5b4a80'][k % 4]), (g.lineWidth = 2 + 2 * r()); let x = w * (0.1 + 0.5 * r()), y = h * (0.12 + 0.75 * r()); g.beginPath(), g.moveTo(x, y); for (let q = 0; q < 5; q++) g.quadraticCurveTo(x + 14 * r(), y - 22 * r(), (x += w * 0.1 * r() + 4), (y += 20 * (r() - 0.5))); g.stroke(); } };
const bays = [['W', 1.45, 4.5], ['W', 5, 7.8], ['W', 8.4, 12.6], ['W', 13.1, 15.6], ['W', 16.3, 19.05], ['S', 0.45, 3.5], ['S', 5.4, 8]];
const pink = {
  name: 'septemvriou-stournari-pink', at: AT, seed: 4751, levels: 5, gf: PF, fh: (STEP - PF) / 4, back: 0, first: 9, paint: PINK, ring: pr, frames: { S: { wall: 1 }, W: { wall: 2 } }, storeys: whole(pr, [1, 2], PINK),
  plain: [['W', 0, null, -0.8, PF, 0, CEMENT], ['S', 0, null, -0.8, PF, 0, CEMENT]],
  panes: [],
  boxes: [
    // the storey that leaves out the corner itself
    ['W', 0, 15.9, STEP - 0.3, TOP, -8.1, 0.02, PINK], ['S', 3.9, PS - 0.05, STEP - 0.3, TOP, -5, 0.02, PINK], ['W', -0.3, 16.3, TOP, TOP + 0.3, -8.1, 1, 0xa87e70], ['S', 3.5, PS, TOP, TOP + 0.3, -5, 1, 0xa87e70],
    ['W', 15.9, PW, STEP, STEP + 0.35, -0.3, 0.05, 0xb98d7f], ['S', 0, 3.9, STEP, STEP + 0.35, -0.3, 0.05, 0xb98d7f],
    ...[9.7, 13.1, 16.55, 20].flatMap((y) => [['W', 0, PW, y, y + 0.04, 0, 0.025, 0x9c7468], ['S', 0, PS, y, y + 0.04, 0, 0.025, 0x9c7468]]),
    ...wanted.flatMap(([f, l, r, a, z]) => [[f, l - 0.2, r + 0.2, a - 0.22, a, 0, 0.14, WHITE], [f, l - 0.2, r + 0.2, z, z + 0.2, 0, 0.14, WHITE], [f, l - 0.2, l, a, z, 0, 0.14, WHITE], [f, r, r + 0.2, a, z, 0, 0.14, WHITE]]),
    ['S', PS - 0.2, PS, 0, TOP, 0.02, 0.14, 0xd9d4cc], ...[['W', 19.1, PW], ['W', 15.65, 16.25], ['W', 12.65, 13.05], ['W', 7.85, 8.35], ['W', 4.55, 4.95], ['W', 1, 1.4], ['S', 0, 0.4], ['S', 3.55, 5.35]].map(([f, a, z]) => [f, a, z, -0.8, PF - 0.25, 0, 0.12, CEMENT]),
  ],
  boards: [
    ...wanted.map(([f, l, r, a, z]) => [f, l, r, a, z, 0.04, r - l < 1.3 ? 'slim' : 'office']), ...bays.flatMap(([f, a, z], n) => [[f, a, z, 2.3, PF - 0.35, 0.04, 'boarded'], ...(n < 2 ? [] : [[f, a, z, 0, 2.3, 0.05, ['', '', 'one', 'blue', 'red', 'yellow', 'two'][n]]])]), ['W', 1.42, 7.83, 0, 2.3, 0.14, 'white'], ['W', 0.05, 0.98, 0, 3.6, 0.05, 'gate'],
    ['S', 3.57, 5.33, 0, 3.9, 0.14, 'tagsA'], ['W', 19.12, PW - 0.02, 0, 2.6, 0.14, 'tagsB'], ['W', 15.67, 16.23, 0, 2.6, 0.14, 'tagsC'],
  ],
  pictures: { office: [120, 116, win('#dcd8d0', 0.22, 2, '#3a3f42')], slim: [80, 116, win('#dcd8d0', 0.22, 1, '#3a3f42')], boarded: [120, 90, boarded], white: [340, 122, sprayed('#5f5d63', '#c3c1ba', '#1d1d20', 9, false)], gate: [60, 200, roller('#3b352f')], one: [220, 120, sprayed('#5f5d63', '#3f7f8a', '#23363c', 4, false)], two: [170, 125, sprayed('#86837a', '#b9b6ad', '#28292c', 12, false)], blue: [160, 147, sprayed('#8f8d85', '#2c4f9e', '#16264e', 21, false)], red: [170, 142, sprayed('#a9aaa8', '#bfd0dc', '#b83a40', 33, false)], yellow: [170, 128, sprayed('#8b8a80', '#d6cf3a', '#1d1d1c', 45, false)], tagsA: [100, 222, tags(7)], tagsB: [70, 190, tags(19)], tagsC: [56, 190, tags(41)] },
  // the border of the map's pieces runs through the crossing at x = 17 and each piece plants only its own ground: the trees before Coffee Island hang on this front, and those before this one on Gatsoulis'
  street: [['cabinet', 'S', 5.4, 0.6], ['mulberry', 'S', 15, 13.5, 0.9], ['mulberry', 'S', 10.25, 13.6, 0.9], ...[11, 18, 25].flatMap((u) => [['clear', 'S', u, 4, 3, 'tree'], ['mulberry', 'S', u, 4, 0.8]])],
};

/* South of the bakery: offices on stilts over a fenced yard */
const YF = 7.6, YR = 3.3, yr = [[-33.9, 33, 2], [-33.5, 30.6, 2], [-35, 30.3, 2], [-32.6, 17.9, 0], [-15.8, 21.2, 1], [-18.4, 36, 0]];
function yard(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#2c2824'), f.addColorStop(0.35, '#151311'), f.addColorStop(1, '#3a332f'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  g.fillStyle = '#4a4038', g.beginPath(), g.moveTo(0, h * 0.05), g.lineTo(w * 0.24, h * 0.25), g.lineTo(w * 0.24, h * 0.9), g.lineTo(0, h), g.fill(), (g.fillStyle = '#41372f'), g.beginPath(), g.moveTo(w, h * 0.05), g.lineTo(w * 0.76, h * 0.25), g.lineTo(w * 0.76, h * 0.9), g.lineTo(w, h), g.fill();
  box(g, '#7a4a2a', w * 0.27, h * 0.5, w * 0.45, h * 0.04);
  for (const [x, c, s] of [[0.27, '#a9b0ae', 3], [0.5, '#8f9ea6', 5]]) g.save(), g.translate(w * x, h * 0.56), g.beginPath(), g.rect(0, 0, w * 0.21, h * 0.32), g.clip(), sprayed(c, '#c9c7be', '#26282a', s, true)(g, w * 0.21, h * 0.32), g.restore();
  for (const [x, s] of [[0.01, 6], [0.78, 13]]) g.save(), g.translate(w * x, h * 0.5), g.beginPath(), g.rect(0, 0, w * 0.2, h * 0.36), g.clip(), sprayed('#57352f', '#8c3a33', '#d0c8bd', s, false)(g, w * 0.2, h * 0.36), g.restore();
}
const offices = {
  name: 'septemvriou-stournari-yard', at: AT, seed: 16327, levels: 6, gf: YF, fh: YR, back: 0, first: 9, paint: 0xbfae93, ring: yr, frames: { E: { wall: 4 } }, storeys: whole(yr, [4], 0xbfae93),
  plain: [['E', 0, null, -0.8, YF, 0, 0x4a4139]],
  panes: times(5, (k) => [['E', 0.1, 1.55, YF + YR * k, YF + YR * k + 1.9, 0.04, BIG, OFFICE, 1, k + 1], ['E', 1.65, 13.95, YF + YR * k, YF + YR * k + 1.9, 0.04, BIG, OFFICE, 6, k + 1]]),
  boxes: [
    ['E', 0, 15, 6, YF - 0.02, 0, 0.35, 0xb9a88d], ['E', 14.1, 15, -0.8, 6, 0, 0.3, 0xcfc4ae], ['E', 0, 0.35, -0.8, 6, 0, 0.3, 0x8d8070],
    ...[1.6, 5.7, 9.8, 13.9].map((u) => ['E', u - 0.16, u + 0.16, YF, YF + 5 * YR, 0, 0.3, 0xd3cfc4]), ...[3.65, 7.75, 11.85].map((u) => ['E', u - 0.07, u + 0.07, YF, YF + 5 * YR, 0, 0.2, 0x6f665a]),
  ],
  rails: [['E', 0.4, 14, -0.05, 2.1, 0.5, 'bars', 0x8b8d8a]],
  boards: [['E', 0.37, 14.08, 0, 5.98, 0.05, 'yard']], pictures: { yard: [420, 183, yard] },
  street: [...[-0.7, 8.8, 18.2].map((u) => ['clear', 'E', u, 5.1, 2.5, 'tree']), ['mulberry', 'E', 1.4, 4.4, 1.1], ['planter', 'E', 13.8, 1.3], ['palm', 'E', 13.7, 1.3, 0.35], ['bush', 'E', 14.6, 1.2, 0.8], ...[3.5, 6, 8.5, 11].map((u) => ['bollard', 'E', u, 4.6])],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_21': { 16326: bakery, 16073: island1, 18933: bicycles, 16327: offices }, '16_21': { 4751: pink } };
