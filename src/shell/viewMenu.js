/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
/* Menu Exibir: painéis, vista, tema, destaque e idioma. */
import { editor } from '@/editor/index.js';
import { LANGS, t } from '@/i18n/index.js';

/* cores nomeadas do CSS; vazio volta ao azul padrão */
const ACCENTS = [['accentDefault', ''], ['accentTeal', 'teal'], ['accentGreen', 'seagreen'], ['accentPurple', 'rebeccapurple'],
  ['accentOrange', 'chocolate'], ['accentRed', 'firebrick']];

export function viewMenu({ item, theme, isShown, togglePanel, resetLayout }) {
  const panel = (key, id, icon) => item(key, () => togglePanel(id), { icon, checked: isShown(id) || undefined });
  return [
    panel('palette', 'palette', 'grid'),
    item('properties', () => editor.properties.toggle(), { icon: 'settings', checked: editor.properties.open || undefined }),
    panel('motionTitle', 'motion', 'activity'),
    item('layoutReset', resetLayout, { icon: 'restart' }),
    { sep: true },
    item('eGrid', () => editor.view.toggleGrid(), { shortcut: 'G', checked: editor.view.showGrid || undefined }),
    item('zoomIn', () => editor.view.zoomStep(1), { icon: 'zoom-in', shortcut: 'Ctrl++' }),
    item('zoomOut', () => editor.view.zoomStep(-1), { icon: 'zoom-out', shortcut: 'Ctrl+-' }),
    item('fResetView', () => editor.view.reset(), { shortcut: 'Ctrl+0' }),
    item('fSwap', () => editor.view.fullscreen(), { icon: 'fullscreen' }),
    { sep: true },
    { label: t('theme'), icon: 'contrast', items: [['themeLight', 'light'], ['themeDark', 'dark'], ['themeAuto', 'auto']]
      .map(([key, mode]) => item(key, () => theme.setMode(mode), { checked: theme.mode.value === mode })) },
    { label: t('accent'), items: ACCENTS
      .map(([key, color]) => item(key, () => theme.setAccent(color), { color: color || undefined, checked: theme.accent.value === color })) },
    { label: t('languageMenu'), items: LANGS
      .map(lang => item(lang + 'Lang', () => editor.language.set(lang), { checked: editor.language.current === lang })) },
  ];
}
