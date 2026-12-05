import { Component, ChangeDetectionStrategy } from '@angular/core';

import { BlockExampleComponent } from '../../components/blocks/block-example/block-example.component';
import { MotionOneDirective } from 'ngx-motion';

@Component({
  selector: 'app-in-view-example',
  imports: [BlockExampleComponent, MotionOneDirective],
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './in-view-example.component.html'
})
export class InViewExampleComponent {
  prevExample = { path: '/examples/dynamic-list', title: 'Dynamic List' };
  nextExample = { path: '/examples/routing', title: 'Route Transitions: Elements' };

  codeExample = `<!-- Animates the first time it scrolls into view -->
<div
  motionone
  runInView="once"
  [initial]="{ opacity: 0, y: 60 }"
  [animate]="{ opacity: 1, y: 0 }"
></div>

<!-- Resets when it leaves the viewport and replays every time it comes back -->
<div
  motionone
  runInView="always"
  [initial]="{ opacity: 0, y: 60 }"
  [animate]="{ opacity: 1, y: 0 }"
></div>`;
}
