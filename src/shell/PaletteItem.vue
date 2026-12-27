<!-- Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
     Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
     GPL-3.0-or-later: veja LICENSE. -->
<script setup>
import { nextTick, onMounted, ref, watch } from 'vue';
import { useTheme } from '@/ui/index.js';
import { t } from '@/i18n/index.js';
import { editor } from '@/editor/index.js';
import { nameKey, SHORTCUTS } from './catalog.js';
import { drawPreview } from './preview.js';

const props = defineProps({ type: { type: String, required: true } });
const canvas = ref(null);
const { isDark } = useTheme();
const paint = () => drawPreview(canvas.value, props.type, 96, 52);

onMounted(paint);
/* nextTick: a paleta do desenho é trocada antes de redesenhar */
watch(isDark, () => nextTick(paint));

function drag(ev) {
  ev.dataTransfer.setData('text/neumatic-type', props.type);
  ev.dataTransfer.effectAllowed = 'copy';
}
</script>

<template>

  <button type="button" class="pal-item" draggable="true" :data-type="type"
    :class="{ active: editor.tools.current === 'component' && editor.tools.type === type }"
    :title="t(nameKey(type))" @dragstart="drag" @click="editor.tools.draw(type)">
    <kbd v-if="SHORTCUTS[type]" class="pal-key">{{ SHORTCUTS[type] }}</kbd>
    <canvas ref="canvas" aria-hidden="true"></canvas>
    <span>{{ t(nameKey(type)) }}</span>
  </button>
</template>

<style>
.pal-item {
  position: relative; display: flex; flex-direction: column; align-items: center; justify-content: space-between; gap: 2px;
  min-width: 0; min-height: 96px; padding: 4px 3px 5px; margin: 0;
  background: var(--ui-control); border: 1px solid var(--ui-stroke-control); border-bottom-color: var(--ui-stroke-bottom);
  border-radius: var(--ui-radius); cursor: grab; text-align: center; color: var(--ui-ink); transition: background var(--ui-fast);
}
.pal-item:hover { background: var(--ui-control-hover); }
.pal-item:active { background: var(--ui-control-press); cursor: grabbing; }
.pal-item.active { border-color: var(--ui-accent); box-shadow: inset 0 0 0 1px var(--ui-accent); background: var(--ui-accent-soft); }
.pal-item:focus-visible { z-index: 1; box-shadow: var(--ui-focus-inset); }
.pal-item canvas { width: 96px; height: 52px; max-width: 100%; object-fit: contain; pointer-events: none; }
.pal-item > span { display: block; width: 100%; font: 400 11px/13px var(--ui-font); overflow-wrap: anywhere; }
.pal-key { position: absolute; top: 2px; right: 3px; border: 0; padding: 0; font: 400 10px/1.2 var(--ui-font-mono); color: var(--ui-ink-3); }
</style>
