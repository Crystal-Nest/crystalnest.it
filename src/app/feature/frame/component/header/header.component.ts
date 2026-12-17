import { Component, ChangeDetectionStrategy, input, signal } from '@angular/core';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';

import { ROUTE } from '~cn/core/model/route.enum';
import { LinkButtonComponent } from '~cn/shared/component/button/link-button/link-button.component';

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
