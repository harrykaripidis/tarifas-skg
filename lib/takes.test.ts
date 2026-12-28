// A line that a live voice has read is kept and said again for nothing.
import assert from 'node:assert/strict';
import { before, test } from 'node:test';
import { fresh } from './fresh';

Object.assign(process.env, { LOCAL_DB: 'memory://', DATABASE_URL: '' });
const { db, rows } = await import('./db'), { keep, named, take } = await import('./takes'), { sql } = await import('drizzle-orm');
const DAY = 86400e3, start = Date.now(), line = 'Εδώ αριστερά στη Λέσβου.';
/** So many seconds of sound, all of one number, in pieces that do not end where ours do. */
const sound = (secs: number, of = 1) => { const all = Buffer.alloc(secs * 48000, of); return [all.subarray(0, 7000), all.subarray(7000)].map((b) => b.toString('base64')); };
const bytes = (pieces: string[] | null) => pieces && Buffer.concat(pieces.map((p) => Buffer.from(p, 'base64')));
const there = async () => (await rows<{ id: string }>(sql`select id from takes order by id`)).map((r) => r.id);

before(async () => {
  await fresh();
});

test('the same words in the same voice are read once', async () => {
  const id = named('anna', false, line);
  assert.equal(await take(id), null);
  await keep(id, sound(2.5), line.length, start);
  const had = await take(id, start);
  assert.deepEqual([had?.length, bytes(had)?.equals(bytes(sound(2.5))!)], [3, true]);
  assert.ok(had!.every((p) => Buffer.from(p, 'base64').length % 2 === 0)); // no number is torn in two
  await keep(id, sound(2.5, 9), line.length, start); // two asked at once: the first stays
  assert.equal(bytes(await take(id, start))![0], 1);
  assert.equal(new Set([id, named('stavros', false, line), named('anna', true, line), named('anna', false, line + ' ')]).size, 4);
});
test('what was cut short, or goes on after the last word, is not kept', async () => {
  const was = await there();
  await keep('short', sound(0.5), 60, start), await keep('long', sound(20), 24, start), await keep('none', [], 24, start), await keep('much', sound(20), 300, start);
  assert.deepEqual(await there(), was);
});
test('what nobody has said for a month goes', async () => {
  await keep('old', sound(1), 14, start + DAY), await keep('used', sound(1), 14, start + DAY);
  await take('used', start + 20 * DAY);
  await keep('new', sound(1), 14, start + 40 * DAY);
  assert.deepEqual(await there(), ['new', 'used']);
});
