<!-- Lista suspensa nativa. `options`: textos/números ou { value, label, disabled }.

     As opções só são reescritas quando mudam de fato: dentro de uma tela que
     se redesenha o tempo todo, reescrevê-las faz a lista aberta piscar. -->
<script setup>
import { computed, nextTick, ref, useAttrs } from 'vue';
import { colorProp, tint } from '../color.js';

const props = defineProps({
  modelValue: { type: [String, Number, null], default: '' },
  options: { type: Array, required: true },
  placeholder: { type: String, default: '' }, // opção vazia no topo
  color: colorProp,
  size: { type: String, default: 'medium' },
  mono: Boolean,
  invalid: Boolean,
});
const emit = defineEmits(['update:modelValue']);
const el = ref(null);
const attrs = useAttrs();
/* aria-label, title, disabled… também precisam invalidar o v-memo */
const attrsKey = () => JSON.stringify(attrs);

const list = computed(() => {
  const l = props.options.map(o => (o !== null && typeof o === 'object' ? o : { value: o, label: String(o) }));
  return props.placeholder ? [{ value: '', label: props.placeholder }, ...l] : l;
});
const index = computed(() => list.value.findIndex(o => o.value === props.modelValue));
const signature = computed(() => JSON.stringify(list.value.map(o => [o.value, o.label, !!o.disabled])));

async function onChange(ev) {
  emit('update:modelValue', list.value[ev.target.selectedIndex].value);
  // escolha recusada por quem usa: volta a mostrar o valor que está valendo
  await nextTick();
  if (el.value && el.value.selectedIndex !== index.value) el.value.selectedIndex = index.value;
}
defineExpose({ focus: () => el.value.focus() });
</script>

<template>
  <select ref="el" v-memo="[index, signature, color, size, mono, invalid, attrsKey()]" class="ui-control ui-select"
    v-bind="tint(color)" :class="{ 'is-small': size === 'small', 'is-mono': mono, 'is-invalid': invalid }" @change="onChange">
    <option v-if="index < 0" value="" selected hidden></option>
    <option v-for="(o, i) in list" :key="o.value" :value="o.value" :selected="i === index" :disabled="o.disabled">{{ o.label }}</option>
  </select>
</template>

<style>
.ui-select { cursor: pointer; }
.ui-select option { background: var(--ui-card); color: var(--ui-ink); }
</style>
