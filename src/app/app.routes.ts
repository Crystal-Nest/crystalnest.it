import {Routes} from '@angular/router';

import {ROUTE} from './core/model/route.enum';

/**
 * Application routes.
 *
 * @type {Routes}
 */
export const ROOT_ROUTES: Routes = [
  {
    path: ROUTE.HOME,
    loadComponent: () => import('~cn/feature/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: ROUTE.GENERATOR,
    loadChildren: () => import('~cn/feature/generator/generator.routes').then(m => m.GENERATOR_ROUTES)
  },
  {
    path: ROUTE.VERSIONING,
    loadComponent: () => import('~cn/feature/versioning/versioning.component').then(m => m.VersioningComponent)
  },
  {
    path: ROUTE.MODS,
    loadChildren: () => import('~cn/feature/mods/mods.routes').then(m => m.MODS_ROUTES)
  },
  {
    path: '**',
    loadComponent: () => import('~cn/feature/error/error.component').then(m => m.ErrorComponent)
  }
];
