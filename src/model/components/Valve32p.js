/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
import { Valve32 } from './Valve32.js';

export class Valve32p extends Valve32 {
  constructor(pos) {
    super(pos, 5);
    this.type = 'Valve32p';
  }

  vias() {
    return [...super.vias(), { x: this.x - 70, y: this.y - 20 }, { x: this.x + 90, y: this.y - 20 }];
  }

  update(ctx, engine, dt) {
    const nodes = this.nodes(engine);
    const [node1, node2, node3, node4, node5] = nodes;

    if (this.active && node5.pressure > node4.pressure + 0.1) this.active = false;
    if (!this.active && node4.pressure > node5.pressure + 0.1) this.active = true;

    this.flow32(node1, node2, node3, dt);
    this.moveSpool(dt);
    this.setColors(nodes);
  }

  draw(ctx) {
    this.drawPort(ctx, this.x, this.y, 0, -10, this.color1);
    this.drawPort(ctx, this.x, this.y - 50, 0, 10, this.color2);
    this.drawPort(ctx, this.x + 20, this.y, 0, -10, this.color3);
    this.drawPort(ctx, this.x - 70, this.y - 20, 5, 0, this.color4);
    this.drawPort(ctx, this.x + 90, this.y - 20, -5, 0, this.color5);
    this.drawBody(ctx, this.shift.pos);
  }

  drawBody(ctx, shift) {
    const posX = this.x + shift;
    this.drawPaths(ctx, shift);
    this.drawPneuLeftPilot(ctx, posX - 20, -65, this.color4);
    this.drawPneuRightPilot(ctx, posX, 85, this.color5);
    this.drawBoxes(ctx, posX);
  }
}
