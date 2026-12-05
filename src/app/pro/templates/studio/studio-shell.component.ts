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
  imports: [RouterOutlet, RouterLink, RouterLinkActive, MotionOneDirective, MotionIfDirective, ProPageDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    /* Light theme: the Pro tokens, overridden. On the host so the curtain (outside .studio) gets them too. */
    :host { display: block; }
    :host, .studio {
      --pro-bg: #f3f1ec; --pro-surface: #e9e6df; --pro-surface-2: #dfdbd2; --pro-border: #d6d1c6; --pro-border-strong: #b9b3a6;
      --pro-fg: #141412; --pro-muted: #55524b; --pro-subtle: #8a867c; --pro-accent: #fff312; --pro-accent-fg: #141412;
    }
    .studio {
      height: 100vh; overflow-y: auto; overflow-x: hidden;
      font-feature-settings: 'ss01';
    }
    header { position: sticky; top: 0; z-index: 30; display: flex; align-items: center; gap: 24px; padding: 20px 32px;
      mix-blend-mode: difference; color: #f3f1ec; pointer-events: none; }
    header a, header button { pointer-events: auto; }
    .logo { font-weight: 700; font-size: 18px; letter-spacing: -0.03em; }
    nav { margin-left: auto; display: flex; gap: 28px; font-size: 15px; }
    nav a { position: relative; opacity: .7; transition: opacity .2s; }
    nav a:hover, nav a.on { opacity: 1; }
    nav a.on::before { content: ''; position: absolute; left: -12px; top: 50%; width: 5px; height: 5px; margin-top: -2px; border-radius: 50%; background: currentColor; }
    .menu-btn { display: none; margin-left: auto; background: none; border: 0; font-size: 15px; cursor: pointer; color: inherit; }
    .sheet { position: fixed; inset: 0; z-index: 25; background: var(--pro-fg); color: var(--pro-bg); padding: 96px 32px 32px; display: flex; flex-direction: column; gap: 8px; }
    .sheet a { font-size: 48px; font-weight: 600; letter-spacing: -0.04em; line-height: 1.1; }
    .curtain { transform: translateY(101%); position: fixed; inset: 0; z-index: 50; display: grid; place-items: center; background: var(--pro-fg); color: var(--pro-bg); pointer-events: none; }
    .curtain span { font-size: clamp(48px, 9vw, 128px); font-weight: 600; letter-spacing: -0.05em; }
    .back { position: fixed; left: 16px; bottom: 16px; z-index: 60; display: inline-flex; align-items: center; gap: 8px; height: 36px; padding: 0 14px 0 10px;
      border-radius: 999px; font-size: 13px; background: rgba(20, 20, 20, .85); border: 1px solid #262626; color: #d4d4d8 !important;
      backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); }
    .back b { font-weight: 600; color: #fff312; }
    .foot { margin-top: 48px; padding: 96px 32px 32px; background: var(--pro-fg); color: var(--pro-bg); }
    .talk { display: block; max-width: 1320px; margin: 0 auto; font-size: clamp(44px, 8vw, 128px); font-weight: 600; letter-spacing: -0.055em; line-height: 0.95; }
    .talk span { color: var(--pro-accent); }
    .talk i { font-style: normal; display: inline-block; transition: transform .5s cubic-bezier(.22, 1, .36, 1); }
    .talk:hover i, .talk:focus-visible i { transform: translateX(0.2em); }
    .row { max-width: 1320px; margin: 96px auto 0; display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap; font-size: 13px; opacity: .6; }
    @media (max-width: 720px) { .foot { padding: 72px 20px 80px; } }
    @media (max-width: 720px) { nav { display: none; } .menu-btn { display: block; } header { padding: 16px 20px; } }
  `],
  template: `
    <div class="studio" proPage #scroller>
      <header>
        <a class="logo" routerLink="/templates/studio">{{ name }}</a>
        <nav aria-label="Studio">
          @for (l of links; track l.path) {
            <a [routerLink]="l.path" routerLinkActive="on" [routerLinkActiveOptions]="{ exact: l.exact }">{{ l.label }}</a>
          }
        </nav>
        <button class="menu-btn" type="button" (click)="menu.set(!menu())" [attr.aria-expanded]="menu()" aria-controls="studio-sheet">
          {{ menu() ? 'Close' : 'Menu' }}
        </button>
      </header>

      <div *motionIf="menu()">
        <div class="sheet" id="studio-sheet" motionone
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

      <footer class="foot">
        <a class="talk" routerLink="/templates/studio/contact">Have a project?<br><span>Let's talk <i aria-hidden="true">→</i></span></a>
        <div class="row"><span>© 2026 {{ name }}. A fictional studio.</span><span>Wellington · Lisbon</span></div>
      </footer>
    </div>

    <div class="curtain" aria-hidden="true" motionone #curtain="motionone" [initial]="{ y: '101%' }">
      <span>{{ state.label() }}</span>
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
