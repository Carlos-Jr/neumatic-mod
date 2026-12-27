/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
import { conductanceBase, snap } from '../constants.js';
import { ComponentBase } from '../ComponentBase.js';

export class Pipe extends ComponentBase {
  constructor(posInit, posEnd) {
    super(posInit);
    this.type = 'Pipe';
    this.init = { x: snap(posInit.x), y: snap(posInit.y) };
    this.end = { x: snap(posEnd.x), y: snap(posEnd.y) };
    this.conductance = conductanceBase;
    this.color = undefined;
  }

  vias() {
    return [this.init, this.end];
  }

  reset() {
    this.color = undefined;
  }

  update(ctx, engine, dt) {
    const [node1, node2] = this.vias().map((via) => engine.findNode(via));
    this.computeFlow(node1, node2, this.conductance, dt);
    this.color = 0.5 * (node1.pressure + node2.pressure);
  }

  moveInit(pos) {
    this.init = { x: snap(pos.x), y: snap(pos.y) };
  }

  moveEnd(pos) {
    this.end = { x: snap(pos.x), y: snap(pos.y) };
  }

  near(pos) {
    if (this.nearPos(this.init, pos)) return 'init';
    if (this.nearPos(this.end, pos)) return 'end';
    return null;
  }

  draw(ctx) {
    this.drawPipe(ctx, this.color);
  }

  serialize() {
    return { type: this.type, stamp: this.timestamp, init: this.init, end: this.end };
  }
}
