import { Component, ChangeDetectionStrategy, input, linkedSignal, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatCheckboxChange, MatCheckboxModule } from '@angular/material/checkbox';

import { CnControlValueAccessor } from '../cva/control-value-accessor';

/**
 * Shorthand for nullable boolean.
 *
 * @typedef {NullableBoolean}
 */
type NullableBoolean = boolean | null;

/**
 * Crystal Nest checkbox component.
 *
 * @export
 * @class CheckboxComponent
 * @typedef {CheckboxComponent}
 * @extends {CnControlValueAccessor<boolean>}
 */
@Component({
  selector: 'cn-checkbox',
  imports: [FormsModule, MatCheckboxModule],
  templateUrl: 'checkbox.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: 'checkbox.component.scss',
})
export class CheckboxComponent extends CnControlValueAccessor<NullableBoolean> {
  public readonly indeterminate = input(false);

  /** Whether to cycle through checked, unchecked, and indeterminate (null). */
  public readonly tristate = input(false);
  public readonly checked = output<NullableBoolean>();

  protected readonly isIndeterminate = linkedSignal(this.indeterminate);

  /**
   * Handles the checkbox change event.
   *
   * @public
   * @param {MatCheckboxChange} event
   */
  public change(event: MatCheckboxChange) {
    let { checked }: { checked: NullableBoolean } = event;
    if (this.tristate() && checked) {
      this.isIndeterminate.update((value) => !value);
      if (this.isIndeterminate()) {
        this.writeValue(null);
        checked = null;
      }
    }
    this.checked.emit(checked);
    this.onChange(checked);
    this.onTouched();
  }

  /**
   * @inheritdoc
   *
   * @protected
   */
  protected override setValue(): void {
    this.isIndeterminate.set(this.value === null);
  }
}
