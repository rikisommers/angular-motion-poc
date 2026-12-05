import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { MotionOneDirective } from 'ngx-motion';
import { ProPageDirective } from '../shared/pro-page';
import { PRESS } from '../shared/motion-presets';

/**
 * Light/dark switch for the page it sits in (the nearest proPage). The sun and
 * moon swap with a rotate-and-scale; the choice is remembered.
 */
@Component({
  selector: 'pro-theme-toggle',
  imports: [MotionOneDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button type="button" (click)="page.toggle()" [attr.aria-label]="dark() ? 'Switch to light theme' : 'Switch to dark theme'"
      motionone [whileTap]="{ scale: 0.9 }" [transition]="press">
      <svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"
        motionone [initial]="dark() ? off : on" [animate]="dark() ? off : on" [transition]="spin">
        <circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
      <svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"
        motionone [initial]="dark() ? on : off" [animate]="dark() ? on : off" [transition]="spin">
        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
      </svg>
    </button>
  `,
  styles: [`
    :host { display: inline-block; }
    button { position: relative; width: 36px; height: 36px; border-radius: 50%; border: 1px solid var(--pro-border); background: transparent;
      color: var(--pro-fg); cursor: pointer; display: grid; place-items: center; transition: border-color .2s; }
    button:hover { border-color: var(--pro-border-strong); }
    svg { position: absolute; width: 17px; height: 17px; }
  `],
})
export class ProThemeToggleComponent {
  readonly page = inject(ProPageDirective);
  readonly dark = computed(() => this.page.theme() === 'dark');
  readonly press = PRESS;
  readonly on = { opacity: 1, rotate: 0, scale: 1 };
  readonly off = { opacity: 0, rotate: -90, scale: 0.5 };
  readonly spin = { type: 'spring', stiffness: 300, damping: 22 };
}
