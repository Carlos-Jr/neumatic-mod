<!-- Painéis encaixáveis. -->
<script setup>
import { ref, watch } from 'vue';
import { createDockLayout, loadDockLayout, saveDockLayout } from '../index.js';

const KEY = 'ui.demo.dock';
const panels = [
  { id: 'nav', title: 'Navegador', icon: 'list' },
  { id: 'pal', title: 'Instruções', icon: 'grid' },
  { id: 'io', title: 'E/S da simulação', short: 'E/S', icon: 'panel' },
];
const defaults = () => createDockLayout({
  panels: { nav: { side: 'left' }, pal: { side: 'right' }, io: { side: 'bottom' } },
  size: { left: 240, right: 240, bottom: 130 },
});
const layout = ref(loadDockLayout(KEY, defaults()));
watch(layout, v => saveDockLayout(KEY, v), { deep: true });
</script>

<template>
  <ui-card title="Painéis encaixáveis" flush>
    <template #actions><ui-button size="small" icon="restart" @click="layout = defaults()">Restaurar</ui-button></template>
    <div class="demo-dock">
      <ui-dock v-model:layout="layout" :panels="panels">
        <template #nav><p>Árvore do projeto.</p></template>
        <template #pal><p>Paleta de instruções.</p></template>
        <template #io><p>Entradas e saídas.</p></template>
        <div class="demo-center">Área central. Use o menu ⋯ de cada painel para mudar de lado ou agrupar.</div>
      </ui-dock>
    </div>
  </ui-card>
</template>

<style>
.demo-dock { display: flex; height: 420px; background: var(--ui-bg); }
.demo-dock .dock-body p { margin: 10px; font-size: 13px; }
.demo-center {
  display: flex; align-items: center; justify-content: center; padding: 16px; text-align: center; color: var(--ui-ink-2);
  background: var(--ui-card); border: 1px solid var(--ui-stroke); border-radius: var(--ui-radius-l);
}
</style>
