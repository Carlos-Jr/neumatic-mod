<!-- Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
     Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
     GPL-3.0-or-later: veja LICENSE. -->
<script setup>
import { t } from '@/i18n/index.js';
import { GROUPS } from './catalog.js';
import PaletteItem from './PaletteItem.vue';
</script>

<template>

  <div class="palette">
    <p class="pal-hint">{{ t('paletteHint') }}</p>
    <div v-for="g in GROUPS" :key="g.id" class="pal-sec">
      <div class="pal-group">{{ t(g.label) }}</div>
      <div class="pal-grid">
        <palette-item v-for="type in g.types" :key="type" :type="type" />
      </div>
    </div>
  </div>
</template>

<style>
.palette { padding: 0 8px 12px; }
.pal-hint { padding: 8px 0 0; font-size: 12px; color: var(--ui-ink-3); line-height: 1.35; }
.pal-sec { min-width: 0; }
.pal-group { font: 600 12px var(--ui-font); color: var(--ui-ink-2); padding: 10px 0 4px; }
.pal-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(104px, 1fr)); gap: 4px; }
.dock-bottom .palette { display: flex; flex-wrap: wrap; align-content: flex-start; gap: 0 14px; padding: 0 10px 8px; }
.dock-bottom .pal-hint { display: none; }
.dock-bottom .pal-grid { display: flex; flex-wrap: wrap; }
.dock-bottom .pal-item { width: 108px; }
</style>
