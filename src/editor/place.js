/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
/* Inserção de um componente novo no desenho. */
import { componentFromData, createComponent } from '@/model/index.js';
import { changed, engine } from './core.js';
import { gesture } from './gesture.js';
import { editor } from './store.js';
import { ghostFor } from './tools.js';

function startPipe(pos) {
  editor.history.push(); // um passo de desfazer por trecho
  gesture.pipeStart = pos;
  gesture.pipe = componentFromData({ type: 'Pipe', init: pos, end: pos });
  gesture.pipe.selected = true;
  engine.addComponent(gesture.pipe);
}

/* Tubo: o primeiro clique marca o início e cada clique seguinte fecha um
   trecho e começa outro dali. O traçado termina numa conexão existente ou num
   segundo clique no mesmo ponto; Esc e botão direito também o encerram. */
function placePipe(pos) {
  const pipe = gesture.pipe;
  if (!pipe) {
    startPipe(pos);
    return;
  }
  pipe.moveEnd(pos);
  pipe.selected = false;
  Object.assign(gesture, { pipe: null, pipeStart: null });
  const { init, end } = pipe;
  if (init.x === end.x && init.y === end.y) {
    engine.deleteComponent(pipe);
    return;
  }
  const connected = engine.components.some(c => c !== pipe && c.vias().some(v => v.x === end.x && v.y === end.y));
  if (!connected) startPipe({ ...end });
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
