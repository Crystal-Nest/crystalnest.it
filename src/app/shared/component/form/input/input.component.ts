import { Component, ElementRef, ChangeDetectionStrategy, input, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';

import { CharFilterDirective } from '../../../directive/char-filter.directive';
import { CnControlValueAccessor } from '../cva/control-value-accessor';

/**
 * Crystal Nest input component.
 *
 * @export
 * @class InputComponent
 * @typedef {InputComponent}
 * @extends {CnControlValueAccessor<string>}
 */
@Component({
  selector: 'cn-input',
  imports: [FormsModule, MatInputModule, MatIconModule, CharFilterDirective],
  templateUrl: 'input.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: 'input.component.scss',
})
export class InputComponent extends CnControlValueAccessor<string> {
  /** Regex to filter the user input. */
  public readonly regex = input<string | RegExp>(/.*/);

  private readonly inputElement = viewChild.required<ElementRef<HTMLInputElement>>('inputElement');

  /**
   * Handles the `blur` event.
   *
   * @public
   */
  public blur(): void {
    this.onTouched();
  }

  /**
   * Handles the `input` event.
   *
   * @public
   */
  public input(): void {
    this.writeValue(this.value);
  }

  /**
   * Handles the `empty` event.
   *
   * @public
   * @param {MouseEvent} event
   */
  public empty(event: MouseEvent): void {
    event.stopPropagation();
    if (this.value) {
      this.writeValue('');
      this.inputElement().nativeElement.focus();
    }
  }
}
