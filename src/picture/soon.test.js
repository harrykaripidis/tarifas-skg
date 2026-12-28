// A picture that the screen asks for too early and then too late: that it begins by itself once it is time, that a phone with little to do keeps to the beat of its screen, and that nothing begins after somebody else has begun.
import { strict as assert } from 'node:assert';
import { afterEach, beforeEach, test } from 'node:test';
import { Pace } from './pace.js';
import { OURS, Soon } from './soon.js';

const real = [globalThis.MessageChannel, performance.now, globalThis.setTimeout, globalThis.clearTimeout];
let now = 0, jobs = [];
const job = (at, does) => (jobs.push({ at, does }), jobs.at(-1));
/** Runs whatever is due, in its order, until then. A page does one thing at a time. */
const until = (end) => {
  for (;;) {
    const next = jobs.filter((j) => j.at <= end).sort((a, b) => a.at - b.at)[0];
    if (!next) return void (now = Math.max(now, end));
    jobs.splice(jobs.indexOf(next), 1);
    now = Math.max(now, next.at);
    next.does();
  }
};
beforeEach(() => {
  now = 0, jobs = [];
  Object.assign(globalThis, {
    MessageChannel: class { port1 = {}; port2 = { postMessage: () => job(now + 0.05, () => this.port1.onmessage()) }; },
    setTimeout: (does, ms) => job(Math.ceil((now + ms) / 8) * 8, does), // as Chrome does it
    clearTimeout: (j) => (jobs = jobs.filter((o) => o !== j)),
  });
  performance.now = () => now;
});
afterEach(() => (([globalThis.MessageChannel, performance.now, globalThis.setTimeout, globalThis.clearTimeout] = real)));

/** The pictures of a phone held to 30, in ms from one to the next. ours: ms of our own code for one, asks(n): whether the screen asks at its nth turn, hitch: so many more for every tenth. by: without soon.js. */
function phone(ours, { by = true, asks = () => true, hitch = 0 } = {}) {
  const BEAT = 1000 / 60, pace = new Pace({ slow: 40 }, 1, { rescale() {}, keep() {}, lower() {} }), begun = [], busy = by && ours > OURS, frame = (asked, early) => {
    const at = busy ? now : asked;
    if (!pace.due(at, early ? null : asked, busy)) return by && soon.ask(pace.drawn, busy);
    soon.drop();
    begun.push(at);
    now += ours + (begun.length % 10 ? 0 : hitch);
  }, soon = new Soon((at) => frame(at, true));
  pace.every = 2, now = 0, jobs = [];
  for (let n = 1; n < 600; n++) if (asks(n)) job(n * BEAT, () => frame(n * BEAT));
  until(10e3);
  return begun.slice(1).map((t, i) => t - begun[i]);
}
const mean = (l) => l.reduce((a, b) => a + b, 0) / l.length;

test('a phone whose screen leaves out a turn after every late picture makes its even 30 all the same', () => {
  const asks = (n) => n % 3 !== 2; // too early, and then too late
  assert.ok(mean(phone(25, { asks, by: false })) > 49);
  const gaps = phone(25, { asks });
  assert.ok(mean(gaps) < 35.5, mean(gaps));
  assert.ok(Math.min(...gaps) > 24.9, 'and none before our own code is through');
});
test('there a late picture is made up for, and never by more than one', () => {
  const gaps = phone(22, { hitch: 20 });
  assert.ok(mean(gaps) < 33.6, mean(gaps));
  const long = phone(22, { hitch: 200 });
  for (let i = 0; i + 8 < long.length; i++) assert.ok(long[i] < 100 || mean(long.slice(i + 1, i + 9)) * 8 > 7 * 33.4 - 10, long.slice(i, i + 9).join());
});
test('with little of our own code it is the screen that begins, every time', () => {
  for (const g of phone(6)) assert.ok(Math.abs(g - 33.33) < 0.01, g);
});
test('and what the screen leaves out there begins a little later', () => {
  const gaps = phone(6, { asks: (n) => n % 20 !== 0 });
  assert.ok(mean(gaps) < 34 && Math.max(...gaps) < 42, Math.max(...gaps));
});
test('nothing begins by itself once a picture has begun, nor twice', () => {
  let begun = 0;
  const soon = new Soon(() => begun++);
  soon.ask(0, true), until(10), soon.drop(), until(100);
  assert.equal(begun, 0);
  soon.ask(100, true), soon.ask(100, true), until(200);
  assert.equal(begun, 1);
  soon.ask(100, true), soon.drop(), until(300);
  assert.equal(begun, 1, 'not even when it was a matter of one more letter');
});
