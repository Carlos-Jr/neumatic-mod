# Picuino Pneumatic Simulator Modded

Este repositório é um fork do projeto original **Picuino Pneumatic Simulator**, desenvolvido por Carlos Félix Pardo Martín, com melhorias focadas em usabilidade, acessibilidade e experiência do usuário.

## 🔧 Sobre o Projeto

O **Picuino Pneumatic Simulator** é uma ferramenta interativa baseada na web para simulação de circuitos pneumáticos, voltada para fins educacionais e experimentação.

## ▶️ Como usar

O programa pronto está em `docs/`: abra `docs/index.html` com duplo clique ou publique a pasta inteira. Funciona sem internet.

Para alterar e gerar de novo (precisa do Node.js 20.19 ou mais novo):

```bash
npm install
npm run dev      # abre em modo de desenvolvimento
npm run build    # gera docs/
```

## 🧱 Organização do código

O programa foi reescrito em Vue 3, com o mesmo visual do Ladder PLC Studio. O modelo físico e o formato dos arquivos continuam os mesmos: circuitos salvos antes abrem normalmente.

| Pasta | Conteúdo |
|---|---|
| `src/model/` | componentes pneumáticos, simulação, desenho e formato dos arquivos |
| `src/editor/` | estado do editor: seleção, ferramentas, histórico, arquivos, teclado |
| `src/shell/` | barras, painéis (Componentes, Diagrama trajeto-passo), janela de propriedades e diálogos |
| `src/ui/` | biblioteca de componentes de interface, com tema claro e escuro |
| `src/i18n/` | textos em português, espanhol e inglês |
| `src/examples/` | circuitos de exemplo |

## ✨ Funcionalidades

Este fork deixa o simulador mais simples de usar e mais confortável para montar circuitos:

* Interface em português do Brasil, espanhol e inglês
* Componentes numa barra lateral: clique para escolher ou arraste para o desenho
* Janela de propriedades do componente (duplo clique, Enter ou tecla `O`)
* Tema claro e escuro, com cor de destaque à escolha
* Painéis que podem ir para qualquer lado da tela
* Grade na área de desenho para facilitar o alinhamento dos componentes
* Zoom para aproximar ou afastar o circuito
* Movimentação da área de desenho para navegar melhor pelo projeto
* Tubulação desenhada em sequência, clicando ponto a ponto
* Diagrama trajeto-passo com escala de tempo ajustável e barra para voltar no tempo
* Cilindros identificados por letra (A, B, C…) no desenho e no diagrama
* Copiar e colar componentes
* Feedback visual para posicionar, mover, deletar, modificar e espelhar componentes
* Controles de simulação com play, pause, próximo passo e reiniciar
* Exibição do tempo e do estado atual da simulação
* Atalhos de teclado, como `D` para deletar e `M` para mover
* Outras melhorias de usabilidade para deixar a criação dos circuitos mais rápida

## 🔗 Links do Projeto Original

* Simulator (Picuino):
  [https://www.picuino.com/neumatic/](https://www.picuino.com/neumatic/)

* Simulator (GitHub Pages):
  [https://picuino.github.io/neumatic/](https://picuino.github.io/neumatic/)

* Tutorial (Espanhol):
  [https://www.picuino.com/es/mecan-neumatic-index.html](https://www.picuino.com/es/mecan-neumatic-index.html)

* Tutorial (Inglês):
  [https://www.picuino.com/en/mecan-neumatic-index.html](https://www.picuino.com/en/mecan-neumatic-index.html)

* Código-fonte original:
  [https://github.com/picuino/neumatic/blob/main/source/index.html](https://github.com/picuino/neumatic/blob/main/source/index.html)

## 📄 Licença

Este projeto continua sob a licença **GNU General Public License v3.0 (GPL-3.0)**, conforme o projeto original.

Você pode redistribuir e/ou modificar este software de acordo com os termos da licença publicada pela Free Software Foundation, na versão 3 da licença ou (a seu critério) qualquer versão posterior.

Este programa é distribuído na expectativa de ser útil, mas **SEM QUALQUER GARANTIA**, incluindo garantias implícitas de comercialização ou adequação a um propósito específico.

O texto completo está em [LICENSE](LICENSE). As fontes (Selawik e IBM Plex, SIL OFL 1.1), os ícones (Fluent UI System Icons, MIT) e o Vue 3 (MIT) mantêm as próprias licenças, reunidas em `docs/LICENCAS.txt`.

Para mais detalhes, consulte:
[https://www.gnu.org/licenses/gpl-3.0.html](https://www.gnu.org/licenses/gpl-3.0.html)
