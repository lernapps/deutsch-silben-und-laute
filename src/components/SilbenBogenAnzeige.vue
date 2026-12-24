<script setup lang="ts">
// K-17 Silbenbögen, nur zum Ansehen (lernapps/apps#1480): je Wort die Bögen, die betonte Silbe, Strich (lang) oder
// Punkt (kurz) unter dem betonten Vokal und, wenn gewünscht, die Bausteine darunter.
import { computed } from "vue";
import { boegen, kern, teile, grenzen } from "./Wortkasten.ts";
import type { Wort } from "./Wortkasten.ts";

const props = defineProps<{
  woerter: Wort[];
  /** Die ids der gezeigten Wörter. @verbatim */
  zeige: string[];
  bausteine?: boolean;
  /** Strich (lang) oder Punkt (kurz) unter dem betonten Vokal. */
  laenge?: boolean;
  /** Die Silben mit Bindestrich neben den Bögen. */
  silbentext?: boolean;
}>();

const NAMEN: Record<string, string> = {
  vorsilbe: "Vorsilbe",
  stamm: "Stamm",
  nachsilbe: "Nachsilbe",
  endung: "Endung",
};

const liste = computed(() =>
  props.zeige.flatMap((id) => {
    const w = props.woerter.find((x) => x.id === id);
    if (!w) return [];
    let n = 0;
    const bau = (w.bausteine ?? []).map((b) => {
      const von = n;
      n += b.t.length;
      return { von, bis: n, art: NAMEN[b.art] ?? b.art };
    });
    return [
      {
        w,
        boegen: boegen(w),
        kern: kern(w),
        silben: teile(w.wort, grenzen(w.silben)).join(" – "),
        betont: w.silben[w.betont] ?? "",
        bau,
      },
    ];
  }),
);
</script>

<template>
  <ul class="sba">
    <li v-for="e in liste" :key="e.w.id">
      <div class="sba-rahmen">
        <div
          class="sba-wort"
          :style="{ gridTemplateColumns: `repeat(${e.w.wort.length}, min(2rem, calc(100cqi / ${e.w.wort.length})))` }"
        >
          <span
            v-for="(b, i) in e.w.wort.split('')"
            :key="`b${i}`"
            class="sba-b"
            :style="{ gridColumn: i + 1, gridRow: 1 }"
            >{{ b }}</span
          >
          <span
            v-if="laenge && e.w.laenge"
            class="sba-mal"
            :class="e.w.laenge === 'lang' ? 'sba-strich' : 'sba-punkt'"
            aria-hidden="true"
            :style="{ gridColumn: `${e.kern[0] + 1} / ${e.kern[1] + 1}`, gridRow: 2 }"
          ></span>
          <span
            v-for="([von, bis], i) in e.boegen"
            :key="`g${i}`"
            class="sba-bogen"
            :class="{ 'sba-betont': i === e.w.betont }"
            aria-hidden="true"
            :style="{ gridColumn: `${von + 1} / ${bis + 1}`, gridRow: i % 2 ? 4 : 3 }"
          ></span>
          <template v-if="bausteine">
            <span
              v-for="(s, i) in e.bau"
              :key="`s${i}`"
              class="sba-baustein"
              :style="{ gridColumn: `${s.von + 1} / ${s.bis + 1}`, gridRow: 5 }"
              >{{ s.art }}</span
            >
          </template>
        </div>
      </div>
      <p v-if="silbentext" class="sba-text">
        Silben: {{ e.silben }} (betont: {{ e.betont }})<span v-if="laenge && e.w.laenge"
          >, betonter Vokal {{ e.w.laenge }}</span
        >
      </p>
    </li>
  </ul>
</template>

<style scoped>
.sba {
  padding: 0;
  list-style: none;
}

.sba-rahmen {
  container-type: inline-size;
  max-width: 30rem;
}

.sba-wort {
  display: grid;
  justify-content: start;
  font-size: 1.5rem;
}

.sba-b {
  text-align: center;
}

.sba-mal {
  justify-self: center;
  height: 0.35rem;
}

.sba-strich {
  width: 80%;
  border-top: 3px solid var(--page-text);
}

.sba-punkt {
  width: 0.4rem;
  border-radius: 50%;
  background: var(--page-text);
}

.sba-bogen {
  height: 0.6rem;
  margin: 0 0.15rem;
  border-bottom: 2px solid var(--page-text);
  border-radius: 0 0 50% 50% / 0 0 100% 100%;
}

.sba-betont {
  border-bottom-width: 7px;
}

.sba-baustein {
  margin: 0.3rem 1px 0;
  border: 1px solid var(--page-border);
  font-size: 0.75rem;
  text-align: center;
  overflow: hidden;
}

.sba-text {
  margin: 0.25rem 0 1rem;
  font-size: 0.9rem;
}
</style>
