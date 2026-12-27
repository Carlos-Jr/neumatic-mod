/* Reúne as licenças do que vai no programa compilado (docs/LICENCAS.txt). */
import { readFileSync } from 'node:fs';

const file = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');

const SHIPPED = [
  ['Este programa: fork do Picuino Pneumatic Simulator, de Carlos Félix Pardo Martín, modificado por Carlos Dias Jr', 'GPL-3.0-or-later', 'LICENSE'],
  ['Biblioteca de componentes de interface, de Carlos Dias Jr', 'MIT', 'src/ui/LICENSE'],
  ['Vue 3', 'MIT', 'node_modules/vue/LICENSE'],
  ['Fluent UI System Icons', 'MIT', 'src/ui/licenses/LICENSE-fluent.txt'],
  ['Selawik', 'SIL OFL 1.1', 'src/ui/licenses/LICENSE-selawik.txt'],
  ['IBM Plex Mono', 'SIL OFL 1.1', 'src/ui/licenses/LICENSE-ibm-plex-mono.txt'],
  ['IBM Plex Sans Condensed', 'SIL OFL 1.1', 'src/ui/licenses/LICENSE-ibm-plex-sans.txt'],
];

export function notices() {
  const line = '='.repeat(72);
  return SHIPPED.map(([name, id, path]) => `${line}\n${name} (${id})\n${line}\n\n${file(path).trim()}\n`).join('\n');
}
