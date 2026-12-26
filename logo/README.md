# Logo

O nome escrito na Schibsted Grotesk, em peso 800, com um "l" desenhado: a haste segue a cor do texto e a curva é a peça azul do azulejo. O mesmo "l" aparece nos dois nomes, porque eles são da mesma família.

- **cam1la**: o site principal, cam1la.com.
- **cam1labs**: os experimentos e este design system.

## Arquivos

| Arquivo | Quando usar |
|---|---|
| `cam1la-light.svg`, `cam1labs-light.svg` | Sobre fundo claro, `bg` ou `surface` |
| `cam1la-dark.svg`, `cam1labs-dark.svg` | Sobre fundo escuro, `bg` ou `surface` do tema escuro |
| `cam1la-on-cobalt.svg`, `cam1labs-on-cobalt.svg` | Sobre `cobalt-field` |
| `cam1la-one-color.svg`, `cam1labs-one-color.svg` | Com menos de 24px de altura ou em impressão de uma cor |
| `symbol.svg` | Foto de perfil, ícone de aplicativo e outros espaços quadrados |
| `symbol-1024.png` | O símbolo em PNG, para redes sociais |
| `favicon/` | O ícone do site, na aba do navegador e na tela inicial do celular |

O nome já está em curvas, então não depende da fonte instalada.

```html
<img src="logo/cam1la-light.svg" alt="cam1la" height="32">
```

A versão de uma cor usa `currentColor`: com o SVG dentro do HTML, ela segue a cor do texto. Em um `<img>`, sai preta.

## Favicon

É o símbolo redesenhado para tamanhos pequenos: o "l" é mais grosso e as duas peças se encostam, para continuar nítido em 16px.

| Arquivo | Onde aparece |
|---|---|
| `favicon/favicon.svg` | Aba dos navegadores atuais |
| `favicon/favicon.ico` | Navegadores antigos e buscadores, em 16, 32 e 48px |
| `favicon/apple-touch-icon.png` | Tela inicial do iPhone e do iPad, em 180px |

Copie os três para a raiz do site e coloque no `<head>`:

```html
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
```

O mesmo favicon vale para o cam1la.com e para os experimentos do cam1labs. Acima de 48px, use o símbolo.

## Regras

- Deixe em volta um espaço livre de pelo menos metade da altura do logo.
- A curva azul é a única cor de destaque permitida dentro de um nome. Títulos e textos continuam em uma cor só.
- Não troque as cores, não incline, não estique e não aplique sombra, contorno ou degradê.
- Não redesenhe o "l" nem escreva o logo com a fonte: use os arquivos.
- No meio de um texto, escreva cam1la e cam1labs normalmente, sempre em minúsculas.
