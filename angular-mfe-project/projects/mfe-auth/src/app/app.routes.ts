import { Routes } from '@angular/router';
import { App } from './app';

export const routes: Routes = [
  {
    path: '',
    component: App,
  },
];

// Exported for Module Federation
export const AUTH_ROUTES: Routes = routes;
