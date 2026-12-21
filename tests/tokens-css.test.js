// Comprova que docs/disseny/tokens.css té els mateixos valors que tokens.json.
// Així ens assegurem que els mockups (que fan servir el CSS) respecten la guia d'estil.
const fs = require('fs');
const path = require('path');
const tokens = require('../docs/disseny/tokens.json');

const css = fs.readFileSync(path.join(__dirname, '../docs/disseny/tokens.css'), 'utf8');

// primaryHover -> primary-hover
const kebab = (nom) => nom.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase());

// Llegeix el valor d'una variable CSS (o null si no hi és)
function valorCss(variable) {
  const trobat = css.match(new RegExp(`--${variable}:\\s*([^;]+);`));
  return trobat ? trobat[1].trim() : null;
}

describe('tokens.css coincideix amb tokens.json', () => {
  test.each(Object.entries(tokens.color))('color.%s', (nom, valor) => {
    expect(valorCss(`color-${kebab(nom)}`)?.toUpperCase()).toBe(valor.toUpperCase());
  });

  test.each(Object.entries(tokens.space))('space.%s', (nom, valor) => {
    expect(valorCss(`space-${nom}`)).toBe(`${valor}px`);
  });

  test.each(Object.entries(tokens.font.size))('font.size.%s', (nom, valor) => {
    expect(valorCss(`font-size-${nom}`)).toBe(`${valor}px`);
  });

  test.each(Object.entries(tokens.radius))('radius.%s', (nom, valor) => {
    expect(valorCss(`radius-${nom}`)).toBe(`${valor}px`);
  });
});
