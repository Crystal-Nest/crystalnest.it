import {provideHttpClient, withInterceptors, withXhr} from '@angular/common/http';
import {bootstrapApplication} from '@angular/platform-browser';

import {trackHttpRequests} from '~cn/http/interceptor';

import {AppComponent} from './app/app.component';
import {appConfig} from './app/app.config';

const base = new URL(document.baseURI);
const legacyRoute = /^#\/(generator|versioning|mods)\/?(?=[?#]|$)/;
if (location.pathname === base.pathname && legacyRoute.test(location.hash)) {
  const destination = new URL(`.${location.hash.slice(1)}`, base);
  if (!destination.pathname.endsWith('/')) {
    destination.pathname += '/';
  }
  if (!destination.search) {
    destination.search = location.search;
  }
  location.replace(destination);
} else {
  bootstrapApplication(AppComponent, {
    providers: [...appConfig.providers, provideHttpClient(withXhr(), withInterceptors([trackHttpRequests]))]
  }).catch(console.error);
}
