import { ChangeDetectionStrategy, Component, ViewEncapsulation, input } from '@angular/core';

@Component({
  selector: 'cn-wiki-content',
  templateUrl: './wiki-content.component.html',
  styleUrl: './wiki-content.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // Markdown inserted as HTML does not receive Angular's style scope attributes.
  encapsulation: ViewEncapsulation.None,
})
export class WikiContentComponent {
  public readonly html = input.required<string>();
}
