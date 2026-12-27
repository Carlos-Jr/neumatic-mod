<!-- Área de trabalho com painéis encaixáveis à esquerda, à direita e embaixo.

       <ui-dock v-model:layout="layout" :panels="[{ id: 'nav', title: 'Navegador', icon: 'list' }]">
         <template #nav>conteúdo do painel</template>
         área central
       </ui-dock>

     Painéis do mesmo lado ficam empilhados, com uma divisória arrastável, ou
     agrupados em abas. O formato de `layout` está em dock.js. Além de
     `update:layout`, emite `dock(id, lado)` e `hide(id)` para quem precisa
     saber o que foi feito pelo menu. -->
<script setup>
import { computed, onBeforeUnmount } from 'vue';
import { DOCK_LIMITS, DOCK_SIDES, activeIn, dockPanel, hidePanel, isTabbed, panelsIn, tabify } from '../dock.js';
import { dragGesture } from '../drag.js';
import UiDockPanel from './UiDockPanel.vue';
import UiDockTabs from './UiDockTabs.vue';

const props = defineProps({
  layout: { type: Object, required: true },
  panels: { type: Array, required: true }, // [{ id, title, short, icon }]
});
const emit = defineEmits(['update:layout', 'dock', 'hide']);
const SIDES = DOCK_SIDES.map(s => s.id);
const MIN_PANEL = 90;
let stop = null;

const sides = computed(() => SIDES.map(side => {
  const list = panelsIn(props.layout, props.panels, side);
  return {
    side,
    list,
    tabbed: isTabbed(props.layout, props.panels, side),
    active: activeIn(props.layout, props.panels, side),
  };
}));
const style = computed(() => {
  const out = {};
  for (const { side, list } of sides.value) {
    const k = side[0];
    out['--dock-' + k] = list.length ? props.layout.size[side] + 'px' : '0px';
    out['--split-' + k] = list.length ? '5px' : '0px';
  }
  return out;
});

/* a alteração sai numa cópia: quem usa decide se aceita */
function change(fn) {
  const next = JSON.parse(JSON.stringify(props.layout));
  fn(next);
  emit('update:layout', next);
}
function onDock(id, side) { change(l => dockPanel(l, id, side)); emit('dock', id, side); }
function onHide(id) { change(l => hidePanel(l, id)); emit('hide', id); }
function onTabify(side, id) { change(l => tabify(l, side, id)); }
function onUntab(side) { change(l => { l.tabbed[side] = false; }); }
function onSelect(side, id) { change(l => { l.active[side] = id; }); }

function setSize(side, px) {
  const [min, max] = DOCK_LIMITS[side];
  const top = side === 'bottom' ? window.innerHeight * 0.6 : max;
  change(l => { l.size[side] = Math.round(Math.max(min, Math.min(top, px))); });
}
function drag(ev, bodyClass, onMove) {
  if (ev.button !== 0) return;
  ev.preventDefault();
  if (stop) stop();
  stop = dragGesture({ onMove, bodyClass, onEnd: () => { stop = null; } });
}

/* arrastar a divisória redimensiona a área encaixada daquele lado */
function startDockResize(side, ev) {
  const start = props.layout.size[side], x0 = ev.clientX, y0 = ev.clientY;
  drag(ev, side === 'bottom' ? 'ui-dragging-y' : 'ui-dragging-x', e => {
    if (side === 'left') setSize(side, start + e.clientX - x0);
    else if (side === 'right') setSize(side, start - (e.clientX - x0));
    else setSize(side, start - (e.clientY - y0));
  });
}
function keyDockResize(side, ev) {
  const grow = { left: ['ArrowRight', 'ArrowLeft'], right: ['ArrowLeft', 'ArrowRight'], bottom: ['ArrowUp', 'ArrowDown'] }[side];
  const dir = ev.key === grow[0] ? 1 : ev.key === grow[1] ? -1 : 0;
  if (!dir) return;
  ev.preventDefault();
  ev.stopPropagation();
  setSize(side, props.layout.size[side] + dir * 16);
}

/* divisória entre dois painéis do mesmo lado: redistribui só os pesos dos
   dois vizinhos */
function split(side, list, i, handle) {
  const a = list[i - 1].id, b = list[i].id;
  const els = handle.parentElement.querySelectorAll(':scope > .ui-dock-panel');
  const dim = el => { const r = el.getBoundingClientRect(); return side === 'bottom' ? r.width : r.height; };
  const sa = dim(els[i - 1]), sb = dim(els[i]);
  const total = (props.layout.weights[a] || 1) + (props.layout.weights[b] || 1);
  return d => {
    const na = Math.max(MIN_PANEL, Math.min(sa + sb - MIN_PANEL, sa + d));
    change(l => {
      l.weights[a] = total * na / (sa + sb);
      l.weights[b] = total - l.weights[a];
    });
  };
}
function startInnerResize(side, list, i, ev) {
  if (ev.button !== 0) return;
  const horiz = side === 'bottom';
  const move = split(side, list, i, ev.currentTarget), p0 = horiz ? ev.clientX : ev.clientY;
  drag(ev, horiz ? 'ui-dragging-x' : 'ui-dragging-y', e => move((horiz ? e.clientX : e.clientY) - p0));
}
function keyInnerResize(side, list, i, ev) {
  const keys = side === 'bottom' ? ['ArrowRight', 'ArrowLeft'] : ['ArrowDown', 'ArrowUp'];
  const dir = ev.key === keys[0] ? 1 : ev.key === keys[1] ? -1 : 0;
  if (!dir) return;
  ev.preventDefault();
  ev.stopPropagation();
  split(side, list, i, ev.currentTarget)(dir * 16);
}
onBeforeUnmount(() => { if (stop) stop(); });
</script>

<template>
  <div class="ui-dock" :style="style">
    <template v-for="s in sides" :key="s.side">
      <div v-show="s.list.length" class="dock" :class="['dock-' + s.side, { tabbed: s.tabbed }]">
        <ui-dock-tabs v-if="s.tabbed" :panels="s.list" :active="s.active" :side="s.side" @select="onSelect(s.side, $event)"
          @dock="onDock(s.active, $event)" @hide="onHide(s.active)" @untab="onUntab(s.side)" />
        <template v-for="(p, i) in s.list" :key="p.id">
          <div v-if="i > 0 && !s.tabbed" class="dock-inner-split" role="separator" tabindex="0"
            :aria-orientation="s.side === 'bottom' ? 'vertical' : 'horizontal'" aria-label="Divisória entre painéis"
            title="Arraste para redimensionar" @pointerdown="startInnerResize(s.side, s.list, i, $event)"
            @keydown="keyInnerResize(s.side, s.list, i, $event)"></div>
          <ui-dock-panel v-show="!s.tabbed || s.active === p.id" :class="'dp-' + p.id"
            :style="{ flexGrow: s.tabbed ? 1 : layout.weights[p.id] || 1 }" :title="p.title" :icon="p.icon" :side="s.side"
            :headless="s.tabbed" :can-tab="s.list.length > 1"
            @dock="onDock(p.id, $event)" @hide="onHide(p.id)" @tabify="onTabify(s.side, p.id)">
            <slot :name="p.id" />
          </ui-dock-panel>
        </template>
      </div>
      <div v-show="s.list.length" class="dock-split" :class="'split-' + s.side" role="separator" tabindex="0"
        :aria-orientation="s.side === 'bottom' ? 'horizontal' : 'vertical'" aria-label="Divisória da área de painéis"
        :aria-valuenow="layout.size[s.side]" :aria-valuemin="DOCK_LIMITS[s.side][0]"
        title="Arraste para redimensionar" @pointerdown="startDockResize(s.side, $event)"
        @keydown="keyDockResize(s.side, $event)"></div>
    </template>
    <div class="ui-dock-main"><slot /></div>
  </div>
</template>

<style>
/* grade: as larguras e alturas vêm de variáveis (0 = lado vazio) */
.ui-dock {
  flex: 1; min-width: 0; min-height: 0; display: grid; padding: 4px;
  grid-template-columns: var(--dock-l, 250px) var(--split-l, 5px) minmax(0, 1fr) var(--split-r, 0px) var(--dock-r, 0px);
  grid-template-rows: minmax(0, 1fr) var(--split-b, 0px) var(--dock-b, 0px);
  grid-template-areas:
    "left sl main   sr right"
    "left sl sb     sr right"
    "left sl bottom sr right";
}
.ui-dock-main { grid-area: main; min-width: 0; min-height: 0; display: flex; flex-direction: column; }
.ui-dock-main > :only-child { flex: 1; }
.ui-dock > .dock-left { grid-area: left; }
.ui-dock > .dock-right { grid-area: right; }
.ui-dock > .dock-bottom { grid-area: bottom; }
.ui-dock > .split-left { grid-area: sl; }
.ui-dock > .split-right { grid-area: sr; }
.ui-dock > .split-bottom { grid-area: sb; }

.ui-dock > .dock {
  min-width: 0; min-height: 0; display: flex; flex-direction: column; color: var(--ui-ink);
  background: var(--ui-layer); border: 1px solid var(--ui-stroke); border-radius: var(--ui-radius-l);
  box-shadow: var(--ui-shadow-card); overflow: hidden;
}
.ui-dock > .dock-bottom { flex-direction: row; }
.ui-dock > .dock.tabbed { flex-direction: column; }

/* divisória entre painéis do mesmo lado */
.dock-inner-split { flex: none; position: relative; background: var(--ui-stroke); touch-action: none; transition: background var(--ui-fast); }
.dock-left .dock-inner-split, .dock-right .dock-inner-split { height: 1px; cursor: row-resize; }
.dock-bottom .dock-inner-split { width: 1px; cursor: col-resize; }
.dock-inner-split::after { content: ''; position: absolute; inset: -4px 0; }
.dock-bottom .dock-inner-split::after { inset: 0 -4px; }
.dock-inner-split:hover, .dock-inner-split:focus-visible { outline: none; background: var(--ui-accent); }

/* divisórias das áreas: a própria faixa é o respiro entre os cartões */
.dock-split { position: relative; touch-action: none; }
.split-left, .split-right { cursor: col-resize; }
.split-bottom { cursor: row-resize; }
.dock-split::after {
  content: ''; position: absolute; left: 50%; top: 50%; width: 3px; height: 32px;
  transform: translate(-50%, -50%); border-radius: 2px; pointer-events: none;
  background: color-mix(in srgb, var(--ui-accent) 45%, transparent); opacity: 0; transition: opacity var(--ui-fast);
}
.dock-split.split-bottom::after { width: 32px; height: 3px; }
.dock-split:focus { outline: none; }
.dock-split:hover::after, .dock-split:active::after, .dock-split:focus-visible::after { opacity: 1; }
.dock-split:focus-visible::after { background: var(--ui-accent); }

@media (max-width: 800px) {
  .ui-dock { --dock-l: 0px !important; --dock-r: 0px !important; --split-l: 0px !important; --split-r: 0px !important; }
  .ui-dock > .dock-left, .ui-dock > .dock-right { visibility: hidden; }
}
</style>
