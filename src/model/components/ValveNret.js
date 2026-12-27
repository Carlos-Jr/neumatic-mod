/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
import { conductanceBase } from '../constants.js';
import { ComponentBase } from '../ComponentBase.js';

export class ValveNret extends ComponentBase {
  static flippable = true;

  constructor(pos) {
    super(pos);
    this.type = 'ValveNret';
    this.conductance = conductanceBase;
    this.minPressure = 0.02; // bar
    this.active = false;
    this.options = { flipped: false };
    this.color1 = undefined;
    this.color2 = undefined;
  }

  vias() {
    return [{ x: this.x, y: this.y }, { x: this.x, y: this.y - 50 }];
  }

  reset() {
    this.active = false;
    this.color1 = undefined;
    this.color2 = undefined;
  }

  update(ctx, engine, dt) {
    const [node1, node2] = this.vias().map((via) => engine.findNode(via));
    const dpress = this.options.flipped
      ? node2.pressure - node1.pressure
      : node1.pressure - node2.pressure;
    this.active = dpress > this.minPressure;
    if (this.active) this.computeFlow(node1, node2, this.conductance, dt);
    this.color1 = node1.pressure;
    this.color2 = node2.pressure;
  }

  flip() {
    this.options.flipped = !this.options.flipped;
  }

  near(pos) {
    return this.nearRect(this.x - 10, this.y - 40, this.x + 10, this.y - 10, pos);
  }

  draw(ctx) {
    this.drawPort(ctx, this.x, this.y, 0, -10, this.color1);
    this.drawPort(ctx, this.x, this.y - 50, 0, 10, this.color2);
    if (this.options.flipped) this.drawValveNretFlipped(ctx);
    else this.drawValveNret(ctx);
  }

  drawSegment(ctx, color, fromY, toY) {
    ctx.strokeStyle = this.tone(color);
    ctx.beginPath();
    ctx.moveTo(this.x, fromY);
    ctx.lineTo(this.x, toY);
    ctx.stroke();
  }

  drawBall(ctx, y) {
    ctx.strokeStyle = this.tone();
    ctx.beginPath();
    ctx.arc(this.x, y, 6, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Sede do lado de baixo (side = 1) ou de cima (flipped)
  drawSeat(ctx, color, tip, apex, wing) {
    ctx.strokeStyle = this.tone(color);
    ctx.beginPath();
    ctx.lineTo(this.x, tip);
    ctx.lineTo(this.x, apex);
    ctx.lineTo(this.x - 10, wing);
    ctx.lineTo(this.x, apex);
    ctx.lineTo(this.x + 10, wing);
    ctx.stroke();
  }

  drawValveNretFlipped(ctx) {
    this.drawSeat(ctx, this.color2, this.y - 40, this.y - 35, this.y - 25);
    this.drawSegment(ctx, this.color1, this.y - (this.active === false ? 18 : 14), this.y - 10);
    this.drawBall(ctx, this.y - (this.active === false ? 24 : 20));
  }

  drawValveNret(ctx) {
    this.drawSeat(ctx, this.color1, this.y - 10, this.y - 15, this.y - 25);
    ctx.beginPath();
    this.drawSegment(ctx, this.color2, this.y - (this.active === false ? 32 : 36), this.y - 40);
    this.drawBall(ctx, this.y - (this.active === false ? 26 : 30));
    ctx.stroke();
  }
}
