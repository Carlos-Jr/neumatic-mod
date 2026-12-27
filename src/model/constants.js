/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
export const programName = 'Picuino Pneumatic Simulator';
export const programVersion = '2.7';

export const grid = 10;
export const lineWidth = 2;
export const nearDist = 5;
export const textFont = '14px sans-serif';
export const canvasScale = 2;
export const minCanvasWidth = 320 * canvasScale;
export const minCanvasHeight = 320 * canvasScale;

export const airPressure = 1; // bar absoluto
export const compressorPressure = 6; // bar relativo
export const conductanceBase = 2000;
export const minTimestamp = parseInt('1900000000', 16);
export const teacherStamp = '1000000000';

// Clicar no corpo da válvula manual também a aciona
export const activateValvesTouchingBody = true;

export const ZOOM_MIN = 0.2;
export const ZOOM_MAX = 5.0;
export const ZOOM_STEP = 0.1;
export const undoMaxDepth = 100;

export const motionWindowMs = 12000; // janela visível do diagrama
export const motionKeepMs = 60000; // retenção das amostras

export function snap(v, gr = grid) {
  return Math.round(v / gr) * gr;
}
