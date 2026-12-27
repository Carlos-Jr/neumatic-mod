/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
// Base das válvulas "ou" e "e": duas entradas, uma saída e um obturador.
import { conductanceBase } from '../constants.js';
import { ComponentBase } from '../ComponentBase.js';

export class LogicValve extends ComponentBase {
  constructor(pos, maxShift) {
    super(pos);
    this.shift = maxShift * 0.5;
    this.maxShift = maxShift;
    this.conductance = conductanceBase;
    this.color1 = undefined;
    this.color2 = undefined;
    this.color3 = undefined;
  }

  vias() {
    return [
      { x: this.x - 40, y: this.y + 30 },
      { x: this.x + 40, y: this.y + 30 },
      { x: this.x, y: this.y },
    ];
  }

  nodes(engine) {
    return this.vias().map((via) => engine.findNode(via));
  }

  reset() {
    this.shift = this.maxShift * 0.5;
    this.color1 = undefined;
    this.color2 = undefined;
    this.color3 = undefined;
  }

  near(pos) {
    return this.nearRect(this.x - 30, this.y + 15, this.x + 30, this.y + 45, pos);
  }

  drawInputs(ctx, size) {
    this.drawPort(ctx, this.x - 40, this.y + 30, size, 0, this.color1);
    this.drawPort(ctx, this.x + 40, this.y + 30, -size, 0, this.color2);
    this.drawPort(ctx, this.x, this.y, 0, 17, this.color3);
  }
}
