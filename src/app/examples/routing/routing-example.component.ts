import { Component, ChangeDetectionStrategy, DestroyRef, ViewChild, inject, signal } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs';

import { BlockExampleComponent } from '../../components/blocks/block-example/block-example.component';
import { MotionOneDirective } from 'ngx-motion';
import { ROUTING_TABS, RouteTransitionMode, RouteTransitionState } from './route-guard';

const EASE_IN_OUT = [0.65, 0, 0.35, 1];

/**
 * Shell for both route-transition examples. Route data picks the mode:
 *  - 'elements': page elements stagger out and in.
 *  - 'page': the page container tilts back under a wipe panel, which then reveals the next page.
 */
@Component({
  selector: 'app-routing-example',
  imports: [BlockExampleComponent, MotionOneDirective, RouterOutlet, RouterLink],
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './routing-example.component.html'
})
export class RoutingExampleComponent {
  private readonly router = inject(Router);
  private readonly state = inject(RouteTransitionState);
  readonly mode: RouteTransitionMode = inject(ActivatedRoute).snapshot.data['mode'] ?? 'elements';

  readonly title = this.mode === 'page' ? 'Route Transitions: Page' : 'Route Transitions: Elements';
  readonly description = this.mode === 'page'
    ? 'The page container tilts back and softens while a panel wipes over it; the panel then reveals the next page, whose elements stagger in.'
    : 'The page stays put while its elements animate. A canDeactivate guard staggers the current page\'s elements out before the router swaps it; the next page\'s elements stagger in.';
  readonly prevExample = this.mode === 'page'
    ? { path: '/examples/routing', title: 'Route Transitions: Elements' }
    : { path: '/examples/in-view', title: 'Run In View' };
  readonly nextExample = this.mode === 'page'
    ? { path: '/examples/showcase', title: 'Showcase' }
    : { path: '/examples/routing-page', title: 'Route Transitions: Page' };

  readonly tabs = ROUTING_TABS.map(path => ({ path, label: path[0].toUpperCase() + path.slice(1) }));
  /** Index of the active tab: moves on click so the indicator leads the page change. */
  readonly active = signal(this.indexOf(this.router.url));

  @ViewChild('wipe') private wipe?: MotionOneDirective;
  private covered = false;

  constructor() {
    this.state.mode.set(this.mode);
    if (this.mode === 'page') {
      this.state.wipe = {
        cover: () => this.cover(),
        reveal: () => this.reveal(),
      };
      inject(DestroyRef).onDestroy(() => (this.state.wipe = null));
    }

    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd), takeUntilDestroyed())
      .subscribe(e => {
        this.active.set(this.indexOf(e.urlAfterRedirects));
        if (this.covered) this.reveal();
      });
  }

  /** Slide the panel up over the page. */
  private async cover() {
    if (!this.wipe) return;
    this.covered = true;
    this.wipe.exit = { y: '0%', transition: { duration: 0.55, ease: EASE_IN_OUT } };
    await this.wipe.runExitAnimation();
  }

  /** Carry on upwards to reveal the new page, then park the panel below again. */
  private async reveal() {
    if (!this.wipe) return;
    this.covered = false;
    this.wipe.exit = { y: '-101%', transition: { duration: 0.55, ease: EASE_IN_OUT } };
    await this.wipe.runExitAnimation();
    if (!this.covered) this.wipe.forceResetToInitial();
  }

  private indexOf(url: string): number {
    return Math.max(0, ROUTING_TABS.findIndex(t => url.split(/[?#]/)[0].endsWith('/' + t)));
  }

  get codeExample() {
    return this.mode === 'page' ? PAGE_CODE : ELEMENTS_CODE;
  }
}

const SHARED_CODE = `// routes: the guard runs the page's exit before the router swaps it
{
  path: 'examples/routing',
  component: RoutingExampleComponent,
  children: [
    { path: 'overview', component: OverviewPage, canDeactivate: [animateLeave] },
    { path: 'activity', component: ActivityPage, canDeactivate: [animateLeave] },
    { path: 'settings', component: SettingsPage, canDeactivate: [animateLeave] },
  ]
}

export const animateLeave: CanDeactivateFn<AnimatedPage> =
  (page, _route, current, next) => page.leave(direction(current.url, next.url));
`;

const ELEMENTS_CODE = SHARED_CODE + `
// Elements: every leaf element fades up and out, staggered; the page stays put
async leave() {
  await Promise.all(this.leaves.map((el, i) => {
    el.exit = { opacity: 0, y: -10, transition: { duration: 0.22, delay: i * 0.018 } };
    return el.runExitAnimation();
  }));
  return true;
}

<!-- The next page's elements stagger in -->
<section motionone [transition]="{ staggerChildren: 0.06 }">
  @for (card of cards; track card.id) {
    <div motionone
      [initial]="{ opacity: 0, y: 24 }"
      [animate]="{ opacity: 1, y: 0 }"
      [transition]="{ type: 'spring', stiffness: 380, damping: 30 }">...</div>
  }
</section>`;

const PAGE_CODE = SHARED_CODE + `
// Page: the container tilts back while a panel wipes over it
async leave() {
  this.page.exit = {
    opacity: 0.6, scale: 0.92, y: -24, rotateX: 6, filter: 'blur(4px)',
    transition: { duration: 0.5, ease: [0.33, 1, 0.68, 1] },
  };
  await Promise.all([this.page.runExitAnimation(), wipe.cover()]);
  return true;
}

// The wipe panel: cover = slide up over the page, reveal = keep going
cover()  { wipe.exit = { y: '0%' };    return wipe.runExitAnimation(); }
reveal() { wipe.exit = { y: '-101%' }; wipe.runExitAnimation().then(() => wipe.forceResetToInitial()); }

<div class="outlet" style="perspective: 1000px">
  <router-outlet />
  <div motionone #wipe="motionone" [initial]="{ y: '101%' }"></div>
</div>

<!-- After the reveal, the new page's elements stagger in -->
<section motionone [delayChildren]="0.25" [transition]="{ staggerChildren: 0.06 }">...</section>`;
