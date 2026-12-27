<!-- Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
     Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
     GPL-3.0-or-later: veja LICENSE. -->
<script setup>
import { computed, ref, shallowRef } from 'vue';
import { t } from '@/i18n/index.js';
import { editor } from '@/editor/index.js';

defineEmits(['close']);
const input = ref(null);
const files = shallowRef([]);
const result = shallowRef(null);

function choose(ev) {
  files.value = [...ev.target.files];
  result.value = null;
}
async function run() {
  result.value = await editor.comparison.run(files.value);
}

/* três tabelas: corrompidos, do professor e componentes repetidos */
const sections = computed(() => {
  const r = result.value;
  if (!r) return [];
  return [
    { title: 'compareCorrupted', key: 'name',
      columns: [{ key: 'name', label: t('colFile') }, { key: 'note', label: '' }],
      rows: r.corrupted.map(name => ({ name, note: t('corruptedRow') })) },
    { title: 'compareTeacher', key: 'name',
      columns: [{ key: 'name', label: t('colFile') }, { key: 'count', label: t('colCount'), width: 140, mono: true }],
      rows: r.teacher },
    { title: 'compareShared', key: 'stamp',
      columns: [{ key: 'stamp', label: t('colStamp'), width: 220, mono: true }, { key: 'files', label: t('colFiles') }],
      rows: r.shared.map(s => ({ stamp: s.stamp, files: s.files.join(', ') })) },
  ];
});
</script>

<template>

  <ui-dialog class="compare" :title="t('compareWindowTitle')" icon="split" :width="680" @close="$emit('close')">
    <div class="cmp-pick">
      <input ref="input" type="file" multiple accept=".txt,text/plain" hidden @change="choose" />
      <ui-button icon="folder-open" @click="input.click()">{{ t('compareChoose') }}</ui-button>
      <span>{{ files.length ? files.length + ' ' + t('compareCount') : t('compareNone') }}</span>
    </div>
    <section v-for="s in sections" :key="s.title">
      <h3>{{ t(s.title) }}</h3>
      <div class="cmp-table">
        <ui-table :columns="s.columns" :rows="s.rows" :row-key="s.key">
          <template #empty>{{ t('emptyRows') }}</template>
        </ui-table>
      </div>
    </section>
    <template #footer>
      <ui-button @click="$emit('close')">{{ t('compareCloseBtn') }}</ui-button>
      <ui-button variant="solid" :disabled="!files.length" @click="run">{{ t('compareBtn') }}</ui-button>
    </template>
  </ui-dialog>
</template>

<style>
.cmp-pick { display: flex; align-items: center; gap: 12px; color: var(--ui-ink-2); font-size: 13px; }
.compare h3 { margin: 16px 0 6px; font: 600 13px var(--ui-font); }
.cmp-table { border: 1px solid var(--ui-stroke); border-radius: var(--ui-radius); overflow: hidden; }
.compare .ui-table tr.is-empty td { padding: 10px; }
</style>
