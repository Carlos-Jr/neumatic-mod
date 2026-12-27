# Biblioteca de interface

Componentes Vue 3 no estilo Fluent, com tema claro e escuro. Só depende de `vue` e usa apenas imports relativos.

## Instalar em outro projeto

1. Copie a pasta `ui` inteira (por exemplo para `src/ui`).
2. Instale o Vue 3.5 ou mais novo (a biblioteca usa `useId`) e um empacotador que leia `.vue` e CSS, como o Vite com `@vitejs/plugin-vue`.
3. Registre o plugin:

```js
import { createApp } from 'vue';
import UI from './ui/index.js';
import App from './App.vue';

createApp(App)
  .use(UI, { theme: { mode: 'auto', storageKey: 'meu-app.tema' } }) // as opções são opcionais
  .mount('#app');
```

O plugin registra todos os componentes, aplica o tema e inclui as fontes e o CSS. Também dá para importar um a um: `import { UiButton, dialogs } from './ui/index.js'`.

A demonstração fica em `demo/`. Para abri-la, crie um `ui.html` com `<div id="app"></div>` e `<script type="module" src="/src/ui/demo/main.js"></script>`.

## Usar

```vue
<ui-button color="success" icon="play" @click="iniciar">Iniciar</ui-button>
<div class="ui-surface">texto e fundo do tema</div>
<ui-dialog-host />
<ui-toast-host />
```

Monte `ui-dialog-host` e `ui-toast-host` uma vez, na raiz.

## Cor por argumento

Todo componente visual aceita `color`: um nome do tema (`accent`, `success`, `danger`, `warning`, `neutral`) ou qualquer cor CSS (`#7c3aed`, `teal`, `var(--minha-cor)`). Os tons de hover, o fundo suave e o texto sobre a cor são calculados sozinhos. Em um elemento seu, use `v-bind="tint(cor)"`.

## Tema e destaque

```js
const { mode, isDark, accent, setMode, toggle, setAccent } = useTheme();
setMode('dark');        // 'light', 'dark' ou 'auto'
setAccent('#c2185b');   // destaque da página; '' volta ao padrão
```

A escolha fica guardada no navegador. `<ui-theme-switch />` já faz a troca. Para um trecho com outro tema, use `data-theme="dark"` no elemento. As cores são as variáveis `--ui-*` de `styles/tokens.css`.

## Componentes

`v-model` sem outra indicação é o valor do controle.

| Componente | Props | Eventos | Slots |
|---|---|---|---|
| `ui-icon` | name, size | | |
| `ui-button` | color, variant (solid, outline, subtle, link), size (small), icon, iconEnd, active, loading, disabled, block, href, type | click | padrão |
| `ui-icon-button` | icon, label, title, color, size (small), iconSize, active, disabled | click | |
| `ui-hold-button` | color, active, allowRight, disabled | press, release | padrão |
| `ui-field` | label, hint, error | | padrão |
| `ui-input` | v-model, icon, size, mono, invalid, color (atributos vão ao `input`) | | |
| `ui-number` | v-model, lazy, size, color | | |
| `ui-select` | v-model, options, placeholder, mono, invalid, size, color | | |
| `ui-combobox` | v-model (texto), items `[{value,label,hint,tag,title}]`, placeholder, emptyText, icon, size, mono, invalid, disabled, color | select(item), commit(texto) | create `{ text, close }` |
| `ui-checkbox` | v-model, label, disabled, color | | padrão |
| `ui-radio-group` | v-model, options, label, inline, color | | |
| `ui-switch` | v-model, disabled, color | | padrão (linha clicável) |
| `ui-slider` | v-model, min, max, step, color | | |
| `ui-segmented` | v-model, options `[{value,label,icon,title}]`, label, color | | |
| `ui-tabs` | v-model, tabs `[{id,label,icon,title,badge}]`, compact, label, color | | |
| `ui-doc-tabs` | v-model (índice), tabs `[{key,label,icon,title}]`, label, addTitle, closeTitle, color | close(i), add, rename(i) | |
| `ui-toolbar` | label, color | | padrão |
| `ui-tool-button` | icon, label, title, color, colorText, active, disabled, count, collapse | click | padrão |
| `ui-tool-group` | label, color | | padrão |
| `ui-tool-sep` | | | |
| `ui-card` | title, flush, color | | padrão, actions |
| `ui-badge` | color, solid | | padrão |
| `ui-alert` | color, icon | | padrão |
| `ui-progress` | value, max, label, color | | |
| `ui-led` | on, size, color | | |
| `ui-kbd` | | | padrão |
| `ui-table` | columns `[{key,label,width,align,mono,title,class}]`, rows, rowKey, selected, label, color | row-click(row), row-dblclick(row) | um por coluna `#<key>="{ row, index }"`, empty |
| `ui-menu` | items | select(item) | icon `{ item }` |
| `ui-menu-bar` | menus `[{id,label,title,items}]` | select(item) | icon `{ item }` |
| `ui-popup-menu` | items, x, y | select(item), close | |
| `ui-dialog` | title, icon, width, height, flush, closable, z, color | close | padrão, title, footer (`class="is-start"` vai à esquerda) |
| `ui-dialog-host` | | | |
| `ui-toast-host` | bottom | | |
| `ui-window` | v-model:rect `{x,y,w,h}`, title, minWidth, minHeight, top, z, closeTitle, color | close, focus | icon, status, actions, padrão, footer |
| `ui-dock` | v-model:layout, panels `[{id,title,short,icon}]` | dock(id, lado), hide(id) | um por painel `#<id>`, padrão (centro) |
| `ui-dock-panel`, `ui-dock-tabs`, `ui-dock-menu` | peças internas do `ui-dock` | | |
| `ui-theme-switch` | full | | |

Itens de menu: `{ label, icon, shortcut, color, title, disabled, checked, items }`, `{ sep: true }` ou `{ header }`.

## Funções

```js
if (await dialogs.confirm({ title, message, ok: 'Excluir', color: 'danger' })) excluir();
const nome = await dialogs.prompt({ title, label, value, ok });   // null = cancelou
toast('Projeto salvo.');                                          // { color, icon, duration }
registerIcons({ meu: 'M…', outro: [20, 'M…'] });                  // caminho SVG em grade 16 (ou 20)
dragGesture({ onMove, onEnd, bodyClass });
hasOpenDialog();                                                  // para ignorar atalhos da página

const padrao = createDockLayout({ panels: { nav: { side: 'left' } }, size, weights });
const layout = ref(loadDockLayout('meu-app.paineis', padrao));
saveDockLayout('meu-app.paineis', layout.value);
dockPanel(layout.value, 'nav', 'right');
panelsIn(layout.value, panels, 'right');
```

Há também `togglePanel`, `hidePanel`, `tabify`, `isTabbed` e `activeIn` (ver `dock.js`).

## Navegadores

Precisa de relative color syntax (`oklch(from …)`) e da API `popover`: Chrome e Edge 119, Firefox 128, Safari 18 ou mais novos.

## Licenças

A biblioteca é MIT ([LICENSE](LICENSE)). As fontes (Selawik e IBM Plex, SIL OFL 1.1) e os ícones (Fluent UI System Icons, MIT) mantêm as próprias licenças, em `licenses/`. Ao copiar a pasta, leve os dois.
