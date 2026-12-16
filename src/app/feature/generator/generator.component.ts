import { AsyncPipe } from '@angular/common';
import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { Store } from '@ngrx/store';

import { GeneratorFormComponent } from './component/generator-form/generator-form.component';
import { SkeletonForm } from './model/skeleton-form.interface';
import { generateMod, retrieveTemplateMinecraftVersions } from './redux/actions';
import { State, generatorFeature } from './redux/feature';
import { TemplateService } from './service/template.service';

import { SubscriberComponent } from '~cn/core/abstract/subscriber.component';
import { SectionComponent } from '~cn/shared/component/text/section/section.component';

/**
 * MultiLoader Skeleton Generator.
 *
 * @export
 * @class GeneratorComponent
 * @typedef {GeneratorComponent}
 * @extends {SubscriberComponent}
 */
@Component({
  selector: 'cn-generator',
  imports: [AsyncPipe, SectionComponent, GeneratorFormComponent],
  providers: [TemplateService],
  templateUrl: './generator.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './generator.component.scss',
})
export class GeneratorComponent extends SubscriberComponent {
  private readonly store$ = inject<Store<State>>(Store);

  /**
   * Available Minecraft versions.
   *
   * @public
   * @readonly
   * @type {Record<MinecraftVersion, MinecraftVersion>}
   */
  public readonly versions$ = this.store$.select(generatorFeature.selectMinecraftVersions);

  /**
   * Form persistance data.
   *
   * @public
   * @readonly
   * @type {Observable<SkeletonForm | null>}
   */
  public readonly form$ = this.store$.select(generatorFeature.selectForm);

  /** Inserted by Angular inject() migration for backwards compatibility */
  constructor(...args: unknown[]);

  /**
   * @constructor
   * @public
   * @param {Store<State>} store$
   */
  public constructor() {
    super();
    this.store$.dispatch(retrieveTemplateMinecraftVersions());
  }

  /**
   * Builds the mod skeleton with the specified properties.
   *
   * @public
   * @param {SkeletonForm} form
   */
  public buildSkeleton(form: SkeletonForm) {
    this.store$.dispatch(generateMod(form));
  }
}
