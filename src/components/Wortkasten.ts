// K-17 Silbenbögen, Wortkasten: die Logik hinter SilbenBogen und SilbenBogenAnzeige (lernapps/apps#1480, hier zuerst
// gebaut). Kopien nennen diese Herkunft. Die Wörter stehen fertig zerlegt in src/data/woerter.yaml, die Baupläne der
// ausgedachten Wörter in src/data/fantasie.yaml. ziehe wählt aus einer Zahl (Seed) immer dasselbe Wort.

/** n: laufende Nummer (macht den Eintrag für den Build zu einem Datensatz, nicht zu einem mehrsprachigen Text). */
export type Baustein = { n?: number; t: string; art: string };

export type Luecke = {
  n?: number;
  /** Die Übungsgruppe der Lücke, zum Beispiel l-doppelt. @verbatim */
  gruppe: string;
  /** @verbatim */
  vorne?: string;
  /** Die gesuchten Buchstaben. @verbatim */
  loesung: string;
  /** @verbatim */
  hinten?: string;
  /** Laut und Länge, nie die Schreibung. */
  hinweis: string;
  /** Ein Satz mit {w} an der Stelle des Wortes. */
  satz: string;
  /** @verbatim */
  art: string;
  /** lang oder kurz. @verbatim */
  laenge: string;
  /** summt oder zischt. @verbatim */
  slaut?: string;
  /** Die verlängerte Form, | an der Lücke. @verbatim */
  verl?: string;
  verlhinweis?: string;
};

export type Wort = {
  /** @verbatim */
  id: string;
  /** @verbatim */
  wort: string;
  /** Die Silben, wie man sie am Zeilenende schreibt (Zu-cker). @verbatim */
  silben: string[];
  /** Nummer der betonten Silbe, ab 0. */
  betont: number;
  /** @verbatim */
  gruppen: string[];
  /** @verbatim */
  laenge?: string;
  /** @verbatim */
  bausteine?: Baustein[];
  luecken?: Luecke[];
};

export type Bauplan = {
  /** doppelt, ck, tz, ie, ss oder sz. @verbatim */
  art: string;
  /** @verbatim */
  anfang: string[];
  /** @verbatim */
  vokale: string[];
  /** Die Konsonanten im Gelenk. @verbatim */
  mitte: string[];
  /** @verbatim */
  ende: string[];
};

/** Ein kleiner Zufall mit Seed (mulberry32). */
export function zufall(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function waehle<T>(liste: readonly T[], next: () => number): T {
  const x = liste[Math.floor(next() * liste.length)];
  if (x === undefined) throw new Error("Die Auswahl ist leer.");
  return x;
}

const VOKALE = "aeiouäöüAEIOUÄÖÜ";
export const istVokal = (b: string): boolean => VOKALE.includes(b);

/** Die Stellen zwischen den Silben: die Zahl der Buchstaben davor. */
export function grenzen(silben: readonly string[]): number[] {
  const out: number[] = [];
  let n = 0;
  for (const s of silben.slice(0, -1)) {
    n += s.length;
    out.push(n);
  }
  return out;
}

/** Die Stellen, an denen man am Zeilenende trennen darf: nie ein einzelner Buchstabe allein (§ 85 E1). */
export function trennstellen(wort: Wort): number[] {
  return grenzen(wort.silben).filter((g) => g > 1 && wort.wort.length - g > 1);
}

/** Die Teile eines Wortes zwischen den gewählten Stellen. */
export function teile(wort: string, stellen: readonly number[]): string[] {
  const s = [...stellen].sort((a, b) => a - b).filter((g) => g > 0 && g < wort.length);
  return [0, ...s].map((von, i) => wort.slice(von, s[i] ?? wort.length));
}

/** Die Bögen als Bereiche [von, bis) der Buchstaben; im Gelenk (nn, tz, ck) überlappen zwei Bögen. */
export function boegen(wort: Wort): [number, number][] {
  const w = wort.wort;
  const g = grenzen(wort.silben);
  const bereiche: [number, number][] = [0, ...g].map((von, i) => [von, g[i] ?? w.length]);
  g.forEach((stelle, i) => {
    const links = w[stelle - 1] ?? "";
    const rechts = w[stelle] ?? "";
    const vorher = bereiche[i];
    const nachher = bereiche[i + 1];
    if (!vorher || !nachher) return;
    if (w.slice(stelle, stelle + 2) === "ck") vorher[1] = stelle + 2;
    else if (!istVokal(links) && (links === rechts || (links === "t" && rechts === "z"))) {
      vorher[1] = stelle + 1;
      nachher[0] = stelle - 1;
    }
  });
  return bereiche;
}

/** Der Kern der betonten Silbe: [von, bis) des Vokals oder Zwielauts. */
export function kern(wort: Wort): [number, number] {
  const von = wort.silben.slice(0, wort.betont).join("").length;
  const silbe = wort.silben[wort.betont] ?? wort.wort;
  let a = 0;
  while (a < silbe.length && !istVokal(silbe[a] ?? "")) a++;
  let b = a;
  while (b < silbe.length && istVokal(silbe[b] ?? "")) b++;
  return [von + a, von + b];
}

export type Fantasie = { wort: string; vorne: string; loesung: string; hinten: string; hinweis: string; art: string };

/** Die Namen, die wirkliche Wörter wären: sie werden nie gezogen. */
const WIRKLICH = new Set(
  "Mulle Wanne Kanne Pille Wille Tonne Nonne Wolle Rolle Halle Falle Kelle Delle Mappe Kappe Rippe Puppe Matte Ratte Flocke Glocke Socke Mücke Lücke Hecke Ecke Decke Macke Backe Tatze Glatze Mieze Fliege Tasse Masse Rasse Gasse Kasse Messe Nüsse Küsse Busse Nässe Maße Muße Buße Süße Soße Stoße Klöße Blöße Meiße Preise Reiße Schweiße".split(
    " ",
  ),
);

const HINWEIS: Record<string, (v: string, m: string) => string> = {
  doppelt: (v, m) => `kurzes ${v}, dann hörst du ${m}`,
  ck: (v) => `kurzes ${v}, dann hörst du k`,
  tz: (v) => `kurzes ${v}, dann hörst du z`,
  ie: () => "ein langes i",
  ss: (v) => `kurzes ${v}, das s zischt`,
  sz: (v) => `${v.length > 1 ? "Zwielaut" : "langes"} ${v}, das s zischt`,
};

const SCHREIBUNG: Record<string, (m: string) => string> = {
  doppelt: (m) => m + m,
  ck: () => "ck",
  tz: () => "tz",
  ie: () => "ie",
  ss: () => "ss",
  sz: () => "ß",
};

/** Ein ausgedachtes Wort nach einem Bauplan. Die Regel legt seine Schreibung fest. */
export function erfinde(plan: Bauplan, next: () => number): Fantasie {
  for (let versuch = 0; versuch < 50; versuch++) {
    const anfang = waehle(plan.anfang, next);
    const vokal = waehle(plan.vokale, next);
    const mitte = waehle(plan.mitte, next);
    const ende = waehle(plan.ende, next);
    const stelle = (SCHREIBUNG[plan.art] ?? SCHREIBUNG["doppelt"]!)(mitte);
    const [vorne, loesung, hinten] = plan.art === "ie" ? [anfang, "ie", mitte + ende] : [anfang + vokal, stelle, ende];
    const wort = vorne + loesung + hinten;
    if (WIRKLICH.has(wort)) continue;
    const laut = plan.art === "ie" ? mitte : mitte;
    const basis = (HINWEIS[plan.art] ?? HINWEIS["doppelt"]!)(vokal, laut);
    const hinweis = plan.art === "ie" ? `${basis}, dann hörst du ${mitte}` : basis;
    return { wort, vorne, loesung, hinten, hinweis, art: plan.art };
  }
  throw new Error(`Kein freies Wort für ${plan.art}.`);
}
