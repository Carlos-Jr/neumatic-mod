/* Aviso rápido no canto da tela. Precisa de um <ui-toast-host /> montado.

     toast('Projeto salvo.');   toast('Falha ao salvar.', { color: 'warning' }); */
import { shallowRef } from 'vue';

export const currentToast = shallowRef(null);
let timer = 0;

export function toast(message, { color = 'success', icon = '', duration = 3500 } = {}) {
  currentToast.value = { message, color, icon };
  clearTimeout(timer);
  timer = setTimeout(() => { currentToast.value = null; }, duration);
}
