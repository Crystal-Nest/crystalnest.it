import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterModule } from '@angular/router';

import { ButtonComponent } from '~cn/shared/component/button/button/button.component';
import { LinkButtonComponent } from '~cn/shared/component/button/link-button/link-button.component';

/**
 * Homepage.
 *
 * @export
 * @class HomeComponent
 * @typedef {HomeComponent}
 */
@Component({
  selector: 'cn-home',
  imports: [RouterModule, ButtonComponent, LinkButtonComponent],
  templateUrl: './home.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './home.component.scss',
})
export class HomeComponent {}
