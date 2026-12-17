import { HttpEventType, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { finalize, tap } from 'rxjs';

import { CoreStore } from '../store/core.store';

export const trackHttpRequests: HttpInterceptorFn = (request, next) => {
  const store = inject(CoreStore);
  store.startOperation();
  return next(request).pipe(
    tap({
      next: (event) => {
        switch (event.type) {
          case HttpEventType.Sent:
            store.setLoadingType({ loadingType: 'indeterminate' });
            break;
          case HttpEventType.UploadProgress:
          case HttpEventType.DownloadProgress:
            store.setLoadingType({ loadingType: event.total ? 'determinate' : 'indeterminate' });
            store.setProgress(event.total ? (event.loaded / event.total) * 100 : -1);
            break;
        }
      },
      error: (error: unknown) => store.reportError(error),
    }),
    finalize(store.finishOperation),
  );
};
