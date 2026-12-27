<!-- Botão só com ícone. `label` é obrigatório: vira a dica e o nome acessível. -->
<script setup>
import { colorProp, tint } from '../color.js';
import UiIcon from './UiIcon.vue';

defineProps({
  icon: { type: String, required: true },
  label: { type: String, required: true },
  title: { type: String, default: '' },      // dica diferente do nome
  color: colorProp,                          // cor ao passar o mouse
  size: { type: String, default: 'medium' }, // small | medium
  iconSize: { type: [Number, String], default: 16 },
  active: Boolean,
  disabled: Boolean,
});
</script>

<template>
  <button type="button" class="ui-icon-btn" v-bind="tint(color)" :class="['is-' + size, { 'is-active': active }]"
    :title="title || label" :aria-label="label" :disabled="disabled"><ui-icon :name="icon" :size="iconSize" /></button>
</template>

<style>
.ui-icon-btn {
  display: inline-flex; align-items: center; justify-content: center; flex: none;
  min-width: 28px; min-height: 28px; margin: 0; padding: 0 4px; border: 0; border-radius: var(--ui-radius);
  background: transparent; color: var(--ui-ink-2); cursor: pointer; transition: background var(--ui-fast);
}
.ui-icon-btn.is-small { min-width: 24px; min-height: 22px; padding: 0 3px; }
.ui-icon-btn:hover { background: var(--ui-subtle-hover); color: var(--ui-ink); }
.ui-icon-btn.ui-tinted:hover { background: var(--ui-accent-soft); color: var(--ui-accent-text); }
.ui-icon-btn:active { background: var(--ui-subtle-press); }
.ui-icon-btn.is-active { background: var(--ui-accent); color: var(--ui-on-accent); }
.ui-icon-btn.is-active:hover { background: var(--ui-accent-hover); }
.ui-icon-btn:focus { outline: none; }
.ui-icon-btn:focus-visible { box-shadow: var(--ui-focus-inset); }
.ui-icon-btn:disabled { color: var(--ui-ink-off); background: transparent; cursor: default; }
</style>
