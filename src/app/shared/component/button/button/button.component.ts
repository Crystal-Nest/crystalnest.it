import { Component, ChangeDetectionStrategy, input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatStepperModule } from '@angular/material/stepper';

/**
 * Button component.
 *
 * @export
 * @class ButtonComponent
 * @typedef {ButtonComponent}
 */
@Component({
  selector: 'cn-button',
  imports: [MatIconModule, MatButtonModule, MatStepperModule],
  templateUrl: './button.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './button.component.scss',
})
export class ButtonComponent {
  /**
   * Label.
   *
   * @public
   * @type {!string}
   */
  public readonly label = input.required<string>();

  /**
   * Icon.
   *
   * @public
   * @type {!string}
   */
  public readonly icon = input.required<string>();

  /**
   * Color.
   *
   * @public
   * @type {'primary' | 'accent' | 'warn'}
   */
  public readonly color = input<'primary' | 'accent' | 'warn'>('primary');

  /**
   * Which kind of stepper button it is, if any.
   *
   * @public
   * @type {'next' | 'previous' | ''}
   */
  public readonly stepperKind = input<'next' | 'previous' | ''>('');

  /**
   * Whether it's disabled.
   *
   * @public
   * @type {boolean}
   */
  public readonly isDisabled = input(false);
}
