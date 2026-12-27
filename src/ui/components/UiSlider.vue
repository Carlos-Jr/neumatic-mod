<!-- Controle deslizante. -->
<script setup>
import { useAttrs } from 'vue';
import { colorProp, tint } from '../color.js';

const props = defineProps({
  modelValue: { type: Number, default: 0 },
  min: { type: Number, default: 0 },
  max: { type: Number, default: 100 },
  step: { type: Number, default: 1 },
  color: colorProp,
});
const emit = defineEmits(['update:modelValue']);
const attrs = useAttrs();
/* aria-label, title, disabled… também precisam invalidar o v-memo */
const attrsKey = () => JSON.stringify(attrs);
</script>

<template>
  <!-- min, max e step antes de value: o navegador limita o valor à faixa atual -->
  <input v-memo="[modelValue, min, max, step, color, attrsKey()]" type="range" class="ui-slider" v-bind="tint(color)"
    :min="props.min" :max="props.max" :step="props.step" :value="modelValue"
    @input="emit('update:modelValue', Number($event.target.value))" />
</template>

<style>
/* pegador redondo; a borda do pegador pinta o trilho dos dois lados */
.ui-slider {
  -webkit-appearance: none; appearance: none; width: 100%; height: 20px; margin: 0; overflow: hidden;
  background: transparent; border-radius: var(--ui-radius); cursor: pointer;
}
.ui-slider::-webkit-slider-runnable-track { height: 20px; background: none; }
.ui-slider::-webkit-slider-thumb {
  -webkit-appearance: none; appearance: none; width: 20px; height: 20px; box-sizing: border-box; border: 0; border-radius: 50%;
  background: radial-gradient(circle at center, var(--ui-accent) 0 4px, var(--ui-slider-knob) 4.5px 100%);
  box-shadow: inset 0 0 0 1px var(--ui-stroke-strong);
  border-image: linear-gradient(90deg, var(--ui-accent) 50%, var(--ui-stroke-strong) 0) 0 1 / calc(50% - 2px) 100vw / 0 calc(100vw + 2px);
}
.ui-slider::-moz-range-track { height: 4px; border-radius: 2px; background: var(--ui-stroke-strong); }
.ui-slider::-moz-range-progress { height: 4px; border-radius: 2px; background: var(--ui-accent); }
.ui-slider::-moz-range-thumb {
  width: 20px; height: 20px; box-sizing: border-box; border-radius: 50%; border: 1px solid var(--ui-stroke-strong);
  background: radial-gradient(circle at center, var(--ui-accent) 0 4px, var(--ui-slider-knob) 4.5px 100%);
}
.ui-slider { --ui-slider-knob: #ffffff; }
[data-theme="dark"] .ui-slider { --ui-slider-knob: #454b54; }
.ui-slider:focus { outline: none; }
.ui-slider:focus-visible { box-shadow: var(--ui-focus); }
.ui-slider:disabled { opacity: .45; cursor: not-allowed; }
</style>
