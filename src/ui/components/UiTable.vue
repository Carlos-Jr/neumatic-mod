<!-- Tabela de dados com cabeçalho fixo na rolagem.

       <ui-table :columns="[{ key, label, width, align, mono, title }]" :rows="lista" row-key="name"
         :selected="atual" @row-dblclick="editar">
         <template #name="{ row }"><b>{{ row.name }}</b></template>
         <template #empty>Nada por aqui.</template>
       </ui-table> -->
<script setup>
import { colorProp, tint } from '../color.js';

const props = defineProps({
  columns: { type: Array, required: true },
  rows: { type: Array, required: true },
  rowKey: { type: [String, Function], default: 'id' },
  selected: { type: [String, Number], default: null }, // chave da linha em destaque
  rowClass: { type: [String, Function], default: '' }, // classe da linha, ou função (row) => classe
  label: { type: String, default: '' },
  color: colorProp,
});
const emit = defineEmits(['row-click', 'row-dblclick']);

const key = (row, i) => (typeof props.rowKey === 'function' ? props.rowKey(row) : row[props.rowKey] ?? i);
const cell = c => ({ class: [c.class, { 'is-mono': c.mono }], style: c.align ? { textAlign: c.align } : undefined });
const size = w => (typeof w === 'number' ? w + 'px' : w);
</script>

<template>
  <table class="ui-table" v-bind="tint(color)" :aria-label="label || undefined">
    <colgroup><col v-for="c in columns" :key="c.key" :style="{ width: size(c.width) }" /></colgroup>
    <thead>
      <tr><th v-for="c in columns" :key="c.key" scope="col" v-bind="cell(c)" :title="c.title">{{ c.label }}</th></tr>
    </thead>
    <tbody>
      <tr v-for="(row, i) in rows" :key="key(row, i)" :class="[typeof rowClass === 'function' ? rowClass(row) : rowClass, { 'is-selected': selected !== null && key(row, i) === selected }]"
        :aria-current="selected !== null && key(row, i) === selected ? 'true' : undefined"
        @click="emit('row-click', row)" @dblclick="emit('row-dblclick', row)">
        <td v-for="c in columns" :key="c.key" v-bind="cell(c)"><slot :name="c.key" :row="row" :index="i">{{ row[c.key] }}</slot></td>
      </tr>
      <tr v-if="!rows.length && $slots.empty" class="is-empty"><td :colspan="columns.length"><slot name="empty" /></td></tr>
    </tbody>
  </table>
</template>

<style>
.ui-table {
  width: 100%; table-layout: fixed; border-collapse: separate; border-spacing: 0;
  background: var(--ui-card); color: var(--ui-ink); font: 400 13px var(--ui-font);
}
.ui-table th {
  position: sticky; top: 0; z-index: 1; height: 32px; padding: 0 8px; text-align: left; white-space: nowrap;
  overflow: hidden; text-overflow: ellipsis; font: 600 12px var(--ui-font); color: var(--ui-ink-2);
  background: var(--ui-base); border-bottom: 1px solid var(--ui-stroke);
}
.ui-table td {
  height: 36px; padding: 0 8px; border-bottom: 1px solid var(--ui-stroke); background: var(--ui-card);
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.ui-table tbody tr:last-child td { border-bottom: 0; }
.ui-table th:first-child, .ui-table td:first-child { padding-left: 16px; }
.ui-table .is-mono { font-family: var(--ui-font-mono); font-size: 12px; font-variant-numeric: tabular-nums; }
.ui-table th.is-mono { font-family: var(--ui-font); }
/* realce por cima da célula opaca, sem afetar o cabeçalho fixo */
.ui-table tbody tr:not(.is-empty):hover td { background-image: linear-gradient(var(--ui-subtle-hover), var(--ui-subtle-hover)); }
.ui-table tbody tr.is-selected td { background-color: var(--ui-accent-soft); background-image: none; }
.ui-table tr.is-empty td { height: auto; padding: 28px 16px; text-align: center; white-space: normal; color: var(--ui-ink-3); }
</style>
