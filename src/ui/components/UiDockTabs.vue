<!-- Faixa de abas de um lado agrupado: uma aba por painel e, à direita, o menu.
     As abas mostram só o ícone (o nome fica na dica), para caber numa linha. -->
<script setup>
import UiDockMenu from './UiDockMenu.vue';
import UiIcon from './UiIcon.vue';

const props = defineProps({
  panels: { type: Array, required: true }, // [{ id, title, short, icon }]
  active: { type: String, required: true },
  side: { type: String, required: true },
});
const emit = defineEmits(['select', 'dock', 'hide', 'untab']);

function onKey(ev) {
  const step = { ArrowRight: 1, ArrowLeft: -1 }[ev.key];
  if (!step) return;
  ev.preventDefault();
  ev.stopPropagation();
  const n = props.panels.length;
  const i = (props.panels.findIndex(p => p.id === props.active) + step + n) % n;
  emit('select', props.panels[i].id);
  ev.currentTarget.children[i].focus();
}
</script>

<template>
  <div class="dock-tabs">
    <div class="dock-tab-list" role="tablist" @keydown="onKey">
      <button v-for="p in panels" :key="p.id" type="button" role="tab" class="dock-tab" :class="{ active: p.id === active }"
        :aria-selected="p.id === active" :tabindex="p.id === active ? 0 : -1" :title="p.title" :aria-label="p.title"
        @click="emit('select', p.id)">
        <ui-icon v-if="p.icon" :name="p.icon" /><span v-else>{{ p.short || p.title }}</span>
      </button>
    </div>
    <ui-dock-menu :side="side" tabbed @dock="emit('dock', $event)" @hide="emit('hide')" @untab="emit('untab')" />
  </div>
</template>

<style>
.dock-tabs {
  display: flex; align-items: stretch; flex: none; min-width: 0; padding: 2px 4px 0;
  border-bottom: 1px solid var(--ui-stroke);
}
.dock-tab-list { display: flex; flex-wrap: wrap; min-width: 0; flex: 1 1 auto; }
.dock-tab {
  position: relative; display: inline-flex; align-items: center; justify-content: center; gap: 6px; flex: none;
  height: 32px; margin: 0; padding: 0 12px; border: 0; border-radius: var(--ui-radius) var(--ui-radius) 0 0;
  background: transparent; color: var(--ui-ink-2); font: 600 13px var(--ui-font); white-space: nowrap; cursor: pointer;
  transition: background var(--ui-fast);
}
.dock-tab:hover { background: var(--ui-subtle-hover); color: var(--ui-ink); }
.dock-tab.active { color: var(--ui-ink); }
.dock-tab::after {
  content: ''; position: absolute; left: 50%; bottom: 0; width: 18px; height: 3px; border-radius: 2px 2px 0 0;
  background: var(--ui-accent); transform: translateX(-50%) scaleX(0); transition: transform var(--ui-fast);
}
.dock-tab.active::after { transform: translateX(-50%) scaleX(1); }
.dock-tab:focus { outline: none; }
.dock-tab:focus-visible { box-shadow: var(--ui-focus-inset); }
</style>
