/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
import { airPressure, minTimestamp } from './constants.js';

export class Node {
  constructor(pos) {
    this.volume = 10; // cm3
    this.pressure = airPressure; // bar
    this.mass = this.pressure * this.volume;
    this.x = pos.x;
    this.y = pos.y;
  }

  addAir(q) {
    this.mass += q;
    this.pressure = this.mass / this.volume;
  }
}

export class Engine {
  constructor(canvas = null) {
    this.canvas = canvas;
    this.ctx = canvas?.getContext('2d') ?? null;
    this.components = [];
    this.nodes = [];
  }

  /** Um passo de simulação de dt segundos. */
  render(dt) {
    for (const comp of this.components) comp.update(this.ctx, this, dt);
  }

  createNodes() {
    this.nodes = [];
    for (const comp of this.components) {
      for (const pos of comp.vias()) {
        if (this.findNode(pos) === null) this.nodes.push(new Node(pos));
      }
    }
  }

  findNode(pos) {
    for (const node of this.nodes) {
      if (node.x === pos.x && node.y === pos.y) return node;
    }
    return null;
  }

  haveTeacherComp() {
    return this.components.some((comp) => parseInt(comp.timestamp, 16) <= minTimestamp);
  }

  addComponent(comp) {
    this.components.push(comp);
  }

  deleteComponent(comp) {
    const index = this.components.indexOf(comp);
    this.components.splice(index, 1);
  }

  reset() {
    this.components = [];
  }

  step() {}
}
