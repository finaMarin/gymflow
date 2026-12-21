// GymFlow · Navegació dels wireframes (setmana 10)
// Mostra una pantalla i amaga les altres, i encén/apaga la graella.

// Mostra la pantalla amb aquest id dins del seu grup (data-grup)
function mostraPantalla(id) {
  const pantalla = document.getElementById(id);
  const grup = pantalla.dataset.grup;

  document.querySelectorAll(`.pantalla[data-grup="${grup}"]`).forEach((p) => {
    p.hidden = p !== pantalla;
  });

  // Marca com a actiu el botó de menú que porta a aquesta pantalla
  document.querySelectorAll(`[data-grup-nav="${grup}"] [data-pantalla]`).forEach((boto) => {
    // data-tambe: altres pantalles que pertanyen a la mateixa secció (Fitxa → Socis)
    const tambe = (boto.dataset.tambe || '').split(' ');
    if (boto.dataset.pantalla === id || tambe.includes(id)) {
      boto.setAttribute('aria-current', 'page');
    } else {
      boto.removeAttribute('aria-current');
    }
  });

  // Avisa la pàgina (Recepció l'escolta per amagar el login)
  document.dispatchEvent(new CustomEvent('canvi-pantalla', { detail: id }));
}

// Qualsevol element amb data-pantalla="id" porta a aquella pantalla
document.addEventListener('click', (event) => {
  const desti = event.target.closest('[data-pantalla]');
  if (desti) {
    event.preventDefault();
    mostraPantalla(desti.dataset.pantalla);
  }
});

// Si l'adreça porta #id (per exemple recepcio.html#socis), obre aquella pantalla
if (location.hash && document.getElementById(location.hash.slice(1))?.classList.contains('pantalla')) {
  mostraPantalla(location.hash.slice(1));
  window.scrollTo(0, 0);
}

// Botó «Mostra la graella»
const botoGraella = document.getElementById('boto-graella');
if (botoGraella) {
  botoGraella.addEventListener('click', () => {
    const activa = document.body.classList.toggle('amb-graella');
    botoGraella.setAttribute('aria-pressed', activa);
  });
}

// Crea les columnes de la graella dins de cada frame
document.querySelectorAll('.graella').forEach((graella) => {
  const columnes = Number(getComputedStyle(graella).getPropertyValue('--columnes'));
  for (let i = 0; i < columnes; i++) {
    graella.appendChild(document.createElement('span'));
  }
});
