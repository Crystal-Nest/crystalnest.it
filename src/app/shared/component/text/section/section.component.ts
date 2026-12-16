import { Component, ChangeDetectionStrategy, input } from '@angular/core';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

import { ROUTE } from '~cn/core/model/route.enum';

/**
 * Section component.
 *
 * @export
 * @class SectionComponent
 * @typedef {SectionComponent}
 */
@Component({
  selector: 'cn-section',
  imports: [RouterModule, MatIconModule, MatDividerModule],
  templateUrl: './section.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './section.component.scss',
})
export class SectionComponent {
  /**
   * Current page route.
   *
   * @public
   * @type {!`${ROUTE}`}
   */
  public readonly route = input.required<`${ROUTE}`>();

  /**
   * Title fragment for link navigation.
   *
   * @public
   * @type {string}
   */
  public readonly fragment = input.required<string>();

  /**
   * Title display text.
   *
   * @public
   * @type {string}
   */
  public readonly title = input.required<string>();
}
