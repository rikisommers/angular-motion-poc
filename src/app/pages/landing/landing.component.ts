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
      background-image:
        linear-gradient(rgba(255, 255, 255, 0.055) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 255, 255, 0.055) 1px, transparent 1px),
        linear-gradient(rgba(255, 255, 255, 0.025) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 255, 255, 0.025) 1px, transparent 1px);
      background-size: 128px 128px, 128px 128px, 32px 32px, 32px 32px;
      background-position: center center;
      -webkit-mask-image: radial-gradient(ellipse 75% 70% at 50% 45%, #000 30%, transparent 85%);
      mask-image: radial-gradient(ellipse 75% 70% at 50% 45%, #000 30%, transparent 85%);
    }
    .landing-grain {
      opacity: 0.05;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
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
