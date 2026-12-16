import { Directive, ElementRef, HostListener, input, inject } from '@angular/core';

/**
 * Special keyboard keys that should never be prevented.
 *
 * @type {string[]}
 */
const specialKeys: string[] = ['Backspace', 'Tab', 'End', 'Home', 'ArrowLeft', 'ArrowRight', 'Del', 'Delete'];

/**
 * Directive for custom inputs.
 *
 * @export
 * @class CharFilterDirective
 * @typedef {CharFilterDirective}
 */
@Directive({
  selector: '[charFilter]',
  standalone: true,
})
export class CharFilterDirective {
  private readonly input = inject<ElementRef<HTMLInputElement>>(ElementRef);

  /**
   * The {@link RegExp Regular Expression} used to check whether a given string is allowed.
   *
   * @public
   * @type {(string | RegExp)}
   */
  public readonly regex = input.required<string | RegExp>();

  /** Inserted by Angular inject() migration for backwards compatibility */
  constructor(...args: unknown[]);

  /**
   * @constructor
   * @public
   * @param {ElementRef<HTMLInputElement>} input
   */
  public constructor() {}

  /**
   * Prevents inserting not-allowed characters.
   *
   * @public
   * @param {KeyboardEvent} event
   */
  @HostListener('keydown', ['$event'])
  public onKeyDown(event: KeyboardEvent) {
    const { value, selectionStart, selectionEnd } = this.input.nativeElement,
      nextValue = `${value.slice(0, selectionStart!)}${event.key}${value.slice(selectionEnd!)}`;
    if (!(specialKeys.includes(event.key) || new RegExp(this.regex()).test(nextValue))) {
      event.preventDefault();
    }
  }
}
