<!-- Botão. Com `color` e sem `variant`, vem preenchido com a cor. -->
<script setup>
import { computed } from 'vue';
import { colorProp, tint } from '../color.js';
import UiIcon from './UiIcon.vue';

const props = defineProps({
  color: colorProp,
  variant: { type: String, default: '' },   // default | solid | outline | subtle | link
  size: { type: String, default: 'medium' }, // small | medium
  icon: { type: String, default: '' },
  iconEnd: { type: String, default: '' },
  active: Boolean,                           // ligado (alternância)
  loading: Boolean,
  disabled: Boolean,
  block: Boolean,
  href: { type: String, default: '' },
  type: { type: String, default: 'button' },
});
const kind = computed(() => props.variant || (props.color ? 'solid' : 'default'));
</script>

<template>
  <component :is="href ? 'a' : 'button'" class="ui-btn" v-bind="tint(color)" :href="disabled || loading ? undefined : href || undefined"
    :type="href ? undefined : type" :disabled="href ? undefined : disabled || loading" :aria-busy="loading || undefined" :aria-disabled="(href && (disabled || loading)) || undefined"
    :class="['is-' + kind, 'is-' + size, { 'is-active': active, 'is-block': block }]">
    <span v-if="loading" class="ui-btn-spin" aria-hidden="true"></span>
    <ui-icon v-else-if="icon" :name="icon" />
    <slot />
    <ui-icon v-if="iconEnd" :name="iconEnd" :size="12" />
  </component>
</template>

<style>
.ui-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px; flex: none;
  height: 32px; margin: 0; padding: 0 14px; border: 1px solid var(--ui-stroke-control);
  border-bottom-color: var(--ui-stroke-bottom); border-radius: var(--ui-radius);
  background: var(--ui-control); color: var(--ui-ink); cursor: pointer; white-space: nowrap;
  font: 400 14px var(--ui-font); text-decoration: none; transition: background var(--ui-fast);
}
.ui-btn.is-small { height: 26px; padding: 0 10px; font-size: 12px; }
.ui-btn.is-block { display: flex; width: 100%; }
.ui-btn:hover { background: var(--ui-control-hover); }
.ui-btn:active { background: var(--ui-control-press); color: var(--ui-ink-2); }
.ui-btn:focus { outline: none; }
.ui-btn:focus-visible { box-shadow: var(--ui-focus); }

.ui-btn.is-solid, .ui-btn.is-active { background: var(--ui-accent); color: var(--ui-on-accent); border-color: transparent; }
.ui-btn.is-solid:hover, .ui-btn.is-active:hover { background: var(--ui-accent-hover); }
.ui-btn.is-solid:active, .ui-btn.is-active:active { background: var(--ui-accent-press); }

.ui-btn.is-outline { border-color: var(--ui-accent); color: var(--ui-accent-text); }
.ui-btn.is-outline:hover, .ui-btn.is-outline:active { background: var(--ui-accent-soft); }

.ui-btn.is-subtle:not(.is-active) { background: transparent; border-color: transparent; }
.ui-btn.is-subtle.ui-tinted:not(.is-active) { color: var(--ui-accent-text); }
.ui-btn.is-subtle:not(.is-active):hover { background: var(--ui-subtle-hover); }
.ui-btn.is-subtle:not(.is-active):active { background: var(--ui-subtle-press); }

.ui-btn.is-link { height: auto; padding: 0; border: 0; background: none; color: var(--ui-accent-text); font-weight: 600; }
.ui-btn.is-link:hover { text-decoration: underline; }

.ui-btn:disabled { color: var(--ui-ink-off); background: var(--ui-control-off); border-color: var(--ui-stroke); cursor: not-allowed; }
.ui-btn.is-subtle:disabled, .ui-btn.is-link:disabled { background: transparent; border-color: transparent; }

.ui-btn-spin {
  width: 14px; height: 14px; flex: none; border: 2px solid currentColor; border-right-color: transparent;
  border-radius: 50%; animation: ui-spin .8s linear infinite;
}
@keyframes ui-spin { to { transform: rotate(360deg); } }
</style>
