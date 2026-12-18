import {
  ChangeDetectionStrategy, Component, DestroyRef, ElementRef, Injector, PLATFORM_ID, afterNextRender, effect, inject, input, model, viewChild,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { MotionIfDirective, MotionOneDirective } from '@hilux/ngx-motion';

const SLIDE = { type: 'spring', stiffness: 380, damping: 40 };
const OUT = { duration: 0.3, ease: [0.4, 0, 1, 1] };

/**
 * A side sheet: it slides in over a scrim and slides out again before it
 * leaves the DOM. A modal dialog: focus moves into it and back to where it
 * was, Esc and the scrim close it. Esc is handled before page-level shortcuts.
 *
 *   <kit-drawer [(open)]="cartOpen" label="Cart">…</kit-drawer>
 */
@Component({
  selector: 'kit-drawer',
  imports: [MotionIfDirective, MotionOneDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './drawer.component.html',
  styleUrl: './drawer.component.scss',
})
export class KitDrawerComponent {
  readonly open = model(false);
  readonly label = input('');
  readonly side = input<'left' | 'right'>('right');
  readonly slide = SLIDE;
  readonly out = OUT;
  readonly from = () => (this.side() === 'right' ? '100%' : '-100%');

  private readonly panel = viewChild<ElementRef<HTMLElement>>('panel');

  constructor() {
    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;
    const injector = inject(Injector);
    let returnFocus: HTMLElement | null = null;

    effect(() => {
      if (this.open()) {
        returnFocus = document.activeElement as HTMLElement | null;
        afterNextRender(() => this.panel()?.nativeElement.focus({ preventScroll: true }), { injector });
      } else if (returnFocus) {
        returnFocus.focus({ preventScroll: true });
        returnFocus = null;
      }
    });

    const keys = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || !this.open()) return;
      e.preventDefault();
      e.stopPropagation();
      this.open.set(false);
    };
    document.addEventListener('keydown', keys, true);
    inject(DestroyRef).onDestroy(() => document.removeEventListener('keydown', keys, true));
  }
}
