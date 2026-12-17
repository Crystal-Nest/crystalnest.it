import { inject } from '@angular/core';
import { signalStore, type, withMethods, withState } from '@ngrx/signals';
import { Events, eventGroup, injectDispatch, mapToScope, on, withEventHandlers, withReducer } from '@ngrx/signals/events';
import JSZip from '@progress/jszip-esm';
import { catchError, defer, exhaustMap, filter, finalize, forkJoin, map, of, switchMap, tap } from 'rxjs';

import { TemplateProcessor26 } from '../class/template-processor-26.class';
import { templateVersionOptions } from '../function/template-version.function';
import { SkeletonForm } from '../model/skeleton-form.interface';
import { LicenseService } from '../service/license.service';
import { TemplateService } from '../service/template.service';

import { MinecraftVersion } from '~cn/core/model/minecraft-version.type';
import { CoreStore, coreEvents } from '~cn/core/store/core.store';

interface GeneratorState {
  minecraftVersions: Record<MinecraftVersion, MinecraftVersion>;
  form: SkeletonForm | null;
}

const initialState: GeneratorState = {
  minecraftVersions: {},
  form: null,
};

const generatorEvents = eventGroup({
  source: 'Generator',
  events: {
    versionsRequested: type<void>(),
    versionsLoaded: type<GeneratorState['minecraftVersions']>(),
    generationRequested: type<SkeletonForm>(),
    formSaved: type<SkeletonForm>(),
  },
});

export const GeneratorStore = signalStore(
  withState(initialState),
  withReducer(
    on(generatorEvents.versionsLoaded, ({ payload }) => ({ minecraftVersions: payload })),
    on(generatorEvents.formSaved, ({ payload }) => ({ form: payload })),
  ),
  withEventHandlers((store, events = inject(Events), templateService = inject(TemplateService), licenseService = inject(LicenseService), core = inject(CoreStore)) => {
    const dispatch = injectDispatch(generatorEvents);
    // Keep binary archives out of the serializable state.
    const templates = new Map<MinecraftVersion, ArrayBuffer>();
    return {
      loadVersions$: events.on(generatorEvents.versionsRequested).pipe(
        filter(() => !Object.keys(store.minecraftVersions()).length),
        exhaustMap(() => templateService.getMinecraftVersions().pipe(
          map((branches) => generatorEvents.versionsLoaded(templateVersionOptions(branches))),
          catchError(core.handleEffectError),
        )),
      ),
      generate$: events.on(generatorEvents.generationRequested).pipe(
        exhaustMap(({ payload: form }) => {
          const version = form.minecraftVersion;
          const cached = templates.get(version);
          const template$ = cached ? of(cached) : templateService.getTemplate(version);
          return forkJoin({ template: template$, license: licenseService.getLicense(form.license) }).pipe(
            tap(() => dispatch.formSaved(form)),
            switchMap(({ template, license }) => {
              core.startArchive();
              return defer(async () => {
                const source = await new JSZip().loadAsync(template);
                templates.set(version, template);
                const processor = new TemplateProcessor26(core.setProgress, license, form);
                const archive = processor.processTemplate(source);
                core.setLoadingType({ loadingType: 'indeterminate', force: true });
                return archive.generateAsync({ type: 'blob' });
              }).pipe(finalize(core.finishOperation));
            }),
            map((file) => coreEvents.downloadRequested({ file, id: form.modIdKebab })),
            mapToScope('parent'),
            catchError(core.handleEffectError),
          );
        }),
      ),
    };
  }),
  withMethods(() => {
    const dispatch = injectDispatch(generatorEvents);
    return { loadVersions: dispatch.versionsRequested, generate: dispatch.generationRequested };
  }),
);
