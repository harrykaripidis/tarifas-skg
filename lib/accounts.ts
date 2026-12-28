// The people of /admin: an address each, and what it may do there (Role in lib/admin.ts). None has a password: whoever wants to come in asks for a letter, and the link in it is good once and for a quarter of an hour.
// The login page is open to all, so it says the same whether it knows an address or not. And this repository can be read by everybody: an address stands only in the database, never here and never in a log.
import { randomBytes } from 'node:crypto';
import { asc, eq, lt, sql } from 'drizzle-orm';
import { accounts, links } from '../db/schema';
import { type Me, type Role, SLOWLY, closed, eager, lock, opens, quarterly } from './admin';
import { db, rows } from './db';
import { count, enough, tally } from './guard';
import { FAINT, type Letter, button, carry, mails, mute, para, sheet } from './letters';
import type { Told } from './panel';
import { NAME, SITE } from './site';
import { why } from './why';

/** Each in a word, and what it may do, for the one who gets it. */
export const ROLES: Record<Role, { is: string; may: string }> = {
  admin: { is: 'Διαχειριστής', may: 'Βλέπετε και αλλάζετε τα πάντα.' },
  reader: { is: 'Αναγνώστης', may: 'Βλέπετε τα πάντα, εκτός από κωδικούς και διευθύνσεις IP. Δεν αλλάζετε τίποτα.' },
};
const MINS = 15, HOURS = 24; // how long a link is good that somebody asked for, and the first one, which comes without asking
const EACH = { quarter: 3, day: 10 }, ALL = 15; // letters to one account, and in a day to all of them: Resend takes 100 a day from us, and buyers get their codes out of the same hundred. What we know to be wanted is counted apart from what anybody has asked for, and so is the first letter of the day to each account: whoever keeps asking in the name of some does not keep out the others
const WAITS = [0, 5e3, 60e3]; // milliseconds before each try. Later than that the link would be half over

export type Account = { id: string; email: string; role: Role; at: Date; seen: Date | null };
/** An address as somebody types it, or null: one alone, in small letters. */
export const address = (text: string) => ((s) => (s.length <= 254 && /^[\w.!#$%&'*+/=?^`{|}~-]{1,64}@[a-z\d-]{1,63}(\.[a-z\d-]{1,63})+$/.test(s) ? s : null))(text.trim().toLowerCase());
export const everybody = async (): Promise<Account[]> =>
  (await db()).select({ id: accounts.id, email: accounts.email, role: accounts.role, at: accounts.createdAt, seen: accounts.seenAt }).from(accounts).orderBy(asc(accounts.createdAt));
/** Whether there is anybody to send a link to. */
export const anybody = async () => (await rows(sql`select from accounts limit 1`)).length > 0;

/** Tied to the password as everything here: a new one makes the links that are out good for nothing. */
const hash = (token: string) => lock(`link ${token}`);
/** What stands behind a # is sent to nobody: neither our log nor the site they go to next gets to see it. */
export const link = (token: string) => `${SITE}/admin/enter#${token}`;

/** The letter itself. Nothing in it comes from whoever asked for it. first: nobody has asked, they were given an account. */
export function letter(role: Role, token: string, first: boolean): Letter {
  const to = link(token), lead = first ? 'Έχετε πρόσβαση στη διαχείριση του παιχνιδιού.' : 'Ζητήσατε να μπείτε στη διαχείριση.', may = ROLES[role].may;
  const once = first ? `Ο σύνδεσμος ανοίγει μία φορά και ισχύει για ${HOURS} ώρες. Μετά ζητάτε καινούργιο στο ${SITE}/admin, με αυτή τη διεύθυνση.` : `Ο σύνδεσμος ανοίγει μία φορά και ισχύει για ${MINS} λεπτά.`;
  const mine = `${first ? '' : 'Αν δεν τον ζητήσατε εσείς, δεν χρειάζεται να κάνετε τίποτα. '}Μην τον προωθήσετε: όποιος τον ανοίξει μπαίνει στη θέση σας.`;
  return {
    subject: first ? 'Πρόσβαση στη διαχείριση' : 'Είσοδος στη διαχείριση',
    text: [NAME, lead, may, `Μπείτε από εδώ:\n${to}`, once, mine].join('\n\n') + '\n',
    html: sheet(`<strong style="font-size:22px;line-height:1.25;font-weight:900">${lead}</strong>`, `${para(may)}
${button(to, 'Μπείτε')}
${para(once)}${para(mine, FAINT)}`),
  };
}

/** Writes to one of them. sure: an admin has just added them, or they ask from a browser in which they were in before. 'many': they, or all together, have had enough letters for now. */
async function write({ id, email, role }: Pick<Account, 'id' | 'email' | 'role'>, { first = false, sure = first, waits }: { first?: boolean; sure?: boolean; waits: number[] }): Promise<'sent' | 'failed' | 'many'> {
  const which = sure ? 'sure' : 'to';
  if (await enough(quarterly(`${which}:${id}`), EACH.quarter)) return 'many';
  const today = await tally(`login:${which}:${id}`);
  if (today > EACH.day || (await enough(`login:${sure ? 'sure' : today === 1 ? 'first' : 'more'}`, ALL))) return 'many';
  const token = randomBytes(32).toString('base64url'), d = await db();
  await d.delete(links).where(lt(links.until, sql`now()`));
  await d.insert(links).values({ hash: hash(token), accountId: id, until: new Date(Date.now() + (first ? HOURS * 60 : MINS) * 60e3) });
  if (!mails()) { // only at home: see able()
    console.log('[admin] no RESEND_API_KEY, so the link is here:', link(token));
    return 'sent';
  }
  const is = await carry(email, `link/${randomBytes(12).toString('hex')}`, letter(role, token, first), waits);
  await count({ [`link:${is}`]: 1 });
  return is;
}
/** Whether letters can go out at all. At home, without a key, they come up in the terminal. */
export const able = () => mails() || process.env.NODE_ENV !== 'production';

/** Somebody at the login page wants a link. Says only what is true for everybody: whether there is such an account they find out in their mail. known: the account that was in from this browser before (known() in lib/admin.ts). later: the letter goes once they have their answer, so not even the time it takes says anything. */
export async function ask(text: string, known: string | null, from: Headers, later: (work: () => Promise<unknown>) => void): Promise<Told> {
  const email = address(text);
  if (closed() || !able()) return { error: `Από εδώ δεν φεύγουν email.${(await opens()) ? ' Μπείτε με τον κωδικό.' : ''}` };
  if (!email) return { error: 'Αυτή δεν είναι διεύθυνση email.' };
  if (await eager(from)) return { error: SLOWLY };
  later(async () => {
    try {
      const [a] = await (await db()).select().from(accounts).where(eq(accounts.email, email));
      if (a && (await write(a, { sure: a.id === known, waits: WAITS })) === 'many') console.warn(`[admin] no more links for ${a.id} for now`);
    } catch (e) {
      mute(why(e));
    }
  });
  return { ok: `Αν αυτή η διεύθυνση έχει πρόσβαση, ο σύνδεσμος έρχεται σε λίγο. Ισχύει για ${MINS} λεπτά.` };
}
/** Uses a link up. Whose it was, or null: it was used, or is too old. */
export async function use(token: string): Promise<string | null> {
  if (closed() || !/^[\w-]{43}$/.test(token)) return null;
  const [l] = await rows<{ id: string }>(sql`with it as (delete from links where hash = ${hash(token)} returning account_id, until) select account_id as id from it where until > now()`); // whoever comes with the same one in the same moment finds nothing
  if (!l) return null;
  const d = await db();
  await d.delete(links).where(eq(links.accountId, l.id)); // of several that they asked for, the others go too
  await d.update(accounts).set({ seenAt: sql`now()` }).where(eq(accounts.id, l.id));
  return l.id;
}

const isRole = (s: string): s is Role => Object.hasOwn(ROLES, s), GONE = 'Δεν υπάρχει πια.', SELF = 'Τα δικά σας δικαιώματα τα αλλάζει μόνο άλλος διαχειριστής.';
const note = (by: Me, what: string) => console.log(`[admin] ${by.id || 'the password'} ${what}`);
/** Gives somebody an account and writes to them. That has to be tried only once: they can ask for another link. */
export async function add(text: string, role: string, by: Me): Promise<Told> {
  const email = address(text), id = randomBytes(8).toString('hex');
  if (!email) return { error: 'Αυτή δεν είναι διεύθυνση email.' };
  if (!isRole(role)) return { error: 'Διαλέξτε τι θα μπορεί.' };
  if (!(await (await db()).insert(accounts).values({ id, email, role }).onConflictDoNothing().returning({ id: accounts.id })).length) return { error: 'Έχει ήδη πρόσβαση.' };
  note(by, `added ${id} as ${role}`);
  const is = able() ? await write({ id, email, role }, { first: true, waits: [0] }) : 'failed';
  return { ok: is === 'sent' ? 'Προστέθηκε. Ο σύνδεσμος έφυγε με email.' : `Προστέθηκε, αλλά το email δεν έφυγε. Μπορεί να ζητήσει σύνδεσμο στο ${SITE}/admin.` };
}
export async function setRole(id: string, role: string, by: Me): Promise<Told> {
  if (id === by.id) return { error: SELF };
  if (!isRole(role) || !(await (await db()).update(accounts).set({ role }).where(eq(accounts.id, id)).returning({ id: accounts.id })).length) return { error: GONE };
  note(by, `made ${id} ${role}`);
  return { ok: `Τώρα είναι ${ROLES[role].is}.` };
}
/** Out, at once: also what they had let in to /mcp, which goes with the row. */
export async function drop(id: string, by: Me): Promise<Told> {
  if (id === by.id) return { error: SELF };
  if (!(await (await db()).delete(accounts).where(eq(accounts.id, id)).returning({ id: accounts.id })).length) return { error: GONE };
  note(by, `removed ${id}`);
  return { ok: 'Δεν έχει πια πρόσβαση.' };
}
