// The bus stops of Thessaloniki, for GROUND.stop (src/world/stops.js): a light blue pipe with an arm at its top, and one plate that hangs from it. Seen on 14 photos of 2017 to 2026.
const BLUE = 0x2b7fd4, FRAME = 0x2468b4, SANS = '"Helvetica Neue", Arial, sans-serif', INK = '#1c2a44', PAPER = '#f1f2ee', CELL = '#2466b8', FAINT = '#a3abb8';
const W = 254, H = 146; // of the plate in the picture
const WIDE = 0.34, TALL = 0.195; // half of it, in metres

export const stop = {
  /** Pixels that one takes there, with the gap below it. */
  high: H + 2,
  /** The shelter's roof is one arch, from the back to the kerb, [metres from the kerb's side, height], and nothing is written on it. */
  arch: [[0.85, 2.3], [0.52, 2.48], [0.08, 2.55], [-0.36, 2.48], [-0.7, 2.3]],
  /** at(u, v, h): a place as whoever stands on the road before the stop has it: to the right, away from the road, up. The plate looks at who comes along the street. */
  pole(P, plain, at, r, f, sign) {
    const n = 6, R = 0.055, end = (h) => Array.from({ length: n }, (_, k) => at(R * Math.cos((k * 2 * Math.PI) / n), R * Math.sin((k * 2 * Math.PI) / n), h)), low = end(-0.2), top = end(3.12);
    for (let k = 0; k < n; k++) {
      const a = ((k + 0.5) * 2 * Math.PI) / n, c = Math.cos(a), s = Math.sin(a), o = (k + 1) % n;
      P.quad(low[o], low[k], top[k], top[o], [r[0] * c + f[0] * s, 0, r[1] * c + f[1] * s], plain, BLUE);
    }
    const mid = R + 0.06 + WIDE;
    P.box(at(0, mid - 0.02, 3), r, f, 0.014, WIDE + 0.06, 0.028, plain, BLUE);
    for (const v of [-0.2, 0.2]) P.box(at(0, mid + v, 2.93), r, f, 0.008, 0.012, 0.07, plain, FRAME);
    P.box(at(0, mid, 2.93 - 2 * TALL - 0.036), r, f, 0.014, WIDE + 0.018, 2 * TALL + 0.036, plain, FRAME);
    for (const s of [1, -1]) sign(s * 0.017, mid, 2.912 - TALL, WIDE, TALL, [-f[0] * s, -f[1] * s]);
  },
  /** The company's round mark, the name in black, and each line's number in white on blue with where it goes in small print beside it, which nobody reads from a car. */
  plate(g, u, v, name, lines) {
    g.fillStyle = PAPER, g.fillRect(u, v, W, H);
    g.textAlign = 'center', g.textBaseline = 'middle';
    g.strokeStyle = CELL, g.lineWidth = 3.5, g.beginPath(), g.arc(u + 27, v + 27, 19, 0, 7), g.stroke();
    g.fillStyle = CELL, g.font = `700 12.5px ${SANS}`, g.fillText('ΟΑΣΘ', u + 27, v + 28, 32);
    g.fillStyle = FAINT;
    for (let k = 0; k < 5; k++) g.fillRect(u + 9, v + 62 + k * 16, 24 + ((k * 7) % 13), 3);
    const words = (name || 'ΣΤΑΣΗ').toLocaleUpperCase('el').normalize('NFD').replace(/\u0301/g, '').split(' '), left = 56, room = W - left - 8, mid = u + left + room / 2;
    let rows = [words.join(' ')];
    g.fillStyle = INK, g.font = `700 27px ${SANS}`;
    if (words.length > 1 && g.measureText(rows[0]).width > room * 1.12) {
      const long = (k) => Math.max(words.slice(0, k).join(' ').length, words.slice(k).join(' ').length), cut = words.map((_, k) => k).slice(1).sort((a, b) => long(a) - long(b))[0];
      rows = [words.slice(0, cut).join(' '), words.slice(cut).join(' ')];
      g.font = `700 21px ${SANS}`;
    }
    rows.forEach((t, k) => g.fillText(t, mid, v + 26 + (k - (rows.length - 1) / 2) * 22, room));
    const some = lines.slice(0, 16), cols = some.length > 8 ? 4 : some.length > 4 ? 2 : 1, each = Math.max(2, Math.ceil(some.length / cols)), w = room / cols, h = Math.min(30, 90 / each);
    some.forEach((l, k) => {
      const x = u + left + Math.floor(k / each) * w, y = v + 51 + (k % each) * h, c = cols > 2 ? w - 3 : 48;
      g.fillStyle = CELL, g.fillRect(x, y, c, h - 2.5);
      g.fillStyle = '#ffffff', g.font = `700 ${Math.min(24, h * 0.86)}px ${SANS}`, g.fillText(l.replace('*', ''), x + c / 2, y + h / 2 - 0.5, c - 5);
      g.fillStyle = FAINT;
      if (cols < 3) g.fillRect(x + c + 6, y + h / 2 - 3, (w - c - 14) * (0.62 + ((k * 5) % 4) / 10), 3);
    });
  },
};
