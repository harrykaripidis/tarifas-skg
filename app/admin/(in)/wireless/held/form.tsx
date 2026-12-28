'use client';
import { useActionState } from 'react';
import { hold } from '../../../actions';

/** Keeps a stretch for longer. since, till: what stands in it at first. hours: how long all is kept, and how long a stretch can be. sound: whether that is kept now. */
export function Keep({ cities, city, since, till, hours, sound }: { cities: [id: string, is: string][]; city: string; since: string; till: string; hours: { keep: number; most: number }; sound: boolean }) {
  const [told, act, busy] = useActionState(hold, null);
  return (
    <form className="form" action={act}>
      <h2>Κρατήστε ένα κομμάτι</h2>
      <p className="soft">Για καταγγελία στην αστυνομία. Ό,τι ειπώθηκε τότε μένει εδώ και μετά τις {hours.keep} ώρες, με το κείμενο{sound ? ' και τον ήχο' : ''}, μέχρι να το διαγράψετε. Κρατήστε μόνο όσο χρειάζεται.</p>
      {cities.length > 1 ? <label>Πόλη<select name="city" defaultValue={city}>{cities.map(([id, is]) => <option key={id} value={id}>{is}</option>)}</select></label> : <input type="hidden" name="city" value={city} />}
      <div className="row">
        <label>Από<input name="since" type="datetime-local" defaultValue={since} required /></label>
        <label>Ως<input name="till" type="datetime-local" defaultValue={till} required /></label>
      </div>
      <p className="soft">Ώρα Αθήνας, ως {hours.most} ώρες τη φορά.</p>
      <label>Γιατί<input name="why" maxLength={200} required autoComplete="off" /></label>
      <button className="go" disabled={busy}>{busy ? 'Κρατιέται…' : 'Κρατήστε το'}</button>
      <p className={'note' + (told?.error ? ' bad' : '')} role="status">{told?.error || told?.ok}</p>
    </form>
  );
}
