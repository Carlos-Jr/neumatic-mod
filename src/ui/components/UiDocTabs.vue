<!-- Abas de documento: fechar, adicionar e renomear com duplo clique.

       <ui-doc-tabs v-model="atual" :tabs="[{ key, label, icon, title }]"
         @close="fechar" @add="novo" @rename="renomear" />

     O valor é o índice da aba. No teclado: setas, Home, End, F2 renomeia e
     Delete fecha. -->
<script setup>
import { nextTick, ref, watch } from 'vue';
import { colorProp, tint } from '../color.js';
import UiIcon from './UiIcon.vue';

const props = defineProps({
  modelValue: { type: Number, default: 0 },
  tabs: { type: Array, required: true },
  color: colorProp,
  label: { type: String, default: 'Documentos abertos' },
  addTitle: { type: String, default: 'Nova aba' },
  closeTitle: { type: String, default: 'Fechar a aba' },
});
const emit = defineEmits(['update:modelValue', 'close', 'add', 'rename']);
const root = ref(null);
const tabEl = i => root.value.querySelectorAll('[role="tab"]')[i];

watch(() => props.modelValue, async i => {
  await nextTick();
  tabEl(i)?.parentElement.scrollIntoView({ block: 'nearest', inline: 'nearest' });
});

function onKey(ev, i) {
  const n = props.tabs.length;
  const to = { ArrowRight: (i + 1) % n, ArrowLeft: (i - 1 + n) % n, Home: 0, End: n - 1 }[ev.key];
  if (to !== undefined) {
    ev.preventDefault();
    ev.stopPropagation();
    emit('update:modelValue', to);
    tabEl(to).focus();
  } else if (ev.key === 'Delete') {
    ev.preventDefault();
    ev.stopPropagation();
    emit('close', i);
  } else if (ev.key === 'F2') {
    ev.preventDefault();
    emit('rename', i);
  }
}
</script>

<template>
  <div ref="root" class="ui-doctabs" v-bind="tint(color)">
    <div class="ui-doctabs-list" role="tablist" :aria-label="label">
      <div v-for="(t, i) in tabs" :key="t.key ?? i" class="ui-doctab" :class="{ 'is-active': i === modelValue }"
        role="presentation" @dblclick="emit('rename', i)">
        <button type="button" role="tab" class="ui-doctab-main" :aria-selected="i === modelValue" :title="t.title"
          :tabindex="i === modelValue ? 0 : -1" aria-keyshortcuts="Delete F2" @click="emit('update:modelValue', i)"
          @keydown="onKey($event, i)">
          <ui-icon v-if="t.icon" :name="t.icon" /><span>{{ t.label }}</span>
        </button>
        <button type="button" class="ui-doctab-close" tabindex="-1" :title="closeTitle" :aria-label="closeTitle + ': ' + t.label"
          @click="emit('close', i)" @dblclick.stop><ui-icon name="close" :size="12" /></button>
      </div>
    </div>
    <button type="button" class="ui-doctab-add" :title="addTitle" :aria-label="addTitle" @click="emit('add')">
      <ui-icon name="plus" />
    </button>
  </div>
</template>

<style>
.ui-doctabs {
  display: flex; align-items: flex-end; gap: 2px; flex: none; min-width: 0; position: relative; z-index: 2;
  overflow-x: auto; overflow-y: hidden; margin-bottom: -1px;
}
.ui-doctabs-list { display: flex; align-items: flex-end; gap: 2px; }
.ui-doctab {
  display: flex; align-items: center; flex: none; height: 34px; padding-right: 7px; color: var(--ui-ink-2);
  border: 1px solid transparent; border-bottom: 0; border-radius: var(--ui-radius-l) var(--ui-radius-l) 0 0;
  transition: background var(--ui-fast);
}
.ui-doctab:hover { color: var(--ui-ink); background: var(--ui-subtle-hover); }
.ui-doctab.is-active { background: var(--ui-card); border-color: var(--ui-stroke); color: var(--ui-ink); }
.ui-doctab-main {
  display: inline-flex; align-items: center; gap: 7px; height: 100%; margin: 0; padding: 0 7px 0 11px; border: 0;
  border-radius: var(--ui-radius-l) var(--ui-radius-l) 0 0; background: none; color: inherit;
  font: 600 13px var(--ui-font); white-space: nowrap; cursor: pointer;
}
.ui-doctab.is-active.ui-doctab .ui-doctab-main .ui-icon { color: var(--ui-accent-text); }
.ui-doctab-close {
  display: inline-flex; margin: 0; padding: 3px; border: 0; border-radius: var(--ui-radius);
  background: none; color: var(--ui-ink-3); cursor: pointer;
}
.ui-doctab-close:hover { background: var(--ui-danger-soft); color: var(--ui-danger); }
.ui-doctab-add {
  display: inline-flex; align-items: center; justify-content: center; flex: none; height: 34px; margin: 0; padding: 0 9px;
  border: 0; border-radius: var(--ui-radius-l) var(--ui-radius-l) 0 0; background: none; color: var(--ui-ink-2); cursor: pointer;
}
.ui-doctab-add:hover { color: var(--ui-ink); background: var(--ui-subtle-hover); }
.ui-doctabs button:focus { outline: none; }
.ui-doctabs button:focus-visible { box-shadow: var(--ui-focus-inset); }
</style>
