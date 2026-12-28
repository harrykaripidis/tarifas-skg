'use client';
import { useActionState } from 'react';
import type { Settings } from '@/lib/settings';
import { bring } from '../../../actions';
import { useEdits } from '../../only';

const TO: Record<Settings['friends'], [name: string, means: string]> = {
  on: ['Ανοιχτό', 'Όποιος θέλει παίρνει σύνδεσμο.'],
  ending: ['Κλείνει', 'Κανείς δεν παίρνει καινούργιο σύνδεσμο και το παιχνίδι δεν το λέει πουθενά. Οι σύνδεσμοι που έχουν δοθεί μετράνε.'],
  off: ['Κλειστό', 'Δεν μετράει κανείς άλλος. Όσα πάσα κερδήθηκαν μένουν.'],
};
/** Whether three friends bring a pass, and how many of these there are in a day. A reader is only told. */
export function Bring({ now, rewards, most }: { now: Settings['friends']; rewards: number; most: number }) {
  const edits = useEdits(), [told, act, busy] = useActionState(bring, null);
  if (!edits) return (
    <section className="c5">
      <h2>Διακόπτης <span className="soft">{TO[now][0].toLowerCase()}</span></h2>
      <p>{TO[now][1]}</p>
      <p className="soft">Πάσα την ημέρα, για όλους μαζί: {rewards}. Όποιος κερδίσει μετά το τελευταίο το παίρνει την επόμενη μέρα.</p>
    </section>
  );
  return (
    <form action={act} className="form c5">
      <h2>Διακόπτης <span className="soft">{TO[now][0].toLowerCase()}</span></h2>
      {Object.entries(TO).map(([to, [name, means]]) => <label key={to} className="check"><input type="radio" name="to" value={to} defaultChecked={to === now} /> <span><b>{name}.</b> {means}</span></label>)}
      <label>Πάσα την ημέρα, για όλους μαζί <input type="number" name="rewards" min={0} max={most} required defaultValue={rewards} /></label>
      <p className="soft">Όποιος κερδίσει μετά το τελευταίο το παίρνει την επόμενη μέρα.</p>
      <button className="go" disabled={busy}>Αποθήκευση</button>
      <small className={told?.error ? 'bad' : undefined} role="status">{told?.error || told?.ok}</small>
    </form>
  );
}
