import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';

import { openIssue } from '~cn/core/redux/actions';
import { State } from '~cn/core/redux/feature';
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
  private readonly store$ = inject<Store<State>>(Store);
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

  /** Inserted by Angular inject() migration for backwards compatibility */
  constructor(...args: unknown[]);

  /**
   * @constructor
   * @public
   * @param {Store<State>} store$
   * @param {Router} router
   */
  public constructor() {}

  /**
   * Opens a new GitHub issue for the missing route.
   *
   * @public
   */
  public openIssue() {
    this.store$.dispatch(
      openIssue({
        title: '404 navigation error',
        body: `\`\`\`json\n${JSON.stringify({ route: this.route }, null, 2)}\n\`\`\``,
      }),
    );
  }
}
