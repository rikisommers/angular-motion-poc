import { Component, ChangeDetectionStrategy, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MotionOneDirective } from 'ngx-motion';

type DemoId = 'spring' | 'stagger' | 'gesture' | 'presence';

/** Landing hero: the first thing on `/`. Same visual language as the Showcase example. */
@Component({
  selector: 'app-landing',
  imports: [RouterLink, MotionOneDirective],
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './landing.component.html',
  styles: [`
    .landing-grid {
      background-image: radial-gradient(rgba(255, 255, 255, 0.14) 1px, transparent 1.2px);
      background-size: 24px 24px;
      background-position: center center;
      -webkit-mask-image: radial-gradient(ellipse 75% 70% at 50% 45%, #000 25%, transparent 85%);
      mask-image: radial-gradient(ellipse 75% 70% at 50% 45%, #000 25%, transparent 85%);
    }
  `],
})
export class LandingComponent {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  readonly Infinity = Infinity;
  readonly install = 'npm i @hilux/ngx-motion motion';
  /** Words, each split into letters for the per-letter spring. */
  readonly headline = ['Motion', 'for', 'Angular'].map(w => w.split(''));
  readonly bars = [0, 1, 2, 3, 4, 5, 6, 7];
  readonly copied = signal(false);

  /** Each chip loops a tiny demo of its topic and links to the full example. */
  readonly demos: { id: DemoId; title: string; link: string }[] = [
    { id: 'spring', title: 'Springs', link: '/examples/spring' },
    { id: 'stagger', title: 'Stagger', link: '/examples/stagger' },
    { id: 'gesture', title: 'Gestures', link: '/examples/hover' },
    { id: 'presence', title: 'Presence', link: '/examples/presence' },
  ];

  async copyInstall() {
    if (!this.isBrowser) return;
    try {
      await navigator.clipboard.writeText(this.install);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 1600);
    } catch {
      // Clipboard can be blocked; the command text stays selectable.
    }
  }
}
