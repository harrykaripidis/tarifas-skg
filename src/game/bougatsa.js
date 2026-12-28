// A bougatsa in the cab: whoever stops before a shop whose sign says so (street/bougatsa.js) can have one, at any hour. The driver eats it at the wheel, piece by piece (cab/bougatsa.js), the icing sugar
// of the one with custard goes everywhere, and for a few rides passengers say something to that. All that it does to a ride is in Smell, as with the souvlaki.
import { TALK } from '#talk';
import { bought, PRICES } from './bought.js';
import { quiet, THERE } from './carols.js';
import { plain } from './out.js';
import { choose, lines, Smell } from './souvlaki.js';

export const NEAR = 25; // metres from the middle of the cab to the door of the shop, as in souvlaki.js: whoever stops for one stops where there is room
const AGAIN = 3 * 60; // seconds that whoever has just refused one is left alone, by all of them

/** What the one from the shop says. again: to a driver who has had one before, though it was somewhere else. taste, salty: what he asks whoever wants one. cream, cheese, mince: when it is sold. */
export const SAY = {
  bougatsa: ['Μπουγάτσα; Τρία ευρώ, κομμένη.'],
  again: ['Πάλι πεινάτε; Τρία ευρώ, κομμένη.'],
  taste: ['Γλυκιά ή αλμυρή;'],
  salty: ['Τυρί ή κιμά;'],
  cream: ['Μη φυσήξετε. Η άχνη πάει παντού.'],
  cheese: ['Με τυρί. Αν σας πουν ότι είναι τυρόπιτα, μη μιλήσετε.'],
  mince: ['Με κιμά. Για το γλυκό, ξαναπερνάτε.'],
  no: ['Καλά. Το βράδυ θα τη σκέφτεστε.'],
  late: ['Σκεφτείτε το. Εδώ δεν βιαζόμαστε.'],
  left: ['Πού πάτε; Είναι ζεστή.'],
};
export const TAKE = 'Μία', REFUSE = 'Έχω φάει'; // on the buttons
/** And on those after them, with what each of the two means: first sweet or not, and to whoever says not, which. One question with four buttons would put the no on another key than everywhere else. */
export const THEN = { taste: [['Με κρέμα', 'Αλμυρή'], ['cream', 'salty']], salty: [['Τυρί', 'Κιμά'], ['cheese', 'mince']] };
export const YES = /(^| )(παιρνω|παρω|βαλ\S*|δωσ\S*|φερ\S*|κοψ\S*|πεινα\S*|μια|κρεμα\S*|γλυκ\S*|αλμυρ\S*|τυρι\S*|κιμα\S*)( |$)/; // said to him that is a yes
const FED = /(^| )(φαει|εφαγα|χορτασ\S*)( |$)/, WORDS = [[/(^| )τυρι/, 'cheese'], [/(^| )κιμα/, 'mince'], [/(^| )(κρεμα|γλυκ)/, 'cream'], [/(^| )αλμυρ/, 'salty']];
/** Whether these words say that the driver has eaten, and what they say about what is to be in it. */
export const fed = (text) => FED.test(plain(text));
export const wants = (text) => WORDS.find(([is]) => is.test(plain(text)))?.[1];

/** What there is on the dashboard, for the passenger who talks (talk.js). */
export const TRACES = { cream: 'There is icing sugar on the dashboard, from a bougatsa (custard pie) that the driver has bought.', cheese: 'There are crumbs of pastry on the dashboard, from a bougatsa with cheese that the driver has bought.', mince: 'There are crumbs of pastry on the dashboard, from a bougatsa with minced meat that the driver has bought.' };

/** What passengers say, as REMARKS in souvlaki.js. of: what is in the ones that they say it to. left: how many pieces there are. home: only where there is more than one kind of it (`snack.bougatsa` in src/cities/<id>/talk.js). */
export const REMARKS = [
  { id: 'piece', of: ['cream'], if: (is) => is.left > 1, say: ['Μπουγάτσα είναι αυτή; Να πάρω ένα κομμάτι;', 'Is that a bougatsa? May I have a piece?'], answers: [
    [['Πάρτε.', 'Go ahead.'], ['Ευχαριστώ. Πήρα το μεσαίο, με την πολλή κρέμα.', 'Thank you. I took the middle one, with the most custard.'], 1, 1],
    [['Τα έχω μετρημένα.', 'I have counted them.'], ['Το ξέρω. Τα μέτρησα κι εγώ.', 'I know. So have I.'], 0]] },
  { id: 'trousers', of: ['cream'], say: ['Έχω άχνη στο παντελόνι. Φάγατε μπουγάτσα;', 'There is icing sugar on my trousers. Did you have a bougatsa?'], answers: [
    [['Ναι, με κρέμα.', 'Yes, with custard.'], ['Καλά κάνατε. Το παντελόνι ήταν μαύρο.', 'Good for you. The trousers were black.'], 0],
    [['Χιόνι είναι.', "It's snow."], ['Χιόνι με κανέλα. Πρώτη φορά.', 'Snow with cinnamon. That is new.'], 0]] },
  { id: 'cinnamon', of: ['cream'], say: ['Μυρίζει μπουγάτσα. Κανέλα βάλατε;', 'It smells of bougatsa. Did you put cinnamon on it?'], answers: [
    [['Έβαλα.', 'I did.'], ['Ωραία. Σας εμπιστεύομαι.', 'Good. I trust you.'], 1],
    [['Όχι.', 'No.'], ['Κρίμα. Κι οδηγούσατε ωραία.', 'A pity. And you were driving so well.'], 0]] },
  { id: 'cheese', of: ['cream', 'mince'], if: (is) => is.home, away: true, say: ['Στην Αθήνα η μπουγάτσα έχει μόνο κρέμα.', 'In Athens a bougatsa has custard in it, and nothing else.'], answers: [
    [['Εδώ έχει και τυρί.', 'Here there is one with cheese.'], ['Αυτό είναι τυρόπιτα.', 'That is a cheese pie.'], 0],
    [['Το ξέρω. Λυπάμαι.', 'I know. I am sorry.'], ['Ευχαριστώ. Συνηθίζεται.', 'Thank you. One gets used to it.'], 1]] },
  { id: 'dessert', of: ['cream'], tourist: true, say: ['Αυτό είναι πρωινό ή επιδόρπιο;', 'Is that breakfast or dessert?'], answers: [
    [['Πρωινό.', 'Breakfast.'], ['Κρέμα για πρωινό. Μετακομίζω εδώ.', "Custard for breakfast. I'm moving here."], 1],
    [['Επιδόρπιο.', 'Dessert.'], ["Στο ξενοδοχείο το είχαν για πρωινό. Έφαγα δύο φορές.", 'At the hotel it was breakfast. So I had it twice.'], 0]] },
  { id: 'taste', of: ['cheese'], if: (is) => is.left > 1, say: ['Με τυρί είναι; Να δοκιμάσω, να σας πω αν είναι καλή.', 'With cheese? Let me try it, and I will tell you if it is good.'], answers: [
    [['Πάρτε.', 'Go ahead.'], ['Δεν κατάλαβα. Θα χρειαστώ και δεύτερο.', 'I could not tell. I will need another.'], 1, 1],
    [['Τη δοκίμασα εγώ.', 'I have tried it.'], ['Εσείς την πληρώσατε. Δεν μετράει.', 'You paid for it. That does not count.'], 0]] },
  { id: 'pie', of: ['cheese'], if: (is) => is.home && is.left, away: true, say: ['Τυρόπιτα τρώτε;', 'Is that a cheese pie?'], answers: [
    [['Μπουγάτσα με τυρί.', 'A bougatsa with cheese.'], ['Δηλαδή τυρόπιτα.', 'A cheese pie, then.'], 0],
    [['Ναι, τυρόπιτα.', 'Yes, a cheese pie.'], ['Ευχαριστώ. Μη σας ακούσει κανείς.', 'Thank you. Do not let anybody hear you.'], 1]] },
  { id: 'mince', of: ['mince'], if: (is) => is.left, say: ['Με κιμά είναι; Κρίμα. Εγώ τρώω μόνο με κρέμα.', 'Is it the one with mince? A pity. I only eat the one with custard.'], answers: [
    [['Δεν σας κέρασα.', 'I did not offer you any.'], ['Το ξέρω. Σας το λέω για την άλλη φορά.', 'I know. I am telling you for next time.'], 0],
    [['Την άλλη φορά κρέμα.', 'Custard next time.'], ['Ωραία. Θα σας ψάξω.', 'Good. I will look for you.'], 1]] },
];
/** A passenger who sees such a shop ahead, to a driver who has never had to do with one. */
export const TIPS = [["Εδώ έχει καλή μπουγάτσα. Σταματάτε απ' έξω και σας τη φέρνουν.", 'They have good bougatsa here. Stop outside and they bring it to you.']];
export const LINES = lines([...REMARKS, ...TIPS.map((say) => ({ say }))]);

/** Whether he comes out to a cab that has stopped there, or why not. As in souvlaki.js. */
export function may({ money, since, ...now }, has = bought) {
  if (has.slices) return 'has one';
  if (money < PRICES.bougatsa) return 'no money';
  if (since < AGAIN) return 'too soon';
  return quiet({ ...now, alone: Infinity }, THERE);
}
/** What this passenger would say to it, or undefined. */
export const remark = (is, said) => choose(REMARKS.filter((r) => r.of.includes(is.inside)), { ...is, home: !!TALK.snack.bougatsa }, said);

/** Part of Fares, beside the one for the souvlaki, and only one of them speaks in a ride. R.sugar: for how many rides it still lay about when they got in. */
export class Sugar extends Smell {
  what = 'bougatsa';
  trace = 'sugar';
  tips = TIPS;
  shops = ['bougatsa', 'pie']; // the last yes there, and the last no
  get rides() { return bought.sugary; }
  get left() { return bought.slices; }
  get ahead() { return this.f.g.street?.bougatsa?.ahead; }
  air() { bought.sweep(); }
  take(n) { bought.slice(n); }
  pick(is) { return remark({ ...is, inside: bought.inside }, bought.said); }
}
