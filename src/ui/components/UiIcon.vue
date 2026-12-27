<script setup>
import { computed } from 'vue';
import { ICONS } from '../icons.js';

const props = defineProps({
  name: { type: String, required: true },
  size: { type: [Number, String], default: 16 },
});
const icon = computed(() => ICONS[props.name] || ICONS.info);
const grid = computed(() => (Array.isArray(icon.value) ? icon.value[0] : 16));
const d = computed(() => (Array.isArray(icon.value) ? icon.value[1] : icon.value));
</script>

<template>
  <svg class="ui-icon" :width="size" :height="size" :viewBox="`0 0 ${grid} ${grid}`" fill="currentColor" aria-hidden="true"><path :d="d" /></svg>
</template>

<style>
.ui-icon { flex: none; display: inline-block; vertical-align: middle; }
</style>
