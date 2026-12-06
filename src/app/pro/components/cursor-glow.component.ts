import { ChangeDetectionStrategy, Component, ElementRef, inject, input } from '@angular/core';
import { MotionFollowPointerDirective } from 'ngx-motion';

/**
 * A soft light that trails the pointer across its parent section (which must
 * be positioned). Sits behind the section's content and ignores the pointer.
 *
 *   <section style="position: relative"><pro-cursor-glow /> …</section>
 */
@Component({
  selector: 'pro-cursor-glow',
  imports: [MotionFollowPointerDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
  styles: [`
    :host { position: absolute; inset: 0; overflow: hidden; pointer-events: none; z-index: 0; }
    span { position: absolute; left: 0; top: 0; border-radius: 50%; filter: blur(10px);
      background: radial-gradient(circle, color-mix(in srgb, var(--glow) 34%, transparent), transparent 62%); }
  `],
  template: `<span [style.width.px]="size()" [style.height.px]="size()" [style.--glow]="color()"
    [motionFollowPointer]="area()" [followTransition]="{ type: 'spring', stiffness: 90, damping: 20, mass: 0.8 }"></span>`,
})
export class ProCursorGlowComponent {
  readonly size = input(520);
  readonly color = input('var(--pro-accent)');
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  /** The section it lives in: the pointer is tracked there (this element ignores the pointer). */
  area() {
    return this.host.nativeElement.parentElement ?? 'window';
  }
}
