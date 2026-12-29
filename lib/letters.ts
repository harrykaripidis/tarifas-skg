// Our letters: the paper they are written on, and Resend, which carries them. Without RESEND_API_KEY nothing goes out. Who writes what is in lib/mail.ts (codes), lib/accounts.ts (links into /admin) and lib/alarm.ts, which belongs to the city server: so nothing here may need more than this.
import { key } from './keys';
import { NAME } from './site';
import { why } from './why';

const FROM = 'onboarding@resend.dev'; // Resend's test sender; set your own verified sender domain here if you send mail
export const AGAIN = [0, 5e3, 60e3, 600e3]; // milliseconds before each time we try. After that it is lost

export const mails = () => !!key('RESEND_API_KEY');

/** An address as somebody types it, or null: one alone, in small letters. */
export const address = (text: string) => ((s) => (s.length <= 254 && /^[\w.!#$%&'*+/=?^`{|}~-]{1,64}@[a-z\d-]{1,63}(\.[a-z\d-]{1,63})+$/.test(s) ? s : null))(text.trim().toLowerCase());

export type Letter = { subject: string; text: string; html: string };
export const para = (text: string, more = '') => `<p style="margin:0 0 16px;font-size:16px;line-height:1.5;${more}">${text}</p>`;
export const button = (to: string, text: string) => `<table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin:0 0 20px"><tr><td style="background:#1b1a17"><a href="${to}" style="display:inline-block;padding:14px 22px;color:#f2b008;font-size:17px;font-weight:800;text-decoration:none">${text}</a></td></tr></table>`;
export const FAINT = 'color:#5d594e;font-size:14px';
/** Our paper. Tables, and every look on the thing itself: Outlook knows nothing else. No pictures, which many do not show, and nothing that tells us whether it was read. head: what stands on the yellow. */
export const sheet = (head: string, body: string) => `<!doctype html><html lang="el"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="color-scheme" content="light"><title>${NAME}</title></head>
<body style="margin:0;padding:0;background:#e9e4d6">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#e9e4d6"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:480px;background:#fffdf4;color:#1b1a17;font-family:'Avenir Next','Helvetica Neue',Arial,sans-serif;text-align:left">
<tr><td style="padding:14px 24px;background:#1b1a17;color:#f2b008;font-size:22px;font-weight:900">ΤΑΡΙΦΑΣ</td></tr>
<tr><td style="padding:22px 24px;background:#f2b008">${head}</td></tr>
<tr><td style="padding:22px 24px 8px">${body}</td></tr>
</table></td></tr></table></body></html>`;

/** Hands a letter to Resend, again and again if it has to be. name: its own, the same every time, letter by letter: by it Resend sees that it has it already, if only its answer got lost. Nothing that goes wrong here is anybody else's trouble. */
export async function carry(to: string, name: string, what: Letter, waits = AGAIN): Promise<'sent' | 'failed'> {
  let wrong = '';
  const ask = { method: 'POST', headers: { authorization: `Bearer ${key('RESEND_API_KEY')}`, 'content-type': 'application/json', 'idempotency-key': name }, body: JSON.stringify({ from: `${NAME} <${FROM}>`, to, ...what }) };
  for (const wait of waits) {
    if (wait) await new Promise((ok) => setTimeout(ok, wait).unref());
    const r = await fetch('https://api.resend.com/emails', { ...ask, signal: AbortSignal.timeout(10_000) }).catch((e: unknown) => why(e));
    if (typeof r !== 'string' && r.ok) return 'sent';
    const said = typeof r === 'string' ? null : await r.json().catch(() => null);
    wrong = typeof r === 'string' ? r : `Resend ${r.status} ${said?.name || ''}: ${String(said?.message || '').slice(0, 200)}`;
    // it was busy, or is still at it. Everything else stays wrong however often we ask, also when the letters of the day are used up
    if (typeof r !== 'string' && r.status < 500 && !/^(rate_limit_exceeded|concurrent_idempotent_requests)$/.test(said?.name)) break;
  }
  mute(wrong);
  return 'failed';
}
/** What went wrong may have the address in it. */
export const mute = (wrong: string) => console.warn('[mail]', wrong.replace(/\S+@\S+/g, '…'));
