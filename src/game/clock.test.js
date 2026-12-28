import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Clock, dayAt, hourAt, minutesOf, momentOf, nightAt, sunAt } from './clock.js';

const FORTY = Date.UTC(2026, 11, 27, 4, 11, 40), SIXTY = Date.UTC(2026, 11, 27, 10), MIN = 60_000, passed = (ms) => dayAt(ms) * 24 + hourAt(ms), near = (a, b, d = 1e-6) => Math.abs(a - b) < d;

test('a day took twenty minutes, then forty for a morning, and takes an hour since noon of 27 December', () => {
  for (const ms of [Date.UTC(2026, 11, 23, 9, 31), FORTY - 1]) assert.ok(minutesOf(ms) === 20 && near(passed(ms), ms / 50_000 + 17));
  for (const ms of [FORTY, SIXTY - 1]) assert.ok(minutesOf(ms) === 40 && near(passed(ms), passed(FORTY) + (ms - FORTY) / 100_000));
  for (const ms of [SIXTY, Date.UTC(2027, 5, 3, 9, 31)]) assert.ok(minutesOf(ms) === 60 && near(hourAt(ms), hourAt(ms + 60 * MIN)) && dayAt(ms + 60 * MIN) === dayAt(ms) + 1);
});
test('when it changed it was seven in the morning, and then midnight, and nobody\'s clock jumped', () => {
  for (const [turn, hour, slow] of [[FORTY, 7, 3.59], [SIXTY, 0, 2.39]]) {
    assert.equal(hourAt(turn), hour);
    let was = passed(turn - MIN);
    for (let ms = turn - MIN + 100; ms < turn + MIN; ms += 100) { const is = passed(ms), step = (is - was) * 3600; assert.ok(step > slow && step < 7.21, `${step} seconds of the city in a tenth of one`); was = is; }
  }
});
test('midnight whenever an hour begins, the turn of the year included', () => {
  for (const h of [10, 11, 22, 24 * 5 - 2, 24 * 200 - 3]) assert.equal(hourAt(Date.UTC(2026, 11, 27, h)), 0);
});
test('some thirty-five minutes of light and twenty-five of night', () => {
  const light = (low) => { let n = 0; for (let s = 0; s < 3600; s++) n += (sunAt(hourAt(SIXTY + s * 1000)).up * 180) / Math.PI > low; return n / 60; };
  assert.ok(near(light(0), 33, 0.5) && near(light(-5), 35.2, 0.5), `${light(0)} with the sun, ${light(-5)} with some light`);
  for (const [h, up] of [[6.5, false], [6.7, true], [13.2, true], [19.7, true], [19.9, false]]) assert.equal(sunAt(h).up > 0, up, `${h}`);
  assert.ok(sunAt(7).way > 0 && sunAt(19).way < 0, 'it rises in the east and sets in the west');
});
test('the moment of an hour is the moment at which it is that hour', () => {
  for (const ms of [Date.UTC(2026, 11, 20), FORTY, SIXTY, Date.UTC(2027, 2, 1)]) for (let day = dayAt(ms) - 2; day < dayAt(ms) + 3; day++) for (const h of [0, 7.3, 12, 19.99, 20, 20.01, 23.9]) {
    assert.ok(near(passed(momentOf(day, h)), day * 24 + h));
    assert.ok(near(momentOf(day, h + 24), momentOf(day + 1, h), 0.01));
  }
});
test('a night goes on until midday', () => {
  for (const day of [300, dayAt(FORTY), dayAt(SIXTY), dayAt(SIXTY) + 9]) {
    for (const h of [12.1, 20, 23.9, 24.1, 35.9]) assert.equal(nightAt(momentOf(day, h)), day, `${h}`);
    assert.equal(nightAt(momentOf(day, 36.1)), day + 1);
  }
});
test('a test can set the hour, also across the change', () => {
  for (const turn of [FORTY, SIXTY]) {
    const c = new Clock(() => 0, turn - 30_000);
    assert.equal(c.moment, turn - 30_000);
    for (const h of [3, 12, 22]) (c.hour = h), assert.ok(near(c.hour, h) && near(hourAt(c.moment), h), `${c.hour}, ${hourAt(c.moment)}`);
  }
});
