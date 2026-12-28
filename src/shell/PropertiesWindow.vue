<!-- Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
     Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
     GPL-3.0-or-later: veja LICENSE. -->
<script setup>
import { onMounted, ref } from 'vue';
import { t } from '@/i18n/index.js';
import { editor } from '@/editor/index.js';
import { nameKey } from './catalog.js';
import { propsWindow } from './layout.js';
import { info, OPTION_FIELDS } from './properties.js';

const set = value => editor.selection.setOption(info.value.comp, info.value.key, value);
const move = (p, axis, value) => editor.selection.setPosition(info.value.comp, axis, value, p.end);

/* abre com o cursor na opção do componente (texto, pressão…), pronta para digitar */
const body = ref(null);
onMounted(() => {
  const field = body.value.querySelector('.props-option input');
  if (field) { field.focus(); field.select(); }
});
</script>

<template>
  <ui-window v-model:rect="propsWindow.rect" class="props-window" :title="t('properties')" :min-width="240" :min-height="160" :top="44"
    :close-title="t('aboutCloseBtn')" @close="editor.properties.hide()" @keydown.esc.stop="editor.properties.hide()">
    <template #icon><ui-icon name="settings" /></template>
    <div ref="body" class="props">
      <p v-if="!info.count" class="props-empty">{{ t('propEmpty') }}</p>
      <template v-else>
        <template v-if="info.count === 1">
          <div class="props-type"><span>{{ t('propType') }}</span><b>{{ t(nameKey(info.type)) }}{{ info.letter && ' ' + info.letter }}</b></div>
          <div v-for="p in info.points" :key="info.id + (p.end || '')" class="props-pos">
            <span v-if="p.label" class="props-sub">{{ t(p.label) }}</span>
            <ui-field label="X"><ui-number lazy size="small" step="10" :model-value="p.x" @update:model-value="move(p, 'x', $event)" /></ui-field>
            <ui-field label="Y"><ui-number lazy size="small" step="10" :model-value="p.y" @update:model-value="move(p, 'y', $event)" /></ui-field>
          </div>
          <ui-field v-if="info.key" class="props-option" :key="info.id + info.key" :label="t(OPTION_FIELDS[info.key].label)" :hint="t(OPTION_FIELDS[info.key].hint)">
            <ui-number v-if="OPTION_FIELDS[info.key].number" lazy :model-value="info.value" :min="OPTION_FIELDS[info.key].min"
              :max="OPTION_FIELDS[info.key].max" :step="OPTION_FIELDS[info.key].step" @update:model-value="set" />
            <ui-input v-else :model-value="String(info.value)" :maxlength="info.key === 'text' ? 150 : 40" spellcheck="false"
              @change="set($event.target.value)" />
          </ui-field>
        </template>
        <p v-else class="props-many"><b>{{ info.count }}</b> {{ t('propMany') }}</p>
        <div class="props-actions">
          <ui-button v-if="info.flippable" icon="flip" @click="editor.selection.flip()">{{ t('eFlip') }}</ui-button>
          <ui-button icon="trash" color="danger" @click="editor.selection.remove()">{{ t('eDelete') }}</ui-button>
        </div>
      </template>
    </div>
  </ui-window>
</template>

<style>
.props { flex: 1; min-height: 0; overflow-y: auto; display: flex; flex-direction: column; gap: 12px; padding: 12px; }
.props-window .ui-window-head .ui-icon { flex: none; }
.props-empty { color: var(--ui-ink-3); font-size: 13px; line-height: 1.45; }
.props-type { display: flex; flex-direction: column; gap: 2px; font-size: 12px; color: var(--ui-ink-2); }
.props-type b { font: 600 14px var(--ui-font); color: var(--ui-ink); }
.props-pos { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.props-sub { grid-column: 1 / -1; font: 600 12px var(--ui-font); color: var(--ui-ink-2); margin-bottom: -4px; }
.props-many { font-size: 13px; }
.props-actions { display: flex; flex-wrap: wrap; gap: 8px; }
</style>
