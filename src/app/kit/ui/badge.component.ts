import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Small pill label. `<kit-badge tone="success">Resolved</kit-badge>` */
@Component({
  selector: 'kit-badge',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[attr.data-tone]': 'tone()' },
  templateUrl: './badge.component.html',
  styleUrl: './badge.component.scss',
})
export class KitBadgeComponent {
  readonly tone = input<'accent' | 'neutral' | 'success' | 'outline'>('accent');
}
