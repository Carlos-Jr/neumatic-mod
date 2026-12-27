<!-- Botão ⋯ de um painel: mudar de lado, agrupar em abas, separar ou ocultar. -->
<script setup>
import { computed, ref } from 'vue';
import { DOCK_SIDES } from '../dock.js';
import UiIconButton from './UiIconButton.vue';
import UiPopupMenu from './UiPopupMenu.vue';

const props = defineProps({
  side: { type: String, required: true },
  canTab: Boolean, // mostra "Agrupar em abas"
  tabbed: Boolean, // mostra "Separar os painéis"
});
const emit = defineEmits(['dock', 'hide', 'tabify', 'untab']);
const pos = ref(null);

const items = computed(() => [
  ...(props.canTab ? [{ label: 'Agrupar em abas', icon: 'tabs', action: 'tabify' }] : []),
  ...(props.tabbed ? [{ label: 'Separar os painéis', icon: 'split', action: 'untab' }] : []),
  ...(props.canTab || props.tabbed ? [{ sep: true }] : []),
  ...DOCK_SIDES.map(s => ({ label: s.label, icon: s.icon, checked: props.side === s.id, action: 'dock', side: s.id })),
  { sep: true },
  { label: 'Ocultar painel', icon: 'close', color: 'danger', action: 'hide' },
]);

function toggle(ev) {
  if (pos.value) { pos.value = null; return; }
  const r = ev.currentTarget.getBoundingClientRect();
  pos.value = { x: r.right - 224, y: r.bottom + 4 };
}
function pick(item) {
  if (item.action === 'dock') emit('dock', item.side);
  else emit(item.action);
}
</script>

<template>
  <span class="dock-menu">
    <!-- o mousedown para aqui: senão o menu fecha e o clique o reabre -->
    <ui-icon-button icon="more" size="small" label="Opções do painel"
      title="Opções do painel: mudar de lado, agrupar em abas ou ocultar" aria-haspopup="menu" :aria-expanded="!!pos"
      @mousedown.stop @click="toggle" />
    <ui-popup-menu v-if="pos" :items="items" :x="pos.x" :y="pos.y" @select="pick" @close="pos = null" />
  </span>
</template>

<style>
.dock-menu { flex: none; margin-left: auto; display: inline-flex; align-items: center; }
.dock-menu .ui-menu { width: 224px; font-weight: 400; }
</style>
