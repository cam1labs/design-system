# Botão

Retangular, 44px de altura, cantos de 4px e texto de 15px em peso 600.

```html
<link rel="stylesheet" href="dist/tokens.css">
<link rel="stylesheet" href="components/button/button.css">

<a class="c1-btn c1-btn--primary" href="/projetos">Ver projetos</a>
<button class="c1-btn c1-btn--secondary" type="button">Baixar currículo</button>
<a class="c1-link" href="/contato">Fale comigo</a>
```

| Variação | Classe | Quando usar |
|---|---|---|
| Principal | `c1-btn c1-btn--primary` | A ação que a página existe para pedir. Só um por tela. |
| Secundário | `c1-btn c1-btn--secondary` | Ação de apoio. No máximo dois botões lado a lado. |
| Link | `c1-link` | Ações menores, no meio do texto. |

## Sobre o cobalto

Dentro de um bloco `.c1-field`, o botão principal inverte para fundo `on-field` e texto `tile`, e os links ficam `on-field`. O secundário não tem versão para esse fundo: use o link.

## Regras

- Texto em frase normal e começando com verbo: "Ver projetos".
- Nunca em pílula, com degradê, sombra ou contorno fantasma.
- Ao apertar, encolhe para 97% em 140ms. Com redução de movimento, não anima.
- Abaixo de 640px, ocupa a largura toda.
- Use `<a>` quando leva a outra página e `<button>` quando faz algo na mesma página.
