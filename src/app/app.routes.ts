import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: async () => {
      return import('./sessions-page/sessions-page').then((m) => m.SessionsPage);
    },
  },
  {
    path: 'payment',
    loadComponent: async () => {
      return import('./payment/payment').then((m) => m.Payment);
    },
  },
];
