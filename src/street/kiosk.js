// The one who sits in the kiosk (how it stands there: world/kiosk.js). When a driver stops beside it who has no cigars, he comes out from behind it with an open box of three, or holds it out of his hatch if
// the cab stands right at it. What he says and when he comes: game/cigars.js, what becomes of them: cab/smoke.js. Nobody and nothing stands there before that.
import { sink } from '../actors/gait.js';
import { look } from '../actors/people.js';
import { bought } from '../game/bought.js';
import { may, NEAR, REFUSE, SAY, TAKE, YES } from '../game/cigars.js';
import { Kit } from './kit.js';
import { Seller } from './seller.js';

const PACE = 1.7, AWAY = 22, LONG = 9; // m/s; metres from the kiosk until a driver who has had an answer there may be asked there again; seconds that a light has to stay red for him
const ROUND = 2.62, STEP = Math.PI / 4, FRONT = 1; // metres from the middle to where he goes round it, in arcs of so much, and to the wall with the hatch
const HANDS = [0.46, 1.16]; // metres before him and above the ground: where the box is

/** Three cigars in a box of cedar whose lid stands open. He looks towards +x, and so does whoever made it: from the cab one sees into it. */
export function cigarbox(s = 1) {
  const k = new Kit(), wood = 0x9a6534, dark = 0x6d4320, d = 0.15, w = 0.17, o = { rough: 0.6 };
  k.at(0, 0, 0, 0, -0.42, 0, s).box(d, 0.008, w, 0, 0, 0, dark, o).box(0.006, 0.034, w, d / 2, 0, 0, wood, o).box(0.006, 0.034, w, -d / 2, 0, 0, wood, o);
  for (const e of [-1, 1]) k.box(d, 0.034, 0.006, 0, 0, (e * w) / 2, wood, o);
  k.box(d - 0.01, 0.004, w - 0.01, 0, 0.012, 0, 0xe9dfc6, { rough: 0.9 }); // the paper they lie on
  for (const z of [-0.048, 0, 0.048]) k.tube([-0.062, 0.028, z], [0.062, 0.028, z], 0.0125, 0.0125, 0x4f2a13, { rough: 0.75 }, 10).tube([-0.03, 0.028, z], [-0.012, 0.028, z], 0.0132, 0.0132, 0xa3161a, { rough: 0.35 }, 10).tube([-0.024, 0.028, z], [-0.018, 0.028, z], 0.0136, 0.0136, 0xd9b03a, { rough: 0.3 }, 10);
  // the lid leans back towards him, with the picture on its inside
  k.at(-d / 2 * 0.91 * s, (0.034 + 0.03) * s, 0, 0, 0.15, 0, s).box(0.006, d * 0.8, w, 0, 0, 0, wood, o).box(0.002, d * 0.62, w * 0.84, 0.004, d * 0.09, 0, 0xe9dfc6, { rough: 0.7 }).box(0.002, d * 0.16, w * 0.84, 0.0052, d * 0.09, 0, 0xa3161a, { rough: 0.6 }).ball(0.005, d * 0.47, 0, 0.002, 0.022, 0.03, 0xd9b03a, { rough: 0.5 }, 12);
  return k.done();
}

/** As he is painted in his window: grey, in an olive jumper. */
export function keeper() {
  const who = look();
  who.top.set(0x5b6b58), who.legs.set(0x2f3136), who.hair.set(0xc9c4b8), who.skin.set(0xcf9d78);
  who.size = 0.98, who.kind = [1.07, 0, 0, 0];
  return who;
}

export class Kiosk extends Seller {
  constructor(street) {
    super(street, { pace: PACE, says: SAY, who: 'Περιπτεράς', take: TAKE });
    this.ware = 'cigar';
    this.voice = 'miltiadis';
    this.stalls = [], this.stall = this.served = null; // those that are near, the one out of which he comes, and where the driver has been answered
  }
  far({ x, z }) { return Math.hypot(x - this.g.car.x, z - this.g.car.z); }
  get offer() { return bought.called.cigar === undefined ? 'cigar' : 'again'; }
  update(dt, playing) {
    if (this.served && this.far(this.served) > AWAY) this.served = null;
    super.update(dt, playing);
  }
  may() {
    const { fares, clock } = this.g, { ride: R } = fares;
    this.wait = 0.4; // that is soon enough
    if (this.served || R?.repair || R?.quits || !(this.meant || fares.red())) return false; // with a passenger hardly anybody stops at a kiosk, but they do wait at a light beside one
    this.stalls = this.doors('kiosks', NEAR);
    return !!this.stalls.length && !may({ ...this.here, money: fares.money, red: fares.red(), long: fares.red(LONG), met: bought.since('kiosk', clock.now), since: bought.since('kiosked', clock.now) });
  }
  come() {
    const found = this.reach(this.stalls);
    if (!found) return void (this.wait = 1.2);
    this.stall = found.stall;
    const { way: [[x, z], ...way], home } = found, { things } = this.st;
    const him = { x, z, h: Math.atan2(way[0][1] - z, way[0][0] - x), look: keeper(), phase: 0, stride: 0, wave: 0, umbrella: false, v: 0, on: false, way, home };
    him.box = things.put('cigarbox', x, -50, z, 0, { far: 50 });
    this.g.sound.preload([...SAY[this.offer], ...SAY.cigar_sold], this.voice);
    this.who.push(him), this.g.people.actors.push(him);
    this.hold(him, true);
    this.go('come');
  }
  /** Out of the nearest of these from which there is a way to the cab: { stall, way, home }, or null. */
  reach(stalls) {
    for (const stall of stalls) {
      const way = this.round(stall) || this.hatch(stall);
      if (way) return { stall, way, home: way.slice(0, -1).reverse() };
    }
    return null;
  }
  /** From behind it, where nobody in the cab sees him come out, or else from as far round as there is room, on to the side of the street and between those who have parked. */
  round({ x, z }) {
    const { car, nav } = this.g, to = Math.atan2(car.z - z, car.x - x), at = (a, r = ROUND) => [x + Math.cos(to + a * STEP) * r, z + Math.sin(to + a * STEP) * r];
    const ok = (p) => !this.under(...p) && nav.offRoad(...p) && this.free(...p), ways = [];
    for (const side of [1, -1]) for (let a = 0; a < 3; a++) {
      const out = at(a * side), over = ok(out) && this.across({ x: out[0], z: out[1] });
      if (!over) continue;
      const arc = [out];
      for (let b = a + 1, p; b <= 4 && ok((p = at(b * side))) && this.along(arc[0], p); b++) arc.unshift(p);
      ways.push([at((a + arc.length - 1) * side, 0.5), ...arc, ...over]);
      break;
    }
    return ways.sort((a, b) => b.length - a.length)[0] || null;
  }
  /** The cab stands right at the hatch. */
  hatch({ far, x, z, nx, nz }) {
    const found = this.window({ far: far - FRONT, x: x + nx * FRONT, z: z + nz * FRONT, nx, nz });
    return found && [found.from, ...found.way];
  }
  asks(to, [yes], ask) { super.asks(to, [yes, REFUSE], ask, YES); }
  answer(i, late) {
    this.late = late;
    super.answer(i, late);
    this.served = this.stall;
    if (!bought.cigars && !late) bought.call('kiosked', this.g.clock.now); // whoever did not know how to answer may try at the next one
  }
  /** kiosk: from there, and not from the street seller. */
  note(what) { super.note({ ...what, kiosk: true }); }
  say(what) { super.say(what === 'no' && this.late ? 'late' : what); }
  met() { bought.call('kiosk', this.g.clock.now); }
  /** Nor does a no to him keep the street seller away for longer. */
  refused() {}
  /** They are in the cab now. */
  sold() {
    const [him] = this.who;
    this.st.things.drop(him.box), (him.box = null);
    bought.call('cigar', this.g.clock.now);
    this.g.cabin.smoker?.treat();
  }
  /** Back in. */
  leave() {
    if (this.step === 'ask') this.g.fares.answers.drop(this.asked), (this.served = this.stall);
    const [him] = this.who;
    (him.way = [...him.home]), (him.off = true);
    this.go('go');
  }
  dress(k) {
    if (!k.box) return;
    const c = Math.cos(k.h), s = Math.sin(k.h), z = k.look.size, [u, y] = HANDS;
    this.st.things.set(Object.assign(k.box, { x: k.x + c * u * z, y: k.y + (y + sink(k)) * z, z: k.z + s * u * z, h: k.h }));
  }
  clear() {
    for (const k of this.who) this.st.things.drop(k.box);
    super.clear();
  }
}
