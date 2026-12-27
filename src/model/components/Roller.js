/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
import { lineWidth, textFont } from '../constants.js';
import { ComponentBase } from '../ComponentBase.js';

export class Roller extends ComponentBase {
  static option = { key: 'reference', prompt: 'promptReference' };

  constructor(pos) {
    super(pos);
    this.type = 'Roller';
    this.shift = 0;
    this.maxShift = 5;
    this.color = undefined;
    this.touching = false;
    this.options = { reference: '1.2' };
  }

  validateOptions() {
    if (this.options.reference.length > 3) this.options.reference = this.options.reference.slice(0, 3);
  }

  reset() {
    this.shift = 0;
  }

  // Aciona as válvulas de rolete com a mesma referência
  update(ctx, engine) {
    this.shift = 0;
    for (const comp of engine.components) {
      if ((comp.type === 'Cylinder1' || comp.type === 'Cylinder2') && this.nearCylinder(comp)) {
        this.shift = this.maxShift;
        break;
      }
    }
    for (const comp of engine.components) {
      if (comp.type === 'Valve32r' && this.options.reference === comp.options.reference) {
        comp.active = this.shift !== 0;
      }
    }
  }

  nearCylinder(cyl) {
    return cyl.y - 35 < this.y + 6 && cyl.y - 15 > this.y + 6
      && cyl.x + cyl.shift + 120 < this.x && cyl.x + cyl.shift + 145 > this.x;
  }

  near(pos) {
    return this.nearRect(this.x - 15, this.y - 40, this.x + 15, this.y, pos);
  }

  draw(ctx) {
    ctx.lineWidth = lineWidth;
    this.drawRectangle(ctx, this.x - 15, this.y - 35, this.x + 15, this.y - 15);

    ctx.font = textFont;
    ctx.fillStyle = this.tone(this.color);
    ctx.textAlign = 'center';
    ctx.fillText(this.options.reference, this.x, this.y - 20);
    ctx.textAlign = 'start';

    const posY = this.y - this.shift;
    for (const side of [-4, 4]) {
      ctx.beginPath();
      ctx.moveTo(this.x + side, posY - 4);
      ctx.lineTo(this.x + side, this.y - 15);
      ctx.stroke();
    }
    for (const radius of [6, 1]) {
      ctx.beginPath();
      ctx.arc(this.x, posY, radius, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
}
