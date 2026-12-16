import { ViewportScroller } from '@angular/common';
import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';
import { RouterOutlet } from '@angular/router';

import { FrameComponent } from '~cn/feature/frame/frame.component';

/**
 * App component.
 *
 * @export
 * @class AppComponent
 * @typedef {AppComponent}
 */
@Component({
  selector: 'cn-root',
  imports: [RouterOutlet, FrameComponent],
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './app.component.scss',
})
export class AppComponent {
  private readonly viewport = inject(ViewportScroller);
  private readonly matIconRegistry = inject(MatIconRegistry);
  private readonly sanitizer = inject(DomSanitizer);

  /**
   * Header height in rem units.
   *
   * @private
   * @readonly
   * @type {5}
   */
  private readonly headerHeight = 5;

  /** Inserted by Angular inject() migration for backwards compatibility */
  constructor(...args: unknown[]);

  /**
   * @constructor
   * @public
   * @param {ViewportScroller} viewport
   * @param {MatIconRegistry} matIconRegistry
   * @param {DomSanitizer} sanitizer
   */
  public constructor() {
    this.viewport.setOffset(() => [0, this.headerHeight * parseFloat(getComputedStyle(document.documentElement).fontSize)]);
    this.registerSvgIcon('client');
    this.registerSvgIcon('server');
    this.registerSvgIcon('client-server');
    this.registerSvgIcon('fabric');
    this.registerSvgIcon('forge');
    this.registerSvgIcon('neoforge');
  }

  /**
   * Registers the specified SVG icon.
   *
   * @private
   * @param {string} icon
   */
  private registerSvgIcon(icon: string) {
    this.matIconRegistry.addSvgIcon(icon, this.sanitizer.bypassSecurityTrustResourceUrl(`assets/svg/${icon}.svg`));
  }
}
