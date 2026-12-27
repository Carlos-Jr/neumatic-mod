/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
/* Janela de propriedades: aberta sob demanda, acompanha a seleção. */
import { changed } from './core.js';
import { editor } from './store.js';

export const properties = {
  open: false,

  hide() { this.open = false; },
  toggle() { this.open = !this.open; },

  /* Abre já no componente indicado. */
  edit(comp) {
    if (!comp.selected) {
      editor.selection.clear();
      comp.selected = true;
    }
    this.open = true;
    changed();
  },

  /* Botão da barra e tecla O: com algo selecionado abre direto; sem seleção,
     espera o clique num componente. */
  request() {
    if (this.open) this.hide();
    else if (editor.selection.list().length) this.open = true;
    else editor.tools.select('Options');
  },
};
