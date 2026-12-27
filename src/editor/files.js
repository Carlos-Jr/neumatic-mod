/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
/* Abrir, salvar (aluno ou professor), imagem e exemplos. */
import { parseSchematic, serializeSchematic, setPalette } from '@/model/index.js';
import { toast, useTheme } from '@/ui/index.js';
import { exampleText } from '@/examples/index.js';
import { t } from '@/i18n/index.js';
import { changed, engine, freshNodes, snapshot } from './core.js';
import { pickFile, saveBlob } from './disk.js';
import { editor } from './store.js';

let saved = '[]'; // esquema como foi salvo ou aberto pela última vez

export const files = {
  name: '',
  dirty: false,

  checkDirty() { this.dirty = snapshot() !== saved; },
  markSaved() {
    saved = snapshot();
    this.dirty = false;
  },

  /* Troca o esquema inteiro; o anterior continua no Desfazer. */
  replace(components, name) {
    editor.tools.cancel();
    editor.simulation.reset();
    if (engine.components.length) editor.history.push();
    engine.reset();
    components.forEach(c => engine.addComponent(c));
    freshNodes();
    this.name = name;
    changed();
    this.markSaved();
  },

  newSchema() { this.replace([], ''); },

  load(text, name) {
    const result = parseSchematic(text);
    if (!result) {
      toast(t('openError'), { color: 'danger', icon: 'error' });
      return false;
    }
    this.replace(result.components, name);
    return true;
  },

  async open() {
    const file = await pickFile('.txt,text/plain');
    if (file) this.load(await file.text(), file.name);
  },

  async loadExample(filename) {
    let text = exampleText(filename);
    if (!text) {
      try {
        const answer = await fetch('./' + filename);
        if (answer.ok) text = await answer.text();
      } catch { /* sem servidor */ }
    }
    if (!this.load(text || '', filename)) return;
    editor.view.reset();
  },

  async save(role) {
    const text = serializeSchematic(engine.components, { teacher: role === 'teacher' });
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const name = await saveBlob(blob, this.name || 'neumatic.txt', 'Text', { 'text/plain': ['.txt'] });
    if (name === null) return;
    this.name = name;
    this.markSaved();
    toast(t('saved'));
  },

  /* A imagem sai sempre em tema claro, sem o fantasma do componente. */
  async savePNG() {
    const view = editor.view, ghost = view.ghost, dark = useTheme().isDark.value;
    view.ghost = null;
    setPalette(false);
    view.draw();
    const blob = new Promise(resolve => view.element().toBlob(resolve, 'image/png'));
    view.ghost = ghost;
    setPalette(dark);
    view.draw();
    await saveBlob(await blob, 'image.png', 'PNG', { 'image/png': ['.png'] });
  },
};
