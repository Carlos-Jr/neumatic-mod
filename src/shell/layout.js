/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
/* Painéis encaixáveis: definições, padrão e o que fica guardado. */
import { computed, reactive, watch } from 'vue';
import { createDockLayout, loadDockLayout, saveDockLayout } from '@/ui/index.js';
import { t } from '@/i18n/index.js';

const KEY = 'neumatic.layout.v1';
const defaults = () => createDockLayout({
  panels: { palette: { side: 'left' }, props: { side: 'right' }, motion: { side: 'bottom', visible: false } },
  size: { left: 260, right: 250, bottom: 190 },
});

export const dock = reactive({ layout: loadDockLayout(KEY, defaults) });
watch(() => dock.layout, value => saveDockLayout(KEY, value), { deep: true });

export const panels = computed(() => [
  { id: 'palette', title: t('palette'), icon: 'grid' },
  { id: 'props', title: t('properties'), icon: 'settings' },
  { id: 'motion', title: t('motionTitle'), short: t('motionShort'), icon: 'activity' },
]);

export const isShown = id => dock.layout.panels[id].visible;
export const togglePanel = id => { dock.layout.panels[id].visible = !dock.layout.panels[id].visible; };
export const resetLayout = () => { dock.layout = defaults(); };
