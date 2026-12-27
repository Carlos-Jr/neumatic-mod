<!-- Chave liga/desliga. Com conteúdo no slot, a linha inteira é clicável. -->
<script setup>
import { colorProp, tint } from '../color.js';

defineProps({ color: colorProp, disabled: Boolean });
const model = defineModel({ type: Boolean, default: false });
</script>

<template>
  <button type="button" class="ui-switch" role="switch" v-bind="tint(color)" :class="{ 'has-text': $slots.default }"
    :aria-checked="model" :disabled="disabled" @click="model = !model">
    <slot />
    <span class="ui-switch-track" :class="{ 'is-on': model }"><span class="ui-switch-knob"></span></span>
  </button>
</template>

<style>
.ui-switch {
  display: inline-flex; align-items: center; gap: 8px; margin: 0; padding: 0; border: 0; border-radius: 10px;
  background: none; color: var(--ui-ink); font: 400 14px var(--ui-font); text-align: left; cursor: pointer;
}
.ui-switch.has-text { border-radius: var(--ui-radius); }
.ui-switch-track {
  position: relative; display: block; width: 40px; height: 20px; border-radius: 10px; flex: none;
  border: 1px solid var(--ui-stroke-strong); transition: background var(--ui-fast), border-color var(--ui-fast);
}
.ui-switch-knob {
  position: absolute; top: 50%; left: 3px; width: 12px; height: 12px; border-radius: 50%;
  background: var(--ui-ink-2); transform: translate(0, -50%);
  transition: transform var(--ui-normal), width var(--ui-fast), height var(--ui-fast), left var(--ui-fast), background var(--ui-fast);
}
.ui-switch-track:hover .ui-switch-knob { width: 14px; height: 14px; left: 2px; }
.ui-switch-track.is-on { background: var(--ui-accent); border-color: var(--ui-accent); }
.ui-switch-track.is-on .ui-switch-knob { background: var(--ui-on-accent); transform: translate(20px, -50%); }
.ui-switch:focus { outline: none; }
.ui-switch:focus-visible { box-shadow: var(--ui-focus); }
.ui-switch:disabled { color: var(--ui-ink-off); cursor: not-allowed; }
.ui-switch:disabled .ui-switch-track { opacity: .45; }
</style>
