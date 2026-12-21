import { Component, signal } from '@angular/core';
import { Classe } from '../../models/classe';
import { TargetaClasse } from '../../shared/targeta-classe/targeta-classe';

@Component({
  imports: [TargetaClasse],
  selector: 'app-calendari',
  styleUrl: './calendari.css',
  templateUrl: './calendari.html',
})
export class Calendari {
  classes: Classe[] = [
    { id: '1', nom: 'Spinning', dia: 'Dimarts', hora: '19:00', sala: 'Sala 2', places: 20, ocupades: 17 },
    { id: '2', nom: 'Ioga', dia: 'Dimarts', hora: '18:00', sala: 'Sala 1', places: 15, ocupades: 10 },
    { id: '3', nom: 'Pilates', dia: 'Dimarts', hora: '20:00', sala: 'Sala 1', places: 12, ocupades: 12 },
    { id: '4', nom: 'Body pump', dia: 'Dimecres', hora: '09:30', sala: 'Sala 3', places: 18, ocupades: 5 },
    { id: '5', nom: 'Zumba', dia: 'Dijous', hora: '19:30', sala: 'Sala 2', places: 25, ocupades: 25 },
  ];

  missatge = signal('');

  // Missatge «reserva feta» redactat a la setmana 11 (docs/mockups/prototip.js)
  reservar(classe: Classe) {
    this.missatge.set(`Reserva feta: ${classe.nom}, ${classe.dia} a les ${classe.hora}.`);
  }
}
