/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
import { Valve52 } from './Valve52.js';

export class Valve52p extends Valve52 {
  constructor(pos) {
    super(pos, 7);
    this.type = 'Valve52p';
  }

  vias() {
    return [...super.vias(), { x: this.x - 110, y: this.y - 20 }, { x: this.x + 110, y: this.y - 20 }];
  }

  update(ctx, engine, dt) {
    const [node6, node7] = this.nodes(engine).slice(5);
    if (this.active && node7.pressure > node6.pressure + 0.1) this.active = false;
    if (!this.active && node6.pressure > node7.pressure + 0.1) this.active = true;
    super.update(ctx, engine, dt);
  }

  draw(ctx) {
    super.draw(ctx);
    this.drawPort(ctx, this.x - 110, this.y - 20, 6, 0, this.color6);
    this.drawPort(ctx, this.x + 110, this.y - 20, -6, 0, this.color7);
    this.drawBody(ctx, this.shift.pos);
  }

  drawBody(ctx, shift) {
    const posX = this.x + shift;
    this.drawPaths(ctx, shift);
    this.drawPneuRightPilot(ctx, posX, +110, this.color7);
    this.drawBox(ctx, posX);
    this.drawPneuLeftPilot(ctx, posX - 60, -110, this.color6);
    this.drawBox(ctx, posX - 60);
  }
}
