/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
import { Text } from './components/Text.js';
import { Pipe } from './components/Pipe.js';
import { Manometer } from './components/Manometer.js';
import { Compressor } from './components/Compressor.js';
import { ValveNret } from './components/ValveNret.js';
import { ValveFlow } from './components/ValveFlow.js';
import { ValveOr } from './components/ValveOr.js';
import { ValveAnd } from './components/ValveAnd.js';
import { Escape } from './components/Escape.js';
import { Cylinder1 } from './components/Cylinder1.js';
import { Cylinder2 } from './components/Cylinder2.js';
import { Valve22m } from './components/Valve22m.js';
import { Valve32b } from './components/Valve32b.js';
import { Valve32m } from './components/Valve32m.js';
import { Valve32r } from './components/Valve32r.js';
import { Roller } from './components/Roller.js';
import { Valve32p } from './components/Valve32p.js';
import { Valve52m } from './components/Valve52m.js';
import { Valve52p } from './components/Valve52p.js';

export {
  Text, Pipe, Manometer, Compressor, ValveNret, ValveFlow, ValveOr, ValveAnd, Escape,
  Cylinder1, Cylinder2, Valve22m, Valve32b, Valve32m, Valve32r, Roller, Valve32p, Valve52m, Valve52p,
};

export const componentTypes = {
  Text, Pipe, Manometer, Compressor, ValveNret, ValveFlow, ValveOr, ValveAnd, Escape,
  Cylinder1, Cylinder2, Valve22m, Valve32b, Valve32m, Valve32r, Roller, Valve32p, Valve52m, Valve52p,
};

/** Componente novo em `pos`; o tubo nasce com as duas pontas em `pos`. */
export function createComponent(type, pos) {
  const Ctor = componentTypes[type];
  if (!Ctor) return null;
  return type === 'Pipe' ? new Ctor(pos, pos) : new Ctor(pos);
}

/** Recria a partir do objeto serializado. Sem `data.stamp`, ganha um carimbo novo. */
export function componentFromData(data) {
  const comp = data.type === 'Pipe'
    ? new Pipe(data.init, data.end)
    : createComponent(data.type, { x: data.x || 0, y: data.y || 0 });
  if (!comp) return null;
  if (data.options) {
    Object.assign(comp.options, data.options);
    comp.validateOptions();
  }
  if (data.stamp) comp.timestamp = data.stamp;
  return comp;
}
