<!-- Lista de um menu. `items`:

       { label, action, icon, shortcut, color, title, disabled, checked, mark }
       { label, icon, items: [ … ] }     submenu, abre ao passar o mouse
       { header: 'Título' }   { sep: true }

     `mark` põe um ✓ no fim da linha, para itens que mantêm o próprio ícone.
     Escolher um item emite `select` com o item. O slot #icon="{ item }" troca
     o desenho de um item. -->
<script setup>
import { nextTick, ref } from 'vue';
import { tint } from '../color.js';
import UiIcon from './UiIcon.vue';

defineOptions({ name: 'UiMenu' });
defineProps({ items: { type: Array, required: true } });
const emit = defineEmits(['select', 'back']);
const sub = ref(null);
const root = ref(null);
const flip = ref(false); // submenu à esquerda quando não cabe à direita

const own = () => [...root.value.querySelectorAll(':scope > .ui-menu-item:not(:disabled), :scope > .ui-menu-sub > .ui-menu-item')];
function back(el) {
  sub.value = null;
  el.querySelector(':scope > .ui-menu-item').focus();
}
async function openSub(i, el, focus) {
  sub.value = i;
  flip.value = false;
  await nextTick();
  const menu = el.parentElement.querySelector(':scope > .ui-menu');
  if (!menu) return;
  flip.value = menu.getBoundingClientRect().right > window.innerWidth - 4;
  if (focus) menu.querySelector('.ui-menu-item:not(:disabled)')?.focus();
}
function onKey(ev) {
  const list = own(), at = list.indexOf(document.activeElement), n = list.length;
  const to = { ArrowDown: at + 1, ArrowUp: at < 0 ? n - 1 : at - 1, Home: 0, End: n - 1 }[ev.key];
  if (to !== undefined && n) list[(to + n) % n].focus();
  else if (ev.key === 'ArrowRight' && at >= 0 && list[at].getAttribute('aria-haspopup')) list[at].click();
  else if (ev.key === 'ArrowLeft' && root.value.parentElement.classList.contains('ui-menu-sub')) emit('back');
  else return;
  ev.preventDefault();
  ev.stopPropagation();
}

function pick(item) { if (!item.disabled) emit('select', item); }
</script>

<template>
  <div ref="root" class="ui-menu" role="menu" tabindex="-1" @keydown="onKey">
    <template v-for="(it, i) in items" :key="i">
      <div v-if="it.sep" class="ui-menu-sep" role="separator"></div>
      <div v-else-if="it.header" class="ui-menu-head">{{ it.header }}</div>
      <div v-else-if="it.items" class="ui-menu-sub" @mouseenter="openSub(i, $event.currentTarget.firstElementChild)">
        <button type="button" class="ui-menu-item" role="menuitem" aria-haspopup="menu" :aria-expanded="sub === i" :title="it.title"
          :class="{ 'is-hot': sub === i }" @click="openSub(i, $event.currentTarget, $event.detail === 0)">
          <span class="ui-menu-ico"><ui-icon v-if="it.icon" :name="it.icon" /></span>
          <span class="ui-menu-label">{{ it.label }}</span>
          <ui-icon name="chevron-right" />
        </button>
        <ui-menu v-if="sub === i" :items="it.items" :class="{ 'is-flipped': flip }" @select="pick"
          @back="back(root.querySelector('.ui-menu-sub > .ui-menu').parentElement)">
          <template v-if="$slots.icon" #icon="p"><slot name="icon" v-bind="p" /></template>
        </ui-menu>
      </div>
      <button v-else type="button" class="ui-menu-item" v-bind="tint(it.color)" :title="it.title" :disabled="it.disabled"
        :role="it.checked === undefined ? 'menuitem' : 'menuitemcheckbox'" :aria-checked="it.checked"
        @click="pick(it)" @mouseenter="sub = null" @focus="sub = null">
        <span class="ui-menu-ico"><slot name="icon" :item="it">
          <ui-icon v-if="it.checked" name="check" /><ui-icon v-else-if="it.icon" :name="it.icon" />
        </slot></span>
        <span class="ui-menu-label">{{ it.label }}</span>
        <kbd v-if="it.shortcut">{{ it.shortcut }}</kbd>
        <ui-icon v-if="it.mark" name="check" />
      </button>
    </template>
  </div>
</template>

<style>
.ui-menu {
  min-width: 200px; padding: 4px; background: var(--ui-card); color: var(--ui-ink); font: 400 13px var(--ui-font);
  border: 1px solid var(--ui-stroke-flyout); border-radius: var(--ui-radius-l); box-shadow: var(--ui-shadow-flyout);
}
.ui-menu-sub { position: relative; }
.ui-menu-sub > .ui-menu { position: absolute; top: -5px; left: 100%; z-index: 1; min-width: 232px; }
.ui-menu-sub > .ui-menu.is-flipped { left: auto; right: 100%; }
.ui-menu:focus { outline: none; }
.ui-menu-item {
  width: 100%; display: flex; align-items: center; gap: 8px; min-height: 32px; margin: 0; padding: 0 12px 0 8px;
  border: 0; border-radius: var(--ui-radius); background: transparent; color: var(--ui-ink); font: inherit; text-align: left;
  white-space: nowrap; cursor: pointer; transition: background var(--ui-fast);
}
.ui-menu-item:hover:not(:disabled), .ui-menu-item.is-hot { background: var(--ui-subtle-hover); }
.ui-menu-item:active:not(:disabled) { background: var(--ui-subtle-press); }
.ui-menu-item:focus { outline: none; }
.ui-menu-item:focus-visible { box-shadow: var(--ui-focus-inset); }
.ui-menu-item:disabled { color: var(--ui-ink-off); cursor: default; }
.ui-menu-ico { width: 18px; flex: none; display: inline-flex; justify-content: center; color: var(--ui-ink-2); }
.ui-menu-item:disabled .ui-menu-ico { color: inherit; }
.ui-menu-item:hover:not(:disabled) .ui-menu-ico, .ui-menu-item.is-hot .ui-menu-ico { color: var(--ui-ink); }
.ui-menu-label { flex: 1; }
.ui-menu-item kbd { margin-left: 18px; font: 400 11px/1.4 var(--ui-font-mono); color: var(--ui-ink-3); }
.ui-menu-item.ui-tinted:hover:not(:disabled) { background: var(--ui-accent-soft); color: var(--ui-accent-text); }
.ui-menu-item.ui-tinted:hover:not(:disabled) :is(.ui-menu-ico, kbd) { color: inherit; }
.ui-menu-sep { height: 1px; background: var(--ui-stroke); margin: 4px 0; }
.ui-menu-head { font: 600 12px var(--ui-font); color: var(--ui-ink-3); padding: 4px 12px 3px 34px; }
</style>
