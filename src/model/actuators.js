/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
// Acionamentos das válvulas: mola, alavanca, botão, rolete e pilotos pneumáticos.
import { lineWidth } from './constants.js';

export function drawSpring(ctx, x, y, color) {
  ctx.lineWidth = lineWidth;
  ctx.beginPath();
  ctx.strokeStyle = this.tone(color);
  ctx.moveTo(x, y);
  ctx.lineTo(x + 5, y - 10);
  ctx.lineTo(x + 10, y);
  ctx.lineTo(x + 15, y - 10);
  ctx.lineTo(x + 20, y);
  ctx.stroke();
}

export function drawPushLever(ctx, x, y, color) {
  ctx.lineWidth = lineWidth;
  ctx.beginPath();
  ctx.strokeStyle = this.tone(color);
  ctx.moveTo(x, y);
  ctx.lineTo(x - 20, y);
  ctx.lineTo(x - 20, y - 10);
  ctx.lineTo(x - 13, y - 10);
  ctx.lineTo(x - 10, y - 5);
  ctx.lineTo(x - 7, y - 10);
  ctx.lineTo(x, y - 10);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(x - 20, y + 5);
  ctx.lineTo(x - 20, y - 15);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(x - 10, y - 15);
  ctx.lineTo(x - 10, y - 10);
  ctx.stroke();
}

export function drawPushButton(ctx, x, y, color) {
  ctx.lineWidth = lineWidth;
  ctx.beginPath();
  ctx.strokeStyle = this.tone(color);
  ctx.moveTo(x, y);
  ctx.lineTo(x - 15, y);
  ctx.lineTo(x - 15, y - 10);
  ctx.lineTo(x, y - 10);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(x - 15, y + 5);
  ctx.lineTo(x - 15, y - 15);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(x - 15, y - 5, 10, Math.PI * 0.5, Math.PI * 1.5);
  ctx.stroke();
}

export function drawPushRoller(ctx, x, y, color) {
  ctx.lineWidth = lineWidth;
  ctx.strokeStyle = this.tone(color);
  ctx.beginPath();
  ctx.moveTo(x, y - 4);
  ctx.lineTo(x - 12, y - 4);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(x, y + 4);
  ctx.lineTo(x - 12, y + 4);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(x - 16, y, 6, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x - 16, y, 1, 0, Math.PI * 2);
  ctx.stroke();
}

// side: -1 piloto à esquerda, +1 à direita
function drawPilot(comp, ctx, side, posX, length, color) {
  ctx.strokeStyle = comp.tone(color);
  ctx.beginPath();
  ctx.moveTo(posX + side * 44, comp.y - 20);
  ctx.lineTo(comp.x + length, comp.y - 20);
  ctx.stroke();
  comp.drawRectangle(ctx, posX + side * 30, comp.y - 27, posX + side * 44, comp.y - 13, color);
  ctx.beginPath();
  ctx.moveTo(posX + side * 44, comp.y - 27);
  ctx.lineTo(posX + side * 34, comp.y - 20);
  ctx.lineTo(posX + side * 44, comp.y - 13);
  ctx.stroke();
}

export function drawPneuLeftPilot(ctx, posX, length, color) {
  drawPilot(this, ctx, -1, posX, length, color);
}

export function drawPneuRightPilot(ctx, posX, length, color) {
  drawPilot(this, ctx, 1, posX, length, color);
}
