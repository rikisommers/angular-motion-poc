import { ChangeDetectionStrategy, Component, ElementRef, inject, input } from '@angular/core';
import { MotionFollowPointerDirective } from '@hilux/ngx-motion';

/**
 * A soft light that trails the pointer across its parent section (which must
 * be positioned). Sits behind the section's content and ignores the pointer.
 *
 *   <section style="position: relative"><kit-cursor-glow /> …</section>
 */
@Component({
  selector: 'kit-cursor-glow',
  imports: [MotionFollowPointerDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
  styleUrl: './cursor-glow.component.scss',
  templateUrl: './cursor-glow.component.html',
})
export class KitCursorGlowComponent {
  readonly size = input(520);
  readonly color = input('var(--kit-accent)');
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  /** The section it lives in: the pointer is tracked there (this element ignores the pointer). */
  area() {
    return this.host.nativeElement.parentElement ?? 'window';
  }
}
