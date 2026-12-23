// Die Anzeige hat keine eigene Logik: geprüft wird, dass jede gezeigte id in der Wortliste steht.
import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import woerterText from "../data/woerter.yaml?raw";
import type { Wort } from "./Wortkasten.ts";

const woerter = parse(woerterText) as Wort[];
const seiten = import.meta.glob<string>("../*/*.yaml", { query: "?raw", import: "default", eager: true });

type Block = { component?: string; props?: { zeige?: string[] }; blocks?: Block[] };
const zeigen = (b: Block): string[] => [...(b.props?.zeige ?? []), ...(b.blocks ?? []).flatMap(zeigen)];

test("jede Anzeige zeigt Wörter der Liste", () => {
  const ids = new Set(woerter.map((w) => w.id));
  const zeigt = Object.values(seiten).flatMap((s) => zeigen(parse(s) as Block));
  expect(zeigt.length).toBeGreaterThan(0);
  for (const id of zeigt) expect(ids).toContain(id);
});
