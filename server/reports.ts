// Who tells the others on the wireless of an alcohol check, a closed street, a jam or passengers at a taxi rank gets a star for it, and the others find it on their map. Only the first who says it, and only if it is true: of the checks that drivers told of on 26 Dec 2026 every other one was not where they said.
// So the city looks where each cab has been, and does not ask which street they named: that is what the speech recognition gets wrong. What they said comes from the moderation (lib/moderate.ts), and without that there is none of this.
// Whoever makes something up gets nothing, and nobody tells them. The page says now and then what there is to tell: src/game/nudge.js.
export type What = 'check' | 'closed' | 'jam' | 'rank';
/** Something that one can come by. x, z: where it is. until: when it is over. */
export type Thing = { id: string; what: What; x: number; z: number; until: number };
/** The same once somebody has told of it: licence is their cab, by is who that was. */
export type Told = Thing & { licence: number; by: string };
export type Mark = Pick<Told, 'id' | 'what' | 'x' | 'z' | 'licence'>;
/** A taxi rank that somebody has told of lately. For the few who are to go there also how many wait, and whose word it is. */
export type AtRank = { key: string; n?: number; licence?: number };
/** Somebody who could take a passenger. deaf: whom they do not want to hear. */
export type Empty = { id: string; x: number; z: number; deaf: Set<string> };
export type Around = {
  now(): number;
  /** The checks and the closed streets that one sees from a place. */
  there(x: number, z: number): Thing[];
  /** How many cars stand still around it. */
  standing(x: number, z: number): number;
  /** How many wait at this taxi rank and have no cab there. */
  spare(key: string): number;
  /** They stay until then. */
  hold(key: string, until: number): void;
};
/** A taxi rank as something to tell of, while somebody waits there. */
export const atRank = (key: string, x: number, z: number, until: number): Thing => ({ id: RANK + key, what: 'rank', x, z, until });

const S = 1000;
const SIGHT = 120 * S; // it can be told for so long after they were there: until the channel is free, or they have dared to
const SPEECH = 15 * S; // and they may have come to it while they spoke
const APART = 600 * S; // from one star to the next for the same driver: what they say meanwhile is on the map all the same
const LONG = 60 * S, CRAWL = 80, SLOW = 2, QUEUE = 3, MOST = 0.6; // a jam: so long within so many metres, for most of that time slower than this, in metres a second, and between so many cars that stand. A red light is half as long
const SAME = 250; // metres: the same jam
const STAYS = 240 * S; // so long a jam is on the map, if nobody says how it is now
const KEEP = 600 * S; // that somebody has told of it, after it is over
const RANK = 'rank ', RARELY = 3, COME = 2000, LAST = 60 * S; // passengers at a taxi rank: so many times APART without a star, because there are many ranks; from so many metres somebody is sent there; and so long the passengers stay for whoever was still on the way when it went off the map

/** Without accents and capitals, and with one kind of s. */
const flat = (text: string) => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/ς/g, 'σ');
/** What it sounds like when somebody tells of it. */
const WORDS: [What, RegExp][] = [
  ['check', /μπλοκ(?!αρ)|αλκοτεστ|αλκοολ|αστυνομ|μπατσ|τροχαια|ελεγχ/],
  ['closed', /πορεια|διαδηλωσ|λαικη|παζαρι|κλειστ|κλεισ/],
  ['rank', /πιατσ[^.;!]*(κοσμο|πελατ|επιβατ|ατομ|περιμεν(ει|ουν))|(κοσμο|πελατ|επιβατ|ατομ|περιμεν(ει|ουν))[^.;!]*πιατσ|(?<!\p{L})(ειχε|εχει|εχουμε|υπαρχ\p{L}*|περιμεν(ει|ουν)) ([^,.;!]* )?(κοσμοσ?|πελατ\p{L}*|επιβατ\p{L}*)(?!\p{L})|(?<!\p{L})(κοσμοσ?|πελατεσ|επιβατεσ) (στ(ο|η|ην|ουσ|ισ)|εδω)(?!\p{L})/u],
  ['jam', /κινηση|μποτιλιαρ|μπλοκαρ|φρακαρ|σημειωτ|κολλησ|κολλημ|(?<!\p{L})(ουρα|ουρεσ|χαμοσ|πανικοσ)(?!\p{L})|(δεν|δε) (προχωρ|κουνι|περν|περπατ|παει βημα|μπορ\p{L}+ να (περασ|κουνηθ))/u],
];
/** From here to the next comma it says what there is not: «δεν έχει κίνηση σήμερα», «ούτε μπλόκο ούτε τίποτα», «χωρίς πολλή κίνηση». Whoever says that where there is a jam gets no star for it. */
const NONE = /(?<!\p{L})(οχι(?! εχει)|χωρισ|ουτε|δεν? (εχει|υπαρχει|περιμενει)|κανενασ? (πελατ|επιβατ)\p{L}*)(?!\p{L})[^,.;!\n]*/gu;
/** What a line could be about. */
export const about = (text: string): What[] => WORDS.flatMap(([what, words]) => (words.test(flat(text).replace(NONE, '')) ? [what] : []));

type Been = { thing: Thing; from: number; to: number };
type Step = { at: number; x: number; z: number; held: boolean };
const far = (a: { x: number; z: number }, b: { x: number; z: number }) => Math.hypot(a.x - b.x, a.z - b.z);

export class Reports {
  private been = new Map<string, Been[]>(); // who came by what, and from when until when they were there
  private trails = new Map<string, Step[]>(); // where they were in the last minute
  private stars = new Map<string, number>(); // when they got the last one
  private told: (Told & { sent?: string[] })[] = []; // sent: who is on the way to a taxi rank because of it
  constructor(private o: Around) {}

  /** Where somebody is, once a second. v: metres a second. */
  at(id: string, x: number, z: number, v: number) {
    const now = this.o.now(), there = this.o.there(x, z), trail = this.trails.get(id) ?? [], here = { at: now, x, z, held: Math.abs(v) < SLOW && this.o.standing(x, z) >= QUEUE };
    if (trail.length && now - trail.at(-1)!.at > 5 * S) trail.length = 0; // was away
    trail.push(here);
    while (now - trail[0].at > LONG) trail.shift();
    this.trails.set(id, trail);
    const been = (this.been.get(id) ?? []).filter((b) => now - b.to < SIGHT + LONG);
    if (there.every((t) => t.what === 'rank') && now - trail[0].at > LONG - 3 * S && trail.every((p) => far(p, here) < CRAWL) && trail.filter((p) => p.held).length > trail.length * MOST) there.push(this.jam(here, been));
    for (const thing of there) {
      const b = been.find((b) => b.thing.id === thing.id);
      if (b) b.to = now;
      else been.push({ thing, from: now, to: now });
    }
    if (been.length) this.been.set(id, been);
    else this.been.delete(id);
  }
  /** The one that is known here, or a new one. */
  private jam(at: Step, been: Been[]): Thing {
    const known = [...this.told, ...been.map((b) => b.thing)].find((t) => t.what === 'jam' && t.until > at.at && far(t, at) < SAME);
    return known ?? { id: `jam ${Math.round(at.x)} ${Math.round(at.z)} ${at.at}`, what: 'jam', x: Math.round(at.x), z: Math.round(at.z), until: at.at + STAYS };
  }
  /** What somebody has said, and when they began. Null if it is not true, or nothing new. star: whether they get one. */
  heard({ id, licence, at }: { id: string; licence: number; at: number }, text: string): { what: What; star: boolean } | null {
    const now = this.o.now(), said = about(text);
    const news = (this.been.get(id) ?? []).filter(({ thing, from, to }) => said.includes(thing.what) && from <= at + SPEECH && to >= at - SIGHT && !this.told.some((t) => t.id === thing.id || (thing.what === 'jam' && t.what === 'jam' && t.until > at && far(t, thing) < SAME)));
    const last = news.sort((a, b) => b.to - a.to)[0];
    if (!last) return null;
    const { thing } = last, rank = thing.what === 'rank', star = now - (this.stars.get(id) ?? -Infinity) > APART * (rank ? RARELY : 1), until = now + STAYS;
    this.told.push({ ...thing, ...((rank || thing.what === 'jam') && { until }), licence, by: id });
    if (rank) this.o.hold(thing.id.slice(RANK.length), until + LAST);
    if (star) this.stars.set(id, now);
    return { what: thing.what, star };
  }
  /** What is on the map now, all but the taxi ranks. Without what those said whom somebody does not want to hear. */
  marks(deaf?: Set<string>): Mark[] {
    const now = this.o.now();
    return this.told.filter((t) => t.what !== 'rank' && t.until > now && !deaf?.has(t.by)).map(({ id, what, x, z, licence }) => ({ id, what, x, z, licence }));
  }
  /** The taxi ranks that somebody has told of lately: nobody gets a star for them now. */
  get ranks() {
    return this.told.filter((t) => t.what === 'rank').map((t) => t.id.slice(RANK.length));
  }
  /** Who is to find on the map that somebody waits at a taxi rank: of these the nearest, one for each passenger, so that nobody goes there for nothing. Whoever is on the way stays it. Once a second. */
  sends(empty: Empty[]): Map<string, AtRank> {
    const now = this.o.now(), out = new Map<string, AtRank>();
    for (const t of this.told) {
      if (t.what !== 'rank' || t.until <= now) continue;
      const key = t.id.slice(RANK.length), n = this.o.spare(key), sent = new Set(t.sent);
      if (!n) t.until = now; // everybody has a cab
      const go = empty.filter((c) => !out.has(c.id) && !c.deaf.has(t.by) && far(c, t) < COME).sort((a, b) => +sent.has(b.id) - +sent.has(a.id) || far(a, t) - far(b, t)).slice(0, n).filter((c) => c.id !== t.by); // who has told of it knows it, and may take one of them
      t.sent = go.map((c) => c.id);
      for (const c of go) out.set(c.id, { key, n, licence: t.licence });
    }
    return out;
  }
  /** Lets go of what is over, and of those who have left. */
  forget(here: (id: string) => boolean) {
    const now = this.o.now();
    this.told = this.told.filter((t) => now - t.until < KEEP);
    for (const [id, at] of this.stars) if (now - at > APART * RARELY) this.stars.delete(id);
    for (const all of [this.been, this.trails]) for (const id of all.keys()) if (!here(id)) all.delete(id);
  }
  save() {
    return { been: [...this.been], stars: [...this.stars], told: this.told };
  }
  /** Goes on from there. The city before may have known nothing of this. */
  load(was?: ReturnType<Reports['save']>) {
    this.been = new Map(was?.been), this.stars = new Map(was?.stars), this.told = was?.told ?? [];
  }
}
