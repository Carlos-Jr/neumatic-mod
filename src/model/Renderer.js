/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
import { canvasScale, grid, textFont } from './constants.js';
import { drawCylinderLetters } from './motion.js';
import { colors } from './palette.js';

// view (lida a cada draw): { pan:{x,y}, zoom, showGrid, ghost, selectionRect }
// O canvas deve ter width/height = tamanho em CSS × canvasScale.
export class Renderer {
  constructor(canvas, engine, view) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.engine = engine;
    this.view = view;
  }

  draw() {
    const { ctx, view } = this;
    const logW = this.canvas.width / canvasScale;
    const logH = this.canvas.height / canvasScale;

    // Fundo, em coordenadas de tela
    ctx.setTransform(canvasScale, 0, 0, canvasScale, 0, 0);
    ctx.fillStyle = colors.paper;
    ctx.fillRect(0, 0, logW, logH);

    // Desenho, com deslocamento e zoom
    ctx.save();
    ctx.translate(view.pan.x, view.pan.y);
    ctx.scale(view.zoom, view.zoom);
    ctx.font = textFont; // a largura do componente Texto é medida com a fonte corrente

    if (view.showGrid) this.drawGrid(logW, logH);

    for (const comp of this.engine.components) comp.draw(ctx);
    drawCylinderLetters(ctx, this.engine);

    if (view.ghost) {
      ctx.globalAlpha = 0.4;
      view.ghost.draw(ctx);
      ctx.globalAlpha = 1.0;
    }

    if (view.selectionRect) this.drawSelection(view.selectionRect);

    ctx.restore();
  }

  drawGrid(logW, logH) {
    const { ctx } = this;
    const { pan, zoom } = this.view;
    const x1 = -pan.x / zoom;
    const y1 = -pan.y / zoom;
    const x2 = (logW - pan.x) / zoom;
    const y2 = (logH - pan.y) / zoom;

    ctx.save();
    ctx.strokeStyle = colors.grid;
    ctx.lineWidth = 0.5 / zoom;
    ctx.beginPath();
    for (let x = Math.floor(x1 / grid) * grid; x <= x2 + grid; x += grid) {
      ctx.moveTo(x, y1);
      ctx.lineTo(x, y2);
    }
    for (let y = Math.floor(y1 / grid) * grid; y <= y2 + grid; y += grid) {
      ctx.moveTo(x1, y);
      ctx.lineTo(x2, y);
    }
    ctx.stroke();
    ctx.restore();
  }

  drawSelection(rect) {
    const { ctx } = this;
    const { zoom } = this.view;
    const x = Math.min(rect.x1, rect.x2);
    const y = Math.min(rect.y1, rect.y2);
    const w = Math.abs(rect.x2 - rect.x1);
    const h = Math.abs(rect.y2 - rect.y1);
    ctx.save();
    ctx.strokeStyle = colors.selection;
    ctx.fillStyle = colors.selectionFill;
    ctx.lineWidth = 1 / zoom;
    ctx.setLineDash([4 / zoom, 4 / zoom]);
    ctx.fillRect(x, y, w, h);
    ctx.strokeRect(x, y, w, h);
    ctx.restore();
  }
}
