// ============================================================
// GymFlow · Prototip del flux «reservar una classe» (setmana 11)
// Inici → Calendari → Diàleg de confirmació → Missatge «Reserva feta»
// Les dades són de mostra: encara no hi ha servidor.
// ============================================================

// ---------- 1. DADES DE MOSTRA ----------

// Setmana del 23 al 27 de novembre de 2026
const DIES = [
  { id: 'dl', curt: 'Dl', nom: 'dilluns', numero: 23 },
  { id: 'dt', curt: 'Dt', nom: 'dimarts', numero: 24 },
  { id: 'dc', curt: 'Dc', nom: 'dimecres', numero: 25 },
  { id: 'dj', curt: 'Dj', nom: 'dijous', numero: 26 },
  { id: 'dv', curt: 'Dv', nom: 'divendres', numero: 27 },
];

// tipus: cicle · cos-ment · forca   |   places: places lliures (0 = plena)
const CLASSES = [
  { id: 1, dia: 'dl', nom: 'Ioga', tipus: 'cos-ment', hora: '18:00', sala: 'Sala 1', places: 4, reservada: true },
  { id: 2, dia: 'dl', nom: 'Força', tipus: 'forca', hora: '19:00', sala: 'Sala 3', places: 6, reservada: false },
  { id: 3, dia: 'dt', nom: 'Ioga', tipus: 'cos-ment', hora: '18:00', sala: 'Sala 1', places: 5, reservada: false },
  { id: 4, dia: 'dt', nom: 'Spinning', tipus: 'cicle', hora: '19:00', sala: 'Sala 2', places: 3, reservada: false },
  { id: 5, dia: 'dt', nom: 'Pilates', tipus: 'cos-ment', hora: '20:00', sala: 'Sala 1', places: 0, reservada: false },
  { id: 6, dia: 'dc', nom: 'Pilates', tipus: 'cos-ment', hora: '09:30', sala: 'Sala 1', places: 4, reservada: false },
  { id: 7, dia: 'dc', nom: 'Spinning', tipus: 'cicle', hora: '19:00', sala: 'Sala 2', places: 0, reservada: false },
  { id: 8, dia: 'dj', nom: 'Ioga', tipus: 'cos-ment', hora: '18:00', sala: 'Sala 1', places: 2, reservada: false },
  { id: 9, dia: 'dj', nom: 'Força', tipus: 'forca', hora: '19:30', sala: 'Sala 3', places: 8, reservada: false },
  { id: 10, dia: 'dv', nom: 'Spinning', tipus: 'cicle', hora: '18:30', sala: 'Sala 2', places: 7, reservada: false },
];

// Estat de la pantalla del calendari
let diaTriat = 'dl';
let filtreTriat = 'totes';
// Classes on l'usuari s'ha apuntat a la llista d'espera
const llistaEspera = new Set();

// Funcions petites d'ajuda
const $ = (selector) => document.querySelector(selector);
const icona = (nom, mida = '') => `<svg class="icona ${mida}" aria-hidden="true"><use href="#i-${nom}"></use></svg>`;
const nomDia = (idDia) => DIES.find((d) => d.id === idDia).nom;
const majuscula = (text) => text.charAt(0).toUpperCase() + text.slice(1);
const textPlaces = (n) => (n === 1 ? '1 plaça lliure' : `${n} places lliures`);

// ---------- 2. NAVEGACIÓ ENTRE PANTALLES ----------

function mostraPantalla(id) {
  document.querySelectorAll('.pantalla').forEach((p) => {
    p.hidden = p.id !== id;
  });

  // Marca la destinació activa a la barra inferior
  document.querySelectorAll('.nav-inferior [data-pantalla]').forEach((boto) => {
    if (boto.dataset.pantalla === id) {
      boto.setAttribute('aria-current', 'page');
    } else {
      boto.removeAttribute('aria-current');
    }
  });

  if (id === 'inici') pintaInici();
  if (id === 'calendari') pintaCalendari();

  // Portem el focus al títol de la pantalla nova (ajuda a qui fa servir teclat o lector)
  const titol = document.querySelector(`#${id} h1`);
  titol.setAttribute('tabindex', '-1');
  titol.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

// ---------- 3. PANTALLA INICI ----------

function pintaInici() {
  const targeta = $('#propera-classe');
  // La propera classe és la primera reservada (les classes ja estan per ordre)
  const propera = CLASSES.find((c) => c.reservada);

  if (!propera) {
    targeta.innerHTML = `
      <span class="etiqueta" id="propera-etiqueta">PROPERA CLASSE</span>
      <p>Encara no tens cap classe reservada aquesta setmana.</p>`;
    return;
  }

  targeta.innerHTML = `
    <span class="etiqueta" id="propera-etiqueta">PROPERA CLASSE</span>
    <span class="text-display">${propera.nom}</span>
    <span class="dades">
      <span class="fila-icona">${icona('hora')}${majuscula(nomDia(propera.dia))} ${propera.hora}</span>
      <span class="fila-icona">${icona('sala')}${propera.sala}</span>
    </span>
    <button type="button" class="boto boto-outlined" data-veure-dia="${propera.dia}">Veure detall</button>`;
}

// ---------- 4. PANTALLA CALENDARI ----------

function pintaCalendari() {
  // 4.1 Botons dels dies
  $('#dies').innerHTML = DIES.map((d) => `
    <button type="button" class="dia" data-dia="${d.id}" aria-pressed="${d.id === diaTriat}"
      aria-label="${majuscula(d.nom)} ${d.numero}">
      <span>${d.curt}</span><strong>${d.numero}</strong>
    </button>`).join('');

  // 4.2 Xips de filtre
  document.querySelectorAll('#filtres [data-tipus]').forEach((xip) => {
    xip.setAttribute('aria-pressed', xip.dataset.tipus === filtreTriat);
  });

  // 4.3 Títol del dia
  const dia = DIES.find((d) => d.id === diaTriat);
  $('#titol-dia').textContent = `${majuscula(dia.nom)} ${dia.numero}`;

  // 4.4 Targetes de les classes
  const classes = CLASSES.filter((c) => c.dia === diaTriat
    && (filtreTriat === 'totes' || c.tipus === filtreTriat));

  if (classes.length === 0) {
    $('#llista-classes').innerHTML = '<li class="buit">No hi ha classes d\'aquest tipus aquest dia. Prova un altre dia o treu el filtre.</li>';
    return;
  }

  $('#llista-classes').innerHTML = classes.map(pintaClasse).join('');
}

// Torna l'HTML d'una targeta segons l'estat de la classe
function pintaClasse(c) {
  const detalls = `
    <span class="detalls">
      <span>${icona('hora', 's')}${c.hora}</span>
      <span>${icona('sala', 's')}${c.sala}</span>
      <span>${icona('places', 's')}${c.places === 0 ? 'Cap plaça lliure' : textPlaces(c.places)}</span>
    </span>`;

  // a) Ja reservada: xip «Reservada» + botó per anul·lar
  if (c.reservada) {
    return `
      <li class="targeta classe">
        <div class="capcalera-classe">
          <h3 class="text-title">${c.nom}</h3>
          <span class="xip xip-estat xip-ok">${icona('ok', 's')}Reservada</span>
        </div>
        ${detalls}
        <button type="button" class="boto boto-outlined" data-anul="${c.id}">Anul·la la reserva</button>
      </li>`;
  }

  // b) Plena: xip «Plena» (icona + text) + missatge + llista d'espera
  if (c.places === 0) {
    const enEspera = llistaEspera.has(c.id);
    return `
      <li class="targeta classe">
        <div class="capcalera-classe">
          <h3 class="text-title">${c.nom}</h3>
          <span class="xip xip-estat xip-avis">${icona('avis', 's')}Plena</span>
        </div>
        ${detalls}
        ${enEspera
    ? `<p class="avis-ple">Ets a la llista d'espera. T'avisarem si s'allibera una plaça.</p>`
    : `<p class="avis-ple">Aquesta classe és plena. Vols apuntar-te a la llista d'espera?</p>
           <button type="button" class="boto boto-outlined" data-espera="${c.id}">Apunta'm a la llista d'espera</button>`}
      </li>`;
  }

  // c) Amb places: botó principal «Reservar»
  return `
    <li class="targeta classe">
      <div class="capcalera-classe">
        <h3 class="text-title">${c.nom}</h3>
      </div>
      ${detalls}
      <button type="button" class="boto boto-filled" data-reserva="${c.id}"
        aria-label="Reservar ${c.nom} de ${nomDia(c.dia)} a les ${c.hora}">Reservar</button>
    </li>`;
}

// ---------- 5. DIÀLEGS ----------

// Obre el diàleg de confirmació de reserva
function demanaReserva(classe) {
  $('#dialeg-reserva-text').textContent = `${classe.nom}, ${nomDia(classe.dia)} a les ${classe.hora} a la ${classe.sala}.`;
  const dialeg = $('#dialeg-reserva');
  dialeg.returnValue = '';
  dialeg.showModal();

  // Quan es tanca, mirem quin botó s'ha premut (value="si" o "no")
  dialeg.addEventListener('close', () => {
    if (dialeg.returnValue === 'si') {
      classe.reservada = true;
      classe.places -= 1;
      pintaCalendari();
      mostraMissatge(`Reserva feta: ${classe.nom}, ${nomDia(classe.dia)} a les ${classe.hora}.`, 'ok');
    }
  }, { once: true });
}

// Obre el diàleg per anul·lar una reserva
function demanaAnullacio(classe) {
  $('#dialeg-anul-text').textContent = `Deixaràs lliure la teva plaça de ${classe.nom} de ${nomDia(classe.dia)} a les ${classe.hora}.`;
  const dialeg = $('#dialeg-anul');
  dialeg.returnValue = '';
  dialeg.showModal();

  dialeg.addEventListener('close', () => {
    if (dialeg.returnValue === 'si') {
      classe.reservada = false;
      classe.places += 1;
      pintaCalendari();
      mostraMissatge(`Reserva anul·lada: ${classe.nom}, ${nomDia(classe.dia)} a les ${classe.hora}.`, 'info');
    }
  }, { once: true });
}

// ---------- 6. MISSATGES (snackbar) ----------

let temporitzador;

// tipus: 'ok' (verd, confirmació) o 'info' (blau, informació)
function mostraMissatge(text, tipus = 'info') {
  const zona = $('#zona-snackbar');
  const nomIcona = tipus === 'ok' ? 'ok' : 'info';
  zona.innerHTML = `
    <div class="snackbar ${tipus === 'info' ? 'info' : ''}" role="status">
      <span class="fila-icona">${icona(nomIcona)}<span>${text}</span></span>
      <button type="button" class="boto boto-text" data-tanca-missatge aria-label="Tanca el missatge">D'acord</button>
    </div>`;

  // El missatge desapareix sol al cap de 6 segons
  clearTimeout(temporitzador);
  temporitzador = setTimeout(() => { zona.innerHTML = ''; }, 6000);
}

// ---------- 7. CLICS (un sol escoltador per a tota la pàgina) ----------

document.addEventListener('click', (event) => {
  const el = event.target.closest('button');
  if (!el) return;

  if (el.dataset.pantalla) {
    mostraPantalla(el.dataset.pantalla);
  } else if (el.dataset.veureDia) {
    diaTriat = el.dataset.veureDia;
    mostraPantalla('calendari');
  } else if (el.dataset.dia) {
    diaTriat = el.dataset.dia;
    pintaCalendari();
    $(`[data-dia="${diaTriat}"]`).focus();
  } else if (el.dataset.tipus) {
    filtreTriat = el.dataset.tipus;
    pintaCalendari();
  } else if (el.dataset.reserva) {
    demanaReserva(CLASSES.find((c) => c.id === Number(el.dataset.reserva)));
  } else if (el.dataset.anul) {
    demanaAnullacio(CLASSES.find((c) => c.id === Number(el.dataset.anul)));
  } else if (el.dataset.espera) {
    const classe = CLASSES.find((c) => c.id === Number(el.dataset.espera));
    llistaEspera.add(classe.id);
    pintaCalendari();
    mostraMissatge(`T'hem apuntat a la llista d'espera de ${classe.nom}. T'avisarem si s'allibera una plaça.`, 'info');
  } else if (el.dataset.ajuda) {
    mostraMissatge(el.dataset.ajuda, 'info');
  } else if (el.dataset.avis) {
    mostraMissatge(el.dataset.avis, 'info');
  } else if ('tancaMissatge' in el.dataset) {
    $('#zona-snackbar').innerHTML = '';
  }
});

// ---------- 8. INICI DEL PROTOTIP ----------
pintaInici();
