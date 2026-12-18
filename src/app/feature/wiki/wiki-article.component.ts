import { Location } from '@angular/common';
import { ChangeDetectionStrategy, Component, LOCALE_ID, computed, inject, input } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

import { loadWikiPage, wikiPath } from './wiki-catalog';
import { WikiContentComponent } from './wiki-content.component';

import { CoreStore } from '~cn/core/store/core.store';
import { ErrorComponent } from '~cn/feature/error/error.component';
import { ButtonComponent } from '~cn/shared/component/button/button/button.component';

@Component({
  selector: 'cn-wiki-article',
  imports: [ButtonComponent, ErrorComponent, RouterLink, RouterLinkActive, WikiContentComponent],
  templateUrl: './wiki-article.component.html',
  styleUrl: './wiki-article.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WikiArticleComponent {
  private readonly core = inject(CoreStore);
  private readonly router = inject(Router);
  private readonly location = inject(Location);
  protected readonly showLanguageNote = inject(LOCALE_ID) === 'it';
  public readonly article = input.required<Awaited<ReturnType<typeof loadWikiPage>>>();
  protected readonly wikiPath = wikiPath;
  protected readonly route = computed(() => {
    const article = this.article();
    return article ? wikiPath(article.project.id, article.edition.id, article.page.id) : '';
  });
  protected readonly sections = computed(() => this.article()?.sections.map((section) => ({
    ...section,
    html: section.html.replace(/href="(\/wiki\/[^"]*|\/generator)"/g, (_, href: string) => `href="${this.location.prepareExternalUrl(href)}"`),
  })));

  protected changeEdition(event: Event): void {
    const article = this.article();
    if (article && event.target instanceof HTMLSelectElement) {
      const { project, page } = article;
      const selected = event.target.value;
      const edition = project.editions.find(({ id }) => id === selected);
      if (edition) {
        const target = edition.pages.some(({ id }) => id === page.id) ? page.id : 'home';
        this.router.navigateByUrl(wikiPath(project.id, edition.id, target));
      }
    }
  }

  protected reportArticle(): void {
    const article = this.article();
    if (article) {
      const { project, edition, page } = article;
      this.core.openIssue({
        title: `Documentation: ${project.title} ${edition.title} / ${page.title}`,
        behavior: 'There is a problem with this documentation page. Please describe what is incorrect or missing.',
        error: '',
      });
    }
  }
}
