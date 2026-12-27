<!-- Botões, selos, indicadores e avisos, em várias cores. -->
<script setup>
import { ref } from 'vue';
import { SAMPLE_COLORS } from './colors.js';

const held = ref('');
const on = ref(false);
</script>

<template>
  <ui-card title="Botões, selos e indicadores">
    <div class="demo-col">
      <div v-for="c in SAMPLE_COLORS" :key="c" class="demo-row">
        <span class="demo-label">{{ c }}</span>
        <ui-button :color="c" variant="solid" icon="play">Solid</ui-button>
        <ui-button :color="c" variant="outline">Outline</ui-button>
        <ui-button :color="c" variant="subtle" icon="settings">Subtle</ui-button>
        <ui-button :color="c" variant="link">Link</ui-button>
        <ui-icon-button :color="c" icon="edit" label="Editar" />
        <ui-icon-button :color="c" icon="edit" label="Editar ligado" active />
        <ui-badge :color="c">Selo</ui-badge>
        <ui-badge :color="c" solid>12</ui-badge>
        <ui-led :color="c" on />
        <ui-hold-button :color="c" :active="held === c" @press="held = c" @release="held = ''">Segure</ui-hold-button>
      </div>
      <div class="demo-row">
        <span class="demo-label">estados</span>
        <ui-button>Padrão</ui-button>
        <ui-button size="small">Pequeno</ui-button>
        <ui-button :active="on" @click="on = !on">Alternar</ui-button>
        <ui-button loading>Carregando</ui-button>
        <ui-button disabled>Desabilitado</ui-button>
        <ui-button variant="solid" disabled>Desabilitado</ui-button>
        <ui-button icon-end="chevron-down">Menu</ui-button>
        <ui-icon-button icon="trash" label="Excluir" color="danger" />
        <ui-led />
        <ui-kbd>Ctrl+S</ui-kbd>
      </div>
      <div class="demo-grid">
        <ui-alert color="success">Programa sem erros.</ui-alert>
        <ui-alert>Há uma saída sem uso.</ui-alert>
        <ui-alert color="danger">Falta a bobina no degrau 3.</ui-alert>
        <ui-alert color="#7c3aed">Aviso com cor própria.</ui-alert>
      </div>
    </div>
  </ui-card>
</template>
