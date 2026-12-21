// Genera src/tokens.css a partir de docs/disseny/tokens.json. No editis tokens.css a mà.
import { readFileSync, writeFileSync } from 'node:fs';

// 1. Llegeix el tokens.json (dues carpetes amunt: de app/scripts/ a l'arrel)
const tokens = JSON.parse(readFileSync(new URL('../../docs/disseny/tokens.json', import.meta.url), 'utf8'));

// 2. Passa els noms a minúscules amb guions: onPrimary -> on-primary
const kebab = (nom) => nom.replace(/[A-Z]/g, (lletra) => '-' + lletra.toLowerCase());

// 3. Converteix cada color en una variable: --color-primary: #0B6E4F;
const linies = Object.entries(tokens.color).map(([nom, valor]) => `  --color-${kebab(nom)}: ${valor};`);

// 4. Ho posa dins de @theme (la configuració de Tailwind 4) i ho escriu a src/tokens.css
const css = `/* Generat per scripts/tokens-css.mjs. No l'editis a mà: canvia el tokens.json. */\n@theme {\n${linies.join('\n')}\n}\n`;
writeFileSync(new URL('../src/tokens.css', import.meta.url), css);
console.log(`tokens.css generat amb ${linies.length} colors`);
