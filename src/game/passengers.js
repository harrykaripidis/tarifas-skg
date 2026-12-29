// Who rides in the cab: ordinary Greek passenger names, one rare passenger worth waiting for, and the book of rides kept in the browser.
// All names are modern Greek in monotonic spelling. The rare passenger's name is kept out of the ordinary pools so that meeting him means something.

export const SPECIAL_NAME = 'Χάρης Καρυπίδης';
// line: the remark id (remarks.js); bye: what he says as he gets out. He always pays ten euros over the fare and gives five stars.
export const SPECIAL = Object.freeze({ name: SPECIAL_NAME, chance: 1 / 100, tip: 10, stars: 5, line: 'haris0', bye: 'Ευχαριστώ πολύ! Κρατήστε και δέκα ευρώ παραπάνω.' });

// First names, ordinary and common. «Χάρης» is left out on purpose.
export const MALE_FIRST = Object.freeze(`
Γιώργος Γιάννης Κώστας Δημήτρης Νίκος Παναγιώτης Βασίλης Χρήστος Αντώνης Μιχάλης
Θανάσης Σπύρος Αλέξανδρος Ανδρέας Στέλιος Πέτρος Μάνος Τάσος Λευτέρης Ηλίας
Στέφανος Θεόδωρος Σταύρος Άγγελος Σωτήρης Αποστόλης Βαγγέλης Λάζαρος Σάκης Μάρκος
Φώτης Κυριάκος Αριστείδης Αχιλλέας Ορέστης Ιάσονας Φίλιππος Αδαμάντιος Αιμίλιος Αλέξης
Αλκιβιάδης Αναστάσιος Αργύρης Αρίστος Αρτέμης Βασίλειος Βλάσης Γαβριήλ Γεράσιμος Γρηγόρης
Δαμιανός Διονύσης Ελευθέριος Επαμεινώνδας Ευάγγελος Ευγένιος Ευθύμης Ευστάθιος Ζήσης Ζαχαρίας
Ηρακλής Θεοφάνης Θεοχάρης Θοδωρής Θωμάς Ισίδωρος Ιορδάνης Κίμωνας Κλεάνθης Κλήμης
Κοσμάς Κωνσταντίνος Λάμπρος Λεωνίδας Λουκάς Μάξιμος Ματθαίος Μενέλαος Μιλτιάδης Μπάμπης
Μύρων Νεκτάριος Νεόφυτος Νικήτας Νικόλαος Ξενοφών Οδυσσέας Όμηρος Παύλος Περικλής
Πλάτων Πολύκαρπος Πρόδρομος Ραφαήλ Ρήγας Σάββας Σεβαστός Σίμος Σοφοκλής Σωκράτης
Στέργιος Ταξιάρχης Τιμολέων Τρύφωνας Φαίδων Φώτιος Χαράλαμπος Χριστόφορος Άρης Απόλλωνας
Αρσένιος Ειρηναίος Ερωτόκριτος Αβραάμ Αναστάσης Ανδρόνικος Βαλάντης Μανώλης Εμμανουήλ Μαρίνος
Πάνος Τάκης Δήμος Προκόπης Ρωμανός Σεραφείμ Τηλέμαχος Χρύσανθος Φάνης Αντώνιος
Γεώργιος Δημήτριος Ιωάννης Νώντας Δανιήλ Δαυίδ Ιωνάς Σαράντης Σπυρίδων Άλκης
Ερμής Ζήνωνας Ιπποκράτης Λέανδρος Λύσανδρος Νικόδημος Χρυσόστομος Αλέκος Τέλης Σωτήριος
`.trim().split(/\s+/));

export const FEMALE_FIRST = Object.freeze(`
Μαρία Ελένη Κατερίνα Γεωργία Βασιλική Δήμητρα Ιωάννα Σοφία Αναστασία Χριστίνα
Ευαγγελία Παναγιώτα Κωνσταντίνα Αικατερίνη Νίκη Άννα Αγγελική Δέσποινα Θεοδώρα Σταυρούλα
Ολυμπία Χρυσούλα Ειρήνη Παρασκευή Αθηνά Άρτεμις Αφροδίτη Βαρβάρα Βασιλεία Βίκυ
Γαλήνη Γιούλη Δανάη Δάφνη Δόμνα Εβελίνα Ελευθερία Ελισάβετ Ελπίδα Ευδοκία
Ευθυμία Ευτυχία Ζαχαρούλα Ζέτα Ζηνοβία Ηλιάνα Θάλεια Θεοδοσία Θεοφανία Ισμήνη
Καλλιόπη Καλυψώ Κασσιανή Κατίνα Κέλλυ Κλεοπάτρα Κορίνα Κυριακή Κυβέλη Λαμπρινή
Λένα Λεμονιά Λευκοθέα Λίνα Λουκία Λυδία Μάγδα Μαγδαληνή Μαίρη Μαλαματή
Μαργαρίτα Μαριάννα Μαρίνα Μαριλένα Μάρθα Μαρτίνα Ματίνα Μελίνα Μερόπη Μυρτώ
Ναταλία Ναυσικά Νεφέλη Νικολέτα Ξανθή Ξένια Όλγα Ουρανία Παυλίνα Πέγκυ
Πηνελόπη Πολυξένη Ραφαέλα Ρέα Ρένα Ροδάνθη Ρόζα Ρούλα Σάσα Σεβαστή
Σμαράγδα Σπυριδούλα Στέλλα Στυλιανή Σωτηρία Τασία Τατιάνα Τζένη Τριανταφυλλιά Υπατία
Φανή Φαίδρα Φιλιώ Φλώρα Φωτεινή Χαρά Χαρίκλεια Χρυσάνθη Χρυσή Αγάπη
Αγνή Αδαμαντία Αθανασία Αιμιλία Αλεξάνδρα Αλίκη Αμαλία Ανδρομάχη Ανθή Αντιγόνη
Αργυρώ Αριάδνη Αρτεμισία Ασπασία Αυγή Βαγγελιώ Βενετία Βέρα Βούλα Γιαννούλα
Γιώτα Διαμάντω Δωροθέα Ευανθία Ευγενία Ζωή Ηρώ Θεανώ Θέκλα Ιφιγένεια
Καίτη Καλλιρρόη Καλομοίρα Κανέλλα Κική Κλεονίκη Κρυσταλλία Κυριακούλα Μαντώ Μαρκέλλα
Μελπομένη Μυρσίνη Νικολίνα Ξανθίππη Ολυμπιάδα Παναγιούλα Πανδώρα Παρθένα Πασχαλιά Πελαγία
Πέρσα Πολυτίμη Ραλλού Ρεβέκκα Ρόη Σαββούλα Σιμέλα Σουλτάνα Τερψιχόρη Τιτίκα
Φεβρωνία Φιλία Φρειδερίκη Φωτούλα Χαρούλα Χλόη Ασημίνα Καρυοφυλλιά Λασκαρίνα Ευπραξία
Δώρα Μάρω Μπέτυ Ντίνα Πόπη Ρίτα Σούλα Τούλα Φρόσω Βιβή
Γωγώ Εύα Ήβη Κωνσταντία Λία Λιλή Νατάσα Ρωξάνη Σόνια Τόνια
Φαίη Χρυσοπηγή
`.trim().split(/\s+/));

// Surnames come in pairs, man's form then woman's form, as Greek surnames change with gender.
// «Καρυπίδης» is left out on purpose. Genitive forms in -ου stay the same for both.
const SURNAME_PAIRS = `
Παπαδόπουλος Παπαδοπούλου
Γεωργόπουλος Γεωργοπούλου
Νικολόπουλος Νικολοπούλου
Δημόπουλος Δημοπούλου
Χριστόπουλος Χριστοπούλου
Ανδρεόπουλος Ανδρεοπούλου
Αλεξόπουλος Αλεξοπούλου
Θεοδωρόπουλος Θεοδωροπούλου
Κωνσταντινόπουλος Κωνσταντινοπούλου
Βασιλόπουλος Βασιλοπούλου
Ιωαννόπουλος Ιωανοπούλου
Σταυρόπουλος Σταυροπούλου
Παναγιωτόπουλος Παναγιωτοπούλου
Μαυρόπουλος Μαυροπούλου
Ζαχαρόπουλος Ζαχαροπούλου
Μιχαλόπουλος Μιχαλοπούλου
Πετρόπουλος Πετροπούλου
Μανωλόπουλος Μανωλοπούλου
Σπυρόπουλος Σπυροπούλου
Αντωνόπουλος Αντωνοπούλου
Γιαννόπουλος Γιαννοπούλου
Καλογερόπουλος Καλογεροπούλου
Χατζόπουλος Χατζοπούλου
Φωτόπουλος Φωτοπούλου
Σταθόπουλος Σταθοπούλου
Λαμπρόπουλος Λαμπροπούλου
Σιδηρόπουλος Σιδηροπούλου
Σταματόπουλος Σταματοπούλου
Ραπτόπουλος Ραπτοπούλου
Χρυσανθόπουλος Χρυσανθοπούλου
Πολυχρονόπουλος Πολυχρονοπούλου
Γεωργακόπουλος Γεωργακοπούλου
Διαμαντόπουλος Διαμαντοπούλου
Σαββόπουλος Σαββοπούλου
Ανδρικόπουλος Ανδρικοπούλου
Μιχαηλίδης Μιχαηλίδου
Αντωνιάδης Αντωνιάδου
Βασιλειάδης Βασιλειάδου
Θεοδωρίδης Θεοδωρίδου
Ιωαννίδης Ιωαννίδου
Κωνσταντινίδης Κωνσταντινίδου
Νικολαΐδης Νικολαΐδου
Σαββίδης Σαββίδου
Δημητριάδης Δημητριάδου
Γεωργιάδης Γεωργιάδου
Παπαϊωαννίδης Παπαϊωαννίδου
Χριστοφορίδης Χριστοφορίδου
Στεφανίδης Στεφανίδου
Παυλίδης Παυλίδου
Ελευθεριάδης Ελευθεριάδου
Αλεξιάδης Αλεξιάδου
Σταυρίδης Σταυρίδου
Ασλανίδης Ασλανίδου
Κυριακίδης Κυριακίδου
Μουρατίδης Μουρατίδου
Χαραλαμπίδης Χαραλαμπίδου
Οικονομίδης Οικονομίδου
Παναγιωτίδης Παναγιωτίδου
Πετρίδης Πετρίδου
Ηλιάδης Ηλιάδου
Πασχαλίδης Πασχαλίδου
Παπαδάκης Παπαδάκη
Γιαννάκης Γιαννάκη
Δημητράκης Δημητράκη
Νικολάκης Νικολάκη
Μανωλάκης Μανωλάκη
Σταυράκης Σταυράκη
Αντωνάκης Αντωνάκη
Γεωργάκης Γεωργάκη
Θεοδωράκης Θεοδωράκη
Κωνσταντάκης Κωνσταντάκη
Βασιλάκης Βασιλάκη
Χατζάκης Χατζάκη
Καλογεράκης Καλογεράκη
Μαυράκης Μαυράκη
Πετράκης Πετράκη
Σπυράκης Σπυράκη
Μιχαλάκης Μιχαλάκη
Παναγιωτάκης Παναγιωτάκη
Ιωαννάκης Ιωαννάκη
Χριστάκης Χριστάκη
Ζαχαράκης Ζαχαράκη
Δουράκης Δουράκη
Φραγκάκης Φραγκάκη
Σηφάκης Σηφάκη
Μαρκάκης Μαρκάκη
Τζανάκης Τζανάκη
Σαριδάκης Σαριδάκη
Χατζηδάκης Χατζηδάκη
Μαρινάκης Μαρινάκη
Μαστοράκης Μαστοράκη
Ξυδάκης Ξυδάκη
Πατεράκης Πατεράκη
Πετρουλάκης Πετρουλάκη
Τζανετάκης Τζανετάκη
Χαραλαμπάκης Χαραλαμπάκη
Παυλάκης Παυλάκη
Στεφανάκης Στεφανάκη
Καραγιάννης Καραγιάννη
Παπαγιάννης Παπαγιάννη
Καραγκούνης Καραγκούνη
Μπακογιάννης Μπακογιάννη
Σαμαράς Σαμαρά
Παπαδήμας Παπαδήμα
Καψάλης Καψάλη
Στεφανής Στεφανή
Χατζής Χατζή
Καραλής Καραλή
Σταμούλης Σταμούλη
Παπακώστας Παπακώστα
Μακρής Μακρή
Μανωλάς Μανωλά
Μαργαρίτης Μαργαρίτη
Πολίτης Πολίτη
Σκουλάς Σκουλά
Τζαβάρας Τζαβάρα
Τσιάρας Τσιάρα
Ψαρράς Ψαρρά
Δούκας Δούκα
Καραβίας Καραβία
Κεφαλάς Κεφαλά
Κοντός Κοντού
Κουρής Κουρή
Λέκκας Λέκκα
Λιάπης Λιάπη
Μακρυγιάννης Μακρυγιάννη
Μουστάκας Μουστάκα
Μπαλτάς Μπαλτά
Παππάς Παππά
Σπαθής Σπαθή
Στρατής Στρατή
Τερζής Τερζή
Τζίμας Τζίμα
Τσακίρης Τσακίρη
Τσουκαλάς Τσουκαλά
Φραντζής Φραντζή
Χατζηγιάννης Χατζηγιάννη
Καλογιάννης Καλογιάννη
Κοντογιάννης Κοντογιάννη
Κουτσογιάννης Κουτσογιάννη
Δεληγιάννης Δεληγιάννη
Σκλάβος Σκλάβου
Σουλιώτης Σουλιώτη
Ζέρβας Ζέρβα
Βλάχος Βλάχου
Σπανός Σπανού
Κατσαρός Κατσαρού
Στασινός Στασινού
Ρούσσος Ρούσσου
Ψυχογιός Ψυχογιού
Γιάνναρης Γιάνναρη
Πελεκάνης Πελεκάνη
Κολοβός Κολοβού
Παπαγεωργίου Παπαγεωργίου
Παπαϊωάννου Παπαϊωάννου
Νικολάου Νικολάου
Βασιλείου Βασιλείου
Γεωργίου Γεωργίου
Δημητρίου Δημητρίου
Ιωάννου Ιωάννου
Αθανασίου Αθανασίου
Οικονόμου Οικονόμου
Θεοδώρου Θεοδώρου
Σταύρου Σταύρου
Παύλου Παύλου
Πέτρου Πέτρου
Χατζηιωάννου Χατζηιωάννου
Καραγεωργίου Καραγεωργίου
Παπαθανασίου Παπαθανασίου
Αναγνώστου Αναγνώστου
Ανδρέου Ανδρέου
Αντωνίου Αντωνίου
Αποστόλου Αποστόλου
Ευαγγέλου Ευαγγέλου
Ζαφειρίου Ζαφειρίου
Θεοδοσίου Θεοδοσίου
Καλογήρου Καλογήρου
Κυριακού Κυριακού
Παπασωτηρίου Παπασωτηρίου
Σακελλαρίου Σακελλαρίου
Σταματίου Σταματίου
Φωτίου Φωτίου
Σωτηρίου Σωτηρίου
Τριανταφύλλου Τριανταφύλλου
Φιλίππου Φιλίππου
Παπαχρήστου Παπαχρήστου
Παπακωνσταντίνου Παπακωνσταντίνου
Παπανικολάου Παπανικολάου
Κωνσταντίνου Κωνσταντίνου
Χριστοδούλου Χριστοδούλου
Αλεξάνδρου Αλεξάνδρου
`.trim().split('\n').map((line) => line.trim().split(/\s+/));

export const MALE_SURNAMES = Object.freeze(SURNAME_PAIRS.map(([man]) => man));
export const FEMALE_SURNAMES = Object.freeze(SURNAME_PAIRS.map(([, woman]) => woman));

// English-speaking visitors: first names by gender, surnames the same for everybody.
export const FOREIGN_MALE_FIRST = Object.freeze(`
James Oliver Harry Jack George Noah Leo Oscar Charlie Jacob Thomas Ethan Lucas Mason
Logan Liam Benjamin Samuel Alexander Daniel Matthew Joseph Michael David Robert William
Richard Charles Christopher Andrew Edward Henry Martin Peter Paul Simon Stephen Anthony
Mark Steven Kenneth Brian Kevin Jason Ryan Adam Nathan Jonathan Patrick Sean
`.trim().split(/\s+/));

export const FOREIGN_FEMALE_FIRST = Object.freeze(`
Emma Olivia Sophia Charlotte Amelia Mia Ava Grace Chloe Lily Zoe Sophie Ella Emily Jessica
Lucy Hannah Isabella Evelyn Abigail Scarlett Victoria Madison Eleanor Alice Anna Clara Daisy
Eva Florence Freya Harriet Imogen Jasmine Katie Laura Molly Phoebe Rachel Rose Ruby Sarah
Tessa Violet Wendy Holly Julia Bethany
`.trim().split(/\s+/));

export const FOREIGN_SURNAMES = Object.freeze(`
Smith Johnson Williams Brown Jones Garcia Miller Davis Rodriguez Martinez Hernandez Lopez
Gonzalez Wilson Anderson Thomas Taylor Moore Jackson Martin Lee Perez Thompson White Harris
Sanchez Clark Ramirez Lewis Robinson Walker Young Allen King Wright Scott Torres Nguyen Hill
Flores Green Adams Nelson Baker Hall Rivera Campbell Mitchell Carter Roberts Phillips Evans
Turner Parker Collins Edwards Stewart Morris Murphy Cook
`.trim().split(/\s+/));

/** Picks one item from a list with r(); r() is expected in [0, 1), and anything outside is clamped. */
const pick = (list, r) => {
  const n = Math.floor(r() * list.length);
  return list[n < 0 ? 0 : n >= list.length ? list.length - 1 : n];
};

/** A full name: first name and surname of the same gender.
 *  woman: true for a woman's name; by default chance decides. r: random source, called twice, for first name and surname.
 *  foreign: an English-speaking visitor's Latin name instead of a Greek one. */
export function randomName(woman = Math.random() < 0.5, r = Math.random, foreign = false) {
  if (foreign) return woman ? `${pick(FOREIGN_FEMALE_FIRST, r)} ${pick(FOREIGN_SURNAMES, r)}` : `${pick(FOREIGN_MALE_FIRST, r)} ${pick(FOREIGN_SURNAMES, r)}`;
  return woman ? `${pick(FEMALE_FIRST, r)} ${pick(FEMALE_SURNAMES, r)}` : `${pick(MALE_FIRST, r)} ${pick(MALE_SURNAMES, r)}`;
}

/** Whether a ride belongs to the rare passenger. A fresh luck roll in [0, 1), as Math.random() gives. */
export function isSpecial(luck = Math.random()) {
  return luck < SPECIAL.chance;
}

export const STORE = 'tarifas-passengers'; // the localStorage key for the ride history
export const KEEP = 120; // the most rides kept, newest first
const UNKNOWN = 'Επιβάτης';
const FIELDS = ['name', 'stars', 'from', 'to', 'review', 'fare', 'tip', 'at', 'special', 'guest', 'city'];

/** The browser's storage, or null if it is missing or forbidden. Never throws. */
const storage = () => {
  try {
    return globalThis.localStorage ?? null;
  } catch {
    return null;
  }
};

/** A finite number from a number or a numeric string, else null. */
const numeric = (v) => {
  if (typeof v === 'number') return Number.isFinite(v) ? v : null;
  if (typeof v === 'string' && v.trim() !== '') {
    const n = Number(v);
    return Number.isFinite(n) ? n : null;
  }
  return null;
};

/** Safe text: strings are trimmed, simple primitives become strings, everything else is ''. */
const text = (v) => {
  if (typeof v === 'string') return v.trim();
  if (typeof v === 'number' || typeof v === 'boolean' || typeof v === 'bigint') return String(v);
  return '';
};

/** Rounds to two decimals, avoiding binary artefacts such as 12.345 * 100 = 1234.4999999999998. */
const rounded = (n) => {
  const r = Math.round(Number((n * 100).toPrecision(12))) / 100;
  return Number.isFinite(r) ? (r === 0 ? 0 : r) : n;
};

/** Turns any input into a clean ride entry. Missing or bad fields get safe defaults; unknown fields are dropped. */
const normalize = (entry, now) => {
  const e = entry && typeof entry === 'object' && !Array.isArray(entry) ? entry : {};
  const stars = Math.min(5, Math.max(0, numeric(e.stars) ?? 0));
  const fare = Math.max(0, numeric(e.fare) ?? 0);
  const tip = Math.max(0, numeric(e.tip) ?? 0);
  const at = numeric(e.at);
  const row = {
    name: text(e.name) || UNKNOWN,
    stars: rounded(stars),
    from: text(e.from),
    to: text(e.to),
    review: text(e.review),
    fare: rounded(fare),
    tip: rounded(tip),
    at: at === null ? now : at,
    special: !!e.special,
  };
  // guest and city are optional ids/labels: keep them only when given as non-empty strings.
  const guest = typeof e.guest === 'string' ? e.guest.trim() : '';
  const city = typeof e.city === 'string' ? e.city.trim() : '';
  if (guest) row.guest = guest;
  if (city) row.city = city;
  return row;
};

/** A stored entry must be a plain object with at least one known field. */
const isEntry = (v) => !!v && typeof v === 'object' && !Array.isArray(v) && FIELDS.some((key) => Object.hasOwn(v, key));

/** Reads and cleans the stored history. Anything unreadable simply means no history. */
const load = () => {
  try {
    const raw = storage()?.getItem(STORE);
    if (!raw) return [];
    const data = JSON.parse(raw);
    if (!Array.isArray(data)) return [];
    const rows = [];
    for (const item of data) {
      if (!isEntry(item)) continue;
      try {
        rows.push(normalize(item, 0)); // no Date.now() here: the saved history loads at import time
      } catch {}
      if (rows.length >= KEEP) break;
    }
    return rows;
  } catch {
    return [];
  }
};

/** The book of completed rides, newest first, kept in localStorage. */
export class Passengers {
  constructor() {
    this.entries = load();
  }
  /** The rides, newest first. Returns a copy so callers cannot change the book by accident. */
  get list() {
    return this.entries.slice();
  }
  /** Normalizes one completed ride, puts it first, keeps at most KEEP, saves, and returns what was stored. */
  add(entry) {
    let row;
    try {
      row = normalize(entry, Date.now());
    } catch {
      row = normalize({}, Date.now());
    }
    this.entries.unshift(row);
    if (this.entries.length > KEEP) this.entries.length = KEEP;
    this.save();
    return row;
  }
  /** Empties the book and stores an empty list. */
  clear() {
    this.entries = [];
    this.save();
  }
  /** Writes the book to localStorage. A missing, full or forbidden storage never breaks the game. */
  save() {
    try {
      storage()?.setItem(STORE, JSON.stringify(this.entries));
    } catch {}
  }
}

/** The book that the game shares. */
export const passengers = new Passengers();
