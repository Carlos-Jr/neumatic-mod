/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
import { textFont } from '../constants.js';
import { Valve32 } from './Valve32.js';

export class Valve32r extends Valve32 {
  static option = { key: 'reference', prompt: 'promptReference' };

  constructor(pos) {
    super(pos);
    this.type = 'Valve32r';
    this.color = undefined;
    this.options = { flipped: false, reference: '1.2' };
  }

  validateOptions() {
    if (this.options.reference.length > 3) this.options.reference = this.options.reference.slice(0, 3);
  }

  drawBody(ctx, shift) {
    const posX = this.x + shift;
    this.drawPaths(ctx, shift);
    this.drawBoxes(ctx, posX);
    this.drawSpring(ctx, posX + 30, this.y - 20);
    this.drawPushRoller(ctx, posX - 50, this.y - 25);

    ctx.font = textFont;
    ctx.fillStyle = this.tone(this.color);
    ctx.textAlign = 'center';
    ctx.fillText(this.options.reference, posX - 66, this.y - 35);
    ctx.textAlign = 'start';
  }
}
