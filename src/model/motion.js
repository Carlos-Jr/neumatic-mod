/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
// Diagrama trajeto-passo dos cilindros.
import { canvasScale, motionKeepMs, motionWindowMs, textFont } from './constants.js';
import { colors } from './palette.js';

const cylindersOf = (engine) =>
  engine.components.filter((c) => c.type === 'Cylinder1' || c.type === 'Cylinder2');

export class MotionRecorder {
  constructor() {
    this.series = new Map(); // cilindro -> [{t, p}]
  }

  clear() {
    this.series.clear();
  }

  /** Uma amostra por quadro de cada cilindro; t em ms simulados. */
  sample(engine, t) {
    const cylinders = cylindersOf(engine);
    for (const key of this.series.keys()) {
      if (!cylinders.includes(key)) this.series.delete(key);
    }

    for (const cyl of cylinders) {
      let serie = this.series.get(cyl);
      if (!serie) {
        serie = [];
        this.series.set(cyl, serie);
      }
      const span = cyl.position.max - cyl.position.min;
      const p = span > 0 ? (cyl.position.actual - cyl.position.min) / span : 0;
      const last = serie[serie.length - 1];
      if (last && last.t === t) {
        last.p = p;
        continue;
      }
      if (last && last.t > t) serie.length = 0; // o tempo foi zerado
      serie.push({ t, p });
      while (serie.length > 0 && serie[0].t < t - motionKeepMs) serie.shift();
    }
  }
}

const rowHeight = 46;
const marginTop = 8;
const marginBottom = 20;
const labelWidth = 40;
const marginRight = 12;

/** A largura acompanha o elemento pai; a altura depende do número de cilindros. */
export function drawMotion(canvas, recorder, engine, { elapsed = 0, emptyText = '' } = {}) {
  const cylinders = cylindersOf(engine);
  const widthCss = canvas.parentElement?.clientWidth || canvas.clientWidth || 600;
  const heightCss = Math.max(1, cylinders.length) * rowHeight + marginTop + marginBottom;

  canvas.width = widthCss * canvasScale;
  canvas.height = heightCss * canvasScale;
  canvas.style.height = heightCss + 'px';

  const ctx = canvas.getContext('2d');
  ctx.setTransform(canvasScale, 0, 0, canvasScale, 0, 0);
  ctx.fillStyle = colors.card;
  ctx.fillRect(0, 0, widthCss, heightCss);

  if (cylinders.length === 0) {
    ctx.fillStyle = colors.muted;
    ctx.font = textFont;
    ctx.textAlign = 'center';
    ctx.fillText(emptyText, widthCss * 0.5, heightCss * 0.5 + 4);
    ctx.textAlign = 'left';
    return;
  }

  const plot = { x: labelWidth, width: widthCss - labelWidth - marginRight };
  plot.tEnd = Math.max(elapsed, motionWindowMs);
  plot.tStart = plot.tEnd - motionWindowMs;

  drawTimeGrid(ctx, plot, heightCss);
  cylinders.forEach((cyl, i) => drawRow(ctx, plot, recorder.series.get(cyl), i));
}

// Uma linha vertical e um rótulo por segundo
function drawTimeGrid(ctx, { x, width, tStart, tEnd }, heightCss) {
  ctx.font = '11px sans-serif';
  ctx.textAlign = 'center';
  ctx.lineWidth = 1;
  for (let s = Math.ceil(tStart / 1000); s * 1000 <= tEnd; s++) {
    const px = x + (s * 1000 - tStart) / motionWindowMs * width;
    ctx.strokeStyle = colors.line;
    ctx.beginPath();
    ctx.moveTo(px, marginTop);
    ctx.lineTo(px, heightCss - marginBottom);
    ctx.stroke();
    ctx.fillStyle = colors.axis;
    ctx.fillText(s + 's', px, heightCss - 6);
  }
  ctx.textAlign = 'left';
}

function drawRow(ctx, plot, serie, i) {
  const yTop = marginTop + i * rowHeight + 6; // avançado (+)
  const yBottom = marginTop + (i + 1) * rowHeight - 12; // recuado (-)
  const color = colors.motion[i % colors.motion.length];

  ctx.strokeStyle = colors.guide;
  ctx.lineWidth = 1;
  ctx.setLineDash([3, 3]);
  ctx.beginPath();
  ctx.moveTo(plot.x, yTop);
  ctx.lineTo(plot.x + plot.width, yTop);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.moveTo(plot.x, yBottom);
  ctx.lineTo(plot.x + plot.width, yBottom);
  ctx.stroke();

  // Letra do cilindro e marcas de avanço e recuo
  ctx.fillStyle = color;
  ctx.font = 'bold 13px sans-serif';
  ctx.fillText(String.fromCharCode(65 + i), 8, (yTop + yBottom) * 0.5 + 4);
  ctx.fillStyle = colors.axis;
  ctx.font = '11px sans-serif';
  ctx.fillText('+', labelWidth - 16, yTop + 4);
  ctx.fillText('−', labelWidth - 16, yBottom + 4);

  if (!serie || serie.length === 0) return;
  let begin = serie.findIndex((sample) => sample.t >= plot.tStart);
  if (begin === -1) begin = serie.length - 1;
  if (begin > 0) begin -= 1; // uma amostra à esquerda da janela, para continuidade

  ctx.strokeStyle = color;
  ctx.lineWidth = 1.6;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  for (let j = begin; j < serie.length; j++) {
    const x = plot.x + Math.max(0, serie[j].t - plot.tStart) / motionWindowMs * plot.width;
    const y = yBottom - serie[j].p * (yBottom - yTop);
    if (j === begin) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.lineJoin = 'miter';
}
