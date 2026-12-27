/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
// Formato .txt: [cabeçalho, ...componentes, {type:'hash', hash}], igual ao do programa original.
import { programName, programVersion, teacherStamp } from './constants.js';
import { componentFromData } from './componentTypes.js';

/*
  cyrb53 (c) 2018 bryc (github.com/bryc)
  License: Public domain (or MIT if needed). Attribution appreciated.
  A fast and simple 53-bit string hash function with decent collision resistance.
  Largely inspired by MurmurHash2/3, but with a focus on speed/simplicity.
*/
export function cyrb53(str, seed = 0) {
  let h1 = 0xdeadbeef ^ seed;
  let h2 = 0x41c6ce57 ^ seed;
  for (let i = 0, ch; i < str.length; i++) {
    ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507);
  h1 ^= Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507);
  h2 ^= Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  const hash = 4294967296 * (2097151 & h2) + (h1 >>> 0);
  return hash.toString(16).toUpperCase();
}

/** O rodapé confere com o conteúdo? */
export function validHash(data) {
  if (!Array.isArray(data) || data.length === 0) return false;
  return data.at(-1)?.hash === cyrb53(JSON.stringify(data.slice(0, -1)));
}

/** { components } ou null quando o texto é inválido ou foi alterado. Não cria os nós. */
export function parseSchematic(text) {
  if (!text) return null;
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    return null;
  }
  if (!validHash(data)) return null;

  const components = [];
  for (const item of data.slice(1, -1)) {
    const comp = componentFromData(item);
    if (!comp) continue;
    comp.timestamp = item.stamp;
    components.push(comp);
  }
  return { components };
}

/** Texto do arquivo; com teacher, marca os componentes como do professor. */
export function serializeSchematic(components, { teacher = false } = {}) {
  const schematic = [{ type: 'Schematic', program: programName, version: programVersion }];
  for (const comp of components) {
    const data = comp.serialize();
    if (teacher) data.stamp = teacherStamp;
    schematic.push(data);
  }
  const hash = cyrb53(JSON.stringify(schematic));
  schematic.push({ type: 'hash', hash });
  return JSON.stringify(schematic);
}
