/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
// Comparação de arquivos entregues: corrompidos, com peças do professor e peças repetidas.
import { validHash } from './fileFormat.js';

// json: conteúdo já interpretado ou o texto do arquivo
function read(json) {
  if (typeof json !== 'string') return json;
  try {
    return JSON.parse(json);
  } catch {
    return [];
  }
}

/** [{ name, json }] → { corrupted:[nome], teacher:[{name,count}], shared:[{stamp,files}] } */
export function compareFiles(files) {
  const corrupted = [];
  const teacher = [];
  const database = {};

  for (const file of files) {
    const data = read(file.json);
    if (!validHash(data)) {
      corrupted.push(file.name);
      continue;
    }
    const items = data.slice(1, -1);
    const count = items.filter((item) => item.stamp <= '1900000000').length;
    if (count > 0) teacher.push({ name: file.name, count });

    for (const item of items) {
      const stamp = item.stamp + '+' + item.type;
      database[stamp] ??= [];
      if (!database[stamp].includes(file.name)) database[stamp].push(file.name);
    }
  }

  const shared = Object.keys(database).sort()
    .filter((stamp) => database[stamp].length > 1)
    .map((stamp) => ({ stamp, files: database[stamp] }));

  return { corrupted, teacher, shared };
}
