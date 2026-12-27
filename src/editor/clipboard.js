/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
/* Copiar, recortar e colar componentes. */
import { componentFromData, grid } from '@/model/index.js';
import { changed, engine } from './core.js';
import { editor } from './store.js';

const snap = v => Math.round(v / grid) * grid;
let items = [];

export const clipboard = {
  count: 0,

  copy() {
    const list = editor.selection.list();
    if (!list.length) return;
    items = list.map(c => JSON.parse(JSON.stringify(c.serialize())));
    this.count = items.length;
  },

  cut() {
    if (!editor.selection.list().length) return;
    this.copy();
    editor.selection.remove();
  },

  /* Cola centrado no ponteiro (ou um pouco ao lado do original). */
  paste() {
    if (!items.length) return;
    editor.history.push();
    const points = items.flatMap(d => (d.type === 'Pipe' ? [d.init, d.end] : [{ x: d.x || 0, y: d.y || 0 }]));
    const mid = axis => points.reduce((sum, p) => sum + p[axis], 0) / points.length;
    const at = editor.pointer.position;
    const dx = (at ? snap(at.x) : mid('x') + 20) - mid('x');
    const dy = (at ? snap(at.y) : mid('y') + 20) - mid('y');
    const move = p => ({ x: snap((p.x || 0) + dx), y: snap((p.y || 0) + dy) });
    editor.selection.clear();
    for (const data of items) {
      const copy = JSON.parse(JSON.stringify(data));
      delete copy.stamp; // a cópia é um componente novo
      Object.assign(copy, copy.type === 'Pipe' ? { init: move(copy.init), end: move(copy.end) } : move(copy));
      const comp = componentFromData(copy);
      if (!comp) continue;
      comp.selected = true;
      engine.addComponent(comp);
    }
    changed();
  },
};
