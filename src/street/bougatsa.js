// He who sells bougatsa, in any shop whose sign says so (which ones: world/pies.js). When a driver who has none stops there, at any hour, he comes out with one in open paper, cut and under its sugar,
// or hands it out of the window if the cab stands right at it. What he says and when he comes: game/bougatsa.js, what becomes of it: cab/bougatsa.js. Nobody and nothing stands there before that.
import { sink } from '../actors/gait.js';
import { look } from '../actors/people.js';
import { agrees } from '../game/answers.js';
import { bought } from '../game/bought.js';
import { fed, may, NEAR, REFUSE, SAY, TAKE, THEN, wants, YES } from '../game/bougatsa.js';
import { Kit } from './kit.js';
import { Seller } from './seller.js';
import { apron, brisk, PACE, SEEN } from './souvlaki.js';

const AWAY = NEAR + 6; // metres from the door until a driver who has had an answer there may be asked there again
const HANDS = [0.47, 1.2, -0.5]; // metres before him and above the ground, and how far it leans over to whoever sits in the cab: what he holds with both, as the tray in seller.js

const FILLED = [0xf0d585, 0xf4efdf, 0x7d5a45]; // custard, cheese, mince
/** What he shows: white paper with its edges up, four pieces with custard under sugar and cinnamon, two with cheese and two with mince. It lies at the origin, and he looks towards +x. */
export function parcel() {
  const k = new Kit(), white = [0xf4f2ec, { rough: 0.85 }], odd = (n) => Math.abs((Math.sin(n * 12.9898) * 43758.5453) % 1);
  k.box(0.17, 0.003, 0.3, 0, 0, 0, ...white);
  for (const s of [-1, 1]) k.at(s * 0.098, 0.012, 0, 0, s * 0.75).box(0.036, 0.0025, 0.3, 0, 0, 0, ...white), k.at(0, 0.012, s * 0.163, 0, 0, s * -0.75).box(0.17, 0.0025, 0.036, 0, 0, 0, ...white);
  k.m = null;
  for (let i = 0; i < 8; i++) {
    const x = (i % 2 ? 1 : -1) * 0.034, z = (Math.floor(i / 2) - 1.5) * 0.061;
    k.box(0.06, 0.012, 0.056, x, 0.003, z, 0xb8782e, { rough: 0.8 }).box(0.0585, 0.014, 0.0545, x, 0.013, z, FILLED[Math.max(0, (i >> 1) - 1)], { rough: 0.5 }).box(0.061, 0.007, 0.057, x, 0.026, z, [0xd9a552, 0xcf9440][i % 2], { rough: 0.8 });
    for (let j = 0; i < 4 && j < 5; j++) k.box(0.016 + 0.02 * odd(i * 5 + j), 0.0012, 0.014 + 0.016 * odd(i + j * 9), x + 0.034 * (odd(i * 3 + j) - 0.5), 0.0325, z + 0.032 * (odd(i + j * 4) - 0.5), j ? 0xfbf8f0 : 0x8a4a20, { rough: 1 }); // sugar, and here and there cinnamon
  }
  return k.done();
}
export const bougatsaModels = () => ({ parcel: parcel(), bib: apron(0x6d1f24, 0.24, 0.265) });

/** The same one everywhere, who has eaten his own for forty years. */
export function baker() {
  const who = look();
  who.top.set(0xe9e6dd), who.legs.set(0x2f3036), who.hair.set(0xa5a19a), who.skin.set(0xcf9d78);
  who.size = 0.97, who.kind = [1.1, 0, 0, 0];
  return who;
}

export class Bougatsa extends Seller {
  constructor(street) {
    super(street, { pace: PACE, says: SAY, who: 'Μπουγατσατζής', take: TAKE });
    this.ware = 'bougatsa';
    this.voice = 'miltiadis';
    this.shops = [], this.shop = this.served = null; // those that are near, the one out of which he comes, and where the driver has been answered
  }
  far({ x, z }) { return Math.hypot(x - this.g.car.x, z - this.g.car.z); }
  get offer() { return bought.since('bougatsa', this.g.clock.now) < Infinity ? 'again' : 'bougatsa'; }
  /** A shop that whoever sits in the cab sees coming. */
  get ahead() {
    const { car } = this.g, c = Math.cos(car.h), s = Math.sin(car.h);
    return this.doors('pies', SEEN[1]).find(({ x, z }) => { const dx = x - car.x, dz = z - car.z; return dx * c + dz * s > SEEN[0] && Math.abs(dz * c - dx * s) < SEEN[2]; });
  }
  update(dt, playing) {
    if (this.served && this.far(this.served) > AWAY) this.served = null;
    super.update(dt, playing);
  }
  may() {
    const { fares, clock } = this.g;
    this.wait = 0.4; // that is soon enough
    if (this.served || !this.meant) return false;
    this.shops = this.doors('pies', NEAR);
    return !!this.shops.length && !may({ ...this.here, money: fares.money, since: bought.since('pie', clock.now) });
  }
  come() {
    const found = this.through(this.shops.slice(0, 3)); // as in souvlaki.js
    if (!found) return void (this.wait = 1.2);
    this.shop = found.shop;
    const { things } = this.st, { from: [x, z], way, home } = found, h = Math.atan2(this.shop.nz, this.shop.nx);
    const him = { x, z, h, look: baker(), phase: 0, stride: 0, wave: 0, umbrella: false, v: 0, on: false, way, home };
    him.bib = things.put('bib', x, -50, z, h, { far: 60, s: him.look.size });
    him.parcel = things.put('parcel', x, -50, z, h, { far: 50 });
    this.g.sound.preload([this.offer, 'taste'].flatMap((k) => SAY[k]), this.voice);
    this.pace = brisk(him);
    this.who.push(him), this.g.people.actors.push(him);
    this.hold(him, true);
    this.go('come');
  }
  /** Whether the driver wants one. Whoever says what is to be in it is not asked that again. */
  asks(to, [yes], ask) {
    (this.about = ''), (this.told = null);
    super.asks(to, [yes, REFUSE], ask, YES);
    const { hears } = this.asked;
    this.asked.hears = (text, says) => { const is = !fed(text) && hears(text, says); return is && (this.told = wants(text)), is; };
  }
  /** And what is to be in it: `at` is one of THEN. No answer is the first of the two, for they have said that they want one. */
  which(at) {
    const ask = () => this.say(at);
    this.g.sound.preload(THEN[at][1].flatMap((k) => SAY[k]), this.voice); // what he says next
    (this.about = at), ask();
    this.asked = this.g.fares.answers.ask({ to: 'bougatsa', says: THEN[at][0], silent: 0, window: true, hears: (text) => ((this.told = wants(text)), this.told ? true : fed(text) || agrees(text) === false ? ((this.about = ''), false) : undefined), again: ask, give: (i) => this.answer(i) });
  }
  answer(i, late) {
    if (this.about || !i) {
      const want = this.told || THEN[this.about]?.[1][i];
      this.told = null;
      if (!want || want === 'salty') return this.which(want || 'taste');
      bought.inside = want;
      i = 0;
    }
    this.late = late;
    super.answer(i, late);
    this.served = this.shop;
    if (!bought.slices) bought.call('pie', this.g.clock.now);
  }
  say(what) { super.say(what === 'no' && this.late ? 'late' : what === 'bougatsa_sold' ? bought.inside : what); }
  note(what) { super.note({ ...what, ...(what.yes && { of: bought.inside }) }); }
  /** Nobody counts when he was last there: that depends on where the driver stops. */
  met() {}
  /** Nor does a no to him keep the street seller away for longer. */
  refused() {}
  /** It lies in the cab now. */
  sold() {
    const [him] = this.who;
    this.st.things.drop(him.parcel), (him.parcel = null);
    bought.call('bougatsa', this.g.clock.now);
  }
  /** Back in. */
  leave() {
    if (this.step === 'ask') this.g.fares.answers.drop(this.asked), (this.served = this.shop);
    const [him] = this.who;
    (him.way = [...him.home]), (him.off = true), (this.pace = PACE);
    this.go('go');
  }
  dress(k) {
    const { things } = this.st, c = Math.cos(k.h), s = Math.sin(k.h), z = k.look.size, low = sink(k), [u, y, p] = HANDS;
    if (k.bib) things.set(Object.assign(k.bib, { x: k.x, y: k.y + low * z, z: k.z, h: k.h }));
    if (k.parcel) things.set(Object.assign(k.parcel, { x: k.x + c * u * z, y: k.y + (y + low) * z, z: k.z + s * u * z, h: k.h, p }));
  }
  clear() {
    for (const k of this.who) this.st.things.drop(k.bib), this.st.things.drop(k.parcel);
    super.clear();
  }
}
