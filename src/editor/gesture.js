/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
/* Operação em andamento sobre o desenho (arrasto, tubo pela metade, peça
   sendo movida). O ponteiro preenche e o Esc desfaz. */
export const gesture = {
  move: null,           // componente preso na ferramenta Mover
  pipeEnd: null,        // ponta do tubo que está sendo movida: 'init' | 'end'
  pipeOrigin: null,     // posição original dessa ponta
  from: { x: 0, y: 0 }, // ponteiro e componente no início do Mover
  origin: { x: 0, y: 0 },
  group: [],            // componentes arrastados junto
  dragging: false,
  pipe: null,           // tubo sendo desenhado
  pipeStart: null,
  pan: null,            // { button, x, y }
  press: null,          // ponteiro apertado sobre o canvas
};

/* Deslocamentos dos componentes em relação ao ponteiro, com a origem. */
export function captureGroup(components, at) {
  return components.map(comp => (comp.type === 'Pipe'
    ? { comp, init: { ...comp.init }, end: { ...comp.end }, at }
    : { comp, x: comp.x, y: comp.y, at }));
}

export function moveGroup(group, pos) {
  for (const { comp, init, end, x, y, at } of group) {
    const dx = pos.x - at.x, dy = pos.y - at.y;
    if (comp.type === 'Pipe') {
      comp.moveInit({ x: init.x + dx, y: init.y + dy });
      comp.moveEnd({ x: end.x + dx, y: end.y + dy });
    } else comp.move(x + dx, y + dy);
  }
}

export function restoreGroup(group) {
  moveGroup(group.map(g => ({ ...g, at: { x: 0, y: 0 } })), { x: 0, y: 0 });
}
