/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
import { airPressure, compressorPressure, lineWidth } from '../constants.js';
import { ComponentBase } from '../ComponentBase.js';

export class Compressor extends ComponentBase {
  static option = { key: 'pressure', prompt: 'promptPressure' };

  constructor(pos) {
    super(pos);
    this.type = 'Compressor';
    this.color = undefined;
    this.options = { pressure: compressorPressure };
  }

  vias() {
    return [{ x: this.x, y: this.y }];
  }

  reset() {
    this.color = undefined;
  }

  validateOptions() {
    this.options.pressure = Number(this.options.pressure);
    if (isNaN(this.options.pressure)) this.options.pressure = compressorPressure;
    if (this.options.pressure > compressorPressure) this.options.pressure = compressorPressure;
    if (this.options.pressure < 0.5) this.options.pressure = 0.5;
  }

  update(ctx, engine) {
    const [via1] = this.vias();
    const node = engine.findNode(via1);
    node.pressure = this.options.pressure + airPressure;
    node.mass = node.pressure * node.volume;
    this.color = node.pressure;
  }

  near(pos) {
    return this.nearRect(this.x - 8, this.y + 5, this.x + 8, this.y + 25, pos);
  }

  draw(ctx) {
    ctx.lineWidth = lineWidth;
    this.drawPort(ctx, this.x, this.y, 0, 10, this.color);
    ctx.beginPath();
    ctx.arc(this.x, this.y + 10 + 7, 7, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(this.x, this.y + 10 + 7, 2, 0, Math.PI * 2);
    ctx.stroke();
  }
}
