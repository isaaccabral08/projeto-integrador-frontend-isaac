# ScoutData

Plataforma de análise estatística de jogadores de futebol. Permite consultar gols, assistências e partidas, filtrar por nome e posição, classificar o desempenho, comparar indicadores em gráfico e cadastrar novos jogadores. Feita para quem gosta de acompanhar números do futebol. O objetivo é praticar HTML, CSS e JavaScript puros.

## Tecnologias

HTML5, CSS3 (Flexbox, Grid, variáveis CSS) e JavaScript puro, sem bibliotecas.

## Capturas de tela

> TROQUE: tire os prints (desktop e celular, pelo DevTools), salve em `assets/images/` e ajuste os nomes abaixo.

![Desktop](assets/images/print-desktop.png)
![Celular](assets/images/print-celular.png)

## Estrutura de pastas

```
projeto-integrador-frontend-isaac/
├── index.html
├── README.md
├── css/
│   ├── reset.css
│   └── style.css
├── js/
│   └── script.js
└── assets/
    ├── images/   (campo.png e os prints)
    └── video/    (jogada.mp4 e jogada.webm)
```

## Como executar

Abra o `index.html` no navegador ou use a extensão Live Server do VS Code.

## Mapa dos requisitos

| Requisito | Onde foi atendido |
|---|---|
| Estrutura HTML5, semântica, `main` único | `index.html`: `header`, `nav`, `main`, 5 `section`, `footer` |
| Lista, tabela, link externo, imagem com `alt` | `index.html`: seção Dashboard e seção Análise |
| Formulário (4+ campos, `label`, `fieldset`, `required`, `pattern`/`min`/`max`) | `index.html`: seção Cadastro |
| Vídeo com 2 formatos, `preload` e `poster` | `index.html`: seção Análise |
| Gráfico SVG responsivo | `index.html` (`#grafico`) e `js/script.js`, função `desenharGrafico` |
| Reset e `box-sizing` | `css/reset.css` |
| 5+ variáveis, classes, ID, combinadores | `css/style.css`: `:root`, `.cartao`, `#dashboard img`, `.menu a`, `h1, h2, h3` |
| Estados de link (LVHA) | `css/style.css`: bloco "ESTADOS DO LINK" |
| Navbar Flexbox, `.ativo`, dropdown, `sticky`, hambúrguer | `css/style.css`: `.navbar`, `.ativo`, `.dropdown`, `.topo`, `.menu-botao` |
| Grid, pseudo-classe estrutural, hover com `transform` | `css/style.css`: `.grade`, `.cartao:first-child`, `.cartao:hover` |
| Responsivo | `css/style.css`: `@media (max-width: 48rem)` |
| Lógica (if/else, switch, for...of, while) | `js/script.js`: `classificarNivel`, `nomePosicao`, `somarTotais`, `pegarPrimeiros` |
| Funções, escopo, `Number()` | `js/script.js`: `calcularPontos`, `classificarNivel` |
| `map`, `filter`, `reduce` e DOM | `js/script.js`: `analisarJogadores`, `filtrarJogadores`, `acharMelhor`, `criarCard` |
| Botão com `aria-expanded` | `js/script.js`: menu hambúrguer e botão "Ver detalhes" |
| Delegação de eventos | `js/script.js`, função `tratarCliqueLista` |
| Busca e filtro | `js/script.js`: eventos `input` e `change` |
| Resumo com `aria-live` | `index.html` (`#resumo-lista`) e `js/script.js`, função `atualizarTela` |
| Sem `innerHTML` com texto digitado | `js/script.js`: só `textContent` |

## Autor

Isaac, RGM: (47416751), Engenharia de Software, UNIPÊ.