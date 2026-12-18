import {Routes} from '@angular/router';
import {provideDispatcher} from '@ngrx/signals/events';

import {GeneratorComponent} from './generator.component';
import {LicenseService} from './service/license.service';
import {TemplateService} from './service/template.service';
import {GeneratorStore} from './store/generator.store';

export const GENERATOR_ROUTES: Routes = [
  {
    path: '',
    component: GeneratorComponent,
    providers: [
      provideDispatcher(),
      GeneratorStore,
      LicenseService,
      TemplateService
    ]
  }
];
