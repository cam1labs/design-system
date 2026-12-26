# cam1labs design system

O design system do [cam1la.com](https://cam1la.com), o site que apresenta a Camila e o trabalho dela, e dos experimentos do cam1labs. O nome do sistema é sempre em minúsculas: cam1labs.

A direção se chama **Azulejo**: o branco vidrado e o azul cobalto dos azulejos portugueses das fachadas do Recife Antigo, com uma única fonte firme do título ao texto. O cobalto aparece pouco, mas quando aparece ocupa blocos inteiros, como uma parede de azulejo, e não pingos de cor espalhados.

Versão 0.2.0, a base: logo, cor, tipografia, espaçamento, cantos, movimento e o botão. Componentes maiores entram depois, a partir dela.

## Como usar

Copie `dist/` e `components/` para o projeto e carregue a fonte e os estilos:

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400;500;600;700;800&display=swap">
<link rel="stylesheet" href="dist/tokens.css">
<link rel="stylesheet" href="dist/typography.css">
<link rel="stylesheet" href="components/button/button.css">
```

```html
<h1 class="c1-display">Produto, testes e o que eu aprendo</h1>
<a class="c1-btn c1-btn--primary" href="/projetos">Ver projetos</a>
```

Cada token vira uma variável CSS: `var(--ink)`, `var(--space-5)`, `var(--radius-sm)`. O tema segue o sistema de quem visita. Para fixar um deles, use `data-theme="light"` ou `data-theme="dark"` no `<html>`.

## O que tem aqui

| Caminho | O que é |
|---|---|
| `tokens/` | A fonte da verdade, no padrão [W3C Design Tokens 2025.10](https://www.designtokens.org/tr/2025.10/) |
| `dist/` | CSS gerado a partir dos tokens. Não edite à mão |
| `components/` | Componentes, cada um com CSS e regras de uso. Por enquanto, o [botão](components/button/README.md) |
| `logo/` | O logo do cam1la e do cam1labs, o símbolo, o favicon e as [regras de uso](logo/README.md) |
| `index.html` | Página de demonstração, também gerada |
| `scripts/` | O que gera e confere os arquivos. Só precisa do Node 20 ou mais novo, sem instalar nada |

## Como mudar

1. Edite os arquivos em `tokens/` ou `components/`.
2. Rode `npm run build` para gerar o CSS e a demonstração.
3. Rode `npm run check` para confirmar que tudo está em dia e que os pares de texto e fundo passam o contraste.
4. Registre a mudança no [CHANGELOG](CHANGELOG.md) e abra um pull request com o motivo.

## Princípios

As referências são três guias de design (taste-skill, impeccable e as skills de Emil Kowalski) e uma regra: nada com cara de site feito por IA.

- **Quase tudo neutro, uma cor que manda.** De 90 a 95% da interface é `bg`, `surface` e `ink`. O cobalto tem dois papéis só: a ação (`cobalt`) e as áreas grandes (`cobalt-field`).
- **Uma ação cheia por tela.** Só o botão principal é preenchido. O resto é botão secundário ou link.
- **Destaque por contraste, nunca por cor.** Nada de palavra colorida no título, marca-texto ou faixa atrás de texto. A única exceção é a curva do "l" no [logo](logo/README.md).
- **Uma escala calma.** O título da abertura é a maior linha da página; todo título de seção tem o mesmo tamanho.
- **Os detalhes contam.** Números com `tabular-nums`, títulos grandes com espaçamento negativo leve, linhas de no máximo 64 caracteres, movimento rápido e com propósito.

## Cor

Dois temas: Claro (o principal, para quem lê de dia) e Escuro (o mesmo azulejo à noite). Os pares de texto e fundo indicados abaixo passam o contraste AA (4,5:1) nos dois temas.

| Token | Para quê |
|---|---|
| `bg` | Fundo da página |
| `surface` | Painéis e blocos de apoio |
| `line` | Linhas finas entre itens (só decoração) |
| `ink` | Texto principal e títulos |
| `ink-muted` | Texto de apoio, legendas e bordas de controles |
| `cobalt` | Botão principal, links, anel de foco |
| `cobalt-press` | Botão principal no hover e ao apertar |
| `on-cobalt` | Texto sobre o botão principal |
| `cobalt-field` | Blocos grandes em azul |
| `on-field` | Texto sobre `cobalt-field` |
| `tile` | O azul fundo do desenho de azulejo e o texto do botão principal sobre o cobalto |
| `danger`, `success` | Erro e confirmação, sempre com texto explicando |

Regras:

- Texto sobre `cobalt-field` usa `on-field`. Texto sobre o botão principal usa `on-cobalt`. No escuro esses dois são diferentes, então não troque um pelo outro.
- `line` não serve para borda de campo ou botão: para isso use `ink-muted`, que passa 3:1.
- Sem roxo, lilás, neon, degradê, brilho ou sombra colorida. Profundidade vem de `surface` e de `line`, não de sombra.
- O padrão de azulejo (quartos de círculo em `tile` sobre `on-field`) só aparece sobre `cobalt-field`, no máximo uma faixa por página.

## Tipografia

Uma família só: **[Schibsted Grotesk](https://fonts.google.com/specimen/Schibsted+Grotesk)** (Google Fonts, licença aberta), criada para um grupo de jornais da Noruega. Pesos usados: 400, 500, 600, 700 e 800. Carregue só esses.

Cada estilo tem uma classe, como `c1-display` e `c1-body`, que já troca para o tamanho de celular.

| Estilo | Desktop | Celular | Uso |
|---|---|---|---|
| `display` | 84/88, 800 | 40/44 | Título da abertura, um por página |
| `heading` | 56/60, 700 | 32/36 | Título de seção, até duas linhas |
| `title` | 20/28, 600 | 20/28 | Título de item ou case |
| `lead` | 20/32, 400 | 18/28 | Primeiro parágrafo sob um título |
| `body` | 17/26, 400 | 16/25 | Texto corrido |
| `label` | 13/18, 500 | 13/18 | Datas, legendas, rótulos |
| `button` | 15/20, 600 | 15/20 | Texto de botão |

O tamanho de celular vale abaixo de 640px, menos em `body`, que troca abaixo de 1024px.

Regras:

- Tudo em frase normal (só a primeira letra maiúscula). Nunca caixa-alta espaçada, versalete ou rótulo em fonte monoespaçada.
- Itálico só para citações.
- `text-wrap: balance` nos títulos e `text-wrap: pretty` no texto corrido.
- Títulos grandes com espaçamento entre letras de -0,02em a -0,03em; nunca abaixo de -0,04em.
- Nada abaixo de 13px.

## Espaçamento e layout

Escala única de 4 a 128px (`space-1` a `space-10`): 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.

- Conteúdo até `container` (1240px), com margem lateral mínima de 80px no desktop, 48px no tablet e 24px no celular.
- Entre seções: 128px no desktop, 96px no celular.
- Título de seção até o conteúdo: 56px no desktop, 48px no celular.
- Controles com 44px de altura (`control-height`), que também é a menor área de toque.

## Cantos

Quadrados como azulejo: `radius-sm` 4px em botões e campos, `radius-md` 6px em painéis, `radius-lg` 8px em fotos. Nada mais redondo que 8px e nenhum botão em pílula.

## Movimento

- Entrar e sair: `ease-enter`. Mover na tela: `ease-move`. Nunca `ease-in`.
- Interface abaixo de 300ms: botão 120 a 160ms (`duration-press`, 140ms), menus 150 a 250ms.
- Botão apertado: `transform: scale(0.97)`.
- Anime só `transform` e `opacity`; a cor de fundo do botão é a exceção. Nenhum fade igual em todas as seções.
- Com `prefers-reduced-motion: reduce`, tudo vai direto ao estado final.

## Texto

- Frases curtas e diretas, em português do Brasil.
- Botões começam com verbo: "Ver projetos", "Fale comigo".
- Nunca inventar números, clientes ou resultados.

## O que não fazer

- Cards iguais em grade de três com ícone, título e texto.
- Número grande com rótulo pequeno como enfeite.
- Rótulo acima do título, numeração 01/02/03, emoji no lugar de ícone.
- Barra colorida num lado só de um card.
- Mais de uma cor de destaque.
