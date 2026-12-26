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
| `symbol-32.png`, `symbol-180.png`, `symbol-1024.png` | O símbolo em PNG: ícone do site, ícone no celular e redes sociais |

O nome já está em curvas, então não depende da fonte instalada.

```html
<img src="logo/cam1la-light.svg" alt="cam1la" height="32">
```

A versão de uma cor usa `currentColor`: com o SVG dentro do HTML, ela segue a cor do texto. Em um `<img>`, sai preta.

## Regras

- Deixe em volta um espaço livre de pelo menos metade da altura do logo.
- A curva azul é a única cor de destaque permitida dentro de um nome. Títulos e textos continuam em uma cor só.
- Não troque as cores, não incline, não estique e não aplique sombra, contorno ou degradê.
- Não redesenhe o "l" nem escreva o logo com a fonte: use os arquivos.
- No meio de um texto, escreva cam1la e cam1labs normalmente, sempre em minúsculas.
