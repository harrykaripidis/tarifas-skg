// The metro is on strike, on every tenth day around noon: for as long as it lasts nobody goes down the stairs, and whoever wanted to waits outside with a hand in the air.
// It is by the clock in Athens and not by that of the city, so that a driver can be told when to be there: 48 hours over there, which are two of ours (clock.js). It begins and ends when it is midnight there.
// Which stations and who stands there: src/street/walkout.js. What it changes for whoever looks for passengers: fares.js. (`strike` is what a driver gets on the wireless, wireless.js.)
const HOUR = 3600e3, DAY = 24 * HOUR;
/** From when until when, in hours of the day in Athens. */
export const HOURS = [12, 14];
/** The first day of it, and how many days later the next one is: rare, so that it stays an event. */
export const SINCE = Date.UTC(2026, 11, 29), EVERY = 10;

const there = new Intl.DateTimeFormat('en', { timeZone: 'Europe/Athens', hour: 'numeric', hourCycle: 'h23' });
/** Milliseconds that clocks in Athens are ahead of UTC. */
const ahead = (ms) => (((there.format(ms) - Math.floor(ms / HOUR) % 24 + 36) % 24) - 12) * HOUR;

/** The one that is on, or else the next: { from, to }, in milliseconds. */
export function walkout(ms) {
  const day = Math.floor((ms + ahead(ms)) / DAY) * DAY, on = (d) => { const from = d + HOURS[0] * HOUR; return { from: from - ahead(from), to: from - ahead(from) + (HOURS[1] - HOURS[0]) * HOUR }; };
  const last = SINCE + Math.max(0, Math.floor((day - SINCE) / (EVERY * DAY))) * EVERY * DAY, strike = on(last);
  return ms < strike.to ? strike : on(last + EVERY * DAY);
}
/** Is it on? */
export const out = (ms) => ms >= walkout(ms).from;
/** The word about the next one, from the day before. */
export function word(ms) {
  const { from } = walkout(ms), days = Math.floor((from + ahead(from)) / DAY) - Math.floor((ms + ahead(ms)) / DAY);
  return days > 1 ? null : [`Κέντρο: ${days ? 'αύριο' : 'σήμερα'} ${HOURS[0]}:00 με ${HOURS[1]}:00 απεργεί το μετρό. Θα ψάχνουν όλοι ταξί.`, `Dispatch: the metro is on strike ${days ? 'tomorrow' : 'today'}, ${HOURS[0]} to ${HOURS[1]}. Everybody will want a cab.`];
}
