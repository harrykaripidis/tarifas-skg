// Only for tests: a map on which the traffic knows already where one can drive on for ever, and how far a bus gets. That is worked out from the map alone, but anew for every Flow, and some tests make twenty of them.
import { Flow } from './flow.js';

/** As a page gets it with the pieces of its map, see `opening` in flow.js. */
export function ready(nav) {
  const f = new Flow(nav, 0), e = nav.edges.find((e) => e?.main);
  f.leads(e, 1), f.reach(e, 1);
  return Object.assign(nav, { open: f.open, far: f.far });
}
