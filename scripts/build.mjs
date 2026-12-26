// Gera dist/*.css e index.html a partir de tokens/. Com --check, só confere:
// os arquivos gerados estão em dia e os pares de cor passam o contraste mínimo.
import { readFileSync, writeFileSync } from 'node:fs';
import { renderDemo } from './demo.mjs';

const root = new URL('../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8').replaceAll('\r\n', '\n');
const readJson = (path) => JSON.parse(read(path));

const base = readJson('tokens/base.tokens.json');
const themes = {
  light: readJson('tokens/color-light.tokens.json').color,
  dark: readJson('tokens/color-dark.tokens.json').color,
};
const { version } = readJson('package.json');

const entries = (group) => Object.entries(group).filter(([name]) => !name.startsWith('$'));
const round = (n, digits) => Number(n.toFixed(digits));
const quote = (family) => (family.includes(' ') ? `"${family}"` : family);

function cssValue(token, group) {
  const value = token.$value;
  switch (token.$type ?? group.$type) {
    case 'color': return value.hex;
    case 'dimension':
    case 'duration': return `${value.value}${value.unit}`;
    case 'fontFamily': return value.map(quote).join(', ');
    case 'cubicBezier': return `cubic-bezier(${value.join(', ')})`;
    case 'number': return `${value}${token.$extensions?.['com.cam1la']?.unit ?? ''}`;
    default: throw new Error(`Tipo de token sem conversão para CSS: ${token.$type ?? group.$type}`);
  }
}

const vars = (group, prefix, indent = '  ') =>
  entries(group).map(([name, token]) => `${indent}--${prefix}${name}: ${cssValue(token, group)};`).join('\n');

const header = '/* Arquivo gerado por scripts/build.mjs. Edite tokens/ e rode "npm run build". */\n';

const tokensCss = `${header}
:root {
  color-scheme: light;
${vars(themes.light, '')}

${vars(base.font, 'font-')}

${vars(base.space, 'space-')}

${vars(base.radius, 'radius-')}

${vars(base.layout, '')}

${vars(base.ease, 'ease-')}
${vars(base.duration, 'duration-')}
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    color-scheme: dark;
${vars(themes.dark, '', '    ')}
  }
}

:root[data-theme="dark"] {
  color-scheme: dark;
${vars(themes.dark, '')}
}
`;

// O padrão W3C guarda entreletra em px e entrelinha como multiplicador;
// no CSS voltam a em e px, que é como o sistema as define.
function textStyle({ $value: v }) {
  const size = v.fontSize.value;
  return {
    font: `${v.fontWeight} ${size}px/${Math.round(size * v.lineHeight)}px var(--font-sans)`,
    letterSpacing: v.letterSpacing.value ? `${round(v.letterSpacing.value / size, 4)}em` : 'normal',
  };
}

const wrap = { display: 'balance', heading: 'balance', title: 'balance', lead: 'pretty', body: 'pretty' };
const styles = entries(base.typography);
const typographyCss = header + styles
  .filter(([name]) => !name.endsWith('-mobile'))
  .map(([name, token]) => {
    const style = textStyle(token);
    let css = `\n.c1-${name} {\n  font: ${style.font};\n  letter-spacing: ${style.letterSpacing};\n`;
    if (wrap[name]) css += `  text-wrap: ${wrap[name]};\n`;
    if (wrap[name] === 'pretty') css += '  max-width: var(--measure);\n';
    css += '}\n';
    const mobile = base.typography[`${name}-mobile`];
    if (mobile) {
      const small = textStyle(mobile);
      const { value, unit } = mobile.$extensions['com.cam1la'].below;
      css += `@media (width < ${value}${unit}) {\n  .c1-${name} { font: ${small.font}; letter-spacing: ${small.letterSpacing}; }\n}\n`;
    }
    return css;
  }).join('');

function luminance(hex) {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const textPairs = [
  ['ink', 'bg'], ['ink', 'surface'], ['ink-muted', 'bg'], ['ink-muted', 'surface'],
  ['cobalt', 'bg'], ['cobalt', 'surface'], ['on-cobalt', 'cobalt'], ['on-cobalt', 'cobalt-press'],
  ['on-field', 'cobalt-field'], ['tile', 'on-field'], ['danger', 'bg'], ['success', 'bg'],
];

const errors = [];
for (const [theme, colors] of Object.entries(themes)) {
  for (const [name, { $value }] of entries(colors)) {
    const fromHex = [1, 3, 5].map((i) => parseInt($value.hex.slice(i, i + 2), 16) / 255);
    if ($value.components.some((c, i) => Math.abs(c - fromHex[i]) > 0.002)) {
      errors.push(`${theme}: em ${name}, "components" e "hex" não são a mesma cor.`);
    }
  }
  for (const [fg, bg] of textPairs) {
    const ratio = contrast(colors[fg].$value.hex, colors[bg].$value.hex);
    if (ratio < 4.5) errors.push(`${theme}: ${fg} sobre ${bg} tem contraste ${ratio.toFixed(2)}, abaixo de 4,5.`);
  }
}
const names = Object.values(themes).map((colors) => entries(colors).map(([name]) => name).join());
if (names[0] !== names[1]) errors.push('Os temas claro e escuro não têm os mesmos tokens de cor.');

const outputs = {
  'dist/tokens.css': tokensCss,
  'dist/typography.css': typographyCss,
  'index.html': renderDemo({ base, themes, version, entries, contrast }),
};
const check = process.argv.includes('--check');
if (check) {
  for (const [path, content] of Object.entries(outputs)) {
    let current = '';
    try { current = read(path); } catch { /* ainda não foi gerado */ }
    if (current !== content) errors.push(`${path} está desatualizado. Rode "npm run build".`);
  }
}
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
if (!check) for (const [path, content] of Object.entries(outputs)) writeFileSync(new URL(path, root), content);
console.log(check ? 'Tudo em dia: arquivos gerados e contraste.' : `Gerados: ${Object.keys(outputs).join(', ')}`);
