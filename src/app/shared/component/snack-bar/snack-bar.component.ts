import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MAT_SNACK_BAR_DATA, MatSnackBarModule, MatSnackBarRef } from '@angular/material/snack-bar';

/**
 * Crystal Nest snackbar component.
 *
 * @export
 * @class SnackBarComponent
 * @typedef {SnackBarComponent}
 */
@Component({
  selector: 'cn-snack-bar',
  imports: [MatSnackBarModule, MatButtonModule, MatIconModule],
  templateUrl: './snack-bar.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './snack-bar.component.scss',
})
export class SnackBarComponent {
  readonly data = inject<HttpErrorResponse>(MAT_SNACK_BAR_DATA);

  /**
   * Snack Bar reference.
   *
   * @public
   * @readonly
   * @type {MatSnackBarRef<any>}
   */
  public readonly snackBarRef = inject(MatSnackBarRef);

  /** Inserted by Angular inject() migration for backwards compatibility */
  constructor(...args: unknown[]);

  /**
   * @constructor
   * @public
   * @param {HttpErrorResponse} data
   */
  public constructor() {}
}
