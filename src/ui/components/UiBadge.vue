<!-- Selo curto: estado, contagem, categoria. -->
<script setup>
import { colorProp, tint } from '../color.js';

defineProps({ color: colorProp, solid: Boolean });
</script>

<template>
  <span class="ui-badge" v-bind="tint(color)" :class="{ 'is-solid': solid }"><slot /></span>
</template>

<style>
.ui-badge {
  display: inline-flex; align-items: center; gap: 5px; flex: none; min-width: 18px; justify-content: center;
  padding: 1px 9px; border-radius: 999px; font: 600 12px/1.4 var(--ui-font); white-space: nowrap;
  background: var(--ui-accent-soft); color: var(--ui-accent-text);
}
.ui-badge.is-solid { background: var(--ui-accent); color: var(--ui-on-accent); }
</style>
