/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
import { airPressure } from '../constants.js';
import { chamberFlow } from '../flow.js';
import { Cylinder } from './Cylinder.js';

export class Cylinder2 extends Cylinder {
  constructor(pos) {
    super(pos);
    this.type = 'Cylinder2';
    this.pressure1 = 1; // bar
    this.pressure2 = 1; // bar
    this.area1 = 12.5; // cm2 (cilindro normalizado de 40 mm)
    this.area2 = 10.5; // cm2
    this.mass1 = 0;
    this.mass2 = 0;
    this.areaRod = this.area1 - this.area2;
    this.color1 = undefined;
    this.color2 = undefined;
    this.color1w = undefined;
    this.color2w = undefined;
  }

  vias() {
    return [{ x: this.x, y: this.y }, { x: this.x + 110, y: this.y }];
  }

  validateOptions() {
    this.limitLoad(10);
  }

  reset() {
    super.reset();
    this.pressure1 = airPressure;
    this.pressure2 = airPressure;
    this.mass1 = 0;
    this.mass2 = 0;
    this.color1 = undefined;
    this.color2 = undefined;
    this.color1w = undefined;
    this.color2w = undefined;
  }

  update(ctx, engine, dt) {
    const [node1, node2] = this.vias().map((via) => engine.findNode(via));

    const volume1 = 100 * this.position.actual * this.area1 + this.volumeMin; // cm3
    const volume2 = 100 * (this.position.max - this.position.actual) * this.area2 + this.volumeMin; // cm3
    if (this.mass1 === 0) this.mass1 = this.pressure1 * volume1;
    if (this.mass2 === 0) this.mass2 = this.pressure2 * volume2;

    this.mass1 = chamberFlow(node1, this.mass1, volume1, this.conductance, dt);
    this.pressure1 = this.mass1 / volume1;
    this.mass2 = chamberFlow(node2, this.mass2, volume2, this.conductance, dt);
    this.pressure2 = this.mass2 / volume2;

    // Movimento do êmbolo
    for (let i = 0; i < 10; i++) {
      const force1 = this.pressure1 * this.area1; // kgf
      const force2 = this.pressure2 * this.area2 + airPressure * this.areaRod; // kgf
      let netForce = force1 - force2;

      if (this.speed === 0) {
        if (Math.abs(netForce) > this.frictionStatic) netForce -= this.frictionDynamic * Math.sign(netForce);
        else netForce = 0;
        this.speed += 0.1 * dt * netForce * 9.8 / (this.massRod + this.options.massLoad);
      } else {
        netForce -= this.frictionDynamic * Math.sign(this.speed);
        const dspeed = 0.1 * dt * netForce * 9.8 / (this.massRod + this.options.massLoad);
        if (Math.sign(dspeed) !== Math.sign(this.speed) && Math.abs(dspeed) > Math.abs(this.speed)) {
          this.speed = 0;
        } else {
          this.speed += dspeed;
        }
      }

      this.position.actual += 0.1 * dt * this.speed;
    }

    this.limitStroke();
    this.color1 = this.color1w = node1.pressure;
    this.color2 = this.color2w = node2.pressure;
  }

  draw(ctx) {
    this.drawPort(ctx, this.x, this.y, 0, -10, this.color1);
    this.drawPort(ctx, this.x + 110, this.y, 0, -10, this.color2);
    this.drawPressure1(ctx);
    this.drawPressure2(ctx);
    this.drawCamera(ctx, this.x - 5, this.y - 40, this.x + 115, this.y - 10);
    this.drawPiston(ctx, this.shift);
  }

  drawPressure1(ctx) {
    ctx.fillStyle = this.fill(this.color1w);
    ctx.fillRect(this.x - 5, this.y - 40, 10 + this.shift, 30);
  }

  drawPressure2(ctx) {
    ctx.fillStyle = this.fill(this.color2w);
    ctx.fillRect(this.x + 15 + this.shift, this.y - 40, 100 - this.shift, 10);
    ctx.fillRect(this.x + 15 + this.shift, this.y - 20, 100 - this.shift, 10);
  }

  drawPiston(ctx, shift) {
    this.drawRod(ctx, this.x + shift);
  }
}
