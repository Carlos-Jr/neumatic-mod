/* Perguntas no lugar de confirm() e prompt() do navegador. Precisa de um
   <ui-dialog-host /> montado uma vez na aplicação.

     if (await dialogs.confirm({ title, message, ok: 'Excluir', color: 'danger' })) …
     const nome = await dialogs.prompt({ title, label, value });  // null = cancelou

   `message` aceita parágrafos separados por linha em branco. */
import { shallowRef } from 'vue';

export const currentDialog = shallowRef(null);

function ask(opts) {
  return new Promise(resolve => {
    const open = currentDialog.value;
    if (open) open.resolve(open.kind === 'prompt' ? null : false);
    currentDialog.value = { cancel: 'Cancelar', ...opts, resolve };
  });
}

export const dialogs = {
  confirm: opts => ask({ ok: 'Confirmar', ...opts, kind: 'confirm' }),
  prompt: opts => ask({ ok: 'OK', value: '', ...opts, kind: 'prompt' }),
};
