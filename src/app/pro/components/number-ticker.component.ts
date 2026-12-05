import {
  ChangeDetectionStrategy, Component, DestroyRef, ElementRef, NgZone, OnInit, PLATFORM_ID, effect, inject, input, viewChild,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { animate } from 'motion';
import { onFirstInView, prefersReducedMotion } from '../shared/pro-page';

/**
 * Counts up to a number when it scrolls into view, and eases to any new value
 * after that.
 *
 *   <pro-number-ticker [value]="99.99" [decimals]="2" suffix="%" />
 *
 * The server renders the final value, so it reads correctly without JS.
 */
@Component({
  selector: 'pro-number-ticker',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`:host { display: inline-block; font-variant-numeric: tabular-nums; }`],
  template: `<span #out>{{ format(value()) }}</span>`,
})
export class ProNumberTickerComponent implements OnInit {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly zone = inject(NgZone);
  private readonly destroyRef = inject(DestroyRef);
  private readonly out = viewChild.required<ElementRef<HTMLElement>>('out');

  readonly value = input.required<number>();
  /** Where the first count starts. */
  readonly from = input(0);
  readonly decimals = input(0);
  readonly prefix = input('');
  readonly suffix = input('');
  /** Seconds. */
  readonly duration = input(1.4);

  private current = 0;
  private started = false;
  private controls?: { stop(): void };

  constructor() {
    // Later value changes ease from wherever the number is now
    effect(() => {
      const to = this.value();
      if (this.started) this.run(to);
    });
  }

  ngOnInit() {
    if (!this.isBrowser || prefersReducedMotion()) return;
    this.current = this.from();
    this.write(this.current);
    const stop = onFirstInView(this.host.nativeElement, () => { this.started = true; this.run(this.value()); });
    this.destroyRef.onDestroy(() => { stop(); this.controls?.stop(); });
  }

  format(n: number) {
    const d = this.decimals();
    return this.prefix() + n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }) + this.suffix();
  }

  private run(to: number) {
    this.controls?.stop();
    this.zone.runOutsideAngular(() => {
      this.controls = animate(this.current, to, {
        duration: this.duration(),
        ease: [0.16, 1, 0.3, 1],
        onUpdate: v => { this.current = v; this.write(v); },
      });
    });
  }

  private write(v: number) {
    this.out().nativeElement.textContent = this.format(v);
  }
}
