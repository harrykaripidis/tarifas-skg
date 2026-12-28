// Λακωνίας with Παύλη Αλέξη: the white house with the steps, and the ochre one that shares its plot on the map. Mapillary 502047491269113, 1158750028231035, 639752830648918, 503956617764692, 160102749702587, 144141641416603 and 643454250269403 (January 2022).
// The ochre half has no name on its awning and panes: the photographs read «no sé» there, but the portrait of 28_19/23086 already carries that name.
import { ground } from './draw.js';

const AT = [2514, -1793];
const WHITE = 0xf8f6f1, PINK = 0xdcc3bd, FOOT = 0x75675a, OCHRE = 0xcdb072, BRICK = 0xb06a50, CLOUD = 0xcfc7a8, IRON = 0x2b2826, MARBLE = 0xc9c7c2, TILE = 0x9c4a35;

const shutter = (g, w, h) => {
  ground(g, w, h, '#d9d6ce'), (g.fillStyle = '#251a16'), g.fillRect(5, 5, w - 10, h - 10);
  for (let k = 0; k < 4; k++) { const x = 5 + (k * (w - 10)) / 4, b = (w - 10) / 4; (g.fillStyle = '#120c0a'), g.fillRect(x, 5, 1.5, h - 10); for (let y = h * 0.12; y < h * 0.9; y += 5) if (Math.abs(y - h * 0.5) > 5) g.fillRect(x + b * 0.22, y, b * 0.56, 2.2); }
};
const open = (g, w, h) => {
  ground(g, w, h, '#3b2a24'), (g.fillStyle = '#d9d3c6'), g.fillRect(w * 0.22, 6, w * 0.56, h - 12), (g.fillStyle = '#8f8a80'); for (let x = w * 0.25; x < w * 0.76; x += 7) g.fillRect(x, 10, 2, h - 20);
  (g.fillStyle = '#4a362e'), g.fillRect(w * 0.48, 6, w * 0.04, h - 12), (g.fillStyle = '#241814'); for (const x of [0.04, 0.82]) for (let y = 10; y < h - 8; y += 6) g.fillRect(w * x, y, w * 0.14, 2.5);
};
const iron = (g, w, h) => {
  ground(g, w, h, '#1f1c1b'), (g.fillStyle = '#34322f'), g.fillRect(w * 0.12, h * 0.05, w * 0.76, h * 0.7), (g.strokeStyle = '#0d0c0b'), (g.lineWidth = 3);
  g.beginPath(), g.moveTo(w / 2, h * 0.05), g.lineTo(w / 2, h * 0.75); for (const y of [0.18, 0.33, 0.48, 0.62]) for (const s of [-1, 1]) g.moveTo(w / 2, h * (y + 0.09)), g.quadraticCurveTo(w * (0.5 + s * 0.12), h * y, w * (0.5 + s * 0.24), h * y), g.moveTo(w * (0.5 + s * 0.24) + 8, h * y), g.arc(w * (0.5 + s * 0.24), h * y, 8, 0, 7); g.stroke();
};
const frosted = (g, w, h) => { ground(g, w, h, '#5a5f59'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#b0cbc1'), f.addColorStop(1, '#8aaba2'), (g.fillStyle = f), g.fillRect(4, 4, w - 8, h - 8); };
const bars = (g, w, h) => { ground(g, w, h, '#2e2a27'), (g.fillStyle = '#0c0b0b'); for (let x = 2; x < w; x += 11) g.fillRect(x, 0, 4, h); for (const y of [0, 0.5, 0.95]) g.fillRect(0, h * y, w, 7); };
const blue = (g, w, h) => { ground(g, w, h, '#1f2756'), (g.fillStyle = '#141938'); for (let x = 0; x < w; x += 12) g.fillRect(x, 0, 3, h); g.fillRect(w / 2 - 3, 0, 6, h), g.fillRect(0, h * 0.5, w, 5); };
const loggia = (g, w, h) => { ground(g, w, h, '#4a3a30'), (g.fillStyle = '#231e1b'); for (const x of [0.08, 0.55]) g.fillRect(w * x, h * 0.12, w * 0.36, h * 0.88); };
const roller = (g, w, h) => { ground(g, w, h, '#9a8a62'), (g.fillStyle = '#54423a'), g.fillRect(5, 5, w - 10, h - 10), (g.fillStyle = '#3d2f29'); for (let y = 9; y < h - 6; y += 5) g.fillRect(5, y, w - 10, 1.6); };
const pale = (g, w, h) => { ground(g, w, h, '#4b3a35'), (g.fillStyle = '#cdd2d6'), g.fillRect(6, 6, w / 2 - 9, h - 12), g.fillRect(w / 2 + 3, 6, w / 2 - 9, h - 12); };

const cooler = (u) => [['E', u, u + 0.8, 2.65, 3.2, 0.03, 0.36, 0xd3d0c8]];
const white = {
  name: 'lakonias-h3 white', at: AT, seed: 23092, levels: 2, gf: 3.9, fh: 3.3, back: 0, first: 9, paint: WHITE, worn: { W: 0.45, S: 0.15, E: 0.05 },
  // the map counts the yard behind the blue gate and the low wing with the stairs as house: both are boxes here, so that they stay low
  ring: [[1.17, -1.9, 2], [13.23, 6.68, 1], [6, 13, 1], [-4.3, 5.8, 1]],
  frames: { N: { wall: 0 }, E: { wall: 1 }, S: { wall: 2 }, W: { wall: 3 }, c1: { wall: 1, from: [-1.03, 0.26], to: [-0.65, 0.83] }, c2: { wall: 1, from: [-0.65, 0.83], to: [0, 1.05] }, e: { wall: 1, from: [2.45, 1.05], to: [2.45, 0] }, l: { wall: 1, from: [5.1, 0], to: [5.1, 1.05] }, r: { wall: 1, from: [9.45, 1.05], to: [9.45, 0] }, s: { wall: 2, from: [9.65, 0], to: [9.65, 1.05] } },
  storeys: { 0: [[14.8, 'blind']], 1: [[9.6, 'blind', { tint: PINK }]], 2: [[6.6, 'blind', { tint: OCHRE }], [12.57, 'blind', { tint: PINK }]], 3: [[2.4, 'blind', { tint: CLOUD }], [9.45, 'blind', { tint: BRICK }]] },
  plain: [['N', 0, null, -0.8, 3.9, 0, WHITE], ['E', 0, null, -0.8, 3.9, 0, WHITE], ['S', 0, 6.6, -0.8, 3.9, 0, OCHRE], ['S', 6.6, null, -0.8, 3.9, 0, WHITE], ['W', 0, 2.4, -0.8, 3.9, 0, CLOUD], ['W', 2.4, null, -0.8, 3.9, 0, OCHRE]],
  panes: [],
  boxes: [
    ['E', 0, 9.6, -0.8, 0.75, 0, 0.04, FOOT], ['S', 6.62, 12.57, -0.8, 0.75, 0, 0.04, FOOT], ['S', 0, 6.6, -0.8, 0.45, 0, 0.05, 0xc4c0ba], ['W', 2.4, 9.42, -0.8, 0.45, 0, 0.05, 0xc4c0ba],
    ['E', 4.2, 6.9, -0.6, 0.2, 0.04, 1.35, MARBLE], ['E', 4.4, 6.6, 0.2, 0.4, 0.04, 0.95, MARBLE], ['E', 4.6, 6.3, 0.4, 0.6, 0.04, 0.55, MARBLE], ['E', 4.5, 6.4, 3.1, 3.3, 0, 0.75, WHITE],
    ...cooler(3.35), ...cooler(6.5), ['E', 1.5, 3, 3.1, 3.2, 0, 0.16, WHITE], ['E', 7.35, 8.75, 3.1, 3.2, 0, 0.16, WHITE], ['S', 7.4, 9.1, 3.1, 3.2, 0, 0.16, WHITE], ['S', 10.6, 12.1, 3.1, 3.2, 0, 0.16, WHITE],
    ['E', 2.5, 5.05, 3.7, 7.2, 0, 0.35, WHITE], ['S', 6.6, 9.6, 3.7, 7.2, 0, 0.3, WHITE],
    ...[[3.6, 3.95], [6.95, 7.35]].flatMap(([a, z]) => [['E', 0, 2.5, a, z, 0, 1.1, WHITE], ['S', 9.6, 12.57, a, z, 0, 1.1, WHITE], ['E', 5.05, 9.5, a, z, 0, 1.1, WHITE]]),
    // the upper storey under its tiles stands back from the terrace
    ['E', 4.6, 9.4, 7.2, 9.8, -6.5, -0.5, 0xe6dccb], ['E', 4.3, 9.6, 9.8, 10.05, -6.8, 0.2, TILE],
    ['N', 0.1, 8, -0.8, 4.6, 0.02, 4.75, WHITE],
    ['E', 9.62, 9.9, -0.8, 3.1, -1, 0, WHITE], ['E', 11, 11.35, -0.8, 3.1, -1, 0, WHITE], ['E', 12.9, 14.5, -0.8, 3.1, -1, 0, WHITE], ['E', 9.62, 14.5, 3.1, 4.7, -1, 0, WHITE], ['E', 12.6, 14.5, 3.7, 4.75, 0, 0.9, WHITE], ['E', 9.9, 14.3, -0.6, 0.2, -0.9, 0.9, MARBLE], ['E', 9.9, 14.3, 0.2, 0.42, -0.9, 0.45, MARBLE],
    ['N', 8, 14.7, -0.8, 2.2, 4.55, 4.75, CLOUD], ['W', -4.8, -4.5, -0.8, 3, -0.4, 0, 0xb3a796], ['W', -4.5, -0.02, -0.8, 2.6, -0.35, -0.2, 0x2b3570],
    ['W', 0.7, 2.2, 2.75, 2.93, 0, 0.5, 0xddd8cc], ['W', 0.9, 2.1, -0.8, 0.12, 0, 0.45, 0xd5d0c6], ['W', 5.5, 6.7, 2.95, 3.1, 0, 0.35, 0xa9a49c], ['W', 5.5, 5.75, -0.8, 2.95, 0, 0.07, 0xa9a49c], ['W', 6.45, 6.7, -0.8, 2.95, 0, 0.07, 0xa9a49c],
    ['W', 6, 10.35, 3.8, 4.55, 0, 0.9, BRICK], ['S', 0, 3, 3.8, 4.55, 0, 0.9, BRICK], ['W', 6, 10.35, 7.1, 7.35, 0, 0.9, CLOUD], ['S', 0, 3, 7.1, 7.35, 0, 0.9, CLOUD], ['W', 5.05, 5.85, 5.9, 6.45, 0.03, 0.38, 0xd9d6cd],
    ['W', 0, 9.44, 7.2, 7.6, -0.2, 0.03, CLOUD], ['S', 0, 6.6, 7.2, 7.6, -0.2, 0.03, 0xc7b27e], ['S', 6.52, 6.62, -0.4, 7, 0, 0.12, 0x8d877c], ['E', 9.42, 9.52, -0.4, 3.6, 0, 0.1, 0xcfcbc2],
  ],
  rounds: [['E', 0, 0, 1.1, 3.6, 3.95, WHITE, -80, 0], ['E', 0, 0, 1.1, 6.95, 7.35, WHITE, -80, 0]],
  rails: [
    ...[3.95, 7.35].flatMap((y) => [['c1', 0, null, y, 0.85, 0, 'ornate', IRON], ['c2', 0, null, y, 0.85, 0, 'ornate', IRON], ['E', 0, 2.45, y, 0.85, 1.05, 'ornate', IRON], ['S', 9.65, 12.57, y, 0.85, 1.05, 'ornate', IRON], ['E', 5.1, 9.45, y, 0.85, 1.05, 'ornate', IRON], ['l', 0, null, y, 0.85, 0, 'ornate', IRON], ['r', 0, null, y, 0.85, 0, 'ornate', IRON], ['e', 0, null, y, 0.85, 0, 'ornate', IRON], ['s', 0, null, y, 0.85, 0, 'ornate', IRON]]),
    ['W', 6.05, 10.3, 4.55, 0.4, 0.85, 'bars', IRON], ['S', 0, 2.95, 4.55, 0.4, 0.85, 'bars', IRON],
  ],
  cloths: [['W', 6.1, 10, 7.05, 1.7, 1.5, 0x969594], ['S', -0.3, 2.9, 7.05, 1.7, 1.5, 0x969594], ['S', 4.2, 5.7, 6.45, 0.6, 0.7, 0x5a4a3e]],
  boards: [
    ['E', 1.65, 2.85, 1.42, 3, 0.05, 'shutter'], ['E', 7.5, 8.6, 1.42, 3, 0.05, 'shutter'], ['S', 7.6, 8.9, 1.42, 3, 0.05, 'shutter'], ['S', 10.8, 12, 1.42, 3, 0.05, 'shutter'], ['E', 4.85, 5.95, 0.6, 3, 0.05, 'iron'],
    ['E', 3.2, 4.4, 4.85, 6.4, 0.39, 'open'], ['S', 7.6, 8.8, 4.85, 6.4, 0.34, 'open'], ['E', 0.7, 1.9, 3.97, 6.3, 0.05, 'open'], ['E', 6.6, 7.9, 3.97, 6.3, 0.05, 'open'], ['S', 10.6, 11.9, 3.97, 6.3, 0.05, 'open'], ['E', 6.4, 7.6, 7.4, 9.5, -0.45, 'open'],
    ['E', 9.9, 11, 0.42, 2.5, -0.3, 'bars'], ['E', 11.35, 12.9, 0.42, 2.5, -0.3, 'bars'], ['E', 13.2, 14.2, 0.42, 2.8, 0.05, 'iron'],
    ['W', 2.9, 5, 0.3, 3.05, 0.06, 'frosted'], ['W', 7.2, 9, 0.3, 3.05, 0.06, 'frosted'], ['W', 5.75, 6.45, 0, 2.95, 0.05, 'frosted'], ['S', 0.5, 2.5, 0.3, 3.05, 0.06, 'frosted'], ['S', 4.1, 5.9, 0.3, 2.9, 0.06, 'frosted'],
    ['W', 1, 2, 0.12, 2.7, 0.05, 'iron'], ['W', -4.5, -0.04, -0.1, 2.58, -0.18, 'blue'], ['W', 0.7, 1.8, 5, 6.2, 0.05, 'roller'], ['W', 3.6, 4.8, 4.9, 6.4, 0.05, 'pale'], ['W', 6.3, 9.2, 4.56, 6.9, 0.05, 'loggia'], ['S', 0.3, 2.8, 4.56, 6.9, 0.05, 'loggia'], ['S', 4.35, 5.55, 5, 6.4, 0.05, 'roller'],
  ],
  pictures: { shutter: [110, 145, shutter], open: [100, 150, open], iron: [100, 218, iron], bars: [120, 160, bars], frosted: [90, 130, frosted], blue: [230, 140, blue], loggia: [120, 100, loggia], roller: [90, 100, roller], pale: [90, 112, pale] },
  street: [['orange', 'W', 2.6, 2.1, 1.1], ['orange', 'W', 6.6, 2.1, 1], ['orange', 'S', 0.6, 2, 0.95], ['orange', 'S', 4, 2, 0.8], ['orange', 'S', 9.6, 2, 0.7], ['mulberry', 'S', 12.3, 2.1, 0.8], ['bollard', 'E', 1.2, 2.2], ['bollard', 'E', 3.4, 2.2], ['bollard', 'W', 1, 2.3], ['bollard', 'W', 4.6, 2.3]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '28_19': { 23092: white } };
