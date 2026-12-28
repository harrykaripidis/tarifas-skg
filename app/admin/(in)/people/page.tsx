import type { Metadata } from 'next';
import { ROLES, everybody } from '@/lib/accounts';
import { me, requireAdmin } from '@/lib/admin';
import { Head } from '../head';
import { CLOCK, at } from '../say';
import { Add, Does } from './forms';

export const metadata: Metadata = { title: 'Πρόσβαση' };

const when = (t: Date) => at(+t, { day: 'numeric', month: 'short', ...CLOCK });

/** Who may come into the panel and what each may do there. The one page that is only for admins. */
export default async function Page() {
  await requireAdmin();
  const [who, all] = await Promise.all([me(), everybody()]);
  return (
    <>
      <Head title="Σύστημα" />
      <p className="soft" style={{ maxWidth: '86ch' }}>Όποιος είναι εδώ μπαίνει στη διαχείριση με έναν σύνδεσμο που του έρχεται στο email και ανοίγει μία φορά. Ο διαχειριστής βλέπει και αλλάζει τα πάντα. Ο αναγνώστης βλέπει τα πάντα εκτός από κωδικούς και διευθύνσεις IP, και δεν αλλάζει τίποτα. Το ίδιο ισχύει και για το Claude που συνδέει ο καθένας.</p>
      <div className="forms" style={{ gridTemplateColumns: 'minmax(0, 1fr)' }}>
        <Add roles={Object.entries(ROLES).map(([id, { is }]) => [id, is])} hint={who!.id ? undefined : 'Μπήκατε με τον κωδικό. Προσθέστε τη δική σας διεύθυνση ως διαχειριστή. Μόλις μπείτε με τον σύνδεσμο, ο κωδικός δεν ανοίγει πια.'} />
        <section>
          <h2>Έχουν πρόσβαση {all.length > 0 && <span className="soft">{all.length}</span>}</h2>
          {all.length > 0 ? <ul className="list" style={{ marginTop: 12 }}>{all.map((a) => (
            <li key={a.id} className="item">
              <div>
                <p className="q" style={{ overflowWrap: 'anywhere' }}>{a.email}</p>
                <p className="soft small">{ROLES[a.role].is}{a.id === who!.id && ', εσείς'}. {a.seen ? `Μπήκε τελευταία φορά με σύνδεσμο ${when(a.seen)}` : `Δεν έχει μπει ακόμα. Προστέθηκε ${when(a.at)}`}.</p>
              </div>
              {a.id !== who!.id && <Does id={a.id} email={a.email} to={a.role === 'admin' ? 'reader' : 'admin'} />}
            </li>
          ))}</ul> : <p className="soft">Κανείς ακόμα.</p>}
          {!who!.id && <p className="soft small" style={{ maxWidth: '62ch', marginTop: 12 }}>Μέχρι να μπει ένας διαχειριστής με σύνδεσμο, όποιος ξέρει τον κωδικό της διαχείρισης μπαίνει και χωρίς να είναι εδώ, με όλα τα δικαιώματα.</p>}
        </section>
      </div>
    </>
  );
}
