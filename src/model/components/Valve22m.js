/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
import { lineWidth } from '../constants.js';
import { SpoolValve } from './SpoolValve.js';

export class Valve22m extends SpoolValve {
  static flippable = true;
  static manual = true;

  constructor(pos) {
    super(pos, 30, 250, 2);
    this.type = 'Valve22m';
    this.options = { flipped: false };
  }

  vias() {
    return [{ x: this.x, y: this.y }, { x: this.x, y: this.y - 50 }];
  }

  flip() {
    this.options.flipped = !this.options.flipped;
  }

  update(ctx, engine, dt) {
    const [node1, node2] = this.nodes(engine);
    const open = this.options.flipped ? this.shift.min : this.shift.max;
    if (this.shift.pos === open) this.computeFlow(node1, node2, this.conductance, dt);
    this.moveSpool(dt);
    this.setColors([node1, node2]);
  }

  near(pos) {
    return this.nearRect(this.x - 45 + this.shift.pos, this.y - 40,
      this.x + 15 + this.shift.pos, this.y - 10, pos);
  }

  nearPushButton(pos) {
    return this.nearActuator(45, pos);
  }

  draw(ctx) {
    this.drawPort(ctx, this.x, this.y, 0, -10, this.color1);
    this.drawPort(ctx, this.x, this.y - 50, 0, 10, this.color2);
    this.drawBody(ctx, this.shift.pos);
  }

  drawBody(ctx, shift) {
    const posX = this.x + shift;

    if (this.options.flipped) {
      if (shift === this.shift.min) {
        this.drawTap(ctx, posX - 30, this.y - 10, posX - 30, this.y - 20);
        this.drawTap(ctx, posX - 30, this.y - 40, posX - 30, this.y - 30);
        this.drawArrow(ctx, posX, this.y - 10, posX, this.y - 40 + lineWidth, this.color1);
      } else {
        this.drawArrow(ctx, posX, this.y - 10, posX, this.y - 40 + lineWidth);
        this.drawTap(ctx, posX - 30, this.y - 10, posX - 30, this.y - 20, this.color1);
        this.drawTap(ctx, posX - 30, this.y - 40, posX - 30, this.y - 30, this.color2);
      }
    } else if (shift === this.shift.min) {
      this.drawTap(ctx, posX, this.y - 10, posX, this.y - 20, this.color1);
      this.drawTap(ctx, posX, this.y - 40, posX, this.y - 30, this.color2);
      this.drawArrow(ctx, posX - 30, this.y - 10, posX - 30, this.y - 40 + lineWidth);
    } else {
      this.drawArrow(ctx, posX - 30, this.y - 10, posX - 30, this.y - 40 + lineWidth, this.color1);
      this.drawTap(ctx, posX, this.y - 10, posX, this.y - 20);
      this.drawTap(ctx, posX, this.y - 40, posX, this.y - 30);
    }

    this.drawRectangle(ctx, posX - 45, this.y - 10, posX - 15, this.y - 40);
    this.drawRectangle(ctx, posX - 15, this.y - 10, posX + 15, this.y - 40);
    this.drawSpring(ctx, posX + 15, this.y - 20);
    this.drawPushLever(ctx, posX - 45, this.y - 20);
  }
}
