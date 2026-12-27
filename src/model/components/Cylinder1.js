/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
import { airPressure, lineWidth } from '../constants.js';
import { chamberFlow } from '../flow.js';
import { Cylinder } from './Cylinder.js';

// Traços da mola: [passos ao longo do comprimento, deslocamento em y]
const coil = [
  [[0, 0], [1, -24], [1.3333, -17]],
  [[1.6666, -7], [2, 0], [3, -24], [3.3333, -17]],
  [[3.6666, -7], [4, 0], [5, -24], [5.3333, -17]],
  [[5.66666, -7], [6, 0]],
];

export class Cylinder1 extends Cylinder {
  constructor(pos) {
    super(pos);
    this.type = 'Cylinder1';
    this.pressure1 = airPressure; // bar
    this.mass1 = 0;
    this.area = 12.5; // cm2 (cilindro normalizado de 40 mm)
    this.springForceMin = 6; // kgf
    this.springForceConst = 50; // kgf/m
    this.color1 = undefined;
    this.color1w = undefined;
  }

  vias() {
    return [{ x: this.x, y: this.y }];
  }

  validateOptions() {
    this.limitLoad(0);
  }

  reset() {
    super.reset();
    this.pressure1 = airPressure;
    this.mass1 = 0;
    this.color1 = undefined;
    this.color1w = undefined;
  }

  update(ctx, engine, dt) {
    const [via1] = this.vias();
    const node1 = engine.findNode(via1);

    let volume1 = 100 * this.position.actual * this.area + this.volumeMin;
    if (this.mass1 === 0) this.mass1 = this.pressure1 * volume1;

    this.mass1 = chamberFlow(node1, this.mass1, volume1, this.conductance, dt);
    this.pressure1 = this.mass1 / volume1;

    // Movimento do êmbolo
    for (let i = 0; i < 10; i++) {
      volume1 = 100 * this.position.actual * this.area + this.volumeMin;
      this.pressure1 = this.mass1 / volume1;
      const forcePiston = (this.pressure1 - airPressure) * this.area; // kgf
      const forceSpring = this.springForceMin + this.position.actual * this.springForceConst;
      let netForce = forcePiston - forceSpring;

      if (this.speed === 0) {
        if (netForce > 0) {
          if (netForce > this.frictionStatic) netForce -= this.frictionDynamic * Math.sign(netForce);
          else netForce = 0;
          this.speed = 0.1 * dt * netForce * 9.8 / (this.massRod + this.options.massLoad);
        } else {
          this.speed = 0.1 * dt * netForce * 9.8 / this.massRod;
        }
      } else if (this.speed > 0) {
        netForce -= this.frictionDynamic * Math.sign(this.speed);
        const dspeed = 0.1 * dt * netForce * 9.8 / (this.massRod + this.options.massLoad);
        if (Math.sign(dspeed) === Math.sign(this.speed) && Math.abs(dspeed) > Math.abs(this.speed)) {
          this.speed = 0;
        } else {
          this.speed += dspeed;
        }
      } else {
        this.speed += 0.1 * dt * netForce * 9.8 / this.massRod;
      }

      this.position.actual += 0.1 * dt * this.speed;
    }

    this.limitStroke();
    this.color1 = node1.pressure;
    this.color1w = node1.pressure;
  }

  draw(ctx) {
    this.drawPort(ctx, this.x, this.y, 0, -10, this.color1);
    this.drawPressure(ctx, this.x - 5, this.y - 40);
    this.drawCamera(ctx, this.x - 5, this.y - 40, this.x + 115, this.y - 10);
    this.drawPiston(ctx, this.shift);
  }

  drawPressure(ctx, posX, posY) {
    ctx.fillStyle = this.fill(this.color1w);
    ctx.fillRect(posX, posY, 10 + this.shift, 30);
  }

  drawPiston(ctx, shift) {
    const posX = this.x + shift;
    this.drawRod(ctx, posX);
    this.drawReturnSpring(ctx, posX + 15, this.y - 13, this.x + 115);
  }

  drawReturnSpring(ctx, initX, initY, endX) {
    const step = (endX - initX) / 6;
    ctx.lineWidth = lineWidth;
    ctx.lineJoin = 'round';
    for (const [first, ...rest] of coil) {
      ctx.beginPath();
      ctx.moveTo(initX + step * first[0], initY + first[1]);
      for (const [n, dy] of rest) ctx.lineTo(initX + step * n, initY + dy);
      ctx.stroke();
    }
    ctx.lineJoin = 'miter';
  }
}
