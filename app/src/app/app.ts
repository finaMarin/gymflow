import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BarraNavegacio } from './shared/barra-navegacio/barra-navegacio';

@Component({
  imports: [RouterOutlet, BarraNavegacio],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
