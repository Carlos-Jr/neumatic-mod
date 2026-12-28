/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
/* Ferramenta ativa: selecionar, mover, excluir, opções, espelhar ou desenhar. */
import { markRaw } from 'vue';
import { createComponent } from '@/model/index.js';
import { changed, engine } from './core.js';
import { gesture, restoreGroup } from './gesture.js';
import { editor } from './store.js';

const NO_GHOST = ['Pipe', 'Text'];

export function ghostFor(type, pos) {
  if (NO_GHOST.includes(type)) return null;
  return markRaw(createComponent(type, pos || { x: -1000, y: -1000 }));
}

export const tools = {
  current: null, // null | 'Select' | 'Move' | 'Delete' | 'Options' | 'Flip' | 'component'
  type: null,    // componente a desenhar

  select(name) {
    editor.simulation.pause();
    this.abort();
    this.current = name;
    changed();
  },

  draw(type) {
    editor.simulation.pause();
    this.abort();
    this.current = 'component';
    this.type = type;
    editor.view.ghost = ghostFor(type, editor.pointer.position);
    changed();
  },

  /* Desfaz o que estava pela metade, sem largar a seleção. */
  abort() {
    const move = gesture.move;
    if (move) {
      move.selected = false;
      if (move.type === 'Pipe' && gesture.pipeEnd) {
        if (gesture.pipeEnd === 'init') move.moveInit(gesture.pipeOrigin);
        else move.moveEnd(gesture.pipeOrigin);
      } else move.move(gesture.origin.x, gesture.origin.y);
      restoreGroup(gesture.group);
    }
    if (gesture.pipe) engine.deleteComponent(gesture.pipe);
    Object.assign(gesture, { move: null, pipeEnd: null, pipeOrigin: null, group: [], dragging: false, pipe: null, pipeStart: null });
    editor.view.selectionRect = null;
    editor.view.ghost = null;
    editor.pointer.grabbing = false;
  },

  /* Esc e botão direito: com um tubo pela metade, encerra só o traçado (os
     trechos prontos ficam); senão, larga a ferramenta. */
  back() {
    if (!gesture.pipe) {
      this.cancel();
      return;
    }
    this.abort();
    changed();
  },

  /* Volta ao estado sem ferramenta. */
  cancel() {
    this.abort();
    editor.selection.clear();
    this.current = null;
    this.type = null;
    changed();
  },
};
