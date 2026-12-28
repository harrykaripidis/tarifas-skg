// Radisson Blu Park hotel on Λεωφόρος Αλεξάνδρας. Measured on Mapillary 110581505044560 and 634937198011264 (August 2022, the whole front), 747174699988893, 1108670456375098, 157795556660746 and 654348065663679 (April 2022, the sides), 486640772837337 (November 2021, the ground floor).
// The map says six storeys: the photographs show a high ground floor, a glazed one behind the terrace and six of rooms.
import { BIG, OFFICE, ground, says } from './draw.js';

const AT = [-135, -1740];
const GF = 5.4, FH = 2.8, ROOMS = GF + FH, TOP = ROOMS + 6 * FH;
const BEAM = 0xaeb0b4, WALL = 0xc6bdae, BAND = 0xc8c5bc, DARK = 0x29292d, GREY = 0x3b3a3d, STEEL = 0xb3b6ba, PALE = 0xa9a499;
const NAVY = '#27418a';
const tiers = [0, 1, 2].map((k) => ROOMS + 2 * FH * k), floors = [0, 1, 2, 3, 4, 5].map((k) => ROOMS + FH * k);

const rooms = (f, at) => floors.flatMap((y, k) => at.map((u, i) => { const a = f === 'N' && (i === 0 || i === at.length - 1) ? 0.8 : 1.05; return [f, u - a, u + a, y + 0.35, y + 2.45, 0.06, (i + k) % 2 ? 'room' : 'curtain', (i * 5 + k * 3) % 7 === 0 ? 0.25 : 0]; }));
const beams = (f, a, z) => [...tiers.map((y) => [f, a, z, y - 0.45, y + 0.35, 0, 1.2, BEAM]), [f, a, z, TOP - 0.3, TOP + 0.85, 0, 1.25, BEAM]];
const bulges = (f, at, a, z, ys) => ys.flatMap((y) => [[f, a, z, y - 0.25, y + 0.3, 0, 0.7, BAND], ...at.map((u) => [f, u - 1.25, u + 1.25, y - 0.3, y + 0.42, 0, 1.15, BAND])]);
// Boxes cannot lean, so that a strut climbs in steps: at the height it hangs they are not seen.
const STEPS = 9;
const struts = (f, at) => tiers.flatMap((y) => at.flatMap((u) => {
  const node = y + FH + 0.05, out = [];
  for (const [end, wide] of [[y + 0.35, 0.85], [y + 2 * FH - 0.45, 0.75]]) for (const s of [-1, 1]) for (let i = 0; i < STEPS; i++) {
    const y0 = node + ((end - node) * i) / STEPS, y1 = node + ((end - node) * (i + 1)) / STEPS, c = u + (s * wide * (i + 0.5)) / STEPS;
    out.push([f, c - 0.08, c + 0.08, Math.min(y0, y1), Math.max(y0, y1), s > 0 ? 0.98 : 0.95, s > 0 ? 1.09 : 1.06, 0xe4e4e2]);
  }
  out.push([f, u - 0.13, u + 0.13, node - 0.13, node + 0.13, 0.9, 1.16, 0x55565a]);
  return out;
}));
const cross = (g, w, h) => {
  ground(g, w, h, '#c6bdae'), (g.strokeStyle = '#ecebe8'), (g.lineWidth = w * 0.075);
  g.beginPath(), g.moveTo(w * 0.05, 0), g.lineTo(w * 0.95, h), g.moveTo(w * 0.95, 0), g.lineTo(w * 0.05, h), g.stroke();
};

const blu = (g, x, y, a) => { (g.fillStyle = NAVY), g.fillRect(x, y, a, a), says(g, 'BLU', x + a / 2, y + a * 0.55, a * 0.8, 'plain', a * 0.36, '#ffffff'); };
function blade(g, w, h) {
  ground(g, w, h, '#e9e8ec'); g.save(), g.translate(w * 0.46, h * 0.38), g.rotate(Math.PI / 2), says(g, 'Radisson', 0, 0, h * 0.6, 'brush', w * 0.72, NAVY), g.restore();
  blu(g, w * 0.3, h * 0.72, w * 0.4), says(g, 'PARK', w / 2, h * 0.865, w * 0.8, 'plain', w * 0.24, NAVY), says(g, 'HOTEL', w / 2, h * 0.92, w * 0.8, 'plain', w * 0.24, NAVY);
}
function canopy(g, w, h) {
  ground(g, w, h, '#29292d'), says(g, 'Radisson', w * 0.4, h * 0.42, w * 0.72, 'brush', h * 0.62, '#f2f2f0');
  (g.fillStyle = '#d9d9dc'), g.fillRect(w * 0.8, h * 0.16, h * 0.44, h * 0.44), says(g, 'BLU', w * 0.8 + h * 0.22, h * 0.39, h * 0.36, 'plain', h * 0.17, '#29292d');
  says(g, 'PARK HOTEL', w * 0.7, h * 0.82, w * 0.5, 'plain', h * 0.2, '#e4e4e2');
}
function hanging(g, w, h) {
  ground(g, w, h, '#e6e6e8'), says(g, 'Radisson', w * 0.4, h * 0.32, w * 0.66, 'brush', h * 0.42, NAVY), blu(g, w * 0.77, h * 0.14, h * 0.32);
  says(g, 'PARK HOTEL', w * 0.55, h * 0.66, w * 0.7, 'plain', h * 0.17, NAVY), says(g, 'PARKING', w * 0.55, h * 0.86, w * 0.6, 'plain', h * 0.14, NAVY);
}
function swan(g, w, h) {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#34393d'), f.addColorStop(1, '#121417'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.strokeStyle = '#d5d8d8'), (g.lineWidth = w * 0.013), (g.lineCap = 'round'); const X = (x) => x * w, Y = (y) => y * h;
  g.beginPath(), g.moveTo(X(0.22), Y(0.4)), g.bezierCurveTo(X(0.3), Y(0.22), X(0.44), Y(0.36), X(0.34), Y(0.52)), g.bezierCurveTo(X(0.18), Y(0.76), X(0.42), Y(0.86), X(0.62), Y(0.78)), g.stroke();
  for (let k = 0; k < 6; k++) g.beginPath(), g.moveTo(X(0.46), Y(0.72)), g.quadraticCurveTo(X(0.52 + 0.04 * k), Y(0.38 + 0.05 * k), X(0.6 + 0.055 * k), Y(0.24 + 0.085 * k)), g.stroke();
  (g.fillStyle = '#39393d'), g.fillRect(0, 0, w, 5), g.fillRect(0, h - 6, w, 6), g.fillRect(0, 0, 5, h), g.fillRect(w - 5, 0, 5, h);
}
const roller = (g, w, h) => { ground(g, w, h, '#8b867c'); (g.fillStyle = '#5d5952'); for (let y = 3; y < h; y += 8) g.fillRect(0, y, w, 3); };
function service(g, w, h) { // white doors, and beside them a window over a white panel
  ground(g, w, h, '#4b4a4e'); (g.fillStyle = '#b9b6b1'); g.fillRect(w * 0.02, h * 0.04, w * 0.21, h * 0.92), g.fillRect(w * 0.26, h * 0.04, w * 0.21, h * 0.92), g.fillRect(w * 0.54, h * 0.04, w * 0.43, h * 0.6);
  (g.fillStyle = '#343a39'), g.fillRect(w * 0.56, h * 0.05, w * 0.41, h * 0.33), (g.fillStyle = '#77807b'); for (let y = 0.09; y < 0.36; y += 0.035) g.fillRect(w * 0.57, h * y, w * 0.39, 2);
  (g.fillStyle = '#4b4a4e'), g.fillRect(0, h * 0.52, w * 0.5, h * 0.03);
}
function garage(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#1b1c1e'), f.addColorStop(0.55, '#232425'), f.addColorStop(1, '#55524c'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#3a3a3a'); for (const x of [0.22, 0.5, 0.76]) g.fillRect(w * x, h * 0.16, w * 0.03, h * 0.56); (g.fillStyle = '#c9ccc2'); for (const x of [0.3, 0.6]) g.fillRect(w * x, h * 0.2, w * 0.1, 3);
  (g.fillStyle = '#7b7b7b'), g.fillRect(0, 0, w, h * 0.05);
}
const parking = (g, w, h) => {
  ground(g, w, h, '#1f6fb4'), says(g, 'P', w * 0.14, h * 0.24, w * 0.2, 'plain', h * 0.36, '#ffffff', 800), says(g, 'PARKING', w * 0.6, h * 0.22, w * 0.6, 'plain', h * 0.2, '#ffffff');
  (g.fillStyle = 'rgba(235,243,250,.75)'); for (let k = 0; k < 5; k++) g.fillRect(w * 0.07, h * (0.45 + 0.1 * k), w * (k % 2 ? 0.7 : 0.84), h * 0.035);
};

/** A window of a room: dark frame, one wide pane and two narrow ones; cloth: how far the curtain is drawn. */
const room = (cloth) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#5f7181'), f.addColorStop(1, '#8b9ca3'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = 'rgba(214,218,214,.45)'), g.fillRect(w * (1 - cloth), 0, w * cloth, h); (g.fillStyle = 'rgba(120,130,135,.35)'); for (let x = 1 - cloth; x < 1; x += 0.07) g.fillRect(w * x, 0, 2, h);
  (g.fillStyle = '#34353a'), g.fillRect(0, 0, w, h * 0.13), g.fillRect(0, h - 5, w, 5); for (const x of [0, 0.24, 0.74, 0.96]) g.fillRect(w * x, 0, w * 0.045, h);
};
const glass = (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#2b3236'), f.addColorStop(0.5, '#3c4a45'), f.addColorStop(1, '#17191b'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = 'rgba(170,190,190,.12)'), g.beginPath(), g.moveTo(w * 0.15, h), g.lineTo(w * 0.45, 0), g.lineTo(w * 0.65, 0), g.lineTo(w * 0.35, h), g.fill();
  (g.strokeStyle = '#1b1b1d'), (g.lineWidth = 9), g.strokeRect(0, 0, w, h);
};
const entrance = (g, w, h) => {
  glass(g, w, h); const f = g.createRadialGradient(w / 2, h * 0.35, 4, w / 2, h * 0.4, w * 0.5); f.addColorStop(0, '#d9b67c'), f.addColorStop(1, 'rgba(70,52,34,0)'), (g.fillStyle = f), g.fillRect(6, 6, w - 12, h - 12);
  (g.fillStyle = '#6d7073'); for (const x of [0.02, 0.26, 0.495, 0.73, 0.96]) g.fillRect(w * x, 0, w * 0.018, h); g.fillRect(0, h * 0.2, w, h * 0.02);
};
const vents = (g, w, h) => { ground(g, w, h, '#3b3a3d'); for (const x of [0.02, 0.53]) { (g.fillStyle = '#c9c8c4'), g.fillRect(w * x, 0, w * 0.45, h), (g.fillStyle = '#55555a'); for (let k = 0; k < 14; k++) g.fillRect(w * (x + 0.02 + 0.03 * k), h * 0.12, w * 0.016, h * 0.76); } };

const N = [3.7, 7.3, 11, 14.65, 18.4, 22.1, 25.9, 29.7], NX = N.slice(1).map((u, i) => (u + N[i]) / 2);
const W = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => 3.4 + 3.75 * k), WX = W.slice(1).map((u, i) => (u + W[i]) / 2);
const B = [0, 1, 2, 3, 4, 5, 6, 7].map((k) => 3 + 3.8 * k);
const hotel = {
  name: 'alexandras-h6 radisson', at: AT, seed: 22642, levels: 8, gf: GF, fh: FH, back: 0, first: 9, paint: WALL, slab: [0.2, BAND],
  ring: [[15.9, -14.9, 0], [12.4, 1.9, 2], [-4.1, -1.4, 2], [-4.8, 2.2, 2], [11.7, 5.6, 0], [8.4, 21.2, 1], [-23.6, 14.6, 1], [-16.1, -21.4, 1]],
  frames: { S: { wall: 5 }, W: { wall: 6 }, N: { wall: 7 }, bladeW: { wall: 7, from: [0.93, 1.75], to: [0.93, 0.3] }, bladeE: { wall: 7, from: [0.57, 0.3], to: [0.57, 1.75] }, hang: { wall: 7, from: [32.32, 1.4], to: [32.32, 0.1] } },
  storeys: { 5: [[32.66, 'blind']], 6: [[36.84, 'blind']], 7: [[32.66, 'blind']] },
  plain: [['N', 0, null, -0.8, GF, 0, GREY], ['W', 0, null, -0.8, GF, 0, PALE], ['S', 0, null, -0.8, GF, 0, GREY]],
  panes: [
    ['N', 2.2, 20.6, GF + 0.35, GF + 2.2, 0.05, BIG, OFFICE, 8, 1], ['N', 24.2, 31.2, GF + 0.35, GF + 2.2, 0.05, BIG, OFFICE, 3, 1], ['W', 8.5, 34, GF + 0.35, GF + 2.2, 0.05, BIG, OFFICE, 10, 1],
  ],
  boxes: [
    ...beams('N', -0.05, 32.7), ...beams('W', 0, 36.9), ...bulges('N', N, 0, 32.6, tiers.map((y) => y + FH)), ...bulges('W', W, 0, 36.8, tiers.map((y) => y + FH)), ...bulges('S', B, 0, 32.6, floors), ...struts('N', NX),
    ['S', 0, 32.6, TOP - 0.29, TOP + 0.84, 0, 1.2, BAND],
    ['N', 0, 34.1, 4.6, 5.75, 0, 1.5, DARK], ['W', 0, 38.3, 4.61, 5.74, 0, 1.5, DARK], ['S', 0, 32.6, 4.62, 5.73, 0, 1.5, 0x6d6c70],
    ['N', 20.8, 24, GF + 0.36, ROOMS - 0.46, 0, 0.5, BEAM],
    ['N', 0.6, 0.9, 17, 24, 0.3, 1.75, 0xe2e1e6], ['N', 0.7, 0.8, 18, 18.15, 0, 0.3, GREY], ['N', 0.7, 0.8, 23, 23.15, 0, 0.3, GREY],
    ['N', 32.1, 32.3, 3.55, 4.55, 0.1, 1.4, 0xd9d9dc],
    ['W', 0, 33.6, -0.8, 1.35, 0, 0.05, 0x55555a], ['W', 33.6, 36.84, -0.8, 4.6, 0, 0.06, GREY], ['W', 12.7, 14, 1, 3.3, 0.02, 0.07, 0x1c1c1e], ['W', 17.4, 18, 0, 4.4, 0.02, 0.08, 0x2a2a2c], ['W', 21.8, 22.4, 0, 4.4, 0.02, 0.08, 0x2a2a2c],
    ['S', 14.9, 18.6, 3, 4.6, 0, 0.9, 0x3f3f44], ['S', 17.5, 19.1, 0, 2.6, 0, 0.05, 0x2f2f33], ['S', 24.4, 32.6, 3.1, 4.6, 0, 0.06, 0xb5b0a6],
    // the frame of the roof garden
    ['N', 2.6, 23.1, TOP + 2.3, TOP + 2.45, -0.9, -0.75, 0x85878a], ...[0, 1, 2, 3, 4, 5, 6].map((k) => ['N', 2.6 + 3.38 * k, 2.72 + 3.38 * k, TOP, TOP + 2.3, -0.9, -0.76, 0x85878a]),
    ['N', 19.6, 29.7, TOP + 2.05, TOP + 2.2, -4.5, -0.95, 0x3a3b3d], ['N', 26.4, 26.52, TOP, TOP + 2.05, -1.1, -0.98, 0x5b5c5e], ['N', 29.5, 29.62, TOP, TOP + 2.05, -1.1, -0.98, 0x5b5c5e],
  ],
  rounds: [['N', 33.05, 0.45, 0.72, 5.75, TOP + 0.8, STEEL], ['S', 15, 1.1, 0.27, 0, 1.2, 0x8a8b8d], ['S', 17.6, 1.1, 0.27, 0, 1.2, 0x8a8b8d]],
  rails: [['N', 0, 34, 5.75, 0.8, 1.42, 'bars', 0xb9bcbe], ['W', 0, 38.2, 5.74, 0.8, 1.42, 'bars', 0xb9bcbe], ['N', 0, 3.4, -0.1, 0.95, 1.85, 'bars', 0x34363a], ['N', 6, 12.4, -0.1, 0.95, 1.85, 'bars', 0x34363a]],
  boards: [
    ...rooms('N', N), ...rooms('W', W), ...rooms('S', B),
    ...[[6.4, 7.5], [7.7, 10.5], [11.4, 14.2], [18.9, 21.4], [25.6, 27.6], [28.2, 30], [30.05, 31.8]].map(([a, z]) => ['N', a, z, 0.6, 3.5, 0.06, 'glass', 0.05]),
    ['N', 22, 24.8, 0, 3.4, 0.06, 'entrance', 0.35], ['S', 11.6, 14.6, 0.1, 2.7, 0.06, 'entrance', 0.12], ['S', 15.4, 17.2, 0, 2.6, 0.06, 'entrance', 0.3], ['S', 19.6, 22.2, 3, 3.6, 0.06, 'vents'],
    ['bladeW', 0, 1.45, 17, 24, 0, 'blade', 0.5], ['bladeE', 0, 1.45, 17, 24, 0, 'blade', 0.5], ['N', 20.5, 23.7, 4.68, 5.68, 1.53, 'canopy', 0.6], ['hang', 0, 1.3, 3.55, 4.55, 0, 'hanging', 0.5],
    ['N', 15.2, 18.2, 0.4, 3.4, 0.06, 'swan'], ['W', 15.1, 15.9, 0, 4.4, 0.08, 'roller'], ['W', 19.2, 21.3, 0, 4.4, 0.08, 'roller'], ['W', 26.5, 28.2, 0, 4.4, 0.08, 'roller'], ['W', 30.2, 33.2, 0, 4.4, 0.08, 'roller'],
    ['S', 19.4, 22.7, 0, 2.6, 0.06, 'service'], ['S', 24.9, 29.6, -0.2, 3, 0.08, 'garage'], ['S', 30.4, 32, 1.3, 2.5, 0.09, 'parking', 0.2],
    ...tiers.flatMap((y) => WX.map((u) => ['W', u - 0.78, u + 0.78, y + 0.36, y + 2 * FH - 0.46, 0.05, 'cross'])),
  ],
  pictures: { blade: [130, 628, blade], canopy: [352, 110, canopy], hanging: [156, 120, hanging], swan: [300, 300, swan], roller: [120, 220, roller], service: [330, 260, service], garage: [376, 256, garage], parking: [176, 132, parking], cross: [94, 288, cross], room: [126, 126, room(0.35)], curtain: [126, 126, room(0.8)], glass: [200, 220, glass], entrance: [250, 300, entrance], vents: [200, 46, vents] },
  street: [['mulberry', 'N', 12.2, 1.6, 0.5], ['mulberry', 'N', 18.5, 1.6, 0.6], ['planter', 'S', 3, 1.2], ['planter', 'S', 6.5, 1.2]],
  glows: [['N', 23.4, 1.3, 3.2, 3, 2.2, 1.2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_20': { 22642: hotel } };
