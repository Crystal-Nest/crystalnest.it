import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { projectWiki, wikiProjects } from './wiki-catalog';

@Component({
  selector: 'cn-wiki-index',
  imports: [RouterLink],
  templateUrl: './wiki-index.component.html',
  styleUrl: './wiki-index.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WikiIndexComponent {
  protected readonly projects = wikiProjects;
  protected readonly projectWiki = projectWiki;
}
