import { Component, ChangeDetectionStrategy, signal } from '@angular/core';

import { BlockExampleComponent } from '../../components/blocks/block-example/block-example.component';
import { MotionOneDirective, MotionIfDirective } from 'ngx-motion';

@Component({
  selector: 'app-presence-example',
  imports: [BlockExampleComponent, MotionOneDirective, MotionIfDirective],
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './presence-example.component.html'
})
export class PresenceExampleComponent {
  prevExample = { path: '/examples/spring', title: 'Springs' };
  nextExample = { path: '/examples/dynamic-list', title: 'Dynamic List' };

  show = signal(true);

  toggle() {
    this.show.update(v => !v);
  }

  codeExample = `<button (click)="show.set(!show())">Toggle</button>

<div *motionIf="show()">
  <div
    motionone
    [initial]="{ opacity: 0, scale: 0.6, y: 40 }"
    [animate]="{ opacity: 1, scale: 1, y: 0 }"
    [exit]="{ opacity: 0, scale: 0.6, y: 40, transition: { duration: 0.6 } }"
    [transition]="{ duration: 0.4 }"
  >
    Card
  </div>
</div>`;
}
