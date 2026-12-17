import { Injectable } from '@angular/core';
import { Observable, of, tap } from 'rxjs';

import { License } from '../model/license.type';

import { Service } from '~cn/core/service/service.service';

/**
 * Loads and caches license text for generated archives.
 *
 * @export
 * @class LicenseService
 * @typedef {LicenseService}
 * @extends {Service}
 */
@Injectable()
export class LicenseService extends Service {
  private readonly licenses = new Map<License, string>();

  public getLicense(id: License): Observable<string> {
    const cached = this.licenses.get(id);
    return cached === undefined
      ? this.get(`assets/licenses/LICENSE-${id}`, { responseType: 'text' }).pipe(tap((text) => this.licenses.set(id, text)))
      : of(cached);
  }
}
