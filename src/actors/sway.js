// What moves about a vehicle besides the whole of it: the wheels turn, those in front steer, and the body dips and leans on its springs.
import { BASE, spun } from '../game/flow.js';
import { turn } from './track.js';

export const SPRUNG = 70; // metres: further away nobody sees what the body does on its springs, or where the front wheels point
/** The body of a car on its springs, and where its front wheels point: all of it follows from how it moves. */
export function sway(c, dt) {
  const v = c.v || 0, b = (c.body ??= { h: c.h, v, a: 0, dip: 0, roll: 0, down: 0, out: 0, steer: 0 }), t = Math.min(dt, 0.1);
  if (!(t > 0)) return b;
  const rate = Math.max(-1.5, Math.min(1.5, turn(c.h - b.h) / dt)), soft = 0.007; // radians for every metre per second and second: twice what a real one gives
  b.a += (Math.max(-6, Math.min(6, (v - b.v) / dt)) - b.a) * Math.min(1, t * 9);
  b.down += ((-b.a * soft - b.dip) * 70 - b.down * 8) * t;
  b.out += ((v * rate * soft - b.roll) * 70 - b.out * 8) * t;
  (b.dip += b.down * t), (b.roll += b.out * t);
  if (v > 0.4) b.steer += (Math.max(-0.55, Math.min(0.55, Math.atan((BASE[c.kind] * rate) / Math.max(v, 1)))) - b.steer) * Math.min(1, t * 8); // whoever stops in a bend leaves them as they are
  (b.h = c.h), (b.v = v);
  return b;
}
export const STIFF = { dip: 0, roll: 0, steer: 0 };

const TURN = 2 * Math.PI, FAST = 14, FINE = 16;
/** Radians from one picture to the next, at most. Five spokes that go on by more than half the way to the next one seem to stand still or to turn backwards, as in old films: a wheel that is faster gets blurred instead. */
const SEEN = 0.3;
/** How far the wheels have turned, how fast they are, and whether it is the finer cab, in the third number of iState. Only the part of a turn shows: so many whole turns more are how blurred they are, and sixteen more the finer cab. */
export function wheels(c, dt) {
  const w = (c.wheels ??= { at: 0, fast: 0 }), far = spun(c, (c.v || 0) * dt) || 0, k = Math.max(0, Math.min(1, (Math.abs(far) - 0.12) / 0.4));
  w.at = (((w.at + Math.max(-SEEN, Math.min(SEEN, far))) % TURN) + TURN) % TURN;
  if (dt > 0) w.fast += (k * k * (3 - 2 * k) - w.fast) * Math.min(1, dt * 8);
  return Math.max(0.001, Math.min(TURN - 0.001, w.at)) + TURN * (Math.round(w.fast * FAST) + (c.fine ? FINE : 0));
}

/** What a surface is, for the shader: next to those in makes.js. */
export const WHEEL = 15;
// All of it goes to the shader in the two numbers that say whether its lamps are lit, or every instance would need another attribute: the parked cars as well, that never do any of it.
const STEER = 400, SWAY = 3000, MOST = 127, WIDE = 256;
const whole = (v, k) => Math.max(-MOST, Math.min(MOST, Math.round(v * k)));
/** The first two numbers of iState. Radians: to the right, nose down, and to the left as in a bend to the right. */
export const pack = (lights, brake, steer, dip, roll) => [lights + 2 * Math.round(steer * STEER), brake + 2 * (whole(dip, SWAY) + WIDE * whole(roll, SWAY))];
export const TURNS = {
  // forwards is along x: with a larger iState.z the top of a wheel goes there
  normal: `vec3 objectNormal = normal; bool rolls = abs(hub.z) > .5;
    if (rolls && abs(normal.z) > .9 && abs(surf.y - .9) > .05) objectNormal.xy += (position.xy - hub.xy) * 1.8; // spokes are not as flat as they are drawn: each looks a little outwards
    float cs = cos(iState.z), sn = sin(iState.z), ahead = rolls && hub.x > 0. ? floor(iState.x * .5) / ${STEER}. : 0., cd = cos(ahead), sd = sin(ahead);
    float both = floor(iState.y * .5), roll = floor((both + ${WIDE / 2}.) / ${WIDE}.), dip = (both - ${WIDE}. * roll) / ${SWAY}.; roll /= ${SWAY}.;
    if (rolls) objectNormal.xy = mat2(cs, -sn, sn, cs) * objectNormal.xy, objectNormal.xz = mat2(cd, sd, -sd, cd) * objectNormal.xz;
    else objectNormal += vec3(dip * normal.y, roll * normal.z - dip * normal.x, -roll * normal.y);`,
  // before anything else, and after everything else
  wheels: `if (rolls) transformed.xy = mat2(cs, -sn, sn, cs) * (transformed.xy - hub.xy), transformed.z -= hub.z, transformed.xz = mat2(cd, sd, -sd, cd) * transformed.xz, transformed += hub;`,
  body: `if (!rolls) { vec3 q = transformed - vec3(0., .35, 0.); transformed += vec3(dip * q.y, roll * q.z - dip * q.x, -roll * q.y); }`,
  // whole turns only, see wheels()
  state: 'vec4(mod(iState.xy, 2.), floor(iState.z / 6.2831853), iState.w)',
  // For the cars. A wheel has no lacquer and no lines: in place of them go where on the wheel it is, as it turns (vLin) and as it stands over the road (vPaint), its size, and how blurred it is
  told: `if (rolls) vSurf.z = ${WHEEL}., vLin.xy = position.xy - hub.xy, vPaint = vec3(transformed.xy - hub.xy, hub.y + mod(floor(iState.z / 6.2831853), ${FINE}.));`,
};
/** Whether vState is that of the finer cab. */
export const FINER = `vState.z > ${FINE - 0.5}`;
/** From 0 to 1, how blurred its wheels are. */
export const BLURRED = `floor(mod(vState.z + .5, ${FINE}.)) / ${FAST}.`;
export const WHEEL_GLSL = /* glsl */ `
  /** Rubber, spokes, and the brake behind them. own, still: metres from the middle. more: its radius, and in whole numbers how blurred it is. dirt: 0 to 1. */
  void wheelOf(vec2 own, vec2 still, float more, bool face, float dirt, inout vec3 base, inout float rough, out float metal){
    float R = fract(more), fast = floor(more) / ${FAST}., r = length(own), w = max(fwidth(r), .0006);
    metal = 0.;
    if (abs(rough - .9) < .05) {
      // rings, and in the middle of the side two lines of raised letters, which are the only thing that turns on a tyre
      float e = R - r, a = atan(own.y, own.x) * .6366, rings = (1. - smoothstep(.0012, .0012 + w * 1.5, abs(e - .022))) + (1. - smoothstep(.0012, .0012 + w * 1.5, abs(e - .012)));
      float words = step(abs(fract(a * .5) - .5), .17) * step(.42, fract(a * 11.)) * (1. - smoothstep(.007, .007 + w, abs(e - .046))) * (1. - fast) * (1. - smoothstep(.002, .006, w));
      base = mix(vec3(.013, .0132, .0138), vec3(.05, .045, .038), .35 * dirt * smoothstep(.05, .0, e)) * (1. + .7 * rings * float(face) + 1.3 * words * float(face));
    } else {
      float share = clamp(.055 / max(r, .01), 0., .8); // of the way round that is spoke and not gap
      if (base.r < .05 && rough > .45) {
        // the brake: a disc that is worn bright, and what holds on to it and does not turn
        float disc = smoothstep(.2 * R, .2 * R + w, r) * (1. - smoothstep(.42 * R, .42 * R + w, r));
        base = mix(vec3(.005), vec3(.2, .195, .19), disc); metal = disc * .7; rough = mix(.9, .42, disc);
        float grip = step(still.x, 0.) * step(abs(still.y), .14 * R) * step(abs(r - .36 * R), .11 * R);
        base = mix(base, vec3(.035), grip); metal *= 1. - grip;
      } else if (base.r > .1) {
        base = mix(vec3(.46, .465, .48), vec3(.16, .13, .1), .4 * dirt) * mix(.6, 1., smoothstep(.1 * R, .55 * R, r)); metal = 1.; rough = .42;
      }
      if (face) base = mix(base, mix(vec3(.02), vec3(.3, .3, .31), share), fast), metal = mix(metal, .85, fast), rough = mix(rough, .4, fast);
    }
    base *= mix(1., .4, smoothstep(.1 * R, .95 * R, still.y)); // the upper half is in the shade of the wing
  }`;
/** After three.js has read what a surface is like: rubber hardly shines at all. */
export const RUBBER = `if (vSurf.z > ${WHEEL - 0.5}) material.specularColorBlended *= mix(.3, 1., fMetal);`;
