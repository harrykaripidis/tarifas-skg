'use client';
import { useActionState } from 'react';
import { enter, sendLink } from '../actions';

/** For a link by email. Whether there is such an account it does not say. */
export function Ask({ to }: { to: string }) {
  const [told, act, busy] = useActionState(sendLink, null);
  return (
    <form className="form" action={act}>
      <input type="hidden" name="to" value={to} />
      <label>Email<input name="email" type="email" maxLength={254} autoComplete="email" required autoFocus /></label>
      <button className="go" disabled={busy}>{told?.ok ? 'Στείλτε μου άλλον' : 'Στείλτε μου σύνδεσμο'}</button>
      {told && <p className={'note' + (told.error ? ' bad' : '')} role="status">{told.error || <>{told.ok} Ανοίξτε τον σε αυτόν τον browser.</>}</p>}
    </form>
  );
}
export function Login({ to, focus }: { to: string; focus?: boolean }) {
  const [error, act, busy] = useActionState(enter, null);
  return (
    <form className="form" action={act}>
      <input type="hidden" name="to" value={to} />
      <label>Κωδικός<input name="password" type="password" autoComplete="current-password" required autoFocus={focus} /></label>
      <button className={focus ? 'go' : 'plain'} disabled={busy}>Είσοδος</button>
      {error && <p className="note bad" role="alert">{error}</p>}
    </form>
  );
}
