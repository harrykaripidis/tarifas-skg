// The next turn as an arrow, and how far it is: on the screen of the GPS (cab/gps-screen.js) and on the sign for who has asked the way (hud.js).

/** «850 μ» or «1,2 χλμ» */
export function far(m) {
  if (m >= 950) return [(Math.round(m / 100) / 10).toLocaleString('el', { maximumFractionDigits: m < 9950 ? 1 : 0 }), 'χλμ'];
  const by = m > 300 ? 50 : 10;
  return [String(Math.max(m < 5 ? 0 : 10, Math.round(m / by) * by)), 'μ'];
}
/** How far round the arrow points, in degrees to the right. */
const ROUND = { turn: 90, slant: 45, sharp: 135, keep: 28, over: 0, under: 0, bridge: 0, back: 180 };
/** The arrow of a turn in a box of s by s pixels round x, y. turn: { kind, side }, or null for straight on. */
export function arrow(g, turn, x, y, s, ink) {
  const kind = turn?.kind ?? 'over', a = ((ROUND[kind] * (turn?.side || 1)) * Math.PI) / 180, w = s * 0.17, u = s / 2;
  g.save();
  g.translate(x, y);
  g.strokeStyle = g.fillStyle = ink;
  g.lineWidth = w;
  g.lineJoin = 'round', g.lineCap = 'butt';
  const head = (px, py, r) => { g.save(), g.translate(px, py), g.rotate(r), g.beginPath(), g.moveTo(-w * 1.35, 0), g.lineTo(0, -w * 1.75), g.lineTo(w * 1.35, 0), g.closePath(), g.fill(), g.restore(); };
  g.beginPath();
  if (kind === 'back') {
    const k = -(turn.side || -1), r = u * 0.42; // back over the left as a rule
    g.moveTo(r * k, u * 0.85), g.lineTo(r * k, -u * 0.2), g.arc(0, -u * 0.2, r, k > 0 ? 0 : Math.PI, k > 0 ? Math.PI : 0, k > 0), g.lineTo(-r * k, u * 0.2), g.stroke();
    head(-r * k, u * 0.18, Math.PI);
  } else if (!a) {
    g.moveTo(0, u * 0.85), g.lineTo(0, -u * 0.4), g.stroke();
    head(0, -u * 0.38, 0);
    if (kind !== 'over') { // down into the underpass, or up the bridge: a line over it or under it
      g.lineWidth = w * 0.7, g.beginPath();
      if (kind === 'under') g.arc(0, u * 0.3, u * 0.72, Math.PI, 0);
      else g.moveTo(-u * 0.75, u * 0.62), g.quadraticCurveTo(-u * 0.3, u * 0.05, 0, u * 0.05), g.quadraticCurveTo(u * 0.3, u * 0.05, u * 0.75, u * 0.62);
      g.stroke();
    }
  } else {
    const k = Math.sign(a), b = Math.abs(a), l = u * (b > 1.8 ? 0.62 : 0.72), x0 = -k * u * (b > 1 ? 0.42 : 0.25), y0 = b > 1.8 ? -u * 0.42 : b > 1 ? -u * 0.2 : 0, ex = x0 + Math.sin(a) * l, ey = y0 - Math.cos(b) * l;
    if (kind === 'keep') g.save(), (g.globalAlpha = 0.35), g.beginPath(), g.moveTo(x0, y0 + w * 0.2), g.lineTo(x0 - Math.sin(a) * l * 1.25, ey - w), g.stroke(), g.restore(), g.beginPath(); // the way not taken
    g.moveTo(x0, u * 0.85), g.lineTo(x0, y0), g.lineTo(ex, ey), g.stroke();
    head(ex, ey, a);
  }
  g.restore();
}
