<script setup>
import { computed } from 'vue';
import { colorProp, tint } from '../color.js';

const props = defineProps({ value: { type: Number, default: 0 }, max: { type: Number, default: 100 }, color: colorProp, label: { type: String, default: '' } });
const pct = computed(() => (props.max > 0 ? Math.max(0, Math.min(100, (props.value / props.max) * 100)) : 0));
</script>

<template>
  <div class="ui-progress" role="progressbar" v-bind="tint(color)" :aria-label="label || undefined" aria-valuemin="0" :aria-valuemax="max" :aria-valuenow="value">
    <div :style="{ width: pct + '%' }"></div>
  </div>
</template>

<style>
.ui-progress { height: 6px; background: var(--ui-stroke); border-radius: 999px; overflow: hidden; }
.ui-progress > div { height: 100%; background: var(--ui-accent); border-radius: inherit; transition: width .1s linear; }
</style>
