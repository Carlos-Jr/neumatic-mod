/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
/* Inserção de um componente novo no desenho. */
import { componentFromData, createComponent } from '@/model/index.js';
import { changed, engine } from './core.js';
import { gesture } from './gesture.js';
import { editor } from './store.js';
import { ghostFor } from './tools.js';

/* Tubo: o primeiro clique marca o início e o segundo o fim. */
function placePipe(pos) {
  if (!gesture.pipe) {
    editor.history.push();
    gesture.pipeStart = pos;
    gesture.pipe = componentFromData({ type: 'Pipe', init: pos, end: pos });
    gesture.pipe.selected = true;
    engine.addComponent(gesture.pipe);
    return;
  }
  const pipe = gesture.pipe;
  pipe.moveEnd(pos);
  pipe.selected = false;
  if (pipe.init.x === pipe.end.x && pipe.init.y === pipe.end.y) engine.deleteComponent(pipe);
  Object.assign(gesture, { pipe: null, pipeStart: null });
}

export function placeComponent(type, pos) {
  if (type === 'Pipe') {
    placePipe(pos);
    return;
  }
  editor.history.push();
  const comp = createComponent(type, pos);
  engine.addComponent(comp);
  if (editor.tools.current === 'component') editor.view.ghost = ghostFor(type, pos);
  /* texto e referência são perguntados logo ao inserir */
  const key = comp.constructor.option?.key;
  if (key === 'text' || key === 'reference') editor.selection.askOption(comp).then(changed);
}
