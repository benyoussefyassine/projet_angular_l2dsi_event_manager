import { Routes } from '@angular/router';
import { Liste } from './pages/liste/liste';

export const routes: Routes = [
  { path: '', redirectTo: 'evenements', pathMatch: 'full' },
  { path: 'evenements', component: Liste }, // chargement direct
  {
    path: 'evenements/:id',
    loadComponent: () => import('./pages/detail/detail').then(m => m.Detail),
  },
  {
    path: 'evenements/:id/reserver',
    loadComponent: () => import('./pages/reservation/reservation').then(m => m.Reservation),
    // guard : étape 7
  },
  {
    path: 'mes-reservations',
    loadComponent: () => import('./pages/mes-reservations/mes-reservations').then(m => m.MesReservations),
    // guard : étape 7
  },
  {
    path: 'organisateur/nouveau',
    loadComponent: () => import('./pages/nouvel-evenement/nouvel-evenement').then(m => m.NouvelEvenement),
    // guards : étape 7
  },
  {
    path: 'connexion',
    loadComponent: () => import('./pages/connexion/connexion').then(m => m.Connexion),
  },
  {
    path: '**',
    loadComponent: () => import('./pages/introuvable/introuvable').then(m => m.Introuvable),
  },
];