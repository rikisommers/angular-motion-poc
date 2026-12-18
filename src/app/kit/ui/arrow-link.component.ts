import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Oversized link with a caption and an arrow that slides on hover/focus.
 *
 *   <a kitArrowLink caption="Next project" routerLink="/work/atlas">Atlas Field</a>
 */
@Component({
  selector: 'a[kitArrowLink]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './arrow-link.component.html',
  styleUrl: './arrow-link.component.scss',
})
export class KitArrowLinkComponent {
  readonly caption = input('');
}
