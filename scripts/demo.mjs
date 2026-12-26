// Monta a página de demonstração (index.html) com os valores dos tokens.
const escape = (text) => String(text).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

const samples = {
  display: 'Produto, testes e o que eu aprendo',
  heading: 'Projetos',
  title: 'Nome de um projeto',
  lead: 'Um parágrafo de abertura logo abaixo do título.',
  body: 'Texto corrido com no máximo 64 caracteres por linha, para a leitura não cansar.',
  label: 'Publicado em dezembro de 2026',
  button: 'Ver projetos',
};

const pairs = [
  ['ink', 'bg', 'Texto principal sobre o fundo'],
  ['ink-muted', 'surface', 'Texto de apoio sobre um painel'],
  ['cobalt', 'bg', 'Link sobre o fundo'],
  ['on-cobalt', 'cobalt', 'Texto do botão principal'],
  ['on-field', 'cobalt-field', 'Texto sobre bloco cobalto'],
];

// Cada versão do logo tem fundo próprio, igual nos dois temas da página.
const logos = [
  ['light', 'light', 'bg', 'Sobre fundo claro'],
  ['dark', 'dark', 'bg', 'Sobre fundo escuro'],
  ['on-cobalt', 'light', 'cobalt-field', 'Sobre bloco cobalto'],
];

const decimal = (n, digits = 1) => n.toFixed(digits).replace('.', ',');

export function renderDemo({ base, themes, version, entries, contrast }) {
  const logoRows = logos.map(([file, theme, bg, use]) => `
        <li>
          <div class="logo" style="background:${themes[theme][bg].$value.hex}">
            <img src="logo/cam1la-${file}.svg" alt="cam1la">
            <img src="logo/cam1labs-${file}.svg" alt="cam1labs">
          </div>
          <p class="c1-label muted">${use}</p>
        </li>`).join('');

  const faviconRows = Object.entries({ light: 'clara', dark: 'escura' }).map(([theme, name]) => {
    const color = (token) => themes[theme][token].$value.hex;
    return `
        <li>
          <div class="logo" style="background:${color('surface')};color:${color('ink')}">
            <p class="tab c1-label" style="background:${color('bg')}"><img src="logo/favicon/favicon.svg" alt="" width="16" height="16">cam1la</p>
            <div class="icons">${[16, 32, 48].map((size) => `<img src="logo/favicon/favicon.svg" alt="Favicon em ${size}px" width="${size}" height="${size}">`).join('')}</div>
          </div>
          <p class="c1-label muted">Favicon em uma aba ${name} e em 16, 32 e 48px</p>
        </li>`;
  }).join('');

  const colorRows = entries(themes.light).map(([name, token]) => `
        <li>
          <span class="chip" style="background:var(--${name})"></span>
          <div>
            <h3 class="c1-title">${name}</h3>
            <p class="c1-label muted">claro ${token.$value.hex} · escuro ${themes.dark[name].$value.hex}</p>
            <p class="c1-body">${escape(token.$description)}</p>
          </div>
        </li>`).join('');

  const pairRows = pairs.map(([fg, bg, use]) => {
    const [light, dark] = [themes.light, themes.dark].map((t) => contrast(t[fg].$value.hex, t[bg].$value.hex));
    return `
          <li style="color:var(--${fg});background:var(--${bg})">
            <span class="c1-title">${use}</span>
            <span class="c1-label">${decimal(light)}:1 no claro · ${decimal(dark)}:1 no escuro</span>
          </li>`;
  }).join('');

  const typeRows = entries(base.typography).filter(([name]) => !name.endsWith('-mobile')).map(([name, token]) => {
    const size = (t) => `${t.$value.fontSize.value}/${Math.round(t.$value.fontSize.value * t.$value.lineHeight)}`;
    const mobile = base.typography[`${name}-mobile`];
    return `
        <li>
          <p class="c1-label muted">${name} · ${size(token)}, peso ${token.$value.fontWeight}${mobile ? ` · celular ${size(mobile)}` : ''}</p>
          <p class="c1-${name}">${samples[name]}</p>
        </li>`;
  }).join('');

  const spaceRows = entries(base.space).map(([name, token]) => `
          <li><span class="c1-label">space-${name}</span><span class="c1-label muted">${token.$value.value}px</span><span class="bar" style="width:var(--space-${name})"></span></li>`).join('');

  const radiusRows = entries(base.radius).map(([name, token]) => `
          <li><span class="corner" style="border-radius:var(--radius-${name})"></span><span class="c1-label">radius-${name}</span><span class="c1-label muted">${token.$value.value}px</span></li>`).join('');

  return `<!doctype html>
<!-- Arquivo gerado por scripts/build.mjs. Edite scripts/demo.mjs e rode "npm run build". -->
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>cam1labs design system</title>
<meta name="description" content="Logo, cores, tipografia, espaçamento e botão do design system do cam1la.com, nos temas claro e escuro.">
<link rel="icon" href="logo/favicon/favicon.ico" sizes="32x32">
<link rel="icon" href="logo/favicon/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="logo/favicon/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400;500;600;700;800&display=swap">
<link rel="stylesheet" href="dist/tokens.css">
<link rel="stylesheet" href="dist/typography.css">
<link rel="stylesheet" href="components/button/button.css">
<style>
  * { box-sizing: border-box; min-width: 0; }
  body { margin: 0; background: var(--bg); color: var(--ink); font-family: var(--font-sans); font-variant-numeric: tabular-nums; }
  h1, h2, h3, p, ul { margin: 0; padding: 0; }
  ul { list-style: none; }
  .wrap { max-width: calc(var(--container) + 2 * var(--gutter)); margin: 0 auto; padding-inline: var(--gutter); }
  .muted { color: var(--ink-muted); }
  .hero { padding-top: var(--space-9); }
  .hero h1 img { display: block; height: 72px; }
  .hero .c1-lead { margin-top: var(--space-5); }
  .actions { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-5); margin-top: var(--space-6); }
  .tiles { display: block; width: 100%; height: 112px; margin-top: var(--space-9); }
  main > section { padding-block: var(--space-10); }
  main > section + section { border-top: 1px solid var(--line); }
  h2 { margin-bottom: 56px; }
  .logos { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--space-6); }
  .logo { display: flex; flex-direction: column; align-items: flex-start; justify-content: center; gap: var(--space-6); height: 280px; margin-bottom: var(--space-3); padding: var(--space-6); border: 1px solid var(--line); }
  .logo > img { display: block; height: 56px; max-width: 100%; }
  .tab { display: flex; align-items: center; gap: var(--space-2); width: 200px; max-width: 100%; padding: var(--space-3) var(--space-4); border-radius: var(--radius-lg); }
  .icons { display: flex; align-items: flex-end; gap: var(--space-5); }
  .logo > .symbol { height: 128px; margin: auto; }
  .colors { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--space-6) var(--space-7); }
  .colors li { display: grid; grid-template-columns: 96px minmax(0, 1fr); gap: var(--space-5); }
  .colors .c1-body { margin-top: var(--space-2); }
  .chip { height: 96px; border: 1px solid var(--line); }
  .pairs { margin-top: var(--space-8); }
  .pairs li { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: var(--space-2) var(--space-5); padding: var(--space-5); }
  .types li { padding-block: var(--space-5); border-top: 1px solid var(--line); }
  .types li p + p { margin-top: var(--space-3); }
  .measures { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--space-8); }
  .spaces li { display: grid; grid-template-columns: 72px 48px minmax(0, 1fr); align-items: center; padding-block: var(--space-2); }
  .bar { height: var(--space-4); background: var(--ink); }
  .corners { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--space-6); align-content: start; }
  .corners li { display: grid; gap: var(--space-1); }
  .corner { height: 96px; margin-bottom: var(--space-2); background: var(--surface); border: 1px solid var(--ink-muted); }
  .buttons { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-4); padding: var(--space-6); }
  .buttons.c1-field { margin-top: var(--space-5); }
  footer { padding-block: var(--space-6) var(--space-8); border-top: 1px solid var(--line); }
  @media (width < 1024px) {
    .wrap { padding-inline: var(--space-7); }
    .colors, .measures, .logos { grid-template-columns: minmax(0, 1fr); }
  }
  @media (width < 640px) {
    .wrap { padding-inline: var(--space-5); }
    .hero { padding-top: var(--space-8); }
    .hero h1 img { height: 40px; }
    .tiles { margin-top: var(--space-8); }
    main > section { padding-block: var(--space-9); }
    h2 { margin-bottom: var(--space-7); }
    .colors li { grid-template-columns: 64px minmax(0, 1fr); gap: var(--space-4); }
    .chip { height: 64px; }
    .logo { height: 200px; }
    .logo > img { height: 36px; }
  }
</style>
</head>
<body>
<header class="c1-field hero">
  <div class="wrap">
    <h1><img src="logo/cam1labs-on-cobalt.svg" alt="cam1labs"></h1>
    <p class="c1-lead">Branco vidrado, azul cobalto e uma letra firme. O design system do cam1la.com, na versão ${version}.</p>
    <div class="actions">
      <a class="c1-btn c1-btn--primary" href="https://github.com/cam1labs/design-system">Ver no GitHub</a>
      <a class="c1-link" href="#cor">Conhecer a base</a>
    </div>
  </div>
  <svg class="tiles" aria-hidden="true">
    <defs>
      <pattern id="azulejo" width="56" height="56" patternUnits="userSpaceOnUse">
        <rect width="48" height="48" fill="var(--on-field)"/>
        <path fill="var(--tile)" d="M0 0h20A20 20 0 0 1 0 20ZM48 0v20A20 20 0 0 1 28 0ZM0 48V28A20 20 0 0 1 20 48ZM48 48H28A20 20 0 0 1 48 28Z"/>
        <circle cx="24" cy="24" r="6" fill="var(--cobalt-field)"/>
      </pattern>
    </defs>
    <rect width="100%" height="104" fill="url(#azulejo)"/>
  </svg>
</header>
<main class="wrap">
  <section id="logo">
    <h2 class="c1-heading">Logo</h2>
    <ul class="logos">${logoRows}
        <li>
          <div class="logo"><img class="symbol" src="logo/symbol.svg" alt="Símbolo do cam1la"></div>
          <p class="c1-label muted">Símbolo, para espaços quadrados</p>
        </li>${faviconRows}
    </ul>
  </section>
  <section id="cor">
    <h2 class="c1-heading">Cor</h2>
    <ul class="colors">${colorRows}
    </ul>
    <ul class="pairs">${pairRows}
    </ul>
  </section>
  <section id="tipografia">
    <h2 class="c1-heading">Tipografia</h2>
    <ul class="types">${typeRows}
    </ul>
  </section>
  <section id="medidas">
    <h2 class="c1-heading">Espaçamento e cantos</h2>
    <div class="measures">
      <ul class="spaces">${spaceRows}
      </ul>
      <ul class="corners">${radiusRows}
      </ul>
    </div>
  </section>
  <section id="botao">
    <h2 class="c1-heading">Botão</h2>
    <div class="buttons">
      <button class="c1-btn c1-btn--primary" type="button">Ver projetos</button>
      <button class="c1-btn c1-btn--secondary" type="button">Baixar currículo</button>
      <button class="c1-btn c1-btn--secondary" type="button" disabled>Indisponível</button>
      <a class="c1-link" href="#botao">Fale comigo</a>
    </div>
    <div class="buttons c1-field">
      <button class="c1-btn c1-btn--primary" type="button">Ver projetos</button>
      <a class="c1-link" href="#botao">Fale comigo</a>
    </div>
  </section>
</main>
<footer>
  <div class="wrap">
    <button class="c1-btn c1-btn--secondary" type="button" id="theme">Trocar o tema</button>
  </div>
</footer>
<script>
  document.getElementById('theme').addEventListener('click', () => {
    const root = document.documentElement;
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = dark ? 'light' : 'dark';
  });
</script>
</body>
</html>
`;
}
