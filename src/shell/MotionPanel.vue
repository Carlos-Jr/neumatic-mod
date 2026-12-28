<!-- Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
     Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
     GPL-3.0-or-later: veja LICENSE. -->
<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { drawMotion, motionRange, motionWindows } from '@/model/index.js';
import { useTheme } from '@/ui/index.js';
import { engine, editor, recorder } from '@/editor/index.js';
import { i18n, t } from '@/i18n/index.js';
import { motionScale } from './layout.js';
import TimeScrollbar from './TimeScrollbar.vue';

const scales = motionWindows.map(ms => ({ value: ms, label: ms / 1000 + ' s' }));

const canvas = ref(null);
const { isDark } = useTheme();
let observer = null;
let width = 0;

/* Início da janela visível. `null`: acompanha a simulação, com o agora na borda direita. */
const pinned = ref(null);
const range = computed(() => motionRange(editor.simulation.elapsed, motionScale.windowMs));
const start = computed({
  get() {
    const { min, max } = range.value, last = max - motionScale.windowMs;
    return pinned.value === null ? last : Math.max(min, Math.min(last, pinned.value));
  },
  set(value) {
    const { min, max } = range.value, last = max - motionScale.windowMs;
    pinned.value = value >= last - 1 ? null : Math.max(min, value); // no fim, volta a acompanhar
  },
});
/* outra escala mantém o meio da janela no lugar */
watch(() => motionScale.windowMs, (ms, before) => {
  if (pinned.value !== null) start.value = pinned.value + (before - ms) / 2;
});
watch(() => editor.simulation.elapsed, (now, before) => { if (now < before) pinned.value = null; }); // reiniciada

/* roda na horizontal, ou com Shift, percorre o tempo; na barra, qualquer uma */
function wheel(ev, any) {
  const delta = ev.deltaX || (any || ev.shiftKey ? ev.deltaY : 0);
  if (!delta || ev.ctrlKey) return;
  ev.preventDefault();
  start.value += Math.sign(delta) * motionScale.windowMs / 10;
}

function paint() {
  if (!canvas.value?.parentElement.clientWidth) return; // painel escondido
  drawMotion(canvas.value, recorder, engine, {
    elapsed: editor.simulation.elapsed, emptyText: t('motionEmpty'), windowMs: motionScale.windowMs, start: start.value,
  });
}
watch(() => [editor.simulation.elapsed, editor.rev, i18n.lang, isDark.value, motionScale.windowMs, start.value], () => nextTick(paint));

onMounted(() => {
  observer = new ResizeObserver(([entry]) => {
    if (entry.contentRect.width === width) return;
    width = entry.contentRect.width;
    paint();
  });
  observer.observe(canvas.value.parentElement);
});
onBeforeUnmount(() => observer.disconnect());
</script>

<template>
  <div class="motion" @wheel="wheel($event, false)"><canvas ref="canvas"></canvas></div>
  <div class="motion-bar">
    <time-scrollbar v-model:start="start" :min="range.min" :max="range.max" :size="motionScale.windowMs" :label="t('motionScroll')"
      @wheel="wheel($event, true)" />
    <label class="motion-scale">
      <span>{{ t('motionScale') }}</span>
      <ui-select v-model="motionScale.windowMs" size="small" :options="scales" />
    </label>
  </div>
</template>

<style>
.dp-motion .dock-body { background: var(--ui-card); }
/* barra do tempo, alinhada ao gráfico, e escala: ficam à vista quando o diagrama rola */
.motion-bar {
  position: sticky; bottom: 0; z-index: 1; display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: 4px 14px;
  padding: 0 12px 4px 40px; background: var(--ui-card);
}
.motion-bar .time-scroll { flex: 1 1 120px; }
.motion-scale { display: flex; align-items: center; gap: 8px; color: var(--ui-ink-2); font-size: 12px; white-space: nowrap; }
.motion-scale .ui-select { width: 70px; height: 24px; }
.motion { width: 100%; min-width: 0; }
.motion canvas { display: block; width: 100%; }
</style>
