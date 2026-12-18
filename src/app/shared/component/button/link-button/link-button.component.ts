import {Component, ChangeDetectionStrategy, input} from '@angular/core';
import {RouterModule} from '@angular/router';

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
  styleUrl: './link-button.component.scss'
})
export class LinkButtonComponent {
  public readonly link = input.required<string>();

  public readonly fragment = input<string>();

  /**
   * Optional image; either {@link icon} or {@link text} must be set.
   */
  public readonly icon = input('');

  /**
   * Optional text; either {@link icon} or {@link text} must be set.
   */
  public readonly text = input('');

  public readonly disabled = input(false);
}
