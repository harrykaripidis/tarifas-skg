// The bougatsa once it is in the cab: how it gets less, how long its sugar lies about, who says what to that, and what their answers do.
import assert from 'node:assert/strict';
import { test } from 'node:test';

globalThis.location = new URL('http://localhost/?q=light');
globalThis.matchMedia = () => ({ matches: false, addEventListener() {} });
const kept = {};
globalThis.localStorage = { getItem: (k) => kept[k] ?? null, setItem: (k, v) => void (kept[k] = v), removeItem: (k) => void delete kept[k] };
const { Bought, bought, INSIDE, PRICES, RIDES, SLICES } = await import('./bought.js'), { fed, LINES, may, REFUSE, remark, REMARKS, SAY, Sugar, TAKE, TIPS, TRACES, wants, YES } = await import('./bougatsa.js'), { REMARKS: OTHERS, Smell, choose } = await import('./souvlaki.js'), { Fares } = await import('./fares.js'), { Answers, means } = await import('./answers.js');
const { TALK } = await import('#talk');
const of = (id) => REMARKS.find((r) => r.id === id);

function ride(p = {}, more = {}, g = {}) {
  const said = [], notes = [], f = Object.create(Fares.prototype), real = Math.random;
  Object.assign(f, {
    state: 'ride', money: 9, hush: -9, queue: [], asking: null, refusal: { step: null }, talk: { busy: false, note() {} }, workshop: { waits: () => false }, say(el, en, who) { said.push(who === 'me' ? '> ' + el : el), (this.hush = 1); },
    ride: { t: 0, p, mood: 0, tourist: p.tourist, ...more }, g: { car: { v: 8 }, clock: { now: 1e12 }, street: { grills: {}, bougatsa: { ahead: {} } }, record: { note: (...n) => n[0] !== 'reply' && notes.push(n) }, hud: { choices: (l) => (f.shown = l), runs() {} }, sound: { left: 0 }, ...g },
  });
  Object.defineProperty(f, 'turning', { value: false });
  f.answers = new Answers(f), (f.smell = new Smell(f)), (f.sugar = new Sugar(f));
  f.smell.board(f.ride), f.sugar.board(f.ride);
  const go = (secs, d = 2000) => {
    Math.random = () => 0;
    for (let i = 0; i < secs * 10; i++) (f.ride.t += 0.1), f.converse(0.1), f.smell.update(f.ride, d), f.sugar.update(f.ride, d);
    Math.random = real;
  };
  return { f, R: f.ride, said, notes, go };
}
const fresh = (inside = 'cream') => (bought.clear(), (bought.inside = inside), bought.add('bougatsa'));

test('one is eaten piece by piece, its sugar lies about for three rides, and both are still there after a reload', () => {
  fresh();
  assert.deepEqual([bought.slices, bought.sugary, bought.has.has('bougatsa')], [SLICES, RIDES, true]);
  bought.slice(), bought.sweep();
  const again = new Bought();
  assert.deepEqual([again.slices, again.sugary, again.has.has('bougatsa')], [SLICES - 1, RIDES - 1, true]);
  bought.slice(Infinity);
  assert.deepEqual([bought.slices, bought.has.has('bougatsa'), new Bought().has.size, bought.sugary], [0, false, 0, RIDES - 1]);
  bought.sweep(), bought.sweep(), bought.sweep();
  assert.equal(bought.sugary, 0);
  bought.add('bougatsa'), (bought.sugar = 0);
  assert.equal(bought.sugary, 1, 'as long as there is a piece there is sugar');
  bought.clear();
  assert.deepEqual([bought.slices, bought.sugary, new Bought().sugary, bought.lasting], [0, 0, 0, []]);
});
test('what is in it is still known after a reload, and only the one with custard leaves sugar for three rides', () => {
  for (const inside of INSIDE) fresh(inside), assert.deepEqual([new Bought().inside, bought.sugary, !!TRACES[inside]], [inside, inside === 'cream' ? RIDES : 1, true]);
  bought.clear(), assert.equal(bought.inside, 'cream');
});
test('nobody speaks of sugar over cheese, nor of cheese over custard', () => {
  const all = (inside) => { const said = []; for (let i = 0; i < 40; i++) for (const is of [{}, { away: true }, { tourist: true }]) { const r = remark({ left: 5, luck: (i % 10) / 10, ...is, inside }, said); if (r) said.push(r.id); } return [...new Set(said)].sort(); };
  assert.deepEqual(INSIDE.map(all), [['cheese', 'cinnamon', 'dessert', 'piece', 'trousers'], ['pie', 'taste'], ['cheese', 'mince']].map((l) => l.filter((id) => TALK.snack.bougatsa || !['cheese', 'pie'].includes(id))));
});
test('what the driver says of it is understood', () => {
  for (const [text, is] of [['Με κιμά', 'mince'], ['μια τυρί', 'cheese'], ['Τυρί έχεις;', 'cheese'], ['γλυκιά', 'cream'], ['με κρέμα', 'cream'], ['αλμυρή', 'salty'], ['ναι', undefined]]) assert.equal(wants(text), is, text);
  assert.deepEqual(['Έχω φάει', 'έφαγα μπουγάτσα με κρέμα', 'μία'].map(fed), [true, true, false]);
});
test('somebody asks for a piece as long as there is more than one, once in a ride', () => {
  fresh();
  const r = ride(), { say, answers: [[yes, thanks]] } = of('piece');
  r.go(12), assert.deepEqual(r.said, []);
  r.go(3), assert.deepEqual([r.said, r.f.shown.length], [[say[0]], 2]);
  r.f.answers.give(0, 'key'), r.go(5);
  assert.deepEqual([r.said.slice(1), bought.slices, r.R.mood, r.notes], [['> ' + yes[0], thanks[0]], SLICES - 1, 1, [['smell', { of: 'piece', yes: true, left: SLICES - 1 }]]]);
  r.go(90), assert.equal(r.said.length, 3);
  bought.slice(SLICES - 2);
  const last = ride();
  last.go(20), assert.notEqual(last.said[0], say[0], 'nobody asks for the last one');
});
test('whoever still has a souvlaki hears of one of the two in a ride, and never of both', () => {
  fresh(), bought.add('souvlaki');
  const r = ride();
  r.go(15), r.f.answers.give(1, 'key'), r.go(120);
  assert.equal(r.notes.length, 1), assert.equal(r.said.length, 3);
});
test('what has been said comes again only after everything else, and each line goes to whom it fits', () => {
  const said = [], pick = (is) => choose(REMARKS.filter((r) => r.of.includes('cream')), { left: 0, luck: 0, ...is }, said);
  for (let i = 0; i < 4; i++) said.push(pick({}).id);
  assert.deepEqual(said, ['trousers', 'cinnamon', 'trousers', 'cinnamon']);
  assert.equal(pick({ away: true, home: true }).id, 'cheese');
  for (const is of [{ away: true }, { home: true }]) assert.notEqual(pick(is).id, 'cheese', 'only from who is not from there, and only where there is one with cheese');
  for (let luck = 0; luck < 1; luck += 0.1) assert.equal(pick({ left: 5, tourist: true, away: true, home: true, luck }).id, 'dessert');
  assert.equal(new Set([...REMARKS, ...OTHERS].map((r) => r.id)).size, REMARKS.length + OTHERS.length, 'both are remembered in one list');
});
test('who has never been to such a shop hears of it when one comes in sight, once, until they have been there', () => {
  bought.clear();
  assert.deepEqual([ride({ tourist: true }), ride({}, {}, { street: { grills: {}, bougatsa: {} } }), ride({}, {}, { car: { v: 20 } })].map((r) => (r.go(40), r.said)), [[], [], []]);
  const first = ride();
  first.go(40), assert.deepEqual([first.said, first.notes, first.R.ask], [[TIPS[0][0]], [['smell', { of: 'bougatsa0', left: 0 }]], undefined]);
  const later = ride({}, {}, { clock: { now: 2e12 } });
  later.go(40), assert.deepEqual(later.said, []);
  for (const been of ['bougatsa', 'pie']) { bought.clear(), bought.call(been, 1e11); const r = ride(); r.go(40), assert.deepEqual(r.said, [], been); }
});
test('he comes out to who has stopped, can pay and has none, at any hour', () => {
  const now = { hour: 14, rain: 0, still: 3, done: 3, state: 'free', hailer: 1e9, money: 10, since: Infinity }, has = { slices: 0 };
  for (const hour of [3, 9, 14, 23]) assert.equal(may({ ...now, hour }, has), '');
  for (const [more, why] of [[{ money: PRICES.bougatsa - 1 }, 'no money'], [{ since: 60 }, 'too soon'], [{ still: 1 }, 'moving'], [{ state: 'ride', ride: 5 }, 'just got in'], [{ done: 0 }, 'first ride']]) assert.equal(may({ ...now, ...more }, has), why);
  assert.equal(may(now, { slices: 2 }), 'has one');
});
test('an answer may be spoken', () => {
  for (const yes of ['Με κρέμα παρακαλώ', 'Βάλε μία', 'Κόψε μου μία', 'Ναι']) assert.equal(means(YES)(yes, [TAKE, REFUSE]), true, yes);
  for (const no of [REFUSE, 'Δεν πεινάω', 'Όχι, ευχαριστώ']) assert.equal(means(YES)(no, [TAKE, REFUSE]), false, no);
  assert.notEqual(means(YES)('Έχω φάει μπουγάτσα ήδη', [TAKE, REFUSE]), true);
});
test('the lines are short, nobody shouts, and both answers stand on a button', () => {
  for (const { line } of LINES) assert.ok(line[0].length < 70 && line[1].length < 72 && !/!/.test(line.join()), line[0]);
  for (const l of Object.values(SAY).flat()) assert.ok(l.length < 62 && !/!/.test(l), l);
  for (const r of REMARKS) assert.ok(r.answers.length === 2 && r.answers.every(([[mine]]) => mine.length < 26), r.id);
});
