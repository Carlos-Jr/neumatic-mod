/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
// Base das válvulas 3/2: vias, escoamento e símbolos das duas posições.
import { lineWidth } from '../constants.js';
import { SpoolValve } from './SpoolValve.js';

export class Valve32 extends SpoolValve {
  static flippable = true;

  constructor(pos, ports = 3) {
    super(pos, 40, 250, ports);
    this.options = { flipped: false };
  }

  vias() {
    return [{ x: this.x, y: this.y }, { x: this.x, y: this.y - 50 }, { x: this.x + 20, y: this.y }];
  }

  flip() {
    this.options.flipped = !this.options.flipped;
  }

  flow32(node1, node2, node3, dt) {
    const rest = this.options.flipped ? [node1, node2] : [node2, node3];
    const worked = this.options.flipped ? [node2, node3] : [node1, node2];
    if (this.shift.pos === this.shift.min) this.computeFlow(...rest, this.conductance, dt);
    if (this.shift.pos === this.shift.max) this.computeFlow(...worked, this.conductance, dt);
  }

  update(ctx, engine, dt) {
    const nodes = this.nodes(engine);
    this.flow32(...nodes, dt);
    this.moveSpool(dt);
    this.setColors(nodes);
  }

  near(pos) {
    return this.nearRect(this.x - 50 + this.shift.pos, this.y - 40,
      this.x + 30 + this.shift.pos, this.y - 10, pos);
  }

  draw(ctx) {
    this.drawPort(ctx, this.x, this.y, 0, -10, this.color1);
    this.drawPort(ctx, this.x, this.y - 50, 0, 10, this.color2);
    this.drawPort(ctx, this.x + 20, this.y, 0, -10, this.color3);
    this.drawBody(ctx, this.shift.pos);
  }

  drawPaths(ctx, shift) {
    const posX = this.x + shift;
    const y = this.y;

    if (this.options.flipped) {
      if (shift === this.shift.min) {
        this.drawArrow(ctx, posX, y - 10, posX, y - 40 + lineWidth, this.color1);
        this.drawTap(ctx, posX + 20, y - 10, posX + 20, y - 20, this.color3);
        this.drawArrow(ctx, posX - 40, y - 40, posX - 20, y - 10 - lineWidth);
        this.drawTap(ctx, posX - 40, y - 10, posX - 40, y - 20);
      } else {
        this.drawArrow(ctx, posX, y - 10, posX, y - 40 + lineWidth);
        this.drawTap(ctx, posX + 20, y - 10, posX + 20, y - 20);
        this.drawArrow(ctx, posX - 40, y - 40, posX - 20, y - 10 - lineWidth, this.color3);
        this.drawTap(ctx, posX - 40, y - 10, posX - 40, y - 20, this.color1);
      }
    } else if (shift === this.shift.min) {
      this.drawArrow(ctx, posX, y - 40, posX + 20, y - 10 - lineWidth, this.color2);
      this.drawTap(ctx, posX, y - 10, posX, y - 20, this.color1);
      this.drawArrow(ctx, posX - 40, y - 10, posX - 40, y - 40 + lineWidth);
      this.drawTap(ctx, posX - 20, y - 10, posX - 20, y - 20);
    } else {
      this.drawArrow(ctx, posX, y - 40, posX + 20, y - 10 - lineWidth);
      this.drawTap(ctx, posX, y - 10, posX, y - 20);
      this.drawArrow(ctx, posX - 40, y - 10, posX - 40, y - 40 + lineWidth, this.color1);
      this.drawTap(ctx, posX - 20, y - 10, posX - 20, y - 20, this.color3);
    }
  }

  drawBoxes(ctx, posX) {
    this.drawRectangle(ctx, posX - 10, this.y - 10, posX + 30, this.y - 40);
    this.drawRectangle(ctx, posX - 50, this.y - 10, posX - 10, this.y - 40);
  }
}
