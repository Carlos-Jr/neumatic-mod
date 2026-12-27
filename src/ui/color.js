/* Cor por argumento. `color` aceita um nome do tema ou qualquer cor CSS:

     color="danger"   color="#7c3aed"   color="rebeccapurple"   color="var(--minha)"

   A cor vira o destaque do elemento e de tudo que estiver dentro dele. */
export const COLORS = ['accent', 'success', 'danger', 'warning', 'neutral'];

const NAMED = {
  success: 'var(--ui-success)',
  danger: 'var(--ui-danger)',
  warning: 'var(--ui-warning)',
  neutral: 'var(--ui-ink-2)',
};

export const colorProp = { type: String, default: '' };

/* Classe e estilo que aplicam a cor: <div v-bind="tint(color)">. */
export function tint(color) {
  if (!color || color === 'accent') return {};
  return { class: 'ui-tinted', style: { '--ui-accent': NAMED[color] || color } };
}
