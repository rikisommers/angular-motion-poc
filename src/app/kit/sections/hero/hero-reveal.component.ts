import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MotionMagneticDirective, MotionOneDirective } from '@hilux/ngx-motion';
import { KitSplitTextComponent } from '../../components/split-text.component';
import { EASE_OUT } from '../../shared/motion-presets';
import { KitBadgeComponent, KitButtonComponent, KitRevealDirective, KitStatusDotComponent } from '../../ui';

export interface UptimeRow { name: string; uptime: string; bars: number[] }

/**
 * Centred launch hero. Announcement pill, a headline that rises letter by
 * letter out of a mask, then the product: a status board whose uptime rows wipe
 * in one after another.
 */
@Component({
  selector: 'kit-hero-reveal',
  imports: [MotionOneDirective, MotionMagneticDirective, KitSplitTextComponent, KitBadgeComponent, KitButtonComponent, KitRevealDirective, KitStatusDotComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './hero-reveal.component.scss',
  templateUrl: './hero-reveal.component.html',
})
export class KitHeroRevealComponent {
  readonly announcement = input('Scheduled maintenance windows');
  readonly headline = input('Status pages people actually trust');
  readonly sub = input('Tell customers what broke, what you are doing about it, and when it is fixed. Beacon keeps them posted while you keep shipping.');
  readonly primaryCta = input('Start free');
  readonly secondaryCta = input('See a live page');
  /** Uptime rows; each bar is 0 = up, 1 = degraded, 2 = outage. */
  readonly rows = input<UptimeRow[]>([
    { name: 'API', uptime: '99.99%', bars: pattern(60, [41]) },
    { name: 'Dashboard', uptime: '99.97%', bars: pattern(60, [17, 18], [52]) },
    { name: 'Webhooks', uptime: '100%', bars: pattern(60, []) },
    { name: 'Email delivery', uptime: '99.95%', bars: pattern(60, [8, 33]) },
  ]);
  readonly ease = EASE_OUT;
}

/** Deterministic bar pattern, so the server and browser render the same. */
export function pattern(n: number, warn: number[], down: number[] = []) {
  return Array.from({ length: n }, (_, i) => (down.includes(i) ? 2 : warn.includes(i) ? 1 : 0));
}
