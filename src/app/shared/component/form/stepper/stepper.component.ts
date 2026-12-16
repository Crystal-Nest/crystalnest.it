import { CommonModule } from '@angular/common';
import { Component, ContentChildren, QueryList, TemplateRef, ChangeDetectionStrategy, input } from '@angular/core';
import { MatStepperModule, StepperOrientation } from '@angular/material/stepper';

import { Step } from './model/step.interface';
import { ButtonComponent } from '../../button/button/button.component';

import { StepDirective } from '~cn/shared/component/form/stepper/directive/step.directive';

/**
 * Stepper component.
 *
 * @export
 * @class StepperComponent
 * @typedef {StepperComponent}
 */
@Component({
  selector: 'cn-stepper',
  imports: [CommonModule, MatStepperModule, ButtonComponent],
  templateUrl: './stepper.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './stepper.component.scss',
})
export class StepperComponent {
  /**
   * Stepper orientation.
   *
   * @public
   * @type {StepperOrientation}
   */
  public readonly orientation = input<StepperOrientation, StepperOrientation | null>('horizontal', { transform: (value: StepperOrientation | null) => value || 'horizontal' });

  /**
   * List of steps.
   *
   * @public
   * @type {Step[]}
   */
  public readonly steps = input.required<Step[]>();

  /**
   * Children step.
   *
   * @public
   * @type {!QueryList<TemplateRef<unknown>>}
   */
  @ContentChildren(StepDirective, { read: TemplateRef })
  public contents!: QueryList<TemplateRef<unknown>>;
}
