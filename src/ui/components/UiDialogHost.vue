<!-- Desenha as perguntas de dialogs.confirm() e dialogs.prompt(). -->
<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { currentDialog as d } from '../dialogs.js';
import UiButton from './UiButton.vue';
import UiDialog from './UiDialog.vue';
import UiField from './UiField.vue';
import UiInput from './UiInput.vue';

const value = ref('');
const ok = ref(null);
const input = ref(null);
const paragraphs = computed(() => (d.value && d.value.message ? String(d.value.message).split(/\n\s*\n/) : []));

watch(d, async v => {
  if (!v) return;
  value.value = v.value || '';
  await nextTick();
  if (v.kind === 'prompt') { input.value.focus(); input.value.select(); }
  else ok.value.$el.focus();
});

function done(yes) {
  const q = d.value;
  if (!q) return;
  const text = String(value.value).trim();
  if (yes && q.kind === 'prompt' && !text) return;
  d.value = null;
  if (q.kind === 'prompt') q.resolve(yes ? text : null);
  else q.resolve(yes);
}
/* captura: responde antes dos atalhos da página */
function onKey(ev) {
  if (!d.value || ev.key !== 'Enter') return;
  ev.preventDefault();
  ev.stopImmediatePropagation();
  done(!document.activeElement?.closest('[data-cancel]'));
}
onMounted(() => window.addEventListener('keydown', onKey, true));
onBeforeUnmount(() => window.removeEventListener('keydown', onKey, true));
</script>

<template>
  <ui-dialog v-if="d" class="ui-ask" :title="d.title" :color="d.color" :width="440" :closable="false" :z="700"
    :icon="d.icon || (d.color === 'danger' ? 'trash' : d.kind === 'prompt' ? 'edit' : 'help')" @close="done(false)">
    <template v-if="paragraphs.length || d.kind === 'prompt'" #default>
      <p v-for="(p, i) in paragraphs" :key="i">{{ p }}</p>
      <ui-field v-if="d.kind === 'prompt'" :label="d.label">
        <ui-input ref="input" v-model="value" :placeholder="d.placeholder || ''" spellcheck="false" />
      </ui-field>
    </template>
    <template #footer>
      <ui-button data-cancel @click="done(false)">{{ d.cancel }}</ui-button>
      <ui-button ref="ok" variant="solid" @click="done(true)">{{ d.ok }}</ui-button>
    </template>
  </ui-dialog>
</template>

<style>
.ui-ask .ui-dialog-body p { margin: 0 0 8px; line-height: 1.5; }
.ui-ask .ui-dialog-body p:last-child { margin: 0; }
.ui-ask .ui-dialog-foot .ui-btn { flex: 1 1 0; min-width: 0; }
</style>
