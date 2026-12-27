<!-- Diálogos, avisos, janela flutuante e menu solto. -->
<script setup>
import { ref } from 'vue';
import { dialogs, toast } from '../index.js';
import { SAMPLE_COLORS } from './colors.js';

const dialog = ref(null);
const windowOpen = ref(false);
const rect = ref({ x: 120, y: 120, w: 420, h: 260 });
const menu = ref(null);
const variable = ref('');
const items = [
  { label: 'Editar', icon: 'edit', shortcut: 'Enter' },
  { label: 'Mover para', icon: 'arrow-right', items: [{ label: 'Degrau 1' }, { label: 'Degrau 2' }] },
  { sep: true },
  { label: 'Excluir', icon: 'trash', color: 'danger', shortcut: 'Del' },
];

async function confirm() {
  const ok = await dialogs.confirm({ title: 'Excluir o degrau?', message: 'Esta ação pode ser desfeita.', ok: 'Excluir', color: 'danger' });
  toast(ok ? 'Excluído.' : 'Nada mudou.', { color: ok ? 'success' : 'warning' });
}
async function prompt() {
  const name = await dialogs.prompt({ title: 'Renomear', label: 'Nome', value: 'Envase', ok: 'Renomear' });
  if (name) toast('Novo nome: ' + name);
}
</script>

<template>
  <ui-card title="Diálogos, avisos, janela e menu">
    <div class="demo-col">
      <div class="demo-row">
        <ui-button @click="confirm">Confirmar</ui-button>
        <ui-button @click="prompt">Perguntar</ui-button>
        <ui-button @click="windowOpen = true">Janela</ui-button>
        <ui-button @click="menu = { x: $event.clientX, y: $event.clientY }" @contextmenu.prevent="menu = { x: $event.clientX, y: $event.clientY }">Menu solto</ui-button>
      </div>
      <div v-for="c in SAMPLE_COLORS" :key="c" class="demo-row">
        <span class="demo-label">{{ c }}</span>
        <ui-button size="small" @click="dialog = c">Diálogo</ui-button>
        <ui-button size="small" @click="toast('Aviso em ' + c, { color: c })">Aviso</ui-button>
      </div>
    </div>
  </ui-card>

  <ui-dialog v-if="dialog" title="Parâmetros" icon="settings" :color="dialog" @close="dialog = null">
    <div class="demo-col">
      <ui-field label="Variável">
        <ui-combobox v-model="variable" :items="[{ value: 'M0' }, { value: 'M1' }, { value: 'M2' }, { value: 'M3' }]" />
      </ui-field>
      <ui-field label="Opção"><ui-checkbox label="Lembrar" /></ui-field>
    </div>
    <template #footer>
      <ui-button class="is-start" variant="link">Ajuda</ui-button>
      <ui-button @click="dialog = null">Cancelar</ui-button>
      <ui-button variant="solid" @click="dialog = null">Aplicar</ui-button>
    </template>
  </ui-dialog>

  <ui-window v-if="windowOpen" v-model:rect="rect" title="Planta simulada" color="teal" @close="windowOpen = false">
    <template #icon><ui-icon name="factory" /></template>
    <template #status><ui-badge color="success">Rodando</ui-badge></template>
    <template #actions><ui-icon-button icon="reset-plant" label="Reiniciar a planta" /></template>
    <div style="flex: 1; padding: 16px; overflow: auto">Arraste pelo título e redimensione pelo canto.</div>
  </ui-window>

  <ui-popup-menu v-if="menu" :items="items" :x="menu.x" :y="menu.y" @close="menu = null" @select="toast($event.label)" />
</template>
