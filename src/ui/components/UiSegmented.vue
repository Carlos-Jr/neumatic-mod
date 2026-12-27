<!-- Escolha rápida em segmentos. `options`: textos/números ou { value, label, icon, title }. -->
<script setup>
import { computed } from 'vue';
import { colorProp, tint } from '../color.js';
import UiIcon from './UiIcon.vue';

const props = defineProps({ options: { type: Array, required: true }, color: colorProp, label: { type: String, default: '' } });
const model = defineModel({ type: [String, Number], default: '' });
const list = computed(() => props.options.map(o => (typeof o === 'object' ? o : { value: o, label: String(o) })));
</script>

<template>
  <div class="ui-seg" role="group" v-bind="tint(color)" :aria-label="label || undefined">
    <button v-for="o in list" :key="o.value" type="button" :class="{ 'is-active': model === o.value }"
      :aria-pressed="model === o.value" :title="o.title" @click="model = o.value">
      <ui-icon v-if="o.icon" :name="o.icon" /><span v-if="o.label">{{ o.label }}</span></button>
  </div>
</template>

<style>
.ui-seg { display: flex; gap: 2px; padding: 2px; background: var(--ui-base); border: 1px solid var(--ui-stroke); border-radius: var(--ui-radius); }
.ui-seg button {
  flex: 1; position: relative; display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  height: 28px; margin: 0; padding: 0 8px; border: 0; border-radius: var(--ui-radius-s); background: transparent;
  color: var(--ui-ink-2); font: 400 12px var(--ui-font); white-space: nowrap; cursor: pointer; transition: background var(--ui-fast);
}
.ui-seg button:hover { background: var(--ui-subtle-hover); }
.ui-seg button.is-active { background: var(--ui-card); color: var(--ui-ink); font-weight: 600; box-shadow: var(--ui-shadow-card); }
.ui-seg button.is-active::after {
  content: ""; position: absolute; left: 50%; bottom: 2px; transform: translateX(-50%);
  width: 18px; height: 3px; border-radius: 2px; background: var(--ui-accent);
}
.ui-seg button:focus { outline: none; }
.ui-seg button:focus-visible { z-index: 1; box-shadow: var(--ui-focus); }
</style>
