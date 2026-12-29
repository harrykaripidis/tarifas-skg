// The squares and the tavernas of Larissa have the look of quarters at the sea, but not their shops.
import assert from 'node:assert/strict';
import test from 'node:test';

process.env.CITY_ID = 'larissa';
const [{ trade }, { default: quarters }] = await Promise.all(['../../world/signs.js', './quarters.js'].map((f) => import(f)));

test('nobody sells yacht gear, ferry tickets or the catch of the day on the plain, and every window has its goods', () => {
  for (const part of new Set([0, ...quarters.map(([look]) => look)])) for (const on of 'wtsb') for (let s = 0; s < 400; s++) {
    const t = trade(on, (k) => ((s * 37 + k * 61) % 401) / 401, [], part), says = `${t.word} · ${t.sub}`;
    assert.doesNotMatch(says, /YACHT|ΣΚΑΦ|ΠΛΟΙ|ΝΑΥΤΙΛ|ΝΑΥΤΙΚ|FERRY|ΑΚΤΟΠΛ|ΑΛΙΕΙΑ|ΨΑΡΟ|ΘΑΛΑΣΣ|ΟΣΤΡΑΚ|ΜΑΓΙΟ|κότερα|κατάρτια|δίχτυ|άγκυρ|πλοίο/, `${part}`);
    assert.ok(!'wt'.includes(on) || t.room > 0, `${says} in ${part}`);
  }
});
