import { ChangeDetectionStrategy, Component, DestroyRef, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { MotionIfDirective, MotionLayoutDirective, MotionOneDirective } from '@hilux/ngx-motion';
import { LiveEvent, liveEvent } from './dashboard-data';

const SPRING = { type: 'spring', stiffness: 320, damping: 32 };
/** Events kept on screen; the oldest leaves as a new one arrives. */
const SHOWN = 6;

/**
 * The live feed: a new event slides in at the top every few seconds, the
 * others move down (motionLayout), and the oldest leaves with its [exit]
 * (*motionIf in popLayout mode, so the list closes up at once). Pause stops it.
 */
@Component({
  selector: 'pulse-feed',
  imports: [MotionOneDirective, MotionLayoutDirective, MotionIfDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './dashboard-feed.component.scss',
  templateUrl: './dashboard-feed.component.html',
})
export class DashboardFeedComponent {
  protected readonly spring = SPRING;
  protected readonly live = signal(true);
  protected readonly events = signal<LiveEvent[]>([]);
  /** Events on their way out: their exit plays, and later they are dropped. */
  protected readonly gone = signal(new Set<number>());

  constructor() {
    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;
    // A seeded first few, so the feed isn't empty on arrival
    let seed = 7;
    const seeded = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    this.events.set(Array.from({ length: 4 }, () => liveEvent(seeded)).reverse());

    const timer = setInterval(() => { if (this.live() && !document.hidden) this.push(); }, 2600);
    inject(DestroyRef).onDestroy(() => clearInterval(timer));
  }

  private push() {
    const gone = new Set(this.gone());
    const next = [liveEvent(), ...this.events()];
    const shown = next.filter(e => !gone.has(e.id));
    if (shown.length > SHOWN) gone.add(shown[shown.length - 1].id);
    // Events that left a few arrivals ago have finished their exit: drop them
    const keep = next.slice(0, SHOWN + 4);
    this.gone.set(new Set([...gone].filter(id => keep.some(e => e.id === id))));
    this.events.set(keep);
  }
}
