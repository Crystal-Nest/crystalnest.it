import { STEPPER_GLOBAL_OPTIONS } from '@angular/cdk/stepper';
import { provideHttpClient, withInterceptors, withXhr } from '@angular/common/http';
import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { MAT_RIPPLE_GLOBAL_OPTIONS } from '@angular/material/core';
import { MAT_FORM_FIELD_DEFAULT_OPTIONS } from '@angular/material/form-field';
import { MAT_SNACK_BAR_DEFAULT_OPTIONS } from '@angular/material/snack-bar';
import { provideClientHydration, withI18nSupport, withNoHttpTransferCache } from '@angular/platform-browser';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideRouter, withComponentInputBinding, withInMemoryScrolling } from '@angular/router';
import { provideDispatcher } from '@ngrx/signals/events';
import { MARKED_OPTIONS, provideMarkdown } from 'ngx-markdown';

import { ROOT_ROUTES } from './app.routes';
import { trackHttpRequests } from './core/service/interceptor.service';
import { SCROLL_TO_TOP_OPTIONS } from './shared/component/scroll-to-top/model/scroll-to-top-options.const';

/**
 * Application configuration.
 *
 * @type {ApplicationConfig}
 */
export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection(),
    provideClientHydration(withI18nSupport(), withNoHttpTransferCache()),
    provideHttpClient(withXhr(), withInterceptors([trackHttpRequests])),
    provideDispatcher(),
    provideRouter(
      ROOT_ROUTES,
      withComponentInputBinding(),
      withInMemoryScrolling({
        scrollPositionRestoration: 'top',
        anchorScrolling: 'enabled',
      }),
    ),
    provideAnimationsAsync(),
    provideMarkdown({
      markedOptions: {
        provide: MARKED_OPTIONS,
        useValue: {
          gfm: true,
          breaks: false,
        },
      },
    }),
    {
      provide: MAT_RIPPLE_GLOBAL_OPTIONS,
      useValue: {
        disabled: true,
        animation: {
          enterDuration: 0,
          exitDuration: 0,
        },
      },
    },
    {
      provide: MAT_FORM_FIELD_DEFAULT_OPTIONS,
      useValue: { subscriptSizing: 'dynamic' },
    },
    {
      provide: STEPPER_GLOBAL_OPTIONS,
      useValue: { showError: true },
    },
    {
      provide: MAT_SNACK_BAR_DEFAULT_OPTIONS,
      useValue: {
        politeness: 'assertive',
        horizontalPosition: 'right',
        verticalPosition: 'top',
        panelClass: 'cn-snack-bar',
      },
    },
    {
      provide: SCROLL_TO_TOP_OPTIONS,
      useValue: {
        minPageHeight: 2048,
        minScrollHeight: 384,
      },
    },
  ],
};
