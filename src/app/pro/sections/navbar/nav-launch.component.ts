import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { MotionIfDirective, MotionOneDirective } from 'ngx-motion';
import { EASE_OUT, PRESS } from '../../shared/motion-presets';
import { ProBrandComponent, ProButtonComponent, ProScrollProgressComponent, ProThemeToggleComponent } from '../../ui';

export interface NavLink { label: string; href: string }

/**
 * Sticky, blurred top bar with a theme toggle and an optional scroll-progress bar. On narrow screens the links
 * collapse into a panel that drops in with its links staggered, and leaves with
 * an exit animation.
 */
@Component({
  selector: 'pro-nav-launch',
  imports: [MotionOneDirective, MotionIfDirective, ProBrandComponent, ProButtonComponent, ProScrollProgressComponent, ProThemeToggleComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(keydown.escape)': 'closeOnEscape($event)' },
  styles: [`
    :host { position: sticky; top: 0; z-index: 40; display: block; }
    .wrap { background: color-mix(in srgb, var(--pro-bg) 72%, transparent); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
      border-bottom: 1px solid color-mix(in srgb, var(--pro-border) 70%, transparent); }
    .bar { display: flex; align-items: center; gap: 32px; height: 64px; padding: 0 24px; max-width: 1180px; margin: 0 auto; }
    .links { display: flex; gap: 4px; margin-right: auto; }
    .links a { padding: 8px 12px; border-radius: 8px; font-size: 14px; color: var(--pro-muted); transition: color .2s, background .2s; }
    .links a:hover { color: var(--pro-fg); background: var(--pro-surface-2); }
    .actions { display: flex; align-items: center; gap: 8px; }
    .progress { margin-bottom: -1px; }
    .burger { display: none; position: relative; width: 40px; height: 40px; border: 1px solid var(--pro-border); border-radius: 10px; background: transparent;
      cursor: pointer; place-items: center; }
    .burger span { position: absolute; width: 16px; height: 1.5px; background: var(--pro-fg); border-radius: 2px; }
    .panel { position: absolute; left: 12px; right: 12px; top: 72px; padding: 8px; border-radius: var(--pro-radius); background: var(--pro-surface);
      border: 1px solid var(--pro-border); box-shadow: var(--pro-shadow); transform-origin: top center; display: grid; }
    .panel > a:not(.pro-btn) { display: block; padding: 14px 16px; border-radius: 10px; font-size: 16px; }
    .panel > a:not(.pro-btn):hover { background: var(--pro-surface-2); }
    .panel .pro-btn { margin-top: 8px; }
    @media (max-width: 760px) {
      .links, .actions .desk { display: none; }
      .actions { margin-left: auto; }
      .burger { display: grid; }
    }
  `],
  template: `
    <div class="wrap">
      <nav class="bar" aria-label="Main">
        <a href="#top"><pro-brand [name]="brand()" /></a>
        <div class="links">
          @for (l of links(); track l.label) { <a [href]="l.href">{{ l.label }}</a> }
        </div>
        <div class="actions">
          <pro-theme-toggle />
          @if (secondaryCta()) { <a class="desk" proButton="ghost" size="sm" href="#">{{ secondaryCta() }}</a> }
          <a class="desk" proButton="primary" size="sm" href="#">{{ cta() }}</a>
          <button class="burger" type="button" (click)="open.set(!open())"
            [attr.aria-expanded]="open()" aria-controls="pro-nav-panel" [attr.aria-label]="open() ? 'Close menu' : 'Open menu'">
            <span motionone [initial]="{ y: -4, rotate: 0 }" [animate]="open() ? { y: 0, rotate: 45 } : { y: -4, rotate: 0 }" [transition]="press"></span>
            <span motionone [initial]="{ y: 4, rotate: 0 }" [animate]="open() ? { y: 0, rotate: -45 } : { y: 4, rotate: 0 }" [transition]="press"></span>
          </button>
        </div>
      </nav>
      @if (progress()) { <pro-scroll-progress class="progress" /> }
    </div>
    <div *motionIf="open()">
      <div id="pro-nav-panel" class="panel" motionone
        [initial]="{ opacity: 0, y: -8, scale: 0.98 }" [animate]="{ opacity: 1, y: 0, scale: 1 }"
        [exit]="{ opacity: 0, y: -8, scale: 0.98, transition: { duration: 0.18 } }"
        [transition]="{ duration: 0.3, ease: ease, staggerChildren: 0.04, delayChildren: 0.05 }">
        @for (l of links(); track l.label) {
          <a [href]="l.href" (click)="open.set(false)" motionone [initial]="item" [animate]="itemTo" [transition]="itemT">{{ l.label }}</a>
        }
        <a proButton="primary" href="#">{{ cta() }}</a>
      </div>
    </div>
  `,
})
export class ProNavLaunchComponent {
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
