/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
// Diagrama trajeto-passo dos cilindros.
import { canvasScale, motionKeepMs, motionWindowMs, textFont } from './constants.js';
import { colors } from './palette.js';

const cylindersOf = (engine) =>
  engine.components.filter((c) => c.type === 'Cylinder1' || c.type === 'Cylinder2');

// A, B… Z, A2, B2…
const letterAt = (i) => String.fromCharCode(65 + i % 26) + (i < 26 ? '' : Math.floor(i / 26) + 1);
const colorAt = (i) => colors.motion[i % colors.motion.length];

/** Letra do cilindro no diagrama; vazia para os outros componentes. */
export function cylinderLetter(engine, comp) {
  const i = cylindersOf(engine).indexOf(comp);
  return i < 0 ? '' : letterAt(i);
}

/** Letra ao lado do nome de cada cilindro, na cor da linha dele no diagrama. */
export function drawCylinderLetters(ctx, engine) {
  ctx.save();
  ctx.font = 'bold ' + textFont;
  ctx.textAlign = 'right'; // o nome costuma começar em x - 5
  cylindersOf(engine).forEach((cyl, i) => {
    ctx.fillStyle = colorAt(i);
    ctx.fillText(letterAt(i), cyl.x - 10, cyl.y - 45);
  });
  ctx.restore();
}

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
      // Parado, o cilindro ocupa só as duas pontas do trecho
      if (serie.length > 1 && last.p === p && serie[serie.length - 2].p === p) last.t = t;
      else serie.push({ t, p });
      while (serie.length > 1 && serie[1].t < t - motionKeepMs) serie.shift();
    }
  }
}

const rowHeight = 46;
const marginTop = 8;
const marginBottom = 20;
const labelWidth = 40;
const marginRight = 12;

/** Limites do diagrama no tempo: do que ainda está guardado até agora (ou uma janela inteira). */
export function motionRange(elapsed, windowMs) {
  return { min: Math.max(0, elapsed - motionKeepMs), max: Math.max(elapsed, windowMs) };
}

/** A largura acompanha o elemento pai; a altura depende do número de cilindros.
    `start` é o início da janela visível; sem ele, o diagrama acompanha a simulação. */
export function drawMotion(canvas, recorder, engine, { elapsed = 0, emptyText = '', windowMs = motionWindowMs, start } = {}) {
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

  const plot = { x: labelWidth, width: widthCss - labelWidth - marginRight, windowMs };
  plot.tStart = start ?? Math.max(elapsed, windowMs) - windowMs;
  plot.tEnd = plot.tStart + windowMs;

  drawTimeGrid(ctx, plot, heightCss);
  cylinders.forEach((cyl, i) => drawRow(ctx, plot, recorder.series.get(cyl), i));
}

// Intervalo entre as linhas do tempo: o menor em que os rótulos não se encostam
const timeSteps = [100, 200, 500, 1000, 2000, 5000, 10000, 20000, 30000, 60000];
const minStepWidth = 36;

function timeStep(windowMs, width) {
  return timeSteps.find((step) => step / windowMs * width >= minStepWidth) ?? timeSteps[timeSteps.length - 1];
}

// Uma linha vertical e um rótulo por intervalo
function drawTimeGrid(ctx, { x, width, windowMs, tStart, tEnd }, heightCss) {
  const step = timeStep(windowMs, width);
  const decimals = step < 1000 ? 1 : 0;
  ctx.font = '11px sans-serif';
  ctx.textAlign = 'center';
  ctx.lineWidth = 1;
  for (let i = Math.ceil(tStart / step); i * step <= tEnd; i++) {
    const px = x + (i * step - tStart) / windowMs * width;
    ctx.strokeStyle = colors.line;
    ctx.beginPath();
    ctx.moveTo(px, marginTop);
    ctx.lineTo(px, heightCss - marginBottom);
    ctx.stroke();
    ctx.fillStyle = colors.axis;
    ctx.fillText((i * step / 1000).toFixed(decimals) + 's', px, heightCss - 6);
  }
  ctx.textAlign = 'left';
}

function drawRow(ctx, plot, serie, i) {
  const yTop = marginTop + i * rowHeight + 6; // avançado (+)
  const yBottom = marginTop + (i + 1) * rowHeight - 12; // recuado (-)
  const color = colorAt(i);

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
  ctx.fillText(letterAt(i), 6, (yTop + yBottom) * 0.5 + 4);
  ctx.fillStyle = colors.axis;
  ctx.font = '11px sans-serif';
  ctx.fillText('+', labelWidth - 16, yTop + 4);
  ctx.fillText('−', labelWidth - 16, yBottom + 4);

  if (!serie || serie.length === 0) return;
  let begin = serie.findIndex((sample) => sample.t >= plot.tStart);
  if (begin === -1) return;
  if (begin > 0) begin -= 1; // uma amostra à esquerda da janela, para continuidade

  ctx.save();
  ctx.beginPath();
  ctx.rect(plot.x, yTop - 2, plot.width, yBottom - yTop + 4);
  ctx.clip(); // os trechos que cruzam as bordas da janela são cortados nelas
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.6;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  for (let j = begin; j < serie.length; j++) {
    const x = plot.x + (serie[j].t - plot.tStart) / plot.windowMs * plot.width;
    const y = yBottom - serie[j].p * (yBottom - yTop);
    if (j === begin) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
    if (serie[j].t > plot.tEnd) break;
  }
  ctx.stroke();
  ctx.restore();
}
