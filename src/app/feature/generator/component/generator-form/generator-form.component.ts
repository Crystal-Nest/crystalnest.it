import { BreakpointObserver } from '@angular/cdk/layout';
import { StepperOrientation } from '@angular/cdk/stepper';
import { CommonModule } from '@angular/common';
import { Component, OnChanges, OnInit, ChangeDetectionStrategy, input, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { Observable, map } from 'rxjs';

import { MinecraftVersion } from '~cn/core/model/minecraft-version.type';
import { MOD_LOADERS, ModLoader } from '~cn/core/model/mod-loader.type';
import { GeneratorValidators } from '../../class/generator-validators.class';
import { uses26Template } from '../../function/template-version.function';
import { License } from '../../model/license.type';
import { ModIdSpecialChar } from '../../model/mod-id-special-char.type';
import { Platform } from '../../model/platform.type';
import { SkeletonForm } from '../../model/skeleton-form.interface';
import { LICENSES, NEOFORGE_TEMPLATE_MINOR, TEMPLATE_AUTHORS, TEMPLATE_GITHUB_USER, TEMPLATE_GROUP } from '../../model/template.const';

import { FormComponent } from '~cn/core/abstract/form-component';
import { FormType } from '~cn/core/model/form-type.type';
import { TypedChanges } from '~cn/core/model/typed-changes.type';
import { ButtonComponent } from '~cn/shared/component/button/button/button.component';
import { CheckboxComponent } from '~cn/shared/component/form/checkbox/checkbox.component';
import { InputComponent } from '~cn/shared/component/form/input/input.component';
import { SelectComponent } from '~cn/shared/component/form/select/select.component';
import { StepDirective } from '~cn/shared/component/form/stepper/directive/step.directive';
import { Step } from '~cn/shared/component/form/stepper/model/step.interface';
import { StepperComponent } from '~cn/shared/component/form/stepper/stepper.component';
import { TextareaComponent } from '~cn/shared/component/form/textarea/textarea.component';
import { ToggleComponent } from '~cn/shared/component/form/toggle/toggle.component';

/**
 * Generator form.
 *
 * @export
 * @class GeneratorFormComponent
 * @typedef {GeneratorFormComponent}
 * @extends {FormComponent<SkeletonForm>}
 * @implements {OnInit}
 */
@Component({
  selector: 'cn-generator-form',
  imports: [CommonModule, StepDirective, MatIconModule, ReactiveFormsModule, InputComponent, CheckboxComponent, StepperComponent, ToggleComponent, SelectComponent, ButtonComponent, TextareaComponent],
  templateUrl: './generator-form.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './generator-form.component.scss',
})
export class GeneratorFormComponent extends FormComponent<SkeletonForm> implements OnInit, OnChanges {
  private readonly breakpointObserver = inject(BreakpointObserver);

  /**
   * Available Minecraft versions.
   *
   * @public
   * @type {!(Record<MinecraftVersion, MinecraftVersion> | null)}
   */
  public readonly versions = input.required<Record<MinecraftVersion, MinecraftVersion>, Record<MinecraftVersion, MinecraftVersion> | null>({ transform: (value: Record<MinecraftVersion, MinecraftVersion> | null) => value || {} });

  /**
   * Stepper orientation.
   *
   * @public
   * @type {Observable<StepperOrientation>}
   */
  public stepperOrientation$: Observable<StepperOrientation> = this.breakpointObserver.observe('(min-width: 46.25rem)').pipe(
    map(({ matches }) => (matches ? 'horizontal' : 'vertical')),
    this.takeUntil(),
  );

  /**
   * List of form steps.
   *
   * @public
   * @readonly
   * @type {Step[]}
   */
  public readonly steps: Step[] = [
    {
      label: 'Minecraft and loaders',
      hasErrors: () => this.form.controls.minecraftVersion.invalid || this.form.controls.loaders.invalid || this.form.controls.platforms.invalid,
    },
    {
      label: 'Project details',
      hasErrors: () => this.form.controls.modTitle.invalid || this.form.controls.modId.invalid || this.form.controls.modIdKebab.invalid,
    },
    {
      label: 'Project description',
      hasErrors: () => this.form.controls.description.invalid,
      hasNext: () => !this.form.controls.crystalNestMod.value,
    },
    {
      label: 'Ownership',
      hasErrors: () => this.form.controls.group.invalid || this.form.controls.authors.invalid || this.form.controls.githubUser.invalid || this.form.controls.license.invalid,
      isVisible: () => !this.form.controls.crystalNestMod.value,
    },
  ];

  /**
   * Available licenses.
   *
   * @public
   * @type {Record<License, string>}
   */
  public readonly licenses: Record<License, string> = LICENSES;

  /**
   * Available publishing platforms.
   *
   * @public
   * @readonly
   * @type {Record<Lowercase<Platform>, Platform>}
   */
  public readonly platforms: Record<Lowercase<Platform>, Platform> = {
    maven: 'Maven',
    github: 'GitHub',
    modrinth: 'Modrinth',
    curseforge: 'CurseForge',
  };

  /**
   * Available mod loaders.
   *
   * @public
   * @type {Partial<Record<Lowercase<ModLoader>, ModLoader>>}
   */
  public loaders: Partial<Record<Lowercase<ModLoader>, ModLoader>> = { ...MOD_LOADERS };

  /**
   * Reports whether the selected template includes a configuration example.
   *
   * @returns {boolean} whether to show the legacy configuration choice.
   */
  public get supportsConfiguration(): boolean {
    return !uses26Template(this.form.controls.minecraftVersion.value);
  }

  /** Inserted by Angular inject() migration for backwards compatibility */
  constructor(...args: unknown[]);

  /**
   * @constructor
   * @public
   * @param {BreakpointObserver} breakpointObserver
   */
  public constructor() {
    super();
  }

  /**
   * @inheritdoc
   *
   * @public
   * @param {TypedChanges<GeneratorFormComponent>} changes
   */
  public override ngOnChanges(changes: TypedChanges<GeneratorFormComponent>): void {
    super.ngOnChanges(changes);
    const versions = Object.keys(this.versions());
    if (changes.versions && versions.length) {
      this.form.controls.minecraftVersion.setValue(versions[0] as MinecraftVersion);
    }
  }

  /**
   * @inheritdoc
   *
   * @public
   */
  public ngOnInit(): void {
    this.valueChanges(
      'minecraftVersion',
      (value) => {
        const [major = 1, minor = 0, patch = 0] = value.split('.').map((version) => +version);
        if (major > 1 || minor > NEOFORGE_TEMPLATE_MINOR) {
          this.loaders = { ...MOD_LOADERS };
          this.form.controls.loaders.setValidators([Validators.required, GeneratorValidators.notInclude('forge')]);
          delete this.loaders.forge;
        } else if (minor < NEOFORGE_TEMPLATE_MINOR || (minor === NEOFORGE_TEMPLATE_MINOR && patch === 1)) {
          this.loaders = { ...MOD_LOADERS };
          this.form.controls.loaders.setValidators([Validators.required, GeneratorValidators.notInclude('neoforge')]);
          delete this.loaders.neoforge;
        } else {
          this.loaders = { ...MOD_LOADERS };
          this.form.controls.loaders.setValidators(Validators.required);
        }
        const available = Object.keys(this.loaders) as Lowercase<ModLoader>[];
        const selected = this.form.controls.loaders.value.filter((loader) => available.includes(loader));
        this.form.controls.loaders.setValue(selected.length ? selected : available);
        this.form.controls.loaders.updateValueAndValidity();
      },
      (value) => !!value,
    );
    this.valueChanges('autogenModId', (value) => {
      if (value) {
        this.form.controls.modId.disable();
        this.form.controls.modIdKebab.disable();
        this.updateModId(this.form.controls.modTitle.value);
      } else {
        this.form.controls.modId.enable();
        this.form.controls.modIdKebab.enable();
      }
    });
    this.valueChanges(
      'modTitle',
      (value) => this.updateModId(value),
      (value) => (value ?? 0) === value && this.form.controls.autogenModId.value,
    );
    this.valueChanges('crystalNestMod', (value) => {
      if (value) {
        this.form.controls.group.disable();
        this.form.controls.authors.disable();
        this.form.controls.githubUser.disable();
        this.form.controls.license.disable();
        this.form.controls.group.setValue(TEMPLATE_GROUP);
        this.form.controls.authors.setValue(TEMPLATE_AUTHORS.join(', '));
        this.form.controls.githubUser.setValue(TEMPLATE_GITHUB_USER);
        this.form.controls.group.setValidators(Validators.required);
        this.form.controls.authors.setValidators(Validators.required);
        this.form.controls.githubUser.setValidators(Validators.required);
      } else {
        this.form.controls.group.enable();
        this.form.controls.authors.enable();
        this.form.controls.githubUser.enable();
        this.form.controls.license.enable();
        this.form.controls.group.setValue('');
        this.form.controls.authors.setValue('');
        this.form.controls.githubUser.setValue('');
        this.form.controls.license.setValue('CNCLv1');
        this.form.controls.group.setValidators([Validators.required, GeneratorValidators.notInclude(TEMPLATE_GROUP, '.idea', 'common', 'fabric', 'forge', 'neoforge', 'gradle', 'wrapper', 'src', 'main', 'java', 'resources', 'mixin', 'platform', 'model', 'services', 'META-INF'), Validators.pattern('^([a-z]+(.|_))*[a-z]+$')]);
        this.form.controls.authors.setValidators([Validators.required, GeneratorValidators.notInclude(...TEMPLATE_AUTHORS)]);
        this.form.controls.githubUser.setValidators([Validators.required, GeneratorValidators.notMatch(TEMPLATE_GITHUB_USER)]);
      }
      this.form.controls.group.markAsPristine();
      this.form.controls.group.markAsUntouched();
      this.form.controls.authors.markAsPristine();
      this.form.controls.authors.markAsUntouched();
      this.form.controls.githubUser.markAsPristine();
      this.form.controls.githubUser.markAsUntouched();
      this.form.controls.license.markAsPristine();
      this.form.controls.license.markAsUntouched();
    });
  }

  /**
   * Returns the most appropriate cell span class depending on the orientation and the base value.
   *
   * @public
   * @param {StepperOrientation} orientation stepper orientation.
   * @param {number} base value to use when the orientation allows to put multiple elements in a single row.
   * @returns {string} cell span class.
   */
  public getCellSpan(orientation: StepperOrientation, base: number) {
    switch (orientation) {
      case 'vertical':
        return 'cn-cell-12';
      case 'horizontal':
      default:
        return `cn-cell-${base}`;
    }
  }

  /**
   * @inheritdoc
   *
   * @protected
   * @returns {FormType<SkeletonForm>}
   */
  protected override initForm(): FormType<SkeletonForm> {
    return {
      minecraftVersion: new FormControl('' as MinecraftVersion, {
        nonNullable: true,
        validators: Validators.required,
      }),
      group: new FormControl(TEMPLATE_GROUP, {
        nonNullable: true,
        validators: Validators.required,
      }),
      authors: new FormControl(TEMPLATE_AUTHORS.join(', '), {
        nonNullable: true,
        validators: Validators.required,
      }),
      modTitle: new FormControl('Cobweb Mod Skeleton', {
        nonNullable: true,
        validators: GeneratorValidators.modTitle,
      }),
      modId: new FormControl('cobweb_mod_skeleton', {
        nonNullable: true,
        validators: GeneratorValidators.modId('_'),
      }),
      modIdKebab: new FormControl('cobweb-mod-template', {
        nonNullable: true,
        validators: GeneratorValidators.modId('-'),
      }),
      loaders: new FormControl(['fabric', 'forge', 'neoforge'], {
        nonNullable: true,
        validators: Validators.required,
      }),
      platforms: new FormControl(['maven', 'github', 'modrinth', 'curseforge'], {
        nonNullable: true,
        validators: Validators.required,
      }),
      githubUser: new FormControl(TEMPLATE_GITHUB_USER, {
        nonNullable: true,
        validators: Validators.required,
      }),
      description: new FormControl('MultiLoader Mod Skeleton!', {
        nonNullable: true,
        validators: Validators.required,
      }),
      crystalNestMod: new FormControl(false, {
        nonNullable: true,
        validators: Validators.required,
      }),
      autogenModId: new FormControl(true, {
        nonNullable: true,
        validators: Validators.required,
      }),
      includeConfig: new FormControl(true, {
        nonNullable: true,
        validators: Validators.required,
      }),
      license: new FormControl('CNCLv1', {
        nonNullable: true,
        validators: Validators.required,
      }),
    };
  }

  /**
   * Updates `modId` and `modIdKebak` fields in accordance with `modTitle`.
   *
   * @private
   * @param {string} value
   */
  private updateModId(value: string) {
    this.form.controls.modId.setValue(this.parseModTitle(value, '_'));
    this.form.controls.modIdKebab.setValue(this.parseModTitle(value, '-'));
  }

  /**
   * Parses the mod title in a `modId`/`modIdKebab` friendly way.
   *
   * @private
   * @param {string} value
   * @param {ModIdSpecialChar} char
   * @returns {string}
   */
  private parseModTitle(value: string, char: ModIdSpecialChar) {
    return value
      .toLowerCase()
      .replaceAll(/[^0-9a-z]/g, ' ')
      .trim()
      .replaceAll(' ', char);
  }
}
