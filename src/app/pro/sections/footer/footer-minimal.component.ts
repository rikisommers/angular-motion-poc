import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MotionOneDirective } from 'ngx-motion';

/**
 * Single-row footer: brand, a few links whose underline draws in on hover, and
 * a live status dot.
 */
@Component({
  selector: 'pro-footer-minimal',
  imports: [MotionOneDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; border-top: 1px solid var(--pro-border); }
    footer { max-width: 1120px; margin: 0 auto; padding: 28px 24px; display: flex; align-items: center; gap: 32px; flex-wrap: wrap; font-size: 14px; }
    .brand { font-weight: 600; }
    nav { display: flex; gap: 24px; margin-right: auto; flex-wrap: wrap; }
    a { position: relative; color: var(--pro-subtle); transition: color .2s; }
    a:hover, a:focus-visible { color: var(--pro-fg); }
    a::after { content: ''; position: absolute; left: 0; right: 0; bottom: -3px; height: 1px; background: currentColor; transform: scaleX(0); transform-origin: right;
      transition: transform .35s cubic-bezier(.22, 1, .36, 1); }
    a:hover::after, a:focus-visible::after { transform: scaleX(1); transform-origin: left; }
    .ok { display: inline-flex; align-items: center; gap: 8px; color: var(--pro-subtle); }
    .dot { position: relative; width: 8px; height: 8px; }
    .dot i { position: absolute; inset: 0; border-radius: 50%; background: #3ddc84; }
  `],
  template: `
    <footer>
      <span class="brand">{{ brand() }}</span>
      <nav aria-label="Footer">
        @for (l of links(); track l) { <a href="#">{{ l }}</a> }
      </nav>
      <span class="ok">
        <span class="dot" aria-hidden="true"><i></i><i motionone [initial]="{ scale: 1, opacity: 0.7 }" [animate]="{ scale: 2.4, opacity: 0 }"
          [transition]="{ duration: 2, repeat: Infinity, ease: 'easeOut' }"></i></span>
        All systems operational
      </span>
    </footer>
  `,
})
export class ProFooterMinimalComponent {
  readonly brand = input('Beacon');
  readonly links = input(['Pricing', 'Docs', 'Changelog', 'Privacy', 'Terms']);
  readonly Infinity = Infinity;
}
