<!-- Campos de formulário. -->
<script setup>
import { ref } from 'vue';
import { SAMPLE_COLORS } from './colors.js';

const name = ref('Esteira');
const qty = ref(10);
const type = ref('BOOL');
const picked = ref('M1');
const flag = ref(true);
const sw = ref(true);
const level = ref(60);
const unit = ref('s');
const size = ref('m');
const variables = ref([
  { value: 'I0.0', hint: 'Botão liga', tag: 'Entrada' },
  { value: 'I0.1', hint: 'Botão desliga', tag: 'Entrada' },
  { value: 'Q0.0', hint: 'Motor da esteira', tag: 'Saída' },
  { value: 'M1', hint: 'Selo de partida', tag: 'Booleana' },
  { value: 'T0', hint: 'Atraso de envase', tag: 'Timer' },
]);
function create(value, close) {
  variables.value.push({ value, hint: 'Criada agora', tag: 'Booleana' });
  picked.value = value;
  close();
}
</script>

<template>
  <ui-card title="Campos">
    <div class="demo-col">
      <div class="demo-grid">
        <ui-field label="Texto" hint="Nome do projeto"><ui-input v-model="name" /></ui-field>
        <ui-field label="Busca"><ui-input icon="search" placeholder="Procurar…" /></ui-field>
        <ui-field label="Inválido" error="Nome já usado."><ui-input model-value="M1" invalid mono /></ui-field>
        <ui-field label="Desabilitado"><ui-input model-value="fixo" disabled /></ui-field>
        <ui-field label="Número"><ui-number v-model="qty" /></ui-field>
        <ui-field label="Seleção"><ui-select v-model="type" :options="['BOOL', 'INT', 'REAL']" aria-label="Tipo" /></ui-field>
        <ui-field label="Variável (combobox)">
          <ui-combobox v-model="picked" :items="variables" icon="tags" mono empty-text="Nenhuma variável." placeholder="Busque ou crie">
            <template #create="{ text, close }">
              <ui-button variant="subtle" block icon="plus" @click="create(text, close)">Criar {{ text }}</ui-button>
            </template>
          </ui-combobox>
        </ui-field>
        <ui-field label="Controle deslizante"><ui-slider v-model="level" aria-label="Nível" /></ui-field>
        <ui-field label="Unidade">
          <ui-segmented v-model="unit" :options="[{ value: 'ms', label: 'ms' }, { value: 's', label: 's' }, { value: 'min', label: 'min' }]" />
        </ui-field>
        <ui-radio-group v-model="size" label="Tamanho" inline :options="[{ value: 'p', label: 'P' }, { value: 'm', label: 'M' }, { value: 'g', label: 'G', disabled: true }]" />
      </div>
      <div v-for="c in SAMPLE_COLORS" :key="c" class="demo-row">
        <span class="demo-label">{{ c }}</span>
        <ui-checkbox v-model="flag" :color="c" label="Caixa" />
        <ui-switch v-model="sw" :color="c">Chave</ui-switch>
        <ui-slider v-model="level" :color="c" style="width: 160px" aria-label="Nível" />
        <ui-segmented v-model="unit" :color="c" :options="['ms', 's', 'min']" />
        <ui-input model-value="Foque aqui" :color="c" />
        <ui-progress :value="level" :color="c" style="width: 140px" />
      </div>
    </div>
  </ui-card>
</template>
