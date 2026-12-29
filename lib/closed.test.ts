// A city that no admin has opened: its server gives nothing away, and as long as there is none the panel does not call that a fault.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fresh } from './fresh';

Object.assign(process.env, { LOCAL_DB: 'memory://', DATABASE_URL: '' });
const { settle, settled } = await import('./settings'), { heed } = await import('./sofar');

test('a city that nobody has opened gives no licence without a pass, also when no admin has ever touched it', async () => {
  await fresh();
  const only = async () => (await Promise.all((['athens', 'patra', 'larissa'] as const).map((id) => settled(id)))).map((s) => s.members);
  assert.deepEqual(await only(), [false, true, true]);
  await settle({ open: ['patra'] });
  assert.deepEqual(await only(), [false, false, true]);
  await settle({ members: true }, 'patra'); // open to those with a pass
  assert.deepEqual(await only(), [false, true, true]);
});
test('a server that does not answer is a fault only where players may drive', async () => {
  const town = (id: 'patra' | 'larissa', doors: 'off' | 'pass' | 'all') => ({ id, is: '', doors, now: null, players: 0, rides: 0 }), of = async (...list: ReturnType<typeof town>[]) => (await heed({ list })).flatMap((h) => (h.what === 'city' ? [h.city] : []));
  assert.deepEqual(await of(town('patra', 'all'), town('larissa', 'off')), ['patra']);
  assert.deepEqual(await of(town('patra', 'pass'), town('larissa', 'pass')), ['patra', 'larissa']);
});
