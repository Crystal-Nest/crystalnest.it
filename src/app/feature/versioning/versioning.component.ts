import { Component, ChangeDetectionStrategy } from '@angular/core';
import { MarkdownComponent } from 'ngx-markdown';

import { SectionComponent } from '~cn/shared/component/text/section/section.component';

/**
 * Versioning page.
 *
 * @export
 * @class VersioningComponent
 * @typedef {VersioningComponent}
 */
@Component({
  selector: 'cn-versioning',
  imports: [MarkdownComponent, SectionComponent],
  templateUrl: './versioning.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './versioning.component.scss',
})
export class VersioningComponent {
  public readonly xmlMavenPackageSnippet = '```xml\n<dependency>\n  <groupId>it.crystalnest</groupId>\n  <artifactId>cobweb-fabric</artifactId>\n  <version>1.20.4-1.0.0</version>\n</dependency>\n```';
}
