import {Component, ChangeDetectionStrategy, input} from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {MatStepperModule} from '@angular/material/stepper';
import {RouterLink} from '@angular/router';

/**
 * Button component.
 *
 * @export
 * @class ButtonComponent
 * @typedef {ButtonComponent}
 */
@Component({
  selector: 'cn-button',
  imports: [
    MatIconModule,
    MatButtonModule,
    MatStepperModule,
    RouterLink
  ],
  templateUrl: './button.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './button.component.scss'
})
export class ButtonComponent {
  public readonly label = input.required<string>();

  public readonly icon = input.required<string>();

  public readonly color = input<'primary' | 'accent' | 'warn'>('primary');

  /**
   * Which kind of stepper button it is, if any.
   */
  public readonly stepperKind = input<'next' | 'previous' | ''>('');

  public readonly isDisabled = input(false);

  public readonly route = input<string>();

  public readonly outlined = input(false);
}
