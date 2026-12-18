import { Location } from '@angular/common';
import { Component, ChangeDetectionStrategy, LOCALE_ID, computed, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';

import packageJson from '../../../../../../package.json';

import { LinkButtonComponent } from '~cn/shared/component/button/link-button/link-button.component';

declare const CN_ENABLE_LANGUAGE_SWITCH: boolean;

/**
 * Footer component.
 *
 * @export
 * @class FooterComponent
 * @typedef {FooterComponent}
 */
@Component({
  selector: 'cn-footer',
  imports: [LinkButtonComponent, MatIconModule],
  templateUrl: './footer.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  /**
   * Website version.
   *
   * @public
   * @readonly
   * @type {string}
   */
  public readonly version = packageJson.version;

  private readonly router = inject(Router);
  private readonly location = inject(Location);
  protected readonly showLanguageSwitch = CN_ENABLE_LANGUAGE_SWITCH;
  protected readonly alternateLanguage = inject(LOCALE_ID) === 'it' ? 'en' : 'it';
  protected readonly alternatePath = computed(() => {
    const url = (this.router.lastSuccessfulNavigation()?.finalUrl?.toString() ?? this.location.path(true)) || '/';
    const path = url.replace(/^[^?#]+/, (pathname) => pathname.endsWith('/') ? pathname : `${pathname}/`);
    return this.alternateLanguage === 'it' ? `/it${path}` : path;
  });
}
