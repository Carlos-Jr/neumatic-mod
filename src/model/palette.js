/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
import { airPressure, compressorPressure } from './constants.js';

const light = {
  ink: '#000000', selected: '#e06000', paper: '#ffffff', grid: '#dddddd', card: '#ffffff',
  muted: '#888888', axis: '#999999', line: '#e4e4e4', guide: '#cccccc',
  selection: 'rgba(0,100,255,0.8)', selectionFill: 'rgba(0,100,255,0.1)',
  motion: ['#0066cc', '#cc3300', '#009933', '#9933cc', '#cc9900', '#0099aa'],
};

const dark = {
  ink: '#e6e6e6', selected: '#ff8c33', paper: '#24282d', grid: '#343940', card: '#2b2f35',
  muted: '#9a9a9a', axis: '#8a8a8a', line: '#3a3f46', guide: '#4c525a',
  selection: 'rgba(80,160,255,0.9)', selectionFill: 'rgba(80,160,255,0.16)',
  motion: ['#4da3ff', '#ff7a4d', '#3fcf6f', '#c07bf0', '#e6bd3c', '#3cc4d6'],
};

let isDark = false;

/** Cores do desenho, lidas na hora de desenhar. */
export const colors = { ...light };

export function setPalette(useDark) {
  isDark = !!useDark;
  Object.assign(colors, isDark ? dark : light);
}

const mix = (a, b, t) => 'rgb(' + a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(',') + ')';

/** Cor da pressão: traço (bg = 0) ou preenchimento de câmara (bg = 1). */
export function pressureColor(pressure, bg = 0) {
  const ratio = (pressure - airPressure) / (compressorPressure - airPressure);
  if (isDark) {
    const r = Math.min(1, Math.max(0, ratio));
    return bg === 0
      ? mix([112, 114, 128], [56, 150, 255], Math.sqrt(r))
      : mix([36, 40, 45], [36, 84, 170], r);
  }
  if (bg === 0) {
    const cp = 32 + Math.round(223 * Math.sqrt(ratio));
    return 'rgb(' + 0 + ',' + 0 + ',' + cp + ')';
  }
  const cp = 255 - Math.round(192 * ratio);
  return 'rgb(' + cp + ',' + cp + ',' + 255 + ')';
}
