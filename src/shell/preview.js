/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
/* Miniatura de um componente, desenhada pelo próprio componente. O desenho
   sai primeiro numa tela folgada, para achar o contorno, e depois é ajustado
   ao cartão. */
import { componentFromData, createComponent } from '@/model/index.js';
import { colors } from '@/model/palette.js';

const SIDE = 600;
const work = document.createElement('canvas');
work.width = work.height = SIDE;
const workCtx = work.getContext('2d', { willReadFrequently: true });

const sample = type => (type === 'Pipe'
  ? componentFromData({ type, init: { x: -30, y: 10 }, end: { x: 30, y: -10 } })
  : createComponent(type, { x: 0, y: 0 }));

function bounds() {
  const { data } = workCtx.getImageData(0, 0, SIDE, SIDE);
  let x1 = SIDE, y1 = SIDE, x2 = 0, y2 = 0;
  for (let i = 3; i < data.length; i += 4) {
    if (data[i] < 8) continue;
    const x = ((i - 3) / 4) % SIDE, y = Math.floor((i - 3) / 4 / SIDE);
    x1 = Math.min(x1, x); x2 = Math.max(x2, x);
    y1 = Math.min(y1, y); y2 = Math.max(y2, y);
  }
  return x2 < x1 ? null : { x: x1, y: y1, w: x2 - x1 + 1, h: y2 - y1 + 1 };
}

export function drawPreview(canvas, type, width, height) {
  const dpr = window.devicePixelRatio || 1;
  workCtx.setTransform(1, 0, 0, 1, 0, 0);
  workCtx.clearRect(0, 0, SIDE, SIDE);
  workCtx.setTransform(2, 0, 0, 2, SIDE / 2, SIDE / 2);
  workCtx.font = '14px sans-serif';
  const { paper } = colors;
  colors.paper = 'transparent'; // o fundo é o do cartão
  sample(type).draw(workCtx);
  colors.paper = paper;
  const box = bounds();
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  if (!box) return;
  /* mesma escala para todos, menor só quando o símbolo não cabe */
  const scale = Math.min(0.4, width / box.w, height / box.h) * dpr;
  const w = box.w * scale, h = box.h * scale;
  canvas.getContext('2d').drawImage(work, box.x, box.y, box.w, box.h, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
}
