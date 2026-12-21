import { Component } from '@angular/core';
import { Boto } from './shared/boto/boto';

@Component({
  imports: [Boto],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
