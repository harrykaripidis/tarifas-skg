// Who has it slow, counted from what the pages noted.
import assert from 'node:assert/strict';
import { before, test } from 'node:test';
import type { Note } from '../db/schema';
import { fresh } from './fresh';

Object.assign(process.env, { LOCAL_DB: 'memory://', DATABASE_URL: '' });
const { logs, players, sessions } = await import('../db/schema'), { smooth } = await import('./smooth');
const id = (n: number) => `00000000-0000-4000-8000-${String(n).padStart(12, '0')}`, ago = (minutes: number) => new Date(Date.now() - minutes * 6e4);
const speed = (...ms: unknown[]): Note[] => ms.map((v, i) => [30 * (i + 1), 'speed', { ms: v }] as Note);

before(async () => {
  const d = await fresh();
  await d.insert(players).values([1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => ({ id: id(n) })));
  let n = 100;
  const visit = async (player: number, minutes: number, system: string, build: string, seconds: number, ...notes: Note[][]) => {
    const v = id(n++);
    await d.insert(sessions).values({ playerId: id(player), visit: v, touch: /iPhone|Android/.test(system), seconds, startedAt: ago(minutes), frameMs: 1000 });
    await d.insert(logs).values([[[1, 'open', { build, system }]] as Note[], ...notes].map((items) => ({ visit: v, items })));
  };
  await visit(1, 20, 'Android', 'aaa', 300, speed(40, 40), speed(100, 100), [[9, 'speed', { scale: 0.5, ms: 70 }], [9, 'speed', { scale: 0.7, ms: 70 }], [9, 'speed', { scale: 'x', ms: 70 }]] as Note[]); // 70 on average, in two pieces
  await visit(2, 20, 'Android', 'aaa', 60, speed(33), [[50, 'lost', { stage: 'drive' }]] as Note[]);
  await visit(3, 20, 'iPhone', 'bbb', 40, speed(90)), await visit(3, 10, 'iPhone', 'bbb', 400, speed(30, 30, 30), [[2, 'killed', { after: 9 }]] as Note[]); // 45 over both
  await visit(4, 20, 'Windows', 'bbb', 500, speed(17, 1000, 'x', null, -4, 19)); // a covered page, and what is no number
  await visit(5, 20, 'iPhone', 'bbb', 5), await visit(6, 700, 'Android', 'old', 60, speed(80));
  await visit(7, 20, 'Android', 'aaa', 300, [[1, 'picture', { level: 'phone', chosen: true }]] as Note[], speed(363)), await visit(7, 21, 'iPhone', 'aaa', 60, [[1, 'picture', { level: 'phone', chosen: true }]] as Note[], speed(33)); // their own wish
  const card = (name: string): Note[] => [[1, 'picture', { level: 'light', card: name }]];
  await visit(8, 2000, 'Android', 'new', 600, card('ANGLE (ARM, Mali-G57 MC2, OpenGL ES 3.2)'), [[70, 'back', null], [90, 'lost', { seen: 80 }]] as Note[], [[50, 'away', {}], [91, 'away', {}]] as Note[]); // back again by then, though the notes came in another order
  await visit(9, 2000, 'Android', 'new', 300, card('ANGLE (Qualcomm, Adreno (TM) 610, OpenGL ES 3.2)'), [[50, 'away', {}], [55, 'lost', { seen: 40 }], [60, 'back', null]] as Note[]);
  await visit(9, 1999, 'Android', 'new', 5, card('Adreno (TM) 610 <b>'), [[20, 'lost', { seen: 0 }]] as Note[]);
});

test('slow is who has it slow on average, not for a moment', async () => {
  const list = await smooth(60, 'span'), of = (device: string) => { const r = list.find((l) => l.device === device)!; return [r.players, r.counted, r.slow, r.ms, r.lost, r.closed, r.minutes, r.short, r.shortSlow, r.shortLost]; };
  assert.deepEqual(of('Android'), [2, 2, 1, 51.5, 1, 0, 6, 1, 0, 1]);
  assert.deepEqual(of('iPhone'), [2, 1, 0, 45, 0, 1, 7, 1, 0, 0]);
  assert.deepEqual(of('phones'), [4, 3, 1, 45, 1, 1, 13, 2, 0, 1]);
  assert.deepEqual(of('computers'), [1, 1, 0, 18, 0, 0, 8, 0, 0, 0]);
});
test('who has chosen the graphics is counted apart', async () => {
  const list = await smooth(60, 'span');
  assert.deepEqual(['phones', 'iPhone', 'Android', 'computers'].map((d) => { const r = list.find((l) => l.device === d)!; return [r.hand, r.handSlow]; }), [[1, 1], [1, 0], [1, 1], [0, 0]]);
});
test('and how finely it was drawn', async () => {
  const list = await smooth(60, 'span');
  assert.deepEqual(['Android', 'iPhone'].map((d) => list.find((l) => l.device === d)!.fine?.toFixed(2)), ['0.60', undefined]);
});
test('by spans that end now, and by version, the oldest first', async () => {
  const spans = (await smooth(1440, 'span', 360)).filter((r) => r.device === 'Android');
  assert.deepEqual(spans.map((r) => [r.players, r.slow, r.short, r.shortSlow]), [[1, 1, 1, 1], [2, 1, 1, 0]]);
  assert.deepEqual((await smooth(1440, 'build')).filter((r) => r.device === 'phones').map((r) => [r.group, r.players, r.slow]), [['old', 1, 1], ['aaa', 2, 1], ['bbb', 2, 0]]);
});
test('a picture lost while nobody looks is not one that somebody lost', async () => {
  const of = (r: { group: string; lost: number; early: number; away: number; minutes: number }) => [r.group, r.lost, r.early, r.away, r.minutes], all = (await smooth(3000, 'build')).filter((r) => r.device === 'Android');
  assert.deepEqual(all.filter((r) => /new|aaa/.test(r.group)).map(of), [['new', 2, 1, 1, 15], ['aaa', 1, 0, 0, 6]]);
  assert.deepEqual((await smooth(3000, 'card')).filter((r) => r.group !== '?').map(of), [['Mali-G57', 1, 0, 0, 10], ['Adreno 610', 1, 1, 1, 5]]);
});
