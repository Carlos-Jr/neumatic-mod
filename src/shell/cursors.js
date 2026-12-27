/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
/* Cursor do desenho conforme a ferramenta. As cores são as do próprio
   desenho do cursor, com contorno branco para aparecer nos dois temas. */
const svg = (body, size, x, y, fallback) =>
  `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}' fill='none' stroke-linecap='round' stroke-linejoin='round'>${body}</svg>`)}") ${x} ${y}, ${fallback}`;

const outlined = (d, color) => `<path d='${d}' stroke='white' stroke-width='4.5'/><path d='${d}' stroke='${color}' stroke-width='2.2'/>`;

const TOOL = {
  Delete: svg(outlined('M5 5l12 12M17 5L5 17', 'red'), 22, 11, 11, 'crosshair'),
  Flip: svg(outlined('M2 11h18M2 11l5-5M2 11l5 5M20 11l-5-5M20 11l-5 5', 'dodgerblue'), 22, 11, 11, 'pointer'),
  Options: svg(outlined('M3 19L13 9M13 9l5-6-1 7z', 'seagreen'), 22, 3, 19, 'pointer'),
  Select: 'crosshair',
  component: 'crosshair',
};

export function cursorFor({ tool, grabbing, panning, space }) {
  if (panning) return 'grabbing';
  if (space) return 'grab';
  if (tool === 'Move') return grabbing ? 'grabbing' : 'grab';
  return TOOL[tool] || 'default';
}
