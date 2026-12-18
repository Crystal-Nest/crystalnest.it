import {Component, ChangeDetectionStrategy} from '@angular/core';

import {ButtonComponent} from '~cn/ui/button';
import {LinkButtonComponent} from '~cn/ui/link';

/**
 * Homepage.
 *
 * @export
 * @class HomeComponent
 * @typedef {HomeComponent}
 */
@Component({
  selector: 'cn-home',
  imports: [ButtonComponent, LinkButtonComponent],
  templateUrl: './home.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './home.component.scss'
})
export class HomeComponent {}
