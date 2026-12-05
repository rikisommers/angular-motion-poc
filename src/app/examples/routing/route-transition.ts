import { Directive, QueryList, ViewChild, ViewChildren, inject } from '@angular/core';
import { MotionOneDirective } from 'ngx-motion';
import { LeavingPage, RouteTransitionState } from './route-guard';

const EASE_OUT_CUBIC = [0.33, 1, 0.68, 1];

/**
 * A routed page whose root element is a motionone. Before the router swaps it,
 * it animates out according to the example's mode:
 *  - 'elements': each element fades up and out, staggered; the page itself stays put.
 *  - 'page': the page tilts back and softens while a wipe panel covers it.
 */
@Directive()
export abstract class AnimatedPage implements LeavingPage {
  @ViewChild(MotionOneDirective) protected page?: MotionOneDirective;
  @ViewChildren(MotionOneDirective) private all?: QueryList<MotionOneDirective>;
  protected readonly transition = inject(RouteTransitionState);

  /** The page container's starting state (it only moves in 'page' mode, behind the wipe). */
  get enterFrom() {
    return this.transition.mode() === 'page'
      ? { opacity: 1, scale: 1.02, y: 12 }
      : { opacity: 1 };
  }

  async leave(direction: number): Promise<boolean> {
    this.transition.direction.set(direction);
    if (this.transition.mode() === 'page') {
      await this.leavePage();
    } else {
      await this.leaveElements();
    }
    return true;
  }

  /** Leaf elements fade up and out in sequence. */
  private async leaveElements() {
    const leaves = (this.all?.toArray() ?? []).filter(d => d !== this.page && d.childMotionDirectives.length === 0);
    await Promise.all(leaves.map((leaf, i) => {
      leaf.exit = { opacity: 0, y: -10, transition: { duration: 0.22, delay: Math.min(i, 12) * 0.018, ease: 'easeIn' } };
      return leaf.runExitAnimation();
    }));
  }

  /** The page tilts back and softens while the wipe panel slides up over it. */
  private async leavePage() {
    const tilt = this.page
      ? (this.page.exit = {
          opacity: 0.6, scale: 0.92, y: -24, rotateX: 6, filter: 'blur(4px)',
          transition: { duration: 0.5, ease: EASE_OUT_CUBIC },
        }, this.page.runExitAnimation())
      : Promise.resolve();
    await Promise.all([tilt, this.transition.wipe?.cover() ?? Promise.resolve()]);
  }
}
