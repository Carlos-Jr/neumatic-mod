<script setup>
import { useAttrs } from 'vue';
import { colorProp, tint } from '../color.js';

defineOptions({ inheritAttrs: false });

defineProps({ label: { type: String, default: '' }, color: colorProp, disabled: Boolean });
const model = defineModel({ type: Boolean, default: false });
const attrs = useAttrs();
/* class e style ficam no rótulo; o resto (aria-label, name…) vai à caixa */
const rootAttrs = () => ({ class: attrs.class, style: attrs.style });
const inputAttrs = () => Object.fromEntries(Object.entries(attrs).filter(([k]) => k !== 'class' && k !== 'style'));
</script>

<template>
  <label class="ui-check" v-bind="tint(color)" :style="rootAttrs().style" :class="[rootAttrs().class, { 'is-disabled': disabled }]">
    <input v-model="model" type="checkbox" v-bind="inputAttrs()" :disabled="disabled" /><span><slot>{{ label }}</slot></span>
  </label>
</template>

<style>
.ui-check { display: inline-flex; align-items: center; gap: 8px; min-height: 28px; font: 400 14px var(--ui-font); color: var(--ui-ink); cursor: pointer; }
.ui-check input { width: 18px; height: 18px; margin: 0; flex: none; accent-color: var(--ui-accent); cursor: inherit; }
.ui-check input:focus-visible { outline: none; box-shadow: var(--ui-focus); border-radius: var(--ui-radius); }
.ui-check input[type="radio"]:focus-visible { border-radius: 50%; }
.ui-check.is-disabled { color: var(--ui-ink-off); cursor: not-allowed; }
</style>
