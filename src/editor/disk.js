/* Simulador pneumático. Derivado do Picuino Pneumatic Simulator,
   Copyright © 2025 Carlos Félix Pardo Martín. Modificado por Carlos Dias Jr (2026).
   GPL-3.0-or-later: veja LICENSE. */
/* Escolher e gravar arquivos no computador. */
import { toast } from '@/ui/index.js';
import { t } from '@/i18n/index.js';

export function pickFile(accept, multiple = false) {
  return new Promise(resolve => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = accept;
    input.multiple = multiple;
    input.onchange = () => resolve(multiple ? [...input.files] : input.files[0]);
    input.oncancel = () => resolve(null);
    input.click();
  });
}

/* Devolve o nome gravado, ou null se a pessoa desistiu ou falhou. */
export async function saveBlob(blob, filename, description, accept) {
  if (!blob) {
    toast(t('saveError'), { color: 'danger' });
    return null;
  }
  if ('showSaveFilePicker' in window) {
    try {
      const handle = await window.showSaveFilePicker({ suggestedName: filename, types: [{ description, accept }] });
      const writable = await handle.createWritable();
      await writable.write(blob);
      await writable.close();
      return handle.name;
    } catch (err) {
      if (err.name === 'AbortError') return null;
      console.error(err); // sem permissão para o seletor: baixa o arquivo
    }
  }
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return filename;
}
