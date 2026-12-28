// «Η καριέρα σας»: what we count for somebody, only of the game that they are in, and who is among the first 5 %.
import assert from 'node:assert/strict';
import { before, test } from 'node:test';
import { fresh } from './fresh';

Object.assign(process.env, { LOCAL_DB: 'memory://', DATABASE_URL: '' });
const s = await import('../db/schema'), { Career, again, career } = await import('./career'), { db } = await import('./db');
const id = (n: number) => `00000000-0000-4000-8000-${String(n).padStart(12, '0')}`, [A, B] = [1, 2].map(id), at = (hours: number) => new Date(Date.UTC(2026, 11, 24) + hours * 3600e3);

before(async () => {
  const d = await fresh();
  await d.insert(s.players).values([A, B].map((p) => ({ id: p })));
  // A: a game of two shifts, then a new one of two, the second of which has no ride yet
  await d.insert(s.sessions).values([[10, 0, 600, 5], [11, 2, 1200, 10], [12, 4, 300, 2.5], [13, 6, 60, 0.5]].map(([n, h, seconds, km]) => ({ id: id(n), playerId: A, seconds, km, visit: id(500 + n), startedAt: at(h) })));
  const ride = (n: number, session: number, h: number, more: object) => ({ id: id(n), sessionId: id(session), playerId: A, outcome: 'paid' as const, startedAt: at(h), ...more });
  await d.insert(s.rides).values([
    ride(100, 10, 0.1, { fare: 90, tip: 5, km: 9, destination: 'στην Πλάκα', title: 'Από πριν', score: 3 }), ride(101, 11, 2.1, { fare: 4, km: 1, destination: 'στην Πλάκα' }),
    ride(102, 12, 4.1, { fare: 6, tip: 1, story: 3, cut: 2, km: 2, destination: 'στη Βουλή', title: 'Βρισιά', score: 2.5, mean: true }), ride(103, 12, 4.2, { fare: 5, km: 3, destination: 'στο Θησείο', title: 'Το φέρι', score: 1.5, mean: false }),
    ride(104, 12, 4.3, { fare: 1, cut: 4, destination: 'στη Βουλή' }), { ...ride(105, 12, 4.4, { destination: 'στη Βουλή' }), outcome: 'left' as const },
  ]);
  const did: [number, string, string, number?][] = [[11, 'seller', 'coffee'], [12, 'seller', 'coffee'], [12, 'seller', 'coffee', 2], [13, 'omen', 'cats'], [13, 'cut', 'asked']];
  await d.insert(s.events).values(did.map(([n, what, how, t = 1]) => ({ visit: id(500 + n), t, what, how })));
});

test('only the game that they are in counts, by how many rides it has', async () => {
  const now = await career(A, { done: 3, deeds: true });
  assert.deepEqual(now, {
    km: 3, earned: 13, tips: 1, stories: 3, best: { euros: 8, to: 'στη Βουλή' }, far: { km: 3, to: 'στο Θησείο' }, often: { to: 'στη Βουλή', n: 2 }, tale: 'Το φέρι', did: { 'seller coffee': 2, 'omen cats': 1 }, top: false,
  });
  const [all, more, none, nobody] = await Promise.all([career(A, { done: 5, deeds: true }), career(A, { done: 40, deeds: false }), career(A, { done: 0, deeds: true }), career(B, { done: 0, deeds: true })]);
  assert.deepEqual([all.km, all.earned, all.best, all.tale, all.did], [18, 112, { euros: 95, to: 'στην Πλάκα' }, 'Από πριν', { 'seller coffee': 3, 'omen cats': 1 }]);
  assert.deepEqual([more.km, more.earned, more.did], [18, 112, undefined]); // some rides never got here
  assert.deepEqual([none.km, none.earned, none.best, none.did], [0.5, 0, null, { 'omen cats': 1 }]); // just begun: the shift after their last ride
  assert.deepEqual(nobody, { km: 0, earned: 0, tips: 0, stories: 0, best: null, far: null, often: null, tale: null, did: {}, top: false });
});
test('one in twenty is among the first, by all the hours they ever drove, once there are enough players', async () => {
  const d = await db(), many = Array.from({ length: 99 }, (_, i) => id(1000 + i));
  await d.insert(s.players).values(many.map((p) => ({ id: p })));
  await d.insert(s.sessions).values(many.map((p, i) => ({ id: id(2000 + i), playerId: p, seconds: 3000 + i })));
  assert.equal((await career(many[98], { done: 0, deeds: false })).top, false); // counted a moment ago, when there were hardly any
  again();
  const top = async () => (await Promise.all(many.map(async (p) => ((await career(p, { done: 0, deeds: false })).top ? p : null)))).filter(Boolean);
  assert.deepEqual(await top(), many.slice(-6)); // the 95th of a hundred, and who is above it
  assert.equal((await career(B, { done: 0, deeds: false })).top, false);
  assert.equal(Career.safeParse({ done: -1 }).success, false);
});
