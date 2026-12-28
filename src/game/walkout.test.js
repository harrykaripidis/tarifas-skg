// The strike of the metro: when it is, and what a driver hears of it.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { hourAt } from './clock.js';
import { out, SINCE, walkout, word } from './walkout.js';

const at = (s) => Date.parse(s), HOUR = 3600e3;

test('it is on from noon until two in Athens, in winter and in summer', () => {
  for (const [day, zone] of [['2027-01-08', '+02:00'], ['2027-07-17', '+03:00']]) {
    assert.deepEqual(['11:59:59', '12:00:00', '13:59:59', '14:00:00', '00:30:00'].map((t) => out(at(`${day}T${t}${zone}`))), [false, true, true, false, false]);
  }
});
test('once in ten days, also when the clocks are changed', () => {
  const seen = [];
  for (let t = at('2026-12-28T00:30:00+02:00'), n = 0; n < 24 * 400; n++, t += HOUR) {
    const { from, to } = walkout(t), h = (ms) => new Date(ms).toLocaleTimeString('en-GB', { timeZone: 'Europe/Athens' });
    if (seen.at(-1) !== from) seen.push(from), assert.deepEqual([h(from), h(to)], ['12:00:00', '14:00:00']);
    assert.ok(to > t && from - t < 10 * 24 * HOUR);
  }
  const days = seen.map((ms) => Math.floor(ms / (24 * HOUR)));
  assert.ok(days.length > 39 && days.every((d, i) => !i || d - days[i - 1] === 10));
  assert.deepEqual(seen.slice(0, 3).map((ms) => new Date(ms).toISOString().slice(0, 10)), ['2026-12-29', '2027-01-08', '2027-01-18']);
});
test('that is 48 hours in the city, from midnight to midnight', () => {
  const { from, to } = walkout(at('2027-01-08T10:00:00Z'));
  for (const t of [from, to]) assert.ok(Math.min(hourAt(t), 24 - hourAt(t)) < 1e-6);
  assert.equal((to - from) / HOUR, 2);
});
test('there is none before the first one', () => {
  assert.equal(out(SINCE - 12 * HOUR), false);
  assert.equal(walkout(SINCE - 50 * HOUR).from, at('2026-12-29T12:00:00+02:00'));
});
test('the day before, and on the day itself until it is over, one hears of the next', () => {
  assert.equal(word(at('2026-12-27T20:00:00+02:00')), null, 'not two days before');
  assert.match(word(at('2026-12-28T20:00:00+02:00'))[0], /αύριο 12:00 με 14:00/);
  assert.match(word(at('2026-12-29T00:10:00+02:00'))[0], /σήμερα/);
  assert.equal(word(at('2026-12-29T14:00:00+02:00')), null, 'it is over, and the next is far');
  assert.match(word(at('2027-01-07T09:00:00+02:00'))[0], /αύριο/);
});
