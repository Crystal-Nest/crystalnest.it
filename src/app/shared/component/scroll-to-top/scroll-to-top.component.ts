import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { SCROLL_TO_TOP_OPTIONS } from './model/scroll-to-top-options.const';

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
  host: {
    '[class.visible]': 'visible()',
    '(window:scroll)': 'updateVisibility()',
  },
})
export class ScrollToTopComponent {
  private readonly scrollToTopOptions = inject(SCROLL_TO_TOP_OPTIONS);

  protected readonly visible = signal(false);

  protected updateVisibility(): void {
    const { minScrollHeight, minPageHeight } = this.scrollToTopOptions;
    this.visible.set(window.scrollY > minScrollHeight && document.body.scrollHeight > minPageHeight);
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
