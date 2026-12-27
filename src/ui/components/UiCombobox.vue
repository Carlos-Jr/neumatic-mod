<!-- Campo de texto com lista filtrada enquanto se digita.

       <ui-combobox v-model="texto" :items="[{ value, label, hint, tag, title }]"
         @select="escolhido" @commit="confirmado">
         <template #create="{ text, close }">…</template>
       </ui-combobox>

     `v-model` é o texto. `select` sai quando um item é escolhido (ou o texto
     digitado é exatamente o de um item); `commit`, quando um texto que não é
     item é confirmado com Enter ou ao sair do campo. O slot #create é o rodapé
     da lista enquanto o texto não existe. A lista fica na camada superior da
     página (popover), então nenhum contêiner a corta. -->
<script setup>
import { computed, nextTick, onBeforeUnmount, ref, useAttrs, useId, watch } from 'vue';
import { colorProp, tint } from '../color.js';
import UiIcon from './UiIcon.vue';

defineOptions({ inheritAttrs: false });
const props = defineProps({
  items: { type: Array, required: true },
  placeholder: { type: String, default: '' },
  emptyText: { type: String, default: '' },
  icon: { type: String, default: 'search' },
  size: { type: String, default: 'medium' },
  color: colorProp,
  mono: Boolean,
  invalid: Boolean,
  disabled: Boolean,
});
const emit = defineEmits(['select', 'commit']);
const model = defineModel({ type: String, default: '' });
const attrs = useAttrs();
const id = useId();
const root = ref(null);
const input = ref(null);
const pop = ref(null);
const open = ref(false);
const hi = ref(0);
const place = ref({});
let committed = model.value;
let quiet = false; // foco devolvido pelo código: não reabre a lista

const inputAttrs = () => Object.fromEntries(Object.entries(attrs).filter(([k]) => k !== 'class' && k !== 'style'));

const text = computed(() => String(model.value ?? '').trim());
const exact = computed(() => props.items.find(i => String(i.value) === text.value) || null);
/* com um item já escrito no campo, a lista mostra todos de novo */
const filtered = computed(() => {
  const t = text.value.toLowerCase();
  if (!t || exact.value) return props.items;
  return props.items.filter(i => [i.value, i.label, i.hint].some(s => String(s ?? '').toLowerCase().includes(t)));
});
const missing = computed(() => !!text.value && !exact.value);
const shown = computed(() => open.value && !props.disabled);

function show() {
  if (props.disabled || open.value) return;
  open.value = true;
  hi.value = Math.max(0, filtered.value.indexOf(exact.value));
}
function hide() { open.value = false; }
function close() {
  hide();
  if (document.activeElement === input.value) return;
  quiet = true;
  input.value.focus();
  quiet = false;
}
function pick(item) {
  model.value = String(item.value);
  committed = model.value;
  hide();
  emit('select', item);
}
function commit() {
  if (text.value === String(committed ?? '').trim()) return;
  committed = model.value;
  if (!exact.value) emit('commit', text.value);
}
function onInput(ev) {
  model.value = ev.target.value;
  const found = props.items.find(i => String(i.value) === ev.target.value.trim());
  open.value = !found;
  hi.value = 0;
  if (found) {
    committed = model.value;
    emit('select', found);
  }
}
function onFocus() {
  if (quiet) return;
  show();
  input.value.select();
}
/* o foco pode passear pelo campo e pelo rodapé sem fechar a lista */
function onFocusOut(ev) {
  if (root.value.contains(ev.relatedTarget)) return;
  hide();
  commit();
}
function move(to) {
  if (!open.value) { show(); return; }
  hi.value = Math.max(0, Math.min(to, filtered.value.length - 1));
  nextTick(() => pop.value?.querySelector('.is-hi')?.scrollIntoView({ block: 'nearest' }));
}
function onKey(ev) {
  if (ev.isComposing) return;
  if (ev.key === 'ArrowDown') { ev.preventDefault(); move(hi.value + 1); }
  else if (ev.key === 'ArrowUp') { ev.preventDefault(); move(hi.value - 1); }
  else if (ev.key === 'PageDown' && open.value) { ev.preventDefault(); move(hi.value + 6); }
  else if (ev.key === 'PageUp' && open.value) { ev.preventDefault(); move(hi.value - 6); }
  else if (ev.key === 'Enter') {
    ev.preventDefault();
    if (open.value && filtered.value[hi.value]) pick(filtered.value[hi.value]);
    else { hide(); commit(); }
  } else if (ev.key === 'Escape' && open.value) {
    // só fecha a lista: o diálogo em volta continua aberto
    ev.preventDefault();
    ev.stopPropagation();
    hide();
  }
}
/* cliques na lista não tiram o foco do campo; controles do rodapé podem tê-lo */
function keepFocus(ev) {
  if (!ev.target.closest('input, select, textarea')) ev.preventDefault();
}

/* posiciona abaixo do campo, ou acima quando falta espaço */
function position() {
  const el = pop.value;
  if (!el || !shown.value) return;
  const r = input.value.closest('.ui-combo-box').getBoundingClientRect();
  const below = window.innerHeight - r.bottom - 12, above = r.top - 12;
  const up = below < Math.min(el.scrollHeight, 220) && above > below;
  place.value = {
    left: r.left + 'px',
    width: r.width + 'px',
    maxHeight: Math.min(300, up ? above : below) + 'px',
    ...(up ? { top: 'auto', bottom: window.innerHeight - r.top + 4 + 'px' } : { top: r.bottom + 4 + 'px', bottom: 'auto' }),
  };
}
function track(on) {
  const f = on ? 'addEventListener' : 'removeEventListener';
  window[f]('scroll', position, true);
  window[f]('resize', position);
}
watch(() => [shown.value, filtered.value.length, missing.value], () => {
  const el = pop.value;
  if (!el) return;
  const visible = shown.value && !!el.querySelector('[role="option"], .ui-combo-empty, .ui-combo-create');
  if (visible !== el.matches(':popover-open')) {
    el.togglePopover(visible);
    track(visible);
  }
  if (visible) position();
}, { flush: 'post' });
watch(model, v => { if (document.activeElement !== input.value) committed = v; });
onBeforeUnmount(() => track(false));

defineExpose({ input, focus: () => input.value.focus(), select: () => input.value.select(), close });
</script>

<template>
  <div ref="root" class="ui-combo" v-bind="tint(color)" :class="attrs.class" :style="attrs.style" @focusout="onFocusOut">
    <div class="ui-combo-box" :class="{ 'is-open': shown, 'is-small': size === 'small', 'is-invalid': invalid, 'is-disabled': disabled }">
      <ui-icon v-if="icon" :name="icon" />
      <input ref="input" type="text" role="combobox" v-bind="inputAttrs()" :value="model" :class="{ 'is-mono': mono }"
        :placeholder="placeholder" :disabled="disabled" spellcheck="false" autocomplete="off" aria-autocomplete="list"
        :aria-expanded="shown" :aria-controls="id + '-list'" :aria-invalid="invalid || undefined"
        :aria-activedescendant="shown && filtered[hi] ? id + '-' + hi : undefined"
        @input="onInput" @focus="onFocus" @click="show" @keydown="onKey" />
      <ui-icon v-if="exact" name="check" class="ui-combo-ok" />
    </div>
    <div ref="pop" class="ui-combo-pop" popover="manual" :style="place" @mousedown="keepFocus">
      <template v-if="shown">
        <div :id="id + '-list'" class="ui-combo-list" role="listbox">
          <div v-for="(it, i) in filtered" :id="id + '-' + i" :key="it.value" role="option" class="ui-combo-item"
            :class="{ 'is-hi': i === hi, 'is-current': it === exact }" :aria-selected="i === hi" :title="it.title"
            @click="pick(it)" @mousemove="hi = i">
            <b>{{ it.label ?? it.value }}</b>
            <span v-if="it.tag">{{ it.tag }}</span>
            <small v-if="it.hint">{{ it.hint }}</small>
          </div>
        </div>
        <div v-if="!filtered.length && emptyText" class="ui-combo-empty">{{ emptyText }}</div>
        <div v-if="missing && $slots.create" class="ui-combo-create"><slot name="create" :text="text" :close="close" /></div>
      </template>
    </div>
  </div>
</template>

<style>
.ui-combo { min-width: 0; color: var(--ui-ink); }
.ui-combo-box {
  display: flex; align-items: center; gap: 7px; height: 32px; padding: 0 8px; color: var(--ui-ink-3);
  background: var(--ui-control); border: 1px solid var(--ui-stroke-control); border-bottom-color: var(--ui-stroke-strong);
  border-radius: var(--ui-radius); transition: border-bottom-color var(--ui-fast), box-shadow var(--ui-fast);
}
.ui-combo-box.is-small { height: 28px; }
.ui-combo-box.is-open, .ui-combo-box:focus-within { border-bottom-color: var(--ui-accent); box-shadow: inset 0 -1px 0 var(--ui-accent); }
.ui-combo-box.is-invalid { border-bottom-color: var(--ui-danger); }
.ui-combo-box.is-disabled { background: var(--ui-control-off); border-color: var(--ui-stroke); color: var(--ui-ink-off); }
.ui-combo-box input {
  flex: 1; min-width: 0; margin: 0; padding: 0; border: 0; outline: none; background: transparent;
  font: 400 13px var(--ui-font); color: var(--ui-ink);
}
.ui-combo-box input.is-mono { font-family: var(--ui-font-mono); }
.ui-combo-box input::placeholder { color: var(--ui-ink-3); opacity: 1; }
.ui-combo-box input:disabled { color: var(--ui-ink-off); }
.ui-combo-ok { color: var(--ui-success); }
.ui-combo-pop {
  position: fixed; inset: auto; margin: 0; padding: 4px; overflow-y: auto; font: 400 13px var(--ui-font); color: var(--ui-ink);
  background: var(--ui-card); border: 1px solid var(--ui-stroke-flyout); border-radius: var(--ui-radius-l);
  box-shadow: var(--ui-shadow-flyout);
}
.ui-combo-item {
  display: grid; grid-template-columns: auto 1fr; column-gap: 8px; align-items: baseline; align-content: center;
  min-height: 32px; padding: 4px 8px; border-radius: var(--ui-radius); cursor: pointer;
}
.ui-combo-item.is-hi { background: var(--ui-subtle-hover); }
.ui-combo-item b { font: 600 12px var(--ui-font-mono); }
.ui-combo-item.is-current b { text-decoration: underline; text-underline-offset: 2px; }
.ui-combo-item span { font-size: 11px; color: var(--ui-ink-3); justify-self: end; }
.ui-combo-item small { grid-column: 1 / -1; font-size: 11px; color: var(--ui-ink-3); }
.ui-combo-empty { padding: 8px; font-size: 12px; color: var(--ui-ink-3); }
.ui-combo-create { margin-top: 4px; padding-top: 4px; border-top: 1px solid var(--ui-stroke); }
.ui-combo-list:empty + .ui-combo-create { margin: 0; padding: 0; border: 0; }
</style>
