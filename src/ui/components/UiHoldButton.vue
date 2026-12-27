<!-- Botão de ação mantida: emite `press` ao apertar e `release` ao soltar, com
     mouse, toque e teclado (Espaço ou Enter). -->
<script setup>
import { onBeforeUnmount, ref, watch } from 'vue';
import { colorProp, tint } from '../color.js';

const props = defineProps({
  color: colorProp,
  active: Boolean,       // aparência de acionado
  allowRight: Boolean,   // aceita também o botão direito do mouse
  disabled: Boolean,
});
const emit = defineEmits(['press', 'release']);
const pointer = ref(null);
const key = ref(null);

function pointDown(ev) {
  if (ev.button !== 0 && !(ev.button === 2 && props.allowRight)) return;
  if (pointer.value !== null || key.value !== null) return;
  ev.currentTarget.focus();
  ev.currentTarget.setPointerCapture(ev.pointerId);
  pointer.value = ev.pointerId;
  emit('press', ev);
}
function pointUp(ev) {
  if (pointer.value !== ev.pointerId) return;
  pointer.value = null;
  emit('release');
}
function keyDown(ev) {
  if (ev.key !== ' ' && ev.key !== 'Enter') return;
  ev.preventDefault();
  if (key.value !== null || pointer.value !== null) return;
  key.value = ev.key;
  emit('press', ev);
}
function blur() {
  if (key.value === null) return;
  key.value = null;
  emit('release');
}
function keyUp(ev) { if (ev.key === key.value) blur(); }
function cancel() {
  if (key.value === null && pointer.value === null) return;
  key.value = null;
  pointer.value = null;
  emit('release');
}
/* desabilitado no meio do aperto: o botão deixa de receber o soltar */
watch(() => props.disabled, v => { if (v) cancel(); });
onBeforeUnmount(cancel);
</script>

<template>
  <button type="button" class="ui-btn ui-hold" v-bind="tint(color)" :class="active ? 'is-solid' : 'is-default'" :disabled="disabled"
    @pointerdown.prevent="pointDown" @pointerup="pointUp" @pointercancel="pointUp" @lostpointercapture="pointUp"
    @keydown="keyDown" @keyup="keyUp" @blur="blur" @contextmenu.prevent><slot /></button>
</template>

<style>
.ui-hold { touch-action: none; }
.ui-hold.ui-tinted.is-default { color: var(--ui-accent-text); }
</style>
