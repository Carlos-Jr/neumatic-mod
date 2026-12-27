<!-- Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
     Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
     GPL-3.0-or-later: veja LICENSE. -->
<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { drawMotion } from '@/model/index.js';
import { useTheme } from '@/ui/index.js';
import { engine, editor, recorder } from '@/editor/index.js';
import { i18n, t } from '@/i18n/index.js';

const canvas = ref(null);
const { isDark } = useTheme();
let observer = null;
let width = 0;

function paint() {
  if (!canvas.value?.parentElement.clientWidth) return; // painel escondido
  drawMotion(canvas.value, recorder, engine, { elapsed: editor.simulation.elapsed, emptyText: t('motionEmpty') });
}
watch(() => [editor.simulation.elapsed, editor.rev, i18n.lang, isDark.value], () => nextTick(paint));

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
  <div class="motion"><canvas ref="canvas"></canvas></div>
</template>

<style>
.dp-motion .dock-body { background: var(--ui-card); }
.motion { width: 100%; min-width: 0; }
.motion canvas { display: block; width: 100%; }
</style>
