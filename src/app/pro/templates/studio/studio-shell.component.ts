import {
  ChangeDetectionStrategy, Component, DestroyRef, ElementRef, PLATFORM_ID, ViewChild, inject, signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import {
  NavigationCancel, NavigationEnd, NavigationError, Router, RouterLink, RouterLinkActive, RouterOutlet,
} from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs';
import { MotionIfDirective, MotionOneDirective } from 'ngx-motion';
import { ProPageDirective } from '../../shared/pro-page';
import { ProArrowLinkComponent, ProThemeToggleComponent } from '../../ui';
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
  selector: 'pro-studio-shell',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, MotionOneDirective, MotionIfDirective, ProPageDirective, ProThemeToggleComponent, ProArrowLinkComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; }
    /* Fieldwork's warm palette, for both themes (overrides the neutral Pro tokens) */
    .studio[data-pro-theme='light'] {
      --pro-bg: #f3f1ec; --pro-surface: #e9e6df; --pro-surface-2: #dfdbd2; --pro-border: #d6d1c6; --pro-border-strong: #b9b3a6;
      --pro-fg: #141412; --pro-muted: #55524b; --pro-subtle: #8a867c; --pro-accent-fg: #141412;
      --studio-inverse-accent: #fff312;
    }
    .studio[data-pro-theme='dark'] {
      --pro-bg: #121210; --pro-surface: #1c1b18; --pro-surface-2: #252420; --pro-border: #2e2c27; --pro-border-strong: #45423b;
      --pro-fg: #f0ede6; --pro-muted: #aaa597; --pro-subtle: #7d796e; --pro-accent-fg: #141412;
      --studio-inverse-accent: #141412;
    }
    .studio { height: 100vh; overflow-y: auto; overflow-x: hidden; }
    /* Header inverts whatever is under it */
    header { position: sticky; top: 0; z-index: 30; display: flex; align-items: center; gap: 24px; padding: 20px 32px;
      mix-blend-mode: difference; color: #f3f1ec; pointer-events: none;
      --pro-fg: #f3f1ec; --pro-border: rgba(243, 241, 236, .35); --pro-border-strong: rgba(243, 241, 236, .6); }
    header a, header button, header pro-theme-toggle { pointer-events: auto; }
    .logo { font-weight: 700; font-size: 18px; letter-spacing: -0.03em; }
    nav { margin-left: auto; display: flex; gap: 28px; font-size: 15px; }
    nav a { position: relative; opacity: .7; transition: opacity .2s; }
    nav a:hover, nav a.on { opacity: 1; }
    nav a.on::before { content: ''; position: absolute; left: -12px; top: 50%; width: 5px; height: 5px; margin-top: -2px; border-radius: 50%; background: currentColor; }
    .menu-btn { display: none; background: none; border: 0; font-size: 15px; cursor: pointer; color: inherit; }
    /* Inverse surfaces: the menu sheet, the curtain and the footer */
    .inverse { background: var(--pro-fg); color: var(--pro-bg); }
    .sheet { position: fixed; inset: 0; z-index: 25; padding: 96px 32px 32px; display: flex; flex-direction: column; gap: 8px; }
    .sheet a { font-size: 48px; font-weight: 600; letter-spacing: -0.04em; line-height: 1.1; }
    .curtain { transform: translateY(101%); position: fixed; inset: 0; z-index: 50; display: grid; place-items: center; pointer-events: none; }
    .curtain span { font-size: clamp(48px, 9vw, 128px); font-weight: 600; letter-spacing: -0.05em; }
    .back { position: fixed; left: 16px; bottom: 16px; z-index: 60; display: inline-flex; align-items: center; gap: 8px; height: 36px; padding: 0 14px 0 10px;
      border-radius: 999px; font-size: 13px; background: rgba(20, 20, 20, .85); border: 1px solid #262626; color: #d4d4d8;
      backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); }
    .back b { font-weight: 600; color: #fff312; }
    .foot { margin-top: 48px; padding: 96px 32px 32px; }
    .foot a { max-width: 1320px; margin: 0 auto; }
    .foot em { font-style: normal; color: var(--studio-inverse-accent); }
    .row { max-width: 1320px; margin: 96px auto 0; display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap; font-size: 13px; opacity: .6; }
    @media (max-width: 720px) {
      .foot { padding: 72px 20px 80px; }
      nav { display: none; } .menu-btn { display: block; } header { padding: 16px 20px; } header pro-theme-toggle { margin-left: auto; }
    }
  `],
  template: `
    <div class="studio" proPage="light" #scroller>
      <header>
        <a class="logo" routerLink="/templates/studio">{{ name }}</a>
        <nav aria-label="Studio">
          @for (l of links; track l.path) {
            <a [routerLink]="l.path" routerLinkActive="on" [routerLinkActiveOptions]="{ exact: l.exact }">{{ l.label }}</a>
          }
        </nav>
        <pro-theme-toggle />
        <button class="menu-btn" type="button" (click)="menu.set(!menu())" [attr.aria-expanded]="menu()" aria-controls="studio-sheet">
          {{ menu() ? 'Close' : 'Menu' }}
        </button>
      </header>

      <div *motionIf="menu()">
        <div class="sheet inverse" id="studio-sheet" motionone
          [initial]="{ clipPath: 'inset(0 0 100% 0)' }" [animate]="{ clipPath: 'inset(0 0 0% 0)' }"
          [exit]="{ clipPath: 'inset(0 0 100% 0)', transition: { duration: 0.4, ease: ease } }"
          [transition]="{ duration: 0.5, ease: ease, staggerChildren: 0.05, delayChildren: 0.15 }">
          @for (l of links; track l.path) {
            <a [routerLink]="l.path" (click)="menu.set(false)" motionone [initial]="{ opacity: 0, y: 24 }" [animate]="{ opacity: 1, y: 0 }"
              [transition]="{ duration: 0.5, ease: ease }">{{ l.label }}</a>
          }
        </div>
      </div>

      <router-outlet />

      <footer class="foot inverse">
        <a proArrowLink routerLink="/templates/studio/contact">Have a project?<br><em>Let's talk</em></a>
        <div class="row"><span>© 2026 {{ name }}. A fictional studio.</span><span>Wellington · Lisbon</span></div>
      </footer>

      <div class="curtain inverse" aria-hidden="true" motionone #curtain="motionone" [initial]="{ y: '101%' }">
        <span>{{ state.label() }}</span>
      </div>
    </div>

    @if (!inFrame) {
      <a class="back" routerLink="/templates">
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M10 3L5 8l5 5" /></svg>
        <span><b>Pro</b> · Studio template</span>
      </a>
    }
  `,
})
export class StudioShellComponent {
  readonly state = inject(StudioTransition);
  private readonly router = inject(Router);
  readonly inFrame = isPlatformBrowser(inject(PLATFORM_ID)) && window.self !== window.top;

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
