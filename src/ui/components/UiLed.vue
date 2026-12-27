<!-- Indicador luminoso. -->
<script setup>
import { colorProp, tint } from '../color.js';

defineProps({ on: Boolean, color: { ...colorProp, default: 'var(--ui-success-bright)' }, size: { type: Number, default: 14 } });
</script>

<template>
  <span class="ui-led" v-bind="tint(color)" :class="{ 'is-on': on }"><i :style="{ width: size + 'px', height: size + 'px' }"></i></span>
</template>

<style>
.ui-led { display: inline-flex; flex: none; }
.ui-led i { border-radius: 50%; background: var(--ui-control-off); border: 1px solid var(--ui-stroke-strong); }
.ui-led.is-on i { background: var(--ui-accent); border-color: color-mix(in srgb, var(--ui-accent) 75%, #000000); }
</style>
