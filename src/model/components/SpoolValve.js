/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
// Base das válvulas direcionais: carretel que desliza entre duas posições.
import { activateValvesTouchingBody, conductanceBase } from '../constants.js';
import { ComponentBase } from '../ComponentBase.js';

export class SpoolValve extends ComponentBase {
  // ports = número de campos color1..colorN
  constructor(pos, max, speed, ports) {
    super(pos);
    this.shift = { min: 0, max, pos: 0, speed };
    this.conductance = conductanceBase;
    this.active = false;
    this.ports = ports;
    this.clearColors();
  }

  clearColors() {
    for (let i = 1; i <= this.ports; i++) this[`color${i}`] = undefined;
  }

  setColors(nodes) {
    nodes.forEach((node, i) => { this[`color${i + 1}`] = node.pressure; });
  }

  nodes(engine) {
    return this.vias().map((via) => engine.findNode(via));
  }

  reset() {
    this.shift.pos = this.shift.min;
    this.active = false;
    this.clearColors();
  }

  moveSpool(dt) {
    const { shift } = this;
    if (this.active) {
      if (shift.pos < shift.max) shift.pos += dt * shift.speed;
      if (shift.pos > shift.max) shift.pos = shift.max;
    } else {
      if (shift.pos > shift.min) shift.pos -= dt * shift.speed;
      if (shift.pos < shift.min) shift.pos = shift.min;
    }
  }

  // Área do acionador manual, à esquerda do corpo (offset = borda esquerda do corpo)
  nearActuator(offset, pos) {
    if (this.nearRect(this.x - offset - 20 + this.shift.pos, this.y - 35,
      this.x - offset + this.shift.pos, this.y - 15, pos)) return true;
    if (activateValvesTouchingBody) return this.near(pos);
    return false;
  }
}
