/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
/* `editor`: estado e ações da interface, por fatias. */
import { clipboard } from './clipboard.js';
import { comparison } from './comparison.js';
import { files } from './files.js';
import { history } from './history.js';
import { keyboard } from './keyboard.js';
import { language } from './language.js';
import { pointer } from './pointer.js';
import { properties } from './properties.js';
import { selection } from './selection.js';
import { simulation } from './simulation.js';
import { editor } from './store.js';
import { tools } from './tools.js';
import { view } from './view.js';

/* defineProperties mantém os getters das fatias */
Object.assign(editor, {
  rev: 0, // sobe a cada alteração do esquema (o modelo não é reativo)
  tools, pointer, keyboard, selection, clipboard, history, simulation, files, view, language, comparison, properties,
});

export { editor };
export { engine, recorder } from './core.js';
