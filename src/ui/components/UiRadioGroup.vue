<!-- Escolha única. `options`: textos ou { value, label, disabled }. -->
<script setup>
import { computed, useId } from 'vue';
import { colorProp, tint } from '../color.js';

const props = defineProps({
  options: { type: Array, required: true },
  label: { type: String, default: '' },
  color: colorProp,
  inline: Boolean,
});
const model = defineModel({ type: [String, Number], default: '' });
const name = useId();
const list = computed(() => props.options.map(o => (typeof o === 'object' ? o : { value: o, label: String(o) })));
</script>

<template>
  <div class="ui-radios" role="radiogroup" v-bind="tint(color)" :class="{ 'is-inline': inline }" :aria-label="label || undefined">
    <label v-for="o in list" :key="o.value" class="ui-check" :class="{ 'is-disabled': o.disabled }">
      <input v-model="model" type="radio" :name="name" :value="o.value" :disabled="o.disabled" /><span>{{ o.label }}</span>
    </label>
  </div>
</template>

<style>
.ui-radios { display: flex; flex-direction: column; }
.ui-radios.is-inline { flex-flow: row wrap; gap: 0 16px; }
</style>
