<!-- Diálogo modal. Mostre com v-if e feche em @close:

       <ui-dialog v-if="aberto" title="Título" icon="info" @close="aberto = false">
         conteúdo
         <template #footer>botões</template>
       </ui-dialog>

     Esc e clique fora fecham; o foco entra ao abrir, fica preso no diálogo e
     volta para onde estava ao fechar. -->
<script>
import { shallowReactive } from 'vue';

const stack = shallowReactive([]);
/* Há algum diálogo aberto? Útil para ignorar atalhos da página. */
export function hasOpenDialog() { return stack.length > 0; }
</script>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { colorProp, tint } from '../color.js';
import UiIcon from './UiIcon.vue';
import UiIconButton from './UiIconButton.vue';

const props = defineProps({
  title: { type: String, default: '' },
  icon: { type: String, default: '' },
  width: { type: [Number, String], default: 460 },
  height: { type: [Number, String], default: '' },
  color: colorProp,
  closable: { type: Boolean, default: true }, // botão ×
  flush: Boolean,                             // corpo sem margem nem rolagem próprias
  z: { type: Number, default: 200 },
});
const emit = defineEmits(['close']);
const box = ref(null);
const me = {};
let back = null;
const px = v => (typeof v === 'number' ? v + 'px' : v || undefined);

function onKey(ev) {
  if (stack[stack.length - 1] !== me) return;
  // Esc já usado por um controle de dentro não fecha o diálogo
  if (ev.key === 'Escape') { if (!ev.defaultPrevented) { ev.preventDefault(); emit('close'); } return; }
  if (ev.key !== 'Tab') return;
  const items = [...box.value.querySelectorAll('a[href], button, input, select, textarea, video, [tabindex="0"]')]
    .filter(e => !e.disabled && e.tabIndex >= 0 && e.offsetParent);
  if (!items.length) return;
  const first = items[0], last = items[items.length - 1];
  if (!box.value.contains(document.activeElement)) { ev.preventDefault(); first.focus(); }
  else if (ev.shiftKey && (document.activeElement === first || document.activeElement === box.value)) { ev.preventDefault(); last.focus(); }
  else if (!ev.shiftKey && document.activeElement === last) { ev.preventDefault(); first.focus(); }
}
onMounted(() => {
  back = document.activeElement;
  stack.push(me);
  window.addEventListener('keydown', onKey);
  const auto = box.value.querySelector('[autofocus]');
  if (auto) { auto.focus(); if (auto.select) auto.select(); }
  else if (!box.value.contains(document.activeElement)) box.value.focus();
});
onBeforeUnmount(() => {
  stack.splice(stack.indexOf(me), 1);
  window.removeEventListener('keydown', onKey);
  if (back && back.isConnected && back !== document.body) back.focus({ preventScroll: true });
});
</script>

<template>
  <div class="ui-dialog-back" :style="{ zIndex: props.z }" @mousedown.self="emit('close')">
    <div ref="box" class="ui-dialog" role="dialog" aria-modal="true" tabindex="-1" :aria-label="title" :class="tint(color).class"
      :style="[tint(color).style, { width: px(width), height: px(height) }]">
      <header class="ui-dialog-head">
        <h2><ui-icon v-if="icon" :name="icon" /><slot name="title">{{ title }}</slot></h2>
        <ui-icon-button v-if="closable" icon="close" label="Fechar" title="Fechar (Esc)" @click="emit('close')" />
      </header>
      <slot v-if="flush" />
      <div v-else-if="$slots.default" class="ui-dialog-body"><slot /></div>
      <footer v-if="$slots.footer" class="ui-dialog-foot"><slot name="footer" /></footer>
    </div>
  </div>
</template>

<style>
.ui-dialog-back {
  position: fixed; inset: 0; padding: 24px; display: flex; align-items: center; justify-content: center;
  background: var(--ui-smoke);
}
.ui-dialog {
  max-width: 100%; max-height: 100%; display: flex; flex-direction: column; overflow: hidden;
  background: var(--ui-card); color: var(--ui-ink); font: 400 14px/1.4 var(--ui-font);
  border: 1px solid var(--ui-stroke-flyout); border-radius: var(--ui-radius-l); box-shadow: var(--ui-shadow-dialog);
  animation: ui-dialog-in var(--ui-normal) both;
}
.ui-dialog:focus { outline: none; }
@keyframes ui-dialog-in { from { opacity: 0; transform: scale(.97); } to { opacity: 1; transform: none; } }
.ui-dialog-head { flex: none; display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 20px 24px 12px; }
.ui-dialog-head h2 { display: flex; align-items: center; gap: 8px; min-width: 0; margin: 0; overflow-wrap: anywhere; font: 600 20px/28px var(--ui-font-display); }
.ui-dialog-head h2 .ui-icon { color: var(--ui-ink-2); }
.ui-dialog.ui-tinted > .ui-dialog-head h2 .ui-icon { color: var(--ui-accent-text); }
.ui-dialog-body { padding: 4px 24px 20px; overflow-y: auto; min-height: 0; }
.ui-dialog-foot {
  flex: none; display: flex; justify-content: flex-end; align-items: center; flex-wrap: wrap; gap: 8px;
  padding: 16px 24px; border-top: 1px solid var(--ui-stroke); background: var(--ui-base);
}
.ui-dialog-foot .ui-btn { min-width: 96px; }
.ui-dialog-foot .is-start { margin-right: auto; }
</style>
