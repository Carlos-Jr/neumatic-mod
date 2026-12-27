/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
import { airPressure, lineWidth, textFont } from '../constants.js';
import { ComponentBase } from '../ComponentBase.js';

export class Manometer extends ComponentBase {
  static flippable = true;

  constructor(pos) {
    super(pos);
    this.type = 'Manometer';
    this.pressure = airPressure;
    this.color = undefined;
    this.options = { flipped: false };
  }

  vias() {
    return [{ x: this.x, y: this.y }];
  }

  reset() {
    this.pressure = airPressure;
    this.color = undefined;
  }

  flip() {
    this.options.flipped = this.options.flipped !== true;
  }

  update(ctx, engine) {
    const [via1] = this.vias();
    this.pressure = engine.findNode(via1).pressure;
    this.color = this.pressure;
  }

  near(pos) {
    if (this.options.flipped) return this.nearRect(this.x - 15, this.y + 10, this.x + 15, this.y + 46, pos);
    return this.nearRect(this.x - 15, this.y - 10, this.x + 15, this.y - 46, pos);
  }

  draw(ctx) {
    ctx.lineWidth = lineWidth;
    const down = this.options.flipped;
    const center = this.y + (down ? 22 : -22);

    this.drawPort(ctx, this.x, this.y, 0, down ? 10 : -10, this.color);

    ctx.strokeStyle = this.tone(this.color);
    ctx.beginPath();
    ctx.arc(this.x, center, 12, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    this.drawArrow(ctx, this.x + 7, center + 7, this.x - 5, center - 5, this.color);
    ctx.stroke();

    ctx.font = textFont;
    ctx.fillStyle = this.tone(this.color);
    ctx.textAlign = 'center';
    ctx.fillText((this.pressure - airPressure).toFixed(1), this.x, this.y + (down ? 48 : -38));
    ctx.textAlign = 'start';
  }
}
