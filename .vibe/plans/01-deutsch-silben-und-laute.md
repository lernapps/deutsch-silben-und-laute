---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: commit
prePushFailures: 1
failedChecks: { checks-pass: 4 }
---

# Plan: deutsch-silben-und-laute, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-23. Explore, Plan, Code, Commit.*

## Goal

Die Lernenden sprechen Wörter in Silbenbögen, hören auf die betonte Silbe (offen oder geschlossen, lang oder kurz) und leiten daraus Schreibung und Trennung ab; Silben und Wortbausteine, Trennung, Dehnung, Schärfung, s-Laute.

## Key decisions

- Archetyp `explainer`: Seiten erklären erst, dann wird geübt; eine Strang-App `deutsch/schreiben`.
- Keine Klassenstufe in Titeln und Texten (Nachtrag 1).
- `SilbenBogen.vue`, `SilbenBogenAnzeige.vue` und `Wortkasten.ts` sind neu (Konzept K-17 laut Orchestrator), so gebaut, dass #1481 und #1493 sie kopieren können.
- Offen = lang nur „meist“; la-chen, Ta-sche, Wüs-te, Mond stehen im Merkkasten, nicht in Aufgaben (Orchestrator).
- Silbentrennendes h (Probe: verlängern, Regel) getrennt vom Dehnungs-h vor l, m, n, r (Merkwort) (Orchestrator).
- Kein Ton. Keine Aufgabe entscheidet über Hören: der s-Laut steht als Zeichen „summt“/„zischt“ am Bogen; ein Satz für alle, die keinen Unterschied hören (Orchestrator).
- Sprechsilbe und Trennung sind zweierlei: das Gelenk zeigen nur die Bögen, Trennaufgaben folgen dem Regelwerk (Zu-cker, Kat-ze).
- `scope` in `app.yaml` und auf jeder Seite: die App hat `open-task`.

## Notes

Strang `deutsch/schreiben`. Kompetenzen nach Kapiteln:

1. `silben-und-wortbausteine` (Seiten `boegen`, `bausteine`, `silben-und-bausteine`)
2. `silbentrennung` (`zwischen-den-boegen`, `zusammen-bleiben`, `zusammengesetzt`)
3. `dehnung` und `schaerfung` (`lang-oder-kurz`, `doppelt`, `ck-und-tz`, `lang-ohne-zeichen`, `h-und-doppelvokal`)
4. `s-laute` (`summt`, `ss-oder-sz`, `am-wortende`, `s-vor-konsonant`)

Wege: Das Kind handelt am Bogen (Bögen setzen, Bausteine wählen, trennen, Länge bestimmen, Lücke füllen) und leitet die Schreibung ab. Fehlvorstellungen: Silbe = Baustein; ck wird getrennt; einzelner Vokal wird abgetrennt; nach kurzem Vokal immer doppelt (auch bei zwei Konsonanten); h immer Merkwort; nach langem Vokal „ss“; am Wortende hört man, ob s oder ß.

Umfang: nur Erbwörter; keine Fremdwörter (#1493), keine Wortfamilie/Ableitung/das-dass (#1481). Verlängern nur, wo eine Regel es braucht (h, s-Laut). Fantasiewörter nur für Doppelkonsonant, ck, tz, ie, ss/ß.

Quellen: Lernlandkarte Deutsch; Amtliches Regelwerk 2024, §§ 1-12, 23-25, 85-90 und Wörterverzeichnis, Kopie beim MK Niedersachsen (https://www.mk.niedersachsen.de/download/133486/Regeln_und_Woerterverzeichnis_Aktualisierte_Fassung_des_amtlichen_Regelwerks_entsprechend_den_Empfehlungen_des_Rats_fuer_deutsche_Rechtschreibung_2024.pdf); der Link auf rechtschreibrat.com antwortet von hier mit 404. KMK-Bildungsstandards Deutsch nur für Fachausdrücke (nicht erneut geöffnet).

### Prüfungen nach dem Bau

- Kindprüfung (Teillauf) und Fachprüfung: behoben sind anstößige und wirkliche Fantasiewörter (jetzt geprüfte Liste), h-Lücke mit zwei Buchstaben, Merkwörter ohne Angabe der Art, ck-Meldung, Antworten, die im Regeltext standen, Zuordnungen, die man an den Buchstaben lösen konnte, Tippfehler und zu pauschale Regeln.
- Bewusst offen: Seite „summt“ hat nur s als Antwort (ss und ß sind dort noch nicht erklärt); „offen“ und „lang“ fallen in den Aufgaben zusammen, weil Ausnahmen nur im Merkkasten stehen (Entscheidung).

## Explore

<!-- Antworten aus dem Auftrag (Issue #1480) und vom Orchestrator an Stelle des Creators. -->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live,
      and that you do the technical part (GitHub) at the end.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and do what it says: the map's competencies under "Notes", or its
      assignment. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says. Write it and its reason under "Key decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Orchestrator: Antwort zum Checkpoint Recherche: 1.–3. einverstanden mit meinen Vorschlägen; weiter mit init und Plan.

### Answers

<!-- The interview: per topic the creator's answer, in their words. Keep the topics. -->

- Goal: Issue #1480: „Ich spreche ein Wort in Silben und höre auf die erste Silbe … Daraus weiß ich, wie ich das Wort schreibe und wo ich es trennen darf.“
- Learners: Deutsch als Muttersprache, Richtstufe 5-6 (nur intern), Einstieg ohne Voraussetzungen.
- Model and focus: Silbenbögen; Vorbild deutsch-satzzeichen; Übungen (generiert) vor allem.
- Hurdles: Issue #1480, Abschnitt Kapitel; Orchestrator zu Ausnahmen, h, s-Laut (Checkpoint Recherche).
- Content: aus Quellen, kuratierte Wortliste.
- Amount: 4 Kapitel, 15 Seiten.
- Languages: nur Deutsch.
- Look and feel: ruhig wie ein Arbeitsblatt (Laufzeit), dunkel nach Gerät.
- Terms: Silbe, Bogen, offen, geschlossen, Gelenk, Vorsilbe, Stamm, Nachsilbe, Endung, lang, kurz, summt, zischt.
- Finding the app: (guess) „Silbentrennung üben“, „Dehnung und Schärfung“, „s ss ß Regeln“.

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator: Ja zum Plan E05, beide Entscheidungen auch: Zu|cker, und die Fantasiewörter sind gekennzeichnet. Weiter mit der Musterseite silben-und-wortbausteine/boegen.

### Content method

Kapitel und Seiten wie unter Notes. Jede Übungsseite: Einstieg (zuerst eine SilbenBogen-Aufgabe), Regel (Text, Figur mit `SilbenBogenAnzeige` oder eigene SVG, Definitionen), Übung (mindestens vier Übungen aus zwei Arten, feste Fragen mit wechselnder Stelle der Lösung), letzte Seite je Kapitel mit `open-task` (eigene Wörter, Checkliste, Musterlösung); letzte Seite der App eine offene Aufgabe über alles.

- Muster „Bögen setzen“ (`SilbenBogen` `silben`): Wort, Kind tippt die Grenzen. Beispiel: „Regenwurm“.
- „Bausteine“ (`bausteine`): Grenzen und Art je Baustein.
- „Trennen“ (`trennen`): alle erlaubten Trennstellen; im Satzrahmen am Zeilenende eine gewählte, jede erlaubte gilt.
- „Lang oder kurz“ (`vokal`): offen/geschlossen und lang/kurz an der betonten Silbe.
- „Lücke“ (`luecke`): Buchstaben für die markierte Stelle tippen; der Hinweis nennt Laut und Länge, nicht die Schreibung; echte und ausgedachte Wörter.
- Daten: `src/data/woerter.yaml` (Wort, Sprechsilben, Trennung, Bausteine, betonte Silbe, Länge, Markierung, s-Laut, Sätze), `fantasie.yaml` (Baupläne), `meldungen.yaml` (Texte). Logik: `Wortkasten.ts` (`ziehe(plan, seed)`).
- Prüft: nur Geschriebenes; die Länge des Vokals ist Eingabe aus den Daten, nichts wird gehört.
- Neues Kapitel: Wörter in `woerter.yaml`, Plan in `Wortkasten.ts`, Seite nach dem Muster.

Seitenplan (Einstieg · Wechsel · Ergebnis): Kap. 1 Bögen setzen · Figur · eigene Wörter; Kap. 2 Trennstrich setzen · Regel-Tabelle · Zeile umbrechen; Kap. 3 Länge entscheiden · Lücken · Sätze; Kap. 4 summt/zischt-Zeichen · Lücken · verlängern. Keine Geschichte.
<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Wortkasten.ts, SilbenBogen(Anzeige).vue, Wortliste und Seite silben-und-wortbausteine/boegen (Musterseite)
<!-- tasks: pattern (1 added): the one page or screen that is the pattern for the others -->
- [x] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [x] Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [x] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
      Creator: Orchestrator: Ja, bau die 14 Seiten nach diesem Muster. Spätere Runden mischen Zusammensetzungen, Vorsilben, ch, sch, ck. Wortliste nur teilweise abgeglichen im Content-Guide nennen.
- [x] Kapitel 1: bausteine, silben-und-bausteine (mit open-task)
- [x] Kapitel 2 Silbentrennung: drei Seiten (mit open-task)
- [x] Kapitel 3 Dehnung und Schärfung: fünf Seiten (mit open-task)
- [x] Kapitel 4 S-Laute: vier Seiten (mit open-task für Kapitel und App), scope
<!-- tasks: pages (4 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds; write under "Notes" what.
- [x] Do the subject check of skill `lernapps-learner-check` on all pages. Fix what it finds; write under "Notes" what.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [x] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [ ] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [ ] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [ ] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says, and confirm at the address it names that
      the app shows.
- [ ] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

### Where I had to guess

<!-- Each gap in plan, skills, messages or answers, and your choice. "None" if none. -->
