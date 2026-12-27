/* Textos nas três línguas. `t` lê o estado reativo, então quem a usa no
   template é redesenhado quando a língua muda. */
import { reactive } from 'vue';
import pt from './pt.js';
import en from './en.js';
import es from './es.js';

const tables = { pt, en, es };
const KEY = 'neumatic.lang';

function initial() {
  let saved = '';
  try { saved = localStorage.getItem(KEY) || ''; } catch { /* sem armazenamento */ }
  const lang = saved || (navigator.language || '').slice(0, 2);
  return tables[lang] ? lang : 'pt';
}

export const i18n = reactive({ lang: initial() });
export const LANGS = Object.keys(tables);

export function setLang(lang) {
  if (!tables[lang]) return;
  i18n.lang = lang;
  try { localStorage.setItem(KEY, lang); } catch { /* sem armazenamento */ }
  applyDocument();
}

export function applyDocument() {
  document.documentElement.lang = i18n.lang === 'pt' ? 'pt-BR' : i18n.lang;
  document.title = t('title');
}

export function t(key) { return tables[i18n.lang][key] ?? pt[key] ?? key; }
