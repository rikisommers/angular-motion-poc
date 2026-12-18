import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { MotionOneDirective } from '@hilux/ngx-motion';
import { StudioProject } from './studio-data';

/**
 * Generated project cover: a composition of simple shapes in the project's
 * palette, so the template ships without image assets. Shapes drift slowly;
 * `size="lg"` adds an entrance.
 */
@Component({
  selector: 'studio-art',
  imports: [MotionOneDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './studio-art.component.scss',
  host: { '[style.background]': 'art().bg', role: 'img', '[attr.aria-label]': '"Cover art for " + project().title' },
  templateUrl: './studio-art.component.html',
})
export class StudioArtComponent {
  readonly project = input.required<StudioProject>();
  readonly art = computed(() => this.project().art);
  readonly Infinity = Infinity;
  readonly rows = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
  readonly cols = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

  /** A doorway arch, 70 wide, standing on the baseline. */
  arch(x: number) {
    return `M${x} 260 V170 A35 35 0 0 1 ${x + 70} 170 V260 Z`;
  }
}
