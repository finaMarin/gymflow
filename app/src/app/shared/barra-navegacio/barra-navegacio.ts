import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-barra-navegacio',
  styleUrl: './barra-navegacio.css',
  templateUrl: './barra-navegacio.html',
})
export class BarraNavegacio {
  destinacions = [
    { ruta: '/inici', text: 'Inici' },
    { ruta: '/calendari', text: 'Calendari' },
    { ruta: '/perfil', text: 'Perfil' },
  ];
}
