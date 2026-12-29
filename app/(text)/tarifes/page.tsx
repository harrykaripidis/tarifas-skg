import type { Metadata } from 'next';
import { PICTURES, shared } from '@/app/shared';
import { AIRPORT, CHECKED, DAY, FLAG, FLAT, GAZETTE, KTEL, LEAST, MINISTRY, NIGHT, PORT, SINCE, STATION, WAIT, WAYS, ZONE, ride } from './fares';

const YEAR = CHECKED.slice(0, 4);
const euro = (v: number) => `${v.toFixed(v % 1 ? 2 : 0).replace('.', ',')}\u00a0€`, about = (v: number) => `${v.toFixed(1).replace('.', ',')}0\u00a0€`;
const day = (s: string) => new Date(s).toLocaleDateString('el', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export const metadata: Metadata = shared(`Ταρίφες ταξί στη Θεσσαλονίκη ${YEAR}: χιλιόμετρο, νύχτα, αεροδρόμιο`,
  `Σημαία ${euro(FLAG)}, ${euro(DAY)} το χιλιόμετρο, ${euro(NIGHT)} μετά τα μεσάνυχτα. Αεροδρόμιο – κέντρο ${euro(FLAT.day)} ή ${euro(FLAT.night)}. Δώρο Χριστουγέννων το 2026 δεν υπάρχει.`, '/tarifes', PICTURES.thessaloniki);

const PRICES: [string, string][] = [
  ['Σημαία', euro(FLAG)],
  ['Το χιλιόμετρο, με απλή ταρίφα', euro(DAY)],
  ['Το χιλιόμετρο, με διπλή ταρίφα: από τις 00:00 ως τις 05:00, και έξω από τα όρια της πόλης', euro(NIGHT)],
  ['Η πιο φτηνή κούρσα', euro(LEAST)],
  ['Αναμονή, η ώρα', euro(WAIT)],
  ['Από λιμάνι, σταθμό τρένου ή ΚΤΕΛ', `+${euro(STATION)}`],
  ['Από ή προς το αεροδρόμιο, όταν δεν ισχύει η ενιαία τιμή', `+${euro(AIRPORT)}`],
];

export default async function Page({ searchParams }: { searchParams: Promise<{ alone?: string | string[] }> }) {
  const { alone } = await searchParams, q = new URLSearchParams({ via: 'tarifes' });
  if (alone !== undefined) q.set('alone', Array.isArray(alone) ? alone[0] : alone);
  return (
    <main>
      <h1>Πόσο κάνει το ταξί στη Θεσσαλονίκη</h1>
      <p>Οι ταρίφες που ισχύουν από τις {day(SINCE)}, με τον ΦΠΑ. Τις ελέγξαμε στις {day(CHECKED)}.</p>
      <table>
        <tbody>{PRICES.map(([what, price]) => <tr key={what}><th scope="row">{what}</th><td>{price}</td></tr>)}</tbody>
      </table>
      <p>Η διπλή ταρίφα δεν είναι διπλή. Είναι {Math.round((NIGHT / DAY - 1) * 100)}% πάνω. Ο οδηγός το ξέρει, μην του το πείτε.</p>
      <h2>Από το αεροδρόμιο στο κέντρο</h2>
      <p>{euro(FLAT.day)} από τις 05:00 ως τα μεσάνυχτα και {euro(FLAT.night)} από τα μεσάνυχτα ως τις 05:00. Το ίδιο και από το κέντρο στο αεροδρόμιο. Η τιμή είναι ενιαία, ό,τι κι αν γράψει το ταξίμετρο, και ισχύει για τη ζώνη του κέντρου που ορίζει το ΦΕΚ (από την Αγίας Σοφίας ως τον σταθμό, και ως τη Ναυάρχου Κουντουριώτου και τη Νίκης)· πιο έξω γράφει το ταξίμετρο. Ως τον Σεπτέμβριο ήταν 25 και 35.</p>
      <h2>Πόσο κάνει μια κούρσα από την Αριστοτέλους</h2>
      <table>
        <thead><tr><th scope="col">Ως</th><td>Χλμ.</td><td>Μέρα</td><td>Νύχτα</td></tr></thead>
        <tbody>{WAYS.map(([to, km]) => <tr key={to}><th scope="row">{to}</th><td>{km.toFixed(1).replace('.', ',')}</td><td>{about(ride(km, DAY))}</td><td>{about(ride(km, NIGHT))}</td></tr>)}</tbody>
      </table>
      <p>Περίπου, χωρίς αναμονή, και με την απλή ταρίφα ώσπου να πάει μεσάνυχτα. Τα χιλιόμετρα τα μετρήσαμε στον χάρτη του παιχνιδιού μας, που έχει τους αληθινούς δρόμους. Για αλλού: {euro(FLAG)}, και {euro(DAY)} για κάθε χιλιόμετρο.</p>
      <h2>Από το λιμάνι ή τα ΚΤΕΛ στο κέντρο</h2>
      <p>Από το λιμάνι, που είναι δίπλα στο κέντρο, η κούρσα πιάνει την ελάχιστη τιμή: {about(ride(PORT, DAY) + STATION)} μαζί με την επιβάρυνση, μέρα και νύχτα. Από τα ΚΤΕΛ Μακεδονία, περίπου {KTEL.toFixed(1).replace('.', ',')} χιλιόμετρα από το κέντρο, {about(ride(KTEL, DAY) + STATION)} τη μέρα και {about(ride(KTEL, NIGHT) + STATION)} τη νύχτα. Όποιος μπαίνει στο ταξί από λιμάνι, σιδηροδρομικό σταθμό ή σταθμό υπεραστικών λεωφορείων πληρώνει και {euro(STATION)} επιβάρυνση.</p>
      <h2>Έχει δώρο Χριστουγέννων το ταξί;</h2>
      <p>Τα Χριστούγεννα του 2026 όχι. Το υπουργείο Υποδομών και Μεταφορών το ξεκαθάρισε στις 15 Δεκεμβρίου: στις γιορτές δεν εισπράττεται δώρο και το κόμιστρο δεν αλλάζει. Φιλοδώρημα αφήνετε αν θέλετε. Αν ακούσατε και καλή ιστορία, το σκέφτεστε.</p>
      <h2>Και από την άλλη μεριά του ταξιμέτρου;</h2>
      <p>Το Ταρίφας είναι παιχνίδι στον browser: οδηγείτε εσείς το ταξί, στη Θεσσαλονίκη, με την ίδια σημαία και τις ίδιες ταρίφες. GPS δεν έχει. Η οδήγηση είναι δωρεάν.</p>
      <p><a className="go" href={`/thessaloniki?${q}`}>Οδηγήστε ένα</a> <a href="/odigos">Πώς παίζεται</a></p>
      <h2>Πού τα βρήκαμε</h2>
      <p>Στο <a href={GAZETTE} rel="noopener">ΦΕΚ Β΄ 5674/18.09.2026</a>, στο <a href={ZONE} rel="noopener">ΦΕΚ Β΄ 3136/21.06.2022</a> για τη ζώνη του αεροδρομίου, και, για το δώρο, στο <a href={MINISTRY} rel="noopener">έγγραφο του υπουργείου</a> που δημοσίευσε η ομοσπονδία των ταξί. Αν κάτι έχει αλλάξει από τότε, ισχύει αυτό που λέει το ΦΕΚ και όχι εμείς.</p>
    </main>
  );
}
