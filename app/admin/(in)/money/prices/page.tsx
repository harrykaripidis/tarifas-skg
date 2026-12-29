import type { Metadata } from 'next';
import { requireReader } from '@/lib/admin';
import { COPIES, EMAILS, FEE, MAKING, PLAN, RATE, SERVER, VAT } from '@/lib/money';
import { DRIVEN } from '@/lib/passes';
import { sells, testing } from '@/lib/pay';
import { settled } from '@/lib/settings';
import { KINDS, PASS } from '@/lib/sold';
import { CENTS, HOURS, MORE, NAME } from '@/src/game/fine.js';
import { lasts } from '@/src/game/lasts.js';
import { finer } from '../../../actions';
import { Head } from '../../head';
import { Only } from '../../only';
import { cents, euro, n1 } from '../../say';
import { PASSES } from '../../words';

export const metadata: Metadata = { title: 'Τιμές' };
const percent = (v: number) => `${n1(v * 100)}%`;

/** What a pass costs now, whether the dear one is on sale, and how the profit of a day is worked out. */
export default async function Page() {
  await requireReader();
  const { fine } = await settled(), left = (c: number) => c / 100 - (c / 100) * (VAT / (1 + VAT)) - FEE.each - (c / 100) * FEE.part;
  return (
    <>
      <Head title="Χρήματα" />
      <div className="board">
        <section className="c7">
          <header><h2>Τι πουλιέται τώρα</h2><span className={sells() ? (testing() ? 'pill warn' : 'pill') : 'pill bad'}><i className={sells() ? (testing() ? 'dot warn' : 'dot') : 'dot bad'} />{sells() ? (testing() ? 'Stripe με δοκιμαστικό κλειδί' : 'Οι πληρωμές είναι ανοιχτές') : 'Οι πληρωμές είναι κλειστές'}</span></header>
          <table>
            <thead><tr><th>Πάσο</th><th className="n">Τιμή</th><th className="n">Μένουν μετά τον ΦΠΑ και τη Stripe</th></tr></thead>
            <tbody>{KINDS.filter((k) => k !== 'fine' || fine).map((k) => <tr key={k}><td>{PASSES[k]}{k === 'deal' && <><br /><span className="soft small">για όποιον έχει οδηγήσει {n1(DRIVEN / 3600)} ώρες</span></>}</td><td className="n"><b>{cents(PASS[k].cents / 100)}</b></td><td className="n">{cents(left(PASS[k].cents))}</td></tr>)}</tbody>
          </table>
          <p className="under">Οι τιμές αλλάζουν μόνο στον κώδικα του παιχνιδιού, όχι από εδώ.{!sells() && ' Λείπουν τα κλειδιά της Stripe, οπότε κανένα πάσο δεν πουλιέται. Οι δωρεάν κωδικοί δουλεύουν κανονικά.'}</p>
        </section>
        <form action={finer} className="form c5">
          <h2>{NAME} <span className="soft">{fine ? `πουλιέται, ${euro(CENTS / 100)}` : 'δεν πουλιέται'}</span></h2>
          <p className="soft">Το ακριβό πάσο: ό,τι έχει το απλό, για {lasts(HOURS)}. {MORE} {fine ? 'Αν το αποσύρετε, χάνεται αμέσως από το μενού, την ουρά και τους όρους. Όσοι το έχουν το κρατούν.' : 'Τώρα δεν φαίνεται πουθενά. Όσοι το έχουν το κρατούν, και οι κωδικοί που δίνετε εσείς δουλεύουν.'}</p>
          <input type="hidden" name="to" value={fine ? 'off' : 'on'} />
          <Only><button className={fine ? 'plain' : 'go'}>{fine ? 'Αποσύρετέ το' : 'Βάλτε το σε πώληση'}</button></Only>
        </form>
        <section>
          <header><h2>Πώς βγαίνει το κέρδος</h2><span className="soft">υπολογισμός, όχι λογιστήριο</span></header>
          <dl className="rows">
            <div><dt>ΦΠΑ, μέσα στην τιμή</dt><dd>{percent(VAT)}</dd></div>
            <div><dt>Stripe, από κάθε πληρωμή</dt><dd>{euro(FEE.each)} και {percent(FEE.part)}</dd></div>
            <div><dt>Από πληρωμή που γύρισε πίσω, όλη ή ένα μέρος</dt><dd>η Stripe κρατάει όσα είχε πάρει</dd></div>
            <div><dt>Claude και φωνή</dt><dd>από τη χρήση, με τις τιμές του καταλόγου</dd></div>
            <div><dt>Συνδρομή στην Claude, από τις 28 Δεκεμβρίου 2026</dt><dd>{MAKING.month} $ τον μήνα</dd></div>
            <div><dt>Πακέτο της ElevenLabs, από τις 25 Δεκεμβρίου 2026</dt><dd>{PLAN.month} $ τον μήνα</dd></div>
            <div><dt>Διακομιστής, από τις 27 Δεκεμβρίου 2026</dt><dd>{SERVER[0].month} $ τον μήνα <span className="soft">πριν {SERVER[1].month} $</span></dd></div>
            <div><dt>Αντίγραφα ασφαλείας, από τις 25 Δεκεμβρίου 2026</dt><dd>{COPIES.month} $ τον μήνα</dd></div>
            <div><dt>Πακέτο της Resend για τα email, από τις 28 Δεκεμβρίου 2026</dt><dd>{EMAILS.month} $ τον μήνα</dd></div>
            <div><dt>Ένα ευρώ μετράει για</dt><dd>{RATE.toLocaleString('el')} $</dd></div>
          </dl>
          <p className="under">Η Claude έχει μέσα και τη συνδρομή μας, πάνω από όσα κοστίζουν οι απαντήσεις των πελατών. Ο διακομιστής έχει μέσα τα αντίγραφα ασφαλείας και το πακέτο της Resend. Η φωνή έχει μέσα και την αναγνώριση ομιλίας, με βάση τα γράμματα που είπαν οι οδηγοί. Κάθε μέρα μετράει τουλάχιστον όσο το μερίδιό της από το πακέτο της ElevenLabs: οι μονάδες του κοστίζουν περίπου όσο λέει ο κατάλογος, γι’ αυτό δεν μπαίνει και από πάνω. Όσα γύρισαν πίσω δεν μετράνε στα έσοδα, αλλά όσα κράτησε από αυτά η Stripe μετράνε στα έξοδα, ως επιστροφές. Δεν μετράνε η Jev που ξεχωρίζει γρήγορα τι ειπώθηκε, και όσα πληρώνονται έξω από το παιχνίδι: άλλες συνδρομές, διαφήμιση, φόρος εισοδήματος.</p>
        </section>
      </div>
    </>
  );
}
