import { Component, ChangeDetectionStrategy, DestroyRef, afterNextRender, computed, inject, input, signal, viewChild } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MarkdownComponent, MarkdownModule } from 'ngx-markdown';

import { LinkButtonComponent } from '../button/link-button/link-button.component';
import { LabelComponent } from '../text/label/label.component';

import { formatLoader } from '~cn/core/model/mod-loader.type';
import { Mod } from '~cn/feature/mods/model/mod.interface';
import { projectWiki } from '~cn/feature/wiki/wiki-catalog';

/**
 * Card component.
 *
 * @export
 * @class CardComponent
 * @typedef {CardComponent}
 */
@Component({
  selector: 'cn-card',
  imports: [MatCardModule, MarkdownModule, LabelComponent, LinkButtonComponent],
  templateUrl: './card.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './card.component.scss',
})
export class CardComponent {
  public readonly mod = input.required<Mod>();
  protected readonly description = viewChild.required(MarkdownComponent);

  protected readonly details = computed(() => {
    const { name, client, server, modrinthId, loaders } = this.mod();
    const sideIcon = [client && 'client', server && 'server'].filter(Boolean).join('-');
    const side = [client && $localize`:@@client:Client`, server && $localize`:@@server:Server`].filter(Boolean).join(' & ');
    const assets = `https://raw.githubusercontent.com/crystal-nest/mod-fancy-assets/main/${name}`;
    const github = `https://github.com/crystal-nest/${name}`;
    return {
      side,
      sideIcon,
      loaders: loaders.map(formatLoader),
      picture: `${assets}/${name}.png`,
      preview: `${assets}/social-preview.png`,
      github,
      modrinth: `https://modrinth.com/mod/${modrinthId}`,
      curseforge: `https://www.curseforge.com/minecraft/mc-mods/${name}`,
      wiki: projectWiki(name) ?? `${github}/wiki`,
      api: projectWiki(name, 'getting-started') ?? `${github}/wiki/Getting-started`,
      template: `https://github.com/new?template_name=${name}&template_owner=Crystal-Nest`,
    };
  });

  protected readonly scrollableTop = signal(false);
  protected readonly scrollableBottom = signal(false);

  public constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender({
      read: () => {
        const observer = new ResizeObserver(() => this.updateScrollState());
        observer.observe(this.description().element.nativeElement);
        destroyRef.onDestroy(() => observer.disconnect());
      },
    });
  }

  protected updateScrollState(): void {
    const { clientHeight, scrollHeight, scrollTop } = this.description().element.nativeElement;
    this.scrollableTop.set(scrollTop > 0);
    this.scrollableBottom.set(Math.ceil(scrollTop) < scrollHeight - clientHeight);
  }
}
