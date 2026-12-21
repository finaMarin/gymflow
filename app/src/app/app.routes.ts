import { Routes } from '@angular/router';
import { Inici } from './pages/inici/inici';
import { Calendari } from './pages/calendari/calendari';
import { Perfil } from './pages/perfil/perfil';

export const routes: Routes = [
  { path: '', redirectTo: 'inici', pathMatch: 'full' },
  { path: 'inici', component: Inici, title: 'Inici · GymFlow' },
  { path: 'calendari', component: Calendari, title: 'Calendari · GymFlow' },
  { path: 'perfil', component: Perfil, title: 'Perfil · GymFlow' },
  { path: '**', redirectTo: 'inici' },
];
