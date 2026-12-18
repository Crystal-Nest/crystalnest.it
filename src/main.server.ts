import {provideHttpClient, withInterceptors} from '@angular/common/http';
import {BootstrapContext, bootstrapApplication} from '@angular/platform-browser';
import {RenderMode, provideServerRendering, withRoutes} from '@angular/ssr';

import {trackHttpRequests} from '~cn/http/interceptor';
import {wikiProjects} from '~cn/wiki/catalog';

import {AppComponent} from './app/app.component';
import {appConfig} from './app/app.config';

export default (context: BootstrapContext) => bootstrapApplication(AppComponent, {
  providers: [
    ...appConfig.providers,
    provideHttpClient(withInterceptors([trackHttpRequests])),
    provideServerRendering(withRoutes([
      {path: '', renderMode: RenderMode.Prerender},
      {path: 'generator', renderMode: RenderMode.Prerender},
      {path: 'mods', renderMode: RenderMode.Prerender},
      {path: 'versioning', renderMode: RenderMode.Prerender},
      {path: 'wiki', renderMode: RenderMode.Prerender},
      {
        path: 'wiki/:project/:version/:page',
        renderMode: RenderMode.Prerender,
        async getPrerenderParams() {
          return wikiProjects.flatMap(project => project.editions.flatMap(edition => edition.pages.map(page => ({
            project: project.id,
            version: edition.id,
            page: page.id
          }))));
        }
      },
      {path: '**', renderMode: RenderMode.Client}
    ]))
  ]
}, context);
