/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
/* Instâncias do modelo, fora do Vue (a física e o canvas não passam pelo
   proxy), e o aviso de que o esquema mudou. */
import { markRaw } from 'vue';
import { Engine, MotionRecorder, Node } from '@/model/index.js';
import { editor } from './store.js';

export const engine = markRaw(new Engine());
export const recorder = markRaw(new MotionRecorder());

let nodesStale = true;

/* Depois de qualquer alteração: redesenha e atualiza os painéis. */
export function changed() {
  nodesStale = true;
  editor.rev += 1;
  editor.files.checkDirty();
  editor.view.redraw();
}

/* Recria os nós da rede sem perder a pressão dos que continuam no lugar. */
export function syncNodes() {
  if (!nodesStale) return;
  const before = new Map(engine.nodes.map(n => [n.x + ',' + n.y, n]));
  engine.createNodes();
  engine.nodes.forEach((node, i) => {
    const old = before.get(node.x + ',' + node.y);
    if (old instanceof Node) engine.nodes[i] = old;
  });
  nodesStale = false;
}

export function freshNodes() {
  engine.createNodes();
  nodesStale = false;
}

/* Cópia em texto do esquema, para o histórico e para saber se há o que salvar. */
export function snapshot() {
  return JSON.stringify(engine.components.map(c => c.serialize()));
}
