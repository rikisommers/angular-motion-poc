import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { MotionOneDirective } from '@hilux/ngx-motion';
import { PRESS } from '../shared/motion-presets';

export type KitButtonVariant = 'accent' | 'primary' | 'secondary' | 'ghost';

/**
 * Button styling and press feedback for a native <a> or <button>, so links stay
 * links and forms stay forms.
 *
 *   <a kitButton="accent" href="/signup">Start free</a>
 *   <button kitButton="secondary" size="lg" type="submit">Send</button>
 *
 * - accent: accent fill (the main call to action)
 * - primary: inverted (foreground colour fill)
 * - secondary: outlined
 * - ghost: text only
 */
@Component({
  selector: 'a[kitButton], button[kitButton]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [MotionOneDirective],
  host: { class: 'kit-btn', '[attr.data-variant]': 'kitButton() || "accent"', '[attr.data-size]': 'size()' },
  templateUrl: './button.component.html',
  styleUrl: './button.component.scss',
})
export class KitButtonComponent {
  readonly kitButton = input<KitButtonVariant | ''>('');
  readonly size = input<'sm' | 'md' | 'lg'>('md');

  constructor() {
    const motion = inject(MotionOneDirective);
    motion.whileHover = { scale: 1.03 };
    motion.whileTap = { scale: 0.97 };
    motion.transition = PRESS;
  }
}
