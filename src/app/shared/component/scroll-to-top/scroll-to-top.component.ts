import { Component, HostBinding, ChangeDetectionStrategy, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { SCROLL_TO_TOP_OPTIONS, ScrollToTopOptions } from './model/scroll-to-top-options.const';

/**
 * Scroll-to-top component.
 *
 * @export
 * @class ScrollToTopComponent
 * @typedef {ScrollToTopComponent}
 */
@Component({
  selector: 'cn-scroll-to-top',
  imports: [MatButtonModule, MatIconModule],
  templateUrl: './scroll-to-top.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './scroll-to-top.component.scss',
})
export class ScrollToTopComponent {
  private readonly scrollToTopOptions = inject<ScrollToTopOptions>(SCROLL_TO_TOP_OPTIONS);

  /**
   * Whether the component is visible.
   *
   * @public
   * @type {boolean}
   */
  @HostBinding('class.visible')
  public visible = false;

  /** Inserted by Angular inject() migration for backwards compatibility */
  constructor(...args: unknown[]);

  /**
   * @constructor
   * @public
   * @param {ScrollToTopOptions} scrollToTopOptions
   */
  public constructor() {
    window.addEventListener('scroll', () => (this.visible = window.scrollY > this.scrollToTopOptions.minScrollHeight && document.body.scrollHeight > this.scrollToTopOptions.minPageHeight));
  }

  /**
   * Scrolls to the top of the page.
   *
   * @public
   */
  public scroll() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }
}
