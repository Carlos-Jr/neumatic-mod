/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
/* Atalhos de teclado. */
import { hasOpenDialog } from '@/ui/index.js';
import { changed, engine } from './core.js';
import { gesture } from './gesture.js';
import { editor } from './store.js';

/* Ctrl + tecla */
const CTRL = {
  a: () => editor.selection.all(),
  c: () => editor.clipboard.copy(),
  x: () => editor.clipboard.cut(),
  v: () => editor.clipboard.paste(),
  z: ev => (ev.shiftKey ? editor.history.redo() : editor.history.undo()),
  y: () => editor.history.redo(),
  s: () => editor.files.save('student'),
  0: () => editor.view.reset(),
  '+': () => editor.view.zoomStep(1),
  '=': () => editor.view.zoomStep(1),
  '-': () => editor.view.zoomStep(-1),
  add: () => editor.view.zoomStep(1),
  subtract: () => editor.view.zoomStep(-1),
};

/* tecla sozinha */
const PLAIN = {
  s: () => editor.simulation.step(),
  m: () => editor.tools.select('Move'),
  d: () => editor.tools.select('Delete'),
  o: () => editor.properties.request(),
  g: () => editor.view.toggleGrid(),
  t: () => editor.tools.draw('Pipe'),
  c: () => editor.tools.draw('Compressor'),
  e: () => editor.tools.draw('Escape'),
  enter: () => { if (editor.selection.list().length) editor.properties.open = true; },
  escape: () => {
    editor.properties.hide();
    editor.tools.cancel();
  },
  delete: remove,
  backspace: remove,
};

function remove() {
  const { current } = editor.tools;
  if (current === 'Move' && gesture.move) {
    const comp = gesture.move;
    editor.tools.abort();
    editor.history.push();
    engine.deleteComponent(comp);
    changed();
  } else if (current === null || current === 'Select') editor.selection.remove();
}

const typing = el => !!el?.closest?.('input, textarea, select, [contenteditable="true"]');

export const keyboard = {
  space: false,

  down(ev) {
    if (hasOpenDialog()) return;
    const key = ev.key.toLowerCase();
    if (key === 'f9') {
      ev.preventDefault();
      if (ev.shiftKey) editor.simulation.reset();
      else editor.simulation.toggle();
      return;
    }
    const ctrl = ev.ctrlKey || ev.metaKey;
    if (ctrl && key === 's') {
      ev.preventDefault();
      CTRL.s();
      return;
    }
    if (typing(ev.target)) return;
    if (ctrl) {
      if (ev.altKey || !CTRL[key]) return;
      ev.preventDefault();
      CTRL[key](ev);
      return;
    }
    if (ev.key === ' ') {
      ev.preventDefault();
      this.space = true;
      return;
    }
    if (ev.altKey || !PLAIN[key]) return;
    ev.preventDefault();
    PLAIN[key]();
  },

  up(ev) {
    if (ev.key !== ' ') return;
    this.space = false;
    if (gesture.pan?.button === 0) {
      gesture.pan = null;
      editor.pointer.panning = false;
    }
  },
};
