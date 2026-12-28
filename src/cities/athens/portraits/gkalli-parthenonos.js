// Ροβέρτου Γκάλλι with Παρθενώνος. Measured on Mapillary 1394114332379940, 825569920332804, 1314639273750469, 1503575920758137, 1594501098202878, 733780009188429, 1511111223441556, 1352332139915680
// and 4287078908237798 (November 2025), and on 527268299002828 (February 2022) for the shops on the side that no newer photo shows.
// On the same day in November the corner shop is shut on 1594501098202878 and open on 1503575920758137: it stands open here, since shut it is nobody's shop.
// The rings of the map take in the balconies: the stone house is drawn in to where its ground floor really stands.
import { BIG, DOOR, OFFICE, WINDOW, ground, says } from './draw.js';

const AT = [-782, 756];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

function roller(g, w, h) { ground(g, w, h, '#625e59'); for (let y = 0; y < h; y += 6) (g.fillStyle = '#45413d'), g.fillRect(0, y, w, 2); (g.fillStyle = 'rgba(30,26,22,.25)'), g.fillRect(0, h * 0.8, w, h * 0.2); }
function stone(g, w, h) {
  ground(g, w, h, '#6f614c'); const r = dice(7), c = ['#a8946f', '#978261', '#b3a17e', '#8c7a5d', '#a39273', '#b09468'], n = 12, a = w / n, m = Math.ceil(h / a);
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const k = 2 + Math.floor(r() * 2), up = (i + j) % 2; for (let q = 0; q < k; q++) (g.fillStyle = c[Math.floor(r() * 6)]), up ? g.fillRect(i * a + (q * a) / k + 1, j * a + 1, a / k - 1.5, a - 1.5) : g.fillRect(i * a + 1, j * a + (q * a) / k + 1, a - 1.5, a / k - 1.5); }
}
function ivy(g, w, h) {
  ground(g, w, h, '#17320f'); const r = dice(23), c = ['#2c5a18', '#3b7420', '#1f4413', '#54902c', '#28521a'];
  for (let k = 0; k < 2600; k++) (g.fillStyle = c[Math.floor(r() * 5)]), g.beginPath(), g.ellipse(w * r(), h * r(), 5, 2.4, 3 * r(), 0, 7), g.fill();
  for (const x of [0.12, 0.42, 0.82]) { const f = g.createRadialGradient(w * x, 8, 2, w * x, 8, 60); f.addColorStop(0, 'rgba(225,235,90,.75)'), f.addColorStop(1, 'rgba(160,200,50,0)'), (g.fillStyle = f), g.fillRect(0, 0, w, h); }
  (g.shadowColor = '#ff8a6a'), (g.shadowBlur = 8), says(g, 'Fratti', w * 0.5, h * 0.58, w * 0.4, 'slab', h * 0.42, '#e0604a'), (g.shadowBlur = 0), says(g, 'Fratti', w * 0.5, h * 0.58, w * 0.4, 'slab', h * 0.4, '#fbe3d6');
}
function bar(g, w, h) {
  ground(g, w, h, '#1b1c1d'); const m = w / 7.05, r = dice(5);
  const lit = (x, a, y, b) => { const f = g.createLinearGradient(0, y, 0, y + b); f.addColorStop(0, '#2c190c'), f.addColorStop(1, '#0f0a07'), (g.fillStyle = f), g.fillRect(x, y, a, b); };
  (g.fillStyle = '#23323a'), g.fillRect(m * 0.1, h * 0.12, m * 0.95, h * 0.85); lit(m * 1.4, m * 1.3, h * 0.2, h * 0.66), lit(m * 3.3, m * 2.8, h * 0.22, h * 0.6);
  (g.fillStyle = '#120d0a'); for (let k = 0; k < 9; k++) g.fillRect(m * 1.4, h * (0.23 + 0.07 * k), m * 1.3, 4); g.fillRect(m * 2.02, h * 0.2, 5, h * 0.66);
  for (let k = 0; k < 60; k++) (g.fillStyle = ['#8d5f2b', '#4f6238', '#96835c', '#6a2f1b'][k % 4]), g.fillRect(m * (3.4 + 2.55 * r()), h * (0.42 + 0.11 * (k % 3)), 4, 13);
  for (const x of [3.8, 4.1, 5.8]) (g.fillStyle = '#ffd890'), g.beginPath(), g.arc(m * x, h * 0.31, 6, 0, 7), g.fill();
}
function wood(g, w, h) { ground(g, w, h, '#432713'); (g.fillStyle = '#7c4a22'), g.fillRect(w * 0.4, h * 0.05, w * 0.42, h * 0.95), (g.fillStyle = '#2a2019'), g.fillRect(w * 0.06, h * 0.07, w * 0.28, h * 0.88), g.fillRect(w * 0.87, h * 0.07, w * 0.09, h * 0.88), (g.fillStyle = '#d8c9a8'), g.fillRect(w * 0.46, h * 0.35, 4, h * 0.35), (g.fillStyle = '#432713'), g.fillRect(w * 0.6, h * 0.05, 2, h * 0.95); }
function golden(g, w, h) {
  ground(g, w, h, '#2f2a24'); for (const x of [0.03, 0.51]) { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#46504a'), f.addColorStop(1, '#8b9284'), (g.fillStyle = f), g.fillRect(w * x, h * 0.04, w * 0.46, h * 0.92), (g.fillStyle = 'rgba(205,200,170,.35)'); for (let y = 0.4; y < 0.92; y += 0.05) g.fillRect(w * (x + 0.03), h * y, w * 0.4, 3); }
  says(g, 'GOLDEN', w * 0.27, h * 0.14, w * 0.38, 'plain', h * 0.085, '#c98a4a'), says(g, 'CENTURY', w * 0.74, h * 0.14, w * 0.4, 'plain', h * 0.085, '#c98a4a');
}
function statues(g, w, h) {
  ground(g, w, h, '#1e2325'); const r = dice(11);
  for (let j = 0; j < 4; j++) { const y = h * (0.27 + 0.23 * j); (g.fillStyle = '#7f8c8c'), g.fillRect(0, y, w, 3); for (let k = 0; k < 15; k++) { const x = w * (0.035 + 0.066 * k), a = h * (0.09 + 0.08 * r()); (g.fillStyle = ['#e4dfcc', '#d2ccb4', '#efeadb', '#7d6a4a'][Math.floor(r() * 3.4)]), g.fillRect(x - 4, y - 4, 9, 4), g.beginPath(), g.ellipse(x, y - a * 0.5, 3.6, a * 0.42, 0.1, 0, 7), g.fill(), g.beginPath(), g.arc(x + 1, y - a, 3, 0, 7), g.fill(); } }
  (g.fillStyle = '#575a58'); for (const x of [0, 0.32, 0.66, 0.98]) g.fillRect(w * x, 0, 6, h); g.fillRect(0, 0, w, 5), g.fillRect(0, h - 5, w, 5);
}
function teal(g, w, h) {
  ground(g, w, h, '#dfe0dd'); for (let k = 0; k < 3; k++) { const x = w * (0.02 + 0.327 * k), a = w * 0.305, f = g.createLinearGradient(x, 0, x + a, h); f.addColorStop(0, '#7fa79c'), f.addColorStop(1, '#3f645f'), (g.fillStyle = f), g.fillRect(x, h * 0.04, a, h * 0.92), (g.strokeStyle = '#37413f'), (g.lineWidth = 3), g.strokeRect(x, h * 0.04, a, h * 0.92); }
  (g.fillStyle = '#2f62a0'), g.fillRect(w * 0.74, h * 0.34, w * 0.16, h * 0.5), (g.strokeStyle = '#b9d2e8'), g.beginPath(), g.arc(w * 0.82, h * 0.53, h * 0.1, 0, 7), g.stroke(), (g.fillStyle = '#f0f0ea'), g.fillRect(w * 0.05, h * 0.12, 14, 16);
}
function holes(g, w, h) { ground(g, w, h, '#d9dcdf'); const n = 12, m = 6, a = w / n, b = h / m; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) (g.fillStyle = '#23211f'), g.fillRect(i * a + a * 0.16, j * b + b * 0.16, a * 0.68, b * 0.68), (g.fillStyle = '#8d8b88'), g.fillRect(i * a + a * 0.16, j * b + b * 0.16, a * 0.13, b * 0.68); }
function exit(g, w, h) { ground(g, w, h, '#0f8a48'); (g.fillStyle = '#e9efe9'), g.beginPath(), g.arc(w * 0.16, h * 0.5, h * 0.36, 0, 7), g.fill(), (g.fillStyle = '#c8242b'), g.beginPath(), g.arc(w * 0.16, h * 0.5, h * 0.32, 0, 7), g.fill(), (g.fillStyle = '#fff'), g.fillRect(w * 0.16 - h * 0.22, h * 0.43, h * 0.44, h * 0.14), says(g, 'Έξοδος', w * 0.63, h * 0.52, w * 0.6, 'plain', h * 0.5, '#f2f6f2'); }
function lattice(g, w, h) { ground(g, w, h, '#77787a'); (g.strokeStyle = '#c9c9c6'), (g.lineWidth = 1.5), g.beginPath(); for (let x = -h; x < w; x += 9) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(); }
function sea(g, w, h) { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#0d5fc0'), f.addColorStop(0.5, '#2aa5e6'), f.addColorStop(1, '#0a3f94'), (g.fillStyle = f), g.fillRect(0, 0, w, h); (g.fillStyle = '#0a1a30'), g.beginPath(), g.ellipse(w * 0.5, h * 0.62, w * 0.17, h * 0.1, -0.1, 0, 7), g.fill(), g.beginPath(), g.ellipse(w * 0.3, h * 0.98, w * 0.4, h * 0.14, 0, 0, 7), g.fill(); }
function gallery(g, w, h) { ground(g, w, h, '#e6e6de'), says(g, '10', w / 2, h * 0.42, w * 0.8, 'slab', h * 0.55, '#27473f'), says(g, 'GALLERY', w / 2, h * 0.83, w * 0.85, 'plain', h * 0.17, '#27473f'); }
function shopGrid(g, w, h) { ground(g, w, h, '#211c1a'); const r = dice(31); for (let k = 0; k < 26; k++) (g.fillStyle = ['#5c3a28', '#6e5a40', '#3d4a4a', '#80402f'][k % 4]), g.fillRect(w * r(), h * (0.4 + 0.5 * r()), 16, 20); (g.strokeStyle = 'rgba(150,140,130,.4)'), (g.lineWidth = 1), g.beginPath(); for (let x = -h; x < w; x += 10) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(); (g.strokeStyle = '#3a3430'), (g.lineWidth = 8), g.strokeRect(0, 0, w, h); }
/** Scribbles that say nothing: the wall is covered with tags. */
function tags(g, w, h) {
  ground(g, w, h, '#cfcbc2'); const r = dice(41); (g.fillStyle = '#6f757a'), g.fillRect(w * 0.55, h * 0.3, w * 0.25, h * 0.7), (g.fillStyle = '#6b6861'), g.fillRect(0, h * 0.3, w * 0.45, h * 0.35);
  const run = (x, y, a, b, n, col, thick) => { (g.strokeStyle = col), (g.lineWidth = thick), (g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y); for (let k = 1; k <= n; k++) g.lineTo(x + (a * k) / n, y + (k % 2 ? -b : b) * (0.4 + 0.6 * r())); g.stroke(); };
  run(w * 0.05, h * 0.15, w * 0.42, h * 0.09, 15, '#3f9a68', 4), run(w * 0.76, h * 0.62, w * 0.22, h * 0.12, 8, '#b5478c', 8), run(w * 0.58, h * 0.5, w * 0.18, h * 0.1, 6, '#eceae4', 7), run(w * 0.58, h * 0.78, w * 0.16, h * 0.1, 5, '#25272a', 4), run(w * 0.6, h * 0.15, w * 0.35, h * 0.05, 14, '#34363a', 3), run(w * 0.05, h * 0.83, w * 0.3, h * 0.07, 10, '#a67a48', 3);
}
function bars(g, w, h) { ground(g, w, h, '#1d1c1b'); (g.fillStyle = '#8b8780'); for (let x = 3; x < w * 0.46; x += 11) g.fillRect(x, 0, 3, h); (g.fillStyle = '#9c2322'), g.fillRect(w * 0.52, 0, w * 0.46, h), (g.strokeStyle = '#8f8c88'), (g.lineWidth = w * 0.07), g.beginPath(), g.moveTo(w * 0.52, h * 0.85), g.lineTo(w * 0.98, h * 0.2), g.stroke(); (g.fillStyle = '#1d1c1b'), g.fillRect(w * 0.47, 0, w * 0.05, h); }
function tiles(g, w, h) { ground(g, w, h, '#b9b8b2'); const a = w / 4; for (let j = 0; j * a * 0.6 < h; j++) for (let i = -1; i < 5; i++) (g.fillStyle = (i + j) % 3 ? '#dddcd6' : '#d2d1ca'), g.fillRect((i + (j % 2) / 2) * a + 1, j * a * 0.6 + 1, a - 2, a * 0.6 - 2); }

const URN = ['#b5713a', '#8f4f26', '#d8b070', '#33261d', '#c98a4c'];
const urn = (g, x, y, a, col) => { (g.fillStyle = col), g.beginPath(), g.ellipse(x, y - a * 0.52, a * 0.3, a * 0.34, 0, 0, 7), g.fill(), g.fillRect(x - a * 0.11, y - a, a * 0.22, a * 0.3), g.fillRect(x - a * 0.2, y - a, a * 0.4, a * 0.07), g.fillRect(x - a * 0.17, y - a * 0.12, a * 0.34, a * 0.12); };
const marble = (g, x, y, a) => { (g.fillStyle = '#e9e6dc'), g.fillRect(x - a * 0.13, y - a * 0.5, a * 0.26, a * 0.5), g.fillRect(x - a * 0.19, y - a * 0.06, a * 0.38, a * 0.06), g.beginPath(), g.ellipse(x, y - a * 0.68, a * 0.11, a * 0.2, 0, 0, 7), g.fill(), g.beginPath(), g.arc(x, y - a * 0.92, a * 0.07, 0, 7), g.fill(); };
const pane = (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#4d5a5a'), f.addColorStop(0.45, '#3a3f3b'), f.addColorStop(1, '#2c2a25'), (g.fillStyle = f), g.fillRect(0, 0, w, h); };
/** The corner shop from the cash machine at its left to the last pane: shelves of vases, a glass door between two statues. */
function hydra(g, w, h) {
  pane(g, w, h); const r = dice(13);
  for (const [a, z] of [[0.22, 0.5], [0.75, 0.98]]) for (let j = 0; j < 4; j++) { const y = h * (0.6 + 0.105 * j); (g.fillStyle = '#8b8f88'), g.fillRect(w * a, y, w * (z - a), 2); for (let x = a + 0.03; x < z - 0.01; x += 0.055) urn(g, w * x, y, h * (0.06 + 0.02 * r()), URN[Math.floor(r() * 5)]); }
  for (const x of [0.3, 0.46, 0.79, 0.93]) marble(g, w * x, h * 0.97, h * 0.2);
  (g.fillStyle = '#fff3cf'); for (const x of [0.28, 0.45, 0.63, 0.86]) g.beginPath(), g.arc(w * x, h * 0.17, 3, 0, 7), g.fill();
  (g.fillStyle = '#7b7f80'); for (const [x, y, z] of [[0.2, 0, 1], [0.49, 0, 1], [0.62, 0.42, 1], [0.74, 0, 1], [0.985, 0, 1]]) g.fillRect(w * x, h * y, 5, h * (z - y)); g.fillRect(w * 0.2, h * 0.41, w * 0.8, 5), g.fillRect(0, 0, w, 6), g.fillRect(0, h * 0.975, w, h * 0.025);
  (g.fillStyle = '#5f6668'), g.fillRect(0, h * 0.36, w * 0.2, h * 0.64), (g.fillStyle = '#e8b824'), g.fillRect(w * 0.02, h * 0.38, w * 0.16, h * 0.06), (g.fillStyle = '#e9ecec'), g.fillRect(w * 0.03, h * 0.46, w * 0.14, h * 0.32), (g.fillStyle = '#23292d'), g.fillRect(w * 0.06, h * 0.56, w * 0.08, h * 0.07), g.fillRect(w * 0.05, h * 0.67, w * 0.1, h * 0.05), (g.fillStyle = '#1f3f8c'), g.fillRect(w * 0.03, h * 0.78, w * 0.14, h * 0.15);
}
/** A show window with a wall of light wood in its lower half. */
function vases(g, w, h) {
  pane(g, w, h); (g.fillStyle = '#b98a4b'), g.fillRect(0, h * 0.5, w, h * 0.47), (g.fillStyle = '#4a3a26'), g.fillRect(w * 0.2, h * 0.57, w * 0.6, h * 0.17); const r = dice(29);
  for (let k = 0; k < 6; k++) urn(g, w * (0.1 + 0.16 * k), h * 0.5, h * (0.06 + 0.03 * r()), URN[k % 5]); for (let k = 0; k < 4; k++) urn(g, w * (0.29 + 0.14 * k), h * 0.74, h * 0.08, URN[(k + 2) % 5]); for (let k = 0; k < 5; k++) marble(g, w * (0.12 + 0.19 * k), h * 0.96, h * (0.15 + 0.05 * r()));
  (g.fillStyle = '#fff3cf'), g.beginPath(), g.arc(w * 0.3, h * 0.14, 3, 0, 7), g.arc(w * 0.72, h * 0.12, 3, 0, 7), g.fill(), (g.strokeStyle = '#7b7f80'), (g.lineWidth = 8), g.strokeRect(0, 0, w, h);
}
function frosted(g, w, h) { ground(g, w, h, '#2b2c2b'), (g.fillStyle = '#454b4a'), g.fillRect(w * 0.05, h * 0.03, w * 0.42, h * 0.27), g.fillRect(w * 0.53, h * 0.03, w * 0.42, h * 0.27); const f = g.createLinearGradient(0, h * 0.35, 0, h); f.addColorStop(0, '#8fa79c'), f.addColorStop(1, '#5b716a'), (g.fillStyle = f), g.fillRect(w * 0.04, h * 0.35, w * 0.92, h * 0.6), says(g, 'Hydra', w * 0.55, h * 0.68, w * 0.7, 'slab', h * 0.075, '#26302d'); }
function post(g, w, h) { ground(g, w, h, '#6a4428'); [...'Hydra'].forEach((c, k) => says(g, c, w / 2, h * (0.12 + 0.12 * k), w * 0.8, 'slab', h * 0.11, '#1d1410')), urn(g, w / 2, h * 0.93, h * 0.17, '#1d1410'); }
function hanging(g, w, h) { ground(g, w, h, '#1b1b1c'), says(g, 'Hydra', w / 2, h * 0.28, w * 0.86, 'slab', h * 0.3, '#d9a53c'), (g.fillStyle = '#e8b824'), g.fillRect(0, h * 0.56, w, h * 0.26), (g.fillStyle = '#1f3f8c'), g.fillRect(0, h * 0.82, w, h * 0.18), (g.fillStyle = '#1f3f8c'), g.fillRect(w * 0.2, h * 0.64, w * 0.6, h * 0.08); }
/** The petrol station under the flats: a dark hall with lamps in rows and pumps. */
function pumps(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#191c1b'), f.addColorStop(1, '#3a3b39'), (g.fillStyle = f), g.fillRect(0, 0, w, h); (g.fillStyle = '#eef4ee'); for (let k = 0; k < 9; k++) g.fillRect(w * (0.03 + 0.11 * k), h * (0.1 + 0.07 * (k % 2)), w * 0.06, 3);
  for (const x of [0.3, 0.5, 0.64, 0.8]) (g.fillStyle = '#e4e6e2'), g.fillRect(w * x, h * 0.45, w * 0.035, h * 0.5), (g.fillStyle = '#12874a'), g.fillRect(w * x, h * 0.45, w * 0.035, h * 0.1), (g.fillStyle = '#20262a'), g.fillRect(w * (x + 0.006), h * 0.6, w * 0.023, h * 0.1);
  (g.fillStyle = '#7ec52f'), g.fillRect(w * 0.06, h * 0.66, w * 0.07, h * 0.3), (g.fillStyle = '#4b4e4d'), g.fillRect(w * 0.14, h * 0.62, w * 0.09, h * 0.34);
}
function helios(g, w, h) { ground(g, w, h, '#f1f3ee'); for (const [n, c] of [[1, '#0f8a48'], [0.72, '#7ec52f'], [0.45, '#f3dd2e'], [0.2, '#ffffff']]) { g.beginPath(); for (let k = 0; k < 36; k++) { const q = h * 0.42 * n * (k % 2 ? 0.82 : 1), t = (k / 36) * 2 * Math.PI; g.lineTo(w / 2 + q * Math.cos(t), h / 2 + q * Math.sin(t)); } (g.fillStyle = c), g.fill(); } }

const each = (n, f) => Array.from({ length: n }, (_, k) => k).flatMap(f);

const RED = 0xa63a2c, TERRA = 0x84695c, CEMENT = 0xc9c1b4, WHITE = 0xdcdad4;
const fratti = {
  name: 'gkalli-parthenonos fratti', at: AT, seed: 7704, levels: 6, gf: 5.3, fh: 3, back: 0, first: 1, paint: 0xb59a80, slab: [0.3, 0x745a4c], flats: { rail: 'wall', iron: TERRA, cloth: false },
  ring: [[-18.3, 24.2, 2], [-18.6, 20.6, 1], [-24.7, 21.1, 0], [-25.4, 13.1, 1], [-8.6, 11.8, 1], [-7.7, 23.4, 0]],
  frames: { F: { wall: 3 }, G: { wall: 4 }, B: { wall: 1 } },
  storeys: { 1: [[6.12, 'blind']], 3: [[5.4, 'flats', { deep: 1.3 }], [7.4, 'blind'], [14.5, 'flats', { deep: 1.3 }], [16.85, 'blind']], 4: [[0.6, 'blind'], [6, 'flats', { deep: 1.3 }], [11.63, 'flats', { deep: 1.3 }]] },
  plain: [['F', 0, 7.4, -0.8, 5.3, 0, WHITE], ['F', 7.4, 14.5, -0.8, 5.3, 0, 0x2a2b2a], ['F', 14.5, null, -0.8, 5.3, 0, 0xa9a7a1], ['G', 0, null, -0.8, 5.3, 0, WHITE], ['B', 0, null, -0.8, 5.3, 0, CEMENT]],
  panes: [['F', 1.4, 2.4, 3.8, 5, 0.09, BIG, OFFICE], ['F', 4, 5.2, 3.8, 5, 0.09, BIG, OFFICE], ['F', 5.6, 7.2, 4.05, 4.8, 0.05, BIG, OFFICE], ['F', 15.1, 16.4, 3.5, 4.8, 0.05, BIG, OFFICE],
    ['G', 2.7, 4, 3.8, 5.1, 0.09, BIG, OFFICE], ['G', 5.8, 7, 3.8, 5.1, 0.09, BIG, OFFICE], ['G', 7.5, 8.7, 3.8, 5.1, 0.09, BIG, OFFICE]],
  boxes: [['F', 5, 7.65, 3.25, 3.75, 0, 1, 0xe6e6e4], ['F', 0, 5.3, 3.02, 3.25, 0, 0.12, 0xe2e2de], ['G', 6.95, 11.6, 3.02, 3.25, 0, 0.12, 0xe2e2de], ['G', 2.8, 3.7, 3.25, 3.8, 0.1, 0.42, 0xd9d9d4], ['G', 7.6, 8.6, 3.26, 3.79, 0.1, 0.42, 0xd9d9d4],
    ...each(5, (k) => [['F', 5.6, 7.2, 5.3 + 3 * k, 6.2 + 3 * k, 0, 0.5, 0xcbbba8]]), ['F', 0, 14.5, 20.3, 20.9, 0, 1.2, 0xc3bba9], ['G', 0.6, 11.6, 20.31, 20.89, 0, 1.2, 0xc3bba9], ['F', 0, 14.5, 20.9, 21.12, 1, 1.22, RED], ['G', 0.6, 11.6, 20.91, 21.11, 1, 1.22, RED]],
  rounds: [...each(5, (k) => [['F', 0, 0, 1.3, 5 + 3 * k, 6.25 + 3 * k, TERRA, -90, 0], ['F', 14.5, 0, 1.3, 5 + 3 * k, 6.25 + 3 * k, TERRA, 0, 90]]), ['F', 0, 0, 1.2, 20.3, 20.9, 0xc3bba9, -90, 0], ['F', 0, 0, 1.22, 20.9, 21.12, RED, -90, 0]],
  street: [['clear', 'F', 1, 12.5, 3, 'pole'], ['mulberry', 'F', 16.2, 2, 0.9], ['orange', 'F', 19.5, 1.9, 1.1], ['mulberry', 'F', 23.5, 2, 1.1], ['orange', 'F', 27, 1.9, 1]],
  cloths: [['F', 7.5, 15.8, 3.25, 2.2, 0.5, 0x3a3c3f], ['G', 0.4, 6.9, 3.2, 0.9, 0.25, 0x9a8a7a]],
  boards: [['F', 0.02, 5.28, 3.26, 5.28, 0.05, 'stone'], ['G', 0.6, 6.1, 3.26, 5.28, 0.05, 'stone'], ['G', 6.1, 11.6, 3.26, 5.28, 0.05, 'stone'], ['F', 7.42, 14.45, 3.27, 5.25, 0.07, 'ivy', 0.35], ['F', 7.42, 14.45, 0, 3.1, 0.06, 'bar', 0.4], ['F', 5.65, 7.15, 0, 2.75, 0.06, 'wood', 0.08],
    ['F', 0.25, 2.55, 0.5, 2.95, 0.06, 'teal'], ['F', 2.75, 5.15, 0.5, 2.95, 0.06, 'teal'], ['G', 7.05, 10.7, 0.5, 2.95, 0.06, 'teal'], ['G', 0.9, 3.65, 0, 2.95, 0.06, 'golden', 0.08], ['G', 3.85, 6.75, 0.5, 2.9, 0.06, 'statues', 0.15]],
  pictures: { stone: [480, 180, stone], ivy: [500, 141, ivy], bar: [440, 194, bar], wood: [130, 240, wood], golden: [230, 247, golden], statues: [300, 248, statues], teal: [240, 168, teal] },
  glows: [['F', 11, 1.3, 3, 3, 2, 1.2]],
};

// The figure on the awning is made of strips: on one board with a dark ground the low sun wipes it out.
const PLASTER = 0xcdc8bd, RUST = 0x6a4428, CONCRETE = 0xb5b0a5;
const shutters = {
  name: 'gkalli-parthenonos shutters', at: AT, seed: 24705, levels: 4, gf: 5.2, fh: 3.05, back: 0, first: 1, paint: PLASTER, slab: [0.24, 0xbdb8ae], worn: 0.3, flats: { rail: 'bars', iron: 0x4a4642, cloth: false },
  ring: [[31.8, -5.9, 0], [27.2, 5.1, 1], [9.4, -2.7, 1], [3.2, -6.1, 1], [1.2, -22, 0], [7.2, -22.6, 0], [12.2, -22.8, 2], [12.4, -21.2, 2], [14.8, -12.2, 2], [19.7, -10.5, 2], [29.2, -7.1, 2]],
  frames: { L: { wall: 1 }, C: { wall: 2 }, R: { wall: 3 } },
  storeys: { 1: [[6.4, 'flats'], [12.8, 'flats'], [19.43, 'flats']], 2: [[4.6, 'blind'], [7.07, 'flats']], 3: [[6.4, 'flats'], [12.8, 'flats'], [16.02, 'blind']] },
  plain: [['L', 0, null, -0.8, 5.2, 0, CONCRETE, 0.4], ['C', 0, null, -0.8, 5.2, 0, CONCRETE, 0.4], ['R', 0, null, -0.8, 5.2, 0, CONCRETE, 0.4]],
  panes: [['L', 8.85, 11.4, 3.2, 4.8, 0.05, BIG, OFFICE, 2], ['L', 11.9, 14.5, 3.2, 4.8, 0.05, BIG, OFFICE, 2], ['L', 15.05, 17.6, 3.2, 4.8, 0.05, BIG, OFFICE, 2], ['L', 16.8, 17.7, 0, 2.3, 0.05, DOOR], ['R', 8.8, 10.4, 0, 2.7, 0.05, DOOR],
    ...each(3, (k) => [['C', 2.9, 4.1, 5.3 + 3.05 * k, 7.6 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1], ['R', 13.9, 15.2, 6.2 + 3.05 * k, 7.6 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1]])],
  boxes: [...[2.5, 5.4, 8.35, 11.45, 14.55].flatMap((u) => [['L', u, u + 0.42, -0.8, 4.95, 0, 0.22, 0xc3beb3], ['L', u - 0.02, u + 0.44, 0.1, 2.5, 0, 0.26, RUST]]),
    ['C', 4.75, 5.2, -0.8, 4.95, 0, 0.22, 0xc3beb3], ['C', 0.02, 0.85, 0.1, 2.6, 0, 0.12, RUST], ['R', 15.6, 16, 0.1, 2.5, 0, 0.12, RUST], ['R', 8, 8.5, -0.8, 4.95, 0, 0.2, 0xc3beb3], ['R', 10.8, 11.2, -0.8, 4.95, 0, 0.2, 0xc3beb3],
    ['C', -0.3, 7.3, 4.96, 5.17, 0, 1.15, 0xbdb8ae], ['R', 12.6, 16.4, 4.95, 5.16, 0, 1.15, 0xbdb8ae], ['R', 14.3, 15.2, 3.1, 3.8, 0, 0.4, 0xd5d4ce],
    ['L', 0, 19.43, 14.3, 14.55, 0, 1.1, 0xbdb8ae], ['C', -0.2, 7.2, 14.31, 14.54, 0, 0.7, 0xbdb8ae], ['R', 0, 16.02, 14.3, 14.55, 0, 1.1, 0xbdb8ae]],
  cloths: [['R', 0.1, 2.9, 3.9, 2, 1, 0x1f5fb4], ['R', 3, 6.9, 3.9, 2, 1, 0x3b3c3e], ['R', 6.6, 12.4, 11.1, 1.7, 0.8, 0x2159b0], ['L', 0.3, 3.8, 11.1, 1.6, 0.8, 0x2159b0], ['L', 6.6, 19, 14.2, 1.5, 0.4, 0x36383c]],
  boards: [['L', 0.05, 2.45, 0, 4.4, 0.06, 'vases', 0.35], ['L', 2.97, 5.35, 0, 4.8, 0.06, 'frosted', 0.1], ['L', 5.87, 8.3, 0, 4.8, 0.06, 'roller'], ['L', 8.85, 11.4, 0, 3.1, 0.06, 'roller'], ['L', 11.9, 14.5, 0, 3.1, 0.06, 'roller'],
    ['C', 0.95, 4.7, 0, 4.4, 0.06, 'hydra', 0.35], ['C', 5.25, 7.05, 0, 4.4, 0.06, 'vases', 0.35], ['C', 0.15, 0.72, 0.1, 2.6, 0.14, 'post'], ['L', 2.49, 2.93, 0.1, 2.5, 0.28, 'post'], ['L', 5.39, 5.83, 0.1, 2.5, 0.28, 'post'], ['C', 4.76, 5.19, 0.1, 2.5, 0.24, 'post'], ['R', 11.25, 13.9, 0, 4.2, 0.06, 'roller'], ['R', 14, 15.98, 0, 4.7, 0.05, 'tiles'], ['C', 0.02, 0.92, 2.75, 3.9, 0.14, 'hanging', 0.3], ['R', 0.1, 7.8, 0, 3.6, 0.06, 'bar', 0.1], ...[[4.95, 5.03, 3.58, 3.66], [4.97, 5.01, 3.3, 3.57], [4.7, 5.26, 3.48, 3.52], [4.83, 5.15, 3.28, 3.32], [4.83, 4.87, 3.08, 3.3], [5.11, 5.15, 3.12, 3.3]].map((q) => ['R', ...q, 0, 'limb', 0, 'cloth'])],
  pictures: { roller: [120, 168, roller], tiles: [140, 330, tiles], hydra: [280, 336, hydra], vases: [150, 340, vases], frosted: [150, 300, frosted], post: [44, 220, post], hanging: [100, 124, hanging], limb: [8, 8, (g, w, h) => ground(g, w, h, '#c3b795')], bar: [440, 194, bar] },
  glows: [['R', 4, 1.3, 2.8, 3, 2, 1], ['C', 3, 1.3, 3, 2.8, 2.2, 1.4]],
  street: [['mulberry', 'R', 0.4, 1.8, 0.8], ['mulberry', 'R', 7.4, 1.7, 0.45]],
};

const LIME = 0xf3f5f7, CREAM = 0xcfc0ad;
const parking = {
  name: 'gkalli-parthenonos parking', at: AT, seed: 10394, levels: 4, gf: 5.3, fh: 3.1, back: 0, first: 1, paint: CREAM, slab: [0.28, 0xd8cdbd], flats: { rail: 'wall', iron: 0xc6d0ce, cloth: false },
  ring: [[15, 10.7, 0], [18.4, 28.3, 0], [8.4, 29.1, 1], [6.2, 11.3, 1]],
  frames: { P: { wall: 2 }, Q: { wall: 3 } },
  storeys: { 2: [[0.4, 'blind'], [6.8, 'flats'], [15.6, 'flats'], [17.94, 'blind']], 3: [[8.82, 'blind']] },
  plain: [['P', 0, 14.2, -0.8, 5.3, 0, LIME], ['P', 14.2, null, -0.8, 5.3, 0, 0xb9ab98], ['Q', 0, 1.8, -0.8, 5.3, 0, 0x34332f], ['Q', 1.8, null, -0.8, 5.3, 0, LIME]],
  panes: [['P', 14.7, 17.2, 0.1, 3.9, 0.05, BIG, OFFICE, 3], ...each(3, (k) => [['Q', 7.2, 8.6, 5.4 + 3.1 * k, 7.7 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1]])],
  boxes: [['P', 14.15, 14.65, -0.8, 4.3, 0, 0.6, 0xc4b6a2], ['P', 17.3, 17.8, -0.8, 4.3, 0, 0.6, 0xc4b6a2], ['P', 14.15, 17.8, 4.1, 4.4, 0, 1.2, 0xc4b6a2], ['P', 15.9, 17.2, 0, 0.5, 0.15, 0.6, 0xd6d2c8],
    ['Q', 0, 1.75, 3.5, 4.1, 0, 1.2, 0x12874a], ['Q', 1.85, 1.97, 0, 5.3, 0, 0.12, 0xe4e6e8], ...each(3, (k) => [['Q', 7, 8.75, 5.12 + 3.1 * k, 5.35 + 3.1 * k, 0, 0.7, 0xd8cdbd], ['Q', 7.02, 8.73, 5.35 + 3.1 * k, 6.25 + 3.1 * k, 0.62, 0.67, 0xc6d0ce]]),
    ['P', 5.25, 6.35, 3.85, 5.15, 0, 0.18, 0xe4e6e2], ['P', 0, 17.94, 14.6, 14.88, 0, 1.2, 0xd8cdbd], ['Q', 0, 8.82, 14.61, 14.87, 0, 1, 0xd8cdbd], ['Q', 0, 8.8, 14.87, 15.6, 0.85, 0.9, 0xc6d0ce]],
  street: [['mulberry', 'P', 6, 1.9, 0.85], ['mulberry', 'P', 18, 1.9, 0.6], ['fan', 'Q', 0.7, 0.9, 0.24], ['fan', 'Q', 1.6, 0.9, 0.22]],
  boards: [['P', 5.3, 6.3, 3.9, 5.1, 0.2, 'helios', 0.3], ['Q', 2.1, 4.7, 3.7, 5, 0.05, 'holes'], ['Q', 5.8, 8.6, 3.7, 5, 0.05, 'holes'], ...[0.1, 3.6, 7.2, 10.8].map((u) => ['P', u, u + 3.1, 4, 5.1, 0.05, 'holes']), ...each(3, (k) => [['Q', 2.1, 3.6, 6.4 + 3.1 * k, 7.5 + 3.1 * k, 0.05, 'holes']]), ['P', 2, 5, 2.85, 3.85, 0.12, 'exit', 0.3], ['P', 2.3, 4.95, 0, 2.85, 0.05, 'lattice']],
  pictures: { holes: [240, 110, holes], exit: [300, 100, exit], lattice: [160, 168, lattice], helios: [90, 108, helios] },
};

const GREEN = 0x12874a;
const station = {
  name: 'gkalli-parthenonos station', at: AT, seed: 10395, levels: 4, gf: 5.3, fh: 3.1, back: 0, first: 1, paint: CREAM, slab: [0.28, 0xd8cdbd], flats: { rail: 'wall', iron: 0xc6d0ce, cloth: false },
  ring: [[15, 10.7, 1], [35.9, 20.5, 0], [30.6, 31.8, 2], [18.4, 28.3, 0]],
  frames: { S: { wall: 0 } },
  storeys: { 0: [[7.8, 'flats'], [16.2, 'flats'], [17.3, 'blind'], [23.08, 'flats']] },
  plain: [['S', 0, null, -0.8, 5.3, 0, 0x2b2d2c]],
  boxes: [['S', 0, 23.08, 3.5, 4.1, 0, 2, GREEN], ['S', 0, 23.08, 3.78, 3.86, 2, 2.03, 0x8fd03a], ['S', 0, 23.08, 4.1, 5.05, 0, 0.1, 0xb9ae9f], ...[4.5, 8.6, 12.6, 16, 19.2].flatMap((u) => [['S', u, u + 0.45, -0.8, 2.5, 1.1, 1.55, 0xdcdcd6], ['S', u, u + 0.45, 2.5, 3.5, 1.1, 1.55, GREEN]]), ['S', 0, 23.08, 14.6, 14.88, 0, 1.2, 0xd8cdbd]],
  cloths: [['S', 18, 22.9, 11.2, 1.5, 0.9, 0xd6cfc2], ['S', 8.3, 15.8, 14.3, 1.5, 0.9, 0xd6cfc2]],
  boards: [['S', 0.1, 23, 0, 3.5, 0.06, 'pumps', 0.3], ['S', 12, 13, 3.4, 4.2, 2.06, 'helios', 0.4]],
  pictures: { pumps: [560, 86, pumps], helios: [80, 64, helios] },
  glows: [['S', 16, 1.5, 3.5, 2, 2.6, 2]],
};

const CHALK = 0xf7f5f0, PALE = 0xcdbfa6;
const white = {
  name: 'gkalli-parthenonos white', at: AT, seed: 27501, style: 0, levels: 5, gf: 5.2, fh: 3.05, back: 1, first: 1, paint: CHALK, slab: [0.26, 0xe6e4de], worn: 0.05, flats: { rail: 'bars', iron: 0xb9b8b4, cloth: 0xd2cdbf, stripes: false },
  ring: [[-18.1, -29.7, 2], [-18.3, -33.8, 0], [-11, -33.8, 1], [-9.2, -15.3, 1], [-11.4, -13.7, 1], [-30.2, -22.3, 0], [-27.8, -32, 2]],
  frames: { M: { wall: 2 }, O: { wall: 3 }, N: { wall: 4 } },
  storeys: { 2: [[6.8, 'flats'], [13.6, 'flats'], [18.59, 'blind']], 3: [[2.72, 'flats']], 4: [[3.3, 'blind'], [9, 'flats'], [14.8, 'flats'], [20.67, 'flats']] },
  plain: [['M', 0, 16.4, -0.8, 5.2, 0, CHALK, 0.05], ['M', 16.4, null, -0.8, 5.2, 0, PALE], ['O', 0, null, -0.8, 5.2, 0, CHALK, 0.05], ['N', 0, null, -0.8, 5.2, 0, CHALK, 0.15]],
  panes: [['M', 1.1, 1.75, 3.7, 4.6, 0.05, BIG, OFFICE], ['M', 3.2, 3.85, 3.7, 4.6, 0.05, BIG, OFFICE], ['M', 5.8, 8.3, 0.7, 3, 0.05, DOOR], ['M', 16.9, 18.2, 3.6, 4.7, 0.05, BIG, OFFICE], ['O', 0.7, 2, 3.5, 4.8, 0.05, BIG, OFFICE],
    ...[1.5, 4.8, 8, 11.6, 15].map((u) => ['N', u, u + 1.3, 3.5, 4.8, 0.05, BIG, OFFICE]), ...each(3, (k) => [['M', 14.3, 15.6, 6.2 + 3.05 * k, 7.5 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1], ['N', 1.4, 2.8, 6.2 + 3.05 * k, 7.5 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1]])],
  boxes: [['M', 0, 18.59, 14.3, 15.45, 0.02, 0.12, CHALK], ['O', 0, 2.72, 14.31, 15.44, 0.02, 0.12, CHALK], ['N', 0, 20.67, 14.3, 15.45, 0.02, 0.12, CHALK], ...[2.4, 5.25, 8.45, 11.85, 14.95].map((u) => ['M', u, u + 0.45, -0.8, 5, 0, 0.15, 0xc9c6bd]), ...[3.7, 7.1, 10.3, 14.2, 17.6].map((u) => ['N', u, u + 0.3, -0.8, 5, 0, 0.12, 0xcbc8c0]), ['M', 5.75, 8.4, -0.5, 0.7, 0, 0.35, 0xb9b5aa], ['M', 5.75, 8.4, -0.5, 0.35, 0.35, 0.7, 0xb9b5aa],
    ['N', 4.9, 5.8, 2.8, 3.4, 0, 0.35, 0xdededa], ['N', 7.2, 7.9, 4.2, 4.8, 0, 0.35, 0xdededa], ['M', 12.3, 12.36, 3.6, 4.4, 0.15, 1.05, 0x7b1f2a], ['M', 16.45, 18.55, 3, 3.3, 0, 0.45, 0x8a8577]],
  boards: [['M', 0.05, 2.35, 1.4, 2.45, 0.06, 'sea'], ['M', 8.95, 11.8, 0.3, 3.9, 0.06, 'goods', 0.1], ['M', 12.35, 14.9, 0.3, 3.9, 0.06, 'goods', 0.1], ['M', 15.45, 16.3, 3.8, 4.65, 0.2, 'gallery'], ['M', 16.6, 18.5, 0, 3, 0.05, 'roller'], ['N', 0.6, 3.68, 0, 3.3, 0.05, 'tags'], ['N', 4.02, 7.08, 0, 2.75, 0.05, 'tags'], ['N', 10.65, 13.6, 0, 2.6, 0.05, 'bars'], ['N', 17.95, 20.5, 0.2, 3, 0.05, 'glass']],
  pictures: { sea: [220, 100, sea], goods: [180, 225, shopGrid], gallery: [100, 100, gallery], tags: [240, 240, tags], bars: [220, 200, bars], roller: [100, 150, roller], glass: [160, 146, teal] },
  rails: [['M', 0, 17.5, 14.5, 2, -0.35, 'plant', 0x8fa57c], ['M', 1, 16, 14.5, 2.5, -0.7, 'plant', 0x6f8a60], ['O', 0, 2.72, 14.5, 2, -0.35, 'plant', 0x7d936c], ['N', 0, 20.6, 14.5, 1.8, -0.35, 'plant', 0x8fa57c], ['N', 3, 19, 14.5, 2.3, -0.7, 'plant', 0x6f8a60]],
  street: [['clear', 'O', 1.4, 13, 5, 'pole'], ['mulberry', 'N', 12.8, 2, 1], ['mulberry', 'N', 17.4, 2, 0.95], ['mulberry', 'M', 10.9, 1.7, 0.5]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '14_29': { 24705: shutters, 27501: white }, '14_30': { 7704: fratti, 10394: parking, 10395: station } };
