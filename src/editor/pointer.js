/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
/* Mouse e toque sobre o desenho. */
import { compInRect } from '@/model/index.js';
import { changed, engine } from './core.js';
import { captureGroup, gesture, moveGroup } from './gesture.js';
import { placeComponent } from './place.js';
import { editor } from './store.js';

const hit = pos => engine.components.find(c => c.near(pos));

/* Posição do ponteiro em coordenadas do desenho. */
function locate(ev) {
  const view = editor.view, box = view.element().getBoundingClientRect();
  return { x: (ev.clientX - box.left - view.pan.x) / view.zoom, y: (ev.clientY - box.top - view.pan.y) / view.zoom };
}

function selectDown(pos, ev) {
  const comp = hit(pos);
  if (!comp) {
    if (!ev.shiftKey) editor.selection.clear();
    editor.view.selectionRect = { x1: pos.x, y1: pos.y, x2: pos.x, y2: pos.y };
    return;
  }
  if (ev.shiftKey) comp.selected = !comp.selected;
  else if (!comp.selected) {
    editor.selection.clear();
    comp.selected = true;
  }
  /* sem arrasto durante a simulação, para o clique nas válvulas ficar livre */
  if (editor.simulation.active) return;
  const list = editor.selection.list();
  if (!list.length) return;
  editor.history.push();
  gesture.dragging = true;
  gesture.group = captureGroup(list, pos);
}

/* Ferramenta Mover: o primeiro clique pega, o segundo solta. */
function moveDown(pos) {
  const move = gesture.move;
  if (move) {
    drag(pos);
    move.selected = false;
    Object.assign(gesture, { move: null, pipeEnd: null, group: [] });
    editor.tools.current = null;
    editor.pointer.grabbing = false;
    return;
  }
  const comp = hit(pos);
  if (!comp) return;
  editor.history.push();
  const near = comp.near(pos);
  gesture.group = captureGroup(editor.selection.list().filter(c => c !== comp), pos);
  gesture.move = comp;
  comp.selected = true;
  gesture.from = pos;
  gesture.origin = { x: comp.x, y: comp.y };
  if (comp.type === 'Pipe') {
    gesture.pipeEnd = near;
    gesture.pipeOrigin = { ...comp[near] };
  }
  editor.pointer.grabbing = true;
}

function drag(pos) {
  const move = gesture.move;
  if (gesture.pipeEnd === 'init') move.moveInit(pos);
  else if (gesture.pipeEnd === 'end') move.moveEnd(pos);
  else {
    move.move(pos.x - gesture.from.x + gesture.origin.x, pos.y - gesture.from.y + gesture.origin.y);
    moveGroup(gesture.group, pos);
  }
}

/* Ferramentas de um clique sobre um componente. */
const onComponent = {
  Delete(comp) {
    editor.history.push();
    engine.deleteComponent(comp);
    editor.tools.current = null;
  },
  Flip(comp) {
    if (!comp.constructor.flippable) return;
    editor.history.push();
    comp.flip();
  },
  Options(comp) {
    editor.tools.current = null;
    editor.properties.edit(comp);
  },
};

export const pointer = {
  position: null, // última posição sobre o desenho
  grabbing: false,
  panning: false,

  down(ev) {
    document.activeElement?.blur?.();
    ev.preventDefault();
    const view = editor.view;
    if (ev.button === 1 || (ev.button === 0 && editor.keyboard.space)) {
      gesture.pan = { button: ev.button, x: ev.clientX - view.pan.x, y: ev.clientY - view.pan.y };
      this.panning = true;
      return;
    }
    if (ev.button !== 0) return;
    const pos = this.position = locate(ev);
    gesture.press = true;

    /* os acionamentos manuais respondem com qualquer ferramenta */
    for (const comp of engine.components) {
      if (comp.constructor.manual && comp.nearPushButton(pos)) comp.active = !comp.active;
    }

    const tool = editor.tools.current;
    if (tool === 'component') placeComponent(editor.tools.type, pos);
    else if (tool === 'Move') moveDown(pos);
    else if (tool === null || tool === 'Select') selectDown(pos, ev);
    else {
      const comp = hit(pos);
      if (comp) onComponent[tool]?.(comp);
    }
    changed();
  },

  move(ev) {
    const view = editor.view;
    if (!view.element()) return;
    if (gesture.pan) {
      view.pan.x = ev.clientX - gesture.pan.x;
      view.pan.y = ev.clientY - gesture.pan.y;
      view.redraw();
      return;
    }
    const busy = gesture.press || gesture.move || gesture.pipe;
    if (!busy && ev.target !== view.element()) return;
    const pos = this.position = locate(ev);
    if (view.selectionRect) {
      view.selectionRect.x2 = pos.x;
      view.selectionRect.y2 = pos.y;
    } else if (gesture.dragging) moveGroup(gesture.group, pos);
    else if (gesture.pipe) gesture.pipe.moveEnd(pos);
    else if (gesture.move) drag(pos);
    else if (view.ghost) view.ghost.move(pos.x, pos.y);
    else return;
    view.redraw();
  },

  up(ev) {
    gesture.press = false;
    if (gesture.pan) {
      if (ev.button !== gesture.pan.button) return;
      gesture.pan = null;
      this.panning = false;
      return;
    }
    if (gesture.dragging) {
      Object.assign(gesture, { dragging: false, group: [] });
      changed();
      return;
    }
    const rect = editor.view.selectionRect;
    if (!rect) return;
    const [x1, x2] = [rect.x1, rect.x2].sort((a, b) => a - b);
    const [y1, y2] = [rect.y1, rect.y2].sort((a, b) => a - b);
    engine.components.forEach(c => { if (compInRect(c, x1, y1, x2, y2)) c.selected = true; });
    editor.view.selectionRect = null;
    changed();
  },

  /* Duplo clique abre as propriedades. Com a simulação rodando não, porque
     cliques seguidos numa válvula são acionamentos. */
  double(ev) {
    const tool = editor.tools.current;
    if (editor.simulation.active || (tool !== null && tool !== 'Select')) return;
    const comp = hit(locate(ev));
    if (comp) editor.properties.edit(comp);
  },

  leave() {
    if (!gesture.press && !gesture.move && !gesture.pipe) this.position = null;
  },

  wheel(ev) {
    const box = editor.view.element().getBoundingClientRect();
    editor.view.zoomStep(ev.deltaY < 0 ? 1 : -1, ev.clientX - box.left, ev.clientY - box.top);
  },

  /* Componente arrastado da paleta e solto no desenho. */
  drop(ev, type) {
    const pos = this.position = locate(ev);
    editor.tools.cancel();
    editor.simulation.pause();
    /* o tubo precisa da ferramenta: o fim é marcado com um clique */
    if (type === 'Pipe') editor.tools.draw(type);
    placeComponent(type, pos);
    changed();
  },
};
