<!-- Barra de menus suspensos. `menus`: [{ id, label, title, items }], com os
     itens do <ui-menu>. Clicar abre; com um aberto, passar o mouse troca de
     menu; clicar fora, escolher um item ou Esc fecha. -->
<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue';
import UiMenu from './UiMenu.vue';

const props = defineProps({ menus: { type: Array, required: true } });
const emit = defineEmits(['select']);
const open = ref(null);
const root = ref(null);

function down(ev) { if (open.value && !root.value.contains(ev.target)) open.value = null; }
const button = id => root.value.querySelector(`[data-menu="${id}"]`);
/* captura: com um menu aberto, o Esc é só dele */
function key(ev) {
  if (ev.key !== 'Escape' || !open.value) return;
  ev.preventDefault();
  ev.stopPropagation();
  if (root.value.contains(document.activeElement)) button(open.value).focus();
  open.value = null;
}
function select(item) { open.value = null; emit('select', item); }
async function show(id) {
  open.value = id;
  await nextTick();
  button(id).parentElement.querySelector('.ui-menu-item:not(:disabled)')?.focus();
}
/* setas: descem para o menu e passam de um menu ao outro */
function onKey(ev) {
  const i = props.menus.findIndex(m => button(m.id).parentElement.contains(ev.target));
  if (i < 0) return;
  const onButton = ev.target.dataset.menu !== undefined;
  const step = { ArrowRight: 1, ArrowLeft: -1 }[ev.key];
  if (onButton && ev.key === 'ArrowDown') show(props.menus[i].id);
  else if (step) {
    const next = props.menus[(i + step + props.menus.length) % props.menus.length].id;
    if (open.value && !onButton) show(next);
    else {
      if (open.value) open.value = next;
      button(next).focus();
    }
  } else return;
  ev.preventDefault();
  ev.stopPropagation();
}
function onFocusOut(ev) { if (ev.relatedTarget && !root.value.contains(ev.relatedTarget)) open.value = null; }
onMounted(() => { window.addEventListener('mousedown', down); window.addEventListener('keydown', key, true); });
onBeforeUnmount(() => { window.removeEventListener('mousedown', down); window.removeEventListener('keydown', key, true); });
</script>

<template>
  <nav ref="root" class="ui-menubar" @keydown="onKey" @focusout="onFocusOut">
    <div v-for="m in menus" :key="m.id" class="ui-menubar-menu" :class="{ 'is-open': open === m.id }">
      <button type="button" class="ui-menubar-btn" :data-menu="m.id" aria-haspopup="menu" :aria-expanded="open === m.id" :title="m.title"
        @click="open = open === m.id ? null : m.id" @mouseenter="open && (open = m.id)">{{ m.label }}</button>
      <ui-menu v-if="open === m.id" :items="m.items" @select="select">
        <template v-if="$slots.icon" #icon="p"><slot name="icon" v-bind="p" /></template>
      </ui-menu>
    </div>
  </nav>
</template>

<style>
.ui-menubar { display: flex; align-items: center; height: 100%; }
.ui-menubar-menu { position: relative; display: flex; align-items: center; height: 100%; }
.ui-menubar-btn {
  display: inline-flex; align-items: center; height: 32px; margin: 0; padding: 0 10px; border: 0; border-radius: var(--ui-radius);
  background: transparent; color: var(--ui-ink); font: 400 13px var(--ui-font); cursor: pointer; transition: background var(--ui-fast);
}
.ui-menubar-btn:hover, .is-open > .ui-menubar-btn { background: var(--ui-subtle-hover); }
.ui-menubar-btn:focus { outline: none; }
.ui-menubar-btn:focus-visible { box-shadow: var(--ui-focus-inset); }
.ui-menubar-menu > .ui-menu { position: absolute; top: 100%; left: 0; z-index: 400; min-width: 252px; }
</style>
