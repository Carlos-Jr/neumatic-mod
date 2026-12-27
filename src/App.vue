<!-- Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
     Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
     GPL-3.0-or-later: veja LICENSE. -->
<script setup>
import { nextTick, onBeforeUnmount, onMounted, watch } from 'vue';
import { setPalette } from '@/model/index.js';
import { useTheme } from '@/ui/index.js';
import { editor } from '@/editor/index.js';
import { t } from '@/i18n/index.js';
import AboutDialog from '@/shell/AboutDialog.vue';
import AppToolbar from '@/shell/AppToolbar.vue';
import CanvasView from '@/shell/CanvasView.vue';
import CompareDialog from '@/shell/CompareDialog.vue';
import ComponentPalette from '@/shell/ComponentPalette.vue';
import { dialog } from '@/shell/dialogs.js';
import { dock, panels } from '@/shell/layout.js';
import MotionPanel from '@/shell/MotionPanel.vue';
import PropertiesWindow from '@/shell/PropertiesWindow.vue';
import StatusBar from '@/shell/StatusBar.vue';
import TitleBar from '@/shell/TitleBar.vue';

const { isDark } = useTheme();
/* a paleta muda antes de os filhos montarem, para o primeiro desenho sair certo */
setPalette(isDark.value);
watch(isDark, dark => {
  setPalette(dark);
  nextTick(editor.view.redraw);
});

function unload(ev) {
  if (!editor.files.dirty) return;
  ev.preventDefault();
  ev.returnValue = t('closeConfirm');
}
const down = ev => editor.keyboard.down(ev);
const up = ev => editor.keyboard.up(ev);

onMounted(() => {
  window.addEventListener('beforeunload', unload);
  window.addEventListener('keydown', down);
  window.addEventListener('keyup', up);
  const file = new URLSearchParams(location.search).get('loadFile');
  if (file) editor.files.loadExample(file);
});
onBeforeUnmount(() => {
  window.removeEventListener('beforeunload', unload);
  window.removeEventListener('keydown', down);
  window.removeEventListener('keyup', up);
});
</script>

<template>

  <div class="app" :class="{ online: editor.simulation.state !== 'stopped', paused: editor.simulation.state === 'paused' }">
    <title-bar />
    <app-toolbar />
    <ui-dock v-model:layout="dock.layout" :panels="panels">
      <template #palette><component-palette /></template>
      <template #motion><motion-panel /></template>
      <canvas-view />
    </ui-dock>
    <status-bar />
    <properties-window v-if="editor.properties.open" />
    <about-dialog v-if="dialog.open === 'about'" @close="dialog.open = ''" />
    <compare-dialog v-if="dialog.open === 'compare'" @close="dialog.open = ''" />
    <ui-dialog-host />
    <ui-toast-host />
  </div>
</template>

<style>
.app { height: 100vh; display: flex; flex-direction: column; }
</style>
