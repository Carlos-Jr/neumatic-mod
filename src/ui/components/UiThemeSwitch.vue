<!-- Botão claro/escuro. Com `full`, mostra claro, escuro e automático. -->
<script setup>
import { computed } from 'vue';
import { useTheme } from '../theme.js';
import UiIconButton from './UiIconButton.vue';
import UiSegmented from './UiSegmented.vue';

defineProps({ full: Boolean });
const { mode, isDark, setMode, toggle } = useTheme();
const model = computed({ get: () => mode.value, set: setMode });
const options = [
  { value: 'light', label: 'Claro', icon: 'sun' },
  { value: 'dark', label: 'Escuro', icon: 'moon' },
  { value: 'auto', label: 'Automático', icon: 'contrast', title: 'Segue o tema do sistema' },
];
</script>

<template>
  <ui-segmented v-if="full" v-model="model" :options="options" label="Tema" />
  <ui-icon-button v-else :icon="isDark ? 'sun' : 'moon'" :label="isDark ? 'Mudar para o modo claro' : 'Mudar para o modo escuro'" @click="toggle" />
</template>
