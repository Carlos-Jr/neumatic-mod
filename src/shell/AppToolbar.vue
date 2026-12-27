<!-- Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
     Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
     GPL-3.0-or-later: veja LICENSE. -->
<script setup>
import { computed } from 'vue';
import { t } from '@/i18n/index.js';
import { editor } from '@/editor/index.js';
import { isShown, togglePanel } from './layout.js';

const TOOLS = [
  { id: 'Select', icon: 'cursor', label: 'eSelect' },
  { id: 'Move', icon: 'move', label: 'eMove', key: 'M' },
  { id: 'Flip', icon: 'flip', label: 'eFlip' },
  { id: 'Options', icon: 'settings', label: 'eOptions', key: 'O' },
  { id: 'Delete', icon: 'trash', label: 'eDelete', key: 'D' },
];
const sim = editor.simulation;
const time = computed(() => (sim.elapsed / 1000).toFixed(2) + ' s');
const tip = (label, key) => t(label) + (key ? ' (' + key + ')' : '');
/* propriedades abrem uma janela; as outras são ferramentas do ponteiro */
const pick = id => (id === 'Options' ? editor.properties.request() : editor.tools.select(id));
</script>

<template>

  <ui-toolbar>
    <ui-tool-button icon="file-plus" :title="t('tbNew')" @click="editor.files.newSchema()" />
    <ui-tool-button icon="folder-open" :title="t('tbOpen')" @click="editor.files.open()" />
    <ui-tool-button icon="save" :title="t('tbSave')" @click="editor.files.save('student')" />
    <ui-tool-sep />
    <ui-tool-button icon="undo" :title="tip('eUndo', 'Ctrl+Z')" :disabled="!editor.history.undoCount" @click="editor.history.undo()" />
    <ui-tool-button icon="redo" :title="tip('eRedo', 'Ctrl+Y')" :disabled="!editor.history.redoCount" @click="editor.history.redo()" />
    <ui-tool-sep />
    <ui-tool-button v-for="tool in TOOLS" :key="tool.id" :data-tool="tool.id" :icon="tool.icon" :title="tip(tool.label, tool.key)"
      :active="editor.tools.current === tool.id || (tool.id === 'Options' && editor.properties.open)" @click="pick(tool.id)" />
    <ui-tool-sep />
    <ui-tool-button data-sim="play" :icon="sim.active ? 'pause' : 'play'" :label="t(sim.active ? 'sPause' : 'sInit')"
      :title="tip(sim.active ? 'sPause' : 'sInit', 'F9')" @click="sim.toggle()" />
    <ui-tool-button data-sim="step" icon="step" :title="tip('sStep', 'S')" @click="sim.step()" />
    <ui-tool-button data-sim="reset" icon="restart" :title="tip('sReset', 'Shift+F9')" @click="sim.reset()" />
    <ui-tool-sep />
    <ui-tool-button icon="grid" :label="t('grid')" :title="tip('eGrid', 'G')" :active="editor.view.showGrid"
      collapse @click="editor.view.toggleGrid()" />
    <ui-tool-button data-panel="motion" icon="activity" :label="t('motionShort')" :title="t('sMotion')" :active="isShown('motion')"
      collapse @click="togglePanel('motion')" />
    <span class="spacer"></span>
    <span class="tb-clock mono" :title="t('time')"><ui-icon name="clock" /> {{ time }}</span>
  </ui-toolbar>
</template>

<style>
.tb-clock { display: inline-flex; align-items: center; gap: 6px; flex: none; padding: 0 6px; font-size: 13px; color: var(--ui-ink-2); }
</style>
