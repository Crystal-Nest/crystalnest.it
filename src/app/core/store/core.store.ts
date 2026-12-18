import { DOCUMENT } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { ProgressBarMode } from '@angular/material/progress-bar';
import { signalStore, type, withComputed, withMethods, withState } from '@ngrx/signals';
import { Events, eventGroup, injectDispatch, on, withEventHandlers, withReducer } from '@ngrx/signals/events';
import { DeviceDetectorService } from 'ngx-device-detector';
import { EMPTY, ignoreElements, tap } from 'rxjs';

import { IssueReport, issueUrl } from '../function/issue-url';

export interface AppError {
  title: string;
  message: string;
  issueTitle: string;
  behavior: string;
  diagnostic: string;
}

interface CoreState {
  callCounter: number;
  loadingType: ProgressBarMode;
  progress: number;
  error: AppError | null;
}

const initialState: CoreState = {
  callCounter: 0,
  loadingType: 'query',
  progress: -1,
  error: null,
};

export const coreEvents = eventGroup({
  source: 'Core',
  events: {
    /* eslint-disable @typescript-eslint/no-invalid-void-type -- NgRx uses void for events without a payload. */
    operationStarted: type<void>(),
    operationFinished: type<void>(),
    archiveStarted: type<void>(),
    /* eslint-enable @typescript-eslint/no-invalid-void-type */
    loadingTypeChanged: type<{ loadingType: ProgressBarMode; force?: boolean }>(),
    progressChanged: type<number>(),
    errorReported: type<AppError>(),
    downloadRequested: type<{ file: Blob; id: string }>(),
    issueRequested: type<IssueReport>(),
  },
});

export const CoreStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withComputed(({ callCounter }) => ({
    loading: () => callCounter() > 0,
  })),
  withReducer(
    on(coreEvents.operationStarted, (_, { callCounter }) => ({ callCounter: callCounter + 1 })),
    on(coreEvents.operationFinished, (_, { callCounter }): Partial<CoreState> =>
      callCounter > 1 ? { callCounter: callCounter - 1 } : { callCounter: 0, progress: -1, loadingType: 'query' },
    ),
    on(coreEvents.archiveStarted, (_, { callCounter }): Partial<CoreState> => ({ callCounter: callCounter + 1, loadingType: 'determinate', progress: 0 })),
    on(coreEvents.loadingTypeChanged, ({ payload }, state) => ({
      loadingType: !payload.force && state.callCounter > 0 && state.loadingType === 'determinate' ? 'determinate' : payload.loadingType,
    })),
    on(coreEvents.progressChanged, ({ payload }) => ({ progress: payload })),
    on(coreEvents.errorReported, ({ payload }) => ({ error: payload })),
  ),
  withEventHandlers((_, events = inject(Events), device = inject(DeviceDetectorService), document = inject(DOCUMENT)) => ({
    download$: events.on(coreEvents.downloadRequested).pipe(
      tap(({ payload: { file, id } }) => {
        const url = URL.createObjectURL(file);
        const anchor = document.createElement('a');
        anchor.style.display = 'none';
        anchor.href = url;
        anchor.download = `cobweb-mod-skeleton (${id})`;
        document.body.appendChild(anchor);
        anchor.click();
        anchor.remove();
        setTimeout(() => URL.revokeObjectURL(url));
      }),
      ignoreElements(),
    ),
    openIssue$: events.on(coreEvents.issueRequested).pipe(
      tap(({ payload }) => {
        const { os, os_version: osVersion, browser, browser_version: browserVersion } = device.deviceInfo();
        const deviceInfo = `${browser} ${browserVersion}, ${os} ${osVersion}, ${device.deviceType()}`;
        const { origin, pathname, hash } = document.location;
        document.defaultView?.open(issueUrl(payload, `${origin}${pathname}${hash}`, deviceInfo), '_blank', 'noopener,noreferrer');
      }),
      ignoreElements(),
    ),
  })),
  withMethods(() => {
    const dispatch = injectDispatch(coreEvents);
    const reportError = (error: unknown) => dispatch.errorReported(toAppError(error));
    return {
      startOperation: dispatch.operationStarted,
      finishOperation: dispatch.operationFinished,
      startArchive: dispatch.archiveStarted,
      setLoadingType: dispatch.loadingTypeChanged,
      setProgress: dispatch.progressChanged,
      openIssue: dispatch.issueRequested,
      reportError,
      handleEffectError(error: unknown) {
        // HTTP errors have already been reported by the interceptor.
        if (!(error instanceof HttpErrorResponse)) {
          reportError(error);
        }
        return EMPTY;
      },
    };
  }),
);

function toAppError(error: unknown): AppError {
  if (error instanceof HttpErrorResponse) {
    const message = error.error?.message;
    const hasResponse = error.status !== 0;
    const diagnostic = hasResponse ? `HTTP ${error.status}` : 'No HTTP response';
    const fallback = hasResponse ? diagnostic : $localize`:@@networkError.noResponse:networkError.noResponse`;
    return {
      title: $localize`:@@networkError:networkError`,
      message: typeof message === 'string' && message ? `${error.status} - ${message}` : fallback,
      issueTitle: hasResponse ? `${error.status} HTTP error` : 'Network request failed',
      behavior: 'A network request failed while using the website.',
      diagnostic,
    };
  }
  const { name, message } = error instanceof Error ? error : { name: 'Error', message: String(error) };
  return {
    title: $localize`:@@unexpectedError:unexpectedError`,
    message,
    issueTitle: name,
    behavior: 'An unexpected error occurred while using the website.',
    diagnostic: name,
  };
}
