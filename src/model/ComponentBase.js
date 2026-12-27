/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
import { grid, nearDist, snap } from './constants.js';
import { colors, pressureColor } from './palette.js';
import { computeFlow } from './flow.js';
import * as symbols from './symbols.js';
import * as actuators from './actuators.js';

/** Carimbo de criação (identifica cópias na comparação de arquivos). */
export function newStamp() {
  return Math.floor(Date.now() * 0.1).toString(16).toUpperCase();
}

// Os campos de cor guardam: undefined (cor padrão), número (pressão) ou texto (cor fixa).
// A cor é resolvida só no desenho, para acompanhar o tema.
export class ComponentBase {
  static flippable = false;
  static manual = false; // tem acionamento pelo ponteiro (nearPushButton)
  static option = null; // { key, prompt }

  constructor(pos) {
    this.timestamp = newStamp();
    this.x = snap(pos.x);
    this.y = snap(pos.y);
    this.type = 'ComponentBase';
    this.selected = false;
    this.grid = grid;
    this.options = {};
  }

  move(x, y) {
    this.x = snap(x, this.grid);
    this.y = snap(y, this.grid);
  }

  near() {
    return null;
  }

  nearPos(a, b) {
    if (Math.abs(a.x - b.x) <= nearDist && Math.abs(a.y - b.y) <= nearDist) return true;
    return null;
  }

  nearRect(ax, ay, bx, by, pos) {
    return pos.x >= Math.min(ax, bx) && pos.x <= Math.max(ax, bx)
      && pos.y >= Math.min(ay, by) && pos.y <= Math.max(ay, by);
  }

  vias() {
    return [];
  }

  draw() {}
  validateOptions() {}
  update() {}
  reset() {}

  /** Cor de um traço, sem considerar a seleção. */
  paint(value) {
    if (value === undefined) return colors.ink;
    return typeof value === 'number' ? pressureColor(value) : value;
  }

  /** Cor de um traço; a seleção tem prioridade. */
  tone(value) {
    return this.selected ? colors.selected : this.paint(value);
  }

  /** Cor de preenchimento de uma câmara. */
  fill(value) {
    return value === undefined ? colors.paper : pressureColor(value, 1);
  }

  colorPressure(pressure, bg = 0) {
    return pressureColor(pressure, bg);
  }

  computeFlow(node1, node2, conductance, dt) {
    computeFlow(node1, node2, conductance, dt);
  }

  serialize() {
    return { type: this.type, stamp: this.timestamp, x: this.x, y: this.y, options: this.options };
  }
}

Object.assign(ComponentBase.prototype, symbols, actuators);

/** O componente cai dentro do retângulo (coordenadas do desenho)? */
export function compInRect(comp, minX, minY, maxX, maxY) {
  const inside = (p) => p.x >= minX && p.x <= maxX && p.y >= minY && p.y <= maxY;
  if (comp.type === 'Pipe') return inside(comp.init) || inside(comp.end);
  return inside(comp);
}
