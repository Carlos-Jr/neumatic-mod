<!-- Menu solto na tela, no ponto (x, y): menu de contexto ou de um botão. Fica
     dentro da janela, na camada superior da página (popover), e emite `close`
     ao clicar fora, com Esc ou Tab. -->
<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import UiMenu from './UiMenu.vue';

const props = defineProps({ items: { type: Array, required: true }, x: { type: Number, required: true }, y: { type: Number, required: true } });
const emit = defineEmits(['select', 'close']);
const root = ref(null);
const pos = ref({ left: props.x, top: props.y });
let back = null;

function place() {
  const r = root.value.getBoundingClientRect();
  pos.value = {
    left: Math.max(8, Math.min(props.x, window.innerWidth - r.width - 8)),
    top: Math.max(8, Math.min(props.y, window.innerHeight - r.height - 8)),
  };
}
function down(ev) { if (!root.value.contains(ev.target)) emit('close'); }
/* captura: o Esc fecha só o menu, não o diálogo que estiver atrás */
function key(ev) {
  if (ev.key !== 'Escape' && ev.key !== 'Tab') return;
  ev.preventDefault();
  ev.stopPropagation();
  emit('close');
}
watch(() => [props.x, props.y], () => nextTick(place));
onMounted(() => {
  back = document.activeElement;
  root.value.showPopover();
  place();
  root.value.querySelector('.ui-menu').focus({ preventScroll: true });
  window.addEventListener('mousedown', down);
  window.addEventListener('keydown', key, true);
});
onBeforeUnmount(() => {
  window.removeEventListener('mousedown', down);
  window.removeEventListener('keydown', key, true);
  if (root.value.contains(document.activeElement) && back?.isConnected) back.focus({ preventScroll: true });
});
</script>

<template>
  <div ref="root" class="ui-popup" popover="manual" :style="{ left: pos.left + 'px', top: pos.top + 'px' }" @contextmenu.prevent>
    <ui-menu :items="items" @select="emit('close'); emit('select', $event)" />
  </div>
</template>

<style>
.ui-popup {
  position: fixed; inset: auto; margin: 0; padding: 0; border: 0; overflow: visible;
  background: transparent; color: var(--ui-ink); z-index: 450;
}
</style>
