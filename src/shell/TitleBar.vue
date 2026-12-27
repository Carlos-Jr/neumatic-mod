<!-- Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
     Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
     GPL-3.0-or-later: veja LICENSE. -->
<script setup>
import { t } from '@/i18n/index.js';
import { editor } from '@/editor/index.js';
import { menus } from './menus.js';

const STATES = { stopped: 'stateStopped', running: 'stateRunning', paused: 'statePaused' };
</script>

<template>

  <header class="titlebar">
    <div class="brand">
      <svg viewBox="0 0 32 32" class="logo" aria-hidden="true">
        <rect width="32" height="32" rx="7" class="logo-bg" />
        <path d="M5 11h15v10H5zM14 11v10M14 16h13M27 12v8M8 21v4M18 21v4" stroke="currentColor" stroke-width="2.2" fill="none" />
      </svg>
      <span class="brand-name">{{ t('appName') }}</span>
    </div>
    <ui-menu-bar :menus="menus" @select="$event.run?.()" />
    <div class="title-center" :title="editor.files.dirty ? t('unsaved') : ''">
      {{ editor.files.name || t('untitled') }}<span v-if="editor.files.dirty" class="title-dirty">•</span>
    </div>
    <div class="sim-lamp" :class="editor.simulation.state" role="status"><i></i>{{ t(STATES[editor.simulation.state]) }}</div>
    <ui-theme-switch />
  </header>
</template>

<style>
.titlebar {
  display: flex; align-items: center; gap: 12px; height: 40px; flex: none; position: relative;
  padding: 0 12px 0 8px; background: var(--ui-bg); color: var(--ui-ink);
}
.online .titlebar::after { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 3px; background: var(--ui-success-bright); }
.online.paused .titlebar::after { background: var(--ui-warning); }
.brand { display: flex; align-items: center; gap: 9px; }
.logo { width: 24px; height: 24px; flex: none; color: var(--ui-on-accent); }
.logo-bg { fill: var(--ui-accent); }
.brand-name { font: 600 16px var(--ui-font); white-space: nowrap; }
.titlebar .ui-menubar { margin-left: 6px; }
.title-center {
  flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; text-align: center;
  font: 600 13px var(--ui-font); color: var(--ui-ink-2);
}
.title-dirty { margin-left: 6px; color: var(--ui-accent-text); }
.sim-lamp {
  display: inline-flex; align-items: center; gap: 7px; flex: none; height: 26px; padding: 0 12px; border-radius: 999px;
  border: 1px solid var(--ui-stroke); background: var(--ui-card); font: 600 12px var(--ui-font); color: var(--ui-ink-2);
}
.sim-lamp i { width: 8px; height: 8px; border-radius: 50%; background: var(--ui-stroke-strong); }
.sim-lamp.running { background: var(--ui-success-soft); color: var(--ui-success); }
.sim-lamp.running i { background: var(--ui-success-bright); }
.sim-lamp.paused { background: var(--ui-warning-soft); color: var(--ui-warning); }
.sim-lamp.paused i { background: var(--ui-warning); }
@media (max-width: 1100px) { .title-center { visibility: hidden; } }
@media (max-width: 800px) { .brand-name { display: none; } }
</style>
