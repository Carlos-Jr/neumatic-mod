/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
import { LogicValve } from './LogicValve.js';

export class ValveAnd extends LogicValve {
  constructor(pos) {
    super(pos, 8);
    this.type = 'ValveAnd';
    this.color1w = undefined;
    this.color2w = undefined;
    this.color3w = undefined;
  }

  reset() {
    super.reset();
    this.color1w = undefined;
    this.color2w = undefined;
    this.color3w = undefined;
  }

  update(ctx, engine, dt) {
    const [node1, node2, node3] = this.nodes(engine);

    if (this.shift !== this.maxShift) this.computeFlow(node1, node3, this.conductance, dt);
    if (this.shift !== 0) this.computeFlow(node2, node3, this.conductance, dt);

    if (node1.pressure > node2.pressure + 0.1) this.shift = this.maxShift;
    if (node2.pressure > node1.pressure + 0.1) this.shift = 0;

    this.color1 = this.color1w = node1.pressure;
    this.color2 = this.color2w = node2.pressure;
    this.color3 = this.color3w = node3.pressure;
  }

  draw(ctx) {
    this.drawInputs(ctx, 10);
    this.drawPressures(ctx);
    this.drawValveAnd(ctx);
    this.drawMovement(ctx);
  }

  drawPressures(ctx) {
    ctx.fillStyle = this.fill(this.color1w);
    ctx.fillRect(this.x - 30, this.y + 17, 14, 26);
    ctx.fillStyle = this.fill(this.color2w);
    ctx.fillRect(this.x + 14, this.y + 17, 15, 26);
    ctx.fillStyle = this.fill(this.color3w);
    ctx.fillRect(this.x - 16, this.y + 17, 32, 26);
  }

  drawValveAnd(ctx) {
    this.drawRectangle(ctx, this.x - 30, this.y + 17, this.x + 30, this.y + 43);

    ctx.strokeStyle = this.tone();
    for (const [x, from, to] of [[-15, 17, 26], [-15, 43, 34], [15, 17, 26], [15, 43, 34]]) {
      ctx.beginPath();
      ctx.moveTo(this.x + x, this.y + from);
      ctx.lineTo(this.x + x, this.y + to);
      ctx.stroke();
    }
  }

  drawMovement(ctx) {
    const posX = this.x + this.shift;
    ctx.beginPath();
    ctx.moveTo(posX - 25, this.y + 21);
    ctx.lineTo(posX - 25, this.y + 39);
    ctx.moveTo(posX - 25, this.y + 30);
    ctx.lineTo(posX + 17, this.y + 30);
    ctx.moveTo(posX + 17, this.y + 21);
    ctx.lineTo(posX + 17, this.y + 39);
    ctx.stroke();
  }
}
