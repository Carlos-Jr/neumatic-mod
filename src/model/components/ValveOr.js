/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
import { LogicValve } from './LogicValve.js';

export class ValveOr extends LogicValve {
  constructor(pos) {
    super(pos, 28);
    this.type = 'ValveOr';
  }

  update(ctx, engine, dt) {
    const [node1, node2, node3] = this.nodes(engine);

    if (this.shift !== this.maxShift) this.computeFlow(node2, node3, this.conductance, dt);
    if (this.shift !== 0) this.computeFlow(node1, node3, this.conductance, dt);

    if (this.shift !== this.maxShift && node1.pressure > node2.pressure + 0.1) this.shift = this.maxShift;
    if (this.shift !== 0 && node2.pressure > node1.pressure + 0.1) this.shift = 0;

    this.color1 = node1.pressure;
    this.color2 = node2.pressure;
    this.color3 = node3.pressure;
  }

  draw(ctx) {
    this.drawInputs(ctx, 12);
    this.drawValveOr(ctx);
    this.drawMovement(ctx);
  }

  drawValveOr(ctx) {
    ctx.strokeStyle = this.tone(this.color1);
    ctx.beginPath();
    ctx.moveTo(this.x - 18, this.y + 20);
    ctx.lineTo(this.x - 28, this.y + 30);
    ctx.lineTo(this.x - 18, this.y + 40);
    ctx.stroke();

    ctx.strokeStyle = this.tone(this.color2);
    ctx.beginPath();
    ctx.moveTo(this.x + 18, this.y + 20);
    ctx.lineTo(this.x + 28, this.y + 30);
    ctx.lineTo(this.x + 18, this.y + 40);
    ctx.stroke();

    this.drawRectangle(ctx, this.x - 30, this.y + 17, this.x + 30, this.y + 43);
  }

  drawMovement(ctx) {
    ctx.strokeStyle = this.tone();
    ctx.beginPath();
    ctx.arc(this.x + this.shift - 14, this.y + 30, 8, 0, Math.PI * 2);
    ctx.stroke();
  }
}
