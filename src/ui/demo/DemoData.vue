<!-- Tabela e cartões. -->
<script setup>
import { ref } from 'vue';
import { toast } from '../index.js';

const columns = [
  { key: 'name', label: 'Nome', width: 120 },
  { key: 'addr', label: 'Endereço', width: 110, mono: true },
  { key: 'desc', label: 'Descrição' },
  { key: 'init', label: 'Inicial', width: 70, align: 'right', mono: true },
  { key: 'act', label: '', width: 80, align: 'right' },
];
const rows = [
  { name: 'Liga', addr: '%I0.0', desc: 'Botão de partida', init: 0 },
  { name: 'Motor', addr: '%Q0.0', desc: 'Motor da esteira, com uma descrição longa que não cabe na coluna e termina em reticências', init: 0 },
  { name: 'Caixas', addr: '%MW2', desc: 'Contagem de caixas', init: 12 },
];
const selected = ref('Motor');
</script>

<template>
  <ui-card title="Tabela" flush>
    <ui-table :columns="columns" :rows="rows" row-key="name" :selected="selected" label="Variáveis"
      @row-click="selected = $event.name" @row-dblclick="toast('Editar ' + $event.name)">
      <template #name="{ row }"><b>{{ row.name }}</b></template>
      <template #act="{ row }">
        <ui-icon-button size="small" icon="edit" :label="'Editar ' + row.name" />
        <ui-icon-button size="small" icon="trash" color="danger" :label="'Excluir ' + row.name" />
      </template>
    </ui-table>
    <ui-table :columns="columns" :rows="[]">
      <template #empty>Nenhuma variável encontrada.</template>
    </ui-table>
  </ui-card>
  <div class="demo-grid">
    <ui-card v-for="c in ['', 'success', 'danger', 'teal']" :key="c" :title="c || 'sem cor'" :color="c">
      <template #actions><ui-icon-button size="small" icon="more" label="Opções" /></template>
      Conteúdo do cartão.
    </ui-card>
  </div>
</template>
