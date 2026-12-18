import {
  ChangeDetectionStrategy, Component, DestroyRef, ElementRef, ViewChild, inject, signal,
} from '@angular/core';
import {
  NavigationCancel, NavigationEnd, NavigationError, Router, RouterLink, RouterLinkActive, RouterOutlet,
} from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs';
import { MotionIfDirective, MotionMagneticDirective, MotionOneDirective } from '@hilux/ngx-motion';
import { KitPageDirective } from '../../shared/kit-page';
import { KitArrowLinkComponent, KitThemeToggleComponent } from '../../ui';
import { STUDIO_NAME } from './studio-data';
import { StudioTransition } from './studio-transition';

const CURTAIN_EASE = [0.76, 0, 0.24, 1];

/**
 * "Studio" template shell: light theme, header, and the curtain transition.
 *
 * Navigating between pages: a canDeactivate guard (studioCurtain) raises the
 * curtain, showing the destination's name, while the old page is still there.
 * The router swaps the page under it; on NavigationEnd the shell scrolls to the
 * top and lifts the curtain off the top edge, and the new page's elements
 * stagger in behind it.
 */
@Component({
  selector: 'kit-studio-shell',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, MotionOneDirective, MotionMagneticDirective, MotionIfDirective, KitPageDirective, KitThemeToggleComponent, KitArrowLinkComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './studio-shell.component.scss',
  templateUrl: './studio-shell.component.html',
})
export class StudioShellComponent {
  readonly state = inject(StudioTransition);
  private readonly router = inject(Router);

  @ViewChild('curtain') private curtain?: MotionOneDirective;
  @ViewChild('scroller') private scroller?: ElementRef<HTMLElement>;

  readonly name = STUDIO_NAME;
  readonly ease = CURTAIN_EASE;
  readonly menu = signal(false);
  readonly links = [
    { path: '/templates/studio', label: 'Work', exact: true },
    { path: '/templates/studio/about', label: 'Studio', exact: false },
    { path: '/templates/studio/contact', label: 'Contact', exact: false },
  ];
  private covered = false;

  constructor() {
    this.state.curtain = { cover: () => this.cover(), reveal: () => this.reveal() };
    inject(DestroyRef).onDestroy(() => (this.state.curtain = null));

    this.router.events.pipe(
      filter(e => e instanceof NavigationEnd || e instanceof NavigationCancel || e instanceof NavigationError),
      takeUntilDestroyed(),
    ).subscribe(() => {
      this.menu.set(false);
      if (!this.covered) return;
      this.scroller?.nativeElement.scrollTo(0, 0);
      this.reveal();
    });
  }

  private async cover() {
    if (!this.curtain) return;
    this.covered = true;
    this.curtain.exit = { y: '0%', transition: { duration: 0.6, ease: CURTAIN_EASE } };
    await this.curtain.runExitAnimation();
  }

  private async reveal() {
    if (!this.curtain) return;
    this.covered = false;
    this.curtain.exit = { y: '-101%', transition: { duration: 0.7, ease: CURTAIN_EASE, delay: 0.1 } };
    await this.curtain.runExitAnimation();
    if (!this.covered) this.curtain.forceResetToInitial();
  }
}
