// The money of the game has its € upside down, and what costs real money never does.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { coins } from '../world/letters.js';

const css = readFileSync(new URL('./style.css', import.meta.url), 'utf8'), rule = (s) => css.split('\n').filter((l) => l.startsWith(`${s} {`)).join('\n');

test('on a canvas only the euro sign is turned, and the line stays where it was', () => {
  for (const [textAlign, x] of [['left', 100], ['right', 160]]) {
    const all = [], g = { textAlign, measureText: (s) => ({ width: s.length * 10, actualBoundingBoxAscent: 14 }), save: () => all.push('save'), restore: () => all.push('restore'), translate: (...a) => all.push(a), rotate: (a) => all.push(a), fillText: (...a) => all.push([...a, g.textAlign]) };
    coins(g, '0,00 €', x, 50);
    assert.deepEqual(all, [['0,00 ', 100, 50, 'left'], 'save', [160, 36], Math.PI, ['€', 0, 0, 'left'], 'restore', ['', 160, 50, 'left']]);
    assert.equal(g.textAlign, textAlign);
  }
});
test('the pages with money of the game have the font for it', () => {
  for (const s of ['.stats b', '.toast', '.choices button', '.note i', '.atlas', '.atlas u', '.old, .sheet:is(.career, .top, .move)']) assert.match(rule(s), /var\(--game\)/, s);
  assert.match(rule('.receipt'), /'Game euro'/);
});
test('and those with a price in real money do not', () => {
  assert.match(rule('.receipt .charge'), /font-family: ui-monospace/, 'a pass that the receipt offers');
  for (const s of ['.ticket em', '.tick strong']) assert.ok(rule(s) && !/--game|Game euro/.test(rule(s)), s);
  assert.doesNotMatch(readFileSync(new URL('./sale.js', import.meta.url), 'utf8'), /--game|Game euro/);
});
