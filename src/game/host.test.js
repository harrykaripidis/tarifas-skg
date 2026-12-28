// The first passenger of somebody new, who says how things are done: what they say, in which order, and when they keep quiet.
import assert from 'node:assert/strict';
import { test } from 'node:test';

globalThis.location = new URL('http://localhost/?q=light');
globalThis.matchMedia = () => ({ matches: false, addEventListener() {} });
globalThis.localStorage = { getItem: () => null, setItem() {} };
const { FAR, Host, LINES, ask } = await import('./host.js');

/** A ride of 1300 metres. on: whether they can be heard, tasting: without a pass. */
function cab({ on = true, tasting = true, drawn = 'on', first = true, p = {}, chosen = null, was, licence = { extra: { shown: 0, introduce() { this.shown++; } } } } = {}) {
  const said = [], notes = [], advice = [], f = {
    done: first ? 0 : 1, hush: 0, queue: [], asking: null, turning: false, refusal: {}, talk: { on, busy: false, can: { hear: on, tasting } },
    g: { licence, record: { tutorial: drawn, note: (...n) => notes.push(n) }, sound: { preload() {} }, hud: { advice: (...l) => advice.push(l) } },
    say: (el) => (said.push(el), (f.hush = 4)),
  };
  const host = new Host(f, chosen), R = (f.ride = { first, p, t: 0, dist: 1300, left: 1300, turns: 0 });
  host.board(R, was);
  /** So many seconds go by, at the end of which there are `left` metres to go. */
  const go = (secs, left = R.left) => { const by = (R.left - left) / (secs * 10); for (let i = 0; i < secs * 10; i++) (R.t += 0.1), (f.hush -= 0.1), (R.left -= by), host.update(R, R.left); };
  return { f, R, host, said, notes, advice, go };
}
const lines = (...ids) => ids.map((id) => LINES[id][0]);

const ALL = ['hello', 'ai', 'earn', 'pass', 'others', 'radio', 'city', 'find', 'more'];

test('welcome, who they are, and then the driver has the longest silence of all to say something', () => {
  const { said, advice, go, R } = cab();
  go(6), assert.deepEqual(said, lines('hello'));
  go(7), assert.deepEqual([said, advice, R.invited], [lines('hello', 'ai'), [ask('Space')], true]);
  go(12), assert.equal(said.length, 2, 'this is theirs');
  go(8), assert.deepEqual([said, advice.length], [lines('hello', 'ai', 'earn'), 1], 'after it they explain something, and do not ask again');
});
test('all of it is said on the way by somebody who drives well, each line once and with peace in between', () => {
  const { said, notes, go, host, R } = cab();
  go(135, 100), assert.deepEqual(said, lines(...ALL));
  go(60, 95), assert.equal(said.length, ALL.length);
  assert.equal(host.bye(R), LINES.bye);
  assert.deepEqual(notes.map(([what, { line }]) => [what, line]), [...ALL, 'bye'].map((id) => ['tutorial', id]));
});
test('on a phone the note says which button, with a controller which one of that', () => {
  const says = (g) => { const c = cab(); Object.assign(c.f.g, g), c.go(14); return c.advice[0][0][0]; };
  assert.match(says({ touch: true }), /Πατήστε «Μιλήστε στον πελάτη»/);
  assert.match(says({ touch: true, pad: { on: true, names: { lb: 'L1' } } }), /Κρατήστε το L1/);
});
test('after the first answer the pass comes soon, never while somebody talks, and nobody is invited again', () => {
  const { f, R, said, go } = cab();
  go(14), (f.talk.busy = true), (R.turns = 1), go(20);
  assert.equal(said.length, 2);
  f.talk.busy = false, go(2);
  assert.equal(said.length, 2, 'the driver may want to ask on');
  go(3), assert.deepEqual(said, lines('hello', 'ai', 'pass'));
  go(110, 100), assert.deepEqual(said, lines('hello', 'ai', 'pass', 'earn', 'others', 'radio', 'city', 'find', 'more'));
});
test('whoever has a pass hears that all of them will answer', () => {
  const { said, go } = cab({ tasting: false });
  go(75);
  assert.ok(said.includes(LINES.has[0]) && !said.includes(LINES.pass[0]));
});
test('without anybody who could answer there is no word about talking', () => {
  const { said, go } = cab({ on: false });
  go(135, 100), assert.deepEqual(said, lines('hello', 'others', 'radio', 'city', 'find', 'more'));
});
test('whoever arrives first hears the rest at the kerb, but only what matters most', () => {
  const { f, R, said, go, host } = cab(), wait = (secs) => { let k = 0; for (; k < secs * 10; k++) { if ((f.hush -= 0.1) > 0) continue; if (!host.settles(R, 0.1)) break; } return k / 10; };
  go(7, 20), assert.equal(said.length, 1);
  const secs = wait(90);
  assert.deepEqual(said, lines('hello', 'ai', 'pass', 'city', 'others'), 'four at the most');
  assert.ok(secs > 12 && secs < 23, `${secs} s`);
  assert.equal(host.settles(R, 0.1), false, 'and that is that');
});
test('they wait at the kerb while the browser asks for the microphone, but not for ever', () => {
  const { f, R, host, go } = cab();
  go(135, 100), (f.talk.asking = true);
  assert.deepEqual([host.settles(R, 1), host.settles(R, 5), host.settles(R, 9)], [true, true, false]);
});
test('at the kerb nobody has to listen: who moves on is paid, and who has heard all of it pays at once', () => {
  const { R, host, go } = cab();
  go(14, 20), assert.equal(host.enough(R, 5), false, 'nothing has been said there yet: they stop again further on');
  host.settles(R, 1), assert.deepEqual([host.enough(R, 1), host.enough(R, 5), host.settles(R, 1)], [false, true, false], 'pulling in is not leaving');
  const b = cab();
  b.go(135, 100), assert.equal(b.host.settles(b.R, 0.1), false);
  const c = cab();
  c.go(14, 20), c.host.settles(c.R, 1), (c.R.out = 5), assert.deepEqual([c.host.settles(c.R, 0.1), c.host.enough(c.R, 5)], [false, false], 'told to get out, they do');
});
test('nothing new right before the end, nor over a turn that is close', () => {
  const a = cab(), b = cab();
  a.go(5), a.go(10, 80), a.go(30), assert.ok(!a.said.includes(LINES.more[0]));
  b.f.turning = true, b.go(20), assert.equal(b.said.length, 0);
});
test('only for whom it was drawn, on the first ride, and it goes on after the page was loaded again', () => {
  const has = (how) => !!cab(how).R.host;
  assert.deepEqual([has(), has({ drawn: 'off' }), has({ drawn: null }), has({ first: false }), has({ p: { guest: 'frapes' } }), has({ drawn: null, chosen: true }), has({ chosen: false })], [true, false, false, false, false, true, false]);
  const { said, go } = cab({ drawn: null, was: { host: { said: ['hello', 'ai'], at: 0 } } });
  go(18), assert.deepEqual(said, lines('earn'));
  assert.equal(has({ was: {} }), false, 'and somebody else does not become one in the middle of a ride');
});
test('how many are playing is true and rounded down', () => {
  const { host, f } = cab(), says = (drivers) => ((f.g.record.drivers = drivers), host.others[0]), all = LINES.others[0];
  assert.deepEqual([undefined, 50, 51, 139, 900].map(says), [all, all, `${all} Πάνω από πενήντα παίζουν τώρα.`, `${all} Πάνω από εκατό παίζουν τώρα.`, `${all} Πάνω από διακόσιοι παίζουν τώρα.`]);
});
test('the wireless is explained once, with its button, and only to whoever may speak on it and has not refused its rules', () => {
  const hears = (licence) => { const c = cab({ licence }); c.go(135, 100); return c.said.includes(LINES.radio[0]); }, extra = { introduce() {} };
  const { go, f, said } = cab();
  go(135, 100), assert.equal(f.g.licence.extra.shown, 1);
  assert.equal(said.length, ALL.length);
  const b = cab();
  b.go(14), (b.f.g.licence.door = { chosen() {} }), b.go(30), assert.deepEqual([b.said.length, b.host.settles(b.R, 5)], [2, true], 'nothing is said over its rules, and nobody pays');
  const c = cab();
  c.go(5), (c.R.talk = [{ text: 'Πώς ανοίγει ο ασύρματος;' }]), c.go(5), assert.equal(c.f.g.licence.extra.shown, 1, 'and whoever asks sooner sees it sooner');
  assert.deepEqual([{ extra }, { extra, only: 'paid' }, { extra: { ...extra, refused: true } }, { extra: null }, null].map(hears), [true, false, false, false, false]);
  globalThis.trying = true;
  const t = cab({ licence: null }), told = [];
  (t.f.g.hud.toast = (l) => told.push(l)), t.go(135, 100), delete globalThis.trying;
  assert.deepEqual([t.said.includes(LINES.radio[0]), told.length], [true, 1], 'the link to try it has all of it');
});
