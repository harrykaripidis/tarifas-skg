// Where the petrol stations are and how each is laid out: for the page, for the workers that build them (world/station.js) and for tests. No streets, no pictures. The places: tools/fuel.mjs.

export const PUMPS = 6, PAVED = 0.95; // metres from the middle of the pumps to the kerb: on a plot, and on the pavement before a house. As in tools/fuel.mjs
const LANE = 4.8, SHOP = 4, HUT = 2.3; // metres from the middle of the pumps to the shop: a cab fits between; how deep that is at most; and how large a hut is, where there is no room for one
/** What they are called, all of them, what they promise, and their colour. Nobody's brand. */
export const BRAND = { name: 'ΓΚΑΖ', says: 'ΤΩΡΑ ΜΕ ΛΙΓΟΤΕΡΟ ΝΕΡΟ', paint: 0x11515a };
const NARROW = 4.6, LONG = 7; // metres from the middle of the pumps, across and along the street, within which a cab stands at them
const PULLED = 2.9, ALONG = 7; // the same for those on the pavement: from the kerb to the middle of a cab that has pulled in, not of one that drives past. Whoever drives up to the pumps on the pavement stands at them as well, as far as the house

/**
 * Everything that follows from a row in fuel-map.js. at(u, v): a place u metres along the street from the middle of the pumps and v away from the kerb. shop: its box, [u, u, v, v]. post: that with the prices.
 * front: one of the small ones in the middle of the city, two pumps on the pavement and the rest on the ground floor of the house behind (world/garage.js). `deep` is how wide the pavement is there.
 */
export function plan([x, z, h, long, deep, front = 0]) {
  const a = h / 1000, c = Math.cos(a), s = Math.sin(a), kerb = front ? PAVED : PUMPS, back = deep - kerb, room = Math.min(SHOP, back - LANE - 0.2);
  const shop = front ? [-1, 1, back, back + 1] : room > 1.9 ? [-5.6, 5.6, back - 0.2 - room, back - 0.2] : [long / 2 - 0.5 - HUT, long / 2 - 0.5, back - 0.2 - HUT, back - 0.2];
  return { x, z, a, long, deep, back, kerb, front: !!front, pumps: front ? [-1.5, 1.5] : [-2.35, 2.35], shop, hut: !front && room <= 1.9, post: front ? [long / 2 - 0.4, 1.15 - kerb] : [long / 2 - 1.1, -5], at: (u, v) => [x + u * c - v * s, z + u * s + v * c], of: (px, pz) => [(px - x) * c + (pz - z) * s, (pz - z) * c - (px - x) * s] };
}
/** Does a cab stand at the pumps? */
export const beside = (s, x, z) => { const [u, v] = s.of(x, z); return s.front ? Math.abs(u) < ALONG && v < s.back && v > -s.kerb - PULLED : Math.abs(u) < LONG && Math.abs(v) < NARROW; };
/** The nearest one: { s, metres }. */
export const nearest = (list, x, z) => list.map((s) => ({ s, metres: Math.hypot(s.x - x, s.z - z) })).sort((a, b) => a.metres - b.metres)[0];
