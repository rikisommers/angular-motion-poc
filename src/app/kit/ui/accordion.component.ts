import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { MotionOneDirective } from '@hilux/ngx-motion';
import { PRESS } from '../shared/motion-presets';

let nextId = 0;

/**
 * Accordion. With `single`, opening one item closes the others.
 *
 *   <kit-accordion single [initiallyOpen]="0">
 *     <kit-accordion-item title="Question?">Answer.</kit-accordion-item>
 *   </kit-accordion>
 */
@Component({
  selector: 'kit-accordion',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './accordion.component.html',
  styleUrl: './accordion.component.scss',
})
export class KitAccordionComponent {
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
  selector: 'kit-accordion-item',
  imports: [MotionOneDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './accordion-item.component.html',
  styleUrl: './accordion-item.component.scss',
})
export class KitAccordionItemComponent {
  readonly group = inject(KitAccordionComponent);
  readonly title = input.required<string>();
  readonly index = this.group.register();
  readonly id = `kit-acc-${nextId++}-`;
  readonly open = computed(() => this.group.isOpen(this.index));
  readonly press = PRESS;
  readonly shown = { opacity: 1, y: 0 };
  readonly hidden = { opacity: 0, y: -6 };
}
