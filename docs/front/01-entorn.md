# 01 · Entorn de desenvolupament (setmana 12)

## Versions

| Eina | Versió | Com ho he comprovat |
| --- | --- | --- |
| Node.js | _(resultat de `node -v`)_ | `node -v` |
| npm | _(resultat de `npm -v`)_ | `npm -v` |
| Angular CLI | 22.3.2 | `ng version` |
| Angular | 22.3 | `ng version` |
| Tailwind CSS | 4.3 | `app/package.json` |

## Què fa cada fitxer generat

| Fitxer | Què fa |
| --- | --- |
| package.json | Diu quins paquets necessita el projecte (Angular, Tailwind…) i quines ordres hi ha (`npm start`, `npm test`, `npm run tokens`). |
| angular.json | Configuració de la CLI: on és el codi, quin és el CSS global i com es construeix i se serveix l'aplicació. |
| src/main.ts | És el primer fitxer que s'executa: arrenca Angular i hi carrega el component principal (`App`). |
| src/app/app.ts | La classe del component principal. Hi importo el component `Boto` perquè la pàgina el pugui fer servir. |
| src/app/app.html | La plantilla del component principal: el que es veu. Aquí hi ha l'Inici de GymFlow i els tres botons. |
| src/styles.css | Estils globals: carrega Tailwind, els colors del `tokens.css` i posa el fons i el text de la pàgina. |

## On és cada cosa

- El text d'un botó nou va a `app/src/app/app.html`.
- Els colors globals surten de `docs/disseny/tokens.json`; l'ordre `npm run tokens` genera `app/src/tokens.css`, que no s'edita a mà.
- El component botó és a `app/src/app/shared/boto/`.

## Prova de teclat

Prova feta només amb la tecla Tab a `http://localhost:4200`:

| Comprovació | Resultat |
| --- | --- |
| El focus arriba als botons actius en l'ordre en què es llegeixen | Sí: primer «Reserva» i després «Veure calendari». |
| Es veu clarament quin botó té el focus | Sí: apareix una vora del color primary al voltant del botó. |
| El botó «Classe plena» no rep el focus | Correcte: després de «Veure calendari» el focus surt de la pàgina. |
