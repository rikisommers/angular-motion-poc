import { Component, ChangeDetectionStrategy, ViewChildren, QueryList } from '@angular/core';

import { BlockExampleComponent } from '../../components/blocks/block-example/block-example.component';
import { MotionOneDirective } from 'ngx-motion';

@Component({
  selector: 'app-spring-example',
  imports: [BlockExampleComponent, MotionOneDirective],
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './spring-example.component.html'
})
export class SpringExampleComponent {
  @ViewChildren(MotionOneDirective) boxes!: QueryList<MotionOneDirective>;

  prevExample = { path: '/examples/delay', title: 'Delay' };
  nextExample = { path: '/examples/presence', title: 'Exit Animations' };

  springs = [
    { label: 'Bouncy', stiffness: 300, damping: 8 },
    { label: 'Default', stiffness: 100, damping: 10 },
    { label: 'Stiff', stiffness: 600, damping: 40 },
  ];

  replay() {
    this.boxes.forEach(box => box.restartAnimation());
  }

  codeExample = `<div
  motionone
  #box="motionone"
  [initial]="{ x: -120, opacity: 0 }"
  [animate]="{ x: 0, opacity: 1 }"
  [transition]="{ type: 'spring', stiffness: 300, damping: 8 }"
></div>

<!-- Replays from the initial state -->
<button (click)="box.restartAnimation()">Replay</button>`;
}
