/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
import { Valve32 } from './Valve32.js';

export class Valve32b extends Valve32 {
  static manual = true;

  constructor(pos) {
    super(pos);
    this.type = 'Valve32b';
    this.timeActive = 0;
    this.maxTimeActive = 200;
  }

  reset() {
    super.reset();
    this.timeActive = 0;
  }

  update(ctx, engine, dt) {
    // Botão: desarma sozinho depois de um tempo acionado
    if (this.shift.pos === this.shift.max) {
      this.timeActive += dt * 1000;
      if (this.timeActive > this.maxTimeActive) this.active = false;
    }
    if (this.shift.pos === this.shift.min) this.timeActive = 0;
    super.update(ctx, engine, dt);
  }

  nearPushButton(pos) {
    return this.nearActuator(50, pos);
  }

  drawBody(ctx, shift) {
    const posX = this.x + shift;
    this.drawPaths(ctx, shift);
    this.drawBoxes(ctx, posX);
    this.drawSpring(ctx, posX + 30, this.y - 20);
    this.drawPushButton(ctx, posX - 50, this.y - 20);
  }
}
