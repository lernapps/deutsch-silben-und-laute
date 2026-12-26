---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, as in the app's first plan. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: commit
# prePushFailures: failed pre-push runs of this increment, written by the hook.
prePushFailures: 0
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: { checks-pass: 3 }
---

# Increment: ueberarbeitung

<!--
For you, the assistant. One increment of a published app: new competencies, chapters, pages, rounds, questions, or a
correction. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Content method and Retrospective, in the creator's
  language. Delete the comment of a section once the section is filled.
- The first version's decisions stand: archetype, content method, content guide. Never change an earlier plan.
- Work on the branch `increment/<NN>-<short name>`. Until Commit everything is local: push nothing.
-->

*Started 2026-12-25. Explore, Plan, Code, Commit.*

## Goal

Die Lernenden verstehen auf jeder Seite, wozu sie das lernen, entdecken die Regel an einem Fund, begründen Schreibungen und Trennungen und prüfen am Ende jedes Kapitels fremde Texte mit einer konkreten Checkliste.

## Key decisions

- „summt“ hat keine Lückenaufgaben mehr (immer s war trivial), sondern Begründungsfragen (Orchestrator).
- scope: bleibt wie bisher (die App hat offene Aufgaben).

- Branch `ueberarbeitung` statt `increment/02-…`: so verlangt es der Auftrag (Orchestrator).
- Alle 15 Seiten werden umgebaut (Nachtrag 7); Generatoren, Komponenten, Wortliste und geprüfte Fakten bleiben.
- Keine neuen Komponenten und keine neuen Bausteine der Karte.
- Offene Aufgaben bleiben je eine am Kapitelende (vier); die letzte prüft Kapitel 4 und nimmt ein „Hunt“ aus Kapitel 1 auf (Orchestrator).

## Notes

Bausteine unverändert (siehe Plan 01). Ansatz je Seite: Anschluss und Wozu im ersten Absatz, ein Fund mit Frage, eine Erklärung als Fließtext mit höchstens einem Merksatz, Üben als Begründen, dann die Generatoren.

Umfang unverändert. Quellen wie Plan 01; für die Trennung neu geöffnet: Amtliches Regelwerk 2024 (Kopie MK Niedersachsen), §§ 84–88 (mit E2: irreführende Trennungen vermeiden) und § 25. Neue Beispielsätze sind ausgedacht.

## Explore

<!--
- All content questions belong here; Plan maps the answers onto the app. Ask; write no code.
- Skip what earlier answers or the app already tell. At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Read the README of the archetype's template (its path is in skill `lernapps-app`): what the app can do now.
      Tell the creator what is new, if it matters for this increment.
- [x] Load the content guide `.agents/skills/app-content/SKILL.md` and read the earlier plans in `.vibe/plans/`: what
      the app teaches, how its content is made, what is open.
- [x] Interview, one topic per question, the creator's words under "Answers": which competencies, chapters or rounds,
      for which school years; hurdles and examples; the amount; any change of look and feel or of terms. No answer:
      ask once more, then write your assumption with "(guess)".
- [x] Load skill `lernapps-content-research`. Research what the content guide does not cover. Write under "Notes":
      the new competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" the didactic approach per competency and the scope (in, out, data range).
- [x] (skipped: keine neue Art von Inhalt: dieselben Seitenblöcke und Komponenten) The increment needs a kind of content the guide does not cover (a new page structure, screen, component or kind
      of exercise): load skills `lernapps-explainer-design` and `lernapps-exercise-patterns`. Else skip this task.
- [x] **Checkpoint:** research. Show in plain words: the new competencies by chapter, the didactic approach, the
      scope, every "(guess)", the sources and what is unchecked. Stop and wait. Changes: change them, then ask again.
      Creator: Orchestrator: Ja zu Recherche und Plan. Die letzte Aufgabe prüft Kapitel 4, mit einer Stelle aus einem früheren Kapitel. Weiter bis Fertig ohne Zwischenstopp.

### Answers

<!-- The creator's answers, in their words, one bullet each. -->

## Plan

<!--
- Map the new content onto the app with the guide's patterns. The creator confirms the plan in one read.
- After the yes you work on your own.
-->

### Tasks

- [x] Load skill `lernapps-content-growth`. Add the tasks of Code as slices, one per competency, in the guide's
      order, one call each: `npx --no -- lernapps plan add --at slices "<task>"`. Say in each which sub-agent may
      write it in parallel, if any.
- [x] Write "Content method": the guide's patterns, figures and components per slice. Anything new: map it as skill
      `lernapps-explainer-design` says, and say why the guide's patterns do not fit.
- [x] (skipped: keine neue Komponente oder Übungsart) Draw a sketch of each new component or interactive exercise, in `.vibe/sketches/`.
- [x] Show the creator, short: goal, new competencies by chapter, slices; in plain words what learners see and do and
      what is new. At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator: Ja zu Recherche und Plan. Die letzte Aufgabe prüft Kapitel 4, mit einer Stelle aus einem früheren Kapitel. Weiter bis Fertig ohne Zwischenstopp.

### Content method

Seitenmuster: erster Absatz (Anschluss + Wozu) · Abschnitt „einstieg“ mit einem Fund und einer Frage daran (wo sinnvoll gleich die erste Bogen-Aufgabe) · „regel“ als Fließtext, der den Fund erklärt, höchstens ein Merksatz, keine Merkkästen, Definitionen nur für neue Fachwörter · „uebung“: begründen, dann die Generatoren · am Kapitelende eine offene Aufgabe mit abgedrucktem Text eines ausgedachten Kindes, Checkliste mit Inhalt, Musterlösung. Die Seitenzahl, die Wortliste und die Komponenten bleiben.

| Seite | Fund am Anfang |
|---|---|
| boegen | Ho-se, O-fen, Frei-bad: was hat jeder Klatscher? |
| bausteine | „unverkäuflich“: welches Stück sagt, worum es geht? |
| silben-und-bausteine | Sam schreibt „Hunt“ und hat genau hingehört |
| zwischen-den-boegen | vier Trennungen: was haben die neuen Zeilen gemeinsam? |
| zusammen-bleiben | warum nicht „Kuc-hen“, wenn die Regel das sagt? |
| zusammengesetzt | Schild „Blumento-/pferde“ |
| lang-oder-kurz | „Rate“ und „Ratte“ |
| doppelt | Sonne/Wetter gegen Winter/Lampe: beide kurz, warum nur links doppelt? |
| ck-und-tz | „Haken“ und „hacken“ |
| lang-ohne-zeichen | Hose, Regen, Wiese, Biene: welcher lange Vokal bekommt etwas dazu? |
| h-und-doppelvokal | Schu-he gegen Zah-len |
| summt | Rose, Nase gegen Tasse, Straße |
| ss-oder-sz | „Tasse“ und „Straße“ zischen beide |
| am-wortende | „Haus, Fluss, Fuß“ klingen am Ende gleich |
| s-vor-konsonant | „Kiste“, aber „du küsst“ |

Offene Aufgaben: (1) Neles Nachricht mit „Hunt, Walt, ferkaufen, freuntlich“: erklären, warum Hören nicht reicht; (2) Jonas’ Aushang: vier Zeilenenden prüfen, eines davon ist richtig; (3) Emils Brief an die Oma: vier Fehler selbst finden (Katze, Bett, Biene, kommst); (4) Jules Brief: „Fluß, lass, Grüsse“ finden und das richtige „musst“ stehen lassen.

## Code

<!--
- Build locally on the branch, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first.
-->

### Tasks

- [x] (skipped: Branch heißt laut Auftrag ueberarbeitung, angelegt) `git switch -c increment/<NN>-<short name>` from `main`. Commit this plan on it.
- [x] (skipped: Tooling und Laufzeit sind aktuell (0.27.1, 0.45.6)) Load skill `lernapps-cli`. Update the app as its section "Update" says. Commit the update alone and fix its
      findings before any content. The update replaces the `lernapps-*` skills: read again those you use.
- [x] Load skill `lernapps-explainer` and the content guide.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Kapitel silben-und-wortbausteine: 3 Seiten nach Nachtrag 7, offene Aufgabe Neles Nachricht (selbst, nicht parallel)
- [x] Kapitel trennen: 3 Seiten, offene Aufgabe Aushang (selbst)
- [x] Kapitel vokale: 5 Seiten, offene Aufgabe Brief an die Oma (selbst)
- [x] Kapitel s-laute: 4 Seiten, offene Aufgabe Brief mit s-Lauten und einem „Hunt“; Test für die Lage der richtigen Option (selbst)
<!-- tasks: slices (4 added): one per competency, as written in Plan -->
- [x] (skipped: keine neue Art von Seite oder Übung) A new pattern: load skill `lernapps-learner-check`, do its learner check on the page. Fix what it finds.
- [x] Do the learner check of skill `lernapps-learner-check` on each new or changed chapter or round, with its
      whole-app brief. Fix what it finds.
- [x] (skipped: keine neue Art von Seite oder Übung; fachlich prüfte der Fable-Prüfer) A new pattern: do the subject check of skill `lernapps-learner-check` on the page. Fix what it finds.
- [x] **Checkpoint:** the pattern page, after the first slice. Show it to the creator. A new pattern: ask whether
      the others may follow it, and wait.
      Creator: Orchestrator, vorab: Weiter bis Fertig ohne Zwischenstopp.
- [x] Update the content guide so that it describes the app as it is now (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every changed screen, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.

## Commit

<!--
- Publish with the creator's yes. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
-->

### Tasks

- [x] If pages or exercises changed, load skill `lernapps-explainer-self-assessment` and update the self-assessment
      as it says. Commit.
- [x] Load skill `lernapps-github`. Push the branch, open the preview pull request and see its checks to green, as it
      says.
- [x] **Checkpoint:** publish. Show what the increment adds and the preview link. Ask whether it may go online. Stop
      and wait for the yes.
      Creator: Creator, über den Orchestrator: guck Dir die PRs an und merge, wenn es für Dich schlüssig ist. PR 3 ist gemergt.
- [x] (skipped: Merge hat der Orchestrator gemacht (PR 3, squash)) Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: the pull request squash-merged into
      `main`, the run of `Pages` watched to its end.
- [x] Open the address the job `deploy` printed and confirm the new content. Never use a derived address.
- [x] (skipped: Eintrag unverändert) The app is listed and its entry changes (school years, summary): load skill `lernapps-listing` and write the
      changed entry. Else skip this task.
- [x] Fill the retrospective.
- [x] (skipped: kein Push auf main: der Plan geht per kleinem PR nach main) Commit this plan on `main` and push it. A push of only `.vibe/` publishes nothing.
- [x] (skipped: Eintrag unverändert) The entry changed: open the pull request to the catalog as skill `lernapps-listing` says, without asking first,
      and see it to "bestanden". Else skip this task: `npx --no -- lernapps plan skip "entry unchanged"`.
- [x] **Checkpoint:** list. Tell the creator the result: the pull request and its result, or, when the entry did not
      change, that the catalog takes over the app by itself. Tick it with their reply.
      Creator: Orchestrator: Gemergt (PR #3). Leg noch Checkpoint und Rückschau als kleinen PR an, dann bist du fertig.
- [x] (skipped: kein Push auf main: der Plan ist im kleinen PR) If the plan changed since its last push, commit it on `main` and push again.

## Retrospective

<!-- At the end of Commit. Facts, short, no names. Read by review and evals. -->

### Phases reached

Commit; Recherche und Plan bestätigt (Orchestrator), mit PR 3 veröffentlicht; die neue Fassung ist unter der Adresse der App geprüft.

### Creator turns after the plan

Keine eigene Nachricht; über den Orchestrator eine Freigabe zum Mergen. Vom Orchestrator nach dem Plan: „summt“-Lücken ersetzen, dann mergen.

### Where I had to guess

- Die letzte offene Aufgabe prüft Kapitel 4 und eine Trennung aus Kapitel 2 statt alle vier Kapitel.
- Bewusst offen: „offen“ und „lang“ fallen in den Vokal-Aufgaben zusammen (Ausnahmen nur in der Erklärung); erste Generator-Aufgaben einer Seite üben nur eine Schreibung; die Selbsteinschätzung blieb unverändert.
