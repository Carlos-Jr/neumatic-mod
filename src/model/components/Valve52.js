/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
// Base das válvulas 5/2: vias, escoamento e símbolos das duas posições.
import { lineWidth } from '../constants.js';
import { SpoolValve } from './SpoolValve.js';

export class Valve52 extends SpoolValve {
  constructor(pos, ports = 5) {
    super(pos, 60, 350, ports);
  }

  vias() {
    return [
      { x: this.x, y: this.y },
      { x: this.x - 20, y: this.y },
      { x: this.x + 20, y: this.y },
      { x: this.x - 20, y: this.y - 50 },
      { x: this.x + 20, y: this.y - 50 },
    ];
  }

  update(ctx, engine, dt) {
    const nodes = this.nodes(engine);
    const [node1, node2, node3, node4, node5] = nodes;
    if (this.shift.pos === this.shift.min) {
      this.computeFlow(node1, node5, this.conductance, dt);
      this.computeFlow(node4, node2, this.conductance, dt);
    }
    if (this.shift.pos === this.shift.max) {
      this.computeFlow(node1, node4, this.conductance, dt);
      this.computeFlow(node5, node3, this.conductance, dt);
    }
    this.moveSpool(dt);
    this.setColors(nodes);
  }

  near(pos) {
    return this.nearRect(this.x - 90 + this.shift.pos, this.y - 40,
      this.x + 30 + this.shift.pos, this.y - 10, pos);
  }

  draw(ctx) {
    this.drawPort(ctx, this.x, this.y, 0, -10, this.color1);
    this.drawPort(ctx, this.x - 20, this.y, 0, -10, this.color2);
    this.drawPort(ctx, this.x + 20, this.y, 0, -10, this.color3);
    this.drawPort(ctx, this.x - 20, this.y - 50, 0, 10, this.color4);
    this.drawPort(ctx, this.x + 20, this.y - 50, 0, 10, this.color5);
  }

  drawPaths(ctx, shift) {
    const posX = this.x + shift;
    const left = posX - 60;
    const y = this.y;

    if (shift === this.shift.min) {
      this.drawArrow(ctx, posX, y - 10, posX + 20, y - 40 + lineWidth, this.color1);
      this.drawArrow(ctx, posX - 20, y - 40, posX - 20, y - 10 - lineWidth, this.color4);
      this.drawTap(ctx, posX + 20, y - 10, posX + 20, y - 20, this.color3);
      this.drawArrow(ctx, left, y - 10, left - 20, y - 40 + lineWidth);
      this.drawArrow(ctx, left + 20, y - 40, left + 20, y - 10 - lineWidth);
      this.drawTap(ctx, left - 20, y - 10, left - 20, y - 20);
    } else {
      this.drawArrow(ctx, posX, y - 10, posX + 20, y - 40 + lineWidth);
      this.drawArrow(ctx, posX - 20, y - 40, posX - 20, y - 10 - lineWidth);
      this.drawTap(ctx, posX + 20, y - 10, posX + 20, y - 20);
      this.drawArrow(ctx, left, y - 10, left - 20, y - 40 + lineWidth, this.color1);
      this.drawArrow(ctx, left + 20, y - 40, left + 20, y - 10 - lineWidth, this.color5);
      this.drawTap(ctx, left - 20, y - 10, left - 20, y - 20, this.color2);
    }
  }

  drawBox(ctx, posX) {
    this.drawRectangle(ctx, posX - 30, this.y - 40, posX + 30, this.y - 10);
  }
}
