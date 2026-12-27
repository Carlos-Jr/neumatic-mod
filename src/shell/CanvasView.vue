<!-- Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
     Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
     GPL-3.0-or-later: veja LICENSE. -->
<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { t } from '@/i18n/index.js';
import { editor } from '@/editor/index.js';
import { cursorFor } from './cursors.js';

const box = ref(null);
const canvas = ref(null);
const cursor = computed(() => cursorFor({
  tool: editor.tools.current, grabbing: editor.pointer.grabbing, panning: editor.pointer.panning, space: editor.keyboard.space,
}));
const move = ev => editor.pointer.move(ev);
const up = ev => editor.pointer.up(ev);
let observer = null;

const accepts = ev => ev.dataTransfer.types.includes('text/neumatic-type');
function over(ev) {
  if (!accepts(ev)) return;
  ev.preventDefault();
  ev.dataTransfer.dropEffect = 'copy';
}
function drop(ev) {
  const type = ev.dataTransfer.getData('text/neumatic-type');
  if (!type) return;
  ev.preventDefault();
  editor.pointer.drop(ev, type);
}

onMounted(() => {
  editor.view.attach(canvas.value);
  observer = new ResizeObserver(([entry]) => editor.view.resize(entry.contentRect.width, entry.contentRect.height));
  observer.observe(box.value);
  window.addEventListener('pointermove', move);
  window.addEventListener('pointerup', up);
  window.addEventListener('pointercancel', up);
});
onBeforeUnmount(() => {
  observer.disconnect();
  window.removeEventListener('pointermove', move);
  window.removeEventListener('pointerup', up);
  window.removeEventListener('pointercancel', up);
  editor.view.detach();
});
</script>

<template>
  <main ref="box" class="sheet">
    <canvas ref="canvas" :style="{ cursor }" :aria-label="t('canvasLabel')"
      @pointerdown="editor.pointer.down($event)" @dblclick="editor.pointer.double($event)" @pointerleave="editor.pointer.leave()"
      @contextmenu.prevent="editor.tools.cancel()" @wheel.prevent="editor.pointer.wheel($event)"
      @dragover="over" @drop="drop"></canvas>
  </main>
</template>

<style>
.sheet {
  flex: 1; position: relative; min-width: 0; min-height: 0; overflow: hidden;
  background: var(--ui-card); border: 1px solid var(--ui-stroke); border-radius: var(--ui-radius-l); box-shadow: var(--ui-shadow-card);
}
/* fora do fluxo: o tamanho do canvas não empurra o contêiner */
.sheet canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; touch-action: none; }
</style>
