<!-- Abas. `tabs`: [{ id, label, icon, title, badge }]. O conteúdo fica com quem usa. -->
<script setup>
import { colorProp, tint } from '../color.js';
import UiIcon from './UiIcon.vue';

const props = defineProps({
  tabs: { type: Array, required: true },
  color: colorProp,
  label: { type: String, default: '' },
  compact: Boolean, // só os ícones; o nome fica na dica
});
const model = defineModel({ type: [String, Number], default: '' });

function onKey(ev) {
  const step = { ArrowRight: 1, ArrowLeft: -1 }[ev.key];
  if (!step) return;
  ev.preventDefault();
  ev.stopPropagation();
  const n = props.tabs.length;
  const i = (props.tabs.findIndex(t => t.id === model.value) + step + n) % n;
  model.value = props.tabs[i].id;
  ev.currentTarget.children[i].focus();
}
</script>

<template>
  <div class="ui-tabs" role="tablist" v-bind="tint(color)" :aria-label="label || undefined" @keydown="onKey">
    <button v-for="(t, i) in tabs" :key="t.id" type="button" role="tab" class="ui-tab" :class="{ 'is-active': model === t.id }"
      :aria-selected="model === t.id" :aria-label="compact ? t.label : undefined" :tabindex="model === t.id || (i === 0 && !tabs.some(x => x.id === model)) ? 0 : -1"
      :title="t.title || (compact ? t.label : undefined)" @click="model = t.id">
      <ui-icon v-if="t.icon" :name="t.icon" /><span v-if="!compact || !t.icon">{{ t.label }}</span>
      <span v-if="t.badge !== undefined" class="ui-tab-badge">{{ t.badge }}</span>
    </button>
  </div>
</template>

<style>
.ui-tabs { display: flex; flex-wrap: wrap; min-width: 0; }
.ui-tab {
  position: relative; display: inline-flex; align-items: center; justify-content: center; gap: 6px; flex: none;
  height: 32px; margin: 0; padding: 0 12px; border: 0; border-radius: var(--ui-radius) var(--ui-radius) 0 0;
  background: transparent; color: var(--ui-ink-2); font: 600 13px var(--ui-font); white-space: nowrap; cursor: pointer;
  transition: background var(--ui-fast);
}
.ui-tab:hover { background: var(--ui-subtle-hover); color: var(--ui-ink); }
.ui-tab.is-active { color: var(--ui-ink); }
.ui-tab::after {
  content: ''; position: absolute; left: 50%; bottom: 0; width: 18px; height: 3px; border-radius: 2px 2px 0 0;
  background: var(--ui-accent); transform: translateX(-50%) scaleX(0); transition: transform var(--ui-fast);
}
.ui-tab.is-active::after { transform: translateX(-50%) scaleX(1); }
.ui-tab:focus { outline: none; }
.ui-tab:focus-visible { box-shadow: var(--ui-focus-inset); }
.ui-tab-badge { font: 400 11px var(--ui-font-mono); color: var(--ui-ink-3); }
</style>
