import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import meldungenText from "../data/meldungen.yaml?raw";
import woerterText from "../data/woerter.yaml?raw";
import { auswahl, check, generate, reason, solution, wrong, type Props } from "./SilbenBogen.ts";
import { boegen, erfinde, grenzen, trennstellen, zufall, type Bauplan, type Wort } from "./Wortkasten.ts";

const woerter = parse(woerterText) as Wort[];
const texte = parse(meldungenText) as Props["texte"];
const dateien = import.meta.glob<string>("../data/fantasie.yaml", { query: "?raw", import: "default", eager: true });
const fantasie = Object.values(dateien).flatMap((t) => parse(t) as Bauplan[]);
const finde = (w: string) => woerter.find((x) => x.wort === w)!;

const alle = [...new Set(woerter.flatMap((w) => [...w.gruppen, ...(w.luecken ?? []).map((l) => l.gruppe)]))];
const modi: [string, string[], string?][] = [
  ["silben", alle],
  ["bausteine", alle],
  ["trennen", alle],
  ["trennen", alle, "zeile"],
  ["vokal", ["v"]],
  ["luecke", alle.filter((g) => g.startsWith("l-") || g.startsWith("s-"))],
];

test.each(modi)(
  "Modus %s %s: Lösung besteht, falsche Antwort nicht, mit Meldung (1000 Seeds)",
  (modus, gruppen, aufgabe) => {
    const props: Props = {
      modus,
      gruppen,
      woerter,
      texte,
      fantasie,
      fantasiearten: fantasie.map((p) => p.art),
      rahmen: ["Auf dem Zettel steht das Wort {w}"],
      ...(aufgabe ? { aufgabe } : {}),
    };
    expect(auswahl(props).length).toBeGreaterThan(3);
    for (let seed = 1; seed <= 1000; seed++) {
      const task = generate(seed, props);
      expect(generate(seed, props)).toEqual(task);
      expect(check(task, solution(task))).toBe(true);
      expect(check(task, wrong(task))).toBe(false);
      const meldung = reason(task, wrong(task), props);
      expect(meldung, `${task.wort} ${modus}`).toBeTruthy();
      expect(meldung).not.toContain("{");
    }
  },
);

test("Trennung: ein einzelner Buchstabe wird nie abgetrennt, ck und ch bleiben zusammen", () => {
  expect(trennstellen(finde("Abend"))).toEqual([]);
  expect(trennstellen(finde("Hose"))).toEqual([2]);
  expect(trennstellen(finde("Zucker"))).toEqual([2]);
  expect(trennstellen(finde("Katze"))).toEqual([3]);
  expect(trennstellen(finde("vereisen"))).toEqual([3, 5]);
});

test("Gelenk: die Bögen überlappen bei nn, tz und ck, sonst nicht", () => {
  expect(boegen(finde("Tanne"))).toEqual([
    [0, 4],
    [2, 5],
  ]);
  expect(boegen(finde("Katze"))).toEqual([
    [0, 4],
    [2, 5],
  ]);
  expect(boegen(finde("Zucker"))).toEqual([
    [0, 4],
    [2, 6],
  ]);
  expect(boegen(finde("Hose"))).toEqual([
    [0, 2],
    [2, 4],
  ]);
});

test("Jedes Wort: Silben ergeben das Wort, Lücken passen, betonte Silbe gibt es", () => {
  for (const w of woerter) {
    expect(w.silben.join("")).toBe(w.wort);
    expect(w.betont).toBeLessThan(w.silben.length);
    for (const l of w.luecken ?? []) expect((l.vorne ?? "") + l.loesung + (l.hinten ?? "")).toBe(w.wort);
    if (w.bausteine) expect(w.bausteine.map((b) => b.t).join("")).toBe(w.wort);
    expect(grenzen(w.silben).length).toBe(w.silben.length - 1);
  }
});

test("Ausgedachte Wörter: jedes Wort der Liste passt zu seiner Schreibung und zum Hinweis", () => {
  expect(fantasie.length).toBeGreaterThan(0);
  for (const plan of fantasie) {
    for (const wort of plan.woerter) {
      const f = erfinde({ art: plan.art, woerter: [wort] }, zufall(1));
      expect(f.vorne + f.loesung + f.hinten).toBe(wort);
      expect(f.hinweis.replaceAll("dann ", "")).not.toContain(f.loesung);
      expect(woerter.map((w) => w.wort)).not.toContain(wort);
    }
  }
});

test("ausgedachte Wörter bleiben die Ausnahme", () => {
  const props: Props = {
    modus: "luecke",
    woerter,
    texte,
    gruppen: ["l-ck", "l-tz"],
    fantasie,
    fantasiearten: ["ck", "tz"],
  };
  const n = Array.from({ length: 1000 }, (_, i) => generate(i + 1, props)).filter((t) => t.fantasie).length;
  expect(n).toBeGreaterThan(200);
  expect(n).toBeLessThan(400);
});
