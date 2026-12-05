import { ChangeDetectionStrategy, Component, booleanAttribute, input } from '@angular/core';

/**
 * Surface container. `<div proCard>` / `<article proCard interactive>`.
 * featured: accent border and a faint accent wash.
 */
@Component({
  selector: '[proCard]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'pro-card', '[class.interactive]': 'interactive()', '[class.featured]': 'featured()', '[attr.data-pad]': 'pad()' },
  template: `<ng-content />`,
  styles: [`
    :host { display: block; position: relative; border-radius: var(--pro-radius); border: 1px solid var(--pro-border); background: var(--pro-surface);
      padding: 24px; transition: border-color .25s, background-color .35s; }
    :host([data-pad='lg']) { padding: 32px; }
    :host([data-pad='none']) { padding: 0; overflow: hidden; }
    :host(.interactive:hover) { border-color: var(--pro-border-strong); }
    :host(.featured) { border-color: color-mix(in srgb, var(--pro-accent) 60%, var(--pro-border));
      background: linear-gradient(180deg, color-mix(in srgb, var(--pro-accent) 8%, var(--pro-surface)), var(--pro-surface) 45%); }
  `],
})
export class ProCardComponent {
  readonly interactive = input(false, { transform: booleanAttribute });
  readonly featured = input(false, { transform: booleanAttribute });
  readonly pad = input<'md' | 'lg' | 'none'>('md');
}
