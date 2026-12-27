<!-- Barra de ferramentas: uma linha que rola na horizontal quando não cabe. -->
<script setup>
import { colorProp, tint } from '../color.js';

defineProps({ color: colorProp, label: { type: String, default: '' } });
</script>

<template>
  <div class="ui-toolbar" role="toolbar" v-bind="tint(color)" :aria-label="label || undefined"><slot /></div>
</template>

<style>
.ui-toolbar {
  display: flex; align-items: center; gap: 2px; flex: none; min-width: 0; height: 40px; padding: 0 8px;
  background: var(--ui-bg); color: var(--ui-ink); overflow-x: auto; overflow-y: hidden;
}
</style>
