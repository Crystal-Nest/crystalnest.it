import { Routes } from '@angular/router';
import { provideDispatcher } from '@ngrx/signals/events';

import { ModsComponent } from './mods.component';
import { ModsService } from './service/mods.service';
import { ModsStore } from './store/mods.store';

export const MODS_ROUTES: Routes = [
  {
    path: '',
    component: ModsComponent,
    providers: [provideDispatcher(), ModsStore, ModsService],
  },
];
