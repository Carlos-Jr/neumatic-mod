/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
/* Desfazer e refazer, com cópias do esquema em texto. */
import { componentFromData } from '@/model/index.js';
import { changed, engine, freshNodes, snapshot } from './core.js';
import { editor } from './store.js';

const MAX = 100;
let past = [], future = [];

function restore(snap) {
  engine.components = JSON.parse(snap).map(data => componentFromData(data)).filter(Boolean);
  freshNodes();
}

export const history = {
  undoCount: 0,
  redoCount: 0,

  sync() {
    this.undoCount = past.length;
    this.redoCount = future.length;
  },

  /* Guarda o estado ANTES de uma alteração. Ignora repetidos (um arrasto
     cancelado com Esc não deixa entrada inútil). */
  push() {
    const snap = snapshot();
    if (past[past.length - 1] === snap) return;
    past.push(snap);
    if (past.length > MAX) past.shift();
    future = [];
    this.sync();
  },

  undo() { this.travel(past, future); },
  redo() { this.travel(future, past); },

  travel(from, to) {
    editor.tools.cancel(); // cancela arrasto ou tubo pela metade
    editor.simulation.pause();
    const current = snapshot();
    while (from.length && from[from.length - 1] === current) from.pop();
    if (from.length) {
      to.push(current);
      if (to.length > MAX) to.shift();
      restore(from.pop());
    }
    this.sync();
    changed();
  },
};
