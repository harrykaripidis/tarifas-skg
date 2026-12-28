// How a trial draws, and when it says something.
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { before, test } from 'node:test';
import { fresh } from './fresh';

Object.assign(process.env, { LOCAL_DB: 'memory://', DATABASE_URL: '', SESSION_SECRET: 'x'.repeat(40) });
const { db } = await import('./db'), { players } = await import('../db/schema'), { TRIALS, apart, arm, drawn, enrol, says } = await import('./trials');

before(async () => void (await fresh()));
const some = Array.from({ length: 20_000 }, () => randomUUID()), near = (n: number, to: number, by: number) => assert.ok(Math.abs(n - to) < by, `${n}, not ${to}`);

test('one half and the other, for as many as are in it, and a larger share moves nobody', () => {
  const few = some.map((id) => drawn('tutorial', id, 20)), all = some.map((id) => drawn('tutorial', id, 100));
  near(few.filter(Boolean).length / some.length, 0.2, 0.015), near(few.filter((a) => a === 'on').length / few.filter(Boolean).length, 0.5, 0.04);
  assert.ok(all.every(Boolean)), near(all.filter((a) => a === 'on').length / some.length, 0.5, 0.015);
  assert.ok(few.every((a, i) => !a || a === all[i]));
});
test('what was drawn is written down, and stays', async () => {
  const id = some[0];
  await (await db()).insert(players).values({ id });
  assert.equal(await arm('tutorial', id), null);
  const a = await enrol('tutorial', id, 100);
  assert.deepEqual([await enrol('tutorial', id, 100), await arm('tutorial', id)], [a, a]);
});
test('how far apart two halves are, and how sure that is', () => {
  const d = apart({ n: 56, of: 70 }, { n: 48, of: 80 })!; // the example of Newcombe (1998), method 10
  assert.deepEqual([d.by, d.from, d.to].map((n) => +n.toFixed(4)), [0.2, 0.0524, 0.3339]);
  assert.equal(apart({ n: 0, of: 0 }, { n: 1, of: 2 }), null);
  const none = apart({ n: 0, of: 10 }, { n: 0, of: 10 })!;
  assert.ok(none.from < 0 && none.to > 0);
});
test('nothing is said too early, nor of halves that are not halves', () => {
  const { per } = TRIALS.tutorial, of = (on: number, off: number, n = per, m = n) => says('tutorial', { n: Math.round(on * n), of: n }, { n: Math.round(off * m), of: m });
  assert.deepEqual([of(0.9, 0.1, per - 1), of(0.65, 0.58), of(0.58, 0.65), of(0.6, 0.59), of(0.65, 0.58, per * 1.2, per)], ['early', 'better', 'worse', 'same', 'uneven']);
  assert.equal(of(0.6, 0.6, 30, 10), 'early', 'with so few that is chance');
});
