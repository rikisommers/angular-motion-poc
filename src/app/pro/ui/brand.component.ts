import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Logo mark and wordmark. Swap the mark for your own SVG via the `mark` slot. */
@Component({
  selector: 'pro-brand',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span class="mark" aria-hidden="true"><ng-content select="[mark]"><i></i></ng-content></span>
    <span>{{ name() }}</span>
  `,
  styles: [`
    :host { display: inline-flex; align-items: center; gap: 10px; font-weight: 600; font-size: 16px; letter-spacing: -0.01em; }
    .mark { width: 22px; height: 22px; border-radius: 7px; background: var(--pro-accent); display: grid; place-items: center; flex-shrink: 0; }
    .mark i { width: 8px; height: 8px; border-radius: 50%; background: var(--pro-accent-fg); }
  `],
})
export class ProBrandComponent {
  readonly name = input('Beacon');
}
