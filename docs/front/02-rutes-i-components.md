# Setmana 13 · Rutes, targeta de classe i barra de navegació

## Fitxers nous

| Fitxer | Què fa |
| --- | --- |
| src/app/models/classe.ts | La interfície `Classe`: la forma de les dades d'una classe (id, nom, dia, hora, sala, places, ocupades). |
| src/app/app.routes.ts | Diu quina pàgina es veu a cada adreça i el títol de la pestanya. Una adreça desconeguda torna a l'Inici. |
| src/app/app.html | Només marca on van les pàgines (`<router-outlet />`) i la barra de navegació. |
| src/app/shared/barra-navegacio/ | La barra inferior amb Inici, Calendari i Perfil. L'enllaç actiu té color, negreta, línia a dalt i `aria-current="page"`. |
| src/app/shared/targeta-classe/ | La targeta de classe. Rep la classe (`input.required`) i avisa quan es reserva (`output`). |
| src/app/pages/inici/ | L'Inici amb la propera classe i l'enllaç al Calendari. |
| src/app/pages/calendari/ | Les 5 classes amb `@for` i el missatge de reserva amb `aria-live`. |
| src/app/pages/perfil/ | Títol i «Pròximament». |

## Prova de teclat i lector de pantalla

Prova feta a `http://localhost:4200` amb només el teclat:

| Comprovació | Resultat |
| --- | --- |
| Amb Tab arribo a la barra de navegació i en veig el focus | Sí: després de «Reserva» i «Veure tot el calendari» arriben Inici, Calendari i Perfil, amb una vora del color primary. |
| Amb Enter canvio de pàgina | Sí: Enter sobre «Calendari» obre `/calendari` i la pestanya diu «Calendari · GymFlow». |
| L'enllaç de la pàgina actual té `aria-current="page"` | Sí: a `/calendari`, l'enllaç «Calendari» el té. |
| En reservar, el missatge apareix al paràgraf amb `aria-live` | Sí: «Reserva feta: Spinning, Dimarts a les 19:00.» |
| Pilates i Zumba diuen «Classe plena» i el botó està desactivat | Sí. |
| `/piscina` torna a l'Inici | Sí, per la ruta `**`. |
