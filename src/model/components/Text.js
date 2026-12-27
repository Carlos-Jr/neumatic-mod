/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
import { grid, lineWidth, snap, textFont } from '../constants.js';
import { ComponentBase } from '../ComponentBase.js';

export class Text extends ComponentBase {
  static option = { key: 'text', prompt: 'promptText' };

  constructor(pos) {
    super(pos);
    this.x = snap(pos.x, grid * 0.5);
    this.y = snap(pos.y, grid * 0.5);
    this.type = 'Text';
    this.width = 30;
    this.grid = grid * 0.5;
    this.color = undefined;
    this.options = { text: 'Text' };
  }

  near(pos) {
    return this.nearRect(this.x, this.y - 10, this.x + this.width, this.y + 5, pos);
  }

  validateOptions() {
    if (this.options.text.length > 150) this.options.text = this.options.text.slice(0, 150);
  }

  draw(ctx) {
    const metrics = ctx.measureText(this.options.text);
    this.width = metrics.width + 10;
    ctx.lineWidth = lineWidth;
    ctx.font = textFont;
    ctx.fillStyle = this.tone(this.color);
    ctx.fillText(this.options.text, this.x, this.y + 5);
  }
}
