import {Directive, ElementRef, inject, input} from '@angular/core';

/**
 * Special keyboard keys that should never be prevented.
 *
 * @type {string[]}
 */
const specialKeys: string[] = [
  'Backspace',
  'Tab',
  'End',
  'Home',
  'ArrowLeft',
  'ArrowRight',
  'Del',
  'Delete'
];

/**
 * Directive for custom inputs.
 *
 * @export
 * @class CharFilterDirective
 * @typedef {CharFilterDirective}
 */
@Directive({
  selector: '[charFilter]',
  host: {'(keydown)': 'onKeyDown($event)'}
})
export class CharFilterDirective {
  private readonly element = inject<ElementRef<HTMLInputElement | HTMLTextAreaElement>>(ElementRef);

  /**
   * The {@link RegExp Regular Expression} used to check whether a given string is allowed.
   */
  public readonly regex = input<string | RegExp>();

  /**
   * Prevents inserting not-allowed characters.
   *
   * @protected
   * @param {KeyboardEvent} event
   */
  protected onKeyDown(event: KeyboardEvent): void {
    const regex = this.regex();
    if (regex === undefined || specialKeys.includes(event.key)) {
      return;
    }

    const {value, selectionStart, selectionEnd} = this.element.nativeElement,
      nextValue = `${value.slice(0, selectionStart!)}${event.key}${value.slice(selectionEnd!)}`;
    if (!new RegExp(regex).test(nextValue)) {
      event.preventDefault();
    }
  }
}
