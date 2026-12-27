/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
import { Valve32 } from './Valve32.js';

export class Valve32m extends Valve32 {
  static manual = true;

  constructor(pos) {
    super(pos);
    this.type = 'Valve32m';
  }

  nearPushButton(pos) {
    return this.nearActuator(50, pos);
  }

  drawBody(ctx, shift) {
    const posX = this.x + shift;
    this.drawPaths(ctx, shift);
    this.drawBoxes(ctx, posX);
    this.drawSpring(ctx, posX + 30, this.y - 20);
    this.drawPushLever(ctx, posX - 50, this.y - 20);
  }
}
