import { Component, ChangeDetectionStrategy, signal } from '@angular/core';

import { BlockExampleComponent } from '../../components/blocks/block-example/block-example.component';
import { MotionOneDirective } from 'ngx-motion';

@Component({
  selector: 'app-dynamic-list-example',
  imports: [BlockExampleComponent, MotionOneDirective],
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './dynamic-list-example.component.html'
})
export class DynamicListExampleComponent {
  prevExample = { path: '/examples/presence', title: 'Exit Animations' };
  nextExample = { path: '/examples/in-view', title: 'Run In View' };

  private nextId = 4;
  items = signal([1, 2, 3]);

  add() {
    const id = this.nextId++;
    this.items.update(items => [...items, id]);
  }

  reset() {
    this.nextId = 4;
    this.items.set([1, 2, 3]);
  }

  codeExample = `<!-- Initial items stagger in; items added later animate in on their own -->
<ul motionone [transition]="{ staggerChildren: 0.1 }">
  @for (item of items(); track item) {
    <li
      motionone
      [initial]="{ opacity: 0, x: -40 }"
      [animate]="{ opacity: 1, x: 0 }"
      [transition]="{ type: 'spring', stiffness: 300, damping: 20 }"
    >
      Item {{ item }}
    </li>
  }
</ul>`;
}
