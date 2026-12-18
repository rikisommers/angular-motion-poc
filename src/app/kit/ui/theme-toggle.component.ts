import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { MotionOneDirective } from '@hilux/ngx-motion';
import { KitPageDirective } from '../shared/kit-page';
import { PRESS } from '../shared/motion-presets';

/**
 * Light/dark switch for the page it sits in (the nearest kitPage). The sun and
 * moon swap with a rotate-and-scale; the choice is remembered.
 */
@Component({
  selector: 'kit-theme-toggle',
  imports: [MotionOneDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './theme-toggle.component.html',
  styleUrl: './theme-toggle.component.scss',
})
export class KitThemeToggleComponent {
  readonly page = inject(KitPageDirective);
  readonly dark = computed(() => this.page.theme() === 'dark');
  readonly press = PRESS;
  readonly on = { opacity: 1, rotate: 0, scale: 1 };
  readonly off = { opacity: 0, rotate: -90, scale: 0.5 };
  readonly spin = { type: 'spring', stiffness: 300, damping: 22 };
}
