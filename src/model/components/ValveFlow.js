/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
import { ComponentBase } from '../ComponentBase.js';

export class ValveFlow extends ComponentBase {
  static option = { key: 'conductance', prompt: 'promptConductance' };

  constructor(pos) {
    super(pos);
    this.type = 'ValveFlow';
    this.options = { conductance: 100 };
    this.color = undefined;
  }

  validateOptions() {
    this.options.conductance = Number(this.options.conductance);
    if (isNaN(this.options.conductance)) this.options.conductance = 100;
    if (this.options.conductance > 1000) this.options.conductance = 1000;
    if (this.options.conductance < 10) this.options.conductance = 10;
  }

  vias() {
    return [{ x: this.x, y: this.y }, { x: this.x, y: this.y - 50 }];
  }

  reset() {
    this.color = undefined;
  }

  update(ctx, engine, dt) {
    const [node1, node2] = this.vias().map((via) => engine.findNode(via));
    this.computeFlow(node1, node2, this.options.conductance, dt);
    this.color = 0.5 * (node1.pressure + node2.pressure);
  }

  near(pos) {
    return this.nearRect(this.x - 15, this.y - 40, this.x + 15, this.y - 10, pos);
  }

  draw(ctx) {
    this.drawPort(ctx, this.x, this.y, 0, -10, this.color);
    this.drawPort(ctx, this.x, this.y - 50, 0, 10, this.color);
    this.drawValveFlow(ctx);
  }

  drawValveFlow(ctx) {
    ctx.strokeStyle = this.tone(this.color);
    ctx.beginPath();
    ctx.moveTo(this.x, this.y - 10);
    ctx.lineTo(this.x, this.y - 40);
    ctx.stroke();

    ctx.strokeStyle = this.tone();
    ctx.fillStyle = this.tone();
    ctx.beginPath();
    ctx.arc(this.x - 25, this.y - 25, 22, -Math.PI * 0.16, Math.PI * 0.16);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(this.x + 25, this.y - 25, 22, Math.PI * 0.84, Math.PI * 1.16);
    ctx.stroke();
    this.drawArrow(ctx, this.x - 18, this.y - 15, this.x + 18, this.y - 35);
  }
}
