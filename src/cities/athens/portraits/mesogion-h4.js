// Μεσογείων at the Βασιλίσσης Σοφίας end: the cream villa below the towers. Measured on Mapillary 184628494028214 (May 2022), 488388652772599, 123135070262863 and 3062698817391617 (December 2021).
// The photographs stand some 5 m too far along the avenue: the villa is as wide as the map has it, so the map's ring is kept and what they show is moved along by that much.
// The ring is only built up to the terraces; the storey above is a cross, narrower than the ring, and therefore made of boxes.
import { ground, says } from './draw.js';

const AT = [2222, -994];
const CREAM = 0xd6ccb7, MARBLE = 0xe6e2da, WHITE = 0xeeebe3, PINK = 0xab9a8c, IRON = 0x929c94, LAWN = 0x5d6b3c, PATH = 0xcbc6ba;
const DEEP = 20.4, LONG = 14.87, TERRACE = 8.4, EAVES = 12.1;

/** White window of three lights; shut: how much of it the roller shutter covers; bars: with the low iron grille before it. */
const lights = (shut, bars) => (g, w, h) => {
  ground(g, w, h, '#e9e7e0'); const top = h * shut;
  (g.fillStyle = '#d5d0c4'), g.fillRect(w * 0.04, 0, w * 0.92, top); (g.fillStyle = '#aca798'); for (let y = 4; y < top; y += 7) g.fillRect(w * 0.04, y, w * 0.92, 2);
  for (const [x, a] of [[0.07, 0.22], [0.36, 0.28], [0.71, 0.22]]) {
    const f = g.createLinearGradient(0, top, w * 0.5, h); f.addColorStop(0, '#59636a'), f.addColorStop(0.5, '#343b40'), f.addColorStop(1, '#22272a');
    (g.fillStyle = f), g.fillRect(w * x, top + h * 0.03, w * a, h * 0.94 - top);
  }
  if (!bars) return;
  (g.strokeStyle = '#6d736f'), (g.lineWidth = 3); const y = h * 0.83, b = w / 5;
  g.beginPath(); for (const q of [y, y + h * 0.04, h - 3]) g.moveTo(0, q), g.lineTo(w, q);
  for (let k = 0; k < 5; k++) g.moveTo(k * b, y + h * 0.04), g.lineTo(k * b + b, h), g.moveTo(k * b + b, y + h * 0.04), g.lineTo(k * b, h), g.moveTo(k * b, y), g.lineTo(k * b, h);
  g.stroke();
};
function upper(g, w, h) {
  ground(g, w, h, '#e9e7e0'); (g.fillStyle = '#6f8494'), g.fillRect(w * 0.06, h * 0.05, w * 0.88, h * 0.25);
  for (const [x, a] of [[0.06, 0.2], [0.33, 0.34], [0.74, 0.2]]) (g.fillStyle = '#4c5b69'), g.fillRect(w * x, h * 0.37, w * a, h * 0.59);
}
function door(g, w, h) {
  ground(g, w, h, '#8f9d98'); (g.fillStyle = '#2c3231'), g.fillRect(w * 0.55, h * 0.03, w * 0.41, h * 0.95), g.fillRect(w * 0.09, h * 0.06, w * 0.36, h * 0.6);
  (g.strokeStyle = '#a9b5b0'), (g.lineWidth = 3), g.beginPath(); for (let k = 0; k < 4; k++) { const y = h * (0.06 + 0.15 * k); g.moveTo(w * 0.09, y), g.lineTo(w * 0.45, y + h * 0.15), g.moveTo(w * 0.45, y), g.lineTo(w * 0.09, y + h * 0.15); } g.stroke();
}
function fan(g, w, h) {
  ground(g, w, h, '#d6ccb7'); (g.fillStyle = '#e6e2da'), g.beginPath(), g.arc(w / 2, h, w * 0.5, Math.PI, 0), g.fill(); (g.fillStyle = '#3a4242'), g.beginPath(), g.arc(w / 2, h, w * 0.43, Math.PI, 0), g.fill();
  (g.strokeStyle = '#a3ada8'), (g.lineWidth = 3), g.beginPath(); for (let k = 1; k < 8; k++) g.moveTo(w / 2, h), g.lineTo(w / 2 - Math.cos((k * Math.PI) / 8) * w * 0.43, h - Math.sin((k * Math.PI) / 8) * w * 0.43); g.stroke();
  g.beginPath(), g.arc(w / 2, h, w * 0.22, Math.PI, 0), g.stroke();
}
function sign(g, w, h) {
  ground(g, w, h, '#d6ccb7'); (g.strokeStyle = '#23262b'), (g.lineWidth = 7), g.beginPath(), g.moveTo(4, h * 0.72), g.quadraticCurveTo(w * 0.15, -h * 0.1, w * 0.3, h * 0.42), g.moveTo(w * 0.05, h * 0.68), g.quadraticCurveTo(w * 0.16, h * 1.05, w * 0.27, h * 0.5), g.stroke();
  (g.fillStyle = '#2f74b8'), g.beginPath(), g.arc(w * 0.165, h * 0.52, h * 0.24, 0, 7), g.fill(), (g.fillStyle = '#14202e'), g.beginPath(), g.arc(w * 0.165, h * 0.52, h * 0.1, 0, 7), g.fill();
  says(g, 'ΟΦΘΑΛΜΟΛΟΓΙΚΟ', w * 0.65, h * 0.32, w * 0.66, 'plain', h * 0.34, '#23262b', 800), says(g, 'ΑΘΗΝΩΝ', w * 0.8, h * 0.72, w * 0.36, 'plain', h * 0.34, '#23262b', 800);
}
function cellar(g, w, h) {
  ground(g, w, h, '#4a4c4a'); (g.fillStyle = '#b9b5aa'); for (let k = 0; k <= 9; k++) g.fillRect((w * k) / 9 - 2, 0, 4, h); for (const y of [0, 0.33, 0.66, 0.97]) g.fillRect(0, h * y, w, 4);
}

/** Marble surround of an opening u0..u1, y0..y1. */
const surround = (f, u0, u1, y0, y1) => [[f, u0 - 0.27, u0, y0 - 0.1, y1 + 0.27, 0, 0.1, MARBLE], [f, u1, u1 + 0.27, y0 - 0.1, y1 + 0.27, 0, 0.1, MARBLE], [f, u0, u1, y1, y1 + 0.27, 0, 0.1, MARBLE], [f, u0 - 0.35, u1 + 0.35, y0 - 0.22, y0 - 0.1, 0, 0.18, MARBLE]];
/** Pergola over one terrace: a, z its outer and inner end, out the way that is outwards. */
const pergola = (outer, inner, out) => {
  const span = (p, q) => [Math.min(p, q), Math.max(p, q)], post = span(outer - out * 0.02, outer - out * 0.85);
  return [
    ['F', ...post, TERRACE, 11.35, -0.85, -0.02, CREAM], ['F', ...span(outer + out * 0.7, inner), 11.35, 11.55, -0.5, -0.32, WHITE], ['F', ...span(outer - out * 0.35, outer - out * 0.53), 11.35, 11.53, -3.8, 0.5, WHITE],
    ...[0, 1, 2, 3, 4, 5, 6].map((k) => ['F', ...span(outer + out * 0.7, outer - out * 1.3), 11.56, 11.68, -3.5 + 0.52 * k, -3.4 + 0.52 * k, WHITE]),
  ];
};
const side = [4.8, 8.6, 12.4, 16.2];

const villa = {
  // the game puts a parapet of 0.9 m on the ring: its top, not the roof, is the edge of the terraces
  name: 'mesogion-h4 villa', at: AT, seed: 26613, levels: 2, gf: 3.9, fh: 3.6, back: 0, first: 9, paint: CREAM, slab: [0.2, MARBLE],
  ring: [[17.4, -5.3, 2], [7.5, 5.9, 1], [-8.0, -7.7, 1], [1.9, -18.8, 2]],
  frames: { B: { wall: 0 }, G: { wall: 1 }, F: { wall: 2 }, L: { wall: 3 } },
  storeys: { 0: [[14.95, 'blind']], 1: [[20.62, 'blind']], 2: [[14.87, 'blind']], 3: [[20.6, 'blind']] },
  plain: ['B', 'G', 'F', 'L'].map((f) => [f, 0, null, -0.8, 3.9, 0, 0xcdc3af]),
  boxes: [
    // the wall of the game is patterned stone, the villa is smooth plaster like the storey above
    ['F', 0, LONG, -0.5, TERRACE + 0.04, 0, 0.03, CREAM], ['G', 0, 20.6, -0.5, TERRACE + 0.04, 0, 0.03, CREAM], ['L', 0, 20.6, -0.5, TERRACE + 0.04, 0, 0.03, CREAM],
    ['F', 0, LONG, 7.4, EAVES, -DEEP, -3.8, CREAM], ['F', 4.65, 10.25, 7.4, EAVES, -3.8, 0, CREAM],
    ['F', -0.55, LONG + 0.55, EAVES, EAVES + 0.35, -DEEP - 0.5, -3.3, WHITE], ['F', -0.25, LONG + 0.25, EAVES + 0.35, EAVES + 0.9, -DEEP - 0.2, -3.55, CREAM],
    ['F', 4.1, 10.8, EAVES, EAVES + 0.35, -3.3, 0.55, WHITE], ['F', 4.4, 10.5, EAVES + 0.35, EAVES + 0.9, -3.55, 0.25, CREAM],
    ['F', 0.95, 4.6, TERRACE, TERRACE + 0.5, -0.5, -0.15, 0x5c6b45], ['F', 10.3, 13.95, TERRACE, TERRACE + 0.5, -0.5, -0.15, 0x5c6b45],
    ...pergola(0, 4.65, -1), ...pergola(LONG, 10.25, 1),
    ['F', 0, LONG, 2.95, 3.1, 0, 0.06, 0xd9d0be],
    ...surround('F', 6.4, 8.5, 3.95, 7.4), ...surround('F', 10.9, 13, 3.95, 7.4), ...surround('F', 6.45, 8.45, 9, 11.4),
    ...side.flatMap((u) => surround('G', u - 0.8, u + 0.8, 3.95, 6.9)),
    ['F', 0.95, 1.35, 2, 5.4, 0, 0.3, MARBLE], ['F', 2.85, 3.25, 2, 5.4, 0, 0.3, MARBLE], ['F', 0.85, 3.35, 5.4, 5.85, 0, 0.38, MARBLE], ['F', 0.7, 3.5, 5.85, 6, 0, 0.55, MARBLE],
    ['F', 0.7, 3.6, -0.3, 2, 0, 1.3, MARBLE], ...[0, 1, 2, 3, 4, 5].map((k) => ['F', 0.7, 3.6, -0.3, 1.71 - 0.29 * k, 1.3 + 0.32 * k, 1.62 + 0.32 * k, MARBLE]), ['F', 3.6, 3.85, -0.3, 2.5, 0, 1.6, WHITE], ['F', 3.6, 3.85, -0.3, 1.5, 1.6, 3.2, WHITE],
    // garden of the front: lawn, the way to the door and the one along the house
    ['F', 3.9, 14.9, -0.3, 0.06, 0, 5.85, LAWN], ['F', 0, 3.9, -0.3, 0.05, 0, 6.2, PATH], ['F', 14.9, 17.2, -0.3, 0.06, -20, 5.85, LAWN], ['F', 17.2, 19.4, -0.3, 0.05, -20, 6.1, PATH], ['F', 19.4, 31.2, -0.3, 0.06, -20, 5.85, LAWN],
    // the wall that climbs in steps from the gate to the house
    ['F', -0.35, -0.02, -0.3, 2.5, 4.2, 6.25, 0xd0c3b1], ['F', -0.35, -0.02, -0.3, 2.85, 2.1, 4.2, 0xd0c3b1], ['F', -0.35, -0.02, -0.3, 3.2, 0, 2.1, 0xd0c3b1],
    ['F', -0.45, 0.08, 2.5, 2.62, 4.2, 6.35, MARBLE], ['F', -0.45, 0.08, 2.85, 2.97, 2.1, 4.3, MARBLE], ['F', -0.45, 0.08, 3.2, 3.32, 0, 2.2, MARBLE],
    ['F', -0.02, 0.6, -0.3, 2.5, 5.95, 6.25, PINK],
    ['F', 3.4, 17, -0.3, 0.85, 5.9, 6.2, PINK], ['F', 19.6, 22.3, -0.3, 0.85, 5.9, 6.2, PINK], ['F', 22.3, 31.3, -0.3, 2.25, 5.9, 6.2, PINK], ['F', 22.2, 31.4, 2.25, 2.4, 5.82, 6.28, 0xbcaea1],
    ['F', 16.95, 17.07, 0, 3.15, 5.98, 6.12, IRON], ['F', 19.53, 19.65, 0, 3.15, 5.98, 6.12, IRON], ['F', 17.07, 19.53, 0.05, 0.9, 6.02, 6.08, IRON],
    ['G', -6.2, 27, -0.3, 2.2, 16.1, 16.4, PINK], ['G', -6.28, 27.05, 2.2, 2.45, 16, 16.5, 0xb3a598],
  ],
  rails: [
    ['F', 3.4, 22.3, 0.85, 1.8, 6.05, 'bars', IRON], ['F', 3.4, 22.3, 2.65, 0.45, 6.05, 'ornate', IRON], ['F', 0.7, 2.1, 0.1, 2.7, 6.05, 'bars', IRON],
    ['F', 0.85, 4.65, TERRACE, 0.75, -0.1, 'ornate', IRON], ['F', 10.25, 14, TERRACE, 0.75, -0.1, 'ornate', IRON], ['G', 0.85, 3.8, TERRACE, 0.75, -0.1, 'ornate', IRON],
  ],
  boards: [
    ['F', 6.4, 8.5, 3.95, 7.4, 0.07, 'mesogion-h4 tall'], ['F', 10.9, 13, 3.95, 7.4, 0.07, 'mesogion-h4 tall'], ['F', 6.45, 8.45, 9, 11.4, 0.07, 'mesogion-h4 upper'],
    ['F', 1.35, 2.85, 2, 5.4, 0.08, 'mesogion-h4 door'], ['F', 1.2, 3, 6, 6.9, 0.07, 'mesogion-h4 fan'], ['F', 0.8, 4.5, 7.05, 7.85, 0.08, 'mesogion-h4 sign'], ['F', 11.3, 12.6, 1.1, 2.8, 0.07, 'mesogion-h4 cellar'], ['F', 6.8, 8.1, 1.1, 2.8, 0.07, 'mesogion-h4 cellar'],
    ...side.map((u) => ['G', u - 0.8, u + 0.8, 3.95, 6.9, 0.07, 'mesogion-h4 tall']), ...side.slice(1).map((u) => ['G', u - 0.8, u + 0.8, 9.1, 11.2, 0.07, 'mesogion-h4 upper']),
  ],
  pictures: { 'mesogion-h4 tall': [200, 330, lights(0.24, true)], 'mesogion-h4 upper': [180, 216, upper], 'mesogion-h4 door': [150, 340, door], 'mesogion-h4 fan': [180, 90, fan], 'mesogion-h4 sign': [444, 96, sign], 'mesogion-h4 cellar': [120, 157, cellar] },
  street: [
    ['clear', 'F', 16.6, 7.3, 2, 'tree'], ['clear', 'G', 4.3, 11, 2, 'tree'], ['clear', 'G', 19.1, 6.8, 2, 'tree'], ['clear', 'G', 22.7, 10.8, 2, 'tree'], ...[6, 10, 14, 18].map((u) => ['clear', 'G', u, 18.5, 2.3, 'tree']),
    // what is given from G stands on piece 26_23, which only a corner with a house there may ask for: until then the game keeps its own trees there
    // bushes for the olives and laurels: they are evergreen, and the mulberry of the game stands bare in winter
    ['bush', 'F', 8.4, 3, 2], ['bush', 'F', 14.2, 3, 2], ['cypress', 'F', 4.4, 2.6, 0.45], ['orange', 'F', 16.2, -3, 0.8], ['bush', 'F', 20.8, 1, 1.4], ['bush', 'F', 20.8, -3, 1.4], ['bush', 'F', 21, 4, 1.2],
    ['bush', 'G', 6.5, 10, 3.6], ['bush', 'G', 11, 11, 4.2], ['bush', 'G', 15.5, 10, 4], ['bush', 'G', 3, 13, 2.4], ['bush', 'G', 19, 12, 3], ['cypress', 'G', 21.5, 9, 0.8], ['cypress', 'G', 24, 10, 0.7],
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '26_22': { 26613: villa } };
