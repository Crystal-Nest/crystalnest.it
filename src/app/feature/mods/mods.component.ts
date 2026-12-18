import {Component, ChangeDetectionStrategy, afterNextRender, inject} from '@angular/core';

import {CardComponent} from '~cn/ui/card';
import {ScrollToTopComponent} from '~cn/ui/scroll-to-top';

import {ModsFormComponent} from './component/mods-form/mods-form.component';
import {ModsStore} from './store/mods.store';

/**
 * Mods showcase.
 *
 * @export
 * @class ModsComponent
 * @typedef {ModsComponent}
 */
@Component({
  selector: 'cn-mods',
  imports: [ModsFormComponent, CardComponent, ScrollToTopComponent],
  templateUrl: './mods.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './mods.component.scss'
})
export class ModsComponent {
  protected readonly store = inject(ModsStore);

  /**
   * @constructor
   * @public
   */
  public constructor() {
    afterNextRender(() => this.store.load());
  }
}
