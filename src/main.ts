import { bootstrapApplication } from '@angular/platform-browser';

import { AppComponent } from './app/app.component';
import { appConfig } from './app/app.config';

const { hash, pathname, search } = location;
const legacyRoute = /^(#\/(generator|versioning|mods))(?=$|[/?#])/.exec(hash);
if (pathname === '/' && legacyRoute) {
  const destination = new URL(hash.slice(1), location.origin);
  if (!destination.search) {
    destination.search = search;
  }
  location.replace(destination);
} else {
  bootstrapApplication(AppComponent, appConfig).catch(console.error);
}
