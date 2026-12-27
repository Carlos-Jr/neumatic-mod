/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
/* Comparação de arquivos de alunos. */
import { compareFiles } from '@/model/index.js';

export const comparison = {
  open: false,

  async run(list) {
    const inputs = await Promise.all(list.map(async file => {
      let json = [];
      try { json = JSON.parse(await file.text()); } catch { /* conta como corrompido */ }
      return { name: file.name, json };
    }));
    return compareFiles(inputs);
  },
};
