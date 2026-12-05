import { Directive, ViewChild, inject } from '@angular/core';
import { MotionOneDirective } from 'ngx-motion';
import { LeavingPage, RouteTransitionState } from './route-guard';

/** A routed page whose root element is a motionone; it animates out before the router swaps it. */
@Directive()
export abstract class AnimatedPage implements LeavingPage {
  @ViewChild(MotionOneDirective) protected page?: MotionOneDirective;
  protected readonly transition = inject(RouteTransitionState);

  /** Enter from the side we're travelling towards. */
  get enterFrom() {
    return { opacity: 0, x: this.transition.direction() * 48 };
  }

  /** Play the exit animation, then let the router swap the page. */
  async leave(direction: number): Promise<boolean> {
    this.transition.direction.set(direction);
    if (this.page) {
      this.page.exit = { opacity: 0, x: direction * -48, transition: { duration: 0.22, ease: 'easeIn' } };
      await this.page.runExitAnimation();
    }
    return true;
  }
}
