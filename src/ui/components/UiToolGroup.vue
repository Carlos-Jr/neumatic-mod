<!-- Botões da barra unidos num só contorno (comandos relacionados). -->
<script setup>
import { colorProp, tint } from '../color.js';

defineProps({ color: colorProp, label: { type: String, default: '' } });
</script>

<template>
  <div class="ui-tool-group" role="group" v-bind="tint(color)" :aria-label="label || undefined"><slot /></div>
</template>

<style>
.ui-tool-group {
  display: flex; flex: none; align-self: center; overflow: hidden; background: var(--ui-control);
  border: 1px solid var(--ui-stroke-control); border-bottom-color: var(--ui-stroke-bottom); border-radius: var(--ui-radius);
}
.ui-tool-group > .ui-tool { height: 30px; border-radius: 0; }
.ui-tool-group > .ui-tool + .ui-tool { border-left: 1px solid var(--ui-stroke); }
.ui-tool-group > .ui-tool:hover:not(:disabled):not(.is-active) { background: var(--ui-control-hover); }
.ui-tool-group > .ui-tool:active:not(:disabled):not(.is-active) { background: var(--ui-control-press); }
.ui-tool-group > .ui-tool:disabled { background: var(--ui-control-off); }
</style>
