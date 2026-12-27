<!-- Aviso dentro da página ou de um diálogo. -->
<script setup>
import { computed } from 'vue';
import { colorProp, tint } from '../color.js';
import UiIcon from './UiIcon.vue';

const props = defineProps({ color: { ...colorProp, default: 'warning' }, icon: { type: String, default: '' } });
const name = computed(() => props.icon || { success: 'success', danger: 'error', warning: 'warning' }[props.color] || 'info');
</script>

<template>
  <div class="ui-alert" v-bind="tint(color)"><ui-icon :name="name" /><div><slot /></div></div>
</template>

<style>
.ui-alert {
  display: flex; gap: 8px; align-items: flex-start; padding: 8px 12px; background: var(--ui-accent-soft); color: var(--ui-ink);
  border: 1px solid var(--ui-stroke); border-radius: var(--ui-radius); font: 400 13px/1.4 var(--ui-font);
}
.ui-alert > .ui-icon { color: var(--ui-accent-text); margin-top: 1px; }
.ui-alert > div { min-width: 0; }
</style>
