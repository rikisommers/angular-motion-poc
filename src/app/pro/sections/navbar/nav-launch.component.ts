import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { MotionIfDirective, MotionOneDirective } from 'ngx-motion';
import { EASE_OUT, NONE, PRESS } from '../../shared/motion-presets';

export interface NavLink { label: string; href: string }

/**
 * Sticky, blurred top bar. On narrow screens the links collapse into a panel
 * that drops in with its links staggered, and leaves with an exit animation.
 */
@Component({
  selector: 'pro-nav-launch',
  imports: [MotionOneDirective, MotionIfDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(keydown.escape)': 'open.set(false)' },
  styles: [`
    :host { position: sticky; top: 0; z-index: 40; display: block; }
    .bar { display: flex; align-items: center; gap: 32px; height: 64px; padding: 0 24px; max-width: 1180px; margin: 0 auto; }
    .wrap { background: color-mix(in srgb, var(--pro-bg) 72%, transparent); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
      border-bottom: 1px solid color-mix(in srgb, var(--pro-border) 70%, transparent); }
    .brand { display: flex; align-items: center; gap: 10px; font-weight: 600; font-size: 16px; letter-spacing: -0.01em; }
    .mark { width: 22px; height: 22px; border-radius: 7px; background: var(--pro-accent); display: grid; place-items: center; }
    .mark i { width: 8px; height: 8px; border-radius: 50%; background: var(--pro-accent-fg); }
    .links { display: flex; gap: 4px; margin-right: auto; }
    .links a { padding: 8px 12px; border-radius: 8px; font-size: 14px; color: var(--pro-muted); transition: color .2s, background .2s; }
    .links a:hover { color: var(--pro-fg); background: var(--pro-surface); }
    .actions { display: flex; align-items: center; gap: 8px; }
    .ghost { font-size: 14px; color: var(--pro-muted); padding: 8px 12px; }
    .ghost:hover { color: var(--pro-fg); }
    .cta { display: inline-flex; align-items: center; height: 36px; padding: 0 16px; border-radius: 999px; font-size: 14px; font-weight: 500;
      background: var(--pro-fg); color: var(--pro-bg) !important; }
    .burger { display: none; width: 40px; height: 40px; border: 1px solid var(--pro-border); border-radius: 10px; background: transparent; cursor: pointer;
      place-items: center; }
    .burger span { position: absolute; width: 16px; height: 1.5px; background: var(--pro-fg); border-radius: 2px; }
    .burger { position: relative; }
    .panel { position: absolute; left: 12px; right: 12px; top: 72px; padding: 8px; border-radius: var(--pro-radius); background: var(--pro-surface);
      border: 1px solid var(--pro-border); box-shadow: 0 24px 60px -20px rgba(0,0,0,.8); transform-origin: top center; }
    .panel a { display: block; padding: 14px 16px; border-radius: 10px; font-size: 16px; }
    .panel a:hover { background: var(--pro-surface-2); }
    .panel .cta { display: flex; justify-content: center; margin-top: 8px; height: 44px; }
    @media (max-width: 760px) {
      .links, .actions { display: none; }
      .burger { display: grid; margin-left: auto; }
    }
  `],
  template: `
    <div class="wrap">
      <nav class="bar" aria-label="Main">
        <a class="brand" [href]="'#'"><span class="mark" aria-hidden="true"><i></i></span>{{ brand() }}</a>
        <div class="links">
          @for (l of links(); track l.label) { <a [href]="l.href">{{ l.label }}</a> }
        </div>
        <div class="actions">
          <a class="ghost" href="#">Sign in</a>
          <a class="cta" href="#" motionone [whileHover]="{ scale: 1.04 }" [whileTap]="{ scale: 0.96 }" [transition]="press">{{ cta() }}</a>
        </div>
        <button class="burger" type="button" (click)="open.set(!open())"
          [attr.aria-expanded]="open()" aria-controls="pro-nav-panel" [attr.aria-label]="open() ? 'Close menu' : 'Open menu'">
          <span motionone [initial]="{ y: -4, rotate: 0 }" [animate]="open() ? { y: 0, rotate: 45 } : { y: -4, rotate: 0 }" [transition]="press"></span>
          <span motionone [initial]="{ y: 4, rotate: 0 }" [animate]="open() ? { y: 0, rotate: -45 } : { y: 4, rotate: 0 }" [transition]="press"></span>
        </button>
      </nav>
    </div>
    <div *motionIf="open()">
      <div id="pro-nav-panel" class="panel" motionone
        [initial]="{ opacity: 0, y: -8, scale: 0.98 }" [animate]="{ opacity: 1, y: 0, scale: 1 }"
        [exit]="{ opacity: 0, y: -8, scale: 0.98, transition: { duration: 0.18 } }"
        [transition]="{ duration: 0.3, ease: ease, staggerChildren: 0.04, delayChildren: 0.05 }">
        @for (l of links(); track l.label) {
          <a [href]="l.href" (click)="open.set(false)" motionone [initial]="{ opacity: 0, x: -8 }" [animate]="{ opacity: 1, x: 0 }" [transition]="{ duration: 0.3, ease: ease }">{{ l.label }}</a>
        }
        <a class="cta" href="#" motionone [initial]="{ opacity: 0, x: -8 }" [animate]="{ opacity: 1, x: 0 }" [transition]="{ duration: 0.3, ease: ease }">{{ cta() }}</a>
      </div>
    </div>
  `,
})
export class ProNavLaunchComponent {
  readonly brand = input('Beacon');
  readonly cta = input('Start free');
  readonly links = input<NavLink[]>([
    { label: 'Product', href: '#features' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Customers', href: '#customers' },
    { label: 'FAQ', href: '#faq' },
  ]);

  readonly open = signal(false);
  readonly press = PRESS;
  readonly ease = EASE_OUT;
  readonly none = NONE;
}
