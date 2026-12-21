import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Classe } from '../../models/classe';
import { TargetaClasse } from '../../shared/targeta-classe/targeta-classe';

@Component({
  imports: [TargetaClasse, RouterLink],
  selector: 'app-inici',
  styleUrl: './inici.css',
  templateUrl: './inici.html',
})
export class Inici {
  propera: Classe = { id: '1', nom: 'Spinning', dia: 'Dimarts', hora: '19:00', sala: 'Sala 2', places: 20, ocupades: 17 };
}
