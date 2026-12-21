# GymFlow

Plataforma web del **Club Esportiu Turó** · M07 Desenvolupament d'interfícies · 2n DAM.

## Disseny fet amb HTML i CSS (en lloc de Figma)

No vaig poder fer servir el compte d'estudiant de Figma, així que les pàgines que el
projecte demana a Figma (Wireframes, Guia d'estil i Mockups) estan fetes amb HTML, CSS i
JavaScript, sense cap framework. Per veure-les, obre els fitxers amb el navegador.

| Pàgina de Figma | Equivalent en aquest repositori | Setmana |
|---|---|---|
| Wireframes | [`docs/wireframes/index.html`](docs/wireframes/index.html) | 10 |
| Guia d'estil | [`docs/disseny/guia-estil.html`](docs/disseny/guia-estil.html) i [`guia-estil.md`](docs/disseny/guia-estil.md) | 10 |
| Variables (Local variables) | [`docs/disseny/tokens.json`](docs/disseny/tokens.json) → [`tokens.css`](docs/disseny/tokens.css) | 10 |
| Mockups + prototip | [`docs/mockups/index.html`](docs/mockups/index.html) | 11 |

## Estructura

```
gymflow/
├── docs/
│   ├── disseny/       # briefing, personas, mapa, esbossos, guia d'estil, tokens, 04-prova.md
│   ├── wireframes/    # setmana 10: 6 pantalles en escala de grisos
│   └── mockups/       # setmana 11: mockups i prototip «reservar una classe»
├── tests/             # tests de validació del disseny (Jest)
├── package.json
└── README.md
```

## Tests

```bash
npm install
npm test
```

- `tests/contrast.test.js`: comprova el contrast de la paleta (WCAG 2.2 AA) a partir del `tokens.json`.
- `tests/tokens-css.test.js`: comprova que `tokens.css` té els mateixos valors que `tokens.json`.
