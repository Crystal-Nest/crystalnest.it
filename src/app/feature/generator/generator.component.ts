import { Component, ChangeDetectionStrategy, inject } from '@angular/core';

import { GeneratorFormComponent } from './component/generator-form/generator-form.component';
import { GeneratorStore } from './store/generator.store';

import { SectionComponent } from '~cn/shared/component/text/section/section.component';

/**
 * MultiLoader Skeleton Generator.
 *
 * @export
 * @class GeneratorComponent
 * @typedef {GeneratorComponent}
 */
@Component({
  selector: 'cn-generator',
  imports: [SectionComponent, GeneratorFormComponent],
  templateUrl: './generator.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './generator.component.scss',
})
export class GeneratorComponent {
  protected readonly store = inject(GeneratorStore);

  /**
   * @constructor
   * @public
   */
  public constructor() {
    this.store.loadVersions();
  }
}
