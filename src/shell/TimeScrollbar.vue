<!-- Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
     Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
     GPL-3.0-or-later: veja LICENSE. -->
<!-- Barra de rolagem no tempo: a janela visível [start, start + size] dentro de [min, max]. -->
<script setup>
import { computed, onBeforeUnmount, ref } from 'vue';
import { dragGesture } from '@/ui/index.js';

const props = defineProps({
  min: { type: Number, required: true },
  max: { type: Number, required: true },
  size: { type: Number, required: true },
  label: { type: String, required: true },
});
const start = defineModel('start', { type: Number, required: true });

const MIN_THUMB = 28;
const track = ref(null);
const thumb = ref(null);
const dragging = ref(false);
let stop = null;

const room = computed(() => Math.max(0, props.max - props.min - props.size)); // quanto dá para rolar
const fraction = computed(() => (room.value ? (start.value - props.min) / room.value : 0));
const style = computed(() => {
  const width = `max(${MIN_THUMB}px, ${100 * props.size / (props.max - props.min)}%)`;
  return { width, left: `calc((100% - ${width}) * ${fraction.value})` };
});

function go(value) {
  if (room.value) start.value = Math.min(props.max - props.size, Math.max(props.min, value));
}

/* no pegador, arrasta; fora dele, leva a janela até o ponto e segue arrastando */
function down(ev) {
  if (ev.button !== 0 || !room.value) return;
  ev.preventDefault();
  track.value.focus({ preventScroll: true });
  const box = track.value.getBoundingClientRect(), knob = thumb.value.getBoundingClientRect();
  const free = box.width - knob.width;
  const grab = ev.target === thumb.value ? ev.clientX - knob.left : knob.width / 2;
  const move = e => go(props.min + (e.clientX - grab - box.left) / free * room.value);
  if (ev.target !== thumb.value) move(ev);
  stop?.();
  dragging.value = true;
  stop = dragGesture({ onMove: move, onEnd: () => { stop = null; dragging.value = false; } });
}

const KEYS = {
  ArrowLeft: () => start.value - props.size / 10,
  ArrowRight: () => start.value + props.size / 10,
  PageUp: () => start.value - props.size,
  PageDown: () => start.value + props.size,
  Home: () => props.min,
  End: () => props.max,
};
function key(ev) {
  if (!KEYS[ev.key] || ev.ctrlKey || ev.altKey || ev.metaKey) return;
  ev.preventDefault();
  ev.stopPropagation();
  go(KEYS[ev.key]());
}
onBeforeUnmount(() => stop?.());
</script>

<template>
  <div ref="track" class="time-scroll" :class="{ 'is-idle': !room, 'is-dragging': dragging }" role="scrollbar" aria-orientation="horizontal"
    :tabindex="room ? 0 : -1" :title="label" :aria-label="label" :aria-disabled="!room" :aria-valuemin="Math.round(min)"
    :aria-valuemax="Math.round(min + room)" :aria-valuenow="Math.round(start)"
    :aria-valuetext="(start / 1000).toFixed(1) + ' s'" @pointerdown="down" @keydown="key">
    <div ref="thumb" class="time-scroll-thumb" :style="style"></div>
  </div>
</template>

<style>
.time-scroll {
  position: relative; height: 12px; border-radius: 6px; background: var(--ui-subtle-hover);
  touch-action: none; user-select: none; cursor: pointer;
}
/* a borda transparente deixa o pegador fino, mas fácil de acertar */
.time-scroll-thumb {
  position: absolute; top: 0; bottom: 0; border: 3px solid transparent; border-radius: 6px;
  background: var(--ui-stroke-strong) padding-box; transition: border-width var(--ui-fast), background-color var(--ui-fast);
}
.time-scroll:hover .time-scroll-thumb, .time-scroll:focus-visible .time-scroll-thumb { border-width: 2px; }
.time-scroll-thumb:hover, .is-dragging .time-scroll-thumb { background-color: var(--ui-accent); }
.time-scroll.is-idle { cursor: default; }
.time-scroll.is-idle .time-scroll-thumb { border-width: 3px; background-color: var(--ui-stroke-strong); opacity: .35; }
</style>
