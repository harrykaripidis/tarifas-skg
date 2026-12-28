'use client';
import { useActionState, useEffect, useState } from 'react';
import { openLink } from '../actions';

/** What stands behind the # only the browser knows. */
export function Open() {
  const [token, set] = useState<string | null>(null);
  useEffect(() => {
    const look = () => set(location.hash.slice(1));
    look();
    addEventListener('hashchange', look); // another link in the same tab
    return () => removeEventListener('hashchange', look);
  }, []);
  return token === null ? null : <Try key={token} token={token} />;
}
/** One link. That it was no good is not held against the next one. */
function Try({ token }: { token: string }) {
  const [error, act, busy] = useActionState(openLink, null);
  return token && !error ? (
    <form className="form" action={act}>
      <input type="hidden" name="token" value={token} />
      <p>Μένετε συνδεδεμένοι σε αυτόν τον browser για δύο εβδομάδες.</p>
      <button className="go" disabled={busy} autoFocus>Μπείτε</button>
    </form>
  ) : (
    <div className="form">
      <p className="note bad" role="alert">{error || 'Ο σύνδεσμος δεν είναι ολόκληρος. Ανοίξτε τον ξανά από το email.'}</p>
      <p className="take"><a className="go" href="/admin/login">Ζητήστε καινούργιο</a></p>
    </div>
  );
}
