/* Tema da página: claro, escuro ou automático (segue o sistema), mais a cor de
   destaque. A escolha fica guardada no navegador.

     const { mode, isDark, accent, setMode, toggle, setAccent } = useTheme();
*/
import { computed, reactive, readonly, toRefs } from 'vue';

export const THEME_MODES = ['light', 'dark', 'auto'];

const state = reactive({ mode: 'auto', accent: '', systemDark: false });
let key = 'ui.theme';
let started = false;

const isDark = computed(() => (state.mode === 'auto' ? state.systemDark : state.mode === 'dark'));

function apply() {
  const root = document.documentElement;
  root.dataset.theme = isDark.value ? 'dark' : 'light';
  if (state.accent) root.style.setProperty('--ui-brand', state.accent);
  else root.style.removeProperty('--ui-brand');
}
function save() {
  try { localStorage.setItem(key, JSON.stringify({ mode: state.mode, accent: state.accent })); } catch { /* sem armazenamento */ }
}

/* Lê a escolha guardada e aplica o tema. Chame antes de montar a aplicação;
   o plugin da biblioteca já faz isso. */
export function initTheme({ mode = 'auto', accent = '', storageKey = 'ui.theme' } = {}) {
  key = storageKey;
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(key) || '{}') || {}; } catch { /* usa o padrão */ }
  state.mode = THEME_MODES.includes(saved.mode) ? saved.mode : mode;
  state.accent = typeof saved.accent === 'string' ? saved.accent : accent;
  if (!started) {
    started = true;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    state.systemDark = mq.matches;
    mq.addEventListener('change', ev => { state.systemDark = ev.matches; apply(); });
  }
  apply();
}

function setMode(mode) {
  if (!THEME_MODES.includes(mode)) return;
  state.mode = mode;
  apply();
  save();
}
function toggle() { setMode(isDark.value ? 'light' : 'dark'); }
/* Cor de destaque de toda a página; vazio volta à cor padrão. */
function setAccent(color) {
  state.accent = color || '';
  apply();
  save();
}

export function useTheme() {
  return { ...toRefs(readonly(state)), isDark, setMode, toggle, setAccent };
}
