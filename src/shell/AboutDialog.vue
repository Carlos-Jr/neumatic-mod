<!-- Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
     Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
     GPL-3.0-or-later: veja LICENSE. -->
<script setup>
import { t } from '@/i18n/index.js';
defineEmits(['close']);
</script>

<template>

  <ui-dialog class="about" title="neumatic-mod v2.7" icon="info" :width="560" @close="$emit('close')">
    <p>
      Este é um fork do <strong>Picuino Pneumatic Simulator</strong> com melhorias
      e novas funcionalidades desenvolvidas por
      <a href="https://github.com/Carlos-Jr" target="_blank">Carlos Jr</a>.
    </p>
    <p>
      Funcionalidades adicionadas nesta versão: seleção múltipla, arrastar grupos,
      copiar/colar, desfazer/refazer (Ctrl+Z / Ctrl+Y), pan e zoom do canvas,
      grade de fundo configurável, atalhos de teclado ampliados (T, C, E),
      diagrama trajeto-passo dos cilindros em tempo real e melhorias gerais
      de usabilidade.
    </p>
    <p><strong>Repositório deste fork:</strong>{{ ' ' }}
      <a href="https://github.com/Carlos-Jr" target="_blank">github.com/Carlos-Jr</a>
    </p>
    <hr />
    <p><strong>Projeto original:</strong>{{ ' ' }}
      <a href="https://www.picuino.com/neumatic/index.html" target="_blank">Picuino Pneumatic Simulator</a>
      por Carlos Félix Pardo Martín.
    </p>
    <p><strong>Código-fonte original:</strong>{{ ' ' }}
      <a href="https://github.com/picuino/neumatic/" target="_blank">github.com/picuino/neumatic</a>
    </p>
    <p><strong>Tutoriais:</strong>{{ ' ' }}
      <a href="https://www.picuino.com/en/mecan-neumatic-index.html" target="_blank">Pneumatics (en)</a> ·
      <a href="https://www.picuino.com/es/mecan-neumatic-index.html" target="_blank">Neumática (es)</a>
    </p>
    <p>
      Este programa é software livre, distribuído sob os termos da
      <a href="https://www.gnu.org/licenses/gpl-3.0.html" target="_blank">GNU GPL v3</a>.
    </p>
    <template #footer><ui-button variant="solid" @click="$emit('close')">{{ t('aboutCloseBtn') }}</ui-button></template>
  </ui-dialog>
</template>

<style>
.about .ui-dialog-body p { margin: 0 0 10px; line-height: 1.5; }
.about .ui-dialog-body a { color: var(--ui-accent-text); }
.about .ui-dialog-body hr { border: 0; border-top: 1px solid var(--ui-stroke); margin: 14px 0; }
</style>
