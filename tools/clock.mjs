// For tests that write down what happened a minute ago and then count what there was today, or in this hour: just after midnight a minute ago was yesterday, and just after the full hour it was the hour before.
// So in the first ten minutes of an hour, and shortly before the next one, the clock of such a test is set to ten past, and goes on from there. The database in the memory asks the same clock.
const MIN = 60e3, HOUR = 60 * MIN, Real = Date, past = Real.now() % HOUR;
const ahead = past < 10 * MIN ? 10 * MIN - past : past > 57 * MIN ? 70 * MIN - past : 0;
if (ahead) globalThis.Date = class extends Real {
  constructor(...at) { at.length ? super(...at) : super(Real.now() + ahead); }
  static now() { return Real.now() + ahead; }
};
