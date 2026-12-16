import { Component, ChangeDetectionStrategy } from '@angular/core';

import packageJson from '../../../../../../package.json';

import { LinkButtonComponent } from '~cn/shared/component/button/link-button/link-button.component';

/**
 * Footer component.
 *
 * @export
 * @class FooterComponent
 * @typedef {FooterComponent}
 */
@Component({
  selector: 'cn-footer',
  imports: [LinkButtonComponent],
  templateUrl: './footer.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  /**
   * Website version.
   *
   * @public
   * @readonly
   * @type {string}
   */
  public readonly version = packageJson.version;
}
