import { Component, ChangeDetectionStrategy, computed, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

/**
 * Label value.
 *
 * @typedef {Value}
 */
type Value = string | number | boolean | null | undefined;

/**
 * Displayable value.
 *
 * @interface DisplayValue
 * @typedef {DisplayValue}
 */
interface DisplayValue {
  /**
   * Actual value to display.
   *
   * @type {string | number | boolean}
   */
  value: string | number | boolean;
  /**
   * Optional icon.
   *
   * @type {?string}
   */
  icon?: string;
}

/**
 * Label component.
 *
 * @export
 * @class LabelComponent
 * @typedef {LabelComponent}
 */
@Component({
  selector: 'cn-label',
  imports: [MatIconModule],
  templateUrl: './label.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './label.component.scss',
})
export class LabelComponent {
  public readonly label = input.required<string>();
  public readonly value = input.required<Value[] | Value>();

  /**
   * List of icons, paired with the corresponding value.
   * If a single icon is provided as a `string` instead of a `string[]`, the icon will be used for all values.
   */
  public readonly icons = input<string | string[]>('');

  protected readonly values = computed<DisplayValue[]>(() => {
    const value = this.value();
    const icons = this.icons();
    return (Array.isArray(value) ? value : [value]).map((item, index) => ({
      value: item ?? '-',
      icon: typeof icons === 'string' ? icons : icons[index],
    }));
  });
}
