'use client';
import { useActionState } from 'react';
import { type Told, addAccount, dropAccount, setRole } from '../../actions';
import { Sure } from '../stories/sure';

const Says = ({ told }: { told: Told }) => <p className={'note' + (told?.error ? ' bad' : '')} role="status">{told?.error || told?.ok}</p>;

export function Add({ roles, hint }: { roles: [id: string, is: string][]; hint?: string }) {
  const [told, act, busy] = useActionState(addAccount, null);
  return (
    <form className="form" action={act}>
      <h2>Δώστε πρόσβαση</h2>
      {hint && <p className="soft">{hint}</p>}
      <div className="row" style={{ maxWidth: 720 }}>
        <label style={{ flexBasis: 220 }}>Email<input name="email" type="email" maxLength={254} required autoComplete="off" /></label>
        <label>Δικαιώματα<select name="role" defaultValue="reader">{roles.map(([id, is]) => <option key={id} value={id}>{is}</option>)}</select></label>
        <button className="go" disabled={busy}>{busy ? 'Στέλνεται…' : 'Στείλτε πρόσκληση'}</button>
      </div>
      <Says told={told} />
    </form>
  );
}
/** What can be done about somebody. to: what they are not yet. */
export function Does({ id, email, to }: { id: string; email: string; to: 'admin' | 'reader' }) {
  const [turned, turn, turns] = useActionState(setRole, null), [gone, drop, drops] = useActionState(dropAccount, null), busy = turns || drops;
  return (
    <div className="act">
      <form action={turn}><input type="hidden" name="id" value={id} /><input type="hidden" name="role" value={to} /><button className="plain" disabled={busy} onClick={(e) => to === 'reader' || confirm(`Να γίνει διαχειριστής ο λογαριασμός ${email}; Θα μπορεί να αλλάζει τα πάντα, και το ποιος έχει πρόσβαση.`) || e.preventDefault()}>{to === 'admin' ? 'Κάντε τον διαχειριστή' : 'Κάντε τον αναγνώστη'}</button></form>
      <form action={drop}><input type="hidden" name="id" value={id} /><Sure ask={`Να χάσει την πρόσβαση ο λογαριασμός ${email}; Βγαίνει αμέσως, μαζί με όσα προγράμματα έχει συνδέσει.`}>Αφαιρέστε τον</Sure></form>
      {(turned?.error || gone?.error) && <Says told={turned?.error ? turned : gone} />}
    </div>
  );
}
