// «Κατέβα!»: how a driver tells the passenger to get out. The page knows a plain order by itself, at once. A longer sentence with such a word in it may be part of a story:
// the server asks about those (lib/talk).
// Others are kinder, «θα σας αφήσω εδώ», and «κατέβα» said softly is written down as «κατευθείαν». Then nobody is put out before the driver has said yes to the question of kick.js.

/** What passengers say who are put out far from where they wanted to go, and who are told to get out while the cab still moves. */
export const PUTOUT = [
  ['Εδώ; Στη μέση του πουθενά; Ούτε ένα ευρώ δεν παίρνετε!', "Here? In the middle of nowhere? You're not getting a single euro!"],
  ['Με κατεβάζετε; Καλά. Αλλά δεν πληρώνω τίποτα!', "You're throwing me out? Fine. But I'm not paying a thing!"],
  ['Ντροπή σας! Θα πάρω άλλο ταξί. Και λεφτά δεν έχει!', "Shame on you! I'll take another cab. And there's no money for you!"],
];
export const HALT = ['Εντάξει, σταματήστε να κατέβω.', 'All right, stop and let me out.'];

/** Words that may be such an order. */
export const MAYBE = /κατ[εέ]β|βγ[εέ][ςσιί]|βγα[ιί]ν|(^|[^α-ωά-ώ])[εέ]ξω|φ[υύ]γ[εέ]|αφ[ήη][σν](ω|ουμε)|(μέχρι|ως|έως) εδώ|(get|hop|step) (out|off)|out of my|(your|the) stop|(leave|drop|let) you/i;

/** Words as they are compared: small, without accents or signs. */
export const plain = (s) => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/ς/g, 'σ').replace(/[^\p{L}'\s]/gu, ' ').replace(/\s+/g, ' ').trim();
const ORDER = /^(κατεβα|κατεβειτε|κατεβαινε|κατεβαινετε|κατεβαινεισ|κατεβεισ|κατεβετε|κατεβεστε|κατεβαινεται|βγεσ|βγειτε|βγαινε|βγαινετε)$/;
const OUTSIDE = /^((αντε|ελα|εμπροσ|ουστ|τωρα|μπροσ) )*εξω( (τωρα|αμεσωσ|ρε|γρηγορα|παρακαλω|φιλε|κυριε|κυρια μου|απο (το|τ) (ταξι|αμαξι|αυτοκινητο)( μου)?))*$/;
const TOLD = /(^| )(μην?|δεν|οταν|αν|που|ποτε|πωσ|γιατι|πριν|αφου|μολισ)( |$)|(^| )(του|τησ|τουσ|μου|τον|την) (λεω|ειπα|ειπε|λεει|ελεγα|φωναζω|φωναξα)|(^| )(λεει|ειπε|ειπαν|λενε)( |$)/;
const ENGLISH = /^((ok|okay|now|please|hey|just|right|alright|sir|madam) )*(get|hop|step) (out|off)( |$)|^out( of my (cab|taxi|car))?$|out of my (cab|taxi|car)$|this is (your|the) stop|you can get (out|off)/;
const THEM = /\b(don't|do not|never|he|she|they|told|said)\b/;
const HERE = /^(ωραια |οκ |λοιπον |ε |να )*(φτασαμε|ηρθαμε|εδω ειμαστε)( |$)|^(ok |okay |so |well )*(we're here|we are here|here we are|we have arrived|we've arrived)( |$)/;

/** Whether this is an order to get out, and nothing else. here: the destination is close, so that «φτάσαμε» is one too. */
export function sends(text, here = false) {
  const t = plain(text), words = t.split(' ');
  if (!t) return false;
  // several sentences: one of them is the order, and none of them says that it is about somebody else
  if (words.length > 8) {
    const each = text.split(/(?<=[.!;?…])\s+/);
    return each.length > 1 && ((here && sends(each.at(-1), true)) || (!TOLD.test(t) && !THEM.test(t) && each.some((s) => plain(s).split(' ').length < 9 && sends(s))));
  }
  if (/[;?]\s*$/.test(text)) return false;
  if (here && HERE.test(t)) return true;
  if (ENGLISH.test(t)) return !THEM.test(t);
  return !TOLD.test(t) && (OUTSIDE.test(t) || words.some((w) => ORDER.test(w)));
}

const HERE_THEN = /(^| )(σ'?|σε|σασ) ?(αφη[σν]|κατεβα[σζ])(ω|ουμε) (\S+ ){0,2}ε?δω( |$)|(^| )ε?δω (\S+ ){0,2}(σ'?|σε|σασ) ?(αφη[σν]|κατεβα[σζ])(ω|ουμε)( |$)|\b(leave|drop|let) you (off |out )?(right )?here\b/;
const NO_FURTHER = /^((ε+|λοιπον|ωραια|καλα|συγγνωμη|σορρυ|ρε|φιλε) )*((μεχρι|ωσ|εωσ) εδω( (ηταν|παω|παμε|πηγαινω|φτανω|μπορω))?|δεν (παω|πηγαινω|συνεχιζω) (αλλο|παραπερα|πιο περα)|τελοσ( η)? διαδρομη?σ?|τερμα εδω)$/;
const MISHEARD = /^((ε+|αντε|ελα|λοιπον|ρε) )*κατευθεια\S*( (εδω|τωρα|κατω|μπορεισ|μπορειτε|αμεσωσ|παρακαλω|ρε|μωρε|φιλε|σου|λεω|σασ))*$/;
/** Whether this may be meant as one: worth the question, and no more than that. stands: the cab does. Who tells somebody «κατευθείαν» then hardly speaks of the road. */
export const doubts = (text, stands = false) =>
  text.split(/(?<=[.!;?…])\s+/).some((s) => {
    const t = plain(s);
    if (!t || t.split(' ').length > 10 || /(^| )δεν? (θα )?(σ'?|σε|σασ)( |$)/.test(t) || THEM.test(t)) return false;
    return NO_FURTHER.test(t) || (!TOLD.test(t) && (HERE_THEN.test(t) || (stands && !/[;?]\s*$/.test(s) && MISHEARD.test(t))));
  });
