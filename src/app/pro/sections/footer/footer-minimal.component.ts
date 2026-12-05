import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ProBrandComponent, ProStatusDotComponent } from '../../ui';

/** Single-row footer: brand, links whose underline draws in on hover, a live status dot. */
@Component({
  selector: 'pro-footer-minimal',
  imports: [ProBrandComponent, ProStatusDotComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host { display: block; border-top: 1px solid var(--pro-border); }
    footer { max-width: 1120px; margin: 0 auto; padding: 28px 24px; display: flex; align-items: center; gap: 32px; flex-wrap: wrap; font-size: 14px; }
    nav { display: flex; gap: 24px; margin-right: auto; flex-wrap: wrap; }
    a { position: relative; color: var(--pro-subtle); transition: color .2s; }
    a:hover, a:focus-visible { color: var(--pro-fg); }
    a::after { content: ''; position: absolute; left: 0; right: 0; bottom: -3px; height: 1px; background: currentColor; transform: scaleX(0); transform-origin: right;
      transition: transform .35s cubic-bezier(.22, 1, .36, 1); }
    a:hover::after, a:focus-visible::after { transform: scaleX(1); transform-origin: left; }
    .ok { display: inline-flex; align-items: center; gap: 8px; color: var(--pro-subtle); }
  `],
  template: `
    <footer>
      <pro-brand [name]="brand()" />
      <nav aria-label="Footer">
        @for (l of links(); track l) { <a href="#">{{ l }}</a> }
      </nav>
      @if (note()) { <span class="ok"><pro-status-dot [size]="8" />{{ note() }}</span> }
    </footer>
  `,
})
export class ProFooterMinimalComponent {
  readonly brand = input('Beacon');
  readonly links = input(['Pricing', 'Docs', 'Changelog', 'Privacy', 'Terms']);
  /** Status line with a live dot; empty to hide. */
  readonly note = input('All systems operational');
}
