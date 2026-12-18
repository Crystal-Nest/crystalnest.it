import {Component, ChangeDetectionStrategy, afterNextRender, inject} from '@angular/core';
import {RouterLink} from '@angular/router';

import {SectionComponent} from '~cn/ui/section';
import {projectWiki} from '~cn/wiki/catalog';

import {GeneratorFormComponent} from './component/generator-form/generator-form.component';
import {GeneratorStore} from './store/generator.store';

/**
 * MultiLoader Skeleton Generator.
 *
 * @export
 * @class GeneratorComponent
 * @typedef {GeneratorComponent}
 */
@Component({
  selector: 'cn-generator',
  imports: [SectionComponent, GeneratorFormComponent, RouterLink],
  templateUrl: './generator.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './generator.component.scss'
})
export class GeneratorComponent {
  protected readonly store = inject(GeneratorStore);

  protected readonly cobwebWiki = projectWiki('cobweb');

  /**
   * @constructor
   * @public
   */
  public constructor() {
    afterNextRender(() => this.store.loadVersions());
  }
}
