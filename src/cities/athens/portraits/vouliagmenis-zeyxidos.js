// Βουλιαγμένης with Ζεύξιδος. Measured on Mapillary 324388483118993, 350111160470757, 541972014021144, 1130560884400323 and 1147667796057624 (February 2022), 121488947293814, 1607545269640101, 126209953273630, 8864082526950648 and 1080176836222733 (July 2022).
// The offices, the flats of the motorcycle shop and no. 45 stand on pillars over the pavement: their shops are on frames of their own further in.
import { BIG, DOOR, OFFICE, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [-124, 1263];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const scrawl = (g, x, y, w, h, col, seed, wide = 4) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = wide), (g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y + h * r()); for (let k = 1; k < 13; k++) g.quadraticCurveTo(x + (w * (k - r())) / 12, y + h * r(), x + (w * k) / 12, y + h * r()); g.stroke(); };
const slats = (g, x, y, w, h, col, dark) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let k = y + 3; k < y + h; k += 7) g.fillRect(x, k, w, 2); };
const papers = (g, x, y, w, h, n, seed) => { const r = dice(seed); for (let k = 0; k < n; k++) { const a = 24 + 22 * r(), b = 30 + 24 * r(), p = x + (w - a) * r(), q = y + (h - b) * r(); (g.fillStyle = ['#e9e7e0', '#d9d6cc', '#c8d3d6', '#8fb4c4', '#e8e4da', '#3a3a40', '#c9566a'][k % 7]), g.fillRect(p, q, a, b), (g.fillStyle = k % 3 ? 'rgba(40,40,50,.55)' : '#e3b62f'), g.fillRect(p + 4, q + 5, a - 8, 5), g.fillRect(p + 4, q + b * 0.5, a * 0.5, b * 0.3); } };
/** The runners of the sports shop, as shadows on orange. */
const athlete = (g, x, y, s, col, lean) => { (g.strokeStyle = g.fillStyle = col), (g.lineCap = 'round'), (g.lineWidth = s * 0.13), g.beginPath(), g.arc(x + lean * s * 0.2, y - s * 0.95, s * 0.09, 0, 7), g.fill(), g.beginPath(), g.moveTo(x + lean * s * 0.15, y - s * 0.75), g.lineTo(x, y - s * 0.42), g.lineTo(x + s * 0.24, y - s * 0.22), g.lineTo(x + s * 0.18, y), g.moveTo(x, y - s * 0.42), g.lineTo(x - s * 0.16, y - s * 0.2), g.lineTo(x - s * 0.34, y - s * 0.08), g.stroke(), (g.lineWidth = s * 0.07), g.beginPath(), g.moveTo(x - s * 0.22, y - s * 0.5), g.lineTo(x + lean * s * 0.13, y - s * 0.72), g.lineTo(x + s * 0.32, y - s * 0.62), g.stroke(); };

function bar(g, w, h) {
  ground(g, w, h, '#14151a'); const f = g.createLinearGradient(0, h * 0.35, 0, h); f.addColorStop(0, '#474b55'), f.addColorStop(1, '#343842');
  for (let k = 0; k < 4; k++) (g.fillStyle = '#0c0d10'), g.fillRect((w * k) / 4 + 6, 8, w / 4 - 10, h * 0.32), (g.fillStyle = f), g.fillRect((w * k) / 4 + 6, h * 0.38, w / 4 - 10, h * 0.5), (g.fillStyle = 'rgba(30,32,44,.55)'), g.fillRect((w * (k + 0.42)) / 4, h * 0.56, w * 0.04, h * 0.13);
  for (const x of [0.22, 0.7]) (g.fillStyle = '#ffb45c'), g.beginPath(), g.arc(w * x, h * 0.2, 4, 0, 7), g.fill();
  (g.strokeStyle = 'rgba(12,12,16,.55)'), (g.lineWidth = 1.2), g.beginPath(); for (let x = -h; x < w; x += 13) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke();
}
const sash = (down) => (g, w, h) => { ground(g, w, h, '#dedbd2'); if (down) slats(g, 7, 7, w - 14, h - 12, '#5b4444', '#483536'); else { slats(g, 7, 5, w - 14, h * 0.17, '#5b4444', '#483536'); for (const x of [0.07, 0.54]) (g.fillStyle = '#2c343a'), g.fillRect(w * x, h * 0.22, w * 0.39, h * 0.72), (g.fillStyle = 'rgba(190,205,210,.2)'), g.fillRect(w * (x + 0.05), h * 0.22, w * 0.1, h * 0.72); } };
function dance(g, w, h) {
  ground(g, w, h, '#dcdedb'), (g.strokeStyle = '#22252a'), (g.lineWidth = 5), g.beginPath(), g.arc(h * 0.55, h * 0.5, h * 0.33, 0.4, 5.9), g.stroke(), (g.lineWidth = 3), g.beginPath(), g.moveTo(h * 0.4, h * 0.85), g.quadraticCurveTo(h * 0.75, h * 0.5, h * 0.5, h * 0.12), g.stroke();
  says(g, 'DANCE SPORT ACADEMY', w * 0.54, h * 0.54, w * 0.86, 'slab', h * 0.72, '#22252a');
}
function runners(g, w, h) {
  ground(g, w, h, '#c9824a'), (g.strokeStyle = '#8c5a37'), (g.lineWidth = 6), g.strokeRect(3, 3, w - 6, h - 6), says(g, 'ΑΘΛΟΤΥΠΟ', w * 0.5, h * 0.15, w * 0.84, 'comic', h * 0.18, '#ecdccb');
  athlete(g, w * 0.22, h * 0.9, h * 0.55, '#2b2422', 0), athlete(g, w * 0.5, h * 0.92, h * 0.66, '#96302f', 1), athlete(g, w * 0.79, h * 0.92, h * 0.6, '#2b2422', 1);
}
function peeling(g, w, h) {
  ground(g, w, h, '#ddd9cf'); const r = dice(23);
  for (let k = 0; k < 60; k++) (g.fillStyle = ['#cfa777', '#b98a5c', '#e9e5db', '#c98d5a', '#efece4'][k % 5]), g.beginPath(), g.ellipse(w * r(), h * (0.1 + 0.8 * r()), 8 + 22 * r(), 5 + 16 * r(), 3 * r(), 0, 7), g.fill();
}
function sports(g, w, h) {
  ground(g, w, h, '#17181b'); const r = dice(31);
  for (let k = 0; k < 6; k++) (g.fillStyle = k % 2 ? '#2b2a2b' : '#b9652c'), g.fillRect((w * (k % 3)) / 3 + 3, Math.floor(k / 3) * h * 0.13 + 3, w / 3 - 6, h * 0.12);
  for (let k = 0; k < 60; k++) (g.fillStyle = ['#5b4a3c', '#8b8d8c', '#a33a35', '#d0c9b8', '#3c5a74'][k % 5]), g.fillRect(w * (0.06 + 0.8 * r()), h * (0.42 + 0.09 * Math.floor(6 * r())), 9, 12);
  (g.fillStyle = '#c9ccca'), g.fillRect(0, h * 0.27, w, h * 0.03), says(g, '49', w * 0.5, h * 0.34, w * 0.3, 'plain', h * 0.05, '#eceae4'), (g.fillStyle = '#54585a'), g.fillRect(w * 0.33, h * 0.38, 4, h * 0.62), g.fillRect(w * 0.66, h * 0.38, 4, h * 0.62);
  (g.fillStyle = '#e8b51f'), g.fillRect(w * 0.82, h * 0.52, w * 0.13, h * 0.3), g.beginPath(), g.arc(w * 0.885, h * 0.48, w * 0.05, 0, 7), g.fill(), g.fillRect(w * 0.84, h * 0.82, 5, h * 0.16), g.fillRect(w * 0.91, h * 0.82, 5, h * 0.16);
}
function bikes(g, w, h) {
  ground(g, w, h, '#1d1f22'), (g.fillStyle = '#7d2b3a'), g.fillRect(0, 0, w * 0.06, h), g.fillRect(w * 0.93, 0, w * 0.07, h);
  (g.fillStyle = '#e6e2d8'), g.fillRect(w * 0.08, h * 0.12, w * 0.3, h * 0.36), (g.fillStyle = '#58655a'), g.fillRect(w * 0.4, h * 0.12, w * 0.52, h * 0.36), athlete(g, w * 0.2, h * 0.38, h * 0.24, '#c97a35', 1), athlete(g, w * 0.55, h * 0.38, h * 0.24, '#d8d0c0', 1), athlete(g, w * 0.78, h * 0.38, h * 0.24, '#b23a34', 0);
  (g.fillStyle = '#e9e6df'), g.fillRect(w * 0.08, h * 0.4, w * 0.84, h * 0.08), says(g, 'ATHLOTYPO', w * 0.32, h * 0.443, w * 0.44, 'plain', h * 0.075, '#a3283a', 800);
  for (const [x, c] of [[0.2, '#e6c22c'], [0.38, '#e6c22c'], [0.55, '#38a39a'], [0.7, '#d94f86']]) (g.strokeStyle = c), (g.lineWidth = 5), g.beginPath(), g.arc(w * x, h * 0.85, h * 0.085, 0, 7), g.stroke();
  (g.strokeStyle = '#ea5a2c'), (g.lineWidth = 7), g.beginPath(), g.moveTo(w * 0.2, h * 0.85), g.lineTo(w * 0.3, h * 0.66), g.lineTo(w * 0.42, h * 0.78), g.lineTo(w * 0.6, h * 0.72), g.lineTo(w * 0.7, h * 0.85), g.stroke();
}
function stuck(g, w, h) { ground(g, w, h, '#3b3f40'), papers(g, 4, h * 0.2, w - 8, h * 0.76, 74, 7); for (const [x, y] of [[0.2, 0.55], [0.45, 0.62], [0.62, 0.6], [0.83, 0.52]]) (g.fillStyle = '#e8bd2e'), g.beginPath(), g.arc(w * x, h * y, 10, 0, 7), g.fill(); (g.fillStyle = '#8d9290'); for (const x of [0, 0.33, 0.985]) g.fillRect(w * x, 0, 6, h); }
function bills(g, w, h) { ground(g, w, h, '#33403f'), (g.fillStyle = 'rgba(190,205,205,.16)'), g.fillRect(w * 0.45, 0, w * 0.5, h * 0.2), (g.fillStyle = '#4f9fc0'), g.fillRect(w * 0.06, h * 0.3, w * 0.36, h * 0.17), papers(g, w * 0.05, h * 0.45, w * 0.85, h * 0.34, 20, 11), (g.strokeStyle = '#8d9290'), (g.lineWidth = 7), g.strokeRect(3, 3, w - 6, h - 6); }
const pink = (badge) => (g, w, h) => {
  ground(g, w, h, '#b8375a'); const x = badge ? w * 0.64 : w * 0.55;
  if (badge) (g.fillStyle = '#d9d5cf'), g.beginPath(), g.ellipse(w * 0.17, h * 0.5, h * 0.52, h * 0.44, 0, 0, 7), g.fill(), (g.strokeStyle = '#8f8a86'), (g.lineWidth = 5), g.setLineDash([7, 5]), g.beginPath(), g.ellipse(w * 0.17, h * 0.5, h * 0.43, h * 0.35, 0, 0, 7), g.stroke(), g.setLineDash([]), says(g, '5', w * 0.17, h * 0.55, h, 'plain', h * 0.5, '#55504f', 800);
  g.save(), g.translate(x, h * 0.5), g.transform(1, 0, -0.2, 1, 0, 0), says(g, 'ACCESSORIES', 3, 3, w * 0.62, 'plain', h * 0.32, '#4e1c2b', 800), says(g, 'ACCESSORIES', 0, 0, w * 0.62, 'plain', h * 0.32, '#cfc9c4', 800), g.restore();
};
function gate(g, w, h) { ground(g, w, h, '#33231d'), (g.fillStyle = '#7a4a38'), g.fillRect(0, 0, w, h * 0.07); for (let x = 5; x < w; x += 11) (g.fillStyle = '#8d7462'), g.fillRect(x, h * 0.08, 3, h); (g.fillStyle = '#c9b9a2'); for (const x of [0, 0.31, 0.63, 0.975]) g.fillRect(w * x, h * 0.07, 6, h); }
function closed(g, w, h) { // the low row beside the offices, shut and painted over
  ground(g, w, h, '#4a4b4c'); for (const x of [0, 0.3, 0.62, 0.93]) for (let k = 0; k < 7; k++) (g.fillStyle = k % 2 ? '#74777a' : '#696c70'), g.fillRect(w * x, (h * k) / 7 + 1, w * 0.07, h / 7 - 2);
  for (const x of [0.075, 0.375, 0.695]) slats(g, w * x, h * 0.12, w * 0.22, h * 0.86, '#3b403f', '#2d3131');
  scrawl(g, w * 0.09, h * 0.45, w * 0.19, h * 0.4, '#c9d3cd', 5, 5), scrawl(g, w * 0.4, h * 0.4, w * 0.15, h * 0.3, '#8b918e', 9), (g.fillStyle = '#b0452f'), g.fillRect(w * 0.695, h * 0.12, w * 0.22, h * 0.05);
  (g.fillStyle = '#dcdcd8'), (g.strokeStyle = '#17181a'), (g.lineWidth = 6); for (const x of [0.75, 0.86]) g.beginPath(), g.ellipse(w * x, h * 0.58, w * 0.048, h * 0.33, 0, 0, 7), g.fill(), g.stroke();
}
function motors(g, w, h) {
  const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#c5c8c6'), f.addColorStop(0.5, '#b5aca0'), f.addColorStop(1, '#8a7a6c'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  says(g, 'MOTOR SPORTS', w * 0.4, h * 0.07, w * 0.5, 'plain', h * 0.05, '#34363c'), says(g, 'YAMAHA', w * 0.34, h * 0.17, w * 0.6, 'plain', h * 0.13, '#5b6a80', 800), says(g, 'TOKYO', w * 0.83, h * 0.09, w * 0.28, 'plain', h * 0.06, '#8d2f33', 800), says(g, 'JAPAN', w * 0.83, h * 0.17, w * 0.28, 'plain', h * 0.06, '#8d2f33', 800), says(g, 'ΜΟΤΟΣΥΚΛΕΤΩΝ', w * 0.56, h * 0.28, w * 0.7, 'plain', h * 0.06, '#8d2f33', 800);
  (g.fillStyle = '#9b9a96'), g.fillRect(0, h * 0.38, w, h * 0.09), says(g, 'YAMAHA - SUZUKI - KAWASAKI', w * 0.5, h * 0.427, w * 0.94, 'plain', h * 0.06, '#3a4566'), (g.fillStyle = '#3f4a49'), g.fillRect(0, h * 0.48, w, h), papers(g, 0, h * 0.5, w, h * 0.45, 16, 19);
  scrawl(g, w * 0.62, h * 0.6, w * 0.3, h * 0.25, '#2a2a30', 3), scrawl(g, w * 0.3, h * 0.55, w * 0.14, h * 0.35, '#a3283a', 13), (g.fillStyle = '#77807e'); for (const x of [0, 0.33, 0.62, 0.98]) g.fillRect(w * x, h * 0.48, 5, h);
}
function glazed(g, w, h) { ground(g, w, h, '#4b4a46'), (g.fillStyle = '#d6d3ca'), g.fillRect(0, 0, w, h * 0.1), (g.fillStyle = '#b9b7ae'); for (let k = 0; k <= 3; k++) g.fillRect((w * k) / 3 - 3, 0, 6, h); g.fillRect(0, h * 0.42, w, 7), g.fillRect(0, h * 0.97, w, 8), (g.fillStyle = 'rgba(200,200,190,.3)'), g.fillRect(6, h * 0.46, w - 12, h * 0.5), scrawl(g, w * 0.36, h * 0.52, w * 0.5, h * 0.12, '#2a2b30', 21), scrawl(g, w * 0.4, h * 0.78, w * 0.5, h * 0.12, '#b02c38', 25), scrawl(g, w * 0.08, h * 0.52, w * 0.2, h * 0.3, '#c0a04a', 29, 3); }
const shutter = (g, w, h) => slats(g, 0, 0, w, h, '#7d8184', '#666a6d');
function hair(g, w, h) { ground(g, w, h, '#23252b'), (g.fillStyle = '#343742'), g.fillRect(0, 0, w, h * 0.34), (g.fillStyle = '#c8c3b4'), g.fillRect(0, h * 0.34, w, h * 0.025), (g.fillStyle = '#e2e4e2'), g.fillRect(w * 0.08, h * 0.84, w * 0.42, h * 0.12); for (let k = 0; k < 24; k++) (g.fillStyle = ['#3a2a24', '#6d4a34', '#8f3b35', '#1f1b1c'][k % 4]), g.fillRect(w * (0.1 + 0.032 * (k % 12)), h * (0.86 + 0.045 * Math.floor(k / 12)), 7, 5); (g.fillStyle = '#7fa9b0'), g.fillRect(w * 0.86, h * 0.6, w * 0.08, h * 0.15), (g.fillStyle = '#50545c'), g.fillRect(w * 0.64, h * 0.34, 5, h); }

const CREAM = 0xd6c8a4, NAVY = 0x2b3550, IRON = 0x2d2b2a;
const cream = {
  name: 'vouliagmenis-zeyxidos cream', at: AT, seed: 1269, levels: 2, gf: 3.5, fh: 3.1, back: 0, first: 1, sun: true, paint: CREAM, slab: [0.18, 0xc9bfa6],
  ring: [[-31.5, -7.4, 2], [-32.2, -9.9, 2], [-11.2, -15.1, 1], [-7.9, -2.9, 1], [-28.1, 2.2, 0]],
  frames: { E: { wall: 2 }, Z: { wall: 3 } },
  storeys: { 2: [[12.64, 'blind']], 3: [[5, 'flats', { rail: 'bars', iron: IRON, cloth: false }], [20.8, 'blind']] },
  plain: [['E', 0, null, -0.8, 3.5, 0, NAVY], ['Z', 0, 4.9, -0.8, 3.5, 0, 0x8d8b86], ['Z', 4.9, 10.3, -0.8, 3.5, 0, 0xd3cbb8], ['Z', 10.3, null, -0.8, 3.5, 0, NAVY]],
  // The top storey leaves a terrace on the corner, so it is set on the roof of the second one.
  boxes: [
    ['E', 4, 12.62, 6.6, 9.75, -8, 0.02, CREAM], ['Z', 0.02, 14, 6.6, 9.73, -8, 0.02, CREAM], ['E', 3.9, 12.62, 9.75, 9.93, -8, 0.3, 0xc9bfa6], ['Z', 0.02, 14.1, 9.73, 9.9, -8, 0.3, 0xc9bfa6],
    ['E', 4.25, 9.15, 3.52, 3.7, 0, 1.1, 0xc9bfa6], ['E', 4.25, 9.15, 6.62, 6.8, 0, 1.1, 0xc9bfa6], ['Z', 8.5, 15.5, 3.52, 3.7, 0, 1.2, 0xc9bfa6], ['Z', 0.1, 5, 6.62, 6.8, 0, 1.2, 0xc9bfa6], ['Z', 8.5, 13.9, 6.62, 6.8, 0, 1.2, 0xc9bfa6],
    ['Z', 4.75, 5, -0.8, 3.4, 0, 0.15, 0xd9d6cc], ['Z', 10.1, 10.35, -0.8, 3.4, 0, 0.15, 0xd9d6cc], ['E', 12, 12.6, 2.3, 3.2, 0.02, 0.45, 0x35383e],
    ...[[4.4, 0.5, 1.1], [4.95, 0.45, 0.7], [7.95, 0.4, 0.75], [8.4, 0.6, 1.2]].map(([u, a, h]) => ['E', u, u + a, 3.72, 3.72 + h, 0.5, 0.95, 0x46582f]),
  ],
  panes: [
    ['Z', 7.6, 9.4, 0, 2.5, 0.05, DOOR], ['Z', 0.5, 4.5, 0.1, 2.7, 0.05, BIG, SMALL],
  ],
  rails: [['E', 4.3, 9.1, 3.7, 0.95, 1.05, 'bars', IRON], ['E', 4.3, 9.1, 6.8, 0.95, 1.05, 'bars', IRON], ['Z', 8.55, 15.45, 3.7, 0.95, 1.15, 'bars', IRON], ['Z', 0.15, 4.95, 6.8, 0.95, 1.15, 'bars', IRON], ['Z', 8.55, 13.85, 6.8, 0.95, 1.15, 'bars', IRON], ['E', 0, 3.9, 6.9, 0.9, -0.08, 'bars', 0xb8b4aa], ['Z', 14.1, 20.8, 6.9, 0.9, -0.08, 'bars', 0xb8b4aa]],
  cloths: [['E', 4.3, 9.1, 9.6, 1.5, 1, 0xd2ccc4], ['Z', 14.8, 20.3, 3.3, 1.3, 0.75, 0x23283a]],
  boards: [['E', 1.7, 3.55, 4.4, 5.8, 0.05, 'shut'], ['E', 6.1, 7.75, 3.7, 5.95, 0.05, 'leaves'], ['E', 10.1, 12, 4.4, 5.8, 0.05, 'pair'], ['E', 5.8, 7.9, 6.82, 9, 0.07, 'leaves'], ['E', 10.1, 12, 7.5, 8.9, 0.07, 'pair'],
    ['Z', 9.6, 11.4, 3.7, 5.95, 0.05, 'leaves'], ['Z', 12.6, 14.4, 3.7, 5.95, 0.05, 'leaves'], ['Z', 17.3, 19.3, 4.4, 5.8, 0.05, 'pair'], ['Z', 1.4, 3.6, 6.82, 9, 0.07, 'leaves'], ['Z', 10, 12.4, 6.82, 9, 0.07, 'leaves'],
    ['E', 0.45, 4.3, 0, 2.6, 0.06, 'bar', 0.05], ['E', 4.7, 8.75, 0, 2.6, 0.06, 'bar', 0.05], ['E', 9.05, 12.5, 0, 2.6, 0.06, 'bar', 0.05], ['Z', 11.1, 15.4, 0, 2.6, 0.06, 'bar', 0.05], ['Z', 16.2, 20.4, 0, 2.6, 0.06, 'bar', 0.05]],
  pictures: { bar: [385, 260, bar], shut: [130, 98, sash(true)], pair: [130, 98, sash(false)], leaves: [130, 165, sash(false)] },
  glows: [['E', 6.5, 1.2, 3, 3, 2, 0.7], ['Z', 17, 1.2, 3, 2.6, 2, 0.7]],
  street: [9, 11, 13, 15, 17, 19].map((u) => ['bollard', 'Z', u, 2.3]),
};

const CONCRETE = 0xcdcfcb;
const office = {
  name: 'vouliagmenis-zeyxidos offices', at: AT, seed: 17257, levels: 5, gf: 5.7, fh: 3.5, back: 0, first: 9, sun: false, paint: CONCRETE, slab: [0.1, CONCRETE],
  ring: [[8.6, 2.5, 1], [4.6, -10.2, 1], [16.8, -16, 2], [18.8, -10.4, 2], [20.3, -10.8, 2], [21.5, -7.3, 2], [23.3, -7.9, 2], [25.1, -4.9, 0]],
  frames: { W: { wall: 0 }, N: { wall: 1 }, A: { wall: 0, from: [0, -3.2], to: [13.31, -3.2] }, L: { wall: 1, from: [9.6, 9], to: [9.6, 0] } },
  storeys: { 0: [[13.31, 'blind']], 1: [[13.5, 'blind', { tint: 0xa7abaf }]] },
  plain: [['A', 0, null, -0.8, 5.7, 0, 0x55534f], ['N', 0, 10.25, -0.8, 5.7, 0, 0x9da1a5]],
  panes: [...[0, 1, 2, 3].flatMap((k) => [[0.45, 4.25], [4.95, 8.75], [9.45, 12.95]].map(([a, z]) => ['W', a, z, 6.55 + 3.5 * k, 8.45 + 3.5 * k, 0.04, BIG, OFFICE, 3])), ['A', 11, 13.1, 3.9, 5.2, 0.05, BIG, OFFICE, 2]],
  boxes: [
    ...[0, 4.65, 9.05, 12.86].map((u) => ['W', u, u + 0.45, -0.8, 5.7, -0.6, 0, 0xb9bbb7]), ...[0, 4.4, 8.9, 13.06].map((u) => ['W', u, u + 0.25, 5.7, 19.7, 0, 0.14, 0xdfe0dc]),
    ['W', 5.1, 9.05, 3.1, 5.68, -0.3, -0.04, 0xd8d5cb], ['N', 10.25, 13.4, 3.4, 5.6, -0.12, -0.02, 0xb9713c], ['W', 0, 13.31, 19.7, 20.5, -0.1, 0.18, 0x9fa3a4],
    ['A', 11, 13.3, 2.45, 3, 0, 0.35, 0xdad6cb], ['A', 10.4, 13.3, -0.8, 5.68, 0, 0.03, 0xc3b69a],
    // The low shut shops between here and no. 45 are no house of the map.
    ['N', 0.1, 9.58, -0.8, 3.5, 0.02, 9, 0x6c6d6e], ['N', 0, 10.6, 3.5, 3.66, 0.02, 9, 0x4a3a36],
  ],
  floors: [['W', [[0, 0], [13.31, 0], [13.31, -3.25], [0, -3.25]], 5.68, false, 0x9c9b95]],
  boards: [
    ['W', 0.3, 13, 8.72, 9.82, 0.18, 'dance'], ['N', 10.3, 13.35, 3.45, 5.55, 0.02, 'runners'], ['W', 5.15, 9, 3.15, 5.6, 0, 'peeling'],
    ['A', 2.6, 5, 0, 4.6, 0.06, 'sports', 0.35], ['A', 5.7, 9.4, 0, 3.6, 0.06, 'bikes', 0.3], ['A', 0.3, 2.4, 0, 2.6, 0.06, 'shutter'], ['A', 11.5, 12.9, 0, 2.4, 0.08, 'red'], ['L', 0.02, 8.98, 0, 3.4, 0.04, 'closed'], ['N', 6, 9.8, 4.1, 5.3, 0.04, 'tag'],
  ],
  pictures: {
    dance: [700, 62, dance], runners: [320, 220, runners], peeling: [300, 190, peeling], sports: [210, 400, sports], bikes: [350, 340, bikes], shutter: [150, 180, shutter], closed: [620, 235, closed],
    red: [120, 200, (g, w, h) => { ground(g, w, h, '#a94a26'), (g.fillStyle = '#5a2514'), g.fillRect(w * 0.5, 0, 3, h), (g.fillStyle = '#d8d2c4'), g.fillRect(0, 0, 9, h), g.fillRect(w - 9, 0, 9, h), g.fillRect(w * 0.56, h * 0.5, 14, 5); }],
    tag: [230, 74, (g, w, h) => { ground(g, w, h, '#a7abaf'), scrawl(g, 12, 12, w - 24, h - 24, '#2c2d33', 41, 15), scrawl(g, 12, 12, w - 24, h - 24, '#dfe0dd', 41, 8); }],
  },
  glows: [['A', 4, 1.2, 3, 2.6, 2.4, 1.1], ['A', 7.6, 1.2, 3, 2.8, 2.2, 1]],
  street: [...[0.8, 4, 6.2, 8.3, 10.4, 12.6].map((u) => ['bollard', 'W', u, 2.4]), ['lamp', 'W', 5, 1.6], ['cabinet', 'W', 11.6, 1.7]],
};

const SAND = 0xcbbdac, PINK = 0xb8375a, GREY = 0x9a9d9e, WHITE = 0xd9d4c8;
const flats = {
  name: 'vouliagmenis-zeyxidos accessories', at: AT, seed: 17258, levels: 4, gf: 4.4, fh: 3.1, back: 0, first: 1, sun: true, paint: SAND, slab: [0.24, WHITE],
  ring: [[34.3, 2.8, 1], [16.3, 12.8, 1], [15.2, 10.4, 1], [11.6, 12.2, 1], [8.6, 2.5, 0], [25.1, -4.9, 2], [26.2, -2.5, 2], [30.8, -4.9, 2]],
  flats: { rail: 'bars', iron: WHITE, cloth: false },
  frames: { Z: { wall: 0 }, K: { wall: 1 }, S: { wall: 2 }, V: { wall: 3 }, I: { wall: 3, from: [0, -3.2], to: [5.6, -3.2] }, J: { wall: 3, from: [5.6, -1.2], to: [10.15, -1.2] }, side: { wall: 3, from: [5.6, -3.2], to: [5.6, -1.2] } },
  storeys: { 0: [[8.2, 'flats'], [11.3, 'blind'], [16.8, 'flats'], [20.59, 'blind']], 1: [[2.64, 'blind']], 2: [[4.02, 'flats']], 3: [[0.5, 'blind'], [10.15, 'flats']] },
  plain: [['Z', 0, 13.4, -0.8, 4.4, 0, GREY], ['Z', 13.4, null, -0.8, 4.4, 0, 0xcfcac0], ['K', 0, null, -0.8, 4.4, 0, GREY], ['S', 1.15, null, -0.8, 4.4, 0, GREY], ['I', 0, null, -0.8, 4.4, 0, 0xb9a789], ['J', 0, null, -0.8, 4.4, 0, GREY], ['side', 0, null, -0.8, 4.4, 0, 0xcdc9c0]],
  panes: [0, 1, 2].flatMap((k) => [['Z', 8.7, 11.2, 4.42 + 3.1 * k, 7.48 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1], ['Z', 17, 19.5, 4.42 + 3.1 * k, 7.48 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1]]),
  boxes: [
    ['V', 5.5, 10.15, 3.2, 4.36, -0.3, 0.12, PINK], ['S', -0.12, 4.02, 3.2, 4.36, 0, 0.12, PINK], ['K', 0, 2.64, 3.4, 4.3, 0, 0.12, PINK], ['Z', 0, 13.4, 3.4, 4.3, 0, 0.14, PINK],
    ['V', 5.5, 6.15, -0.8, 3.2, -0.65, 0, 0xc9c8c3], ['V', 9.5, 10.15, -0.8, 3.2, -0.65, 0, 0xc9c8c3], ['S', 3.45, 4, -0.8, 3.2, 0, 0.08, 0xb0b2b1], ['I', 1.5, 5.1, 2.55, 2.75, 0, 0.5, 0x6b4a3c],
    ...[0, 3.2, 6.4, 9.6, 12.9].map((u) => ['Z', u, u + 0.5, -0.8, 3.4, 0, 0.08, 0xb0b2b1]), ['Z', 17.6, 18.6, -0.6, 2.2, 0, 0.04, 0x33291f],
    ['V', 0.3, 10.2, 13.5, 13.72, 0, 1.5, WHITE], ['S', 0, 4.02, 13.51, 13.71, 0, 1.3, WHITE], ['Z', 0, 8.2, 13.5, 13.72, 0, 1.4, WHITE], ['Z', 11.3, 16.8, 13.5, 13.72, 0, 1.3, WHITE],
  ],
  floors: [['V', [[0, 0], [5.6, 0], [5.6, -3.25], [0, -3.25]], 4.38, false, 0xb3a893], ['V', [[5.6, 0], [10.15, 0], [10.15, -1.25], [5.6, -1.25]], 3.22, false, 0xb9b7b0]],
  cloths: [['V', 0.8, 9.8, 7.3, 1.5, 0.35, 0x3f8f6c], ['V', 0.8, 9.8, 10.4, 1.6, 0.8, WHITE], ['Z', 11.6, 16.5, 10.4, 1.4, 0.5, WHITE]],
  boards: [['V', 5.6, 10.1, 3.24, 4.32, 0.16, 'sign'], ['S', 0.1, 3.9, 3.24, 4.32, 0.16, 'word'], ['J', 0.6, 4.4, 0, 3.1, 0.06, 'stuck'], ['S', 1.25, 3.4, 0, 3.1, 0.06, 'bills'], ['I', 1.7, 4.9, 0, 2.5, 0.06, 'gate'],
    ...[0.55, 3.75, 6.95, 10.15].map((u) => ['Z', u, u + 2.6, 0, 3.3, 0.05, 'shutter']), ['Z', 13.6, 17, 0, 2.8, 0.05, 'shutter']],
  pictures: { sign: [440, 106, pink(true)], word: [370, 105, pink(false)], stuck: [380, 310, stuck], bills: [215, 310, bills], gate: [270, 210, gate], shutter: [150, 180, shutter] },
  street: [['clear', 'V', 4.45, 1.5, 2.5, 'tree'], ['lamp', 'V', 5.2, 1.6], ['basket', 'V', 4.6, 1.6], ['bollard', 'V', 7.6, 2.3], ['bollard', 'V', 9.6, 2.3]],
};

const BLUE = 0x4f8fae;
const screen = {
  name: 'vouliagmenis-zeyxidos screen', at: AT, seed: 1268, levels: 3, gf: 3.6, fh: 3, back: 0, first: 1, sun: true, paint: 0xd9bd80, slab: [0.22, 0xd9cfb4],
  ring: [[-20.4, -12.8, 2], [-21, -15.6, 1], [-26.8, -14.3, 2], [-28, -18.7, 0], [-13.1, -22, 1], [-11.2, -15.1, 0]],
  frames: { E: { wall: 4 }, S: { wall: 1 } },
  storeys: { 4: [[7.16, 'blind', { tint: 0x625e68 }]] },
  plain: [['E', 0, 3.7, -0.8, 3.6, 0, 0x8f959c], ['E', 3.7, null, -0.8, 3.6, 0, 0x5d5049], ['S', 0, null, -0.8, 3.6, 0, 0x2a2c33]],
  panes: [...[0, 1].flatMap((k) => [['E', 0.7, 3.4, 3.62 + 3 * k, 6.58 + 3 * k, 0.04, WINDOW, 0, 1, k + 1], ['E', 3.8, 6.5, 3.62 + 3 * k, 6.58 + 3 * k, 0.04, WINDOW, 0, 1, k + 1]]), ['E', 4.2, 5.4, 1, 2.6, 0.05, BIG, SMALL], ['E', 5.9, 6.9, 0, 2.5, 0.05, DOOR]],
  boxes: [['E', 0.5, 7.1, 3.6, 3.8, 0, 1.3, 0x3b3a40], ['E', 0.5, 7.1, 9.5, 9.62, 1.2, 1.32, BLUE], ['E', 0.5, 0.62, 3.8, 9.5, 1.2, 1.32, BLUE], ['E', 0.5, 0.62, 3.8, 9.5, 0, 0.12, BLUE], ['E', 0.51, 0.61, 6.6, 6.72, 0.12, 1.2, BLUE], ['E', 0.51, 0.61, 9.5, 9.6, 0, 1.2, BLUE]],
  rails: [['E', 0.62, 7.1, 3.8, 5.7, 1.26, 'net', 0x17141c]],
  boards: [['E', 0.6, 3.3, 0, 2.9, 0.06, 'shutter'], ['S', 0.05, 5.9, 0, 3.55, 0.06, 'hair', 0.1]],
  pictures: { shutter: [150, 180, shutter], hair: [420, 255, hair] },
};

const PALE = 0xcfcdc6;
const pillars = {
  name: 'vouliagmenis-zeyxidos pillars', at: AT, seed: 17267, levels: 5, gf: 4.7, fh: 3.05, back: 0, first: 1, sun: true, paint: 0xbdbab3, slab: [0.24, 0xdcdad4],
  ring: [[2.1, -30.6, 1], [0.6, -34.3, 1], [9.5, -38.6, 1], [13.6, -28, 2], [10, -26.6, 2], [11.4, -23.2, 1], [1.8, -19, 1], [-1.5, -29.4, 1]],
  flats: { rail: 'wall', iron: 0x59657c, cloth: 0xc9c5bb },
  storeys: { 6: [[10.91, 'flats']] },
  frames: { a: { wall: 0 }, b: { wall: 1 }, c: { wall: 2 }, S: { wall: 5 }, W: { wall: 6 }, I: { wall: 6, from: [0, -3.75], to: [10.91, -3.75] } },
  plain: [['a', 0, null, -0.8, 4.7, 0, PALE], ['b', 0, null, -0.8, 4.7, 0, PALE], ['c', 0, null, -0.8, 4.7, 0, PALE], ['S', 3.7, null, -0.8, 4.7, 0, 0xa7a5a0], ['I', 0, null, -0.8, 4.7, 0, 0xb5a78c]],
  panes: [['I', 3, 5.9, 2.75, 4.3, 0.05, BIG, OFFICE, 3]],
  boxes: [['I', 2.9, 6, 2.35, 2.75, 0, 0.12, 0xd3cbb6], ['W', 0, 10.91, 4.4, 4.68, -0.3, 0, 0xdcdad4]],
  rounds: [0.5, 3.8, 7.1, 10.4].map((u) => ['W', u, -0.45, 0.32, -0.8, 4.68, 0xc9c9c5]),
  floors: [['W', [[0, 0], [10.91, 0], [10.91, -3.8], [0, -3.8]], 4.67, false, 0xa3a5a4]],
  boards: [['I', 0.05, 2.75, 0, 4.2, 0.06, 'motors'], ['I', 3, 5.9, 0, 2.35, 0.06, 'door'], ['I', 6.4, 9.8, 0, 4.2, 0.06, 'glazed']],
  pictures: { motors: [280, 435, motors], glazed: [270, 330, glazed], door: [210, 170, (g, w, h) => { ground(g, w, h, '#1f2236'); for (const x of [0.17, 0.33, 0.5, 0.6]) (g.fillStyle = '#0f111c'), g.fillRect(w * x, 0, 3, h); (g.fillStyle = '#4a4e5c'), g.fillRect(w * 0.23, h * 0.16, 9, h * 0.35), g.fillRect(w * 0.4, h * 0.16, 9, h * 0.35), (g.fillStyle = '#7b4a30'), g.fillRect(w * 0.64, h * 0.34, w * 0.34, 4); }] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_32': { 1269: cream, 17257: office, 17258: flats }, '17_31': { 1268: screen, 17267: pillars } };
