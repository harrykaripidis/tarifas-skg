// Who is answered without a pass, how often, and what the whole of it may cost in a day.
import assert from 'node:assert/strict';
import { before, beforeEach, test } from 'node:test';
import { sql } from 'drizzle-orm';
import { fresh } from './fresh';

Object.assign(process.env, { LOCAL_DB: 'memory://', DATABASE_URL: '', SESSION_SECRET: 'x'.repeat(40) });
const { db, rows } = await import('./db'), { TASTE, limited } = await import('./guard'), { settle } = await import('./settings'), { taste } = await import('./taste');

before(async () => void (await fresh()));
const now = Date.now;
let who = 0, later = 0;
const wait = () => void (later += 15e3); // the settings are read anew after some seconds. Not a step for each look at the clock: the database looks at it as well, hundreds of times, and soon it is tomorrow
Date.now = () => now() + later;
beforeEach(wait);
const player = () => `00000000-0000-4000-8000-${String(++who).padStart(12, '0')}`, from = (n = 1) => new Headers({ 'x-forwarded-for': `1.2.3.${n}` });
const ask = async (p: string, kind: 'turn' | 'ear' | 'judge' | 'speak' = 'turn', n = 1) => limited(kind, p, from(n), { taste: (await taste(p))?.most });
/** They have driven, since so many hours, and this is what became of their ride. */
async function drove(p: string, outcome: 'riding' | 'left' | 'paid', hours = 0) {
  const d = await db();
  await d.execute(sql`insert into players (id, created_at) values (${p}, now() - ${hours}::int * interval '1 hour')`);
  const [{ id }] = await rows<{ id: string }>(sql`insert into sessions (player_id) values (${p}) returning id`);
  await d.execute(sql`insert into rides (id, session_id, player_id, outcome) values (gen_random_uuid(), ${id}, ${p}, ${outcome})`);
}

test('six answers for somebody new, and then there is a price', async () => {
  const p = player(), most = TASTE.turn[0];
  assert.equal((await taste(null))!.left, most, 'a page that has just been opened has no player yet');
  for (let i = 0; i < most; i++) assert.deepEqual([(await taste(p))!.left, await ask(p)], [most - i, null]);
  assert.deepEqual([(await taste(p))!.left, await ask(p)], [0, 'you']);
  assert.equal(await ask(p, 'judge'), null, 'what the talk was worth is still found out on arrival');
  assert.equal((await taste(player()))!.left, most);
});
test('only until a passenger has paid them, and only on their first day', async () => {
  const [riding, left, paid, old] = [player(), player(), player(), player()];
  await drove(riding, 'riding'), await drove(left, 'left'), await drove(paid, 'paid'), await drove(old, 'left', 30);
  assert.deepEqual([await ask(riding), await ask(left), await ask(paid), await ask(old)], [null, null, 'off', 'off']);
});
test('the microphone and the answers, and nothing else is read out for them', async () => {
  const p = player();
  assert.deepEqual([await ask(p, 'ear'), await ask(p, 'speak')], [null, 'off']);
});
test('one address does not get it for ever, and all together no more than an admin has said', async () => {
  const [, address] = TASTE.turn, day = sql`(now() at time zone 'Europe/Athens')::date`;
  assert.equal(await ask(player(), 'turn', 2), null);
  await (await db()).execute(sql`update usage set n = ${address} where key like 'ip:%:taste-turn' and n = 1`);
  assert.deepEqual([await ask(player(), 'turn', 2), await ask(player(), 'turn', 3)], ['you', null]);
  const [{ n }] = await rows<{ n: number }>(sql`select n from usage where day = ${day} and key = 'all:taste-turn'`), p = player();
  await settle({ tastes: n + 2 });
  wait();
  assert.deepEqual([(await taste(p))!.left, await ask(p, 'turn', 4), await ask(p, 'turn', 4), await ask(p, 'turn', 4), (await taste(p))!.left], [2, null, null, 'you', 0]);
  await settle({ tastes: 0 });
  wait();
  assert.deepEqual([await taste(p), await ask(player(), 'turn', 5)], [null, 'off']);
});
