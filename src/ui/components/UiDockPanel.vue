<!-- Um painel do <ui-dock>: cabeçalho com título e menu, e o corpo com rolagem.
     Em abas (`headless`) o cabeçalho é a faixa de abas. -->
<script setup>
import UiDockMenu from './UiDockMenu.vue';
import UiIcon from './UiIcon.vue';

defineProps({
  title: { type: String, required: true },
  icon: { type: String, default: 'list' },
  side: { type: String, required: true },
  headless: Boolean,
  canTab: Boolean, // há outro painel no mesmo lado
});
defineEmits(['dock', 'hide', 'tabify']);
</script>

<template>
  <section class="ui-dock-panel" :aria-label="title">
    <header v-if="!headless" class="dock-head">
      <ui-icon :name="icon" />
      <span class="dock-title">{{ title }}</span>
      <ui-dock-menu :side="side" :can-tab="canTab" @dock="$emit('dock', $event)" @hide="$emit('hide')" @tabify="$emit('tabify')" />
    </header>
    <div class="dock-body"><slot /></div>
  </section>
</template>

<style>
.ui-dock-panel { flex: 1 1 0; min-height: 0; min-width: 0; display: flex; flex-direction: column; }
.dock-head {
  display: flex; align-items: center; gap: 7px; flex: none; min-height: 32px; padding: 0 4px 0 10px;
  font: 600 14px var(--ui-font); color: var(--ui-ink); border-bottom: 1px solid var(--ui-stroke);
}
.dock-title { flex: 1 0 auto; white-space: nowrap; }
.dock-body { flex: 1; min-height: 0; overflow: auto; }
</style>
