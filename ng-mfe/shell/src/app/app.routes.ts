import { NxWelcome } from './nx-welcome';
import { Route } from '@angular/router';

export const appRoutes: Route[] = [
  {
    path: 'mfe-dashboard',
    loadChildren: () =>
      import('mfe_dashboard/Routes').then((m) => m!.remoteRoutes),
  },
  {
    path: 'mfe-auth',
    loadChildren: () => import('mfe_auth/Routes').then((m) => m!.remoteRoutes),
  },
  {
    path: '',
    component: NxWelcome,
  },
];
