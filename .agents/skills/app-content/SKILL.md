---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

Explainer „Silben und Laute“ (Strang `deutsch/schreiben`, nur Deutsch). Auftrag: lernapps/apps#1480, E05 im Epic #488 (Spiegel in lernapps/app-templates, Branch konzepte/deutsch, `docs/konzepte/epic/`).

## Curriculum

Deutsch als Muttersprache, Richtstufe 5-6 der Lernlandkarte Deutsch (https://lernapps.net/apps/map/deutsch/). Titel und Texte nennen keine Klassenstufe. Rechtschreibung und Worttrennung nach dem Amtlichen Regelwerk (2024, §§ 1-12, 23-25, 84-90) und seinem Wörterverzeichnis; Fachausdrücke wie in den KMK-Bildungsstandards.

## Competencies

- Kapitel `silben-und-wortbausteine`: `silben-und-wortbausteine` – „Ich kann Wörter in Silben und Bausteine zerlegen, um sie richtig zu schreiben.“ (Seiten `boegen`, `bausteine`, `silben-und-bausteine`)
- Kapitel `trennen`: `silbentrennung` – „Ich kann Wörter am Zeilenende richtig trennen.“ (`zwischen-den-boegen`, `zusammen-bleiben`, `zusammengesetzt`)
- Kapitel `vokale`: `dehnung` – „… langem Vokal … Dehnungs-h, ie und Doppelvokal.“ (`lang-oder-kurz`, `lang-ohne-zeichen`, `h-und-doppelvokal`); `schaerfung` – „… kurzem Vokal … doppeltem Konsonanten, ck und tz.“ (`doppelt`, `ck-und-tz`)
- Kapitel `s-laute`: `s-laute` – „Ich kann entscheiden, ob ich s, ss oder ß schreibe.“ (`summt`, `ss-oder-sz`, `am-wortende`, `s-vor-konsonant`)

## Content structure

Jede Seite: Sektion `einstieg` („Probier es aus“: zuerst eine `SilbenBogen`-Aufgabe), `regel` (Text, Figur oder `SilbenBogenAnzeige`, Definitionen), `uebung` (mindestens vier Übungen aus zwei Arten, mindestens eine feste Frage). Seiten in Reihenfolge wie oben. Die letzte Seite jedes Kapitels endet mit `schreiben` (`open-task` mit Checkliste und Musterlösung), die offene Aufgabe der letzten Seite der App (`s-brief`) greift alle vier Kapitel auf. Keine recap-Seiten.

## Terminology

Silbe (Sprechsilbe), Bogen, betonte Silbe, Kern (Vokal, Umlaut, Zwielaut), offen, geschlossen, lang, kurz, Gelenk, Konsonant, Vokal, Zwielaut, Vorsilbe, Stamm, Nachsilbe, Endung, Trennstrich, Dehnungs-h, silbentrennendes h, Doppelvokal, summt, zischt. Anrede „du“, einfache Sprache.

Regeln: „offen heißt lang“ immer als „meist“; ch, sch, ng werden nie verdoppelt; la-chen, Ta-sche, Wüs-te, Mond stehen im Merkkasten, nie in Aufgaben. Sprechsilbe und Trennung sind zweierlei: das Gelenk zeigen nur die Bögen, Trennaufgaben folgen dem Regelwerk (Zu-cker, Kat-ze). Kein Ton: keine Aufgabe verlangt Hören; bei s-Lauten steht „summt“ oder „zischt“ als Zeichen an der Aufgabe.

## Exercise patterns

Alle im Modul `SilbenBogen` (Modus = Prop `modus`), Wörter aus `src/data/woerter.yaml`, Auswahl über `gruppen`, ausgedachte Wörter über `fantasie` und `fantasiearten` (`src/data/fantasie.yaml`: eine von Hand geprüfte Wortliste je Schreibung, `erfinde` in `Wortkasten.ts`; knapp jede dritte Aufgabe). `ohne` nimmt Wörter heraus, die der Seitentext schon vormacht. Wörter über 11 Buchstaben werden nie gezogen (Buchstaben am Handy sonst zu schmal).

- `silben`: Bögen setzen (Grenzen antippen).
- `bausteine`: Grenzen setzen und jede Art wählen.
- `trennen`: alle erlaubten Trennstellen; `aufgabe: zeile` = ein Trennstrich im Satz am Zeilenende, jede erlaubte Stelle gilt. Bei „alle“ gibt es die Antwort „Das Wort bleibt ganz“.
- `vokal`: betonte Silbe offen/geschlossen und Vokal lang/kurz.
- `luecke`: Buchstaben tippen; Bei echten Wörtern nennt der Hinweis nur, was man hört (Laut; bei s „summt“/„zischt“), nie die Länge und nie die Schreibung: die Länge entscheidet das Kind. Bei ausgedachten Wörtern nennt er die Länge. Merkwörter stehen vorher als Liste in der Regel. Bei `s-stamm` und `s-ende` steht die längere Form erst hinter einem Aufklappfeld.

`reason` nennt Probe oder Regel (Vorlagen in `src/data/meldungen.yaml`), nie die Lösung.

Gruppen mit eigener Aufgabe: `t-naht` (Trennung, die nur mit der Naht-Regel gelingt), `s-stamm` (ss aus dem Stamm, z. B. küsst).

## Figures

`SilbenBogenAnzeige` (Wörter als Bögen mit Bausteinen, ohne Antwort). Im Modus `vokal` ist der betonte Vokal fett und farbig hinterlegt (kein Unterstrich, der wäre das Zeichen für lang). Betonte Silbe: dicker Bogen; langer Vokal Strich darunter, kurzer Punkt; Gelenk: die Bögen überlappen. Farbe trägt nie allein eine Bedeutung. Alt-/nojs-Text nennt Silben und Zeichen.

## Sources

Amtliches Regelwerk 2024 samt Wörterverzeichnis, Kopie beim MK Niedersachsen: https://www.mk.niedersachsen.de/download/133486/Regeln_und_Woerterverzeichnis_Aktualisierte_Fassung_des_amtlichen_Regelwerks_entsprechend_den_Empfehlungen_des_Rats_fuer_deutsche_Rechtschreibung_2024.pdf (die Adresse auf rechtschreibrat.com antwortete mit 404). Lernlandkarte Deutsch. Sätze sind selbst geschrieben, keine Texte Dritter. Die Wortliste ist nur zum Teil am Wörterverzeichnis abgeglichen: 88 der rund 208 Wörter stehen dort nicht (das Verzeichnis führt vor allem schreibschwierige Wörter); diese sind ungeprüft.

## Adding a chapter or round

1. Wörter in `src/data/woerter.yaml` mit Gruppe ergänzen (Silben, betonte Silbe, Länge, Art, Bausteine, Lücke, Hinweis); jedes Wort am Wörterverzeichnis prüfen.
2. Test in `SilbenBogen.test.ts` läuft über alle Wörter.
3. Seite nach dem Muster von `src/silben-und-wortbausteine/boegen.yaml`; `examples` je Komponente mit `seed` aus `solution`/`wrong`.
4. 1 bis 3 ihrer Übungen in `selfAssessment` aufnehmen, wie Skill `lernapps-explainer-self-assessment` sagt (je Seite 2, im ganzen rund 18).
5. `npx vp check --fix`, `npx vp build`, `npx --no -- lernapps check`, Commit.

## Rules learned from mistakes

- An der Naht von Zusammensetzungen und Vorsilben wird zuerst getrennt (ver-eisen, Haus-tür); „immer nach dem ersten Konsonanten“ darf keine Aufgabe als Regel nahelegen, spätere Runden mischen Zusammensetzungen, ch, sch, ck.
- Ein einzelner Buchstabe wird nicht abgetrennt, auch wenn er eine eigene Sprechsilbe ist (A – bend).
- Die Kern-Liste nennt auch ai, äu und ie.
- Ausgedachte Wörter nie frei zusammensetzen: ein Baukasten erzeugte anstößige und wirkliche Wörter.
- Keine Antwort, die im Regeltext derselben Seite steht oder die man an den Buchstaben ablesen kann.
- Richtige Antwort nicht an immer derselben Stelle und nicht immer die längste (Test für die Lage).
- Strich (lang) und Punkt (kurz) erst zeigen, wenn die Seite sie erklärt (`laenge: true`).
