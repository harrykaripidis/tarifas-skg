// How the wireless sounded, with a database in memory: whose sound is kept, that it goes after 48 hours with everything that belongs to it, and what an admin keeps for longer. All of it is made up.
import assert from 'node:assert/strict';
import { before, beforeEach, test } from 'node:test';
import { Coder, FINE, RATE } from '../src/game/adpcm.js';
import { BASE } from '../src/game/wire.js';
import { fresh } from './fresh';

Object.assign(process.env, { LOCAL_DB: 'memory://', DATABASE_URL: '', SESSION_SECRET: 'x'.repeat(40) });
const { rows } = await import('./db'), { Moderator, NOISE, prune, transcript } = await import('./moderate'), { KEEP, MOST, allHeld, heldWords, hold, listen, pack, reel, release, script, silent, taped, unpack } = await import('./tapes'), { settle } = await import('./settings'), { forget } = await import('./play'), { copy } = await import('./kept'), { sql } = await import('drizzle-orm');

const [A, B] = 'ab'.split('').map((c) => `00000000-0000-4000-8000-00000000000${c}`), MIN = 60e3, HOUR = 60 * MIN;
before(async () => {
  await fresh();
});
beforeEach(async () => {
  for (const table of ['held', 'players', 'talks']) await rows(sql`delete from ${sql.identifier(table)} returning 1`);
  await rows(sql`insert into players (id) values (${A}), (${B}) returning id`);
  await settle({ quiet: {}, radio: 5, moderate: true, tape: true, thanks: 'off' });
});
const thin = new Coder(), tone = (loud: number, i: number) => loud * Math.sin(i / 6);
const voice = (secs: number, loud = 9000) => Array.from({ length: Math.round(secs * 10) }, () => thin.code(Int16Array.from({ length: 1600 }, (_, i) => tone(loud, i))) as Uint8Array);
let words: string | Error = '', clock = 0;
const m = new Moderator({
  now: () => clock, told() {}, ears: {
    async words() { if (words instanceof Error) throw words; return words; },
    async doubt(text: string) { return { doubt: { attack: text.includes('bad') ? 0.95 : 0.01, hate: 0, filth: 0, contact: 0 }, role: null }; },
    async referee() { return { verdict: 'none', why: '' }; }, async appeal() { return { verdict: 'attack', why: 'Απείλησε' }; }, async insults() { return { lines: [], why: '' }; },
  } as never,
});
const say = (id: string, at: number, text: string | Error, { agreed = 2, secs = 2, licence = 7 }: { agreed?: number; secs?: number; licence?: number | typeof BASE } = {}) => ((words = text), (clock = at + 5000), m.heard({ id, licence, at, pieces: voice(secs), ...(agreed && { agreed }) }));
const lines = async () => (await transcript()).talks.map((t) => [t.text, t.taped]).reverse(), old = (hours: number) => rows(sql`with t as (update talks set at = at - make_interval(hours => ${hours}) returning id) update tapes set at = at - make_interval(hours => ${hours}) returning talk_id`);

test('pieces come back out of one as they went in', () => {
  const all = [new Uint8Array(0), Uint8Array.of(1), new Uint8Array(804).fill(7), ...voice(0.2)];
  assert.deepEqual(unpack(pack(all)).map((p) => [...p]), all.map((p) => [...p]));
  assert.deepEqual(unpack(pack([])), []);
});
test('a room is silent and a fan too, but nobody who hums, whistles, beats or whispers', () => {
  const coder = new Coder(true), RATE = 16000, made = (secs: number, f: (t: number) => number, room = 0.004) => Array.from({ length: secs * 10 }, (_, n) => coder.code(Int16Array.from({ length: RATE / 10 }, (_, i) => 32767 * Math.max(-1, Math.min(1, f(n / 10 + i / RATE) + room * (2 * Math.random() - 1))))) as Uint8Array);
  const tone = (t: number, hz: number) => Math.sin(2 * Math.PI * hz * t), none = () => 0;
  const hum = (loud: number) => (t: number) => (t % 3 < 2.6 ? loud * tone(t, 180 + 20 * Math.floor(t)) : 0), beat = (loud: number) => (t: number) => loud * Math.exp(-18 * (t % 0.5)) * tone(t, 90);
  assert.deepEqual([silent(made(10, none, 0)), silent(made(10, none)), silent(made(10, none, 0.05)), silent(made(14, (t) => 0.02 * tone(t, 100))), silent(made(14, (t) => (t < 0.1 || t > 13.9 ? 0.3 : 0)))], [true, true, true, true, true]); // the last one: only the key itself
  assert.deepEqual([hum(0.3), hum(0.02), beat(0.4), beat(0.05), (t: number) => 0.2 * tone(t, 200), (t: number) => (t % 1 < 0.3 ? 0.03 * tone(t, 900) : 0)].map((f) => silent(made(10, f))), [false, false, false, false, false, false]);
});
test('a line of who has agreed can be heard again, one of anybody else only be read', async () => {
  const t = Date.now() - 5 * MIN;
  await say(A, t, 'πρώτη'), await say(B, t + 1000, 'δεύτερη', { agreed: 0 }), await say(BASE, t + 2000, 'κέντρο', { agreed: 0, licence: BASE });
  assert.deepEqual(await lines(), [['πρώτη', true], ['δεύτερη', false], ['κέντρο', false]]);
  const [k, d] = (await transcript()).talks, first = (await transcript()).talks.at(-1)!, file = (await listen(first.id))!, v = new DataView(file.buffer);
  assert.deepEqual([v.getUint32(24, true), file.length, await listen(k.id), await listen(d.id)], [RATE, 44 + 2 * 2 * RATE, null, null]);
  assert.deepEqual((await rows<{ agreed: number }>(sql`select agreed from tapes`)).map((r) => r.agreed), [2], 'and to what they had agreed is written beside it');
  const { oldest, ...sum } = await taped();
  assert.deepEqual([sum.n, sum.secs, sum.bytes > 8000, Math.round(oldest! / 1000)], [1, 2, true, Math.round(t / 1000)]);
  assert.deepEqual((await copy(A)).wireless.map((l) => [l.text, l.recorded]), [['πρώτη', true]], 'the copy for themselves says it');
});
test('a scream has no words and is kept all the same, a tap on the key is not, and nothing is lost when nobody writes it down', async () => {
  const t = Date.now() - 5 * MIN;
  await say(A, t, '', { secs: NOISE }), await say(A, t + 9000, '', { secs: NOISE - 0.5 }), await say(B, t + 20_000, '', { agreed: 0, secs: 5 }), await say(A, t + 30_000, new Error('ElevenLabs 500'));
  assert.deepEqual(await lines(), [['', true], ['', true]]);
});
test(`after ${KEEP} hours the sound is gone with the words, also that of a strike and also with everything switched off`, async () => {
  await say(A, Date.now() - 5 * MIN, 'παλιά'), await say(B, Date.now() - 4 * MIN, 'bad');
  await old(KEEP - 1), await prune();
  assert.equal((await taped()).n, 2);
  const [strike] = (await transcript({ only: 'strikes' })).talks;
  assert.ok(await listen(strike.id));
  await settle({ tape: false, moderate: false, radio: 0 }), await old(1);
  assert.equal(await listen(strike.id), null, 'nobody hears it from that moment on, even if nothing has been deleted yet');
  await prune();
  assert.deepEqual([(await taped()).n, (await rows(sql`select id from talks`)).length], [0, 1], 'that there was a strike stays for its seven days, without a sound');
});
test('whoever has everything about them deleted takes their voice along, but not out of what is kept for the police', async () => {
  const t = Date.now() - 5 * MIN;
  await say(A, t, 'bad'), await say(B, t + 1000, 'άλλος');
  const h = await hold('athens', t - MIN, t + MIN, 'απειλή');
  assert.ok('id' in h);
  await forget(A);
  assert.deepEqual([(await taped()).n, (await heldWords(h.id)).map((l) => [l.text, l.player, l.taped])], [1, [['bad', A, true], ['άλλος', B, true]]]);
});
test('a stretch that an admin keeps stays until they let go of it', async () => {
  const t = Date.now() - 30 * MIN;
  await say(A, t, 'πριν'), await say(A, t + 2 * MIN, 'bad', { secs: 3 }), await say(B, t + 3 * MIN, 'μόνο κείμενο', { agreed: 0, licence: 12 }), await say(B, t + 4 * MIN, '', { licence: 12 }), await say(A, t + 9 * MIN, 'μετά');
  await rows(sql`update talks set city = 'thessaloniki' where text = 'μετά' returning id`);
  const now = Date.now(), no = async (...[city, a, b, why]: Parameters<typeof hold>) => { const r = await hold(city, a, b, why); return 'error' in r ? r.error : ''; };
  assert.match(await no('athens', t + 5 * MIN, t + MIN, 'x'), /τελειώνει μετά/), assert.match(await no('athens', t, t + MOST * HOUR + 1, 'x'), /ως 3 ώρες/), assert.match(await no('athens', NaN, t, 'x'), /τελειώνει/);
  assert.match(await no('athens', now - (KEEP + 2) * HOUR, now - (KEEP + 1) * HOUR, 'x'), /έχει σβηστεί/), assert.match(await no('athens', now + HOUR, now + 2 * HOUR, 'x'), /δεν ήρθε/);
  assert.match(await no('athens', t + MIN, t + 5 * MIN, '  '), /γιατί/), assert.match(await no('athens', t + 5 * MIN, t + 6 * MIN, 'x'), /τίποτα/), assert.match(await no('athens', t + 8 * MIN, now, 'x'), /τίποτα/, 'each city by itself');
  assert.deepEqual(await allHeld(), [], 'and nothing is left of what did not work');
  const h = await hold('athens', t + MIN, now + HOUR, ' απειλή  σε παίκτη ');
  assert.ok('id' in h && h.till < now + MIN, 'it does not say that it goes on after now');
  assert.deepEqual([h.why, h.city, h.since, h.lines, h.taped, h.secs], ['απειλή σε παίκτη', 'athens', t + MIN, 3, 2, 5]);
  await old(KEEP), await prune(), await rows(sql`delete from talks returning id`);
  assert.deepEqual([(await taped()).n, (await heldWords(h.id)).map((l) => [l.licence, l.text, l.strike, l.taped])], [0, [[7, 'bad', 'attack', true], [12, 'μόνο κείμενο', null, false], [12, '', null, true]]]);

  // all of it as one file
  const { body, bytes, starts } = await reel(h.id), file = new Uint8Array(await new Response(body).arrayBuffer()), v = new DataView(file.buffer), loud = (from: number, secs: number) => { let top = 0; for (let i = Math.round(from * FINE); i < (from + secs) * FINE; i++) top = Math.max(top, Math.abs(v.getInt16(44 + 2 * i, true))); return top; };
  assert.deepEqual([file.length, v.getUint32(4, true), v.getUint32(40, true), v.getUint32(24, true), [...starts.values()].map((s) => +s.toFixed(3))], [bytes, bytes - 8, bytes - 44, FINE, [0, 3.6]]);
  assert.ok(loud(0.1, 2.8) > 15_000 && loud(3.05, 0.5) === 0 && loud(3.7, 1.8) > 15_000 && loud(5.65, 0.5) === 0, 'each line, and a silence after it');
  const text = (await script(h.id))!;
  assert.match(text, /^Ασύρματος, Αθήνα.*\nΛόγος: απειλή σε παίκτη\n/), assert.match(text, /\n  0:00  \d{4}-\d\d-\d\d \d\d:\d\d:\d\d  ταξί 7 \(παίκτης 00000000\)  bad\n/), assert.match(text, /\n     -  .*ταξί 12 .*μόνο κείμενο\n  0:03  .*\(χωρίς λόγια\)\n/);
  assert.ok(text.includes(A) && text.includes(B), 'and who they are for us');

  assert.deepEqual([await release(h.id), await release(h.id), await allHeld(), await heldWords(h.id), await script(h.id)], [true, false, [], [], null]);
});
