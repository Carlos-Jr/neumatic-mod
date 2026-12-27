<!-- Vitrine da biblioteca: todos os componentes, nos dois temas. -->
<script setup>
import { computed } from 'vue';
import { useTheme } from '../index.js';
import DemoActions from './DemoActions.vue';
import DemoBars from './DemoBars.vue';
import DemoData from './DemoData.vue';
import DemoDock from './DemoDock.vue';
import DemoFields from './DemoFields.vue';
import DemoOverlays from './DemoOverlays.vue';

const { accent, setAccent } = useTheme();
const accents = ['#005fb8', '#7c3aed', '#c2185b', '#0f766e', '#b45309', 'darkslategray'];
const picker = computed(() => (/^#[0-9a-f]{6}$/i.test(accent.value) ? accent.value : '#005fb8'));
</script>

<template>
  <main class="demo">
    <header class="demo-top">
      <h1>Biblioteca de interface</h1>
      <ui-theme-switch full />
      <div class="demo-row" role="group" aria-label="Cor de destaque">
        <span>Destaque</span>
        <ui-button size="small" :active="!accent" @click="setAccent('')">Padrão</ui-button>
        <button v-for="c in accents" :key="c" type="button" class="demo-swatch" :style="{ background: c }" :title="c"
          :aria-label="c" :aria-pressed="accent === c" @click="setAccent(c)"></button>
        <input type="color" :value="picker" aria-label="Outra cor" title="Outra cor" @input="setAccent($event.target.value)" />
      </div>
    </header>

    <demo-actions />
    <demo-fields />
    <demo-bars />
    <demo-data />
    <demo-dock />
    <demo-overlays />

    <ui-dialog-host />
    <ui-toast-host :bottom="12" />
  </main>
</template>

<style>
body { margin: 0; }
.demo { max-width: 1100px; margin: 0 auto; padding: 20px; display: flex; flex-direction: column; gap: 16px; }
.demo-top { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 24px; }
.demo-top h1 { margin: 0 auto 0 0; font: 600 24px var(--ui-font-display); }
.demo-top .ui-seg { width: 320px; }
.demo-row { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.demo-col { display: flex; flex-direction: column; gap: 12px; }
.demo-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 14px; align-items: start; }
.demo-label { min-width: 72px; font: 400 12px var(--ui-font-mono); color: var(--ui-ink-3); }
.demo-swatch { width: 24px; height: 24px; padding: 0; border: 2px solid var(--ui-card); border-radius: 50%; cursor: pointer; box-shadow: 0 0 0 1px var(--ui-stroke-strong); }
.demo-swatch[aria-pressed="true"] { box-shadow: 0 0 0 2px var(--ui-ink); }
</style>
