import assert from 'node:assert/strict';
import { before, test } from 'node:test';
import { fresh } from '../lib/fresh';

// a database of its own, in memory
Object.assign(process.env, { LOCAL_DB: 'memory://', DATABASE_URL: '' });
const { sql } = await import('drizzle-orm'), { db, rows } = await import('../lib/db'), { fares } = await import('./past'), { players, rides, sessions } = await import('../db/schema');
let last = 0;
const id = () => `00000000-0000-4000-8000-${String(++last).padStart(12, '0')}`;
/** Somebody with these rides: how many hours ago each ended, and whatever else there is to say about it. */
async function driver(list: ({ ago: number } & Partial<typeof rides.$inferInsert>)[]) {
  const d = await db(), who = id();
  await d.insert(players).values({ id: who });
  const [s] = await d.insert(sessions).values({ playerId: who }).returning();
  for (const { ago, ...r } of list) {
    const ended = new Date(Date.now() - ago * 3600e3);
    await d.insert(rides).values({ id: id(), sessionId: s.id, playerId: who, outcome: 'paid', startedAt: new Date(+ended - 240e3), endedAt: ended, fare: 6, tip: 1, story: 2.5, cut: 0.5, stars: 4, ...r });
  }
  return who;
}

before(async () => {
  await fresh();
});

test('the leaderboard gets what somebody was paid since six in the morning, and their last thirty rides', async () => {
  const [{ h }] = await rows<{ h: number }>(sql`select (extract(epoch from now() - (date_trunc('day', now() at time zone 'Europe/Athens' - interval '6 hours') + interval '6 hours') at time zone 'Europe/Athens') / 3600)::float as h`);
  assert.ok(h >= 0 && h <= 25, `${h}`);
  const a = await driver([{ ago: h + 0.1, stars: 2 }, { ago: h * 0.9 }, { ago: h * 0.5, tip: null, story: null, cut: null }, { ago: h * 0.4, outcome: 'left', fare: null }, { ago: h * 0.3, outcome: 'riding', endedAt: null }]);
  const b = await driver([...Array(40)].map((_, i) => ({ ago: h + 1 + i, stars: i < 30 ? 5 : 1 }))), c = await driver([...Array(35)].map((_, i) => ({ ago: (h * (i + 1)) / 40 }))), none = await driver([]);
  const all = await fares([a, b, c, none, id()]);
  assert.deepEqual(all.get(a)!.map((r) => [r.sum, r.stars, r.today, Math.round(r.to - r.from)]), [[9, 2, false, 240e3], [9, 4, true, 240e3], [6, 4, true, 240e3]]);
  assert.deepEqual([all.get(b)!.length, all.get(b)!.every((r) => r.stars === 5 && !r.today), all.get(c)!.length, all.size], [30, true, 35, 3]);
  assert.ok(all.get(b)!.every((r, i, l) => !i || r.to >= l[i - 1].to), 'the first one first');
  assert.equal((await fares([])).size, 0);
});
