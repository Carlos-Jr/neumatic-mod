/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
/* Relógio da simulação: passos de 1 ms, um desenho por quadro. */
import { changed, engine, freshNodes, recorder, syncNodes } from './core.js';
import { editor } from './store.js';

const STEP_MS = 250;
let frame = 0;
let clock = null; // instante já simulado
let remaining = 0; // milissegundos do passo pedido

function tick(now) {
  const sim = editor.simulation;
  if (clock === null || now - clock > 50) clock = now - 50;
  syncNodes();
  let elapsed = sim.elapsed;
  while (clock < now) {
    engine.render(0.001);
    clock += 1;
    elapsed += 1;
    if (remaining && --remaining === 0) break;
  }
  recorder.sample(engine, elapsed);
  sim.elapsed = elapsed;
  editor.view.draw();
  if (sim.stepping && !remaining) sim.pause();
  else frame = requestAnimationFrame(tick);
}

function run() {
  const sim = editor.simulation;
  if (!sim.started) {
    sim.elapsed = 0;
    recorder.clear();
    freshNodes();
    sim.started = true;
  }
  editor.tools.abort();
  editor.tools.current = null;
  if (sim.active) return;
  sim.active = true;
  clock = null;
  frame = requestAnimationFrame(tick);
}

export const simulation = {
  active: false,
  started: false,
  stepping: false,
  elapsed: 0,

  get state() { return this.active ? 'running' : this.started ? 'paused' : 'stopped'; },

  start() {
    this.stepping = false;
    remaining = 0;
    run();
  },

  pause() {
    this.active = false;
    this.stepping = false;
    remaining = 0;
    cancelAnimationFrame(frame);
  },

  toggle() {
    if (this.active) this.pause();
    else this.start();
  },

  /* Avança 250 ms e pausa. */
  step() {
    this.stepping = true;
    remaining = STEP_MS;
    run();
  },

  reset() {
    this.pause();
    this.started = false;
    this.elapsed = 0;
    recorder.clear();
    engine.components.forEach(c => c.reset());
    freshNodes();
    changed();
  },
};
