// Which Athens this is, and what the menu says of the other one.
import assert from 'node:assert/strict';
import test from 'node:test';
import { awaits, others } from './other.js';

test('only servers with the same streets that are open are offered', () => {
  assert.deepEqual(others({ athens: 0, athens2: 9, patra: 4 }, 'athens'), ['athens2']);
  assert.deepEqual(others({ athens: 0, athens2: 9 }, 'athens2'), ['athens']);
  assert.deepEqual(others({ athens: 0, patra: 4 }, 'athens'), []);
  assert.equal(others(undefined, 'athens'), undefined);
});
test('they read what awaits them before they give their place up', () => {
  assert.match(awaits({ athens2: 22, queue: { athens2: 0 } }, 'athens2'), /^Έχει 22 ελεύθερες θέσεις τώρα\./);
  assert.match(awaits({ athens2: 1 }, 'athens2'), /^Έχει μία ελεύθερη θέση/);
  assert.equal(awaits({ athens: 0, queue: { athens: 1234 } }, 'athens'), 'Είναι γεμάτη και περιμένουν 1.234. Θα μπείτε στο τέλος της ουράς.');
  assert.equal(awaits({ athens: 0, queue: { athens: 3 } }, 'athens', true), 'Είναι γεμάτη και περιμένουν 3. Με το πάσο σας περνάτε μπροστά από όσους δεν έχουν.');
  assert.match(awaits({ athens: 0, queue: {} }, 'athens'), /^Δεν ξέρουμε/);
});
