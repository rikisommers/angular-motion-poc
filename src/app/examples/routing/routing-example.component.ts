import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs';

import { BlockExampleComponent } from '../../components/blocks/block-example/block-example.component';
import { MotionOneDirective } from 'ngx-motion';
import { ROUTING_TABS } from './route-guard';

@Component({
  selector: 'app-routing-example',
  imports: [BlockExampleComponent, MotionOneDirective, RouterOutlet, RouterLink],
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './routing-example.component.html'
})
export class RoutingExampleComponent {
  prevExample = { path: '/examples/in-view', title: 'Run In View' };
  nextExample = { path: '/examples/showcase', title: 'Showcase' };

  private readonly router = inject(Router);
  readonly tabs = ROUTING_TABS.map(path => ({ path, label: path[0].toUpperCase() + path.slice(1) }));
  /** Index of the active tab: moves on click so the indicator leads the page change. */
  readonly active = signal(this.indexOf(this.router.url));

  constructor() {
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd), takeUntilDestroyed())
      .subscribe(e => this.active.set(this.indexOf(e.urlAfterRedirects)));
  }

  private indexOf(url: string): number {
    return Math.max(0, ROUTING_TABS.findIndex(t => url.split(/[?#]/)[0].endsWith('/' + t)));
  }

  codeExample = `// routes: the guard plays the page's exit animation before the router swaps it
{
  path: 'examples/routing',
  loadComponent: () => import('./routing-example.component'),
  children: [
    { path: '', redirectTo: 'overview', pathMatch: 'full' },
    { path: 'overview', component: OverviewPage, canDeactivate: [animateLeave] },
    { path: 'activity', component: ActivityPage, canDeactivate: [animateLeave] },
    { path: 'settings', component: SettingsPage, canDeactivate: [animateLeave] },
  ]
}

// guard: work out the direction, then wait for the exit animation
export const animateLeave: CanDeactivateFn<AnimatedPage> = (page, _r, current, next) => {
  const direction = Math.sign(tabIndex(next.url) - tabIndex(current.url));
  return page.leave(direction);
};

// each page extends AnimatedPage
export abstract class AnimatedPage {
  @ViewChild(MotionOneDirective) page?: MotionOneDirective;
  transition = inject(RouteTransitionState);

  get enterFrom() {              // enter from the side we're travelling to
    return { opacity: 0, x: this.transition.direction() * 48 };
  }

  async leave(direction: number) {
    this.transition.direction.set(direction);
    this.page!.exit = { opacity: 0, x: direction * -48, transition: { duration: 0.22 } };
    await this.page!.runExitAnimation();
    return true;
  }
}

<!-- page template: the root animates in, then staggers its children -->
<section motionone
  [initial]="enterFrom"
  [animate]="{ opacity: 1, x: 0 }"
  [transition]="{ duration: 0.3, staggerChildren: 0.06 }">
  @for (s of stats; track s.label) {
    <div motionone
      [initial]="{ opacity: 0, y: 24 }"
      [animate]="{ opacity: 1, y: 0 }"
      [transition]="{ type: 'spring', stiffness: 380, damping: 30 }">...</div>
  }
</section>

<!-- tab indicator: a spring follows the active tab -->
<span motionone
  [animate]="{ x: active() * 120 }"
  [transition]="{ type: 'spring', stiffness: 500, damping: 38 }"></span>`;
}
