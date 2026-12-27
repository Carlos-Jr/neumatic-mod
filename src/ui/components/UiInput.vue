<!-- Campo de texto; com `icon`, ganha um ícone à esquerda (ex.: busca). -->
<script setup>
import { ref } from 'vue';
import { colorProp, tint } from '../color.js';
import UiIcon from './UiIcon.vue';

defineOptions({ inheritAttrs: false });
defineProps({
  color: colorProp,
  icon: { type: String, default: '' },
  size: { type: String, default: 'medium' },
  mono: Boolean,
  invalid: Boolean,
});
const model = defineModel({ type: [String, Number], default: '' });
const input = ref(null);
defineExpose({
  input,
  focus: () => input.value.focus(),
  select: () => input.value.select(),
});
</script>

<template>
  <span class="ui-input" v-bind="tint(color)" :class="{ 'has-icon': icon }">
    <ui-icon v-if="icon" :name="icon" />
    <input ref="input" v-model="model" type="text" v-bind="$attrs" class="ui-control"
      :class="{ 'is-small': size === 'small', 'is-mono': mono, 'is-invalid': invalid }" :aria-invalid="invalid || undefined" />
  </span>
</template>

<style>
.ui-input { position: relative; display: block; min-width: 0; }
.ui-input .ui-icon { position: absolute; left: 9px; top: 50%; transform: translateY(-50%); color: var(--ui-ink-3); pointer-events: none; }
.ui-input.has-icon .ui-control { padding-left: 32px; }
</style>
