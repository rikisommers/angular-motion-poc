import {
  ChangeDetectionStrategy, Component, DestroyRef, ElementRef, Injector, PLATFORM_ID, afterNextRender, effect, inject, input, model, viewChild,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { MotionIfDirective, MotionOneDirective } from 'ngx-motion';

const SLIDE = { type: 'spring', stiffness: 380, damping: 40 };
const OUT = { duration: 0.3, ease: [0.4, 0, 1, 1] };

/**
 * A side sheet: it slides in over a scrim and slides out again before it
 * leaves the DOM. A modal dialog: focus moves into it and back to where it
 * was, Esc and the scrim close it. Esc is handled before page-level shortcuts.
 *
 *   <pro-drawer [(open)]="cartOpen" label="Cart">…</pro-drawer>
 */
@Component({
  selector: 'pro-drawer',
  imports: [MotionIfDirective, MotionOneDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div *motionIf="open()">
      <div class="scrim" motionone [initial]="{ opacity: 0 }" [animate]="{ opacity: 1 }" [exit]="{ opacity: 0, transition: out }"
        [transition]="{ duration: 0.3 }" (click)="open.set(false)"></div>
      <aside class="panel" #panel role="dialog" aria-modal="true" tabindex="-1" [attr.aria-label]="label()" [attr.data-side]="side()"
        motionone [initial]="{ x: from() }" [animate]="{ x: '0%' }" [exit]="{ x: from(), transition: out }" [transition]="slide">
        <ng-content />
      </aside>
    </div>
  `,
  styles: [`
    /* Modal: above page chrome. Override --pro-drawer-z to fit your own stack. */
    .scrim { position: fixed; inset: 0; z-index: var(--pro-drawer-z, 2000); background: rgba(0, 0, 0, .4); }
    .panel { position: fixed; top: 0; bottom: 0; right: 0; z-index: calc(var(--pro-drawer-z, 2000) + 1); width: min(440px, 100vw); display: flex; flex-direction: column;
      background: var(--pro-bg); color: var(--pro-fg); border-left: 1px solid var(--pro-border); box-shadow: var(--pro-shadow); outline: none; }
    .panel[data-side='left'] { right: auto; left: 0; border-left: 0; border-right: 1px solid var(--pro-border); }
  `],
})
export class ProDrawerComponent {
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
