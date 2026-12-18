import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { MotionIfDirective, MotionOneDirective } from '@hilux/ngx-motion';
import { EASE_OUT, PRESS } from '../../shared/motion-presets';
import { KitBrandComponent, KitButtonComponent, KitScrollProgressComponent, KitThemeToggleComponent } from '../../ui';

export interface NavLink { label: string; href: string }

/**
 * Sticky, blurred top bar with a theme toggle and an optional scroll-progress bar. On narrow screens the links
 * collapse into a panel that drops in with its links staggered, and leaves with
 * an exit animation.
 */
@Component({
  selector: 'kit-nav-launch',
  imports: [MotionOneDirective, MotionIfDirective, KitBrandComponent, KitButtonComponent, KitScrollProgressComponent, KitThemeToggleComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(keydown.escape)': 'closeOnEscape($event)' },
  styleUrl: './nav-launch.component.scss',
  templateUrl: './nav-launch.component.html',
})
export class KitNavLaunchComponent {
  readonly brand = input('Beacon');
  readonly cta = input('Start free');
  /** Ghost link before the CTA; empty to hide. */
  readonly secondaryCta = input('Sign in');
  /** Show a scroll-progress bar along the bottom edge. */
  readonly progress = input(false);
  readonly links = input<NavLink[]>([
    { label: 'Product', href: '#features' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Customers', href: '#customers' },
    { label: 'FAQ', href: '#faq' },
  ]);

  readonly open = signal(false);

  /** Esc closes the menu; marked handled so page-level Esc shortcuts leave it alone. */
  closeOnEscape(event: Event) {
    if (!this.open()) return;
    event.preventDefault();
    this.open.set(false);
  }
  readonly press = PRESS;
  readonly ease = EASE_OUT;
  readonly item = { opacity: 0, x: -8 };
  readonly itemTo = { opacity: 1, x: 0 };
  readonly itemT = { duration: 0.3, ease: EASE_OUT };
}
