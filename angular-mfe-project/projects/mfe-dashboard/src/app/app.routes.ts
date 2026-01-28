import { Routes } from '@angular/router';
import { App } from './app';

export const routes: Routes = [
  {
    path: '',
    component: App,
  },
];

// Exported for Module Federation
export const DASHBOARD_ROUTES: Routes = routes;
