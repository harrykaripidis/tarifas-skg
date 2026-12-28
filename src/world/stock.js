// What a driver can buy in a piece of the map, for the map that shows all of it (src/ui/atlas.js). tools/atlas.mjs asks for it before the site is built, and it goes by the same rules as those who come out
// of the doors with it (src/street): what that map shows is sold there.
import { cafes, plain } from './cafes.js';
import { hatches } from './grills.js';
import { pies } from './pies.js';

const DOORS = { coffee: (shops) => cafes(shops.filter(plain)), souvlaki: hatches, pie: pies };

/** By kind: [x, z, the name if the shop is really there]. shops: as `fronts` in chunk.worker.js finds them, kiosks: [x, z], both from the corner of the piece, which is at ox, oz. */
export function stock(shops, kiosks, ox, oz) {
  const all = Object.entries(DOORS).map(([kind, doors]) => [kind, shops.flatMap((s) => doors([s]).map(([x, z]) => [ox + x, oz + z, s.name ?? '']))]);
  return Object.fromEntries([...all, ['kiosk', kiosks.map(([x, z]) => [ox + x, oz + z, ''])]]);
}
