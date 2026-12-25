// Die richtige Antwort darf sich nicht an Stelle oder Länge verraten (Regeln #488, Nachtrag 5).
import { expect, test } from "vite-plus/test";
import { parse } from "yaml";

type Block = { type?: string; id?: string; blocks?: Block[]; options?: { text: string; correct: boolean }[] };
const dateien = import.meta.glob<string>("../*/*.yaml", { query: "?raw", import: "default", eager: true });
const alle = (b: Block): Block[] => [b, ...(b.blocks ?? []).flatMap(alle)];
const fragen = Object.values(dateien)
  .flatMap((t) => alle(parse(t) as Block))
  .filter((b) => b.type === "single-choice");

test("Die richtige Option wechselt die Stelle", () => {
  const stellen = [0, 0, 0, 0];
  for (const f of fragen) stellen[f.options!.findIndex((o) => o.correct)]! += 1;
  expect(Math.max(...stellen)).toBeLessThan(fragen.length / 2);
});

test("Die richtige Option ist nicht meist die längste", () => {
  const laengste = fragen.filter((f) => {
    const richtig = f.options!.find((o) => o.correct)!;
    return f.options!.every((o) => o === richtig || o.text.length < richtig.text.length);
  });
  console.log(laengste.map((f) => f.id));
  expect(laengste.length).toBeLessThan(fragen.length / 2);
});
