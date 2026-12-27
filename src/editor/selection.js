/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
/* Componentes selecionados e as ações sobre eles. */
import { changed, engine } from './core.js';
import { editor } from './store.js';

export const selection = {
  list() { return engine.components.filter(c => c.selected); },
  clear() { engine.components.forEach(c => { c.selected = false; }); },
  all() {
    engine.components.forEach(c => { c.selected = true; });
    changed();
  },

  remove() {
    if (!this.list().length) return;
    editor.history.push();
    engine.components = engine.components.filter(c => !c.selected);
    changed();
  },

  flip() {
    const list = this.list().filter(c => c.constructor.flippable);
    if (!list.length) return;
    editor.history.push();
    list.forEach(c => c.flip());
    changed();
  },

  setOption(comp, key, value) {
    if (String(comp.options[key]) === String(value) || String(value).trim() === '') return;
    editor.history.push();
    comp.options[key] = value;
    comp.validateOptions();
    changed();
  },

  /* Posição digitada na janela de propriedades; `end` é 'init' ou 'end' nos tubos. */
  setPosition(comp, axis, value, end) {
    const pos = end ? { ...comp[end] } : { x: comp.x, y: comp.y };
    if (pos[axis] === value) return;
    editor.history.push();
    pos[axis] = value;
    if (end === 'init') comp.moveInit(pos);
    else if (end === 'end') comp.moveEnd(pos);
    else comp.move(pos.x, pos.y);
    changed();
  },

  /* Pergunta a opção editável do componente (texto, pressão, referência…). */
  async askOption(comp) {
    const option = comp.constructor.option;
    if (!option) return false;
    const value = await editor.language.prompt(option.prompt, comp.options[option.key]);
    if (value !== null) this.setOption(comp, option.key, value);
    return true;
  },
};
