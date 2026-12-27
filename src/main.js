/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
import { createApp } from 'vue';
import ui from '@/ui/index.js';
import '@/styles/app.css';
import '@/shell/icons.js';
import { applyDocument } from '@/i18n/index.js';
import App from './App.vue';

applyDocument();
createApp(App).use(ui, { theme: { storageKey: 'neumatic.theme' } }).mount('#app');
