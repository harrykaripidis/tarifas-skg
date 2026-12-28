// Whose fault it is when the cabs of two players run into each other. The city decides (server/city.ts), from where it knows both of them to have been in the last seconds: so both pages hear the same, and neither can say about itself that it was the victim.
// Whoever is to blame loses stars, and with a passenger also tip as in any crash (`blamed` in fares.js). The other one loses nothing, and where nobody can tell, neither does.
import { lightState } from './nav.js';

const SLOW = 1.6; // m/s: below this a cab stands
const LONG = 2.5, SIDE = 1.2; // seconds in which somebody has cut in or turned, and in which two side by side have come closer
const BESIDE = 1.6, OVER = 1.2; // metres: so far to the side is another lane, and who has moved so far has changed it
const CLOSER = 0.4; // the same for two side by side: less is only how one holds the wheel
const BEHIND = 3; // metres between the middles of two cabs, along the road: from here on one is behind the other, and not next to it
const SAME = Math.cos(Math.PI / 4), BENT = (35 * Math.PI) / 180, CROOKED = Math.cos((25 * Math.PI) / 180);
const ENDS = 8; // metres from the end of a street in which it says nothing on which side one drives: that is the junction
const WRONG = 0.5; // metres on the left of the line between the two directions
const NEAR = 14; // metres to the middle of the street that a cab is in
const RED = 5; // seconds: who has passed a red light so long ago has left the junction
const GRACE = 0.5; // seconds after it has turned red: two clocks do not agree to the tenth
export const KEEP = RED + 0.5; // how long the city remembers where somebody was, in seconds

const turn = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const large = (e) => e.cls < 4; // a street through the town, and not one that only people who live there take
const course = (p) => (p.v < 0 ? p.h + Math.PI : p.h); // where it moves to, also backwards

/** Which street each place of a trail is in, of those that lead where the cab goes: at a junction the nearest one may be the one that it crosses. right: metres to the right of the middle of it, s: metres since the beginning of it, both as the cab drives. */
function along(nav, trail) {
  let deck;
  return trail.filter((_, k) => (trail.length - k) % 2).map((p) => { // every second one, up to the last: five looks a second are enough, and cost half
    const c = Math.cos(course(p)), s = Math.sin(course(p)), who = { x: p.x, z: p.z, h: p.h, deck };
    if (nav.decks) deck = nav.decks.follow(who);
    const on = nav.under(who, NEAR, (e) => {
      const { dx, dz } = nearest(e, p.x, p.z);
      return e.cls < 6 && Math.abs(dx * c + dz * s) > SAME;
    });
    if (!on) return { p, e: null };
    const { e } = on, { dx, dz, at } = nearest(e, p.x, p.z), dir = dx * c + dz * s > 0 ? 1 : -1;
    return { p, e, dir, s: dir > 0 ? at : e.len - at, right: ((p.z - on.z) * dx - (p.x - on.x) * dz) * dir, straight: Math.abs(dx * c + dz * s) > CROOKED };
  });
}
/** The direction of a street at its nearest point to x, z, and how far along it that is. */
function nearest({ pts, cum }, x, z) {
  let best = null, d = Infinity;
  for (let k = 1; k < pts.length; k++) {
    const [ax, az] = pts[k - 1], l = cum[k] - cum[k - 1] || 1, dx = (pts[k][0] - ax) / l, dz = (pts[k][1] - az) / l, t = Math.min(Math.max((x - ax) * dx + (z - az) * dz, 0), l), far = Math.hypot(ax + dx * t - x, az + dz * t - z);
    if (far < d) (d = far), (best = { dx, dz, at: cum[k - 1] + t });
  }
  return best;
}
const since = (way, secs) => way.filter((w) => w.p.t >= way.at(-1).p.t - secs * 1000);
/** Metres that a cab has moved to the right in its street. What changes from one street to the next is not its doing. */
function moved(way, secs) {
  const w = since(way, secs);
  let sum = 0;
  for (let k = 1; k < w.length; k++) if (w[k].e && w[k].e === w[k - 1].e && w[k].dir === w[k - 1].dir) sum += w[k].right - w[k - 1].right;
  return sum;
}
/** Has it come out of another lane, in front of one that kept to its own? off: metres that the other one is to the right of it now. */
function cut(us, them, off) {
  const by = moved(us, LONG), theirs = moved(them, LONG), before = off + by - theirs;
  return Math.abs(by) > OVER && Math.abs(theirs) < Math.abs(by) / 2 && by * before > 0 && Math.abs(before) > BESIDE && Math.abs(before) > Math.abs(off) + OVER / 2;
}
function red(way) {
  const w = since(way, RED);
  for (let k = 1; k < w.length; k++) {
    const a = w[k - 1], b = w[k], stop = a.e?.stop?.[a.dir];
    if (!stop || a.s >= stop.s || (b.e === a.e && b.s < stop.s)) continue;
    const t = b.p.t / 1000, shut = (ph) => lightState(stop.cl, ph, t) === 2 && lightState(stop.cl, ph, t - GRACE) === 2;
    if ((stop.lights || [stop.ph]).every(shut)) return true; // with an arrow for each lane we do not know which was theirs
  }
  return false;
}
/** What somebody did wrong, and how much that weighs against what the other one did: [2, 'red'], or [0]. */
function wrong(nav, way) {
  const { p, e, dir, s, right, straight } = way.at(-1);
  if (red(way)) return [2, 'red'];
  if (p.v < -SLOW) return [2, 'back'];
  if (nav.offRoad(p.x, p.z)) return [2, 'kerb'];
  if (e && Math.min(s, e.len - s) > ENDS && e.contra === null && !nav.shut?.off(e) && (e.one ? dir < 0 : right - ((e.fwd[0] - e.bwd[0]) / 2) * dir < -WRONG)) return [2, 'wrong'];
  const w = since(way, LONG), bent = Math.abs(turn(course(p) - course(w[0].p))) > BENT && !w.every((o) => o.e === e && o.straight);
  return bent || !straight ? [1, 'turn'] : [0];
}

/** Two cabs that have just met. a, b: the trail of each, [{ t, x, z, h, v }], the oldest first and the last one just before the crash, t in milliseconds of the city.
    share: how much of it is the fault of a: 1, 0, or 0.5 where nobody can tell. The rest is that of b. why: what the one who is to blame has done, or 'both'. */
export function blame(nav, a, b) {
  const A = a.at(-1), B = b.at(-1), [wa, wb] = [a, b].map((t) => along(nav, t)), is = (share, why) => ({ share, why });
  const [sa, sb] = [A, B].map((p) => Math.abs(p.v) < SLOW), ca = course(A), cb = course(B), off = (from, to, h) => (to.z - from.z) * Math.cos(h) - (to.x - from.x) * Math.sin(h);
  const same = Math.cos(ca - cb) > SAME;
  if (same || sa || sb) {
    if (cut(wa, wb, off(A, B, ca))) return is(1, 'cut');
    if (cut(wb, wa, off(B, A, cb))) return is(0, 'cut');
  }
  if (sa !== sb) return sa ? is(0, 'stood') : is(1, 'stood');
  if (same) {
    const ahead = (B.x - A.x) * (Math.cos(ca) + Math.cos(cb)) + (B.z - A.z) * (Math.sin(ca) + Math.sin(cb)), far = ahead / Math.hypot(Math.cos(ca) + Math.cos(cb), Math.sin(ca) + Math.sin(cb));
    if (Math.abs(far) > BEHIND) return is(far > 0 ? 1 : 0, 'behind');
    const to = Math.sign(off(A, B, ca)), x = Math.max(0, moved(wa, SIDE) * to), y = Math.max(0, -moved(wb, SIDE) * to);
    if (x > CLOSER && x > 2 * y) return is(1, 'side');
    if (y > CLOSER && y > 2 * x) return is(0, 'side');
  }
  const [[x, why], [y, whose]] = [wa, wb].map((w) => wrong(nav, w));
  if (x !== y) return x > y ? is(1, why) : is(0, whose);
  const [ea, eb] = [wa, wb].map((w) => w.at(-1).e), lit = (w) => since(w, RED).some((o) => o.e?.stop?.[o.dir]);
  if (!same && !x && ea && eb && ea !== eb && Math.abs(Math.cos(ca - cb)) < SAME && large(ea) !== large(eb) && !lit(wa) && !lit(wb)) return is(large(ea) ? 0 : 1, 'yield');
  return is(0.5, 'both');
}
