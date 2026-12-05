import { ChangeDetectionStrategy, Component } from '@angular/core';

/** Small monospace label above a heading. `<pro-eyebrow>Product</pro-eyebrow>` */
@Component({
  selector: 'pro-eyebrow',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<ng-content />`,
  styles: [`:host { display: block; font-family: var(--pro-font-mono); font-size: 12px; letter-spacing: .16em; text-transform: uppercase; color: var(--pro-subtle); }`],
})
export class ProEyebrowComponent {}
