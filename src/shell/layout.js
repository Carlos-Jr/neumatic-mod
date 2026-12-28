/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
/* Painéis encaixáveis: definições, padrão e o que fica guardado. */
import { computed, reactive, watch } from 'vue';
import { createDockLayout, loadDockLayout, saveDockLayout } from '@/ui/index.js';
import { motionWindowMs, motionWindows } from '@/model/index.js';
import { t } from '@/i18n/index.js';

const KEY = 'neumatic.layout.v1';
const defaults = () => createDockLayout({
  panels: { palette: { side: 'left' }, motion: { side: 'bottom', visible: false } },
  size: { left: 260, right: 250, bottom: 190 },
});

export const dock = reactive({ layout: loadDockLayout(KEY, defaults) });
watch(() => dock.layout, value => saveDockLayout(KEY, value), { deep: true });

export const panels = computed(() => [
  { id: 'palette', title: t('palette'), icon: 'grid' },
  { id: 'motion', title: t('motionTitle'), short: t('motionShort'), icon: 'activity' },
]);

export const isShown = id => dock.layout.panels[id].visible;
export const togglePanel = id => { dock.layout.panels[id].visible = !dock.layout.panels[id].visible; };
export const resetLayout = () => {
  dock.layout = defaults();
  propsWindow.rect = propsDefault();
};

/* Lugar da janela de propriedades: canto direito do desenho, até ser arrastada. */
const PROPS_KEY = 'neumatic.properties.v1';
const propsDefault = () => ({ x: window.innerWidth - 316, y: 104, w: 300, h: 330 });
function loadProps() {
  try {
    const rect = JSON.parse(localStorage.getItem(PROPS_KEY));
    if (rect && ['x', 'y', 'w', 'h'].every(k => Number.isFinite(rect[k]))) return rect;
  } catch { /* sem armazenamento: usa o padrão */ }
  return propsDefault();
}
export const propsWindow = reactive({ rect: loadProps() });
watch(() => propsWindow.rect, rect => {
  try { localStorage.setItem(PROPS_KEY, JSON.stringify(rect)); } catch { /* sem armazenamento */ }
});

/* Escala de tempo do diagrama trajeto-passo: milissegundos visíveis. */
const MOTION_KEY = 'neumatic.motion.v1';
function loadMotionWindow() {
  try {
    const ms = Number(localStorage.getItem(MOTION_KEY));
    if (motionWindows.includes(ms)) return ms;
  } catch { /* sem armazenamento: usa o padrão */ }
  return motionWindowMs;
}
export const motionScale = reactive({ windowMs: loadMotionWindow() });
watch(() => motionScale.windowMs, ms => {
  try { localStorage.setItem(MOTION_KEY, String(ms)); } catch { /* sem armazenamento */ }
});
