<!-- Cartão. Slots: padrão, `actions` (no cabeçalho). -->
<script setup>
import { colorProp, tint } from '../color.js';

defineProps({ title: { type: String, default: '' }, color: colorProp, flush: Boolean });
</script>

<template>
  <section class="ui-card" v-bind="tint(color)">
    <header v-if="title || $slots.actions" class="ui-card-head"><span>{{ title }}</span><slot name="actions" /></header>
    <div class="ui-card-body" :class="{ 'is-flush': flush }"><slot /></div>
  </section>
</template>

<style>
.ui-card { background: var(--ui-card); color: var(--ui-ink); border: 1px solid var(--ui-stroke); border-radius: var(--ui-radius-l); overflow: hidden; }
.ui-card.ui-tinted { border-top: 3px solid var(--ui-accent); }
.ui-card-head {
  display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 3px 9px;
  font: 600 13px var(--ui-font); background: var(--ui-layer); border-bottom: 1px solid var(--ui-stroke);
}
.ui-card-body { padding: 12px; }
.ui-card-body.is-flush { padding: 0; }
</style>
