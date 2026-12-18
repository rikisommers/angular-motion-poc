import { ChangeDetectionStrategy, Component } from '@angular/core';

/** Small monospace label above a heading. `<kit-eyebrow>Product</kit-eyebrow>` */
@Component({
  selector: 'kit-eyebrow',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './eyebrow.component.html',
  styleUrl: './eyebrow.component.scss',
})
export class KitEyebrowComponent {}
