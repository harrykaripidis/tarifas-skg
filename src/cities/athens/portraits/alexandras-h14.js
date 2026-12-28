// The block behind the κατσαρΟΛΑ pergola, Αλεξάνδρας at the corner of the ΖΙΝΑ theatre. Measured on Mapillary 1059031201647912 and 156342940338751 (July 2022), 522778679337400 (May 2022), 1347737035693425 (April 2022) and 1235129780225032 (November 2021).
// The map says 16.5 m, but the photographs show five storeys over a ground floor with mezzanine.
import { BIG, CAFE, OFFICE, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [612, -1579];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const slats = (g, x, y, w, h, col, dark, step) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let k = y + 2; k < y + h; k += step) g.fillRect(x, k, w, step * 0.3); };
const grille = (g, x, y, w, h, col, step) => { g.save(), g.beginPath(), g.rect(x, y, w, h), g.clip(), (g.strokeStyle = col), (g.lineWidth = 1.2), g.beginPath(); for (let k = x - h; k < x + w; k += step) g.moveTo(k, y), g.lineTo(k + h, y + h), g.moveTo(k + h, y), g.lineTo(k, y + h); g.stroke(), g.restore(); };
const scrawl = (g, x, y, w, h, col, seed) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = 3), g.beginPath(), g.moveTo(x, y); for (let k = 1; k < 9; k++) g.quadraticCurveTo(x + w * (k / 9), y + h * (r() - 0.5) * 2, x + (w * k) / 8, y + h * (r() - 0.5)); g.stroke(); };
const roller = (tag) => (g, w, h) => { slats(g, 0, 0, w, h, '#7d7c88', '#595864', 7); if (tag) scrawl(g, w * 0.12, h * 0.35, w * 0.6, h * 0.22, '#23222c', 7), scrawl(g, w * 0.25, h * 0.6, w * 0.5, h * 0.18, '#23222c', 23); };

/** A pair of windows in a pale frame; shut: how many of the leaves have the brown roller down. */
const pair = (shut) => (g, w, h) => {
  ground(g, w, h, '#b9b3a4');
  for (let k = 0; k < 2; k++) {
    const x = 5 + (k * (w - 5)) / 2, b = (w - 15) / 2;
    if (k < shut) slats(g, x, 5, b, h - 10, '#6b5049', '#523b36', 6);
    else { const f = g.createLinearGradient(x, 0, x + b, h); f.addColorStop(0, '#7d8ea3'), f.addColorStop(1, '#39424f'), (g.fillStyle = f), g.fillRect(x, 5, b, h - 10); }
  }
};
function katsarola(g, w, h) {
  ground(g, w, h, '#d9d8d4');
  says(g, 'κατσαρ', w * 0.33, h * 0.56, w * 0.6, 'comic', h * 0.8, '#1d2c5e', 800), says(g, 'ΟΛΑ', w * 0.81, h * 0.58, w * 0.34, 'comic', h * 0.74, '#d8432f', 800);
}
function pot(g, w, h) {
  // the beam behind it is brown: the corners take its colour so that the ends look round
  ground(g, w, h, '#3d2b24'); (g.fillStyle = '#e0523c'), g.beginPath(), g.arc(h / 2, h / 2, h / 2, Math.PI / 2, Math.PI * 1.5), g.arc(w - h / 2, h / 2, h / 2, -Math.PI / 2, Math.PI / 2), g.fill();
  const x = w * 0.36, B = '#2546a8';
  (g.fillStyle = '#f3efe8'), g.beginPath(), g.ellipse(x, h * 0.52, h * 0.8, h * 0.5, 0, 0, 7), g.fill();
  (g.fillStyle = B), g.beginPath(), g.ellipse(x, h * 0.36, h * 0.62, h * 0.17, 0, 0, 7), g.fill(), g.beginPath(), g.ellipse(x, h * 0.42, h * 0.56, h * 0.53, 0, 0, Math.PI), g.fill();
  g.fillRect(x - h * 0.8, h * 0.24, h * 0.3, h * 0.13), g.fillRect(x + h * 0.5, h * 0.24, h * 0.3, h * 0.13), g.beginPath(), g.arc(x, h * 0.14, h * 0.1, 0, 7), g.fill();
  (g.strokeStyle = '#f3efe8'), (g.lineWidth = h * 0.03), g.beginPath(), g.ellipse(x, h * 0.36, h * 0.55, h * 0.12, 0, 0, 7), g.stroke();
  for (const [a, b] of [[-1.5, 0.3], [-1.25, 0.55], [-1.6, 0.7]]) (g.fillStyle = '#f3efe8'), g.beginPath(), g.ellipse(x + a * h, b * h, h * 0.09, h * 0.05, 0.4, 0, 7), g.fill();
  says(g, 'ΜΑΓΕΙΡΕΥΤΑ', w * 0.75, h * 0.54, w * 0.4, 'plain', h * 0.42, '#f6efe6', 500);
}
function hours(g, w, h) { ground(g, w, h, '#e9e6e0'), (g.strokeStyle = '#a9a49b'), (g.lineWidth = 4), g.strokeRect(2, 2, w - 4, h - 4), says(g, '24 ΩΡΕΣ', w / 2, h * 0.54, w * 0.88, 'slab', h * 0.68, '#b3262b', 800); }
/** The restaurant under the pergola: green woodwork, a band of pink flowers over it. */
function eatery(g, w, h) {
  ground(g, w, h, '#17120f'); const r = dice(11), top = h * 0.2;
  (g.fillStyle = '#7c2f4c'), g.fillRect(0, 0, w, top);
  for (let k = 0; k < 260; k++) (g.fillStyle = ['#c2416f', '#d9779b', '#54283a', '#4b6b3a'][k % 4]), g.fillRect(w * r(), top * r(), 6, 5);
  (g.fillStyle = '#ece6da'), g.fillRect(w * 0.36, 4, w * 0.27, top - 8), says(g, 'κατσαρόλα', w * 0.495, top * 0.52, w * 0.24, 'comic', top * 0.52, '#22356f');
  for (let k = 0; k < 5; k++) {
    const x = w * (0.02 + 0.196 * k), b = w * 0.176, f = g.createLinearGradient(0, h * 0.25, 0, h);
    f.addColorStop(0, '#54391f'), f.addColorStop(1, '#221a15'), (g.fillStyle = '#1f6f35'), g.fillRect(x - 5, top, b + 10, h - top), (g.fillStyle = f), g.fillRect(x + 4, h * 0.26, b - 8, h * (k === 2 ? 0.72 : 0.5));
    if (k !== 2) (g.fillStyle = '#185a2a'), g.fillRect(x + 4, h * 0.8, b - 8, h * 0.17);
    (g.fillStyle = '#f2d9a0'), g.beginPath(), g.arc(x + b * 0.5, h * 0.34, 5, 0, 7), g.fill();
  }
}
function honda(g, w, h) { ground(g, w, h, '#e9e7e3'), (g.fillStyle = '#d3392c'), g.fillRect(0, 0, w * 0.3, h), says(g, 'HONDA', w * 0.63, h * 0.55, w * 0.6, 'plain', h * 0.72, '#cf2b26', 800); }
function cafe(g, w, h) {
  ground(g, w, h, '#dcdcd8'), (g.fillStyle = '#4b4f51'), g.fillRect(0, h * 0.86, w, h * 0.14);
  (g.strokeStyle = '#6a6e70'), (g.lineWidth = 3); for (let k = 0; k < 3; k++) g.beginPath(), g.arc(w * (0.12 + 0.13 * k), h * 0.24, h * 0.13, 0, 7), g.stroke();
  says(g, 'cafe', w * 0.36, h * 0.48, w * 0.5, 'brush', h * 0.3, '#3b3f41'), says(g, 'sto mpami', w * 0.42, h * 0.71, w * 0.66, 'brush', h * 0.26, '#3b3f41');
  (g.fillStyle = '#4b4f51'), g.beginPath(), g.arc(w * 0.83, h * 0.5, h * 0.14, 0, Math.PI), g.fill();
}
/** The poster of the play: whoever is on it is left out. */
function play(g, w, h) {
  ground(g, w, h, '#141413'); const f = g.createRadialGradient(w / 2, h * 0.36, 4, w / 2, h * 0.36, w * 0.36); f.addColorStop(0, '#a9b53a'), f.addColorStop(1, '#141413'), (g.fillStyle = f), g.fillRect(0, 0, w, h * 0.7);
  says(g, '"ΠΑΓΙΔΑ"', w / 2, h * 0.76, w * 0.8, 'plain', h * 0.24, '#eceae4', 800), (g.fillStyle = '#8f8d84'), g.fillRect(w * 0.2, h * 0.92, w * 0.6, 3);
}
function zina(g, w, h) { ground(g, w, h, '#dfe3e6'); [...'ΖΙΝΑ'].forEach((c, k) => says(g, c, w / 2, h * (0.15 + 0.235 * k), w * 0.8, 'plain', h * 0.22, '#22418c', 800)); }
function foyer(g, w, h) {
  ground(g, w, h, '#191716'); (g.fillStyle = '#0c0b0b'), g.fillRect(0, 0, w, h * 0.17), says(g, '"ΠΑΓΙΔΑ"', w / 2, h * 0.09, w * 0.4, 'plain', h * 0.08, '#b9b6ad');
  for (let k = 0; k < 4; k++) (g.fillStyle = '#2c2521'), g.fillRect(w * (0.03 + 0.243 * k), h * 0.2, w * 0.215, h * 0.8), (g.fillStyle = k % 2 ? '#5c4a35' : '#453a30'), g.fillRect(w * (0.045 + 0.243 * k), h * 0.24, w * 0.185, h * 0.6);
  (g.fillStyle = '#d6d2c6'), g.fillRect(w * 0.06, h * 0.4, w * 0.1, h * 0.2), g.fillRect(w * 0.8, h * 0.42, w * 0.12, h * 0.16);
}
/** Lamps, plugs and a torch as on the blue panel over the electrician's. */
function lamps(g, w, h) {
  ground(g, w, h, '#8fc3cd'); (g.fillStyle = '#c9e2e2'), g.fillRect(w * 0.04, h * 0.05, w * 0.92, h * 0.9), says(g, 'OSRAM   Hager', w * 0.5, h * 0.12, w * 0.6, 'plain', h * 0.1, '#d8773a');
  (g.strokeStyle = '#f4f6f4'), (g.lineWidth = h * 0.09), (g.lineCap = 'round'); for (let k = 0; k < 3; k++) g.beginPath(), g.moveTo(w * 0.36, h * (0.5 + 0.12 * k)), g.lineTo(w * 0.58, h * (0.58 + 0.12 * k)), g.stroke();
  (g.fillStyle = '#e4b52f'), g.beginPath(), g.arc(w * 0.78, h * 0.36, h * 0.13, 0, 7), g.fill(), (g.fillStyle = '#3c4144'), g.fillRect(w * 0.79, h * 0.3, w * 0.13, h * 0.11), (g.fillStyle = '#c2463a'), g.fillRect(w * 0.76, h * 0.62, w * 0.11, h * 0.2);
  (g.strokeStyle = '#7d8c90'), (g.lineWidth = 3), g.beginPath(), g.arc(w * 0.18, h * 0.45, h * 0.15, 0, 5), g.stroke();
}
function electric(g, w, h) {
  ground(g, w, h, '#1b2426'); const r = dice(5);
  for (let row = 0; row < 6; row++) { (g.fillStyle = '#7f8d88'), g.fillRect(0, h * (0.17 + 0.145 * row), w, 3); for (let k = 0; k < 15; k++) (g.fillStyle = ['#8d9a94', '#3d727b', '#94793a', '#a9afa8', '#4b5955'][Math.floor(r() * 5)]), g.fillRect(w * r(), h * (0.08 + 0.145 * row + 0.05 * (k % 2)), 5 + 8 * r(), h * (k % 2 ? 0.035 : 0.085)); }
  (g.fillStyle = '#e8dc8a'), g.fillRect(2, 0, 7, h), grille(g, 0, 0, w, h, 'rgba(190,196,194,.6)', 13), (g.fillStyle = '#9aa09e'), g.fillRect(w * 0.49, 0, 5, h);
}
function accounts(g, w, h) {
  ground(g, w, h, '#1f8f92'); (g.fillStyle = '#e8eeec'), g.fillRect(0, 0, w * 0.2, h * 0.56), (g.fillStyle = '#1f8f92'), g.fillRect(w * 0.05, h * 0.1, w * 0.1, h * 0.36);
  says(g, 'ΛΟΓΙΣΤΙΚΑ', w * 0.6, h * 0.16, w * 0.7, 'plain', h * 0.24, '#f3f6f4', 800), says(g, 'ΦΟΡΟΤΕΧΝΙΚΑ', w * 0.6, h * 0.42, w * 0.74, 'plain', h * 0.24, '#f3f6f4', 800);
  (g.fillStyle = '#156d70'), g.fillRect(0, h * 0.57, w, h * 0.2), says(g, 'ΛΟΓΙΣΤΙΚΑ ΦΟΡΟΤΕΧΝΙΚΑ', w / 2, h * 0.68, w * 0.76, 'plain', h * 0.13, '#e8f0ee');
  (g.fillStyle = '#17181a'), g.fillRect(0, h * 0.77, w, h * 0.23), says(g, 'Account - Business Solutions', w / 2, h * 0.89, w * 0.86, 'plain', h * 0.13, '#eceae4');
}
/** The empty bay beside number 24: tall dark panes behind a navy frame. */
function bay(g, w, h) { ground(g, w, h, '#20242f'); for (let a = 0; a < 3; a++) for (let b = 0; b < 4; b++) (g.fillStyle = b ? '#2f3a48' : '#171a21'), g.fillRect(w * (0.03 + 0.325 * a), h * (0.02 + 0.245 * b), w * 0.29, h * 0.225); grille(g, 0, h * 0.5, w, h * 0.5, 'rgba(120,130,150,.35)', 12); }
function gate(g, w, h) { ground(g, w, h, '#2a2224'); (g.fillStyle = '#c9c2ba'), g.fillRect(w * 0.08, 0, w * 0.56, h), (g.fillStyle = '#7c5a5e'), g.fillRect(w * 0.12, h * 0.03, w * 0.48, h * 0.94), grille(g, w * 0.12, h * 0.03, w * 0.48, h * 0.94, '#d8cfc8', 11), (g.fillStyle = '#8e2f35'), g.fillRect(w * 0.64, 0, w * 0.06, h); }

const BEIGE = 0xc6b99c, SLAB = 0xb5ad9c, STONE = 0xc9c5bb, BROWN = 0x3d2b24, BLUE = 0x2b3c86, GLASS = 0xbcbab0;
const GF = 6.2, FH = 3.15, up = (k) => GF + FH * (k - 1), five = [1, 2, 3, 4, 5];
const milky = { rail: 'glass', iron: GLASS, cloth: false };
const block = {
  name: 'alexandras-h14 katsarola', at: AT, seed: 7155, levels: 6, gf: GF, fh: FH, back: 0, first: 1, sun: true, paint: BEIGE, slab: [0.2, SLAB], flats: milky, worn: { A: 0.35, B: 0.25 },
  ring: [[-3.9, -20.8, 1], [26.5, -14.6, 0], [15.5, -1, 2], [13.6, -2, 2], [11.1, 2.5, 2], [-3.2, -0.2, 2], [-7.7, 2.7, 2], [-11.7, -2.7, 2], [-13.8, -1.6, 0], [-19.4, -11.3, 1]],
  frames: { A: { wall: 0 }, B: { wall: 9 } },
  storeys: { 0: [[5, 'blind'], [10.3, 'flats', milky], [15.6, 'flats', milky], [22.4, 'blind'], [28.2, 'flats', milky], [31.03, 'blind']], 9: [[2.2, 'blind'], [7.3, 'flats', milky], [12.4, 'flats', milky], [17.5, 'flats', milky], [18.13, 'blind']] },
  plain: [['A', 0, 15.8, -0.8, GF, 0, 0x8d8474], ['A', 15.8, null, -0.8, GF, 0, BEIGE], ['B', 0, null, -0.8, GF, 0, STONE]],
  panes: [
    ['A', 5, 12.4, 4.7, 5.9, 0.04, BIG, OFFICE, 4, 1], ['A', 19.6, 22.6, 5, 5.95, 0.04, BIG, OFFICE, 2, 1], ['A', 19.6, 22.6, 0.1, 3.1, 0.05, SHOP, CAFE],
    ['A', 12.7, 15.6, 0.1, 3.1, 0.05, SHOP, SMALL], ['B', 8.3, 11.4, 4.1, 6, 0.04, BIG, OFFICE, 2, 1], ['B', 15.5, 17.6, 4.2, 5.9, 0.04, BIG, OFFICE, 2, 1],
  ],
  boxes: [
    ['A', 15.62, 15.86, GF, up(6), 0, 0.05, SLAB], ['A', 0, 31.03, up(6) - 0.05, up(6) + 0.2, 0, 0.35, SLAB], ['B', 0, 18.13, up(6) - 0.06, up(6) + 0.19, 0, 0.35, SLAB],
    ['A', 12.4, 12.7, -0.8, GF, 0, 0.15, STONE], ['A', 15.6, 15.95, -0.8, GF, 0, 0.15, STONE], ['A', 19.1, 19.5, -0.8, GF, 0, 0.18, STONE], ['A', 22.7, 23.2, -0.8, GF, 0, 0.18, STONE], ['A', 26.6, 27, -0.8, 3.8, 0, 0.18, STONE], ['A', 30.55, 31.05, -0.8, 3.8, 0, 0.18, STONE],
    ['B', 0, 0.35, -0.8, 3.8, 0, 0.18, STONE], ['B', 4.25, 4.65, -0.8, GF, 0, 0.18, STONE], ['B', 7.8, 8.25, -0.8, GF, 0, 0.18, STONE], ['B', 11.45, 11.9, -0.8, GF, 0, 0.18, STONE], ['B', 14.95, 15.45, -0.8, GF, 0, 0.18, STONE], ['B', 17.6, 18.13, -0.8, GF, 0, 0.18, STONE],
    ['A', 23.3, 30.3, 3.85, 5.85, 0, 0.2, 0x26241f], ['B', 0.75, 4.2, 3.95, 5.85, 0, 0.2, 0x26241f], ['A', 30.35, 31.25, 3.85, 6.1, 0, 0.3, 0xcfd3d6], ['B', -0.25, 0.7, 3.86, 6.09, 0, 0.3, 0xcfd3d6],
    // the pergola on the pavement, dark timber
    ['A', 1.4, 13.6, 3.3, 4.25, 3.8, 4, BROWN], ['A', 1.4, 13.6, 3.32, 3.5, 0.1, 3.8, 0x4b372d], ['A', 1.4, 1.65, -0.4, 3.3, 3.75, 4, BROWN], ['A', 5, 5.25, -0.4, 3.3, 3.75, 4, BROWN], ['A', 8.7, 8.95, -0.4, 3.3, 3.75, 4, BROWN], ['A', 13.3, 13.55, -0.4, 3.3, 3.75, 4, BROWN],
    ['B', 10.75, 11.4, 3.3, 3.85, 0.1, 0.45, 0xd9d9d4],
  ],
  cloths: [
    ['A', 5.1, 8.6, up(2) - 0.22, 1.5, 0.9, BLUE], ['A', 5.1, 15.5, up(3) - 0.22, 1.5, 0.35, BLUE], ['A', 5.1, 8.4, up(4) - 0.22, 1.5, 1, 0x2f55a5], ['A', 22.5, 28.1, up(5) - 0.22, 1.4, 0.3, 0x3f5a8c],
    ['B', 2.4, 8, up(6) - 0.22, 1.5, 0.4, BLUE], ['B', 8.2, 11.6, up(5) - 0.22, 1.5, 0.8, 0x7c8494], ['B', 11.8, 17.3, up(5) - 0.22, 1.5, 0.9, 0x6fb0c0], ['A', 19.6, 22.6, 3.45, 1.5, 0.5, 0x4a4d4e],
  ],
  hedges: [['A', 1.7, 8.4, 4.3, 1.1], ['A', 9.1, 13.2, 4.3, 1]],
  boards: [
    ...five.flatMap((k) => [['A', 3.8, 4.8, up(k) + 1.1, up(k) + 2.3, 0.05, k % 2 ? 'half' : 'open'], ['A', 16, 18.8, up(k) + 1.1, up(k) + 2.35, 0.05, ['open', 'open', 'shut', 'half', 'open'][k - 1]], ['A', 19.3, 22.1, up(k) + 1.1, up(k) + 2.35, 0.05, ['shut', 'shut', 'shut', 'open', 'open'][k - 1]]]),
    ['A', 1.6, 12.3, 0, 3.28, 0.06, 'eatery', 0.35], ['A', 12.8, 15.5, 3.55, 4.25, 0.12, 'honda', 0.5], ['A', 12.75, 19.05, 5.25, 5.8, 0.17, 'parts', 0.2], ['A', 16, 19.05, 0, 3.3, 0.06, 'roller'],
    ['A', 19.55, 22.65, 3.6, 4.9, 0.14, 'cafe', 0.25], ['A', 23.4, 26.5, 0, 3.75, 0.06, 'foyer', 0.12], ['A', 27.1, 30.5, 0, 3.75, 0.06, 'foyer', 0.12], ['A', 24.8, 28.9, 3.95, 5.75, 0.24, 'play', 0.35],
    ['A', 30.4, 31.2, 3.9, 6.05, 0.34, 'zina', 0.4], ['B', -0.2, 0.65, 3.9, 6.05, 0.34, 'zina', 0.4], ['B', 0.8, 4.15, 4.05, 5.75, 0.24, 'play', 0.35], ['B', 0.4, 4.2, 0, 3.75, 0.06, 'foyer', 0.12],
    ['B', 4.7, 7.75, 3.2, 5.7, 0.06, 'lamps'], ['B', 4.67, 7.78, 2.5, 3.17, 0.2, 'wares', 0.2], ['B', 4.7, 7.75, 0, 2.48, 0.06, 'electric', 0.15],
    ['B', 8.3, 10.7, 2.4, 3.85, 0.2, 'accounts', 0.2], ['B', 8.3, 11.4, 0, 2.38, 0.06, 'tagged'], ['B', 11.95, 14.9, 0, 6.1, 0.06, 'bay'], ['B', 15.5, 17.55, 0, 4, 0.06, 'gate'], ['B', 11.55, 11.8, 1.9, 2.1, 0.2, 'number'],
    ['A', 5.2, 7.2, 4.3, 4.95, 4.06, 'hours', 0.5], ['A', 7.7, 13, 4.27, 5.4, 4.02, 'katsarola', 0.6], ['A', 7.3, 13.5, 3.27, 4.27, 4.06, 'pot', 0.6],
  ],
  pictures: {
    open: [220, 98, pair(0)], half: [220, 98, pair(1)], shut: [220, 98, pair(2)], eatery: [700, 216, eatery], honda: [270, 70, honda],
    parts: plate(600, 54, '#a92f2f', [['SERVICE - ΑΝΤΑΛΛΑΚΤΙΚΑ', 0.55, 'plain', 38, '#eee6de']]), roller: [230, 250, roller(false)], tagged: [250, 192, roller(true)], cafe: [320, 134, cafe], foyer: [300, 330, foyer], play: [360, 158, play], zina: [84, 220, zina],
    lamps: [310, 210, lamps], wares: plate(360, 86, '#d9d6cc', [['ΗΛΕΚΤΡΙΚΑ ΕΙΔΗ - ΛΑΜΠΤΗΡΕΣ', 0.32, 'plain', 27, '#b8322c'], ['ΜΠΑΤΑΡΙΕΣ-ΩΡΟΛΟΓΙΑ-ΤΗΛΕΦΩΝΑ-ΦΩΤΙΣΤΙΚΑ', 0.74, 'plain', 18, '#3d6f86']]), electric: [310, 252, electric], accounts: [320, 192, accounts],
    bay: [180, 366, bay], gate: [200, 250, gate], number: plate(40, 32, '#27509a', [['24', 0.55, 'plain', 24, '#f2f2ee']]), hours: [240, 78, hours], katsarola: [560, 127, katsarola], pot: [660, 106, pot],
  },
  glows: [['A', 7, 2, 4, 3, 2.4, 1.3], ['A', 21, 1.3, 3, 2, 1.9, 1.1]],
  street: [['mulberry', 'A', 13.4, 9.1, 0.7], ['mulberry', 'A', 22, 9.1, 0.75], ['planter', 'A', 20.2, 3.2], ['planter', 'A', 22.2, 3.2], ['bush', 'A', 26.5, 8.4, 0.8], ['scooter', 'A', 15, 3], ['scooter', 'A', 16.2, 3]],
  rails: [['A', 20.7, 26, 0, 0.95, 9.8, 'bars', 0x2c2b2a]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '20_20': { 7155: block } };
