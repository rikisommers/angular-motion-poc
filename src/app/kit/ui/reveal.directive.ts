import { Directive, inject } from '@angular/core';
import { MotionOneDirective } from '@hilux/ngx-motion';
import { RISE_FROM, RISE_T, RISE_TO } from '../shared/motion-presets';

/**
 * Entrance building blocks, so sections don't repeat motion settings.
 *
 *   <div kitRevealGroup>               plays its children one after another the
 *     <h2 kitReveal>…</h2>             first time it scrolls into view
 *     <p kitReveal>…</p>
 *   </div>
 *
 * Both expose ngx-motion's inputs for overrides: e.g.
 * `<div kitRevealGroup runInView="never" [transition]="{ staggerChildren: 0.12 }">`
 * plays on load with a slower stagger; `<p kitReveal [initial]="{ opacity: 0 }">`
 * fades without rising.
 */
@Directive({
  selector: '[kitRevealGroup]',
  hostDirectives: [{ directive: MotionOneDirective, inputs: ['transition', 'runInView'] }],
})
export class KitRevealGroupDirective {
  constructor() {
    const m = inject(MotionOneDirective);
    m.runInView = 'once';
    m.initial = {};
    m.animate = {};
    m.transition = { staggerChildren: 0.08 };
  }
}

@Directive({
  selector: '[kitReveal]',
  hostDirectives: [{ directive: MotionOneDirective, inputs: ['initial', 'animate', 'transition'] }],
})
export class KitRevealDirective {
  constructor() {
    const m = inject(MotionOneDirective);
    m.initial = RISE_FROM;
    m.animate = RISE_TO;
    m.transition = RISE_T;
  }
}
