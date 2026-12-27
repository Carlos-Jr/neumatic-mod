/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
// Base dos cilindros: curso, atritos, carga e haste.
import { conductanceBase } from '../constants.js';
import { ComponentBase } from '../ComponentBase.js';

export class Cylinder extends ComponentBase {
  static option = { key: 'massLoad', prompt: 'promptMassLoad' };

  constructor(pos) {
    super(pos);
    this.shift = 0;
    this.maxShift = 90;
    this.conductance = conductanceBase;
    this.position = { min: 0, max: 0.20, actual: 0 };
    this.volumeMin = 12; // cm3
    this.massRod = 0.5; // kg
    this.speed = 0; // cm/s
    this.options = { massLoad: 5 };
    this.updateFriction();
  }

  updateFriction() {
    this.frictionStatic = 0.8 * (this.options.massLoad + this.massRod); // kgf
    this.frictionDynamic = 0.6 * (this.options.massLoad + this.massRod); // kgf
  }

  limitLoad(fallback) {
    this.options.massLoad = Number(this.options.massLoad);
    if (isNaN(this.options.massLoad)) this.options.massLoad = fallback;
    if (this.options.massLoad > 100) this.options.massLoad = 100;
    if (this.options.massLoad < 0) this.options.massLoad = 0;
    this.updateFriction();
  }

  reset() {
    this.position.actual = this.position.min;
    this.speed = 0;
    this.shift = 0;
  }

  // Fim de curso e deslocamento do desenho do êmbolo
  limitStroke() {
    if (this.position.actual < this.position.min) {
      this.position.actual = this.position.min;
      this.speed = 0;
    }
    if (this.position.actual > this.position.max) {
      this.position.actual = this.position.max;
      this.speed = 0;
    }
    this.shift = this.maxShift * (this.position.actual - this.position.min)
      / (this.position.max - this.position.min);
  }

  near(pos) {
    return this.nearRect(this.x - 5, this.y - 40, this.x + 115, this.y - 10, pos);
  }

  drawRod(ctx, posX) {
    this.drawRectangle(ctx, posX + 5, this.y - 10, posX + 15, this.y - 40);
    this.drawRectangle(ctx, posX + 15, this.y - 20, posX + 125, this.y - 30);
    this.drawRectangle(ctx, posX + 125, this.y - 15, posX + 145, this.y - 35);
  }
}
