import { CommonModule } from '@angular/common';
import { Component, TemplateRef, ChangeDetectionStrategy, contentChildren, input } from '@angular/core';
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
  public readonly orientation = input<StepperOrientation, StepperOrientation | null>('horizontal', {
    transform: (value) => value ?? 'horizontal',
  });
  public readonly steps = input.required<Step[]>();

  protected readonly contents = contentChildren(StepDirective, { read: TemplateRef });
}
