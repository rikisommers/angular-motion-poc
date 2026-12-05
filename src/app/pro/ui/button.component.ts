import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { MotionOneDirective } from 'ngx-motion';
import { PRESS } from '../shared/motion-presets';

export type ProButtonVariant = 'accent' | 'primary' | 'secondary' | 'ghost';

/**
 * Button styling and press feedback for a native <a> or <button>, so links stay
 * links and forms stay forms.
 *
 *   <a proButton="accent" href="/signup">Start free</a>
 *   <button proButton="secondary" size="lg" type="submit">Send</button>
 *
 * - accent: accent fill (the main call to action)
 * - primary: inverted (foreground colour fill)
 * - secondary: outlined
 * - ghost: text only
 */
@Component({
  selector: 'a[proButton], button[proButton]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [MotionOneDirective],
  host: { class: 'pro-btn', '[attr.data-variant]': 'proButton() || "accent"', '[attr.data-size]': 'size()' },
  template: `<ng-content />`,
  styles: [`
    :host {
      display: inline-flex; align-items: center; justify-content: center; gap: 8px; white-space: nowrap;
      height: 44px; padding: 0 20px; border-radius: 999px; border: 1px solid transparent;
      font-size: 15px; font-weight: 500; line-height: 1; cursor: pointer; text-decoration: none;
      transition: background-color .2s, border-color .2s, color .2s;
    }
    :host([data-size='sm']) { height: 36px; padding: 0 16px; font-size: 14px; }
    :host([data-size='lg']) { height: 52px; padding: 0 28px; font-size: 16px; }
    :host([data-variant='accent']) { background: var(--pro-accent); color: var(--pro-accent-fg); font-weight: 600; }
    :host([data-variant='primary']) { background: var(--pro-fg); color: var(--pro-bg); }
    :host([data-variant='secondary']) { border-color: var(--pro-border-strong); color: var(--pro-fg); background: transparent; }
    :host([data-variant='secondary']:hover) { background: var(--pro-surface-2); }
    :host([data-variant='ghost']) { color: var(--pro-muted); background: transparent; padding: 0 12px; }
    :host([data-variant='ghost']:hover) { color: var(--pro-fg); }
    :host(:disabled) { opacity: .5; cursor: not-allowed; }
  `],
})
export class ProButtonComponent {
  readonly proButton = input<ProButtonVariant | ''>('');
  readonly size = input<'sm' | 'md' | 'lg'>('md');

  constructor() {
    const motion = inject(MotionOneDirective);
    motion.whileHover = { scale: 1.03 };
    motion.whileTap = { scale: 0.97 };
    motion.transition = PRESS;
  }
}
