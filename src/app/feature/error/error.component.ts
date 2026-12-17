import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CoreStore } from '~cn/core/store/core.store';
import { ButtonComponent } from '~cn/shared/component/button/button/button.component';

/**
 * Error page.
 *
 * @export
 * @class ErrorComponent
 * @typedef {ErrorComponent}
 */
@Component({
  selector: 'cn-error',
  imports: [RouterModule, ButtonComponent],
  templateUrl: './error.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './error.component.scss',
})
export class ErrorComponent {
  private readonly store = inject(CoreStore);
  private readonly router = inject(Router);

  /**
   * Current route.
   *
   * @public
   * @readonly
   * @type {string}
   */
  public get route() {
    return this.router.url.slice(1);
  }

  /**
   * Opens a new GitHub issue for the missing route.
   *
   * @public
   */
  public openIssue() {
    this.store.openIssue({
      title: '404 navigation error',
      behavior: 'The requested page could not be found.',
      error: '404 Not Found',
    });
  }
}
