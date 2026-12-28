// What the portraits of all corners draw with.
import { type } from '../../../world/letters.js';

/** Layers of the wall shader for a pane: see portrait.js. */
export const SHOP = 7, BIG = 21, DOOR = 22, WINDOW = 2;
/** What stands behind it: as ROOM in rooms.js has them. */
export const BAKERY = 2, CAFE = 3, CLOTHES = 8, SMALL = 11, MARKET = 14, OFFICE = 15, PHARMACY = 1;

export const ground = (g, w, h, col) => ((g.fillStyle = col), g.fillRect(0, 0, w, h));
/** Words in the middle of a place, no wider than it. */
export const says = (g, text, x, y, wide, face, size, col, weight = 700) => ((g.font = type(face, size, weight)), (g.fillStyle = col), (g.textAlign = 'center'), (g.textBaseline = 'middle'), g.fillText(text, x, y, wide));
export const plate = (w, h, back, lines) => [w, h, (g) => { ground(g, w, h, back); for (const [text, y, face, size, col] of lines) says(g, text, w / 2, h * y, w * 0.92, face, size, col); }];

/** Panes with pale film on them, and a notice. */
export const film = (bars, col, note) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, col), f.addColorStop(1, '#6f7f7a'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = 'rgba(255,255,255,.16)'), g.beginPath(), g.moveTo(w * 0.1, h), g.lineTo(w * 0.32, 0), g.lineTo(w * 0.45, 0), g.lineTo(w * 0.23, h), g.fill();
  if (note) (g.fillStyle = '#eef4f2'), g.fillRect(w * 0.2, h * 0.3, w * 0.07, h * 0.2), (g.fillStyle = note), g.fillRect(w * 0.2, h * 0.3, w * 0.07, h * 0.06);
  (g.fillStyle = '#26282a'); for (let k = 0; k <= bars; k++) g.fillRect((w * k) / bars - 3, 0, 6, h); g.fillRect(0, 0, w, 4), g.fillRect(0, h - 5, w, 5);
};
