<!-- Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
     Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
     GPL-3.0-or-later: veja LICENSE. -->
<script setup>
import { computed } from 'vue';
import { engine, editor } from '@/editor/index.js';
import { t } from '@/i18n/index.js';

const STATES = { stopped: 'stateStopped', running: 'stateRunning', paused: 'statePaused' };
const HINTS = { Select: 'hintSelect', Move: 'hintMove', Delete: 'hintDelete', Options: 'hintOptions', Flip: 'hintFlip' };

const hint = computed(() => {
  const { current, type } = editor.tools;
  if (editor.simulation.active) return t('hintRunning');
  if (current === 'component') return t(type === 'Pipe' ? 'hintPipe' : 'hintDraw');
  return t(HINTS[current] || 'hintNone');
});
const schematic = computed(() => {
  void editor.rev;
  return { count: engine.components.length, teacher: engine.haveTeacherComp() };
});
const mouse = computed(() => {
  const p = editor.pointer.position;
  return p ? Math.round(p.x) + ', ' + Math.round(p.y) : '';
});
const zoom = computed(() => Math.round(editor.view.zoom * 100) + '%');
</script>

<template>

  <footer class="statusbar">
    <span class="sim-status" :class="editor.simulation.state"><span class="dot"></span>{{ t(STATES[editor.simulation.state]) }}</span>
    <span class="sb-item mono sb-time" :title="t('time')">{{ (editor.simulation.elapsed / 1000).toFixed(2) }} s</span>
    <span class="sb-item sb-count">{{ schematic.count }} {{ t('componentsCount') }}</span>
    <span v-if="schematic.teacher" class="sb-item sb-teacher">{{ t('teacherMark') }}</span>
    <span class="status-hint" :title="hint">{{ hint }}</span>
    <span class="spacer"></span>
    <span class="sb-item mono sb-mouse" :title="t('mousePos')">{{ mouse }}</span>
    <span class="sb-zoom">
      <ui-icon-button size="small" icon="zoom-out" :label="t('zoomOut')" @click="editor.view.zoomStep(-1)" />
      <button type="button" class="sb-zoom-value mono" :title="t('zoomReset')" @click="editor.view.reset()">{{ zoom }}</button>
      <ui-icon-button size="small" icon="zoom-in" :label="t('zoomIn')" @click="editor.view.zoomStep(1)" />
    </span>
    <ui-icon-button size="small" icon="fullscreen" :label="t('fullscreen')" @click="editor.view.fullscreen()" />
  </footer>
</template>

<style>
.statusbar {
  display: flex; align-items: center; gap: 14px; flex: none; min-height: 28px; padding: 0 6px 0 12px;
  background: var(--ui-bg); border-top: 1px solid var(--ui-stroke); color: var(--ui-ink-2); font-size: 12px; white-space: nowrap;
}
.sim-status { display: inline-flex; align-items: center; gap: 6px; flex: none; min-width: 96px; color: var(--ui-ink); font-weight: 600; }
.sim-status .dot { width: 8px; height: 8px; border-radius: 50%; background: var(--ui-stroke-strong); }
.sim-status.running .dot { background: var(--ui-success-bright); }
.sim-status.paused .dot { background: var(--ui-warning); }
.sb-item { display: inline-flex; align-items: center; gap: 5px; flex: none; font-variant-numeric: tabular-nums; }
.sb-time { min-width: 56px; }
.sb-teacher { color: var(--ui-warning); font-weight: 600; }
.sb-mouse { min-width: 80px; justify-content: flex-end; }
.sb-zoom { display: inline-flex; align-items: center; flex: none; }
.sb-zoom-value { min-width: 46px; font-size: 12px; border-radius: var(--ui-radius); }
.sb-zoom-value:hover { background: var(--ui-subtle-hover); }
.status-hint { flex: 0 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; padding-left: 14px; border-left: 1px solid var(--ui-stroke); }
@media (max-width: 900px) { .status-hint { display: none; } }
</style>
