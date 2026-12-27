/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
/* Língua da interface e as perguntas feitas nela. */
import { dialogs } from '@/ui/index.js';
import { i18n, setLang, t } from '@/i18n/index.js';
import { editor } from './store.js';

export const language = {
  get current() { return i18n.lang; },
  set(lang) {
    setLang(lang);
    editor.view.redraw();
  },
  prompt(key, value) {
    return dialogs.prompt({ title: t('eOptions'), label: t(key), value: String(value), ok: t('promptAccept'), cancel: t('promptCancel') });
  },
};
