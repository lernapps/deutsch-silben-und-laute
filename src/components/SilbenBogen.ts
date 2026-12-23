// K-17 Silbenbögen: die Logik von SilbenBogen.vue (lernapps/apps#1480). Modi: silben, bausteine, trennen, vokal,
// luecke. Geprüft wird immer die gesuchte Eigenschaft, nie nur die Gleichheit mit solution.
import {
  erfinde,
  grenzen,
  teile,
  trennstellen,
  waehle,
  zufall,
  type Bauplan,
  type Luecke,
  type Wort,
} from "./Wortkasten.ts";

export type Text = { id: string; text: string };

export interface Props {
  modus: string;
  woerter: Wort[];
  gruppen: string[];
  /** ids der Wörter, die der Text der Seite schon vormacht. */
  ohne?: string[] | undefined;
  /** Ausgedachte Wörter: die Baupläne; nur im Modus luecke. */
  fantasie?: Bauplan[] | undefined;
  fantasiearten?: string[] | undefined;
  fantasiesaetze?: string[] | undefined;
  /** trennen: "alle" Stellen oder eine am Zeilenende ("zeile"). */
  aufgabe?: string | undefined;
  rahmen?: string[] | undefined;
  texte: Text[];
}

export interface Task {
  modus: string;
  wort: string;
  silben: string[];
  betont: number;
  bausteine: { t: string; art: string }[];
  luecke?: Luecke;
  aufgabe: string;
  /** Der Satz um das Wort, {w} an seiner Stelle. */
  satz: string;
  laenge: string;
  fantasie: boolean;
}

export type Answer = number[] | string | { grenzen: number[]; arten: string[] } | { silbe: string; laenge: string };

export const ARTEN = ["vorsilbe", "stamm", "nachsilbe", "endung"];
export const ARTNAME: Record<string, string> = {
  vorsilbe: "Vorsilbe",
  stamm: "Stamm",
  nachsilbe: "Nachsilbe",
  endung: "Endung",
};

/** Die Wörter, aus denen eine Aufgabe des Modus kommt. */
export function auswahl(props: Props): Wort[] {
  return props.woerter.filter((w) => {
    if (!w.gruppen.some((g) => props.gruppen.includes(g))) return false;
    // längere Wörter hätten am Handy zu schmale Buchstaben zum Antippen
    if (w.wort.length > 11 || props.ohne?.includes(w.id)) return false;
    if (props.modus === "bausteine") return !!w.bausteine;
    if (props.modus === "vokal") return !!w.laenge && w.silben.length === 2;
    if (props.modus === "luecke") return !!w.luecken?.some((l) => props.gruppen.includes(l.gruppe));
    if (props.modus === "trennen" && props.aufgabe === "zeile") return trennstellen(w).length > 0;
    return true;
  });
}

export function generate(seed: number, props: Props): Task {
  const next = zufall(seed * 7919 + 13);
  const aufgabe = props.aufgabe ?? "alle";
  const plaene = (props.fantasie ?? []).filter((p) => (props.fantasiearten ?? []).includes(p.art));
  // ausgedachte Wörter bleiben die Ausnahme: knapp jede dritte Aufgabe
  if (props.modus === "luecke" && plaene.length && next() < 0.3) {
    const f = erfinde(waehle(plaene, next), next);
    const satz = waehle(props.fantasiesaetze ?? ["Ein Fantasietier heißt {w}."], next);
    return {
      modus: "luecke",
      wort: f.wort,
      silben: [f.wort],
      betont: 0,
      bausteine: [],
      aufgabe,
      satz,
      laenge: f.art === "ie" || f.art === "sz" ? "lang" : "kurz",
      fantasie: true,
      luecke: { gruppe: `f-${f.art}`, ...f, satz, laenge: "", art: f.art },
    };
  }
  const w = waehle(auswahl(props), next);
  const passend = (w.luecken ?? []).filter((l) => props.gruppen.includes(l.gruppe));
  const luecke = props.modus === "luecke" ? waehle(passend, next) : undefined;
  const satz = luecke?.satz ?? (aufgabe === "zeile" ? waehle(props.rahmen ?? ["{w}"], next) : "");
  return {
    modus: props.modus,
    wort: w.wort,
    silben: w.silben,
    betont: w.betont,
    bausteine: w.bausteine ?? [],
    aufgabe,
    satz,
    laenge: luecke?.laenge ?? w.laenge ?? "",
    fantasie: false,
    ...(luecke ? { luecke } : {}),
  };
}

const wortVon = (t: Task): Wort => ({ id: t.wort, wort: t.wort, silben: t.silben, betont: t.betont, gruppen: [] });
const sortiert = (a: readonly number[]) => [...a].sort((x, y) => x - y);
const gleich = (a: readonly number[], b: readonly number[]) =>
  a.length === b.length && sortiert(a).every((x, i) => x === sortiert(b)[i]);
const erlaubt = (t: Task) => trennstellen(wortVon(t));
const bauGrenzen = (t: Task) => grenzen(t.bausteine.map((b) => b.t));

/** Die betonte Silbe: offen oder geschlossen (das Gelenk schließt sie), aus der Länge des Vokals. */
export const silbenart = (t: Task) => (t.laenge === "lang" ? "offen" : "geschlossen");

const bereinigt = (s: string) => s.trim();

export function check(task: Task, answer: Answer): boolean {
  if (task.modus === "silben") return Array.isArray(answer) && gleich(answer, grenzen(task.silben));
  if (task.modus === "trennen") {
    if (!Array.isArray(answer)) return false;
    const ok = erlaubt(task);
    if (task.aufgabe === "zeile") return answer.length === 1 && ok.includes(answer[0] ?? -1);
    return gleich(answer, ok);
  }
  if (typeof answer === "string") return task.modus === "luecke" && bereinigt(answer) === task.luecke?.loesung;
  if (Array.isArray(answer)) return false;
  if (task.modus === "vokal")
    return "silbe" in answer && answer.silbe === silbenart(task) && answer.laenge === task.laenge;
  if (task.modus === "bausteine") {
    return (
      "arten" in answer &&
      gleich(answer.grenzen, bauGrenzen(task)) &&
      task.bausteine.length === answer.arten.length &&
      task.bausteine.every((b, i) => b.art === answer.arten[i])
    );
  }
  return false;
}

export function solution(task: Task): Answer {
  if (task.modus === "silben") return grenzen(task.silben);
  if (task.modus === "trennen") return task.aufgabe === "zeile" ? erlaubt(task).slice(0, 1) : erlaubt(task);
  if (task.modus === "vokal") return { silbe: silbenart(task), laenge: task.laenge };
  if (task.modus === "bausteine") return { grenzen: bauGrenzen(task), arten: task.bausteine.map((b) => b.art) };
  return task.luecke?.loesung ?? "";
}

export function wrong(task: Task): Answer {
  if (task.modus === "silben" || task.modus === "trennen") {
    // eine Stelle, an der nicht getrennt wird
    for (let i = 1; i < task.wort.length; i++) if (!grenzen(task.silben).includes(i)) return [i];
    return [];
  }
  if (task.modus === "vokal") {
    return { silbe: silbenart(task) === "offen" ? "geschlossen" : "offen", laenge: task.laenge };
  }
  if (task.modus === "bausteine") {
    return { grenzen: bauGrenzen(task), arten: task.bausteine.map((_, i) => (i ? "stamm" : "endung")) };
  }
  const l = task.luecke?.loesung ?? "";
  return l.length > 1 ? l[0]! : l + l;
}

export function meldung(texte: Text[], id: string, werte: Record<string, string> = {}): string | undefined {
  const t = texte.find((x) => x.id === id)?.text;
  return t?.replace(/\{(\w+)\}/g, (_, k: string) => werte[k] ?? `{${k}}`);
}

export function reason(task: Task, answer: Answer, props: Props, _lang?: string): string | undefined {
  const t = props.texte;
  const w = { wort: task.wort };
  const m = (id: string, mehr: Record<string, string> = {}) => meldung(t, id, { ...w, ...mehr });
  if (check(task, answer)) return undefined;
  if (task.modus === "silben" && Array.isArray(answer)) {
    const soll = grenzen(task.silben);
    const ohneKern = teile(task.wort, answer).find(
      (x) => !x.split("").some((b) => "aeiouäöü".includes(b.toLowerCase())),
    );
    if (ohneKern) return m("silben.kern", { teil: ohneKern });
    // ch, sch und ck bleiben zusammen
    if (
      answer.some(
        (g) =>
          /(c\|[hk]|s\|ch|sc\|h|ck\|)/.test(`${task.wort.slice(Math.max(0, g - 2), g)}|${task.wort.slice(g, g + 2)}`) &&
          !soll.includes(g),
      )
    )
      return m("silben.zusammen");
    if (answer.length > soll.length) return m("silben.zuviel");
    if (answer.length < soll.length) return m("silben.zuwenig");
    return m("silben.anders");
  }
  if (task.modus === "trennen" && Array.isArray(answer)) {
    const ok = erlaubt(task);
    const falsch = answer.find((g) => !ok.includes(g));
    if (falsch === undefined) return m("trennen.fehlt");
    const links = task.wort.slice(0, falsch);
    const rechts = task.wort.slice(falsch);
    if (links.length === 1 || rechts.length === 1) return m("trennen.einzel");
    // ch, sch und ck gehören zusammen
    const zerrissen =
      (links.endsWith("c") && rechts.startsWith("h")) || (links.endsWith("s") && rechts.startsWith("ch"));
    if (zerrissen) return m("trennen.zusammen");
    if (links.endsWith("ck") || (links.endsWith("c") && rechts.startsWith("k"))) return m("trennen.ck");
    return m("trennen.stelle", { links, rechts });
  }
  if (task.modus === "vokal" && typeof answer === "object" && "silbe" in answer) {
    if (answer.silbe !== silbenart(task)) return m("vokal.silbe", { silbe: task.silben[task.betont] ?? "" });
    return m("vokal.laenge");
  }
  if (task.modus === "bausteine" && typeof answer === "object" && "arten" in answer) {
    if (!gleich(answer.grenzen, bauGrenzen(task))) return m("bausteine.grenzen");
    const i = task.bausteine.findIndex((b, n) => b.art !== answer.arten[n]);
    return m("bausteine.art", { teil: task.bausteine[i]?.t ?? "" });
  }
  if (task.modus === "luecke" && typeof answer === "string") {
    if (answer.trim().toLowerCase() === task.luecke?.loesung.toLowerCase()) return m("luecke.gross");
    const gruppe = task.luecke?.gruppe ?? "";
    return m(`luecke.${gruppe}`) ?? m("luecke.anders");
  }
  return undefined;
}

export function unanswered(props: Props): string {
  return meldung(props.texte, `${props.modus}.leer`) ?? "Du hast noch nichts gewählt.";
}

const mitStrichen = (w: string, stellen: readonly number[]) => teile(w, stellen).join("-");

export function describe(task: Task, props: Props, _lang?: string): { task: string; solution: string } {
  const auftrag = meldung(props.texte, `${task.modus}.auftrag${task.aufgabe === "zeile" ? ".zeile" : ""}`) ?? "";
  const sprechen = teile(task.wort, grenzen(task.silben)).join(" – ");
  if (task.modus === "silben") return { task: `${auftrag} Wort: ${task.wort}`, solution: sprechen };
  if (task.modus === "trennen") {
    const s = erlaubt(task);
    return {
      task: `${auftrag} ${task.satz ? task.satz.replace("{w}", task.wort) : task.wort}`,
      solution: s.length ? mitStrichen(task.wort, s) : `${task.wort} bleibt ganz`,
    };
  }
  if (task.modus === "vokal") {
    return {
      task: `${auftrag} Wort: ${sprechen}`,
      solution: `${silbenart(task)} und ${task.laenge}`,
    };
  }
  if (task.modus === "bausteine") {
    return {
      task: `${auftrag} Wort: ${task.wort}`,
      solution: task.bausteine.map((b) => `${b.t} (${ARTNAME[b.art]})`).join(", "),
    };
  }
  const l = task.luecke!;
  const offen = `${l.vorne ?? ""}▯${l.hinten ?? ""}`;
  return {
    task: `${auftrag} ${task.satz.replace("{w}", offen)} Hinweis: ${l.hinweis}.`,
    solution: `${task.wort}`,
  };
}

export const about = {
  task: { de: "Das Kind zerlegt, trennt oder ergänzt ein Wort mit Silbenbögen." },
  answer: {
    de: "Es tippt Stellen im Wort an, wählt Arten oder schreibt die fehlenden Buchstaben und drückt „Prüfen“.",
  },
  correct: { de: "Richtig ist, was die Regel für dieses Wort verlangt." },
  mistakes: [{ de: "Eine Stelle oder ein Buchstabe passt nicht zur Regel." }],
};
