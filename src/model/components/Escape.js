/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
import { airPressure, lineWidth } from '../constants.js';
import { ComponentBase } from '../ComponentBase.js';

export class Escape extends ComponentBase {
  constructor(pos) {
    super(pos);
    this.type = 'Escape';
    this.pressure = airPressure;
    this.color = undefined;
  }

  vias() {
    return [{ x: this.x, y: this.y }];
  }

  update(ctx, engine) {
    const [via1] = this.vias();
    const node = engine.findNode(via1);
    node.pressure = this.pressure;
    node.mass = node.pressure * node.volume;
  }

  near(pos) {
    return this.nearRect(this.x - 5, this.y, this.x + 5, this.y + 18, pos);
  }

  draw(ctx) {
    ctx.lineWidth = lineWidth;
    this.drawPort(ctx, this.x, this.y, 0, 10, this.color);
    ctx.beginPath();
    ctx.moveTo(this.x, this.y + 10);
    ctx.lineTo(this.x - 6, this.y + 10);
    ctx.lineTo(this.x, this.y + 20);
    ctx.lineTo(this.x + 6, this.y + 10);
    ctx.lineTo(this.x, this.y + 10);
    ctx.stroke();
  }
}
