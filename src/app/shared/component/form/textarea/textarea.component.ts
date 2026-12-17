import { CdkTextareaAutosize } from '@angular/cdk/text-field';
import { Component, ChangeDetectionStrategy, input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';

import { CnControlValueAccessor } from '../cva/control-value-accessor';

import { CharFilterDirective } from '~cn/shared/directive/char-filter.directive';

/**
 * Crystal Nest textarea component.
 *
 * @export
 * @class TextareaComponent
 * @typedef {TextareaComponent}
 */
@Component({
  selector: 'cn-textarea',
  imports: [FormsModule, MatInputModule, CharFilterDirective, CdkTextareaAutosize],
  templateUrl: './textarea.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './textarea.component.scss',
})
export class TextareaComponent extends CnControlValueAccessor<string> {
  /** Regex to filter the user input. */
  public readonly regex = input<string | RegExp>(/(.|\n)*/);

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
}
