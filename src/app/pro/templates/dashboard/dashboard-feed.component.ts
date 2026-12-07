import { ChangeDetectionStrategy, Component, DestroyRef, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { MotionIfDirective, MotionLayoutDirective, MotionOneDirective } from 'ngx-motion';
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
  styles: [`
    :host { display: block; }
    .head { display: flex; align-items: center; margin-bottom: 16px; }
    h2 { flex: 1; font-size: 15px; font-weight: 600; }
    .toggle { display: inline-flex; align-items: center; gap: 6px; height: 26px; padding: 0 10px; border: 1px solid var(--pro-border); border-radius: 999px;
      background: none; color: inherit; font: inherit; font-size: 12px; cursor: pointer; }
    .toggle:focus-visible { outline: 2px solid var(--pro-accent); outline-offset: 2px; }
    .toggle i { width: 7px; height: 7px; border-radius: 50%; background: var(--pro-success); }
    .toggle[aria-pressed='false'] i { background: var(--pro-subtle); }
    .list { position: relative; display: flex; flex-direction: column; gap: 8px; }
    .event { display: flex; align-items: center; gap: 12px; padding: 10px 12px; border-radius: 10px; background: var(--pro-surface-2); }
    .kind { width: 30px; height: 30px; flex: none; display: grid; place-items: center; border-radius: 8px; font-size: 14px; }
    .signup { background: color-mix(in srgb, var(--pro-accent) 18%, transparent); color: var(--pro-accent); }
    .upgrade { background: color-mix(in srgb, var(--pro-success) 18%, transparent); color: var(--pro-success); }
    .visit { background: color-mix(in srgb, var(--pro-muted) 16%, transparent); color: var(--pro-muted); }
    p { flex: 1; min-width: 0; font-size: 13px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    small { display: block; color: var(--pro-muted); font-size: 12px; }
  `],
  template: `
    <div class="head">
      <h2>Live</h2>
      <button class="toggle" type="button" [attr.aria-pressed]="live()" (click)="live.set(!live())">
        <i motionone [animate]="live() ? { opacity: [1, 0.25, 1] } : { opacity: 1 }" [transition]="{ duration: 1.4, repeat: live() }"></i>
        {{ live() ? 'Live' : 'Paused' }}
      </button>
    </div>
    <div class="list" aria-live="polite">
      @for (e of events(); track e.id) {
        <div *motionIf="!gone().has(e.id); mode: 'popLayout'" motionLayout="position" [layoutTransition]="spring">
          <div class="event" motionone [initial]="{ opacity: 0, y: -16, scale: 0.96 }" [animate]="{ opacity: 1, y: 0, scale: 1 }"
            [exit]="{ opacity: 0, x: 24 }" [transition]="spring">
            <span class="kind" [class]="e.kind" aria-hidden="true">{{ e.kind === 'signup' ? '＋' : e.kind === 'upgrade' ? '★' : '→' }}</span>
            <p>{{ e.text }}<small>{{ e.detail }}</small></p>
          </div>
        </div>
      }
    </div>
  `,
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
