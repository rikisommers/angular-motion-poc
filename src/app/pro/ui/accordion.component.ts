import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { MotionOneDirective } from 'ngx-motion';
import { PRESS } from '../shared/motion-presets';

let nextId = 0;

/**
 * Accordion. With `single`, opening one item closes the others.
 *
 *   <pro-accordion single [initiallyOpen]="0">
 *     <pro-accordion-item title="Question?">Answer.</pro-accordion-item>
 *   </pro-accordion>
 */
@Component({
  selector: 'pro-accordion',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<ng-content />`,
  styles: [`:host { display: block; border-top: 1px solid var(--pro-border); }`],
})
export class ProAccordionComponent {
  readonly single = input(true);
  readonly initiallyOpen = input<number | null>(0);
  private readonly open = signal<Set<number> | null>(null);
  private count = 0;

  register() { return this.count++; }

  isOpen(i: number) {
    const set = this.open();
    return set ? set.has(i) : this.initiallyOpen() === i;
  }

  toggle(i: number) {
    const current = this.open() ?? new Set(this.initiallyOpen() === null ? [] : [this.initiallyOpen()!]);
    const next = new Set(this.single() ? [] : current);
    if (current.has(i)) next.delete(i); else next.add(i);
    this.open.set(next);
  }
}

/**
 * One row of an accordion. The panel opens to its natural height (grid rows
 * 0fr → 1fr), the content fades up, and the plus turns into a cross.
 */
@Component({
  selector: 'pro-accordion-item',
  imports: [MotionOneDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h3>
      <button type="button" [id]="id + 'q'" [attr.aria-expanded]="open()" [attr.aria-controls]="id + 'a'" (click)="group.toggle(index)">
        {{ title() }}
        <span class="icon" aria-hidden="true" motionone [initial]="{ rotate: 0 }" [animate]="{ rotate: open() ? 135 : 0 }" [transition]="press"><i></i><i></i></span>
      </button>
    </h3>
    <div class="panel" [class.open]="open()" [id]="id + 'a'" role="region" [attr.aria-labelledby]="id + 'q'" [attr.inert]="open() ? null : ''">
      <div>
        <div class="body" motionone [initial]="{ opacity: 0, y: -6 }" [animate]="open() ? shown : hidden" [transition]="{ duration: 0.35, ease: 'easeOut' }"><ng-content /></div>
      </div>
    </div>
  `,
  styles: [`
    :host { display: block; border-bottom: 1px solid var(--pro-border); }
    h3 { margin: 0; font-size: inherit; font-weight: inherit; }
    button { width: 100%; display: flex; justify-content: space-between; align-items: center; gap: 24px; padding: 22px 0; background: transparent; border: 0;
      cursor: pointer; text-align: left; font-size: 17px; font-weight: 500; color: var(--pro-fg); }
    .icon { position: relative; flex-shrink: 0; width: 28px; height: 28px; border-radius: 50%; border: 1px solid var(--pro-border-strong); display: grid; place-items: center; }
    .icon i { position: absolute; width: 10px; height: 1.5px; background: currentColor; border-radius: 1px; }
    .icon i + i { transform: rotate(90deg); }
    .panel { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .45s cubic-bezier(.22, 1, .36, 1); }
    .panel.open { grid-template-rows: 1fr; }
    .panel > div { overflow: hidden; }
    .body { padding: 0 48px 24px 0; color: var(--pro-muted); font-size: 15px; line-height: 1.65; }
    @media (prefers-reduced-motion: reduce) { .panel { transition: none; } }
  `],
})
export class ProAccordionItemComponent {
  readonly group = inject(ProAccordionComponent);
  readonly title = input.required<string>();
  readonly index = this.group.register();
  readonly id = `pro-acc-${nextId++}-`;
  readonly open = computed(() => this.group.isOpen(this.index));
  readonly press = PRESS;
  readonly shown = { opacity: 1, y: 0 };
  readonly hidden = { opacity: 0, y: -6 };
}
