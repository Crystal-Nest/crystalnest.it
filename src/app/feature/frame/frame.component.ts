import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Title } from '@angular/platform-browser';
import { NavigationEnd, Router } from '@angular/router';
import { Events } from '@ngrx/signals/events';
import { filter, switchMap, tap } from 'rxjs';

import { FooterComponent } from './component/footer/footer.component';
import { HeaderComponent } from './component/header/header.component';
import { LoaderComponent } from './component/loader/loader.component';

import { SubscriberComponent } from '~cn/core/abstract/subscriber.component';
import { ROUTE, isValidRoute } from '~cn/core/model/route.enum';
import { CoreStore, coreEvents } from '~cn/core/store/core.store';
import { SnackBarComponent } from '~cn/shared/component/snack-bar/snack-bar.component';

/**
 * Frame component.
 *
 * @export
 * @class FrameComponent
 * @typedef {FrameComponent}
 */
@Component({
  selector: 'cn-frame',
  imports: [LoaderComponent, HeaderComponent, FooterComponent],
  templateUrl: './frame.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './frame.component.scss',
})
export class FrameComponent extends SubscriberComponent {
  protected readonly store = inject(CoreStore);
  private readonly router = inject(Router);
  private readonly title = inject(Title);
  private readonly snackBar = inject(MatSnackBar);

  /**
   * Active route.
   *
   * @public
   * @type {ROUTE}
   */
  public activeRoute: ROUTE = ROUTE.HOME;

  /**
   * @constructor
   * @public
   */
  public constructor() {
    super();
    this.router.events.pipe(filter((event) => event instanceof NavigationEnd), this.takeUntil()).subscribe((event) => this.setTitle(event.urlAfterRedirects.slice(1).split('#')[0]!));
    inject(Events)
      .on(coreEvents.errorReported)
      .pipe(
        switchMap(({ payload }) =>
          this.snackBar.openFromComponent(SnackBarComponent, { data: payload }).onAction().pipe(
            tap(() => this.store.openIssue({
              title: payload.issueTitle,
              body: `\`\`\`json\n${JSON.stringify(payload.details, null, 2)}\n\`\`\``,
            })),
          ),
        ),
        this.takeUntil(),
      )
      .subscribe();
  }

  /**
   * Sets the tab title based on the current route.
   *
   * @private
   * @param {string} route
   */
  private setTitle(route: string) {
    switch (route) {
      case ROUTE.HOME:
        this.title.setTitle('Crystal Nest');
        break;
      case ROUTE.GENERATOR:
        this.title.setTitle('Mod generator - Crystal Nest');
        break;
      case ROUTE.VERSIONING:
        this.title.setTitle('Mod versioning - Crystal Nest');
        break;
      case ROUTE.MODS:
        this.title.setTitle('Browse mods - Crystal Nest');
        break;
      default:
        this.title.setTitle('Not found - Crystal Nest');
        break;
    }
    this.activeRoute = isValidRoute(route) ? (route as ROUTE) : ROUTE.HOME;
  }
}
