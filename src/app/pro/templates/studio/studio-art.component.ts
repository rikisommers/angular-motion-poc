import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { MotionOneDirective } from 'ngx-motion';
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
  styles: [`
    :host { display: block; position: relative; overflow: hidden; container-type: inline-size; }
    svg { position: absolute; inset: 0; width: 100%; height: 100%; }
  `],
  host: { '[style.background]': 'art().bg', role: 'img', '[attr.aria-label]': '"Cover art for " + project().title' },
  template: `
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      @switch (art().kind) {
        @case ('orbits') {
          @for (r of [150, 115, 80, 45]; track r; let i = $index) {
            <circle cx="200" cy="150" [attr.r]="r" fill="none" [attr.stroke]="art().fg" stroke-width="1.2" [attr.opacity]="0.25 + i * 0.18" />
          }
          <g motionone [initial]="{ rotate: 0 }" [animate]="{ rotate: 360 }" [transition]="{ duration: 24, ease: 'linear', repeat: Infinity }" style="transform-origin: 200px 150px">
            <circle cx="350" cy="150" r="9" [attr.fill]="art().accent" />
            <circle cx="200" cy="35" r="5" [attr.fill]="art().fg" />
          </g>
          <circle cx="200" cy="150" r="18" [attr.fill]="art().fg" />
        }
        @case ('stripes') {
          @for (i of rows; track i) {
            <rect x="0" [attr.y]="i * 30" width="400" height="1.5" [attr.fill]="art().fg" opacity="0.5" />
          }
          <rect motionone x="60" y="90" width="120" height="120" [attr.fill]="art().accent"
            [initial]="{ y: 0 }" [animate]="{ y: [0, -30, 0] }" [transition]="{ duration: 6, ease: 'easeInOut', repeat: Infinity }" />
          <circle cx="270" cy="150" r="60" [attr.fill]="art().fg" />
        }
        @case ('grid') {
          @for (x of cols; track x) {
            @for (y of rows; track y) {
              <circle [attr.cx]="20 + x * 40" [attr.cy]="15 + y * 30" r="1.6" [attr.fill]="art().fg" opacity="0.45" />
            }
          }
          <path motionone d="M20 240 C 90 200, 130 260, 200 160 S 320 60, 380 90" fill="none" [attr.stroke]="art().accent" stroke-width="3"
            [initial]="{ pathLength: 0 }" [animate]="{ pathLength: [0, 1, 1] }" [transition]="{ duration: 5, ease: 'easeInOut', repeat: Infinity, repeatDelay: 1 }" />
        }
        @case ('arches') {
          @for (i of [0, 1, 2]; track i) {
            <path [attr.d]="arch(80 + i * 90)" [attr.fill]="i === 1 ? art().accent : 'none'" [attr.stroke]="art().fg" stroke-width="1.5" />
          }
          <circle motionone cx="200" cy="70" r="14" [attr.fill]="art().fg"
            [initial]="{ y: 0 }" [animate]="{ y: [0, 12, 0] }" [transition]="{ duration: 5, ease: 'easeInOut', repeat: Infinity }" />
        }
      }
    </svg>
  `,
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
