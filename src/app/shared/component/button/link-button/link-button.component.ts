import { Component, ChangeDetectionStrategy, input } from '@angular/core';
import { RouterModule } from '@angular/router';

/**
 * Link button component.
 *
 * @export
 * @class LinkButtonComponent
 * @typedef {LinkButtonComponent}
 */
@Component({
  selector: 'cn-link-button',
  imports: [RouterModule],
  templateUrl: './link-button.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './link-button.component.scss',
})
export class LinkButtonComponent {
  /**
   * Link.
   *
   * @public
   * @type {string}
   */
  public readonly link = input.required<string>();

  /**
   * Optional image.
   * At least one of {@link icon} and {@link text} must be set.
   *
   * @public
   * @type {string}
   */
  public readonly icon = input('');

  /**
   * Optional text.
   * At least one of {@link icon} and {@link text} must be set.
   *
   * @public
   * @type {string}
   */
  public readonly text = input('');

  /**
   * Whether to disable navigation.
   *
   * @public
   * @type {boolean}
   */
  public readonly disabled = input(false);
}
