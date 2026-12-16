import { Component, ChangeDetectionStrategy, input } from '@angular/core';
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
  /**
   * Label.
   *
   * @public
   * @type {!string}
   */
  public readonly label = input.required<string>();

  /**
   * Value to display.
   *
   * @public
   * @type {!(Value[] | Value)}
   */
  public readonly value = input.required<Value[] | Value>();

  /**
   * List of icons, paired with the corresponding value.
   * If a single icon is provided as a `string` instead of a `string[]`, the icon will be used for all values.
   *
   * @public
   * @type {string | string[]}
   */
  public readonly icons = input<string | string[]>('');

  /**
   * Values to display.
   *
   * @public
   * @readonly
   * @type {DisplayValue[]}
   */
  public get values(): DisplayValue[] {
    const valueValue = this.value();
    return Array.isArray(valueValue) ? valueValue.map((value, index) => this.buildItem(value, index)) : [this.buildItem(valueValue)];
  }

  /**
   * Builds a display item.
   *
   * @private
   * @param {Value} value
   * @param {number} [index=0]
   * @returns {DisplayValue}
   */
  private buildItem(value: Value, index = 0): DisplayValue {
    const icons = this.icons();
    return {
      value: value ?? '-',
      icon: typeof icons === 'string' ? icons : icons[index],
    };
  }
}
