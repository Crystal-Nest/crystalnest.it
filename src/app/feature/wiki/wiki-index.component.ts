import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { projectWiki, wikiProjects } from './wiki-catalog';

@Component({
  selector: 'cn-wiki-index',
  imports: [RouterLink],
  template: `
    <section class="wiki">
      <h1 i18n="@@wiki">Mod wikis</h1>
      <p i18n="@@wikiIntro">Find setup guides, examples, and API references. Choose a project, then pick the version you use.</p>
      <ul class="wiki-grid">
        @for (project of projects; track project.id) {
          <li><a [routerLink]="projectWiki(project.id)">{{ project.title }} <span>{{ project.editions[0]?.title }}</span></a></li>
        }
      </ul>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WikiIndexComponent {
  protected readonly projects = wikiProjects;
  protected readonly projectWiki = projectWiki;
}
