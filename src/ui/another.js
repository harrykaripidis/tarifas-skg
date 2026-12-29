// «Στείλτε τον κωδικό σε άλλο email», under the code of a pass that was paid for: whoever has mistyped their address at Stripe never gets the letter with it. The server is in lib/mail.ts.
const SAYS = {
  sent: 'Στάλθηκε. Αν δεν το βρείτε σε λίγα λεπτά, κοιτάξτε και στα ανεπιθύμητα.',
  bad: 'Αυτό δεν μοιάζει με email. Δείτε το ξανά.',
  enough: 'Στάλθηκε πολλές φορές σήμερα. Ξαναδοκιμάστε μετά τα μεσάνυχτα.',
  none: 'Δεν βρήκαμε πάσο που να έχετε πληρώσει εδώ. Ανανεώστε τη σελίδα.',
  failed: 'Δεν στάλθηκε. Δοκιμάστε ξανά σε λίγο.',
};
/** Asks for the letter. What to say about it, and whether it went. */
export async function send(to) {
  const r = await fetch('pay/mail', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ to }) }).catch(() => null), v = (await r?.json().catch(() => null)) || {};
  const is = v.is || v.error;
  return { ok: is === 'sent', says: SAYS[is] || SAYS.failed };
}
/** One line, and behind it a field for the address. */
export function another() {
  const e = document.createElement('details');
  e.className = 'another';
  e.innerHTML = '<summary>Στείλτε τον κωδικό σε άλλο email</summary><form novalidate><input type="email" name="email" aria-label="Το email σας" placeholder="Το email σας" autocomplete="email" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="send" maxlength="254" required><button>Στείλτε</button><p role="status"></p></form>';
  const f = e.querySelector('form'), field = f.querySelector('input'), b = f.querySelector('button'), says = f.querySelector('p');
  e.ontoggle = () => e.open && field.focus({ preventScroll: true });
  field.oninput = () => (says.textContent = '');
  for (const t of ['keydown', 'keyup']) f.addEventListener(t, (k) => k.key !== 'Escape' && k.stopPropagation()); // letters, and not the wheel
  f.onsubmit = async (s) => {
    s.preventDefault();
    if (b.disabled) return;
    b.disabled = true;
    says.textContent = 'Στέλνεται…';
    const is = await send(field.value);
    b.disabled = false;
    says.textContent = is.says;
    if (is.ok) field.value = '';
    else field.select();
  };
  return e;
}
