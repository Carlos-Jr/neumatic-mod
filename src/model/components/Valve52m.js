/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
import { Valve52 } from './Valve52.js';

export class Valve52m extends Valve52 {
  static manual = true;

  constructor(pos) {
    super(pos);
    this.type = 'Valve52m';
  }

  nearPushButton(pos) {
    return this.nearActuator(90, pos);
  }

  draw(ctx) {
    super.draw(ctx);
    this.drawBody(ctx, this.shift.pos);
  }

  drawBody(ctx, shift) {
    const posX = this.x + shift;
    this.drawPaths(ctx, shift);
    this.drawBox(ctx, posX);
    this.drawSpring(ctx, posX + 30, this.y - 20);
    this.drawBox(ctx, posX - 60);
    this.drawPushLever(ctx, posX - 90, this.y - 20);
  }
}
