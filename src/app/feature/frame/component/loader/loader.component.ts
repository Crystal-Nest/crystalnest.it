import { Component, ChangeDetectionStrategy, input } from '@angular/core';
import { MatProgressBarModule, ProgressBarMode } from '@angular/material/progress-bar';

/**
 * Loader component.
 *
 * @export
 * @class LoaderComponent
 * @typedef {LoaderComponent}
 */
@Component({
  selector: 'cn-loader',
  imports: [MatProgressBarModule],
  templateUrl: './loader.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './loader.component.scss',
})
export class LoaderComponent {
  public readonly loading = input.required<boolean | null>();
  public readonly progressMode = input<ProgressBarMode, ProgressBarMode | null>('indeterminate', {
    transform: (value) => value ?? 'indeterminate',
  });
  public readonly progress = input(-1, { transform: (value: number | null) => value ?? -1 });
}
