// The office block with the arcade on Πανεπιστημίου, corner of the side street with the parking. Mapillary 1032036734384025, 1129343930965071, 688955122375608, 523067072761798 (April 2022), 411722234097477, 149466950901555 (April 2022),
// and 2376214782827059, 1569199430890412 (December 2025), which win for the side street: the corner shop had changed hands by then.
// The photographs of the avenue stand some 3 m off along it against the map: the length of the house agrees with the map, so the map was kept and the shops moved.
import { BIG, OFFICE, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [-392, -815];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const GF = 5.1, FH = 2.8, UP = [0, 1, 2, 3, 4, 5, 6, 7], at = (k) => GF + FH * k;
const STONE = 0xb1b0ab, FIN = 0xc2c3c0, PANEL = 0xa3a4a1, STEEL = 0xd3d6d8, SOFFIT = 0x5b4840, DARK = 0x3b3835;

const shutter = (sprayed) => (g, w, h) => {
  ground(g, w, h, '#8d8579'); (g.fillStyle = '#6b645a'); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2);
  if (!sprayed) return;
  g.lineWidth = 9; const r = dice(23);
  for (const col of ['#6e2f49', '#3a2c38']) { (g.strokeStyle = col), g.beginPath(), g.moveTo(w * 0.08, h * 0.6); for (let k = 1; k < 9; k++) g.quadraticCurveTo(w * (0.08 + 0.1 * k), h * (0.25 + 0.6 * r()), w * (0.08 + 0.1 * k), h * (0.35 + 0.35 * r())); g.stroke(); g.lineWidth = 4; }
};
/** Phone cases and chargers on hooks: every small shop of the side street has its window full of them. */
function goods(g, w, h) {
  ground(g, w, h, '#15191c'); const r = dice(9);
  for (let y = 0; y < 8; y++) { for (let x = 0; x < 24; x++) if (r() > 0.12) (g.fillStyle = ['#aeb4b5', '#7d8c95', '#c3c5c0', '#48606f', '#7e4237', '#2c343b', '#5b6468', '#99917a'][Math.floor(r() * 8)]), g.fillRect(w * (0.02 + 0.04 * x + 0.008 * r()), h * (0.04 + 0.112 * y + 0.02 * r()), w * (0.014 + 0.014 * r()), h * (0.045 + 0.035 * r())); (g.fillStyle = 'rgba(190,200,205,.25)'), g.fillRect(0, h * (0.14 + 0.112 * y), w, 1); }
  (g.fillStyle = 'rgba(205,220,228,.1)'), g.beginPath(), g.moveTo(w * 0.1, h), g.lineTo(w * 0.34, 0), g.lineTo(w * 0.46, 0), g.lineTo(w * 0.22, h), g.fill();
  (g.fillStyle = '#8b8f90'); for (const x of [0, 0.495, 0.985]) g.fillRect(w * x, 0, w * 0.015, h); g.fillRect(0, h * 0.94, w, h * 0.06);
}
const bioway = (back, one) => (g, w, h) => {
  ground(g, w, h, back); (g.fillStyle = '#a3262b'), g.beginPath(), g.moveTo(w * 0.72, h), g.quadraticCurveTo(w * 0.9, h * 0.5, w * 0.8, 0), g.lineTo(w, 0), g.lineTo(w, h), g.fill();
  says(g, 'BIO', w * 0.2, h * 0.54, w * 0.26, 'plain', h * 0.62, one, 800), says(g, 'WAY', w * 0.53, h * 0.54, w * 0.36, 'plain', h * 0.62, '#b3272d', 800);
  (g.fillStyle = '#4d8f3c'), g.beginPath(), g.ellipse(w * 0.34, h * 0.3, w * 0.014, h * 0.16, 0.5, 0, 7), g.fill();
};
function organic(g, w, h) {
  ground(g, w, h, '#4a453f'), says(g, 'Βιολογικά προϊόντα', w * 0.33, h * 0.3, w * 0.55, 'plain', h * 0.25, '#e9e4d8'), says(g, 'Organic products', w * 0.33, h * 0.6, w * 0.55, 'plain', h * 0.2, '#e9e4d8');
  (g.fillStyle = '#c9b98f'), g.fillRect(w * 0.68, 0, w * 0.32, h), (g.strokeStyle = '#6b5a35'), (g.lineWidth = 3), g.beginPath(), g.arc(w * 0.84, h * 0.45, h * 0.26, 0, 7), g.stroke();
}
function healthy(g, w, h) {
  ground(g, w, h, '#2f7d3a'); const r = dice(5); for (let k = 0; k < 70; k++) (g.fillStyle = ['#d8472b', '#e39a2d', '#8fb13b', '#b92f2a', '#efd06a'][k % 5]), g.beginPath(), g.arc(w * r(), h * 0.52 * r(), h * 0.1, 0, 7), g.fill();
  (g.fillStyle = '#2f7d3a'), g.fillRect(0, h * 0.58, w, h * 0.42), says(g, 'ΥΓΙΕΙΝΑ ΦΑΓΗΤΑ', w / 2, h * 0.79, w * 0.9, 'plain', h * 0.3, '#f1f3e6');
}
function device(g, w, h) {
  ground(g, w, h, '#b9bfc2'), says(g, 'HI MOBILE DEVICE', w / 2, h * 0.14, w * 0.9, 'plain', h * 0.15, '#20262c');
  for (let k = 0; k < 6; k++) g.save(), g.translate(w * (0.18 + 0.13 * k), h * (0.42 + 0.12 * (k % 2))), g.rotate(0.5), (g.fillStyle = ['#23303c', '#3f7fa8', '#d9dde0'][k % 3]), g.fillRect(-9, -16, 18, 32), g.restore();
  says(g, 'ΕΠΙΣΚΕΥΕΣ ΚΙΝΗΤΩΝ', w / 2, h * 0.84, w * 0.9, 'plain', h * 0.12, '#20262c');
}
function discount(g, w, h) {
  ground(g, w, h, '#a63122'), says(g, 'ΜΠΑΤΑΡΙΕΣ • ΦΟΡΤΙΣΤΕΣ • ΦΑΚΟΙ', w / 2, h * 0.1, w * 0.92, 'plain', h * 0.09, '#f0c14c');
  says(g, 'DISCOUNT', w * 0.5, h * 0.29, w * 0.8, 'plain', h * 0.2, '#f3ece4', 800), says(g, 'STORE', w * 0.58, h * 0.48, w * 0.6, 'plain', h * 0.19, '#f3ece4', 800), says(g, 'ΑΞΕΣΟΥΑΡ ΤΕΧΝΟΛΟΓΙΑΣ', w / 2, h * 0.65, w * 0.9, 'plain', h * 0.09, '#f0c14c');
  (g.fillStyle = '#3a1a16'); for (let k = 0; k < 5; k++) g.fillRect(w * (0.12 + 0.16 * k), h * 0.76, w * 0.1, h * 0.13);
}
function parking(g, w, h) {
  ground(g, w, h, '#2b2b2d'), (g.fillStyle = '#e2d21f'), g.fillRect(0, 0, w * 0.11, h), (g.fillStyle = '#d6447c'), g.fillRect(w * 0.11, 0, w * 0.36, h), (g.fillStyle = '#e2d21f'), g.fillRect(w * 0.58, 0, w * 0.34, h);
  says(g, 'έξοδος | exit', w * 0.29, h * 0.52, w * 0.32, 'plain', h * 0.36, '#fbeef3'), says(g, 'είσοδος | entrance', w * 0.75, h * 0.52, w * 0.31, 'plain', h * 0.34, '#2b2b2d');
  g.save(), g.translate(w * 0.525, h * 0.36), g.rotate(Math.PI / 4), (g.fillStyle = '#e2d21f'), g.fillRect(-h * 0.17, -h * 0.17, h * 0.34, h * 0.34), g.restore(), says(g, '24X7', w * 0.525, h * 0.82, w * 0.09, 'plain', h * 0.22, '#f4f4f0');
  (g.fillStyle = '#ecebe6'), g.fillRect(w * 0.92, 0, w * 0.08, h), (g.strokeStyle = '#c22a2a'), (g.lineWidth = 5), g.beginPath(), g.arc(w * 0.96, h * 0.5, h * 0.24, 0, 7), g.stroke(), says(g, '2.2', w * 0.96, h * 0.52, w * 0.05, 'plain', h * 0.22, '#222');
}
function flag(g, w, h) {
  ground(g, w, h, '#e3cf1c'), (g.fillStyle = '#26272b'), g.fillRect(0, 0, w, h * 0.2), says(g, 'P', w / 2, h * 0.1, w, 'plain', w * 0.95, '#e3cf1c', 800);
  g.save(), g.translate(w / 2, h * 0.5), g.rotate(-Math.PI / 2), says(g, 'cityzen', 0, 0, h * 0.5, 'plain', w * 0.7, '#26272b'), g.restore();
}
const slats = (g, w, h) => { ground(g, w, h, '#4a4641'); (g.fillStyle = '#d3cdbf'); for (let x = 2; x < w; x += 14) g.fillRect(x, 0, 8, h); };
/** The passage: lit only from its far end. */
const passage = (g, w, h) => { ground(g, w, h, '#0e0e10'); (g.fillStyle = '#1c1b1c'), g.fillRect(w * 0.3, h * 0.35, w * 0.4, h * 0.6), (g.fillStyle = '#2a2826'), g.fillRect(w * 0.4, h * 0.45, w * 0.2, h * 0.48); };
function garage(g, w, h) { ground(g, w, h, '#1f2022'), (g.fillStyle = '#4b4b48'), g.fillRect(w * 0.45, h * 0.22, w * 0.5, h * 0.6), (g.fillStyle = '#35332f'), g.beginPath(), g.moveTo(0, h), g.lineTo(w * 0.3, h * 0.72), g.lineTo(w * 0.95, h * 0.82), g.lineTo(w, h), g.fill(), (g.fillStyle = '#d8dcd6'), g.fillRect(w * 0.2, h * 0.08, w * 0.3, 4), g.fillRect(w * 0.6, h * 0.12, w * 0.25, 4); }

/** One face of the grid: a low band of glass first, above it seven storeys of deep square cells. */
const grid = (f, a, z, n) => {
  const step = (z - a) / n;
  return {
    panes: UP.map((k) => (k ? [f, a + 0.05, z - 0.05, at(k) + 0.85, at(k) + 2.5, 0.04, BIG, OFFICE, n, k + 1] : [f, a + 0.05, z - 0.05, at(0) + 0.55, at(0) + 2.5, 0.04, BIG, OFFICE, n, 1])),
    boxes: [
      ...UP.slice(1).flatMap((k) => [[f, a, z, at(k) - 0.28, at(k) + 0.2, 0, 0.46, STONE], [f, a, z, at(k) + 0.2, at(k) + 0.8, 0, 0.12, PANEL]]),
      ...Array.from({ length: n + 1 }, (_, i) => { const u = Math.min(z - 0.14, Math.max(a, a + step * i - 0.07)); return [f, u, u + 0.14, at(1) + 0.2, at(8), 0, 0.42, FIN]; }),
      [f, a, z, GF - 0.12, GF + 0.45, 0, 0.3, 0x9f9685], [f, a, z, at(8) - 0.25, at(8) + 0.75, 0, 0.48, STONE],
    ],
  };
};
const glass = (f, z, n) => ({
  panes: UP.map((k) => [f, 0.1, z - 0.1, at(k) + 0.75, at(k) + 2.76, 0.04, BIG, OFFICE, n, k + 1]),
  boxes: [...UP.map((k) => [f, 0, z, at(k) + 0.01, at(k) + 0.74, 0, 0.06, 0x4c566a]), ...Array.from({ length: n + 1 }, (_, i) => { const u = Math.min(z - 0.1, Math.max(0, (z / n) * i - 0.05)); return [f, u, u + 0.1, GF, at(8) + 0.4, 0, 0.16, STEEL]; })],
});
const parts = [grid('L', 0, 19.66, 11), grid('R', 0, 17.56, 10), grid('S', 1.3, 33.89, 18), glass('G', 4.68, 3), glass('H', 3.75, 3)];
const cooler = (f, u, y) => [f, u, u + 0.85, y, y + 0.6, 0, 0.35, 0xc9c8c0];

const block = {
  name: 'panepistimiou-h2 block', at: AT, seed: 794, levels: 9, gf: GF, fh: FH, back: 0, first: 9, paint: STONE, slab: [0.2, STONE], worn: 0.3,
  ring: [[-1.1, -29.1, 1], [1.1, -26, 1], [4.9, -28.6, 1], [15, -14.3, 1], [26, 2, 1], [11.9, 11.7, 2], [2.3, -2.2, 2], [-2.6, 1.2, 2], [4.8, 12, 2], [-7.9, 20.7, 2], [-18.5, 5.3, 2], [-14.9, 2.8, 2], [-19.1, -3.3, 2], [-22.7, -0.8, 0], [-29.3, -10.3, 1]],
  frames: {
    H: { wall: 0 }, G: { wall: 1 }, R: { wall: 2 }, L: { wall: 3 }, B: { wall: 4 }, S: { wall: 14 },
    A: { wall: 3, from: [0, -4.6], to: [37.14, -4.97] }, a: { wall: 3, from: [0, 0], to: [0, -4.6] },
    T: { wall: 14, from: [-0.11, -3.8], to: [33.89, -3.8] }, t: { wall: 14, from: [33.89, -3.8], to: [33.89, 0] },
    F: { wall: 14, from: [26.4, 0.5], to: [26.4, 1.3] }, f: { wall: 14, from: [26.4, 1.3], to: [26.4, 0.5] },
  },
  storeys: { 0: [[3.75, 'blind']], 1: [[4.68, 'blind']], 2: [[17.56, 'blind']], 3: [[19.66, 'blind']], 4: [[17.17, 'blind']], 14: [[33.89, 'blind']] },
  plain: [['A', 0, null, -0.8, GF, 0, 0x6a5a4e], ['a', 0, null, -0.8, GF, 0, 0x6f665b], ['T', 0, null, -0.8, GF, 0, 0x55534e], ['t', 0, null, -0.8, GF, 0, 0x6f6a62], ['B', 0, null, -0.8, GF, 0, 0x9a9282]],
  panes: [
    ...parts.flatMap((p) => p.panes),
    ['A', 16.6, 20.8, 0.1, 3, 0.05, SHOP, SMALL, 2], ['A', 21.2, 25.3, 0.1, 3, 0.05, SHOP, SMALL, 2], ['A', 25.8, 28.2, 0.1, 3, 0.05, BIG, SMALL, 2], ['A', 33.2, 37, 0.45, 2.9, 0.05, SHOP, SMALL, 2],
    ['A', 33.2, 37, 3.65, 4.96, 0.05, BIG, OFFICE, 2], ['T', 0.3, 5.4, 3.65, 4.96, 0.05, BIG, OFFICE, 3], ['T', 27.2, 33, 4.35, 4.96, 0.05, BIG, OFFICE, 4],
  ],
  boxes: [
    ...parts.flatMap((p) => p.boxes), ['S', 0, 1.28, GF, at(8) + 0.75, 0, 0.3, 0xc0c8d0],
    ['A', 33, 37.1, 2.9, 3.6, 0, 0.3, 0x77797a], ['T', 0.05, 8.2, 2.75, 3.55, 0, 0.3, 0x77797a], ['T', 0.05, 8.2, -0.8, 0.45, 0, 0.12, 0x66645f],
    ['A', 5.2, 8.3, 3, 4, 0, 0.35, 0xb69a6c], ['A', 28.5, 28.75, -0.8, 3, 0, 0.12, 0x3f9a3a], ['A', 32.75, 33, -0.8, 3, 0, 0.12, 0x3f9a3a], ['A', 25.5, 25.78, -0.8, 3, 0, 0.14, 0xc2602a], ['A', 28.22, 28.48, -0.8, 3, 0, 0.14, 0xc2602a],
    ...[8.2, 11, 14, 17.2, 20.2, 23.4].map((u) => ['T', u - 0.08, u + 0.08, -0.8, 3.2, 0, 0.14, DARK]), ['T', 26.7, 27.05, -0.8, GF, 0, 0.3, 0x8b8880], ['T', 33.05, 33.5, -0.8, GF, 0, 0.3, 0x8b8880],
    cooler('T', 5.6, 3.7), cooler('T', 6.7, 3.7), cooler('T', 14.4, 3.5), cooler('T', 14.4, 4.2), cooler('A', 2.8, 4.2), cooler('A', 30, 4.2),
    // boxes, not floors: seen from the pavement a floor let the sky through
    ['L', 0, 19.68, 5, 5.09, -4.75, 0, SOFFIT], ['R', 0, 17.55, 5, 5.085, -4.68, 0, SOFFIT], ['S', 0.01, 33.89, 5, 5.08, -3.85, 0, SOFFIT],
    ['F', 0, 0.8, 3.4, 7, -0.05, 0.05, 0xe3cf1c],
  ],
  boards: [
    ['A', 0.15, 2.1, 0, 3, 0.06, 'roller'], ['A', 2.3, 5.1, 0, 3, 0.06, 'shutter'], ['A', 5.35, 8.15, 0, 3, 0.06, 'shutter'], ['A', 8.4, 11.7, 0, 3.6, 0.06, 'passage'], ['A', 8.4, 11.7, 3.75, 4.15, 0.08, 'stoa', 0.1],
    ['A', 11.9, 14.1, 0, 3, 0.06, 'shutter'], ['A', 14.2, 16.3, 0, 3, 0.06, 'roller'], ['A', 11.85, 16.35, 3.05, 4.05, 0.2, 'omron', 0.4], ['A', 16.45, 20.95, 3.05, 4.05, 0.2, 'bioway', 0.4], ['A', 21.05, 28.4, 3.05, 4.05, 0.18, 'organic', 0.2],
    ['A', 28.78, 32.72, 0, 3, 0.06, 'shutter'], ['A', 28.55, 32.95, 3.05, 4.05, 0.2, 'healthy', 0.3], ['A', 33.1, 37, 2.95, 3.55, 0.32, 'mobileway', 0.5],
    ['T', 0.2, 4, 0.46, 2.74, 0.06, 'goods', 0.5], ['T', 4.1, 8, 0.46, 2.74, 0.06, 'goods', 0.5], ['T', 0.6, 7.8, 2.8, 3.5, 0.32, 'mobileway', 0.6],
    ['T', 8.3, 10.9, 0, 2.6, 0.06, 'goods', 0.5], ['T', 8.3, 10.9, 2.65, 3.15, 0.16, 'blue', 0.5], ['T', 8.3, 10.9, 3.4, 4.96, 0.12, 'device', 0.2],
    ['T', 11.1, 13.9, 0, 2.5, 0.06, 'goods', 0.4], ['T', 11.1, 13.9, 2.55, 3.2, 0.16, 'batteries', 0.4], ['T', 11.1, 13.9, 3.25, 4.96, 0.12, 'discount', 0.2],
    ['T', 14.1, 17.1, 0, 2.6, 0.06, 'roller'], ['T', 14.1, 17.1, 2.65, 3.3, 0.2, 'optika', 0.3], ['T', 17.3, 20.1, 0, 2.2, 0.06, 'goods', 0.5], ['T', 17.3, 20.1, 2.22, 2.6, 0.1, 'spares', 0.3], ['T', 17.3, 20.1, 2.65, 3.3, 0.2, 'ssp', 0.3], ['T', 17.2, 20.2, 3.4, 4.97, 0.14, 'slats'],
    ['T', 20.3, 23.3, 0, 2.6, 0.06, 'goods', 0.5], ['T', 20.3, 23.3, 2.65, 3.3, 0.2, 'photo', 0.3], ['T', 20.3, 23.3, 3.4, 4.96, 0.1, 'hour', 0.1], ['T', 23.5, 26.65, 0, 4.96, 0.06, 'passage'],
    ['T', 27.1, 33, 0, 2.7, 0.06, 'garage', 0.2], ['T', 27.1, 33, 2.75, 3.75, 0.32, 'parking', 0.6], ['T', 27.1, 33, 3.8, 4.3, 0.32, 'travel', 0.1],
    ['F', 0.02, 0.78, 3.42, 6.98, 0.07, 'flag', 0.3], ['f', 0.02, 0.78, 3.42, 6.98, 0.07, 'flag', 0.3],
  ],
  pictures: {
    shutter: [280, 220, shutter(true)], roller: [140, 110, shutter(false)], goods: [300, 230, goods], passage: [80, 90, passage], garage: [300, 140, garage], slats: [280, 60, slats], flag: [76, 356, flag],
    stoa: plate(330, 40, '#1d1a19', [['ΣΤΟΑ Γ. ΜΑΝΤΑΚΑ', 0.54, 'plain', 27, '#c8bfae']]), omron: plate(450, 100, '#1f5fa8', [['OMRON', 0.4, 'plain', 58, '#f3f6fa'], ['Πιεσόμετρα • Θερμόμετρα', 0.83, 'plain', 19, '#dfe8f2']]),
    bioway: [450, 100, bioway('#d8c79b', '#3a3a34')], organic: [560, 80, organic], healthy: [440, 100, healthy], mobileway: plate(620, 62, '#6f7274', [['MOBILEWAY', 0.54, 'slab', 54, '#c9352f']]),
    blue: plate(260, 50, '#2277b5', [['MOBILE', 0.54, 'plain', 32, '#f0f4f7']]), device: [260, 160, device], batteries: plate(280, 65, '#c02a20', [['ΜΠΑΤΑΡΙΕΣ', 0.34, 'plain', 30, '#f5d75c'], ['CD - DVD', 0.76, 'plain', 22, '#f7efe6']]), discount: [280, 175, discount],
    optika: plate(300, 65, '#d2cfc6', [['ΟΠΤΙΚΑ', 0.54, 'slab', 46, '#2c2a28']]), spares: plate(280, 38, '#a8272a', [['ΑΝΤΑΛΛΑΚΤΙΚΑ', 0.54, 'plain', 25, '#f3ece6']]), ssp: plate(280, 65, '#c4cad0', [['SSP', 0.54, 'plain', 44, '#234f86']]),
    photo: plate(300, 65, '#b9b5ad', [['e-photodigital', 0.54, 'plain', 34, '#a32c30']]), hour: plate(300, 160, '#5d6965', [['1 hour', 0.52, 'brush', 92, '#8e2e2c']]), parking: [590, 100, parking], travel: plate(590, 50, '#b9b8b2', [['ΓΡΑΦΕΙΟΝ ΤΑΞΕΙΔΙΩΝ', 0.54, 'plain', 38, '#27305e']]),
  },
  rails: [['S', 6, 25.8, -0.1, 0.95, 1.3, 'bars', 0x26272a]],
  street: [
    ['clear', 'L', 1.1, 6.9, 1.5, 'tree'], ['clear', 'L', 10.6, 6.9, 1.5, 'tree'], ['clear', 'L', 20.1, 6.9, 1.5, 'tree'], ['clear', 'R', 0.3, 6.9, 1.5, 'tree'],
    ...[1, 2.6, 4.2, 5.8, 7.4, 10.4, 12, 13.6, 15.2, 16.8, 18.4].map((u) => ['thicket', 'L', u, 6.3, 0.8]), ...[0.6, 2.2, 3.8, 5.4, 7, 8.6].map((u) => ['thicket', 'R', u, 6.3, 0.8]),
    ['mulberry', 'L', 8.8, 5, 0.9], ['mulberry', 'R', 1.7, 5, 0.9], ['mulberry', 'R', 8.3, 5, 0.9], ['cabinet', 'S', 22, 0.8], ['bollard', 'S', 26.6, 0.4], ['bollard', 'S', 33.4, 0.4],
  ],
  glows: [['T', 4, 1.2, 3.2, 3, 2, 1.1], ['T', 12, 1.2, 3.4, 2.6, 2, 1.1], ['T', 20, 1.2, 3.4, 2.6, 2, 1.1], ['A', 19, 1.3, 3.4, 3, 2, 1.1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_23': { 794: block } };
