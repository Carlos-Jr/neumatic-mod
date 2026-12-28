/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
/* Retrato da seleção para a janela de propriedades. O modelo não é reativo:
   a cada alteração (editor.rev) sai um objeto novo. */
import { computed } from 'vue';
import { editor, engine } from '@/editor/index.js';
import { cylinderLetter } from '@/model/index.js';

const ids = new WeakMap();
let next = 0;
const idOf = comp => ids.get(comp) ?? ids.set(comp, ++next).get(comp);

/* limites e tipo de campo de cada opção editável */
export const OPTION_FIELDS = {
  text: { label: 'propText', hint: 'limitText' },
  conductance: { label: 'propConductance', hint: 'limitConductance', number: true, min: 10, max: 1000, step: 10 },
  pressure: { label: 'propPressure', hint: 'limitPressure', number: true, min: 0.5, max: 6, step: 0.5 },
  reference: { label: 'propReference', hint: 'limitReference' },
  massLoad: { label: 'propMassLoad', hint: 'limitMassLoad', number: true, min: 0, step: 1 },
};

export const info = computed(() => {
  void editor.rev;
  const list = editor.selection.list();
  const flippable = list.some(c => c.constructor.flippable);
  if (list.length !== 1) return { count: list.length, flippable };
  const [comp] = list;
  const key = comp.constructor.option?.key;
  return {
    count: 1, flippable, comp, id: idOf(comp), type: comp.type, letter: cylinderLetter(engine, comp),
    points: comp.type === 'Pipe'
      ? [{ end: 'init', label: 'propStart', ...comp.init }, { end: 'end', label: 'propEnd', ...comp.end }]
      : [{ end: null, label: '', x: comp.x, y: comp.y }],
    key, value: key ? comp.options[key] : undefined,
  };
});
