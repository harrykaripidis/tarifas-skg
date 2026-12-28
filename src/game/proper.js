// Proper driving: on the road, and not against the traffic. A passenger who was driven like that adds a quarter of the fare, on a line of its own that no crash cuts.
// Nobody is told so beforehand, and whoever drives over the pavement loses nothing but this.
const NEARLY = 0.95; // of the metres of a ride: nobody is watching for every kerb
const ADDS = 0.25; // of the fare
const EVERY = 2; // metres from one look to the next
const BESIDE = 0.25; // metres past the kerb with the middle of the cab, as in Nav.offRoad
const ENDS = 12; // metres from both ends of a street in which it does not matter which way one goes: that is the junction
const ALONG = 0.8; // cosine: any less and the cab is only crossing it, or turning round

/** What is wrong with where a cab is and where it moves to: 'kerb' (on the pavement, in a square), 'against' (the way it goes in a one-way street), or null. */
export function amiss(nav, cab) {
  const { x, z, h, v } = cab;
  if (nav.offRoad(x, z)) return 'kerb';
  const on = nav.under(cab, 25, (e) => e.cls < 6), { e, d, s } = on || {};
  if (!on || !e.one || e.contra !== null || d > e.hw + BESIDE || Math.min(s, e.len - s) < ENDS) return null; // contra: buses come the other way there, and who can tell their lane from the rest
  const [, , dx, dz] = nav.at(e, s), way = (Math.cos(h) * dx + Math.sin(h) * dz) * (v < 0 ? -1 : 1);
  return way < -ALONG && !nav.shut.off(e) ? 'against' : null; // where a street is closed, a policeman may have sent them back
}
/** The cab has moved on by so many metres with a passenger. R.kerb and R.against: how many of all these were not as they should be. */
export function drove(R, metres, cab, nav) {
  R.unseen = (R.unseen || 0) + metres;
  if (R.unseen < EVERY) return;
  const what = amiss(nav, cab);
  if (what) R[what] = (R[what] || 0) + R.unseen;
  R.unseen = 0;
}
/** Euros on top of the fare. */
export const adds = ({ km, kerb = 0, against = 0 }, fare) => (kerb + against <= km * 1000 * (1 - NEARLY) ? Math.round(fare * ADDS * 10) / 10 : 0);
