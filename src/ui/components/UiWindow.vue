<!-- Janela flutuante: arraste pelo título, redimensione pelo canto.

       <ui-window v-model:rect="r" title="Nome" @close="…">conteúdo</ui-window>

     `rect` = { x, y, w, h }. É atualizado ao soltar. `top` reserva uma faixa no
     alto da tela. Slots: icon, status, actions, padrão e footer. -->
<script setup>
import { onBeforeUnmount, onMounted, reactive, watch } from 'vue';
import { colorProp, tint } from '../color.js';
import { dragGesture } from '../drag.js';
import UiIconButton from './UiIconButton.vue';

const props = defineProps({
  rect: { type: Object, default: () => ({ x: 80, y: 120, w: 640, h: 460 }) },
  title: { type: String, default: '' },
  minWidth: { type: Number, default: 320 },
  minHeight: { type: Number, default: 220 },
  top: { type: Number, default: 0 },
  z: { type: Number, default: 60 },
  color: colorProp,
  closeTitle: { type: String, default: 'Fechar a janela' },
});
const emit = defineEmits(['update:rect', 'close', 'focus']);
const win = reactive({ x: props.rect.x, y: props.rect.y, w: props.rect.w, h: props.rect.h });
let stop = null;

function clamp() {
  const vw = window.innerWidth, vh = window.innerHeight;
  win.w = Math.max(props.minWidth, Math.min(win.w, vw));
  win.h = Math.max(props.minHeight, Math.min(win.h, vh));
  win.x = Math.min(Math.max(win.x, 60 - win.w), vw - 80);
  win.y = Math.min(Math.max(win.y, props.top), vh - 40);
}
/* ao abrir, a janela aparece inteira na tela */
clamp();
win.x = Math.min(Math.max(0, win.x), window.innerWidth - win.w);
win.y = Math.max(props.top, Math.min(win.y, window.innerHeight - win.h));
win.h = Math.max(props.minHeight, Math.min(win.h, window.innerHeight - win.y));

function gesture(onMove) {
  if (stop) stop();
  stop = dragGesture({ onMove, bodyClass: 'ui-dragging', onEnd: () => { stop = null; emit('update:rect', { ...win }); } });
}
function startDrag(ev) {
  if (ev.button !== 0 || ev.target.closest('button')) return;
  const dx = ev.clientX - win.x, dy = ev.clientY - win.y;
  gesture(e => { win.x = e.clientX - dx; win.y = e.clientY - dy; clamp(); });
}
function startResize(ev) {
  if (ev.button !== 0) return;
  const { clientX: sx, clientY: sy } = ev, w0 = win.w, h0 = win.h;
  gesture(e => {
    win.w = Math.max(props.minWidth, Math.min(window.innerWidth - win.x, w0 + e.clientX - sx));
    win.h = Math.max(props.minHeight, Math.min(window.innerHeight - win.y, h0 + e.clientY - sy));
  });
}
/* posição trocada por fora (restaurar, organizar janelas); compara os números
   para um objeto novo com os mesmos valores não desfazer o arrasto */
watch(() => [props.rect.x, props.rect.y, props.rect.w, props.rect.h].join(), () => {
  if (stop) return;
  Object.assign(win, { x: props.rect.x, y: props.rect.y, w: props.rect.w, h: props.rect.h });
  clamp();
});
onMounted(() => window.addEventListener('resize', clamp));
onBeforeUnmount(() => {
  window.removeEventListener('resize', clamp);
  if (stop) stop();
});
</script>

<template>
  <div class="ui-window" role="group" :aria-label="title" :class="tint(color).class"
    :style="[tint(color).style, { left: win.x + 'px', top: win.y + 'px', width: win.w + 'px', height: win.h + 'px', zIndex: z }]"
    @pointerdown="emit('focus')">
    <header class="ui-window-head" @pointerdown="startDrag">
      <slot name="icon" />
      <span class="ui-window-title">{{ title }}</span>
      <slot name="status" />
      <span class="ui-window-space"></span>
      <slot name="actions" />
      <ui-icon-button class="ui-window-close" icon="close" label="Fechar a janela" :title="closeTitle" @click="emit('close')" />
    </header>
    <slot />
    <slot name="footer" />
    <div class="ui-window-resize" title="Redimensionar" @pointerdown.stop="startResize"></div>
  </div>
</template>

<style>
.ui-window {
  position: fixed; display: flex; flex-direction: column; overflow: hidden;
  background: var(--ui-card); color: var(--ui-ink); border: 1px solid var(--ui-stroke-flyout); border-radius: var(--ui-radius-l);
  box-shadow: var(--ui-shadow-window); font: 13px/1.4 var(--ui-font);
}
.ui-window-head {
  display: flex; align-items: center; gap: 8px; flex: none; height: 36px; padding: 0 4px 0 6px; cursor: grab;
  user-select: none; touch-action: none; container-type: inline-size; background: var(--ui-bg); font: 600 13px/14px var(--ui-font);
}
.ui-window-head:active { cursor: grabbing; }
.ui-window-title { min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.ui-window-space { flex: 1; }
.ui-window-close { color: var(--ui-ink); }
.ui-window-close.ui-icon-btn:hover { background: var(--ui-danger); color: var(--ui-on-danger); }
.ui-window-resize { position: absolute; right: 0; bottom: 0; width: 18px; height: 18px; cursor: nwse-resize; touch-action: none; }
.ui-window-resize::after {
  content: ''; position: absolute; right: 4px; bottom: 4px; width: 8px; height: 8px;
  border-right: 2px solid var(--ui-stroke-strong); border-bottom: 2px solid var(--ui-stroke-strong);
}
body.ui-dragging { user-select: none; cursor: grabbing; }
body.ui-dragging-x, body.ui-dragging-x * { cursor: col-resize !important; user-select: none; }
body.ui-dragging-y, body.ui-dragging-y * { cursor: row-resize !important; user-select: none; }
</style>
