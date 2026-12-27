/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
/* Vista do desenho: deslocamento, zoom, grade e o tamanho do canvas. O
   Renderer lê este objeto a cada desenho. */
import { canvasScale, Renderer, ZOOM_MAX, ZOOM_MIN, ZOOM_STEP } from '@/model/index.js';
import { engine } from './core.js';
import { editor } from './store.js';

let canvas = null;
let renderer = null;
let frame = 0;

export const view = {
  pan: { x: 0, y: 0 },
  zoom: 1,
  showGrid: true,
  ghost: null,
  selectionRect: null,

  element() { return canvas; },

  attach(el) {
    canvas = el;
    renderer = new Renderer(el, engine, editor.view);
  },
  detach() {
    cancelAnimationFrame(frame);
    frame = 0;
    canvas = renderer = null;
  },

  draw() { renderer?.draw(); },

  /* vários pedidos no mesmo quadro viram um desenho só */
  redraw() {
    if (!frame) frame = requestAnimationFrame(() => { frame = 0; editor.view.draw(); });
  },

  /* O canvas acompanha o contêiner (o Renderer trabalha com canvasScale pontos por px). */
  resize(width, height) {
    if (!canvas || !width || !height) return;
    canvas.width = Math.round(width * canvasScale);
    canvas.height = Math.round(height * canvasScale);
    this.draw();
  },

  /* Zoom em torno de um ponto da tela (o centro, se não for dado). */
  zoomStep(direction, x = canvas.clientWidth / 2, y = canvas.clientHeight / 2) {
    const next = Math.round((this.zoom + direction * ZOOM_STEP) * 100) / 100;
    const zoom = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, next));
    const ratio = zoom / this.zoom;
    this.pan.x = x - ratio * (x - this.pan.x);
    this.pan.y = y - ratio * (y - this.pan.y);
    this.zoom = zoom;
    this.redraw();
  },

  reset() {
    this.zoom = 1;
    this.pan.x = this.pan.y = 0;
    this.redraw();
  },

  toggleGrid() {
    this.showGrid = !this.showGrid;
    this.redraw();
  },

  fullscreen() {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen?.();
  },
};
