<!-- Botão da barra de ferramentas: ícone, texto opcional e contador. Com
     `color`, o ícone ganha a cor; `color-text` pinta também o texto.
     `collapse` esconde o texto em telas estreitas. -->
<script setup>
import { colorProp, tint } from '../color.js';
import UiIcon from './UiIcon.vue';

defineProps({
  icon: { type: String, default: '' },
  label: { type: String, default: '' },
  title: { type: String, default: '' },
  color: colorProp,
  colorText: Boolean,
  active: Boolean,
  disabled: Boolean,
  count: { type: [Number, String], default: '' }, // 0 ou vazio: sem contador
  collapse: Boolean,
});
</script>

<template>
  <button type="button" class="ui-tool" v-bind="tint(color)"
    :class="{ 'has-label': label || $slots.default, 'is-active': active, 'is-color-text': colorText, 'is-collapsible': collapse }"
    :title="title || undefined" :aria-label="(!label && !$slots.default) || collapse ? label || title || undefined : undefined"
    :aria-pressed="active || undefined" :disabled="disabled">
    <ui-icon v-if="icon" :name="icon" />
    <span v-if="label" class="ui-tool-label">{{ label }}</span>
    <slot />
    <span v-if="count" class="ui-tool-count">{{ count }}</span>
  </button>
</template>

<style>
.ui-tool {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px; flex: none;
  min-width: 32px; height: 32px; margin: 0; padding: 0 7px; border: 0; border-radius: var(--ui-radius);
  background: transparent; color: var(--ui-ink); font: 400 13px var(--ui-font); white-space: nowrap; cursor: pointer;
  transition: background var(--ui-fast);
}
.ui-tool.has-label { padding: 0 9px; }
.ui-tool:hover:not(:disabled) { background: var(--ui-subtle-hover); }
.ui-tool:active:not(:disabled) { background: var(--ui-subtle-press); }
.ui-tool:disabled { color: var(--ui-ink-off); cursor: default; }
.ui-tool.is-active, .ui-tool.is-active:hover:not(:disabled) { background: var(--ui-accent); color: var(--ui-on-accent); }
.ui-tool:focus { outline: none; }
.ui-tool:focus-visible { box-shadow: var(--ui-focus-inset); }
.ui-tool.ui-tinted:not(:disabled):not(.is-active) .ui-icon { color: var(--ui-accent-text); }
.ui-tool.ui-tinted.is-color-text:not(:disabled):not(.is-active) { color: var(--ui-accent-text); }
.ui-tool-count {
  min-width: 18px; padding: 0 6px; border-radius: 999px; font: 600 11px/1.45 var(--ui-font-mono); text-align: center;
  background: var(--ui-warning-soft); color: var(--ui-warning);
}
.ui-tool.ui-tinted .ui-tool-count { background: var(--ui-accent); color: var(--ui-on-accent); }

@media (max-width: 1150px) {
  .ui-tool.is-collapsible .ui-tool-label { display: none; }
}
</style>
