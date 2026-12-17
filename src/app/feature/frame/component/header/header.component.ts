import { Component, ChangeDetectionStrategy, LOCALE_ID, computed, inject, input, signal } from '@angular/core';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { Router } from '@angular/router';

import { ROUTE } from '~cn/core/model/route.enum';
import { LinkButtonComponent } from '~cn/shared/component/button/link-button/link-button.component';

declare const CN_ENABLE_LANGUAGE_SWITCH: boolean;

/**
 * Header component.
 *
 * @export
 * @class HeaderComponent
 * @typedef {HeaderComponent}
 */
@Component({
  selector: 'cn-header',
  imports: [MatMenuModule, MatIconModule, MatDividerModule, LinkButtonComponent],
  templateUrl: './header.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  public readonly activeRoute = input.required<ROUTE>();
  private readonly router = inject(Router);
  protected readonly showLanguageSwitch = CN_ENABLE_LANGUAGE_SWITCH;
  protected readonly alternateLanguage = inject(LOCALE_ID) === 'it' ? 'en' : 'it';
  protected readonly alternatePath = computed(() => {
    const url = this.router.lastSuccessfulNavigation()?.finalUrl?.toString() ?? '/';
    const path = url.replace(/^[^?#]+/, (pathname) => pathname.endsWith('/') ? pathname : `${pathname}/`);
    return this.alternateLanguage === 'it' ? `/it${path}` : path;
  });

  /**
   * Whether the navigation floating menu is open.
   */
  protected readonly menuOpen = signal(false);

  /**
   * Update the tracking of the floating menu's open state.
   *
   * @public
   */
  public onMenuOpen() {
    this.menuOpen.set(true);
  }

  /**
   * Update the tracking of the floating menu's open state.
   *
   * @public
   */
  public onMenuClose() {
    this.menuOpen.set(false);
  }
}
