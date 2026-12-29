// The garages of the city: a few real workshops, far fewer than petrol stations, and behind the door of each is the same one (ui/garage.js). One drives there: from anywhere else the key and the line in the menu only say where the nearest is.
// The places: tools/garages.mjs. What stands there: world/mechanic.js.
import { means } from './answers.js';
import { metres } from './petrol.js';
import { beside, nearest, plan } from './stations.js';

const STOPS = 1.2; // seconds that a cab stands there before it is asked: at a red light nobody wants to hear of it, but one does not wait for it either
const SLOW = 0.4; // m/s
const ROUND = 1.2; // the way there is so much longer than the straight line, as for the petrol stations

export class Garages {
  /** g: the game. list: the rows of garages-map.js. enter(): opens the page. */
  constructor(g, list, enter) {
    Object.assign(this, { g, enter, all: list.map(plan) });
    this.stands = 0;
    this.asked = this.told = null; // the question, and the garage where they have had it: not again until they have driven off
  }
  /** The one before which the cab stands, or nothing. */
  get here() {
    const { car } = this.g, { s } = nearest(this.all, car.x, car.z) || {};
    return s && beside(s, car.x, car.z) ? s : null;
  }
  update(dt, playing) {
    const { car, fares, hud } = this.g, s = this.here;
    if (s !== this.told) this.told = null;
    this.stands = s && Math.abs(car.v) < SLOW ? this.stands + dt : 0;
    if (this.asked && !this.stands) this.drop();
    if (!playing || !s || this.told || this.stands < STOPS || hud.full || fares.ride || /boarding|paying|leaving/.test(fares.state) || fares.answers.now) return;
    this.told = s;
    this.asked = fares.answers.ask({ to: 'garage', says: ['Μπαίνω στο γκαράζ', 'Όχι τώρα'], own: true, window: true, silent: 1, hears: means(), give: (i) => ((this.asked = null), i || this.enter()) });
  }
  drop() {
    this.g.fares.answers.drop(this.asked), (this.asked = null);
  }
  /** On the key, or out of the menu. True if they are at one, or if this city has none to drive to: then it opens. Otherwise it says where to go, and a GPS leads there. */
  opens() {
    const { car, hud, nav, map, fares, record } = this.g;
    if (!this.all.length || this.here) return this.asked && this.drop(), true;
    const { s, metres: far } = nearest(this.all, car.x, car.z), street = nav.called(s.x, s.z), leads = map.guide?.free && !fares.ride;
    hud.toast(`Γκαράζ: ${street ? `${street}, ` : ''}${metres(far * ROUND)}${leads ? ' Σας πάει το GPS.' : ' Σταματήστε μπροστά του.'}`, 6);
    if (leads) void map.guide.set(s.x, s.z);
    record.note('garage', { away: Math.round(far) });
    return false;
  }
}
