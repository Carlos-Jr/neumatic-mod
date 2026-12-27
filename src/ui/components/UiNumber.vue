<!-- Campo numérico.

     Normal: v-model acompanha a digitação. Com `lazy`, o valor só muda com
     Enter ou ao sair do campo, e o que está sendo digitado não é trocado
     mesmo que o valor mude por fora (dados ao vivo). -->
<script setup>
import { ref } from 'vue';
import { colorProp, tint } from '../color.js';

const props = defineProps({
  modelValue: { type: [Number, String], default: 0 },
  color: colorProp,
  size: { type: String, default: 'medium' },
  lazy: Boolean,
});
const emit = defineEmits(['update:modelValue']);
const draft = ref(null);

function onInput(ev) {
  draft.value = ev.target.value;
  const n = parseFloat(ev.target.value);
  if (!props.lazy) emit('update:modelValue', Number.isNaN(n) ? '' : n);
}
function onChange(ev) {
  const n = parseFloat(ev.target.value);
  draft.value = null;
  if (props.lazy && !Number.isNaN(n)) emit('update:modelValue', n);
}
</script>

<template>
  <input type="number" class="ui-control ui-number is-mono" v-bind="tint(color)" :class="{ 'is-small': size === 'small' }"
    :value="draft === null ? modelValue : draft" @input="onInput" @change="onChange" @blur="draft = null" />
</template>

<style>
.ui-number { font-variant-numeric: tabular-nums; }
</style>
