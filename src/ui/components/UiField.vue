<!-- Rótulo de um campo, com dica ou erro embaixo. -->
<script setup>
import { ref } from 'vue';

defineProps({
  label: { type: String, default: '' },
  hint: { type: String, default: '' },
  error: { type: String, default: '' },
});
const root = ref(null);

/* com botões dentro (segmentos, chave), clicar no texto não pode apertar o
   primeiro deles */
function onClick(ev) {
  if (root.value.control?.tagName === 'BUTTON' && !ev.target.closest('button, input, select, textarea, a')) ev.preventDefault();
}
</script>

<template>
  <label ref="root" class="ui-field" @click="onClick">
    <span v-if="label">{{ label }}</span>
    <slot />
    <small v-if="error" class="ui-field-error" role="alert">{{ error }}</small>
    <small v-else-if="hint">{{ hint }}</small>
  </label>
</template>

<style>
.ui-field { display: flex; flex-direction: column; gap: 3px; min-width: 0; font: 400 12px/1.35 var(--ui-font); color: var(--ui-ink-2); }
.ui-field small { font-size: 12px; color: var(--ui-ink-3); }
.ui-field .ui-field-error { color: var(--ui-danger); }
</style>
