/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
// Ponto de entrada do modelo: sem DOM e sem Vue.
export * from './constants.js';
export * from './palette.js';
export * from './flow.js';
export * from './componentTypes.js';
export { ComponentBase, newStamp, compInRect } from './ComponentBase.js';
export { Engine, Node } from './Engine.js';
export { Renderer } from './Renderer.js';
export { MotionRecorder, cylinderLetter, drawMotion, motionRange } from './motion.js';
export { cyrb53, parseSchematic, serializeSchematic } from './fileFormat.js';
export { compareFiles } from './compare.js';
