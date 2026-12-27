<!-- Barras: menus, ferramentas, abas de documento e abas. -->
<script setup>
import { ref } from 'vue';
import { toast } from '../index.js';
import { SAMPLE_COLORS } from './colors.js';

const menus = [
  { id: 'file', label: 'Arquivo', items: [
    { label: 'Novo…', icon: 'file-plus' },
    { label: 'Salvar', icon: 'save', shortcut: 'Ctrl+S' },
    { sep: true },
    { header: 'Recentes' },
    { label: 'Envase', icon: 'folder-open' },
  ] },
  { id: 'view', label: 'Exibir', items: [
    { label: 'Painéis', icon: 'panel', items: [{ label: 'Navegador', checked: true }, { label: 'E/S', checked: false }] },
    { label: 'Desabilitado', disabled: true },
    { label: 'Excluir tudo', icon: 'trash', color: 'danger' },
  ] },
];
const running = ref(false);
const panel = ref(true);
let count = 1;
const docs = ref([{ key: 1, label: 'Envase', icon: 'factory' }, { key: 2, label: 'Semáforo', icon: 'factory' }]);
const doc = ref(0);
const tab = ref('vars');
const pick = item => toast(item.label);
function add() {
  docs.value.push({ key: ++count + 1, label: 'Projeto ' + count, icon: 'factory' });
  doc.value = docs.value.length - 1;
}
function close(i) {
  docs.value.splice(i, 1);
  doc.value = Math.max(0, Math.min(doc.value, docs.value.length - 1));
}
</script>

<template>
  <ui-card title="Barras e abas">
    <div class="demo-col">
      <ui-menu-bar :menus="menus" style="height: 34px" @select="pick" />
      <ui-toolbar label="Ferramentas">
        <ui-tool-button icon="file-plus" title="Novo projeto" />
        <ui-tool-button icon="save" title="Salvar" />
        <ui-tool-button icon="undo" title="Desfazer" disabled />
        <ui-tool-sep />
        <ui-tool-button icon="tags" label="Variáveis" collapse />
        <ui-tool-button icon="check" label="Verificar" color="danger" color-text count="2" />
        <ui-tool-button icon="warning" label="Avisos" count="3" />
        <ui-tool-sep />
        <ui-tool-group label="Simulação">
          <ui-tool-button icon="play" label="Iniciar" color="success" :disabled="running" @click="running = true" />
          <ui-tool-button icon="pause" title="Pausar" :disabled="!running" />
          <ui-tool-button icon="stop" title="Parar" color="danger" :disabled="!running" @click="running = false" />
        </ui-tool-group>
        <ui-tool-button icon="panel" label="E/S" :active="panel" @click="panel = !panel" />
      </ui-toolbar>
      <div class="demo-row">
        <span class="demo-label">cores</span>
        <ui-tool-button v-for="c in SAMPLE_COLORS" :key="c" icon="play" :label="c" :color="c" color-text />
      </div>
      <div>
        <ui-doc-tabs v-model="doc" :tabs="docs" add-title="Novo projeto" close-title="Fechar este projeto" @add="add"
          @close="close" @rename="i => (docs[i].label += ' *')" />
        <div class="demo-doc">{{ docs[doc]?.label || 'Nenhum documento' }}</div>
      </div>
      <ui-tabs v-for="c in ['accent', 'danger', '#7c3aed']" :key="c" v-model="tab" :color="c"
        :tabs="[{ id: 'vars', label: 'Variáveis', icon: 'tags', badge: 8 }, { id: 'tmr', label: 'Timers', icon: 'clock' }, { id: 'cnt', label: 'Contadores', icon: 'list' }]" />
    </div>
  </ui-card>
</template>

<style>
.demo-doc { padding: 16px; background: var(--ui-card); border: 1px solid var(--ui-stroke); border-radius: 0 var(--ui-radius-l) var(--ui-radius-l); }
</style>
