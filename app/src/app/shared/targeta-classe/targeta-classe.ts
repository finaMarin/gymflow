import { Component, computed, input, output } from '@angular/core';
import { Classe } from '../../models/classe';
import { Boto } from '../boto/boto';

@Component({
  imports: [Boto],
  selector: 'app-targeta-classe',
  styleUrl: './targeta-classe.css',
  templateUrl: './targeta-classe.html',
})
export class TargetaClasse {
  // Entrada obligatòria: sense classe, la targeta no té sentit
  classe = input.required<Classe>();

  // Sortida: avisa el pare quan el soci vol reservar
  reserva = output<Classe>();

  lliures = computed(() => this.classe().places - this.classe().ocupades);
}
