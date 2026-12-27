/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
// Traços de símbolos; entram no protótipo de ComponentBase (usam this.selected, this.x, this.y).
import { lineWidth } from './constants.js';

export function drawPipe(ctx, color) {
  const c = this.tone(color);
  ctx.lineWidth = lineWidth;
  ctx.beginPath();
  ctx.fillStyle = c;
  ctx.strokeStyle = c;
  ctx.fillRect(this.init.x - lineWidth, this.init.y - lineWidth, lineWidth * 2, lineWidth * 2);
  ctx.fillRect(this.end.x - lineWidth, this.end.y - lineWidth, lineWidth * 2, lineWidth * 2);
  ctx.moveTo(this.init.x, this.init.y);
  ctx.lineTo(this.end.x, this.end.y);
  ctx.stroke();
}

export function drawPort(ctx, x, y, sizeX, sizeY, color) {
  const c = this.tone(color);
  ctx.lineWidth = lineWidth;
  ctx.strokeStyle = c;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + sizeX, y + sizeY);
  ctx.stroke();
  ctx.fillStyle = c;
  ctx.fillRect(x - lineWidth, y - lineWidth, lineWidth * 2, lineWidth * 2);
}

export function drawArrow(ctx, initX, initY, endX, endY, color) {
  const headSize = 8;
  const headAngle = Math.PI / 10;
  const angle = Math.atan2(endY - initY, endX - initX);
  const c = this.tone(color);
  ctx.lineWidth = lineWidth;
  ctx.strokeStyle = c;
  ctx.fillStyle = c;

  // Haste
  ctx.beginPath();
  ctx.moveTo(initX, initY);
  ctx.lineTo(endX - headSize * Math.cos(angle), endY - headSize * Math.sin(angle));
  ctx.stroke();

  // Ponta
  ctx.beginPath();
  ctx.moveTo(endX, endY);
  ctx.lineTo(endX - headSize * Math.cos(angle - headAngle), endY - headSize * Math.sin(angle - headAngle));
  ctx.lineTo(endX - headSize * Math.cos(angle + headAngle), endY - headSize * Math.sin(angle + headAngle));
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}

export function drawTap(ctx, initX, initY, endX, endY, color) {
  const tapSize = 5;
  ctx.lineWidth = lineWidth;
  ctx.strokeStyle = this.tone(color);
  ctx.beginPath();
  ctx.moveTo(initX, initY);
  ctx.lineTo(endX, endY);
  ctx.moveTo(endX - tapSize, endY);
  ctx.lineTo(endX + tapSize, endY);
  ctx.stroke();
}

export function drawRectangle(ctx, initX, initY, endX, endY, color) {
  ctx.lineWidth = lineWidth;
  ctx.strokeStyle = this.tone(color);
  ctx.beginPath();
  ctx.strokeRect(initX, initY, endX - initX, endY - initY);
  ctx.stroke();
}

export function drawCamera(ctx, initX, initY, endX, endY, color) {
  ctx.lineWidth = lineWidth;
  ctx.strokeStyle = this.tone(color);
  ctx.beginPath();
  ctx.moveTo(endX, initY + 10);
  ctx.lineTo(endX, initY);
  ctx.lineTo(initX, initY);
  ctx.lineTo(initX, endY);
  ctx.lineTo(endX, endY);
  ctx.lineTo(endX, endY - 10);
  ctx.stroke();
}
