// What goes out by email. Resend carries it, and without RESEND_API_KEY nothing here does anything.
// The code of a pass, to whoever has just paid for it: a browser forgets, and the page inside another app is not opened twice. The address is the one they have given to Stripe. It goes from there to Resend, and is neither kept nor logged here.
// And the links into /admin, for those who have an account there: what they say is in lib/accounts.ts.
import * as FINE from '../src/game/fine.js';
import { lasts } from '../src/game/lasts.js';
import { shown } from './codes';
import { count } from './guard';
import { AGAIN, FAINT, type Letter, button, carry, mails, mute, para, sheet } from './letters';
import { NAME, SITE } from './site';
import { why } from './why';

/** Opens «Έχω κωδικό» with the code in it. Unlike the link in codes.ts it does not take the pass by itself: programs open the links of a letter before people do, and the pass would leave the cab of whoever has just paid. And what stands behind a # is sent to nobody. */
export const link = (code: string) => `${SITE}/#code=${shown(code)}`;

export type Bought = { id: string; code: string; fine: boolean; hours: number; until: Date };
const greek = (o: Intl.DateTimeFormatOptions, t: Date) => t.toLocaleString('el', { timeZone: 'Europe/Athens', ...o });

/** The letter itself. Nothing in it comes from the buyer. */
export function letter({ code, fine, hours, until }: Bought): Letter {
  const it = shown(code), to = link(code), end = `${greek({ day: 'numeric', month: 'long' }, until)}, ${greek({ hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }, until)}`;
  const what = `${fine ? `${FINE.NAME}: ` : ''}${lasts(hours)} με κουβέντα και χωρίς ουρά${fine ? `, ${FINE.BRIEF}` : ''}.`, ends = `Ισχύει ως: ${end} (ώρα Ελλάδας).`;
  const here = 'Εκεί που πληρώσατε παίζετε ήδη και δεν χρειάζεται να κάνετε τίποτα. Ο κωδικός είναι για άλλη συσκευή, ή αν τον ξεχάσει ο browser σας.';
  const one = 'Δουλεύει σε ένα ταξί τη φορά. Αν τον δώσετε στον κουνιάδο σας, οδηγεί εκείνος.', slip = 'Η απόδειξη έρχεται χωριστά, από τη Stripe. Για ό,τι άλλο, απαντήστε σε αυτό το email.';
  return {
    subject: `Ο κωδικός σας: ${it}`,
    text: [NAME, it, `${what}\n${ends}`, here, `Ανοίξτε το παιχνίδι με τον κωδικό:\n${to}`, one, slip].join('\n\n') + '\n',
    html: sheet(`<span style="font-size:14px;font-weight:600">Ο κωδικός σας</span><br><strong style="font-size:38px;line-height:1.2;font-weight:900;white-space:nowrap">${it}</strong>`, `${para(`<strong>${what}</strong><br>${ends}`)}${para(here)}
${button(to, 'Παίξτε σε άλλη συσκευή')}
${para(one)}${para(slip, FAINT)}`),
  };
}

/** Sends the code. Whoever has paid never waits for this. Should the server stop between two tries, the letter is lost. */
export async function post(to: string | null | undefined, p: Bought, waits = AGAIN) {
  if (!mails()) return;
  try {
    const is = to ? await carry(to, `code/${p.id}`, letter(p), waits) : 'none';
    if (!to) mute('Stripe has no address');
    await count({ [`mail:${is}`]: 1 });
  } catch (e) {
    mute(why(e));
  }
}
