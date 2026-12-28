import type { Metadata } from 'next';
import { requireReader } from '@/lib/admin';
import { ADD, RESOURCE, connected, type Connection } from '@/lib/connect';
import { unplug } from '../../actions';
import { Copy } from '../codes/forms';
import { Head } from '../head';
import { Sure } from '../stories/sure';

export const metadata: Metadata = { title: 'Claude' };

const time = (d: Date) => d.toLocaleString('el', { timeZone: 'Europe/Athens', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });

/** whose: says who let it in, for an admin, who sees those of everybody. */
const Item = ({ c, whose }: { c: Connection; whose: boolean }) => (
  <li className="item">
    <div>
      <p className="q">{c.name}</p>
      <p className="soft small">{/^(localhost|127\.0\.0\.1)(:|$)/.test(c.host) ? 'Σε υπολογιστή' : c.host}. Συνδέθηκε {time(c.at)}. {c.used ? `Τελευταία χρήση ${time(c.used)}` : 'Δεν έχει χρησιμοποιηθεί ακόμα'}.{whose && ` ${c.by ? `Λογαριασμός: ${c.by}` : 'Συνδέθηκε με τον κωδικό'}, ${c.role === 'admin' ? 'όλα τα δικαιώματα' : 'μόνο ανάγνωση'}.`}</p>
    </div>
    <div className="act"><form action={unplug}><input type="hidden" name="id" value={c.id} /><Sure ask={`Να αποσυνδεθεί το «${c.name}»; Για να ξαναμπεί θα πρέπει να το συνδέσετε πάλι.`}>Αποσύνδεση</Sure></form></div>
  </li>
);

export default async function Page() {
  const who = await requireReader(), edits = who.role === 'admin', all = await connected(edits ? undefined : who.id);
  return (
    <>
      <Head title="Σύστημα" />
      <p className="soft" style={{ maxWidth: '86ch' }}>{edits ? 'Το Claude κάνει ό,τι και ο πίνακας. Συνδέστε το και ζητήστε του με δικά σας λόγια ό,τι κάνετε εδώ: πώς πήγε η εβδομάδα, δέκα κωδικούς για δημοσιογράφους, ποιες ιστορίες άρεσαν, καινούργιες ερωτήσεις.' : 'Το Claude διαβάζει ό,τι κι εσείς εδώ. Συνδέστε το και ρωτήστε το με δικά σας λόγια: πώς πήγε η εβδομάδα, ποιες ιστορίες άρεσαν, από πού έρχονται οι παίκτες. Δεν μπορεί να αλλάξει τίποτα.'}</p>
      <div className="forms">
        <section className="form">
          <p className="take" style={{ marginTop: 0 }}><a className="go" href={ADD} target="_blank" rel="noreferrer">Προσθήκη στο Claude</a></p>
          <p className="soft">Ανοίγει το Claude με το όνομα και τη διεύθυνση συμπληρωμένα. Πατήστε εκεί «Add» και «Connect», και εδώ «Ναι, να συνδεθεί». Από τότε το έχετε και στο κινητό και στον υπολογιστή.</p>
          <p>Αλλιώς βάλτε μόνοι σας αυτή τη διεύθυνση, στο Claude στα Connectors, «Add custom connector»:</p>
          <p className="made" style={{ marginTop: 0 }}><code>{RESOURCE}</code><Copy text={RESOURCE}>Αντιγραφή</Copy></p>
          <details><summary>Για το Claude Code</summary><p className="made"><code>claude mcp add --transport http tarifas {RESOURCE}</code><Copy text={`claude mcp add --transport http tarifas ${RESOURCE}`}>Αντιγραφή</Copy></p><p className="soft small" style={{ marginTop: 8 }}>Μετά γράψτε /mcp και διαλέξτε το.</p></details>
        </section>
        <section>
          <h2>Συνδεδεμένα {all.length > 0 && <span className="soft">{all.length}</span>}</h2>
          {all.length > 0 ? <ul className="list" style={{ marginTop: 12 }}>{all.map((c) => <Item key={c.id} c={c} whose={edits} />)}</ul> : <p className="soft">Κανένα ακόμα.</p>}
          <p className="soft small" style={{ maxWidth: '62ch', marginTop: 12 }}>Η διεύθυνση μόνη της δεν ανοίγει τίποτα: κάθε σύνδεση θέλει να έχετε μπει εδώ, και το «ναι» σας. Μπορεί ό,τι μπορεί όποιος την έκανε, και τελειώνει μαζί με την πρόσβασή του. Όποια δεν χρησιμοποιηθεί για 30 μέρες λήγει, και αν αλλάξει ο κωδικός της διαχείρισης λήγουν όλες.</p>
        </section>
      </div>
      <section>
        <h2>Κατεβάστε τα πάντα</h2>
        <p className="soft" style={{ maxWidth: '76ch' }}>Ένα αρχείο με όλες τις βάρδιες: τι είπαν, πού οδήγησαν, πού κόλλησαν, τι χάλασε. Δώστε το στο Claude για να βελτιώσει το παιχνίδι. Έχει μέσα όσα είπαν οι παίκτες, γι’ αυτό μην το δημοσιεύσετε.</p>
        <p className="take">{([[1, 'Σήμερα'], [7, '7 μέρες'], [30, '30 μέρες'], [0, 'Όλα']] as const).map(([d, name]) => <a key={d} href={`/admin/export?days=${d}`}>{name}</a>)}</p>
      </section>
    </>
  );
}
