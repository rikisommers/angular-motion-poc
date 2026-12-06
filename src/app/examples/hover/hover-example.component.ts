import { Component, ChangeDetectionStrategy } from '@angular/core';

import { BlockExampleComponent } from '../../components/blocks/block-example/block-example.component';
import { MotionOneDirective, VariantWithTransition } from 'ngx-motion';

@Component({
  selector: 'app-hover-example',
  imports: [BlockExampleComponent, MotionOneDirective],
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './hover-example.component.html'
})
export class HoverExampleComponent {
  // One hover, many parts (variant names pass down to children)
  readonly card: Record<string, VariantWithTransition> = {
    hover: { y: -4, transition: { type: 'spring', stiffness: 400, damping: 25, staggerChildren: 0.04 } },
    press: { scale: 0.97, transition: { duration: 0.1 } },
  };
  readonly icon: Record<string, VariantWithTransition> = {
    rest: { rotate: 0, scale: 1, transition: { type: 'spring', stiffness: 400, damping: 18 } },
    hover: { rotate: -15, scale: 1.12, transition: { type: 'spring', stiffness: 400, damping: 10 } },
    press: { scale: 0.9 },
  };
  readonly line: Record<string, VariantWithTransition> = {
    rest: { scaleX: 0, transition: { duration: 0.25, ease: 'easeOut' } },
    hover: { scaleX: 1, transition: { duration: 0.35, ease: 'easeOut' } },
  };
  readonly dot: Record<string, VariantWithTransition> = {
    rest: { y: 0, backgroundColor: '#6b7280', transition: { duration: 0.2 } },
    hover: { y: -4, backgroundColor: '#fde047', transition: { type: 'spring', stiffness: 500, damping: 12 } },
  };
  readonly arrow: Record<string, VariantWithTransition> = {
    rest: { x: 0, transition: { type: 'spring', stiffness: 400, damping: 25 } },
    hover: { x: 6, transition: { type: 'spring', stiffness: 400, damping: 12 } },
  };


  codeExample = `<div
  motionone
  [initial]="{ scale: 1, rotate: 0 }"
  [whileHover]="{ scale: 1.2, rotate: 180 }"
  [transition]="{
    duration: 0.3,
    ease: { type: 'spring', stiffness: 400, damping: 10 }
  }"
  class="w-[64px] h-[64px] bg-purple-500 rounded-lg cursor-pointer"
></div>

<!-- One hover, many parts: a variant name passes down to children -->
<a motionone whileHover="hover" whileTap="press"
   [variants]="{ hover: { y: -4, transition: { staggerChildren: 0.04 } }, press: { scale: 0.97 } }">
  <div motionone initial="rest" [variants]="{ rest: { rotate: 0 }, hover: { rotate: -15, scale: 1.12 } }">★</div>
  <span motionone initial="rest" [variants]="{ rest: { scaleX: 0 }, hover: { scaleX: 1 } }"></span>
  <span motionone initial="rest" [variants]="{ rest: { x: 0 }, hover: { x: 6 } }">→</span>
</a>`;
}