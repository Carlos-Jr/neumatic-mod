/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
/* Componentes da paleta e do menu Desenhar. */
export const GROUPS = [
  { id: 'valves', label: 'valvesMenu', types: ['Valve22m', 'Valve32b', 'Valve32m', 'Valve32r', 'Roller', 'Valve32p', 'Valve52m', 'Valve52p'] },
  { id: 'aux', label: 'auxValvesGroup', types: ['ValveNret', 'ValveFlow', 'ValveOr', 'ValveAnd'] },
  { id: 'cylinders', label: 'cylinderMenu', types: ['Cylinder1', 'Cylinder2'] },
  { id: 'other', label: 'otherGroup', types: ['Pipe', 'Compressor', 'Escape', 'Text', 'Manometer'] },
];

/* chave do texto e atalho de cada tipo */
export const nameKey = type => (type === 'Compressor' ? 'cPress' : 'c' + type);
export const SHORTCUTS = { Pipe: 'T', Compressor: 'C', Escape: 'E' };
