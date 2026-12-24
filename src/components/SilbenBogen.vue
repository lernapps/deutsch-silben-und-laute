<script setup lang="ts">
// K-17 Silbenbögen (lernapps/apps#1480, hier zuerst gebaut): ein Wort als Buchstabenreihe mit Bögen. Das Kind tippt
// einen Buchstaben an und setzt damit die Grenze dahinter, wählt Bausteine, die Länge oder schreibt die fehlenden
// Buchstaben. „Prüfen“, Rückmeldung und „Lösung zeigen“ zeichnet die Runtime; die Logik steht in SilbenBogen.ts.
import { computed, ref } from "vue";
import { ARTEN, ARTNAME, generate, meldung, type Answer } from "./SilbenBogen.ts";
import { boegen, kern, teile } from "./Wortkasten.ts";
import type { Bauplan, Wort } from "./Wortkasten.ts";

const props = defineProps<{
  /** silben, bausteine, trennen, vokal oder luecke. @verbatim */
  modus: string;
  woerter: Wort[];
  /** Die Übungsgruppen, aus denen die Wörter kommen. @verbatim */
  gruppen: string[];
  /** ids der Wörter, die nicht gezogen werden. @verbatim */
  ohne?: string[];
  fantasie?: Bauplan[];
  /** @verbatim */
  fantasiearten?: string[];
  fantasiesaetze?: string[];
  /** trennen: alle oder zeile. @verbatim */
  aufgabe?: string;
  rahmen?: string[];
  texte: { id: string; text: string }[];
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined]; reset: [] }>();

const task = computed(() => generate(props.seed, props));
const t = (id: string, werte: Record<string, string> = {}) => meldung(props.texte, id, werte) ?? id;

const stellen = ref<number[]>([]);
const arten = ref<string[]>([]);
const silbe = ref("");
const laenge = ref("");
const eingabe = ref("");
const ganz = ref(false);

const buchstaben = computed(() => task.value.wort.split(""));
const gruppenTeile = computed(() => teile(task.value.wort, stellen.value));
const bereiche = computed(() => {
  let n = 0;
  return gruppenTeile.value.map((g) => {
    const von = n;
    n += g.length;
    return [von, n] as [number, number];
  });
});
const spalten = computed(() => ({ gridTemplateColumns: `repeat(${task.value.wort.length}, var(--sb-w))` }));
const wortVon = computed(() => ({
  id: "x",
  wort: task.value.wort,
  silben: task.value.silben,
  betont: task.value.betont,
  gruppen: [],
}));
const vorgabe = computed(() => boegen(wortVon.value));
const vokal = computed(() => kern(wortVon.value));

function melde(): void {
  if (props.modus === "bausteine") {
    if (!stellen.value.length && !arten.value.some(Boolean)) return emit("answer", undefined);
    emit("answer", { grenzen: stellen.value, arten: gruppenTeile.value.map((_, i) => arten.value[i] ?? "") });
  } else if (props.modus === "vokal") {
    emit("answer", silbe.value && laenge.value ? { silbe: silbe.value, laenge: laenge.value } : undefined);
  } else if (props.modus === "luecke") {
    emit("answer", eingabe.value.trim() ? eingabe.value.trim() : undefined);
  } else {
    emit("answer", stellen.value.length || ganz.value ? [...stellen.value].sort((a, b) => a - b) : undefined);
  }
}

function setze(i: number): void {
  const g = i + 1;
  if (g >= task.value.wort.length) return;
  ganz.value = false;
  if (stellen.value.includes(g)) stellen.value = stellen.value.filter((x) => x !== g);
  else if (task.value.modus === "trennen" && task.value.aufgabe === "zeile") stellen.value = [g];
  else stellen.value = [...stellen.value, g];
  arten.value = [];
  melde();
}

function bleibtGanz(): void {
  ganz.value = !ganz.value;
  stellen.value = [];
  melde();
}

function zurueck(): void {
  ganz.value = false;
  stellen.value = [];
  arten.value = [];
  silbe.value = "";
  laenge.value = "";
  eingabe.value = "";
  emit("answer", undefined);
  emit("reset");
}

const ansage = computed(() => gruppenTeile.value.join(" – "));
const zeile = computed(() => {
  if (!task.value.satz) return ["", ""];
  const i = task.value.satz.indexOf("{w}");
  return [task.value.satz.slice(0, i), task.value.satz.slice(i + 3)];
});
const verl = computed(() => {
  const v = task.value.luecke?.verl;
  return v ? v.replace("|", "▯") : "";
});
</script>

<template>
  <div class="sb" :class="{ 'sb-geprueft': checked }">
    <p class="sb-auftrag">
      {{ t(`${task.modus}.auftrag${task.aufgabe === "zeile" ? ".zeile" : ""}`) }}
    </p>

    <template v-if="task.modus === 'silben' || task.modus === 'trennen' || task.modus === 'bausteine'">
      <p v-if="task.satz" class="sb-satz">
        {{ zeile[0] }}<strong>{{ task.wort }}</strong
        >{{ zeile[1] }}
      </p>
      <div class="sb-rahmen">
        <div class="sb-wort" :style="spalten">
          <button
            v-for="(b, i) in buchstaben"
            :key="`b${i}`"
            type="button"
            class="sb-buchstabe"
            :class="{ 'sb-schnitt': stellen.includes(i + 1) }"
            :style="{ gridColumn: i + 1, gridRow: 1 }"
            :disabled="i === buchstaben.length - 1"
            :aria-pressed="i < buchstaben.length - 1 ? stellen.includes(i + 1) : undefined"
            :aria-label="i < buchstaben.length - 1 ? t('grenze.nach', { buchstabe: b, n: String(i + 1) }) : b"
            @click="setze(i)"
          >
            {{ b }}
          </button>
          <span
            v-for="([von, bis], i) in bereiche"
            :key="`g${i}`"
            class="sb-bogen"
            aria-hidden="true"
            :style="{ gridColumn: `${von + 1} / ${bis + 1}`, gridRow: 2 }"
          ></span>
        </div>
      </div>
      <p class="sb-stand" aria-live="polite">{{ t(task.modus === "silben" ? "silben" : "teile") }} {{ ansage }}</p>

      <button
        v-if="task.modus === 'trennen' && task.aufgabe !== 'zeile'"
        type="button"
        class="sb-zurueck"
        :class="{ 'sb-an': ganz }"
        :aria-pressed="ganz"
        @click="bleibtGanz"
      >
        {{ t("trennen.ganz") }}
      </button>
      <ul v-if="task.modus === 'bausteine'" class="sb-arten">
        <li v-for="(teil, i) in gruppenTeile" :key="`${teil}${i}`">
          <label>
            <span class="sb-teil">{{ teil }}</span>
            <select v-model="arten[i]" @change="melde">
              <option value="" disabled>{{ t("bausteine.waehlen") }}</option>
              <option v-for="a in ARTEN" :key="a" :value="a">{{ ARTNAME[a] }}</option>
            </select>
          </label>
        </li>
      </ul>
    </template>

    <template v-else-if="task.modus === 'vokal'">
      <div class="sb-rahmen">
        <div class="sb-wort" :style="spalten">
          <span
            v-for="(b, i) in buchstaben"
            :key="`b${i}`"
            class="sb-buchstabe sb-fest"
            :class="{ 'sb-kern': i >= vokal[0] && i < vokal[1] }"
            :style="{ gridColumn: i + 1, gridRow: 1 }"
            >{{ b }}</span
          >
          <span
            v-for="([von, bis], i) in vorgabe"
            :key="`g${i}`"
            class="sb-bogen"
            :class="{ 'sb-betont': i === task.betont, 'sb-zweite': i % 2 === 1 }"
            aria-hidden="true"
            :style="{ gridColumn: `${von + 1} / ${bis + 1}`, gridRow: i % 2 === 1 ? 3 : 2 }"
          ></span>
        </div>
      </div>
      <p>
        {{ t("vokal.hinweis", { silbe: task.silben[task.betont] ?? "", vokal: task.wort.slice(vokal[0], vokal[1]) }) }}
      </p>
      <fieldset class="sb-wahl">
        <legend>{{ t("vokal.silbe.frage") }}</legend>
        <label v-for="o in ['offen', 'geschlossen']" :key="o"
          ><input v-model="silbe" type="radio" :name="`sb-s-${seed}-${task.wort}`" :value="o" @change="melde" />
          {{ o }}</label
        >
      </fieldset>
      <fieldset class="sb-wahl">
        <legend>{{ t("vokal.laenge.frage") }}</legend>
        <label v-for="o in ['lang', 'kurz']" :key="o"
          ><input v-model="laenge" type="radio" :name="`sb-l-${seed}-${task.wort}`" :value="o" @change="melde" />
          {{ o }}</label
        >
      </fieldset>
    </template>

    <template v-else-if="task.luecke">
      <p class="sb-satz">
        {{ zeile[0]
        }}<span class="sb-lueckenwort"
          >{{ task.luecke.vorne }}<span aria-hidden="true">▯</span>{{ task.luecke.hinten }}</span
        >{{ zeile[1] }}
      </p>
      <p class="sb-hinweis">
        <strong>{{ t("hinweis") }}</strong> {{ task.luecke.hinweis }}
        <span v-if="task.luecke.slaut && !task.luecke.hinweis.includes(task.luecke.slaut)" class="sb-laut">{{
          task.luecke.slaut
        }}</span>
        <span v-if="task.fantasie" class="sb-laut">{{ t("ausgedacht") }}</span>
      </p>
      <details v-if="verl" :key="task.wort" class="sb-hinweis">
        <summary>{{ t("verlaengert.selbst") }}</summary>
        <strong>{{ t("verlaengert") }}</strong> {{ verl }} ({{ task.luecke.verlhinweis }})
      </details>
      <label class="sb-eingabe"
        ><span>{{ t("luecke.feld") }}</span>
        <span class="sb-reihe"
          ><span aria-hidden="true">{{ task.luecke.vorne }}</span>
          <input
            v-model="eingabe"
            type="text"
            autocapitalize="off"
            autocomplete="off"
            autocorrect="off"
            spellcheck="false"
            size="4"
            maxlength="4"
            @input="melde"
          />
          <span aria-hidden="true">{{ task.luecke.hinten }}</span></span
        >
      </label>
    </template>

    <button type="button" class="sb-zurueck" @click="zurueck">{{ t("zuruecksetzen") }}</button>
  </div>
</template>

<style scoped>
.sb-an {
  font-weight: 700;
  outline: 3px solid var(--page-accent);
}

.sb-rahmen {
  container-type: inline-size;
  max-width: 34rem;
}

.sb-wort {
  --sb-w: min(2.5rem, calc(100cqi / v-bind("task.wort.length")));
  display: grid;
  grid-template-rows: 3rem 0.8rem 0.8rem;
  justify-content: start;
}

.sb-buchstabe {
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 0;
  min-height: 3rem;
  padding: 0;
  border: 1px solid transparent;
  border-radius: 0;
  background: var(--page-surface);
  color: var(--page-text);
  font-size: min(1.6rem, var(--sb-w));
}

button.sb-buchstabe:not(:disabled) {
  border-color: var(--page-border);
  cursor: pointer;
}

button.sb-buchstabe:disabled {
  color: var(--page-text);
  opacity: 1;
}

button.sb-buchstabe.sb-schnitt {
  border-right: 4px solid var(--page-accent);
}

.sb-kern {
  font-weight: 700;
  background: color-mix(in srgb, var(--page-accent) 25%, var(--page-surface));
}

.sb-bogen {
  height: 0.6rem;
  margin: 0 0.15rem;
  border-bottom: 2px solid var(--page-text);
  border-radius: 0 0 50% 50% / 0 0 100% 100%;
}

.sb-betont {
  border-bottom-width: 5px;
}

.sb-arten {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  padding: 0;
  list-style: none;
}

.sb-arten label {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 0.5rem;
  border: 1px solid var(--page-border);
}

.sb-teil {
  font-weight: bold;
}

.sb-arten select,
.sb-zurueck {
  min-height: 2.75rem;
}

.sb-zurueck {
  padding: 0 0.75rem;
  border: 1px solid var(--page-accent);
  border-radius: 0.3rem;
  background: var(--page-background);
  color: var(--page-text);
  font: inherit;
}

.sb-wahl {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin: 0 0 0.75rem;
  border: 1px solid var(--page-border);
}

.sb-wahl label {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  min-height: 2.75rem;
}

.sb-lueckenwort {
  font-weight: bold;
}

.sb-laut {
  margin-left: 0.5rem;
  padding: 0 0.4rem;
  border: 1px solid var(--page-text);
  border-radius: 0.3rem;
}

.sb-eingabe {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  margin-bottom: 0.75rem;
}

.sb-reihe {
  display: flex;
  align-items: center;
  font-size: 1.6rem;
}

.sb-reihe input {
  min-height: 2.75rem;
  margin: 0 0.15rem;
  font: inherit;
  text-align: center;
}
</style>
