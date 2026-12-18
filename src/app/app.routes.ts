import {ActivatedRouteSnapshot, Routes} from '@angular/router';

import {ROUTE} from './core/model/route.enum';

/**
 * Application routes.
 *
 * @type {Routes}
 */
export const ROOT_ROUTES: Routes = [
  {
    path: ROUTE.HOME,
    loadComponent: () => import('~cn/page/home').then(m => m.HomeComponent)
  },
  {
    path: ROUTE.GENERATOR,
    loadChildren: () => import('~cn/page/generator').then(m => m.GENERATOR_ROUTES)
  },
  {
    path: ROUTE.VERSIONING,
    loadComponent: () => import('~cn/page/versioning').then(m => m.VersioningComponent)
  },
  {
    path: ROUTE.MODS,
    loadChildren: () => import('~cn/page/mods').then(m => m.MODS_ROUTES)
  },
  {
    path: ROUTE.WIKI,
    loadComponent: () => import('~cn/page/wiki').then(m => m.WikiIndexComponent)
  },
  {
    path: `${ROUTE.WIKI}/:project/:version/:page`,
    loadComponent: () => import('~cn/page/wiki-article').then(m => m.WikiArticleComponent),
    resolve: {
      article: async({paramMap}: ActivatedRouteSnapshot) => (await import('~cn/wiki/catalog'))
        .loadWikiPage(paramMap.get('project') ?? '', paramMap.get('version') ?? '', paramMap.get('page') ?? '')
    }
  },
  {
    path: '**',
    loadComponent: () => import('~cn/page/error').then(m => m.ErrorComponent)
  }
];
