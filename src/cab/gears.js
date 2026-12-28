// The gearbox. By itself it is automatic, and only heard and seen on the dials. Whoever wants to change gears by hand switches that on in the menu, and then has R, N and 1 to 5:
// by keys, by the paddles or the stick of a steering wheel, or with a thumb. There is no clutch: the foot is lifted by itself for the moment that a change takes, and the engine never dies.
// Changing well is as fast as the automatic one, and never faster, so that nobody has to do it for the money.
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export const GEARS = 5, REVERSE = -1;
const AT = [30, 52, 78, 108, 170]; // km/h of each gear at 5,000 turns
const SEVEN = [29, 54, 81, 112, 146, 188, 235]; // and of the automatic one, which has seven, as a Škoda Octavia 1.6 TDI
export const RED = 6; // thousand turns: where the red begins on the dial, and the engine pulls no more
const LOW = 1.7, WEAK = 4.6; // thousand turns: below the first it hardly pulls, past the second a little less
const START = [1, 0.55, 0.28, 0.16, 0.09]; // how much of its pull each gear has with the engine all the way down
const MORE = [1.08, 1.1, 1.07, 1.02, 1]; // times the pull of the automatic one, for what is lost while one changes
export const CHANGE = 0.16; // seconds that a change takes
const TOO_MUCH = 6.7; // thousand turns: a gear that would turn the engine faster than that does not go in
const HOLDS = 0.28, LEAST = 1.1; // how hard the engine holds the cab back with the foot off the gas, in m/s² for each thousand turns above so many
const SCREAMS = 5; // m/s²: and at the most when the stick has been put into a gear that is far too low
const STOOD = 1.5; // m/s: only below that does the reverse go in
const BACK = 7, BACKS = 2.6; // m/s, m/s²: how fast it goes backwards, as with the automatic one
const SOON = [4.3, 1.35]; // thousand turns: when the dial says that it is time to change up or down

const STORE = 'tarifas-gears';
/** Whether they change gears by hand. Only this browser knows. */
export const hand = {
  get on() {
    try {
      return localStorage.getItem(STORE) === 'hand';
    } catch {
      return false; // no storage: automatic, as ever
    }
  },
  set on(is) {
    try {
      localStorage.setItem(STORE, is ? 'hand' : 'auto');
    } catch {}
  },
};

/** How fast the engine turns in a gear, in thousands. v: metres a second. revs: see TUNES in drive.js. */
export const turns = (gear, v, revs = 1) => (gear > 0 ? ((Math.abs(v) * 3.6) / AT[gear - 1]) * 5 * revs : gear < 0 ? ((Math.abs(v) * 3.6) / 26) * 5 * revs : 0);
/** What is left of the engine's pull in a gear at so many turns, from 0 to about 1. */
export function pulls(gear, rpm) {
  if (gear < 1 || rpm >= RED) return 0;
  const low = clamp(rpm / LOW, 0, 1), from = START[gear - 1];
  return MORE[gear - 1] * (from + (1 - from) * low * low) * (1 - 0.25 * clamp((rpm - WEAK) / (RED - WEAK), 0, 1));
}
/** Whether a gear goes in at this speed. */
export const fits = (gear, v, revs) => (gear < 0 ? Math.abs(v) < STOOD : turns(gear, v, revs) < TOO_MUCH);

/** One gear up (1) or down (-1), as with paddles. Returns whether it went in, or null if there is none. */
export function shift(car, by) {
  const to = car.gear + by;
  return to > GEARS || to < REVERSE ? null : fits(to, car.v, car.tune.revs) && put(car, to);
}
/** Into this gear, as with a stick: that one goes wherever the hand puts it, but not into the reverse while the cab rolls. Returns whether it is in. */
export function put(car, gear) {
  if (gear === car.gear) return true;
  if (gear < 0 && !fits(gear, car.v)) return false;
  car.gear = gear;
  car.changing = CHANGE;
  return true;
}

/** What engine and gearbox do to the cab when somebody changes by hand, in m/s². full: what the automatic one would pull with. */
export function geared(car, dt, gas, full) {
  const { gear, v } = car, back = Math.sign(v);
  if (car.changing > 0) return (car.changing -= dt), 0;
  if (!gear) return 0;
  if (gear < 0) return v > -BACK ? -gas * BACKS : 0;
  if (v < -0.4) return gas && 7; // rolls backwards: it catches itself, as the automatic one does
  const rpm = turns(gear, v, car.tune.revs), over = Math.max(0, rpm - RED);
  return full * pulls(gear, rpm) - back * ((1 - gas) * HOLDS * Math.max(0, Math.min(rpm, RED) - LEAST) + Math.min(SCREAMS, over * 4));
}
/** What the rev counter goes to. */
export function revved(car, gas) {
  const { gear, v, tune } = car;
  if (!gear || (car.changing > 0 && gear < 2)) return 0.82 + gas * 4.9;
  const rpm = turns(gear, v, tune.revs);
  if (rpm >= RED) return RED + 0.2 * Math.sin((car.beat = (car.beat || 0) + 0.9)); // it is let go and taken back, many times a second
  return Math.max(0.82, rpm + (gas ? 0.4 : 0) + (Math.abs(v) < 1.5 ? gas * 1.1 : 0));
}
/** The automatic one changes: with a light foot early, at full gas it lets the engine pull to 4,100 turns and goes back down for more. It is only heard and seen, and pulls the same in every gear. Returns what the rev counter goes to. */
export function automatic(car, dt, gas) {
  const v = Math.abs(car.v), at = () => ((v * 3.6) / SEVEN[car.gear - 1]) * 5;
  if (v < 1 || car.gear < 1) car.gear = 1;
  else if ((car.changing -= dt) < -0.25) {
    const now = at(), to = now > 2.6 + 1.5 * gas && car.gear < SEVEN.length ? 1 : now < 1.2 + 0.8 * gas && car.gear > 1 ? -1 : 0;
    if (to) (car.gear += to), (car.changing = 0.2);
  }
  return Math.max(0.82 + (car.gear === 1 ? gas * 0.8 : 0), at() * car.tune.revs);
}

/** What stands on the small screen between the dials: D3, or 3 for whoever changes by hand, with an arrow when it is time to. */
export function reads({ manual, gear, v, tune }, gas) {
  if (!manual) return v < -0.3 || gear < 0 ? 'R' : 'D' + Math.max(1, gear); // also in the film of a ride, which does not know who has changed them
  if (gear < 1) return gear ? 'R' : 'N';
  const rpm = turns(gear, v, tune.revs);
  return gear + (rpm > SOON[0] && gear < GEARS && gas ? '▲' : rpm < SOON[1] && gear > 1 ? '▼' : '');
}
